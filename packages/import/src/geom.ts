/** Affine matrices and path geometry shared by every importer. Pure, DOM-free. */

/** [a, b, c, d, e, f] — same layout as SVG `matrix()` / canvas `setTransform`. */
export type Mat = [number, number, number, number, number, number];
export const I: Mat = [1, 0, 0, 1, 0, 0];

export function mul(m: Mat, n: Mat): Mat {
  // m · n  (apply n first, then m)
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}
export const apply = (m: Mat, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
export const translate = (x: number, y: number): Mat => [1, 0, 0, 1, x, y];
export const scale = (x: number, y = x): Mat => [x, 0, 0, y, 0, 0];
export function rotate(deg: number, cx = 0, cy = 0): Mat {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r),
    s = Math.sin(r);
  const m: Mat = [c, s, -s, c, 0, 0];
  return cx || cy ? mul(translate(cx, cy), mul(m, translate(-cx, -cy))) : m;
}
export function invert(m: Mat): Mat {
  const det = m[0] * m[3] - m[1] * m[2] || 1e-12;
  return [m[3] / det, -m[1] / det, -m[2] / det, m[0] / det, (m[2] * m[5] - m[3] * m[4]) / det, (m[1] * m[4] - m[0] * m[5]) / det];
}
/** Average linear scale of a matrix (for stroke widths, font sizes). */
export const scaleOf = (m: Mat) => Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 0;

/**
 * Splits a matrix into translate · rotate · scale(sx, sy) when it has no skew.
 * Returns null when it skews (then shapes must be flattened to paths).
 */
export function decompose(m: Mat): { rot: number; sx: number; sy: number; flip: boolean } | null {
  const sx = Math.hypot(m[0], m[1]);
  const det = m[0] * m[3] - m[1] * m[2];
  if (sx < 1e-9 || Math.abs(det) < 1e-12) return null;
  const sy = det / sx;
  // skew = dot of the two column vectors
  const dot = m[0] * m[2] + m[1] * m[3];
  if (Math.abs(dot / (sx * Math.abs(sy))) > 1e-3) return null;
  return { rot: (Math.atan2(m[1], m[0]) * 180) / Math.PI, sx, sy: Math.abs(sy), flip: sy < 0 };
}

/** Parses an SVG transform list. */
export function parseTransform(s: string | undefined): Mat {
  if (!s) return I;
  let m: Mat = I;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(s))) {
    const a = nums(r[2]!);
    let t: Mat = I;
    switch (r[1]) {
      case 'matrix':
        if (a.length >= 6) t = [a[0]!, a[1]!, a[2]!, a[3]!, a[4]!, a[5]!];
        break;
      case 'translate':
        t = translate(a[0] ?? 0, a[1] ?? 0);
        break;
      case 'scale':
        t = scale(a[0] ?? 1, a[1] ?? a[0] ?? 1);
        break;
      case 'rotate':
        t = rotate(a[0] ?? 0, a[1] ?? 0, a[2] ?? 0);
        break;
      case 'skewX':
        t = [1, 0, Math.tan(((a[0] ?? 0) * Math.PI) / 180), 1, 0, 0];
        break;
      case 'skewY':
        t = [1, Math.tan(((a[0] ?? 0) * Math.PI) / 180), 0, 1, 0, 0];
        break;
    }
    m = mul(m, t);
  }
  return m;
}

export function nums(s: string): number[] {
  const out: number[] = [];
  const re = /[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(s))) out.push(parseFloat(r[0]));
  return out;
}

/* ---------------- paths ---------------- */

/** Normalised segment: absolute M / L / C / Z only. */
export type Seg = { c: 'M'; x: number; y: number } | { c: 'L'; x: number; y: number } | { c: 'C'; x1: number; y1: number; x2: number; y2: number; x: number; y: number } | { c: 'Z' };

/** Parses SVG path data (all commands incl. arcs and relative forms) into absolute M/L/C/Z segments. */
export function parsePathD(d: string): Seg[] {
  const out: Seg[] = [];
  const tok = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) ?? [];
  let i = 0;
  let cmd = '';
  let x = 0,
    y = 0,
    sx = 0,
    sy = 0;
  let lcx = 0,
    lcy = 0; // last control point (for S/T)
  let prev = '';
  const num = () => parseFloat(tok[i++] ?? '0');
  const isNum = () => i < tok.length && !/[a-zA-Z]/.test(tok[i]!);
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i]!)) cmd = tok[i++]!;
    else if (!cmd) { i++; continue; }
    const rel = cmd === cmd.toLowerCase();
    const C = cmd.toUpperCase();
    const ox = rel ? x : 0,
      oy = rel ? y : 0;
    switch (C) {
      case 'M': {
        if (!isNum()) break;
        x = ox + num();
        y = oy + num();
        sx = x;
        sy = y;
        out.push({ c: 'M', x, y });
        cmd = rel ? 'l' : 'L'; // implicit lineto
        prev = 'M';
        continue;
      }
      case 'L':
        if (!isNum()) break;
        x = ox + num();
        y = oy + num();
        out.push({ c: 'L', x, y });
        break;
      case 'H':
        if (!isNum()) break;
        x = (rel ? x : 0) + num();
        out.push({ c: 'L', x, y });
        break;
      case 'V':
        if (!isNum()) break;
        y = (rel ? y : 0) + num();
        out.push({ c: 'L', x, y });
        break;
      case 'C': {
        if (!isNum()) break;
        const x1 = ox + num(), y1 = oy + num(), x2 = ox + num(), y2 = oy + num();
        x = ox + num();
        y = oy + num();
        out.push({ c: 'C', x1, y1, x2, y2, x, y });
        lcx = x2;
        lcy = y2;
        break;
      }
      case 'S': {
        if (!isNum()) break;
        const r1x = prev === 'C' || prev === 'S' ? 2 * x - lcx : x;
        const r1y = prev === 'C' || prev === 'S' ? 2 * y - lcy : y;
        const x2 = ox + num(), y2 = oy + num();
        x = ox + num();
        y = oy + num();
        out.push({ c: 'C', x1: r1x, y1: r1y, x2, y2, x, y });
        lcx = x2;
        lcy = y2;
        break;
      }
      case 'Q': {
        if (!isNum()) break;
        const qx = ox + num(), qy = oy + num();
        const ex = ox + num(), ey = oy + num();
        out.push(quadToCubic(x, y, qx, qy, ex, ey));
        x = ex;
        y = ey;
        lcx = qx;
        lcy = qy;
        break;
      }
      case 'T': {
        if (!isNum()) break;
        const qx = prev === 'Q' || prev === 'T' ? 2 * x - lcx : x;
        const qy = prev === 'Q' || prev === 'T' ? 2 * y - lcy : y;
        const ex = ox + num(), ey = oy + num();
        out.push(quadToCubic(x, y, qx, qy, ex, ey));
        x = ex;
        y = ey;
        lcx = qx;
        lcy = qy;
        break;
      }
      case 'A': {
        if (!isNum()) break;
        const rx = num(), ry = num(), rotDeg = num();
        const large = arcFlag(tok, i++);
        const sweep = arcFlag(tok, i++);
        const ex = ox + num(), ey = oy + num();
        out.push(...arcToCubics(x, y, rx, ry, rotDeg, large, sweep, ex, ey));
        x = ex;
        y = ey;
        break;
      }
      case 'Z':
        out.push({ c: 'Z' });
        x = sx;
        y = sy;
        prev = 'Z';
        // Z takes no numbers; a following number would be an error — skip it
        if (isNum()) i++;
        continue;
      default:
        i++;
        continue;
    }
    prev = C === 'H' || C === 'V' ? 'L' : C;
    if (!isNum() && i < tok.length && !/[a-zA-Z]/.test(tok[i]!)) i++;
  }
  return out;
}

/** Arc flags may be written without separators ("a1 1 0 011 1"): the tokenizer then sees "011" — handle it. */
function arcFlag(tok: string[], k: number): boolean {
  const t = tok[k] ?? '0';
  if (t.length > 1 && (t[0] === '0' || t[0] === '1') && !t.includes('.')) {
    tok.splice(k, 1, t[0]!, t.slice(1));
  }
  return tok[k] === '1';
}

function quadToCubic(x0: number, y0: number, qx: number, qy: number, x: number, y: number): Seg {
  return { c: 'C', x1: x0 + (2 / 3) * (qx - x0), y1: y0 + (2 / 3) * (qy - y0), x2: x + (2 / 3) * (qx - x), y2: y + (2 / 3) * (qy - y), x, y };
}

/** SVG elliptical arc → cubic Béziers (W3C implementation notes F.6). */
export function arcToCubics(x1: number, y1: number, rx: number, ry: number, rotDeg: number, large: boolean, sweep: boolean, x2: number, y2: number): Seg[] {
  if (rx === 0 || ry === 0 || (x1 === x2 && y1 === y2)) return [{ c: 'L', x: x2, y: y2 }];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const phi = (rotDeg * Math.PI) / 180;
  const cos = Math.cos(phi),
    sin = Math.sin(phi);
  const dx = (x1 - x2) / 2,
    dy = (y1 - y2) / 2;
  const x1p = cos * dx + sin * dy,
    y1p = -sin * dx + cos * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) {
    rx *= Math.sqrt(lam);
    ry *= Math.sqrt(lam);
  }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let co = Math.sqrt(Math.max(0, num / den));
  if (large === sweep) co = -co;
  const cxp = (co * rx * y1p) / ry,
    cyp = (-co * ry * x1p) / rx;
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2,
    cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!sweep && dt > 0) dt -= 2 * Math.PI;
  else if (sweep && dt < 0) dt += 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9));
  const step = dt / n;
  const k = (4 / 3) * Math.tan(step / 4);
  const out: Seg[] = [];
  let a = t1;
  for (let s = 0; s < n; s++) {
    const a2 = a + step;
    const c1 = Math.cos(a), s1 = Math.sin(a), c2 = Math.cos(a2), s2 = Math.sin(a2);
    const p = (ux: number, uy: number): [number, number] => [cos * rx * ux - sin * ry * uy + cx, sin * rx * ux + cos * ry * uy + cy];
    const [ax1, ay1] = p(c1 - k * s1, s1 + k * c1);
    const [ax2, ay2] = p(c2 + k * s2, s2 - k * c2);
    const [ex, ey] = s === n - 1 ? [x2, y2] : p(c2, s2);
    out.push({ c: 'C', x1: ax1, y1: ay1, x2: ax2, y2: ay2, x: ex, y: ey });
    a = a2;
  }
  return out;
}

export function transformSegs(segs: Seg[], m: Mat): Seg[] {
  if (m === I) return segs;
  return segs.map((s) => {
    switch (s.c) {
      case 'Z':
        return s;
      case 'C': {
        const [x1, y1] = apply(m, s.x1, s.y1);
        const [x2, y2] = apply(m, s.x2, s.y2);
        const [x, y] = apply(m, s.x, s.y);
        return { c: 'C', x1, y1, x2, y2, x, y };
      }
      default: {
        const [x, y] = apply(m, s.x, s.y);
        return { c: s.c, x, y };
      }
    }
  });
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Exact bounding box of the segments (cubic extrema included). */
export function segsBounds(segs: Seg[]): Box | null {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x: number, y: number) => {
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  };
  let px = 0, py = 0;
  for (const s of segs) {
    if (s.c === 'Z') continue;
    if (s.c === 'C') {
      for (const t of cubicExtrema(px, s.x1, s.x2, s.x)) add(cubicAt(px, s.x1, s.x2, s.x, t), cubicAt(py, s.y1, s.y2, s.y, t));
      for (const t of cubicExtrema(py, s.y1, s.y2, s.y)) add(cubicAt(px, s.x1, s.x2, s.x, t), cubicAt(py, s.y1, s.y2, s.y, t));
    }
    add(s.x, s.y);
    px = s.x;
    py = s.y;
  }
  if (!Number.isFinite(x0)) return null;
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

const cubicAt = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};
function cubicExtrema(a: number, b: number, c: number, d: number): number[] {
  // derivative: 3[(b-a)(1-t)^2 + 2(c-b)(1-t)t + (d-c)t^2]
  const A = -a + 3 * b - 3 * c + d;
  const B = 2 * (a - 2 * b + c);
  const C = b - a;
  const out: number[] = [];
  if (Math.abs(A) < 1e-12) {
    if (Math.abs(B) > 1e-12) out.push(-C / B);
  } else {
    const disc = B * B - 4 * A * C;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      out.push((-B + sq) / (2 * A), (-B - sq) / (2 * A));
    }
  }
  return out.filter((t) => t > 0 && t < 1);
}

export function unionBox(a: Box | null, b: Box | null): Box | null {
  if (!a) return b;
  if (!b) return a;
  const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
}

const f = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

/** Serialises segments as path data relative to (ox, oy) — i.e. in an object's own box space. */
export function segsToD(segs: Seg[], ox = 0, oy = 0): string {
  let s = '';
  for (const g of segs) {
    switch (g.c) {
      case 'M':
      case 'L':
        s += `${g.c}${f(g.x - ox)} ${f(g.y - oy)}`;
        break;
      case 'C':
        s += `C${f(g.x1 - ox)} ${f(g.y1 - oy)} ${f(g.x2 - ox)} ${f(g.y2 - oy)} ${f(g.x - ox)} ${f(g.y - oy)}`;
        break;
      case 'Z':
        s += 'Z';
        break;
    }
  }
  return s;
}

/** Path segments of common primitives. */
export function rectSegs(x: number, y: number, w: number, h: number, rx = 0, ry = rx): Seg[] {
  rx = Math.min(Math.abs(rx), w / 2);
  ry = Math.min(Math.abs(ry), h / 2);
  if (!rx || !ry)
    return [{ c: 'M', x, y }, { c: 'L', x: x + w, y }, { c: 'L', x: x + w, y: y + h }, { c: 'L', x, y: y + h }, { c: 'Z' }];
  const k = 0.5522847498;
  return [
    { c: 'M', x: x + rx, y },
    { c: 'L', x: x + w - rx, y },
    { c: 'C', x1: x + w - rx + rx * k, y1: y, x2: x + w, y2: y + ry - ry * k, x: x + w, y: y + ry },
    { c: 'L', x: x + w, y: y + h - ry },
    { c: 'C', x1: x + w, y1: y + h - ry + ry * k, x2: x + w - rx + rx * k, y2: y + h, x: x + w - rx, y: y + h },
    { c: 'L', x: x + rx, y: y + h },
    { c: 'C', x1: x + rx - rx * k, y1: y + h, x2: x, y2: y + h - ry + ry * k, x, y: y + h - ry },
    { c: 'L', x, y: y + ry },
    { c: 'C', x1: x, y1: y + ry - ry * k, x2: x + rx - rx * k, y2: y, x: x + rx, y },
    { c: 'Z' },
  ];
}

export function ellipseSegs(cx: number, cy: number, rx: number, ry: number): Seg[] {
  const k = 0.5522847498;
  return [
    { c: 'M', x: cx + rx, y: cy },
    { c: 'C', x1: cx + rx, y1: cy + ry * k, x2: cx + rx * k, y2: cy + ry, x: cx, y: cy + ry },
    { c: 'C', x1: cx - rx * k, y1: cy + ry, x2: cx - rx, y2: cy + ry * k, x: cx - rx, y: cy },
    { c: 'C', x1: cx - rx, y1: cy - ry * k, x2: cx - rx * k, y2: cy - ry, x: cx, y: cy - ry },
    { c: 'C', x1: cx + rx * k, y1: cy - ry, x2: cx + rx, y2: cy - ry * k, x: cx + rx, y: cy },
    { c: 'Z' },
  ];
}

export function polySegs(pts: number[], close: boolean): Seg[] {
  const out: Seg[] = [];
  for (let i = 0; i + 1 < pts.length; i += 2) out.push({ c: i ? 'L' : 'M', x: pts[i]!, y: pts[i + 1]! } as Seg);
  if (close && out.length) out.push({ c: 'Z' });
  return out;
}

export const r2 = (v: number) => Math.round(v * 100) / 100;
