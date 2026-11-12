/**
 * DOM side of masks: cut an image out with a mask, and the MaskEditor used by the eraser /
 * "restore & erase" brush (brush size + softness, undo, live preview canvas, PNG result).
 */
import { applyMask, cloneMask, feather, harden, newMask, resizeMask, strokeSegment, dab, type Mask } from './mask';

export type Source = CanvasImageSource & { width: number; height: number };

export interface RefineOptions {
  /** Edge feather radius in px of the image (0 = none). */
  feather?: number;
  /** Edge contrast 0..1 (removes haze). */
  harden?: number;
}

export function refine(m: Mask, o: RefineOptions = {}): Mask {
  let r = m;
  if (o.harden) r = harden(r, o.harden);
  if (o.feather) r = feather(r, o.feather);
  return r;
}

export function pixelsOf(src: Source, w = src.width, h = src.height): ImageData {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true })!;
  x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h);
}

/** New canvas: the source with its alpha multiplied by the mask. */
export function cutout(src: Source | ImageData, m: Mask): HTMLCanvasElement {
  const px = src instanceof ImageData ? src : pixelsOf(src, m.w, m.h);
  const c = document.createElement('canvas');
  c.width = m.w;
  c.height = m.h;
  c.getContext('2d')!.putImageData(new ImageData(applyMask(px.data, m) as Uint8ClampedArray<ArrayBuffer>, m.w, m.h), 0, 0);
  return c;
}

export const canvasBlob = (c: HTMLCanvasElement, type = 'image/png', q?: number) =>
  new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('encode failed'))), type, q));

/** Largest side we edit at (keeps brushes responsive on phones). */
export const MAX_EDIT_SIDE = 3000;

export interface BrushSettings {
  /** Radius in IMAGE px. */
  size: number;
  /** 0 hard .. 1 soft */
  softness: number;
  mode: 'erase' | 'restore';
}

/**
 * Brush editing on a mask over the ORIGINAL pixels ("restore" brings back what the remover or the
 * eraser took away). Undo keeps up to 30 strokes.
 */
export class MaskEditor {
  readonly w: number;
  readonly h: number;
  readonly original: ImageData;
  mask: Mask;
  private undoStack: Mask[] = [];
  private redoStack: Mask[] = [];
  private last: { x: number; y: number } | null = null;
  readonly view: HTMLCanvasElement;
  private vctx: CanvasRenderingContext2D;
  private dirty: { x0: number; y0: number; x1: number; y1: number } | null = null;

  constructor(src: Source | ImageData, mask?: Mask) {
    let w = src.width, h = src.height;
    const k = Math.min(1, MAX_EDIT_SIDE / Math.max(w, h));
    w = Math.max(1, Math.round(w * k));
    h = Math.max(1, Math.round(h * k));
    this.w = w;
    this.h = h;
    this.original = src instanceof ImageData && k === 1 ? src : pixelsOf(src instanceof ImageData ? imageDataCanvas(src) : src, w, h);
    this.mask = mask ? (mask.w === w && mask.h === h ? cloneMask(mask) : resizeTo(mask, w, h)) : newMask(w, h, 255);
    this.view = document.createElement('canvas');
    this.view.width = w;
    this.view.height = h;
    this.vctx = this.view.getContext('2d')!;
    this.redraw();
  }

  /** Full redraw of the preview canvas. */
  redraw() {
    this.vctx.putImageData(new ImageData(applyMask(this.original.data, this.mask) as Uint8ClampedArray<ArrayBuffer>, this.w, this.h), 0, 0);
    this.dirty = null;
  }

  private flushDirty() {
    const d = this.dirty;
    if (!d) return;
    const x0 = Math.max(0, Math.floor(d.x0)), y0 = Math.max(0, Math.floor(d.y0));
    const x1 = Math.min(this.w, Math.ceil(d.x1)), y1 = Math.min(this.h, Math.ceil(d.y1));
    if (x1 <= x0 || y1 <= y0) return void (this.dirty = null);
    const w = x1 - x0, h = y1 - y0;
    const out = new ImageData(w, h);
    const src = this.original.data, a = this.mask.a;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const si = ((y0 + y) * this.w + x0 + x) * 4, di = (y * w + x) * 4;
        out.data[di] = src[si]!;
        out.data[di + 1] = src[si + 1]!;
        out.data[di + 2] = src[si + 2]!;
        out.data[di + 3] = Math.round((src[si + 3]! * a[(y0 + y) * this.w + x0 + x]!) / 255);
      }
    this.vctx.putImageData(out, x0, y0);
    this.dirty = null;
  }

  private mark(x: number, y: number, r: number) {
    const d = this.dirty;
    this.dirty = d
      ? { x0: Math.min(d.x0, x - r), y0: Math.min(d.y0, y - r), x1: Math.max(d.x1, x + r), y1: Math.max(d.y1, y + r) }
      : { x0: x - r, y0: y - r, x1: x + r, y1: y + r };
  }

  begin(x: number, y: number, b: BrushSettings) {
    this.undoStack.push(cloneMask(this.mask));
    if (this.undoStack.length > 30) this.undoStack.shift();
    this.redoStack = [];
    this.last = { x, y };
    dab(this.mask, { x, y }, b.size, b.softness, b.mode, 1);
    this.mark(x, y, b.size + 1);
    this.flushDirty();
  }

  move(x: number, y: number, b: BrushSettings) {
    if (!this.last) return;
    strokeSegment(this.mask, this.last, { x, y }, b.size, b.softness, b.mode);
    this.mark(this.last.x, this.last.y, b.size + 1);
    this.mark(x, y, b.size + 1);
    this.last = { x, y };
    this.flushDirty();
  }

  end() {
    this.last = null;
  }

  /** Replace the whole mask (e.g. after refine sliders), as one undo step. */
  setMask(m: Mask) {
    this.undoStack.push(cloneMask(this.mask));
    this.redoStack = [];
    this.mask = m.w === this.w && m.h === this.h ? m : resizeTo(m, this.w, this.h);
    this.redraw();
  }

  canUndo = () => this.undoStack.length > 0;
  canRedo = () => this.redoStack.length > 0;
  undo() {
    const m = this.undoStack.pop();
    if (!m) return;
    this.redoStack.push(this.mask);
    this.mask = m;
    this.redraw();
  }
  redo() {
    const m = this.redoStack.pop();
    if (!m) return;
    this.undoStack.push(this.mask);
    this.mask = m;
    this.redraw();
  }

  /** Final cut-out at the edit size. */
  result(): HTMLCanvasElement {
    return cutout(this.original, this.mask);
  }
}

function imageDataCanvas(d: ImageData) {
  const c = document.createElement('canvas');
  c.width = d.width;
  c.height = d.height;
  c.getContext('2d')!.putImageData(d, 0, 0);
  return c;
}

const resizeTo = (m: Mask, w: number, h: number): Mask => resizeMask(m, w, h);
