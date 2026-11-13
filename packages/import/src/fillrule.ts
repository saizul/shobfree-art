/**
 * The editor fills paths with the non-zero rule only. Even-odd paths (icons with holes, PDF glyph art) are
 * rewritten so that non-zero gives the same picture: every sub-path is re-oriented by its nesting depth
 * (even depth → clockwise, odd depth → counter-clockwise). Exact for non-self-intersecting sub-paths.
 */
import type { Seg } from './geom';

type Pt = [number, number];
interface Sub { segs: Seg[]; poly: Pt[]; area: number }

function split(segs: Seg[]): Seg[][] {
  const out: Seg[][] = [];
  let cur: Seg[] = [];
  for (const s of segs) {
    if (s.c === 'M' && cur.length) { out.push(cur); cur = []; }
    cur.push(s);
  }
  if (cur.length) out.push(cur);
  return out;
}

function flatten(sub: Seg[]): Pt[] {
  const pts: Pt[] = [];
  let px = 0, py = 0;
  for (const s of sub) {
    if (s.c === 'Z') continue;
    if (s.c === 'C') {
      for (let i = 1; i <= 8; i++) {
        const t = i / 8, u = 1 - t;
        pts.push([
          u * u * u * px + 3 * u * u * t * s.x1 + 3 * u * t * t * s.x2 + t * t * t * s.x,
          u * u * u * py + 3 * u * u * t * s.y1 + 3 * u * t * t * s.y2 + t * t * t * s.y,
        ]);
      }
    } else pts.push([s.x, s.y]);
    px = s.x;
    py = s.y;
  }
  return pts;
}

const areaOf = (p: Pt[]) => {
  let a = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i]!, [x2, y2] = p[(i + 1) % p.length]!;
    a += x1 * y2 - x2 * y1;
  }
  return a / 2;
};

function inside(pt: Pt, poly: Pt[]): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]!, [xj, yj] = poly[j]!;
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function reverse(sub: Seg[]): Seg[] {
  // points: start + end of each drawing segment
  const start = sub[0]!;
  if (start.c !== 'M') return sub;
  const closed = sub[sub.length - 1]!.c === 'Z';
  const draw = sub.filter((s) => s.c === 'L' || s.c === 'C') as Exclude<Seg, { c: 'Z' } | { c: 'M' }>[];
  if (!draw.length) return sub;
  const pts: Pt[] = [[start.x, start.y], ...draw.map((s) => [s.x, s.y] as Pt)];
  const out: Seg[] = [{ c: 'M', x: pts[pts.length - 1]![0], y: pts[pts.length - 1]![1] }];
  for (let i = draw.length - 1; i >= 0; i--) {
    const s = draw[i]!;
    const [tx, ty] = pts[i]!;
    out.push(s.c === 'C' ? { c: 'C', x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1, x: tx, y: ty } : { c: 'L', x: tx, y: ty });
  }
  if (closed) out.push({ c: 'Z' });
  return out;
}

export function evenOddToNonZero(segs: Seg[]): Seg[] {
  const parts = split(segs);
  if (parts.length < 2) return segs;
  const subs: Sub[] = parts.map((s) => {
    const poly = flatten(s);
    return { segs: s, poly, area: areaOf(poly) };
  });
  if (subs.length > 400) return segs; // too complex to be worth it
  const out: Seg[] = [];
  subs.forEach((s, i) => {
    if (s.poly.length < 3 || s.area === 0) { out.push(...s.segs); return; }
    // nesting depth = number of other sub-paths containing a vertex of this one
    const probe = s.poly[0]!;
    let depth = 0;
    subs.forEach((o, j) => {
      if (i !== j && o.poly.length >= 3 && Math.abs(o.area) > Math.abs(s.area) * 0.999 && inside(probe, o.poly)) depth++;
    });
    const want = depth % 2 === 0 ? 1 : -1;
    out.push(...(Math.sign(s.area) === want ? s.segs : reverse(s.segs)));
  });
  return out;
}
