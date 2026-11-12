/** W4-K signs, notices, Facebook covers and web banners for local venues. Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

const sqr = (c: Ctx) => c.H < c.W * 1.15;

/** Clock face art: ring, 12 ticks, two hands. */
function clock(c: Ctx, cx: number, cy: number, r: number, col: string, face: string) {
  c.circle(cx, cy, r, face, 'Clock face');
  c.path(cx - r, cy - r, 2 * r, 2 * r, K.ringD(r, r, r, r * 0.08), col, 'Clock ring');
  let d = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = r * 0.74, r1 = r * 0.84, t = r * 0.035; const s = Math.sin(a), co = Math.cos(a); d += K.poly([[r + s * r0 - co * t, r - co * r0 - s * t], [r + s * r1 - co * t, r - co * r1 - s * t], [r + s * r1 + co * t, r - co * r1 + s * t], [r + s * r0 + co * t, r - co * r0 + s * t]]); }
  c.path(cx - r, cy - r, 2 * r, 2 * r, d, col, 'Clock ticks');
  const hand = (a: number, L: number, t: number) => { const s = Math.sin(a), co = Math.cos(a); return K.poly([[r - co * t, r - s * t], [r + s * L - co * t, r - co * L - s * t], [r + s * L + co * t, r - co * L + s * t], [r + co * t, r + s * t]]); };
  c.path(cx - r, cy - r, 2 * r, 2 * r, hand(Math.PI * 0.33, r * 0.45, r * 0.05) + hand(-Math.PI * 0.35, r * 0.65, r * 0.035) + K.circ(r, r, r * 0.07), col, 'Clock hands');
}

/* 37. Opening hours board: clock, title, day rows (closed rows muted), note. items: "Day|hours" ('Closed' dims the row) */
export function k4HoursBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = (sq ? 7 : 8) * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const cr = (sq ? 9 : 11) * u;
  clock(c, W / 2, M + cr, cr, pal.accent, pal.surface);
  const hb = K.lines(c, M, W - 2 * M, M + 2 * cr + 3 * u, M + 2 * cr + (sq ? 20 : 30) * u, [
    { s: k.brand, size: (sq ? 2.6 : 2.4) * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (sq ? 8 : 10) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'top', gap: 1 * u });
  const rows = K.rowsOf(k);
  const foot = k.note || k.phone ? (sq ? 8 : 12) * u : 0;
  const y0 = hb.bottom + (sq ? 3 : 5) * u, y1 = H - M - foot;
  const rh = Math.min((y1 - y0) / rows.length, (sq ? 11 : 13) * u);
  const ty = y0 + (y1 - y0 - rh * rows.length) / 2;
  const x0 = M + (sq ? 6 : 2) * u, x1 = W - M - (sq ? 6 : 2) * u;
  rows.forEach(([d, h], i) => {
    const y = ty + i * rh;
    const closed = /closed/i.test(h ?? '');
    if (i % 2 === 0) c.rect(x0, y + 0.4 * u, x1 - x0, rh - 0.8 * u, K.withAlpha(pal.surface, pal.dark ? 0.08 : 0.7), 'Row band', { radius: 1.2 * u });
    const fs = Math.min(rh * 0.38, (sq ? 3.4 : 4.4) * u);
    K.vc(c.text(d ?? '', { x: x0 + 2 * u, y: 0, w: (x1 - x0) * 0.5, size: fs, role: 'head', name: 'Day', color: closed ? pal.muted : pal.ink, maxLines: 1 }), y + rh / 2);
    K.vc(c.text(h ?? '', { x: x0 + (x1 - x0) * 0.45, y: 0, w: (x1 - x0) * 0.55 - 2 * u, size: fs, role: closed ? 'label' : 'num', name: 'Hours', color: closed ? pal.accent : pal.ink, align: 'right', maxLines: 1 }), y + rh / 2);
  });
  if (foot) K.lines(c, M, W - 2 * M, H - M - foot + 2 * u, H - M, [
    { s: k.note, size: (sq ? 2.4 : 2.6) * u, color: pal.muted, lines: 2, name: 'Note' },
    { s: k.phone, size: (sq ? 2.6 : 3) * u, role: 'num', color: pal.ink, lines: 1, name: 'Phone' },
  ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
}

/* 38. Hanging door sign: nail, string and board with a big word; message and brand under. */
export function k4DoorSign(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 7 * u, 0.5 * u), K.withAlpha(pal.muted, 0.15), 'Wall dots');
  const bw = W * (sq ? 0.7 : 0.78), bh = bw * 0.62, top = sq ? 6 * u : 14 * u;
  const bx = (W - bw) / 2;
  const [str, board, nail] = K.hangSignD(bw, bh + bw * 0.28, bw * 0.28, 0.8 * u);
  c.path(bx + 1.2 * u, top + 1.6 * u, bw, bh + bw * 0.28, board, K.withAlpha('#000000', 0.15), 'Board shadow');
  c.path(bx, top, bw, bh + bw * 0.28, str, pal.muted, 'String');
  c.path(bx, top, bw, bh + bw * 0.28, board, pal.accent, 'Board');
  c.path(bx, top, bw, bh + bw * 0.28, nail, K.dk(pal.ink, 0), 'Nail');
  const by = top + bw * 0.28;
  c.path(bx + 3 * u, by + 3 * u, bw - 6 * u, bh - 6 * u, K.frameD(bw - 6 * u, bh - 6 * u, 0.4 * u, 2 * u), K.withAlpha(pal.onAccent, 0.5), 'Board inlay');
  K.lines(c, bx + 7 * u, bw - 14 * u, by + 7 * u, by + bh - 5 * u, [
    { s: k.kicker, size: (sq ? 4 : 4) * u, role: 'script', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (sq ? 15 : 17) * u, role: 'head', color: pal.onAccent, lines: 1, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 0.5 * u });
  K.lines(c, 8 * u, W - 16 * u, by + bh + (sq ? 4 : 8) * u, H - 6 * u, [
    { s: k.sub, size: (sq ? 3.4 : 4) * u, color: pal.ink, lines: 3, name: 'Subheading' },
    { s: k.time, size: (sq ? 3 : 3.4) * u, role: 'head', color: pal.accent, lines: 1, name: 'Time' },
    { s: k.brand, size: (sq ? 2.4 : 2.6) * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u });
}

/* 39. House rules: numbered tiles with icons in a grid. items: "icon|Rule|detail" */
export function k4NoticeRules(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, (sq ? 24 : 28) * u, pal.accent, 'Header band');
  K.lines(c, M, W - 2 * M, 3 * u, (sq ? 22 : 26) * u, [
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: k.head, size: (sq ? 7.5 : 9) * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 1 * u });
  const rows = K.rowsOf(k);
  const cols = 2, gap = 3 * u, nR = Math.ceil(rows.length / cols);
  const foot = k.note ? (sq ? 8 : 10) * u : 0;
  const y0 = (sq ? 28 : 33) * u, y1 = H - M - foot;
  const cw = (W - 2 * M - gap) / cols, ch = (y1 - y0 - (nR - 1) * gap) / nR;
  rows.forEach(([ic, rule, det], i) => {
    const x = M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Rule tile', { radius: 2 * u, shadow: K.soft(c, 0.08, 0.4, 1.2) });
    const ds = Math.min(ch * 0.55, (sq ? 10 : 12) * u);
    c.circle(x + 2.4 * u + ds / 2, y + ch / 2, ds / 2, K.mix(pal.accent, pal.surface, 0.85), 'Icon disc');
    c.icon(ic ?? 'lucide:info', x + 2.4 * u + ds * 0.22, y + ch / 2 - ds * 0.28, ds * 0.56, pal.accent, 'Rule icon');
    c.text(String(i + 1), { x: x + cw - 7 * u, y: y + 1.4 * u, w: 5 * u, size: 2.4 * u, role: 'num', name: 'Rule number', color: pal.muted, align: 'right', maxLines: 1 });
    const lx = x + 4.4 * u + ds;
    K.lines(c, lx, x + cw - lx - 6 * u, y + 1.4 * u, y + ch - 1.4 * u, [
      { s: rule, size: (sq ? 3 : 3.4) * u, role: 'head', color: pal.ink, lines: 2, name: 'Rule' },
      { s: det, size: (sq ? 2.3 : 2.4) * u, color: pal.muted, lines: 3, name: 'Rule detail' },
    ], { anchor: 'middle', gap: 0.5 * u });
  });
  if (k.note) K.tx(c, k.note, M, H - M - foot + 3 * u, W - 2 * M, (sq ? 2.4 : 2.6) * u, pal.muted, { align: 'center', lines: 2, name: 'Note' });
}

/* 40. Wi-Fi card: big wifi arcs, network and password boxes. labels.network, labels.password */
export function k4WifiCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 8 * u;
  c.bg(pal.accent);
  c.rect(M * 0.6, M * 0.6, W - 1.2 * M, H - 1.2 * M, pal.bg, 'Card', { radius: 4 * u });
  const ww = (sq ? 30 : 44) * u, wy = (sq ? 9 : 14) * u;
  c.path(W / 2 - ww / 2, wy, ww, ww * 0.8, K.wifiD(ww, ww * 0.8), pal.accent, 'Wi-Fi art');
  const hb = K.lines(c, M + 2 * u, W - 2 * M - 4 * u, wy + ww * 0.8 + 3 * u, wy + ww * 0.8 + (sq ? 20 : 30) * u, [
    { s: k.head, size: (sq ? 8 : 10) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (sq ? 2.8 : 3.2) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1 * u });
  const fields: [string, string][] = [[K.lab(k, 'netLabel', 'Network'), K.lab(k, 'network', 'Guest-WiFi')], [K.lab(k, 'pwLabel', 'Password'), K.lab(k, 'password', 'welcome2026')]];
  const bh = (sq ? 12 : 15) * u;
  let y = hb.bottom + (sq ? 3 : 6) * u;
  for (const [l, v] of fields) {
    c.rect(M + 4 * u, y, W - 2 * M - 8 * u, bh, pal.dark ? pal.surface : pal.bg2, 'Field box', { radius: 2 * u });
    K.lines(c, M + 7 * u, W - 2 * M - 14 * u, y, y + bh, [
      { s: l, size: (sq ? 2.2 : 2.4) * u, role: 'label', color: pal.muted, lines: 1, name: 'Field label' },
      { s: v, size: (sq ? 4.6 : 5.6) * u, role: 'num', color: pal.ink, lines: 1, name: 'Field value' },
    ], { anchor: 'middle', gap: 0.4 * u, align: 'center' });
    y += bh + 2.4 * u;
  }
  K.tx(c, k.brand, M, H - M - 3 * u, W - 2 * M, (sq ? 2.4 : 2.6) * u, pal.accent, { role: 'label', align: 'center', lines: 1, name: 'Brand' });
}

/* 41. Holiday closure: mini month grid with crossed closed dates, reopen card. labels.month, labels.start (weekday 0-6), labels.days (count), items: closed day numbers */
export function k4NoticeClosure(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 7 * u;
  c.bg(pal.bg);
  const hb = K.lines(c, M, W - 2 * M, M, M + (sq ? 24 : 30) * u, [
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (sq ? 8 : 10) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (sq ? 2.8 : 3) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.2 * u });
  const closed = new Set((k.items ?? []).map(Number));
  const start = Number(K.lab(k, 'start', '1')), days = Number(K.lab(k, 'days', '31'));
  const reopenH = (sq ? 14 : 18) * u;
  const gx = M + (sq ? 10 : 2) * u, gw = W - 2 * gx;
  const top = hb.bottom + 3 * u, bottom = H - M - reopenH - 4 * u;
  const [pg, band, rings] = K.calPageD(gw, bottom - top);
  c.path(gx, top, gw, bottom - top, pg, pal.surface, 'Calendar page', { shadow: K.soft(c, 0.12, 0.6, 1.6) });
  c.path(gx, top, gw, bottom - top, band, pal.accent, 'Calendar band');
  c.path(gx, top, gw, bottom - top, rings, pal.ink, 'Calendar rings');
  const ch0 = bottom - top, bandTop = top + ch0 * 0.08, bandH = ch0 * 0.18;
  K.vc(c.text(K.lab(k, 'month', 'December'), { x: gx, y: 0, w: gw, size: (sq ? 4 : 4.6) * u, role: 'head', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 }), bandTop + bandH * 0.6);
  const gtop = bandTop + bandH + 2 * u, cell = (gw - 4 * u) / 7, rowsN = Math.ceil((start + days) / 7);
  const rh = (bottom - gtop - 2 * u) / rowsN;
  for (let dd = 1; dd <= days; dd++) {
    const i = start + dd - 1, x = gx + 2 * u + (i % 7) * cell, y = gtop + Math.floor(i / 7) * rh;
    const off = closed.has(dd);
    if (off) c.circle(x + cell / 2, y + rh / 2, Math.min(cell, rh) * 0.42, pal.accent, 'Closed day');
    K.vc(c.text(String(dd), { x, y: 0, w: cell, size: Math.min(rh * 0.42, (sq ? 2.6 : 3) * u), role: 'num', name: 'Day', color: off ? pal.onAccent : pal.ink, align: 'center', maxLines: 1 }), y + rh / 2);
  }
  const ry = H - M - reopenH;
  c.rect(M, ry, W - 2 * M, reopenH, pal.ink, 'Reopen card', { radius: 2 * u });
  K.lines(c, M + 3 * u, W - 2 * M - 6 * u, ry, ry + reopenH, [
    { s: K.lab(k, 'reopenLabel', 'We reopen'), size: (sq ? 2.4 : 2.6) * u, role: 'label', color: K.ink(c, pal.ink), lines: 1, name: 'Reopen label' },
    { s: k.date, size: (sq ? 4.6 : 5.6) * u, role: 'head', color: K.ink(c, pal.ink), lines: 1, name: 'Reopen date' },
  ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
}

/* 42. Cover with hours panel (fb-cover / web-banner): photo right, brand + headline left, hours chips. labels.hours "Mon–Fri 8–6|Sat 9–4|Sun closed" */
export function k4CoverHours(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W * 0.42;
  K.slot(c, W - pw, 0, pw, H, 'none', k);
  c.path(W - pw - 8 * u, 0, 16 * u, H, K.poly([[8 * u, 0], [16 * u, 0], [8 * u, H], [0, H]]), pal.bg, 'Slant edge');
  const x0 = W / H > 2.4 ? W * 0.2 : 8 * u, w = W - pw - x0 - 4 * u; // keep the profile-photo zone (bottom left) clear
  const hb = K.lines(c, x0, w, 8 * u, H * 0.66, [
    { s: k.brand, size: 3.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 17 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 4.6 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.6 * u });
  const hrs = K.lab(k, 'hours').split('|').filter(Boolean);
  let x = x0;
  const y = Math.max(hb.bottom + 5 * u, H * 0.72);
  const g: Obj[] = [];
  c.icon('lucide:clock', x, y + 0.6 * u, 5.6 * u, pal.accent, 'Clock icon');
  x += 8 * u;
  for (const h of hrs) { const p = K.chip(c, h, x, y, 4.2 * u, pal.dark ? pal.surface : pal.bg2, pal.ink, 'left', 'Hours chip'); g.push(...p); x = p[0]!.x + p[0]!.w + 2 * u; }
}

/* 43. Triptych cover (fb-cover / web-banner): three photos with a centred brand plate. */
export function k4CoverTrio(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const tw = W / 3;
  for (let i = 0; i < 3; i++) K.slot(c, i * tw, 0, tw, H, 'none', k, i);
  c.rect(0, 0, W, H, K.withAlpha('#000000', 0.12), 'Photo tint');
  const pw = W * 0.4, ph = H * 0.62;
  c.rect(W / 2 - pw / 2, H / 2 - ph / 2, pw, ph, pal.surface, 'Brand plate', { radius: 2 * u, shadow: K.soft(c, 0.25, 1, 3) });
  c.path(W / 2 - pw / 2 + 2.4 * u, H / 2 - ph / 2 + 2.4 * u, pw - 4.8 * u, ph - 4.8 * u, K.frameD(pw - 4.8 * u, ph - 4.8 * u, 0.4 * u, 1.4 * u), pal.accent, 'Plate frame');
  K.lines(c, W / 2 - pw / 2 + 6 * u, pw - 12 * u, H / 2 - ph / 2 + 5 * u, H / 2 + ph / 2 - 5 * u, [
    { s: k.kicker, size: 3.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'script', color: pal.ink, lines: 1, name: 'Headline' },
    { s: k.sub, size: 3.6 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
}

/* 44. Booking banner (web-banner / fb-cover): text left, mini booking widget card right with date strip and time chips. labels.days "Mon 12|Tue 13|…", labels.times "10:00|11:30|…" */
export function k4BannerBook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wide = W / H > 2.3;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.circle(W * 0.08, H * 1.05, H * 0.5, pal.deco, 'Deco disc');
  const cw = W * (wide ? 0.36 : 0.44), cx = W - cw - 6 * u, cy = 8 * u, chh = H - 16 * u;
  const tx0 = wide ? W * 0.2 : 7 * u;
  K.lines(c, tx0, cx - tx0 - 5 * u, 7 * u, H - 7 * u, [
    { s: k.brand, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (wide ? 15 : 11) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: (wide ? 4 : 3.2) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.4 * u });
  c.rect(cx, cy, cw, chh, pal.surface, 'Booking card', { radius: 3 * u, shadow: K.soft(c, 0.18, 1, 3) });
  const P = 4 * u;
  const days = K.lab(k, 'days', 'Mon 12|Tue 13|Wed 14|Thu 15').split('|');
  const times = K.lab(k, 'times', '10:00|11:30|14:00|16:30').split('|');
  const dw = (cw - 2 * P - (days.length - 1) * 1.4 * u) / days.length, dh = chh * 0.24;
  K.tx(c, K.lab(k, 'pick', 'Pick a time'), cx + P, cy + P * 0.6, cw - 2 * P, 3 * u, pal.ink, { role: 'head', lines: 1, name: 'Card title' });
  const dy = cy + chh * 0.22;
  days.forEach((d, i) => {
    const x = cx + P + i * (dw + 1.4 * u), on = i === 1;
    c.rect(x, dy, dw, dh, on ? pal.accent : pal.dark ? pal.bg2 : pal.bg2, 'Day tile', { radius: 1.4 * u });
    K.vc(c.text(d, { x: x + 0.5 * u, y: 0, w: dw - 1 * u, size: 2.6 * u, role: 'label', name: 'Day', color: on ? pal.onAccent : pal.ink, align: 'center', maxLines: 2, lineH: 1.1 }), dy + dh / 2);
  });
  const ty = dy + dh + chh * 0.07, tw2 = (cw - 2 * P - (times.length - 1) * 1.4 * u) / times.length, th = chh * 0.16;
  times.forEach((t, i) => {
    const x = cx + P + i * (tw2 + 1.4 * u), booked = i === 2;
    c.rect(x, ty, tw2, th, pal.surface, 'Time chip', { radius: th / 2, stroke: { c: booked ? pal.deco : pal.accent, w: 0.35 * u } });
    K.vc(c.text(t, { x, y: 0, w: tw2, size: 2.5 * u, role: 'num', name: 'Time', color: booked ? pal.muted : pal.ink, align: 'center', maxLines: 1, ...(booked ? { extra: { strike: true } } : {}) }), ty + th / 2);
  });
  const by = cy + chh - P * 0.6 - chh * 0.17;
  c.rect(cx + P, by, cw - 2 * P, chh * 0.17, pal.accent, 'Book button', { radius: 1.6 * u });
  K.vc(c.text(k.cta ?? 'Book now', { x: cx + P, y: 0, w: cw - 2 * P, size: 3 * u, role: 'label', name: 'Call to action', color: pal.onAccent, align: 'center', maxLines: 1 }), by + chh * 0.085);
  void pill;
}
