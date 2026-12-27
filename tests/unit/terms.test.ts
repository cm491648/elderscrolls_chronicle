import { describe, expect, test } from 'vitest';
import { nameTerms, plainText, renderTerms, splitNotes, termIds } from '../../src/lib/terms';
import type { TermInfo } from '../../src/lib/types';

const terms = new Map<string, TermInfo>([
  ['nords', { id: 'nords', name: { en: 'Nords', 'zh-tw': '諾德人' } }],
  ['skyrim', { id: 'skyrim', name: { en: 'Skyrim', 'zh-tw': '天際' }, summary: { en: 'A northern province.', 'zh-tw': '北方的省份。' } }],
]);

describe('termIds', () => {
  test('lists ids in order, with repeats', () => {
    expect(termIds('{{nords}} came to {{skyrim|the north}}; {{nords}} stayed.')).toEqual(['nords', 'skyrim', 'nords']);
  });
});

describe('splitNotes', () => {
  test('splits at a notes heading in either language', () => {
    expect(splitNotes('Story.\n\n## 註\n\nNote.')).toEqual({ story: 'Story.', notes: 'Note.' });
    expect(splitNotes('Story.\n\n## Notes\n\nNote.')).toEqual({ story: 'Story.', notes: 'Note.' });
  });
  test('no heading means no notes', () => {
    expect(splitNotes('Story only.')).toEqual({ story: 'Story only.', notes: null });
  });
});

describe('renderTerms', () => {
  const href = (id: string) => `/zh-tw/glossary/#${id}`;
  test('zh: in a story, a link to the term, described by its tooltip text', () => {
    expect(renderTerms('{{nords}}與{{nords}}', 'zh-tw', terms, href)).toBe(
      '<a class="term" href="/zh-tw/glossary/#nords" data-term="nords" aria-describedby="term-desc-nords">諾德人</a>與' +
        '<a class="term" href="/zh-tw/glossary/#nords" data-term="nords" aria-describedby="term-desc-nords">諾德人</a>',
    );
  });
  test('en: custom display text', () => {
    expect(renderTerms('{{skyrim|the north}}', 'en', terms, (id) => `/en/glossary/#${id}`)).toBe(
      '<a class="term" href="/en/glossary/#skyrim" data-term="skyrim" aria-describedby="term-desc-skyrim">the north</a>',
    );
  });
  test('a term with nowhere to link is plain bold text', () => {
    expect(renderTerms('{{skyrim}}', 'en', terms, () => null)).toBe('<b class="term">Skyrim</b>');
  });
  test('unknown ids throw', () => {
    expect(() => renderTerms('{{ghost}}', 'en', terms)).toThrow('Unknown term "ghost"');
  });
  test('section pages render terms as plain bold text', () => {
    const terms = new Map([['thalmor', { id: 'thalmor', name: { en: 'Thalmor', 'zh-tw': '梭默' } }]]);
    expect(renderTerms('The {{thalmor}}.', 'en', terms)).toBe('The <b class="term">Thalmor</b>.');
  });
});

describe('a biography’s chapters', () => {
  test('a term is linked where it first appears, with no tooltip, and plain text after that', () => {
    expect(renderTerms('{{nords}}, {{nords}}, {{nords|他們}}, {{skyrim}}', 'zh-tw', terms, (id) => (id === 'nords' ? '/n' : null), true)).toBe(
      '<a class="term" href="/n">諾德人</a>, 諾德人, 他們, <b class="term">天際</b>',
    );
  });
  test('notes keep their Markdown and name their terms', () => {
    expect(nameTerms('- **{{nords}}** {{skyrim|北方}}', 'zh-tw', terms)).toBe('- **諾德人** 北方');
  });
});

describe('plainText', () => {
  test('replaces markup and strips markdown', () => {
    expect(plainText('**{{nords}}** reached {{skyrim}}.', 'zh-tw', terms)).toBe('諾德人 reached 天際.');
  });
});
