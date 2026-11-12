/**
 * Bangla font QA (WP4). For every Bangla family (400 + heaviest weight):
 *  1. HarfBuzz shaping (Node): no .notdef (tofu), no dotted circle; visible hasant = warning
 *  2. Missing-glyph test (Chromium): canvas render with two different fallback fonts must be identical
 *  3. Canvas fillText vs DOM render: ink-cropped pixel diff below tolerance, widths equal
 * QA_REPORT=1 also writes docs/art/fonts-qa.md and docs/art/shots/WP34/bangla-contact-sheet.png.
 */
import { expect, test, type Page } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { FontFamily, FontsManifest } from '@art/schema';
import { ART, ORIGIN, PUB, servePublic } from '../src/serve.ts';
import { shapeWords, type ShapeResult } from '../src/shape.ts';

const TEST = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০% আমার সোনার বাংলা';
const CONJUNCTS = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম';
const MAX_MISMATCH = 0.03; // share of ink pixels allowed to differ (anti-aliasing)
const DOCS = join(ART, '..', 'docs', 'art');
const built = existsSync(join(PUB, 'data', 'fonts.json'));
const manifest: FontsManifest | null = built ? JSON.parse(readFileSync(join(PUB, 'data', 'fonts.json'), 'utf8')) : null;
const bnFams = manifest ? manifest.families.filter((f) => f.script === 'bn') : [];

interface Row {
  id: string;
  name: string;
  weight: number;
  shaping: ShapeResult[];
  fallbackIdentical: boolean;
  mismatch: number;
  widthDom: number;
  widthCanvas: number;
  pass: boolean;
  warnings: string[];
}

function fallbackPair(id: string): [string, string] {
  const a = id === 'galada' ? 'atma' : 'galada';
  const b = id === 'noto-serif-bengali' ? 'tiro-bangla' : 'noto-serif-bengali';
  return [a, b];
}

function faceSpecs(f: FontFamily, w: number, alias: string) {
  return Object.entries(f.files[String(w)] ?? {}).map(([subset, url]) => ({ fid: f.id, alias, url, w, subset }));
}

interface Spec { fid: string; alias: string; url: string; w: number; subset: string; range?: string }

/** Fallback-identity + canvas-vs-DOM check for one font alias (exported to the page as FontFaces). */
async function renderCheck(page: Page, specs: Spec[], text: string, alias: string, w: number, fbA: string, fbB: string, domAlias = alias) {
  const r = await page.evaluate(
    async ({ specs, text, alias, w, fbA, fbB, domAlias }) => {
      for (const s of specs) {
        const face = new FontFace(s.alias, `url(${s.url})`, { weight: String(s.w), unicodeRange: s.range });
        (document.fonts as unknown as { add(f: FontFace): void }).add(await face.load());
      }
      await document.fonts.ready;
      const H = 90;
      const size = 40;
      const draw = (family: string) => {
        const c = document.createElement('canvas');
        c.width = 1100;
        c.height = H;
        const ctx = c.getContext('2d')!;
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#000';
        ctx.font = `${w} ${size}px ${family}`;
        const m = ctx.measureText(text);
        const A = Math.round(m.fontBoundingBoxAscent);
        const D = Math.round(m.fontBoundingBoxDescent);
        ctx.fillText(text, 10, Math.round((H - (A + D)) / 2) + A);
        return { c, width: m.width };
      };
      const a = draw(`"${alias}", "${fbA}"`);
      const b = draw(`"${alias}", "${fbB}"`);
      const da = a.c.getContext('2d')!.getImageData(0, 0, a.c.width, H).data;
      const db = b.c.getContext('2d')!.getImageData(0, 0, b.c.width, H).data;
      let fbDiff = 0;
      for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i]! - db[i]!) > 32) fbDiff++;
      // DOM render in a box of the same size
      document.body.innerHTML = '';
      const div = document.createElement('div');
      div.id = 'dom';
      div.style.cssText = `font:${w} ${size}px "${domAlias}","${fbA}";line-height:${H}px;height:${H}px;width:1100px;padding:0 0 0 10px;box-sizing:border-box;white-space:nowrap;color:#000;background:#fff`;
      const span = document.createElement('span');
      span.textContent = text;
      div.appendChild(span);
      document.body.appendChild(div);
      const canvasPng = a.c.toDataURL('image/png');
      return { fbDiff, widthCanvas: a.width, widthDom: span.getBoundingClientRect().width, canvasPng };
    },
    { specs, text, alias, w, fbA, fbB, domAlias },
  );
  const domPng = (await page.locator('#dom').screenshot()).toString('base64');
  const cmp = await page.evaluate(
    async ({ a, b }) => {
      const load = (src: string) =>
        new Promise<ImageData>((res, rej) => {
          const im = new Image();
          im.onload = () => {
            const c = document.createElement('canvas');
            c.width = im.width;
            c.height = im.height;
            const x = c.getContext('2d')!;
            x.drawImage(im, 0, 0);
            res(x.getImageData(0, 0, im.width, im.height));
          };
          im.onerror = rej;
          im.src = src;
        });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const lum = (d: ImageData, x: number, y: number) => {
        const i = (y * d.width + x) * 4;
        return (d.data[i]! + d.data[i + 1]! + d.data[i + 2]!) / 3;
      };
      const bbox = (d: ImageData) => {
        let x0 = d.width, y0 = d.height, x1 = -1, y1 = -1;
        for (let y = 0; y < d.height; y++)
          for (let x = 0; x < d.width; x++)
            if (lum(d, x, y) < 200) {
              if (x < x0) x0 = x;
              if (y < y0) y0 = y;
              if (x > x1) x1 = x;
              if (y > y1) y1 = y;
            }
        return { x0, y0, x1, y1 };
      };
      const A = bbox(ia);
      const B = bbox(ib);
      const w = Math.max(A.x1 - A.x0, B.x1 - B.x0) + 1;
      const h = Math.max(A.y1 - A.y0, B.y1 - B.y0) + 1;
      let ink = 0;
      let diff = 0;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const la = A.x0 + x < ia.width && A.y0 + y < ia.height ? lum(ia, A.x0 + x, A.y0 + y) : 255;
          const lb = B.x0 + x < ib.width && B.y0 + y < ib.height ? lum(ib, B.x0 + x, B.y0 + y) : 255;
          if (la < 200 || lb < 200) ink++;
          if (Math.abs(la - lb) > 96) diff++;
        }
      return { mismatch: ink ? diff / ink : 1, boxA: A, boxB: B };
    },
    { a: r.canvasPng, b: `data:image/png;base64,${domPng}` },
  );
  return { ...r, mismatch: cmp.mismatch };
}

const RANGES = built ? JSON.parse(readFileSync(join(PUB, 'data', 'fonts-ranges.json'), 'utf8')) : { subsets: {}, overrides: {} };
const withRanges = (specs: Omit<Spec, 'range'>[]): Spec[] => specs.map((s) => ({ ...s, range: RANGES.overrides[`${s.fid}:${s.subset}`] ?? RANGES.subsets[s.subset] }));

test.skip(!built, 'run the font pipeline first');

test('Bangla fonts shape and render correctly', async ({ page }) => {
  await servePublic(page, { '/qa.html': '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"></body>' });
  await page.goto(`${ORIGIN}/qa.html`);
  const rows: Row[] = [];
  const byId = new Map(manifest!.families.map((f) => [f.id, f]));

  for (const fam of bnFams) {
    const weights = [...new Set([fam.weights.includes(400) ? 400 : fam.weights[0]!, fam.weights[fam.weights.length - 1]!])];
    for (const w of weights) {
      const words = TEST.split(' ').map((x) => x.replace(/[^ঀ-৿‌‍]/g, '')).filter(Boolean);
      const shaping = await shapeWords(join(PUB, fam.files[String(w)]!.bengali!), words);
      const [fa, fb] = fallbackPair(fam.id);
      const alias = `qa-${fam.id}-${w}`;
      const specs = withRanges([...faceSpecs(fam, w, alias), ...faceSpecs(byId.get(fa)!, 400, `qa-fb-${fa}`), ...faceSpecs(byId.get(fb)!, 400, `qa-fb-${fb}`)]);
      const r = await renderCheck(page, specs, TEST, alias, w, `qa-fb-${fa}`, `qa-fb-${fb}`);
      const cmp = r;
      const warnings: string[] = [];
      const hasantWords = shaping.filter((s) => s.visibleHasant && CONJUNCTS.includes(s.word)).map((s) => s.word);
      if (hasantWords.length) warnings.push(`visible hasant in ${hasantWords.join(' ')}`);
      const pass =
        shaping.every((s) => !s.tofu && !s.dottedCircle) && r.fbDiff === 0 && cmp.mismatch <= MAX_MISMATCH && Math.abs(r.widthDom - r.widthCanvas) < 1.5;
      rows.push({ id: fam.id, name: fam.name, weight: w, shaping, fallbackIdentical: r.fbDiff === 0, mismatch: cmp.mismatch, widthDom: r.widthDom, widthCanvas: r.widthCanvas, pass, warnings });
    }
  }

  if (process.env.QA_REPORT) await writeReport(page, rows, byId);
  for (const row of rows) {
    expect.soft(row.shaping.filter((s) => s.tofu).map((s) => s.word), `${row.id} ${row.weight} tofu`).toEqual([]);
    expect.soft(row.shaping.filter((s) => s.dottedCircle).map((s) => s.word), `${row.id} ${row.weight} dotted circle`).toEqual([]);
    expect.soft(row.fallbackIdentical, `${row.id} ${row.weight} uses fallback glyphs`).toBe(true);
    expect.soft(row.mismatch, `${row.id} ${row.weight} canvas vs DOM`).toBeLessThanOrEqual(MAX_MISMATCH);
    expect.soft(Math.abs(row.widthDom - row.widthCanvas), `${row.id} ${row.weight} width`).toBeLessThan(1.5);
  }
  expect(rows.length).toBeGreaterThanOrEqual(10);
});

test('negative controls: the detectors do catch broken fonts', async ({ page }) => {
  const byId = new Map(manifest!.families.map((f) => [f.id, f]));
  // HarfBuzz: Bangla in a Latin-only file -> tofu; lone vowel sign -> dotted circle; ZWNJ -> explicit hasant
  const [latin] = await shapeWords(join(PUB, byId.get('inter')!.files['400']!.latin!), ['ক্ষ']);
  expect(latin!.tofu).toBe(true);
  const noto = join(PUB, byId.get('noto-sans-bengali')!.files['400']!.bengali!);
  const [lone, zwnj, ok] = await shapeWords(noto, ['ি', 'ক্‌ষ', 'ক্ষ']);
  expect(lone!.dottedCircle).toBe(true);
  expect(zwnj!.visibleHasant).toBe(true);
  expect(ok!.visibleHasant || ok!.tofu || ok!.dottedCircle).toBe(false);
  expect(ok!.glyphs.length).toBe(1); // ক্ষ is one ligature glyph

  await servePublic(page, { '/qa.html': '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"></body>' });
  await page.goto(`${ORIGIN}/qa.html`);
  const specs = withRanges([
    ...faceSpecs(byId.get('inter')!, 400, 'qa-c-inter'),
    ...faceSpecs(byId.get('hind-siliguri')!, 400, 'qa-c-hind'),
    ...faceSpecs(byId.get('galada')!, 400, 'qa-c-a'),
    ...faceSpecs(byId.get('noto-serif-bengali')!, 400, 'qa-c-b'),
  ]);
  // a Latin font has no Bangla glyphs -> fallbacks show through
  const missing = await renderCheck(page, specs, TEST, 'qa-c-inter', 400, 'qa-c-a', 'qa-c-b');
  expect(missing.fbDiff).toBeGreaterThan(0);
  // canvas in one font vs DOM in another -> mismatch detected
  const wrong = await renderCheck(page, specs, TEST, 'qa-c-hind', 400, 'qa-c-a', 'qa-c-b', 'qa-c-b');
  expect(wrong.mismatch).toBeGreaterThan(MAX_MISMATCH);
});

async function writeReport(page: import('@playwright/test').Page, rows: Row[], byId: Map<string, FontFamily>) {
  const lines = [
    '# Bangla font QA (WP4)',
    '',
    `Generated by \`tools/fonts/test/bangla-qa.spec.ts\` (run: \`QA_REPORT=1 npm run qa -w @art/tool-fonts\`), ${new Date().toISOString().slice(0, 10)}, Chromium (Playwright).`,
    '',
    `Test string: \`${TEST}\``,
    '',
    'Checks per family and weight:',
    '1. **Shaping** (HarfBuzz wasm on the shipped `bengali` woff2): no `.notdef` glyph (tofu) and no inserted dotted circle (broken cluster). A standalone hasant glyph in a conjunct word is reported as a warning (the font shows an explicit hasant instead of a ligature).',
    '2. **Fallback**: the string is drawn on canvas with two different fallback fonts behind the family; the pixels must be identical, i.e. every glyph comes from the family itself (nothing missing).',
    `3. **Canvas vs DOM**: \`fillText\` on canvas vs a DOM \`<span>\`, both cropped to their ink box; mismatching pixels must be <= ${MAX_MISMATCH * 100}% of ink pixels, and measured widths must agree within 1.5 px.`,
    '',
    '| Family | Weight | Tofu | Dotted circle | Fallback-free | Canvas vs DOM mismatch | Width DOM / canvas (px) | Result | Notes |',
    '|---|---|---|---|---|---|---|---|---|',
  ];
  for (const r of rows) {
    const tofu = r.shaping.filter((s) => s.tofu).map((s) => s.word).join(' ') || 'none';
    const dc = r.shaping.filter((s) => s.dottedCircle).map((s) => s.word).join(' ') || 'none';
    lines.push(
      `| ${r.name} | ${r.weight} | ${tofu} | ${dc} | ${r.fallbackIdentical ? 'yes' : 'NO'} | ${(r.mismatch * 100).toFixed(2)}% | ${r.widthDom.toFixed(1)} / ${r.widthCanvas.toFixed(1)} | ${r.pass ? 'PASS' : 'FAIL'} | ${r.warnings.join('; ')} |`,
    );
  }
  const passed = rows.filter((r) => r.pass).length;
  lines.push('', `**${passed} / ${rows.length} checks passed** across ${new Set(rows.map((r) => r.id)).size} Bangla families.`,
    '',
    'Negative controls (same spec, second test) prove the detectors work: Bangla shaped with a Latin-only file reports tofu, a lone vowel sign reports a dotted circle, `ক্‌ষ` (ZWNJ) reports a visible hasant, `ক্ষ` shapes to one ligature glyph, a Latin font behind two different fallbacks gives different pixels, and canvas-vs-DOM in two different fonts exceeds the mismatch limit.',
    '',
    'Visual review of the contact sheet (human check): every family forms the conjuncts of the test string. Alkatra is a display face that draws some conjuncts in a stylised, more linear form (e.g. দ্ব); fine for headlines, not recommended for body text. Galada and Atma are decorative; Hind Siliguri / Noto Sans Bengali / Noto Serif Bengali / Tiro Bangla / Anek Bangla are the safe body-text choices.',
    '', '![Contact sheet](shots/WP34/bangla-contact-sheet.png)', '');
  mkdirSync(join(DOCS, 'shots', 'WP34'), { recursive: true });
  writeFileSync(join(DOCS, 'fonts-qa.md'), lines.join('\n'));

  // contact sheet: DOM (left) and canvas (right) for each family at 400 + heaviest
  const fams = [...new Set(rows.map((r) => r.id))].map((id) => byId.get(id)!);
  await page.evaluate(
    async ({ fams, text }) => {
      document.body.innerHTML = '';
      document.body.style.cssText = 'margin:0;padding:16px;background:#fff;font:14px system-ui;width:1240px';
      const h = document.createElement('h1');
      h.textContent = 'Bangla font QA: DOM (left) vs canvas fillText (right)';
      h.style.cssText = 'font-size:18px;margin:0 0 8px';
      document.body.appendChild(h);
      for (const f of fams) {
        for (const w of f.ws) {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;align-items:center;gap:12px;border-top:1px solid #ddd;padding:4px 0';
          const label = document.createElement('div');
          label.textContent = `${f.name} ${w}`;
          label.style.cssText = 'width:150px;flex:none;color:#555';
          const dom = document.createElement('div');
          dom.textContent = text;
          dom.style.cssText = `font:${w} 22px "qa-${f.id}-${w}";white-space:nowrap;width:530px;overflow:hidden`;
          const c = document.createElement('canvas');
          c.width = 530 * 2;
          c.height = 40 * 2;
          c.style.cssText = 'width:530px;height:40px';
          const x = c.getContext('2d')!;
          x.scale(2, 2);
          x.font = `${w} 22px "qa-${f.id}-${w}"`;
          x.textBaseline = 'middle';
          x.fillText(text, 0, 20);
          row.append(label, dom, c);
          document.body.appendChild(row);
        }
      }
    },
    { fams: fams.map((f) => ({ id: f.id, name: f.name, ws: rows.filter((r) => r.id === f.id).map((r) => r.weight) })), text: TEST },
  );
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(DOCS, 'shots', 'WP34', 'bangla-contact-sheet.png'), fullPage: true });
}
