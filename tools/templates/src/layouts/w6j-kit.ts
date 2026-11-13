/**
 * W6-J helpers (LinkedIn posts, X posts, quote cards, hiring posts, Facebook covers). NOT a layout module: never
 * spread into LAYOUTS. Re-uses the W6-F / W6-A kits read-only (themes, `block`, `btn`, `pic`, `end`, drawings) and adds:
 * type systems built on the WP25 fonts and pairings (labels.ty), a few extra themes (labels.th), a geometry helper for
 * square / 16:9 / cover / story formats, bylines with drop-in avatars, chart paths, window chrome, a drawn quote mark,
 * stamp perforation and arrows. Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES6, TYPES6, F, withAlpha, mix, circ, poly, rr, push, an, E, tt, frame, NONE, contrast, type Theme, type Type, type St, type Pt, type TOpt } from './w6f-kit.ts';

export * from './w6f-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/* ---------------- themes ---------------- */
export const THEMESJ: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...THEMES6,
  oat: { t: th(false, '#f3eee4', '#e8e0d0', '#fbf9f4', '#1e1b16', '#5b5348', '#2f5d50', '#ffffff', '#d7c7a6'), pal: 'paper', words: ['oat', 'cream', 'pine green'], mood: 'grounded' },
  cobaltpaper: { t: th(false, '#f4f2ec', '#e9e6dc', '#ffffff', '#101423', '#4a4f62', '#2340d8', '#ffffff', '#ffd23f'), pal: 'sky', words: ['off white', 'cobalt', 'blue'], mood: 'confident' },
  midnight: { t: th(true, '#0c1220', '#131b2e', '#17213a', '#eef2fb', '#a9b4cc', '#7aa2ff', '#0c1220', '#26365c'), pal: 'midnight', words: ['midnight blue', 'periwinkle'], mood: 'focused' },
  moss: { t: th(true, '#26301f', '#2f3a26', '#334029', '#f2efe2', '#c7ccb4', '#d9e36b', '#26301f', '#4d5c3c'), pal: 'forest', words: ['moss green', 'chartreuse'], mood: 'organic' },
  coral: { t: th(false, '#ffe8df', '#ffd6c7', '#fff6f2', '#2b1410', '#64403a', '#d9422b', '#ffffff', '#ffb199'), pal: 'coral', words: ['coral', 'salmon', 'pink'], mood: 'upbeat' },
  porcelain: { t: th(false, '#f7f7f5', '#ececea', '#ffffff', '#1d2b36', '#55626d', '#1d5d7a', '#ffffff', '#c9d9e2'), pal: 'mono', words: ['white', 'porcelain', 'steel blue'], mood: 'polished' },
  aubergine: { t: th(true, '#2a1426', '#391b33', '#3e1f38', '#fff3f6', '#e2c3d2', '#ffb35c', '#2a1426', '#6e3460'), pal: 'dusk', words: ['aubergine', 'plum', 'apricot'], mood: 'rich' },
  lemon: { t: th(false, '#fff7b8', '#fff08a', '#fffce0', '#1a1a12', '#4a4a33', '#1a1a12', '#fff7b8', '#ff6b4a'), pal: 'sunshine', words: ['lemon yellow', 'black'], mood: 'cheerful' },
  sea: { t: th(false, '#e3f1f4', '#cfe6eb', '#f5fbfc', '#0b2a33', '#3a5a63', '#0b6f86', '#ffffff', '#f4c27a'), pal: 'ocean', words: ['sea blue', 'aqua', 'sand'], mood: 'fresh' },
  charcoal: { t: th(true, '#1b1b1d', '#252528', '#2a2a2e', '#f6f4ef', '#b9b6ae', '#ff5b3a', '#1b1b1d', '#3d3d42'), pal: 'mono', words: ['charcoal', 'black', 'vermilion'], mood: 'sharp' },
};
export function themeJ(c: Ctx, k: Copy): Theme {
  const id = k.labels?.th;
  if (id && THEMESJ[id]) return THEMESJ[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
}

/* ---------------- type systems (WP25 fonts) ---------------- */
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
const ISERIF = (scale = 1.12) => F('instrument-serif', 400, { italic: true, lineH: 1.04, scale });
export const TYPESJ: Record<string, Type> = {
  ...TYPES6,
  syne: ty(F('syne', 800, { lineH: 1.02, ls: -0.02 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 700, 0.16), ISERIF(), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'syne-hanken', 'expressive sans'),
  unbounded: ty(F('unbounded', 700, { lineH: 1.08, ls: -0.01, scale: 0.88 }), F('onest', 400, { lineH: 1.5 }), lab('onest', 700, 0.14), F('onest', 500, { lineH: 1.2 }), F('gochi-hand', 400, { lineH: 1.2, scale: 1.1 }), 'unbounded-onest', 'wide display sans'),
  bricolage: ty(F('bricolage-grotesque', 800, { lineH: 1.0, ls: -0.02 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), ISERIF(), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'bricolage-instrument', 'quirky grotesque'),
  tight: ty(F('inter-tight', 900, { lineH: 0.98, ls: -0.03 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 700, 0.14), F('inter-tight', 500, { italic: true, lineH: 1.1 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'intertight-golos', 'neo grotesk'),
  funnel: ty(F('funnel-display', 800, { lineH: 1.02, ls: -0.02 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 500, { italic: true, lineH: 1.15 }), F('gochi-hand', 400, { lineH: 1.2, scale: 1.1 }), 'funnel-albert', 'friendly display sans'),
  schibsted: ty(F('schibsted-grotesk', 900, { lineH: 1.0, ls: -0.02 }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.14), F('schibsted-grotesk', 500, { italic: true, lineH: 1.12 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'schibsted-readex', 'editorial grotesk'),
  league: ty(F('league-gothic', 400, { lineH: 0.95, ls: 0.01, scale: 1.3, upper: true }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.16), F('readex-pro', 500, { lineH: 1.15 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'leaguegothic-readex', 'condensed gothic'),
  antonio: ty(F('antonio', 700, { lineH: 1.0, scale: 1.2 }), F('schibsted-grotesk', 400, { lineH: 1.5 }), lab('schibsted-grotesk', 700, 0.14), F('schibsted-grotesk', 500, { italic: true, lineH: 1.12 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'antonio-schibsted', 'condensed sans'),
  shoulders: ty(F('big-shoulders-display', 900, { lineH: 0.95, scale: 1.2, upper: true }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 500, { italic: true, lineH: 1.15 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'bigshoulders-albert', 'industrial condensed'),
  fraun: ty(F('fraunces', 700, { lineH: 1.04, ls: -0.01 }), F('epilogue', 400, { lineH: 1.5 }), lab('epilogue', 700, 0.18), F('fraunces', 400, { italic: true, lineH: 1.06 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'fraunces-epilogue', 'soft serif'),
  caslon: ty(F('libre-caslon-display', 400, { lineH: 1.04, scale: 1.1 }), F('newsreader', 400, { lineH: 1.5, scale: 1.05 }), lab('newsreader', 700, 0.18), F('newsreader', 400, { italic: true, lineH: 1.1, scale: 1.05 }), F('petit-formal-script', 400, { lineH: 1.15, scale: 1.1 }), 'caslon-newsreader', 'high contrast serif'),
  gilda: ty(F('gilda-display', 400, { lineH: 1.08, ls: 0.01 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 500, 0.22), ISERIF(), F('monsieur-la-doulaise', 400, { lineH: 1.0, scale: 1.5 }), 'gilda-golos', 'elegant serif'),
  italiana: ty(F('italiana', 400, { lineH: 1.1, ls: 0.08, upper: true }), F('questrial', 400, { lineH: 1.5 }), lab('questrial', 400, 0.28), ISERIF(), F('allison', 400, { lineH: 1.0, scale: 1.45 }), 'italiana-allison', 'fashion serif'),
  marcellus: ty(F('marcellus', 400, { lineH: 1.1, ls: 0.04 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.2), F('crimson-pro', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'marcellus-corinthia', 'classical serif'),
  bellefair: ty(F('bellefair', 400, { lineH: 1.08, ls: 0.03 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 500, 0.24), ISERIF(), F('monsieur-la-doulaise', 400, { lineH: 1.0, scale: 1.5 }), 'bellefair-monsieur', 'refined serif'),
  instr: ty(F('instrument-serif', 400, { lineH: 1.0, ls: -0.01, scale: 1.12 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.14), ISERIF(), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'instrumentserif-intertight', 'editorial serif'),
  news: ty(F('newsreader', 700, { lineH: 1.05, ls: -0.01 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('newsreader', 400, { italic: true, lineH: 1.08 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'newsreader-instrument', 'news serif'),
  young: ty(F('young-serif', 400, { lineH: 1.05 }), F('host-grotesk', 400, { lineH: 1.5 }), lab('host-grotesk', 700, 0.16), ISERIF(), F('gochi-hand', 400, { lineH: 1.2, scale: 1.1 }), 'youngserif-hostgrotesk', 'retro serif'),
  aleo: ty(F('aleo', 700, { lineH: 1.06 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('aleo', 400, { italic: true, lineH: 1.1 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'aleo-albert', 'slab serif'),
  michroma: ty(F('michroma', 400, { lineH: 1.15, ls: 0.02, scale: 0.85 }), F('azeret-mono', 400, { lineH: 1.55, scale: 0.92 }), lab('azeret-mono', 500, 0.12), F('azeret-mono', 400, { italic: true, lineH: 1.3, scale: 0.92 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'michroma-azeret', 'tech display'),
  dela: ty(F('dela-gothic-one', 400, { lineH: 1.05, scale: 0.92 }), F('atkinson-hyperlegible', 400, { lineH: 1.5 }), lab('atkinson-hyperlegible', 700, 0.14), F('atkinson-hyperlegible', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'dela-atkinson', 'heavy display'),
  bowlby: ty(F('bowlby-one', 400, { lineH: 1.0, scale: 0.92 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 700, 0.16), F('hanken-grotesk', 500, { italic: true, lineH: 1.15 }), F('caveat-brush', 400, { lineH: 1.15, scale: 1.1 }), 'bowlby-hanken', 'chunky display'),
};
export function typesJ(k: Copy): Type { return TYPESJ[k.labels?.ty ?? ''] ?? TYPESJ.tight!; }
/** Resolved style for a W6-J layout. */
export function sj(c: Ctx, k: Copy): St { return { t: themeJ(c, k), y: typesJ(k), anim: k.labels?.anim === '1' }; }

/* ---------------- geometry ---------------- */
export interface GJ {
  W: number; H: number; u: number; M: number; w: number; cx: number; cy: number;
  /** landscape 16:9-ish (x-post, fb-event) */ wide: boolean;
  /** very wide (fb-cover) */ cover: boolean;
  /** 9:16 story */ story: boolean;
  /** square-ish */ sq: boolean;
  top: number; bot: number;
}
/** Geometry for every W6-J format; m = margin in u (u = 1 % of the short side). */
export function gj(c: Ctx, m = 7): GJ {
  const u = c.u, M = m * u, r = c.W / c.H;
  const story = r < 0.7, cover = r > 2.2, wide = r > 1.3, sq = !wide && !story;
  return { W: c.W, H: c.H, u, M, w: c.W - 2 * M, cx: c.W / 2, cy: c.H / 2, wide, cover, story, sq, top: story ? Math.max(M, c.H * 0.085) : M, bot: story ? c.H * 0.86 : c.H - M };
}
/** Value by format: square, landscape, story (cover falls back to landscape). */
export const bj = (g: GJ, sq: number, wd: number, st = sq) => (g.story ? st : g.wide ? wd : sq);

/* ---------------- copy helpers ---------------- */
export const lbl = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const parts = (v: string | undefined, sep = '|') => (v ?? '').split(sep).map((x) => x.trim());

/* ---------------- people ---------------- */
/** Drop-in circular avatar (always a placeholder frame: no real faces) with an optional ring. */
export function avatar(c: Ctx, x: number, y: number, D: number, o: { ring?: string; name?: string } = {}): Obj[] {
  const out: Obj[] = [];
  if (o.ring) out.push(c.ellipse(x - D * 0.06, y - D * 0.06, D * 1.12, D * 1.12, NONE, `${o.name ?? 'Avatar'} ring`, { stroke: { c: o.ring, w: Math.max(2, D * 0.03) } }));
  out.push(frame(c, x, y, D, D, 'circle', 'none', { name: o.name ?? 'Avatar photo' }));
  return out;
}
/** Byline: avatar + name + role (role under the name). Returns objects and bottom y. */
export function byline(c: Ctx, s: St, name: string | undefined, role: string | undefined, x: number, y: number, w: number, o: { D?: number; ink?: string; mut?: string; size?: number; ring?: string; noAvatar?: boolean } = {}): { objs: Obj[]; bottom: number } {
  if (!name) return { objs: [], bottom: y };
  const u = c.u, D = (o.D ?? 8) * u, size = o.size ?? 2.8;
  const objs: Obj[] = o.noAvatar ? [] : avatar(c, x, y, D, { ring: o.ring, name: 'Author photo' });
  const tx = o.noAvatar ? x : x + D + 2.2 * u;
  const n = tt(c, name, { x: tx, y, w: w - (tx - x), size, face: { ...s.y.b, weight: 700 }, color: o.ink ?? s.t.ink, name: 'Author name', lines: 1 });
  const r = tt(c, role, { x: tx, y: (n ? n.y + n.h : y) + 0.4 * u, w: w - (tx - x), size: Math.max(2.3, size * 0.82), face: s.y.b, color: o.mut ?? s.t.muted, name: 'Author role', lines: 1 });
  const th = (n?.h ?? 0) + (r ? r.h + 0.4 * u : 0);
  const dy = o.noAvatar ? 0 : Math.max(0, (D - th) / 2);
  for (const t of [n, r]) if (t) t.y = Math.round((t.y + dy) * 100) / 100;
  objs.push(...([n, r].filter(Boolean) as Obj[]));
  return { objs, bottom: Math.max(o.noAvatar ? 0 : y + D, (r ?? n)!.y + (r ?? n)!.h) };
}

/* ---------------- drawings (box space, original) ---------------- */
/** Our own quote mark: two drops (disc + curled tail), in a w x h box (w ~ 1.6 h). */
export function qmarkD(w: number, h: number): string {
  const one = (x0: number) => {
    const r = h * 0.3, cx = x0 + r, cy = h - r;
    return circ(cx, cy, r) + `M${n1(x0 + r * 0.05)} ${n1(cy - r * 0.1)}C${n1(x0 - r * 0.1)} ${n1(h * 0.28)} ${n1(x0 + r * 0.9)} ${n1(h * 0.02)} ${n1(x0 + r * 2.1)} 0L${n1(x0 + r * 2.15)} ${n1(h * 0.1)}C${n1(x0 + r * 1.3)} ${n1(h * 0.16)} ${n1(x0 + r * 0.8)} ${n1(h * 0.34)} ${n1(x0 + r * 1.0)} ${n1(cy - r * 0.6)}Z`;
  };
  return one(0) + one(w - h * 0.62);
}
/** Smooth polyline through points (catmull-rom to bezier) — open path for a stroke. */
export function smooth(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${n1(pts[0]![0])} ${n1(pts[0]![1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${n1(c1[0])} ${n1(c1[1])} ${n1(c2[0])} ${n1(c2[1])} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d;
}
/** Points for values (0..1) across a w x h box (y up). */
export const chartPts = (vals: number[], w: number, h: number): Pt[] => vals.map((v, i) => [(i / Math.max(1, vals.length - 1)) * w, h - v * h]);
/** Closed area under a smooth curve. */
export const areaD = (pts: Pt[], w: number, h: number) => smooth(pts) + `L${n1(w)} ${n1(h)}L0 ${n1(h)}Z`;
/** Thick smooth stroke as a filled ribbon (engines render fills more reliably than open strokes). */
export function ribbon(pts: Pt[], t: number): string {
  const top = pts.map(([x, y]) => [x, y - t / 2] as Pt), bot = pts.map(([x, y]) => [x, y + t / 2] as Pt).reverse();
  return poly([...top, ...bot]);
}
/** Right arrow (shaft + head) in a w x h box. */
export const arrowD = (w: number, h: number, t = 0.28) => poly([[0, h * (0.5 - t / 2)], [w - h * 0.55, h * (0.5 - t / 2)], [w - h * 0.55, 0], [w, h / 2], [w - h * 0.55, h], [w - h * 0.55, h * (0.5 + t / 2)], [0, h * (0.5 + t / 2)]]);
/** Chevron (>) outline in a w x h box. */
export const chevD = (w: number, h: number, t: number) => poly([[0, 0], [t, 0], [w, h / 2], [t, h], [0, h], [w - t, h / 2]]);
/** Stamp perforation: dots along every edge of a w x h box (paint in the background colour on top of the stamp). */
export function perfD(w: number, h: number, r: number, step: number): string {
  let d = '';
  for (let x = step / 2; x < w; x += step) d += circ(x, 0, r) + circ(x, h, r);
  for (let y = step / 2; y < h; y += step) d += circ(0, y, r) + circ(w, y, r);
  return d;
}
/** Concentric squares (outline bands) in a D box. */
export function squaresD(D: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const o = (i * D) / (2 * n), s = D - 2 * o;
    d += rr(o, o, s, s, 0) + `M${n1(o + t)} ${n1(o + t)}V${n1(o + s - t)}H${n1(o + s - t)}V${n1(o + t)}Z`;
  }
  return d;
}
/** Grid lines (hairlines) in a w x h box: cols x rows cells. */
export function gridD(w: number, h: number, cols: number, rows: number, t: number): string {
  let d = '';
  for (let i = 0; i <= cols; i++) d += rr((i * (w - t)) / cols, 0, t, h, 0);
  for (let j = 0; j <= rows; j++) d += rr(0, (j * (h - t)) / rows, w, t, 0);
  return d;
}
/** Sun burst of thin rays from the centre bottom of a w x h box (fan). */
export function fanD(w: number, h: number, n: number, k = 0.45): string {
  let d = '';
  const R = Math.hypot(w / 2, h) * 1.05;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = a0 + (Math.PI / n) * k;
    d += poly([[w / 2, h], [w / 2 + Math.cos(a0) * R, h + Math.sin(a0) * R], [w / 2 + Math.cos(a1) * R, h + Math.sin(a1) * R]]);
  }
  return d;
}
/** Rolling hills: layered sine ridge filled to the bottom of a w x h box. */
export function hillD(w: number, h: number, amp: number, k: number, ph: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const x = (i / 40) * w; pts.push([x, amp + Math.sin((i / 40) * Math.PI * 2 * k + ph) * amp * 0.8 + Math.sin((i / 40) * Math.PI * 5 * k + ph * 2) * amp * 0.2]); }
  return poly([...pts, [w, h], [0, h]]);
}

/* ---------------- UI chrome ---------------- */
/** Window / browser chrome: rounded panel + top bar + three dots. Returns [panel, bar, dots] and content top. */
export function win(c: Ctx, x: number, y: number, w: number, h: number, bg: string, bar: string, dot: string, name = 'Window'): { objs: Obj[]; top: number } {
  const u = c.u, bh = Math.max(3.4 * u, h * 0.08), r = 1.6 * u;
  const p = c.rect(x, y, w, h, bg, `${name} panel`, { radius: r, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  const b = c.path(x, y, w, bh, `M0 ${n1(bh)}V${n1(r)}Q0 0 ${n1(r)} 0H${n1(w - r)}Q${n1(w)} 0 ${n1(w)} ${n1(r)}V${n1(bh)}Z`, bar, `${name} bar`);
  const dr = bh * 0.14;
  const dd = circ(bh * 0.5, bh / 2, dr) + circ(bh * 0.5 + dr * 3.2, bh / 2, dr) + circ(bh * 0.5 + dr * 6.4, bh / 2, dr);
  const dts = c.path(x, y, bh * 0.5 + dr * 7.4, bh, dd, dot, `${name} buttons`);
  return { objs: [p, b, dts], top: y + bh };
}
/* ---------------- rich text ---------------- */
/**
 * Text with *accent* segments (asterisks mark runs set in the accent colour and, when given, the accent face —
 * e.g. an italic serif inside a grotesk headline). Run sizes are not set so fitting still scales every run.
 */
export function rich(c: Ctx, s: string | undefined, o: TOpt, acc: { color: string; face?: Face }): TextObj | null {
  if (!s) return null;
  const segs = s.split('*');
  const runs = segs
    .map((x, i) => (i % 2 ? { text: x, fill: acc.color, ...(acc.face ? { font: acc.face.font, weight: acc.face.weight, ...(acc.face.italic ? { italic: true } : {}) } : {}) } : { text: x }))
    .filter((r) => r.text);
  return c.text(segs.join(''), { x: o.x, y: o.y, w: o.w, size: o.size * c.u, face: o.face, color: o.color, name: o.name, align: o.align ?? 'left', maxLines: o.lines ?? 3, ...(o.maxH ? { maxH: o.maxH } : {}), runs, ...(o.extra ? { extra: o.extra } : {}) });
}
/** A fill colour on which white or near-black small text reaches 4.6:1 (darkens mid-tones like coral when needed). */
export function deep(col: string): string {
  const best = (x: string) => Math.max(contrast('#ffffff', x), contrast('#141210', x));
  let x = col;
  for (let i = 0; i < 12 && best(x) < 4.6; i++) x = mix(x, '#000000', 0.08);
  return x;
}
/** Bottom of an object (or fallback). */
export const bt = (o: Obj | null | undefined, d: number) => (o ? o.y + o.h : d);
/** Plain text of a rich string. */
export const plain = (s: string | undefined) => (s ?? '').replace(/\*/g, '');

/** Text line with a pill behind it (badge). Returns [shape, text] or []. */
export function badge(c: Ctx, s: St, label: string | undefined, x: number, y: number, o: { bg?: string; color?: string; anchor?: 'left' | 'center' | 'right'; size?: number; outline?: boolean; face?: Face; radius?: number; name?: string } = {}): Obj[] {
  if (!label) return [];
  const u = c.u, size = o.size ?? 2.3;
  const bg = o.bg ?? s.t.accent;
  const col = o.color ?? (o.outline ? push(bg, s.t.bg) : contrast('#ffffff', bg) >= contrast('#141210', bg) ? '#ffffff' : '#141210');
  const t = tt(c, label, { x: 0, y: 0, w: c.W * 0.8, size, face: o.face ?? s.y.l, color: col, name: o.name ?? 'Badge text', align: 'center', lines: 1 })!;
  c.hug(t);
  const padX = size * 0.9 * u, padY = size * 0.45 * u;
  const w = t.w + padX * 2, h = t.h + padY * 2;
  const x0 = o.anchor === 'center' ? x - w / 2 : o.anchor === 'right' ? x - w : x;
  const r = c.rect(x0, y, w, h, o.outline ? NONE : bg, `${o.name ?? 'Badge'} shape`, { radius: o.radius ?? h / 2, ...(o.outline ? { stroke: { c: bg, w: Math.max(2, 0.18 * u) } } : {}) });
  t.x = Math.round((x0 + padX) * 100) / 100;
  t.y = Math.round((y + padY) * 100) / 100;
  c.front(t);
  return [r, t];
}
/** Width + height of a badge before placing (for right-aligned rows). */
export const bottomOf = (objs: (Obj | null | undefined)[]) => Math.max(0, ...objs.filter(Boolean).map((o) => o!.y + o!.h));
/** Move a text to sit vertically centred on y. */
export const vc = (t: TextObj | null, cy: number) => { if (t) t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/** Tint (alpha) of the accent for panels. */
export const tint = (col: string, a: number) => withAlpha(col, a);
/** Simple shape helper name used by a few layouts. */
export type Shape = ShapeObj;
