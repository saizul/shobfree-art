/**
 * WP13-A landscape layouts: YouTube thumbnails (16:9), X posts (16:9), YouTube channel art (2560 x 1440, text in the
 * 1546 x 423 centre safe area), Facebook covers (1640 x 624) and event covers (1920 x 1005).
 * u = 1 % of the short side.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { block, card, dateTile, detailRows, dk, iconRow, K, monogram, pill, starTiles, withAlpha } from './social3kit.ts';

const ph = (k: Copy, n = 1, d = 'city') => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;

/* ---------------- YouTube thumbnails / X posts ---------------- */

/** Huge headline left, photo right with a slanted edge and accent stripe, corner badge. */
export function w3ThumbSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const px = W * 0.47;
  K.photo(c, ph(k), px, 0, W - px, H, 'M.16 0H1V1H0Z');
  const sw = (W - px) * 0.16;
  c.path(px - 3 * u, 0, sw + 3 * u, H, `M${sw + 3 * u} 0L${sw + 3 * u + 2.5 * u} 0L${2.5 * u} ${H}L0 ${H}Z`, pal.accent, 'Edge stripe');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 4 * u, bg: pal.accent, color: pal.onAccent, name: 'Badge', radius: 1 * u });
  const rh = K.rich(k.head, pal.accent);
  c.fitStack(
    (s) => [
      c.text(rh.plain, { x: M, y: 0, w: px - M - 2 * u, size: 17 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4, lineH: 1, ...(rh.runs ? { runs: rh.runs } : {}) }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: px - M - 4 * u, size: 5 * u * s, role: 'label', name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: M + 12 * u, y1: H - M - (k.brand ? 7 * u : 0), gap: (s) => [3 * u * s], anchor: 'middle' },
  );
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 4 * u, w: px - 2 * M, size: 3.4 * u, role: 'label', name: 'Channel', color: pal.muted, maxLines: 1 });
  if (k.note) {
    const R = 11 * u, cx = W - M - R, cyy = M + R;
    c.circle(cx, cyy, R, pal.accent2, 'Corner badge', { shadow: shadow(withAlpha('#000000', 0.3), 0, u, 3 * u) });
    const t = c.text(k.note, { x: cx - R * 0.78, y: 0, w: R * 1.56, size: 5.4 * u, role: 'num', name: 'Badge text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1 });
    K.centerY(t, cyy);
  }
}

/** Giant numeral with a hollow ghost, headline right, photo card under it. */
export function w3ThumbNumber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(rad(0.25, 0.5, 0.9, pal.bg2, pal.bg));
  const num = k.off ?? '5';
  const g = c.text(num, { x: 2 * u, y: 0, w: W * 0.42, size: 70 * u, role: 'num', name: 'Ghost number', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.35), w: 0.5 * u } } });
  K.centerY(g, H / 2 + 4 * u);
  c.overlapOk.add(g.id);
  const n = c.text(num, { x: 2 * u, y: 0, w: W * 0.4, size: 80 * u, role: 'num', name: 'Number', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.9 });
  K.centerY(n, H / 2);
  c.overlapOk.add(n.id);
  const x0 = W * 0.42, cw = W - M - x0;
  const pH = H * 0.42;
  c.rect(x0 + 2 * u, H - M - pH + 2 * u, cw, pH, pal.accent2, 'Photo shadow', { radius: 2 * u });
  K.photo(c, ph(k), x0, H - M - pH, cw, pH, 'rounded');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: x0, y: 0, w: cw, size: 4.4 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: x0, y: 0, w: cw, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, lineH: 1 }),
    ],
    { y0: M, y1: H - M - pH - 4 * u, gap: () => 2 * u, anchor: 'middle' },
  );
}

/** Before/after or A vs B: two photos split, labels on top, arrow disc, dark headline band. */
export function w3ThumbCompare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u;
  c.bg(pal.ink);
  const bandH = H * 0.3;
  K.photo(c, ph(k), 0, 0, W / 2 - 0.6 * u, H - bandH, 'none');
  K.photo(c, ph(k, 2, ph(k)), W / 2 + 0.6 * u, 0, W / 2 - 0.6 * u, H - bandH, 'none');
  const labs = k.items ?? ['Before', 'After'];
  pill(c, labs[0] ?? '', { x: M, y: M, size: 5 * u, bg: pal.surface, color: pal.ink, name: 'Label A', radius: 1 * u });
  pill(c, labs[1] ?? '', { x: W - M, y: M, size: 5 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Label B', radius: 1 * u });
  const R = 9 * u, cyy = (H - bandH) / 2;
  c.circle(W / 2, cyy, R + 1.2 * u, pal.ink, 'Arrow ring');
  c.circle(W / 2, cyy, R, pal.accent, 'Arrow disc');
  c.icon(k.icon ?? 'lucide:arrow-right', W / 2 - R * 0.6, cyy - R * 0.6, R * 1.2, pal.onAccent, 'Arrow');
  c.rect(0, H - bandH, W, bandH, pal.ink, 'Headline band');
  c.rect(0, H - bandH, W, 1.2 * u, pal.accent, 'Band rule');
  const rh = K.rich(k.head, pal.accent);
  const t = c.text(rh.plain, { x: M, y: 0, w: W - 2 * M, size: 13 * u, role: 'head', name: 'Headline', color: pal.bg === pal.ink ? '#ffffff' : (pal.dark ? pal.ink : pal.bg), align: 'center', maxLines: 1, ...(rh.runs ? { runs: rh.runs } : {}) });
  K.centerY(t, H - bandH / 2 + 0.6 * u);
}

/** Tutorial: browser-window card with a photo, headline + step badge on the left, swoop arrow. */
export function w3ThumbWindow(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 6 * u;
  c.bg(lin(135, pal.accent, dk(pal.accent, 0.28)));
  c.path(0, 0, W, H, K.plusField(W, H, r, 22, 2.4 * u, 0.5 * u), withAlpha(pal.onAccent, 0.14), 'Plus field');
  const wx = W * 0.5, wy = H * 0.14, ww = W * 0.46, wh = H * 0.74;
  c.rect(wx + 3 * u, wy + 3 * u, ww, wh, dk(pal.accent, 0.45), 'Window shadow', { radius: 2 * u, rot: 3 });
  c.rect(wx, wy, ww, wh, pal.surface, 'Window', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.3), 0, u, 4 * u) });
  const bar = 7 * u;
  for (let i = 0; i < 3; i++) c.circle(wx + 4 * u + i * 3.6 * u, wy + bar / 2, 1.1 * u, [pal.accent, pal.accent2, pal.deco][i]!, 'Window dot');
  K.photo(c, ph(k, 1, 'tech'), wx + 2 * u, wy + bar, ww - 4 * u, wh - bar - 2 * u, 'rounded');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 4.2 * u, bg: pal.surface, color: pal.ink, name: 'Step badge', radius: 1 * u });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: wx - M - 4 * u, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 4, lineH: 1 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: wx - M - 6 * u, size: 4.6 * u * s, role: 'label', name: 'Subheading', color: pal.onAccent, maxLines: 2 }) : null,
    ],
    { y0: M + 12 * u, y1: H - M, gap: (s) => [3 * u * s], anchor: 'middle' },
  );
  c.path(wx - 12 * u, H - 22 * u, 14 * u, 14 * u, K.swoopArrowD(14 * u, 14 * u, 1 * u), pal.accent2, 'Swoop arrow');
}

/** Landscape quote: big marks, quote text, avatar + author, accent bar. */
export function w3QuoteWide(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.rect(W - 3 * u, 0, 3 * u, H, pal.accent, 'Accent bar');
  c.path(M, M, 16 * u, 14 * u, A.quoteMarks(16 * u, 14 * u), pal.accent, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: M + 22 * u, y: 0, w: W - 2 * M - 26 * u, size: 7.6 * u * s, role: 'head', name: 'Quote', color: pal.ink, maxLines: 5 }),
    ],
    { y0: M, y1: H - M - 16 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  const ay = H - M - 6 * u;
  monogram(c, k.author ?? 'A', M + 28 * u, ay, 5.5 * u, pal.accent, pal.onAccent);
  const n = c.text(k.author ?? '', { x: M + 37 * u, y: ay - 4 * u, w: W * 0.5, size: 3.6 * u, role: 'label', name: 'Author', color: pal.ink, maxLines: 1 });
  c.text(k.role ?? '', { x: M + 37 * u, y: n.y + n.h + 0.3 * u, w: W * 0.5, size: 3 * u, name: 'Role', color: pal.muted, maxLines: 1 });
  if (k.handle) c.text(k.handle, { x: W * 0.6, y: ay - 1.8 * u, w: W * 0.4 - M, size: 3 * u, name: 'Handle', color: pal.muted, align: 'right', maxLines: 1 });
}

/** Landscape announcement: icon tile on the left, text with a link row on the right. */
export function w3Announce(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  const tw = H * 0.62, tx = M, ty = (H - tw) / 2;
  c.rect(tx + 2.5 * u, ty + 2.5 * u, tw, tw, pal.accent2, 'Tile shadow', { radius: 5 * u });
  c.rect(tx, ty, tw, tw, lin(140, pal.accent, dk(pal.accent, 0.22)), 'Icon tile', { radius: 5 * u });
  c.path(tx, ty, tw, tw, A.dotGrid(tw, tw, 9, 9, 0.35 * u), withAlpha(pal.onAccent, 0.18), 'Tile dots');
  c.icon(k.icon ?? 'lucide:megaphone', tx + tw * 0.22, ty + tw * 0.22, tw * 0.56, pal.onAccent, 'Tile icon');
  const x0 = tx + tw + 9 * u;
  block(c, k, { x: x0, w: W - M - x0, y0: M, y1: H - M, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u, sub: 3.8 * u, rows: 'none', headLines: 3, mark: pal.accent, kicker: 'text' }, []);
  if (k.web) {
    c.rect(x0, H - M - 7 * u, W - M - x0, 0.15 * u, pal.deco, 'Link rule');
    iconRow(c, [{ icon: 'lucide:link', text: k.web }], { y: H - M - 4.5 * u, x0, x1: W - M, size: 3.2 * u, color: pal.muted, iconColor: pal.accent });
  }
}

/* ---------------- YouTube channel art (2560 x 1440) ---------------- */
const safe = (c: Ctx) => ({ x0: c.W * 0.2, x1: c.W * 0.8, y0: c.H * 0.355, y1: c.H * 0.645 });

/** Photo backdrop, dark band through the safe area, centred channel name, tagline and schedule chips. */
export function yb3Photo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const S = safe(c);
  c.bg(pal.ink);
  K.photo(c, ph(k), 0, 0, W, H, 'none');
  const band = c.rect(0, S.y0 - 4 * u, W, S.y1 - S.y0 + 8 * u, withAlpha(pal.dark ? pal.bg : '#111111', 0.86), 'Safe band');
  c.rect(0, band.y - 0.8 * u, W, 0.8 * u, pal.accent, 'Band rule');
  c.rect(0, band.y + band.h, W, 0.8 * u, pal.accent, 'Band rule 2');
  const hasChips = !!k.items?.length;
  block(c, k, { x: S.x0, w: S.x1 - S.x0, y0: S.y0, y1: S.y1 - (hasChips ? 6.5 * u : 0), align: 'center', ink: '#ffffff', muted: '#e5e7eb', accent: pal.accent, kickerFg: lightOf(pal), head: 11 * u, sub: 3.2 * u, rows: 'none', headLines: 1 }, []);
  if (hasChips) {
    const ch = K.chips(c, k.items!.slice(0, 4), { x: S.x0, y: 0, maxW: S.x1 - S.x0, size: 2.4 * u, bg: pal.accent, color: pal.onAccent, center: true });
    const b = boxY(ch);
    for (const o of ch) o.y = Math.round((o.y + S.y1 - b.y1) * 100) / 100;
  }
}
const lightOf = (pal: Ctx['pal']) => (pal.dark ? pal.accent : '#ffffff');
function boxY(objs: Obj[]) { let y0 = Infinity, y1 = -Infinity; for (const o of objs) { y0 = Math.min(y0, o.y); y1 = Math.max(y1, o.y + o.h); } return { y0, y1 }; }

/** Geometric: big shapes outside the safe area, centred name + tagline + handle. */
export function yb3Geo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const S = safe(c);
  c.bg(pal.bg);
  c.circle(W * 0.06, H * 0.2, H * 0.36, pal.accent, 'Shape 1');
  c.circle(W * 0.13, H * 0.95, H * 0.26, pal.accent2, 'Shape 2');
  c.path(W * 0.82, -H * 0.08, H * 0.6, H * 0.6, A.ring(H * 0.6, H * 0.6, 3.2 * u), pal.accent2, 'Ring');
  c.rect(W * 0.86, H * 0.55, W * 0.2, H * 0.5, pal.deco, 'Block', { radius: 4 * u, rot: 18 });
  c.path(W * 0.02, H * 0.55, 22 * u, 22 * u, A.dotGrid(22 * u, 22 * u, 6, 6, 0.8 * u), pal.ink, 'Dots', { opacity: 0.4 });
  c.path(W * 0.9, H * 0.18, 22 * u, 22 * u, A.dotGrid(22 * u, 22 * u, 6, 6, 0.8 * u), pal.ink, 'Dots 2', { opacity: 0.4 });
  c.path(W * 0.28, H * 0.12, 30 * u, 6 * u, K.squiggle(30 * u, 6 * u, 3, 1.2 * u), pal.accent, 'Squiggle');
  c.path(W * 0.62, H * 0.8, 30 * u, 6 * u, K.squiggle(30 * u, 6 * u, 3, 1.2 * u), pal.accent2, 'Squiggle 2');
  const res = block(c, k, { x: S.x0 + 8 * u, w: S.x1 - S.x0 - 16 * u, y0: S.y0, y1: S.y1 - (k.handle ? 6 * u : 0), align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 11 * u, sub: 3.2 * u, rows: 'none', headLines: 1 }, []);
  if (k.handle) iconRow(c, [{ icon: k.icon ?? 'lucide:play', text: k.handle }], { y: res.bottom + 2.4 * u, x0: S.x0, x1: S.x1, size: 2.6 * u, color: pal.ink, iconColor: pal.accent, center: true });
}

/** Schedule: name and tagline left of the safe area centre, three day tiles on the right. */
export function yb3Schedule(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const S = safe(c);
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.waveLines(W, H, 14, 3 * u, 0.25 * u), withAlpha(pal.accent, 0.12), 'Wave lines');
  const mid = S.x0 + (S.x1 - S.x0) * 0.5;
  block(c, k, { x: S.x0, w: mid - S.x0 - 4 * u, y0: S.y0, y1: S.y1, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u, sub: 3 * u, rows: 'none', headLines: 2 }, []);
  const days = (k.items ?? []).slice(0, 3).map((s) => s.split('|'));
  const g = 2.4 * u, tw = (S.x1 - mid - 2 * g) / 3, th = S.y1 - S.y0 - 4 * u;
  days.forEach(([d, t], i) => {
    const x = mid + i * (tw + g), y = S.y0 + 2 * u;
    card(c, x, y, tw, th, pal.surface, 'Day tile', 2);
    c.rect(x, y, tw, th * 0.38, i === 1 ? pal.accent2 : pal.accent, 'Day band', { radius: 2 * u });
    c.rect(x, y + th * 0.25, tw, th * 0.13, i === 1 ? pal.accent2 : pal.accent, 'Day band base');
    const a = c.text(d ?? '', { x: x + 2 * u, y: 0, w: tw - 4 * u, size: 3.6 * u, role: 'label', name: 'Day', color: i === 1 ? pal.onAccent2 ?? pal.ink : pal.onAccent, align: 'center', maxLines: 1 });
    K.centerY(a, y + th * 0.19);
    const b = c.text(t ?? '', { x: x + 2 * u, y: 0, w: tw - 4 * u, size: 5 * u, role: 'num', name: 'Time', color: pal.ink, align: 'center', maxLines: 1 });
    K.centerY(b, y + th * 0.69);
  });
}

/** Split: photo on the left with a wave edge, colour right, text in the safe area's right half. */
export function yb3Split(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const S = safe(c);
  c.bg(pal.accent);
  const px = W * 0.5;
  K.photo(c, ph(k), 0, 0, px, H, 'M0 0H.94C1.04 .25 .86 .5 .96 .75C1.02 .88 1 .95 .98 1H0Z');
  c.path(px * 0.93, 0, px * 0.12, H, `M${px * 0.03} 0C${px * 0.13} ${H * 0.25} ${-px * 0.05} ${H * 0.5} ${px * 0.05} ${H * 0.75}C${px * 0.11} ${H * 0.88} ${px * 0.09} ${H * 0.95} ${px * 0.07} ${H}L${px * 0.1} ${H}C${px * 0.12} ${H * 0.95} ${px * 0.14} ${H * 0.88} ${px * 0.08} ${H * 0.75}C${-px * 0.02} ${H * 0.5} ${px * 0.16} ${H * 0.25} ${px * 0.06} 0Z`, pal.accent2, 'Wave edge');
  c.path(W * 0.84, H * 0.08, 26 * u, 26 * u, A.ring(26 * u, 26 * u, 1 * u), withAlpha(pal.onAccent, 0.3), 'Ring');
  block(c, k, { x: px + 6 * u, w: S.x1 - px - 6 * u, y0: S.y0, y1: S.y1, ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, kickerFg: pal.onAccent, head: 9.5 * u, sub: 3 * u, rows: 'none', headLines: 2, ctaBg: pal.ink, ctaFg: pal.bg === pal.ink ? '#ffffff' : pal.bg }, []);
}

/* ---------------- Facebook covers (1640 x 624) and event covers (1920 x 1005) ---------------- */

/** Text left, photo right with a curved edge, contact chips. */
export function fc3PhotoRight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(120, pal.bg, pal.bg2));
  const px = W * 0.5;
  c.path(px - 4 * u, 0, W - px + 4 * u, H, `M${0.12 * (W - px)} 0C${-0.04 * (W - px)} ${H * 0.3} ${-0.04 * (W - px)} ${H * 0.7} ${0.12 * (W - px)} ${H}H${W - px + 4 * u}V0Z`, pal.accent, 'Curve accent');
  K.photo(c, ph(k), px, 0, W - px, H, 'M.12 0H1V1H.12C-.04 .7 -.04 .3 .12 0Z');
  c.path(M * 0.6, H - 14 * u, 18 * u, 18 * u, A.dotGrid(18 * u, 18 * u, 6, 6, 0.5 * u), pal.accent2, 'Dots', { opacity: 0.6 });
  block(c, k, { x: M + 6 * u, w: px - M - 14 * u, y0: M, y1: H - M, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 14 * u, sub: 4.6 * u, rows: 'row', headLines: 2, mark: pal.accent, kicker: 'text' });
}

/** Event cover: photo left fading into colour, date tile, title, venue rows and CTA. */
export function fc3Event(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const pw = W * 0.5;
  K.photo(c, ph(k), 0, 0, pw, H, 'none');
  c.rect(pw - 20 * u, 0, 20 * u + 1, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha(pal.bg, 0) }, { o: 1, c: pal.bg }] }, 'Photo fade');
  const tw = 20 * u;
  dateTile(c, pw - tw / 2, M, tw, k.labels?.day ?? '12', k.labels?.month ?? 'DEC', { bg: pal.surface, fg: pal.ink, band: pal.accent, bandFg: pal.onAccent, week: k.labels?.week });
  block(c, k, { x: pw + tw / 2 + 6 * u, w: W - M - pw - tw / 2 - 6 * u, y0: M, y1: H - M, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 10 * u, sub: 3.6 * u, rows: 'list', headLines: 3, kicker: 'text', ctaBg: pal.ink, ctaFg: pal.bg });
}

/** Centred: patterned sides, centre panel with the message (works for pages, groups, NGOs). */
export function fc3Centered(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, starTiles(W, H, 16 * u), withAlpha(pal.onAccent, 0.14), 'Star tiles');
  const pw = W * 0.56, px = (W - pw) / 2, py = H * 0.14, pH = H * 0.72;
  c.rect(px, py, pw, pH, pal.bg, 'Centre panel', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, u, 4 * u) });
  c.path(px + 2.5 * u, py + 2.5 * u, pw - 5 * u, pH - 5 * u, A.frameD(pw - 5 * u, pH - 5 * u, 0.35 * u), withAlpha(pal.accent, 0.5), 'Panel frame');
  block(c, k, { x: px + 8 * u, w: pw - 16 * u, y0: py + 6 * u, y1: py + pH - 6 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 13 * u, sub: 4.6 * u, rows: 'row', headLines: 2, kicker: 'text' });
}

/** Photo fan on the right (three tilted cards), text left. */
export function fc3Strip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.rect(W * 0.52, 0, W * 0.48, H, pal.bg2, 'Right panel');
  c.path(W * 0.52, 0, W * 0.48, H, K.hatch(W * 0.48, H, 30, 0.2 * u), withAlpha(pal.accent, 0.12), 'Hatch');
  const cw = H * 0.62, chh = H * 0.72, cyy = H * 0.5;
  const pos: [number, number][] = [[W * 0.6, -8], [W * 0.72, 3], [W * 0.84, -4]];
  pos.forEach(([cx, rot], i) => {
    const x = cx - cw / 2, y = cyy - chh / 2;
    c.rect(x, y, cw, chh, pal.surface, 'Photo card', { rot, shadow: shadow(withAlpha('#000000', 0.25), 0, u, 3 * u) });
    const pad = 2 * u;
    K.photo(c, ph(k, i + 1, ph(k)), x + pad, y + pad, cw - 2 * pad, chh - 2 * pad, 'none', undefined, { rot });
  });
  block(c, k, { x: M, w: W * 0.4 - M, y0: M, y1: H - M, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 11 * u, sub: 4 * u, rows: 'row', headLines: 3, mark: pal.accent, kicker: 'pill' });
}

