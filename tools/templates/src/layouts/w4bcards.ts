/** W4-B price lists, coupons, gift cards and gift tags. Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import { pill } from './common.ts';
import * as S from './social3kit.ts';
import * as B from './w4bkit.ts';
import { dotsD as mkDots } from './marketing3kit.ts';

/* 41. Price list with section headers and dotted leaders; arch photo on the side (or top on square). items: "# Section" or "Service|price|note" */
export function b4PriceLeaders(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const sq = H < W * 1.2;
  c.bg(pal.bg);
  const pw = sq ? W * 0.3 : W * 0.34, phh = sq ? H * 0.5 : H * 0.42;
  const px = W - M - pw, py = M;
  c.path(px - 1.6 * u, py + 1.6 * u, pw, phh, B.archD(pw, phh), pal.deco, 'Photo shadow');
  B.ph(c, px, py, pw, phh, B.archMask(pw, phh), k.labels?.photo);
  const hw = px - 2 * M;
  const hb = B.lines(c, M, hw, M, py + phh, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (sq ? 7 : 8) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 4, name: 'Subheading' },
  ], { gap: 1.6 * u, anchor: 'middle' });
  void hb;
  const items = k.items ?? [];
  const y0 = py + phh + 5 * u, y1 = H - (k.phone || k.web || k.place ? 11 : 5) * u;
  const twoCol = !sq && items.length > 10;
  const cols = sq ? 2 : twoCol ? 2 : 1;
  const colW = (W - 2 * M - (cols - 1) * 6 * u) / cols;
  const per = Math.ceil(items.length / cols);
  c.fitStack((s) => {
    const out: Obj[] = [];
    let col = 0, y = 0, n = 0;
    for (const it of items) {
      if (n >= per && col < cols - 1 && !it.startsWith('#')) { col++; y = 0; n = 0; }
      const x = M + col * (colW + 6 * u);
      if (it.startsWith('#')) {
        if (n >= per - 1 && col < cols - 1) { col++; y = 0; n = 0; }
        const xx = M + col * (colW + 6 * u);
        const t = c.text(it.slice(1).trim(), { x: xx, y: y + (y ? 2 * u * s : 0), w: colW, size: 3 * u, role: 'label', name: 'Section', color: pal.accent, maxLines: 1 });
        out.push(t);
        y = t.y + t.h + 1.6 * u * s; n++;
        continue;
      }
      const [name, price, note] = B.parts(it);
      const pt = c.hug(c.text(price ?? '', { x: x + colW * 0.6, y, w: colW * 0.4, size: 3 * u * Math.max(s, 0.85), role: 'num', name: 'Price', color: pal.ink, align: 'right', maxLines: 1 }));
      const nt = c.hug(c.text(name ?? '', { x, y, w: colW * 0.62, size: 3 * u * Math.max(s, 0.85), role: 'head', weight: 600, name: 'Service', color: pal.ink, maxLines: 1 }));
      const lx = nt.x + nt.w + 1 * u, lw = pt.x - lx - 1 * u;
      if (lw > 2 * u) out.push(c.path(lx, y + nt.h * 0.72, lw, 0.6 * u, mkDots(lw, 0.25 * u, 0.7 * u), pal.muted, 'Leader'));
      out.push(nt, pt);
      y += nt.h + 0.4 * u;
      if (note) { const t = c.text(note, { x, y, w: colW * 0.8, size: 2.3 * u, name: 'Note', color: pal.muted, maxLines: 1 }); out.push(t); y += t.h; }
      y += 1.8 * u * s; n++;
    }
    return [out];
  }, { y0, y1, gap: () => 0, anchor: 'top' });
  const rows = S.detailRows(k, 3);
  if (rows.length) {
    c.line(M, H - 9 * u, W - 2 * M, pal.deco, 0.15 * u, 'Divider');
    const fw = (W - 2 * M) / rows.length;
    rows.forEach((r, i) => {
      c.icon(r.icon, M + i * fw, H - 6.4 * u, 3 * u, pal.accent, 'Footer icon');
      B.vc(c.text(r.text, { x: M + i * fw + 4 * u, y: 0, w: fw - 5 * u, size: 2.3 * u, name: 'Footer detail', color: pal.muted, maxLines: 1 }), H - 4.9 * u);
    });
  }
}

/* 42. Membership tiers: three plan cards with check lists. stats: plans (v=price, l=name); items: "feature|1|1|0" per row */
export function b4PriceTiers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const hb = B.lines(c, M, W - 2 * M, M, H * 0.22, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u });
  const plans = (k.stats ?? []).slice(0, 3);
  const feats = B.rows(k).slice(0, 7);
  const g = 2.6 * u, cw = (W - 2 * M - (plans.length - 1) * g) / Math.max(plans.length, 1);
  const y0 = hb.bottom + 5 * u, y1 = H - (k.note || k.web ? 10 : 5) * u;
  const per = String(k.labels?.per ?? '/month');
  plans.forEach((p, i) => {
    const x = M + i * (cw + g), hl = i === 1;
    const top = hl ? y0 - 2 * u : y0;
    c.rect(x, top, cw, y1 - top, hl ? pal.ink : pal.surface, 'Plan card', { radius: 2.5 * u, shadow: B.soft(c, hl ? 0.22 : 0.08, 0.8, 3) });
    const fg = hl ? pal.bg : pal.ink, mu = hl ? mix(pal.bg, pal.ink, 0.25) : pal.muted;
    if (hl && k.labels?.badge) pill(c, k.labels.badge, { x: x + cw / 2, y: top - 2.4 * u, size: 2.3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Badge' });
    c.text(p.l, { x: x + 3 * u, y: top + 4 * u, w: cw - 6 * u, size: 3.2 * u, role: 'head', name: 'Plan', color: fg, align: 'center', maxLines: 1 });
    const pr = c.text(p.v, { x: x + 2 * u, y: top + 9 * u, w: cw - 4 * u, size: 7 * u, role: 'num', name: 'Plan price', color: hl ? pal.accent2 === pal.bg ? pal.bg : B.onBg(pal.ink, pal.accent2, pal.bg) : pal.ink, align: 'center', maxLines: 1 });
    c.text(per, { x: x + 2 * u, y: pr.y + pr.h + 0.4 * u, w: cw - 4 * u, size: 2.3 * u, name: 'Per', color: mu, align: 'center', maxLines: 1 });
    const fy0 = pr.y + pr.h + 6 * u;
    const fh = Math.min(7.5 * u, (y1 - fy0 - 3 * u) / Math.max(feats.length, 1));
    feats.forEach((f, j) => {
      const on = f[i + 1] !== '0';
      const y = fy0 + j * fh;
      c.icon(on ? 'lucide:check' : 'lucide:minus', x + 2.6 * u, y + 0.2 * u, 2.8 * u, on ? (hl ? pal.accent2 === pal.bg ? pal.bg : B.onBg(pal.ink, pal.accent2, pal.bg) : pal.accent) : mu, 'Feature icon');
      c.text(f[0] ?? '', { x: x + 6.4 * u, y, w: cw - 8.4 * u, size: 2.3 * u, name: 'Feature', color: on ? fg : mu, maxLines: 2, maxH: fh - 0.6 * u });
    });
  });
  const ft = [k.note, k.web].filter(Boolean).join('  ·  ');
  if (ft) c.text(ft, { x: M, y: H - 7.4 * u, w: W - 2 * M, size: 2.4 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/* 43. Board price list (dark): framed board, big title, rows with prices and accent rules. items: "name|price|desc" */
export function b4PriceBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.rect(M * 0.6, M * 0.6, W - 1.2 * M, H - 1.2 * M, { t: 'none' }, 'Board frame', { stroke: { c: pal.accent, w: 0.35 * u } });
  c.rect(M * 0.6 + 1.4 * u, M * 0.6 + 1.4 * u, W - 1.2 * M - 2.8 * u, H - 1.2 * M - 2.8 * u, { t: 'none' }, 'Board frame inner', { stroke: { c: withAlpha(pal.accent, 0.5), w: 0.15 * u } });
  const x = M + 4 * u, w = W - 2 * x;
  const hb = B.lines(c, x, w, M + 5 * u, H * 0.26, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 9 * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u });
  const items = B.rows(k).slice(0, 10);
  const y0 = hb.bottom + 4 * u, y1 = H - M - (k.note ? 12 : 6) * u;
  const grow = Math.min(1.7, Math.max(1, (y1 - y0) / Math.max(items.length, 1) / (11 * u)));
  c.fitStack((s0) => items.map(([n, p, d]) => {
    const s = s0 * grow;
    const pt = c.text(p ?? '', { x: x + w * 0.7, y: 0, w: w * 0.3, size: 3.6 * u * Math.max(s, 0.85), role: 'num', name: 'Price', color: pal.accent, align: 'right', maxLines: 1 });
    const nt = c.text(n ?? '', { x, y: 0, w: w * 0.68, size: 3.4 * u * Math.max(s, 0.85), role: 'head', name: 'Item', color: pal.ink, maxLines: 1 });
    const dt = d ? c.text(d, { x, y: nt.h + 0.4 * u, w: w * 0.75, size: 2.3 * u * Math.max(1, s * 0.9), name: 'Item note', color: pal.muted, maxLines: 2 }) : null;
    return [nt, pt, ...(dt ? [dt] : [])];
  }), { y0, y1, gap: (s) => 2.6 * u * s * grow, anchor: 'middle' });
  if (k.note) {
    c.path(W / 2 - 15 * u, H - M - 10 * u, 30 * u, 0.3 * u, B.dashLineD(30 * u, 0.3 * u, 1 * u, 0.8 * u), pal.accent, 'Note rule');
    c.text(k.note, { x, y: H - M - 7.6 * u, w, size: 2.4 * u, name: 'Note', color: pal.muted, align: 'center', maxLines: 1 });
  }
}

/* 44. Ticket coupon: main panel + perforated stub with code and barcode (wide formats). */
export function b4CouponTicket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const m = 4 * u, cw = W - 2 * m, ch = H - 2 * m;
  const sx = cw * 0.7;
  c.path(m, m, cw, ch, B.ticketD(cw, ch, 4 * u, sx), pal.surface, 'Coupon', { shadow: B.soft(c, 0.15, 0.6, 2.4) });
  c.path(m, m, sx - 4 * u, ch, B.poly([[0, 0], [sx - 4 * u, 0], [sx - 4 * u, ch], [0, ch]]), pal.accent, 'Main panel');
  for (let y = m + 6 * u; y < m + ch - 6 * u; y += 2.6 * u) c.rect(m + sx - 0.25 * u, y, 0.5 * u, 1.4 * u, pal.muted, 'Perforation');
  const x = m + 6 * u, w = sx - 16 * u;
  B.lines(c, x, w, m + 4 * u, m + ch - 4 * u, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: k.off, size: 20 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Offer', lineH: 0.92 },
    { s: k.head, size: 4.4 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.4 * u, color: pal.onAccent, lines: 2, name: 'Terms' },
  ], { anchor: 'middle', gap: 1.2 * u });
  const stx = m + sx + 4 * u, stw = cw - sx - 8 * u;
  B.lines(c, stx, stw, m + 4 * u, m + ch - 4 * u, [
    { s: k.labels?.code ?? 'Use code', size: 2.4 * u, role: 'label', color: pal.muted, lines: 1, name: 'Code label' },
    { s: k.cta, size: 4.4 * u, role: 'num', color: pal.ink, lines: 2, name: 'Code' },
  ], { align: 'center', anchor: 'middle', gap: 1 * u, extra: () => [c.path(stx + stw * 0.1, 0, stw * 0.8, 10 * u, B.barsD(stw * 0.8, 10 * u, Array.from({ length: 22 }, () => 1), 0.6), pal.ink, 'Barcode')] });
}

/* 45. Cut-out coupon: dashed cut line, scissors, big offer, code box, terms. */
export function b4CouponCut(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 4 * u;
  c.path(m, m, W - 2 * m, H - 2 * m, B.dashRectD(W - 2 * m, H - 2 * m, 2 * u, 1.4 * u, 0.4 * u), pal.ink, 'Cut line');
  c.circle(m + 6 * u, m, 3 * u, pal.bg, 'Scissors backing');
  c.icon('lucide:scissors', m + 3.6 * u, m - 2.4 * u, 4.8 * u, pal.ink, 'Scissors');
  const im = m + 5 * u;
  c.rect(im, im, W - 2 * im, H - 2 * im, pal.surface, 'Coupon field', { radius: 2 * u });
  c.path(im, im, W - 2 * im, H - 2 * im, B.dotsD(W - 2 * im, H - 2 * im, 4 * u, 0.3 * u), withAlpha(pal.accent, 0.12), 'Dot texture');
  const lw = (W - 2 * im) * 0.52;
  B.lines(c, im + 5 * u, lw - 6 * u, im + 3 * u, H - im - 3 * u, [
    { s: k.off, size: 22 * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer', lineH: 0.9 },
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.ink, lines: 1, name: 'Kicker' },
  ], { anchor: 'middle', gap: 1 * u });
  const rx = im + lw + 3 * u, rw = W - im - 5 * u - rx;
  B.lines(c, rx, rw, im + 3 * u, H - im - 3 * u, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.head, size: 5 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.date, size: 2.4 * u, color: pal.muted, lines: 3, name: 'Terms' },
  ], { anchor: 'middle', gap: 1.4 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: rx, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, name: 'Code', radius: 0.8 * u })] : []) });
}

/* 46. Gift card (postcard): ribbon wrap across a corner with a bow, value, brand. */
export function b4GiftWrap(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.diagStripesD(W, H, 6 * u, 0.8 * u), withAlpha(pal.ink, 0.04), 'Texture');
  const rx = W * 0.72, rw = 6 * u;
  c.rect(rx - rw / 2, 0, rw, H, pal.accent, 'Ribbon vertical');
  c.rect(0, H * 0.3 - rw / 2, W, rw, pal.accent, 'Ribbon horizontal');
  const bw = 26 * u, bh = 18 * u;
  c.path(rx - bw / 2, H * 0.3 - bh * 0.42, bw, bh, S.bow(bw, bh), B.dk(pal.accent, 0.12), 'Bow', { shadow: B.soft(c, 0.2, 0.5, 1.5) });
  const M = 7 * u;
  B.lines(c, M, rx - rw - 2 * M, H * 0.3 + rw + 4 * u, H - M, [
    { s: k.kicker ?? 'Gift card', size: 2.8 * u, role: 'label', color: pal.muted, lines: 1, name: 'Kicker' },
    { s: k.price, size: 20 * u, role: 'num', color: pal.ink, lines: 1, name: 'Value', lineH: 0.95 },
    { s: k.head, size: 4.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'middle', gap: 1.2 * u });
  B.brand(c, k.brand, M, M, 3 * u, pal.ink, pal.accent);
  const nx = rx + rw / 2 + 4 * u, nw = W - nx - 5 * u;
  B.lines(c, nx, nw, H * 0.3 + rw + 4 * u, H - M, [
    { s: k.labels?.code ? `No. ${k.labels.code}` : undefined, size: 2.4 * u, role: 'label', color: pal.muted, lines: 1, name: 'Card number' },
    { s: k.web, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Website' },
  ], { anchor: 'bottom', gap: 1 * u });
}

/* 47. Photo gift card (postcard): photo half, value and to/from lines on the other half. */
export function b4GiftPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const pw = W * 0.46;
  B.ph(c, 0, 0, pw, H, 'none', k.labels?.photo);
  c.rect(pw, 0, 1.4 * u, H, pal.accent, 'Divider band');
  const x = pw + 7 * u, w = W - x - 6 * u;
  const L = k.labels ?? {};
  B.lines(c, x, w, 6 * u, H - 6 * u, [
    { s: k.brand, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 6 * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.price, size: 12 * u, role: 'num', color: pal.ink, lines: 1, name: 'Value' },
  ], { anchor: 'top', gap: 1.4 * u, extra: () => {
    const out: Obj[] = [];
    for (const [i, lab] of [L.to ?? 'To', L.from ?? 'From'].entries()) {
      const t = c.text(lab, { x, y: i * 8 * u, w: 12 * u, size: 2.6 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
      out.push(t, c.rect(x + 13 * u, t.y + t.h - 0.2 * u, w - 13 * u, 0.25 * u, pal.muted, 'Write line'));
    }
    return [out];
  } });
  if (k.note) c.text(k.note, { x, y: H - 8.5 * u, w, size: 2.4 * u, name: 'Note', color: pal.muted, maxLines: 2 });
}

/* 48. Eyelet gift tag (2 x 3.5 in): clipped top, eyelet ring, motif, short message, to/from. */
export function b4GiftTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const motif = k.labels?.motif ?? 'dots';
  const band = H * 0.36;
  c.rect(0, 0, W, band, pal.accent, 'Top band');
  if (motif === 'dots') c.path(0, 0, W, band, B.dotsD(W, band, 9 * u, 1.4 * u), withAlpha(pal.onAccent, 0.3), 'Dots');
  else if (motif === 'stripes') c.path(0, 0, W, band, B.diagStripesD(W, band, 10 * u, 3 * u), withAlpha(pal.onAccent, 0.22), 'Stripes');
  else if (motif === 'stars') c.path(W * 0.1, band * 0.3, W * 0.8, band * 0.5, [0, 1, 2].map((i) => B.shiftD(B.starD(W * 0.18, W * 0.18), i * W * 0.31, i === 1 ? -W * 0.04 : W * 0.02)).join(''), withAlpha(pal.onAccent, 0.45), 'Stars');
  else if (motif === 'hearts') c.path(W * 0.15, band * 0.35, W * 0.7, W * 0.4, S.heartD(W * 0.7, W * 0.4), withAlpha(pal.onAccent, 0.28), 'Heart');
  else if (motif === 'leaves') c.path(W * 0.1, band * 0.3, W * 0.8, band * 0.6, S.stem(W * 0.8, band * 0.6, 6), withAlpha(pal.onAccent, 0.35), 'Sprig');
  const hy = 14 * u;
  c.circle(W / 2, hy, 7 * u, pal.surface, 'Eyelet ring', { stroke: { c: mix(pal.accent2, '#888888', 0.3), w: 1.6 * u } });
  c.circle(W / 2, hy, 3.6 * u, pal.bg2, 'Eyelet hole');
  const x = 9 * u, w = W - 18 * u;
  B.lines(c, x, w, band + 6 * u, H - 46 * u, [
    { s: k.head, size: 13 * u, role: k.labels?.role === 'head' ? 'head' : 'script', color: pal.ink, lines: 3, name: 'Message' },
    { s: k.sub, size: 6 * u, color: pal.muted, lines: 2, name: 'Subtext' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u });
  const L = k.labels ?? {};
  [L.to ?? 'To', L.from ?? 'From'].forEach((lab, i) => {
    const y = H - 40 * u + i * 15 * u;
    const t = c.text(lab, { x, y, w: 22 * u, size: 5.2 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.rect(x + 24 * u, t.y + t.h - 0.4 * u, w - 24 * u, 0.5 * u, pal.muted, 'Write line');
  });
}

/* 49. Label-shape gift tag: notched label silhouette on a coloured field, big word, small line, brand. */
export function b4GiftLabel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const motif = k.labels?.motif ?? 'stripes';
  if (motif === 'stripes') c.path(0, 0, W, H, B.diagStripesD(W, H, 14 * u, 5 * u), withAlpha(pal.onAccent, 0.12), 'Stripes');
  else c.path(0, 0, W, H, B.dotsD(W, H, 12 * u, 1.6 * u), withAlpha(pal.onAccent, 0.2), 'Dots');
  const m = 10 * u, lw = W - 2 * m, lh = H - 2 * m - 16 * u, ly = m + 16 * u;
  c.path(m, ly, lw, lh, B.giftTagD(lw, lh, lw * 0.28, 4.4 * u, 10 * u), pal.surface, 'Label', { shadow: B.soft(c, 0.2, 1, 3) });
  c.rect(W / 2 - 0.5 * u, 0, 1 * u, ly + 10 * u, pal.onAccent, 'String');
  c.path(m + 4 * u, ly + 22 * u, lw - 8 * u, lh - 28 * u, B.dashRectD(lw - 8 * u, lh - 28 * u, 3 * u, 2 * u, 0.5 * u), pal.accent, 'Stitch line');
  B.lines(c, m + 9 * u, lw - 18 * u, ly + 26 * u, ly + lh - 10 * u, [
    { s: k.kicker, size: 5.2 * u, role: 'label', color: pal.muted, lines: 2, name: 'Kicker' },
    { s: k.head, size: 14 * u, role: 'head', color: pal.ink, lines: 3, name: 'Message' },
    { s: k.sub, size: 5.6 * u, color: pal.muted, lines: 3, name: 'Subtext' },
    { s: k.brand, size: 5.2 * u, role: 'label', color: pal.accent === pal.ink ? pal.ink : B.onBg(pal.surface, pal.accent, pal.ink), lines: 2, name: 'Brand' },
  ], { align: 'center', anchor: 'middle', gap: 2.4 * u });
}
