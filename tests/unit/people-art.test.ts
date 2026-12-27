import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { bioPlateFor, PORTRAIT_WIDTHS, portraitFor, splitAfter, type BioPlateEntry, type PortraitEntry } from '../../src/lib/people-art';
import portraitData from '../../src/content/portraits.json';
import plateData from '../../src/content/bio-plates.json';
import { webpSize } from './helpers/webp';

const portraits = portraitData as PortraitEntry[];
const plates = plateData as BioPlateEntry[];
const bios = readdirSync('src/content/biographies/en').map((f) => f.replace(/\.md$/, ''));

/** A biography's body paragraphs, as the markdown has them (notes excluded). */
function paragraphs(lang: 'en' | 'zh-tw', id: string): string[] {
  const text = readFileSync(`src/content/biographies/${lang}/${id}.md`, 'utf-8').replace(/\r\n/g, '\n');
  const body = text.split('---').slice(2).join('---').split(/^## /m)[0];
  return body.split('\n\n').map((p) => p.trim()).filter(Boolean);
}

describe('splitAfter', () => {
  const p = (n: number) => Array.from({ length: n }, (_, i) => `<p>p${i + 1}</p>\n`).join('');

  test('cuts after the nth top-level paragraph', () => {
    expect(splitAfter(p(4), 1)).toEqual({ before: '<p>p1</p>', after: '\n<p>p2</p>\n<p>p3</p>\n<p>p4</p>\n' });
    expect(splitAfter(p(4), 3).before).toBe('<p>p1</p>\n<p>p2</p>\n<p>p3</p>');
  });

  test('past the end: after the last paragraph; nothing to cut: all before', () => {
    expect(splitAfter(p(2), 9)).toEqual({ before: '<p>p1</p>\n<p>p2</p>', after: '\n' });
    expect(splitAfter('<ul><li>x</li></ul>', 1)).toEqual({ before: '<ul><li>x</li></ul>', after: '' });
  });

  test('paragraphs nested in a blockquote do not count, and the halves rejoin to the whole', () => {
    const html = '<p>a</p>\n<blockquote>\n<p>q</p>\n</blockquote>\n<p>b</p>\n';
    const { before, after } = splitAfter(html, 2);
    expect(before.endsWith('<p>b</p>')).toBe(true);
    expect(before + after).toBe(html);
  });
});

describe('portraits', () => {
  test('every person with a biography has one, and only they do', () => {
    expect(portraits.map((p) => p.id).sort()).toEqual([...bios].sort());
  });

  test('each comes in 320 and 640 wide WebP within budget, upright', () => {
    const budget: Record<number, number> = { 320: 40, 640: 120 };
    for (const e of portraits) {
      const portrait = portraitFor(e.id)!;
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
  test('each belongs to a published biography, one plate at most per person', () => {
    const people = plates.map((p) => p.person);
    expect(new Set(people).size).toBe(people.length);
    for (const p of plates) {
      expect(bios, p.id).toContain(p.person);
      expect(readFileSync(`src/content/biographies/en/${p.person}.md`, 'utf-8'), p.id).toMatch(/^status: published$/m);
    }
  });

  test('its paragraph exists, and both languages have the same paragraphs', () => {
    for (const p of plates) {
      const en = paragraphs('en', p.person);
      expect(paragraphs('zh-tw', p.person).length, p.person).toBe(en.length);
      expect(p.after, p.id).toBeGreaterThanOrEqual(1);
      expect(p.after, p.id).toBeLessThan(en.length);
    }
  });

  test('files in 640, 960 and full width within budget; captions in both languages', () => {
    const budget: Record<number, number> = { 640: 120, 960: 200, 1200: 300 };
    for (const p of plates) {
      const plate = bioPlateFor(p.person, 'zh-tw')!;
      expect(plate.after).toBe(p.after);
      for (const { href, width } of plate.srcset) {
        expect(href.startsWith('/bio-plates/'), href).toBe(true);
        expect(existsSync(`public${href}`), href).toBe(true);
        expect(statSync(`public${href}`).size / 1024, href).toBeLessThan(budget[width]);
      }
      for (const lang of ['en', 'zh-tw'] as const) expect(p.caption[lang].trim().length, `${p.id} ${lang}`).toBeGreaterThan(5);
    }
  });
});
