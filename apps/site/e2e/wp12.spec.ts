import { expect, test, type Page } from '@playwright/test';

/**
 * WP12: home -> centre button opens a blank design; home -> Templates -> page 2 (30 cards) -> card -> editor loads it.
 * Needs the static build served on :4362 (`cd art && npm run build && python3 -m http.server 4362 -d dist`).
 * Run: `cd art/apps/site && npx playwright test -c playwright.config.ts`
 */
type Doc = { size: { w: number; h: number }; pages: { objects: unknown[] }[] };
const docOf = (page: Page) => page.evaluate(() => ((window as unknown as { __sfaDoc?: () => Doc }).__sfaDoc?.() ?? null));

async function waitDoc(page: Page, pred: (d: Doc) => boolean) {
  await expect.poll(async () => { const d = await docOf(page); return !!d && pred(d); }, { timeout: 60_000 }).toBe(true);
  return (await docOf(page))!;
}

test('mega menu: keyboard open/close (desktop) and accordion drawer (mobile)', async ({ page }) => {
  await page.goto('/');
  const mobile = page.viewportSize()!.width < 1000;
  if (!mobile) {
    const tpl = page.locator('.mnav summary').first();
    await tpl.focus();
    await page.keyboard.press('Enter');
    const link = page.locator('.mnav .mm__panel a[href="/templates/eid/"]').first();
    await expect(link).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(link).toBeHidden();
    await expect(tpl).toBeFocused();
    await tpl.click();
    await link.click();
  } else {
    await page.locator('.menu > summary').click();
    const tplAcc = page.locator('.menu-panel > details.acc').first();
    await tplAcc.locator('> summary').click();
    await tplAcc.locator('.acc--sub > summary', { hasText: 'Occasions & festivals' }).click(); // taxonomy v1.5: no longer the last group
    await page.locator('.menu a[href="/templates/eid/"]').click();
  }
  await expect(page).toHaveURL(/\/templates\/eid\/$/);
  await expect(page.locator('[data-tpl-card]').first()).toBeVisible();
});

// WP15: English-only site (the /bn/ variants are now redirects, covered in wp15.spec.ts).
for (const lang of ['en'] as const) {
  const pre = '';

  test(`${lang}: centre button opens the editor with a blank square design`, async ({ page }) => {
    await page.goto(`${pre}/`);
    const start = page.locator('[data-cta="start"]');
    await expect(start).toBeVisible();
    // it is horizontally centred in the viewport
    const box = (await start.boundingBox())!;
    const vw = page.viewportSize()!.width;
    const split = (await page.locator('.split').boundingBox())!;
    expect(Math.abs(split.x + split.width / 2 - vw / 2)).toBeLessThan(4);
    // the Templates button sits directly below it
    const tpl = (await page.locator('[data-cta="templates"]').boundingBox())!;
    expect(tpl.y).toBeGreaterThan(box.y + box.height - 1);
    expect(tpl.y - (box.y + box.height)).toBeLessThan(40);
    await start.click();
    await expect(page).toHaveURL(new RegExp(`${pre}/editor/\\?size=fb-post`));
    const d = await waitDoc(page, (x) => x.size.w === 1080 && x.size.h === 1080);
    expect(d.pages[0]!.objects.length).toBe(0);
  });

  test(`${lang}: templates page 2 has 30 cards and a card opens that template`, async ({ page }) => {
    await page.goto(`${pre}/`);
    await page.locator('[data-cta="templates"]').click();
    await expect(page).toHaveURL(new RegExp(`${pre}/templates/$`));
    await expect(page.locator('[data-tpl-card]')).toHaveCount(30);
    await page.locator('.pager a[rel="next"]').click();
    await expect(page).toHaveURL(new RegExp(`${pre}/templates/page/2/$`));
    const cards = page.locator('[data-tpl-card]');
    await expect(cards).toHaveCount(30);
    const card = cards.nth(4);
    const id = (await card.getAttribute('data-tpl-card'))!;
    const meta = await page.evaluate(async (tid) => {
      const idx = await (await fetch('/templates/index.json')).json();
      for (const c of idx.categories) {
        const list = await (await fetch(c.index)).json();
        const m = list.find((x: { id: string }) => x.id === tid);
        if (m) return m as { size: { w: number; h: number } };
      }
      return null;
    }, id);
    expect(meta).not.toBeNull();
    await card.click(); // WP15: opens the preview modal first
    await page.locator('.tpm [data-edit-btn]').click();
    await expect(page).toHaveURL(new RegExp(`${pre}/editor/\\?template=${id}`));
    const d = await waitDoc(page, (x) => x.pages[0]!.objects.length > 0);
    expect(d.size.w).toBe(meta!.size.w);
    expect(d.size.h).toBe(meta!.size.h);
  });
}
