// The section pages' data (topics, biographies, glossary) for one language, built once per build from the content
// collections and the chronicle data. Server only: pages embed what they show, never this whole object.
import { getCollection } from 'astro:content';
import { marked } from 'marked';
import { loadChronicle, renderChapter } from './data';
import { chapterLooks, markSteps, notesPlace, splitChapters, type ChapterLook, type ChapterMeta, type NotesPlace } from './chapters';
import { illustrationFor, type Illustration, type IllustrationEntry } from './illustrations';
import { bioPlateFor, plateById } from './people-art';
import { biographyUrl, eventUrl, glossaryUrl } from './paths';
import { lifeMapOf, stepKey, storyMapFor, storyMapOf } from './story-map';
import type { ClientStory, StoryMap } from './story-marks';
import { t } from '../i18n';
import illustrationData from '../content/illustrations.json';
import { createTimescale } from './timescale';
import { eraSpan, formatSpan, originalTitle } from './format';
import { nameTerms, plainText, termIds } from './terms';
import {
  bindingOf, byFirstMainEvent, byLastEvent, glossaryEntries, glossaryTopics, personEvents, personTopics, sortByTimeline,
  termEventIndex,
} from './sections';
import type { EntryStatus, EventSummary, GlossaryCategory, Lang, PersonName, Source } from './types';

export interface TopicView {
  id: string;
  title: string;
  /** The English title under a translated one; null on English pages. */
  titleEn: string | null;
  summary: string;
  status: EntryStatus;
  /** In timeline order. */
  events: EventSummary[];
  /** `1E 780 – 4E 180`; null for a topic with no events yet. */
  span: string | null;
  /** `第一至第四紀元` (format.ts eraSpan), for the topic's cover; null for a topic with no events yet. */
  eras: string | null;
  /** The cover's colour on the topics index (sections.ts bindingOf). */
  binding: string;
  people: PersonName[];
  /** Null while planned. */
  article: TopicArticle | null;
}

export interface Comparison {
  title: string;
  lead: string;
  sides: { name: string; source: string }[];
  rows: { label: string; cells: string[] }[];
}

export interface TopicChapter {
  id: string;
  title: string;
  when: string;
  /** Paragraphs with a step on the map carry its key (`data-step`). */
  html: string;
  notesHtml: string | null;
  plate: Illustration | null;
  event: EventSummary | null;
  more: EventSummary[];
}

export interface TopicArticle {
  facts: { label: string; value: string; basis?: string }[];
  opening: string;
  /** The chapters before the comparison and those after it; one run without a comparison. */
  runs: TopicChapter[][];
  compare: Comparison | null;
  map: ClientStory;
  /** The topic's events that no chapter links to. */
  otherEvents: EventSummary[];
  sources: Source[];
}

export interface SectionTopicLink {
  id: string;
  title: string;
  status: EntryStatus;
}

export interface ChapterView {
  id: string;
  title: string;
  when: string;
  html: string;
  notesHtml: string | null;
  look: ChapterLook;
  plate: Illustration | null;
  notesAt: NotesPlace;
  /** The event it tells of, and others of the same time. */
  event: EventSummary | null;
  more: EventSummary[];
}

export interface BiographyView {
  facts: { label: string; value: string; basis?: string }[];
  opening: string;
  chapters: ChapterView[];
  /** The map that follows them; null where the chapters stand alone. */
  map: ClientStory | null;
  /** The person's events that no chapter links to. */
  otherEvents: EventSummary[];
  sources: Source[];
}

export interface PersonView {
  id: string;
  name: Record<Lang, string>;
  summary: string;
  /** In timeline order; `main` when the event lists them among its people. */
  events: { event: EventSummary; main: boolean }[];
  /** Their portrait's leather on the biographies index (sections.ts bindingOf, as the topics' books). */
  binding: string;
  topics: SectionTopicLink[];
  /** Null while it is planned. */
  biography: BiographyView | null;
}

export interface GlossaryView {
  id: string;
  name: Record<Lang, string>;
  category: GlossaryCategory;
  summary: string | null;
  /** The events whose text marks the term (for a person, also those listing them), in timeline order. */
  events: EventSummary[];
  /** Published topics whose text marks the term (for a person, also the topics about them). */
  topics: SectionTopicLink[];
  /** A person with a biography: link to it. */
  biography: boolean;
}

export interface SectionsData {
  /** Ordered by their last event (sections.ts byLastEvent); topics with no events last. */
  topics: TopicView[];
  /** The people with a biography (everyone else is in the glossary), by their first main event (sections.ts byFirstMainEvent). */
  people: PersonView[];
  /** glossary.json's terms and every person people.json has that it lacks. */
  glossary: GlossaryView[];
}

const cache = new Map<Lang, Promise<SectionsData>>();

export function loadSections(lang: Lang): Promise<SectionsData> {
  if (!cache.has(lang)) cache.set(lang, build(lang));
  return cache.get(lang)!;
}

async function build(lang: Lang): Promise<SectionsData> {
  const chronicle = await loadChronicle(lang);
  const [evEn, evZh, topicsEn, topicsZh, biosEn, biosZh, gloss] = await Promise.all([
    getCollection('events'),
    getCollection('eventsZhTw'),
    getCollection('topics'),
    getCollection('topicsZhTw'),
    getCollection('biographies'),
    getCollection('biographiesZhTw'),
    getCollection('glossary'),
  ]);
  const events = chronicle.summaries;
  const byId = new Map(events.map((e) => [e.id, e]));
  const order = new Map(createTimescale(events).ordered.map((id, i) => [id, i]));
  const inOrder = (ids: string[]) => sortByTimeline(ids, order).map((id) => byId.get(id)!);
  const termIndex = termEventIndex(Object.fromEntries((lang === 'en' ? evEn : evZh).map((e) => [e.id, e.body ?? ''])));
  const hasBiography = new Set(biosEn.map((b) => b.id));
  // Every person, not only chronicle.personNames: a topic may name someone no event lists.
  const personName = new Map<string, PersonName>(
    chronicle.people.map(({ id, name }) => [id, { id, name: name[lang], ...(hasBiography.has(id) ? { biography: true as const } : {}) }]),
  );

  const topicText = new Map((lang === 'en' ? topicsEn : topicsZh).map((t) => [t.id, t]));
  const enTitles = new Map(topicsEn.map((t) => [t.id, t.data.title]));
  // Each topic sits where its story ends.
  const ordered = byLastEvent(topicsEn.map(({ id, data }) => ({ id, data, events: data.events })), order);
  const plates = new Map((illustrationData as IllustrationEntry[]).map((e) => [e.id, e]));
  const glossaryIds = new Set(gloss.map((g) => g.id));
  /** Where a term leads from a biography or a topic; nowhere from the biography of the same person. */
  const termHref = (self?: string) => (term: string) =>
    term === self ? null : hasBiography.has(term) ? biographyUrl(lang, term) : glossaryIds.has(term) || personName.has(term) ? glossaryUrl(lang, term) : null;
  const notesOf = (notes: string | null) =>
    notes === null ? null : (marked.parse(nameTerms(notes, lang, chronicle.terms), { async: false }) as string);
  const eventOf = (where: string) => (eid: string) => {
    const found = byId.get(eid);
    if (!found) throw new Error(`${where}: unknown event "${eid}"`);
    return found;
  };
  const eventPlate = (id?: string) => {
    const entry = id ? plates.get(id) : undefined;
    return entry ? illustrationFor(entry, lang) : null;
  };

  const mapOf = (story: StoryMap, event: (id: string) => EventSummary) =>
    storyMapFor(story, lang, {
      // Someone the glossary names but people.json does not (Miraak).
      person: (p) => personName.get(p)?.name ?? gloss.find((g) => g.id === p)!.data.name[lang],
      event: (e) => ({ href: eventUrl(lang, e), title: event(e).title }),
      seeEvent: (title) => t(lang, 'seeEvent', { title }),
      sketch: t(lang, 'storySketch'),
    });
  /** A chapter's paragraphs, those with a step on the map carrying its key. */
  const stepped = (html: string, story: StoryMap | null, chapter: string) =>
    story ? markSteps(html, (n) => (story[chapter]?.[n] ? stepKey(chapter, n) : null)) : html;

  /** A written topic: chapters beside its map (docs/superpowers/specs/2026-12-29-topic-story-map-design.md). */
  const articleOf = (id: string, evs: EventSummary[]): TopicArticle => {
    const meta = topicsEn.find((x) => x.id === id)!.data;
    const text = topicText.get(id)!;
    const where = `topic ${id}`;
    const event = eventOf(where);
    const { opening, chapters } = splitChapters(text.body ?? '');
    const list = meta.chapters ?? [];
    if (list.length !== chapters.length) throw new Error(`${where}: ${chapters.length} chapters in ${lang}, ${list.length} in its frontmatter`);
    const story = storyMapOf(id);
    if (!story) throw new Error(`${where}: no story map (src/story-maps/${id}.ts)`);
    const render = (md: string, chapter: string) => stepped(renderChapter(md, lang, chronicle.terms, termHref()), story, chapter);
    const runs: TopicChapter[][] = [[]];
    list.forEach((c, i) => {
      const { title, when, body, notes } = chapters[i];
      const plate = c.plate ? plateById(c.plate, lang) : eventPlate(c.event);
      if (c.plate && !plate) throw new Error(`${where}: unknown plate "${c.plate}"`);
      const caption = c.plate ? text.data.captions?.[c.plate] : undefined;
      runs[runs.length - 1].push({
        id: c.id,
        title,
        when,
        html: render(body, c.id),
        notesHtml: notesOf(notes),
        plate: plate && caption ? { ...plate, caption } : plate,
        event: c.event ? event(c.event) : null,
        more: (c.more ?? []).map(event),
      });
      if (c.compare && i === list.length - 1) throw new Error(`${where}: the comparison stands between two chapters, not after the last`);
      if (c.compare) runs.push([]);
    });
    const linked = new Set(list.flatMap((c) => [c.event, ...(c.more ?? [])]));
    return {
      facts: text.data.facts ?? [],
      opening: render(opening, 'opening'),
      runs,
      compare: text.data.compare ?? null,
      map: mapOf(story, event),
      otherEvents: evs.filter((e) => !linked.has(e.id)),
      sources: meta.sources ?? [],
    };
  };

  const topics: TopicView[] = ordered.map(({ id, data }) => {
    const text = topicText.get(id)!;
    const evs = inOrder(data.events);
    const peopleIds = data.people ?? [...new Set(evs.flatMap((e) => e.people))];
    return {
      id,
      title: text.data.title,
      titleEn: originalTitle(lang, text.data.title, enTitles.get(id)),
      summary: text.data.summary,
      status: data.status,
      events: evs,
      span: evs.length ? formatSpan(evs[0], evs[evs.length - 1], lang) : null,
      eras: evs.length ? eraSpan(evs[0].era, evs[evs.length - 1].era, lang) : null,
      binding: bindingOf(id),
      people: peopleIds.map((pid) => personName.get(pid)!),
      article: data.status === 'published' ? articleOf(id, evs) : null,
    };
  });
  const topicRefs = topics.map((t) => ({
    id: t.id,
    title: t.title,
    status: t.status,
    events: t.events.map((e) => e.id),
    people: t.people.map((p) => p.id),
  }));
  const link = ({ id, title, status }: SectionTopicLink) => ({ id, title, status });

  const bioText = new Map((lang === 'en' ? biosEn : biosZh).map((b) => [b.id, b]));
  const bios = new Map(
    biosEn.map(({ id, data }) => [
      id,
      {
        meta: data,
        text: bioText.get(id)!,
      },
    ]),
  );
  /** A published biography in chapters (chapters.ts); `life` is what personEvents found. */
  const biographyOf = (id: string, life: EventSummary[]): BiographyView | null => {
    const { meta, text } = bios.get(id)!;
    if (meta.status !== 'published') return null;
    const { opening, chapters } = splitChapters(text.body ?? '');
    const list: ChapterMeta[] = meta.chapters ?? [];
    if (list.length !== chapters.length) throw new Error(`biography ${id}: ${chapters.length} chapters in ${lang}, ${list.length} in its frontmatter`);
    const event = eventOf(`biography ${id}`);
    const href = termHref(id);
    const story = lifeMapOf(id);
    const pictures = list.map((c) => (c.plate ? bioPlateFor(id, lang) : eventPlate(c.event)));
    const looks = chapterLooks(pictures.map((p) => p !== null));
    const linked = new Set(list.flatMap((c) => [c.event, ...(c.more ?? [])]));
    return {
      facts: text.data.facts ?? [],
      opening: stepped(renderChapter(opening, lang, chronicle.terms, href), story, 'opening'),
      map: story && mapOf(story, event),
      chapters: chapters.map(({ title, when, body, notes }, i) => ({
        id: list[i].id,
        title,
        when,
        html: stepped(renderChapter(body, lang, chronicle.terms, href), story, list[i].id),
        notesHtml: notesOf(notes),
        look: looks[i],
        plate: pictures[i],
        notesAt: notesPlace(pictures[i] !== null, plainText(body, lang, chronicle.terms), plainText(notes ?? '', lang, chronicle.terms)),
        event: list[i].event ? event(list[i].event!) : null,
        more: (list[i].more ?? []).map(event),
      })),
      otherEvents: life.filter((e) => !linked.has(e.id)),
      sources: meta.sources ?? [],
    };
  };
  /** A person's events (main or only mentioned), in timeline order. */
  const lifeOf = (id: string) => {
    const found = personEvents(id, events, termIndex);
    const main = new Set(found.filter((f) => f.main).map((f) => f.id));
    const sorted = inOrder(found.map((f) => f.id)).map((event) => ({ event, main: main.has(event.id) }));
    return { main, sorted };
  };
  // Each person sits where they first take the stage.
  const people: PersonView[] = byFirstMainEvent(
    chronicle.people
      .filter((p) => bios.has(p.id))
      .map((p) => {
        const { main, sorted } = lifeOf(p.id);
        return {
          id: p.id,
          name: p.name,
          summary: p.summary[lang],
          events: sorted,
          binding: bindingOf(p.id),
          topics: personTopics(topicRefs, p.id, main).map(link),
          biography: biographyOf(p.id, sorted.map((e) => e.event)),
        };
      }),
    order,
  );

  const peopleIds = new Set(chronicle.people.map((p) => p.id));
  const topicTerms = new Map(topicsEn.map((t) => [t.id, new Set(termIds(topicText.get(t.id)?.body ?? ''))]));
  const entries = glossaryEntries(
    gloss.map(({ id, data: { name, category, summary } }) => ({ id, name, category, summary })),
    chronicle.people,
  );
  const glossary: GlossaryView[] = entries.map((g) => {
    // A person's entry keeps what a page of their own would list: every event naming them, and the (published)
    // topics about them.
    const life = peopleIds.has(g.id) ? lifeOf(g.id) : null;
    return {
      id: g.id,
      name: g.name,
      category: g.category,
      summary: g.summary?.[lang] ?? null,
      events: life ? life.sorted.map((e) => e.event) : inOrder(termIndex.get(g.id) ?? []),
      topics: glossaryTopics(topicRefs, g.id, topicTerms, life?.main ?? null).map(link),
      biography: bios.has(g.id),
    };
  });

  return { topics, people, glossary };
}
