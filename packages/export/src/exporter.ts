import type { DesignDoc, Engine, Page } from '@art/schema';
import type { ExportDeps, ExportFormat, ExportOptions, ExportWarning, Exporter } from './types';
import { MIME, docDpi, fileNameFor, isZip, printBoxes, ptPerPx, safeScale } from './units';
import { TextEngine, defaultFamilyCss } from './text';
import { defaultResolver } from './fonts';
import { buildScene, type BuildCtx, type Scene } from './scene';
import { imageStore, pdfImageBytes, canvasBlob } from './images';
import { extendEdgeObjects } from './bleed';

export const FORMATS: ExportFormat[] = ['png', 'jpg', 'webp', 'svg', 'pdf', 'pdf-print'];
const RASTER = new Set<ExportFormat>(['png', 'jpg', 'webp']);

export interface PageFile {
  name: string;
  blob: Blob;
  pageId: string;
}

function selectPages(doc: DesignDoc, ids: string[] | undefined): Page[] {
  if (!ids?.length) return doc.pages;
  const out: Page[] = [];
  for (const id of ids) {
    const p = doc.pages.find((x) => x.id === id);
    if (p) out.push(p);
  }
  if (!out.length) throw new Error('No matching pages to export');
  return out;
}

function abortErr() {
  return Object.assign(new Error('Export cancelled'), { name: 'AbortError' });
}

/** Shared per-export state: yields, progress, warnings. */
function runtime(opts: ExportOptions) {
  let n = 0;
  const warnings: ExportWarning[] = [];
  const warn = (w: ExportWarning) => {
    warnings.push(w);
    opts.onWarning?.(w);
  };
  const tick = async () => {
    if (opts.signal?.aborted) throw abortErr();
    if (++n % 25 === 0) await new Promise((r) => setTimeout(r, 0));
  };
  return { warn, tick, warnings };
}

async function defaultDeps(deps: ExportDeps): Promise<Required<Pick<ExportDeps, 'fetchFont' | 'loadIcon' | 'fonts' | 'familyCss'>> & ExportDeps> {
  const ac = () => import('@art/assets-client');
  // Same pixels as the canvas: use the engine's own filter pipeline in the browser (Node keeps the approximation).
  const filterImage = deps.filterImage ??
    (typeof document !== 'undefined' ? (await import('@art/engine/filters')).applyImageFilters : undefined);
  return {
    ...deps,
    filterImage,
    fonts: deps.fonts ?? defaultResolver(),
    fetchFont: deps.fetchFont ?? (async (url) => {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return r.arrayBuffer();
    }),
    loadIcon: deps.loadIcon ?? (async (ref) => (await ac()).loadIcon(ref)),
    familyCss: deps.familyCss ?? defaultFamilyCss,
    loadFont: deps.loadFont ?? (typeof document !== 'undefined' ? async (id, w, it, s) => (await ac()).loadFont(id, w, it, s) : undefined),
  };
}

async function makeCtx(doc: DesignDoc, opts: ExportOptions, deps: ExportDeps, rt: ReturnType<typeof runtime>): Promise<BuildCtx> {
  const d = await defaultDeps(deps);
  const text = new TextEngine(d.fonts, d.fetchFont, d.loadFont, d.familyCss);
  return {
    doc,
    text,
    textAs: opts.textAs ?? 'outline',
    icon: (ref) => d.loadIcon(ref),
    image: imageStore(d, rt.warn),
    warn: rt.warn,
    tick: rt.tick,
  };
}

/** Build the vector scene of one page (exposed for tests/tools). */
export async function pageScene(doc: DesignDoc, pageId: string, opts: Partial<ExportOptions> = {}, deps: ExportDeps = {}): Promise<Scene> {
  const o = { format: 'svg', scale: 1, pages: [pageId], ...opts } as ExportOptions;
  const rt = runtime(o);
  const cx = await makeCtx(doc, o, deps, rt);
  const page = selectPages(doc, [pageId])[0]!;
  const b = o.format === 'pdf-print' ? printBoxes(doc, o).bleed : 0;
  return buildScene(page, cx, b, !!o.transparent);
}

async function rasterPage(doc: DesignDoc, page: Page, opts: ExportOptions, deps: ExportDeps, rt: ReturnType<typeof runtime>): Promise<Blob> {
  if (!deps.renderPage) throw Object.assign(new Error('raster export needs engine.renderPage'), { code: 'unsupported' });
  const s = safeScale(doc.size.w, doc.size.h, opts.scale);
  if (s < (opts.scale || 1)) rt.warn({ code: 'scale-reduced', message: `scale reduced from ${opts.scale} to ${s} (browser canvas limit)`, pageId: page.id });
  const transparent = !!opts.transparent && opts.format !== 'jpg';
  const c = await deps.renderPage(page.id, { scale: s, transparent });
  const mime = MIME[opts.format]!;
  if (opts.format === 'jpg') {
    const f = document.createElement('canvas');
    f.width = c.width;
    f.height = c.height;
    const x = f.getContext('2d')!;
    x.fillStyle = '#fff';
    x.fillRect(0, 0, f.width, f.height);
    x.drawImage(c, 0, 0);
    return canvasBlob(f, mime, opts.quality ?? 0.92);
  }
  return canvasBlob(c, mime, opts.quality ?? 0.92);
}

async function rasterizeForPdf(sc: Scene) {
  const { rasterizeNodes } = await import('./canvas');
  return async (nodes: Scene['nodes']) => {
    const r = await rasterizeNodes(nodes, sc, 3000, 1, 2);
    return r ? { ...r, bytes: new Uint8Array(await r.blob.arrayBuffer()) } : null;
  };
}

/** Export each selected page as its own file (raster/svg); PDF formats return one file. */
export async function exportPages(doc: DesignDoc, opts: ExportOptions, deps: ExportDeps = {}): Promise<PageFile[]> {
  const pages = selectPages(doc, opts.pages);
  const rt = runtime(opts);
  const ids = pages.map((p) => p.id);
  const prog = (i: number, stage: string) => opts.onProgress?.(Math.min(1, i / pages.length), stage);
  const files: PageFile[] = [];

  if (RASTER.has(opts.format)) {
    for (let i = 0; i < pages.length; i++) {
      prog(i, `page ${i + 1}/${pages.length}`);
      const blob = await rasterPage(doc, pages[i]!, opts, deps, rt);
      files.push({ name: fileNameFor(doc, opts.format, ids, pages.length > 1 ? doc.pages.indexOf(pages[i]!) : undefined), blob, pageId: pages[i]!.id });
      await rt.tick();
    }
    prog(pages.length, 'done');
    return files;
  }

  const cx = await makeCtx(doc, opts, deps, rt);

  if (opts.format === 'svg') {
    const { sceneToSvg } = await import('./svg');
    for (let i = 0; i < pages.length; i++) {
      prog(i, `page ${i + 1}/${pages.length}`);
      const sc = await buildScene(pages[i]!, cx, 0, !!opts.transparent);
      const svg = await sceneToSvg(sc, { tick: rt.tick, onRaster: (w) => rt.warn({ code: 'raster-fallback', message: `${w} rasterised in SVG`, pageId: pages[i]!.id }) });
      files.push({ name: fileNameFor(doc, 'svg', ids, pages.length > 1 ? doc.pages.indexOf(pages[i]!) : undefined), blob: new Blob([svg], { type: MIME.svg }), pageId: pages[i]!.id });
    }
    prog(pages.length, 'done');
    return files;
  }

  // PDF
  const { PdfWriter } = await import('./pdf');
  const w = await PdfWriter.create(doc.name);
  const boxes = printBoxes(doc, opts);
  const dpi = docDpi(doc.size);
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i]!;
    prog(i, `page ${i + 1}/${pages.length}`);
    const src = boxes.bleed ? extendEdgeObjects(page, doc.size.w, doc.size.h, boxes.bleed, (id) => doc.assets[id]) : page;
    const sc = await buildScene(src, cx, boxes.bleed, false);
    const common = {
      boxes,
      ptPerPx: ptPerPx(doc.size),
      dpi,
      cropMarks: opts.format === 'pdf-print' && !!opts.cropMarks,
      imageBytes: pdfImageBytes,
      tick: rt.tick,
    };
    try {
      await w.addScene(sc, {
        ...common,
        ...(typeof document !== 'undefined' ? { rasterize: await rasterizeForPdf(sc) } : {}),
        onRaster: (what) => rt.warn({ code: 'raster-fallback', message: `${what} drawn as an image`, pageId: page.id }),
      });
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e;
      // whole-page raster fallback
      if (!deps.renderPage) throw e;
      rt.warn({ code: 'page-raster', message: `page ${i + 1} exported as an image: ${(e as Error).message}`, pageId: page.id });
      w.doc.removePage(w.doc.getPageCount() - 1 < 0 ? 0 : w.doc.getPageCount() - 1);
      const s = safeScale(doc.size.w + boxes.bleed * 2, doc.size.h + boxes.bleed * 2, Math.max(1, 300 / dpi));
      const c = await deps.renderPage(page.id, { scale: s, bleed: boxes.bleed });
      const blob = await canvasBlob(c, 'image/jpeg', 0.95);
      const img = { key: `page-${page.id}`, mime: 'image/jpeg', pw: c.width, ph: c.height, blob: async () => blob };
      await w.addScene(
        { ...sc, nodes: [{ k: 'image', m: [1, 0, 0, 1, -boxes.bleed, -boxes.bleed], img, w: doc.size.w + boxes.bleed * 2, h: doc.size.h + boxes.bleed * 2 }] },
        { ...common },
      );
    }
  }
  prog(pages.length, 'saving');
  const bytes = await w.save();
  prog(pages.length, 'done');
  return [{ name: fileNameFor(doc, opts.format, ids), blob: new Blob([bytes as BlobPart], { type: MIME.pdf }), pageId: ids[0]! }];
}

/** Zip several files (fflate, lazy). */
export async function zipFiles(files: { name: string; blob: Blob }[]): Promise<Blob> {
  const { zipSync } = await import('fflate');
  const entries: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  const used = new Set<string>();
  for (const f of files) {
    let name = f.name;
    for (let k = 2; used.has(name); k++) name = f.name.replace(/(\.[^.]+)$/, `-${k}$1`);
    used.add(name);
    const compressed = /\.(png|jpe?g|webp)$/i.test(name);
    entries[name] = [new Uint8Array(await f.blob.arrayBuffer()), { level: compressed ? 0 : 6 }];
  }
  const out = zipSync(entries);
  return new Blob([out as BlobPart], { type: MIME.zip });
}

/** One Blob: the file, or application/zip when several raster/SVG pages are exported. */
export async function exportDoc(doc: DesignDoc, opts: ExportOptions, deps: ExportDeps = {}): Promise<Blob> {
  const files = await exportPages(doc, opts, deps);
  if (isZip(opts.format, files.length)) return zipFiles(files);
  return files[0]!.blob;
}

/** The object the UI download dialog uses (see ui/src/lib/exporter.ts). */
export function createExporter(o: { engine?: Pick<Engine, 'renderPage'>; deps?: ExportDeps } = {}): Exporter & {
  exportPages: (doc: DesignDoc, opts: ExportOptions) => Promise<PageFile[]>;
} {
  const deps: ExportDeps = { ...o.deps, ...(o.engine && !o.deps?.renderPage ? { renderPage: o.engine.renderPage.bind(o.engine) } : {}) };
  return {
    supports: deps.renderPage ? FORMATS : FORMATS.filter((f) => !RASTER.has(f)),
    export: (doc, opts) => exportDoc(doc, opts, deps),
    exportPages: (doc, opts) => exportPages(doc, opts, deps),
  };
}
