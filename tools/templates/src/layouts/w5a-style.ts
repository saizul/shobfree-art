/** W5-A reels: beauty, lookbook, menu board, music release, giveaway, behind the scenes (9:16, animated). Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, timing, done, rf, T, chip, frame, hf, brandLine, mix, withAlpha, checkD, rings, sprockets, twinkle, dashes, F, onC } from './w5a-kit.ts';

/** Beauty glow: soft drifting blobs, product in a tall oval, benefit chips with checks either side, serif title. */
export function r5Glow(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'playIt');
  c.bg(lin(175, pal.bg, pal.bg2));
  an(c.path(-10 * u, H * 0.12, 70 * u, 70 * u, A.blob(70 * u, 70 * u, r, 7, 0.2), withAlpha(pal.accent2, 0.55), 'Blob 1'), E('fade', 0, 900), loop('breathe', 5200));
  an(c.path(W - 55 * u, H * 0.42, 70 * u, 70 * u, A.blob(70 * u, 70 * u, r, 6, 0.24), withAlpha(pal.deco, 0.9), 'Blob 2'), E('fade', 200, 900), loop('breathe', 6000));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 3.1 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 11 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 300, 800));
  const ow = 50 * u, oh = 70 * u, ox = W / 2 - ow / 2, oy = H * 0.3;
  an(c.ellipse(ox - 2.5 * u, oy - 2.5 * u, ow + 5 * u, oh + 5 * u, { t: 'none' }, 'Oval ring', { stroke: { c: pal.accent, w: 0.4 * u } }), E('fade', 700));
  an(frame(c, ox, oy, ow, oh, 'circle', k.labels?.photo ?? 'cosmetics', { name: 'Product photo' }), E('pop', 600, 800));
  const ben = (k.items ?? []).slice(0, 4);
  ben.forEach((b, i) => {
    const left = i % 2 === 0, y = oy + 8 * u + Math.floor(i / 2) * 30 * u + (left ? 0 : 14 * u), d = 1300 + i * 250;
    const [bx, bt] = chip(c, b, { x: left ? 3 * u : W - 3 * u, y, size: 2.8 * u, bg: pal.surface, color: pal.ink, anchor: left ? 'left' : 'right', padX: 2.4 * u, maxW: 30 * u, name: `Benefit ${i + 1}` });
    const cs = 3.4 * u;
    an(c.circle(left ? bx.x + bx.w : bx.x, bx.y, cs / 2 + 0.6 * u, pal.accent, `Benefit ${i + 1} badge`), E('pop', d + 150));
    an(c.path((left ? bx.x + bx.w : bx.x) - cs / 2 + 0.2 * u, bx.y - cs / 2 + 0.2 * u, cs, cs, checkD(cs, cs), pal.onAccent, `Benefit ${i + 1} check`), E('pop', d + 150));
    an([bx, bt], E(left ? 'pan' : 'pan-right', d));
  });
  const yb = oy + oh + 7 * u;
  if (k.price) an(T(c, k.price, { x: g.M, y: yb, w: g.w, size: 5 * u, role: 'num', name: 'Price', color: pal.ink, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('rise', 2300));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: yb + 9 * u, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 2500), loop('pulse', 1600));
  timing(c, 6500);
  done(c);
}

/** Lookbook: three tall photo strips slide in from alternating sides, title bar across, season line, CTA. */
export function r5Strips(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bodoni');
  c.bg(pal.bg);
  const hints = (k.labels?.photos ?? 'fashion,shoes,bags').split(',');
  const sw = (W - 4 * u) / 3;
  [0, 1, 2].forEach((i) => an(frame(c, i * (sw + 2 * u), i === 1 ? H * 0.04 : 0, sw, H * 0.6, 'rect', hints[i] || hints[0], { name: `Strip ${i + 1}` }), E(i === 1 ? 'drop' : 'rise', i * 220, 900)));
  const by = H * 0.56;
  an(c.rect(0, by, W, 24 * u, pal.bg, 'Title bar'), E('wipe', 800, 700));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: by + 3 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 1100));
  an(T(c, k.head, { x: g.M, y: by + 8 * u, w: g.w, size: 11 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 1, maxH: 14 * u }), E('rise', 1200));
  c.fitStack((s) => [
    k.sub ? an(T(c, k.sub, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1500)) : null,
    k.cta ? an(chip(c, k.cta, { x: W / 2, y: 0, size: 3.3 * u * s, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 1800)) : null,
  ], { y0: H * 0.72, y1: H * 0.84, gap: () => 3 * u, anchor: 'top' });
  brandLine(c, k.brand, { delay: 2000, y: H * 0.86 });
  timing(c, 6000);
  done(c);
}

/** Chalk menu board: dark board with a wooden frame, chalk title, dotted-leader items + prices, special stamp. */
export function r5Board(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const board = k.labels?.board ?? '#22302a', chalk = '#f4f1e8', wood = k.labels?.wood ?? '#8a5a35';
  c.bg(mix(wood, '#000000', 0.35));
  an(c.rect(3 * u, g.safeT - 3 * u, W - 6 * u, H * 0.82, wood, 'Board frame', { radius: 2 * u }), E('fade', 0, 500));
  an(c.rect(6 * u, g.safeT, W - 12 * u, H * 0.82 - 6 * u, board, 'Board', { radius: 1 * u }), E('fade', 0, 500));
  const hand = F('caveat', 700, { lineH: 1.0, scale: 1.25 }), print = F('patrick-hand', 400, { lineH: 1.2, scale: 1.05 });
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 5 * u, w: g.w, size: 3.4 * u, name: 'Kicker', color: chalk, face: print, align: 'center', maxLines: 1 }), E('fade', 200));
  an(T(c, k.head, { x: g.M, y: g.safeT + 11 * u, w: g.w, size: 13 * u, name: 'Headline', color: chalk, face: hand, align: 'center', maxLines: 1, maxH: 16 * u }), E('fade', 400, 900));
  an(c.path(W / 2 - 22 * u, g.safeT + 30 * u, 44 * u, 3 * u, A.waveBand(44 * u, 3 * u, 0.8 * u, 4), withAlpha(chalk, 0.7), 'Chalk squiggle'), E('wipe', 900, 600));
  const items = (k.items ?? []).slice(0, 6).map((x) => x.split('|'));
  const top = g.safeT + 38 * u, rh = 13 * u;
  items.forEach(([name, price, desc], i) => {
    const y = top + i * rh, d = 1100 + i * 220;
    const nt = T(c, name ?? '', { x: g.M + 2 * u, y, w: g.w * 0.62, size: 5 * u, name: `Item ${i + 1}`, color: chalk, face: print, maxLines: 1 });
    c.hug(nt);
    an(nt, E('fade', d));
    an(T(c, price ?? '', { x: W - g.M - 20 * u, y, w: 18 * u, size: 5 * u, name: `Item ${i + 1} price`, color: '#f6d365', face: print, align: 'right', maxLines: 1 }), E('fade', d + 100));
    const lx = nt.x + nt.w + 2 * u, lx1 = W - g.M - 21 * u;
    if (lx1 - lx > 4 * u) an(c.path(lx, y + nt.h * 0.7, lx1 - lx, 0.6 * u, dashes([[0, 0.3 * u], [lx1 - lx, 0.3 * u]], 0.6 * u, 1.2 * u, 0.6 * u), withAlpha(chalk, 0.6), `Item ${i + 1} leader`), E('wipe', d + 50, 400));
    if (desc) an(T(c, desc, { x: g.M + 2 * u, y: y + 6.4 * u, w: g.w - 4 * u, size: 3 * u, name: `Item ${i + 1} note`, color: '#d9d4c5', face: print, maxLines: 1 }), E('fade', d + 150));
  });
  const S = 24 * u, sx = W - g.M - S + 2 * u, sy = top + items.length * rh + 2 * u;
  if (k.note) {
    an(c.circle(sx + S / 2, sy + S / 2, S / 2, pal.accent, 'Special stamp'), E('stomp', 2400), loop('wobble', 2400));
    an(T(c, k.note, { x: sx + 3 * u, y: sy + S * 0.28, w: S - 6 * u, size: 3.6 * u, name: 'Special', color: pal.onAccent, face: hand, align: 'center', maxLines: 3, maxH: S * 0.46 }), E('stomp', 2400));
  }
  if (k.time) an(T(c, k.time, { x: g.M + 2 * u, y: sy + 6 * u, w: g.w - S - 6 * u, size: 3.6 * u, name: 'Hours', color: chalk, face: print, maxLines: 2 }), E('fade', 2500));
  timing(c, 6500);
  done(c);
}

/** Music release: vinyl disc spinning half out of a square sleeve (photo), "out now" sticker, tracks, stream CTA. */
export function r5Vinyl(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'syne');
  c.bg(rad(0.5, 0.35, 1, mix(pal.bg, pal.accent, 0.18), pal.bg));
  const S = 58 * u, sx = g.M - 2 * u, sy = g.safeT + 6 * u;
  const D = S * 0.96, dx = sx + S * 0.42, dy = sy + (S - D) / 2;
  an(c.circle(dx + D / 2, dy + D / 2, D / 2, '#0d0d0f', 'Vinyl'), E('pan-right', 700, 900), loop('spin', 6000));
  an(c.path(dx, dy, D, D, rings(D, 9, 0.18 * u), withAlpha('#ffffff', 0.08), 'Vinyl grooves'), E('pan-right', 700, 900), loop('spin', 6000));
  an(c.circle(dx + D / 2, dy + D / 2, D * 0.17, pal.accent, 'Vinyl label'), E('pan-right', 700, 900), loop('spin', 6000));
  an(c.circle(dx + D / 2, dy + D / 2, D * 0.02, '#0d0d0f', 'Vinyl hole'), E('pan-right', 700, 900));
  an(frame(c, sx, sy, S, S, 'rect', k.labels?.photo ?? 'music', { name: 'Album cover', shadow: true }), E('pop', 100, 700));
  const st = 22 * u;
  an(c.circle(sx + S - 4 * u, sy + S - 4 * u, st / 2, pal.accent2, 'Sticker'), E('stomp', 1500), loop('pulse', 1800));
  an(T(c, k.labels?.sticker ?? 'Out now', { x: sx + S - 4 * u - st * 0.4, y: sy + S - 4 * u - 2.6 * u, w: st * 0.8, size: 3.6 * u, role: 'label', name: 'Sticker text', color: onC(pal.accent2), align: 'center', maxLines: 1 }), E('stomp', 1500));
  const ty = sy + S + 10 * u;
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: ty, w: g.w, size: 3.1 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 1000));
  const ht = an(T(c, k.head, { x: g.M, y: ty + 5 * u, w: g.w, size: 10 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2, maxH: 13 * u }), E('rise', 1100));
  if (k.name) an(T(c, k.name, { x: g.M, y: Math.max(ty + 18 * u, ht.y + ht.h + 1.5 * u), w: g.w, size: 4.4 * u, name: 'Artist', color: pal.muted, maxLines: 1 }), E('fade', 1300));
  const tr = (k.items ?? []).slice(0, 4);
  tr.forEach((t, i) => an(T(c, `${String(i + 1).padStart(2, '0')}  ${t}`, { x: g.M, y: ty + 27 * u + i * 5.6 * u, w: g.w, size: 3.4 * u, name: `Track ${i + 1}`, color: pal.ink, face: F('ibm-plex-mono', 500), maxLines: 1 }), E('pan', 1700 + i * 150)));
  if (k.cta) an(chip(c, k.cta, { x: g.M, y: ty + 29 * u + tr.length * 5.6 * u, size: 3.2 * u, bg: pal.ink, color: pal.bg }), E('pop', 2500), loop('pulse', 1600));
  timing(c, 6500);
  done(c);
}

/** Giveaway: gift box with ribbon and bow that hops, twinkles, three steps to enter, end date. */
export function r5Giveaway(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'lilita');
  c.bg(rad(0.5, 0.3, 1, mix(pal.accent, '#ffffff', 0.15), pal.accent));
  const on = pal.onAccent;
  an(T(c, k.head ?? 'Giveaway', { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 15 * u, name: 'Headline', color: on, face: head, align: 'center', maxLines: 1 }), E('stomp', 100, 500));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 22 * u, w: g.w, size: 4 * u, name: 'Kicker', color: on, align: 'center', maxLines: 2 }), E('fade', 400));
  const bw = 44 * u, bh = 30 * u, bx = W / 2 - bw / 2, by = H * 0.3, lid = 9 * u;
  const box = pal.ink, rib = pal.accent2;
  const parts = [
    c.rect(bx, by + lid, bw, bh, box, 'Gift box', { radius: 1.2 * u }),
    c.rect(bx - 2 * u, by, bw + 4 * u, lid, mix(box, '#ffffff', 0.12), 'Gift lid', { radius: 1.2 * u }),
    c.rect(W / 2 - 3 * u, by, 6 * u, lid + bh, rib, 'Ribbon'),
    c.path(W / 2 - 14 * u, by - 10 * u, 14 * u, 11 * u, `M${14 * u} ${11 * u}C${6 * u} ${11 * u} 0 ${8 * u} 0 ${4 * u}C0 0 ${6 * u} 0 ${14 * u} ${11 * u}Z`, rib, 'Bow left'),
    c.path(W / 2, by - 10 * u, 14 * u, 11 * u, `M0 ${11 * u}C${8 * u} ${11 * u} ${14 * u} ${8 * u} ${14 * u} ${4 * u}C${14 * u} 0 ${8 * u} 0 0 ${11 * u}Z`, rib, 'Bow right'),
  ];
  parts.forEach((p) => an(p, E('bounce', 500, 900), loop('hop', 2400)));
  for (let i = 0; i < 6; i++) {
    const s = (2.5 + r() * 3) * u, ang = (i / 6) * Math.PI * 2, R = 34 * u;
    an(c.path(W / 2 + Math.cos(ang) * R - s / 2, by + 18 * u + Math.sin(ang) * R * 0.7 - s / 2, s, s, twinkle(s), on, `Twinkle ${i + 1}`), E('pop', 1200 + i * 100), loop('breathe', 1800 + i * 200));
  }
  const steps = (k.items ?? []).slice(0, 3);
  const top = by + lid + bh + 12 * u;
  steps.forEach((s, i) => {
    const y = top + i * 11 * u, d = 1500 + i * 250;
    an(c.circle(g.M + 4 * u, y + 3.5 * u, 3.5 * u, on, `Step ${i + 1} disc`), E('pop', d));
    an(T(c, String(i + 1), { x: g.M + 0.5 * u, y: y + 1.2 * u, w: 7 * u, size: 3.6 * u, name: `Step ${i + 1} number`, color: pal.accent, face: F('montserrat', 900), align: 'center', maxLines: 1 }), E('pop', d));
    an(T(c, s, { x: g.M + 11 * u, y: y + 0.8 * u, w: g.w - 11 * u, size: 4.4 * u, name: `Step ${i + 1}`, color: on, face: F('montserrat', 700), maxLines: 1 }), E('pan', d));
  });
  if (k.date) an(chip(c, k.date, { x: W / 2, y: top + steps.length * 11 * u + 4 * u, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('rise', 2500));
  brandLine(c, k.handle, { color: on, delay: 2600 });
  timing(c, 6500);
  done(c);
}

/** Behind the scenes: REC dot + timecode, vertical film strip with three frames, title + caption. */
export function r5BTS(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'marker');
  c.bg('#141414');
  const red = '#ef4444';
  an(c.circle(g.M + 2 * u, g.safeT + 4 * u, 1.8 * u, red, 'REC dot'), E('fade', 0, 300), loop('pulse', 1000));
  an(T(c, 'REC', { x: g.M + 6 * u, y: g.safeT + 1.8 * u, w: 20 * u, size: 3.6 * u, role: 'label', name: 'REC', color: '#ffffff', face: F('space-mono', 700), maxLines: 1 }), E('fade', 0, 300));
  an(T(c, k.time ?? '00:12:48:06', { x: W - g.M - 40 * u, y: g.safeT + 1.8 * u, w: 40 * u, size: 3.6 * u, name: 'Timecode', color: '#ffffff', face: F('space-mono', 700), align: 'right', maxLines: 1 }), E('fade', 100, 300));
  const corner = (x: number, y: number, fx: number, fy: number, i: number) => an(c.path(x, y, 8 * u, 8 * u, `M0 0H${8 * u}V${0.7 * u}H${0.7 * u}V${8 * u}H0Z`, withAlpha('#ffffff', 0.7), `Corner ${i}`, { flipX: fx < 0, flipY: fy < 0 }), E('fade', 200));
  corner(4 * u, g.safeT + 9 * u, 1, 1, 1); corner(W - 12 * u, g.safeT + 9 * u, -1, 1, 2);
  const fw = 64 * u, fx = W / 2 - fw / 2, top = g.safeT + 12 * u, fh = H * 0.5;
  const strip = '#050505';
  an(c.rect(fx, top, fw, fh, strip, 'Film strip'), E('rise', 200, 800));
  an(c.path(fx, top, fw, fh, sprockets(fw, fh, 14, 2.4 * u), withAlpha('#ffffff', 0.85), 'Sprockets'), E('rise', 200, 800));
  const hints = (k.labels?.photos ?? 'workspace,interior,city').split(',');
  const ih = (fh - 8 * u) / 3;
  [0, 1, 2].forEach((i) => an(frame(c, fx + 6 * u, top + 2 * u + i * (ih + 2 * u), fw - 12 * u, ih, 'rect', hints[i] || hints[0], { name: `Frame ${i + 1}` }), E('fade', 700 + i * 250, 500)));
  const ty = top + fh + 6 * u;
  an(T(c, k.head, { x: g.M, y: ty, w: g.w, size: 9 * u, name: 'Headline', color: '#ffffff', face: head, align: 'center', maxLines: 2 }), E('rise', 1500));
  if (k.sub) an(T(c, k.sub, { x: g.M + 4 * u, y: ty + 21 * u, w: g.w - 8 * u, size: 3.6 * u, name: 'Subheading', color: '#d4d4d8', align: 'center', maxLines: 2 }), E('fade', 1800));
  brandLine(c, k.handle, { color: '#a1a1aa', delay: 2100 });
  timing(c, 6000);
  done(c);
}

