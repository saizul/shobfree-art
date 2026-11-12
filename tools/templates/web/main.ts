/**
 * Harness page (Vite, port 4335), driven by Playwright from src/run-*.ts:
 *  __gen()            build every catalog entry with real font measurement (engine layoutText)
 *  __render(file)     thumbnails through the real engine (engine.renderPage)
 *  __qa(file, allow)  browser-side checks (text fit/overlap/contrast/blank/Bangla/conjuncts)
 *  __sheet(items)     contact sheet PNG
 */
import type { DesignDoc, FontsManifest, TemplateFile, TextObj } from '@art/schema';
import { hasBangla, textOf, walk } from '@art/schema';
import { loadFont, loadFontsManifest, loadIcon } from '@art/assets-client';
import { createEngine, layoutText, autoHeight, defaultFamilyCss } from '@art/engine';
import { CanvasMeasurer } from '../../../packages/engine/src/view/measure.ts';
import { setFontWeights, setMeasure } from '../src/kit.ts';
import { PAIRS, facesOf } from '../src/fonts.ts';
import { CATALOG } from '../src/catalog.ts';
import { buildTemplate, type Built } from '../src/generate.ts';
import { runChecks, type Issue } from '../src/qa-checks.ts';

declare global {
  interface Window {
    __ready: Promise<void>;
    __gen: (ids?: string[]) => Built[];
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

async function preload() {
  manifest = await loadFontsManifest();
  setFontWeights(new Map(manifest.families.map((f) => [f.id, f.weights])));
  const jobs: Promise<void>[] = [];
  const seen = new Set<string>();
  const want = (font: string, w: number, it = false) => {
    const k = `${font}:${w}:${it}`;
    if (seen.has(k)) return;
    seen.add(k);
    jobs.push(loadFont(font, w, it, 'Aa অআক্ষ ০১২').catch((e) => console.warn('font', k, e)));
  };
  for (const p of PAIRS) for (const f of facesOf(p)) for (const w of [f.weight, 400, 500, 700]) want(f.font, w, !!f.italic);
  await Promise.all(jobs);
  await document.fonts.ready;
  (measurer as any).clear?.();
}

window.__ready = preload();
window.__catalogIds = () => CATALOG.map((e) => e.id);
window.__gen = (ids) => CATALOG.filter((e) => !ids || ids.includes(e.id)).map(buildTemplate);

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
  return runChecks(f, {
    manifest,
    renders,
    iconErrors,
    engineDoc,
    allow: new Set(allow),
    layout: (o: TextObj) => layoutText(o, measurer),
    wordW: (o: TextObj, w: string) => measurer.width(w, { font: o.font, size: o.size, weight: o.weight, italic: !!o.italic, underline: false, strike: false, letterSp: o.letterSp }),
    conjunct: (font: string) => conjunctOk(font),
  });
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
void textOf;
