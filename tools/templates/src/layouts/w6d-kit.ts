/**
 * W6-D helpers (NOT a layout module, never spread into LAYOUTS): tones (own contrast-checked document palettes picked
 * with `labels.tone`), type systems (`labels.type`), text shorthands, fitted resume columns, section heads, resume /
 * letter / card blocks, drop-in portrait frames, geometry and the optional motion pass (`labels.anim = '1'`).
 * Everything here was written for ShobFree Art.
 */
import type { Fill, ImageObj, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { vstack } from '../kit.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { an, E, done } from './w5a-kit.ts';

export { mix, withAlpha, contrast };

/* ---------------- tones ---------------- */
export interface Tone {
  dark?: boolean;
  bg: string; paper: string; ink: string; mut: string; acc: string;
  fill: string; onFill: string; soft: string; line: string;
  deep: string; onDeep: string; mutDeep: string; accDeep: string;
}
const tn = (a: string): Tone => {
  const [bg, paper, ink, mut, acc, fill, onFill, soft, line, deep, onDeep, mutDeep, accDeep, dark] = a.split(' ');
  return { bg: bg!, paper: paper!, ink: ink!, mut: mut!, acc: acc!, fill: fill!, onFill: onFill!, soft: soft!, line: line!, deep: deep!, onDeep: onDeep!, mutDeep: mutDeep!, accDeep: accDeep!, ...(dark ? { dark: true } : {}) };
};
// bg paper ink mut acc fill onFill soft line deep onDeep mutDeep accDeep [dark]
export const TONES: Record<string, Tone> = {
  navy: tn('#fbf9f4 #ffffff #14213d #4a5568 #85601f #14213d #ffffff #f1ece1 #ddd5c4 #14213d #ffffff #c9d1e3 #dcb873'),
  sage: tn('#f5f6f0 #ffffff #1e2b23 #4b5a50 #3f6450 #3f6450 #ffffff #e6eadf #cfd6c6 #24382c #f4f1e8 #c4d2c4 #d8c38e'),
  clay: tn('#f8f2eb #fffdf9 #2b1d16 #5e4a3e #94431f #a34c23 #ffffff #efe3d6 #e0cfbd #4a2618 #fbf3ea #e3c9b6 #f0b38a'),
  redline: tn('#ffffff #ffffff #111111 #4d4d4d #c0262a #d0302c #ffffff #f3f3f1 #dddddd #111111 #ffffff #bdbdbd #ff7a6e'),
  cobalt: tn('#ffffff #ffffff #0f1b3d #4a5470 #2340c4 #2547d0 #ffffff #eef1fb #d7ddf0 #101c4a #ffffff #bcc6ea #9db8ff'),
  plum: tn('#fbf7f9 #ffffff #2a1426 #5c4458 #86356a #86356a #ffffff #f2e8ee #e3d2dc #3a1632 #fff7fb #e2c6d8 #f3a9d0'),
  forest: tn('#f6f4ec #fffef9 #17261f #4b564f #6a5016 #1d3a2e #f6f1e2 #ebe7d8 #d6d0bc #1d3a2e #f6f1e2 #c5d3c8 #d9b863'),
  teal: tn('#f4f9f9 #ffffff #0f2a2d #46605f #0a6767 #0c7372 #ffffff #e1efee #c9dedd #0c3a3d #ffffff #b8d6d4 #7fe0d6'),
  lime: tn('#f4f4ef #ffffff #18181b #4a4a50 #3d5e11 #c6f432 #18181b #e9e9e2 #d4d4cc #18181b #fafafa #c4c4cc #c6f432'),
  blush: tn('#fdf7f5 #ffffff #3b2422 #6a4f4b #994050 #ecd0cb #3b2422 #f6e6e2 #ead5d0 #5e2a33 #fff5f3 #ecc9cd #f6b8c0'),
  espresso: tn('#f3ece2 #fbf7f1 #2d211a #5b4a3e #7a5131 #2d211a #f3ece2 #e8dccd #d8c8b4 #2d211a #f6efe5 #d4c3ae #d9a876'),
  slate: tn('#f6f8fb #ffffff #1d2433 #4b5568 #325586 #325586 #ffffff #e8edf4 #d3dae5 #1f2b40 #ffffff #c0cadb #9cc0f0'),
  tangerine: tn('#fffaf3 #ffffff #231a14 #5c4c40 #b23a09 #f97316 #231a14 #fdebd8 #f0dcc6 #231a14 #fffaf3 #d9c8b8 #ff9a4d'),
  lilac: tn('#f7f5ff #ffffff #1f1640 #514a6e #5236c4 #5d3df0 #ffffff #ebe6ff #dad3f5 #1f1640 #ffffff #c9c0ef #b8a8ff'),
  bordeaux: tn('#fbf7f4 #ffffff #2a1215 #5d4447 #8c1c2c #8c1c2c #ffffff #f3e7e3 #e6d3cf #4a0f18 #fff6f2 #e8c2c4 #e9b66f'),
  graphite: tn('#ffffff #ffffff #1a1a1a #525252 #3d3d3d #262626 #ffffff #f2f2f2 #dcdcdc #262626 #ffffff #c8c8c8 #e5e5e5'),
  harbor: tn('#fdfbf5 #ffffff #0b2533 #425866 #0b4f6c #e9b949 #0b2533 #f4eedc #e3dcc6 #0b2533 #ffffff #b9cbd5 #e9b949'),
  noir: tn('#111113 #1b1b1f #f4f2ec #bdb8ad #d9bf86 #d9bf86 #111113 #1f1f24 #3a3a40 #070708 #f4f2ec #bdb8ad #d9bf86 1'),
  midnight: tn('#0f1626 #172036 #f2f4f8 #b6c0d4 #e2c27d #e2c27d #0f1626 #1a2440 #2f3a55 #0a0f1c #f2f4f8 #b6c0d4 #e2c27d 1'),
  emerald: tn('#0f2a22 #143529 #f2efe4 #bccdbf #d4b06a #d4b06a #0f2a22 #173a2e #2e5244 #0a1f19 #f2efe4 #bccdbf #d4b06a 1'),
  oxblood: tn('#2a0d12 #3a141b #fbf1ea #e0c2c0 #e7b98a #e7b98a #2a0d12 #3a141b #5a2a31 #1c070b #fbf1ea #e0c2c0 #e7b98a 1'),
};
export const TONE_WORDS: Record<string, string[]> = {
  navy: ['navy', 'ivory', 'gold'], sage: ['sage green', 'cream'], clay: ['terracotta', 'rust', 'cream'], redline: ['red', 'black and white'],
  cobalt: ['cobalt blue', 'blue', 'white'], plum: ['plum', 'mauve'], forest: ['forest green', 'gold'], teal: ['teal', 'aqua'],
  lime: ['lime green', 'charcoal', 'neon'], blush: ['blush pink', 'rose'], espresso: ['brown', 'beige', 'coffee'], slate: ['slate blue', 'grey blue'],
  tangerine: ['orange', 'tangerine'], lilac: ['purple', 'violet', 'lilac'], bordeaux: ['burgundy', 'wine red'], graphite: ['black and white', 'monochrome', 'grey'],
  harbor: ['navy', 'mustard yellow'], noir: ['black', 'gold'], midnight: ['midnight blue', 'gold'], emerald: ['emerald green', 'gold'], oxblood: ['oxblood', 'maroon', 'copper'],
};

/* ---------------- type systems ---------------- */
export interface TypeSys { hf: Face; bf: Face; bb: Face; lf: Face; nf: Face; sf: Face }
const ty = (h: Face, b: Face, l: Partial<Face> = {}, n?: Face, s?: Face): TypeSys => ({
  hf: h, bf: b, bb: { ...b, weight: 700, lineH: 1.3 }, lf: { ...b, weight: 700, ls: 0.16, upper: true, lineH: 1.25, ...l }, nf: n ?? h,
  sf: s ?? { font: 'allura', weight: 400, lineH: 1.1, scale: 1.3 },
});
export const TYPES: Record<string, TypeSys> = {
  bodoni: ty({ font: 'bodoni-moda', weight: 500, lineH: 1.04, ls: -0.01 }, { font: 'figtree', weight: 400, lineH: 1.5 }),
  prata: ty({ font: 'prata', weight: 400, lineH: 1.12 }, { font: 'manrope', weight: 400, lineH: 1.5 }, { ls: 0.18 }, undefined, { font: 'alex-brush', weight: 400, lineH: 1.1, scale: 1.3 }),
  yeseva: ty({ font: 'yeseva-one', weight: 400, lineH: 1.1 }, { font: 'karla', weight: 400, lineH: 1.5 }),
  spectral: ty({ font: 'spectral', weight: 500, lineH: 1.08 }, { font: 'public-sans', weight: 400, lineH: 1.5 }, {}, undefined, { font: 'parisienne', weight: 400, lineH: 1.15, scale: 1.25 }),
  cormorant: ty({ font: 'cormorant-garamond', weight: 500, lineH: 1.0, scale: 1.15 }, { font: 'jost', weight: 400, lineH: 1.5 }, { ls: 0.2 }, undefined, { font: 'pinyon-script', weight: 400, lineH: 1.15, scale: 1.25 }),
  sora: ty({ font: 'sora', weight: 700, lineH: 1.04, ls: -0.02 }, { font: 'inter', weight: 400, lineH: 1.5 }, { ls: 0.12 }),
  urbanist: ty({ font: 'urbanist', weight: 800, lineH: 1.02, ls: -0.01 }, { font: 'nunito-sans', weight: 400, lineH: 1.5 }),
  archivo: ty({ font: 'archivo-black', weight: 400, lineH: 1.0, ls: -0.01 }, { font: 'archivo', weight: 400, lineH: 1.5 }, { ls: 0.1 }),
  barlowc: ty({ font: 'barlow-condensed', weight: 700, lineH: 0.98, upper: true, scale: 1.12 }, { font: 'barlow', weight: 400, lineH: 1.5 }, { font: 'barlow-condensed', ls: 0.12, scale: 1.12 }),
  libre: ty({ font: 'libre-baskerville', weight: 700, lineH: 1.15, scale: 0.94 }, { font: 'source-sans-3', weight: 400, lineH: 1.5, scale: 1.04 }, {}, undefined, { font: 'homemade-apple', weight: 400, lineH: 1.4, scale: 0.85 }),
  vollkorn: ty({ font: 'vollkorn', weight: 700, lineH: 1.08 }, { font: 'fira-sans', weight: 400, lineH: 1.5 }),
  mono: ty({ font: 'space-grotesk', weight: 700, lineH: 1.02, ls: -0.02 }, { font: 'ibm-plex-sans', weight: 400, lineH: 1.5 }, { font: 'jetbrains-mono', weight: 500, ls: 0.06 }, { font: 'jetbrains-mono', weight: 700, lineH: 1.1 }),
  josefin: ty({ font: 'josefin-sans', weight: 700, lineH: 1.1, ls: 0.1, upper: true }, { font: 'mulish', weight: 400, lineH: 1.5 }, { ls: 0.2 }),
  dmserif: ty({ font: 'dm-serif-display', weight: 400, lineH: 1.04 }, { font: 'be-vietnam-pro', weight: 400, lineH: 1.5 }, {}, undefined, { font: 'sacramento', weight: 400, lineH: 1.15, scale: 1.4 }),
  outfit: ty({ font: 'outfit', weight: 800, lineH: 1.0, ls: -0.02 }, { font: 'outfit', weight: 400, lineH: 1.5 }, { ls: 0.12 }),
  abril: ty({ font: 'abril-fatface', weight: 400, lineH: 1.05 }, { font: 'lato', weight: 400, lineH: 1.5 }),
  eb: ty({ font: 'eb-garamond', weight: 500, lineH: 1.05, scale: 1.08 }, { font: 'eb-garamond', weight: 400, lineH: 1.45, scale: 1.12 }, { ls: 0.2 }, undefined, { font: 'marck-script', weight: 400, lineH: 1.15, scale: 1.2 }),
  redhat: ty({ font: 'red-hat-display', weight: 900, lineH: 1.0, ls: -0.02 }, { font: 'red-hat-display', weight: 400, lineH: 1.5 }, { ls: 0.12 }),
  playfair: ty({ font: 'playfair-display', weight: 700, lineH: 1.06 }, { font: 'source-sans-3', weight: 400, lineH: 1.5, scale: 1.04 }),
  grotesk: ty({ font: 'manrope', weight: 800, lineH: 1.02, ls: -0.02 }, { font: 'manrope', weight: 400, lineH: 1.5 }, { ls: 0.14 }),
};
export const TYPE_WORDS: Record<string, string[]> = {
  bodoni: ['bodoni', 'fashion serif', 'editorial'], prata: ['elegant serif', 'classic'], yeseva: ['display serif', 'feminine'], spectral: ['book serif', 'literary'],
  cormorant: ['garamond', 'refined serif', 'luxury'], sora: ['geometric sans', 'tech'], urbanist: ['modern sans', 'clean'], archivo: ['heavy sans', 'bold type'],
  barlowc: ['condensed', 'industrial'], libre: ['baskerville', 'traditional'], vollkorn: ['serif', 'warm'], mono: ['monospace', 'developer', 'grotesk'],
  josefin: ['art deco', 'geometric caps'], dmserif: ['display serif', 'editorial'], outfit: ['rounded geometric', 'friendly sans'], abril: ['fat face', 'magazine'],
  eb: ['garamond', 'academic', 'classic serif'], redhat: ['bold sans', 'contemporary'], playfair: ['playfair', 'high contrast serif'], grotesk: ['grotesk', 'swiss sans'],
};

export interface Th extends Tone, TypeSys { tone: string; type: string }
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export function th(c: Ctx, k: Copy, tone?: string, type?: string): Th {
  const tid = tone ?? lab(k, 'tone', 'navy'), yid = type ?? lab(k, 'type', 'sora');
  const T0 = TONES[tid] ?? TONES.navy!, Y = TYPES[yid] ?? TYPES.sora!;
  return { ...T0, ...Y, tone: tid, type: yid };
}
/** Readable ink on any background (preferred colour if it passes). */
export function inkOn(bg: string, pref?: string, min = 4.6): string {
  if (pref && contrast(pref, bg) >= min) return pref;
  return contrast('#ffffff', bg) >= contrast('#111111', bg) ? '#ffffff' : '#111111';
}

/* ---------------- primitives ---------------- */
export interface TO { face: Face; lines?: number; align?: TextObj['align']; name: string; upper?: boolean; ls?: number; lineH?: number; maxH?: number; italic?: boolean; weight?: number; minSize?: number }
/** Text with an explicit face. Empty strings still create an (empty) object — callers guard. */
export function T(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: TO): TextObj {
  return c.text(s ?? '', { x, y, w, size, color, face: o.face, maxLines: o.lines, align: o.align, name: o.name, upper: o.upper, ls: o.ls, lineH: o.lineH, maxH: o.maxH, italic: o.italic, weight: o.weight, minSize: o.minSize });
}
export const bot = (o: Obj) => o.y + o.h;
export const r2 = (v: number) => Math.round(v * 100) / 100;
export function box(c: Ctx, x: number, y: number, w: number, h: number, f: Fill | string, name: string, r = 0, extra: Partial<ShapeObj> = {}) {
  return c.rect(x, y, w, h, f, name, { ...(r ? { radius: r } : {}), ...extra });
}
export function hr(c: Ctx, x: number, y: number, w: number, col: string, t: number, name = 'Rule') { return c.rect(x, y - t / 2, Math.max(1, w), t, col, name); }
export function vr(c: Ctx, x: number, y: number, h: number, col: string, t: number, name = 'Rule') { return c.rect(x - t / 2, y, t, Math.max(1, h), col, name); }
export const ring = (c: Ctx, cx: number, cy: number, r: number, col: string, t: number, name = 'Ring') => c.circle(cx, cy, r, { t: 'none' }, name, { stroke: { c: col, w: t } });
/** Centre text vertically on y. */
export const vmid = (t: TextObj, cy: number) => { t.y = r2(cy - t.h / 2); return t; };
export const list = (s: string | undefined, sep = ';') => (s ?? '').split(sep).map((x) => x.trim()).filter(Boolean);
export const initials = (n?: string) => (n ?? '').replace(/^(Dr|Prof)\.?\s+/, '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
export const first = (n?: string) => (n ?? '').split(' ')[0] ?? '';
export const rest = (n?: string) => (n ?? '').split(' ').slice(1).join(' ');

/** Drop-in portrait frame (empty: no faces); dotted tint so it reads as "your photo here". */
export function portrait(c: Ctx, t: Th, x: number, y: number, w: number, h: number, shape = 'circle', o: { ring?: string; ringW?: number; on?: string } = {}): Obj {
  const custom = shape.startsWith('M');
  const engine = shape === 'rect' || custom ? 'none' : shape;
  const obj = c.photo(x, y, w, h, engine, undefined, custom ? ({ mask: { d: shape } } as Partial<ShapeObj>) : {}, 'none') as ShapeObj | ImageObj;
  if (c.lastPhotoArt) { c.drop(c.lastPhotoArt); c.lastPhotoArt = undefined; }
  const base = o.on ?? (t.dark ? t.soft : t.soft);
  if (obj.type === 'shape') {
    obj.fill = { t: 'pattern', id: 'dots', c1: mix(base, t.dark ? '#ffffff' : t.acc, 0.22), c2: base, scale: Math.max(1, Math.round((Math.min(w, h) / 120) * 100) / 100) };
    obj.name = 'Photo frame';
    if (custom) (obj as ShapeObj).mask = { d: shape } as ShapeObj['mask'];
  }
  (obj as Obj).app = { kind: 'frame', frame: shape };
  if (o.ring) {
    if (shape === 'circle') ring(c, x + w / 2, y + h / 2, w / 2 + (o.ringW ?? 4) * 1.6, o.ring, o.ringW ?? 4, 'Frame ring');
    else c.rect(x - (o.ringW ?? 4) * 2, y - (o.ringW ?? 4) * 2, w + (o.ringW ?? 4) * 4, h + (o.ringW ?? 4) * 4, { t: 'none' }, 'Frame line', { stroke: { c: o.ring, w: o.ringW ?? 4 } });
  }
  return obj;
}

/* ---------------- fitted column ---------------- */
export type G = (k: number) => Obj[];
export interface Sec { head?: G; items: G[] }
/** Fit sections into [y0, y1] (shrinking k from kMax), then spread spare space between sections (capped). */
export function col(c: Ctx, y0: number, y1: number, secs: Sec[], o: { gs?: number; gi?: number; gh?: number; spread?: number; kMax?: number } = {}) {
  const u = c.u;
  let k = o.kMax ?? 1.25;
  for (let it = 0; it < 30; it++) {
    const before = new Set(c.page.objects);
    const np = c.problems.length;
    const groups: Obj[][] = [], gaps: number[] = [], secStart: number[] = [];
    for (const s of secs) {
      const start = groups.length;
      if (s.head) { const h = s.head(k); if (h.length) { groups.push(h); gaps.push((o.gh ?? 1.4) * u * k); } }
      const items = s.items.map((g) => g(k)).filter((x) => x.length);
      items.forEach((objs, ii) => { groups.push(objs); gaps.push(ii === items.length - 1 ? (o.gs ?? 3.4) * u * k : (o.gi ?? 1.5) * u * k); });
      if (groups.length > start) secStart.push(start);
    }
    if (!groups.length) return { k, bottom: y0 };
    const res = vstack(groups, { y0, y1, gap: gaps, anchor: 'top' });
    if (res.bottom <= y1 + 0.5 || it === 29) {
      if (res.bottom > y1 + 0.5) c.problems.push({ id: c.id, msg: `column does not fit (${Math.round(res.bottom - y1)} px over)` });
      const spare = y1 - res.bottom;
      const nb = secStart.length - 1;
      let bottom = res.bottom;
      if (spare > 0 && nb > 0) {
        const per = Math.min(spare / nb, (o.spread ?? 3.5) * u);
        secStart.slice(1).forEach((gi, b) => {
          const end = secStart[b + 2] ?? groups.length;
          for (let g = gi; g < end; g++) for (const ob of groups[g]!) ob.y = r2(ob.y + per * (b + 1));
        });
        bottom += per * nb;
      }
      return { k, bottom };
    }
    c.page.objects = c.page.objects.filter((x) => before.has(x));
    c.problems.length = np;
    k *= 0.95;
  }
  return { k, bottom: y1 };
}

/* ---------------- section heads ---------------- */
export type HeadStyle = 'hair' | 'serif' | 'tab' | 'dot' | 'slash' | 'code' | 'band' | 'roman' | 'thick' | 'center' | 'plain' | 'num' | 'rail';
export const SEC_ICON: Record<string, string> = { profile: 'lucide:user-round', experience: 'lucide:briefcase', education: 'lucide:graduation-cap', skills: 'lucide:sparkles', languages: 'lucide:languages', certifications: 'lucide:badge-check', awards: 'lucide:award', interests: 'lucide:heart', tools: 'lucide:wrench', contact: 'lucide:at-sign', projects: 'lucide:folder-open', expertise: 'lucide:target' };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export function head(c: Ctx, t: Th, title: string, x: number, w: number, st: HeadStyle, o: { n?: number; ink?: string; acc?: string; line?: string; size?: number; fill?: string; onFill?: string; railX?: number } = {}): G {
  const u = c.u;
  const ink = o.ink ?? t.ink, acc = o.acc ?? t.acc, line = o.line ?? t.line;
  return (k) => {
    const sz = (o.size ?? 1.45) * u * Math.max(k, 0.85);
    const lw = Math.max(3, 0.09 * u);
    switch (st) {
      case 'hair': { const tx = T(c, title, x, 0, w, sz, acc, { face: t.lf, lines: 1, name: 'Section title' }); return [tx, hr(c, x, bot(tx) + 0.7 * u, w, line, lw, 'Section rule')]; }
      case 'serif': { const tx = T(c, title, x, 0, w, sz * 1.75, ink, { face: { ...t.hf, upper: false }, lines: 1, name: 'Section title' }); return [tx, hr(c, x, bot(tx) + 0.6 * u, 4 * u, acc, Math.max(4, 0.16 * u), 'Section accent')]; }
      case 'tab': {
        const fill = o.fill ?? t.fill, on = o.onFill ?? t.onFill;
        const tx = T(c, title, x + 1.2 * u, 0, w - 2.4 * u, sz, on, { face: t.lf, lines: 1, name: 'Section title' });
        c.hug(tx, 2);
        const rl = hr(c, x, tx.h / 2, w, line, lw, 'Section rule');
        const b = box(c, x, -0.55 * u, tx.w + 2.4 * u, tx.h + 1.1 * u, fill, 'Section tab', 0.25 * u);
        c.front(tx);
        return [rl, b, tx];
      }
      case 'dot': { const D = 0.9 * u * Math.max(k, 0.85); const tx = T(c, title, x + D + 1.1 * u, 0, w - D - 1.1 * u, sz, ink, { face: t.lf, lines: 1, name: 'Section title' }); return [c.circle(x + D / 2, tx.h / 2, D / 2, acc, 'Section dot'), tx]; }
      case 'slash': { const tx = T(c, `/  ${title}`, x, 0, w, sz, ink, { face: t.lf, lines: 1, name: 'Section title' }); return [tx]; }
      case 'code': { const tx = T(c, `## ${title.toLowerCase()}`, x, 0, w, sz * 1.08, acc, { face: { ...t.lf, upper: false, ls: 0 }, lines: 1, name: 'Section title' }); return [tx]; }
      case 'band': {
        const fill = o.fill ?? t.soft, on = inkOn(fill, o.ink ?? t.ink);
        const tx = T(c, title, x + 1.4 * u, 0, w - 2.8 * u, sz, on, { face: t.lf, lines: 1, name: 'Section title' });
        const b = box(c, x, -0.7 * u, w, tx.h + 1.4 * u, fill, 'Section band');
        c.front(tx);
        return [b, tx];
      }
      case 'roman': {
        const nm = T(c, ROMAN[(o.n ?? 1) - 1] ?? String(o.n), x, 0, 5 * u, sz * 1.5, acc, { face: { ...t.hf, upper: false }, lines: 1, name: 'Section numeral' });
        const tx = vmid(T(c, title, x + 5.2 * u, 0, w - 5.2 * u, sz, ink, { face: t.lf, lines: 1, name: 'Section title' }), nm.h / 2);
        return [nm, tx, hr(c, x, bot(nm) + 0.6 * u, w, line, lw, 'Section rule')];
      }
      case 'thick': { const tx = T(c, title, x, 0, w, sz * 1.15, ink, { face: t.lf, lines: 1, name: 'Section title' }); return [tx, hr(c, x, bot(tx) + 0.6 * u, w, ink, Math.max(6, 0.28 * u), 'Section rule')]; }
      case 'center': {
        const tx = T(c, title, x, 0, w, sz, acc, { face: t.lf, lines: 1, align: 'center', name: 'Section title' });
        c.hug(tx, 2);
        const g = 1.6 * u;
        return [hr(c, x, tx.h / 2, Math.max(1, tx.x - x - g), line, lw, 'Section rule'), tx, hr(c, tx.x + tx.w + g, tx.h / 2, Math.max(1, x + w - tx.x - tx.w - g), line, lw, 'Section rule')];
      }
      case 'num': {
        const nm = T(c, String(o.n ?? 1).padStart(2, '0'), x, 0, 4.4 * u, sz * 1.2, acc, { face: t.nf, lines: 1, name: 'Section number' });
        const tx = vmid(T(c, title, x + 4.6 * u, 0, w - 4.6 * u, sz, ink, { face: t.lf, lines: 1, name: 'Section title' }), nm.h / 2);
        return [nm, tx];
      }
      case 'rail': {
        const tx = T(c, title, x, 0, w, sz * 1.1, ink, { face: t.lf, lines: 1, name: 'Section title' });
        const D = 4.2 * u, rx = o.railX ?? x - 5 * u;
        const ci = c.circle(rx, tx.h / 2, D / 2, o.fill ?? t.fill, 'Section icon badge', { stroke: { c: t.bg, w: 0.5 * u } });
        const ic = c.icon(SEC_ICON[title.toLowerCase().split(' ')[0]!] ?? 'lucide:circle', rx - D * 0.26, tx.h / 2 - D * 0.26, D * 0.52, o.onFill ?? t.onFill, 'Section icon');
        return [ci, ic, tx];
      }
      default: return [T(c, title, x, 0, w, sz, acc, { face: t.lf, lines: 1, name: 'Section title' })];
    }
  };
}

/* ---------------- blocks ---------------- */
export const bullets = (j: Job) => list(j.text);
export interface JobO { dates?: 'right' | 'meta' | 'above' | 'none'; size?: number; maxB?: number; ink?: string; mut?: string; acc?: string; bullet?: 'dot' | 'dash' | 'none'; orgFirst?: boolean }
export function job(c: Ctx, t: Th, x: number, w: number, j: Job, o: JobO = {}): G {
  const u = c.u;
  const ink = o.ink ?? t.ink, mut = o.mut ?? t.mut, acc = o.acc ?? t.acc;
  return (k) => {
    const s = (o.size ?? 1) * Math.max(k, 0.8);
    const out: Obj[] = [];
    const dm = o.dates ?? 'right';
    let y = 0;
    if (dm === 'above') { const d = T(c, j.when, x, 0, w, 1.3 * u * s, acc, { face: t.lf, lines: 1, name: 'Dates' }); out.push(d); y = bot(d) + 0.5 * u; }
    const dw = dm === 'right' ? 15 * u : 0;
    const r = T(c, j.role, x, y, w - dw, 1.75 * u * s, ink, { face: t.bb, lines: 2, name: 'Job title' });
    out.push(r);
    if (dm === 'right') out.push(T(c, j.when, x + w - dw, y + 0.25 * u * s, dw, 1.35 * u * s, mut, { face: t.bf, lines: 1, align: 'right', name: 'Dates' }));
    const meta = dm === 'meta' ? `${j.org}  ·  ${j.when}` : j.org;
    const m = T(c, meta, x, bot(r) + 0.25 * u, w, 1.4 * u * s, acc, { face: { ...t.bf, weight: 500 }, lines: 2, name: 'Organisation' });
    out.push(m);
    y = bot(m) + 0.55 * u;
    for (const b of bullets(j).slice(0, o.maxB ?? 3)) {
      const bl = o.bullet ?? 'dot';
      const ind = bl === 'none' ? 0 : 1.7 * u;
      const tx = T(c, b, x + ind, y, w - ind, 1.4 * u * s, mut, { face: t.bf, lines: 3, name: 'Job detail' });
      if (bl === 'dot') out.push(c.circle(x + 0.45 * u, y + tx.size * 0.72, 0.26 * u, acc, 'Bullet'));
      if (bl === 'dash') out.push(box(c, x, y + tx.size * 0.66, 0.9 * u, Math.max(3, 0.12 * u), acc, 'Bullet'));
      out.push(tx);
      y = bot(tx) + 0.25 * u;
    }
    return out;
  };
}
export function edu(c: Ctx, t: Th, x: number, w: number, e: Job, o: { size?: number; align?: 'left' | 'center'; ink?: string; mut?: string } = {}): G {
  const u = c.u;
  return (k) => {
    const s = (o.size ?? 1) * Math.max(k, 0.8);
    const r = T(c, e.role, x, 0, w, 1.55 * u * s, o.ink ?? t.ink, { face: t.bb, lines: 2, name: 'Degree', align: o.align });
    const m = T(c, `${e.org}  ·  ${e.when}`, x, bot(r) + 0.2 * u, w, 1.35 * u * s, o.mut ?? t.mut, { face: t.bf, lines: 2, name: 'School', align: o.align });
    return [r, m];
  };
}
export const para = (c: Ctx, t: Th, x: number, w: number, s: string | undefined, o: { size?: number; col?: string; align?: 'left' | 'center' | 'justify'; lines?: number; face?: Face } = {}): G => (k) =>
  s ? [T(c, s, x, 0, w, (o.size ?? 1.5) * c.u * Math.max(k, 0.8), o.col ?? t.mut, { face: o.face ?? { ...t.bf, lineH: 1.55 }, lines: o.lines ?? 9, align: o.align, name: 'Profile' })] : [];
export const lvl = (k: Copy, i: number) => { const a = list(lab(k, 'lvl'), ','); return a.length ? Number(a[i % a.length]) / 100 : [0.92, 0.84, 0.78, 0.72, 0.88, 0.68, 0.64, 0.8][i % 8]!; };
/** Single text line item. */
export const line = (c: Ctx, t: Th, x: number, w: number, s: string, o: { size?: number; col?: string; face?: Face; name?: string; align?: 'left' | 'center' | 'right' } = {}): G => (k) =>
  [T(c, s, x, 0, w, (o.size ?? 1.4) * c.u * Math.max(k, 0.8), o.col ?? t.mut, { face: o.face ?? t.bf, lines: 2, name: o.name ?? 'Item', align: o.align })];
export function skillBar(c: Ctx, t: Th, x: number, w: number, name: string, v: number, o: { track?: string; col?: string; ink?: string; seg?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const tx = T(c, name, x, 0, w, 1.38 * u * Math.max(k, 0.85), o.ink ?? t.ink, { face: t.bf, lines: 1, name: 'Skill' });
    const y = bot(tx) + 0.5 * u, h = 0.5 * u;
    if (o.seg) {
      const n = o.seg, g = 0.5 * u, sw = (w - g * (n - 1)) / n, on = Math.round(v * n);
      return [tx, ...Array.from({ length: n }, (_, i) => box(c, x + i * (sw + g), y, sw, h, i < on ? (o.col ?? t.acc) : (o.track ?? t.line), i < on ? 'Skill level' : 'Skill track'))];
    }
    return [tx, box(c, x, y, w, h, o.track ?? t.line, 'Skill track', h / 2), box(c, x, y, w * v, h, o.col ?? t.acc, 'Skill level', h / 2)];
  };
}
export function skillDots(c: Ctx, t: Th, x: number, w: number, name: string, v: number, o: { col?: string; off?: string; ink?: string; n?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const n = o.n ?? 5, D = 1.05 * u, g = 0.55 * u, dw = n * D + (n - 1) * g;
    const tx = T(c, name, x, 0, w - dw - 1.2 * u, 1.38 * u * Math.max(k, 0.85), o.ink ?? t.ink, { face: t.bf, lines: 2, name: 'Skill' });
    const on = Math.round(v * n);
    return [tx, ...Array.from({ length: n }, (_, i) => c.circle(x + w - dw + i * (D + g) + D / 2, tx.y + tx.h / 2, D / 2, i < on ? (o.col ?? t.acc) : (o.off ?? t.line), 'Skill dot'))];
  };
}
/** Wrapping chips (one group). */
export function chips(c: Ctx, t: Th, x: number, w: number, items: string[], o: { fill?: string; ink?: string; outline?: string; size?: number; r?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const s = (o.size ?? 1.3) * u * Math.max(k, 0.9);
    const out: Obj[] = [];
    let cx = x, cy = 0;
    const ph = s * 2.05, gap = 0.75 * u;
    for (const it of items) {
      const tx = T(c, it, 0, 0, w - 2.4 * u, s, o.ink ?? t.ink, { face: { ...t.bf, weight: 500 }, lines: 1, name: 'Skill tag' });
      c.hug(tx, 2);
      const pw = tx.w + 2.4 * u;
      if (cx + pw > x + w + 0.5) { cx = x; cy += ph + gap; }
      c.drop(tx);
      const p = box(c, cx, cy, pw, ph, o.outline ? { t: 'none' } : (o.fill ?? t.soft), 'Skill chip', o.r ?? ph / 2, o.outline ? { stroke: { c: o.outline, w: Math.max(3, 0.1 * u) } } : {});
      tx.x = r2(cx + 1.2 * u); tx.y = r2(cy + (ph - tx.h) / 2);
      c.add(tx);
      out.push(p, tx);
      cx += pw + gap;
    }
    return out;
  };
}
/** Inline list with separators, wrapping as one paragraph. */
export const inline = (c: Ctx, t: Th, x: number, w: number, items: string[], o: { sep?: string; size?: number; col?: string; align?: 'left' | 'center' } = {}): G => (k) =>
  items.length ? [T(c, items.join(o.sep ?? '  ·  '), x, 0, w, (o.size ?? 1.38) * c.u * Math.max(k, 0.8), o.col ?? t.mut, { face: t.bf, lines: 5, align: o.align, name: 'List' })] : [];
/** Language line: "English|Native". */
export function langRow(c: Ctx, t: Th, x: number, w: number, s: string, o: { ink?: string; mut?: string } = {}): G {
  const u = c.u;
  const [a, b] = s.split('|');
  return (k) => {
    const sz = 1.38 * u * Math.max(k, 0.85);
    const l = T(c, a, x, 0, w * 0.55, sz, o.ink ?? t.ink, { face: t.bb, lines: 1, name: 'Language' });
    const out: Obj[] = [l];
    if (b) out.push(T(c, b, x + w * 0.55, 0, w * 0.45, sz, o.mut ?? t.mut, { face: t.bf, lines: 1, align: 'right', name: 'Language level' }));
    return out;
  };
}
/** Stat tile content: big value + label (no box). */
export function stat(c: Ctx, t: Th, x: number, w: number, v: string, l: string, o: { size?: number; ink?: string; mut?: string; align?: 'left' | 'center' } = {}): Obj[] {
  const u = c.u;
  const a = T(c, v, x, 0, w, (o.size ?? 4) * u, o.ink ?? t.acc, { face: t.nf, lines: 1, name: 'Figure', align: o.align });
  const b = T(c, l, x, bot(a) + 0.3 * u, w, 1.3 * u, o.mut ?? t.mut, { face: t.bf, lines: 2, name: 'Figure label', align: o.align });
  return [a, b];
}
export const stats = (k: Copy) => list(lab(k, 'stats')).map((s) => { const [v, l] = s.split('|'); return { v: v ?? '', l: l ?? '' }; });

/** Contact rows: phone, email, web, place (icons optional). */
export function contactItems(k: Copy): { ic: string; s: string }[] {
  return [
    k.phone && { ic: 'lucide:phone', s: k.phone }, k.email && { ic: 'lucide:mail', s: k.email },
    k.web && { ic: 'lucide:globe', s: k.web }, k.place && { ic: 'lucide:map-pin', s: k.place },
  ].filter(Boolean) as { ic: string; s: string }[];
}
export function contacts(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, size: number, ink: string, o: { icon?: string; dir?: 'col' | 'row'; gap?: number; align?: 'left' | 'right' | 'center'; noIcons?: boolean; max?: number } = {}): Obj[] {
  const u = c.u, items = contactItems(k).slice(0, o.max ?? 4), out: Obj[] = [];
  const is = size * 1.05, ig = o.noIcons ? 0 : is + size * 0.6;
  if (o.dir === 'row') {
    const cw = w / items.length;
    items.forEach((it, i) => {
      const tx = T(c, it.s, x + i * cw + ig, y, cw - ig - size * 0.6, size, ink, { face: t.bf, lines: 1, name: 'Contact' });
      if (!o.noIcons) out.push(c.icon(it.ic, x + i * cw, tx.y + tx.h / 2 - is / 2, is, o.icon ?? ink, 'Contact icon'));
      out.push(tx);
    });
    return out;
  }
  let yy = y;
  for (const it of items) {
    if (o.align === 'right') {
      const tx = T(c, it.s, x, yy, w - ig, size, ink, { face: t.bf, lines: 1, align: 'right', name: 'Contact' });
      if (!o.noIcons) out.push(c.icon(it.ic, x + w - is, tx.y + tx.h / 2 - is / 2, is, o.icon ?? ink, 'Contact icon'));
      out.push(tx); yy = bot(tx) + (o.gap ?? 0.7 * u);
    } else {
      const tx = T(c, it.s, x + ig, yy, w - ig, size, ink, { face: t.bf, lines: 1, align: o.align === 'center' ? 'center' : 'left', name: 'Contact' });
      if (!o.noIcons) out.push(c.icon(it.ic, x, tx.y + tx.h / 2 - is / 2, is, o.icon ?? ink, 'Contact icon'));
      out.push(tx); yy = bot(tx) + (o.gap ?? 0.7 * u);
    }
  }
  return out;
}

/** Contacts as a 2 x 2 grid (phone + email left, web + place right). */
export function contactGrid(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, size: number, ink: string, icon?: string, split = 0.55): Obj[] {
  const a = contacts(c, t, { ...k, web: undefined, place: undefined }, x, y, w * split - 1.5 * c.u, size, ink, { icon });
  const b = contacts(c, t, { ...k, phone: undefined, email: undefined }, x + w * split, y, w * (1 - split), size, ink, { icon });
  return [...a, ...b];
}

/* ---------------- letter body ---------------- */
export interface LetterO { ink?: string; mut?: string; acc?: string; size?: number; noDate?: boolean; noTo?: boolean; sigCol?: string }
/** Cover letter body fitted to [y0, y1]: date, recipient, salutation, paragraphs, sign-off, script signature, name. */
export function letter(c: Ctx, k: Copy, t: Th, x: number, w: number, y0: number, y1: number, o: LetterO = {}) {
  const u = c.u, ink = o.ink ?? t.ink, mut = o.mut ?? t.mut, acc = o.sigCol ?? o.acc ?? t.acc;
  const to = (lab(k, 'to')).split('|').filter(Boolean);
  const paras = (k.body ?? '').split('\n').filter(Boolean);
  return c.fitStack((kk) => {
    const bs = (o.size ?? 1.78) * u * kk;
    const g: (Obj | Obj[])[] = [];
    if (!o.noDate && k.date) g.push(T(c, k.date, x, 0, w, bs, mut, { face: t.bf, lines: 1, name: 'Date' }));
    if (!o.noTo && to.length) {
      const objs: Obj[] = [];
      let yy = 0;
      to.forEach((s, i) => { const tx = T(c, s, x, yy, w, bs, i === 0 ? ink : mut, { face: i === 0 ? t.bb : t.bf, lines: 1, name: i === 0 ? 'Recipient' : 'Recipient address' }); objs.push(tx); yy = bot(tx) + 0.1 * u; });
      g.push(objs);
    }
    g.push(T(c, lab(k, 'dear', 'Dear Hiring Manager,'), x, 0, w, bs, ink, { face: t.bb, lines: 1, name: 'Salutation' }));
    paras.forEach((p, i) => g.push(T(c, p, x, 0, w, bs, ink, { face: { ...t.bf, lineH: 1.62 }, name: `Paragraph ${i + 1}` })));
    g.push(T(c, lab(k, 'close', 'Kind regards,'), x, 0, w, bs, ink, { face: t.bf, lines: 1, name: 'Sign-off' }));
    const sig = T(c, k.name, x, 0, w * 0.7, 3.2 * u * kk, acc, { face: t.sf, lines: 1, name: 'Signature' });
    const nm = T(c, k.name, x, bot(sig) + 0.9 * u, w, bs, ink, { face: t.bb, lines: 1, name: 'Printed name' });
    g.push([sig, nm]);
    return g;
  }, { y0, y1, gap: (kk) => { const G0 = 2.2 * u * kk, G1 = 1.5 * u * kk; const n = paras.length; return [...(!o.noDate && k.date ? [G0 * 1.1] : []), ...(!o.noTo && to.length ? [G0] : []), G1, ...Array(n).fill(G1), 1.4 * u * kk]; }, anchor: 'top' });
}

/* ---------------- geometry ---------------- */
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const archD = (w: number, h: number) => `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
export const circD = (cx: number, cy: number, r: number) => `M${n1(cx - r)} ${n1(cy)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2 * r)} 0Z`;
export const circH = (cx: number, cy: number, r: number) => `M${n1(cx - r)} ${n1(cy)}a${n1(r)} ${n1(r)} 0 1 1 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 1 ${n1(-2 * r)} 0Z`;
/** Donut arc band from angle a0 to a1 (deg, 0 = top, clockwise), radius r, thickness th, in a 2r box. */
export function arcBand(r: number, th: number, a0: number, a1: number): string {
  const p = (a: number, rr: number) => { const q = ((a - 90) * Math.PI) / 180; return [r + rr * Math.cos(q), r + rr * Math.sin(q)]; };
  const large = a1 - a0 > 180 ? 1 : 0, ri = r - th;
  const [x0, y0] = p(a0, r), [x1, y1] = p(a1, r), [x2, y2] = p(a1, ri), [x3, y3] = p(a0, ri);
  return `M${n1(x0!)} ${n1(y0!)}A${n1(r)} ${n1(r)} 0 ${large} 1 ${n1(x1!)} ${n1(y1!)}L${n1(x2!)} ${n1(y2!)}A${n1(ri)} ${n1(ri)} 0 ${large} 0 ${n1(x3!)} ${n1(y3!)}Z`;
}
/** Leaf sprig line art (stem + alternating leaves) in a w x h box, stem bottom-left to top-right. */
export function sprig(w: number, h: number, n = 6): string {
  let d = `M${n1(w * 0.05)} ${n1(h * 0.98)}Q${n1(w * 0.45)} ${n1(h * 0.6)} ${n1(w * 0.95)} ${n1(h * 0.04)}L${n1(w * 0.955)} ${n1(h * 0.06)}Q${n1(w * 0.46)} ${n1(h * 0.62)} ${n1(w * 0.07)} ${n1(h * 0.99)}Z`;
  for (let i = 1; i <= n; i++) {
    const tt = i / (n + 1);
    const px = w * (0.05 + 0.9 * tt), py = h * (0.98 - 0.94 * tt) + Math.sin(tt * Math.PI) * h * -0.05;
    const s = (i % 2 ? 1 : -1), L = Math.min(w, h) * (0.26 - tt * 0.1);
    const ex = px + s * L * 0.55 - L * 0.35, ey = py - s * L * 0.55 - L * 0.4;
    const mx = (px + ex) / 2, my = (py + ey) / 2, nx = -(ey - py) * 0.32, ny = (ex - px) * 0.32;
    d += `M${n1(px)} ${n1(py)}Q${n1(mx + nx)} ${n1(my + ny)} ${n1(ex)} ${n1(ey)}Q${n1(mx - nx)} ${n1(my - ny)} ${n1(px)} ${n1(py)}Z`;
  }
  return d;
}
/** Marble-like veins: a few long wavy bands across a w x h box (deterministic from r). */
export function veins(w: number, h: number, r: () => number, n = 5, th = 3): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const y0 = h * (0.1 + 0.8 * r()), amp = h * (0.08 + 0.15 * r()), t0 = th * (0.6 + r());
    const pts: [number, number][] = [];
    for (let s = 0; s <= 8; s++) { const x = (w * s) / 8; pts.push([x, y0 + Math.sin(s * 0.9 + i * 1.7 + r()) * amp + (s - 4) * h * 0.04 * (i % 2 ? 1 : -1)]); }
    const top = pts.map(([x, y], j) => `${j ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('');
    const back = pts.slice().reverse().map(([x, y], j) => `L${n1(x)} ${n1(y + t0 * (1 + Math.sin(j)))}`).join('');
    d += top + back + 'Z';
  }
  return d;
}
/** Concentric wave rings (guilloche-like) as thin bands: m rings around (cx, cy). */
export function guilloche(w: number, h: number, cx: number, cy: number, r0: number, step: number, m: number, th: number, lobes = 12, amp = 0.06): string {
  let d = '';
  for (let i = 0; i < m; i++) {
    const R = r0 + i * step;
    const pts = (rr: number) => Array.from({ length: 97 }, (_, j) => { const a = (j / 96) * Math.PI * 2; const q = rr * (1 + amp * Math.sin(lobes * a + i * 0.5)); return [cx + q * Math.cos(a), cy + q * Math.sin(a)] as const; });
    const o = pts(R), inn = pts(R - th).reverse();
    d += o.map(([x, y], j) => `${j ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('') + 'Z' + inn.map(([x, y], j) => `${j ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('') + 'Z';
  }
  void w; void h;
  return d;
}
/** Dot grid (halftone ramp optional) as one path. */
export function dotGrid(w: number, h: number, step: number, rad: number | ((x: number, y: number) => number)): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) { const r = typeof rad === 'number' ? rad : rad(x / w, y / h); if (r > 0.4) d += circD(x, y, r); }
  return d;
}
/** Simple abstract monogram badge marks (own geometry) in an s x s box. */
export function markD(kind: string, s: number): string {
  const h = s / 2;
  switch (kind) {
    case 'diamond': return `M${n1(h)} 0L${n1(s)} ${n1(h)}L${n1(h)} ${n1(s)}L0 ${n1(h)}Z`;
    case 'hex': { const p = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return `${i ? 'L' : 'M'}${n1(h + h * Math.cos(a))} ${n1(h + h * Math.sin(a))}`; }).join(''); return p + 'Z'; }
    case 'arch': return archD(s, s);
    case 'leaf': return `M0 ${n1(s)}Q0 0 ${n1(s)} 0Q${n1(s)} ${n1(s)} 0 ${n1(s)}Z`;
    case 'half': return `M0 ${n1(h)}A${n1(h)} ${n1(h)} 0 0 1 ${n1(s)} ${n1(h)}V${n1(s)}H0Z`;
    case 'quarter': return `M0 0H${n1(s)}A${n1(s)} ${n1(s)} 0 0 1 0 ${n1(s)}Z`;
    case 'square': return `M0 0H${n1(s)}V${n1(s)}H0Z`;
    default: return circD(h, h, h);
  }
}

/* ---------------- motion (optional) ---------------- */
/**
 * labels.anim = '1': gentle reading-order reveal. Page-size backgrounds stay still; every other top-level object fades
 * or rises in a band by its y position, all entrances finished by 45 % of the page; the name/headline gets 'rise'.
 */
export function motion(c: Ctx, k: Copy, ms = 6000) {
  if (lab(k, 'anim') !== '1') return;
  for (const p of c.pages) {
    p.durationMs = ms;
    const objs = p.objects;
    const last = ms * 0.42;
    for (const o of objs) {
      if (o.w >= c.W * 0.92 && o.h >= c.H * 0.6) continue;
      const cy = (o.y + o.h / 2) / c.H, cx = (o.x + o.w / 2) / c.W;
      const isName = o.type === 'text' && /^(Name|Headline|Brand name)/.test(o.name ?? '');
      const big = o.type !== 'text' && o.w * o.h > c.W * c.H * 0.08;
      const delay = 200 + Math.min(1, Math.max(0, cy * 0.8 + cx * 0.2)) * (last - 900);
      const type = isName ? 'rise' : big ? 'fade' : o.type === 'text' ? 'rise' : 'fade';
      an(o, E(type, Math.round(isName ? 150 : delay), isName ? 900 : 650));
    }
    if (c.pages.indexOf(p) > 0) p.transition = { type: 'slide', ms: 600 };
  }
  done(c);
}

/* ---------------- resume sections ---------------- */
export type SecId = 'skillinline' | 'profile' | 'exp' | 'edu' | 'skills' | 'skillbars' | 'skillseg' | 'skilldots' | 'chips' | 'langs' | 'certs' | 'awards' | 'interests' | 'tools' | 'contact' | 'pubs' | 'projects' | 'expertise';
export interface CvO {
  hs: HeadStyle; railX?: number; ink?: string; mut?: string; acc?: string; line?: string; fill?: string; onFill?: string;
  dates?: JobO['dates']; bullet?: JobO['bullet']; maxB?: number; titles?: Partial<Record<SecId, string>>; n0?: number;
  chipFill?: string; chipInk?: string; chipOutline?: string; track?: string; barCol?: string; profSize?: number; profFace?: Face; maxJobs?: number; maxSkills?: number; headSize?: number;
}
const TITLES: Record<SecId, string> = {
  skillinline: 'Skills', profile: 'Profile', exp: 'Experience', edu: 'Education', skills: 'Skills', skillbars: 'Skills', skillseg: 'Skills', skilldots: 'Skills', chips: 'Skills', langs: 'Languages',
  certs: 'Certifications', awards: 'Awards', interests: 'Interests', tools: 'Tools', contact: 'Contact', pubs: 'Selected publications', projects: 'Projects', expertise: 'Expertise',
};
export function cvSecs(c: Ctx, t: Th, k: Copy, ids: SecId[], x: number, w: number, o: CvO): Sec[] {
  const out: Sec[] = [];
  let n = o.n0 ?? 1;
  const ink = o.ink ?? t.ink, mut = o.mut ?? t.mut, acc = o.acc ?? t.acc;
  const hd = (id: SecId) => head(c, t, o.titles?.[id] ?? TITLES[id], x, w, o.hs, { n: n++, ink, acc, line: o.line, fill: o.fill, onFill: o.onFill, size: o.headSize, railX: o.railX });
  const skills = (k.skills ?? []).slice(0, o.maxSkills ?? 8);
  for (const id of ids) {
    let items: G[] = [];
    switch (id) {
      case 'profile': items = k.sub ? [para(c, t, x, w, k.sub, { col: mut, size: o.profSize, face: o.profFace })] : []; break;
      case 'exp': items = (k.jobs ?? []).slice(0, o.maxJobs ?? 3).map((j) => job(c, t, x, w, j, { dates: o.dates, bullet: o.bullet, maxB: o.maxB, ink, mut, acc })); break;
      case 'edu': items = (k.edu ?? []).map((e) => edu(c, t, x, w, e, { ink, mut })); break;
      case 'skillinline': items = skills.length ? [inline(c, t, x, w, skills, { col: mut })] : []; break;
      case 'skills': items = skills.map((s) => line(c, t, x, w, s, { col: mut, name: 'Skill' })); break;
      case 'skillbars': items = skills.map((s, i) => skillBar(c, t, x, w, s, lvl(k, i), { ink, track: o.track, col: o.barCol })); break;
      case 'skillseg': items = skills.map((s, i) => skillBar(c, t, x, w, s, lvl(k, i), { ink, track: o.track, col: o.barCol, seg: 5 })); break;
      case 'skilldots': items = skills.map((s, i) => skillDots(c, t, x, w, s, lvl(k, i), { ink, off: o.track, col: o.barCol })); break;
      case 'chips': items = skills.length ? [chips(c, t, x, w, skills, { fill: o.chipFill, ink: o.chipInk, outline: o.chipOutline })] : []; break;
      case 'langs': items = (k.langs ?? []).map((s) => langRow(c, t, x, w, s, { ink, mut })); break;
      case 'certs': items = list(lab(k, 'certs')).map((s) => line(c, t, x, w, s, { col: mut, name: 'Certification' })); break;
      case 'awards': items = list(lab(k, 'awards')).map((s) => line(c, t, x, w, s, { col: mut, name: 'Award' })); break;
      case 'interests': { const a = list(lab(k, 'interests')); items = a.length ? [inline(c, t, x, w, a, { col: mut })] : []; break; }
      case 'tools': { const a = list(lab(k, 'tools')); items = a.length ? [inline(c, t, x, w, a, { col: mut })] : []; break; }
      case 'expertise': items = skills.map((s) => (kk: number) => { const tx = T(c, s, x + 2.2 * c.u, 0, w - 2.2 * c.u, 1.4 * c.u * Math.max(kk, 0.8), ink, { face: t.bf, lines: 2, name: 'Expertise' }); return [c.icon('lucide:check', x, tx.y + tx.size * 0.2, 1.4 * c.u, acc, 'Check icon'), tx]; }); break;
      case 'contact': items = [(kk: number) => contacts(c, t, k, x, 0, w, 1.38 * c.u * Math.max(kk, 0.85), ink, { icon: acc })]; break;
      case 'pubs': items = list(lab(k, 'pubs')).map((s) => line(c, t, x, w, s, { col: mut, name: 'Publication' })); break;
      case 'projects': items = list(lab(k, 'projects')).map((s) => { const [a, b] = s.split('|'); return (kk: number) => { const h = T(c, a, x, 0, w, 1.5 * c.u * Math.max(kk, 0.8), ink, { face: t.bb, lines: 2, name: 'Project' }); return b ? [h, T(c, b, x, bot(h) + 0.2 * c.u, w, 1.35 * c.u * Math.max(kk, 0.8), mut, { face: t.bf, lines: 3, name: 'Project detail' })] : [h]; }; }); break;
    }
    if (!items.length) continue;
    if (id !== 'exp' && id !== 'edu' && id !== 'projects' && items.length > 1) items = [stackG(c, items, (id === 'skillbars' || id === 'skillseg' ? 1.0 : 0.55) * c.u)];
    out.push({ head: hd(id), items });
  }
  return out;
}
/** Stack several groups into one (fixed small gap, scaled by k). */
export function stackG(c: Ctx, gs: G[], gap: number): G {
  return (k) => {
    const groups = gs.map((g) => g(k)).filter((x) => x.length);
    vstack(groups, { y0: 0, gap: gap * Math.max(k, 0.8) });
    return groups.flat();
  };
}
/** Insert an object behind a set of objects (just before the first of them in painter order). */
export function behind(c: Ctx, o: Obj, ref: Obj[]) {
  c.drop(o);
  const idx = Math.min(...ref.map((r) => c.page.objects.indexOf(r)).filter((i) => i >= 0));
  c.page.objects.splice(Number.isFinite(idx) ? idx : 0, 0, o);
}
