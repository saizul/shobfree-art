/**
 * W5-O science + retro posts / stories (1:1, 4:5, 9:16). Science: moon phases (astronomy, not astrology), data plot,
 * ball-and-stick molecule, light spectrum, hex science fair. Retro: cassette, 80s sunset grid, 50s diner, CRT TV,
 * 70s rainbow arcs. All drawings original.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, poly, circ, arcBand, burst, star, curvePts,
  geo, by, fin, rd, rdAll, push, tx, pill, of, OF, heads, sign, group, line, frame, cta, speckle, checker, curve, type Pt,
} from './w5o-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ================= science ================= */

/** Lit part of a moon of radius r at phase f (0 new, 0.5 full) inside a 2r box. */
function moonLit(r: number, f: number): string {
  const k = Math.cos(f * 2 * Math.PI); // 1 new, -1 full
  const rx = Math.abs(k) * r;
  const waxing = f < 0.5;
  if (Math.abs(f - 0.5) < 0.01) return circ(r, r, r);
  // outer limb (right side when waxing, left when waning)
  const limb = waxing ? `M${n1(r)} 0A${n1(r)} ${n1(r)} 0 0 1 ${n1(r)} ${n1(2 * r)}` : `M${n1(r)} 0A${n1(r)} ${n1(r)} 0 0 0 ${n1(r)} ${n1(2 * r)}`;
  // terminator back to the top: bulges toward the limb (crescent) when k > 0, away (gibbous) when k < 0
  const sweep = waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
  return `${limb}A${n1(Math.max(0.5, rx))} ${n1(r)} 0 0 ${sweep} ${n1(r)} 0Z`;
}

/** Moon phases: rows of phase discs with dates on a starry sky. */
export function o5Moon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const sky = pal.dark ? pal.bg : '#101828';
  c.bg(rad(0.5, 0.3, 0.9, mix(sky, pal.accent, 0.18), sky));
  an(c.path(0, 0, W, H, speckle(c, W, H, 70, 0.12 * u, 0.36 * u), withAlpha('#ffffff', 0.7), 'Stars'), E('fade', 0, 800), loop('breathe', 4000));
  const ink = '#f8fafc';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: rd(sky, pal.accent, 4.6), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 100, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 20, 24, 30) * u, align: 'center', face: of(c, k.labels?.hf, 'sora'), size: by(g, 6.6, 7.2, 8.2), color: ink, sub: k.sub, subColor: '#cbd5e1', delay: 200, maxLines: 2 });
  const names = (k.items ?? []);
  const phases = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875];
  const cols = g.story ? 2 : 4, rowsN = 8 / cols;
  const y0 = hb.bottom + by(g, 5, 7, 6) * u, y1 = g.bot - (k.note ? 9 * u : 3 * u);
  const cw = g.w / cols, ch = (y1 - y0) / rowsN;
  const D = Math.min(cw * 0.7, ch - 12 * u);
  const moonCol = '#f4efe1';
  phases.forEach((f, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const cx = g.M + col * cw + cw / 2, y = y0 + row * ch + (ch - D - 11 * u) / 2;
    const p: Obj[] = [c.ellipse(cx - D / 2, y, D, D, withAlpha('#ffffff', 0.08), `Moon shadow ${i + 1}`, { stroke: { c: withAlpha('#ffffff', 0.18), w: 0.2 * u } })];
    if (f > 0.01) p.push(c.path(cx - D / 2, y, D, D, moonLit(D / 2, f), moonCol, `Moon lit ${i + 1}`, { shadow: { c: withAlpha('#fff7d6', 0.35), x: 0, y: 0, blur: 2 * u } }));
    const [nm, dt] = (names[i] ?? '').split('|');
    const nt = nm ? T(c, nm, { x: cx - cw / 2 + 1 * u, y: y + D + 1.6 * u, w: cw - 2 * u, size: 2.4 * u, role: 'label', name: `Phase ${i + 1}`, color: ink, align: 'center', maxLines: 2 }) : null;
    if (nt) p.push(nt);
    if (dt) p.push(T(c, dt, { x: cx - cw / 2 + 1 * u, y: (nt ? nt.y + nt.h : y + D + 1.6 * u) + 0.4 * u, w: cw - 2 * u, size: 2.4 * u, name: `Phase date ${i + 1}`, color: '#cbd5e1', align: 'center', maxLines: 1 }));
    an(group(c, p, `Phase ${i + 1} group`), E('pop', 600 + i * 150, 500));
  });
  an(tx(c, k.note, { x: g.M, y: g.bot - 4 * u, w: g.w, size: 2.4 * u, name: 'Note', color: '#cbd5e1', align: 'center', maxLines: 1 }), E('fade', 2000, 400));
  fin(c, k, 7500);
}

/** Data plot: axes with ticks, scatter points and a fitted curve, a fact headline and axis labels. */
export function o5Plot(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const kk = pill(c, k.kicker ?? 'Did you know?', g.M, g.top, pal.accent, { size: 2.4 * u, color: pal.onAccent });
  an(kk, E('pop', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 7 * u, y1: g.top + by(g, 26, 30, 38) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 6, 6.6, 7.6), sub: k.sub, delay: 150, maxLines: 3 });
  const px = g.M + 6 * u, py = hb.bottom + 5 * u, pw = g.w - 7 * u, ph = g.bot - py - (k.note ? 12 * u : 8 * u);
  an(c.rect(px, py, pw, ph, pal.surface, 'Plot area', { radius: 1.4 * u }), E('fade', 500, 500));
  let grid = '';
  for (let i = 1; i < 5; i++) grid += rr(px, py + (ph * i) / 5, pw, 0.15 * u, 0) + rr(px + (pw * i) / 5, py, 0.15 * u, ph, 0);
  an(c.path(0, 0, W, H, grid, withAlpha(pal.ink, 0.1), 'Grid lines'), E('fade', 600, 500));
  an(c.path(0, 0, W, H, rr(px, py, 0.4 * u, ph, 0) + rr(px, py + ph - 0.4 * u, pw, 0.4 * u, 0), pal.ink, 'Axes'), E('wipe', 700, 500));
  const kind = k.labels?.curve ?? 'exp';
  const fn = (t: number) => (kind === 'lin' ? 0.1 + 0.75 * t : kind === 'log' ? Math.log(1 + 9 * t) / Math.log(10) * 0.85 + 0.05 : kind === 'bell' ? 0.1 + 0.8 * Math.exp(-((t - 0.5) ** 2) / 0.04) : 0.06 + 0.86 * (Math.exp(2.6 * t) - 1) / (Math.exp(2.6) - 1));
  const pts: Pt[] = [];
  for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([px + t * pw, py + ph - fn(t) * ph]); }
  an(line(c, 0, 0, W, H, curve(pts), pal.accent, 0.7 * u, 'Fitted curve'), E('wipe', 1100, 900));
  let dd = '';
  for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12, j = (c.r() - 0.5) * 0.12; dd += circ(px + t * pw, py + ph - Math.max(0.03, Math.min(0.97, fn(t) + j)) * ph, 0.9 * u); }
  an(c.path(0, 0, W, H, dd, withAlpha(pal.accent2 === pal.bg ? pal.ink : mix(pal.accent2, pal.ink, 0.3), 0.85), 'Data points'), E('pop', 900, 500));
  const xl = tx(c, k.labels?.x ?? 'Time', { x: px, y: py + ph + 1.2 * u, w: pw, size: 2.3 * u, name: 'X axis label', color: pal.muted, align: 'right', role: 'label', maxLines: 1 });
  const yl = T(c, k.labels?.y ?? 'Value', { x: 0, y: 0, w: ph, size: 2.3 * u, role: 'label', name: 'Y axis label', color: pal.muted, align: 'center', maxLines: 1 });
  yl.x = Math.round(px - 3.6 * u - ph / 2); yl.y = Math.round(py + ph / 2 - yl.h / 2); yl.rot = -90;
  an([xl, yl].filter(Boolean) as Obj[], E('fade', 1500, 400));
  an(tx(c, k.note, { x: g.M, y: g.bot - 4 * u, w: g.w, size: 2.3 * u, name: 'Source', color: pal.muted, maxLines: 1 }), E('fade', 2000, 400));
  fin(c, k, 7000);
}

/** Ball-and-stick molecule (water, carbon dioxide, methane or a six-ring) with labelled atoms and a fact. */
export function o5Molecule(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(160, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 20, 24, 30) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 7, 7.6, 8.6), delay: 150, maxLines: 2 });
  const zy0 = hb.bottom + 3 * u, zy1 = g.bot - by(g, 22, 26, 40) * u;
  const S = Math.min(g.w, zy1 - zy0), cx = g.cx, cy = (zy0 + zy1) / 2;
  type A = { x: number; y: number; e: string; r: number };
  const mol = k.labels?.mol ?? 'water';
  const atoms: A[] = [];
  const bonds: [number, number, number][] = [];
  const R = S * 0.13;
  if (mol === 'co2') { atoms.push({ x: 0, y: 0, e: 'C', r: R }, { x: -0.33, y: 0, e: 'O', r: R * 1.05 }, { x: 0.33, y: 0, e: 'O', r: R * 1.05 }); bonds.push([0, 1, 2], [0, 2, 2]); }
  else if (mol === 'methane') { atoms.push({ x: 0, y: 0, e: 'C', r: R }, { x: 0, y: -0.32, e: 'H', r: R * 0.6 }, { x: 0.3, y: 0.14, e: 'H', r: R * 0.6 }, { x: -0.3, y: 0.14, e: 'H', r: R * 0.6 }, { x: 0, y: 0.3, e: 'H', r: R * 0.6 }); bonds.push([0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]); }
  else if (mol === 'ring') { for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; atoms.push({ x: Math.cos(a) * 0.26, y: Math.sin(a) * 0.26, e: 'C', r: R * 0.75 }); } for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, i % 2 ? 1 : 2]); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; atoms.push({ x: Math.cos(a) * 0.43, y: Math.sin(a) * 0.43, e: 'H', r: R * 0.45 }); bonds.push([i, i + 6, 1]); } }
  else { atoms.push({ x: 0, y: -0.06, e: 'O', r: R * 1.1 }, { x: -0.26, y: 0.14, e: 'H', r: R * 0.65 }, { x: 0.26, y: 0.14, e: 'H', r: R * 0.65 }); bonds.push([0, 1, 1], [0, 2, 1]); }
  const colOf: Record<string, string> = { O: '#e5484d', H: '#f1f5f9', C: '#3f3f46', N: '#3b82f6' };
  const P = (a: A): Pt => [cx + a.x * S, cy + a.y * S];
  let bd = '';
  for (const [i, j, n] of bonds) {
    const [x1, y1] = P(atoms[i]!), [x2, y2] = P(atoms[j]!);
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L, t = 0.9 * u;
    const offs = n === 2 ? [-1.1, 1.1] : [0];
    for (const o of offs) { const ox = nx * o * t * 1.3, oy = ny * o * t * 1.3; bd += poly([[x1 + ox + nx * t / 2, y1 + oy + ny * t / 2], [x2 + ox + nx * t / 2, y2 + oy + ny * t / 2], [x2 + ox - nx * t / 2, y2 + oy - ny * t / 2], [x1 + ox - nx * t / 2, y1 + oy - ny * t / 2]]); }
  }
  an(c.path(0, 0, W, H, bd, mix(pal.ink, pal.bg, 0.35), 'Bonds'), E('fade', 600, 600));
  atoms.forEach((a, i) => {
    const [x, y] = P(a);
    const col = colOf[a.e] ?? pal.accent;
    const p: Obj[] = [c.ellipse(x - a.r, y - a.r, 2 * a.r, 2 * a.r, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.8, stops: [{ o: 0, c: mix(col, '#ffffff', 0.3) }, { o: 1, c: col }] }, `Atom ${i + 1}`, { stroke: { c: withAlpha('#000000', 0.15), w: 0.2 * u } })];
    if (a.r > R * 0.55) {
      const t = T(c, a.e, { x: x - a.r, y: 0, w: 2 * a.r, size: a.r * 0.8, name: `Atom label ${i + 1}`, color: rdAll([col, mix(col, '#ffffff', 0.3)], '#ffffff', 3), align: 'center', face: OF.sora(), maxLines: 1 });
      t.y = Math.round(y - t.h / 2);
      p.push(t);
    }
    an(group(c, p, `Atom ${i + 1} group`), E('pop', 800 + i * 120, 400));
  });
  an(c.path(cx - S * 0.5, cy - S * 0.5, S, S, arcBand(S, 0.3 * u, 0, 359.9), withAlpha(pal.accent, 0.2), 'Orbit ring'), E('fade', 500, 600), loop('spin', 16000));
  const fy = zy1 + 3 * u;
  const formula = tx(c, k.labels?.formula, { x: g.M, y: fy, w: g.w, size: by(g, 4.4, 4.8, 5.6) * u, name: 'Formula', color: push(pal.accent, pal.bg, 3), face: OF.sora(), maxLines: 1 });
  an(formula, E('rise', 1800, 400));
  an(tx(c, k.sub, { x: g.M, y: (formula ? formula.y + formula.h : fy) + 1.6 * u, w: g.w, size: by(g, 2.9, 3.1, 3.5) * u, name: 'Fact', color: pal.ink, maxLines: 4, maxH: g.bot - 5 * u - ((formula ? formula.y + formula.h : fy) + 1.6 * u) }), E('fade', 2000, 400));
  sign(c, g, k.handle, { delay: 2300 });
  fin(c, k, 7000);
}

/** Light spectrum: wave that tightens left to right over a band from radio to gamma, visible slice highlighted. */
export function o5Spectrum(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const bg = pal.dark ? pal.bg : '#0f172a';
  c.bg(bg);
  const ink = '#f8fafc', mute = '#cbd5e1';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: rd(bg, pal.accent, 4.6), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 34) * u, face: of(c, k.labels?.hf, 'sora'), size: by(g, 7, 7.6, 8.6), color: ink, sub: k.sub, subColor: mute, delay: 150, maxLines: 3 });
  const bandY = hb.bottom + by(g, 16, 20, 30) * u, bandH = by(g, 7, 8, 9) * u;
  // wave above the band
  const wy = bandY - by(g, 10, 12, 16) * u, amp = by(g, 4, 5, 6) * u;
  const pts: Pt[] = [];
  for (let i = 0; i <= 260; i++) { const t = i / 260; const ph = (Math.pow(t, 2.2) * 26 + t * 4) * Math.PI; pts.push([g.M + t * g.w, wy + Math.sin(ph) * amp]); }
  an(line(c, 0, 0, W, H, pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join(''), mix(pal.accent, '#ffffff', 0.25), 0.45 * u, 'Wave'), E('wipe', 600, 1100));
  const stops = ['#7f1d1d', '#b45309', '#a16207', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6', '#6d28d9', '#4c1d95', '#1e1b4b'];
  an(c.rect(g.M, bandY, g.w, bandH, { t: 'linear', angle: 90, stops: stops.map((s, i) => ({ o: i / (stops.length - 1), c: s })) }, 'Spectrum band', { radius: bandH / 2 }), E('wipe', 800, 900));
  const vis0 = 0.3, vis1 = 0.62;
  an(c.rect(g.M + g.w * vis0, bandY - 1.4 * u, g.w * (vis1 - vis0), bandH + 2.8 * u, { t: 'none' }, 'Visible bracket', { radius: 1.2 * u, stroke: { c: '#ffffff', w: 0.4 * u } }), E('pop', 1500, 500), loop('pulse', 1800));
  const lab = (k.items ?? ['Radio', 'Micro', 'Infrared', 'Visible', 'UV', 'X-ray', 'Gamma']).slice(0, 7);
  const xs = [0.04, 0.17, 0.26, 0.46, 0.68, 0.82, 0.95];
  const vertical = g.story;
  lab.forEach((l, i) => {
    const x = g.M + xs[i]! * g.w;
    const t = T(c, l, { x: x - 7 * u, y: bandY + bandH + 2 * u + (i % 2) * (vertical ? 5 : 4.4) * u, w: 14 * u, size: 2.3 * u, role: 'label', name: `Band label ${i + 1}`, color: i === 3 ? ink : mute, align: 'center', maxLines: 1 });
    if (t.x < g.M) t.x = g.M; if (t.x + t.w > W - g.M) t.x = W - g.M - t.w;
    an(t, E('fade', 1300 + i * 120, 400));
  });
  const ly = bandY + bandH + 13 * u;
  const arrowL = tx(c, k.labels?.left ?? 'Longer waves', { x: g.M, y: ly, w: g.w / 2, size: 2.4 * u, name: 'Left note', color: mute, maxLines: 1 });
  const arrowR = tx(c, k.labels?.right ?? 'Shorter waves', { x: g.cx, y: ly, w: g.w / 2, size: 2.4 * u, name: 'Right note', color: mute, align: 'right', maxLines: 1 });
  an([arrowL, arrowR].filter(Boolean) as Obj[], E('fade', 2000, 400));
  an(tx(c, k.body, { x: g.M, y: ly + 6 * u, w: g.w, size: by(g, 2.9, 3.2, 3.6) * u, name: 'Fact', color: ink, maxLines: 5, maxH: g.bot - 5 * u - (ly + 6 * u) }), E('fade', 2200, 400));
  sign(c, g, k.handle, { delay: 2400, color: mute });
  fin(c, k, 7500);
}

/** Science fair: honeycomb of icon hexagons and the event details. */
export function o5HexFair(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const kk = pill(c, k.kicker, g.M, g.top, pal.accent, { size: 2.4 * u, color: pal.onAccent });
  an(kk, E('pop', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 7 * u, y1: g.top + by(g, 24, 28, 34) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 7.6, 8.2, 9.4), sub: k.sub, delay: 150, maxLines: 3 });
  const icons = k.icons ?? ['lucide:flask-conical', 'lucide:atom', 'lucide:dna', 'lucide:microscope', 'lucide:rocket', 'lucide:magnet', 'lucide:telescope', 'lucide:lightbulb'];
  const hexD = (s: number) => { const pts: Pt[] = []; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; pts.push([s / 2 + Math.cos(a) * s / 2, s / 2 + Math.sin(a) * s / 2]); } return poly(pts); };
  const cols = g.story ? 3 : 4, n = Math.min(icons.length, g.story ? 9 : 7);
  const s = Math.min((g.w / cols) * 0.98, by(g, 17, 22, 26) * u), dx = s * 0.88, dy = s * 0.76;
  const totalW = dx * (cols - 1) + s + dx / 2;
  const x0 = g.cx - totalW / 2, y0 = hb.bottom + 4 * u;
  let bottom = y0;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols), col = i % cols;
    const x = x0 + col * dx + (row % 2) * dx / 2, y = y0 + row * dy;
    const fill = i % 3 === 0 ? pal.accent : i % 3 === 1 ? mix(pal.accent2, pal.surface, 0.3) : pal.surface;
    const p: Obj[] = [c.path(x, y, s, s, hexD(s), fill, `Hex ${i + 1}`, { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.3 * u } })];
    p.push(c.icon(icons[i]!, x + s * 0.3, y + s * 0.3, s * 0.4, rd(fill, i % 3 === 0 ? pal.onAccent : pal.accent, 3), `Hex icon ${i + 1}`));
    an(group(c, p, `Hex group ${i + 1}`), E('pop', 600 + i * 120, 400), i === 0 ? loop('hop', 2000) : undefined);
    bottom = Math.max(bottom, y + s);
  }
  let y = bottom + 4 * u;
  const det = [{ icon: 'lucide:calendar', text: k.date }, { icon: 'lucide:clock', text: k.time }, { icon: 'lucide:map-pin', text: k.place }].filter((d) => d.text);
  det.forEach((d, i) => {
    const ic = c.icon(d.icon, g.M, y + 0.2 * u, 3.4 * u, push(pal.accent, pal.bg, 3), `Detail icon ${i + 1}`);
    const t = T(c, d.text!, { x: g.M + 5.4 * u, y, w: g.w - 5.4 * u, size: by(g, 3, 3.2, 3.6) * u, name: `Detail ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 600 }, maxLines: 1 });
    an([ic, t], E('fade', 1700 + i * 150, 400));
    y = t.y + t.h + 1.4 * u;
  });
  if (k.cta) cta(c, k.cta, g.M, Math.min(y + 1.6 * u, g.bot - 7 * u), { delay: 2300 });
  sign(c, g, k.handle, { delay: 2400, align: 'right' });
  void star; void curvePts; void burst; void frame; void checker;
  fin(c, k, 7000);
}

/* ================= retro ================= */

/** Cassette tape: shell, handwritten label, reels with spokes that turn, tape window; playlist rows below. */
export function o5Cassette(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(160, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const cw = by(g, 78, 82, 86) * u, ch = cw * 0.63, cx0 = g.cx - cw / 2, cy0 = g.top + 6 * u;
  const shell = pal.dark ? mix(pal.surface, '#ffffff', 0.08) : mix(pal.ink, pal.bg, 0.12);
  const p: Obj[] = [];
  p.push(c.rect(cx0, cy0, cw, ch, shell, 'Cassette shell', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 3 * u } }));
  for (const [sx, sy] of [[0.04, 0.06], [0.96, 0.06], [0.04, 0.9], [0.96, 0.9]] as const) p.push(c.ellipse(cx0 + cw * sx - 0.9 * u, cy0 + ch * sy - 0.9 * u, 1.8 * u, 1.8 * u, withAlpha('#000000', 0.35), 'Screw'));
  const lx = cx0 + cw * 0.07, ly = cy0 + ch * 0.1, lw = cw * 0.86, lh = ch * 0.56;
  p.push(c.rect(lx, ly, lw, lh, '#fbf7ec', 'Label', { radius: 1.2 * u }));
  p.push(c.rect(lx, ly + lh * 0.24, lw, lh * 0.08, pal.accent, 'Label stripe'));
  p.push(c.rect(lx, ly + lh * 0.36, lw, lh * 0.05, pal.accent2, 'Label stripe 2'));
  const title = T(c, k.head, { x: lx + 2 * u, y: ly + 1.2 * u, w: lw - 4 * u, size: lh * 0.17, name: 'Headline', color: '#1f2937', face: of(c, k.labels?.hf, 'marker'), maxLines: 1 });
  p.push(title);
  const win = c.rect(lx + lw * 0.22, ly + lh * 0.5, lw * 0.56, lh * 0.4, '#1f1b16', 'Tape window', { radius: lh * 0.2 });
  p.push(win);
  p.push(T(c, k.labels?.side ?? 'A', { x: lx + 2 * u, y: ly + lh * 0.56, w: 8 * u, size: lh * 0.2, name: 'Side', color: '#1f2937', face: OF.ops(), maxLines: 1 }));
  p.push(c.path(cx0 + cw * 0.2, cy0 + ch * 0.76, cw * 0.6, ch * 0.24, poly([[0, ch * 0.24], [cw * 0.08, 0], [cw * 0.52, 0], [cw * 0.6, ch * 0.24]]), mix(shell, '#000000', 0.18), 'Bottom ridge'));
  an(group(c, p, 'Cassette'), E('rise', 300, 700));
  // reels
  const rD = lh * 0.34;
  for (const [i, fx] of [[0, 0.33], [1, 0.67]] as const) {
    const rx = lx + lw * fx - rD / 2, ry = ly + lh * 0.53;
    let spokes = circ(rD / 2, rD / 2, rD / 2);
    for (let j = 0; j < 6; j++) { const a = (j / 6) * Math.PI * 2; spokes += poly([[rD / 2 + Math.cos(a) * rD * 0.18 - Math.sin(a) * rD * 0.05, rD / 2 + Math.sin(a) * rD * 0.18 + Math.cos(a) * rD * 0.05], [rD / 2 + Math.cos(a) * rD * 0.34 - Math.sin(a) * rD * 0.05, rD / 2 + Math.sin(a) * rD * 0.34 + Math.cos(a) * rD * 0.05], [rD / 2 + Math.cos(a) * rD * 0.34 + Math.sin(a) * rD * 0.05, rD / 2 + Math.sin(a) * rD * 0.34 - Math.cos(a) * rD * 0.05], [rD / 2 + Math.cos(a) * rD * 0.18 + Math.sin(a) * rD * 0.05, rD / 2 + Math.sin(a) * rD * 0.18 - Math.cos(a) * rD * 0.05]].reverse() as Pt[]); }
    an(c.path(rx, ry, rD, rD, spokes, '#f5f5f4', `Reel ${i + 1}`), E('pop', 900 + i * 150, 400), loop('spin', 3000));
  }
  // tracklist
  const list = (k.items ?? []).slice(0, g.story ? 7 : g.tall ? 5 : 3);
  let y = cy0 + ch + by(g, 5, 6, 8) * u;
  list.forEach((s, i) => {
    const [t, d] = s.split('|');
    const nt = T(c, `${String(i + 1).padStart(2, '0')}  ${t}`, { x: g.M, y, w: g.w - 14 * u, size: by(g, 3, 3.3, 3.6) * u, name: `Track ${i + 1}`, color: pal.ink, face: OF.courier(), maxLines: 1 });
    const dt = T(c, d ?? '', { x: W - g.M - 13 * u, y, w: 13 * u, size: by(g, 3, 3.3, 3.6) * u, name: `Track time ${i + 1}`, color: pal.muted, align: 'right', face: OF.courier(), maxLines: 1 });
    an([nt, dt], E('fade', 1300 + i * 150, 400));
    y = nt.y + nt.h + 1.4 * u;
  });
  const det = tx(c, [k.date, k.place].filter(Boolean).join('  ·  ') || undefined, { x: g.M, y: Math.min(y + 2 * u, g.bot - 8 * u), w: g.w, size: 2.8 * u, name: 'Details', color: push(pal.accent, pal.bg), role: 'label', maxLines: 2 });
  an(det, E('fade', 2100, 400));
  sign(c, g, k.handle, { delay: 2300, align: 'center' });
  fin(c, k, 7000);
}

/** 80s sunset: striped sun, perspective grid floor, neon headline with glow, details on a dark strip. */
export function o5Sunset(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const top = '#1a0b2e', mid = '#3b0f4f';
  c.bg(lin(180, top, mid, '#6b1d5c'));
  const hz = H * by(g, 0.6, 0.6, 0.62);
  const D = by(g, 50, 60, 74) * u;
  let sun = circ(D / 2, D / 2, D / 2);
  const bands = 6;
  for (let i = 0; i < bands; i++) { const y = D * (0.55 + i * 0.075), h = D * (0.012 + i * 0.008); sun += rr(-1, y, D + 2, h, 0).replace(/^M/, 'M'); }
  // half sun sitting on the horizon (the floor hides the lower half); stripes in the sky colour cut its lower part
  an(c.ellipse(g.cx - D / 2, hz - D / 2, D, D, lin(180, '#ffd23f', '#ff7a59', '#ff2e88'), 'Sun'), E('rise', 0, 900));
  let stripes = '';
  for (let i = 0; i < bands; i++) { const y = hz - D * 0.36 + i * D * 0.062, h = D * (0.01 + i * 0.008); stripes += rr(g.cx - D / 2 - 1, y, D + 2, h, 0); }
  an(c.path(0, 0, W, H, stripes, mix(mid, '#6b1d5c', 0.5), 'Sun stripes'), E('rise', 0, 900));
  void sun;
  an(c.rect(0, hz, W, H - hz, lin(180, '#2a0a3d', '#120624'), 'Floor'), E('fade', 200, 600));
  let gl = '';
  const vx = g.cx;
  for (let i = -10; i <= 10; i++) { const xb = vx + i * W * 0.14; gl += poly([[vx + i * 0.6 * u - 0.15 * u, hz], [vx + i * 0.6 * u + 0.15 * u, hz], [xb + 0.4 * u, H], [xb - 0.4 * u, H]]); }
  for (let j = 1; j < 9; j++) { const t = Math.pow(j / 9, 1.8), y = hz + t * (H - hz); gl += rr(0, y, W, 0.2 * u + t * 0.4 * u, 0); }
  an(c.path(0, 0, W, H, gl, withAlpha('#ff4fd8', 0.75), 'Grid'), E('rise', 400, 800));
  an(c.rect(0, hz - 0.3 * u, W, 0.6 * u, '#ff9bf0', 'Horizon glow', { shadow: { c: '#ff4fd8', x: 0, y: 0, blur: 3 * u } }), E('wipe', 600, 700));
  const ink = '#ffffff';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: '#7df9ff', align: 'center', role: 'label', maxLines: 1, extra: { shadow: { c: '#00e5ff', x: 0, y: 0, blur: 1.2 * u } } });
  an(kk, E('fade', 300, 500));
  heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: hz - D / 2 - 3 * u, align: 'center', face: of(c, k.labels?.hf, 'monoton'), size: by(g, 8.6, 9.4, 10.4), color: ink, delay: 600, enter: 'neon', maxLines: 2, anchor: g.story ? 'middle' : 'top', extra: { shadow: { c: '#ff4fd8', x: 0, y: 0, blur: 1.6 * u } } });
  const sy = hz + (H - hz) * 0.38;
  const det = tx(c, [k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: sy, w: g.w, size: by(g, 3, 3.2, 3.6) * u, name: 'Details', color: ink, align: 'center', face: OF.audio(), maxLines: 2, extra: { bgBox: { c: '#120624', pad: 1 * u, radius: 0.6 * u } } });
  an(det, E('rise', 1600, 500));
  if (k.cta) cta(c, k.cta, g.cx, (det ? det.y + det.h : sy) + 4 * u, { anchor: 'center', delay: 2000, bg: '#c81d6c', color: '#ffffff' });
  const hd = tx(c, k.handle, { x: g.M, y: g.bot - 3 * u, w: g.w, size: 2.5 * u, name: 'Handle', color: '#e9d5ff', align: 'center', role: 'label', maxLines: 1, extra: { bgBox: { c: '#120624', pad: 0.6 * u, radius: 0.4 * u } } });
  an(hd, E('fade', 2300, 400));
  fin(c, k, 7000);
}

/** 50s diner: checkerboard floor band, atomic starbursts, script title on a sign, price board. */
export function o5Diner(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const cream = '#fff4dc', red = k.labels?.red ?? '#d7263d', teal = k.labels?.teal ?? '#2ab7ca';
  c.bg(lin(180, cream, mix(cream, teal, 0.15)));
  const fl = by(g, 16, 18, 22) * u;
  an(c.path(0, H - fl, W, fl, checker(W, fl, 12), '#1f1f1f', 'Checker floor'), E('rise', 0, 600));
  an(c.rect(0, H - fl - 1.6 * u, W, 1.6 * u, red, 'Floor trim'), E('wipe', 100, 600));
  for (const [i, x, y, s] of [[0, 0.1, 0.12, 9], [1, 0.86, 0.2, 7], [2, 0.82, 0.52, 6], [3, 0.12, 0.58, 5]] as const) {
    const S = s * u;
    an(c.path(W * x - S / 2, H * y - S / 2, S, S, burst(S, 8, 0.32), i % 2 ? teal : red, `Starburst ${i + 1}`), E('pop', 300 + i * 150, 400), loop('spin', 6000 + i * 1000));
  }
  const sw = by(g, 74, 78, 82) * u, sh = by(g, 28, 32, 40) * u, sx = g.cx - sw / 2, sy = g.top + 4 * u;
  const sp: Obj[] = [c.rect(sx, sy, sw, sh, red, 'Diner sign', { radius: sh * 0.5, stroke: { c: '#ffffff', w: 1 * u }, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1 * u, blur: 2.5 * u } })];
  const st = T(c, k.head, { x: sx + 6 * u, y: 0, w: sw - 12 * u, size: sh * 0.36, name: 'Headline', color: '#ffffff', align: 'center', face: of(c, k.labels?.hf, 'lobster'), maxLines: 2, maxH: sh * 0.7 });
  st.y = Math.round(sy + (sh - st.h) / 2);
  sp.push(st);
  an(group(c, sp, 'Sign group'), E('drop', 500, 700, 'bounce-out'), loop('pulse', 2400));
  const kk = tx(c, k.kicker, { x: g.M, y: sy + sh + 3 * u, w: g.w, size: 2.8 * u, name: 'Kicker', color: push(teal, cream, 4.5), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 1100, 400));
  // menu board
  const items = (k.items ?? []).slice(0, g.story ? 6 : g.tall ? 5 : 3);
  const by0 = (kk ? kk.y + kk.h : sy + sh) + 3 * u, bh = Math.min(H - fl - 5 * u - by0 - (k.note ? 6 * u : 0), items.length * by(g, 7, 8, 9) * u + 5 * u);
  const board = '#1d3b45';
  an(c.rect(g.M, by0, g.w, bh, board, 'Menu board', { radius: 1.6 * u, stroke: { c: teal, w: 0.6 * u } }), E('rise', 1300, 500));
  const rh = (bh - 4 * u) / Math.max(1, items.length);
  items.forEach((s, i) => {
    const [nm, pr] = s.split('|');
    const y = by0 + 2 * u + i * rh;
    const a = T(c, nm ?? '', { x: g.M + 3 * u, y, w: g.w - 20 * u, size: by(g, 3.1, 3.3, 3.6) * u, name: `Item ${i + 1}`, color: '#fdf6e3', face: OF.courier(), maxLines: 1 });
    a.y = Math.round(y + (rh - a.h) / 2);
    const b = T(c, pr ?? '', { x: W - g.M - 16 * u, y: a.y, w: 13 * u, size: by(g, 3.1, 3.3, 3.6) * u, name: `Item price ${i + 1}`, color: '#ffd166', align: 'right', face: OF.courier(), maxLines: 1 });
    an([a, b], E('fade', 1500 + i * 150, 400));
  });
  an(tx(c, k.note, { x: g.M, y: by0 + bh + 2 * u, w: g.w, size: 2.6 * u, name: 'Note', color: '#3b2f2f', align: 'center', maxLines: 1 }), E('fade', 2200, 400));
  void pal;
  fin(c, k, 7000);
}

/** CRT television: wooden cabinet, rounded screen with a photo, knobs, antennas and legs; caption below. */
export function o5Tv(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, stripesV(W, H, 14), withAlpha(pal.accent2, 0.12), 'Wallpaper stripes'), E('fade', 0, 600));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg, 5.4), align: 'center', role: 'label', maxLines: 1, extra: { bgBox: { c: pal.bg, pad: 0.6 * u, radius: 0.4 * u } } });
  an(kk, E('fade', 0, 400));
  const tw = by(g, 58, 74, 84) * u, th = tw * 0.72;
  const tx0 = g.cx - tw / 2, ty0 = g.top + 5 * u + tw * 0.18;
  const wood = '#8a5a35';
  const p: Obj[] = [];
  p.push(c.path(tx0 + tw * 0.3, ty0 - tw * 0.16, tw * 0.4, tw * 0.17, `M0 0L${tw * 0.2} ${tw * 0.16}L${tw * 0.4} 0`, { t: 'none' }, 'Antennas', { stroke: { c: '#3f3f46', w: 0.6 * u, cap: 'round' } }));
  p.push(c.rect(tx0, ty0, tw, th, lin(180, mix(wood, '#ffffff', 0.12), wood, mix(wood, '#000000', 0.2)), 'Cabinet', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 3 * u } }));
  p.push(c.rect(tx0 + tw * 0.2, ty0 + th, tw * 0.04, th * 0.12, '#3f3f46', 'Leg left'));
  p.push(c.rect(tx0 + tw * 0.76, ty0 + th, tw * 0.04, th * 0.12, '#3f3f46', 'Leg right'));
  p.push(c.rect(tx0 + tw * 0.78, ty0 + th * 0.12, tw * 0.17, th * 0.76, mix(wood, '#000000', 0.25), 'Control panel', { radius: 1.6 * u }));
  for (const [i, fy] of [[0, 0.28], [1, 0.52]] as const) p.push(c.ellipse(tx0 + tw * 0.82, ty0 + th * fy, tw * 0.09, tw * 0.09, '#e7e5e4', `Knob ${i + 1}`, { stroke: { c: '#57534e', w: 0.4 * u } }));
  let grille = '';
  for (let i = 0; i < 5; i++) grille += rr(tw * 0.8, th * (0.72 + i * 0.03), tw * 0.13, th * 0.012, 0);
  p.push(c.path(tx0, ty0, tw, th, grille, withAlpha('#000000', 0.45), 'Speaker grille'));
  an(group(c, p, 'Television'), E('rise', 300, 700));
  const scx = tx0 + tw * 0.05, scy = ty0 + th * 0.1, scw = tw * 0.7, sch = th * 0.8;
  an(c.rect(scx - 1 * u, scy - 1 * u, scw + 2 * u, sch + 2 * u, '#1c1917', 'Screen bezel', { radius: 4 * u }), E('fade', 600, 400));
  an(frame(c, scx, scy, scw, sch, 'rect', k.labels?.photo ?? 'city', { radius: 3.4 * u, name: 'Screen photo' }), E('fade', 800, 700));
  let scan = '';
  for (let y = 0; y < sch; y += 0.9 * u) scan += rr(0, y, scw, 0.25 * u, 0);
  an(c.path(scx, scy, scw, sch, scan, withAlpha('#000000', 0.16), 'Scanlines', { mask: { frame: 'rounded' } }), E('fade', 900, 400), loop('breathe', 2000));
  const cy = ty0 + th + th * 0.12 + 4 * u;
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: cy, y1: g.bot - (k.date || k.time || k.place ? 12 * u : 5 * u), align: 'center', face: of(c, k.labels?.hf, 'righteous'), size: by(g, 6.6, 7.2, 8.2), sub: k.sub, delay: 1300, maxLines: 3 });
  an(tx(c, [k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: hb.bottom + 2.4 * u, w: g.w, size: 2.8 * u, name: 'Details', color: push(pal.accent, pal.bg, 5.4), align: 'center', role: 'label', maxLines: 2 }), E('fade', 1900, 400));
  sign(c, g, k.handle, { delay: 2300, align: 'center' });
  fin(c, k, 7000);
}
function stripesV(w: number, h: number, n: number): string {
  let d = '';
  const s = w / n;
  for (let i = 0; i < n; i += 2) d += rr(i * s, 0, s, h, 0);
  return d;
}

/** 70s rainbow: concentric arcs rising from the bottom, daisies, bubbly headline and details. */
export function o5Groovy(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const base = k.labels?.base ?? '#fbeedb';
  c.bg(base);
  const arcs = ['#7a3e1d', '#c4561b', '#e98a15', '#f2b134', '#f6d37a'];
  const D0 = by(g, 120, 130, 150) * u;
  const cx = g.cx, cy = H + D0 * 0.04;
  const t = D0 * 0.06;
  arcs.forEach((col, i) => {
    const D = D0 - i * t * 2.1;
    an(c.path(cx - D / 2, cy - D / 2, D, D, arcBand(D, t, 270, 450), col, `Arc ${i + 1}`), E('rise', i * 120, 700));
  });
  const daisy = (x: number, y: number, s: number, i: number) => {
    let petals = '';
    for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2; const px = s / 2 + Math.cos(a) * s * 0.28, py = s / 2 + Math.sin(a) * s * 0.28; petals += circ(px, py, s * 0.17); }
    const pp = c.path(x, y, s, s, petals, '#ffffff', `Daisy petals ${i + 1}`, { stroke: { c: withAlpha('#7a3e1d', 0.3), w: 0.2 * u } });
    const cc = c.ellipse(x + s * 0.36, y + s * 0.36, s * 0.28, s * 0.28, '#f2b134', `Daisy centre ${i + 1}`);
    an([pp, cc], E('pop', 900 + i * 200, 500), loop('spin', 9000 + i * 1500));
  };
  daisy(g.M - 2 * u, g.top + by(g, 4, 6, 8) * u, 12 * u, 0);
  daisy(W - g.M - 9 * u, g.top + by(g, 18, 22, 30) * u, 9 * u, 1);
  const ink = '#4a2511';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top + 1 * u, w: g.w, size: 2.6 * u, name: 'Kicker', color: '#9a3d10', align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 200, 400));
  const arcTop = cy - D0 / 2;
  const hb = heads(c, k.head, { x: g.M + 6 * u, w: g.w - 12 * u, y0: g.top + 6 * u, y1: Math.max(g.top + 24 * u, arcTop - 4 * u), align: 'center', face: of(c, k.labels?.hf, 'shrik'), size: by(g, 9.6, 10.4, 11.6), color: ink, sub: k.sub, subColor: '#6b3a1f', delay: 500, maxLines: 3, anchor: 'middle' });
  void hb;
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ·  ');
  const dt = tx(c, det, { x: g.cx - g.w * 0.36, y: H - by(g, 13, 14, 16) * u - (g.story ? H - g.bot - 4 * u : 0), w: g.w * 0.72, size: by(g, 3, 3.2, 3.6) * u, name: 'Details', color: ink, align: 'center', face: { ...c.fp.body, weight: 700 }, maxLines: 2, extra: { bgBox: { c: base, pad: 1.2 * u, radius: 1 * u } } });
  an(dt, E('fade', 1700, 400));
  if (k.cta && dt) cta(c, k.cta, g.cx, dt.y - 9 * u, { anchor: 'center', delay: 2000, bg: '#c4561b', color: '#ffffff' });
  void pal; void curvePts;
  fin(c, k, 7000);
}
