import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { chapterLooks, notesPlace, readingLength, splitChapters, type ChapterMeta } from '../../src/lib/chapters';
import plateData from '../../src/content/bio-plates.json';

describe('splitChapters', () => {
  test('an opening, then chapters with a date, a text and their own notes', () => {
    const md = 'One.\r\n\r\nTwo.\r\n\r\n## First | 1E 416\r\n\r\nText.\r\n\r\n### Notes\r\n\r\n- **A.** b\r\n\r\n## Second | Later\r\n\r\nMore.\r\n';
    expect(splitChapters(md)).toEqual({
      opening: 'One.\n\nTwo.',
      chapters: [
        { title: 'First', when: '1E 416', body: 'Text.', notes: '- **A.** b' },
        { title: 'Second', when: 'Later', body: 'More.', notes: null },
      ],
    });
    expect(splitChapters('始\n\n## 題 | 年\n\n文\n\n### 註\n\n- **甲** 乙').chapters[0].notes).toBe('- **甲** 乙');
  });

  test('a heading without a date is an error', () => {
    expect(() => splitChapters('a\n\n## No date\n\nb')).toThrow(/No date/);
    expect(() => splitChapters('a\n\n## A | b | c\n\nb')).toThrow(/Title \| when/);
  });
});

test('readingLength counts Chinese characters, and a spaced word as 1.6 of them', () => {
  expect(readingLength('尼瑞瓦，王。')).toBe(4);
  expect(readingLength('the king of 416')).toBeCloseTo(6.4);
});

test('notesPlace: under a short text, under the picture beside a long one, below when long or with no picture', () => {
  expect(notesPlace(true, '文'.repeat(200), '註')).toBe('text');
  expect(notesPlace(true, '文'.repeat(400), '註')).toBe('plate');
  expect(notesPlace(true, '文'.repeat(400), '註'.repeat(250))).toBe('below');
  expect(notesPlace(false, '文', '註')).toBe('below');
});

describe('chapterLooks', () => {
  test('pictures change sides, starting again after a chapter without one', () => {
    expect(chapterLooks([true, true, true])).toEqual(['text-left', 'text-right', 'text-left']);
    expect(chapterLooks([true, false, true])).toEqual(['text-left', 'leather', 'text-left']);
  });
  test('two chapters in a row without a picture are not both on leather', () => {
    expect(chapterLooks([false, false, false])).toEqual(['leather', 'paper', 'leather']);
  });
});

describe('the written biographies', () => {
  const read = (lang: string, id: string) => {
    const [, front, ...rest] = readFileSync(`src/content/biographies/${lang}/${id}.md`, 'utf-8').replace(/\r\n/g, '\n').split(/^---$/m);
    const data = (parse(front) ?? {}) as { status?: string; chapters?: ChapterMeta[]; facts?: { basis?: string }[] };
    return { data, ...splitChapters(rest.join('---')) };
  };
  const all = readdirSync('src/content/biographies/en').map((f) => f.replace(/\.md$/, ''));
  const written = all.filter((id) => read('en', id).data.status === 'published');
  const markers = (s: string | null) => new Set([...(s ?? '').matchAll(/{{([^}|]+)/g)].map((m) => m[1]));

  test('there are some', () => expect(written.length).toBeGreaterThanOrEqual(7));

  test.each(written)('%s: the same chapters in both languages, each with an opening before them', (id) => {
    const [en, zh] = [read('en', id), read('zh-tw', id)];
    const meta = en.data.chapters!;
    for (const x of [en, zh]) {
      expect(x.opening.length).toBeGreaterThan(60);
      expect(x.chapters.length).toBe(meta.length);
      expect(x.data.facts!.length).toBeGreaterThan(1);
    }
    expect(zh.data.facts!.map((f) => !!f.basis)).toEqual(en.data.facts!.map((f) => !!f.basis));
    expect(new Set(meta.map((c) => c.id)).size).toBe(meta.length);
    meta.forEach((c, i) => {
      const [e, z] = [en.chapters[i], zh.chapters[i]];
      expect((z.notes?.match(/^- /gm) ?? []).length, c.id).toBe((e.notes?.match(/^- /gm) ?? []).length);
      expect(z.body.split('\n\n').length, c.id).toBe(e.body.split('\n\n').length);
      // Years agree: every one in the English chapter is in the Chinese chapter or its date, and the other way round.
      const years = (t: { when: string; body: string }) => new Set(`${t.when} ${t.body}`.replace(/\dE/g, '').match(/\d+/g) ?? []);
      expect([...years(z)].sort(), c.id).toEqual([...years(e)].sort());
      for (const ev of [c.event, ...(c.more ?? [])]) if (ev) expect(existsSync(`src/content/events/en/${ev}.md`), ev).toBe(true);
    });
  });

  test.each(written)('%s: the same terms are marked in both languages', (id) => {
    const text = (lang: string) => readFileSync(`src/content/biographies/${lang}/${id}.md`, 'utf-8');
    expect([...markers(text('zh-tw'))].sort()).toEqual([...markers(text('en'))].sort());
  });

  test('a person’s plate stands in exactly one of their chapters', () => {
    const plates = (plateData as { person?: string }[]).flatMap((p) => p.person ?? []).sort();
    const used = written.flatMap((id) => read('en', id).data.chapters!.filter((c) => c.plate).map(() => id)).sort();
    expect(used).toEqual(plates);
  });
});
