/**
 * W5-R sale posts (Facebook 1:1, 4:5, story 9:16). Eight compositions; every layout carries a staggered motion plan
 * (headline -> art/photo -> details -> CTA) and ends with fin(), which strips all motion for static variants
 * (labels.still = '1') and keeps the 50 % rule for animated ones.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, ONE, T, col, cta, G, hface, mix, alpha, on, isDark, pp, hole, rrect, disc, ellPts, lab, parts, frame, photoIn, fin, fz, priceDuo, snap, centerY, markerCol, seal, burst,
  slashes, dots, sparkles, arcBand, arcTicks, needle, cartD, bagD, flapD, thick, starPts, hc, vc, giftIso, memphis,
} from './w5r-kit.ts';

const brandLine = (c: Ctx, k: Copy, y: number, x0: number, x1: number, size: number, color: string, delay = 2000): Obj[] => {
  const out: Obj[] = [];
  const half = (x1 - x0) / 2 - c.u;
  if (k.brand) out.push(T(c, k.brand, x0, y, half, size, color, { name: 'Brand', role: 'label', lines: 1 }));
  const r = k.web ?? k.handle;
  if (r) out.push(T(c, r, x1 - half, y, half, size, color, { name: 'Website', align: 'right', lines: 1 }));
  an(out, E('fade', delay));
  return out;
};

/* 1 */
/** Price slash: old price struck by a thick brush slash, new price stamps in; arch product frame. */
export function r5SaleSlash(c: Ctx, k: Copy) {
  const { W, H, u, M, tall, port } = fz(c, 7);
  const pal = c.pal;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, 22, Math.round(22 * H / W), 0.22 * u), alpha(pal.ink, 0.07), 'Dot texture'), E('fade', 0, 500));
  const vert = tall || port;
  const pb = vert ? { x: M, y: M, w: W - 2 * M, h: H * (tall ? 0.46 : 0.38) } : { x: W * 0.54, y: M, w: W * 0.46 - M, h: H - 2 * M };
  c.rect(pb.x + 2 * u, pb.y + 2 * u, pb.w, pb.h, pal.accent2, 'Frame offset', { radius: vert ? 3 * u : pb.w / 2 });
  an(c.objs[c.objs.length - 1]!, E('fade', 200));
  const ph = photoIn(c, pb, k, vert ? { shape: 'rect', radius: 3 * u } : { shape: 'arch' });
  an(ph, E('wipe', 300, 900));
  const tx = M, tw = vert ? W - 2 * M : W * 0.48 - M;
  const ink = pal.ink, muted = pal.muted;
  if (k.brand) {
    const bt = T(c, k.brand, vert ? pb.x + 2.4 * u : tx, vert ? pb.y + 2.4 * u : M, vert ? pb.w * 0.6 : tw, 2.6 * u, vert ? '#141414' : muted, { name: 'Brand', role: 'label', lines: 1, ...(vert ? { extra: { bgBox: { c: '#ffffff', pad: 1 * c.u, radius: 0.6 * c.u } } } : {}) });
    if (vert) { bt.x += 1 * u; bt.y += 1 * u; }
    an(bt, E('fade', 600));
  }
  const y0 = vert ? pb.y + pb.h + 4 * u : M + 6 * u, y1 = H - M - (vert ? 10 : 11) * u;
  // marker band colour: visible on bg, and the old price stays readable on it
  const band = markerCol(pal.accent2, muted, pal.bg);
  const res = col(c, tx, tw, y0, y1, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (tall ? 8.4 : 7.4) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.4 },
    { s: k.old, size: (tall ? 10 : 9) * u, color: muted, face: G.black(), name: 'Old price', lines: 1, gap: 2.6, extra: { strike: true } },
    { s: k.price, size: (tall ? 20 : 17) * u, color: on(pal.accent, pal.bg, 3.2), face: G.black(), name: 'New price', lines: 1, gap: 0.6 },
    { s: k.sub, size: 3.3 * u, color: muted, name: 'Details', lines: 2, gap: 1.6 },
  ], { anchor: 'middle' });
  an(res.o.Kicker, E('typewriter', 500, 900));
  an(res.o.Headline, E('rise', 700));
  const old = res.o['Old price'];
  if (old) {
    const ot = old as Obj;
    c.hug(ot as never);
    const sl = c.path(ot.x - 1.5 * u, ot.y + ot.h * 0.12, ot.w + 3 * u, ot.h * 0.76, pp([[0, ot.h * 0.1], [ot.w + 3 * u, 0], [ot.w + 2 * u, ot.h * 0.76], [1 * u, ot.h * 0.7]]), band, 'Marker swipe');
    c.drop(sl); c.objs.splice(c.objs.indexOf(ot), 0, sl);
    an(sl, E('wipe', 1000, 450));
    an(old, E('fade', 1300));
  }
  an(res.o['New price'], E('stomp', 1700), ONE('pulse', 900));
  an(res.o.Details, E('fade', 2000));
  const cy = H - M - (vert ? 7 : 8.5) * u;
  an(cta(c, k.cta, tx, cy, 3.3 * u, pal.ink, pal.bg, 'left'), E('pop', 2200), LP('pulse', 1800));
  fin(c, k, 8000);
}

/* 2 */
/** Discount gauge: semicircle dial with ticks, needle pointing at the discount, big number under the pivot. */
export function r5SaleGauge(c: Ctx, k: Copy) {
  const { W, H, u, M, tall } = fz(c, 7);
  const pal = c.pal;
  const dark = pal.dark;
  const bg = dark ? pal.bg : pal.ink;
  const ink = dark ? pal.ink : pal.bg;
  const acc = dark ? pal.accent : read2(pal.accent, bg);
  c.bg({ t: 'radial', cx: 0.5, cy: tall ? 0.48 : 0.56, r: 0.8, stops: [{ o: 0, c: mix(bg, '#ffffff', 0.08) }, { o: 1, c: bg }] });
  const before = snap(c);
  const top = col(c, M, W - 2 * M, M, H * (tall ? 0.3 : 0.24), [
    { s: k.kicker, size: 3.4 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (tall ? 9 : 7.6) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.2, align: 'center' },
  ], { anchor: 'top', align: 'center' });
  an(top.o.Kicker, E('fade', 0));
  an(top.o.Headline, E('rise', 150));
  const bigS = (tall ? 20 : 15) * u;
  const avail = H - M - 14 * u - top.bottom - 5 * u - (4.5 * u + bigS * 1.05 + (tall || c.H > c.W * 1.1 ? 11 : 6) * u);
  const R = Math.max(14 * u, Math.min(W * 0.38, tall ? H * 0.2 : avail));
  const cx = W / 2, cy = top.bottom + 5 * u + R;
  const a0 = Math.PI, a1 = Math.PI * 2;
  const pct = Math.max(5, Math.min(95, parseInt(String(k.off ?? '50').replace(/\D/g, ''), 10) || 50)) / 100;
  const t = R * 0.16;
  const box = { x: cx - R, y: cy - R, w: 2 * R, h: R };
  const sh = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) - box.x) * 10) / 10} ${Math.round((Number(b) - box.y) * 10) / 10}`);
  an(c.path(box.x, box.y, box.w, box.h + 1, sh(arcBand(cx, cy, R, t, a0, a1)), alpha(ink, 0.14), 'Gauge track'), E('fade', 400));
  an(c.path(box.x, box.y, box.w, box.h + 1, sh(arcBand(cx, cy, R, t, a0, a0 + Math.PI * pct)), { t: 'linear', angle: 0, stops: [{ o: 0, c: pal.accent2 }, { o: 1, c: acc }] }, 'Gauge fill'), E('wipe', 600, 900));
  an(c.path(box.x, box.y, box.w, box.h + 1, sh(arcTicks(cx, cy, R - t - 1.4 * u, 1.6 * u, 0.35 * u, 20, a0, a1)), alpha(ink, 0.5), 'Gauge ticks'), E('fade', 700));
  const na = a0 + Math.PI * pct;
  const nb = { x: cx - R, y: cy - R, w: 2 * R, h: R + 3 * u };
  const nd = needle(cx, cy, R * 0.82, 1.4 * u, na).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) - nb.x) * 10) / 10} ${Math.round((Number(b) - nb.y) * 10) / 10}`);
  an(c.path(nb.x, nb.y, nb.w, nb.h, nd, ink, 'Needle'), E('pop', 1300), LP('wobble', 3000));
  const up = T(c, lab(k, 'upto', 'up to'), cx - R, cy + 3.5 * u, 2 * R, 3.2 * u, alpha(ink, 1), { name: 'Up to', role: 'label', align: 'center', lines: 1 });
  an(up, E('fade', 1500));
  const big = T(c, k.off, M, up.y + up.h + 0.5 * u, W - 2 * M, bigS, acc, { name: 'Discount', face: G.black(), align: 'center', lines: 1 });
  an(big, E('stomp', 1650));
  const det = col(c, M, W - 2 * M, big.y + big.h + 2.5 * u, Math.max(big.y + big.h + 8 * u, H - M - 14 * u), [
    { s: tall || !c.H || c.H > c.W * 1.1 ? k.sub : undefined, size: 3.4 * u, color: alpha(ink, 1), name: 'Details', lines: 2, align: 'center' },
    { s: k.date, size: 3 * u, color: acc, role: 'label', name: 'Date', lines: 1, gap: 1.2, align: 'center' },
  ], { anchor: 'top', align: 'center' });
  an(det.o.Details, E('fade', 1900));
  an(det.o.Date, E('fade', 2000));
  centerY(c, before, M, H - M - 14 * u);
  an(cta(c, k.cta, W / 2, H - M - 11 * u, 3.3 * u, acc, bg, 'center'), E('pop', 2200), LP('pulse', 1800));
  brandLine(c, k, H - M - 2.6 * u, M, W - M, 2.4 * u, alpha(ink, 0.85), 2300);
  fin(c, k, 8000);
}
const read2 = (col_: string, bg: string) => on(col_, bg, 4.6);

/* 3 */
/** Shopping cart drives in, product shapes drop into the basket; headline + discount beside or below. */
export function r5SaleCart(c: Ctx, k: Copy) {
  const { W, H, u, M, tall, port, sq } = fz(c, 7);
  const pal = c.pal;
  c.bg(pal.bg);
  an(c.rect(0, H * (tall ? 0.6 : sq ? 0.66 : 0.62), W, H, pal.bg2, 'Floor'), E('fade', 0));
  const cw = sq ? W * 0.44 : tall ? W * 0.82 : W * 0.7, chh = cw * 0.72;
  const cx = sq ? W - M - cw : (W - cw) / 2, cyy = H * (tall ? 0.6 : sq ? 0.66 : 0.62) - chh * 0.88;
  const t = cw * 0.035;
  const [frameD, wheels] = cartD(cw, chh, t);
  // items in the basket (behind the frame)
  const items: Obj[] = [];
  const bx = cx + cw * 0.24, bw = cw * 0.66, by = cyy + chh * 0.2;
  const ic = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.4), pal.ink];
  const [bb, bh] = bagD(bw * 0.34, bw * 0.4);
  items.push(c.path(bx + bw * 0.02, by - bw * 0.3, bw * 0.34, bw * 0.4, bb, ic[0]!, 'Item bag'));
  items.push(c.path(bx + bw * 0.02, by - bw * 0.3, bw * 0.34, bw * 0.4, bh, mix(ic[0]!, '#000000', 0.25), 'Item bag handle'));
  items.push(c.rect(bx + bw * 0.38, by - bw * 0.2, bw * 0.28, bw * 0.3, ic[1]!, 'Item box', { radius: 1 * u }));
  items.push(c.ellipse(bx + bw * 0.66, by - bw * 0.16, bw * 0.3, bw * 0.3, ic[2]!, 'Item ball'));
  const [gl, gr, glid, grib] = giftIso(bw * 0.24, bw * 0.28);
  const gx = bx + bw * 0.28, gy = by - bw * 0.36;
  items.push(c.path(gx, gy, bw * 0.24, bw * 0.28, gl, mix(pal.accent2, '#000000', 0.15), 'Item gift left'));
  items.push(c.path(gx, gy, bw * 0.24, bw * 0.28, gr, pal.accent2, 'Item gift right'));
  items.push(c.path(gx, gy, bw * 0.24, bw * 0.28, glid, mix(pal.accent2, '#ffffff', 0.25), 'Item gift lid'));
  items.push(c.path(gx, gy, bw * 0.24, bw * 0.28, grib, pal.accent, 'Item gift ribbon'));
  items.forEach((o, i) => an(o, E('drop', 900 + Math.floor(i / 2) * 160, 600)));
  const cartCol = pal.dark ? pal.ink : pal.ink;
  const fr = c.path(cx, cyy, cw, chh, frameD, cartCol, 'Cart');
  const wh = c.path(cx, cyy, cw, chh, wheels, cartCol, 'Cart wheels');
  an([fr, wh], E('pan-right', 200, 900));
  // text
  const tx = M, tw = sq ? W * 0.45 - M : W - 2 * M;
  const y0 = sq ? M : M, y1 = sq ? H * 0.62 : cyy - 6 * u;
  const res = col(c, tx, tw, y0, y1, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.off, size: (tall ? 26 : sq ? 19 : 22) * u, color: on(pal.accent, pal.bg, 3.2), face: G.black(), name: 'Discount', lines: 1, gap: 0.8 },
    { s: k.head, size: (tall ? 8.4 : 7) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
  ], { anchor: sq ? 'middle' : 'bottom', align: sq ? 'left' : 'center' });
  an(res.o.Kicker, E('fade', 0));
  an(res.o.Discount, E('stomp', 500));
  an(res.o.Headline, E('rise', 650));
  const fy = H * (tall ? 0.6 : sq ? 0.66 : 0.62) + 5 * u;
  const det = col(c, M, W - 2 * M, fy, H - M - 13 * u, [
    { s: k.sub, size: (tall ? 4 : 3.4) * u, color: on(pal.muted, pal.bg2), name: 'Details', lines: 2, align: 'center' },
    { s: k.date, size: (tall ? 3.6 : 3) * u, color: on(pal.ink, pal.bg2), role: 'label', name: 'Date', lines: 1, gap: 1.2, align: 'center' },
  ], { anchor: tall ? 'middle' : 'top', align: 'center' });
  an(det.o.Details, E('fade', 1700));
  an(det.o.Date, E('fade', 1800));
  an(cta(c, k.cta, W / 2, H - M - 10.5 * u, 3.3 * u, pal.accent, pal.onAccent, 'center'), E('pop', 2000), LP('pulse', 1800));
  brandLine(c, k, H - M - 2.4 * u, M, W - M, 2.4 * u, on(pal.muted, pal.bg2), 2100);
  void port;
  fin(c, k, 8000);
}

/* 4 */
/** Split-flap departure board: tiles spell the sale word and the discount, header "now departing" strip. */
export function r5SaleFlap(c: Ctx, k: Copy) {
  const { W, H, u, M, tall } = fz(c, 6);
  const pal = c.pal;
  const board = pal.dark ? pal.bg : '#17181c';
  const tileC = mix(board, '#ffffff', 0.1), tileC2 = mix(board, '#ffffff', 0.06);
  const glyph = '#f5f5f0';
  const acc = pal.dark ? pal.accent : (contrastOk(pal.accent, board) ? pal.accent : pal.accent2);
  c.bg(board);
  const before = snap(c);
  const head = col(c, M, W - 2 * M, M, H * (tall ? 0.22 : 0.2), [
    { s: k.kicker, size: 3.2 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (tall ? 7.6 : 6.4) * u, color: glyph, face: hface(c, k), name: 'Headline', lines: 2, gap: 1, align: 'center' },
  ], { anchor: 'top', align: 'center' });
  an(head.o.Kicker, E('typewriter', 0, 800));
  an(head.o.Headline, E('fade', 200));
  const rows = [String(k.head2 ?? 'SALE').toUpperCase(), String(k.off ?? '50%').toUpperCase()].filter(Boolean);
  const maxN = Math.max(...rows.map((r) => r.length), 4);
  const gap = 1.4 * u;
  const tw = Math.min((W - 2 * M - (maxN - 1) * gap) / maxN, (tall ? 21 : 15) * u);
  const th = tw * 1.38;
  let y = head.bottom + (tall ? 7 : 5) * u;
  let n = 0;
  rows.forEach((row, ri) => {
    const rw = row.length * tw + (row.length - 1) * gap;
    let x = (W - rw) / 2;
    for (const ch of row) {
      const [a, b] = flapD(tw, th, 1 * u, 0.5 * u);
      const p1 = c.path(x, y, tw, th, a, tileC, 'Flap top');
      const p2 = c.path(x, y, tw, th, b, tileC2, 'Flap bottom');
      const t = T(c, ch, x, 0, tw, th * 0.72, ri === 1 ? acc : glyph, { name: `Flap ${ri + 1}-${n + 1}`, face: G.mono(700), align: 'center', lines: 1 });
      t.y = y + (th - t.h) / 2;
      c.overlapOk.add(t.id);
      an([p1, p2, t], E('drop', 500 + n * 110, 420));
      x += tw + gap; n++;
    }
    y += th + gap * 2.2;
  });
  const det = col(c, M, W - 2 * M, y + 3 * u, Math.max(y + 12 * u, H - M - 14 * u), [
    { s: k.sub, size: (tall ? 4 : 3.4) * u, color: mix(glyph, board, 0.15), name: 'Details', lines: 2, align: 'center' },
    { s: k.date, size: (tall ? 3.6 : 3.1) * u, color: acc, role: 'label', name: 'Date', lines: 1, gap: 1.4, align: 'center' },
  ], { anchor: 'top', align: 'center' });
  an(det.o.Details, E('fade', 1800));
  an(det.o.Date, E('fade', 1900));
  centerY(c, before, M, H - M - 14 * u);
  an(cta(c, k.cta, W / 2, H - M - 10.5 * u, 3.3 * u, acc, board, 'center'), E('pop', 2100), LP('pulse', 1800));
  brandLine(c, k, H - M - 2.4 * u, M, W - M, 2.4 * u, mix(glyph, board, 0.3), 2200);
  fin(c, k, 8500);
}
const contrastOk = (a: string, b: string) => on(a, b, 3.2) === a;

/* 5 */
/** Product shelf: headline band + 2x2 (or 2x3 tall) drop-in product frames with price chips. */
export function r5SaleShelf(c: Ctx, k: Copy) {
  const { W, H, u, M, tall } = fz(c, 5);
  const pal = c.pal;
  c.bg(pal.bg2);
  const bandH = H * (tall ? 0.24 : 0.24);
  an(c.rect(0, 0, W, bandH, pal.accent, 'Header band'), E('wipe', 0, 700));
  const ink = pal.onAccent;
  const off = T(c, k.off, W - M - W * 0.34, 0, W * 0.34, (tall ? 15 : 13) * u, ink, { name: 'Discount', face: G.black(), align: 'right', lines: 1 });
  vc(off, bandH / 2);
  an(off, E('stomp', 600));
  const res = col(c, M, W * 0.6 - M, M * 0.8, bandH - M * 0.8, [
    { s: k.kicker, size: 3.1 * u, color: ink, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 6.6 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 0.8 },
  ], { anchor: 'middle' });
  an(res.o.Kicker, E('fade', 250));
  an(res.o.Headline, E('rise', 350));
  const items = parts(lab(k, 'items', 'Item:$10|Item:$12|Item:$14|Item:$16')).map((s) => s.split(':'));
  const cols = 2, rowsN = tall ? 3 : 2;
  const gy0 = bandH + 4 * u, gy1 = H - M - 9 * u, g = 3 * u;
  const cw = (W - 2 * M - g) / cols, ch = (gy1 - gy0 - (rowsN - 1) * g) / rowsN;
  const hints = parts(lab(k, 'photos'));
  for (let i = 0; i < cols * rowsN; i++) {
    const it = items[i % items.length]!;
    const x = M + (i % cols) * (cw + g), y = gy0 + Math.floor(i / cols) * (ch + g);
    const card = c.rect(x, y, cw, ch, pal.surface, `Card ${i + 1}`, { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.1), x: 0, y: 0.5 * u, blur: 1.6 * u } });
    const fr = frame(c, x + 1.6 * u, y + 1.6 * u, cw - 3.2 * u, ch - 9.5 * u, 'rect', hints[i % Math.max(1, hints.length)] || lab(k, 'photo') || undefined, { radius: 1.6 * u, name: `Product ${i + 1}` });
    const nm = T(c, it[0], x + 2 * u, y + ch - 6.6 * u, cw * 0.6, 3 * u, on(pal.ink, pal.surface), { name: `Name ${i + 1}`, lines: 1 });
    vc(nm, y + ch - 4 * u);
    const pr = T(c, it[1] ?? '', x + cw * 0.55, 0, cw * 0.45 - 2 * u, 3.4 * u, on(pal.accent, pal.surface, 4.6), { name: `Price ${i + 1}`, face: G.black(), align: 'right', lines: 1 });
    vc(pr, y + ch - 4 * u);
    an([card, fr, nm, pr], E('pop', 800 + i * 140, 500));
  }
  an(cta(c, k.cta, M, H - M - 6.6 * u, 3.1 * u, pal.ink, pal.bg2, 'left'), E('pop', 1900), LP('pulse', 1800));
  const r = [k.date, k.web ?? k.brand].filter(Boolean).join('  ·  ');
  if (r) an(T(c, r, W * 0.4, H - M - 5.4 * u, W * 0.6 - M, 2.6 * u, on(pal.muted, pal.bg2), { name: 'Footer', align: 'right', lines: 1 }), E('fade', 2000));
  fin(c, k, 8000);
}

/* 6 */
/** Editorial arch: tall arch photo, italic serif title, small round discount badge overlapping the arch. */
export function r5SaleArch(c: Ctx, k: Copy) {
  const { W, H, u, M, tall, sq } = fz(c, 7);
  const pal = c.pal;
  c.bg(pal.bg);
  const aw = sq ? W * 0.42 : W * 0.62, ah = sq ? H - 2 * M : H * (tall ? 0.5 : 0.52);
  const ax = sq ? W - M - aw : (W - aw) / 2, ay = M;
  const outline = c.path(ax - 1.6 * u, ay - 1.6 * u, aw + 3.2 * u, ah + 3.2 * u, archRing(aw + 3.2 * u, ah + 3.2 * u, 0.3 * u), pal.accent, 'Arch outline');
  an(outline, E('fade', 300));
  const ph = photoIn(c, { x: ax, y: ay, w: aw, h: ah }, k, { shape: 'arch' });
  an(ph, E('rise', 0, 900));
  const D = (sq ? 17 : 19) * u;
  const bx = sq ? ax + aw - D * 0.8 : ax + aw - D * 0.7, by = sq ? ay + ah - D * 1.05 : ay + ah - D * 0.75;
  const badge = c.circle(bx + D / 2, by + D / 2, D / 2, pal.accent, 'Badge');
  const bt = T(c, k.off, bx + D * 0.1, 0, D * 0.8, 6.4 * u, pal.onAccent, { name: 'Discount', face: G.serif(), align: 'center', lines: 1, maxH: D * 0.4 });
  const bl = T(c, lab(k, 'offword', 'off'), bx, 0, D, 2.6 * u, pal.onAccent, { name: 'Off', role: 'label', align: 'center', lines: 1 });
  bt.y = by + D / 2 - (bt.h + bl.h) / 2; bl.y = bt.y + bt.h;
  an([badge, bt, bl], E('pop', 900), LP('breathe', 3200));
  const tx = sq ? M : M, tw = sq ? ax - 2 * M - D * 0.3 : W - 2 * M;
  const y0 = sq ? M : ay + ah + 5 * u;
  const before = snap(c);
  const res = col(c, tx, tw, y0, H - M - 10 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1, ls: 0.3 },
    { s: k.head, size: (tall ? 11 : sq ? 9.4 : 10) * u, color: pal.ink, face: hface(c, k, G.playI()), name: 'Headline', lines: sq ? 4 : 2, gap: 1.2 },
    { s: k.sub, size: 3.3 * u, color: pal.muted, name: 'Details', lines: 3, gap: 1.6 },
    { s: k.date, size: 3 * u, color: pal.ink, role: 'label', name: 'Date', lines: 1, gap: 1.8 },
  ], { anchor: sq ? 'middle' : 'top', align: sq ? 'left' : 'center' });
  an(res.o.Kicker, E('fade', 400));
  an(res.o.Headline, E('rise', 550));
  an(res.o.Details, E('fade', 900));
  an(res.o.Date, E('fade', 1050));
  if (!sq) centerY(c, before, y0, H - M - 11 * u);
  const cy = H - M - 6.6 * u;
  an(cta(c, k.cta, sq ? M : W / 2, cy, 3 * u, pal.ink, pal.ink, sq ? 'left' : 'center', { outline: true }), E('pop', 1300));
  fin(c, k, 7500);
}
/** Arch outline ring (w x h, thickness t). */
function archRing(w: number, h: number, t: number) {
  const r = w / 2;
  const outer = [...ellPts(r, r, r, r, 0, 40, Math.PI, Math.PI * 2), [w, h] as [number, number], [0, h] as [number, number]];
  const inner = [...ellPts(r, r, r - t, r - t, 0, 40, Math.PI, Math.PI * 2), [w - t, h - t] as [number, number], [t, h - t] as [number, number]];
  return pp(outer) + hole(inner);
}

/* 7 */
/** Bauhaus blocks: grid of geometric tiles (quarters, halves, discs) with the discount set big in one cell. */
export function r5SaleBlocks(c: Ctx, k: Copy) {
  const { W, H, u, tall, port } = fz(c, 6);
  const pal = c.pal;
  c.bg(pal.surface);
  const cols = 3, rows = tall ? 5 : port ? 4 : 3;
  const cw = W / cols, ch = H / rows;
  const A = [pal.accent, pal.accent2, pal.ink, mix(pal.accent, pal.accent2, 0.5)];
  const r = c.r;
  // reserved: text block = row 0..1 full width (cells 0-5) on tall/port; discount = bottom-left 2x1
  const textRows = tall ? 2 : port ? 2 : 1;
  const discRow = rows - 1;
  let n = 0;
  for (let j = textRows; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (j === discRow && i < 2) continue;
    const x = i * cw, y = j * ch, col_ = A[(i + j * 2 + n) % A.length]!, kind = Math.floor(r() * 4);
    let d = '';
    if (kind === 0) d = pp([[0, 0], ...ellPts(0, 0, cw, ch, 0, 24, 0, Math.PI / 2)]);
    else if (kind === 1) d = pp(ellPts(cw / 2, ch, cw / 2, ch * 0.9, 0, 32, Math.PI, Math.PI * 2));
    else if (kind === 2) d = disc(cw / 2, ch / 2, Math.min(cw, ch) * 0.38, 40);
    else d = pp([[0, ch], [cw, 0], [cw, ch]]);
    an(c.rect(x, y, cw, ch, (i + j) % 2 ? pal.bg : pal.bg2, `Cell ${n + 1}`), E('fade', 200 + n * 60));
    an(c.path(x, y, cw, ch, d, col_, `Shape ${n + 1}`), E('pop', 300 + n * 80, 450));
    n++;
  }
  // discount cell
  const dy = discRow * ch;
  an(c.rect(0, dy, cw * 2, ch, pal.accent, 'Discount cell'), E('wipe', 900, 600));
  const off = T(c, k.off, 3 * u, 0, cw * 2 - 6 * u, ch * 0.66, pal.onAccent, { name: 'Discount', face: hface(c, k, G.black()), lines: 1, align: 'left', maxH: ch * 0.7 });
  vc(off, dy + ch / 2);
  an(off, E('stomp', 1200));
  // text block
  const M = 6 * u, th = textRows * ch;
  const res = col(c, M, W - 2 * M, M, th - M, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (tall ? 10 : port ? 9 : 7.6) * u, color: on(pal.ink, pal.surface), face: hface(c, k, G.black()), name: 'Headline', lines: textRows > 1 ? 3 : 2, gap: 1 },
    { s: [k.sub, k.date].filter(Boolean).join('  ·  '), size: 3.2 * u, color: on(pal.muted, pal.surface), name: 'Details', lines: 2, gap: 1.4 },
  ], { anchor: 'middle' });
  an(res.o.Kicker, E('fade', 0));
  an(res.o.Headline, E('rise', 150));
  an(res.o.Details, E('fade', 500));
  if (k.cta) {
    const bx = cw * 2, cx2 = bx + cw / 2;
    const ctaT = T(c, k.cta, bx + 2 * u, 0, cw - 4 * u, 3.2 * u, on(pal.ink, pal.surface), { name: 'Call to action', role: 'label', align: 'center', lines: 2 });
    an(c.rect(bx, dy, cw, ch, pal.surface, 'CTA cell'), E('fade', 1300));
    vc(ctaT, dy + ch / 2 - 2 * u);
    const ar = c.path(cx2 - 3 * u, ctaT.y + ctaT.h + 1.5 * u, 6 * u, 3 * u, pp([[0, 1.1 * u], [4 * u, 1.1 * u], [4 * u, 0], [6 * u, 1.5 * u], [4 * u, 3 * u], [4 * u, 1.9 * u], [0, 1.9 * u]]), pal.accent, 'Arrow');
    c.front(ctaT);
    an([ctaT, ar], E('fade', 1400), undefined);
    an(ar, E('pan-right', 1500), LP('hop', 1600));
  }
  fin(c, k, 7500);
}

/* 8 */
/** Sticker bomb: full-bleed photo, scrim, rotated die-cut stickers (burst, circle, pill) + headline on the scrim. */
export function r5SaleStickers(c: Ctx, k: Copy) {
  const { W, H, u, M, tall, sq } = fz(c, 7);
  const pal = c.pal;
  c.bg(pal.ink);
  const ph = photoIn(c, { x: 0, y: 0, w: W, h: H }, k, { name: 'Photo frame' });
  an(ph, E('fade', 0, 800));
  const sc = c.rect(0, H * 0.3, W, H * 0.7, { t: 'linear', angle: 90, stops: [{ o: 0, c: alpha('#000000', 0) }, { o: 0.3, c: alpha('#000000', 0.78) }, { o: 1, c: alpha('#000000', 0.94) }] }, 'Scrim');
  an(sc, E('fade', 200));
  // stickers
  const D = (sq ? 30 : 34) * u;
  const s1x = W - M - D, s1y = M;
  an(c.path(s1x, s1y, D, D, burst(D, D, 18, 0.86), pal.accent2, 'Sticker burst', { rot: 8, shadow: { c: alpha('#000000', 0.3), x: 0, y: 0.6 * u, blur: 1.6 * u } }), E('pop', 700), LP('wobble', 2600));
  const s1t = T(c, k.off, s1x + D * 0.14, 0, D * 0.72, 9 * u, on(pal.onAccent2 ?? '#111111', pal.accent2), { name: 'Sticker discount', face: G.black(), align: 'center', lines: 1, maxH: D * 0.34, extra: { rot: 8 } });
  const s1l = T(c, lab(k, 'offword', 'off'), s1x + D * 0.2, 0, D * 0.6, 3 * u, on(pal.onAccent2 ?? '#111111', pal.accent2), { name: 'Sticker off', role: 'label', align: 'center', lines: 1, extra: { rot: 8 } });
  s1t.y = s1y + D / 2 - (s1t.h + s1l.h) / 2; s1l.y = s1t.y + s1t.h;
  an([s1t, s1l], E('pop', 800));
  const w2 = lab(k, 's2', 'New in');
  const p2 = T(c, w2, 0, 0, W * 0.5, 3.6 * u, pal.onAccent, { name: 'Sticker 2 text', role: 'label', align: 'center', lines: 1, extra: { rot: -6 } });
  c.hug(p2);
  const p2w = p2.w + 5 * u, p2h = p2.h + 2.6 * u, p2x = M, p2y = M + (tall ? 8 : 4) * u;
  const s2 = c.rect(p2x, p2y, p2w, p2h, pal.accent, 'Sticker 2', { radius: p2h / 2, rot: -6, stroke: { c: '#ffffff', w: 0.6 * u } });
  p2.x = p2x + 2.5 * u; p2.y = p2y + 1.3 * u; c.front(p2);
  an([s2, p2], E('pop', 1000));
  const w3 = lab(k, 's3');
  if (w3) {
    const D3 = 20 * u, x3 = M + 4 * u, y3 = H * (tall ? 0.36 : 0.3);
    const s3 = c.circle(x3 + D3 / 2, y3 + D3 / 2, D3 / 2, '#ffffff', 'Sticker 3', { rot: -10 });
    const t3 = T(c, w3, x3 + D3 * 0.12, 0, D3 * 0.76, 3.2 * u, '#141414', { name: 'Sticker 3 text', role: 'label', align: 'center', lines: 3, maxH: D3 * 0.6, extra: { rot: -10 } });
    vc(t3, y3 + D3 / 2);
    an([s3, t3], E('pop', 1150), LP('hop', 2400));
  }
  const res = col(c, M, W - 2 * M, H * (tall ? 0.56 : 0.5), H - M - 9 * u, [
    { s: k.kicker, size: 3.1 * u, color: on(pal.onAccent2 ?? '#111111', pal.accent2), role: 'label', name: 'Kicker', lines: 1, extra: { bgBox: { c: pal.accent2, pad: 0.8 * u, radius: 0.5 * u } } },
    { s: k.head, size: (tall ? 11 : 9.4) * u, color: '#ffffff', face: hface(c, k, G.black()), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.4 * u, color: '#ffffff', name: 'Details', lines: 2, gap: 1.4, extra: { bgBox: { c: alpha('#000000', 0.55), pad: 0.6 * u, radius: 0.4 * u } } },
  ], { anchor: 'bottom' });
  an(res.o.Kicker, E('fade', 300));
  an(res.o.Headline, E('rise', 450));
  an(res.o.Details, E('fade', 1300));
  const cy = H - M - 6.6 * u;
  an(cta(c, k.cta, M, cy, 3.2 * u, pal.accent2, on(pal.onAccent2 ?? '#111111', pal.accent2), 'left'), E('pop', 1500), LP('pulse', 1800));
  const r2 = [k.date, k.web ?? k.handle].filter(Boolean).join('  ·  ');
  if (r2) an(T(c, r2, W * 0.42, cy + 1.2 * u, W * 0.58 - M, 2.6 * u, '#e0e0e0', { name: 'Footer', align: 'right', lines: 1 }), E('fade', 1600));
  fin(c, k, 8000);
}

void seal; void slashes; void sparkles; void thick; void starPts; void hc; void memphis; void isDark; void rrect; void ONE;
