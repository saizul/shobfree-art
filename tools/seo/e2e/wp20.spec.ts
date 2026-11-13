import { expect, test, type Frame, type Page } from '@playwright/test';

/** WP20: mega menu v1.5, Animated badge, /templates/animated/, Play preview, search synonyms. */

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 800;

/** Sum of a sampled strip of canvas pixels inside the player iframe (changes while the animation plays). */
async function canvasSig(f: Frame): Promise<number> {
  return f.evaluate(() => {
    const c = document.querySelector('canvas')!;
    const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
    let s = 0;
    for (let i = 0; i < d.length; i += 997) s = (s * 31 + d[i]!) % 1e9;
    return s;
  });
}

test('mega menu: 6 template groups incl. Video & animation with "All animated templates"', async ({ page }) => {
  await page.goto('/templates/');
  if (isMobile(page)) {
    await page.click('details.menu > summary');
    const tpl = page.locator('details.menu details.acc').first();
    await tpl.locator('> summary').click();
    const groups = tpl.locator('.acc--sub > summary');
    await expect(groups).toHaveCount(6);
    await expect(groups.last()).toHaveText('Video & animation');
    await groups.last().click();
    await expect(tpl.locator('.acc--sub').last().getByRole('link', { name: 'All animated templates' })).toBeVisible();
    return;
  }
  await page.click('.mnav details.mm:first-of-type > summary');
  const cols = page.locator('.mnav details.mm:first-of-type .mm__col');
  await expect(cols).toHaveCount(6);
  await expect(cols.last().locator('.mm__ct')).toHaveText('Video & animation');
  await expect(cols.last().locator('a.mm__hl')).toHaveAttribute('href', '/templates/animated/');
  // long groups fold into "More …"
  const more = page.locator('.mnav details.mm:first-of-type .mm__more').first();
  await expect(more.locator('ul a').first()).toBeHidden();
  await more.locator('summary').click();
  await expect(more.locator('ul a').first()).toBeVisible();
});

test('Animated badge on animated cards only; /templates/animated/ lists them (30 per page)', async ({ page }) => {
  await page.goto('/templates/video/');
  const cards = page.locator('.tgrid .tcard');
  expect(await cards.count()).toBeGreaterThan(0);
  expect(await page.locator('.tgrid .tcard .tcard__anim').count()).toBe(await cards.count());
  await page.goto('/templates/poster/');
  await expect(page.locator('.tgrid .tcard').first()).toBeVisible();
  await expect(page.locator('.tgrid .tcard__anim')).toHaveCount(0);

  await page.goto('/templates/animated/');
  await expect(page.locator('h1')).toHaveText('Free animated templates');
  const n = await page.locator('.tgrid .tcard').count();
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThanOrEqual(30);
  expect(await page.locator('.tgrid .tcard__anim').count()).toBe(n);
  await expect(page.locator('.chips a.chip--anim')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://art.shobfree.com/templates/animated/');
  // home links to it (row "Templates that move")
  await page.goto('/');
  await expect(page.locator('a[href="/templates/animated/"]').first()).toBeAttached();
});

test('modal Play preview: player loads only on click, animates, Stop restores the poster', async ({ page }) => {
  const playerRequests: string[] = [];
  page.on('request', (r) => { if (/\/templates\/play\/|\/site-js\/play\.js/.test(r.url())) playerRequests.push(r.url()); });
  await page.goto('/templates/animated/');
  await page.locator('.tgrid a[data-tpl]').first().click();
  const dlg = page.locator('dialog[open]');
  const play = dlg.locator('[data-play]');
  await expect(play).toBeVisible();
  await expect(dlg.locator('.tpv__facts')).toContainText('Animated');
  expect(playerRequests).toEqual([]); // nothing loaded before the click
  await play.click();
  await expect(dlg.locator('.tpv.is-playing')).toBeVisible({ timeout: 60_000 });
  expect(playerRequests.some((u) => u.includes('/templates/play/'))).toBe(true);
  const frame = page.frames().find((f) => f.url().includes('/templates/play/'))!;
  const a = await canvasSig(frame);
  await page.waitForTimeout(900);
  const b = await canvasSig(frame);
  await page.waitForTimeout(900);
  const c = await canvasSig(frame);
  expect(new Set([a, b, c]).size).toBeGreaterThan(1); // frames change: it really plays
  await dlg.locator('[data-stop]').click();
  await expect(dlg.locator('.tpv__player')).toHaveCount(0);
  await expect(dlg.locator('.tpv__img').first()).toBeVisible();
});

test('static templates have no Play button; template page Play works without the modal', async ({ page }) => {
  await page.goto('/templates/poster/');
  const id = await page.locator('.tgrid a[data-tpl]').first().getAttribute('data-tpl');
  await page.goto(`/templates/t/${id}/`);
  await expect(page.locator('[data-play]')).toHaveCount(0);

  await page.goto('/templates/animated/');
  const aid = await page.locator('.tgrid a[data-tpl]').nth(1).getAttribute('data-tpl');
  await page.goto(`/templates/t/${aid}/`);
  await page.click('[data-play]');
  await expect(page.locator('.tpv.is-playing')).toBeVisible({ timeout: 60_000 });
  // the player sits exactly over the poster image
  const img = await page.locator('.tpv__img').first().boundingBox();
  const fr = await page.locator('.tpv__player').boundingBox();
  expect(Math.abs(img!.x - fr!.x)).toBeLessThan(2);
  expect(Math.abs(img!.width - fr!.width)).toBeLessThan(2);
});

test('a broken player falls back to the poster', async ({ page }) => {
  await page.route('**/templates/play/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<script>parent.postMessage({sfPlay:"error"}, location.origin)</script>' }));
  await page.goto('/templates/animated/');
  const aid = await page.locator('.tgrid a[data-tpl]').first().getAttribute('data-tpl');
  await page.goto(`/templates/t/${aid}/`);
  await page.click('[data-play]');
  await expect(page.locator('.tpv__player')).toHaveCount(0);
  await expect(page.locator('.tpv')).not.toHaveClass(/is-playing|is-loading/);
  await expect(page.locator('.tpv__img').first()).toBeVisible();
});

test('search: animation words find animated templates, never empty, no counts', async ({ page }) => {
  for (const q of ['animation', 'animated', 'gif', 'motion', 'moving', 'video', 'reel', 'tiktok']) {
    await page.goto(`/templates/search/?q=${q}`);
    const first = page.locator('[data-search-out] .tcard').first();
    await expect(first, q).toBeVisible();
    await expect(first.locator('.tcard__anim'), q).toHaveCount(1);
  }
  await page.goto('/templates/search/?q=zzzz');
  await expect(page.locator('[data-search-out] .tcard').first()).toBeVisible();
  await page.goto('/templates/search/');
  await expect(page.locator('[data-search-kind]')).toBeVisible();
  expect(await page.locator('[data-search-kind]').textContent()).not.toMatch(/\d/);
  // second shard arrives and merges (tag-only words work afterwards)
  await page.goto('/templates/search/?q=biday');
  await expect(page.locator('[data-search-page][data-tags="1"]')).toBeAttached({ timeout: 15_000 });
  await expect(page.locator('[data-search-out] .tcard').first()).toBeVisible();
});
