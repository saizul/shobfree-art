/**
 * Pure paint geometry shared by the canvas view and exporters: frames (masks), built-in
 * patterns and gradient geometry. All DOM-free.
 */
import type { Fill } from '@art/schema';
import { ellipsePath, polyPath, radialPoints, rectPath, scaleUnitPath } from './shapes';

/* ---------------- Frames / masks ---------------- */

/** Built-in frame ids for ObjBase.mask.frame. Paths are in UNIT space (0..1); scale by (w, h). */
export const FRAMES: Record<string, string> = {
  circle: ellipsePath(0.5, 0.5, 0.5, 0.5),
  rounded: rectPath(0, 0, 1, 1, 0.12),
  squircle: rectPath(0, 0, 1, 1, 0.3),
  triangle: polyPath([[0.5, 0], [1, 1], [0, 1]]),
  diamond: polyPath([[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]]),
  hexagon: polyPath(radialPoints(1, 1, 6)),
  pentagon: polyPath(radialPoints(1, 1, 5)),
  octagon: polyPath(radialPoints(1, 1, 8)),
  star: polyPath(radialPoints(1, 1, 5, 0.5)),
  heart: scaleUnitPath(
    'M.5 .3C.5 .12 .35 0 .22 0C.08 0 0 .13 0 .3C0 .55 .25 .75 .5 1C.75 .75 1 .55 1 .3C1 .13 .92 0 .78 0C.65 0 .5 .12 .5 .3Z',
    1,
    1,
  ),
  arch: 'M0 1V.5A.5 .5 0 0 1 1 .5V1Z',
  blob: 'M.52 .02C.74 .01 .95 .16 .98 .4C1.01 .62 .9 .86 .68 .96C.47 1.05 .2 .97 .08 .78C-.04 .59 0 .33 .13 .18C.23 .07 .37 .03 .52 .02Z',
  leaf: 'M0 1C0 .45 .45 0 1 0C1 .55 .55 1 0 1Z',
};

/** Unit-space mask path for an object: built-in frame or custom d (already unit space). */
export function maskPath(mask: { frame?: string; d?: string } | undefined): string | undefined {
  if (!mask) return undefined;
  if (mask.d) return mask.d;
  if (mask.frame) return FRAMES[mask.frame];
  return undefined;
}

/* ---------------- Patterns ---------------- */

export interface PatternDef {
  /** Tile size in px at scale 1. */
  size: number;
  /** Tile paths; colour 'c1' = foreground, 'c2' = background. */
  paths: { d: string; fill?: 'c1' | 'c2'; stroke?: 'c1' | 'c2'; w?: number }[];
}

export const PATTERN_DEFAULTS = { c1: '#cbd5e1', c2: '#ffffff' };

export const PATTERNS: Record<string, PatternDef> = {
  dots: { size: 20, paths: [{ d: ellipsePath(10, 10, 3, 3), fill: 'c1' }] },
  grid: { size: 24, paths: [{ d: 'M0 .5H24M.5 0V24', stroke: 'c1', w: 1 }] },
  stripes: { size: 16, paths: [{ d: 'M0 0H16V6H0Z', fill: 'c1' }] },
  vstripes: { size: 16, paths: [{ d: 'M0 0H6V16H0Z', fill: 'c1' }] },
  diagonal: { size: 16, paths: [{ d: 'M-4 4L4 -4M0 16L16 0M12 20L20 12', stroke: 'c1', w: 3 }] },
  checker: { size: 32, paths: [{ d: 'M0 0H16V16H0ZM16 16H32V32H16Z', fill: 'c1' }] },
  cross: { size: 24, paths: [{ d: 'M12 7V17M7 12H17', stroke: 'c1', w: 2 }] },
  waves: { size: 32, paths: [{ d: 'M0 16Q8 8 16 16T32 16', stroke: 'c1', w: 2 }] },
  zigzag: { size: 24, paths: [{ d: 'M0 16L6 8L12 16L18 8L24 16', stroke: 'c1', w: 2 }] },
  triangles: { size: 24, paths: [{ d: 'M12 4L20 18H4Z', fill: 'c1' }] },
  circles: { size: 28, paths: [{ d: ellipsePath(14, 14, 9, 9), stroke: 'c1', w: 2 }] },
  plus: { size: 20, paths: [{ d: 'M9 5H11V9H15V11H11V15H9V11H5V9H9Z', fill: 'c1' }] },
};

/* ---------------- Gradients ---------------- */

/**
 * CSS `linear-gradient(<angle>deg, …)` geometry for a w×h box:
 * 0deg = bottom→top, 90deg = left→right, 180deg = top→bottom (clockwise).
 */
export function linearPoints(angle: number, w: number, h: number) {
  const a = (angle * Math.PI) / 180;
  const dx = Math.sin(a),
    dy = -Math.cos(a);
  const half = (Math.abs(w * dx) + Math.abs(h * dy)) / 2;
  const cx = w / 2,
    cy = h / 2;
  return { x0: cx - dx * half, y0: cy - dy * half, x1: cx + dx * half, y1: cy + dy * half };
}

/** Radial gradient: centre (cx·w, cy·h), radius r·max(w,h). */
export function radialGeom(f: { cx: number; cy: number; r: number }, w: number, h: number) {
  return { x: f.cx * w, y: f.cy * h, r: Math.max(0.0001, f.r * Math.max(w, h)) };
}

/** A representative solid colour of any fill (for strokes that follow fill colour, thumbnails, …). */
export function fillColor(fill: Fill | undefined, fallback = '#000000'): string {
  if (!fill) return fallback;
  switch (fill.t) {
    case 'solid':
      return fill.c;
    case 'linear':
    case 'radial':
      return fill.stops[0]?.c ?? fallback;
    case 'pattern':
      return fill.c1 ?? PATTERN_DEFAULTS.c1;
    default:
      return fallback;
  }
}
