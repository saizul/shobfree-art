/**
 * W5-I education deck systems A (16:9, 8–12 slides): Chalkboard, Lab blueprint, Museum exhibit, Textbook chapter.
 * Shared slide renderers live in w5i-dkit.ts; each system owns its chrome, heading, cards, title and closing slide.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { deck, mkTh, inksOn, body, faceOf, T, vs, vmid, bot, frame, mix, read, isDark, lab, pad2, r2, type Sys, type Th, type DS, type Pt } from './w5i-dkit.ts';
import { segs, withAlpha, star, circ, poly } from './w5i-kit.ts';
import { flaskD, flaskLiquid } from './w5c-kit.ts';

const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const who = (k: Copy) => [k.name, k.brand].filter(Boolean).join('  ·  ');

/* ===================== Chalkboard ===================== */
const BOARDS = ['#21392f', '#1f2f3a', '#2a2d2b', '#1e3a39', '#2b3326'];
function wood(c: Ctx) {
  const u = c.u, F = 2.2 * u, W = c.W, H = c.H, col = '#8a5a32', dk = '#6b4424';
  c.rect(0, 0, W, F, col, 'Wood frame top');
  c.rect(0, H - 3.4 * u, W, 3.4 * u, '#9c6a3c', 'Chalk tray');
  c.rect(0, 0, F, H, col, 'Wood frame left');
  c.rect(W - F, 0, F, H, col, 'Wood frame right');
  c.rect(F, F, W - 2 * F, 0.35 * u, dk, 'Frame shadow');
  c.rect(W * 0.62, H - 4.4 * u, 7 * u, 1.2 * u, '#f5f2e9', 'Chalk stick', { radius: 0.5 * u });
  c.rect(W * 0.68, H - 4.2 * u, 4 * u, 1.0 * u, '#f7d774', 'Chalk stick', { radius: 0.45 * u });
}
function smudge(c: Ctx, n: number) {
  for (let i = 0; i < n; i++) c.ellipse(c.W * (0.1 + 0.8 * c.r()), c.H * (0.15 + 0.7 * c.r()), c.W * (0.12 + 0.1 * c.r()), c.H * (0.08 + 0.06 * c.r()), '#ffffff', 'Chalk dust', { opacity: 0.04 });
}
function swoosh(c: Ctx, x: number, y: number, w: number, col: string) {
  const u = c.u, h = 1.6 * u;
  return c.path(x, y, w, h, `M0 ${r2(h * 0.7)}C${r2(w * 0.3)} ${r2(h * 0.1)} ${r2(w * 0.6)} ${r2(h)} ${r2(w)} ${r2(h * 0.3)}`, { t: 'none' }, 'Chalk underline', { stroke: { c: col, w: 0.45 * u, cap: 'round' } });
}
const CHALK: Sys = {
  enter: 'fade', tr: 'dissolve',
  theme(c) {
    const p = c.pal, bg = BOARDS[hash(p.id) % BOARDS.length]!;
    const acc = read(mix(p.dark ? p.accent : p.accent2, '#ffffff', 0.35), bg, 4.8);
    return mkTh(c, bg, { hf: faceOf('kalam', 700, { lineH: 1.15 }), bf: body('patrick-hand', 400, 1.3), lf: faceOf('patrick-hand', 400, { ls: 0.06, upper: true }), nf: faceOf('kalam', 700) }, { ink: '#f5f2e9', acc, fill: acc, onFill: bg });
  },
  chrome(c, k, t, i, n) {
    smudge(c, 3);
    wood(c);
    T(c, `${i + 1} / ${n}`, c.W - 24 * c.u, c.H - 9 * c.u, 16 * c.u, 2.4 * c.u, t.mut, { name: 'Slide number', face: t.bf, align: 'right', lines: 1 });
  },
  head(c, k, t, ds) {
    const u = c.u;
    const h = T(c, ds.h, 9 * u, 7 * u, c.W - 18 * u, 6.4 * u, t.ink, { name: 'Heading', face: t.hf, lines: 1 });
    c.hug(h);
    swoosh(c, 9 * u, bot(h) + 0.2 * u, Math.min(h.w, 60 * u), t.acc);
    return { x: 10 * u, y: bot(h) + 5.5 * u, w: c.W - 20 * u, h: c.H - 13 * u - (bot(h) + 5.5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    c.rect(x, y, w, h, { t: 'none' }, name, { radius: 1.2 * c.u, stroke: { c: withAlpha(j % 2 ? t.acc : '#f5f2e9', 0.6), w: 0.35 * c.u } });
    return inksOn(t, t.bg);
  },
  title(c, k, t) {
    const u = c.u;
    smudge(c, 4);
    wood(c);
    for (const [x, y, s] of [[12, 10, 6], [c.W / u - 20, 14, 4.5], [16, c.H / u - 20, 4], [c.W / u - 26, c.H / u - 22, 7]] as [number, number, number][])
      c.path(x * u, y * u, s * u, s * u, star(s * u, s * u), { t: 'none' }, 'Chalk star', { stroke: { c: withAlpha(t.acc, 0.8), w: 0.35 * u, join: 'round' } });
    const r = vs(c, 18 * u, c.W - 36 * u, 9 * u, c.H - 12 * u, [
      { s: k.kicker, size: 3 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 12 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2, gap: 1.4 },
      (kk) => swoosh(c, c.W / 2 - 22 * u * kk, 0, 44 * u * kk, t.acc),
      { s: k.sub, size: 3.8 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 2, gap: 2 },
      { s: who(k), size: 3 * u, color: t.mut, face: t.bf, name: 'Teacher', lines: 1, gap: 2.6 },
    ], { align: 'center', anchor: 'middle' });
    void r;
  },
  end(c, k, t, ds) {
    const u = c.u;
    smudge(c, 3);
    wood(c);
    vs(c, 18 * u, c.W - 36 * u, 9 * u, c.H - 12 * u, [
      { s: ds.h, size: 9 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      (kk) => swoosh(c, c.W / 2 - 18 * u * kk, 0, 36 * u * kk, t.acc),
      { s: ds.s, size: 3.2 * u, color: t.ink, face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.mut, face: t.bf, name: 'Contact', lines: 1, gap: 2.6 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckChalk = (c: Ctx, k: Copy) => deck(c, k, CHALK);

/* ===================== Lab blueprint ===================== */
function gridLines(c: Ctx, t: Th) {
  const u = c.u, minor: Pt[][] = [], major: Pt[][] = [];
  for (let x = 0, i = 0; x <= c.W; x += 3.6 * u, i++) (i % 5 ? minor : major).push([[x, 0], [x, c.H]]);
  for (let y = 0, i = 0; y <= c.H; y += 3.6 * u, i++) (i % 5 ? minor : major).push([[0, y], [c.W, y]]);
  segs(c, minor, mix(t.ink, t.bg, 0.93), Math.max(1, 0.08 * u), 'Grid minor');
  segs(c, major, mix(t.ink, t.bg, 0.86), Math.max(1.5, 0.12 * u), 'Grid major');
}
function corners(c: Ctx, x: number, y: number, w: number, h: number, col: string) {
  const u = c.u, s = 2.2 * u, o = 0.9 * u;
  const L: Pt[][] = [
    [[x - o, y - o + s], [x - o, y - o], [x - o + s, y - o]], [[x + w + o - s, y - o], [x + w + o, y - o], [x + w + o, y - o + s]],
    [[x - o, y + h + o - s], [x - o, y + h + o], [x - o + s, y + h + o]], [[x + w + o - s, y + h + o], [x + w + o, y + h + o], [x + w + o, y + h + o - s]],
  ];
  segs(c, L, col, 0.35 * u, 'Corner ticks');
}
function titleBlock(c: Ctx, t: Th, s: string) {
  const u = c.u, w = 42 * u, h = 6.4 * u, x = c.W - 5 * u - w, y = c.H - 5 * u - h;
  c.rect(x, y, w, h, t.bg, 'Title block', { stroke: { c: t.line, w: 0.18 * u } });
  const tt = T(c, s, x + 1.6 * u, 0, w - 3.2 * u, 2.3 * u, t.mut, { name: 'Sheet number', face: t.lf, lines: 1 });
  vmid(tt, y + h / 2);
}
const LAB: Sys = {
  enter: 'wipe', tr: 'wipe',
  theme(c) {
    const p = c.pal;
    const f = { hf: faceOf('space-grotesk', 700, { lineH: 1.05 }), bf: body('ibm-plex-sans', 400, 1.42), lf: faceOf('ibm-plex-mono', 500, { ls: 0.08, upper: true }), nf: faceOf('space-grotesk', 700) };
    if (p.dark) return mkTh(c, '#123d6e', f, { ink: '#f1f7ff', acc: '#9fdcff', fill: '#dff2ff', onFill: '#123d6e' });
    const bg = mix('#ffffff', p.accent, 0.035);
    return mkTh(c, bg, f, { acc: read(p.accent, bg, 5.8) });
  },
  chrome(c, k, t, i, n) {
    gridLines(c, t);
    c.rect(3 * c.u, 3 * c.u, c.W - 6 * c.u, c.H - 6 * c.u, { t: 'none' }, 'Sheet border', { stroke: { c: t.line, w: 0.22 * c.u } });
    titleBlock(c, t, `Sheet ${pad2(i + 1)} / ${pad2(n)}`);
  },
  head(c, k, t, ds, i) {
    const u = c.u;
    const l = T(c, `Fig. ${pad2(i + 1)} — ${k.kicker ?? ''}`, 8 * u, 7 * u, c.W * 0.6, 2.4 * u, t.acc, { name: 'Figure label', face: t.lf, lines: 1 });
    const h = T(c, ds.h, 8 * u, bot(l) + 1 * u, c.W - 16 * u, 6.6 * u, t.ink, { name: 'Heading', face: t.hf, lines: 1 });
    return { x: 8 * u, y: bot(h) + 5 * u, w: c.W - 16 * u, h: c.H - 14.5 * u - (bot(h) + 5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const fill = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#ffffff';
    c.rect(x, y, w, h, fill, name, { stroke: { c: t.line, w: 0.18 * c.u } });
    corners(c, x, y, w, h, t.acc);
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u;
    gridLines(c, t);
    c.rect(3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Sheet border', { stroke: { c: t.line, w: 0.22 * u } });
    const fw = 46 * u, fh = 62 * u, fx = c.W - 16 * u - fw, fy = (c.H - fh) / 2;
    c.path(fx, fy, fw, fh, flaskLiquid(fw, fh, 0.6), withAlpha(t.fill, 0.55), 'Flask liquid');
    c.path(fx, fy, fw, fh, flaskD(fw, fh), { t: 'none' }, 'Flask outline', { stroke: { c: t.acc, w: 0.6 * u, join: 'round' } });
    for (const [bx, by, br] of [[0.45, 0.72, 1.4], [0.58, 0.8, 1], [0.5, 0.86, 0.8]] as [number, number, number][]) c.circle(fx + fw * bx, fy + fh * by, br * u, { t: 'none' }, 'Bubble', { stroke: { c: t.acc, w: 0.3 * u } });
    // dimension line
    const dx = fx - 6 * u;
    segs(c, [[[dx, fy], [dx, fy + fh]], [[dx - 1.4 * u, fy], [dx + 1.4 * u, fy]], [[dx - 1.4 * u, fy + fh], [dx + 1.4 * u, fy + fh]]], t.mut, 0.25 * u, 'Dimension line');
    corners(c, fx - 10 * u, fy - 4 * u, fw + 16 * u, fh + 8 * u, t.acc);
    vs(c, 9 * u, c.W - fw - 46 * u, 9 * u, c.H - 9 * u, [
      { s: k.kicker, size: 2.9 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 10 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      { s: k.sub, size: 3.7 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.2 },
      { s: who(k), size: 2.8 * u, color: t.ink, face: t.lf, name: 'Teacher', lines: 1, gap: 4 },
    ], { anchor: 'middle' });
  },
  end(c, k, t, ds, i, n) {
    const u = c.u;
    LAB.chrome(c, k, t, i, n, ds);
    vs(c, 20 * u, c.W - 40 * u, 10 * u, c.H - 16 * u, [
      { s: 'End of sheet', size: 2.6 * u, color: t.acc, face: t.lf, name: 'Label', lines: 1 },
      { s: ds.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2, gap: 1.6 },
      { s: ds.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 2.4 * u, color: t.ink, face: t.lf, name: 'Contact', lines: 1, gap: 3 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckLab = (c: Ctx, k: Copy) => deck(c, k, LAB);

/* ===================== Museum exhibit ===================== */
function frames(c: Ctx, t: Th) {
  const u = c.u;
  c.rect(3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Outer frame', { stroke: { c: t.acc, w: 0.35 * u } });
  c.rect(4.4 * u, 4.4 * u, c.W - 8.8 * u, c.H - 8.8 * u, { t: 'none' }, 'Inner frame', { stroke: { c: t.line, w: 0.14 * u } });
  const s = 1.8 * u;
  for (const [x, y] of [[4.4 * u, 4.4 * u], [c.W - 4.4 * u, 4.4 * u], [4.4 * u, c.H - 4.4 * u], [c.W - 4.4 * u, c.H - 4.4 * u]] as Pt[])
    c.path(x - s / 2, y - s / 2, s, s, poly([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]), t.acc, 'Corner ornament');
}
function ornament(c: Ctx, cx: number, y: number, w: number, t: Th) {
  const u = c.u, s = 1.4 * u;
  c.rect(cx - w / 2, y - 0.08 * u, w / 2 - s, 0.16 * u, t.acc, 'Ornament rule');
  c.rect(cx + s, y - 0.08 * u, w / 2 - s, 0.16 * u, t.acc, 'Ornament rule');
  return c.path(cx - s / 2, y - s / 2, s, s, poly([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]), t.acc, 'Ornament diamond');
}
const MUSEUM: Sys = {
  enter: 'rise', tr: 'dissolve',
  theme(c) {
    const p = c.pal;
    const bg = p.dark ? p.bg : mix(p.bg, '#efe2c4', 0.55);
    return mkTh(c, bg, { hf: faceOf('cormorant-garamond', 700, { lineH: 1.05 }), bf: body('eb-garamond', 400, 1.38), lf: faceOf('cinzel', 700, { ls: 0.16, upper: true }), nf: faceOf('cormorant-garamond', 700) });
  },
  chrome(c, k, t, i, n) {
    frames(c, t);
    T(c, `— ${i + 1} —`, c.W / 2 - 10 * c.u, c.H - 8.6 * c.u, 20 * c.u, 2.4 * c.u, t.mut, { name: 'Slide number', face: t.bf, align: 'center', lines: 1 });
  },
  head(c, k, t, ds, i) {
    const u = c.u;
    const l = T(c, `Room ${pad2(i + 1)}  ·  ${k.kicker ?? ''}`, 10 * u, 8 * u, c.W - 20 * u, 2.3 * u, t.acc, { name: 'Room label', face: t.lf, align: 'center', lines: 1 });
    const h = T(c, ds.h, 10 * u, bot(l) + 1 * u, c.W - 20 * u, 6.6 * u, t.ink, { name: 'Heading', face: t.hf, align: 'center', lines: 1 });
    const o = ornament(c, c.W / 2, bot(h) + 2 * u, 34 * u, t);
    return { x: 11 * u, y: bot(o) + 4 * u, w: c.W - 22 * u, h: c.H - 12.5 * u - (bot(o) + 4 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const u = c.u, fill = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#fffaf0';
    c.rect(x, y, w, h, fill, name, { stroke: { c: t.acc, w: 0.14 * u }, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 1.6 * u } });
    c.rect(x + 0.8 * u, y + 0.8 * u, w - 1.6 * u, h - 1.6 * u, { t: 'none' }, `${name} inner line`, { stroke: { c: mix(t.acc, fill, 0.55), w: 0.08 * u } });
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u;
    frames(c, t);
    const pw = c.W * 0.34, px = 10 * u, py = 9 * u, ph = c.H - 18 * u;
    c.rect(px - 1.4 * u, py - 1.4 * u, pw + 2.8 * u, ph + 2.8 * u, mix(t.acc, t.bg, 0.25), 'Picture frame', { radius: pw / 2 + 1.4 * u, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2.4 * u } });
    frame(c, px, py, pw, ph, 'arch', lab(k, 'photo', 'books'), { name: 'Exhibit photo' });
    const tx = px + pw + 9 * u, tw = c.W - tx - 10 * u;
    vs(c, tx, tw, 10 * u, c.H - 10 * u, [
      { s: lab(k, 'tag', 'Gallery guide'), size: 2.4 * u, color: t.acc, face: t.lf, name: 'Tag', lines: 1 },
      { s: k.kicker, size: 2.7 * u, color: t.mut, face: t.lf, name: 'Kicker', lines: 1, gap: 0.8 },
      { s: k.head, size: 11 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1.8 },
      (kk) => ornament(c, tx + 17 * u * kk, 0, 34 * u * kk, t),
      { s: k.sub, size: 3.8 * u, color: t.ink, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
      { s: who(k), size: 3 * u, color: t.mut, face: t.bf, name: 'Teacher', lines: 1, gap: 3, italic: true },
    ], { anchor: 'middle' });
  },
  end(c, k, t, ds) {
    const u = c.u;
    frames(c, t);
    vs(c, 20 * u, c.W - 40 * u, 10 * u, c.H - 10 * u, [
      { s: lab(k, 'tag', 'Gallery guide'), size: 2.4 * u, color: t.acc, face: t.lf, name: 'Tag', lines: 1 },
      { s: ds.h, size: 8.5 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2, gap: 1.6 },
      (kk) => ornament(c, c.W / 2, 0, 34 * u * kk, t),
      { s: ds.s, size: 3.3 * u, color: t.ink, face: t.bf, name: 'Closing note', lines: 3, gap: 2 },
      { s: [who(k), k.web].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.mut, face: t.bf, name: 'Contact', lines: 1, gap: 3 },
    ], { align: 'center', anchor: 'middle' });
  },
};
export const i5DeckMuseum = (c: Ctx, k: Copy) => deck(c, k, MUSEUM);

/* ===================== Textbook chapter ===================== */
const TEXT: Sys = {
  enter: 'pan', tr: 'push',
  theme(c) {
    const p = c.pal;
    return mkTh(c, p.dark ? '#ffffff' : mix(p.bg, '#ffffff', 0.7), { hf: faceOf('merriweather', 700, { lineH: 1.18 }), bf: body('source-sans-3', 400, 1.42), lf: faceOf('source-sans-3', 700, { ls: 0.12, upper: true }), nf: faceOf('merriweather', 900) }, p.dark ? { acc: p.bg, fill: p.bg, onFill: p.ink } : {});
  },
  chrome(c, k, t, i, n, ds) {
    const u = c.u, mw = 40 * u, soft = mix(t.fill, t.bg, 0.9);
    c.rect(0, 0, mw, c.H, soft, 'Margin column');
    c.rect(mw - 0.2 * u, 0, 0.4 * u, c.H, t.fill, 'Margin rule');
    const acc = read(t.acc, soft, 4.8), ink = read(t.ink, soft, 7), mut = read(t.mut, soft, 4.8);
    const num = T(c, `${lab(k, 'ch', '1')}.${i}`, 6 * u, 8 * u, mw - 10 * u, 7 * u, acc, { name: 'Section number', face: t.nf, lines: 1 });
    T(c, k.kicker, 6 * u, bot(num) + 1.2 * u, mw - 11 * u, 2.3 * u, mut, { name: 'Margin kicker', face: t.lf, lines: 2 });
    if (ds.m) {
      vs(c, 6 * u, mw - 11 * u, c.H * 0.45, c.H - 10 * u, [
        { s: 'Key idea', size: 2.3 * u, color: acc, face: t.lf, name: 'Margin label', lines: 1 },
        { s: ds.m, size: 2.6 * u, color: ink, face: t.bf, name: 'Margin note', gap: 1, lineH: 1.35 },
      ], { anchor: 'bottom' });
    }
    c.rect(48 * u, c.H - 7.4 * u, c.W - 56 * u, 0.14 * u, t.line, 'Footer rule');
    T(c, `Chapter ${lab(k, 'ch', '1')}  ·  ${k.head ?? ''}`, 48 * u, c.H - 6.2 * u, c.W * 0.5, 2.3 * u, t.mut, { name: 'Running footer', face: t.bf, lines: 1 });
    T(c, String(i + 1), c.W - 18 * u, c.H - 6.2 * u, 10 * u, 2.3 * u, t.mut, { name: 'Page number', face: t.bf, align: 'right', lines: 1 });
  },
  head(c, k, t, ds) {
    const u = c.u;
    const h = T(c, ds.h, 48 * u, 8.6 * u, c.W - 56 * u, 5.6 * u, t.ink, { name: 'Heading', face: t.hf, lines: 2 });
    return { x: 48 * u, y: bot(h) + 4.5 * u, w: c.W - 56 * u, h: c.H - 11 * u - (bot(h) + 4.5 * u) };
  },
  card(c, t, x, y, w, h, j, name) {
    const fill = mix(t.fill, t.bg, j % 2 ? 0.94 : 0.9);
    c.rect(x, y, w, h, fill, name, { radius: 0.6 * c.u });
    c.rect(x, y, 0.8 * c.u, h, t.fill, `${name} edge`);
    return inksOn(t, fill);
  },
  title(c, k, t) {
    const u = c.u, pw = c.W * 0.4;
    c.rect(0, 0, pw, c.H, t.fill, 'Chapter panel');
    vs(c, 6 * u, pw - 12 * u, 8 * u, c.H - 8 * u, [
      { s: 'Chapter', size: 3 * u, color: t.onFill, face: t.lf, name: 'Chapter label', lines: 1 },
      { s: pad2(Number(lab(k, 'ch', '1'))), size: 34 * u, color: t.onFill, face: t.nf, name: 'Chapter number', lines: 1, gap: 0.5, lineH: 1 },
    ], { anchor: 'middle', align: 'center' });
    const tx = pw + 9 * u, tw = c.W - tx - 9 * u;
    vs(c, tx, tw, 9 * u, c.H - 9 * u, [
      { s: k.kicker, size: 2.9 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 9.6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      (kk) => c.rect(tx, 0, 14 * u * kk, 0.6 * u, t.fill, 'Title rule'),
      { s: k.sub, size: 3.7 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
      { s: who(k), size: 2.9 * u, color: t.ink, face: t.bf, name: 'Teacher', lines: 1, gap: 4, weight: 700 },
    ], { anchor: 'middle' });
  },
  end(c, k, t, ds, i, n) {
    const u = c.u;
    TEXT.chrome(c, k, t, i, n, ds);
    vs(c, 52 * u, c.W - 62 * u, 10 * u, c.H - 12 * u, [
      { s: 'Chapter review', size: 2.6 * u, color: t.acc, face: t.lf, name: 'Label', lines: 1 },
      { s: ds.h, size: 7.4 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2, gap: 1.6 },
      { s: ds.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing note', lines: 4, gap: 2 },
      { s: k.web, size: 2.6 * u, color: t.ink, face: t.bf, name: 'Contact', lines: 1, gap: 3, weight: 700 },
    ], { anchor: 'middle' });
  },
};
export const i5DeckText = (c: Ctx, k: Copy) => deck(c, k, TEXT);

void isDark; void circ; void ({} as DS);
