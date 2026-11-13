/**
 * W5-K Easter + International Women's Day layouts (1:1 posts, 9:16 stories). Easter: decorated egg row, woven basket,
 * peeking bunny ears, tulip wreath, egg-hunt trail. Women's Day: big bloom, giant 8, flowing ribbons, quote card,
 * speaker panel. Static by default; animated when labels.anim = '1'.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, F, SF, KF, on, mix, alpha, grad, radial, pp, ellPts, disc, hole, rrect, dk, lt, lc, lab, parts, ak, bk, fin, hf, sf, tb, ft, st,
  egg, eggBands, eggHalf, bunnyEars, ribbonS, frame, thick, qpts, rectP, rotAll, shift, sparkles, type Pt,
} from './w5k-kit.ts';
import { tulip, bloom, leafPts } from './w4d-kit.ts';
import { dashCurve } from './w4m-kit.ts';

const eggCols = (k: Copy, c: Ctx) => (lab(k, 'eggs', '') ? lab(k, 'eggs', '').split(',') : [c.pal.accent, c.pal.accent2, mix(c.pal.accent, '#ffffff', 0.5), mix(c.pal.accent2, c.pal.accent, 0.5)]);
/** One decorated egg (shell + pattern) at x,y size w×h; returns objects. */
function eggAt(c: Ctx, x: number, y: number, w: number, h: number, col: string, deco: string, kind: number, name: string, rot = 0): Obj[] {
  return [c.path(x, y, w, h, egg(w, h), col, name, rot ? { rot } : {}), c.path(x, y, w, h, eggBands(w, h, kind), deco, `${name} pattern`, rot ? { rot } : {})];
}

/* ============================== EASTER ============================== */

/** Row (or grid) of decorated eggs; greeting below. */
export function k5EggRow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(grad(180, pal.bg, pal.bg2));
  const cols = eggCols(k, c);
  const n = a === 'tall' ? 3 : 4, rowsN = a === 'tall' ? 2 : 1;
  const ew = (W - 2 * 8 * u - (n - 1) * 3 * u) / n, eh = ew * 1.3;
  const y0 = bk(c, { tall: H * 0.1, sq: H * 0.12 });
  for (let r = 0; r < rowsN; r++)
    for (let i = 0; i < n; i++) {
      const idx = r * n + i;
      const x = 8 * u + i * (ew + 3 * u), y = y0 + r * (eh + 3 * u) + (i % 2 ? eh * 0.08 : 0);
      an(eggAt(c, x, y, ew, eh, cols[idx % cols.length]!, alpha('#ffffff', 0.75), idx, `Egg ${idx + 1}`, (i % 2 ? 6 : -6)), E('bounce', 200 + idx * 150, 900), LP('wobble', 2600 + idx * 200));
    }
  const ty = y0 + rowsN * (eh + 3 * u) + 3 * u;
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: ty, y1: H - 8 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [pal.bg, pal.bg2], 3.2), head: hf(k, SF.lobster), hs: bk(c, { tall: 14, sq: 11 }), h2: sf(k, SF.josefin), h2s: bk(c, { tall: 4.4, sq: 3.6 }), t0: 1300, ctaBg: pal.accent, ctaFg: pal.onAccent });
  ft(c, k, 9 * u, W - 18 * u, H - 5.5 * u, 2.5 * u, pal.muted);
  fin(c, k, 7000);
}

/** Woven basket with eggs peeking over the rim and grass; greeting above. */
export function k5EggBasket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const bw = bk(c, { tall: W * 0.8, sq: W * 0.56 }), bh = bw * 0.55;
  const bx = a === 'sq' ? W - bw - 6 * u : (W - bw) / 2, by = H - bh - bk(c, { tall: 10, sq: 7 }) * u;
  const wick = lc(k, 'basket', '#c58a4a');
  const cols = eggCols(k, c);
  const ew = bw * 0.22, eh = ew * 1.3;
  for (let i = 0; i < 5; i++) {
    const x = bx + bw * 0.06 + i * bw * 0.18, y = by - eh * (0.62 + (i % 2 ? 0.18 : 0));
    an(eggAt(c, x, y, ew, eh, cols[i % cols.length]!, alpha('#ffffff', 0.7), i, `Egg ${i + 1}`, (i - 2) * 8), E('drop', 500 + i * 140, 700), LP('hop', 2800 + i * 300));
  }
  let grass = '';
  for (let i = 0; i < 34; i++) { const x = bx + (i / 33) * bw, hh = bh * (0.12 + c.r() * 0.14); grass += pp([[x - bw * 0.012, by + bh * 0.05], [x + (c.r() - 0.5) * bw * 0.03, by - hh], [x + bw * 0.012, by + bh * 0.05]]); }
  an(c.path(0, 0, W, H, grass, lc(k, 'grass', '#7cb36a'), 'Grass'), E('fade', 900));
  const body = pp([[0, 0], [bw, 0], [bw * 0.9, bh], [bw * 0.1, bh]]);
  an(c.path(bx, by, bw, bh, body, wick, 'Basket'), E('rise', 200, 700));
  let weave = '';
  for (let r = 0; r < 4; r++) { const y = bh * (0.14 + r * 0.22); weave += pp(rectP(bw * 0.05 + r * bw * 0.012, y, bw * (0.9 - r * 0.024), bh * 0.06)); }
  for (let i = 1; i < 9; i++) weave += pp([[bw * (i / 9), 0], [bw * (i / 9) + bw * 0.012, 0], [bw * (0.1 + (i / 9) * 0.8) + bw * 0.012, bh], [bw * (0.1 + (i / 9) * 0.8), bh]]);
  an(c.path(bx, by, bw, bh, weave, dk(wick, 0.22), 'Basket weave'), E('rise', 200, 700));
  an(c.rect(bx - bw * 0.03, by - bh * 0.04, bw * 1.06, bh * 0.12, dk(wick, 0.1), 'Basket rim', { radius: bh * 0.06 }), E('rise', 250, 700));
  const x0 = 8 * u, w = a === 'sq' ? bx - 12 * u : W - 16 * u;
  tb(c, k, { x: x0, w, y0: 8 * u, y1: a === 'sq' ? H - 8 * u : by - eh - 4 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, SF.yeseva), hs: bk(c, { tall: 13, sq: 9.5 }), h2: sf(k, SF.dancing), h2s: bk(c, { tall: 9, sq: 6.6 }), t0: 1200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** Bunny ears peeking up from behind a big rounded card holding the greeting. */
export function k5BunnyPeek(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lc(k, 'bgc', pal.accent2));
  let dotsD = '';
  for (let i = 0; i < 40; i++) dotsD += disc(c.r() * W, c.r() * H, (0.4 + c.r() * 0.8) * u, 10);
  an(c.path(0, 0, W, H, dotsD, alpha('#ffffff', 0.45), 'Confetti dots'), E('fade', 0));
  const cw = W - bk(c, { tall: 14, sq: 18 }) * u, ch = bk(c, { tall: H * 0.52, sq: H * 0.5 });
  const cx = (W - cw) / 2, cy = bk(c, { tall: H * 0.38, sq: H * 0.42 });
  const ew = cw * 0.5, eh = bk(c, { tall: H * 0.26, sq: H * 0.3 });
  const ears = bunnyEars(ew, eh);
  const fur = lc(k, 'fur', '#ffffff'), inner = lc(k, 'inner', '#f6b7c6');
  an(c.path((W - ew) / 2, cy - eh * 0.92, ew, eh, ears.ears, fur, 'Bunny ears'), E('rise', 300, 900), LP('wobble', 2600));
  an(c.path((W - ew) / 2, cy - eh * 0.92, ew, eh, ears.inner, inner, 'Inner ears'), E('rise', 300, 900), LP('wobble', 2600));
  an(c.rect(cx, cy, cw, ch, pal.surface, 'Greeting card', { radius: 6 * u, shadow: { c: alpha('#000000', 0.14), x: 0, y: 1.4 * u, blur: 4 * u } }), E('pop', 100, 700));
  const pw = 6 * u;
  an(c.path(W / 2 - pw, cy - pw * 0.4, pw * 2, pw * 1.2, disc(pw * 0.55, pw * 0.6, pw * 0.5) + disc(pw * 1.45, pw * 0.6, pw * 0.5), fur, 'Paws'), E('rise', 600));
  tb(c, k, { x: cx + 6 * u, w: cw - 12 * u, y0: cy + 6 * u, y1: cy + ch - 6 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.surface, 3.2), head: hf(k, SF.chewy), hs: bk(c, { tall: 13, sq: 10 }), h2: sf(k, SF.pacifico), h2s: bk(c, { tall: 7, sq: 5.6 }), t0: 900, ctaBg: pal.accent, ctaFg: pal.onAccent });
  ft(c, k, 9 * u, W - 18 * u, H - 6 * u, 2.6 * u, on(pal.ink, lc(k, 'bgc', pal.accent2), 4.6));
  fin(c, k, 7000);
}

/** Tulip wreath (ring of tulips and leaves) around a centred egg and greeting. */
export function k5EasterTulips(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = bk(c, { tall: W * 0.4, sq: W * 0.36 });
  const cx = W / 2, cy = bk(c, { tall: H * 0.34, sq: H * 0.5 });
  const t1 = lc(k, 'tulip', pal.accent), t2 = lc(k, 'tulip2', pal.accent2), leaf = lc(k, 'leaf', '#7aa36a');
  let leaves = '', heads1 = '', heads2 = '', stems = '';
  const n = 12;
  for (let i = 0; i < n; i++) {
    const aa = (i / n) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(aa) * R, py = cy + Math.sin(aa) * R;
    leaves += pp(leafPts(px, py, aa + Math.PI / 2 + 0.6, R * 0.34, R * 0.1)) + pp(leafPts(px, py, aa + Math.PI / 2 - 0.4 + Math.PI, R * 0.3, R * 0.09));
    const tw = R * 0.18, th = R * 0.24;
    const hd = pp(rotAll(tulipPts(px, py, tw, th), aa + Math.PI / 2, [px, py]));
    if (i % 2) heads1 += hd; else heads2 += hd;
    stems += thick([[px, py], [cx + Math.cos(aa + 0.18) * R * 0.98, cy + Math.sin(aa + 0.18) * R * 0.98]], R * 0.015, false);
  }
  an(c.path(0, 0, W, H, leaves + stems, leaf, 'Wreath leaves'), E('fade', 0, 900), LP('spin', 40000));
  an(c.path(0, 0, W, H, heads1, t1, 'Tulips'), E('pop', 300, 700), LP('spin', 40000));
  an(c.path(0, 0, W, H, heads2, t2, 'Tulips 2'), E('pop', 450, 700), LP('spin', 40000));
  const inner = R * 0.72;
  if (ak(c) === 'sq') {
    tb(c, k, { x: cx - inner, w: inner * 2, y0: cy - inner * 0.86, y1: cy + inner * 0.86, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, SF.playI), hs: 8, h2: sf(k, SF.parisienne), h2s: 6.4, kf: SF.josefin(), t0: 900, scale: 0.92 });
  } else {
    const ew = inner * 0.7, eh = ew * 1.3;
    an(eggAt(c, cx - ew / 2, cy - eh / 2, ew, eh, lc(k, 'egg', pal.accent2), alpha('#ffffff', 0.75), 2, 'Centre egg'), E('bounce', 800, 900), LP('hop', 2600));
    tb(c, k, { x: 9 * u, w: W - 18 * u, y0: cy + R + R * 0.3, y1: H - 9 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, SF.playI), hs: 12, h2: sf(k, SF.parisienne), h2s: 10, kf: SF.josefin(), t0: 1100 });
  }
  fin(c, k, 7500);
}
const tulipPts = (cx: number, cy: number, w: number, h: number): Pt[] => {
  const top: Pt[] = [[cx - w / 2, cy - h * 0.25], [cx - w * 0.3, cy - h / 2], [cx - w * 0.12, cy - h * 0.18], [cx, cy - h / 2], [cx + w * 0.12, cy - h * 0.18], [cx + w * 0.3, cy - h / 2], [cx + w / 2, cy - h * 0.25]];
  return [...top, ...ellPts(cx, cy - h * 0.2, w / 2, h * 0.7, 0, 24, 0, Math.PI).slice(1)];
};

/** Egg-hunt trail: dashed path winding down the page with eggs along it; event details. */
export function k5EggHunt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(grad(180, lc(k, 'sky', pal.bg), pal.bg2));
  const hillY = bk(c, { tall: H * 0.56, sq: H * 0.5 });
  an(c.path(0, hillY, W, H - hillY, pp([...Array.from({ length: 41 }, (_, i) => [(i / 40) * W, Math.sin((i / 40) * Math.PI * 1.4) * 4 * u] as Pt), [W, H - hillY], [0, H - hillY]]), lc(k, 'hill', '#8cc56f'), 'Hill'), E('rise', 0, 800));
  const pts = qpts([W * 0.12, hillY + 6 * u], [W * 0.88, H - 8 * u], [W * 1.1, hillY + (H - hillY) * 0.2], 40);
  const d = dashCurve(pts, 0.6 * u, 2.2 * u, 1.6 * u);
  an(c.path(0, 0, W, H, d, alpha('#ffffff', 0.9), 'Trail'), E('wipe', 400, 900));
  const cols = eggCols(k, c);
  [6, 16, 26, 36].forEach((idx, i) => {
    const p = pts[idx]!, ew = bk(c, { tall: 9, sq: 7 }) * u, eh = ew * 1.3;
    an(eggAt(c, p[0] - ew / 2, p[1] - eh * 0.9, ew, eh, cols[i % cols.length]!, alpha('#ffffff', 0.75), i, `Trail egg ${i + 1}`, (i % 2 ? 10 : -10)), E('pop', 900 + i * 200), LP('hop', 2400 + i * 300));
  });
  const flag: Pt = pts[40]!;
  an(c.path(flag[0] - 0.3 * u, flag[1] - 10 * u, 6 * u, 10 * u, thick([[0.3 * u, 0], [0.3 * u, 10 * u]], 0.5 * u, false) + pp([[0.6 * u, 0.2 * u], [5.6 * u, 2 * u], [0.6 * u, 4 * u]]), on(pal.accent, '#8cc56f', 2), 'Finish flag'), E('pop', 1700));
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: 7 * u, y1: hillY - 2 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [pal.bg, pal.bg2], 3.2), head: hf(k, SF.lilita), hs: bk(c, { tall: 13, sq: 9.5 }), h2s: bk(c, { tall: 6, sq: 4.6 }), t0: 200, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.2, sq: 0.95 }) });
  fin(c, k, 7500);
}

/* ============================== WOMEN'S DAY ============================== */

/** One big abstract bloom (layered petals) with "8 March" and headline. */
export function k5WdBloom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const R = bk(c, { tall: W * 0.42, sq: W * 0.26 });
  const cx = a === 'sq' ? W * 0.72 : W / 2, cy = a === 'sq' ? H * 0.5 : H * 0.3;
  const p1 = lc(k, 'petal', pal.accent), p2 = lc(k, 'petal2', pal.accent2);
  const [outer] = bloom(cx, cy, R, 8, 0, 0.5), [mid] = bloom(cx, cy, R * 0.66, 8, Math.PI / 8, 0.55), [inner, core] = bloom(cx, cy, R * 0.38, 6, 0, 0.6);
  an(c.path(0, 0, W, H, outer, alpha(p1, 0.85), 'Outer petals'), E('pop', 100, 800), LP('spin', 30000));
  an(c.path(0, 0, W, H, mid, p2, 'Middle petals'), E('pop', 300, 800), LP('spin', 24000));
  an(c.path(0, 0, W, H, inner, mix(p1, '#ffffff', 0.35), 'Inner petals'), E('pop', 500, 800));
  an(c.path(0, 0, W, H, core, lc(k, 'core', '#f6c344'), 'Flower centre'), E('pop', 700), LP('pulse', 2000));
  const x0 = 8 * u, w = a === 'sq' ? W * 0.38 : W - 16 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : cy + R + 4 * u, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, SF.play9), hs: bk(c, { tall: 12, sq: 8.6 }), h2: sf(k, SF.allura), h2s: bk(c, { tall: 10, sq: 7.4 }), kf: SF.montL(), t0: 1000, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** Giant numeral 8 with "March" set inside a band; headline + message. */
export function k5WdEight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const acc = lc(k, 'eight', pal.accent);
  const sz = bk(c, { tall: 92, sq: 74 }) * u;
  const ex = a === 'sq' ? 2 * u : 0, ew = a === 'sq' ? W * 0.46 : W;
  const eight = T(c, lab(k, 'num', '8'), ex, bk(c, { tall: H * 0.02, sq: 0 }), ew, sz, on(acc, pal.bg, 3.1), { name: 'Big eight', face: hf(k, SF.abril), align: 'center', lines: 1 });
  an(eight, E('stomp', 100, 600));
  const bh = bk(c, { tall: 9, sq: 8 }) * u, by = Math.min(eight.y + eight.h + 1.5 * u, H - bh - 3 * u);
  const band = c.rect(ex + ew * 0.1, by, ew * 0.8, bh, pal.ink, 'March band', { rot: -3 });
  an(band, E('wipe', 600, 600));
  const mt = T(c, lab(k, 'month', 'March'), ex + ew * 0.12, by, ew * 0.76, bh * 0.66, on(pal.bg, pal.ink, 4.6), { name: 'Month', face: KF.lato9(), align: 'center', lines: 1, upper: true, ls: 0.3, extra: { rot: -3 } });
  mt.y = by + (bh - mt.h) / 2;
  an(mt, E('fade', 900));
    const x0 = a === 'sq' ? W * 0.5 : 9 * u, w = a === 'sq' ? W * 0.5 - 8 * u : W - 18 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : by + bh + 4 * u, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), bg: pal.bg, head: hf(k, KF.franklin), hs: bk(c, { tall: 11, sq: 8 }), h2s: bk(c, { tall: 6, sq: 5 }), kf: SF.montL(), t0: 1100, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** Three flowing S-ribbons in the palette colours running down one side; copy on the other. */
export function k5WdRibbons(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(grad(160, pal.bg, pal.bg2));
  const cols = [lc(k, 'r1', pal.accent), lc(k, 'r2', pal.accent2), lc(k, 'r3', mix(pal.accent, pal.ink, 0.35))];
  const rw = a === 'sq' ? W * 0.36 : W * 0.9, rh = a === 'sq' ? H : H * 0.42;
  const rx = a === 'sq' ? W - rw : (W - rw) / 2;
  cols.forEach((col, i) => {
    const d = a === 'sq' ? ribbonS(rw, rh, 4 * u, i * 1.2) : ribbonS(rh, rw, 4 * u, i * 1.2);
    const o = a === 'sq' ? c.path(rx, 0, rw, rh, d, col, `Ribbon ${i + 1}`) : c.path(rx + (rw - rh) / 2, -2 * u + (rh - rw) / 2 + 4 * u, rh, rw, d, col, `Ribbon ${i + 1}`, { rot: 90 });
    an(o, E('wipe', i * 250, 900), LP('breathe', 3600 + i * 400));
  });
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 10, 1 * u, 2.4 * u), alpha(cols[1]!, 0.6), 'Sparkles'), E('fade', 900), LP('neon', 2800));
  const x0 = 8 * u, w = a === 'sq' ? W * 0.56 : W - 16 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : rh + 4 * u, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [pal.bg, pal.bg2], 3.2), head: hf(k, KF.viet), hs: bk(c, { tall: 12, sq: 9 }), h2: sf(k, SF.kaushan), h2s: bk(c, { tall: 8, sq: 6.4 }), kf: SF.montL(), t0: 900, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** Quote card: big drawn quote marks, quote in serif, author line, small "8 March" tag. */
export function k5WdQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lc(k, 'bgc', pal.accent));
  const m = bk(c, { tall: 8, sq: 7 }) * u;
  const card = pal.surface;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, card, 'Quote card', { radius: 3 * u }), E('rise', 0, 700));
  const qs = bk(c, { tall: 22, sq: 16 }) * u;
  const q = (x: number) => disc(x + qs * 0.22, qs * 0.62, qs * 0.22, 24) + pp([[x + qs * 0.02, qs * 0.62], [x + qs * 0.2, qs * 0.05], [x + qs * 0.34, qs * 0.1], [x + qs * 0.24, qs * 0.62]]);
  an(c.path(m + 6 * u, m + 6 * u, qs, qs, q(0) + q(qs * 0.5), alpha(lc(k, 'bgc', pal.accent), 0.85), 'Quote marks'), E('pop', 300), LP('hop', 3000));
  const res = st(c, m + 8 * u, W - 2 * m - 16 * u, m + 6 * u + qs, H - m - 14 * u, [
    { s: k.quote, size: bk(c, { tall: 9.5, sq: 7.6 }) * u, color: pal.ink, face: hf(k, KF.vollI), name: 'Quote', lines: 7 },
    { s: k.author, size: bk(c, { tall: 4, sq: 3.4 }) * u, color: on(pal.accent, card, 4.6), role: 'label', name: 'Author', lines: 2, gap: 3 },
  ], { align: 'left', anchor: 'middle', t0: 600, step: 400 });
  void res;
  const tagS = lab(k, 'tag', 'International Women’s Day · 8 March');
  an(T(c, tagS, m + 8 * u, H - m - 9 * u, W - 2 * m - 16 * u, 2.8 * u, pal.muted, { name: 'Day tag', role: 'label', lines: 1 }), E('fade', 1400));
  fin(c, k, 7000);
}

/** Event / panel poster: three circular speaker frames (drop-in), title and details. */
export function k5WdPanel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const acc = on(pal.accent, pal.bg, 3.2);
  an(c.circle(W * 0.9, H * 0.06, W * 0.3, alpha(pal.accent2, 0.5), 'Blob'), E('fade', 0));
  an(c.circle(W * 0.05, H * 0.96, W * 0.25, alpha(pal.accent, 0.18), 'Blob 2'), E('fade', 0));
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 8 * u, w: W - 16 * u, y0: 7 * u, y1: bk(c, { tall: H * 0.36, sq: H * 0.4 }), align: 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc, bg: [pal.bg, mix(pal.bg, pal.accent2, 0.5)], head: hf(k, KF.viet), hs: bk(c, { tall: 11, sq: 8.6 }), h2s: bk(c, { tall: 5.6, sq: 4.4 }), kf: SF.montL(), t0: 200 });
  const names = parts(lab(k, 'speakers', 'Dr. Lena Ortiz|Priya Raman|Grace Mensah'));
  const roles = parts(lab(k, 'roles', 'Surgeon|Founder, Kitebird|Engineer'));
  const n = names.length;
  const D = Math.min((W - 16 * u - (n - 1) * 4 * u) / n, bk(c, { tall: 26, sq: 22 }) * u);
  const rowW = n * D + (n - 1) * 4 * u, sx = (W - rowW) / 2, sy = head.bottom + 4 * u;
  names.forEach((nm, i) => {
    const x = sx + i * (D + 4 * u);
    an(c.circle(x + D / 2, sy + D / 2, D / 2 + 0.8 * u, pal.accent, `Ring ${i + 1}`), E('pop', 700 + i * 200));
    an(frame(c, x, sy, D, D, 'circle', 'none', { name: `Speaker photo ${i + 1}` }), E('pop', 750 + i * 200));
    const nt = an(T(c, nm, x - 2 * u, sy + D + 2 * u, D + 4 * u, bk(c, { tall: 3.4, sq: 2.8 }) * u, pal.ink, { name: `Speaker ${i + 1}`, role: 'label', align: 'center', lines: 2 }), E('fade', 900 + i * 200));
    if (roles[i]) an(T(c, roles[i], x - 2 * u, nt.y + nt.h + 0.6 * u, D + 4 * u, bk(c, { tall: 2.8, sq: 2.4 }) * u, pal.muted, { name: `Role ${i + 1}`, align: 'center', lines: 2 }), E('fade', 1000 + i * 200));
  });
  tb(c, { date: k.date, time: k.time, place: k.place, cta: k.cta }, { x: 8 * u, w: W - 16 * u, y0: sy + D + bk(c, { tall: 18, sq: 15 }) * u, y1: H - 7 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc, head: KF.viet(), hs: 6, t0: 1600, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7500);
}
void ([radial, hole, rrect, F, lt, dk, shift, eggHalf, tulip] as unknown[]);
