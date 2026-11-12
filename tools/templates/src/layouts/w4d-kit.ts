/**
 * W4-D helpers + original vector art for the w4d-* celebration & card layouts (invitations, seasonal greetings,
 * memorial tributes, certificates, tickets). Not a layout module: NOT registered in LAYOUTS.
 * Every drawing is original geometry written for ShobFree Art (no traced or copied artwork, no characters).
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import { lin, nearest } from '../kit.ts';
import type { Face } from '../fonts.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pp, hole, ellPts, disc, rrect, thick, type Pt } from './w4a-kit.ts';
import { pill } from './common.ts';
import './w4d-fonts.ts';

export { pp, hole, ellPts, disc, rrect, thick, mix, withAlpha, contrast, lin, pill };
export type { Pt };

const f = (v: number) => (Math.round(v * 10) / 10).toString();
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const onColor = (bg: string, a = '#ffffff', b = '#161616') => (contrast(a, bg) >= contrast(b, bg) ? a : b);
/** Pick the more readable of two colours on bg. */
export const best = (bg: string, a: string, b: string) => (contrast(a, bg) >= contrast(b, bg) ? a : b);
/** Darken (or lighten on dark bgs) col until it reaches `need` contrast on every bg given. */
export function read(col: string, bgs: string | string[], need = 4.6): string {
  const B = Array.isArray(bgs) ? bgs : [bgs];
  const ok = (x: string) => B.every((b) => contrast(x, b) >= need);
  if (ok(col)) return col;
  const darkBg = B.reduce((s, b) => s + (contrast('#ffffff', b) > contrast('#000000', b) ? 1 : 0), 0) > B.length / 2;
  for (let t = 0.08; t <= 1; t += 0.08) { const x = mix(col, darkBg ? '#ffffff' : '#000000', t); if (ok(x)) return x; }
  return darkBg ? '#ffffff' : '#000000';
}
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim());
const rot = (p: Pt, a: number, c: Pt): Pt => { const s = Math.sin(a), co = Math.cos(a); return [c[0] + (p[0] - c[0]) * co - (p[1] - c[1]) * s, c[1] + (p[0] - c[0]) * s + (p[1] - c[1]) * co]; };
const rotAll = (pts: Pt[], a: number, c: Pt) => pts.map((p) => rot(p, a, c));
export const rectP = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/* ---------------- aspect ---------------- */
export interface Fm { W: number; H: number; u: number; M: number; tall: boolean; port: boolean; sq: boolean; wide: boolean; card: boolean }
export function fm(c: Ctx, m = 7): Fm {
  const a = c.H / c.W;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, tall: a > 1.55, port: a > 1.1 && a <= 1.55, sq: a >= 0.85 && a <= 1.1, wide: a < 0.85, card: a > 1.3 && a < 1.5 };
}

/* ---------------- faces ---------------- */
const SCALE: Record<string, number> = {
  'great-vibes': 1.3, allura: 1.35, parisienne: 1.2, 'pinyon-script': 1.3, sacramento: 1.45, tangerine: 1.7, 'alex-brush': 1.3, 'dancing-script': 1.1,
  satisfy: 1.15, cookie: 1.3, yellowtail: 1.15, 'marck-script': 1.2, 'kaushan-script': 1.05, pacifico: 1, 'amatic-sc': 1.35, 'bebas-neue': 1.25,
  playball: 1.15, damion: 1.15, courgette: 1.05, caveat: 1.25, 'homemade-apple': 0.9, 'rock-salt': 0.85, 'shadows-into-light': 1.2, 'indie-flower': 1.1,
  'permanent-marker': 1, 'special-elite': 1, monoton: 0.9, 'poiret-one': 1.05, 'abril-fatface': 1, 'yeseva-one': 1, prata: 1, shrikhand: 1, 'bodoni-moda': 1.05,
  'luckiest-guy': 1, bangers: 1.1, 'titan-one': 1, 'lilita-one': 1.05, staatliches: 1.15, 'fjalla-one': 1.05, 'barlow-condensed': 1.15, teko: 1.3, kalam: 1.1,
};
const SCRIPTS = new Set(['great-vibes', 'allura', 'parisienne', 'pinyon-script', 'sacramento', 'tangerine', 'alex-brush', 'dancing-script', 'satisfy', 'cookie', 'yellowtail', 'marck-script', 'kaushan-script', 'pacifico', 'playball', 'damion', 'courgette', 'caveat', 'homemade-apple']);
export function faceOf(font: string, weight = 400, o: Partial<Face> = {}): Face {
  return { font, weight: nearest(font, weight), lineH: SCRIPTS.has(font) ? 1.15 : 1.08, scale: SCALE[font] ?? 1, ...o };
}
/** Headline face: labels.hf overrides the pair. */
export const headFace = (c: Ctx, k: Copy): Face => (k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? 700)) : c.fp.head);
/** Script face: labels.sf, else the pair's script, else Great Vibes. */
export const scriptFace = (c: Ctx, k: Copy): Face => (k.labels?.sf ? faceOf(k.labels.sf, 400) : c.fp.script ?? faceOf('great-vibes'));

/* ---------------- text stacks ---------------- */
export interface Ln {
  s?: string; size: number; color: string; name: string;
  role?: Role; face?: Face; lines?: number; ls?: number; upper?: boolean; italic?: boolean; weight?: number; lineH?: number;
  /** gap before this line, in u */ gap?: number;
  /** fixed (not scaled when the stack shrinks) */ fixed?: boolean;
  mark?: string;
}
/** A stack item: a text line or a builder of extra objects (dividers, pills). */
export type Item = Ln | ((k: number) => Obj[]) | null | false | undefined | '';
/** Fitted vertical text stack in [y0, y1]; shrinks proportionally until it fits. */
export function stack(c: Ctx, x: number, w: number, y0: number, y1: number, ls: Item[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number } = {}) {
  const u = c.u;
  const L = ls.filter((l): l is Ln | ((k: number) => Obj[]) => !!l && (typeof l === 'function' || !!l.s));
  return c.fitStack((k) => {
    const out: (Obj | Obj[] | null)[] = [];
    for (const l of L) {
      if (typeof l === 'function') { out.push(l(k)); continue; }
      let runs: { text: string; fill?: string }[] | undefined;
      let plain = l.s!;
      if (l.mark && plain.includes('*')) {
        runs = [];
        plain.split('*').forEach((p, i) => { if (p) runs!.push(i % 2 ? { text: p, fill: l.mark! } : { text: p }); });
      }
      plain = plain.replace(/\*/g, '');
      out.push(c.text(plain, {
        x, y: 0, w, size: l.size * (l.fixed ? 1 : k), name: l.name, color: l.color, align: o.align ?? 'center',
        ...(l.face ? { face: l.face } : { role: l.role ?? 'body' }),
        ...(l.lines ? { maxLines: l.lines } : {}), ...(l.ls !== undefined ? { ls: l.ls } : {}), ...(l.upper ? { upper: true } : {}),
        ...(l.italic ? { italic: true } : {}), ...(l.weight ? { weight: l.weight } : {}), ...(l.lineH ? { lineH: l.lineH } : {}),
        ...(runs ? { runs } : {}),
      }));
    }
    return out;
  }, {
    y0, y1, anchor: o.anchor ?? 'middle',
    gap: (k) => L.slice(1).map((l) => (typeof l !== 'function' && l.gap !== undefined ? l.gap : o.gap ?? 2) * u * k),
  });
}

export interface IB {
  x: number; w: number; y0: number; y1: number;
  ink: string; muted: string; accent: string;
  /** headline size in px */ head: number;
  script?: boolean; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  divider?: boolean; ctaBg?: string; ctaFg?: string; headColor?: string; sub?: number; detail?: number; headLines?: number;
  /** details as one joined line ("date · time") */ joinDetails?: boolean;
  kickerColor?: string; detailColor?: string; ctaOutline?: boolean;
  /** backgrounds behind the block (for readable accent text); default pal.bg + pal.bg2 */ bgs?: string[];
}
/** Invitation / card text block: kicker, headline (script or display), head2, message, divider, details, note, RSVP. */
export function invBlock(c: Ctx, k: Copy, o: IB) {
  const u = c.u, al = o.align ?? 'center';
  const sf = scriptFace(c, k), hf = headFace(c, k);
  const det = o.detail ?? Math.max(o.head * 0.17, 2.4 * u);
  const sub = o.sub ?? Math.max(o.head * 0.2, 2.5 * u);
  const dateLine = o.joinDetails ? [k.date, k.time].filter(Boolean).join('  ·  ') : k.date;
  const cx = al === 'center' ? o.x + o.w / 2 : al === 'right' ? o.x + o.w : o.x;
  return stack(c, o.x, o.w, o.y0, o.y1, [
    { s: k.kicker, size: Math.max(o.head * 0.22, 2.3 * u), role: 'label', color: o.kickerColor ?? read(o.accent, o.bgs ?? [c.pal.bg, c.pal.bg2]), lines: 2, name: 'Kicker' },
    { s: k.head, size: o.head, face: o.script ? sf : hf, color: o.headColor ?? o.ink, lines: o.headLines ?? 3, name: 'Headline', mark: o.accent, gap: 1.6 },
    { s: k.head2, size: o.head * 0.42, face: hf, color: o.accent, lines: 2, name: 'Headline 2', gap: 1.2 },
    { s: k.sub, size: sub, color: o.muted, lines: 5, name: 'Message', gap: 2.2 },
    o.divider && ((kk: number) => divider(c, al === 'center' ? cx : o.x + 10 * u, 0, Math.min(o.w * 0.5, 30 * u) * Math.max(kk, 0.8), o.accent)),
    { s: dateLine, size: det, role: 'label', color: o.detailColor ?? o.ink, lines: 2, name: 'Date', gap: 2.6 },
    { s: o.joinDetails ? undefined : k.time, size: det * 0.92, color: o.detailColor ?? o.ink, lines: 1, name: 'Time', gap: 0.8 },
    { s: k.place, size: det * 0.92, color: o.muted, lines: 3, name: 'Venue', gap: 0.8 },
    { s: k.note, size: det * 0.85, color: o.muted, lines: 2, name: 'Note', gap: 1.8 },
    k.cta && ((kk: number) => rsvp(c, k.cta, cx, 0, Math.max(det * 0.85 * kk, c.minFont), o.ctaBg ?? o.accent, o.ctaFg ?? c.pal.onAccent, o.ctaOutline, al === 'center' ? 'center' : al)),
  ], { align: al, anchor: o.anchor ?? 'middle' });
}

/** Detail rows from copy: date, time, place (+ optional phone / web). */
export function details(k: Copy, max = 3): { icon: string; text: string }[] {
  return ([
    k.date && { icon: 'lucide:calendar', text: k.date },
    k.time && { icon: 'lucide:clock', text: k.time },
    k.place && { icon: 'lucide:map-pin', text: k.place },
    k.phone && { icon: 'lucide:phone', text: k.phone },
    k.web && { icon: 'lucide:globe', text: k.web },
  ].filter(Boolean) as { icon: string; text: string }[]).slice(0, max);
}

/** Centered detail lines separated by small dividers (classic invitation style). Returns objects. */
export function detailLines(c: Ctx, k: Copy, x: number, w: number, size: number, color: string, accent: string, o: { face?: Face; sep?: boolean; upper?: boolean; ls?: number } = {}): Obj[] {
  const out: Obj[] = [];
  const rows = [k.date, k.time, k.place].filter(Boolean) as string[];
  rows.forEach((r, i) => {
    out.push(c.text(r, { x, y: 0, w, size, name: i === 0 ? 'Date' : i === 1 ? 'Time' : 'Venue', color, align: 'center', maxLines: 2, ...(o.face ? { face: o.face } : { role: o.upper ? 'label' : 'body' }), ...(o.ls !== undefined ? { ls: o.ls } : {}) }));
  });
  void accent;
  return out;
}

/** Stack objects vertically starting at y with gap; returns bottom. */
export function flow(objs: Obj[], y: number, gap: number): number {
  for (const o of objs) { o.y = Math.round(y * 100) / 100; y += o.h + gap; }
  return y - gap;
}

export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };

/* ======================================================================
 * ART — every function returns path data in a w × h box (union-safe pp()).
 * ==================================================================== */

/** Classic heart (parametric curve), centred in the box. */
export function heartPts(cx: number, cy: number, w: number, h: number, a = 0, n = 64): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([cx + (x / 32) * w, cy - ((y + 2.5) / 30) * h]);
  }
  return a ? rotAll(pts, a, [cx, cy]) : pts;
}
export const heart = (w: number, h: number) => pp(heartPts(w / 2, h / 2, w, h));
/** Heart outline ring (stroke-like band). */
export const heartRing = (w: number, h: number, t: number) => pp(heartPts(w / 2, h / 2, w, h)) + hole(heartPts(w / 2, h / 2 + t * 0.15, w - 2.2 * t, h - 2.2 * t));
/** Scattered hearts (seeded). */
export function heartsField(w: number, h: number, r: () => number, n: number, smin: number, smax: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, tries = 0; i < n && tries < n * 8; tries++) {
    const s = smin + r() * (smax - smin), x = r() * (w - s) + s / 2, y = r() * (h - s) + s / 2;
    if (avoid && x > avoid.x - s && x < avoid.x + avoid.w + s && y > avoid.y - s && y < avoid.y + avoid.h + s) continue;
    d += pp(heartPts(x, y, s, s * 0.92, (r() - 0.5) * 0.7));
    i++;
  }
  return d;
}
/** Leaf polygon from base point along angle a. */
export function leafPts(x: number, y: number, a: number, len: number, wid: number, n = 14): Pt[] {
  const L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, half = Math.sin(Math.PI * t) ** 0.85 * wid / 2 * (1 - 0.25 * t);
    L.push([t * len, -half]); R.push([t * len, half]);
  }
  const pts = [...L, ...R.reverse().slice(1, -1)];
  return pts.map(([px, py]) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)] as Pt);
}
/** Quadratic curve points. */
export const qpts = (a: Pt, b: Pt, ctl: Pt, n = 24): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [m * m * a[0] + 2 * m * t * ctl[0] + t * t * b[0], m * m * a[1] + 2 * m * t * ctl[1] + t * t * b[1]] as Pt; });
/** Leafy branch along a quadratic curve: { stem, leaves }. */
export function branch(a: Pt, b: Pt, bend: number, n: number, leafLen: number, leafWid: number, stemT: number, o: { tipLeaf?: boolean; spread?: number } = {}) {
  const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const ctl: Pt = [mid[0] - (dy / L) * bend, mid[1] + (dx / L) * bend];
  const pts = qpts(a, b, ctl, 30);
  let leaves = '';
  const spread = o.spread ?? 0.75;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), idx = Math.round(t * 30), p = pts[idx]!, q = pts[Math.min(30, idx + 1)]!, ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const side = i % 2 ? 1 : -1, sc = 1 - t * 0.35;
    leaves += pp(leafPts(p[0], p[1], ang + side * spread, leafLen * sc, leafWid * sc));
  }
  if (o.tipLeaf !== false) { const p = pts[29]!, q = pts[30]!; leaves += pp(leafPts(q[0], q[1], Math.atan2(q[1] - p[1], q[0] - p[0]), leafLen * 0.7, leafWid * 0.7)); }
  return { stem: thick(pts, stemT, false), leaves };
}
/** Flower bloom: petals around a centre. Returns [petals, centre]. */
export function bloom(cx: number, cy: number, r: number, petals = 6, a0 = 0, round = 0.62): [string, string] {
  let p = '';
  for (let i = 0; i < petals; i++) {
    const a = a0 + (i / petals) * Math.PI * 2;
    p += pp(ellPts(cx + Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.5, r * 0.52, r * 0.52 * round, a, 28));
  }
  return [p, disc(cx, cy, r * 0.28)];
}
/** Rose head: layered petals + swirl. Returns [outer, inner, swirl]. */
export function rose(cx: number, cy: number, r: number): [string, string, string] {
  let outer = '';
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; outer += pp(ellPts(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42, r * 0.56, r * 0.46, a, 30)); }
  const inner = pp(ellPts(cx, cy, r * 0.6, r * 0.56, 0, 36));
  const sw: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * Math.PI * 3.2, rr = r * (0.08 + 0.42 * t); sw.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9]); }
  return [outer, inner, thick(sw, r * 0.07)];
}
/** Tulip head (cup with three points). */
export function tulip(cx: number, cy: number, w: number, h: number): string {
  const pts: Pt[] = [[cx - w / 2, cy - h * 0.25], [cx - w * 0.3, cy - h / 2], [cx - w * 0.12, cy - h * 0.18], [cx, cy - h / 2], [cx + w * 0.12, cy - h * 0.18], [cx + w * 0.3, cy - h / 2], [cx + w / 2, cy - h * 0.25]];
  const bot = ellPts(cx, cy - h * 0.2, w / 2, h * 0.7, 0, 30, 0, Math.PI);
  return pp([...pts, ...bot.slice(1)]);
}
/** Bouquet: n blooms + stems + wrap. Returns { stems, leaves, blooms:[petals,centres], wrap, tie }. */
export function bouquet(w: number, h: number) {
  const cx = w / 2, top = h * 0.36;
  const heads: [number, number, number][] = [[cx, top - h * 0.12, w * 0.15], [cx - w * 0.22, top, w * 0.13], [cx + w * 0.22, top, w * 0.13], [cx - w * 0.1, top + h * 0.1, w * 0.12], [cx + w * 0.12, top + h * 0.1, w * 0.12]];
  let stems = '', leaves = '', pet = '', cen = '';
  const knot: Pt = [cx, h * 0.7];
  heads.forEach(([x, y, r], i) => {
    stems += thick(qpts([x, y], knot, [(x + cx) / 2, (y + knot[1]) / 2 + h * 0.03]), w * 0.012, false);
    const [p, ce] = i % 2 ? rose(x, y, r) : bloom(x, y, r, 6, i * 0.4);
    pet += p; cen += ce;
  });
  for (const s of [-1, 1]) leaves += pp(leafPts(cx, h * 0.55, -Math.PI / 2 + s * 1.05, w * 0.3, w * 0.1)) + pp(leafPts(cx, h * 0.6, -Math.PI / 2 + s * 0.6, w * 0.26, w * 0.08));
  const wrap = pp([[cx - w * 0.2, h * 0.55], [cx + w * 0.2, h * 0.55], [cx + w * 0.05, h * 0.98], [cx - w * 0.05, h * 0.98]]);
  const tie = pp(ellPts(cx - w * 0.06, h * 0.7, w * 0.07, w * 0.035, -0.4, 20)) + pp(ellPts(cx + w * 0.06, h * 0.7, w * 0.07, w * 0.035, 0.4, 20)) + disc(cx, h * 0.7, w * 0.025);
  return { stems, leaves, petals: pet, centres: cen, wrap, tie };
}
/** Leaf wreath ring around (cx, cy). */
export function wreathRing(cx: number, cy: number, R: number, n: number, len: number, wid: number, gapFrom = -1, gapTo = -1): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    if (gapFrom >= 0 && i >= gapFrom && i <= gapTo) continue;
    const p: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    d += pp(leafPts(p[0], p[1], a + Math.PI / 2 + (i % 2 ? 0.55 : -0.55) * 0.8 + 0.25, len, wid));
  }
  return d;
}

/* ---- autumn / halloween ---- */
/** Pumpkin: { body, ribs, stem, leaf }. */
export function pumpkin(w: number, h: number) {
  const cy = h * 0.58, rx = w * 0.5, ry = h * 0.4;
  let body = '';
  const lobes = [[-0.62, 0.42], [0.62, 0.42], [-0.3, 0.52], [0.3, 0.52], [0, 0.5]];
  for (const [o, s] of lobes) body += pp(ellPts(w / 2 + o! * rx * 0.62, cy, rx * s!, ry, 0, 36));
  let ribs = '';
  for (const o of [-0.45, -0.15, 0.15, 0.45]) {
    const x = w / 2 + o * rx;
    ribs += thick(qpts([x, cy - ry * 0.85], [x, cy + ry * 0.85], [x + o * rx * 0.5, cy]), w * 0.018);
  }
  const stem = pp([[w * 0.47, cy - ry * 0.85], [w * 0.53, cy - ry * 0.85], [w * 0.58, h * 0.04], [w * 0.52, h * 0.02]]);
  const leaf = pp(leafPts(w * 0.53, cy - ry * 0.88, -0.35, w * 0.26, w * 0.12));
  return { body, ribs, stem, leaf };
}
/** Friendly jack-o'-lantern face for a pumpkin box (eyes, nose, smile). */
export function jackFace(w: number, h: number): string {
  const cy = h * 0.58;
  return pp([[w * 0.3, cy - h * 0.04], [w * 0.4, cy - h * 0.04], [w * 0.35, cy - h * 0.16]]) +
    pp([[w * 0.6, cy - h * 0.04], [w * 0.7, cy - h * 0.04], [w * 0.65, cy - h * 0.16]]) +
    pp([[w * 0.47, cy + h * 0.04], [w * 0.53, cy + h * 0.04], [w * 0.5, cy - h * 0.02]]) +
    pp([[w * 0.26, cy + h * 0.1], [w * 0.36, cy + h * 0.13], [w * 0.4, cy + h * 0.1], [w * 0.45, cy + h * 0.14], [w * 0.5, cy + h * 0.11], [w * 0.55, cy + h * 0.14], [w * 0.6, cy + h * 0.1], [w * 0.64, cy + h * 0.13], [w * 0.74, cy + h * 0.1], [w * 0.62, cy + h * 0.24], [w * 0.38, cy + h * 0.24]]);
}
/** Bat silhouette (wings spread). */
export function bat(w: number, h: number): string {
  const cx = w / 2;
  const wing = (s: number): Pt[] => [[cx, h * 0.35], [cx + s * w * 0.18, h * 0.15], [cx + s * w * 0.42, h * 0.05], [cx + s * w * 0.5, h * 0.4], [cx + s * w * 0.4, h * 0.36], [cx + s * w * 0.33, h * 0.62], [cx + s * w * 0.24, h * 0.5], [cx + s * w * 0.14, h * 0.72], [cx, h * 0.6]];
  return pp(wing(1)) + pp(wing(-1)) + pp(ellPts(cx, h * 0.48, w * 0.07, h * 0.26, 0, 20)) + pp([[cx - w * 0.06, h * 0.3], [cx - w * 0.05, h * 0.12], [cx - w * 0.015, h * 0.26], [cx + w * 0.015, h * 0.26], [cx + w * 0.05, h * 0.12], [cx + w * 0.06, h * 0.3]]);
}
/** Friendly ghost: { body, face }. */
export function ghost(w: number, h: number) {
  const top = ellPts(w / 2, h * 0.42, w * 0.42, h * 0.42, 0, 30, Math.PI, Math.PI * 2);
  const bottom: Pt[] = [];
  const n = 4;
  for (let i = 0; i <= n * 6; i++) { const t = i / (n * 6), x = w * 0.92 - t * w * 0.84; bottom.push([x, h * 0.92 + Math.sin(t * n * Math.PI * 2) * h * 0.05 - (1 - Math.abs(t - 0.5) * 2) * h * 0.02]); }
  const body = pp([...top, [w * 0.92, h * 0.42], ...bottom, [w * 0.08, h * 0.42]]);
  const face = pp(ellPts(w * 0.38, h * 0.4, w * 0.055, h * 0.075, 0, 18)) + pp(ellPts(w * 0.62, h * 0.4, w * 0.055, h * 0.075, 0, 18)) + pp(ellPts(w * 0.5, h * 0.56, w * 0.06, h * 0.05, 0, 18));
  return { body, face };
}
/** Corner spider web anchored at the top-left of the box (thin strands). */
export function webD(w: number, h: number, t: number, rings = 5, spokes = 6): string {
  let d = '';
  const R = Math.hypot(w, h) * 0.98;
  const ang = (i: number) => (i / (spokes - 1)) * (Math.PI / 2);
  for (let i = 0; i < spokes; i++) d += thick([[0, 0], [Math.cos(ang(i)) * Math.min(R, i === 0 ? w : i === spokes - 1 ? h : R), Math.sin(ang(i)) * Math.min(R, i === 0 ? w : i === spokes - 1 ? h : R)]], t, false);
  for (let r = 1; r <= rings; r++) {
    const rr = (r / (rings + 0.4)) * Math.min(w, h);
    const pts: Pt[] = [];
    for (let i = 0; i < spokes; i++) {
      const a = ang(i);
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      if (i < spokes - 1) { const am = (ang(i) + ang(i + 1)) / 2; pts.push([Math.cos(am) * rr * 0.86, Math.sin(am) * rr * 0.86]); }
    }
    d += thick(pts, t * 0.8, false);
  }
  return d;
}
/** Spider hanging from a thread: { thread, body }. */
export function spider(w: number, h: number, t: number) {
  const cx = w / 2, by = h * 0.82, r = w * 0.18;
  let legs = '';
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = by - r * 0.4 + i * r * 0.3; legs += thick([[cx, y], [cx + s * r * 1.5, y - r * (0.6 - i * 0.25)], [cx + s * r * 2.1, y + r * (0.2 + i * 0.15)]], t, false); }
  return { thread: thick([[cx, 0], [cx, by - r]], t * 0.7, false), body: pp(ellPts(cx, by, r, r * 1.05, 0, 24)) + disc(cx, by - r * 1.05, r * 0.6) + legs };
}
/** Wrapped candy: { body, ends }. */
export function candy(w: number, h: number) {
  const cx = w / 2, cy = h / 2;
  return { body: pp(ellPts(cx, cy, w * 0.26, h * 0.32, 0, 28)), ends: pp([[cx - w * 0.2, cy], [0, cy - h * 0.4], [w * 0.06, cy], [0, cy + h * 0.4]]) + pp([[cx + w * 0.2, cy], [w, cy - h * 0.4], [w * 0.94, cy], [w, cy + h * 0.4]]) };
}
/** Maple leaf (polar outline) + stem. */
export function maple(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.55, R = Math.min(w, h) * 0.48;
  const pts: Pt[] = [];
  for (let i = 0; i < 200; i++) {
    const t = (i / 200) * Math.PI * 2;
    // five main lobes with serration, flattened at the bottom stem
    const lobes = 0.62 + 0.38 * Math.abs(Math.cos(2.5 * (t + Math.PI / 2))) ** 0.6, serr = 1 + 0.07 * Math.cos(15 * t);
    let r = R * lobes * serr;
    const down = Math.cos(t - Math.PI / 2);
    if (down > 0.82) r *= 0.45;
    pts.push([cx + Math.cos(t) * r, cy - Math.sin(t) * r * 1.02 + (down > 0 ? 0 : 0)]);
  }
  return pp(pts) + thick([[cx, cy], [cx + R * 0.05, h * 0.99]], R * 0.07);
}
/** Oak-style wavy leaf with a midrib slot. */
export function oak(w: number, h: number): string {
  const pts: Pt[] = [];
  const n = 120;
  for (let i = 0; i <= n; i++) { const t = i / n, half = Math.sin(Math.PI * t) ** 0.7 * w * 0.42 * (1 + 0.22 * Math.sin(t * Math.PI * 9)); pts.push([w / 2 + half, h * 0.06 + t * h * 0.84]); }
  for (let i = n; i >= 0; i--) { const t = i / n, half = Math.sin(Math.PI * t) ** 0.7 * w * 0.42 * (1 + 0.22 * Math.sin(t * Math.PI * 9 + 0.6)); pts.push([w / 2 - half, h * 0.06 + t * h * 0.84]); }
  return pp(pts) + thick([[w / 2, h * 0.88], [w / 2, h]], w * 0.05);
}
/** Acorn: [cap, nut]. */
export function acorn(w: number, h: number): [string, string] {
  const cap = pp(ellPts(w / 2, h * 0.36, w * 0.48, h * 0.2, 0, 28, Math.PI, Math.PI * 2).concat([[w * 0.98, h * 0.42], [w * 0.02, h * 0.42]])) + thick([[w / 2, h * 0.17], [w * 0.56, h * 0.02]], w * 0.08);
  const nut = pp([...ellPts(w / 2, h * 0.42, w * 0.4, h * 0.56, 0, 30, 0, Math.PI)]);
  return [cap, nut];
}
/** Wheat stalk: stem + grain pairs. */
export function wheat(w: number, h: number): string {
  let d = thick([[w / 2, h * 0.12], [w / 2, h]], w * 0.06, false);
  for (let i = 0; i < 7; i++) {
    const y = h * 0.1 + i * h * 0.075;
    d += pp(leafPts(w / 2, y + h * 0.07, -Math.PI / 2 - 0.5, h * 0.11, w * 0.24)) + pp(leafPts(w / 2, y + h * 0.07, -Math.PI / 2 + 0.5, h * 0.11, w * 0.24));
  }
  return d + pp(leafPts(w / 2, h * 0.14, -Math.PI / 2, h * 0.12, w * 0.24));
}
/** Pie: { dish, crust, lattice, steam }. */
export function pie(w: number, h: number) {
  const cx = w / 2, cy = h * 0.5;
  const dish = pp([...ellPts(cx, cy, w * 0.5, h * 0.22, 0, 40, 0, Math.PI), [0, cy]]) + pp(rectP(w * 0.02, cy, w * 0.96, h * 0.14).map(([x, y]) => [x, y] as Pt)) + pp(ellPts(cx, cy + h * 0.14, w * 0.48, h * 0.2, 0, 40, 0, Math.PI));
  const crust = pp(ellPts(cx, cy, w * 0.47, h * 0.18, 0, 40));
  let lat = '';
  for (let i = -2; i <= 2; i++) {
    const x = cx + i * w * 0.15;
    const half = Math.sqrt(Math.max(0, 1 - ((x - cx) / (w * 0.43)) ** 2)) * h * 0.16;
    lat += pp(rectP(x - w * 0.025, cy - half, w * 0.05, half * 2));
    const y = cy + i * h * 0.06, hw = Math.sqrt(Math.max(0, 1 - ((y - cy) / (h * 0.17)) ** 2)) * w * 0.42;
    lat += pp(rectP(cx - hw, y - h * 0.018, hw * 2, h * 0.036));
  }
  const steam = [-1, 0, 1].map((s) => thick(Array.from({ length: 13 }, (_, i) => [cx + s * w * 0.14 + Math.sin(i / 2) * w * 0.025, cy - h * 0.22 - i * h * 0.018] as Pt), w * 0.018)).join('');
  return { dish, crust, lattice: lat, steam };
}

/* ---- winter / christmas ---- */
/** Holly sprig: [leaves, berries]. */
export function holly(w: number, h: number): [string, string] {
  const spiky = (cx: number, cy: number, a: number, len: number, wid: number) => {
    const pts: Pt[] = [];
    const n = 5;
    for (let i = 0; i <= n * 2; i++) { const t = i / (n * 2), k = i % 2 ? 0.72 : 1; pts.push([t * len, -Math.sin(Math.PI * t) * wid / 2 * k]); }
    for (let i = n * 2 - 1; i > 0; i--) { const t = i / (n * 2), k = i % 2 ? 0.72 : 1; pts.push([t * len, Math.sin(Math.PI * t) * wid / 2 * k]); }
    return pp(rotAll(pts.map(([x, y]) => [cx + x, cy + y] as Pt), a, [cx, cy]));
  };
  const cx = w / 2, cy = h * 0.55;
  const leaves = spiky(cx, cy, -2.6, w * 0.48, h * 0.36) + spiky(cx, cy, -0.5, w * 0.48, h * 0.36) + spiky(cx, cy, 1.5, w * 0.36, h * 0.3);
  const berries = disc(cx - w * 0.06, cy - h * 0.04, w * 0.07) + disc(cx + w * 0.07, cy - h * 0.06, w * 0.07) + disc(cx, cy + h * 0.08, w * 0.07);
  return [leaves, berries];
}
/** Christmas ornament: { ball, cap, band, loop }. */
export function ornament(w: number, h: number) {
  const r = Math.min(w / 2, h * 0.4), cy = h - r;
  return {
    ball: disc(w / 2, cy, r, 40),
    band: pp(rectP(w / 2 - r, cy - r * 0.12, 2 * r, r * 0.24).map(([x, y]) => { const dx = x - w / 2; const lim = Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)); return [w / 2 + Math.sign(dx) * Math.min(Math.abs(dx), lim), y] as Pt; })),
    cap: pp(rectP(w / 2 - r * 0.28, cy - r - r * 0.24, r * 0.56, r * 0.28)),
    loop: pp(ellPts(w / 2, cy - r - r * 0.32, r * 0.14, r * 0.12, 0, 16)) + hole(ellPts(w / 2, cy - r - r * 0.32, r * 0.07, r * 0.06, 0, 12)),
  };
}
/** Candy cane centre line (for thick()). */
export const canePts = (w: number, h: number): Pt[] => [[w * 0.62, h], [w * 0.62, h * 0.3], ...ellPts(w * 0.4, h * 0.3, w * 0.22, h * 0.2, 0, 16, 0, -Math.PI).slice(1), [w * 0.18, h * 0.42]];
/** Snowy house: { walls, roof, snow, windows }. */
export function house(w: number, h: number) {
  const wy = h * 0.45;
  return {
    walls: pp(rectP(w * 0.1, wy, w * 0.8, h - wy)),
    roof: pp([[0, wy + h * 0.04], [w / 2, h * 0.08], [w, wy + h * 0.04]]),
    snow: pp([[0, wy + h * 0.04], [w / 2, h * 0.08], [w, wy + h * 0.04], [w * 0.92, wy + h * 0.06], [w / 2, h * 0.16], [w * 0.08, wy + h * 0.06]]) + pp(ellPts(w * 0.25, h * 0.2, w * 0.06, h * 0.03, 0, 12)),
    windows: pp(rectP(w * 0.22, wy + h * 0.12, w * 0.18, h * 0.16)) + pp(rectP(w * 0.6, wy + h * 0.12, w * 0.18, h * 0.16)) + pp(rectP(w * 0.42, h * 0.72, w * 0.16, h * 0.28)),
  };
}
/** Stocking: [sock, cuff]. */
export function stocking(w: number, h: number): [string, string] {
  const sock = pp([[w * 0.2, h * 0.2], [w * 0.62, h * 0.2], [w * 0.62, h * 0.6], ...ellPts(w * 0.62, h * 0.78, w * 0.36, h * 0.2, 0, 20, -Math.PI / 2, Math.PI / 2).slice(1), [w * 0.42, h * 0.98], ...ellPts(w * 0.3, h * 0.78, w * 0.22, h * 0.2, 0, 16, Math.PI / 2, Math.PI)]);
  return [sock, pp(rectP(w * 0.14, 0, w * 0.54, h * 0.22))];
}
/** Simple layered fir (triangles + trunk). */
export function firTree(w: number, h: number, tiers = 3): [string, string] {
  let d = '';
  for (let i = 0; i < tiers; i++) {
    const t0 = (i / tiers) * 0.78, t1 = ((i + 1) / tiers) * 0.82 + 0.02, hw = w * (0.22 + 0.28 * ((i + 1) / tiers));
    d += pp([[w / 2, h * t0], [w / 2 + hw, h * t1], [w / 2 - hw, h * t1]]);
  }
  return [d, pp(rectP(w * 0.45, h * 0.84, w * 0.1, h * 0.16))];
}
/** Knit band motifs for sweater patterns. kind: 'diamond' | 'cross' | 'zig' | 'dots' | 'tree' | 'flake'. */
export function knit(w: number, h: number, kind: string, cell: number): string {
  let d = '';
  const n = Math.floor(w / cell);
  const x0 = (w - n * cell) / 2;
  for (let i = 0; i < n; i++) {
    const cx = x0 + i * cell + cell / 2, cy = h / 2, s = cell * 0.42;
    if (kind === 'diamond') d += pp([[cx, cy - h * 0.42], [cx + s, cy], [cx, cy + h * 0.42], [cx - s, cy]]);
    else if (kind === 'cross') d += pp(rectP(cx - s * 0.25, cy - s, s * 0.5, 2 * s)) + pp(rectP(cx - s, cy - s * 0.25, 2 * s, s * 0.5));
    else if (kind === 'zig') d += pp([[cx - cell / 2, cy + h * 0.2], [cx, cy - h * 0.3], [cx + cell / 2, cy + h * 0.2], [cx + cell / 2, cy + h * 0.42], [cx, cy - h * 0.08], [cx - cell / 2, cy + h * 0.42]]);
    else if (kind === 'dots') d += disc(cx, cy, s * 0.35, 12);
    else if (kind === 'tree') d += pp([[cx, cy - h * 0.45], [cx + s, cy + h * 0.3], [cx - s, cy + h * 0.3]]) + pp(rectP(cx - s * 0.18, cy + h * 0.3, s * 0.36, h * 0.15));
    else { for (let k = 0; k < 4; k++) d += pp(rotAll(rectP(cx - s * 0.1, cy - s, s * 0.2, 2 * s), (k * Math.PI) / 4, [cx, cy])); }
  }
  return d;
}

/* ---- party / new year ---- */
/** Champagne flute: { glass, liquid, bubbles } (tilt in radians about the base). */
export function flute(w: number, h: number, tilt = 0) {
  const cx = w / 2, bowlTop = 0, bowlBot = h * 0.58, bw = w * 0.42;
  const bowl: Pt[] = [[cx - bw / 2, bowlTop], [cx + bw / 2, bowlTop], [cx + bw * 0.42, bowlBot * 0.85], [cx + bw * 0.1, bowlBot], [cx - bw * 0.1, bowlBot], [cx - bw * 0.42, bowlBot * 0.85]];
  const stem = rectP(cx - w * 0.02, bowlBot, w * 0.04, h * 0.34);
  const base = ellPts(cx, h * 0.96, w * 0.26, h * 0.04, 0, 24);
  const liq: Pt[] = [[cx - bw * 0.46, h * 0.16], [cx + bw * 0.46, h * 0.16], [cx + bw * 0.4, bowlBot * 0.85], [cx + bw * 0.09, bowlBot * 0.97], [cx - bw * 0.09, bowlBot * 0.97], [cx - bw * 0.4, bowlBot * 0.85]];
  const piv: Pt = [cx, h];
  const R = (p: Pt[]) => (tilt ? rotAll(p, tilt, piv) : p);
  let bub = '';
  [[0.02, 0.28, 0.022], [-0.06, 0.38, 0.016], [0.07, 0.44, 0.018], [-0.02, 0.5, 0.014], [0.04, 0.22, 0.012]].forEach(([dx, y, r]) => (bub += pp(R(ellPts(cx + dx! * w * 2, h * y!, w * r! * 2, w * r! * 2, 0, 12)))));
  return { glass: pp(R(bowl)) + pp(R(stem)) + pp(R(base)), liquid: pp(R(liq)), bubbles: bub };
}
/** Streamer curl (thick sine ribbon). */
export function streamer(w: number, h: number, t: number, waves = 2.5, phase = 0): string {
  return thick(Array.from({ length: 41 }, (_, i) => [(i / 40) * w, h / 2 + Math.sin((i / 40) * waves * Math.PI * 2 + phase) * h * 0.4] as Pt), t);
}
/** Disco ball: { tilesA, tilesB, cap, string } — square facets inside a circle. */
export function disco(w: number, h: number, n = 9) {
  const r = Math.min(w, h * 0.86) / 2, cx = w / 2, cy = h - r;
  const cell = (2 * r) / n;
  let A = '', B = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = cx - r + i * cell, y = cy - r + j * cell, mx = x + cell / 2, my = y + cell / 2;
    if (Math.hypot(mx - cx, my - cy) > r - cell * 0.35) continue;
    const sq = pp(rectP(x + cell * 0.07, y + cell * 0.07, cell * 0.86, cell * 0.86));
    if ((i * 7 + j * 3) % 5 < 2) A += sq; else B += sq;
  }
  return { tilesA: A, tilesB: B, cap: pp(rectP(cx - r * 0.12, cy - r - r * 0.12, r * 0.24, r * 0.14)), string: pp(rectP(cx - r * 0.015, 0, r * 0.03, cy - r - r * 0.1)), ball: disc(cx, cy, r, 48) };
}
/** Martini-style cocktail glass: { glass, drink, olive }. */
export function cocktail(w: number, h: number) {
  const cx = w / 2;
  return {
    glass: pp([[0, 0], [w, 0], [cx + w * 0.02, h * 0.5], [cx + w * 0.02, h * 0.92], [cx + w * 0.22, h * 0.96], [cx + w * 0.22, h], [cx - w * 0.22, h], [cx - w * 0.22, h * 0.96], [cx - w * 0.02, h * 0.92], [cx - w * 0.02, h * 0.5]]),
    drink: pp([[w * 0.08, h * 0.06], [w * 0.92, h * 0.06], [cx, h * 0.46]]),
    olive: disc(w * 0.62, h * 0.16, w * 0.07) + thick([[w * 0.44, h * 0.3], [w * 0.8, -h * 0.04]], w * 0.02),
  };
}
/** Clock face ticks + hands for given hour/minute: { ticks, hands }. */
export function clockFace(s: number, hr: number, mn: number) {
  const c = s / 2;
  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0, l = big ? s * 0.08 : s * 0.03, t = big ? s * 0.018 : s * 0.007;
    ticks += pp(rotAll(rectP(c - t / 2, s * 0.04, t, l), a, [c, c]));
  }
  const ha = ((hr % 12) / 12 + mn / 720) * Math.PI * 2, ma = (mn / 60) * Math.PI * 2;
  const hands = pp(rotAll(rectP(c - s * 0.016, c - s * 0.26, s * 0.032, s * 0.3), ha, [c, c])) + pp(rotAll(rectP(c - s * 0.011, c - s * 0.4, s * 0.022, s * 0.44), ma, [c, c])) + disc(c, c, s * 0.03);
  return { ticks, hands };
}
/** Balloon (round with knot) + curly string: { balloon, string }. */
export function balloon(w: number, h: number, t: number, phase = 0) {
  const r = w / 2, cy = r * 1.1;
  return {
    balloon: pp([...ellPts(w / 2, cy, r, r * 1.12, 0, 36)]) + pp([[w / 2, cy + r * 1.08], [w / 2 + r * 0.12, cy + r * 1.24], [w / 2 - r * 0.12, cy + r * 1.24]]),
    string: thick(Array.from({ length: 25 }, (_, i) => [w / 2 + Math.sin(i / 3 + phase) * w * 0.06, cy + r * 1.24 + (i / 24) * (h - cy - r * 1.24)] as Pt), t, false),
    shine: pp(ellPts(w / 2 - r * 0.42, cy - r * 0.45, r * 0.12, r * 0.24, 0.5, 14)),
  };
}

/* ---- baby / graduation / formal ---- */
/** Puffy cloud (union of circles, flat bottom). */
export function cloudD(w: number, h: number): string {
  return disc(w * 0.28, h * 0.62, h * 0.36) + disc(w * 0.5, h * 0.42, h * 0.42) + disc(w * 0.72, h * 0.6, h * 0.34) + pp(rectP(w * 0.12, h * 0.6, w * 0.76, h * 0.4).map(([x, y]) => [x, Math.min(y, h)] as Pt)) + disc(w * 0.13, h * 0.8, h * 0.2) + disc(w * 0.87, h * 0.8, h * 0.2);
}
/** 5-point star polygon. */
export function starPts(cx: number, cy: number, r: number, n = 5, inner = 0.45, a0 = -Math.PI / 2): Pt[] {
  return Array.from({ length: n * 2 }, (_, i) => { const a = a0 + (i * Math.PI) / n, k = i % 2 ? inner : 1; return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k] as Pt; });
}
/** Scattered stars and dots (seeded). */
export function starField(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, k = 0.4 + r() * 0.8; d += i % 3 ? disc(x, y, s * 0.18 * k, 10) : pp(starPts(x, y, s * 0.5 * k, 4, 0.35)); }
  return d;
}
/** Baby onesie silhouette. */
export function onesie(w: number, h: number): string {
  const neck = ellPts(w / 2, 0, w * 0.16, h * 0.1, 0, 16, 0, Math.PI).reverse();
  return pp([[w * 0.3, 0], ...neck.slice(1, -1), [w * 0.7, 0], [w, h * 0.16], [w * 0.88, h * 0.36], [w * 0.76, h * 0.3], [w * 0.76, h * 0.74], [w * 0.62, h * 0.98], [w * 0.38, h * 0.98], [w * 0.24, h * 0.74], [w * 0.24, h * 0.3], [w * 0.12, h * 0.36], [0, h * 0.16]]);
}
/** Rattle: { head, handle }. */
export function rattle(w: number, h: number) {
  return { head: disc(w * 0.5, w * 0.42, w * 0.4), handle: thick([[w * 0.5, w * 0.8], [w * 0.5, h * 0.9]], w * 0.12) + pp(ellPts(w * 0.5, h * 0.92, w * 0.18, w * 0.12, 0, 18)) };
}
/** Graduation mortarboard: { board, cap, tassel }. */
export function mortarboard(w: number, h: number) {
  const top: Pt[] = [[w / 2, 0], [w, h * 0.22], [w / 2, h * 0.44], [0, h * 0.22]];
  return {
    board: pp(top),
    cap: pp([[w * 0.22, h * 0.32], [w / 2, h * 0.44], [w * 0.78, h * 0.32], [w * 0.76, h * 0.7], ...ellPts(w / 2, h * 0.7, w * 0.26, h * 0.12, 0, 20, 0, Math.PI).slice(1, -1), [w * 0.24, h * 0.7]]),
    tassel: thick([[w / 2, h * 0.22], [w * 0.86, h * 0.36], [w * 0.86, h * 0.72]], w * 0.022, false) + pp([[w * 0.84, h * 0.7], [w * 0.88, h * 0.7], [w * 0.92, h * 0.96], [w * 0.8, h * 0.96]]) + disc(w / 2, h * 0.22, w * 0.03),
  };
}
/** Rolled diploma with ribbon: { paper, ends, ribbon }. */
export function diploma(w: number, h: number) {
  return {
    paper: pp(rectP(w * 0.06, h * 0.3, w * 0.88, h * 0.4)),
    ends: pp(ellPts(w * 0.06, h * 0.5, w * 0.06, h * 0.2, 0, 20)) + pp(ellPts(w * 0.94, h * 0.5, w * 0.06, h * 0.2, 0, 20)),
    ribbon: pp(rectP(w * 0.44, h * 0.28, w * 0.1, h * 0.44)) + pp([[w * 0.46, h * 0.6], [w * 0.4, h], [w * 0.47, h * 0.92], [w * 0.5, h * 0.98], [w * 0.5, h * 0.62]]) + pp([[w * 0.52, h * 0.62], [w * 0.52, h * 0.98], [w * 0.56, h * 0.9], [w * 0.62, h * 0.98], [w * 0.54, h * 0.6]]),
  };
}
/** Award rosette with tails: { tails, outer, inner }. */
export function rosetteSeal(w: number, h: number, spikes = 30) {
  const r = w / 2, cy = r;
  const outer: Pt[] = Array.from({ length: spikes * 2 }, (_, i) => { const a = (i / (spikes * 2)) * Math.PI * 2, k = i % 2 ? 0.9 : 1; return [r + Math.cos(a) * r * k, cy + Math.sin(a) * r * k] as Pt; });
  return {
    tails: pp([[r * 0.45, cy + r * 0.4], [r * 0.85, cy + r * 0.55], [r * 0.6, h], [r * 0.45, h * 0.9], [r * 0.25, h * 0.97]]) + pp([[r * 1.55, cy + r * 0.4], [r * 1.15, cy + r * 0.55], [r * 1.4, h], [r * 1.55, h * 0.9], [r * 1.75, h * 0.97]]),
    outer: pp(outer),
    inner: disc(r, cy, r * 0.72, 40),
  };
}
/** Dove in flight (original simple geometry), facing right. */
export function dove(w: number, h: number): string {
  const body = pp(ellPts(w * 0.5, h * 0.6, w * 0.3, h * 0.14, -0.12, 36));
  const head = disc(w * 0.8, h * 0.48, h * 0.1, 24);
  const beak = pp([[w * 0.87, h * 0.46], [w * 0.97, h * 0.5], [w * 0.87, h * 0.53]]);
  const tail = pp([[w * 0.24, h * 0.6], [0, h * 0.5], [w * 0.04, h * 0.66], [0, h * 0.78], [w * 0.26, h * 0.7]]);
  const wingTop: Pt[] = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; wingTop.push([w * 0.36 + t * w * 0.28, h * 0.56 - Math.sin(t * Math.PI * 0.95) * h * 0.02 - (1 - t) * h * 0.5 * (1 - t * 0.4)]); }
  const wing = pp(([[w * 0.36, h * 0.6], ...wingTop.reverse(), [w * 0.62, h * 0.58]] as Pt[]).reverse());
  const wing2 = pp([[w * 0.4, h * 0.56], [w * 0.3, h * 0.12], [w * 0.44, h * 0.24], [w * 0.46, h * 0.08], [w * 0.54, h * 0.3], [w * 0.58, h * 0.56]]);
  return body + head + beak + tail + wing + wing2;
}
/** Tie: [tie, knot]. */
export function tieD(w: number, h: number): [string, string] {
  return [pp([[w * 0.38, h * 0.16], [w * 0.62, h * 0.16], [w * 0.78, h * 0.82], [w * 0.5, h], [w * 0.22, h * 0.82]]), pp([[w * 0.3, 0], [w * 0.7, 0], [w * 0.62, h * 0.17], [w * 0.38, h * 0.17]])];
}
/** Shirt collar wings. */
export const collarD = (w: number, h: number) => pp([[0, 0], [w * 0.36, 0], [w * 0.5, h * 0.25], [w * 0.3, h], [w * 0.04, h * 0.55]]) + pp([[w, 0], [w * 0.64, 0], [w * 0.5, h * 0.25], [w * 0.7, h], [w * 0.96, h * 0.55]]);
/** Envelope: { body, flap, inner }. */
export function envelope(w: number, h: number, open = false) {
  return {
    body: pp(rectP(0, 0, w, h)),
    inner: pp([[0, 0], [w / 2, h * 0.56], [w, 0], [w, h], [0, h]]),
    flap: open ? pp([[0, 0], [w, 0], [w / 2, -h * 0.52]]) : pp([[0, 0], [w, 0], [w / 2, h * 0.56]]),
    sides: pp([[0, h], [w * 0.42, h * 0.48], [w / 2, h * 0.52], [w * 0.58, h * 0.48], [w, h]]),
  };
}
/** Scalloped wax seal disc. */
export function scallopDisc(cx: number, cy: number, r: number, n = 14, depth = 0.08): string {
  return pp(Array.from({ length: n * 8 }, (_, i) => { const a = (i / (n * 8)) * Math.PI * 2; const k = 1 - depth + depth * Math.abs(Math.cos((a * n) / 2)); return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k] as Pt; }));
}
/** Candle with flame and glow: { glow, flame, wax, wick }. */
export function candleArt(w: number, h: number) {
  const cx = w / 2, fh = h * 0.2, by = fh * 1.25, bw = w * 0.34;
  const flame: Pt[] = [];
  for (let i = 0; i <= 30; i++) { const t = (i / 30) * Math.PI * 2; flame.push([cx + Math.sin(t) * w * 0.07 * (1 - Math.cos(t) * 0.1), fh * 0.55 - Math.cos(t) * fh * 0.5 + (Math.cos(t) > 0 ? -Math.cos(t) * fh * 0.3 : 0)]); }
  return {
    glow: disc(cx, fh * 0.6, w * 0.5, 48),
    flame: pp(flame),
    wax: pp([[cx - bw / 2, by], [cx - bw * 0.2, by - h * 0.012], [cx + bw * 0.1, by + h * 0.008], [cx + bw / 2, by - h * 0.004], [cx + bw / 2, h], [cx - bw / 2, h]]),
    wick: pp(rectP(cx - w * 0.008, fh * 0.9, w * 0.016, by - fh * 0.9 + 2)),
  };
}
/** Barcode-like stripe pattern (seeded widths). */
export function barcodeD(w: number, h: number, r: () => number): string {
  let d = '', x = 0;
  while (x < w) { const bw = (r() < 0.3 ? 0.035 : r() < 0.6 ? 0.018 : 0.01) * w; if (x + bw > w) break; d += pp(rectP(x, 0, bw, h)); x += bw + (0.012 + r() * 0.02) * w; }
  return d;
}
/** Ticket outline with semicircle notches at x = nx (top + bottom) and corner radius. */
export function ticketPts(w: number, h: number, nx: number, nr: number): string {
  const top = ellPts(nx, 0, nr, nr, 0, 16, Math.PI, 0).map(([x, y]) => [x, -y] as Pt);
  const bot = ellPts(nx, h, nr, nr, 0, 16, 0, -Math.PI).map(([x, y]) => [x, 2 * h - y] as Pt);
  void top; void bot;
  const pts: Pt[] = [[0, 0]];
  for (let i = 0; i <= 16; i++) { const a = Math.PI - (i / 16) * Math.PI; pts.push([nx + Math.cos(a) * nr, Math.sin(a) * nr]); }
  pts.push([w, 0], [w, h]);
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; pts.push([nx + Math.cos(a) * nr, h - Math.sin(a) * nr]); }
  pts.push([0, h]);
  return pp(pts);
}
/** Dashed vertical line made of small rects. */
export function dashV(h: number, t: number, dash: number, gap: number): string {
  let d = '';
  for (let y = 0; y < h; y += dash + gap) d += pp(rectP(0, y, t, Math.min(dash, h - y)));
  return d;
}
/** Dashed horizontal line made of small rects. */
export function dashH(w: number, t: number, dash: number, gap: number): string {
  let d = '';
  for (let x = 0; x < w; x += dash + gap) d += pp(rectP(x, 0, Math.min(dash, w - x), t));
  return d;
}
/** Confetti bits (rects, dots, triangles) seeded, avoiding a box. */
export function confettiD(w: number, h: number, r: () => number, n: number, s: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, tries = 0; i < n && tries < n * 8; tries++) {
    const x = r() * w, y = r() * h, k = 0.6 + r() * 0.8, a = r() * Math.PI;
    if (avoid && x > avoid.x - s && x < avoid.x + avoid.w + s && y > avoid.y - s && y < avoid.y + avoid.h + s) continue;
    const kind = i % 3;
    if (kind === 0) d += pp(rotAll(rectP(x - s * 0.5 * k, y - s * 0.2 * k, s * k, s * 0.4 * k), a, [x, y]));
    else if (kind === 1) d += disc(x, y, s * 0.3 * k, 10);
    else d += pp(rotAll([[x, y - s * 0.4 * k], [x + s * 0.4 * k, y + s * 0.3 * k], [x - s * 0.4 * k, y + s * 0.3 * k]], a, [x, y]));
    i++;
  }
  return d;
}
/** Snow: dots of varying size (seeded). */
export function snowD(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += disc(r() * w, r() * h, s * (0.25 + r() * 0.75), 10);
  return d;
}
/** Six-arm snowflake (thin). */
export function flake(s: number, t: number): string {
  const c = s / 2;
  let d = '';
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const R = (p: Pt) => rot(p, a, [c, c]);
    d += thick([R([c, c]), R([c, s * 0.04])], t, false) + thick([R([c, c - s * 0.28]), R([c - s * 0.12, c - s * 0.4])], t * 0.8, false) + thick([R([c, c - s * 0.28]), R([c + s * 0.12, c - s * 0.4])], t * 0.8, false);
  }
  return d;
}
/** Rolling hills band (bottom of box). */
export function hillsD(w: number, h: number, phase = 0, amp = 0.3): string {
  const pts: Pt[] = [[0, h]];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([t * w, h * (amp + (1 - amp) * 0.12) + Math.sin(t * Math.PI * 2.2 + phase) * h * amp * 0.6 + Math.sin(t * Math.PI * 5 + phase * 2) * h * amp * 0.2]); }
  pts.push([w, h]);
  return pp(pts);
}
/** Bare autumn tree silhouette: trunk + branches (thick polylines). */
export function bareTree(w: number, h: number, r: () => number): string {
  let d = pp([[w * 0.46, h], [w * 0.54, h], [w * 0.52, h * 0.45], [w * 0.48, h * 0.45]]);
  const grow = (x: number, y: number, a: number, len: number, t: number, depth: number) => {
    if (depth === 0 || len < 2) return;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    d += thick([[x, y], [x2, y2]], t, true);
    grow(x2, y2, a - 0.45 - r() * 0.2, len * 0.72, t * 0.7, depth - 1);
    grow(x2, y2, a + 0.4 + r() * 0.2, len * 0.7, t * 0.7, depth - 1);
  };
  grow(w * 0.5, h * 0.47, -Math.PI / 2, h * 0.2, w * 0.035, 5);
  return d;
}

/** Translate a pp()-style path (absolute "x y" pairs only). */
export const shiftPath = (d: string, dx: number, dy: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f(Number(a) + dx)} ${f(Number(b) + dy)}`);

/* ---------------- building blocks ---------------- */
/** Greenery colours (for light or dark backgrounds). */
export const greens = (dark: boolean) => (dark ? { leaf: '#9db99a', leaf2: '#7c9f7a', stem: '#b9cdb5' } : { leaf: '#86a17f', leaf2: '#5f7f5b', stem: '#6d8a67' });
/** Arch (round-top) unit mask for photos. */
export const ARCH = 'M0 1V.5C0 .22 .22 0 .5 0C.78 0 1 .22 1 .5V1Z';
export const OVAL = 'M.5 0C.78 0 1 .22 1 .5C1 .78 .78 1 .5 1C.22 1 0 .78 0 .5C0 .22 .22 0 .5 0Z';
export const HEART_MASK = (() => { const pts = heartPts(0.5, 0.5, 1, 1); return `M${pts.map(([x, y]) => `${(Math.round(x * 1000) / 1000)} ${(Math.round(y * 1000) / 1000)}`).join('L')}Z`; })();

/** Photo slot with tinted backing; frame = engine frame id or custom unit mask path ('M...'). */
export function photo(c: Ctx, x: number, y: number, w: number, h: number, frame: string, hint?: string, extra: Record<string, unknown> = {}): Obj {
  const custom = frame.startsWith('M');
  const o = c.photo(x, y, w, h, custom ? 'none' : frame, undefined, { ...(custom ? { mask: { d: frame } } : {}), ...extra } as never, hint);
  const art = c.lastPhotoArt;
  if (custom && art) art.mask = { d: frame };
  return o;
}

/** Thin rule with a centred diamond (ornament divider). Returns objects. */
export function divider(c: Ctx, cx: number, y: number, w: number, col: string, t = 0.18): Obj[] {
  const u = c.u, s = 1.4 * u;
  return [
    c.path(cx - w / 2, y - t * u / 2, w / 2 - s, t * u, pp(rectP(0, 0, w / 2 - s, t * u)), col, 'Divider'),
    c.path(cx + s, y - t * u / 2, w / 2 - s, t * u, pp(rectP(0, 0, w / 2 - s, t * u)), col, 'Divider'),
    c.path(cx - s * 0.6, y - s * 0.6, s * 1.2, s * 1.2, pp([[s * 0.6, 0], [s * 1.2, s * 0.6], [s * 0.6, s * 1.2], [0, s * 0.6]]), col, 'Divider ornament'),
  ];
}

/** Rectangular frame ring (path) inset by `inset` with thickness t. */
export function frameRing(c: Ctx, inset: number, t: number, col: string, name = 'Frame', r = 0) {
  const { W, H } = c;
  const outer = r ? rrect(inset, inset, W - 2 * inset, H - 2 * inset, r) : rectP(inset, inset, W - 2 * inset, H - 2 * inset);
  const inner = r ? rrect(inset + t, inset + t, W - 2 * inset - 2 * t, H - 2 * inset - 2 * t, Math.max(0, r - t)) : rectP(inset + t, inset + t, W - 2 * inset - 2 * t, H - 2 * inset - 2 * t);
  return c.path(0, 0, W, H, pp(outer) + hole(inner), col, name);
}

/** RSVP / CTA line as a pill or plain text. */
export function rsvp(c: Ctx, s: string | undefined, cx: number, y: number, size: number, bg: string, fg: string, outline = false, anchor: 'left' | 'center' | 'right' = 'center'): Obj[] {
  if (!s) return [];
  return pill(c, s, { x: cx, y, size, bg, color: outline ? bg : fg, anchor, name: 'RSVP', ...(outline ? { stroke: bg } : {}) });
}
