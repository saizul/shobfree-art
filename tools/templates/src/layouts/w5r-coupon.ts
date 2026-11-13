/**
 * W5-R coupons & vouchers (postcard 6x4 in, DL 220x110 mm). Seven compositions: scratch panel, QR redeem, postage
 * stamp, banknote-style voucher, three-column checklist + calendar tab, frosted card on photo, raffle double ticket.
 * Static print designs (labels.still set by the pack).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, col, G, hface, mix, alpha, on, pp, hole, rrect, disc, ellPts, lab, parts, photoIn, fin, sparkles, qr, stampEdge, rosette, guillocheBand,
  dashH, dashV, checkD, vc, hc, barcodeD, waveLine, scallopDisc, IC, read, contrast,
} from './w5r-kit.ts';
import { pill } from './common.ts';

/** Dashed cut line rectangle (four dashed strokes) inset i from the page edge, plus a scissors icon. */
function cutBorder(c: Ctx, i: number, col_: string, scissors = true) {
  const { W, H, u } = c;
  const t = 0.25 * u, d = 1.4 * u, g = 1 * u;
  c.path(i, i, W - 2 * i, t, dashH(W - 2 * i, t, d, g), col_, 'Cut line top');
  c.path(i, H - i - t, W - 2 * i, t, dashH(W - 2 * i, t, d, g), col_, 'Cut line bottom');
  c.path(i, i, t, H - 2 * i, dashV(H - 2 * i, t, d, g), col_, 'Cut line left');
  c.path(W - i - t, i, t, H - 2 * i, dashV(H - 2 * i, t, d, g), col_, 'Cut line right');
  if (scissors) { c.rect(i + 3 * u, i - 2 * u, 5 * u, 4 * u, c.page.bg.t === 'solid' ? c.page.bg.c : '#ffffff', 'Scissors gap'); c.icon(IC.scissors, i + 3.5 * u, i - 2 * u, 4 * u, col_, 'Scissors'); }
}
const code = (k: Copy) => lab(k, 'code');
/** Terms line (fine print). */
const terms = (c: Ctx, k: Copy, x: number, y: number, w: number, color: string, align: 'left' | 'center' | 'right' = 'left', lines = 2) =>
  k.note ? T(c, k.note, x, y, w, 2.7 * c.u, color, { name: 'Terms', lines, align }) : null;

/* 1 */
/** Scratch panel: offer on the left, metallic "scratch to reveal" panel + revealed code on the right. */
export function r5CpnScratch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const M = 6 * u;
  c.rect(0, 0, W * 0.6, H, pal.bg, 'Offer panel');
  cutBorder(c, 3 * u, alpha(pal.ink, 0.45));
  col(c, M + 2 * u, W * 0.6 - 2 * M, M + 2 * u, H - M - 2 * u, [
    { s: k.brand, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Brand', lines: 1 },
    { s: k.off, size: 26 * u, color: on(pal.ink, pal.bg), face: hface(c, k, G.black()), name: 'Value', lines: 1, gap: 1 },
    { s: k.head, size: 5.6 * u, color: on(pal.ink, pal.bg), face: c.fp.head, name: 'Headline', lines: 2, gap: 0.6 },
    { s: k.note, size: 2.7 * u, color: on(pal.muted, pal.bg), name: 'Terms', lines: 2, gap: 2 },
  ], { anchor: 'middle' });
  const px = W * 0.64, pw = W * 0.36 - M - 2 * u;
  const py = H * 0.16, ph = H * 0.36;
  c.rect(px, py, pw, ph, { t: 'linear', angle: 135, stops: [{ o: 0, c: '#d9dde2' }, { o: 0.45, c: '#f4f6f8' }, { o: 0.55, c: '#c4c9cf' }, { o: 1, c: '#e9ecef' }] }, 'Scratch panel', { radius: 2 * u });
  c.path(px, py, pw, ph, sparkles(pw, ph, c.r, 9, 1.2 * u, 3 * u), alpha('#ffffff', 0.9), 'Scratch sparkles');
  const st = T(c, lab(k, 'scratch', 'Scratch to reveal'), px + 2 * u, 0, pw - 4 * u, 3 * u, '#2b2f36', { name: 'Scratch label', role: 'label', align: 'center', lines: 2 });
  vc(st, py + ph / 2);
  c.path(px + pw * 0.08, py + ph - 3 * u, pw * 0.84, 1.6 * u, waveLine(pw * 0.84, 1.6 * u, 6, 0.5 * u), alpha('#2b2f36', 0.35), 'Scratch mark');
  const cl = T(c, lab(k, 'codelabel', 'Your code'), px, py + ph + 4 * u, pw, 2.7 * u, on(pal.muted, pal.surface), { name: 'Code label', role: 'label', align: 'center', lines: 1 });
  const cb = c.rect(px, cl.y + cl.h + 1.4 * u, pw, 9 * u, { t: 'none' }, 'Code box', { radius: 1.4 * u, stroke: { c: pal.accent, w: 0.35 * u, dash: [1.2 * u, 0.8 * u] } });
  const ct = T(c, code(k), px, 0, pw, 4.6 * u, on(pal.accent, pal.surface, 4.6), { name: 'Code', face: G.mono(700), align: 'center', lines: 1 });
  vc(ct, cb.y + cb.h / 2);
  if (k.date) T(c, k.date, px, cb.y + cb.h + 2.4 * u, pw, 2.7 * u, on(pal.ink, pal.surface), { name: 'Expiry', align: 'center', lines: 1 });
  fin(c, k, 6000);
}

/* 2 */
/** QR redeem: accent value block, offer copy in the middle, QR placeholder + "scan at the till" on the right. */
export function r5CpnQR(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 6 * u;
  const vb = W * 0.3;
  c.rect(0, 0, vb, H, pal.accent, 'Value block');
  c.path(vb - 2 * u, 0, 4 * u, H, Array.from({ length: Math.ceil(H / (3 * u)) }, (_, i) => disc(2 * u, i * 3 * u + 1.5 * u, 0.9 * u, 12)).join(''), pal.bg, 'Perforation');
  const vres = col(c, M * 0.8, vb - 1.6 * M, M, H - M, [
    { s: lab(k, 'save', 'Save'), size: 3.4 * u, color: pal.onAccent, role: 'label', name: 'Save label', lines: 1, align: 'center' },
    { s: k.off, size: 18 * u, color: pal.onAccent, face: G.black(), name: 'Value', lines: 2, gap: 0.6, align: 'center' },
    { s: k.date, size: 2.8 * u, color: pal.onAccent, name: 'Expiry', lines: 2, gap: 1.6, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  void vres;
  const qs = Math.min(H * 0.46, W * 0.2);
  const qx = W - M - qs, qy = (H - qs) / 2 - 3 * u;
  c.rect(qx - 2 * u, qy - 2 * u, qs + 4 * u, qs + 4 * u, pal.surface, 'QR card', { radius: 2 * u, stroke: { c: alpha(pal.ink, 0.15), w: 0.25 * u } });
  qr(c, qx, qy, qs);
  T(c, lab(k, 'scan', 'Scan at the till'), qx - 3 * u, qy + qs + 3.4 * u, qs + 6 * u, 2.7 * u, on(pal.ink, pal.bg), { name: 'Scan label', role: 'label', align: 'center', lines: 2 });
  const mx = vb + 5 * u, mw = qx - 6 * u - mx;
  col(c, mx, mw, M, H - M, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.2 * u, color: pal.muted, name: 'Details', lines: 3, gap: 1.4 },
    { s: code(k) ? `${lab(k, 'codeword', 'Code')}  ${code(k)}` : '', size: 3.2 * u, color: pal.ink, face: G.mono(700), name: 'Code', lines: 1, gap: 2 },
    { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 2.7 * u, color: pal.muted, role: 'label', name: 'Brand', lines: 2, gap: 2.4 },
    { s: k.note, size: 2.7 * u, color: pal.muted, name: 'Terms', lines: 2, gap: 0.8 },
  ], { anchor: 'middle' });
  fin(c, k, 6000);
}

/* 3 */
/** Postage stamp: perforated stamp on a paper ground, inner frame, round postmark with wavy cancel lines. */
export function r5CpnStamp(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const sx = 5 * u, sy = 5 * u, sw = W - 10 * u, sh = H - 10 * u;
  c.path(sx + 0.8 * u, sy + 1 * u, sw, sh, stampEdge(sw, sh, 1.2 * u, 3.6 * u), alpha('#000000', 0.12), 'Stamp shadow');
  c.path(sx, sy, sw, sh, stampEdge(sw, sh, 1.2 * u, 3.6 * u), pal.surface, 'Stamp');
  const ix = sx + 4 * u, iy = sy + 4 * u, iw = sw - 8 * u, ih = sh - 8 * u;
  c.rect(ix, iy, iw, ih, pal.accent, 'Stamp field', { radius: 0.6 * u });
  c.rect(ix + 1.6 * u, iy + 1.6 * u, iw - 3.2 * u, ih - 3.2 * u, { t: 'none' }, 'Inner rule', { stroke: { c: alpha(pal.onAccent, 0.7), w: 0.25 * u } });
  const ink = pal.onAccent;
  // postmark (top-right, over the field edge)
  const R = Math.min(ih * 0.3, 15 * u), pcx = ix + iw - R - 4 * u, pcy = iy + R + 4 * u;
  c.path(pcx - R, pcy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 64)) + hole(ellPts(R, R, R - 0.4 * u, R - 0.4 * u, 0, 64)) + pp(ellPts(R, R, R * 0.72, R * 0.72, 0, 64)) + hole(ellPts(R, R, R * 0.72 - 0.3 * u, R * 0.72 - 0.3 * u, 0, 64)), alpha(ink, 0.85), 'Postmark rings');
  const pm = T(c, lab(k, 'postmark', k.date ?? ''), pcx - R * 0.66, 0, R * 1.32, 2.8 * u, ink, { name: 'Postmark date', role: 'label', align: 'center', lines: 2, maxH: R * 0.9 });
  vc(pm, pcy);
  c.path(pcx - R * 2.6, pcy - R * 0.5, R * 1.7, R, [0, 1, 2, 3].map((i) => waveLine(R * 1.7, R * 0.25, 2.5, 0.3 * u).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${a} ${Math.round((Number(b) + i * R * 0.25) * 10) / 10}`)).join(''), alpha(ink, 0.6), 'Cancel lines');
  const tx = ix + 6 * u, tw = iw * 0.62;
  col(c, tx, tw, iy + 5 * u, iy + ih - 5 * u, [
    { s: k.kicker, size: 3 * u, color: ink, role: 'label', name: 'Kicker', lines: 1, ls: 0.24 },
    { s: k.off, size: 22 * u, color: ink, face: hface(c, k, G.serif()), name: 'Value', lines: 1, gap: 0.6 },
    { s: k.head, size: 4.8 * u, color: ink, face: G.playI(), name: 'Headline', lines: 2, gap: 0.6 },
    { s: [code(k) ? `Code ${code(k)}` : '', k.note].filter(Boolean).join('  ·  '), size: 2.7 * u, color: ink, name: 'Terms', lines: 2, gap: 2 },
  ], { anchor: 'middle' });
  const bt = T(c, k.brand, ix + iw * 0.62, iy + ih - 9 * u, iw * 0.38 - 5 * u, 3 * u, ink, { name: 'Brand', role: 'label', align: 'right', lines: 1 });
  void bt;
  fin(c, k, 6000);
}

/* 4 */
/** Banknote-style voucher: guilloche bands, rosette with the value, serial numbers, ornate double border. */
export function r5CpnNote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const paper = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.3);
  c.bg(paper);
  const ink = pal.dark ? pal.ink : pal.ink;
  const acc = on(pal.accent, paper, 3.2);
  c.path(0, 0, W, H, guillocheBand(W, H * 0.1, 6, 14, 0.18 * u), alpha(acc, 0.25), 'Guilloche top');
  c.path(0, H * 0.9, W, H * 0.1, guillocheBand(W, H * 0.1, 6, 14, 0.18 * u), alpha(acc, 0.25), 'Guilloche bottom');
  c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, { t: 'none' }, 'Outer border', { stroke: { c: acc, w: 0.6 * u } });
  c.rect(4.6 * u, 4.6 * u, W - 9.2 * u, H - 9.2 * u, { t: 'none' }, 'Inner border', { stroke: { c: alpha(acc, 0.6), w: 0.2 * u } });
  const S = H * 0.62, rx = W * 0.07, ry = (H - S) / 2;
  c.path(rx, ry, S, S, rosette(S, 22, 0.006, 0.38), alpha(acc, 0.55), 'Rosette');
  c.circle(rx + S / 2, ry + S / 2, S * 0.3, paper, 'Rosette centre', { stroke: { c: acc, w: 0.3 * u } });
  const v = T(c, k.off, rx + S * 0.22, 0, S * 0.56, 12 * u, acc, { name: 'Value', face: G.cinzel(900), align: 'center', lines: 1, maxH: S * 0.3 });
  vc(v, ry + S / 2);
  const tx = rx + S + 5 * u, tw = W - tx - 8 * u;
  col(c, tx, tw, 9 * u, H - 9 * u, [
    { s: lab(k, 'title', 'Gift voucher'), size: 3.2 * u, color: acc, role: 'label', name: 'Voucher title', lines: 1, ls: 0.3 },
    { s: k.head, size: 7 * u, color: ink, face: hface(c, k, G.cinzel(700)), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: 3.1 * u, color: pal.muted, name: 'Details', lines: 2, gap: 1.2 },
    { s: [k.brand, k.place].filter(Boolean).join('  ·  '), size: 2.8 * u, color: ink, role: 'label', name: 'Brand', lines: 1, gap: 2 },
    { s: k.note, size: 2.7 * u, color: pal.muted, name: 'Terms', lines: 2, gap: 0.8 },
  ], { anchor: 'middle' });
  const sn = lab(k, 'serial', 'No. 000127');
  T(c, sn, 7 * u, 6.4 * u, W * 0.3, 2.8 * u, acc, { name: 'Serial top', face: G.mono(700), lines: 1 });
  const s2 = T(c, sn, W * 0.7 - 7 * u, 0, W * 0.3, 2.8 * u, acc, { name: 'Serial bottom', face: G.mono(700), lines: 1, align: 'right' });
  s2.y = H - 6.4 * u - s2.h;
  fin(c, k, 6000);
}

/* 5 */
/** Three columns: value, conditions checklist with ticks, tear-off calendar tab with the expiry day. */
export function r5CpnColumns(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const M = 5 * u;
  const c1 = W * 0.34, c3 = W * 0.22;
  c.rect(0, 0, c1, H, pal.bg2, 'Value column');
  col(c, M, c1 - 2 * M, M, H - M, [
    { s: k.brand, size: 3 * u, color: on(pal.accent, pal.bg2, 4.6), role: 'label', name: 'Brand', lines: 1 },
    { s: k.off, size: 20 * u, color: on(pal.ink, pal.bg2), face: hface(c, k, G.black()), name: 'Value', lines: 2, gap: 0.8 },
    { s: k.head, size: 4.6 * u, color: on(pal.ink, pal.bg2), name: 'Headline', face: c.fp.head, lines: 3, gap: 0.8 },
  ], { anchor: 'middle' });
  const items = parts(lab(k, 'rules', 'One per customer|In store and online|Not valid with other offers'));
  const mx = c1 + 5 * u, mw = W - c3 - mx - 4 * u;
  const lines: Obj[][] = [];
  col(c, mx, mw, M, H - M, [
    { s: lab(k, 'rtitle', 'How it works'), size: 3 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Rules title', lines: 1 },
    ...items.slice(0, 4).map((it, i) => (kk: number) => {
      const s = 3.8 * u * kk;
      const t = T(c, it, mx + s * 1.9, 0, mw - s * 1.9, s, on(pal.ink, pal.surface), { name: `Rule ${i + 1}`, lines: 2 });
      const ck = c.path(mx, t.y + s * 0.1, s * 1.2, s * 1.2, checkD(s * 1.2), pal.accent, `Tick ${i + 1}`);
      const grp = [t, ck]; lines.push(grp); return grp;
    }),
    { s: code(k) ? `${lab(k, 'codeword', 'Code')}: ${code(k)}` : '', size: 3.3 * u, color: on(pal.ink, pal.surface), face: G.mono(700), name: 'Code', lines: 1, gap: 2.4 },
    { s: k.note, size: 2.7 * u, color: on(pal.muted, pal.surface), name: 'Terms', lines: 2, gap: 1 },
  ], { anchor: 'middle', gap: 1.8 });
  // calendar tab
  const tx = W - c3, tw = c3 - 4 * u, th = H * 0.62, ty = (H - th) / 2;
  c.path(tx - 1 * u, 0, 0.3 * u, H, dashV(H, 0.3 * u, 1.2 * u, 0.9 * u), alpha(pal.ink, 0.4), 'Tear line');
  c.rect(tx + 2 * u, ty, tw, th, pal.surface, 'Calendar', { radius: 1.6 * u, stroke: { c: alpha(pal.ink, 0.2), w: 0.25 * u }, shadow: { c: alpha('#000000', 0.1), x: 0, y: 0.5 * u, blur: 1.2 * u } });
  const hb = th * 0.24;
  c.rect(tx + 2 * u, ty, tw, hb, pal.accent, 'Calendar header', { radius: 1.6 * u });
  c.rect(tx + 2 * u, ty + hb - 1.6 * u, tw, 1.6 * u, pal.accent, 'Calendar header base');
  const mo = T(c, lab(k, 'month', 'Dec'), tx + 2 * u, 0, tw, 3.2 * u, pal.onAccent, { name: 'Month', role: 'label', align: 'center', lines: 1 });
  vc(mo, ty + hb / 2);
  const dd = T(c, lab(k, 'day', '31'), tx + 2 * u, 0, tw, th * 0.42, on(pal.ink, pal.surface), { name: 'Day', face: G.black(), align: 'center', lines: 1 });
  vc(dd, ty + hb + (th - hb) * 0.44);
  const ex = T(c, lab(k, 'expires', 'Expires'), tx + 2 * u, dd.y + dd.h, tw, 2.7 * u, on(pal.muted, pal.surface), { name: 'Expires', role: 'label', align: 'center', lines: 1 });
  void ex;
  for (const xx of [0.3, 0.7]) c.rect(tx + 2 * u + tw * xx - 0.6 * u, ty - 1.6 * u, 1.2 * u, 3.2 * u, pal.ink, 'Calendar ring', { radius: 0.6 * u });
  fin(c, k, 6000);
}

/* 6 */
/** Frosted card centred on a full-bleed photo; dashed cut rule inside the card. */
export function r5CpnFrost(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.ink);
  photoIn(c, { x: 0, y: 0, w: W, h: H }, k, { name: 'Photo frame' });
  c.rect(0, 0, W, H, alpha('#000000', 0.18), 'Photo tint');
  const cw = W * 0.56, ch = H * 0.74, cx = (W - cw) / 2, cy = (H - ch) / 2;
  const card = mix(pal.surface, '#ffffff', 0.2);
  c.rect(cx, cy, cw, ch, alpha(card, 0.94), 'Frosted card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1 * u, blur: 3 * u } });
  c.rect(cx + 2 * u, cy + 2 * u, cw - 4 * u, ch - 4 * u, { t: 'none' }, 'Card cut rule', { radius: 1.6 * u, stroke: { c: alpha(pal.ink, 0.35), w: 0.25 * u, dash: [1.2 * u, 0.8 * u] } });
  const ink = on(pal.ink, card), acc = on(pal.accent, card, 4.6);
  col(c, cx + 6 * u, cw - 12 * u, cy + 5 * u, cy + ch - 5 * u, [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.off, size: 17 * u, color: ink, face: hface(c, k, G.serif()), name: 'Value', lines: 1, gap: 0.6, align: 'center' },
    { s: k.head, size: 4.6 * u, color: ink, face: G.playI(), name: 'Headline', lines: 2, gap: 0.4, align: 'center' },
    (kk: number) => code(k) ? pill(c, code(k), { x: W / 2, y: 0, size: 3.2 * u * kk, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Code', role: 'label' }) : [],
    { s: [k.brand, k.date].filter(Boolean).join('  ·  '), size: 2.7 * u, color: on(pal.muted, card), role: 'label', name: 'Brand', lines: 2, gap: 2, align: 'center' },
    { s: k.note, size: 2.7 * u, color: on(pal.muted, card), name: 'Terms', lines: 2, gap: 0.8, align: 'center' },
  ], { anchor: 'middle', align: 'center', gap: 1.6 });
  fin(c, k, 6000);
}

/* 7 */
/** Raffle double ticket: main ticket + stub with matching serials, big circle with the offer, perforation. */
export function r5CpnRaffle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const M = 4 * u, tx = M, ty = M, tw = W - 2 * M, th = H - 2 * M;
  const sx = tx + tw * 0.74;
  const notch = 3 * u;
  const body = pp(rrect(0, 0, tw, th, 2 * u)) + hole(ellPts(sx - tx, 0, notch, notch, 0, 24)) + hole(ellPts(sx - tx, th, notch, notch, 0, 24));
  c.path(tx, ty, tw, th, body, pal.accent, 'Ticket');
  const ink = pal.onAccent;
  c.path(sx - 0.15 * u, ty + notch + 1 * u, 0.3 * u, th - 2 * notch - 2 * u, dashV(th - 2 * notch - 2 * u, 0.3 * u, 1 * u, 0.8 * u), alpha(ink, 0.7), 'Perforation');
  c.rect(tx + 3 * u, ty + 3 * u, sx - tx - 6 * u, th - 6 * u, { t: 'none' }, 'Ticket rule', { radius: 1.2 * u, stroke: { c: alpha(ink, 0.55), w: 0.25 * u } });
  const D = th * 0.66, dcx = tx + 6 * u + D / 2, dcy = ty + th / 2;
  c.path(dcx - D / 2, dcy - D / 2, D, D, scallopDisc(D / 2, D / 2, D / 2, 18, 0.06), pal.surface, 'Offer seal');
  const sInk = on(pal.accent, pal.surface, 4.6);
  const ot = T(c, k.off, dcx - D * 0.38, 0, D * 0.76, 12 * u, sInk, { name: 'Value', face: G.black(), align: 'center', lines: 2, maxH: D * 0.5 });
  const ol = T(c, lab(k, 'offword', 'free'), dcx - D * 0.38, 0, D * 0.76, 3 * u, on(pal.ink, pal.surface), { name: 'Offer word', role: 'label', align: 'center', lines: 1 });
  ot.y = dcy - (ot.h + ol.h) / 2; ol.y = ot.y + ot.h;
  const mx = dcx + D / 2 + 4 * u, mw = sx - mx - 6 * u;
  col(c, mx, mw, ty + 5 * u, ty + th - 5 * u, [
    { s: k.kicker, size: 3 * u, color: ink, role: 'label', name: 'Kicker', lines: 1, ls: 0.24 },
    { s: k.head, size: 6.6 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 0.8 },
    { s: k.sub, size: 3 * u, color: ink, name: 'Details', lines: 2, gap: 1.2 },
    { s: [k.brand, k.date].filter(Boolean).join('  ·  '), size: 2.7 * u, color: ink, role: 'label', name: 'Brand', lines: 3, gap: 1.6 },
  ], { anchor: 'middle' });
  const sn = lab(k, 'serial', 'No. 004127');
  const stw = tx + tw - sx - 4 * u;
  col(c, sx + 2 * u, stw, ty + 4 * u, ty + th - 4 * u, [
    { s: lab(k, 'stub', 'Keep this stub'), size: 2.8 * u, color: ink, role: 'label', name: 'Stub title', lines: 2, align: 'center' },
    { s: sn, size: 3.4 * u, color: ink, face: G.mono(700), name: 'Serial', lines: 2, gap: 1.6, align: 'center' },
    (kk: number) => [c.path(sx + 2 * u + stw * 0.1, 0, stw * 0.8, 7 * u * kk, barcodeD(stw * 0.8, 7 * u * kk, c.r), ink, 'Barcode')],
    { s: k.note, size: 2.7 * u, color: ink, name: 'Terms', lines: 3, gap: 1.6, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  fin(c, k, 6000);
}

void hc; void read; void contrast; void rrect; void terms;
