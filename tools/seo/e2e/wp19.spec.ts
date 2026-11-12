/**
 * WP19 pre-deploy checks (see playwright.wp19.config.ts for how to run).
 *  1. symbols / emoji / Bangla typed in the editor never crash rendering; PNG, PDF and SVG export work
 *  2. no console.error / page error on home, gallery, editor load (cold cache), template open, PNG export
 */
import { expect, test, type Download, type Page } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SYMBOLS = '✦ Sale ♥ ★★★ 😀👍🏽 ✓ ক্ষ ত্র শ্রী ৫০%';
const TEMPLATE = 'qu3-serif-both';
const SHOTS = decodeURIComponent(new URL('../../../../docs/art/shots/WP19/', import.meta.url).pathname);
mkdirSync(SHOTS, { recursive: true });

const objs = (p: Page) =>
  p.evaluate(() => {
    const d = (window as any).__sfaDoc();
    const pid = (window as any).__sfaPage?.() ?? d.pages[0].id;
    return d.pages.find((x: any) => x.id === pid).objects as any[];
  });

/** Console errors + uncaught exceptions + renderer crashes, collected for the whole test. */
function watch(p: Page) {
  const errs: string[] = [];
  p.on('console', (m) => {
    if (m.type() === 'error') errs.push(`console.error: ${m.text().slice(0, 300)}`);
  });
  p.on('pageerror', (e) => errs.push(`pageerror: ${e.message.slice(0, 300)}`));
  p.on('crash', () => errs.push('page crashed'));
  return errs;
}

async function openEditor(p: Page, path: string) {
  await p.goto(path);
  await expect(p.locator('[data-testid="canvas-host"] canvas').first()).toBeVisible({ timeout: 60_000 });
  await expect(p.locator('.sf-canvas__loading')).toHaveCount(0, { timeout: 60_000 });
  await p.waitForFunction(() => !!(window as any).__sfaDoc?.());
}

async function download(p: Page, fmt: 'png' | 'pdf' | 'svg'): Promise<{ name: string; bytes: Buffer }> {
  await p.locator('[data-testid="download-btn"]').click();
  await expect(p.locator('[data-testid="download-dialog"]')).toBeVisible();
  await p.locator(`.sf-format input[value="${fmt}"]`).check({ force: true });
  const go = p.locator('[data-testid="download-go"]');
  await expect(go).toBeEnabled({ timeout: 60_000 });
  const dl: Promise<Download> = p.waitForEvent('download', { timeout: 90_000 });
  await go.click();
  const d = await dl;
  const path = await d.path();
  const bytes = readFileSync(path!);
  await p.keyboard.press('Escape');
  await expect(p.locator('[data-testid="download-dialog"]')).toHaveCount(0);
  return { name: d.suggestedFilename(), bytes };
}

test('symbols, emoji and Bangla typed in the editor render and export (PNG, PDF, SVG)', async ({ page: p }) => {
  const errs = watch(p);
  await openEditor(p, '/editor/?size=fb-post');
  await p.locator('[data-panel="text"]').click();
  await p.locator('[data-testid="add-text"]').click();
  await expect(p.locator('[data-testid="context-toolbar"]')).toHaveAttribute('data-kind', 'text');
  await p.keyboard.press('Enter');
  const ta = p.locator('[data-testid="text-edit"]');
  await expect(ta).toBeFocused();
  await p.keyboard.press('ControlOrMeta+a');
  await p.keyboard.insertText(SYMBOLS);
  await p.keyboard.press('Escape');
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.runs.map((r: any) => r.text).join('')).toBe(SYMBOLS);
  await p.waitForTimeout(800); // fonts + re-render
  // the canvas still paints (no crash): some dark text pixels inside the text box
  const inked = await p.evaluate(() => {
    const c = document.querySelector('[data-testid="canvas-host"] canvas') as HTMLCanvasElement;
    const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 16) if (d[i + 3]! > 0 && d[i]! < 90 && d[i + 1]! < 90 && d[i + 2]! < 90) n++;
    return n;
  });
  expect(inked).toBeGreaterThan(50);
  await p.locator('[data-testid="canvas-host"]').screenshot({ path: `${SHOTS}symbols-${test.info().project.name}.png` });

  const png = await download(p, 'png');
  expect(png.name).toMatch(/\.png$/);
  expect(png.bytes.subarray(1, 4).toString()).toBe('PNG');
  const pdf = await download(p, 'pdf');
  expect(pdf.name).toMatch(/\.pdf$/);
  expect(pdf.bytes.subarray(0, 5).toString()).toBe('%PDF-');
  expect(pdf.bytes.length).toBeGreaterThan(2000);
  if (test.info().project.name === 'chromium') writeFileSync(`${SHOTS}symbols-export.png`, png.bytes);
  const svg = await download(p, 'svg');
  expect(svg.name).toMatch(/\.svg$/);
  const s = svg.bytes.toString('utf8');
  expect(s).toContain('<svg');
  // glyphs no font file has are drawn by the system fonts and embedded as an image (not as tofu boxes)
  expect(s).toMatch(/<image/);
  expect(errs).toEqual([]);
});

test('no console errors: home, gallery, editor (cold cache), template open, PNG export', async ({ page: p }) => {
  const errs = watch(p);
  for (const path of ['/', '/templates/', '/templates/instagram-post/', '/licenses/']) {
    const r = await p.goto(path);
    expect(r?.status(), path).toBe(200);
    await p.waitForLoadState('load');
  }
  // fresh context = cold HTTP cache and empty storage
  await openEditor(p, `/editor/?template=${TEMPLATE}`);
  await expect.poll(async () => (await objs(p)).length, { timeout: 30_000 }).toBeGreaterThan(2);
  await p.waitForTimeout(800);
  const png = await download(p, 'png');
  expect(png.bytes.subarray(1, 4).toString()).toBe('PNG');
  expect(errs).toEqual([]);
});

// The WP14 share test needs clipboard permissions, which WebKit/Firefox Playwright cannot grant: same flow
// through the link field instead, in every browser.
test('share link (edit copy) opens the same design in a fresh browser', async ({ page: p, browser }) => {
  await openEditor(p, `/editor/?template=${TEMPLATE}`);
  await expect.poll(async () => (await objs(p)).length, { timeout: 30_000 }).toBeGreaterThan(2);
  await p.waitForTimeout(500);
  const original = await p.evaluate(() => (window as any).__sfaDoc());
  await p.locator('[data-testid="share-btn"]').click();
  await expect(p.locator('[data-testid="share-link"]')).toHaveValue(/\/editor\/#d=1[A-Za-z0-9_-]+$/);
  const link = await p.locator('[data-testid="share-link"]').inputValue();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await ctx.newPage();
  await openEditor(q, link.replace(/^https?:\/\/[^/]+/, ''));
  await expect.poll(async () => (await q.evaluate(() => (window as any).__sfaDoc())).pages.length).toBe(original.pages.length);
  const copy = await q.evaluate(() => (window as any).__sfaDoc());
  expect(copy.pages).toEqual(original.pages);
  await expect.poll(() => q.url(), { timeout: 20_000 }).toContain('?d=');
  await ctx.close();
});
