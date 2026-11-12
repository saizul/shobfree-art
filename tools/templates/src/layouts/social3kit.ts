/**
 * WP13-A helpers + vector art for the social3* / occasions3* layouts (original drawings and building blocks).
 * Not a layout module: NOT registered in LAYOUTS.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill, iconRow, iconList } from './common.ts';
import * as K from './social2kit.ts';

type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
export const poly = (pts: Pt[]) => `M${pts.map((p) => P(...p)).join('L')}Z`;
export const circ = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
export const circHole = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
export const hasBn = (s?: string) => !!s && /[ঀ-৿]/.test(s);
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
const rotP = (p: Pt, a: number, c: Pt): Pt => {
  const s = Math.sin(a), co = Math.cos(a);
  return [c[0] + (p[0] - c[0]) * co - (p[1] - c[1]) * s, c[1] + (p[0] - c[0]) * s + (p[1] - c[1]) * co];
};

/* ---------------- art ---------------- */

/** Firework burst: tapered spokes + dots at the tips. */
export function firework(w: number, h: number, rays = 16, inner = 0.28): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const len = i % 2 ? 0.78 : 0.92;
    const t = R * 0.022;
    const p0: Pt = [cx + Math.cos(a) * R * inner, cy + Math.sin(a) * R * inner];
    const p1: Pt = [cx + Math.cos(a) * R * len, cy + Math.sin(a) * R * len];
    const nx = -Math.sin(a) * t, ny = Math.cos(a) * t;
    d += poly([[p0[0] - nx * 0.3, p0[1] - ny * 0.3], [p1[0] - nx, p1[1] - ny], [p1[0] + nx, p1[1] + ny], [p0[0] + nx * 0.3, p0[1] + ny * 0.3]]);
    d += circ(cx + Math.cos(a) * R * (len + 0.06), cy + Math.sin(a) * R * (len + 0.06), R * 0.035);
  }
  return d;
}

/** Stylised fir tree: stacked triangles with a trunk. */
export function fir(w: number, h: number, tiers = 4): string {
  const cx = w / 2, trunkH = h * 0.1, th = (h - trunkH) / tiers;
  let d = '';
  for (let i = 0; i < tiers; i++) {
    const y0 = i * th * 0.86, y1 = y0 + th * 1.25;
    const half = (w / 2) * ((i + 1) / tiers);
    d += poly([[cx, y0], [cx + half, Math.min(y1, h - trunkH)], [cx - half, Math.min(y1, h - trunkH)]]);
  }
  d += poly([[cx - w * 0.06, h - trunkH - 1], [cx + w * 0.06, h - trunkH - 1], [cx + w * 0.06, h], [cx - w * 0.06, h]]);
  return d;
}

/** Bauble with a cap and a hanging loop. */
export function bauble(w: number, h: number): string {
  const r = Math.min(w, h * 0.8) / 2, cx = w / 2, cy = h - r;
  const capW = r * 0.5, capH = r * 0.28;
  return circ(cx, cy, r) + poly([[cx - capW / 2, cy - r - capH + 1], [cx + capW / 2, cy - r - capH + 1], [cx + capW / 2, cy - r + r * 0.08], [cx - capW / 2, cy - r + r * 0.08]]) +
    circ(cx, cy - r - capH - r * 0.12, r * 0.14) + circHole(cx, cy - r - capH - r * 0.12, r * 0.07);
}

/** Six-armed snowflake. */
export function snowflake(w: number, h: number): string {
  const c: Pt = [w / 2, h / 2], R = Math.min(w, h) / 2, t = R * 0.07;
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const arm: Pt[] = [[c[0] - t, c[1]], [c[0] - t, c[1] - R], [c[0] + t, c[1] - R], [c[0] + t, c[1]]];
    d += poly(arm.map((p) => rotP(p, a, c)));
    for (const k of [0.45, 0.7]) {
      const by = c[1] - R * k, bl = R * (k < 0.5 ? 0.3 : 0.22);
      for (const s of [-1, 1]) {
        const br: Pt[] = [[c[0], by - t * 0.8], [c[0] + s * bl * 0.7, by - bl * 0.7 - t * 0.8], [c[0] + s * bl * 0.7 + s * t * 1.1, by - bl * 0.7 + t * 0.3], [c[0], by + t * 1.4]];
        d += poly((s > 0 ? br : br.slice().reverse()).map((p) => rotP(p, a, c)));
      }
    }
  }
  return d + circ(c[0], c[1], t * 2);
}

/** Wreath: ring of leaves around the centre. */
export function wreath(w: number, h: number, n = 28): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 * 0.82;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const L = Math.min(w, h) * 0.13, Wd = L * 0.42;
    const base: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    const tilt = a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5);
    const tip: Pt = [base[0] + Math.cos(tilt) * L, base[1] + Math.sin(tilt) * L];
    const nx = -Math.sin(tilt) * Wd / 2, ny = Math.cos(tilt) * Wd / 2;
    const mid: Pt = [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2];
    d += `M${P(...base)}Q${P(mid[0] + nx, mid[1] + ny)} ${P(...tip)}Q${P(mid[0] - nx, mid[1] - ny)} ${P(...base)}Z`;
  }
  return d;
}

/** Bow (two loops + knot + tails). */
export function bow(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.38;
  const loop = (s: number) => `M${P(cx, cy)}C${P(cx + s * w * 0.15, cy - h * 0.45)} ${P(cx + s * w * 0.55, cy - h * 0.25)} ${P(cx + s * w * 0.45, cy + h * 0.02)}C${P(cx + s * w * 0.4, cy + h * 0.2)} ${P(cx + s * w * 0.15, cy + h * 0.12)} ${P(cx, cy)}Z`;
  const tail = (s: number) => poly([[cx, cy], [cx + s * w * 0.28, h], [cx + s * w * 0.14, h * 0.9], [cx + s * w * 0.04, h]]);
  return loop(1) + loop(-1) + tail(1) + tail(-1) + circ(cx, cy, Math.min(w, h) * 0.08);
}

/** Two interlocked rings. */
export function rings(w: number, h: number, t: number): string {
  const r = Math.min(w / 3.3, h / 2) * 0.98, cy = h / 2;
  const c1 = w / 2 - r * 0.62, c2 = w / 2 + r * 0.62;
  return circ(c1, cy, r) + circHole(c1, cy, r - t) + circ(c2, cy, r) + circHole(c2, cy, r - t);
}

/** Candle with flame (flame first path, candle body second). */
export function candle(w: number, h: number): [string, string] {
  const cx = w / 2, fh = h * 0.24, bw = w * 0.42, by = fh * 1.18;
  const flameD = `M${P(cx, 0)}C${P(cx + w * 0.22, fh * 0.45)} ${P(cx + w * 0.2, fh * 0.95)} ${P(cx, fh)}C${P(cx - w * 0.2, fh * 0.95)} ${P(cx - w * 0.22, fh * 0.45)} ${P(cx, 0)}Z`;
  const body = `M${P(cx - bw / 2, by + w * 0.04)}Q${P(cx - bw * 0.25, by - w * 0.03)} ${P(cx, by)}Q${P(cx + bw * 0.25, by + w * 0.03)} ${P(cx + bw / 2, by)}L${P(cx + bw / 2, h)}L${P(cx - bw / 2, h)}Z` +
    poly([[cx - w * 0.015, fh * 0.92], [cx + w * 0.015, fh * 0.92], [cx + w * 0.015, by + 1], [cx - w * 0.015, by + 1]]);
  return [flameD, body];
}

/** Audio waveform: rounded bars with a seeded height profile. */
export function waveBars(w: number, h: number, n: number, r: () => number, fill = 0.55): string {
  const step = w / n, bw = step * fill;
  let d = '';
  for (let i = 0; i < n; i++) {
    const env = Math.sin((i / (n - 1)) * Math.PI) * 0.75 + 0.25;
    const bh = Math.max(bw, h * env * (0.35 + r() * 0.65));
    const x = i * step + (step - bw) / 2, y = (h - bh) / 2;
    d += K.roundRectD(x, y, bw, bh, bw / 2);
  }
  return d;
}

/** Gift box with ribbon (box path, ribbon path). */
export function gift(w: number, h: number): [string, string] {
  const lidH = h * 0.22, top = h * 0.3;
  const box = poly([[w * 0.06, top + lidH], [w * 0.94, top + lidH], [w * 0.94, h], [w * 0.06, h]]) + poly([[0, top], [w, top], [w, top + lidH], [0, top + lidH]]);
  const rib = poly([[w * 0.44, top], [w * 0.56, top], [w * 0.56, h], [w * 0.44, h]]) + bow(w, top * 1.1);
  return [box, rib];
}

/** Gamchha-style woven check: horizontal + vertical stripe bands. */
export function check(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let x = cell / 2; x < w; x += cell) d += poly([[x - t / 2, 0], [x + t / 2, 0], [x + t / 2, h], [x - t / 2, h]]);
  for (let y = cell / 2; y < h; y += cell) d += poly([[0, y - t / 2], [w, y - t / 2], [w, y + t / 2], [0, y + t / 2]]);
  return d;
}

/** Heart (smooth). */
export function heartD(w: number, h: number): string {
  return `M${P(w / 2, h)}C${P(w * 0.1, h * 0.7)} ${P(-w * 0.05, h * 0.38)} ${P(w * 0.08, h * 0.16)}C${P(w * 0.2, -h * 0.02)} ${P(w * 0.44, h * 0.02)} ${P(w / 2, h * 0.2)}C${P(w * 0.56, h * 0.02)} ${P(w * 0.8, -h * 0.02)} ${P(w * 0.92, h * 0.16)}C${P(w * 1.05, h * 0.38)} ${P(w * 0.9, h * 0.7)} ${P(w / 2, h)}Z`;
}
/** Same heart in unit space (for photo masks). */
export const HEART_MASK = 'M.5 1C.1 .7 -.05 .38 .08 .16C.2 -.02 .44 .02 .5 .2C.56 .02 .8 -.02 .92 .16C1.05 .38 .9 .7 .5 1Z';
export const ARCH_MASK = 'M0 1V.42C0 .19 .22 0 .5 0C.78 0 1 .19 1 .42V1Z';
export const BLOB_MASK = 'M.52 0C.82 .02 1 .22 .98 .52C.96 .82 .74 1 .46 .98C.18 .96 0 .76 .02 .48C.04 .2 .24 -.02 .52 0Z';

/** Simple five-petal flower (petals, then centre as a separate path). */
export function flower(w: number, h: number, petals = 5): [string, string] {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2 - Math.PI / 2;
    const tip: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    const sp = (Math.PI / petals) * 0.95;
    const c1: Pt = [cx + Math.cos(a - sp) * R * 0.95, cy + Math.sin(a - sp) * R * 0.95];
    const c2: Pt = [cx + Math.cos(a + sp) * R * 0.95, cy + Math.sin(a + sp) * R * 0.95];
    d += `M${P(cx, cy)}Q${P(...c1)} ${P(...tip)}Q${P(...c2)} ${P(cx, cy)}Z`;
  }
  return [d, circ(cx, cy, R * 0.22)];
}

/** Leafy stem (curved stem with alternating leaves). */
export function stem(w: number, h: number, leaves = 4): string {
  const t = Math.max(1.5, w * 0.04);
  let d = `M${P(w / 2 - t / 2, h)}Q${P(w * 0.38, h / 2)} ${P(w / 2 - t / 2, 0)}L${P(w / 2 + t / 2, 0)}Q${P(w * 0.38 + t, h / 2)} ${P(w / 2 + t / 2, h)}Z`;
  for (let i = 0; i < leaves; i++) {
    const y = h * (0.25 + (i / leaves) * 0.65), s = i % 2 ? 1 : -1, L = w * 0.46;
    const bx = w * 0.44;
    d += `M${P(bx, y)}Q${P(bx + s * L * 0.5, y - L * 0.55)} ${P(bx + s * L, y - L * 0.35)}Q${P(bx + s * L * 0.55, y + L * 0.05)} ${P(bx, y)}Z`;
  }
  return d;
}

/** Islamic star-and-cross tiling (8-point stars on a grid). */
export function starTiles(w: number, h: number, cell: number): string {
  let d = '';
  for (let y = 0; y < h + cell; y += cell)
    for (let x = 0; x < w + cell; x += cell) {
      const R = cell * 0.36, r = R * 0.72;
      const pts: Pt[] = [];
      for (let j = 0; j < 16; j++) {
        const a = (j / 16) * Math.PI * 2 - Math.PI / 2 + Math.PI / 16;
        const rr = j % 2 ? r : R;
        pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
      }
      d += poly(pts) + circHole(x, y, R * 0.42);
    }
  return d;
}

/** Hanging string with n lanterns hanging at different lengths (returns strings path and lantern paths). */
export function hangingLanterns(w: number, h: number, n: number, r: () => number, lantern: (w: number, h: number) => string): [string, string] {
  let strings = '', lan = '';
  const step = w / n;
  for (let i = 0; i < n; i++) {
    const cx = step * (i + 0.5), len = h * (0.25 + r() * 0.35), lw = step * 0.42, lh = lw * 1.9;
    strings += poly([[cx - 0.6, 0], [cx + 0.6, 0], [cx + 0.6, len], [cx - 0.6, len]]);
    lan += K.shiftAbs(lantern(lw, lh), cx - lw / 2, len);
  }
  return [strings, lan];
}

/** Scalloped half-circles along the bottom edge (awning). */
export function awning(w: number, h: number, n: number): string {
  const s = w / n;
  let d = `M0 0L${f(w)} 0L${f(w)} ${f(h - s / 2)}`;
  for (let i = n - 1; i >= 0; i--) d += `A${f(s / 2)} ${f(s / 2)} 0 0 1 ${f(i * s)} ${f(h - s / 2)}`;
  return d + 'Z';
}

/** Laurel branch pair under a figure (left + right), uses quadratic leaves along an arc. */
export function laurel(w: number, h: number, leaves = 9): string {
  let d = '';
  const cx = w / 2, cy = h * 0.1, R = Math.min(w / 2, h) * 0.95;
  for (const s of [-1, 1]) {
    for (let i = 0; i < leaves; i++) {
      const a = Math.PI / 2 + s * (0.25 + (i / leaves) * 1.55);
      const base: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
      const tang = a + s * Math.PI / 2;
      const L = R * 0.2;
      for (const side of [-0.55, 0.55]) {
        const ang = tang + side * -s;
        const tip: Pt = [base[0] + Math.cos(ang) * L, base[1] + Math.sin(ang) * L];
        const mid: Pt = [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2], nx = -Math.sin(ang) * L * 0.22, ny = Math.cos(ang) * L * 0.22;
        d += `M${P(...base)}Q${P(mid[0] + nx, mid[1] + ny)} ${P(...tip)}Q${P(mid[0] - nx, mid[1] - ny)} ${P(...base)}Z`;
      }
    }
  }
  return d;
}

/* ---------------- building blocks ---------------- */

export interface Block {
  x: number; w: number; y0: number; y1: number;
  align?: 'left' | 'center' | 'right';
  anchor?: 'top' | 'middle' | 'bottom';
  ink: string; muted: string; accent: string;
  /** headline size (px) */
  head: number;
  sub?: number;
  headLines?: number;
  subLines?: number;
  kicker?: 'text' | 'pill' | 'none';
  kickerBg?: string; kickerFg?: string;
  ctaBg?: string; ctaFg?: string;
  rows?: 'row' | 'list' | 'none';
  rowsColor?: string;
  headRole?: 'head' | 'script' | 'num';
  /** run accent for *marked* words in the headline */
  mark?: string;
  head2?: boolean;
  gap?: number;
}

/** Detail rows from the copy (date, time, place, phone, web). */
export function detailRows(k: Copy, max = 3): { icon: string; text: string }[] {
  return ([
    k.date && { icon: 'lucide:calendar', text: k.date },
    k.time && { icon: 'lucide:clock', text: k.time },
    k.place && { icon: 'lucide:map-pin', text: k.place },
    k.phone && { icon: 'lucide:phone', text: k.phone },
    k.web && { icon: 'lucide:globe', text: k.web },
  ].filter(Boolean) as { icon: string; text: string }[]).slice(0, max);
}

/** Standard text block: kicker, headline (+ head2), sub, detail rows, CTA — fitted into [y0, y1]. */
export function block(c: Ctx, k: Copy, o: Block, rowsOverride?: { icon: string; text: string }[]) {
  const al = o.align ?? 'left';
  const u = c.u;
  const g = o.gap ?? 1;
  const rows = rowsOverride ?? (o.rows === 'none' ? [] : detailRows(k));
  const ax = al === 'center' ? o.x + o.w / 2 : al === 'right' ? o.x + o.w : o.x;
  const anchor = al === 'center' ? 'center' : al === 'right' ? 'right' : 'left';
  return c.fitStack(
    (s) => {
      const out: (Obj | Obj[] | null)[] = [];
      if (k.kicker && o.kicker !== 'none') {
        if (o.kicker === 'pill') out.push(pill(c, k.kicker, { x: ax, y: 0, size: Math.max(o.head * 0.3, 2.4 * u), bg: o.kickerBg ?? o.accent, color: o.kickerFg ?? (o.kickerBg ? '#ffffff' : c.pal.onAccent), anchor, name: 'Kicker', maxW: o.w }));
        else out.push(c.text(k.kicker, { x: o.x, y: 0, w: o.w, size: Math.max(o.head * 0.3, 2.4 * u), role: 'label', name: 'Kicker', color: o.kickerFg ?? o.accent, align: al, maxLines: 2 }));
      }
      const rh = o.mark ? K.rich(k.head, o.mark) : { plain: k.head ?? '' };
      out.push(c.text(rh.plain, { x: o.x, y: 0, w: o.w, size: o.head * s, role: o.headRole ?? 'head', name: 'Headline', color: o.ink, align: al, ...(o.headLines ? { maxLines: o.headLines } : {}), ...(rh.runs ? { runs: rh.runs } : {}) }));
      if (o.head2 && k.head2) out.push(c.text(k.head2, { x: o.x, y: 0, w: o.w, size: o.head * 0.55 * s, role: 'head', name: 'Headline 2', color: o.accent, align: al, maxLines: 2 }));
      if (k.sub) out.push(c.text(k.sub, { x: o.x, y: 0, w: o.w, size: (o.sub ?? o.head * 0.36) * s, name: 'Subheading', color: o.muted, align: al, ...(o.subLines ? { maxLines: o.subLines } : {}) }));
      if (rows.length) {
        const rs = Math.max((o.sub ?? o.head * 0.36) * 0.82 * s, c.minFont);
        if (o.rows === 'list' || (al !== 'center' && rows.length > 2)) out.push(iconList(c, rows, { x: o.x, y: 0, w: o.w, size: rs, color: o.rowsColor ?? o.ink, iconColor: o.accent, gap: rs * 0.5 }).objs);
        else out.push(iconRow(c, rows, { y: 0, x0: o.x, x1: o.x + o.w, size: rs, color: o.rowsColor ?? o.ink, iconColor: o.accent, center: al === 'center' }));
      }
      if (k.cta) out.push(pill(c, k.cta, { x: ax, y: 0, size: Math.max(o.head * 0.3, 2.5 * u) , bg: o.ctaBg ?? o.accent, color: o.ctaFg ?? (o.ctaBg ? '#ffffff' : c.pal.onAccent), anchor, name: 'Call to action', maxW: o.w }));
      return out;
    },
    { y0: o.y0, y1: o.y1, gap: (s) => [2 * u * s * g, 2.6 * u * s * g, 3 * u * s * g, 3.4 * u * s * g, 3.4 * u * s * g], anchor: o.anchor ?? 'middle' },
  );
}

/** Circle monogram with initials. */
export function monogram(c: Ctx, name: string, cx: number, cy: number, r: number, bg: string, fg: string, ring?: string): Obj[] {
  const ini = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join('');
  const out: Obj[] = [];
  if (ring) out.push(c.circle(cx, cy, r + r * 0.12, ring, 'Avatar ring'));
  out.push(c.circle(cx, cy, r, bg, 'Avatar'));
  const t = c.text(ini, { x: cx - r, y: 0, w: 2 * r, size: r * 0.8, role: 'head', name: 'Initials', color: fg, align: 'center', maxLines: 1 });
  t.y = cy - t.h / 2;
  out.push(t);
  return out;
}

/** Brand line: small round mark + brand name. Returns objects. */
export function brandMark(c: Ctx, brand: string | undefined, x: number, y: number, size: number, color: string, mark: string, align: 'left' | 'center' | 'right' = 'left', maxW = c.W * 0.5): Obj[] {
  if (!brand) return [];
  const t = c.text(brand, { x: 0, y, w: maxW, size, role: 'label', name: 'Brand', color, maxLines: 1 });
  c.hug(t);
  const s = size * 1.3, gap = size * 0.6, tw = s + gap + t.w;
  const x0 = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
  const m = c.path(x0, y + (t.h - s) / 2, s, s, K.starD(s, s, 4, 0.42), mark, 'Brand mark');
  t.x = x0 + s + gap;
  return [m, t];
}

/** Big date tile: day number over month (and optional weekday). */
export function dateTile(c: Ctx, x: number, y: number, w: number, day: string, month: string, o: { bg: string; fg: string; band: string; bandFg: string; week?: string }): Obj[] {
  const u = c.u;
  const bandH = w * 0.3;
  const out: Obj[] = [];
  const h = w * 1.12;
  out.push(c.rect(x, y, w, h, o.bg, 'Date tile', { radius: w * 0.08, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: u * 0.8, blur: u * 2.5 } }));
  out.push(c.rect(x, y, w, bandH, o.band, 'Date band', { radius: w * 0.08 }));
  out.push(c.rect(x, y + bandH * 0.6, w, bandH * 0.4, o.band, 'Date band base'));
  const m = c.text(month, { x: x + w * 0.08, y: 0, w: w * 0.84, size: bandH * 0.42, role: 'label', name: 'Month', color: o.bandFg, align: 'center', maxLines: 1 });
  m.y = y + (bandH - m.h) / 2;
  const d = c.text(day, { x: x + w * 0.06, y: 0, w: w * 0.88, size: w * 0.5, role: 'num', name: 'Day', color: o.fg, align: 'center', maxLines: 1, lineH: 1 });
  const bodyTop = y + bandH, bodyH = h - bandH;
  const wk = o.week ? c.text(o.week, { x: x + w * 0.08, y: 0, w: w * 0.84, size: Math.max(w * 0.11, c.minFont), name: 'Weekday', color: o.fg, align: 'center', maxLines: 1 }) : null;
  const tot = d.h + (wk ? wk.h + w * 0.02 : 0);
  d.y = bodyTop + (bodyH - tot) / 2;
  if (wk) wk.y = d.y + d.h + w * 0.02;
  out.push(m, d, ...(wk ? [wk] : []));
  return out;
}

/** Card with soft shadow. */
export function card(c: Ctx, x: number, y: number, w: number, h: number, fill: string, name = 'Card', radius = 3): ShapeObj {
  return c.rect(x, y, w, h, fill, name, { radius: radius * c.u, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 0.8 * c.u, blur: 3 * c.u } });
}

/** Text centred vertically at cy. */
export const cy = (t: TextObj, y: number) => K.centerY(t, y);

/** Vertical gradient overlay from transparent to colour (bottom heavy). */
export function fade(c: Ctx, x: number, y: number, w: number, h: number, col: string, angle = 180, name = 'Fade') {
  return c.rect(x, y, w, h, { t: 'linear', angle, stops: [{ o: 0, c: withAlpha(col, 0) }, { o: 0.5, c: withAlpha(col, 0.55) }, { o: 1, c: withAlpha(col, 0.92) }] }, name);
}

export const grad = (a: string, b: string, angle = 160) => lin(angle, a, b);
export { pill, iconRow, iconList, K, withAlpha, mix };
