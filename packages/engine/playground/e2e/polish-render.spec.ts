import { expect, test, type Page } from '@playwright/test';
import { open, screenOf } from './util';

/** RGBA of a doc point in renderPage(scale 1). */
async function renderedPx(page: Page, pts: [number, number][]) {
  return page.evaluate(async (pts) => {
    const e = (window as any).engine;
    const c: HTMLCanvasElement = await e.renderPage(e.getActivePage(), { scale: 1 });
    const x = c.getContext('2d')!;
    return pts.map(([px, py]) => Array.from(x.getImageData(px, py, 1, 1).data));
  }, pts);
}

/** RGBA of a doc point on the on-screen (Fabric) canvas. */
async function screenPx(page: Page, pts: [number, number][]) {
  const scr = await Promise.all(pts.map(([x, y]) => page.evaluate(([x, y]) => (window as any).engine.toScreen({ x, y }), [x, y] as const)));
  return page.evaluate((scr) => {
    const c: HTMLCanvasElement = (window as any).engine._fabric.lowerCanvasEl;
    const k = c.width / c.clientWidth;
    const x = c.getContext('2d')!;
    return scr.map((p: any) => Array.from(x.getImageData(Math.round(p.x * k), Math.round(p.y * k), 1, 1).data));
  }, scr);
}

const near = (a: number[], hex: string, tol = 40) => {
  const n = parseInt(hex.slice(1), 16);
  const b = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return Math.max(...b.map((v, i) => Math.abs(v - a[i]!))) <= tol;
};

test.describe('WP11 rendering', () => {
  test('full-colour icons keep their colours (simple + gradient/complex), screen = export', async ({ page }) => {
    await open(page, 'polish');
    await page.waitForTimeout(200);
    // tricolour 30x20 at 80,700 (scale 8): green | white | red, centre dot = currentColor = object fill (blue)
    const pts: [number, number][] = [
      [110, 720], [200, 720], [290, 720], [200, 780],
      // sun 32x32 at 360,700 (scale 5): gradient circle yellow -> orange, dark eyes
      [382, 780], [498, 780], [415, 765],
    ];
    const want = ['#16a34a', '#ffffff', '#dc2626', '#1d4ed8', '#facc15', '#f97316', '#1f2937'];
    const r = await renderedPx(page, pts);
    r.forEach((px, i) => expect(near(px, want[i]!), `render ${pts[i]} ${px} ~ ${want[i]}`).toBe(true));
    await page.evaluate(() => (window as any).engine.zoomToFit());
    await page.waitForTimeout(100);
    const s = await screenPx(page, pts);
    s.forEach((px, i) => expect(near(px, want[i]!, 60), `screen ${pts[i]} ${px} ~ ${want[i]}`).toBe(true));
  });

  test('gradient on curved text spans the whole box (not restarted per glyph)', async ({ page }) => {
    await open(page, 'polish');
    const stats = await page.evaluate(async () => {
      const e = (window as any).engine;
      const o = e.getObject('curv');
      const c: HTMLCanvasElement = await e.renderPage(e.getActivePage(), { scale: 1, transparent: true });
      const d = c.getContext('2d')!.getImageData(o.x - 40, o.y - 40, o.w + 80, o.h + 80);
      const third = (o.w + 80) / 3;
      const acc = [{ r: 0, b: 0, n: 0 }, { r: 0, b: 0, n: 0 }];
      for (let y = 0; y < d.height; y++)
        for (let x = 0; x < d.width; x++) {
          const i = (y * d.width + x) * 4;
          if (d.data[i + 3]! < 200) continue;
          const k = x < third ? 0 : x > third * 2 ? 1 : -1;
          if (k < 0) continue;
          acc[k]!.r += d.data[i]!;
          acc[k]!.b += d.data[i + 2]!;
          acc[k]!.n++;
        }
      return acc.map((a) => ({ r: a.r / a.n, b: a.b / a.n, n: a.n }));
    });
    expect(stats[0]!.n).toBeGreaterThan(200);
    expect(stats[1]!.n).toBeGreaterThan(200);
    expect(stats[0]!.r).toBeGreaterThan(stats[0]!.b + 60); // left third: red side
    expect(stats[1]!.b).toBeGreaterThan(stats[1]!.r + 60); // right third: blue side
  });

  test('exported applyImageFilters gives the same pixels the canvas draws', async ({ page }) => {
    await open(page, 'polish');
    const r = await page.evaluate(async () => {
      const w = window as any;
      const e = w.engine;
      const pid = e.getActivePage();
      const f = { preset: 'vintage', presetAmount: 1, contrast: 0.2, noise: 0.3 };
      e.exec({ type: 'obj.update', pageId: pid, id: 'img1', patch: { filters: f, crop: undefined, radius: 0 } });
      // the image is 800x600 drawn into 400x300 at 80,80 -> compare at the filtered source resolution
      const page = await e.renderPage(pid, { scale: 2 });
      const src: HTMLCanvasElement = w.applyImageFilters(await w.photo(), f);
      const a = page.getContext('2d')!.getImageData(160 + 100, 160 + 100, 200, 100).data;
      const b = src.getContext('2d')!.getImageData(100, 100, 200, 100).data;
      let diff = 0;
      for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i]! - b[i]!) > 8 || Math.abs(a[i + 2]! - b[i + 2]!) > 8) diff++;
      return { fn: typeof w.applyImageFilters, diff: diff / (a.length / 4) };
    });
    expect(r.fn).toBe('function');
    expect(r.diff).toBeLessThan(0.01);
    void screenOf;
  });
});
