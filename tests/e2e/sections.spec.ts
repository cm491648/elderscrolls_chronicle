import { readdirSync, readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { eventTitle, openApp, readJson, storyTitle, waitForStill } from './helpers';

const NAV = { zh: '網站導覽', en: 'Site sections' };

/** The site navigation; on narrow screens its menu is opened first, as a reader would. */
async function nav(page: Page, name: string) {
  const region = page.getByRole('navigation', { name });
  const toggle = region.locator('.nav-toggle');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(region.locator('#site-nav-list')).toBeVisible();
  }
  return region;
}

const CURRENT: [string, string][] = [
  ['/zh-tw/', '地圖與時間軸'],
  ['/zh-tw/events/great-war/', '地圖與時間軸'],
  ['/zh-tw/topics/', '專題'],
  ['/zh-tw/topics/great-war/', '專題'],
  ['/zh-tw/biographies/', '人物'],
  ['/zh-tw/biographies/tiber-septim/', '人物'],
  ['/zh-tw/glossary/', '用語表'],
  ['/zh-tw/about/', '關於本站'],
];

for (const [path, label] of CURRENT) {
  test(`${path} marks "${label}" as the current section`, async ({ page }) => {
    await openApp(page, path);
    const region = await nav(page, NAV.zh);
    await expect(region.locator('a[aria-current="page"]')).toHaveText(label);
    await expect(region.getByRole('link')).toHaveCount(5);
  });
}

test('the menu closes on Escape and gives the focus back to its button', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'the menu button only shows on narrow screens');
  await openApp(page, '/zh-tw/');
  const toggle = page.locator('.nav-toggle');
  const before = (await page.locator('.topbar').boundingBox())!.height;
  await toggle.click();
  await expect(page.locator('#site-nav-list')).toBeVisible();
  expect((await page.locator('.topbar').boundingBox())!.height).toBe(before);
  await page.keyboard.press('Escape');
  await expect(page.locator('#site-nav-list')).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('switching language stays on the same page', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/tiber-septim/');
  await page.locator('.lang-switch').click();
  await expect(page).toHaveURL(/\/en\/biographies\/tiber-septim\/$/);
  await expect(page.locator('h1')).toHaveText('Tiber Septim');
});

test('a person page lists their events and opens them', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/tiber-septim/');
  const crowned = eventTitle('zh-tw', 'tiber-septim-crowned');
  await page.getByRole('link', { name: `看事件：${crowned}`, exact: true }).click();
  await expect(page).toHaveURL(/\/zh-tw\/events\/tiber-septim-crowned\/$/);
  await expect(storyTitle(page)).toHaveText(crowned);
});

test('every biography is written: none says it is being written', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/tiber-septim/');
  await expect(page.locator('.chap').first()).toBeVisible();
  await expect(page.locator('.wip')).toHaveCount(0);
  await openApp(page, '/zh-tw/biographies/');
  await expect(page.locator('#people-list')).not.toContainText('施工中');
});

test('only people with a biography have a page; the index sends everyone else to the glossary', async ({ page, request }) => {
  expect((await request.get('/zh-tw/biographies/lorkhan/')).status()).toBe(404);
  await openApp(page, '/zh-tw/biographies/');
  await expect(page.locator('#people-list > li')).toHaveCount(readdirSync('src/content/biographies/en').length);
  await page.getByRole('link', { name: '其他人物請見用語表。' }).click();
  await expect(page).toHaveURL(/\/zh-tw\/glossary\/$/);
});

test('the biographies index: a row a person, in the order they take the stage, each opening their biography', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/');
  const rows = page.locator('#people-list > li');
  const order = await rows.evaluateAll((lis) => lis.map((li) => li.getAttribute('data-person')!));
  expect([...order].sort()).toEqual(readdirSync('src/content/biographies/en').map((f) => f.replace(/\.md$/, '')).sort());
  // Ysgramor (Merethic Era) → Nerevar (1E 700) → Tiber Septim (2E) → Uriel VII (3E) → Titus Mede II (4E).
  const chain = ['ysgramor', 'nerevar', 'tiber-septim', 'uriel-septim-vii', 'titus-mede-ii'].map((id) => order.indexOf(id));
  expect(chain).toEqual([...chain].sort((a, b) => a - b));
  for (const id of order) {
    await expect(page.locator(`[data-person="${id}"] h2 a`)).toHaveAttribute('href', `/zh-tw/biographies/${id}/`);
  }
  // Name, English name, events and summary beside a decorative portrait; no era headings, no search.
  const row = page.locator('[data-person="tiber-septim"]');
  await expect(row.locator('.section-en')).toHaveText('Tiber Septim');
  await expect(row.locator('.meta-line')).toHaveText(/^\s*\d+ 則事件\s*$/);
  await expect(row.locator('.meta-line')).not.toContainText('紀元'); // no years (decisions/sections-round4)
  await expect(row.locator('.portrait')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.section-main h2')).toHaveCount(order.length);
  await expect(page.getByRole('searchbox')).toHaveCount(0);
  // The whole row opens the biography: the name's link stretches over it.
  await row.locator('.portrait').click({ force: true });
  await expect(page).toHaveURL(/\/zh-tw\/biographies\/tiber-septim\/$/);
});

// Every topic is written at the moment; the page of a planned one is tested again as soon as there is one.
const planned = readdirSync('src/content/topics/en').find((f) => /^status: planned$/m.test(readFileSync(`src/content/topics/en/${f}`, 'utf-8')))?.replace(/\.md$/, '');
test('a planned topic lists its events in timeline order', async ({ page }) => {
  test.skip(!planned, 'no topic is planned');
  await openApp(page, `/zh-tw/topics/${planned}/`);
  await expect(page.locator('.wip')).toContainText('施工中');
  const listed = readFileSync(`src/content/topics/en/${planned}.md`, 'utf-8').match(/^events: \[(.*)\]$/m)![1].split(', ');
  await expect(page.locator('.event-list li')).toHaveCount(listed.length);
  await expect(page.locator('.event-list li a').first()).toHaveText(eventTitle('zh-tw', listed[0]));
});

test('a written topic: its map follows the text, chapter by chapter', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openApp(page, '/zh-tw/topics/tribunal/');
  await expect(page.locator('.wip')).toHaveCount(0);
  await expect(page.locator('.bio-line li')).toHaveCount(10);
  await expect(page.locator('.chap h2')).toHaveCount(10);
  // Its book cover alone: the people have their own pages; the topic only links there.
  await expect(page.locator('.bio-top img')).toHaveCount(1);
  await expect(page.locator('.bio-top .cover img')).toHaveJSProperty('complete', true);
  const [first, second] = [page.locator('.sm').first(), page.locator('.sm').nth(1)];
  await expect(first.locator('.sm-title')).toHaveText('晨風與紅山');

  await page.locator('.bio-line a', { hasText: '心臟與誓言' }).click();
  await page.locator('[data-step="oath-0"]').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(first.locator('.sm-title')).toHaveText('紅山之戰');
  await expect(first.locator('.sm-token')).toHaveCount(1);
  await expect(first.locator('.sm-token img')).toHaveJSProperty('complete', true);
  await expect(page.locator('[data-step="oath-0"]')).toHaveClass(/on/);
  await expect(first.locator('.sm-event')).toHaveAttribute('href', /\/zh-tw\/events\/battle-of-red-mountain\/$/);

  // The comparison breaks the map in two; the second goes on from there. The Clockwork City is in a frame, not at sea.
  await expect(page.locator('.sides thead th')).toHaveCount(4);
  await page.locator('[data-step="nation-0"]').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(second.locator('.sm-title')).toHaveText('三位神，三個地方');
  await expect(second.locator('.sm-inset')).toContainText('索薩·希爾');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('a biography with a map: the portrait and facts stay at the head, the map follows the person', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/nerevarine/');
  await expect(page.locator('.bio-top .bio-facts')).toBeVisible();
  await expect(page.locator('.chap h2')).toHaveCount(8);
  await expect(page.locator('.sm')).toHaveCount(1);
  await page.locator('[data-step="houses-3"]').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('.sm-title')).toHaveText('去見維威克');
  await expect(page.locator('.sm-token')).toHaveCount(2);
});

test('every biography has its map', async ({ request }) => {
  for (const f of readdirSync('src/content/biographies/en')) {
    const html = await (await request.get(`/en/biographies/${f.replace(/\.md$/, '')}/`)).text();
    expect(html, f).toContain('id="story-data"');
    expect(html, f).toContain('class="sm"');
  }
});

test('where people crowd on the map, no name covers another name or a face', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/nerevar/');
  // Four people stand about Red Mountain, three of them side by side.
  const step = page.locator('[data-step]').nth(8);
  await step.evaluate((e) => {
    const map = e.closest('.story')!.querySelector<HTMLElement>('.sm')!;
    const line = map.offsetHeight > innerHeight * 0.7 ? innerHeight * 0.5 : map.offsetHeight + (innerHeight - map.offsetHeight) * 0.3;
    scrollTo({ top: e.getBoundingClientRect().top + scrollY - line, behavior: 'instant' });
  });
  await expect(page.locator('.sm-token:not(.leave)')).toHaveCount(5);
  const covered = await page.evaluate(() => {
    const live = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)].filter((e) => !e.closest('.leave'));
    const names = live('.sm-names span').map((e) => ({ of: e.parentElement, text: e.textContent, r: e.getBoundingClientRect() }));
    const out: string[] = [];
    names.forEach((a, i) => {
      for (const b of names.slice(i + 1)) {
        if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 2 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 2) out.push(`${a.text} / ${b.text}`);
      }
      for (const img of live('.sm-token > img')) {
        if (img.parentElement === a.of) continue;
        const q = img.getBoundingClientRect();
        const [x, y] = [q.left + q.width / 2, q.top + q.height / 2];
        const d = Math.hypot(x - Math.max(a.r.left, Math.min(a.r.right, x)), y - Math.max(a.r.top, Math.min(a.r.bottom, y)));
        if (d < q.width / 2 - 4) out.push(`${a.text} on ${img.parentElement!.textContent}`);
      }
    });
    return out;
  });
  expect(covered).toEqual([]);
});

test('without the script a written topic is whole, its map the continent standing still', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/topics/tribunal/');
  await expect(page.locator('.chap h2')).toHaveCount(10);
  await expect(page.locator('.sm').first().locator('.sm-world img').first()).toBeVisible();
  await expect(page.locator('.sm-card').first()).toBeHidden();
  await context.close();
});

const topicIds = () => readdirSync('src/content/topics/en').map((f) => f.replace(/\.md$/, ''));

test('both topics indexes are the covers alone: a row a topic, each opening it; no shelf, no view buttons, no view script', async ({ page, request }) => {
  for (const lang of ['zh-tw', 'en']) {
    await openApp(page, `/${lang}/topics/`);
    const rows = page.locator('.cover-list > li');
    await expect(rows).toHaveCount(topicIds().length);
    await expect(page.locator('.cover-row .cover img')).toHaveCount(topicIds().length);
    const listed = await rows.evaluateAll((lis) => lis.map((li) => li.getAttribute('data-topic')!));
    expect([...listed].sort(), lang).toEqual(topicIds().sort());
    for (const id of listed) {
      await expect(page.locator(`[data-topic="${id}"] h2 a`)).toHaveAttribute('href', `/${lang}/topics/${id}/`);
    }
    await expect(page.locator('.bookcase, a[data-book], .view-toggle, #topic-views')).toHaveCount(0);
    await expect(page.locator('.section-main button')).toHaveCount(0);
    const html = await (await request.get(`/${lang}/topics/`)).text();
    expect(html).not.toContain('chronicle.topicsView');
    expect(html).not.toContain('<script type="module"');
  }
  // Clicking the cover opens its topic: the title's link stretches over the whole row (so the click lands on it).
  await page.locator('.cover-row').first().locator('.cover').click({ force: true });
  await expect(page).toHaveURL(/\/en\/topics\/[a-z-]+\/$/);
});

test('the keyboard reaches every topic in the covers list and opens it', async ({ page }) => {
  await openApp(page, '/zh-tw/topics/');
  const links = page.locator('.cover-list h2 a');
  const count = await links.count();
  expect(count).toBe(topicIds().length);
  // Start from the heading, just before the list.
  await page.locator('.section-main h1').evaluate((h) => {
    h.tabIndex = -1;
    h.focus();
  });
  for (let i = 0; i < count; i++) {
    await page.keyboard.press('Tab');
    await expect(links.nth(i)).toBeFocused();
  }
  const last = links.nth(count - 1);
  const id = (await last.locator('xpath=ancestor::li').getAttribute('data-topic'))!;
  const title = readFileSync(`src/content/topics/zh-tw/${id}.md`, 'utf-8').match(/^title: "(.*)"$/m)![1];
  await expect(last).toHaveAccessibleName(title);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`/zh-tw/topics/${id}/$`));
});

test('neither topics index shows the intro line (it stays the page description)', async ({ page }) => {
  const intro = { 'zh-tw': '把幾則相關事件串成一個較長的故事。', en: readJson<Record<string, string>>('src/i18n/en.json').topicsIntro };
  for (const lang of ['zh-tw', 'en'] as const) {
    await openApp(page, `/${lang}/topics/`);
    await expect(page.locator('.section-main .section-lede')).toHaveCount(0);
    await expect(page.getByText(intro[lang])).toHaveCount(0);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', intro[lang]);
  }
});

test('the topics and biographies indexes never scroll sideways, in either language', async ({ page }) => {
  for (const path of ['/zh-tw/topics/', '/en/topics/', '/zh-tw/biographies/', '/en/biographies/']) {
    await openApp(page, path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), path).toBeLessThanOrEqual(0);
  }
});

test('topics sit in the order they begin: by first event, as the story lists them', async ({ page }) => {
  for (const path of ['/en/topics/', '/zh-tw/topics/']) {
    await openApp(page, path);
    const order = await page.locator('.cover-list > li').evaluateAll((lis) => lis.map((li) => li.getAttribute('data-topic')));
    // Merethic Era → 1E 143 → 1E 242 → 1E 2703 → 2E 852 → 3E 389 → 3E 433 → 4E 171, however late each one ends.
    const chain = ['tribunal', 'first-nordic-empire', 'first-empire', 'second-empire', 'third-empire', 'imperial-simulacrum', 'oblivion-crisis', 'great-war'];
    expect(order.filter((id) => chain.includes(id!)), path).toEqual(chain);
  }
});

test('a glossary anchor scrolls to its term, and the search narrows the list', async ({ page }) => {
  await openApp(page, '/zh-tw/glossary/#thalmor');
  await expect(page.locator('#thalmor')).toBeInViewport();
  const field = page.getByRole('searchbox', { name: '搜尋用語（中文或英文）' });
  await field.fill('thalmor');
  await expect(page.locator('#thalmor')).toBeVisible();
  await expect(page.locator('#mundus')).toBeHidden();
  await expect(page.locator('.filter-status')).toHaveText(/顯示 \d+ 項/);
  await field.fill('');
  await expect(page.locator('#mundus')).toBeVisible();
});

test('a gilt rule between the glossary categories, none above the first one shown', async ({ page }) => {
  await openApp(page, '/zh-tw/glossary/');
  const rules = () =>
    page.locator('#glossary-list > [data-filter-group]:visible').evaluateAll((els) => els.map((el) => getComputedStyle(el).borderTopWidth));
  const all = await rules();
  expect(all.length).toBeGreaterThan(1);
  expect(all[0]).toBe('0px');
  for (const w of all.slice(1)) expect(w).toBe('1px');
  // The search hides whole categories; the first one still shown has no rule above it.
  await page.getByRole('searchbox', { name: '搜尋用語（中文或英文）' }).fill('thalmor');
  await expect(page.locator('#mundus')).toBeHidden();
  const shown = await rules();
  expect(shown[0]).toBe('0px');
  for (const w of shown.slice(1)) expect(w).toBe('1px');
});

test('the story links its people, its topics and its terms', async ({ page }) => {
  await openApp(page, '/zh-tw/events/great-war/');
  const story = page.locator('.story');
  // The people list (the story's terms are links to the same pages too).
  await expect(story.locator('section a:not(.term)').filter({ hasText: /^提圖斯·邁德二世$/ })).toHaveAttribute('href', /\/zh-tw\/biographies\/titus-mede-ii\/$/);
  await expect(story.locator('.story-topics a').first()).toHaveAttribute('href', /\/zh-tw\/topics\/great-war\/$/);
  const term = story.locator('.term[data-term="thalmor"]').first();
  // On a narrow screen the page scrolls the story to its opening by itself and folds the map once it is read past; the
  // tooltip closes on any scroll, and a hover is not repeated while the pointer has not moved. So bring the term into
  // view, let the page come to rest, and only then hover.
  await term.scrollIntoViewIfNeeded();
  await waitForStill(term);
  // Retried as a whole, the pointer moved away first so each attempt is a fresh mouseover.
  await expect(async () => {
    await page.mouse.move(0, 0);
    await term.hover();
    await expect(page.locator('.term-tip-links a')).toHaveAttribute('href', /\/zh-tw\/glossary\/#thalmor$/, { timeout: 1500 });
  }).toPass({ timeout: 10_000 });
});

test('a person with no biography links to the glossary, one with a biography to it', async ({ page }) => {
  const people = readJson<{ id: string; name: Record<string, string> }[]>('src/content/people.json');
  const name = (id: string) => people.find((p) => p.id === id)!.name['zh-tw'];
  await openApp(page, '/zh-tw/events/battle-of-red-mountain/');
  const story = page.locator('.story');
  // The people list; the story's own terms link the same way.
  const listed = (id: string) => story.locator('section a:not(.term)').filter({ hasText: new RegExp(`^${name(id)}$`) });
  await expect(listed('kagrenac')).toHaveAttribute('href', /\/zh-tw\/glossary\/#kagrenac$/);
  await expect(listed('nerevar')).toHaveAttribute('href', /\/zh-tw\/biographies\/nerevar\/$/);
  await expect(story.locator('.term[data-term="kagrenac"]').first()).toHaveAttribute('href', /\/zh-tw\/glossary\/#kagrenac$/);
  await expect(story.locator('.term[data-term="nerevar"]').first()).toHaveAttribute('href', /\/zh-tw\/biographies\/nerevar\/$/);
  await openApp(page, '/zh-tw/glossary/#kagrenac');
  await expect(page.locator('#kagrenac')).toBeInViewport();
  await expect(page.locator('#kagrenac').getByRole('link', { name: '傳記' })).toHaveCount(0);
  await expect(page.locator('#nerevar').getByRole('link', { name: '傳記' })).toHaveAttribute('href', /\/zh-tw\/biographies\/nerevar\/$/);
});

test('Enter on a focused person term opens their page', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'keyboard');
  await openApp(page, '/en/events/great-war/');
  await page.locator('.story .term[data-term="titus-mede-ii"]').first().focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/en\/biographies\/titus-mede-ii\/$/);
});

test('every topic and everyone with a biography has a page, and the glossary has every person', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'desktop', 'the same files on both projects');
  const topics = readdirSync('src/content/topics/en').map((f) => f.replace(/\.md$/, ''));
  for (const id of topics) expect((await request.get(`/en/topics/${id}/`)).ok(), id).toBe(true);
  const bios = readdirSync('src/content/biographies/en').map((f) => f.replace(/\.md$/, ''));
  for (const id of bios) expect((await request.get(`/zh-tw/biographies/${id}/`)).ok(), id).toBe(true);
  const people = readJson<{ id: string }[]>('src/content/people.json').map((p) => p.id);
  await openApp(page, '/en/glossary/');
  const anchors = new Set(await page.locator('.term-entry').evaluateAll((els) => els.map((e) => e.id)));
  expect(people.length).toBeGreaterThan(100);
  expect(people.filter((id) => !anchors.has(id))).toEqual([]);
});

test.describe('wide screens', () => {
  test.skip(({ isMobile }) => isMobile, 'sets its own window sizes');
  const tops = (page: Page, sel: string) => page.locator(sel).evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));

  test('the lists and the glossary go from one column to three as the window grows', async ({ page }) => {
    for (const [width, columns] of [[600, 1], [1280, 2], [2000, 3]]) {
      await page.setViewportSize({ width, height: 900 });
      for (const [path, item] of [['topics', '.cover-row'], ['biographies', '.cover-row'], ['glossary', '.term-entry']]) {
        await page.goto(`/zh-tw/${path}/`);
        const y = await tops(page, item);
        expect(y.filter((v) => v === y[0]).length, `${path} at ${width}px`).toBe(columns);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      }
    }
  });

  test('a biography sets its text beside the map, pictures in the text, and in one column on narrow screens', async ({ page }) => {
    const x = async (sel: string) => (await page.locator(sel).boundingBox())!;
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/zh-tw/biographies/vivec/');
    const [text, map] = [await x('.story-text'), await x('.sm')];
    expect(map.x).toBeGreaterThanOrEqual(text.x + text.width - 1);
    expect((await x('#god .ch-plate')).x + (await x('#god .ch-plate')).width).toBeLessThanOrEqual(map.x);
    await page.setViewportSize({ width: 600, height: 900 });
    expect((await x('.sm')).width).toBe(600);
    const [title, plate, body, notes] = [await x('#god h2'), await x('#god .ch-plate'), await x('#god .chap-body'), await x('#god .ch-notes')];
    expect(plate.y).toBeGreaterThanOrEqual(title.y + title.height);
    expect(body.y).toBeGreaterThanOrEqual(plate.y + plate.height);
    expect(notes.y).toBeGreaterThanOrEqual(body.y + body.height);
    for (const lang of ['zh-tw', 'en']) {
      for (const id of ['almalexia', 'mannimarco', 'ysgramor']) {
        for (const width of [360, 800, 1280]) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(`/${lang}/biographies/${id}/`);
          expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${lang} ${id} at ${width}px`).toBeLessThanOrEqual(0);
        }
      }
    }
  });
});

test('a biography: portrait and facts, an opening, then chapters with their dates, pictures, notes and events', async ({ page }) => {
  await openApp(page, '/zh-tw/biographies/almalexia/');
  const portrait = page.locator('.bio-top .portrait');
  await expect(portrait).toHaveAttribute('aria-hidden', 'true');
  const img = portrait.locator('img.portrait-image');
  await expect(img).toHaveAttribute('src', /\/portraits\/almalexia-320\.webp$/);
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('.bio-facts')).toContainText('希望之火');
  await expect(page.locator('.story-open')).toContainText('慈悲夫人');
  // The line of chapters leads to each of them, in order.
  const links = page.locator('.bio-line a');
  const chapters = page.locator('.chap:not(.story-open)');
  await expect(chapters).toHaveCount(await links.count());
  expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(await chapters.evaluateAll((cs) => cs.map((c) => `#${c.id}`)));
  await links.filter({ hasText: '背誓成神' }).click();
  await expect(page.locator('#goddess h2')).toBeInViewport();
  // A chapter shows its event's picture and links to it; her own plate stands in the chapter about her mercy.
  await expect(page.locator('#goddess .ch-event a')).toHaveAttribute('href', /tribunal-apotheosis/);
  await expect(page.locator('#mercy figcaption')).toContainText('哀傷之城');
  await expect(page.locator('#mercy .chap-body')).toContainText('醫治病人');
  // One without a picture has its text and notes alone.
  await expect(page.locator('#waning img')).toHaveCount(0);
  await expect(page.locator('#waning .chap-body')).toBeVisible();
  // A term is linked where a chapter first names it, once.
  await expect(page.locator('#goddess .chap-body a.term', { hasText: '阿祖拉' })).toHaveCount(1);
  const sources = page.locator('.bio-sources');
  await expect(sources.locator('li').first()).toBeHidden();
  await sources.locator('summary').click();
  await expect(sources.locator('li').first()).toBeVisible();
});

test('chapter jumps keep the whole map and the first step in view', async ({ page }) => {
  await openApp(page, '/zh-tw/topics/dragons-return/');
  for (const size of [{ width: 1280, height: 720 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(size);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const id of ['opening', 'signs']) {
      const chapter = page.locator('#' + id);
      await chapter.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
      await expect(chapter.locator('[data-step]').first()).toHaveClass(/\bon\b/);
      const map = await page.locator('.story').filter({ has: chapter }).locator('.sm').boundingBox();
      expect(map!.y).toBeGreaterThanOrEqual(-1);
      expect(map!.y + map!.height).toBeLessThanOrEqual(size.height + 1);
    }
  }
});
