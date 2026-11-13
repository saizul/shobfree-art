/**
 * W5-B helpers for the w5b-* animated-post layouts (NOT a layout module, never spread into LAYOUTS).
 * Animation: `an()` sets enter / emphasis / exit on top-level objects, `done()` sets the page duration and enforces the
 * 50 % rule (every entrance ends and no exit starts before the middle of the page, so the static thumbnail equals the
 * settled frame). Text: `T()` (one text box), `col()` (fitted vertical stack that returns its objects by layer name).
 * Art: small original geometry (stars, bolts, arrows, rays, sparkles, waves) written for ShobFree Art.
 */
import type { AnimSpec, Obj, Page, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { faceOf, read, onColor, mix, withAlpha, contrast, pp, hole, ellPts, disc, rrect, starPts, heartPts, type Pt } from './w4d-kit.ts';
import { frame } from './w4m-kit.ts';
import { pill } from './common.ts';
import './w5b-fonts.ts';

export { faceOf, read, onColor, mix, withAlpha, contrast, pp, hole, ellPts, disc, rrect, starPts, heartPts, frame, pill };
export type { Pt };

/* ---------------- animation ---------------- */
type Enter = NonNullable<AnimSpec['enter']>;
type Emph = NonNullable<AnimSpec['emphasis']>;
const DEF: Record<string, number> = { fade: 700, rise: 700, drop: 700, pan: 800, 'pan-right': 800, pop: 550, wipe: 800, typewriter: 1300, bounce: 1000, tumble: 900, stomp: 500, neon: 900 };
/** Entrance: preset, delay, duration. */
export const E = (type: string, delayMs = 0, ms?: number): Enter => ({ type, ms: ms ?? DEF[type] ?? 700, delayMs });
/** Exit that ends `beforeEnd` ms before the page ends. */
export const X = (type: string, ms = 500, beforeEnd = 0): Enter => ({ type, ms, delayMs: beforeEnd });
/** Looping emphasis. */
export const LP = (type: string, ms: number): Emph => ({ type, ms, loop: true });
/** One-shot emphasis. */
export const ONE = (type: string, ms: number): Emph => ({ type, ms });

type O = Obj | null | undefined | false | (Obj | null | undefined | false)[];
/** Set animation on one object or a group of objects (each gets the same spec). Returns the input. */
export function an<T extends O>(o: T, enter?: Enter, emph?: Emph, exit?: Enter): T {
  const list = (Array.isArray(o) ? o : [o]).filter((x): x is Obj => !!x);
  for (const x of list) x.anim = { ...(enter ? { enter: { ...enter } } : {}), ...(emph ? { emphasis: { ...emph } } : {}), ...(exit ? { exit: { ...exit } } : {}) };
  return o;
}
/** Stagger a list: object i enters at delay + i * step. */
export function seq(list: (Obj | Obj[] | null | undefined)[], type: string, delay: number, step: number, ms?: number) {
  list.forEach((o, i) => { if (o) an(o, E(type, delay + i * step, ms)); });
}

/**
 * Page timing + the 50 % rule. Entrances that would end after 46 % of the page are compressed (delays scaled, then
 * durations), exits that would start before the middle are shortened. Transition <= 40 % of the page.
 */
export function done(c: Ctx, ms: number, tr?: { type: string; ms: number }, page: Page = c.page) {
  page.durationMs = ms;
  if (tr) page.transition = { type: tr.type, ms: Math.min(tr.ms, Math.round(ms * 0.4)) };
  const limit = ms * 0.46;
  const objs = page.objects.filter((o) => o.anim?.enter);
  const end = Math.max(0, ...objs.map((o) => (o.anim!.enter!.delayMs ?? 0) + o.anim!.enter!.ms));
  if (end > limit) {
    const s = limit / end;
    for (const o of objs) {
      const e = o.anim!.enter!;
      e.ms = Math.max(250, Math.round(e.ms * s));
      e.delayMs = Math.round((e.delayMs ?? 0) * s);
      if (e.delayMs + e.ms > limit) e.delayMs = Math.max(0, Math.floor(limit - e.ms));
    }
  }
  for (const o of page.objects) {
    const x = o.anim?.exit;
    if (!x) continue;
    if ((x.delayMs ?? 0) + x.ms > ms * 0.48) { x.delayMs = 0; x.ms = Math.min(x.ms, Math.round(ms * 0.3)); }
  }
}

/* ---------------- frame / aspect ---------------- */
export const tall = (c: Ctx) => c.H > c.W * 1.1;
/** Margin (u) and usable width. */
export const box = (c: Ctx, m = 7) => ({ M: m * c.u, w: c.W - 2 * m * c.u });
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);
/** Readable text colour on a background: keep `col` if it passes, else push it until it does. */
export const on = (col: string, bg: string | string[], need = 4.6) => read(col, bg, need);
/** Pick from a list with the template's seeded RNG. */
export const pick = <V>(c: Ctx, a: V[]): V => a[Math.floor(c.r() * a.length) % a.length]!;

/* ---------------- faces ---------------- */
export const F = {
  script: () => faceOf('great-vibes', 400),
  sacr: () => faceOf('sacramento', 400),
  hand: () => faceOf('caveat', 700, { lineH: 1.1 }),
  kalam: () => faceOf('kalam', 700, { lineH: 1.2 }),
  marker: () => faceOf('permanent-marker', 400, { lineH: 1.1 }),
  black: () => faceOf('archivo-black', 400, { lineH: 0.98, ls: -0.01 }),
  bebas: () => faceOf('bebas-neue', 400, { lineH: 0.9, ls: 0.01 }),
  anton: () => faceOf('anton', 400, { lineH: 1.02, scale: 1.05 }),
  mono: (w = 700) => faceOf('space-mono', w, { lineH: 1.3 }),
  jet: (w = 800) => faceOf('jetbrains-mono', w, { lineH: 1.2 }),
  serif: () => faceOf('dm-serif-display', 400, { lineH: 1.05 }),
  serifI: () => faceOf('dm-serif-display', 400, { lineH: 1.08, italic: true }),
  playI: (w = 400) => faceOf('playfair-display', w, { lineH: 1.15, italic: true }),
  bodoni: (w = 700) => faceOf('bodoni-moda', w, { lineH: 1.05 }),
  corm: () => faceOf('cormorant-garamond', 500, { lineH: 1.15, italic: true, scale: 1.12 }),
  outfit: (w = 900) => faceOf('outfit', w, { lineH: 1.0, ls: -0.02 }),
  sora: (w = 800) => faceOf('sora', w, { lineH: 1.05, ls: -0.02 }),
  urban: () => faceOf('urbanist', 900, { lineH: 0.98, ls: -0.02 }),
  bungee: () => faceOf('bungee', 400, { lineH: 1.05 }),
  monoton: () => faceOf('monoton', 400, { lineH: 1.1 }),
  orbit: (w = 900) => faceOf('orbitron', w, { lineH: 1.1, ls: 0.02 }),
  passion: () => faceOf('passion-one', 700, { lineH: 0.95 }),
  lucky: () => faceOf('luckiest-guy', 400, { lineH: 1.05 }),
  shrik: () => faceOf('shrikhand', 400, { lineH: 1.1 }),
  abril: () => faceOf('abril-fatface', 400, { lineH: 1.05 }),
  cond: (w = 900) => faceOf('barlow-condensed', w, { lineH: 0.95, scale: 1.1 }),
  teko: () => faceOf('teko', 700, { lineH: 0.9, scale: 1.25 }),
  stat: () => faceOf('staatliches', 400, { lineH: 0.95, scale: 1.1 }),
  fredoka: () => faceOf('fredoka', 700, { lineH: 1.05 }),
  josefin: () => faceOf('josefin-sans', 700, { lineH: 1.1, ls: 0.12, upper: true }),
  inter: (w = 700) => faceOf('inter', w, { lineH: 1.3 }),
} satisfies Record<string, (w?: number) => Face>;
/** Headline face override from labels.hf (font id) + labels.hw (weight). */
export const hface = (c: Ctx, k: Copy, d?: Face): Face => (k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? 700)) : d ?? c.fp.head);

/* ---------------- text ---------------- */
export interface TO {
  name: string; face?: Face; role?: Role; align?: 'left' | 'center' | 'right'; lines?: number; maxH?: number;
  ls?: number; upper?: boolean; lineH?: number; italic?: boolean; weight?: number; minSize?: number; extra?: Partial<TextObj>;
}
/** One text box. */
export function T(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: TO): TextObj {
  return c.text(s, {
    x, y, w, size, color, name: o.name, align: o.align ?? 'left',
    ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }),
    ...(o.lines ? { maxLines: o.lines } : {}), ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}),
    ...(o.upper ? { upper: true } : {}), ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.italic ? { italic: true } : {}),
    ...(o.weight ? { weight: o.weight } : {}), ...(o.minSize ? { minSize: o.minSize } : {}), ...(o.extra ? { extra: o.extra } : {}),
  });
}

export interface Ln extends TO { s?: string; size: number; color: string; gap?: number; mark?: string; fixed?: boolean }
export type Item = Ln | ((k: number) => Obj[]) | null | false | undefined | '';
/**
 * Fitted vertical stack in [y0, y1] (shrinks until it fits). Returns { o: objects by layer name, all, top, bottom }.
 * `mark`: text between *asterisks* is coloured with this colour.
 */
export function col(c: Ctx, x: number, w: number, y0: number, y1: number, items: Item[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number } = {}) {
  const u = c.u;
  const L = items.filter((l): l is Ln | ((k: number) => Obj[]) => !!l && (typeof l === 'function' || !!l.s));
  const before = new Set(c.objs);
  const res = c.fitStack((k) => {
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
      const t = T(c, plain, x, 0, w, l.size * (l.fixed ? 1 : k), l.color, { ...l, align: l.align ?? o.align ?? 'left', ...(runs ? { extra: { ...(l.extra ?? {}), runs } } : {}) });
      if (runs) { t.runs = runs; c.remeasure(t); }
      out.push(t);
    }
    return out;
  }, { y0, y1, anchor: o.anchor ?? 'middle', gap: (k) => L.slice(1).map((l) => (typeof l !== 'function' && l.gap !== undefined ? l.gap : o.gap ?? 2) * u * k) });
  const all = c.objs.filter((x) => !before.has(x));
  const by: Record<string, Obj> = {};
  for (const x of all) if (x.name && !by[x.name]) by[x.name] = x;
  return { o: by, all, top: res.top, bottom: res.bottom };
}

/** CTA pill (rect + text), returned as a pair; animated with a pop by default. */
export function cta(c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left', o: { outline?: boolean; radius?: number; name?: string; maxW?: number } = {}): Obj[] {
  if (!s) return [];
  const [r, t] = pill(c, s, { x, y, size, bg, color: fg, anchor, name: o.name ?? 'Call to action', ...(o.outline ? { stroke: bg } : {}), ...(o.radius !== undefined ? { radius: o.radius } : {}), ...(o.maxW ? { maxW: o.maxW } : {}) });
  return [r, t];
}
/** Bottom line: brand left, handle/web right. */
export function foot(c: Ctx, k: Copy, y: number, x0: number, x1: number, size: number, color: string, o: { center?: boolean; right?: string } = {}): Obj[] {
  const out: Obj[] = [];
  const right = o.right ?? k.handle ?? k.web;
  if (o.center) {
    const s = [k.brand, right].filter(Boolean).join('  ·  ');
    if (s) out.push(T(c, s, x0, y, x1 - x0, size, color, { name: 'Brand', role: 'label', align: 'center', lines: 1 }));
    return out;
  }
  const half = (x1 - x0) / 2 - c.u;
  if (k.brand) out.push(T(c, k.brand, x0, y, half, size, color, { name: 'Brand', role: 'label', lines: 1 }));
  if (right) out.push(T(c, right, x1 - half, y, half, size, color, { name: 'Handle', align: 'right', lines: 1 }));
  return out;
}

/* ---------------- art (original geometry) ---------------- */
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const star = (s: number, n = 5, inner = 0.45) => pp(starPts(s / 2, s / 2, s / 2, n, inner));
/** Row of n stars (s each, gap g) as one path. */
export const starRow = (n: number, s: number, g: number) => Array.from({ length: n }, (_, i) => pp(starPts(i * (s + g) + s / 2, s / 2, s / 2, 5, 0.45))).join('');
/** Four-point sparkle. */
export function sparkle(s: number, pinch = 0.16): string {
  const h = s / 2, p = s * pinch;
  return `M${f1(h)} 0Q${f1(h + p)} ${f1(h - p)} ${f1(s)} ${f1(h)}Q${f1(h + p)} ${f1(h + p)} ${f1(h)} ${f1(s)}Q${f1(h - p)} ${f1(h + p)} 0 ${f1(h)}Q${f1(h - p)} ${f1(h - p)} ${f1(h)} 0Z`;
}
/** Lightning bolt in a w x h box. */
export const bolt = (w: number, h: number) => pp([[w * 0.58, 0], [w * 0.08, h * 0.56], [w * 0.44, h * 0.56], [w * 0.32, h], [w * 0.92, h * 0.4], [w * 0.54, h * 0.4], [w * 0.72, 0]]);
/** Right arrow (shaft + head). */
export const arrowR = (w: number, h: number, t = 0.28) => pp([[0, h * (0.5 - t / 2)], [w * 0.62, h * (0.5 - t / 2)], [w * 0.62, 0], [w, h / 2], [w * 0.62, h], [w * 0.62, h * (0.5 + t / 2)], [0, h * (0.5 + t / 2)]]);
/** Sun rays (n wedges) around the centre of a s x s box. */
export function rays(s: number, n = 18, spread = 0.5): string {
  let d = '';
  const R = s * 0.75, cx = s / 2, cy = s / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, da = (Math.PI / n) * spread;
    d += pp([[cx, cy], [cx + Math.cos(a - da) * R, cy + Math.sin(a - da) * R], [cx + Math.cos(a + da) * R, cy + Math.sin(a + da) * R]]);
  }
  return d;
}
/** Seal / starburst badge (D x D). */
export function seal(D: number, n = 22, k = 0.88): string {
  const R = D / 2;
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? R * k : R; pts.push([R + Math.cos(a) * r, R + Math.sin(a) * r]); }
  return pp(pts);
}
/** Ring (outer radius s/2, thickness t). */
export const ringD = (s: number, t: number) => pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 64)) + hole(ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 64));
/** Dashed ring: n dashes around a circle. */
export function dashRing(s: number, t: number, n = 36, fill = 0.55): string {
  let d = '';
  const R = s / 2, r = R - t;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = a0 + ((Math.PI * 2) / n) * fill;
    const outer = ellPts(R, R, R, R, 0, 6, a0, a1), inner = ellPts(R, R, r, r, 0, 6, a0, a1).reverse();
    d += pp([...outer, ...inner]);
  }
  return d;
}
/** Dot grid (cols x rows dots of radius rr) in w x h. */
export function dots(w: number, h: number, cols: number, rows: number, rr: number): string {
  let d = '';
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) d += disc(cols === 1 ? w / 2 : rr + (i * (w - 2 * rr)) / (cols - 1), rows === 1 ? h / 2 : rr + (j * (h - 2 * rr)) / (rows - 1), rr, 12);
  return d;
}
/** Horizontal wave line (thickness t). */
export function waveLine(w: number, h: number, waves: number, t: number, phase = 0): string {
  const n = Math.max(24, Math.round(waves * 16));
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w, y = h / 2 + Math.sin((i / n) * waves * Math.PI * 2 + phase) * (h / 2 - t / 2);
    top.push([x, y - t / 2]); bot.push([x, y + t / 2]);
  }
  return pp([...top, ...bot.reverse()]);
}
/** Diagonal stripes clipped to w x h (n stripes). */
export function slashes(w: number, h: number, n: number, ratio = 0.45): string {
  let d = '';
  const step = (w + h) / n, sw = step * ratio;
  for (let i = 0; i < n; i++) {
    const x = i * step - h;
    const raw: Pt[] = [[x, h], [x + h, 0], [x + h + sw, 0], [x + sw, h]];
    const poly: Pt[] = raw.map((q) => [Math.min(w, Math.max(0, q[0])), q[1]] as Pt);
    if (poly.every((p) => p[0] === 0) || poly.every((p) => p[0] === w)) continue;
    d += pp(poly);
  }
  return d;
}
/** Plus signs scattered (n) in w x h, size s. */
export function plusField(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * (w - s), y = r() * (h - s), t = s * 0.28;
    d += pp([[x + (s - t) / 2, y], [x + (s + t) / 2, y], [x + (s + t) / 2, y + (s - t) / 2], [x + s, y + (s - t) / 2], [x + s, y + (s + t) / 2], [x + (s + t) / 2, y + (s + t) / 2], [x + (s + t) / 2, y + s], [x + (s - t) / 2, y + s], [x + (s - t) / 2, y + (s + t) / 2], [x, y + (s + t) / 2], [x, y + (s - t) / 2], [x + (s - t) / 2, y + (s - t) / 2]]);
  }
  return d;
}
/** Sparkle field (n sparkles between smin and smax). */
export function sparkles(w: number, h: number, r: () => number, n: number, smin: number, smax: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const s = smin + r() * (smax - smin), x = r() * (w - s), y = r() * (h - s);
    d += sparkle(s).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + x)} ${f1(Number(b) + y)}`);
  }
  return d;
}
/** Check mark (thick) in s x s. */
export const checkD = (s: number, t = 0.16) => pp([[s * 0.08, s * 0.52], [s * 0.2, s * 0.4], [s * 0.4, s * 0.6], [s * 0.82, s * 0.18], [s * 0.94, s * 0.3], [s * 0.4, s * 0.84]].map(([x, y]) => [x, y] as Pt)) + (t ? '' : '');
/** X mark in s x s. */
export function crossD(s: number, t = 0.14): string {
  const a = s * t;
  return pp([[a, 0], [s / 2, s / 2 - a], [s - a, 0], [s, a], [s / 2 + a, s / 2], [s, s - a], [s - a, s], [s / 2, s / 2 + a], [a, s], [0, s - a], [s / 2 - a, s / 2], [0, a]]);
}
/** Heart in w x h. */
export const heartD = (w: number, h: number) => pp(heartPts(w / 2, h / 2, w, h));
/** Speech bubble (rounded rect + tail at bottom-left or bottom-right). */
export function bubble(w: number, h: number, r: number, tail: 'left' | 'right' = 'left', th = 0.16): string {
  const bh = h * (1 - th);
  const body = rrect(0, 0, w, bh, r);
  const tx = tail === 'left' ? w * 0.12 : w * 0.88;
  const t: Pt[] = tail === 'left' ? [[tx, bh - 1], [tx + w * 0.1, bh - 1], [tx - w * 0.02, h]] : [[tx - w * 0.1, bh - 1], [tx, bh - 1], [tx + w * 0.02, h]];
  return pp(body) + pp(t);
}
/** Laurel branch (left half of a wreath; `right` mirrors it): curved stem with leaves along an arc, in w x h. */
export function laurel(w: number, h: number, right = false, n = 7): string {
  const cx = w * 1.02, cy = h * 0.5, R = Math.min(w * 0.92, h * 0.48);
  const a0 = Math.PI * 0.6, a1 = Math.PI * 1.42;
  const mir = (p: Pt): Pt => (right ? [w - p[0], p[1]] : p);
  const t = Math.max(1.5, R * 0.035);
  const outer = ellPts(cx, cy, R + t / 2, R + t / 2, 0, 28, a0, a1), inner = ellPts(cx, cy, R - t / 2, R - t / 2, 0, 28, a0, a1).reverse();
  let d = pp([...outer, ...inner].map(mir));
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.6) / (n + 0.2)) * (a1 - a0);
    const len = R * 0.34 * (1 - i * 0.03), wid = len * 0.4;
    const tan = a + Math.PI / 2; // direction of travel (up the arc)
    for (const side of [-1, 1]) {
      const off = side * wid * 0.75;
      const px = cx + Math.cos(a) * (R + off) + Math.cos(tan) * len * 0.35, py = cy + Math.sin(a) * (R + off) + Math.sin(tan) * len * 0.35;
      d += pp(ellPts(px, py, len / 2, wid / 2, tan + side * 0.5, 16).map(mir));
    }
  }
  const tip = a1 + 0.04;
  d += pp(ellPts(cx + Math.cos(tip) * R, cy + Math.sin(tip) * R, R * 0.15, R * 0.07, tip + Math.PI / 2, 16).map(mir));
  return d;
}
/** Front-view armchair in w x h: [frame (back, arms, legs), seat cushion]. */
export function chair(w: number, h: number): [string, string] {
  const back = pp(rrect(w * 0.16, 0, w * 0.68, h * 0.6, w * 0.12));
  const armL = pp(rrect(0, h * 0.32, w * 0.18, h * 0.42, w * 0.07)), armR = pp(rrect(w * 0.82, h * 0.32, w * 0.18, h * 0.42, w * 0.07));
  const base = pp(rrect(w * 0.06, h * 0.6, w * 0.88, h * 0.16, w * 0.04));
  const legs = pp([[w * 0.12, h * 0.74], [w * 0.2, h * 0.74], [w * 0.18, h], [w * 0.13, h]]) + pp([[w * 0.8, h * 0.74], [w * 0.88, h * 0.74], [w * 0.87, h], [w * 0.82, h]]);
  const cushion = pp(rrect(w * 0.2, h * 0.5, w * 0.6, h * 0.14, w * 0.05));
  return [back + armL + armR + base + legs, cushion];
}
/** Megaphone (pointing right) in w x h. */
export function megaphone(w: number, h: number): string {
  return pp([[0, h * 0.36], [w * 0.22, h * 0.36], [w * 0.78, h * 0.04], [w * 0.86, h * 0.04], [w * 0.86, h * 0.96], [w * 0.78, h * 0.96], [w * 0.22, h * 0.64], [0, h * 0.64]])
    + pp([[w * 0.1, h * 0.64], [w * 0.26, h * 0.64], [w * 0.32, h * 0.92], [w * 0.18, h * 0.92]])
    + pp(rrect(w * 0.86, h * 0.36, w * 0.14, h * 0.28, h * 0.06));
}
/** Sound arcs (3) to the right of a point, in w x h. */
export function soundArcs(w: number, h: number, t: number, n = 3): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const R = (w / n) * (i + 1);
    const o = ellPts(0, h / 2, R, Math.min(R, h / 2), 0, 18, -0.75, 0.75), inn = ellPts(0, h / 2, R - t, Math.min(R, h / 2) - t, 0, 18, -0.75, 0.75).reverse();
    d += pp([...o, ...inn]);
  }
  return d;
}
/** Steam: three wavy vertical strokes in w x h. */
export function steam(w: number, h: number, t: number): string {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const cx = w * (0.2 + i * 0.3), L: Pt[] = [], R: Pt[] = [];
    for (let j = 0; j <= 20; j++) { const y = h - (j / 20) * h, x = cx + Math.sin((j / 20) * Math.PI * 2 + i) * w * 0.07; L.push([x - t / 2, y]); R.push([x + t / 2, y]); }
    d += pp([...L, ...R.reverse()]);
  }
  return d;
}
/** Envelope back with V flap (open) in w x h. */
export const envBack = (w: number, h: number) => pp([[0, h * 0.18], [w / 2, h * 0.62], [w, h * 0.18], [w, h], [0, h]]);
/** Lanyard badge clip (top strap) in w x h. */
export const strap = (w: number, h: number) => pp([[w * 0.35, 0], [w * 0.65, 0], [w * 0.6, h], [w * 0.4, h]]);
/** Leaf sprig (stem + leaves) in w x h. */
export function sprig(w: number, h: number, n = 5): string {
  let d = pp([[w * 0.49, h * 0.05], [w * 0.51, h * 0.05], [w * 0.52, h], [w * 0.48, h]]);
  for (let i = 0; i < n; i++) {
    const y = h * (0.15 + (i / n) * 0.75), side = i % 2 ? 1 : -1, len = w * 0.42, wid = len * 0.45;
    d += pp(ellPts(w / 2 + side * len * 0.48, y, len / 2, wid / 2, side * -0.6, 16));
  }
  d += pp(ellPts(w / 2, h * 0.06, w * 0.09, w * 0.2, 0, 16));
  return d;
}
/** Plate (ring + inner disc). */
export const plate = (s: number) => pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 64)) + hole(ellPts(s / 2, s / 2, s * 0.4, s * 0.4, 0, 64)) + pp(ellPts(s / 2, s / 2, s * 0.37, s * 0.37, 0, 64));
/** Browser / video window chrome bar with three dots (w x h). */
export const winDots = (h: number) => disc(h * 0.5, h / 2, h * 0.18) + disc(h * 1.1, h / 2, h * 0.18) + disc(h * 1.7, h / 2, h * 0.18);
/** Wave-bottom blob band (top edge wavy) in w x h. */
export function waveTop(w: number, h: number, amp: number, waves = 2, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 48; i++) { const x = (i / 48) * w; pts.push([x, amp + Math.sin((i / 48) * waves * Math.PI * 2 + phase) * amp]); }
  return pp([...pts, [w, h], [0, h]]);
}
/** Organic blob in w x h. */
export function blob(w: number, h: number, r: () => number, n = 8, j = 0.18): string {
  const pts: Pt[] = [];
  const rr = Array.from({ length: n }, () => 1 - j + r() * j * 2);
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, s = (a / (Math.PI * 2)) * n, i0 = Math.floor(s) % n, i1 = (i0 + 1) % n, f = s - Math.floor(s);
    const k = rr[i0]! + (rr[i1]! - rr[i0]!) * (0.5 - Math.cos(f * Math.PI) / 2);
    pts.push([w / 2 + Math.cos(a) * (w / 2) * k, h / 2 + Math.sin(a) * (h / 2) * k]);
  }
  return pp(pts);
}
/** Circle-dashes (perforation) as a vertical column of holes for coupons. */
export function perfH(w: number, rr: number, n: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += disc(rr + (i * (w - 2 * rr)) / (n - 1), rr, rr, 10);
  return d;
}
/** Ticket shape with semicircle notches on the left/right at y = notchY (w x h). */
export function ticket(w: number, h: number, r: number, nr: number, notchY = 0.5): string {
  const ny = h * notchY;
  const pts: Pt[] = [];
  const corner = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  corner(w - r, r, -Math.PI / 2);
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 - (i / 12) * Math.PI; pts.push([w + Math.cos(a) * nr, ny + Math.sin(a) * nr]); }
  corner(w - r, h - r, 0); corner(r, h - r, Math.PI / 2);
  for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 - (i / 12) * Math.PI; pts.push([Math.cos(a) * nr, ny + Math.sin(a) * nr]); }
  corner(r, r, Math.PI);
  return pp(pts);
}
/** Tag / price label (pointed left with a hole) in w x h. */
export function priceTag(w: number, h: number): string {
  const p = h * 0.5;
  return pp([[p, 0], [w - h * 0.12, 0], [w, h * 0.12], [w, h - h * 0.12], [w - h * 0.12, h], [p, h], [0, h / 2]]) + hole(ellPts(p * 0.75, h / 2, h * 0.09, h * 0.09, 0, 16));
}
/** Initials from a name ("Maya Ortiz" -> "MO"). */
export const initials = (s?: string) => (s ?? '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');
/** Split "a|b|c". */
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim()).filter(Boolean);
/** Gradient fill helper (linear). */
export const grad = (angle: number, a: string, b: string) => ({ t: 'linear' as const, angle, stops: [{ o: 0, c: a }, { o: 1, c: b }] });
export const radial = (a: string, b: string, cx = 0.5, cy = 0.5, r = 0.75) => ({ t: 'radial' as const, cx, cy, r, stops: [{ o: 0, c: a }, { o: 1, c: b }] });
export { withAlpha as alpha };
