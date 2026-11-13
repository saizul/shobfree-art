/**
 * W5-M report covers (A4): Blocks, Photo fade, Type stack, Circle, Contours, Inset, Bars, Halftone, Split band, Bauhaus.
 * Copy: kicker (report type), head (title), sub, brand (organisation), date, labels.by (prepared by), labels.ref,
 * labels.stats ("v|l;…"), labels.photo (theme hint).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { th, on, lab, type Th, H, T, L, vs, rr, hr, ring, frame, mix, withAlpha, contoursD, halftoneD, quarterD, halfD, triD, wavesD, dotsD, bot } from './w5m-kit.ts';
import { mark } from './w5h-kit.ts';

const list = (s: string) => s.split(';').map((x) => x.trim()).filter(Boolean);
/** Detail columns: Organisation / Prepared by / Date. */
function details(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, o: { ink?: string; mut?: string; rule?: string } = {}): Obj[] {
  const u = c.u;
  const cols: [string, string | undefined][] = [['Organisation', k.brand], ['Prepared by', lab(k, 'by')], ['Date', k.date]];
  const live = cols.filter((x2) => x2[1]);
  const cw = w / live.length;
  const out: Obj[] = [];
  if (o.rule) out.push(hr(c, x, y - 2 * u, w, o.rule, Math.max(3, 0.1 * u), 'Details rule'));
  live.forEach(([l, v], i) => {
    const a = L(c, t, l, x + i * cw, y, cw - 2 * u, 1.25 * u, o.mut ?? t.mut, { name: 'Detail label' });
    out.push(a, T(c, v, x + i * cw, bot(a) + 0.5 * u, cw - 2 * u, 1.5 * u, o.ink ?? t.ink, { face: t.bb, lines: 2, name: 'Detail' }));
  });
  return out;
}
const titleStack = (c: Ctx, t: Th, k: Copy, x: number, w: number, y0: number, y1: number, o: { ink?: string; acc?: string; mut?: string; size?: number; anchor?: 'top' | 'middle' | 'bottom'; align?: 'left' | 'center' } = {}) =>
  vs(c, x, w, y0, y1, [
    { s: k.kicker, size: 1.6 * c.u, color: o.acc ?? t.accT, face: t.lf, name: 'Report type', lines: 2 },
    { s: k.head, size: (o.size ?? 7.6) * c.u, color: o.ink ?? t.ink, face: t.hf, name: 'Report title', lines: 4, gap: 1.6 },
    { s: k.sub, size: 2 * c.u, color: o.mut ?? t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
  ], { anchor: o.anchor ?? 'bottom', align: o.align ?? 'left' });
const brandTop = (c: Ctx, t: Th, k: Copy, x: number, y: number, col: string, kind = 0) => {
  const u = c.u;
  mark(c, x, y, 3.2 * u, col, kind);
  return T(c, k.brand, x + 4.4 * u, y + 0.5 * u, c.W * 0.5, 1.6 * u, col, { face: t.bb, lines: 1, name: 'Organisation' });
};

/* 1. Blocks: colour-field grid with gutters */
export function m5RcBlocks(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u, g = 1.4 * u;
  const W = c.W - 2 * M, Hh = c.H * 0.56;
  const cols = [t.acc, t.acc2, t.soft, t.ink, mix(t.acc, t.acc2, 0.5)];
  const cells: [number, number, number, number, number][] = [[0, 0, 0.62, 0.42, 0], [0.62, 0, 0.38, 0.24, 2], [0.62, 0.24, 0.38, 0.4, 1], [0, 0.42, 0.3, 0.58, 3], [0.3, 0.42, 0.32, 0.3, 2], [0.3, 0.72, 0.32, 0.28, 4], [0.62, 0.64, 0.38, 0.36, 0]];
  cells.forEach(([x, y, w, h, ci], i) => {
    const X = M + x * W + (x ? g / 2 : 0), Y = M + y * Hh + (y ? g / 2 : 0);
    const ww = w * W - (x ? g / 2 : 0) - (x + w < 0.999 ? g / 2 : 0), hh = h * Hh - (y ? g / 2 : 0) - (y + h < 0.999 ? g / 2 : 0);
    if (i === 2) frame(c, X, Y, ww, hh, 'rect', lab(k, 'photo') || undefined, { name: 'Photo frame' });
    else if (i === 4) c.path(X, Y, ww, hh, quarterD(Math.min(ww, hh), 'bl'), cols[ci]!, 'Quarter circle');
    else rr(c, X, Y, ww, hh, cols[ci]!, 'Colour block');
  });
  const y0 = M + Hh + 5 * u;
  brandTop(c, t, k, M, y0, t.accT, 1);
  titleStack(c, t, k, M, W * 0.86, y0 + 6 * u, c.H - 16 * u, { anchor: 'middle' });
  details(c, t, k, M, c.H - 10 * u, W, { rule: t.line });
}

/* 2. Photo fade: full-bleed photo fading into a solid colour */
export function m5RcPhoto(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const deep = t.dark ? t.bg : mix(t.acc, '#000000', 0.55);
  c.bg(deep);
  const ph = c.H * 0.68;
  const img = c.photoBg(0, 0, c.W, ph, lab(k, 'photo') || undefined);
  if (!img) rr(c, 0, 0, c.W, ph, t.acc, 'Colour field');
  rr(c, 0, ph * 0.45, c.W, ph * 0.55 + 1, lin(180, withAlpha(deep, 0), deep), 'Fade');
  rr(c, 0, 0, c.W, 12 * u, deep, 'Top band');
  const d = on(t, deep);
  brandTop(c, d, k, M, M, '#ffffff', 2);
  T(c, k.date, c.W - M - 40 * u, M + 0.5 * u, 40 * u, 1.6 * u, '#ffffff', { face: t.bb, lines: 1, align: 'right', name: 'Date' });
  titleStack(c, d, k, M, c.W - 2 * M, ph - 10 * u, c.H - 16 * u, { ink: d.ink, acc: d.ink, mut: d.mut, size: 7, anchor: 'top' });
  rr(c, M, c.H - 12.4 * u, 8 * u, 0.5 * u, t.acc2, 'Accent dash');
  details(c, d, k, M, c.H - 10 * u, c.W - 2 * M, { ink: d.ink, mut: d.mut });
}

/* 3. Type stack: giant title words filling the page width */
export function m5RcType(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  brandTop(c, t, k, M, M, t.ink, 3);
  L(c, t, k.kicker, c.W / 2, M + 0.6 * u, c.W / 2 - M, 1.4 * u, t.accT, { name: 'Report type', align: 'right', lines: 2 });
  hr(c, M, M + 6 * u, c.W - 2 * M, t.ink, 0.25 * u, 'Top rule');
  const words = (k.head ?? '').split(' ');
  let y = M + 9 * u;
  const maxY = c.H * 0.74;
  const lines: string[] = [];
  for (const w of words) { const last = lines[lines.length - 1]; if (last && (last + ' ' + w).length <= 9) lines[lines.length - 1] = last + ' ' + w; else lines.push(w); }
  const lh = Math.min((maxY - y) / lines.length, 22 * u);
  lines.forEach((ln, i) => {
    const tx = T(c, ln, M, y, c.W - 2 * M, lh * 0.92, i === lines.length - 1 ? t.accT : t.ink, { face: t.hf, lines: 1, name: 'Title line' });
    y = bot(tx) + 0.4 * u;
  });
  const s = T(c, k.sub, M, y + 3 * u, c.W * 0.6, 2 * u, t.mut, { face: t.bf, lines: 4, name: 'Subtitle' });
  void s;
  details(c, t, k, M, c.H - 10 * u, c.W - 2 * M, { rule: t.ink });
}

/* 4. Circle: big round photo with orbit rings and the year */
export function m5RcCircle(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const D = c.W * 0.78, cx = c.W * 0.62, cy = c.H * 0.32;
  ring(c, cx, cy, D * 0.6, t.acc, 0.3 * u, 'Orbit ring');
  ring(c, cx, cy, D * 0.7, t.line, 0.12 * u, 'Orbit ring');
  frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', lab(k, 'photo') || undefined, { name: 'Round photo frame' });
  c.circle(cx - D * 0.42, cy + D * 0.36, 5 * u, t.acc2, 'Planet dot');
  brandTop(c, t, k, M, M, t.ink, 0);
  const year = (k.date ?? '').match(/\d{4}/)?.[0] ?? '';
  T(c, year, M, c.H * 0.6, c.W * 0.5, 10 * u, t.accT, { face: t.nf, lines: 1, name: 'Year' });
  titleStack(c, t, k, M, c.W - 2 * M, c.H * 0.6 + 12 * u, c.H - 16 * u, { anchor: 'top' });
  details(c, t, k, M, c.H - 10 * u, c.W - 2 * M, { rule: t.line });
}

/* 5. Contours: generative topographic lines */
export function m5RcLines(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const ah = c.H * 0.6;
  c.path(0, 0, c.W, ah, contoursD(c.W, ah, c.W * (0.3 + c.r() * 0.4), ah * 0.55, 18, 5.2 * u, c.r), { t: 'none' }, 'Contour lines', { stroke: { c: withAlpha(t.acc, 0.85), w: 0.18 * u } });
  c.circle(c.W * 0.78, ah * 0.3, 3 * u, t.acc2, 'Marker');
  brandTop(c, t, k, M, M, t.ink, 4);
  titleStack(c, t, k, M, c.W - 2 * M, ah + 2 * u, c.H - 16 * u, { anchor: 'middle' });
  details(c, t, k, M, c.H - 10 * u, c.W - 2 * M, { rule: t.line });
}

/* 6. Inset: framed photo with an offset colour block, serif title above */
export function m5RcInset(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 7 * u;
  brandTop(c, t, k, M, M, t.accT, 2);
  const ts = titleStack(c, t, k, M, c.W - 2 * M, M + 7 * u, c.H * 0.42, { anchor: 'top', size: 5.8 });
  const py = Math.max(ts.bottom + 5 * u, c.H * 0.38), pw = c.W - 2 * M - 8 * u, phh = c.H - 18 * u - py;
  rr(c, M + 8 * u, py + 4 * u, pw, phh, t.acc, 'Offset block');
  frame(c, M, py, pw, phh, 'rect', lab(k, 'photo') || undefined, { name: 'Photo frame' });
  details(c, t, k, M, c.H - 10 * u, c.W - 2 * M);
}

/* 7. Bars: abstract chart skyline */
export function m5RcBars(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const n = 11, base = c.H - 16 * u, top = c.H * 0.5;
  const bw = (c.W - 2 * M) / (n * 1.35);
  for (let i = 0; i < n; i++) {
    const h = (base - top) * (0.25 + 0.75 * ((i + 1) / n) * (0.75 + 0.25 * Math.sin(i * 1.7)));
    const col = i === n - 1 ? t.acc : i % 3 === 0 ? t.acc2 : mix(t.acc, t.bg, 0.55);
    rr(c, M + i * bw * 1.35, base - h, bw, h, col, 'Chart bar', bw / 2);
  }
  hr(c, M, base + 0.6 * u, c.W - 2 * M, t.ink, 0.2 * u, 'Baseline');
  brandTop(c, t, k, M, M, t.ink, 1);
  titleStack(c, t, k, M, c.W - 2 * M, M + 8 * u, top - 4 * u, { anchor: 'top' });
  details(c, t, k, M, c.H - 11 * u, c.W - 2 * M);
}

/* 8. Halftone: dot gradient from a corner */
export function m5RcHalftone(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const hh = c.H * 0.55;
  c.path(0, 0, c.W, hh, halftoneD(c.W, hh, 2.6 * u, 1.3 * u, 'xy'), t.acc, 'Halftone');
  c.path(c.W * 0.1, hh * 0.2, c.W * 0.4, hh * 0.4, dotsD(c.W * 0.4, hh * 0.4, 2.6 * u, 0.3 * u), withAlpha(t.ink, 0.25), 'Dot grid');
  brandTop(c, t, k, M, M, t.ink, 3);
  titleStack(c, t, k, M, c.W - 2 * M, hh + 2 * u, c.H - 16 * u, { anchor: "middle", size: 8 });
  details(c, t, k, M, c.H - 10 * u, c.W - 2 * M, { rule: t.line });
}

/* 9. Split band: photo top, colour band with title, key figures */
export function m5RcSplit(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const ph = c.H * 0.42;
  frame(c, 0, 0, c.W, ph, 'rect', lab(k, 'photo') || undefined, { name: 'Photo frame' });
  const bh = c.H * 0.3;
  rr(c, 0, ph, c.W, bh, t.acc, 'Title band');
  const a = on(t, t.acc);
  titleStack(c, a, k, M, c.W - 2 * M, ph + 4 * u, ph + bh - 4 * u, { ink: a.ink, acc: a.ink, mut: a.mut, anchor: 'middle', size: 5.8 });
  const st = list(lab(k, 'stats')).map((s) => s.split('|'));
  const y = ph + bh + 5 * u;
  const cw = (c.W - 2 * M) / Math.max(1, st.length);
  st.forEach(([v, l], i) => {
    const vv = H(c, t, v, M + i * cw, y, cw - 3 * u, 5.4 * u, t.accT, { lines: 1, face: t.nf, name: 'Key figure' });
    T(c, l, M + i * cw, bot(vv) + 0.6 * u, cw - 3 * u, 1.45 * u, t.mut, { face: t.bf, lines: 2, name: 'Key figure label' });
    if (i) rr(c, M + i * cw - 1.5 * u, y, 0.12 * u, 9 * u, t.line, 'Divider');
  });
  brandTop(c, t, k, M, c.H - 13.5 * u, t.ink, 0);
  details(c, t, k, M, c.H - 8.5 * u, c.W - 2 * M);
}

/* 10. Bauhaus: geometric tiles */
export function m5RcBauhaus(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const n = 3, s = (c.W - 2 * M) / n;
  const cols = [t.acc, t.acc2, t.ink, t.soft, mix(t.acc, t.acc2, 0.5)];
  const kinds = ['q', 'h', 't', 'c', 'q', 'r', 'h', 'c', 'q'];
  kinds.forEach((kd, i) => {
    const x = M + (i % n) * s, y = M + Math.floor(i / n) * s;
    const col = cols[(i * 2 + 1) % cols.length]!, bgc = cols[(i + 3) % cols.length]!;
    rr(c, x, y, s, s, bgc, 'Tile');
    if (kd === 'q') c.path(x, y, s, s, quarterD(s, (['tl', 'tr', 'br', 'bl'] as const)[i % 4]!), col, 'Quarter circle');
    else if (kd === 'h') c.path(x, y + s / 2, s, s / 2, halfD(s, s / 2), col, 'Half circle');
    else if (kd === 't') c.path(x, y, s, s, triD(s, s), col, 'Triangle');
    else if (kd === 'c') c.circle(x + s / 2, y + s / 2, s * 0.32, col, 'Circle');
    else c.path(x, y, s, s, wavesD(s, s, 5, s * 0.04, 1.5), { t: 'none' }, 'Waves', { stroke: { c: col, w: 0.6 * u } });
  });
  const y0 = M + 3 * s + 4 * u;
  titleStack(c, t, k, M, c.W - 2 * M, y0, c.H - 15 * u, { anchor: 'middle' });
  details(c, t, k, M, c.H - 9.5 * u, c.W - 2 * M, { rule: t.ink });
}
