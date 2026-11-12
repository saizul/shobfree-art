import { expect, test, type Page } from '@playwright/test';

/**
 * WP15: home chips -> editor; gallery card -> preview modal (?t=, pages strip, 20 related) -> Edit this template;
 * ?t= deep link + Back/Escape; gallery search; old /bn/ URLs redirect. Static build served on :4362.
 * Run: `cd art/apps/site && npx playwright test -c playwright.config.ts`
 */
type Doc = { size: { w: number; h: number }; pages: { objects: unknown[] }[] };
const docOf = (page: Page) => page.evaluate(() => ((window as unknown as { __sfaDoc?: () => Doc }).__sfaDoc?.() ?? null));
async function waitDoc(page: Page, pred: (d: Doc) => boolean) {
  await expect.poll(async () => { const d = await docOf(page); return !!d && pred(d); }, { timeout: 60_000 }).toBe(true);
  return (await docOf(page))!;
}

test('home: design-type chip opens the editor at that size', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // chips gently float otherwise (never "stable" for Playwright)
  await page.goto('/');
  const chip = page.locator('.xchips a', { hasText: 'Presentation' });
  await chip.scrollIntoViewIfNeeded();
  await chip.click();
  await expect(page).toHaveURL(/\/editor\/\?size=presentation/);
  const d = await waitDoc(page, (x) => x.size.w === 1920);
  expect(d.size.h).toBe(1080);
});

test('gallery card opens the preview modal with pages strip and 20 related; Edit opens the editor', async ({ page }) => {
  await page.goto('/templates/presentation/');
  const card = page.locator('[data-tpl-card]').first();
  const id = (await card.getAttribute('data-tpl-card'))!;
  await card.click();
  await expect(page).toHaveURL(new RegExp(`/templates/presentation/\\?t=${id}$`));
  const modal = page.locator('dialog.tpm[open]');
  await expect(modal.locator('[data-tpv]')).toHaveAttribute('data-tpv', id);
  await expect(modal.locator('.tpv__rel .tcard')).toHaveCount(20);
  // multi-page: strip + arrows switch the big preview
  const thumbs = modal.locator('.tpv__thumb');
  expect(await thumbs.count()).toBeGreaterThan(1);
  await modal.locator('[data-step="1"]').click();
  await expect(thumbs.nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(modal.locator('.tpv__img').nth(1)).toBeVisible();
  // a related card swaps the modal content, Back returns to the first template, Back again closes
  const rel = modal.locator('.tpv__rel .tcard').first();
  const relId = (await rel.getAttribute('data-tpl'))!;
  await rel.click();
  await expect(modal.locator('[data-tpv]')).toHaveAttribute('data-tpv', relId);
  await page.goBack();
  await expect(page.locator('dialog.tpm[open] [data-tpv]')).toHaveAttribute('data-tpv', id);
  await page.goBack();
  await expect(page.locator('dialog.tpm[open]')).toHaveCount(0);
  await expect(page).toHaveURL(/\/templates\/presentation\/$/);
  // open again and edit
  await card.click();
  await page.locator('dialog.tpm[open] [data-edit-btn]').click();
  await expect(page).toHaveURL(new RegExp(`/editor/\\?template=${id}$`));
  const d = await waitDoc(page, (x) => x.pages.length > 1 && x.pages[0]!.objects.length > 0);
  expect(d.size.w).toBe(1920);
});

test('?t= deep link opens the modal; close button removes ?t and stays on the page', async ({ page }) => {
  await page.goto('/templates/');
  const id = (await page.locator('[data-tpl-card]').nth(3).getAttribute('data-tpl-card'))!;
  await page.goto(`/templates/?t=${id}`);
  await expect(page.locator('dialog.tpm[open] [data-tpv]')).toHaveAttribute('data-tpv', id);
  await page.locator('.tpm__x').click();
  await expect(page.locator('dialog.tpm[open]')).toHaveCount(0);
  await expect(page).toHaveURL(/\/templates\/$/);
});

test('static preview page works without the modal (noindex,follow) and links to the editor', async ({ page }) => {
  await page.goto('/templates/');
  const id = (await page.locator('[data-tpl-card]').first().getAttribute('data-tpl-card'))!;
  await page.goto(`/templates/t/${id}/`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('[data-edit-btn]')).toHaveAttribute('href', `/editor/?template=${id}`);
  await expect(page.locator('.tpv__rel .tcard')).toHaveCount(20);
});

const results = (page: Page) => page.locator('[data-search-out] .tcard');
const kind = (page: Page) => page.locator('[data-search-kind]');

test('header search box goes to the search page (desktop + mobile)', async ({ page }) => {
  await page.goto('/poster-maker/');
  const box = page.locator('#hdr-q');
  await expect(box).toBeVisible();
  await box.fill('eid');
  await box.press('Enter');
  await expect(page).toHaveURL(/\/templates\/search\/\?q=eid$/);
  await expect(kind(page)).toHaveAttribute('data-search-kind', 'match');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
});

for (const [q, want, first] of [
  ['a', 'match', null],
  ['biday', 'match', /birthday/i],
  ['eid', 'match', /eid/i],
  ['cv', 'match', /(cv|resume|biodata)/i],
] as const) {
  test(`search "${q}" shows related templates (30 per page)`, async ({ page }) => {
    await page.goto(`/templates/search/?q=${encodeURIComponent(q)}`);
    await expect(kind(page)).toHaveAttribute('data-search-kind', want);
    const n = await results(page).count();
    expect(n).toBeGreaterThan(0);
    expect(n).toBeLessThanOrEqual(30);
    if (first) {
      const top = await page.locator('[data-search-out] .tcard').first().evaluate((a) => a.textContent ?? '');
      const cat = await page.evaluate(() => document.querySelector('[data-search-out] .tcard .tcard__s')?.textContent ?? '');
      expect(`${top} ${cat}`).toMatch(first);
    }
  });
}

test('search "zzzz" falls back to popular templates with a friendly line; paging + modal work', async ({ page }) => {
  await page.goto('/templates/search/?q=zzzz');
  await expect(kind(page)).toHaveAttribute('data-search-kind', 'popular');
  await expect(kind(page)).toContainText('No exact match for “zzzz”');
  await expect(results(page)).toHaveCount(30);
  await page.locator('[data-search-out] a[rel="next"]').click();
  await expect(page).toHaveURL(/\?q=zzzz&p=2$/);
  await expect(results(page)).toHaveCount(30);
  await results(page).first().click();
  await expect(page.locator('dialog.tpm[open] [data-tpv]')).toBeVisible();
  await expect(page).toHaveURL(/\?q=zzzz&p=2&t=/);
});

test('typing on the search page updates results live', async ({ page }) => {
  await page.goto('/templates/search/');
  await page.locator('#search-q').fill('invitaton');
  await expect(page).toHaveURL(/\?q=invitaton$/);
  await expect(kind(page)).toHaveAttribute('data-search-kind', 'match');
  await expect(page.locator('[data-search-head]')).toContainText('invitaton');
});

test('old /bn/ URLs redirect to the English page', async ({ page }) => {
  await page.goto('/bn/poster-maker/');
  await expect(page).toHaveURL(/\/poster-maker\/$/);
  await page.goto('/bn/');
  await expect(page).toHaveURL(/^https?:\/\/[^/]+\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
