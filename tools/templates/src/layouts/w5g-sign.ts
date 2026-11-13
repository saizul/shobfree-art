/**
 * W5-G digital signage (tv-landscape 1920 x 1080 / tv-portrait 1080 x 1920): menu boards, tall photo menu, daily
 * special, lobby welcome, event schedule, wayfinding, retail promo, office KPI screen, notice / rules, queue board.
 * `labels.anim = '1'` makes the screen animated (staggered entrances by 45 %, gentle loops; 50 % rule via done()).
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, F, hf, mix, withAlpha, rr, dots, burst, arrowD,
  stack, line1, rows, pick, ink, acc, card, tile, frame, bleed, leader, blob, ticks, hand, autoAnim,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };
const anim = (c: Ctx, k: Copy, o: Parameters<typeof autoAnim>[1] = {}) => { if (k.labels?.anim) autoAnim(c, o); };
const portrait = (c: Ctx) => c.H > c.W;

/** Menu rows "name|price|desc" in a column; returns bottom y. */
function menuCol(c: Ctx, items: string[][], x: number, y: number, w: number, bg: string, o: { title?: string; size?: number; y1: number }) {
  const u = c.u, fg = ink(c, bg), mu = pick(bg, [c.pal.muted, fg]), ac = acc(c, bg, 3);
  let yy = y;
  if (o.title) {
    const t = T(c, o.title, { x, y: yy, w, size: 3.2 * u, name: `Section ${o.title}`, color: ac, face: lab(c), maxLines: 1 });
    c.rect(x, t.y + t.h + 1 * u, w, 0.25 * u, withAlpha(fg, 0.3), 'Section rule');
    yy = t.y + t.h + 3 * u;
  }
  const avail = o.y1 - yy, per = avail / Math.max(1, items.length);
  const sz = Math.min(o.size ?? 3.4, per / u / 2.3);
  for (const [n, p, d] of items) {
    const row0 = yy;
    const pt = T(c, p ?? '', { x: x + w - 18 * u, y: yy, w: 18 * u, size: sz * u, name: 'Price', color: fg, face: hf(c, undefined), align: 'right', maxLines: 1 });
    c.hug(pt, 1);
    const nt = T(c, n ?? '', { x, y: yy, w: w - pt.w - 4 * u, size: sz * u, name: 'Item', color: fg, face: c.fp.head, maxLines: 1 });
    c.hug(nt, 1);
    const ly = yy + nt.h * 0.72;
    if (pt.x - nt.x - nt.w > 4 * u) c.path(0, 0, c.W, c.H, leader(nt.x + nt.w + 1.2 * u, pt.x - 1.2 * u, ly, 0.22 * u, 1.2 * u), withAlpha(fg, 0.45), 'Leader dots');
    yy = nt.y + nt.h + 0.4 * u;
    if (d && per > sz * u * 2.1) { const dt = T(c, d, { x, y: yy, w: w - 20 * u, size: Math.max(2.3, sz * 0.62) * u, name: 'Item note', color: mu, maxLines: 1 }); yy = dt.y + dt.h; }
    yy = Math.max(yy + 1 * u, row0 + per);
  }
  return yy;
}

/* 1. Menu board — header band, three sections with dotted leaders, optional photo strip */
export function d5Menu(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(lin(180, bg, pal.bg2));
  const fg = ink(c, bg);
  const M = 5 * u, hb = 15 * u;
  c.rect(0, 0, W, hb, pal.accent, 'Header band');
  line1(c, k.brand, M, 3 * u, W * 0.5, 6, pal.onAccent, 'Brand', { face: hf(c, k.labels?.hf) });
  line1(c, k.head, W * 0.45, 5 * u, W * 0.55 - M, 3.4, pal.onAccent, 'Menu title', { face: lab(c), align: 'right' });
  const all = rows(k.items).map(([a, b]) => [a, ...b.split('|')]);
  const secs = (k.labels?.sections ?? 'Menu').split(',');
  const photo = k.labels?.photo;
  const area = photo ? W * 0.72 : W;
  const cols = secs.length, cw = (area - M * (cols + 1)) / cols;
  const per = Math.ceil(all.length / cols);
  secs.forEach((s, i) => menuCol(c, all.slice(i * per, i * per + per), M + i * (cw + M), hb + 5 * u, cw, bg, { title: s.trim(), y1: H - 12 * u, size: 4.2 }));
  if (photo) frame(c, area + M * 0.5, hb + 5 * u, W - area - 1.5 * M, H - hb - 17 * u, 'rect', photo, { radius: 2 * u, name: 'Menu photo' });
  c.rect(0, H - 8 * u, W, 8 * u, withAlpha(fg, 0.06), 'Footer band');
  line1(c, k.note, M, H - 6 * u, W - 2 * M, 2.6, pick(mix(bg, fg, 0.06), [pal.muted, fg]), 'Footer note', { align: 'center' });
  anim(c, k, { pulse: /Price$/, still: /Header band|Footer band/ });
}

/* 2. Tall photo menu — photo hero on top, title over a curved panel, list below (portrait) */
export function d5MenuTall(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.surface;
  c.bg(bg);
  const fg = ink(c, bg);
  const ph = H * 0.36;
  if (!bleed(c, k.labels?.photo, 0, ph)) frame(c, 0, 0, W, ph, 'rect', 'none');
  c.path(0, ph - 8 * u, W, 16 * u, `M0 ${8 * u}Q${W / 2} ${-6 * u} ${W} ${8 * u}V${16 * u}H0Z`, bg, 'Curve panel');
  const M = 7 * u;
  const tag = T(c, k.brand, { x: M, y: ph - 15 * u, w: W * 0.6, size: 3 * u, name: 'Brand tag', color: pal.onAccent, face: lab(c), maxLines: 1 });
  c.hug(tag, 2);
  c.rect(tag.x - 2.5 * u, tag.y - 1.5 * u, tag.w + 5 * u, tag.h + 3 * u, pal.accent, 'Brand tag shape', { radius: (tag.h + 3 * u) / 2 });
  c.front(tag);
  const hs = stack(c, M, W - 2 * M, ph + 4 * u, ph + 30 * u, [
    { s: k.head, size: 9, face: hf(c, k.labels?.hf), color: fg, lines: 2, name: 'Menu title', gap: 1.6 },
    { s: k.sub, size: 3.2, color: pick(bg, [pal.muted, fg]), lines: 2, name: 'Subtitle' },
  ]);
  const all = rows(k.items).map(([a, b]) => [a, ...b.split('|')]);
  menuCol(c, all, M, hs.bottom + 5 * u, W - 2 * M, bg, { y1: H - 16 * u, size: 4.2 });
  if (k.price) {
    const D = 26 * u;
    c.path(W - M - D, ph - D * 0.75, D, D, burst(D, 16, 0.86), pal.accent2, 'Offer burst');
    const pt = T(c, k.price, { x: W - M - D + 3 * u, y: 0, w: D - 6 * u, size: 5.5 * u, name: 'Offer price', color: pick(pal.accent2, ['#15130f', '#ffffff']), face: hf(c, k.labels?.hf), align: 'center', maxLines: 2 });
    pt.y = Math.round(ph - D * 0.75 + D / 2 - pt.h / 2);
  }
  c.rect(M, H - 11 * u, W - 2 * M, 0.25 * u, withAlpha(fg, 0.25), 'Footer rule');
  line1(c, k.note, M, H - 8.5 * u, W - 2 * M, 2.8, pick(bg, [pal.muted, fg]), 'Footer note', { align: 'center' });
  anim(c, k, { pulse: /Offer/, still: /Curve panel/ });
}

/* 3. Daily special — round photo, big name, price burst, time window */
export function d5Special(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.accent;
  c.bg(lin(135, bg, mix(bg, '#000000', 0.18)));
  const fg = ink(c, bg);
  const tall = portrait(c);
  c.path(0, 0, W, H, dots(W, H, 30, Math.round((30 * H) / W), 0.16 * u), withAlpha(fg, 0.08), 'Dot pattern');
  const D = tall ? W * 0.72 : H * 0.72, cx = tall ? W / 2 : W * 0.3, cy = tall ? H * 0.3 : H / 2;
  c.circle(cx, cy, D / 2 + 2 * u, withAlpha(fg, 0.15), 'Photo ring');
  frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', k.labels?.photo, { name: 'Special photo' });
  const tx = tall ? 7 * u : W * 0.56, tw = tall ? W - 14 * u : W * 0.4, ty0 = tall ? cy + D / 2 + 6 * u : H * 0.16, ty1 = tall ? H - 30 * u : H * 0.66;
  stack(c, tx, tw, ty0, ty1, [
    { s: k.kicker ?? "Today's special", size: 3.4, face: lab(c), color: fg, name: 'Kicker', gap: 2 },
    { s: k.head, size: 10, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Dish name', gap: 2 },
    { s: k.sub, size: 3.4, color: fg, lines: 3, name: 'Description' },
  ], { anchor: 'middle' });
  const B = tall ? 30 * u : 26 * u, bx = tall ? W - 7 * u - B : W * 0.56, by = tall ? H - 7 * u - B : H * 0.68;
  c.path(bx, by, B, B, burst(B, 18, 0.88), pal.accent2 && pick(pal.accent2, ['#15130f', '#ffffff']) ? pal.accent2 : '#ffd23f', 'Price burst');
  const pc = pick(pal.accent2, ['#15130f', '#ffffff']);
  const pt = T(c, k.price, { x: bx + 3 * u, y: 0, w: B - 6 * u, size: 8 * u, name: 'Price', color: pc, face: hf(c, k.labels?.hf), align: 'center', maxLines: 1 });
  pt.y = Math.round(by + B / 2 - pt.h / 2 - (k.old ? 2 * u : 0));
  if (k.old) T(c, k.old, { x: bx + 3 * u, y: pt.y + pt.h, w: B - 6 * u, size: 2.6 * u, name: 'Old price', color: pc, align: 'center', maxLines: 1, extra: { strike: true } });
  line1(c, [k.time, k.place].filter(Boolean).join('  ·  '), tall ? 7 * u : bx + B + 4 * u, tall ? by + B / 2 - 2 * u : by + B / 2 - 2 * u, tall ? W - B - 18 * u : W - bx - B - 9 * u, 3.2, fg, 'Serving time', { face: lab(c), lines: 2 });
  anim(c, k, { pulse: /Price burst/, drift: /Photo ring/ });
}

/* 4. Lobby welcome — big welcome left, info panel right (clock, date, wifi, floor directory) */
export function d5Lobby(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.bg;
  c.bg(lin(160, pal.bg, pal.bg2));
  const fg = ink(c, bg);
  const pw = W * 0.34, px = W - pw;
  const pb = pal.dark ? pal.surface : pal.ink;
  c.rect(px, 0, pw, H, pb, 'Info panel');
  c.path(-W * 0.1, H * 0.45, W * 0.55, W * 0.55, blob(W * 0.55, W * 0.55, c.r, 8, 0.12), withAlpha(pal.accent, 0.12), 'Soft shape');
  const M = 7 * u;
  c.path(M, M, 6 * u, 6 * u, rr(0, 0, 6 * u, 6 * u, 1.5 * u), pal.accent, 'Logo mark');
  line1(c, k.brand, M + 8 * u, M + 1.2 * u, px - M * 2 - 8 * u, 3.2, fg, 'Brand', { face: lab(c) });
  stack(c, M, px - 2 * M, H * 0.24, H - 14 * u, [
    { s: k.kicker ?? 'Welcome', size: 3.4, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2 },
    { s: k.head, size: 11, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Welcome message', gap: 3 },
    { s: k.sub, size: 3.6, color: pick(bg, [pal.muted, fg]), lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  const pf = pick(pb, ['#ffffff', pal.bg]), pm = withAlpha(pf, 0.8);
  const D = 18 * u, cx = px + pw / 2;
  c.circle(cx, M + D / 2 + 2 * u, D / 2, withAlpha(pf, 0.08), 'Clock face');
  c.path(cx - D / 2, M + 2 * u, D, D, ticks(D, 0.4 * u, 1.8 * u), pf, 'Clock ticks');
  c.path(cx - D / 2, M + 2 * u, D, D, hand(D, 300, D * 0.28, 0.6 * u) + hand(D, 60, D * 0.38, 0.4 * u), acc(c, pb), 'Clock hands');
  line1(c, k.date, px + 4 * u, M + D + 5 * u, pw - 8 * u, 3.4, pf, 'Date', { face: c.fp.head, align: 'center' });
  const floors = rows(k.items);
  let y = M + D + 13 * u;
  c.rect(px + 4 * u, y - 2 * u, pw - 8 * u, 0.2 * u, withAlpha(pf, 0.3), 'Rule');
  for (const [f, d] of floors.slice(0, 6)) {
    const ft = T(c, f, { x: px + 4 * u, y, w: 10 * u, size: 3.4 * u, name: 'Floor', color: acc(c, pb), face: hf(c, k.labels?.hf), maxLines: 1 });
    T(c, d, { x: px + 15 * u, y: y + 0.3 * u, w: pw - 19 * u, size: 2.8 * u, name: 'Floor name', color: pf, maxLines: 1 });
    y = ft.y + ft.h + 2 * u;
  }
  if (k.labels?.wifi) {
    c.rect(px + 4 * u, H - 15 * u, pw - 8 * u, 10 * u, withAlpha(pf, 0.08), 'Wifi card', { radius: 1.5 * u });
    c.icon('lucide:wifi', px + 6.5 * u, H - 12.8 * u, 5.6 * u, acc(c, pb), 'Wifi icon');
    line1(c, k.labels.wifi, px + 14 * u, H - 12.2 * u, pw - 20 * u, 2.6, pm, 'Wifi details', { lines: 2 });
  }
  anim(c, k, { drift: /Soft shape/, still: /Info panel/ });
}

/* 5. Event schedule — agenda rows (time | session | room), the current row highlighted */
export function d5Schedule(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.ink;
  c.bg(lin(150, bg, mix(bg, pal.accent, 0.2)));
  const fg = '#ffffff', mu = withAlpha('#ffffff', 0.78);
  const M = 6 * u, tall = portrait(c);
  const hs = stack(c, M, tall ? W - 2 * M : W * 0.55, M, tall ? H * 0.2 : H * 0.24, [
    { s: k.kicker, size: 3, face: lab(c), color: pick(bg, [pal.accent, pal.accent2, '#ffffff']), name: 'Kicker', gap: 1.6 },
    { s: k.head, size: tall ? 8 : 7, face: hf(c, k.labels?.hf), color: fg, lines: 2, name: 'Event title' },
  ], { anchor: 'bottom' });
  if (!tall) line1(c, [k.date, k.place].filter(Boolean).join('  ·  '), W * 0.6, hs.bottom - 3.4 * u, W * 0.4 - M, 3, mu, 'Date and venue', { align: 'right', face: lab(c) });
  else line1(c, [k.date, k.place].filter(Boolean).join('  ·  '), M, hs.bottom + 2 * u, W - 2 * M, 2.8, mu, 'Date and venue', { face: lab(c) });
  const list = rows(k.items).map(([t, b]) => [t, ...b.split('|')]).slice(0, tall ? 9 : 6);
  const now = Number(k.labels?.now ?? 1);
  const y0 = hs.bottom + (tall ? 9 : 5) * u, rh = (H - M - 6 * u - y0) / list.length;
  list.forEach(([t, s, r], i) => {
    const y = y0 + i * rh, on = i === now;
    card(c, M, y, W - 2 * M, rh - 1.4 * u, on ? pal.accent : withAlpha('#ffffff', 0.07), on ? 'Now row' : `Row ${i + 1}`, { radius: 1.4 * u });
    const col = on ? pal.onAccent : fg;
    const sz = Math.min(4.6, (rh / u) * 0.32);
    T(c, t ?? '', { x: M + 3 * u, y: y + (rh - 1.4 * u) / 2 - sz * u * 0.62, w: 16 * u, size: sz * u, name: 'Time', color: col, face: F('space-grotesk', 700, { lineH: 1.2 }), maxLines: 1 });
    T(c, s ?? '', { x: M + 21 * u, y: y + (rh - 1.4 * u) / 2 - sz * u * 0.62, w: W - 2 * M - 21 * u - (tall ? 30 : 32) * u, size: sz * u, name: 'Session', color: col, face: c.fp.head, maxLines: 1 });
    T(c, on ? `${k.labels?.nowLabel ?? 'Now'} · ${r ?? ''}` : r ?? '', { x: W - M - (tall ? 30 : 30) * u, y: y + (rh - 1.4 * u) / 2 - sz * 0.8 * u * 0.62, w: (tall ? 27 : 27) * u, size: sz * 0.8 * u, name: 'Room', color: on ? pal.onAccent : mu, face: lab(c), align: 'right', maxLines: 1 });
  });
  anim(c, k, { pulse: /^Now row$/ });
}

/* 6. Wayfinding — destinations with direction arrows (portrait or landscape) */
export function d5Wayfind(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.surface;
  c.bg(bg);
  const fg = ink(c, bg);
  const M = 6 * u, hb = portrait(c) ? H * 0.16 : H * 0.22;
  c.rect(0, 0, W, hb, pal.accent, 'Header');
  stack(c, M, W - 2 * M, M, hb - 4 * u, [
    { s: k.kicker, size: 3, face: lab(c), color: pal.onAccent, name: 'Kicker', gap: 1.4 },
    { s: k.head, size: 7.5, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 2, name: 'Title' },
  ], { anchor: 'bottom' });
  const list = rows(k.items).slice(0, portrait(c) ? 8 : 6);
  const cols = portrait(c) ? 1 : 2;
  const per = Math.ceil(list.length / cols), cw = (W - M * (cols + 1)) / cols;
  const rh = (H - hb - 12 * u) / per;
  const rot: Record<string, number> = { right: 0, down: 90, left: 180, up: 270 };
  list.forEach(([d, dir], i) => {
    const col = Math.floor(i / per), row = i % per;
    const x = M + col * (cw + M), y = hb + 4 * u + row * rh;
    c.rect(x, y + rh - 1 * u, cw, 0.25 * u, withAlpha(fg, 0.18), 'Divider');
    const s = Math.min(rh * 0.6, 12 * u);
    const [dd, ic] = dir.split(' ');
    c.rect(x, y + (rh - s) / 2 - 0.5 * u, s, s, pal.ink === fg ? pal.ink : fg, 'Arrow tile', { radius: s * 0.2 });
    c.path(x + s * 0.2, y + (rh - s) / 2 - 0.5 * u + s * 0.2, s * 0.6, s * 0.6, arrowD(s * 0.6, s * 0.6), bg, 'Arrow', { rot: rot[dd ?? 'right'] ?? 0 });
    if (ic) c.icon(ic, x + cw - s * 0.8, y + (rh - s * 0.8) / 2 - 0.5 * u, s * 0.8, acc(c, bg), 'Place icon');
    const sz = Math.min(5, (rh / u) * 0.36);
    T(c, d, { x: x + s + 3 * u, y: y + rh / 2 - sz * u * 0.66 - 0.5 * u, w: cw - s * 2 - 6 * u, size: sz * u, name: 'Destination', color: fg, face: c.fp.head, maxLines: 1 });
  });
  line1(c, k.note, M, H - 6.5 * u, W - 2 * M, 2.6, pick(bg, [pal.muted, fg]), 'Footer note', { align: 'center' });
  anim(c, k, { still: /Header/ });
}

/* 7. Retail promo — huge percentage, offer copy, dates; photo on the other half */
export function d5Retail(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const tall = portrait(c);
  const bg = pal.accent;
  c.bg(bg);
  const fg = pal.onAccent;
  if (tall) frame(c, 0, H * 0.52, W, H * 0.48, 'rect', k.labels?.photo, { name: 'Promo photo' });
  else frame(c, W * 0.5, 0, W * 0.5, H, 'rect', k.labels?.photo, { name: 'Promo photo' });
  if (tall) c.path(0, H * 0.48, W, 8 * u, `M0 0H${W}V${2 * u}Q${W / 2} ${10 * u} 0 ${2 * u}Z`, bg, 'Edge');
  else c.path(W * 0.48, 0, 10 * u, H, `M0 0H${4 * u}Q${12 * u} ${H / 2} ${4 * u} ${H}H0Z`, bg, 'Edge');
  const M = 6 * u, tw = tall ? W - 2 * M : W * 0.42;
  const big = T(c, k.off ?? '30%', { x: M, y: tall ? M + 4 * u : H * 0.12, w: tw, size: (tall ? 30 : 26) * u, name: 'Big discount', face: hf(c, k.labels?.hf, 'anton'), color: fg, maxLines: 1 });
  stack(c, M, tw, big.y + big.h + 1 * u, tall ? H * 0.47 : H - 18 * u, [
    { s: k.kicker ?? 'off', size: 4, face: lab(c), color: fg, name: 'Kicker', gap: 2 },
    { s: k.head, size: 6.5, face: hf(c, k.labels?.hf, 'anton'), color: fg, lines: 3, name: 'Offer', gap: 2 },
    { s: k.sub, size: 3.2, color: fg, lines: 3, name: 'Offer details' },
  ]);
  if (k.date) {
    const t = T(c, k.date, { x: M + 3 * u, y: tall ? H * 0.47 - 7 * u : H - 13 * u, w: tw - 6 * u, size: 3 * u, name: 'Dates', color: bg, face: lab(c), maxLines: 1 });
    c.hug(t, 2);
    const r = c.rect(M, t.y - 1.6 * u, t.w + 6 * u, t.h + 3.2 * u, fg, 'Dates pill', { radius: (t.h + 3.2 * u) / 2 });
    void r; c.front(t);
  }
  anim(c, k, { pulse: /Big discount|Dates pill/, enter: undefined });
}

/* 8. Office KPI screen — metric tiles, a bar chart (sample data) and an announcement ticker */
export function d5Kpi(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0f1722';
  c.bg(bg);
  const fg = '#ffffff', mu = withAlpha('#ffffff', 0.75);
  const hot = pick(bg, [pal.accent, pal.accent2, '#7dd3fc'], 3.5);
  const M = 4 * u;
  line1(c, k.brand, M, M, W * 0.4, 2.8, mu, 'Brand', { face: lab(c) });
  line1(c, k.head, M, M + 4 * u, W * 0.6, 5.4, fg, 'Dashboard title', { face: hf(c, k.labels?.hf) });
  line1(c, k.date, W * 0.6, M + 6 * u, W * 0.4 - M, 2.8, mu, 'Date', { face: lab(c), align: 'right' });
  const stats = (k.stats ?? []).slice(0, 4);
  const y0 = M + 15 * u, tw = (W - M * 5) / 4, th = 20 * u;
  stats.forEach((s, i) => {
    const x = M + i * (tw + M);
    card(c, x, y0, tw, th, withAlpha('#ffffff', 0.06), `Metric ${i + 1} card`, { radius: 1.6 * u, stroke: withAlpha('#ffffff', 0.12) });
    line1(c, s.l, x + 3 * u, y0 + 3 * u, tw - 6 * u, 2.6, mu, `Metric ${i + 1} label`, { face: lab(c) });
    line1(c, s.v, x + 3 * u, y0 + 8 * u, tw - 6 * u, 8, i === 0 ? hot : fg, `Metric ${i + 1} value`, { role: 'num' });
  });
  const cy = y0 + th + 4 * u, ch = H - cy - 14 * u, cw = W * 0.62;
  card(c, M, cy, cw, ch, withAlpha('#ffffff', 0.06), 'Chart card', { radius: 1.6 * u });
  line1(c, k.labels?.chart ?? 'Weekly progress (sample data)', M + 3 * u, cy + 2.5 * u, cw - 6 * u, 2.6, mu, 'Chart title', { face: lab(c) });
  const vals = (k.labels?.bars ?? '40,55,48,62,70,66,82').split(',').map(Number), mx = Math.max(...vals);
  const bw = (cw - 10 * u) / vals.length;
  let bars = '';
  vals.forEach((v, i) => { const bh = (ch - 14 * u) * (v / mx); bars += rr(M + 5 * u + i * bw + bw * 0.18, cy + ch - 4 * u - bh, bw * 0.64, bh, 0.8 * u); });
  c.path(0, 0, W, H, bars, hot, 'Bars');
  const ax = M * 2 + cw, aw = W - ax - M;
  card(c, ax, cy, aw, ch, withAlpha('#ffffff', 0.06), 'News card', { radius: 1.6 * u });
  line1(c, k.labels?.news ?? 'Team news', ax + 3 * u, cy + 2.5 * u, aw - 6 * u, 2.6, mu, 'News title', { face: lab(c) });
  let y = cy + 8 * u;
  for (const it of (k.items ?? []).slice(0, 4)) {
    c.circle(ax + 4 * u, y + 1.6 * u, 0.8 * u, hot, 'News dot');
    const t = T(c, it, { x: ax + 6.5 * u, y, w: aw - 9.5 * u, size: 3 * u, name: 'News item', color: fg, maxLines: 2 });
    y = t.y + t.h + 2.2 * u;
  }
  c.rect(0, H - 9 * u, W, 9 * u, hot, 'Ticker band');
  line1(c, k.note, M, H - 6.6 * u, W - 2 * M, 3, pick(hot, ['#0f1722', '#ffffff']), 'Ticker', { face: c.fp.head });
  anim(c, k, { pulse: /Metric 1 value/, still: /Ticker band/ });
}

/* 9. Notice / rules screen — icon cards in a grid (portrait or landscape) */
export function d5Notice(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.bg2;
  c.bg(bg);
  const fg = ink(c, bg);
  const M = 6 * u, tall = portrait(c);
  const hs = stack(c, M, W - 2 * M, M, tall ? H * 0.22 : H * 0.26, [
    { s: k.kicker, size: 3, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 1.6 },
    { s: k.head, size: 8, face: hf(c, k.labels?.hf), color: fg, lines: 2, name: 'Title', gap: 1.6 },
    { s: k.sub, size: 3, color: pick(bg, [pal.muted, fg]), lines: 2, name: 'Subtitle' },
  ], { anchor: 'bottom' });
  const list = rows(k.items).slice(0, 6);
  const cols = tall ? 2 : 3, rws = Math.ceil(list.length / cols);
  const gw = (W - M * (cols + 1)) / cols, y0 = hs.bottom + 4 * u, gh = (H - y0 - 10 * u - (rws - 1) * M) / rws;
  list.forEach(([t, b], i) => {
    const x = M + (i % cols) * (gw + M), y = y0 + Math.floor(i / cols) * (gh + M);
    card(c, x, y, gw, gh, pal.surface, `Card ${i + 1}`, { radius: 2 * u, shadow: 0.08 });
    const s = Math.min(gh * 0.3, 12 * u);
    tile(c, k.icons?.[i], x + 3 * u, y + 3 * u, s, pal.accent, pal.onAccent, `Rule ${i + 1} icon`);
    stack(c, x + 3 * u, gw - 6 * u, y + s + 5 * u, y + gh - 3 * u, [
      { s: t, size: 4.8, face: c.fp.head, color: ink(c, pal.surface), lines: 2, name: `Rule ${i + 1} title`, gap: 1.2 },
      { s: b, size: 3.3, color: pick(pal.surface, [pal.muted, pal.ink]), lines: 4, name: `Rule ${i + 1} text` },
    ]);
  });
  line1(c, k.note, M, H - 7 * u, W - 2 * M, 2.6, pick(bg, [pal.muted, fg]), 'Footer note', { align: 'center' });
  anim(c, k, { pulse: /Rule 1 icon/ });
}

/* 10. Queue board — "now serving" number, counter list, message strip */
export function d5Queue(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#111827';
  c.bg(bg);
  const fg = '#ffffff', mu = withAlpha('#ffffff', 0.78);
  const hot = pick(bg, [pal.accent, pal.accent2, '#fbbf24'], 4);
  const M = 5 * u, lw = W * 0.5;
  c.rect(0, 0, lw, H, mix(bg, hot, 0.12), 'Now panel');
  line1(c, k.brand, M, M, lw - 2 * M, 2.8, mu, 'Brand', { face: lab(c) });
  line1(c, k.kicker ?? 'Now serving', M, H * 0.2, lw - 2 * M, 4.4, fg, 'Now label', { face: lab(c), align: 'center' });
  const num = T(c, k.head ?? 'A 042', { x: M, y: 0, w: lw - 2 * M, size: 30 * u, name: 'Ticket number', color: hot, face: F('space-grotesk', 700, { lineH: 1 }), align: 'center', maxLines: 1 });
  num.y = Math.round(H * 0.5 - num.h / 2);
  line1(c, k.sub, M, num.y + num.h + 3 * u, lw - 2 * M, 4.4, fg, 'Counter call', { face: c.fp.head, align: 'center' });
  const list = rows(k.items).slice(0, 5);
  const rx = lw + M, rw = W - rx - M, rh = (H - 2 * M - 22 * u) / Math.max(1, list.length);
  line1(c, k.labels?.listTitle ?? 'Counter', rx, M, rw * 0.5, 2.6, mu, 'List head 1', { face: lab(c) });
  line1(c, k.labels?.listTitle2 ?? 'Ticket', rx + rw * 0.5, M, rw * 0.5, 2.6, mu, 'List head 2', { face: lab(c), align: 'right' });
  list.forEach(([a, b], i) => {
    const y = M + 6 * u + i * rh;
    c.rect(rx, y + rh - 0.6 * u, rw, 0.2 * u, withAlpha('#ffffff', 0.15), 'Divider');
    const sz = Math.min(6, (rh / u) * 0.45);
    T(c, a, { x: rx, y: y + rh / 2 - sz * u * 0.62, w: rw * 0.55, size: sz * u, name: 'Counter', color: fg, face: c.fp.head, maxLines: 1 });
    T(c, b, { x: rx + rw * 0.5, y: y + rh / 2 - sz * u * 0.62, w: rw * 0.5, size: sz * u, name: 'Ticket', color: i === 0 ? hot : fg, face: F('space-grotesk', 700, { lineH: 1.2 }), align: 'right', maxLines: 1 });
  });
  c.rect(lw, H - 14 * u, W - lw, 14 * u, withAlpha('#ffffff', 0.06), 'Message strip');
  c.icon('lucide:info', rx, H - 10.5 * u, 7 * u, hot, 'Info icon');
  line1(c, k.note, rx + 10 * u, H - 10 * u, rw - 10 * u, 2.8, mu, 'Message', { lines: 2 });
  anim(c, k, { pulse: /Ticket number/, still: /Now panel/ });
}

