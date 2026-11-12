import { expect, test, type Page } from '@playwright/test';
import { installSynthTouch } from './synth-touch';
import { obj, open, screenOf } from './util';

/** WP11 touch on WebKit / Firefox with synthetic events (Chromium runs the CDP version in touch-wp11.spec.ts). */
test.describe('touch, synthetic events (WP11)', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test.skip(({ browserName }) => browserName === 'chromium', 'Chromium uses real CDP touch (touch-wp11.spec.ts)');
  const sel = (page: Page) => page.evaluate(() => (window as any).engine.getSelection());

  test('long-press multi-select, two-finger rotate on the selection, pinch elsewhere', async ({ page }) => {
    await open(page, 'polish');
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const { touch, tap, longPress } = await installSynthTouch(page);
    await tap(await screenOf(page, 140, 530));
    expect(await sel(page)).toEqual(['s1']);
    await longPress(await screenOf(page, 340, 530));
    expect((await sel(page)).sort()).toEqual(['s1', 's2']);
    await longPress(await screenOf(page, 340, 530));
    expect(await sel(page)).toEqual(['s1']);
    expect(await page.evaluate(() => (window as any).engine.canUndo())).toBe(false);

    // rotate img1 with two fingers on it
    const c = await screenOf(page, 280, 230);
    await tap(c);
    expect(await sel(page)).toEqual(['img1']);
    const v0 = await page.evaluate(() => (window as any).engine.getViewport());
    const ring = (deg: number): [number, number][] => {
      const a = (deg * Math.PI) / 180;
      return [
        [c.x - 30 * Math.cos(a), c.y - 30 * Math.sin(a)],
        [c.x + 30 * Math.cos(a), c.y + 30 * Math.sin(a)],
      ];
    };
    await touch('start', ring(0));
    for (let d = 3; d <= 30; d += 3) await touch('move', ring(d));
    await touch('end');
    const o = await obj(page, 'img1');
    expect(o.rot).toBeGreaterThan(25);
    expect(o.rot).toBeLessThan(35);
    expect(await page.evaluate(() => (window as any).engine.getViewport())).toEqual(v0);

    // two fingers on empty canvas: zoom
    await page.evaluate(() => (window as any).engine.select([]));
    const e = await screenOf(page, 800, 950);
    await touch('start', [[e.x - 30, e.y], [e.x + 30, e.y]]);
    for (let i = 1; i <= 8; i++) await touch('move', [[e.x - 30 - i * 6, e.y], [e.x + 30 + i * 6, e.y]]);
    await touch('end');
    const v1 = await page.evaluate(() => (window as any).engine.getViewport());
    expect(v1.zoom).toBeGreaterThan(v0.zoom * 1.5);
  });
});
