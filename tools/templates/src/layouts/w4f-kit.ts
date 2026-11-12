/**
 * W4-F helpers + original vector art for the w4f-* layouts (health, education, kids, music, gaming, sports clubs,
 * nonprofit, faith communities, nature, and the minimal / bold / elegant / retro style sets).
 * Not a layout module: NOT registered in LAYOUTS. Every drawing is original geometry written for ShobFree Art.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import { lin, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pill } from './common.ts';
import { pp, hole, ellPts, disc, rrect, thick, type Pt } from './w4a-kit.ts';

export { pp, hole, ellPts, disc, rrect, thick, type Pt, pill, mix, withAlpha, contrast, lin };
const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- frame / aspect ---------------- */
export interface Fx { W: number; H: number; u: number; M: number; wide: boolean; tall: boolean; port: boolean; sq: boolean; ts: number; a: number }
export function fx(c: Ctx, m = 6.5): Fx {
  const a = c.H / c.W;
  const tall = a > 1.42, port = a > 1.1 && a <= 1.42, wide = a < 0.8;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, wide, tall, port, sq: !tall && !port && !wide, ts: tall ? (a > 1.6 ? 1.2 : 1.1) : port ? 1.05 : 1, a };
}
export interface Box { x: number; y: number; w: number; h: number }
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim());
export const rows = (k: Copy) => (k.items ?? []).map(parts);
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** Readable of white / near-black on a colour. */
export const on = (bg: string, a = '#ffffff', b = '#151515') => (contrast(a, bg) >= contrast(b, bg) ? a : b);
export const soft = (c: Ctx, a = 0.16, y = 0.8, blur = 3) => shadow(withAlpha('#000000', a), 0, y * c.u, blur * c.u);

/* ---------------- display faces (all from the fonts manifest) ---------------- */
export const FACES: Record<string, Face> = {
  chewy: { font: 'chewy', weight: 400, lineH: 1.05, scale: 1.05 },
  luckiest: { font: 'luckiest-guy', weight: 400, lineH: 1.0, ls: 0.02 },
  titan: { font: 'titan-one', weight: 400, lineH: 1.05 },
  fredoka: { font: 'fredoka', weight: 700, lineH: 1.02 },
  baloo: { font: 'concert-one', weight: 400, lineH: 1.05 },
  orbitron: { font: 'orbitron', weight: 900, lineH: 1.08, ls: 0.02, scale: 0.92 },
  pixel: { font: 'press-start-2p', weight: 400, lineH: 1.35, scale: 0.6 },
  russo: { font: 'russo-one', weight: 400, lineH: 1.05 },
  audiowide: { font: 'audiowide', weight: 400, lineH: 1.1 },
  bungee: { font: 'bungee', weight: 400, lineH: 1.0, scale: 0.92 },
  monoton: { font: 'monoton', weight: 400, lineH: 1.15, scale: 0.9 },
  staatliches: { font: 'staatliches', weight: 400, lineH: 0.95, scale: 1.15 },
  bebas: { font: 'bebas-neue', weight: 400, lineH: 0.92, scale: 1.25 },
  anton: { font: 'anton', weight: 400, lineH: 1.0, scale: 1.08 },
  teko: { font: 'teko', weight: 700, lineH: 0.9, scale: 1.3 },
  archivo: { font: 'archivo-black', weight: 400, lineH: 1.0, ls: -0.01 },
  kanit: { font: 'kanit', weight: 900, lineH: 1.0, ls: -0.01 },
  shrikhand: { font: 'shrikhand', weight: 400, lineH: 1.1 },
  righteous: { font: 'righteous', weight: 400, lineH: 1.05 },
  ultra: { font: 'ultra', weight: 400, lineH: 1.08 },
  abril: { font: 'abril-fatface', weight: 400, lineH: 1.05 },
  alfa: { font: 'alfa-slab-one', weight: 400, lineH: 1.05 },
  lobster: { font: 'lobster', weight: 400, lineH: 1.1 },
  bodoni: { font: 'bodoni-moda', weight: 500, lineH: 1.05 },
  prata: { font: 'prata', weight: 400, lineH: 1.12 },
  yeseva: { font: 'yeseva-one', weight: 400, lineH: 1.1 },
  poiret: { font: 'poiret-one', weight: 400, lineH: 1.1, ls: 0.04 },
  cinzel: { font: 'cinzel', weight: 700, lineH: 1.1, ls: 0.06 },
  cormorant: { font: 'cormorant-garamond', weight: 500, lineH: 1.02, scale: 1.12 },
  playfair: { font: 'playfair-display', weight: 700, lineH: 1.06 },
  dmserif: { font: 'dm-serif-display', weight: 400, lineH: 1.05 },
  marker: { font: 'permanent-marker', weight: 400, lineH: 1.1 },
  caveat: { font: 'caveat', weight: 700, lineH: 1.0, scale: 1.25 },
  kalam: { font: 'kalam', weight: 700, lineH: 1.1 },
  allura: { font: 'allura', weight: 400, lineH: 1.0, scale: 1.4 },
  parisienne: { font: 'parisienne', weight: 400, lineH: 1.05, scale: 1.25 },
  pacifico: { font: 'pacifico', weight: 400, lineH: 1.2 },
  sora: { font: 'sora', weight: 800, lineH: 1.02, ls: -0.02 },
  outfit: { font: 'outfit', weight: 700, lineH: 1.02, ls: -0.01 },
  manrope: { font: 'manrope', weight: 800, lineH: 1.04, ls: -0.02 },
  lexend: { font: 'lexend', weight: 700, lineH: 1.05 },
  jost: { font: 'jost', weight: 500, lineH: 1.05 },
  josefin: { font: 'josefin-sans', weight: 700, lineH: 1.05, ls: 0.02 },
  quicksand: { font: 'quicksand', weight: 700, lineH: 1.08 },
  comfortaa: { font: 'comfortaa', weight: 700, lineH: 1.1 },
  space: { font: 'space-grotesk', weight: 700, lineH: 1.02, ls: -0.02 },
  mono: { font: 'jetbrains-mono', weight: 700, lineH: 1.1 },
  spacemono: { font: 'space-mono', weight: 700, lineH: 1.15 },
  inter: { font: 'inter', weight: 900, lineH: 1.0, ls: -0.03 },
  barlowc: { font: 'barlow-condensed', weight: 900, lineH: 0.95, scale: 1.12 },
  exo: { font: 'exo-2', weight: 900, lineH: 1.0 },
  amatic: { font: 'amatic-sc', weight: 700, lineH: 1.0, scale: 1.45 },
};
/** Headline face override from `labels.face` (falls back to the pair's head face). */
export const hf = (k: Copy): Face | undefined => (k.labels?.face ? FACES[k.labels.face] : undefined);
/** Label face override from `labels.lface`. */
export const lf = (k: Copy): Face | undefined => (k.labels?.lface ? FACES[k.labels.lface] : undefined);

/* ---------------- text stacks ---------------- */
export interface Ln { s?: string; size: number; role?: Role; color: string; lines?: number; name: string; weight?: number; lineH?: number; face?: Face; ls?: number; upper?: boolean; italic?: boolean; fixed?: boolean }
/** Fitted vertical text stack (headline sizes shrink together; `fixed` lines keep their size). */
export function stack(c: Ctx, x: number, w: number, y0: number, y1: number, ls: (Ln | null | false | undefined)[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number | number[]; extra?: (k: number) => (Obj | Obj[] | null | undefined)[] } = {}) {
  return c.fitStack((k) => {
    const out: (Obj | Obj[] | null | undefined)[] = [];
    for (const l of ls) {
      if (!l || !l.s) continue;
      const kk = l.fixed || l.role === 'label' ? 1 : k;
      out.push(c.text(l.s, {
        x, y: 0, w, size: l.size * kk, role: l.role ?? 'body', name: l.name, color: l.color, align: o.align ?? 'left',
        ...(l.lines ? { maxLines: l.lines } : {}), ...(l.weight ? { weight: l.weight } : {}), ...(l.lineH ? { lineH: l.lineH } : {}),
        ...(l.face ? { face: l.face } : {}), ...(l.ls !== undefined ? { ls: l.ls } : {}), ...(l.upper !== undefined ? { upper: l.upper } : {}), ...(l.italic ? { italic: true } : {}),
      }));
    }
    if (o.extra) out.push(...o.extra(k));
    return out;
  }, { y0, y1, gap: (k) => (Array.isArray(o.gap) ? o.gap.map((g) => g * k) : (o.gap ?? 2 * c.u) * k), anchor: o.anchor ?? 'top' });
}

/** Standard headline group: kicker, headline (face override), sub, optional CTA pill. */
export function heads(c: Ctx, k: Copy, b: Box, o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; head?: number; sub?: number; ink?: string; muted?: string; accent?: string; headLines?: number; subLines?: number; kicker?: 'text' | 'pill' | 'none'; kickerBg?: string; kickerFg?: string; cta?: { bg: string; fg: string } | false; gap?: number; body?: boolean } = {}) {
  const u = c.u, pal = c.pal, ts = fx(c).ts;
  const al = o.align ?? 'left';
  const anchorX = al === 'center' ? b.x + b.w / 2 : al === 'right' ? b.x + b.w : b.x;
  const hs = (o.head ?? 8 * u) * ts, ss = (o.sub ?? 3.3 * u) * ts;
  const face = hf(k);
  return c.fitStack((s) => {
    const out: (Obj | Obj[] | null)[] = [];
    if (k.kicker && o.kicker !== 'none') {
      const ks = Math.max(2.6 * u, hs * 0.26);
      if (o.kicker === 'pill') out.push(pill(c, k.kicker, { x: anchorX, y: 0, size: ks, bg: o.kickerBg ?? o.accent ?? pal.accent, color: o.kickerFg ?? pal.onAccent, anchor: al, name: 'Kicker', maxW: b.w }));
      else out.push(c.text(k.kicker, { x: b.x, y: 0, w: b.w, size: ks, role: 'label', name: 'Kicker', color: o.kickerFg ?? o.accent ?? pal.accent, align: al, maxLines: 2, ...(lf(k) ? { face: lf(k) } : {}) }));
    }
    if (k.head) out.push(c.text(k.head, { x: b.x, y: 0, w: b.w, size: hs * s, role: 'head', name: 'Headline', color: o.ink ?? pal.ink, align: al, maxLines: o.headLines ?? 4, ...(face ? { face } : {}) }));
    if (k.sub) out.push(c.text(k.sub, { x: b.x, y: 0, w: b.w, size: Math.max(ss * s, c.minFont), name: 'Subheading', color: o.muted ?? pal.muted, align: al, maxLines: o.subLines ?? 4 }));
    if (o.body && k.body) out.push(c.text(k.body, { x: b.x, y: 0, w: b.w, size: Math.max(ss * 0.86 * s, c.minFont), name: 'Body', color: o.muted ?? pal.muted, align: al, maxLines: 6 }));
    if (k.cta && o.cta !== false) out.push(pill(c, k.cta, { x: anchorX, y: 0, size: Math.max(2.8 * u * ts, c.minFont), bg: o.cta ? o.cta.bg : pal.accent, color: o.cta ? o.cta.fg : pal.onAccent, anchor: al, name: 'Call to action', maxW: b.w }));
    return out;
  }, { y0: b.y, y1: b.y + b.h, gap: () => (o.gap ?? 2.2) * u, anchor: o.anchor ?? 'top' });
}

/** Brand mark + name (left) and handle / web (right) on one line. */
export function foot(c: Ctx, k: Copy, y: number, o: { col?: string; mark?: string; x0?: number; x1?: number; size?: number; noRight?: boolean; center?: boolean; icon?: string } = {}): Obj[] {
  const u = c.u, F = fx(c), x0 = o.x0 ?? F.M, x1 = o.x1 ?? c.W - F.M, s = o.size ?? 2.5 * u;
  const col = o.col ?? c.pal.muted, out: Obj[] = [];
  const right = o.noRight ? undefined : k.handle ?? k.web;
  if (o.center) {
    const txt = [k.brand, right].filter(Boolean).join('  ·  ');
    if (txt) out.push(c.text(txt, { x: x0, y, w: x1 - x0, size: s, role: 'label', name: 'Footer', color: col, align: 'center', maxLines: 1 }));
    return out;
  }
  if (k.brand) {
    const ms = s * 1.25;
    const t = c.text(k.brand, { x: x0 + ms + s * 0.6, y, w: (x1 - x0) * (right ? 0.57 : 1) - ms - s * 0.6 - 1 * u, size: s, role: 'label', name: 'Brand', color: col, maxLines: 1 });
    if (o.icon) out.push(c.icon(o.icon, x0, y + t.h / 2 - ms / 2, ms, o.mark ?? c.pal.accent, 'Brand mark'));
    else out.push(c.path(x0, y + t.h / 2 - ms / 2, ms, ms, pp(rrect(0, 0, ms, ms, ms * 0.3)), o.mark ?? c.pal.accent, 'Brand mark'));
    out.push(t);
  }
  if (right) out.push(c.text(right, { x: x0 + (x1 - x0) * 0.58, y, w: (x1 - x0) * 0.42, size: s, name: 'Handle', color: col, align: 'right', maxLines: 1 }));
  return out;
}

/** Icon + text detail rows from copy (date, time, place, phone, web). */
export function details(k: Copy, max = 3, withWeb = false): { icon: string; text: string }[] {
  return ([
    k.date && { icon: 'lucide:calendar', text: k.date },
    k.time && { icon: 'lucide:clock', text: k.time },
    k.place && { icon: 'lucide:map-pin', text: k.place },
    k.phone && { icon: 'lucide:phone', text: k.phone },
    withWeb && k.web && { icon: 'lucide:globe', text: k.web },
  ].filter(Boolean) as { icon: string; text: string }[]).slice(0, max);
}
/** Vertical list of icon + text rows inside a box; returns bottom y. */
export function iconRows(c: Ctx, list: { icon: string; text: string }[], x: number, y: number, w: number, size: number, col: string, icol: string, gap = 1.2): number {
  let yy = y;
  for (const r of list) {
    const t = c.text(r.text, { x: x + size * 1.7, y: yy, w: w - size * 1.7, size, name: 'Detail', color: col, maxLines: 2 });
    c.icon(r.icon, x, yy + Math.min(t.h, size * 1.3) / 2 - size * 0.55, size * 1.1, icol, 'Detail icon');
    yy += t.h + gap * c.u;
  }
  return yy;
}

/* ---------------- shared art (paths in a w x h box) ---------------- */
export const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
export const poly = (pts: Pt[]) => pp(pts);
export const rect = (x: number, y: number, w: number, h: number) => pp([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
export const rnd = (x: number, y: number, w: number, h: number, r: number) => pp(rrect(x, y, w, h, r));
/** Medical plus. */
export const plusD = (w: number, h: number, t = 0.34, r = 0.08) => {
  const s = Math.min(w, h), a = s * t, cx = w / 2, cy = h / 2;
  return rnd(cx - a / 2, cy - s / 2, a, s, s * r) + rnd(cx - s / 2, cy - a / 2, s, a, s * r);
};
/** Capsule in a horizontal box: [left half, right half]. */
export function capsule(w: number, h: number): [string, string] {
  const r = h / 2, n = 12;
  const L: Pt[] = [[w / 2, 0], [w / 2, h]];
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + (i / n) * Math.PI; L.push([r + Math.cos(a) * r, r + Math.sin(a) * r]); }
  const R: Pt[] = [[w / 2, h], [w / 2, 0]];
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI; R.push([w - r + Math.cos(a) * r, r + Math.sin(a) * r]); }
  return [pp(L), pp(R)];
}
/** Heartbeat (ECG) polyline points across w, baseline at h/2. */
export function ecgPts(w: number, h: number, beats = 2): Pt[] {
  const pts: Pt[] = [[0, h / 2]];
  const seg = w / beats;
  for (let b = 0; b < beats; b++) {
    const x = b * seg;
    pts.push([x + seg * 0.3, h / 2], [x + seg * 0.36, h * 0.38], [x + seg * 0.42, h / 2], [x + seg * 0.47, h / 2], [x + seg * 0.52, h * 0.02], [x + seg * 0.58, h * 0.98], [x + seg * 0.63, h / 2], [x + seg * 0.72, h / 2], [x + seg * 0.78, h * 0.32], [x + seg * 0.86, h / 2]);
  }
  pts.push([w, h / 2]);
  return pts;
}
/** Graduation cap: [board, crown, tassel]. */
export function gradCap(w: number, h: number): [string, string, string] {
  const board = pp([[w / 2, 0], [w, h * 0.28], [w / 2, h * 0.56], [0, h * 0.28]]);
  const crown = pp([[w * 0.22, h * 0.4], [w / 2, h * 0.56], [w * 0.78, h * 0.4], [w * 0.78, h * 0.78], [w / 2, h * 0.9], [w * 0.22, h * 0.78]]);
  const tassel = thick([[w / 2, h * 0.28], [w * 0.88, h * 0.4], [w * 0.88, h * 0.78]], w * 0.03) + pp([[w * 0.84, h * 0.76], [w * 0.92, h * 0.76], [w * 0.95, h], [w * 0.81, h]]);
  return [board, crown, tassel];
}
/** Pencil (horizontal, tip right): [body, wood, lead, eraser]. */
export function pencil(w: number, h: number): [string, string, string, string] {
  const tip = h * 1.6;
  return [rect(h * 0.7, 0, w - tip - h * 0.7, h), pp([[w - tip, 0], [w - tip * 0.32, h * 0.33], [w - tip * 0.32, h * 0.67], [w - tip, h]]), pp([[w - tip * 0.32, h * 0.33], [w, h / 2], [w - tip * 0.32, h * 0.67]]), rnd(0, 0, h * 0.8, h, h * 0.25)];
}
/** Rainbow bands (outer first), flat bottom at h. */
export function rainbow(w: number, h: number, n: number, gap = 0): string[] {
  const R = Math.min(w / 2, h), t = (R * 0.55) / n;
  return Array.from({ length: n }, (_, i) => {
    const ro = R - i * (t + gap), ri = ro - t;
    const o = ellPts(w / 2, h, ro, ro, 0, 40, Math.PI, Math.PI * 2), inn = ellPts(w / 2, h, ri, ri, 0, 40, Math.PI, Math.PI * 2).reverse();
    return pp([...o, ...inn]);
  });
}
/** Fluffy cloud (flat bottom). */
export function cloudD(w: number, h: number): string {
  return disc(w * 0.28, h * 0.62, h * 0.36) + disc(w * 0.5, h * 0.42, h * 0.42) + disc(w * 0.72, h * 0.6, h * 0.34) + rnd(w * 0.1, h * 0.55, w * 0.8, h * 0.45, h * 0.22);
}
/** Vinyl record: [disc, grooves, label, hole-ring]. */
export function vinyl(s: number): [string, string, string] {
  const R = s / 2;
  let grooves = '';
  for (let i = 0; i < 5; i++) { const r = R * (0.92 - i * 0.09); grooves += pp(ellPts(R, R, r, r, 0, 60)) + hole(ellPts(R, R, r - s * 0.004, r - s * 0.004, 0, 60)); }
  return [disc(R, R, R, 64) + hole(ellPts(R, R, R * 0.04, R * 0.04, 0, 16)), grooves, disc(R, R, R * 0.32, 40) + hole(ellPts(R, R, R * 0.04, R * 0.04, 0, 16))];
}
/** Equaliser bars, heights from a seeded rng (flat bottom). */
export function eq(w: number, h: number, n: number, r: () => number, rad = 0.3): string {
  const bw = w / (n * 1.6 - 0.6);
  let d = '';
  for (let i = 0; i < n; i++) { const v = 0.18 + 0.82 * Math.abs(Math.sin(i * 0.7 + r() * 2)); const bh = h * v; d += rnd(i * bw * 1.6, h - bh, bw, bh, bw * rad); }
  return d;
}
/** Sound wave (mirrored bars around h/2). */
export function wave(w: number, h: number, n: number, r: () => number): string {
  const bw = w / (n * 1.8 - 0.8);
  let d = '';
  for (let i = 0; i < n; i++) { const env = Math.sin((i / (n - 1)) * Math.PI) * 0.8 + 0.2; const v = env * (0.35 + 0.65 * r()); const bh = Math.max(bw, h * v); d += rnd(i * bw * 1.8, (h - bh) / 2, bw, bh, bw / 2); }
  return d;
}
/** Generic game controller: [body, dpad, buttons]. Original simple geometry (no brand shape). */
export function gamepad(w: number, h: number): [string, string, string] {
  const body = rnd(w * 0.1, h * 0.08, w * 0.8, h * 0.56, h * 0.28) + disc(w * 0.24, h * 0.6, h * 0.34) + disc(w * 0.76, h * 0.6, h * 0.34);
  const cx = w * 0.27, cy = h * 0.38, a = h * 0.09, l = h * 0.27;
  const dpad = rnd(cx - a, cy - l, 2 * a, 2 * l, a * 0.3) + rnd(cx - l, cy - a, 2 * l, 2 * a, a * 0.3);
  const bx = w * 0.73, by = h * 0.38, br = h * 0.06, o = h * 0.13;
  const btn = disc(bx, by - o, br) + disc(bx + o, by, br) + disc(bx, by + o, br) + disc(bx - o, by, br) + rnd(w * 0.44, h * 0.3, w * 0.12, h * 0.07, h * 0.035);
  return [body, dpad, btn];
}
/** Bitmap (rows of '#'/'.') as square cells. */
export function pixels(map: string[], cell: number): string {
  let d = '';
  map.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') d += rect(x * cell, y * cell, cell + 0.4, cell + 0.4); }));
  return d;
}
export const PIX_HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
export const PIX_STAR = ['...#...', '..###..', '#######', '.#####.', '.##.##.', '#.....#'];
export const PIX_BOLT = ['...##', '..##.', '.####', '..##.', '.##..', '##...'];
/** Shield crest: [shield, inner band]. */
export function crest(w: number, h: number): [string, string] {
  const sh = (x0: number, y0: number, ww: number, hh: number) => { const pts: Pt[] = [[x0, y0 + hh * 0.08], [x0 + ww / 2, y0], [x0 + ww, y0 + hh * 0.08], [x0 + ww, y0 + hh * 0.5]]; for (let i = 1; i < 12; i++) { const t = i / 12; pts.push([x0 + ww - (ww / 2) * t, y0 + hh * 0.5 + hh * 0.5 * Math.sin((t * Math.PI) / 2)]); } pts.push([x0 + ww / 2, y0 + hh]); for (let i = 11; i >= 1; i--) { const t = i / 12; pts.push([x0 + (ww / 2) * t, y0 + hh * 0.5 + hh * 0.5 * Math.sin((t * Math.PI) / 2)]); } pts.push([x0, y0 + hh * 0.5]); return pts; };
  return [pp(sh(0, 0, w, h)), pp(sh(w * 0.1, h * 0.08, w * 0.8, h * 0.84))];
}
/** Football: [ball, patches]. */
export function football(s: number): [string, string] {
  const R = s / 2;
  const pent = (cx: number, cy: number, r: number, rot: number) => pp(Array.from({ length: 5 }, (_, i) => { const a = rot + (i * 2 * Math.PI) / 5; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as Pt; }));
  let d = pent(R, R, R * 0.28, -Math.PI / 2);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI / 5 + (i * 2 * Math.PI) / 5; d += pent(R + Math.cos(a) * R * 0.82, R + Math.sin(a) * R * 0.82, R * 0.2, a); }
  return [disc(R, R, R, 56), d];
}
/** Basketball seams (stroke-free filled ribbons). */
export function basketball(s: number, t: number): [string, string] {
  const R = s / 2;
  const seams = thick([[0, R], [s, R]], t, false) + thick([[R, 0], [R, s]], t, false) + thick(ellPts(-R * 0.35, R, R * 0.95, R * 0.95, 0, 20, -Math.PI * 0.42, Math.PI * 0.42), t, false) + thick(ellPts(s + R * 0.35, R, R * 0.95, R * 0.95, 0, 20, Math.PI * 0.58, Math.PI * 1.42), t, false);
  return [disc(R, R, R, 56), seams];
}
/** Thermometer-style goal meter (vertical): [tube, fill]. level 0..1 */
export function meter(w: number, h: number, level: number): [string, string] {
  const r = w / 2, bulbR = w * 0.62, tubeW = w * 0.56;
  const tube = rnd((w - tubeW) / 2, 0, tubeW, h - bulbR, tubeW / 2) + disc(w / 2, h - bulbR, bulbR);
  const iw = tubeW * 0.56, top = (h - bulbR * 2) * (1 - level);
  const fill = rnd((w - iw) / 2, top + iw * 0.3, iw, h - bulbR - top - iw * 0.3, iw / 2) + disc(w / 2, h - bulbR, bulbR * 0.72);
  void r;
  return [tube, fill];
}
/** Mosque silhouette: dome, drum, two minarets (flat bottom). */
export function mosque(w: number, h: number): string {
  const cx = w / 2, dr = w * 0.2, base = h * 0.62;
  let d = rect(w * 0.16, base, w * 0.68, h - base);
  d += pp([...ellPts(cx, base, dr, dr * 1.15, 0, 30, Math.PI, Math.PI * 2), [cx + dr, base + 1], [cx - dr, base + 1]]);
  d += pp([[cx - dr * 0.08, base - dr * 1.15 + 1], [cx, base - dr * 1.45], [cx + dr * 0.08, base - dr * 1.15 + 1]]);
  for (const mx of [w * 0.08, w * 0.92]) {
    const mw = w * 0.055;
    d += rect(mx - mw / 2, h * 0.22, mw, h * 0.78) + rect(mx - mw * 0.8, h * 0.4, mw * 1.6, h * 0.03) + pp([[mx - mw * 0.6, h * 0.22], [mx, h * 0.08], [mx + mw * 0.6, h * 0.22]]);
  }
  return d;
}
/** Church silhouette: nave, tower with spire and a small cross (flat bottom). */
export function church(w: number, h: number): string {
  const tx = w * 0.5, tw = w * 0.2;
  let d = pp([[w * 0.08, h], [w * 0.08, h * 0.62], [w * 0.3, h * 0.46], [w * 0.92, h * 0.46], [w * 0.92, h]]);
  d += rect(tx - tw / 2, h * 0.3, tw, h * 0.7) + pp([[tx - tw * 0.6, h * 0.31], [tx, h * 0.1], [tx + tw * 0.6, h * 0.31]]);
  d += rect(tx - w * 0.008, 0, w * 0.016, h * 0.11) + rect(tx - w * 0.03, h * 0.03, w * 0.06, h * 0.014);
  d += hole([[tx - tw * 0.18, h], [tx - tw * 0.18, h * 0.82], [tx, h * 0.76], [tx + tw * 0.18, h * 0.82], [tx + tw * 0.18, h]]);
  return d;
}
/** Hindu temple silhouette: stepped shikhara tower with finial + flag pole (flat bottom). */
export function temple(w: number, h: number): string {
  const cx = w / 2;
  let d = rect(w * 0.1, h * 0.78, w * 0.8, h * 0.22) + rect(w * 0.18, h * 0.66, w * 0.64, h * 0.13);
  const pts: Pt[] = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([cx - w * 0.26 * Math.sin((1 - t) * Math.PI / 2) ** 0.6, h * 0.67 - t * h * 0.5]); }
  for (let i = 14; i >= 0; i--) { const t = i / 14; pts.push([cx + w * 0.26 * Math.sin((1 - t) * Math.PI / 2) ** 0.6, h * 0.67 - t * h * 0.5]); }
  d += pp(pts);
  d += disc(cx, h * 0.15, w * 0.045) + rect(cx - w * 0.008, h * 0.0, w * 0.016, h * 0.13) + pp([[cx + w * 0.008, h * 0.0], [cx + w * 0.1, h * 0.035], [cx + w * 0.008, h * 0.07]]);
  return d;
}
/** Simple leaf with a midrib hole: points up. */
export function leaf(w: number, h: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([w / 2 + Math.sin(t * Math.PI) * w * 0.5, h - t * h]); }
  for (let i = 20; i >= 0; i--) { const t = i / 20; pts.push([w / 2 - Math.sin(t * Math.PI) * w * 0.5, h - t * h]); }
  const rib: Pt[] = [[w / 2 - w * 0.025, h * 0.95], [w / 2 + w * 0.025, h * 0.95], [w / 2 + w * 0.01, h * 0.15], [w / 2 - w * 0.01, h * 0.15]];
  return pp(pts) + hole(rib);
}
/** Round tree: [canopy, trunk]. */
export function tree(w: number, h: number): [string, string] {
  const can = disc(w / 2, h * 0.36, w * 0.36) + disc(w * 0.3, h * 0.48, w * 0.24) + disc(w * 0.7, h * 0.48, w * 0.24) + disc(w / 2, h * 0.2, w * 0.24);
  const tr = pp([[w * 0.45, h], [w * 0.47, h * 0.55], [w * 0.53, h * 0.55], [w * 0.55, h]]);
  return [can, tr];
}
/** Globe: [ocean disc, land blobs] (land inside the disc). */
export function globe(s: number): [string, string] {
  const R = s / 2;
  const blob = (cx: number, cy: number, rx: number, ry: number, rot: number) => pp(ellPts(cx, cy, rx, ry, rot, 18).map(([x, y], i) => { const k = 1 + 0.12 * Math.sin(i * 2.3); return [R + (x - R) * k, R + (y - R) * k] as Pt; }));
  return [disc(R, R, R, 64), blob(R * 0.62, R * 0.6, R * 0.32, R * 0.2, 0.5) + blob(R * 0.82, R * 1.22, R * 0.2, R * 0.36, 0.2) + blob(R * 1.36, R * 0.74, R * 0.34, R * 0.24, -0.3) + blob(R * 1.4, R * 1.36, R * 0.18, R * 0.12, 0.4)];
}
/** Retro sunset: half sun sliced by horizontal gaps (flat bottom at h). */
export function sunsetSun(w: number, h: number, slices = 5): string {
  const R = Math.min(w / 2, h), cx = w / 2;
  let d = '';
  const band = h / (slices * 2.2);
  let y = h;
  for (let i = 0; i < slices; i++) {
    const hgt = i === slices - 1 ? y - (h - R) : band * (1 + i * 0.35);
    const yt = Math.max(h - R, y - hgt);
    const half = (yy: number) => Math.sqrt(Math.max(0, R * R - (h - yy) ** 2));
    const pts: Pt[] = [];
    const n = 10;
    for (let j = 0; j <= n; j++) { const yy = y - ((y - yt) * j) / n; pts.push([cx + half(yy), yy]); }
    for (let j = n; j >= 0; j--) { const yy = y - ((y - yt) * j) / n; pts.push([cx - half(yy), yy]); }
    d += pp(pts);
    y = yt - band * (0.55 - i * 0.08);
    if (y <= h - R) break;
  }
  return d;
}
/** Rays from a point at the bottom centre (sunburst) as alternating wedges. */
export function rays(w: number, h: number, n: number, cx = w / 2, cy = h): string {
  const L = Math.hypot(w, h) * 1.2;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 0.5) / n) * Math.PI;
    d += pp([[cx, cy], [cx + Math.cos(a0) * L, cy + Math.sin(a0) * L], [cx + Math.cos(a1) * L, cy + Math.sin(a1) * L]]);
  }
  return d;
}
/** Art-deco fan: concentric arcs + spokes (flat bottom). */
export function decoFan(w: number, h: number, n = 9, t = 0.012): string {
  const R = Math.min(w / 2, h), cx = w / 2, T = R * t * 2;
  let d = '';
  for (const k of [1, 0.78, 0.56]) { const o = ellPts(cx, h, R * k, R * k, 0, 48, Math.PI, Math.PI * 2), i = ellPts(cx, h, R * k - T, R * k - T, 0, 48, Math.PI, Math.PI * 2).reverse(); d += pp([...o, ...i]); }
  for (let i = 0; i <= n; i++) { const a = Math.PI + (i / n) * Math.PI; d += thick([[cx + Math.cos(a) * R * 0.3, h + Math.sin(a) * R * 0.3], [cx + Math.cos(a) * R, h + Math.sin(a) * R]], T, false); }
  return d;
}
/** Smooth winding route (thick polyline through seeded points), start & end dots returned separately. */
export function route(w: number, h: number, r: () => number, t: number): { line: string; a: Pt; b: Pt } {
  const n = 5, pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push([w * (0.08 + (0.84 * i) / n), h * (0.2 + 0.6 * ((i % 2 ? 0.75 : 0.25) + (r() - 0.5) * 0.3))]);
  const sm: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 8; j++) { const t2 = j / 8, p0 = pts[Math.max(0, i - 1)]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[Math.min(pts.length - 1, i + 2)]!; const q = (a: number, b: number, c2: number, d2: number) => 0.5 * (2 * b + (-a + c2) * t2 + (2 * a - 5 * b + 4 * c2 - d2) * t2 * t2 + (-a + 3 * b - 3 * c2 + d2) * t2 ** 3); sm.push([q(p0[0], p1[0], p2[0], p3[0]), q(p0[1], p1[1], p2[1], p3[1])]); }
  sm.push(pts[pts.length - 1]!);
  return { line: thick(sm, t), a: pts[0]!, b: pts[pts.length - 1]! };
}
/** Cycle arrows around a circle (n arcs with heads). */
export function cycle(s: number, n: number, t: number): string {
  const R = s / 2 - t * 1.6, c0 = s / 2;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2 + 0.22, a1 = -Math.PI / 2 + ((i + 1) / n) * Math.PI * 2 - 0.3;
    d += thick(ellPts(c0, c0, R, R, 0, 18, a0, a1), t, false);
    const tip: Pt = [c0 + Math.cos(a1 + 0.14) * R, c0 + Math.sin(a1 + 0.14) * R];
    const tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1);
    d += pp([[tip[0] + tx * t * 0.6, tip[1] + ty * t * 0.6], [tip[0] - tx * t * 1.2 + nx * t * 1.3, tip[1] - ty * t * 1.2 + ny * t * 1.3], [tip[0] - tx * t * 1.2 - nx * t * 1.3, tip[1] - ty * t * 1.2 - ny * t * 1.3]]);
  }
  return d;
}
/** Hand-drawn style underline swoosh. */
export const swoosh = (w: number, h: number) => thick(ellPts(w / 2, h * 3.2, w * 0.55, h * 2.8, 0, 20, Math.PI * 1.32, Math.PI * 1.68), h * 0.45);
/** Corner triangles confetti / scattered shapes (circles, triangles, squiggles) in a box. */
export function scatter(w: number, h: number, r: () => number, n: number, s: number, avoid?: Box): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, sz = s * (0.6 + r() * 0.8), k = i % 3;
    if (avoid && x > avoid.x - sz && x < avoid.x + avoid.w + sz && y > avoid.y - sz && y < avoid.y + avoid.h + sz) continue;
    if (x - sz < 0 || y - sz < 0 || x + sz > w || y + sz > h) continue;
    if (k === 0) d += disc(x, y, sz / 2, 14);
    else if (k === 1) { const a = r() * Math.PI; d += pp([0, 1, 2].map((j) => [x + Math.cos(a + (j * 2 * Math.PI) / 3) * sz * 0.6, y + Math.sin(a + (j * 2 * Math.PI) / 3) * sz * 0.6] as Pt)); }
    else { const a = r() * Math.PI; d += thick([[x - Math.cos(a) * sz * 0.6, y - Math.sin(a) * sz * 0.6], [x + Math.cos(a) * sz * 0.6, y + Math.sin(a) * sz * 0.6]], sz * 0.28); }
  }
  return d;
}
/** Lined paper rules (horizontal) as thin rects. */
export function ruled(w: number, h: number, gap: number, t: number): string {
  let d = '';
  for (let y = gap; y < h; y += gap) d += rect(0, y, w, t);
  return d;
}
/** Grid lines. */
export function grid(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let x = cell; x < w; x += cell) d += rect(x, 0, t, h);
  for (let y = cell; y < h; y += cell) d += rect(0, y, w, t);
  return d;
}
/** Wavy horizontal band (top edge wavy), filled to the bottom. */
export function waveTop(w: number, h: number, amp: number, waves = 2, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 48; i++) { const t = i / 48; pts.push([t * w, amp + Math.sin(t * waves * Math.PI * 2 + phase) * amp]); }
  pts.push([w, h], [0, h]);
  return pp(pts);
}
/** Diagonal stripes in a box (parallelograms clipped roughly at the box edges). */
export function stripesD(w: number, h: number, step: number, t: number): string {
  let d = '';
  for (let x = -h; x < w; x += step) {
    const x0 = Math.max(x, 0), x1 = Math.min(x + t, w);
    if (x1 <= 0 && x + h + t <= 0) continue;
    const pts: Pt[] = [[x, h], [x + t, h], [x + t + h, 0], [x + h, 0]].map(([px, py]) => [Math.min(Math.max(px!, 0), w), py!] as Pt);
    void x0; void x1;
    if (pts.every((p) => p[0] === pts[0]![0])) continue;
    d += pp(pts);
  }
  return d;
}
/** Laurel half (left side, bottom->top arc of leaves). */
export function laurel(w: number, h: number, n = 8): string {
  let d = thick(ellPts(w * 1.05, h * 0.55, w * 0.9, h * 0.5, 0, 20, Math.PI * 0.62, Math.PI * 1.32), w * 0.04, false);
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 0.66 + (i / (n - 1)) * Math.PI * 0.62;
    const x = w * 1.05 + Math.cos(a) * w * 0.9, y = h * 0.55 + Math.sin(a) * h * 0.5;
    const L = Math.min(w, h) * 0.22, ang = a + Math.PI / 2 + 0.5;
    d += pp(ellPts(x + Math.cos(ang) * L * 0.5, y + Math.sin(ang) * L * 0.5, L * 0.55, L * 0.22, ang, 16));
  }
  return d;
}
/** Mirror path data horizontally inside width w (for symmetric art). Works on absolute M/L/Z paths only. */
export function mirrorX(d: string, w: number): string {
  const segs = d.split('Z').filter((s) => s.trim());
  return segs.map((s) => { const nums = s.replace(/[ML]/g, ' ').trim().split(/\s+/).map(Number); const pts: Pt[] = []; for (let i = 0; i < nums.length; i += 2) pts.push([w - nums[i]!, nums[i + 1]!]); return pp(pts); }).join('');
}

/** Row(s) of pills centred on x (or starting at x when align = 'left'), wrapping inside maxW. Returns all objects (y from 0). */
export function chipRow(c: Ctx, items: string[], x: number, size: number, bg: string, fg: string, maxW: number, align: 'left' | 'center' = 'center'): Obj[] {
  const g = size * 0.6;
  const rowsOut: Obj[][] = [[]];
  let rowW = 0, y = 0;
  for (const s of items) {
    const [b, t] = pill(c, s, { x: 0, y, size, bg, color: fg, name: 'Chip', maxW });
    if (rowW && rowW + g + b.w > maxW) { rowsOut.push([]); rowW = 0; y += b.h + g; b.y = y; t.y = y + size * 0.5; }
    const dx = rowW ? rowW + g : 0;
    b.x += dx; t.x += dx;
    rowW = dx + b.w;
    rowsOut[rowsOut.length - 1]!.push(b, t);
  }
  const out: Obj[] = [];
  for (const r of rowsOut) {
    const w = Math.max(...r.map((o) => o.x + o.w)) - Math.min(...r.map((o) => o.x));
    const sx = align === 'center' ? x - w / 2 : x;
    for (const o of r) o.x = Math.round((o.x + sx) * 100) / 100;
    out.push(...r);
  }
  return out;
}
