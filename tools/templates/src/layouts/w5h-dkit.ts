/** W5-H diagram chrome (helper, NOT a layout module): background pattern, title block, footer, group colours. */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { T, vs, lab, on, tint, mix, type Th } from './w5h-kit.ts';

/* ---------------- shared chrome ---------------- */
export function dBg(c: Ctx, k: Copy, t: Th) {
  const p = lab(k, 'bgp');
  if (p) c.rect(0, 0, c.W, c.H, { t: 'pattern', id: p, c1: mix(t.ink, t.bg, t.dark ? 0.82 : 0.86), c2: t.bg, scale: Math.round(c.u / 5.4 * 100) / 100 }, 'Background pattern');
}
export function dHead(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, align: 'left' | 'center' = 'left', o: { size?: number; max?: number } = {}) {
  const u = c.u;
  return vs(c, x, w, y, y + (o.max ?? 20) * u, [
    { s: k.kicker, size: 2.4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: (o.size ?? 5.2) * u, color: t.ink, face: t.hf, name: 'Title', lines: 2, gap: 0.8 },
    { s: k.sub, size: 2.5 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 2, gap: 1 },
  ], { align, anchor: 'top' }).bottom;
}
export function dFoot(c: Ctx, k: Copy, t: Th, M: number) {
  const u = c.u, y = c.H - M - 2.6 * u;
  if (k.note) T(c, k.note, M, y, c.W * 0.6, 2.3 * u, t.mut, { name: 'Footnote', lines: 1 });
  if (k.brand) T(c, k.brand, c.W * 0.62, y, c.W * 0.38 - M, 2.3 * u, t.mut, { name: 'Brand', lines: 1, align: 'right', face: t.lf });
  return y - 2 * u;
}
/** Fill colours for the i-th group: accent / accent2 / mixed, with readable text. */
export function gfill(c: Ctx, t: Th, i: number, v: string) {
  const p = c.pal;
  const cols = [p.accent, p.accent2, mix(p.accent, p.accent2, 0.5), mix(p.accent, t.ink, 0.35), mix(p.accent2, t.bg, 0.3)];
  const col = cols[i % cols.length]!;
  if (v === '3') return { fill: tint(col, t.bg, t.dark ? 0.6 : 0.78), ink: on(c, tint(col, t.bg, t.dark ? 0.6 : 0.78)), line: col };
  if (v === '1') return { fill: t.bg, ink: t.ink, line: col };
  return { fill: col, ink: on(c, col), line: col };
}

