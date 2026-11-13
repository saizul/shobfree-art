/**
 * Harness page (Vite, port 4335), driven by Playwright from src/run-*.ts:
 *  __gen()            build every catalog entry with real font measurement (engine layoutText)
 *  __render(file)     thumbnails through the real engine (engine.renderPage)
 *  __qa(file, allow)  browser-side checks (text fit/overlap/contrast/blank/Bangla/conjuncts; motion rules, web/motion-qa.ts)
 *  __sheet(items)     contact sheet PNG
 */
import type { DesignDoc, FontsManifest, TemplateFile, TextObj } from '@art/schema';
import { hasBangla, textOf, walk } from '@art/schema';
import { loadFont, loadFontsManifest, loadIcon } from '@art/assets-client';
import { createEngine, layoutText, autoHeight, defaultFamilyCss, spansOf } from '@art/engine';
import { CanvasMeasurer } from '../../../packages/engine/src/view/measure.ts';
import { setFontWeights, setMeasure } from '../src/kit.ts';
import { PAIRS, facesOf } from '../src/fonts.ts';
import { CATALOG } from '../src/catalog.ts';
import { buildTemplate, type Built } from '../src/generate.ts';
import { runChecks, type Issue } from '../src/qa-checks.ts';
import { motionIssues } from './motion-qa.ts';

declare global {
  interface Window {
    __ready: Promise<void>;
    __gen: (ids?: string[]) => Promise<Built[]>;
    __render: (f: TemplateFile, o?: { long?: number; maxBytes?: number; page?: number }) => Promise<{ webp: string; bytes: number; q: number }>;
    __qa: (f: TemplateFile, allow: string[]) => Promise<Issue[]>;
    __sheet: (items: { title: string; img: string; w: number; h: number; flag?: boolean }[], o: { title: string; cols: number; cell: number }) => Promise<string>;
    __catalogIds: () => string[];
  }
}

const measurer = new CanvasMeasurer(defaultFamilyCss);
let manifest: FontsManifest;

setMeasure({
  layout(o) {
    const L = layoutText(o, measurer);
    return { height: o.curve ? autoHeight(o, measurer) : L.height, lines: L.lines.length, widest: L.width };
  },
  word(o, w) {
    return measurer.width(w, { font: o.font, size: o.size, weight: o.weight, italic: !!o.italic, underline: false, strike: false, letterSp: o.letterSp });
  },
});

/* ---------------- fonts ----------------
 * Every family + weight + style a template uses is loaded BEFORE it is measured or rendered:
 *  - preload(): the pair faces and every labels.hf/sf/af override in the catalogue (fast path);
 *  - ensureDocFonts(doc): the exact faces of a doc (fontsUsed incl. weights, italics, per-run styles)
 *    with its own characters, so latin-ext / Bangla fallbacks are there too. Called by __gen (two-pass:
 *    build, load what was missing, rebuild), __render and __qa. The measurer is cleared whenever a face
 *    was added, so no width/metric measured against a fallback face survives. (WP19, replaces the
 *    per-builder __ready shims of W4-D/W4-G.)
 */
const requested = new Map<string, Set<string>>();
async function want(font: string, weight: number, italic: boolean, text: string): Promise<boolean> {
  const k = `${font}:${weight}:${italic ? 1 : 0}`;
  let seen = requested.get(k);
  if (!seen) requested.set(k, (seen = new Set()));
  let fresh = '';
  for (const ch of text) if (!seen.has(ch)) fresh += ch;
  if (!fresh && seen.size) return false;
  for (const ch of fresh || 'A') seen.add(ch);
  await loadFont(font, weight, italic, fresh || 'A').catch((e) => console.warn('font', k, String(e)));
  return true;
}

async function settle(changed: boolean) {
  if (!changed) return;
  await document.fonts.ready;
  measurer.clear();
}

/** Load every face `doc` needs. Resolves true when something new was requested (measurements may change). */
async function ensureDocFonts(doc: DesignDoc): Promise<boolean> {
  const jobs: Promise<boolean>[] = [];
  for (const p of doc.pages)
    for (const o of walk(p.objects)) {
      if (o.type !== 'text') continue;
      const text = textOf(o);
      for (const sp of spansOf(o)) jobs.push(want(sp.st.font, sp.st.weight, !!sp.st.italic, text.slice(sp.start, sp.end) || 'A'));
      if (o.list) jobs.push(want(o.font, o.weight, !!o.italic, '•0123456789.'));
    }
  const before = document.fonts.size;
  await Promise.all(jobs);
  // only a face that was really added can change measurements
  const changed = document.fonts.size !== before;
  await settle(changed);
  return changed;
}

async function preload() {
  manifest = await loadFontsManifest();
  setFontWeights(new Map(manifest.families.map((f) => [f.id, f.weights])));
  const sample = 'Aa অআক্ষ ০১২';
  const jobs: Promise<boolean>[] = [];
  for (const p of PAIRS) for (const f of facesOf(p)) for (const w of [f.weight, 400, 500, 700]) jobs.push(want(f.font, w, !!f.italic, sample));
  const known = new Set(manifest.families.map((f) => f.id));
  const extra = new Set<string>();
  for (const e of CATALOG) for (const v of Object.values(e.copy.labels ?? {})) if (typeof v === 'string' && known.has(v)) extra.add(v);
  for (const f of extra) for (const w of [400, 700]) jobs.push(want(f, w, false, sample));
  await Promise.all(jobs);
  await settle(true);
}

window.__ready = preload();
window.__catalogIds = () => CATALOG.map((e) => e.id);
window.__gen = async (ids) => {
  const out: Built[] = [];
  for (const e of CATALOG) {
    if (ids && !ids.includes(e.id)) continue;
    let b = buildTemplate(e);
    // faces chosen by the layout that were not loaded yet: load them and build again with real metrics
    for (let pass = 0; pass < 3 && (await ensureDocFonts(b.file.doc)); pass++) b = buildTemplate(e);
    out.push(b);
  }
  return out;
};

/* ---------------- engine ---------------- */
const stage = document.getElementById('stage')!;
const engine = createEngine({
  loadFont,
  loadIcon,
  // template photos: site-relative URLs served from apps/site/public (Vite publicDir)
  loadAsset: async (a) => createImageBitmap(await (await fetch(a.url ?? a.dataUrl ?? '')).blob()),
});
engine.mount(stage);

async function renderDoc(doc: DesignDoc, page: number, scale: number) {
  await engine.load(doc, doc.pages[page]!.id);
  return engine.renderPage(doc.pages[page]!.id, { scale });
}

const blobToDataUrl = (b: Blob) =>
  new Promise<string>((res) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.readAsDataURL(b);
  });

window.__render = async (f, o = {}) => {
  await ensureDocFonts(f.doc);
  const long = o.long ?? 400, maxBytes = o.maxBytes ?? 20000;
  const scale = long / Math.max(f.doc.size.w, f.doc.size.h);
  const big = await renderDoc(f.doc, o.page ?? 0, scale * 2);
  // downsample 2x for smoother edges
  const cv = document.createElement('canvas');
  cv.width = Math.round(f.doc.size.w * scale);
  cv.height = Math.round(f.doc.size.h * scale);
  const ctx = cv.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(big, 0, 0, cv.width, cv.height);
  let q = 0.86, blob: Blob | null = null;
  for (; q > 0.2; q -= 0.06) {
    blob = await new Promise<Blob | null>((r) => cv.toBlob(r, 'image/webp', q));
    if (blob && blob.size <= maxBytes) break;
  }
  return { webp: await blobToDataUrl(blob!), bytes: blob!.size, q: Math.round(q * 100) / 100 };
};

window.__qa = async (f, allow) => {
  await ensureDocFonts(f.doc);
  const scale = 600 / Math.max(f.doc.size.w, f.doc.size.h);
  const renders: { full: ImageData; bg: ImageData; scale: number }[] = [];
  for (let i = 0; i < f.doc.pages.length; i++) {
    const full = await renderDoc(f.doc, i, scale);
    const noText = structuredClone(f.doc);
    for (const o of walk(noText.pages[i]!.objects)) if (o.type === 'text') o.hidden = true;
    const bg = await renderDoc(noText, i, scale);
    renders.push({ full: full.getContext('2d')!.getImageData(0, 0, full.width, full.height), bg: bg.getContext('2d')!.getImageData(0, 0, bg.width, bg.height), scale });
  }
  const iconErrors: string[] = [];
  for (const p of f.doc.pages)
    for (const o of walk(p.objects))
      if (o.type === 'icon') await loadIcon(o.icon).catch(() => iconErrors.push(o.icon));
  // engine-side autoH: after load, engine keeps h = layout height; compare with ours
  await engine.load(f.doc);
  const engineDoc = engine.toDoc();
  const issues = runChecks(f, {
    manifest,
    renders,
    iconErrors,
    engineDoc,
    allow: new Set(allow),
    layout: (o: TextObj) => layoutText(o, measurer),
    wordW: (o: TextObj, w: string) => measurer.width(w, { font: o.font, size: o.size, weight: o.weight, italic: !!o.italic, underline: false, strike: false, letterSp: o.letterSp }),
    conjunct: (font: string) => conjunctOk(font),
  });
  // WP20: animated templates follow the 50 % rule and use known preset/easing/transition ids
  return [...issues, ...motionIssues(f)];
};

/** Canvas conjunct sanity check: ক্ষ must shape narrower than ক + ষ drawn separately, and no dotted circle. */
function conjunctOk(font: string): boolean {
  const c = document.createElement('canvas').getContext('2d')!;
  c.font = `400 100px ${defaultFamilyCss(font)}`;
  const w = (s: string) => c.measureText(s).width;
  const pairs: [string, string, string][] = [['ক্ষ', 'ক', 'ষ'], ['ত্র', 'ত', 'র'], ['শ্রী', 'শ', 'রী'], ['ঙ্গ', 'ঙ', 'গ']];
  return pairs.every(([cl, a, b]) => w(cl) < (w(a) + w(b)) * 0.97);
}

window.__sheet = async (items, o) => {
  const pad = 18, label = 30, head = 56;
  const cols = o.cols;
  const cellW = o.cell;
  const rows: (typeof items)[] = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  const rowH = rows.map((r) => Math.max(...r.map((it) => (cellW * it.h) / it.w)) + label);
  const cv = document.createElement('canvas');
  cv.width = pad + cols * (cellW + pad);
  cv.height = head + rowH.reduce((s, h) => s + h + pad, pad);
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = '#111827';
  ctx.font = '600 24px "inter", sans-serif';
  ctx.fillText(o.title, pad, 36);
  let y = head + pad;
  for (let r = 0; r < rows.length; r++) {
    let x = pad;
    for (const it of rows[r]!) {
      const img = new Image();
      img.src = it.img;
      await img.decode();
      const h = (cellW * it.h) / it.w;
      ctx.drawImage(img, x, y, cellW, h);
      ctx.strokeStyle = it.flag ? '#dc2626' : '#d1d5db';
      ctx.lineWidth = it.flag ? 4 : 1;
      ctx.strokeRect(x + 0.5, y + 0.5, cellW - 1, h - 1);
      ctx.fillStyle = '#374151';
      ctx.font = '400 14px "inter", "noto-sans-bengali", sans-serif';
      ctx.fillText(it.title.slice(0, 44), x, y + h + 19);
      x += cellW + pad;
    }
    y += rowH[r]! + pad;
  }
  return cv.toDataURL('image/png');
};

void hasBangla;
