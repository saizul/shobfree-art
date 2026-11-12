/**
 * WP13-C education & planning layouts: worksheets, notices, 2027 calendars, planners, book covers.
 * A4 portrait: u = 1 % of the width (H = 141 u). A4 landscape calendar: u = 1 % of the height (W = 141 u).
 * Calendars are computed with real date arithmetic (print3-kit `month`), 1 January 2027 = Friday.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import * as B from './print2-art.ts';
import { vcenter } from './print2-kit.ts';
import { BN_MONTHS, BONGABDO_2027, EN_MONTHS, P, bn, bnNum, month, monthHolidays, readable, rules } from './print3-kit.ts';
import { halftone, scrim, starD } from './social2kit.ts';

const ph = (k: Copy) => k.labels?.photo;

/* ================= worksheets (A4) ================= */

/** Worksheet header: title band, name / class / date fields, instruction line. Returns the y below it. */
function wsHeader(c: Ctx, k: Copy, acc: string): number {
  const { W, u, pal } = c;
  const M = 6 * u;
  c.rect(M, M, W - 2 * M, 16 * u, acc, 'Title band', { radius: 3 * u });
  c.path(W - M - 34 * u, M, 34 * u, 16 * u, halftone(34 * u, 16 * u, 10, 5, 0.9 * u, 'x'), withAlpha('#ffffff', 0.25), 'Band dots');
  c.icon(k.icon ?? 'noto:pencil', M + 3 * u, M + 3 * u, 10 * u, '#ffffff', 'Title emoji');
  c.text(k.head, { x: M + 16 * u, y: M + 2.4 * u, w: W - 2 * M - 22 * u, size: 5 * u, role: 'head', name: 'Title', color: '#ffffff', maxLines: 1 });
  c.text(k.kicker ?? '', { x: M + 16 * u, y: M + 10.2 * u, w: W - 2 * M - 22 * u, size: 2.2 * u, role: 'label', name: 'Subject', color: '#ffffff', maxLines: 1 });
  const lab = P(k.labels?.fields ?? (bn(k.head ?? '') ? 'নাম|শ্রেণি|তারিখ' : 'Name|Class|Date'));
  const fy = M + 20 * u;
  const ws = [0.5, 0.22, 0.28];
  let x = M;
  lab.forEach((l, i) => {
    const w = (W - 2 * M) * ws[i]!;
    const t = c.text(l + ':', { x, y: fy, w: 14 * u, size: 2.2 * u, role: 'head', weight: 700, name: 'Field label', color: pal.ink, maxLines: 1 });
    c.hug(t);
    c.line(t.x + t.w + 1 * u, fy + t.h, w - t.w - 3 * u, withAlpha(pal.ink, 0.5), 0.12 * u, 'Field line');
    x += w;
  });
  const it = c.text(k.sub ?? '', { x: M, y: fy + 6 * u, w: W - 2 * M, size: 2.3 * u, name: 'Instruction', color: pal.muted, maxLines: 2 });
  return it.y + it.h + 3 * u;
}

/** Letter tracing: each row = example picture + word, a solid letter, outline letters to trace on guide lines. */
export function c3WsTrace(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const acc = readable(pal.accent, '#ffffff', 3.2);
  const y0 = wsHeader(c, k, pal.accent);
  const rows = (k.items ?? []).slice(0, 6);
  const M = 6 * u;
  const rh = (H - y0 - 8 * u) / rows.length;
  rows.forEach((row, i) => {
    const [letter, word] = P(row);
    const y = y0 + i * rh;
    const bh = rh - 2.5 * u;
    c.rect(M, y, W - 2 * M, bh, i % 2 ? withAlpha(pal.accent, 0.05) : '#ffffff', 'Row', { radius: 2 * u, stroke: { c: withAlpha(pal.accent, 0.35), w: 0.15 * u } });
    // picture card
    c.rect(M + 1.5 * u, y + 1.5 * u, 17 * u, bh - 3 * u, withAlpha(pal.accent2, 0.2), 'Picture card', { radius: 1.5 * u });
    const es = Math.min(10 * u, bh - 10 * u);
    c.icon((k.icons ?? [])[i] ?? 'noto:star', M + 10 * u - es / 2, y + 2.5 * u, es, '#000000', 'Picture');
    c.text(word ?? '', { x: M + 2 * u, y: y + bh - 6.2 * u, w: 16 * u, size: 2.2 * u, role: 'head', name: 'Example word', color: pal.ink, align: 'center', maxLines: 1 });
    // guide lines
    const gx = M + 21 * u, gw = W - M - 2 * u - gx;
    const top = y + bh * 0.16, base = y + bh * 0.84;
    c.line(gx, top, gw, withAlpha(pal.ink, 0.25), 0.08 * u, 'Guide top');
    c.shape('line', gx, (top + base) / 2 - 0.1 * u, gw, 0.2 * u, withAlpha(pal.ink, 0.3), 'Guide middle', { stroke: { c: withAlpha(pal.ink, 0.3), w: 0.1 * u, dash: [0.8 * u, 0.6 * u] } });
    c.line(gx, base, gw, withAlpha(pal.accent, 0.8), 0.15 * u, 'Guide base');
    const size = (base - top) * 0.95;
    const cell = gw / 5;
    for (let j = 0; j < 5; j++) {
      const t = c.text(letter ?? '', { x: gx + j * cell, y: 0, w: cell, size, role: 'head', name: j ? 'Trace letter' : 'Model letter', color: j ? '#ffffff' : acc, align: 'center', maxLines: 1, lineH: 1.05, ...(j ? { extra: { hollow: true, stroke: { c: withAlpha(pal.ink, 0.6), w: 0.22 * u, dash: [0.7 * u, 0.45 * u] } } } : {}) });
      t.y = Math.round((base - t.h * 0.86) * 100) / 100;
      c.overlapOk.add(t.id);
    }
  });
  c.text(k.note ?? '', { x: M, y: H - 6 * u, w: W - 2 * M, size: 1.8 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Maths worksheet: counting rows with pictures, then a grid of sums with answer boxes, star score. */
export function c3WsMath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const y0 = wsHeader(c, k, pal.accent);
  const M = 6 * u;
  const b = bn(k.head ?? '');
  const num = (s: string) => (b ? bnNum(s) : s);
  // counting rows
  const counts = (k.labels?.counts ?? '').split(',').filter(Boolean).map((x) => P(x));
  let y = y0;
  counts.slice(0, 3).forEach(([icon, n], i) => {
    const cnt = Number(n ?? 3);
    c.rect(M, y, W - 2 * M, 12 * u, withAlpha(pal.accent2, 0.15), 'Count row', { radius: 2 * u });
    const s = 7.5 * u;
    for (let j = 0; j < cnt; j++) c.icon(icon ?? 'noto:red-apple', M + 3 * u + j * (s + 1.5 * u), y + 2.25 * u, s, '#000000', `Count item ${i + 1}`);
    c.text('=', { x: W - M - 22 * u, y: y + 2.5 * u, w: 6 * u, size: 5 * u, role: 'head', name: 'Equals', color: pal.ink, align: 'center', maxLines: 1 });
    c.rect(W - M - 13 * u, y + 2 * u, 10 * u, 8 * u, '#ffffff', 'Answer box', { radius: 1.5 * u, stroke: { c: pal.accent, w: 0.3 * u } });
    y += 14.5 * u;
  });
  // sums grid
  const sums = (k.items ?? []).slice(0, 12);
  const cols = 2, rows = Math.ceil(sums.length / cols);
  const gy = y + 3 * u;
  const gh = (H - 14 * u - gy) / rows;
  const cw = (W - 2 * M - 4 * u) / cols;
  sums.forEach((s, i) => {
    const x = M + (i % cols) * (cw + 4 * u), yy = gy + Math.floor(i / cols) * gh;
    c.rect(x, yy, cw, gh - 2.5 * u, '#ffffff', 'Sum card', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.15), w: 0.12 * u } });
    c.circle(x + 4.5 * u, yy + (gh - 2.5 * u) / 2, 2.6 * u, pal.accent, 'Number disc');
    const n = c.text(num(String(i + 1)), { x: x + 1.9 * u, y: 0, w: 5.2 * u, size: 2.2 * u, role: 'head', name: 'Question number', color: pal.onAccent, align: 'center', maxLines: 1 });
    vcenter(n, yy + (gh - 2.5 * u) / 2);
    const t = c.text(num(s) + ' =', { x: x + 9 * u, y: 0, w: cw - 24 * u, size: 4.6 * u, role: 'head', name: 'Sum', color: pal.ink, maxLines: 1 });
    vcenter(t, yy + (gh - 2.5 * u) / 2);
    c.rect(x + cw - 13 * u, yy + (gh - 2.5 * u) / 2 - 4 * u, 10 * u, 8 * u, '#ffffff', 'Answer box', { radius: 1.5 * u, stroke: { c: pal.accent, w: 0.3 * u, dash: [0.8 * u, 0.5 * u] } });
  });
  for (let i = 0; i < 5; i++) c.path(W - M - 32 * u + i * 6.5 * u, H - 10 * u, 5 * u, 5 * u, starD(5 * u, 5 * u), { t: 'none' }, `Score star ${i + 1}`, { stroke: { c: pal.accent2, w: 0.25 * u } });
  c.text(k.note ?? '', { x: M, y: H - 9.6 * u, w: W * 0.5, size: 2 * u, role: 'label', name: 'Score label', color: pal.muted, maxLines: 1 });
}

/** Colouring page: big outline drawing in a frame, the word in outline letters, corner stars. */
export function c3WsColor(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const y0 = wsHeader(c, k, pal.accent);
  const M = 6 * u;
  const fh = H - y0 - 34 * u;
  c.rect(M, y0, W - 2 * M, fh, '#ffffff', 'Drawing frame', { radius: 4 * u, stroke: { c: pal.ink, w: 0.4 * u, dash: [1.6 * u, 1 * u], cap: 'round' } });
  const s = Math.min(W - 2 * M - 16 * u, fh - 12 * u);
  c.icon(k.labels?.art ?? 'lucide:fish', W / 2 - s / 2, y0 + (fh - s) / 2, s, '#111111', 'Outline drawing');
  for (const [x, y] of [[M + 3 * u, y0 + 3 * u], [W - M - 9 * u, y0 + 3 * u], [M + 3 * u, y0 + fh - 9 * u], [W - M - 9 * u, y0 + fh - 9 * u]] as const)
    c.path(x, y, 6 * u, 6 * u, starD(6 * u, 6 * u), { t: 'none' }, 'Corner star', { stroke: { c: '#111111', w: 0.2 * u } });
  const wy = y0 + fh + 4 * u;
  const t = c.text(k.head2 ?? '', { x: M, y: wy, w: W - 2 * M, size: 13 * u, role: 'head', name: 'Word to colour', color: '#ffffff', align: 'center', maxLines: 1, extra: { hollow: true, stroke: { c: '#111111', w: 0.2 * u } } });
  c.text(k.note ?? '', { x: M, y: t.y + t.h + 3 * u, w: W - 2 * M, size: 2.2 * u, name: 'Tip', color: pal.muted, align: 'center', maxLines: 2 });
}

/** Matching worksheet: pictures on the left, shuffled words on the right, dots to join with a line. */
export function c3WsMatch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const y0 = wsHeader(c, k, pal.accent);
  const M = 6 * u;
  const icons = (k.icons ?? []).slice(0, 6);
  const words = (k.items ?? []).slice(0, 6);
  const rh = (H - y0 - 10 * u) / Math.max(icons.length, 1);
  icons.forEach((ic, i) => {
    const y = y0 + i * rh, ch = rh - 3 * u;
    c.rect(M, y, 26 * u, ch, withAlpha(pal.accent2, 0.18), 'Picture card', { radius: 2.5 * u });
    const s = Math.min(ch - 4 * u, 16 * u);
    c.icon(ic, M + 13 * u - s / 2, y + ch / 2 - s / 2, s, '#000000', 'Picture');
    c.circle(M + 30 * u, y + ch / 2, 1.4 * u, pal.ink, 'Dot left');
    const wx = W - M - 32 * u;
    c.circle(wx - 4 * u, y + ch / 2, 1.4 * u, pal.ink, 'Dot right');
    c.rect(wx, y + ch / 2 - 5 * u, 32 * u, 10 * u, '#ffffff', 'Word card', { radius: 5 * u, stroke: { c: pal.accent, w: 0.3 * u } });
    const t = c.text(words[i] ?? '', { x: wx + 1 * u, y: 0, w: 30 * u, size: 3.8 * u, role: 'head', name: 'Word', color: pal.ink, align: 'center', maxLines: 1 });
    vcenter(t, y + ch / 2);
  });
  c.path(M + 32 * u, y0 + rh / 2 - 1.5 * u, 24 * u, rh * 1.0, `M0 ${rh * 0.02}C${8 * u} ${rh * 0.1} ${14 * u} ${rh * 0.7} ${24 * u} ${rh * 0.95}`, { t: 'none' }, 'Example line', { stroke: { c: withAlpha(pal.accent, 0.7), w: 0.3 * u, dash: [1 * u, 0.7 * u] } });
  c.text(k.note ?? '', { x: M, y: H - 7 * u, w: W - 2 * M, size: 1.8 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/* ================= notices ================= */

/** Notice board post (square): cork texture, pinned paper with "NOTICE" heading, short text, date. */
export function c3NoticeBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#b07a4a');
  c.path(0, 0, W, H, halftone(W, H, 40, 40, 0.5 * u, 'xy'), withAlpha('#5a3a1e', 0.35), 'Cork texture');
  c.rect(2 * u, 2 * u, W - 4 * u, H - 4 * u, { t: 'none' }, 'Board frame', { stroke: { c: '#6b4423', w: 2 * u } });
  const px = 10 * u, py = 9 * u, pw = W - 20 * u, phh = H - 18 * u;
  c.rect(px, py, pw, phh, '#fffdf7', 'Paper', { shadow: shadow(withAlpha('#000000', 0.35), 0.6 * u, 1 * u, 2.5 * u) });
  c.rect(px, py, pw, 1.4 * u, pal.accent, 'Paper top line');
  c.circle(W / 2, py + 2.5 * u, 2.2 * u, '#dc2626', 'Pin', { shadow: shadow(withAlpha('#000000', 0.4), 0.3 * u, 0.6 * u, 0.8 * u) });
  c.circle(W / 2 - 0.6 * u, py + 1.9 * u, 0.6 * u, withAlpha('#ffffff', 0.7), 'Pin shine');
  const ink = '#1c1917', muted = '#57534e', acc = readable(pal.accent, '#fffdf7');
  const x = px + 7 * u, w = pw - 14 * u;
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? 'NOTICE', { x, y: 0, w, size: 8 * u * s, role: 'head', name: 'Notice word', color: acc, align: 'center', maxLines: 1 }),
      c.rect(x + w / 2 - 12 * u, 0, 24 * u, 0.5 * u, acc, 'Rule'),
      c.text(k.head, { x, y: 0, w, size: 5 * u * s, role: 'head', name: 'Headline', color: ink, align: 'center', maxLines: 3 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3 * u * s, name: 'Text', color: ink, align: 'center', maxLines: 6 }) : null,
      k.date ? c.text(k.date, { x, y: 0, w, size: 2.8 * u, role: 'label', name: 'Date', color: muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: py + 8 * u, y1: py + phh - 12 * u, gap: (s) => [2.5 * u, 3 * u * s, 3 * u * s, 4 * u * s], anchor: 'middle' },
  );
  c.text(k.brand ?? '', { x, y: py + phh - 9 * u, w, size: 2.6 * u, role: 'head', weight: 700, name: 'Issuer', color: ink, align: 'center', maxLines: 1 });
}

/** Exam / class routine notice (A4): letterhead, title, schedule table, notes, signature. */
export function c3NoticeRoutine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const ink = '#1c1917', muted = '#57534e', acc = readable(pal.accent, '#ffffff');
  const M = 8 * u;
  c.circle(M + 6 * u, 13 * u, 6 * u, pal.accent, 'Logo');
  c.icon(k.icon ?? 'lucide:school', M + 2.5 * u, 9.5 * u, 7 * u, pal.onAccent, 'Logo icon');
  c.text(k.brand ?? '', { x: M + 15 * u, y: 7.5 * u, w: W - 2 * M - 15 * u, size: 4 * u, role: 'head', name: 'Institution', color: ink, maxLines: 1 });
  c.text(k.place ?? '', { x: M + 15 * u, y: 14 * u, w: W - 2 * M - 15 * u, size: 1.9 * u, name: 'Address', color: muted, maxLines: 1 });
  c.rect(M, 22 * u, W - 2 * M, 0.5 * u, pal.accent, 'Letterhead rule');
  c.rect(M, 23 * u, W - 2 * M, 0.15 * u, pal.accent2, 'Letterhead rule thin');
  c.text(k.note ?? '', { x: M, y: 26 * u, w: W * 0.5, size: 1.9 * u, name: 'Reference', color: muted, maxLines: 1 });
  c.text(k.date ?? '', { x: W / 2, y: 26 * u, w: W / 2 - M, size: 1.9 * u, name: 'Date', color: muted, align: 'right', maxLines: 1 });
  c.rect(W / 2 - 22 * u, 31 * u, 44 * u, 7 * u, pal.accent, 'Title box', { radius: 1 * u });
  const tt = c.text(k.kicker ?? '', { x: W / 2 - 21 * u, y: 0, w: 42 * u, size: 3 * u, role: 'head', name: 'Notice word', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(tt, 34.5 * u);
  const hd = c.text(k.head, { x: M, y: 41 * u, w: W - 2 * M, size: 3 * u, role: 'head', name: 'Subject', color: ink, align: 'center', maxLines: 2 });
  let y = hd.y + hd.h + 2 * u;
  if (k.sub) { const s = c.text(k.sub, { x: M, y, w: W - 2 * M, size: 2 * u, name: 'Intro', color: ink, maxLines: 3 }); y = s.y + s.h + 2.5 * u; }
  const cols = P(k.labels?.cols ?? 'Date|Day|Subject|Time');
  const cx = [M, M + 22 * u, M + 38 * u, M + 66 * u, W - M];
  const rh = 5.4 * u;
  c.rect(M, y, W - 2 * M, rh, pal.accent, 'Table header');
  cols.forEach((h, i) => { const t = c.text(h, { x: cx[i]! + 1.5 * u, y: 0, w: cx[i + 1]! - cx[i]! - 3 * u, size: 2 * u, role: 'head', weight: 700, name: 'Column head', color: pal.onAccent, maxLines: 1 }); vcenter(t, y + rh / 2); });
  y += rh;
  (k.items ?? []).slice(0, 10).forEach((row, r) => {
    c.rect(M, y, W - 2 * M, rh, r % 2 ? withAlpha(pal.accent, 0.07) : '#ffffff', 'Table row', { stroke: { c: withAlpha(ink, 0.12), w: 0.08 * u } });
    P(row).forEach((v, i) => { if (i < 4) { const t = c.text(v, { x: cx[i]! + 1.5 * u, y: 0, w: cx[i + 1]! - cx[i]! - 3 * u, size: 1.95 * u, name: 'Cell', color: ink, maxLines: 1, weight: i === 2 ? 700 : 400 }); vcenter(t, y + rh / 2); } });
    y += rh;
  });
  y += 3 * u;
  if (k.body) {
    c.text(k.labels?.notes ?? 'Notes', { x: M, y, w: 40 * u, size: 2 * u, role: 'head', weight: 700, name: 'Notes title', color: acc, maxLines: 1 });
    const n = c.text(k.body, { x: M, y: y + 3.6 * u, w: W - 2 * M, size: 1.9 * u, name: 'Notes', color: ink, maxH: H - y - 30 * u, lineH: 1.55 });
    y = n.y + n.h;
  }
  const sy = Math.max(y + 8 * u, H - 22 * u);
  c.line(W - M - 34 * u, sy, 34 * u, ink, 0.1 * u, 'Signature line');
  c.text(k.name ?? '', { x: W - M - 34 * u, y: sy + 1.2 * u, w: 34 * u, size: 2.1 * u, role: 'head', weight: 700, name: 'Signatory', color: ink, align: 'center', maxLines: 1 });
  c.text(k.role ?? '', { x: W - M - 34 * u, y: sy + 5 * u, w: 34 * u, size: 1.85 * u, name: 'Signatory role', color: muted, align: 'center', maxLines: 1 });
}

/** Holiday notice (square): big calendar tile with the date, closed message, reopening line, brand bar. */
export function c3NoticeHoliday(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(0, 0, W, H, A.dotGrid(W, H, 20, 20, 0.25 * u), withAlpha(pal.accent, 0.15), 'Dots');
  const tw = 38 * u, th = 44 * u, tx = 9 * u, ty = 12 * u;
  c.rect(tx, ty, tw, th, '#ffffff', 'Calendar tile', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 1 * u, 3 * u) });
  c.rect(tx, ty, tw, 11 * u, pal.accent, 'Calendar top', { radius: 3 * u });
  c.rect(tx, ty + 8 * u, tw, 3 * u, pal.accent, 'Calendar top fill');
  [0.28, 0.72].forEach((f, i) => c.rect(tx + tw * f - 1 * u, ty - 2.5 * u, 2 * u, 5.5 * u, '#3f3f46', `Ring ${i + 1}`, { radius: 1 * u }));
  const mt = c.text(k.labels?.month ?? '', { x: tx, y: 0, w: tw, size: 4 * u, role: 'head', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(mt, ty + 5.5 * u);
  const dt = c.text(k.labels?.day ?? '', { x: tx, y: 0, w: tw, size: 20 * u, role: 'head', name: 'Day', color: '#1c1917', align: 'center', maxLines: 1, lineH: 1 });
  vcenter(dt, ty + 11 * u + (th - 19 * u) / 2);
  c.text(k.labels?.weekday ?? '', { x: tx, y: ty + th - 8 * u, w: tw, size: 3 * u, role: 'label', name: 'Weekday', color: '#52525b', align: 'center', maxLines: 1 });
  const x = tx + tw + 7 * u, w = W - x - 8 * u;
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x, y: 0, w, size: 3 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), maxLines: 2 }),
      c.text(k.head, { x, y: 0, w, size: 7.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
    ],
    { y0: ty, y1: ty + th, gap: () => 2 * u, anchor: 'middle' },
  );
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: 9 * u, y: 0, w: W - 18 * u, size: 3.3 * u * s, name: 'Text', color: pal.ink, maxLines: 4 }) : null,
      k.note ? c.text(k.note, { x: 9 * u, y: 0, w: W - 18 * u, size: 3 * u, role: 'head', weight: 700, name: 'Reopening', color: readable(pal.accent, pal.bg), maxLines: 2 }) : null,
    ],
    { y0: ty + th + 6 * u, y1: H - 16 * u, gap: () => 3 * u, anchor: 'middle' },
  );
  c.rect(0, H - 11 * u, W, 11 * u, pal.accent, 'Brand bar');
  c.icon(k.icon ?? 'lucide:calendar-off', 9 * u, H - 8.5 * u, 6 * u, pal.onAccent, 'Brand icon');
  const bt = c.text(k.brand ?? '', { x: 17 * u, y: 0, w: W - 26 * u, size: 3 * u, role: 'head', weight: 700, name: 'Brand', color: pal.onAccent, maxLines: 1 });
  vcenter(bt, H - 5.5 * u);
}

/** Urgent alert notice: hazard stripes, warning icon, big headline, numbered points, contact line. */
export function c3NoticeAlert(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const sh = 7 * u;
  const stripes = (y: number, n: string) => {
    c.rect(0, y, W, sh, '#facc15', `${n} stripes base`);
    c.path(0, y, W, sh, B.chevrons(W, sh, 18, 2 * u), '#111111', `${n} stripes`);
  };
  stripes(0, 'Top');
  stripes(H - sh, 'Bottom');
  const M = 8 * u;
  const R = 9 * u;
  c.circle(M + R, sh + 6 * u + R, R, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:triangle-exclamation-point', M + R * 0.4, sh + 6 * u + R * 0.4, R * 1.2, pal.onAccent, 'Alert icon');
  const x = M + 2 * R + 5 * u, w = W - x - M;
  const st = c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x, y: 0, w, size: 3 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, '#ffffff'), maxLines: 1 }),
      c.text(k.head, { x, y: 0, w, size: 6.5 * u * s, role: 'head', name: 'Headline', color: '#111111', maxLines: 3 }),
    ],
    { y0: sh + 5 * u, y1: sh + 6 * u + 2 * R + 6 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 5);
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Intro', color: '#27272a', maxLines: 3 }) : null,
      ...items.map((it, i) => {
        const g: Obj[] = [];
        g.push(c.rect(M, 0, W - 2 * M, 0.01 * u, '#ffffff', 'Spacer'));
        const n = c.text(bn(it) ? bnNum(i + 1) : String(i + 1), { x: M, y: 0.4 * u, w: 6 * u, size: 4 * u * s, role: 'head', name: 'Point number', color: readable(pal.accent, '#ffffff'), maxLines: 1 });
        const t = c.text(it, { x: M + 7 * u, y: 0.6 * u, w: W - 2 * M - 7 * u, size: 3 * u * s, name: 'Point', color: '#18181b', maxLines: 3 });
        g.push(n, t);
        return g;
      }),
    ],
    { y0: st.bottom + 6 * u, y1: H - sh - 14 * u, gap: (s) => 2.5 * u * s, anchor: 'top' },
  );
  c.line(M, H - sh - 11 * u, W - 2 * M, '#d4d4d8', 0.15 * u, 'Footer rule');
  c.text([k.brand, k.phone].filter(Boolean).join('  ·  '), { x: M, y: H - sh - 8.5 * u, w: W - 2 * M, size: 2.6 * u, role: 'head', weight: 700, name: 'Issuer', color: '#18181b', maxLines: 1 });
}

/* ================= calendars (2027) ================= */

const calYear = (k: Copy) => Number(k.labels?.year ?? 2027);
const calStart = (k: Copy) => Number(k.labels?.start ?? 0);
const isBn = (k: Copy) => (k.labels?.lang ?? '') === 'bn';
const monthName = (m: number, b: boolean) => (b ? BN_MONTHS[m]! : EN_MONTHS[m]!);

/** Year at a glance (landscape): big year, title, 12 months in a 4 x 3 grid with holidays marked. */
export function c3CalYear(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const b = isBn(k);
  const M = 6 * u;
  c.rect(0, 0, W, 1.2 * u, pal.accent, 'Top bar');
  const yt = c.text(b ? bnNum(calYear(k)) : String(calYear(k)), { x: M, y: 4 * u, w: 40 * u, size: 11 * u, role: 'head', name: 'Year', color: readable(pal.accent, pal.bg, 3), maxLines: 1, lineH: 1 });
  c.text(k.head, { x: M + 42 * u, y: 5 * u, w: W - 2 * M - 42 * u, size: 3.6 * u, role: 'head', name: 'Title', color: pal.ink, maxLines: 1 });
  c.text(k.sub ?? '', { x: M + 42 * u, y: 10.5 * u, w: W - 2 * M - 42 * u, size: 2 * u, name: 'Subtitle', color: pal.muted, maxLines: 1 });
  const top = yt.y + yt.h + 3 * u;
  const cols = 4, rows = 3, g = 3 * u;
  const cw = (W - 2 * M - (cols - 1) * g) / cols, chh = (H - top - 9 * u - (rows - 1) * g) / rows;
  for (let m = 0; m < 12; m++) {
    const x = M + (m % cols) * (cw + g), y = top + Math.floor(m / cols) * (chh + g);
    c.rect(x, y, cw, chh, pal.surface, 'Month card', { radius: 1.5 * u });
    c.rect(x, y, cw, 5 * u, m % 2 ? pal.accent : mix(pal.accent, '#000000', 0.15), 'Month head', { radius: 1.5 * u });
    c.rect(x, y + 3 * u, cw, 2 * u, m % 2 ? pal.accent : mix(pal.accent, '#000000', 0.15), 'Month head fill');
    const bg = !!k.labels?.bongabdo;
    const mt = c.text(monthName(m, b), { x: x + 2 * u, y: 0, w: bg ? cw * 0.4 : cw - 4 * u, size: 2.2 * u, role: 'head', name: 'Month name', color: pal.onAccent, maxLines: 1 });
    vcenter(mt, y + 2.5 * u);
    if (bg) { const bt = c.text(BONGABDO_2027[m]!, { x: x + cw * 0.42 + 2 * u, y: 0, w: cw * 0.58 - 4 * u, size: 1.4 * u, name: 'Bangla month', color: pal.onAccent, align: 'right', maxLines: 1 }); vcenter(bt, y + 2.5 * u); }
    month(c, { year: calYear(k), month: m, x: x + 1 * u, y: y + 6 * u, w: cw - 2 * u, h: chh - 7 * u, start: calStart(k), bangla: b, ink: pal.ink, muted: pal.muted, acc: readable(pal.accent, pal.surface), numSize: 1.6 * u, wdSize: 1.3 * u, wdLetters: true, holidayFill: withAlpha(pal.accent, 0.22), rows6: true });
  }
  c.text(k.note ?? '', { x: M, y: H - 5 * u, w: W - 2 * M, size: 1.5 * u, name: 'Legend', color: pal.muted, maxLines: 1 });
}

/** Year planner with photo panel (landscape): tall photo with year + brand, 12 months in a 3 x 4 grid. */
export function c3CalYearPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const b = isBn(k);
  const pw = W * 0.3;
  c.photo(0, 0, pw, H, 'none', undefined, {}, ph(k));
  scrim(c, 0, H * 0.35, pw, H * 0.65, '#0b0b0b', 180, 0);
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x: 5 * u, y: 0, w: pw - 10 * u, size: 2 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 2 }),
      c.text(b ? bnNum(calYear(k)) : String(calYear(k)), { x: 5 * u, y: 0, w: pw - 10 * u, size: 13 * u * s, role: 'head', name: 'Year', color: '#ffffff', maxLines: 1, lineH: 1 }),
      c.text(k.head, { x: 5 * u, y: 0, w: pw - 10 * u, size: 3.2 * u, role: 'head', name: 'Title', color: '#ffffff', maxLines: 3 }),
      k.brand ? c.text(k.brand, { x: 5 * u, y: 0, w: pw - 10 * u, size: 1.8 * u, name: 'Brand', color: '#e4e4e7', maxLines: 3 }) : null,
    ],
    { y0: H * 0.5, y1: H - 6 * u, gap: () => 2 * u, anchor: 'bottom' },
  );
  const M = 4 * u, x0 = pw + 4 * u;
  const cols = 4, rows = 3, g = 2.4 * u;
  const cw = (W - x0 - M - (cols - 1) * g) / cols, chh = (H - 2 * M - (rows - 1) * g) / rows;
  for (let m = 0; m < 12; m++) {
    const x = x0 + (m % cols) * (cw + g), y = M + Math.floor(m / cols) * (chh + g);
    c.text(monthName(m, b), { x, y, w: cw, size: 2.4 * u, role: 'head', name: 'Month name', color: readable(pal.accent, pal.bg), maxLines: 1 });
    c.rect(x, y + 4 * u, cw, 0.15 * u, withAlpha(pal.ink, 0.2), 'Month rule');
    month(c, { year: calYear(k), month: m, x, y: y + 5 * u, w: cw, h: chh - 5.5 * u, start: calStart(k), bangla: b, ink: pal.ink, muted: pal.muted, acc: readable(pal.accent, pal.bg), numSize: 1.6 * u, wdSize: 1.3 * u, wdLetters: true, holidayFill: withAlpha(pal.accent, 0.22), rows6: true });
  }
}

/** Monthly wall calendar (A4 portrait, 13 pages): cover, then each month with photo, EN + BN names, Bangla months, boxes. */
export function c3CalMonthly(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const b = isBn(k);
  const yr = calYear(k);
  // cover
  c.page.name = 'Cover';
  c.bg(pal.bg);
  c.photo(0, 0, W, H * 0.72, 'none', undefined, {}, ph(k));
  c.rect(0, H * 0.72, W, H * 0.28, pal.accent, 'Cover panel');
  c.text(b ? bnNum(yr) : String(yr), { x: 8 * u, y: H * 0.72 - 20 * u, w: W - 16 * u, size: 26 * u, role: 'head', name: 'Year', color: '#ffffff', maxLines: 1, lineH: 1, extra: { bgBox: { c: withAlpha('#000000', 0.35), pad: 2 * u, radius: 2 * u } } });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 6 * u * s, role: 'head', name: 'Title', color: pal.onAccent, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 8 * u, y: 0, w: W - 16 * u, size: 2.4 * u, name: 'Subtitle', color: pal.onAccent, maxLines: 2 }) : null,
      k.brand ? c.text(k.brand, { x: 8 * u, y: 0, w: W - 16 * u, size: 2.2 * u, role: 'label', name: 'Brand', color: pal.onAccent, maxLines: 1 }) : null,
    ],
    { y0: H * 0.72 + 8 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  for (let m = 0; m < 12; m++) {
    c.newPage(EN_MONTHS[m], pal.bg);
    const phh = H * 0.4;
    c.photo(0, 0, W, phh, 'none', undefined, {}, ph(k));
    c.rect(0, phh, W, 15 * u, pal.accent, 'Month band');
    const nm = c.text(b ? BN_MONTHS[m]! : EN_MONTHS[m]!, { x: 7 * u, y: 0, w: W * 0.55, size: 7 * u, role: 'head', name: 'Month', color: pal.onAccent, maxLines: 1 });
    vcenter(nm, phh + 6 * u);
    c.text(b ? `${EN_MONTHS[m]} ${yr}` : `${BN_MONTHS[m]} ${bnNum(yr)}`, { x: 7 * u, y: phh + 10 * u, w: W * 0.5, size: 2 * u, role: 'label', name: 'Month other language', color: pal.onAccent, maxLines: 1 });
    const yb = c.text(b ? bnNum(yr) : String(yr), { x: W * 0.55, y: 0, w: W * 0.45 - 7 * u, size: 7 * u, role: 'head', name: 'Year', color: withAlpha(pal.onAccent, 0.85), align: 'right', maxLines: 1 });
    vcenter(yb, phh + 6 * u);
    c.text(BONGABDO_2027[m]! + ' বঙ্গাব্দ', { x: W * 0.4, y: phh + 10 * u, w: W * 0.6 - 7 * u, size: 2 * u, name: 'Bangla months', color: pal.onAccent, align: 'right', maxLines: 1 });
    const gy = phh + 19 * u;
    month(c, { year: yr, month: m, x: 6 * u, y: gy, w: W - 12 * u, h: H - gy - 13 * u, start: calStart(k), bangla: b, ink: pal.ink, muted: pal.muted, acc: readable(pal.accent, pal.surface), numSize: 3 * u, wdSize: 2 * u, boxes: { fill: pal.surface, line: withAlpha(pal.ink, 0.12), radius: 0.8 * u, pad: 0.6 * u, numAlign: 'left' }, holidayFill: withAlpha(pal.accent, 0.18), rows6: true });
    const hol = monthHolidays(m, b);
    c.text(hol.length ? hol.join('   ·   ') : k.note ?? '', { x: 6 * u, y: H - 9 * u, w: W - 12 * u, size: 1.8 * u, name: 'Holidays', color: pal.muted, maxLines: 2 });
  }
}

/** Desk calendar (landscape, 12 pages): colour panel with huge month number + name and notes lines, boxed grid. */
export function c3CalDesk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const b = isBn(k);
  const yr = calYear(k);
  for (let m = 0; m < 12; m++) {
    if (m) c.newPage(EN_MONTHS[m], pal.bg); else { c.page.name = EN_MONTHS[0]; c.bg(pal.bg); }
    const pw = W * 0.3;
    c.rect(0, 0, pw, H, pal.accent, 'Side panel');
    c.path(0, 0, pw, H, B.hatch(pw, H, 3 * u, 0.15 * u), withAlpha(pal.onAccent, 0.06), 'Panel texture');
    const num = String(m + 1).padStart(2, '0');
    c.text(b ? bnNum(num) : num, { x: 6 * u, y: 6 * u, w: pw - 12 * u, size: 24 * u, role: 'head', name: 'Month number', color: withAlpha(pal.onAccent, 0.9), maxLines: 1, lineH: 1 });
    c.text(b ? BN_MONTHS[m]! : EN_MONTHS[m]!, { x: 6 * u, y: 33 * u, w: pw - 12 * u, size: 5.5 * u, role: 'head', name: 'Month', color: pal.onAccent, maxLines: 1 });
    c.text(`${b ? EN_MONTHS[m] : BN_MONTHS[m]} · ${b ? bnNum(yr) : yr}`, { x: 6 * u, y: 41 * u, w: pw - 12 * u, size: 2 * u, role: 'label', name: 'Month other', color: pal.onAccent, maxLines: 1 });
    c.text(BONGABDO_2027[m]!, { x: 6 * u, y: 45.5 * u, w: pw - 12 * u, size: 2 * u, name: 'Bangla months', color: pal.onAccent, maxLines: 1 });
    c.text(k.labels?.notes ?? (b ? 'নোট' : 'Notes'), { x: 6 * u, y: 55 * u, w: pw - 12 * u, size: 2.2 * u, role: 'head', name: 'Notes label', color: pal.onAccent, maxLines: 1 });
    rules(c, 6 * u, 63 * u, pw - 12 * u, 5, 6.5 * u, withAlpha(pal.onAccent, 0.45), 0.1 * u, 'Note line');
    c.text(k.brand ?? '', { x: 6 * u, y: H - 8 * u, w: pw - 12 * u, size: 1.8 * u, role: 'label', name: 'Brand', color: pal.onAccent, maxLines: 1 });
    const x0 = pw + 5 * u;
    month(c, { year: yr, month: m, x: x0, y: 6 * u, w: W - x0 - 5 * u, h: H - 16 * u, start: calStart(k), bangla: b, ink: pal.ink, muted: pal.muted, acc: readable(pal.accent, pal.surface), numSize: 3.4 * u, wdSize: 2.2 * u, boxes: { fill: pal.surface, line: withAlpha(pal.ink, 0.1), radius: 1 * u, pad: 0.8 * u, numAlign: 'left' }, holidayFill: withAlpha(pal.accent, 0.2), rows6: true });
    const hol = monthHolidays(m, b);
    if (hol.length) c.text(hol.join('   ·   '), { x: x0, y: H - 7 * u, w: W - x0 - 5 * u, size: 1.8 * u, name: 'Holidays', color: pal.muted, maxLines: 1 });
  }
}

/* ================= planners (A4) ================= */

function planHead(c: Ctx, k: Copy, acc: string): number {
  const { W, u, pal } = c;
  const M = 7 * u;
  c.text(k.kicker ?? '', { x: M, y: 7 * u, w: W * 0.6, size: 2.2 * u, role: 'label', name: 'Kicker', color: acc, maxLines: 1 });
  const t = c.text(k.head, { x: M, y: 10.5 * u, w: W * 0.62, size: 6.5 * u, role: 'head', name: 'Title', color: pal.ink, maxLines: 1 });
  const lab = P(k.labels?.fields ?? 'Week of|Month');
  lab.forEach((l, i) => {
    const y = 9 * u + i * 6 * u;
    const lt = c.text(l, { x: W * 0.66, y, w: 14 * u, size: 1.9 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.hug(lt);
    c.line(lt.x + lt.w + 1 * u, y + lt.h, W - M - (lt.x + lt.w + 1 * u), withAlpha(pal.ink, 0.4), 0.1 * u, 'Field line');
  });
  return t.y + t.h + 4 * u;
}

/** Weekly planner: seven day boxes in two columns, top priorities, notes and a small habit row. */
export function c3PlanWeekly(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = readable(pal.accent, pal.bg);
  const y0 = planHead(c, k, acc);
  const M = 7 * u, g = 3 * u;
  const days = P(k.labels?.days ?? 'Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday');
  const cw = (W - 2 * M - g) / 2;
  const bh = (H - y0 - 8 * u - 3 * g) / 4;
  days.forEach((d, i) => {
    const x = M + (i % 2) * (cw + g), y = y0 + Math.floor(i / 2) * (bh + g);
    c.rect(x, y, cw, bh, pal.surface, 'Day box', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.08), w: 0.1 * u } });
    c.rect(x, y, 2.2 * u, bh, i === 6 ? pal.accent2 : pal.accent, 'Day tab', { radius: 1 * u });
    c.text(d, { x: x + 4.5 * u, y: y + 2 * u, w: cw - 8 * u, size: 2.4 * u, role: 'head', name: 'Day', color: pal.ink, maxLines: 1 });
    rules(c, x + 4.5 * u, y + 9 * u, cw - 8 * u, Math.max(2, Math.floor((bh - 11 * u) / 4.6 / u)), 4.6 * u, withAlpha(pal.ink, 0.15), 0.08 * u, 'Day line');
  });
  // last cell: priorities
  const x = M + cw + g, y = y0 + 3 * (bh + g);
  c.rect(x, y, cw, bh, withAlpha(pal.accent, 0.12), 'Priorities box', { radius: 2 * u });
  c.text(k.labels?.prio ?? 'Top priorities', { x: x + 4 * u, y: y + 2 * u, w: cw - 8 * u, size: 2.4 * u, role: 'head', name: 'Priorities title', color: pal.ink, maxLines: 1 });
  for (let i = 0; i < 3; i++) {
    const yy = y + 9 * u + i * 6 * u;
    c.rect(x + 4 * u, yy - 2.8 * u, 3 * u, 3 * u, '#ffffff', 'Checkbox', { radius: 0.6 * u, stroke: { c: acc, w: 0.2 * u } });
    c.line(x + 9 * u, yy, cw - 13 * u, withAlpha(pal.ink, 0.25), 0.08 * u, 'Priority line');
  }
  c.text(k.note ?? '', { x: M, y: H - 6 * u, w: W - 2 * M, size: 1.7 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Daily planner: hourly schedule column, priorities, to-do checklist, water tracker, notes, mood. */
export function c3PlanDaily(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = readable(pal.accent, pal.bg);
  const y0 = planHead(c, k, acc);
  const M = 7 * u;
  const lw = W * 0.46;
  c.rect(M, y0, lw, H - y0 - 8 * u, pal.surface, 'Schedule card', { radius: 2 * u });
  c.text(k.labels?.schedule ?? 'Schedule', { x: M + 3 * u, y: y0 + 2 * u, w: lw - 6 * u, size: 2.4 * u, role: 'head', name: 'Schedule title', color: acc, maxLines: 1 });
  const hours = P(k.labels?.hours ?? '6 AM|7|8|9|10|11|12 PM|1|2|3|4|5|6|7|8|9|10');
  const hy = y0 + 8 * u, hh = (H - hy - 11 * u) / hours.length;
  hours.forEach((h, i) => {
    const y = hy + i * hh;
    c.text(h, { x: M + 3 * u, y: y + hh / 2 - 1.3 * u, w: 9 * u, size: 1.7 * u, role: 'label', name: 'Hour', color: pal.muted, maxLines: 1 });
    c.line(M + 13 * u, y + hh, lw - 16 * u, withAlpha(pal.ink, 0.12), 0.08 * u, 'Hour line');
  });
  const rx = M + lw + 4 * u, rw = W - rx - M;
  let y = y0;
  const box = (title: string, h: number, draw: (yy: number) => void) => {
    c.rect(rx, y, rw, h, pal.surface, 'Panel', { radius: 2 * u });
    c.text(title, { x: rx + 3 * u, y: y + 2 * u, w: rw - 6 * u, size: 2.4 * u, role: 'head', name: 'Panel title', color: acc, maxLines: 1 });
    draw(y + 8 * u);
    y += h + 3 * u;
  };
  box(k.labels?.prio ?? 'Top 3', 24 * u, (yy) => { for (let i = 0; i < 3; i++) { c.text(String(i + 1), { x: rx + 3 * u, y: yy + i * 5 * u, w: 4 * u, size: 2.2 * u, role: 'head', name: 'Priority number', color: acc, maxLines: 1 }); c.line(rx + 8 * u, yy + i * 5 * u + 3.6 * u, rw - 11 * u, withAlpha(pal.ink, 0.2), 0.08 * u, 'Priority line'); } });
  box(k.labels?.todo ?? 'To do', 38 * u, (yy) => { for (let i = 0; i < 6; i++) { c.rect(rx + 3 * u, yy + i * 4.8 * u, 2.8 * u, 2.8 * u, '#ffffff', 'Checkbox', { radius: 0.6 * u, stroke: { c: acc, w: 0.2 * u } }); c.line(rx + 7.5 * u, yy + i * 4.8 * u + 2.8 * u, rw - 10.5 * u, withAlpha(pal.ink, 0.15), 0.08 * u, 'Todo line'); } });
  box(k.labels?.water ?? 'Water', 16 * u, (yy) => { for (let i = 0; i < 8; i++) c.path(rx + 3 * u + i * ((rw - 6 * u) / 8), yy, 3.4 * u, 4.6 * u, `M0 0H${3.4 * u}L${2.9 * u} ${4.6 * u}H${0.5 * u}Z`, { t: 'none' }, 'Glass', { stroke: { c: '#38bdf8', w: 0.2 * u } }); });
  box(k.labels?.notes ?? 'Notes', H - y - 8 * u, (yy) => { rules(c, rx + 3 * u, yy + 3 * u, rw - 6 * u, Math.max(1, Math.floor((H - yy - 14 * u) / (5 * u))), 5 * u, withAlpha(pal.ink, 0.15), 0.08 * u, 'Note line'); });
}

/** Habit tracker: habit rows x 31 day circles, monthly goal and reflection box. */
export function c3PlanHabit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = readable(pal.accent, pal.bg);
  const y0 = planHead(c, k, acc);
  const M = 7 * u;
  const habits = (k.items ?? []).slice(0, 10);
  const lw = 24 * u;
  const gx = M + lw, gw = W - M - gx;
  const cell = gw / 16;
  // day numbers in two blocks (1-16, 17-31)
  const block = (start: number, n: number, y: number) => {
    for (let d = 0; d < n; d++) c.text(bn(habits[0] ?? '') ? bnNum(start + d) : String(start + d), { x: gx + d * cell, y, w: cell, size: 1.5 * u, minSize: c.minFont, role: 'label', name: 'Day number', color: pal.muted, align: 'center', maxLines: 1 });
    const rh = 4.6 * u;
    habits.forEach((h, i) => {
      const yy = y + 3.6 * u + i * rh;
      if (start === 1 || true) c.text(h, { x: M, y: yy + 0.5 * u, w: lw - 2 * u, size: 1.8 * u, name: 'Habit', color: pal.ink, maxLines: 1 });
      for (let d = 0; d < n; d++) c.circle(gx + d * cell + cell / 2, yy + rh / 2, Math.min(cell, rh) * 0.32, i % 2 ? pal.surface : withAlpha(pal.accent, 0.12), 'Habit dot', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.1 * u } });
    });
    return y + 3.6 * u + habits.length * rh;
  };
  c.rect(M - 2 * u, y0 - 2 * u, W - 2 * M + 4 * u, 0.01 * u, pal.bg, 'Spacer');
  const b1 = block(1, 16, y0);
  const b2 = block(17, 15, b1 + 5 * u);
  const by = b2 + 6 * u;
  const bw = (W - 2 * M - 3 * u) / 2;
  [k.labels?.goal ?? 'Goal this month', k.labels?.reflect ?? 'How did it go?'].forEach((t, i) => {
    const x = M + i * (bw + 3 * u);
    c.rect(x, by, bw, H - by - 8 * u, pal.surface, 'Box', { radius: 2 * u });
    c.text(t, { x: x + 3 * u, y: by + 2 * u, w: bw - 6 * u, size: 2.3 * u, role: 'head', name: 'Box title', color: acc, maxLines: 1 });
    rules(c, x + 3 * u, by + 10 * u, bw - 6 * u, Math.max(1, Math.floor((H - by - 20 * u) / (5 * u))), 5 * u, withAlpha(pal.ink, 0.15), 0.08 * u, 'Box line');
  });
}

/** Monthly budget: income card, expense table (budget / actual / difference), savings goal progress bar. */
export function c3PlanBudget(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = readable(pal.accent, pal.bg);
  const y0 = planHead(c, k, acc);
  const M = 7 * u;
  const stats = (k.stats ?? []).slice(0, 3);
  const cw = (W - 2 * M - 6 * u) / 3;
  stats.forEach((s, i) => {
    const x = M + i * (cw + 3 * u);
    c.rect(x, y0, cw, 14 * u, i === 0 ? pal.accent : pal.surface, 'Summary card', { radius: 2 * u });
    c.text(s.l, { x: x + 3 * u, y: y0 + 2 * u, w: cw - 6 * u, size: 1.9 * u, role: 'label', name: 'Summary label', color: i === 0 ? pal.onAccent : pal.muted, maxLines: 1 });
    c.text(s.v, { x: x + 3 * u, y: y0 + 6 * u, w: cw - 6 * u, size: 4 * u, role: 'head', name: 'Summary value', color: i === 0 ? pal.onAccent : pal.ink, maxLines: 1 });
  });
  let y = y0 + 19 * u;
  const cols = P(k.labels?.cols ?? 'Category|Budget|Actual|Difference');
  const cx = [M, M + 34 * u, M + 52 * u, M + 70 * u, W - M];
  const rh = 5.6 * u;
  c.rect(M, y, W - 2 * M, rh, pal.ink, 'Table header', { radius: 1 * u });
  cols.forEach((h, i) => { const t = c.text(h, { x: cx[i]! + 2 * u, y: 0, w: cx[i + 1]! - cx[i]! - 4 * u, size: 1.9 * u, role: 'head', weight: 700, name: 'Column head', color: pal.bg, align: i ? 'right' : 'left', maxLines: 1 }); vcenter(t, y + rh / 2); });
  y += rh;
  const rows = (k.items ?? []).slice(0, 12);
  rows.forEach((row, r) => {
    const [cat, bud] = P(row);
    c.rect(M, y, W - 2 * M, rh, r % 2 ? pal.surface : pal.bg, 'Table row', { stroke: { c: withAlpha(pal.ink, 0.08), w: 0.08 * u } });
    const t1 = c.text(cat ?? '', { x: cx[0]! + 2 * u, y: 0, w: cx[1]! - cx[0]! - 4 * u, size: 1.9 * u, name: 'Category', color: pal.ink, maxLines: 1 });
    vcenter(t1, y + rh / 2);
    const t2 = c.text(bud ?? '', { x: cx[1]! + 2 * u, y: 0, w: cx[2]! - cx[1]! - 4 * u, size: 1.9 * u, name: 'Budget', color: pal.ink, align: 'right', maxLines: 1 });
    vcenter(t2, y + rh / 2);
    c.line(cx[2]! + 3 * u, y + rh - 1.4 * u, cx[3]! - cx[2]! - 5 * u, withAlpha(pal.ink, 0.25), 0.08 * u, 'Write line');
    c.line(cx[3]! + 3 * u, y + rh - 1.4 * u, cx[4]! - cx[3]! - 5 * u, withAlpha(pal.ink, 0.25), 0.08 * u, 'Write line');
    y += rh;
  });
  y += 6 * u;
  c.text(k.labels?.goal ?? 'Savings goal', { x: M, y, w: W * 0.5, size: 2.4 * u, role: 'head', name: 'Goal title', color: pal.ink, maxLines: 1 });
  c.text(k.price ?? '', { x: W / 2, y, w: W / 2 - M, size: 2.4 * u, role: 'head', name: 'Goal amount', color: acc, align: 'right', maxLines: 1 });
  const by = y + 5 * u;
  c.rect(M, by, W - 2 * M, 4 * u, pal.surface, 'Progress track', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.1), w: 0.08 * u } });
  for (let i = 1; i < 10; i++) c.rect(M + ((W - 2 * M) * i) / 10 - 0.05 * u, by + 0.8 * u, 0.1 * u, 2.4 * u, withAlpha(pal.ink, 0.2), 'Progress tick');
  const ny = by + 9 * u;
  if (ny < H - 16 * u) {
    c.text(k.labels?.notes ?? 'Notes', { x: M, y: ny, w: 40 * u, size: 2.2 * u, role: 'head', name: 'Notes title', color: acc, maxLines: 1 });
    rules(c, M, ny + 8 * u, W - 2 * M, Math.max(1, Math.floor((H - ny - 14 * u) / (5 * u))), 5 * u, withAlpha(pal.ink, 0.15), 0.08 * u, 'Note line');
  }
}

/* ================= book covers (6 x 9 in, u = 1 % of the width, H = 150 u) ================= */

/** Photo cover: full-bleed photo, dark scrim, title + subtitle low, author on top, publisher mark. */
export function c3BookPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#111111');
  c.photo(0, 0, W, H, 'none', undefined, {}, ph(k));
  scrim(c, 0, H * 0.35, W, H * 0.65, '#0a0a0a', 180, 0);
  c.rect(0, 0, W, 20 * u, withAlpha('#000000', 0.35), 'Top shade');
  c.text(k.name ?? '', { x: 8 * u, y: 7 * u, w: W - 16 * u, size: 4.4 * u, role: 'label', name: 'Author', color: '#ffffff', align: 'center', maxLines: 1 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 14 * u * s, role: 'head', name: 'Title', color: '#ffffff', align: 'center', maxLines: 3 }),
      c.rect(W / 2 - 10 * u, 0, 20 * u, 0.8 * u, pal.accent, 'Rule'),
      k.sub ? c.text(k.sub, { x: 12 * u, y: 0, w: W - 24 * u, size: 4 * u, name: 'Subtitle', color: '#e4e4e7', align: 'center', maxLines: 2 }) : null,
    ],
    { y0: H * 0.55, y1: H - 22 * u, gap: () => 4 * u, anchor: 'bottom' },
  );
  c.text(k.brand ?? '', { x: 8 * u, y: H - 12 * u, w: W - 16 * u, size: 3 * u, role: 'label', name: 'Publisher', color: '#d4d4d8', align: 'center', maxLines: 1 });
}

/** Typographic cover: giant stacked title words in colour blocks, author line, small emblem. */
export function c3BookTypo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const words = (k.head ?? '').split(' ');
  const cols = [pal.accent, pal.ink, pal.accent2];
  c.text(k.name ?? '', { x: 8 * u, y: 8 * u, w: W - 16 * u, size: 4.5 * u, role: 'head', name: 'Author', color: pal.ink, maxLines: 1 });
  c.rect(8 * u, 15 * u, 16 * u, 0.8 * u, pal.accent, 'Author rule');
  const top = 24 * u, avail = H - top - 30 * u;
  const rh = Math.min(avail / words.length, 30 * u);
  words.forEach((w, i) => {
    const y = top + i * rh;
    const fill = cols[i % 3]!;
    c.rect(0, y, W, rh - 1.5 * u, i % 2 ? pal.bg : fill, `Block ${i + 1}`);
    const tc = i % 3 === 1 ? pal.bg : i % 3 === 2 ? pal.onAccent2 ?? pal.ink : pal.onAccent;
    const t = c.text(w, { x: 7 * u, y: 0, w: W - 14 * u, size: rh * 0.62, role: 'head', name: `Title word ${i + 1}`, color: i % 2 ? readable(fill, pal.bg, 3) : tc, maxLines: 1, lineH: 1 });
    vcenter(t, y + (rh - 1.5 * u) / 2);
  });
  c.fitStack(
    (s) => [k.sub ? c.text(k.sub, { x: 8 * u, y: 0, w: W - 16 * u, size: 4 * u * s, name: 'Subtitle', color: pal.muted, maxLines: 2 }) : null, c.text(k.brand ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 2.8 * u, role: 'label', name: 'Publisher', color: pal.ink, maxLines: 1 })],
    { y0: H - 26 * u, y1: H - 7 * u, gap: () => 3 * u, anchor: 'bottom' },
  );
}

/** Pattern cover (poetry / heritage): alpana rosettes or lattice ground, arched title plaque. */
export function c3BookPattern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const R = 26 * u;
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 3; col++) {
      const cx = (col + (row % 2 ? 0 : 0.5)) * (W / 2.5) - 6 * u, cy = row * 42 * u + 10 * u;
      const [m, a] = A.rosette(2 * R, 2 * R, 12);
      c.path(cx - R, cy - R, 2 * R, 2 * R, m, withAlpha(pal.onAccent, 0.16), 'Rosette');
      c.path(cx - R, cy - R, 2 * R, 2 * R, a, withAlpha(pal.accent2, 0.45), 'Rosette accent');
    }
  const pw = W * 0.72, phh = H * 0.6, px = (W - pw) / 2, py = H * 0.17;
  c.path(px - 1.5 * u, py - 1.5 * u, pw + 3 * u, phh + 3 * u, B.archTop(pw + 3 * u, phh + 3 * u), pal.accent2, 'Plaque edge');
  c.path(px, py, pw, phh, B.archTop(pw, phh), pal.bg, 'Plaque');
  c.path(px + 2.5 * u, py + 2.5 * u, pw - 5 * u, phh - 5 * u, B.archTop(pw - 5 * u, phh - 5 * u), { t: 'none' }, 'Plaque line', { stroke: { c: pal.accent, w: 0.3 * u } });
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 3.4 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: px + 6 * u, y: 0, w: pw - 12 * u, size: 13 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 3 }),
      c.path(W / 2 - 14 * u, 0, 28 * u, 3 * u, B.starBand(28 * u, 3 * u, 5), pal.accent, 'Ornament'),
      c.text(k.name ?? '', { x: px + 6 * u, y: 0, w: pw - 12 * u, size: 5 * u * s, role: 'head', name: 'Author', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 2 }),
    ],
    { y0: py + pw / 2 * 0.55, y1: py + phh - 8 * u, gap: (s) => [3 * u, 5 * u * s, 5 * u * s], anchor: 'middle' },
  );
  c.rect(0, H - 14 * u, W, 14 * u, mix(pal.accent, '#000000', 0.3), 'Publisher band');
  const pt = c.text(k.brand ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 3.4 * u, role: 'label', name: 'Publisher', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(pt, H - 7 * u);
}

/** Textbook / guide cover: class band, big subject, illustration disc with icons, edition badge, publisher bar. */
export function c3BookTextbook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, 26 * u, pal.accent, 'Class band');
  c.path(0, 0, W, 26 * u, halftone(W, 26 * u, 20, 6, 0.8 * u, 'x'), withAlpha(pal.onAccent, 0.12), 'Band dots');
  c.text(k.kicker ?? '', { x: 8 * u, y: 7 * u, w: W - 16 * u, size: 7 * u, role: 'head', name: 'Class', color: pal.onAccent, maxLines: 1 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u - (k.note ? 30 * u : 0), size: 13 * u * s, role: 'head', name: 'Subject', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 8 * u, y: 0, w: W - 16 * u, size: 4 * u, name: 'Subtitle', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: 32 * u, y1: 66 * u, gap: () => 3 * u, anchor: 'top' },
  );
  const R = 27 * u, cx = W / 2, cy = 92 * u;
  c.circle(cx, cy, R + 3 * u, withAlpha(pal.accent, 0.15), 'Disc halo');
  c.circle(cx, cy, R, pal.surface, 'Disc', { stroke: { c: pal.accent, w: 0.6 * u } });
  c.icon(k.icon ?? 'lucide:book-open', cx - R * 0.5, cy - R * 0.5, R, readable(pal.accent, pal.surface, 3), 'Main icon');
  (k.icons ?? []).slice(0, 4).forEach((ic, i) => {
    const a = -Math.PI / 4 + (i * Math.PI) / 2;
    const x = cx + Math.cos(a) * (R + 4 * u), y = cy + Math.sin(a) * (R + 4 * u);
    c.circle(x, y, 7 * u, pal.accent2, 'Orbit disc');
    c.icon(ic, x - 4 * u, y - 4 * u, 8 * u, pal.onAccent2 ?? pal.ink, 'Orbit icon');
  });
  if (k.note) {
    const br = 12 * u;
    c.path(W - 8 * u - 2 * br, 30 * u, 2 * br, 2 * br, B.burst(2 * br, 2 * br, 26, 0.86), pal.accent2, 'Edition badge');
    const t = c.text(k.note, { x: W - 8 * u - 2 * br + 3 * u, y: 0, w: 2 * br - 6 * u, size: 3.4 * u, role: 'head', name: 'Edition', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 3 });
    vcenter(t, 30 * u + br);
  }
  c.text(k.name ?? '', { x: 8 * u, y: H - 26 * u, w: W - 16 * u, size: 3.6 * u, name: 'Authors', color: pal.ink, maxLines: 2 });
  c.rect(0, H - 13 * u, W, 13 * u, pal.ink, 'Publisher bar');
  const pt = c.text(k.brand ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 3.4 * u, role: 'label', name: 'Publisher', color: pal.bg, maxLines: 1 });
  vcenter(pt, H - 6.5 * u);
}
