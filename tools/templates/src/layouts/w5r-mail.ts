/**
 * W5-R e-mail headers (1200x400). Six compositions: product row, sale countdown with slanted stripe block,
 * welcome envelope, order-status progress, seasonal layered landscape, promo-code ticket. Static.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { T, col, G, hface, mix, alpha, on, pp, lab, parts, frame, fin, slashes, confettiD, envD, vc, IC, dashH, dashV, waveTop, leafPts, sparkles } from './w5r-kit.ts';
import { pill } from './common.ts';

/* 1 */
/** Product row: copy + CTA on the left, three product frames with price chips on the right. */
export function r5MailShelf(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(W * 0.44, 0, W * 0.56, H, pal.bg2, 'Shelf panel');
  const M = 8 * u;
  col(c, M, W * 0.36, M, H - M, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 11 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.4 },
    (kk: number) => k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3.8 * u * kk, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : [],
  ], { anchor: 'middle', gap: 3 });
  const items = parts(lab(k, 'items', 'Item:$10|Item:$12|Item:$14')).map((s) => s.split(':'));
  const hints = parts(lab(k, 'photos'));
  const x0 = W * 0.47, gw = W * 0.5, g = 3 * u, fw = (gw - 2 * g) / 3, fh = H - 2 * M - 4 * u;
  for (let i = 0; i < 3; i++) {
    const x = x0 + i * (fw + g);
    frame(c, x, M, fw, fh, 'rect', hints[i] || undefined, { radius: 2 * u, name: `Product ${i + 1}` });
    const it = items[i % items.length]!;
    const [r, t] = pill(c, it[1] ?? '', { x: x + fw / 2, y: M + fh - 11 * u, size: 3.8 * u, bg: pal.surface, color: on(pal.ink, pal.surface), anchor: 'center', name: `Price ${i + 1}`, role: 'label' });
    void r; void t;
    T(c, it[0], x, M + fh + 1 * u, fw, 3.5 * u, on(pal.ink, pal.bg2), { name: `Name ${i + 1}`, align: 'center', lines: 1 });
  }
  fin(c, k, 6000);
}

/* 2 */
/** Sale countdown: slanted stripe block with the discount, headline, DD/HH/MM tiles and a code chip. */
export function r5MailTicker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.ink, ink = pal.dark ? pal.ink : pal.bg;
  c.bg(bg);
  const bw = W * 0.34;
  c.path(0, 0, bw + H * 0.3, H, pp([[0, 0], [bw + H * 0.3, 0], [bw, H], [0, H]]), pal.accent, 'Discount block');
  c.path(bw - 4 * u, 0, H * 0.36, H, slashes(H * 0.36, H, 8, 0.4), alpha(pal.accent2, 0.9), 'Stripes');
  const off = T(c, k.off, 6 * u, 0, bw - 10 * u, 30 * u, pal.onAccent, { name: 'Discount', face: G.black(), lines: 1, maxH: H * 0.5 });
  const ol = T(c, lab(k, 'offword', 'off everything'), 6 * u, 0, bw - 10 * u, 4 * u, pal.onAccent, { name: 'Off label', role: 'label', lines: 1 });
  off.y = (H - off.h - ol.h) / 2; ol.y = off.y + off.h;
  const tx = bw + H * 0.36 + 4 * u, tw = W - tx - 8 * u;
  const res = col(c, tx, tw * 0.58, 8 * u, H - 8 * u, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent2, bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 10 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: lab(k, 'code') ? `Code ${lab(k, 'code')}` : '', size: 3.8 * u, color: ink, face: G.mono(700), name: 'Code', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
  void res;
  const tiles = parts(lab(k, 'count', '02:14:38')).slice(0, 3);
  const words = ['Days', 'Hrs', 'Min'];
  const ts = 20 * u, tg = 2.4 * u, txx = W - 8 * u - tiles.length * ts - (tiles.length - 1) * tg, ty = (H - ts * 1.25) / 2;
  tiles.forEach((v, i) => {
    const x = txx + i * (ts + tg);
    c.rect(x, ty, ts, ts, mix(bg, '#ffffff', 0.12), `Tile ${i + 1}`, { radius: 2 * u });
    const n = T(c, v, x, 0, ts, 10 * u, ink, { name: `Tile value ${i + 1}`, face: G.mono(700), align: 'center', lines: 1 });
    vc(n, ty + ts / 2);
    T(c, words[i], x, ty + ts + 1 * u, ts, 3.5 * u, mix(ink, bg, 0.2), { name: `Tile label ${i + 1}`, role: 'label', align: 'center', lines: 1 });
  });
  fin(c, k, 6000);
}

/* 3 */
/** Welcome envelope: open envelope with a card rising out, confetti; welcome copy + perk on the right. */
export function r5MailWelcome(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ew = W * 0.26, eh = ew * 0.62, ex = W * 0.08, ey = H - eh - 6 * u;
  c.path(ex - 6 * u, 4 * u, ew + 12 * u, H * 0.6, confettiD(ew + 12 * u, H * 0.6, c.r, 26, 2.2 * u), alpha(pal.accent2, 0.9), 'Confetti');
  const [body] = envD(ew, eh);
  c.path(ex, ey, ew, eh, body, mix(pal.accent, '#000000', 0.15), 'Envelope back');
  const cw = ew * 0.84, ch = eh * 1.05, cx = ex + (ew - cw) / 2, cy = ey - ch * 0.52;
  c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 1.4 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 1.6 * u } });
  const cl = T(c, lab(k, 'cardword', 'Hello!'), cx, cy + 3 * u, cw, 9 * u, on(pal.accent, pal.surface, 3.2), { name: 'Card word', face: G.script(), align: 'center', lines: 1 });
  void cl;
  c.path(ex, ey, ew, eh, pp([[0, eh * 0.28], [ew * 0.5, eh * 0.6], [ew, eh * 0.28], [ew, eh], [0, eh]]), pal.accent, 'Envelope pocket');
  const tx = W * 0.42, tw = W - tx - 8 * u;
  col(c, tx, tw, 8 * u, H - 8 * u, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 11 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: 4 * u, color: pal.muted, name: 'Details', lines: 2, gap: 1.4 },
    (kk: number) => lab(k, 'code') ? pill(c, `${lab(k, 'codeword', 'Your code')}: ${lab(k, 'code')}`, { x: tx, y: 0, size: 3.6 * u * kk, bg: mix(pal.accent, pal.bg, 0.85), color: on(pal.accent, mix(pal.accent, pal.bg, 0.85), 4.6), name: 'Code', role: 'label', radius: 1 * u }) : [],
  ], { anchor: 'middle', gap: 2.4 });
  fin(c, k, 6000);
}

/* 4 */
/** Order status: headline + order number, four-step progress track with the current step highlighted (truck). */
export function r5MailOrder(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const M = 8 * u;
  const top = col(c, M, W - 2 * M, M, H * 0.46, [
    { s: [k.brand, lab(k, 'order')].filter(Boolean).join('   ·   '), size: 3.6 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Order line', lines: 1, align: 'center' },
    { s: k.head, size: 10 * u, color: on(pal.ink, pal.surface), face: hface(c, k), name: 'Headline', lines: 1, gap: 1, align: 'center' },
  ], { anchor: 'top', align: 'center' });
  const steps = parts(lab(k, 'steps', 'Ordered|Packed|Shipped|Delivered'));
  const cur = Number(lab(k, 'step', '3')) - 1;
  const ty = (top.bottom + H - M - 6 * u) / 2 - 4 * u;
  const x0 = W * 0.14, x1 = W * 0.86, sp = (x1 - x0) / (steps.length - 1);
  c.rect(x0, ty - 0.6 * u, x1 - x0, 1.2 * u, alpha(pal.ink, 0.12), 'Track');
  c.rect(x0, ty - 0.6 * u, sp * cur, 1.2 * u, pal.accent, 'Track done');
  steps.forEach((s, i) => {
    const x = x0 + i * sp, done = i <= cur, now = i === cur;
    const r = now ? 7 * u : 3.4 * u;
    c.circle(x, ty, r, done ? pal.accent : pal.surface, `Step dot ${i + 1}`, { stroke: { c: done ? pal.accent : alpha(pal.ink, 0.3), w: 0.6 * u } });
    if (now) c.icon(lab(k, 'icon', IC.truck), x - r * 0.6, ty - r * 0.6, r * 1.2, pal.onAccent, 'Current step icon');
    T(c, s, x - sp / 2, ty + 9 * u, sp, 4.4 * u, done ? on(pal.ink, pal.surface) : on(pal.muted, pal.surface), { name: `Step ${i + 1}`, role: now ? 'label' : 'body', align: 'center', lines: 1 });
  });
  if (k.sub) T(c, k.sub, M, H - M - 3.6 * u, W - 2 * M, 3.5 * u, on(pal.muted, pal.surface), { name: 'Details', align: 'center', lines: 1 });
  fin(c, k, 6000);
}

/* 5 */
/** Seasonal landscape: layered wavy hills, leaves or sparkles, centred headline on a soft sky. */
export function r5MailSeason(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: mix(pal.bg, '#ffffff', 0.3) }, { o: 1, c: pal.bg2 }] });
  const L = [mix(pal.accent2, pal.bg, 0.45), mix(pal.accent, pal.bg, 0.45), pal.accent];
  L.forEach((cc, i) => c.path(0, H * (0.58 + i * 0.12), W, H * (0.42 - i * 0.12), waveTop(W, H * (0.42 - i * 0.12), 4 * u, 2 + i, i * 1.7), cc, `Hill ${i + 1}`));
  const kind = lab(k, 'deco', 'leaves');
  if (kind === 'leaves') {
    let d = '';
    for (let i = 0; i < 14; i++) { const x = c.r() * W, y = c.r() * H * 0.5, a = c.r() * 6; d += pp(leafPts(x, y, a, 6 * u, 2.6 * u)); }
    c.path(0, 0, W, H, d, alpha(pal.accent, 0.5), 'Leaves');
  } else c.path(0, 0, W, H * 0.55, sparkles(W, H * 0.55, c.r, 18, 1.6 * u, 4 * u), alpha(pal.accent2, 0.9), 'Sparkles');
  const panelW = W * 0.56, px = (W - panelW) / 2;
  c.rect(px, 7 * u, panelW, H * 0.56, alpha(pal.surface, 0.9), 'Copy panel', { radius: 3 * u });
  col(c, px + 6 * u, panelW - 12 * u, 9 * u, 7 * u + H * 0.56 - 2 * u, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.2 },
    { s: k.head, size: 11 * u, color: on(pal.ink, pal.surface), face: hface(c, k, G.playI()), name: 'Headline', lines: 1, gap: 0.6, align: 'center' },
    { s: k.sub, size: 3.8 * u, color: on(pal.muted, pal.surface), name: 'Details', lines: 1, gap: 0.6, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  fin(c, k, 6000);
}

/* 6 */
/** Promo code ticket: value on the left, dashed code box with scissors, expiry on the right. */
export function r5MailCode(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const M = 6 * u;
  const tw = W - 2 * M, th = H - 2 * M;
  c.rect(M, M, tw, th, pal.surface, 'Ticket', { radius: 3 * u, shadow: { c: alpha('#000000', 0.08), x: 0, y: 0.6 * u, blur: 2 * u } });
  const sx = M + tw * 0.32;
  c.path(sx, M + 3 * u, 0.6 * u, th - 6 * u, dashV(th - 6 * u, 0.6 * u, 2 * u, 1.4 * u), alpha(pal.ink, 0.3), 'Perforation');
  c.circle(sx + 0.3 * u, M, 3 * u, pal.bg2, 'Notch top');
  c.circle(sx + 0.3 * u, M + th, 3 * u, pal.bg2, 'Notch bottom');
  col(c, M + 6 * u, tw * 0.32 - 12 * u, M + 4 * u, M + th - 4 * u, [
    { s: k.off, size: 26 * u, color: on(pal.accent, pal.surface, 3.2), face: G.black(), name: 'Value', lines: 1 },
    { s: lab(k, 'offword', 'off your order'), size: 3.8 * u, color: on(pal.ink, pal.surface), role: 'label', name: 'Off label', lines: 2, gap: 0.6 },
  ], { anchor: 'middle' });
  const mx = sx + 7 * u, mw = W - M - 7 * u - mx;
  const res = col(c, mx, mw * 0.56, M + 4 * u, M + th - 4 * u, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: on(pal.ink, pal.surface), face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: [k.brand, k.date].filter(Boolean).join('  ·  '), size: 3.5 * u, color: on(pal.muted, pal.surface), name: 'Details', lines: 1, gap: 1.4 },
  ], { anchor: 'middle' });
  void res;
  const bw = mw * 0.4, bh = 20 * u, bx = W - M - 7 * u - bw, by = (H - bh) / 2;
  c.rect(bx, by, bw, bh, mix(pal.accent, pal.surface, 0.9), 'Code box', { radius: 2 * u, stroke: { c: pal.accent, w: 0.6 * u, dash: [2 * u, 1.2 * u] } });
  c.icon(IC.scissors, bx - 3 * u, by - 3 * u, 6 * u, pal.accent, 'Scissors');
  const cl = T(c, lab(k, 'codeword', 'Use code'), bx, by + 2.4 * u, bw, 3.5 * u, on(pal.muted, mix(pal.accent, pal.surface, 0.9)), { name: 'Code label', role: 'label', align: 'center', lines: 1 });
  const cd = T(c, lab(k, 'code'), bx + 2 * u, cl.y + cl.h + 1 * u, bw - 4 * u, 8 * u, on(pal.accent, mix(pal.accent, pal.surface, 0.9), 4.6), { name: 'Code', face: G.mono(700), align: 'center', lines: 1 });
  void cd;
  fin(c, k, 6000);
}

void dashH; void (null as unknown as Obj);
