/**
 * WP13-A tall layouts: stories (9:16, WhatsApp status) and Pinterest pins (2:3).
 * u = 1 % of the short side. Story layouts keep key text away from the top 12 % / bottom 15 % UI zones.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { block, brandMark, card, detailRows, dk, fade, hasBn, iconRow, K, pill, withAlpha, ARCH_MASK, BLOB_MASK } from './social3kit.ts';

const ph = (k: Copy, n = 1, d = 'city') => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;
const story = (c: Ctx) => c.H / c.W > 1.7;

/** Photo on top, rounded content card overlapping it, CTA pill at the bottom. */
export function t3PhotoCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const pH = H * (story(c) ? 0.56 : 0.52);
  c.bg(pal.bg);
  K.photo(c, ph(k), 0, 0, W, pH, 'none');
  if (k.kicker) pill(c, k.kicker, { x: M, y: story(c) ? H * 0.11 : M, size: 3 * u, bg: pal.surface, color: pal.ink, name: 'Tag' });
  const cy0 = pH - 10 * u, cH = H - cy0 - (story(c) ? H * 0.13 : 6 * u);
  card(c, M * 0.7, cy0, W - 1.4 * M, cH, pal.surface, 'Content card', 4);
  c.rect(W / 2 - 7 * u, cy0 + 3 * u, 14 * u, 0.9 * u, pal.accent, 'Card accent', { radius: 0.45 * u });
  block(c, { ...k, kicker: undefined }, { x: M * 0.7 + 7 * u, w: W - 1.4 * M - 14 * u, y0: cy0 + 8 * u, y1: cy0 + cH - 6 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (story(c) ? 12 : 9) * u, sub: (story(c) ? 4.8 : 3.8) * u, mark: pal.accent, headLines: 4, rows: 'row' });
  if (story(c)) {
    c.icon('lucide:chevron-up', W / 2 - 3 * u, H - H * 0.1, 6 * u, pal.accent, 'Swipe arrow');
    c.text(k.handle ?? k.web ?? k.brand ?? '', { x: M, y: H - H * 0.1 + 6.5 * u, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Handle', color: pal.muted, align: 'center', maxLines: 1 });
  } else brandMark(c, k.brand ?? k.web, W / 2, H - 4.5 * u, 2.8 * u, pal.muted, pal.accent, 'center', W - 2 * M);
}

/** Poll: question card, two option tiles with photos and vote bars. */
export function t3Poll(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(165, pal.accent, dk(pal.accent, 0.25)));
  c.path(0, 0, W, H, A.sparkleField(W, H, r, 10, 2 * u, 4 * u), withAlpha(pal.onAccent, 0.2), 'Sparkles');
  const qy = H * 0.12;
  const q = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11 * u * s, role: 'head', name: 'Question', color: pal.onAccent, align: 'center', maxLines: 3 }),
    ],
    { y0: qy, y1: H * 0.32, gap: () => 2.5 * u, anchor: 'middle' },
  );
  const opts = (k.items ?? ['Yes', 'No']).slice(0, 2);
  const pcts = (k.stats ?? []).map((s) => s.v);
  const top = q.bottom + 6 * u, bot = H * 0.84, g = 5 * u;
  const th = (bot - top - g) / 2;
  opts.forEach((o, i) => {
    const y = top + i * (th + g);
    card(c, M, y, W - 2 * M, th, pal.surface, 'Option card', 4);
    const pw = th - 8 * u;
    K.photo(c, ph(k, i + 1, 'food'), M + 4 * u, y + 4 * u, pw, pw, 'rounded');
    const tx = M + 8 * u + pw, tw = W - M - 4 * u - tx;
    const t = c.text(o, { x: tx, y: y + 5 * u, w: tw, size: 7 * u, role: 'head', name: `Option ${i + 1}`, color: pal.ink, maxLines: 2 });
    const pv = pcts[i];
    if (pv) {
      const by = y + th - 12 * u;
      const pct = Math.min(100, parseFloat(pv.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))) || 50);
      c.rect(tx, by, tw, 3 * u, pal.deco, 'Vote track', { radius: 1.5 * u });
      c.rect(tx, by, tw * pct / 100, 3 * u, i ? pal.accent2 : pal.accent, 'Vote bar', { radius: 1.5 * u });
      c.text(pv, { x: tx, y: by - 7.5 * u, w: tw, size: 5 * u, role: 'num', name: 'Vote share', color: pal.ink, align: 'right', maxLines: 1 });
    }
    void t;
  });
  if (k.sub) c.text(k.sub, { x: M, y: H * 0.865, w: W - 2 * M, size: 3.4 * u, name: 'Footer', color: pal.onAccent, align: 'center', maxLines: 2 });
}

/** Event: oversized day numeral down the left, month + title + details on the right. */
export function t3BigDate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W * 0.4, H, pal.accent, 'Date column');
  c.path(0, H * 0.62, W * 0.4, H * 0.38, K.halftone(W * 0.4, H * 0.38, 8, 12, 1.4 * u, 'y'), withAlpha(pal.onAccent, 0.2), 'Halftone');
  const day = k.labels?.day ?? '18';
  const d = c.text(day, { x: 2 * u, y: 0, w: W * 0.4 - 4 * u, size: 34 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.9 });
  d.y = H * 0.16;
  const m = c.text(k.labels?.month ?? 'JUN', { x: 4 * u, y: d.y + d.h + 1 * u, w: W * 0.4 - 8 * u, size: 6 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 });
  if (k.labels?.week) c.text(k.labels.week, { x: 4 * u, y: m.y + m.h + 1 * u, w: W * 0.4 - 8 * u, size: 3.4 * u, name: 'Weekday', color: pal.onAccent, align: 'center', maxLines: 1 });
  const px = W * 0.4 + 6 * u, pw = W - px - M;
  const top = H * (story(c) ? 0.14 : 0.08);
  K.photo(c, ph(k), px, top, pw, pw * 1.05, ARCH_MASK);
  const rows = detailRows(k, 3);
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: px, y: 0, w: pw, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
      c.text(k.head, { x: px, y: 0, w: pw, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 5 }),
      k.sub ? c.text(k.sub, { x: px, y: 0, w: pw, size: 3.5 * u * s, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
      rows.length ? rowsList(c, rows, px, pw, 3.2 * u * s, pal.ink, pal.accent) : null,
      k.cta ? pill(c, k.cta, { x: px, y: 0, size: 3.2 * u, bg: pal.ink, color: pal.bg, name: 'Call to action', maxW: pw }) : null,
    ],
    { y0: top + pw * 1.05 + 5 * u, y1: H * (story(c) ? 0.86 : 0.94), gap: (s) => [2 * u * s, 3 * u * s, 3.5 * u * s, 4 * u * s], anchor: 'middle' },
  );
}
function rowsList(c: Ctx, rows: { icon: string; text: string }[], x: number, w: number, size: number, color: string, iconColor: string) {
  const out = [] as import('@art/schema').Obj[];
  let y = 0;
  for (const r of rows) {
    out.push(c.icon(r.icon, x, y, size * 1.2, iconColor, 'Icon'));
    const t = c.text(r.text, { x: x + size * 1.8, y, w: w - size * 1.8, size, name: 'Detail', color, maxLines: 2 });
    out.push(t);
    y += Math.max(size * 1.2, t.h) + size * 0.6;
  }
  return out;
}

/** How-to steps: header, vertical timeline with icon nodes and step cards. */
export function t3Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const top = H * (story(c) ? 0.11 : 0.05);
  const head = block(c, k, { x: M, w: W - 2 * M, y0: top, y1: H * (story(c) ? 0.3 : 0.27), ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9.5 * u, sub: 3.6 * u, rows: 'none', anchor: 'top', mark: pal.accent, headLines: 3, kicker: 'pill' }, []);
  const steps = (k.items ?? []).slice(0, 5).map((s) => s.split('|'));
  const icons = k.icons ?? [];
  const y0 = head.bottom + 6 * u, y1 = H * (story(c) ? 0.86 : 0.9);
  const g = 3 * u, sh = Math.min(26 * u, (y1 - y0 - g * (steps.length - 1)) / steps.length);
  const lx = M + 7 * u;
  c.rect(lx - 0.4 * u, y0 + sh / 2, 0.8 * u, (steps.length - 1) * (sh + g), withAlpha(pal.accent, 0.4), 'Timeline');
  steps.forEach(([t1, t2], i) => {
    const y = y0 + i * (sh + g), cyy = y + sh / 2;
    c.circle(lx, cyy, 7 * u, pal.accent, 'Step node');
    c.icon(icons[i] ?? 'lucide:check', lx - 3.6 * u, cyy - 3.6 * u, 7.2 * u, pal.onAccent, 'Step icon');
    const cx0 = lx + 11 * u;
    card(c, cx0, y, W - M - cx0, sh, pal.surface, 'Step card', 3);
    const n = c.text(`${hasBn(t1) ? 'ধাপ ' + K.bnDigits(String(i + 1)) : 'Step ' + (i + 1)}`, { x: cx0 + 5 * u, y: 0, w: W - M - cx0 - 10 * u, size: 2.8 * u, role: 'label', name: 'Step number', color: pal.accent, maxLines: 1 });
    const a = c.text(t1 ?? '', { x: cx0 + 5 * u, y: 0, w: W - M - cx0 - 10 * u, size: 6 * u, role: 'head', name: 'Step title', color: pal.ink, maxLines: 2 });
    const b = t2 ? c.text(t2, { x: cx0 + 5 * u, y: 0, w: W - M - cx0 - 10 * u, size: 3.8 * u, name: 'Step text', color: pal.muted, maxLines: 2 }) : null;
    const tot = n.h + a.h + (b ? b.h + 1 * u : 0) + 1 * u;
    n.y = cyy - tot / 2; a.y = n.y + n.h + 1 * u; if (b) b.y = a.y + a.h + 1 * u;
  });
  if (k.brand || k.handle) c.text(k.handle ?? k.brand, { x: M, y: H - (story(c) ? H * 0.1 : 5 * u), w: W - 2 * M, size: 3 * u, role: 'label', name: 'Handle', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Three stacked photos with a title band across the middle. */
export function t3Collage3(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = 1.5 * u;
  c.bg(pal.bg);
  const bandH = H * 0.24, ph1 = (H - bandH - 3 * g) * 0.5;
  K.photo(c, ph(k), g, g, W - 2 * g, ph1, 'rounded');
  const by = g + ph1 + g;
  c.rect(g, by, W - 2 * g, bandH, pal.accent, 'Title band', { radius: 1.5 * u });
  c.path(g, by, W - 2 * g, bandH, K.waveLines(W - 2 * g, bandH, 5, 1.6 * u, 0.25 * u), withAlpha(pal.onAccent, 0.12), 'Wave lines');
  block(c, k, { x: 9 * u, w: W - 18 * u, y0: by + 4 * u, y1: by + bandH - 4 * u, align: 'center', ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, kickerFg: pal.onAccent, head: 9 * u, sub: 3.4 * u, rows: 'none', headLines: 2 }, []);
  const y2 = by + bandH + g, w2 = (W - 3 * g) / 2, h2 = H - y2 - g;
  K.photo(c, ph(k, 2, ph(k)), g, y2, w2, h2, 'rounded');
  K.photo(c, ph(k, 3, ph(k)), g * 2 + w2, y2, w2, h2, 'rounded');
  if (k.web || k.handle) {
    pill(c, k.web ?? k.handle ?? '', { x: W / 2, y: H - g - 10 * u, size: 3 * u, bg: pal.surface, color: pal.ink, anchor: 'center', name: 'Website' });
  }
}

/** Pinterest guide: huge number + title on colour, photo blob, list of ideas, website footer. */
export function t3Guide(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.4, pal.accent, 'Header');
  const n = c.text(k.off ?? '10', { x: M, y: M, w: W * 0.4, size: 30 * u, role: 'num', name: 'Number', color: pal.onAccent, maxLines: 1, lineH: 0.9 });
  c.hug(n);
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: n.x + n.w + 4 * u, y: 0, w: W - M - n.x - n.w - 4 * u, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: n.x + n.w + 4 * u, y: 0, w: W - M - n.x - n.w - 4 * u, size: 7.4 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 4 }),
    ],
    { y0: M, y1: H * 0.4 - 18 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
  const bw = W * 0.64, bh = bw * 0.78, bx = W - M - bw + 3 * u, byy = H * 0.4 - 16 * u;
  c.path(bx + 3 * u, byy + 3 * u, bw, bh, `M${bw * 0.52} 0C${bw * 0.82} ${bh * 0.02} ${bw} ${bh * 0.22} ${bw * 0.98} ${bh * 0.52}C${bw * 0.96} ${bh * 0.82} ${bw * 0.74} ${bh} ${bw * 0.46} ${bh * 0.98}C${bw * 0.18} ${bh * 0.96} 0 ${bh * 0.76} ${bw * 0.02} ${bh * 0.48}C${bw * 0.04} ${bh * 0.2} ${bw * 0.24} ${-bh * 0.02} ${bw * 0.52} 0Z`, pal.accent2, 'Blob shadow');
  K.photo(c, ph(k), bx, byy, bw, bh, BLOB_MASK);
  const items = (k.items ?? []).slice(0, 5);
  c.fitStack(
    (s) => items.map((it) => {
      const t = c.text(it, { x: M + 6 * u, y: 0, w: W - 2 * M - 6 * u, size: 3.8 * u * s, name: 'Idea', color: pal.ink, maxLines: 2 });
      const b = c.circle(M + 2 * u, 0, 1.3 * u, pal.accent, 'Bullet');
      b.y = t.y + Math.min(t.h, 5 * u) / 2 - 1.3 * u;
      return [b, t];
    }),
    { y0: byy + bh + 5 * u, y1: H - 13 * u, gap: () => 2.4 * u, anchor: 'middle' },
  );
  c.rect(0, H - 9 * u, W, 9 * u, pal.ink, 'Footer band');
  const f = c.text(k.web ?? k.handle ?? '', { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Website', color: pal.bg, align: 'center', maxLines: 1 });
  K.centerY(f, H - 4.5 * u);
}

/** Story promo: sunburst, product photo in a circle, price burst, swipe-up arrow. */
export function t3Promo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(rad(0.5, 0.45, 0.8, pal.bg2, pal.bg));
  const cx = W / 2, cyy = H * 0.47, R = 32 * u;
  c.path(cx - 70 * u, cyy - 70 * u, 140 * u, 140 * u, A.sunburst(140 * u, 140 * u, 28), withAlpha(pal.accent, 0.1), 'Sunburst');
  c.circle(cx, cyy, R + 3 * u, pal.accent, 'Photo ring');
  K.photo(c, ph(k), cx - R, cyy - R, 2 * R, 2 * R, 'circle');
  if (k.price) {
    const s = 14 * u, sx = cx + R * 0.72, sy = cyy - R * 0.78;
    c.path(sx - s, sy - s, 2 * s, 2 * s, A.scallop(2 * s, 2 * s, 22), pal.accent2, 'Price burst', { rot: 8, shadow: shadow(withAlpha('#000000', 0.25), 0, u, 3 * u) });
    const p = c.text(k.price, { x: sx - s * 0.75, y: 0, w: s * 1.5, size: 6 * u, role: 'num', name: 'Price', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1 });
    K.centerY(p, sy);
  }
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: W / 2, y: 0, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
    ],
    { y0: H * 0.11, y1: cyy - R - 6 * u, gap: () => 3 * u, anchor: 'middle' },
  );
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 3 }) : null,
      detailRows(k, 2).length ? iconRow(c, detailRows(k, 2), { y: 0, x0: M, x1: W - M, size: 3.4 * u, color: pal.ink, iconColor: pal.accent, center: true }) : null,
    ],
    { y0: cyy + R + 5 * u, y1: H * 0.81, gap: () => 2.5 * u, anchor: 'middle' },
  );
  c.circle(W / 2, H * 0.865, 5.5 * u, pal.accent, 'Arrow disc');
  c.icon('lucide:chevron-up', W / 2 - 3.5 * u, H * 0.865 - 3.5 * u, 7 * u, pal.onAccent, 'Arrow');
  c.text(k.cta ?? '', { x: M, y: H * 0.865 + 7 * u, w: W - 2 * M, size: 3.4 * u, role: 'label', name: 'Call to action', color: pal.ink, align: 'center', maxLines: 1 });
}

/** Status / greeting: fullbleed photo with a bottom fade into colour carrying a short message. */
export function t3PhotoFade(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const base = pal.dark ? pal.bg : dk(pal.accent, 0.35);
  c.bg(base);
  K.photo(c, ph(k), 0, 0, W, H * 0.72, 'none');
  fade(c, 0, H * 0.3, W, H * 0.42 + 1, base, 180, 'Photo fade');
  if (k.kicker) pill(c, k.kicker, { x: M, y: H * 0.1, size: 3.2 * u, bg: pal.surface, color: pal.ink, name: 'Tag' });
  block(c, { ...k, kicker: undefined }, { x: M, w: W - 2 * M, y0: H * 0.66, y1: H * 0.86, ink: '#ffffff', muted: '#ffffff', accent: pal.accent2, ctaBg: pal.accent2, ctaFg: pal.onAccent2 ?? pal.ink, head: (story(c) ? 15 : 11) * u, sub: (story(c) ? 4.8 : 4) * u, headRole: k.labels?.script ? 'script' : 'head', rows: 'none', headLines: 3, anchor: 'bottom' }, []);
  if (k.brand || k.handle) c.text(k.handle ?? k.brand, { x: M, y: H * 0.9, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Handle', color: '#ffffff', maxLines: 1 });
}

