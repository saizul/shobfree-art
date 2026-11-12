import type { Filters } from '@art/schema';
import { FabricImage, filters as F } from 'fabric';

/** Built-in filter presets (colour matrices). presetAmount blends with identity. */
const PRESET_MATRIX: Record<string, () => number[]> = {
  vintage: () => (new F.Vintage() as any).matrix,
  kodachrome: () => (new F.Kodachrome() as any).matrix,
  technicolor: () => (new F.Technicolor() as any).matrix,
  polaroid: () => (new F.Polaroid() as any).matrix,
  brownie: () => (new F.Brownie() as any).matrix,
  bw: () => (new F.BlackWhite() as any).matrix,
  sepia: () => (new F.Sepia() as any).matrix,
  warm: () => [1.08, 0, 0, 0, 0.03, 0, 1.02, 0, 0, 0.01, 0, 0, 0.9, 0, -0.02, 0, 0, 0, 1, 0],
  cool: () => [0.92, 0, 0, 0, -0.02, 0, 1, 0, 0, 0, 0, 0, 1.1, 0, 0.03, 0, 0, 0, 1, 0],
  fade: () => [0.85, 0, 0, 0, 0.08, 0, 0.85, 0, 0, 0.08, 0, 0, 0.85, 0, 0.08, 0, 0, 0, 1, 0],
  dramatic: () => [1.3, -0.1, -0.1, 0, -0.08, -0.1, 1.3, -0.1, 0, -0.08, -0.1, -0.1, 1.3, 0, -0.08, 0, 0, 0, 1, 0],
};

export const FILTER_PRESETS = Object.keys(PRESET_MATRIX);

const IDENTITY = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];

export function hasFilters(f: Filters | undefined): boolean {
  if (!f) return false;
  return !!(
    f.brightness || f.contrast || f.saturation || f.hue || f.blur || f.sharpen || f.vibrance || f.noise || f.pixelate ||
    f.grayscale || f.sepia || f.invert || f.vignette || (f.preset && (f.presetAmount ?? 1) > 0)
  );
}

/** Seeded PRNG so noise is deterministic (renders repeat exactly). */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toCanvas(src: CanvasImageSource & { width: number; height: number }, maxSide: number): HTMLCanvasElement {
  const s = Math.min(1, maxSide / Math.max(src.width, src.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(src.width * s));
  c.height = Math.max(1, Math.round(src.height * s));
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

/**
 * Apply Filters to an image and return a new canvas. Colour/blur/pixelate run through Fabric's filter
 * pipeline (WebGL when available); noise and vignette are done here deterministically.
 */
export function applyImageFilters(src: CanvasImageSource & { width: number; height: number }, f: Filters, maxSide = 2048): HTMLCanvasElement {
  const base = toCanvas(src, maxSide);
  const list: any[] = [];
  if (f.preset && PRESET_MATRIX[f.preset]) {
    const a = Math.max(0, Math.min(1, f.presetAmount ?? 1));
    const m = PRESET_MATRIX[f.preset]!();
    list.push(new F.ColorMatrix({ matrix: m.map((v, i) => IDENTITY[i]! + (v - IDENTITY[i]!) * a) }));
  }
  if (f.brightness) list.push(new F.Brightness({ brightness: f.brightness }));
  if (f.contrast) list.push(new F.Contrast({ contrast: f.contrast }));
  if (f.saturation) list.push(new F.Saturation({ saturation: f.saturation }));
  if (f.vibrance) list.push(new F.Vibrance({ vibrance: f.vibrance }));
  if (f.hue) list.push(new F.HueRotation({ rotation: f.hue / 180 }));
  if (f.grayscale) list.push(new F.Grayscale());
  if (f.sepia) list.push(new F.Sepia());
  if (f.invert) list.push(new F.Invert());
  if (f.sharpen) {
    const k = f.sharpen;
    list.push(new F.Convolute({ matrix: [0, -k, 0, -k, 1 + 4 * k, -k, 0, -k, 0] }));
  }
  if (f.blur) list.push(new F.Blur({ blur: f.blur * 0.5 }));
  if (f.pixelate) list.push(new F.Pixelate({ blocksize: Math.max(1, Math.round(f.pixelate * Math.max(base.width, base.height) * 0.05)) }));
  let out: HTMLCanvasElement = base;
  if (list.length) {
    const img = new FabricImage(base as any);
    img.filters = list;
    img.applyFilters();
    out = toCanvas(img.getElement() as HTMLCanvasElement, maxSide);
  }
  const ctx = out.getContext('2d')!;
  if (f.noise) {
    const d = ctx.getImageData(0, 0, out.width, out.height);
    const rnd = mulberry(out.width * 31 + out.height);
    const amt = f.noise * 120;
    for (let i = 0; i < d.data.length; i += 4) {
      const n = (rnd() - 0.5) * amt;
      d.data[i] = d.data[i]! + n;
      d.data[i + 1] = d.data[i + 1]! + n;
      d.data[i + 2] = d.data[i + 2]! + n;
    }
    ctx.putImageData(d, 0, 0);
  }
  if (f.vignette) {
    const w = out.width,
      h = out.height;
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.hypot(w, h) / 2);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${Math.min(1, f.vignette) * 0.85})`);
    ctx.fillStyle = g;
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
  return out;
}
