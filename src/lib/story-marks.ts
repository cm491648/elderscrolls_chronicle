// What a story map is made of (docs/superpowers/specs/2026-12-29-topic-story-map-design.md): the painted maps, the marks,
// and the helpers that src/story-maps/<topic>.ts writes its steps with. World units are the pixels of the Anthology's
// Tamriel map (2880 x 2057), on which the painted maps lie.
import type { Province } from './types';

/**
 * The painted maps, coarsest first, later ones on top. `box` is where each lies in the world [x0, y0, x1, y1]; the
 * regions overlap along their soft edges. `fade`: it comes in as the visible world narrows from the second width to the
 * first (the continent is always there).
 */
export interface StoryLayer {
  id: string;
  box: readonly [number, number, number, number];
  fade?: readonly [number, number];
}
const REGION = [1350, 1800] as const;
export const STORY_LAYERS: readonly StoryLayer[] = [
  { id: 'tamriel', box: [0, 70, 2880, 1990] },
  { id: 'cyrodiil', box: [940, 560, 2140, 1360], fade: REGION },
  { id: 'high-rock', box: [330, 110, 1350, 790], fade: REGION },
  { id: 'skyrim', box: [880, -60, 2080, 740], fade: REGION },
  { id: 'hammerfell', box: [240, 380, 1440, 1180], fade: REGION },
  { id: 'summerset', box: [260, 1060, 1460, 1860], fade: REGION },
  { id: 'morrowind', box: [1560, 90, 2790, 910], fade: REGION },
  { id: 'vvardenfell', box: [1760, 220, 2510, 720], fade: [820, 1080] },
];

/** `inset` is the frame in the map's corner, for a place no map of the world shows. */
export type Point = readonly [number, number] | 'inset';
export type Tone = 'red' | 'blue' | 'grey' | 'gold' | 'ash';
/** Where a name stands from its point. */
export type Side = 'n' | 'e' | 's' | 'w';
/** Chinese, English. */
export type Both = readonly [zh: string, en: string];

interface MarkBase {
  /** Seconds before it appears, once the map has come to rest. */
  d?: number;
  /** It stands at sea on purpose (ships); everything else must be on land (tests/unit/story-map.test.ts). */
  sea?: boolean;
}
export type Mark<T> = MarkBase &
  (
    | { t: 'label'; at: Point; text: T; /** None: a note centred on the point, without a dot. */ side?: Side }
    | { t: 'number'; at: Point; text: string; tone: Tone }
    | { t: 'name'; at: Point; text: T }
    | { t: 'token'; who: string; at: Point; side: Side; /** The person's name if absent; `null` for none. */ name?: T | null; lost?: boolean }
    | { t: 'inset'; who: string; name: T; /** Where they are. */ where: T; lost?: boolean }
    | { t: 'route' | 'army'; pts: readonly Point[]; tone: Tone }
    | { t: 'region'; ids: readonly Province[]; tone: Tone }
    | { t: 'pulse'; at: Point; r: number; tone: Tone }
    | { t: 'haze'; at: Point; r: number; hot?: boolean }
    | { t: 'heart'; at: Point; gone?: boolean }
    | { t: 'cross'; at: Point }
    | { t: 'rock'; at: Point; falls?: boolean }
    | { t: 'fence'; at: Point; rx: number; ry: number; still?: boolean }
  );

export interface Step {
  /** The part of the world to keep in sight [x0, y0, x1, y1]. */
  view: readonly [number, number, number, number];
  when: Both;
  title: Both;
  text: Both;
  event?: string;
  /** What the map's numbers stand for. */
  key?: readonly { n: string; tone: Tone; when: Both; text: Both; event: string }[];
  marks: readonly Mark<Both>[];
}
/** Chapter id (`opening` before the first) > paragraph, counted from 0 > step. */
export type StoryMap = Record<string, Record<number, Step>>;

// Helpers for writing steps.
type Opt = MarkBase;
export const place = (at: Point, text: Both, side: Side = 'e', o: Opt = {}): Mark<Both> => ({ t: 'label', at, text, side, ...o });
export const note = (at: Point, text: Both, o: Opt = {}): Mark<Both> => ({ t: 'label', at, text, ...o });
export const land = (at: Point, text: Both, o: Opt = {}): Mark<Both> => ({ t: 'name', at, text, ...o });
export const person = (who: string, at: Point, side: Side = 's', o: Opt & { name?: Both | null; lost?: boolean } = {}): Mark<Both> => ({ t: 'token', who, at, side, ...o });
export const army = (pts: readonly Point[], tone: Tone = 'red', o: Opt = {}): Mark<Both> => ({ t: 'army', pts, tone, ...o });
export const route = (pts: readonly Point[], tone: Tone = 'red', o: Opt = {}): Mark<Both> => ({ t: 'route', pts, tone, ...o });

export interface ClientStep {
  view: Step['view'];
  when: string;
  title: string;
  text: string;
  event?: { href: string; text: string };
  key?: { n: string; tone: Tone; when: string; text: string; href: string }[];
  marks: Mark<string>[];
}
export interface ClientStory {
  steps: Record<string, ClientStep>;
  layers: StoryLayer[];
  regions: Record<string, [number, number][][]>;
  /** What a card says when its step draws a route or an army: no source gives the exact way. */
  sketch: string;
  /** Portrait and name of everyone who appears. */
  people: Record<string, { src: string; name: string }>;
}
