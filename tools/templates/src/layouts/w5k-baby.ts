/**
 * W5-K baby shower layouts (5×7 invitations, 1:1 posts, 9:16 stories): hot-air balloon in clouds, boho rainbow,
 * clothesline of tiny clothes, botanical arch, moon and stars. Static by default; animated when labels.anim = '1'.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, SF, KF, on, mix, alpha, grad, pp, ellPts, disc, hole, dk, lt, lc, lab, ak, bk, fin, hf, sf, tb, ft,
  airBalloon, rainbowArcs, clothesline, moonStars, starPtsAt, thick, qpts, type Pt,
} from './w5k-kit.ts';
import { cloudD, leafPts } from './w4d-kit.ts';

const soft = (c: Ctx, k: Copy, d: string) => lc(k, 'tint', d);

/** Hot-air balloon drifting between puffy clouds; invitation copy below. */
export function k5BabyBalloon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(grad(180, lt(soft(c, k, pal.bg2), 0.2), pal.bg));
  const cl = '#ffffff';
  const clouds: [number, number, number][] = a === 'sq' ? [[0.04, 0.1, 26], [0.66, 0.06, 30], [0.72, 0.42, 22]] : [[0.02, 0.07, 30], [0.62, 0.12, 34], [0.1, 0.36, 22], [0.7, 0.4, 24]];
  clouds.forEach(([x, y, s], i) => an(c.path(W * x, H * y, s * u, s * 0.55 * u, cloudD(s * u, s * 0.55 * u), alpha(cl, 0.92), `Cloud ${i + 1}`), E('pan', i * 200, 1000), LP('breathe', 4000 + i * 500)));
  const bw = bk(c, { tall: 34, port: 30, sq: 26 }) * u, bh = bw * 1.45;
  const bx = a === 'sq' ? W * 0.1 : (W - bw) / 2, by = a === 'sq' ? (H - bh) / 2 : bk(c, { tall: H * 0.12, sq: H * 0.1 });
  const ab = airBalloon(bw, bh);
  const c1 = lc(k, 'balloon', pal.accent), c2 = lc(k, 'balloon2', pal.accent2);
  an(c.path(bx, by, bw, bh, ab.env, c1, 'Balloon'), E('rise', 300, 1000), LP('hop', 3600));
  an(c.path(bx, by, bw, bh, ab.stripes, c2, 'Balloon stripes'), E('rise', 300, 1000), LP('hop', 3600));
  an(c.path(bx, by, bw, bh, ab.ropes, dk(c1, 0.35), 'Ropes'), E('rise', 300, 1000), LP('hop', 3600));
  an(c.path(bx, by, bw, bh, ab.basket, lc(k, 'basket', '#b07a4f'), 'Basket'), E('rise', 300, 1000), LP('hop', 3600));
  const x0 = a === 'sq' ? bx + bw + 7 * u : 8 * u, w = a === 'sq' ? W - x0 - 7 * u : W - 16 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : by + bh + 3 * u, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, SF.lilita), hs: bk(c, { tall: 11, port: 9.5, sq: 7.6 }), h2: sf(k, SF.dancing), h2s: bk(c, { tall: 8.5, port: 7.5, sq: 6 }), t0: 1100 });
  fin(c, k, 7500);
}

/** Boho rainbow arcs on a warm field, dotted sun, centred copy. */
export function k5BabyRainbow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const rw = bk(c, { tall: 76, port: 66, sq: 50 }) * u, rh = rw / 2;
  const rx = (W - rw) / 2, ry = bk(c, { tall: H * 0.1, port: H * 0.08, sq: 7 * u });
  const cols = [lc(k, 'r1', '#c97b63'), lc(k, 'r2', '#e3b17a'), lc(k, 'r3', '#a8b89a'), lc(k, 'r4', '#e9cfc0')];
  rainbowArcs(rw, rh, 4, 0.14).forEach((d, i) => an(c.path(rx, ry, rw, rh, d, cols[i]!, `Rainbow band ${i + 1}`), E('wipe', i * 220, 800)));
  an(c.path(rx, ry + rh - rw * 0.1, rw * 0.22, rw * 0.11, cloudD(rw * 0.22, rw * 0.11), '#ffffff', 'Cloud left'), E('pop', 900));
  an(c.path(rx + rw * 0.78, ry + rh - rw * 0.1, rw * 0.22, rw * 0.11, cloudD(rw * 0.22, rw * 0.11), '#ffffff', 'Cloud right'), E('pop', 1000));
  let dotsD = '';
  for (let i = 0; i < 26; i++) dotsD += disc(c.r() * W, ry + rh + 4 * u + c.r() * (H - ry - rh - 8 * u), 0.5 * u, 10);
  an(c.path(0, 0, W, H, dotsD, alpha(cols[0]!, 0.35), 'Dots'), E('fade', 1100));
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: ry + rh + bk(c, { tall: 4, sq: 3 }) * u, y1: H - 8 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(cols[0]!, pal.bg, 3.2), bg: pal.bg, head: hf(k, SF.yeseva), hs: bk(c, { tall: 12, port: 10.5, sq: 9.5 }), h2: sf(k, SF.allura), h2s: bk(c, { tall: 11, port: 10, sq: 8.5 }), kf: SF.josefin(), t0: 1200 });
  void a;
  fin(c, k, 7500);
}

/** Clothesline of tiny clothes pegged across the top; playful copy below. */
export function k5BabyLine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const n = bk(c, { tall: 4, sq: 5 });
  const lw = W + 4 * u, lh = bk(c, { tall: 30, port: 28, sq: 24 }) * u, ly = bk(c, { tall: H * 0.1, port: 8 * u, sq: 6 * u });
  const cl = clothesline(lw, lh, n);
  an(c.path(-2 * u, ly, lw, lh, cl.line, alpha(pal.ink, 0.5), 'Clothesline'), E('wipe', 0, 800));
  const cols = [pal.accent, pal.accent2, lc(k, 'c3', mix(pal.accent, '#ffffff', 0.5)), lc(k, 'c4', mix(pal.accent2, pal.accent, 0.5))];
  cl.clothes.forEach((d, i) => an(c.path(-2 * u, ly, lw, lh, d, cols[i % cols.length]!, `Tiny clothes ${i + 1}`), E('drop', 400 + i * 200, 700), LP('wobble', 2800 + i * 300)));
  an(c.path(-2 * u, ly, lw, lh, cl.pegs, lc(k, 'peg', '#c08a5a'), 'Pegs'), E('fade', 1300));
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: ly + lh + 4 * u, y1: H - 9 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [pal.bg, pal.bg2], 3.2), head: hf(k, SF.chewy), hs: bk(c, { tall: 15, port: 12, sq: 10.5 }), h2: sf(k, KF.arch), h2s: bk(c, { tall: 8.5, port: 7.4, sq: 6.4 }), t0: 1400 });
  ft(c, k, 9 * u, W - 18 * u, H - 6 * u, 2.5 * u, pal.muted);
  fin(c, k, 7500);
}

/** Botanical arch: leafy stems climbing both sides into an arch window with copy inside. */
export function k5BabyBotanic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const m = bk(c, { tall: 9, port: 8, sq: 9 }) * u;
  const ax = m, ay = m, aw = W - 2 * m, ah = H - 2 * m;
  const r = aw / 2;
  const arch = pp([[0, ah], [0, r], ...ellPts(r, r, r, r, 0, 40, Math.PI, Math.PI * 2).slice(1, -1), [aw, r], [aw, ah]]);
  an(c.path(ax, ay, aw, ah, arch, pal.surface, 'Arch panel'), E('rise', 0, 800));
  const leaf = lc(k, 'leaf', pal.dark ? '#9db99a' : '#7f9c78'), leaf2 = lc(k, 'leaf2', dk(leaf, 0.2));
  const stem = (x0: number, y0: number, x1: number, y1: number, bend: number, side: number) => {
    const pts = qpts([x0, y0], [x1, y1], [(x0 + x1) / 2 + bend, (y0 + y1) / 2], 30);
    let lv = '', lv2 = '';
    for (let i = 2; i < 30; i += 2) {
      const p = pts[i]!, q = pts[i + 1]!, ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
      const L = (5.5 - i * 0.08) * u;
      const one = pp(leafPts(p[0], p[1], ang + (i % 4 ? 0.9 : -0.9) * side, L, L * 0.55));
      if (i % 4) lv += one; else lv2 += one;
    }
    return { s: thick(pts, 0.35 * u, false), lv, lv2 };
  };
  const L = stem(ax + 2 * u, ay + ah, ax + aw * 0.36, ay + 2 * u, -10 * u, 1), R = stem(ax + aw - 2 * u, ay + ah, ax + aw * 0.64, ay + 2 * u, 10 * u, -1);
  [L, R].forEach((s, i) => {
    an(c.path(0, 0, W, H, s.s, leaf2, `Stem ${i + 1}`), E('wipe', 200 + i * 150, 900));
    an(c.path(0, 0, W, H, s.lv, leaf, `Leaves ${i + 1}`), E('fade', 500 + i * 150, 900), LP('breathe', 4200));
    an(c.path(0, 0, W, H, s.lv2, leaf2, `Leaves ${i + 1}b`), E('fade', 600 + i * 150, 900));
  });
  const inner = bk(c, { tall: 0.2, port: 0.2, sq: 0.22 });
  tb(c, k, { x: ax + aw * inner, w: aw * (1 - 2 * inner), y0: ay + r * 0.55, y1: ay + ah - 8 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.surface, 3.2), head: hf(k, SF.cormB), hs: bk(c, { tall: 10, port: 9, sq: 7 }), h2: sf(k, SF.parisienne), h2s: bk(c, { tall: 10, port: 9, sq: 7 }), kf: SF.ralewayL(), t0: 1000, scale: bk(c, { tall: 1.1, port: 1.05, sq: 0.9 }) });
  fin(c, k, 7500);
}

/** Night sky with a crescent moon and stars ("twinkle"), soft clouds at the base. */
export function k5BabyMoon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const sky = lc(k, 'sky', pal.dark ? pal.bg : '#1f2a4d');
  c.bg(grad(180, sky, lt(sky, 0.16)));
  let tiny = '';
  for (let i = 0; i < 40; i++) tiny += pp(starPtsAt(c.r() * W, c.r() * H * 0.8, (0.3 + c.r() * 0.6) * u, 4, 0.4));
  an(c.path(0, 0, W, H, tiny, alpha('#fff7d6', 0.7), 'Star field'), E('fade', 0), LP('neon', 3000));
  const S = bk(c, { tall: 56, port: 48, sq: 40 }) * u;
  const mx = a === 'sq' ? 4 * u : (W - S) / 2, my = a === 'sq' ? (H - S) / 2 - 4 * u : bk(c, { tall: H * 0.08, sq: 4 * u });
  const [moon, stars] = moonStars(S, c.r);
  const gold = lc(k, 'moon', '#f6d58e');
  an(c.circle(mx + S / 2, my + S / 2, S * 0.36, alpha(gold, 0.14), 'Moon glow'), E('fade', 300), LP('breathe', 3000));
  an(c.path(mx, my, S, S, moon, gold, 'Moon'), E('pop', 400, 700), LP('wobble', 4200));
  an(c.path(mx, my, S, S, stars, gold, 'Stars'), E('pop', 700), LP('neon', 2400));
  an(c.path(0, H * 0.84, W, H * 0.16, cloudD(W * 0.5, H * 0.16).replace(/^/, '') + shiftCloud(W, H), alpha('#ffffff', 0.18), 'Clouds'), E('rise', 600));
  const ink = '#fbf8ff', muted = '#dcd8f0';
  const x0 = a === 'sq' ? mx + S + 3 * u : 9 * u, w = a === 'sq' ? W - x0 - 7 * u : W - 18 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 8 * u : my + S + 2 * u, y1: H * 0.86, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink, muted, acc: gold, head: hf(k, SF.prata), hs: bk(c, { tall: 10, port: 9, sq: 7 }), h2: sf(k, SF.alex), h2s: bk(c, { tall: 10, port: 9, sq: 7.4 }), kf: SF.josefin(), t0: 1000, ctaBg: gold, ctaFg: '#1f2a4d' });
  fin(c, k, 8000);
}
const shiftCloud = (W: number, H: number) => {
  const w = W * 0.55, h = H * 0.13, dx = W * 0.48, dy = H * 0.03;
  return cloudD(w, h).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, x: string, y: string) => `${Math.round((Number(x) + dx) * 10) / 10} ${Math.round((Number(y) + dy) * 10) / 10}`);
};
void hole; void ([] as Pt[]);
