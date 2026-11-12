/** W4-B sale posts and web banners. Original compositions. u = 1 % of the short side. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix, contrast } from '../color.ts';
import { pill } from './common.ts';
import * as K2 from './social2kit.ts';
import * as B from './w4bkit.ts';

/* 27. Echo sale: the offer repeated three times (outline-like tints), headline, terms, CTA. */
export function b4SaleEcho(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = H > W * 1.5;
  c.bg(pal.bg);
  const off = k.off ?? '50%';
  const top = M + (k.brand ? 6 * u : 0);
  const sz = (H * (t ? 0.6 : 0.62) - top) / 2.75;
  const cols = [mix(pal.accent, pal.bg, 0), pal.accent, pal.accent];
  const ok = (x: string) => contrast(x, pal.bg) >= 3.2;
  const cand = [pal.accent2, pal.muted, pal.ink].filter((x) => ok(x) && x !== pal.accent);
  cols[0] = cand[0] ?? pal.ink; cols[1] = cand[1] ?? cand[0] ?? pal.ink;
  let y = top, last = top;
  for (let i = 0; i < 3; i++) {
    const tx = c.text(off, { x: M - 1 * u, y, w: W - 2 * M + 2 * u, size: sz, role: 'num', name: i === 2 ? 'Offer' : 'Offer echo', color: cols[i]!, maxLines: 1, lineH: 0.9, align: 'left' });
    if (i < 2) c.overlapOk.add(tx.id);
    y = tx.y + tx.h * 0.98; last = tx.y + tx.h;
  }
  const y0 = last + 3 * u, y1 = H - M;
  B.lines(c, M, W - 2 * M, y0, y1, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.4 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.date, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Terms' },
  ], { gap: 1.6 * u, anchor: 'middle', extra: () => (k.cta ? [pill(c, k.cta, { x: M, y: 0, size: 2.6 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' })] : []) });
  B.brand(c, k.brand, W - M, M, 2.4 * u, pal.ink, pal.accent, 'right');
}

/* 28. Hanging tag sale: tilted price tag on a striped field with a string. */
export function b4SaleTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = B.tall(c);
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.diagStripesD(W, H, 7 * u, 2.4 * u), withAlpha(pal.accent, 0.08), 'Stripes');
  const tw = Math.min(W * 0.62, (H * 0.56) / 1.35), th = tw * 1.35;
  const tx = (W - tw) / 2, ty = t && H > W * 1.5 ? H * 0.16 : H * 0.08;
  c.rect(W / 2 - 0.2 * u, 0, 0.4 * u, ty + tw * 0.25, pal.ink, 'String');
  c.path(tx, ty, tw, th, B.hangTagD(tw, th), pal.accent, 'Price tag', { rot: -4, shadow: B.soft(c, 0.22, 1.2, 4) });
  c.circle(W / 2, ty + tw * 0.23, tw * 0.05, pal.ink, 'Eyelet');
  const ix = tx + tw * 0.12, iw = tw * 0.76;
  const res = B.lines(c, ix, iw, ty + tw * 0.38, ty + th - tw * 0.1, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.off, size: tw * 0.26, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.92 },
    { s: k.sub, size: 2.8 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Offer note' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  for (const o of c.objs.slice(-3)) if (o.type === 'text' && o.y >= res.top - 1) o.rot = -4;
  const by0 = ty + th + 5 * u;
  B.lines(c, 7 * u, W - 14 * u, by0, H - 5 * u, [
    { s: k.head, size: 6.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Terms' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: W / 2, y: 0, size: 2.6 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' })] : []) });
  B.brand(c, k.brand, 6 * u, 6 * u, 2.4 * u, pal.ink, pal.accent);
}

/* 29. Receipt sale: paper receipt listing items with old/new prices and the total saving. items: "name|old|new" */
export function b4SaleReceipt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.accent, B.dk(pal.accent, 0.15)));
  c.path(0, 0, W, H, B.dotsD(W, H, 5 * u, 0.4 * u), withAlpha(pal.onAccent, 0.12), 'Dots');
  const t = B.tall(c);
  const rw = W * (t ? 0.8 : 0.62), rx = (W - rw) / 2;
  const ry = t ? H * 0.18 : 6 * u, rh = H - ry - (t ? H * 0.12 : 6 * u);
  c.path(rx, ry, rw, rh, B.receiptD(rw, rh, 3 * u, true), '#fffdf7', 'Receipt paper', { shadow: B.soft(c, 0.25, 1.2, 4) });
  const ink = '#1d1d1f', mut = '#57575c';
  const x = rx + 5 * u, w = rw - 10 * u;
  const items = B.rows(k).slice(0, 6);
  c.fitStack((s) => {
    const head = [
      k.brand ? c.text(k.brand, { x, y: 0, w, size: 2.6 * u, role: 'label', name: 'Store', color: ink, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 6 * u * s, role: 'head', name: 'Headline', color: ink, align: 'center', maxLines: 2 }),
      c.path(x, 0, w, 0.4 * u, B.dashLineD(w, 0.4 * u, 1.2 * u, 0.8 * u), mut, 'Rule'),
    ];
    const rowsO = items.map(([n, o, nw]) => {
      const a = c.text(n ?? '', { x, y: 0, w: w * 0.55, size: 2.7 * u * Math.max(s, 0.9), name: 'Item', color: ink, maxLines: 1 });
      const b = o ? c.text(o, { x: x + w * 0.55, y: 0, w: w * 0.2, size: 2.4 * u, name: 'Old price', color: mut, align: 'right', maxLines: 1, extra: { strike: true } }) : null;
      const d = c.text(nw ?? '', { x: x + w * 0.76, y: 0, w: w * 0.24, size: 2.7 * u * Math.max(s, 0.9), role: 'num', name: 'Price', color: ink, align: 'right', maxLines: 1 });
      return [a, ...(b ? [b] : []), d];
    });
    const tot = [
      c.text(k.labels?.total ?? 'You save', { x, y: 0, w: w * 0.5, size: 3 * u, role: 'label', name: 'Total label', color: ink, maxLines: 1 }),
      c.text(k.off ?? '', { x: x + w * 0.4, y: 0, w: w * 0.6, size: 7 * u * s, role: 'num', name: 'Saving', color: pal.accent === '#111111' ? ink : B.onBg('#fffdf7', pal.accent, ink), align: 'right', maxLines: 1 }),
    ];
    return [
      ...head,
      ...rowsO,
      c.path(x, 0, w, 0.4 * u, B.dashLineD(w, 0.4 * u, 1.2 * u, 0.8 * u), mut, 'Rule'),
      tot,
      k.date ? c.text(k.date, { x, y: 0, w, size: 2.4 * u, name: 'Terms', color: mut, align: 'center', maxLines: 2 }) : null,
      c.path(x + w * 0.2, 0, w * 0.6, 6 * u, B.barsD(w * 0.6, 6 * u, Array.from({ length: 30 }, () => 1), 0.7), ink, 'Barcode'),
    ];
  }, { y0: ry + 6 * u, y1: ry + rh - 6 * u, gap: (s) => 2 * u * s, anchor: 'middle' });
  if (t && k.cta) pill(c, k.cta, { x: W / 2, y: H * 0.06, size: 3 * u, bg: pal.onAccent, color: pal.accent, anchor: 'center', name: 'Call to action' });
}

/* 30. Seasonal sale: rising sun + wave hills, big offer, headline. */
export function b4SaleSun(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const t = B.tall(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  const sh = t ? H * 0.32 : H * 0.34, sy = t ? H * 0.16 : 15 * u;
  c.path(0, sy, W, sh, B.risingSun(W, sh, 16), pal.accent2, 'Sun');
  const hy = sy + sh - 3 * u;
  c.path(0, hy, W, H - hy, B.shiftD(`M0 ${H - hy}L0 ${6 * u}Q${W * 0.25} 0 ${W * 0.5} ${5 * u}T${W} ${4 * u}L${W} ${H - hy}Z`, 0, 0), pal.accent, 'Hill');
  c.path(0, hy + 7 * u, W, H - hy - 7 * u, `M0 ${H - hy - 7 * u}L0 ${5 * u}Q${W * 0.3} ${9 * u} ${W * 0.6} ${3 * u}T${W} ${6 * u}L${W} ${H - hy - 7 * u}Z`, B.dk(pal.accent, 0.18), 'Hill front');
  if (k.kicker) c.text(k.kicker, { x: M, y: M, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.ink, align: 'center', maxLines: 1 });
  B.lines(c, M, W - 2 * M, hy + 9 * u, H - M, [
    { s: k.off, size: 18 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Offer', lineH: 0.95 },
    { s: k.head, size: 6 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.7 * u, color: pal.onAccent, lines: 2, name: 'Terms' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: W / 2, y: 0, size: 2.6 * u, bg: pal.onAccent, color: B.dk(pal.accent, 0.18), anchor: 'center', name: 'Call to action' })] : []) });
  B.brand(c, k.brand, W / 2, M - 2 * u + (t ? 4 * u : 0), 2.4 * u, pal.ink, pal.accent, 'center');
  const kk = c.objs.find((o) => o.name === 'Kicker');
  const bm = c.objs.find((o) => o.name === 'Brand');
  if (kk && bm) kk.y = bm.y + bm.h + 2 * u;
}

/* 31. Photo banner (wide): text panel left, photo right behind a diagonal edge. */
export function b4BannerPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const px = W * 0.5;
  B.ph(c, px, 0, W - px, H, 'none', k.labels?.photo);
  c.path(px - 1, 0, 16 * u, H, B.poly([[0, 0], [16 * u, 0], [0, H]]), pal.bg, 'Diagonal edge');
  c.path(px, 0, 20 * u, H, B.poly([[16 * u, 0], [20 * u, 0], [4 * u, H], [0, H]]), pal.accent, 'Accent stripe');
  const w = px - M - 4 * u;
  B.brand(c, k.brand, M, M, 2.6 * u, pal.ink, pal.accent);
  B.lines(c, M, w, M + 6 * u, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 2 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' })] : []) });
  if (k.off) B.priceBadge(c, W - M - 11 * u, M + 11 * u, 11 * u, { price: k.off, label: k.labels?.badge, bg: pal.ink, fg: pal.bg, seal: true });
}

/* 32. Trio banner (wide): headline left, three product cards with prices right. items: "name|price" */
export function b4BannerTrio(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(90, pal.bg, pal.bg2));
  const lw = W * 0.34;
  B.lines(c, M, lw - M, M, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8.4 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.off, size: 4 * u, role: 'head', color: pal.accent, lines: 1, name: 'Offer' },
  ], { anchor: 'middle', gap: 1.8 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: M, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' })] : []) });
  const items = B.rows(k).slice(0, 3);
  const g = 3 * u, x0 = lw + 2 * u, cw = (W - x0 - M - 2 * g) / 3, ch = H - 2 * M;
  items.forEach(([n, p], i) => {
    const x = x0 + i * (cw + g);
    c.rect(x, M, cw, ch, pal.surface, 'Product card', { radius: 2.5 * u, shadow: B.soft(c, 0.1, 0.6, 2.4) });
    const ih = ch - 17 * u;
    B.ph(c, x + 1.6 * u, M + 1.6 * u, cw - 3.2 * u, ih, 'rounded', k.labels?.[`photo${i + 1}`] ?? k.labels?.photo);
    c.text(n ?? '', { x: x + 3 * u, y: M + ih + 4 * u, w: cw - 6 * u, size: 3 * u, role: 'head', weight: 600, name: 'Product', color: pal.ink, maxLines: 1 });
    c.text(p ?? '', { x: x + 3 * u, y: M + ih + 9 * u, w: cw - 6 * u, size: 3.6 * u, role: 'num', name: 'Price', color: pal.accent === pal.ink ? pal.ink : B.onBg(pal.surface, pal.accent, pal.ink), maxLines: 1 });
  });
}

/* 33. Bold typographic banner: offer block left, marquee stripes, headline + CTA right. */
export function b4BannerBold(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const bw = W * 0.36;
  c.rect(0, 0, bw, H, pal.accent, 'Offer block');
  c.path(bw, 0, 6 * u, H, B.poly([[0, 0], [6 * u, 0], [0, H]]), pal.accent, 'Offer block edge');
  B.lines(c, M, bw - 2 * M, M, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.off, size: 22 * u, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.9 },
  ], { anchor: 'middle', gap: 1 * u });
  c.path(W - 30 * u, 0, 30 * u, H, B.diagStripesD(30 * u, H, 4 * u, 1.2 * u), withAlpha(pal.accent, 0.15), 'Stripes');
  const x = bw + 12 * u, w = W - x - M - 8 * u;
  B.lines(c, x, w, M, H - M - (k.brand || k.web ? 6 * u : 0), [
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 2 * u, extra: () => [
    ...(k.cta ? [pill(c, k.cta, { x, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' })] : []),
  ] });
  if (k.brand || k.web) c.text([k.brand, k.web].filter(Boolean).join('  ·  '), { x, y: H - M - 2 * u, w, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 });
  void K2;
}
