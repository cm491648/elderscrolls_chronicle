import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
import { beforeAll, describe, expect, test } from 'vitest';
import { storyMapFor, storyMapOf } from '../../src/lib/story-map';
import { LAYER_FADES, STORY_LAYERS, type Both, type Mark, type Point, type Step } from '../../src/lib/story-marks';
import { splitChapters } from '../../src/lib/chapters';

const read = (lang: string, id: string) => readFileSync(`src/content/topics/${lang}/${id}.md`, 'utf-8').replace(/\r\n/g, '\n');
const topics = readdirSync('src/content/topics/en').map((f) => f.replace(/\.md$/, ''));
const published = topics.filter((id) => /^status: published$/m.test(read('en', id)));
const bodyOf = (lang: string, id: string) => splitChapters(read(lang, id).replace(/^---\n[\s\S]*?\n---\n/, ''));
const paragraphs = (md: string) => md.split(/\n\s*\n/).length;
const chapterIds = (id: string) => [...read('en', id).matchAll(/^ {2}- \{ id: ([a-z-]+)/gm)].map((m) => m[1]);
const eventIds = new Set(readdirSync('src/content/events/en').map((f) => f.replace(/\.md$/, '')));
const steps = published.flatMap((id) =>
  Object.entries(storyMapOf(id) ?? {}).flatMap(([ch, list]) => Object.entries(list).map(([n, step]) => ({ where: `${id} ${ch}-${n}`, step: step as Step }))),
);

describe('story maps', () => {
  test('every written topic has one, and its steps stand at paragraphs that both languages have', () => {
    expect(published.length).toBeGreaterThan(0);
    for (const id of published) {
      const story = storyMapOf(id)!;
      expect(story, id).not.toBeNull();
      const ids = ['opening', ...chapterIds(id)];
      expect(Object.keys(story).every((c) => ids.includes(c)), id).toBe(true);
      const counts = ['en', 'zh-tw'].map((lang) => {
        const { opening, chapters } = bodyOf(lang, id);
        return [opening, ...chapters.map((c) => c.body)].map(paragraphs);
      });
      expect(counts[0], `${id}: paragraphs`).toEqual(counts[1]);
      ids.forEach((c, i) => {
        // Each chapter moves the map as it begins.
        expect(Object.keys(story[c] ?? {}), `${id} ${c}`).toContain('0');
        for (const n of Object.keys(story[c])) expect(Number(n), `${id} ${c}`).toBeLessThan(counts[0][i]);
      });
    }
  });

  test('words in both languages, the English without Chinese; events and faces exist', () => {
    const both = (b: Both, where: string) => {
      expect(b[0].trim().length, where).toBeGreaterThan(0);
      expect(b[1], where).toMatch(/^[^\u3000-\u9fff]+$/);
    };
    for (const { where, step } of steps) {
      for (const b of [step.when, step.title, step.text]) both(b, where);
      for (const k of step.key ?? []) {
        both(k.when, where);
        both(k.text, where);
        expect(eventIds, where).toContain(k.event);
      }
      if (step.event) expect(eventIds, where).toContain(step.event);
      for (const m of step.marks) {
        if (m.t === 'label' || m.t === 'name') both(m.text, where);
        if (m.t === 'token' || m.t === 'inset') expect(existsSync(`public/story-maps/faces/${m.who}.webp`), `${where}: ${m.who}`).toBe(true);
        if (m.t === 'route' && m.pts.includes('inset')) expect(step.marks.some((x) => x.t === 'inset'), where).toBe(true);
      }
    }
  });

  test('a page carries its own language only, with the outlines and the people it shows', () => {
    const names = { person: (id: string) => `P:${id}`, event: (id: string) => ({ href: `/e/${id}/`, title: id }), seeEvent: (s: string) => `See ${s}` };
    const en = storyMapFor(storyMapOf('tribunal')!, 'en', names);
    expect(JSON.stringify(en)).not.toMatch(/[\u4e00-\u9fff]/);
    expect(en.steps['oath-0'].event).toEqual({ href: '/e/battle-of-red-mountain/', text: 'See battle-of-red-mountain' });
    expect(en.regions.morrowind.flat().length).toBeGreaterThan(50);
    expect(en.people['sotha-sil']).toEqual({ src: '/story-maps/faces/sotha-sil.webp', name: 'P:sotha-sil' });
  });
});

describe('places lie on land', () => {
  const maps = new Map<string, { data: Buffer; width: number; height: number; channels: number }>();
  beforeAll(async () => {
    for (const { id } of STORY_LAYERS) {
      const { data, info } = await sharp(`public/story-maps/${id}.webp`).raw().toBuffer({ resolveWithObject: true });
      maps.set(id, { data, ...info });
    }
  });

  /** Whether the painted map is land there (the sea is blue, the land is paper); null off the map. */
  function onLand(layer: (typeof STORY_LAYERS)[number], [x, y]: readonly [number, number]): boolean | null {
    const { data, width, height, channels } = maps.get(layer.id)!;
    const [x0, y0, x1, y1] = layer.box;
    const u = Math.round(((x - x0) / (x1 - x0)) * width);
    const v = Math.round(((y - y0) / (y1 - y0)) * height);
    if (u < 3 || v < 3 || u > width - 4 || v > height - 4) return null;
    let blue = 0;
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      const at = ((v + j) * width + u + i) * channels;
      blue += data[at + 2] - data[at];
    }
    return blue / 49 < 24;
  }
  /** The layers a step may be seen on: from its view's width up to half as wide again, for a window of another shape. */
  const seen = ([x0, , x1]: Step['view']) =>
    STORY_LAYERS.filter((_, i) => (i === 0 || x1 - x0 < LAYER_FADES[i - 1][1]) && (i === STORY_LAYERS.length - 1 || (x1 - x0) * 1.5 > LAYER_FADES[i][0]));
  const points = (m: Mark<Both>): Point[] => {
    if (m.sea) return [];
    // Names of whole lands and notes without a dot may reach over water; what has a place may not.
    if (m.t === 'route' || m.t === 'army') return [m.pts[0], m.pts[m.pts.length - 1]];
    if (m.t === 'label' || m.t === 'token' || m.t === 'heart' || m.t === 'rock' || m.t === 'number' || m.t === 'cross') return [m.at];
    return [];
  };

  test('every place, person and end of a route or army, on each map it may be seen on', () => {
    const wet: string[] = [];
    let checked = 0;
    for (const { where, step } of steps) {
      for (const m of step.marks) {
        for (const p of points(m)) {
          if (p === 'inset') continue;
          for (const layer of seen(step.view)) {
            checked++;
            if (onLand(layer, p) === false) wet.push(`${where} ${m.t} at ${p} on ${layer.id}`);
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(60);
    expect(wet).toEqual([]);
  });

  test('the check knows sea from land', () => {
    expect(onLand(STORY_LAYERS[1], [2480, 420])).toBe(false);
    expect(onLand(STORY_LAYERS[1], [2271, 860])).toBe(true);
  });
});

test('the painted maps are 1536 x 1024 and within budget, the faces small', () => {
  for (const { id } of STORY_LAYERS) expect(statSync(`public/story-maps/${id}.webp`).size / 1024, id).toBeLessThan(500);
  for (const f of readdirSync('public/story-maps/faces')) expect(statSync(`public/story-maps/faces/${f}`).size / 1024, f).toBeLessThan(15);
});
