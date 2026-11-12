import type { Rect } from '../core';

/** A smart-guide line in page px (axis 'x' = vertical line at x=pos). */
export interface GuideLine {
  axis: 'x' | 'y';
  pos: number;
  from: number;
  to: number;
  kind: 'page' | 'object' | 'user';
}

interface Cand {
  v: number;
  from: number;
  to: number;
  kind: GuideLine['kind'];
}

export interface SnapTargets {
  xs: Cand[];
  ys: Cand[];
}

export function buildSnapTargets(page: { w: number; h: number }, others: Rect[], user: { x: number[]; y: number[] }): SnapTargets {
  const xs: Cand[] = [
    { v: 0, from: 0, to: page.h, kind: 'page' },
    { v: page.w / 2, from: 0, to: page.h, kind: 'page' },
    { v: page.w, from: 0, to: page.h, kind: 'page' },
  ];
  const ys: Cand[] = [
    { v: 0, from: 0, to: page.w, kind: 'page' },
    { v: page.h / 2, from: 0, to: page.w, kind: 'page' },
    { v: page.h, from: 0, to: page.w, kind: 'page' },
  ];
  for (const r of others) {
    for (const v of [r.x, r.x + r.w / 2, r.x + r.w]) xs.push({ v, from: r.y, to: r.y + r.h, kind: 'object' });
    for (const v of [r.y, r.y + r.h / 2, r.y + r.h]) ys.push({ v, from: r.x, to: r.x + r.w, kind: 'object' });
  }
  for (const v of user.x) xs.push({ v, from: -1e5, to: 1e5, kind: 'user' });
  for (const v of user.y) ys.push({ v, from: -1e5, to: 1e5, kind: 'user' });
  return { xs, ys };
}

function axisSnap(lines: number[], cands: Cand[], thr: number) {
  let best: { d: number } | undefined;
  for (const l of lines)
    for (const c of cands) {
      const d = c.v - l;
      if (Math.abs(d) <= thr && (!best || Math.abs(d) < Math.abs(best.d))) best = { d };
    }
  return best?.d;
}

/**
 * Snap a moving rect (page px) to page edges/centre, other objects' edges/centres, user guides
 * and an optional grid. thr is in page px. Returns the offset to apply and the guides to draw.
 */
export function snapRect(r: Rect, t: SnapTargets, thr: number, grid = 0): { dx: number; dy: number; guides: GuideLine[] } {
  const lx = [r.x, r.x + r.w / 2, r.x + r.w],
    ly = [r.y, r.y + r.h / 2, r.y + r.h];
  let dx = axisSnap(lx, t.xs, thr),
    dy = axisSnap(ly, t.ys, thr);
  if (dx === undefined && grid > 0) {
    const g = Math.round(r.x / grid) * grid - r.x;
    if (Math.abs(g) <= thr) dx = g;
  }
  if (dy === undefined && grid > 0) {
    const g = Math.round(r.y / grid) * grid - r.y;
    if (Math.abs(g) <= thr) dy = g;
  }
  const ox = dx ?? 0,
    oy = dy ?? 0;
  const guides: GuideLine[] = [];
  const nr = { x: r.x + ox, y: r.y + oy, w: r.w, h: r.h };
  const seen = new Set<string>();
  if (dx !== undefined)
    for (const l of [nr.x, nr.x + nr.w / 2, nr.x + nr.w])
      for (const c of t.xs)
        if (Math.abs(c.v - l) < 0.5 && !seen.has('x' + c.v + c.kind)) {
          seen.add('x' + c.v + c.kind);
          guides.push({ axis: 'x', pos: c.v, from: Math.min(nr.y, c.from), to: Math.max(nr.y + nr.h, c.to), kind: c.kind });
        }
  if (dy !== undefined)
    for (const l of [nr.y, nr.y + nr.h / 2, nr.y + nr.h])
      for (const c of t.ys)
        if (Math.abs(c.v - l) < 0.5 && !seen.has('y' + c.v + c.kind)) {
          seen.add('y' + c.v + c.kind);
          guides.push({ axis: 'y', pos: c.v, from: Math.min(nr.x, c.from), to: Math.max(nr.x + nr.w, c.to), kind: c.kind });
        }
  return { dx: ox, dy: oy, guides };
}

/** Snap distance in page px: a constant number of SCREEN px (more for fingers), whatever the zoom. */
export function snapThreshold(zoom: number, touch = false): number {
  return (touch ? 10 : 6) / Math.max(1e-3, zoom);
}

/** One equal-spacing hint: gaps of the same size along an axis ('x' = horizontal gaps). */
export interface SpacingHint {
  axis: 'x' | 'y';
  gap: number;
  /** Each gap: from..to along the axis, drawn at cross-axis position `at`. */
  segs: { from: number; to: number; at: number }[];
}

interface Span {
  a0: number; // start along the axis
  a1: number; // end along the axis
  c0: number; // cross-axis start
  c1: number; // cross-axis end
}

const spanOf = (r: Rect, axis: 'x' | 'y'): Span =>
  axis === 'x' ? { a0: r.x, a1: r.x + r.w, c0: r.y, c1: r.y + r.h } : { a0: r.y, a1: r.y + r.h, c0: r.x, c1: r.x + r.w };

const crossMid = (p: Span, q: Span) => (Math.max(p.c0, q.c0) + Math.min(p.c1, q.c1)) / 2;

/**
 * Equal-spacing ("distribution") snapping along one axis. Only objects that overlap the moving rect on the
 * cross axis count (same row / column). Candidates: centred between the nearest neighbours, or the same gap
 * as an existing pair placed after the left / before the right neighbour. Returns the offset (undefined = none
 * within thr) and the hints to draw for the snapped position.
 */
export function spacingAxis(r: Rect, others: Rect[], thr: number, axis: 'x' | 'y'): { d?: number; hint?: SpacingHint } {
  const m = spanOf(r, axis);
  const row = others.map((o) => spanOf(o, axis)).filter((s) => s.c0 < m.c1 && s.c1 > m.c0);
  if (row.length < 2) return {};
  row.sort((p, q) => p.a0 - q.a0);
  const mc = (m.a0 + m.a1) / 2;
  const len = m.a1 - m.a0;
  let L: Span | undefined, R: Span | undefined;
  for (const s of row) {
    if (s.a1 <= mc && (!L || s.a1 > L.a1)) L = s;
    if (s.a0 >= mc && (!R || s.a0 < R.a0)) R = s;
  }
  // existing gaps between neighbouring objects of the row (pairs the moving rect does not sit between)
  const pairs: { p: Span; q: Span; g: number }[] = [];
  for (let i = 0; i + 1 < row.length; i++) {
    const p = row[i]!,
      q = row[i + 1]!;
    const g = q.a0 - p.a1;
    if (g <= 0.5 || (p.a1 <= mc && q.a0 >= mc)) continue;
    pairs.push({ p, q, g });
  }
  type Cand = { a0: number; g: number };
  const cands: Cand[] = [];
  const at = (a0: number): Span => ({ ...m, a0, a1: a0 + len });
  if (L && R) {
    const g = (R.a0 - L.a1 - len) / 2;
    if (g > 0.5) cands.push({ a0: L.a1 + g, g });
  }
  for (const { g } of pairs) {
    if (L) cands.push({ a0: L.a1 + g, g });
    if (R) cands.push({ a0: R.a0 - g - len, g });
  }
  let best: Cand | undefined;
  for (const c of cands) if (Math.abs(c.a0 - m.a0) <= thr && (!best || Math.abs(c.a0 - m.a0) < Math.abs(best.a0 - m.a0))) best = c;
  if (!best) return {};
  const placed = at(best.a0);
  const g = best.g;
  const segs: SpacingHint['segs'] = [];
  const eq = (v: number) => Math.abs(v - g) < 0.5;
  if (L && eq(placed.a0 - L.a1)) segs.push({ from: L.a1, to: placed.a0, at: crossMid(L, placed) });
  if (R && eq(R.a0 - placed.a1)) segs.push({ from: placed.a1, to: R.a0, at: crossMid(placed, R) });
  for (const pr of pairs) if (eq(pr.g)) segs.push({ from: pr.p.a1, to: pr.q.a0, at: crossMid(pr.p, pr.q) });
  return { d: best.a0 - m.a0, hint: segs.length >= 2 ? { axis, gap: g, segs } : undefined };
}

/**
 * Edge/centre snapping (snapRect) combined with equal-spacing snapping. Per axis the closer of the two wins.
 * Returns the offset, the edge guides and the spacing hints for the final position.
 */
export function snapWithSpacing(
  r: Rect,
  t: SnapTargets,
  others: Rect[],
  thr: number,
  grid = 0,
): { dx: number; dy: number; guides: GuideLine[]; spacing: SpacingHint[] } {
  const s = snapRect(r, t, thr, grid);
  const edgeX = s.guides.some((g) => g.axis === 'x') ? s.dx : undefined;
  const edgeY = s.guides.some((g) => g.axis === 'y') ? s.dy : undefined;
  const sx = spacingAxis(r, others, thr, 'x'),
    sy = spacingAxis(r, others, thr, 'y');
  const useX = sx.d !== undefined && (edgeX === undefined || Math.abs(sx.d) < Math.abs(edgeX) - 1e-6);
  const useY = sy.d !== undefined && (edgeY === undefined || Math.abs(sy.d) < Math.abs(edgeY) - 1e-6);
  const dx = useX ? sx.d! : s.dx,
    dy = useY ? sy.d! : s.dy;
  if (!useX && !useY) {
    // spacing that coincides with the edge snap is still worth showing
    const fr = { x: r.x + dx, y: r.y + dy, w: r.w, h: r.h };
    const spacing = [spacingAxis(fr, others, 0.5, 'x').hint, spacingAxis(fr, others, 0.5, 'y').hint].filter((h): h is SpacingHint => !!h);
    return { ...s, spacing };
  }
  // recompute edge guides + hints for the final position
  const fr = { x: r.x + dx, y: r.y + dy, w: r.w, h: r.h };
  const g2 = snapRect(fr, t, 0.5, 0).guides;
  const spacing = [spacingAxis(fr, others, 0.5, 'x').hint, spacingAxis(fr, others, 0.5, 'y').hint].filter((h): h is SpacingHint => !!h);
  return { dx, dy, guides: g2, spacing };
}
