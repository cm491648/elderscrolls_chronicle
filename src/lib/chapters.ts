// A biography's or topic's text in chapters (docs/superpowers/specs/2026-12-28-biography-chapters-design.md): an opening, then
// `## Title | when` sections, each with its own `### 註` / `### Notes`. Pictures and event links come from the English
// file's `chapters` list, in the same order.

export interface ChapterText {
  title: string;
  /** `第二紀元 230 年前後`, as written: the sources rarely allow an exact date. */
  when: string;
  body: string;
  notes: string | null;
}

/** One entry of a biography's `chapters` frontmatter. */
export interface ChapterMeta {
  id: string;
  event?: string;
  plate?: boolean;
  more?: string[];
}

const NOTES = /^###[ \t]+(?:註|Notes)[ \t]*$/m;

export function splitChapters(md: string): { opening: string; chapters: ChapterText[] } {
  const [opening, ...parts] = md.replace(/\r\n/g, '\n').split(/^##[ \t]+/m);
  return {
    opening: opening.trim(),
    chapters: parts.map((part) => {
      const line = part.split('\n', 1)[0];
      const [title, when, extra] = line.split('|').map((s) => s.trim());
      if (!title || !when || extra !== undefined) throw new Error(`A chapter's heading is "Title | when", not "${line}"`);
      const [body, notes = null] = part.slice(line.length).split(NOTES);
      return { title, when, body: body.trim(), notes: notes?.trim() ?? null };
    }),
  };
}

/** Marks each paragraph that has a step on the topic's map (`data-step`); `key` gives a paragraph's, counted from 0. */
export function markSteps(html: string, key: (paragraph: number) => string | null): string {
  let n = 0;
  return html.replace(/<p>/g, () => {
    const step = key(n++);
    return step ? `<p data-step="${step}">` : '<p>';
  });
}

/** How long a text reads: Chinese characters, a word of a spaced script counting as 1.6 of them. */
export function readingLength(text: string): number {
  const han = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = text.match(/[\p{Script=Latin}\d’']+/gu)?.length ?? 0;
  return han + words * 1.6;
}

/** Where a chapter's notes stand: under its text, under its picture, or below both across the page. */
export type NotesPlace = 'text' | 'plate' | 'below';

/**
 * The place that leaves the least empty: beside a long text the room is under the picture. Long notes would make either
 * column much the taller, so they go below, as do those of a chapter with no picture.
 */
export function notesPlace(pictured: boolean, body: string, notes: string): NotesPlace {
  if (!pictured || readingLength(notes) > 200) return 'below';
  return readingLength(body) > 300 ? 'plate' : 'text';
}

/** `text-left` and `text-right` have a picture; `leather` and `paper` do not. */
export type ChapterLook = 'text-left' | 'text-right' | 'leather' | 'paper';

/**
 * How each chapter is set. Pictures change sides from one chapter to the next, starting again on the right after a
 * chapter without one. Those lie on leather across the page, or on the paper if the chapter before is on leather.
 */
export function chapterLooks(pictured: boolean[]): ChapterLook[] {
  const looks: ChapterLook[] = [];
  for (const picture of pictured) {
    const before = looks.at(-1);
    if (picture) looks.push(before === 'text-left' ? 'text-right' : 'text-left');
    else looks.push(before === 'leather' ? 'paper' : 'leather');
  }
  return looks;
}
