import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SHOTS = fileURLToPath(new URL('../../../../../docs/art/shots/WP6/', import.meta.url));
mkdirSync(SHOTS, { recursive: true });

async function open(page: Page, doc: string) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`/?doc=${doc}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 });
  return errors;
}

for (const doc of ['sample', 'bangla', 'features'] as const) {
  test(`${doc}: SVG and PDF render like the engine PNG`, async ({ page }) => {
    const errors = await open(page, doc);
    const r = await page.evaluate(() => (window as any).wp6.compare());
    console.log(doc, JSON.stringify({ svg: r.svg, pdf: r.pdf, sizes: r.sizes, ms: r.ms, warn: [...r.warnings.svg, ...r.warnings.pdf].map((w: any) => w.message) }));
    await page.screenshot({ path: `${SHOTS}compare-${doc}.png`, fullPage: true });
    // tolerance: anti-aliasing and blur differences only
    expect(r.svg).toBeLessThan(doc === 'features' ? 0.03 : 0.02);
    expect(r.pdf).toBeLessThan(doc === 'features' ? 0.03 : 0.02);
    expect(errors.filter((e) => !/favicon/.test(e))).toEqual([]);
  });
}

test('raster formats, zip for multi-page, print PDF boxes', async ({ page }) => {
  await open(page, 'print');
  const r = await page.evaluate(async () => {
    const w = (window as any).wp6;
    const png = await w.run('png', { pages: [w.doc.pages[0].id] });
    const jpg = await w.run('jpg', { pages: [w.doc.pages[0].id] });
    const webp = await w.run('webp', { pages: [w.doc.pages[0].id], transparent: true });
    const zip = await w.run('png');
    const pdf = await w.run('pdf-print');
    const bytes = new Uint8Array(await pdf.blob.arrayBuffer());
    const head = new TextDecoder().decode(bytes.slice(0, 8));
    const cs = await w.pdfToCanvases(pdf.blob, 0.5);
    for (const c of cs) w.show(c, 'print PDF page');
    return { png: png.blob.type, jpg: jpg.blob.type, webp: webp.blob.type, zip: zip.blob.type, zipSize: zip.blob.size, head, pages: cs.length, size: [cs[0].width, cs[0].height] };
  });
  expect(r).toMatchObject({ png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', zip: 'application/zip', head: '%PDF-1.7', pages: 2 });
  // A5 148x210 mm + 2x(3 mm bleed + 7 mm slug) at 0.5 px/pt
  expect(r.size[0]).toBeCloseTo(((148 + 20) / 25.4) * 72 * 0.5, -1);
  await page.screenshot({ path: `${SHOTS}print-pdf.png`, fullPage: true });
});

test('mobile layout of the playground', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await open(page, 'bangla');
  await page.evaluate(async () => {
    const w = (window as any).wp6;
    const pdf = await w.run('pdf');
    for (const c of await w.pdfToCanvases(pdf.blob, 0.45)) w.show(c, 'Bangla PDF (pdf.js)');
  });
  await page.screenshot({ path: `${SHOTS}mobile-bangla-pdf.png` });
  await ctx.close();
});

test('textAs raster and transparent SVG', async ({ page }) => {
  const errors = await open(page, 'features');
  const r = await page.evaluate(async () => {
    const w = (window as any).wp6;
    const svg = await (await w.run('svg', { textAs: 'raster', transparent: true })).blob.text();
    const pdf = await w.run('pdf', { textAs: 'raster' });
    return { images: (svg.match(/<image /g) ?? []).length, hasBgRect: svg.includes('#f1f5f9'), pdfOk: pdf.blob.size > 1000, warn: pdf.warnings.length };
  });
  expect(r.images).toBeGreaterThan(8);
  expect(r.hasBgRect).toBe(false);
  expect(r.pdfOk).toBe(true);
  expect(errors).toEqual([]);
});

test('Bangla conjuncts in the PDF, zoomed (visual check)', async ({ page }) => {
  await open(page, 'bangla');
  await page.evaluate(async () => {
    const w = (window as any).wp6;
    document.getElementById('out')!.textContent = '';
    const pdf = await w.run('pdf');
    const [c] = await w.pdfToCanvases(pdf.blob, 2 / 0.75); // 2x design px
    const crop = document.createElement('canvas');
    crop.width = 1500;
    crop.height = 640;
    crop.getContext('2d')!.drawImage(c, 40, 40, 1500, 640, 0, 0, 1500, 640);
    crop.style.maxWidth = '1400px';
    w.show(crop, 'PDF rendered by pdf.js at 2x: Noto Sans Bengali, Hind Siliguri, Tiro Bangla (+5% letter spacing), Noto Serif Bengali 700');
  });
  await page.locator('figure').first().screenshot({ path: `${SHOTS}bangla-pdf-zoom.png` });
});
