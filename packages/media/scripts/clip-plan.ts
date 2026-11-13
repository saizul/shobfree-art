/**
 * Pure helpers for the hover-preview clips (WP22, scripts/video-clips.ts). No DOM, no Node APIs: unit-tested.
 *
 * A clip replays the start of the template's timeline up to its poster moment (the frame the card shows),
 * sped up so the whole entrance sequence fits in ~2.6 s, then holds the poster frame. Because the last frame IS
 * the poster, swapping back to the thumbnail on mouse-leave (or at the loop point) never jumps.
 */
export interface ClipOptions {
  /** Target length of the moving part (ms). */
  clipMs?: number;
  /** Fastest speed-up (×). Longer windows start later so the end (poster) is always reached. */
  maxSpeed?: number;
  fps?: number;
  /** Hold the final (poster) frame this long before the loop restarts (ms). */
  holdMs?: number;
}

export interface ClipPlan {
  /** Source timeline window [start, end] (ms). */
  srcStart: number;
  srcEnd: number;
  speed: number;
  /** Source time (ms) of every frame, in order. */
  times: number[];
  /** Display duration of every frame (ms, integers, sum = clip length). The last one includes the hold. */
  delays: number[];
  /** Total clip length (ms). */
  totalMs: number;
}

export const CLIP_DEFAULTS: Required<ClipOptions> = { clipMs: 2600, maxSpeed: 5, fps: 12, holdMs: 600 };

/**
 * @param totalMs  timeline length of the template
 * @param posterMs poster time (posterTime(): 50 % moved to a settled moment)
 */
export function clipPlan(totalMs: number, posterMs: number, o: ClipOptions = {}): ClipPlan {
  const { clipMs, maxSpeed, fps, holdMs } = { ...CLIP_DEFAULTS, ...o };
  // when the poster comes very early (only looping emphasis moves) show the first seconds instead
  let end = Math.min(totalMs, posterMs >= 600 ? posterMs : Math.min(totalMs, clipMs));
  if (end <= 0) end = Math.min(totalMs, clipMs);
  const maxWin = clipMs * maxSpeed;
  const start = Math.max(0, end - maxWin);
  const win = end - start;
  // real speed when the window already fits (never slow-motion), else squeeze it into clipMs
  const playMs = win <= clipMs ? Math.max(1, win) : clipMs;
  const speed = win > 0 ? win / playMs : 1;
  const n = Math.max(1, Math.round((playMs * fps) / 1000));
  const times: number[] = [];
  const delays: number[] = [];
  let acc = 0;
  for (let i = 0; i <= n; i++) {
    times.push(Math.round(start + (win * i) / n));
    // integer delays without drift: frame i covers [i, i+1) * playMs / n
    const next = i < n ? Math.round((playMs * (i + 1)) / n) : playMs;
    delays.push(next - acc);
    acc = next;
  }
  // the last frame (= poster) carries the hold; frame 0 has 0 delay rounding guard
  delays[delays.length - 1] = (delays[delays.length - 1] ?? 0) + holdMs;
  for (let i = 0; i < delays.length; i++) if (delays[i]! < 1) delays[i] = 1;
  return { srcStart: start, srcEnd: end, speed, times, delays, totalMs: delays.reduce((a, b) => a + b, 0) };
}

/** Size of a clip for a template: long side `long`, even numbers (H.264 needs them; harmless for WebP). */
export function clipSize(w: number, h: number, long = 320): { w: number; h: number; scale: number } {
  const scale = long / Math.max(w, h);
  const even = (v: number) => Math.max(2, Math.round(v / 2) * 2);
  return { w: even(w * scale), h: even(h * scale), scale };
}

/** Cache file name: `<id>-<16 hex>.<ext>` (same scheme as video-thumbs). */
export const cacheName = (id: string, hash: string, ext: string) => `${id}-${hash.slice(0, 16)}.${ext}`;
/** True for an older cache entry of the same template (any hash). */
export const isOldCacheEntry = (file: string, id: string, ext: string) => file.startsWith(`${id}-`) && file.length === id.length + 18 + ext.length && file.endsWith(`.${ext}`);

/** Split `items` into `n` round-robin shards (parallel workers get similar mixes of long and short templates). */
export function shard<T>(items: T[], n: number): T[][] {
  const out: T[][] = Array.from({ length: Math.max(1, n) }, () => []);
  items.forEach((x, i) => out[i % out.length]!.push(x));
  return out.filter((s) => s.length);
}

/** Budget summary in bytes: average, max, total, and ids over the hard cap. */
export function budget(sizes: Record<string, number>, cap = 150_000) {
  const v = Object.values(sizes);
  const total = v.reduce((a, b) => a + b, 0);
  return { count: v.length, avg: v.length ? total / v.length : 0, max: v.length ? Math.max(...v) : 0, total, over: Object.entries(sizes).filter(([, b]) => b > cap).map(([id]) => id) };
}
