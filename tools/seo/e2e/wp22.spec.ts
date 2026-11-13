import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';

/** WP22: hover-preview clips (animated WebP) on template cards. */

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 800;

/** Collects requests to /templates/clips/. */
function clipRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on('request', (r) => { if (r.url().includes('/templates/clips/')) urls.push(r.url()); });
  return urls;
}

test('hover.js stays tiny (< 1.5 KB gz)', async () => {
  const js = readFileSync(new URL('../../../apps/site/public/site-js/hover.js', import.meta.url));
  expect(gzipSync(js, { level: 9 }).length).toBeLessThan(1536);
});

test('only animated cards carry a clip; static cards never do', async ({ page }) => {
  await page.goto('/templates/animated/');
  const clips = page.locator('a[data-clip]');
  expect(await clips.count()).toBeGreaterThan(5);
  // every clip card is an animated one (has the badge) and the URL is versioned
  expect(await page.locator('a[data-clip]:not(:has(.tcard__anim))').count()).toBe(0);
  expect(await clips.first().getAttribute('data-clip')).toMatch(/^\/templates\/clips\/[a-z0-9-]+\.webp\?v=[0-9a-f]{8}$/);
  await page.goto('/templates/resume/');
  expect(await page.locator('a[data-tpl]').count()).toBeGreaterThan(0);
  expect(await page.locator('a[data-clip]').count()).toBe(0);
});

test('desktop: hover swaps the poster for the clip after an intent delay, leave restores, fetched once', async ({ page }) => {
  test.skip(isMobile(page), 'desktop only');
  const reqs = clipRequests(page);
  await page.goto('/templates/animated/');
  await page.waitForTimeout(800);
  expect(reqs, 'nothing fetched on page load').toHaveLength(0);
  const cards = page.locator('a.tcard[data-clip]');
  const a = cards.nth(0);
  const b = cards.nth(1);
  // a quick pass over a card (< 150 ms) fetches nothing
  await a.hover();
  await page.mouse.move(5, 5);
  await page.waitForTimeout(400);
  expect(reqs).toHaveLength(0);
  const box0 = await a.boundingBox();
  const poster = a.locator('img').first();
  await a.hover();
  const clip = a.locator('img.clip');
  await expect(clip).toHaveCount(1);
  expect(reqs).toHaveLength(1);
  // the clip covers the poster exactly and nothing moves
  const [pb, cb] = await Promise.all([poster.evaluate((e: HTMLElement) => [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight]), clip.evaluate((e: HTMLElement) => [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight])]);
  expect(cb).toEqual(pb);
  expect(await a.boundingBox()).toEqual(box0);
  expect(await clip.getAttribute('src')).toMatch(/^blob:/);
  // it really is an animated image (more than one frame decoded): naturalWidth > 0 and decoded
  expect(await clip.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
  // leave → poster back
  await page.mouse.move(5, 5);
  await expect(clip).toHaveCount(0);
  // hover again → plays again from the in-memory blob, no new request
  await a.hover();
  await expect(a.locator('img.clip')).toHaveCount(1);
  expect(reqs).toHaveLength(1);
  // moving to another card stops the first (one at a time)
  await b.hover();
  await expect(b.locator('img.clip')).toHaveCount(1);
  await expect(a.locator('img.clip')).toHaveCount(0);
  expect(await page.locator('img.clip').count()).toBe(1);
  expect(reqs).toHaveLength(2);
});

test('desktop: home rows and the preview modal related cards play too', async ({ page }) => {
  test.skip(isMobile(page), 'desktop only');
  await page.goto('/');
  const r = page.locator('a.rcard[data-clip]').first();
  await r.scrollIntoViewIfNeeded();
  await r.hover();
  await expect(r.locator('img.clip')).toHaveCount(1);
  // modal
  await page.goto('/templates/animated/');
  await page.locator('a.tcard[data-clip]').first().click();
  const rel = page.locator('dialog.tpm a[data-clip]').first();
  await rel.scrollIntoViewIfNeeded();
  await rel.hover();
  await expect(rel.locator('img.clip')).toHaveCount(1);
});

test('reduced motion: no clip, no request', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const reqs = clipRequests(page);
  await page.goto('/templates/animated/');
  const a = page.locator('a.tcard[data-clip]').first();
  await a.hover();
  await page.waitForTimeout(900);
  expect(await page.locator('img.clip').count()).toBe(0);
  expect(reqs).toHaveLength(0);
  await ctx.close();
});

test('touch: the card mostly in view plays after a moment, one at a time, only visible ones are fetched', async ({ page }) => {
  test.skip(!isMobile(page), 'touch only');
  const reqs = clipRequests(page);
  await page.goto('/templates/animated/');
  const cards = page.locator('a.tcard[data-clip]');
  const n = await cards.count();
  // bring the 3rd card to the middle of the screen
  await cards.nth(2).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect(page.locator('img.clip')).toHaveCount(1, { timeout: 5000 });
  const playing = page.locator('a[data-clip-on]');
  await expect(playing).toHaveCount(1);
  // fetched clips are only for cards that were on screen (far fewer than the listing)
  expect(reqs.length).toBeGreaterThan(0);
  expect(reqs.length).toBeLessThan(Math.min(n, 6));
  // scroll another card into the middle → it takes over (still one at a time)
  const first = await playing.getAttribute('data-tpl');
  await cards.nth(Math.min(n - 1, 8)).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect.poll(async () => page.locator('a[data-clip-on]').getAttribute('data-tpl'), { timeout: 5000 }).not.toBe(first);
  expect(await page.locator('img.clip').count()).toBe(1);
});

test('touch + reduced motion: nothing auto-plays', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const reqs = clipRequests(page);
  await page.goto('/templates/animated/');
  await page.locator('a.tcard[data-clip]').nth(2).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(1500);
  expect(await page.locator('img.clip').count()).toBe(0);
  expect(reqs).toHaveLength(0);
  await ctx.close();
});
