/**
 * Timeline maths (pure, DOM-free). A document plays page after page; each page lasts `page.durationMs`
 * (default 5 s). A page's `transition` plays during the FIRST `ms` of that page, blending from the previous
 * page's last frame. Object animations are relative to their page start:
 *   enter    [delay, delay + ms]                       before: start pose, after: rest
 *   exit     [D - delay - ms, D - delay]               after: end pose (gone)
 *   emphasis from the end of the enter (or 0); loops with period ms when loop, else plays once.
 */
import type { AnimSpec, DesignDoc, Obj, Page } from '@art/schema';
import { easing, clamp01 } from './easing';
import { IDENTITY, PRESET_BY_ID, type BoxInfo, type Pose } from './presets';

export const DEFAULT_PAGE_MS = 5000;
export const MIN_PAGE_MS = 500;
export const MAX_PAGE_MS = 60_000;

export interface TimelinePage {
  id: string;
  index: number;
  start: number;
  ms: number;
  transition?: { type: string; ms: number };
}

export interface Timeline {
  pages: TimelinePage[];
  total: number;
}

export const pageMs = (p: Pick<Page, 'durationMs'>) =>
  Math.round(Math.min(MAX_PAGE_MS, Math.max(MIN_PAGE_MS, p.durationMs ?? DEFAULT_PAGE_MS)));

export function buildTimeline(doc: Pick<DesignDoc, 'pages'>, pageIds?: string[]): Timeline {
  const pages = pageIds?.length ? pageIds.map((id) => doc.pages.find((p) => p.id === id)).filter((p): p is Page => !!p) : doc.pages;
  let t = 0;
  const out: TimelinePage[] = pages.map((p, index) => {
    const ms = pageMs(p);
    const tr = index > 0 && p.transition && p.transition.type !== 'none' && p.transition.ms > 0
      ? { type: p.transition.type, ms: Math.min(p.transition.ms, ms) } : undefined;
    const tp: TimelinePage = { id: p.id, index, start: t, ms, ...(tr ? { transition: tr } : {}) };
    t += ms;
    return tp;
  });
  return { pages: out, total: t };
}

export interface Located {
  page: TimelinePage;
  /** Time inside the page, 0..ms (exclusive end except for the very last frame). */
  local: number;
  /** Set while the page's transition plays. `p` is eased 0..1. */
  trans?: { type: string; p: number; prev: TimelinePage };
}

/** Which page is visible at global time t (clamped to the timeline). */
export function locate(tl: Timeline, t: number): Located {
  if (!tl.pages.length) throw new Error('empty timeline');
  const tc = Math.max(0, Math.min(t, tl.total));
  let page = tl.pages[tl.pages.length - 1]!;
  for (const p of tl.pages) if (tc < p.start + p.ms) { page = p; break; }
  const local = Math.min(page.ms, tc - page.start);
  const out: Located = { page, local };
  if (page.transition && local < page.transition.ms) {
    out.trans = { type: page.transition.type, p: easing('ease-in-out')(local / page.transition.ms), prev: tl.pages[page.index - 1]! };
  }
  return out;
}

export function isAnimated(o: Pick<Obj, 'anim'>): boolean {
  const a = o.anim;
  return !!a && !!((a.enter && PRESET_BY_ID[a.enter.type]) || (a.exit && PRESET_BY_ID[a.exit.type]) || (a.emphasis && PRESET_BY_ID[a.emphasis.type]));
}

export function docHasMotion(doc: Pick<DesignDoc, 'pages'>): boolean {
  return doc.pages.some((p) => (p.transition && p.transition.type !== 'none') || p.objects.some(isAnimated));
}

/** Combine two poses (translation adds, scale multiplies, alpha multiplies, clip intersects). */
export function combine(a: Pose, b: Pose): Pose {
  const out: Pose = { dx: a.dx + b.dx, dy: a.dy + b.dy, sx: a.sx * b.sx, sy: a.sy * b.sy, rot: a.rot + b.rot, alpha: a.alpha * b.alpha };
  if (a.clip || b.clip) {
    const c1 = a.clip ?? { x0: 0, y0: 0, x1: 1, y1: 1 }, c2 = b.clip ?? { x0: 0, y0: 0, x1: 1, y1: 1 };
    out.clip = { x0: Math.max(c1.x0, c2.x0), y0: Math.max(c1.y0, c2.y0), x1: Math.min(c1.x1, c2.x1), y1: Math.min(c1.y1, c2.y1) };
  }
  if (a.chars !== undefined || b.chars !== undefined) out.chars = Math.min(a.chars ?? 1, b.chars ?? 1);
  if (a.blur || b.blur) out.blur = (a.blur ?? 0) + (b.blur ?? 0);
  if (a.skx || b.skx) out.skx = (a.skx ?? 0) + (b.skx ?? 0);
  if (a.shine !== undefined || b.shine !== undefined) out.shine = a.shine ?? b.shine;
  return out;
}

function enterPose(spec: NonNullable<AnimSpec['enter']>, p: number, b: BoxInfo): Pose {
  const pr = PRESET_BY_ID[spec.type];
  if (!pr?.enter) return IDENTITY;
  const e = easing(spec.easing, pr.easing)(p);
  return pr.enter(e, clamp01(p), b);
}

function exitPose(spec: NonNullable<AnimSpec['exit']>, p: number, b: BoxInfo): Pose {
  const pr = PRESET_BY_ID[spec.type];
  if (!pr?.enter) return IDENTITY;
  // exit = enter played backwards (an "ease-out" entrance leaves slowly, then speeds up)
  const q = 1 - clamp01(p);
  const e = easing(spec.easing, pr.easing)(q);
  const ps = pr.enter(e, q, b);
  if (pr.forwardExit) { ps.dx = -ps.dx; ps.dy = -ps.dy; }
  // left-anchored horizontal wipes leave to the right; other masks (reveal up/down, iris) simply play backwards
  if (ps.clip && !pr.reveal && ps.clip.x0 === 0 && ps.clip.y0 === 0 && ps.clip.y1 === 1) {
    // wipe out to the right: keep the right part
    const w = ps.clip.x1 - ps.clip.x0;
    ps.clip = { x0: 1 - w, y0: ps.clip.y0, x1: 1, y1: ps.clip.y1 };
  }
  return ps;
}

/** Duration ms of a spec part (falls back to the preset default). */
const durOf = (s: { type: string; ms: number } | undefined) => (s ? Math.max(1, s.ms || PRESET_BY_ID[s.type]?.ms || 600) : 0);

/** Pose of an object at time `t` inside a page of length `D`. */
export function poseAt(anim: AnimSpec | undefined, t: number, D: number, b: BoxInfo): Pose {
  if (!anim) return IDENTITY;
  let ps: Pose = IDENTITY;
  let emphStart = 0;
  if (anim.enter && PRESET_BY_ID[anim.enter.type]) {
    const d0 = anim.enter.delayMs ?? 0, ms = durOf(anim.enter);
    emphStart = d0 + ms;
    if (t < d0 + ms) ps = combine(ps, enterPose(anim.enter, (t - d0) / ms, b));
  }
  if (anim.exit && PRESET_BY_ID[anim.exit.type]) {
    const ms = durOf(anim.exit), end = D - (anim.exit.delayMs ?? 0), s = end - ms;
    if (t > s) ps = combine(ps, exitPose(anim.exit, (t - s) / ms, b));
  }
  const em = anim.emphasis && PRESET_BY_ID[anim.emphasis.type];
  if (em?.emph && t >= emphStart) {
    const ms = durOf(anim.emphasis), k = (t - emphStart) / ms;
    if (anim.emphasis!.loop !== false || k < 1) ps = combine(ps, em.emph(anim.emphasis!.loop !== false ? k - Math.floor(k) : clamp01(k), b));
  }
  return ps;
}

/** Number of visible grapheme clusters for a typewriter fraction (n total). */
export const charsVisible = (frac: number | undefined, n: number) => (frac === undefined ? n : Math.max(0, Math.min(n, Math.floor(frac * n + 1e-9))));

/** Page transition names (our own). */
export const TRANSITIONS = [
  { id: 'none', name: 'None' },
  { id: 'dissolve', name: 'Dissolve' },
  { id: 'slide', name: 'Slide' },
  { id: 'push', name: 'Push' },
  { id: 'zoom', name: 'Zoom' },
  { id: 'wipe', name: 'Wipe' },
  // WP25
  { id: 'slide-up', name: 'Slide up' },
  { id: 'push-up', name: 'Push up' },
  { id: 'zoom-out', name: 'Zoom out' },
  { id: 'wipe-down', name: 'Wipe down' },
  { id: 'iris', name: 'Circle' },
  { id: 'blinds', name: 'Blinds' },
  { id: 'split', name: 'Split' },
  { id: 'dip', name: 'Dip to white' },
  { id: 'dip-black', name: 'Dip to black' },
] as const;

/** WP25: a clip shape for one side of a transition (fractions of the page). */
export type TransitionClip =
  | { k: 'rect'; x0: number; y0: number; x1: number; y1: number }
  | { k: 'circle'; r: number } // r = fraction of the half diagonal, centred
  | { k: 'blinds'; n: number; p: number }; // n horizontal strips, each p (0..1) open from its top

export interface TransitionLayer {
  dx: number;
  s: number;
  alpha: number;
  /** Visible width fraction from the left (legacy wipe). */
  clipX: number;
  /** WP25 (only set when used) */
  dy?: number;
  clip?: TransitionClip;
}

/**
 * How to draw the two pages during a transition (canvas px). Returns transforms for the previous page
 * and the next page: translate (dx, dy), scale s about the centre, alpha, and a clip (width fraction or shape).
 * `dip` = a colour drawn over everything with alpha a; `prevOnTop` draws the previous page above the next.
 */
export function transitionLayers(type: string, p: number, W: number, H = W): { prev: TransitionLayer; next: TransitionLayer; dip?: { c: string; a: number }; prevOnTop?: boolean } {
  const prev: TransitionLayer = { dx: 0, s: 1, alpha: 1, clipX: 1 };
  const next: TransitionLayer = { dx: 0, s: 1, alpha: 1, clipX: 1 };
  switch (type) {
    case 'slide': next.dx = (1 - p) * W; break;
    case 'push': prev.dx = -p * W; next.dx = (1 - p) * W; break;
    case 'zoom': next.s = 0.7 + 0.3 * p; next.alpha = p; break;
    case 'wipe': next.clipX = p; break;
    case 'slide-up': next.dy = (1 - p) * H; break;
    case 'push-up': prev.dy = -p * H; next.dy = (1 - p) * H; break;
    case 'zoom-out': prev.s = 1 + 0.35 * p; prev.alpha = 1 - p; return { prev, next, prevOnTop: true };
    case 'wipe-down': next.clip = { k: 'rect', x0: 0, y0: 0, x1: 1, y1: p }; break;
    case 'iris': next.clip = { k: 'circle', r: p }; break;
    case 'blinds': next.clip = { k: 'blinds', n: 8, p }; break;
    case 'split': next.clip = { k: 'rect', x0: 0.5 - p / 2, y0: 0, x1: 0.5 + p / 2, y1: 1 }; break;
    case 'dip':
    case 'dip-black': {
      // first half: previous page fades into the colour; second half: next page fades out of it
      next.alpha = p < 0.5 ? 0 : 1;
      return { prev, next, dip: { c: type === 'dip' ? '#ffffff' : '#000000', a: 1 - Math.abs(1 - 2 * p) } };
    }
    case 'dissolve':
    default: next.alpha = p;
  }
  return { prev, next };
}

/** Time windows [start, end) inside a page where something moves (union). */
export function motionWindows(page: Pick<Page, 'objects'>, tp: TimelinePage): [number, number][] {
  const D = tp.ms;
  const w: [number, number][] = [];
  if (tp.transition) w.push([0, tp.transition.ms]);
  for (const o of page.objects) {
    const a = o.hidden ? undefined : o.anim;
    if (!a) continue;
    let es = 0;
    if (a.enter && PRESET_BY_ID[a.enter.type]) {
      const d0 = a.enter.delayMs ?? 0, ms = durOf(a.enter);
      w.push([d0, d0 + ms]);
      es = d0 + ms;
    }
    if (a.exit && PRESET_BY_ID[a.exit.type]) {
      const end = D - (a.exit.delayMs ?? 0);
      w.push([end - durOf(a.exit), end]);
    }
    if (a.emphasis && PRESET_BY_ID[a.emphasis.type]) w.push([es, a.emphasis.loop !== false ? D : es + durOf(a.emphasis)]);
  }
  const s = w.map(([x, y]) => [Math.max(0, x), Math.min(D, y)] as [number, number]).filter(([x, y]) => y > x).sort((p, q) => p[0] - q[0]);
  const out: [number, number][] = [];
  for (const iv of s) {
    const last = out[out.length - 1];
    if (last && iv[0] <= last[1]) last[1] = Math.max(last[1], iv[1]);
    else out.push([iv[0], iv[1]]);
  }
  return out;
}

/**
 * Poster / thumbnail time: the frame at `at` (default 50 %) of the timeline, moved forward to the first
 * moment where no entrance, exit or transition is playing (looping emphasis is ignored), so thumbnails never
 * catch an element half-way in. Falls back to `at` when the rest of that page never settles.
 */
export function posterTime(doc: Pick<DesignDoc, 'pages'>, tl: Timeline, at = 0.5): number {
  const t = tl.total * at;
  const { page } = locate(tl, t);
  const p = doc.pages.find((x) => x.id === page.id);
  if (!p) return t;
  const still = { ...p, objects: p.objects.map((o) => (o.anim?.emphasis ? { ...o, anim: { ...o.anim, emphasis: undefined } } : o)) };
  let local = t - page.start;
  for (const [a, b] of motionWindows(still, page)) if (local >= a && local < b) local = b;
  return local < page.ms ? page.start + local : t;
}

/** Share of the whole timeline (0..1) where anything moves — GIF size estimates use it. */
export function motionFraction(doc: Pick<DesignDoc, 'pages'>, tl: Timeline): number {
  if (!tl.total) return 0;
  let moving = 0;
  for (const tp of tl.pages) {
    const p = doc.pages.find((x) => x.id === tp.id);
    if (p) for (const [a, b] of motionWindows(p, tp)) moving += b - a;
  }
  return moving / tl.total;
}
