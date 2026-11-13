/**
 * W5-M helpers (NOT a layout module, never spread into LAYOUTS): own colour themes and type styles for decks, resumes,
 * report covers and newsletters; fitted text (re-uses W5-H `T` / `vs` read-only), small charts, decorative geometry and
 * the deck animation pass (staggered entrances ending by 45 % of the page + page transitions; 50 % rule via `done()`).
 * All geometry and colour systems are original.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import type { Palette } from '../palettes.ts';
import { T, vs, vmid, box, hr, frame, mix, withAlpha, contrast, read, onColor, faceOf, pp, rrect, hole, ellPts, type Pt } from './w5h-kit.ts';
import { E, an, loop, done } from './w5a-kit.ts';

export { T, vs, vmid, box, hr, frame, mix, withAlpha, contrast, read, onColor, faceOf, pp, rrect, hole, ellPts, E, an, loop, done };
export type { Pt };

export const r2 = (v: number) => Math.round(v * 100) / 100;
const n1 = (v: number) => String(Math.round(v * 10) / 10);
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const split = (s: string | undefined, sep = '|') => (s ?? '').split(sep).map((x) => x.trim());
export const bot = (o: Obj) => o.y + o.h;

import { THEMES, STYLES, themeDef, styleDef, type ThemeDef, type StyleDef } from './w5m-theme.ts';
export { THEMES, STYLES, themeDef, styleDef };
export type { ThemeDef, StyleDef };

/** Resolved theme for a template: colours + faces. */
export interface Th {
  bg: string; ink: string; mut: string; acc: string; accT: string; onAcc: string; acc2: string; onAcc2: string;
  soft: string; surf: string; line: string; dark: boolean;
  hf: Face; bf: Face; lf: Face; nf: Face; bb: Face;
}
export function th(c: Ctx, k: Copy, bgOverride?: string): Th {
  const t = themeDef(lab(k, 'th', 'paper-cobalt'));
  const s = styleDef(lab(k, 'st', 'sora'));
  const bg = bgOverride ?? t.bg;
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const ink = contrast(t.ink, bg) >= 4.6 ? t.ink : onColor(bg);
  const mut = contrast(t.mut, bg) >= 4.6 ? t.mut : read(mix(ink, bg, 0.3), bg);
  const soft = t.soft ?? mix(t.acc, bg, dark ? 0.82 : 0.86);
  const surf = t.surf ?? (dark ? mix(bg, '#ffffff', 0.07) : mix(bg, '#ffffff', 0.7));
  const hf = faceOf(s.hf, s.hw, { lineH: s.hf === 'anton' || s.hf === 'bebas-neue' ? 1.0 : 1.1 });
  const bf = faceOf(s.bf, 400, { lineH: 1.45 });
  const bb = faceOf(s.bf, 700, { lineH: 1.3 });
  const lf = faceOf(s.lf, s.lw, { ls: 0.14, upper: true, lineH: 1.25 });
  const nf = faceOf(s.nf ?? s.hf, s.nw ?? s.hw, { lineH: 1.0 });
  const onAcc = contrast(t.onAcc, t.acc) >= 4.6 ? t.onAcc : onColor(t.acc);
  const r: Th = { bg, ink, mut, acc: t.acc, accT: read(t.acc, bg, 4.6), onAcc, acc2: t.acc2, onAcc2: onColor(t.acc2), soft, surf, line: mix(ink, bg, 0.8), dark, hf, bf, lf, nf, bb };
  // palette-like override so shared helpers (frames, placeholders) follow the theme
  const pal: Palette = { id: t.id, name: t.id, dark, bg: t.bg, bg2: mix(t.bg, t.ink, 0.05), surface: surf, ink, muted: mut, accent: t.acc, onAccent: onAcc, accent2: t.acc2, onAccent2: r.onAcc2, deco: soft, tags: [] };
  (c as unknown as { pal: Palette }).pal = pal;
  if (!bgOverride && !c.page.objects.length) c.page.bg = { t: 'solid', c: bg };
  return r;
}
/** Same theme, re-derived for a panel colour (text colours that read on it). */
export function on(t: Th, bg: string): Th {
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const cands = [t.ink, t.bg, t.onAcc, t.onAcc2, '#ffffff', '#121212'];
  const ink = cands.find((x) => contrast(x, bg) >= 4.8) ?? cands.reduce((a, x) => (contrast(x, bg) > contrast(a, bg) ? x : a));
  const m0 = mix(ink, bg, 0.26);
  const mut = contrast(m0, bg) >= 4.8 ? m0 : ink;
  return { ...t, bg, ink, mut, dark, accT: read(t.acc, bg, 4.6), line: mix(ink, bg, 0.78), surf: dark ? mix(bg, '#ffffff', 0.08) : mix(bg, '#ffffff', 0.6), soft: mix(t.acc, bg, dark ? 0.8 : 0.85) };
}
export const inkOn = (bg: string, a = '#ffffff', b = '#141414') => (contrast(a, bg) >= contrast(b, bg) ? a : b);

/* ---------------- text shorthands ---------------- */
type Al = 'left' | 'center' | 'right' | 'justify';
/** Heading. size in px. */
export const H = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.ink, o: { lines?: number; align?: Al; name?: string; face?: Face; maxH?: number } = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.hf, lines: o.lines ?? 3, align: o.align ?? 'left', name: o.name ?? 'Heading', ...(o.maxH ? { maxH: o.maxH } : {}) });
export const B = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.mut, o: { lines?: number; align?: Al; name?: string; face?: Face; maxH?: number } = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.bf, lines: o.lines ?? 6, align: o.align ?? 'left', name: o.name ?? 'Body', ...(o.maxH ? { maxH: o.maxH } : {}) });
export const L = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.accT, o: { lines?: number; align?: Al; name?: string; face?: Face } = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.lf, lines: o.lines ?? 1, align: o.align ?? 'left', name: o.name ?? 'Label' });

/* ---------------- shapes ---------------- */
export const rr = (c: Ctx, x: number, y: number, w: number, h: number, fill: string | Fill, name: string, radius = 0, extra: Partial<ShapeObj> = {}) =>
  c.rect(x, y, w, h, fill, name, { ...(radius ? { radius } : {}), ...extra });
export const ring = (c: Ctx, cx: number, cy: number, r: number, col: string, sw: number, name = 'Ring', extra: Partial<ShapeObj> = {}) =>
  c.ellipse(cx - r, cy - r, 2 * r, 2 * r, { t: 'none' }, name, { stroke: { c: col, w: sw }, ...extra });
export const softShadow = (c: Ctx, a = 0.12): Partial<ShapeObj> => ({ shadow: { c: withAlpha('#0b1020', a), x: 0, y: 0.6 * c.u, blur: 2.4 * c.u } });
export const hardShadow = (c: Ctx, col: string, d = 0.9): Partial<ShapeObj> => ({ shadow: { c: col, x: d * c.u, y: d * c.u, blur: 0 } });

/** Arc band path (donut segment) from a0 to a1 (degrees, 0 = top, clockwise) in a box of 2R. */
export function arcD(R: number, t: number, a0: number, a1: number): string {
  const pts = (r: number, from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) - 90) * Math.PI / 180;
    return [R + r * Math.cos(a), R + r * Math.sin(a)] as Pt;
  });
  const n = Math.max(6, Math.round(Math.abs(a1 - a0) / 4));
  const outer = pts(R, a0, a1, n), inner = pts(R - t, a1, a0, n);
  return pp([...outer, ...inner]);
}
/** Donut gauge: track + value arc + centred label. */
export function donut(c: Ctx, t: Th, cx: number, cy: number, R: number, frac: number, col: string, label: string, o: { track?: string; th?: number; size?: number } = {}) {
  const tk = o.th ?? R * 0.22;
  const tr = c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, tk, 0, 359.9), o.track ?? t.line, 'Gauge track');
  const v = c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, tk, 0, Math.max(4, Math.min(359.9, frac * 360))), col, 'Gauge value');
  const tx = vmid(H(c, t, label, cx - R, 0, 2 * R, o.size ?? R * 0.5, t.ink, { lines: 1, align: 'center', name: 'Gauge label', face: t.nf }), cy);
  return [tr, v, tx];
}
/** Vertical bar chart with category labels and value labels; `hi` = highlighted bar. */
export function bars(c: Ctx, t: Th, x: number, y: number, w: number, h: number, vals: number[], cats: string[], o: { col?: string; dim?: string; hi?: number; size?: number; fmt?: (v: number) => string; radius?: number; gap?: number; axis?: boolean } = {}) {
  const u = c.u, n = vals.length, max = Math.max(...vals) * 1.08;
  const size = o.size ?? 2.3 * u;
  const labH = size * 1.6, valH = size * 1.5;
  const gap = o.gap ?? 0.45;
  const bw = w / (n + (n - 1) * gap);
  const out: Obj[] = [];
  const base = y + h - labH;
  if (o.axis !== false) out.push(hr(c, x, base, w, t.line, Math.max(2, 0.15 * u), 'Chart axis'));
  vals.forEach((v, i) => {
    const bx = x + i * bw * (1 + gap);
    const bh = Math.max(0.6 * u, ((base - y - valH) * v) / max);
    const hi = o.hi === undefined ? true : o.hi === i;
    out.push(c.rect(bx, base - bh, bw, bh, hi ? (o.col ?? t.acc) : (o.dim ?? mix(o.col ?? t.acc, t.bg, 0.6)), 'Chart bar', { radius: o.radius ?? Math.min(bw * 0.18, u) }));
    out.push(T(c, o.fmt ? o.fmt(v) : String(v), bx - bw * 0.3, base - bh - valH, bw * 1.6, size, t.ink, { face: t.bb, lines: 1, align: 'center', name: 'Bar value' }));
    out.push(T(c, cats[i] ?? '', bx - bw * 0.3, base + size * 0.35, bw * 1.6, size, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Bar label' }));
  });
  return out;
}
/** Horizontal bars (label left, bar, value right). */
export function hbars(c: Ctx, t: Th, x: number, y: number, w: number, rows: [string, number][], o: { col?: string; size?: number; rowH?: number; track?: string; labelW?: number; fmt?: (v: number) => string } = {}) {
  const u = c.u, size = o.size ?? 2.4 * u, rh = o.rowH ?? size * 2.6, lw = o.labelW ?? w * 0.3;
  const max = Math.max(...rows.map((r) => r[1]));
  const out: Obj[] = [];
  rows.forEach(([l, v], i) => {
    const yy = y + i * rh;
    out.push(vmid(T(c, l, x, yy, lw - u, size, t.ink, { face: t.bf, lines: 1, name: 'Bar label' }), yy + rh / 2));
    const bw = w - lw - 6 * u;
    out.push(c.rect(x + lw, yy + rh * 0.3, bw, rh * 0.4, o.track ?? t.line, 'Bar track', { radius: rh * 0.2 }));
    out.push(c.rect(x + lw, yy + rh * 0.3, Math.max(rh * 0.4, (bw * v) / max), rh * 0.4, o.col ?? t.acc, 'Bar', { radius: rh * 0.2 }));
    out.push(vmid(T(c, o.fmt ? o.fmt(v) : String(v), x + w - 5.4 * u, yy, 5.4 * u, size, t.ink, { face: t.bb, lines: 1, align: 'right', name: 'Bar value' }), yy + rh / 2));
  });
  return out;
}
/** Line chart (area + line + dots) without axis labels. */
export function lineChart(c: Ctx, t: Th, x: number, y: number, w: number, h: number, vals: number[], col: string, o: { area?: boolean; dots?: boolean; sw?: number } = {}) {
  const max = Math.max(...vals), min = Math.min(...vals) * 0.8;
  const pts = vals.map((v, i) => [(w * i) / (vals.length - 1), h - ((v - min) / (max - min || 1)) * h * 0.9] as Pt);
  const out: Obj[] = [];
  if (o.area !== false) out.push(c.path(x, y, w, h, pp([...pts, [w, h], [0, h]]), withAlpha(col, 0.18), 'Chart area'));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join('');
  out.push(c.path(x, y, w, h, d, { t: 'none' }, 'Chart line', { stroke: { c: col, w: o.sw ?? 0.45 * c.u, cap: 'round', join: 'round' } }));
  if (o.dots !== false) pts.forEach((p) => out.push(c.circle(x + p[0], y + p[1], 0.7 * c.u, col, 'Chart dot')));
  return out;
}

/* ---------------- decorative geometry ---------------- */
export function blobD(w: number, h: number, r: () => number, n = 8, j = 0.18): string {
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2;
    return [w / 2 + (Math.cos(a) * w * k) / 2, h / 2 + (Math.sin(a) * h * k) / 2];
  });
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, p3 = pts[(i + 2) % n]!;
    if (!i) d += `M${n1(p1[0])} ${n1(p1[1])}`;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${n1(c1[0])} ${n1(c1[1])} ${n1(c2[0])} ${n1(c2[1])} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d + 'Z';
}
/** Dot grid (circles as one path). */
export function dotsD(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) d += `M${n1(x - r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2 * r)} 0Z`;
  return d;
}
/** Halftone: dot radius grows along x (0..1 ramp). */
export function halftoneD(w: number, h: number, step: number, rMax: number, dir: 'x' | 'y' | 'xy' = 'x'): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
    const k = dir === 'x' ? x / w : dir === 'y' ? y / h : (x / w + y / h) / 2;
    const r = rMax * k * k;
    if (r < 0.6) continue;
    d += `M${n1(x - r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2 * r)} 0Z`;
  }
  return d;
}
/** Parallel wave lines (stroke path). */
export function wavesD(w: number, h: number, n: number, amp: number, k: number, ph = 0): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const y0 = (h * (i + 0.5)) / n;
    for (let s = 0; s <= 48; s++) {
      const x = (w * s) / 48, y = y0 + Math.sin((x / w) * Math.PI * 2 * k + ph + i * 0.35) * amp;
      d += `${s ? 'L' : 'M'}${n1(x)} ${n1(y)}`;
    }
  }
  return d;
}
/** Concentric contour rings around (cx, cy), slightly wobbly (stroke path). */
export function contoursD(w: number, h: number, cx: number, cy: number, n: number, step: number, r: () => number): string {
  let d = '';
  const ph = r() * 6;
  for (let i = 1; i <= n; i++) {
    const R = i * step;
    for (let s = 0; s <= 64; s++) {
      const a = (s / 64) * Math.PI * 2;
      const k = 1 + 0.08 * Math.sin(a * 3 + ph + i * 0.4) + 0.05 * Math.sin(a * 5 - ph);
      const x = Math.max(0, Math.min(w, cx + Math.cos(a) * R * k)), y = Math.max(0, Math.min(h, cy + Math.sin(a) * R * k * 0.85));
      d += `${s ? 'L' : 'M'}${n1(x)} ${n1(y)}`;
    }
  }
  return d;
}
export const quarterD = (s: number, at: 'tl' | 'tr' | 'bl' | 'br') => {
  const m: Record<string, string> = { tl: `M0 0H${s}A${s} ${s} 0 0 1 0 ${s}Z`, tr: `M${s} 0V${s}A${s} ${s} 0 0 1 0 0Z`, bl: `M0 ${s}V0A${s} ${s} 0 0 1 ${s} ${s}Z`, br: `M${s} ${s}H0A${s} ${s} 0 0 1 ${s} 0Z` };
  return m[at]!;
};
export const halfD = (w: number, h: number) => `M0 ${n1(h)}A${n1(w / 2)} ${n1(h)} 0 0 1 ${n1(w)} ${n1(h)}Z`;
export const archD = (w: number, h: number) => `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
export const triD = (w: number, h: number) => `M0 ${n1(h)}L${n1(w / 2)} 0L${n1(w)} ${n1(h)}Z`;
export const plusD = (s: number, t: number) => `M${n1((s - t) / 2)} 0H${n1((s + t) / 2)}V${n1((s - t) / 2)}H${n1(s)}V${n1((s + t) / 2)}H${n1((s + t) / 2)}V${n1(s)}H${n1((s - t) / 2)}V${n1((s + t) / 2)}H0V${n1((s - t) / 2)}H${n1((s - t) / 2)}Z`;

/** Initials monogram from a name. */
export const initials = (s: string) => s.replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).filter(Boolean).map((w) => w[0]!.toUpperCase()).slice(0, 2).join('');

/* ---------------- deck animation ---------------- */
const TR = ['dissolve', 'slide', 'push', 'zoom', 'wipe'];
/**
 * Staggered entrances for every slide: page-covering shapes and layers named like `still` stay put, the rest enter in
 * reading order (row bands) ending by 45 % of the page; headings rise, numbers pop, bars rise, photos fade/pan.
 * Pages after the first get a transition (`tr` or cycled). Then `done()` enforces the 50 % rule.
 */
export function deckAnim(c: Ctx, o: { tr?: string; ms?: number; still?: RegExp; head?: string; pulse?: RegExp } = {}) {
  const u = c.u;
  c.pages.forEach((p, pi) => {
    const D = p.durationMs ?? (pi === 0 ? 5000 : o.ms ?? 6000);
    p.durationMs = D;
    if (pi > 0) p.transition = { type: o.tr ?? TR[pi % TR.length]!, ms: 700 };
    const t0 = pi > 0 ? 500 : 150;
    const movers = p.objects.filter((ob) => !(ob.w >= c.W * 0.9 && ob.h >= c.H * 0.9) && !(o.still && o.still.test(ob.name ?? '')));
    const band = (ob: Obj) => Math.round(ob.y / (9 * u)) * 1000 + Math.round(ob.x / (12 * u));
    const keys = [...new Set(movers.map(band))].sort((a, b) => a - b);
    const end = D * 0.45;
    const step = keys.length > 1 ? Math.min(260, (end - t0 - 800) / (keys.length - 1)) : 0;
    for (const ob of movers) {
      const nm = ob.name ?? '';
      const type = /Chart bar|^Bar$/.test(nm) ? 'rise'
        : /value|Stat number|Number|Gauge/i.test(nm) ? 'pop'
        : ob.type === 'image' || /Frame|Photo/.test(nm) ? (pi % 2 ? 'pan-right' : 'fade')
        : ob.type === 'text' ? (ob.h > 4.5 * u ? (o.head ?? 'rise') : 'fade')
        : /Icon/.test(nm) ? 'pop' : 'fade';
      const ms = type === 'pop' ? 550 : type === 'fade' ? 600 : 750;
      const i = keys.indexOf(band(ob));
      const emph = o.pulse && o.pulse.test(nm) ? loop('pulse', 1800) : undefined;
      an(ob, E(type, Math.max(0, Math.min(end - ms, t0 + i * step)), ms), emph);
    }
  });
  done(c);
}
