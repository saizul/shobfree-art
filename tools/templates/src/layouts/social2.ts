/**
 * WP10-B square / portrait social layouts (Facebook, Instagram, sale, announcement, quote).
 * u = 1 % of the short side. Original layouts written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow, bbox, moveY } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { pill, footer, iconRow, iconList } from './common.ts';
import * as K from './social2kit.ts';

const hasBn = (s?: string) => !!s && /[ঀ-৿]/.test(s);
const dark = (c: string, t = 0.2) => mix(c, '#000000', t);

/** Giant sale numeral with a hollow ghost copy behind, headline under it, ink footer band. */
export function megaNumeral(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  const [num, unit] = K.splitNum(k.off ?? '50%');
  const g = c.text(num, { x: -4 * u, y: H * 0.04, w: W * 1.15, size: 78 * u, role: 'num', name: 'Ghost numeral', color: pal.accent, maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.3), w: 0.45 * u }, rot: -7 } });
  c.overlapOk.add(g.id);
  c.path(W - 24 * u, H * 0.5 - 10 * u, 20 * u, 20 * u, A.dotGrid(20 * u, 20 * u, 6, 6, 0.6 * u), pal.ink, 'Dot grid', { opacity: 0.35 });
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Tag' });
  if (k.brand) c.text(k.brand, { x: W / 2, y: M + 0.6 * u, w: W / 2 - M, size: 2.7 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 });
  const n = c.text(num, { x: M - 1 * u, y: M + 9 * u, w: W * 0.6, size: 44 * u, role: 'num', name: 'Number', color: pal.accent, maxLines: 1, lineH: 0.9 });
  c.hug(n);
  const ux = n.x + n.w + 2 * u, uw = W - M - ux;
  const ut = unit ? c.text(unit, { x: ux, y: n.y + n.h * 0.06, w: uw, size: 17 * u, role: 'num', name: 'Unit', color: pal.accent, maxLines: 1, lineH: 0.95 }) : null;
  c.text(k.note ?? 'OFF', { x: ux, y: ut ? ut.y + ut.h + 1 * u : n.y + n.h * 0.3, w: uw, size: 6.5 * u, role: 'head', name: 'Offer label', color: pal.ink, maxLines: 2 });
  const bandH = 10 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.78, size: 3.7 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: n.y + n.h + 3 * u, y1: H - bandH - 4 * u, gap: (s) => [2.5 * u * s, 4 * u * s], anchor: 'middle' },
  );
  c.rect(0, H - bandH, W, bandH, pal.ink, 'Footer band');
  footer(c, { y: H - bandH + 2.2 * u, x0: M, x1: W - M, size: 2.7 * u, color: pal.bg, left: k.date, right: k.web ?? k.phone ?? k.handle });
}

/** Bento grid: headline tile, photo tile, dark detail tile and a sticker on the joint. */
export function bentoGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u, g = 2.2 * u;
  const iw = W - 2 * M, ih = H - 2 * M, topH = ih * 0.5;
  c.bg(pal.bg2);
  c.rect(M, M, iw, topH, lin(135, pal.accent, dark(pal.accent, 0.22)), 'Headline tile', { radius: 4 * u });
  c.path(M + iw - 26 * u, M + 4 * u, 22 * u, 22 * u, A.dotGrid(22 * u, 22 * u, 6, 6, 0.6 * u), pal.onAccent, 'Dot grid', { opacity: 0.3 });
  c.path(M + iw - 46 * u, M + topH - 30 * u, 46 * u, 30 * u, A.ring(46 * u, 46 * u, 1 * u), withAlpha(pal.onAccent, 0.16), 'Ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M + 6 * u, y: 0, w: iw * 0.7, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M + 6 * u, y: 0, w: iw * 0.84, size: 9.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent }),
    ],
    { y0: M + 6 * u, y1: M + topH - 6 * u, gap: () => 2.5 * u, anchor: 'bottom' },
  );
  const y = M + topH + g, bh = ih - topH - g, bw = (iw - g) / 2;
  K.photo(c, k.labels?.photo ?? 'city', M, y, bw, bh, 'rounded');
  const tx = M + bw + g;
  c.rect(tx, y, bw, bh, pal.ink, 'Detail tile', { radius: 4 * u });
  c.icon(k.icon ?? 'lucide:sparkles', tx + 5 * u, y + 5 * u, 7 * u, pal.accent, 'Tile icon');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: tx + 5 * u, y: 0, w: bw - 10 * u, size: 3.7 * u * s, name: 'Details', color: pal.bg }) : null,
      k.price ? c.text(k.price, { x: tx + 5 * u, y: 0, w: bw - 10 * u, size: 6.5 * u * s, role: 'num', name: 'Price', color: pal.bg, maxLines: 1 }) : null,
      k.cta ? pill(c, k.cta, { x: tx + 5 * u, y: 0, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action', maxW: bw - 12 * u }) : null,
    ],
    { y0: y + 15 * u, y1: y + bh - 5 * u, gap: (s) => [2.5 * u * s, 3 * u * s], anchor: 'bottom' },
  );
  const sr = 7.5 * u, scx = M + bw + g / 2, scy = y - g / 2;
  c.path(scx - sr * 1.25, scy - sr * 1.25, sr * 2.5, sr * 2.5, A.scallop(sr * 2.5, sr * 2.5, 16), pal.accent2, 'Sticker', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 2 * u) });
  c.icon(k.icons?.[0] ?? 'lucide:star', scx - sr * 0.6, scy - sr * 0.6, sr * 1.2, pal.onAccent2 ?? pal.ink, 'Sticker icon');
}

/** Coupon card with notches, big discount, perforation and a dashed code box. */
export function couponCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(150, pal.accent, dark(pal.accent, 0.25)));
  c.path(0, 0, W, H, K.hatch(W, H, 26, 0.5 * u), withAlpha(pal.onAccent, 0.07), 'Hatch texture');
  const topEnd = H * 0.3;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, align: 'center', maxLines: 2 }),
    ],
    { y0: M, y1: topEnd - 2 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  const cw = W - 2 * M, ch = H * 0.44, cx0 = M, cy0 = topEnd + 1 * u;
  c.path(cx0, cy0, cw, ch, K.couponD(cw, ch, 4.5 * u, 3 * u), pal.surface, 'Coupon', { shadow: shadow(withAlpha('#000000', 0.25), 0, 1.5 * u, 4 * u) });
  const perfY = cy0 + ch * 0.66;
  c.fitStack(
    (s) => [
      c.text(k.off ?? '20%', { x: cx0 + 6 * u, y: 0, w: cw - 12 * u, size: 22 * u * s, role: 'num', name: 'Discount', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.95 }),
      c.text(k.note ?? 'OFF', { x: cx0 + 6 * u, y: 0, w: cw - 12 * u, size: 4 * u, role: 'label', name: 'Discount label', color: pal.ink, align: 'center', maxLines: 1 }),
    ],
    { y0: cy0 + 3 * u, y1: perfY - 2.5 * u, gap: () => 0.8 * u, anchor: 'middle' },
  );
  c.shape('line', cx0 + 9 * u, perfY - 0.2 * u, cw - 13 * u, 0.4 * u, pal.muted, 'Perforation', { stroke: { c: withAlpha(pal.muted, 0.7), w: 0.3 * u, dash: [1.2 * u, 1 * u], cap: 'round' } });
  c.icon('lucide:scissors', cx0 + 3.5 * u, perfY - 2.2 * u, 4.4 * u, pal.muted, 'Scissors');
  const lab = c.text(k.labels?.code ?? 'Use code', { x: cx0 + 6 * u, y: 0, w: cw * 0.4, size: 3 * u, role: 'label', name: 'Code label', color: pal.muted, maxLines: 1 });
  c.hug(lab);
  const code = c.text(k.cta ?? 'SAVE20', { x: 0, y: 0, w: cw * 0.5, size: 5 * u, role: 'num', name: 'Code', color: pal.ink, align: 'center', maxLines: 1 });
  c.hug(code);
  const boxW = code.w + 6 * u, boxH = code.h + 2.4 * u;
  const rowW = lab.w + 3 * u + boxW, rx = cx0 + (cw - rowW) / 2, rowCy = perfY + (cy0 + ch - perfY) / 2;
  lab.x = rx; lab.y = rowCy - lab.h / 2;
  c.rect(rx + lab.w + 3 * u, rowCy - boxH / 2, boxW, boxH, withAlpha(pal.accent, 0.08), 'Code box', { radius: 1.2 * u, stroke: { c: pal.accent, w: 0.35 * u, dash: [1.2 * u, 0.8 * u] } });
  code.x = rx + lab.w + 6 * u; code.y = rowCy - code.h / 2;
  c.front(code);
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M + 2 * u, y: 0, w: W - 2 * M - 4 * u, size: 3.6 * u * s, name: 'Details', color: pal.onAccent, align: 'center', maxLines: 3 }) : null,
      k.date || k.web ? c.text([k.date, k.web].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Footer', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: cy0 + ch + 3 * u, y1: H - M * 0.8, gap: () => 2.5 * u, anchor: 'middle' },
  );
}

/** Opening / announcement: medallion with tick ring and curved kicker, centred text under it. */
export function stampCircle(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(rad(0.5, 0.3, 0.9, pal.bg2, pal.bg));
  const cx = W / 2, cy = H * (H / W > 1.1 ? 0.3 : 0.33), R = 19 * u, TR = R + 7 * u;
  c.path(cx - TR - 14 * u, cy - TR - 4 * u, 2 * TR + 28 * u, 2 * TR + 8 * u, A.sparkleField(2 * TR + 28 * u, 2 * TR + 8 * u, r, 7, 1.5 * u, 3.5 * u), pal.accent2, 'Sparkles');
  c.path(cx - TR, cy - TR, 2 * TR, 2 * TR, K.ticks(2 * TR, 2 * TR, 72, 1.6 * u, 0.32 * u, 6, 3 * u), pal.accent, 'Tick ring');
  c.circle(cx, cy, R, lin(140, pal.accent, dark(pal.accent, 0.2)), 'Medallion', { shadow: shadow(withAlpha('#000000', 0.22), 0, 1.2 * u, 3.5 * u) });
  c.path(cx - R + 2 * u, cy - R + 2 * u, 2 * R - 4 * u, 2 * R - 4 * u, A.ring(2 * R - 4 * u, 2 * R - 4 * u, 0.35 * u), withAlpha(pal.onAccent, 0.7), 'Inner ring');
  const hasNote = !!k.note;
  c.icon(k.icon ?? 'lucide:store', cx - 8 * u, cy - (hasNote ? 11 * u : 8 * u), 16 * u, pal.onAccent, 'Medallion icon');
  if (hasNote) c.text(k.note, { x: cx - R + 5 * u, y: cy + 6.5 * u, w: 2 * R - 10 * u, size: 2.8 * u, role: 'label', name: 'Medallion label', color: pal.onAccent, align: 'center', maxLines: 1 });
  const rows = [k.date && { icon: 'lucide:calendar', text: k.date }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M * 1.4, y: 0, w: W - 2.8 * M, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center' }) : null,
      rows.length ? iconRow(c, rows, { y: 0, x0: M, x1: W - M, size: 3 * u, color: pal.ink, iconColor: pal.accent, center: true }) : null,
    ],
    { y0: cy + TR + 4 * u, y1: H - M - 5 * u, gap: (s) => [2 * u, 2.5 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 1.5 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Full-bleed photo on top, slanted colour band carrying the headline, details below. */
export function photoBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const ph = H * 0.6;
  K.photo(c, k.labels?.photo ?? 'city', 0, 0, W, ph, K.MASK.full);
  const bandH = 19 * u, bcy = ph - 2 * u;
  c.rect(-W * 0.1, bcy - bandH / 2 + 2.4 * u, W * 1.2, bandH, pal.accent2, 'Band shadow', { rot: -4 });
  c.rect(-W * 0.1, bcy - bandH / 2, W * 1.2, bandH, pal.accent, 'Band', { rot: -4 });
  const t = c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8 * u, role: 'head', name: 'Headline', color: pal.onAccent, align: 'center', maxLines: 2, maxH: bandH - 4 * u, extra: { rot: -4 } });
  t.y = bcy - t.h / 2;
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.8 * u, bg: pal.bg, color: pal.ink, name: 'Tag' });
  if (k.price) {
    const R = 11 * u, cx = W - M - R, cy = M + R;
    c.path(cx - R, cy - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 18), pal.accent2, 'Price badge', { rot: 8, shadow: shadow(withAlpha('#000000', 0.25), 0, 0.8 * u, 2.5 * u) });
    const p = c.text(k.price, { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 5 * u, role: 'num', name: 'Price', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1 });
    p.y = cy - p.h / 2;
  }
  const rows = [k.place && { icon: 'lucide:map-pin', text: k.place }, k.phone && { icon: 'lucide:phone', text: k.phone }, k.time && { icon: 'lucide:clock', text: k.time }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.8 * u * s, name: 'Subheading', color: pal.ink, align: 'center', maxLines: 3 }) : null,
      rows.length ? iconRow(c, rows, { y: 0, x0: M, x1: W - M, size: 2.8 * u, color: pal.muted, iconColor: pal.accent, center: true }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: ph + bandH / 2 + 4 * u, y1: H - M * 0.8, gap: (s) => [3 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}

/** Menu board: dish names with dotted leaders and prices, round food photo in the corner. */
export function menuBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, A.frameD(W - 6 * u, H - 6 * u, 0.3 * u), withAlpha(pal.accent, 0.6), 'Frame');
  const PR = 18 * u;
  c.circle(W - M - PR + 7 * u, M + PR - 9 * u, PR + 2.2 * u, pal.accent, 'Photo ring');
  K.photo(c, 'food', W - M - 2 * PR + 7 * u, M - 9 * u, 2 * PR, 2 * PR, 'circle');
  c.path(W - M - 2 * PR - 2 * u, M + 2 * PR - 12 * u, 12 * u, 12 * u, A.sparkle(12 * u, 12 * u), pal.accent2, 'Sparkle');
  const headW = W - 2 * M - 2 * PR + 2 * u;
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: headW, size: 6 * u * s, role: 'script', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: headW, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    ],
    { y0: M, y1: M + 2 * PR - 6 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 6).map((s) => s.split('|'));
  const listY0 = Math.max(top.bottom, M + 2 * PR - 9 * u) + 4 * u;
  const footY = H - M - 7 * u;
  c.fitStack(
    (s) =>
      items.map(([name, price, desc]) => {
        const sz = 5 * u * s;
        const n = c.text(name, { x: M, y: 0, w: W * 0.58, size: sz, role: 'head', weight: 600, name: 'Dish', color: pal.ink, maxLines: 1 });
        c.hug(n);
        const p = c.text(price ?? '', { x: W * 0.6, y: 0, w: W - M - W * 0.6, size: sz, role: 'num', name: 'Dish price', color: pal.accent, align: 'right', maxLines: 1 });
        c.hug(p);
        const ly = n.y + n.h * 0.7;
        const lead = c.shape('line', n.x + n.w + 1.5 * u, ly, Math.max(2 * u, p.x - n.x - n.w - 3 * u), 0.5 * u, pal.muted, 'Leader', { stroke: { c: withAlpha(pal.muted, 0.6), w: 0.35 * u, dash: [0.4 * u, 1.1 * u], cap: 'round' } });
        const out: Obj[] = [n, p, lead];
        if (desc) out.push(c.text(desc, { x: M, y: n.y + n.h + 0.4 * u, w: W * 0.7, size: 2.7 * u, name: 'Dish note', color: pal.muted, maxLines: 1 }));
        return out;
      }),
    { y0: listY0, y1: footY - 4 * u, gap: (s) => 3.6 * u * s, anchor: 'top' },
  );
  const row = [k.phone && { icon: 'lucide:phone', text: k.phone }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.line(M, footY, W - 2 * M, withAlpha(pal.ink, 0.25), 0.12 * u, 'Divider');
  if (row.length) iconRow(c, row, { y: footY + 2.5 * u, x0: M, x1: W - M, size: 2.8 * u, color: pal.ink, iconColor: pal.accent, center: true });
}

/** Product spotlight: squircle photo, rotated discount tag, feature list beside, price row. */
export function priceTag(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(lin(140, pal.bg, pal.bg2));
  const top = H * 0.27;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    ],
    { y0: M, y1: top, gap: () => 1.5 * u, anchor: 'bottom' },
  );
  const pw = W * 0.5, phh = H - top - 4 * u - 20 * u;
  const py = top + 4 * u;
  c.path(M - 4 * u, py - 2 * u, pw + 8 * u, phh + 6 * u, A.blob(pw + 8 * u, phh + 6 * u, r, 7, 0.14), withAlpha(pal.accent2, 0.6), 'Blob');
  K.photo(c, k.labels?.photo ?? 'fashion', M, py, pw, phh, 'squircle', undefined, { shadow: shadow(withAlpha('#000000', 0.18), 0, 1.2 * u, 4 * u) });
  if (k.off) {
    const tw = 26 * u, th = 11 * u, tx = M + pw - tw * 0.55, ty = py + 3 * u;
    c.path(tx, ty, tw, th, K.tagD(tw, th, 1.5 * u), pal.accent, 'Tag', { rot: -10, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 1.5 * u) });
    const t = c.text(k.off, { x: tx + th * 0.5, y: 0, w: tw - th * 0.65, size: 5.5 * u, role: 'num', name: 'Discount', color: pal.onAccent, align: 'center', maxLines: 1, extra: { rot: -10 } });
    t.y = ty + th / 2 - t.h / 2;
    t.x = tx + th * 0.42 + (tw - th * 0.42 - t.w) / 2;
  }
  const fx = M + pw + 6 * u, fw = W - M - fx;
  const items = (k.items ?? []).slice(0, 4).map((t, i) => ({ icon: k.icons?.[i] ?? 'lucide:check', text: t }));
  c.fitStack(
    (s) => [iconList(c, items, { x: fx, y: 0, w: fw, size: 3.4 * u * s, color: pal.ink, iconColor: pal.onAccent, iconBg: pal.accent, gap: 2.4 * u * s }).objs],
    { y0: py, y1: py + phh, gap: () => 0, anchor: 'middle' },
  );
  const rowY = py + phh + 5 * u;
  if (k.price) {
    const p = c.text(k.price, { x: M, y: rowY, w: W * 0.4, size: 7.5 * u, role: 'num', name: 'Price', color: pal.ink, maxLines: 1, lineH: 1.05 });
    c.hug(p);
    if (k.old) {
      const o = c.text(k.old, { x: p.x + p.w + 2.5 * u, y: 0, w: W * 0.22, size: 3.6 * u, name: 'Old price', color: pal.muted, maxLines: 1, extra: { strike: true } });
      c.hug(o);
      o.y = p.y + p.h - o.h - 0.6 * u;
    }
    if (k.cta) {
      const b = pill(c, k.cta, { x: W - M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action', maxW: W * 0.34 });
      moveY(b, p.y + p.h / 2 - (b[0].y + b[0].h / 2));
    }
  }
}

/** Numbered reasons ("why choose us"), header block and a CTA bar. */
export function numberedPoints(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(W - 34 * u, -8 * u, 44 * u, 44 * u, K.halftone(44 * u, 44 * u, 9, 9, 1.6 * u, 'xy'), withAlpha(pal.accent, 0.35), 'Halftone');
  c.rect(0, 0, 1.6 * u, H, pal.accent, 'Edge bar');
  const barH = 13 * u;
  const head = c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.7 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.8, size: 8 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    ],
    { y0: M, y1: H * 0.36, gap: () => 3 * u, anchor: 'top' },
  );
  const bn = hasBn(k.head);
  const items = (k.items ?? []).slice(0, 4);
  c.fitStack(
    (s) =>
      items.map((t, i) => {
        const num = String(i + 1).padStart(2, '0');
        const n = c.text(bn ? K.bnDigits(num) : num, { x: M, y: 0, w: 15 * u, size: 8 * u * s, role: 'num', name: 'Number', color: pal.accent, maxLines: 1, lineH: 1 });
        const tt = c.text(t, { x: M + 17 * u, y: 0, w: W - 2 * M - 17 * u, size: 3.9 * u * s, role: 'body', weight: 500, name: 'Point', color: pal.ink, maxLines: 2 });
        tt.y = n.y + (n.h - tt.h) / 2;
        const rule = c.line(M + 17 * u, Math.max(n.y + n.h, tt.y + tt.h) + 2 * u, W - 2 * M - 17 * u, withAlpha(pal.ink, 0.12), 0.1 * u, 'Rule');
        return [n, tt, rule];
      }),
    { y0: head.bottom + 4 * u, y1: H - barH - 4 * u, gap: (s) => 1.5 * u * s, anchor: 'middle' },
  );
  c.rect(0, H - barH, W, barH, pal.ink, 'CTA bar');
  const left = k.cta ? c.text(k.cta, { x: M, y: 0, w: W * 0.52, size: 3.4 * u, role: 'head', weight: 700, name: 'Call to action', color: pal.bg, maxLines: 1 }) : null;
  if (left) left.y = H - barH / 2 - left.h / 2;
  if (k.phone) {
    const t = c.text(k.phone, { x: W / 2, y: 0, w: W / 2 - M, size: 3.2 * u, role: 'num', name: 'Phone', color: pal.bg, align: 'right', maxLines: 1 });
    t.y = H - barH / 2 - t.h / 2;
  }
}

/** Impact stats: headline, three stat cards over the top edge of a slanted photo. */
export function statsHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const py = H * 0.56;
  K.photo(c, k.labels?.photo ?? 'bangladesh', 0, py, W, H - py, K.MASK.cutTop);
  c.rect(0, py, W, H - py, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(pal.ink, 0) }, { o: 1, c: withAlpha(pal.ink, 0.35) }] }, 'Photo shade');
  c.path(W - 30 * u, M, 24 * u, 24 * u, A.ring(24 * u, 24 * u, 1 * u), withAlpha(pal.accent, 0.5), 'Ring');
  const cardY = py - 4 * u, cardH = 21 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.7, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.8, size: 3.6 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: M, y1: cardY - 4 * u, gap: (s) => [2 * u, 2.5 * u * s], anchor: 'middle' },
  );
  const stats = (k.stats ?? []).slice(0, 3);
  const g = 2.5 * u, cw = (W - 2 * M - g * (stats.length - 1)) / Math.max(1, stats.length);
  stats.forEach((st, i) => {
    const x = M + i * (cw + g);
    c.rect(x, cardY, cw, cardH, i === 1 ? pal.accent : pal.surface, 'Stat card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 1 * u, 3 * u) });
    const col = i === 1 ? pal.onAccent : pal.ink;
    c.fitStack(
      (s) => [
        c.text(st.v, { x: x + 2 * u, y: 0, w: cw - 4 * u, size: 8.5 * u * s, role: 'num', name: 'Stat value', color: i === 1 ? pal.onAccent : pal.accent, align: 'center', maxLines: 1, lineH: 1 }),
        c.text(st.l, { x: x + 2 * u, y: 0, w: cw - 4 * u, size: 2.6 * u, role: 'label', name: 'Stat label', color: col, align: 'center', maxLines: 2 }),
      ],
      { y0: cardY + 2.5 * u, y1: cardY + cardH - 2.5 * u, gap: () => 1 * u, anchor: 'middle' },
    );
  });
  if (k.brand) pill(c, k.brand, { x: M, y: H - M - 6 * u, size: 2.8 * u, bg: pal.bg, color: pal.ink, name: 'Brand' });
  if (k.web) pill(c, k.web, { x: W - M, y: H - M - 6 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Website' });
}

/** Customer review: stars, quote on a card, initials avatar, brand line. */
export function reviewCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(165, pal.bg2, pal.bg));
  c.path(W - 44 * u, H - 40 * u, 52 * u, 40 * u, A.quoteMarks(52 * u, 40 * u), withAlpha(pal.accent2, 0.55), 'Big quote marks');
  c.path(-10 * u, -10 * u, 34 * u, 34 * u, A.dotGrid(34 * u, 34 * u, 8, 8, 0.6 * u), pal.accent, 'Dot grid', { opacity: 0.3 });
  if (k.kicker) c.text(k.kicker, { x: M, y: M, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.ink, align: 'center', maxLines: 1 });
  const cy = M + 8 * u, ch = H - cy - M - 9 * u;
  c.rect(M, cy, W - 2 * M, ch, pal.surface, 'Card', { radius: 4 * u, shadow: shadow(withAlpha('#000000', 0.12), 0, 1.5 * u, 5 * u) });
  const ix = M + 7 * u, iw = W - 2 * M - 14 * u;
  const initials = (k.author ?? 'A').replace(/^[—–-]\s*/, '').split(/\s+/).map((w) => [...w][0] ?? '').join('').slice(0, 2);
  c.fitStack(
    (s) => [
      c.path(W / 2 - 17 * u, 0, 34 * u, 6 * u, K.starRow(5, 6 * u, 1 * u), pal.accent, 'Stars'),
      c.text(k.quote ?? k.head, { x: ix, y: 0, w: iw, size: 5.2 * u * s, role: 'head', name: 'Review', color: pal.ink, align: 'center' }),
      (() => {
        const av = c.circle(0, 0, 4.5 * u, pal.accent, 'Avatar');
        const it = c.text(initials, { x: 0, y: 0, w: 9 * u, size: 3.4 * u, role: 'label', name: 'Initials', color: pal.onAccent, align: 'center', maxLines: 1 });
        const a = c.text(k.author ?? '', { x: 0, y: 0, w: iw * 0.6, size: 3 * u, role: 'head', weight: 700, name: 'Author', color: pal.ink, maxLines: 1 });
        c.hug(a);
        const rl = k.role ? c.text(k.role, { x: 0, y: 0, w: iw * 0.6, size: 2.6 * u, name: 'Author role', color: pal.muted, maxLines: 1 }) : null;
        if (rl) c.hug(rl);
        const tw = Math.max(a.w, rl?.w ?? 0), total = 9 * u + 2.5 * u + tw, x0 = W / 2 - total / 2;
        av.x = x0; av.y = 0; it.x = x0; it.y = 4.5 * u - it.h / 2;
        a.x = x0 + 11.5 * u; rl && (rl.x = a.x);
        const th = a.h + (rl ? rl.h : 0);
        a.y = 4.5 * u - th / 2; if (rl) rl.y = a.y + a.h;
        return rl ? [av, it, a, rl] : [av, it, a];
      })(),
    ],
    { y0: cy + 6 * u, y1: cy + ch - 6 * u, gap: (s) => [4 * u * s, 5 * u * s], anchor: 'middle' },
  );
  footer(c, { y: H - M - 4 * u, x0: M, x1: W - M, size: 2.6 * u, color: pal.muted, left: k.brand, right: k.handle ?? k.web });
}

/** Before / after: two photos with labels and a round divider handle. */
export function beforeAfter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u, g = 2 * u;
  c.bg(pal.bg);
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
    ],
    { y0: M, y1: H * 0.25, gap: () => 1.5 * u, anchor: 'middle' },
  );
  const py = Math.max(top.bottom, H * 0.25) + 3 * u, phh = H * 0.5, pw = (W - 2 * M - g) / 2;
  const theme = k.labels?.photo ?? 'beauty';
  K.photo(c, theme, M, py, pw, phh, 'rounded', lin(160, mix(pal.deco, '#808080', 0.35), mix(pal.accent2, '#808080', 0.45)));
  K.photo(c, theme, M + pw + g, py, pw, phh, 'rounded');
  pill(c, k.labels?.before ?? 'Before', { x: M + 3 * u, y: py + phh - 9 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Before label' });
  pill(c, k.labels?.after ?? 'After', { x: M + pw + g + 3 * u, y: py + phh - 9 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'After label' });
  c.circle(W / 2, py + phh / 2, 6.5 * u, pal.bg, 'Handle', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.6 * u, 2.5 * u) });
  c.icon('lucide:arrow-right', W / 2 - 3.6 * u, py + phh / 2 - 3.6 * u, 7.2 * u, pal.accent, 'Handle icon');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M * 1.5, y: 0, w: W - 3 * M, size: 3.6 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: py + phh + 3 * u, y1: H - M * 0.8, gap: () => 3 * u, anchor: 'middle' },
  );
}

/** Countdown: tick ring with progress arc around a big number. */
export function countdownRing(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(rad(0.5, 0.5, 0.75, pal.bg2, pal.bg));
  const R = (H / W > 1.1 ? 21 : 17) * u, cx = W / 2, cy = H * 0.55;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
    ],
    { y0: M, y1: cy - R - 7 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
  c.path(cx - R - 3 * u, cy - R - 3 * u, 2 * R + 6 * u, 2 * R + 6 * u, K.ticks(2 * R + 6 * u, 2 * R + 6 * u, 60, 1.4 * u, 0.3 * u, 5, 2.4 * u), withAlpha(pal.ink, 0.35), 'Ticks');
  c.path(cx - R, cy - R, 2 * R, 2 * R, A.ring(2 * R, 2 * R, 2.4 * u), withAlpha(pal.accent, 0.18), 'Track');
  c.path(cx - R, cy - R, 2 * R, 2 * R, K.arcSector(2 * R, 2 * R, 2.4 * u, -90, 170), pal.accent, 'Progress');
  c.circle(cx, cy - R + 1.2 * u, 1.9 * u, pal.accent2, 'Progress dot');
  c.fitStack(
    () => [
      c.text(k.note ?? '3', { x: cx - R + 5 * u, y: 0, w: 2 * R - 10 * u, size: Math.min(24 * u, R * 0.8), role: 'num', name: 'Count', color: pal.ink, align: 'center', maxLines: 1, lineH: 0.95 }),
      c.text(k.labels?.unit ?? 'days left', { x: cx - R + 6 * u, y: 0, w: 2 * R - 12 * u, size: 3.2 * u, role: 'label', name: 'Count label', color: pal.accent, align: 'center', maxLines: 1 }),
    ],
    { y0: cy - R + 5 * u, y1: cy + R - 5 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.5 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: cy + R + 6 * u, y1: H - M * 0.7, gap: () => 2.5 * u, anchor: 'middle' },
  );
}

/** Hiring: stacked display headline with an outlined second line, role chips, details, apply bar. */
export function hiringStack(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(W * 0.55, H * 0.02, W * 0.5, W * 0.5, A.blob(W * 0.5, W * 0.5, r, 7, 0.18), pal.deco, 'Blob');
  c.circle(W - M - 8 * u, M + 8 * u, 8 * u, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:briefcase', W - M - 12 * u, M + 4 * u, 8 * u, pal.onAccent, 'Icon');
  const barH = 12 * u;
  const rows = [k.place && { icon: 'lucide:map-pin', text: k.place }, k.time && { icon: 'lucide:clock', text: k.time }, k.date && { icon: 'lucide:calendar', text: k.date }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.6, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M - 18 * u, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2, lineH: 0.98 }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W - 2 * M, size: 14 * u * s, role: 'head', name: 'Headline outline', color: pal.ink, maxLines: 1, lineH: 0.98, extra: { hollow: true, stroke: { c: pal.ink, w: 0.35 * u } } }) : null,
      k.items?.length ? K.chips(c, k.items, { x: M, y: 0, maxW: W - 2 * M, size: 3 * u * Math.max(s, 0.85), bg: pal.accent, color: pal.onAccent }) : null,
      rows.length ? iconList(c, rows, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * Math.max(s, 0.85), color: pal.ink, iconColor: pal.accent, gap: 1.2 * u }).objs : null,
    ],
    { y0: M, y1: H - barH - 4 * u, gap: (s) => [2 * u, 0.5 * u, 5 * u * s, 5 * u * s], anchor: 'middle' },
  );
  c.rect(0, H - barH, W, barH, pal.accent, 'Apply bar');
  if (k.cta) {
    const t = c.text(k.cta, { x: M, y: 0, w: W - 2 * M - 10 * u, size: 3.4 * u, role: 'head', weight: 700, name: 'Call to action', color: pal.onAccent, maxLines: 1 });
    t.y = H - barH / 2 - t.h / 2;
  }
  c.icon('lucide:arrow-right', W - M - 6 * u, H - barH / 2 - 3 * u, 6 * u, pal.onAccent, 'Arrow');
}

/** Real estate listing: photo, overlapping price chip, spec row with icons. */
export function propertyCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const ph = H * 0.56;
  K.photo(c, k.labels?.photo ?? 'interior', 0, 0, W, ph, K.MASK.full);
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
  if (k.price) {
    const p = c.text(k.price, { x: 0, y: 0, w: W * 0.6, size: 6.5 * u, role: 'num', name: 'Price', color: pal.onAccent, maxLines: 1 });
    c.hug(p);
    const bw = p.w + 8 * u, bh = p.h + 4 * u, bx = M, by = ph - bh / 2;
    c.rect(bx, by, bw, bh, pal.accent, 'Price chip', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, 1 * u, 3 * u) });
    p.x = bx + 4 * u; p.y = by + 2 * u;
    c.front(p);
  }
  const specs = (k.items ?? []).slice(0, 3);
  const icons = k.icons ?? ['lucide:bed-double', 'lucide:bath', 'lucide:ruler'];
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 6.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.place ? iconRow(c, [{ icon: 'lucide:map-pin', text: k.place }], { y: 0, x0: M, x1: W - M, size: 3.2 * u, color: pal.muted, iconColor: pal.accent }) : null,
      specs.length
        ? (() => {
            const out: Obj[] = [];
            const cw = (W - 2 * M) / specs.length;
            out.push(c.rect(M, 0, W - 2 * M, 11 * u, pal.surface, 'Spec bar', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.1), w: 0.15 * u } }));
            specs.forEach((sp, i) => {
              const row = iconRow(c, [{ icon: icons[i] ?? 'lucide:check', text: sp }], { y: 3.6 * u, x0: M + i * cw, x1: M + (i + 1) * cw, size: 3.1 * u, color: pal.ink, iconColor: pal.accent, center: true });
              out.push(...row);
              if (i) out.push(c.rect(M + i * cw, 2.5 * u, 0.2 * u, 6 * u, withAlpha(pal.ink, 0.15), 'Spec divider'));
            });
            return out;
          })()
        : null,
    ],
    { y0: ph + 6 * u, y1: H - M - 6 * u, gap: (s) => [2 * u, 4 * u * s], anchor: 'middle' },
  );
  footer(c, { y: H - M - 4 * u, x0: M, x1: W - M, size: 2.7 * u, color: pal.muted, left: k.phone, right: k.web ?? k.brand, rule: withAlpha(pal.ink, 0.15) });
}

/** Travel postcard: photo + stamp + postmark on a card, tape strip, offer under it. */
export function postcardTravel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.accent);
  c.path(0, H * 0.6, W, H * 0.4, A.waveBand(W, H * 0.4, 2.5 * u, 2, 0.5), withAlpha(pal.onAccent, 0.06), 'Wave');
  const cx = M, cy = M + 3 * u, cw = W - 2 * M, ch = H * 0.6;
  c.rect(cx, cy, cw, ch, pal.surface, 'Postcard', { radius: 1.2 * u, shadow: shadow(withAlpha('#000000', 0.3), 0, 1.5 * u, 4 * u) });
  const pw = cw * 0.58;
  K.photo(c, k.labels?.photo ?? 'travel', cx + 3 * u, cy + 3 * u, pw, ch - 6 * u, 'rounded');
  const rx = cx + pw + 6 * u, rw = cx + cw - 3 * u - rx;
  const sw = Math.min(17 * u, rw * 0.62), sh = sw * 1.2, sx = cx + cw - 3 * u - sw, sy = cy + 4 * u;
  c.rect(sx, sy, sw, sh, pal.accent2, 'Stamp', { radius: 0.6 * u, stroke: { c: pal.surface, w: 0.8 * u, dash: [0.9 * u, 0.7 * u] } });
  c.icon(k.icon ?? 'lucide:plane', sx + sw * 0.22, sy + sh * 0.25, sw * 0.56, pal.onAccent2 ?? pal.ink, 'Stamp icon');
  c.path(sx - 12 * u, sy + sh * 0.45, 14 * u, 9 * u, K.waveLines(14 * u, 9 * u, 4, 0.8 * u, 0.3 * u), withAlpha(pal.ink, 0.35), 'Postmark lines');
  c.path(sx - 16 * u, sy + sh * 0.3, 12 * u, 12 * u, A.ring(12 * u, 12 * u, 0.35 * u), withAlpha(pal.ink, 0.35), 'Postmark ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: rx, y: 0, w: rw, size: 4.4 * u * s, role: 'script', name: 'Greeting', color: pal.accent, maxLines: 2 }) : null,
      c.line(rx, 0, rw, withAlpha(pal.ink, 0.25), 0.12 * u, 'Address line'),
      k.place ? c.text(k.place, { x: rx, y: 0, w: rw, size: 3 * u, role: 'label', name: 'Place', color: pal.ink, maxLines: 2 }) : null,
      c.line(rx, 0, rw, withAlpha(pal.ink, 0.25), 0.12 * u, 'Address line'),
    ],
    { y0: sy + sh + 3 * u, y1: cy + ch - 4 * u, gap: () => 2.2 * u, anchor: 'bottom' },
  );
  c.path(cx + cw * 0.3, cy - 3.5 * u, 22 * u, 6 * u, K.tapeD(22 * u, 6 * u, 5), withAlpha(pal.accent2, 0.85), 'Tape', { rot: -6 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.5 * u * s, name: 'Subheading', color: pal.onAccent, maxLines: 2 }) : null,
      (() => {
        const out: Obj[] = [];
        if (k.price) { const p = c.text(k.price, { x: M, y: 0, w: W * 0.5, size: 5.5 * u, role: 'num', name: 'Price', color: pal.onAccent, maxLines: 1 }); c.hug(p); out.push(p); }
        if (k.cta) { const b = pill(c, k.cta, { x: W - M, y: 0, size: 3 * u, bg: pal.surface, color: pal.ink, anchor: 'right', name: 'Call to action', maxW: W * 0.4 }); if (out[0]) moveY(b, out[0].y + out[0].h / 2 - (b[0].y + b[0].h / 2)); out.push(...b); }
        return out;
      })(),
    ],
    { y0: cy + ch + 4 * u, y1: H - M * 0.8, gap: (s) => [1.5 * u * s, 3 * u * s], anchor: 'middle' },
  );
}

/** Quote with a solid block carrying giant quote marks, highlighted words, author rule. */
export function quoteBlock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.bg(pal.bg);
  const bs = 30 * u;
  c.rect(0, 0, bs + M * 0.4, bs + M * 0.4, pal.accent, 'Block');
  c.path(M * 0.9, M * 0.9, bs - M * 0.8, (bs - M * 0.8) * 0.75, A.quoteMarks(bs - M * 0.8, (bs - M * 0.8) * 0.75), pal.onAccent, 'Quote marks');
  c.path(W - 30 * u, H - 30 * u, 44 * u, 44 * u, A.ring(44 * u, 44 * u, 1.2 * u), withAlpha(pal.accent2, 0.8), 'Ring');
  c.path(W - 22 * u, M, 14 * u, 14 * u, A.dotGrid(14 * u, 14 * u, 5, 5, 0.5 * u), pal.ink, 'Dot grid', { opacity: 0.3 });
  const q = K.rich(k.quote ?? k.head, pal.accent);
  c.fitStack(
    (s) => [
      c.text(q.plain, { x: M, y: 0, w: W - 2 * M, size: 9 * u * s * (H / W > 1.4 ? 1.45 : 1), role: 'head', name: 'Quote', color: pal.ink, ...(q.runs ? { runs: q.runs } : {}) }),
      (() => {
        const ln = c.rect(M, 0, 8 * u, 0.6 * u, pal.accent, 'Author rule');
        const a = c.text(k.author ?? '', { x: M + 11 * u, y: 0, w: W - 2 * M - 11 * u, size: 3.1 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 2 });
        ln.y = a.y + a.h / 2 - 0.3 * u;
        return [ln, a];
      })(),
    ],
    { y0: bs + 6 * u, y1: H - M - 4 * u, gap: () => 4.5 * u, anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M - 1 * u, w: W * 0.5, size: 2.5 * u, name: 'Handle', color: pal.muted, maxLines: 1 });
}

/** Centred quote with highlighted words, corner brackets and a squiggle under it. */
export function quoteHighlight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 11 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(5 * u, 5 * u, W - 10 * u, H - 10 * u, K.corners(W - 10 * u, H - 10 * u, 12 * u, 0.9 * u), pal.accent, 'Corner brackets');
  const q = K.rich(k.quote ?? k.head, pal.accent);
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(q.plain, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s * (H / W > 1.4 ? 1.5 : 1), role: 'head', name: 'Quote', color: pal.ink, align: 'center', ...(q.runs ? { runs: q.runs } : {}) }),
      c.path(W / 2 - 14 * u, 0, 28 * u, 3 * u, K.squiggle(28 * u, 3 * u, 4, 0.7 * u), pal.accent2, 'Squiggle'),
      k.author ? c.text(k.author, { x: M, y: 0, w: W - 2 * M, size: 3.1 * u, role: 'label', name: 'Author', color: pal.ink, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M - 4 * u, gap: (s) => [4 * u * s, 4 * u * s, 3 * u], anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M - 0.5 * u, w: W - 2 * M, size: 2.5 * u, name: 'Handle', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Event line-up: sunrise arcs, big title, date strip, line-up names. */
export function lineupPoster(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const ah = H * 0.34;
  c.path(-W * 0.1, H - ah, W * 1.2, ah, K.arcBands(W * 1.2, ah, 6, 3 * u, 2.4 * u), pal.accent, 'Arcs', { opacity: 0.9 });
  c.path(-W * 0.1 + 1.5 * u, H - ah + 1.5 * u, W * 1.2 - 3 * u, ah - 1.5 * u, K.arcBands(W * 1.2 - 3 * u, ah - 1.5 * u, 6, 1 * u, 4.4 * u), withAlpha(pal.accent2, 0.6), 'Arcs thin');
  c.circle(W / 2, H + 2 * u, 15 * u, pal.accent2, 'Sun');
  const items = (k.items ?? []).slice(0, 5);
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3, lineH: 0.98 }),
      k.date ? (() => {
        const t = c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u, role: 'label', name: 'Date', color: pal.onAccent, align: 'center', maxLines: 1 });
        c.hug(t);
        const b = c.rect(t.x - 3 * u, t.y - 1.4 * u, t.w + 6 * u, t.h + 2.8 * u, pal.accent, 'Date strip', { radius: 0.8 * u });
        c.front(t);
        return [b, t];
      })() : null,
      items.length ? items.map((it, i) => c.text(it, { x: M, y: 0, w: W - 2 * M, size: (i === 0 ? 5 : 3.8) * u * s, role: i === 0 ? 'head' : 'body', weight: i === 0 ? undefined : 600, name: 'Line-up', color: pal.ink, align: 'center', maxLines: 1 })) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u, name: 'Place', color: pal.muted, align: 'center', maxLines: 2 }) : null,
    ].map((g) => (Array.isArray(g) && g.every((x) => x && (x as Obj).type === 'text') && g.length > 1 && (g[0] as Obj).name === 'Line-up' ? stackList(g as Obj[], 1.2 * u) : g)),
    { y0: M, y1: H - ah - 1 * u, gap: (s) => [2 * u, 4 * u * s, 4 * u * s, 3 * u * s], anchor: 'middle' },
  );
  if (k.cta) pill(c, k.cta, { x: W / 2, y: H - M - 9 * u, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' });
}
function stackList(objs: Obj[], gap: number): Obj[] {
  let y = 0;
  for (const o of objs) { o.y = y; y += o.h + gap; }
  return objs;
}

/** Carousel cover: big number disc, headline, swipe cue and page dots. */
export function carouselCover(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.path(W * 0.55, -4 * u, W * 0.5, 22 * u, K.squiggle(W * 0.5, 8 * u, 3, 1.4 * u), pal.accent2, 'Squiggle');
  c.path(W * 0.5, H * 0.08, W * 0.45, H * 0.22, K.plusField(W * 0.45, H * 0.22, r, 6, 3 * u, 0.9 * u), withAlpha(pal.accent, 0.5), 'Plus marks');
  const R = 16 * u, cx = M + R - 4 * u, cy = M + R;
  c.circle(cx, cy, R, pal.accent, 'Number disc', { shadow: shadow(withAlpha(pal.accent, 0.35), 0, 1.5 * u, 4 * u) });
  const n = c.text(k.note ?? '5', { x: cx - R + 3 * u, y: 0, w: 2 * R - 6 * u, size: 19 * u, role: 'num', name: 'Number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  n.y = cy - n.h / 2;
  const footY = H - M - 6 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.78, size: 3.7 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: cy + R + 4 * u, y1: footY - 5 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'middle' },
  );
  c.path(M, footY + 1.8 * u, 12 * u, 2 * u, K.dotsRow(4, 1 * u, 1.6 * u), withAlpha(pal.ink, 0.25), 'Page dots');
  c.circle(M + 1 * u, footY + 2.8 * u, 1 * u, pal.accent, 'Page dot active');
  const sw = c.text(k.cta ?? 'Swipe', { x: W / 2, y: footY, w: W / 2 - M - 8 * u, size: 3.1 * u, role: 'label', name: 'Swipe', color: pal.ink, align: 'right', maxLines: 1 });
  c.icon('lucide:arrow-right', W - M - 6 * u, sw.y + sw.h / 2 - 3 * u, 6 * u, pal.accent, 'Swipe arrow');
  if (k.handle) c.text(k.handle, { x: M + 16 * u, y: footY + 0.6 * u, w: W * 0.4, size: 2.5 * u, name: 'Handle', color: pal.muted, maxLines: 1 });
}

/** Launch spotlight: glow, outlined word behind, round product photo with rings. */
export function spotlightLaunch(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.42, 0.7, mix(pal.bg, pal.accent, 0.28), pal.bg));
  const cy = H * 0.4, R = Math.min(22 * u, H * 0.2);
  if (k.head2) {
    const g = c.text(k.head2, { x: 2 * u, y: 0, w: W - 4 * u, size: 34 * u, role: 'head', name: 'Outline word', color: pal.ink, align: 'center', maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.ink, 0.22), w: 0.35 * u } } });
    g.y = cy - g.h / 2;
    c.overlapOk.add(g.id);
  }
  c.path(W / 2 - R - 9 * u, cy - R - 9 * u, 2 * R + 18 * u, 2 * R + 18 * u, A.ring(2 * R + 18 * u, 2 * R + 18 * u, 0.3 * u), withAlpha(pal.accent, 0.6), 'Ring outer');
  c.path(W / 2 - R - 4 * u, cy - R - 4 * u, 2 * R + 8 * u, 2 * R + 8 * u, A.ring(2 * R + 8 * u, 2 * R + 8 * u, 1 * u), pal.accent, 'Ring');
  c.path(W / 2 - R - 14 * u, cy - R - 12 * u, 2 * R + 28 * u, 2 * R + 24 * u, A.sparkleField(2 * R + 28 * u, 2 * R + 24 * u, r, 6, 1.6 * u, 3.6 * u), pal.accent2, 'Sparkles');
  K.photo(c, k.labels?.photo ?? 'fashion', W / 2 - R, cy - R, 2 * R, 2 * R, 'circle', undefined, { shadow: shadow(withAlpha('#000000', 0.3), 0, 1.5 * u, 5 * u) });
  if (k.kicker) pill(c, k.kicker, { x: W / 2, y: M, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Tag' });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M * 1.4, y: 0, w: W - 2.8 * M, size: 3.6 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: cy + R + 11 * u, y1: H - M * 0.8, gap: (s) => [2 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}

/** Quote on a note card held by tape, lined paper, author bottom right. */
export function quoteNote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  c.rect(0, 0, W, H, { t: 'pattern', id: 'grid', c1: withAlpha(pal.ink, 0.06), c2: pal.bg2, scale: u / 6 }, 'Grid paper');
  const M = 9 * u, px = M, py = M + 3 * u, pw = W - 2 * M, phh = H - 2 * M - 6 * u;
  c.rect(px + 1.5 * u, py + 1.5 * u, pw, phh, withAlpha(pal.accent, 0.9), 'Back sheet', { rot: 2.5 });
  c.rect(px, py, pw, phh, pal.surface, 'Note', { radius: 0.6 * u, shadow: shadow(withAlpha('#000000', 0.15), 0, 1 * u, 3 * u) });
  for (let i = 1; i <= 9; i++) c.line(px + 6 * u, py + phh * 0.12 + i * (phh * 0.08), pw - 12 * u, withAlpha(pal.accent, 0.13), 0.08 * u, 'Paper line');
  c.rect(px + 12 * u, py, 0.25 * u, phh, withAlpha(pal.accent, 0.35), 'Margin line');
  c.path(W / 2 - 13 * u, py - 4 * u, 26 * u, 7 * u, K.tapeD(26 * u, 7 * u, 5), withAlpha(pal.accent2, 0.85), 'Tape', { rot: -4 });
  const q = K.rich(k.quote ?? k.head, pal.accent);
  c.fitStack(
    (s) => [
      c.text(q.plain, { x: px + 16 * u, y: 0, w: pw - 24 * u, size: 6.2 * u * s * (H / W > 1.4 ? 1.2 : 1), role: 'body', weight: 500, lineH: 1.45, name: 'Quote', color: pal.ink, ...(q.runs ? { runs: q.runs } : {}) }),
      k.author ? c.text(k.author, { x: px + 16 * u, y: 0, w: pw - 24 * u, size: 3.1 * u, role: 'label', name: 'Author', color: pal.accent, align: 'right', maxLines: 2 }) : null,
    ],
    { y0: py + 9 * u, y1: py + phh - 7 * u, gap: () => 5 * u, anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M + 0.5 * u, w: W - 2 * M, size: 2.5 * u, name: 'Handle', color: pal.muted, align: 'center', maxLines: 1 });
}

void bbox;
