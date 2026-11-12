import { expect, test } from '@playwright/test';

/** Set WP8_SHOTS=<dir> to also write playground screenshots. */
const SHOTS = process.env.WP8_SHOTS;

test('save, reload, list shows design with thumbnail', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body[data-ready="1"]')).toBeAttached();
  await page.click('#new');
  await expect(page.locator('#status')).toHaveAttribute('data-s', 'saved');
  await page.click('#recolor');
  await page.click('#snapshot');
  await expect(page.locator('#versions li')).toHaveCount(2);
  await page.reload();
  await expect(page.locator('body[data-ready="1"]')).toBeAttached();
  await expect(page.locator('#list .card')).toHaveCount(1);
  const img = page.locator('#list .card img').first();
  await expect(img).toHaveAttribute('src', /^blob:/);
  await expect.poll(() => img.evaluate((i: HTMLImageElement) => (i.complete ? i.naturalWidth : 0))).toBeGreaterThan(0);
  await expect(page.locator('#versions li')).toHaveCount(2);
});

test('autosave flushes on visibilitychange (before the 800 ms debounce)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body[data-ready="1"]')).toBeAttached();
  await page.click('#new');
  await expect(page.locator('#status')).toHaveAttribute('data-s', 'saved');
  await page.fill('#name', 'ক্ষ ত্র শ্রী hidden flush');
  await expect(page.locator('#status')).toHaveAttribute('data-s', 'pending');
  const t0 = Date.now();
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('#status')).toHaveAttribute('data-s', 'saved', { timeout: 700 });
  expect(Date.now() - t0).toBeLessThan(800);
  await page.reload();
  await expect(page.locator('#list .card .name').first()).toHaveText('ক্ষ ত্র শ্রী hidden flush');
});

test('export then import a project file in the browser', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body[data-ready="1"]')).toBeAttached();
  await page.click('#new');
  await expect(page.locator('#status')).toHaveAttribute('data-s', 'saved');
  const dl = page.waitForEvent('download');
  await page.click('#export');
  const d = await dl;
  expect(d.suggestedFilename()).toMatch(/\.shobfree\.json$/);
  await page.setInputFiles('#import', (await d.path())!);
  await expect(page.locator('#list .card')).toHaveCount(2);
  if (SHOTS) {
    await page.click('#recolor');
    await page.click('#snapshot');
    await page.locator('#list .card').nth(1).getByText('Trash').click();
    await expect(page.locator('#trash .card')).toHaveCount(1);
    await expect(page.locator('#status')).toHaveAttribute('data-s', 'saved');
    await page.waitForTimeout(300);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: `${SHOTS}/playground-desktop.png` });
    await page.selectOption('#locale', 'bn');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await page.locator('#notice').scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${SHOTS}/playground-mobile-bn.png` });
  }
});
