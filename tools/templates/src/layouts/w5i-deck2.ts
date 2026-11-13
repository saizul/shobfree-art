/**
 * W5-I education deck systems B (16:9): Paper-cut hills, Atlas explorer, Lecture sidebar, Corkboard notes.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { deck, mkTh, inksOn, body, faceOf, T, vs, vmid, bot, frame, mix, read, onColor, lab, pad2, r2, type Sys, type Th, type Pt } from './w5i-dkit.ts';
import { segs, withAlpha, circ, poly } from './w5i-kit.ts';
import { polaroid } from './w4m-kit.ts';

const who = (k: Copy) => [k.name, k.brand].filter(Boolean).join('  ·  ');

/* ===================== Paper-cut hills ===================== */
function wave(W: number, top: number, H: number, amp: number, waves: number, ph: number): string {
  const pts: Pt[] = [[0, H]];
  for (let i = 0; i <= 48; i++) { const x = (i / 48) * W; pts.push([x, top + amp * Math.sin((i / 48) * Math.PI * 2 * waves + ph)]); }
  pts.push([W, H]);
  return poly(pts);
}
function hills(c: Ctx, top: number, big: boolean) {
  const p = c.pal, u = c.u, base = c.page.bg.t === 'solid' ? c.page.bg.c : p.bg;
  const cols = [mix(p.accent2, base, 0.35), mix(p.accent, base, 0.45), mix(p.accent, p.dark ? '#000000' : base, p.dark ? 0.2 : 0.12)];
  const amp = big ? 3.2 * u : 1.6 * u, step = big ? 7 * u : 3.4 * u;
  cols.forEach((col, i) => {
    const y = top + i * step;
    c.path(0, y - amp, c.W, c.H - y + amp, wave(c.W, amp, c.H - y + amp, amp, 1.5 + i * 0.6, i * 1.7), col, `Paper hill ${i + 1}`, { shadow: { c: withAlpha('#000000', 0.16), x: 0, y: -0.4 * u, blur: 1.6 * u } });
  });
}
function cloud(c: Ctx, x: number, y: number, s: number) {
  c.path(x, y, s * 2, s, circ(s * 0.5, s * 0.6, s * 0.4) + circ(s, s * 0.45, s * 0.45) + circ(s * 1.5, s * 0.62, s * 0.36), '#ffffff', 'Paper cloud', { opacity: 0.85, shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 0.3 * c.u, blur: c.u } });
}
const PAPER: Sys = {
  enter: 'pop', tr: 'slide',
  theme(c) {
    const p = c.pal;
    return mkTh(c, p.dark ? p.bg : mix(p.bg, '#ffffff', 0.25), { hf: faceOf('fredoka', 700, { lineH: 1.05 }), bf: body('nunito', 400, 1.42), lf: faceOf('nunito', 800, { ls: 0.1, upper: true }), nf: faceOf('fredoka', 700) });
  },
  chrome(c, k, t, i, n) {
    const u = c.u;
    c.circle(c.W - 9 * u, 8 * u, 4 * u, c.pal.accent2, 'Paper sun', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: u } });
    hills(c, c.H - 9 * u, false);
    c.circle(c.W - 7 * u, c.H - 5 * u, 2.6 * u, '#ffffff', 'Slide number badge', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.3 * u, blur: u } });
    const tt = T(c, `${i + 1}`, c.W - 9.6 * u, 0, 5.2 * u, 2.4 * u, '#1d1d1d', { name: 'Slide number', face: t.hf, align: 'center', lines: 1 });
    vmid(tt, c.H - 5 * u);
  },
  head(c, k, t, ds) {
    const u = c.u;
    const l = T(c, k.kicker, 8 * u, 6.5 * u, c.W * 0.6, 2.3 * u, t.acc, { name: 'Kicker', face: t.lf, lines: 1 });
    const h = T(c, ds.h, 8 * u, bot(l) + 0.8 * u, c.W - 30 * u, 6.6 * u, t.ink, { name: 'Heading', face: t.hf, lines: 1 });
    return { x: 8 * u, y: bot(h) + 4.5 * u, w: c.W - 16 * u, h: c.H - 14 * u - (bot(h) + 4.5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const fill = t.dark ? mix(c.pal.surface, '#ffffff', 0.04) : '#ffffff';
    c.rect(x, y, w, h, fill, name, { radius: 2.4 * c.u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * c.u, blur: 2 * c.u } });
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u;
    c.circle(c.W * 0.9, c.H * 0.13, 6.5 * u, c.pal.accent2, 'Paper sun', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 1.6 * u } });
    cloud(c, c.W * 0.08, c.H * 0.12, 8 * u);
    cloud(c, c.W * 0.7, c.H * 0.08, 6 * u);
    hills(c, c.H * 0.66, true);
    vs(c, 14 * u, c.W - 28 * u, 8 * u, c.H * 0.6, [
      (kk) => { const s = 2.5 * u * kk, tt = T(c, k.kicker ?? '', 0, 0, c.W * 0.5, s, t.onFill, { name: 'Kicker', face: t.lf, lines: 1 }); c.hug(tt); const w = tt.w + 4 * u, pill = c.rect(c.W / 2 - w / 2, 0, w, tt.h + 1.6 * u, t.fill, 'Kicker pill', { radius: 2 * u }); tt.x = r2(c.W / 2 - tt.w / 2); tt.y = r2(0.8 * u); c.front(tt); return [pill, tt]; },
      { s: k.head, size: 11.5 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2, gap: 2 },
      { s: k.sub, size: 3.8 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 2, gap: 1.8 },
      { s: who(k), size: 2.9 * u, color: t.ink, face: t.bf, name: 'Teacher', lines: 1, gap: 2.2, weight: 700 },
    ], { align: 'center', anchor: 'middle' });
  },
  end(c, k, t, ds) {
    const u = c.u;
    cloud(c, c.W * 0.1, c.H * 0.14, 6 * u);
    cloud(c, c.W * 0.76, c.H * 0.1, 7 * u);
    hills(c, c.H * 0.7, true);
    vs(c, 16 * u, c.W - 32 * u, 8 * u, c.H * 0.64, [
      { s: ds.h, size: 9 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: ds.s, size: 3.3 * u, color: t.mut, face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.ink, face: t.bf, name: 'Contact', lines: 1, gap: 2.4 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckPaper = (c: Ctx, k: Copy) => deck(c, k, PAPER);

/* ===================== Atlas explorer ===================== */
function contours(c: Ctx, cx: number, cy: number, n: number, rMax: number, col: string, seed: number) {
  let d = '';
  const x0 = cx - rMax * 1.2, y0 = cy - rMax * 1.2;
  for (let i = 1; i <= n; i++) {
    const r = (rMax * i) / n, pts: Pt[] = [];
    for (let j = 0; j < 60; j++) { const a = (j / 60) * Math.PI * 2; const rr = r * (1 + 0.09 * Math.sin(3 * a + seed + i * 0.4) + 0.05 * Math.sin(5 * a + seed * 2)); pts.push([cx + Math.cos(a) * rr - x0, cy + Math.sin(a) * rr - y0]); }
    d += poly(pts);
  }
  c.path(x0, y0, rMax * 2.4, rMax * 2.4, d, { t: 'none' }, 'Contour lines', { stroke: { c: col, w: Math.max(1.5, 0.14 * c.u) } });
}
function compass(c: Ctx, cx: number, cy: number, r: number, t: Th) {
  const pts: Pt[] = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.28 : r; pts.push([r + Math.cos(a) * rr, r + Math.sin(a) * rr]); }
  c.circle(cx, cy, r * 1.15, { t: 'none' }, 'Compass ring', { stroke: { c: t.mut, w: Math.max(1.5, 0.15 * c.u) } });
  c.path(cx - r, cy - r, 2 * r, 2 * r, poly(pts), t.fill, 'Compass rose');
  c.circle(cx, cy, r * 0.14, t.bg, 'Compass pin');
}
const ATLAS: Sys = {
  enter: 'fade', tr: 'push',
  theme(c) {
    const p = c.pal;
    return mkTh(c, p.dark ? p.bg : mix(p.bg, '#efe6cf', 0.5), { hf: faceOf('bitter', 700, { lineH: 1.12 }), bf: body('work-sans', 400, 1.42), lf: faceOf('work-sans', 700, { ls: 0.18, upper: true }), nf: faceOf('bitter', 900) });
  },
  chrome(c, k, t, i, n) {
    const u = c.u, col = mix(t.ink, t.bg, 0.85);
    const L: Pt[][] = [];
    for (let x = 24 * u; x < c.W; x += 24 * u) L.push([[x, 0], [x, c.H]]);
    for (let y = 24 * u; y < c.H; y += 24 * u) L.push([[0, y], [c.W, y]]);
    segs(c, L, mix(t.ink, t.bg, 0.92), Math.max(1, 0.08 * u), 'Map grid');
    contours(c, 0, c.H, 6, 30 * u, col, i);
    contours(c, c.W, 0, 5, 22 * u, col, i + 2);
    compass(c, c.W - 9 * u, 9 * u, 3.6 * u, t);
    T(c, `Stop ${pad2(i + 1)} of ${pad2(n)}`, c.W - 40 * u, c.H - 6.4 * u, 32 * u, 2.2 * u, t.mut, { name: 'Stop number', face: t.lf, align: 'right', lines: 1 });
  },
  head(c, k, t, ds, i) {
    const u = c.u;
    const l = T(c, `Stop ${pad2(i + 1)}  ·  ${k.kicker ?? ''}`, 8 * u, 6.5 * u, c.W * 0.6, 2.2 * u, t.acc, { name: 'Stop label', face: t.lf, lines: 1 });
    const h = T(c, ds.h, 8 * u, bot(l) + 1 * u, c.W - 30 * u, 6.6 * u, t.ink, { name: 'Heading', face: t.hf, lines: 1 });
    return { x: 8 * u, y: bot(h) + 4.5 * u, w: c.W - 16 * u, h: c.H - 11 * u - (bot(h) + 4.5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const u = c.u, fill = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#fffdf6';
    c.rect(x, y, w, h, fill, name, { radius: 0.6 * u, stroke: { c: mix(t.ink, fill, 0.6), w: 0.15 * u } });
    c.circle(x + 3 * u, y, 1 * u, t.fill, `${name} pin`, { stroke: { c: fill, w: 0.3 * u } });
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u, col = mix(t.ink, t.bg, 0.82);
    contours(c, c.W * 0.82, c.H * 0.72, 8, 34 * u, col, 1);
    contours(c, c.W * 0.05, c.H * 0.05, 5, 20 * u, col, 3);
    const P: Pt[] = [[c.W * 0.6, c.H * 0.8], [c.W * 0.72, c.H * 0.42], [c.W * 0.9, c.H * 0.3]];
    const d = `M${r2(P[0]![0] - c.W * 0.55)} ${r2(P[0]![1] - c.H * 0.25)}Q${r2(c.W * 0.62 - c.W * 0.55)} ${r2(c.H * 0.45 - c.H * 0.25)} ${r2(P[1]![0] - c.W * 0.55)} ${r2(P[1]![1] - c.H * 0.25)}T${r2(P[2]![0] - c.W * 0.55)} ${r2(P[2]![1] - c.H * 0.25)}`;
    c.path(c.W * 0.55, c.H * 0.25, c.W * 0.4, c.H * 0.6, d, { t: 'none' }, 'Route', { stroke: { c: t.acc, w: 0.5 * u, dash: [1.6 * u, 1.2 * u], cap: 'round' } });
    for (const [x, y] of P) { c.circle(x, y, 1.8 * u, t.fill, 'Route stop', { stroke: { c: t.bg, w: 0.5 * u } }); }
    compass(c, c.W * 0.88, c.H * 0.7, 6 * u, t);
    vs(c, 9 * u, c.W * 0.5, 9 * u, c.H - 9 * u, [
      { s: k.kicker, size: 2.8 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 12 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      { s: k.sub, size: 3.9 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
      { s: who(k), size: 2.8 * u, color: t.ink, face: t.lf, name: 'Teacher', lines: 1, gap: 3.6 },
    ], { anchor: 'middle' });
  },
  end(c, k, t, ds, i, n) {
    const u = c.u;
    ATLAS.chrome(c, k, t, i, n, ds);
    vs(c, 20 * u, c.W - 40 * u, 10 * u, c.H - 12 * u, [
      { s: 'Journey complete', size: 2.4 * u, color: t.acc, face: t.lf, name: 'Label', lines: 1 },
      { s: ds.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2, gap: 1.6 },
      { s: ds.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.4 * u, color: t.ink, face: t.bf, name: 'Contact', lines: 1, gap: 3 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckAtlas = (c: Ctx, k: Copy) => deck(c, k, ATLAS);

/* ===================== Lecture sidebar ===================== */
const side = (c: Ctx, t: Th) => (t.dark ? mix(t.bg, '#000000', 0.35) : mix(c.pal.dark ? c.pal.bg : c.pal.ink, '#000000', 0.1));
const LECTURE: Sys = {
  enter: 'rise', tr: 'slide',
  theme(c) {
    const p = c.pal;
    return mkTh(c, p.dark ? p.bg : '#ffffff', { hf: faceOf('archivo', 900, { lineH: 1.02, ls: -0.01 }), bf: body('inter', 400, 1.45), lf: faceOf('inter', 700, { ls: 0.12, upper: true }), nf: faceOf('archivo', 900) });
  },
  chrome(c, k, t, i, n) {
    const u = c.u, sb = side(c, t), sw = 20 * u, on = onColor(sb, '#ffffff', '#111111');
    c.rect(0, 0, sw, c.H, sb, 'Sidebar');
    const nt = T(c, pad2(i + 1), 0, 7 * u, sw, 5 * u, on, { name: 'Slide number', face: t.nf, align: 'center', lines: 1 });
    const y0 = bot(nt) + 6 * u, y1 = c.H - 10 * u, gap = Math.min(5 * u, (y1 - y0) / Math.max(1, n - 1));
    const acc = read(c.pal.accent, sb, 3);
    for (let j = 0; j < n; j++) c.circle(sw / 2, y0 + j * gap, j === i ? 1.3 * u : 0.7 * u, j === i ? acc : mix(on, sb, 0.6), j === i ? 'Progress dot current' : 'Progress dot');
  },
  head(c, k, t, ds) {
    const u = c.u, x = 28 * u;
    c.rect(x, 8 * u, 6 * u, 0.8 * u, t.fill, 'Heading bar');
    const l = T(c, k.kicker, x + 8 * u, 7 * u, c.W * 0.5, 2.2 * u, t.mut, { name: 'Kicker', face: t.lf, lines: 1 });
    vmid(l, 8.4 * u);
    const h = T(c, ds.h, x, 11.5 * u, c.W - x - 8 * u, 6.8 * u, t.ink, { name: 'Heading', face: t.hf, lines: 1 });
    return { x, y: bot(h) + 5 * u, w: c.W - x - 8 * u, h: c.H - 8 * u - (bot(h) + 5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const fill = mix(c.pal.accent, t.bg, t.dark ? 0.82 : j % 2 ? 0.93 : 0.89);
    c.rect(x, y, w, h, fill, name, { radius: 0.8 * c.u });
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u, sb = side(c, t), pw = c.W * 0.56, on = onColor(sb, '#ffffff', '#111111');
    c.rect(0, 0, pw, c.H, sb, 'Title panel');
    frame(c, pw + 1.2 * u, 0, c.W - pw - 1.2 * u, c.H, 'rect', lab(k, 'photo', 'school'), { name: 'Cover photo' });
    c.rect(pw, 0, 1.2 * u, c.H, c.pal.accent, 'Accent strip');
    const acc = read(c.pal.accent, sb, 4.8), mut = read(mix(on, sb, 0.3), sb, 4.8);
    vs(c, 9 * u, pw - 18 * u, 9 * u, c.H - 9 * u, [
      { s: k.kicker, size: 2.8 * u, color: acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 11 * u, color: on, face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      { s: k.sub, size: 3.6 * u, color: mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
      { s: who(k), size: 2.7 * u, color: on, face: t.lf, name: 'Teacher', lines: 1, gap: 4 },
    ], { anchor: 'bottom' });
  },
  end(c, k, t, ds, i, n) {
    const u = c.u;
    LECTURE.chrome(c, k, t, i, n, ds);
    c.rect(28 * u, c.H * 0.3, 10 * u, 1 * u, t.fill, 'Closing bar');
    vs(c, 28 * u, c.W - 40 * u, c.H * 0.3 + 4 * u, c.H - 10 * u, [
      { s: ds.h, size: 10 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: ds.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing note', lines: 3, gap: 2.2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.4 * u, color: t.ink, face: t.lf, name: 'Contact', lines: 1, gap: 3.4 },
    ], { anchor: 'top' });
  },
};
export const i5DeckLecture = (c: Ctx, k: Copy) => deck(c, k, LECTURE);

/* ===================== Corkboard ===================== */
const NOTES = ['#fff1a6', '#ffd9e2', '#d4efff', '#dcf5c8', '#ffe2c2'];
function cork(c: Ctx, t: Th) {
  const u = c.u, col = mix(t.bg, '#3b2a18', 0.22);
  let d = '';
  for (let i = 0; i < 320; i++) d += circ(c.r() * c.W, c.r() * c.H, (0.12 + c.r() * 0.22) * u);
  c.path(0, 0, c.W, c.H, d, col, 'Cork speckles');
  const fr = mix(t.bg, '#2b1c0e', 0.45), F = 1.4 * u;
  c.rect(0, 0, c.W, F, fr, 'Board edge'); c.rect(0, c.H - F, c.W, F, fr, 'Board edge');
  c.rect(0, 0, F, c.H, fr, 'Board edge'); c.rect(c.W - F, 0, F, c.H, fr, 'Board edge');
}
function pin(c: Ctx, cx: number, cy: number) {
  const u = c.u;
  c.circle(cx, cy, 1.1 * u, c.pal.accent, 'Push pin', { shadow: { c: withAlpha('#000000', 0.3), x: 0.2 * u, y: 0.3 * u, blur: 0.5 * u } });
  c.circle(cx - 0.35 * u, cy - 0.35 * u, 0.35 * u, '#ffffff', 'Pin shine', { opacity: 0.7 });
}
function tapeAt(c: Ctx, cx: number, cy: number, rot: number) {
  const u = c.u;
  c.rect(cx - 4 * u, cy - 1.2 * u, 8 * u, 2.4 * u, withAlpha(c.pal.accent2, 0.75), 'Tape', { rot });
}
const CORK: Sys = {
  enter: 'drop', tr: 'zoom',
  theme(c) {
    const p = c.pal;
    return mkTh(c, p.dark ? '#6f5236' : '#d2ab78', { hf: faceOf('permanent-marker', 400, { lineH: 1.15 }), bf: body('nunito', 400, 1.42), lf: faceOf('nunito', 800, { ls: 0.1, upper: true }), nf: faceOf('permanent-marker', 400) });
  },
  chrome(c, k, t, i, n) {
    const u = c.u;
    cork(c, t);
    const w = 11 * u, h = 4.6 * u, x = c.W - 6 * u - w, y = c.H - 5 * u - h;
    c.rect(x, y, w, h, '#ffffff', 'Number tag', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.4 * u, blur: u } });
    const tt = T(c, `${i + 1} / ${n}`, x, 0, w, 2.3 * u, '#1d1d1d', { name: 'Slide number', face: t.bf, align: 'center', lines: 1, weight: 700 });
    vmid(tt, y + h / 2);
  },
  head(c, k, t, ds) {
    const u = c.u;
    const h = T(c, ds.h, 11 * u, 7.4 * u, c.W - 40 * u, 5.2 * u, '#1d1d1d', { name: 'Heading', face: t.hf, lines: 1 });
    c.hug(h);
    const strip = c.rect(8 * u, 5.8 * u, h.w + 6 * u, h.h + 3.2 * u, '#ffffff', 'Heading strip', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.5 * u, blur: 1.4 * u } });
    c.front(h);
    tapeAt(c, strip.x + 1.5 * u, strip.y + 0.4 * u, -12);
    tapeAt(c, strip.x + strip.w - 1.5 * u, strip.y + 0.4 * u, 12);
    return { x: 9 * u, y: bot(strip) + 5 * u, w: c.W - 18 * u, h: c.H - 12 * u - (bot(strip) + 5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const fill = NOTES[j % NOTES.length]!;
    c.rect(x, y, w, h, fill, name, { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.5 * c.u, blur: 1.4 * c.u } });
    pin(c, x + w / 2, y + 0.2 * c.u);
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u;
    cork(c, t);
    polaroid(c, c.W * 0.22, c.H * 0.5, 38 * u, -4, lab(k, 'photo', 'school'));
    pin(c, c.W * 0.22, c.H * 0.5 - 24 * u);
    const px = c.W * 0.42, pw = c.W - px - 9 * u, py = 11 * u, ph = c.H - 22 * u;
    c.rect(px, py, pw, ph, '#fffdf7', 'Paper sheet', { shadow: { c: withAlpha('#000000', 0.28), x: 0, y: 0.8 * u, blur: 2 * u } });
    pin(c, px + 4 * u, py + 2.5 * u); pin(c, px + pw - 4 * u, py + 2.5 * u);
    const acc = read(c.pal.accent, '#fffdf7', 4.8);
    vs(c, px + 6 * u, pw - 12 * u, py + 6 * u, py + ph - 5 * u, [
      { s: k.kicker, size: 2.8 * u, color: acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 9 * u, color: '#1d1d1d', face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      { s: k.sub, size: 3.5 * u, color: '#4a4a4a', face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
      { s: who(k), size: 2.8 * u, color: '#1d1d1d', face: t.bf, name: 'Teacher', lines: 1, gap: 3.2, weight: 700 },
    ], { anchor: 'middle' });
  },
  end(c, k, t, ds) {
    const u = c.u;
    cork(c, t);
    const w = c.W * 0.56, h = c.H * 0.6, x = (c.W - w) / 2, y = (c.H - h) / 2;
    c.rect(x, y, w, h, NOTES[0]!, 'Big note', { shadow: { c: withAlpha('#000000', 0.28), x: 0, y: 0.8 * u, blur: 2 * u } });
    pin(c, x + w / 2, y + 0.4 * u);
    vs(c, x + 6 * u, w - 12 * u, y + 6 * u, y + h - 5 * u, [
      { s: ds.h, size: 8 * u, color: '#1d1d1d', face: t.hf, name: 'Closing title', lines: 2 },
      { s: ds.s, size: 3.1 * u, color: '#3a3a3a', face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.4 * u, color: '#1d1d1d', face: t.bf, name: 'Contact', lines: 2, gap: 2.6, weight: 700 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckCork = (c: Ctx, k: Copy) => deck(c, k, CORK);
