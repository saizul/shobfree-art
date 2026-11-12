/** Browser tests for @art/assets-client (icon + font loaders) on the Vite dev server (port 4333). */
import { expect, test } from '@playwright/test';
import { join } from 'node:path';
import { ART } from '../src/serve.ts';

const PAGE = 'http://localhost:4333/loader.html';
const SHOTS = join(ART, '..', 'docs', 'art', 'shots', 'WP34');

test('icon loader: search (en + bn), worker, shards, cache', async ({ page }) => {
  const shardReqs: string[] = [];
  page.on('request', (r) => {
    if (/\/icons\/[^/]+\/\d\d-[0-9a-f]+\.json/.test(r.url())) shardReqs.push(r.url());
  });
  await page.goto(PAGE);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 });
  const res = await page.evaluate(async () => {
    const ac = (window as any).ac;
    const ix = await ac.loadIconsIndex();
    const mosque = await ac.searchIcons('mosque', { limit: 5 });
    const bn = await ac.searchIcons('মসজিদ', { limit: 5 });
    const home = await ac.searchIcons('home', { limit: 3 });
    const cat = await ac.searchIconsPage('', { category: 'weather', limit: 10 });
    const flag = await ac.searchIcons('bangladesh', { limit: 3 });
    const d = await ac.loadIcon('lucide:house');
    const d2 = await ac.loadIcon('mdi:mosque'); // resolved via names.json (no prior search hit)
    let err = '';
    try {
      await ac.loadIcon('lucide:does-not-exist');
    } catch (e) {
      err = String(e);
    }
    const t0 = performance.now();
    await ac.searchIcons('heart', { limit: 50 });
    const searchMs = performance.now() - t0;
    const cacheKeys = (await (await caches.open('shobfree-art-icons-v1')).keys()).length;
    return { total: ix.total, mosque, bn, home, catTotal: cat.total, catHits: cat.hits.length, flag, d, d2, err, searchMs, cacheKeys, workerless: typeof Worker === 'undefined' };
  });
  expect(res.total).toBeGreaterThan(10_000);
  expect(res.mosque[0].name).toMatch(/^mosque/);
  expect(res.bn.length).toBeGreaterThan(0);
  expect(res.bn.every((h: any) => /mosque/.test(h.name))).toBe(true);
  expect(res.home.map((h: any) => h.name)).toContain('home');
  expect(res.catHits).toBe(10);
  expect(res.catTotal).toBeGreaterThan(100);
  expect(res.flag[0].ref).toBe('flag:bd-4x3');
  expect(res.d).toMatchObject({ w: 24, h: 24, mode: 'stroke' });
  expect(res.d.body).toContain('<path');
  expect(res.d2.mode).toBe('fill');
  expect(res.err).toMatch(/Unknown icon/);
  expect(res.searchMs).toBeLessThan(200);
  expect(res.cacheKeys).toBeGreaterThan(0);
  // shards are fetched on demand only (never the whole library)
  expect(new Set(shardReqs).size).toBeLessThan(40);
});

test('font loader: nearest weight, subsets on demand, fallback, dedupe', async ({ page }) => {
  const fontReqs: string[] = [];
  page.on('request', (r) => {
    if (r.url().endsWith('.woff2')) fontReqs.push(new URL(r.url()).pathname);
  });
  await page.goto(PAGE);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 });
  fontReqs.length = 0;
  const res = await page.evaluate(async () => {
    const ac = (window as any).ac;
    const m = await ac.loadFontsManifest();
    // latin-only text in a Latin font: only the latin subset, nearest weight (600 -> 500 or 700)
    await Promise.all([ac.loadFont('montserrat', 600, false, 'Hello'), ac.loadFont('montserrat', 600, false, 'Hello')]);
    const mont = document.fonts.check('600 20px "montserrat"', 'Hello');
    // Bangla text in a Latin font -> fallback Noto Sans Bengali loaded too
    await ac.loadFont('lobster', 400, false, 'Sale আজই');
    const fb = document.fonts.check('400 20px "noto-sans-bengali"', 'আজই');
    // Bangla font, Bangla text
    await ac.loadFont('tiro-bangla', 400, true, 'আমার সোনার বাংলা');
    const tiro = document.fonts.check('italic 400 20px "tiro-bangla"', 'বাংলা');
    let unknown = '';
    try {
      await ac.loadFont('no-such-font', 400, false, 'abc');
    } catch (e) {
      unknown = String(e);
    }
    const css = ac.fontCss([{ id: 'inter', weights: [400, 700] }, { id: 'hind-siliguri', weights: [400] }], m);
    return { mont, fb, tiro, unknown, css, families: m.families.length, bn: m.families.filter((f: any) => f.script === 'bn').length };
  });
  expect(res.families).toBeGreaterThanOrEqual(110);
  expect(res.bn).toBeGreaterThanOrEqual(10);
  expect(res.mont).toBe(true);
  expect(res.fb).toBe(true);
  expect(res.tiro).toBe(true);
  // unknown families resolve to the global fallback instead of failing the document
  expect(res.unknown).toBe('');
  const mont = fontReqs.filter((u) => u.includes('/montserrat/'));
  expect(mont).toEqual(['/fonts/montserrat/700-latin.woff2']);
  expect(fontReqs.some((u) => u.startsWith('/fonts/noto-sans-bengali/') && u.endsWith('-bengali.woff2'))).toBe(true);
  expect(fontReqs.filter((u) => u.includes('/lobster/'))).toEqual(['/fonts/lobster/400-latin.woff2']);
  expect(fontReqs).toContain('/fonts/tiro-bangla/400i-bengali.woff2');
  expect(res.css).toContain('font-family:"inter"');
  expect(res.css).toContain('font-display:swap');
  expect(res.css).toContain('unicode-range:U+0951');
});

test('screenshots: loader demo desktop + mobile', async ({ page }) => {
  for (const [name, vp] of [
    ['loader-desktop', { width: 1440, height: 900 }],
    ['loader-mobile', { width: 390, height: 844 }],
  ] as const) {
    await page.setViewportSize(vp);
    await page.goto(PAGE);
    await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage: true });
  }
});
