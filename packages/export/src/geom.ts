/** 2D affine matrices [a b c d e f] (same layout as SVG/canvas/PDF) and SVG path data utilities. */
export type M = [number, number, number, number, number, number];

export const I: M = [1, 0, 0, 1, 0, 0];
const DEG = Math.PI / 180;

/** a ∘ b : apply b first, then a. */
export function mul(a: M, b: M): M {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}
export const translate = (x: number, y: number): M => [1, 0, 0, 1, x, y];
export const scale = (x: number, y = x): M => [x, 0, 0, y, 0, 0];
export const rotate = (deg: number): M => {
  const r = deg * DEG,
    c = Math.cos(r),
    s = Math.sin(r);
  return [c, s, -s, c, 0, 0];
};
export function invert(m: M): M {
  const det = m[0] * m[3] - m[1] * m[2] || 1e-12;
  return [m[3] / det, -m[1] / det, -m[2] / det, m[0] / det, (m[2] * m[5] - m[3] * m[4]) / det, (m[1] * m[4] - m[0] * m[5]) / det];
}
export const apply = (m: M, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
export const isIdentity = (m: M) => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0;
/** Uniform-ish scale factor of a matrix (for blur radii, line widths). */
export const scaleOf = (m: M) => Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));

/**
 * Placement of an object box in page space, identical to the engine's drawPlaced:
 * translate(centre) · rotate · flip · translate(-w/2, -h/2).
 */
export function placement(o: { x: number; y: number; w: number; rot: number; flipX?: boolean; flipY?: boolean }, h: number): M {
  let m = translate(o.x + o.w / 2, o.y + h / 2);
  if (o.rot) m = mul(m, rotate(o.rot));
  if (o.flipX || o.flipY) m = mul(m, scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1));
  return mul(m, translate(-o.w / 2, -h / 2));
}

/* ---------------- path data ---------------- */

/** Normalised absolute path: M/L/C/Z only. */
export type Seg = ['M', number, number] | ['L', number, number] | ['C', number, number, number, number, number, number] | ['Z'];

const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

function tokenize(d: string): (string | number)[] {
  const out: (string | number)[] = [];
  const re = /([MmLlHhVvCcSsQqTtAaZz])|([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(d))) out.push(r[1] ?? parseFloat(r[2]!));
  return out;
}

/** Arc flags may be written without separators ("a1 1 0 0110 10"): handled by re-splitting flags. */
function tokenizeArcAware(d: string): (string | number)[] {
  if (!/[Aa]/.test(d)) return tokenize(d);
  const out: (string | number)[] = [];
  let i = 0;
  const n = d.length;
  const isNumStart = (c: string) => /[-+.\d]/.test(c);
  let cmd = '';
  let argi = 0;
  while (i < n) {
    const c = d[i]!;
    if (/[\s,]/.test(c)) {
      i++;
      continue;
    }
    if (/[MmLlHhVvCcSsQqTtAaZz]/.test(c)) {
      out.push(c);
      cmd = c.toLowerCase();
      argi = 0;
      i++;
      continue;
    }
    if (cmd === 'a' && (argi % 7 === 3 || argi % 7 === 4) && (c === '0' || c === '1')) {
      out.push(c === '1' ? 1 : 0);
      argi++;
      i++;
      continue;
    }
    if (isNumStart(c)) {
      const m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(d.slice(i));
      if (!m) {
        i++;
        continue;
      }
      out.push(parseFloat(m[0]));
      argi++;
      i += m[0].length;
      continue;
    }
    i++;
  }
  return out;
}

function arcToCubics(x1: number, y1: number, rx: number, ry: number, phiDeg: number, fa: number, fs: number, x2: number, y2: number): number[][] {
  if (rx === 0 || ry === 0) return [[x1, y1, x2, y2, x2, y2]];
  const phi = phiDeg * DEG,
    cp = Math.cos(phi),
    sp = Math.sin(phi);
  const dx = (x1 - x2) / 2,
    dy = (y1 - y2) / 2;
  const x1p = cp * dx + sp * dy,
    y1p = -sp * dx + cp * dy;
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) {
    rx *= Math.sqrt(lam);
    ry *= Math.sqrt(lam);
  }
  const sign = fa === fs ? -1 : 1;
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const co = sign * Math.sqrt(Math.max(0, num / (den || 1e-12)));
  const cxp = (co * rx * y1p) / ry,
    cyp = (-co * ry * x1p) / rx;
  const cx = cp * cxp - sp * cyp + (x1 + x2) / 2,
    cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI;
  else if (fs && dt < 0) dt += 2 * Math.PI;
  const segs = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9));
  const delta = dt / segs;
  const k = (4 / 3) * Math.tan(delta / 4);
  const out: number[][] = [];
  let t = t1;
  const pt = (a: number) => [cx + rx * Math.cos(a) * cp - ry * Math.sin(a) * sp, cy + rx * Math.cos(a) * sp + ry * Math.sin(a) * cp] as const;
  const dpt = (a: number) => [-rx * Math.sin(a) * cp - ry * Math.cos(a) * sp, -rx * Math.sin(a) * sp + ry * Math.cos(a) * cp] as const;
  for (let i = 0; i < segs; i++) {
    const a1 = t,
      a2 = t + delta;
    const p1 = pt(a1),
      p2 = pt(a2),
      d1 = dpt(a1),
      d2 = dpt(a2);
    out.push([p1[0] + k * d1[0], p1[1] + k * d1[1], p2[0] - k * d2[0], p2[1] - k * d2[1], p2[0], p2[1]]);
    t = a2;
  }
  // snap the end exactly
  const last = out[out.length - 1]!;
  last[4] = x2;
  last[5] = y2;
  return out;
}

/** Parse any SVG path data into absolute M/L/C/Z segments. */
export function parsePath(d: string): Seg[] {
  const t = tokenizeArcAware(d);
  const out: Seg[] = [];
  let i = 0,
    cmd = '',
    x = 0,
    y = 0,
    sx = 0,
    sy = 0,
    lcx = 0,
    lcy = 0,
    lqx = 0,
    lqy = 0,
    prev = '';
  const num = () => {
    const v = t[i++];
    return typeof v === 'number' ? v : NaN;
  };
  while (i < t.length) {
    if (typeof t[i] === 'string') cmd = t[i++] as string;
    else if (!cmd) {
      i++;
      continue;
    }
    const lc = cmd.toLowerCase();
    const rel = cmd !== cmd.toUpperCase();
    if (lc === 'z') {
      out.push(['Z']);
      x = sx;
      y = sy;
      prev = 'z';
      continue;
    }
    const n = ARGS[lc] ?? 0;
    if (i + n > t.length || t.slice(i, i + n).some((v) => typeof v !== 'number')) break;
    const ox = rel ? x : 0,
      oy = rel ? y : 0;
    switch (lc) {
      case 'm':
        x = ox + num();
        y = oy + num();
        sx = x;
        sy = y;
        out.push(['M', x, y]);
        cmd = rel ? 'l' : 'L'; // implicit lineto
        break;
      case 'l':
        x = ox + num();
        y = oy + num();
        out.push(['L', x, y]);
        break;
      case 'h':
        x = ox + num();
        out.push(['L', x, y]);
        break;
      case 'v':
        y = (rel ? y : 0) + num();
        out.push(['L', x, y]);
        break;
      case 'c': {
        const a = ox + num(), b = oy + num(), c = ox + num(), e = oy + num();
        x = ox + num();
        y = oy + num();
        out.push(['C', a, b, c, e, x, y]);
        lcx = c;
        lcy = e;
        break;
      }
      case 's': {
        const rx = prev === 'c' || prev === 's' ? 2 * x - lcx : x,
          ry = prev === 'c' || prev === 's' ? 2 * y - lcy : y;
        const c = ox + num(), e = oy + num();
        x = ox + num();
        y = oy + num();
        out.push(['C', rx, ry, c, e, x, y]);
        lcx = c;
        lcy = e;
        break;
      }
      case 'q': {
        const qx = ox + num(), qy = oy + num();
        const nx = ox + num(), ny = oy + num();
        out.push(['C', x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), nx + (2 / 3) * (qx - nx), ny + (2 / 3) * (qy - ny), nx, ny]);
        lqx = qx;
        lqy = qy;
        x = nx;
        y = ny;
        break;
      }
      case 't': {
        const qx = prev === 'q' || prev === 't' ? 2 * x - lqx : x,
          qy = prev === 'q' || prev === 't' ? 2 * y - lqy : y;
        const nx = ox + num(), ny = oy + num();
        out.push(['C', x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), nx + (2 / 3) * (qx - nx), ny + (2 / 3) * (qy - ny), nx, ny]);
        lqx = qx;
        lqy = qy;
        x = nx;
        y = ny;
        break;
      }
      case 'a': {
        const rx = num(), ry = num(), ph = num(), fa = num(), fs = num();
        const nx = ox + num(), ny = oy + num();
        for (const c of arcToCubics(x, y, rx, ry, ph, fa, fs, nx, ny)) out.push(['C', c[0]!, c[1]!, c[2]!, c[3]!, c[4]!, c[5]!]);
        x = nx;
        y = ny;
        break;
      }
    }
    prev = lc;
  }
  return out;
}

export function transformSegs(s: Seg[], m: M): Seg[] {
  if (isIdentity(m)) return s;
  return s.map((g): Seg => {
    switch (g[0]) {
      case 'M':
      case 'L': {
        const [x, y] = apply(m, g[1], g[2]);
        return [g[0], x, y];
      }
      case 'C': {
        const a = apply(m, g[1], g[2]), b = apply(m, g[3], g[4]), c = apply(m, g[5], g[6]);
        return ['C', a[0], a[1], b[0], b[1], c[0], c[1]];
      }
      default:
        return g;
    }
  });
}

const fmt = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

export function segsToSvg(s: Seg[]): string {
  let d = '';
  for (const g of s) {
    if (g[0] === 'Z') d += 'Z';
    else d += g[0] + g.slice(1).map((v) => fmt(v as number)).join(' ');
  }
  return d;
}

/** PDF path construction operators (m/l/c/h). */
export function segsToPdf(s: Seg[]): string {
  const out: string[] = [];
  for (const g of s) {
    if (g[0] === 'M') out.push(`${fmt(g[1])} ${fmt(g[2])} m`);
    else if (g[0] === 'L') out.push(`${fmt(g[1])} ${fmt(g[2])} l`);
    else if (g[0] === 'C') out.push(`${g.slice(1).map((v) => fmt(v as number)).join(' ')} c`);
    else out.push('h');
  }
  return out.join('\n');
}

export function segsBBox(s: Seg[]): { x: number; y: number; w: number; h: number } | undefined {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const g of s) {
    for (let i = 1; i + 1 < g.length; i += 2) {
      const x = g[i] as number, y = g[i + 1] as number;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return x0 === Infinity ? undefined : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Rectangle path in absolute segments. */
export const rectSegs = (x: number, y: number, w: number, h: number): Seg[] => [['M', x, y], ['L', x + w, y], ['L', x + w, y + h], ['L', x, y + h], ['Z']];
