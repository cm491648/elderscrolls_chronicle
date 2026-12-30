import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { bioPlateFor, coverFor, plateById, PORTRAIT_WIDTHS, portraitFor, type BioPlateEntry, type PortraitEntry } from '../../src/lib/people-art';
import portraitData from '../../src/content/portraits.json';
import coverData from '../../src/content/topic-covers.json';
import plateData from '../../src/content/bio-plates.json';
import { webpSize } from './helpers/webp';

const plates = plateData as BioPlateEntry[];

const slugs = (dir: string) => readdirSync(`src/content/${dir}/en`).map((f) => f.replace(/\.md$/, ''));

describe.each([
  { what: 'portraits', entries: portraitData as PortraitEntry[], owners: slugs('biographies'), pictureOf: portraitFor },
  { what: 'topic covers', entries: coverData as PortraitEntry[], owners: slugs('topics'), pictureOf: coverFor },
])('$what', ({ entries, owners, pictureOf }) => {
  test('every biography or topic has one, and nothing else does', () => {
    expect(entries.map((p) => p.id).sort()).toEqual([...owners].sort());
  });

  test('each comes in 320 and 640 wide WebP within budget, upright', () => {
    const budget: Record<number, number> = { 320: 40, 640: 120 };
    for (const e of entries) {
      const portrait = pictureOf(e.id)!;
      expect(portrait.srcset.map((s) => s.width)).toEqual([...PORTRAIT_WIDTHS]);
      expect(e.height, e.id).toBeGreaterThan(e.width);
      for (const { href, width } of portrait.srcset) {
        expect(existsSync(`public${href}`), href).toBe(true);
        expect(statSync(`public${href}`).size / 1024, href).toBeLessThan(budget[width]);
        expect(webpSize(`public${href}`).width, href).toBe(width);
      }
    }
  });
});

describe('biography plates', () => {
  test('each belongs to a published biography, one plate at most per person, or to a published topic', () => {
    const people = plates.flatMap((p) => p.person ?? []);
    expect(new Set(people).size).toBe(people.length);
    for (const p of plates) {
      expect([p.person, p.topic].filter(Boolean).length, p.id).toBe(1);
      const file = p.person ? `biographies/en/${p.person}.md` : `topics/en/${p.topic}.md`;
      expect(readFileSync(`src/content/${file}`, 'utf-8'), p.id).toMatch(/^status: published$/m);
    }
    expect(bioPlateFor('almalexia', 'en')).toEqual(plateById('almalexia-mercy', 'en'));
  });

  test('files in 640, 960 and full width within budget; captions in both languages', () => {
    const budget: Record<number, number> = { 640: 120, 960: 200, 1200: 300 };
    for (const p of plates) {
      const plate = plateById(p.id, 'zh-tw')!;
      for (const { href, width } of plate.srcset) {
        expect(href.startsWith('/bio-plates/'), href).toBe(true);
        expect(existsSync(`public${href}`), href).toBe(true);
        expect(statSync(`public${href}`).size / 1024, href).toBeLessThan(budget[width]);
      }
      for (const lang of ['en', 'zh-tw'] as const) expect(p.caption[lang].trim().length, `${p.id} ${lang}`).toBeGreaterThan(5);
    }
  });
});
