/**
 * Animation presets (names and maths are our own). An enter preset maps progress p (0 = start, 1 = settled)
 * to a Pose relative to the object's resting state; exits play the enter backwards (motion continues forward
 * for directional presets); emphasis presets are periodic and map a phase 0..1 to a pose.
 */
import { bounceOut, clamp01, easing } from './easing';

export interface Pose {
  /** Translation in page px. */
  dx: number;
  dy: number;
  /** Scale about the object centre. */
  sx: number;
  sy: number;
  /** Extra rotation in degrees about the object centre. */
  rot: number;
  /** Opacity multiplier 0..1. */
  alpha: number;
  /** Visible part of the unrotated box, fractions 0..1 (wipe). */
  clip?: { x0: number; y0: number; x1: number; y1: number };
  /** Visible fraction of the text graphemes (typewriter), 0..1. */
  chars?: number;
  /** WP25: Gaussian blur radius in page px (canvas filter; skipped where the browser has none). */
  blur?: number;
  /** WP25: horizontal skew in degrees (applied in the object's own frame). */
  skx?: number;
  /** WP25: position 0..1 of a diagonal light band swept over the object (shimmer). */
  shine?: number;
}

export const IDENTITY: Pose = Object.freeze({ dx: 0, dy: 0, sx: 1, sy: 1, rot: 0, alpha: 1 }) as Pose;
export const pose = (p: Partial<Pose> = {}): Pose => ({ ...IDENTITY, ...p });

/** What the pose maths needs to know about the object (page px). */
export interface BoxInfo {
  w: number;
  h: number;
  /** Page size, for travel distances. */
  pageW: number;
  pageH: number;
}

export type AnimKind = 'enter' | 'exit' | 'emphasis';

export interface AnimPreset {
  id: string;
  name: string;
  kinds: AnimKind[];
  /** Default duration ms (emphasis: period). */
  ms: number;
  /** Default easing for enter/exit. */
  easing: string;
  /** Enter maths (eased e, raw p). */
  enter?: (e: number, p: number, b: BoxInfo) => Pose;
  /** Emphasis maths: phase 0..1 within one period. */
  emph?: (phase: number, b: BoxInfo) => Pose;
  /** Exit continues the motion forward (negate travel) instead of retracing it. */
  forwardExit?: boolean;
  /** WP25: text reveal unit for `chars` (default grapheme clusters; 'words' reveals whole words). */
  reveal?: 'clusters' | 'words';
}

const travel = (b: BoxInfo, frac: number, min: number) => Math.max(min, Math.min(b.pageW, b.pageH) * frac);

/** Deterministic flicker: on/off pattern per 1/16 of the progress. */
const FLICKER = [0, 1, 0, 0, 1, 0.3, 1, 0, 1, 1, 0.4, 1, 1, 0.7, 1, 1];
const flicker = (p: number) => (p >= 1 ? 1 : FLICKER[Math.min(15, Math.floor(clamp01(p) * 16))]!);

export const PRESETS: AnimPreset[] = [
  { id: 'fade', name: 'Fade', kinds: ['enter', 'exit'], ms: 600, easing: 'ease-out', enter: (e) => pose({ alpha: e }) },
  { id: 'rise', name: 'Rise', kinds: ['enter', 'exit'], ms: 700, easing: 'ease-out', forwardExit: true,
    enter: (e, _p, b) => pose({ dy: (1 - e) * travel(b, 0.08, 30), alpha: e }) },
  { id: 'drop', name: 'Drop', kinds: ['enter', 'exit'], ms: 700, easing: 'ease-out', forwardExit: true,
    enter: (e, _p, b) => pose({ dy: -(1 - e) * travel(b, 0.08, 30), alpha: e }) },
  { id: 'pan', name: 'Pan', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-out', forwardExit: true,
    enter: (e, _p, b) => pose({ dx: -(1 - e) * travel(b, 0.14, 50), alpha: Math.min(1, e * 1.6) }) },
  { id: 'pan-right', name: 'Pan from right', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-out', forwardExit: true,
    enter: (e, _p, b) => pose({ dx: (1 - e) * travel(b, 0.14, 50), alpha: Math.min(1, e * 1.6) }) },
  { id: 'pop', name: 'Pop', kinds: ['enter', 'exit'], ms: 550, easing: 'back-out',
    enter: (e, p) => { const s = 0.3 + 0.7 * e; return pose({ sx: s, sy: s, alpha: Math.min(1, p * 3) }); } },
  { id: 'wipe', name: 'Wipe', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-in-out',
    enter: (e) => pose({ clip: { x0: 0, y0: 0, x1: clamp01(e), y1: 1 } }) },
  { id: 'typewriter', name: 'Typewriter', kinds: ['enter', 'exit'], ms: 1500, easing: 'linear', reveal: 'clusters',
    // text objects reveal grapheme clusters; the renderer turns `chars` into a left-to-right wipe for other objects
    enter: (e) => pose({ chars: clamp01(e) }) },
  { id: 'bounce', name: 'Bounce', kinds: ['enter', 'exit'], ms: 1000, easing: 'linear',
    enter: (_e, p, b) => pose({ dy: -(1 - bounceOut(clamp01(p))) * travel(b, 0.18, 60), alpha: Math.min(1, p * 5) }) },
  { id: 'tumble', name: 'Tumble', kinds: ['enter', 'exit'], ms: 900, easing: 'ease-out',
    enter: (e) => { const s = 0.4 + 0.6 * e; return pose({ rot: -(1 - e) * 200, sx: s, sy: s, alpha: e }); } },
  { id: 'stomp', name: 'Stomp', kinds: ['enter', 'exit'], ms: 500, easing: 'ease-in',
    enter: (e, p) => {
      // falls from 2.4x onto the page, then a tiny squash-and-settle in the last fifth
      const s = p < 0.8 ? 2.4 - 1.45 * easing('ease-in')(p / 0.8) : 0.95 + 0.05 * easing('ease-out')((p - 0.8) / 0.2);
      void e;
      return pose({ sx: s, sy: s, alpha: Math.min(1, p * 2.5) });
    } },
  { id: 'neon', name: 'Neon flicker', kinds: ['enter', 'exit', 'emphasis'], ms: 900, easing: 'linear',
    enter: (_e, p) => pose({ alpha: flicker(p) }),
    emph: (ph) => pose({ alpha: ph > 0.82 && ph < 0.86 ? 0.25 : ph > 0.9 && ph < 0.92 ? 0.5 : 1 }) },
  { id: 'breathe', name: 'Breathe', kinds: ['emphasis'], ms: 2400, easing: 'linear',
    emph: (ph) => { const s = 1 + 0.03 * (1 - Math.cos(ph * 2 * Math.PI)); return pose({ sx: s, sy: s }); } },
  { id: 'pulse', name: 'Pulse', kinds: ['emphasis'], ms: 1000, easing: 'linear',
    emph: (ph) => { const s = 1 + 0.08 * Math.max(0, Math.sin(ph * 2 * Math.PI)); return pose({ sx: s, sy: s }); } },
  { id: 'hop', name: 'Hop', kinds: ['emphasis'], ms: 1200, easing: 'linear',
    emph: (ph, b) => pose({ dy: ph < 0.4 ? -Math.sin((ph / 0.4) * Math.PI) * travel(b, 0.03, 12) : 0 }) },
  { id: 'wobble', name: 'Wobble', kinds: ['emphasis'], ms: 1400, easing: 'linear',
    emph: (ph) => pose({ rot: ph < 0.5 ? Math.sin((ph / 0.5) * 4 * Math.PI) * 6 * (1 - ph / 0.5) : 0 }) },
  { id: 'spin', name: 'Spin', kinds: ['emphasis'], ms: 3000, easing: 'linear', emph: (ph) => pose({ rot: ph * 360 }) },
  ...WP25_PRESETS(),
];

/** Smooth bump 0 -> 1 -> 0 over [a, b] (0 outside). */
const bump = (x: number, a: number, b: number) => (x <= a || x >= b ? 0 : Math.sin(((x - a) / (b - a)) * Math.PI));
/** Deterministic pseudo-random in [-1, 1] for an integer step (glitch jitter). */
const jitter = (k: number) => { const x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };

/** WP25: 23 more presets (names and maths our own). */
function WP25_PRESETS(): AnimPreset[] {
  return [
    // enter / exit
    { id: 'blur-in', name: 'Blur in', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-out',
      enter: (e) => pose({ alpha: e, blur: (1 - e) * 14 }) },
    { id: 'scale-down', name: 'Shrink in', kinds: ['enter', 'exit'], ms: 700, easing: 'ease-out',
      enter: (e) => { const s = 1.7 - 0.7 * e; return pose({ sx: s, sy: s, alpha: e }); } },
    { id: 'zoom-out', name: 'Zoom', kinds: ['enter', 'exit'], ms: 650, easing: 'ease-in-out',
      // enters by zooming in from a dot; as an exit it zooms out to nothing
      enter: (e) => { const s = 0.05 + 0.95 * e; return pose({ sx: s, sy: s, alpha: Math.min(1, e * 2) }); } },
    { id: 'flip', name: 'Flip', kinds: ['enter', 'exit'], ms: 800, easing: 'back-out',
      enter: (e, p) => pose({ sx: Math.max(0.001, Math.sin(Math.min(1, e) * Math.PI / 2)) * (e > 1 ? e : 1), alpha: Math.min(1, p * 4) }) },
    { id: 'flip-up', name: 'Flip up', kinds: ['enter', 'exit'], ms: 800, easing: 'back-out',
      enter: (e, p) => pose({ sy: Math.max(0.001, Math.sin(Math.min(1, e) * Math.PI / 2)) * (e > 1 ? e : 1), alpha: Math.min(1, p * 4) }) },
    { id: 'drop-bounce', name: 'Drop & bounce', kinds: ['enter', 'exit'], ms: 1100, easing: 'linear',
      enter: (_e, p, b) => {
        const q = clamp01(p);
        const fall = 1 - bounceOut(q);
        // squash on each landing (when the bounce curve touches the ground)
        const land = q > 0.36 ? Math.max(0, 1 - Math.abs(bounceOut(q) - 1) * 12) * (1 - q) * 0.25 : 0;
        return pose({ dy: -fall * travel(b, 0.4, 120), sx: 1 + land, sy: 1 - land, alpha: Math.min(1, q * 6) });
      } },
    { id: 'elastic', name: 'Elastic', kinds: ['enter', 'exit'], ms: 1100, easing: 'elastic-out',
      enter: (e, p) => { const s = Math.max(0.001, e); return pose({ sx: s, sy: s, alpha: Math.min(1, p * 5) }); } },
    { id: 'spin-in', name: 'Spin in', kinds: ['enter', 'exit'], ms: 900, easing: 'ease-out',
      enter: (e) => { const s = 0.2 + 0.8 * e; return pose({ rot: (1 - e) * 360, sx: s, sy: s, alpha: e }); } },
    { id: 'swing-in', name: 'Swing in', kinds: ['enter', 'exit'], ms: 900, easing: 'back-out',
      enter: (e, p, b) => pose({ rot: -(1 - e) * 40, dy: -(1 - e) * travel(b, 0.05, 20), alpha: Math.min(1, p * 2.5) }) },
    { id: 'skid', name: 'Skid in', kinds: ['enter', 'exit'], ms: 800, easing: 'back-out', forwardExit: true,
      enter: (e, p, b) => pose({ dx: -(1 - e) * travel(b, 0.35, 120), skx: (1 - e) * 24, alpha: Math.min(1, p * 3) }) },
    { id: 'float-in', name: 'Float in', kinds: ['enter', 'exit'], ms: 1200, easing: 'ease-out', forwardExit: true,
      enter: (e, _p, b) => pose({ dy: (1 - e) * travel(b, 0.16, 50), alpha: e, blur: (1 - e) * 6 }) },
    { id: 'mask-up', name: 'Reveal up', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-in-out',
      enter: (e) => pose({ clip: { x0: 0, y0: 1 - clamp01(e), x1: 1, y1: 1 } }) },
    { id: 'mask-down', name: 'Reveal down', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-in-out',
      enter: (e) => pose({ clip: { x0: 0, y0: 0, x1: 1, y1: clamp01(e) } }) },
    { id: 'iris', name: 'Open from centre', kinds: ['enter', 'exit'], ms: 800, easing: 'ease-out',
      enter: (e) => { const h = clamp01(e) / 2; return pose({ clip: { x0: 0.5 - h, y0: 0.5 - h, x1: 0.5 + h, y1: 0.5 + h } }); } },
    { id: 'words', name: 'Word by word', kinds: ['enter', 'exit'], ms: 1600, easing: 'linear', reveal: 'words',
      enter: (e) => pose({ chars: clamp01(e) }) },
    { id: 'words-rise', name: 'Words rise', kinds: ['enter', 'exit'], ms: 1600, easing: 'linear', reveal: 'words',
      enter: (e, p, b) => pose({ chars: clamp01(e), dy: (1 - easing('ease-out')(p)) * travel(b, 0.03, 12) }) },
    { id: 'glitch', name: 'Glitch', kinds: ['enter', 'exit', 'emphasis'], ms: 700, easing: 'linear',
      enter: (_e, p) => {
        if (p >= 1) return pose();
        const k = Math.floor(clamp01(p) * 14);
        return pose({ dx: jitter(k) * 18 * (1 - p), skx: jitter(k + 31) * 14 * (1 - p), alpha: p < 0.08 ? 0 : k % 3 === 1 ? 0.25 : Math.min(1, 0.3 + p) });
      },
      emph: (ph) => {
        // quiet most of the time, a short burst at 80-90 % of the period
        if (ph < 0.8 || ph > 0.9) return pose();
        const k = Math.floor(ph * 200);
        return pose({ dx: jitter(k) * 8, skx: jitter(k + 7) * 10, alpha: k % 2 ? 0.75 : 1 });
      } },
    // emphasis
    { id: 'float', name: 'Float', kinds: ['emphasis'], ms: 3000, easing: 'linear',
      emph: (ph, b) => pose({ dy: -Math.sin(ph * 2 * Math.PI) * travel(b, 0.012, 6) }) },
    { id: 'heartbeat', name: 'Heartbeat', kinds: ['emphasis'], ms: 1300, easing: 'linear',
      emph: (ph) => { const s = 1 + 0.11 * bump(ph, 0, 0.14) + 0.07 * bump(ph, 0.2, 0.34); return pose({ sx: s, sy: s }); } },
    { id: 'shimmer', name: 'Shimmer', kinds: ['emphasis'], ms: 2600, easing: 'linear',
      emph: (ph) => (ph < 0.55 ? pose({ shine: ph / 0.55 }) : pose()) },
    { id: 'swing', name: 'Swing', kinds: ['emphasis'], ms: 2000, easing: 'linear',
      emph: (ph) => pose({ rot: Math.sin(ph * 2 * Math.PI) * 7 }) },
    { id: 'jelly', name: 'Jelly', kinds: ['emphasis'], ms: 1500, easing: 'linear',
      emph: (ph) => { const k = ph < 0.6 ? Math.sin((ph / 0.6) * 3 * Math.PI) * 0.09 * (1 - ph / 0.6) : 0; return pose({ sx: 1 + k, sy: 1 - k }); } },
    { id: 'flash', name: 'Flash', kinds: ['emphasis'], ms: 1600, easing: 'linear',
      emph: (ph) => pose({ alpha: 1 - 0.75 * (bump(ph, 0.6, 0.7) + bump(ph, 0.75, 0.85)) }) },
    { id: 'tada', name: 'Tada', kinds: ['emphasis'], ms: 2200, easing: 'linear',
      emph: (ph) => {
        if (ph >= 0.45) return pose();
        const q = ph / 0.45, s = 1 + 0.08 * Math.sin(q * Math.PI);
        return pose({ sx: s, sy: s, rot: q > 0.2 && q < 0.9 ? Math.sin(q * 6 * Math.PI) * 4 : 0 });
      } },
  ];
}

export const PRESET_BY_ID: Record<string, AnimPreset> = Object.fromEntries(PRESETS.map((p) => [p.id, p]));
export const presetsFor = (k: AnimKind) => PRESETS.filter((p) => p.kinds.includes(k));
