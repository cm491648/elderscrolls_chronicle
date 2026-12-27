// Pictures of the people with a biography (decisions/portraits-1, portraits-samples): a half-length portrait for the
// biographies index frame and the head of the biography, and, for a few biographies only, one plate of a scene the
// events never drew. Written by scripts/import-people-art.py.
import portraitData from '../content/portraits.json';
import bioPlateData from '../content/bio-plates.json';
import { illustrationFor, type Illustration, type IllustrationEntry } from './illustrations';
import type { Lang } from './types';

/** One entry of src/content/portraits.json: files public/portraits/<id>-320.webp and <id>-640.webp. */
export interface PortraitEntry {
  id: string;
  /** Pixel size of the larger file (the smaller has the same aspect ratio). */
  width: number;
  height: number;
}

/** One entry of src/content/bio-plates.json: files public/bio-plates/<id>.webp, <id>-960.webp and <id>-640.webp. */
export interface BioPlateEntry extends IllustrationEntry {
  /** The biography it belongs to. */
  person: string;
  /** It follows this top-level paragraph of the biography (1-based; the same in both languages). */
  after: number;
}

export interface Portrait {
  src: string;
  srcset: { href: string; width: number }[];
  width: number;
  height: number;
}

export const PORTRAIT_WIDTHS = [320, 640] as const;

const portraits = new Map((portraitData as PortraitEntry[]).map((p) => [p.id, p]));
const plates = new Map((bioPlateData as BioPlateEntry[]).map((p) => [p.person, p]));

export function portraitFor(id: string): Portrait | null {
  const p = portraits.get(id);
  if (!p) return null;
  const srcset = PORTRAIT_WIDTHS.map((width) => ({ href: `/portraits/${id}-${width}.webp`, width }));
  return { src: srcset[0].href, srcset, width: p.width, height: p.height };
}

/** The biography's own plate, in the page language, and the paragraph it follows; null for most people. */
export function bioPlateFor(person: string, lang: Lang): (Illustration & { after: number }) | null {
  const p = plates.get(person);
  if (!p) return null;
  const plate = illustrationFor(p, lang);
  // illustrationFor builds /illustrations/<id>…; a biography plate lives in its own folder.
  const move = (href: string) => href.replace(/^\/illustrations\//, '/bio-plates/');
  return { ...plate, src: move(plate.src), srcset: plate.srcset.map((s) => ({ ...s, href: move(s.href) })), after: p.after };
}

/**
 * Splits rendered HTML after its nth top-level paragraph (1-based), counting as splitStory does. Fewer paragraphs:
 * the cut falls after the last one; none: everything stays before.
 */
export function splitAfter(html: string, n: number): { before: string; after: string } {
  const ends: number[] = [];
  let depth = 0;
  const tag = /<(\/?)(p|blockquote|ul|ol|li|div|table)\b[^>]*>/gi;
  for (let m = tag.exec(html); m; m = tag.exec(html)) {
    const closing = m[1] === '/';
    if (!closing) depth++;
    else {
      depth--;
      if (depth === 0 && m[2].toLowerCase() === 'p') ends.push(m.index + m[0].length);
    }
  }
  if (ends.length === 0) return { before: html, after: '' };
  const cut = ends[Math.min(Math.max(n, 1), ends.length) - 1];
  return { before: html.slice(0, cut), after: html.slice(cut) };
}
