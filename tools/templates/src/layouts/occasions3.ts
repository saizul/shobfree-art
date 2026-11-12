/**
 * WP13-A occasion layouts: Ramadan, Eid, Pohela Boishakh, national days, Puja, New Year, Christmas, birthday,
 * anniversary, Mother's/Father's Day, condolence. Adapt to square posts, stories (9:16) and 5x7 cards.
 * u = 1 % of the short side. Original drawings and compositions written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import * as P2 from './print2-art.ts';
import {
  block, bow, candle, card, check, dk, firework, fir, bauble, flower, gift, heartD, HEART_MASK, ARCH_MASK, K,
  lt, pill, rings, snowflake, starTiles, stem, withAlpha, wreath, detailRows,
} from './social3kit.ts';

const ph = (k: Copy, n = 1, d = 'festival') => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;
const ratio = (c: Ctx) => c.H / c.W;
const isStory = (c: Ctx) => ratio(c) > 1.6;
const isCard = (c: Ctx) => ratio(c) > 1.2 && ratio(c) <= 1.6;
/** vertical scale: stories and cards get bigger type than squares */
const vf = (c: Ctx) => (isStory(c) ? 1.3 : isCard(c) ? 1.15 : 1);

/** Row of hanging lanterns (cord + lantern drawn per item) inside [x0, x0 + w], hanging up to h. */
function lanterns(c: Ctx, x0: number, w: number, h: number, n: number, color: string) {
  const step = w / n, u = c.u;
  for (let i = 0; i < n; i++) {
    const cx = x0 + step * (i + 0.5), lw = Math.min(step * 0.5, 9 * u), lh = lw * 1.9;
    const len = Math.max(2 * u, h - lh - (i % 2 ? 0 : h * 0.25) - c.r() * h * 0.12);
    c.rect(cx - 0.12 * u, 0, 0.24 * u, len + 1, withAlpha(color, 0.7), 'Lantern cord');
    c.path(cx - lw / 2, len, lw, lh, A.lantern(lw, lh), color, 'Lantern');
  }
}

/* ---------------- Ramadan & Eid ---------------- */

/** Sehri & iftar timetable: crescent header, striped rows "day|date|sehri|iftar". */
export function o3RamadanTimes(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H, starTiles(W, H, 14 * u), withAlpha(pal.accent, 0.06), 'Star tiles');
  const hH = H * (isStory(c) ? 0.2 : 0.24);
  c.path(M - 1 * u, M - 1 * u, 13 * u, 13 * u, A.crescent(13 * u, 13 * u, 0.36, -30), pal.accent, 'Crescent');
  c.path(M + 9 * u, M + 1 * u, 3.6 * u, 3.6 * u, K.starD(3.6 * u, 3.6 * u, 5, 0.45), pal.accent, 'Star');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M + 16 * u, y: 0, w: W - 2 * M - 16 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M + 16 * u, y: 0, w: W - 2 * M - 16 * u, size: 7 * u * s * vf(c), role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M + 16 * u, y: 0, w: W - 2 * M - 16 * u, size: 2.9 * u, name: 'City', color: pal.muted, maxLines: 1 }) : null,
    ],
    { y0: M, y1: hH, gap: () => 1.2 * u, anchor: 'middle' },
  );
  const rows = (k.items ?? []).map((r) => r.split('|'));
  const heads = (k.labels?.cols ?? 'Day|Date|Sehri ends|Iftar').split('|');
  const tx = M, tw = W - 2 * M, ty = hH + 3 * u, footH = 10 * u;
  const rh = Math.min(9 * u * vf(c), (H - ty - footH - M) / (rows.length + 1));
  const cols = [0, 0.22, 0.52, 0.76].map((f) => tx + f * tw);
  const colW = [0.22, 0.3, 0.24, 0.24].map((f) => f * tw);
  c.rect(tx, ty, tw, rh, pal.accent, 'Table head', { radius: 1.4 * u });
  heads.forEach((hd, i) => {
    const t = c.text(hd, { x: cols[i]! + 2 * u, y: 0, w: colW[i]! - 3 * u, size: 2.6 * u, role: 'label', name: 'Column head', color: pal.onAccent, align: i >= 2 ? 'center' : 'left', maxLines: 1 });
    K.centerY(t, ty + rh / 2);
  });
  rows.forEach((r, j) => {
    const y = ty + (j + 1) * rh;
    c.rect(tx, y, tw, rh, j % 2 ? pal.surface : withAlpha(pal.surface, 0.55), 'Table row');
    r.forEach((cell, i) => {
      const t = c.text(cell, { x: cols[i]! + 2 * u, y: 0, w: colW[i]! - 3 * u, size: (i >= 2 ? 3.2 : 2.8) * u, role: i >= 2 ? 'num' : 'body', name: i >= 2 ? 'Time' : 'Day', color: i === 3 ? pal.accent : pal.ink, align: i >= 2 ? 'center' : 'left', maxLines: 1 });
      K.centerY(t, y + rh / 2);
    });
  });
  const fy = ty + (rows.length + 1) * rh + 2.5 * u;
  c.text(k.note ?? '', { x: M, y: fy, w: W * 0.46, size: 2.4 * u, name: 'Note', color: pal.muted, maxLines: 2 });
  if (k.brand) c.text(k.brand, { x: W * 0.5, y: fy, w: W * 0.5 - M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Hanging lanterns over an arch-topped card carrying the invitation details. */
export function o3IftarInvite(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.2, 1, pal.bg2, pal.bg));
  const lh = H * (isStory(c) ? 0.2 : 0.24);
  lanterns(c, M, W - 2 * M, lh, 5, pal.accent);
  const cx0 = M + 2 * u, cy0 = lh + 6 * u, cw = W - 2 * cx0, chh = H - cy0 - M;
  c.path(cx0, cy0, cw, chh, `M0 ${chh}V${cw * 0.3}A${cw / 2} ${cw * 0.3} 0 0 1 ${cw} ${cw * 0.3}V${chh}Z`, pal.surface, 'Arch card', { shadow: shadow(withAlpha('#000000', 0.2), 0, u, 4 * u) });
  c.path(cx0 + 2.5 * u, cy0 + 2.5 * u, cw - 5 * u, chh - 5 * u, `M0 ${chh - 5 * u}V${(cw - 5 * u) * 0.3}A${(cw - 5 * u) / 2} ${(cw - 5 * u) * 0.3} 0 0 1 ${cw - 5 * u} ${(cw - 5 * u) * 0.3}V${chh - 5 * u}Z`, { t: 'none' }, 'Arch line', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.3 * u } });
  block(c, k, { x: cx0 + 8 * u, w: cw - 16 * u, y0: cy0 + cw * 0.14, y1: cy0 + chh - 7 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, kickerFg: pal.accent, head: 8.5 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'list', headLines: 3, headRole: 'script', ctaBg: pal.accent, ctaFg: pal.onAccent });
  if (k.brand) c.text(k.brand, { x: cx0, y: cy0 + chh - 6 * u, w: cw, size: 2.5 * u, role: 'label', name: 'Host', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Arch window with a night sky, crescent and stars; greeting below. */
export function o3MoonArch(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, H * 0.82, W, H * 0.18, A.skyline(W, H * 0.18), withAlpha(pal.accent, 0.15), 'Mosque skyline');
  const aw = W * (isStory(c) ? 0.66 : 0.5), ah = aw * 1.15, ax = (W - aw) / 2, ay = isStory(c) ? H * 0.12 : M;
  const arch = (w: number, h: number) => `M0 ${h}V${w * 0.5}C0 ${w * 0.18} ${w * 0.3} ${w * 0.05} ${w / 2} 0C${w * 0.7} ${w * 0.05} ${w} ${w * 0.18} ${w} ${w * 0.5}V${h}Z`;
  c.path(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, arch(aw + 4 * u, ah + 4 * u), pal.accent, 'Arch frame');
  c.path(ax, ay, aw, ah, arch(aw, ah), lin(180, '#0b1430', '#26305e'), 'Night sky');
  c.path(ax + aw * 0.1, ay + ah * 0.2, aw * 0.8, ah * 0.6, A.sparkleField(aw * 0.8, ah * 0.6, r, 9, 0.8 * u, 2 * u), '#fff6d8', 'Stars');
  c.path(ax + aw * 0.3, ay + ah * 0.18, aw * 0.4, aw * 0.4, A.crescent(aw * 0.4, aw * 0.4, 0.34, -25), '#f6d77a', 'Crescent');
  c.path(ax + aw * 0.12, ay + ah * 0.62, aw * 0.76, ah * 0.38, A.skyline(aw * 0.76, ah * 0.38), '#0a0f22', 'Inner skyline');
  block(c, k, { x: M, w: W - 2 * M, y0: ay + ah + 5 * u, y1: H - M - (k.brand ? 5 * u : 0), align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 10 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', mark: pal.accent }, []);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Star-tile background with an octagonal medallion holding the greeting. */
export function o3Mosaic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, starTiles(W, H, 18 * u), withAlpha(pal.onAccent, 0.14), 'Star tiles');
  const s = Math.min(W - 2 * M, H * 0.8), x = (W - s) / 2, y = (H - s) / 2;
  const oct = (w: number) => { const q = w * 0.29; return `M${q} 0H${w - q}L${w} ${q}V${w - q}L${w - q} ${w}H${q}L0 ${w - q}V${q}Z`; };
  c.path(x - 1.5 * u, y - 1.5 * u, s + 3 * u, s + 3 * u, oct(s + 3 * u), pal.accent2, 'Medallion rim', { shadow: shadow(withAlpha('#000000', 0.3), 0, u, 4 * u) });
  c.path(x, y, s, s, oct(s), pal.bg, 'Medallion');
  c.path(x + 3 * u, y + 3 * u, s - 6 * u, s - 6 * u, oct(s - 6 * u), { t: 'none' }, 'Medallion line', { stroke: { c: withAlpha(pal.accent2, 0.8), w: 0.35 * u } });
  c.path(W / 2 - 6 * u, y + 7 * u, 12 * u, 12 * u, P2.star8(12 * u, 12 * u), pal.accent2, 'Star emblem');
  block(c, k, { x: x + s * 0.16, w: s * 0.68, y0: y + 21 * u, y1: y + s - 8 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.dark ? pal.accent2 : pal.accent, kickerFg: pal.muted, head: 10 * u, sub: 3.3 * u, rows: 'none', headLines: 2, headRole: 'script' }, []);
  if (k.brand) c.text(k.brand, { x: x + s * 0.2, y: y + s - 6.5 * u, w: s * 0.6, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Photo greeting: photo top, colour band with greeting, brand line. Works for any festival. */
export function o3PhotoGreeting(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  const pH = H * (isStory(c) ? 0.58 : 0.55);
  c.bg(pal.accent);
  K.photo(c, ph(k), 0, 0, W, pH, 'none');
  c.path(0, pH - 3 * u, W, 6 * u, A.waveBand(W, 6 * u, 1.6 * u, 3), pal.accent, 'Wave edge');
  c.path(W * 0.05, pH + 2 * u, W * 0.9, H - pH - 4 * u, A.sparkleField(W * 0.9, H - pH - 4 * u, r, 6, 1 * u, 2.2 * u), withAlpha(pal.onAccent, 0.25), 'Sparkles');
  if (k.kicker) pill(c, k.kicker, { x: M, y: isStory(c) ? H * 0.1 : M, size: 2.8 * u, bg: pal.surface, color: pal.ink, name: 'Tag' });
  block(c, { ...k, kicker: undefined }, { x: M, w: W - 2 * M, y0: pH + 5 * u, y1: H - M - (k.brand ? 5 * u : 0), align: 'center', ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, head: 10 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script' }, []);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 2.5 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.onAccent, align: 'center', maxLines: 1 });
}

/** Festival offer: motif across the top (lanterns, bunting, snow, diyas, fireworks), big discount, CTA. */
export function o3FestOffer(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(lin(165, pal.bg, pal.bg2));
  const motif = k.labels?.motif ?? 'lantern';
  const mh = H * (isStory(c) ? 0.17 : 0.2);
  if (motif === 'lantern') {
    lanterns(c, 0, W, mh, 7, pal.accent);
  } else if (motif === 'bunting') {
    const b = P2.bunting(W, mh, 14, 3);
    c.path(0, 2 * u, W, mh, b.cord, pal.ink, 'Bunting cord', { opacity: 0.5 });
    b.flags.forEach((f, i) => c.path(0, 2 * u, W, mh, f, [pal.accent, pal.accent2, pal.deco][i % 3]!, `Bunting ${i + 1}`));
  } else if (motif === 'snow') {
    for (let i = 0; i < 9; i++) { const s = (4 + r() * 6) * u; c.path(r() * (W - s), r() * mh, s, s, snowflake(s, s), withAlpha(pal.accent, 0.35 + r() * 0.4), 'Snowflake'); }
  } else if (motif === 'diya') {
    for (let i = 0; i < 5; i++) { const s = 12 * u, x = M + i * ((W - 2 * M - s) / 4); c.path(x, mh * 0.35, s, s * 0.8, A.diya(s, s * 0.8), pal.accent, 'Diya'); c.path(x + s * 0.38, mh * 0.35 - s * 0.45, s * 0.24, s * 0.45, A.flame(s * 0.24, s * 0.45), pal.accent2, 'Flame'); }
  } else {
    for (let i = 0; i < 4; i++) { const s = (14 + r() * 10) * u; c.path(r() * (W - s), r() * (mh - s * 0.3), s, s, firework(s, s, 14), [pal.accent, pal.accent2][i % 2]!, 'Firework'); }
  }
  const [num, unit] = K.splitNum(k.off ?? '30%');
  const oy = mh + 8 * u;
  const n = c.text(num, { x: M, y: oy, w: W * 0.62, size: 30 * u * vf(c), role: 'num', name: 'Discount', color: pal.accent, maxLines: 1, lineH: 0.9 });
  c.hug(n);
  const ux = n.x + n.w + 2 * u;
  const ut = c.text(unit || '%', { x: ux, y: n.y + n.h * 0.05, w: W - M - ux, size: 12 * u * vf(c), role: 'num', name: 'Unit', color: pal.accent, maxLines: 1, lineH: 0.95 });
  c.text(k.note ?? 'OFF', { x: ux, y: ut.y + ut.h + 0.5 * u, w: W - M - ux, size: 4.4 * u * vf(c), role: 'head', name: 'Offer label', color: pal.ink, maxLines: 2 });
  block(c, k, { x: M, w: W - 2 * M, y0: n.y + n.h + 4 * u, y1: H - M - 9 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'row', headLines: 3, kicker: 'pill', kickerBg: pal.ink, kickerFg: pal.bg, mark: pal.accent }, undefined);
  c.rect(0, H - 8 * u, W, 8 * u, pal.ink, 'Footer band');
  const f = c.text([k.brand, k.web ?? k.phone].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Footer', color: pal.bg, align: 'center', maxLines: 1 });
  K.centerY(f, H - 4 * u);
}

/* ---------------- Pohela Boishakh ---------------- */

/** Big alpana rosette in red & white, greeting below with fish flank. */
export function o3Alpana(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, 4 * u, A.zigzag(W, 4 * u, 30), pal.accent, 'Border top');
  c.path(0, H - 4 * u, W, 4 * u, A.zigzag(W, 4 * u, 30), pal.accent, 'Border bottom', { flipY: true });
  const R = Math.min(W * 0.36, H * 0.24), cx = W / 2, cyy = (isStory(c) ? H * 0.3 : H * 0.34);
  const [a, b] = A.rosette(2 * R, 2 * R, 16);
  c.path(cx - R, cyy - R, 2 * R, 2 * R, a, pal.accent, 'Alpana');
  c.path(cx - R, cyy - R, 2 * R, 2 * R, b, pal.accent2, 'Alpana detail');
  c.circle(cx, cyy, R * 0.32, pal.bg, 'Alpana centre');
  c.path(cx - R * 0.22, cyy - R * 0.12, R * 0.44, R * 0.24, A.fish(R * 0.44, R * 0.24), pal.accent, 'Fish');
  block(c, k, { x: M, w: W - 2 * M, y0: cyy + R + 5 * u, y1: H - M - (k.brand ? 5 * u : 0), align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 10 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'none', headLines: 2, mark: pal.accent }, []);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Gamchha woven check background, white card with greeting and a red ribbon. */
export function o3Gamchha(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, check(W, H, 12 * u, 2.2 * u), withAlpha(pal.onAccent, 0.22), 'Check weave');
  c.path(0, 0, W, H, check(W, H, 12 * u, 0.6 * u), withAlpha(pal.accent2, 0.5), 'Check thread');
  const cw = W - 2 * M - 4 * u, chh = H * (isStory(c) ? 0.56 : 0.66), cx0 = (W - cw) / 2, cy0 = (H - chh) / 2;
  card(c, cx0, cy0, cw, chh, pal.bg, 'Greeting card', 1);
  const rb = 7 * u;
  c.rect(cx0, cy0 + 6 * u, cw, rb, pal.accent, 'Ribbon');
  const kk = c.text(k.kicker ?? '', { x: cx0 + 4 * u, y: 0, w: cw - 8 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.centerY(kk, cy0 + 6 * u + rb / 2);
  block(c, { ...k, kicker: undefined }, { x: cx0 + 6 * u, w: cw - 12 * u, y0: cy0 + rb + 11 * u, y1: cy0 + chh - (k.brand ? 10 * u : 6 * u), align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 10 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'row', headLines: 2, mark: pal.accent }, undefined);
  if (k.brand) {
    c.line(cx0 + cw * 0.3, cy0 + chh - 9 * u, cw * 0.4, withAlpha(pal.accent, 0.5), 0.15 * u, 'Divider');
    c.text(k.brand, { x: cx0, y: cy0 + chh - 7 * u, w: cw, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
  }
}

/* ---------------- national days ---------------- */

/** Tribute: big date numerals, emblem (minar / memorial / flag) on a ground band, solemn headline. */
export function o3Tribute(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const em = k.labels?.emblem ?? 'flag';
  const day = k.labels?.day ?? '16';
  const d = c.text(day, { x: M, y: M, w: W * 0.5, size: 32 * u, role: 'num', name: 'Day', color: pal.accent, maxLines: 1, lineH: 0.9 });
  c.hug(d);
  c.text(k.labels?.month ?? '', { x: d.x + d.w + 3 * u, y: d.y + d.h * 0.2, w: W - M - d.x - d.w - 3 * u, size: 5.5 * u, role: 'label', name: 'Month', color: pal.ink, maxLines: 2 });
  const gy = H * 0.66, eh = H * 0.3, ew = em === 'flag' ? W * 0.42 : eh * 0.9;
  c.rect(0, gy, W, H - gy, pal.surface, 'Ground', { opacity: pal.dark ? 0.25 : 1 });
  if (em === 'minar') {
    c.circle(W * 0.72, gy - eh * 0.45, eh * 0.32, '#c62828', 'Red sun');
    c.path(W * 0.72 - ew / 2, gy - eh, ew, eh, A.shaheedMinar(ew, eh), pal.ink, 'Shaheed Minar');
  } else if (em === 'memorial') {
    c.circle(W * 0.72, gy - eh * 0.55, eh * 0.3, '#c62828', 'Red sun');
    c.path(W * 0.72 - ew / 2, gy - eh, ew, eh, A.memorial(ew, eh), pal.ink, 'Memorial');
  } else {
    const fx = W * 0.5, fy = gy - eh * 0.95;
    c.rect(fx - 0.8 * u, fy, 1.6 * u, eh * 0.95, pal.ink, 'Flag pole');
    c.path(fx + 0.8 * u, fy + 1 * u, ew, ew * 0.6, A.wavingFlag(ew, ew * 0.6, 2 * u), '#006a4e', 'Flag');
    c.circle(fx + 0.8 * u + ew * 0.45, fy + 1 * u + ew * 0.3, ew * 0.6 * 0.33, '#f42a41', 'Flag disc');
  }
  block(c, k, { x: M, w: W - 2 * M, y0: gy + 4 * u, y1: H - M - (k.brand ? 5 * u : 0), align: 'left', ink: pal.dark ? pal.ink : pal.ink, muted: pal.muted, accent: pal.accent, head: 7.5 * u * vf(c), sub: 3.2 * u * vf(c), rows: 'none', headLines: 2, kicker: 'none' }, []);
  if (k.kicker) c.text(k.kicker, { x: M, y: d.y + d.h + 2 * u, w: W * 0.5, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 2 });
  if (k.brand) c.text(k.brand, { x: W * 0.5, y: H - M - 2 * u, w: W * 0.5 - M, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'right', maxLines: 1 });
}

/* ---------------- New Year ---------------- */

/** Huge year digits (last digit in accent), firework bursts and a greeting. */
export function o3YearNumerals(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.3, 1, pal.bg2, pal.bg));
  for (let i = 0; i < 5; i++) { const s = (16 + r() * 16) * u; c.path(r() * (W - s), r() * H * 0.3, s, s, firework(s, s, 16), [pal.accent, pal.accent2, pal.deco][i % 3]!, 'Firework', { opacity: 0.85 }); }
  const year = k.labels?.year ?? '2027';
  const head = year.slice(0, -1), last = year.slice(-1);
  const t = c.text(year, { x: M, y: 0, w: W - 2 * M, size: 34 * u, role: 'num', name: 'Year', color: pal.ink, align: 'center', maxLines: 1, lineH: 0.9, runs: [{ text: head }, { text: last, fill: pal.accent }] });
  K.centerY(t, H * (isStory(c) ? 0.4 : 0.42));
  block(c, k, { x: M, w: W - 2 * M, y0: t.y + t.h + 4 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, kicker: 'pill', kickerBg: pal.accent, kickerFg: pal.onAccent, headRole: 'script' }, []);
  if (k.brand) c.text(k.brand, { x: M, y: t.y - 7 * u, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Night sky of fireworks over a city line, clock-face countdown and greeting card. */
export function o3Fireworks(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(lin(180, '#0b1026', '#1d1b4a'));
  for (let i = 0; i < 7; i++) { const s = (12 + r() * 22) * u; c.path(r() * (W - s), r() * H * 0.45, s, s, firework(s, s, 18), ['#f9c74f', '#f472b6', '#7dd3fc', '#fca5a5'][i % 4]!, 'Firework', { opacity: 0.9 }); }
  c.path(0, H * 0.48, W, H * 0.12, A.skyline(W, H * 0.12), '#05081a', 'City line');
  c.rect(0, H * 0.6 - 1, W, H * 0.4 + 1, pal.bg, 'Lower panel');
  const R = 11 * u, cx = W / 2, cyy = H * 0.6;
  c.circle(cx, cyy, R + 1.5 * u, pal.bg, 'Clock ring');
  c.circle(cx, cyy, R, pal.accent, 'Clock');
  c.path(cx - R * 0.85, cyy - R * 0.85, R * 1.7, R * 1.7, K.ticks(R * 1.7, R * 1.7, 12, 1.4 * u, 0.4 * u), pal.onAccent, 'Clock ticks');
  c.rect(cx - 0.5 * u, cyy - R * 0.62, 1 * u, R * 0.62, pal.onAccent, 'Hour hand', { radius: 0.5 * u });
  c.rect(cx - 0.35 * u, cyy - R * 0.78, 0.7 * u, R * 0.78, pal.onAccent, 'Minute hand', { radius: 0.35 * u, rot: 6 });
  block(c, k, { x: M, w: W - 2 * M, y0: cyy + R + 5 * u, y1: H - M - (k.brand ? 4 * u : 0), align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8.5 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, mark: pal.accent }, []);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 2.5 * u, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/* ---------------- Christmas ---------------- */

/** Geometric tree with baubles and a star; greeting at the side or below. */
export function o3XmasTree(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  for (let i = 0; i < 14; i++) { const s = (2 + r() * 3.5) * u; c.path(r() * (W - s), r() * H, s, s, snowflake(s, s), withAlpha(pal.ink, 0.12), 'Snowflake'); }
  const sq = !isStory(c) && !isCard(c);
  const th = sq ? H * 0.72 : H * 0.42, tw = th * 0.72;
  const tx = sq ? M + 2 * u : (W - tw) / 2, ty = sq ? H - M - th : (isStory(c) ? H * 0.12 : M + 6 * u);
  c.path(tx, ty + th * 0.08, tw, th * 0.92, fir(tw, th * 0.92, 4), pal.accent, 'Tree');
  c.path(tx + tw / 2 - 5 * u, ty - 1 * u, 10 * u, 10 * u, K.starD(10 * u, 10 * u, 5, 0.45), pal.accent2, 'Star');
  const spots: [number, number][] = [[0.42, 0.3], [0.6, 0.42], [0.35, 0.55], [0.62, 0.66], [0.28, 0.78], [0.5, 0.8], [0.72, 0.84]];
  spots.forEach(([fx, fy], i) => { const s = 4.2 * u; c.path(tx + tw * fx - s / 2, ty + th * fy - s, s, s * 1.25, bauble(s, s * 1.25), i % 2 ? pal.accent2 : '#ffffff', 'Bauble'); });
  if (sq) block(c, k, { x: tx + tw + 6 * u, w: W - M - tx - tw - 6 * u, y0: M, y1: H - M, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u, sub: 3.2 * u, rows: 'row', headLines: 3, headRole: 'script', kicker: 'text' });
  else block(c, k, { x: M, w: W - 2 * M, y0: ty + th + 5 * u, y1: H - M - 4 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 10 * u * vf(c), sub: 3.4 * u * vf(c), rows: 'row', headLines: 2, headRole: 'script' });
}

/** Leaf wreath with a bow, greeting centred inside. */
export function o3XmasWreath(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, A.dotGrid(W, H, 18, Math.round(18 * H / W), 0.25 * u), withAlpha(pal.accent, 0.12), 'Dots');
  const D = Math.min(W - 2 * M, H * 0.7), cx = W / 2, cyy = isStory(c) ? H * 0.42 : H / 2 - 2 * u;
  c.path(cx - D / 2, cyy - D / 2, D, D, wreath(D, D, 34), '#1f6b46', 'Wreath');
  c.path(cx - D * 0.46, cyy - D * 0.46, D * 0.92, D * 0.92, wreath(D * 0.92, D * 0.92, 26), '#2f8f5b', 'Wreath inner');
  for (let i = 0; i < 9; i++) { const a = r() * Math.PI * 2, rr = D * 0.41; c.circle(cx + Math.cos(a) * rr, cyy + Math.sin(a) * rr, 1.2 * u, '#c62828', 'Berry'); }
  c.path(cx - 9 * u, cyy + D * 0.36, 18 * u, 13 * u, bow(18 * u, 13 * u), pal.accent, 'Bow');
  block(c, { ...k, cta: undefined }, { x: cx - D * 0.3, w: D * 0.6, y0: cyy - D * 0.27, y1: cyy + D * 0.27, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8.5 * u, sub: 2.9 * u, rows: 'none', headLines: 3, headRole: 'script' }, []);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 });
}

/* ---------------- birthday ---------------- */

/** Balloon cluster beside a round photo; name and wish below. */
export function o3Balloons(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.3, 1, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.6, A.confetti(W, H * 0.6, r, 40, 1.3 * u), withAlpha(pal.accent2, 0.8), 'Confetti');
  const R = (isStory(c) ? 26 : 21) * u, cx = W / 2, cyy = (isStory(c) ? H * 0.3 : H * 0.33);
  const cols = [pal.accent, pal.accent2, pal.deco, dk(pal.accent, 0.15), lt(pal.accent2, 0.2)];
  const bal: [number, number, number][] = [[-1.55, -0.55, 0.62], [-1.25, 0.1, 0.5], [1.5, -0.6, 0.6], [1.3, 0.05, 0.52], [1.7, 0.35, 0.42]];
  bal.forEach(([fx, fy, fs], i) => {
    const bw = R * fs, bh = bw * 1.4, bx = cx + fx * R - bw / 2, by = cyy + fy * R - bh / 2;
    c.path(bx + bw * 0.45, by + bh, bw * 0.3, R * 0.9, A.stringLine(bw * 0.3, R * 0.9), { t: 'none' }, 'Balloon string', { stroke: { c: withAlpha(pal.ink, 0.35), w: 0.25 * u } });
    c.path(bx, by, bw, bh, A.balloon(bw, bh), cols[i % cols.length]!, 'Balloon');
    c.ellipse(bx + bw * 0.22, by + bh * 0.14, bw * 0.16, bh * 0.12, withAlpha('#ffffff', 0.5), 'Balloon shine');
  });
  c.circle(cx, cyy, R + 1.8 * u, pal.accent, 'Photo ring');
  K.photo(c, ph(k, 1, 'none'), cx - R, cyy - R, 2 * R, 2 * R, 'circle');
  block(c, k, { x: M, w: W - 2 * M, y0: cyy + R + 6 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', head2: true, mark: pal.accent }, []);
}

/** Huge age numeral with confetti, gift box and wish. */
export function o3BdayAge(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, A.confetti(W, H, r, 60, 1.3 * u), withAlpha(pal.onAccent, 0.35), 'Confetti');
  const age = k.labels?.age ?? '5';
  const t = c.text(age, { x: M, y: 0, w: W - 2 * M, size: 48 * u * vf(c), role: 'num', name: 'Age', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.85 });
  K.centerY(t, H * (isStory(c) ? 0.32 : 0.33));
  const gs = 16 * u, gx = W / 2 + (t.w > 0 ? Math.min(W * 0.3, 18 * u) : 0), gy = t.y + t.h - gs * 0.8;
  const [box, rib] = gift(gs, gs);
  c.path(gx, gy, gs, gs, box, pal.accent2, 'Gift', { rot: 8, shadow: shadow(withAlpha('#000000', 0.25), 0, u, 3 * u) });
  c.path(gx, gy, gs, gs, rib, pal.surface, 'Gift ribbon', { rot: 8 });
  const ky = t.y + t.h + 4 * u;
  c.rect(M, ky, W - 2 * M, H - ky - M, pal.surface, 'Wish card', { radius: 3 * u });
  block(c, k, { x: M + 6 * u, w: W - 2 * M - 12 * u, y0: ky + 5 * u, y1: H - M - 5 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8.5 * u * vf(c), sub: 3.2 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', mark: pal.accent }, []);
}

/** Party invitation: bunting, title, details list, RSVP pill (5x7 card or story). */
export function o3PartyInvite(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, A.frameD(W - 6 * u, H - 6 * u, 0.3 * u), withAlpha(pal.accent, 0.6), 'Frame');
  const b = P2.bunting(W, H * 0.16, 12, 3);
  c.path(0, 0, W, H * 0.16, b.cord, pal.ink, 'Bunting cord', { opacity: 0.4 });
  b.flags.forEach((f, i) => c.path(0, 0, W, H * 0.16, f, [pal.accent, pal.accent2, pal.deco][i % 3]!, `Bunting ${i + 1}`));
  const rows = detailRows(k, 4);
  const top = H * 0.2;
  const res = block(c, { ...k, cta: undefined }, { x: M, w: W - 2 * M, y0: top, y1: H * 0.62, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 12 * u, sub: 3.6 * u, rows: 'none', headLines: 3, headRole: 'script', head2: true, kicker: 'text' }, []);
  const cy0 = Math.max(res.bottom + 6 * u, H * 0.6);
  const ch = H - M - 10 * u - cy0;
  card(c, M, cy0, W - 2 * M, ch, pal.surface, 'Details card', 2.5);
  c.fitStack(
    (s) => rows.map((rw) => {
      const ic = c.icon(rw.icon, M + 7 * u, 0, 4.4 * u * s, pal.accent, 'Icon');
      const t = c.text(rw.text, { x: M + 14 * u, y: 0, w: W - 2 * M - 20 * u, size: 3.4 * u * s, name: 'Detail', color: pal.ink, maxLines: 2 });
      ic.y = t.y + (t.h - ic.h) / 2;
      return [ic, t] as Obj[];
    }),
    { y0: cy0 + 4 * u, y1: cy0 + ch - 4 * u, gap: () => 2.4 * u, anchor: 'middle' },
  );
  if (k.cta) pill(c, k.cta, { x: W / 2, y: H - M - 6 * u, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'RSVP' });
}

/* ---------------- anniversary, parents' days ---------------- */

/** Interlocked rings with the number of years, couple names in script. */
export function o3Rings(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(rad(0.5, 0.35, 0.9, pal.bg2, pal.bg));
  c.path(0, 0, W, H * 0.6, A.sparkleField(W, H * 0.6, r, 10, 1 * u, 2.6 * u), withAlpha(pal.accent2, 0.7), 'Sparkles');
  const rw = W * 0.5, rh = rw * 0.6, rx = (W - rw) / 2, ry = isStory(c) ? H * 0.16 : isCard(c) ? H * 0.12 : M + 2 * u;
  c.path(rx + 0.8 * u, ry + 0.8 * u, rw, rh, rings(rw, rh, 2.2 * u), withAlpha('#000000', 0.15), 'Rings shadow');
  c.path(rx, ry, rw, rh, rings(rw, rh, 2.2 * u), lin(135, '#f5d27a', '#b88a2c'), 'Rings');
  c.path(rx + rw * 0.5 + rw * 0.19 - 2 * u, ry - 2.5 * u, 4 * u, 4 * u, P2.star8(4 * u, 4 * u, 0.5), '#ffffff', 'Diamond');
  const yrs = k.labels?.years;
  const yt = yrs ? c.text(yrs, { x: M, y: ry + rh + 4 * u, w: W - 2 * M, size: 16 * u * vf(c), role: 'num', name: 'Years', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.95 }) : null;
  block(c, k, { x: M, w: W - 2 * M, y0: (yt ? yt.y + yt.h : ry + rh) + 3 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'row', headLines: 2, headRole: 'script', head2: true }, undefined);
}

/** Heart-shaped photo, offset heart outline, names / wish below. */
export function o3HeartFrame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  const hw = W * (isStory(c) ? 0.72 : 0.5), hh = hw * 0.92, hx = (W - hw) / 2, hy = isStory(c) ? H * 0.12 : M;
  c.path(hx + 3 * u, hy + 2 * u, hw, hh, heartD(hw, hh), pal.accent, 'Heart back');
  K.photo(c, ph(k, 1, 'flowers'), hx, hy, hw, hh, HEART_MASK);
  c.path(hx - 2.5 * u, hy - 2 * u, hw + 5 * u, hh + 5 * u, heartD(hw + 5 * u, hh + 5 * u), { t: 'none' }, 'Heart outline', { stroke: { c: pal.accent2, w: 0.4 * u } });
  block(c, k, { x: M, w: W - 2 * M, y0: hy + hh + 6 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', head2: true, mark: pal.accent }, []);
}

/** Arch photo on one side, script greeting on the other (square), stacked in tall formats. */
export function o3PhotoArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, pal.bg2, 'Panel', { opacity: 0.6 });
  const tallF = ratio(c) > 1.2;
  const pw = tallF ? W - 2 * M - 10 * u : W * 0.44, pH = tallF ? pw * 1.05 : H - 2 * M;
  const px = tallF ? (W - pw) / 2 : W - M - pw, py = tallF ? (isStory(c) ? H * 0.1 : M) : M;
  c.path(px - 2 * u, py - 2 * u, pw + 4 * u, pH + 4 * u, `M0 ${pH + 4 * u}V${(pw + 4 * u) / 2}A${(pw + 4 * u) / 2} ${(pw + 4 * u) / 2} 0 0 1 ${pw + 4 * u} ${(pw + 4 * u) / 2}V${pH + 4 * u}Z`, { t: 'none' }, 'Arch outline', { stroke: { c: pal.accent, w: 0.4 * u } });
  K.photo(c, ph(k, 1, 'flowers'), px, py, pw, pH, ARCH_MASK);
  const sp = 10 * u;
  c.path(tallF ? M : M, tallF ? py + pH - sp : H - M - sp * 2, sp, sp * 2, A.sprig(sp, sp * 2), pal.accent2, 'Sprig');
  if (tallF) block(c, k, { x: M, w: W - 2 * M, y0: py + pH + 5 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9.5 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', head2: true }, []);
  else block(c, k, { x: M, w: px - 2 * M, y0: M, y1: H - M - 2 * sp, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8.5 * u, sub: 3.2 * u, rows: 'none', headLines: 4, headRole: 'script', head2: true, kicker: 'text' }, []);
}

/** Flower bouquet drawing with a message. */
export function o3Bouquet(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  const bw = W * (isStory(c) ? 0.6 : 0.42), bh = bw * 1.1, bx = (W - bw) / 2, by = isStory(c) ? H * 0.1 : M;
  for (let i = 0; i < 5; i++) {
    const sx = bx + bw * (0.18 + i * 0.16), sh = bh * (0.55 + r() * 0.2);
    c.path(sx - bw * 0.06, by + bh - sh, bw * 0.12, sh, stem(bw * 0.12, sh, 3), '#3f7d4e', 'Stem', { rot: (i - 2) * 7 });
  }
  const cols = [pal.accent, pal.accent2, lt(pal.accent, 0.3), pal.accent, pal.accent2];
  for (let i = 0; i < 5; i++) {
    const s = bw * (0.3 + r() * 0.08), fx = bx + bw * (0.05 + i * 0.17) + (i % 2) * bw * 0.02, fy = by + (i % 2 ? bh * 0.12 : 0) + r() * bh * 0.05;
    const [p, ctr] = flower(s, s, i % 2 ? 6 : 5);
    c.path(fx, fy, s, s, p, cols[i]!, 'Flower', { rot: r() * 40 });
    c.path(fx, fy, s, s, ctr, '#f6d77a', 'Flower centre');
  }
  c.path(bx + bw * 0.28, by + bh * 0.72, bw * 0.44, bh * 0.3, `M0 0H${bw * 0.44}L${bw * 0.3} ${bh * 0.3}H${bw * 0.14}Z`, pal.surface, 'Wrap', { stroke: { c: withAlpha(pal.ink, 0.15), w: 0.2 * u } });
  c.path(bx + bw * 0.38, by + bh * 0.76, bw * 0.24, bh * 0.14, bow(bw * 0.24, bh * 0.14), pal.accent, 'Bow');
  block(c, k, { x: M, w: W - 2 * M, y0: by + bh + 5 * u, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 9.5 * u * vf(c), sub: 3.3 * u * vf(c), rows: 'none', headLines: 2, headRole: 'script', mark: pal.accent }, []);
}

/** Letter on lined paper: "Dear ..." salutation, message, signature, pinned with tape. */
export function o3Letter(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, A.sparkleField(W, H, r, 12, 1.4 * u, 3 * u), withAlpha(pal.onAccent, 0.25), 'Sparkles');
  const pw = W - 2 * M - 4 * u, phh = H * (isStory(c) ? 0.7 : 0.8), px = (W - pw) / 2, py = (H - phh) / 2 + 2 * u;
  c.rect(px + 1.5 * u, py + 1.5 * u, pw, phh, dk(pal.accent, 0.25), 'Paper shadow', { rot: 2 });
  c.rect(px, py, pw, phh, '#fffdf6', 'Paper', { rot: -1.2 });
  for (let y = py + 16 * u; y < py + phh - 6 * u; y += 6 * u) c.line(px + 6 * u, y, pw - 12 * u, '#c9d7ef', 0.1 * u, 'Paper line');
  c.path(W / 2 - 9 * u, py - 3 * u, 18 * u, 6 * u, K.tapeD(18 * u, 6 * u), withAlpha(pal.accent2, 0.85), 'Tape', { rot: -3 });
  const ink = '#2b2b3a';
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 6 * u * s * vf(c), role: 'script', name: 'Salutation', color: pal.accent === '#ffffff' ? ink : dk(pal.accent, 0.1), maxLines: 1 }),
      c.text(k.quote ?? k.sub ?? '', { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 4 * u * s * vf(c), name: 'Message', color: ink, maxLines: 9 }),
      c.text(k.head ?? '', { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 7.5 * u * s * vf(c), role: 'script', name: 'Headline', color: ink, align: 'center', maxLines: 2 }),
      c.text(k.author ? `— ${k.author}` : '', { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 3.4 * u * s, role: 'label', name: 'Signature', color: ink, align: 'right', maxLines: 1 }),
    ],
    { y0: py + 8 * u, y1: py + phh - 7 * u, gap: (s) => [3 * u * s, 4 * u * s, 3 * u * s], anchor: 'middle' },
  );
  c.path(px + pw - 14 * u, py + phh - 13 * u, 9 * u, 8 * u, heartD(9 * u, 8 * u), pal.accent, 'Heart', { opacity: 0.85 });
}

/* ---------------- condolence ---------------- */

/** Dark, quiet: a single candle with glow, name and prayer. */
export function o3Candle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, '#14161c', '#262a33'));
  const cw = 12 * u, chh = 34 * u, cx = W / 2, top = H * 0.1;
  c.circle(cx, top + chh * 0.12, 18 * u, rad(0.5, 0.5, 0.5, withAlpha('#ffd27a', 0.45), withAlpha('#ffd27a', 0)), 'Glow');
  const [fl, body] = candle(cw, chh);
  c.path(cx - cw / 2, top, cw, chh, fl, '#ffcf6b', 'Flame');
  c.path(cx - cw / 2, top, cw, chh, body, '#efe9dc', 'Candle');
  c.rect(cx - 16 * u, top + chh, 32 * u, 1.2 * u, withAlpha('#ffffff', 0.25), 'Candle base', { radius: 0.6 * u });
  block(c, k, { x: M, w: W - 2 * M, y0: top + chh + 6 * u, y1: H - M - (k.brand ? 5 * u : 0), align: 'center', ink: '#f3f4f6', muted: '#c9ccd3', accent: '#c9ccd3', kickerFg: '#c9ccd3', head: 7.5 * u, sub: 3.2 * u, rows: 'row', rowsColor: '#e5e7eb', headLines: 3, head2: true }, undefined);
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: '#c9ccd3', align: 'center', maxLines: 1 });
}

