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
  /** The biography it belongs to, or the topic it was drawn for. */
  person?: string;
  topic?: string;
}

export interface Portrait {
  src: string;
  srcset: { href: string; width: number }[];
  width: number;
  height: number;
}

export const PORTRAIT_WIDTHS = [320, 640] as const;

const portraits = new Map((portraitData as PortraitEntry[]).map((p) => [p.id, p]));
const plates = bioPlateData as BioPlateEntry[];

export function portraitFor(id: string): Portrait | null {
  const p = portraits.get(id);
  if (!p) return null;
  const srcset = PORTRAIT_WIDTHS.map((width) => ({ href: `/portraits/${id}-${width}.webp`, width }));
  return { src: srcset[0].href, srcset, width: p.width, height: p.height };
}

/** The biography's own plate, in the page language, for the chapter marked `plate`; null for most people. */
export function bioPlateFor(person: string, lang: Lang): Illustration | null {
  const p = plates.find((x) => x.person === person);
  return p ? plateView(p, lang) : null;
}

/** A plate by its own id, for a topic's chapter. */
export function plateById(id: string, lang: Lang): Illustration | null {
  const p = plates.find((x) => x.id === id);
  return p ? plateView(p, lang) : null;
}

function plateView(p: BioPlateEntry, lang: Lang): Illustration {
  const plate = illustrationFor(p, lang);
  // illustrationFor builds /illustrations/<id>…; a biography plate lives in its own folder.
  const move = (href: string) => href.replace(/^\/illustrations\//, '/bio-plates/');
  return { ...plate, src: move(plate.src), srcset: plate.srcset.map((s) => ({ ...s, href: move(s.href) })) };
}
