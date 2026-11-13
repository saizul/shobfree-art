/** Post-processing shared by the importers. */
import type { Fill, Obj, Stop } from '@art/schema';
import { parseColor, toHex } from './color';

/**
 * Gradient stops at arbitrary positions → stops inside 0..1 (colours interpolated at the edges),
 * sorted, at least two.
 */
export function normaliseStops(stops: Stop[]): Stop[] {
  const s = [...stops].sort((a, b) => a.o - b.o);
  if (!s.length) return [{ o: 0, c: '#000000' }, { o: 1, c: '#000000' }];
  const at = (t: number): string => {
    if (t <= s[0]!.o) return s[0]!.c;
    if (t >= s[s.length - 1]!.o) return s[s.length - 1]!.c;
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1]!, b = s[i]!;
      if (t <= b.o) return mix(a.c, b.c, b.o === a.o ? 0 : (t - a.o) / (b.o - a.o));
    }
    return s[s.length - 1]!.c;
  };
  const out: Stop[] = [];
  const lo = s[0]!.o, hi = s[s.length - 1]!.o;
  if (lo > 0) out.push({ o: 0, c: s[0]!.c });
  if (lo < 0) out.push({ o: 0, c: at(0) });
  for (const x of s) if (x.o >= 0 && x.o <= 1) out.push({ o: round(x.o), c: x.c });
  if (hi > 1) out.push({ o: 1, c: at(1) });
  if (hi < 1) out.push({ o: 1, c: s[s.length - 1]!.c });
  if (out.length < 2) out.push({ o: 1, c: out[0]?.c ?? '#000000' });
  return out;
}

const round = (v: number) => Math.round(v * 1000) / 1000;

function mix(a: string, b: string, t: number): string {
  const x = parseColor(a), y = parseColor(b);
  if (!x || !y) return a;
  return toHex({ r: x.r + (y.r - x.r) * t, g: x.g + (y.g - x.g) * t, b: x.b + (y.b - x.b) * t, a: x.a + (y.a - x.a) * t });
}

/**
 * When the bottom object is a plain rectangle covering the whole page, make it the page background
 * (easier to edit, and the "Background" panel then works on it).
 */
export function liftBackground(objs: Obj[], w: number, h: number): { objects: Obj[]; bg?: Fill } {
  const o = objs[0];
  if (!o || o.type !== 'shape' || o.rot || o.opacity < 1 || o.blend || o.stroke || o.mask) return { objects: objs };
  const isRect = o.shape === 'rect' ? !o.radius : o.shape === 'path' && isRectPath(o.d ?? '', o.w, o.h);
  const e = Math.max(1, Math.min(w, h) * 0.002);
  if (!isRect || o.x > e || o.y > e || o.x + o.w < w - e || o.y + o.h < h - e) return { objects: objs };
  if (o.fill.t !== 'solid' && o.fill.t !== 'linear' && o.fill.t !== 'radial') return { objects: objs };
  // gradients are relative to the box; only lift when the box is (about) the page
  if (o.fill.t !== 'solid' && (Math.abs(o.w - w) > e * 2 || Math.abs(o.h - h) > e * 2)) return { objects: objs };
  return { objects: objs.slice(1), bg: o.fill };
}

function isRectPath(d: string, w: number, h: number): boolean {
  if (/[CQAS]/i.test(d)) return false;
  const n = (d.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) ?? []).map(Number);
  if (n.length < 6 || n.length > 10) return false;
  const e = 0.6;
  for (let i = 0; i + 1 < n.length; i += 2) {
    const x = n[i]!, y = n[i + 1]!;
    if (!((Math.abs(x) < e || Math.abs(x - w) < e) && (Math.abs(y) < e || Math.abs(y - h) < e))) return false;
  }
  return true;
}
