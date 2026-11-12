import { expect, test, type Page } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { SHOTS, open } from './util';

/** Ink stats of a canvas/image rendered in the page, via a data URL. */
async function compareInk(page: Page, a: string, b: string) {
  return page.evaluate(
    async ([a, b]) => {
      const load = async (src: string) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const x = c.getContext('2d')!;
        x.drawImage(img, 0, 0);
        return x.getImageData(0, 0, c.width, c.height);
      };
      const ink = (d: ImageData) => {
        let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
        for (let y = 0; y < d.height; y++)
          for (let x = 0; x < d.width; x++) {
            const v = d.data[(y * d.width + x) * 4]!; // red channel, black text on white
            if (v < 128) {
              n++;
              if (x < x0) x0 = x;
              if (y < y0) y0 = y;
              if (x > x1) x1 = x;
              if (y > y1) y1 = y;
            }
          }
        return { x0, y0, x1, y1, n };
      };
      const A = await load(a),
        B = await load(b);
      const ia = ink(A),
        ib = ink(B);
      // aligned XOR of dark pixels inside the union of both ink boxes
      const w = Math.max(ia.x1 - ia.x0, ib.x1 - ib.x0) + 1,
        h = Math.max(ia.y1 - ia.y0, ib.y1 - ib.y0) + 1;
      let diff = 0;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const pa = (ia.y0 + y) * A.width + ia.x0 + x,
            pb = (ib.y0 + y) * B.width + ib.x0 + x;
          const da = ia.x0 + x < A.width && ia.y0 + y < A.height && A.data[pa * 4]! < 128;
          const db = ib.x0 + x < B.width && ib.y0 + y < B.height && B.data[pb * 4]! < 128;
          if (da !== db) diff++;
        }
      return { a: ia, b: ib, diff, ratio: diff / Math.max(ia.n, ib.n) };
    },
    [a, b] as const,
  );
}

test.describe('rendering', () => {
  test('sample doc renders (desktop + mobile screenshots, non-blank export)', async ({ page }) => {
    await open(page, 'sample');
    await page.screenshot({ path: SHOTS + 'sample-desktop.png' });
    const stats = await page.evaluate(async () => {
      const e = (window as any).engine;
      const c: HTMLCanvasElement = await e.renderPage(e.getActivePage(), { scale: 0.5 });
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      const colours = new Set<number>();
      for (let i = 0; i < d.length; i += 4 * 97) colours.add((d[i]! >> 4) * 256 + (d[i + 1]! >> 4) * 16 + (d[i + 2]! >> 4));
      const c2: HTMLCanvasElement = await e.renderPage(e.getActivePage(), { scale: 0.5 });
      return { w: c.width, h: c.height, colours: colours.size, same: c.toDataURL() === c2.toDataURL() };
    });
    expect(stats).toMatchObject({ w: 540, h: 540, same: true });
    expect(stats.colours).toBeGreaterThan(20);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => (window as any).engine.zoomToFit());
    await page.waitForTimeout(200);
    await page.screenshot({ path: SHOTS + 'sample-mobile.png' });
  });

  test('all features doc + renderPage with bleed / transparent', async ({ page }) => {
    await open(page, 'features');
    await page.screenshot({ path: SHOTS + 'features-desktop.png' });
    const r = await page.evaluate(async () => {
      const e = (window as any).engine;
      const pid = e.getActivePage();
      const t: HTMLCanvasElement = await e.renderPage(pid, { scale: 0.25, transparent: true });
      const px = t.getContext('2d')!.getImageData(t.width - 3, 3, 1, 1).data; // empty corner
      const b: HTMLCanvasElement = await e.renderPage(pid, { scale: 1, bleed: 36 });
      return { alpha: px[3], bw: b.width, bh: b.height };
    });
    expect(r.alpha).toBe(0);
    expect(r).toMatchObject({ bw: 1152, bh: 1152 });
  });

  test('pages: duplicate, switch, remove; events fire', async ({ page }) => {
    await open(page, 'sample');
    const r = await page.evaluate(async () => {
      const e = (window as any).engine;
      const ev: string[] = [];
      e.on('page', (id: string) => ev.push('page:' + id));
      e.on('change', (_d: any, c: any) => ev.push('change:' + (c ? c.type : 'null')));
      const p1 = e.getActivePage();
      e.exec({ type: 'page.duplicate', pageId: p1, newId: 'copy1' });
      await e.setActivePage('copy1');
      const objsOnCopy = e._fabric.getObjects().length;
      e.exec({ type: 'page.bg', pageId: 'copy1', bg: { t: 'solid', c: '#ff0000' } });
      const c: HTMLCanvasElement = await e.renderPage('copy1', { scale: 0.1 });
      const px = Array.from(c.getContext('2d')!.getImageData(1, 1, 1, 1).data);
      e.exec({ type: 'page.remove', pageId: 'copy1' }); // active page removed -> engine falls back
      const after = e.getActivePage();
      e.undo();
      const pages = e.toDoc().pages.map((p: any) => p.id);
      return { objsOnCopy, px, after, p1, pages, ev };
    });
    expect(r.objsOnCopy).toBe(5);
    expect(r.px).toEqual([255, 0, 0, 255]);
    expect(r.after).toBe(r.p1);
    expect(r.pages).toEqual([r.p1, 'copy1']);
    expect(r.ev).toContain('page:copy1');
    expect(r.ev).toContain('change:page.remove');
  });

  test('Bangla conjuncts: engine render matches the browser DOM render', async ({ page }) => {
    await open(page, 'bangla');
    await page.screenshot({ path: SHOTS + 'bangla-desktop.png' });
    for (const font of ['noto-sans-bengali', 'hind-siliguri']) {
      const engineUrl = await page.evaluate(async (font) => {
        const e = (window as any).engine;
        const text = (window as any).BANGLA_TEST;
        const doc = {
          v: 1, id: 'cmp', name: 'cmp', createdAt: 0, updatedAt: 0, size: { w: 1100, h: 140, unit: 'px' }, assets: {},
          pages: [{ id: 'p', bg: { t: 'solid', c: '#ffffff' }, objects: [{ id: 't', type: 'text', x: 20, y: 20, w: 1060, h: 100, rot: 0, opacity: 1, runs: [{ text }], font, size: 64, weight: 400, align: 'left', lineH: 1.3, letterSp: 0, fill: { t: 'solid', c: '#000000' }, autoH: true }] }],
        };
        await e.load(doc);
        const c: HTMLCanvasElement = await e.renderPage('p', { scale: 1 });
        return c.toDataURL();
      }, font);
      // DOM reference with the same FontFace
      await page.evaluate((font) => {
        const ref = document.getElementById('ref')!;
        ref.innerHTML = '';
        const s = document.createElement('div');
        s.id = 'refText';
        s.style.cssText = `font: 400 64px "${font}"; white-space: pre; color: #000; background: #fff; padding: 20px; line-height: 1.3; display: inline-block; position: fixed; left: 100px; top: 300px; z-index: 1000`;
        s.textContent = (window as any).BANGLA_TEST;
        ref.appendChild(s);
        document.getElementById('stage')!.style.visibility = 'hidden';
      }, font);
      const domPng = await page.locator('#refText').screenshot();
      await page.evaluate(() => {
        document.getElementById('refText')?.remove();
        document.getElementById('stage')!.style.visibility = '';
      });
      writeFileSync(test.info().outputPath(font + '-engine.png'), Buffer.from(engineUrl.split(',')[1]!, 'base64'));
      writeFileSync(test.info().outputPath(font + '-dom.png'), domPng);
      const r = await compareInk(page, engineUrl, 'data:image/png;base64,' + domPng.toString('base64'));
      // same ink extent (±2 px) and < 4 % differing ink pixels after alignment
      expect(Math.abs(r.a.x1 - r.a.x0 - (r.b.x1 - r.b.x0))).toBeLessThanOrEqual(2);
      expect(Math.abs(r.a.y1 - r.a.y0 - (r.b.y1 - r.b.y0))).toBeLessThanOrEqual(2);
      expect(r.ratio, `${font} diff ratio ${r.ratio}`).toBeLessThan(0.04);
      console.log(`${font}: ink ${r.a.n} vs ${r.b.n}, diff ratio ${(r.ratio * 100).toFixed(2)}%`);
    }
  });
});
