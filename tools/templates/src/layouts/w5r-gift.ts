/**
 * W5-R gift cards (postcard 6x4 in) and gift tags (2x3.5 in). Seven compositions: plastic-card mock-up pair, open
 * isometric gift box, terrazzo badge, card in an envelope sleeve, scalloped botanical tag, photo-window tag, big-word tag.
 * Static print designs.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, col, G, hface, mix, alpha, on, pp, hole, rrect, disc, ellPts, lab, photoIn, frame, fin, sparkles, chipD, waves3, giftIso, terrazzo, memphis,
  scallopRect, sprig, vc, dashH, bowD, isDark, contrast, starPts,
} from './w5r-kit.ts';

const lines2 = (c: Ctx, x: number, y: number, w: number, size: number, ink: string, rule: string, words: [string, string] = ['To', 'From'], gap = 2.6) => {
  let yy = y;
  for (const wd of words) {
    const t = T(c, wd, x, yy, w * 0.3, size, ink, { name: `${wd} label`, role: 'label', lines: 1 });
    c.hug(t);
    c.rect(t.x + t.w + 1.2 * c.u, yy + t.h * 0.82, w - t.w - 1.2 * c.u, Math.max(1.5, 0.22 * c.u), rule, `${wd} line`);
    yy += t.h + gap * c.u;
  }
  return yy;
};

/* 1 */
/** Plastic gift-card mock-up: a tilted back card + front card with chip, contactless waves, value; copy on the right. */
export function r5GcCredit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] });
  c.path(0, 0, W, H, memphis(W, H, c.r, 18, 3 * u), alpha(pal.accent2, 0.35), 'Confetti shapes');
  const cw = W * 0.46, ch = cw / 1.586, cx = W * 0.08, cy = (H - ch) / 2 + 3 * u;
  const back = mix(pal.accent2, pal.ink, 0.15);
  c.rect(cx + cw * 0.02, cy - ch * 0.2, cw, ch, back, 'Back card', { radius: 3 * u, rot: -9, shadow: { c: alpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  const face = { t: 'linear' as const, angle: 125, stops: [{ o: 0, c: mix(pal.accent, '#ffffff', 0.08) }, { o: 1, c: mix(pal.accent, '#000000', 0.22) }] };
  c.rect(cx, cy, cw, ch, face, 'Front card', { radius: 3 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1.4 * u, blur: 3.6 * u } });
  const ink = pal.onAccent;
  c.path(cx, cy, cw, ch, pp([[cw * 0.55, 0], [cw - 3 * u, 0], [cw, 3 * u], [cw, ch * 0.5], [cw * 0.3, ch], [cw * 0.08, ch]].map(([x, y]) => [x, y] as [number, number])), alpha('#ffffff', 0.07), 'Card sheen');
  const [plate, lns] = chipD(cw * 0.13, cw * 0.1);
  c.path(cx + cw * 0.08, cy + ch * 0.38, cw * 0.13, cw * 0.1, plate, '#e6c675', 'Chip');
  c.path(cx + cw * 0.08, cy + ch * 0.38, cw * 0.13, cw * 0.1, lns, '#b8913f', 'Chip lines');
  c.path(cx + cw * 0.25, cy + ch * 0.385, cw * 0.08, cw * 0.08, waves3(cw * 0.08, 0.35 * u), alpha(ink, 0.8), 'Contactless');
  T(c, k.brand, cx + cw * 0.08, cy + ch * 0.1, cw * 0.6, 3.2 * u, ink, { name: 'Card brand', role: 'label', lines: 1 });
  const v = T(c, k.price, cx + cw * 0.4, 0, cw * 0.54, 10 * u, ink, { name: 'Card value', face: G.black(), align: 'right', lines: 1 });
  v.y = cy + ch - v.h - ch * 0.1;
  T(c, lab(k, 'cardword', 'Gift card'), cx + cw * 0.08, cy + ch * 0.78, cw * 0.4, 2.8 * u, ink, { name: 'Card label', role: 'label', lines: 1 });
  const tx = W * 0.62, tw = W - tx - 6 * u;
  c.rect(tx - 3 * u, 6 * u, tw + 6 * u, H - 12 * u, alpha(pal.bg, 0.92), 'Copy panel', { radius: 2 * u });
  col(c, tx, tw, 7 * u, H - 7 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.1 * u, color: pal.muted, name: 'Details', lines: 3, gap: 1.4 },
    { s: k.web, size: 2.8 * u, color: pal.ink, role: 'label', name: 'Website', lines: 1, gap: 2.4 },
  ], { anchor: 'middle' });
  fin(c, k, 6000);
}

/* 2 */
/** Open isometric gift box with the lid floating above and sparkles; script greeting, value and To/From lines. */
export function r5GcBox(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, H * 0.78, W * 0.48, H * 0.22, pal.bg2, 'Floor');
  const bw = W * 0.3, bh = bw * 1.1, bx = W * 0.09, by = H * 0.78 - bh * 0.95;
  const [l, r, lid, rib] = giftIso(bw, bh);
  c.ellipse(bx + bw * 0.05, H * 0.78 - bh * 0.06, bw * 0.9, bh * 0.1, alpha('#000000', 0.12), 'Box shadow');
  c.path(bx, by, bw, bh, l, mix(pal.accent, '#000000', 0.18), 'Box left');
  c.path(bx, by, bw, bh, r, pal.accent, 'Box right');
  c.path(bx, by, bw, bh, rib, pal.accent2, 'Box ribbon');
  c.path(bx - bw * 0.06, by - bh * 0.36, bw, bh, lid, mix(pal.accent, '#ffffff', 0.2), 'Lid', { rot: -10 });
  const [loops, knot] = bowD(bw * 0.42, bw * 0.3);
  c.path(bx + bw * 0.23, by - bh * 0.13, bw * 0.42, bw * 0.3, loops, pal.accent2, 'Bow', { rot: -10 });
  c.path(bx + bw * 0.23, by - bh * 0.13, bw * 0.42, bw * 0.3, knot, mix(pal.accent2, '#000000', 0.2), 'Bow knot', { rot: -8 });
  c.path(bx - bw * 0.1, by - bh * 0.5, bw * 1.2, bh * 0.5, sparkles(bw * 1.2, bh * 0.5, c.r, 9, 1.4 * u, 3.6 * u), pal.accent2, 'Sparkles');
  const tx = W * 0.52, tw = W - tx - 7 * u;
  const res = col(c, tx, tw, 7 * u, H * 0.66, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1, ls: 0.2 },
    { s: k.head, size: 10 * u, color: pal.ink, face: hface(c, k, G.script()), name: 'Headline', lines: 2, gap: 0.6 },
    { s: k.price, size: 12 * u, color: on(pal.accent, pal.bg, 3.2), face: G.black(), name: 'Value', lines: 1, gap: 0.6 },
    { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 2.8 * u, color: pal.muted, role: 'label', name: 'Brand', lines: 2, gap: 1.6 },
  ], { anchor: 'middle' });
  lines2(c, tx, Math.max(res.bottom + 4 * u, H * 0.7), tw, 2.8 * u, pal.ink, alpha(pal.ink, 0.4));
  fin(c, k, 6000);
}

/* 3 */
/** Terrazzo field with a centred badge (disc on postcards, rounded panel on tags): "gift card", value, brand. */
export function r5GcTerrazzo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const tag = H > W;
  const base = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.2);
  c.bg(base);
  const chips = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.4), pal.deco];
  chips.forEach((cc, i) => c.path(0, 0, W, H, terrazzo(W, H, c.r, tag ? 16 : 40, (tag ? 3 : 1.2) * u, (tag ? 7 : 3) * u), cc, `Terrazzo ${i + 1}`));
  if (tag) {
    const hr = 4.4 * u;
    c.circle(W / 2, 10 * u, hr + 1.6 * u, pal.surface, 'Eyelet ring', { stroke: { c: alpha(pal.ink, 0.25), w: 0.6 * u } });
    c.circle(W / 2, 10 * u, hr, mix(base, '#000000', 0.08), 'Eyelet');
    const px = 7 * u, py = H * 0.22, pw = W - 14 * u, ph = H * 0.64;
    c.rect(px, py, pw, ph, pal.surface, 'Panel', { radius: 6 * u });
    col(c, px + 5 * u, pw - 10 * u, py + 6 * u, py + ph - 6 * u, [
      { s: k.kicker, size: 5.4 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 2, align: 'center' },
      { s: k.head, size: 13 * u, color: on(pal.ink, pal.surface), face: hface(c, k, G.script()), name: 'Headline', lines: 3, gap: 1.6, align: 'center' },
      { s: k.brand, size: 5.4 * u, color: on(pal.muted, pal.surface), role: 'label', name: 'Brand', lines: 2, gap: 3, align: 'center' },
    ], { anchor: 'middle', align: 'center' });
  } else {
    const D = H * 0.74, cx = W / 2, cy = H / 2;
    c.circle(cx, cy, D / 2 + 1.6 * u, alpha(pal.surface, 0.7), 'Badge halo');
    c.circle(cx, cy, D / 2, pal.surface, 'Badge');
    c.circle(cx, cy, D / 2 - 2.4 * u, { t: 'none' }, 'Badge rule', { stroke: { c: alpha(pal.ink, 0.25), w: 0.25 * u } });
    col(c, cx - D * 0.36, D * 0.72, cy - D * 0.38, cy + D * 0.38, [
      { s: k.kicker ?? 'Gift card', size: 3 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.24 },
      { s: k.price, size: 16 * u, color: on(pal.ink, pal.surface), face: hface(c, k, G.serif()), name: 'Value', lines: 1, gap: 0.6, align: 'center' },
      { s: k.head, size: 4 * u, color: on(pal.ink, pal.surface), face: G.playI(), name: 'Headline', lines: 2, gap: 0.6, align: 'center' },
      { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 2.7 * u, color: on(pal.muted, pal.surface), role: 'label', name: 'Brand', lines: 2, gap: 1.6, align: 'center' },
    ], { anchor: 'middle', align: 'center' });
  }
  fin(c, k, 6000);
}

/* 4 */
/** Card in an envelope sleeve: a card rises out of a pocket; greeting copy on the left. */
export function r5GcSleeve(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ex = W * 0.52, ew = W * 0.42, eh = H * 0.46, ey = H - eh - 7 * u;
  const cw = ew * 0.84, chh = H * 0.5, cx = ex + (ew - cw) / 2, cy = ey - chh * 0.62;
  const env = mix(pal.accent, '#000000', 0.12);
  c.rect(ex, ey, ew, eh, env, 'Envelope back', { radius: 1.2 * u });
  c.rect(cx, cy, cw, chh, pal.surface, 'Card', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  c.rect(cx + 2 * u, cy + 2 * u, cw - 4 * u, chh - 4 * u, { t: 'none' }, 'Card rule', { radius: 1 * u, stroke: { c: alpha(pal.accent, 0.6), w: 0.25 * u } });
  const ci = on(pal.ink, pal.surface);
  const cl = T(c, lab(k, 'cardword', 'Gift card'), cx, cy + 4.4 * u, cw, 2.8 * u, on(pal.accent, pal.surface, 4.6), { name: 'Card label', role: 'label', align: 'center', lines: 1, ls: 0.24 });
  const cv = T(c, k.price, cx, cl.y + cl.h + 0.6 * u, cw, 11 * u, ci, { name: 'Card value', face: hface(c, k, G.serif()), align: 'center', lines: 1 });
  void cv;
  // pocket front (V cut) over the card
  const pocket = pp([[0, eh * 0.3], [ew * 0.5, eh * 0.52], [ew, eh * 0.3], [ew, eh], [0, eh]]);
  c.path(ex, ey, ew, eh, pocket, pal.accent, 'Envelope pocket');
  c.path(ex, ey, ew, eh, pp([[0, eh * 0.3], [ew * 0.5, eh * 0.52], [ew * 0.5, eh * 0.55], [0, eh * 0.33]]), alpha('#000000', 0.08), 'Pocket fold');
  const pt = T(c, k.brand, ex + 4 * u, ey + eh * 0.66, ew - 8 * u, 3 * u, pal.onAccent, { name: 'Brand', role: 'label', align: 'center', lines: 1 });
  void pt;
  col(c, 7 * u, W * 0.4, 7 * u, H - 7 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1, ls: 0.2 },
    { s: k.head, size: 9 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.1 * u, color: pal.muted, name: 'Details', lines: 3, gap: 1.4 },
    (kk: number) => { const y = lines2(c, 7 * u, 0, W * 0.36, 2.8 * u * kk, pal.ink, alpha(pal.ink, 0.4)); void y; return c.objs.slice(-4); },
  ], { anchor: 'middle', gap: 2 });
  fin(c, k, 6000);
}

/** Tag body: eyelet + twine. Returns the eyelet centre y. */
function eyelet(c: Ctx, base: string, y = 9) {
  const { W, u, pal } = c;
  const cy = y * u;
  c.path(W / 2 - 0.5 * u, 0, 1 * u, cy, pp([[0, 0], [1 * u, 0], [1 * u, cy], [0, cy]]), mix('#b08a5a', pal.ink, 0.1), 'Twine');
  c.circle(W / 2, cy, 5.6 * u, mix(base, '#ffffff', 0.5), 'Eyelet ring', { stroke: { c: alpha(pal.ink, 0.3), w: 0.6 * u } });
  c.circle(W / 2, cy, 3.6 * u, mix(base, '#000000', 0.25), 'Eyelet hole');
  return cy;
}

/* 5 */
/** Scalloped botanical tag: scallop border, leafy sprig, script greeting, To/From lines. */
export function r5TagScallop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const inset = 4 * u;
  c.path(inset, inset + 6 * u, W - 2 * inset, H - 2 * inset - 6 * u, scallopRect(W - 2 * inset, H - 2 * inset - 6 * u, 4 * u), pal.surface, 'Scallop panel');
  eyelet(c, pal.surface, 13);
  const sw = W * 0.34;
  c.path(W / 2 - sw - 2 * u, H * 0.25, sw, sw * 1.5, sprig(sw, sw * 1.5, 6), pal.accent2, 'Sprig left', { rot: -28 });
  c.path(W / 2 + 2 * u, H * 0.25, sw, sw * 1.5, sprig(sw, sw * 1.5, 6), mix(pal.accent2, pal.accent, 0.4), 'Sprig right', { rot: 28 });
  const ink = on(pal.ink, pal.surface);
  col(c, 10 * u, W - 20 * u, H * 0.5, H * 0.74, [
    { s: k.head, size: 16 * u, color: ink, face: hface(c, k, G.script()), name: 'Headline', lines: 2, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  lines2(c, 12 * u, H * 0.77, W - 24 * u, 5.4 * u, on(pal.muted, pal.surface), alpha(pal.ink, 0.35), ['To', 'From'], 2);
  fin(c, k, 6000);
}

/* 6 */
/** Photo-window tag: round photo frame near the top, big word below, brand at the foot. */
export function r5TagWindow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, H * 0.58, W, H * 0.42, pal.bg2, 'Lower band');
  eyelet(c, pal.bg, 9);
  const D = W * 0.66;
  c.circle(W / 2, H * 0.36, D / 2 + 2 * u, pal.accent, 'Window ring');
  frame(c, W / 2 - D / 2, H * 0.36 - D / 2, D, D, 'circle', lab(k, 'photo') || undefined, { name: 'Photo frame' });
  const res = col(c, 8 * u, W - 16 * u, H * 0.36 + D / 2 + 5 * u, H - 8 * u, [
    { s: k.head, size: 13 * u, color: on(pal.ink, pal.bg2), face: hface(c, k, G.serif()), name: 'Headline', lines: 2, align: 'center' },
    { s: k.brand, size: 5.4 * u, color: on(pal.muted, pal.bg2), role: 'label', name: 'Brand', lines: 2, gap: 2, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  void res;
  fin(c, k, 6000);
}

/* 7 */
/** Big-word tag: colour block, giant stacked word, tiny star row, To line at the foot. */
export function r5TagType(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.accent;
  c.bg(bg);
  const ink = pal.onAccent;
  c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, { t: 'none' }, 'Border', { radius: 4 * u, stroke: { c: alpha(ink, 0.6), w: 0.6 * u } });
  eyelet(c, bg, 14);
  const word = (k.head ?? 'Joy').toUpperCase();
  const lines = word.split(' ');
  col(c, 9 * u, W - 18 * u, H * 0.24, H * 0.76, [
    ...lines.map((wd, i) => ({ s: wd, size: 60 * u, color: i % 2 ? on(pal.accent2, bg, 3.2) : ink, face: hface(c, k, G.anton()), name: `Word ${i + 1}`, lines: 1, align: 'center' as const, gap: 0.4 })),
    { s: k.sub, size: 5.4 * u, color: ink, role: 'label', name: 'Details', lines: 2, gap: 2, align: 'center' },
  ], { anchor: 'middle', align: 'center' });
  c.path(W / 2 - 14 * u, H * 0.79, 28 * u, 5 * u, [0, 1, 2].map((i) => pp(starPts(i * 11.5 * u + 2.5 * u, 2.5 * u, 2.5 * u))).join(''), ink, 'Stars');
  lines2(c, 12 * u, H * 0.85, W - 24 * u, 5.4 * u, ink, alpha(ink, 0.6), ['To', 'To'].slice(0, 1) as unknown as [string, string]);
  fin(c, k, 6000);
}

void hole; void dashH; void rrect; void disc; void photoIn; void vc; void isDark; void contrast;
