/**
 * W4-C helpers for the w4c-* document & business layouts (decks, resumes, cards, letterheads, invoices, reports,
 * newsletters, newspapers, infographics). Not a layout module: NOT registered in LAYOUTS.
 * All drawings are original geometry written for ShobFree Art.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox, lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast, mix, withAlpha, luminance } from '../color.ts';
import type { Palette } from '../palettes.ts';
import { pp, hole, ellPts, rrect, disc, thick, type Pt } from './w4a-kit.ts';
import * as K from './social2kit.ts';

export { pp, hole, ellPts, rrect, disc, thick, K, lin, mix, withAlpha };
export type { Pt };

/* ---------------- copy helpers ---------------- */
/** Split "a|b|c". */
export const P = (s: string | undefined) => (s ?? '').split('|').map((x) => x.trim());
export const lab = (k: Copy, key: string, dflt: string) => k.labels?.[key] ?? dflt;
export const initials = (s: string) => s.replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/, '').split(/[\s&-]+/).filter((w) => /\p{L}/u.test(w)).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

/** Contact rows (icon + text). */
export function contacts(k: Copy, withPlace = true): { icon: string; text: string }[] {
  return [
    k.phone && { icon: 'lucide:phone', text: k.phone },
    k.email && { icon: 'lucide:mail', text: k.email },
    k.web && { icon: 'lucide:globe', text: k.web },
    withPlace && k.place && { icon: 'lucide:map-pin', text: k.place },
  ].filter(Boolean) as { icon: string; text: string }[];
}

/* ---------------- colour helpers ---------------- */
/** Black or white, whichever contrasts more on bg. */
export const onColor = (bg: string, a = '#ffffff', b = '#15161a') => (contrast(a, bg) >= contrast(b, bg) ? a : b);
/** Darken/lighten col until it reaches `need` contrast on bg. */
export function readable(col: string, bg: string, need = 4.6): string {
  const dark = luminance(bg) > 0.4;
  let x = col;
  for (let i = 0; i < 14 && contrast(x, bg) < need; i++) x = mix(x, dark ? '#000000' : '#ffffff', 0.16);
  return x;
}
/** White-paper version of a palette (dark palettes keep their hues as accents). */
export function paper(p: Palette): Palette {
  if (!p.dark) return p;
  return { ...p, dark: false, bg: '#ffffff', bg2: '#f5f5f3', surface: '#f4f4f2', ink: '#16181d', muted: '#4b5058', accent: p.bg, onAccent: p.ink, accent2: p.accent, onAccent2: p.onAccent, deco: '#e9e8e4' };
}
/** A strong "brand" colour of the palette (usable as a band with white/black text on it). */
export const brandCol = (p: Palette) => (p.dark ? p.bg : p.accent);

/* ---------------- money ---------------- */
export function usd(n: number, cur = '$', dec = 2): string {
  const neg = n < 0;
  const s = Math.abs(n).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + cur + s;
}
export const num = (s: string | undefined) => Number((s ?? '').replace(/[^\d.\-]/g, '')) || 0;

/* ---------------- text helpers ---------------- */
export function vc(t: TextObj, cy: number): TextObj { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; }
export const bottom = (o: Obj | Obj[]) => { const b = Array.isArray(o) ? bbox(o) : o; return b.y + b.h; };

/** Icon + text row; returns objects and bottom. */
export function iconLine(c: Ctx, icon: string, text: string, x: number, y: number, w: number, size: number, col: string, iconCol: string, o: { maxLines?: number; name?: string } = {}): Obj[] {
  const s = size * 1.05;
  const t = c.text(text, { x: x + s * 1.6, y, w: w - s * 1.6, size, name: o.name ?? 'Contact', color: col, maxLines: o.maxLines ?? 1 });
  const ic = c.icon(icon, x, t.y + Math.min(t.h, size * 1.35) / 2 - s / 2, s, iconCol, 'Contact icon');
  return [ic, t];
}

/** Vertical list of contacts (icon rows) from y; returns objects. */
export function contactList(c: Ctx, rows: { icon: string; text: string }[], x: number, y: number, w: number, size: number, col: string, iconCol: string, gap = size * 0.55): Obj[] {
  const out: Obj[] = [];
  let yy = y;
  for (const r of rows) {
    const g = iconLine(c, r.icon, r.text, x, yy, w, size, col, iconCol);
    out.push(...g);
    yy = bottom(g) + gap;
  }
  return out;
}

/** Small tracked label. */
export function tag(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, align: TextObj['align'] = 'left', name = 'Label'): TextObj {
  return c.text(s, { x, y, w, size, role: 'label', name, color: col, align, maxLines: 1 });
}

/** Paragraph (body text). */
export function para(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, o: { maxLines?: number; maxH?: number; align?: TextObj['align']; name?: string; lineH?: number } = {}): TextObj {
  return c.text(s, { x, y, w, size, name: o.name ?? 'Body text', color: col, align: o.align ?? 'left', ...(o.maxLines ? { maxLines: o.maxLines } : {}), ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.lineH ? { lineH: o.lineH } : {}) });
}

/* ---------------- marks & shapes ---------------- */
/** Logo mark: shape + initials or icon. */
export function logo(c: Ctx, x: number, y: number, s: number, o: { kind?: 'circle' | 'square' | 'hex' | 'diamond' | 'ring' | 'leaf'; bg: string; fg: string; icon?: string; text?: string; name?: string }): Obj[] {
  const kind = o.kind ?? 'circle';
  const n = o.name ?? 'Logo';
  const out: Obj[] = [];
  if (kind === 'circle') out.push(c.circle(x + s / 2, y + s / 2, s / 2, o.bg, `${n} shape`));
  else if (kind === 'square') out.push(c.rect(x, y, s, s, o.bg, `${n} shape`, { radius: s * 0.22 }));
  else if (kind === 'hex') out.push(c.path(x, y, s, s, pp(ellPts(s / 2, s / 2, s / 2, s / 2, Math.PI / 6, 6)), o.bg, `${n} shape`));
  else if (kind === 'diamond') out.push(c.path(x, y, s, s, pp([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]), o.bg, `${n} shape`));
  else if (kind === 'leaf') out.push(c.path(x, y, s, s, `M0 ${s}C0 ${s * 0.4} ${s * 0.4} 0 ${s} 0C${s} ${s * 0.6} ${s * 0.6} ${s} 0 ${s}Z`, o.bg, `${n} shape`));
  else out.push(c.path(x, y, s, s, pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 40)) + hole(ellPts(s / 2, s / 2, s * 0.42, s * 0.42, 0, 40)), o.bg, `${n} shape`));
  const fg = kind === 'ring' ? o.bg : o.fg;
  const inner = kind === 'diamond' ? 0.42 : kind === 'hex' ? 0.46 : 0.5;
  if (o.icon) out.push(c.icon(o.icon, x + s * (1 - inner) / 2, y + s * (1 - inner) / 2, s * inner, fg, `${n} icon`));
  else if (o.text) {
    const t = c.text(o.text, { x: x + s * 0.12, y: 0, w: s * 0.76, size: s * (o.text.length > 2 ? 0.28 : 0.38), role: 'head', name: `${n} initials`, color: fg, align: 'center', maxLines: 1, minSize: 1 });
    vc(t, y + s / 2);
    out.push(t);
  }
  return out;
}

/** Brand lockup: logo mark + brand name (+ optional tagline) left aligned at (x, y). Returns objects. */
export function lockup(c: Ctx, k: Copy, x: number, y: number, s: number, o: { ink: string; muted: string; markBg: string; markFg: string; kind?: 'circle' | 'square' | 'hex' | 'diamond' | 'ring' | 'leaf'; maxW?: number; tagline?: string; align?: 'left' | 'right' }): Obj[] {
  const maxW = o.maxW ?? c.W * 0.5;
  const tx = o.align === 'right' ? x - maxW : x + s * 1.3;
  const name = c.text(k.brand ?? '', { x: tx, y: 0, w: maxW - s * 1.3, size: s * 0.52, role: 'head', name: 'Brand', color: o.ink, maxLines: 1, align: o.align ?? 'left' });
  const tl = o.tagline ? c.text(o.tagline, { x: tx, y: 0, w: maxW - s * 1.3, size: Math.max(s * 0.24, c.minFont), role: 'label', name: 'Tagline', color: o.muted, maxLines: 2, align: o.align ?? 'left' }) : null;
  const th = name.h + (tl ? tl.h + s * 0.08 : 0);
  name.y = y + s / 2 - th / 2;
  if (tl) tl.y = name.y + name.h + s * 0.08;
  if (o.align === 'right') {
    c.hug(name); if (tl) c.hug(tl);
    const right = Math.min(name.x, tl ? tl.x : Infinity);
    const mk = logo(c, right - s * 1.3, y, s, { kind: o.kind, bg: o.markBg, fg: o.markFg, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
    return [...mk, name, ...(tl ? [tl] : [])];
  }
  const mk = logo(c, x, y, s, { kind: o.kind, bg: o.markBg, fg: o.markFg, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  return [...mk, name, ...(tl ? [tl] : [])];
}

/** Diagonal hatch lines in a w x h box. */
export function hatchD(w: number, h: number, gap: number, t: number): string {
  let d = '';
  for (let x = -h; x < w; x += gap) d += pp([[x, h], [x + t, h], [x + t + h, 0], [x + h, 0]]);
  return d;
}
/** Dot grid. */
export function dotsD(w: number, h: number, gap: number, r: number): string {
  let d = '';
  for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) d += disc(x, y, r, 10);
  return d;
}
/** Donut arc (0..1 of the circle from 12 o'clock). */
export function arc(s: number, t: number, from: number, to: number): string {
  if (to - from >= 0.999) return pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 60)) + hole(ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 60));
  return K.arcSector(s, s, t, from * 360 - 90, to * 360 - 90);
}
/** Concentric circles outline. */
export function ringsD(s: number, n: number, t: number): string {
  let d = '';
  for (let i = 1; i <= n; i++) { const r = (s / 2) * (i / n); d += pp(ellPts(s / 2, s / 2, r, r, 0, 48)) + hole(ellPts(s / 2, s / 2, r - t, r - t, 0, 48)); }
  return d;
}
/** Simple wave band (top edge waves), fills to the bottom. */
export function waveD(w: number, h: number, amp: number, waves = 1.5, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 48; i++) { const x = (i / 48) * w; pts.push([x, amp + Math.sin((i / 48) * waves * Math.PI * 2 + phase) * amp]); }
  return pp([...pts, [w, h], [0, h]]);
}

/* ---------------- charts ---------------- */
/** Vertical bar chart with value labels and category labels. vals in data units. Returns objects. */
export function bars(c: Ctx, x: number, y: number, w: number, h: number, data: { l: string; v: number; s?: string }[], o: { col: string; hi?: string; hiIndex?: number; ink: string; muted: string; grid?: string; size: number; radius?: number }): Obj[] {
  const out: Obj[] = [];
  const max = Math.max(...data.map((d) => d.v)) * 1.12 || 1;
  const n = data.length, gw = w / n, bw = gw * 0.56;
  const labH = o.size * 1.6, valH = o.size * 1.5;
  const ch = h - labH - valH;
  if (o.grid) for (let i = 0; i <= 3; i++) out.push(c.rect(x, y + valH + ch - (ch * i) / 3, w, Math.max(1, o.size * 0.06), o.grid, 'Grid line'));
  data.forEach((d, i) => {
    const bh = Math.max(o.size * 0.4, (d.v / max) * ch);
    const bx = x + i * gw + (gw - bw) / 2, by = y + valH + ch - bh;
    const col = i === (o.hiIndex ?? -1) ? o.hi ?? o.col : o.col;
    out.push(c.rect(bx, by, bw, bh, col, 'Bar', { radius: o.radius ?? Math.min(bw * 0.12, o.size * 0.4) }));
    out.push(c.text(d.s ?? String(d.v), { x: x + i * gw, y: by - valH * 0.95, w: gw, size: o.size, role: 'head', name: 'Bar value', color: o.ink, align: 'center', maxLines: 1 }));
    out.push(c.text(d.l, { x: x + i * gw, y: y + valH + ch + o.size * 0.35, w: gw, size: o.size * 0.86, name: 'Bar label', color: o.muted, align: 'center', maxLines: 1 }));
  });
  return out;
}
/** Horizontal bars: label left, bar, value right. */
export function hbars(c: Ctx, x: number, y: number, w: number, data: { l: string; v: number; s?: string }[], o: { col: string; track: string; ink: string; muted: string; size: number; gap?: number; labelW?: number }): Obj[] {
  const out: Obj[] = [];
  const max = Math.max(...data.map((d) => d.v)) || 1;
  const lw = o.labelW ?? w * 0.32, vw = o.size * 4.2, bw = w - lw - vw - o.size;
  let yy = y;
  for (const d of data) {
    const t = c.text(d.l, { x, y: yy, w: lw - o.size * 0.6, size: o.size, name: 'Bar label', color: o.ink, maxLines: 1 });
    const cy = t.y + t.h / 2, bh = o.size * 0.95;
    out.push(c.rect(x + lw, cy - bh / 2, bw, bh, o.track, 'Bar track', { radius: bh / 2 }));
    out.push(c.rect(x + lw, cy - bh / 2, Math.max(bh, (d.v / max) * bw), bh, o.col, 'Bar', { radius: bh / 2 }));
    out.push(t, c.text(d.s ?? String(d.v), { x: x + w - vw, y: yy, w: vw, size: o.size, role: 'head', name: 'Bar value', color: o.ink, align: 'right', maxLines: 1 }));
    yy = t.y + t.h + (o.gap ?? o.size * 0.9);
  }
  return out;
}
/** Donut chart with segments (values sum to anything). */
export function donut(c: Ctx, cx: number, cy: number, s: number, t: number, vals: number[], cols: string[], name = 'Donut'): Obj[] {
  const sum = vals.reduce((a, b) => a + b, 0) || 1;
  let a0 = 0;
  const out: Obj[] = [];
  vals.forEach((v, i) => {
    const a1 = a0 + v / sum;
    const gap = vals.length > 1 ? 0.006 : 0;
    out.push(c.path(cx - s / 2, cy - s / 2, s, s, arc(s, t, a0 + gap, a1 - gap), cols[i % cols.length]!, `${name} segment`));
    a0 = a1;
  });
  return out;
}
/** Line chart (thick polyline + soft area). vals 0..1. */
export function lineArea(c: Ctx, x: number, y: number, w: number, h: number, vals: number[], col: string, t: number, areaAlpha = 0.16): Obj[] {
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - v * h] as Pt);
  return [
    c.path(x, y, w, h, pp([[0, h], ...pts, [w, h]]), withAlpha(col, areaAlpha), 'Chart area'),
    c.path(x, y, w, h, thick(pts, t), col, 'Chart line'),
    ...pts.map((p) => c.circle(x + p[0], y + p[1], t * 1.4, col, 'Chart point')),
  ];
}

/** Background photo or fallback fill; returns true if a photo was used. */
export function photoOr(c: Ctx, x: number, y: number, w: number, h: number, hint: string | undefined, fallback: string): boolean {
  const ph = hint && hint !== 'none' ? c.photoBg(x, y, w, h, hint) : undefined;
  if (!ph) { c.rect(x, y, w, h, fallback, 'Photo fallback'); return false; }
  return true;
}
