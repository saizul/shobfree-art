/**
 * W6-G helpers (YouTube thumbnails, channel banners, podcast covers, 16:9 videos). NOT a layout module: never spread
 * into LAYOUTS. Re-uses the W6-A kit read-only (themes, type systems, text stack, buttons, grain, mesh, `end()` motion
 * guard) and the W5-P geometry kit (as `P`), and adds: extra channel-art themes and type systems, a merged theme
 * resolver (`sg`), fitted punch titles with highlight bars, scrims for text over photos, drop-in people frames and a
 * few original drawings (studio mic, stopwatch, candles, equaliser, emblem, polaroid, editor window).
 * Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES, TYPES, F, rr, withAlpha, contrast, mix, push, frame, E, an, type Theme, type Type, type St } from './w6a-kit.ts';
import * as P from './w5p-kit.ts';

export * from './w6a-kit.ts';
export { P };

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/* ---------------- themes (W6-A themes + channel-art extras) ---------------- */
export const G6THEMES: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...THEMES,
  ember: { t: th(true, '#160d0a', '#24130d', '#2a1710', '#fff3ea', '#e0c4b4', '#ff6b2c', '#160d0a', '#ffb648'), pal: 'crimson', words: ['black', 'orange', 'ember'], mood: 'fiery' },
  neon: { t: th(true, '#0a0a1f', '#14123a', '#17153f', '#f4f6ff', '#b9bfe6', '#38f0ff', '#0a0a1f', '#ff3dbb'), pal: 'dusk', words: ['dark blue', 'cyan', 'neon pink'], mood: 'electric' },
  press: { t: th(false, '#f4efe6', '#e9e1d2', '#fffdf8', '#16130f', '#4f483e', '#c8102e', '#ffffff', '#16130f'), pal: 'paper', words: ['cream', 'red', 'black'], mood: 'editorial' },
  midnight: { t: th(true, '#0b1220', '#121b2e', '#16213a', '#eef3ff', '#a9b6d0', '#7aa2ff', '#0b1220', '#ffcf5c'), pal: 'midnight', words: ['midnight blue', 'periwinkle'], mood: 'focused' },
  lemon: { t: th(false, '#ffe94d', '#ffdf1f', '#fff6b8', '#121212', '#3b3610', '#121212', '#ffe94d', '#ff4f2e'), pal: 'sunshine', words: ['yellow', 'black'], mood: 'loud' },
  jade: { t: th(true, '#0c2925', '#113631', '#143b35', '#eefaf5', '#a8cfc4', '#5fe0b4', '#0c2925', '#f6c76b'), pal: 'emerald', words: ['jade', 'dark green', 'mint'], mood: 'fresh' },
  crimson: { t: th(true, '#5b0d16', '#6e121d', '#741621', '#fff2ee', '#f0c9c4', '#ffd166', '#3d0810', '#ff8a7a'), pal: 'crimson', words: ['crimson', 'red', 'gold'], mood: 'dramatic' },
  paperblue: { t: th(false, '#f1f3f6', '#e3e8ef', '#ffffff', '#0f1b2d', '#43526a', '#1d4ed8', '#ffffff', '#f59e0b'), pal: 'sky', words: ['white', 'blue', 'amber'], mood: 'clear' },
};
export function theme6(k: Copy, c: Ctx): Theme {
  const id = k.labels?.th;
  if (id && G6THEMES[id]) return G6THEMES[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
}

/* ---------------- type systems (W6-A types + display faces for thumbnails) ---------------- */
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.16): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
export const G6TYPES: Record<string, Type> = {
  ...TYPES,
  bebas: ty(F('bebas-neue', 400, { lineH: 0.92, ls: 0.01, scale: 1.25 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.14), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'bebas-inter', 'condensed display'),
  anton: ty(F('anton', 400, { lineH: 1.0, scale: 1.05 }), F('roboto', 400, { lineH: 1.5 }), lab('roboto-condensed', 700, 0.12), F('roboto', 500, { italic: true, lineH: 1.2 }), F('permanent-marker', 400, { lineH: 1.05 }), 'anton-roboto', 'impact display'),
  oswald: ty(F('oswald', 700, { lineH: 1.0, scale: 1.08 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('source-sans-3', 700, 0.16), F('source-serif-4', 400, { italic: true, lineH: 1.2 }), F('kaushan-script', 400, { lineH: 1.15 }), 'oswald-sourcesans', 'condensed sans'),
  cinzel: ty(F('cinzel', 700, { lineH: 1.08, ls: 0.05 }), F('eb-garamond', 400, { lineH: 1.45 }), lab('cinzel', 400, 0.22), F('cormorant-garamond', 500, { italic: true, lineH: 1.04, scale: 1.12 }), F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }), 'cinzel-garamond', 'roman capitals'),
  play: ty(F('playfair-display', 900, { lineH: 1.0, ls: -0.01 }), F('lato', 400, { lineH: 1.5 }), lab('lato', 700, 0.2), F('playfair-display', 400, { italic: true, lineH: 1.06 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), 'playfair-lato', 'high contrast serif'),
  russo: ty(F('russo-one', 400, { lineH: 1.02 }), F('exo-2', 400, { lineH: 1.45 }), lab('orbitron', 700, 0.12), F('exo-2', 600, { italic: true, lineH: 1.1 }), F('permanent-marker', 400, { lineH: 1.05 }), 'grotesk-plex', 'gaming sans'),
  bungee: ty(F('bungee', 400, { lineH: 1.02 }), F('rubik', 400, { lineH: 1.45 }), lab('rubik', 700, 0.14), F('rubik', 500, { italic: true, lineH: 1.15 }), F('pacifico', 400, { lineH: 1.25 }), 'alfa-worksans', 'chunky display'),
  mont: ty(F('montserrat', 900, { lineH: 1.0, ls: -0.02 }), F('open-sans', 400, { lineH: 1.5 }), lab('montserrat', 700, 0.18), F('montserrat', 500, { italic: true, lineH: 1.15 }), F('dancing-script', 700, { lineH: 1.1 }), 'montserrat-opensans', 'bold geometric'),
  poppins: ty(F('poppins', 800, { lineH: 1.04, ls: -0.02 }), F('dm-sans', 400, { lineH: 1.5 }), lab('poppins', 600, 0.14), F('poppins', 500, { italic: true, lineH: 1.15 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'poppins-dmsans', 'friendly sans'),
  alfa: ty(F('alfa-slab-one', 400, { lineH: 1.04 }), F('work-sans', 400, { lineH: 1.5 }), lab('work-sans', 700, 0.18), F('bitter', 400, { italic: true, lineH: 1.2 }), F('pacifico', 400, { lineH: 1.25 }), 'alfa-worksans', 'slab serif'),
  titan: ty(F('titan-one', 400, { lineH: 1.04 }), F('nunito', 500, { lineH: 1.5 }), lab('nunito', 800, 0.14), F('nunito', 600, { italic: true, lineH: 1.2 }), F('chewy', 400, { lineH: 1.05 }), 'fredoka-nunito', 'rounded display'),
  marker: ty(F('permanent-marker', 400, { lineH: 1.06 }), F('karla', 400, { lineH: 1.5 }), lab('karla', 700, 0.18), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), F('rock-salt', 400, { lineH: 1.3, scale: 0.85 }), 'alfa-worksans', 'hand marker'),
  fjalla: ty(F('fjalla-one', 400, { lineH: 1.04, scale: 1.05 }), F('cabin', 400, { lineH: 1.5 }), lab('cabin', 700, 0.16), F('crimson-text', 400, { italic: true, lineH: 1.1 }), F('satisfy', 400, { lineH: 1.15, scale: 1.1 }), 'oswald-sourcesans', 'news condensed'),
};
export function sg(c: Ctx, k: Copy): St {
  return { t: theme6(k, c), y: G6TYPES[k.labels?.ty ?? ''] ?? G6TYPES.manrope!, anim: k.labels?.anim === '1' };
}

/* ---------------- small helpers ---------------- */
export const lab6 = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim()).filter(Boolean);
/** Readable colour on bg (pref when it passes). */
export function rd6(bg: string, pref: string, min = 4.5): string {
  if (contrast(pref, bg) >= min) return pref;
  return contrast('#ffffff', bg) >= contrast('#121212', bg) ? '#ffffff' : '#121212';
}
/** Accent usable as large text (3:1) on bg. */
export const acc3 = (s: St, bg?: string) => push(s.t.accent, bg ?? s.t.bg, 3);
export const lin2 = (a: string, b: string, angle = 90, ao = 0, bo = 1): Fill => ({ t: 'linear', angle, stops: [{ o: ao, c: a }, { o: bo, c: b }] });
/** Solid → transparent scrim (angle 90 = left solid → right clear). */
export function scrim(c: Ctx, x: number, y: number, w: number, h: number, col: string, angle = 90, a0 = 1, from = 0.35, name = 'Scrim'): ShapeObj {
  return c.rect(x, y, w, h, { t: 'linear', angle, stops: [{ o: 0, c: withAlpha(col, a0) }, { o: from, c: withAlpha(col, a0) }, { o: 1, c: withAlpha(col, 0) }] }, name);
}
/** Photo hint i from labels.ph (comma list). */
export const hint = (k: Copy, i = 0) => {
  const l = (k.labels?.ph ?? '').split(',').map((x) => x.trim()).filter(Boolean);
  return l[i] ?? l[0];
};
/** Photo or drop-in frame (with optional rotation). */
export function shot6(c: Ctx, k: Copy, i: number, x: number, y: number, w: number, h: number, shape = 'rect', o: { rot?: number; radius?: number; name?: string; stroke?: { c: string; w: number }; shadow?: boolean; mask?: string } = {}): Obj {
  const ob = frame(c, x, y, w, h, shape, hint(k, i), { ...(o.rot ? { rot: o.rot } : {}), ...(o.radius ? { radius: o.radius } : {}), ...(o.name ? { name: o.name } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.shadow ? { shadow: true } : {}) });
  if (o.mask) ob.mask = { d: o.mask };
  if (o.radius && ob.type === 'image') (ob as { radius?: number }).radius = Math.round(o.radius);
  return ob;
}
/** Empty drop-in frame for a person (no faces shipped). */
export function face6(c: Ctx, x: number, y: number, w: number, h: number, shape = 'rounded', o: { rot?: number; stroke?: { c: string; w: number }; name?: string; mask?: string; radius?: number } = {}): Obj {
  const ob = frame(c, x, y, w, h, shape, 'none', { name: o.name ?? 'Your photo frame', ...(o.rot ? { rot: o.rot } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.radius ? { radius: o.radius } : {}) });
  if (o.mask) ob.mask = { d: o.mask };
  return ob;
}
/** Full-bleed photo (or theme gradient fallback). */
export function bleed6(c: Ctx, k: Copy, i: number, x: number, y: number, w: number, h: number, fb: [string, string], o: { gray?: boolean; filters?: Record<string, number | boolean> } = {}): Obj {
  const im = c.photoBg(x, y, w, h, hint(k, i), { ...(o.gray ? { filters: { grayscale: true, contrast: 0.12 } } : o.filters ? { filters: o.filters } : {}) } as never);
  if (im) return im;
  return c.rect(x, y, w, h, lin2(fb[0], fb[1], 140), 'Photo fallback');
}

/* ---------------- titles ---------------- */
export interface BigOpts { size: number; color: string; mark?: string; face?: Face; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number; upper?: boolean; shadow?: { c: string; x: number; y: number; blur: number }; stroke?: { c: string; w: number }; scales?: number[]; name?: string; lineH?: number; lines?: number }
/** Punch title ('|' = line, '*x*' = accent run) fitted into [y0, y1]. */
export function big(c: Ctx, s: string | undefined, x: number, y0: number, w: number, y1: number, o: BigOpts) {
  return P.punch(c, s, x, y0, w, y1, {
    size: o.size * c.u, color: o.color, ...(o.mark ? { mark: o.mark } : {}), ...(o.face ? { face: o.face } : {}), align: o.align ?? 'left', anchor: o.anchor ?? 'middle',
    gap: o.gap ?? 0.4, ...(o.upper ? { upper: true } : {}), ...(o.shadow ? { shadow: o.shadow } : {}), ...(o.stroke ? { stroke: o.stroke as never } : {}), ...(o.scales ? { scales: o.scales } : {}), ...(o.name ? { name: o.name } : {}), lineH: o.lineH ?? 1.0, ...(o.lines ? { maxLines: o.lines } : {}),
  });
}
/** Box behind one line of a punch title (highlight bar); text stays on top. */
export function barBehind(c: Ctx, t: TextObj | undefined, fill: string, padX = 1, padY = 0.15, name = 'Highlight bar', rot = 0): ShapeObj | null {
  if (!t) return null;
  c.hug(t, 1);
  const u = c.u;
  const r = c.rect(t.x - padX * u, t.y - padY * u, t.w + 2 * padX * u, t.h + 2 * padY * u, fill, name, rot ? { rot } : {});
  c.drop(r);
  c.page.objects.splice(c.page.objects.indexOf(t), 0, r);
  return r;
}
/** Chip with readable text (W5-P chip). */
export const chip6 = (c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, o: { anchor?: 'left' | 'center' | 'right'; face?: Face; name?: string; fg?: string; radius?: number; stroke?: { c: string; w: number }; upper?: boolean } = {}) =>
  s ? P.chip(c, s, x, y, size * c.u, bg, o.fg ?? rd6(bg, '#ffffff'), { anchor: o.anchor ?? 'left', ...(o.face ? { face: o.face } : {}), name: o.name ?? 'Label', ...(o.radius !== undefined ? { radius: o.radius * c.u } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.upper ? { upper: true } : {}) }) : null;
/** Plain text in u. */
export function tx6(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, face: Face, o: { name?: string; align?: 'left' | 'center' | 'right'; lines?: number; ls?: number; extra?: Partial<TextObj>; maxH?: number } = {}): TextObj | null {
  if (!s) return null;
  return c.text(s, { x, y, w, size: size * c.u, color, face, name: o.name ?? 'Text', align: o.align ?? 'left', maxLines: o.lines ?? 2, ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
/** Vertical centre of a text at cy. */
export const vmid = (t: TextObj | null, cy: number) => { if (t) t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };

/* ---------------- drawings (box coordinates) ---------------- */
/** Studio microphone (capsule with grille slots, yoke, stand) in a w × h box → [body, grille slots, metal]. */
export function micD(w: number, h: number): [string, string, string] {
  const cw = w * 0.46, cx = (w - cw) / 2, ch = h * 0.52, r = cw / 2;
  const body = rr(cx, 0, cw, ch, r);
  let slots = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const y = r * 0.55 + (i * (ch - r * 1.1)) / (n - 1);
    slots += rr(cx + cw * 0.16, y, cw * 0.68, h * 0.012, h * 0.006);
  }
  const t = w * 0.05;
  const yoke = `M${n1(cx - t * 1.6)} ${n1(ch * 0.45)}V${n1(ch * 0.62)}A${n1(r + t * 1.6)} ${n1(r + t * 1.6)} 0 0 0 ${n1(w - cx + t * 1.6)} ${n1(ch * 0.62)}V${n1(ch * 0.45)}H${n1(w - cx)}V${n1(ch * 0.62)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(cx)} ${n1(ch * 0.62)}V${n1(ch * 0.45)}Z`;
  const stem = rr(w / 2 - t / 2, ch + r * 0.3, t, h * 0.3, t * 0.2);
  const base = rr(w * 0.22, h * 0.95, w * 0.56, h * 0.05, h * 0.025);
  return [body, slots, yoke + stem + base];
}
/** Stopwatch ring + ticks + crown in an s box → [ring, ticks, crown]. */
export function watchD(s: number): [string, string, string] {
  const R = s * 0.42, cx = s / 2, cy = s * 0.55;
  const ring = P.ringD(cx, cy, R, s * 0.045);
  let ticks = '';
  for (let i = 0; i < 60; i += 5) {
    const a = (i / 60) * Math.PI * 2, L = i % 15 === 0 ? s * 0.06 : s * 0.035, t = s * 0.012;
    const p0: P.Pt = [cx + Math.sin(a) * (R - s * 0.07), cy - Math.cos(a) * (R - s * 0.07)];
    const p1: P.Pt = [cx + Math.sin(a) * (R - s * 0.07 - L), cy - Math.cos(a) * (R - s * 0.07 - L)];
    ticks += P.thick([p0, p1], t);
  }
  const crown = rr(cx - s * 0.05, s * 0.04, s * 0.1, s * 0.07, s * 0.015) + rr(cx - s * 0.018, s * 0.1, s * 0.036, s * 0.05, 0);
  return [ring, ticks, crown];
}
/** Candlestick series: returns [up candles, down candles] for values (0..1, top = 1) in a w × h box. */
export function candlesD(w: number, h: number, vals: [number, number, number, number][]): [string, string] {
  let up = '', down = '';
  const n = vals.length, step = w / n, bw = step * 0.56;
  vals.forEach(([o, c0, hi, lo], i) => {
    const x = i * step + (step - bw) / 2, y = (v: number) => h * (1 - v);
    const top = y(Math.max(o, c0)), bot = y(Math.min(o, c0));
    const d = rr(x, top, bw, Math.max(2, bot - top), bw * 0.08) + rr(x + bw / 2 - bw * 0.06, y(hi), bw * 0.12, y(lo) - y(hi), 0);
    if (c0 >= o) up += d; else down += d;
  });
  return [up, down];
}
/** Equaliser bars (symmetric around the middle line) in a w × h box. */
export function eqD(w: number, h: number, n: number, r: () => number, gap = 0.38): string {
  let d = '';
  const step = w / n, bw = step * (1 - gap);
  for (let i = 0; i < n; i++) {
    const env = 0.25 + 0.75 * Math.sin((i / (n - 1)) * Math.PI);
    const bh = Math.max(bw, h * env * (0.35 + r() * 0.65));
    d += rr(i * step + (step - bw) / 2, (h - bh) / 2, bw, bh, bw / 2);
  }
  return d;
}
/** Star polygon centred in an s box. */
export const star6 = (s: number, inner = 0.45) => P.starD(s, inner);
/** Window chrome: rounded window with title bar → [window, bar]. */
export function windowD(w: number, h: number, r: number, bar: number): [string, string] {
  return [rr(0, 0, w, h, r), `M0 ${n1(r)}Q0 0 ${n1(r)} 0H${n1(w - r)}Q${n1(w)} 0 ${n1(w)} ${n1(r)}V${n1(bar)}H0Z`];
}
/** Laurel / wheat spray for emblems (pairs of leaves along an arc). */
export const laurel = (D: number, R: number, a0: number, a1: number, n: number, s: number) => {
  // re-use the W5-O sprig arc via the W6-A re-export chain
  return sprigArc6(D, R, a0, a1, n, s);
};
function sprigArc6(D: number, R: number, a0: number, a1: number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    const cx = D / 2 + Math.sin(a) * R, cy = D / 2 - Math.cos(a) * R;
    d += P.pp(P.ellPts(cx, cy, s * 0.2, s * 0.5, a + 0.6, 16));
  }
  return d;
}
/** Animate a list with a stagger (enter preset, start, step). */
export function stag(objs: (Obj | Obj[] | null | undefined)[], type: string, start: number, step: number, ms = 600) {
  objs.forEach((o, i) => { if (o) an(o, E(type, start + i * step, ms)); });
}
export { mix };
