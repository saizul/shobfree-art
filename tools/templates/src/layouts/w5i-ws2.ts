/**
 * W5-I worksheets B (A4 portrait): label the diagram (own science drawings), graphing, graphic-organizer charts
 * (KWL, cause & effect, compare), organizer maps (Venn, story map, idea web), science lab sheet, times tables,
 * word problems. Page chrome from `wsPage()`.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { wsPage, secHead, badgeNum, ansLines, pillLabel, grow, T, vmid, bot, outline, hr, polyLine, segs, lab, sp, mix, bold, withAlpha, circ, poly, rr, star, type Area, type Pt } from './w5i-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const lineCol = (A: Area) => mix(A.ink.ink, '#ffffff', 0.6);

/* ---------------- science drawings (box s × s at x, y); anchors normalised 0..1 ---------------- */
type Art = { anchors: Pt[] };
function drawArt(c: Ctx, kind: string, x: number, y: number, s: number, ink: string): Art {
  const sw = Math.max(3, s * 0.006);
  const st = { stroke: { c: ink, w: sw, join: 'round' as const } };
  const P = (d: string, fill: string, name: string, extra = {}) => c.path(x, y, s, s, d, fill, name, { ...st, ...extra });
  if (kind === 'volcano') {
    P(rr(0, s * 0.86, s, s * 0.14, 0), '#a8a29e', 'Ground');
    P(poly([[s * 0.06, s * 0.88], [s * 0.4, s * 0.3], [s * 0.6, s * 0.3], [s * 0.94, s * 0.88]]), '#92603f', 'Volcano cone');
    P(`M${n1(s * 0.42)} ${n1(s * 0.32)}L${n1(s * 0.47)} ${n1(s * 0.78)}L${n1(s * 0.53)} ${n1(s * 0.78)}L${n1(s * 0.58)} ${n1(s * 0.32)}Z`, '#f97316', 'Vent');
    P(rr(s * 0.3, s * 0.76, s * 0.4, s * 0.12, s * 0.06), '#dc2626', 'Magma chamber');
    P(poly([[s * 0.4, s * 0.3], [s * 0.36, s * 0.5], [s * 0.3, s * 0.62], [s * 0.4, s * 0.56], [s * 0.44, s * 0.34]]), '#f97316', 'Lava flow');
    P(circ(s * 0.42, s * 0.16, s * 0.09) + circ(s * 0.55, s * 0.12, s * 0.11) + circ(s * 0.66, s * 0.18, s * 0.08), '#9ca3af', 'Ash cloud');
    return { anchors: [[0.62, 0.13], [0.5, 0.3], [0.36, 0.5], [0.5, 0.6], [0.5, 0.82], [0.85, 0.82]] };
  }
  if (kind === 'cell') {
    P(`M${n1(s * 0.5)} ${n1(s * 0.06)}C${n1(s * 0.85)} ${n1(s * 0.04)} ${n1(s * 0.97)} ${n1(s * 0.35)} ${n1(s * 0.92)} ${n1(s * 0.58)}C${n1(s * 0.86)} ${n1(s * 0.88)} ${n1(s * 0.6)} ${n1(s * 0.96)} ${n1(s * 0.4)} ${n1(s * 0.92)}C${n1(s * 0.14)} ${n1(s * 0.86)} ${n1(s * 0.03)} ${n1(s * 0.6)} ${n1(s * 0.08)} ${n1(s * 0.38)}C${n1(s * 0.13)} ${n1(s * 0.16)} ${n1(s * 0.3)} ${n1(s * 0.07)} ${n1(s * 0.5)} ${n1(s * 0.06)}Z`, '#fde68a', 'Cell membrane');
    P(circ(s * 0.5, s * 0.48, s * 0.15), '#c4b5fd', 'Nucleus');
    P(circ(s * 0.52, s * 0.46, s * 0.05), '#7c3aed', 'Nucleolus');
    P(rr(s * 0.2, s * 0.28, s * 0.16, s * 0.08, s * 0.04), '#fb923c', 'Mitochondrion');
    P(rr(s * 0.66, s * 0.66, s * 0.16, s * 0.08, s * 0.04), '#fb923c', 'Mitochondrion');
    P(circ(s * 0.3, s * 0.7, s * 0.07), '#bae6fd', 'Vacuole');
    for (const [a, b] of [[0.72, 0.3], [0.78, 0.48], [0.25, 0.5], [0.6, 0.82]] as Pt[]) P(circ(s * a, s * b, s * 0.015), ink, 'Ribosome', { stroke: undefined });
    return { anchors: [[0.08, 0.38], [0.5, 0.4], [0.28, 0.32], [0.3, 0.7], [0.75, 0.3], [0.55, 0.75]] };
  }
  if (kind === 'earth') {
    const cx = s * 0.5, cy = s * 0.5;
    P(circ(cx, cy, s * 0.46), '#60a5fa', 'Crust');
    P(circ(cx, cy, s * 0.42), '#f97316', 'Mantle');
    P(circ(cx, cy, s * 0.24), '#facc15', 'Outer core');
    P(circ(cx, cy, s * 0.11), '#fef3c7', 'Inner core');
    P(`M${n1(cx)} ${n1(cy)}L${n1(cx)} ${n1(cy - s * 0.46)}A${n1(s * 0.46)} ${n1(s * 0.46)} 0 0 0 ${n1(cx - s * 0.46)} ${n1(cy)}Z`, '#22c55e', 'Surface land');
    return { anchors: [[0.2, 0.2], [0.75, 0.2], [0.66, 0.55], [0.5, 0.5], [0.15, 0.4]] };
  }
  if (kind === 'insect') {
    const legs: Pt[][] = [];
    for (const [lx, d] of [[0.44, -1], [0.5, 0], [0.56, 1]] as Pt[]) { legs.push([[s * lx, s * 0.5], [s * (lx - 0.2 + d * 0.04), s * 0.66], [s * (lx - 0.24 + d * 0.06), s * 0.8]]); legs.push([[s * lx, s * 0.5], [s * (lx + 0.2 + d * 0.04), s * 0.66], [s * (lx + 0.24 + d * 0.06), s * 0.8]]); }
    segs(c, legs.map((l) => l.map(([a, b]) => [x + a, y + b] as Pt)), ink, sw * 1.6, 'Legs');
    P(`M${n1(s * 0.47)} ${n1(s * 0.42)}C${n1(s * 0.2)} ${n1(s * 0.08)} ${n1(s * 0.02)} ${n1(s * 0.3)} ${n1(s * 0.12)} ${n1(s * 0.44)}C${n1(s * 0.2)} ${n1(s * 0.55)} ${n1(s * 0.4)} ${n1(s * 0.5)} ${n1(s * 0.47)} ${n1(s * 0.46)}Z`, withAlpha('#93c5fd', 0.8), 'Wing');
    P(`M${n1(s * 0.53)} ${n1(s * 0.42)}C${n1(s * 0.8)} ${n1(s * 0.08)} ${n1(s * 0.98)} ${n1(s * 0.3)} ${n1(s * 0.88)} ${n1(s * 0.44)}C${n1(s * 0.8)} ${n1(s * 0.55)} ${n1(s * 0.6)} ${n1(s * 0.5)} ${n1(s * 0.53)} ${n1(s * 0.46)}Z`, withAlpha('#93c5fd', 0.8), 'Wing');
    P(circ(s * 0.5, s * 0.24, s * 0.08), '#16a34a', 'Head');
    P(rr(s * 0.43, s * 0.32, s * 0.14, s * 0.2, s * 0.07), '#15803d', 'Thorax');
    P(rr(s * 0.41, s * 0.52, s * 0.18, s * 0.36, s * 0.09), '#22c55e', 'Abdomen');
    polyLine(c, [[x + s * 0.47, y + s * 0.17], [x + s * 0.38, y + s * 0.04]], ink, sw * 1.4, 'Antenna');
    polyLine(c, [[x + s * 0.53, y + s * 0.17], [x + s * 0.62, y + s * 0.04]], ink, sw * 1.4, 'Antenna');
    return { anchors: [[0.5, 0.24], [0.5, 0.42], [0.5, 0.7], [0.4, 0.06], [0.2, 0.3], [0.27, 0.78]] };
  }
  if (kind === 'water') {
    P(rr(0, s * 0.78, s, s * 0.22, 0), '#3b82f6', 'Sea');
    P(poly([[s * 0.45, s * 0.8], [s * 0.7, s * 0.42], [s * 0.82, s * 0.56], [s * 0.9, s * 0.48], [s, s * 0.62], [s, s * 0.8]]), '#84cc16', 'Mountain');
    P(circ(s * 0.14, s * 0.14, s * 0.08), '#facc15', 'Sun');
    P(circ(s * 0.58, s * 0.16, s * 0.07) + circ(s * 0.68, s * 0.12, s * 0.09) + circ(s * 0.78, s * 0.17, s * 0.07), '#e5e7eb', 'Cloud');
    const drops: Pt[][] = [];
    for (let i = 0; i < 5; i++) drops.push([[x + s * (0.62 + i * 0.04), y + s * 0.27], [x + s * (0.6 + i * 0.04), y + s * 0.36]]);
    segs(c, drops, '#2563eb', sw * 1.6, 'Rain');
    for (const [a, b] of [[[0.2, 0.74], [0.3, 0.4]], [[0.32, 0.3], [0.52, 0.18]], [[0.7, 0.4], [0.78, 0.7]]] as [Pt, Pt][]) {
      polyLine(c, [[x + s * a[0], y + s * a[1]], [x + s * b[0], y + s * b[1]]], ink, sw * 1.5, 'Cycle arrow', [s * 0.015, s * 0.012]);
      c.circle(x + s * b[0], y + s * b[1], s * 0.012, ink, 'Arrow tip');
    }
    return { anchors: [[0.25, 0.56], [0.42, 0.24], [0.64, 0.32], [0.25, 0.88], [0.14, 0.14], [0.85, 0.6]] };
  }
  // plant (default)
  P(rr(0, s * 0.72, s, s * 0.28, 0), '#a16207', 'Soil');
  const roots: Pt[][] = [[[s * 0.5, s * 0.72], [s * 0.5, s * 0.92]], [[s * 0.5, s * 0.78], [s * 0.36, s * 0.9]], [[s * 0.5, s * 0.78], [s * 0.64, s * 0.92]], [[s * 0.5, s * 0.84], [s * 0.42, s * 0.97]]];
  segs(c, roots.map((l) => l.map(([a, b]) => [x + a, y + b] as Pt)), '#fef3c7', sw * 2, 'Roots');
  P(rr(s * 0.485, s * 0.3, s * 0.03, s * 0.43, s * 0.015), '#15803d', 'Stem');
  P(`M${n1(s * 0.5)} ${n1(s * 0.55)}C${n1(s * 0.36)} ${n1(s * 0.4)} ${n1(s * 0.18)} ${n1(s * 0.45)} ${n1(s * 0.14)} ${n1(s * 0.5)}C${n1(s * 0.24)} ${n1(s * 0.6)} ${n1(s * 0.4)} ${n1(s * 0.62)} ${n1(s * 0.5)} ${n1(s * 0.55)}Z`, '#22c55e', 'Leaf');
  P(`M${n1(s * 0.5)} ${n1(s * 0.46)}C${n1(s * 0.64)} ${n1(s * 0.32)} ${n1(s * 0.82)} ${n1(s * 0.36)} ${n1(s * 0.86)} ${n1(s * 0.41)}C${n1(s * 0.76)} ${n1(s * 0.52)} ${n1(s * 0.6)} ${n1(s * 0.53)} ${n1(s * 0.5)} ${n1(s * 0.46)}Z`, '#22c55e', 'Leaf');
  let pet = '';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; pet += circ(s * 0.5 + Math.cos(a) * s * 0.1, s * 0.2 + Math.sin(a) * s * 0.1, s * 0.07); }
  P(pet, '#f472b6', 'Petals');
  P(circ(s * 0.5, s * 0.2, s * 0.07), '#facc15', 'Flower centre');
  return { anchors: [[0.5, 0.2], [0.6, 0.11], [0.2, 0.5], [0.5, 0.64], [0.4, 0.88], [0.85, 0.8]] };
}

/** Label the diagram: drawing in the middle, leader lines to blank label boxes, word bank, questions. */
export function i5WsLabel(c: Ctx, k: Copy) {
  const A = wsPage(c, k);
  const u = c.u, { ink, f } = A;
  const bank = sp(lab(k, 'bank'));
  const art = lab(k, 'art', 'plant');
  const qs = k.items ?? [];
  // bank
  let y = A.y;
  const lt = T(c, lab(k, 'bankHead', 'Use these labels'), A.x, y, A.w, 1.4 * u, ink.accT, { name: 'Label bank title', face: f.lf, lines: 1 });
  y = bot(lt) + 0.8 * u;
  let px = A.x;
  for (const w0 of bank) {
    const p = pillLabel(c, w0, px, y, 1.6 * u, ink.soft2, bold(f.bf), { name: 'Label word', ink: ink.ink });
    px += p[0]!.w + 1.0 * u;
  }
  y += 4.4 * u;
  const qH = qs.length * 8.4 * u + (qs.length ? 4 * u : 0);
  const artH = A.y1 - y - qH;
  const s = Math.min(artH, A.w * 0.52);
  const ax = A.x + (A.w - s) / 2, ay = y + (artH - s) / 2;
  c.rect(A.x, y, A.w, artH, ink.soft, 'Diagram panel', { radius: 2 * u });
  const { anchors } = drawArt(c, art, ax, ay, s, '#1f2937');
  const n = Math.min(anchors.length, bank.length);
  const bw = (A.w - s) / 2 - 3 * u, bh = 3.6 * u;
  const L = anchors.slice(0, n).map((a, i) => ({ a, i })).sort((p, q) => p.a[0] - q.a[0]);
  const left = L.slice(0, Math.ceil(n / 2)).sort((p, q) => p.a[1] - q.a[1]), right = L.slice(Math.ceil(n / 2)).sort((p, q) => p.a[1] - q.a[1]);
  const place = (side: typeof L, isLeft: boolean) => side.forEach((p, j) => {
    const by = y + 2 * u + ((artH - 4 * u - bh) * (j + 0.5)) / Math.max(1, side.length) - bh / 2 + bh / 2;
    const bx = isLeft ? A.x + 1.5 * u : A.x + A.w - 1.5 * u - bw;
    outline(c, bx, by, bw, bh, ink.acc, Math.max(3, 0.16 * u), 'Label box', 0.8 * u);
    const tx = ax + p.a[0] * s, ty = ay + p.a[1] * s;
    polyLine(c, [[isLeft ? bx + bw : bx, by + bh / 2], [tx, ty]], ink.ink, Math.max(3, 0.14 * u), 'Leader line');
    c.circle(tx, ty, 0.5 * u, ink.ink, 'Leader dot');
  });
  place(left, true); place(right, false);
  y += artH + 2.4 * u;
  qs.forEach((q, i) => {
    const d = 2.6 * u;
    badgeNum(c, i + 1, A.x + d / 2, y + d / 2, d, ink.band, f.hf, 'Question number');
    const t = T(c, q, A.x + d + 1.4 * u, y, A.w - d - 1.4 * u, 1.6 * u, ink.ink, { name: `Question ${i + 1}`, face: bold(f.bf, 500), lines: 2 });
    vmid(t, y + d / 2);
    y = ansLines(c, A.x + d + 1.4 * u, y + d, A.w - d - 1.4 * u, 2, 2.6 * u, lineCol(A)) + 0.6 * u;
  });
}

/** Graphing: data table + empty bar-chart grid (or a coordinate plane with points to plot) + questions. */
export function i5WsGraph(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:chart-column' });
  const u = c.u, { ink, f } = A;
  const plane = lab(k, 'kind') === 'plane';
  const rows = (k.items ?? []).map((s) => sp(s));
  const qs = sp(lab(k, 'qs'), ';').filter(Boolean);
  let y = A.y;
  // data table
  const tw = plane ? A.w : A.w;
  const cols = rows.length;
  const rh = 3.6 * u;
  const cw = (tw - 14 * u) / Math.max(1, cols);
  const th = sp(lab(k, 'th', plane ? 'Point|Coordinates' : 'Item|Count'));
  c.rect(A.x, y, 14 * u, rh, ink.band, 'Table header');
  c.rect(A.x, y + rh, 14 * u, rh, ink.band, 'Table header', { stroke: { c: '#ffffff', w: Math.max(2, 0.1 * u) } });
  for (const [i, s0] of th.entries()) { const t = T(c, s0, A.x + 0.8 * u, y + i * rh, 12.4 * u, 1.3 * u, ink.onBand, { name: 'Row title', face: f.lf, lines: 1 }); vmid(t, y + i * rh + rh / 2); }
  rows.forEach((r, i) => {
    const x = A.x + 14 * u + i * cw;
    c.rect(x, y, cw, 2 * rh, i % 2 ? '#ffffff' : ink.soft, 'Table cell', { stroke: { c: mix(ink.ink, '#ffffff', 0.8), w: Math.max(2, 0.1 * u) } });
    const a = T(c, r[0], x + 0.4 * u, y, cw - 0.8 * u, 1.45 * u, ink.ink, { name: 'Category', face: bold(f.bf), align: 'center', lines: 1 });
    vmid(a, y + rh / 2);
    const b = T(c, r[1], x + 0.4 * u, y + rh, cw - 0.8 * u, 1.6 * u, ink.ink, { name: 'Value', face: f.bf, align: 'center', lines: 1 });
    vmid(b, y + rh * 1.5);
  });
  y += 2 * rh + 2.4 * u;
  const qH = qs.length * 6 * u + 1.5 * u;
  const gh = A.y1 - y - qH;
  const gx = A.x + 5 * u, gw = A.w - 6 * u;
  const L: Pt[][] = [];
  const grid = mix(ink.ink, '#ffffff', 0.85);
  if (plane) {
    const n = Number(lab(k, 'max', '10'));
    const s = Math.min(gw, gh - 3 * u) / n;
    const ox = A.x + (A.w - s * n) / 2, oy = y + 0.5 * u + s * n;
    for (let i = 0; i <= n; i++) { L.push([[ox + i * s, oy], [ox + i * s, oy - n * s]]); L.push([[ox, oy - i * s], [ox + n * s, oy - i * s]]); }
    segs(c, L, grid, Math.max(2, 0.08 * u), 'Grid lines');
    polyLine(c, [[ox, oy - n * s - 0.5 * u], [ox, oy], [ox + n * s + 0.5 * u, oy]], ink.ink, Math.max(3, 0.2 * u), 'Axes');
    for (let i = 0; i <= n; i += n > 10 ? 2 : 1) {
      const t1 = T(c, String(i), ox + i * s - 1.2 * u, oy + 0.4 * u, 2.4 * u, 1.25 * u, ink.muted, { name: 'X value', face: f.bf, align: 'center', lines: 1 });
      if (i) { const t2 = T(c, String(i), ox - 2.8 * u, 0, 2.2 * u, 1.25 * u, ink.muted, { name: 'Y value', face: f.bf, align: 'right', lines: 1 }); vmid(t2, oy - i * s); }
      void t1;
    }
    y = oy + 3 * u;
  } else {
    const steps = Number(lab(k, 'max', '10'));
    const top = y + 0.5 * u, base = y + gh - 4 * u, sh = (base - top) / steps;
    for (let i = 0; i <= steps; i++) L.push([[gx, base - i * sh], [gx + gw, base - i * sh]]);
    segs(c, L, grid, Math.max(2, 0.08 * u), 'Grid lines');
    polyLine(c, [[gx, top - 0.5 * u], [gx, base], [gx + gw, base]], ink.ink, Math.max(3, 0.2 * u), 'Axes');
    for (let i = 0; i <= steps; i += steps > 10 ? 2 : 1) { const t = T(c, String(i * Number(lab(k, 'step', '1'))), A.x, 0, 4.2 * u, 1.25 * u, ink.muted, { name: 'Axis value', face: f.bf, align: 'right', lines: 1 }); vmid(t, base - i * sh); }
    const bw = gw / Math.max(1, cols);
    rows.forEach((r, i) => {
      outline(c, gx + i * bw + bw * 0.2, top + 0.5 * u, bw * 0.6, base - top - 0.5 * u, mix(ink.acc, '#ffffff', 0.55), Math.max(2, 0.1 * u), 'Bar guide', 0, [0.8 * u, 0.8 * u]);
      T(c, r[0], gx + i * bw, base + 0.6 * u, bw, 1.35 * u, ink.ink, { name: 'Bar label', face: bold(f.bf), align: 'center', lines: 2 });
    });
    y = base + 4 * u;
  }
  y = Math.max(y, A.y1 - qH + 1.5 * u);
  qs.forEach((q, i) => {
    const t = T(c, `${i + 1}.  ${q}`, A.x, y, A.w, 1.6 * u, ink.ink, { name: `Question ${i + 1}`, face: bold(f.bf, 500), lines: 2 });
    y = ansLines(c, A.x, bot(t), A.w, 1, 2.8 * u, lineCol(A)) + 1.4 * u;
  });
}

/** Organizer charts: KWL (3 columns), cause → effect rows, or a compare table (labels.kind = kwl | cause | compare). */
export function i5WsChart(c: Ctx, k: Copy) {
  const A = wsPage(c, k);
  const u = c.u, { ink, f } = A;
  const kind = lab(k, 'kind', 'kwl');
  const heads = sp(lab(k, 'heads', kind === 'kwl' ? 'What I Know|What I Want to know|What I Learned' : kind === 'cause' ? 'Cause|Effect' : 'Feature|A|B'));
  const prompts = sp(lab(k, 'prompts', ''), ';');
  const cols2 = [ink.band, ink.band2, mix(ink.band, ink.band2, 0.5)];
  let y = A.y;
  if (k.head2) {
    const t = T(c, k.head2, A.x + 2 * u, y + 1.4 * u, A.w - 4 * u, 2.2 * u, ink.ink, { name: 'Topic', face: f.hf, align: 'center', lines: 2 });
    const b = c.rect(A.x, y, A.w, t.h + 2.8 * u, ink.soft2, 'Topic box', { radius: 1.4 * u });
    c.front(t); y = bot(b) + 2 * u;
  }
  if (kind === 'kwl') {
    const gap = 1.6 * u, cw = (A.w - 2 * gap) / 3, h = A.y1 - y;
    heads.slice(0, 3).forEach((hd, i) => {
      const x = A.x + i * (cw + gap);
      const col = cols2[i]!;
      c.rect(x, y, cw, h, '#ffffff', 'Column box', { radius: 1.6 * u, stroke: { c: col, w: Math.max(3, 0.22 * u) } });
      c.rect(x, y, cw, 11 * u, mix(col, '#ffffff', 0.82), 'Column head', { radius: 1.6 * u });
      const L = T(c, ['K', 'W', 'L'][i], x, y + 0.8 * u, cw, 5 * u, read2(col), { name: 'Column letter', face: f.hf, align: 'center', lines: 1 });
      T(c, hd, x + 1 * u, bot(L), cw - 2 * u, 1.45 * u, ink.ink, { name: 'Column title', face: bold(f.bf), align: 'center', lines: 2 });
      if (prompts[i]) T(c, prompts[i], x + 1.4 * u, y + 12 * u, cw - 2.8 * u, 1.3 * u, ink.muted, { name: 'Prompt', face: f.bf, lines: 3, italic: true });
      ansLines(c, x + 1.4 * u, y + 16 * u, cw - 2.8 * u, Math.floor((h - 18 * u) / (3 * u)), 3 * u, lineCol(A));
    });
  } else if (kind === 'cause') {
    const n = Number(lab(k, 'rows', '4'));
    const hh = 3.6 * u;
    const cw = A.w * 0.42;
    heads.slice(0, 2).forEach((hd, i) => { const x = i ? A.x + A.w - cw : A.x; pillLabel(c, hd, x + cw / 2, y, 1.6 * u, cols2[i]!, f.lf, { name: 'Column title', center: true }); });
    y += hh + 1.6 * u;
    const rh = (A.y1 - y - (n - 1) * 1.6 * u) / n;
    for (let i = 0; i < n; i++) {
      const yy = y + i * (rh + 1.6 * u);
      c.rect(A.x, yy, cw, rh, ink.soft, 'Cause box', { radius: 1.4 * u });
      c.rect(A.x + A.w - cw, yy, cw, rh, mix(ink.band2, '#ffffff', 0.85), 'Effect box', { radius: 1.4 * u });
      const ax = A.x + cw + 1.4 * u, aw = A.w - 2 * cw - 2.8 * u;
      c.path(ax, yy + rh / 2 - 2 * u, aw, 4 * u, poly([[0, 1.2 * u], [aw - 2.4 * u, 1.2 * u], [aw - 2.4 * u, 0], [aw, 2 * u], [aw - 2.4 * u, 4 * u], [aw - 2.4 * u, 2.8 * u], [0, 2.8 * u]]), ink.band, 'Arrow');
      const pr = prompts[i];
      if (pr) { const t = T(c, pr, A.x + 1.4 * u, yy + 1.2 * u, cw - 2.8 * u, 1.45 * u, ink.ink, { name: 'Given cause', face: bold(f.bf, 500), lines: 3 }); void t; }
      ansLines(c, A.x + A.w - cw + 1.4 * u, yy + 0.4 * u, cw - 2.8 * u, Math.floor((rh - 1.6 * u) / (3 * u)), 3 * u, lineCol(A));
      if (!pr) ansLines(c, A.x + 1.4 * u, yy + 0.4 * u, cw - 2.8 * u, Math.floor((rh - 1.6 * u) / (3 * u)), 3 * u, lineCol(A));
    }
  } else {
    const feats = prompts.length ? prompts : ['Size', 'Where it lives', 'What it eats', 'Special features', 'Fun fact'];
    const fr = [0.28, 0.36, 0.36];
    const hh = 4.4 * u;
    const xs = [A.x, A.x + fr[0]! * A.w, A.x + (fr[0]! + fr[1]!) * A.w];
    heads.slice(0, 3).forEach((hd, i) => {
      c.rect(xs[i]!, y, fr[i]! * A.w - (i < 2 ? 0.6 * u : 0), hh, i ? cols2[i - 1]! : ink.ink, 'Header cell', { radius: 1 * u });
      const t = T(c, hd, xs[i]! + 1 * u, y, fr[i]! * A.w - 2.6 * u, 1.5 * u, i ? read2(cols2[i - 1]!, true) : '#ffffff', { name: 'Header', face: f.lf, align: 'center', lines: 1 });
      vmid(t, y + hh / 2);
    });
    y += hh + 0.8 * u;
    const rh = (A.y1 - y) / feats.length;
    feats.forEach((ft, i) => {
      const yy = y + i * rh;
      if (i % 2 === 0) c.rect(A.x, yy, A.w, rh, ink.soft, 'Row band', { radius: 1 * u });
      const t = T(c, ft, A.x + 1.2 * u, yy, fr[0]! * A.w - 2.4 * u, 1.6 * u, ink.ink, { name: `Feature ${i + 1}`, face: bold(f.bf), lines: 3 });
      vmid(t, yy + rh / 2);
      for (const ci of [1, 2]) ansLines(c, xs[ci]! + 1.2 * u, yy + 0.2 * u, fr[ci]! * A.w - 2.4 * u, Math.max(1, Math.floor((rh - 1.2 * u) / (2.8 * u))), 2.8 * u, lineCol(A));
    });
  }
}
/** Readable accent text on a light tint (or on the colour itself when onFill). */
function read2(col: string, onFill = false) {
  if (onFill) return contrastOk(col, '#ffffff') ? '#ffffff' : '#161616';
  return mix(col, '#000000', 0.35);
}
const lum = (h: string) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0]! + 0.7152 * v[1]! + 0.0722 * v[2]!; };
const contrastOk = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) >= 4.6; };

/** Organizer maps: Venn diagram, story map or idea web (labels.kind = venn | story | web). */
export function i5WsMap(c: Ctx, k: Copy) {
  const A = wsPage(c, k);
  const u = c.u, { ink, f } = A;
  const kind = lab(k, 'kind', 'venn');
  const heads = sp(lab(k, 'heads', ''));
  const y = A.y, h = A.y1 - A.y;
  if (kind === 'venn') {
    const r = Math.min(A.w * 0.33, h * 0.36);
    const cy = y + 6 * u + r, cx1 = A.x + A.w / 2 - r * 0.55, cx2 = A.x + A.w / 2 + r * 0.55;
    c.circle(cx1, cy, r, withAlpha(ink.band, 0.16), 'Circle A', { stroke: { c: ink.band, w: Math.max(4, 0.3 * u) } });
    c.circle(cx2, cy, r, withAlpha(ink.band2, 0.22), 'Circle B', { stroke: { c: mix(ink.band2, '#000000', 0.15), w: Math.max(4, 0.3 * u) } });
    pillLabel(c, heads[0] ?? 'A', cx1 - r * 0.25, y, 1.7 * u, ink.band, f.lf, { name: 'Circle A title', center: true });
    pillLabel(c, heads[1] ?? 'B', cx2 + r * 0.25, y, 1.7 * u, mix(ink.band2, '#000000', 0.25), f.lf, { name: 'Circle B title', center: true });
    const both = T(c, heads[2] ?? 'Both', A.x + A.w / 2 - r * 0.4, cy - r * 0.78, r * 0.8, 1.5 * u, ink.ink, { name: 'Overlap title', face: f.lf, align: 'center', lines: 1 });
    void both;
    const lw = r * 0.6;
    ansLines(c, cx1 - r * 0.85, cy - r * 0.5, lw, 7, r * 0.13, lineCol(A));
    ansLines(c, cx2 + r * 0.25, cy - r * 0.5, lw, 7, r * 0.13, lineCol(A));
    ansLines(c, A.x + A.w / 2 - r * 0.2, cy - r * 0.45, r * 0.4, 6, r * 0.13, lineCol(A));
    let yy = cy + r + 3 * u;
    yy = secHead(c, A, lab(k, 'extra', 'Write one sentence that compares the two.'), yy, undefined, 1.9) + 0.4 * u;
    ansLines(c, A.x, yy, A.w, Math.max(1, Math.min(4, Math.floor((A.y1 - yy) / (3.2 * u)))), 3.2 * u, lineCol(A));
  } else if (kind === 'story') {
    const H2 = heads.length ? heads : ['Title', 'Characters', 'Setting', 'Problem', 'Beginning', 'Middle', 'End', 'Solution'];
    const gap = 1.6 * u;
    const box2 = (x: number, yy: number, w: number, hh: number, title: string, col: string, i: number) => {
      c.rect(x, yy, w, hh, '#ffffff', 'Story box', { radius: 1.6 * u, stroke: { c: col, w: Math.max(3, 0.2 * u) } });
      const p = pillLabel(c, title, x + 1.2 * u, yy + 1.2 * u, 1.35 * u, col, f.lf, { name: `Story part ${i}` });
      ansLines(c, x + 1.4 * u, bot(p[0]!) + 0.2 * u, w - 2.8 * u, Math.max(1, Math.floor((yy + hh - bot(p[0]!) - 1.2 * u) / (2.8 * u))), 2.8 * u, lineCol(A));
    };
    const rH = (h - 3 * gap) / 4;
    box2(A.x, y, A.w, rH * 0.6, H2[0]!, ink.band, 1);
    let yy = y + rH * 0.6 + gap;
    const hw = (A.w - gap) / 2;
    box2(A.x, yy, hw, rH, H2[1]!, mix(ink.band, '#000000', 0.1), 2); box2(A.x + hw + gap, yy, hw, rH, H2[2]!, mix(ink.band2, '#000000', 0.3), 3);
    yy += rH + gap;
    box2(A.x, yy, A.w, rH * 0.8, H2[3]!, mix(ink.band, '#000000', 0.25), 4);
    yy += rH * 0.8 + gap;
    const tw = (A.w - 2 * gap) / 3, eh = rH * 1.0;
    for (let i = 0; i < 3; i++) box2(A.x + i * (tw + gap), yy, tw, eh, H2[4 + i]!, mix(ink.band2, '#000000', 0.3), 5 + i);
    yy += eh + gap;
    box2(A.x, yy, A.w, A.y1 - yy, H2[7]!, ink.band, 8);
  } else {
    const n = Math.max(4, Math.min(6, heads.length - 1 || 5));
    const cx = A.x + A.w / 2, cy = y + h / 2;
    const cw = A.w * 0.34, chh = 9 * u;
    const R = Math.min(A.w * 0.36, h * 0.36);
    const pts: Pt[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 1.05]; });
    segs(c, pts.map((p) => [[cx, cy], p]), ink.band, Math.max(4, 0.3 * u), 'Web lines');
    c.rect(cx - cw / 2, cy - chh / 2, cw, chh, ink.band, 'Main idea box', { radius: chh / 2 });
    const t = T(c, heads[0] ?? 'Main idea', cx - cw / 2 + 1.5 * u, cy, cw - 3 * u, 2.2 * u, ink.onBand, { name: 'Main idea', face: f.hf, align: 'center', lines: 2, maxH: chh * 0.85 });
    vmid(t, cy);
    const bw = A.w * 0.3, bh = Math.min(13 * u, h * 0.2);
    pts.forEach((p, i) => {
      const bx = Math.min(Math.max(p[0] - bw / 2, A.x), A.x + A.w - bw), by = Math.min(Math.max(p[1] - bh / 2, y), A.y1 - bh);
      c.rect(bx, by, bw, bh, '#ffffff', 'Detail box', { radius: 1.6 * u, stroke: { c: i % 2 ? mix(ink.band2, '#000000', 0.2) : ink.band, w: Math.max(3, 0.2 * u) } });
      const tt = T(c, heads[i + 1] ?? `Detail ${i + 1}`, bx + 1.2 * u, by + 1 * u, bw - 2.4 * u, 1.4 * u, ink.accT, { name: 'Detail title', face: f.lf, lines: 1 });
      ansLines(c, bx + 1.2 * u, bot(tt), bw - 2.4 * u, Math.max(1, Math.floor((by + bh - bot(tt) - 1 * u) / (2.6 * u))), 2.6 * u, lineCol(A));
    });
  }
}

/** Science lab sheet: question, hypothesis, materials checklist, steps, observation table, conclusion. */
export function i5WsLab(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:flask-conical', score: '-' });
  const u = c.u, { ink, f } = A;
  const mats = k.items ?? [];
  const steps = sp(lab(k, 'steps'));
  const cols = sp(lab(k, 'cols', 'Trial|What I predict|What happened'));
  grow(c, A.y1, (s) => {
    let y = A.y;
    const q = T(c, k.head2 ?? '', A.x + 2 * u, y + 1.2 * u, A.w - 4 * u, 2.0 * s * u, ink.onBand, { name: 'Lab question', face: f.hf, lines: 2 });
    const qb = c.rect(A.x, y, A.w, q.h + 2.4 * u, ink.band, 'Question band', { radius: 1.4 * u });
    c.front(q);
    y = bot(qb) + 2 * s * u;
    y = secHead(c, A, 'Hypothesis', y, 1, 1.9 * s);
    const ht = T(c, lab(k, 'hyp', 'I think that…'), A.x, y + 0.6 * u, A.w, 1.45 * s * u, ink.muted, { name: 'Hypothesis prompt', face: f.bf, italic: true, lines: 1 });
    y = ansLines(c, A.x, bot(ht), A.w, 2, 3 * s * u, lineCol(A)) + 2 * s * u;
    // materials + steps side by side
    const lw = A.w * 0.38, rx = A.x + lw + 2 * u, rw = A.w - lw - 2 * u;
    const y0 = y;
    let yl = secHead(c, A, 'Materials', y, 2, 1.9 * s) + 0.8 * u;
    for (const m of mats) {
      const bs = 1.6 * s * u;
      outline(c, A.x, yl + 0.2 * u, bs, bs, ink.acc, Math.max(2, 0.14 * u), 'Checkbox', 0.3 * u);
      const t = T(c, m, A.x + bs + 1 * u, yl, lw - bs - 1 * u, 1.5 * s * u, ink.ink, { name: 'Material', face: f.bf, lines: 2 });
      yl = Math.max(bot(t), yl + bs) + 0.8 * s * u;
    }
    const sA: Area = { ...A, x: rx, w: rw };
    let yr = secHead(c, sA, 'What to do', y0, 3, 1.9 * s) + 0.8 * u;
    steps.forEach((st0, i) => {
      const t = T(c, `${i + 1}.  ${st0}`, rx, yr, rw, 1.5 * s * u, ink.ink, { name: `Step ${i + 1}`, face: f.bf, lines: 3 });
      yr = bot(t) + 0.8 * s * u;
    });
    y = Math.max(yl, yr) + 1.6 * s * u;
    y = secHead(c, A, 'Observations', y, 4, 1.9 * s) + 1 * u;
    const rh = 3.8 * s * u, fr = [0.2, 0.4, 0.4];
    let x = A.x;
    cols.forEach((cl, i) => {
      c.rect(x, y, fr[i]! * A.w, rh, ink.band, 'Table header', { stroke: { c: '#ffffff', w: Math.max(2, 0.1 * u) } });
      const t = T(c, cl, x + 0.8 * u, y, fr[i]! * A.w - 1.6 * u, 1.35 * u, ink.onBand, { name: 'Column', face: f.lf, lines: 1 });
      vmid(t, y + rh / 2);
      x += fr[i]! * A.w;
    });
    y += rh;
    for (let i = 0; i < 3; i++) {
      c.rect(A.x, y, A.w, rh * 1.2, i % 2 ? ink.soft : '#ffffff', 'Table row', { stroke: { c: mix(ink.ink, '#ffffff', 0.85), w: Math.max(2, 0.08 * u) } });
      const t = T(c, String(i + 1), A.x, y, fr[0]! * A.w, 1.6 * u, ink.muted, { name: 'Trial number', face: bold(f.bf), align: 'center', lines: 1 });
      vmid(t, y + rh * 0.6);
      y += rh * 1.2;
    }
    y += 2 * s * u;
    y = secHead(c, A, 'Conclusion', y, 5, 1.9 * s);
    y = ansLines(c, A.x, y, A.w, 2, 3 * s * u, lineCol(A));
    return y;
  }, 1.8, 0.7);
}

/** Times tables: full 12×12 grid with some answers given (labels.mode = grid) or one table to focus on (mode = focus, labels.n). */
export function i5WsTimes(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:x', score: lab(k, 'score', 'Score:   ____ / 24') });
  const u = c.u, { ink, f } = A;
  const mode = lab(k, 'mode', 'grid');
  const nf = bold(f.nf);
  if (mode === 'focus') {
    const n = Number(lab(k, 'n', '7'));
    let y = secHead(c, A, `Complete the ${n} times table`, A.y, 1) + 1.4 * u;
    const rowsN = 12, half = 6, cw = (A.w - 2 * u) / 2;
    const avail = A.y1 - y - 22 * u;
    const rh = avail / half;
    for (let i = 0; i < rowsN; i++) {
      const x = A.x + (i >= half ? cw + 2 * u : 0), yy = y + (i % half) * rh;
      c.rect(x, yy + rh * 0.08, cw, rh * 0.84, i % 2 ? ink.soft : mix(ink.band2, '#ffffff', 0.85), 'Fact row', { radius: rh * 0.2 });
      const t = T(c, `${n}  ×  ${i + 1}  =`, x + 2 * u, yy, cw * 0.6, Math.min(2.6 * u, rh * 0.4), ink.ink, { name: 'Fact', face: nf, lines: 1 });
      vmid(t, yy + rh / 2);
      outline(c, x + cw * 0.66, yy + rh * 0.22, cw * 0.28, rh * 0.56, ink.acc, Math.max(3, 0.16 * u), 'Answer box', 0.8 * u);
    }
    y += half * rh + 2 * u;
    y = secHead(c, A, `Skip count by ${n}s`, y, 2) + 1.4 * u;
    const cnt = 10, d = Math.min((A.w - 9 * 1.2 * u) / cnt, 8 * u);
    for (let i = 0; i < cnt; i++) {
      const cx = A.x + d / 2 + i * (d + (A.w - cnt * d) / (cnt - 1));
      c.circle(cx, y + d / 2, d / 2, i < 2 ? ink.band : '#ffffff', 'Count bubble', { stroke: { c: ink.band, w: Math.max(3, 0.18 * u) } });
      if (i < 2) { const t = T(c, String(n * (i + 1)), cx - d / 2, y, d, d * 0.38, ink.onBand, { name: 'Count', face: nf, align: 'center', lines: 1 }); vmid(t, y + d / 2); }
    }
    return;
  }
  const N = 12;
  const y0 = A.y;
  const s = Math.min(A.w / (N + 1), (A.y1 - y0 - 12 * u) / (N + 1));
  const gx = A.x + (A.w - s * (N + 1)) / 2;
  for (let r = 0; r <= N; r++)
    for (let q = 0; q <= N; q++) {
      const x = gx + q * s, yy = y0 + r * s;
      const head = r === 0 || q === 0;
      const fill = r === 0 && q === 0 ? ink.ink : head ? ink.band : (r + q) % 2 ? '#ffffff' : ink.soft;
      c.rect(x, yy, s, s, fill, 'Grid cell', { stroke: { c: mix(ink.ink, '#ffffff', 0.8), w: Math.max(2, 0.06 * u) } });
      const give = !head && (r === q || c.r() < 0.35);
      const txt = r === 0 && q === 0 ? '×' : head ? String(r || q) : give ? String(r * q) : '';
      if (txt) { const t = T(c, txt, x, yy, s, Math.min(s * 0.42, 2 * u), r === 0 && q === 0 ? '#ffffff' : head ? ink.onBand : ink.ink, { name: head ? 'Header number' : 'Product', face: head ? nf : f.bf, align: 'center', lines: 1 }); vmid(t, yy + s / 2); }
    }
  let y = y0 + (N + 1) * s + 2 * u;
  y = secHead(c, A, lab(k, 'extra', 'What patterns do you notice in the table?'), y, undefined, 1.9) + 0.4 * u;
  ansLines(c, A.x, y, A.w, Math.max(1, Math.floor((A.y1 - y) / (3 * u))), 3 * u, lineCol(A));
}

/** Word problems: picture icon, problem text, work space box, answer line. */
export function i5WsWord(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:lightbulb' });
  const u = c.u, { ink, f } = A;
  const ps = (k.items ?? []).map((s) => sp(s));
  const gap = 1.8 * u;
  const h = (A.y1 - A.y - gap * (ps.length - 1)) / Math.max(1, ps.length);
  ps.forEach(([txt, icon, unit], i) => {
    const y = A.y + i * (h + gap);
    c.rect(A.x, y, A.w, h, '#ffffff', 'Problem card', { radius: 1.8 * u, stroke: { c: mix(ink.ink, '#ffffff', 0.8), w: Math.max(3, 0.12 * u) } });
    c.rect(A.x, y, 9 * u, h, ink.soft2, 'Picture strip', { radius: 1.8 * u });
    badgeNum(c, i + 1, A.x + 4.5 * u, y + 3.4 * u, 3.4 * u, ink.band, f.hf, 'Problem number');
    if (icon) c.icon(icon, A.x + 1.5 * u, y + h / 2 - 1.5 * u, 6 * u, '#000000', 'Problem picture');
    const tx = A.x + 11 * u, tw = A.w * 0.5;
    const t = T(c, txt, tx, y + 1.6 * u, tw, 1.6 * u, ink.ink, { name: `Problem ${i + 1}`, face: f.bf, lineH: 1.5, maxH: h - 7 * u });
    void t;
    const ax = tx + tw + 2 * u, aw = A.x + A.w - ax - 1.6 * u;
    outline(c, ax, y + 1.6 * u, aw, h - 3.2 * u, mix(ink.acc, '#ffffff', 0.3), Math.max(2, 0.12 * u), 'Work space', 1 * u, [0.8 * u, 0.8 * u]);
    const wl = T(c, 'Show your work', ax + 1 * u, y + 2.2 * u, aw - 2 * u, 1.25 * u, ink.muted, { name: 'Work label', face: f.lf, lines: 1 });
    void wl;
    const al = T(c, `Answer:`, tx, y + h - 4.2 * u, tw * 0.35, 1.6 * u, ink.ink, { name: 'Answer label', face: bold(f.bf), lines: 1 });
    c.hug(al);
    hr(c, al.x + al.w + 1 * u, y + h - 2.4 * u, tw * 0.45, ink.ink, Math.max(3, 0.12 * u), 'Answer line');
    if (unit) T(c, unit, al.x + al.w + 2 * u + tw * 0.45, y + h - 4.2 * u, tw * 0.3, 1.5 * u, ink.muted, { name: 'Unit', face: f.bf, lines: 1 });
  });
}

void star; void circ;
