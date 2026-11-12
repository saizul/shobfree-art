/**
 * WP10-C vector art (original drawings). Each function returns SVG path data in a w x h box (origin top-left).
 * Not a layout file: it is NOT registered in LAYOUTS (only print2*.ts / occasions2*.ts layout modules are).
 */
type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
const poly = (pts: Pt[]) => `M${pts.map((p) => P(...p)).join('L')}Z`;
const rotP = (p: Pt, a: number, c: Pt): Pt => {
  const s = Math.sin(a), co = Math.cos(a);
  return [c[0] + (p[0] - c[0]) * co - (p[1] - c[1]) * s, c[1] + (p[0] - c[0]) * s + (p[1] - c[1]) * co];
};
export const circ = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
export const circHole = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
export const rect = (x: number, y: number, w: number, h: number) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
export const rectHole = (x: number, y: number, w: number, h: number) => poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);

/** Eight-point star (two overlapping squares, outline traced) centred in the box. */
export function star8(w: number, h: number, inner = 0.76): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2, r = R * inner;
  const pts: Pt[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? r : R;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return poly(pts);
}

/** n-point star. */
export function starN(w: number, h: number, n = 5, inner = 0.45): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? R * inner : R;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return poly(pts);
}

/** Islamic-style band: a row of 8-point stars with small diamonds between them; star centres cut as holes. */
export function starBand(w: number, h: number, n: number): string {
  let d = '';
  const s = w / n;
  for (let i = 0; i < n; i++) {
    const cx = i * s + s / 2;
    const R = Math.min(s, h) * 0.48;
    const pts: Pt[] = [];
    for (let j = 0; j < 16; j++) {
      const a = (j / 16) * Math.PI * 2 - Math.PI / 2;
      const rr = j % 2 ? R * 0.74 : R;
      pts.push([cx + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr]);
    }
    d += poly(pts) + circHole(cx, h / 2, R * 0.36);
    if (i < n - 1) {
      const dx = cx + s / 2, dr = Math.min(s, h) * 0.12;
      d += poly([[dx, h / 2 - dr], [dx + dr, h / 2], [dx, h / 2 + dr], [dx - dr, h / 2]]);
    }
  }
  return d;
}

/** Lattice of 8-point star outlines (thin), filling the box: background texture. */
export function starLattice(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let y = cell / 2; y < h + cell / 2; y += cell)
    for (let x = cell / 2; x < w + cell / 2; x += cell) {
      const R = cell * 0.42;
      const outer: Pt[] = [], inner: Pt[] = [];
      for (let j = 0; j < 16; j++) {
        const a = (j / 16) * Math.PI * 2 - Math.PI / 2;
        const rr = j % 2 ? R * 0.74 : R;
        outer.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
        const ri = j % 2 ? (R - t) * 0.74 : R - t * 1.3;
        inner.push([x + Math.cos(-a) * ri, y + Math.sin(-a) * ri]);
      }
      d += poly(outer) + poly(inner);
    }
  return d;
}

/** Leaf (pointed ellipse) from base point along angle a. */
function leaf(base: Pt, a: number, L: number, W: number): string {
  const tip = rotP([base[0] + L, base[1]], a, base);
  const c1 = rotP([base[0] + L * 0.45, base[1] - W], a, base), c2 = rotP([base[0] + L * 0.45, base[1] + W], a, base);
  return `M${P(...base)}Q${P(...c1)} ${P(...tip)}Q${P(...c2)} ${P(...base)}Z`;
}

/**
 * Laurel half-wreath: leaves along the left arc of a circle (from bottom to top). Mirror (flipX) for the right side.
 * The box is w x h; the arc spans ~200 degrees.
 */
export function laurelHalf(w: number, h: number, leaves = 9): string {
  const R = h * 0.46, cx = w * 1.0 - R * 0.05 + 0, cy = h / 2;
  const ox = Math.min(cx, R + w * 0.06);
  let d = '';
  const sw = Math.max(1, h * 0.008);
  // stem: thin arc band
  const a0 = Math.PI * 0.62, a1 = Math.PI * 1.42;
  const steps = 24;
  const outer: Pt[] = [], inner: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps;
    outer.push([ox + Math.cos(a) * (R + sw), cy - Math.sin(a) * (R + sw)]);
    inner.push([ox + Math.cos(a) * (R - sw), cy - Math.sin(a) * (R - sw)]);
  }
  d += poly([...outer, ...inner.reverse()]);
  for (let i = 0; i < leaves; i++) {
    const t = (i + 0.5) / leaves;
    const a = a0 + (a1 - a0) * t;
    const p: Pt = [ox + Math.cos(a) * R, cy - Math.sin(a) * R];
    const up = -a + Math.PI / 2; // direction along the arc towards the open top
    const L = h * 0.13 * (0.75 + 0.45 * Math.sin(t * Math.PI)), W = L * 0.3;
    d += leaf(p, up - 0.6, L, W) + leaf(p, up + 0.6, L * 0.9, W);
  }
  // berry at the top end
  const e: Pt = [ox + Math.cos(a0) * R, cy - Math.sin(a0) * R];
  d += leaf(e, -a0 + Math.PI / 2, h * 0.1, h * 0.03);
  void w;
  return d;
}

/** Guilloche rosette: several phase-shifted wavy rings (stroke only, no fill). */
export function guillocheRosette(w: number, h: number, rings = 4, waves = 18): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let k = 0; k < rings; k++) {
    const base = R * (0.6 + 0.1 * k);
    const amp = R * 0.08;
    const ph = (k * Math.PI) / rings;
    const n = 180;
    let s = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = Math.min(R, base + amp * Math.sin(waves * a + ph));
      s += (i ? 'L' : 'M') + P(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    d += s + 'Z';
  }
  return d;
}

/** Guilloche border: interlaced sine cords running around a rectangle inset by `inset` (stroke only). */
export function guillocheFrame(w: number, h: number, inset: number, amp: number, period: number, cords = 3): string {
  const x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
  const per = 2 * (x1 - x0 + y1 - y0);
  const at = (s: number): [Pt, Pt] => {
    // point on rectangle perimeter and inward normal
    const top = x1 - x0, right = y1 - y0;
    if (s < top) return [[x0 + s, y0], [0, 1]];
    s -= top;
    if (s < right) return [[x1, y0 + s], [-1, 0]];
    s -= right;
    if (s < top) return [[x1 - s, y1], [0, -1]];
    s -= top;
    return [[x0, y1 - s], [1, 0]];
  };
  const waves = Math.max(8, Math.round(per / period));
  let d = '';
  for (let k = 0; k < cords; k++) {
    const ph = (k * Math.PI * 2) / cords;
    const n = waves * 10;
    let s = '';
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * per;
      const [p, nn] = at(t);
      const o = amp * Math.sin((i / n) * waves * Math.PI * 2 + ph);
      s += (i ? 'L' : 'M') + P(p[0] + nn[0] * o, p[1] + nn[1] * o);
    }
    d += s + 'Z';
  }
  return d;
}

/** Corner bracket ornament (stroke): an L with a curl and a small diamond, for the top-left corner. */
export function cornerBracket(w: number, h: number): string {
  return `M${P(0, h)}L0 0L${P(w, 0)}` +
    `M${P(w * 0.16, h * 0.7)}L${P(w * 0.16, h * 0.16)}L${P(w * 0.7, h * 0.16)}` +
    `M${P(w * 0.16, h * 0.16)}C${P(w * 0.42, h * 0.16)} ${P(w * 0.42, h * 0.42)} ${P(w * 0.3, h * 0.42)}C${P(w * 0.2, h * 0.42)} ${P(w * 0.2, h * 0.3)} ${P(w * 0.28, h * 0.28)}`;
}

/** Seal edge: sharp starburst (zig-zag circle), filled. */
export function burst(w: number, h: number, n = 32, inner = 0.9): string {
  return starN(w, h, n, inner);
}

/** Bunting: triangle flags hanging along a sagging cord. Returns one path per colour group (n groups) + the cord. */
export function bunting(w: number, h: number, flags: number, groups = 3): { cord: string; flags: string[] } {
  const sag = h * 0.35;
  const yAt = (x: number) => sag * 4 * (x / w) * (1 - x / w);
  const out = Array.from({ length: groups }, () => '');
  const fw = w / flags;
  for (let i = 0; i < flags; i++) {
    const xa = i * fw + fw * 0.08, xb = (i + 1) * fw - fw * 0.08;
    const ya = yAt(xa), yb = yAt(xb);
    const mx = (xa + xb) / 2;
    out[i % groups] += poly([[xa, ya], [xb, yb], [mx, (ya + yb) / 2 + h * 0.62]]);
  }
  const t = Math.max(1, h * 0.025);
  let cord = '';
  const n = 30;
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    top.push([x, yAt(x) - t]);
    bot.push([x, yAt(x) + t]);
  }
  cord = poly([...top, ...bot.reverse()]);
  return { cord, flags: out };
}

/** Marigold garland: beads (circles) along a sagging curve; alternating sizes. Returns [big, small]. */
export function garland(w: number, h: number, beads: number): [string, string] {
  const sag = h * 0.6;
  const yAt = (x: number) => h * 0.3 + sag * 4 * (x / w) * (1 - x / w) - sag * 0.5;
  let a = '', b = '';
  const r = (w / beads) * 0.62;
  for (let i = 0; i <= beads; i++) {
    const x = (i / beads) * w;
    const y = Math.min(h - r, Math.max(r, yAt(x) + sag * 0.5 - h * 0.05));
    if (i % 3 === 2) b += circ(x, y, r * 0.55);
    else a += circ(x, y, r);
  }
  return [a, b];
}

/** Hanging string of marigolds from the top edge (vertical strand). Returns [flowers, centres]. */
export function marigoldStrand(w: number, h: number, n: number): [string, string] {
  let a = '', b = '';
  const r = Math.min(w / 2, h / n / 2) * 0.98;
  for (let i = 0; i < n; i++) {
    const cy = r + i * (h - 2 * r) / Math.max(1, n - 1);
    a += starN(2 * r, 2 * r, 12, 0.8).replace(/([ML])([\d.-]+) ([\d.-]+)/g, (_m, c: string, x: string, y: string) => `${c}${f(Number(x) + w / 2 - r)} ${f(Number(y) + cy - r)}`);
    b += circ(w / 2, cy, r * 0.32);
  }
  return [a, b];
}

/** Layered cake with drip icing, three candles. Returns { body, icing, candles, flames, plate }. */
export function cake(w: number, h: number) {
  const pw = w, ph = h * 0.06;
  const t1w = w * 0.84, t1h = h * 0.3, t1x = (w - t1w) / 2, t1y = h - ph - t1h;
  const t2w = w * 0.6, t2h = h * 0.24, t2x = (w - t2w) / 2, t2y = t1y - t2h;
  const body = rect(t1x, t1y, t1w, t1h) + rect(t2x, t2y, t2w, t2h);
  const drip = (x: number, y: number, ww: number, n: number) => {
    let d = `M${P(x, y)}L${P(x + ww, y)}`;
    const s = ww / n;
    for (let i = n; i > 0; i--) {
      const xa = x + i * s, xm = xa - s / 2;
      const dep = h * (0.04 + ((i * 37) % 5) * 0.012);
      d += `L${P(xa, y + h * 0.03)}Q${P(xa, y + dep + h * 0.03)} ${P(xm, y + dep + h * 0.03)}Q${P(xa - s, y + dep + h * 0.03)} ${P(xa - s, y + h * 0.03)}`;
    }
    return d + 'Z';
  };
  const icing = drip(t1x, t1y, t1w, 7) + drip(t2x, t2y, t2w, 5);
  const plate = rect(0, h - ph, pw, ph);
  let candles = '', flames = '';
  const cw = w * 0.035, ch = h * 0.16;
  [0.36, 0.5, 0.64].forEach((fx) => {
    const x = w * fx - cw / 2;
    candles += rect(x, t2y - ch, cw, ch);
    const fy = t2y - ch, fh = h * 0.09;
    flames += `M${P(w * fx, fy - fh)}C${P(w * fx + cw * 1.3, fy - fh * 0.4)} ${P(w * fx + cw * 0.9, fy)} ${P(w * fx, fy)}C${P(w * fx - cw * 0.9, fy)} ${P(w * fx - cw * 1.3, fy - fh * 0.4)} ${P(w * fx, fy - fh)}Z`;
  });
  return { body, icing, candles, flames, plate };
}

/** Dhak (festival drum) in profile with crossing ropes and a feather plume. Returns { drum, ropes, plume }. */
export function dhak(w: number, h: number) {
  const dy = h * 0.35, dh = h * 0.6, dx = w * 0.04, dw = w * 0.92;
  const drum = `M${P(dx, dy + dh * 0.12)}C${P(dx + dw * 0.25, dy - dh * 0.06)} ${P(dx + dw * 0.75, dy - dh * 0.06)} ${P(dx + dw, dy + dh * 0.12)}L${P(dx + dw, dy + dh * 0.88)}C${P(dx + dw * 0.75, dy + dh * 1.06)} ${P(dx + dw * 0.25, dy + dh * 1.06)} ${P(dx, dy + dh * 0.88)}Z`;
  let ropes = '';
  const n = 7, t = w * 0.008;
  for (let i = 0; i < n; i++) {
    const xa = dx + (dw * i) / n, xb = dx + (dw * (i + 1)) / n;
    ropes += poly([[xa - t, dy + dh * 0.14], [xa + t, dy + dh * 0.14], [xb + t, dy + dh * 0.86], [xb - t, dy + dh * 0.86]]);
    ropes += poly([[xb - t, dy + dh * 0.14], [xb + t, dy + dh * 0.14], [xa + t, dy + dh * 0.86], [xa - t, dy + dh * 0.86]]);
  }
  ropes += rect(dx, dy + dh * 0.1, dw, dh * 0.05) + rect(dx, dy + dh * 0.85, dw, dh * 0.05);
  // kash-like white plume fanning from the top centre
  let plume = '';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.2;
    plume += leaf([w / 2, dy + dh * 0.04], a, h * 0.34, w * 0.035);
  }
  return { drum, ropes, plume };
}

/** Lily flower (front view): six petals, stamens. Returns [petals, centre]. */
export function lily(w: number, h: number): [string, string] {
  const c: Pt = [w / 2, h / 2];
  const R = Math.min(w, h) / 2;
  let p = '';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const base = rotP([c[0] + R * 0.12, c[1]], a, c);
    p += leaf(base, a, R * 0.88, R * 0.24);
  }
  let s = circ(c[0], c[1], R * 0.12);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2 + Math.PI / 6;
    const e = rotP([c[0] + R * 0.42, c[1]], a, c);
    s += circ(e[0], e[1], R * 0.05);
  }
  return [p, s];
}

/** Cricket: three stumps with bails and a ball. Returns { stumps, ball, seam }. */
export function stumps(w: number, h: number) {
  const sw = w * 0.07, gap = (w * 0.6 - 3 * sw) / 2;
  let s = '';
  for (let i = 0; i < 3; i++) s += rect(w * 0.05 + i * (sw + gap), h * 0.12, sw, h * 0.88);
  s += rect(w * 0.03, h * 0.06, w * 0.3, h * 0.035) + rect(w * 0.34, h * 0.06, w * 0.3, h * 0.035);
  const br = w * 0.17, bx = w * 0.8, by = h * 0.78;
  const ball = circ(bx, by, br);
  const seam = `M${P(bx - br * 0.72, by - br * 0.7)}Q${P(bx + br * 0.15, by)} ${P(bx - br * 0.72, by + br * 0.7)}L${P(bx - br * 0.6, by + br * 0.8)}Q${P(bx + br * 0.3, by)} ${P(bx - br * 0.6, by - br * 0.8)}Z`;
  return { stumps: s, ball, seam };
}

/** Soft cloud. */
export function cloud(w: number, h: number): string {
  return `M${P(w * 0.15, h)}C${P(0, h)} ${P(0, h * 0.55)} ${P(w * 0.18, h * 0.55)}C${P(w * 0.18, h * 0.2)} ${P(w * 0.5, h * 0.05)} ${P(w * 0.6, h * 0.35)}C${P(w * 0.72, h * 0.15)} ${P(w, h * 0.3)} ${P(w * 0.9, h * 0.6)}C${P(w, h * 0.65)} ${P(w, h)} ${P(w * 0.85, h)}Z`;
}

/** Heart. */
export function heart(w: number, h: number): string {
  return `M${P(w / 2, h)}C${P(w * 0.1, h * 0.7)} ${P(0, h * 0.45)} ${P(0, h * 0.28)}C${P(0, h * 0.08)} ${P(w * 0.18, 0)} ${P(w * 0.3, 0)}C${P(w * 0.42, 0)} ${P(w * 0.5, h * 0.12)} ${P(w / 2, h * 0.2)}C${P(w * 0.5, h * 0.12)} ${P(w * 0.58, 0)} ${P(w * 0.7, 0)}C${P(w * 0.82, 0)} ${P(w, h * 0.08)} ${P(w, h * 0.28)}C${P(w, h * 0.45)} ${P(w * 0.9, h * 0.7)} ${P(w / 2, h)}Z`;
}

/** Diagonal hatch lines clipped to the box (filled thin parallelograms). */
export function hatch(w: number, h: number, gap: number, t: number): string {
  let d = '';
  for (let x0 = -h; x0 < w; x0 += gap) {
    const pts = clipBox([[x0, h], [x0 + h, 0], [x0 + h + t, 0], [x0 + t, h]], w, h);
    if (pts.length > 2) d += poly(pts);
  }
  return d;
}

function clipBox(pts: Pt[], w: number, h: number): Pt[] {
  const clip = (ps: Pt[], inside: (p: Pt) => boolean, inter: (a: Pt, b: Pt) => Pt) => {
    const out: Pt[] = [];
    ps.forEach((p, i) => {
      const q = ps[(i + 1) % ps.length]!;
      if (inside(p)) { out.push(p); if (!inside(q)) out.push(inter(p, q)); } else if (inside(q)) out.push(inter(p, q));
    });
    return out;
  };
  const ix = (x: number) => (a: Pt, b: Pt): Pt => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
  const iy = (y: number) => (a: Pt, b: Pt): Pt => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y];
  let r = clip(pts, (p) => p[0] >= 0, ix(0));
  r = clip(r, (p) => p[0] <= w, ix(w));
  r = clip(r, (p) => p[1] >= 0, iy(0));
  r = clip(r, (p) => p[1] <= h, iy(h));
  return r;
}

/** Concentric arcs (rainbow / sound waves) in the bottom-left quarter of a circle; stroke-free filled bands. */
export function arcs(w: number, h: number, n: number, t: number): string {
  let d = '';
  const R = Math.min(w, h);
  for (let i = 0; i < n; i++) {
    const r1 = R - i * (R / n), r0 = r1 - t;
    if (r0 <= 0) break;
    d += `M0 ${f(h - r1)}A${f(r1)} ${f(r1)} 0 0 1 ${P(r1, h)}L${P(r0, h)}A${f(r0)} ${f(r0)} 0 0 0 ${P(0, h - r0)}Z`;
  }
  return d;
}

/** Rounded tab/arch top window (filled). */
export function archTop(w: number, h: number): string {
  const r = w / 2;
  return `M0 ${f(h)}L0 ${f(r)}A${f(r)} ${f(r)} 0 0 1 ${P(w, r)}L${P(w, h)}Z`;
}

/** Scalloped (Mughal) arch with pointed top, filled. */
export function mughalArch(w: number, h: number): string {
  const r = w / 2;
  return `M0 ${f(h)}L0 ${f(r * 0.9)}C${P(0, r * 0.35)} ${P(w * 0.35, r * 0.15)} ${P(w / 2, 0)}C${P(w * 0.65, r * 0.15)} ${P(w, r * 0.35)} ${P(w, r * 0.9)}L${P(w, h)}Z`;
}
/** Outline (frame) of the Mughal arch with thickness t. */
export function mughalArchFrame(w: number, h: number, t: number): string {
  const r = w / 2;
  const outer = mughalArch(w, h);
  const iw = w - 2 * t;
  const ir = iw / 2;
  const inner = `M${P(t, h)}L${P(w - t, h)}L${P(w - t, t + ir * 0.9)}C${P(w - t, t + ir * 0.35)} ${P(t + iw * 0.65, t + ir * 0.15)} ${P(w / 2, t * 1.6)}C${P(t + iw * 0.35, t + ir * 0.15)} ${P(t, t + ir * 0.35)} ${P(t, t + ir * 0.9)}Z`;
  void r;
  return outer + inner;
}

/** Wax-seal style rosette: n round lobes around a circle. */
export function lobes(w: number, h: number, n = 10): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = circ(cx, cy, R * 0.8);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    d += circ(cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.78, R * 0.22);
  }
  return d;
}

/** Chevron arrows row (») */
export function chevrons(w: number, h: number, n: number, t: number): string {
  let d = '';
  const s = w / n;
  for (let i = 0; i < n; i++) {
    const x = i * s;
    d += poly([[x, 0], [x + t, 0], [x + t + s * 0.5, h / 2], [x + t, h], [x, h], [x + s * 0.5, h / 2]]);
  }
  return d;
}

/** Simple boat (nouka) silhouette with sail. Returns [hull, sail]. */
export function boat(w: number, h: number): [string, string] {
  const hull = `M0 ${f(h * 0.7)}Q${P(w / 2, h * 1.02)} ${P(w, h * 0.62)}L${P(w * 0.9, h * 0.72)}Q${P(w / 2, h * 0.86)} ${P(w * 0.08, h * 0.76)}Z`;
  const sail = poly([[w * 0.5, h * 0.02], [w * 0.52, h * 0.7], [w * 0.2, h * 0.66]]) + poly([[w * 0.55, h * 0.12], [w * 0.8, h * 0.62], [w * 0.56, h * 0.66]]);
  return [hull, sail];
}

/** Sun with straight rays (filled), rays as wedges. */
export function sunRays(w: number, h: number, rays = 16, inner = 0.55): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = circ(cx, cy, R * inner * 0.85);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const da = (Math.PI / rays) * 0.45;
    d += poly([[cx + Math.cos(a - da) * R * inner, cy + Math.sin(a - da) * R * inner], [cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(a + da) * R * inner, cy + Math.sin(a + da) * R * inner]]);
  }
  return d;
}

/** Book (open) icon-like illustration. */
export function openBook(w: number, h: number): string {
  return `M${P(w / 2, h * 0.18)}C${P(w * 0.36, h * 0.04)} ${P(w * 0.14, h * 0.04)} 0 ${f(h * 0.12)}L0 ${f(h)}C${P(w * 0.14, h * 0.92)} ${P(w * 0.36, h * 0.92)} ${P(w / 2, h)}C${P(w * 0.64, h * 0.92)} ${P(w * 0.86, h * 0.92)} ${P(w, h)}L${P(w, h * 0.12)}C${P(w * 0.86, h * 0.04)} ${P(w * 0.64, h * 0.04)} ${P(w / 2, h * 0.18)}Z` +
    `M${P(w * 0.49, h * 0.24)}L${P(w * 0.49, h * 0.95)}L${P(w * 0.51, h * 0.95)}L${P(w * 0.51, h * 0.24)}Z`;
}

/** Rectangular frame (filled outline) of thickness t. */
export function frameD2(w: number, h: number, t: number): string {
  return rect(0, 0, w, h) + rectHole(t, t, w - 2 * t, h - 2 * t);
}
