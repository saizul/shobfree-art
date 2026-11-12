/** WP13-B helpers for the marketing3* layouts (NOT registered as layouts). */
import type { Obj, TextObj } from '@art/schema';
import { hasBangla } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha } from '../color.ts';
import type { Palette } from '../palettes.ts';

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
type Pt = [number, number];
export const poly = (pts: Pt[]) => `M${pts.map((p) => P(p[0], p[1])).join('L')}Z`;
export const circ = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
export const circHole = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;

/* ---------------- numbers ---------------- */
const BN = '০১২৩৪৫৬৭৮৯';
export const toLatin = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));
export const toBn = (s: string) => s.replace(/\d/g, (d) => BN[Number(d)]!);
export const num = (s: string | undefined) => Number(toLatin(s ?? '').replace(/[^\d.]/g, '')) || 0;
/** Indian grouping (1,23,456) with optional Bangla digits. */
export function money(n: number, bn = false, dec = 0): string {
  const neg = n < 0; n = Math.abs(n);
  const [i, d] = n.toFixed(dec).split('.');
  const last3 = i!.slice(-3), rest = i!.slice(0, -3);
  const s = (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' : '') + last3 + (d ? '.' + d : '');
  const out = (neg ? '-' : '') + s;
  return bn ? toBn(out) : out;
}
export const isBn = (k: Copy) => hasBangla([k.head, k.brand, k.name].filter(Boolean).join(' '));
export const parts = (s: string) => s.split('|').map((x) => x.trim());

/* ---------------- art ---------------- */
export function hexD(w: number, h: number, flat = false): string {
  const pts: Pt[] = [];
  for (let i = 0; i < 6; i++) {
    const a = ((flat ? 0 : 30) + i * 60) * Math.PI / 180;
    pts.push([w / 2 + Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]);
  }
  return poly(pts);
}
/** Lightning bolt. */
export const boltD = (w: number, h: number) => poly([[w * 0.58, 0], [w * 0.08, h * 0.56], [w * 0.44, h * 0.56], [w * 0.3, h], [w * 0.92, h * 0.38], [w * 0.54, h * 0.38], [w * 0.74, 0]]);
/** Rectangle with scalloped (stamp) edges: bumps of radius r along every side. */
export function stampRect(w: number, h: number, r: number): string {
  const nx = Math.max(2, Math.round(w / (r * 2.6))), ny = Math.max(2, Math.round(h / (r * 2.6)));
  const sx = w / nx, sy = h / ny;
  let d = `M${P(0, 0)}`;
  for (let i = 0; i < nx; i++) d += `L${P(i * sx + sx / 2 - r, 0)}A${f(r)} ${f(r)} 0 0 0 ${P(i * sx + sx / 2 + r, 0)}`;
  d += `L${P(w, 0)}`;
  for (let i = 0; i < ny; i++) d += `L${P(w, i * sy + sy / 2 - r)}A${f(r)} ${f(r)} 0 0 0 ${P(w, i * sy + sy / 2 + r)}`;
  d += `L${P(w, h)}`;
  for (let i = nx - 1; i >= 0; i--) d += `L${P(i * sx + sx / 2 + r, h)}A${f(r)} ${f(r)} 0 0 0 ${P(i * sx + sx / 2 - r, h)}`;
  d += `L${P(0, h)}`;
  for (let i = ny - 1; i >= 0; i--) d += `L${P(0, i * sy + sy / 2 + r)}A${f(r)} ${f(r)} 0 0 0 ${P(0, i * sy + sy / 2 - r)}`;
  return d + 'Z';
}
/** Gift bow (two loops + knot + tails) in a w x h box. */
export function bowD(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.42;
  const loopL = `M${P(cx, cy)}C${P(cx - w * 0.18, cy - h * 0.5)} ${P(cx - w * 0.52, cy - h * 0.34)} ${P(cx - w * 0.44, cy + h * 0.02)}C${P(cx - w * 0.38, cy + h * 0.26)} ${P(cx - w * 0.14, cy + h * 0.14)} ${P(cx, cy)}Z`;
  const loopR = `M${P(cx, cy)}C${P(cx + w * 0.14, cy + h * 0.14)} ${P(cx + w * 0.38, cy + h * 0.26)} ${P(cx + w * 0.44, cy + h * 0.02)}C${P(cx + w * 0.52, cy - h * 0.34)} ${P(cx + w * 0.18, cy - h * 0.5)} ${P(cx, cy)}Z`;
  const tails = poly([[cx - w * 0.05, cy], [cx - w * 0.3, h], [cx - w * 0.2, h * 0.9], [cx - w * 0.12, h * 0.98], [cx, cy + h * 0.05]]) + poly([[cx + w * 0.05, cy], [cx, cy + h * 0.05], [cx + w * 0.12, h * 0.98], [cx + w * 0.2, h * 0.9], [cx + w * 0.3, h]]);
  return loopL + loopR + tails + circ(cx, cy, w * 0.07);
}
/** Dotted leader (row of small dots) from x0 to x1 (box space). */
export function dotsD(w: number, r: number, gap: number): string {
  let d = '';
  for (let x = r; x < w - r; x += 2 * r + gap) d += circ(x, r, r);
  return d;
}
/** Wave top edge: area under a sine wave filling the box. */
export function waveFill(w: number, h: number, amp: number, waves = 1.5, phase = 0): string {
  const n = 40;
  let d = `M${P(0, h)}`;
  for (let i = 0; i <= n; i++) { const x = (i / n) * w; d += `L${P(x, amp + Math.sin((i / n) * waves * Math.PI * 2 + phase) * amp)}`; }
  return d + `L${P(w, h)}Z`;
}
/** Concentric rings (outline) in a box. */
export function ringsD(w: number, h: number, n: number, t: number): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let i = 0; i < n; i++) { const r = R - i * (R / n); if (r - t <= 0) break; d += circ(cx, cy, r) + circHole(cx, cy, r - t); }
  return d;
}
/** Quarter-circle (pie) in the box, corner = 0 tl, 1 tr, 2 br, 3 bl (the arc's centre). */
export function quarterD(s: number, corner: 0 | 1 | 2 | 3): string {
  const [cx, cy] = ([[0, 0], [s, 0], [s, s], [0, s]] as Pt[])[corner]!;
  const a: Pt = corner === 0 ? [s, 0] : corner === 1 ? [s, s] : corner === 2 ? [0, s] : [0, 0];
  const b: Pt = corner === 0 ? [0, s] : corner === 1 ? [0, 0] : corner === 2 ? [s, 0] : [s, s];
  return `M${P(cx, cy)}L${P(a[0], a[1])}A${f(s)} ${f(s)} 0 0 1 ${P(b[0], b[1])}Z`;
}
/** Half circle (flat side down) in a w x w/2 box. */
export const halfD = (w: number) => `M0 ${f(w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(w)} ${f(w / 2)}Z`;
/** Leaf (two arcs). */
export const leafD = (w: number, h: number) => `M${P(0, h)}C${P(0, h * 0.35)} ${P(w * 0.45, 0)} ${P(w, 0)}C${P(w, h * 0.65)} ${P(w * 0.55, h)} ${P(0, h)}Z`;
/** Simple barcode bars from a seed string. */
export function barsD(w: number, h: number, seed: string): string {
  let d = '', x = 0, i = 0;
  while (x < w) {
    const code = seed.charCodeAt(i % seed.length) + i * 7;
    const bw = (1 + (code % 3)) * w / 95;
    if (x + bw > w) break;
    if (i % 2 === 0) d += poly([[x, 0], [x + bw, 0], [x + bw, h], [x, h]]);
    x += bw + ((code >> 2) % 2 ? w / 95 : w / 60);
    i++;
  }
  return d;
}
/** Folded-corner sheet. */
export const sheetD = (w: number, h: number, fold: number) => poly([[0, 0], [w - fold, 0], [w, fold], [w, h], [0, h]]);

/* ---------------- brand mark ---------------- */
export const initials = (s: string) => (/[ঀ-৿]/.test(s) ? [...s.replace(/^(মোঃ|ডা\.)\s*/, '').trim()][0] ?? '' : initialsLatin(s));
const initialsLatin = (s: string) => s.replace(/^(মোঃ|মো\.|Md\.?|Dr\.?|ডা\.)\s*/, '').split(/[\s&]+/).filter((w) => /\p{L}/u.test(w)).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

/**
 * Small brand mark: a shape (circle / rounded square / hexagon / leaf / arch) with an icon or initials.
 * Returns the objects. Text inside uses `fg` on `bg` (must contrast).
 */
export function mark(c: Ctx, x: number, y: number, s: number, o: { kind?: 'circle' | 'square' | 'hex' | 'leaf' | 'arch'; bg: string; fg: string; icon?: string; text?: string; name?: string }): Obj[] {
  const kind = o.kind ?? 'circle';
  const out: Obj[] = [];
  const n = o.name ?? 'Logo';
  if (kind === 'circle') out.push(c.circle(x + s / 2, y + s / 2, s / 2, o.bg, `${n} shape`));
  else if (kind === 'square') out.push(c.rect(x, y, s, s, o.bg, `${n} shape`, { radius: s * 0.24 }));
  else if (kind === 'hex') out.push(c.path(x, y, s, s, hexD(s, s), o.bg, `${n} shape`));
  else if (kind === 'leaf') out.push(c.path(x, y, s, s, leafD(s, s), o.bg, `${n} shape`));
  else out.push(c.path(x, y, s, s, `M0 ${f(s)}L0 ${f(s / 2)}A${f(s / 2)} ${f(s / 2)} 0 0 1 ${f(s)} ${f(s / 2)}L${f(s)} ${f(s)}Z`, o.bg, `${n} shape`));
  if (o.icon) out.push(c.icon(o.icon, x + s * 0.26, y + s * (kind === 'arch' ? 0.34 : 0.26), s * 0.48, o.fg, `${n} icon`));
  else if (o.text) {
    const t = c.text(o.text, { x: x + s * 0.1, y: 0, w: s * 0.8, size: s * 0.38, role: 'head', name: `${n} initials`, color: o.fg, align: 'center', maxLines: 1, minSize: 1 });
    t.y = y + s / 2 - t.h / 2 + (kind === 'arch' ? s * 0.08 : 0);
    out.push(t);
  }
  return out;
}

/* ---------------- text helpers ---------------- */
export function vc(t: TextObj, cy: number): TextObj { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; }
export const bottomOf = (o: Obj) => o.y + o.h;
export const rowsOf = (k: Copy) => (k.items ?? []).map(parts);

/** Label (small, bold) + value text pair stacked; returns [label, value]. */
export function labelValue(c: Ctx, label: string, value: string, o: { x: number; y: number; w: number; size: number; labelColor: string; color: string; align?: TextObj['align']; maxLines?: number }): TextObj[] {
  const l = c.text(label, { x: o.x, y: o.y, w: o.w, size: o.size * 0.78, role: 'label', name: `Label ${label.slice(0, 10)}`, color: o.labelColor, align: o.align, maxLines: 1 });
  const v = c.text(value, { x: o.x, y: l.y + l.h + o.size * 0.25, w: o.w, size: o.size, name: `Value ${label.slice(0, 10)}`, color: o.color, align: o.align, maxLines: o.maxLines ?? 3 });
  return [l, v];
}

/** Palette for white-paper documents: dark palettes keep their colours as accents but text becomes dark. */
export function paper(p: Palette): Palette {
  if (!p.dark) return p;
  return { ...p, dark: false, bg: '#ffffff', bg2: '#f6f6f4', surface: '#ffffff', ink: '#16181d', muted: '#4b5058', accent: p.bg, onAccent: p.ink, accent2: p.accent, onAccent2: p.onAccent, deco: '#ecebe8' };
}

/** Soft dark scrim for text over photos. */
export function scrimV(c: Ctx, x: number, y: number, w: number, h: number, col: string, fromTop = true, name = 'Scrim') {
  return c.rect(x, y, w, h, { t: 'linear', angle: fromTop ? 180 : 0, stops: [{ o: 0, c: withAlpha(col, 0) }, { o: 0.45, c: withAlpha(col, 0.78) }, { o: 1, c: withAlpha(col, 0.95) }] }, name);
}
