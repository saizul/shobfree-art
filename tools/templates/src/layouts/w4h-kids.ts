/**
 * W4-H kids' worksheets (A4 portrait, printable). Ten original compositions:
 *   h4WsLetter (letter of the day: big outline letter, trace rows, circle the pictures), h4WsNumber (number of the day:
 *   ten-frame, count & circle, write it), h4WsMaze (generated maze), h4WsWordSearch (generated grid + picture word list),
 *   h4WsDots (dot-to-dot), h4WsColorNumber (colour-by-number pixel picture + key), h4WsShapes (trace shapes),
 *   h4WsPattern (what comes next), h4WsSums (picture addition with number line), h4WsCount (count, tally and graph).
 * Copy: head (title), sub (instruction), kicker (subject · level), brand (school/site), labels.*, items, icons.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as H from './w4h-kit.ts';

const { pp, disc, withAlpha, mix, onColor, rectP, T, cell, vc } = H;
type Ink = H.Ink;

/* ---------------- shared ---------------- */
const kidFace = (k: Copy) => H.faceOf(k.labels?.tf ?? 'nunito', 800, { lineH: 1 });
/** Name / date fields on one row. */
function nameDate(c: Ctx, I: Ink, x: number, y: number, w: number, size: number, more = 'Date') {
  const u = c.u;
  const a = T(c, 'Name', x, y, 12 * u, size, I.muted, 'Name label', { role: 'label', lines: 1 });
  c.hug(a);
  c.rect(a.x + a.w + 1.2 * u, y + a.h * 0.95, w * 0.56 - a.w - 2 * u, 0.12 * u, I.line, 'Name line');
  const b = T(c, more, x + w * 0.62, y, 12 * u, size, I.muted, 'Date label', { role: 'label', lines: 1 });
  c.hug(b);
  c.rect(b.x + b.w + 1.2 * u, y + b.h * 0.95, x + w - b.x - b.w - 1.2 * u, 0.12 * u, I.line, 'Date line');
  return y + a.h + 0.6 * u;
}
type HS = 'band' | 'pill' | 'ruler' | 'tab' | 'cloud';
/** Worksheet header in one of five styles. Returns bottom y. */
function head(c: Ctx, k: Copy, I: Ink, style: HS): number {
  const { W, u } = c, M = 7 * u;
  let y = M;
  const icon = k.icon;
  if (style === 'band') {
    c.rect(0, 0, W, 17 * u, I.band, 'Header band');
    c.path(0, 13 * u, W, 6 * u, H.scallops(W, 6 * u, 18), I.band, 'Header scallops');
    if (icon) { c.circle(W - M - 6.5 * u, 8.5 * u, 6.5 * u, '#ffffff', 'Icon badge'); c.icon(icon, W - M - 11 * u, 4 * u, 9 * u, I.ink, 'Header icon'); }
    T(c, k.kicker, M, 3.6 * u, W * 0.6, 1.6 * u, I.onBand, 'Kicker', { role: 'label', lines: 1 });
    T(c, k.head, M, 6.2 * u, W - 2 * M - 16 * u, 4.6 * u, I.onBand, 'Title', { role: 'head', lines: 1 });
    y = 22 * u;
  } else if (style === 'pill') {
    T(c, k.kicker, M, M - 1 * u, W * 0.5, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
    const [, t] = H.pill(c, k.head ?? '', { x: M, y: M + 2 * u, size: 4 * u, bg: I.band, color: I.onBand, role: 'head', name: 'Title', maxW: W - 2 * M - 18 * u, padX: 3 * u, padY: 1.2 * u });
    if (icon) c.icon(icon, W - M - 12 * u, M - 1 * u, 12 * u, I.ink, 'Header icon');
    y = t.y + t.h + 4.4 * u;
  } else if (style === 'ruler') {
    c.rect(0, 0, W, 5 * u, I.soft2, 'Ruler band');
    c.path(0, 0, W, 5 * u, H.rulerD(W, 5 * u, 1.6 * u), withAlpha(I.ink, 0.45), 'Ruler ticks');
    const t = T(c, k.head, M, 9 * u, W - 2 * M - 14 * u, 5 * u, I.ink, 'Title', { role: 'head', lines: 1 });
    T(c, k.kicker, M, t.y + t.h + 0.8 * u, W * 0.6, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
    if (icon) c.icon(icon, W - M - 12 * u, 8 * u, 12 * u, I.ink, 'Header icon');
    y = t.y + t.h + 5 * u;
  } else if (style === 'tab') {
    c.rect(M, M, W - 2 * M, 12 * u, I.soft, 'Title card', { radius: 2.4 * u });
    c.rect(M, M, 3 * u, 12 * u, I.band, 'Title tab', { radius: 1.2 * u });
    T(c, k.kicker, M + 6 * u, M + 2 * u, W * 0.6, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
    T(c, k.head, M + 6 * u, M + 4.6 * u, W - 2 * M - 22 * u, 4.4 * u, I.ink, 'Title', { role: 'head', lines: 1 });
    if (icon) c.icon(icon, W - M - 13 * u, M + 1.5 * u, 9 * u, I.ink, 'Header icon');
    y = M + 16 * u;
  } else {
    let bumps = '';
    for (let x = 0, i = 0; x < W + 6 * u; x += 9 * u, i++) bumps += disc(x, 15.5 * u, (i % 2 ? 4.2 : 5.6) * u, 24);
    c.path(0, 0, W, 21.5 * u, bumps, I.soft2, 'Header clouds');
    c.rect(0, 0, W, 16 * u, I.soft2, 'Header wash');
    if (icon) c.icon(icon, M, 4 * u, 12 * u, I.ink, 'Header icon');
    const x0 = icon ? M + 15 * u : M;
    T(c, k.kicker, x0, 4.4 * u, W * 0.6, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
    T(c, k.head, x0, 7 * u, W - x0 - M, 4.6 * u, I.ink, 'Title', { role: 'head', lines: 1 });
    y = 22 * u;
  }
  y = nameDate(c, I, M, y, W - 2 * M, 1.6 * u, k.labels?.field2 ?? 'Date') + 2.4 * u;
  if (k.sub) { const s = T(c, k.sub, M, y, W - 2 * M, 1.9 * u, I.ink, 'Instructions', { lines: 2 }); y = s.y + s.h + 3 * u; }
  return y;
}
/** Footer line: brand + small stars to colour for effort. */
function foot(c: Ctx, k: Copy, I: Ink, stars = true) {
  const { W, H: Hh, u } = c, M = 7 * u;
  c.rect(M, Hh - 7.5 * u, W - 2 * M, 0.12 * u, I.line, 'Footer rule');
  T(c, k.brand ?? 'Printable worksheet', M, Hh - 6 * u, W * 0.55, 1.4 * u, I.muted, 'Footer', { lines: 1 });
  if (stars) {
    T(c, 'My effort', W - M - 34 * u, Hh - 6 * u, 13 * u, 1.4 * u, I.muted, 'Effort label', { role: 'label', lines: 1, align: 'right' });
    let d = '';
    for (let i = 0; i < 5; i++) d += pp(H.starPts(W - M - 18 * u + i * 4 * u, Hh - 5 * u, 1.6 * u, 5, 0.45));
    c.path(0, 0, W, Hh, d, { t: 'none' } as never, 'Effort stars', { stroke: { c: I.acc, w: 0.18 * u, join: 'round' } });
  }
}
/** Hollow dashed tracing text. */
function trace(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, k: Copy, name = 'Trace letters', align: TextObj['align'] = 'left') {
  const w0 = w * 0.84, x0 = align === "center" ? x + (w - w0) / 2 : x;
  const t = c.text(s, { x: x0, y, w: w0, size, face: kidFace(k), color: col, align, name, maxLines: 1, minSize: c.minFont });
  t.hollow = true;
  t.stroke = { c: col, w: Math.max(3, size * 0.035), dash: [size * 0.07, size * 0.06], cap: 'round' };
  c.fit(t, undefined, 1);
  t.x = Math.round(x * 100) / 100; t.w = Math.round(w * 100) / 100; c.remeasure(t);
  return t;
}
/** Picture card: rounded tile + icon (+ optional word). */
function pic(c: Ctx, ref: string, x: number, y: number, s: number, I: Ink, word?: string, fill?: string): Obj[] {
  const u = c.u, out: Obj[] = [];
  out.push(c.rect(x, y, s, s, fill ?? I.soft, 'Picture tile', { radius: s * 0.16 }));
  out.push(c.icon(ref, x + s * 0.17, y + s * (word ? 0.1 : 0.17), s * (word ? 0.58 : 0.66), I.ink, 'Picture'));
  if (word) out.push(T(c, word, x + 0.5 * u, y + s * 0.72, s - u, Math.min(s * 0.15, 2.4 * u), I.ink, 'Picture word', { align: 'center', lines: 1, role: 'head' }));
  return out;
}

/* ================= W1. Letter of the day ================= */
export function h4WsLetter(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'band');
  const L = (k.labels?.letter ?? 'A').toUpperCase(), l = L.toLowerCase();
  // big letter block
  const bw = W * 0.42, bh = 33 * u;
  c.rect(M, y, bw, bh, I.soft2, 'Letter card', { radius: 3 * u });
  const big = trace(c, `${L}${l}`, M, y + 4 * u, bw, 26 * u, I.ink, k, 'Big letter', 'center');
  big.stroke = { c: I.ink, w: 0.4 * u, dash: [1.4 * u, 1 * u], cap: 'round' };
  void 0;
  vc(big, y + bh / 2);
  // starting pictures
  const pics = (k.items ?? []).slice(0, 3);
  const px = M + bw + 4 * u, pw = W - M - px, ps = Math.min((bh - 2 * 2 * u) / 3, 12 * u);
  pics.forEach((p, i) => {
    const [ref, word] = H.parts(p);
    const yy = y + i * (ps + 2 * u) + (bh - 3 * ps - 4 * u) / 2;
    pic(c, ref!, px, yy, ps, I);
    const wt = T(c, word, px + ps + 3 * u, yy, pw - ps - 3 * u, 4.2 * u, I.ink, 'Picture word', { face: kidFace(k), lines: 1 });
    vc(wt, yy + ps / 2);
    // colour the first letter
    if (word) wt.runs = [{ text: word[0]!, fill: I.acc } as never, { text: word.slice(1) }];
  });
  y += bh + 5 * u;
  // trace rows
  T(c, 'Trace, then write your own.', M, y, W - 2 * M, 1.9 * u, I.muted, 'Row instruction', { role: 'label', lines: 1 });
  y += 4 * u;
  const gh = 8 * u;
  for (let r = 0; r < 3; r++) {
    H.handGuide(c, M, y, W - 2 * M, gh, I.line, withAlpha(I.acc, 0.7));
    const s = r === 0 ? `${L} ${L} ${L} ${L} ${L} ${L}` : r === 1 ? `${l} ${l} ${l} ${l} ${l} ${l} ${l}` : `${L}${l}  ${L}${l}  ${L}${l}`;
    const t = trace(c, s, M + 2 * u, y, (W - 2 * M) * (r === 2 ? 0.5 : 0.9), gh * 1.02, mix(I.ink, '#ffffff', 0.35), k);
    t.y = y + gh - t.h * 0.86;
    c.overlapOk.add(t.id);
    y += gh + 4.2 * u;
  }
  // circle the pictures
  const opts = (k.icons ?? []).slice(0, 6);
  if (opts.length) {
    T(c, k.labels?.task ?? `Circle the pictures that start with ${L}.`, M, y, W - 2 * M, 2.2 * u, I.ink, 'Task', { role: 'head', lines: 1 });
    y += 5 * u;
    const n = opts.length, gap = 2.6 * u, s = Math.min((W - 2 * M - (n - 1) * gap) / n, Hh - 11 * u - y);
    opts.forEach((ref, i) => pic(c, ref, M + i * (s + gap) + (W - 2 * M - n * s - (n - 1) * gap) / 2, y, s, I, undefined, '#ffffff').forEach((o, j) => { if (j === 0 && o.type === 'shape') o.stroke = { c: I.line, w: 0.15 * u }; }));
  }
  foot(c, k, I);
}

/* ================= W2. Number of the day ================= */
export function h4WsNumber(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'cloud');
  const n = Math.max(1, Math.min(10, Number(k.labels?.n ?? 5)));
  const word = k.labels?.word ?? '';
  // number + word
  const bw = 36 * u;
  c.circle(M + bw / 2, y + bw / 2, bw / 2, I.soft2, 'Number circle');
  const big = trace(c, String(n), M, y, bw, 26 * u, I.ink, k, 'Big number', 'center');
  big.stroke = { c: I.ink, w: 0.4 * u, dash: [1.4 * u, 1 * u], cap: 'round' };
  void 0;
  vc(big, y + bw / 2);
  const x2 = M + bw + 5 * u;
  T(c, 'Trace the word', x2, y + 2 * u, W - x2 - M, 1.7 * u, I.muted, 'Word label', { role: 'label', lines: 1 });
  H.handGuide(c, x2, y + 7 * u, W - x2 - M, 9 * u, I.line, withAlpha(I.acc, 0.7));
  const wt = trace(c, word, x2 + 2 * u, y + 7 * u, W - x2 - M - 4 * u, 9.2 * u, mix(I.ink, '#ffffff', 0.35), k, 'Number word');
  wt.y = y + 16 * u - wt.h * 0.86;
  c.overlapOk.add(wt.id);
  T(c, 'Write it', x2, y + 21 * u, W - x2 - M, 1.7 * u, I.muted, 'Write label', { role: 'label', lines: 1 });
  H.handGuide(c, x2, y + 25 * u, W - x2 - M, 9 * u, I.line, withAlpha(I.acc, 0.7));
  y += bw + 6 * u;
  // ten frame
  T(c, `Colour ${n} ${n === 1 ? 'box' : 'boxes'} in the ten-frame.`, M, y, W - 2 * M, 2.2 * u, I.ink, 'Task 1', { role: 'head', lines: 1 });
  y += 5 * u;
  const cs = Math.min((W - 2 * M) / 5, 11 * u), fx = (W - 5 * cs) / 2;
  c.rect(fx, y, 5 * cs, 2 * cs, '#ffffff', 'Ten frame', { stroke: { c: I.ink, w: 0.3 * u }, radius: 1 * u });
  let g = '';
  for (let i = 1; i < 5; i++) g += pp(rectP(i * cs - 0.08 * u, 0, 0.16 * u, 2 * cs));
  g += pp(rectP(0, cs - 0.08 * u, 5 * cs, 0.16 * u));
  c.path(fx, y, 5 * cs, 2 * cs, g, I.ink, 'Ten frame lines');
  y += 2 * cs + 5 * u;
  // count and circle
  T(c, `Circle the group with ${n}.`, M, y, W - 2 * M, 2.2 * u, I.ink, 'Task 2', { role: 'head', lines: 1 });
  y += 5 * u;
  const groups = [n, Math.max(1, n - 2 > 0 ? n - 2 : n + 2), Math.min(10, n + 1)].sort(() => c.r() - 0.5);
  const gw = (W - 2 * M - 2 * 3 * u) / 3, gh = Math.min(Hh - 12 * u - y, 30 * u);
  groups.forEach((cnt, i) => {
    const gx = M + i * (gw + 3 * u);
    H.dashBox(c, gx, y, gw, gh, I.line, 2.4 * u, 'Group box');
    const per = cnt > 6 ? 4 : 3, s = Math.min((gw - 4 * u) / per, (gh - 4 * u) / Math.ceil(cnt / per));
    for (let j = 0; j < cnt; j++) c.icon(k.icon ?? 'noto:red-apple', gx + 2 * u + (j % per) * s + s * 0.08, y + 2 * u + Math.floor(j / per) * s + s * 0.08, s * 0.84, I.ink, 'Counter');
  });
  foot(c, k, I);
}

/* ================= W3. Maze ================= */
export function h4WsMaze(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const y = head(c, k, I, 'pill');
  const cols = Number(k.labels?.cols ?? 10), rows = Number(k.labels?.rows ?? 12);
  const aw = W - 2 * M - 8 * u, ah = Hh - y - 26 * u;
  const cell0 = Math.min(aw / cols, ah / rows), mw = cell0 * cols, mh = cell0 * rows;
  const mx = (W - mw) / 2, my = y + 9 * u;
  c.rect(mx - 2 * u, my - 2 * u, mw + 4 * u, mh + 4 * u, I.soft, 'Maze backing', { radius: 3 * u });
  c.path(mx, my, mw, mh, H.mazeD(cols, rows, mw, mh, Math.max(0.35 * u, cell0 * 0.07), c.r), I.ink, 'Maze walls');
  // start + finish
  const fs = Math.min(cell0 * 1.6, 13 * u);
  c.icon(k.labels?.from ?? 'noto:honeybee', mx + cell0 / 2 - fs / 2, my - fs - 1 * u, fs, I.ink, 'Start picture');
  c.icon(k.labels?.to ?? 'noto:sunflower', mx + mw - cell0 / 2 - fs / 2, my + mh + 1 * u, fs, I.ink, 'Finish picture');
  const st = T(c, 'Start', mx + cell0 / 2 + fs * 0.6, my - fs * 0.7, 20 * u, 2 * u, I.accT, 'Start label', { role: 'label', lines: 1 });
  void st;
  T(c, 'Finish', mx + mw - cell0 / 2 - fs * 0.6 - 20 * u, my + mh + fs * 0.4, 20 * u, 2 * u, I.accT, 'Finish label', { role: 'label', lines: 1, align: 'right' });
  foot(c, k, I);
}

/* ================= W4. Word search ================= */
export function h4WsWordSearch(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'tab');
  const words = (k.items ?? []).map((s) => H.parts(s));
  const n = Number(k.labels?.n ?? 10);
  const grid = H.wordSearch(words.map((w) => w[1] ?? w[0]!), n, c.r, k.labels?.diag !== '0');
  const gw = Math.min(W - 2 * M, Hh - y - 46 * u), cs = gw / n, gx = (W - gw) / 2;
  c.rect(gx - 1.5 * u, y - 1.5 * u, gw + 3 * u, gw + 3 * u, '#ffffff', 'Grid card', { radius: 2 * u, stroke: { c: I.band, w: 0.4 * u } });
  let g = '';
  for (let i = 1; i < n; i++) g += pp(rectP(i * cs - 0.05 * u, 0, 0.1 * u, gw)) + pp(rectP(0, i * cs - 0.05 * u, gw, 0.1 * u));
  c.path(gx, y, gw, gw, g, I.line, 'Grid lines');
  grid.forEach((row, r) => row.forEach((ch, i) => cell(c, ch, gx + i * cs, y + r * cs, cs, cs, cs * 0.52, I.ink, 'Grid letter', { face: kidFace(k), align: 'center', lines: 1 })));
  y += gw + 5 * u;
  T(c, 'Find these words', M, y, W - 2 * M, 2.2 * u, I.ink, 'Word list title', { role: 'head', lines: 1 });
  y += 5 * u;
  const cols = 4, cw = (W - 2 * M) / cols, rh = Math.min(9 * u, (Hh - 10 * u - y) / Math.ceil(words.length / cols));
  words.forEach(([ref, w], i) => {
    const x = M + (i % cols) * cw, yy = y + Math.floor(i / cols) * rh;
    H.box(c, x, yy + rh * 0.3, 2.2 * u, 2.2 * u, I.line, 0.5 * u, 'Tick box');
    if (ref?.includes(':')) c.icon(ref, x + 3.4 * u, yy + rh * 0.12, rh * 0.62, I.ink, 'Word picture');
    cell(c, (w ?? ref ?? '').toUpperCase(), x + (ref?.includes(':') ? 4.4 * u + rh * 0.62 : 3.6 * u), yy, cw - 10 * u, rh * 0.86, 2 * u, I.ink, 'Word', { role: 'head', lines: 1 });
  });
  foot(c, k, I);
}

/* ================= W5. Dot to dot ================= */
export function h4WsDots(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const y = head(c, k, I, 'ruler');
  const pts = H.DOT_SHAPES[k.labels?.shape ?? 'star'] ?? H.DOT_SHAPES.star!;
  const s = Math.min(W - 2 * M - 10 * u, Hh - y - 30 * u), x0 = (W - s) / 2, y0 = y + 4 * u;
  c.rect(x0 - 4 * u, y0 - 4 * u, s + 8 * u, s + 8 * u, I.soft, 'Picture area', { radius: 4 * u });
  const r = 1 * u;
  let d = '';
  pts.forEach(([px, py]) => { d += disc(x0 + px * s, y0 + py * s, r, 14); });
  c.path(0, 0, W, Hh, d, I.ink, 'Dots');
  const cx = x0 + s / 2, cy = y0 + s / 2;
  pts.forEach(([px, py], i) => {
    const x = x0 + px * s, yy = y0 + py * s;
    const dx = x - cx, dy = yy - cy, len = Math.hypot(dx, dy) || 1;
    const lx = x + (dx / len) * 3.2 * u, ly = yy + (dy / len) * 3.2 * u;
    const t = T(c, String(i + 1), lx - 3 * u, 0, 6 * u, 2.6 * u, I.accT, 'Dot number', { role: 'head', align: 'center', lines: 1 });
    vc(t, ly);
  });
  c.icon('noto:pencil', W - M - 12 * u, y0 + s + 5 * u, 10 * u, I.ink, 'Pencil picture');
  T(c, k.labels?.after ?? 'Now colour your picture!', M, y0 + s + 7 * u, W - 2 * M - 16 * u, 2.4 * u, I.ink, 'After task', { role: 'head', lines: 1 });
  foot(c, k, I);
}

/* ================= W6. Colour by number ================= */
const PIX: Record<string, string[]> = {
  heart: ['0011001100', '0122112210', '1222222221', '1222222221', '1222222221', '0122222210', '0012222100', '0001221000', '0000110000', '0000000000'],
  house: ['0000330000', '0003443000', '0034444300', '0344444430', '3333333333', '0111111110', '0122112210', '0122112210', '0111551110', '6666556666'],
  fish: ['0000000000', '0001111000', '0012222100', '3122232210', '3322222221', '3322222221', '3122222210', '0012222100', '0001111000', '0000000000'],
  tree: ['0000220000', '0002332000', '0023333200', '0233333320', '0023333200', '0233333320', '2333333332', '0000440000', '0000440000', '5555555555'],
  sun: ['1000110001', '0100110010', '0012222100', '0122222210', '1122222211', '1122222211', '0122222210', '0012222100', '0100110010', '1000110001'],
};
export function h4WsColorNumber(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'tab');
  const pix = PIX[k.labels?.pic ?? 'heart'] ?? PIX.heart!;
  const n = pix.length, gw = Math.min(W - 2 * M - 10 * u, Hh - y - 44 * u), cs = gw / n, gx = (W - gw) / 2;
  c.rect(gx, y, gw, gw, '#ffffff', 'Picture grid', { stroke: { c: I.ink, w: 0.3 * u } });
  let g = '';
  for (let i = 1; i < n; i++) g += pp(rectP(i * cs - 0.06 * u, 0, 0.12 * u, gw)) + pp(rectP(0, i * cs - 0.06 * u, gw, 0.12 * u));
  c.path(gx, y, gw, gw, g, withAlpha(I.ink, 0.5), 'Grid lines');
  pix.forEach((row, r) => [...row].forEach((ch, i) => { if (ch !== '0') cell(c, ch, gx + i * cs, y + r * cs, cs, cs, cs * 0.42, I.muted, 'Cell number', { align: 'center', lines: 1, role: 'head' }); }));
  y += gw + 5 * u;
  // key
  const key = (k.items ?? []).map((s) => H.parts(s));
  T(c, 'Colour key', M, y, W - 2 * M, 2.2 * u, I.ink, 'Key title', { role: 'head', lines: 1 });
  y += 5 * u;
  const cols = Math.min(key.length, 3), kw = (W - 2 * M) / cols;
  key.forEach(([num, name, col], i) => {
    const x = M + (i % cols) * kw, yy = y + Math.floor(i / cols) * 8 * u;
    c.circle(x + 3 * u, yy + 3 * u, 3 * u, col ?? I.band, 'Key swatch');
    cell(c, num, x, yy, 6 * u, 6 * u, 2.4 * u, onColor(col ?? I.band), 'Key number', { role: 'head', align: 'center', lines: 1 });
    cell(c, name, x + 8 * u, yy, kw - 10 * u, 6 * u, 2.2 * u, I.ink, 'Key colour', { lines: 1 });
  });
  foot(c, k, I);
}

/* ================= W7. Trace shapes ================= */
export function h4WsShapes(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'band');
  const shapes = (k.items ?? ['circle', 'square', 'triangle', 'star', 'heart']).slice(0, 5);
  const rh = (Hh - y - 12 * u) / shapes.length, s = Math.min(rh - 3 * u, 15 * u);
  shapes.forEach((sh, i) => {
    const yy = y + i * rh;
    if (i % 2 === 0) c.rect(M - 2 * u, yy - 1 * u, W - 2 * M + 4 * u, rh - 1 * u, I.soft, 'Row band', { radius: 2 * u });
    const name = T(c, sh[0]!.toUpperCase() + sh.slice(1), M, yy + 1.2 * u, 26 * u, 2.4 * u, I.ink, 'Shape name', { role: 'head', lines: 1 });
    void name;
    const d = (x: number, w: number) => {
      if (sh === 'circle') return disc(x + w / 2, w / 2, w / 2, 40);
      if (sh === 'square') return pp(rectP(x, 0, w, w));
      if (sh === 'triangle') return pp([[x + w / 2, 0], [x + w, w], [x, w]]);
      if (sh === 'heart') return pp(H.heartPts(x + w / 2, w / 2, w, w * 0.92));
      if (sh === 'oval') return pp(H.ellPts(x + w / 2, w / 2, w / 2, w * 0.36, 0, 40));
      if (sh === 'rectangle') return pp(rectP(x, w * 0.2, w, w * 0.6));
      if (sh === 'diamond') return pp([[x + w / 2, 0], [x + w, w / 2], [x + w / 2, w], [x, w / 2]]);
      return pp(H.starPts(x + w / 2, w * 0.54, w / 2, 5, 0.45));
    };
    const x0 = M + 28 * u, n = Math.floor((W - M - x0) / (s + 3 * u));
    c.path(x0, yy + (rh - s) / 2 - 1 * u, s, s, d(0, s), I.soft2, 'Example shape', { stroke: { c: I.ink, w: 0.3 * u } });
    for (let j = 1; j < n; j++) c.path(x0 + j * (s + 3 * u), yy + (rh - s) / 2 - 1 * u, s, s, d(0, s), { t: 'none' } as never, 'Trace shape', { stroke: { c: withAlpha(I.ink, 0.55), w: 0.28 * u, dash: [0.9 * u, 0.7 * u], cap: 'round' } });
  });
  foot(c, k, I);
}

/* ================= W8. What comes next ================= */
export function h4WsPattern(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'cloud');
  const rows = (k.items ?? []).map((r) => r.split(',').map((x) => x.trim()));
  const stripH = 22 * u;
  const rh = (Hh - y - 12 * u - stripH) / Math.max(rows.length, 1);
  rows.forEach((r, i) => {
    const yy = y + i * rh, n = r.length + 2, s = Math.min((W - 2 * M - 10 * u - (n - 1) * 1.6 * u) / n, rh - 4 * u);
    c.circle(M + 2.5 * u, yy + s / 2 + 1 * u, 2.5 * u, I.band, 'Row number dot');
    cell(c, String(i + 1), M, yy + 1 * u + s / 2 - 2.5 * u, 5 * u, 5 * u, 2.2 * u, I.onBand, 'Row number', { role: 'head', align: 'center', lines: 1 });
    r.forEach((ref, j) => c.icon(ref, M + 8 * u + j * (s + 1.6 * u), yy + 1 * u, s, I.ink, 'Pattern picture'));
    for (let j = r.length; j < n; j++) H.dashBox(c, M + 8 * u + j * (s + 1.6 * u), yy + 1 * u, s, s, I.acc, 1.4 * u, 'Answer box');
  });
  // cut-out strip
  const sy = Hh - 10 * u - stripH;
  c.rect(M, sy, W - 2 * M, stripH, I.soft, 'Cut-out strip', { radius: 2 * u, stroke: { c: I.line, w: 0.18 * u, dash: [1 * u, 0.7 * u] } });
  c.icon('noto:scissors', M + 1 * u, sy - 3 * u, 5 * u, I.ink, 'Scissors');
  T(c, 'Cut out and glue', M + 7 * u, sy - 2.6 * u, 40 * u, 1.6 * u, I.muted, 'Strip label', { role: 'label', lines: 1 });
  const answers = [...new Set(rows.flat())].slice(0, 7);
  const as = Math.min(stripH - 6 * u, (W - 2 * M - 6 * u) / Math.max(answers.length, 1) - 2 * u);
  answers.forEach((ref, j) => c.icon(ref, M + 4 * u + j * (as + 2.6 * u), sy + (stripH - as) / 2, as, I.ink, 'Cut-out picture'));
  foot(c, k, I, false);
}

/* ================= W9. Picture sums ================= */
export function h4WsSums(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'ruler');
  // number line 0..10
  const lw = W - 2 * M - 4 * u, lx = M + 2 * u;
  c.rect(lx, y + 4 * u, lw, 0.3 * u, I.ink, 'Number line');
  for (let i = 0; i <= 10; i++) {
    const x = lx + (lw * i) / 10;
    c.rect(x - 0.15 * u, y + 2.6 * u, 0.3 * u, 3 * u, I.ink, 'Tick');
    T(c, String(i), x - 3 * u, y + 6.6 * u, 6 * u, 2.2 * u, I.ink, 'Tick number', { role: 'head', align: 'center', lines: 1 });
  }
  y += 14 * u;
  const sums = (k.items ?? []).slice(0, 6);
  const icons = k.icons ?? ['noto:red-apple'];
  const rh = (Hh - y - 12 * u) / Math.max(sums.length, 1);
  sums.forEach((sm, i) => {
    const [a, b] = sm.split(/[+-]/).map((x) => Number(x.trim()));
    const minus = sm.includes('-');
    const yy = y + i * rh, ref = icons[i % icons.length]!;
    c.rect(M, yy + 0.6 * u, W - 2 * M, rh - 1.8 * u, i % 2 ? '#ffffff' : I.soft, 'Sum row', { radius: 2.4 * u, ...(i % 2 ? { stroke: { c: I.line, w: 0.14 * u } } : {}) });
    const s = Math.min((rh - 6 * u) / 2, 5.6 * u), gy = yy + rh / 2 - s - 0.4 * u;
    const grp = (n: number, x: number) => { for (let j = 0; j < n; j++) c.icon(ref, x + (j % 3) * s, gy + Math.floor(j / 3) * s, s * 0.92, I.ink, 'Counter'); return x + Math.min(n, 3) * s; };
    let x = grp(a ?? 0, M + 3 * u) + 2 * u;
    cell(c, minus ? '−' : '+', x, gy, 6 * u, 2 * s, 5 * u, I.accT, 'Operator', { role: 'head', align: 'center', lines: 1 });
    x = grp(b ?? 0, x + 7 * u) + 2 * u;
    cell(c, '=', x, gy, 6 * u, 2 * s, 5 * u, I.accT, 'Equals', { role: 'head', align: 'center', lines: 1 });
    H.dashBox(c, x + 8 * u, gy, 2 * s, 2 * s, I.ink, 1.4 * u, 'Answer box');
    cell(c, `${a} ${minus ? '−' : '+'} ${b} = ___`, W - M - 30 * u, gy, 27 * u, 2 * s, 2.8 * u, I.ink, 'Number sentence', { role: 'head', align: 'right', lines: 1 });
  });
  foot(c, k, I);
}

/* ================= W10. Count, tally & graph ================= */
export function h4WsCount(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  let y = head(c, k, I, 'pill');
  const kinds = (k.items ?? []).map((s) => H.parts(s)).slice(0, 4).map(([ref, n]) => ({ ref: ref!, n: Number(n ?? 3) }));
  // scattered pictures
  const sh = 46 * u;
  c.rect(M, y, W - 2 * M, sh, I.soft, 'Picture field', { radius: 3 * u });
  const all = kinds.flatMap((x) => Array.from({ length: x.n }, () => x.ref));
  const cols = 7, cw = (W - 2 * M - 4 * u) / cols, rows = Math.ceil(all.length / cols), rhh = (sh - 4 * u) / rows;
  const order = all.map((ref, i) => ({ ref, key: c.r() + i * 0 })).sort((a, b) => a.key - b.key);
  order.forEach((o, i) => {
    const s = Math.min(cw, rhh) * 0.72;
    c.icon(o.ref, M + 2 * u + (i % cols) * cw + (cw - s) / 2 + (c.r() - 0.5) * cw * 0.2, y + 2 * u + Math.floor(i / cols) * rhh + (rhh - s) / 2, s, I.ink, 'Picture to count');
  });
  y += sh + 5 * u;
  // tally table + bar graph
  const tw = (W - 2 * M) * 0.42;
  T(c, 'Count and tally', M, y, tw, 2.2 * u, I.ink, 'Tally title', { role: 'head', lines: 1 });
  T(c, 'Colour the graph', M + tw + 6 * u, y, W - 2 * M - tw - 6 * u, 2.2 * u, I.ink, 'Graph title', { role: 'head', lines: 1 });
  y += 5 * u;
  const rh = Math.min((Hh - 12 * u - y - 6 * u) / kinds.length, 11 * u);
  kinds.forEach((x, i) => {
    const yy = y + i * rh;
    c.rect(M, yy, tw, rh - 1 * u, i % 2 ? '#ffffff' : I.soft, 'Tally row', { radius: 1.4 * u, stroke: { c: I.line, w: 0.12 * u } });
    c.icon(x.ref, M + 1.4 * u, yy + 1 * u, rh - 3 * u, I.ink, 'Row picture');
    H.dashBox(c, M + tw - 9 * u, yy + 1.2 * u, 7.5 * u, rh - 3.4 * u, I.line, 1 * u, 'Count box');
  });
  const gx = M + tw + 6 * u, gw = W - M - gx, cells = 8, cs = Math.min((gw - 8 * u) / cells, rh * 0.9);
  kinds.forEach((x, i) => {
    const yy = y + i * rh;
    c.icon(x.ref, gx, yy + (rh - 1 * u - cs) / 2, cs, I.ink, 'Graph picture');
    for (let j = 0; j < cells; j++) c.rect(gx + cs + 1.6 * u + j * cs, yy + (rh - 1 * u - cs) / 2, cs, cs, '#ffffff', 'Graph cell', { stroke: { c: I.ink, w: 0.14 * u } });
  });
  for (let j = 0; j < cells; j++) T(c, String(j + 1), gx + cs + 1.6 * u + j * cs, y + kinds.length * rh + 0.4 * u, cs, 1.8 * u, I.muted, 'Graph scale', { align: 'center', lines: 1 });
  foot(c, k, I);
}
