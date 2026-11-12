/**
 * W4-G helpers for the w4g-* social layouts (mega-mix across all topics and the four style sets).
 * Not a layout module: NOT registered in LAYOUTS. Re-uses the W4-A / W4-D geometry helpers (read-only imports)
 * and adds a fitted text block, aspect helpers, a few original drawings and an extra-fonts loader.
 * Every drawing is original geometry written for ShobFree Art.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pp, hole, ellPts, disc, rrect, thick, fr as fr0, foot, dots, type Pt, type Fr } from './w4a-kit.ts';
import { stack, faceOf, read, onColor, dk, lt, parts, rectP, starPts, shiftPath, type Item } from './w4d-kit.ts';
import { pill } from './common.ts';
import './w4g-fonts.ts';

export { pp, hole, ellPts, disc, rrect, thick, foot, dots, stack, faceOf, read, onColor, dk, lt, parts, rectP, starPts, shiftPath, pill, mix, withAlpha, contrast, lin, rad };
export type { Pt, Fr, Item };

/** Aspect classes (W4-A fr) with a larger text scale on 16:9 so wide posts stay legible as thumbnails. */
export function fr(c: Ctx, m = 6.5): Fr {
  const F = fr0(c, m);
  return F.wide ? { ...F, ts: 1.28 } : F;
}
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
export interface Box { x: number; y: number; w: number; h: number }

/** Headline face: labels.hf (+ labels.hw weight) overrides the pair's head face. */
export const hface = (c: Ctx, k: Copy, fallback?: string, w = 700): Face =>
  k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? w)) : fallback ? faceOf(fallback, w) : c.fp.head;
/** Accent face for small display bits (labels.af), else the pair's label/head. */
export const aface = (c: Ctx, k: Copy, fallback?: string): Face | undefined => (k.labels?.af ? faceOf(k.labels.af, 400) : fallback ? faceOf(fallback, 400) : undefined);

export interface TB {
  align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  /** headline size px */ head: number;
  ink?: string; muted?: string; accent?: string; kickerCol?: string;
  face?: Face; headLines?: number; subLines?: number; sub?: number; upper?: boolean; ls?: number;
  kicker?: 'text' | 'pill' | 'none'; pillBg?: string; pillFg?: string;
  cta?: 'pill' | 'text' | 'none'; ctaBg?: string; ctaFg?: string;
  noHead2?: boolean; noSub?: boolean; gap?: number; bgs?: string[]; lineH?: number;
  extra?: Item[];
}
/** Fitted text block (kicker, headline with *marked* words, head2, sub, extras, CTA) inside a box. */
export function tb(c: Ctx, k: Copy, b: Box, o: TB) {
  const u = c.u, pal = c.pal, al = o.align ?? 'left';
  const ink = o.ink ?? pal.ink, muted = o.muted ?? pal.muted, acc = o.accent ?? pal.accent;
  const bgs = o.bgs ?? [pal.bg, pal.bg2];
  const ax = al === 'center' ? b.x + b.w / 2 : al === 'right' ? b.x + b.w : b.x;
  const kSize = Math.max(o.head * 0.26, 2.2 * u);
  const subS = o.sub ?? Math.max(o.head * 0.34, 2.6 * u);
  return stack(c, b.x, b.w, b.y, b.y + b.h, [
    k.kicker && o.kicker !== 'none' && (o.kicker === 'pill'
      ? (kk: number) => pill(c, k.kicker!, { x: ax, y: 0, size: Math.max(kSize * kk, c.minFont), bg: o.pillBg ?? acc, color: o.pillFg ?? onColor(o.pillBg ?? acc), anchor: al, name: 'Kicker', maxW: b.w })
      : { s: k.kicker, size: kSize, role: 'label' as const, color: o.kickerCol ?? read(acc, bgs, 3.2), lines: 2, name: 'Kicker' }),
    { s: k.head, size: o.head, face: o.face ?? c.fp.head, color: ink, lines: o.headLines ?? 4, name: 'Headline', mark: acc, gap: 1.6, ...(o.upper ? { upper: true } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.lineH ? { lineH: o.lineH } : {}) },
    !o.noHead2 && { s: k.head2, size: o.head * 0.5, face: o.face ?? c.fp.head, color: read(acc, bgs, 3), lines: 2, name: 'Headline 2', gap: 1 },
    !o.noSub && { s: k.sub, size: subS, color: muted, lines: o.subLines ?? 4, name: 'Subheading', gap: 2 },
    ...(o.extra ?? []),
    k.cta && o.cta !== 'none' && (o.cta === 'text'
      ? { s: k.cta, size: Math.max(subS * 0.9, c.minFont), role: 'label' as const, color: read(acc, bgs, 4.5), lines: 1, name: 'Call to action', gap: 2.6 }
      : (kk: number) => pill(c, k.cta!, { x: ax, y: 0, size: Math.max(subS * 0.85 * kk, c.minFont), bg: o.ctaBg ?? acc, color: o.ctaFg ?? onColor(o.ctaBg ?? acc), anchor: al, name: 'Call to action', maxW: b.w })),
  ], { align: al, anchor: o.anchor ?? 'middle', gap: o.gap ?? 2 });
}

/** Single text line, hugging, returning the object. */
export function tx(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: { name?: string; align?: 'left' | 'center' | 'right'; role?: 'label' | 'body' | 'head' | 'num' | 'script'; face?: Face; lines?: number; ls?: number; upper?: boolean; lineH?: number; weight?: number } = {}): TextObj {
  return c.text(s ?? '', { x, y, w, size, color, name: o.name ?? 'Text', align: o.align ?? 'left', maxLines: o.lines ?? 1, ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper ? { upper: true } : {}), ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.weight ? { weight: o.weight } : {}) });
}
/** Vertically centre a text object on cy. */
export const vmid = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };

/** Items "a|b" split helper (title|detail). */
export const pair = (s: string): [string, string] => { const [a, b] = parts(s); return [a ?? '', b ?? '']; };

/** Brand (left) + handle (right) footer at the bottom margin. */
export function bottom(c: Ctx, k: Copy, o: { col?: string; mark?: string; x0?: number; x1?: number; y?: number; size?: number; noRight?: boolean } = {}): Obj[] {
  const F = fr(c);
  return foot(c, k, o.y ?? c.H - F.M * 0.8 - 2.2 * c.u, { ...o });
}

/* ---------------- drawings ---------------- */
/** Regular polygon / star points helper re-export. */
export const star = (cx: number, cy: number, r: number, n = 5, inner = 0.45) => pp(starPts(cx, cy, r, n, inner));
/** Jagged burst (comic "pow" shape) in a w × h box. */
export function burst(w: number, h: number, r: () => number, n = 16, depth = 0.22): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const k = i % 2 ? 1 - depth - r() * depth * 0.6 : 1 - r() * 0.06;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * k, h / 2 + Math.sin(a) * (h / 2) * k]);
  }
  return pp(pts);
}
/** Halftone dot field: dots shrink along x (or radially) — union of small discs. */
export function halftone(w: number, h: number, cell: number, mode: 'x' | 'y' | 'radial' = 'x', maxR = 0.46): string {
  let d = '';
  const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
    const x = i * cell + (j % 2 ? cell / 2 : 0), y = j * cell;
    if (x > w || y > h) continue;
    const t = mode === 'x' ? 1 - x / w : mode === 'y' ? 1 - y / h : 1 - Math.min(1, Math.hypot(x - w / 2, y - h / 2) / (Math.min(w, h) / 2));
    const rr = cell * maxR * t;
    if (rr < cell * 0.06) continue;
    d += disc(x, y, rr, 10);
  }
  return d;
}
/** Diagonal stripes clipped to a w × h box (parallelograms). */
export function diagStripes(w: number, h: number, n: number, ratio = 0.5, slope = 1): string {
  let d = '';
  const span = w + h * slope, step = span / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * step - h * slope, x1 = x0 + step * ratio;
    const poly: Pt[] = [[x0, h], [x1, h], [x1 + h * slope, 0], [x0 + h * slope, 0]];
    const cl = clipPoly(poly, w, h);
    if (cl.length > 2) d += pp(cl);
  }
  return d;
}
/** Sutherland–Hodgman clip of a polygon to [0,w]×[0,h]. */
export function clipPoly(pts: Pt[], w: number, h: number): Pt[] {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [(p) => p[0] >= 0, (a, b) => { const t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[0] <= w, (a, b) => { const t = (w - a[0]) / (b[0] - a[0]); return [w, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[1] >= 0, (a, b) => { const t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; }],
    [(p) => p[1] <= h, (a, b) => { const t = (h - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), h]; }],
  ];
  let out = pts;
  for (const [inside, cut] of edges) {
    const inp = out; out = [];
    for (let i = 0; i < inp.length; i++) {
      const a = inp[i]!, b = inp[(i + 1) % inp.length]!;
      if (inside(b)) { if (!inside(a)) out.push(cut(a, b)); out.push(b); } else if (inside(a)) out.push(cut(a, b));
    }
    if (!out.length) break;
  }
  return out;
}
/** Wavy band between two sine lines (70s groove), full width w, centre y, thickness t. */
export function wavyBand(w: number, y: number, t: number, amp: number, waves: number, phase = 0, n = 64): string {
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w, s = Math.sin((i / n) * Math.PI * 2 * waves + phase) * amp;
    top.push([x, y - t / 2 + s]); bot.push([x, y + t / 2 + s]);
  }
  return pp([...top, ...bot.reverse()]);
}
/** Ring (annulus) as one path. */
export const ringD = (cx: number, cy: number, r: number, t: number, n = 48) => pp(ellPts(cx, cy, r, r, 0, n)) + hole(ellPts(cx, cy, r - t, r - t, 0, n));
/** Arc band from a0 to a1 (radians) with outer radius r, thickness t. */
export function arcBand(cx: number, cy: number, r: number, t: number, a0: number, a1: number, n = 40): string {
  const o = ellPts(cx, cy, r, r, 0, n, a0, a1), i = ellPts(cx, cy, r - t, r - t, 0, n, a0, a1).reverse();
  return pp([...o, ...i]);
}
/** Perforated (postage-stamp) rectangle edge: rect with semicircle bites along all sides. */
export function stampD(w: number, h: number, r: number): string {
  const n = Math.max(3, Math.round(w / (r * 3.2))), m = Math.max(3, Math.round(h / (r * 3.2)));
  let d = pp(rectP(0, 0, w, h));
  for (let i = 0; i <= n; i++) { const x = (i / n) * w; d += hole(ellPts(x, 0, r, r, 0, 14)) + hole(ellPts(x, h, r, r, 0, 14)); }
  for (let j = 1; j < m; j++) { const y = (j / m) * h; d += hole(ellPts(0, y, r, r, 0, 14)) + hole(ellPts(w, y, r, r, 0, 14)); }
  return d;
}
/** Torn-paper rectangle (jagged top and bottom). */
export function tornRect(w: number, h: number, r: () => number, amp: number, step: number): string {
  const top: Pt[] = [], bot: Pt[] = [];
  for (let x = 0; x <= w + 0.1; x += step) { top.push([Math.min(x, w), amp * r()]); bot.push([Math.min(x, w), h - amp * r()]); }
  return pp([...top, ...bot.reverse()]);
}
/** Marble veins: a few smooth meandering strokes. */
export function veins(w: number, h: number, r: () => number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const pts: Pt[] = [];
    let x = r() * w * 0.4 - w * 0.1, y = r() * h;
    const ang = -0.6 + r() * 1.2;
    for (let s = 0; s < 22; s++) { pts.push([x, y]); x += (w / 16) * Math.cos(ang + Math.sin(s * 0.7 + i) * 0.5); y += (w / 16) * Math.sin(ang + Math.sin(s * 0.9 + i * 2) * 0.6); }
    d += thick(pts.map(([a, b]) => [Math.max(-5, Math.min(w + 5, a)), Math.max(-5, Math.min(h + 5, b))] as Pt), t * (0.4 + r()), false);
  }
  return d;
}
/** Pixel art from rows of '#' / '.' strings, cell size s. */
export function pixels(rows: string[], s: number, ch = '#'): string {
  let d = '';
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === ch) d += pp(rectP(i * s, j * s, s + 0.4, s + 0.4)); });
  return d;
}
/** Sunburst rays from a point (fan from a0 to a1). */
export function fan(cx: number, cy: number, r: number, n: number, a0: number, a1: number, fill = 0.5): string {
  let d = '';
  const step = (a1 - a0) / n;
  for (let i = 0; i < n; i++) {
    const a = a0 + i * step, b = a + step * fill;
    d += pp([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(b) * r, cy + Math.sin(b) * r]]);
  }
  return d;
}
/** Arrow (right-pointing) in w × h. */
export const arrowD = (w: number, h: number, shaft = 0.42, headW = 0.38) => pp([[0, h * (0.5 - shaft / 2)], [w * (1 - headW), h * (0.5 - shaft / 2)], [w * (1 - headW), 0], [w, h / 2], [w * (1 - headW), h], [w * (1 - headW), h * (0.5 + shaft / 2)], [0, h * (0.5 + shaft / 2)]]);
/** Dotted leader line (row of small discs). */
export function leader(w: number, r: number, gap: number): string {
  let d = '';
  for (let x = r; x < w - r; x += gap) d += disc(x, r, r, 8);
  return d;
}
/** Small grain specks for retro texture. */
export function grain(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += disc(r() * w, r() * h, s * (0.4 + r() * 0.8), 6);
  return d;
}
export const fmt = f1;
/** Card shadow preset. */
export const soft = (c: Ctx, a = 0.16) => ({ c: withAlpha('#000000', a), x: 0, y: c.u * 0.8, blur: c.u * 3 });
/** Choose the surface/ink combination that reads on a given fill. */
export const inkOn = (bg: string, pal: { ink: string; bg: string }) => (contrast(pal.ink, bg) >= 4.5 ? pal.ink : onColor(bg));
export { onColor as on };
export const isWide = (F: Fr) => F.wide;
export const sideBySide = (F: Fr) => F.wide;
