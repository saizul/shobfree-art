/**
 * W5-K festival layouts (1:1 posts, 9:16 stories): Lunar New Year (hanging lanterns, blossom branch + seal stamp,
 * red packet, curl clouds + moon gate), Diwali (diya row, rangoli, string lights, marigold arch, festival photo),
 * Holi (colour splashes, powder bowls, halftone colour dots, party poster). Respectful: lights, patterns, flowers,
 * colours only (no deities, no zodiac). Static by default; animated when labels.anim = '1'.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, F, SF, KF, on, mix, alpha, grad, radial, pp, ellPts, disc, hole, rrect, dk, lt, lc, lab, parts, ak, bk, fin, hf, sf, tb, ft, st,
  lantern, blossomBranch, packet, coinD, curlCloud, diya, rangoli, splat, bowl, sparkles, sparkAt, burst, bulb, wirePts, thick, rectP, shift, type Pt,
} from './w5k-kit.ts';
import { pointArch } from './w5e-kit.ts';

const RED = '#b91c1c', GOLD = '#f2c14e';

/* ============================== LUNAR NEW YEAR ============================== */

/** Hanging red lanterns on cords at staggered heights; gold greeting below. */
export function k5LnyLanterns(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const bg = lc(k, 'bg', pal.dark ? pal.bg : RED);
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.2), 0.5, 0.3, 1));
  const gold = lc(k, 'gold', GOLD), lan = lc(k, 'lantern', '#e0312b');
  const n = bk(c, { tall: 3, sq: 4 });
  const lw = bk(c, { tall: 22, sq: 15 }) * u;
  for (let i = 0; i < n; i++) {
    const x = (W / (n + 1)) * (i + 1) - lw / 2;
    const drop = (i % 2 ? 0.1 : 0.02) * H + bk(c, { tall: 4, sq: 0 }) * u;
    const lh = lw * 1.7, L = lantern(lw, lh);
    const g = [
      c.path(x + lw / 2 - 0.3 * u, 0, 0.6 * u, drop, pp(rectP(0, 0, 0.6 * u, drop)), gold, `Cord ${i + 1}`),
      c.path(x, drop, lw, lh, L.hook, gold, `Lantern hook ${i + 1}`),
      c.path(x, drop, lw, lh, L.body, lan, `Lantern ${i + 1}`),
      c.path(x, drop, lw, lh, L.ribs, dk(lan, 0.25), `Lantern ribs ${i + 1}`),
      c.path(x, drop, lw, lh, L.caps, gold, `Lantern caps ${i + 1}`),
      c.path(x, drop, lw, lh, L.tassel, gold, `Lantern tassel ${i + 1}`),
    ];
    an(g, E('drop', i * 200, 900), LP('wobble', 3000 + i * 400));
  }
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 14, 1 * u, 2.4 * u), alpha(gold, 0.6), 'Sparkles'), E('fade', 900), LP('neon', 2600));
  const top = bk(c, { tall: H * 0.42, sq: H * 0.46 });
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: top, y1: H - 8 * u, anchor: 'middle', ink: '#fff7e6', muted: '#fde7c2', acc: gold, head: hf(k, KF.cinzel9), hs: bk(c, { tall: 11, sq: 8.6 }), h2: sf(k, SF.playI), h2s: bk(c, { tall: 7, sq: 5.6 }), kf: SF.montL(), t0: 1000, ctaBg: gold, ctaFg: dk(bg, 0.2) });
  void a;
  fin(c, k, 7500);
}

/** Plum-blossom branch across the corner, red seal stamp with a short word, calm copy. */
export function k5LnyBlossom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(lc(k, 'paper', '#fbf4e6'));
  const ink = lc(k, 'ink', '#2b1d16'), red = lc(k, 'red', RED);
  const bw = bk(c, { tall: W, sq: W * 0.9 }), bh = bk(c, { tall: H * 0.32, sq: H * 0.46 });
  const bb = blossomBranch(bw, bh, c.r, 8);
  const bx = W - bw, by = 0;
  an(c.path(bx, by, bw, bh, bb.branch, '#4a3226', 'Branch'), E('wipe', 0, 1000));
  an(c.path(bx, by, bw, bh, bb.petals, lc(k, 'petal', '#f28ba8'), 'Blossoms'), E('pop', 600, 700), LP('breathe', 3400));
  an(c.path(bx, by, bw, bh, bb.centres, '#c2410c', 'Blossom centres'), E('pop', 700, 700));
  let falling = '';
  for (let i = 0; i < 9; i++) { const x = c.r() * W, y = bh + c.r() * (H - bh) * 0.7, r = (0.5 + c.r() * 0.6) * u; falling += disc(x, y, r, 10); }
  an(c.path(0, 0, W, H, falling, alpha(lc(k, 'petal', '#f28ba8'), 0.6), 'Falling petals'), E('drop', 900, 1200));
  const S = bk(c, { tall: 16, sq: 13 }) * u;
  const sx = a === 'sq' ? 8 * u : W - S - 8 * u, sy = H - S - 8 * u;
  an(c.rect(sx, sy, S, S, red, 'Seal stamp', { radius: 1 * u, rot: -4 }), E('stomp', 1500));
  const sw = T(c, lab(k, 'seal', 'Spring'), sx + S * 0.08, sy, S * 0.84, S * 0.3, '#fff5ef', { name: 'Seal word', face: KF.cinzel9(), align: 'center', lines: 1, extra: { rot: -4 } });
  sw.y = sy + (S - sw.h) / 2;
  an(sw, E('stomp', 1500));
  tb(c, k, { x: 9 * u, w: a === 'sq' ? W * 0.62 : W - 18 * u, y0: bh + 2 * u, y1: sy - 3 * u, align: 'left', anchor: 'middle', ink, muted: mix(ink, '#fbf4e6', 0.3), acc: red, head: hf(k, KF.alegreya), hs: bk(c, { tall: 12, sq: 9 }), h2: sf(k, KF.alegreyaI), h2s: bk(c, { tall: 7, sq: 5.6 }), kf: SF.ralewayL(), t0: 1000 });
  void pal;
  fin(c, k, 7500);
}

/** Red gift packet with a gold coin seal, curl clouds, greeting + wishes. */
export function k5LnyPacket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const bg = lc(k, 'bg', '#fff1e0');
  c.bg(bg);
  const red = lc(k, 'red', RED), gold = lc(k, 'gold', '#d4a017');
  const cw = bk(c, { tall: 40, sq: 30 }) * u, cht = cw * 0.4;
  an(c.path(4 * u, bk(c, { tall: 8, sq: 6 }) * u, cw, cht, curlCloud(cw, cht, Math.max(2, 0.7 * u)), alpha(gold, 0.8), 'Cloud left'), E('pan', 0, 900));
  an(c.path(W - cw - 4 * u, bk(c, { tall: H * 0.36, sq: H * 0.62 }), cw, cht, curlCloud(cw, cht, Math.max(2, 0.7 * u)), alpha(gold, 0.8), 'Cloud right'), E('pan-right', 200, 900));
  const pw = bk(c, { tall: 46, sq: 34 }) * u, ph = pw * 1.45;
  const px = a === 'sq' ? W * 0.58 : (W - pw) / 2, py = a === 'sq' ? (H - ph) / 2 : H * 0.14;
  const P = packet(pw, ph);
  an(c.path(px + 1.2 * u, py + 1.6 * u, pw, ph, P.body, alpha('#000000', 0.15), 'Packet shadow', { rot: 4 }), E('rise', 300, 800), LP('hop', 3000));
  an(c.path(px, py, pw, ph, P.body, red, 'Red packet', { rot: 4 }), E('rise', 300, 800), LP('hop', 3000));
  an(c.path(px, py, pw, ph, P.flap, dk(red, 0.15), 'Packet flap', { rot: 4 }), E('rise', 300, 800), LP('hop', 3000));
  an(c.path(px, py, pw, ph, P.seal, gold, 'Packet seal', { rot: 4 }), E('rise', 300, 800), LP('hop', 3000));
  const cs = pw * 0.36;
  an(c.path(px + (pw - cs) / 2, py + ph * 0.56, cs, cs, coinD(cs), gold, 'Coin', { rot: 4 }), E('pop', 900), LP('hop', 3000));
  const x0 = 8 * u, w = a === 'sq' ? px - 14 * u : W - 16 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : py + ph + 4 * u, y1: H - 7 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: lc(k, 'ink', '#4a0d0d'), muted: '#6b2a1a', acc: on(red, bg, 4.6), head: hf(k, KF.cinzel9), hs: bk(c, { tall: 10, sq: 8 }), h2: sf(k, SF.playI), h2s: bk(c, { tall: 7, sq: 5.6 }), kf: SF.montL(), t0: 1100, ctaBg: red, ctaFg: '#fff7e6' });
  void pal;
  fin(c, k, 7500);
}

/** Round moon-gate window with curl clouds on deep red/teal; greeting inside the circle. */
export function k5LnyGate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#7f1010');
  c.bg(bg);
  const gold = lc(k, 'gold', GOLD);
  const cw = W * 0.5, chh = cw * 0.4, t = Math.max(2, 0.6 * u);
  let clouds = '';
  const spots: Pt[] = [[-cw * 0.2, H * 0.04], [W - cw * 0.8, H * 0.1], [-cw * 0.3, H - chh * 1.4], [W - cw * 0.7, H - chh * 1.2]];
  for (const [x, y] of spots) clouds += shift(curlCloud(cw, chh, t), x, y);
  an(c.path(0, 0, W, H, clouds, alpha(gold, 0.35), 'Curl clouds'), E('fade', 0, 900), LP('breathe', 4000));
  const D = bk(c, { tall: W * 0.86, sq: H * 0.78 });
  const cx = W / 2, cy = H / 2;
  an(c.circle(cx, cy, D / 2 + 1.6 * u, gold, 'Gate ring'), E('pop', 200, 800));
  an(c.circle(cx, cy, D / 2, lc(k, 'inside', '#fff5e4'), 'Moon gate'), E('pop', 300, 800));
  let lat = '';
  const n = 16;
  for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI * 2; lat += pp([[cx + Math.cos(a0) * D * 0.47, cy + Math.sin(a0) * D * 0.47], [cx + Math.cos(a0 + 0.08) * D * 0.5, cy + Math.sin(a0 + 0.08) * D * 0.5], [cx + Math.cos(a0 + 0.16) * D * 0.47, cy + Math.sin(a0 + 0.16) * D * 0.47]]); }
  an(c.path(0, 0, W, H, lat, alpha(bg, 0.7), 'Gate lattice'), E('fade', 600), LP('spin', 30000));
  const r = D * 0.36;
  tb(c, k, { x: cx - r, w: 2 * r, y0: cy - r * 0.95, y1: cy + r * 0.95, anchor: 'middle', ink: lc(k, 'ink', '#4a0d0d'), muted: '#6b2a1a', acc: on(bg, '#fff5e4', 4.6), head: hf(k, KF.cinzel9), hs: bk(c, { tall: 10, sq: 8 }), h2: sf(k, SF.playI), h2s: bk(c, { tall: 7, sq: 5.6 }), kf: SF.montL(), t0: 900, scale: bk(c, { tall: 1.1, sq: 0.95 }) });
  fin(c, k, 7500);
}

/* ============================== DIWALI ============================== */

/** Row of clay lamps glowing along the bottom on a deep night colour; warm greeting above. */
export function k5DiyaRow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#2a0f3d');
  c.bg(grad(180, bg, dk(bg, 0.25)));
  const gold = lc(k, 'gold', '#ffc94d');
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, c.r, 18, 0.8 * u, 2.2 * u), alpha(gold, 0.55), 'Sparkles'), E('fade', 0), LP('neon', 2400));
  const n = bk(c, { tall: 3, sq: 4 });
  const dw = (W - 12 * u) / n * 0.82, dh = dw * 0.8;
  const y = H - dh - bk(c, { tall: 12, sq: 8 }) * u;
  const clay = lc(k, 'clay', '#c2562b');
  for (let i = 0; i < n; i++) {
    const x = 6 * u + i * ((W - 12 * u) / n) + ((W - 12 * u) / n - dw) / 2;
    const D = diya(dw, dh);
    an(c.ellipse(x + dw * 0.5, y - dh * 0.2, dw * 0.66, dh * 0.8, radial(alpha(gold, 0.45), alpha(gold, 0)), `Glow ${i + 1}`), E('fade', 400 + i * 200), LP('breathe', 1800 + i * 200));
    an([c.path(x, y, dw, dh, D.lamp, clay, `Diya ${i + 1}`), c.path(x, y, dw, dh, D.rim, dk(clay, 0.25), `Diya rim ${i + 1}`)], E('rise', 200 + i * 150, 700));
    an([c.path(x, y, dw, dh, D.flame, '#ff9f1c', `Flame ${i + 1}`), c.path(x, y, dw, dh, D.core, '#fff1b8', `Flame core ${i + 1}`)], E('neon', 700 + i * 150, 700), LP('pulse', 900 + i * 100));
  }
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: 8 * u, y1: y - dh * 0.5, anchor: 'middle', ink: '#fff7e8', muted: '#f3dfc4', acc: gold, head: hf(k, SF.yeseva), hs: bk(c, { tall: 13, sq: 9.6 }), h2: sf(k, SF.allura), h2s: bk(c, { tall: 11, sq: 8 }), kf: SF.montL(), t0: 1200, ctaBg: gold, ctaFg: '#2a0f3d' });
  fin(c, k, 7500);
}

/** Big radial rangoli pattern (petal rings + dots) with greeting around it. */
export function k5Rangoli(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const S = bk(c, { tall: W * 0.86, sq: H * 0.64 });
  const x = a === 'sq' ? W - S * 0.82 : (W - S) / 2, y = a === 'sq' ? (H - S) / 2 : H * 0.07;
  const cols = (lab(k, 'colors', '') ? lab(k, 'colors', '').split(',') : [pal.accent, pal.accent2, lc(k, 'c3', '#e11d74'), lc(k, 'c4', '#0f766e'), lc(k, 'c5', '#f59e0b')]);
  const R = rangoli(S, 12, 3);
  R.forEach((d, i) => an(c.path(x, y, S, S, d, cols[i % cols.length]!, `Rangoli ring ${i + 1}`), E('pop', 200 + i * 220, 700), i < 3 ? LP('spin', 30000 + i * 6000) : undefined));
  const x0 = 8 * u, w = a === 'sq' ? x - 12 * u + S * 0.1 : W - 16 * u;
  tb(c, k, { x: x0, w: a === 'sq' ? W * 0.44 : w, y0: a === 'sq' ? 8 * u : y + S + 3 * u, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), bg: pal.bg, head: hf(k, SF.yeseva), hs: bk(c, { tall: 12, sq: 8.6 }), h2: sf(k, SF.alex), h2s: bk(c, { tall: 10, sq: 7.6 }), kf: SF.montL(), t0: 1200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7500);
}

/** Two strings of warm bulbs swagged across the top, glow, "festival of lights" copy. */
export function k5DiwaliLights(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#14213d');
  c.bg(radial(lt(bg, 0.1), dk(bg, 0.25), 0.5, 0.25, 1));
  const cols = [lc(k, 'b1', '#ffd166'), lc(k, 'b2', '#ff8fab'), lc(k, 'b3', '#ff9f1c'), lc(k, 'b4', '#9bf6ff')];
  const rows = bk(c, { tall: 3, sq: 2 });
  for (let r = 0; r < rows; r++) {
    const y0 = (r * bk(c, { tall: 13, sq: 15 }) + 3) * u, sag = bk(c, { tall: 8, sq: 8 }) * u;
    const pts = wirePts(W + 4 * u, sag, 40).map(([x, y]) => [x - 2 * u, y + y0] as Pt);
    an(c.path(0, 0, W, H, thick(pts, Math.max(1.5, 0.22 * u), false), alpha('#ffffff', 0.4), `Wire ${r + 1}`), E('wipe', r * 250, 800));
    const nb = 9;
    const groups: string[] = ['', '', '', ''];
    for (let i = 0; i < nb; i++) { const p = pts[Math.round(((i + 0.5) / nb) * 40)]!; groups[(i + r) % 4] += bulb(p[0], p[1], bk(c, { tall: 4.4, sq: 4 }) * u, (i % 2 ? 0.15 : -0.15)); }
    groups.forEach((d, gi) => d && an(c.path(0, 0, W, H, d, cols[gi]!, `Bulbs ${r + 1}-${gi + 1}`), E('fade', 500 + r * 250 + gi * 100), LP('neon', 1600 + gi * 300)));
  }
  const top = (rows * bk(c, { tall: 13, sq: 15 }) + 8) * u;
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: top, y1: H - 8 * u, anchor: 'middle', ink: '#fffaf0', muted: '#e6e1f0', acc: cols[0]!, head: hf(k, SF.cinzel), hs: bk(c, { tall: 11, sq: 8.6 }), h2: sf(k, SF.parisienne), h2s: bk(c, { tall: 10, sq: 7.6 }), kf: SF.montL(), t0: 1300, ctaBg: cols[0]!, ctaFg: '#14213d' });
  ft(c, k, 8 * u, W - 16 * u, H - 5.5 * u, 2.5 * u, '#e6e1f0');
  fin(c, k, 7500);
}

/** Pointed arch framed by a marigold garland; festive offer / greeting inside. */
export function k5DiwaliArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lc(k, 'bg', pal.accent));
  const m = bk(c, { tall: 8, sq: 7 }) * u;
  const aw = W - 2 * m, ah = H - 2 * m;
  const inside = lc(k, 'inside', pal.surface);
  an(c.path(m, m, aw, ah, pointArch(aw, ah, 0, 0.4), inside, 'Arch panel'), E('rise', 0, 800));
  const mg = lc(k, 'marigold', '#f59e0b'), mg2 = lc(k, 'marigold2', '#ea580c');
  let g1 = '', g2 = '';
  const n = 14;
  for (let i = 0; i < n; i++) { const t = i / (n - 1), x = m + t * aw, y = m + Math.sin(t * Math.PI) * 9 * u; const d = disc(x, y, 2.4 * u, 16); if (i % 2) g1 += d; else g2 += d; }
  for (let side = 0; side < 2; side++) for (let i = 0; i < 7; i++) { const x = side ? W - m : m, y = m + 6 * u + i * 5 * u; const d = disc(x, y, 2 * u, 14); if (i % 2) g1 += d; else g2 += d; }
  an(c.path(0, 0, W, H, g1, mg, 'Marigolds'), E('drop', 300, 800), LP('wobble', 3400));
  an(c.path(0, 0, W, H, g2, mg2, 'Marigolds 2'), E('drop', 400, 800), LP('wobble', 3400));
  const leaf = lc(k, 'leaf', '#3f7d3a');
  let lv = '';
  for (let i = 0; i < 6; i++) { const x = m + aw * (0.2 + i * 0.12); lv += pp([[x, m + 10 * u], [x + 1.2 * u, m + 14 * u], [x, m + 17 * u], [x - 1.2 * u, m + 14 * u]]); }
  an(c.path(0, 0, W, H, lv, leaf, 'Mango leaves'), E('drop', 500, 700), LP('wobble', 3400));
  const D = diya(bk(c, { tall: 22, sq: 16 }) * u, bk(c, { tall: 18, sq: 13 }) * u);
  const dw = bk(c, { tall: 22, sq: 16 }) * u, dh = bk(c, { tall: 18, sq: 13 }) * u;
  const dx = (W - dw) / 2, dy = H - m - dh - 4 * u;
  an([c.path(dx, dy, dw, dh, D.lamp, '#c2562b', 'Diya'), c.path(dx, dy, dw, dh, D.rim, '#8a3a1c', 'Diya rim')], E('rise', 800));
  an([c.path(dx, dy, dw, dh, D.flame, '#ff9f1c', 'Flame'), c.path(dx, dy, dw, dh, D.core, '#fff1b8', 'Flame core')], E('neon', 1000), LP('pulse', 900));
  tb(c, k, { x: m + aw * 0.16, w: aw * 0.68, y0: m + ah * 0.22, y1: dy - 3 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, inside, 4.6), head: hf(k, SF.yeseva), hs: bk(c, { tall: 11, sq: 8 }), h2: sf(k, SF.alex), h2s: bk(c, { tall: 9, sq: 6.6 }), kf: SF.montL(), t0: 1100, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.15, sq: 0.95 }) });
  fin(c, k, 7500);
}

/** Full-bleed CC0 festival-lights photo under a warm scrim, sparkles, greeting card. */
export function k5DiwaliPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg('#1a0d05');
  const ph = c.photoBg(0, 0, W, H, lab(k, 'photo', 'festival-01'));
  if (ph) an(ph, E('fade', 0, 900));
  an(c.rect(0, 0, W, H, grad(180, alpha('#1a0d05', 0.2), alpha('#1a0d05', 0.88)), 'Scrim'), E('fade', 0));
  const gold = lc(k, 'gold', '#ffc94d');
  an(c.path(0, 0, W, H * 0.5, sparkles(W, H * 0.5, c.r, 14, 1 * u, 2.6 * u), alpha(gold, 0.75), 'Sparkles'), E('fade', 600), LP('neon', 2200));
  const y0 = bk(c, { tall: H * 0.5, sq: H * 0.42 });
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: a === 'sq' ? 'bottom' : 'middle', ink: '#fffaf0', muted: '#f3e3cc', acc: gold, head: hf(k, SF.cinzel), hs: bk(c, { tall: 12, sq: 9 }), h2: sf(k, SF.alex), h2s: bk(c, { tall: 10, sq: 7.4 }), kf: SF.montL(), t0: 900, ctaBg: gold, ctaFg: '#1a0d05' });
  void pal;
  fin(c, k, 7500);
}

/* ============================== HOLI ============================== */
const holiCols = (k: Copy) => (lab(k, 'colors', '') ? lab(k, 'colors', '').split(',') : ['#ec4899', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#f97316']);

/** Overlapping colour-powder splashes behind a white headline card. */
export function k5HoliSplash(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lc(k, 'bg', '#fffaf3'));
  const cols = holiCols(k);
  const spots: [number, number, number][] = [[0.0, 0.0, 0.7], [0.5, -0.05, 0.6], [0.6, 0.55, 0.65], [-0.1, 0.55, 0.6], [0.25, 0.25, 0.55], [0.7, 0.2, 0.45]];
  spots.forEach(([fx, fy, fs], i) => {
    const s = Math.max(W, H) * fs * bk(c, { tall: 0.7, sq: 1 });
    const x = fx * W, y = fy * H;
    an(c.path(x, y, s, s, splat(s, s, c.r, 12), alpha(cols[i % cols.length]!, 0.85), `Colour splash ${i + 1}`), E('pop', i * 160, 700), LP('breathe', 3000 + i * 300));
  });
  const cw = W - bk(c, { tall: 16, sq: 20 }) * u, ch = bk(c, { tall: H * 0.42, sq: H * 0.56 });
  const cx = (W - cw) / 2, cy = (H - ch) / 2;
  an(c.rect(cx, cy, cw, ch, '#ffffff', 'Greeting card', { radius: 4 * u, shadow: { c: alpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } }), E('pop', 900, 700));
  tb(c, k, { x: cx + 5 * u, w: cw - 10 * u, y0: cy + 5 * u, y1: cy + ch - 5 * u, anchor: 'middle', ink: '#1f1235', muted: '#4a3a5c', acc: on(cols[0]!, '#ffffff', 4.6), head: hf(k, KF.bangers), hs: bk(c, { tall: 15, sq: 12 }), h2: sf(k, SF.pacifico), h2s: bk(c, { tall: 7, sq: 5.6 }), t0: 1200, ctaBg: '#1f1235', ctaFg: '#ffffff' });
  void pal;
  fin(c, k, 7000);
}

/** Row of bowls heaped with coloured powder; greeting above. */
export function k5HoliBowls(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = holiCols(k);
  const n = bk(c, { tall: 3, sq: 4 });
  const bw = (W - 12 * u) / n * 0.86, bh = bw * 0.62;
  const y = H - bh - bk(c, { tall: 14, sq: 9 }) * u;
  an(c.rect(0, y + bh * 0.85, W, H - y, lc(k, 'floor', pal.bg2), 'Table'), E('fade', 0));
  for (let i = 0; i < n; i++) {
    const x = 6 * u + i * ((W - 12 * u) / n) + ((W - 12 * u) / n - bw) / 2;
    const B = bowl(bw, bh);
    const col = cols[i % cols.length]!;
    an(c.path(x - bw * 0.2, y - bh * 0.9, bw * 1.4, bh * 1.2, splat(bw * 1.4, bh * 1.2, c.r, 10), alpha(col, 0.35), `Puff ${i + 1}`), E('pop', 900 + i * 150), LP('breathe', 2400 + i * 300));
    an(c.path(x, y, bw, bh, B.mound, col, `Powder ${i + 1}`), E('rise', 300 + i * 150, 600));
    an(c.path(x, y, bw, bh, B.bowl, lc(k, 'bowl', '#a0522d'), `Bowl ${i + 1}`), E('rise', 200 + i * 150, 600));
  }
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: 8 * u, y1: y - bh - 2 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(cols[0]!, pal.bg, 3.2), bg: pal.bg, head: hf(k, KF.bangers), hs: bk(c, { tall: 16, sq: 12 }), h2: sf(k, SF.kaushan), h2s: bk(c, { tall: 8, sq: 6 }), t0: 1200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** Halftone colour-dot field (dots grow toward one corner in several colours) with big stacked type. */
export function k5HoliDots(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(lc(k, 'bg', '#1d1030'));
  const cols = holiCols(k);
  const step = bk(c, { tall: 6.5, sq: 6 }) * u;
  const groups = cols.map(() => '');
  for (let x = step / 2; x < W; x += step)
    for (let y = step / 2; y < H; y += step) {
      const t = Math.hypot(W - x, y) / Math.hypot(W, H);
      const r = step * 0.46 * Math.max(0, 1 - t * 1.6);
      if (r < 0.25 * u) continue;
      const gi = Math.floor(((x / W) * 2 + (y / H) * 3) % cols.length);
      groups[gi] += disc(x, y, r, 12);
    }
  groups.forEach((d, i) => d && an(c.path(0, 0, W, H, d, cols[i]!, `Dots ${i + 1}`), E('fade', i * 150, 700), LP('breathe', 2600 + i * 200)));
  const words = parts(lab(k, 'stack', 'Happy|Holi'));
  const res = st(c, 8 * u, W - 16 * u, bk(c, { tall: H * 0.36, sq: H * 0.3 }), H - 8 * u, [
    ...words.map((w, i) => ({ s: w, size: bk(c, { tall: 26, sq: 20 }) * u, color: i % 2 ? cols[1]! : '#ffffff', face: hf(k, KF.bangers), name: `Word ${i + 1}`, lines: 1, gap: 0, fx: 'stomp', upper: true })),
    { s: k.sub, size: bk(c, { tall: 4.4, sq: 3.6 }) * u, color: '#f1e9ff', name: 'Body', lines: 3, gap: 3, fx: 'fade' },
    { s: k.note, size: bk(c, { tall: 3.4, sq: 3 }) * u, color: '#d9cdea', role: 'label', name: 'Note', lines: 2, gap: 2, fx: 'fade' },
  ], { align: 'left', anchor: a === 'sq' ? 'bottom' : 'middle', t0: 800, step: 250 });
  void res; void pal;
  fin(c, k, 7000);
}

/** Holi party poster: splash-filled ticket band with date/time/venue, line-up chips. */
export function k5HoliParty(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const bg = lc(k, 'bg', '#fff7ed');
  c.bg(bg);
  const cols = holiCols(k);
  for (let i = 0; i < 4; i++) { const s = W * (0.5 + c.r() * 0.3), x = (i % 2 ? W - s * 0.6 : -s * 0.4), y = (i < 2 ? -s * 0.4 : H - s * 0.6); an(c.path(x, y, s, s, splat(s, s, c.r, 12), alpha(cols[i]!, 0.9), `Corner splash ${i + 1}`), E('pop', i * 150, 700), LP('breathe', 3000 + i * 300)); }
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 10 * u, w: W - 20 * u, y0: bk(c, { tall: H * 0.16, sq: H * 0.16 }), y1: bk(c, { tall: H * 0.5, sq: H * 0.52 }), anchor: 'middle', ink: '#1f1235', muted: '#4a3a5c', acc: on(cols[4]!, bg, 4.6), head: hf(k, KF.bangers), hs: bk(c, { tall: 17, sq: 12 }), h2: sf(k, SF.pacifico), h2s: bk(c, { tall: 7, sq: 5.4 }), t0: 600 });
  const bh = bk(c, { tall: 16, sq: 14 }) * u, by = head.bottom + 3 * u, bw = W - 20 * u;
  an(c.rect(10 * u, by, bw, bh, '#1f1235', 'Ticket band', { radius: 2 * u }), E('wipe', 1200, 700));
  const dt = [k.date, k.time].filter(Boolean).join('  ·  ');
  const t1 = T(c, dt, 13 * u, by + bh * 0.16, bw - 6 * u, bh * 0.3, '#ffffff', { name: 'Date and time', role: 'label', align: 'center', lines: 1 });
  const t2 = T(c, k.place, 13 * u, t1.y + t1.h + bh * 0.06, bw - 6 * u, bh * 0.24, cols[1]!, { name: 'Venue', align: 'center', lines: 1 });
  an([t1, t2], E('fade', 1400));
  const chips = k.items ?? [];
  if (chips.length) {
    const cs = bk(c, { tall: 3.2, sq: 2.8 }) * u;
    let x = 10 * u, y = by + bh + 3 * u;
    const objs: Obj[] = [];
    chips.forEach((ch, i) => {
      const t = T(c, ch, 0, 0, W, cs, '#1f1235', { name: `Chip ${i + 1}`, role: 'label', lines: 1 });
      c.hug(t);
      const w = t.w + cs * 1.6;
      if (x + w > W - 10 * u) { x = 10 * u; y += cs * 2.6; }
      const r = c.rect(x, y, w, cs * 2, alpha(cols[i % cols.length]!, 0.35), `Chip bg ${i + 1}`, { radius: cs });
      c.front(t); t.x = x + cs * 0.8; t.y = y + (cs * 2 - t.h) / 2;
      objs.push(r, t);
      x += w + 1.6 * u;
    });
    an(objs, E('pop', 1600));
  }
  if (k.cta) tb(c, { cta: k.cta, note: k.note }, { x: 10 * u, w: W - 20 * u, y0: H - bk(c, { tall: 20, sq: 13 }) * u, y1: H - 6 * u, anchor: 'middle', ink: '#1f1235', muted: '#4a3a5c', acc: '#1f1235', head: KF.bangers(), hs: 6, t0: 1900, ctaBg: '#1f1235', ctaFg: '#ffffff' });
  void a; void pal;
  fin(c, k, 7500);
}
void ([F, mix, ellPts, hole, rrect, sparkAt, burst, rectP] as unknown[]);
