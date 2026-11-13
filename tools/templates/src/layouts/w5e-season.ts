/**
 * W5-E animated seasonal greetings: Christmas, New Year, Eid (1:1 posts + 9:16 stories). No characters; Eid designs
 * use crescents, stars, arches and geometric patterns (no lamps, candles or diyas).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, LP, done, T, SF, lf, inv, asp, by, on, mix, alpha, grad, radial, pp, ellPts, disc, hole, sparkles, sparkAt, dots, rays,
  ringD, lab, parts, dk, lt, lc, globe, windowFrame, burst, wirePts, bulb, bubbles, crescent, star8, star8Field, pointArch, rectP, thick, checkD, type Pt,
} from './w5e-kit.ts';
import { ornament, firTree, holly, wreathRing, snowD, flake, flute, hillsD, house, greens } from './w4d-kit.ts';

const hf = (k: Copy, d: () => Face) => lf(k, 'hf', d);
const sf = (k: Copy, d: () => Face) => lf(k, 'sf', d);
function gb(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { ink: string; muted: string; acc: string; head: Face; hs: number; h2?: Face; h2s?: number; t0?: number; align?: 'left' | 'center' | 'right'; kf?: Face }) {
  return inv(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub, note: k.note }, { x, w, y0, y1, ink: o.ink, muted: o.muted, acc: o.acc, head: o.head, hs: o.hs * 1.2, h2: o.h2, h2s: o.h2s ? o.h2s * 1.15 : undefined, align: o.align, t0: o.t0, kf: o.kf, noCta: true, scale: 1.2 });
}
const sq = (c: Ctx) => asp(c) === 'sq';

/* ============================== CHRISTMAS ============================== */

/** Snow globe with a little fir and house inside; snow settles, glass shines; greeting below / beside. */
export function x5Globe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(grad(180, bg, pal.bg2));
  an(c.path(0, 0, W, H, snowD(W, H, c.r, 60, 0.9 * u), alpha(pal.dark ? '#ffffff' : pal.accent2, 0.5), 'Falling snow'), E('drop', 0, 1200), LP('hop', 3200));
  const s = sq(c);
  const gw = by(c, W * 0.66, W * 0.56, W * 0.44), gh = gw * 1.18, gx = s ? 6 * u : (W - gw) / 2, gy = s ? (H - gh) / 2 : by(c, H * 0.1, H * 0.06, 0);
  const g = globe(gw, gh);
  const inside = lc(k, 'inside', pal.dark ? '#1c2b4a' : '#d9ecf7');
  an(c.path(gx, gy, gw, gh, g.glass, inside, 'Globe glass'), E('pop', 200, 800));
  const gr = greens(true);
  const fw = gw * 0.34, fh = gw * 0.46;
  const [tree, trunk] = firTree(fw, fh, 3);
  an([c.path(gx + gw * 0.18, gy + gw * 0.38, fw, fh, tree, gr.leaf2, 'Fir'), c.path(gx + gw * 0.18, gy + gw * 0.38, fw, fh, trunk, '#6b4a2b', 'Fir trunk')], E('rise', 600));
  const hw = gw * 0.3, hh = gw * 0.3, hs = house(hw, hh);
  an([c.path(gx + gw * 0.5, gy + gw * 0.54, hw, hh, hs.walls, lc(k, 'house', '#c4401b'), 'House'), c.path(gx + gw * 0.5, gy + gw * 0.54, hw, hh, hs.roof, '#5b3a29', 'Roof'), c.path(gx + gw * 0.5, gy + gw * 0.54, hw, hh, hs.snow, '#ffffff', 'Roof snow'), c.path(gx + gw * 0.5, gy + gw * 0.54, hw, hh, hs.windows, '#ffd166', 'Windows')], E('rise', 750));
  an(c.ellipse(gx + gw * 0.08, gy + gw * 0.8, gw * 0.84, gw * 0.18, '#ffffff', 'Snow drift'), E('rise', 500));
  an(c.path(gx + gw * 0.1, gy + gw * 0.1, gw * 0.8, gw * 0.6, snowD(gw * 0.8, gw * 0.6, c.r, 26, 0.7 * u), '#ffffff', 'Globe snow'), E('drop', 900, 900), LP('hop', 2600));
  an(c.path(gx, gy, gw, gh, g.shine, alpha('#ffffff', 0.55), 'Glass shine'), E('fade', 1000));
  an(c.path(gx, gy, gw, gh, g.base, lc(k, 'base', pal.accent), 'Globe base'), E('rise', 300));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  if (s) gb(c, k, gx + gw + 5 * u, W - gx - gw - 11 * u, 8 * u, H - 8 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.yeseva), hs: 7, h2: sf(k, SF.alex), h2s: 7, t0: 1200, align: 'left' });
  else gb(c, k, 9 * u, W - 18 * u, gy + gh + 4 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.yeseva), hs: by(c, 9, 8, 7), h2: sf(k, SF.alex), h2s: by(c, 9, 8, 7), t0: 1200 });
  done(c, 7500);
}

/** Baubles hang on ribbons of different lengths from the top and swing; greeting under them. */
export function x5Baubles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 14, 0.8 * u, 2 * u), alpha(pal.dark ? '#ffffff' : pal.accent, 0.35), 'Sparkles'), E('fade', 0), LP('neon', 3200));
  const cols = [pal.accent, lc(k, 'b2', pal.accent2), lc(k, 'b3', '#c9a86a'), lt(pal.accent, 0.3)];
  const n = 5, lens = by(c, [30, 18, 38, 22, 28], [20, 12, 26, 15, 18], [18, 10, 22, 13, 16]);
  const S = by(c, 15, 13, 12) * u;
  let maxB = 0;
  for (let i = 0; i < n; i++) {
    const x = W * (0.12 + i * 0.19), L = lens[i]! * u;
    const o = ornament(S, S * 1.25);
    const col = cols[i % cols.length]!;
    const str = c.rect(x - 0.12 * u, 0, 0.24 * u, L, alpha(pal.ink, 0.35), `Ribbon ${i + 1}`);
    const bx = x - S / 2, by0 = L - S * 0.12;
    const parts2 = [str, c.path(bx, by0, S, S * 1.25, o.ball, col, `Bauble ${i + 1}`), c.path(bx, by0, S, S * 1.25, o.band, alpha('#ffffff', 0.55), `Bauble band ${i + 1}`), c.path(bx, by0, S, S * 1.25, o.cap, '#c9a86a', `Bauble cap ${i + 1}`)];
    an(parts2, E('drop', 100 + i * 180, 900), LP('wobble', 2600 + i * 300));
    maxB = Math.max(maxB, by0 + S * 1.25);
  }
  const acc = on(pal.accent, pal.bg, 3);
  gb(c, k, 9 * u, W - 18 * u, maxB + 4 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.play9), hs: by(c, 9, 8, 7), h2: sf(k, SF.parisienne), h2s: by(c, 9, 8, 7), t0: 1100 });
  done(c, 7500);
}

/** A string of lights across the top blinks in three colours; big two-tone type below. */
export function x5Lights(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0f2a22';
  c.bg(grad(180, bg, dk(bg, 0.25)));
  const rows = asp(c) === 'tall' ? 2 : 1;
  const bc = [lc(k, 'l1', '#ff5d5d'), lc(k, 'l2', '#ffd166'), lc(k, 'l3', '#7ee0a0')];
  for (let r = 0; r < rows; r++) {
    const y0 = (6 + r * 16) * u, sag = 7 * u;
    const wp = wirePts(W + 4 * u, sag);
    an(c.path(-2 * u, y0, W + 4 * u, sag + 1 * u, thick(wp, 0.3 * u, false), '#2b3b33', `Wire ${r + 1}`), E('wipe', r * 300, 800));
    const ds = ['', '', ''];
    const nb = 11;
    for (let i = 0; i < nb; i++) {
      const t = (i + 0.5) / nb, x = t * (W + 4 * u), y = Math.sin(t * Math.PI) * sag;
      ds[(i + r) % 3] += bulb(x, y, 3.4 * u, (i % 2 ? 0.25 : -0.25));
    }
    ds.forEach((d, j) => an(c.path(-2 * u, y0, W + 4 * u, sag + 5 * u, d, bc[j]!, `Bulbs ${r + 1}-${j + 1}`, { shadow: { c: alpha(bc[j]!, 0.8), x: 0, y: 0, blur: 1.6 * u } }), E('neon', 500 + r * 300 + j * 150, 900), LP('neon', 1400 + j * 500)));
  }
  const top = (rows * 16 + 6) * u;
  const ink = '#fbf6e9';
  const big = parts(lab(k, 'stack', 'Merry|Christmas'));
  let y = top + by(c, 8, 4, 2) * u;
  const HF = hf(k, SF.abril);
  big.forEach((wd, i) => {
    const t = T(c, wd, 7 * u, y, W - 14 * u, by(c, 19, 16, 14) * u, i ? bc[1]! : ink, { name: `Greeting ${i + 1}`, face: i ? sf(k, SF.alex) : HF, align: 'center', lines: 1 });
    an(t, E(i ? 'fade' : 'rise', 900 + i * 400, 900));
    y += t.h * (i ? 1 : 0.9);
  });
  gb(c, { sub: k.sub, note: k.note, kicker: k.kicker }, 9 * u, W - 18 * u, y + 2 * u, H - 6 * u, { ink, muted: '#d9e6dd', acc: bc[1]!, head: SF.jost(), hs: 4, t0: 1800 });
  done(c, 7500);
}

/** Wreath draws itself, bow pops at the bottom, greeting inside the ring. */
export function x5Wreath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, snowD(W, H, c.r, 40, 0.6 * u), alpha(pal.dark ? '#ffffff' : pal.accent2, 0.35), 'Snow'), E('fade', 0), LP('hop', 3600));
  const gr = greens(pal.dark);
  const R = Math.min(W * 0.4, by(c, H * 0.24, H * 0.3, H * 0.3)), cx = W / 2, cy = by(c, H * 0.36, H * 0.4, H * 0.42);
  an(c.path(cx - R * 1.25, cy - R * 1.25, R * 2.5, R * 2.5, wreathRing(R * 1.25, R * 1.25, R, 34, R * 0.3, R * 0.12), gr.leaf2, 'Wreath leaves dark'), E('wipe', 100, 1100));
  an(c.path(cx - R * 1.25, cy - R * 1.25, R * 2.5, R * 2.5, wreathRing(R * 1.25, R * 1.25, R * 0.94, 28, R * 0.24, R * 0.1), gr.leaf, 'Wreath leaves'), E('wipe', 300, 1100));
  let berries = '';
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; berries += disc(R * 1.25 + Math.cos(a) * R * 1.02, R * 1.25 + Math.sin(a) * R * 1.02, R * 0.05) + disc(R * 1.25 + Math.cos(a + 0.08) * R * 0.92, R * 1.25 + Math.sin(a + 0.08) * R * 0.92, R * 0.04); }
  an(c.path(cx - R * 1.25, cy - R * 1.25, R * 2.5, R * 2.5, berries, lc(k, 'berry', '#c81e1e'), 'Berries'), E('pop', 1000));
  const [hl, hb] = holly(R * 0.6, R * 0.5);
  an([c.path(cx - R * 0.3, cy + R * 0.72, R * 0.6, R * 0.5, hl, gr.leaf2, 'Holly'), c.path(cx - R * 0.3, cy + R * 0.72, R * 0.6, R * 0.5, hb, lc(k, 'berry', '#c81e1e'), 'Holly berries')], E('pop', 1200), LP('hop', 2400));
  const acc = on(pal.accent, pal.bg, 3);
  gb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, cx - R * 0.72, R * 1.44, cy - R * 0.62, cy + R * 0.62, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cinzel), hs: by(c, 6, 5.4, 5), h2: sf(k, SF.pinyon), h2s: by(c, 7, 6.4, 6), t0: 1300 });
  if (H - 5 * u - (cy + R * 1.28) > 9 * u) gb(c, { sub: k.sub, note: k.note }, 9 * u, W - 18 * u, cy + R * 1.28, H - 5 * u, { ink: pal.ink, muted: pal.muted, acc, head: SF.jost(), hs: 4, t0: 1900 });
  done(c, 7500);
}

/** Night window: four panes onto falling snow and firs, sill with a little sprig; greeting under the window. */
export function x5Window(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = lc(k, 'wall', pal.dark ? pal.bg : mix(pal.accent, '#ffffff', 0.85));
  c.bg(wall);
  const s = sq(c);
  const ww = by(c, W * 0.74, W * 0.62, W * 0.48), wh = ww * by(c, 1.15, 1, 1), wx = s ? 6 * u : (W - ww) / 2, wy = s ? (H - wh) / 2 - 2 * u : by(c, H * 0.08, H * 0.06, 0);
  const sky = lc(k, 'sky', '#14213d');
  an(c.rect(wx, wy, ww, wh, grad(180, sky, mix(sky, '#3d5a80', 0.6)), 'Night sky'), E('fade', 100, 800));
  an(c.circle(wx + ww * 0.75, wy + wh * 0.2, ww * 0.07, '#fdf0c4', 'Moon'), E('pop', 400), LP('breathe', 3000));
  an(c.path(wx, wy + wh * 0.62, ww, wh * 0.38, hillsD(ww, wh * 0.38, 0.4, 0.25), '#e8eef5', 'Snowy hills'), E('rise', 300));
  const gr = greens(true);
  [[0.1, 0.42, 0.24], [0.28, 0.5, 0.18], [0.62, 0.46, 0.22]].forEach(([fx, fy, fs], i) => {
    const fw = ww * fs!, fh = fw * 1.4;
    const [tr] = firTree(fw, fh, 3);
    an(c.path(wx + ww * fx!, wy + wh * fy!, fw, fh, tr, i % 2 ? gr.leaf : gr.leaf2, `Fir ${i + 1}`), E('rise', 500 + i * 150));
  });
  an(c.path(wx, wy, ww, wh, snowD(ww, wh * 0.7, c.r, 40, 0.7 * u), '#ffffff', 'Snowfall'), E('drop', 900, 1000), LP('hop', 2800));
  const fr = lc(k, 'frame', pal.dark ? '#d9cbb3' : '#ffffff');
  an(c.path(wx - 1.5 * u, wy - 1.5 * u, ww + 3 * u, wh + 3 * u, windowFrame(ww + 3 * u, wh + 3 * u, 2.2 * u), fr, 'Window frame', { shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 1.6 * u } }), E('fade', 0));
  an(c.rect(wx - 4 * u, wy + wh + 1.5 * u, ww + 8 * u, 2.4 * u, dk(fr, 0.08), 'Sill', { radius: 0.6 * u }), E('rise', 200));
  const [hl, hb] = holly(12 * u, 9 * u);
  an([c.path(wx + ww - 10 * u, wy + wh - 6 * u, 12 * u, 9 * u, hl, gr.leaf2, 'Sprig'), c.path(wx + ww - 10 * u, wy + wh - 6 * u, 12 * u, 9 * u, hb, '#c81e1e', 'Sprig berries')], E('pop', 1200));
  const ink = on(pal.ink, wall), acc = on(pal.accent, wall, 3);
  if (s) gb(c, k, wx + ww + 7 * u, W - wx - ww - 13 * u, 8 * u, H - 8 * u, { ink, muted: on(pal.muted, wall), acc, head: hf(k, SF.prata), hs: 7, h2: sf(k, SF.allura), h2s: 7, t0: 1300, align: 'left' });
  else gb(c, k, 9 * u, W - 18 * u, wy + wh + 7 * u, H - 6 * u, { ink, muted: on(pal.muted, wall), acc, head: hf(k, SF.prata), hs: by(c, 9, 8, 7), h2: sf(k, SF.allura), h2s: by(c, 9, 8, 7), t0: 1300 });
  done(c, 7500);
}

/* ============================== NEW YEAR ============================== */

/** Firework bursts pop across a night sky in sequence; year + greeting. */
export function n5Fireworks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = pal.dark ? pal.bg : '#0d1026';
  c.bg(grad(180, dk(sky, 0.2), lt(sky, 0.08)));
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, c.r, 20, 0.6 * u, 1.4 * u), alpha('#ffffff', 0.6), 'Stars'), E('fade', 0), LP('neon', 3000));
  const cols = [lc(k, 'f1', '#ffd166'), lc(k, 'f2', '#ff6b9a'), lc(k, 'f3', '#6ee7f9'), lc(k, 'f4', '#b8f27c')];
  const spots: [number, number, number][] = asp(c) === 'tall' ? [[0.25, 0.12, 15], [0.72, 0.08, 19], [0.55, 0.26, 12], [0.18, 0.32, 10]] : [[0.18, 0.12, 11], [0.8, 0.1, 13], [0.5, 0.06, 9], [0.62, 0.3, 7]];
  spots.forEach(([fx, fy, R], i) => {
    const r = R * u;
    an(c.path(W * fx - r, H * fy, 2 * r, 2 * r, burst(r, 14, 0.4 * u), cols[i]!, `Firework ${i + 1}`), E('pop', 100 + i * 350, 700), LP('neon', 1800 + i * 300));
    an(c.path(W * fx - r * 0.5, H * fy + r * 0.5, r, r, burst(r * 0.5, 8, 0.3 * u, 0.2), lt(cols[i]!, 0.5), `Firework core ${i + 1}`), E('pop', 300 + i * 350, 500));
  });
  const ink = '#ffffff', acc = cols[0]!;
  const yr = T(c, lab(k, 'year', '2027'), 6 * u, by(c, H * 0.42, H * 0.38, H * 0.36), W - 12 * u, by(c, 30, 24, 22) * u, acc, { name: 'Year', face: lf(k, 'nf', SF.bebas), align: 'center', lines: 1, extra: { shadow: { c: alpha(acc, 0.6), x: 0, y: 0, blur: 2 * u } } });
  an(yr, E('stomp', 1300, 600), LP('breathe', 2600));
  gb(c, k, 9 * u, W - 18 * u, yr.y + yr.h + 2 * u, H - 6 * u, { ink, muted: '#d6d8ef', acc, head: hf(k, SF.mont), hs: by(c, 8, 7, 6), h2: sf(k, SF.kaushan), h2s: by(c, 8, 7, 6), t0: 1700 });
  done(c, 7000);
}

/** Countdown: three short pages 3 · 2 · 1 then the greeting page (multi-page). */
export function n5Countdown(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#111827';
  const acc = lc(k, 'acc', pal.dark ? pal.accent : '#fbbf24');
  ['3', '2', '1'].forEach((n, i) => {
    if (i) c.newPage(`Count ${n}`, bg);
    c.bg(radial(lt(bg, 0.1), dk(bg, 0.2), 0.5, 0.5, 0.8));
    const R = by(c, 40, 36, 32) * u;
    an(c.path(W / 2 - R, H / 2 - R, 2 * R, 2 * R, ringD(2 * R, 0.8 * u), alpha(acc, 0.35), 'Ring'), E('fade', 0, 300));
    an(c.path(W / 2 - R, H / 2 - R, 2 * R, 2 * R, ringD(2 * R, 0.8 * u), acc, 'Ring sweep'), E('wipe', 100, 1200));
    const t = T(c, n, W / 2 - R, 0, 2 * R, R * 1.2, '#ffffff', { name: 'Number', face: lf(k, 'nf', SF.bebas), align: 'center', lines: 1 });
    t.y = H / 2 - t.h / 2;
    an(t, E('stomp', 0, 500));
    done(c, 1200, i ? { type: 'zoom', ms: 300 } : undefined);
  });
  c.newPage('Greeting', bg);
  c.bg(grad(180, dk(bg, 0.1), lt(bg, 0.06)));
  const cols = [acc, '#ff6b9a', '#6ee7f9'];
  cols.forEach((col, i) => an(c.path(0, 0, W, H, burstField(W, H, c.r, 3, 9 * u, 0.3 * u, i), col, `Bursts ${i + 1}`), E('pop', 100 + i * 250, 700), LP('neon', 2000 + i * 400)));
  const yr = T(c, lab(k, 'year', '2027'), 6 * u, by(c, H * 0.3, H * 0.26, H * 0.22), W - 12 * u, by(c, 28, 24, 22) * u, acc, { name: 'Year', face: lf(k, 'nf', SF.bebas), align: 'center', lines: 1 });
  an(yr, E('pop', 300, 700));
  gb(c, k, 9 * u, W - 18 * u, yr.y + yr.h + 2 * u, H - 6 * u, { ink: '#ffffff', muted: '#d6d8ef', acc, head: hf(k, SF.mont), hs: by(c, 8, 7, 6), h2: sf(k, SF.lobster), h2s: by(c, 8, 7, 6), t0: 900 });
  done(c, 6000, { type: 'zoom', ms: 500 });
}
const burstField = (w: number, h: number, r: () => number, n: number, R: number, t: number, seed: number) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * (w - 2 * R), y = (seed % 2 ? 0.55 : 0.02) * h + r() * h * 0.2;
    d += burst(R, 12, t).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + x) * 10) / 10} ${Math.round((Number(b) + y) * 10) / 10}`);
  }
  return d;
};

/** Old year → new year: last digit drops away and the new one stomps in (settled showing the new year). */
export function n5Flip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(165, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, dots(W, H, 14, Math.round(14 * H / W), 0.25 * u), alpha(pal.ink, 0.08), 'Dots'), E('fade', 0));
  const yr = lab(k, 'year', '2027');
  const old = String(Number(yr) - 1);
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  const n = yr.length, tw = Math.min(by(c, 20, 19, 17) * u, (W - 14 * u) / n - 1.6 * u), th = tw * 1.45, gap = 1.6 * u;
  const x0 = (W - (n * tw + (n - 1) * gap)) / 2, y0 = by(c, H * 0.24, H * 0.2, H * 0.2);
  const tile = pal.dark ? pal.surface : '#ffffff';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (tw + gap), last = i === n - 1 || old[i] !== yr[i];
    an(c.rect(x, y0, tw, th, last ? pal.accent : tile, `Tile ${i + 1}`, { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2 * u } }), E('rise', 100 + i * 120));
    an(c.rect(x, y0 + th / 2 - 0.15 * u, tw, 0.3 * u, alpha('#000000', 0.18), `Tile split ${i + 1}`), E('fade', 300 + i * 120));
    const ch = T(c, yr[i], x, 0, tw, th * 0.72, last ? pal.onAccent : on(pal.ink, tile), { name: `Digit ${i + 1}`, face: lf(k, 'nf', SF.anton), align: 'center', lines: 1 });
    ch.y = y0 + (th - ch.h) / 2;
    an(ch, last ? E('stomp', 1300, 600) : E('fade', 400 + i * 120));
    if (last) {
      const od = T(c, old[i], x, 0, tw, th * 0.36, alpha(pal.ink, 0.35), { name: 'Old digit', face: lf(k, 'nf', SF.anton), align: 'center', lines: 1 });
      od.y = Math.max(2 * u, y0 - od.h - 1.5 * u);
      an(od, E('drop', 400, 600));
      c.overlapOk.add(od.id);
    }
  }
  gb(c, k, 9 * u, W - 18 * u, y0 + th + 5 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.mont), hs: by(c, 8, 7, 6), h2: sf(k, SF.satisfy), h2s: by(c, 8, 7, 6), t0: 1600 });
  done(c, 7000);
}

/** Two champagne flutes tilt in and clink, bubbles rise, cheers type. */
export function n5Cheers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#1b1a2e';
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.25), 0.5, 0.3, 0.9));
  const gold = lc(k, 'gold', '#f2c94c');
  an(c.path(0, 0, W, H, bubbles(W, H, c.r, 26, 1.2 * u, 3.4 * u), alpha(gold, 0.45), 'Bubbles'), E('rise', 0, 1200), LP('hop', 3000));
  const fw = by(c, 30, 24, 19) * u, fh = fw * 2.2, cy = by(c, H * 0.1, H * 0.06, H * 0.05);
  const f1 = flute(fw, fh, 0.14), f2 = flute(fw, fh, -0.14);
  const glass = alpha('#ffffff', 0.8);
  an([c.path(W / 2 - fw * 0.92, cy, fw, fh, f1.glass, glass, 'Flute left'), c.path(W / 2 - fw * 0.92, cy, fw, fh, f1.liquid, gold, 'Champagne left'), c.path(W / 2 - fw * 0.92, cy, fw, fh, f1.bubbles, '#fff6d6', 'Bubbles left')], E('pan', 200, 900));
  an([c.path(W / 2 - fw * 0.08, cy, fw, fh, f2.glass, glass, 'Flute right'), c.path(W / 2 - fw * 0.08, cy, fw, fh, f2.liquid, gold, 'Champagne right'), c.path(W / 2 - fw * 0.08, cy, fw, fh, f2.bubbles, '#fff6d6', 'Bubbles right')], E('pan-right', 200, 900));
  an(c.path(W / 2 - 5 * u, cy - 2 * u, 10 * u, 10 * u, sparkAt(5 * u, 5 * u, 10 * u), gold, 'Clink sparkle'), E('pop', 1100), LP('pulse', 1200));
  gb(c, k, 9 * u, W - 18 * u, cy + fh + 3 * u, H - 6 * u, { ink: '#fff8ea', muted: '#e2dccc', acc: gold, head: hf(k, SF.play9), hs: by(c, 9, 8, 7), h2: sf(k, SF.alex), h2s: by(c, 9, 8, 7), t0: 1300 });
  done(c, 7000);
}

/** Resolution checklist: goals tick off one by one under the year. */
export function n5Goals(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 9 * u, acc = on(pal.accent, pal.bg, 3);
  const head = inv(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: M, w: W - 2 * M, y0: 6 * u, y1: by(c, H * 0.3, H * 0.34, H * 0.34), ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.mont), hs: by(c, 10, 9, 8), h2: sf(k, SF.kaushan), h2s: by(c, 8, 7, 6), align: 'left', noCta: true, t0: 200 });
  const goals = parts(lab(k, 'goals', 'Read 20 books|Learn to cook three new dishes|Call Grandma every Sunday|Walk 8,000 steps a day'));
  let y = head.bottom + by(c, 6, 4, 3) * u;
  const bs = by(c, 9, 6.4, 7) * u;
  const ystart = y, before = new Set(c.objs);
  goals.forEach((g, i) => {
    const bx = c.rect(M, y, bs, bs, { t: 'none' }, `Box ${i + 1}`, { radius: 1 * u, stroke: { c: pal.ink, w: 0.35 * u } });
    const ck = c.path(M + bs * 0.1, y - bs * 0.1, bs, bs, checkD(bs), pal.accent, `Tick ${i + 1}`);
    const t = T(c, g, M + bs + 3 * u, y, W - 2 * M - bs - 3 * u, by(c, 6.4, 5, 5.2) * u, pal.ink, { name: `Goal ${i + 1}`, role: 'head', lines: 2 });
    t.y = y + (bs - Math.min(t.h, bs * 1.2)) / 2;
    an(bx, E('fade', 900 + i * 250)); an(t, E('pan-right', 900 + i * 250)); an(ck, E('pop', 1300 + i * 300));
    y = Math.max(y + bs, t.y + t.h) + by(c, 7, 4.4, 4) * u;
  });
  const room = H - 16 * u - ystart, used = y - ystart;
  if (room > used) { const dy = (room - used) / 2; for (const o of c.objs) if (!before.has(o)) o.y += dy; y += dy; }
  const rest = inv(c, { sub: k.sub, note: k.note }, { x: M, w: W - 2 * M, y0: y + 2 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, acc, head: SF.jost(), hs: 4, align: 'left', noCta: true, t0: 2500 });
  void rest;
  done(c, 8000);
}

/* ============================== EID ============================== */

/** Big crescent rises over a night gradient with twinkling stars; "Eid Mubarak" in elegant type. */
export function i5Crescent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const top = lc(k, 'top', pal.dark ? pal.bg : '#13294b');
  c.bg(grad(180, dk(top, 0.15), lt(top, 0.12)));
  const gold = lc(k, 'gold', '#e9c46a');
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 22, 0.8 * u, 2.4 * u), alpha('#fff4d6', 0.7), 'Stars'), E('fade', 0), LP('neon', 3000));
  const S = by(c, 44, 38, 34) * u, sx = by(c, W * 0.5 - S * 0.4, W * 0.5 - S * 0.4, W * 0.08), sy = by(c, H * 0.1, H * 0.06, H * 0.12);
  an(c.ellipse(sx - S * 0.2, sy - S * 0.2, S * 1.4, S * 1.4, radial(alpha(gold, 0.25), alpha(gold, 0)), 'Moon glow'), E('fade', 300), LP('breathe', 3200));
  an(c.path(sx, sy, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 200, 1000));
  an(c.path(sx + S * 0.62, sy + S * 0.22, S * 0.22, S * 0.22, star8(S * 0.22), gold, 'Star'), E('pop', 900), LP('pulse', 1600));
  const ink = '#fffaf0';
  const s = sq(c);
  if (s) gb(c, k, sx + S + 4 * u, W - sx - S - 10 * u, 8 * u, H - 8 * u, { ink, muted: '#dfe6f2', acc: gold, head: hf(k, SF.cinzel), hs: 7, h2: sf(k, SF.alex), h2s: 7, t0: 1200, align: 'left', kf: SF.cinzelR() });
  else gb(c, k, 9 * u, W - 18 * u, sy + S + 5 * u, H - 7 * u, { ink, muted: '#dfe6f2', acc: gold, head: hf(k, SF.cinzel), hs: by(c, 9, 8, 7), h2: sf(k, SF.alex), h2s: by(c, 9, 8, 7), t0: 1200, kf: SF.cinzelR() });
  done(c, 7500);
}

/** Arcade of pointed arches (window cut-outs) along the bottom, crescent in the middle arch; greeting above. */
export function i5Arches(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  const n = 5, aw = W / n, ah = by(c, H * 0.36, H * 0.34, H * 0.36), ay = H - ah;
  const wallC = lc(k, 'wall', pal.dark ? dk(pal.bg, 0.25) : pal.surface);
  let holes = '';
  for (let i = 0; i < n; i++) holes += archHole(i * aw + aw * 0.19, ah * 0.14, aw * 0.62, ah * 0.78);
  an(c.rect(0, ay, W, ah, grad(180, alpha(pal.accent, 0.35), alpha(pal.accent2, 0.25)), 'Arch glow'), E('fade', 200));
  an(c.path(0, ay, W, ah, pp(rectP(0, 0, W, ah)) + holes, wallC, 'Arcade wall'), E('rise', 100, 900));
  let trim = '';
  for (let i = 0; i < n; i++) trim += pointArch(aw * 0.7, ah * 0.84, 0.35 * u).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + i * aw + aw * 0.15) * 10) / 10} ${Math.round((Number(b) + ah * 0.1) * 10) / 10}`);
  an(c.path(0, ay, W, ah, trim, lc(k, 'gold', '#c9a24a'), 'Arch trim'), E('wipe', 600, 1000));
  const S = aw * 0.34;
  an(c.path(W / 2 - S / 2, ay + ah * 0.3, S, S, crescent(S, 0.8, 0.28, -0.4), lc(k, 'gold', '#c9a24a'), 'Crescent'), E('pop', 1000), LP('breathe', 2800));
  an(c.path(0, 0, W, ay, star8Field(W, ay, 12 * u, 0.2 * u), alpha(pal.accent, 0.08), 'Star pattern'), E('fade', 0));
  gb(c, k, 9 * u, W - 18 * u, 7 * u, ay - 4 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cormB), hs: by(c, 10, 8.4, 7.4), h2: sf(k, SF.parisienne), h2s: by(c, 9, 8, 7), t0: 1100 });
  done(c, 7500);
}
function archHole(x: number, y: number, w: number, h: number): string {
  const sh = 0.42;
  const sy = y + h * sh;
  const q = (a: Pt, b: Pt, ctl: Pt) => Array.from({ length: 21 }, (_, i) => { const t = i / 20, m = 1 - t; return [m * m * a[0] + 2 * m * t * ctl[0] + t * t * b[0], m * m * a[1] + 2 * m * t * ctl[1] + t * t * b[1]] as Pt; });
  const pts: Pt[] = [[x, y + h], ...q([x, sy], [x + w / 2, y], [x, y + h * sh * 0.25]), ...q([x + w / 2, y], [x + w, sy], [x + w, y + h * sh * 0.25]).slice(1), [x + w, y + h]];
  return hole(pts);
}

/** Rotating eight-point star medallion over a tiled star pattern; greeting card in the centre. */
export function i5Pattern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const gold = lc(k, 'gold', pal.dark ? '#e9c46a' : pal.accent);
  an(c.path(0, 0, W, H, star8Field(W, H, 14 * u, 0.25 * u), alpha(gold, 0.18), 'Star tiles'), E('fade', 0, 900));
  const M = by(c, 64, 52, 36) * u, my = by(c, H * 0.1, H * 0.06, H * 0.05);
  an(c.path(W / 2 - M / 2, my, M, M, star8(M, 0.6 * u), gold, 'Medallion outline'), E('pop', 300, 900), LP('spin', 30000));
  an(c.path(W / 2 - M * 0.39, my + M * 0.11, M * 0.78, M * 0.78, star8(M * 0.78), alpha(gold, 0.15), 'Medallion fill'), E('pop', 500, 800));
  const S = M * 0.36;
  an(c.path(W / 2 - S * 0.55, my + M / 2 - S / 2, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 900));
  const card = pal.dark ? pal.surface : '#ffffff';
  const cy0 = my + M + 3 * u;
  an(c.rect(8 * u, cy0, W - 16 * u, H - cy0 - 6 * u, alpha(card, 0.92), 'Card', { radius: 3 * u }), E('rise', 700));
  gb(c, k, 12 * u, W - 24 * u, cy0 + 3 * u, H - 9 * u, { ink: on(pal.ink, card), muted: on(pal.muted, card), acc: on(gold, card, 3), head: hf(k, SF.cinzel), hs: by(c, 8, 7, 6), h2: sf(k, SF.allura), h2s: by(c, 8, 7, 6), t0: 1200, kf: SF.cinzelR() });
  done(c, 7500);
}

/** Moonlit dunes: layered hills slide in, crescent and star above, greeting in the sky. */
export function i5Dunes(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = lc(k, 'sky', pal.dark ? pal.bg : '#2b1d4f');
  c.bg(grad(180, dk(sky, 0.2), lt(sky, 0.15)));
  const gold = lc(k, 'gold', '#f4c86a');
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, c.r, 18, 0.7 * u, 2 * u), alpha('#ffffff', 0.6), 'Stars'), E('fade', 0), LP('neon', 2800));
  const S = by(c, 20, 16, 14) * u;
  an(c.path(W * 0.68, H * 0.06, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 300, 900), LP('breathe', 3000));
  an(c.path(W * 0.68 + S * 0.9, H * 0.06 + S * 0.1, S * 0.3, S * 0.3, star8(S * 0.3), gold, 'Star'), E('pop', 800), LP('pulse', 1400));
  const dh = by(c, H * 0.36, H * 0.34, H * 0.34);
  const d1 = lc(k, 'd1', '#c98b5a'), d2 = lc(k, 'd2', '#a86a44'), d3 = lc(k, 'd3', '#7d4a33');
  an(c.path(0, H - dh, W, dh, hillsD(W, dh, 0.2, 0.45), d1, 'Dune back'), E('pan', 200, 900));
  an(c.path(0, H - dh * 0.75, W, dh * 0.75, hillsD(W, dh * 0.75, 2.1, 0.4), d2, 'Dune middle'), E('pan-right', 350, 900));
  an(c.path(0, H - dh * 0.45, W, dh * 0.45, hillsD(W, dh * 0.45, 4, 0.35), d3, 'Dune front'), E('rise', 500, 900));
  gb(c, k, 9 * u, W - 18 * u, H * 0.06 + S + 4 * u, H - dh - 2 * u, { ink: '#fff8ee', muted: '#e8dcf2', acc: gold, head: hf(k, SF.yeseva), hs: by(c, 9, 8, 7), h2: sf(k, SF.parisienne), h2s: by(c, 9, 8, 7), t0: 1100 });
  done(c, 7500);
}

/** Geometric border card: corner star motifs and a band frame draw in; crescent badge; centred greeting. */
export function i5Border(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(170, pal.bg, pal.bg2));
  const gold = lc(k, 'gold', pal.dark ? '#e9c46a' : on(pal.accent, pal.bg, 3));
  const m = 5 * u, bw = 2.4 * u;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, { t: 'none' }, 'Border', { stroke: { c: gold, w: 0.3 * u } }), E('fade', 0, 800));
  an(c.rect(m + bw, m + bw, W - 2 * m - 2 * bw, H - 2 * m - 2 * bw, { t: 'none' }, 'Border inner', { stroke: { c: alpha(gold, 0.6), w: 0.2 * u } }), E('fade', 200, 800));
  let band = '';
  const step = 5 * u;
  for (let x = m + bw + step; x < W - m - bw - step; x += step) band += star8(1.6 * u, 0, x - 0.8 * u, m + bw / 2 - 0.8 * u) + star8(1.6 * u, 0, x - 0.8 * u, H - m - bw / 2 - 0.8 * u);
  for (let y = m + bw + step; y < H - m - bw - step; y += step) band += star8(1.6 * u, 0, m + bw / 2 - 0.8 * u, y - 0.8 * u) + star8(1.6 * u, 0, W - m - bw / 2 - 0.8 * u, y - 0.8 * u);
  an(c.path(0, 0, W, H, band, alpha(gold, 0.7), 'Star band'), E('wipe', 300, 1200));
  for (const [x, y] of [[m, m], [W - m - 12 * u, m], [m, H - m - 12 * u], [W - m - 12 * u, H - m - 12 * u]] as Pt[])
    an(c.path(x, y, 12 * u, 12 * u, star8(12 * u, 0.4 * u), gold, 'Corner star'), E('pop', 700), LP('spin', 20000));
  const S = by(c, 22, 18, 16) * u, by0 = by(c, H * 0.14, H * 0.1, H * 0.1);
  an(c.circle(W / 2, by0 + S / 2, S * 0.7, alpha(gold, 0.15), 'Badge'), E('pop', 900));
  an(c.path(W / 2 - S * 0.55, by0, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 1000));
  gb(c, k, 14 * u, W - 28 * u, by0 + S + 5 * u, H - 14 * u, { ink: pal.ink, muted: pal.muted, acc: gold, head: hf(k, SF.cinzel), hs: by(c, 8, 7, 6), h2: sf(k, SF.pinyon), h2s: by(c, 9, 8, 7), t0: 1300, kf: SF.cinzelR() });
  done(c, 7500);
}

void [ellPts, rays, flake, mix];
