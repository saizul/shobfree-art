/**
 * Our own generated vector art. Every function returns SVG path data in a box of w x h
 * (origin top-left), for ShapeObj { shape: 'path', d }. Original drawings, no external sources.
 */
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;

type Pt = [number, number];

/** Smooth closed curve through points (Catmull-Rom -> cubic Bezier). */
export function smoothClosed(pts: Pt[]): string {
  const n = pts.length;
  let d = `M${P(...pts[0]!)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, p3 = pts[(i + 2) % n]!;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${P(...c1)} ${P(...c2)} ${P(...p2)}`;
  }
  return d + 'Z';
}

/** Organic blob filling the box. */
export function blob(w: number, h: number, r: () => number, points = 7, wobble = 0.22): string {
  const pts: Pt[] = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const k = 1 - wobble + r() * wobble;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * k, h / 2 + Math.sin(a) * (h / 2) * k]);
  }
  return smoothClosed(pts);
}

/** Band whose top edge is a wave; filled down to the bottom of the box. */
export function waveBand(w: number, h: number, amp: number, waves = 2, phase = 0): string {
  const steps = waves * 8;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    pts.push([x, amp + Math.sin((i / steps) * waves * Math.PI * 2 + phase) * amp]);
  }
  let d = `M0 ${f(h)}L${P(...pts[0]!)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!, b = pts[i]!;
    const mx = (a[0] + b[0]) / 2;
    d += `C${P(mx, a[1])} ${P(mx, b[1])} ${P(...b)}`;
  }
  return d + `L${P(w, h)}Z`;
}

/** Crescent moon: outer circle minus an offset inner circle; opening rotated by `rot` degrees (0 = opening right). */
export function crescent(w: number, h: number, thick = 0.42, rot = -30): string {
  const R = Math.min(w, h) / 2;
  const r = R * 0.86;
  const dd = R * thick * 1.25;
  const x = (dd * dd + R * R - r * r) / (2 * dd);
  const y = Math.sqrt(Math.max(0, R * R - x * x));
  const a = (rot * Math.PI) / 180;
  const T = (px: number, py: number): Pt => [w / 2 + px * Math.cos(a) - py * Math.sin(a), h / 2 + px * Math.sin(a) + py * Math.cos(a)];
  const p1 = T(x, -y), p2 = T(x, y);
  return `M${P(...p1)}A${f(R)} ${f(R)} 0 1 0 ${P(...p2)}A${f(r)} ${f(r)} 0 0 1 ${P(...p1)}Z`;
}

/** Four-point sparkle star. */
export function sparkle(w: number, h: number, pinch = 0.18): string {
  const cx = w / 2, cy = h / 2, k = pinch;
  return `M${P(cx, 0)}Q${P(cx + w * k, cy - h * k)} ${P(w, cy)}Q${P(cx + w * k, cy + h * k)} ${P(cx, h)}Q${P(cx - w * k, cy + h * k)} ${P(0, cy)}Q${P(cx - w * k, cy - h * k)} ${P(cx, 0)}Z`;
}

/** Many sparkles of varying size scattered in the box (one path). */
export function sparkleField(w: number, h: number, r: () => number, n: number, smin: number, smax: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const s = smin + r() * (smax - smin);
    const x = r() * (w - s), y = r() * (h - s);
    d += shift(sparkle(s, s), x, y);
  }
  return d;
}

/** Dots on a grid (one path of circles). */
export function dotGrid(w: number, h: number, cols: number, rows: number, rad: number): string {
  let d = '';
  const sx = cols > 1 ? (w - 2 * rad) / (cols - 1) : 0, sy = rows > 1 ? (h - 2 * rad) / (rows - 1) : 0;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) d += circleD(rad + i * sx, rad + j * sy, rad);
  return d;
}

export function circleD(cx: number, cy: number, r: number): string {
  return `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
}
/** Reverse-wound circle (cuts a hole under nonzero fill). */
export function circleHole(cx: number, cy: number, r: number): string {
  return `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
}

/** Ring (annulus) of thickness t. */
export function ring(w: number, h: number, t: number): string {
  const R = Math.min(w, h) / 2;
  return circleD(w / 2, h / 2, R) + circleHole(w / 2, h / 2, R - t);
}

/** Translate a path made only of absolute M/L/C/Q/Z and relative a commands by (dx, dy). */
export function shift(d: string, dx: number, dy: number): string {
  return d.replace(/([MLCQ])([^MLCQAaZz]+)/g, (_, cmd: string, args: string) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    return cmd + n.map((v, i) => f(i % 2 ? v + dy : v + dx)).join(' ');
  });
}

function rot(p: Pt, a: number, c: Pt): Pt {
  const s = Math.sin(a), co = Math.cos(a);
  return [c[0] + (p[0] - c[0]) * co - (p[1] - c[1]) * s, c[1] + (p[0] - c[0]) * s + (p[1] - c[1]) * co];
}

/** One petal from the centre outwards (pointed tip), as a closed cubic shape. */
function petal(c: Pt, a: number, r0: number, r1: number, width: number): string {
  const base: Pt = [c[0] + r0, c[1]];
  const tip: Pt = [c[0] + r1, c[1]];
  const m = r0 + (r1 - r0) * 0.45;
  const c1 = rot([c[0] + m, c[1] - width], a, c), c2 = rot([c[0] + r1 * 0.92, c[1] - width * 0.35], a, c);
  const c3 = rot([c[0] + r1 * 0.92, c[1] + width * 0.35], a, c), c4 = rot([c[0] + m, c[1] + width], a, c);
  const b = rot(base, a, c), t = rot(tip, a, c);
  return `M${P(...b)}C${P(...c1)} ${P(...c2)} ${P(...t)}C${P(...c3)} ${P(...c4)} ${P(...b)}Z`;
}

/** Alpana-style rosette: rings of petals and dots, centred in the box. Returns [main, accent] paths. */
export function rosette(w: number, h: number, petals = 12): [string, string] {
  const c: Pt = [w / 2, h / 2];
  const R = Math.min(w, h) / 2;
  let main = '', acc = '';
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    main += petal(c, a, R * 0.3, R * 0.98, R * 0.2);
    acc += petal(c, a + Math.PI / petals, R * 0.26, R * 0.66, R * 0.13);
  }
  for (let i = 0; i < petals * 2; i++) {
    const a = (i / (petals * 2)) * Math.PI * 2;
    acc += circleD(c[0] + Math.cos(a) * R * 0.22, c[1] + Math.sin(a) * R * 0.22, R * 0.028);
  }
  main += circleD(c[0], c[1], R * 0.16);
  acc += circleD(c[0], c[1], R * 0.08);
  return [main, acc];
}

/** Lotus: fan of upward petals sitting on the bottom of the box. */
export function lotus(w: number, h: number): string {
  const c: Pt = [w / 2, h * 0.98];
  const R = Math.min(w / 2, h) * 0.98;
  let d = '';
  const angles = [-90, -62, -118, -36, -144];
  const widths = [0.2, 0.17, 0.17, 0.13, 0.13];
  angles.forEach((deg, i) => (d += petal(c, (deg * Math.PI) / 180, 0, R * (i === 0 ? 1 : i < 3 ? 0.86 : 0.66), R * widths[i]!)));
  return d;
}

/** Sunburst rays from the centre (alternate wedges). */
export function sunburst(w: number, h: number, rays = 24, inner = 0): string {
  const c: Pt = [w / 2, h / 2];
  const R = Math.hypot(w, h) / 2;
  let d = '';
  for (let i = 0; i < rays; i++) {
    const a0 = (i / rays) * Math.PI * 2, a1 = ((i + 0.5) / rays) * Math.PI * 2;
    const p0: Pt = [c[0] + Math.cos(a0) * inner, c[1] + Math.sin(a0) * inner];
    d += `M${P(...p0)}L${P(c[0] + Math.cos(a0) * R, c[1] + Math.sin(a0) * R)}L${P(c[0] + Math.cos(a1) * R, c[1] + Math.sin(a1) * R)}Z`;
  }
  return d;
}

/** Mosque-style skyline (domes + minarets), sitting on the bottom edge. Generic, original. */
export function skyline(w: number, h: number): string {
  const b = h;
  const domes: { x: number; r: number; base: number }[] = [
    { x: w * 0.5, r: w * 0.13, base: h * 0.5 },
    { x: w * 0.3, r: w * 0.07, base: h * 0.66 },
    { x: w * 0.7, r: w * 0.07, base: h * 0.66 },
    { x: w * 0.12, r: w * 0.045, base: h * 0.78 },
    { x: w * 0.88, r: w * 0.045, base: h * 0.78 },
  ];
  let body = '';
  for (const dm of domes) {
    // drum + onion dome + finial
    const x0 = dm.x - dm.r, x1 = dm.x + dm.r;
    body += `M${P(x0, b)}L${P(x0, dm.base)}C${P(x0, dm.base - dm.r * 1.1)} ${P(dm.x - dm.r * 0.15, dm.base - dm.r * 1.05)} ${P(dm.x, dm.base - dm.r * 1.55)}C${P(dm.x + dm.r * 0.15, dm.base - dm.r * 1.05)} ${P(x1, dm.base - dm.r * 1.1)} ${P(x1, dm.base)}L${P(x1, b)}Z`;
    body += `M${P(dm.x - dm.r * 0.04, dm.base - dm.r * 1.5)}L${P(dm.x - dm.r * 0.04, dm.base - dm.r * 1.9)}L${P(dm.x + dm.r * 0.04, dm.base - dm.r * 1.9)}L${P(dm.x + dm.r * 0.04, dm.base - dm.r * 1.5)}Z`;
  }
  for (const mx of [w * 0.205, w * 0.795]) {
    const mw = w * 0.022, top = h * 0.14;
    body += `M${P(mx - mw, b)}L${P(mx - mw, top + mw * 3)}L${P(mx - mw * 1.5, top + mw * 2.6)}L${P(mx, top)}L${P(mx + mw * 1.5, top + mw * 2.6)}L${P(mx + mw, top + mw * 3)}L${P(mx + mw, b)}Z`;
  }
  // ground strip
  body += `M0 ${f(h * 0.9)}L${P(w, h * 0.9)}L${P(w, h)}L0 ${f(h)}Z`;
  return body;
}

/** Hanging lantern (fanoos) with a chain, box = whole drawing. */
export function lantern(w: number, h: number): string {
  const cx = w / 2;
  const top = h * 0.28;
  let d = `M${P(cx - w * 0.02, 0)}L${P(cx + w * 0.02, 0)}L${P(cx + w * 0.02, top - h * 0.05)}L${P(cx - w * 0.02, top - h * 0.05)}Z`; // chain
  d += circleD(cx, top - h * 0.05, w * 0.07) + circleHole(cx, top - h * 0.05, w * 0.035);
  d += `M${P(cx - w * 0.25, top + h * 0.06)}L${P(cx, top - h * 0.02)}L${P(cx + w * 0.25, top + h * 0.06)}Z`; // cap
  d += `M${P(cx - w * 0.42, top + h * 0.08)}L${P(cx + w * 0.42, top + h * 0.08)}L${P(cx + w * 0.42, top + h * 0.12)}L${P(cx - w * 0.42, top + h * 0.12)}Z`;
  // body (outline frame with window)
  const b0 = top + h * 0.12, b1 = h * 0.82;
  d += `M${P(cx - w * 0.36, b0)}L${P(cx + w * 0.36, b0)}L${P(cx + w * 0.5, (b0 + b1) / 2)}L${P(cx + w * 0.36, b1)}L${P(cx - w * 0.36, b1)}L${P(cx - w * 0.5, (b0 + b1) / 2)}Z`;
  d += `M${P(cx - w * 0.24, b0 + h * 0.05)}L${P(cx - w * 0.33, (b0 + b1) / 2)}L${P(cx - w * 0.24, b1 - h * 0.05)}L${P(cx + w * 0.24, b1 - h * 0.05)}L${P(cx + w * 0.33, (b0 + b1) / 2)}L${P(cx + w * 0.24, b0 + h * 0.05)}Z`;
  d += `M${P(cx - w * 0.03, b0)}L${P(cx + w * 0.03, b0)}L${P(cx + w * 0.03, b1)}L${P(cx - w * 0.03, b1)}Z`;
  d += `M${P(cx - w * 0.3, b1)}L${P(cx + w * 0.3, b1)}L${P(cx + w * 0.16, h * 0.92)}L${P(cx - w * 0.16, h * 0.92)}Z`;
  d += `M${P(cx - w * 0.04, h * 0.92)}L${P(cx + w * 0.04, h * 0.92)}L${P(cx, h)}Z`;
  return d;
}

/** Glow (flame) teardrop inside a lantern / diya. */
export function flame(w: number, h: number): string {
  return `M${P(w / 2, 0)}C${P(w * 0.95, h * 0.45)} ${P(w, h * 0.7)} ${P(w / 2, h)}C${P(0, h * 0.7)} ${P(w * 0.05, h * 0.45)} ${P(w / 2, 0)}Z`;
}

/** Diya (clay lamp): bowl only (pair with flame()). */
export function diya(w: number, h: number): string {
  return `M0 ${f(h * 0.25)}C${P(w * 0.15, h * 0.3)} ${P(w * 0.85, h * 0.3)} ${P(w, h * 0.05)}C${P(w * 0.92, h * 0.75)} ${P(w * 0.7, h)} ${P(w / 2, h)}C${P(w * 0.3, h)} ${P(w * 0.08, h * 0.75)} ${P(0, h * 0.25)}Z`;
}

/** Stylised Shaheed Minar: stepped base, four frame pillars, the tall bent centre pillar. */
export function shaheedMinar(w: number, h: number): string {
  let d = '';
  const base = h * 0.9;
  d += rectD(0, base, w, h * 0.04) + rectD(w * 0.05, base + h * 0.04, w * 0.9, h * 0.03) + rectD(w * 0.1, base + h * 0.07, w * 0.8, h * 0.03);
  const frame = (x: number, top: number, pw: number, bars: number) => {
    const t = pw * 0.16;
    let s = rectD(x, top, pw, base - top) + rectHole(x + t, top + t, pw - 2 * t, base - top - t);
    for (let i = 1; i < bars; i++) s += rectD(x + (pw / bars) * i - t / 4, top + t, t / 2, base - top - t);
    return s;
  };
  const pw = w * 0.11;
  d += frame(w * 0.04, h * 0.5, pw, 3) + frame(w * 0.19, h * 0.38, pw, 3);
  d += frame(w * 0.85, h * 0.5, pw, 3) + frame(w * 0.7, h * 0.38, pw, 3);
  // centre pillar: vertical part + head bent forward
  const cw = w * 0.2, cx = w * 0.4, t = cw * 0.1, bend = h * 0.3;
  d += rectD(cx, bend, cw, base - bend) + rectHole(cx + t, bend + t * 0.5, cw - 2 * t, base - bend - t * 0.5);
  for (let i = 1; i < 4; i++) d += rectD(cx + (cw / 4) * i - t / 4, bend, t / 2, base - bend);
  // bent head (parallelogram leaning forward/up)
  d += `M${P(cx, bend)}L${P(cx + cw, bend)}L${P(cx + cw * 0.86, h * 0.02)}L${P(cx - cw * 0.14, h * 0.08)}Z`;
  d += `M${P(cx + t, bend - t * 0.5)}L${P(cx - cw * 0.14 + t * 1.2, h * 0.08 + t)}L${P(cx + cw * 0.86 - t, h * 0.02 + t)}L${P(cx + cw - t, bend - t * 0.5)}Z`
; // inner hole (opposite winding)
  return d;
}

/** Stylised national memorial: seven nested triangular peaks (outlines). */
export function memorial(w: number, h: number): string {
  let d = '';
  for (let k = 0; k < 7; k++) {
    const apexY = h * (0.02 + k * 0.1);
    const half = w * (0.5 - k * 0.055);
    const cx = w / 2;
    const t = w * 0.018;
    d += `M${P(cx - half, h)}L${P(cx, apexY)}L${P(cx + half, h)}Z`;
    d += `M${P(cx + half - t * 2.2, h)}L${P(cx, apexY + t * 2.4)}L${P(cx - half + t * 2.2, h)}Z`;
  }
  return d;
}

/** Waving flag outline (top/bottom edges as sine waves). */
export function wavingFlag(w: number, h: number, amp: number): string {
  const steps = 16;
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    const y = Math.sin((i / steps) * Math.PI * 2) * amp * (i / steps);
    top.push([x, amp + y]);
    bot.push([x, h - amp + y]);
  }
  let d = `M${P(...top[0]!)}`;
  for (let i = 1; i <= steps; i++) d += `L${P(...top[i]!)}`;
  for (let i = steps; i >= 0; i--) d += `L${P(...bot[i]!)}`;
  return d + 'Z';
}

/** Hilsa (ilish) fish silhouette facing left, with an eye hole. */
export function fish(w: number, h: number): string {
  let d = `M${P(0, h * 0.5)}C${P(w * 0.18, h * 0.05)} ${P(w * 0.55, h * 0.02)} ${P(w * 0.78, h * 0.38)}L${P(w, h * 0.08)}C${P(w * 0.94, h * 0.35)} ${P(w * 0.94, h * 0.65)} ${P(w, h * 0.92)}L${P(w * 0.78, h * 0.62)}C${P(w * 0.55, h * 0.98)} ${P(w * 0.18, h * 0.95)} ${P(0, h * 0.5)}Z`;
  d += circleD(w * 0.13, h * 0.44, h * 0.06); // eye (opposite winding = hole)
  // gill arc as a thin hole (counter-clockwise)
  d += `M${P(w * 0.23, h * 0.22)}C${P(w * 0.27, h * 0.4)} ${P(w * 0.27, h * 0.6)} ${P(w * 0.23, h * 0.78)}L${P(w * 0.25, h * 0.78)}C${P(w * 0.3, h * 0.6)} ${P(w * 0.3, h * 0.4)} ${P(w * 0.25, h * 0.22)}Z`;
  return d;
}

/** Kash flowers: curved stems with soft plumes (filled). */
export function kashFlowers(w: number, h: number, r: () => number, n = 7): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const bx = w * (0.1 + (0.8 * i) / Math.max(1, n - 1));
    const lean = (r() - 0.5) * w * 0.25;
    const tipY = h * (0.05 + r() * 0.3);
    const tx = bx + lean;
    const sw = Math.max(1.5, w * 0.006);
    d += `M${P(bx - sw, h)}Q${P(bx + lean * 0.2 - sw, (h + tipY) / 2)} ${P(tx - sw, tipY + h * 0.18)}L${P(tx + sw, tipY + h * 0.18)}Q${P(bx + lean * 0.2 + sw, (h + tipY) / 2)} ${P(bx + sw, h)}Z`;
    // plume: elongated teardrop
    const pl = h * 0.3, pw = w * 0.055;
    const a = Math.atan2(-(h * 0.18), lean * 0.3) + Math.PI / 2;
    const c: Pt = [tx, tipY + h * 0.18];
    const tip = rot([tx, tipY + h * 0.18 - pl], a * 0.25, c);
    const l1 = rot([tx - pw, tipY + h * 0.18 - pl * 0.45], a * 0.25, c), l2 = rot([tx + pw, tipY + h * 0.18 - pl * 0.45], a * 0.25, c);
    d += `M${P(...c)}C${P(...l1)} ${P(tip[0] - pw * 0.3, tip[1] + pl * 0.2)} ${P(...tip)}C${P(tip[0] + pw * 0.3, tip[1] + pl * 0.2)} ${P(...l2)} ${P(...c)}Z`;
  }
  return d;
}

/** Confetti: small rotated rectangles and dots scattered (one colour per call). */
export function confetti(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h;
    if (r() < 0.4) { d += circleD(x, y, s * 0.4); continue; }
    const a = r() * Math.PI;
    const pts: Pt[] = [[-s * 0.6, -s * 0.22], [s * 0.6, -s * 0.22], [s * 0.6, s * 0.22], [-s * 0.6, s * 0.22]].map(([px, py]) => rot([x + px!, y + py!], a, [x, y]));
    d += `M${pts.map((p) => P(...p)).join('L')}Z`;
  }
  return d;
}

/** Balloon with knot (string drawn separately). */
export function balloon(w: number, h: number): string {
  const bh = h * 0.86;
  return `M${P(w / 2, bh)}C${P(w * 0.1, bh * 0.82)} ${P(0, bh * 0.5)} ${P(0, bh * 0.42)}C${P(0, bh * 0.15)} ${P(w * 0.22, 0)} ${P(w / 2, 0)}C${P(w * 0.78, 0)} ${P(w, bh * 0.15)} ${P(w, bh * 0.42)}C${P(w, bh * 0.5)} ${P(w * 0.9, bh * 0.82)} ${P(w / 2, bh)}Z` +
    `M${P(w / 2, bh)}L${P(w * 0.42, h)}L${P(w * 0.58, h)}Z`;
}

/** Wavy string (stroke only). */
export function stringLine(w: number, h: number): string {
  return `M${P(w / 2, 0)}C${P(w, h * 0.3)} ${P(0, h * 0.6)} ${P(w / 2, h)}`;
}

/** Ornamental corner flourish (stroke only) for the top-left corner of a w x h box. */
export function cornerFlourish(w: number, h: number): string {
  return `M${P(0, h)}C${P(0, h * 0.4)} ${P(w * 0.4, 0)} ${P(w, 0)}` +
    `M${P(w * 0.12, h)}C${P(w * 0.12, h * 0.55)} ${P(w * 0.3, h * 0.3)} ${P(w * 0.55, h * 0.3)}C${P(w * 0.7, h * 0.3)} ${P(w * 0.72, h * 0.5)} ${P(w * 0.58, h * 0.55)}C${P(w * 0.48, h * 0.58)} ${P(w * 0.44, h * 0.46)} ${P(w * 0.52, h * 0.42)}` +
    `M${P(w, h * 0.12)}C${P(w * 0.55, h * 0.12)} ${P(w * 0.3, h * 0.3)} ${P(w * 0.3, h * 0.55)}C${P(w * 0.3, h * 0.7)} ${P(w * 0.5, h * 0.72)} ${P(w * 0.55, h * 0.58)}`;
}

/** Leafy sprig along a gentle curve (filled leaves + stem). */
export function sprig(w: number, h: number, leaves = 6): string {
  const sw = Math.max(1.5, h * 0.03);
  let d = `M${P(0, h / 2 - sw / 2)}Q${P(w / 2, h * 0.3)} ${P(w, h / 2 - sw / 2)}L${P(w, h / 2 + sw / 2)}Q${P(w / 2, h * 0.3 + sw)} ${P(0, h / 2 + sw / 2)}Z`;
  for (let i = 0; i < leaves; i++) {
    const t = (i + 0.7) / (leaves + 0.4);
    const x = t * w;
    const y = h / 2 - Math.sin(t * Math.PI) * h * 0.2;
    const up = i % 2 === 0 ? -1 : 1;
    const L = h * 0.42, W = h * 0.13;
    const a = up * -0.9 - 0.5;
    const tip = rot([x + L, y], a, [x, y]);
    const c1 = rot([x + L * 0.5, y - W], a, [x, y]), c2 = rot([x + L * 0.5, y + W], a, [x, y]);
    d += `M${P(x, y)}Q${P(...c1)} ${P(...tip)}Q${P(...c2)} ${P(x, y)}Z`;
  }
  return d;
}

/** Paisley (boteh) body: round base, tip curling to the upper right. Pair with paisleyInner() in a second colour. */
export function paisley(w: number, h: number): string {
  return `M${P(w * 0.45, h)}C${P(w * 0.08, h)} ${P(0, h * 0.62)} ${P(w * 0.12, h * 0.42)}C${P(w * 0.25, h * 0.2)} ${P(w * 0.6, h * 0.22)} ${P(w * 0.72, h * 0.06)}C${P(w * 0.76, 0)} ${P(w * 0.9, 0)} ${P(w * 0.94, h * 0.06)}C${P(w * 0.98, h * 0.12)} ${P(w * 0.9, h * 0.16)} ${P(w * 0.86, h * 0.12)}C${P(w * 0.98, h * 0.3)} ${P(w * 0.98, h * 0.62)} ${P(w * 0.86, h * 0.8)}C${P(w * 0.76, h * 0.94)} ${P(w * 0.62, h)} ${P(w * 0.45, h)}Z`;
}
/** Inner decoration of a paisley: smaller teardrop + dots. Same box as paisley(). */
export function paisleyInner(w: number, h: number): string {
  let d = `M${P(w * 0.47, h * 0.86)}C${P(w * 0.22, h * 0.86)} ${P(w * 0.16, h * 0.62)} ${P(w * 0.26, h * 0.5)}C${P(w * 0.38, h * 0.36)} ${P(w * 0.62, h * 0.38)} ${P(w * 0.76, h * 0.26)}C${P(w * 0.84, h * 0.46)} ${P(w * 0.82, h * 0.66)} ${P(w * 0.72, h * 0.76)}C${P(w * 0.64, h * 0.84)} ${P(w * 0.56, h * 0.86)} ${P(w * 0.47, h * 0.86)}Z`;
  for (let i = 0; i < 5; i++) d += circleD(w * (0.3 + i * 0.1), h * (0.92 - Math.abs(i - 2) * 0.012), Math.min(w, h) * 0.022);
  return d;
}

/** Awareness / mourning ribbon centre line (draw with a thick stroke, no fill). */
export function mourningRibbon(w: number, h: number): string {
  return `M${P(w * 0.18, h)}L${P(w * 0.64, h * 0.42)}C${P(w * 0.86, h * 0.14)} ${P(w * 0.72, h * 0.04)} ${P(w * 0.5, h * 0.04)}C${P(w * 0.28, h * 0.04)} ${P(w * 0.14, h * 0.14)} ${P(w * 0.36, h * 0.42)}L${P(w * 0.82, h)}`;
}

/** Abstract landscape for minimal posters: hills as bands under a sun. Returns [far, near] paths. */
export function hills(w: number, h: number): [string, string] {
  const far = `M0 ${f(h * 0.55)}C${P(w * 0.2, h * 0.3)} ${P(w * 0.4, h * 0.35)} ${P(w * 0.55, h * 0.5)}C${P(w * 0.7, h * 0.62)} ${P(w * 0.85, h * 0.4)} ${P(w, h * 0.45)}L${P(w, h)}L0 ${f(h)}Z`;
  const near = `M0 ${f(h * 0.78)}C${P(w * 0.25, h * 0.6)} ${P(w * 0.5, h * 0.7)} ${P(w * 0.7, h * 0.82)}C${P(w * 0.85, h * 0.9)} ${P(w * 0.95, h * 0.7)} ${P(w, h * 0.72)}L${P(w, h)}L0 ${f(h)}Z`;
  return [far, near];
}

/** Ribbon banner with notched tails. */
export function ribbon(w: number, h: number, tail = 0.08): string {
  const t = w * tail;
  return `M0 0L${P(w, 0)}L${P(w - t, h / 2)}L${P(w, h)}L${P(0, h)}L${P(t, h / 2)}Z`;
}

/** Seal / rosette badge edge: scalloped circle (filled). */
export function scallop(w: number, h: number, bumps = 28): string {
  const pts: Pt[] = [];
  const R = Math.min(w, h) / 2;
  for (let i = 0; i < bumps * 2; i++) {
    const a = (i / (bumps * 2)) * Math.PI * 2;
    const rr = i % 2 ? R * 0.9 : R;
    pts.push([w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr]);
  }
  return smoothClosed(pts);
}

/** Barcode bars (deterministic). */
export function barcode(w: number, h: number, r: () => number): string {
  let d = '', x = 0;
  while (x < w) {
    const bw = Math.max(1, (0.4 + r() * 1.6) * (w / 90));
    if (x + bw > w) break;
    d += rectD(x, 0, bw, h);
    x += bw + Math.max(1, (0.5 + r() * 1.5) * (w / 90));
  }
  return d;
}

/** Diagonal stripes clipped to the box (parallelograms). */
export function stripes(w: number, h: number, n: number, ratio = 0.5): string {
  let d = '';
  const step = (w + h) / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * step - h, x1 = x0 + step * ratio;
    const poly: Pt[] = [[x0, h], [x0 + h, 0], [x1 + h, 0], [x1, h]].map(([x, y]) => [Math.max(0, Math.min(w, x!)), y!] as Pt);
    // clip horizontally by intersecting with box edges (approximate: clamp then recompute y on clamped lines)
    const pts = clipPoly([[x0, h], [x0 + h, 0], [x1 + h, 0], [x1, h]], w, h);
    if (pts.length > 2) d += `M${pts.map((p) => P(...p)).join('L')}Z`;
    void poly;
  }
  return d;
}

function clipPoly(pts: Pt[], w: number, h: number): Pt[] {
  const clip = (ps: Pt[], inside: (p: Pt) => boolean, inter: (a: Pt, b: Pt) => Pt) => {
    const out: Pt[] = [];
    ps.forEach((p, i) => {
      const q = ps[(i + 1) % ps.length]!;
      if (inside(p)) { out.push(p); if (!inside(q)) out.push(inter(p, q)); }
      else if (inside(q)) out.push(inter(p, q));
    });
    return out;
  };
  const ix = (x: number) => (a: Pt, b: Pt): Pt => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
  let r = clip(pts, (p) => p[0] >= 0, ix(0));
  r = clip(r, (p) => p[0] <= w, ix(w));
  void h;
  return r;
}

export function rectD(x: number, y: number, w: number, h: number): string {
  return `M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + h)}L${P(x, y + h)}Z`;
}
/** Reverse-wound rect (hole). */
export function rectHole(x: number, y: number, w: number, h: number): string {
  return `M${P(x, y)}L${P(x, y + h)}L${P(x + w, y + h)}L${P(x + w, y)}Z`;
}

/** Rectangular frame of thickness t (outline as a filled path). */
export function frameD(w: number, h: number, t: number): string {
  return rectD(0, 0, w, h) + rectHole(t, t, w - 2 * t, h - 2 * t);
}

/** Arch window outline (filled frame) — for decorative arches, not masks. */
export function archFrame(w: number, h: number, t: number): string {
  const r = w / 2;
  const outer = `M0 ${f(h)}L0 ${f(r)}A${f(r)} ${f(r)} 0 0 1 ${P(w, r)}L${P(w, h)}Z`;
  const ir = r - t;
  const inner = `M${P(t, h)}L${P(w - t, h)}L${P(w - t, r)}A${f(ir)} ${f(ir)} 0 0 0 ${P(t, r)}Z`;
  return outer + inner;
}

/** Zigzag band (filled triangles along the bottom of the box) — nakshi border. */
export function zigzag(w: number, h: number, n: number): string {
  let d = `M0 ${f(h)}`;
  const s = w / n;
  for (let i = 0; i < n; i++) d += `L${P(i * s + s / 2, 0)}L${P((i + 1) * s, h)}`;
  return d + 'Z';
}

/** Row of small diamonds (nakshi kantha stitch feel). */
export function diamonds(w: number, h: number, n: number): string {
  let d = '';
  const s = w / n;
  for (let i = 0; i < n; i++) {
    const cx = i * s + s / 2;
    d += `M${P(cx, 0)}L${P(cx + s * 0.32, h / 2)}L${P(cx, h)}L${P(cx - s * 0.32, h / 2)}Z`;
  }
  return d;
}

/** Quote mark (one filled “ glyph pair) in a box. */
export function quoteMarks(w: number, h: number): string {
  const one = (x: number, cw: number) => {
    const r = cw * 0.42;
    return circleD(x + r, h - r, r) + `M${P(x, h - r)}C${P(x, h * 0.35)} ${P(x + cw * 0.3, h * 0.06)} ${P(x + cw * 0.9, 0)}L${P(x + cw * 0.92, h * 0.12)}C${P(x + cw * 0.5, h * 0.2)} ${P(x + cw * 0.35, h * 0.4)} ${P(x + cw * 0.42, h - r * 1.2)}Z`;
  };
  const cw = w * 0.46;
  return one(0, cw) + one(w - cw, cw);
}

/** Simple monogram ring with notches (logo badge). */
export function notchedRing(w: number, h: number, t: number, notches = 4): string {
  let d = ring(w, h, t);
  const R = Math.min(w, h) / 2;
  for (let i = 0; i < notches; i++) {
    const a = (i / notches) * Math.PI * 2 - Math.PI / 2;
    d += circleD(w / 2 + Math.cos(a) * (R - t / 2), h / 2 + Math.sin(a) * (R - t / 2), t * 0.9);
  }
  return d;
}
