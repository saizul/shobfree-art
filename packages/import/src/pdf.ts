/**
 * PDF → DesignDoc with pdf.js (Apache-2.0, bundled + lazy; its worker is our own static file — no CDN).
 *
 * editable: vector paths → ShapeObj path (fill / stroke / dash / alpha / axial+radial shadings → gradients),
 *           images → ImageObj (rect clips become crops), text runs → TextObj grouped into lines and blocks
 *           (size, weight/italic from the font, colour from the content stream, alignment guessed).
 * exact:    each page is rendered at 2× WITHOUT its text as a locked background picture, and the same
 *           editable text boxes are placed on top.
 * Pages: up to 50, with progress and cancel. Password-protected files raise ImportError('password').
 */
import type { Fill, Obj, Page, Stroke, TextObj, TextRun } from '@art/schema';
import { Assets, fileBase, imageObj, makeDoc, mergeRuns, newPageObj, pathShape, rectShape, textObj, throwIfAborted } from './build';
import { parseColor, toHex } from './color';
import { evenOddToNonZero } from './fillrule';
import { FontMapper, styleFromName } from './fonts';
import { I, apply, decompose, mul, rectSegs, scaleOf, segsBounds, transformSegs, type Box, type Mat, type Seg } from './geom';
import { liftBackground, normaliseStops } from './post';
import { ImportError, MAX_PAGES, type ImportOptions, type ImportResult } from './types';

/** px per PDF point (PDF 72 dpi → design 96 dpi). */
const K = 96 / 72;

/** Encoded image for the asset store. */
export interface EncodedImage { blob: Blob; mime: string; w: number; h: number }
type PdfImage = { width: number; height: number; kind?: number; data?: Uint8ClampedArray | Uint8Array; bitmap?: ImageBitmap };

export interface PdfDeps {
  /** pdf.js module (`pdfjs-dist`), already configured with its worker. */
  pdfjs: any;
  /** Turns decoded image data into a PNG/JPEG blob (browser: OffscreenCanvas / canvas). */
  encodeImage?: (img: PdfImage, maxSide: number) => Promise<EncodedImage | null>;
  /** Renders a page (without text) to an image blob for the "exact" mode. */
  renderPage?: (page: any, scale: number, skip: (fn: number) => boolean) => Promise<EncodedImage | null>;
}

let pdfWorker: Worker | null = null;

/** Browser entry: loads pdf.js + its worker lazily. */
export async function importPdf(buf: ArrayBuffer, o: ImportOptions & { name?: string }): Promise<ImportResult> {
  const pdfjs = await import('pdfjs-dist/build/pdf.min.mjs');
  // one module worker for all imports (a .js chunk of our own site, so any server sends the right MIME type)
  pdfWorker ??= new Worker(new URL('./pdf.worker.ts', import.meta.url), { type: 'module', name: 'sfa-pdf' });
  pdfjs.GlobalWorkerOptions.workerPort = pdfWorker;
  return importPdfWith({ pdfjs, encodeImage: browserEncode, renderPage: browserRender }, buf, o);
}

export async function importPdfWith(deps: PdfDeps, buf: ArrayBuffer, o: ImportOptions & { name?: string }): Promise<ImportResult> {
  const { pdfjs } = deps;
  const mode = o.mode ?? 'editable';
  const task = pdfjs.getDocument({
    data: new Uint8Array(buf),
    password: o.password,
    fontExtraProperties: true,
    isEvalSupported: false,
    enableXfa: false,
    disableAutoFetch: true,
    verbosity: 0,
  });
  const abort = () => void task.destroy();
  o.signal?.addEventListener('abort', abort);
  let pdf: any;
  try {
    pdf = await task.promise;
  } catch (e: any) {
    o.signal?.removeEventListener('abort', abort);
    if (o.signal?.aborted) throw new ImportError('cancelled');
    if (e?.name === 'PasswordException') throw new ImportError(e.code === 2 ? 'bad-password' : 'password');
    throw new ImportError('corrupt', e?.message);
  }
  try {
    const total = pdf.numPages as number;
    if (!total) throw new ImportError('empty');
    const max = Math.min(total, o.maxPages ?? MAX_PAGES);
    const fonts = new FontMapper(o.fonts ?? []);
    const assets = new Assets();
    const notes = new Set<string>();
    if (total > max) notes.add(`This PDF has ${total} pages; the first ${max} were imported.`);
    const pages: Page[] = [];
    let size: { w: number; h: number } | null = null;
    for (let i = 1; i <= max; i++) {
      throwIfAborted(o.signal);
      o.onProgress?.({ done: i - 1, total: max, label: `Page ${i} of ${max}` });
      const page = await pdf.getPage(i);
      const vp = page.getViewport({ scale: K });
      if (!size) size = { w: vp.width, h: vp.height };
      // other page sizes are scaled to fit the first page (one size per design)
      const fit = Math.min(size.w / vp.width, size.h / vp.height);
      const base: Mat = mul([fit, 0, 0, fit, (size.w - vp.width * fit) / 2, (size.h - vp.height * fit) / 2], vp.transform as Mat);
      if (Math.abs(fit - 1) > 0.01) notes.add('Pages with a different size were scaled to fit the first page.');
      const conv = new PageConverter(deps, page, base, fonts, assets, notes, o.signal, size);
      const ops = await page.getOperatorList();
      throwIfAborted(o.signal);
      const tc = await page.getTextContent({ includeMarkedContent: false });
      throwIfAborted(o.signal);
      await conv.walk(ops, mode === 'editable');
      const texts = conv.texts(tc);
      let objects: Obj[];
      let bg: Fill = { t: 'solid', c: '#ffffff' };
      if (mode === 'exact') {
        const pic = deps.renderPage ? await deps.renderPage(page, 2 * fit * K, (fn) => TEXT_OPS.has(fn) && conv.hidesText()) : null;
        objects = [];
        if (pic) {
          const a = assets.addBlob(pic.blob, pic.mime, pic.w, pic.h, `Page ${i}`);
          objects.push({ ...imageObj(a, { x: (size.w - vp.width * fit) / 2, y: (size.h - vp.height * fit) / 2, w: vp.width * fit, h: vp.height * fit }), locked: true, name: 'Page picture' });
        }
        objects.push(...texts);
      } else {
        const shapes = conv.objects();
        const lifted = liftBackground(shapes, size.w, size.h);
        if (lifted.bg) bg = lifted.bg;
        objects = [...lifted.objects, ...texts];
      }
      if (conv.invisibleText) notes.add('Hidden text (such as OCR text on scanned pages) was left out.');
      pages.push(newPageObj(objects, bg, `Page ${i}`));
      page.cleanup?.();
    }
    o.onProgress?.({ done: max, total: max, label: 'Finishing…' });
    const doc = makeDoc(o.name ? fileBase(o.name) : 'Imported PDF', size!.w, size!.h, pages, assets.assets);
    return { doc, blobs: assets.blobs, fonts: fonts.report(), notes: [...notes], kind: 'pdf', sourcePages: total };
  } finally {
    o.signal?.removeEventListener('abort', abort);
    void pdf.destroy?.();
  }
}

/* ---------------- operator list walker ---------------- */

// pdf.js OPS numbers are stable across v4–v6; read from the module at runtime to be safe.
let OPS: Record<string, number> = {};
const TEXT_OPS = new Set<number>();
const DRAW = { moveTo: 0, lineTo: 1, curveTo: 2, quadraticCurveTo: 3, closePath: 4 };

interface GState {
  ctm: Mat;
  fill: string;
  stroke: string;
  fillAlpha: number;
  strokeAlpha: number;
  lw: number;
  dash: number[];
  cap: Stroke['cap'];
  join: Stroke['join'];
  fillPattern: any;
  strokePattern: any;
  clip: Box | null;
  clipRect: boolean;
  textMode: number;
  blend?: Obj['blend'];
}

interface CharMark { ch: string; color: string; hidden: boolean }

const BLENDS: Record<string, Obj['blend']> = {
  Multiply: 'multiply', Screen: 'screen', Overlay: 'overlay', Darken: 'darken', Lighten: 'lighten', ColorDodge: 'color-dodge',
  ColorBurn: 'color-burn', HardLight: 'hard-light', SoftLight: 'soft-light', Difference: 'difference', Exclusion: 'exclusion',
  Hue: 'hue', Saturation: 'saturation', Color: 'color', Luminosity: 'luminosity',
};

class PageConverter {
  out: Obj[] = [];
  chars: CharMark[] = [];
  invisibleText = false;
  private imgCache = new Map<string, ReturnType<Assets['add']>>();
  private visibleTextOps = 0;
  constructor(
    private deps: PdfDeps,
    private page: any,
    private base: Mat,
    private fonts: FontMapper,
    private assets: Assets,
    private notes: Set<string>,
    private signal?: AbortSignal,
    private size = { w: 1000, h: 1000 },
  ) {
    if (!OPS.fill) {
      OPS = deps.pdfjs.OPS;
      for (const k of ['showText', 'showSpacedText', 'nextLineShowText', 'nextLineSetSpacingShowText']) TEXT_OPS.add(OPS[k]!);
    }
  }

  /** In exact mode the background keeps text that is drawn as outlines/type3 anyway; real text is skipped. */
  hidesText() {
    return true;
  }

  async walk(ol: { fnArray: number[]; argsArray: any[] }, build: boolean) {
    const st: GState = {
      ctm: I, fill: '#000000', stroke: '#000000', fillAlpha: 1, strokeAlpha: 1, lw: 1, dash: [], cap: undefined, join: undefined,
      fillPattern: null, strokePattern: null, clip: null, clipRect: true, textMode: 0,
    };
    const stack: GState[] = [];
    let cur = { ...st };
    let pendingClip = false;
    const n = ol.fnArray.length;
    for (let i = 0; i < n; i++) {
      if ((i & 1023) === 0) throwIfAborted(this.signal);
      const fn = ol.fnArray[i]!;
      const a = ol.argsArray[i];
      switch (fn) {
        case OPS.save:
        case OPS.beginGroup:
          stack.push({ ...cur });
          break;
        case OPS.restore:
        case OPS.endGroup:
          if (stack.length) cur = stack.pop()!;
          break;
        case OPS.paintFormXObjectBegin:
          stack.push({ ...cur });
          if (a?.[0]) cur.ctm = mul(cur.ctm, a[0] as Mat);
          break;
        case OPS.paintFormXObjectEnd:
          if (stack.length) cur = stack.pop()!;
          break;
        case OPS.transform:
          cur.ctm = mul(cur.ctm, a as Mat);
          break;
        case OPS.setFillRGBColor:
          cur.fill = String(a[0]);
          cur.fillPattern = null;
          break;
        case OPS.setStrokeRGBColor:
          cur.stroke = String(a[0]);
          cur.strokePattern = null;
          break;
        case OPS.setFillTransparent:
          cur.fill = 'transparent';
          break;
        case OPS.setStrokeTransparent:
          cur.stroke = 'transparent';
          break;
        case OPS.setFillColorN:
          cur.fillPattern = a;
          break;
        case OPS.setStrokeColorN:
          cur.strokePattern = a;
          break;
        case OPS.setLineWidth:
          cur.lw = a[0];
          break;
        case OPS.setLineCap:
          cur.cap = (['butt', 'round', 'square'] as const)[a[0]] ?? undefined;
          break;
        case OPS.setLineJoin:
          cur.join = (['miter', 'round', 'bevel'] as const)[a[0]] ?? undefined;
          break;
        case OPS.setDash:
          cur.dash = Array.isArray(a[0]) ? a[0] : [];
          break;
        case OPS.setGState:
          for (const [k, v] of a[0] as [string, any][]) {
            if (k === 'LW') cur.lw = v;
            else if (k === 'CA') cur.strokeAlpha = v;
            else if (k === 'ca') cur.fillAlpha = v;
            else if (k === 'D') cur.dash = Array.isArray(v?.[0]) ? v[0] : [];
            else if (k === 'LC') cur.cap = (['butt', 'round', 'square'] as const)[v] ?? undefined;
            else if (k === 'LJ') cur.join = (['miter', 'round', 'bevel'] as const)[v] ?? undefined;
            else if (k === 'BM') cur.blend = BLENDS[String(v).replace(/^\//, '')] ?? undefined;
            else if (k === 'SMask' && v) this.notes.add('Soft masks (fading transparency) were simplified.');
          }
          break;
        case OPS.setTextRenderingMode:
          cur.textMode = a[0] ?? 0;
          break;
        case OPS.clip:
        case OPS.eoClip:
          pendingClip = true;
          break;
        case OPS.constructPath: {
          const [op, data] = a as [number, (Float32Array | number[])[] | Float32Array, unknown];
          const raw = (Array.isArray(data) ? data[0] : data) as Float32Array | number[] | undefined;
          const segs = raw ? toSegs(raw, mul(this.base, cur.ctm)) : [];
          if (pendingClip) {
            pendingClip = false;
            const bb = segsBounds(segs);
            if (bb) {
              cur.clip = cur.clip ? intersect(cur.clip, bb) : bb;
              cur.clipRect = cur.clipRect && isRect(segs);
            }
          }
          if (build && op !== OPS.endPath) this.path(op, segs, cur);
          break;
        }
        case OPS.shadingFill:
          if (build) await this.shading(a[0], cur);
          break;
        case OPS.paintImageXObject:
        case OPS.paintInlineImageXObject:
          if (build) await this.image(fn === OPS.paintInlineImageXObject ? a[0] : a[0], cur, fn === OPS.paintInlineImageXObject);
          break;
        case OPS.paintImageMaskXObject:
        case OPS.paintImageMaskXObjectGroup:
        case OPS.paintImageXObjectRepeat:
        case OPS.paintImageMaskXObjectRepeat:
          if (build) this.notes.add('Some stencil or repeated images were left out.');
          break;
        case OPS.paintSolidColorImageMask:
          if (build) {
            const segs = transformSegs(rectSegs(0, 0, 1, 1), mul(this.base, cur.ctm));
            const s = pathShape(segs, { t: 'solid', c: toHex(parseColor(cur.fill) ?? { r: 0, g: 0, b: 0, a: 1 }, cur.fillAlpha) });
            if (s) this.out.push(s);
          }
          break;
        default:
          if (TEXT_OPS.has(fn)) {
            const glyphs = (fn === OPS.nextLineSetSpacingShowText ? a[2] : a[0]) as any[];
            const hidden = cur.textMode === 3 || cur.textMode === 7;
            if (hidden) this.invisibleText = true;
            else this.visibleTextOps++;
            const c = parseColor(cur.fill);
            const color = c ? toHex(c, cur.fillAlpha) : '#000000';
            for (const g of glyphs ?? []) if (g && typeof g === 'object' && typeof g.unicode === 'string') for (const ch of g.unicode) if (ch.trim()) this.chars.push({ ch, color, hidden });
          }
      }
    }
  }

  private fillOf(st: GState, bb: Box): Fill {
    if (st.fillPattern) {
      const f = this.patternFill(st.fillPattern, bb);
      if (f) return f;
    }
    if (st.fill === 'transparent') return { t: 'none' };
    const c = parseColor(st.fill);
    return c ? { t: 'solid', c: toHex(c, st.fillAlpha) } : { t: 'none' };
  }

  private path(op: number, segs: Seg[], st: GState) {
    const doFill = op === OPS.fill || op === OPS.eoFill || op === OPS.fillStroke || op === OPS.eoFillStroke || op === OPS.closeFillStroke || op === OPS.closeEOFillStroke;
    const doStroke = op === OPS.stroke || op === OPS.closeStroke || op === OPS.fillStroke || op === OPS.eoFillStroke || op === OPS.closeFillStroke || op === OPS.closeEOFillStroke;
    const eo = op === OPS.eoFill || op === OPS.eoFillStroke || op === OPS.closeEOFillStroke;
    if (!segs.length) return;
    if ((op === OPS.closeStroke || op === OPS.closeFillStroke || op === OPS.closeEOFillStroke) && segs[segs.length - 1]!.c !== 'Z') segs = [...segs, { c: 'Z' }];
    let bb = segsBounds(segs);
    if (!bb) return;
    // outside the clip: invisible
    if (st.clip && !overlaps(st.clip, bb)) return;
    // rectangles clipped by a rectangle: cut them to the visible part
    if (st.clip && st.clipRect && isRect(segs) && !inside(bb, st.clip)) {
      const r = intersect(bb, st.clip);
      if (r.w <= 0 || r.h <= 0) return;
      segs = rectSegs(r.x, r.y, r.w, r.h);
      bb = r;
    }
    const fill: Fill = doFill ? this.fillOf(st, bb) : { t: 'none' };
    let stroke: Stroke | undefined;
    if (doStroke && st.stroke !== 'transparent') {
      const c = parseColor(st.stroke);
      const k = scaleOf(mul(this.base, st.ctm));
      if (c) {
        stroke = { c: toHex(c, st.strokeAlpha), w: r3(Math.max(0.75, st.lw * k)) };
        if (st.dash.length && st.dash.some((d) => d > 0)) stroke.dash = st.dash.map((d) => r3(d * k));
        if (st.cap) stroke.cap = st.cap;
        if (st.join) stroke.join = st.join;
      }
    }
    if (fill.t === 'none' && !stroke) return;
    if (eo && fill.t !== 'none') segs = evenOddToNonZero(segs);
    // axis-aligned rectangles stay native rectangles (easier to edit)
    const s = isRect(segs) && fill.t !== 'none' ? rectShape(bb, fill, stroke) : pathShape(segs, fill, stroke);
    if (!s) return;
    if (st.blend) s.blend = st.blend;
    this.out.push(s);
  }

  /** Shading pattern / `sh` → gradient fill. */
  private patternFill(args: any[], bb: Box): Fill | null {
    if (args[0] !== 'Shading') {
      this.notes.add('Pattern fills were replaced with a plain colour.');
      return { t: 'solid', c: '#cccccc' };
    }
    const ir = this.obj(args[1]);
    const m = mul(this.base, (args[2] as Mat) ?? I);
    return ir ? gradientFromIR(ir, m, bb) : null;
  }

  private async shading(id: string, st: GState) {
    const ir = this.obj(id);
    if (!ir) return;
    // `sh` paints the whole clip area
    const area = st.clip ? intersect(st.clip, { x: 0, y: 0, w: this.size.w, h: this.size.h }) : { x: 0, y: 0, w: this.size.w, h: this.size.h };
    if (area.w <= 0 || area.h <= 0) return;
    const f = gradientFromIR(ir, mul(this.base, st.ctm), area);
    if (!f) return;
    this.out.push(rectShape(area, f));
  }

  private obj(id: string): any {
    try {
      const store = typeof id === 'string' && id.startsWith('g_') ? this.page.commonObjs : this.page.objs;
      return store.has(id) ? store.get(id) : null;
    } catch {
      return null;
    }
  }

  private async getImage(id: string): Promise<PdfImage | null> {
    const store = id.startsWith('g_') ? this.page.commonObjs : this.page.objs;
    try {
      if (store.has(id)) return store.get(id);
      return await new Promise<PdfImage | null>((res) => {
        const t = setTimeout(() => res(null), 8000);
        store.get(id, (v: PdfImage) => { clearTimeout(t); res(v); });
      });
    } catch {
      return null;
    }
  }

  private async image(ref: string | PdfImage, st: GState, inline: boolean) {
    // unit square (y up) → device; flip so image row 0 is at the top
    const m = mul(mul(this.base, st.ctm), [1, 0, 0, -1, 0, 1]);
    const corners = transformSegs(rectSegs(0, 0, 1, 1), m);
    const bb = segsBounds(corners)!;
    if (st.clip && !overlaps(st.clip, bb)) return;
    const key = inline ? '' : String(ref);
    let a = key ? this.imgCache.get(key) : undefined;
    let dims: { w: number; h: number } | null = null;
    if (!a) {
      const img = inline ? (ref as PdfImage) : await this.getImage(ref as string);
      if (!img || !this.deps.encodeImage) {
        this.notes.add('Some images could not be read and were left out.');
        return;
      }
      const enc = await this.deps.encodeImage(img, 4096);
      if (!enc) return;
      a = this.assets.addBlob(enc.blob, enc.mime, enc.w, enc.h);
      if (key) this.imgCache.set(key, a);
    }
    if (!a) return;
    dims = { w: a.w, h: a.h };
    const dec = decompose(m);
    const [cx, cy] = apply(m, 0.5, 0.5);
    if (dec) {
      const w = dec.sx, h = dec.sy;
      let box = { x: cx - w / 2, y: cy - h / 2, w, h };
      let crop: { x: number; y: number; w: number; h: number } | undefined;
      // unrotated image cut by a rectangular clip → crop
      if (st.clip && st.clipRect && Math.abs(normRot(dec.rot)) < 0.01 && !dec.flip && !inside(box, st.clip)) {
        const r = intersect(box, st.clip);
        if (r.w <= 0.5 || r.h <= 0.5) return;
        const sx = dims.w / box.w, sy = dims.h / box.h;
        crop = { x: r3((r.x - box.x) * sx), y: r3((r.y - box.y) * sy), w: r3(r.w * sx), h: r3(r.h * sy) };
        box = r;
      }
      const o = imageObj(a, box, normRot(dec.rot), crop);
      if (dec.flip) o.flipY = true;
      if (st.fillAlpha < 1) o.opacity = r3(st.fillAlpha);
      if (st.blend) o.blend = st.blend;
      this.out.push(o);
    } else {
      this.out.push(imageObj(a, bb));
    }
  }

  objects(): Obj[] {
    let objs = this.out;
    // very busy pages (charts, maps): merge runs of paths with the same style to keep the editor fast
    if (objs.length > 600) {
      const merged: Obj[] = [];
      for (const o of objs) {
        const last = merged[merged.length - 1];
        if (last && last.type === 'shape' && o.type === 'shape' && last.shape === 'path' && o.shape === 'path' && JSON.stringify([last.fill, last.stroke, last.opacity, last.blend]) === JSON.stringify([o.fill, o.stroke, o.opacity, o.blend])) {
          const x0 = Math.min(last.x, o.x), y0 = Math.min(last.y, o.y);
          const x1 = Math.max(last.x + last.w, o.x + o.w), y1 = Math.max(last.y + last.h, o.y + o.h);
          merged[merged.length - 1] = { ...last, x: x0, y: y0, w: x1 - x0, h: y1 - y0, d: shiftD(last.d!, last.x - x0, last.y - y0) + shiftD(o.d!, o.x - x0, o.y - y0) };
        } else merged.push(o);
      }
      objs = merged;
      this.notes.add('A very detailed page was simplified: shapes with the same colour were combined.');
    }
    return objs;
  }

  /* ---------- text ---------- */

  texts(tc: { items: any[]; styles: Record<string, { fontFamily: string; ascent?: number; descent?: number; vertical?: boolean }> }): TextObj[] {
    interface Item { text: string; x: number; y: number; w: number; size: number; rot: number; font: string; weight: number; italic: boolean; color: string; family: string }
    const items: Item[] = [];
    let p = 0;
    const chars = this.chars;
    for (const it of tc.items) {
      const str: string = it.str ?? '';
      if (!str.trim()) continue;
      // colour from the content stream: find this item's first visible character
      const first = [...str].find((c) => c.trim()) ?? '';
      let color = '#000000';
      let hidden = false;
      let k = -1;
      for (let j = p; j < Math.min(chars.length, p + 400); j++) if (chars[j]!.ch === first) { k = j; break; }
      if (k >= 0) {
        color = chars[k]!.color;
        hidden = chars[k]!.hidden;
        p = k + str.replace(/\s+/g, '').length;
      } else if (p < chars.length) color = chars[Math.min(p, chars.length - 1)]!.color;
      if (hidden) continue;
      const tm = mul(this.base, it.transform as Mat);
      const dec = decompose(tm);
      if (!dec) continue;
      const size = Math.abs(dec.sy);
      if (size < 1) continue;
      const [x, y] = apply(tm, 0, 0);
      const fo = this.obj(it.fontName) ?? {};
      const raw = String(fo.name ?? tc.styles[it.fontName]?.fontFamily ?? 'sans-serif');
      const sty = styleFromName(raw);
      const weight = fo.black ? 900 : fo.bold ? Math.max(700, sty.weight) : sty.weight;
      const italic = !!fo.italic || sty.italic;
      const family = this.fonts.map(raw, str);
      const scale = scaleOf(this.base);
      items.push({ text: str, x, y, w: (it.width ?? 0) * scale, size, rot: dec.rot, font: raw, weight: this.fonts.weight(family, weight), italic, color, family });
    }
    if (!items.length) return [];

    // 1) lines: same baseline + rotation, close in x
    interface Line { items: Item[]; x0: number; x1: number; y: number; size: number; rot: number }
    const lines: Line[] = [];
    for (const it of items) {
      const L = lines[lines.length - 1];
      const ux = Math.cos((it.rot * Math.PI) / 180), uy = Math.sin((it.rot * Math.PI) / 180);
      if (L && Math.abs(L.rot - it.rot) < 1 && Math.abs(L.size - it.size) < L.size * 0.4) {
        // position of the item relative to the line start, along and across the baseline
        const dx = it.x - L.items[0]!.x, dy = it.y - L.items[0]!.y;
        const along = dx * ux + dy * uy, across = -dx * uy + dy * ux;
        const gap = along - (L.x1 - L.x0);
        if (Math.abs(across) < L.size * 0.3 && gap > -L.size * 0.6 && gap < L.size * 1.6) {
          const last = L.items[L.items.length - 1]!;
          if (gap > it.size * 0.15 && !/\s$/.test(last.text) && !/^\s/.test(it.text)) last.text += ' ';
          L.items.push(it);
          L.x1 = L.x0 + Math.max(L.x1 - L.x0, along + it.w);
          L.size = Math.max(L.size, it.size);
          continue;
        }
      }
      lines.push({ items: [it], x0: 0, x1: it.w, y: 0, size: it.size, rot: it.rot });
    }

    // 2) blocks: consecutive lines below each other with a steady step, same size, aligned
    type Align = TextObj['align'];
    interface Block { lines: Line[]; align: Align }
    const blocks: Block[] = [];
    const geo = (L: Line) => {
      const s = L.items[0]!;
      return { left: s.x, right: s.x + (L.x1 - L.x0), mid: s.x + (L.x1 - L.x0) / 2, y: s.y };
    };
    for (const L of lines) {
      const B = blocks[blocks.length - 1];
      if (B && L.rot === 0 && B.lines[0]!.rot === 0) {
        const prev = B.lines[B.lines.length - 1]!;
        const a = geo(prev), b = geo(L);
        const step = b.y - a.y;
        const want = B.lines.length > 1 ? geo(B.lines[1]!).y - geo(B.lines[0]!).y : step;
        const sameSize = Math.abs(prev.size - L.size) < prev.size * 0.12;
        const tol = L.size * 0.6;
        const align: Align | null =
          Math.abs(a.left - b.left) < tol ? 'left' : Math.abs(a.mid - b.mid) < tol ? 'center' : Math.abs(a.right - b.right) < tol ? 'right' : null;
        if (sameSize && step > L.size * 0.85 && step < L.size * 2.1 && Math.abs(step - want) < L.size * 0.2 && align && (B.lines.length === 1 || B.align === align || (B.align === 'left' && align === 'left'))) {
          if (B.lines.length === 1) B.align = align;
          B.lines.push(L);
          continue;
        }
      }
      blocks.push({ lines: [L], align: 'left' });
    }

    // 3) text objects
    const out: TextObj[] = [];
    for (const B of blocks) {
      const base = B.lines[0]!.items[0]!;
      // the most common style of the block becomes the object's style; others become run overrides
      const all = B.lines.flatMap((l) => l.items);
      const count = new Map<string, number>();
      for (const it of all) {
        const k = [it.family, it.weight, it.italic, it.color, Math.round(it.size * 10)].join('|');
        count.set(k, (count.get(k) ?? 0) + it.text.length);
      }
      const topKey = [...count].sort((a, b) => b[1] - a[1])[0]![0];
      const main = all.find((it) => [it.family, it.weight, it.italic, it.color, Math.round(it.size * 10)].join('|') === topKey)!;
      const runs: TextRun[] = [];
      B.lines.forEach((L, li) => {
        if (li) runs.push({ text: '\n' });
        for (const it of L.items) {
          const r: TextRun = { text: it.text };
          if (it.family !== main.family) r.font = it.family;
          if (it.weight !== main.weight) r.weight = it.weight;
          if (it.italic !== main.italic) r.italic = it.italic;
          if (it.color !== main.color) r.fill = it.color;
          if (Math.abs(it.size - main.size) > 0.3) r.size = r3(it.size);
          runs.push(r);
        }
      });
      const size = main.size;
      const n = B.lines.length;
      const lineH = n > 1 ? (B.lines[n - 1]!.items[0]!.y - B.lines[0]!.items[0]!.y) / (n - 1) / size : 1.2;
      const widths = B.lines.map((L) => L.x1 - L.x0);
      const maxW = Math.max(...widths);
      // substitute fonts can be a little wider: give the box room so lines do not wrap
      const W = maxW * 1.08 + size * 0.5;
      const H = size * lineH * n;
      const g = B.lines.map((L) => {
        const s = L.items[0]!;
        return { left: s.x, right: s.x + (L.x1 - L.x0), mid: s.x + (L.x1 - L.x0) / 2 };
      });
      const rot = normRot(base.rot);
      // box in the text's own (rotated) frame, anchored at the first baseline
      const ux = Math.cos((rot * Math.PI) / 180), uy = Math.sin((rot * Math.PI) / 180);
      let leftAlong: number;
      if (B.align === 'center') leftAlong = (g[0]!.mid - base.x) * ux - W / 2;
      else if (B.align === 'right') leftAlong = (g[0]!.right - base.x) * ux - W;
      else leftAlong = Math.min(...g.map((v) => v.left)) - base.x;
      if (B.align === 'left' && rot) leftAlong = 0;
      const topAcross = -size * (lineH / 2 + 0.35);
      const cxl = leftAlong + W / 2, cyl = topAcross + H / 2;
      const cx = base.x + cxl * ux - cyl * uy, cy = base.y + cxl * uy + cyl * ux;
      const t = textObj({
        box: { x: cx - W / 2, y: cy - H / 2, w: W, h: H }, rot, runs: mergeRuns(runs), font: main.family, size: r3(size), weight: main.weight,
        ...(main.italic ? { italic: true } : {}), align: B.align, lineH: r3(Math.max(0.8, lineH)), letterSp: 0, fill: { t: 'solid', c: main.color }, autoH: true,
      });
      out.push(t);
    }
    return out;
  }
}

/* ---------------- helpers ---------------- */

function toSegs(d: Float32Array | number[], m: Mat): Seg[] {
  const out: Seg[] = [];
  let i = 0;
  let cx = 0, cy = 0;
  while (i < d.length) {
    const op = d[i++];
    if (op === DRAW.moveTo || op === DRAW.lineTo) {
      const [x, y] = apply(m, d[i++]!, d[i++]!);
      out.push({ c: op === DRAW.moveTo ? 'M' : 'L', x, y });
      cx = d[i - 2]!; cy = d[i - 1]!;
    } else if (op === DRAW.curveTo) {
      const [x1, y1] = apply(m, d[i++]!, d[i++]!);
      const [x2, y2] = apply(m, d[i++]!, d[i++]!);
      const [x, y] = apply(m, d[i++]!, d[i++]!);
      out.push({ c: 'C', x1, y1, x2, y2, x, y });
      cx = d[i - 2]!; cy = d[i - 1]!;
    } else if (op === DRAW.quadraticCurveTo) {
      const qx = d[i++]!, qy = d[i++]!, ex = d[i++]!, ey = d[i++]!;
      const [x1, y1] = apply(m, cx + (2 / 3) * (qx - cx), cy + (2 / 3) * (qy - cy));
      const [x2, y2] = apply(m, ex + (2 / 3) * (qx - ex), ey + (2 / 3) * (qy - ey));
      const [x, y] = apply(m, ex, ey);
      out.push({ c: 'C', x1, y1, x2, y2, x, y });
      cx = ex; cy = ey;
    } else if (op === DRAW.closePath) out.push({ c: 'Z' });
    else break;
  }
  return out;
}

/** Axis-aligned rectangle path? */
function isRect(segs: Seg[]): boolean {
  const pts = segs.filter((s) => s.c === 'M' || s.c === 'L') as { x: number; y: number }[];
  if (segs.some((s) => s.c === 'C') || segs.filter((s) => s.c === 'M').length !== 1) return false;
  if (pts.length < 4 || pts.length > 5) return false;
  const xs = new Set(pts.map((p) => Math.round(p.x * 10)));
  const ys = new Set(pts.map((p) => Math.round(p.y * 10)));
  if (xs.size !== 2 || ys.size !== 2) return false;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!, b = pts[i]!;
    if (Math.abs(a.x - b.x) > 0.05 && Math.abs(a.y - b.y) > 0.05) return false;
  }
  return true;
}

const intersect = (a: Box, b: Box): Box => {
  const x = Math.max(a.x, b.x), y = Math.max(a.y, b.y);
  return { x, y, w: Math.min(a.x + a.w, b.x + b.w) - x, h: Math.min(a.y + a.h, b.y + b.h) - y };
};
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (a: Box, b: Box, e = 0.5) => a.x >= b.x - e && a.y >= b.y - e && a.x + a.w <= b.x + b.w + e && a.y + a.h <= b.y + b.h + e;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const normRot = (d: number) => {
  let r = ((d % 360) + 360) % 360;
  if (r > 180) r -= 360;
  return Math.abs(r) < 1e-6 ? 0 : r3(r);
};

function shiftD(d: string, dx: number, dy: number): string {
  if (!dx && !dy) return d;
  let i = 0;
  return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/gi, (m) => String(Math.round((parseFloat(m) + (i++ % 2 === 0 ? dx : dy)) * 100) / 100));
}

/** pdf.js RadialAxial shading IR → our linear / radial fill relative to `bb`. */
export function gradientFromIR(ir: any[], m: Mat, bb: Box): Fill | null {
  if (!Array.isArray(ir) || ir[0] !== 'RadialAxial') return null;
  const type = ir[1];
  const stops = ((ir[3] ?? []) as [number, string][])
    .map(([o, c]) => {
      const col = parseColor(c);
      return col ? { o, c: toHex(col) } : null;
    })
    .filter(Boolean) as { o: number; c: string }[];
  if (stops.length < 2) return stops[0] ? { t: 'solid', c: stops[0].c } : null;
  const p0 = apply(m, ir[4][0], ir[4][1]);
  const p1 = apply(m, ir[5][0], ir[5][1]);
  if (type === 'radial') {
    const r = (ir[7] ?? 0) * scaleOf(m);
    const big = Math.max(bb.w, bb.h) || 1;
    return { t: 'radial', cx: r3((p1[0] - bb.x) / (bb.w || 1)), cy: r3((p1[1] - bb.y) / (bb.h || 1)), r: r3(r / big), stops: normaliseStops(stops) };
  }
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
  const ln = Math.hypot(dx, dy);
  if (ln < 1e-9) return { t: 'solid', c: stops[stops.length - 1]!.c };
  const ux = dx / ln, uy = dy / ln;
  const angle = (Math.atan2(ux, -uy) * 180) / Math.PI;
  const half = (Math.abs(bb.w * ux) + Math.abs(bb.h * uy)) / 2 || 1;
  const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2;
  const tOf = (p: [number, number]) => ((p[0] - cx) * ux + (p[1] - cy) * uy) / (2 * half) + 0.5;
  const t1 = tOf(p0), t2 = tOf(p1);
  return { t: 'linear', angle: r3(((angle % 360) + 360) % 360), stops: normaliseStops(stops.map((s) => ({ o: t1 + s.o * (t2 - t1), c: s.c }))) };
}

/* ---------------- browser image helpers ---------------- */

function canvas(w: number, h: number): OffscreenCanvas | HTMLCanvasElement {
  if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

async function toBlob(c: OffscreenCanvas | HTMLCanvasElement, mime: string, q?: number): Promise<Blob | null> {
  if ('convertToBlob' in c) return c.convertToBlob({ type: mime, quality: q }).catch(() => null);
  return new Promise((res) => (c as HTMLCanvasElement).toBlob((b) => res(b), mime, q));
}

/** Decoded pdf.js image → PNG (with transparency) or JPEG (opaque photos). */
export async function browserEncode(img: PdfImage, maxSide: number): Promise<EncodedImage | null> {
  const w0 = img.width, h0 = img.height;
  if (!(w0 > 0 && h0 > 0)) return null;
  const k = Math.min(1, maxSide / Math.max(w0, h0));
  const src = canvas(w0, h0);
  const ctx = src.getContext('2d') as CanvasRenderingContext2D | null;
  if (!ctx) return null;
  let alpha = false;
  if (img.bitmap) ctx.drawImage(img.bitmap, 0, 0);
  else if (img.data) {
    const id = ctx.createImageData(w0, h0);
    const d = id.data, s = img.data;
    const kind = img.kind ?? 3;
    if (kind === 3) { d.set(s.subarray(0, d.length)); alpha = true; }
    else if (kind === 2) for (let i = 0, j = 0; j < d.length; i += 3, j += 4) { d[j] = s[i]!; d[j + 1] = s[i + 1]!; d[j + 2] = s[i + 2]!; d[j + 3] = 255; }
    else if (kind === 1) {
      // 1 bit per pixel, rows padded to bytes
      const rowBytes = (w0 + 7) >> 3;
      for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) {
        const bit = (s[y * rowBytes + (x >> 3)]! >> (7 - (x & 7))) & 1;
        const j = (y * w0 + x) * 4;
        d[j] = d[j + 1] = d[j + 2] = bit ? 255 : 0;
        d[j + 3] = 255;
      }
    } else return null;
    ctx.putImageData(id, 0, 0);
  } else return null;
  if (img.bitmap) {
    // sample the alpha channel to choose PNG vs JPEG
    const sw = Math.min(64, w0), sh = Math.min(64, h0);
    const probe = canvas(sw, sh);
    const pc = probe.getContext('2d') as CanvasRenderingContext2D;
    pc.drawImage(src as CanvasImageSource, 0, 0, sw, sh);
    const pd = pc.getImageData(0, 0, sw, sh).data;
    for (let i = 3; i < pd.length; i += 4) if (pd[i]! < 250) { alpha = true; break; }
  } else if (alpha) {
    alpha = false;
    const d = (ctx.getImageData(0, 0, w0, h0)).data;
    for (let i = 3; i < d.length; i += 16) if (d[i]! < 250) { alpha = true; break; }
  }
  let out = src;
  const w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
  if (k < 1) {
    out = canvas(w, h);
    (out.getContext('2d') as CanvasRenderingContext2D).drawImage(src as CanvasImageSource, 0, 0, w, h);
  }
  const mime = alpha ? 'image/png' : 'image/jpeg';
  const blob = await toBlob(out, mime, alpha ? undefined : 0.9);
  return blob ? { blob, mime: blob.type || mime, w, h } : null;
}

/** "Exact look": page rendered at `scale` with text operators skipped (text goes on top as editable boxes). */
export async function browserRender(page: any, scale: number, skip: (fn: number) => boolean): Promise<EncodedImage | null> {
  const vp = page.getViewport({ scale });
  const w = Math.ceil(vp.width), h = Math.ceil(vp.height);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  await page.render({ canvasContext: ctx, canvas: c, viewport: vp, operationsFilter: (i: number, ol: { fnArray: number[] }) => !skip(ol.fnArray[i]!) }).promise;
  const blob = (await toBlob(c, 'image/webp', 0.92)) ?? (await toBlob(c, 'image/png'));
  return blob ? { blob, mime: blob.type || 'image/png', w, h } : null;
}
