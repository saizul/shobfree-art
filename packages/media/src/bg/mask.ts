/**
 * Alpha-mask maths (pure, DOM-free): masks are Uint8Array of w*h values 0..255 (255 = keep).
 * Used by the background remover (model output -> image alpha, feather) and the eraser brush.
 */

export interface Mask {
  w: number;
  h: number;
  a: Uint8Array;
}

export const newMask = (w: number, h: number, v = 255): Mask => ({ w, h, a: new Uint8Array(w * h).fill(v) });
export const cloneMask = (m: Mask): Mask => ({ w: m.w, h: m.h, a: m.a.slice() });

/** Model output (any float range) -> 0..255 with min-max normalisation (rembg convention). */
export function normalizeFloat(src: Float32Array | number[], w: number, h: number): Mask {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < w * h; i++) {
    const v = src[i]!;
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  const k = hi > lo ? 255 / (hi - lo) : 0;
  const a = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) a[i] = Math.round((src[i]! - lo) * k);
  return { w, h, a };
}

/** Bilinear resize. */
export function resizeMask(m: Mask, w: number, h: number): Mask {
  if (m.w === w && m.h === h) return cloneMask(m);
  const a = new Uint8Array(w * h);
  const sx = m.w / w, sy = m.h / h;
  for (let y = 0; y < h; y++) {
    const fy = Math.max(0, (y + 0.5) * sy - 0.5);
    const y0 = Math.min(m.h - 1, Math.floor(fy)), y1 = Math.min(m.h - 1, y0 + 1), ty = fy - y0;
    for (let x = 0; x < w; x++) {
      const fx = Math.max(0, (x + 0.5) * sx - 0.5);
      const x0 = Math.min(m.w - 1, Math.floor(fx)), x1 = Math.min(m.w - 1, x0 + 1), tx = fx - x0;
      const v = (m.a[y0 * m.w + x0]! * (1 - tx) + m.a[y0 * m.w + x1]! * tx) * (1 - ty) + (m.a[y1 * m.w + x0]! * (1 - tx) + m.a[y1 * m.w + x1]! * tx) * ty;
      a[y * w + x] = Math.round(v);
    }
  }
  return { w, h, a };
}

/** Separable box blur, 3 passes ≈ gaussian of sigma ~ r * 0.6. r = 0 returns a copy. */
export function feather(m: Mask, r: number): Mask {
  r = Math.round(r);
  if (r <= 0) return cloneMask(m);
  let cur = new Float32Array(m.a);
  const tmp = new Float32Array(cur.length);
  const { w, h } = m;
  const pass = (src: Float32Array, dst: Float32Array, horiz: boolean) => {
    const n = horiz ? w : h, lines = horiz ? h : w;
    for (let l = 0; l < lines; l++) {
      const idx = (i: number) => (horiz ? l * w + i : i * w + l);
      let acc = 0;
      for (let i = -r; i <= r; i++) acc += src[idx(Math.min(n - 1, Math.max(0, i)))]!;
      for (let i = 0; i < n; i++) {
        dst[idx(i)] = acc / (2 * r + 1);
        acc += src[idx(Math.min(n - 1, i + r + 1))]! - src[idx(Math.max(0, i - r))]!;
      }
    }
  };
  for (let k = 0; k < 3; k++) {
    pass(cur, tmp, true);
    pass(tmp, cur, false);
  }
  const a = new Uint8Array(cur.length);
  for (let i = 0; i < a.length; i++) a[i] = Math.round(cur[i]!);
  return { w, h, a };
}

/**
 * Edge contrast: pushes soft values towards 0/255 around `mid` (0..255). strength 0 = unchanged, 1 = hard.
 * Removes faint haze the model leaves around the subject.
 */
export function harden(m: Mask, strength: number, mid = 128): Mask {
  if (strength <= 0) return cloneMask(m);
  const k = 1 + strength * 9;
  const a = new Uint8Array(m.a.length);
  for (let i = 0; i < a.length; i++) {
    const v = (m.a[i]! - mid) * k + 128;
    a[i] = v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  }
  return { w: m.w, h: m.h, a };
}

/** Multiply an RGBA buffer's alpha by the mask (same size). Returns a new buffer. */
export function applyMask(rgba: Uint8ClampedArray, m: Mask): Uint8ClampedArray {
  const out = new Uint8ClampedArray(rgba);
  for (let i = 0, j = 3; i < m.a.length; i++, j += 4) out[j] = Math.round((rgba[j]! * m.a[i]!) / 255);
  return out;
}

export interface BrushDab {
  x: number;
  y: number;
}

/**
 * Paint one dab into the mask: mode 'erase' lowers alpha, 'restore' raises it. `radius` in mask px,
 * `softness` 0 (hard edge) .. 1 (fully soft), `strength` 0..1 per dab.
 */
export function dab(m: Mask, p: BrushDab, radius: number, softness: number, mode: 'erase' | 'restore', strength = 1) {
  const r = Math.max(0.5, radius);
  const inner = r * (1 - Math.max(0, Math.min(1, softness)));
  const x0 = Math.max(0, Math.floor(p.x - r)), x1 = Math.min(m.w - 1, Math.ceil(p.x + r));
  const y0 = Math.max(0, Math.floor(p.y - r)), y1 = Math.min(m.h - 1, Math.ceil(p.y + r));
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x + 0.5 - p.x, y + 0.5 - p.y);
      if (d > r) continue;
      const f = (d <= inner ? 1 : 1 - (d - inner) / Math.max(1e-6, r - inner)) * strength;
      const i = y * m.w + x;
      const v = m.a[i]!;
      m.a[i] = mode === 'erase' ? Math.round(v * (1 - f)) : Math.round(v + (255 - v) * f);
    }
}

/** Dabs along a segment, spaced at a fraction of the radius (smooth strokes). */
export function strokeSegment(m: Mask, a: BrushDab, b: BrushDab, radius: number, softness: number, mode: 'erase' | 'restore', spacing = 0.25) {
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const step = Math.max(0.5, radius * spacing);
  const n = Math.max(1, Math.ceil(len / step));
  // per-dab strength so overlapping soft dabs build up to roughly one full dab
  const s = Math.min(1, 0.35 + spacing);
  for (let i = 1; i <= n; i++) dab(m, { x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n }, radius, softness, mode, s);
}

/** Bounding box of pixels with alpha > t (null when empty). */
export function alphaBounds(m: Mask, t = 8): { x: number; y: number; w: number; h: number } | null {
  let x0 = m.w, y0 = m.h, x1 = -1, y1 = -1;
  for (let y = 0; y < m.h; y++)
    for (let x = 0; x < m.w; x++)
      if (m.a[y * m.w + x]! > t) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** Mean alpha 0..1 (tests, sanity checks). */
export const coverage = (m: Mask) => m.a.reduce((s, v) => s + v, 0) / (255 * m.a.length);
