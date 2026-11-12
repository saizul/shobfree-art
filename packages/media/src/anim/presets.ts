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
  { id: 'typewriter', name: 'Typewriter', kinds: ['enter', 'exit'], ms: 1500, easing: 'linear',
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
];

export const PRESET_BY_ID: Record<string, AnimPreset> = Object.fromEntries(PRESETS.map((p) => [p.id, p]));
export const presetsFor = (k: AnimKind) => PRESETS.filter((p) => p.kinds.includes(k));
