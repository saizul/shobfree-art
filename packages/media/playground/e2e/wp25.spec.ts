/** WP25: new presets, transitions and page styles through the real FrameRenderer + GIF/MP4 export. */
import { expect, test, type Page } from '@playwright/test';
import type { DesignDoc, Obj, TextObj } from '@art/schema';
import { inspectGif } from '../../../export/src/video/inspect';
import { BANGLA } from '../fixtures';

const base = { rot: 0, opacity: 1 };
const text = (id: string, s: string, x: number, y: number, w: number, size: number, o: Partial<TextObj> = {}): TextObj => ({
  id, type: 'text', x, y, w, h: size * 1.4, ...base, runs: [{ text: s }], font: 'inter', size, weight: 700, align: 'center',
  lineH: 1.25, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true, ...o,
});
const rect = (id: string, x: number, y: number, w: number, h: number, c: string, anim: Obj['anim']): Obj =>
  ({ id, type: 'shape', shape: 'rect', radius: 16, x, y, w, h, ...base, fill: { t: 'solid', c }, anim } as Obj);

function doc(pages: { objects: Obj[]; transition?: { type: string; ms: number }; durationMs?: number }[]): DesignDoc {
  return {
    v: 1, id: 'wp25', name: 'WP25', createdAt: 0, updatedAt: 0, size: { w: 960, h: 540, unit: 'px', dpi: 96 },
    pages: pages.map((p, i) => ({ id: `p${i + 1}`, bg: { t: 'solid', c: i % 2 ? '#e0f2fe' : '#fef3c7' }, durationMs: p.durationMs ?? 2000, objects: p.objects, ...(p.transition ? { transition: p.transition } : {}) })),
    assets: {},
  };
}

async function load(page: Page, d: DesignDoc) {
  await page.goto('/');
  await page.waitForFunction(() => (window as any).__media?.ready);
  await page.evaluate(() => (window as any).__media.ready);
  await page.evaluate((x) => (window as any).__media.load(x), d as any);
}
const hash = (page: Page, t: number) => page.evaluate((x) => (window as any).__media.frameHash(x), t);
const px = (page: Page, t: number, x: number, y: number) => page.evaluate(([a, b, c]) => (window as any).__media.frameData(a, b, c), [t, x, y]);

test('word-by-word reveal shows whole words only (Bangla), deterministic', async ({ page }) => {
  await load(page, doc([{ objects: [text('bn', BANGLA, 60, 200, 840, 48, { font: 'noto-sans-bengali', weight: 400, anim: { enter: { type: 'words', ms: 1600, delayMs: 200 } } })] }]));
  const hs: number[] = [];
  for (let t = 0; t <= 2000; t += 25) hs.push(await hash(page, t));
  const distinct = new Set(hs);
  // 8 words -> at most 9 states (nothing, 1..8 words); every sampled frame is one of them
  expect(distinct.size).toBeGreaterThanOrEqual(7);
  expect(distinct.size).toBeLessThanOrEqual(9);
  expect(await hash(page, 777)).toBe(await hash(page, 777));
});

test('new presets render deterministically and settle', async ({ page }) => {
  const enters = ['blur-in', 'scale-down', 'zoom-out', 'flip', 'flip-up', 'drop-bounce', 'elastic', 'spin-in', 'swing-in', 'skid', 'float-in', 'mask-up', 'mask-down', 'iris', 'glitch'];
  const emph = ['float', 'heartbeat', 'shimmer', 'swing', 'jelly', 'flash', 'tada', 'glitch'];
  const objs: Obj[] = enters.map((id, i) => rect(`e${i}`, 30 + (i % 5) * 185, 30 + Math.floor(i / 5) * 120, 150, 90, '#7c3aed', { enter: { type: id, ms: 700, delayMs: 100 } }));
  emph.forEach((id, i) => objs.push(rect(`m${i}`, 30 + i * 115, 420, 90, 90, '#0ea5e9', { emphasis: { type: id, ms: 1200, loop: true } })));
  await load(page, doc([{ objects: objs, durationMs: 3000 }]));
  expect(await hash(page, 450)).toBe(await hash(page, 450));
  expect(await hash(page, 450)).not.toBe(await hash(page, 250));
  // every entrance has settled at 0.9 s: each box centre is the fill colour
  for (let i = 0; i < enters.length; i++) {
    const [r, g, b] = await px(page, 900, 30 + (i % 5) * 185 + 75, 30 + Math.floor(i / 5) * 120 + 45);
    expect(Math.abs(r - 124) + Math.abs(g - 58) + Math.abs(b - 237), enters[i]).toBeLessThan(30);
  }
  // before the delay nothing of the entrance boxes is visible: background colour
  const [r0, g0, b0] = await px(page, 50, 30 + 75, 30 + 45);
  expect(Math.abs(r0 - 254) + Math.abs(g0 - 243) + Math.abs(b0 - 199)).toBeLessThan(12);
  await page.evaluate(() => (window as any).__media.show(420));
  await page.locator('#view').screenshot({ path: '../../../docs/art/shots/WP25/anim-presets-420ms.png' });
});

test('new transitions: halfway frames differ from both pages, end on the next page; GIF + MP4 export', async ({ page }) => {
  const types = ['slide-up', 'push-up', 'zoom-out', 'wipe-down', 'iris', 'blinds', 'split', 'dip', 'dip-black'];
  const pages = [{ objects: [text('t0', 'Page 1', 180, 200, 600, 80)], durationMs: 1000 } as { objects: Obj[]; transition?: { type: string; ms: number }; durationMs?: number }];
  types.forEach((ty, i) => pages.push({ objects: [text(`t${i + 1}`, `Page ${i + 2}`, 180, 200, 600, 80, { anim: { enter: { type: 'words', ms: 400 } } })], durationMs: 1000, transition: { type: ty, ms: 600 } }));
  await load(page, doc(pages));
  for (let i = 0; i < types.length; i++) {
    const start = (i + 1) * 1000;
    const before = await hash(page, start - 1), mid = await hash(page, start + 300), after = await hash(page, start + 900);
    expect(mid, types[i]).not.toBe(before);
    expect(mid, types[i]).not.toBe(after);
    expect(await hash(page, start + 300), types[i]).toBe(mid);
  }
  await page.evaluate(() => (window as any).__media.show(5300));
  await page.locator('#view').screenshot({ path: '../../../docs/art/shots/WP25/transition-iris-mid.png' });

  const gif = await page.evaluate(() => (window as any).__media.exportAs('gif', { fps: 10, scale: 0.5 }));
  const gb = new Uint8Array(Buffer.from(gif.b64, 'base64'));
  const info = inspectGif(gb);
  expect(Buffer.from(gb.subarray(0, 6)).toString('latin1')).toBe('GIF89a');
  expect(info.delay).toBe(10000);
  const sup = await page.evaluate(() => (window as any).__media.support());
  if (sup.mp4 === 'webcodecs') {
    const mp4 = await page.evaluate(() => (window as any).__media.exportAs('mp4', { fps: 24, scale: 0.5 }));
    expect(mp4.format).toBe('mp4');
    expect(mp4.frames).toBe(240);
    expect(mp4.bytes).toBeGreaterThan(1000);
  }
});
