/**
 * W6-L helpers (animated posts, video invitations, logo animations, GIF stickers). NOT a layout module: never spread
 * into LAYOUTS. Re-uses the W6-A kit read-only (themes, text block, lockup, button, grain, mesh, photo frames) and adds:
 *  - extra themes (`labels.th`) and type systems built on the WP25 font families (`labels.ty`);
 *  - motion "moods" (`labels.mv`) that showcase the WP25 presets: dreamy (blur-in / float-in / float), cinematic
 *    (mask-up), energetic (elastic / skid / zoom-out / heartbeat), glitch, luxe (iris / shimmer), wordplay (words /
 *    words-rise), party (drop-bounce / spin-in / tada), swing (swing-in / flip-up / swing), flip (flip / scale-down / jelly);
 *  - `fin6()` which sets page lengths + transitions, compresses entrances so they end by 45 % of the page, keeps
 *    ≥ 60 % of top-level objects moving and runs the shared 50 % guard (`done()`).
 * Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { AnimSpec, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES, TYPES, type Theme, type Type, type St, block, F, done, withAlpha, mix, contrast, tt, type TOpt, poly, circ, rr, type Pt } from './w6a-kit.ts';

export * from './w6a-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- themes ---------------- */
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });
/** W6-A themes + W6-L additions. */
export const L6THEMES: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...THEMES,
  champagne: { t: th(false, '#f3ebe0', '#e9dccb', '#fbf7f1', '#2a2118', '#5e5040', '#8f6128', '#ffffff', '#d8c09a'), pal: 'ivory', words: ['champagne', 'cream', 'gold'], mood: 'elegant' },
  emerald: { t: th(true, '#0f2e26', '#143a30', '#18443a', '#f4efe2', '#c3d3c9', '#d9b878', '#0f2e26', '#2f6b58'), pal: 'emerald', words: ['emerald', 'deep green', 'gold'], mood: 'luxurious' },
  neon: { t: th(true, '#0b0b1f', '#15153a', '#1a1a44', '#f5f3ff', '#b9b6d9', '#3df2c9', '#0b0b1f', '#ff4fd8'), pal: 'dusk', words: ['black', 'neon', 'aqua', 'magenta'], mood: 'electric' },
  candy: { t: th(false, '#ffe3ef', '#ffd0e4', '#fff5fa', '#3b0a24', '#6d2d4e', '#c81f66', '#ffffff', '#7ad3ff'), pal: 'candy', words: ['pink', 'bubblegum', 'baby blue'], mood: 'playful' },
  citrus: { t: th(false, '#fff3c4', '#ffe58a', '#fffbe8', '#1f1a05', '#4d4413', '#d23a0c', '#ffffff', '#3fb68b'), pal: 'sunshine', words: ['lemon yellow', 'orange', 'green'], mood: 'zesty' },
  plum: { t: th(true, '#2d1a3d', '#3a2250', '#41275a', '#fbf4ff', '#d9c7e8', '#f2b8d8', '#2d1a3d', '#7b4fa0'), pal: 'dusk', words: ['plum', 'purple', 'pink'], mood: 'romantic' },
  linen: { t: th(false, '#f1ece4', '#e6dfd3', '#faf8f4', '#1e2b25', '#4a5650', '#2f5d50', '#ffffff', '#b9c4b5'), pal: 'paper', words: ['linen', 'cream', 'green'], mood: 'calm' },
  ink: { t: th(true, '#101828', '#18233a', '#1c2a44', '#f4f6fb', '#b4bdd0', '#7aa7ff', '#101828', '#2e4470'), pal: 'midnight', words: ['dark blue', 'navy', 'periwinkle'], mood: 'professional' },
  coral: { t: th(false, '#ffe4dc', '#ffd2c4', '#fff6f2', '#3a140c', '#6a3326', '#c2381b', '#ffffff', '#ff9b80'), pal: 'coral', words: ['coral', 'salmon', 'peach'], mood: 'warm' },
  sunset: { t: th(true, '#3b1530', '#7a2a3a', '#4a1b3a', '#fff4ec', '#f3d2c8', '#ffb35c', '#3b1530', '#ff6f61'), pal: 'dusk', words: ['sunset', 'burgundy', 'orange'], mood: 'cinematic' },
  frost: { t: th(false, '#eef2f7', '#dfe6ef', '#ffffff', '#162231', '#47566a', '#3657d6', '#ffffff', '#b7c6e6'), pal: 'sky', words: ['white', 'ice', 'blue'], mood: 'crisp' },
};
/* ---------------- type systems (WP25 families) ---------------- */
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
export const L6TYPES: Record<string, Type> = {
  ...TYPES,
  fraunces: ty(F('fraunces', 700, { lineH: 1.02, ls: -0.01 }), F('epilogue', 400, { lineH: 1.5 }), lab('epilogue', 700, 0.22), F('fraunces', 400, { italic: true, lineH: 1.04 }), F('allison', 400, { lineH: 1.0, scale: 1.5 }), 'fraunces-epilogue', 'soft serif'),
  caslon: ty(F('libre-caslon-display', 400, { lineH: 1.04, scale: 1.1 }), F('newsreader', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.24), F('newsreader', 400, { italic: true, lineH: 1.08 }), F('monsieur-la-doulaise', 400, { lineH: 1.0, scale: 1.5 }), 'caslon-newsreader', 'didone serif'),
  gilda: ty(F('gilda-display', 400, { lineH: 1.06, ls: 0.01 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 500, 0.26), F('instrument-serif', 400, { italic: true, lineH: 1.04, scale: 1.1 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'gilda-golos', 'refined serif'),
  italiana: ty(F('italiana', 400, { lineH: 1.08, ls: 0.06 }), F('questrial', 400, { lineH: 1.5 }), lab('questrial', 400, 0.3), F('instrument-serif', 400, { italic: true, lineH: 1.04, scale: 1.1 }), F('allison', 400, { lineH: 1.0, scale: 1.5 }), 'italiana-allison', 'fashion serif'),
  marcellus: ty(F('marcellus', 400, { lineH: 1.08, ls: 0.03 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.22), F('crimson-pro', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'marcellus-corinthia', 'classical serif'),
  bellefair: ty(F('bellefair', 400, { lineH: 1.06, ls: 0.02 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 500, 0.26), F('instrument-serif', 400, { italic: true, lineH: 1.04, scale: 1.1 }), F('monsieur-la-doulaise', 400, { lineH: 1.0, scale: 1.5 }), 'bellefair-monsieur', 'airy serif'),
  forum: ty(F('forum', 400, { lineH: 1.06, ls: 0.06, upper: true }), F('libre-caslon-text', 400, { lineH: 1.5 }), lab('libre-caslon-text', 700, 0.2), F('libre-caslon-text', 400, { italic: true, lineH: 1.2 }), F('petit-formal-script', 400, { lineH: 1.15, scale: 1.1 }), 'forum-petitformal', 'roman capitals'),
  iserif: ty(F('instrument-serif', 400, { lineH: 0.98, ls: -0.01, scale: 1.12 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.18), F('instrument-serif', 400, { italic: true, lineH: 0.98, scale: 1.12 }), F('allison', 400, { lineH: 1.0, scale: 1.5 }), 'instrumentserif-intertight', 'editorial serif'),
  newsreader: ty(F('newsreader', 700, { lineH: 1.04, ls: -0.01 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.2), F('newsreader', 400, { italic: true, lineH: 1.06 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'newsreader-instrument', 'news serif'),
  syne: ty(F('syne', 800, { lineH: 1.0, ls: -0.02 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 700, 0.18), F('hanken-grotesk', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'syne-hanken', 'art school sans'),
  unbounded: ty(F('unbounded', 700, { lineH: 1.06, ls: -0.01, scale: 0.88 }), F('onest', 400, { lineH: 1.5 }), lab('onest', 700, 0.16), F('onest', 500, { lineH: 1.2 }), F('gochi-hand', 400, { lineH: 1.15, scale: 1.15 }), 'unbounded-onest', 'wide display sans'),
  bricolage: ty(F('bricolage-grotesque', 800, { lineH: 0.98, ls: -0.02 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('instrument-sans', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'bricolage-instrument', 'quirky grotesk'),
  tight: ty(F('inter-tight', 900, { lineH: 0.96, ls: -0.035 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 700, 0.14), F('inter-tight', 500, { italic: true, lineH: 1.1 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'intertight-golos', 'tight swiss sans'),
  funnel: ty(F('funnel-display', 800, { lineH: 1.0, ls: -0.02 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'funnel-albert', 'display sans'),
  dela: ty(F('dela-gothic-one', 400, { lineH: 1.04, scale: 0.92 }), F('atkinson-hyperlegible', 400, { lineH: 1.5 }), lab('atkinson-hyperlegible', 700, 0.14), F('atkinson-hyperlegible', 400, { italic: true, lineH: 1.2 }), F('gochi-hand', 400, { lineH: 1.15, scale: 1.15 }), 'dela-atkinson', 'heavy gothic'),
  bowlby: ty(F('bowlby-one', 400, { lineH: 1.0, scale: 0.92 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 900, 0.14), F('hanken-grotesk', 500, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'bowlby-hanken', 'chunky display'),
  schibsted: ty(F('schibsted-grotesk', 900, { lineH: 1.0, ls: -0.02 }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.14), F('schibsted-grotesk', 500, { italic: true, lineH: 1.1 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'schibsted-readex', 'news grotesk'),
  league: ty(F('league-gothic', 400, { lineH: 0.94, ls: 0.01, scale: 1.3, upper: true }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.16), F('readex-pro', 400, { lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'leaguegothic-readex', 'condensed gothic'),
  antonio: ty(F('antonio', 700, { lineH: 1.0, scale: 1.2 }), F('schibsted-grotesk', 400, { lineH: 1.5 }), lab('schibsted-grotesk', 700, 0.16), F('schibsted-grotesk', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'antonio-schibsted', 'condensed sans'),
  shoulders: ty(F('big-shoulders-display', 900, { lineH: 0.94, scale: 1.2, upper: true }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'bigshoulders-albert', 'industrial condensed'),
  smooch: ty(F('smooch-sans', 900, { lineH: 0.92, scale: 1.3 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.16), F('inter-tight', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'smooch-intertight', 'tall condensed'),
  young: ty(F('young-serif', 400, { lineH: 1.04 }), F('host-grotesk', 400, { lineH: 1.5 }), lab('host-grotesk', 700, 0.16), F('host-grotesk', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'youngserif-hostgrotesk', 'retro serif'),
  limelight: ty(F('limelight', 400, { lineH: 1.08 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.22), F('crimson-pro', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('corinthia', 700, { lineH: 1.0, scale: 1.5 }), 'limelight-crimson', 'art deco'),
  rye: ty(F('rye', 400, { lineH: 1.1, scale: 0.92 }), F('bree-serif', 400, { lineH: 1.5 }), lab('bree-serif', 400, 0.14), F('bree-serif', 400, { lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'rye-bree', 'western slab'),
  lobster: ty(F('lobster-two', 700, { lineH: 1.08 }), F('josefin-slab', 500, { lineH: 1.45, scale: 1.08 }), lab('josefin-slab', 700, 0.18), F('lobster-two', 400, { italic: true, lineH: 1.1 }), F('lobster-two', 700, { italic: true, lineH: 1.1 }), 'lobstertwo-josefinslab', 'retro script'),
  patua: ty(F('patua-one', 400, { lineH: 1.05 }), F('rokkitt', 400, { lineH: 1.4, scale: 1.1 }), lab('rokkitt', 700, 0.16), F('rokkitt', 400, { italic: true, lineH: 1.2, scale: 1.1 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'patua-rokkitt', 'friendly slab'),
  aleo: ty(F('aleo', 700, { lineH: 1.06 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('aleo', 400, { italic: true, lineH: 1.1 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'aleo-albert', 'modern slab'),
  grand: ty(F('grandstander', 900, { lineH: 1.04 }), F('baloo-2', 400, { lineH: 1.45 }), lab('baloo-2', 700, 0.12), F('baloo-2', 500, { lineH: 1.2 }), F('gochi-hand', 400, { lineH: 1.15, scale: 1.15 }), 'grandstander-baloo', 'playful rounded'),
  gluten: ty(F('gluten', 700, { lineH: 1.05 }), F('sour-gummy', 400, { lineH: 1.45 }), lab('sour-gummy', 700, 0.12), F('sour-gummy', 400, { italic: true, lineH: 1.2 }), F('coming-soon', 400, { lineH: 1.3 }), 'gluten-sourgummy', 'bubbly'),
  rounded: ty(F('m-plus-rounded-1c', 900, { lineH: 1.06 }), F('zen-maru-gothic', 400, { lineH: 1.5 }), lab('zen-maru-gothic', 700, 0.14), F('zen-maru-gothic', 500, { lineH: 1.2 }), F('gochi-hand', 400, { lineH: 1.15, scale: 1.15 }), 'mplusrounded-zenmaru', 'soft rounded'),
  sedg: ty(F('sedgwick-ave-display', 400, { lineH: 1.05, scale: 1.15 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('instrument-sans', 400, { italic: true, lineH: 1.2 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.1 }), 'sedgwick-instrument', 'graffiti marker'),
  michroma: ty(F('michroma', 400, { lineH: 1.14, ls: 0.02, scale: 0.85 }), F('azeret-mono', 400, { lineH: 1.55, scale: 0.92 }), lab('azeret-mono', 500, 0.12), F('azeret-mono', 400, { italic: true, lineH: 1.4 }), F('caveat-brush', 400, { lineH: 1.1, scale: 1.15 }), 'michroma-azeret', 'tech wide'),
  pixel: ty(F('pixelify-sans', 700, { lineH: 1.04 }), F('martian-mono', 400, { lineH: 1.55, scale: 0.9 }), lab('martian-mono', 500, 0.08), F('martian-mono', 400, { lineH: 1.4 }), F('gochi-hand', 400, { lineH: 1.15, scale: 1.15 }), 'pixelify-martian', 'pixel'),
};

export interface S6 extends St { m: Mv }
export function sty6(c: Ctx, k: Copy, mood = 'luxe'): S6 {
  const id = k.labels?.th;
  const p = c.pal;
  const t = id && L6THEMES[id] ? L6THEMES[id]!.t : th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
  return { t, y: L6TYPES[k.labels?.ty ?? ''] ?? L6TYPES.fraunces!, anim: true, m: MOODS[k.labels?.mv ?? mood] ?? MOODS[mood] ?? MOODS.luxe! };
}
/** Accent pushed to text contrast on bg. */
export const ak6 = (s: S6, bg?: string, min = 4.5) => toward(s.t.accent, bg ?? s.t.bg, min);
/**
 * Kicker / headline / sub / note block (W6-A `block`) re-animated with the mood: headline = mood head preset
 * (+ mood emphasis when `emph`), other lines = mood text preset, staggered from `delay`.
 */
export function blk(c: Ctx, s: S6, k: { kicker?: string; head?: string; sub?: string; note?: string }, o: Parameters<typeof block>[3] & { emph?: boolean }) {
  const r = block(c, s, k, o);
  const d = o.delay ?? 200;
  let i = 0;
  for (const t of r.objs) {
    if (t.name === 'Headline') mo(t, s.m.h(d + 250), o.emph ? s.m.em : undefined);
    else mo(t, t.name === 'Kicker' ? s.m.t(d) : s.m.t(d + 700 + i++ * 250));
  }
  return r;
}

/* ---------------- motion ---------------- */
type Enter = NonNullable<AnimSpec['enter']>;
type Emph = NonNullable<AnimSpec['emphasis']>;
type Exit = NonNullable<AnimSpec['exit']>;
const MS: Record<string, number> = {
  fade: 600, rise: 700, drop: 700, pan: 800, 'pan-right': 800, pop: 550, wipe: 800, typewriter: 1200, bounce: 1000, tumble: 900, stomp: 500, neon: 900,
  'blur-in': 800, 'scale-down': 700, 'zoom-out': 650, flip: 800, 'flip-up': 800, 'drop-bounce': 1100, elastic: 1100, 'spin-in': 900, 'swing-in': 900,
  skid: 800, 'float-in': 1100, 'mask-up': 800, 'mask-down': 800, iris: 800, words: 1500, 'words-rise': 1300, glitch: 700,
};
/** Entrance spec (default length per preset). */
export const EN = (type: string, delayMs = 0, ms?: number): Enter => ({ type, ms: Math.round(ms ?? MS[type] ?? 700), delayMs: Math.round(delayMs) });
/** Exit spec: preset, gap before the page end, length. */
export const EX = (type: string, endGap = 0, ms?: number): Exit => ({ type, ms: Math.round(ms ?? MS[type] ?? 500), delayMs: Math.round(endGap) });
export const LP = (type: string, ms: number): Emph => ({ type, ms, loop: true });
export const ONE = (type: string, ms: number): Emph => ({ type, ms });

/** A motion mood: entrance presets for the headline (h), other text (t), shapes / art (o) and an optional emphasis. */
export interface Mv { id: string; word: string; h: (d: number) => Enter; t: (d: number) => Enter; o: (d: number) => Enter; em?: Emph; ex?: string }
const mv = (id: string, word: string, h: string, t: string, o: string, em?: Emph, ex?: string): Mv => ({ id, word, h: (d) => EN(h, d), t: (d) => EN(t, d), o: (d) => EN(o, d), ...(em ? { em } : {}), ...(ex ? { ex } : {}) });
export const MOODS: Record<string, Mv> = {
  dreamy: mv('dreamy', 'dreamy', 'blur-in', 'float-in', 'blur-in', LP('float', 3000)),
  cinematic: mv('cinematic', 'cinematic', 'mask-up', 'mask-up', 'fade', undefined, 'fade'),
  energetic: mv('energetic', 'energetic', 'elastic', 'skid', 'zoom-out', LP('heartbeat', 1300)),
  glitch: mv('glitch', 'glitch', 'glitch', 'glitch', 'fade', LP('glitch', 1400)),
  luxe: mv('luxe', 'luxury shine', 'iris', 'fade', 'fade', LP('shimmer', 2600)),
  wordplay: mv('wordplay', 'kinetic typography', 'words', 'words-rise', 'fade'),
  party: mv('party', 'party', 'drop-bounce', 'spin-in', 'pop', LP('tada', 2200)),
  swing: mv('swing', 'swing', 'swing-in', 'flip-up', 'scale-down', LP('swing', 2000)),
  flip: mv('flip', 'flip', 'flip', 'flip-up', 'scale-down', LP('jelly', 1500)),
  calm: mv('calm', 'calm', 'mask-up', 'fade', 'float-in', LP('breathe', 2600)),
};

/** Attach motion (same spec to each). */
export function mo<T extends Obj | Obj[] | null | undefined>(o: T, enter?: Enter, emphasis?: Emph, exit?: Exit): T {
  if (!o) return o;
  for (const x of Array.isArray(o) ? o : [o]) x.anim = { ...(enter ? { enter } : {}), ...(emphasis ? { emphasis } : {}), ...(exit ? { exit } : {}) };
  return o;
}

/**
 * Finish a W6-L layout (always animated). `ms` = page length (or one per page); `tr` = transition from page 2 on.
 * Entrances are compressed so the last one ends by 45 % of the page; ≥ 60 % of top-level objects move; `done()` keeps
 * the 50 % rule (thumbnail = frame at 50 %). `exitAll` adds a short exit to every animated object (seamless GIF loops).
 */
export function fin6(c: Ctx, ms: number | number[], tr?: { type: string; ms: number } | { type: string; ms: number }[], o: { exitAll?: string; exitMs?: number } = {}) {
  c.pages.forEach((p, i) => {
    const D = Array.isArray(ms) ? ms[i] ?? ms[ms.length - 1]! : ms;
    p.durationMs = D;
    const t = Array.isArray(tr) ? tr[i - 1] : tr;
    if (t && i > 0) p.transition = { ...t, ms: Math.min(t.ms, Math.floor(D * 0.35)) }; else delete p.transition;
    const objs = p.objects;
    const need = Math.ceil(objs.length * 0.6);
    let have = objs.filter((x) => x.anim?.enter || x.anim?.emphasis).length;
    if (have < need) {
      const area = (x: Obj) => x.w * x.h;
      const rest = objs.filter((x) => !x.anim && area(x) < c.W * c.H * 0.6).sort((a, b) => area(a) - area(b));
      for (const x of rest) { if (have >= need) break; x.anim = { enter: EN('fade', 100, 500) }; have++; }
    }
    const start = p.transition ? Math.min(p.transition.ms, D * 0.3) * 0.5 : 0;
    const limit = D * 0.45;
    let maxEnd = 0;
    for (const x of objs) { const e = x.anim?.enter; if (e) maxEnd = Math.max(maxEnd, (e.delayMs ?? 0) + e.ms + start); }
    if (maxEnd > limit) {
      const f = (limit - start) / (maxEnd - start);
      for (const x of objs) {
        const e = x.anim?.enter;
        if (!e) continue;
        e.delayMs = Math.round((e.delayMs ?? 0) * f);
        e.ms = Math.max(250, Math.round(e.ms * f));
        if ((e.delayMs ?? 0) + e.ms > limit) e.delayMs = Math.max(0, Math.floor(limit - e.ms));
      }
    }
    if (o.exitAll) {
      for (const x of objs) {
        if (!x.anim?.enter) continue;
        x.anim.exit = EX(x.anim.exit?.type ?? o.exitAll, 0, Math.min(o.exitMs ?? 400, Math.floor(D * 0.2)));
      }
    }
  });
  done(c);
}

/* ---------------- colour ---------------- */
/** Readable colour on bg: pref when it reaches min, else white / near black. */
export function rdx(bg: string, pref: string, min = 4.5): string {
  if (contrast(pref, bg) >= min) return pref;
  return contrast('#ffffff', bg) >= contrast('#141210', bg) ? '#ffffff' : '#141210';
}
/** Lighten or darken toward readable. */
export function toward(col: string, bg: string, min = 4.5): string {
  let x = col;
  const dark = contrast('#000000', bg) > contrast('#ffffff', bg);
  for (let i = 0; i < 16 && contrast(x, bg) < min; i++) x = mix(x, dark ? '#000000' : '#ffffff', 0.14);
  return x;
}

/* ---------------- text ---------------- */
/** tt() + motion shorthand. */
export function tm(c: Ctx, s: string | undefined | null, o: TOpt, enter?: Enter, emph?: Emph): TextObj | null {
  const t = tt(c, s, o);
  if (t) mo(t, enter, emph);
  return t;
}
/** Split a "a|b" copy slot. */
export const parts = (s: string | undefined, n = 2) => { const a = (s ?? '').split('|').map((x) => x.trim()); while (a.length < n) a.push(''); return a; };

/* ---------------- art (box coordinates) ---------------- */
/** Petal (pointed oval) pointing up in a w x h box. */
export const petalD = (w: number, h: number) => `M${n1(w / 2)} 0C${n1(w * 1.02)} ${n1(h * 0.3)} ${n1(w * 0.88)} ${n1(h * 0.82)} ${n1(w / 2)} ${n1(h)}C${n1(w * 0.12)} ${n1(h * 0.82)} ${n1(-w * 0.02)} ${n1(h * 0.3)} ${n1(w / 2)} 0Z`;
/** Ring (outline circle) of thickness t in a D box. */
export const ringD6 = (D: number, t: number) => circ(D / 2, D / 2, D / 2) + `M${n1(t)} ${n1(D / 2)}A${n1(D / 2 - t)} ${n1(D / 2 - t)} 0 1 0 ${n1(D - t)} ${n1(D / 2)}A${n1(D / 2 - t)} ${n1(D / 2 - t)} 0 1 0 ${n1(t)} ${n1(D / 2)}Z`;
/** Rays (thin wedges) from the centre of a D box. */
export function raysD(D: number, n: number, k = 0.5, inner = 0.12): string {
  let d = '';
  const c0 = D / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, da = (Math.PI / n) * k;
    const p = (r: number, ang: number): Pt => [c0 + Math.cos(ang) * r, c0 + Math.sin(ang) * r];
    d += poly([p(D * inner, a - da * 0.3), p(D / 2, a - da), p(D / 2, a + da), p(D * inner, a + da * 0.3)]);
  }
  return d;
}
/** Dots on a circle (bulbs / beads). */
export function beadsD(D: number, n: number, r: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; d += circ(D / 2 + Math.cos(a) * (D / 2 - r), D / 2 + Math.sin(a) * (D / 2 - r), r); }
  return d;
}
/** Dots along a rectangle's edge (marquee bulbs). */
export function bulbsRect(w: number, h: number, step: number, r: number): string {
  let d = '';
  const nx = Math.max(2, Math.round(w / step)), ny = Math.max(2, Math.round(h / step));
  for (let i = 0; i <= nx; i++) { const x = r + ((w - 2 * r) * i) / nx; d += circ(x, r, r) + circ(x, h - r, r); }
  for (let j = 1; j < ny; j++) { const y = r + ((h - 2 * r) * j) / ny; d += circ(r, y, r) + circ(w - r, y, r); }
  return d;
}
/** Diamond / gem facet outline (filled polygon) in w x h. */
export const gemD = (w: number, h: number) => poly([[w * 0.2, 0], [w * 0.8, 0], [w, h * 0.32], [w / 2, h], [0, h * 0.32]]);
/** Gem facet lines (thin bands) for the gem above. */
export function gemLines(w: number, h: number, t: number): string {
  const band = (a: Pt, b: Pt) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * t / 2, ny = (dx / L) * t / 2; return poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]); };
  return band([0, h * 0.32], [w, h * 0.32]) + band([w * 0.2, 0], [w * 0.35, h * 0.32]) + band([w * 0.8, 0], [w * 0.65, h * 0.32]) + band([w * 0.35, h * 0.32], [w / 2, h]) + band([w * 0.65, h * 0.32], [w / 2, h]) + band([w * 0.35, h * 0.32], [w / 2, 0]) + band([w * 0.65, h * 0.32], [w / 2, 0]);
}
/** Scalloped (wavy) circle in a D box. */
export function scallopD(D: number, n = 18, k = 0.08): string {
  const pts: Pt[] = [];
  const N = n * 10;
  for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, r = (D / 2) * (1 - k + k * Math.cos(a * n)); pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]); }
  return poly(pts);
}
/** Wax-seal blob (irregular round) in a D box. */
export function waxD(D: number, r: () => number, n = 11): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 6; i++) { const a = (i / (n * 6)) * Math.PI * 2, j = 1 - 0.07 * Math.abs(Math.sin(a * n * 0.5 + r() * 0.3)); pts.push([D / 2 + Math.cos(a) * (D / 2) * j, D / 2 + Math.sin(a) * (D / 2) * j]); }
  return poly(pts);
}
/** Postage-stamp perforated rectangle (outer) in w x h with tooth radius r. */
export function stampD(w: number, h: number, r: number): string {
  let d = rr(0, 0, w, h, 0);
  const nx = Math.round(w / (r * 3)), ny = Math.round(h / (r * 3));
  const hole = (x: number, y: number) => `M${n1(x - r)} ${n1(y)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(x + r)} ${n1(y)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(x - r)} ${n1(y)}Z`;
  for (let i = 0; i <= nx; i++) { const x = (w * i) / nx; d += hole(x, 0) + hole(x, h); }
  for (let j = 1; j < ny; j++) { const y = (h * j) / ny; d += hole(0, y) + hole(w, y); }
  return d;
}
/** Thin corner brackets (L shapes) for a w x h frame, arm a, thickness t. */
export function cornersD(w: number, h: number, a: number, t: number): string {
  return rr(0, 0, a, t, 0) + rr(0, 0, t, a, 0) + rr(w - a, 0, a, t, 0) + rr(w - t, 0, t, a, 0) + rr(0, h - t, a, t, 0) + rr(0, h - a, t, a, 0) + rr(w - a, h - t, a, t, 0) + rr(w - t, h - a, t, a, 0);
}
/** Cloud (three bumps + base) in w x h. */
export const cloudD = (w: number, h: number) => `M${n1(w * 0.18)} ${n1(h)}A${n1(w * 0.18)} ${n1(h * 0.32)} 0 0 1 ${n1(w * 0.2)} ${n1(h * 0.42)}A${n1(w * 0.22)} ${n1(h * 0.4)} 0 0 1 ${n1(w * 0.58)} ${n1(h * 0.24)}A${n1(w * 0.2)} ${n1(h * 0.34)} 0 0 1 ${n1(w * 0.86)} ${n1(h * 0.5)}A${n1(w * 0.14)} ${n1(h * 0.26)} 0 0 1 ${n1(w * 0.84)} ${n1(h)}Z`;
/** Hand-drawn scribble circle (double loop band) around a w x h box. */
export function scribbleD(w: number, h: number, t: number): string {
  const pts: Pt[] = [], inner: Pt[] = [];
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI * 0.6 + (i / N) * Math.PI * 2.25, wob = 1 + 0.04 * Math.sin(i * 0.7);
    const rx = (w / 2 - t) * wob * (1 - i * 0.0006), ry = (h / 2 - t) * wob;
    pts.push([w / 2 + Math.cos(a) * rx, h / 2 + Math.sin(a) * ry]);
    inner.push([w / 2 + Math.cos(a) * (rx - t), h / 2 + Math.sin(a) * (ry - t)]);
  }
  return poly([...pts, ...inner.reverse()]);
}
/** Arch window outline (frame band of thickness t) in w x h. */
export function archBand(w: number, h: number, t: number): string {
  const o = `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
  const iw = w - 2 * t;
  const i = `M${n1(t)} ${n1(h - t)}H${n1(w - t)}V${n1(w / 2)}A${n1(iw / 2)} ${n1(iw / 2)} 0 0 0 ${n1(t)} ${n1(w / 2)}Z`;
  return o + i;
}
/** Equaliser bars (filled rounded bars) in w x h. */
export function eqBars(w: number, h: number, n: number, r: () => number, min = 0.2): string {
  let d = '';
  const bw = w / (n * 1.6);
  for (let i = 0; i < n; i++) { const bh = h * (min + (1 - min) * Math.abs(Math.sin(i * 0.9 + r() * 2))); d += rr(i * bw * 1.6, (h - bh) / 2, bw, bh, bw / 2); }
  return d;
}
/** Vertically centre every object added since `mark` (page object count) inside [top, bot]. */
export function centerSince(c: Ctx, mark: number, top: number, bot: number) {
  const objs = c.page.objects.slice(mark);
  if (!objs.length) return;
  let y0 = Infinity, y1 = -Infinity;
  for (const o of objs) { y0 = Math.min(y0, o.y); y1 = Math.max(y1, o.y + o.h); }
  const dy = top + Math.max(0, (bot - top - (y1 - y0)) / 2) - y0;
  const mv = (o: Obj) => { o.y = Math.round((o.y + dy) * 100) / 100; if (o.type === 'group') for (const ch of o.children) mv(ch); };
  for (const o of objs) mv(o);
}
/** Type zoom for tall formats: 9:16 1.3, 4:5 1.1, square 1. */
export const zf = (c: Ctx) => (c.H > c.W * 1.5 ? 1.3 : c.H > c.W * 1.1 ? 1.1 : 1);
export { n1 };
export type { ShapeObj };
