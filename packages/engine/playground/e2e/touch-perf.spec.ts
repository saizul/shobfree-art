import { expect, test } from '@playwright/test';
import { obj, open, screenOf } from './util';

test.describe('touch', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, isMobile: true });
  test.skip(({ browserName }) => browserName !== 'chromium', 'multi-touch emulation needs CDP (Chromium)');

  test('pinch zooms around the fingers, two-finger drag pans, one finger still drags objects', async ({ page }) => {
    await open(page, 'features');
    const cdp = await page.context().newCDPSession(page);
    const v0 = await page.evaluate(() => (window as any).engine.getViewport());
    const touch = (type: string, pts: [number, number][]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id, radiusX: 2, radiusY: 2, force: 1 })) });
    const cx = 195,
      cy = 450;
    await touch('touchStart', [
      [cx - 40, cy],
      [cx + 40, cy],
    ]);
    for (let i = 1; i <= 10; i++)
      await touch('touchMove', [
        [cx - 40 - i * 8, cy + i * 3],
        [cx + 40 + i * 8, cy + i * 3],
      ]);
    await touch('touchEnd', []);
    const v1 = await page.evaluate(() => (window as any).engine.getViewport());
    expect(v1.zoom / v0.zoom).toBeCloseTo(240 / 80, 1); // finger distance 80 -> 240 px
    // page point under the start midpoint stays under the (moved) midpoint
    const stage = await page.locator('#stage').boundingBox();
    const sx = (cx - stage!.x - v0.panX) / v0.zoom,
      sy = (cy - stage!.y - v0.panY) / v0.zoom;
    expect(sx * v1.zoom + v1.panX + stage!.x).toBeCloseTo(cx, 0);
    expect(sy * v1.zoom + v1.panY + stage!.y).toBeCloseTo(cy + 30, 0);
    // nothing got selected or moved by the gesture
    expect(await page.evaluate(() => (window as any).engine.canUndo())).toBe(false);

    // single finger drag still moves an object
    await page.evaluate(() => (window as any).engine.zoomToFit());
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const before = await obj(page, 'r1');
    const p = await screenOf(page, 140, 100);
    await page.touchscreen.tap(p.x, p.y);
    await touch('touchStart', [[p.x, p.y]]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [[p.x + i * 5, p.y]]);
    await touch('touchEnd', []);
    const after = await obj(page, 'r1');
    expect(after.x).toBeGreaterThan(before.x + 20);
  });
});

test.describe('performance', () => {
  test('500 objects: dragging stays above 30 fps', async ({ page }) => {
    await open(page, 'perf');
    const n = await page.evaluate(() => (window as any).engine._fabric.getObjects().length);
    expect(n).toBe(500);
    // instrument render time + frame rate
    await page.evaluate(() => {
      const c = (window as any).engine._fabric;
      const w = window as any;
      w.__renders = [];
      const orig = c.renderAll.bind(c);
      c.renderAll = () => {
        const t = performance.now();
        orig();
        w.__renders.push(performance.now() - t);
      };
      w.__frames = 0;
      w.__run = true;
      const tick = () => {
        w.__frames++;
        if (w.__run) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    const measure = async (label: string, ids: string[] | 'all') => {
      await page.evaluate((ids) => {
        const e = (window as any).engine;
        if (ids === 'all') e.selectAll();
        else e.select(ids);
        (window as any).__renders = [];
      }, ids);
      const start = await screenOf(page, 38, 38); // centre of p0
      const t0 = Date.now();
      await page.mouse.move(start.x, start.y);
      await page.mouse.down();
      const f0 = await page.evaluate(() => (window as any).__frames);
      for (let i = 1; i <= 60; i++) await page.mouse.move(start.x + i * 3, start.y + (i % 20) * 2);
      const f1 = await page.evaluate(() => (window as any).__frames);
      const dt = Date.now() - t0;
      await page.mouse.up();
      const r: number[] = await page.evaluate(() => (window as any).__renders);
      const sorted = r.slice().sort((a, b) => a - b);
      const avg = r.reduce((s, x) => s + x, 0) / r.length;
      const p95 = sorted[Math.floor(sorted.length * 0.95)]!;
      const fps = ((f1 - f0) * 1000) / dt;
      console.log(`${label}: ${r.length} renders, avg ${avg.toFixed(1)} ms, p95 ${p95.toFixed(1)} ms, ~${fps.toFixed(0)} fps (rAF during drag)`);
      return { avg, p95, fps };
    };
    const one = await measure('drag 1 of 500', ['p0']);
    const all = await measure('drag all 500', 'all');
    expect(one.p95).toBeLessThan(33);
    expect(all.p95).toBeLessThan(33);
    expect(one.fps).toBeGreaterThan(30);
    expect(all.fps).toBeGreaterThan(30);
  });
});
