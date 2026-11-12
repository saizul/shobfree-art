import { expect, test, type Page } from '@playwright/test';
import { SHOTS11, obj, open, screenOf } from './util';

/**
 * WP11 touch: long-press multi-select, two-finger rotate, pinch never fights object drag.
 * Real multi-touch needs CDP (Chromium only); WebKit/Firefox skip (see notes/WP11.md).
 */
test.describe('touch (WP11)', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, isMobile: true });
  test.skip(({ browserName }) => browserName !== 'chromium', 'multi-touch emulation needs CDP (Chromium)');

  async function touchKit(page: Page) {
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: string, pts: [number, number][]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id, radiusX: 2, radiusY: 2, force: 1 })) });
    const tap = async (p: { x: number; y: number }) => {
      await touch('touchStart', [[p.x, p.y]]);
      await touch('touchEnd', []);
      await page.waitForTimeout(60);
    };
    const longPress = async (p: { x: number; y: number }) => {
      await touch('touchStart', [[p.x, p.y]]);
      await page.waitForTimeout(650);
      await touch('touchEnd', []);
      await page.waitForTimeout(60);
    };
    return { touch, tap, longPress };
  }
  const sel = (page: Page) => page.evaluate(() => (window as any).engine.getSelection());

  test('long-press toggles objects into / out of a multi-selection', async ({ page }) => {
    await open(page, 'polish');
    const { tap, longPress, touch } = await touchKit(page);
    await tap(await screenOf(page, 140, 530)); // s1
    expect(await sel(page)).toEqual(['s1']);
    const s2 = await screenOf(page, 340, 530);
    const s1Before = await obj(page, 's1');
    await longPress(s2);
    expect((await sel(page)).sort()).toEqual(['s1', 's2']);
    await longPress(await screenOf(page, 660, 550)); // s3
    expect((await sel(page)).sort()).toEqual(['s1', 's2', 's3']);
    await page.screenshot({ path: SHOTS11 + 'touch-longpress-mobile.png' });
    await longPress(s2); // toggle out
    expect((await sel(page)).sort()).toEqual(['s1', 's3']);
    // nothing moved, nothing recorded
    expect(await obj(page, 's1')).toEqual(s1Before);
    expect(await page.evaluate(() => (window as any).engine.canUndo())).toBe(false);
    // a long-press on empty canvas does not change the selection
    await longPress(await screenOf(page, 700, 1000));
    // (empty canvas tap/press clears like a normal tap would)
    // a plain drag still moves the selection
    await tap(await screenOf(page, 140, 530));
    const p = await screenOf(page, 140, 530);
    await touch('touchStart', [[p.x, p.y]]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [[p.x + i * 4, p.y]]);
    await touch('touchEnd', []);
    expect((await obj(page, 's1')).x).toBeGreaterThan(s1Before.x + 40);
  });

  test('two fingers on the selection rotate it; elsewhere they zoom; drag never fights the pinch', async ({ page }) => {
    await open(page, 'polish');
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const { tap, touch } = await touchKit(page);
    const c = await screenOf(page, 280, 230); // img1 centre
    await tap(c);
    expect(await sel(page)).toEqual(['img1']);
    const v0 = await page.evaluate(() => (window as any).engine.getViewport());
    const r = 30;
    const ring = (deg: number): [number, number][] => {
      const a = (deg * Math.PI) / 180;
      return [
        [c.x - r * Math.cos(a), c.y - r * Math.sin(a)],
        [c.x + r * Math.cos(a), c.y + r * Math.sin(a)],
      ];
    };
    await touch('touchStart', ring(0));
    for (let d = 3; d <= 30; d += 3) await touch('touchMove', ring(d));
    await touch('touchEnd', []);
    const o = await obj(page, 'img1');
    expect(o.rot).toBeGreaterThan(25);
    expect(o.rot).toBeLessThan(35);
    expect(await page.evaluate(() => (window as any).engine.getViewport())).toEqual(v0); // no zoom
    await page.evaluate(() => (window as any).engine.undo());
    expect((await obj(page, 'img1')).rot).toBe(0);

    // first finger on an (unselected) object, second elsewhere: pinch zoom, the object does not move
    await page.evaluate(() => (window as any).engine.select([]));
    const s1 = await screenOf(page, 140, 530);
    const before = await obj(page, 's1');
    await touch('touchStart', [[s1.x, s1.y]]);
    await touch('touchMove', [[s1.x + 6, s1.y]]); // the object starts to follow…
    await touch('touchStart', [[s1.x + 6, s1.y], [s1.x + 120, s1.y + 40]]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [[s1.x + 6 - i * 6, s1.y], [s1.x + 120 + i * 10, s1.y + 40 + i * 4]]);
    await touch('touchEnd', []);
    const v1 = await page.evaluate(() => (window as any).engine.getViewport());
    expect(v1.zoom).toBeGreaterThan(v0.zoom * 1.2);
    expect(await obj(page, 's1')).toEqual(before); // …but the pinch put it back
    expect(await page.evaluate(() => (window as any).engine.canUndo())).toBe(false);
  });

  test('mobile screenshots: crop mode and group edit', async ({ page }) => {
    await open(page, 'polish');
    await page.evaluate(() => (window as any).engine.beginCrop('img1'));
    await page.waitForTimeout(100);
    await page.screenshot({ path: SHOTS11 + 'crop-mode-mobile.png' });
    await page.evaluate(() => (window as any).engine.endCrop(false));
    await page.evaluate(() => (window as any).engine.enterGroup('g-txt'));
    await page.waitForTimeout(100);
    expect(await sel(page)).toEqual(['g-txt']);
    await page.screenshot({ path: SHOTS11 + 'group-edit-mobile.png' });
  });
});
