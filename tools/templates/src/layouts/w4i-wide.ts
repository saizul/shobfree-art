/** W4-I wide and print campaign pieces: event covers, web banners, email headers, coupons, posters, flyers. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/* 51. Event cover (wide): ticket-stub date block on the left, title centre, live/webinar badge, photo strip right. */
export function i4EventCover(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const pw = W * 0.3;
  if (!c.photoBg(W - pw, 0, pw, H, k.labels?.photo)) K.ph(c, W - pw, 0, pw, H, 'none', k.labels?.photo);
  c.path(W - pw - 1, 0, 12 * u, H, K.poly([[0, 0], [12 * u, 0], [0, H]]), pal.bg, 'Photo edge');
  const sw = 34 * u, sx = M, sy = M, sh = H - 2 * M;
  c.path(sx, sy, sw, sh, K.poly([[0, 0], [sw, 0], [sw, sh], [0, sh]]), pal.accent, 'Date stub', { radius: 2 * u });
  const [mon, day, wd] = (k.date ?? 'JUN|12|THU').split('|');
  K.lines(c, sx + 2 * u, sw - 4 * u, sy + 2 * u, sy + sh - 2 * u, [
    { s: mon, size: 4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Month' },
    { s: day, size: 24 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Day', lineH: 0.95 },
    { s: wd, size: 3.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Weekday' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center' });
  const tx = sx + sw + 7 * u, tw = W - pw - tx - 8 * u;
  K.lines(c, tx, tw, M, H - M, [
    { s: k.kicker, size: 3.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 14 * u, role: 'head', color: pal.ink, lines: 2, name: 'Event title' },
    { s: [k.time, k.place].filter(Boolean).join('  ·  '), size: 3.6 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'middle', gap: 2 * u, extra: () => [K.cta(c, k.cta, tx, 0, 3.2 * u, pal.ink, pal.bg)] });
}

/* 52. Deal web banner: offer block, countdown pills, product photo in a circle, CTA. */
export function i4BannerDeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(100, pal.bg, pal.bg2));
  c.path(W * 0.62, -H * 0.2, H * 1.4, H * 1.4, K.ringD(H * 0.7, H * 0.7, H * 0.7, 4 * u), withAlpha(pal.accent2, 0.35), 'Ring');
  const R = H * 0.36, cx = W - M - R - 4 * u, cy = H / 2;
  K.ph(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k.labels?.photo);
  if (k.off) {
    const br = 11 * u;
    c.path(cx - R - br * 0.4, cy - R - br * 0.2, 2 * br, 2 * br, K.sealD(2 * br, 2 * br, 20, 0.88), pal.accent, 'Offer badge', { rot: -10 });
    K.lines(c, cx - R - br * 0.4 + br * 0.3, br * 1.4, cy - R - br * 0.2 + br * 0.4, cy - R - br * 0.2 + br * 1.6, [{ s: k.off, size: br * 0.55, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.9 }], { anchor: 'middle', align: 'center' });
  }
  const tw = cx - R - M - 14 * u;
  const parts = (k.labels?.timer ?? '').split('|').filter(Boolean);
  K.lines(c, M, tw, M, H - M, [
    { s: k.kicker, size: 3.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 13 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 4 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'middle', gap: 1.8 * u, extra: () => {
    const row = [];
    let x = M;
    for (const p of parts) { const ch = K.chip(c, p, x, 0, 3 * u, pal.ink, pal.bg, 'left', 'Timer'); row.push(...ch); x = ch[0]!.x + ch[0]!.w + 1.4 * u; }
    if (k.cta) { const ch = K.cta(c, k.cta, x + (parts.length ? 2 * u : 0), 0, 3 * u, pal.accent, pal.onAccent); row.push(...ch); }
    return row.length ? [row] : [];
  } });
}

/* 53. Campaign email header (1200×400): split offer slab with diagonal edge, icon row, code chip. */
export function i4MailDeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const sx = W * 0.62;
  c.path(sx, 0, W - sx, H, K.poly([[10 * u, 0], [W - sx, 0], [W - sx, H], [0, H]]), pal.accent, 'Offer slab');
  c.path(sx - 6 * u, 0, 12 * u, H, K.poly([[10 * u, 0], [12 * u, 0], [2 * u, H], [0, H]]), pal.accent2, 'Accent stripe');
  K.lines(c, sx + 12 * u, W - sx - 16 * u, M, H - M, [
    { s: k.off, size: 34 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Offer', lineH: 0.92 },
    { s: k.note, size: 4.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Code' },
  ], { anchor: 'middle', gap: 1.4 * u, align: 'center' });
  const icons = (k.icons ?? []).slice(0, 4);
  K.lines(c, M, sx - M - 6 * u, M, H - M, [
    { s: k.brand, size: 3.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.head, size: 18 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.date, size: 4.4 * u, color: pal.muted, lines: 1, name: 'Dates' },
  ], { anchor: 'middle', gap: 2.4 * u, extra: () => (icons.length ? [icons.map((ic, i) => c.icon(ic, M + i * 14 * u, 0, 10 * u, pal.accent, 'Category icon'))] : []) });
}

/* 54. BOGO / reward coupon (print): perforated stub with code + barcode, big offer, terms. */
export function i4CouponBogo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg2);
  const cx = M, cy = M, cw = W - 2 * M, ch = H - 2 * M, stub = cw * 0.28;
  const nr = 4 * u;
  const body = `M0 0H${cw - stub - nr}A${nr} ${nr} 0 0 0 ${cw - stub + nr} 0H${cw}V${ch}H${cw - stub + nr}A${nr} ${nr} 0 0 0 ${cw - stub - nr} ${ch}H0Z`;
  c.path(cx, cy, cw, ch, body, pal.bg, 'Coupon', { shadow: K.soft(c, 0.15, 0.6, 2) });
  c.rect(cx, cy, cw - stub - nr, ch, pal.accent, 'Coupon panel');
  for (let y = cy + nr * 1.6; y < cy + ch - nr * 1.6; y += 3 * u) c.rect(cx + cw - stub - 0.2 * u, y, 0.4 * u, 1.6 * u, withAlpha(pal.ink, 0.4), 'Perforation');
  const pw = cw - stub - nr - 8 * u;
  K.lines(c, cx + 5 * u, pw, cy + 4 * u, cy + ch - 4 * u, [
    { s: k.brand, size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: k.off, size: 16 * u, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.92 },
    { s: k.head, size: 4.6 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.6 * u, color: pal.onAccent, lines: 3, name: 'Terms' },
  ], { anchor: 'middle', gap: 1.4 * u });
  const sxx = cx + cw - stub + 4 * u, sw = stub - 8 * u;
  K.lines(c, sxx, sw, cy + 4 * u, cy + ch - 4 * u, [
    { s: k.labels?.code ?? 'CODE', size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Code label' },
    { s: k.note, size: 4.4 * u, role: 'num', color: pal.ink, lines: 2, name: 'Code' },
  ], { anchor: 'middle', gap: 1.4 * u, align: 'center', extra: () => [c.path(sxx + sw * 0.1, 0, sw * 0.8, 9 * u, K.barsD(sw * 0.8, 9 * u, Array.from({ length: 22 }, (_, i) => (i % 3 ? 1 : 0.85)), 0.6), pal.ink, 'Barcode')] });
}

/* 55. Grand opening poster (print): striped shop awning across the top, storefront window, big title, details grid. */
export function i4PosterOpening(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const ah = H * 0.12;
  const [a, b] = K.awningD(W, ah, 8);
  c.path(0, 0, W, ah, a, pal.accent, 'Awning stripes A');
  c.path(0, 0, W, ah, b, '#ffffff', 'Awning stripes B', { stroke: { c: withAlpha(pal.accent, 0.3), w: 0.2 * u } });
  c.path(0, ah * 1.05, W, H * 0.04, K.confettiD(W, H * 0.04, 30, 1.2 * u, c.r), pal.accent2, 'Confetti');
  const wy = ah + 10 * u, ww = W - 2 * M, wh = H * 0.32;
  c.rect(M, wy, ww, wh, pal.ink, 'Window frame', { radius: 1.6 * u });
  K.ph(c, M + 1.6 * u, wy + 1.6 * u, ww - 3.2 * u, wh - 3.2 * u, 'none', k.labels?.photo);
  c.rect(M + ww / 2 - 0.8 * u, wy, 1.6 * u, wh, pal.ink, 'Window mullion');
  const sg = 24 * u;
  c.rect(M + ww / 2 - sg / 2, wy + wh * 0.3 + sg * 0.12, sg, sg * 0.48, pal.surface, 'Open sign', { radius: 1 * u, rot: -3 });
  const ot = c.text(k.labels?.sign ?? 'OPEN', { x: M + ww / 2 - sg / 2, y: wy + wh * 0.3 + sg * 0.16, w: sg, size: sg * 0.26, role: 'label', name: 'Open sign text', color: K.best(pal.surface, pal.accent, pal.ink), align: 'center', maxLines: 1 });
  ot.rot = -3;
  const rowsI = [k.date && ['ph:calendar-fill', k.date], k.time && ['ph:clock-fill', k.time], k.place && ['ph:map-pin-fill', k.place]].filter(Boolean) as [string, string][];
  K.lines(c, M, W - 2 * M, wy + wh + 6 * u, H - M, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.95 },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Details' },
  ], { anchor: 'middle', gap: 2 * u, align: 'center', extra: () => [
    rowsI.map(([ic, tx], i) => {
      const cw = (W - 2 * M) / rowsI.length, x = M + i * cw;
      return [c.icon(ic, x + cw / 2 - 2.6 * u, 0, 5.2 * u, pal.accent, 'Detail icon'), c.text(tx, { x: x + 1 * u, y: 6.6 * u, w: cw - 2 * u, size: 3 * u, role: 'head', name: 'Event detail', color: pal.ink, align: 'center', maxLines: 2 })];
    }).flat(),
    K.cta(c, k.cta, W / 2, 0, 3 * u, pal.ink, pal.bg, 'center'),
  ] });
}

/* 56. Back-to-school flyer (print): pencil border, supply columns with prices, tear-off contact tabs. items: "Item|$2" */
export function i4FlyerSchool(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  // pencil border top
  const pl = W - 2 * M, ph = 3.6 * u;
  const [pb, pt, plead, pe] = K.pencilD(pl, ph);
  c.path(M, M, pl, ph, pb, '#f2b705', 'Pencil body');
  c.path(M, M, pl, ph, pt, '#f3d9b1', 'Pencil wood');
  c.path(M, M, pl, ph, plead, '#333333', 'Pencil lead');
  c.path(M, M, pl, ph, pe, '#e88a9a', 'Eraser');
  const tabH = H * 0.12;
  const top = K.lines(c, M, W - 2 * M, M + 9 * u, H * 0.36, [
    { s: k.brand, size: 2.8 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 3.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.95 },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'top', gap: 1.6 * u });
  const items = K.rows(k).slice(0, 10), cols = 2, rowsN = Math.ceil(items.length / cols);
  const y0 = top.bottom + 6 * u, y1 = H - tabH - 12 * u, cw = (W - 2 * M - 4 * u) / cols, rh = Math.min(12 * u, (y1 - y0) / Math.max(1, rowsN));
  c.rect(M, y0 - 2 * u, W - 2 * M, rh * rowsN + 4 * u, pal.surface, 'Price panel', { radius: 2 * u });
  items.forEach(([n, p], i) => {
    const x = M + 3 * u + (i % cols) * (cw + 4 * u) - (i % cols ? 3 * u : 0), y = y0 + Math.floor(i / cols) * rh;
    c.text(n ?? '', { x, y, w: cw * 0.7, size: 3.8 * u, name: 'Supply', color: pal.ink, maxLines: 1 });
    c.text(p ?? '', { x: x + cw * 0.7, y, w: cw * 0.3 - 4 * u, size: 3.8 * u, role: 'num', name: 'Price', color: K.best(pal.surface, pal.accent, pal.ink), align: 'right', maxLines: 1 });
  });
  if (k.off) K.chip(c, k.off, W / 2, y0 + rh * rowsN + 5 * u, 3.6 * u, pal.accent, pal.onAccent, 'center', 'Offer');
  // tear-off tabs
  const n = 6, tw = (W - 2 * M) / n, ty = H - M - tabH;
  for (let i = 0; i <= n; i++) c.rect(M + i * tw - 0.15 * u, ty, 0.3 * u, tabH, withAlpha(pal.ink, 0.35), 'Tab cut');
  c.rect(M, ty - 0.15 * u, W - 2 * M, 0.3 * u, withAlpha(pal.ink, 0.35), 'Tab line');
  for (let i = 0; i < n; i++) {
    const t = c.text(k.phone ?? k.web ?? '', { x: 0, y: 0, w: tabH - 2 * u, size: 2.4 * u, name: 'Tab text', color: pal.ink, maxLines: 1, align: 'center' });
    t.rot = -90; t.x = M + i * tw + tw / 2 - t.w / 2; t.y = ty + tabH / 2 - t.h / 2;
    c.overlapOk.add(t.id);
  }
}
