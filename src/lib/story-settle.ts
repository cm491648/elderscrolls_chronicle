import type { Side } from './story-marks';

// Keeps the names and faces of a story map off one another. A step's marks are written for the wide map; on a phone, or in
// English, the same marks need more room than there is. Whatever stands clear stays exactly where the step put it.

/** Left, top, right, bottom, in pixels. */
export type Rect = readonly [number, number, number, number];
export interface Face { x: number; y: number; /** Half its width. */ r: number }
export interface Tag {
  x: number;
  y: number;
  w: number;
  h: number;
  /** How far from its point it begins; `c`: it is centred on the point. */
  gap: number;
  side: Side | 'c';
  /** It belongs to this face. */
  face?: number;
}
export interface Spot { side: Tag['side']; dx: number; dy: number; rect: Rect }

const MARGIN = 9;
const OPPOSITE = { n: 's', s: 'n', e: 'w', w: 'e' } as const;

/** The area two rectangles share; a pixel of touching does not count. */
export function overlap(a: Rect, b: Rect): number {
  const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]) - 1;
  const h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]) - 1;
  return w > 0 && h > 0 ? w * h : 0;
}

/** How much of a round face a name covers, about; a pixel or two at its rim does not count. */
export function covers(a: Rect, f: Face, r = f.r): number {
  const d = Math.hypot(f.x - Math.max(a[0], Math.min(a[2], f.x)), f.y - Math.max(a[1], Math.min(a[3], f.y)));
  return d < r - 2 ? (r - d) * 25 : 0;
}

/** Faces that cover one another move apart, inside the box; gives each one's shift. */
export function spread(faces: readonly Face[], box: Rect): [number, number][] {
  const p = faces.map((f) => ({ ...f }));
  for (let turn = 0; turn < 12; turn++) {
    let moved = false;
    for (let i = 0; i < p.length; i++) {
      for (let j = i + 1; j < p.length; j++) {
        const need = p[i].r + p[j].r;
        const d = Math.hypot(p[j].x - p[i].x, p[j].y - p[i].y);
        if (d >= need * 0.94) continue;
        const [ux, uy] = d > 0.5 ? [(p[j].x - p[i].x) / d, (p[j].y - p[i].y) / d] : [1, 0];
        const by = (need * 1.02 - d) / 2;
        p[i].x -= ux * by; p[i].y -= uy * by;
        p[j].x += ux * by; p[j].y += uy * by;
        moved = true;
      }
    }
    if (!moved) break;
    for (const q of p) {
      q.x = Math.min(box[2] - q.r - 2, Math.max(box[0] + q.r + 2, q.x));
      q.y = Math.min(box[3] - q.r - 2, Math.max(box[1] + q.r + 2, q.y));
    }
  }
  return p.map((q, i) => (Math.hypot(q.x - faces[i].x, q.y - faces[i].y) < 0.5 ? [0, 0] : [q.x - faces[i].x, q.y - faces[i].y]));
}

function rectAt(t: Tag, side: Tag['side'], dx: number, dy: number, box: Rect): Rect {
  let x = t.x + dx - t.w / 2;
  let y = t.y + dy - t.h / 2;
  if (side === 'n') y = t.y + dy - t.gap - t.h;
  if (side === 's') y = t.y + dy + t.gap;
  if (side === 'e') x = t.x + dx + t.gap;
  if (side === 'w') x = t.x + dx - t.gap - t.w;
  // The map pushes a name back in from its sides (Stage.keepIn).
  x = Math.max(box[0] + MARGIN, Math.min(box[2] - MARGIN - t.w, x));
  return [x, y, x + t.w, y + t.h];
}

function options(t: Tag): [Tag['side'], number, number][] {
  if (t.side === 'c') {
    const row = t.h + 4;
    return [[0, 0], [0, -row], [0, row], [0, -2 * row], [0, 2 * row], [-t.w / 2, -row], [t.w / 2, -row], [-t.w / 2, row], [t.w / 2, row], [-t.w * 0.7, 0], [t.w * 0.7, 0], [0, 3 * row], [0, -3 * row], [-t.w * 1.1, 0], [t.w * 1.1, 0]].map(([x, y]) => ['c', x, y]);
  }
  const other = OPPOSITE[t.side];
  const rest = (['s', 'n', 'e', 'w'] as const).filter((s) => s !== t.side && s !== other);
  const slid = (['s', 'n'] as const).flatMap((s) => [-0.4, 0.4].map((k): [Side, number, number] => [s, t.w * k, 0]));
  return [[t.side, 0, 0], [other, 0, 0], ...rest.map((s): [Side, number, number] => [s, 0, 0]), ...slid];
}

/**
 * Where each name goes. `solid`: what a name must not cover (the frame in the corner); `soft`: what a name that has to move
 * should rather not cover (dots, the Heart).
 */
export function settle(tags: readonly Tag[], faces: readonly Face[], solid: readonly Rect[], soft: readonly Rect[], box: Rect): Spot[] {
  const spots = tags.map((t): Spot => ({ side: t.side, dx: 0, dy: 0, rect: rectAt(t, t.side, 0, 0, box) }));
  const hard = (r: Rect, i: number) => {
    let sum = overlap(r, [-1e4, -1e4, 1e4, box[1]]) + overlap(r, [-1e4, box[3], 1e4, 1e4]);
    for (const s of solid) sum += overlap(r, s);
    faces.forEach((f, k) => {
      sum += covers(r, f, k === tags[i].face ? Math.min(f.r, tags[i].gap) : f.r);
    });
    spots.forEach((s, k) => { if (k !== i) sum += overlap(r, s.rect); });
    return sum;
  };
  const cost = (s: Spot, i: number) => hard(s.rect, i) + 0.5 * soft.reduce((sum, q) => sum + overlap(s.rect, q), 0);
  // The worst placed first: in a row of three it is the middle name that has to give way.
  for (let turn = 0; turn < tags.length * 3; turn++) {
    const worst = spots.map((s, i) => [hard(s.rect, i), i]).filter(([h]) => h).sort((a, b) => b[0] - a[0]);
    const moved = worst.some(([, i]) => {
      let least = cost(spots[i], i) - 0.01;
      let best: Spot | null = null;
      options(tags[i]).forEach(([side, dx, dy], rank) => {
        const spot = { side, dx, dy, rect: rectAt(tags[i], side, dx, dy, box) };
        const c = cost(spot, i) + rank;
        if (c < least) [least, best] = [c, spot];
      });
      if (best) spots[i] = best;
      return best !== null;
    });
    if (!moved) break;
  }
  return spots;
}
