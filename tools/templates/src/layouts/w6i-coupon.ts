/**
 * W6-I coupons and vouchers (postcard 6x4 in, envelope DL): boarding pass, noir luxe frame, three tear-off strips,
 * colour block, glass card, photo with diagonal cut, envelope with wax seal, gift cheque. Print sizes: every text is at
 * least the 7.5 pt preset minimum. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, sty6, inkOn, grad, grain, mesh, hair, vhair, tt, end, pic, ak, barcodeD, hdash, vdash, waxD, pairs, soft, push, n1, poly,
} from './w6i-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
/** min text size in u for this preset */
const mn = (c: Ctx) => c.minFont / c.u + 0.05;

/** Dashed code box with the code centred; returns objects. */
function codeBox(c: Ctx, s: ReturnType<typeof sty6>, code: string | undefined, x: number, y: number, w: number, col: string, size: number): Obj[] {
  if (!code) return [];
  const tx = tt(c, code, { x: x + 1.4 * c.u, y: y + 1.4 * c.u, w: w - 2.8 * c.u, size, face: { ...s.y.l, ls: 0.1 }, color: col, name: 'Code', align: 'center', lines: 1 })!;
  const bx = c.rect(x, y, w, tx.h + 2.8 * c.u, NONE, 'Code box', { radius: 0.8 * c.u, stroke: { c: col, w: Math.max(3, 0.2 * c.u), dash: [1.2 * c.u, 0.8 * c.u] } });
  c.front(tx);
  return [bx, tx];
}

/** Boarding pass: brand band, offer as "destination", field grid, perforated stub with a barcode. */
export function i6CpnBoarding(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  const M = 4 * u, sw = W * 0.24, sx = W - M - sw;
  an(c.rect(M, M, W - 2 * M, H - 2 * M, t.surface, 'Pass', { radius: 2 * u, shadow: soft(c, 0.12, 0.6, 2) }), E('fade', 0, 600));
  const bh = 12 * u;
  an(c.rect(M, M, sx - M, bh, t.accent, 'Header band', { radius: 2 * u }), E('wipe', 100, 600));
  an(c.rect(M, M + bh / 2, sx - M, bh / 2, t.accent, 'Header band base'), E('wipe', 100, 600));
  const onA = inkOn(t.accent, s);
  an(tt(c, k.brand, { x: M + 3 * u, y: M + 3 * u, w: (sx - M) * 0.6, size: Math.max(m, 3.4), face: s.y.h, color: onA, name: 'Brand', lines: 1 }), E('fade', 200, 400));
  an(tt(c, k.kicker ?? 'Boarding pass', { x: M + (sx - M) * 0.5, y: M + 3.6 * u, w: (sx - M) * 0.5 - 3 * u, size: m, face: s.y.l, color: onA, name: 'Kicker', align: 'right', lines: 1 }), E('fade', 300, 400));
  const x0 = M + 4 * u, w0 = sx - x0 - 4 * u;
  const lab = tt(c, k.labels?.from ?? 'Your offer', { x: x0, y: M + bh + 4 * u, w: w0, size: m, face: s.y.l, color: t.muted, name: 'Offer label', lines: 1 });
  const off = tt(c, k.off, { x: x0, y: (lab ? lab.y + lab.h : M + bh + 8 * u) + 0.6 * u, w: w0 * 0.55, size: 17, face: s.y.h, color: t.ink, name: 'Discount', lines: 1 });
  an([lab, off].filter(Boolean) as Obj[], E('rise', 400, 600));
  // plane-like arrow to the destination
  const hd = tt(c, k.head, { x: x0 + w0 * 0.58, y: (lab ? lab.y + lab.h : M + bh + 8 * u) + 2 * u, w: w0 * 0.42, size: 5, face: s.y.h, color: t.ink, name: 'Headline', lines: 3 });
  an(hd, E('fade', 700, 500));
  const fy = Math.max(off ? off.y + off.h : 0, hd ? hd.y + hd.h : 0) + 4 * u;
  an(hair(c, x0, fy - 2 * u, w0, t.line, 'Field rule'), E('wipe', 800, 500));
  const fields = pairs(k.items).slice(0, 3);
  const fw = w0 / Math.max(1, fields.length);
  fields.forEach(([a, b], i) => {
    const fa = tt(c, a, { x: x0 + i * fw, y: fy, w: fw - 2 * u, size: m, face: s.y.l, color: t.muted, name: `Field ${i + 1}`, lines: 1 });
    const fb = tt(c, b, { x: x0 + i * fw, y: (fa ? fa.y + fa.h : fy) + 0.6 * u, w: fw - 2 * u, size: 4.4, face: s.y.h, color: t.ink, name: `Field value ${i + 1}`, lines: 1 });
    an([fa, fb].filter(Boolean) as Obj[], E('fade', 900 + i * 120, 400));
  });
  an(tt(c, k.note, { x: x0, y: H - M - 3 * u - m * u * 1.3, w: w0, size: m, face: s.y.b, color: t.muted, name: 'Terms', lines: 1 }), E('fade', 1300, 400));
  // stub
  an(c.path(sx - 0.2 * u, M + 2 * u, 0.4 * u, H - 2 * M - 4 * u, vdash(H - 2 * M - 4 * u, 0.4 * u, 1.4 * u, 1 * u), withAlpha(t.ink, 0.4), 'Perforation'), E('fade', 500, 400));
  an([c.ellipse(sx - 2 * u, M - 2 * u, 4 * u, 4 * u, t.bg, 'Notch top'), c.ellipse(sx - 2 * u, H - M - 2 * u, 4 * u, 4 * u, t.bg, 'Notch bottom')], E('fade', 0, 400));
  const stx = sx + 3 * u, stw = sw - 6 * u;
  const sl = tt(c, k.labels?.codel ?? 'Code', { x: stx, y: M + 4 * u, w: stw, size: m, face: s.y.l, color: t.muted, name: 'Code label', align: 'center', lines: 1 });
  const cb = codeBox(c, s, k.labels?.code, stx, (sl ? sl.y + sl.h : M + 8 * u) + 1 * u, stw, t.ink, Math.max(m, 3));
  an([sl, ...cb].filter(Boolean) as Obj[], E('fade', 1000, 400));
  const bTop0 = (cb[0] ? cb[0].y + cb[0].h : M + 20 * u) + 4 * u, bH = Math.min(H - M - 10 * u - bTop0, (H - 2 * M) * 0.4), bTop = bTop0 + (H - M - 10 * u - bTop0 - bH) / 2;
  an(c.path(stx + stw * 0.1, bTop, stw * 0.8, bH, barcodeD(stw * 0.8, bH, k.labels?.code ?? 'PASS'), t.ink, 'Barcode'), E('mask-down', 1100, 700));
  an(tt(c, k.date, { x: stx, y: H - M - 4 * u - m * u * 1.3, w: stw, size: m, face: s.y.l, color: t.ink, name: 'Valid until', align: 'center', lines: 1 }), E('fade', 1200, 400));
  end(c, k, 6000);
}

/** Noir luxe voucher: double gold frame, corner ornaments, giant serif value, script line, terms. */
export function i6CpnLuxe(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  grain(c, '#ffffff', 600, 0.04);
  an([c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, NONE, 'Outer frame', { stroke: { c: t.accent, w: Math.max(3, 0.25 * u) } }), c.rect(4.6 * u, 4.6 * u, W - 9.2 * u, H - 9.2 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(2, 0.1 * u) } })], E('fade', 0, 700));
  const orn = (x: number, y: number, sx: number, sy: number, i: number) => c.path(x, y, 6 * u, 6 * u, poly([[0, 0], [6 * u, 0], [6 * u, 0.5 * u], [0.5 * u, 0.5 * u], [0.5 * u, 6 * u], [0, 6 * u]]), t.accent, `Corner ${i}`, { flipX: sx < 0, flipY: sy < 0 });
  an([orn(6.6 * u, 6.6 * u, 1, 1, 1), orn(W - 12.6 * u, 6.6 * u, -1, 1, 2), orn(6.6 * u, H - 12.6 * u, 1, -1, 3), orn(W - 12.6 * u, H - 12.6 * u, -1, -1, 4)], E('fade', 300, 600));
  const cx = 12 * u, cw = W - 24 * u;
  an(tt(c, k.brand, { x: cx, y: 9 * u, w: cw, size: Math.max(m, 2.8), face: s.y.l, color: t.accent, name: 'Brand', align: 'center', lines: 1 }), E('fade', 200, 500));
  const sc = tt(c, k.head2, { x: cx, y: H * 0.22, w: cw, size: 7, face: s.y.s, color: t.accent, name: 'Script line', align: 'center', lines: 1 });
  an(sc, E('fade', 500, 700));
  const v = tt(c, k.off, { x: cx, y: (sc ? sc.y + sc.h : H * 0.3) - 1 * u, w: cw, size: 20, face: s.y.h, color: t.ink, name: 'Value', align: 'center', lines: 1 });
  an(v, E('blur-in', 700, 800), loop('shimmer', 2800));
  const hd = tt(c, k.head, { x: cx, y: (v ? v.y + v.h : H * 0.55) + 1 * u, w: cw, size: Math.max(m, 3.6), face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2 });
  an(hd, E('fade', 1000, 500));
  const det = [k.labels?.code ? `Code ${k.labels.code}` : undefined, k.date].filter(Boolean).join('   ·   ');
  an(tt(c, det, { x: cx, y: H - 15 * u, w: cw, size: m, face: s.y.l, color: t.accent, name: 'Details', align: 'center', lines: 1 }), E('fade', 1200, 400));
  an(tt(c, k.note, { x: cx, y: H - 10.6 * u, w: cw, size: m, face: s.y.b, color: t.muted, name: 'Terms', align: 'center', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 6000);
}

/** Three tear-off mini coupons in a row (perforated), each with its own offer, header across the top. */
export function i6CpnStrip(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  const M = 4 * u;
  const hd = tt(c, k.head, { x: M, y: M, w: W * 0.62, size: 6.4, face: s.y.h, color: t.ink, name: 'Headline', lines: 1 });
  an(hd, E('rise', 0, 600));
  an(tt(c, k.brand, { x: W * 0.62, y: M + 1 * u, w: W * 0.38 - M, size: m, face: s.y.l, color: ak(s), name: 'Brand', align: 'right', lines: 1 }), E('fade', 200, 400));
  const y0 = (hd ? hd.y + hd.h : M + 8 * u) + 3 * u, h = H - M - (k.note ? m * u * 1.4 + 2 * u : 0) - y0;
  const offers = pairs(k.items).slice(0, 3), n = Math.max(1, offers.length), cw = (W - 2 * M) / n;
  const fills = [t.accent, t.accent2, t.ink];
  offers.forEach(([v, d, code], i) => {
    const x = M + i * cw, f = fills[i % 3]!, ink = inkOn(f, s);
    const card = c.rect(x + (i ? 0.5 * u : 0), y0, cw - (i ? 0.5 * u : 0), h, f, `Coupon ${i + 1}`, { radius: 1.2 * u });
    const sc = c.icon('lucide:scissors', x + cw - 2.6 * u, y0 - 2.8 * u, 2.4 * u, t.muted, `Scissors ${i + 1}`);
    const vv = tt(c, v, { x: x + 3 * u, y: y0 + h * 0.14, w: cw - 6 * u, size: 13, face: s.y.h, color: ink, name: `Offer ${i + 1}`, align: 'center', lines: 1 });
    const dd = tt(c, d, { x: x + 3 * u, y: (vv ? vv.y + vv.h : y0 + h * 0.4) + 1 * u, w: cw - 6 * u, size: Math.max(m, 3.6), face: s.y.b, color: ink, name: `Offer detail ${i + 1}`, align: 'center', lines: 2 });
    const cb = codeBox(c, s, code, x + cw * 0.18, y0 + h - 4 * u - (m + 3) * u, cw * 0.64, ink, m);
    an([card, sc, vv, dd, ...cb].filter(Boolean) as Obj[], E('pop', 300 + i * 200, 500));
    if (i < n - 1) an(c.path(x + cw - 0.15 * u, y0 + 1 * u, 0.3 * u, h - 2 * u, vdash(h - 2 * u, 0.3 * u, 1 * u, 0.8 * u), withAlpha(t.ink, 0.5), `Perforation ${i + 1}`), E('fade', 800, 400));
  });
  an(tt(c, k.note, { x: M, y: H - M - m * u * 1.3, w: W - 2 * M, size: m, face: s.y.b, color: t.muted, name: 'Terms', lines: 1 }), E('fade', 1200, 400));
  end(c, k, 6000);
}

/** Colour block: two-field split, huge value, diagonal accent band, code chip, bold grotesk. */
export function i6CpnBlock(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  const sx = W * 0.5;
  an(c.rect(0, 0, sx, H, t.accent, 'Colour field'), E('wipe', 0, 700));
  an(c.path(sx - 6 * u, 0, 14 * u, H, poly([[6 * u, 0], [14 * u, 0], [8 * u, H], [0, H]]), t.ink, 'Diagonal band'), E('mask-down', 300, 700));
  const onA = inkOn(t.accent, s);
  an(tt(c, k.kicker, { x: 5 * u, y: 5 * u, w: sx - 14 * u, size: m, face: s.y.l, color: onA, name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  const v = tt(c, k.off, { x: 4 * u, y: H * 0.22, w: sx - 12 * u, size: 26, face: s.y.h, color: onA, name: 'Value', lines: 1 });
  if (v) { v.y = r2((H - v.h) / 2 - 2 * u); an(v, E('stomp', 600, 500)); }
  an(tt(c, k.labels?.offl ?? 'off', { x: 5 * u, y: (v ? v.y + v.h : H * 0.7) + 0.4 * u, w: sx - 14 * u, size: Math.max(m, 3.4), face: s.y.l, color: onA, name: 'Value label', lines: 1 }), E('fade', 900, 400));
  const x0 = sx + 12 * u, w0 = W - x0 - 5 * u;
  an(tt(c, k.brand, { x: x0, y: 5 * u, w: w0, size: Math.max(m, 3), face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 200, 400));
  const hd = tt(c, k.head, { x: x0, y: H * 0.22, w: w0, size: 7.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 3 });
  an(hd, E('rise', 500, 600));
  const sub = tt(c, k.sub, { x: x0, y: (hd ? hd.y + hd.h : H * 0.5) + 2 * u, w: w0, size: Math.max(m, 3.4), face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 });
  an(sub, E('fade', 800, 400));
  const cb = codeBox(c, s, k.labels?.code, x0, (sub ? sub.y + sub.h : H * 0.62) + 3 * u, Math.min(w0, 36 * u), t.ink, Math.max(m, 3));
  an(cb, E('pop', 1100, 500));
  an(tt(c, [k.date, k.note].filter(Boolean).join(' · '), { x: x0, y: H - 5 * u - m * u * 2.6, w: w0, size: m, face: s.y.b, color: t.muted, name: 'Terms', lines: 2 }), E('fade', 1300, 400));
  end(c, k, 6000);
}

/** Glass card on a gradient mesh with value, headline, code and dates. */
export function i6CpnGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, '#ffffff', 0.3), t.bg2]), E('fade', 0, 1000));
  const cx = W * 0.1, cy = H * 0.12, cw = W * 0.8, ch = H * 0.76;
  const dark = t.dark;
  an(c.rect(cx, cy, cw, ch, dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.7) : withAlpha('#ffffff', 0.5), 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.75), w: Math.max(3, 0.2 * u) } }), E('blur-in', 200, 800));
  const ink = dark ? '#ffffff' : t.ink, mut = dark ? '#ece6f5' : t.muted;
  const L = { x: cx + 5 * u, w: cw * 0.44 }, R = { x: cx + cw * 0.5, w: cw * 0.5 - 5 * u };
  an(tt(c, k.brand, { x: L.x, y: cy + 5 * u, w: L.w, size: m, face: s.y.l, color: ink, name: 'Brand', lines: 1 }), E('fade', 300, 400));
  const v = tt(c, k.off, { x: L.x, y: cy + ch * 0.3, w: L.w, size: 18, face: s.y.h, color: ink, name: 'Value', lines: 1 });
  an(v, E('zoom-out', 500, 700));
  an(vhair(c, cx + cw * 0.47, cy + 5 * u, ch - 10 * u, withAlpha(ink, 0.35), 'Divider'), E('mask-down', 600, 600));
  const hd = tt(c, k.head, { x: R.x, y: cy + 5 * u, w: R.w, size: 6.2, face: s.y.h, color: ink, name: 'Headline', lines: 3 });
  an(hd, E('rise', 700, 600));
  const sub = tt(c, k.sub, { x: R.x, y: (hd ? hd.y + hd.h : cy + 20 * u) + 1.6 * u, w: R.w, size: Math.max(m, 3.4), face: s.y.b, color: mut, name: 'Subheading', lines: 3 });
  an(sub, E('fade', 900, 400));
  an(codeBox(c, s, k.labels?.code, R.x, cy + ch - 9 * u - (m + 3) * u, R.w * 0.8, ink, Math.max(m, 3)), E('pop', 1100, 500));
  an(tt(c, k.date, { x: R.x, y: cy + ch - 4.6 * u - m * u * 1.2, w: R.w, size: m, face: s.y.l, color: ink, name: 'Dates', lines: 1 }), E('fade', 1200, 400));
  end(c, k, 6000);
}

/** Photo on the left with a diagonal cut, offer column on the right, dashed code box, terms. */
export function i6CpnPhoto(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  const pw = W * 0.46;
  an(pic(c, k, 0, 0, 0, pw, H, { name: 'Photo', mask: 'M0 0H1L.78 1H0Z' }), E('fade', 0, 800));
  an(c.path(pw * 0.78 - 1 * u, 0, pw * 0.22 + 3 * u, H, poly([[pw * 0.22 + 1 * u, 0], [pw * 0.22 + 3 * u, 0], [2 * u, H], [0, H]]), t.accent, 'Cut line'), E('mask-down', 300, 700));
  const x0 = pw + 4 * u, w0 = W - x0 - 5 * u;
  an(tt(c, k.brand, { x: x0, y: 5 * u, w: w0, size: Math.max(m, 2.8), face: s.y.l, color: ak(s), name: 'Brand', lines: 1 }), E('fade', 200, 400));
  const v = tt(c, k.off, { x: x0, y: H * 0.16, w: w0, size: 14, face: s.y.h, color: t.ink, name: 'Value', lines: 1 });
  an(v, E('rise', 400, 600));
  const hd = tt(c, k.head, { x: x0, y: (v ? v.y + v.h : H * 0.4) + 0.6 * u, w: w0, size: 5.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2 });
  an(hd, E('fade', 700, 500));
  const sub = tt(c, k.sub, { x: x0, y: (hd ? hd.y + hd.h : H * 0.55) + 1.4 * u, w: w0, size: Math.max(m, 3.2), face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 });
  an(sub, E('fade', 900, 400));
  an(codeBox(c, s, k.labels?.code, x0, (sub ? sub.y + sub.h : H * 0.7) + 3 * u, Math.min(w0, 40 * u), t.ink, Math.max(m, 3)), E('pop', 1100, 500));
  an(tt(c, [k.date, k.note].filter(Boolean).join(' · '), { x: x0, y: H - 5 * u - m * u * 1.3, w: w0, size: m, face: s.y.b, color: t.muted, name: 'Terms', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 6000);
}

/** Envelope: back of an envelope with the flap drawn, wax seal carrying the value, copy below. */
export function i6CpnEnvelope(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  grain(c, t.ink, 700, 0.05);
  const fh = H * 0.46;
  an(c.path(0, 0, W, fh, poly([[0, 0], [W, 0], [W / 2 + 6 * u, fh - 3 * u], [W / 2, fh], [W / 2 - 6 * u, fh - 3 * u]]), t.bg2, 'Envelope flap', { shadow: soft(c, 0.14, 0.6, 2) }), E('mask-down', 0, 800));
  an(c.path(0, 0, W, fh, poly([[0, 0], [W / 2, fh], [W, 0], [W, 0.3 * u], [W / 2, fh + 0.3 * u], [0, 0.3 * u]]), withAlpha(t.ink, 0.15), 'Flap edge'), E('fade', 300, 500));
  const D = H * 0.26, sx = W / 2 - D / 2, sy = fh - D * 0.55;
  an(c.path(sx, sy, D, D, waxD(D, 12, 0.05), t.accent, 'Wax seal', { shadow: soft(c, 0.25, 0.5, 1.5) }), E('drop-bounce', 500, 1000));
  an(c.ellipse(sx + D * 0.14, sy + D * 0.14, D * 0.72, D * 0.72, NONE, 'Seal ring', { stroke: { c: withAlpha(inkOn(t.accent, s), 0.5), w: Math.max(3, 0.2 * u) } }), E('fade', 900, 400));
  const v = tt(c, k.off, { x: sx + D * 0.12, y: sy + D * 0.3, w: D * 0.76, size: D / u * 0.22, face: s.y.h, color: inkOn(t.accent, s), name: 'Seal value', align: 'center', lines: 1 });
  if (v) { v.y = r2(sy + (D - v.h) / 2); an(v, E('fade', 1000, 400)); }
  const y0 = sy + D + 2 * u;
  an(tt(c, k.brand, { x: 6 * u, y: 5 * u, w: W * 0.3, size: m, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 200, 400));
  an(tt(c, k.date, { x: W * 0.64, y: 5 * u, w: W * 0.36 - 6 * u, size: m, face: s.y.l, color: t.ink, name: 'Dates', align: 'right', lines: 1 }), E('fade', 200, 400));
  const hd = tt(c, k.head, { x: 8 * u, y: y0, w: W - 16 * u, size: 6.6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 1 });
  an(hd, E('rise', 1100, 600));
  const sub = tt(c, k.sub, { x: 8 * u, y: (hd ? hd.y + hd.h : y0 + 8 * u) + 1 * u, w: W - 16 * u, size: Math.max(m, 3.2), face: s.y.b, color: t.muted, name: 'Subheading', align: 'center', lines: 2 });
  an(sub, E('fade', 1300, 400));
  const code = k.labels?.code;
  if (code) {
    const cbw = Math.min(W * 0.4, 46 * u);
    an(codeBox(c, s, code, (W - cbw) / 2, Math.min((sub ? sub.y + sub.h : y0 + 16 * u) + 2.4 * u, H - 5 * u - (m + 3) * u), cbw, t.ink, Math.max(m, 3)), E('pop', 1500, 500));
  }
  end(c, k, 6000);
}

/** Gift cheque: cheque-style fields (pay to, amount in words, amount box), signature line, serial, guilloche-free bands. */
export function i6CpnCheque(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c);
  c.bg(t.bg);
  // fine diagonal security lines
  let d = '';
  for (let i = -20; i < 60; i++) { const x = i * 3 * u; d += `M${n1(x)} 0L${n1(x + 0.15 * u)} 0L${n1(x + H * 0.6 + 0.15 * u)} ${n1(H)}L${n1(x + H * 0.6)} ${n1(H)}Z`; }
  an(c.path(0, 0, W, H, d, withAlpha(t.accent, 0.08), 'Security lines', { mask: { d: 'M0 0H1V1H0Z' } }), E('fade', 0, 600));
  an(c.rect(0, 0, 3 * u, H, t.accent, 'Side band'), E('mask-down', 100, 600));
  const x0 = 8 * u, w0 = W - x0 - 6 * u;
  an(tt(c, k.brand, { x: x0, y: 5 * u, w: w0 * 0.6, size: 4.8, face: s.y.h, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 200, 400));
  an(tt(c, k.labels?.serial ?? 'No. 000418', { x: x0 + w0 * 0.6, y: 5.6 * u, w: w0 * 0.4, size: m, face: s.y.l, color: t.muted, name: 'Serial', align: 'right', lines: 1 }), E('fade', 200, 400));
  an(tt(c, k.kicker ?? 'Gift cheque', { x: x0, y: 12 * u, w: w0 * 0.6, size: m, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 300, 400));
  const row = (label: string, value: string | undefined, y: number, w: number, i: number, big = false) => {
    const l = tt(c, label, { x: x0, y, w: 22 * u, size: m, face: s.y.l, color: t.muted, name: `Field label ${i}`, lines: 1 });
    const v = tt(c, value, { x: x0 + 23 * u, y: y - (big ? 1.4 * u : 0.4 * u), w: w - 23 * u, size: big ? 5.6 : 4.2, face: big ? s.y.i : s.y.h, color: t.ink, name: `Field ${i}`, lines: 1 });
    const ln = hair(c, x0 + 23 * u, (v ? v.y + v.h : y + 4 * u) + 0.4 * u, w - 23 * u, withAlpha(t.ink, 0.5), `Field line ${i}`);
    an([l, v, ln].filter(Boolean) as Obj[], E('fade', 500 + i * 150, 500));
    return ln.y + 4 * u;
  };
  let y = H * 0.3;
  y = row(k.labels?.to ?? 'Pay to', k.labels?.payee ?? 'The bearer', y, w0 * 0.66, 1);
  y = row(k.labels?.words ?? 'The sum of', k.head, y, w0 * 0.66, 2, true);
  // amount box
  const bw = w0 * 0.28, bx = x0 + w0 - bw, bh = 16 * u, by0 = H * 0.3;
  an(c.rect(bx, by0, bw, bh, t.surface, 'Amount box', { stroke: { c: t.ink, w: Math.max(3, 0.2 * u) }, radius: 0.8 * u }), E('pop', 900, 500));
  const amt = tt(c, k.off, { x: bx + 1.5 * u, y: by0 + 2 * u, w: bw - 3 * u, size: 10, face: s.y.h, color: t.ink, name: 'Amount', align: 'center', lines: 1 });
  if (amt) { amt.y = r2(by0 + (bh - amt.h) / 2); an(amt, E('stomp', 1100, 500)); }
  // signature + validity
  const sy = H - 14 * u;
  an(tt(c, k.labels?.sign ?? 'With love', { x: bx, y: sy - 7 * u, w: bw, size: 5, face: s.y.s, color: t.ink, name: 'Signature', align: 'center', lines: 1 }), E('fade', 1300, 600));
  an(hair(c, bx, sy, bw, t.ink, 'Signature line'), E('wipe', 1200, 500));
  an(tt(c, k.labels?.signl ?? 'Signed', { x: bx, y: sy + 1.2 * u, w: bw, size: m, face: s.y.l, color: t.muted, name: 'Signature label', align: 'center', lines: 1 }), E('fade', 1300, 400));
  an(tt(c, [k.date, k.note].filter(Boolean).join(' · '), { x: x0, y: Math.max(y + 1 * u, sy - 2 * u), w: w0 * 0.6, size: m, face: s.y.b, color: t.muted, name: 'Terms', lines: 2 }), E('fade', 1400, 400));
  end(c, k, 6000);
}
void hdash;
