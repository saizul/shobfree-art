/**
 * W5-B animated posts: sale + menu special (1:1 and 4:5). Every layout animates its top-level objects (staggered
 * headline -> art/photo -> details -> CTA) and calls done() which keeps the 50 % rule.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, X, LP, ONE, done, tall, box, lab, on, T, col, cta, foot, F, hface, mix, alpha, slashes, seal, ringD, dashRing, dots, bolt, sparkles,
  ticket, perfH, priceTag, plate, steam, sprig, waveTop, blob, frame, grad, radial, rrect, pp, isDark, parts, star, arrowR, onColor,
} from './w5b-kit.ts';

/* ============================== SALE ============================== */

/** Giant discount numeral, spinning seal, rotated "sale" tape band, headline + dates + CTA. */
export function b5SaleStamp(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.path(W * 0.45, 0, W * 0.55, H * 0.5, slashes(W * 0.55, H * 0.5, 22, 0.16), pal.deco, 'Stripes', { opacity: 0.9 }), E('fade', 0, 600));
  const D = (t ? 30 : 26) * u;
  an(c.path(W - D * 0.92, M * 0.45, D, D, seal(D, 24, 0.9), pal.accent2, 'Seal'), E('pop', 900), LP('spin', 14000));
  const sl = lab(k, 'seal', 'LIMITED');
  an(T(c, sl, W - D * 0.92 + D * 0.12, M * 0.45 + D / 2 - 2.2 * u, D * 0.76, 3 * u, on(pal.onAccent2 ?? pal.ink, pal.accent2), { name: 'Seal text', role: 'label', align: 'center', lines: 1 }), E('pop', 1050));
  const res = col(c, M, w * (t ? 1 : 0.95), M + D * 0.35, t ? H * 0.6 : H * 0.6, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.off, size: (t ? 40 : 34) * u, color: pal.ink, face: hface(c, k, F.black()), name: 'Discount', lines: 1, gap: 1 },
    { s: k.head, size: (t ? 7.4 : 6.6) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.5 },
  ], { anchor: 'bottom' });
  an(res.o.Kicker, E('fade', 100));
  an(res.o.Discount, E('stomp', 300, 600), ONE('pulse', 900));
  an(res.o.Headline, E('rise', 700));
  // tape band
  const by = res.bottom + (t ? 5 : 3.5) * u, bh = 8.5 * u;
  const band = c.rect(-W * 0.1, by, W * 1.2, bh, pal.accent, 'Tape band', { rot: -4 });
  const word = lab(k, 'band', 'SALE');
  const rep = Array.from({ length: 5 }, () => word).join('  •  ');
  const bt = T(c, rep, -W * 0.1, 0, W * 1.2, 3.6 * u, pal.onAccent, { name: 'Tape text', role: 'label', align: 'center', lines: 1, extra: { rot: -4 } });
  bt.y = by + (bh - bt.h) / 2;
  an([band, bt], E('pan', 1100, 700));
  const det = col(c, M, w, by + bh + 4 * u, H - M - 9 * u, [
    { s: k.sub, size: 3.6 * u, color: pal.muted, name: 'Subheading', lines: 2 },
    { s: k.date, size: 3.2 * u, color: pal.ink, role: 'label', name: 'Date', lines: 1, gap: 1.2 },
  ], { anchor: 'top' });
  an(det.o.Subheading, E('fade', 1500));
  an(det.o.Date, E('fade', 1650));
  const cb = cta(c, k.cta, M, H - M - 7 * u, 3.4 * u, pal.ink, pal.bg, 'left');
  an(cb, E('pop', 1900), LP('pulse', 1800));
  const bl = k.handle ?? k.brand;
  if (bl) an(T(c, bl, W * 0.42, H - M - 4.6 * u, W * 0.58 - M, 2.6 * u, pal.muted, { name: 'Brand', role: 'label', align: 'right', lines: 1 }), E('fade', 2000));
  done(c, 7000);
}

/** Diagonal split: photo top (fashion/shoes), accent panel below with old/new price and discount chip. */
export function b5SaleSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const ph = t ? H * 0.5 : H * 0.48;
  const mask = 'M0 0H1V0.86L0 1Z';
  const p = frame(c, 0, 0, W, ph, mask, lab(k, 'photo') || undefined, { name: 'Photo frame' });
  an(p, E('drop', 0, 900));
  const ink = pal.onAccent;
  const chipD = 22 * u;
  const chip = c.path(W - M - chipD, ph - chipD * 0.7, chipD, chipD, seal(chipD, 18, 0.86), pal.ink, 'Discount chip');
  const ct = T(c, k.off, W - M - chipD + chipD * 0.1, 0, chipD * 0.8, 7.5 * u, on(pal.bg, pal.ink), { name: 'Discount', face: F.black(), align: 'center', lines: 1, maxH: chipD * 0.42 });
  ct.y = ph - chipD * 0.7 + chipD / 2 - ct.h / 2;
  an([chip, ct], E('pop', 800), LP('wobble', 2600));
  const res = col(c, M, w * 0.78, ph + 4 * u, H - M - 10 * u, [
    { s: k.kicker, size: 3.3 * u, color: ink, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 9 : 8) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.2 },
    { s: k.sub, size: 3.4 * u, color: ink, name: 'Subheading', lines: 2, gap: 1.6 },
  ], { anchor: 'top' });
  an(res.o.Kicker, E('fade', 400));
  an(res.o.Headline, E('rise', 550));
  an(res.o.Subheading, E('fade', 900));
  // price row
  const py = H - M - 8 * u;
  const objs: Obj[] = [];
  let x = M;
  if (k.price) {
    const pr = T(c, k.price, x, py, w * 0.4, 7 * u, ink, { name: 'Price', face: hface(c, k, F.black()), lines: 1 });
    c.hug(pr); objs.push(pr); x += pr.w + 3 * u;
    an(pr, E('pop', 1200));
  }
  if (k.old) {
    const ol = T(c, k.old, x, py + 2 * u, w * 0.3, 3.8 * u, ink, { name: 'Old price', lines: 1 });
    c.hug(ol);
    ol.y = py + (objs[0] ? objs[0].h - ol.h - 0.8 * u : 0);
    const st = c.rect(ol.x - 0.3 * u, ol.y + ol.h * 0.52, ol.w + 0.6 * u, Math.max(2, 0.35 * u), ink, 'Strike line');
    an([ol, st], E('fade', 1350));
    x += ol.w + 3 * u;
  }
  const cb = cta(c, k.cta, W - M, py + 0.6 * u, 3 * u, ink, pal.accent, 'right');
  an(cb, E('pan-right', 1500));
  done(c, 7000);
}

/** Coupon ticket card: notched ticket with perforation, giant discount, code chip, terms. */
export function b5SaleTicket(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(grad(160, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, sparkles(W, H, r, 14, 1.6 * u, 3.6 * u), pal.accent2, 'Sparkles', { opacity: 0.8 }), E('fade', 900), LP('breathe', 3000));
  const tw = w, th = t ? H * 0.64 : H * 0.7, tx = M, ty = (H - th) / 2 + (t ? 2 : 3) * u;
  const card = c.path(tx, ty, tw, th, ticket(tw, th, 3 * u, 4.5 * u, 0.68), pal.surface, 'Ticket', { shadow: { c: alpha(pal.ink, 0.18), x: 0, y: 1.2 * u, blur: 4 * u } });
  an(card, E('rise', 0, 800));
  const perf = c.path(tx + 7 * u, ty + th * 0.68 - 0.5 * u, tw - 14 * u, 1 * u, perfH(tw - 14 * u, 0.5 * u, 26), pal.deco, 'Perforation');
  an(perf, E('wipe', 900));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2);
  const res = col(c, tx + 6 * u, tw - 12 * u, ty + 5 * u, ty + th * 0.68 - 3 * u, [
    { s: k.kicker, size: 3.2 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.off, size: 22 * u, color: ink, face: hface(c, k, F.black()), name: 'Discount', lines: 1, align: 'center', gap: 1 },
    { s: k.head, size: 5.2 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 300));
  an(res.o.Discount, E('pop', 450, 650));
  an(res.o.Headline, E('rise', 800));
  // code chip
  const code = lab(k, 'code', 'SAVE20');
  const cy = ty + th * 0.68 + 3.2 * u;
  const lt = T(c, lab(k, 'codeLabel', 'Use code'), tx + 6 * u, cy, tw * 0.4, 2.8 * u, on(pal.muted, pal.surface), { name: 'Code label', lines: 1 });
  const [cr, ctx] = cta(c, code, tx + 6 * u, cy + lt.h + 1 * u, 3.8 * u, pal.accent, pal.onAccent, 'left', { radius: 1 * u, name: 'Code' }) as [Obj, Obj];
  an([lt], E('fade', 1100));
  an([cr!, ctx!], E('stomp', 1250), LP('pulse', 2000));
  if (k.date) an(T(c, k.date, tx + tw * 0.5, cy + lt.h + 1.6 * u, tw * 0.5 - 6 * u, 2.8 * u, on(pal.muted, pal.surface), { name: 'Date', align: 'right', lines: 2 }), E('fade', 1400));
  const fb = foot(c, k, H - M * 0.6 - 2.6 * u, M, W - M, 2.6 * u, pal.muted, { center: true });
  an(fb, E('fade', 1600));
  if (k.note) an(T(c, k.note, M, M * 0.6, w, 2.6 * u, pal.muted, { name: 'Note', align: 'center', lines: 1 }), E('fade', 1700));
  done(c, 6500);
}

/** Repeating outlined word stack (one solid line), discount + CTA in a side panel. */
export function b5SaleStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 6);
  const t = tall(c);
  c.bg(pal.bg);
  const bgc = pal.bg;
  const word = lab(k, 'word', 'SALE');
  const n = t ? 6 : 5;
  const ink = on(pal.ink, bgc), acc = on(pal.accent, bgc, 3);
  const top = M * 0.6;
  const step = (H * (t ? 0.66 : 0.62) - top) / n;
  // size: one row per step, as wide as the page allows
  const probe = T(c, word, 0, 0, W * 3, 20 * u, ink, { name: 'Probe', face: F.anton(), lines: 1, upper: true });
  c.hug(probe);
  const fitW = (20 * u * w) / probe.w;
  c.drop(probe);
  const size = Math.min(fitW, step / 1.04);
  const mid = Math.floor(n / 2);
  for (let i = 0; i < n; i++) {
    const solid = i === mid;
    const o = T(c, word, M, top + i * step, w, size, solid ? acc : ink, { name: solid ? 'Headline word' : `Echo ${i + 1}`, face: F.anton(), align: 'center', lines: 1, upper: true, lineH: 1.0, extra: solid ? {} : { hollow: true, stroke: { c: ink, w: Math.max(2, 0.22 * u) } } });
    c.overlapOk.add(o.id);
    if (solid) an(o, E('pan', i * 120, 700), LP('pulse', 1600));
    else an(o, E(i % 2 ? 'pan-right' : 'pan', i * 120, 700));
  }
  const py = top + n * step + 2 * u;
  const pnl = c.rect(0, py, W, H - py, pal.accent, 'Panel');
  an(pnl, E('wipe', 700, 700));
  const oa = pal.onAccent;
  const half = w * 0.5;
  const left = col(c, M, half, py + 4 * u, H - M, [
    { s: k.kicker, size: 3 * u, color: oa, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.off, size: 13 * u, color: oa, face: F.black(), name: 'Discount', lines: 1, gap: 0.6 },
  ]);
  an(left.o.Kicker, E('fade', 1100));
  an(left.o.Discount, E('pop', 1200));
  const right = col(c, M + half + 2 * u, w - half - 2 * u, py + 4 * u, H - M, [
    { s: k.head, size: 4.4 * u, color: oa, face: hface(c, k), name: 'Headline', lines: 2 },
    { s: k.date, size: 2.8 * u, color: oa, name: 'Date', lines: 2, gap: 1 },
    (kk: number) => cta(c, k.cta, M + half + 2 * u, 0, 2.9 * u * Math.max(kk, 0.85), pal.dark ? pal.bg : pal.ink, pal.dark ? pal.ink : pal.bg, 'left'),
  ], { gap: 1.6 });
  an(right.o.Headline, E('rise', 1300));
  an(right.o.Date, E('fade', 1500));
  const cb = right.all.filter((o) => o.name?.startsWith('Call to action'));
  an(cb, E('pop', 1700));
  done(c, 6500);
}

/** Flash sale: lightning bolt, countdown tiles (hh : mm : ss), headline, CTA. */
export function b5SaleCountdown(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.35, 0.9));
  const B = (t ? 26 : 22) * u;
  an(c.path(W / 2 - B * 0.35, M * 0.9, B * 0.7, B, bolt(B * 0.7, B), pal.accent, 'Bolt'), E('stomp', 0, 500), LP('neon', 2600));
  an(c.path(W / 2 - B, M * 0.9 + B * 0.1, B * 2, B * 0.8, dots(B * 2, B * 0.8, 9, 4, 0.35 * u), pal.deco, 'Dots', { opacity: 0.9 }), E('fade', 200));
  c.front(c.objs.find((o) => o.name === 'Bolt')!);
  const res = col(c, M, w, M + B + 3 * u, t ? H * 0.58 : H * 0.56, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 11 : 9.5) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1.2 },
    { s: k.sub, size: 3.6 * u, color: pal.muted, name: 'Subheading', lines: 2, align: 'center', gap: 1.4 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 300));
  an(res.o.Headline, E('rise', 450));
  an(res.o.Subheading, E('fade', 750));
  const vals = parts(lab(k, 'clock', '05|42|19'));
  const names = parts(lab(k, 'units', 'Hours|Minutes|Seconds'));
  const tw = (t ? 19 : 17) * u, gap = 4 * u, total = vals.length * tw + (vals.length - 1) * gap;
  const ty = res.bottom + 5 * u;
  vals.forEach((v, i) => {
    const x = W / 2 - total / 2 + i * (tw + gap);
    const tile = c.rect(x, ty, tw, tw, pal.surface, `Tile ${i + 1}`, { radius: 2 * u, shadow: { c: alpha(pal.ink, 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
    const num = T(c, v, x, 0, tw, 10 * u, on(pal.ink, pal.surface), { name: `Count ${i + 1}`, face: F.jet(800), align: 'center', lines: 1, maxH: tw * 0.6 });
    num.y = ty + tw * 0.44 - num.h / 2;
    const nl = T(c, names[i] ?? '', x, ty + tw * 0.74, tw, 2.4 * u, on(pal.muted, pal.surface), { name: `Unit ${i + 1}`, role: 'label', align: 'center', lines: 1 });
    an([tile, num, nl], E('drop', 1000 + i * 160, 600));
    if (i === vals.length - 1) an(num, E('drop', 1000 + i * 160, 600), LP('pulse', 1000));
  });
  const cb = cta(c, k.cta, W / 2, ty + tw + 5 * u, 3.4 * u, pal.accent, pal.onAccent, 'center');
  an(cb, E('pop', 1700), LP('pulse', 1600));
  const fb = foot(c, k, H - M * 0.7 - 2.6 * u, M, W - M, 2.6 * u, pal.muted, { center: true });
  an(fb, E('fade', 1900));
  done(c, 7000);
}

/* ============================== MENU SPECIAL ============================== */

/** Round plate with food photo, spinning dashed ring, swinging price tag, dish name + note. */
export function b5MenuPlate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.rect(0, 0, W, t ? H * 0.46 : H * 0.42, pal.bg2, 'Top band'), E('wipe', 0, 700));
  const D = (t ? 62 : 52) * u, cx = W / 2, cy = (t ? H * 0.36 : H * 0.36);
  an(c.path(cx - D / 2 - 3 * u, cy - D / 2 - 3 * u, D + 6 * u, D + 6 * u, dashRing(D + 6 * u, 0.6 * u, 48, 0.5), pal.accent, 'Dashed ring'), E('fade', 300), LP('spin', 20000));
  an(c.path(cx - D / 2, cy - D / 2, D, D, plate(D), pal.surface, 'Plate', { shadow: { c: alpha(pal.ink, 0.2), x: 0, y: 1.5 * u, blur: 4 * u } }), E('pop', 100, 700));
  const p = frame(c, cx - D * 0.37, cy - D * 0.37, D * 0.74, D * 0.74, 'circle', lab(k, 'photo', 'food'), { name: 'Photo frame' });
  an(p, E('pop', 300, 700), LP('breathe', 5000));
  // price tag
  const tgW = 26 * u, tgH = 11 * u, tgx = cx + D * 0.22, tgy = cy - D / 2 - 1 * u;
  if (k.price) {
    const tag = c.path(tgx, tgy, tgW, tgH, priceTag(tgW, tgH), pal.accent, 'Price tag', { rot: 10 });
    const pt = T(c, k.price, tgx + tgH * 0.55, 0, tgW - tgH * 0.7, 6 * u, pal.onAccent, { name: 'Price', face: hface(c, k, F.black()), align: 'center', lines: 1, maxH: tgH * 0.7, extra: { rot: 10 } });
    pt.y = tgy + (tgH - pt.h) / 2;
    an([tag, pt], E('drop', 800), LP('wobble', 3000));
  }
  const res = col(c, M, w, cy + D / 2 + 4 * u, H - M - 5 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 8.6 : 7.4) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
    { s: k.sub, size: 3.3 * u, color: pal.muted, name: 'Subheading', lines: 2, align: 'center', gap: 1.2 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 1000));
  an(res.o.Headline, E('rise', 1150));
  an(res.o.Subheading, E('fade', 1400));
  const fb = foot(c, k, H - M * 0.7 - 2.6 * u, M, W - M, 2.6 * u, pal.muted, { center: true, right: [k.time, k.handle].filter(Boolean).join('  ·  ') || undefined });
  an(fb, E('fade', 1600));
  done(c, 7000);
}

/** Chalkboard: dark board, hand-lettered title, three dishes with dotted leaders and prices. */
export function b5MenuBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  const board = pal.dark ? pal.bg : '#22302b';
  c.bg(pal.dark ? pal.bg2 : pal.bg);
  const fr = 4 * u;
  an(c.rect(fr, fr, W - 2 * fr, H - 2 * fr, board, 'Board', { radius: 1.5 * u, stroke: { c: pal.dark ? pal.accent2 : mix(pal.accent, '#000000', 0.2), w: 1.6 * u } }), E('fade', 0, 600));
  const M = fr + 6 * u, w = W - 2 * M;
  const chalk = '#f4f1e8', acc = on(pal.dark ? pal.accent : '#f2c14e', board, 3.2);
  an(c.path(M, M, 14 * u, 22 * u, sprig(14 * u, 22 * u, 5), alpha(chalk, 0.5), 'Sprig left', { rot: -18 }), E('fade', 300));
  an(c.path(W - M - 14 * u, M, 14 * u, 22 * u, sprig(14 * u, 22 * u, 5), alpha(chalk, 0.5), 'Sprig right', { rot: 18 }), E('fade', 300));
  const head = col(c, M + 12 * u, w - 24 * u, M, M + (t ? 30 : 26) * u, [
    { s: k.kicker, size: 3.2 * u, color: acc, face: F.josefin(), name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 11 : 10) * u, color: chalk, face: F.hand(), name: 'Headline', lines: 2, align: 'center', gap: 0.6 },
  ], { align: 'center' });
  an(head.o.Kicker, E('fade', 200));
  an(head.o.Headline, E('wipe', 400, 900));
  const items = (k.items ?? []).slice(0, 4);
  const prices = parts(lab(k, 'prices'));
  const descs = parts(lab(k, 'descs'));
  const y0 = head.bottom + 5 * u, y1 = H - M - 9 * u;
  const rowH = (y1 - y0) / Math.max(1, items.length);
  items.forEach((it, i) => {
    const y = y0 + i * rowH;
    const pr = T(c, prices[i] ?? '', W - M - 18 * u, y, 18 * u, 5 * u, acc, { name: `Price ${i + 1}`, face: F.hand(), align: 'right', lines: 1 });
    const nm = T(c, it, M, y, w - 30 * u, 5 * u, chalk, { name: `Dish ${i + 1}`, face: F.hand(), lines: 1 });
    c.hug(nm);
    const dy = y + nm.h * 0.7;
    const lead = c.path(nm.x + nm.w + 1.5 * u, dy, Math.max(2 * u, W - M - 18 * u - (nm.x + nm.w + 3 * u)), 0.8 * u, dots(Math.max(2 * u, W - M - 18 * u - (nm.x + nm.w + 3 * u)), 0.8 * u, 18, 1, 0.3 * u), alpha(chalk, 0.6), `Leader ${i + 1}`);
    const ds = descs[i] ? T(c, descs[i], M, y + nm.h + 0.4 * u, w - 22 * u, 2.6 * u, alpha(chalk, 0.85), { name: `Description ${i + 1}`, lines: 1 }) : null;
    an([nm, lead, pr, ds], E('rise', 900 + i * 220, 600));
  });
  const fb = foot(c, k, H - M - 3 * u, M, W - M, 2.6 * u, alpha(chalk, 0.85), { center: true, right: [k.time, k.handle].filter(Boolean).join('  ·  ') || undefined });
  an(fb, E('fade', 1900));
  done(c, 7500);
}

/** Arch photo on the left, dish story + price on the right, botanical sprig, small CTA. */
export function b5MenuArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  const M = 7 * u;
  c.bg(pal.bg);
  const aw = W * (t ? 0.5 : 0.44), ah = t ? H * 0.7 : H * 0.72, ax = M, ay = (H - ah) / 2 + (t ? 6 : 2) * u;
  an(c.rect(ax - 2.4 * u, ay + 2.4 * u, aw, ah, pal.accent2, 'Arch shadow', { mask: { frame: 'arch' }, opacity: 0.85 }), E('rise', 0, 800));
  const p = frame(c, ax, ay, aw, ah, 'arch', lab(k, 'photo', 'food'), { name: 'Photo frame' });
  an(p, E('rise', 150, 800));
  an(c.path(ax + aw - 8 * u, ay + ah - 18 * u, 16 * u, 26 * u, sprig(16 * u, 26 * u, 6), pal.accent, 'Sprig', { rot: 24 }), E('pop', 900), LP('wobble', 4000));
  const tx = ax + aw + 6 * u, tw = W - tx - M;
  const res = col(c, tx, tw, t ? H * 0.12 : M, H - M - 9 * u, [
    { s: k.kicker, size: 2.9 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 2 },
    { s: k.head, size: (t ? 8 : 7) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 4, gap: 1.2 },
    (kk: number) => [c.rect(tx, 0, 10 * u * kk, Math.max(2, 0.5 * u), pal.accent, 'Rule')],
    { s: k.sub, size: 3.1 * u, color: pal.muted, name: 'Subheading', lines: 6, gap: 2 },
    { s: k.price, size: 7 * u, color: pal.ink, face: hface(c, k, F.serif()), name: 'Price', lines: 1, gap: 2.4 },
  ], { anchor: 'middle', gap: 1.6 });
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Headline, E('rise', 650));
  an(res.o.Rule, E('wipe', 950));
  an(res.o.Subheading, E('fade', 1100));
  an(res.o.Price, E('pop', 1350));
  const cb = cta(c, k.cta, tx, H - M - 6.5 * u, 2.8 * u, pal.ink, pal.bg, 'left');
  an(cb, E('pop', 1600));
  if (k.handle || k.brand) an(T(c, k.brand ?? k.handle, M, M * 0.55, W * 0.5, 2.6 * u, pal.muted, { name: 'Brand', role: 'label', lines: 1 }), E('fade', 1700));
  done(c, 7000);
}

/** Combo equation: item + item = price, icons in circles, headline over it, colourful band. */
export function b5MenuCombo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.path(0, H * (t ? 0.52 : 0.5), W, H * 0.5, waveTop(W, H * 0.5, 2.4 * u, 2), pal.bg2, 'Wave'), E('rise', 0, 800));
  const res = col(c, M, w, M, t ? H * 0.36 : H * 0.36, [
    { s: k.kicker, size: 3.3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 10 : 9) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 100));
  an(res.o.Headline, E('rise', 250));
  const icons = (k.icons ?? ['lucide:sandwich', 'lucide:coffee']).slice(0, 3);
  const names = (k.items ?? []).slice(0, icons.length);
  const n = icons.length;
  const D = (n === 3 ? 15 : 23) * u, sym = (n === 3 ? 5 : 7) * u;
  const pd = (n === 3 ? 22 : 26) * u;
  const total = n * D + n * sym + pd;
  let x = W / 2 - total / 2;
  const cy = t ? H * 0.5 : H * 0.52;
  icons.forEach((ic, i) => {
    const ring = c.ellipse(x, cy - D / 2, D, D, pal.surface, `Item ${i + 1} circle`, { stroke: { c: pal.accent, w: 0.6 * u } });
    const ico = c.icon(ic, x + D * 0.25, cy - D * 0.25, D * 0.5, pal.accent, `Item ${i + 1} icon`);
    const nm = names[i] ? T(c, names[i], x - 3 * u, cy + D / 2 + 2 * u, D + 6 * u, 2.8 * u, on(pal.ink, pal.bg2), { name: `Item ${i + 1}`, role: 'label', align: 'center', lines: 2 }) : null;
    an([ring, ico, nm], E('pop', 600 + i * 300));
    if (i === 0) an(ico, E('pop', 600), LP('hop', 2400));
    x += D;
    const s = T(c, i < n - 1 ? '+' : '=', x, cy - 4.5 * u, sym, 7 * u, on(pal.ink, [pal.bg, pal.bg2]), { name: i < n - 1 ? `Plus ${i + 1}` : 'Equals', face: F.black(), align: 'center', lines: 1 });
    an(s, E('fade', 750 + i * 300));
    x += sym;
  });
  const badge = c.path(x, cy - pd / 2, pd, pd, seal(pd, 20, 0.88), pal.accent, 'Price badge');
  const pt = T(c, k.price, x + pd * 0.1, 0, pd * 0.8, 7.5 * u, pal.onAccent, { name: 'Price', face: F.black(), align: 'center', lines: 1, maxH: pd * 0.45 });
  pt.y = cy - pt.h / 2;
  an([badge, pt], E('stomp', 600 + n * 300, 500), LP('pulse', 1600));
  const low = col(c, M, w, cy + D / 2 + 10 * u, H - M - 3 * u, [
    { s: k.sub, size: 3.3 * u, color: on(pal.muted, pal.bg2), name: 'Subheading', lines: 2, align: 'center' },
    (kk: number) => cta(c, k.cta, W / 2, 0, 3.1 * u * Math.max(kk, 0.85), pal.ink, pal.bg, 'center'),
    { s: [k.brand, k.handle].filter(Boolean).join('  ·  '), size: 2.6 * u, color: on(pal.muted, pal.bg2), role: 'label', name: 'Brand', lines: 1, align: 'center', gap: 2.4 },
  ], { align: 'center', gap: 2.4 });
  an(low.o.Subheading, E('fade', 1800));
  an(low.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 2000));
  an(low.o.Brand, E('fade', 2100));
  done(c, 7500);
}

/** Drink special: full photo lower half, steam curls breathing above the cup line, bold label top. */
export function b5MenuSteam(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const py = t ? H * 0.44 : H * 0.46;
  const p = frame(c, 0, py, W, H - py, 'rect', lab(k, 'photo', 'coffee'), { name: 'Photo frame' });
  an(p, E('rise', 300, 900));
  an(c.rect(0, py, W, 3 * u, alpha('#000000', 0.12), 'Photo edge'), E('fade', 300));
  const oa = pal.onAccent;
  an(c.path(W - M - 20 * u, M * 0.8, 20 * u, 22 * u, steam(20 * u, 22 * u, 1.1 * u), alpha(oa, 0.55), 'Steam'), E('rise', 900), LP('breathe', 2600));
  const res = col(c, M, w * 0.68, M, py - 4 * u, [
    { s: k.kicker, size: 3.2 * u, color: oa, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 11 : 9.5) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: 3.3 * u, color: oa, name: 'Subheading', lines: 2, gap: 1.2 },
  ], { anchor: 'bottom' });
  an(res.o.Kicker, E('fade', 0));
  an(res.o.Headline, E('rise', 150));
  an(res.o.Subheading, E('fade', 500));
  // price disc on the photo seam
  const pd = 20 * u;
  if (k.price) {
    const disc = c.ellipse(W - M - pd, py - pd / 2, pd, pd, pal.surface, 'Price disc', { shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 3 * u } });
    const pt = T(c, k.price, W - M - pd + pd * 0.1, 0, pd * 0.8, 6 * u, on(pal.ink, pal.surface), { name: 'Price', face: hface(c, k, F.black()), align: 'center', lines: 1, maxH: pd * 0.45 });
    pt.y = py - pt.h / 2;
    an([disc, pt], E('pop', 1100), LP('hop', 2600));
  }
  // bottom label on a solid chip for legibility over the photo
  const lbl = [k.time, k.handle ?? k.brand].filter(Boolean).join('  ·  ');
  if (lbl) {
    const [r, tt] = cta(c, lbl, M, H - M - 6 * u, 2.7 * u, pal.surface, on(pal.ink, pal.surface), 'left', { radius: 1 * u, name: 'Info chip' }) as [Obj, Obj];
    an([r!, tt!], E('pan', 1400));
  }
  done(c, 7000);
}

void isDark; void onColor; void rrect; void pp; void star; void arrowR; void ringD; void blob; void X; void mix;
