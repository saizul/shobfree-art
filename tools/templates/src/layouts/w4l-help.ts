/** W4-L shared helpers (NOT layouts, not spread into LAYOUTS): platform safe zones, motif paths. */
import type { Ctx } from '../kit.ts';
import { D, pp, rectP, ellPts, hole, heartPts, type Box } from './w4l-kit.ts';
import { pumpkin, maple, oak, acorn, wheat, ornament, firTree, holly, bat, flute, starPts } from './w4d-kit.ts';

/** Platform safe zone for text (t) + area to keep free (avoid). */
export function zone(c: Ctx): { kind: string; t: Box; avoid?: Box } {
  const { W, H } = c;
  const m = H * 0.1;
  if (W === 1584 && H === 396) return { kind: 'li', t: { x: W * 0.32, y: m, w: W * 0.68 - m * 1.2, h: H - 2 * m }, avoid: { x: 0, y: H * 0.42, w: W * 0.3, h: H * 0.58 } };
  if (W === 1500 && H === 500) return { kind: 'x', t: { x: W * 0.3, y: m, w: W * 0.7 - m * 1.2, h: H - 2 * m }, avoid: { x: 0, y: H * 0.5, w: W * 0.27, h: H * 0.5 } };
  if (W === 1640 && H === 624) return { kind: 'fb', t: { x: W * 0.26, y: m, w: W * 0.66, h: H - 2 * m }, avoid: { x: 0, y: H * 0.6, w: W * 0.24, h: H * 0.4 } };
  if (W === 2560 && H === 1440) return { kind: 'yt', t: { x: W * 0.21, y: H * 0.365, w: W * 0.58, h: H * 0.27 } };
  return { kind: W / H > 2.5 ? 'email' : 'event', t: { x: m * 1.1, y: m, w: W - m * 2.2, h: H - 2 * m } };
}
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
/** Filled silhouette path of a motif in a w × h box. */
export function motifFill(kind: string, w: number, h: number): string {
  switch (kind) {
    case 'pumpkin': { const p = pumpkin(w, h); return p.body + p.stem + p.leaf; }
    case 'maple': return maple(w, h);
    case 'oak': return oak(w, h);
    case 'acorn': { const a = acorn(w, h); return a[0] + a[1]; }
    case 'wheat': return wheat(w, h);
    case 'ornament': { const o = ornament(w, h); return o.ball + o.cap + o.loop; }
    case 'fir': { const f = firTree(w, h); return f[0] + f[1]; }
    case 'holly': { const hh = holly(w, h); return hh[0] + hh[1]; }
    case 'bat': return bat(w, h);
    case 'flute': return flute(w, h).glass;
    case 'candle': return pp(rectP(w * 0.3, h * 0.4, w * 0.4, h * 0.6)) + `M${f1(w / 2)} ${f1(h * 0.34)}C${f1(w * 0.28)} ${f1(h * 0.22)} ${f1(w * 0.42)} ${f1(h * 0.08)} ${f1(w / 2)} 0C${f1(w * 0.58)} ${f1(h * 0.08)} ${f1(w * 0.72)} ${f1(h * 0.22)} ${f1(w / 2)} ${f1(h * 0.34)}Z`;
    case 'star': return pp(starPts(w / 2, h / 2, Math.min(w, h) / 2, 5, 0.45));
    case 'sparkle': return D.sparkle(Math.min(w, h));
    case 'flower': return D.flower(Math.min(w, h));
    case 'gift': return pp(rectP(w * 0.08, h * 0.38, w * 0.84, h * 0.6)) + pp(rectP(0, h * 0.24, w, h * 0.16)) + pp(ellPts(w * 0.36, h * 0.16, w * 0.16, h * 0.09, -0.5, 16)) + pp(ellPts(w * 0.64, h * 0.16, w * 0.16, h * 0.09, 0.5, 16));
    case 'leaf': return `M${f1(w / 2)} ${f1(h)}C${f1(-w * 0.1)} ${f1(h * 0.6)} ${f1(w * 0.1)} ${f1(h * 0.1)} ${f1(w / 2)} 0C${f1(w * 0.9)} ${f1(h * 0.1)} ${f1(w * 1.1)} ${f1(h * 0.6)} ${f1(w / 2)} ${f1(h)}Z`;
    case 'dove': return D.dove(w, h);
    case 'moon': { const r = Math.min(w, h) / 2; return pp(ellPts(w / 2, h / 2, r, r, 0, 40)) + hole(ellPts(w / 2 + r * 0.42, h / 2 - r * 0.2, r * 0.82, r * 0.82, 0, 40)); }
    case 'sun': { const r = Math.min(w, h); let d = pp(ellPts(w / 2, h / 2, r * 0.26, r * 0.26, 0, 32)); for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2, q = Math.PI / 24; d += pp([[w / 2 + Math.cos(t - q) * r * 0.32, h / 2 + Math.sin(t - q) * r * 0.32], [w / 2 + Math.cos(t) * r * 0.5, h / 2 + Math.sin(t) * r * 0.5], [w / 2 + Math.cos(t + q) * r * 0.32, h / 2 + Math.sin(t + q) * r * 0.32]]); } return d; }
    default: return pp(heartPts(w / 2, h / 2, w, h * 0.92));
  }
}
/** Line-art version of a motif (stroked). */
export function motifLine(kind: string, w: number, h: number, r: () => number): string {
  const s = Math.min(w, h);
  switch (kind) {
    case 'pumpkin': return D.pumpkin(w, h);
    case 'leaf': case 'maple': case 'oak': return D.leaf(w * 0.7, h);
    case 'fir': return D.pine(w, h);
    case 'candle': return D.candle(w * 0.5, h);
    case 'heart': return D.heart(s, r);
    case 'flute': return D.glass(w * 0.5, h);
    case 'gift': return D.gift(s);
    case 'flower': return D.flower(s);
    case 'star': return D.star(s, r);
    case 'dove': return D.dove(w, h * 0.7);
    case 'house': return D.house(s);
    case 'cup': return D.cup(s);
    case 'note': return D.note(s);
    case 'sun': return D.sun(s, r);
    case 'book': return D.book(s);
    default: return motifFill(kind, w, h);
  }
}
