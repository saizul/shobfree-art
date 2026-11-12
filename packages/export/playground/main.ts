import type { Asset, DesignDoc } from '@art/schema';
import { createEngine } from '@art/engine';
import { loadFont, loadIcon } from '@art/assets-client';
import { createExporter, extensionFor, fileNameFor, ptPerPx, type ExportFormat, type ExportOptions, type ExportWarning } from '../src';
import { DOCS } from './fixtures';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const status = $('status');
const out = $('out');

async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const img = new Image();
  img.src = (a.dataUrl ?? a.url)!;
  await img.decode();
  return img;
}

const engine = createEngine({ loadFont, loadIcon, loadAsset });
engine.mount($('stage'));
const exporter = createExporter({ engine });

let doc: DesignDoc;
async function load(name: string) {
  doc = (DOCS[name] ?? DOCS.sample!)();
  await engine.load(doc, doc.pages[0]!.id);
  doc = engine.toDoc(); // autoH heights settled by the engine
  status.textContent = `${doc.name} — ${doc.pages.length} page(s)`;
}

const warnings: ExportWarning[] = [];
async function run(format: ExportFormat, extra: Partial<ExportOptions> = {}) {
  warnings.length = 0;
  const t0 = performance.now();
  const blob = await exporter.export(doc, {
    format, scale: 1, pages: doc.pages.map((p) => p.id), quality: 0.92, bleed: format === 'pdf-print', cropMarks: format === 'pdf-print',
    onWarning: (w) => warnings.push(w),
    ...extra,
  });
  return { blob, ms: Math.round(performance.now() - t0), warnings: [...warnings] };
}

/* ---------- renderers used for comparison ---------- */

async function svgToCanvas(blob: Blob, w: number, h: number): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.src = url;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d')!.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);
  return c;
}

async function blobToCanvas(blob: Blob): Promise<HTMLCanvasElement> {
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas');
  c.width = bmp.width;
  c.height = bmp.height;
  c.getContext('2d')!.drawImage(bmp, 0, 0);
  return c;
}

let pdfjs: typeof import('pdfjs-dist') | undefined;
async function pdfToCanvases(blob: Blob, pxPerPt: number): Promise<HTMLCanvasElement[]> {
  if (!pdfjs) {
    pdfjs = await import('pdfjs-dist');
    const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
    pdfjs.GlobalWorkerOptions.workerSrc = worker;
  }
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
  const res: HTMLCanvasElement[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const vp = page.getViewport({ scale: pxPerPt });
    const c = document.createElement('canvas');
    c.width = Math.round(vp.width);
    c.height = Math.round(vp.height);
    await page.render({ canvas: c, canvasContext: c.getContext('2d')!, viewport: vp }).promise;
    res.push(c);
  }
  return res;
}

/** Fraction of pixels whose max channel difference exceeds `tol` (composited on white). */
function diff(a: HTMLCanvasElement, b: HTMLCanvasElement, tol = 64): { ratio: number; canvas: HTMLCanvasElement } {
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const flat = (c: HTMLCanvasElement) => {
    const f = document.createElement('canvas');
    f.width = w;
    f.height = h;
    const x = f.getContext('2d', { willReadFrequently: true })!;
    x.fillStyle = '#fff';
    x.fillRect(0, 0, w, h);
    x.drawImage(c, 0, 0);
    return x.getImageData(0, 0, w, h);
  };
  const A = flat(a), B = flat(b);
  const d = document.createElement('canvas');
  d.width = w;
  d.height = h;
  const dx = d.getContext('2d')!;
  const D = dx.createImageData(w, h);
  let bad = 0;
  for (let i = 0; i < A.data.length; i += 4) {
    const m = Math.max(Math.abs(A.data[i]! - B.data[i]!), Math.abs(A.data[i + 1]! - B.data[i + 1]!), Math.abs(A.data[i + 2]! - B.data[i + 2]!));
    const off = m > tol;
    if (off) bad++;
    D.data[i] = off ? 220 : 255;
    D.data[i + 1] = off ? 38 : 255 - m;
    D.data[i + 2] = off ? 38 : 255 - m;
    D.data[i + 3] = 255;
  }
  dx.putImageData(D, 0, 0);
  return { ratio: bad / (w * h), canvas: d };
}

function show(c: HTMLCanvasElement | HTMLImageElement, caption: string) {
  const fig = document.createElement('figure');
  fig.append(c);
  const cap = document.createElement('figcaption');
  cap.textContent = caption;
  fig.append(cap);
  out.append(fig);
}

async function compare() {
  out.textContent = '';
  const w = doc.size.w, h = doc.size.h;
  const png = await run('png');
  const svg = await run('svg');
  const pdf = await run('pdf');
  const cPng = await blobToCanvas(png.blob);
  const cSvg = await svgToCanvas(svg.blob, w, h);
  const [cPdf] = await pdfToCanvases(pdf.blob, 1 / ptPerPx(doc.size));
  const dSvg = diff(cPng, cSvg);
  const dPdf = diff(cPng, cPdf!);
  show(cPng, `PNG (engine.renderPage) ${png.ms} ms, ${(png.blob.size / 1024).toFixed(0)} KB`);
  show(cSvg, `SVG ${svg.ms} ms, ${(svg.blob.size / 1024).toFixed(0)} KB — diff ${(dSvg.ratio * 100).toFixed(2)} %`);
  show(cPdf!, `PDF (pdf.js) ${pdf.ms} ms, ${(pdf.blob.size / 1024).toFixed(0)} KB — diff ${(dPdf.ratio * 100).toFixed(2)} %`);
  show(dSvg.canvas, 'PNG vs SVG (red = differs)');
  show(dPdf.canvas, 'PNG vs PDF (red = differs)');
  const result = { svg: dSvg.ratio, pdf: dPdf.ratio, warnings: { svg: svg.warnings, pdf: pdf.warnings }, sizes: { png: png.blob.size, svg: svg.blob.size, pdf: pdf.blob.size }, ms: { png: png.ms, svg: svg.ms, pdf: pdf.ms } };
  status.textContent = `diff SVG ${(dSvg.ratio * 100).toFixed(2)} % · PDF ${(dPdf.ratio * 100).toFixed(2)} %`;
  return result;
}

async function download(format: ExportFormat) {
  const r = await run(format, { transparent: $<HTMLInputElement>('transparent').checked });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(r.blob);
  a.download = fileNameFor(doc, format, doc.pages.map((p) => p.id)).replace(/\.[^.]+$/, '.' + extensionFor(format, doc.pages.length));
  a.click();
  status.textContent = `${format}: ${(r.blob.size / 1024).toFixed(0)} KB in ${r.ms} ms${r.warnings.length ? ` · ${r.warnings.length} note(s)` : ''}`;
  out.textContent = '';
  if (format === 'svg' && r.blob.type === 'image/svg+xml') show(await svgToCanvas(r.blob, doc.size.w, doc.size.h), 'SVG');
  if (format.startsWith('pdf')) for (const c of await pdfToCanvases(r.blob, Math.min(1.5, 900 / (doc.size.h * ptPerPx(doc.size))))) show(c, format);
}

document.querySelectorAll<HTMLButtonElement>('button[data-f]').forEach((b) => (b.onclick = () => download(b.dataset.f as ExportFormat)));
$('compare').onclick = () => compare();
const sel = $<HTMLSelectElement>('doc');
const params = new URLSearchParams(location.search);
sel.value = params.get('doc') ?? 'sample';
sel.onchange = () => {
  params.set('doc', sel.value);
  location.search = params.toString();
};

// test hooks
(window as any).wp6 = { run, compare, pdfToCanvases, svgToCanvas, blobToCanvas, diff, show, load, get doc() { return doc; } };
load(sel.value).then(() => (document.body.dataset.ready = '1'));
