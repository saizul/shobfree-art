/**
 * W5-C helpers for animated posts, GIF stickers and animated quotes (w5c-*.ts). NOT a layout module (not spread into LAYOUTS).
 * Re-uses the W5-A animation kit read-only (E / an / loop / timing / done keep the 50 % rule) and adds: post frame,
 * groups, our own emoji-like faces, line-art helpers and sticker die-cut styling. All geometry is original.
 */
import type { GroupObj, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox } from '../kit.ts';
import type { Face } from '../fonts.ts';
import { E, an, loop, chip, rr, circ, poly, heartD, F, T, mix, withAlpha, contrast, type Pt } from './w5a-kit.ts';

export * from './w5a-kit.ts';

/* ---------------- frames ---------------- */
export interface P { M: number; w: number; W: number; H: number; u: number; tall: boolean; cx: number }
/** Post frame: margin, inner width, 4:5 flag. */
export function pf(c: Ctx, m = 7): P {
  const M = m * c.u;
  return { M, w: c.W - 2 * M, W: c.W, H: c.H, u: c.u, tall: c.H > c.W * 1.1, cx: c.W / 2 };
}
/** Wrap already-added objects into one group (top-level; animate the group, children move with it). */
export function group(c: Ctx, objs: (Obj | null | undefined)[], name: string): GroupObj {
  const kids = objs.filter((o): o is Obj => !!o);
  for (const o of kids) c.drop(o);
  const b = bbox(kids);
  return c.add({ id: c.nid(), type: 'group', name, x: Math.round(b.x * 100) / 100, y: Math.round(b.y * 100) / 100, w: Math.round(b.w * 100) / 100, h: Math.round(b.h * 100) / 100, rot: 0, opacity: 1, children: kids } as GroupObj);
}
/** Stroked line-art path (no fill). */
export function line(c: Ctx, x: number, y: number, w: number, h: number, d: string, col: string, sw: number, name: string, extra: Partial<ShapeObj> = {}): ShapeObj {
  return c.path(x, y, w, h, d, { t: 'none' }, name, { stroke: { c: col, w: sw, cap: 'round', join: 'round' }, ...extra });
}
/** Polyline path data (open). */
export const pl = (pts: Pt[]) => poly(pts, false);
/** Smooth open curve through points (Catmull-Rom -> cubic). */
export function curve(pts: Pt[]): string {
  const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
  let d = `M${n1(pts[0]![0])} ${n1(pts[0]![1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${n1(c1[0])} ${n1(c1[1])} ${n1(c2[0])} ${n1(c2[1])} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d;
}
/** Handle / brand line at the bottom of a post. */
export function foot(c: Ctx, s: string | undefined, o: { y?: number; color?: string; align?: 'left' | 'center' | 'right'; delay?: number; x?: number; w?: number } = {}): TextObj | null {
  if (!s) return null;
  const g = pf(c);
  return an(T(c, s, { x: o.x ?? g.M, y: o.y ?? c.H - g.M - 3 * c.u, w: o.w ?? g.w, size: 2.4 * c.u, role: 'label', name: 'Handle', color: o.color ?? c.pal.muted, align: o.align ?? 'left', maxLines: 1 }), E('fade', o.delay ?? 1800));
}
/** Bold kicker label. */
export function kick(c: Ctx, s: string | undefined, x: number, y: number, w: number, color: string, o: { align?: 'left' | 'center' | 'right'; delay?: number; face?: Face; size?: number } = {}): TextObj | null {
  if (!s) return null;
  return an(T(c, s, { x, y, w, size: o.size ?? 2.5 * c.u, role: 'label', name: 'Kicker', color, align: o.align ?? 'left', maxLines: 1, ...(o.face ? { face: o.face } : {}) }), E('fade', o.delay ?? 100));
}

/* ---------------- extra paths (box coordinates) ---------------- */
/** Teardrop pointing up. */
export const dropD = (w: number, h: number) => `M${w / 2} 0C${w * 0.62} ${h * 0.22} ${w} ${h * 0.5} ${w} ${h * 0.68}A${w / 2} ${h * 0.32} 0 1 1 0 ${h * 0.68}C0 ${h * 0.5} ${w * 0.38} ${h * 0.22} ${w / 2} 0Z`;
/** Thick curved arrow from bottom-left sweeping to top-right (filled). */
export function curvedArrowD(w: number, h: number, t = 0.12): string {
  const pts: Pt[] = [], inner: Pt[] = [];
  const N = 24, th = Math.min(w, h) * t;
  for (let i = 0; i <= N; i++) {
    const a = i / N, x = w * 0.04 + a * w * 0.7, y = h * 0.92 - Math.sin(a * Math.PI * 0.62) * h * 0.66;
    pts.push([x, y - th / 2]);
    inner.push([x, y + th / 2]);
  }
  const tip: Pt = [w * 0.97, h * 0.2];
  const [ex, ey] = [w * 0.74, h * 0.92 - Math.sin(Math.PI * 0.62) * h * 0.66];
  const head: Pt[] = [[ex - th * 0.2, ey - th * 1.6], tip, [ex + th * 0.6, ey + th * 1.5]];
  return poly([...pts, head[0]!, head[1]!, head[2]!, ...inner.reverse()]);
}
/** Seal with round bumps. */
export function seal(D: number, n = 16, k = 0.9): string {
  const pts: Pt[] = [];
  const N = n * 12;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, r = (D / 2) * (k + (1 - k) * Math.abs(Math.cos((a * n) / 2)));
    pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]);
  }
  return poly(pts);
}
/** Flask (conical) outline filled. */
export const flaskD = (w: number, h: number) => poly([[0.36 * w, 0], [0.64 * w, 0], [0.64 * w, 0.06 * h], [0.6 * w, 0.06 * h], [0.6 * w, 0.36 * h], [w, 0.92 * h], [0.94 * w, h], [0.06 * w, h], [0, 0.92 * h], [0.4 * w, 0.36 * h], [0.4 * w, 0.06 * h], [0.36 * w, 0.06 * h]]);
/** Liquid inside the flask from level lv (0..1 of height). */
export function flaskLiquid(w: number, h: number, lv = 0.62): string {
  const y = lv * h, k = (y - 0.36 * h) / (0.56 * h);
  const xl = 0.4 * w - k * 0.4 * w + 0.03 * w, xr = 0.6 * w + k * 0.4 * w - 0.03 * w;
  return poly([[xl, y], [xr, y], [0.95 * w, 0.92 * h], [0.92 * w, 0.97 * h], [0.08 * w, 0.97 * h], [0.05 * w, 0.92 * h]]);
}
/** Coat hanger (filled band) in w x h. */
export function hangerD(w: number, h: number): string {
  const t = Math.max(2, h * 0.07);
  return poly([[w / 2 - t / 2, h * 0.3], [0, h * 0.86], [0, h], [w, h], [w, h * 0.86], [w / 2 + t / 2, h * 0.3]]) + poly([[t, h * 0.9], [w - t, h * 0.9], [w / 2, h * 0.36]].reverse() as Pt[]);
}
/** Lipstick bullet (case + tilted tip). */
export const lipstickD = (w: number, h: number) => poly([[0.2 * w, 0.18 * h], [0.8 * w, 0.06 * h], [0.8 * w, 0.42 * h], [0.2 * w, 0.42 * h]]);
/** Coin (ellipse-ish top) as path. */
export const coinD = (w: number, h: number) => rr(0, 0, w, h, h / 2);

/* ---------------- our own emoji-like faces ---------------- */
export type Mood = 'happy' | 'laugh' | 'wow' | 'sad' | 'love' | 'cool' | 'wink' | 'think' | 'meh' | 'sleepy' | 'grumpy' | 'party' | 'tears' | 'shy' | 'nervous' | 'starry';
export interface FaceOpts { skin?: string; shade?: string; ink?: string; cheek?: string; outline?: string; name?: string }
const SKIN: Record<string, [string, string]> = {
  sun: ['#ffd24a', '#f2a81d'], peach: ['#ffc09f', '#f08a6c'], mint: ['#9be3c6', '#45b98c'], sky: ['#9fd3ff', '#4c9be8'], lilac: ['#d4b8ff', '#9a72e8'], rose: ['#ffb3c7', '#ec6f95'], lime: ['#d4f16b', '#97c22c'],
};
export const skinOf = (k?: string): [string, string] => (k && SKIN[k]) || SKIN.sun!;

/** Draw a round face at (x, y) size D; returns the group. Features scale with D. */
export function face(c: Ctx, x: number, y: number, D: number, mood: Mood, o: FaceOpts = {}): GroupObj {
  const [s1, s2] = o.skin && o.skin.startsWith('#') ? [o.skin, o.shade ?? mix(o.skin, '#c2410c', 0.35)] : skinOf(o.skin);
  const ink = o.ink ?? '#3b2412';
  const cheek = o.cheek ?? withAlpha('#ff5d73', 0.45);
  const parts: Obj[] = [];
  const P = (px: number, py: number, w: number, h: number, d: string, f: string, n: string, ex: Partial<ShapeObj> = {}) => parts.push(c.path(x + px * D, y + py * D, w * D, h * D, d, f, n, ex));
  const L = (px: number, py: number, w: number, h: number, d: string, col: string, sw: number, n: string) => parts.push(line(c, x + px * D, y + py * D, w * D, h * D, d, col, sw * D, n));
  parts.push(c.ellipse(x, y, D, D, { t: 'radial', cx: 0.4, cy: 0.32, r: 0.75, stops: [{ o: 0, c: mix(s1, '#ffffff', 0.35) }, { o: 0.55, c: s1 }, { o: 1, c: s2 }] }, 'Face', o.outline ? { stroke: { c: o.outline, w: D * 0.045 }, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: D * 0.02, blur: D * 0.05 } } : {}));
  const E1 = (cx: number, cy: number, w: number, h: number, n: string) => parts.push(c.ellipse(x + (cx - w / 2) * D, y + (cy - h / 2) * D, w * D, h * D, ink, n));
  const shine = (cx: number, cy: number) => parts.push(c.ellipse(x + (cx - 0.022) * D, y + (cy - 0.03) * D, 0.044 * D, 0.044 * D, '#ffffff', 'Eye shine'));
  const arcUp = (cx: number, cy: number, n: string) => L(cx - 0.08, cy - 0.04, 0.16, 0.08, `M0 ${0.08 * D}Q${0.08 * D} ${-0.05 * D} ${0.16 * D} ${0.08 * D}`, ink, 0.04, n);
  const arcDown = (cx: number, cy: number, n: string) => L(cx - 0.08, cy - 0.04, 0.16, 0.08, `M0 0Q${0.08 * D} ${0.12 * D} ${0.16 * D} 0`, ink, 0.04, n);
  const cheeks = () => { parts.push(c.ellipse(x + 0.14 * D, y + 0.56 * D, 0.16 * D, 0.09 * D, cheek, 'Cheek left')); parts.push(c.ellipse(x + 0.7 * D, y + 0.56 * D, 0.16 * D, 0.09 * D, cheek, 'Cheek right')); };
  const smile = (w = 0.4, yy = 0.6, depth = 0.16) => L(0.5 - w / 2, yy, w, depth, `M0 0Q${(w / 2) * D} ${depth * 2 * D} ${w * D} 0`, ink, 0.045, 'Mouth');
  const grin = (w = 0.46, yy = 0.56, hh = 0.24, tongue = true) => {
    const d = `M0 0H${w * D}C${w * D} ${hh * 1.3 * D} 0 ${hh * 1.3 * D} 0 0Z`;
    P(0.5 - w / 2, yy, w, hh, d, ink, 'Mouth');
    if (tongue) P(0.5 - w * 0.28, yy + hh * 0.45, w * 0.56, hh * 0.5, `M0 ${hh * 0.5 * D}C0 0 ${w * 0.56 * D} 0 ${w * 0.56 * D} ${hh * 0.5 * D}Z`, '#ff6b81', 'Tongue');
  };
  switch (mood) {
    case 'happy': E1(0.34, 0.4, 0.09, 0.14, 'Eye left'); E1(0.66, 0.4, 0.09, 0.14, 'Eye right'); shine(0.35, 0.37); shine(0.67, 0.37); cheeks(); smile(); break;
    case 'laugh': arcUp(0.33, 0.4, 'Eye left'); arcUp(0.67, 0.4, 'Eye right'); cheeks(); grin(); break;
    case 'tears': arcUp(0.33, 0.38, 'Eye left'); arcUp(0.67, 0.38, 'Eye right'); grin(0.5, 0.54, 0.25); P(0.06, 0.42, 0.13, 0.2, dropD(0.13 * D, 0.2 * D), '#4fb3ff', 'Tear left', { rot: -25 }); P(0.81, 0.42, 0.13, 0.2, dropD(0.13 * D, 0.2 * D), '#4fb3ff', 'Tear right', { rot: 25 }); break;
    case 'wow': E1(0.34, 0.38, 0.12, 0.17, 'Eye left'); E1(0.66, 0.38, 0.12, 0.17, 'Eye right'); shine(0.35, 0.35); shine(0.67, 0.35); E1(0.5, 0.7, 0.16, 0.2, 'Mouth'); L(0.22, 0.17, 0.18, 0.06, `M0 ${0.06 * D}Q${0.09 * D} ${-0.03 * D} ${0.18 * D} ${0.04 * D}`, ink, 0.035, 'Brow left'); L(0.6, 0.17, 0.18, 0.06, `M0 ${0.04 * D}Q${0.09 * D} ${-0.03 * D} ${0.18 * D} ${0.06 * D}`, ink, 0.035, 'Brow right'); break;
    case 'sad': E1(0.34, 0.42, 0.09, 0.12, 'Eye left'); E1(0.66, 0.42, 0.09, 0.12, 'Eye right'); L(0.3, 0.68, 0.4, 0.12, `M0 ${0.12 * D}Q${0.2 * D} ${-0.08 * D} ${0.4 * D} ${0.12 * D}`, ink, 0.045, 'Mouth'); P(0.22, 0.5, 0.1, 0.16, dropD(0.1 * D, 0.16 * D), '#4fb3ff', 'Tear'); L(0.22, 0.24, 0.18, 0.06, `M0 ${0.06 * D}L${0.18 * D} 0`, ink, 0.035, 'Brow left'); L(0.6, 0.24, 0.18, 0.06, `M0 0L${0.18 * D} ${0.06 * D}`, ink, 0.035, 'Brow right'); break;
    case 'love': P(0.2, 0.3, 0.22, 0.2, heartD(0.22 * D, 0.2 * D), '#ff3d5e', 'Heart eye left'); P(0.58, 0.3, 0.22, 0.2, heartD(0.22 * D, 0.2 * D), '#ff3d5e', 'Heart eye right'); grin(0.4, 0.6, 0.18, false); cheeks(); break;
    case 'starry': for (const [cx, n] of [[0.32, 'left'], [0.68, 'right']] as const) { const s = 0.22; const pts: Pt[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? 0.45 : 1) * s * D / 2; pts.push([s * D / 2 + Math.cos(a) * r, s * D / 2 + Math.sin(a) * r]); } P(cx - s / 2, 0.29, s, s, poly(pts), '#ffb703', `Star eye ${n}`, { stroke: { c: ink, w: 0.012 * D } }); } grin(0.42, 0.6, 0.2); break;
    case 'cool': P(0.14, 0.3, 0.72, 0.2, rr(0, 0, 0.32 * D, 0.2 * D, 0.06 * D) + rr(0.4 * D, 0, 0.32 * D, 0.2 * D, 0.06 * D) + rr(0.28 * D, 0.04 * D, 0.16 * D, 0.04 * D, 0.02 * D), '#1b1b1f', 'Sunglasses'); P(0.2, 0.33, 0.08, 0.04, rr(0, 0, 0.08 * D, 0.04 * D, 0.02 * D), withAlpha('#ffffff', 0.7), 'Glasses shine'); L(0.36, 0.66, 0.3, 0.1, `M0 ${0.03 * D}Q${0.18 * D} ${0.14 * D} ${0.3 * D} 0`, ink, 0.045, 'Mouth'); break;
    case 'wink': E1(0.34, 0.4, 0.09, 0.14, 'Eye left'); shine(0.35, 0.37); arcUp(0.66, 0.42, 'Eye right'); cheeks(); smile(0.38, 0.62, 0.14); P(0.52, 0.66, 0.14, 0.12, `M0 0H${0.14 * D}C${0.14 * D} ${0.14 * D} 0 ${0.14 * D} 0 0Z`, '#ff6b81', 'Tongue'); break;
    case 'think': E1(0.36, 0.38, 0.08, 0.12, 'Eye left'); E1(0.66, 0.36, 0.08, 0.12, 'Eye right'); L(0.26, 0.2, 0.18, 0.05, `M0 ${0.05 * D}L${0.18 * D} 0`, ink, 0.035, 'Brow left'); L(0.58, 0.16, 0.18, 0.06, `M0 ${0.06 * D}Q${0.09 * D} ${-0.03 * D} ${0.18 * D} ${0.03 * D}`, ink, 0.035, 'Brow right'); L(0.4, 0.66, 0.26, 0.06, `M0 ${0.05 * D}L${0.26 * D} 0`, ink, 0.045, 'Mouth'); break;
    case 'meh': L(0.24, 0.4, 0.18, 0.02, `M0 0H${0.18 * D}`, ink, 0.045, 'Eye left'); L(0.58, 0.4, 0.18, 0.02, `M0 0H${0.18 * D}`, ink, 0.045, 'Eye right'); L(0.34, 0.66, 0.32, 0.02, `M0 0H${0.32 * D}`, ink, 0.045, 'Mouth'); break;
    case 'sleepy': arcDown(0.33, 0.44, 'Eye left'); arcDown(0.67, 0.44, 'Eye right'); E1(0.5, 0.7, 0.1, 0.1, 'Mouth'); cheeks(); break;
    case 'grumpy': E1(0.34, 0.44, 0.09, 0.1, 'Eye left'); E1(0.66, 0.44, 0.09, 0.1, 'Eye right'); L(0.2, 0.28, 0.22, 0.08, `M0 0L${0.22 * D} ${0.08 * D}`, ink, 0.045, 'Brow left'); L(0.58, 0.28, 0.22, 0.08, `M0 ${0.08 * D}L${0.22 * D} 0`, ink, 0.045, 'Brow right'); L(0.32, 0.68, 0.36, 0.1, `M0 ${0.1 * D}Q${0.18 * D} ${-0.04 * D} ${0.36 * D} ${0.1 * D}`, ink, 0.045, 'Mouth'); break;
    case 'party': arcUp(0.33, 0.42, 'Eye left'); arcUp(0.67, 0.42, 'Eye right'); cheeks(); grin(0.42, 0.58, 0.2); P(0.3, -0.3, 0.34, 0.36, poly([[0.17 * D, 0], [0.34 * D, 0.36 * D], [0, 0.36 * D]]), '#7c5cff', 'Party hat', { rot: -14 }); P(0.4, -0.36, 0.1, 0.1, circ(0.05 * D, 0.05 * D, 0.05 * D), '#ffcc00', 'Pom-pom'); break;
    case 'shy': E1(0.34, 0.44, 0.08, 0.1, 'Eye left'); E1(0.66, 0.44, 0.08, 0.1, 'Eye right'); parts.push(c.ellipse(x + 0.1 * D, y + 0.54 * D, 0.24 * D, 0.13 * D, withAlpha('#ff4d6d', 0.6), 'Blush left')); parts.push(c.ellipse(x + 0.66 * D, y + 0.54 * D, 0.24 * D, 0.13 * D, withAlpha('#ff4d6d', 0.6), 'Blush right')); smile(0.22, 0.66, 0.08); break;
    case 'nervous': E1(0.34, 0.4, 0.1, 0.12, 'Eye left'); E1(0.66, 0.4, 0.1, 0.12, 'Eye right'); shine(0.35, 0.37); shine(0.67, 0.37); P(0.3, 0.6, 0.4, 0.14, rr(0, 0, 0.4 * D, 0.14 * D, 0.05 * D), '#ffffff', 'Teeth', { stroke: { c: ink, w: 0.03 * D } }); L(0.37, 0.6, 0.26, 0.14, `M${0.087 * D} 0V${0.14 * D}M${0.173 * D} 0V${0.14 * D}`, ink, 0.02, 'Teeth lines'); P(0.76, 0.12, 0.12, 0.18, dropD(0.12 * D, 0.18 * D), '#5cc2ff', 'Sweat drop'); break;
  }
  return group(c, parts, o.name ?? `Face ${mood}`);
}

/* ---------------- sticker styling ---------------- */
/** Die-cut white border + soft shadow for sticker shapes. */
export const cut = (c: Ctx, w = 1.6): Partial<ShapeObj> => ({ stroke: { c: '#ffffff', w: w * c.u, join: 'round' }, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 0.8 * c.u, blur: 2.2 * c.u } });
/** Sticker text: white die-cut outline (stroke pass under the fill) + soft shadow. */
export const cutText = (c: Ctx, w = 1.4, col = '#ffffff'): Partial<TextObj> => ({ stroke: { c: col, w: w * c.u, join: 'round' }, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.6 * c.u, blur: 1.6 * c.u } });
/** Darken a colour until it reads on white (sticker text sits on a white die-cut outline). */
export function deep(col: string, min = 3.4): string {
  let x = col;
  for (let i = 0; i < 12 && contrast(x, '#ffffff') < min; i++) x = mix(x, '#000000', 0.12);
  return x;
}
/** Transparent page background (stickers). */
export const clear = (c: Ctx) => { c.page.bg = { t: 'none' }; };
/** Big display faces. */
export const SF = {
  chunk: () => F('lilita-one', 400, { lineH: 1.0 }),
  round: () => F('fredoka', 700, { lineH: 1.0 }),
  marker: () => F('permanent-marker', 400, { lineH: 1.05 }),
  bungee: () => F('bungee', 400, { lineH: 1.02, scale: 0.92 }),
  anton: () => F('anton', 400, { lineH: 1.0 }),
  hand: () => F('caveat', 700, { lineH: 1.0, scale: 1.2 }),
  script: () => F('pacifico', 400, { lineH: 1.2 }),
  grot: () => F('space-grotesk', 700, { lineH: 1.0 }),
  mono: () => F('space-mono', 700, { lineH: 1.2 }),
};

/* ---------------- post text blocks ---------------- */
export interface HeadOpts { x: number; w: number; y0: number; y1: number; align?: 'left' | 'center' | 'right'; face?: Face; color?: string; sub?: string | null; subColor?: string; size?: number; subSize?: number; anchor?: 'top' | 'middle' | 'bottom'; delay?: number; enter?: string; maxLines?: number; gap?: number; extra?: Partial<TextObj> }
/** Headline + optional sub, fitted into [y0, y1] and staggered (headline, then sub). */
export function heads(c: Ctx, head: string | undefined, o: HeadOpts) {
  const d = o.delay ?? 300, u = c.u;
  const sub = o.sub ?? null;
  return c.fitStack((s) => [
    an(T(c, head, { x: o.x, y: 0, w: o.w, size: (o.size ?? 9) * u * s, name: 'Headline', color: o.color ?? c.pal.ink, face: o.face ?? c.fp.head, align: o.align ?? 'left', maxLines: o.maxLines ?? 4, ...(o.extra ? { extra: o.extra } : {}) }), E(o.enter ?? 'rise', d, 800)),
    sub ? an(T(c, sub, { x: o.x, y: 0, w: o.w, size: (o.subSize ?? 3.3) * u * Math.max(s, 0.85), name: 'Subheading', color: o.subColor ?? c.pal.muted, face: c.fp.body, align: o.align ?? 'left', maxLines: 4 }), E('fade', d + 550, 700)) : null,
  ], { y0: o.y0, y1: o.y1, gap: () => (o.gap ?? 2.4) * u, anchor: o.anchor ?? 'top' });
}
/** Call-to-action chip with pop + gentle pulse. */
export function cta(c: Ctx, s: string | undefined, x: number, y: number, o: { bg?: string; color?: string; anchor?: 'left' | 'center' | 'right'; delay?: number; size?: number; face?: Face; pulse?: boolean } = {}) {
  if (!s) return null;
  const bg = o.bg ?? c.pal.accent;
  const parts = chip(c, s, { x, y, size: o.size ?? 2.7 * c.u, bg, color: o.color ?? c.pal.onAccent, anchor: o.anchor ?? 'left', ...(o.face ? { face: o.face } : {}) });
  return an(parts, E('pop', o.delay ?? 2200, 550), o.pulse === false ? undefined : loop('pulse', 1800));
}
/** Icon in a soft disc. */
export function badgeIcon(c: Ctx, icon: string, x: number, y: number, D: number, bg: string, fg: string, name = 'Icon'): Obj[] {
  const d = c.ellipse(x, y, D, D, bg, `${name} disc`);
  const i = c.icon(icon, x + D * 0.22, y + D * 0.22, D * 0.56, fg, name);
  return [d, i];
}
/** Readable ink on a colour: light or dark of the palette. */
export const inkOn = (c: Ctx, bg: string) => (contrast('#ffffff', bg) >= contrast('#16130f', bg) ? '#ffffff' : '#16130f');
