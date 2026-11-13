/**
 * W5-K Black Friday & Cyber Monday layouts (1:1 posts, 9:16 stories, 1200×628 web banners): giant swing tag,
 * block-type grid, countdown tiles, echo headline, product burst, neon cyber grid, long receipt.
 * Every layout is composed per aspect (wide banners get their own split). Static by default; animated when labels.anim = '1'.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, F, SF, KF, on, mix, alpha, grad, radial, pp, ellPts, disc, hole, rrect, seal, rays, dk, lt, lc, lab, parts, ak, bk, fin, hf, tb, ft,
  st, cta, frame, rectP, rotAll, thick, percentD, bag, sparkles, dots, type Pt,
} from './w5k-kit.ts';

const offOf = (k: Copy) => k.off ?? '50%';
/** Text box for the copy + art box, by aspect. */
function split(c: Ctx, artW = 0.42) {
  const { W, H, u } = c;
  const a = ak(c);
  if (a === 'wide') return { a, txt: { x: 6 * u, y: 7 * u, w: W * (1 - artW) - 9 * u, h: H - 14 * u }, art: { x: W * (1 - artW), y: 0, w: W * artW, h: H } };
  if (a === 'sq') return { a, txt: { x: 7 * u, y: H * 0.5, w: W - 14 * u, h: H * 0.5 - 7 * u }, art: { x: 0, y: 0, w: W, h: H * 0.5 } };
  return { a, txt: { x: 8 * u, y: H * 0.48, w: W - 16 * u, h: H * 0.52 - 10 * u }, art: { x: 0, y: H * 0.06, w: W, h: H * 0.42 } };
}

/** Giant swing tag with the discount, string to the top edge; copy beside / under. */
export function k5BfTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { a, txt, art } = split(c, 0.44);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 12, 1 * u, 2.6 * u), alpha(pal.accent2, 0.35), 'Sparkles'), E('fade', 0), LP('neon', 2600));
  const tagC = lc(k, 'tag', pal.accent);
  const tw = Math.min(art.w * 0.62, art.h * 0.5), th = tw * 1.5;
  const tx = art.x + (art.w - tw) / 2, ty = art.y + (art.h - th) / 2 + art.h * 0.06;
  const tagD = pp([[tw / 2, 0], [tw, tw * 0.36], [tw, th], [0, th], [0, tw * 0.36]]) + hole(ellPts(tw / 2, tw * 0.3, tw * 0.07, tw * 0.07, 0, 20));
  const rot = -8;
  const sx = tx + tw / 2;
  an(c.path(sx - 2 * u, 0, 4 * u, ty + tw * 0.3, thick([[2 * u, 0], [2 * u + tw * 0.08, ty + tw * 0.3]], Math.max(2, 0.35 * u), false), alpha(pal.ink, 0.6), 'Tag string'), E('drop', 0, 600));
  an(c.path(tx, ty, tw, th, tagD, tagC, 'Swing tag', { rot }), E('drop', 100, 800), LP('wobble', 3200));
  const ink = on(pal.onAccent, tagC, 4.6);
  const off = T(c, offOf(k), tx + tw * 0.06, ty + th * 0.36, tw * 0.88, tw * 0.42, ink, { name: 'Discount', face: hf(k, F.anton), align: 'center', lines: 1, extra: { rot } });
  const offL = T(c, lab(k, 'offLabel', 'OFF'), tx + tw * 0.1, off.y + off.h, tw * 0.8, tw * 0.16, ink, { name: 'Off label', face: KF.lato9(), align: 'center', lines: 1, ls: 0.3, extra: { rot } });
  an([off, offL], E('stomp', 700), LP('wobble', 3200));
  tb(c, k, { x: txt.x, w: txt.w, y0: txt.y, y1: txt.y + txt.h, align: a === 'wide' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, F.anton), hs: bk(c, { tall: 15, port: 13, sq: 11, wide: 17 }), upper: true, kf: KF.lato9(), t0: 300, scale: bk(c, { tall: 1.3, sq: 1, wide: 1.35 }), ctaBg: pal.accent, ctaFg: pal.onAccent });
  ft(c, k, txt.x, a === 'wide' ? txt.w : txt.w, H - bk(c, { tall: 6, sq: 5, wide: 6 }) * u, 2.5 * u, pal.muted, a === 'wide' ? 'left' : 'center');
  fin(c, k, 7000);
}

/** Bold block-type grid: each word on its own colour block, round discount badge, CTA strip. */
export function k5BfBlocks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const words = parts(lab(k, 'words', 'Black|Friday'));
  const cols = [lc(k, 'b1', pal.ink), lc(k, 'b2', pal.accent), lc(k, 'b3', pal.accent2)];
  const m = bk(c, { tall: 7, sq: 6, wide: 5 }) * u;
  const rows = words.length;
  const area = a === 'wide' ? { x: m, y: m, w: W * 0.6 - m, h: H - 2 * m } : { x: m, y: bk(c, { tall: H * 0.1, sq: m }), w: W - 2 * m, h: bk(c, { tall: H * 0.48, sq: H * 0.56 }) };
  const rh = (area.h - (rows - 1) * 1.6 * u) / rows;
  words.forEach((wd, i) => {
    const y = area.y + i * (rh + 1.6 * u);
    const bg = cols[i % cols.length]!;
    const r = c.rect(area.x, y, area.w, rh, bg, `Block ${i + 1}`, { radius: 1.4 * u });
    an(r, E(i % 2 ? 'pan-right' : 'pan', 200 + i * 220, 600));
    const t = T(c, wd, area.x + 3 * u, y, area.w - 6 * u, rh * 0.86, on(i === 0 ? pal.bg : pal.onAccent, bg, 4.6), { name: `Word ${i + 1}`, face: hf(k, KF.kanit), align: i % 2 ? 'right' : 'left', lines: 1, upper: true });
    t.y = y + (rh - t.h) / 2;
    an(t, E('stomp', 400 + i * 220));
  });
  const D = bk(c, { tall: 30, sq: 24, wide: 34 }) * u;
  const bx = a === 'wide' ? W * 0.6 + (W * 0.4 - D) / 2 : area.x + area.w - D, byy = a === 'wide' ? 4 * u : area.y + area.h + 2 * u;
  const badge = lc(k, 'badge', pal.accent2);
  an(c.path(bx, byy, D, D, seal(D, 20, 0.9), badge, 'Discount badge'), E('pop', 1000), LP('spin', 9000));
  const bi = on(pal.ink, badge, 4.6);
  const t1 = T(c, lab(k, 'upto', 'Up to'), bx + D * 0.15, byy + D * 0.2, D * 0.7, D * 0.12, bi, { name: 'Up to', role: 'label', align: 'center', lines: 1 });
  const t2 = T(c, offOf(k), bx + D * 0.1, t1.y + t1.h, D * 0.8, D * 0.36, bi, { name: 'Discount', face: F.anton(), align: 'center', lines: 1 });
  const t3 = T(c, lab(k, 'offLabel', 'off'), bx + D * 0.15, t2.y + t2.h, D * 0.7, D * 0.12, bi, { name: 'Off label', role: 'label', align: 'center', lines: 1 });
  an([t1, t2, t3], E('pop', 1100));
  const ty0 = a === 'wide' ? byy + D + 2 * u : byy;
  const tx = a === 'wide' ? W * 0.6 + 2 * u : m, tw = a === 'wide' ? W * 0.4 - 4 * u - m * 0.5 : W - 2 * m - D - 4 * u;
  tb(c, { sub: k.sub, cta: k.cta, note: k.note }, { x: tx, w: tw, y0: ty0, y1: a === 'wide' ? H - m : Math.max(byy + D, H - m), align: a === 'wide' ? 'center' : 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: pal.accent, head: KF.kanit(), hs: 6, ss: bk(c, { tall: 3.6, sq: 3.4, wide: 3.2 }), t0: 1300, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.25, sq: 1, wide: 1 }) });
  fin(c, k, 7000);
}

/** Countdown tiles (days / hours / minutes / seconds) under the headline. */
export function k5BfTimer(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.dark ? radial(lt(pal.bg, 0.1), pal.bg, 0.5, 0.4, 0.9) : grad(180, pal.bg, pal.bg2));
  const vals = parts(lab(k, 'clock', '02|14|36|09')), names = parts(lab(k, 'units', 'Days|Hours|Mins|Secs'));
  const m = bk(c, { tall: 8, sq: 7, wide: 6 }) * u;
  const tileW = a === 'wide' ? (W * 0.5 - 3 * 2 * u) / 4 : (W - 2 * m - 3 * 3 * u) / 4;
  const tileH = tileW * 1.15;
  const tx0 = a === 'wide' ? W * 0.47 : m, gap = a === 'wide' ? 2 * u : 3 * u;
  const tileY = a === 'wide' ? (H - tileH) / 2 - 2 * u : bk(c, { tall: H * 0.46, sq: H * 0.5 });
  const tile = lc(k, 'tile', pal.dark ? pal.surface : pal.ink);
  const numC = on(pal.dark ? pal.ink : pal.bg, tile, 4.6);
  vals.forEach((v, i) => {
    const x = tx0 + i * (tileW + gap);
    an(c.rect(x, tileY, tileW, tileH, tile, `Tile ${i + 1}`, { radius: 1.6 * u }), E('rise', 600 + i * 150, 600));
    an(c.rect(x, tileY + tileH / 2 - 0.15 * u, tileW, 0.3 * u, alpha(pal.bg, 0.5), `Tile split ${i + 1}`), E('rise', 600 + i * 150, 600));
    const n = T(c, v, x, tileY, tileW, tileH * 0.6, numC, { name: `Number ${i + 1}`, face: hf(k, KF.russo), align: 'center', lines: 1 });
    n.y = tileY + (tileH - n.h) / 2;
    an(n, E('drop', 700 + i * 150), i === 3 ? LP('pulse', 1000) : undefined);
    if (names[i]) an(T(c, names[i], x - 1 * u, tileY + tileH + 1.2 * u, tileW + 2 * u, bk(c, { tall: 3, sq: 2.6, wide: 2.6 }) * u, pal.muted, { name: `Unit ${i + 1}`, role: 'label', align: 'center', lines: 1 }), E('fade', 900 + i * 150));
  });
  const head = { kicker: k.kicker, head: k.head, head2: k.head2 };
  if (a === 'wide') {
    tb(c, { ...head, sub: k.sub }, { x: m, w: W * 0.4, y0: m, y1: H - m, align: 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.kanit), hs: 15, h2s: 8, upper: true, kf: KF.lato9(), t0: 200 });
    const cb = cta(c, k.cta, tx0 + (4 * tileW + 3 * gap) / 2, tileY + tileH + 7 * u, 3 * u, pal.accent, pal.onAccent, 'center');
    an(cb, E('pop', 1600), LP('pulse', 1700));
  } else {
    tb(c, head, { x: m, w: W - 2 * m, y0: m, y1: tileY - 4 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.kanit), hs: bk(c, { tall: 15, sq: 11 }), h2s: bk(c, { tall: 8, sq: 6.4 }), upper: true, kf: KF.lato9(), t0: 200 });
    tb(c, { sub: k.sub, cta: k.cta }, { x: m, w: W - 2 * m, y0: tileY + tileH + 7 * u, y1: H - m, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: pal.accent, head: KF.kanit(), hs: 6, t0: 1500, ctaBg: pal.accent, ctaFg: pal.onAccent });
  }
  fin(c, k, 7000);
}

/** Echo headline: the event name repeated in fading tones, one bright line with the offer. */
export function k5BfEcho(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const word = lab(k, 'echo', 'Black Friday');
  const n = bk(c, { tall: 9, port: 7, sq: 6, wide: 3 });
  const hot = Math.floor(n / 2);
  const m = bk(c, { tall: 6, sq: 6, wide: 5 }) * u;
  const ew = a === 'wide' ? W * 0.58 : W - 2 * m;
  const size = bk(c, { tall: 13, sq: 11, wide: 20 }) * u;
  const FF = hf(k, F.anton);
  const lines: Obj[] = [];
  let y = 0;
  for (let i = 0; i < n; i++) {
    const d = Math.abs(i - hot);
    const isHot = i === hot;
    const col = isHot ? on(pal.accent, pal.bg, 3.2) : on(mix(pal.ink, pal.bg, Math.min(0.62, d * 0.16)), pal.bg, 3.05);
    const t = T(c, isHot ? lab(k, 'hot', `${offOf(k)} off`) : word, m, y, ew, size, col, { name: isHot ? 'Offer line' : `Echo ${i + 1}`, face: FF, align: a === 'wide' ? 'left' : 'center', lines: 1, upper: true });
    an(t, E(isHot ? 'stomp' : 'fade', isHot ? 900 : 100 + d * 140), isHot ? LP('pulse', 1800) : undefined);
    lines.push(t);
    y += t.h * 0.95;
  }
  const total = y;
  const y0 = a === 'wide' ? (H - total) / 2 : bk(c, { tall: H * 0.08, sq: m });
  for (const t of lines) t.y = Math.round((t.y + y0) * 100) / 100;
  const tx = a === 'wide' ? m + ew + 4 * u : m, tw = a === 'wide' ? W - tx - m : W - 2 * m;
  tb(c, { kicker: k.kicker, sub: k.sub, cta: k.cta, note: k.note }, { x: tx, w: tw, y0: a === 'wide' ? m : y0 + total + 2 * u, y1: H - m, align: a === 'wide' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: FF, hs: 8, ss: bk(c, { tall: 3.4, sq: 3.3, wide: 3.4 }), kf: KF.lato9(), ks: 3.2, t0: 1300, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.25, sq: 1, wide: 1.35 }) });
  fin(c, k, 7000);
}

/** Product photo (drop-in) with a starburst price badge, old price struck through. */
export function k5BfProduct(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  let fx: number, fy: number, fw: number, fh: number;
  if (a === 'wide') { fx = W * 0.52; fy = 0; fw = W * 0.48; fh = H; }
  else if (a === 'sq') { fx = W * 0.44; fy = 0; fw = W * 0.56; fh = H; }
  else { fx = 0; fy = 0; fw = W; fh = H * 0.5; }
  an(frame(c, fx, fy, fw, fh, 'rect', lab(k, 'photo', 'shoes'), { name: 'Product photo' }), E('fade', 0, 900));
  const D = bk(c, { tall: 34, sq: 28, wide: 34 }) * u;
  const bx = a === 'tall' || a === 'port' ? W - D - 6 * u : fx - D * 0.45, byy = a === 'tall' || a === 'port' ? fh - D * 0.6 : bk(c, { tall: 0, sq: H * 0.1, wide: H * 0.12 });
  const badge = lc(k, 'badge', pal.accent);
  an(c.path(bx, byy, D, D, seal(D, 16, 0.84), badge, 'Price badge'), E('pop', 800), LP('spin', 12000));
  const bi = on(pal.onAccent, badge, 4.6);
  const p1 = T(c, k.price, bx + D * 0.12, byy + D * 0.28, D * 0.76, D * 0.3, bi, { name: 'Price', face: F.anton(), align: 'center', lines: 1 });
  const p2 = k.old ? T(c, k.old, bx + D * 0.2, p1.y + p1.h, D * 0.6, D * 0.13, bi, { name: 'Old price', role: 'label', align: 'center', lines: 1, extra: { strike: true } }) : undefined;
  an([p1, p2].filter(Boolean) as Obj[], E('pop', 900));
  const tx = a === 'tall' || a === 'port' ? 8 * u : 7 * u;
  const tw = a === 'tall' || a === 'port' ? W - 16 * u : (a === 'sq' ? fx - D * 0.45 - 10 * u : fx - D * 0.45 - 9 * u);
  const ty0 = a === 'tall' || a === 'port' ? fh + D * 0.45 + 2 * u : 8 * u;
  tb(c, k, { x: tx, w: tw, y0: ty0, y1: H - 8 * u, align: a === 'tall' || a === 'port' ? 'center' : 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.kanit), hs: bk(c, { tall: 13, sq: 9, wide: 11 }), h2s: bk(c, { tall: 6, sq: 4.6, wide: 5 }), upper: true, kf: KF.lato9(), t0: 300, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.25, sq: 0.95, wide: 1.3 }) });
  fin(c, k, 7000);
}

/** Cyber Monday: perspective grid floor, neon glowing headline, monospace kicker, circuit traces. */
export function k5BfCyber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const bg = lc(k, 'bg', '#0a0b1e');
  c.bg(grad(180, bg, lt(bg, 0.08)));
  const neon = lc(k, 'neon', '#22d3ee'), neon2 = lc(k, 'neon2', '#e879f9');
  const hz = bk(c, { tall: H * 0.62, sq: H * 0.6, wide: H * 0.58 });
  let g = '';
  const t = Math.max(1.5, 0.22 * u);
  for (let i = -10; i <= 10; i++) g += thick([[W / 2 + i * W * 0.06, hz], [W / 2 + i * W * 0.28, H]], t, false);
  for (let j = 1; j < 9; j++) { const y = hz + (H - hz) * (j / 9) ** 1.7; g += pp(rectP(0, y - t / 2, W, t)); }
  an(c.path(0, hz, W, H - hz, g.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, x: string, y: string) => `${x} ${Math.round((Number(y) - hz) * 10) / 10}`), alpha(neon2, 0.55), 'Grid floor'), E('rise', 0, 900));
  an(c.ellipse(W * 0.2, hz - H * 0.18, W * 0.6, H * 0.36, radial(alpha(neon2, 0.35), alpha(neon2, 0)), 'Horizon glow'), E('fade', 200), LP('breathe', 2600));
  const m = bk(c, { tall: 8, sq: 7, wide: 6 }) * u;
  const res = st(c, m, W - 2 * m, m, hz - 2 * u, [
    { s: k.kicker ?? '> cyber_monday.exe', size: bk(c, { tall: 3.6, sq: 3, wide: 3 }) * u, color: neon, face: F.mono(), name: 'Kicker', lines: 1, fx: 'typewriter', fxMs: 900 },
    { s: k.head, size: bk(c, { tall: 15, sq: 12, wide: 14 }) * u, color: '#ffffff', face: hf(k, KF.exo), name: 'Headline', lines: 2, gap: 2, upper: true, fx: 'neon', extra: { glow: { c: neon2, blur: 2.4 * u } } },
    { s: k.head2 ?? `${offOf(k)} off`, size: bk(c, { tall: 10, sq: 8, wide: 9 }) * u, color: neon, face: hf(k, KF.exo), name: 'Offer', lines: 1, gap: 2, fx: 'pop', extra: { glow: { c: neon, blur: 1.8 * u } } },
    { s: k.sub, size: bk(c, { tall: 4, sq: 3.3, wide: 3.2 }) * u, color: '#d6dcff', name: 'Body', lines: 3, gap: 3, fx: 'fade' },
  ], { align: 'center', anchor: 'middle', t0: 200, step: 300 });
  void res;
  if (k.cta) an(cta(c, k.cta, W / 2, hz + (H - hz) * 0.35, bk(c, { tall: 3.6, sq: 3, wide: 3.2 }) * u, neon, '#0a0b1e', 'center'), E('pop', 1800), LP('pulse', 1500));
  const fy = H - bk(c, { tall: 6, sq: 5, wide: 6 }) * u;
  ft(c, k, m, W - 2 * m, fy, 2.6 * u, '#d6dcff');
  void a;
  fin(c, k, 7000);
}

/** Long receipt with deal lines and a "you save" total; zig-zag tear at the bottom. */
export function k5BfReceipt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, bk(c, { tall: 14, sq: 14, wide: 24 }), bk(c, { tall: 24, sq: 14, wide: 12 }), 0.35 * u), alpha(pal.accent, 0.25), 'Dot grid'), E('fade', 0));
  const rw = a === 'wide' ? W * 0.36 : bk(c, { tall: W * 0.74, sq: W * 0.46 }), rx = a === 'wide' ? W - rw - 7 * u : a === 'sq' ? W - rw - 7 * u : (W - rw) / 2;
  const ry = a === 'tall' ? H * 0.4 : 6 * u, rh = a === 'tall' ? H * 0.5 : H - 12 * u;
  const zz: Pt[] = [];
  const nz = 14;
  for (let i = 0; i <= nz; i++) zz.push([rw - (i / nz) * rw, rh - (i % 2 ? 0 : 1.6 * u)]);
  const paper = pp([[0, 0], [rw, 0], ...zz, [0, rh - 1.6 * u]]);
  an(c.path(rx + 1.2 * u, ry + 1.6 * u, rw, rh, paper, alpha('#000000', 0.14), 'Receipt shadow'), E('rise', 200, 800));
  an(c.path(rx, ry, rw, rh, paper, '#fffdf8', 'Receipt'), E('rise', 200, 800), LP('hop', 4000));
  const ink = '#1f1f1f', mut = '#555555';
  const p = 3.4 * u;
  const items = (k.items ?? ['Sneakers|$59', 'Hoodie|$24', 'Backpack|$31']).map((s) => s.split('|'));
  const res = st(c, rx + p, rw - 2 * p, ry + p, ry + rh - p - 2 * u, [
    { s: k.brand ?? 'STORE', size: bk(c, { tall: 4.4, sq: 3.4, wide: 4 }) * u, color: ink, face: F.mono(), name: 'Store', lines: 1, align: 'center' },
    { s: lab(k, 'rcpt', 'Black Friday receipt'), size: 2.4 * u, color: mut, face: F.mono(400), name: 'Receipt title', lines: 1, align: 'center', gap: 0.6 },
    ...items.map((it, i) => (kk: number) => {
      const y = 0, sz = bk(c, { tall: 3.4, sq: 2.7, wide: 3.2 }) * u * kk;
      const l = T(c, it[0], rx + p, y, (rw - 2 * p) * 0.68, sz, ink, { name: `Item ${i + 1}`, face: F.mono(400), lines: 1 });
      const r = T(c, it[1], rx + p + (rw - 2 * p) * 0.68, y, (rw - 2 * p) * 0.32, sz, ink, { name: `Item price ${i + 1}`, face: F.mono(), align: 'right', lines: 1 });
      return [l, r];
    }),
    (kk: number) => [c.rect(rx + p, 0, rw - 2 * p, 0.3 * u * kk, ink, 'Rule')],
    { s: lab(k, 'save', 'You save'), size: 2.6 * u, color: mut, face: F.mono(), name: 'Save label', lines: 1, align: 'center', gap: 1.4 },
    { s: offOf(k), size: bk(c, { tall: 16, sq: 11, wide: 14 }) * u, color: on(pal.accent, '#fffdf8', 4.6), face: hf(k, F.anton), name: 'Discount', lines: 1, align: 'center', gap: 0.4, fx: 'stomp' },
    { s: lab(k, 'thanks', 'Thank you for shopping'), size: 2.3 * u, color: mut, face: F.mono(400), name: 'Thanks', lines: 2, align: 'center', gap: 1 },
  ], { anchor: 'middle', t0: 500, step: 160, gap: bk(c, { tall: 2.4, sq: 1.4, wide: 1.6 }) });
  void res;
  const tx = 7 * u, tw = a === 'tall' ? W - 14 * u : rx - 12 * u;
  tb(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub, cta: k.cta }, { x: tx, w: tw, y0: a === 'tall' ? 6 * u : 7 * u, y1: a === 'tall' ? ry - 3 * u : H - 7 * u, align: a === 'tall' ? 'center' : 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.kanit), hs: bk(c, { tall: 12, sq: 9, wide: 14 }), h2s: bk(c, { tall: 6, sq: 5, wide: 6 }), upper: true, kf: KF.lato9(), t0: 1500, ctaBg: pal.accent, ctaFg: pal.onAccent, scale: bk(c, { tall: 1.2, sq: 0.95, wide: 1.3 }) });
  fin(c, k, 7500);
}
void ([rays, rrect, disc, rotAll, percentD, bag, SF] as unknown[]);
