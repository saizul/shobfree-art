/**
 * W5-K helpers for the w5k-* occasion layouts (graduation, baby shower, Black Friday, back to school, Easter,
 * Women's Day, Lunar New Year, Diwali, Holi). NOT a layout module (never spread into LAYOUTS).
 * Every layout builds its motion; `fin()` keeps it only when the template is animated (labels.anim = '1') and then
 * applies W5-B's `done()` (50 % rule), otherwise strips it so the static template has no timeline.
 * Every drawing below is original geometry written for ShobFree Art (no traced artwork, no characters, no deities, no logos).
 */
import type { Obj, Page } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, done, T, col, cta, F, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, thick, SF, lf, st, joinD, dk, lt, lc,
  rotAll, rectP, qpts, sparkAt, cloudBank, burst, bulb, wirePts, type Pt, type SL,
} from './w5e-kit.ts';
import { frame, moonD } from './w4m-kit.ts';
import './w5k-fonts.ts';

export {
  an, E, X, LP, ONE, done, T, col, cta, F, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, thick, SF, lf, st, joinD, dk, lt, lc,
  rotAll, rectP, qpts, sparkAt, cloudBank, burst, bulb, wirePts, frame,
};
export type { Pt, SL };

/* ---------------- aspect ---------------- */
export type A = 'wide' | 'tall' | 'port' | 'sq';
/** wide = web banner / landscape, tall = 9:16, port = 4:5 / 5:7 / A4, sq = 1:1. */
export const ak = (c: Ctx): A => { const a = c.H / c.W; return a < 0.8 ? 'wide' : a > 1.55 ? 'tall' : a > 1.1 ? 'port' : 'sq'; };
/** Value by aspect (wide falls back to sq, port to tall when missing). */
export function bk<V>(c: Ctx, o: { tall: V; sq: V; port?: V; wide?: V }): V {
  const a = ak(c);
  return a === 'tall' ? o.tall : a === 'port' ? o.port ?? o.tall : a === 'wide' ? o.wide ?? o.sq : o.sq;
}
/** Is this a printable (non-px) preset? */
export const isPrint = (c: Ctx) => c.minFont > 26 && c.W >= 1400;

/* ---------------- motion on/off ---------------- */
export const moving = (k: Copy) => k.labels?.anim === '1';
/** Finish the design: animated → page timing + 50 % rule (per page; `tr` is used on pages after the first); static → strip motion. */
export function fin(c: Ctx, k: Copy, ms: number | number[], tr?: { type: string; ms: number }) {
  if (moving(k)) {
    c.pages.forEach((p: Page, i: number) => done(c, Array.isArray(ms) ? ms[i] ?? ms[ms.length - 1]! : ms, i ? tr : undefined, p));
    return;
  }
  for (const p of c.pages) {
    delete p.durationMs;
    delete p.transition;
    for (const o of p.objects) delete (o as Obj).anim;
  }
}

/* ---------------- faces ---------------- */
export const KF = {
  slab: () => faceOf('alfa-slab-one', 400, { lineH: 1.02 }),
  russo: () => faceOf('russo-one', 400, { lineH: 1.02 }),
  bangers: () => faceOf('bangers', 400, { lineH: 1.0, ls: 0.03 }),
  fjalla: () => faceOf('fjalla-one', 400, { lineH: 1.05 }),
  ops: () => faceOf('black-ops-one', 400, { lineH: 1.05 }),
  rock: () => faceOf('rock-salt', 400, { lineH: 1.5 }),
  arch: () => faceOf('architects-daughter', 400, { lineH: 1.3 }),
  shadows: () => faceOf('shadows-into-light', 400, { lineH: 1.2 }),
  elite: () => faceOf('special-elite', 400, { lineH: 1.3 }),
  kanit: (w = 900) => faceOf('kanit', w, { lineH: 1.0, ls: -0.01 }),
  exo: () => faceOf('exo-2', 900, { lineH: 1.0 }),
  apple: () => faceOf('homemade-apple', 400, { lineH: 1.5 }),
  arvo: () => faceOf('arvo', 700, { lineH: 1.1 }),
  zilla: () => faceOf('zilla-slab', 700, { lineH: 1.05 }),
  rslab: () => faceOf('roboto-slab', 900, { lineH: 1.02 }),
  crimson: () => faceOf('crimson-text', 600, { lineH: 1.1 }),
  crimsonI: () => faceOf('crimson-text', 400, { lineH: 1.2, italic: true }),
  alegreya: () => faceOf('alegreya', 700, { lineH: 1.08 }),
  alegreyaI: () => faceOf('alegreya', 400, { lineH: 1.15, italic: true }),
  cinzel9: () => faceOf('cinzel', 900, { lineH: 1.05, ls: 0.04 }),
  pop9: () => faceOf('poppins', 900, { lineH: 1.0, ls: -0.02 }),
  pop5: () => faceOf('poppins', 500, { lineH: 1.35 }),
  rubik: (w = 900) => faceOf('rubik', w, { lineH: 1.0, ls: -0.01 }),
  fira: () => faceOf('fira-sans', 900, { lineH: 1.0 }),
  titil: () => faceOf('titillium-web', 900, { lineH: 1.0 }),
  voll: () => faceOf('vollkorn', 700, { lineH: 1.05 }),
  vollI: () => faceOf('vollkorn', 400, { lineH: 1.15, italic: true }),
  merri: () => faceOf('merriweather', 900, { lineH: 1.1 }),
  lato9: () => faceOf('lato', 900, { lineH: 1.05, ls: 0.02 }),
  work: () => faceOf('work-sans', 900, { lineH: 1.0, ls: -0.02 }),
  franklin: () => faceOf('libre-franklin', 900, { lineH: 1.0, ls: -0.02 }),
  viet: () => faceOf('be-vietnam-pro', 900, { lineH: 1.0, ls: -0.02 }),
  domine: () => faceOf('domine', 700, { lineH: 1.1 }),
  bitter: () => faceOf('bitter', 900, { lineH: 1.05 }),
  sserif: () => faceOf('source-serif-4', 700, { lineH: 1.1 }),
  pixel: () => faceOf('press-start-2p', 400, { lineH: 1.4 }),
} satisfies Record<string, (w?: number) => Face>;
/** Face by key: KF, SF or F key, or a manifest family id. */
export function face(key: string | undefined, d: () => Face): Face {
  if (!key) return d();
  const all = { ...F, ...SF, ...KF } as Record<string, (w?: number) => Face>;
  return all[key] ? all[key]!() : faceOf(key, 700);
}
export const hf = (k: Copy, d: () => Face) => face(k.labels?.hf, d);
export const sf = (k: Copy, d: () => Face) => face(k.labels?.sf, d);
/** Move `o` just below `ref` in the painter order (o must be on the current page). */
export function under<T extends Obj>(c: Ctx, o: T, ref: Obj): T { c.drop(o); const i = c.objs.indexOf(ref); c.objs.splice(i < 0 ? 0 : i, 0, o); return o; }

/* ---------------- text blocks ---------------- */
export interface TB {
  x: number; w: number; y0: number; y1: number; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  ink: string; muted: string; acc: string; head: Face; hs: number; h2?: Face; h2s?: number; kf?: Face; ks?: number; ss?: number;
  t0?: number; step?: number; ctaBg?: string; ctaFg?: string; noCta?: boolean; fx?: string; hfx?: string; upper?: boolean; detail?: Face; lines?: number; scale?: number; bg?: string | string[];
}
/** Kicker → head → head2 → sub → date/time → place → note → CTA (sizes in u), staged in reading order. */
export function tb(c: Ctx, k: Copy, o: TB) {
  const u = c.u * (o.scale ?? bk(c, { tall: 1.25, port: 1.12, sq: 1, wide: 1.3 })), al = o.align ?? 'center';
  const items: (SL | ((kk: number) => Obj[]) | null)[] = [
    { s: k.kicker, size: (o.ks ?? 3) * u, color: o.bg ? on(o.acc, o.bg, 4.6) : o.acc, face: o.kf, role: 'label', name: 'Kicker', lines: 2, fx: 'fade' },
    { s: k.head, size: o.hs * c.u, color: o.ink, face: o.head, name: 'Headline', lines: o.lines ?? 3, gap: 1.4, fx: o.hfx, ...(o.upper ? { upper: true } : {}) },
    { s: k.head2, size: (o.h2s ?? o.hs * 0.55) * c.u, color: o.acc, face: o.h2 ?? o.head, name: 'Headline 2', lines: 2, gap: 0.8 },
    { s: k.sub, size: (o.ss ?? 3.2) * u, color: o.muted, name: 'Body', lines: 4, gap: 2.4, fx: 'fade' },
    { s: joinD(k.date, k.time), size: 3.4 * u, color: o.ink, face: o.detail, role: 'label', name: 'Date and time', lines: 2, gap: 2.6 },
    { s: k.place, size: 3.1 * u, color: o.ink, name: 'Venue', lines: 2, gap: 0.8 },
    { s: k.note, size: 2.7 * u, color: o.muted, name: 'Note', lines: 2, gap: 1.4, fx: 'fade' },
    !o.noCta && k.cta ? (kk: number) => {
      const ax = al === 'center' ? o.x + o.w / 2 : al === 'right' ? o.x + o.w : o.x;
      const bg = o.ctaBg ?? o.acc;
      return cta(c, k.cta, ax, 0, 2.9 * u * kk, bg, o.ctaFg ?? on('#ffffff', bg), al);
    } : null,
  ];
  const res = st(c, o.x, o.w, o.y0, o.y1, items, { align: al, anchor: o.anchor ?? 'middle', t0: o.t0 ?? 500, step: o.step ?? 240, gap: 1.2, fx: o.fx });
  const ctaObjs = res.all.filter((x) => x.name?.startsWith('Call to action'));
  if (ctaObjs.length) an(ctaObjs, E('pop', res.t + 100), LP('pulse', 1700));
  return res;
}

/** Footer line (brand · web/handle), centred or left. */
export function ft(c: Ctx, k: Copy, x: number, w: number, y: number, size: number, color: string, align: 'left' | 'center' | 'right' = 'center', delay = 2400) {
  const s = [k.brand, k.web ?? k.handle].filter(Boolean).join('  ·  ');
  if (!s) return undefined;
  const t = T(c, s, x, y, w, size, color, { name: 'Footer', role: 'label', align, lines: 1 });
  an(t, E('fade', delay));
  return t;
}

/* ---------------- art (original) ---------------- */
const f1 = (v: number) => Math.round(v * 10) / 10;
/** Move every coordinate pair of an absolute path. */
export const shift = (d: string, dx: number, dy: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + dx)} ${f1(Number(b) + dy)}`);

/** Graduation tassel hanging from the top: { cord, knot, fringe } in w x h. */
export function tassel(w: number, h: number) {
  const cx = w / 2;
  const cord = thick([[cx, 0], [cx, h * 0.52]], w * 0.08, false);
  const knot = pp(ellPts(cx, h * 0.55, w * 0.2, h * 0.05, 0, 24)) + pp(rrect(cx - w * 0.16, h * 0.55, w * 0.32, h * 0.06, w * 0.06));
  let fringe = '';
  const n = 9;
  for (let i = 0; i < n; i++) {
    const x0 = cx - w * 0.15 + (i / (n - 1)) * w * 0.3, x1 = cx - w * 0.5 + (i / (n - 1)) * w;
    fringe += thick([[x0, h * 0.6], [(x0 + x1) / 2, h * 0.8], [x1 * 0.98 + cx * 0.02, h]], w * 0.05, true);
  }
  return { cord, knot, fringe };
}
/** Flat open book (two pages) in w x h: { cover, pages, lines }. */
export function bookOpen(w: number, h: number) {
  const cover = pp([[0, h * 0.14], [w / 2, h * 0.24], [w, h * 0.14], [w, h], [w / 2, h * 0.92], [0, h]]);
  const pages = pp([[w * 0.04, h * 0.06], [w * 0.48, h * 0.16], [w * 0.48, h * 0.86], [w * 0.04, h * 0.8]]) + pp([[w * 0.52, h * 0.16], [w * 0.96, h * 0.06], [w * 0.96, h * 0.8], [w * 0.52, h * 0.86]]);
  let lines = '';
  for (let i = 0; i < 5; i++) {
    const t = 0.28 + i * 0.1;
    lines += pp([[w * 0.1, h * (t - 0.04)], [w * 0.42, h * (t + 0.03)], [w * 0.42, h * (t + 0.045)], [w * 0.1, h * (t - 0.025)]]);
    lines += pp([[w * 0.58, h * (t + 0.03)], [w * 0.9, h * (t - 0.04)], [w * 0.9, h * (t - 0.025)], [w * 0.58, h * (t + 0.045)]]);
  }
  return { cover, pages, lines };
}
/** Closed book seen from the side (spine band) — stackable: { body, pages, band } in w x h. */
export function bookSide(w: number, h: number) {
  return { body: pp(rrect(0, 0, w, h, h * 0.12)), pages: pp(rrect(w * 0.9, h * 0.14, w * 0.08, h * 0.72, h * 0.06)), band: pp(rectP(w * 0.1, h * 0.38, w * 0.62, h * 0.24)) };
}
/** Pencil pointing right: { body, wood, tip, eraser, band } in w x h. */
export function pencil(w: number, h: number) {
  const tipL = w * 0.14;
  return {
    body: pp(rectP(w * 0.1, 0, w - w * 0.1 - tipL, h)),
    wood: pp([[w - tipL, 0], [w - tipL * 0.3, h * 0.36], [w - tipL * 0.3, h * 0.64], [w - tipL, h]]),
    tip: pp([[w - tipL * 0.32, h * 0.35], [w, h / 2], [w - tipL * 0.32, h * 0.65]]),
    eraser: pp(rrect(0, 0, w * 0.08, h, h * 0.25)),
    band: pp(rectP(w * 0.075, 0, w * 0.04, h)),
    stripe: pp(rectP(w * 0.12, h * 0.42, w - w * 0.12 - tipL, h * 0.16)),
  };
}
/** Ruler with tick marks: { body, ticks } in w x h. */
export function ruler(w: number, h: number, n = 24) {
  let ticks = '';
  for (let i = 1; i < n; i++) { const x = (i / n) * w, len = i % 4 === 0 ? h * 0.5 : h * 0.28; ticks += pp(rectP(x - h * 0.02, 0, h * 0.04, len)); }
  return { body: pp(rrect(0, 0, w, h, h * 0.08)), ticks };
}
/** Ruled notebook lines (n) + margin line, in w x h. */
export function ruled(w: number, h: number, n: number, t: number, margin = 0.12) {
  let lines = '';
  for (let i = 1; i <= n; i++) lines += pp(rectP(0, (i / (n + 1)) * h - t / 2, w, t));
  return { lines, margin: pp(rectP(w * margin, 0, t * 1.4, h)) };
}
/** Spiral binding rings down the left edge (n rings) in w x h. */
export function spiral(w: number, h: number, n: number) {
  let d = '';
  for (let i = 0; i < n; i++) { const cy = ((i + 0.5) / n) * h; d += pp(ellPts(w / 2, cy, w / 2, h / n * 0.22, 0, 20)) + hole(ellPts(w / 2, cy, w / 2 - w * 0.18, h / n * 0.1, 0, 20)); }
  return d;
}
/** Side view school bus (no logos): { body, windows, wheels, hubs, stripe } in w x h. */
export function bus(w: number, h: number) {
  const body = pp(rrect(0, h * 0.04, w * 0.9, h * 0.72, h * 0.1)) + pp(rrect(w * 0.84, h * 0.32, w * 0.16, h * 0.44, h * 0.08));
  let windows = '';
  for (let i = 0; i < 5; i++) windows += pp(rrect(w * (0.05 + i * 0.145), h * 0.14, w * 0.115, h * 0.24, h * 0.04));
  windows += pp(rrect(w * 0.78, h * 0.14, w * 0.09, h * 0.3, h * 0.04));
  const wheels = disc(w * 0.2, h * 0.8, h * 0.18, 28) + disc(w * 0.74, h * 0.8, h * 0.18, 28);
  const hubs = disc(w * 0.2, h * 0.8, h * 0.07, 18) + disc(w * 0.74, h * 0.8, h * 0.07, 18);
  const stripe = pp(rectP(0, h * 0.5, w * 0.9, h * 0.05));
  return { body, windows, wheels, hubs, stripe };
}
/** Apple (fruit) with leaf: { fruit, leaf, stem } in s x s. */
export function apple(s: number) {
  const fruit = pp(ellPts(s * 0.34, s * 0.58, s * 0.3, s * 0.36, 0, 30)) + pp(ellPts(s * 0.66, s * 0.58, s * 0.3, s * 0.36, 0, 30));
  return { fruit, leaf: pp(ellPts(s * 0.64, s * 0.14, s * 0.15, s * 0.06, -0.6, 18)), stem: thick([[s * 0.5, s * 0.3], [s * 0.53, s * 0.06]], s * 0.05) };
}
/** Easter-style egg outline points (pointy top) centred in w x h. */
export function eggPts(w: number, h: number, n = 48): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, sn = Math.sin(a);
    return [w / 2 + Math.cos(a) * (w / 2) * (sn < 0 ? 1 - 0.16 * -sn : 1), h * 0.58 + sn * (sn < 0 ? h * 0.58 : h * 0.42)] as Pt;
  });
}
/** Half width of the egg at height y (for decorations drawn inside). */
export function eggHalf(w: number, h: number, y: number) {
  const s = (y - h * 0.58) / (y < h * 0.58 ? h * 0.58 : h * 0.42);
  return (w / 2) * Math.sqrt(Math.max(0, 1 - s * s)) * (s < 0 ? 1 - 0.16 * -s : 1);
}
export const egg = (w: number, h: number) => pp(eggPts(w, h));
/** Decoration bands for an egg in w x h (zig-zag, dots, wave), clipped by the egg shape visually (drawn inside). */
export function eggBands(w: number, h: number, kind: number): string {
  const inside = (y: number) => eggHalf(w, h, y) * 0.94;
  let d = '';
  const band = (y0: number, y1: number, zig: boolean, n: number) => {
    const top: Pt[] = [], bot: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const tt = i / n, yy = (y0 + y1) / 2, hw = inside(yy), x = w / 2 - hw + tt * hw * 2;
      const off = zig ? (i % 2 ? 1 : -1) * (y1 - y0) * 0.3 : Math.sin(tt * Math.PI * 4) * (y1 - y0) * 0.25;
      top.push([x, y0 + off]); bot.push([x, y1 + off]);
    }
    d += pp([...top, ...bot.reverse()]);
  };
  if (kind % 3 === 0) { band(h * 0.42, h * 0.5, true, 12); band(h * 0.7, h * 0.78, true, 12); }
  else if (kind % 3 === 1) { band(h * 0.5, h * 0.58, false, 30); for (let i = 0; i < 5; i++) { const y = h * 0.32, hw = inside(y); d += disc(w / 2 - hw * 0.7 + (i / 4) * hw * 1.4, y, w * 0.045, 12); } for (let i = 0; i < 6; i++) { const y = h * 0.76, hw = inside(y); d += disc(w / 2 - hw * 0.75 + (i / 5) * hw * 1.5, y, w * 0.04, 12); } }
  else { band(h * 0.36, h * 0.42, false, 30); band(h * 0.56, h * 0.66, true, 10); band(h * 0.8, h * 0.85, false, 30); }
  return d;
}
/** Bunny ears silhouette rising from the bottom of w x h: { ears, inner }. */
export function bunnyEars(w: number, h: number) {
  const ear = (cx: number, a: number) => rotAll(ellPts(cx, h * 0.5, w * 0.16, h * 0.5, 0, 40), a, [cx, h]);
  const inner = (cx: number, a: number) => rotAll(ellPts(cx, h * 0.56, w * 0.08, h * 0.36, 0, 32), a, [cx, h]);
  return { ears: pp(ear(w * 0.3, -0.18)) + pp(ear(w * 0.7, 0.18)), inner: pp(inner(w * 0.3, -0.18)) + pp(inner(w * 0.7, 0.18)) };
}
/** Clay oil lamp (diya) with flame: { lamp, rim, flame, core } in w x h (flame in the top half). */
export function diya(w: number, h: number) {
  const lampTop = h * 0.56;
  const lamp = pp([[0, lampTop], [w * 0.9, lampTop], [w, lampTop - h * 0.1], [w * 0.92, lampTop + h * 0.06], ...ellPts(w * 0.46, lampTop, w * 0.46, h * 0.4, 0, 30, 0, Math.PI).slice(1)]);
  const rim = pp(ellPts(w * 0.46, lampTop, w * 0.46, h * 0.07, 0, 30));
  const fx = w * 0.82, fy = lampTop - h * 0.1, fw = w * 0.16, fh = h * 0.5;
  const flame = pp([...ellPts(fx, fy - fh * 0.3, fw / 2, fh * 0.32, 0, 20, 0, Math.PI), [fx + fw * 0.05, fy - fh]]);
  const core = pp([...ellPts(fx, fy - fh * 0.24, fw / 4, fh * 0.16, 0, 16, 0, Math.PI), [fx, fy - fh * 0.6]]);
  return { lamp, rim, flame, core };
}
/** Radial rangoli-style pattern (petal rings + dots) in s x s: [outer petals, inner petals, dots, centre]. */
export function rangoli(s: number, n = 12, layers = 3): string[] {
  const c = s / 2, R = s / 2;
  const out: string[] = [];
  for (let L = 0; L < layers; L++) {
    const r = R * (1 - L * (0.7 / layers)), m = n - L * 2 > 4 ? n - L * 2 : n;
    let d = '';
    for (let i = 0; i < m; i++) {
      const a = (i / m) * Math.PI * 2 + (L % 2 ? Math.PI / m : 0);
      d += pp(rotAll([[c, c - r * 0.34], [c + r * 0.13, c - r * 0.66], [c, c - r * 0.98], [c - r * 0.13, c - r * 0.66]], a, [c, c]));
    }
    out.push(d);
  }
  let dd = '';
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; dd += disc(c + Math.cos(a) * R * 0.3, c + Math.sin(a) * R * 0.3, R * 0.025, 10); }
  out.push(dd, disc(c, c, R * 0.2, 36) + hole(ellPts(c, c, R * 0.12, R * 0.12, 0, 30)) + disc(c, c, R * 0.07, 20));
  return out;
}
/** Hanging paper lantern (round, ribbed) with cap and tassel: { body, ribs, caps, tassel } in w x h. */
export function lantern(w: number, h: number) {
  const top = h * 0.14, bh = h * 0.62, cy = top + bh / 2;
  const body = pp(ellPts(w / 2, cy, w / 2, bh / 2, 0, 40));
  let ribs = '';
  for (const k of [0.25, 0.55, 0.82]) ribs += pp(ellPts(w / 2, cy, (w / 2) * k, bh / 2, 0, 36)) + hole(ellPts(w / 2, cy, (w / 2) * k - w * 0.025, bh / 2 - w * 0.02, 0, 36));
  const caps = pp(rrect(w * 0.3, top - h * 0.04, w * 0.4, h * 0.07, h * 0.015)) + pp(rrect(w * 0.3, top + bh - h * 0.03, w * 0.4, h * 0.07, h * 0.015));
  const tassel = thick([[w / 2, top + bh + h * 0.04], [w / 2, h * 0.84]], w * 0.03, false) + pp([[w * 0.44, h * 0.84], [w * 0.56, h * 0.84], [w * 0.6, h], [w * 0.4, h]]);
  const hook = thick([[w / 2, 0], [w / 2, top - h * 0.04]], w * 0.025, false);
  return { body, ribs, caps, tassel, hook };
}
/** Auspicious-style curl cloud (spirals on a flat base) in w x h — original simplified swirl motif. */
export function curlCloud(w: number, h: number, t: number): string {
  const spiralAt = (cx: number, cy: number, R: number, dir: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 50; i++) { const tt = i / 50, a = dir * tt * Math.PI * 2.4 + Math.PI / 2, r = R * (1 - tt * 0.75); pts.push([cx + Math.cos(a) * r, cy - Math.sin(a) * r * 0.9]); }
    return thick(pts, t, true);
  };
  return spiralAt(w * 0.3, h * 0.45, h * 0.42, -1) + spiralAt(w * 0.62, h * 0.38, h * 0.36, 1) + thick([[w * 0.02, h * 0.92], [w * 0.98, h * 0.92]], t, true) + spiralAt(w * 0.86, h * 0.62, h * 0.26, -1);
}
/** Plum-blossom style branch: { branch, petals, centres } across w x h (original). */
export function blossomBranch(w: number, h: number, r: () => number, n = 7) {
  const main = qpts([0, h * 0.9], [w, h * 0.12], [w * 0.45, h * 0.86], 30);
  let br = thick(main, h * 0.035, false);
  const twig1 = qpts(main[12]!, [main[12]![0] + w * 0.08, main[12]![1] - h * 0.3], [main[12]![0] - w * 0.02, main[12]![1] - h * 0.18], 12);
  const twig2 = qpts(main[22]!, [main[22]![0] + w * 0.12, main[22]![1] + h * 0.2], [main[22]![0] + w * 0.1, main[22]![1]], 12);
  br += thick(twig1, h * 0.02, false) + thick(twig2, h * 0.018, false);
  let petals = '', centres = '';
  const spots: Pt[] = [main[6]!, main[15]!, main[20]!, main[27]!, twig1[12]!, twig2[12]!, main[10]!, twig1[6]!].slice(0, n);
  spots.forEach(([x, y], i) => {
    const R = h * (0.07 + r() * 0.04) * (i > 5 ? 0.7 : 1);
    for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2 + i; petals += disc(x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55, R * 0.48, 18); }
    centres += disc(x, y, R * 0.24, 12);
  });
  return { branch: br, petals, centres };
}
/** Red envelope (gift packet) in w x h: { body, flap, seal }. */
export function packet(w: number, h: number) {
  return { body: pp(rrect(0, 0, w, h, w * 0.06)), flap: pp([[0, h * 0.04], [w, h * 0.04], [w, h * 0.22], [w / 2, h * 0.36], [0, h * 0.22]]), seal: disc(w / 2, h * 0.36, w * 0.13, 30) };
}
/** Coin with square hole (decorative) in s x s. */
export const coinD = (s: number) => pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 40)) + hole(rectP(s * 0.38, s * 0.38, s * 0.24, s * 0.24));
/** Colour-powder burst (soft splat with droplets) in w x h. */
export function splat(w: number, h: number, r: () => number, n = 14): string {
  const pts: Pt[] = [];
  const rr = Array.from({ length: n }, () => 0.62 + r() * 0.38);
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2, s = (a / (Math.PI * 2)) * n, i0 = Math.floor(s) % n, i1 = (i0 + 1) % n, f = s - Math.floor(s);
    const k = rr[i0]! + (rr[i1]! - rr[i0]!) * (0.5 - Math.cos(f * Math.PI) / 2);
    pts.push([w / 2 + Math.cos(a) * (w / 2) * 0.78 * k, h / 2 + Math.sin(a) * (h / 2) * 0.78 * k]);
  }
  let d = pp(pts);
  for (let i = 0; i < 9; i++) { const a = r() * Math.PI * 2, dist = 0.82 + r() * 0.16, rad = Math.min(w, h) * (0.015 + r() * 0.03); d += disc(w / 2 + Math.cos(a) * (w / 2) * dist, h / 2 + Math.sin(a) * (h / 2) * dist, rad, 12); }
  return d;
}
/** Bowl (side view) with a mound of powder: { bowl, mound } in w x h. */
export function bowl(w: number, h: number) {
  return { bowl: pp([[0, h * 0.42], [w, h * 0.42], ...ellPts(w / 2, h * 0.42, w / 2, h * 0.58, 0, 30, 0, Math.PI).slice(1, -1)]), mound: pp(ellPts(w / 2, h * 0.42, w * 0.44, h * 0.4, 0, 30, Math.PI, Math.PI * 2)) };
}
/** Hot-air balloon: { envelope, stripes, basket, ropes } in w x h. */
export function airBalloon(w: number, h: number) {
  const env = pp([...ellPts(w / 2, h * 0.36, w / 2, h * 0.36, 0, 40, Math.PI * 0.85, Math.PI * 2.15), [w * 0.62, h * 0.74], [w * 0.38, h * 0.74]]);
  const stripes = pp([...ellPts(w / 2, h * 0.36, w * 0.17, h * 0.36, 0, 30, Math.PI * 0.75, Math.PI * 2.25), [w * 0.54, h * 0.74], [w * 0.46, h * 0.74]]);
  const basket = pp(rrect(w * 0.38, h * 0.84, w * 0.24, h * 0.16, w * 0.03));
  const ropes = thick([[w * 0.39, h * 0.74], [w * 0.4, h * 0.85]], w * 0.012, false) + thick([[w * 0.61, h * 0.74], [w * 0.6, h * 0.85]], w * 0.012, false);
  return { env, stripes, basket, ropes };
}
/** Boho rainbow arcs (n bands) in w x h (semicircles on the baseline). */
export function rainbowArcs(w: number, h: number, n: number, gap = 0.12): string[] {
  const out: string[] = [];
  const R = Math.min(w / 2, h), band = (R * (1 - 0.18)) / n;
  for (let i = 0; i < n; i++) {
    const ro = R - i * band, ri = ro - band * (1 - gap);
    out.push(pp([...ellPts(w / 2, h, ro, ro, 0, 40, Math.PI, Math.PI * 2), ...ellPts(w / 2, h, ri, ri, 0, 40, Math.PI, Math.PI * 2).reverse()]));
  }
  return out;
}
/** Clothesline with tiny clothes (onesie, sock, bib) along a sagging line: { line, clothes[], pegs } in w x h. */
export function clothesline(w: number, h: number, n = 5) {
  const sag = h * 0.12;
  const line = thick(wirePts(w, sag, 40), h * 0.012, false);
  const clothes: string[] = [];
  let pegs = '';
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = t * w, y = Math.sin(t * Math.PI) * sag, cw = (w / n) * 0.66, ch = h * 0.62;
    const kind = i % 3;
    let d: string;
    if (kind === 0) {
      const neck = ellPts(x, y, cw * 0.16, ch * 0.08, 0, 14, 0, Math.PI).reverse();
      d = pp([[x - cw * 0.2, y], ...neck.slice(1, -1), [x + cw * 0.2, y], [x + cw / 2, y + ch * 0.16], [x + cw * 0.38, y + ch * 0.34], [x + cw * 0.26, y + ch * 0.28], [x + cw * 0.26, y + ch * 0.74], [x + cw * 0.12, y + ch * 0.96], [x - cw * 0.12, y + ch * 0.96], [x - cw * 0.26, y + ch * 0.74], [x - cw * 0.26, y + ch * 0.28], [x - cw * 0.38, y + ch * 0.34], [x - cw / 2, y + ch * 0.16]]);
    } else if (kind === 1) {
      d = pp([[x - cw * 0.16, y], [x + cw * 0.12, y], [x + cw * 0.12, y + ch * 0.56], [x + cw * 0.36, y + ch * 0.7], ...ellPts(x + cw * 0.18, y + ch * 0.78, cw * 0.2, ch * 0.12, 0, 16, -0.6, Math.PI * 0.9).slice(1), [x - cw * 0.16, y + ch * 0.74]]);
    } else {
      d = pp([...ellPts(x, y + ch * 0.42, cw * 0.4, ch * 0.4, 0, 30, -Math.PI * 0.15, Math.PI * 1.15), [x - cw * 0.12, y + ch * 0.06] as Pt, [x + cw * 0.12, y + ch * 0.06] as Pt]);
    }
    clothes.push(d);
    pegs += pp(rrect(x - cw * 0.04, y - h * 0.04, cw * 0.08, h * 0.1, cw * 0.02));
  }
  return { line, clothes, pegs };
}
/** Crescent moon + small stars for "twinkle little star" themes. */
export function moonStars(s: number, r: () => number): [string, string] {
  const R = s * 0.3, cx = s * 0.5, cy = s * 0.5;
  const moon = shift(moonD(R * 2), cx - R, cy - R);
  let stars = '';
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + r(), d = s * (0.38 + r() * 0.1); stars += pp(rotAll(starPtsAt(cx + Math.cos(a) * d, cy + Math.sin(a) * d, s * (0.03 + r() * 0.03)), 0, [0, 0])); }
  return [moon, stars];
}
export function starPtsAt(cx: number, cy: number, r: number, n = 5, inner = 0.45): Pt[] {
  return Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? inner : 1; return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k] as Pt; });
}
/** Big percent sign in w x h (two rings + slash). */
export function percentD(w: number, h: number, t: number): string {
  const r = Math.min(w, h) * 0.2;
  const ring = (cx: number, cy: number) => pp(ellPts(cx, cy, r, r, 0, 36)) + hole(ellPts(cx, cy, r - t, r - t, 0, 36));
  return ring(w * 0.25, h * 0.22) + ring(w * 0.75, h * 0.78) + pp([[w * 0.78, 0], [w * 0.92, 0], [w * 0.22, h], [w * 0.08, h]]);
}
/** Shopping bag (front) with handles: { bag, handle } in w x h. */
export function bag(w: number, h: number) {
  const handle = pp(ellPts(w / 2, h * 0.3, w * 0.24, h * 0.26, 0, 30, Math.PI, Math.PI * 2)) + hole(ellPts(w / 2, h * 0.3, w * 0.24 - w * 0.05, h * 0.26 - w * 0.05, 0, 30, Math.PI, Math.PI * 2));
  return { bag: pp([[w * 0.06, h * 0.3], [w * 0.94, h * 0.3], [w, h], [0, h]]), handle: handle + pp(rectP(w * 0.26, h * 0.29, w * 0.05, h * 0.03)) + pp(rectP(w * 0.69, h * 0.29, w * 0.05, h * 0.03)) };
}
/** Flowing S-curve ribbon (vertical) in w x h. */
export function ribbonS(w: number, h: number, t: number, phase = 0): string {
  const pts: Pt[] = Array.from({ length: 41 }, (_, i) => { const tt = i / 40; return [w * (0.5 + Math.sin(tt * Math.PI * 2 + phase) * 0.32), tt * h] as Pt; });
  return thick(pts, t, true);
}
/** Hexagon-ish gem for sale badges (n sides) in s x s. */
export const polyD = (s: number, n: number, rot = 0) => pp(Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2; return [s / 2 + Math.cos(a) * s / 2, s / 2 + Math.sin(a) * s / 2] as Pt; }));
