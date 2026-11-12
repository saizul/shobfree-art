/** Square / portrait social layouts (Facebook, Instagram, announcements, sales, quotes). */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { footer, pill, iconList, iconRow, doubleFrame } from './common.ts';

/** Oversized headline anchored low, accent disc top-right, brand footer. */
export function boldType(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.circle(W - 13 * u, 13 * u, 21 * u, pal.accent, 'Accent disc');
  c.path(W - 40 * u, 26 * u, 14 * u, 14 * u, A.dotGrid(14 * u, 14 * u, 5, 5, 0.7 * u), pal.ink, 'Dot grid', { opacity: 0.55 });
  if (k.kicker) c.text(k.kicker, { x: M, y: M, w: 50 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.74, size: 3.8 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: 38 * u, y1: H - M - 9 * u, gap: (s) => [4 * u * s, 5 * u * s], anchor: 'bottom' },
  );
  footer(c, { y: H - M - 4.5 * u, x0: M, x1: W - M, size: 2.6 * u, color: pal.muted, left: k.brand, right: k.handle ?? k.web, rule: withAlpha(pal.ink, 0.25) });
}

/** Photo in a soft arch at the top, centred text block below. */
export function archPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const pw = W * 0.56, ph = H * 0.46;
  c.path(W / 2 - pw / 2 - 2.5 * u, M - 2.5 * u, pw + 5 * u, ph + 2.5 * u, A.archFrame(pw + 5 * u, ph + 2.5 * u, 0.6 * u), pal.accent, 'Arch outline');
  c.photo(W / 2 - pw / 2, M, pw, ph, 'arch');
  c.path(W / 2 + pw / 2 - 2 * u, M + ph - 9 * u, 11 * u, 11 * u, A.sparkle(11 * u, 11 * u), pal.accent, 'Sparkle');
  c.path(W / 2 - pw / 2 - 6 * u, M + 6 * u, 6 * u, 6 * u, A.sparkle(6 * u, 6 * u), pal.accent2, 'Sparkle small');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u * s, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M * 1.5, y: 0, w: W - 3 * M, size: 4 * u * s, name: 'Subheading', color: pal.muted, align: 'center' }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: M + ph + 4 * u, y1: H - M * 0.8, gap: (s) => [2.5 * u * s, 2.5 * u * s, 4 * u * s], anchor: 'middle' },
  );
}

/** Diagonal colour split: headline on the accent side, offer list on the light side. */
export function diagonalSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const a = H * 0.5, b = H * 0.3;
  c.path(0, 0, W, a, `M0 0L${W} 0L${W} ${b}L0 ${a}Z`, lin(135, pal.accent, mix(pal.accent, '#000000', 0.2)), 'Diagonal panel');
  c.path(W * 0.66, -W * 0.08, W * 0.4, W * 0.4, A.ring(W * 0.4, W * 0.4, 1.2 * u), withAlpha(pal.onAccent, 0.22), 'Ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: 60 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.64, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.onAccent }),
    ],
    { y0: M, y1: a - 9 * u, gap: () => 2.5 * u, anchor: 'top' },
  );
  const items = (k.items ?? []).slice(0, 3).map((t, i) => ({ icon: k.icons?.[i] ?? 'lucide:check', text: t }));
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.8 * u * s, role: 'head', weight: 600, name: 'Subheading', color: pal.ink }) : null,
      items.length ? iconList(c, items, { x: M, y: 0, w: W - 2 * M, size: 4.2 * u * s, color: pal.ink, iconColor: pal.onAccent, iconBg: pal.accent, gap: 1.6 * u }).objs : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' }) : null,
    ],
    { y0: a + 3 * u, y1: H - M, gap: (s) => [3.5 * u * s, 3 * u * s], anchor: 'middle' },
  );
}

/** Sale: headline on top, product circle with a scalloped discount badge, price row + CTA at the bottom. */
export function offerBurst(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(rad(0.7, 0.55, 0.8, pal.bg2, pal.bg));
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    ],
    { y0: M, y1: H * 0.3, gap: () => 2 * u, anchor: 'top' },
  );
  const pr = Math.min(W * 0.22, H * 0.2);
  const pcx = W * 0.6, pcy = H * 0.3 + pr + 3 * u;
  c.circle(pcx, pcy, pr * 1.16, withAlpha(pal.accent2, 0.5), 'Halo');
  c.path(pcx - pr * 1.5, pcy - pr * 1.5, pr * 3, pr * 3, A.sparkleField(pr * 3, pr * 3, c.r, 6, 1.5 * u, 3.5 * u), pal.accent, 'Sparkles', { opacity: 0.7 });
  c.photo(pcx - pr, pcy - pr, pr * 2, pr * 2, 'circle');
  const bs = pr * 1.15;
  const bx = pcx - pr - bs * 0.55, by = pcy - pr * 0.95;
  c.path(bx, by, bs, bs, A.scallop(bs, bs, 22), pal.accent, 'Discount badge', { rot: -8, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 2 * u) });
  c.fitStack(
    () => [
      c.text(k.off ?? '50%', { x: bx + bs * 0.12, y: 0, w: bs * 0.76, size: bs * 0.3, role: 'num', name: 'Discount', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }),
      c.text(k.note ?? 'OFF', { x: bx + bs * 0.15, y: 0, w: bs * 0.7, size: Math.max(3 * u, bs * 0.1), role: 'label', name: 'Discount label', color: pal.onAccent, align: 'center', maxLines: 1 }),
    ],
    { y0: by + bs * 0.18, y1: by + bs * 0.82, gap: () => 0.3 * u, anchor: 'middle' },
  );
  const rowY = pcy + pr * 1.16 + 3 * u;
  if (k.price) moveTo(priceRow(c, k, M, 1), rowY);
  if (k.cta) moveTo(pill(c, k.cta, { x: W - M, y: rowY, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Call to action' }), rowY);
  if (k.web || k.handle) c.text(k.web ?? k.handle!, { x: M, y: H - M - 2 * u, w: W - 2 * M, size: 2.7 * u, name: 'Contact', color: pal.muted, maxLines: 1, align: 'center' });
}

function moveTo(objs: import('@art/schema').Obj[], y: number) {
  const top = Math.min(...objs.map((o) => o.y));
  for (const o of objs) o.y = o.y - top + y;
}

function priceRow(c: Ctx, k: Copy, x: number, s: number) {
  const { u, pal } = c;
  const p = c.text(k.price!, { x, y: 0, w: c.W * 0.5, size: 7 * u * s, role: 'num', name: 'Price', color: pal.accent, maxLines: 1, lineH: 1.1 });
  c.hug(p);
  const out = [p];
  if (k.old) {
    const o = c.text(k.old, { x: p.x + p.w + 2.5 * u, y: 0, w: c.W * 0.3, size: 3.6 * u * s, name: 'Old price', color: pal.muted, maxLines: 1, extra: { strike: true } });
    c.hug(o);
    o.y = p.y + p.h - o.h - 0.8 * u;
    out.push(o);
  }
  return out;
}

/** Centred greeting / notice inside a thin double frame with an icon medallion. */
export function framedCenter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  doubleFrame(c, 4 * u, 2.2 * u, pal.accent, 0.35 * u);
  const top = H * 0.17;
  c.circle(W / 2, top, 7.5 * u, pal.accent, 'Medallion');
  c.icon(k.icon ?? 'lucide:sparkles', W / 2 - 4.2 * u, top - 4.2 * u, 8.4 * u, pal.onAccent, 'Medallion icon');
  const M = 13 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      c.shape('line', W / 2 - 8 * u, 0, 16 * u, 1 * u, pal.accent, 'Divider', { stroke: { c: pal.accent, w: 0.4 * u } }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.1 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.3 * u, role: 'label', name: 'Date', color: pal.ink, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: top + 11 * u, y1: H - 11 * u, gap: (s) => [2.5 * u * s, 3.5 * u * s, 3.5 * u * s, 4 * u * s], anchor: 'middle' },
  );
  if (k.brand) c.text(k.brand, { x: M, y: H - 10 * u, w: W - 2 * M, size: 2.6 * u, name: 'Signature', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Notice board: accent header band, list of points with icons, contact footer. */
export function noticeList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const band = H * 0.34;
  c.rect(0, 0, W, band, lin(160, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Header band');
  c.path(W - 30 * u, band - 18 * u, 26 * u, 26 * u, A.dotGrid(26 * u, 26 * u, 7, 7, 0.6 * u), pal.onAccent, 'Dot grid', { opacity: 0.35 });
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.6 * u, bg: pal.onAccent, color: pal.accent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.78, size: 9.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent }),
    ],
    { y0: M, y1: band - 4 * u, gap: () => 3 * u, anchor: 'bottom' },
  );
  const items = (k.items ?? []).slice(0, 4).map((t, i) => ({ icon: k.icons?.[i] ?? 'lucide:circle-check', text: t }));
  c.rect(M * 0.6, band - 3 * u, W - 1.2 * M, H - band - 9 * u, pal.surface, 'Card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.12), 0, 1 * u, 3 * u) });
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M + 2 * u, y: 0, w: W - 2 * M - 4 * u, size: 3.9 * u * s, name: 'Intro', color: pal.muted }) : null,
      iconList(c, items, { x: M + 2 * u, y: 0, w: W - 2 * M - 4 * u, size: 4.2 * u * s, color: pal.ink, iconColor: pal.accent, gap: 2.2 * u * s }).objs,
    ],
    { y0: band + 2 * u, y1: H - 14 * u, gap: () => 3 * u, anchor: 'middle' },
  );
  const row = [k.phone && { icon: 'lucide:phone', text: k.phone }, k.web && { icon: 'lucide:globe', text: k.web }].filter(Boolean) as { icon: string; text: string }[];
  if (row.length) iconRow(c, row, { y: H - 6.5 * u - 1.5 * u, x0: M, x1: W - M, size: 2.7 * u, color: pal.muted, iconColor: pal.accent, center: true });
}

/** Quote card: big quote marks, serif quote, author with rule. */
export function quoteBig(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 10 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(M, M, 16 * u, 12 * u, A.quoteMarks(16 * u, 12 * u), pal.accent, 'Quote marks');
  c.path(W - M - 30 * u, H - M - 2 * u, 30 * u, 1.2 * u, A.rectD(0, 0, 30 * u, 1.2 * u), pal.accent2, 'Accent bar');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: M, y: 0, w: W - 2 * M, size: 7.6 * u * s * (H / W > 1.4 ? 1.3 : 1), role: 'head', name: 'Quote', color: pal.ink }),
      c.shape('line', M, 0, 10 * u, 1 * u, pal.accent, 'Divider', { stroke: { c: pal.accent, w: 0.45 * u } }),
      k.author ? c.text(k.author, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: M + 16 * u, y1: H - M - 6 * u, gap: (s) => [4 * u * s, 2.5 * u], anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M - 3.5 * u, w: W * 0.5, size: 2.4 * u, name: 'Handle', color: pal.muted, maxLines: 1 });
}

/** Quote on an organic blob with a small portrait circle. */
export function quoteBlob(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.path(-W * 0.12, H * 0.1, W * 1.1, H * 0.86, A.blob(W * 1.1, H * 0.86, r, 8, 0.16), pal.deco, 'Blob');
  c.path(W * 0.7, H * 0.04, W * 0.28, W * 0.28, A.blob(W * 0.28, W * 0.28, r, 6, 0.2), pal.accent2, 'Blob small', { opacity: 0.8 });
  const M = 11 * u;
  c.path(M, H * 0.17, 11 * u, 8 * u, A.quoteMarks(11 * u, 8 * u), pal.accent, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: M, y: 0, w: W - 2 * M, size: 6.8 * u * s, role: 'body', weight: 500, lineH: 1.4, name: 'Quote', color: pal.ink }),
      authorRow(c, k, M),
    ],
    { y0: H * 0.17 + 12 * u, y1: H * 0.88, gap: () => 5 * u, anchor: 'middle' },
  );
}

function authorRow(c: Ctx, k: Copy, x: number) {
  const { u, pal } = c;
  const ph = c.photo(x, 0, 11 * u, 11 * u, 'circle', undefined, {}, 'none');
  const art = c.lastPhotoArt;
  const t = c.text(k.author ?? '', { x: x + 14 * u, y: 0, w: c.W * 0.6, size: 3.2 * u, role: 'label', name: 'Author', color: pal.ink, maxLines: 2 });
  t.y = ph.y + (ph.h - t.h) / 2;
  return art ? [ph, art, t] : [ph, t];
}

/** Photo on top (rounded), card with text overlapping its bottom edge. */
export function photoCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg2 ? lin(180, pal.bg, pal.bg2) : pal.bg);
  const ph = H * 0.56;
  c.photo(M, M, W - 2 * M, ph, 'rounded');
  if (k.kicker) pill(c, k.kicker, { x: M + 3 * u, y: M + 3 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
  const cardY = M + ph - 10 * u;
  const card = c.rect(M + 5 * u, cardY, W - 2 * M - 10 * u, H - cardY - M, pal.surface, 'Card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.14), 0, 1.2 * u, 4 * u) });
  const ix = card.x + 5 * u, iw = card.w - 10 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: ix, y: 0, w: iw, size: 8.2 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: ix, y: 0, w: iw, size: 3.8 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.cta ? pill(c, k.cta, { x: ix, y: 0, size: 2.7 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: cardY + 5 * u, y1: card.y + card.h - 4 * u, gap: (s) => [2.5 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}

/** Sale with diagonal stripes band and huge SALE word. */
export function stripeSale(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.rect(0, 0, W, H * 0.2, pal.accent, 'Stripe band');
  c.path(0, 0, W, H * 0.2, A.stripes(W, H * 0.2, 16, 0.45), mix(pal.accent, '#000000', 0.15), 'Stripes');
  c.rect(0, H * 0.2, W, 1.2 * u, pal.accent2, 'Band edge');
  const tag = k.kicker ? pill(c, k.kicker, { x: W / 2, y: H * 0.2 - 3.6 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Tag' }) : null;
  void tag;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 20 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', lineH: 0.95 }),
      k.off ? c.text(k.off, { x: M, y: 0, w: W - 2 * M, size: 8 * u * s, role: 'num', name: 'Discount', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      k.sub ? c.text(k.sub, { x: M * 1.5, y: 0, w: W - 3 * M, size: 3.5 * u * s, name: 'Details', color: pal.muted, align: 'center' }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: H * 0.27, y1: H - M - 6 * u, gap: (s) => [2 * u * s, 3 * u * s, 4 * u * s], anchor: 'middle' },
  );
  if (k.date || k.web) c.text([k.date, k.web].filter(Boolean).join('  ·  '), { x: M, y: H - M - 3.2 * u, w: W - 2 * M, size: 2.6 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Two columns: tall rounded photo left, text right (square or portrait). */
export function sidePhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.rect(0, 0, W * 0.42, H, pal.accent, 'Colour block');
  c.photo(M, M * 1.6, W * 0.46, H - 3.2 * M, 'rounded');
  const x = W * 0.53, w = W - x - M * 0.8;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: 7.4 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.7 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.price ? c.text(k.price, { x, y: 0, w, size: 5.5 * u * s, role: 'num', name: 'Price', color: pal.accent, maxLines: 1 }) : null,
      k.cta ? pill(c, k.cta, { x, y: 0, size: 2.6 * u, bg: pal.ink, color: pal.bg, name: 'Call to action', maxW: w }) : null,
    ],
    { y0: M * 1.6, y1: H - M * 1.6, gap: (s) => [2 * u, 3 * u * s, 3 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}

/** Editorial minimal: small caps label, centred serif headline, hairlines, whitespace. */
export function editorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 10 * u;
  c.line(M, M, W - 2 * M, pal.ink, 0.15 * u, 'Top rule');
  c.line(M, H - M, W - 2 * M, pal.ink, 0.15 * u, 'Bottom rule');
  if (k.kicker) c.text(k.kicker, { x: M, y: M + 2.5 * u, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      c.path(W / 2 - 3 * u, 0, 6 * u, 6 * u, A.sparkle(6 * u, 6 * u), pal.accent, 'Ornament'),
      k.sub ? c.text(k.sub, { x: M * 1.4, y: 0, w: W - 2.8 * M, size: 4 * u * s, name: 'Subheading', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: M + 9 * u, y1: H - M - 9 * u, gap: (s) => [4 * u * s, 4 * u * s], anchor: 'middle' },
  );
  const foot = [k.date, k.place ?? k.web].filter(Boolean).join('  ·  ');
  if (foot) c.text(foot, { x: M, y: H - M - 6 * u, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Footer', color: pal.ink, align: 'center', maxLines: 1 });
}

/** Event: big date tile, title, time/place rows. */
export function dateTile(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.circle(W * 0.98, H * 0.96, W * 0.24, pal.deco, 'Corner circle');
  c.path(W - M - 18 * u, M, 18 * u, 18 * u, A.dotGrid(18 * u, 18 * u, 6, 6, 0.6 * u), pal.accent, 'Dot grid', { opacity: 0.5 });
  const [day, month] = (k.date ?? '12|DEC').split('|');
  const tw = 26 * u, th = 30 * u;
  c.rect(M, M, tw, th, pal.accent, 'Date tile', { radius: 2.5 * u });
  c.fitStack(
    (s) => [
      c.text(day!, { x: M, y: 0, w: tw, size: 14 * u * s, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }),
      c.text(month ?? '', { x: M + 1.5 * u, y: 0, w: tw - 3 * u, size: 3.4 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 }),
    ],
    { y0: M + 2 * u, y1: M + th - 2 * u, gap: () => 0.5 * u, anchor: 'middle' },
  );
  if (k.kicker) c.text(k.kicker, { x: M + tw + 4 * u, y: M + 1 * u, w: W - 2 * M - tw - 26 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 3 });
  const rows = [k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11.5 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.75, size: 3.9 * u * s, name: 'Subheading', color: pal.muted }) : null,
      rows.length ? iconList(c, rows, { x: M, y: 0, w: W * 0.8, size: 3.2 * u, color: pal.ink, iconColor: pal.accent, gap: 1.5 * u }).objs : null,
    ],
    { y0: M + th + 5 * u, y1: H - M, gap: (s) => [3 * u * s, 4 * u * s], anchor: 'top' },
  );
}

/* ---------------- photo-led layouts (WP10-A) ---------------- */

/** Full-bleed photo, deep bottom scrim, oversized white headline, kicker tag, CTA, brand footer. */
export function photoHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const dark = mix(pal.dark ? pal.bg : pal.ink, '#000000', 0.35);
  c.bg(lin(160, mix(pal.accent, '#000000', 0.3), dark));
  c.photoBg(0, 0, W, H);
  c.rect(0, 0, W, H, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(dark, 0.4) }, { o: 0.2, c: withAlpha(dark, 0) }, { o: 0.4, c: withAlpha(dark, 0.2) }, { o: 0.6, c: withAlpha(dark, 0.86) }, { o: 1, c: withAlpha(dark, 0.97) }] }, 'Photo scrim');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
  const foot = !!(k.brand || k.handle || k.web);
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11.5 * u * s, role: 'head', name: 'Headline', color: '#ffffff', lineH: 1.05 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.8, size: 3.8 * u * s, name: 'Subheading', color: '#f1f1f1' }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: H * 0.58, y1: H - M - (foot ? 9 * u : 0), gap: (s) => [3 * u * s, 4.5 * u * s], anchor: 'bottom' },
  );
  if (foot) footer(c, { y: H - M - 4.5 * u, x0: M, x1: W - M, size: 2.6 * u, color: '#ececec', left: k.brand, right: k.handle ?? k.web, rule: withAlpha('#ffffff', 0.3) });
}

/** Photo fills the top 60 %, inset hairline frame; a colour block below carries the text; scalloped badge. */
export function photoBlock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const ph = H * 0.6;
  c.photo(0, 0, W, ph, 'none');
  c.rect(M * 0.7, M * 0.7, W - 1.4 * M, ph - 1.4 * M, { t: 'none' }, 'Photo frame', { stroke: { c: withAlpha('#ffffff', 0.85), w: 0.45 * u } });
  c.rect(0, ph, W, H - ph, lin(160, pal.accent, mix(pal.accent, '#000000', 0.18)), 'Colour block');
  const badge = k.price ?? k.off;
  const bs = 20 * u, bx = W - M - bs, by = ph - bs * 0.55;
  c.path(bx, by, bs, bs, A.scallop(bs, bs, 18), pal.accent2, 'Badge', { rot: -10, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.8 * u, 2 * u) });
  if (badge) {
    const t = c.text(badge, { x: bx + bs * 0.12, y: 0, w: bs * 0.76, size: 4.6 * u, role: 'num', name: 'Badge text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1, extra: { rot: -10 } });
    t.y = by + bs / 2 - t.h / 2;
  } else c.path(bx + bs * 0.3, by + bs * 0.3, bs * 0.4, bs * 0.4, A.sparkle(bs * 0.4, bs * 0.4), pal.onAccent2 ?? pal.ink, 'Badge sparkle');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.6, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M - bs * 0.8, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, lineH: 1.05 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.5 * u * s, name: 'Subheading', color: pal.onAccent, maxLines: 3 }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 2.7 * u, bg: pal.onAccent, color: pal.accent, name: 'Call to action' }) : null,
    ],
    { y0: ph + bs * 0.5, y1: H - M * 0.8, gap: (s) => [1.5 * u, 2.5 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}

/** Tilted print card with tape on a soft colour field, headline below. */
export function photoPolaroid(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(lin(150, pal.bg, pal.bg2));
  c.path(-W * 0.2, H * 0.4, W * 0.9, H * 0.7, A.blob(W * 0.9, H * 0.7, r, 7, 0.18), pal.deco, 'Blob');
  c.path(W - M - 24 * u, M, 24 * u, 24 * u, A.dotGrid(24 * u, 24 * u, 7, 7, 0.55 * u), pal.accent, 'Dot grid', { opacity: 0.5 });
  const portrait = H / W > 1.15;
  const cw = W * (portrait ? 0.62 : 0.5), chh = cw * 1.16;
  const cx = portrait ? (W - cw) / 2 : M + 2 * u, cy = H * (portrait ? 0.07 : 0.08);
  const rot = -5, a = (rot * Math.PI) / 180;
  c.rect(cx, cy, cw, chh, '#ffffff', 'Print card', { rot, shadow: shadow(withAlpha('#000000', 0.22), 0, 1.4 * u, 4 * u) });
  // photo rotated around the card centre: compute its own box so both turn together
  const pad = 2.6 * u, pw = cw - 2 * pad;
  const ccx = cx + cw / 2, ccy = cy + chh / 2;
  const dx = 0, dy = cy + pad + pw / 2 - ccy;
  const pcx = ccx + dx * Math.cos(a) - dy * Math.sin(a), pcy = ccy + dx * Math.sin(a) + dy * Math.cos(a);
  c.photo(pcx - pw / 2, pcy - pw / 2, pw, pw, 'none', undefined, { rot });
  const tx = ccx + (chh / 2) * Math.sin(a), ty = ccy - (chh / 2) * Math.cos(a);
  c.rect(tx - cw * 0.18, ty - 2.5 * u, cw * 0.36, 5 * u, withAlpha(pal.accent2, 0.8), 'Tape', { rot: rot - 4 });
  const x = portrait ? M : cx + cw + 6 * u, w = portrait ? W - 2 * M : W - x - M;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: portrait ? 'center' : 'left', maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: (portrait ? 8 : 7.5) * u * s, role: 'head', name: 'Headline', color: pal.ink, align: portrait ? 'center' : 'left', lineH: 1.08 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.5 * u * s, name: 'Subheading', color: pal.muted, align: portrait ? 'center' : 'left', maxLines: 4 }) : null,
      k.cta ? pill(c, k.cta, { x: portrait ? W / 2 : x, y: 0, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, anchor: portrait ? 'center' : 'left', name: 'Call to action' }) : null,
    ],
    portrait ? { y0: cy + chh + 5 * u, y1: H - M, gap: (s) => [2 * u, 2.5 * u * s, 3.5 * u * s], anchor: 'middle' } : { y0: M + 26 * u, y1: H - M, gap: (s) => [2 * u, 2.5 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
}
