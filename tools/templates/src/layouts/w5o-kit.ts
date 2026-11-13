/**
 * W5-O helpers for the social posts / stories of thin topics (w5o-*.ts). NOT a layout module (never spread into LAYOUTS).
 * Re-uses the W5-A / W5-C kits read-only (E / an / loop / chip / frame / heads ...) and adds: a geometry helper that adapts
 * one composition to 1:1, 4:5 and 9:16 (story safe zones), `fin()` which either keeps the motion (animated templates,
 * 50 % rule via `done()`, >= 50 % of top-level objects moving) or strips it (static templates), readable-ink helpers and
 * a few original drawings shared by several layouts. All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { E, an, timing, done, T, F, chip, loop, mix, withAlpha, contrast, poly, rr, circ, circH, type Pt } from './w5c-kit.ts';

export * from './w5c-kit.ts';

/* ---------------- geometry ---------------- */
export interface O {
  W: number; H: number; u: number; M: number; w: number; cx: number;
  /** 4:5 or taller */ tall: boolean;
  /** 9:16 story */ story: boolean;
  /** content top / bottom (story: below / above platform UI) */ top: number; bot: number;
}
export function geo(c: Ctx, m = 7): O {
  const u = c.u, M = m * u, story = c.H > c.W * 1.5, tall = c.H > c.W * 1.1;
  return { W: c.W, H: c.H, u, M, w: c.W - 2 * M, cx: c.W / 2, tall, story, top: story ? Math.max(M, c.H * 0.085) : M, bot: story ? c.H * 0.87 : c.H - M };
}
/** Pick a value by format: square, portrait 4:5, story 9:16. */
export const by = (g: O, sq: number, pt: number, st: number) => (g.story ? st : g.tall ? pt : sq);

/* ---------------- motion on / off ---------------- */
export const isAnim = (k: Copy) => k.labels?.anim === '1';
/**
 * Finish a layout. Animated (labels.anim = '1'): page duration, 50 % rule (`done`), and at least half of the top-level
 * objects animated (small unanimated decorations get a quick fade at the start). Static: every anim and the page
 * duration are removed so the post is a plain still design.
 */
export function fin(c: Ctx, k: Copy, ms = 7000) {
  if (!isAnim(k)) {
    for (const p of c.pages) {
      delete p.durationMs;
      delete p.transition;
      for (const o of p.objects) delete o.anim;
    }
    return;
  }
  timing(c, ms);
  for (const p of c.pages) {
    const objs = p.objects;
    const need = Math.ceil(objs.length * 0.55);
    let have = objs.filter((o) => o.anim).length;
    if (have < need) {
      const area = (o: Obj) => o.w * o.h;
      const rest = objs.filter((o) => !o.anim && area(o) < c.W * c.H * 0.6).sort((a, b) => area(a) - area(b));
      for (const o of rest) { if (have >= need) break; o.anim = { enter: E('fade', 0, 500) }; have++; }
    }
  }
  done(c);
}

/* ---------------- colour ---------------- */
/** Preferred colour if readable (>= min) on bg, else white / near-black. */
export function rd(bg: string, pref: string, min = 4.5): string {
  if (contrast(pref, bg) >= min) return pref;
  return contrast('#ffffff', bg) >= contrast('#16130f', bg) ? '#ffffff' : '#16130f';
}
/** Readable on every colour of a gradient: pref if it passes on all, else white or near-black (best worst case). */
export function rdAll(bgs: string[], pref: string, min = 4.5): string {
  if (bgs.every((b) => contrast(pref, b) >= min)) return pref;
  const worst = (x: string) => Math.min(...bgs.map((b) => contrast(x, b)));
  return worst('#ffffff') >= worst('#16130f') ? '#ffffff' : '#16130f';
}
/** Move every object added since `mark` (page object count) down by dy. */
export function shiftSince(c: Ctx, mark: number, dy: number, skip: Set<Obj> = new Set()) {
  const mv = (o: Obj) => {
    o.y = Math.round((o.y + dy) * 100) / 100;
    if (o.type === 'group') for (const ch of o.children) mv(ch);
  };
  for (const o of c.page.objects.slice(mark)) if (!skip.has(o)) mv(o);
}
/** Bottom edge of objects added since mark. */
export function bottomSince(c: Ctx, mark: number, skip: Set<Obj> = new Set()): number {
  let b = 0;
  for (const o of c.page.objects.slice(mark)) if (!skip.has(o)) b = Math.max(b, o.y + o.h);
  return b;
}
/** Darken / lighten a colour until it reaches min contrast on bg. */
export function push(col: string, bg: string, min = 4.5): string {
  let x = col;
  const dark = contrast('#000000', bg) > contrast('#ffffff', bg);
  for (let i = 0; i < 14 && contrast(x, bg) < min; i++) x = mix(x, dark ? '#000000' : '#ffffff', 0.14);
  return x;
}

/* ---------------- text ---------------- */
/** Small text line (label / detail). */
export function tx(c: Ctx, s: string | undefined, o: { x: number; y: number; w: number; size?: number; color?: string; name: string; align?: 'left' | 'center' | 'right'; face?: Face; role?: 'head' | 'body' | 'label' | 'script' | 'num'; maxLines?: number; maxH?: number; extra?: Partial<TextObj> }): TextObj | null {
  if (!s) return null;
  return T(c, s, { x: o.x, y: o.y, w: o.w, size: o.size ?? 3 * c.u, name: o.name, color: o.color ?? c.pal.ink, align: o.align ?? 'left', role: o.role ?? 'body', maxLines: o.maxLines ?? 3, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.face ? { face: o.face } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
/** Pill label with readable text; returns [shape, text]. */
export function pill(c: Ctx, s: string | undefined, x: number, y: number, bg: string, o: { anchor?: 'left' | 'center' | 'right'; size?: number; color?: string; face?: Face; name?: string; stroke?: string; radius?: number } = {}): [ShapeObj, TextObj] | null {
  if (!s) return null;
  return chip(c, s, { x, y, size: o.size ?? 2.5 * c.u, bg, color: o.color ?? rd(bg, '#ffffff'), anchor: o.anchor ?? 'left', ...(o.face ? { face: o.face } : {}), name: o.name ?? 'Label', ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.radius !== undefined ? { radius: o.radius } : {}) });
}
/** Faces used across the W5-O set. */
export const OF = {
  pixel: () => F('press-start-2p', 400, { lineH: 1.35, scale: 0.8 }),
  audio: () => F('audiowide', 400, { lineH: 1.1 }),
  ops: () => F('black-ops-one', 400, { lineH: 1.05 }),
  type: () => F('special-elite', 400, { lineH: 1.25 }),
  ultra: () => F('ultra', 400, { lineH: 1.1 }),
  bangers: () => F('bangers', 400, { lineH: 1.0, ls: 0.02, scale: 1.1 }),
  lucky: () => F('luckiest-guy', 400, { lineH: 1.05 }),
  chewy: () => F('chewy', 400, { lineH: 1.05 }),
  lobster: () => F('lobster', 400, { lineH: 1.1 }),
  monoton: () => F('monoton', 400, { lineH: 1.15, scale: 0.9 }),
  shrik: () => F('shrikhand', 400, { lineH: 1.1 }),
  prata: () => F('prata', 400, { lineH: 1.12 }),
  bodoni: () => F('bodoni-moda', 700, { lineH: 1.02 }),
  bodoniIt: () => F('bodoni-moda', 400, { italic: true, lineH: 1.06 }),
  garamond: () => F('eb-garamond', 500, { lineH: 1.15 }),
  garIt: () => F('cormorant-garamond', 500, { italic: true, lineH: 1.08, scale: 1.12 }),
  cinzel: () => F('cinzel', 700, { lineH: 1.1, ls: 0.06 }),
  merri: () => F('merriweather', 900, { lineH: 1.08 }),
  baskerville: () => F('libre-baskerville', 700, { lineH: 1.12 }),
  franklin: () => F('libre-franklin', 900, { lineH: 1.0, ls: -0.02 }),
  roboSlab: () => F('roboto-slab', 900, { lineH: 1.02 }),
  archivoB: () => F('archivo-black', 400, { lineH: 1.0, ls: -0.01 }),
  kanit: () => F('kanit', 900, { lineH: 0.98 }),
  exo: () => F('exo-2', 900, { lineH: 1.0 }),
  titil: () => F('titillium-web', 900, { lineH: 1.0 }),
  sora: () => F('sora', 800, { lineH: 1.02, ls: -0.02 }),
  jost: () => F('jost', 700, { lineH: 1.02 }),
  josefin: () => F('josefin-sans', 700, { lineH: 1.05, ls: 0.04 }),
  poiret: () => F('poiret-one', 400, { lineH: 1.1, ls: 0.12 }),
  marker: () => F('permanent-marker', 400, { lineH: 1.08 }),
  patrick: () => F('patrick-hand', 400, { lineH: 1.15 }),
  amatic: () => F('amatic-sc', 700, { lineH: 1.0, scale: 1.3 }),
  courier: () => F('courier-prime', 700, { lineH: 1.2 }),
  mono: () => F('jetbrains-mono', 700, { lineH: 1.2 }),
  monoR: () => F('ibm-plex-mono', 500, { lineH: 1.35 }),
  vibes: () => F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }),
  allura: () => F('allura', 400, { lineH: 1.1, scale: 1.3 }),
  satisfy: () => F('satisfy', 400, { lineH: 1.15, scale: 1.1 }),
  kaushan: () => F('kaushan-script', 400, { lineH: 1.15 }),
  yellowtail: () => F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }),
  cond: () => F('barlow-condensed', 900, { lineH: 0.92, scale: 1.12 }),
  oswald: () => F('oswald', 700, { lineH: 1.0, scale: 1.08 }),
  teko: () => F('teko', 700, { lineH: 0.88, scale: 1.25 }),
  bebas: () => F('bebas-neue', 400, { lineH: 0.92, ls: 0.01, scale: 1.25 }),
  anton: () => F('anton', 400, { lineH: 1.0, scale: 1.05 }),
  staat: () => F('staatliches', 400, { lineH: 0.98, scale: 1.1 }),
  righteous: () => F('righteous', 400, { lineH: 1.05 }),
  fredoka: () => F('fredoka', 700, { lineH: 1.04 }),
  inter: () => F('inter', 900, { lineH: 0.98, ls: -0.03 }),
  interB: () => F('inter', 700, { lineH: 1.2 }),
  dm: () => F('dm-serif-display', 400, { lineH: 1.04 }),
  dmIt: () => F('dm-serif-display', 400, { italic: true, lineH: 1.04 }),
  play: () => F('playfair-display', 700, { lineH: 1.04 }),
  playIt: () => F('playfair-display', 400, { italic: true, lineH: 1.08 }),
  lora: () => F('lora', 500, { lineH: 1.3 }),
  loraIt: () => F('lora', 400, { italic: true, lineH: 1.3 }),
};
/** Face by labels key (OF name) with fallback. */
export function of(c: Ctx, name: string | undefined, fb: keyof typeof OF | 'pair'): Face {
  const n = name ?? fb;
  if (n === 'pair') return c.fp.head;
  const f = (OF as Record<string, () => Face>)[n];
  return f ? f() : c.fp.head;
}

/* ---------------- art (box coordinates) ---------------- */
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
/** Ellipse path (clockwise). */
export const ell = (cx: number, cy: number, rx: number, ry: number) => `M${n1(cx - rx)} ${n1(cy)}A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx + rx)} ${n1(cy)}A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx - rx)} ${n1(cy)}Z`;
/** Flame (teardrop with a soft lean). */
export const flameD = (w: number, h: number) => `M${n1(w * 0.5)} 0C${n1(w * 0.62)} ${n1(h * 0.22)} ${n1(w)} ${n1(h * 0.42)} ${n1(w)} ${n1(h * 0.68)}C${n1(w)} ${n1(h * 0.88)} ${n1(w * 0.78)} ${n1(h)} ${n1(w * 0.5)} ${n1(h)}C${n1(w * 0.22)} ${n1(h)} 0 ${n1(h * 0.88)} 0 ${n1(h * 0.68)}C0 ${n1(h * 0.46)} ${n1(w * 0.3)} ${n1(h * 0.34)} ${n1(w * 0.5)} 0Z`;
/** Leaf (almond) pointing up. */
export const leafD = (w: number, h: number) => `M${n1(w / 2)} 0C${n1(w * 1.05)} ${n1(h * 0.3)} ${n1(w * 0.9)} ${n1(h * 0.8)} ${n1(w / 2)} ${n1(h)}C${n1(w * 0.1)} ${n1(h * 0.8)} ${n1(-w * 0.05)} ${n1(h * 0.3)} ${n1(w / 2)} 0Z`;
/** Olive / laurel sprig along an arc: leaves of size s placed around a circle of radius R (degrees a0..a1), in a D box. */
export function sprigArc(D: number, R: number, a0: number, a1: number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    const cx = D / 2 + Math.sin(a) * R, cy = D / 2 - Math.cos(a) * R;
    for (const side of [-1, 1]) {
      const ang = a + side * 0.55 + Math.PI / 2;
      const lx = cx + Math.cos(ang - Math.PI / 2) * s * 0.42, ly = cy + Math.sin(ang - Math.PI / 2) * s * 0.42;
      d += rotLeaf(lx, ly, s * 0.36, s, ang);
    }
  }
  return d;
}
function rotLeaf(cx: number, cy: number, w: number, h: number, a: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = (i / 16) * Math.PI * 2;
    const x = Math.sin(t) * (w / 2) * Math.pow(Math.abs(Math.sin(t / 2 + Math.PI / 2)), 0.2), y = -Math.cos(t) * (h / 2);
    const lx = Math.sin(t) * (w / 2) * (1 - Math.abs(Math.cos(t)) * 0.4);
    void x;
    pts.push([cx + lx * Math.cos(a) - y * Math.sin(a), cy + lx * Math.sin(a) + y * Math.cos(a)]);
  }
  return poly(pts);
}
/** Ring (donut) path. */
export const ringD = (D: number, t: number) => circ(D / 2, D / 2, D / 2) + circH(D / 2, D / 2, D / 2 - t);
/** Rounded-corner frame (outline band) path. */
export const frameD = (w: number, h: number, t: number, r: number) => rr(0, 0, w, h, r) + rrH(t, t, w - 2 * t, h - 2 * t, Math.max(0, r - t));
/** Counter-clockwise rounded rect (hole). */
export function rrH(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  return `M${n1(x + r)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y + r)}V${n1(y + h - r)}Q${n1(x)} ${n1(y + h)} ${n1(x + r)} ${n1(y + h)}H${n1(x + w - r)}Q${n1(x + w)} ${n1(y + h)} ${n1(x + w)} ${n1(y + h - r)}V${n1(y + r)}Q${n1(x + w)} ${n1(y)} ${n1(x + w - r)} ${n1(y)}Z`;
}
/** Corner brackets (HUD / viewfinder) in a w x h box, arm length a, thickness t. */
export function brackets(w: number, h: number, a: number, t: number): string {
  const L = (x: number, y: number, sx: number, sy: number) => poly([[x, y], [x + sx * a, y], [x + sx * a, y + sy * t], [x + sx * t, y + sy * t], [x + sx * t, y + sy * a], [x, y + sy * a]]);
  // keep every corner clockwise: flip order where the mirror reverses winding
  const fix = (d: string, flip: boolean) => (flip ? rev(d) : d);
  return fix(L(0, 0, 1, 1), false) + fix(L(w, 0, -1, 1), true) + fix(L(0, h, 1, -1), true) + fix(L(w, h, -1, -1), false);
}
function rev(d: string): string {
  const pts = [...d.matchAll(/[ML]([-\d.]+) ([-\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as Pt);
  return poly(pts.reverse());
}
/** Simple person figure (head + shoulders) in a w x h box — no face. */
export const personD = (w: number, h: number) => circ(w / 2, h * 0.24, w * 0.22) + `M0 ${n1(h)}C0 ${n1(h * 0.62)} ${n1(w * 0.2)} ${n1(h * 0.5)} ${n1(w / 2)} ${n1(h * 0.5)}C${n1(w * 0.8)} ${n1(h * 0.5)} ${n1(w)} ${n1(h * 0.62)} ${n1(w)} ${n1(h)}Z`;
/** Dove in flight (our own silhouette), facing right, in a w x h box. */
export function doveD(w: number, h: number): string {
  const P = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x * w)} ${n1(y * h)}`).join('');
  const body = `M${n1(0.08 * w)} ${n1(0.62 * h)}C${n1(0.3 * w)} ${n1(0.52 * h)} ${n1(0.52 * w)} ${n1(0.5 * h)} ${n1(0.7 * w)} ${n1(0.48 * h)}C${n1(0.8 * w)} ${n1(0.4 * h)} ${n1(0.9 * w)} ${n1(0.38 * h)} ${n1(0.97 * w)} ${n1(0.44 * h)}L${n1(w)} ${n1(0.47 * h)}L${n1(0.93 * w)} ${n1(0.5 * h)}C${n1(0.9 * w)} ${n1(0.62 * h)} ${n1(0.74 * w)} ${n1(0.74 * h)} ${n1(0.52 * w)} ${n1(0.74 * h)}C${n1(0.36 * w)} ${n1(0.74 * h)} ${n1(0.22 * w)} ${n1(0.82 * h)} ${n1(0.04 * w)} ${n1(0.86 * h)}L${n1(0.14 * w)} ${n1(0.7 * h)}Z`;
  const wing = `M${n1(0.36 * w)} ${n1(0.56 * h)}C${n1(0.34 * w)} ${n1(0.3 * h)} ${n1(0.42 * w)} ${n1(0.08 * h)} ${n1(0.6 * w)} 0C${n1(0.56 * w)} ${n1(0.16 * h)} ${n1(0.6 * w)} ${n1(0.3 * h)} ${n1(0.66 * w)} ${n1(0.48 * h)}Z`;
  void P;
  return body + wing;
}
/** Wavy band across a w x h box (top edge wavy), n waves. */
export function waveTop(w: number, h: number, n: number, amp: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= n * 12; i++) { const x = (i / (n * 12)) * w; pts.push([x, amp + Math.sin((i / 12) * Math.PI * 2) * amp]); }
  return poly([...pts, [w, h], [0, h]]);
}
/** Star field of small dots (rng). */
export function speckle(c: Ctx, w: number, h: number, n: number, r0: number, r1: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += circ(c.r() * w, c.r() * h, r0 + c.r() * (r1 - r0));
  return d;
}
/** Halftone dot gradient (big to small rows) in a w x h box. */
export function halftone(w: number, h: number, cols: number, rows: number, rMax: number): string {
  let d = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const r = rMax * (1 - j / rows) * 0.95 + rMax * 0.05;
    d += circ(((i + 0.5 + (j % 2) * 0.5) / cols) * w, ((j + 0.5) / rows) * h, r);
  }
  return d;
}
/** Checkerboard in a w x h box (n columns). */
export function checker(w: number, h: number, n: number): string {
  const s = w / n, rows = Math.ceil(h / s);
  let d = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) if ((i + j) % 2 === 0) d += rr(i * s, j * s, s, Math.min(s, h - j * s), 0);
  return d;
}

/* ---------------- common blocks ---------------- */
/** Handle / brand + optional web line at the bottom (or y). */
export function sign(c: Ctx, g: O, s: string | undefined, o: { y?: number; color?: string; align?: 'left' | 'center' | 'right'; delay?: number; x?: number; w?: number } = {}): TextObj | null {
  if (!s) return null;
  return an(T(c, s, { x: o.x ?? g.M, y: o.y ?? g.bot - 3.2 * c.u, w: o.w ?? g.w, size: 2.5 * c.u, role: 'label', name: 'Handle', color: o.color ?? c.pal.muted, align: o.align ?? 'left', maxLines: 1 }), E('fade', o.delay ?? 2200));
}
/** Detail rows "icon  text" stacked from y; returns bottom. */
export function rows(c: Ctx, list: { icon?: string; text?: string }[], x: number, y: number, w: number, o: { color: string; iconColor: string; size?: number; gap?: number; delay?: number; name?: string } ): number {
  const s = o.size ?? 3 * c.u;
  let yy = y;
  list.forEach((r, i) => {
    if (!r.text) return;
    const parts: Obj[] = [];
    if (r.icon) parts.push(c.icon(r.icon, x, yy + s * 0.12, s * 1.1, o.iconColor, `${o.name ?? 'Detail'} icon ${i + 1}`));
    const t = T(c, r.text, { x: x + (r.icon ? s * 1.7 : 0), y: yy, w: w - (r.icon ? s * 1.7 : 0), size: s, name: `${o.name ?? 'Detail'} ${i + 1}`, color: o.color, maxLines: 2 });
    parts.push(t);
    an(parts, E('fade', (o.delay ?? 1400) + i * 180, 500));
    yy = t.y + t.h + (o.gap ?? 1.4 * c.u);
  });
  return yy;
}
