import type { ClientStep, ClientStory, Mark, Point, Tone } from '../lib/story-marks';
import { settle, spread, type Rect, type Tag } from '../lib/story-settle';

// The story map. Three painted maps lie on one another in world units (lib/story-marks.ts); a camera flies between the
// steps' views, and each step's marks are placed in screen pixels on top, so lines and names keep their size.

type Px = [number, number];
interface Camera { x: number; y: number; w: number }
interface Drawn { els: (HTMLElement | SVGElement)[]; place: (k: number) => void }
type Of<K extends Mark<string>['t']> = Extract<Mark<string>, { t: K }>;

const NS = 'http://www.w3.org/2000/svg';
/** How long marks take to leave (story.css .leave). */
const LEAVE = 260;

function svg(tag: string, attrs: Record<string, string | number> = {}, ...kids: Node[]): SVGElement {
  const e = document.createElementNS(NS, tag) as SVGElement;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  e.append(...kids);
  return e;
}
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.append(...kids);
  return e;
}
function link(href: string, text: string, cls = ''): HTMLAnchorElement {
  const a = el('a', cls, text);
  a.href = href;
  return a;
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const line = (p: Px[]) => 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(',')).join('L');

/** A curve through points (Catmull-Rom), sampled. */
function curve(p: Px[]): Px[] {
  const out: Px[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const d = p[i + 2] ?? c;
    for (let s = 0; s < 14; s++) {
      const t = s / 14;
      const at = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([at(0), at(1)]);
    }
  }
  return [...out, p[p.length - 1]];
}
/** The unit vector from one point to another. */
function towards(a: Px, b: Px): Px {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
}
/** An army's arrow: narrow at its start, broad at the head. */
function arrow(p: Px[], unit: number): string {
  const total = p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  const head = Math.min(unit * 2.4, total * 0.45);
  let n = p.length - 1;
  for (let left = 0; n > 1 && left < head; n--) left += Math.hypot(p[n][0] - p[n - 1][0], p[n][1] - p[n - 1][1]);
  const off = (i: number, w: number): Px => {
    const [x, y] = towards(p[Math.max(0, i - 1)], p[Math.min(p.length - 1, i + 1)]);
    return [p[i][0] - y * w, p[i][1] + x * w];
  };
  const side = (s: number) => p.slice(0, n + 1).map((_, i) => off(i, unit * (0.18 + 0.42 * (i / n)) * s));
  return `${line([...side(1), off(n, unit * 1.25), p[p.length - 1], off(n, -unit * 1.25), ...side(-1).reverse()])}Z`;
}

let serial = 0;

class Stage {
  private world: HTMLElement[];
  private svg: SVGElement;
  private names: HTMLElement;
  private card: HTMLElement;
  private W = 0;
  private H = 0;
  private cardHeight = 0;
  private cam: Camera | null = null;
  private step: ClientStep | null = null;
  private marks: Drawn[] = [];
  /** Names that may run off the side: the element, its anchor, and its left and right edge from there. */
  private tags: { e: HTMLElement; at: Point; x0: number; x1: number }[] = [];
  private raf = 0;
  /** The step being flown to; a later one makes it stale. */
  private turn: object = {};

  constructor(private root: HTMLElement, private data: ClientStory, private still: MediaQueryList) {
    this.world = [...root.querySelectorAll<HTMLElement>('.sm-world img')];
    this.svg = root.querySelector<SVGElement>('svg')!;
    this.names = root.querySelector<HTMLElement>('.sm-names')!;
    this.card = root.querySelector<HTMLElement>('.sm-card')!;
    root.classList.add('live');
    this.size();
    const observer = new ResizeObserver(() => {
      if (root.clientWidth === this.W && root.clientHeight === this.H && this.card.offsetHeight === this.cardHeight) return;
      this.size();
      if (!this.step) return;
      cancelAnimationFrame(this.raf);
      this.turn = {};
      this.cam = this.fit(this.step.view);
      this.mark(this.step);
    });
    observer.observe(root);
    observer.observe(this.card);
  }

  private size() {
    this.W = this.root.clientWidth;
    this.H = this.root.clientHeight;
    this.svg.setAttribute('viewBox', `0 0 ${this.W} ${this.H}`);
  }

  /** The camera that keeps a box in the part of the plate the card leaves free. */
  private fit([x0, y0, x1, y1]: ClientStep['view']): Camera {
    const top = 14;
    this.cardHeight = this.card.offsetHeight;
    const bottom = this.cardHeight + (this.W < 860 && this.H < 640 ? 18 : 30);
    const k = Math.min(this.W / (x1 - x0), Math.max(60, this.H - top - bottom) / (y1 - y0));
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2 + (bottom - top) / 2 / k, w: this.W / k };
  }

  private at(p: Point): Px {
    if (p === 'inset') {
      const box = this.names.querySelector<HTMLElement>('.sm-inset:not(.leave)');
      return box ? [box.offsetLeft - 7, box.offsetTop + box.offsetHeight / 2] : [this.W, 0];
    }
    const cam = this.cam!;
    const k = this.W / cam.w;
    return [(p[0] - cam.x) * k + this.W / 2, (p[1] - cam.y) * k + this.H / 2];
  }

  private draw() {
    const cam = this.cam!;
    const k = this.W / cam.w;
    const w = Math.max(cam.w, ((cam.w * this.H) / this.W) * 0.8);
    this.data.layers.forEach(({ box, fade }, i) => {
      const e = this.world[i];
      const shown = fade ? 1 - smooth(fade[0], fade[1], w) : 1;
      const [x, y] = this.at([box[0], box[1]]);
      e.style.opacity = String(shown);
      e.style.visibility = shown ? 'visible' : 'hidden';
      e.style.transform = `translate(${x}px, ${y}px) scale(${((box[2] - box[0]) * k) / 1536})`;
    });
    for (const m of this.marks) m.place(k);
    this.keepIn();
  }

  /** A name that would run off the plate's side is pushed back in. */
  private keepIn() {
    for (const { e, at, x0, x1 } of this.tags) {
      const x = this.at(at)[0];
      const over = x + x1 - (this.W - 9);
      const under = 9 - (x + x0);
      e.style.setProperty('--nudge', `${over > 0 ? -over : under > 0 ? under : 0}px`);
    }
  }

  private fly(to: Camera): Promise<void> {
    cancelAnimationFrame(this.raf);
    const a = this.cam;
    const move = a ? Math.hypot(to.x - a.x, to.y - a.y) / Math.max(a.w, to.w) : 0;
    const zoom = a ? Math.abs(Math.log(to.w / a.w)) : 0;
    if (!a || this.still.matches || move + zoom < 0.004) {
      this.cam = to;
      this.draw();
      return Promise.resolve();
    }
    const ms = Math.min(1500, 500 + 900 * move + 520 * zoom);
    const t0 = performance.now();
    return new Promise((done) => {
      const tick = (now: number) => {
        const t = smooth(0, ms, now - t0);
        const w = a.w * (to.w / a.w) ** t;
        // Moving the centre in step with the zoom keeps the target from swinging out of sight.
        const s = Math.abs(to.w - a.w) < 1 ? t : (w - a.w) / (to.w - a.w);
        this.cam = { x: a.x + (to.x - a.x) * s, y: a.y + (to.y - a.y) * s, w };
        this.draw();
        if (t < 1) this.raf = requestAnimationFrame(tick);
        else done();
      };
      this.raf = requestAnimationFrame(tick);
    });
  }

  show(id: string) {
    const step = this.data.steps[id];
    if (!step || step === this.step) return;
    this.step = step;
    this.fill(step);
    this.clear();
    const turn = (this.turn = {});
    void this.fly(this.fit(step.view)).then(() => {
      if (turn === this.turn) this.mark(step);
    });
  }

  private clear() {
    for (const m of this.marks) {
      for (const e of m.els) {
        e.classList.add('leave');
        setTimeout(() => e.remove(), this.still.matches ? 0 : LEAVE);
      }
    }
    this.marks = [];
    this.tags = [];
  }

  /** What the map is showing, in words. */
  private fill(s: ClientStep) {
    this.card.replaceChildren(el('div', 'sm-when', s.when), el('div', 'sm-title', s.title), el('div', 'sm-text', s.text));
    if (s.key) {
      this.card.append(el('ul', '', ...s.key.map((k) => el('li', '', el('b', `num ${k.tone}`, k.n), el('i', '', k.when), link(k.href, k.text)))));
    }
    if (s.event) this.card.append(link(s.event.href, s.event.text, 'sm-event'));
    // Where the text itself speaks of its arrows the note only stands in for it on narrow screens, which leave the text out.
    if (s.marks.some((m) => m.t === 'route' || m.t === 'army')) this.card.append(el('div', /箭頭|路線|\barrows?\b|\broutes?\b/.test(s.text) ? 'sm-sketch told' : 'sm-sketch', this.data.sketch));
  }

  private mark(step: ClientStep) {
    this.clear();
    // All of them first, then their places: a route may run to the frame in the corner.
    this.marks = step.marks.map((m) => this.make(m));
    this.marks.forEach((m, i) => {
      for (const e of m.els) {
        e.style.setProperty('--d', `${step.marks[i].d ?? 0}s`);
        e.classList.add('mk');
      }
    });
    this.draw();
    this.arrange(step);
    const left = this.root.getBoundingClientRect().left;
    this.tags = step.marks.flatMap((m, i) => {
      if (m.t !== 'label' && m.t !== 'token' && m.t !== 'name') return [];
      const x = this.at(m.at)[0] + left;
      return [...this.marks[i].els[0].querySelectorAll<HTMLElement>('span')].map((e) => {
        const r = e.getBoundingClientRect();
        return { e, at: m.at, x0: r.left - x, x1: r.right - x };
      });
    });
    this.keepIn();
  }

  /** Moves the names and faces that would cover one another where the camera has come to rest (lib/story-settle.ts). */
  private arrange(step: ClientStep) {
    const box: Rect = [0, 0, this.W, this.card.offsetTop];
    const own = (i: number) => this.marks[i].els[0] as HTMLElement;
    const all = step.marks.map((m, i) => ({ m, i }));
    const tokens = all.filter(({ m }) => m.t === 'token');
    const faces = tokens.map(({ m, i }) => {
      const [x, y] = this.at((m as Of<'token'>).at);
      return { x, y, r: own(i).querySelector('img')!.offsetWidth / 2 };
    });
    spread(faces, box).forEach(([dx, dy], k) => {
      if (!dx && !dy) return;
      faces[k].x += dx;
      faces[k].y += dy;
      own(tokens[k].i).style.translate = `${dx}px ${dy}px`;
    });
    const named: { i: number; tag: Tag; span: HTMLElement }[] = [];
    for (const { m, i } of all) {
      if (m.t !== 'label' && m.t !== 'token' && m.t !== 'name') continue;
      const span = own(i).querySelector('span');
      if (!span) continue;
      const face = m.t === 'token' ? tokens.findIndex((t) => t.i === i) : undefined;
      const [x, y] = face === undefined ? this.at(m.at) : [faces[face].x, faces[face].y];
      const side = m.t === 'name' ? 'c' : m.side ?? 'c';
      const css = getComputedStyle(span);
      const gap = side === 'c' ? 0 : parseFloat({ n: css.bottom, s: css.top, e: css.left, w: css.right }[side]) || 0;
      named.push({ i, span, tag: { x, y, w: span.offsetWidth, h: span.offsetHeight, gap, side, face } });
    }
    const solid = all.filter(({ m }) => m.t === 'inset').map(({ i }): Rect => {
      const e = own(i);
      return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight];
    });
    const soft = all.flatMap(({ m }): Rect[] => {
      const r = m.t === 'heart' ? 17 : m.t === 'cross' ? 10 : m.t === 'label' && m.side ? 6 : 0;
      if (!r) return [];
      const [x, y] = this.at((m as Of<'label'>).at);
      return [[x - r, y - r, x + r, y + r]];
    });
    settle(named.map((n) => n.tag), faces, solid, soft, box).forEach(({ side, dx, dy }, k) => {
      const { i, tag, span } = named[k];
      if (side !== tag.side) own(i).classList.replace(tag.side, side);
      if (dx || dy) span.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  }

  private put<E extends HTMLElement | SVGElement>(e: E): E {
    (e instanceof SVGElement ? this.svg : this.names).append(e);
    return e;
  }
  /** Follows a place on the map. */
  private pin(els: Drawn['els'], at: Point): Drawn {
    return {
      els,
      place: () => {
        const [x, y] = this.at(at);
        for (const e of els) e.style.transform = `translate(${x}px, ${y}px)`;
      },
    };
  }

  private make(m: Mark<string>): Drawn {
    switch (m.t) {
      case 'label': {
        const e = this.put(el('div', `sm-label ${m.side ?? 'c'}`, el('span', '', m.text)));
        return this.pin(m.side ? [e, this.put(svg('circle', { r: 4.5, class: 'dot' }))] : [e], m.at);
      }
      case 'number': return this.pin([this.put(el('div', 'sm-number', el('b', `num ${m.tone}`, m.text)))], m.at);
      case 'name': return this.pin([this.put(el('div', 'sm-name', el('span', '', m.text)))], m.at);
      case 'token': {
        const { src, name } = this.data.people[m.who];
        const e = this.put(el('div', `sm-token ${m.side}${m.lost ? ' lost' : ''}`, this.face(src)));
        const text = m.name === undefined ? name : m.name;
        if (text) e.append(el('span', 'sm-who', text));
        return this.pin([e], m.at);
      }
      case 'inset': {
        const e = this.put(el('div', `sm-inset${m.lost ? ' lost' : ''}`, this.face(this.data.people[m.who].src), el('div', '', el('b', '', m.name), m.where)));
        return { els: [e], place: () => {} };
      }
      case 'route':
      case 'army': return this.stroke(m);
      case 'region': return this.region(m);
      case 'pulse': return this.pulse(m);
      case 'haze': {
        const e = el('div', `sm-haze${m.hot ? ' hot' : ''}`);
        this.names.prepend(e);
        const { place } = this.pin([e], m.at);
        return {
          els: [e],
          place: (k) => {
            place(k);
            e.style.setProperty('--r', `${m.r * k}px`);
          },
        };
      }
      case 'heart':
        return this.pin([this.put(svg('g', { class: `heart${m.gone ? ' gone' : ''}` },
          svg('circle', { r: 17, class: 'glow' }),
          svg('path', { d: 'M0,11C-15,1 -11,-11 -4.5,-9.5C-1.5,-9 0,-6.5 0,-5C0,-6.5 1.5,-9 4.5,-9.5C11,-11 15,1 0,11Z' })))], m.at);
      case 'cross': return this.pin([this.put(svg('path', { d: 'M-9,-9L9,9M9,-9L-9,9', class: 'cross' }))], m.at);
      case 'rock':
        return this.pin([this.put(svg('g', {}, svg('path', {
          class: `rock${m.falls ? ' falls' : ''}`,
          d: 'M-15,-3L-11,-11L-2,-14L9,-12L15,-4L12,6L3,13L-8,10Z M-11,-11L-3,-4L3,13 M-3,-4L9,-12 M-3,-4L-15,-3',
        })))], m.at);
      case 'fence': return this.fence(m);
    }
  }

  private face(src: string): HTMLImageElement {
    const img = new Image(88, 88);
    img.src = src;
    img.alt = '';
    return img;
  }

  /** A journey (dashed) or an army (an arrow), uncovered from its start by a mask drawn along it. */
  private stroke(m: Of<'route' | 'army'>): Drawn {
    const id = `sm-mask-${++serial}`;
    const cover = svg('path', { pathLength: 1, class: 'cover' });
    const mask = svg('mask', { id, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 9000, height: 9000 }, cover);
    const shape = svg('path', { class: m.t });
    const g = svg('g', { mask: `url(#${id})`, class: `tone-${m.tone}` }, shape);
    const head = m.t === 'route' ? svg('path', { class: 'tip' }) : null;
    if (head) g.append(head);
    const box = this.put(svg('g', {}, mask, g));
    return {
      els: [box],
      place: () => {
        const p = curve(m.pts.map((q) => this.at(q)));
        cover.setAttribute('d', line(p));
        if (!head) return shape.setAttribute('d', arrow(p, this.W < 560 ? 9 : 15));
        const b = p[p.length - 1];
        const [ux, uy] = towards(p[Math.max(0, p.length - 5)], b);
        const back = (s: number): Px => [b[0] - ux * 13 - uy * 6.5 * s, b[1] - uy * 13 + ux * 6.5 * s];
        shape.setAttribute('d', line(p.slice(0, -2)));
        head.setAttribute('d', `${line([back(1), b, back(-1)])}Z`);
      },
    };
  }

  private region(m: Of<'region'>): Drawn {
    const paths = m.ids.flatMap((id) => this.data.regions[id]).map((pts) => ({ pts, e: svg('path') }));
    const g = this.put(svg('g', { class: `region tone-${m.tone}` }, ...paths.map((p) => p.e)));
    return {
      els: [g],
      place: () => {
        for (const { pts, e } of paths) e.setAttribute('d', `${line(pts.map((q) => this.at(q)))}Z`);
      },
    };
  }

  private pulse(m: Of<'pulse'>): Drawn {
    const rings = [0, 1, 2].map((i) => svg('circle', { class: 'wave', style: `--i:${i}` }));
    const g = this.put(svg('g', { class: `tone-${m.tone satisfies Tone}` }, ...rings));
    const { place } = this.pin([g], m.at);
    return {
      els: [g],
      place: (k) => {
        place(k);
        for (const c of rings) c.setAttribute('r', String(m.r * k));
      },
    };
  }

  /** A ring of posts with a veil and a rope between them. */
  private fence(m: Of<'fence'>): Drawn {
    const N = 18;
    const veil = svg('path', { class: 'veil' });
    const rope = svg('path', { class: 'rope', pathLength: 1 });
    const posts = Array.from({ length: N }, () => svg('path', { d: 'M-2.6,0L-1.8,-13L1.8,-13L2.6,0Z', class: 'post' }));
    const g = this.put(svg('g', { class: `fence${m.still ? ' still' : ''}` }, veil, rope, ...posts));
    return {
      els: [g],
      place: (k) => {
        const [x, y] = this.at(m.at);
        const feet = posts.map((_, i): Px => {
          const a = ((i + 0.5) / N) * 2 * Math.PI + Math.PI / 2;
          const j = 1 + 0.07 * Math.sin(i * 2.4);
          return [x + Math.cos(a) * m.rx * k * j, y + Math.sin(a) * m.ry * k * j];
        });
        feet.forEach(([a, b], i) => posts[i].setAttribute('transform', `translate(${a} ${b})`));
        const ring = line(feet.map(([a, b]) => [a, b - 9]));
        rope.setAttribute('d', ring);
        veil.setAttribute('d', ring);
      },
    };
  }
}

/** Runs the map of every `.story` on the page from the JSON in `#story-data`. */
export function startStories() {
  const source = document.getElementById('story-data');
  if (!source) return;
  const data = JSON.parse(source.textContent!) as ClientStory;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  for (const story of document.querySelectorAll<HTMLElement>('.story')) {
    const map = story.querySelector<HTMLElement>('.sm')!;
    const stage = new Stage(map, data, still);
    const steps = [...story.querySelectorAll<HTMLElement>('[data-step]')];
    let now: HTMLElement | null = null;
    // Use the same reading line for chapter links and scrolling, even when mobile browser bars collapse.
    const chapters = [...story.querySelectorAll<HTMLElement>('.chap')];
    const starts = new Map(steps.map((step) => [step, step]));
    for (const chapter of chapters) {
      const first = chapter.querySelector<HTMLElement>('[data-step]');
      if (first) starts.set(first, chapter);
    }
    const read = () => {
      const m = map.getBoundingClientRect();
      const y = parseFloat(getComputedStyle(chapters[0]).scrollMarginTop)
        + parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 0.5;
      let cur = steps[0];
      for (const e of steps) {
        if (starts.get(e)!.getBoundingClientRect().top > y) break;
        cur = e;
      }
      // Prepare the first scene offscreen, but mark it only once the whole map fits.
      const reading = m.top <= 0.5;
      if (cur === now) {
        cur.classList.toggle('on', reading);
        return;
      }
      now?.classList.remove('on');
      now = cur;
      cur.classList.toggle('on', reading);
      stage.show(cur.dataset.step!);
    };
    let queued = false;
    const ask = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        read();
      });
    };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    read();
  }
}
