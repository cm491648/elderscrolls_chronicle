// The map beside a topic's text: what it shows at each paragraph, in one language, for the page to embed
// (storyMapFor); src/scripts/story-map.ts draws it. The steps are written in src/story-maps/<topic>.ts.
import { OFFICIAL_MAPS } from '../components/MapView/shapes';
import { withBase } from './paths';
import { LAYER_FADES, STORY_LAYERS, type Both, type ClientStory, type Mark, type StoryMap } from './story-marks';
import type { Lang, Province } from './types';

const stories = import.meta.glob<{ default: StoryMap }>('../story-maps/*.ts', { eager: true });
export const storyMapOf = (topic: string): StoryMap | null => stories[`../story-maps/${topic}.ts`]?.default ?? null;

/** The key of a paragraph's step, on its `<p>` and in ClientStory.steps. */
export const stepKey = (chapter: string, paragraph: number | string) => `${chapter}-${paragraph}`;

/** A province's outlines in world units. */
function outline(id: Province): [number, number][][] {
  const map = OFFICIAL_MAPS.tamriel;
  const geometry = map.regions.find((r) => r.id === id)!.geometry;
  if (geometry.kind === 'circle') throw new Error(`story map: ${id} has no outline`);
  const k = 2880 / map.viewBox[0];
  const parts = geometry.kind === 'polygons' ? geometry.parts : [geometry.points];
  return parts.map((pts) => pts.map(([x, y]) => [Math.round(x * k * 10) / 10, Math.round(y * k * 10) / 10]));
}

export function storyMapFor(
  story: StoryMap,
  lang: Lang,
  names: { person: (id: string) => string; event: (id: string) => { href: string; title: string }; seeEvent: (title: string) => string },
): ClientStory {
  const say = (b: Both) => b[lang === 'zh-tw' ? 0 : 1];
  const steps: ClientStory['steps'] = {};
  const people: ClientStory['people'] = {};
  const regions: ClientStory['regions'] = {};
  const local = (m: Mark<Both>): Mark<string> => {
    if (m.t === 'token' || m.t === 'inset') people[m.who] = { src: withBase(`/story-maps/faces/${m.who}.webp`), name: names.person(m.who) };
    if (m.t === 'region') for (const id of m.ids) regions[id] ??= outline(id);
    if (m.t === 'label' || m.t === 'name') return { ...m, text: say(m.text) };
    if (m.t === 'inset') return { ...m, name: say(m.name), where: say(m.where) };
    if (m.t === 'token') return { ...m, name: m.name === null ? null : m.name ? say(m.name) : undefined };
    return m;
  };
  for (const [chapter, list] of Object.entries(story)) {
    for (const [n, s] of Object.entries(list)) {
      const event = s.event ? names.event(s.event) : null;
      steps[stepKey(chapter, n)] = {
        view: s.view,
        when: say(s.when),
        title: say(s.title),
        text: say(s.text),
        ...(event ? { event: { href: event.href, text: names.seeEvent(event.title) } } : {}),
        ...(s.key ? { key: s.key.map((k) => ({ n: k.n, tone: k.tone, when: say(k.when), text: say(k.text), href: names.event(k.event).href })) } : {}),
        marks: s.marks.map(local),
      };
    }
  }
  return { steps, layers: STORY_LAYERS.map(({ box }) => ({ box })), fades: LAYER_FADES, regions, people };
}
