/** Asset bytes -> ImgRef (with optional filters baked in) and PNG/JPEG bytes for PDF. */
import type { Asset, Filters } from '@art/schema';
import type { ImgRef } from './scene';
import type { ExportDeps, ExportWarning } from './types';

export function hasFilters(f: Filters | undefined): boolean {
  if (!f) return false;
  return !!(
    f.brightness || f.contrast || f.saturation || f.hue || f.blur || f.sharpen || f.vibrance || f.noise || f.pixelate ||
    f.grayscale || f.sepia || f.invert || f.vignette || (f.preset && (f.presetAmount ?? 1) > 0)
  );
}

/** Colour matrices (4x5) for the presets the engine defines itself; Fabric presets are approximated. */
const PRESET: Record<string, number[]> = {
  warm: [1.08, 0, 0, 0, 0.03, 0, 1.02, 0, 0, 0.01, 0, 0, 0.9, 0, -0.02, 0, 0, 0, 1, 0],
  cool: [0.92, 0, 0, 0, -0.02, 0, 1, 0, 0, 0, 0, 0, 1.1, 0, 0.03, 0, 0, 0, 1, 0],
  fade: [0.85, 0, 0, 0, 0.08, 0, 0.85, 0, 0, 0.08, 0, 0, 0.85, 0, 0.08, 0, 0, 0, 1, 0],
  dramatic: [1.3, -0.1, -0.1, 0, -0.08, -0.1, 1.3, -0.1, 0, -0.08, -0.1, -0.1, 1.3, 0, -0.08, 0, 0, 0, 1, 0],
  sepia: [0.393, 0.769, 0.189, 0, 0, 0.349, 0.686, 0.168, 0, 0, 0.272, 0.534, 0.131, 0, 0, 0, 0, 0, 1, 0],
  brownie: [0.5997, 0.3455, -0.2708, 0, 0.186, -0.0377, 0.861, 0.1506, 0, -0.1449, 0.2411, -0.0744, 0.4497, 0, -0.0296, 0, 0, 0, 1, 0],
  vintage: [0.6278, 0.3202, -0.0397, 0, 0.0378, 0.0258, 0.6441, 0.0326, 0, 0.0294, 0.0466, -0.0851, 0.5242, 0, 0.0198, 0, 0, 0, 1, 0],
  kodachrome: [1.1286, -0.3967, -0.0399, 0, 0.2497, -0.1648, 1.0835, -0.0548, 0, 0.0979, -0.1678, -0.5603, 1.6014, 0, 0.1394, 0, 0, 0, 1, 0],
  technicolor: [1.9125, -0.8545, -0.0916, 0, 0.0461, -0.3087, 1.7658, -0.106, 0, -0.2758, -0.2311, -0.7502, 1.8473, 0, 0.0121, 0, 0, 0, 1, 0],
  polaroid: [1.438, -0.062, -0.062, 0, 0, -0.122, 1.378, -0.122, 0, 0, -0.016, -0.016, 1.483, 0, 0, 0, 0, 0, 1, 0],
  bw: [0.333, 0.333, 0.333, 0, 0, 0.333, 0.333, 0.333, 0, 0, 0.333, 0.333, 0.333, 0, 0, 0, 0, 0, 1, 0],
};
const ID = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Canvas approximation of the engine's Fabric filter pipeline (same order and parameters where possible). */
export function approxFilters(src: CanvasImageSource & { width: number; height: number }, f: Filters, maxSide = 2048): HTMLCanvasElement {
  const s = Math.min(1, maxSide / Math.max(src.width, src.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(src.width * s));
  c.height = Math.max(1, Math.round(src.height * s));
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  const css: string[] = [];
  if (f.brightness) css.push(`brightness(${1 + f.brightness})`);
  if (f.contrast) {
    const v = f.contrast * 255;
    css.push(`contrast(${(259 * (v + 255)) / (255 * (259 - v))})`);
  }
  if (f.saturation) css.push(`saturate(${Math.max(0, 1 + f.saturation)})`);
  if (f.vibrance) css.push(`saturate(${Math.max(0, 1 + f.vibrance * 0.5)})`);
  if (f.hue) css.push(`hue-rotate(${f.hue}deg)`);
  if (f.grayscale) css.push('grayscale(1)');
  if (f.sepia) css.push('sepia(1)');
  if (f.invert) css.push('invert(1)');
  if (f.blur) css.push(`blur(${(f.blur * Math.max(c.width, c.height)) / 40}px)`);
  ctx.imageSmoothingQuality = 'high';
  if (f.pixelate) {
    const bs = Math.max(1, Math.round(f.pixelate * Math.max(c.width, c.height) * 0.05));
    const t = document.createElement('canvas');
    t.width = Math.max(1, Math.round(c.width / bs));
    t.height = Math.max(1, Math.round(c.height / bs));
    t.getContext('2d')!.drawImage(src, 0, 0, t.width, t.height);
    ctx.imageSmoothingEnabled = false;
    if (css.length) ctx.filter = css.join(' ');
    ctx.drawImage(t, 0, 0, c.width, c.height);
  } else {
    if (css.length) ctx.filter = css.join(' ');
    ctx.drawImage(src, 0, 0, c.width, c.height);
  }
  ctx.filter = 'none';
  const needPixels = (f.preset && PRESET[f.preset]) || f.noise;
  if (needPixels) {
    const d = ctx.getImageData(0, 0, c.width, c.height);
    const px = d.data;
    if (f.preset && PRESET[f.preset]) {
      const a = Math.max(0, Math.min(1, f.presetAmount ?? 1));
      const m = PRESET[f.preset]!.map((v, i) => ID[i]! + (v - ID[i]!) * a);
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i]!, g = px[i + 1]!, b = px[i + 2]!;
        px[i] = r * m[0]! + g * m[1]! + b * m[2]! + 255 * m[4]!;
        px[i + 1] = r * m[5]! + g * m[6]! + b * m[7]! + 255 * m[9]!;
        px[i + 2] = r * m[10]! + g * m[11]! + b * m[12]! + 255 * m[14]!;
      }
    }
    if (f.noise) {
      const rnd = mulberry(c.width * 31 + c.height);
      const amt = f.noise * 120;
      for (let i = 0; i < px.length; i += 4) {
        const n = (rnd() - 0.5) * amt;
        px[i] = px[i]! + n;
        px[i + 1] = px[i + 1]! + n;
        px[i + 2] = px[i + 2]! + n;
      }
    }
    ctx.putImageData(d, 0, 0);
  }
  if (f.vignette) {
    const w = c.width, h = c.height;
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.hypot(w, h) / 2);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${Math.min(1, f.vignette) * 0.85})`);
    ctx.fillStyle = g;
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
  return c;
}

async function assetBlob(a: Asset, deps: ExportDeps): Promise<Blob | undefined> {
  if (deps.loadAsset) {
    const b = await deps.loadAsset(a).catch(() => undefined);
    if (b) return b;
  }
  const src = a.dataUrl ?? a.url;
  if (!src) return undefined;
  const r = await fetch(src).catch(() => undefined);
  if (!r?.ok) return undefined;
  const b = await r.blob();
  return b.type ? b : new Blob([b], { type: a.mime });
}

const canvasBlob = (c: HTMLCanvasElement | OffscreenCanvas, type: string, q?: number): Promise<Blob> =>
  'convertToBlob' in c
    ? c.convertToBlob({ type, quality: q })
    : new Promise((ok, bad) => (c as HTMLCanvasElement).toBlob((b) => (b ? ok(b) : bad(new Error('toBlob failed'))), type, q));

async function decode(b: Blob): Promise<(CanvasImageSource & { width: number; height: number }) | undefined> {
  if (typeof document === 'undefined') return undefined;
  if (b.type !== 'image/svg+xml' && typeof createImageBitmap === 'function') return createImageBitmap(b).catch(() => undefined);
  const url = URL.createObjectURL(b);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    return im;
  } catch {
    return undefined;
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function imageStore(deps: ExportDeps, warn: (w: ExportWarning) => void) {
  const refs = new Map<string, Promise<ImgRef | undefined>>();
  return (a: Asset, filters?: Filters): Promise<ImgRef | undefined> => {
    const fkey = hasFilters(filters) ? JSON.stringify(filters) : '';
    const key = `${a.id}|${fkey}`;
    let p = refs.get(key);
    if (!p) {
      p = (async () => {
        const blob = await assetBlob(a, deps);
        if (!blob) return undefined;
        const bmp = await decode(blob);
        const pw = bmp?.width || a.w, ph = bmp?.height || a.h;
        if (!fkey || !bmp) {
          if (fkey) warn({ code: 'approx', message: `filters of ${a.id} not applied (no canvas)` });
          return { key, mime: blob.type || a.mime, pw, ph, blob: async () => blob };
        }
        const fc = deps.filterImage ? deps.filterImage(bmp, filters!) : approxFilters(bmp, filters!);
        if (!deps.filterImage && (filters!.sharpen || (filters!.preset && !PRESET[filters!.preset])))
          warn({ code: 'approx', message: `image filters of ${a.id} approximated` });
        const opaque = a.mime === 'image/jpeg';
        const out = await canvasBlob(fc, opaque ? 'image/jpeg' : 'image/png', 0.95);
        // filtered canvases may be downscaled: keep the asset's px size as the drawing unit
        return { key, mime: out.type, pw: fc.width, ph: fc.height, blob: async () => out };
      })();
      refs.set(key, p);
    }
    return p;
  };
}

/** PNG/JPEG bytes for pdf-lib; other formats are converted through a canvas. */
export async function pdfImageBytes(img: ImgRef): Promise<{ bytes: Uint8Array; png: boolean }> {
  const b = await img.blob();
  if (b.type === 'image/png' || b.type === 'image/jpeg') return { bytes: new Uint8Array(await b.arrayBuffer()), png: b.type === 'image/png' };
  const bmp = await decode(b);
  if (!bmp) throw new Error(`cannot convert ${b.type} for PDF`);
  const c = document.createElement('canvas');
  // vector (svg) assets are rasterised at 2x their size
  const k = b.type === 'image/svg+xml' ? 2 : 1;
  c.width = Math.max(1, Math.round(bmp.width * k));
  c.height = Math.max(1, Math.round(bmp.height * k));
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  const out = await canvasBlob(c, 'image/png');
  return { bytes: new Uint8Array(await out.arrayBuffer()), png: true };
}

export { canvasBlob };
