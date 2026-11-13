/**
 * WP25 — tiny path toolkit for the code-built element library (pure, deterministic).
 * Paths use only M/L/C/Q/Z (no arcs) so they scale non-uniformly and export cleanly. Shapes fill with the
 * non-zero rule, so holes are drawn with the opposite winding (`cw = false`).
 */
export type Pt = [number, number];

export const f = (n: number) => (Math.round(n * 10) / 10).toString();
const p = ([x, y]: Pt) => `${f(x)} ${f(y)}`;

/** Closed polygon (clockwise in screen space when the points are). */
export const poly = (pts: Pt[], cw = true) => {
  const q = cw ? pts : [...pts].reverse();
  return `M${p(q[0]!)}` + q.slice(1).map((x) => `L${p(x)}`).join('') + 'Z';
};
/** Open polyline. */
export const pline = (pts: Pt[]) => `M${p(pts[0]!)}` + pts.slice(1).map((x) => `L${p(x)}`).join('');

/** n points on a circle (first at the top, clockwise). */
export function radial(cx: number, cy: number, r: number, n: number, rot = 0, ry = r): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + rot + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + ry * Math.sin(a)] as Pt;
  });
}
export function starPts(cx: number, cy: number, R: number, r: number, n: number, rot = 0, Ry = R, ry = r): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + rot + (i * Math.PI) / n;
    const rr = i % 2 ? r : R, rry = i % 2 ? ry : Ry;
    out.push([cx + rr * Math.cos(a), cy + rry * Math.sin(a)]);
  }
  return out;
}

const K = 0.5523;
/** Ellipse as 4 cubics (clockwise; cw=false for a hole). */
export function ellipse(cx: number, cy: number, rx: number, ry = rx, cw = true): string {
  const kx = rx * K, ky = ry * K;
  if (cw)
    return `M${p([cx, cy - ry])}C${p([cx + kx, cy - ry])} ${p([cx + rx, cy - ky])} ${p([cx + rx, cy])}C${p([cx + rx, cy + ky])} ${p([cx + kx, cy + ry])} ${p([cx, cy + ry])}` +
      `C${p([cx - kx, cy + ry])} ${p([cx - rx, cy + ky])} ${p([cx - rx, cy])}C${p([cx - rx, cy - ky])} ${p([cx - kx, cy - ry])} ${p([cx, cy - ry])}Z`;
  return `M${p([cx, cy - ry])}C${p([cx - kx, cy - ry])} ${p([cx - rx, cy - ky])} ${p([cx - rx, cy])}C${p([cx - rx, cy + ky])} ${p([cx - kx, cy + ry])} ${p([cx, cy + ry])}` +
    `C${p([cx + kx, cy + ry])} ${p([cx + rx, cy + ky])} ${p([cx + rx, cy])}C${p([cx + rx, cy - ky])} ${p([cx + kx, cy - ry])} ${p([cx, cy - ry])}Z`;
}
export const circle = (cx: number, cy: number, r: number, cw = true) => ellipse(cx, cy, r, r, cw);
export const ring = (cx: number, cy: number, R: number, r: number) => circle(cx, cy, R) + circle(cx, cy, r, false);

/** Rounded rectangle (quadratic corners). */
export function rrect(x: number, y: number, w: number, h: number, r = 0, cw = true): string {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  if (!r) return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cw);
  const s = `M${p([x + r, y])}L${p([x + w - r, y])}Q${p([x + w, y])} ${p([x + w, y + r])}L${p([x + w, y + h - r])}Q${p([x + w, y + h])} ${p([x + w - r, y + h])}` +
    `L${p([x + r, y + h])}Q${p([x, y + h])} ${p([x, y + h - r])}L${p([x, y + r])}Q${p([x, y])} ${p([x + r, y])}Z`;
  if (cw) return s;
  return `M${p([x + r, y])}Q${p([x, y])} ${p([x, y + r])}L${p([x, y + h - r])}Q${p([x, y + h])} ${p([x + r, y + h])}L${p([x + w - r, y + h])}Q${p([x + w, y + h])} ${p([x + w, y + h - r])}` +
    `L${p([x + w, y + r])}Q${p([x + w, y])} ${p([x + w - r, y])}Z`;
}
export const rect = (x: number, y: number, w: number, h: number, cw = true) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cw);

/** Smooth closed curve through points (Catmull-Rom -> cubic). */
export function smoothClosed(pts: Pt[], tension = 1): string {
  const n = pts.length;
  let d = `M${p(pts[0]!)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, p3 = pts[(i + 2) % n]!;
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += `C${p(c1)} ${p(c2)} ${p(p2)}`;
  }
  return d + 'Z';
}
/** Smooth open curve through points. */
export function smoothOpen(pts: Pt[]): string {
  let d = `M${p(pts[0]!)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    d += `C${p([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${p([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${p(p2)}`;
  }
  return d;
}

/** Seeded PRNG (LCG) — same seed, same element, every time. */
export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Organic blob inside a w x h box. */
export function blob(w: number, h: number, seed: number, n = 7, irregular = 0.28): string {
  const r = rng(seed);
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (r() - 0.5) * 0.4;
    const k = 1 - irregular + r() * irregular;
    return [w / 2 + (w / 2) * k * Math.cos(a), h / 2 + (h / 2) * k * Math.sin(a)];
  });
  return smoothClosed(pts);
}

/** Sine wave polyline from x0 to x1 around y (stroke path). */
export function wave(x0: number, x1: number, y: number, amp: number, periods: number): string {
  const n = Math.max(8, Math.round(periods * 16));
  return smoothOpen(Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y + Math.sin((i / n) * periods * 2 * Math.PI) * amp] as Pt));
}
export function zigzag(x0: number, x1: number, y: number, amp: number, teeth: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= teeth * 2; i++) pts.push([x0 + ((x1 - x0) * i) / (teeth * 2), y + (i % 2 ? amp : -amp)]);
  return pline(pts);
}

/** Scalloped (wavy-edged) circle: n bumps. */
export function scallop(cx: number, cy: number, R: number, n: number, depth = 0.08): string {
  const pts: Pt[] = [];
  const m = n * 6;
  for (let i = 0; i < m; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / m;
    const r = R * (1 - depth + depth * Math.cos(((i % 6) / 6) * 2 * Math.PI));
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return smoothClosed(pts, 0.9);
}

/** Arrow head triangle pointing along angle `a` with the tip at (x, y). */
export function head(x: number, y: number, a: number, len: number, wid: number): string {
  const bx = x - Math.cos(a) * len, by = y - Math.sin(a) * len;
  const nx = -Math.sin(a) * wid / 2, ny = Math.cos(a) * wid / 2;
  return poly([[x, y], [bx + nx, by + ny], [bx - nx, by - ny]]);
}

/** Thick "lens" stroke from (x0,y0) to (x1,y1), widest in the middle (brush-like). */
export function taper(x0: number, y0: number, x1: number, y1: number, wid: number, bend = 0): string {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, a = Math.atan2(y1 - y0, x1 - x0);
  const nx = -Math.sin(a), ny = Math.cos(a);
  const t: Pt = [mx + nx * (wid + bend), my + ny * (wid + bend)], b: Pt = [mx - nx * (wid - bend), my - ny * (wid - bend)];
  return `M${p([x0, y0])}Q${p(t)} ${p([x1, y1])}Q${p(b)} ${p([x0, y0])}Z`;
}

/** Points sampled along a cubic-free polyline description, rotated around a centre. */
export const rot = ([x, y]: Pt, cx: number, cy: number, a: number): Pt => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];

/** Bounding box of the numbers in a path (control points included; good enough for tests). */
export function pathBounds(d: string) {
  const nums = (d.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) { x0 = Math.min(x0, nums[i]!); x1 = Math.max(x1, nums[i]!); y0 = Math.min(y0, nums[i + 1]!); y1 = Math.max(y1, nums[i + 1]!); }
  return { x0, y0, x1, y1 };
}
