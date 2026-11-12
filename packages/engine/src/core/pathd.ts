/**
 * SVG path data helpers (DOM-free): parse to absolute segments, scale, translate, sample, bounds.
 * Used for freehand drawings (`path` objects) so resizing a drawing rescales its `d`, and by the UI eraser.
 */
export type PSeg =
  | { c: 'M' | 'L'; p: [number, number] }
  | { c: 'C'; p: [number, number, number, number, number, number] }
  | { c: 'Q'; p: [number, number, number, number] }
  | { c: 'A'; p: [number, number, number, number, number, number, number] }
  | { c: 'Z'; p: [] };

const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

/** Parses any SVG path into absolute M/L/C/Q/A/Z segments (H/V → L, S/T → C/Q). */
export function parsePath(d: string): PSeg[] {
  const out: PSeg[] = [];
  const re = /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g;
  let x = 0, y = 0, sx = 0, sy = 0;
  let lastC: [number, number] | null = null, lastQ: [number, number] | null = null;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const cmd = m[1]!;
    const lc = cmd.toLowerCase();
    const rel = cmd !== cmd.toUpperCase();
    const nums = (m[2]!.match(NUM) ?? []).map(Number);
    const n = ARGS[lc]!;
    if (lc === 'z') { out.push({ c: 'Z', p: [] }); x = sx; y = sy; lastC = lastQ = null; continue; }
    for (let i = 0; i + n <= nums.length; i += n) {
      const a = nums.slice(i, i + n);
      const ox = rel ? x : 0, oy = rel ? y : 0;
      const first = i === 0;
      switch (lc) {
        case 'm':
          x = a[0]! + ox; y = a[1]! + oy;
          if (first) { out.push({ c: 'M', p: [x, y] }); sx = x; sy = y; } else out.push({ c: 'L', p: [x, y] });
          lastC = lastQ = null;
          break;
        case 'l': x = a[0]! + ox; y = a[1]! + oy; out.push({ c: 'L', p: [x, y] }); lastC = lastQ = null; break;
        case 'h': x = a[0]! + (rel ? x : 0); out.push({ c: 'L', p: [x, y] }); lastC = lastQ = null; break;
        case 'v': y = a[0]! + (rel ? y : 0); out.push({ c: 'L', p: [x, y] }); lastC = lastQ = null; break;
        case 'c': {
          const p: [number, number, number, number, number, number] = [a[0]! + ox, a[1]! + oy, a[2]! + ox, a[3]! + oy, a[4]! + ox, a[5]! + oy];
          out.push({ c: 'C', p }); lastC = [p[2], p[3]]; lastQ = null; x = p[4]; y = p[5];
          break;
        }
        case 's': {
          const c1: [number, number] = lastC ? [2 * x - lastC[0], 2 * y - lastC[1]] : [x, y];
          const p: [number, number, number, number, number, number] = [c1[0], c1[1], a[0]! + ox, a[1]! + oy, a[2]! + ox, a[3]! + oy];
          out.push({ c: 'C', p }); lastC = [p[2], p[3]]; lastQ = null; x = p[4]; y = p[5];
          break;
        }
        case 'q': {
          const p: [number, number, number, number] = [a[0]! + ox, a[1]! + oy, a[2]! + ox, a[3]! + oy];
          out.push({ c: 'Q', p }); lastQ = [p[0], p[1]]; lastC = null; x = p[2]; y = p[3];
          break;
        }
        case 't': {
          const c1: [number, number] = lastQ ? [2 * x - lastQ[0], 2 * y - lastQ[1]] : [x, y];
          const p: [number, number, number, number] = [c1[0], c1[1], a[0]! + ox, a[1]! + oy];
          out.push({ c: 'Q', p }); lastQ = c1; lastC = null; x = p[2]; y = p[3];
          break;
        }
        case 'a': {
          const p: [number, number, number, number, number, number, number] = [a[0]!, a[1]!, a[2]!, a[3]!, a[4]!, a[5]! + ox, a[6]! + oy];
          out.push({ c: 'A', p }); x = p[5]; y = p[6]; lastC = lastQ = null;
          break;
        }
      }
    }
  }
  return out;
}

const f = (v: number) => String(Math.round(v * 100) / 100);

export function serializePath(segs: PSeg[]): string {
  let s = '';
  for (const g of segs) s += g.c + (g.p as number[]).map(f).join(' ');
  return s;
}

/** Maps every point (x, y) → (x·sx + tx, y·sy + ty). Arc radii scale with |sx|, |sy| (exact for unrotated arcs). */
export function mapPath(d: string, sx: number, sy: number, tx = 0, ty = 0): string {
  const X = (v: number) => v * sx + tx, Y = (v: number) => v * sy + ty;
  return serializePath(parsePath(d).map((g): PSeg => {
    switch (g.c) {
      case 'M': case 'L': return { c: g.c, p: [X(g.p[0]), Y(g.p[1])] };
      case 'C': return { c: 'C', p: [X(g.p[0]), Y(g.p[1]), X(g.p[2]), Y(g.p[3]), X(g.p[4]), Y(g.p[5])] };
      case 'Q': return { c: 'Q', p: [X(g.p[0]), Y(g.p[1]), X(g.p[2]), Y(g.p[3])] };
      case 'A': return { c: 'A', p: [g.p[0] * Math.abs(sx), g.p[1] * Math.abs(sy), g.p[2], g.p[3], sx * sy < 0 ? 1 - g.p[4] : g.p[4], X(g.p[5]), Y(g.p[6])] };
      default: return g;
    }
  }));
}
export const scalePathD = (d: string, sx: number, sy: number) => mapPath(d, sx, sy);

/** Points along the path, about every `step` units (arcs are approximated by their chord). Sub-paths split with NaN. */
export function samplePath(d: string, step = 4): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  let x = 0, y = 0, sx = 0, sy = 0;
  const seg = (n: number, at: (t: number) => [number, number]) => { for (let i = 1; i <= n; i++) { const [px, py] = at(i / n); pts.push({ x: px, y: py }); } };
  for (const g of parsePath(d)) {
    switch (g.c) {
      case 'M': if (pts.length) pts.push({ x: NaN, y: NaN }); x = sx = g.p[0]; y = sy = g.p[1]; pts.push({ x, y }); break;
      case 'L': case 'Z': {
        const [ex, ey] = g.c === 'L' ? g.p : [sx, sy];
        const n = Math.max(1, Math.ceil(Math.hypot(ex - x, ey - y) / step));
        const x0 = x, y0 = y;
        seg(n, (t) => [x0 + (ex - x0) * t, y0 + (ey - y0) * t]);
        x = ex; y = ey;
        break;
      }
      case 'C': {
        const [a, b, c, e, gx, gy] = g.p, x0 = x, y0 = y;
        const len = Math.hypot(a - x0, b - y0) + Math.hypot(c - a, e - b) + Math.hypot(gx - c, gy - e);
        seg(Math.max(2, Math.ceil(len / step)), (t) => { const u = 1 - t; return [u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * gx, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * gy]; });
        x = gx; y = gy;
        break;
      }
      case 'Q': {
        const [a, b, gx, gy] = g.p, x0 = x, y0 = y;
        const len = Math.hypot(a - x0, b - y0) + Math.hypot(gx - a, gy - b);
        seg(Math.max(2, Math.ceil(len / step)), (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * a + t * t * gx, u * u * y0 + 2 * u * t * b + t * t * gy]; });
        x = gx; y = gy;
        break;
      }
      case 'A': {
        const ex = g.p[5], ey = g.p[6], x0 = x, y0 = y;
        seg(Math.max(1, Math.ceil(Math.hypot(ex - x0, ey - y0) / step)), (t) => [x0 + (ex - x0) * t, y0 + (ey - y0) * t]);
        x = ex; y = ey;
        break;
      }
    }
  }
  return pts;
}

/** Distance from a point to the sampled path (Infinity for an empty path). */
export function distToPath(d: string, pt: { x: number; y: number }, step = 3): number {
  const pts = samplePath(d, step);
  let best = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]!, b = pts[i + 1];
    if (Number.isNaN(a.x)) continue;
    if (!b || Number.isNaN(b.x)) { best = Math.min(best, Math.hypot(pt.x - a.x, pt.y - a.y)); continue; }
    const vx = b.x - a.x, vy = b.y - a.y;
    const L = vx * vx + vy * vy;
    const t = L ? Math.max(0, Math.min(1, ((pt.x - a.x) * vx + (pt.y - a.y) * vy) / L)) : 0;
    best = Math.min(best, Math.hypot(pt.x - (a.x + vx * t), pt.y - (a.y + vy * t)));
  }
  return best;
}

/** Bounding box of the sampled path. */
export function pathBounds(d: string): { x: number; y: number; w: number; h: number } {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of samplePath(d, 2)) {
    if (Number.isNaN(p.x)) continue;
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
  }
  return x0 === Infinity ? { x: 0, y: 0, w: 0, h: 0 } : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/* ---------- freehand smoothing ---------- */
type P = { x: number; y: number };

/** Ramer–Douglas–Peucker simplification. */
export function simplify(pts: P[], eps: number): P[] {
  if (pts.length < 3) return pts.slice();
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const A = pts[a]!, B = pts[b]!;
    const vx = B.x - A.x, vy = B.y - A.y, L = Math.hypot(vx, vy) || 1;
    let best = -1, bi = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((pts[i]!.x - A.x) * vy - (pts[i]!.y - A.y) * vx) / L;
      if (d > best) { best = d; bi = i; }
    }
    if (best > eps) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

/** Smooth path through points (Catmull–Rom → cubic Béziers). A single point becomes a dot. */
export function smoothPathD(raw: P[], eps = 0.8): string {
  const pts = simplify(raw, eps);
  if (!pts.length) return '';
  if (pts.length === 1) { const p = pts[0]!; return `M${f(p.x)} ${f(p.y)}L${f(p.x + 0.01)} ${f(p.y)}`; }
  if (pts.length === 2) return `M${f(pts[0]!.x)} ${f(pts[0]!.y)}L${f(pts[1]!.x)} ${f(pts[1]!.y)}`;
  let d = `M${f(pts[0]!.x)} ${f(pts[0]!.y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}
