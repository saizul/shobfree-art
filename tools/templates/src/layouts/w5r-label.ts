/**
 * W5-R product labels & stickers (4x4 in). Eight compositions: honeycomb hexagon (honey), candle lid roundel,
 * bottle wrap band with crest, soap wrapper band, shipping label, die-cut sticker sheet, gingham jam lid label,
 * coffee bag label with roast meter. Static print designs; all art is original geometry.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, col, G, hface, mix, alpha, on, pp, hole, rrect, disc, ellPts, lab, parts, fin, hexPts, honeycomb, beeD, stripesD, scallopDisc, dashRing,
  sprig, qr, barcodeD, burst, heartD, fruitD, beanD, vc, hc, IC, kv, ringD, starPts, candleJar, contrast,
} from './w5r-kit.ts';
import { pill } from './common.ts';

const shift = (d: string, dx: number, dy: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + dx) * 10) / 10} ${Math.round((Number(b) + dy) * 10) / 10}`);

/* 1 */
/** Honey hexagon: pointy-top hexagon label with honeycomb texture, bee, name, origin, weight. */
export function r5LblHoney(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const R = W * 0.48, cx = W / 2, cy = H / 2;
  const outer = hexPts(cx, cy, R), inner = hexPts(cx, cy, R - 3 * u), rim = hexPts(cx, cy, R - 4.4 * u);
  c.path(0, 0, W, H, pp(outer), pal.accent, 'Hexagon');
  c.path(0, 0, W, H, pp(inner), pal.surface, 'Hexagon face');
  c.path(0, 0, W, H, pp(rim) + hole(hexPts(cx, cy, R - 4.8 * u)), alpha(pal.accent, 0.8), 'Hexagon rule');
  c.path(cx - R * 0.32, cy - R * 0.68, R * 0.64, R * 0.34, honeycomb(R * 0.64, R * 0.34, 3 * u, 0.5 * u), alpha(pal.accent2, 0.5), 'Honeycomb');
  const [body, stripes, wings] = beeD(14 * u, 12 * u);
  const bx = cx - 7 * u, by = cy - R * 0.5;
  c.path(bx, by, 14 * u, 12 * u, wings, alpha('#ffffff', 0.9), 'Bee wings', { stroke: { c: pal.ink, w: 0.3 * u } });
  c.path(bx, by, 14 * u, 12 * u, body, pal.accent2, 'Bee body');
  c.path(bx, by, 14 * u, 12 * u, stripes, pal.ink, 'Bee stripes');
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 4.6);
  col(c, cx - R * 0.66, R * 1.32, cy - R * 0.22, cy + R * 0.66, [
    { s: k.kicker, size: 2.8 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.2 },
    { s: k.head, size: 11 * u, color: ink, face: hface(c, k, G.serif()), name: 'Product name', lines: 2, gap: 0.6, align: 'center' },
    { s: k.sub, size: 3 * u, color: on(pal.muted, pal.surface), name: 'Description', lines: 2, gap: 0.8, align: 'center' },
    (kk: number) => k.note ? pill(c, k.note, { x: cx, y: 0, size: 2.8 * u * kk, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Weight' }) : [],
    { s: k.brand, size: 2.8 * u, color: ink, role: 'label', name: 'Brand', lines: 1, gap: 1.6, align: 'center' },
  ], { anchor: 'middle', align: 'center', gap: 1.4 });
  fin(c, k, 6000);
}

/* 2 */
/** Candle lid roundel: concentric rings, dashed ring, serif name, scent notes, burn time + weight. */
export function r5LblCandle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const D = W * 0.94, cx = W / 2, cy = H / 2, x0 = cx - D / 2, y0 = cy - D / 2;
  c.circle(cx, cy, D / 2, pal.accent, 'Lid ring');
  c.circle(cx, cy, D / 2 - 3 * u, pal.surface, 'Lid face');
  c.path(x0 + 5 * u, y0 + 5 * u, D - 10 * u, D - 10 * u, dashRing(D - 10 * u, 0.5 * u, 72, 0.5), alpha(pal.accent, 0.7), 'Dashed ring');
  const [glass, wax, flame] = candleJar(10 * u, 14 * u);
  const fx = cx - 5 * u, fy = y0 + 11 * u;
  c.path(fx, fy, 10 * u, 14 * u, glass, alpha(pal.accent, 0.25), 'Candle glass');
  c.path(fx, fy, 10 * u, 14 * u, wax, pal.accent, 'Candle wax');
  c.path(fx, fy, 10 * u, 14 * u, flame, pal.accent2, 'Candle flame');
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 4.6);
  const r = col(c, cx - D * 0.36, D * 0.72, fy + 16 * u, y0 + D - 12 * u, [
    { s: k.kicker, size: 2.8 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.24 },
    { s: k.head, size: 10 * u, color: ink, face: hface(c, k, G.playI()), name: 'Scent name', lines: 2, gap: 0.6, align: 'center' },
    { s: parts(lab(k, 'notes')).join('  ·  '), size: 3 * u, color: on(pal.muted, pal.surface), name: 'Notes', lines: 2, gap: 1, align: 'center' },
    (kk: number) => [c.rect(cx - 8 * u, 0, 16 * u, Math.max(1.5, 0.2 * u * kk), alpha(pal.accent, 0.6), 'Divider')],
    { s: [k.note, lab(k, 'burn')].filter(Boolean).join('   |   '), size: 2.8 * u, color: ink, role: 'label', name: 'Weight and burn time', lines: 1, gap: 1.4, align: 'center' },
    { s: k.brand, size: 2.8 * u, color: acc, role: 'label', name: 'Brand', lines: 1, gap: 1.2, align: 'center' },
  ], { anchor: 'middle', align: 'center', gap: 1.4 });
  void r;
  fin(c, k, 6000);
}

/* 3 */
/** Bottle wrap band: wide label band with a central crest (shield), product name, side columns. */
export function r5LblBottle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const bh = H * 0.66, by = (H - bh) / 2;
  c.rect(0, by, W, bh, pal.surface, 'Label band');
  c.rect(0, by, W, 3 * u, pal.accent, 'Top band');
  c.rect(0, by + bh - 3 * u, W, 3 * u, pal.accent, 'Bottom band');
  c.rect(0, by + 4.2 * u, W, Math.max(1.5, 0.25 * u), alpha(pal.accent, 0.6), 'Top rule');
  c.rect(0, by + bh - 4.4 * u, W, Math.max(1.5, 0.25 * u), alpha(pal.accent, 0.6), 'Bottom rule');
  const sw = W * 0.42, sh = bh * 0.8, sx = (W - sw) / 2, sy = by + (bh - sh) / 2;
  const shield = pp([[0, 0], [sw, 0], [sw, sh * 0.62], ...ellPts(sw / 2, sh * 0.62, sw / 2, sh * 0.38, 0, 24, 0, Math.PI).slice(1), [0, sh * 0.62]]);
  c.path(sx, sy, sw, sh, shield, pal.accent, 'Crest');
  c.path(sx + 1.6 * u, sy + 1.6 * u, sw - 3.2 * u, sh - 3.2 * u, pp([[0, 0], [sw - 3.2 * u, 0], [sw - 3.2 * u, (sh - 3.2 * u) * 0.62], ...ellPts((sw - 3.2 * u) / 2, (sh - 3.2 * u) * 0.62, (sw - 3.2 * u) / 2, (sh - 3.2 * u) * 0.38, 0, 24, 0, Math.PI).slice(1), [0, (sh - 3.2 * u) * 0.62]]) + hole([[0.4 * u, 0.4 * u], [sw - 3.6 * u, 0.4 * u], [sw - 3.6 * u, (sh - 3.2 * u) * 0.62], ...ellPts((sw - 3.2 * u) / 2, (sh - 3.2 * u) * 0.62, (sw - 4 * u) / 2, (sh - 4 * u) * 0.38, 0, 24, 0, Math.PI).slice(1), [0.4 * u, (sh - 3.2 * u) * 0.62]]), alpha(pal.onAccent, 0.75), 'Crest rule');
  const ink = pal.onAccent;
  col(c, sx + 3 * u, sw - 6 * u, sy + 4 * u, sy + sh * 0.86, [
    { s: k.kicker, size: 2.7 * u, color: ink, role: 'label', name: 'Kicker', lines: 2, align: 'center', ls: 0.16 },
    { s: k.head, size: 9 * u, color: ink, face: hface(c, k, G.cinzel(900)), name: 'Product name', lines: 3, gap: 0.8, align: 'center' },
    { s: k.date, size: 2.8 * u, color: ink, role: 'label', name: 'Year', lines: 1, gap: 1, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  const ci = on(pal.ink, pal.surface), cm = on(pal.muted, pal.surface);
  const cw = sx - 6 * u;
  col(c, 3 * u, cw, by + 7 * u, by + bh - 7 * u, [
    { s: lab(k, 'ltitle', 'Ingredients'), size: 2.7 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Left title', lines: 1 },
    { s: k.sub, size: 2.7 * u, color: cm, name: 'Ingredients', lines: 6, gap: 0.6 },
  ], { anchor: 'middle' });
  col(c, sx + sw + 3 * u, cw, by + 7 * u, by + bh - 7 * u, [
    { s: k.note, size: 4.2 * u, color: ci, face: G.black(), name: 'Volume', lines: 1, align: 'right' },
    { s: k.brand, size: 2.7 * u, color: cm, role: 'label', name: 'Brand', lines: 3, gap: 1, align: 'right' },
    { s: k.place, size: 2.7 * u, color: cm, name: 'Origin', lines: 3, gap: 0.6, align: 'right' },
  ], { anchor: 'middle', align: 'right' });
  fin(c, k, 6000);
}

/* 4 */
/** Soap wrapper band: kraft ground, vertical band with sprig, name, net weight, badges row, ingredients. */
export function r5LblSoap(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const kraft = '#c9a679';
  c.bg(kraft);
  c.path(0, 0, W, H, stripesD(W, H, 60, true, 0.12), alpha('#000000', 0.04), 'Kraft fibres');
  const bw = W * 0.6, bx = (W - bw) / 2;
  c.rect(bx, 0, bw, H, pal.surface, 'Wrapper band');
  c.rect(bx + 2 * u, 0, Math.max(1.5, 0.25 * u), H, alpha(pal.accent, 0.6), 'Band rule left');
  c.rect(bx + bw - 2 * u - 0.25 * u, 0, Math.max(1.5, 0.25 * u), H, alpha(pal.accent, 0.6), 'Band rule right');
  const sw = 12 * u;
  c.path(W / 2 - sw / 2, 6 * u, sw, sw * 1.4, sprig(sw, sw * 1.4, 6), pal.accent, 'Sprig');
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 4.6), mu = on(pal.muted, pal.surface);
  const badges = parts(lab(k, 'badges', 'Vegan|Palm free|Handmade'));
  col(c, bx + 5 * u, bw - 10 * u, 6 * u + sw * 1.4 + 2 * u, H - 6 * u, [
    { s: k.kicker, size: 2.7 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.24 },
    { s: k.head, size: 9 * u, color: ink, face: hface(c, k, G.serif()), name: 'Product name', lines: 2, gap: 0.6, align: 'center' },
    { s: k.sub, size: 3 * u, color: mu, name: 'Description', lines: 2, gap: 0.6, align: 'center' },
    (kk: number) => {
      const out: Obj[] = [];
      const items = badges.slice(0, 3).map((b) => pill(c, b, { x: 0, y: 0, size: 2.6 * u * kk < c.minFont ? c.minFont : 2.6 * u * kk, bg: mix(pal.accent, pal.surface, 0.85), color: on(pal.accent, mix(pal.accent, pal.surface, 0.85), 4.6), name: 'Badge' }));
      let x = 0; const g = 1 * u;
      for (const [r, t] of items) { const dx = x - r.x; r.x += dx; t.x += dx; x += r.w + g; out.push(r, t); }
      hc(out, W / 2);
      return out;
    },
    { s: k.note, size: 3.6 * u, color: ink, face: G.black(), name: 'Net weight', lines: 1, gap: 1.6, align: 'center' },
    { s: lab(k, 'ingredients'), size: 2.7 * u, color: mu, name: 'Ingredients', lines: 4, gap: 1, align: 'center' },
    { s: k.brand, size: 2.8 * u, color: acc, role: 'label', name: 'Brand', lines: 1, gap: 1.2, align: 'center' },
  ], { anchor: 'middle', align: 'center', gap: 1.4 });
  fin(c, k, 6000);
}

/* 5 */
/** Shipping label: service block letter, from/to, big routing code, barcode, QR, handling icons. */
export function r5LblShip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const ink = '#111111';
  const M = 3 * u, iw = W - 2 * M;
  c.rect(M, M, iw, H - 2 * M, { t: 'none' }, 'Outer frame', { stroke: { c: ink, w: 0.5 * u } });
  // top strip
  const th = 16 * u;
  c.rect(M, M, th, th, ink, 'Service block');
  const sl = T(c, lab(k, 'service', 'P'), M, 0, th, 12 * u, '#ffffff', { name: 'Service letter', face: G.black(), align: 'center', lines: 1 });
  vc(sl, M + th / 2);
  col(c, M + th + 3 * u, iw - th - 6 * u, M + 1.4 * u, M + th - 1.4 * u, [
    { s: lab(k, 'carrier', 'Priority parcel'), size: 4.4 * u, color: ink, face: G.black(), name: 'Service name', lines: 1 },
    { s: [lab(k, 'weight'), k.date].filter(Boolean).join('   ·   '), size: 2.8 * u, color: ink, name: 'Weight and date', lines: 1, gap: 0.6 },
  ], { anchor: 'middle' });
  c.rect(M, M + th, iw, 0.5 * u, ink, 'Rule 1');
  const fy = M + th + 2 * u;
  const from = col(c, M + 3 * u, iw * 0.62, fy, fy + 16 * u, [
    { s: 'From', size: 2.7 * u, color: ink, role: 'label', name: 'From label', lines: 1 },
    { s: [k.brand, k.place].filter(Boolean).join(', '), size: 2.8 * u, color: ink, name: 'Sender', lines: 3, gap: 0.4 },
  ], { anchor: 'top' });
  qr(c, W - M - 17 * u, fy, 15 * u);
  const ty = Math.max(from.bottom, fy + 15 * u) + 2 * u;
  c.rect(M, ty, iw, 0.5 * u, ink, 'Rule 2');
  const to = col(c, M + 3 * u, iw - 6 * u, ty + 2.4 * u, ty + 26 * u, [
    { s: 'Ship to', size: 2.7 * u, color: ink, role: 'label', name: 'Ship to label', lines: 1 },
    { s: k.name, size: 5.4 * u, color: ink, face: G.black(), name: 'Recipient', lines: 1, gap: 0.6 },
    { s: k.sub, size: 4 * u, color: ink, name: 'Address', lines: 3, gap: 0.4 },
  ], { anchor: 'top' });
  const ry = to.bottom + 2.4 * u;
  c.rect(M, ry, iw, 0.5 * u, ink, 'Rule 3');
  const rh = 14 * u;
  c.rect(M, ry + 0.5 * u, iw * 0.5, rh, pal.accent, 'Routing block');
  const rc = T(c, lab(k, 'route', 'NE 04'), M, 0, iw * 0.5, 9 * u, pal.onAccent, { name: 'Routing code', face: G.black(), align: 'center', lines: 1 });
  vc(rc, ry + 0.5 * u + rh / 2);
  const icons = [IC.up, IC.fragile, IC.dry];
  icons.forEach((ic, i) => c.icon(ic, M + iw * 0.56 + i * 12 * u, ry + 3 * u, 8 * u, ink, `Handling icon ${i + 1}`));
  const by = ry + rh + 2 * u;
  c.rect(M, by - 1.4 * u, iw, 0.5 * u, ink, 'Rule 4');
  const bh = H - M - by - 7 * u;
  c.path(M + 4 * u, by, iw - 8 * u, bh, barcodeD(iw - 8 * u, bh, c.r), ink, 'Barcode');
  T(c, lab(k, 'track', 'TRK 4401 2207 9913'), M, H - M - 5.6 * u, iw, 2.8 * u, ink, { name: 'Tracking number', face: G.mono(700), align: 'center', lines: 1 });
  fin(c, k, 6000);
}

/* 6 */
/** Die-cut sticker sheet: five stickers (round, burst, pill, heart, rounded rect) with white cut borders on a tinted sheet. */
export function r5LblSheet(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(mix(pal.bg2, '#ffffff', 0.2));
  const words = parts(lab(k, 'words', 'Thank you|Handmade|Small batch|With love|Open me'));
  const sh = { c: alpha('#000000', 0.16), x: 0, y: 0.5 * u, blur: 1.2 * u };
  const cut = { c: '#ffffff', w: 1.4 * u };
  const A = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.35), pal.ink, mix(pal.accent2, pal.accent, 0.5)];
  // 1 big round (top-left)
  const D1 = W * 0.46;
  const x1 = 5 * u, y1 = 5 * u;
  c.circle(x1 + D1 / 2, y1 + D1 / 2, D1 / 2, A[0]!, 'Sticker round', { stroke: cut, shadow: sh });
  col(c, x1 + D1 * 0.15, D1 * 0.7, y1 + D1 * 0.18, y1 + D1 * 0.82, [
    { s: words[0], size: 7 * u, color: on(pal.onAccent, A[0]!, 4.6), face: hface(c, k, G.script()), name: 'Sticker 1 text', lines: 2, align: 'center' },
    { s: k.brand, size: 2.7 * u, color: on(pal.onAccent, A[0]!, 4.6), role: 'label', name: 'Sticker 1 brand', lines: 2, gap: 0.6, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  // 2 burst (top-right)
  const D2 = W * 0.4, x2 = W - D2 - 5 * u, y2 = 6 * u;
  const bc = on(A[1]!, '#ffffff', 1.2);
  c.path(x2, y2, D2, D2, burst(D2, D2, 16, 0.86), bc, 'Sticker burst', { stroke: cut, shadow: sh });
  const t2 = T(c, words[1], x2 + D2 * 0.18, 0, D2 * 0.64, 5 * u, contrast('#111111', bc) > contrast('#ffffff', bc) ? '#111111' : '#ffffff', { name: 'Sticker 2 text', face: G.black(), align: 'center', lines: 2, maxH: D2 * 0.5 });
  vc(t2, y2 + D2 / 2);
  // 3 pill (middle)
  const p3 = T(c, words[2], 0, 0, W * 0.7, 5 * u, '#ffffff', { name: 'Sticker 3 text', role: 'label', align: 'center', lines: 1 });
  c.hug(p3);
  const pw = p3.w + 8 * u, ph = p3.h + 5 * u, px = (W - pw) / 2 + 6 * u, py = H * 0.52;
  const pc = A[3]!;
  c.rect(px, py, pw, ph, pc, 'Sticker pill', { radius: ph / 2, stroke: cut, shadow: sh });
  p3.x = px + 4 * u; p3.y = py + 2.5 * u; p3.fill = { t: 'solid', c: on('#ffffff', pc, 4.6) }; c.front(p3);
  // 4 heart (bottom-left)
  const hw = W * 0.34, hh = hw * 0.92, hx = 7 * u, hy = H - hh - 6 * u;
  c.path(hx, hy, hw, hh, heartD(hw, hh), A[2]!, 'Sticker heart', { stroke: cut, shadow: sh });
  const t4 = T(c, words[3], hx + hw * 0.18, 0, hw * 0.64, 4.4 * u, on('#ffffff', A[2]!, 4.6), { name: 'Sticker 4 text', face: G.hand(), align: 'center', lines: 2, maxH: hh * 0.4 });
  vc(t4, hy + hh * 0.42);
  // 5 rounded rect (bottom-right)
  const rw = W * 0.42, rh = H * 0.24, rx = W - rw - 6 * u, ry = H - rh - 7 * u;
  c.rect(rx, ry, rw, rh, pal.surface, 'Sticker label', { radius: 3 * u, stroke: cut, shadow: sh });
  c.rect(rx + 1.8 * u, ry + 1.8 * u, rw - 3.6 * u, rh - 3.6 * u, { t: 'none' }, 'Sticker label rule', { radius: 2 * u, stroke: { c: A[4]!, w: 0.35 * u, dash: [1 * u, 0.7 * u] } });
  col(c, rx + 4 * u, rw - 8 * u, ry + 3 * u, ry + rh - 3 * u, [
    { s: words[4], size: 5 * u, color: on(pal.ink, pal.surface), face: c.fp.head, name: 'Sticker 5 text', lines: 2, align: 'center' },
    { s: k.web ?? k.handle, size: 2.7 * u, color: on(pal.muted, pal.surface), name: 'Sticker 5 web', lines: 1, gap: 0.6, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  fin(c, k, 6000);
}

/* 7 */
/** Jam jar lid: gingham cover top, oval label with fruit art, script name, batch + date. */
export function r5LblJam(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const gc = pal.accent;
  c.rect(0, 0, W, H, mix(gc, '#ffffff', 0.82), 'Gingham base');
  c.path(0, 0, W, H, stripesD(W, H, 12, true, 0.5), alpha(gc, 0.35), 'Gingham vertical');
  c.path(0, 0, W, H, stripesD(W, H, 12, false, 0.5), alpha(gc, 0.35), 'Gingham horizontal');
  const ow = W * 0.82, oh = H * 0.66, ox = (W - ow) / 2, oy = (H - oh) / 2;
  c.path(ox - 1.6 * u, oy - 1.6 * u, ow + 3.2 * u, oh + 3.2 * u, scallopDisc((ow + 3.2 * u) / 2, (oh + 3.2 * u) / 2, (ow + 3.2 * u) / 2, 24, 0.035).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${a} ${Math.round(Number(b) * (oh + 3.2 * u) / (ow + 3.2 * u) * 10) / 10}`), '#ffffff', 'Label scallop');
  c.ellipse(ox, oy, ow, oh, pal.surface, 'Label oval', { stroke: { c: alpha(gc, 0.7), w: 0.4 * u } });
  c.ellipse(ox + 2 * u, oy + 2 * u, ow - 4 * u, oh - 4 * u, { t: 'none' }, 'Label rule', { stroke: { c: alpha(gc, 0.5), w: 0.2 * u } });
  const fs = 12 * u;
  const [fruit, leaf] = fruitD(fs);
  const fcol = lab(k, 'fruit', pal.accent);
  c.path(W / 2 - fs / 2, oy + 3 * u, fs, fs, fruit, fcol, 'Fruit');
  c.path(W / 2 - fs / 2, oy + 3 * u, fs, fs, leaf, mix('#3f7d3a', pal.ink, 0.1), 'Fruit leaf');
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 4.6);
  col(c, ox + ow * 0.19, ow * 0.62, oy + 3 * u + fs, oy + oh - 7 * u, [
    { s: k.head, size: 10 * u, color: ink, face: hface(c, k, G.script()), name: 'Product name', lines: 2, align: 'center' },
    { s: k.sub, size: 3 * u, color: on(pal.muted, pal.surface), name: 'Description', lines: 2, gap: 0.4, align: 'center' },
    { s: [lab(k, 'batch'), k.date].filter(Boolean).join('  ·  '), size: 2.7 * u, color: acc, role: 'label', name: 'Batch and date', lines: 1, gap: 1.2, align: 'center' },
    { s: [k.brand, k.note].filter(Boolean).join('  ·  '), size: 2.7 * u, color: ink, role: 'label', name: 'Brand', lines: 1, gap: 0.8, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  fin(c, k, 6000);
}

/* 8 */
/** Coffee bag label: roast meter, tasting-note chips, origin / altitude / process rows, bean art. */
export function r5LblCoffee(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const M = 6 * u;
  c.rect(0, 0, W, 22 * u, pal.accent, 'Header');
  const hi = pal.onAccent;
  T(c, k.brand, M, 4 * u, W * 0.6, 3 * u, hi, { name: 'Brand', role: 'label', lines: 1, ls: 0.2 });
  const bs = 9 * u;
  for (let i = 0; i < 3; i++) c.path(W - M - bs - i * (bs * 0.8), 4 * u + (i % 2) * 3 * u, bs, bs * 1.3, beanD(bs, bs * 1.3, 0.5 - i * 0.4), alpha(hi, 0.85 - i * 0.2), `Bean ${i + 1}`);
  const nm = T(c, k.head, M, 9 * u, W * 0.62, 8 * u, hi, { name: 'Coffee name', face: hface(c, k, G.black()), lines: 1 });
  void nm;
  const ink = on(pal.ink, pal.surface), mu = on(pal.muted, pal.surface), acc = on(pal.accent, pal.surface, 4.6);
  let y = 22 * u + 5 * u;
  const rt = T(c, lab(k, 'roastword', 'Roast'), M, y, 20 * u, 2.8 * u, mu, { name: 'Roast label', role: 'label', lines: 1 });
  const lvl = Number(lab(k, 'roast', '3'));
  for (let i = 0; i < 5; i++) c.rect(M + 22 * u + i * 9.6 * u, y + 0.4 * u, 8.4 * u, rt.h - 0.8 * u, i < lvl ? pal.accent : alpha(pal.accent, 0.18), `Roast step ${i + 1}`, { radius: 0.8 * u });
  const rl = T(c, lab(k, 'roastname', 'Medium'), M + 22 * u + 5 * 9.6 * u + 2 * u, y, W - M - (M + 22 * u + 5 * 9.6 * u + 2 * u), 2.8 * u, ink, { name: 'Roast name', role: 'label', lines: 1 });
  void rl;
  y += rt.h + 4 * u;
  const notes = parts(lab(k, 'notes'));
  let x = M;
  const chips: Obj[] = [];
  for (const nt of notes.slice(0, 4)) {
    const [r, t] = pill(c, nt, { x, y, size: 3 * u, bg: mix(pal.accent2, pal.surface, 0.55), color: on(pal.ink, mix(pal.accent2, pal.surface, 0.55), 4.6), name: 'Tasting note', role: 'body' });
    if (r.x + r.w > W - M) { r.x = M; t.x = M + 2.7 * u; r.y += r.h + 1.2 * u; t.y += r.h + 1.2 * u; y = r.y; }
    x = r.x + r.w + 1.2 * u; chips.push(r, t);
  }
  y = Math.max(...chips.map((o) => o.y + o.h), y) + 4 * u;
  const rowsKV = parts(lab(k, 'facts', 'Origin:Huila, Colombia|Altitude:1,700 m|Process:Washed')).map((r) => r.split(':'));
  const rh = 7 * u;
  rowsKV.forEach(([a, b], i) => {
    const yy = y + i * rh;
    c.rect(M, yy + rh - 0.1 * u, W - 2 * M, Math.max(1.5, 0.12 * u), alpha(pal.ink, 0.18), `Fact rule ${i + 1}`);
    kv(c, a ?? '', b ?? '', M, yy + 1.4 * u, W - 2 * M, 3.4 * u, ink, mu, { name: `Fact ${i + 1}` });
  });
  y += rowsKV.length * rh + 3 * u;
  const foot = col(c, M, W - 2 * M, y, H - M, [
    { s: k.sub, size: 3 * u, color: mu, name: 'Description', lines: 3 },
    { s: [k.note, k.date].filter(Boolean).join('   ·   '), size: 3.2 * u, color: acc, role: 'label', name: 'Weight and date', lines: 1, gap: 1.4 },
  ], { anchor: 'bottom' });
  void foot;
  fin(c, k, 6000);
}

void shift; void rrect; void disc; void ringD; void starPts; void IC;
