/** Wide layouts: YouTube thumbnails, web banners, Facebook covers, LinkedIn / X headers. u = 1 % of the height. */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { pill, iconRow } from './common.ts';

/** YouTube: face/photo cut-out on the right over a blob, two-tone headline left. */
export function ytSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(W * 0.5, -H * 0.1, W * 0.6, H * 1.2, A.blob(W * 0.6, H * 1.2, r, 7, 0.15), pal.accent, 'Blob');
  c.path(W * 0.52, H * 0.06, W * 0.4, H * 0.5, A.sparkleField(W * 0.4, H * 0.5, r, 7, 2 * u, 5 * u), pal.accent2, 'Sparkles');
  c.photo(W * 0.58, H * 0.1, W * 0.36, H * 0.9, 'arch');
  const M = 6 * u;
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 5 * u, bg: pal.accent2, color: pal.onAccent2 ?? pal.ink, name: 'Tag', role: 'label' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.52, size: 19 * u * s, role: 'head', name: 'Headline', color: pal.ink}),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W * 0.52, size: 12 * u * s, role: 'head', name: 'Headline 2', color: pal.accent }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u * s, 1 * u], anchor: 'middle' },
  );
}

/** YouTube: giant number, label, arrow sticker. */
export function ytNumber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(W * 0.62, 0, W * 0.38, H, pal.accent, 'Side panel');
  c.photo(W * 0.66, H * 0.12, W * 0.3, H * 0.76, 'rounded');
  const M = 6 * u;
  const n = c.text(k.note ?? '10', { x: M, y: M - 3 * u, w: W * 0.5, size: 50 * u, role: 'num', name: 'Number', color: pal.accent, maxLines: 1, lineH: 1 });
  c.hug(n);
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W * 0.54, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.54, size: 5 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: n.y + n.h + 1 * u, y1: H - M, gap: () => 2 * u, anchor: 'top' },
  );
  c.path(n.x + n.w + 2 * u, M + 6 * u, 16 * u, 16 * u, A.sparkle(16 * u, 16 * u), pal.accent2, 'Sparkle');
}

/** YouTube: versus — two halves and a VS badge. */
export function ytVersus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.rect(0, 0, W / 2, H, pal.accent, 'Left half');
  c.rect(W / 2, 0, W / 2, H, pal.ink, 'Right half');
  c.photo(W * 0.06, H * 0.08, W * 0.38, H * 0.54, 'rounded');
  c.photo(W * 0.56, H * 0.08, W * 0.38, H * 0.54, 'rounded', lin(160, mix(pal.ink, '#ffffff', 0.25), mix(pal.ink, '#ffffff', 0.45)));
  const [a, b] = (k.head ?? 'A|B').split('|');
  c.text(a!, { x: W * 0.04, y: H * 0.68, w: W * 0.42, size: 14 * u, role: 'head', name: 'Left label', color: pal.onAccent, align: 'center', maxLines: 1 });
  c.text(b ?? '', { x: W * 0.54, y: H * 0.68, w: W * 0.42, size: 14 * u, role: 'head', name: 'Right label', color: pal.bg, align: 'center', maxLines: 1 });
  const R = 13 * u;
  c.circle(W / 2, H * 0.36, R, pal.accent2, 'VS badge', { shadow: shadow(withAlpha('#000000', 0.3), 0, 1 * u, 3 * u) });
  const vs = c.text(k.note ?? 'VS', { x: W / 2 - R, y: 0, w: 2 * R, size: 11 * u, role: 'head', name: 'VS', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1, lineH: 1 });
  vs.y = H * 0.36 - vs.h / 2;
}

/** YouTube: bold text on a highlight box, sticker badge. */
export function ytHighlight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.3, 0.4, 0.9, pal.bg2, pal.bg));
  c.photo(W * 0.55, 0, W * 0.45, H, 'rounded', lin(200, pal.deco, pal.accent2));
  const M = 6 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M + 2 * u, y: 0, w: W * 0.55, size: 15 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, extra: { bgBox: { c: pal.accent, pad: 2 * u, radius: 1 * u } } }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.5, size: 6 * u * s, role: 'head', weight: 600, name: 'Subheading', color: pal.ink, maxLines: 2 }) : null,
    ],
    { y0: M + 3 * u, y1: H - M, gap: () => 6 * u, anchor: 'middle' },
  );
  if (k.kicker) {
    const R = 12 * u;
    c.path(W * 0.47, H * 0.08, R * 2, R * 2, A.scallop(R * 2, R * 2, 16), pal.accent2, 'Sticker', { rot: 12 });
    const t = c.text(k.kicker, { x: W * 0.47 + R * 0.25, y: 0, w: R * 1.5, size: 4.6 * u, role: 'label', name: 'Sticker text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, extra: { rot: 12 } });
    t.y = H * 0.08 + R - t.h / 2;
  }
}

/** Banner: text left, abstract circles right, CTA. */
export function bannerLeft(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.circle(W * 0.9, H * 0.2, H * 0.55, pal.accent, 'Circle large');
  c.circle(W * 0.74, H * 0.98, H * 0.28, pal.accent2, 'Circle small');
  c.path(W * 0.62, H * 0.12, H * 0.3, H * 0.3, A.dotGrid(H * 0.3, H * 0.3, 5, 5, 0.9 * u), pal.ink, 'Dot grid', { opacity: 0.45 });
  const M = 8 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.5, size: 4.4 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.52, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.5, size: 5.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 4.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [2.5 * u, 3 * u * s, 5 * u * s], anchor: 'middle' },
  );
}

/** Banner: centred text with ornaments on both sides. */
export function bannerCenter(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const bw = Math.min(H * 0.9, W * 0.22);
  c.path(-bw * 0.25, -H * 0.1, bw, H * 1.2, A.blob(bw, H * 1.2, r, 6, 0.2), pal.accent, 'Blob left');
  c.path(W - bw * 0.75, -H * 0.1, bw, H * 1.2, A.blob(bw, H * 1.2, r, 6, 0.2), pal.accent2, 'Blob right');
  c.path(W * 0.12, H * 0.15, W * 0.76, H * 0.7, A.sparkleField(W * 0.76, H * 0.7, r, 8, 1.5 * u, 4 * u), withAlpha(pal.accent, 0.5), 'Sparkles');
  const M = bw * 0.75 + 4 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 4.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 23 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 5.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: 8 * u, y1: H - 8 * u, gap: (s) => [2.5 * u, 3 * u * s], anchor: 'middle' },
  );
}

/** Profile header (LinkedIn / X): the left third stays calm for the avatar; text right; geometric strip. */
export function profileHeader(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.path(0, 0, W * 0.3, H, A.dotGrid(W * 0.3, H, 14, 5, 0.45 * u), withAlpha(pal.ink, 0.12), 'Dot pattern');
  c.path(W * 0.3, 0, W * 0.07, H, `M${W * 0.05} 0L${W * 0.07} 0L${W * 0.02} ${H}L0 ${H}Z`, pal.accent, 'Slash');
  c.path(W * 0.34, 0, W * 0.07, H, `M${W * 0.05} 0L${W * 0.06} 0L${W * 0.01} ${H}L0 ${H}Z`, pal.accent2, 'Slash thin');
  const x = W * 0.44, w = W * 0.5;
  c.fitStack(
    (s) => [
      c.text(k.head, { x, y: 0, w, size: 19 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 7.5 * u * s, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
      k.web || k.email ? iconRow(c, [k.web && { icon: 'lucide:globe', text: k.web }, k.email && { icon: 'lucide:mail', text: k.email }].filter(Boolean) as { icon: string; text: string }[], { y: 0, x0: x, x1: x + w, size: 5.6 * u, color: pal.ink, iconColor: pal.accent }) : null,
    ],
    { y0: 10 * u, y1: H - 10 * u, gap: (s) => [3 * u * s, 5 * u * s], anchor: 'middle' },
  );
}

/** Profile header B: dark gradient, big wordmark centre-right, wave lines. */
export function profileWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(100, pal.bg, pal.bg2));
  for (let i = 0; i < 4; i++)
    c.path(0, H * (0.45 + i * 0.1), W, H * 0.4, A.waveBand(W, H * 0.4, 4 * u, 2.5, i * 0.8), withAlpha(i % 2 ? pal.accent2 : pal.accent, 0.1 + i * 0.04), `Wave ${i + 1}`);
  const x = W * 0.36, w = W * 0.58;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 5 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'right', maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 20 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'right', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 7.5 * u * s, name: 'Tagline', color: pal.muted, align: 'right', maxLines: 2 }) : null,
    ],
    { y0: 10 * u, y1: H - 10 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'middle' },
  );
}

/* ---------------- photo-led wide layouts (WP10-A) ---------------- */

/** Cover / banner / thumbnail: full-bleed photo, deep left scrim, big headline left, accent rule, CTA. */
export function coverPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = mix(pal.dark ? pal.bg : pal.ink, '#000000', 0.35);
  c.bg(lin(100, dark, mix(pal.accent, '#000000', 0.4)));
  c.photoBg(0, 0, W, H);
  c.rect(0, 0, W, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha(dark, 0.95) }, { o: 0.38, c: withAlpha(dark, 0.86) }, { o: 0.62, c: withAlpha(dark, 0.25) }, { o: 1, c: withAlpha(dark, 0) }] }, 'Photo scrim');
  const M = 8 * u;
  c.rect(M, M, 1 * u, H - 2 * M, pal.accent, 'Accent rule');
  const x = M + 5 * u, w = W * 0.5;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 4.4 * u, role: 'label', name: 'Kicker', color: pal.dark ? pal.accent : mix(pal.accent, '#ffffff', 0.45), maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 17 * u * s, role: 'head', name: 'Headline', color: '#ffffff', lineH: 1.05 }),
      k.sub ? c.text(k.sub, { x, y: 0, w: w * 0.92, size: 5.4 * u * s, name: 'Subheading', color: '#eeeeee', maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x, y: 0, size: 4.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [2.5 * u, 3 * u * s, 5 * u * s], anchor: 'middle' },
  );
}

/** Profile header (LinkedIn / X): photo on the left two thirds fading into a solid colour field; text right-aligned. */
export function profilePhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const pw = W * 0.5;
  c.photoBg(0, 0, pw, H);
  c.rect(pw * 0.55, 0, pw * 0.45 + 1, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha(pal.bg, 0) }, { o: 1, c: withAlpha(pal.bg, 0.9) }] }, 'Photo fade');
  c.path(pw - 8 * u, -H * 0.05, 18 * u, H * 1.1, `M${12 * u} 0L${18 * u} 0L${6 * u} ${H * 1.1}L0 ${H * 1.1}Z`, pal.accent, 'Slash');
  c.path(pw + 6 * u, -H * 0.05, 10 * u, H * 1.1, `M${8 * u} 0L${10 * u} 0L${2 * u} ${H * 1.1}L0 ${H * 1.1}Z`, pal.accent2, 'Slash thin');
  c.path(W - 30 * u, 8 * u, 24 * u, 14 * u, A.dotGrid(24 * u, 14 * u, 8, 5, 0.6 * u), withAlpha(pal.ink, 0.25), 'Dot grid');
  const x = pw + 16 * u, w = W - x - 7 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 5.5 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 22 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2, lineH: 1.05 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 7.5 * u * s, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
      k.web || k.email ? c.text([k.web, k.email].filter(Boolean).join('  ·  '), { x, y: 0, w, size: 5.5 * u, role: 'label', name: 'Contact', color: pal.ink, maxLines: 1 }) : null,
    ],
    { y0: 9 * u, y1: H - 9 * u, gap: (s) => [2.5 * u, 3 * u * s, 5 * u * s], anchor: 'middle' },
  );
}

/** YouTube / wide promo: photo panel right with rounded inner corner, bold two-tone headline left, sticker. */
export function widePhotoPanel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  const px = W * 0.5;
  c.photo(px, 0, W - px, H, 'none');
  c.rect(px - 3 * u, 0, 6 * u, H, pal.accent, 'Divider band');
  const M = 7 * u;
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 4.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: px - 2 * M, size: 18 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 1.02 }),
      k.head2 || k.sub ? c.text(k.head2 ?? k.sub, { x: M, y: 0, w: px - 2 * M, size: 8 * u * s, role: 'head', name: 'Headline 2', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u * s, 2 * u * s], anchor: 'middle' },
  );
  if (k.note) {
    const R = 13 * u;
    c.path(px - R * 1.1, H - M - 2 * R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 18), pal.accent2, 'Sticker', { rot: -12, shadow: shadow(withAlpha('#000000', 0.25), 0, 1 * u, 3 * u) });
    const t = c.text(k.note, { x: px - R * 1.1 + R * 0.2, y: 0, w: R * 1.6, size: 6 * u, role: 'num', name: 'Sticker text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1, extra: { rot: -12 } });
    t.y = H - M - R - t.h / 2;
  }
}
