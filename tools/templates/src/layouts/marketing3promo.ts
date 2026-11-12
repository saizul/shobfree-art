/** WP13-B: sale posts (square / portrait / story), announcements, web banners. u = 1 % of the short side. */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import * as B from './print2-art.ts';
import * as K from './marketing3kit.ts';

/* ---------------- sale ---------------- */

/** Photo + colour split: photo on one half (top on tall formats), offer, prices, code, CTA on the other. */
export function m3SaleSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const tall = H > W * 1.15;
  c.bg(pal.accent);
  const px = 0, py = 0, pw = tall ? W : W * 0.48, ph = tall ? H * 0.48 : H;
  c.rect(px, py, pw, ph, pal.deco, 'Photo backing');
  c.photo(px, py, pw, ph, 'none', undefined, {}, k.labels?.photo);
  if (tall) c.path(0, ph - 6 * u, W, 7 * u, K.waveFill(W, 7 * u, 2 * u, 1, 0.3), pal.accent, 'Photo wave');
  else c.path(pw - 6 * u, 0, 7 * u, H, `M${7 * u} 0L${3 * u} 0Q${-1 * u} ${H / 2} ${3 * u} ${H}L${7 * u} ${H}Z`, pal.accent, 'Photo curve');
  if (k.kicker) pill(c, k.kicker, { x: 5 * u, y: 5 * u, size: 2.8 * u, bg: pal.ink === pal.onAccent ? pal.bg : pal.onAccent, color: pal.accent, name: 'Tag' });
  const x = tall ? 7 * u : pw + 6 * u, w = tall ? W - 14 * u : W - pw - 12 * u;
  const y0 = tall ? ph + 4 * u : 7 * u, y1 = H - 7 * u;
  const off = K.parts(k.off ?? '');
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x, y: 0, w, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.onAccent, maxLines: 1 }) : null,
    c.text(off[0] ?? '', { x, y: 0, w, size: 22 * u * s, role: 'num', name: 'Offer', color: pal.onAccent, maxLines: 1, lineH: 0.9 }),
    c.text(k.head, { x, y: 0, w, size: 6.5 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 3 }),
    k.price ? [
      c.hug(c.text(k.price, { x, y: 0, w: w * 0.5, size: 6 * u * s, role: 'num', name: 'Price', color: pal.onAccent, maxLines: 1 })),
      ...(k.old ? [c.text(k.old, { x: x + w * 0.52, y: 1.4 * u * s, w: w * 0.48, size: 3.4 * u * s, name: 'Old price', color: pal.onAccent, maxLines: 1, extra: { strike: true } })] : []),
    ] : null,
    k.cta ? pill(c, k.cta, { x, y: 0, size: 3 * u, bg: pal.onAccent, color: pal.accent, name: 'Call to action' }) : null,
    k.date ? c.text(k.date, { x, y: 0, w, size: 2.6 * u, name: 'Validity', color: pal.onAccent, maxLines: 2 }) : null,
  ], { y0, y1, gap: (s) => [1 * u, 2 * u * s, 3 * u * s, 3.5 * u * s, 2.5 * u], anchor: 'middle' });
}

/** Ticker tape sale: two crossing rotated bands of repeated words, central card with the offer. */
export function m3SaleTicker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.hatch(W, H, 3 * u, 0.2 * u), withAlpha(pal.ink, 0.05), 'Texture');
  const word = (k.labels?.ticker ?? 'SALE') + '  •  ';
  const band = (cy: number, rot: number, bg: string, fg: string, name: string) => {
    const bw = Math.hypot(W, H) * 1.1, bh = 9 * u;
    c.rect(W / 2 - bw / 2, cy - bh / 2, bw, bh, bg, `${name} band`, { rot });
    const t = c.text(word.repeat(word.length > 12 ? 6 : 9), { x: W / 2 - bw / 2, y: 0, w: bw, size: 4.6 * u, role: 'head', name: `${name} text`, color: fg, maxLines: 1, align: 'center', extra: { rot } });
    K.vc(t, cy);
    c.overlapOk.add(t.id);
  };
  band(H * 0.2, -8, pal.accent2, pal.onAccent2 ?? pal.ink, 'Back ticker');
  band(H * 0.82, 6, pal.accent, pal.onAccent, 'Front ticker');
  const cw = W * 0.74, ch = H > W * 1.4 ? H * 0.4 : H * 0.5, cx = (W - cw) / 2, cy = (H - ch) / 2;
  c.rect(cx, cy, cw, ch, pal.surface, 'Offer card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.22), 0, 1 * u, 4 * u) });
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x: cx + 5 * u, y: 0, w: cw - 10 * u, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    c.text(k.off ?? '', { x: cx + 4 * u, y: 0, w: cw - 8 * u, size: 17 * u * s, role: 'num', name: 'Offer', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.95 }),
    c.text(k.head, { x: cx + 5 * u, y: 0, w: cw - 10 * u, size: 5.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
    k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Code' }) : null,
    k.date ? c.text(k.date, { x: cx + 5 * u, y: 0, w: cw - 10 * u, size: 2.5 * u, name: 'Validity', color: pal.muted, align: 'center', maxLines: 1 }) : null,
  ], { y0: cy + 4 * u, y1: cy + ch - 4 * u, gap: (s) => [1 * u, 2 * u * s, 3 * u * s, 2 * u], anchor: 'middle' });
}

/** Product grid sale: header with offer badge, 2 x 2 photo tiles with price tags, deadline bar. */
export function m3SaleGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const R = 11 * u;
  const hb = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M - 2 * R, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M - 2.4 * R, size: 7 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
  ], { y0: M, y1: H * (H > W * 1.15 ? 0.17 : 0.22), gap: () => 1 * u, anchor: 'middle' });
  const bx = W - M - R, by = M + R;
  c.path(bx - R * 1.1, by - R * 1.1, R * 2.2, R * 2.2, B.burst(R * 2.2, R * 2.2, 26, 0.86), pal.accent, 'Offer badge');
  c.fitStack((s) => [c.text(k.off ?? '', { x: bx - R * 0.8, y: 0, w: R * 1.6, size: 5.5 * u * s, role: 'num', name: 'Offer', color: pal.onAccent, align: 'center', maxLines: 2, lineH: 0.95 })], { y0: by - R * 0.7, y1: by + R * 0.7, gap: () => 0, anchor: 'middle' });
  const items = K.rowsOf(k).slice(0, 4);
  const gap = 3 * u, gy0 = Math.max(hb.bottom, by + R) + 4 * u, gy1 = H - 12 * u;
  const tw = (W - 2 * M - gap) / 2, th = (gy1 - gy0 - gap) / 2;
  items.forEach(([n, p, o], i) => {
    const x = M + (i % 2) * (tw + gap), y = gy0 + Math.floor(i / 2) * (th + gap);
    c.rect(x, y, tw, th, pal.surface, 'Tile', { radius: 2.5 * u, shadow: shadow(withAlpha('#000000', 0.08), 0, 0.4 * u, 1.4 * u) });
    const ih = th - 11 * u;
    c.rect(x + 1.5 * u, y + 1.5 * u, tw - 3 * u, ih, pal.deco, 'Photo backing', { radius: 1.8 * u });
    c.photo(x + 1.5 * u, y + 1.5 * u, tw - 3 * u, ih, 'rounded', undefined, {}, k.labels?.photo);
    c.text(n ?? '', { x: x + 2.5 * u, y: y + ih + 2.6 * u, w: tw * 0.55, size: 2.8 * u, role: 'head', weight: 600, name: 'Product', color: pal.ink, maxLines: 2 });
    const pt = c.text(p ?? '', { x: x + tw * 0.55, y: y + ih + 2 * u, w: tw * 0.45 - 2.5 * u, size: 3.6 * u, role: 'num', name: 'Price', color: pal.ink, align: 'right', maxLines: 1 });
    if (o) c.text(o, { x: x + tw * 0.55, y: pt.y + pt.h + 0.2 * u, w: tw * 0.45 - 2.5 * u, size: 2.3 * u, name: 'Old price', color: pal.muted, align: 'right', maxLines: 1, extra: { strike: true } });
  });
  c.rect(0, H - 9 * u, W, 9 * u, pal.ink, 'Deadline bar');
  K.vc(c.text([k.date, k.web ?? k.phone].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Deadline', color: pal.bg, align: 'center', maxLines: 1 }), H - 4.5 * u);
}

/** Flash sale: lightning bolt, headline, countdown tiles, offer and CTA. */
export function m3SaleFlash(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.35, 0.9, pal.bg2, pal.bg));
  const tall = H > W * 1.15;
  const R = W * 0.36;
  c.path(W / 2 - R * 1.3, (tall ? H * 0.24 : H * 0.28) - R * 1.3, R * 2.6, R * 2.6, B.sunRays(R * 2.6, R * 2.6, 20, 0.3), withAlpha(pal.accent, 0.12), 'Rays');
  const bw = W * 0.22, bh = bw * 1.5;
  c.path(W / 2 - bw / 2, (tall ? H * 0.1 : 4 * u), bw, bh, K.boltD(bw, bh), pal.accent, 'Bolt', { shadow: shadow(withAlpha('#000000', 0.25), 0.6 * u, 0.8 * u, 0) });
  const y0 = (tall ? H * 0.1 : 4 * u) + bh + 3 * u;
  const cd = K.rowsOf(k).slice(0, 4);
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: 8 * u, y: 0, w: W - 16 * u, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    c.text(k.head, { x: 6 * u, y: 0, w: W - 12 * u, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2, lineH: 0.95 }),
    k.off ? c.text(k.off, { x: 8 * u, y: 0, w: W - 16 * u, size: 5 * u * s, role: 'head', name: 'Offer', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    cd.length ? (() => {
      const tw = 15 * u * s, gap = 2.5 * u, tot = cd.length * tw + (cd.length - 1) * gap, x0 = (W - tot) / 2;
      return cd.flatMap(([v, l], i) => [
        c.rect(x0 + i * (tw + gap), 0, tw, tw, pal.ink, 'Countdown tile', { radius: 1.6 * u }),
        c.text(v ?? '', { x: x0 + i * (tw + gap), y: tw * 0.12, w: tw, size: 6.4 * u * s, role: 'num', name: 'Countdown value', color: pal.bg, align: 'center', maxLines: 1 }),
        c.text(l ?? '', { x: x0 + i * (tw + gap), y: tw * 0.66, w: tw, size: 2.4 * u, role: 'label', name: 'Countdown label', color: pal.bg, align: 'center', maxLines: 1 }),
      ]);
    })() : null,
    k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' }) : null,
    k.web || k.brand ? c.text([k.brand, k.web].filter(Boolean).join('  ·  '), { x: 8 * u, y: 0, w: W - 16 * u, size: 2.5 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 }) : null,
  ], { y0, y1: H - 5 * u, gap: (s) => [1.5 * u, 2 * u * s, 4 * u * s, 4 * u * s, 3 * u], anchor: 'middle' });
}

/* ---------------- announcements ---------------- */

/** Notice letter on a coloured ground: folded-corner sheet, stamp, headline, detail rows, sign-off. */
export function m3AnnounceLetter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, B.starLattice(W, H, 12 * u, 0.15 * u), withAlpha(pal.onAccent, 0.12), 'Pattern');
  const sx = 8 * u, sy = 8 * u, sw = W - 16 * u, sh = H - 16 * u, fold = 10 * u;
  c.path(sx, sy, sw, sh, K.sheetD(sw, sh, fold), '#fffdf8', 'Sheet', { shadow: shadow(withAlpha('#000000', 0.25), 0, 1 * u, 3 * u) });
  c.path(sx + sw - fold, sy, fold, fold, K.poly([[0, 0], [0, fold], [fold, fold]]), mix('#fffdf8', '#000000', 0.12), 'Fold');
  const R = 9 * u;
  c.circle(sx + sw - R - 6 * u, sy + sh - R - 6 * u, R, { t: 'none' }, 'Stamp ring', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.4 * u }, rot: -12 });
  c.icon(k.icon ?? 'lucide:megaphone', sx + sw - R * 1.55 - 6 * u, sy + sh - R * 1.55 - 6 * u, R * 1.1, withAlpha(pal.accent, 0.6), 'Stamp icon', { rot: -12 });
  const x = sx + 7 * u, w = sw - 14 * u, ink = '#1f1f1f', mut = '#55514b';
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.8 * u, role: 'label', name: 'Kicker', color: mut, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 8 * u * s, role: 'head', name: 'Headline', color: ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.2 * u * s, name: 'Body', color: mut, maxLines: 5 }) : null,
    ...K.rowsOf(k).slice(0, 4).map(([l, v]) => [
      c.text(l ?? '', { x, y: 0, w: w * 0.3, size: 2.7 * u * s, role: 'label', name: 'Detail label', color: mut, maxLines: 2 }),
      c.text(v ?? '', { x: x + w * 0.32, y: 0, w: w * 0.68, size: 3.2 * u * s, role: 'head', weight: 600, name: 'Detail', color: ink, maxLines: 2 }),
      c.line(x, 5.6 * u * s, w, withAlpha('#000000', 0.12), 0.08 * u, 'Detail rule'),
    ]),
    k.brand ? c.text(`— ${k.brand}`, { x, y: 0, w: w * 0.7, size: 3.4 * u * s, role: 'script', name: 'Sign-off', color: ink, maxLines: 1 }) : null,
  ], { y0: sy + 7 * u, y1: sy + sh - 7 * u, gap: (s) => [2 * u, 3 * u * s, 4 * u * s, 2.6 * u * s, 2.6 * u * s, 2.6 * u * s, 4 * u * s], anchor: 'middle' });
}

/** Spotlight announcement: megaphone in a burst disc, confetti, headline, date chip and info row. */
export function m3AnnounceSpot(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  const dots = Array.from({ length: 26 }, () => [c.r() * W, c.r() * H * 0.45, (0.4 + c.r() * 0.8) * u] as const);
  c.path(0, 0, W, H, dots.map(([x, y, r]) => K.circ(x, y, r)).join(''), withAlpha(pal.accent2, 0.7), 'Confetti');
  const R = W * 0.17, cx = W / 2, cy = H * 0.24;
  c.path(cx - R * 1.35, cy - R * 1.35, R * 2.7, R * 2.7, B.burst(R * 2.7, R * 2.7, 30, 0.84), withAlpha(pal.accent, 0.25), 'Burst');
  c.circle(cx, cy, R, pal.accent, 'Disc');
  c.icon(k.icon ?? 'lucide:megaphone', cx - R * 0.55, cy - R * 0.55, R * 1.1, pal.onAccent, 'Disc icon');
  c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: W / 2, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Tag' }) : null,
    c.text(k.head, { x: 7 * u, y: 0, w: W - 14 * u, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: 10 * u, y: 0, w: W - 20 * u, size: 3.4 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 4 }) : null,
    (() => {
      const rows = [k.date && ['lucide:calendar', k.date], k.time && ['lucide:clock', k.time], k.place && ['lucide:map-pin', k.place]].filter(Boolean) as [string, string][];
      if (!rows.length) return null;
      const cw = (W - 14 * u) / rows.length;
      return rows.flatMap(([ic, t], i) => [
        c.rect(7 * u + i * cw + 1 * u, 0, cw - 2 * u, 12 * u, pal.surface, 'Info card', { radius: 2 * u }),
        c.icon(ic, 7 * u + i * cw + cw / 2 - 2 * u, 1.6 * u, 4 * u, pal.accent, 'Info icon'),
        c.text(t, { x: 7 * u + i * cw + 2.5 * u, y: 6.4 * u, w: cw - 5 * u, size: 2.6 * u, role: 'head', weight: 600, name: 'Info', color: pal.ink, align: 'center', maxLines: 2 }),
      ]);
    })(),
    k.brand ? c.text(k.brand, { x: 8 * u, y: 0, w: W - 16 * u, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }) : null,
  ], { y0: cy + R * 1.3, y1: H - 5 * u, gap: (s) => [2.5 * u, 3 * u * s, 4 * u * s, 3 * u], anchor: 'middle' });
}

/* ---------------- web banners ---------------- */

/** Split banner: text + CTA left, circular photo with blob and ring right. */
export function m3BannerSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const R = H * 0.4, cx = W - R - 10 * u, cy = H / 2;
  c.path(cx - R * 1.3, cy - R * 1.25, R * 2.5, R * 2.5, K.ringsD(R * 2.5, R * 2.5, 4, 0.3 * u), withAlpha(pal.accent, 0.3), 'Rings');
  c.circle(cx + R * 0.15, cy + R * 0.1, R * 1.02, pal.accent, 'Disc');
  c.photo(cx - R, cy - R, 2 * R, 2 * R, 'circle', undefined, {}, k.labels?.photo);
  if (k.off) {
    const r = R * 0.38;
    c.circle(cx - R * 0.85, cy - R * 0.6, r, pal.accent2, 'Sticker');
    c.fitStack(() => [c.text(k.off!, { x: cx - R * 0.85 - r * 0.8, y: 0, w: r * 1.6, size: 5 * u, role: 'num', name: 'Sticker text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 0.95 })], { y0: cy - R * 0.6 - r * 0.7, y1: cy - R * 0.6 + r * 0.7, gap: () => 0, anchor: 'middle' });
  }
  const x = 10 * u, w = cx - R * 1.4 - x;
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x, y: 0, w: w * 0.9, size: 3.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    k.cta ? pill(c, k.cta, { x, y: 0, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
  ], { y0: 9 * u, y1: H - 9 * u, gap: (s) => [2 * u, 3 * u * s, 4 * u * s], anchor: 'middle' });
}

/** Strip banner: bold offer block left, product chips middle, code ticket right. */
export function m3BannerStrip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.chevrons(W, H, 14, 1.2 * u), withAlpha(pal.ink, 0.04), 'Chevrons');
  const bw = W * 0.34;
  c.path(0, 0, bw + 8 * u, H, `M0 0L${bw + 8 * u} 0L${bw} ${H}L0 ${H}Z`, pal.accent, 'Offer block');
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: 8 * u, y: 0, w: bw - 12 * u, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
    c.text(k.off ?? '', { x: 8 * u, y: 0, w: bw - 12 * u, size: 22 * u * s, role: 'num', name: 'Offer', color: pal.onAccent, maxLines: 1, lineH: 0.9 }),
    k.date ? c.text(k.date, { x: 8 * u, y: 0, w: bw - 12 * u, size: 3 * u, name: 'Validity', color: pal.onAccent, maxLines: 2 }) : null,
  ], { y0: 8 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'middle' });
  const tw = W * 0.24, tx = W - tw - 8 * u, th = H * 0.56, ty = (H - th) / 2;
  const x = bw + 14 * u, w = tx - x - 6 * u;
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x, y: 0, w, size: 3.2 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.items?.length ? c.text((k.items ?? []).slice(0, 4).join('  ·  '), { x, y: 0, w, size: 3.2 * u * s, name: 'Features', color: pal.ink, maxLines: 2 }) : null,
  ], { y0: 8 * u, y1: H - 8 * u, gap: (s) => [1.5 * u, 3.5 * u * s], anchor: 'middle' });
  c.rect(tx, ty, tw, th, pal.ink, 'Code ticket', { radius: 2 * u });
  for (let i = 0; i < 6; i++) c.circle(tx, ty + (i + 0.5) * (th / 6), 1.2 * u, pal.bg, 'Ticket notch');
  c.fitStack(() => [
    c.text(k.labels?.code ?? 'Use code', { x: tx + 4 * u, y: 0, w: tw - 8 * u, size: 3 * u, role: 'label', name: 'Code label', color: pal.bg, align: 'center', maxLines: 1 }),
    c.text(k.cta ?? '', { x: tx + 3 * u, y: 0, w: tw - 6 * u, size: 6 * u, role: 'head', name: 'Code', color: pal.accent2, align: 'center', maxLines: 1 }),
    k.web ? c.text(k.web, { x: tx + 4 * u, y: 0, w: tw - 8 * u, size: 2.8 * u, name: 'Website', color: pal.bg, align: 'center', maxLines: 1 }) : null,
  ], { y0: ty + 3 * u, y1: ty + th - 3 * u, gap: () => 1.5 * u, anchor: 'middle' });
}
