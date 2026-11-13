/**
 * W6-I sale posts (fb-post 1:1, fb-portrait 4:5, story 9:16): hang tag, receipt, crossing ribbons, glass card, Swiss
 * grid, echo words, countdown, product trio, private-sale seal, bento, shop awning, price drop, chrome Y2K, editorial.
 * Original compositions; photos from the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, rr, circ, poly, NONE, archM, geo, by, sty6, inkOn, rd6, grad, grain, mesh, hair, vhair, spark, seal, tt, lockup, block, btn, end, pic, ak,
  contrast, tagD, receiptD, awningD, barcodeD, hdash, burst6, pairs, soft, n1, push,
} from './w6i-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const okT = <T extends { id: string } | null>(c: Ctx, o: T): T => { if (o) c.overlapOk.add(o.id); return o; };

/** Kraft hang tag on a string carrying the discount; copy beside (square/portrait) or below (story). */
export function i6SaleTag(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 165));
  grain(c, t.ink, 800, 0.05);
  const story = g.story;
  const tw = story ? W * 0.5 : W * by(g, 0.36, 0.4, 0.5), th = tw * 1.45;
  const tx = story ? (W - tw) / 2 : W - g.M - tw, ty = story ? g.top + 8 * u : by(g, 0.2, 0.18, 0.1) * H;
  const tagCol = t.accent2;
  // string from the top edge to the eyelet
  const ex = tx + tw / 2, ey = ty + tw * 0.28 * 0.9;
  an(c.path(ex - 0.3 * u, 0, 0.6 * u + tw * 0.25, ey, `M${n1(0.3 * u)} 0Q${n1(tw * 0.25)} ${n1(ey * 0.55)} ${n1(0.3 * u)} ${n1(ey)}`, NONE, 'Tag string', { stroke: { c: t.ink, w: Math.max(2, 0.25 * u), cap: 'round' } }), E('fade', 0, 600));
  const tag = c.path(tx, ty, tw, th, tagD(tw, th), tagCol, 'Hang tag', { shadow: soft(c, 0.2, 1.2, 3) });
  an(tag, E('drop-bounce', 100, 1100), loop('swing', 3200));
  const inner = c.path(tx + 1.6 * u, ty + 1.6 * u, tw - 3.2 * u, th - 3.2 * u, tagD(tw - 3.2 * u, th - 3.2 * u, 0), NONE, 'Tag stitch', { stroke: { c: withAlpha(t.ink, 0.35), w: Math.max(1.5, 0.14 * u), dash: [0.8 * u, 0.6 * u] } });
  an(inner, E('fade', 700, 500));
  const inkT = inkOn(tagCol, s, 4.5);
  const off = tt(c, k.off, { x: tx + 2 * u, y: ty + tw * 0.45, w: tw - 4 * u, size: tw / u * 0.42, face: s.y.h, color: inkT, name: 'Discount', align: 'center', lines: 1 });
  an(off, E('stomp', 900, 500));
  const offL = tt(c, k.labels?.offl ?? 'off', { x: tx + 2 * u, y: (off ? off.y + off.h : ty + tw) + 0.6 * u, w: tw - 4 * u, size: 3, face: s.y.l, color: inkT, name: 'Discount label', align: 'center', lines: 1 });
  an(offL, E('fade', 1100, 500));
  const code = tt(c, k.labels?.code, { x: tx + 3 * u, y: ty + th - 9 * u, w: tw - 6 * u, size: 2.4, face: s.y.l, color: inkT, name: 'Code', align: 'center', lines: 1 });
  an(code, E('fade', 1300, 500));
  an(lockup(c, k.brand, g.M, story ? g.top : g.M, t.ink, s, { size: 2.4 }), E('fade', 100, 500));
  const cx = g.M, cw = story ? g.w : tx - g.M - 5 * u;
  const y0 = story ? ty + th + 6 * u : g.M + 10 * u, y1 = story ? g.bot - 12 * u : H - g.M - 12 * u;
  const r = block(c, s, k, { x: cx, w: cw, y0, y1, hs: by(g, 8.6, 9.4, 9.6), ss: 3, lines: 4, anchor: story ? 'top' : 'middle', align: story ? 'center' : 'left' });
  const by0 = Math.min(r.bottom + 4 * u, y1 + 2 * u);
  btn(c, s, k.cta, story ? W / 2 : cx, by0, { anchor: story ? 'center' : 'left', delay: 1700 });
  an(tt(c, k.date, { x: g.M, y: (story ? g.bot : H - g.M) - 3 * u, w: g.w, size: 2.4, face: s.y.l, color: t.muted, name: 'Dates', align: story ? 'center' : 'left', lines: 1 }), E('fade', 1900, 500));
  end(c, k, 7500);
}

/** Torn receipt listing the markdowns, dashed rules, total savings, barcode. */
export function i6SaleReceipt(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.accent);
  const onA = inkOn(t.accent, s);
  an(c.path(0, 0, W, H, grainD(c), withAlpha(onA, 0.05), 'Grain texture'), E('fade', 0, 400));
  const hd = tt(c, k.head, { x: g.M, y: g.top, w: g.w, size: by(g, 8, 9, 10), face: s.y.h, color: onA, name: 'Headline', align: 'center', lines: 2 });
  an(hd, E('rise', 200, 700));
  const pw = by(g, 0.62, 0.7, 0.82) * W, px = (W - pw) / 2, py = (hd ? hd.y + hd.h : g.top) + by(g, 4, 5, 6) * u;
  const ph = (g.story ? g.bot - 12 * u : H - g.M - 10 * u) - py;
  const paper = '#fbfaf6', ink = '#1c1b18', mut = '#5a5750';
  const mark = c.objs.length;
  const ix = px + 5 * u, iw = pw - 10 * u;
  let y = py + 4 * u;
  const all: Obj[] = [];
  const brand = tt(c, k.brand, { x: ix, y, w: iw, size: by(g, 3.6, 3.8, 4), face: s.y.l, color: ink, name: 'Brand', align: 'center', lines: 1 });
  if (brand) { all.push(brand); y = brand.y + brand.h + 1 * u; }
  const meta = tt(c, k.date, { x: ix, y, w: iw, size: 2.3, face: s.y.b, color: mut, name: 'Receipt date', align: 'center', lines: 1 });
  if (meta) { all.push(meta); y = meta.y + meta.h + 2.4 * u; }
  const dash = () => { all.push(c.path(ix, y, iw, Math.max(2, 0.2 * u), hdash(iw, Math.max(2, 0.2 * u), 1 * u, 0.7 * u), mut, 'Dashed rule')); y += 2.6 * u; };
  dash();
  const rows = pairs(k.items).slice(0, by(g, 4, 5, 6));
  for (const [a, b] of rows) {
    const l = tt(c, a, { x: ix, y, w: iw * 0.68, size: 2.6, face: s.y.b, color: ink, name: 'Item', lines: 1 });
    const rt = tt(c, b, { x: ix + iw * 0.68, y, w: iw * 0.32, size: 2.6, face: s.y.l, color: ink, name: 'Item saving', align: 'right', lines: 1 });
    if (l) all.push(l); if (rt) all.push(rt);
    y += (l?.h ?? 3 * u) + 1.4 * u;
  }
  y += 1 * u; dash();
  const tl = tt(c, k.labels?.total ?? 'You save', { x: ix, y: y + 0.6 * u, w: iw * 0.5, size: 3, face: s.y.l, color: ink, name: 'Total label', lines: 1 });
  const tv = tt(c, k.off, { x: ix + iw * 0.4, y, w: iw * 0.6, size: by(g, 6.4, 7, 8), face: s.y.h, color: push(t.accent, paper, 4.5), name: 'Total saving', align: 'right', lines: 1 });
  if (tl) { all.push(tl); if (tv) tl.y = r2(tv.y + tv.h - tl.h - 0.6 * u); }
  if (tv) { y = tv.y + tv.h + 2.4 * u; an(tv, E('stomp', 1500, 500)); }
  const bh = Math.min(7 * u, py + ph - y - 6 * u);
  const hasBar = bh > 3 * u;
  if (hasBar) {
    all.push(c.path(ix + iw * 0.15, y, iw * 0.7, bh, barcodeD(iw * 0.7, bh, k.brand ?? 'SALE'), ink, 'Barcode'));
    const cd = tt(c, k.labels?.code, { x: ix, y: y + bh + 0.8 * u, w: iw, size: 2.3, face: s.y.l, color: ink, name: 'Code', align: 'center', lines: 1 });
    if (cd) all.push(cd);
  }
  const ph2 = Math.min(ph, y + (hasBar ? bh + 5 * u : 0) + 4 * u - py);
  const paperO = c.path(px, py, pw, ph2, receiptD(pw, ph2, 16, 0.03 * ph / ph2), paper, 'Receipt', { shadow: soft(c, 0.25, 1.4, 4) });
  c.drop(paperO); c.objs.splice(mark, 0, paperO);
  an(paperO, E('mask-down', 400, 900));
  // centre the receipt between the headline and the button
  const free = ph - ph2;
  if (free > 0) for (const o of [paperO, ...all, ...(tv ? [tv] : [])]) o.y = r2(o.y + free / 2);
  all.forEach((o, i) => an(o, E('fade', 900 + i * 60, 400)));
  btn(c, s, k.cta, W / 2, (g.story ? g.bot : H - g.M) - 6.5 * u, { anchor: 'center', bg: onA, color: t.accent, delay: 2100 });
  end(c, k, 8000);
}
function grainD(c: Ctx): string { let d = ''; for (let i = 0; i < 700; i++) d += circ(c.r() * c.W, c.r() * c.H, (0.05 + c.r() * 0.12) * c.u); return d; }

/** Photo with two crossing tilted ribbons of repeated words; copy on a solid panel. */
export function i6SaleRibbon(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const ph = H * by(g, 0.6, 0.6, 0.58);
  an(pic(c, k, 0, 0, 0, W, ph, { name: 'Photo' }), E('fade', 0, 900));
  const word = (k.labels?.ribbon ?? `${k.off ?? 'Sale'} · ${k.kicker ?? 'Sale'}`).toUpperCase();
  const rowText = Array.from({ length: 6 }, () => word).join('   ✦   ');
  const band = (yc: number, rot: number, bg: string, fg: string, nm: string, d: number) => {
    const bh = by(g, 7.6, 7.6, 7) * u, bw = W * 1.5;
    const b = c.rect(-W * 0.25, yc - bh / 2, bw, bh, bg, `${nm} band`, { rot });
    const tx = tt(c, rowText, { x: -W * 0.25, y: yc - bh / 2 + bh * 0.22, w: bw, size: bh / u * 0.48, face: s.y.l, color: fg, name: `${nm} words`, align: 'center', lines: 1, extra: { rot } });
    if (tx) { tx.y = r2(yc - tx.h / 2); c.overlapOk.add(tx.id); }
    an([b, tx].filter(Boolean) as Obj[], E('skid', d, 800));
  };
  band(ph * 0.62, -7, t.accent, inkOn(t.accent, s), 'First', 300);
  band(ph * 0.66, 6, t.ink, t.bg, 'Second', 600);
  const r = block(c, s, k, { x: g.M, w: g.w, y0: ph + 5 * u, y1: (g.story ? g.bot : H - g.M) - 9 * u, hs: by(g, 7.6, 8.4, 9.4), ss: 2.9, lines: 3, delay: 800, anchor: 'top', kColor: ak(s) });
  btn(c, s, k.cta, g.M, Math.min(r.bottom + 3.4 * u, (g.story ? g.bot : H - g.M) - 7 * u), { delay: 1800 });
  an(lockup(c, k.brand, W - g.M, (g.story ? g.bot : H - g.M) - 5 * u, t.ink, s, { size: 2.3, align: 'right' }), E('fade', 2000, 500));
  end(c, k, 7000);
}

/** Gradient mesh, frosted glass card with a giant gradient discount, sparkles. */
export function i6SaleGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, '#ffffff', 0.3), t.bg2]), E('fade', 0, 1200));
  const cw = g.w, chh = by(g, 0.74, 0.72, 0.62) * H, cx = g.M, cy = (H - chh) / 2;
  const card = c.rect(cx, cy, cw, chh, t.dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.68) : withAlpha('#ffffff', 0.42), 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.7), w: Math.max(2, 0.2 * u) }, shadow: soft(c, 0.16, 1.5, 6) });
  an(card, E('blur-in', 200, 900));
  const ink = t.dark ? '#ffffff' : t.ink;
  an(lockup(c, k.brand, cx + 5 * u, cy + 5 * u, ink, s, { size: 2.3 }), E('fade', 500, 500));
  const off = tt(c, k.off, { x: cx + 4 * u, y: cy + chh * 0.16, w: cw - 8 * u, size: by(g, 24, 26, 28), face: s.y.h, color: ink, name: 'Discount', align: 'center', lines: 1, extra: { fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: t.dark ? '#ffffff' : t.ink }, { o: 1, c: t.dark ? mix(t.accent, '#ffffff', 0.4) : push(t.accent, '#ffffff', 4.5) }] } } });
  an(off, E('zoom-out', 700, 700), loop('shimmer', 2600));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: cx + 6 * u, w: cw - 12 * u, y0: (off ? off.y + off.h : cy + chh * 0.4) + 2 * u, y1: cy + chh - 14 * u, hs: by(g, 6.4, 7, 7.4), ss: 2.8, align: 'center', anchor: 'top', hColor: ink, sColor: t.dark ? '#f1ecf8' : t.muted, kColor: t.dark ? '#ffffff' : ak(s, mix(t.bg, '#ffffff', 0.4)), delay: 1000, lines: 3 });
  btn(c, s, k.cta, W / 2, Math.min(r.bottom + 3.6 * u, cy + chh - 10 * u), { anchor: 'center', bg: ink, color: t.dark ? t.bg : '#ffffff', delay: 1900 });
  const sp = [[0.12, 0.12, 5], [0.86, 0.2, 3.4], [0.9, 0.84, 4.4], [0.1, 0.9, 2.8]] as const;
  sp.forEach(([x, y, sz], i) => an(c.path(x * W - sz * u / 2, y * H - sz * u / 2, sz * u, sz * u, spark(sz * u), t.dark ? '#ffffff' : t.ink, `Sparkle ${i + 1}`), E('pop', 1200 + i * 150, 500), loop('breathe', 2400)));
  an(tt(c, k.date, { x: g.M, y: Math.min(cy + chh + 2.4 * u, H - g.M - 3 * u), w: g.w, size: 2.4, face: s.y.l, color: t.dark ? '#ffffff' : t.ink, name: 'Dates', align: 'center', lines: 1, extra: { bgBox: { c: t.dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.85) : withAlpha('#ffffff', 0.8), pad: 0.8 * u, radius: 0.8 * u } } }), E('fade', 2100, 500));
  end(c, k, 7000);
}

/** Swiss grid: hairline columns, bleeding numeral, red square, small type in columns. */
export function i6SaleSwiss(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const cols = 6, cw = g.w / cols;
  for (let i = 0; i <= cols; i++) an(vhair(c, g.M + i * cw, 0, H, withAlpha(t.ink, 0.12), `Grid line ${i + 1}`), E('mask-down', i * 60, 700));
  const sq = cw * 2;
  an(c.rect(g.M + cw * 4, g.top, sq, sq, t.accent, 'Red square'), E('pop', 300, 600));
  const num = tt(c, k.off, g.tall ? { x: g.M - 1 * u, y: g.top + sq + by(g, 1, 3, 8) * u, w: g.w + 1 * u, size: by(g, 30, 34, 38), face: s.y.h, color: t.ink, name: 'Numeral', lines: 1, ls: -0.04 } : { x: g.M - 1 * u, y: g.top, w: cw * 4 - 1 * u, size: 22, face: s.y.h, color: t.ink, name: 'Numeral', lines: 1, ls: -0.04 });
  an(num, E('mask-up', 500, 800));
  const ny = Math.max(num ? num.y + num.h : H * 0.55, g.tall ? 0 : g.top + sq);
  const kk = tt(c, k.kicker, { x: g.M + cw * 4 + 1.6 * u, y: g.top + sq - 6 * u, w: sq - 3.2 * u, size: 2.3, face: s.y.l, color: inkOn(t.accent, s), name: 'Kicker', lines: 2 });
  an(kk, E('fade', 900, 400));
  const hd = tt(c, k.head, { x: g.M, y: ny + 2 * u, w: cw * 5, size: by(g, 6.6, 7.4, 8), face: s.y.h, color: t.ink, name: 'Headline', lines: 3 });
  an(hd, E('rise', 1000, 600));
  const y2 = (hd ? hd.y + hd.h : ny) + 4 * u;
  const bot = g.story ? g.bot : H - g.M;
  const cells: [string | undefined, string][] = [[k.date, 'Dates'], [k.place, 'Where'], [k.sub, 'Details']];
  cells.forEach(([v, nm], i) => {
    if (!v) return;
    an(hair(c, g.M + i * cw * 2, y2, cw * 2 - 2 * u, t.ink, `${nm} rule`), E('wipe', 1300 + i * 120, 500));
    an(tt(c, v, { x: g.M + i * cw * 2, y: y2 + 1.4 * u, w: cw * 2 - 2.4 * u, size: 2.3, face: s.y.b, color: t.ink, name: nm, lines: 5, maxH: bot - y2 - 12 * u }), E('fade', 1400 + i * 120, 500));
  });
  btn(c, s, k.cta, g.M, bot - 6.6 * u, { bg: t.ink, color: t.bg, radius: 0, delay: 1900 });
  an(tt(c, k.brand, { x: g.M + cw * 3, y: bot - 4.4 * u, w: cw * 3, size: 2.4, face: s.y.l, color: t.ink, name: 'Brand', align: 'right', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 7000);
}

/** Stacked echo words (outline repeats + one filled) with a round photo cut into the stack. */
export function i6SaleEcho(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const word = (k.labels?.echo ?? 'Sale').toUpperCase();
  const n = by(g, 5, 6, 7), top = g.top + 8 * u, bot = H * by(g, 0.66, 0.66, 0.6);
  const lh = (bot - top) / n;
  for (let i = 0; i < n; i++) {
    const filled = i === 0;
    const o = tt(c, word, { x: 0, y: top + i * lh, w: W, size: lh / u * 1.02, face: s.y.h, color: filled ? (contrast(t.accent, t.bg) >= 4.5 ? t.accent : t.ink) : t.ink, name: filled ? 'Echo word' : `Echo outline ${i + 1}`, align: 'center', lines: 1, extra: filled ? {} : { hollow: true, stroke: { c: withAlpha(t.ink, 0.55), w: Math.max(2, 0.18 * u) } } });
    if (o) { o.y = r2(top + i * lh + (lh - o.h) / 2); c.overlapOk.add(o.id); an(o, E(filled ? 'stomp' : 'fade', 100 + i * 90, filled ? 500 : 400)); }
  }
  const D = by(g, 30, 34, 44) * u;
  const pc = pic(c, k, 0, W - g.M - D, top + (bot - top) * 0.72 - D / 2, D, D, { frame: 'circle', name: 'Round photo' });
  an(pc, E('spin-in', 900, 900));
  const sd = by(g, 15, 16, 18) * u;
  an([c.path(W - g.M - D - sd * 0.3, top + (bot - top) * 0.72 - D / 2 - sd * 0.2, sd, sd, burst6(sd, 18), t.ink, 'Badge'),
    okT(c, tt(c, k.off, { x: W - g.M - D - sd * 0.3 + sd * 0.12, y: top + (bot - top) * 0.72 - D / 2 - sd * 0.2 + sd * 0.32, w: sd * 0.76, size: sd / u * 0.24, face: s.y.h, color: t.bg, name: 'Badge text', align: 'center', lines: 1 }))!].filter(Boolean), E('pop', 1300, 500), loop('spin', 9000));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: bot + 4 * u, y1: (g.story ? g.bot : H - g.M) - 9 * u, hs: by(g, 6.2, 7, 8), ss: 2.8, lines: 2, delay: 1100 });
  btn(c, s, k.cta, g.M, Math.min(r.bottom + 3 * u, (g.story ? g.bot : H - g.M) - 6.6 * u), { delay: 1900 });
  an(tt(c, k.date, { x: W / 2, y: (g.story ? g.bot : H - g.M) - 4.6 * u, w: g.w / 2, size: 2.3, face: s.y.l, color: t.muted, name: 'Dates', align: 'right', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 7000);
}

/** Countdown: photo band, four time tiles, deadline, headline + CTA. */
export function i6SaleCountdown(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const pb = H * by(g, 0.34, 0.36, 0.34);
  an(pic(c, k, 0, 0, 0, W, pb, { name: 'Photo band' }), E('fade', 0, 800));
  an(c.rect(0, pb - 0.6 * u, W, 1.2 * u, t.accent, 'Accent line'), E('wipe', 300, 700));
  an(lockup(c, k.brand, g.M, pb + 4 * u, t.ink, s, { size: 2.3 }), E('fade', 400, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: pb + 11 * u, y1: pb + by(g, 30, 36, 44) * u, hs: by(g, 7.2, 8, 9), lines: 2, delay: 500 });
  const units = (k.items ?? ['02|days', '14|hours', '36|mins', '20|secs']).slice(0, 4);
  const gap = 2 * u, tw = (g.w - gap * 3) / 4, thh = tw * 1.1, ty = r.bottom + by(g, 4, 5, 7) * u;
  units.forEach((x, i) => {
    const [v, l] = x.split('|');
    const tx = g.M + i * (tw + gap);
    const tile = c.rect(tx, ty, tw, thh, t.surface, `Tile ${i + 1}`, { radius: 1.6 * u, stroke: { c: t.line, w: Math.max(1.5, 0.12 * u) } });
    const hinge = c.rect(tx, ty + thh / 2 - 0.15 * u, tw, 0.3 * u, withAlpha(t.ink, 0.15), `Tile hinge ${i + 1}`);
    const vv = tt(c, v, { x: tx, y: ty + thh * 0.16, w: tw, size: tw / u * 0.42, face: s.y.h, color: t.ink, name: `Time ${i + 1}`, align: 'center', lines: 1 });
    const ll = tt(c, l, { x: tx, y: ty + thh - 4.6 * u, w: tw, size: 2.3, face: s.y.l, color: t.muted, name: `Unit ${i + 1}`, align: 'center', lines: 1 });
    an([tile, hinge, vv, ll].filter(Boolean) as Obj[], E('flip-up', 900 + i * 140, 700));
  });
  const bot = g.story ? g.bot : H - g.M;
  const room = bot - (ty + thh + 3.4 * u) - 9.5 * u;
  const sub = room > 4 * u ? tt(c, k.sub, { x: g.M, y: ty + thh + 3.4 * u, w: g.w, size: 2.8, face: s.y.b, color: t.muted, name: 'Subheading', lines: 3, maxH: room }) : null;
  an(sub, E('fade', 1600, 500));
  btn(c, s, k.cta, g.M, bot - 6.6 * u, { delay: 1900 });
  an(tt(c, k.date, { x: W / 2, y: bot - 4.8 * u, w: g.w / 2, size: 2.4, face: s.y.l, color: ak(s), name: 'Deadline', align: 'right', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 7000);
}

/** Product trio: three cards with photo, name and price chip; header with discount pill. */
export function i6SaleTrio(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg2);
  an(lockup(c, k.brand, g.M, g.top, t.ink, s, { size: 2.3 }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.7, y0: g.top + 8 * u, y1: g.top + by(g, 28, 30, 32) * u, hs: by(g, 6.8, 7.4, 8.4), lines: 2, delay: 300, bg: t.bg2 });
  if (k.off) {
    const D = 17 * u;
    an([c.ellipse(W - g.M - D, g.top + 4 * u, D, D, t.accent, 'Discount disc'), tt(c, k.off, { x: W - g.M - D, y: g.top + 4 * u + D * 0.3, w: D, size: 4.4, face: s.y.h, color: inkOn(t.accent, s), name: 'Discount', align: 'center', lines: 1 })!].filter(Boolean), E('pop', 900, 500), loop('heartbeat', 2600));
  }
  const prods = pairs(k.items).slice(0, 3);
  const story = g.story;
  const y0 = r.bottom + 5 * u, y1 = (story ? g.bot : H - g.M) - 10 * u;
  const n = prods.length || 3, gap = 2.4 * u;
  prods.forEach(([name, price, was], i) => {
    let x: number, y: number, w: number, h: number;
    if (story) { h = (y1 - y0 - gap * (n - 1)) / n; w = g.w; x = g.M; y = y0 + i * (h + gap); }
    else { w = (g.w - gap * (n - 1)) / n; h = y1 - y0; x = g.M + i * (w + gap); y = y0; }
    const card = c.rect(x, y, w, h, t.surface, `Card ${i + 1}`, { radius: 2.4 * u, shadow: soft(c, 0.08, 0.6, 2.4) });
    const objs: Obj[] = [card];
    if (story) {
      const pw = h - 3 * u;
      objs.push(pic(c, k, i, x + 1.5 * u, y + 1.5 * u, pw, pw, { radius: 1.6 * u, name: `Product ${i + 1}` }));
      const nm = tt(c, name, { x: x + pw + 5 * u, y: y + h * 0.24, w: w - pw - 8 * u, size: 3.4, face: s.y.h, color: t.ink, name: `Name ${i + 1}`, lines: 2 });
      if (nm) objs.push(nm);
      const pr = tt(c, price, { x: x + pw + 5 * u, y: (nm ? nm.y + nm.h : y + h / 2) + 1.4 * u, w: (w - pw - 8 * u) / 2, size: 4.2, face: s.y.h, color: ak(s, t.surface), name: `Price ${i + 1}`, lines: 1 });
      if (pr) { c.hug(pr); objs.push(pr); const ol = tt(c, was, { x: pr.x + pr.w + 2 * u, y: pr.y + pr.h * 0.3, w: 18 * u, size: 2.6, face: s.y.b, color: t.muted, name: `Was ${i + 1}`, lines: 1, extra: { strike: true } }); if (ol) objs.push(ol); }
    } else {
      const pw = w - 3 * u;
      const phh = Math.min(pw * 1.15, h - 18 * u);
      objs.push(pic(c, k, i, x + 1.5 * u, y + 1.5 * u, pw, phh, { radius: 1.6 * u, name: `Product ${i + 1}` }));
      const nm = tt(c, name, { x: x + 2.4 * u, y: y + phh + 3.4 * u, w: w - 4.8 * u, size: by(g, 2.8, 3, 3), face: s.y.h, color: t.ink, name: `Name ${i + 1}`, lines: 2 });
      if (nm) objs.push(nm);
      const pr = tt(c, price, { x: x + 2.4 * u, y: (nm ? nm.y + nm.h : y + phh + 6 * u) + 1 * u, w: (w - 4.8 * u) * 0.55, size: 3.4, face: s.y.l, color: ak(s, t.surface), name: `Price ${i + 1}`, lines: 1 });
      if (pr) { c.hug(pr); objs.push(pr); const ol = tt(c, was, { x: pr.x + pr.w + 1.2 * u, y: pr.y + 0.4 * u, w: Math.max(6 * u, x + w - 2 * u - (pr.x + pr.w + 1.2 * u)), size: 2.3, face: s.y.b, color: t.muted, name: `Was ${i + 1}`, lines: 1, extra: { strike: true } }); if (ol) objs.push(ol); }
    }
    an(objs, E('rise', 800 + i * 180, 700));
  });
  btn(c, s, k.cta, g.M, (story ? g.bot : H - g.M) - 6.6 * u, { delay: 1900 });
  an(tt(c, k.date, { x: W / 2, y: (story ? g.bot : H - g.M) - 4.6 * u, w: g.w / 2, size: 2.3, face: s.y.l, color: t.muted, name: 'Dates', align: 'right', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 7500);
}

/** Private sale: double gold frame, scalloped seal with the discount, centred serif copy, script line. */
export function i6SaleSeal(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 10);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.4, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an([c.rect(3.4 * u, 3.4 * u, W - 6.8 * u, H - 6.8 * u, NONE, 'Outer frame', { stroke: { c: t.accent, w: Math.max(2, 0.3 * u) } }),
    c.rect(4.8 * u, 4.8 * u, W - 9.6 * u, H - 9.6 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.55), w: Math.max(1.5, 0.12 * u) } })], E('fade', 0, 800));
  const D = by(g, 30, 34, 42) * u, sx = (W - D) / 2, sy = g.top + by(g, 4, 6, 10) * u;
  an(c.path(sx, sy, D, D, seal(D, 30, 0.93), t.accent, 'Seal'), E('spin-in', 200, 900), loop('spin', 24000));
  an(c.ellipse(sx + D * 0.09, sy + D * 0.09, D * 0.82, D * 0.82, NONE, 'Seal ring', { stroke: { c: inkOn(t.accent, s), w: Math.max(1.5, 0.14 * u) } }), E('fade', 700, 500));
  const so = tt(c, k.off, { x: sx + D * 0.12, y: sy + D * 0.3, w: D * 0.76, size: D / u * 0.24, face: s.y.h, color: inkOn(t.accent, s), name: 'Seal value', align: 'center', lines: 1 });
  if (so) { so.y = r2(sy + D * 0.46 - so.h / 2); an(so, E('fade', 900, 500)); }
  const sl = tt(c, k.labels?.offl ?? 'off', { x: sx, y: (so ? so.y + so.h : sy + D * 0.6), w: D, size: 2.3, face: s.y.l, color: inkOn(t.accent, s), name: 'Seal label', align: 'center', lines: 1 });
  an(sl, E('fade', 1000, 500));
  const scr = tt(c, k.head2, { x: g.M, y: sy + D + 3 * u, w: g.w, size: by(g, 6, 6.6, 7), face: s.y.s, color: t.accent, name: 'Script line', align: 'center', lines: 1 });
  an(scr, E('fade', 1100, 700));
  const bot = g.story ? g.bot : H - g.M;
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (scr ? scr.y + scr.h : sy + D + 4 * u) + 1.4 * u, y1: bot - 14 * u, hs: by(g, 6.6, 7.4, 8.4), ss: 2.8, align: 'center', lines: 3, delay: 1200 });
  const dl = [k.date, k.place].filter(Boolean).join('   ·   ');
  an(tt(c, dl, { x: g.M, y: r.bottom + 2.6 * u, w: g.w, size: 2.4, face: s.y.l, color: t.ink, name: 'Details', align: 'center', lines: 2 }), E('fade', 1600, 500));
  btn(c, s, k.cta, W / 2, bot - 7 * u, { anchor: 'center', outline: true, color: t.ink, bg: t.accent, delay: 1900 });
  end(c, k, 7500);
}

/** Bento: rounded tiles — discount, photo, code, dates, CTA. */
export function i6SaleBento(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 5);
  c.bg(t.bg);
  const gap = 2 * u, x0 = g.M, y0 = g.top, w = g.w, h = (g.story ? g.bot : H - g.M) - y0;
  const R = 3 * u;
  const tile = (x: number, y: number, tw: number, thh: number, fill: string, nm: string, d: number) => an(c.rect(x, y, tw, thh, fill, nm, { radius: R }), E('pop', d, 550));
  const story = g.story;
  // rows: [head tile full] [off | photo] [code | date] [cta full]
  const hH = h * (story ? 0.22 : 0.26), mH = h * (story ? 0.36 : 0.34), sH = h * (story ? 0.2 : 0.2), cH = h - hH - mH - sH - gap * 3;
  tile(x0, y0, w, hH, t.surface, 'Headline tile', 0);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: x0 + 4 * u, w: w - 8 * u, y0: y0 + 3 * u, y1: y0 + hH - 3 * u, hs: by(g, 6.4, 7, 7.6), anchor: 'middle', lines: 2, delay: 200, bg: t.surface });
  void r;
  const ly = y0 + hH + gap, lw = (w - gap) * 0.45;
  tile(x0, ly, lw, mH, t.accent, 'Discount tile', 300);
  const onA = inkOn(t.accent, s);
  const off = tt(c, k.off, { x: x0 + 2 * u, y: ly + mH * 0.2, w: lw - 4 * u, size: lw / u * 0.34, face: s.y.h, color: onA, name: 'Discount', align: 'center', lines: 1 });
  if (off) { off.y = r2(ly + mH * 0.45 - off.h / 2); an(off, E('stomp', 800, 500)); }
  an(tt(c, k.labels?.offl ?? 'off everything', { x: x0 + 2 * u, y: (off ? off.y + off.h : ly + mH * 0.6) + 0.6 * u, w: lw - 4 * u, size: 2.4, face: s.y.l, color: onA, name: 'Discount label', align: 'center', lines: 2 }), E('fade', 1000, 400));
  an(pic(c, k, 0, x0 + lw + gap, ly, w - lw - gap, mH, { radius: R, name: 'Photo tile' }), E('fade', 400, 800));
  const sy = ly + mH + gap, sw = (w - gap) / 2;
  tile(x0, sy, sw, sH, t.ink, 'Code tile', 500);
  an(c.rect(x0 + 2.4 * u, sy + 2.4 * u, sw - 4.8 * u, sH - 4.8 * u, NONE, 'Code outline', { radius: 1.6 * u, stroke: { c: withAlpha(t.bg, 0.7), w: Math.max(1.5, 0.16 * u), dash: [1 * u, 0.7 * u] } }), E('fade', 900, 400));
  const cl = tt(c, k.labels?.codel ?? 'Use code', { x: x0 + 4 * u, y: sy + sH * 0.24, w: sw - 8 * u, size: 2.3, face: s.y.l, color: t.bg, name: 'Code label', align: 'center', lines: 1 });
  const cv = tt(c, k.labels?.code, { x: x0 + 4 * u, y: (cl ? cl.y + cl.h : sy + sH * 0.4) + 0.6 * u, w: sw - 8 * u, size: by(g, 4.4, 4.6, 5), face: s.y.h, color: t.bg, name: 'Code', align: 'center', lines: 1 });
  an([cl, cv].filter(Boolean) as Obj[], E('fade', 1100, 400));
  tile(x0 + sw + gap, sy, sw, sH, t.bg2, 'Date tile', 600);
  an(c.icon('lucide:calendar', x0 + sw + gap + 3 * u, sy + 3 * u, 4.4 * u, ak(s, t.bg2), 'Calendar icon'), E('pop', 1200, 400));
  an(tt(c, k.date, { x: x0 + sw + gap + 3 * u, y: sy + 9 * u, w: sw - 6 * u, size: by(g, 3, 3.2, 3.6), face: s.y.h, color: t.ink, name: 'Dates', lines: 2, maxH: sH - 11 * u }), E('fade', 1300, 400));
  const cy = sy + sH + gap;
  tile(x0, cy, w, cH, t.surface, 'Action tile', 700);
  an(tt(c, k.sub, { x: x0 + 4 * u, y: cy + (cH - 6 * u) / 2, w: w * 0.5, size: 2.4, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2, maxH: cH - 2 * u }), E('fade', 1500, 400));
  btn(c, s, k.cta, x0 + w - 4 * u, cy + cH / 2 - 3.2 * u, { anchor: 'right', delay: 1800 });
  end(c, k, 7000);
}

/** Shopfront: striped scalloped awning, arched window with a photo, hanging sign, copy below. */
export function i6SaleAwning(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  grain(c, t.ink, 600, 0.05);
  const ah = by(g, 14, 14, 13) * u, ay = g.story ? g.top - 2 * u : 0;
  const [st, ed] = awningD(W, ah, by(g, 9, 9, 7));
  an(c.rect(0, ay, W, ah * 0.72, t.surface, 'Awning base'), E('drop', 0, 700));
  an(c.path(0, ay, W, ah, st, t.accent, 'Awning stripes'), E('drop', 0, 700));
  an(c.path(0, ay, W, ah, ed, t.accent, 'Awning scallops'), E('drop', 100, 700));
  const bot = g.story ? g.bot : H - g.M;
  const ww = g.w * by(g, 0.46, 0.52, 0.7), wh = (bot - ay - ah) * by(g, 0.6, 0.56, 0.52), wx = by(g, 1, 1, 0) ? W - g.M - ww : g.M, wy = ay + ah + 4 * u;
  const wxx = g.story ? (W - ww) / 2 : wx;
  an(c.path(wxx - 1.4 * u, wy - 1.4 * u, ww + 2.8 * u, wh + 2.8 * u, `M0 ${n1(wh + 2.8 * u)}V${n1((ww + 2.8 * u) / 2)}A${n1((ww + 2.8 * u) / 2)} ${n1((ww + 2.8 * u) / 2)} 0 0 1 ${n1(ww + 2.8 * u)} ${n1((ww + 2.8 * u) / 2)}V${n1(wh + 2.8 * u)}Z`, t.ink, 'Window frame'), E('fade', 300, 700));
  an(pic(c, k, 0, wxx, wy, ww, wh, { mask: archM(ww, wh), name: 'Window photo' }), E('mask-up', 400, 900));
  an(c.rect(wxx - 2.4 * u, wy + wh + 1.4 * u, ww + 4.8 * u, 1.4 * u, t.ink, 'Window sill'), E('fade', 500, 500));
  // hanging sign over the window
  const sw = ww * 0.62, shh = 9 * u, sx = wxx + (ww - sw) / 2, sy = wy + wh * 0.18;
  an([c.rect(sx + sw * 0.2, wy, 0.3 * u, sy - wy, t.ink, 'Sign cord left'), c.rect(sx + sw * 0.8, wy, 0.3 * u, sy - wy, t.ink, 'Sign cord right'),
    c.rect(sx, sy, sw, shh, t.accent, 'Sign', { radius: 1 * u, shadow: soft(c, 0.2, 0.6, 1.6) }),
    tt(c, k.labels?.sign ?? 'Sale', { x: sx, y: sy + 1.6 * u, w: sw, size: 4.6, face: s.y.h, color: inkOn(t.accent, s), name: 'Sign text', align: 'center', lines: 1 })!].filter(Boolean), E('swing-in', 900, 900), loop('swing', 3000));
  const cx = g.story ? g.M : g.M, cw = g.story ? g.w : wxx - g.M - 5 * u;
  const y0 = g.story ? wy + wh + 6 * u : wy, y1 = bot - 11 * u;
  const r = block(c, s, k, { x: cx, w: cw, y0, y1, hs: by(g, 7.6, 8.6, 9), ss: 2.8, lines: 4, align: g.story ? 'center' : 'left', anchor: g.story ? 'top' : 'middle', delay: 1000 });
  btn(c, s, k.cta, g.story ? W / 2 : cx, Math.min(r.bottom + 3.6 * u, bot - 7 * u), { anchor: g.story ? 'center' : 'left', delay: 1900 });
  an(lockup(c, k.brand, g.story ? W / 2 : cx, bot - 3.8 * u, t.ink, s, { size: 2.2, align: g.story ? 'center' : 'left' }), E('fade', 2000, 400));
  end(c, k, 7500);
}

/** Price drop: was-price struck, arrow, now-price huge, product photo in a rounded panel, product name. */
export function i6SalePriceDrop(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const story = g.story, bot = story ? g.bot : H - g.M;
  const pw = story ? g.w : g.w * 0.48, phh = story ? (bot - g.top) * 0.42 : bot - g.top;
  const px = story ? g.M : W - g.M - pw, py = g.top;
  an(c.rect(px + 2 * u, py + 2 * u, pw, phh, t.accent2, 'Offset panel', { radius: 3 * u }), E('fade', 200, 700));
  an(pic(c, k, 0, px, py, pw, phh, { radius: 3 * u, name: 'Product photo' }), E('rise', 0, 900));
  const cx = g.M, cw = story ? g.w : px - g.M - 5 * u;
  const y0 = story ? py + phh + 6 * u : g.top;
  an(lockup(c, k.brand, cx, y0, t.ink, s, { size: 2.3 }), E('fade', 300, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: cx, w: cw, y0: y0 + 8 * u, y1: y0 + by(g, 30, 34, 26) * u, hs: by(g, 5.8, 6.6, 7.6), lines: 3, delay: 400 });
  const was = tt(c, k.old, { x: cx, y: r.bottom + 3.4 * u, w: cw, size: by(g, 5, 5.6, 6), face: s.y.h, color: t.muted, name: 'Was price', lines: 1, extra: { strike: true } });
  an(was, E('fade', 1000, 500));
  const ay = (was ? was.y + was.h : r.bottom + 6 * u) + 1 * u;
  const aw = 5 * u, ah = 6 * u;
  an(c.path(cx, ay, aw, ah, poly([[aw * 0.32, 0], [aw * 0.68, 0], [aw * 0.68, ah * 0.55], [aw, ah * 0.55], [aw / 2, ah], [0, ah * 0.55], [aw * 0.32, ah * 0.55]]), t.accent, 'Down arrow'), E('drop-bounce', 1200, 900));
  const now = tt(c, k.price, { x: cx, y: ay + ah + 1 * u, w: cw, size: by(g, 13, 14, 16), face: s.y.h, color: ak(s, t.bg, 3), name: 'Now price', lines: 1 });
  an(now, E('stomp', 1600, 500));
  const sub = tt(c, k.sub, { x: cx, y: (now ? now.y + now.h : ay + 18 * u) + 2 * u, w: cw, size: 2.6, face: s.y.b, color: t.muted, name: 'Subheading', lines: 3, maxH: bot - ((now ? now.y + now.h : ay + 18 * u) + 2 * u) - 9 * u });
  an(sub, E('fade', 1800, 400));
  btn(c, s, k.cta, cx, bot - 6.6 * u, { delay: 2000 });
  end(c, k, 7000);
}

/** Chrome Y2K: gradient-filled headline, perspective grid floor, sparkles, pill stickers. */
export function i6SaleChrome(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 180));
  const hz = H * by(g, 0.62, 0.64, 0.66);
  // perspective floor lines
  let d = '';
  const vx = W / 2, n = 12;
  for (let i = 0; i <= n; i++) { const x = -W * 0.5 + (i / n) * W * 2; d += `M${n1(vx - 0.15 * u)} 0L${n1(vx + 0.15 * u)} 0L${n1(x + 0.25 * u)} ${n1(H - hz)}L${n1(x - 0.25 * u)} ${n1(H - hz)}Z`; }
  for (let j = 1; j <= 7; j++) { const y = (H - hz) * Math.pow(j / 7, 1.8); d += `M0 ${n1(y)}H${n1(W)}V${n1(y + Math.max(1.5, 0.16 * u))}H0Z`; }
  an(c.path(0, hz, W, H - hz, d, withAlpha(t.ink, 0.22), 'Grid floor', { mask: { d: 'M0 0H1V1H0Z' } }), E('mask-up', 0, 900));
  const chromeFill = { t: 'linear' as const, angle: 90, stops: [{ o: 0, c: t.ink }, { o: 0.48, c: mix(t.ink, t.accent, 0.55) }, { o: 0.52, c: t.accent }, { o: 1, c: mix(t.accent, t.ink, 0.35) }] };
  an(lockup(c, k.brand, g.M, g.top, t.ink, s, { size: 2.3 }), E('fade', 100, 400));
  const kk = tt(c, k.kicker, { x: g.M, y: g.top + 9 * u, w: g.w, size: 2.6, face: s.y.l, color: t.ink, name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 300, 400));
  const hd = tt(c, k.head, { x: g.M, y: (kk ? kk.y + kk.h : g.top + 12 * u) + 2 * u, w: g.w, size: by(g, 15, 17, 18), face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2, maxH: hz - g.top - 26 * u, extra: { fill: chromeFill, stroke: { c: '#ffffff', w: Math.max(2, 0.2 * u) } } });
  an(hd, E('zoom-out', 500, 700), loop('shimmer', 2800));
  const hb = hd ? hd.y + hd.h : hz * 0.6;
  const pills = [k.off, k.date].filter(Boolean) as string[];
  pills.forEach((p, i) => {
    const rot = i ? 5 : -6;
    const tx = tt(c, p, { x: 0, y: 0, w: g.w * 0.6, size: by(g, 3.6, 3.8, 4.4), face: s.y.h, color: i ? '#141210' : inkOn(t.accent, s), name: i ? 'Date sticker text' : 'Discount sticker text', align: 'center', lines: 1, extra: { rot } })!;
    c.hug(tx);
    const pw = tx.w + 6 * u, phh = tx.h + 3 * u, px = i ? W - g.M - pw - 2 * u : g.M + 2 * u, py = hb + 3 * u + i * 3 * u;
    const sh = c.rect(px, py, pw, phh, i ? '#ffffff' : t.accent, i ? 'Date sticker' : 'Discount sticker', { radius: phh / 2, rot, stroke: { c: t.ink, w: Math.max(2, 0.25 * u) } });
    tx.x = r2(px + 3 * u); tx.y = r2(py + 1.5 * u); c.front(tx); c.overlapOk.add(tx.id);
    an([sh, tx], E('elastic', 1100 + i * 200, 1000), loop('wobble', 2600));
  });
  [[0.1, 0.24, 6], [0.88, 0.34, 4], [0.16, 0.56, 3], [0.82, 0.12, 3]].forEach(([x, y, sz], i) => an(c.path(x! * W, y! * H, sz! * u, sz! * u, spark(sz! * u, 0.12), i % 2 ? t.accent : '#ffffff', `Sparkle ${i + 1}`, { stroke: { c: t.ink, w: Math.max(1.5, 0.15 * u) } }), E('pop', 900 + i * 120, 500), loop('flash', 1800 + i * 300)));
  const bot = g.story ? g.bot : H - g.M;
  an(tt(c, k.sub, { x: g.M, y: bot - 17 * u, w: g.w, size: 2.6, face: s.y.b, color: '#141210', name: 'Subheading', align: 'center', lines: 2, extra: { bgBox: { c: withAlpha('#ffffff', 0.85), pad: 0.8 * u, radius: 0.8 * u } } }), E('fade', 1600, 500));
  btn(c, s, k.cta, W / 2, bot - 7 * u, { anchor: 'center', bg: t.dark ? t.accent : t.ink, color: t.dark ? inkOn(t.accent, s) : '#ffffff', delay: 1900 });
  if (g.story) { // centre the headline group in the sky above the floor
    const grp = c.objs.filter((o) => ['Kicker', 'Headline', 'Discount sticker', 'Discount sticker text', 'Date sticker', 'Date sticker text'].includes(o.name ?? ''));
    if (grp.length) { const y0 = Math.min(...grp.map((o) => o.y)), y1 = Math.max(...grp.map((o) => o.y + o.h)); const dy = (g.top + 8 * u + hz) / 2 - (y0 + y1) / 2; if (dy > 0) for (const o of grp) o.y = r2(o.y + dy); }
  }
  end(c, k, 7000);
}

/** Editorial: oversized serif with italic second line, tall photo with an offset frame, issue number, fine print. */
export function i6SaleEditorial(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  grain(c, t.ink, 700, 0.05);
  const bot = g.story ? g.bot : H - g.M;
  an(hair(c, g.M, g.top + 4.6 * u, g.w, t.ink, 'Masthead rule'), E('wipe', 0, 700));
  an(tt(c, k.brand, { x: g.M, y: g.top, w: g.w / 2, size: 2.4, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 100, 400));
  an(tt(c, k.labels?.issue ?? k.date, { x: W / 2, y: g.top, w: g.w / 2, size: 2.4, face: s.y.l, color: t.ink, name: 'Issue', align: 'right', lines: 1 }), E('fade', 100, 400));
  const story = g.story;
  const pw = story ? g.w * 0.62 : g.w * 0.44, phh = story ? (bot - g.top) * 0.44 : (bot - g.top - 12 * u);
  const px = W - g.M - pw, py = g.top + 9 * u;
  an(c.rect(px - 2.4 * u, py + 2.4 * u, pw, phh, NONE, 'Offset frame', { stroke: { c: t.accent, w: Math.max(2, 0.22 * u) } }), E('fade', 500, 700));
  an(pic(c, k, 0, px, py, pw, phh, { name: 'Editorial photo' }), E('mask-down', 200, 900));
  const off = tt(c, k.off, { x: g.M, y: py, w: story ? px - g.M - 3 * u : px - g.M - 5 * u, size: by(g, 17, 19, 16), face: s.y.h, color: t.accent, name: 'Discount', lines: 1 });
  an(off, E('blur-in', 600, 800));
  const cw = story ? g.w : px - g.M - 5 * u;
  const y0 = story ? py + phh + 5 * u : (off ? off.y + off.h : py) + 3 * u;
  const hd = tt(c, k.head, { x: g.M, y: y0, w: cw, size: by(g, 7, 7.6, 8.6), face: s.y.h, color: t.ink, name: 'Headline', lines: 3 });
  an(hd, E('rise', 800, 700));
  const it = tt(c, k.head2, { x: g.M, y: (hd ? hd.y + hd.h : y0) + 0.4 * u, w: cw, size: by(g, 7, 7.6, 8.6), face: s.y.i, color: t.accent, name: 'Italic line', lines: 2 });
  an(it, E('rise', 1000, 700));
  const yy = (it ? it.y + it.h : hd ? hd.y + hd.h : y0) + 3 * u;
  an(tt(c, k.sub, { x: g.M, y: yy, w: cw, size: 2.6, face: s.y.b, color: t.muted, name: 'Subheading', lines: 4, maxH: bot - yy - 10 * u }), E('fade', 1300, 500));
  btn(c, s, k.cta, g.M, bot - 6.6 * u, { bg: t.ink, color: t.bg, radius: 0.4 * u, delay: 1800 });
  end(c, k, 7500);
}
