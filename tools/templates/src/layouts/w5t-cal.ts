/**
 * W5-T calendars: 13-page wall calendar, landscape desk calendar with side panel, 6 × 2 year tiles, portrait year
 * poster with drawn landscape, single-month planner page, undated monthly planner, quarterly pages, month-column
 * year planner. Real 2027 date maths (1 Jan 2027 = Friday) via `monthGrid` in w5t-kit.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, on, lab, mix, read, contrast, vmid, bot, frame, hintOf, foot, rules, checkbox, boxTitle,
  monthGrid, MONTHS, daysIn, firstDow, wdName, r2, type Th,
} from './w5t-kit.ts';

const yearOf = (k: Copy) => Number(lab(k, 'year', '2027'));
const startOf = (k: Copy) => (lab(k, 'start', '0') === '1' ? 1 : 0) as 0 | 1;
const tag = (k: Copy, i: number, d = '') => (k.items?.[i] ?? d);

/** Drawn rolling hills + sun in a w × h box (3 layers). */
function hills(c: Ctx, x: number, y: number, w: number, h: number, t: Th) {
  c.circle(x + w * 0.72, y + h * 0.42, h * 0.22, t.fill2, 'Sun');
  const layer = (amp: number, base: number, ph: number, col: string, name: string) => {
    let d = `M0 ${h}`;
    for (let i = 0; i <= 24; i++) { const xx = (w * i) / 24; d += `L${r2(xx)} ${r2(h * base - Math.sin(i / 24 * Math.PI * 2 + ph) * h * amp)}`; }
    c.path(x, y, w, h, d + `L${w} ${h}Z`, col, name);
  };
  layer(0.08, 0.62, 0.4, mix(t.fill, t.bg, 0.55), 'Far hills');
  layer(0.1, 0.78, 2.2, mix(t.fill, t.bg, 0.25), 'Mid hills');
  layer(0.06, 0.92, 4.1, t.fill, 'Near hills');
}

/* 1 — 13-page wall calendar (portrait): photo top, month band, boxed grid */
export function t5CalWall13(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k);
  // cover
  frame(c, 0, 0, W, H * 0.68, 'rect', hintOf(k, 0), { name: 'Cover photo' });
  box(c, 0, H * 0.68, W, H * 0.32, t.fill, 'Cover panel');
  const yt = T(c, String(Y), M, H * 0.695, W - 2 * M, 20 * u, t.onFill, { name: 'Year', face: t.nf, lines: 1 });
  vs(c, M, W - 2 * M, bot(yt) + 1 * u, H - 6 * u, [
    { s: k.head, size: 4.6 * u, face: t.hf, color: t.onFill, name: 'Calendar title', lines: 2 },
    { s: k.sub, size: 2.2 * u, face: t.bf, color: t.onFill, name: 'Calendar subtitle', lines: 2, gap: 0.8 },
  ]);
  for (let m = 0; m < 12; m++) {
    c.newPage(MONTHS[m]);
    const ph = H * 0.44;
    frame(c, M, M, W - 2 * M, ph - M, lab(k, 'shape', 'rect') === 'arch' ? 'arch' : 'rect', hintOf(k, m + 1), { name: 'Month photo', radius: lab(k, 'shape') === 'round' ? 3 * u : 0 });
    const by = ph + 2 * u;
    const mt = T(c, MONTHS[m], M, by, W * 0.62, 9 * u, t.acc, { name: 'Month name', face: t.hf, lines: 1 });
    const ytt = T(c, String(Y), W * 0.62, by, W * 0.38 - M, 4 * u, t.mut, { name: 'Year', face: t.lf, lines: 1, align: 'right' });
    ytt.y = r2(bot(mt) - ytt.h - 1 * u);
    const cap = tag(k, m);
    if (cap) T(c, cap, M, bot(mt) + 0.6 * u, W - 2 * M, 2 * u, t.mut, { name: 'Month caption', face: t.bf, lines: 1, italic: true });
    const gy = bot(mt) + (cap ? 5.4 * u : 2.4 * u);
    monthGrid(c, { x: M, y: gy, w: W - 2 * M, h: H - gy - 8 * u, year: Y, month: m, start: st, num: 2.6 * u, wd: 1.6 * u, ink: t.ink, mut: t.mut, acc: t.acc, style: 'boxes', fill: mix(t.soft, t.bg, 0.55), wdFmt: '3' });
    foot(c, t, k, H - 4.6 * u, M, W - M, 1.4 * u);
  }
}

/* 2 — landscape desk calendar: side panel (number, notes, next month), lined grid */
export function t5CalDesk(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k);
  // cover
  box(c, 0, 0, W * 0.42, H, t.fill, 'Cover panel');
  frame(c, W * 0.42, 0, W * 0.58, H, 'rect', hintOf(k, 0), { name: 'Cover photo' });
  vs(c, M, W * 0.42 - 2 * M, M, H - M, [
    { s: k.kicker, size: 2 * u, face: t.lf, color: t.onFill, name: 'Kicker', lines: 1 },
    { s: String(Y), size: 26 * u, face: t.nf, color: t.onFill, name: 'Year', lines: 1, gap: 1 },
    { s: k.head, size: 4.8 * u, face: t.hf, color: t.onFill, name: 'Calendar title', lines: 3, gap: 1 },
    { s: k.sub, size: 2.2 * u, face: t.bf, color: t.onFill, name: 'Calendar subtitle', lines: 3, gap: 1.2 },
  ], { anchor: 'middle' });
  for (let m = 0; m < 12; m++) {
    c.newPage(MONTHS[m]);
    const sw = W * 0.27;
    box(c, 0, 0, sw, H, t.surf, 'Side panel');
    const sInk = contrast(t.ink, t.surf) >= 4.6 ? t.ink : on(c, t.surf);
    const sMut = contrast(t.mut, t.surf) >= 4.6 ? t.mut : sInk;
    const nT = T(c, String(m + 1).padStart(2, '0'), M, M, sw - 2 * M, 20 * u, read(t.fill, t.surf, 3.2), { name: 'Month number', face: t.nf, lines: 1 });
    const mT = T(c, MONTHS[m], M, bot(nT), sw - 2 * M, 5.6 * u, sInk, { name: 'Month name', face: t.hf, lines: 1 });
    T(c, String(Y), M, bot(mT) + 0.4 * u, sw - 2 * M, 2.2 * u, sMut, { name: 'Year', face: t.lf, lines: 1 });
    const ny = bot(mT) + 6 * u;
    boxTitle(c, t, lab(k, 'notes', 'Notes'), M, ny, sw - 2 * M, 1.6 * u, read(t.acc, t.surf));
    const nm = (m + 1) % 12, nY = m === 11 ? Y + 1 : Y;
    const miniH = 22 * u;
    rules(c, M, sw - 2 * M, ny + 2.4 * u, H - M - miniH - 4 * u, 4.4 * u, mix(sInk, t.surf, 0.75));
    T(c, `${MONTHS[nm]} ${nY}`, M, H - M - miniH - 2 * u, sw - 2 * M, 1.8 * u, sInk, { name: 'Next month', face: t.lf, lines: 1 });
    monthGrid(c, { x: M, y: H - M - miniH + 1 * u, w: sw - 2 * M, h: miniH - 1 * u, year: nY, month: nm, start: st, num: 1.3 * u, wd: 1.25 * u, ink: sInk, mut: sMut, acc: read(t.acc, t.surf), style: 'plain', wdFmt: '1', weekend: false, bg: t.surf });
    const gx = sw + M, gw = W - gx - M;
    monthGrid(c, { x: gx, y: M, w: gw, h: H - 2 * M - 3 * u, year: Y, month: m, start: st, num: 2.6 * u, wd: 1.7 * u, ink: t.ink, mut: t.mut, acc: t.acc, style: 'lines', wdFmt: 'full' });
    foot(c, t, k, H - M + 0.2 * u, gx, W - M, 1.3 * u);
  }
}

/* 3 — one-page year: 6 × 2 month cards with coloured headers */
export function t5CalYearTiles(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k);
  const yt = T(c, String(Y), M, M - 1 * u, W * 0.4, 14 * u, t.acc, { name: 'Year', face: t.nf, lines: 1 });
  c.hug(yt);
  vs(c, yt.x + yt.w + 3 * u, W - M - yt.x - yt.w - 3 * u, M, bot(yt), [
    { s: k.head, size: 4.4 * u, face: t.hf, color: t.ink, name: 'Calendar title', lines: 1 },
    { s: k.sub, size: 2 * u, face: t.bf, color: t.mut, name: 'Calendar subtitle', lines: 2, gap: 0.6 },
  ], { anchor: 'bottom' });
  const top = bot(yt) + 3 * u, bottom = H - M - 3 * u;
  const cols = 6, rows = 2, gap = 2 * u;
  const cw = (W - 2 * M - gap * (cols - 1)) / cols, ch = (bottom - top - gap) / rows;
  const fills = [t.fill, t.fill2];
  for (let m = 0; m < 12; m++) {
    const x = M + (m % cols) * (cw + gap), y = top + Math.floor(m / cols) * (ch + gap);
    box(c, x, y, cw, ch, t.surf, 'Month card', 1.6 * u);
    const f = lab(k, 'mono') === '1' ? t.fill : fills[m % 2]!;
    box(c, x, y, cw, 6 * u, f, 'Month header', 1.6 * u);
    box(c, x, y + 3 * u, cw, 3 * u, f, 'Month header base');
    const mt = T(c, MONTHS[m], x + 1.6 * u, y, cw - 3.2 * u, 2.4 * u, on(c, f), { name: 'Month name', face: t.hf, lines: 1 });
    vmid(mt, y + 3 * u);
    const sInk = contrast(t.ink, t.surf) >= 4.6 ? t.ink : on(c, t.surf);
    monthGrid(c, { x: x + 1 * u, y: y + 7.4 * u, w: cw - 2 * u, h: ch - 9 * u, year: Y, month: m, start: st, num: 1.4 * u, wd: 1.25 * u, ink: sInk, mut: contrast(t.mut, t.surf) >= 4.6 ? t.mut : sInk, acc: read(t.acc, t.surf), style: 'plain', wdFmt: '1', rows: 6, bg: t.surf });
  }
  foot(c, t, k, H - M - 0.6 * u, M, W - M, 1.4 * u);
}

/* 4 — portrait year poster: drawn landscape, 3 × 4 dotted months */
export function t5CalYearPoster(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k);
  const ah = H * 0.27;
  box(c, 0, 0, W, ah, mix(t.soft, t.bg, 0.3), 'Sky');
  hills(c, 0, ah * 0.25, W, ah * 0.75, t);
  const yt = T(c, String(Y), M, M, W * 0.6, 16 * u, read(t.ink, mix(t.soft, t.bg, 0.3)), { name: 'Year', face: t.nf, lines: 1 });
  T(c, k.head, M, bot(yt), W * 0.56, 3.2 * u, read(t.ink, mix(t.soft, t.bg, 0.3)), { name: 'Calendar title', face: t.hf, lines: 2 });
  const top = ah + 4 * u, bottom = H - M - 3 * u;
  const cols = 3, rows = 4, gx = 4 * u, gy = 2.4 * u;
  const cw = (W - 2 * M - gx * (cols - 1)) / cols, ch = (bottom - top - gy * (rows - 1)) / rows;
  for (let m = 0; m < 12; m++) {
    const x = M + (m % cols) * (cw + gx), y = top + Math.floor(m / cols) * (ch + gy);
    const mt = T(c, MONTHS[m], x, y, cw * 0.7, 2.6 * u, t.acc, { name: 'Month name', face: t.hf, lines: 1 });
    T(c, String(m + 1).padStart(2, '0'), x + cw * 0.7, y + 0.4 * u, cw * 0.3, 1.6 * u, t.mut, { name: 'Month number', face: t.lf, lines: 1, align: 'right' });
    hr(c, x, bot(mt) + 0.8 * u, cw, mix(t.ink, t.bg, 0.8), Math.max(2, 0.1 * u), 'Month rule');
    monthGrid(c, { x, y: bot(mt) + 1.8 * u, w: cw, h: y + ch - bot(mt) - 1.8 * u, year: Y, month: m, start: st, num: 1.45 * u, wd: 1.25 * u, ink: t.ink, mut: t.mut, acc: t.acc, style: 'chips', wdFmt: '1', rows: 6 });
  }
  foot(c, t, k, H - M, M, W - M, 1.4 * u);
}

/* 5 — single month planner page (landscape): big month, boxes, goals + notes panel */
export function t5CalMonth(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k), m = Number(lab(k, 'month', '1')) - 1;
  const pw = W * 0.24, gx = M, gw = W - pw - 3 * M;
  const head = lab(k, 'hstyle', 'stack');
  let gy: number;
  if (head === 'band') {
    box(c, 0, 0, W, 13 * u, t.fill, 'Header band');
    const mt = T(c, `${MONTHS[m]} ${Y}`, M, 0, W * 0.6, 7 * u, t.onFill, { name: 'Month name', face: t.hf, lines: 1 });
    vmid(mt, 6.5 * u);
    if (k.kicker) { const kt = T(c, k.kicker, W * 0.55, 0, W * 0.45 - M, 1.8 * u, t.onFill, { name: 'Kicker', face: t.lf, lines: 1, align: 'right' }); vmid(kt, 6.5 * u); }
    gy = 16 * u;
  } else {
    const mt = T(c, MONTHS[m], gx, M - 2 * u, gw * 0.75, 11 * u, t.acc, { name: 'Month name', face: t.hf, lines: 1 });
    const yt = T(c, String(Y), gx + gw * 0.7, 0, gw * 0.3, 5 * u, t.ink, { name: 'Year', face: t.nf, lines: 1, align: 'right' });
    yt.y = r2(bot(mt) - yt.h - 1 * u);
    gy = bot(mt) + 1.6 * u;
  }
  const marks = (lab(k, 'marks') || '').split(',').filter(Boolean).map(Number);
  monthGrid(c, { x: gx, y: gy, w: gw, h: H - gy - M - 2 * u, year: Y, month: m, start: st, num: 2.4 * u, wd: 1.6 * u, ink: t.ink, mut: t.mut, acc: t.acc, style: lab(k, 'cells', 'boxes') as 'boxes', fill: mix(t.soft, t.bg, 0.45), wdFmt: 'full', marks, markFill: t.fill2 });
  // side panel
  const px = W - M - pw, py = gy;
  box(c, px, py, pw, H - py - M - 2 * u, t.surf, 'Side panel', 2 * u);
  const sInk = contrast(t.ink, t.surf) >= 4.6 ? t.ink : on(c, t.surf);
  const sAcc = read(t.acc, t.surf);
  const ix = px + 2.4 * u, iw = pw - 4.8 * u;
  let y = py + 2.4 * u;
  boxTitle(c, t, lab(k, 'goals', 'Monthly goals'), ix, y, iw, 1.7 * u, sAcc);
  y += 4 * u;
  const goals = k.items?.length ? k.items.slice(0, 4) : ['', '', '', ''];
  for (const g of goals) {
    checkbox(c, ix, y, 2.2 * u, sAcc);
    if (g) T(c, g, ix + 3.4 * u, y - 0.2 * u, iw - 3.4 * u, 1.5 * u, sInk, { name: 'Goal', face: t.bf, lines: 1 });
    hr(c, ix + 3.4 * u, y + 2.6 * u, iw - 3.4 * u, mix(sInk, t.surf, 0.78), Math.max(2, 0.08 * u), 'Write-on line');
    y += 4.6 * u;
  }
  y += 2 * u;
  boxTitle(c, t, lab(k, 'notes', 'Notes'), ix, y, iw, 1.7 * u, sAcc);
  const qh = k.quote ? 14 * u : 0;
  rules(c, ix, iw, y + 2 * u, H - M - 4 * u - qh, 4 * u, mix(sInk, t.surf, 0.78));
  if (k.quote) {
    const qb = H - M - 4 * u - qh + 1 * u;
    box(c, ix, qb, iw, qh - 1 * u, t.fill, 'Quote box', 1.4 * u);
    vs(c, ix + 1.6 * u, iw - 3.2 * u, qb + 1.2 * u, qb + qh - 2.2 * u, [{ s: k.quote, size: 1.8 * u, face: { ...t.hf }, color: t.onFill, name: 'Quote', lines: 4 }], { anchor: 'middle', align: 'center' });
  }
  foot(c, t, k, H - M - 0.8 * u, gx, gx + gw, 1.3 * u);
}

/* 6 — undated monthly planner (portrait): blank month line, boxes with date squares, priorities + notes */
export function t5CalUndated(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k), st = startOf(k);
  const kt = T(c, k.kicker ?? 'Monthly planner', M, M, W - 2 * M, 1.8 * u, t.acc, { name: 'Kicker', face: t.lf, lines: 1 });
  const ht = T(c, k.head ?? 'Month', M, bot(kt) + 0.6 * u, W * 0.5, 6 * u, t.ink, { name: 'Title', face: t.hf, lines: 1 });
  // write-in month / year fields
  const fx = W * 0.52, fw = W - M - fx;
  [lab(k, 'f1', 'Month'), lab(k, 'f2', 'Year')].forEach((s, i) => {
    const y = ht.y + i * 4.2 * u + 0.6 * u;
    const lt = T(c, s, fx, y, 12 * u, 1.5 * u, t.mut, { name: 'Field label', face: t.lf, lines: 1 });
    hr(c, fx + 12 * u, bot(lt), fw - 12 * u, mix(t.ink, t.bg, 0.6), Math.max(2, 0.1 * u), 'Field line');
  });
  const gy = bot(ht) + 3 * u, gh = H * 0.58;
  const style = lab(k, 'cells', 'lines') as 'lines' | 'boxes';
  monthGrid(c, { x: M, y: gy, w: W - 2 * M, h: gh, month: 0, start: st, num: 2 * u, wd: 1.5 * u, ink: t.ink, mut: t.mut, acc: t.acc, style, fill: mix(t.soft, t.bg, 0.5), wdFmt: '3', rows: 5, wdBand: style === 'lines' ? mix(t.soft, t.bg, 0.4) : undefined });
  const by = gy + gh + 3 * u, colW = (W - 2 * M - 3 * u) / 2;
  const sec = [lab(k, 'b1', 'Top priorities'), lab(k, 'b2', 'Notes')];
  sec.forEach((s, i) => {
    const x = M + i * (colW + 3 * u);
    box(c, x, by, colW, H - by - M - 3 * u, i ? t.bg : t.surf, 'Section box', 1.6 * u, { stroke: { c: mix(t.ink, t.bg, 0.8), w: Math.max(2, 0.1 * u) } });
    boxTitle(c, t, s, x + 2 * u, by + 1.8 * u, colW - 4 * u, 1.6 * u, i ? t.acc : read(t.acc, t.surf));
    if (!i) {
      const n = Math.floor((H - by - M - 10 * u) / (4.2 * u));
      for (let j = 0; j < n; j++) {
        const yy = by + 5.6 * u + j * 4.2 * u;
        checkbox(c, x + 2 * u, yy, 2 * u, read(t.acc, t.surf), false, true);
        hr(c, x + 5 * u, yy + 2 * u, colW - 7 * u, mix(t.ink, t.surf, 0.75), Math.max(2, 0.08 * u), 'Write-on line');
      }
    } else rules(c, x + 2 * u, colW - 4 * u, by + 3.4 * u, H - M - 5 * u, 4.2 * u, mix(t.ink, t.bg, 0.8));
  });
  foot(c, t, k, H - M - 0.4 * u, M, W - M, 1.3 * u);
}

/* 7 — quarterly calendar: 4 landscape pages, 3 months side by side with notes strips */
export function t5CalQuarter(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const t = th(c, k), Y = yearOf(k), st = startOf(k);
  for (let q = 0; q < 4; q++) {
    if (q) c.newPage(`Q${q + 1}`);
    const qt = T(c, `Q${q + 1}`, M, M - 1.6 * u, 20 * u, 10 * u, t.acc, { name: 'Quarter', face: t.nf, lines: 1 });
    c.hug(qt);
    vs(c, qt.x + qt.w + 2.4 * u, W * 0.55, M - 0.6 * u, bot(qt) - 1 * u, [
      { s: `${MONTHS[q * 3]} – ${MONTHS[q * 3 + 2]} ${Y}`, size: 3 * u, face: t.hf, color: t.ink, name: 'Quarter range', lines: 1 },
      { s: k.head, size: 1.7 * u, face: t.bf, color: t.mut, name: 'Calendar title', lines: 1, gap: 0.4 },
    ], { anchor: 'bottom' });
    const top = bot(qt) + 2.4 * u, colGap = 3 * u, cw = (W - 2 * M - 2 * colGap) / 3;
    const noteH = 18 * u;
    for (let i = 0; i < 3; i++) {
      const m = q * 3 + i, x = M + i * (cw + colGap);
      const f = i === 1 ? t.fill2 : t.fill;
      box(c, x, top, cw, 5.6 * u, f, 'Month header', 2.8 * u);
      const mt = T(c, MONTHS[m], x, top, cw, 2.4 * u, on(c, f), { name: 'Month name', face: t.lf, lines: 1, align: 'center' });
      vmid(mt, top + 2.8 * u);
      monthGrid(c, { x, y: top + 7 * u, w: cw, h: H - M - noteH - 4 * u - top - 7 * u, year: Y, month: m, start: st, ink: t.ink, mut: t.mut, acc: t.acc, style: 'chips', wdFmt: '2', rows: 6, num: 2.8 * u, wd: 1.6 * u });
      const ny = H - M - noteH - 2 * u;
      boxTitle(c, t, lab(k, 'notes', 'Focus'), x, ny, cw, 1.4 * u);
      rules(c, x, cw, ny + 1.6 * u, H - M - 2.4 * u, 3.6 * u, mix(t.ink, t.bg, 0.8));
    }
    foot(c, t, k, H - M + 0.4 * u, M, W - M, 1.3 * u);
  }
}

/* 8 — month-column year planner (portrait): 12 columns × 31 day rows, weekends shaded */
export function t5CalColumns(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 4.6 * u;
  const t = th(c, k), Y = yearOf(k);
  const yt = T(c, String(Y), M, M - 1 * u, W * 0.5, 9 * u, t.acc, { name: 'Year', face: t.nf, lines: 1 });
  vs(c, W * 0.45, W * 0.55 - M, M, bot(yt), [
    { s: k.head, size: 3 * u, face: t.hf, color: t.ink, name: 'Calendar title', lines: 2 },
    { s: k.sub, size: 1.5 * u, face: t.bf, color: t.mut, name: 'Calendar subtitle', lines: 2, gap: 0.5 },
  ], { anchor: 'bottom', align: 'right' });
  const top = bot(yt) + 2.4 * u, hh = 4 * u;
  const cw = (W - 2 * M) / 12, rh = (H - M - 3 * u - top - hh) / 31;
  const shade = mix(t.soft, t.bg, 0.35);
  for (let m = 0; m < 12; m++) {
    const x = M + m * cw;
    const f = m % 2 ? t.fill : mix(t.fill, t.ink, 0.25);
    box(c, x + 0.15 * u, top, cw - 0.3 * u, hh, f, 'Month header', 0.6 * u);
    const mt = T(c, MONTHS[m]!.slice(0, 3), x, top, cw, 1.6 * u, on(c, f), { name: 'Month', face: t.lf, lines: 1, align: 'center' });
    vmid(mt, top + hh / 2);
    const n = daysIn(Y, m), fd = firstDow(Y, m);
    for (let d = 1; d <= 31; d++) {
      const y = top + hh + (d - 1) * rh;
      if (d > n) { box(c, x + 0.15 * u, y + 0.08 * u, cw - 0.3 * u, rh - 0.16 * u, mix(t.ink, t.bg, 0.92), 'Empty day'); continue; }
      const dow = (fd + d - 1) % 7, we = dow === 0 || dow === 6;
      if (we) box(c, x + 0.15 * u, y + 0.08 * u, cw - 0.3 * u, rh - 0.16 * u, shade, 'Weekend shade');
      const dn = T(c, String(d), x + 0.5 * u, y, 2.6 * u, 1.3 * u, we ? t.acc : t.ink, { name: 'Day', face: t.nf, lines: 1 });
      vmid(dn, y + rh / 2);
      const wl = T(c, wdName(dow, '1'), x + 3.1 * u, y, 1.6 * u, 1.25 * u, t.mut, { name: 'Weekday', face: t.lf, lines: 1 });
      vmid(wl, y + rh / 2);
    }
    if (m) vr(c, x, top + hh, rh * 31, mix(t.ink, t.bg, 0.85), Math.max(2, 0.08 * u), 'Column rule');
  }
  for (let d = 1; d <= 31; d++) hr(c, M, top + hh + d * rh, W - 2 * M, mix(t.ink, t.bg, 0.9), Math.max(1.5, 0.05 * u), 'Row rule');
  foot(c, t, k, H - M - 0.6 * u, M, W - M, 1.3 * u);
}
void outline;
