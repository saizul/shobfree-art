/**
 * W4-M printable everyday documents (A4 first; signs also A3/A5): sign-up sheets, to-do lists, checklists, weekly
 * schedules, chore charts, receipts, sale signs, tear-off "for rent / for sale" flyers, lost & found posters, event
 * programs, log sheets, meal planners, emergency contacts, habit trackers, budgets, house rules. Mostly blank fields to
 * write on after printing. u = 1 % of the short side (A4 ≈ 24.8 px).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as M from './w4m-kit.ts';
import { hintOf } from './w4m-kit.ts';

const INK = '#1f2328', MUT = '#5b6168', LINE = '#c9ced4', ZEBRA = '#f4f6f8';
const cols = (k: Copy, d: string) => M.parts(M.lab(k, 'cols', d));
const widths = (k: Copy, n: number) => { const w = (k.labels?.cw ?? '').split(',').map(Number).filter((x) => x > 0); return w.length === n ? w : Array.from({ length: n }, () => 1 / n); };

/** Ruled table: header row + n rows. Returns bottom y and the column x positions. */
function table(c: Ctx, x: number, y: number, w: number, rowH: number, n: number, heads: string[], ws: number[], o: { headBg: string; headInk: string; headH?: number; zebra?: string; line?: string; size?: number; first?: (i: number) => string | undefined; align?: 'left' | 'center' }) {
  const u = c.u, hh = o.headH ?? rowH;
  const sum = ws.reduce((a, b) => a + b, 0);
  const xs: number[] = [0];
  ws.forEach((v) => xs.push(xs[xs.length - 1]! + (v / sum) * w));
  c.rect(x, y, w, hh, o.headBg, 'Table header');
  heads.forEach((h, i) => M.vc(M.tx(c, h, x + xs[i]! + 1 * u, 0, xs[i + 1]! - xs[i]! - 2 * u, o.size ?? 1.6 * u, o.headInk, { role: 'label', lines: 1, name: 'Column heading', align: o.align ?? 'left' }), y + hh / 2));
  if (o.zebra) for (let i = 1; i < n; i += 2) c.rect(x, y + hh + i * rowH, w, rowH, o.zebra, 'Row fill');
  const bodyH = n * rowH;
  c.path(x, y + hh, w, bodyH, M.tableD(w, bodyH, xs.slice(1, -1), Array.from({ length: n - 1 }, (_, i) => (i + 1) * rowH), 0.1 * u), o.line ?? LINE, 'Table lines');
  c.rect(x, y, w, hh + bodyH, { t: 'none' }, 'Table border', { stroke: { c: o.line ?? LINE, w: 0.14 * u } });
  if (o.first) for (let i = 0; i < n; i++) { const s = o.first(i); if (s) M.vc(M.tx(c, s, x + 1 * u, 0, xs[1]! - 2 * u, 1.6 * u, MUT, { lines: 1, name: 'Row label', align: o.align ?? 'left' }), y + hh + i * rowH + rowH / 2); }
  return { bottom: y + hh + bodyH, xs: xs.map((v) => x + v) };
}
/** "Label: ________" write-on field. */
function field(c: Ctx, label: string, x: number, y: number, w: number, size: number, col = MUT, line = LINE): Obj[] {
  const t = c.hug(M.tx(c, label, x, y, w * 0.6, size, col, { role: 'label', lines: 1, name: 'Field label' }));
  const r = c.rect(t.x + t.w + 0.8 * c.u, y + t.h - 0.1 * c.u, Math.max(2 * c.u, x + w - t.x - t.w - 0.8 * c.u), 0.12 * c.u, line, 'Write line');
  return [t, r];
}
/** Brand / note footer line. */
function foot(c: Ctx, k: Copy, y: number, col = MUT) {
  const s = [k.brand, k.note].filter(Boolean).join('   ·   ');
  if (s) M.tx(c, s, 8 * c.u, y, c.W - 16 * c.u, 1.5 * c.u, col, { align: 'center', lines: 2, name: 'Footer' });
}

/* 36. Sign-up sheet: accent header band with event details, numbered ruled table. labels.cols, labels.cw, labels.rows */
export function m4SignUp(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const bh = 26 * u;
  c.rect(0, 0, W, bh, pal.accent, 'Header band');
  c.path(W - 30 * u, 0, 30 * u, bh, M.pp([[10 * u, 0], [30 * u, 0], [30 * u, bh], [0, bh]]), M.dk(pal.accent, 0.15), 'Header corner');
  c.icon(M.lab(k, 'icon', 'lucide:pencil'), W - 18 * u, bh / 2 - 5 * u, 10 * u, pal.onAccent, 'Header icon');
  M.stack(c, 8 * u, W - 36 * u, 4 * u, bh - 4 * u, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6 * u, face: M.headFace(c, k), color: pal.onAccent, lines: 2, name: 'Headline', gap: 0.6 },
    { s: [k.date, k.time, k.place].filter(Boolean).join('   ·   '), size: 1.8 * u, color: pal.onAccent, lines: 2, name: 'Details', gap: 0.8 },
  ], { align: 'left' });
  let y = bh + 4 * u;
  if (k.sub) { const t = M.tx(c, k.sub, 8 * u, y, W - 16 * u, 1.8 * u, INK, { lines: 3, name: 'Instructions' }); y += t.h + 3 * u; }
  const heads = cols(k, 'No.|Name|Email|Phone|Signature');
  const n = Number(k.labels?.rows ?? 20);
  const rowH = Math.min(6.4 * u, (H - y - 12 * u) / (n + 1));
  table(c, 8 * u, y, W - 16 * u, rowH, n, heads, widths(k, heads.length), { headBg: M.lt(pal.accent, 0.82), headInk: M.read(pal.accent, M.lt(pal.accent, 0.82)), zebra: ZEBRA, first: (i) => String(i + 1) });
  foot(c, k, H - 7 * u);
}

/* 37. To-do list: big title, date field, checkbox rows on the left, "Top 3" + notes on the right. items = pre-filled tasks */
export function m4Todo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 8 * u;
  const tt = M.tx(c, k.head ?? 'To do', m, 7 * u, W * 0.6, 9 * u, M.inkOn(c, pal.bg), { face: M.scriptFace(c, k), lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'date', 'Date'), W * 0.62, tt.y + tt.h - 3 * u, W * 0.38 - m, 1.7 * u, M.mutedOn(c, pal.bg), M.mix(pal.ink, pal.bg, 0.7));
  if (k.sub) M.tx(c, k.sub, m, tt.y + tt.h + 1 * u, W * 0.56, 1.7 * u, M.mutedOn(c, pal.bg), { lines: 2, name: 'Subheading' });
  const top = tt.y + tt.h + 8 * u;
  const lw = W * 0.58, rowH = 5.6 * u, n = Math.floor((H - top - 10 * u) / rowH);
  const items = k.items ?? [];
  c.rect(m, top - 2 * u, lw, n * rowH + 3 * u, '#ffffff', 'List card', { radius: 1.6 * u });
  for (let i = 0; i < n; i++) {
    const y = top + i * rowH;
    c.path(m + 3 * u, y + rowH / 2 - 1.3 * u, 2.6 * u, 2.6 * u, M.boxD(2.6 * u, 0.25 * u), pal.accent, 'Checkbox');
    c.rect(m + 7.5 * u, y + rowH - 0.8 * u, lw - 10 * u, 0.1 * u, LINE, 'Write line');
    if (items[i]) M.vc(M.tx(c, items[i], m + 7.5 * u, 0, lw - 10 * u, 1.8 * u, INK, { lines: 1, name: 'Task' }), y + rowH / 2);
  }
  const rx = m + lw + 4 * u, rw = W - rx - m;
  c.rect(rx, top - 2 * u, rw, 32 * u, pal.accent, 'Top 3 card', { radius: 1.6 * u });
  M.tx(c, M.lab(k, 'top', 'Top 3 today'), rx + 3 * u, top, rw - 6 * u, 1.8 * u, pal.onAccent, { role: 'label', lines: 1, name: 'Top 3 label' });
  for (let i = 0; i < 3; i++) {
    const y = top + 5 * u + i * 8 * u;
    c.circle(rx + 5 * u, y + 2.4 * u, 2.2 * u, pal.onAccent, 'Number disc');
    M.vc(M.tx(c, String(i + 1), rx + 3 * u, 0, 4 * u, 1.8 * u, pal.accent, { role: 'head', align: 'center', lines: 1, name: 'Number' }), y + 2.4 * u);
    c.rect(rx + 9 * u, y + 4.4 * u, rw - 12 * u, 0.12 * u, M.withAlpha(pal.onAccent, 0.7), 'Write line');
  }
  const ny = top + 34 * u, nh = H - ny - 10 * u + 1 * u;
  c.rect(rx, ny, rw, nh, '#ffffff', 'Notes card', { radius: 1.6 * u });
  M.tx(c, M.lab(k, 'notes', 'Notes'), rx + 3 * u, ny + 2 * u, rw - 6 * u, 1.8 * u, M.read(pal.accent, '#ffffff'), { role: 'label', lines: 1, name: 'Notes label' });
  for (let y = ny + 8 * u; y < ny + nh - 2 * u; y += 4.6 * u) c.rect(rx + 3 * u, y, rw - 6 * u, 0.1 * u, LINE, 'Note line');
  foot(c, k, H - 6 * u, M.mutedOn(c, pal.bg));
}

/* 38. Checklist: titled sections ("# Section" in items) as cards in two columns with checkbox rows. */
export function m4Checklist(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 8 * u;
  c.rect(0, 0, 2.2 * u, H, pal.accent, 'Edge stripe');
  const hb = M.stack(c, m, W - 2 * m - 16 * u, 7 * u, 26 * u, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: M.acc(c, '#ffffff'), lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.4 * u, face: M.headFace(c, k), color: INK, lines: 2, name: 'Headline', gap: 0.6 },
    { s: k.sub, size: 1.8 * u, color: MUT, lines: 2, name: 'Subheading', gap: 0.8 },
  ], { align: 'left', anchor: 'top' });
  c.circle(W - m - 7 * u, 14 * u, 7 * u, M.lt(pal.accent, 0.8), 'Icon disc');
  c.icon(M.lab(k, 'icon', 'lucide:list-checks'), W - m - 11 * u, 10 * u, 8 * u, M.read(pal.accent, M.lt(pal.accent, 0.8), 3), 'Icon');
  const secs: { t: string; it: string[] }[] = [];
  for (const s of k.items ?? []) { if (s.startsWith('# ')) secs.push({ t: s.slice(2), it: [] }); else secs[secs.length - 1]?.it.push(s); }
  const colW = (W - 2 * m - 4 * u) / 2, rowH = 4.6 * u;
  const ys = [hb.bottom + 5 * u, hb.bottom + 5 * u];
  for (const s of secs) {
    const col = ys[0]! <= ys[1]! ? 0 : 1;
    const x = m + col * (colW + 4 * u), y = ys[col]!;
    const h = 8 * u + s.it.length * rowH + 2 * u;
    c.rect(x, y, colW, h, '#ffffff', 'Section card', { radius: 1.4 * u, stroke: { c: LINE, w: 0.14 * u } });
    c.rect(x, y, colW, 6.4 * u, M.lt(pal.accent, 0.85), 'Section head', { radius: 1.4 * u });
    M.vc(M.tx(c, s.t, x + 3 * u, 0, colW - 6 * u, 1.9 * u, M.read(pal.accent, M.lt(pal.accent, 0.85)), { role: 'label', lines: 1, name: 'Section title' }), y + 3.2 * u);
    s.it.forEach((t, i) => {
      const yy = y + 8.4 * u + i * rowH;
      c.path(x + 3 * u, yy + 0.6 * u, 2.2 * u, 2.2 * u, M.boxD(2.2 * u, 0.22 * u), pal.accent, 'Checkbox');
      M.vc(M.tx(c, t, x + 6.6 * u, 0, colW - 9 * u, 1.65 * u, INK, { lines: 1, name: 'Item' }), yy + 1.7 * u);
    });
    ys[col] = y + h + 3 * u;
  }
  foot(c, k, H - 6 * u);
}

/* 39. Weekly schedule: day columns × time rows, header with "Week of" field. labels.times = comma list */
export function m4Week(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 7 * u;
  M.tx(c, k.head, m, 7 * u, W * 0.52, 7 * u, M.inkOn(c, pal.bg), { face: M.headFace(c, k), lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'week', 'Week of'), W * 0.6, 10 * u, W * 0.4 - m, 1.7 * u, M.mutedOn(c, pal.bg), M.mix(pal.ink, pal.bg, 0.6));
  if (k.sub) M.tx(c, k.sub, m, 16.5 * u, W - 2 * m, 1.7 * u, M.mutedOn(c, pal.bg), { lines: 1, name: 'Subheading' });
  const days = M.parts(M.lab(k, 'days', 'Mon|Tue|Wed|Thu|Fri|Sat|Sun'));
  const times = (k.labels?.times ?? '7:00,8:00,9:00,10:00,11:00,12:00,13:00,14:00,15:00,16:00,17:00,18:00,19:00,20:00').split(',');
  const y = 22 * u, tw = Math.max(...times.map((t) => t.trim().length)) > 6 ? 15 * u : 9 * u, gw = W - 2 * m - tw, cw = gw / days.length, hh = 6 * u;
  const rowH = (H - y - hh - 10 * u) / times.length;
  c.rect(m, y, W - 2 * m, hh + rowH * times.length, '#ffffff', 'Grid card', { radius: 1.2 * u });
  days.forEach((d, i) => {
    const x = m + tw + i * cw;
    c.rect(x + 0.4 * u, y + 0.6 * u, cw - 0.8 * u, hh - 1.2 * u, i >= 5 ? pal.accent2 : pal.accent, 'Day header', { radius: 0.8 * u });
    M.vc(M.tx(c, d, x, 0, cw, 1.8 * u, i >= 5 ? M.onColor(pal.accent2) : pal.onAccent, { role: 'label', align: 'center', lines: 1, name: 'Day' }), y + hh / 2);
  });
  c.path(m, y + hh, W - 2 * m, rowH * times.length, M.tableD(W - 2 * m, rowH * times.length, [tw, ...days.slice(1).map((_, i) => tw + (i + 1) * cw)], times.slice(1).map((_, i) => (i + 1) * rowH), 0.1 * u), LINE, 'Grid lines');
  times.forEach((t, i) => M.vc(M.tx(c, t.trim(), m + 0.6 * u, 0, tw - 1.2 * u, 1.5 * u, MUT, { align: 'center', lines: 2, name: 'Time' }), y + hh + i * rowH + rowH / 2));
  foot(c, k, H - 6 * u, M.mutedOn(c, pal.bg));
}

/* 40. Chore chart: name field, chore rows × day star circles, reward box. items = chores ("icon|chore") */
export function m4Chores(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const m = 7 * u;
  { const pts: M.Pt[] = [[0, 0], [W, 0]]; for (let i = 80; i >= 0; i--) pts.push([(i / 80) * W, 26 * u + Math.sin((i / 80) * Math.PI * 4) * 2 * u]); c.path(0, 0, W, 30 * u, M.pp(pts), M.withAlpha(pal.accent, 0.12), 'Top wave'); }
  const tt = M.tx(c, k.head ?? 'Chore chart', m, 6 * u, W - 2 * m, 8 * u, M.inkOn(c, pal.bg), { face: M.headFace(c, k), align: 'center', lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'name', 'Name'), W * 0.25, tt.y + tt.h + 2 * u, W * 0.5, 1.9 * u, M.mutedOn(c, pal.bg), M.mix(pal.ink, pal.bg, 0.6));
  const days = M.parts(M.lab(k, 'days', 'M|T|W|T|F|S|S'));
  const rows = (k.items ?? []).map(M.parts);
  const y0 = tt.y + tt.h + 9 * u, lw = W * 0.34, cw = (W - 2 * m - lw) / days.length, hh = 6 * u;
  const rowH = Math.min(9 * u, (H - y0 - hh - 34 * u) / Math.max(rows.length, 1));
  days.forEach((d, i) => {
    c.circle(m + lw + i * cw + cw / 2, y0 + hh / 2, 2.6 * u, pal.accent, 'Day disc');
    M.vc(M.tx(c, d, m + lw + i * cw, 0, cw, 1.8 * u, pal.onAccent, { role: 'head', align: 'center', lines: 1, name: 'Day' }), y0 + hh / 2);
  });
  rows.forEach(([ic, t], i) => {
    const y = y0 + hh + 1.4 * u + i * rowH;
    c.rect(m, y, W - 2 * m, rowH - 1.2 * u, '#ffffff', 'Row card', { radius: 1.4 * u });
    c.icon(ic && ic.includes(':') ? ic : 'lucide:star', m + 2 * u, y + (rowH - 1.2 * u) / 2 - 2 * u, 4 * u, pal.accent2, 'Chore icon');
    M.vc(M.tx(c, t, m + 7.5 * u, 0, lw - 9 * u, 1.9 * u, INK, { lines: 2, name: 'Chore' }), y + (rowH - 1.2 * u) / 2);
    days.forEach((_, j) => { const s = 3.4 * u; c.path(m + lw + j * cw + cw / 2 - s / 2, y + (rowH - 1.2 * u) / 2 - s / 2, s, s, starRing(s, 0.22 * u), M.withAlpha(pal.accent, 0.55), 'Star box'); });
  });
  const ry = H - 28 * u;
  c.rect(m, ry, W - 2 * m, 20 * u, pal.accent2, 'Reward card', { radius: 2 * u });
  c.icon('lucide:gift', m + 4 * u, ry + 5 * u, 10 * u, M.onColor(pal.accent2), 'Gift icon');
  M.stack(c, m + 18 * u, W - 2 * m - 22 * u, ry + 2 * u, ry + 18 * u, [
    { s: M.lab(k, 'reward', 'My reward'), size: 1.9 * u, role: 'label', color: M.onColor(pal.accent2), lines: 1, name: 'Reward label' },
    { s: k.sub ?? 'Collect all the stars this week for a special treat!', size: 2.2 * u, color: M.onColor(pal.accent2), lines: 3, name: 'Reward text', gap: 0.8 },
  ], { align: 'left' });
  foot(c, k, H - 5.5 * u, M.mutedOn(c, pal.bg2));
}

/* 41. Receipts: two receipt slips per A4 with a dashed cut line; number, date, received from, amount box, payment ticks. */
export function m4Receipt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 6 * u, sh = (H - 3 * m) / 2;
  for (let s = 0; s < 2; s++) {
    const y = m + s * (sh + m);
    c.rect(m, y, W - 2 * m, sh, '#ffffff', 'Receipt', { radius: 1 * u, stroke: { c: pal.accent, w: 0.25 * u } });
    c.rect(m, y, 3 * u, sh, pal.accent, 'Receipt edge', { radius: 1 * u });
    const x = m + 7 * u, w = W - 2 * m - 12 * u;
    M.tx(c, k.head ?? 'Receipt', x, y + 5 * u, w * 0.5, 6 * u, INK, { face: M.headFace(c, k), lines: 1, name: 'Title' });
    if (k.brand) M.tx(c, k.brand, x, y + 13 * u, w * 0.55, 1.8 * u, MUT, { role: 'label', lines: 1, name: 'Brand' });
    const det = [k.place, k.phone].filter(Boolean).join('  ·  ');
    if (det) M.tx(c, det, x, y + 16 * u, w * 0.55, 1.6 * u, MUT, { lines: 1, name: 'Contact' });
    field(c, 'No.', x + w * 0.6, y + 6 * u, w * 0.4, 1.8 * u, INK);
    field(c, 'Date', x + w * 0.6, y + 12 * u, w * 0.4, 1.8 * u, INK);
    let fy = y + 23 * u;
    for (const l of M.parts(M.lab(k, 'fields', 'Received from|The sum of|For'))) { field(c, l, x, fy, w * 0.62, 1.8 * u, INK); fy += 7 * u; }
    const bx = x + w * 0.68, bw = w * 0.32;
    c.rect(bx, y + 22 * u, bw, 14 * u, M.lt(pal.accent, 0.88), 'Amount box', { radius: 1 * u });
    M.tx(c, M.lab(k, 'amount', 'Amount'), bx + 2 * u, y + 23.5 * u, bw - 4 * u, 1.6 * u, M.read(pal.accent, M.lt(pal.accent, 0.88)), { role: 'label', lines: 1, name: 'Amount label' });
    M.tx(c, M.lab(k, 'cur', '$'), bx + 2 * u, y + 27.5 * u, bw - 4 * u, 4.6 * u, INK, { role: 'head', lines: 1, name: 'Currency' });
    const py = fy + 1 * u;
    const pay = M.parts(M.lab(k, 'pay', 'Cash|Card|Bank transfer|Cheque'));
    let px = x;
    M.tx(c, 'Paid by', px, py, 14 * u, 1.6 * u, MUT, { role: 'label', lines: 1, name: 'Paid by' });
    px += 14 * u;
    for (const p of pay) {
      c.path(px, py, 2.2 * u, 2.2 * u, M.boxD(2.2 * u, 0.2 * u, 0.3 * u), INK, 'Tick box');
      const t = c.hug(M.tx(c, p, px + 3 * u, py, 22 * u, 1.6 * u, INK, { lines: 1, name: 'Payment option' }));
      px = t.x + t.w + 4 * u;
    }
    field(c, 'Signature', x + w * 0.5, y + sh - 9 * u, w * 0.5, 1.7 * u, INK);
    if (k.note) M.tx(c, k.note, x, y + sh - 8.5 * u, w * 0.45, 1.5 * u, MUT, { lines: 2, name: 'Note' });
  }
  const cy = m + sh + m / 2;
  c.path(m, cy - 0.1 * u, W - 2 * m, 0.2 * u, M.dashH(W - 2 * m, 0.2 * u, 1.4 * u, 1 * u), '#9aa0a6', 'Cut line');
  c.path(m - 1 * u, cy - 1.8 * u, 3.6 * u, 3.6 * u, M.scissorsD(3.6 * u), '#6b7177', 'Scissors');
}

/* 42. Big sale sign: kicker, giant word, date/time block, address, item chips, arrow. items = what's for sale */
export function m4BigSign(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 6 * u;
  c.rect(m, m, W - 2 * m, H - 2 * m, { t: 'none' }, 'Border', { stroke: { c: pal.accent, w: 1.2 * u } });
  const sz = Math.min(W * 0.32, 34 * u);
  const hb = M.stack(c, 10 * u, W - 20 * u, 12 * u, H * 0.5, [
    { s: k.kicker, size: 3.4 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: sz, face: M.faceOf(k.labels?.hf ?? 'anton', 400), color: pal.accent, lines: 2, name: 'Headline', gap: 0, lineH: 0.95 },
    { s: k.sub, size: 3 * u, color: M.inkOn(c, pal.bg), lines: 2, name: 'Subheading', gap: 1.4 },
  ], { anchor: 'top' });
  const by = hb.bottom + 4 * u, bh = 20 * u;
  c.rect(10 * u, by, W - 20 * u, bh, pal.accent, 'Date block', { radius: 1.6 * u });
  M.stack(c, 14 * u, W - 46 * u, by + 2 * u, by + bh - 2 * u, [
    { s: k.date, size: 5 * u, face: M.headFace(c, k), color: pal.onAccent, lines: 1, name: 'Date' },
    { s: k.time, size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Time', gap: 0.6 },
  ], { align: 'left' });
  const aw = 20 * u, ah = 12 * u;
  c.path(W - 14 * u - aw, by + bh / 2 - ah / 2, aw, ah, M.pp([[0, ah * 0.3], [aw * 0.6, ah * 0.3], [aw * 0.6, 0], [aw, ah / 2], [aw * 0.6, ah], [aw * 0.6, ah * 0.7], [0, ah * 0.7]]), pal.onAccent, 'Arrow');
  let y = by + bh + 4 * u;
  if (k.place) { const t = M.tx(c, k.place, 10 * u, y, W - 20 * u, 3.6 * u, M.inkOn(c, pal.bg), { role: 'head', align: 'center', lines: 2, name: 'Address' }); y += t.h + 4 * u; }
  const items = k.items ?? [];
  const rowsP: [Obj, Obj][][] = [[]];
  let rowW = 0;
  for (const it of items) {
    const [r, t] = pill(c, it, { x: 0, y: 0, size: 2.2 * u, bg: M.lt(pal.accent2, 0.6), color: M.inkOn(c, M.lt(pal.accent2, 0.6)), anchor: 'left' });
    if (rowW > 0 && rowW + r.w > W - 20 * u) { rowsP.push([]); rowW = 0; }
    rowsP[rowsP.length - 1]!.push([r, t]);
    rowW += r.w + 1.6 * u;
  }
  rowsP.forEach((row, ri) => {
    const total = row.reduce((sum, [r]) => sum + r.w, 0) + 1.6 * u * (row.length - 1);
    let cx = (W - total) / 2;
    for (const [r, t] of row) { const ox = t.x - r.x, oy = t.y - r.y; r.x = cx; r.y = y + ri * 7 * u; t.x = cx + ox; t.y = r.y + oy; cx += r.w + 1.6 * u; }
  });
  const fy = H - 14 * u;
  const det = [k.phone, k.note].filter(Boolean).join('   ·   ');
  if (det) M.tx(c, det, 10 * u, fy, W - 20 * u, 2.4 * u, M.mutedOn(c, pal.bg), { align: 'center', lines: 2, name: 'Footer note' });
}

/* 43. Tear-off flyer (for rent / for sale / lessons): title band, photo frame, feature list, price, tear-off phone tabs. */
export function m4TearOff(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 6 * u, tabH = H * 0.16, bandH = 18 * u;
  c.rect(0, 0, W, bandH, pal.accent, 'Title band');
  M.vc(M.tx(c, k.head, m, 0, W - 2 * m, 9 * u, pal.onAccent, { face: M.faceOf(k.labels?.hf ?? 'anton', 400), align: 'center', lines: 1, upper: true, name: 'Headline' }), bandH / 2);
  let y = bandH + 4 * u;
  const sub = M.tx(c, k.sub, m, y, W - 2 * m, 3.2 * u, INK, { role: 'head', align: 'center', lines: 2, name: 'Subheading' });
  y += sub.h + 3 * u;
  const bodyB = H - tabH - 6 * u;
  const fh = (bodyB - y) * 0.48;
  M.frame(c, m, y, W - 2 * m, fh, 'rounded', hintOf(k, 0), { radius: 1.6 * u });
  if (k.price) {
    const [r] = pill(c, k.price, { x: W - m - 2 * u, y: y + fh - 9 * u, size: 3.6 * u, bg: pal.accent2, color: M.onColor(pal.accent2), anchor: 'right', role: 'head' });
    void r;
  }
  y += fh + 3 * u;
  const rows = (k.items ?? []).map(M.parts);
  const colW = (W - 2 * m) / 2;
  rows.forEach(([ic, t], i) => {
    const x = m + (i % 2) * colW, yy = y + Math.floor(i / 2) * 6.4 * u;
    c.circle(x + 2.2 * u, yy + 2.2 * u, 2.2 * u, M.lt(pal.accent, 0.85), 'Icon disc');
    c.icon(ic && ic.includes(':') ? ic : 'lucide:check', x + 0.9 * u, yy + 0.9 * u, 2.6 * u, M.read(pal.accent, M.lt(pal.accent, 0.85), 3), 'Feature icon');
    M.vc(M.tx(c, t ?? ic, x + 6 * u, 0, colW - 7 * u, 2 * u, INK, { lines: 1, name: 'Feature' }), yy + 2.2 * u);
  });
  y += Math.ceil(rows.length / 2) * 6.4 * u + 1 * u;
  const call = [k.cta, k.phone].filter(Boolean).join('  ');
  if (call) M.tx(c, call, m, Math.min(y, bodyB - 5 * u), W - 2 * m, 3 * u, M.read(pal.accent, '#ffffff'), { role: 'head', align: 'center', lines: 1, name: 'Call to action' });
  // tabs
  const ty = H - tabH, n = Number(k.labels?.tabs ?? 8), tw = W / n;
  c.path(0, ty - 0.1 * u, W, 0.2 * u, M.dashH(W, 0.2 * u, 1.2 * u, 0.9 * u), '#9aa0a6', 'Tear line');
  c.path(1 * u, ty - 1.8 * u, 3.6 * u, 3.6 * u, M.scissorsD(3.6 * u), '#6b7177', 'Scissors');
  const tabText = [M.lab(k, 'tab', k.head ?? ''), k.phone].filter(Boolean).join('  ');
  for (let i = 0; i < n; i++) {
    if (i) c.path(i * tw - 0.1 * u, ty + 1 * u, 0.2 * u, tabH - 1 * u, M.dashV(tabH - 1 * u, 0.2 * u, 1 * u, 0.8 * u), '#b5babf', 'Tab cut');
    const t = M.tx(c, tabText, 0, 0, tabH - 3 * u, Math.min(1.9 * u, tw * 0.3), INK, { role: 'label', align: 'center', lines: 2, name: 'Tab text' });
    t.x = i * tw + tw / 2 - t.w / 2; t.y = ty + tabH / 2 - t.h / 2; t.rot = -90;
    c.overlapOk.add(t.id);
  }
}

/* 44. Lost & found poster: big word, drop-in photo, detail rows, reward burst, contact bar. items "Label|Value" */
export function m4Lost(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 6 * u;
  const word = M.tx(c, k.head ?? 'Lost', m, 4 * u, W - 2 * m, 22 * u, M.read(pal.accent, '#ffffff', 3.2), { face: M.faceOf(k.labels?.hf ?? 'anton', 400), align: 'center', lines: 1, upper: true, name: 'Headline' });
  const sub = M.tx(c, k.sub, m, word.y + word.h, W - 2 * m, 4 * u, INK, { role: 'head', align: 'center', lines: 2, name: 'Subheading' });
  const fy = sub.y + sub.h + 3 * u, fh = H * 0.36, fw = W - 2 * m;
  c.rect(m - 0.8 * u, fy - 0.8 * u, fw + 1.6 * u, fh + 1.6 * u, pal.accent, 'Photo border', { radius: 1.4 * u });
  M.frame(c, m, fy, fw, fh, 'rounded', hintOf(k, 0), { radius: 1 * u });
  if (k.price) {
    const R = 11 * u, cx = W - m - R * 0.6, cy = fy + fh - R * 0.2;
    c.path(cx - R, cy - R, 2 * R, 2 * R, burstD(2 * R, 18), pal.accent2, 'Reward burst');
    M.stack(c, cx - R * 0.7, R * 1.4, cy - R * 0.6, cy + R * 0.6, [
      { s: M.lab(k, 'reward', 'Reward'), size: 1.8 * u, role: 'label', color: M.onColor(pal.accent2), lines: 1, name: 'Reward label' },
      { s: k.price, size: 4.4 * u, role: 'head', color: M.onColor(pal.accent2), lines: 1, name: 'Reward' },
    ]);
  }
  let y = fy + fh + 4 * u;
  const rows = (k.items ?? []).map(M.parts);
  const lw = W * 0.26;
  rows.forEach(([l, v]) => {
    M.tx(c, l, m, y, lw, 1.9 * u, M.read(pal.accent, '#ffffff'), { role: 'label', lines: 1, name: 'Detail label' });
    const t = M.tx(c, v, m + lw, y - 0.2 * u, W - 2 * m - lw, 2.3 * u, INK, { lines: 2, name: 'Detail' });
    y += Math.max(t.h, 2.4 * u) + 1.6 * u;
    c.rect(m, y - 0.9 * u, W - 2 * m, 0.1 * u, LINE, 'Rule');
  });
  const bh = 14 * u, by = H - bh;
  c.rect(0, by, W, bh, INK, 'Contact bar');
  M.stack(c, m, W - 2 * m, by + 1.5 * u, H - 1.5 * u, [
    { s: k.cta ?? 'Please call', size: 1.9 * u, role: 'label', color: '#ffffff', lines: 1, name: 'CTA' },
    { s: k.phone, size: 5 * u, role: 'head', color: '#ffffff', lines: 1, name: 'Phone', gap: 0.4 },
  ]);
  if (k.note) M.tx(c, k.note, m, by - 6 * u, W - 2 * m, 1.7 * u, MUT, { align: 'center', lines: 2, name: 'Note' });
}

/* 45. Event program: ornament header, script title, date/place, order of events (time | title | detail), thanks. */
export function m4Program(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 8 * u;
  c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, { t: 'none' }, 'Frame', { stroke: { c: pal.accent, w: 0.3 * u } });
  c.rect(5.4 * u, 5.4 * u, W - 10.8 * u, H - 10.8 * u, { t: 'none' }, 'Frame inner', { stroke: { c: M.withAlpha(pal.accent, 0.5), w: 0.12 * u } });
  const hb = M.stack(c, m, W - 2 * m, 10 * u, H * (F.card ? 0.34 : 0.3), [
    { s: k.kicker, size: 2 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.card ? 11 : 10) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline', gap: 1 },
    (kk: number) => M.divider(c, W / 2, 0, 30 * u * kk, pal.accent),
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 2 * u, role: 'label', color: M.inkOn(c, pal.bg), lines: 2, name: 'Date and place', gap: 2 },
  ], { anchor: 'top' });
  const rows = (k.items ?? []).map(M.parts);
  const y0 = hb.bottom + 6 * u, y1 = H - (k.sub ? 20 : 10) * u;
  const step = Math.min(14 * u, (y1 - y0) / Math.max(1, rows.length));
  const lx = W * 0.32;
  c.rect(lx - 0.1 * u, y0 + 1 * u, 0.2 * u, step * (rows.length - 1), M.withAlpha(pal.accent, 0.5), 'Timeline');
  rows.forEach(([t, ti, d], i) => {
    const y = y0 + i * step;
    c.circle(lx, y + 1.2 * u, 1 * u, pal.accent, 'Timeline dot');
    M.tx(c, t, m, y, lx - m - 3 * u, 2 * u, M.acc(c, pal.bg), { role: 'label', align: 'right', lines: 1, name: 'Time' });
    const tt = M.tx(c, ti, lx + 3 * u, y - 0.4 * u, W - lx - 3 * u - m, 2.6 * u, M.inkOn(c, pal.bg), { face: M.headFace(c, k), lines: 1, name: 'Item title' });
    if (d) M.tx(c, d, lx + 3 * u, tt.y + tt.h + 0.3 * u, W - lx - 3 * u - m, 1.7 * u, M.mutedOn(c, pal.bg), { lines: 2, name: 'Item detail' });
  });
  if (k.sub) M.stack(c, m + 4 * u, W - 2 * m - 8 * u, y1 + 2 * u, H - 9 * u, [{ s: k.sub, size: 2 * u, color: M.mutedOn(c, pal.bg), lines: 3, name: 'Thanks', italic: true }]);
}

/* 46. Log sheet: dark header band, write-on info fields, dark column header, many rows. labels.cols / cw / rows / info */
export function m4Log(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 6 * u;
  const dark = M.dk(pal.accent, 0.45);
  c.rect(0, 0, W, 18 * u, dark, 'Header band');
  c.icon(M.lab(k, 'icon', 'lucide:clipboard-list'), m, 4 * u, 10 * u, M.lt(pal.accent, 0.5), 'Header icon');
  M.stack(c, m + 14 * u, W - 2 * m - 14 * u, 3 * u, 15 * u, [
    { s: k.head, size: 5.2 * u, face: M.headFace(c, k), color: '#ffffff', lines: 1, name: 'Headline' },
    { s: k.sub, size: 1.7 * u, color: '#ffffff', lines: 2, name: 'Subheading', gap: 0.6 },
  ], { align: 'left' });
  const info = M.parts(M.lab(k, 'info', 'Location|Month|Checked by'));
  const iw = (W - 2 * m - (info.length - 1) * 3 * u) / info.length;
  info.forEach((l, i) => field(c, l, m + i * (iw + 3 * u), 22 * u, iw, 1.7 * u, INK));
  const heads = cols(k, 'Date|Time|Task|Initials');
  const n = Number(k.labels?.rows ?? 24), y = 29 * u;
  const rowH = (H - y - 11 * u) / (n + 1);
  table(c, m, y, W - 2 * m, rowH, n, heads, widths(k, heads.length), { headBg: dark, headInk: '#ffffff', zebra: M.lt(pal.accent, 0.92), line: '#d5d9de' });
  foot(c, k, H - 7 * u);
}

/* 47. Meal planner: day rows × meal columns, grocery checklist sidebar. */
export function m4Meals(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 6 * u;
  M.tx(c, k.head ?? 'Meal planner', m, 6 * u, W * 0.52, 8 * u, M.inkOn(c, pal.bg), { face: M.scriptFace(c, k), lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'week', 'Week of'), W * 0.62, 10 * u, W * 0.38 - m, 1.7 * u, M.mutedOn(c, pal.bg), M.mix(pal.ink, pal.bg, 0.6));
  const days = M.parts(M.lab(k, 'days', 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday'));
  const meals = M.parts(M.lab(k, 'meals', 'Breakfast|Lunch|Dinner'));
  const y0 = 20 * u, gw = W * 0.68, dw = 13 * u, cw = (gw - dw) / meals.length, hh = 5 * u;
  const rowH = (H - y0 - hh - 10 * u) / days.length;
  meals.forEach((ml, i) => M.vc(M.tx(c, ml, m + dw + i * cw, 0, cw, 1.7 * u, M.acc(c, pal.bg), { role: 'label', align: 'center', lines: 1, name: 'Meal' }), y0 + hh / 2));
  days.forEach((d, i) => {
    const y = y0 + hh + i * rowH;
    c.rect(m, y + 0.5 * u, dw - 1 * u, rowH - 1 * u, i % 2 ? pal.accent2 : pal.accent, 'Day tab', { radius: 1 * u });
    const t = M.tx(c, d, 0, 0, rowH - 3 * u, 1.7 * u, i % 2 ? M.onColor(pal.accent2) : pal.onAccent, { role: 'label', align: 'center', lines: 1, name: 'Day' });
    t.x = m + (dw - 1 * u) / 2 - t.w / 2; t.y = y + rowH / 2 - t.h / 2; t.rot = -90; c.overlapOk.add(t.id);
    meals.forEach((_, j) => c.rect(m + dw + j * cw + 0.5 * u, y + 0.5 * u, cw - 1 * u, rowH - 1 * u, '#ffffff', 'Meal box', { radius: 1 * u }));
  });
  const sx = m + gw + 3 * u, sw = W - sx - m;
  c.rect(sx, y0, sw, H - y0 - 10 * u, '#ffffff', 'Grocery card', { radius: 1.4 * u });
  M.tx(c, M.lab(k, 'list', 'Grocery list'), sx + 2.4 * u, y0 + 2.4 * u, sw - 4.8 * u, 1.6 * u, M.read(pal.accent, '#ffffff'), { role: 'label', lines: 2, name: 'List label' });
  const items = k.items ?? [];
  for (let y = y0 + 8 * u, i = 0; y < H - 14 * u; y += 4.4 * u, i++) {
    c.path(sx + 2.4 * u, y, 2 * u, 2 * u, M.boxD(2 * u, 0.2 * u), pal.accent, 'Checkbox');
    c.rect(sx + 5.4 * u, y + 2.1 * u, sw - 8 * u, 0.1 * u, LINE, 'Write line');
    if (items[i]) M.vc(M.tx(c, items[i], sx + 5.4 * u, 0, sw - 8 * u, 1.55 * u, INK, { lines: 1, name: 'Grocery item' }), y + 1 * u);
  }
  foot(c, k, H - 6 * u, M.mutedOn(c, pal.bg));
}

/* 48. Emergency contacts: house info strip, grid of contact cards with icon + write-on lines. items "icon|Label" */
export function m4Contacts(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 6 * u;
  c.rect(0, 0, W, 24 * u, pal.accent, 'Header band');
  c.circle(W - m - 8 * u, 12 * u, 8 * u, pal.onAccent, 'Icon disc');
  c.icon(M.lab(k, 'icon', 'lucide:siren'), W - m - 12.5 * u, 7.5 * u, 9 * u, pal.accent, 'Header icon');
  M.stack(c, m, W - 2 * m - 20 * u, 3 * u, 21 * u, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6 * u, face: M.headFace(c, k), color: pal.onAccent, lines: 2, name: 'Headline', gap: 0.6 },
  ], { align: 'left' });
  const info = M.parts(M.lab(k, 'info', 'Our address|Nearest hospital'));
  info.forEach((l, i) => field(c, l, m, 29 * u + i * 6 * u, W - 2 * m, 1.8 * u, INK));
  const rows = (k.items ?? []).map(M.parts);
  const y0 = 29 * u + info.length * 6 * u + 3 * u;
  const cw = (W - 2 * m - 3 * u) / 2, nR = Math.ceil(rows.length / 2);
  const ch = Math.min(26 * u, (H - y0 - 10 * u - (nR - 1) * 3 * u) / nR);
  rows.forEach(([ic, l], i) => {
    const x = m + (i % 2) * (cw + 3 * u), y = y0 + Math.floor(i / 2) * (ch + 3 * u);
    c.rect(x, y, cw, ch, ZEBRA, 'Contact card', { radius: 1.6 * u });
    c.circle(x + 5 * u, y + 5 * u, 3 * u, pal.accent, 'Card icon disc');
    c.icon(ic && ic.includes(':') ? ic : 'lucide:phone', x + 3.2 * u, y + 3.2 * u, 3.6 * u, pal.onAccent, 'Card icon');
    M.vc(M.tx(c, l ?? ic, x + 10 * u, 0, cw - 12 * u, 2 * u, INK, { role: 'head', lines: 1, name: 'Contact label' }), y + 5 * u);
    const fl = M.parts(M.lab(k, 'fields', 'Name|Phone'));
    fl.forEach((f, j) => field(c, f, x + 3 * u, y + 10 * u + j * ((ch - 12 * u) / fl.length), cw - 6 * u, 1.6 * u, MUT));
  });
  foot(c, k, H - 6 * u);
}

/* 49. Habit tracker: month field, habit rows × 31 numbered day circles, legend. items = habits */
export function m4Habit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 5 * u;
  M.tx(c, k.head ?? 'Habit tracker', m, 6 * u, W * 0.52, 7 * u, M.inkOn(c, pal.bg), { face: M.headFace(c, k), lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'month', 'Month'), W * 0.62, 9 * u, W * 0.38 - m, 1.7 * u, M.mutedOn(c, pal.bg), M.mix(pal.ink, pal.bg, 0.6));
  if (k.sub) M.tx(c, k.sub, m, 15 * u, W - 2 * m, 1.7 * u, M.mutedOn(c, pal.bg), { lines: 2, name: 'Subheading' });
  const habits = k.items ?? [];
  const n = Math.max(habits.length, Number(k.labels?.rows ?? 12));
  const lw = W * 0.24, days = 31, gw = W - 2 * m - lw, cs = gw / days;
  const y0 = 21 * u, hh = 4 * u;
  const rowH = Math.min(7 * u, (H - y0 - hh - 10 * u) / n);
  for (let d = 0; d < days; d++) M.vc(M.tx(c, String(d + 1), m + lw + d * cs - 0.5 * u, 0, cs + 1 * u, 1.3 * u, M.mutedOn(c, pal.bg), { align: 'center', lines: 1, name: 'Day number', minSize: 31 }), y0 + hh / 2);
  for (let i = 0; i < n; i++) {
    const y = y0 + hh + i * rowH;
    c.rect(m, y + 0.4 * u, W - 2 * m, rowH - 0.8 * u, '#ffffff', 'Habit row', { radius: rowH / 2 });
    c.rect(m, y + 0.4 * u, lw, rowH - 0.8 * u, i % 3 === 0 ? pal.accent : i % 3 === 1 ? pal.accent2 : pal.deco, 'Habit tab', { radius: rowH / 2 });
    const bg = i % 3 === 0 ? pal.accent : i % 3 === 1 ? pal.accent2 : pal.deco;
    if (habits[i]) M.vc(M.tx(c, habits[i], m + 2.4 * u, 0, lw - 4 * u, 1.7 * u, M.onColor(bg), { role: 'label', lines: 1, name: 'Habit' }), y + rowH / 2);
    let d = '';
    const r = Math.min(cs, rowH) * 0.34;
    for (let j = 0; j < days; j++) d += M.pp(M.ellPts(m + lw + j * cs + cs / 2, rowH / 2, r, r, 0, 16)) + M.hole(M.ellPts(m + lw + j * cs + cs / 2, rowH / 2, r - 0.18 * u, r - 0.18 * u, 0, 16));
    c.path(0, y, W, rowH, d, M.withAlpha(bg, 0.8), 'Day circles');
  }
  foot(c, k, H - 6 * u, M.mutedOn(c, pal.bg));
}

/* 50. Monthly budget: income + savings cards, expense table (category | budget | actual | difference), totals. items = categories */
export function m4Budget(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const m = 7 * u;
  c.rect(0, 0, W, 3 * u, pal.accent, 'Top rule');
  M.tx(c, k.head ?? 'Monthly budget', m, 7 * u, W * 0.52, 7 * u, INK, { face: M.headFace(c, k), lines: 1, name: 'Headline' });
  field(c, M.lab(k, 'month', 'Month'), W * 0.62, 10 * u, W * 0.38 - m, 1.7 * u, MUT);
  const cards = M.parts(M.lab(k, 'cards', 'Income|Savings goal|Left to spend'));
  const cw = (W - 2 * m - (cards.length - 1) * 3 * u) / cards.length;
  cards.forEach((l, i) => {
    const x = m + i * (cw + 3 * u), y = 19 * u, bg = i === 0 ? pal.accent : i === 1 ? M.lt(pal.accent2, 0.5) : ZEBRA;
    c.rect(x, y, cw, 14 * u, bg, 'Summary card', { radius: 1.6 * u });
    M.tx(c, l, x + 2.6 * u, y + 2.4 * u, cw - 5.2 * u, 1.7 * u, i === 0 ? pal.onAccent : INK, { role: 'label', lines: 1, name: 'Card label' });
    M.tx(c, M.lab(k, 'cur', '$'), x + 2.6 * u, y + 6.4 * u, cw - 5.2 * u, 4 * u, i === 0 ? pal.onAccent : INK, { role: 'head', lines: 1, name: 'Card amount' });
  });
  const heads = cols(k, 'Category|Budget|Actual|Difference');
  const cats = k.items ?? [];
  const n = Math.max(cats.length, 12) + 1;
  const y = 38 * u, rowH = Math.min(5.6 * u, (H - y - 22 * u) / (n + 1));
  const tb = table(c, m, y, W - 2 * m, rowH, n, heads, widths(k, heads.length), { headBg: M.lt(pal.accent, 0.82), headInk: M.read(pal.accent, M.lt(pal.accent, 0.82)), zebra: ZEBRA, first: (i) => (i === n - 1 ? M.lab(k, 'total', 'Total') : cats[i]) });
  const gy = tb.bottom + 5 * u;
  M.tx(c, M.lab(k, 'goal', 'Savings progress'), m, gy, W * 0.5, 1.7 * u, MUT, { role: 'label', lines: 1, name: 'Goal label' });
  let d = '';
  for (let i = 0; i < 10; i++) d += M.pp(M.rrect(i * ((W - 2 * m) / 10), 0, (W - 2 * m) / 10 - 1 * u, 4 * u, 1 * u)) + M.hole(M.rrect(i * ((W - 2 * m) / 10) + 0.2 * u, 0.2 * u, (W - 2 * m) / 10 - 1.4 * u, 3.6 * u, 0.8 * u));
  c.path(m, gy + 3.4 * u, W - 2 * m, 4 * u, d, pal.accent, 'Progress boxes');
  foot(c, k, H - 6 * u);
}

/* 51. House rules: title, numbered rules with icon discs, thank-you footer band. items "icon|rule" */
export function m4Rules(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 9 * u;
  const hb = M.stack(c, m, W - 2 * m, 9 * u, 34 * u, [
    { s: k.kicker, size: 2.2 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline', gap: 0.8 },
    (kk: number) => M.divider(c, W / 2, 0, 26 * u * kk, pal.accent),
  ], { anchor: 'top' });
  const rows = (k.items ?? []).map(M.parts);
  const y0 = hb.bottom + 6 * u, y1 = H - 22 * u;
  const step = Math.min(15 * u, (y1 - y0) / Math.max(1, rows.length));
  rows.forEach(([ic, t], i) => {
    const y = y0 + i * step, R = Math.min(5 * u, step * 0.38);
    c.circle(m + R, y + R, R, pal.accent, 'Rule disc');
    c.icon(ic && ic.includes(':') ? ic : 'lucide:check', m + R * 0.4, y + R * 0.4, R * 1.2, pal.onAccent, 'Rule icon');
    M.tx(c, String(i + 1).padStart(2, '0'), m + 2 * R + 3 * u, y + R - 1.6 * u, 7 * u, 2.6 * u, M.acc(c, pal.bg), { role: 'head', lines: 1, name: 'Rule number' });
    M.vc(M.tx(c, t ?? ic, m + 2 * R + 11 * u, 0, W - 2 * m - 2 * R - 11 * u, 2.6 * u, M.inkOn(c, pal.bg), { lines: 2, name: 'Rule' }), y + R);
  });
  c.rect(0, H - 16 * u, W, 16 * u, pal.accent, 'Footer band');
  M.stack(c, m, W - 2 * m, H - 15 * u, H - 1 * u, [
    { s: k.sub ?? 'Thank you!', size: 3.4 * u, face: M.scriptFace(c, k), color: pal.onAccent, lines: 1, name: 'Thanks' },
    { s: k.note, size: 1.7 * u, color: pal.onAccent, lines: 1, name: 'Note', gap: 0.6 },
  ]);
}

/* ---------------- local art ---------------- */
function starRing(s: number, t: number): string {
  const o = M.starPts(s / 2, s / 2, s / 2, 5, 0.48), i = M.starPts(s / 2, s / 2 + t * 0.2, s / 2 - t * 2.2, 5, 0.48);
  return M.pp(o) + M.hole(i);
}
function burstD(s: number, n: number): string {
  const pts: M.Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? s * 0.42 : s / 2; pts.push([s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r]); }
  return M.pp(pts);
}
