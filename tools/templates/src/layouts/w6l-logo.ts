/**
 * W6-L logo animations (16:9 video-landscape and 500×500 logo): monoline monogram, petal bloom, faceted gem,
 * stacked wordmark, equaliser wave, pixel initial, retro ribbon badge, twin leaves, two-page symbol → lockup,
 * bracket reveal with cursor. Centred stings; all marks are simple original geometry.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  sty6, mo, EN, LP, fin6, tm, ak6, rdx, grain, withAlpha, mix, NONE, grad, parts, tt, on, toward, ringD6, beadsD, petalD, gemD, gemLines, scallopD,
  eqBars, cornersD, spark, seal, star, rr, circ, poly, n1, type S6,
} from './w6l-kit.ts';

const lz = (c: Ctx) => (c.W > c.H * 1.3 ? 1.35 : 1);
const ini = (k: Copy, n = 2) => (k.labels?.ini ?? (k.brand ?? 'A').split(/\s+/).map((w) => w[0] ?? '').join('').replace(/[^A-Za-z&]/g, '').slice(0, n).toUpperCase()) || 'A';

/** Wordmark + tagline under a mark centred at (W/2, my). Returns bottom. */
function lock(c: Ctx, s: S6, k: Copy, y: number, o: { size?: number; spaced?: boolean; face?: 'h' | 'i' | 'l'; delay?: number; color?: string; sub?: string } = {}) {
  const { t } = s, { W } = c, Lz = lz(c), u = c.u * Lz, d = o.delay ?? 900;
  const wm = tm(c, k.brand, { x: W * 0.1, y, w: W * 0.8, size: Lz * (o.size ?? 7), face: o.face === 'i' ? s.y.i : o.face === 'l' ? { ...s.y.h, upper: true, ls: 0.24 } : s.y.h, color: o.color ?? t.ink, name: 'Wordmark', align: 'center', lines: 1, ...(o.spaced ? { ls: 0.22 } : {}) }, s.m.h(d), s.m.em);
  const sb = tm(c, o.sub ?? k.sub, { x: W * 0.15, y: (wm ? wm.y + wm.h : y) + 1.6 * u, w: W * 0.7, size: Lz * 2.4, face: s.y.l, color: o.color ? withAlpha(o.color, 1) : t.muted, name: 'Tagline', align: 'center', lines: 1 }, s.m.t(d + 500));
  return (sb ?? wm)?.y ?? y;
}
/** Vertical layout helper: mark size and top for a centred mark + wordmark + tagline group. */
function frame6(c: Ctx, markH: number) {
  const { H } = c, u = c.u * lz(c);
  const total = markH + 4 * u + 9 * u + 4 * u;
  return { top: (H - total) / 2, wy: (H - total) / 2 + markH + 4 * u };
}

/** Monoline monogram: thin ring opens (iris), bead ring spins, serif initials shimmer, spaced wordmark. */
export function l6Monoline(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'luxe'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  mo(grain(c, t.ink, 900, 0.04), EN('fade', 0, 300));
  const D = 30 * u, f = frame6(c, D), cx = W / 2 - D / 2;
  mo(c.path(cx, f.top, D, D, ringD6(D, Math.max(2, 0.3 * u)), t.accent, 'Ring'), EN('iris', 0, 1000));
  mo(c.path(cx - 2.4 * u, f.top - 2.4 * u, D + 4.8 * u, D + 4.8 * u, beadsD(D + 4.8 * u, 48, 0.28 * u), withAlpha(t.accent, 0.6), 'Bead ring'), EN('fade', 400, 700), LP('spin', 30000));
  tm(c, ini(k), { x: cx, y: f.top + D * 0.24, w: D, size: Lz * 13, face: s.y.h, color: t.accent, name: 'Initials', align: 'center', lines: 1 }, EN('blur-in', 500, 900), LP('shimmer', 2600));
  lock(c, s, k, f.wy, { face: 'l', size: Lz * 5.4, delay: 1100 });
  fin6(c, 6000);
}

/** Petal bloom: petals spin in around a centre dot to form a flower, wordmark fades up. */
export function l6Petals(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'dreamy'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  const D = 30 * u, f = frame6(c, D), cxm = W / 2, cym = f.top + D / 2;
  const n = Number(k.labels?.n ?? 6), pw = D * 0.3, ph = D * 0.5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 360, rad = ((a - 90) * Math.PI) / 180;
    const x = cxm + Math.cos(rad) * ph * 0.5 - pw / 2, y = cym + Math.sin(rad) * ph * 0.5 - ph / 2;
    mo(c.path(x, y, pw, ph, petalD(pw, ph), withAlpha(i % 2 ? t.accent : mix(t.accent, t.accent2, 0.5), 0.88), `Petal ${i + 1}`, { rot: Math.round(a) }), EN('spin-in', 100 + i * 110, 800));
  }
  mo(c.circle(cxm, cym, D * 0.09, t.accent2, 'Centre'), EN('scale-down', 900, 500), LP('heartbeat', 1600));
  lock(c, s, k, f.wy, { size: Lz * 7, delay: 1200 });
  fin6(c, 6000);
}

/** Faceted gem: gem body flips up, facet lines draw in, sparkle shimmers, serif wordmark. */
export function l6Facet(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'flip'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(grad(t.bg2, t.bg, 180));
  const w = 30 * u, h = 24 * u, f = frame6(c, h), x = W / 2 - w / 2;
  mo(c.path(x, f.top, w, h, gemD(w, h), grad(mix(t.accent, '#ffffff', 0.3), mix(t.accent, '#000000', 0.2), 160), 'Gem'), EN('flip-up', 0, 900));
  mo(c.path(x, f.top, w, h, gemLines(w, h, Math.max(2, 0.35 * u)), withAlpha(t.bg, 0.65), 'Facets'), EN('fade', 700, 500), LP('shimmer', 2400));
  const S = 7 * u;
  mo(c.path(x + w - S * 0.4, f.top - S * 0.4, S, S, spark(S), mix(t.accent, '#ffffff', 0.5), 'Sparkle'), EN('scale-down', 1100, 500), LP('flash', 1600));
  lock(c, s, k, f.wy, { size: Lz * 6.4, delay: 1100 });
  fin6(c, 6000);
}

/** Stacked wordmark: brand words stacked flush left, each revealed upward, colour bar wipes beside them. */
export function l6Stack(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  const words = (k.brand ?? '').split(/\s+/).filter(Boolean).slice(0, 3);
  const sz = W > H ? 14 : 15, lh = sz * 0.95 * u;
  const total = words.length * lh + 10 * u;
  let y = (H - total) / 2;
  const x0 = W > H ? W * 0.3 : W * 0.16;
  mo(c.rect(x0 - 4 * u, y, 1.6 * u, words.length * lh, t.accent, 'Bar'), EN('mask-down', 0, 700));
  words.forEach((w0, i) => {
    const o = tt(c, w0, { x: x0, y, w: W - x0 - 4 * u, size: sz, face: s.y.h, color: i === words.length - 1 ? ak6(s, t.bg, 3) : t.ink, name: `Word ${i + 1}`, lines: 1 });
    if (o) { mo(o, EN('mask-up', 300 + i * 260, 700)); y = o.y + o.h - 0.4 * u; }
  });
  tm(c, k.sub, { x: x0, y: y + 3 * u, w: W - x0 - 4 * u, size: Lz * 2.6, face: s.y.l, color: t.muted, name: 'Tagline', lines: 1 }, EN('fade', 1300, 500));
  fin6(c, 5500);
}

/** Equaliser wave: rounded bars rise in sequence and bounce, wordmark under, accent dot. */
export function l6Wave(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  const n = 9, w = 40 * u, h = 20 * u, f = frame6(c, h), x0 = W / 2 - w / 2, bw = w / (n * 1.6);
  for (let i = 0; i < n; i++) {
    const bh = h * (0.25 + 0.75 * Math.abs(Math.sin(i * 0.75 + 0.4)));
    mo(c.rect(x0 + i * bw * 1.6, f.top + (h - bh) / 2, bw, bh, i % 3 === 1 ? t.accent2 : t.accent, `Bar ${i + 1}`, { radius: bw / 2 }), EN('mask-up', i * 80, 500), LP('jelly', 1200 + (i % 3) * 300));
  }
  lock(c, s, k, f.wy, { size: Lz * 7, delay: 900 });
  fin6(c, 5500);
}

/** Pixel initial: a 5×7 pixel letter assembles cell by cell, pixel wordmark glitches in. */
const PIX: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], B: ['11110', '10001', '11110', '10001', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'], L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'], G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
};
export function l6Pixel(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'glitch'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  const L = PIX[ini(k, 1)] ?? PIX.P!;
  const cs = 4 * u, gw = 5 * cs, gh = 7 * cs, f = frame6(c, gh), x0 = W / 2 - gw / 2;
  let n = 0;
  L.forEach((row, r) => row.split('').forEach((b, col) => {
    if (b !== '1') return;
    const hi = (r + col) % 4 === 0;
    mo(c.rect(x0 + col * cs + 0.2 * u, f.top + r * cs + 0.2 * u, cs - 0.4 * u, cs - 0.4 * u, hi ? t.accent2 : t.accent, `Pixel ${++n}`), EN('pop', 60 * (r + col), 300));
  }));
  mo(c.rect(x0 + gw + 1.2 * u, f.top + gh - cs, cs * 0.6, cs * 0.6, t.ink, 'Cursor'), EN('fade', 700, 200), LP('flash', 1000));
  lock(c, s, k, f.wy, { size: Lz * 6.4, delay: 900 });
  fin6(c, 5500);
}

/** Retro ribbon badge: scalloped disc spins in, inner ring, ribbon banner with the name drops, stars, est. year. */
export function l6Badge(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  mo(grain(c, t.ink, 700, 0.05), EN('fade', 0, 300));
  const D = 56 * u, x = W / 2 - D / 2, y = (H - D) / 2;
  mo(c.path(x, y, D, D, scallopD(D, 24, 0.04), t.accent, 'Badge'), EN('spin-in', 0, 900));
  mo(c.path(x + D * 0.07, y + D * 0.07, D * 0.86, D * 0.86, ringD6(D * 0.86, 0.5 * u), on(t.accent, t.onAccent), 'Inner ring'), EN('iris', 400, 700));
  const ink = on(t.accent, t.onAccent);
  const [top, bot] = parts(k.date);
  tm(c, top, { x: x + D * 0.2, y: y + D * 0.17, w: D * 0.6, size: Lz * 2.6, face: s.y.l, color: ink, name: 'Top label', align: 'center', lines: 1 }, EN('fade', 700, 400));
  const S = 3 * u;
  for (let i = 0; i < 3; i++) mo(c.path(W / 2 - S * 2.2 + i * S * 1.6, y + D * 0.27, S, S, star(S, S, 5, 0.45), ink, `Star ${i + 1}`), EN('pop', 800 + i * 100, 300));
  const rw = D * 1.2, rh = 13 * u, rx = W / 2 - rw / 2, ry = y + D / 2 - rh / 2 + 1 * u;
  const tail = (fx: boolean) => { const w0 = 9 * u; const d = poly([[0, 0], [w0, 0], [w0, rh], [0, rh], [w0 * 0.35, rh / 2]]); return c.path(fx ? rx + rw - w0 * 0.6 : rx - w0 * 0.4, ry + 2.4 * u, w0, rh, d, mix(t.accent2, '#000000', 0.2), fx ? 'Ribbon tail right' : 'Ribbon tail left', fx ? { flipX: true } : {}); };
  mo([tail(false), tail(true)], EN('drop-bounce', 600, 1000));
  mo(c.rect(rx, ry, rw, rh, t.accent2, 'Ribbon'), EN('drop-bounce', 600, 1000));
  const rt = tt(c, k.brand, { x: rx + 3 * u, y: ry, w: rw - 6 * u, size: Lz * 6, face: s.y.h, color: on(t.accent2, '#ffffff'), name: 'Wordmark', align: 'center', lines: 1, maxH: rh - 2 * u });
  if (rt) { rt.y = Math.round((ry + (rh - rt.h) / 2) * 100) / 100; mo(rt, EN('drop-bounce', 600, 1000), s.m.em); }
  tm(c, k.sub, { x: x + D * 0.18, y: ry + rh + 4 * u, w: D * 0.64, size: Lz * 2.4, face: s.y.l, color: ink, name: 'Tagline', align: 'center', lines: 1 }, EN('fade', 1300, 400));
  tm(c, bot, { x: x + D * 0.25, y: y + D * 0.8, w: D * 0.5, size: Lz * 2.4, face: s.y.l, color: ink, name: 'Bottom label', align: 'center', lines: 1 }, EN('fade', 1400, 400));
  fin6(c, 6000);
}

/** Twin leaves: two leaves float in and meet at a stem, soft circle behind, friendly serif wordmark. */
export function l6Leaf(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'calm'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  const D = 28 * u, f = frame6(c, D), cxm = W / 2;
  mo(c.circle(cxm, f.top + D / 2, D / 2, mix(t.accent2, t.bg, 0.55), 'Disc'), EN('scale-down', 0, 700), LP('breathe', 3000));
  const lw = D * 0.34, lh = D * 0.62;
  mo(c.path(cxm - lw * 0.95, f.top + D * 0.14, lw, lh, petalD(lw, lh), t.accent, 'Leaf left', { rot: -32 }), EN('float-in', 300, 900));
  mo(c.path(cxm - lw * 0.05, f.top + D * 0.14, lw, lh, petalD(lw, lh), mix(t.accent, t.ink, 0.25), 'Leaf right', { rot: 32 }), EN('float-in', 500, 900));
  mo(c.rect(cxm - 0.3 * u, f.top + D * 0.62, 0.6 * u, D * 0.26, mix(t.accent, t.ink, 0.35), 'Stem'), EN('mask-up', 800, 500));
  lock(c, s, k, f.wy, { size: Lz * 7, delay: 1100 });
  fin6(c, 6000);
}

/** Symbol → lockup: page 1 the symbol alone, large; page 2 (zoom out / iris) symbol + wordmark + tagline. */
export function l6Duo(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  const sym = (cx: number, cy: number, D: number, i: number) => {
    const q = D / 2;
    mo(c.path(cx - q, cy - q, q, q, `M${n1(q)} 0A${n1(q)} ${n1(q)} 0 0 0 0 ${n1(q)}H${n1(q)}Z`, t.accent, `Quarter A ${i}`), EN('spin-in', 100, 800));
    mo(c.path(cx, cy - q, q, q, rr(0, 0, q, q, q * 0.2), t.accent2, `Quarter B ${i}`), EN('scale-down', 250, 600));
    mo(c.path(cx - q, cy, q, q, rr(0, 0, q, q, q * 0.2), mix(t.accent, t.ink, 0.4), `Quarter C ${i}`), EN('scale-down', 400, 600));
    mo(c.path(cx, cy, q, q, `M0 0H${n1(q)}V${n1(q)}A${n1(q)} ${n1(q)} 0 0 1 0 0Z`, t.accent, `Quarter D ${i}`), EN('spin-in', 550, 800), i === 1 ? LP('jelly', 1500) : undefined);
  };
  c.bg(t.bg);
  sym(W / 2, H / 2, 40 * u, 1);
  c.newPage('Lockup', t.bg);
  const D = 24 * u, f = frame6(c, D);
  sym(W / 2, f.top + D / 2, D, 2);
  lock(c, s, k, f.wy, { size: Lz * 7, delay: 700 });
  fin6(c, [3000, 5000], { type: k.labels?.tr ?? 'zoom-out', ms: 800 });
}

/** Bracket reveal: corner brackets expand from the centre, wordmark reveals inside, blinking cursor, tagline. */
export function l6Bracket(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H } = c, Lz = lz(c), u = c.u * Lz;
  c.bg(t.bg);
  mo(grain(c, t.ink, 600, 0.05), EN('fade', 0, 300));
  const bw = W > H ? 70 * u : 84 * u, bh = 30 * u, x = (W - bw) / 2, y = (H - bh) / 2 - 3 * u;
  mo(c.path(x, y, bw, bh, cornersD(bw, bh, 6 * u, Math.max(3, 0.6 * u)), t.accent, 'Brackets'), EN('zoom-out', 0, 700));
  const wm = tt(c, k.brand, { x: x + 6 * u, y, w: bw - 12 * u, size: Lz * 9, face: s.y.h, color: t.ink, name: 'Wordmark', align: 'center', lines: 1, maxH: bh - 6 * u });
  if (wm) {
    wm.y = Math.round((y + (bh - wm.h) / 2) * 100) / 100; mo(wm, s.m.h(500));
    c.hug(wm);
    mo(c.rect(wm.x + wm.w + 1 * u, wm.y + wm.h * 0.15, 0.8 * u, wm.h * 0.7, t.accent, 'Cursor'), EN('fade', 1100, 200), LP('flash', 1000));
  }
  tm(c, k.sub, { x: W * 0.15, y: y + bh + 4 * u, w: W * 0.7, size: Lz * 2.6, face: s.y.l, color: t.muted, name: 'Tagline', align: 'center', lines: 1 }, s.m.t(1200));
  fin6(c, 5500);
}
