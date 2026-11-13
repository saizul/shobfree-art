/**
 * W6-F helpers (premium / professional / modern flyers, posters, brochures, menus). NOT a layout module: never spread
 * into LAYOUTS. Re-uses the W6-A kit read-only (theme + type systems, `block`, `btn`, `pic`, `end`, texture helpers) and
 * adds print themes / type systems, print geometry (A-series vs DL), fact grids, icon rows, dotted menu leaders and a
 * set of original vector drawings (deckled paper edge, rays, retro arcs, laurel, hills, network nodes, bottles,
 * petals, curtains, tape). Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES, TYPES, F, withAlpha, mix, contrast, circ, poly, rr, push, an, E, tt, type Theme, type Type, type St, type Pt } from './w6a-kit.ts';
import { qr as qr4k } from './w4k-kit.ts';

export * from './w6a-kit.ts';

export const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/* ---------------- themes (W6-A themes + print themes) ---------------- */
export const THEMES6: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...THEMES,
  linen: { t: th(false, '#f4efe6', '#e9e1d2', '#fbf8f2', '#2a2420', '#5f554b', '#9b3d2b', '#ffffff', '#cdbba0'), pal: 'paper', words: ['linen', 'cream', 'rust'], mood: 'warm' },
  ink: { t: th(true, '#14182b', '#1c2238', '#20273f', '#f3efe6', '#b9bccb', '#e8b04a', '#14182b', '#2d3553'), pal: 'midnight', words: ['ink blue', 'midnight', 'amber'], mood: 'dramatic' },
  poppy: { t: th(false, '#fff3e8', '#ffe2cc', '#ffffff', '#2a0e08', '#5c2e22', '#d7261e', '#ffffff', '#ffb38a'), pal: 'coral', words: ['poppy red', 'cream', 'red'], mood: 'lively' },
  citrus: { t: th(false, '#fff6d6', '#ffe9a3', '#fffbea', '#1f2a12', '#4a5233', '#2f7d32', '#ffffff', '#ffc93c'), pal: 'sunshine', words: ['lemon', 'yellow', 'green'], mood: 'zesty' },
  ocean: { t: th(true, '#06324a', '#0a4161', '#0b4766', '#effaff', '#b4d6e6', '#ffcf6e', '#06324a', '#2f86a6'), pal: 'ocean', words: ['ocean blue', 'deep blue', 'sand'], mood: 'breezy' },
  emerald: { t: th(true, '#0b3d2e', '#0f4c39', '#11523e', '#f5f1e6', '#bfd3c7', '#d8b25c', '#0b3d2e', '#2c7a5c'), pal: 'forest', words: ['emerald', 'green', 'gold'], mood: 'lush' },
  saffron: { t: th(false, '#f6b93b', '#f3a712', '#fde7b8', '#1d1206', '#3c2709', '#7a1f12', '#ffffff', '#fbd47a'), pal: 'sunshine', words: ['saffron', 'mustard', 'maroon'], mood: 'festive' },
  plum: { t: th(true, '#2e1a3b', '#3b2249', '#41264f', '#fbf3ff', '#d8c4e4', '#f0b7a4', '#2e1a3b', '#6c4a85'), pal: 'dusk', words: ['plum', 'purple', 'peach'], mood: 'moody' },
  slate: { t: th(false, '#eef1f4', '#e0e5eb', '#ffffff', '#16202b', '#4a5664', '#0f6e8c', '#ffffff', '#b8c6d3'), pal: 'stone', words: ['slate', 'grey', 'teal'], mood: 'calm' },
  blush: { t: th(false, '#fbeee9', '#f5dcd3', '#fff8f5', '#341b1b', '#6a4a46', '#b34a5b', '#ffffff', '#e9b5aa'), pal: 'blush', words: ['blush', 'pink', 'rose'], mood: 'romantic' },
  kraft: { t: th(false, '#d9c3a0', '#cdb38c', '#ecdfc8', '#21170d', '#4a3826', '#1f3a5f', '#ffffff', '#a88a5c'), pal: 'paper', words: ['kraft', 'brown paper', 'navy'], mood: 'handmade' },
  lagoon: { t: th(false, '#d8f0ec', '#bfe6df', '#f1faf8', '#0c2b2a', '#355c58', '#0d7569', '#ffffff', '#ff9e7a'), pal: 'mint', words: ['lagoon', 'aqua', 'coral'], mood: 'tropical' },
  ember: { t: th(true, '#1a0f0a', '#2a1810', '#2e1b12', '#fff2e6', '#d9bfa8', '#ff7a2f', '#1a0f0a', '#5a2c16'), pal: 'terracotta', words: ['black', 'ember orange', 'charcoal'], mood: 'fiery' },
  neon: { t: th(true, '#0a0a1f', '#14123a', '#17153f', '#ffffff', '#c9c6ee', '#3dffb5', '#0a0a1f', '#ff3dbb'), pal: 'midnight', words: ['neon', 'dark blue', 'mint', 'magenta'], mood: 'electric' },
  bauhaus: { t: th(false, '#f1ebdd', '#e6dcc6', '#fbf7ee', '#141414', '#454039', '#1e4fd8', '#ffffff', '#f2b705'), pal: 'boishakh', words: ['cream', 'blue', 'yellow', 'primary colours'], mood: 'graphic' },
  rouge: { t: th(true, '#7a0f1c', '#8c1423', '#901828', '#fff1e9', '#f2c9c3', '#ffd3a3', '#7a0f1c', '#b0263b'), pal: 'crimson', words: ['red', 'deep red', 'rouge'], mood: 'passionate' },
};
export function theme6(c: Ctx, k: Copy): Theme {
  const id = k.labels?.th;
  if (id && THEMES6[id]) return THEMES6[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
}

/* ---------------- type systems (W6-A types + print types) ---------------- */
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
export const TYPES6: Record<string, Type> = {
  ...TYPES,
  cinzel: ty(F('cinzel', 500, { lineH: 1.08, ls: 0.04 }), F('eb-garamond', 400, { lineH: 1.45, scale: 1.08 }), lab('cinzel', 500, 0.22), F('eb-garamond', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('pinyon-script', 400, { lineH: 1.2, scale: 1.3 }), 'cinzel-garamond', 'roman capitals'),
  garamond: ty(F('eb-garamond', 500, { lineH: 1.02, scale: 1.1 }), F('lato', 400, { lineH: 1.5 }), lab('lato', 700, 0.24), F('eb-garamond', 400, { italic: true, lineH: 1.04, scale: 1.1 }), F('great-vibes', 400, { lineH: 1.15, scale: 1.3 }), 'cinzel-garamond', 'garamond serif'),
  playfair: ty(F('playfair-display', 700, { lineH: 1.02 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('source-sans-3', 700, 0.2), F('playfair-display', 400, { italic: true, lineH: 1.04 }), F('great-vibes', 400, { lineH: 1.15, scale: 1.3 }), 'playfair-lato', 'high contrast serif'),
  anton: ty(F('anton', 400, { lineH: 0.98, scale: 1.05 }), F('roboto', 400, { lineH: 1.5 }), lab('roboto', 700, 0.16), F('roboto', 500, { italic: true, lineH: 1.1 }), F('permanent-marker', 400, { lineH: 1.05 }), 'anton-roboto', 'poster condensed'),
  bebas: ty(F('bebas-neue', 400, { lineH: 0.9, ls: 0.01, scale: 1.25 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.18), F('inter', 500, { italic: true, lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'bebas-inter', 'tall condensed'),
  groovy: ty(F('shrikhand', 400, { lineH: 1.08 }), F('nunito', 400, { lineH: 1.5 }), lab('nunito', 800, 0.16), F('nunito', 700, { italic: true, lineH: 1.1 }), F('pacifico', 400, { lineH: 1.25 }), 'fredoka-nunito', 'groovy retro'),
  slab: ty(F('alfa-slab-one', 400, { lineH: 1.04 }), F('zilla-slab', 400, { lineH: 1.45, scale: 1.05 }), lab('zilla-slab', 700, 0.14), F('zilla-slab', 500, { italic: true, lineH: 1.1 }), F('rock-salt', 400, { lineH: 1.4, scale: 0.8 }), 'alfa-worksans', 'slab serif'),
  deco: ty(F('poiret-one', 400, { lineH: 1.08, ls: 0.06, scale: 1.08 }), F('josefin-sans', 400, { lineH: 1.5 }), lab('josefin-sans', 700, 0.24), F('josefin-sans', 400, { italic: true, lineH: 1.1 }), F('parisienne', 400, { lineH: 1.15, scale: 1.25 }), 'cormorant-vibes', 'art deco'),
  lora: ty(F('lora', 700, { lineH: 1.06 }), F('mulish', 400, { lineH: 1.5 }), lab('mulish', 800, 0.18), F('lora', 400, { italic: true, lineH: 1.1 }), F('satisfy', 400, { lineH: 1.2, scale: 1.2 }), 'notoserif-playfair', 'warm serif'),
  oswald: ty(F('oswald', 700, { lineH: 1.0, ls: 0.01 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('oswald', 500, 0.14), F('source-sans-3', 500, { italic: true, lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'oswald-sourcesans', 'condensed sans'),
  fjalla: ty(F('fjalla-one', 400, { lineH: 1.02, scale: 1.05 }), F('cabin', 400, { lineH: 1.5 }), lab('cabin', 700, 0.16), F('cabin', 500, { italic: true, lineH: 1.1 }), F('marck-script', 400, { lineH: 1.15, scale: 1.2 }), 'oswald-sourcesans', 'sturdy condensed'),
  merri: ty(F('merriweather', 900, { lineH: 1.08 }), F('open-sans', 400, { lineH: 1.5 }), lab('open-sans', 700, 0.16), F('merriweather', 400, { italic: true, lineH: 1.12 }), F('dancing-script', 700, { lineH: 1.1 }), 'notoserif-playfair', 'sturdy serif'),
  monoton: ty(F('monoton', 400, { lineH: 1.1, scale: 0.92 }), F('dm-sans', 400, { lineH: 1.5 }), lab('dm-mono', 500, 0.12), F('dm-sans', 500, { italic: true, lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), 'grotesk-plex', 'neon retro'),
  titan: ty(F('titan-one', 400, { lineH: 1.04 }), F('quicksand', 500, { lineH: 1.5 }), lab('quicksand', 700, 0.16), F('quicksand', 500, { lineH: 1.1 }), F('chewy', 400, { lineH: 1.1 }), 'fredoka-nunito', 'rounded display'),
};
export function types6(k: Copy): Type { return TYPES6[k.labels?.ty ?? ''] ?? TYPES6.manrope!; }
/** Resolved style (theme + type + motion flag) with the W6-F theme / type tables. */
export function sf(c: Ctx, k: Copy): St { return { t: theme6(c, k), y: types6(k), anim: k.labels?.anim === '1' }; }

/* ---------------- print geometry ---------------- */
export interface G6 { W: number; H: number; u: number; M: number; w: number; cx: number; dl: boolean; land: boolean }
/** Geometry for A-series (portrait 1:1.41) and DL (1:2.12) pages; m = margin in u. */
export function gp(c: Ctx, m = 6): G6 {
  const u = c.u, dl = c.H > c.W * 1.7, M = m * u;
  return { W: c.W, H: c.H, u, M, w: c.W - 2 * M, cx: c.W / 2, dl, land: c.W > c.H };
}
/** Value by format: A-series vs DL. */
export const bd = (g: G6, a: number, d: number) => (g.dl ? d : a);
/** Smallest legal print size in u for this page (7.5 pt) with a little headroom. */
export const minU = (c: Ctx, k = 1.06) => (c.minFont / c.u) * k;
/** Size in u, never below the print minimum. */
export const fu = (c: Ctx, s: number) => Math.max(s, minU(c));

/* ---------------- colour ---------------- */
/** Readable colour on bg: pref when it reaches min, else pushed toward contrast. */
export const rd6 = (pref: string, bg: string, min = 4.5) => (contrast(pref, bg) >= min ? pref : push(pref, bg, min));
/** Ink (white or near black) for a fill. */
export const inkOn = (bg: string, light = '#ffffff', dark = '#15120f') => (contrast(light, bg) >= contrast(dark, bg) ? light : dark);
/** Vertical scrim (bottom by default) for text over photos. */
export function scrim(c: Ctx, x: number, y: number, w: number, h: number, col: string, a: number, dir: 'up' | 'down' = 'up', name = 'Photo shade'): ShapeObj {
  const stops = dir === 'up'
    ? [{ o: 0, c: withAlpha(col, 0) }, { o: 0.45, c: withAlpha(col, a * 0.75) }, { o: 1, c: withAlpha(col, a) }]
    : [{ o: 0, c: withAlpha(col, a) }, { o: 0.55, c: withAlpha(col, a * 0.75) }, { o: 1, c: withAlpha(col, 0) }];
  return c.rect(x, y, w, h, { t: 'linear', angle: 180, stops }, name);
}

/* ---------------- text blocks ---------------- */
/** Small caps label + value pairs laid out in `cols` columns (with optional vertical rules). Returns bottom y. */
export function facts(c: Ctx, s: St, list: [string, string | undefined][], x: number, y: number, w: number, o: { cols?: number; size?: number; lab?: string; val?: string; rule?: string; gap?: number; delay?: number; lines?: number; vFace?: Face; vSize?: number; align?: TextObj['align'] } = {}): number {
  const L = list.filter(([, v]) => v);
  if (!L.length) return y;
  const u = c.u, cols = Math.min(o.cols ?? L.length, L.length), gap = (o.gap ?? 3) * u;
  const cw = (w - gap * (cols - 1)) / cols, size = fu(c, o.size ?? 2.2);
  let bottom = y, rowY = y;
  for (let r = 0; r < Math.ceil(L.length / cols); r++) {
    let rb = rowY;
    for (let i = 0; i < cols; i++) {
      const it = L[r * cols + i];
      if (!it) break;
      const xx = x + i * (cw + gap);
      if (o.rule && i > 0) an(c.rect(xx - gap / 2, rowY, Math.max(1.5, 0.12 * u), 9 * u, o.rule, `Fact rule ${r * cols + i}`), E('fade', (o.delay ?? 1200) + i * 120, 500));
      const a = tt(c, it[0], { x: xx, y: rowY, w: cw, size, face: s.y.l, color: o.lab ?? s.t.muted, name: `${it[0]} label`, lines: 1, align: o.align ?? 'left' });
      const b = tt(c, it[1], { x: xx, y: (a ? a.y + a.h : rowY) + 0.8 * u, w: cw, size: fu(c, o.vSize ?? (o.size ?? 2.2) * 1.25), face: o.vFace ?? { ...s.y.b, weight: 700 }, color: o.val ?? s.t.ink, name: it[0], lines: o.lines ?? 2, align: o.align ?? 'left' });
      an([a, b].filter(Boolean) as Obj[], E('fade', (o.delay ?? 1200) + i * 120, 600));
      rb = Math.max(rb, b ? b.y + b.h : rowY);
    }
    bottom = rb;
    rowY = rb + 2.6 * u;
  }
  return bottom;
}
/** Icon + text rows (one per item). Returns bottom y. */
export function irows6(c: Ctx, s: St, list: [string, string | undefined][], x: number, y: number, w: number, o: { size?: number; col?: string; icol?: string; gap?: number; lines?: number; disc?: string; delay?: number; face?: Face } = {}): number {
  const u = c.u, size = fu(c, o.size ?? 2.4);
  let yy = y;
  list.filter(([, v]) => v).forEach(([ic, v], i) => {
    const D = size * 1.7 * u / u;
    const t = tt(c, v, { x: x + D * u + 1.6 * u, y: yy, w: w - D * u - 1.6 * u, size, face: o.face ?? s.y.b, color: o.col ?? s.t.ink, name: `Info ${i + 1}`, lines: o.lines ?? 2 });
    if (!t) return;
    const lh = Math.min(t.h, size * u * 1.5);
    const cy = t.y + lh / 2;
    const objs: Obj[] = [t];
    if (o.disc) objs.push(c.circle(x + D * u / 2, cy, D * u / 2, o.disc, `Info ${i + 1} disc`));
    const is = D * u * (o.disc ? 0.56 : 0.86);
    objs.push(c.icon(ic.includes(':') ? ic : `lucide:${ic}`, x + (D * u - is) / 2, cy - is / 2, is, o.icol ?? s.t.accent, `Info ${i + 1} icon`));
    if (o.disc) c.front(objs[objs.length - 1] as Obj);
    an(objs, E('fade', (o.delay ?? 1300) + i * 140, 500));
    yy = t.y + t.h + (o.gap ?? 1.6) * u;
  });
  return yy;
}
/** Menu / price row: name ..... price with an optional description line. Returns bottom y. */
export function leader6(c: Ctx, s: St, name: string, price: string | undefined, desc: string | undefined, x: number, y: number, w: number, o: { size: number; ink?: string; mut?: string; acc?: string; nameFace?: Face; dots?: boolean; idx?: number; align?: 'left' | 'center' } ): number {
  const u = c.u, sz = fu(c, o.size), i = o.idx ?? 0;
  const ink = o.ink ?? s.t.ink, mut = o.mut ?? s.t.muted, acc = o.acc ?? ink;
  const center = o.align === 'center';
  const pr = price && !center ? tt(c, price, { x: x + w - 18 * u, y, w: 18 * u, size: sz, face: { ...s.y.b, weight: 700 }, color: acc, name: `Item ${i + 1} price`, align: 'right', lines: 1 }) : null;
  if (pr) { c.hug(pr); pr.x = Math.round((x + w - pr.w) * 100) / 100; }
  const nmW = center ? w : w - (pr ? pr.w + 3 * u : 0);
  const label = center && price ? `${name}  ·  ${price}` : name;
  const nm = tt(c, label, { x, y, w: nmW, size: sz, face: o.nameFace ?? { ...s.y.b, weight: 700 }, color: ink, name: `Item ${i + 1}`, lines: 2, align: center ? 'center' : 'left' })!;
  if (pr && (o.dots ?? true)) {
    const nmc = { ...nm }; void nmc;
    const lastW = Math.min(nm.w, measureLast(c, nm));
    const x0 = x + lastW + 1.2 * u, x1 = pr.x - 1.2 * u;
    const dy = nm.y + nm.h - sz * u * 0.42;
    if (x1 - x0 > 3 * u) {
      let d = '';
      const step = Math.max(0.9 * u, sz * u * 0.42), r = Math.max(1, sz * u * 0.055);
      for (let xx = x0; xx < x1; xx += step) d += circ(xx - x0 + r, r, r);
      c.path(x0, dy, x1 - x0, 2 * r, d, withAlpha(mut, 0.8), `Item ${i + 1} leader`);
    }
    pr.y = Math.round((nm.y + nm.h - pr.h) * 100) / 100;
  }
  let b = nm.y + nm.h;
  if (desc) {
    const ds = tt(c, desc, { x, y: b + 0.5 * u, w: center ? w : nmW, size: fu(c, o.size * 0.78), face: s.y.b, color: mut, name: `Item ${i + 1} note`, lines: 2, align: center ? 'center' : 'left' });
    if (ds) b = ds.y + ds.h;
  }
  return b;
}
/** Approximate width of the last line of a text (whole width when one line). */
function measureLast(c: Ctx, t: TextObj): number {
  const lines = Math.max(1, Math.round(t.h / (t.size * (t.lineH ?? 1.2))));
  if (lines <= 1) { const cp = { ...t }; c.hug(cp as TextObj); return cp.w; }
  return t.w * 0.6;
}
/** QR placeholder + caption under it. */
export function qr6(c: Ctx, s: St, x: number, y: number, S: number, cap: string | undefined, col: string): Obj[] {
  const q = qr4k(c, x, y, S);
  const t = tt(c, cap, { x: x - S * 0.3, y: y + S + 1 * c.u, w: S * 1.6, size: fu(c, 1.8), face: s.y.l, color: col, name: 'QR caption', align: 'center', lines: 2 });
  return [...q, ...(t ? [t] : [])];
}
/** Split "a|b" pairs. */
export const pair = (v: string): [string, string] => { const [a, ...b] = v.split('|'); return [a!.trim(), b.join('|').trim()]; };
/** Split a ';' list label. */
export const semi = (v?: string) => (v ?? '').split(';').map((x) => x.trim()).filter(Boolean);
/** Label value. */
export const lb = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;

/* ---------------- drawings (box space, original) ---------------- */
/** Deckled / torn paper edge along the top of a w x h box (filled below). */
export function deckle(w: number, h: number, amp: number, r: () => number, n = 60): string {
  const pts: Pt[] = [[0, h]];
  for (let i = 0; i <= n; i++) pts.push([(i / n) * w, amp * (0.5 + (r() - 0.5) * 1.0) + Math.sin(i * 0.7) * amp * 0.25]);
  pts.push([w, h]);
  return poly(pts);
}
/** Sun rays (n wedges) around the centre of a D box. */
export function rays(D: number, n: number, k = 0.5): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = a0 + (Math.PI * 2 / n) * k;
    d += poly([[D / 2, D / 2], [D / 2 + Math.cos(a0) * D, D / 2 + Math.sin(a0) * D], [D / 2 + Math.cos(a1) * D, D / 2 + Math.sin(a1) * D]]);
  }
  return d;
}
/** Concentric half-arcs (retro rainbow) standing on the bottom of a w x h box; returns one path per band. */
export function arcs(w: number, h: number, n: number, gapK = 0): string[] {
  const out: string[] = [];
  const R = Math.min(w / 2, h), t = R / (n + 1);
  for (let i = 0; i < n; i++) {
    const ro = R - i * t, ri = ro - t * (1 - gapK);
    out.push(`M${n1(w / 2 - ro)} ${n1(h)}A${n1(ro)} ${n1(ro)} 0 0 1 ${n1(w / 2 + ro)} ${n1(h)}H${n1(w / 2 + ri)}A${n1(ri)} ${n1(ri)} 0 0 0 ${n1(w / 2 - ri)} ${n1(h)}Z`);
  }
  return out;
}
/** Laurel half-wreath: two leafy arcs meeting at the bottom of a D box. */
export function laurel(D: number, n = 9, s?: number): string {
  const L = s ?? D * 0.11, R = D * 0.42;
  let d = '';
  for (const side of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * (0.62 + (i / (n - 1)) * 0.72)) * side;
      const cx = D / 2 + Math.sin(a) * R, cy = D / 2 - Math.cos(a) * R;
      const tang = a + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
      for (const off of [-0.6, 0.6]) d += leafAt(cx, cy, L * 0.36, L, tang + off * side * 0.8);
    }
  }
  return d;
}
function leafAt(cx: number, cy: number, w: number, h: number, a: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i < 18; i++) {
    const t = (i / 18) * Math.PI * 2;
    const lx = Math.sin(t) * (w / 2) * (1 - Math.abs(Math.cos(t)) * 0.35), ly = -Math.cos(t) * (h / 2) - h / 2;
    pts.push([cx + lx * Math.cos(a) - ly * Math.sin(a), cy + lx * Math.sin(a) + ly * Math.cos(a)]);
  }
  return poly(pts);
}
/** Five-petal flower centred in a D box (petals only). */
export function petals(D: number, n = 5, k = 0.5, rot = 0): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    d += leafAt(D / 2, D / 2, D * 0.34 * k * 2, D * 0.48, a);
  }
  return d;
}
/** Bottle silhouette (wine) in a w x h box. */
export const bottleD = (w: number, h: number) => `M${n1(w * 0.38)} 0H${n1(w * 0.62)}V${n1(h * 0.28)}C${n1(w * 0.62)} ${n1(h * 0.36)} ${n1(w)} ${n1(h * 0.38)} ${n1(w)} ${n1(h * 0.5)}V${n1(h * 0.97)}Q${n1(w)} ${n1(h)} ${n1(w * 0.95)} ${n1(h)}H${n1(w * 0.05)}Q0 ${n1(h)} 0 ${n1(h * 0.97)}V${n1(h * 0.5)}C0 ${n1(h * 0.38)} ${n1(w * 0.38)} ${n1(h * 0.36)} ${n1(w * 0.38)} ${n1(h * 0.28)}Z`;
/** Wine glass outline (stroke-like, filled ring) in a w x h box. */
export const glassD = (w: number, h: number) => `M${n1(w * 0.08)} 0H${n1(w * 0.92)}C${n1(w * 1.02)} ${n1(h * 0.3)} ${n1(w * 0.8)} ${n1(h * 0.52)} ${n1(w * 0.54)} ${n1(h * 0.56)}V${n1(h * 0.94)}H${n1(w * 0.82)}V${n1(h)}H${n1(w * 0.18)}V${n1(h * 0.94)}H${n1(w * 0.46)}V${n1(h * 0.56)}C${n1(w * 0.2)} ${n1(h * 0.52)} ${n1(-w * 0.02)} ${n1(h * 0.3)} ${n1(w * 0.08)} 0Z`;
/** Network: nodes (circles) + straight links in a w x h box. Returns [links, nodes]. */
export function network(w: number, h: number, r: () => number, n: number, t: number, rad: number): [string, string] {
  const pts: Pt[] = Array.from({ length: n }, () => [rad + r() * (w - 2 * rad), rad + r() * (h - 2 * rad)] as Pt);
  let L = '', N = '';
  pts.forEach((p, i) => {
    const near = pts.map((q, j) => [j, Math.hypot(q[0] - p[0], q[1] - p[1])] as const).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 2);
    for (const [j] of near) if (j > i) {
      const q = pts[j]!, dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1, nx = (-dy / len) * t / 2, ny = (dx / len) * t / 2;
      L += poly([[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]]);
    }
    N += circ(p[0], p[1], rad * (0.5 + r() * 0.8));
  });
  return [L, N];
}
/** Theatre curtain folds (vertical scallops) across a w x h box. */
export function curtain(w: number, h: number, n: number, sag: number): string {
  let d = '';
  const fw = w / n;
  for (let i = 0; i < n; i += 2) d += `M${n1(i * fw)} 0H${n1((i + 1) * fw)}V${n1(h - sag)}Q${n1((i + 0.5) * fw)} ${n1(h)} ${n1(i * fw)} ${n1(h - sag)}Z`;
  return d;
}
/** Diagonal stripes clipped to a w x h box. */
export function stripes(w: number, h: number, step: number, t: number, ang = 1): string {
  let d = '';
  for (let x = -h; x < w + h; x += step) d += poly(([[x, h], [x + h * ang, 0], [x + h * ang + t, 0], [x + t, h]] as Pt[]).map(([px, py]) => [Math.max(0, Math.min(w, px)), py] as Pt));
  return d;
}
/** Dotted grid in a w x h box. */
export function dots(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) d += circ(x, y, r);
  return d;
}
/** Wavy horizontal ribbons (n bands of thickness t) across a w x h box. */
export function wavyBands(w: number, h: number, n: number, t: number, amp: number, k = 1.5, ph = 0): string[] {
  const out: string[] = [];
  const gap = (h - n * t) / Math.max(1, n - 1);
  for (let b = 0; b < n; b++) {
    const y0 = b * (t + gap), top: Pt[] = [], bot: Pt[] = [];
    for (let i = 0; i <= 48; i++) {
      const x = (i / 48) * w, yy = y0 + amp + Math.sin((i / 48) * Math.PI * 2 * k + ph + b * 0.5) * amp;
      top.push([x, yy]); bot.unshift([x, yy + t]);
    }
    out.push(poly([...top, ...bot]));
  }
  return out;
}
/** Simple tape strip (slightly ragged ends) in a w x h box. */
export const tapeD = (w: number, h: number) => poly([[0, h * 0.1], [w * 0.03, 0], [w * 0.97, h * 0.08], [w, h * 0.9], [w * 0.96, h], [w * 0.02, h * 0.92]]);
/** Rounded-rect path (box space). */
export const rrD = (w: number, h: number, r: number) => rr(0, 0, w, h, r);
/** Fill helper: two-stop gradient. */
export const lg = (a: string, b: string, angle = 180): Fill => ({ t: 'linear', angle, stops: [{ o: 0, c: a }, { o: 1, c: b }] });
/** Mix shortcut. */
export const mx = mix;
