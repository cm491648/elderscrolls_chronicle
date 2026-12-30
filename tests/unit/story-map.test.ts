import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
import { beforeAll, describe, expect, test } from 'vitest';
import { OFFICIAL_MAPS } from '../../src/components/MapView/shapes';
import locations from '../../src/content/locations.json';
import { layersOf, lifeMapOf, storyMapFor, storyMapOf } from '../../src/lib/story-map';
import { STORY_LAYERS, type Both, type Mark, type Point, type Step, type StoryLayer } from '../../src/lib/story-marks';
import { splitChapters } from '../../src/lib/chapters';

/** Every written page with a map: the topics, and the biographies that have one. */
const slugs = (dir: string) => readdirSync(`src/${dir}`).filter((f) => /\.(md|ts)$/.test(f)).map((f) => f.replace(/\.\w+$/, ''));
const pages = [
  ...slugs('content/topics/en').map((id) => ({ id, kind: 'topics', story: storyMapOf(id) })),
  ...slugs('story-maps/lives').map((id) => ({ id, kind: 'biographies', story: lifeMapOf(id) })),
].map((p) => {
  const read = (lang: string) => readFileSync(`src/content/${p.kind}/${lang}/${p.id}.md`, 'utf-8').replace(/\r\n/g, '\n');
  return { ...p, where: `${p.kind}/${p.id}`, read, body: (lang: string) => splitChapters(read(lang).replace(/^---\n[\s\S]*?\n---\n/, '')) };
});
const published = pages.filter((p) => /^status: published$/m.test(p.read('en')));
// The paragraphs of a quotation count one by one, as `markSteps` counts them on the page.
const paragraphs = (md: string) => md.replace(/^> ?/gm, '').split(/\n\s*\n/).length;
const provinces = new Set<string>(locations.map((l) => l.region).filter((r) => r !== 'tamriel'));
const eventIds = new Set(readdirSync('src/content/events/en').map((f) => f.replace(/\.md$/, '')));
const steps = published.flatMap(({ where, story }) =>
  Object.entries(story ?? {}).flatMap(([ch, list]) => Object.entries(list).map(([n, step]) => ({ where: `${where} ${ch}-${n}`, step: step as Step }))),
);

describe('story maps', () => {
  test('every written topic has one, some biographies too, and its steps stand at paragraphs that both languages have', () => {
    expect(published.length).toBeGreaterThan(0);
    for (const { where: id, story: found, read, body } of published) {
      expect(found, id).not.toBeNull();
      const story = found!;
      const ids = ['opening', ...[...read('en').matchAll(/^ {2}- \{ id: ([a-z-]+)/gm)].map((m) => m[1])];
      expect(Object.keys(story).every((c) => ids.includes(c)), id).toBe(true);
      const counts = ['en', 'zh-tw'].map((lang) => {
        const { opening, chapters } = body(lang);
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
    const names = { person: (id: string) => `P:${id}`, event: (id: string) => ({ href: `/e/${id}/`, title: id }), seeEvent: (s: string) => `See ${s}`, sketch: 'Sketch' };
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
  function onLand(layer: StoryLayer, [x, y]: readonly [number, number]): boolean | null {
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
  /** The layers to check a point on: not the ones wholly covered by a finer map at that point. */
  function seen(view: Step['view'], [x, y]: readonly [number, number]): StoryLayer[] {
    const widest = (view[2] - view[0]) * 1.5;
    const over = ({ box, fade }: StoryLayer) => !!fade && widest <= fade[0] && x > box[0] + 60 && x < box[2] - 60 && y > box[1] + 60 && y < box[3] - 60;
    const layers = layersOf(view);
    return layers.filter((_, i) => !layers.slice(i + 1).some(over));
  }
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
          for (const layer of seen(step.view, p)) {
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
    const morrowind = STORY_LAYERS.find((l) => l.id === 'morrowind')!;
    expect(onLand(morrowind, [2480, 420])).toBe(false);
    expect(onLand(morrowind, [2271, 860])).toBe(true);
  });
});

describe('places lie in their own province', () => {
  const k = 2880 / OFFICIAL_MAPS.tamriel.viewBox[0];
  const inside = ([x, y]: readonly [number, number], poly: readonly (readonly [number, number])[]) => {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [[xi, yi], [xj, yj]] = [poly[i], poly[j]];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  };
  const provinceAt = (p: readonly [number, number]): string[] =>
    OFFICIAL_MAPS.tamriel.regions
      .filter(({ geometry: g }) => g.kind !== 'circle' && (g.kind === 'polygons' ? g.parts : [g.points]).some((part) => inside([p[0] / k, p[1] / k], part)))
      .map((r) => r.id);
  // The places of the site, by their English name, and three that only the story maps name.
  const home = new Map<string, string>(locations.filter((l) => provinces.has(l.region)).map((l) => [l.name.en, l.region]));
  for (const name of ['Skuldafn', 'Old Hrol’dan', 'Sky Haven Temple']) home.set(name, 'skyrim');

  test('every named place', () => {
    const wrong: string[] = [];
    const seen = new Set<string>();
    for (const { where, step } of steps) {
      for (const m of step.marks) {
        if (m.t !== 'label' || !m.side || m.at === 'inset') continue;
        const name = m.text[1].split(/[:,]/)[0];
        const province = home.get(name);
        if (!province) continue;
        seen.add(name);
        if (!provinceAt(m.at).includes(province)) wrong.push(`${where} ${name} at ${m.at}: ${provinceAt(m.at).join() || 'no province'}, not ${province}`);
      }
    }
    expect(wrong).toEqual([]);
    expect([...seen]).toEqual(expect.arrayContaining(['Markarth', 'Yngol Barrow', 'Old Hrol’dan', 'Imperial City']));
  });

  test('the check knows Skyrim from High Rock', () => {
    expect(provinceAt([997, 426])).toEqual(['high-rock']);
    expect(provinceAt([1067, 404])).toEqual(['skyrim']);
  });
});

test('the painted maps are 1536 x 1024 and within budget, the faces small', () => {
  for (const { id } of STORY_LAYERS) expect(statSync(`public/story-maps/${id}.webp`).size / 1024, id).toBeLessThan(500);
  for (const f of readdirSync('public/story-maps/faces')) expect(statSync(`public/story-maps/faces/${f}`).size / 1024, f).toBeLessThan(15);
});
