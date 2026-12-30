import { describe, expect, it } from 'vitest';
import { covers, overlap, settle, spread, type Face, type Rect, type Tag } from '../../src/lib/story-settle';

const box: Rect = [0, 0, 390, 300];
const face = (x: number, y: number): Face => ({ x, y, r: 26 });
const name = (f: Face, i: number, side: Tag['side'], w = 70): Tag => ({ x: f.x, y: f.y, w, h: 20, gap: 22, side, face: i });
const clear = (tags: Tag[], faces: Face[], solid: Rect[] = []) => {
  const spots = settle(tags, faces, solid, [], box);
  spots.forEach((s, i) => {
    spots.slice(i + 1).forEach((o) => expect(overlap(s.rect, o.rect)).toBe(0));
    faces.forEach((f, k) => { if (k !== tags[i].face) expect(covers(s.rect, f)).toBe(0); });
    solid.forEach((r) => expect(overlap(s.rect, r)).toBe(0));
    expect(s.rect[0]).toBeGreaterThanOrEqual(0);
    expect(s.rect[2]).toBeLessThanOrEqual(390);
  });
  return spots;
};

describe('names and faces on a story map', () => {
  it('leaves what stands clear alone', () => {
    const f = [face(100, 100), face(260, 200)];
    expect(spread(f, box)).toEqual([[0, 0], [0, 0]]);
    expect(settle([name(f[0], 0, 's'), name(f[1], 1, 'n')], f, [], [], box).map((s) => [s.side, s.dx, s.dy])).toEqual([['s', 0, 0], ['n', 0, 0]]);
  });
  it('moves faces apart that cover one another, inside the map', () => {
    const f = [face(20, 100), face(40, 100), face(60, 104)];
    const at = spread(f, box).map(([x, y], i) => face(f[i].x + x, f[i].y + y));
    at.forEach((a, i) => {
      expect(a.x).toBeGreaterThanOrEqual(26);
      at.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(44));
    });
  });
  it('puts names that collide on other sides', () => {
    const f = [face(100, 150), face(154, 150), face(208, 150)];
    clear(f.map((q, i) => name(q, i, 's')), f);
  });
  it('gets a place out from under a face', () => {
    const f = [face(100, 100)];
    const [s] = clear([{ x: 100, y: 130, w: 50, h: 20, gap: 11, side: 'n' }], f);
    expect(s.side).not.toBe('n');
  });
  it('does not push a name over its own face at the edge', () => {
    const f = [face(40, 100)];
    expect(settle([name(f[0], 0, 'w')], f, [], [], box)[0].side).not.toBe('w');
  });
  it('keeps names off the frame in the corner', () => {
    clear([{ x: 330, y: 50, w: 80, h: 20, gap: 0, side: 'c' }], [], [[286, 8, 382, 90]]);
  });
});
