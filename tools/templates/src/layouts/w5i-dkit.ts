/**
 * W5-I deck engine (NOT a layout module, never spread into LAYOUTS). A deck system (`Sys`) draws the chrome, heading,
 * cards, title and closing slides; the shared renderers here lay out the education slide kinds (objectives, concept,
 * vocabulary, steps, cycle, compare, quiz, stats, timeline, activity, recap). With labels.anim = '1' every page gets a
 * transition and staggered entrances that settle before 50 % of the page (static thumbnail = frame at 50 %).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { T, vs, vmid, bot, node, frame, faceOf, mix, contrast, read, onColor, E, an, timing, done, type Pt } from './w5i-kit.ts';

export { T, vs, vmid, bot, frame, faceOf, mix, contrast, read, onColor };
export type { Pt };

export type Kind = 'obj' | 'concept' | 'vocab' | 'steps' | 'cycle' | 'compare' | 'quiz' | 'stats' | 'timeline' | 'activity' | 'recap' | 'end';
/** One slide: kind, heading, sub/body, items, note (quiz answer / activity time), photo theme, icon, margin note. */
export interface DS { k: Kind; h: string; s?: string; i?: string[]; n?: string; p?: string; ic?: string; m?: string }
export interface Th {
  bg: string; ink: string; mut: string; acc: string; fill: string; onFill: string; line: string; dark: boolean;
  hf: Face; bf: Face; lf: Face; nf: Face;
}
export interface Inks { ink: string; mut: string; acc: string; bg: string }
export interface Ar { x: number; y: number; w: number; h: number }
export interface Sys {
  enter: string;
  tr: string;
  theme(c: Ctx, k: Copy): Th;
  /** Background + decoration of a content slide (i = page index, n = pages). */
  chrome(c: Ctx, k: Copy, t: Th, i: number, n: number, ds: DS): void;
  /** Heading of a content slide; returns the free content area. */
  head(c: Ctx, k: Copy, t: Th, ds: DS, i: number, n: number): Ar;
  /** Draws a card and returns the readable inks inside it. */
  card(c: Ctx, t: Th, x: number, y: number, w: number, h: number, j: number, name: string): Inks;
  title(c: Ctx, k: Copy, t: Th, n: number): void;
  end(c: Ctx, k: Copy, t: Th, ds: DS, i: number, n: number): void;
}

export const r2 = (v: number) => Math.round(v * 100) / 100;
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const sp = (s: string | undefined, sep = '|') => (s ?? '').split(sep).map((x) => x.trim());
export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Theme from a background and fixed faces (inks contrast-checked). */
export function mkTh(c: Ctx, bg: string, f: { hf: Face; bf: Face; lf: Face; nf: Face }, o: { ink?: string; acc?: string; fill?: string; onFill?: string } = {}): Th {
  const p = c.pal, dark = isDark(bg);
  const ink = read(o.ink ?? (contrast(p.ink, bg) >= 7 ? p.ink : dark ? '#f8fafc' : '#14161a'), bg, 7);
  const mut = read(mix(ink, bg, 0.28), bg, 4.8);
  const acc = read(o.acc ?? p.accent, bg, 4.8);
  const fill = o.fill ?? p.accent;
  const onFill = o.onFill && contrast(o.onFill, fill) >= 4.6 ? o.onFill : contrast(p.onAccent, fill) >= 4.6 ? p.onAccent : onColor(fill);
  return { bg, ink, mut, acc, fill, onFill, line: mix(ink, bg, 0.75), dark, ...f };
}
/** Card inks for a card colour. */
export function inksOn(t: Th, card: string): Inks {
  const ink = read(isDark(card) === t.dark ? t.ink : isDark(card) ? '#f8fafc' : '#14161a', card, 7);
  return { ink, mut: read(mix(ink, card, 0.3), card, 4.8), acc: read(t.acc, card, 4.8), bg: card };
}
export const body = (font: string, w = 400, lineH = 1.4): Face => faceOf(font, w, { lineH });

/* ---------------- renderers ---------------- */
const U = (c: Ctx) => c.u;
type Ren = (c: Ctx, t: Th, S: Sys, A: Ar, ds: DS, k: Copy) => void;

function iconCard(c: Ctx, t: Th, S: Sys, x: number, y: number, w: number, h: number, ic: string, j = 0) {
  const ink = S.card(c, t, x, y, w, h, j, 'Art card');
  const s = Math.min(w, h) * 0.5;
  c.icon(ic, x + (w - s) / 2, y + (h - s) / 2, s, ic.startsWith('noto:') ? '#000000' : ink.acc, 'Topic icon');
}

const obj: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = ds.i ?? [], n = Math.max(1, items.length);
  const artW = A.w * 0.3, lw = A.w - artW - 5 * u;
  const rowH = Math.min(A.h / n, 14 * u), y0 = A.y + (A.h - rowH * n) / 2;
  items.forEach((s, j) => {
    const cy = y0 + rowH * j + rowH / 2, d = Math.min(6 * u, rowH * 0.62);
    c.circle(A.x + d / 2, cy, d / 2, t.fill, 'Objective badge');
    c.icon('lucide:check', A.x + d * 0.22, cy - d * 0.28, d * 0.56, t.onFill, 'Objective tick');
    const tt = T(c, s, A.x + d + 2.6 * u, 0, lw - d - 2.6 * u, 3.9 * u, t.ink, { name: `Objective ${j + 1}`, face: t.bf, lines: 2, maxH: rowH * 0.92 });
    vmid(tt, cy);
  });
  const ah = Math.min(A.h, artW);
  iconCard(c, t, S, A.x + A.w - artW, A.y + (A.h - ah) / 2, artW, ah, ds.ic ?? 'lucide:target');
};

const concept: Ren = (c, t, S, A, ds) => {
  const u = U(c), lw = A.w * 0.52, rw = A.w * 0.42, rx = A.x + A.w - rw;
  vs(c, A.x, lw, A.y, A.y + A.h, [
    ds.s ? { s: ds.s, size: 3.8 * u, color: t.ink, face: t.bf, name: 'Body text', lineH: 1.45 } : null,
    ...(ds.i ?? []).map((s, j) => ({ s: `•  ${s}`, size: 3.4 * u, color: t.ink, face: t.bf, name: `Point ${j + 1}`, gap: j ? 1.2 : 2.6 })),
  ], { anchor: 'middle' });
  if (ds.p) {
    const ink = S.card(c, t, rx, A.y, rw, A.h, 1, 'Photo card');
    void ink;
    frame(c, rx + 1.6 * u, A.y + 1.6 * u, rw - 3.2 * u, A.h - 3.2 * u, 'rect', ds.p, { name: 'Photo frame' });
  } else iconCard(c, t, S, rx, A.y, rw, A.h, ds.ic ?? 'lucide:lightbulb', 1);
};

function grid(n: number, A: Ar, gap: number, maxH: number) {
  const cols = n <= 3 ? n : n === 4 ? 2 : 3, rows = Math.ceil(n / cols);
  const cw = (A.w - gap * (cols - 1)) / cols, ch = Math.min(maxH, (A.h - gap * (rows - 1)) / rows);
  const y0 = A.y + (A.h - (ch * rows + gap * (rows - 1))) / 2;
  return Array.from({ length: n }, (_, j) => ({ x: A.x + (j % cols) * (cw + gap), y: y0 + Math.floor(j / cols) * (ch + gap), w: cw, h: ch }));
}

const vocab: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = (ds.i ?? []).map((s) => sp(s));
  const cells = grid(items.length, A, 3 * u, items.length <= 3 ? 36 * u : 28 * u);
  items.forEach(([term, def], j) => {
    const g = cells[j]!, ink = S.card(c, t, g.x, g.y, g.w, g.h, j, 'Vocabulary card');
    const p = 2.6 * u;
    vs(c, g.x + p, g.w - 2 * p, g.y + p, g.y + g.h - p, [
      { s: term, size: 4.8 * u, color: ink.acc, face: t.hf, name: `Term ${j + 1}`, lines: 2 },
      { s: def, size: 3.4 * u, color: ink.ink, face: t.bf, name: `Definition ${j + 1}`, gap: 1.4, lineH: 1.4 },
    ], { anchor: 'middle' });
  });
};

const steps: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = (ds.i ?? []).map((s) => sp(s)), n = Math.max(1, items.length);
  const gap = 4 * u, cw = (A.w - gap * (n - 1)) / n, ch = Math.min(A.h, 40 * u), y = A.y + (A.h - ch) / 2;
  items.forEach(([ti, de], j) => {
    const x = A.x + j * (cw + gap), ink = S.card(c, t, x, y, cw, ch, j, 'Step card');
    const p = 2.4 * u, d = 6 * u;
    c.circle(x + p + d / 2, y + p + d / 2, d / 2, t.fill, 'Step badge');
    const nt = T(c, String(j + 1), x + p, 0, d, 3 * u, t.onFill, { name: 'Step number', face: t.nf, align: 'center', lines: 1 });
    vmid(nt, y + p + d / 2);
    vs(c, x + p, cw - 2 * p, y + p + d + 2 * u, y + ch - p, [
      { s: ti, size: 3.8 * u, color: ink.ink, face: t.hf, name: `Step ${j + 1} title`, lines: 2 },
      de ? { s: de, size: 3.1 * u, color: ink.mut, face: t.bf, name: `Step ${j + 1} detail`, gap: 1.0, lineH: 1.4 } : null,
    ]);
    if (j < n - 1) {
      const ax = x + cw + gap * 0.25, aw = gap * 0.5, ay = y + ch / 2;
      c.path(ax, ay - aw * 0.6, aw, aw * 1.2, `M0 0L${r2(aw)} ${r2(aw * 0.6)}L0 ${r2(aw * 1.2)}Z`, t.acc, 'Step arrow');
    }
  });
};

const cycle: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = (ds.i ?? []).slice(0, 4).map((s) => sp(s));
  const R = Math.min(A.h * 0.36, 24 * u), nw = 27 * u, nh = 10 * u;
  const cx = A.x + R + nw / 2 + 0.5 * u, cy = A.y + A.h / 2;
  c.circle(cx, cy, R, { t: 'none' }, 'Cycle ring', { stroke: { c: t.line, w: Math.max(3, 0.5 * u), dash: [1.6 * u, 1.2 * u] } });
  // arrowheads (clockwise) between nodes
  for (const a of [-45, 45, 135, 225]) {
    const rad = (a * Math.PI) / 180, px = cx + Math.cos(rad) * R, py = cy + Math.sin(rad) * R, s = 2.6 * u;
    const tx = -Math.sin(rad), ty = Math.cos(rad); // tangent (clockwise)
    const nx = Math.cos(rad), ny = Math.sin(rad);
    const P: Pt[] = [[px + tx * s, py + ty * s], [px - tx * s * 0.6 + nx * s * 0.8, py - ty * s * 0.6 + ny * s * 0.8], [px - tx * s * 0.6 - nx * s * 0.8, py - ty * s * 0.6 - ny * s * 0.8]];
    const x0 = Math.min(...P.map((q) => q[0])), y0 = Math.min(...P.map((q) => q[1]));
    c.path(x0, y0, 2 * s, 2 * s, P.map((q, i) => `${i ? 'L' : 'M'}${r2(q[0] - x0)} ${r2(q[1] - y0)}`).join('') + 'Z', t.acc, 'Cycle arrow');
  }
  if (ds.ic) { const s = R * 0.7; c.icon(ds.ic, cx - s / 2, cy - s / 2, s, ds.ic.startsWith('noto:') ? '#000000' : t.acc, 'Cycle icon'); }
  const pos: Pt[] = [[cx, cy - R], [cx + R, cy], [cx, cy + R], [cx - R, cy]];
  items.forEach(([l], j) => {
    const [px, py] = pos[j]!;
    node(c, px - nw / 2, py - nh / 2, nw, nh, j % 2 ? mix(t.fill, t.bg, 0.0) : t.fill, l ?? '', 3.0 * u, { shape: 'pill', face: t.hf, color: t.onFill, name: `Stage ${j + 1}`, lines: 1 });
  });
  const rx = cx + R + nw / 2 + 6 * u, rw = A.x + A.w - rx;
  vs(c, rx, rw, A.y, A.y + A.h, [
    ds.s ? { s: ds.s, size: 3.4 * u, color: t.ink, face: t.bf, name: 'Cycle caption', lineH: 1.4 } : null,
    ...items.filter((x) => x[1]).map(([l, d], j) => ({ s: `${j + 1}. ${l}: ${d}`, size: 2.9 * u, color: t.ink, face: t.bf, name: `Stage ${j + 1} detail`, gap: j ? 1.2 : 2.4, lineH: 1.35 })),
  ], { anchor: 'middle' });
};

const compare: Ren = (c, t, S, A, ds) => {
  const u = U(c), cols = (ds.i ?? []).slice(0, 2).map((s) => sp(s));
  const gap = 9 * u, cw = (A.w - gap) / 2, ch = Math.min(A.h, 46 * u), cy0 = A.y + (A.h - ch) / 2;
  cols.forEach(([ti, li], j) => {
    const x = A.x + j * (cw + gap), ink = S.card(c, t, x, cy0, cw, ch, j, 'Compare card');
    const bh = 9 * u;
    c.rect(x + 2 * u, cy0 + 2 * u, cw - 4 * u, bh, t.fill, 'Compare title band', { radius: 1 * u });
    const tt = T(c, ti, x + 4 * u, 0, cw - 8 * u, 3.6 * u, t.onFill, { name: `Column ${j + 1} title`, face: t.hf, lines: 1, align: 'center' });
    vmid(tt, cy0 + 2 * u + bh / 2);
    vs(c, x + 4 * u, cw - 8 * u, cy0 + bh + 5 * u, cy0 + ch - 3 * u, sp(li, ';').filter(Boolean).map((s, i) => ({ s: `•  ${s}`, size: 3.5 * u, color: ink.ink, face: t.bf, name: `Column ${j + 1} point ${i + 1}`, gap: 1.6, lineH: 1.35 })), { anchor: 'top' });
  });
  const d = 7 * u, vx = A.x + cw + gap / 2;
  c.circle(vx, A.y + A.h / 2, d / 2, t.fill, 'VS badge');
  const vt = T(c, 'vs', vx - d / 2, 0, d, 2.6 * u, t.onFill, { name: 'VS', face: t.hf, align: 'center', lines: 1 });
  vmid(vt, A.y + A.h / 2);
};

const quiz: Ren = (c, t, S, A, ds) => {
  const u = U(c), opts = (ds.i ?? []).slice(0, 4);
  const q = T(c, ds.s ?? '', A.x, A.y, A.w, 4.4 * u, t.ink, { name: 'Question', face: t.hf, lines: 2 });
  const y0 = bot(q) + 3.5 * u, ansH = ds.n ? 4.5 * u : 0;
  const cells = grid(opts.length, { x: A.x, y: y0, w: A.w, h: A.y + A.h - y0 - ansH }, 3 * u, 20 * u);
  opts.forEach((o, j) => {
    const g = cells[j]!, ink = S.card(c, t, g.x, g.y, g.w, g.h, j, 'Answer card');
    const d = Math.min(6.4 * u, g.h * 0.6), cx = g.x + 2.4 * u + d / 2, cy = g.y + g.h / 2;
    c.circle(cx, cy, d / 2, t.fill, 'Option badge');
    const lt = T(c, 'ABCD'[j]!, cx - d / 2, 0, d, 3 * u, t.onFill, { name: 'Option letter', face: t.nf, align: 'center', lines: 1 });
    vmid(lt, cy);
    const ot = T(c, o, cx + d / 2 + 2.4 * u, 0, g.w - d - 7.2 * u, 3.3 * u, ink.ink, { name: `Option ${'ABCD'[j]}`, face: t.bf, lines: 2, maxH: g.h * 0.9 });
    vmid(ot, cy);
  });
  if (ds.n) T(c, `Answer: ${ds.n}`, A.x + A.w * 0.5, A.y + A.h - 3.2 * u, A.w * 0.5, 2.3 * u, t.mut, { name: 'Answer key', face: t.bf, align: 'right', lines: 1 });
};

const stats: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = (ds.i ?? []).map((s) => sp(s));
  const capH = ds.s ? 6 * u : 0;
  const cells = grid(items.length, { ...A, h: A.h - capH }, 3.5 * u, 36 * u);
  items.forEach(([v, l], j) => {
    const g = cells[j]!, ink = S.card(c, t, g.x, g.y, g.w, g.h, j, 'Fact card');
    vs(c, g.x + 3 * u, g.w - 6 * u, g.y + 2.5 * u, g.y + g.h - 2.5 * u, [
      { s: v, size: 10 * u, color: ink.acc, face: t.nf, name: `Fact ${j + 1} value`, lines: 1 },
      { s: l, size: 3.3 * u, color: ink.ink, face: t.bf, name: `Fact ${j + 1} label`, gap: 1.2, lineH: 1.35 },
    ], { anchor: 'middle', align: 'center' });
  });
  if (ds.s) T(c, ds.s, A.x, A.y + A.h - 3.6 * u, A.w, 2.4 * u, t.mut, { name: 'Facts caption', face: t.bf, align: 'center', lines: 1 });
};

const timeline: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = (ds.i ?? []).map((s) => sp(s)), n = Math.max(1, items.length);
  const ly = A.y + A.h * 0.42, cw = A.w / n;
  c.rect(A.x, ly - 0.3 * u, A.w, 0.6 * u, t.line, 'Timeline line', { radius: 0.3 * u });
  items.forEach(([d, e], j) => {
    const cx = A.x + cw * j + cw / 2;
    c.circle(cx, ly, 2.2 * u, t.bg, 'Timeline dot ring');
    c.circle(cx, ly, 1.5 * u, t.fill, 'Timeline dot');
    const dt = T(c, d, cx - cw / 2 + 1 * u, 0, cw - 2 * u, 4 * u, t.acc, { name: `Date ${j + 1}`, face: t.hf, align: 'center', lines: 2 });
    dt.y = r2(ly - 4 * u - dt.h);
    const ink = S.card(c, t, cx - cw / 2 + 1.2 * u, ly + 4 * u, cw - 2.4 * u, Math.min(26 * u, A.y + A.h - ly - 4 * u), j, 'Event card');
    T(c, e, cx - cw / 2 + 3 * u, ly + 6.5 * u, cw - 6 * u, 3.2 * u, ink.ink, { name: `Event ${j + 1}`, face: t.bf, align: 'center', lines: 5, maxH: Math.min(26 * u, A.y + A.h - ly - 4 * u) - 5 * u, lineH: 1.35 });
  });
};

const activity: Ren = (c, t, S, A, ds) => {
  const u = U(c), lw = A.w * 0.32;
  const ink = S.card(c, t, A.x, A.y, lw, A.h, 0, 'Activity card');
  const R = Math.min(lw * 0.3, A.h * 0.26), cx = A.x + lw / 2, cy = A.y + A.h * 0.42;
  c.circle(cx, cy, R, { t: 'none' }, 'Timer ring', { stroke: { c: t.fill, w: Math.max(4, 1.1 * u) } });
  c.path(cx - R, cy - R, 2 * R, 2 * R, `M${r2(R)} 0A${r2(R)} ${r2(R)} 0 0 1 ${r2(2 * R)} ${r2(R)}L${r2(R)} ${r2(R)}Z`, t.fill, 'Timer wedge', { opacity: 0.35 });
  const tt = T(c, ds.n ?? '10 min', cx - R, 0, 2 * R, 4.4 * u, ink.ink, { name: 'Activity time', face: t.nf, align: 'center', lines: 1 });
  vmid(tt, cy);
  T(c, 'Activity', A.x + 2 * u, cy + R + 3 * u, lw - 4 * u, 2.6 * u, ink.acc, { name: 'Activity label', face: t.lf, align: 'center', lines: 1 });
  const rx = A.x + lw + 5 * u, rw = A.w - lw - 5 * u;
  vs(c, rx, rw, A.y, A.y + A.h, [
    ds.s ? { s: ds.s, size: 3.4 * u, color: t.ink, face: t.bf, name: 'Activity brief', lineH: 1.4 } : null,
    ...(ds.i ?? []).map((s, j) => ({ s: `${j + 1}.  ${s}`, size: 3.3 * u, color: t.ink, face: t.bf, name: `Activity step ${j + 1}`, gap: j ? 1.4 : 2.6, lineH: 1.35 })),
  ], { anchor: 'middle' });
};

const recap: Ren = (c, t, S, A, ds) => {
  const u = U(c), items = ds.i ?? [];
  const cols = items.length > 3 ? 2 : 1, rows = Math.ceil(items.length / cols), gap = 2.6 * u;
  const cw = (A.w - gap * (cols - 1)) / cols, ch = Math.min(16 * u, (A.h - gap * (rows - 1)) / rows);
  const y0 = A.y + (A.h - (ch * rows + gap * (rows - 1))) / 2;
  items.forEach((s, j) => {
    const x = A.x + (j % cols) * (cw + gap), y = y0 + Math.floor(j / cols) * (ch + gap);
    const ink = S.card(c, t, x, y, cw, ch, j, 'Recap card');
    const d = Math.min(5 * u, ch * 0.5);
    c.circle(x + 2.4 * u + d / 2, y + ch / 2, d / 2, t.fill, 'Recap badge');
    c.icon('lucide:check', x + 2.4 * u + d * 0.22, y + ch / 2 - d * 0.28, d * 0.56, t.onFill, 'Recap tick');
    const tt = T(c, s, x + d + 5 * u, 0, cw - d - 7.4 * u, 3.6 * u, ink.ink, { name: `Key point ${j + 1}`, face: t.bf, lines: 2, maxH: ch * 0.9 });
    vmid(tt, y + ch / 2);
  });
};

const R: Record<Exclude<Kind, 'end'>, Ren> = { obj, concept, vocab, steps, cycle, compare, quiz, stats, timeline, activity, recap };

/* ---------------- animation ---------------- */
function animate(c: Ctx, chromeN: number, S: Sys, first: boolean) {
  const objs = c.page.objects, u = c.u;
  const covers = (o: Obj) => o.w >= c.W * 0.9 && o.h >= c.H * 0.9;
  const content = objs.slice(chromeN).filter((o) => !covers(o));
  const D = Math.min(9000, Math.max(6000, 5200 + content.length * 70));
  timing(c, D, first ? undefined : { type: S.tr, ms: 700 });
  objs.slice(0, chromeN).forEach((o) => { if (!covers(o)) an(o, E('fade', 0, 500)); });
  const ord = content.map((o) => ({ o, key: Math.floor(o.y / (5 * u)) * 100000 + o.x })).sort((a, b) => a.key - b.key);
  const ms = 650, start = first ? 300 : 650, last = D / 2 - ms - 80;
  const step = ord.length > 1 ? Math.min(160, (last - start) / (ord.length - 1)) : 0;
  ord.forEach(({ o }, j) => {
    const type = o.type === 'text' && j < 2 ? 'rise' : S.enter;
    an(o, E(type, start + j * step, ms));
  });
}

/** Build a deck: title page (copy head/sub/kicker/name/brand), then copy.slides (DS[] cast). */
export function deck(c: Ctx, k: Copy, S: Sys) {
  const slides = (k.slides ?? []) as unknown as DS[];
  const anim = lab(k, 'anim') === '1';
  const t = S.theme(c, k);
  const n = slides.length + 1;
  c.bg(t.bg);
  S.title(c, k, t, n);
  if (anim) animate(c, 0, S, true);
  slides.forEach((ds, j) => {
    const i = j + 1;
    c.newPage(undefined, t.bg);
    let chromeN = 0;
    if (ds.k === 'end') S.end(c, k, t, ds, i, n);
    else {
      S.chrome(c, k, t, i, n, ds);
      chromeN = c.page.objects.length;
      const A = S.head(c, k, t, ds, i, n);
      R[ds.k](c, t, S, A, ds, k);
    }
    if (anim) animate(c, chromeN, S, false);
  });
  if (anim) done(c);
}
