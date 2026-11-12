/**
 * W4-D seasonal layouts: Valentine's Day, Christmas / winter holidays, Halloween, Thanksgiving, New Year.
 * Original illustrations only (no characters, no Santa): hearts, roses, ornaments, villages, pumpkins, bats, leaves, clocks.
 * Every layout adapts to square posts, stories and 5×7 cards.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { crescent } from '../art.ts';
import * as S from './social3kit.ts';
import * as D from './w4d-kit.ts';

const { pp, disc, rectP, withAlpha, mix } = D;
type Box = { x: number; y: number; w: number; h: number };

/** Art box + text box for an aspect: tall/card -> art on top; square -> art on one side (or top when artTop). */
function split(c: Ctx, frac: number, o: { side?: 'left' | 'right'; artBottom?: boolean } = {}): { art: Box; txt: Box } {
  const F = D.fm(c), { W, H, u } = c, M = 7 * u;
  if (F.sq && o.side) {
    const aw = W * frac;
    return o.side === 'left'
      ? { art: { x: 0, y: 0, w: aw, h: H }, txt: { x: aw + 2 * u, y: M, w: W - aw - 2 * u - M, h: H - 2 * M } }
      : { art: { x: W - aw, y: 0, w: aw, h: H }, txt: { x: M, y: M, w: W - aw - 2 * u - M, h: H - 2 * M } };
  }
  const ah = H * frac * (F.tall ? 0.9 : 1);
  return o.artBottom
    ? { art: { x: 0, y: H - ah, w: W, h: ah }, txt: { x: M, y: M, w: W - 2 * M, h: H - ah - M - 2 * u } }
    : { art: { x: 0, y: 0, w: W, h: ah }, txt: { x: M, y: ah + 2 * u, w: W - 2 * M, h: H - ah - M - 2 * u } };
}
/** Text block in a box with palette colours. */
function tb(c: Ctx, k: Copy, b: Box, o: Partial<D.IB> = {}) {
  const F = D.fm(c), u = c.u, big = F.sq ? 1 : F.tall ? 1.45 : 1.3, bs = F.sq ? 1 : F.tall ? 1.3 : 1.25;
  return D.invBlock(c, k, { x: b.x, w: b.w, y0: b.y, y1: b.y + b.h, ink: c.pal.ink, muted: c.pal.muted, accent: c.pal.accent, joinDetails: true, ...o, head: (o.head ?? 8.5 * u) * big, sub: (o.sub ?? 3 * u) * bs, detail: (o.detail ?? 2.6 * u) * bs });
}

/* ======================= VALENTINE ======================= */

/* V1. Heart grid: tiled hearts, a centred card and one big heart badge on the card edge. */
export function d4HeartGrid(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = 10 * u, s = 4.4 * u;
  let d = '';
  let row = 0;
  for (let y = g / 2; y < H + g; y += g * 0.86, row++) for (let x = (row % 2 ? g : g / 2); x < W + g; x += g) d += pp(D.heartPts(x, y, s, s * 0.92, (row % 3 - 1) * 0.15));
  c.path(0, 0, W, H, d, withAlpha(pal.accent, 0.16), 'Heart pattern');
  const cw = W - 2 * (F.sq ? 12 : 9) * u, ch = H * (F.sq ? 0.6 : F.tall ? 0.52 : 0.62), cx0 = (W - cw) / 2, cy0 = (H - ch) / 2 + 4 * u;
  c.rect(cx0, cy0, cw, ch, pal.surface, 'Card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.14), x: 0, y: u, blur: 4 * u } });
  const hs = 14 * u;
  c.path(W / 2 - hs / 2, cy0 - hs * 0.55, hs, hs * 0.92, D.heart(hs, hs * 0.92), pal.accent, 'Heart badge');
  tb(c, k, { x: cx0 + 6 * u, y: cy0 + hs * 0.5, w: cw - 12 * u, h: ch - hs * 0.5 - 5 * u }, { script: !!k.labels?.script, bgs: [pal.surface] });
}

/* V2. Love note: lined notepaper with tape and a doodled heart, handwritten text. author = sign-off. */
export function d4LoveNote(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg2);
  c.path(0, 0, W, H, D.heartsField(W, H, c.r, 22, 2.4 * u, 4.6 * u), withAlpha(pal.accent, 0.22), 'Hearts');
  const pw = W - 2 * (F.sq ? 14 : 10) * u, ph = H * (F.sq ? 0.72 : F.tall ? 0.6 : 0.7), px = (W - pw) / 2, py = (H - ph) / 2;
  c.rect(px + 2 * u, py + 1 * u, pw, ph, withAlpha(pal.ink, 0.08), 'Paper behind', { rot: 3 });
  c.rect(px, py, pw, ph, '#fffdf8', 'Notepaper', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2.5 * u } });
  const lg = 5.2 * u;
  let rules = '';
  for (let y = py + 12 * u; y < py + ph - 3 * u; y += lg) rules += pp(rectP(px, y, pw, 0.14 * u));
  c.path(0, 0, W, H, rules, '#c9d8ee', 'Ruled lines');
  c.rect(px + 9 * u, py, 0.25 * u, ph, '#f0a6a6', 'Margin line');
  c.rect(W / 2 - 9 * u, py - 2.4 * u, 18 * u, 5 * u, withAlpha(pal.accent2, 0.75), 'Tape', { rot: -4 });
  const hs = 9 * u;
  c.path(px + pw - hs - 4 * u, py + ph - hs - 4 * u, hs, hs, D.heartRing(hs, hs, 0.8 * u), pal.accent, 'Doodle heart', { rot: 10 });
  const hand = k.labels?.sf ? D.scriptFace(c, k) : D.faceOf('caveat', 700);
  const ink = '#26303f';
  D.stack(c, px + 12 * u, pw - 18 * u, py + 6 * u, py + ph - 6 * u, [
    { s: k.kicker, size: 3 * u, face: hand, color: D.read(pal.accent, '#fffdf8'), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 11 : 13) * u, face: hand, color: ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: (F.sq ? 4.4 : 5) * u, face: D.faceOf('caveat', 400), color: ink, lines: 6, name: 'Note' },
    { s: k.author, size: (F.sq ? 4.6 : 5.2) * u, face: hand, color: D.read(pal.accent, '#fffdf8'), lines: 1, name: 'Sign-off', gap: 2.6 },
  ], { align: 'left', anchor: 'middle' });
}

/* V3. Heart balloons: heart-shaped balloons rising with curly strings, text in the open space. */
export function d4HeartBalloons(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const L = split(c, F.sq ? 0.46 : 0.46, { side: 'right' });
  const a = L.art, s = Math.min(a.w, a.h) * 0.36;
  const spots: [number, number, number, string][] = [[0.5, 0.32, 1, pal.accent], [0.24, 0.46, 0.72, pal.accent2], [0.74, 0.5, 0.62, D.lt(pal.accent, 0.3)], [0.36, 0.16, 0.5, D.dk(pal.accent, 0.15)]];
  const knot = { x: a.x + a.w * 0.5, y: a.y + a.h * (F.sq ? 0.96 : 0.98) };
  for (const [fx, fy, k0, col] of spots) {
    const hs = s * k0, x = a.x + a.w * fx, y = a.y + a.h * fy;
    const str = D.thick(D.qpts([x, y + hs * 0.45], [knot.x, knot.y], [(x + knot.x) / 2 + (fx - 0.5) * a.w * 0.2, (y + knot.y) / 2]), 0.25 * u, false);
    c.path(0, 0, W, H, str, withAlpha(pal.ink, 0.35), 'Balloon string');
    c.path(x - hs / 2, y - hs * 0.46, hs, hs * 0.92, D.heart(hs, hs * 0.92), col, 'Heart balloon');
    c.path(x - hs * 0.3, y - hs * 0.3, hs * 0.16, hs * 0.26, pp(D.ellPts(hs * 0.08, hs * 0.13, hs * 0.06, hs * 0.12, 0.5, 14)), withAlpha('#ffffff', 0.55), 'Shine');
  }
  c.path(knot.x - 1.2 * u, knot.y - 1.2 * u, 2.4 * u, 2.4 * u, D.bloom(1.2 * u, 1.2 * u, 1.2 * u, 5)[0], pal.accent, 'Bow');
  tb(c, k, F.sq ? L.txt : { x: L.txt.x, y: L.txt.y + 2 * u, w: L.txt.w, h: L.txt.h }, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}

/* V4. Love coupon: a coupon with notches, dashed cut line and scissors on a heart-print background. */
export function d4LoveCoupon(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, D.heartsField(W, H, c.r, 34, 2.6 * u, 5 * u), withAlpha(pal.onAccent, 0.16), 'Hearts');
  const cw = W - 2 * 8 * u, ch = F.sq ? H * 0.56 : H * 0.5, cx0 = 8 * u, cy0 = (H - ch) / 2;
  c.rect(cx0, cy0, cw, ch, pal.surface, 'Coupon', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: u, blur: 3 * u } });
  for (const y of [cy0 + ch * 0.5]) { c.circle(cx0, y, 3.4 * u, pal.accent, 'Notch'); c.circle(cx0 + cw, y, 3.4 * u, pal.accent, 'Notch'); }
  c.rect(cx0 + 3 * u, cy0 + 3 * u, cw - 6 * u, ch - 6 * u, { t: 'none' }, 'Dashed border', { stroke: { c: withAlpha(pal.accent, 0.7), w: 0.3 * u, dash: [1.4 * u, 1 * u] } });
  c.icon('lucide:scissors', cx0 + 5 * u, cy0 + 0.6 * u, 4.4 * u, pal.accent, 'Scissors');
  const no = k.labels?.no ?? 'No. 01';
  c.text(no, { x: cx0 + cw - 26 * u, y: cy0 + 5 * u, w: 20 * u, size: 2.4 * u, role: 'label', name: 'Coupon number', color: D.read(pal.accent, pal.surface), align: 'right', maxLines: 1 });
  tb(c, k, { x: cx0 + 9 * u, y: cy0 + 8 * u, w: cw - 18 * u, h: ch - 14 * u }, { script: !!k.labels?.script, bgs: [pal.surface], head: 8 * u });
  if (k.note) c.text(k.note, { x: 8 * u, y: cy0 + ch + 4 * u, w: W - 16 * u, size: 2.8 * u * (F.sq ? 1 : 1.2), name: 'Fine print', color: pal.onAccent, align: 'center', maxLines: 2 });
}

/* V5. Long-stem rose: a single rose illustration beside (square) or above (tall) elegant text. */
export function d4RoseStem(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const L = split(c, F.sq ? 0.42 : 0.44, { side: 'left' });
  const a = L.art;
  const head: D.Pt = F.sq ? [a.x + a.w * 0.58, a.y + a.h * 0.26] : [a.x + a.w * 0.6, a.y + a.h * 0.36];
  const base: D.Pt = F.sq ? [a.x + a.w * 0.36, a.y + a.h * 0.98] : [a.x + a.w * 0.2, a.y + a.h * 1.02];
  const g = D.greens(pal.dark);
  const stem = D.thick(D.qpts(head, base, [(head[0] + base[0]) / 2 + a.w * 0.12, (head[1] + base[1]) / 2]), 0.9 * u, false);
  c.path(0, 0, W, H, stem, g.stem, 'Stem');
  const mid = D.qpts(head, base, [(head[0] + base[0]) / 2 + a.w * 0.12, (head[1] + base[1]) / 2])[14]!;
  const mid2 = D.qpts(head, base, [(head[0] + base[0]) / 2 + a.w * 0.12, (head[1] + base[1]) / 2])[8]!;
  c.path(0, 0, W, H, pp(D.leafPts(mid[0], mid[1], -0.4, 12 * u, 5 * u)) + pp(D.leafPts(mid2[0], mid2[1], Math.PI + 0.5, 10 * u, 4.2 * u)), g.leaf, 'Leaves');
  const r = Math.min(a.w, a.h) * (F.sq ? 0.2 : 0.22);
  c.path(0, 0, W, H, pp(D.leafPts(head[0], head[1] + r * 0.6, Math.PI / 2 + 0.9, r * 0.8, r * 0.35)) + pp(D.leafPts(head[0], head[1] + r * 0.6, Math.PI / 2 - 0.9, r * 0.8, r * 0.35)), g.leaf2, 'Sepals');
  const [o, i2, sw] = D.rose(head[0], head[1], r);
  c.path(0, 0, W, H, o, pal.accent, 'Rose');
  c.path(0, 0, W, H, i2, D.lt(pal.accent, 0.12), 'Rose centre');
  c.path(0, 0, W, H, sw, D.dk(pal.accent, 0.3), 'Rose swirl');
  c.path(0, 0, W, H, pp(D.ellPts(head[0] + r * 1.2, head[1] - r * 1.1, r * 0.12, r * 0.22, 0.6, 14)), withAlpha(pal.accent, 0.5), 'Petal');
  tb(c, k, L.txt, { script: true, align: F.sq ? 'left' : 'center', divider: true });
}

/* V6. Photo heart: a photo inside a heart mask with an offset outline heart. */
export function d4PhotoHeart(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const L = split(c, F.sq ? 0.5 : 0.5, { side: 'left' });
  const hs = Math.min(L.art.w, L.art.h) * 0.8, hx = L.art.x + (L.art.w - hs) / 2 + (F.sq ? 2 * u : 0), hy = L.art.y + (L.art.h - hs) / 2 + (F.sq ? 0 : 3 * u);
  c.path(hx + 2.4 * u, hy + 2 * u, hs, hs * 0.92, D.heartRing(hs, hs * 0.92, 0.6 * u), pal.accent, 'Heart outline');
  D.photo(c, hx, hy, hs, hs * 0.92, D.HEART_MASK, k.labels?.photo);
  c.path(0, 0, W, H, D.heartsField(L.art.w, L.art.h, c.r, 6, 2 * u, 3.4 * u, { x: hx - L.art.x, y: hy - L.art.y, w: hs, h: hs }), withAlpha(pal.accent, 0.5), 'Small hearts');
  tb(c, k, L.txt, { script: true, align: F.sq ? 'left' : 'center' });
}

/* V7. Big heart: a giant heart holding the headline, sprinkled hearts, details underneath. */
export function d4BigHeart(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const hw = W * (F.sq ? 0.78 : 0.86), hh = hw * 0.9, hx = (W - hw) / 2, hy = F.sq ? 5 * u : H * 0.1;
  c.path(0, 0, W, H, D.heartsField(W, H, c.r, 26, 2 * u, 4 * u, { x: hx, y: hy, w: hw, h: hh }), withAlpha(pal.accent2, 0.6), 'Small hearts');
  c.path(hx + 1.8 * u, hy + 1.8 * u, hw, hh, D.heart(hw, hh), withAlpha(pal.ink, 0.12), 'Heart shadow');
  c.path(hx, hy, hw, hh, D.heart(hw, hh), lin(150, D.lt(pal.accent, 0.08), pal.accent), 'Big heart');
  D.stack(c, hx + hw * 0.2, hw * 0.6, hy + hh * 0.25, hy + hh * 0.68, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 11 : 13) * u, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.onAccent, lines: 3, name: 'Headline', lineH: 0.98 },
    { s: k.head2, size: 4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Headline 2' },
  ], { anchor: 'middle' });
  const big = F.sq ? 1 : 1.2;
  D.stack(c, 8 * u, W - 16 * u, hy + hh + 2 * u, H - 5 * u, [
    { s: k.sub, size: 3 * big * u, color: pal.muted, lines: 3, name: 'Message' },
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 2.6 * big * u, role: 'label', color: pal.ink, lines: 2, name: 'Details' },
    k.cta && ((kk: number) => D.rsvp(c, k.cta, W / 2, 0, 2.6 * big * u * Math.max(kk, 0.9), pal.accent, pal.onAccent)),
  ], { anchor: 'middle' });
}

/* ======================= CHRISTMAS / WINTER ======================= */

/* X1. Hanging ornaments from the top edge, snow, text below. */
export function d4Ornaments(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.dark ? rad(0.5, 0.3, 0.9, pal.bg2, pal.bg) : lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, D.snowD(W, H, c.r, 60, 0.7 * u), withAlpha(pal.dark ? '#ffffff' : pal.accent2, pal.dark ? 0.35 : 0.5), 'Snow');
  const n = F.sq ? 5 : 5, cols = [pal.accent, pal.accent2, D.lt(pal.accent, 0.35), pal.accent2, pal.accent];
  const area = F.sq ? H * 0.42 : H * 0.4;
  for (let i = 0; i < n; i++) {
    const x = W * (0.12 + (i * 0.76) / (n - 1)), s = Math.min(W, H) * (i % 2 ? 0.13 : 0.17), len = area * (i % 2 ? 0.55 : 0.32) + ((i * 13) % 4) * u;
    c.rect(x - 0.12 * u, 0, 0.24 * u, len, withAlpha(pal.ink, 0.35), 'Ornament string');
    const o = D.ornament(s, s * 1.2);
    const y = len - s * 0.12;
    c.path(x - s / 2, y, s, s * 1.2, o.ball, cols[i]!, 'Ornament');
    c.path(x - s / 2, y, s, s * 1.2, o.band, withAlpha(pal.dark ? '#ffffff' : pal.surface, 0.6), 'Ornament band');
    c.path(x - s / 2, y, s, s * 1.2, o.cap + o.loop, '#c9a54c', 'Ornament cap');
    c.path(x - s / 2, y, s, s * 1.2, pp(D.ellPts(s * 0.34, s * 0.62, s * 0.06, s * 0.12, 0.5, 12)), withAlpha('#ffffff', 0.5), 'Shine');
  }
  tb(c, k, { x: 8 * u, y: area + Math.min(W, H) * 0.24, w: W - 16 * u, h: H - area - Math.min(W, H) * 0.24 - 6 * u }, { script: !!k.labels?.script, divider: !F.sq });
}

/* X2. Snowy village at night: houses, firs, moon and snow; text in the sky. */
export function d4Village(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.7, D.snowD(W, H * 0.7, c.r, 70, 0.6 * u), withAlpha('#ffffff', pal.dark ? 0.5 : 0.8), 'Snow');
  const mr = Math.min(W, H) * 0.07;
  const mcx = F.sq ? W * 0.84 : W - mr - 6 * u, mcy = F.sq ? H * 0.22 : 5 * u + mr;
  c.path(mcx - mr, mcy - mr, 2 * mr, 2 * mr, crescent(2 * mr, 2 * mr, 0.4, -25), pal.dark ? '#f6e7b8' : pal.accent2, 'Moon');
  const gy = H * (F.sq ? 0.74 : F.tall ? 0.8 : 0.78), vk = F.tall ? 1.5 : F.sq ? 1.1 : 1.3;
  const r = c.r;
  let houses = '', roofs = '', snow = '', wins = '', firs = '', trunks = '';
  let x = -2 * u;
  let i = 0;
  while (x < W) {
    if (i % 3 === 2) {
      const tw = (9 + r() * 5) * u * vk, th = tw * 1.7;
      const [t, tr] = D.firTree(tw, th, 3);
      firs += D.shiftPath(t, x, gy - th); trunks += D.shiftPath(tr, x, gy - th);
      x += tw * 0.8;
    } else {
      const hw = (13 + r() * 9) * u * vk, hh = hw * (0.9 + r() * 0.4);
      const h = D.house(hw, hh);
      houses += D.shiftPath(h.walls, x, gy - hh); roofs += D.shiftPath(h.roof, x, gy - hh); snow += D.shiftPath(h.snow, x, gy - hh); wins += D.shiftPath(h.windows, x, gy - hh);
      x += hw + r() * 2 * u;
    }
    i++;
  }
  const dark = pal.dark;
  c.path(0, 0, W, H, houses, dark ? D.lt(pal.bg, 0.12) : D.dk(pal.bg2, 0.25), 'Houses');
  c.path(0, 0, W, H, roofs, dark ? D.lt(pal.bg, 0.22) : pal.accent, 'Roofs');
  c.path(0, 0, W, H, snow, '#ffffff', 'Roof snow');
  c.path(0, 0, W, H, wins, '#f7d774', 'Lit windows');
  c.path(0, 0, W, H, firs, dark ? '#2f6b4f' : '#3f7a5a', 'Fir trees');
  c.path(0, 0, W, H, trunks, '#6b4a2f', 'Trunks');
  c.path(0, gy - 2 * u, W, H - gy + 2 * u, D.hillsD(W, H - gy + 2 * u, 1.2, 0.12), '#ffffff', 'Snow ground');
  c.rect(0, gy + 3 * u, W, H - gy - 3 * u, '#ffffff', 'Snow field');
  const ink = pal.dark ? pal.ink : pal.ink;
  const ty = F.sq ? 7 * u : mcy + mr + 2 * u;
  tb(c, { ...k, note: undefined }, F.sq ? { x: 8 * u, y: ty, w: W * 0.66, h: gy - 30 * u * vk - ty } : { x: 8 * u, y: ty, w: W - 16 * u, h: gy - 30 * u * vk - ty }, { script: !!k.labels?.script, ink, anchor: 'middle', align: F.sq ? 'left' : 'center' });
  if (k.brand || k.note) D.vc(c.text(k.note ?? k.brand!, { x: 8 * u, y: 0, w: W - 16 * u, size: 2.8 * u * (F.sq ? 1 : 1.4), name: 'Footer', color: '#3b3b3b', align: 'center', maxLines: 2 }), (gy + 3 * u + H) / 2);
}

/* X3. Holly corners: holly sprigs at two corners, thin frame, centred script. */
export function d4Holly(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  D.frameRing(c, 4 * u, 0.25 * u, withAlpha(pal.accent, 0.6), 'Frame');
  const s = Math.min(W, H) * 0.36;
  const [lv, be] = D.holly(s, s);
  const green = pal.dark ? '#5fa37a' : '#2f6f4e';
  for (const [x, y, flip, rot] of [[-s * 0.12, -s * 0.12, false, 0], [W - s * 0.88, H - s * 0.88, true, 180]] as [number, number, boolean, number][]) {
    c.path(x, y, s, s, lv, green, 'Holly leaves', { rot, flipX: flip });
    c.path(x, y, s, s, be, '#c8283a', 'Holly berries', { rot, flipX: flip });
  }
  c.path(0, 0, W, H, D.starField(W, H, c.r, 20, 2 * u), withAlpha(pal.accent, 0.35), 'Sparkles');
  tb(c, k, { x: W * 0.14, y: H * 0.18, w: W * 0.72, h: H * 0.64 }, { script: true, divider: true, head: (F.sq ? 10 : 11) * u });
}

/* X4. Holiday sweater: knit pattern bands top and bottom, bold headline in the middle. */
export function d4Sweater(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const band = (y: number, h: number, kinds: string[]) => {
    c.rect(0, y, W, h, pal.accent, 'Knit band');
    const rh = h / kinds.length;
    kinds.forEach((kd, i) => c.path(0, y + i * rh + rh * 0.15, W, rh * 0.7, D.knit(W, rh * 0.7, kd, rh * 0.9), i % 2 ? pal.onAccent : pal.accent2, 'Knit motif'));
  };
  const bh = H * (F.sq ? 0.2 : 0.16);
  band(0, bh, ['zig', 'tree', 'dots']);
  band(H - bh, bh, ['dots', 'flake', 'zig']);
  c.path(0, bh, W, H - 2 * bh, D.snowD(W, H - 2 * bh, c.r, 30, 0.6 * u), withAlpha(pal.accent2, 0.45), 'Snow dots');
  tb(c, k, { x: 8 * u, y: bh + 4 * u, w: W - 16 * u, h: H - 2 * bh - 8 * u }, { script: !!k.labels?.script, head: (F.sq ? 11 : 12) * u });
}

/* X5. Tree stack: a big stylised fir with baubles, star and gifts; text beside or below. */
export function d4TreeStack(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.dark ? rad(0.5, 0.4, 0.9, pal.bg2, pal.bg) : pal.bg);
  const L = split(c, F.sq ? 0.46 : 0.5, { side: 'left' });
  const a = L.art, tw = Math.min(a.w * 0.8, a.h * 0.6), th = tw * 1.3, tx = a.x + (a.w - tw) / 2, ty = a.y + a.h * (F.sq ? 0.14 : 0.12);
  const [tree, trunk] = D.firTree(tw, th, 4);
  const green = pal.dark ? '#3f8f63' : '#2f6f4e';
  c.path(tx, ty, tw, th, trunk, '#6b4a2f', 'Trunk');
  c.path(tx, ty, tw, th, tree, green, 'Tree');
  let dots = '', dots2 = '';
  for (let i = 0; i < 16; i++) { const t = 0.15 + (i / 16) * 0.68, hw = tw * (0.12 + 0.4 * t), x = tx + tw / 2 + Math.sin(i * 2.4) * hw * 0.7, y = ty + th * t; if (i % 2) dots += disc(x, y, tw * 0.03, 14); else dots2 += disc(x, y, tw * 0.03, 14); }
  c.path(0, 0, W, H, dots, pal.accent2 === '#ffffff' ? '#e9c46a' : pal.accent2, 'Baubles');
  c.path(0, 0, W, H, dots2, '#e05561', 'Baubles');
  c.path(tx + tw / 2 - tw * 0.09, ty - tw * 0.09, tw * 0.18, tw * 0.18, pp(D.starPts(tw * 0.09, tw * 0.09, tw * 0.09)), '#f2c14e', 'Star');
  const gs = tw * 0.26;
  [[-0.38, 1], [0.12, 0.8], [0.42, 0.65]].forEach(([fx, k0], i) => {
    const gw = gs * k0!, x = tx + tw / 2 + tw * fx! - gw / 2, y = ty + th - gw * 0.95;
    const [box, rib] = S.gift(gw, gw);
    c.path(x, y, gw, gw, box, i % 2 ? pal.accent : pal.accent2, 'Gift');
    c.path(x, y, gw, gw, rib, i % 2 ? pal.accent2 : pal.accent, 'Gift ribbon');
  });
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}

/* ======================= HALLOWEEN ======================= */

/* H1. Moon and bats: huge moon, bare tree, rolling hills, flying bats. */
export function d4MoonBats(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const mr = Math.min(W, H) * (F.sq ? 0.24 : 0.3), mx = W * 0.68, my = F.sq ? H * 0.3 : H * 0.24;
  c.circle(mx, my, mr * 1.25, withAlpha('#f6d68b', 0.12), 'Moon glow');
  c.circle(mx, my, mr, '#f3d27a', 'Moon');
  c.path(0, 0, W, H, disc(mx - mr * 0.3, my - mr * 0.2, mr * 0.14) + disc(mx + mr * 0.25, my + mr * 0.3, mr * 0.1) + disc(mx + mr * 0.1, my - mr * 0.45, mr * 0.07), withAlpha('#c99a3d', 0.35), 'Craters');
  const sil = '#120b1c';
  const tw = W * 0.42, th = H * (F.sq ? 0.62 : 0.5);
  c.path(-tw * 0.15, H - th, tw, th, D.bareTree(tw, th, c.r), sil, 'Bare tree');
  c.path(0, H * 0.82, W, H * 0.18, D.hillsD(W, H * 0.18, 0.6, 0.4), sil, 'Hills');
  const bs = Math.min(W, H) * 0.09;
  [[0.3, 0.18, 1], [0.48, 0.1, 0.7], [0.86, 0.48, 0.6], [0.16, 0.34, 0.55]].forEach(([fx, fy, k0]) => c.path(W * fx! - bs * k0! / 2, H * fy!, bs * k0!, bs * k0! * 0.6, D.bat(bs * k0!, bs * k0! * 0.6), sil, 'Bat'));
  tb(c, k, { x: F.sq ? W * 0.3 : 8 * u, y: F.sq ? H * 0.56 : H * 0.48, w: F.sq ? W * 0.64 : W - 16 * u, h: F.sq ? H * 0.38 : H * 0.36 }, { script: !!k.labels?.script, align: F.sq ? 'right' : 'center', head: 9 * u });
}

/* H2. Pumpkin row: pumpkins (jack-o'-lanterns unless labels.face = '0') along the bottom, text above. */
export function d4PumpkinRow(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.dark ? rad(0.5, 0.35, 0.9, pal.bg2, pal.bg) : lin(180, pal.bg, pal.bg2));
  const face = k.labels?.face !== '0';
  const base = H - 4 * u;
  const pk = (cx: number, s: number) => {
    const p = D.pumpkin(s, s * 0.82), x = cx - s / 2, y = base - s * 0.82;
    c.path(x, y, s, s * 0.82, p.body, '#e8772e', 'Pumpkin');
    c.path(x, y, s, s * 0.82, p.ribs, '#c45b1c', 'Pumpkin ribs');
    c.path(x, y, s, s * 0.82, p.stem, '#5b4a2a', 'Stem');
    c.path(x, y, s, s * 0.82, p.leaf, '#6f8f3c', 'Leaf');
    if (face) c.path(x, y, s, s * 0.82, D.jackFace(s, s * 0.82), '#ffd45c', 'Lantern face');
  };
  c.path(0, base - 2 * u, W, H - base + 2 * u, D.hillsD(W, H - base + 2 * u, 0.3, 0.3), pal.dark ? D.dk(pal.bg, 0.3) : D.dk(pal.bg2, 0.12), 'Ground');
  const s = Math.min(W, H) * (F.sq ? 0.36 : F.tall ? 0.52 : 0.44);
  pk(W * 0.2, s * 0.62); pk(W * 0.82, s * 0.7); pk(W * 0.5, s);
  const leaves = ['#d9773a', '#b8482e', '#e2a93b'];
  if (!face) leaves.forEach((col, i) => { const ls = 7 * u; c.path(W * (0.12 + i * 0.36), H * 0.08 + i * 3 * u, ls, ls, D.maple(ls, ls), col, 'Falling leaf', { rot: i * 40 - 30 }); });
  else c.path(0, 0, W, H * 0.5, D.starField(W, H * 0.5, c.r, 16, 2.2 * u), withAlpha(pal.accent2, 0.6), 'Stars');
  tb(c, k, { x: 8 * u, y: (face ? 7 : 12) * u, w: W - 16 * u, h: base - s * 0.82 - (face ? 10 : 15) * u }, { script: !!k.labels?.script });
}

/* H3. Spider webs in the top corners, a hanging spider and the party text. */
export function d4SpiderWeb(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ws = Math.min(W, H) * 0.42, col = withAlpha(pal.dark ? '#ffffff' : pal.ink, pal.dark ? 0.45 : 0.4);
  c.path(0, 0, ws, ws, D.webD(ws, ws, 0.3 * u), col, 'Spider web');
  c.path(W - ws, 0, ws, ws, D.webD(ws, ws, 0.3 * u), col, 'Spider web', { flipX: true });
  const sp = D.spider(10 * u, H * (F.sq ? 0.3 : 0.26), 0.35 * u);
  c.path(W * 0.72, 0, 10 * u, H * (F.sq ? 0.3 : 0.26), sp.thread, col, 'Spider thread');
  c.path(W * 0.72, 0, 10 * u, H * (F.sq ? 0.3 : 0.26), sp.body, pal.dark ? '#0b0b0b' : pal.ink, 'Spider');
  const cs = 7 * u, cd = D.candy(cs * 1.6, cs);
  [[0.1, 0.86, -20, pal.accent], [0.82, 0.9, 25, pal.accent2], [0.24, 0.93, 10, pal.accent2]].forEach(([fx, fy, rot, colr]) => {
    c.path(W * (fx as number), H * (fy as number) - cs, cs * 1.6, cs, cd.ends, D.dk(colr as string, 0.15), 'Candy ends', { rot: rot as number });
    c.path(W * (fx as number), H * (fy as number) - cs, cs * 1.6, cs, cd.body, colr as string, 'Candy', { rot: rot as number });
  });
  tb(c, k, { x: 9 * u, y: H * (F.sq ? 0.3 : 0.28), w: W - 18 * u, h: H * (F.sq ? 0.52 : 0.58) }, { script: !!k.labels?.script, head: 10 * u });
}

/* H4. Friendly ghosts floating over a starry sky; text block. */
export function d4Ghosts(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, D.starField(W, H, c.r, 30, 2 * u), withAlpha('#ffffff', 0.5), 'Stars');
  const L = split(c, F.sq ? 0.44 : 0.42, { side: 'right' });
  const a = L.art, gs = Math.min(a.w, a.h) * 0.5;
  [[0.5, 0.22, 1, 0], [0.18, 0.52, 0.62, -8], [0.8, 0.6, 0.55, 10]].forEach(([fx, fy, k0, rot]) => {
    const s = gs * k0!, g = D.ghost(s, s * 1.1), x = a.x + a.w * fx! - s / 2, y = a.y + a.h * fy! - s * 0.3;
    c.path(x + 1 * u, y + 1.4 * u, s, s * 1.1, g.body, withAlpha('#000000', 0.18), 'Ghost shadow', { rot: rot! });
    c.path(x, y, s, s * 1.1, g.body, '#f7f5fb', 'Ghost', { rot: rot! });
    c.path(x, y, s, s * 1.1, g.face, '#2b2440', 'Ghost face', { rot: rot! });
  });
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}

/* ======================= THANKSGIVING / AUTUMN ======================= */
const FALL = ['#d9773a', '#b8482e', '#e2a93b', '#8a5a2b', '#c9622b'];

/* T1. Leaf wreath: a ring of maple and oak leaves with acorns around the text. */
export function d4LeafWreath(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = Math.min(W, H) * (F.sq ? 0.4 : 0.4), cx = W / 2, cy = F.sq ? H / 2 : H * (F.tall ? 0.36 : 0.4);
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, s = (i % 3 ? 9 : 11) * u;
    const kind = i % 4;
    if (kind === 3) { const [cap, nut] = D.acorn(s * 0.5, s * 0.7); c.path(x - s * 0.25, y - s * 0.35, s * 0.5, s * 0.7, nut, '#b07a3a', 'Acorn', { rot: (a * 180) / Math.PI + 90 }); c.path(x - s * 0.25, y - s * 0.35, s * 0.5, s * 0.7, cap, '#6e4a26', 'Acorn cap', { rot: (a * 180) / Math.PI + 90 }); continue; }
    c.path(x - s / 2, y - s / 2, s, s, kind === 1 ? D.oak(s * 0.7, s) : D.maple(s, s), FALL[i % FALL.length]!, 'Leaf', { rot: (a * 180) / Math.PI + 90 + (i % 2 ? 25 : -25) });
  }
  const inner = R * 0.78;
  tb(c, k, { x: cx - inner, y: cy - inner * 0.85, w: inner * 2, h: inner * 1.7 }, { script: !!k.labels?.script, head: 8 * u, sub: 2.8 * u });
  if (!F.sq) D.stack(c, 8 * u, W - 16 * u, cy + R + 8 * u, H - 6 * u, [
    { s: k.note, size: 3.4 * u, color: pal.muted, lines: 4, name: 'Note' },
    { s: k.brand, size: 2.8 * u, role: 'label', color: D.read(pal.accent, [pal.bg]), lines: 1, name: 'Signature' },
  ], { anchor: 'middle' });
}

/* T2. Harvest table: a lattice pie with steam and a menu list. items "dish|note". */
export function d4HarvestTable(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, 2 * u, pal.accent, 'Top band');
  const pw = Math.min(W * 0.6, H * 0.4), ph = pw * 0.7, px = (W - pw) / 2, py = F.sq ? 6 * u : 9 * u;
  const p = D.pie(pw, ph);
  c.path(px, py, pw, ph, p.steam, withAlpha(pal.muted, 0.4), 'Steam');
  c.path(px, py, pw, ph, p.dish, pal.accent, 'Pie dish');
  c.path(px, py, pw, ph, p.crust, '#e1a95f', 'Pie crust');
  c.path(px, py, pw, ph, p.lattice, '#c9873f', 'Lattice');
  const ww = 10 * u;
  c.path(px - ww * 1.4, py + ph * 0.2, ww, ph * 0.9, D.wheat(ww, ph * 0.9), '#c99a3d', 'Wheat', { rot: -14 });
  c.path(px + pw + ww * 0.4, py + ph * 0.2, ww, ph * 0.9, D.wheat(ww, ph * 0.9), '#c99a3d', 'Wheat', { rot: 14 });
  const rows = (k.items ?? []).map(D.parts);
  const big = F.sq ? 1 : 1.35;
  const hb = D.stack(c, 8 * u, W - 16 * u, py + ph + 3 * u, py + ph + (F.sq ? 22 : 34) * u, [
    { s: k.kicker, size: 2.6 * u * big, role: 'label', color: D.read(pal.accent, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.5 * u * big, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'middle' });
  c.fitStack((s) => rows.map(([dish, note]) => {
    const t = c.text(dish ?? '', { x: 10 * u, y: 0, w: W - 20 * u, size: 4 * u * big * s, role: 'head', name: 'Dish', color: pal.ink, align: 'center', maxLines: 1 });
    const out: Obj[] = [t];
    if (note) { const n = c.text(note, { x: 10 * u, y: t.h + 0.4 * u, w: W - 20 * u, size: 2.9 * u * big * Math.max(s, 0.9), name: 'Dish note', color: pal.muted, align: 'center', maxLines: 1 }); out.push(n); }
    return out;
  }), { y0: hb.bottom + 3 * u, y1: H - (k.date || k.place ? 13 : 6) * u * big, gap: () => 2.4 * u, anchor: 'middle' });
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ·  ');
  if (det) { D.divider(c, W / 2, H - 11 * u * big, 30 * u, pal.accent); c.text(det, { x: 8 * u, y: H - 8.6 * u * big, w: W - 16 * u, size: 2.6 * u * big, role: 'label', name: 'Details', color: pal.ink, align: 'center', maxLines: 2 }); }
}

/* T3. Falling leaves: leaves drifting across the top, big headline, wheat at the bottom corners. */
export function d4FallingLeaves(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const r = c.r;
  for (let i = 0; i < 14; i++) {
    const s = (5 + r() * 6) * u, x = r() * (W - s), y = r() * H * (F.sq ? 0.3 : 0.3);
    c.path(x, y, s, s, i % 3 === 1 ? D.oak(s * 0.7, s) : D.maple(s, s), FALL[i % FALL.length]!, 'Falling leaf', { rot: Math.round(r() * 360) });
  }
  const ww = 12 * u, wh = H * 0.3;
  for (const [x, rot] of [[2 * u, -12], [W - ww - 2 * u, 12]] as [number, number][]) for (let j = 0; j < 3; j++) c.path(x + (j - 1) * 2 * u, H - wh + j * u, ww, wh, D.wheat(ww, wh), j === 1 ? '#c99a3d' : '#b4862f', 'Wheat', { rot: rot + (j - 1) * 8 });
  tb(c, k, { x: 10 * u, y: H * 0.3, w: W - 20 * u, h: H * (F.sq ? 0.5 : 0.48) }, { script: !!k.labels?.script, head: 10 * u });
}

/* ======================= NEW YEAR ======================= */

/* N1. Clock at five to midnight with fireworks behind; text below or beside. */
export function d4Clock(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.3, 0.9, pal.bg2, pal.bg));
  const L = split(c, F.sq ? 0.5 : 0.48, { side: 'left' });
  const a = L.art, s = Math.min(a.w, a.h) * 0.66, cx = a.x + a.w / 2, cy = a.y + a.h / 2 + (F.sq ? 0 : 2 * u);
  for (const [fx, fy, fs, col] of [[-0.55, -0.45, 0.7, pal.accent], [0.55, -0.35, 0.55, pal.accent2], [0.45, 0.5, 0.4, pal.accent]] as [number, number, number, string][]) {
    const fw = s * fs;
    c.path(cx + fx * s - fw / 2, cy + fy * s - fw / 2, fw, fw, S.firework(fw, fw, 18, 0.25), withAlpha(col, 0.55), 'Firework');
  }
  c.circle(cx, cy, s / 2 + 1.6 * u, pal.accent2, 'Clock rim');
  c.circle(cx, cy, s / 2, pal.surface === pal.bg ? '#ffffff' : pal.surface, 'Clock face');
  const cf = D.clockFace(s, 11, 55);
  const fg = pal.dark ? pal.bg : pal.ink;
  c.path(cx - s / 2, cy - s / 2, s, s, cf.ticks, fg, 'Clock ticks');
  c.path(cx - s / 2, cy - s / 2, s, s, cf.hands, pal.accent === pal.surface ? fg : D.dk(pal.accent, 0.1), 'Clock hands');
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}

/* N2. Toast: two flutes clinking, bubbles and a sparkle burst. */
export function d4Toast(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const L = split(c, F.sq ? 0.46 : F.tall ? 0.5 : 0.46);
  const a = L.art, gh = a.h * 0.86, gw = Math.min(a.w * 0.3, gh / 2.3), cx = a.x + a.w / 2, by = a.y + a.h - 2 * u;
  const bs = gw * 1.1;
  c.path(cx - bs / 2, by - gh - bs * 0.2, bs, bs, D.pp(D.starPts(bs / 2, bs / 2, bs / 2, 8, 0.32)), withAlpha(pal.accent2, 0.55), 'Sparkle burst');
  c.path(0, 0, W, H, D.confettiD(a.w, a.h, c.r, 24, 1.8 * u, { x: cx - gw * 1.4, y: by - gh, w: gw * 2.8, h: gh }), withAlpha(pal.accent, 0.6), 'Confetti');
  for (const [dx, tilt] of [[-0.5, 0.2], [0.5, -0.2]] as [number, number][]) {
    const f = D.flute(gw, gh, tilt);
    const x = cx + dx * gw - gw / 2, y = by - gh;
    c.path(x, y, gw, gh, f.glass, withAlpha('#ffffff', pal.dark ? 0.28 : 0.85), 'Glass', { stroke: { c: withAlpha(pal.ink, 0.55), w: 0.3 * u } });
    c.path(x, y, gw, gh, f.liquid, '#f2c867', 'Champagne');
    c.path(x, y, gw, gh, f.bubbles, withAlpha('#ffffff', 0.85), 'Bubbles');
  }
  tb(c, k, L.txt, { script: !!k.labels?.script });
}

/* N3. Foil year: huge year numerals in a gold gradient with fireworks and streamers. labels.year */
export function d4YearFoil(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.dark ? rad(0.5, 0.35, 0.95, pal.bg2, pal.bg) : lin(180, pal.bg, pal.bg2));
  const r = c.r;
  for (let i = 0; i < 4; i++) { const fw = (18 + r() * 16) * u; c.path(r() * (W - fw), r() * H * 0.35, fw, fw, S.firework(fw, fw, 16, 0.3), withAlpha(i % 2 ? pal.accent : pal.accent2, 0.5), 'Firework'); }
  const year = k.labels?.year ?? '2028';
  const yt = c.text(year, { x: 4 * u, y: H * (F.sq ? 0.16 : 0.22), w: W - 8 * u, size: (F.sq ? 30 : 34) * u, face: D.headFace(c, k), name: 'Year', color: '#d9b25f', align: 'center', maxLines: 1, lineH: 1, fill: pal.dark ? lin(180, '#f6e2a6', '#c9973d', '#f1d48a') : lin(180, D.dk(pal.accent, 0.1), pal.accent) });
  c.path(-2 * u, yt.y + yt.h + 2 * u, W * 0.4, 7 * u, D.streamer(W * 0.4, 7 * u, 0.8 * u, 1.5), pal.accent, 'Streamer');
  c.path(W * 0.62, yt.y - 9 * u, W * 0.4, 7 * u, D.streamer(W * 0.4, 7 * u, 0.8 * u, 1.3, 1), pal.accent2, 'Streamer');
  tb(c, k, { x: 8 * u, y: yt.y + yt.h + 9 * u, w: W - 16 * u, h: H - yt.y - yt.h - 15 * u }, { script: !!k.labels?.script, head: 8 * u });
}
