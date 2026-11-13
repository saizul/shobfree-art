/**
 * W6-B helpers (stories, reels, Pinterest pins). NOT a layout module: never spread into LAYOUTS.
 * Re-exports the W5-A reel kit (animation specs, 50 % guard, frames, chips, path art) read-only and adds:
 * custom tones (extra premium palettes chosen with `labels.tone`), `fin()` (keeps motion for reels and for
 * stories / pins with `labels.anim = '1'`, strips it otherwise), readable-ink helpers and a few path drawings.
 * Every drawing here is original geometry written for ShobFree Art.
 */
import type { Obj, TextObj, ShapeObj, ImageObj, Fill } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Palette } from '../palettes.ts';
import type { Face } from '../fonts.ts';
import { contrast, mix, withAlpha } from '../color.ts';
import { done, E, an, T, chip, F, rr, circ, circH, poly, type Pt } from './w5a-kit.ts';

export * from './w5a-kit.ts';

/* ---------------- tones (extra palettes, same roles + contrast rules as palettes.ts) ---------------- */
const P = (id: string, dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string, deco: string): Palette =>
  ({ id, name: id, dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, deco, tags: [] });
export const TONES: Record<string, Palette> = {
  sage: P('sage', false, '#e9ece4', '#dfe4d8', '#f7f8f4', '#1f2a22', '#46564a', '#4f6a4b', '#ffffff', '#c9a27a', '#d3dacb'),
  noir: P('noir', true, '#0f0f10', '#19191b', '#1f1f22', '#f5f1e8', '#bdb6a7', '#c8a96a', '#141414', '#6f5b3e', '#2a2724'),
  oat: P('oat', false, '#efe6da', '#e6d9c8', '#faf6f0', '#2b211b', '#5a493c', '#8a452b', '#ffffff', '#c7a98b', '#ddcdb8'),
  cobalt: P('cobalt', false, '#f4f1ec', '#ebe6df', '#ffffff', '#0f1c3f', '#3a4767', '#2541b2', '#ffffff', '#f2b8a2', '#dfe3f3'),
  plum: P('plum', true, '#2a1530', '#3a1d40', '#3b1f43', '#fbeee6', '#e2c8d6', '#f4a582', '#2a1530', '#b5627f', '#4a2a50'),
  glacier: P('glacier', false, '#eef4f7', '#e1ebf0', '#ffffff', '#0d2230', '#3a5464', '#0c6783', '#ffffff', '#a8d5e2', '#d4e5ec'),
  acid: P('acid', true, '#0b0b14', '#15152a', '#1c1c35', '#f4f4ff', '#c4c4e2', '#c6ff3d', '#0b0b14', '#ff5ccf', '#2a2a4a'),
  tangerine: P('tangerine', false, '#fff6ec', '#ffeedd', '#ffffff', '#1d1a17', '#54473c', '#c2410c', '#ffffff', '#ffb38a', '#ffe3cc'),
  olive: P('olive', false, '#ebe7d8', '#e1dcc8', '#f8f6ee', '#24271a', '#4f523b', '#5b6330', '#ffffff', '#c58b4e', '#d8d3bc'),
  rosewood: P('rosewood', true, '#3b1a1f', '#46202a', '#4a2228', '#fbefe9', '#e9cdc7', '#e8b4a0', '#3b1a1f', '#a0525d', '#55282f'),
  navy: P('navy', true, '#0b1d33', '#10253f', '#132a47', '#ffffff', '#c3d0e0', '#5cc8ff', '#0b1d33', '#2f6fde', '#16304f'),
  swiss: P('swiss', false, '#f2f0eb', '#e9e6df', '#ffffff', '#111111', '#454545', '#d4210f', '#ffffff', '#1d3fbb', '#dedad2'),
  lilac: P('lilac', false, '#efeaff', '#e4dcff', '#ffffff', '#1e1442', '#4a3f74', '#5b3fd6', '#ffffff', '#ffb4d9', '#ddd3ff'),
  butter: P('butter', false, '#fbf3d5', '#f5e9bd', '#fffbea', '#22201a', '#4e4a3a', '#2f4ad0', '#ffffff', '#f28b66', '#efe2b0'),
  forest: P('forestx', true, '#12261e', '#183027', '#1c3a2e', '#f3efe2', '#c7d3c6', '#d9b26a', '#12261e', '#7fa087', '#24453a'),
  blush: P('blushx', false, '#f6e9e4', '#efdcd5', '#fffaf8', '#3a2124', '#674548', '#a24a5a', '#ffffff', '#e2b6a6', '#ead2ca'),
  ocean: P('oceanx', true, '#06283d', '#0a3550', '#0d3a57', '#f2fbff', '#b9d8e8', '#ffd166', '#06283d', '#1fa2c9', '#0f4767'),
  chalk: P('chalk', false, '#fafaf7', '#f1f1ec', '#ffffff', '#141414', '#4d4d4d', '#141414', '#ffffff', '#ffd23f', '#e7e7e1'),
  mocha: P('mocha', true, '#2b1d16', '#36251c', '#3a2a21', '#f6ece2', '#d7c3b2', '#e3a46b', '#2b1d16', '#8f5a3c', '#4a3428'),
  mint: P('mintx', false, '#e6f5ef', '#d6eee4', '#ffffff', '#0f2d24', '#3c5c50', '#0c7a5a', '#ffffff', '#ffc6a8', '#cbe9dd'),
};
/** Apply `labels.tone` (custom palette) to the context; returns the palette in use. */
export function tone(c: Ctx, k: Copy): Palette {
  const t = k.labels?.tone ? TONES[k.labels.tone] : undefined;
  if (t) (c as unknown as { pal: Palette }).pal = t;
  return c.pal;
}

/* ---------------- motion on/off ---------------- */
/** Reels always move; stories and pins move only with labels.anim = '1' (else every anim/duration is stripped). */
export const moving = (c: Ctx, k: Copy) => c.id.startsWith('rl6b') || k.labels?.anim === '1';
export function fin(c: Ctx, k: Copy, ms = 7000) {
  if (moving(c, k)) {
    for (const p of c.pages) p.durationMs ??= ms;
    done(c);
    return;
  }
  for (const p of c.pages) {
    delete p.durationMs;
    delete p.transition;
    for (const o of p.objects) delete o.anim;
  }
}

/* ---------------- colour ---------------- */
/** Readable ink on a background: preferred colour if it passes `min`, else black/white (whichever is better). */
export function ink(bg: string, pref?: string, min = 4.5): string {
  if (pref && contrast(pref, bg) >= min) return pref;
  return contrast('#ffffff', bg) >= contrast('#111111', bg) ? '#ffffff' : '#111111';
}
export { mix, withAlpha, contrast };

/* ---------------- geometry / art ---------------- */
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
/** Rounded-rect hole (counter-clockwise) for frames. */
export function rrH(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  return `M${n1(x + r)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y + r)}V${n1(y + h - r)}Q${n1(x)} ${n1(y + h)} ${n1(x + r)} ${n1(y + h)}H${n1(x + w - r)}Q${n1(x + w)} ${n1(y + h)} ${n1(x + w)} ${n1(y + h - r)}V${n1(y + r)}Q${n1(x + w)} ${n1(y)} ${n1(x + w - r)} ${n1(y)}Z`;
}
/** Outline frame (ring of thickness t) for a w x h box with radius r. */
export const outline = (w: number, h: number, t: number, r = 0) => rr(0, 0, w, h, r) + rrH(t, t, w - 2 * t, h - 2 * t, Math.max(0, r - t));
/** Arch (round top) path in a w x h box. */
export const archD = (w: number, h: number) => `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
/** Arch outline of thickness t. */
export function archRing(w: number, h: number, t: number): string {
  const ri = w / 2 - t;
  return archD(w, h) + `M${n1(t)} ${n1(h - t)}H${n1(w - t)}V${n1(w / 2)}A${n1(ri)} ${n1(ri)} 0 0 0 ${n1(t)} ${n1(w / 2)}Z`;
}
/** Ring. */
export const ringD = (D: number, t: number) => circ(D / 2, D / 2, D / 2) + circH(D / 2, D / 2, D / 2 - t);
/** Sparkline polyline as a filled band (thickness t) through normalised values (0..1, up = 1). */
export function spark(w: number, h: number, vals: number[], t: number): string {
  const pts: Pt[] = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - v * h]);
  const top: Pt[] = pts.map(([x, y]) => [x, y - t / 2]), bot: Pt[] = pts.map(([x, y]) => [x, y + t / 2]);
  return poly([...top, ...bot.reverse()]);
}
/** Area under a sparkline. */
export function area(w: number, h: number, vals: number[]): string {
  const pts: Pt[] = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - v * h]);
  return poly([[0, h], ...pts, [w, h]]);
}
/** Sprig of leaves along a gentle curve (botanical line art, filled leaves + stem band). */
export function sprigD(w: number, h: number, n = 7, flip = false): string {
  let d = '';
  const sx = (x: number) => (flip ? w - x : x);
  const stem: Pt[] = [], stemB: Pt[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, x = w * 0.5 + Math.sin(t * Math.PI) * w * 0.12, y = h - t * h;
    stem.push([sx(x - w * 0.012), y]);
    stemB.push([sx(x + w * 0.012), y]);
  }
  d += poly([...stem, ...stemB.reverse()]);
  for (let i = 0; i < n; i++) {
    const t = 0.12 + (i / n) * 0.82, y = h - t * h, x = w * 0.5 + Math.sin(t * Math.PI) * w * 0.12;
    const side = i % 2 ? 1 : -1, L = w * (0.42 - t * 0.18), H = L * 0.42;
    const tipX = x + side * L, tipY = y - H * 0.9;
    d += `M${n1(sx(x))} ${n1(y)}Q${n1(sx(x + side * L * 0.45))} ${n1(y - H * 1.4)} ${n1(sx(tipX))} ${n1(tipY)}Q${n1(sx(x + side * L * 0.55))} ${n1(y + H * 0.2)} ${n1(sx(x))} ${n1(y)}Z`;
  }
  return d;
}
/** Perforation dots in a row (for tickets / stubs). */
export function perf(w: number, r: number, gap: number): string {
  let d = '';
  for (let x = r; x < w; x += gap) d += circ(x, r, r);
  return d;
}
/** Wavy circle badge (scalloped) of diameter D. */
export function scallopD(D: number, n = 16, k = 0.08): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= n * 8; i++) {
    const a = (i / (n * 8)) * Math.PI * 2, R = D / 2 * (1 - k + k * Math.cos(a * n));
    pts.push([D / 2 + Math.cos(a) * R, D / 2 + Math.sin(a) * R]);
  }
  return poly(pts);
}
/** Four-point star with long rays (Y2K sparkle). */
export function y2kStar(s: number, k = 0.07): string {
  const c = s / 2, i = s * k;
  return `M${n1(c)} 0C${n1(c + i)} ${n1(c - i * 2)} ${n1(c + i * 2)} ${n1(c - i)} ${n1(s)} ${n1(c)}C${n1(c + i * 2)} ${n1(c + i)} ${n1(c + i)} ${n1(c + i * 2)} ${n1(c)} ${n1(s)}C${n1(c - i)} ${n1(c + i * 2)} ${n1(c - i * 2)} ${n1(c + i)} 0 ${n1(c)}C${n1(c - i * 2)} ${n1(c - i)} ${n1(c - i)} ${n1(c - i * 2)} ${n1(c)} 0Z`;
}
/** Perspective grid floor (retro-futurist) in w x h: horizontal lines + converging verticals, as filled thin bands. */
export function gridFloor(w: number, h: number, rows = 9, cols = 12, t = 2): string {
  let d = '';
  for (let i = 1; i <= rows; i++) {
    const y = h * Math.pow(i / rows, 1.8);
    d += poly([[0, y - t / 2], [w, y - t / 2], [w, y + t / 2], [0, y + t / 2]]);
  }
  const cx = w / 2;
  for (let j = -cols; j <= cols; j++) {
    const xb = cx + (j / cols) * w * 1.4, xt = cx + (j / cols) * w * 0.12;
    d += poly([[xt - t / 2, 0], [xt + t / 2, 0], [xb + t, h], [xb - t, h]]);
  }
  return d;
}
/** Star rating row (n of 5 filled) — returns two path strings: filled and empty. */
export function starsRow(s: number, gap: number, n: number): [string, string] {
  let a = '', b = '';
  for (let i = 0; i < 5; i++) {
    const pts: Pt[] = [];
    for (let j = 0; j < 10; j++) {
      const ang = (j / 10) * Math.PI * 2 - Math.PI / 2, rad = (j % 2 ? 0.42 : 1) * s / 2;
      pts.push([i * (s + gap) + s / 2 + Math.cos(ang) * rad, s / 2 + Math.sin(ang) * rad + s * 0.04]);
    }
    if (i < n) a += poly(pts); else b += poly(pts);
  }
  return [a, b];
}
/** Hand-drawn circle loop (marker ellipse around a word) as a filled band. */
export function loopD(w: number, h: number, t: number): string {
  const outer: Pt[] = [], inner: Pt[] = [];
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * Math.PI * 2.15 - Math.PI * 0.6, wob = 1 + Math.sin(i * 0.7) * 0.015;
    outer.push([w / 2 + Math.cos(a) * (w / 2) * wob, h / 2 + Math.sin(a) * (h / 2) * wob]);
    inner.push([w / 2 + Math.cos(a) * (w / 2 - t) * wob, h / 2 + Math.sin(a) * (h / 2 - t) * wob]);
  }
  return poly([...outer, ...inner.reverse()]);
}

/* ---------------- text + UI helpers ---------------- */
/** Text that hugs its widest line. */
export function TH(c: Ctx, s: string | undefined, o: Parameters<typeof T>[2]): TextObj {
  const t = T(c, s, o);
  return c.hug(t);
}
/** Story-style link sticker: white rounded pill with a link glyph + short label (the user edits the label). */
export function linkSticker(c: Ctx, label: string, x: number, y: number, o: { anchor?: 'left' | 'center' | 'right'; bg?: string; color?: string; size?: number; icon?: string } = {}): Obj[] {
  const u = c.u, size = o.size ?? 3 * u;
  const bg = o.bg ?? '#ffffff', col = o.color ?? '#1f4fd6';
  const t = c.text(label, { x: 0, y: 0, w: c.W * 0.7, size, role: 'label', name: 'Link sticker text', color: col, maxLines: 1, face: F('inter', 700, { ls: 0.02 }) });
  c.hug(t);
  const ic = size * 1.15, padX = size * 0.8, padY = size * 0.6, gap = size * 0.45;
  const w = padX * 2 + ic + gap + t.w, h = Math.max(t.h, ic) + padY * 2;
  const x0 = o.anchor === 'center' ? x - w / 2 : o.anchor === 'right' ? x - w : x;
  const box = c.rect(x0, y, w, h, bg, 'Link sticker', { radius: h * 0.28, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: u * 0.5, blur: u * 2 } });
  const icon = c.icon(o.icon ?? 'lucide:link', x0 + padX, y + (h - ic) / 2, ic, col, 'Link sticker icon');
  t.x = Math.round((x0 + padX + ic + gap) * 100) / 100;
  t.y = Math.round((y + (h - t.h) / 2) * 100) / 100;
  c.front(t);
  return [box, icon, t];
}
/** Thin rule. */
export const rule = (c: Ctx, x: number, y: number, w: number, col: string, t = 0.25, name = 'Rule'): ShapeObj => c.rect(x, y, w, Math.max(2, t * c.u), col, name);
/** Small label + value pair stacked (for detail grids); returns both. */
export function kv(c: Ctx, label: string, value: string, x: number, y: number, w: number, o: { lc: string; vc: string; ls?: number; vs?: number; face?: Face; lface?: Face; align?: 'left' | 'center' | 'right'; name?: string }): TextObj[] {
  const u = c.u;
  const a = c.text(label, { x, y, w, size: o.ls ?? 2.3 * u, role: 'label', name: `${o.name ?? label} label`, color: o.lc, maxLines: 1, align: o.align ?? 'left', ...(o.lface ? { face: o.lface } : {}) });
  const b = c.text(value, { x, y: y + a.h + 0.8 * u, w, size: o.vs ?? 3.4 * u, role: 'body', name: o.name ?? label, color: o.vc, maxLines: 2, align: o.align ?? 'left', weight: 600, ...(o.face ? { face: o.face } : {}) });
  return [a, b];
}
/** Apply image filters when the object is a real photo. */
export function filt(o: Obj | undefined, f: NonNullable<ImageObj['filters']>) {
  if (o && o.type === 'image') (o as ImageObj).filters = { ...(o as ImageObj).filters, ...f };
  return o;
}
/** Colour wash over a photo (blend), e.g. duotone: grayscale photo + 'color' / 'multiply' rect. */
export function wash(c: Ctx, x: number, y: number, w: number, h: number, fill: Fill | string, blend: NonNullable<Obj['blend']>, opacity = 1, name = 'Colour wash'): ShapeObj {
  return c.rect(x, y, w, h, fill, name, { blend, opacity });
}
/** Two-tone chip helper re-export with a default face. */
export function btn(c: Ctx, s: string | undefined, x: number, y: number, bg: string, col: string, o: { anchor?: 'left' | 'center' | 'right'; size?: number; face?: Face; radius?: number; stroke?: string; name?: string } = {}) {
  if (!s) return null;
  return chip(c, s, { x, y, size: o.size ?? 3 * c.u, bg, color: col, anchor: o.anchor ?? 'center', ...(o.face ? { face: o.face } : {}), ...(o.radius !== undefined ? { radius: o.radius } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.name ? { name: o.name } : {}) });
}
/** Fade-in shorthand used by static-first layouts (stripped when the template does not move). */
export const fade = <T extends Obj | Obj[] | null | undefined>(o: T, d: number, ms = 600) => an(o, E('fade', d, ms));
