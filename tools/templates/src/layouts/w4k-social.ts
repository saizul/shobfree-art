/** W4-K social posts & stories for local businesses (1:1, 4:5, 9:16). Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

/** Fitted brand + contact footer line. */
function foot(c: Ctx, k: Copy, y: number, color: string, iconColor: string) {
  const { W, u } = c;
  const f = K.fmt(c);
  K.details(c, k, { x0: 7 * u, x1: W - 7 * u, y, size: (f.tall ? 3 : 2.6) * u, color, iconColor, max: 2 });
}

/* 45. Daily special: weekday ribbon, plate photo with price sticker, dish name and description. */
export function k4PostSpecial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  c.bg(pal.bg);
  c.path(0, H * 0.5, W, H * 0.5, K.dotsD(W, H * 0.5, 5 * u, 0.5 * u), K.withAlpha(pal.accent, 0.12), 'Dots');
  const rb = K.lab(k, 'day', 'Today');
  const rw = W * 0.5, rh = (f.tall ? 9 : 8) * u, ry = (f.tall ? 12 : 6) * u;
  c.path(W / 2 - rw / 2 - 4 * u, ry + 1.6 * u, rw + 8 * u, rh, K.poly([[0, 0], [rw + 8 * u, 0], [rw + 5 * u, rh / 2], [rw + 8 * u, rh], [0, rh], [3 * u, rh / 2]]), K.dk(pal.accent, 0.25), 'Ribbon tails');
  c.rect(W / 2 - rw / 2, ry, rw, rh, pal.accent, 'Ribbon');
  K.vc(c.text(rb, { x: W / 2 - rw / 2, y: 0, w: rw, size: 3.6 * u, role: 'label', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1 }), ry + rh / 2);
  const R = W * (f.sq ? 0.26 : 0.32), cy = ry + rh + 6 * u + R;
  c.circle(W / 2, cy + 1.2 * u, R + 3.6 * u, K.withAlpha('#000000', 0.12), 'Plate shadow');
  c.circle(W / 2, cy, R + 3.6 * u, '#ffffff', 'Plate rim');
  K.slot(c, W / 2 - R, cy - R, 2 * R, 2 * R, 'circle', k);
  if (k.price) {
    const pr = (f.sq ? 10 : 12) * u;
    K.priceBadge(c, W / 2 + R * 0.8, cy - R * 0.62, pr, { price: k.price, ...(k.old ? { old: k.old } : {}), bg: pal.accent2, fg: K.ink(c, pal.accent2), seal: true, rot: 8 });
  }
  const y0 = cy + R + 6 * u;
  K.lines(c, 8 * u, W - 16 * u, y0, H - (f.tall ? 16 : 10) * u, [
    { s: k.head, size: (f.tall ? 9 : 7) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (f.tall ? 3.6 : 3) * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  foot(c, k, H - (f.tall ? 11 : 6.5) * u, pal.ink, pal.accent);
}

/* 46. Open appointment slots: date header, grid of time chips (taken ones struck through), CTA. items: "10:00" or "10:00|x" (taken) */
export function k4PostSlots(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  const M = 7 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  const hb = K.lines(c, M, W - 2 * M, f.tall ? 14 * u : M, f.tall ? H * 0.36 : H * 0.36, [
    { s: k.brand, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (f.tall ? 10 : 8.5) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.date, size: 3.6 * u, role: 'head', color: pal.accent, lines: 1, name: 'Date' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: f.tall ? 'top' : 'middle', gap: 1.2 * u });
  const rows = K.rowsOf(k);
  const cols = f.tall ? 2 : 3, gap = 2.4 * u, nR = Math.ceil(rows.length / cols);
  const ctaH = k.cta ? 14 * u : 0;
  const y0 = hb.bottom + 5 * u, y1 = H - M - ctaH - (f.tall ? 8 : 0) * u;
  const cw = (W - 2 * M - (cols - 1) * gap) / cols, ch = Math.min((y1 - y0 - (nR - 1) * gap) / nR, (f.tall ? 17 : 12) * u);
  const gy = y0 + (y1 - y0 - (nR * ch + (nR - 1) * gap)) / 2;
  rows.forEach(([t, taken], i) => {
    const x = M + (i % cols) * (cw + gap), y = gy + Math.floor(i / cols) * (ch + gap);
    const off = !!taken;
    c.rect(x, y, cw, ch, off ? K.withAlpha(pal.surface, 0.5) : pal.surface, 'Slot', { radius: 2 * u, stroke: { c: off ? pal.deco : pal.accent, w: 0.4 * u } });
    if (!off) c.icon('lucide:clock', x + 2 * u, y + ch / 2 - 1.6 * u, 3.2 * u, pal.accent, 'Slot icon');
    K.vc(c.text(off ? `${t} · ${K.lab(k, 'taken', 'booked')}` : t ?? '', { x: x + (off ? 1 : 5) * u, y: 0, w: cw - (off ? 2 : 6) * u, size: (off ? 2.6 : 3.6) * u * (f.tall ? 1.3 : 1), role: off ? 'body' : 'num', name: off ? 'Booked slot' : 'Open slot', color: off ? pal.muted : pal.ink, align: 'center', maxLines: 1 }), y + ch / 2);
  });
  if (k.cta) {
    const cy = H - M - ctaH - (f.tall ? 8 : 0) * u;
    c.rect(M, cy, W - 2 * M, ctaH, pal.accent, 'CTA bar', { radius: ctaH / 2 });
    K.vc(c.text(k.cta, { x: M + 4 * u, y: 0, w: W - 2 * M - 8 * u, size: 3.8 * u, role: 'head', name: 'Call to action', color: pal.onAccent, align: 'center', maxLines: 1 }), cy + ctaH / 2);
  }
}

/* 47. Meet the team: monogram discs (no faces) with names and roles. items: "Name|Role" */
export function k4PostTeam(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(-W * 0.2, -W * 0.2, W * 0.7, W * 0.7, K.circ(W * 0.35, W * 0.35, W * 0.35), pal.deco, 'Corner blob');
  const hb = K.lines(c, M, W - 2 * M, f.tall ? 12 * u : M, f.tall ? H * 0.3 : H * 0.3, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (f.tall ? 10 : 8.5) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.2 * u, align: 'center' });
  const rows = K.rowsOf(k);
  const cols = f.tall ? 2 : rows.length > 4 ? 3 : 2, nR = Math.ceil(rows.length / cols);
  const y0 = hb.bottom + 4 * u, y1 = H - M - (k.web || k.place ? 7 : 0) * u - (f.tall ? 6 : 0) * u;
  const cw = (W - 2 * M) / cols, ch = (y1 - y0) / nR;
  const tones = [pal.accent, pal.accent2, K.mix(pal.accent, pal.accent2, 0.5)];
  rows.forEach(([name, role], i) => {
    const cx = M + cw * (i % cols + 0.5), y = y0 + Math.floor(i / cols) * ch;
    const r = Math.min(cw * 0.26, ch * 0.26);
    const bg = tones[i % 3]!;
    K.monogram(c, name ?? '', cx, y + r + 1.4 * u, r, bg, K.ink(c, bg), K.withAlpha(bg, 0.5));
    K.lines(c, cx - cw / 2 + 1 * u, cw - 2 * u, y + 2 * r + 4 * u, y + ch - 1 * u, [
      { s: name, size: 3.4 * u, role: 'head', color: pal.ink, lines: 1, name: 'Name' },
      { s: role, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Role' },
    ], { align: 'center', anchor: 'top', gap: 0.4 * u });
  });
  foot(c, k, H - M - (f.tall ? 8 : 3) * u, pal.ink, pal.accent);
}

/* 48. Customer review: stacked offset cards, stars, big quote, initials and source line. quote, author, labels.source */
export function k4PostReview(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.dotsD(W, H, 6 * u, 0.6 * u), K.withAlpha(pal.onAccent, 0.12), 'Dots');
  const M = 9 * u;
  const cy0 = f.tall ? H * 0.2 : M + 8 * u, ch = f.tall ? H * 0.56 : H - cy0 - M - 6 * u;
  c.rect(M + 4 * u, cy0 - 4 * u, W - 2 * M - 8 * u, ch, K.withAlpha(pal.surface, 0.45), 'Back card', { radius: 3 * u, rot: -3 });
  c.rect(M, cy0, W - 2 * M, ch, pal.surface, 'Review card', { radius: 3 * u, shadow: K.soft(c, 0.2, 1, 3) });
  const qs = 14 * u;
  c.path(M + 5 * u, cy0 - qs * 0.45, qs, qs * 0.8, K.poly([[0, qs * 0.8], [qs * 0.18, 0], [qs * 0.42, 0], [qs * 0.3, qs * 0.8]]) + K.poly([[qs * 0.52, qs * 0.8], [qs * 0.7, 0], [qs * 0.94, 0], [qs * 0.82, qs * 0.8]]), pal.accent2, 'Quote mark');
  K.stars(c, W / 2, cy0 + 9 * u, 4.6 * u, pal.accent2 === '#e4e4e7' ? pal.accent : pal.accent2, 5, 'center');
  const b = K.lines(c, M + 6 * u, W - 2 * M - 12 * u, cy0 + 17 * u, cy0 + ch - 18 * u, [
    { s: k.quote, size: (f.tall ? 6 : 5.4) * u, role: 'head', color: pal.ink, lines: 6, name: 'Quote' },
  ], { align: 'center', anchor: 'middle' });
  void b;
  const my = cy0 + ch - 11 * u;
  const g = [...K.monogram(c, k.author ?? 'A B', 0, my, 4.4 * u, pal.accent, pal.onAccent)];
  const at = c.hug(c.text(k.author ?? '', { x: 0, y: 0, w: W * 0.5, size: 3.2 * u, role: 'head', name: 'Author', color: pal.ink, maxLines: 1 }));
  const st = c.hug(c.text(K.lab(k, 'source', 'Verified customer'), { x: 0, y: 0, w: W * 0.5, size: 2.5 * u, name: 'Source', color: pal.muted, maxLines: 1 }));
  const tw = Math.max(at.w, st.w), total = 8.8 * u + 2.4 * u + tw, x0 = W / 2 - total / 2;
  for (const o of g) o.x += x0 + 4.4 * u;
  at.x = x0 + 11.2 * u; at.y = my - at.h + 0.4 * u; st.x = at.x; st.y = my + 0.6 * u;
  K.lines(c, M, W - 2 * M, cy0 + ch + (f.tall ? 6 : 2) * u, H - (f.tall ? 8 : 2) * u, [
    { s: k.brand, size: (f.tall ? 3.4 : 2.6) * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: f.tall ? k.cta : undefined, size: 3.2 * u, color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { align: 'center', anchor: 'middle', gap: 1 * u });
}

/* 49. Room / space feature: photo, price-per-night tag, title, amenity icons row. items: "icon|label" */
export function k4PostRoom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  c.bg(pal.bg);
  const M = 6 * u;
  const ph = H * (f.tall ? 0.52 : f.sq ? 0.56 : 0.58);
  K.slot(c, M, M, W - 2 * M, ph - M, 'rounded', k);
  if (k.brand) K.chip(c, k.brand, M + 3 * u, M + 3 * u, 2.6 * u, pal.surface, pal.ink, 'left', 'Brand');
  if (k.price) {
    const tw = 26 * u, th = 13 * u, tx = W - M - tw - 3 * u, ty = ph - th / 2;
    c.rect(tx, ty, tw, th, pal.accent, 'Price tag', { radius: 2 * u, shadow: K.soft(c, 0.2, 0.6, 1.6) });
    K.lines(c, tx, tw, ty, ty + th, [
      { s: k.price, size: 5 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Price' },
      { s: K.lab(k, 'per', 'per night'), size: 2.2 * u, color: pal.onAccent, lines: 1, name: 'Price unit' },
    ], { align: 'center', anchor: 'middle', gap: 0 });
  }
  const rows = K.rowsOf(k);
  const iconH = rows.length ? 13 * u : 0;
  const hb = K.lines(c, M + 1 * u, W - 2 * M - 30 * u, ph + 4 * u, H - M - iconH - (f.tall ? 8 : 2) * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (f.tall ? 8.5 : 7) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.2 * u });
  void hb;
  const iy = H - M - iconH - (f.tall ? 6 : 0) * u, iw = (W - 2 * M) / Math.max(1, rows.length);
  c.rect(M, iy, W - 2 * M, iconH, pal.dark ? pal.surface : pal.bg2, 'Amenities bar', { radius: 2 * u });
  rows.forEach(([ic, l], i) => {
    const cx = M + iw * (i + 0.5);
    c.icon(ic ?? 'lucide:check', cx - 2.2 * u, iy + 2 * u, 4.4 * u, pal.accent, 'Amenity icon');
    c.text(l ?? '', { x: cx - iw / 2 + 0.5 * u, y: iy + 7.4 * u, w: iw - 1 * u, size: 2.3 * u, name: 'Amenity', color: pal.ink, align: 'center', maxLines: 1 });
  });
}

/* 50. Numbered tip: giant numeral, icon disc, tip title + body, brand footer. labels.n */
export function k4PostTip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  const M = 8 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W * 0.38, H, pal.accent, 'Side panel');
  const lab0 = K.tx(c, K.lab(k, 'tipLabel', 'Tip'), 2 * u, (f.tall ? 6 : 3) * u, W * 0.38 - 4 * u, 3 * u, pal.onAccent, { role: 'label', align: 'center', lines: 1, name: 'Tip label' })!;
  const num = c.text(K.lab(k, 'n', '01'), { x: 2 * u, y: lab0.y + lab0.h + 1.5 * u, w: W * 0.38 - 4 * u, size: (f.tall ? 34 : 30) * u, role: 'num', name: 'Tip number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.9 });
  void num;
  const ds = 16 * u;
  c.circle(W * 0.38, H * 0.62, ds / 2, pal.surface, 'Icon disc', { shadow: K.soft(c, 0.15, 0.5, 1.4) });
  c.icon(k.icon ?? 'lucide:lightbulb', W * 0.38 - ds * 0.28, H * 0.62 - ds * 0.28, ds * 0.56, pal.accent, 'Tip icon');
  const x0 = W * 0.38 + 12 * u;
  K.lines(c, x0, W - x0 - M + 2 * u, M, H - M - 8 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (f.tall ? 8 : 6.6) * u, role: 'head', color: pal.ink, lines: 4, name: 'Headline' },
    { s: k.body ?? k.sub, size: (f.tall ? 3.6 : 3) * u, color: pal.muted, lines: 8, name: 'Body' },
  ], { anchor: 'middle', gap: 1.6 * u });
  K.tx(c, [k.brand, k.handle].filter(Boolean).join('  ·  '), x0, H - M - 3 * u, W - x0 - M, 2.6 * u, pal.accent, { role: 'label', lines: 1, name: 'Brand' });
}

/* 51. We've moved / new location: street-map art with river, old and new pins, address card. labels.from (old address) */
export function k4PostMoved(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  const mapH = H * (f.tall ? 0.5 : 0.52);
  c.bg(pal.bg);
  c.rect(0, 0, W, mapH, pal.dark ? pal.bg2 : K.mix(pal.bg2, '#ffffff', 0.2), 'Map base');
  // blocks + streets
  const r = c.r;
  let d = '';
  const st = 2.6 * u;
  for (let x = -4 * u; x < W; x += 18 * u + r() * 8 * u) d += K.poly([[x, 0], [x + st, 0], [x + st + 6 * u, mapH], [x + 6 * u, mapH]]);
  for (let y = 8 * u; y < mapH; y += 15 * u + r() * 6 * u) d += K.poly([[0, y], [W, y - 4 * u], [W, y - 4 * u + st], [0, y + st]]);
  c.path(0, 0, W, mapH, d, pal.surface, 'Streets');
  c.path(0, mapH * 0.55, W, mapH * 0.2, K.routeD([[0, mapH * 0.1], [W * 0.3, mapH * 0.02], [W * 0.6, mapH * 0.16], [W, mapH * 0.06]], 4 * u), K.mix(pal.accent2, pal.bg, 0.3), 'River');
  const oldP: [number, number] = [W * 0.26, mapH * 0.34], newP: [number, number] = [W * 0.7, mapH * 0.62];
  c.path(0, 0, W, mapH, K.routeD([oldP, [W * 0.45, mapH * 0.3], [W * 0.55, mapH * 0.66], newP], 0.8 * u, 1.6 * u), pal.ink, 'Route');
  c.circle(oldP[0], oldP[1], 3 * u, pal.muted, 'Old pin');
  const pinS = 13 * u;
  c.circle(newP[0], newP[1] + 1 * u, 3 * u, K.withAlpha('#000000', 0.2), 'Pin shadow');
  c.icon('lucide:map-pin', newP[0] - pinS / 2, newP[1] - pinS, pinS, pal.accent, 'New pin');
  c.rect(0, mapH - 0.5 * u, W, 0.5 * u, pal.accent, 'Map edge');
  const M = 7 * u;
  const hb = K.lines(c, M, W - 2 * M, mapH + 4 * u, H - (f.tall ? 30 : 22) * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (f.tall ? 10 : 8) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.2 * u, align: 'center' });
  void hb;
  const ay = H - (f.tall ? 26 : 18) * u, ah = (f.tall ? 15 : 13) * u;
  c.rect(M, ay, W - 2 * M, ah, pal.surface, 'Address card', { radius: 2 * u, stroke: { c: pal.accent, w: 0.4 * u } });
  c.icon('lucide:map-pin', M + 3 * u, ay + ah / 2 - 2.6 * u, 5.2 * u, pal.accent, 'Address icon');
  K.lines(c, M + 11 * u, W - 2 * M - 14 * u, ay, ay + ah, [
    { s: k.place, size: 3.6 * u, role: 'head', color: pal.ink, lines: 1, name: 'New address' },
    { s: k.date ?? k.time, size: 2.6 * u, color: pal.muted, lines: 1, name: 'From date' },
  ], { anchor: 'middle', gap: 0.4 * u });
}

/* 52. Menu board story / post: dark board with framed list, small icon per item, tap-to-order footer. items: "icon|Name|price" */
export function k4PostBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = K.fmt(c);
  const bg = pal.dark ? pal.bg : K.dk(pal.ink, 0);
  c.bg(bg);
  const fg = K.ink(c, bg);
  const M = 6 * u;
  c.path(M, M + (f.tall ? 6 : 0) * u, W - 2 * M, H - 2 * M - (f.tall ? 12 : 0) * u, K.frameD(W - 2 * M, H - 2 * M - (f.tall ? 12 : 0) * u, 0.4 * u, 2 * u), K.withAlpha(fg, 0.5), 'Board frame');
  const top = M + (f.tall ? 6 : 0) * u, bot = H - M - (f.tall ? 6 : 0) * u;
  const hb = K.lines(c, M + 5 * u, W - 2 * M - 10 * u, top + 5 * u, top + (f.tall ? 34 : 26) * u, [
    { s: k.brand, size: 2.8 * u, role: 'label', color: K.contrast(pal.accent2, bg) >= 3.2 ? pal.accent2 : fg, lines: 1, name: 'Brand' },
    { s: k.head, size: (f.tall ? 11 : 8.5) * u, role: 'script', color: fg, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: fg, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center' });
  const rows = K.rowsOf(k);
  const ctaH = k.cta ? 11 * u : 0;
  const x0 = M + 6 * u, x1 = W - M - 6 * u;
  const pc = K.contrast(pal.accent2, bg) >= 3.2 ? pal.accent2 : fg;
  const tb = f.tall ? 1.35 : 1;
  c.fitStack((s) => rows.map(([ic, n, p]) => {
    const is = 5 * u * s * tb;
    const i = c.icon(ic ?? 'lucide:utensils', x0, 0, is, pc, 'Item icon');
    const pt = c.hug(c.text(p ?? '', { x: x1 - 20 * u, y: 0, w: 20 * u, size: 3.6 * u * s * tb, role: 'num', name: 'Price', color: pc, align: 'right', maxLines: 1 }));
    const nt = K.vc(c.text(n ?? '', { x: x0 + is + 2.4 * u, y: 0, w: pt.x - x0 - is - 4 * u, size: 3.6 * u * s * tb, role: 'head', name: 'Item', color: fg, maxLines: 1 }), is / 2);
    K.vc(pt, is / 2);
    const lw = pt.x - (nt.x + c.hug(nt).w) - 2 * u;
    const out: Obj[] = [i, pt, nt];
    if (lw > 2 * u) out.push(c.path(nt.x + nt.w + 1 * u, is / 2 + 1 * u, lw, 0.4 * u, K.dashLineD(lw, 0.4 * u, 0.8 * u, 0.8 * u), K.withAlpha(fg, 0.4), 'Leader'));
    return out;
  }), { y0: hb.bottom + 4 * u, y1: bot - ctaH - 5 * u, gap: (s) => 2.6 * u * s * tb, anchor: 'middle' });
  if (k.cta) pill(c, k.cta, { x: W / 2, y: bot - ctaH - 1 * u, size: 3 * u, bg: pal.accent2, color: K.ink(c, pal.accent2), anchor: 'center', name: 'Call to action' });
}
