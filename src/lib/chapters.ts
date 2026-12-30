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
