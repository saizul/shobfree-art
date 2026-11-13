/**
 * W5-L Eid + Ramadan (English): crescents, lanterns, lattice screens, zellige-style tiles, food, moon phases, arches.
 * No diyas or candles; no figures. All geometry is original (written for ShobFree Art).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, on, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, lab, parts, thick, by, asp, dk, lt, lc,
  rectP, qpts, crescent, star8, fin, G, gf, tb, mv, inks, LIGHT, poly, checkD, SF, type Pt,
} from './w5l-kit.ts';
import { hillsD } from './w4d-kit.ts';

const sq = (c: Ctx) => asp(c) === 'sq';

/* ---------------- art ---------------- */
/** Eight-point star points (two squares) centred at cx, cy. */
const s8 = (cx: number, cy: number, R: number): Pt[] => Array.from({ length: 16 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 8, k = i % 2 ? 0.7654 : 1; return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k] as Pt; });
/** Pointed-arch points (window) x, y, w, h. */
function archPts(x: number, y: number, w: number, h: number, sh = 0.45): Pt[] {
  const sy = y + h * sh;
  return [[x, y + h], ...qpts([x, sy], [x + w / 2, y], [x, y + h * sh * 0.2], 16), ...qpts([x + w / 2, y], [x + w, sy], [x + w, y + h * sh * 0.2], 16).slice(1), [x + w, y + h]];
}
/** Ornate hanging lantern in w x h: { chain, cap, frame (with arch windows), glow, finial }. */
function lantern(w: number, h: number) {
  const cx = w / 2, top = h * 0.16, bodyT = h * 0.34, bodyB = h * 0.8;
  const cap = pp([[cx - w * 0.18, top + h * 0.06], ...ellPts(cx, top + h * 0.06, w * 0.18, h * 0.08, 0, 20, Math.PI, Math.PI * 2).slice(1), [cx + w * 0.18, top + h * 0.06]]) + pp(rrect(cx - w * 0.22, top + h * 0.06, w * 0.44, h * 0.03, h * 0.01));
  const roof = pp([[cx - w * 0.42, bodyT], [cx - w * 0.2, top + h * 0.09], [cx + w * 0.2, top + h * 0.09], [cx + w * 0.42, bodyT]]);
  const body = pp([[cx - w * 0.42, bodyT], [cx + w * 0.42, bodyT], [cx + w * 0.36, bodyB], [cx - w * 0.36, bodyB]]);
  const base = pp([[cx - w * 0.36, bodyB], [cx + w * 0.36, bodyB], [cx + w * 0.12, h * 0.92], [cx - w * 0.12, h * 0.92]]);
  let holes = '';
  for (let i = 0; i < 3; i++) { const ww = w * 0.18, x = cx - w * 0.3 + i * w * 0.21; holes += hole(archPts(x, bodyT + h * 0.05, ww, (bodyB - bodyT) * 0.78)); }
  let roofHoles = '';
  for (let i = 0; i < 3; i++) roofHoles += hole(s8(cx - w * 0.16 + i * w * 0.16, top + h * 0.17, w * 0.045));
  return {
    chain: thick([[cx, 0], [cx, top]], w * 0.02, false) + pp(ellPts(cx, top * 0.4, w * 0.04, h * 0.02, 0, 12)) + hole(ellPts(cx, top * 0.4, w * 0.02, h * 0.01, 0, 10)),
    cap, frame: body + holes + roof + roofHoles + base,
    glow: pp([[cx - w * 0.4, bodyT], [cx + w * 0.4, bodyT], [cx + w * 0.34, bodyB], [cx - w * 0.34, bodyB]]) + pp([[cx - w * 0.38, bodyT], [cx - w * 0.2, top + h * 0.1], [cx + w * 0.2, top + h * 0.1], [cx + w * 0.38, bodyT]]),
    finial: pp([[cx - w * 0.05, h * 0.92], [cx + w * 0.05, h * 0.92], [cx, h]]) + disc(cx, h * 0.95, w * 0.03),
  };
}
/** Lattice screen w x h with eight-point star holes on a grid (cell), leaving a pointed-arch window cut out. */
function lattice(w: number, h: number, cell: number, win?: { x: number; y: number; w: number; h: number }) {
  let d = pp(rectP(0, 0, w, h));
  const inWin = (x: number, y: number) => win && x > win.x - cell * 0.5 && x < win.x + win.w + cell * 0.5 && y > win.y - cell * 0.5 && y < win.y + win.h + cell * 0.5;
  for (let y = cell / 2, j = 0; y < h; y += cell, j++) for (let x = cell / 2 + (j % 2 ? cell / 2 : 0); x < w; x += cell) {
    if (inWin(x, y) || x < cell * 0.4 || x > w - cell * 0.4 || y > h - cell * 0.4) continue;
    d += hole(s8(x, y, cell * 0.36)) ;
  }
  if (win) d += hole(archPts(win.x, win.y, win.w, win.h, 0.32));
  return d;
}
/** Zellige-style field: stars on a grid (A) and diamonds between them (B). */
function zellige(w: number, h: number, cell: number): [string, string] {
  let A = '', B = '';
  for (let y = 0; y <= h + cell; y += cell) for (let x = 0; x <= w + cell; x += cell) {
    A += pp(s8(x, y, cell * 0.42));
    B += pp([[x + cell / 2, y + cell / 2 - cell * 0.2], [x + cell / 2 + cell * 0.2, y + cell / 2], [x + cell / 2, y + cell / 2 + cell * 0.2], [x + cell / 2 - cell * 0.2, y + cell / 2]]);
  }
  return [A, B];
}
/** Skyline of domes and minarets along the bottom of w x h (seeded variety by `v`). */
function domes(w: number, h: number, v: number, n = 3): string {
  const pts: Pt[] = [[0, h]];
  let d = '';
  const base = h * 0.55;
  d += pp(rectP(0, base, w, h - base));
  for (let i = 0; i < n; i++) {
    const cx = w * ((i + 0.5 + (v % 2 ? 0.25 : 0)) / n), r = w * (0.09 + ((i + v) % 3) * 0.03), bh = h * (0.12 + ((i + v) % 2) * 0.08);
    d += pp(rectP(cx - r, base - bh, 2 * r, bh + 1));
    d += pp([[cx - r * 1.05, base - bh], ...ellPts(cx, base - bh, r * 1.05, r * 1.2, 0, 24, Math.PI, Math.PI * 2).slice(1), [cx + r * 1.05, base - bh]]);
    d += pp([[cx - r * 0.08, base - bh - r * 1.15], [cx + r * 0.08, base - bh - r * 1.15], [cx, base - bh - r * 1.6]]);
    const mx = cx + r * (i % 2 ? 1.9 : -1.9), mh = h * (0.45 + ((i + v) % 3) * 0.1), mw = w * 0.022;
    if (mx > mw && mx < w - mw) {
      d += pp(rectP(mx - mw, base - mh, 2 * mw, mh + 1)) + pp(rectP(mx - mw * 1.6, base - mh * 0.72, mw * 3.2, h * 0.012));
      d += pp([[mx - mw * 1.1, base - mh], [mx + mw * 1.1, base - mh], [mx, base - mh - mw * 4]]);
    }
  }
  void pts;
  return d;
}
/** Moon phase (lit part) for phase p in (0, 1) in a 2r box. */
function moonLit(r: number, p: number): string {
  const k = Math.cos(2 * Math.PI * p);
  const right = p < 0.5;
  const out: Pt[] = [];
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + (i / 24) * Math.PI; out.push([r + (right ? 1 : -1) * Math.cos(a) * r, r + Math.sin(a) * r]); }
  for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 - (i / 24) * Math.PI; out.push([r + (right ? 1 : -1) * Math.cos(a) * r * k, r + Math.sin(a) * r]); }
  return pp(out);
}
/** Date fruit (elongated oval with a crease). */
const dateD = (x: number, y: number, l: number, a: number) => pp(ellPts(x, y, l / 2, l * 0.26, a, 20));
/** Tea glass (tulip) in w x h: [glass, tea, saucer]. */
function teaGlass(w: number, h: number): [string, string, string] {
  const g: Pt[] = [[w * 0.18, 0], [w * 0.82, 0], [w * 0.7, h * 0.45], [w * 0.8, h * 0.8], [w * 0.72, h * 0.86], [w * 0.28, h * 0.86], [w * 0.2, h * 0.8], [w * 0.3, h * 0.45]];
  const t: Pt[] = [[w * 0.22, h * 0.14], [w * 0.78, h * 0.14], [w * 0.68, h * 0.45], [w * 0.76, h * 0.78], [w * 0.7, h * 0.82], [w * 0.3, h * 0.82], [w * 0.24, h * 0.78], [w * 0.32, h * 0.45]];
  return [pp(g), pp(t), pp(ellPts(w / 2, h * 0.92, w * 0.5, h * 0.08, 0, 32))];
}

/* ============================== EID ============================== */

/** One big ornate lantern glowing at the side (swings gently), greeting beside / below it. */
export function l5EdLantern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#0f2a3d');
  c.bg(radial(lt(bg, 0.1), dk(bg, 0.3), 0.3, 0.3, 1));
  const gold0 = lc(k, 'gold', '#e8c170'), glowC = lc(k, 'glow', '#ffcf7a'), gold = on(gold0, [lt(bg, 0.1), dk(bg, 0.3), bg], 4.6);
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 16, 0.6 * u, 1.8 * u), alpha('#fff4d6', 0.5), 'Stars'), E('fade', 0), LP('neon', 3200));
  const s = sq(c);
  const lw = by(c, 40, 38, 34) * u, lh = lw * 2.2, lx = s ? 8 * u : (W - lw) / 2, ly = 0;
  const L = lantern(lw, lh);
  an(c.ellipse(lx - lw * 0.4, ly + lh * 0.25, lw * 1.8, lh * 0.7, radial(alpha(glowC, 0.35), alpha(glowC, 0)), 'Lantern halo'), E('fade', 500), LP('breathe', 2600));
  an([c.path(lx, ly, lw, lh, L.glow, glowC, 'Lantern light'), c.path(lx, ly, lw, lh, L.chain, gold, 'Chain'), c.path(lx, ly, lw, lh, L.frame, gold, 'Lantern frame'), c.path(lx, ly, lw, lh, L.cap, lt(gold, 0.2), 'Lantern cap'), c.path(lx, ly, lw, lh, L.finial, gold, 'Lantern finial')], E('drop', 100, 1000), LP('wobble', 3600));
  const S = by(c, 16, 14, 12) * u;
  const cxs = s ? W - S - 9 * u : 9 * u, cys = by(c, 8, 7, 7) * u;
  an(c.path(cxs, cys, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 400), LP('breathe', 3000));
  if (s) tb(c, k, { x: lx + lw + 6 * u, w: W - lx - lw - 13 * u, y0: cys + S + 3 * u, y1: H - 8 * u, ...LIGHT, acc: gold, head: gf(k, 'hf', SF.cinzel), hs: 8, h2: gf(k, 'sf', G.vibes), h2s: 7, align: 'left', t0: 1100, kf: SF.cinzelR() });
  else tb(c, { ...k, note: undefined }, { x: 9 * u, w: W - 18 * u, y0: lh + 4 * u, y1: H - 8 * u - (k.note || k.cta ? 12 * u : 0), ...LIGHT, acc: gold, head: gf(k, 'hf', SF.cinzel), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'center', t0: 1100, kf: SF.cinzelR() });
  if (!s && (k.note || k.cta)) tb(c, { note: k.note, cta: k.cta }, { x: 9 * u, w: W - 18 * u, y0: H - 18 * u, y1: H - 8 * u, ...LIGHT, acc: gold, head: G.lora(), hs: 4, cta: !!k.cta, ctaBg: gold, ctaFg: '#1a1408', t0: 1700 });
  fin(c, k, 7500);
}

/** Carved lattice screen covers the page; a pointed-arch window in it holds the greeting. */
export function l5EdLattice(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const inside = lc(k, 'inside', pal.dark ? lt(pal.bg, 0.06) : '#fbf3e3');
  c.bg(inside);
  const screen = lc(k, 'screen', pal.dark ? dk(pal.bg, 0.25) : pal.accent);
  const ww = by(c, 70, 66, 58) * u, wh = by(c, H * 0.66, H * 0.7, H * 0.8), wx = (W - ww) / 2, wy = by(c, H * 0.16, H * 0.14, H * 0.11);
  an(c.rect(0, 0, W, H, radial(alpha(lc(k, 'glow', '#ffd98a'), 0.45), alpha(inside, 0), 0.5, 0.55, 0.6), 'Window glow'), E('fade', 0));
  an(c.path(0, 0, W, H, lattice(W, H, by(c, 9, 9, 8) * u, { x: wx, y: wy, w: ww, h: wh }), screen, 'Lattice screen', { shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.5 * u, blur: 1.4 * u } }), E('fade', 100, 900));
  const gold = lc(k, 'gold', '#d4a64a');
  an(c.path(wx - 1.2 * u, wy - 1.2 * u, ww + 2.4 * u, wh + 1.2 * u, pp(archPts(0, 0, ww + 2.4 * u, wh + 1.2 * u, 0.32)) + hole(archPts(1.2 * u, 1.6 * u, ww, wh - 0.4 * u, 0.32)), gold, 'Arch trim'), E('wipe', 400, 900));
  const S = by(c, 13, 12, 10) * u;
  an(c.path(W / 2 - S / 2, wy + wh * 0.13, S, S, crescent(S, 0.8, 0.28, -0.4), on(gold, inside, 2), 'Crescent'), E('pop', 900), LP('breathe', 2800));
  const { ink, muted } = inks(c, inside), acc = on(lc(k, 'acc', pal.accent), inside, 3);
  tb(c, k, { x: wx + 6 * u, w: ww - 12 * u, y0: wy + wh * 0.13 + S + 3 * u, y1: wy + wh - 5 * u, ink, muted, acc, head: gf(k, 'hf', SF.cormB), hs: by(c, 10, 9, 8), h2: gf(k, 'sf', SF.parisienne), h2s: 7, t0: 1100, cta: !!k.cta, scale: 1 });
  fin(c, k, 7500);
}

/** Zellige-tile panel (two-colour star tessellation) as a band; clean card with greeting. */
export function l5EdZellige(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t1 = lc(k, 't1', pal.dark ? pal.bg : '#0e5e6f'), t2 = lc(k, 't2', '#f2e8d5'), t3 = lc(k, 't3', '#d9a441');
  const s = sq(c);
  c.bg(t1);
  const cell = by(c, 14, 13, 12) * u;
  const [A, B] = zellige(W, H, cell);
  an(c.path(0, 0, W, H, A, alpha(t2, 0.9), 'Tile stars'), E('fade', 0, 800));
  an(c.path(0, 0, W, H, B, t3, 'Tile diamonds'), E('fade', 300, 800));
  const card = lc(k, 'card', '#fffaf0');
  const cx0 = s ? 14 * u : 10 * u, cw = W - 2 * cx0, cy0 = by(c, H * 0.22, H * 0.18, 14 * u), ch = H - 2 * cy0;
  an(c.rect(cx0, cy0, cw, ch, card, 'Card', { radius: s ? cw / 2 : 4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('pop', 300, 800));
  an(c.rect(cx0 + 2 * u, cy0 + 2 * u, cw - 4 * u, ch - 4 * u, { t: 'none' }, 'Card border', { radius: s ? cw / 2 : 3 * u, stroke: { c: alpha(t3, 0.8), w: 0.3 * u } }), E('fade', 600));
  const S = by(c, 12, 11, 7) * u;
  an(c.path(W / 2 - S / 2, cy0 + by(c, 7, 6, 7) * u, S, S, star8(S, 0.5 * u), on(t3, card, 2), 'Star badge'), E('pop', 800), LP('spin', 24000));
  const ink = on(dk(t1, 0.3), card), acc = on(t1, card, 3);
  tb(c, k, { x: cx0 + by(c, 7, 7, 12) * u, w: cw - 2 * by(c, 7, 7, 12) * u, y0: cy0 + S + by(c, 10, 9, 10) * u, y1: cy0 + ch - by(c, 7, 6, 12) * u, ink, muted: on('#5b6770', card), acc, head: gf(k, 'hf', G.dms), hs: by(c, 10, 9, 10), h2: gf(k, 'sf', SF.allura), h2s: 8, t0: 1100, cta: !!k.cta, scale: 1, anchor: s ? 'top' : 'middle' });
  fin(c, k, 7500);
}

/** Top-down Eid table: dates, tea glasses and a sweets plate around a greeting card. */
export function l5EdFeast(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const cloth = lc(k, 'cloth', pal.dark ? pal.bg : '#f6efe3');
  c.bg(cloth);
  const patt = lc(k, 'patt', pal.dark ? alpha('#ffffff', 0.06) : alpha(pal.accent, 0.08));
  let d = '';
  for (let y = 0, j = 0; y < H + 10 * u; y += 10 * u, j++) for (let x = (j % 2) * 5 * u; x < W + 10 * u; x += 10 * u) d += pp(s8(x, y, 2 * u));
  an(c.path(0, 0, W, H, d, patt, 'Cloth pattern'), E('fade', 0));
  const s = sq(c);
  const cardW = by(c, 72, 64, 60) * u, cardH = by(c, 70, 60, 54) * u, cx = (W - cardW) / 2, cy = (H - cardH) / 2;
  const P = (fx: number, fy: number) => [W * fx, H * fy] as Pt;
  // dates plate
  const pr = by(c, 17, 15, 12) * u, [px, py] = s ? P(0.17, 0.18) : P(0.24, 0.12);
  let dd = '';
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2, r0 = i ? pr * 0.42 : 0; dd += dateD(pr + Math.cos(a) * r0, pr + Math.sin(a) * r0, pr * 0.46, a + 0.6); }
  an([c.circle(px, py, pr, '#ffffff', 'Dates plate', { shadow: { c: alpha('#5b3a1f', 0.2), x: 0, y: 0.5 * u, blur: 1.6 * u } }), c.circle(px, py, pr * 0.82, { t: 'none' }, 'Plate ring', { stroke: { c: alpha(lc(k, 'gold', '#c9a24a'), 0.6), w: 0.3 * u } }), c.path(px - pr, py - pr, 2 * pr, 2 * pr, dd, '#6b3a1e', 'Dates')], E('pop', 200));
  // tea glasses
  const tw = by(c, 9, 8.5, 8) * u, th = tw * 1.6;
  const tg: Pt[] = s ? [[0.82, 0.14], [0.9, 0.3]] : [[0.76, 0.08], [0.86, 0.15]];
  tg.forEach(([fx, fy], i) => { const [g, t, sa] = teaGlass(tw, th); an([c.path(W * fx - tw / 2, H * fy, tw, th, sa, '#ffffff', `Saucer ${i + 1}`), c.path(W * fx - tw / 2, H * fy, tw, th, g, alpha('#ffffff', 0.85), `Tea glass ${i + 1}`), c.path(W * fx - tw / 2, H * fy, tw, th, t, '#b5521b', `Tea ${i + 1}`)], E('rise', 400 + i * 150)); });
  // sweets plate
  const sr = by(c, 18, 16, 12) * u, [sx, sy] = s ? P(0.84, 0.82) : P(0.72, 0.89);
  let sw = '', sw2 = '';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, x = sr + Math.cos(a) * sr * 0.5, y = sr + Math.sin(a) * sr * 0.5, q = sr * 0.18; const dia: Pt[] = [[x, y - q], [x + q, y], [x, y + q], [x - q, y]]; if (i % 2) sw += pp(dia); else sw2 += pp(dia); }
  an([c.circle(sx, sy, sr, lc(k, 'plate', '#1f6f78'), 'Sweets plate', { shadow: { c: alpha('#5b3a1f', 0.2), x: 0, y: 0.5 * u, blur: 1.6 * u } }), c.path(sx - sr, sy - sr, 2 * sr, 2 * sr, sw, '#f4d58d', 'Sweets'), c.path(sx - sr, sy - sr, 2 * sr, 2 * sr, sw2, '#e9a96b', 'Sweets 2'), c.circle(sx, sy, sr * 0.16, '#f7c6d0', 'Rose sweet')], E('pop', 600));
  // small bowl of pistachios / nuts
  const br = by(c, 10, 9, 8) * u, [bx, bY] = s ? P(0.14, 0.84) : P(0.2, 0.9);
  an([c.circle(bx, bY, br, '#f3e2c6', 'Bowl'), c.path(bx - br, bY - br, 2 * br, 2 * br, Array.from({ length: 9 }, (_, i) => pp(ellPts(br + Math.cos(i * 0.7) * br * 0.45 * (i % 3) / 2, br + Math.sin(i * 0.7) * br * 0.45 * (i % 3) / 2, br * 0.2, br * 0.13, i, 12))).join(''), '#8fae5a', 'Pistachios')], E('pop', 800));
  const card = lc(k, 'card', pal.dark ? pal.surface : '#ffffff');
  an(c.rect(cx, cy, cardW, cardH, card, 'Greeting card', { radius: 2 * u, shadow: { c: alpha('#5b3a1f', 0.25), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 300, 800));
  const { ink, muted } = inks(c, card), acc = on(lc(k, 'acc', pal.accent), card, 3);
  const S = 8 * u;
  an(c.path(W / 2 - S / 2, cy + 4 * u, S, S, crescent(S, 0.8, 0.28, -0.4), acc, 'Crescent'), E('pop', 900));
  tb(c, k, { x: cx + 6 * u, w: cardW - 12 * u, y0: cy + S + 6 * u, y1: cy + cardH - 5 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 8, h2: gf(k, 'sf', G.vibes), h2s: 6.6, t0: 1100, cta: !!k.cta, scale: 1 });
  fin(c, k, 7500);
}

/** Paper-cut layers of domes and minarets in deepening tones under a crescent; greeting in the sky. */
export function l5EdPaper(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = lc(k, 'sky', pal.dark ? pal.bg : '#f3d9b1');
  const deep = lc(k, 'deep', '#3a1c4a');
  c.bg(grad(180, lt(sky, 0.15), sky));
  const lightSky = !(on('#ffffff', sky, 3) === '#ffffff');
  const gold = lc(k, 'gold', lightSky ? '#b5761c' : '#f2c46d');
  const S = by(c, 20, 18, 14) * u;
  an(c.path(W * 0.72, by(c, 7, 6, 6) * u, S, S, crescent(S, 0.8, 0.28, -0.4), gold, 'Crescent'), E('rise', 200, 900), LP('breathe', 3000));
  const n = 4, lh = by(c, H * 0.46, H * 0.5, H * 0.5);
  for (let i = 0; i < n; i++) {
    const t = (i + 1) / n, col = i === n - 1 ? deep : lt(deep, 0.75 - i * 0.22), h = lh * (1 - i * 0.16);
    an(c.path(-2 * u, H - h, W + 4 * u, h, domes(W + 4 * u, h, i + 1, i % 2 ? 2 : 3), col, `Skyline layer ${i + 1}`, { shadow: { c: alpha('#000000', 0.18), x: 0, y: -0.4 * u, blur: 1.2 * u } }), E('rise', 150 + i * 180, 800));
    void t;
  }
  const ink = on(lightSky ? deep : '#fffaf0', [sky, lt(sky, 0.15)]), muted = on(lightSky ? lt(deep, 0.25) : '#eadfce', [sky, lt(sky, 0.15)]), acc = on(gold, sky, 3);
  tb(c, k, { x: 8 * u, w: by(c, W - 16 * u, W - 16 * u, W * 0.62), y0: by(c, 22, 20, 7) * u, y1: H - lh - 2 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 10, 9, 8.4), h2: gf(k, 'sf', G.sacr), h2s: 7, align: sq(c) ? 'left' : 'center', t0: 1000 });
  fin(c, k, 7500);
}

/** Eidi gift envelope: flap with a star seal, gift tag; bold greeting card behind it. */
export function l5EdEidi(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fdf1e6');
  c.bg(bg);
  const s = sq(c);
  const env = lc(k, 'env', '#0f6e5f'), gold = lc(k, 'gold', '#e2b04a');
  const ew = by(c, 80, 74, 62) * u, eh = ew * 0.62, ex = (W - ew) / 2, ey = s ? H - eh - 6 * u : H - eh - 14 * u;
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', env), bg, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: by(c, 12, 9, 6) * u, y1: ey - by(c, 8, 6, 4) * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 8.6), h2: gf(k, 'sf', G.vibes), h2s: 7.4, t0: 1100, cta: !!k.cta });
  // money/gift card peeking out
  an(c.rect(ex + ew * 0.12, ey - eh * 0.28, ew * 0.76, eh * 0.6, lc(k, 'note', '#fff7e0'), 'Gift card', { radius: 1 * u, stroke: { c: alpha(gold, 0.8), w: 0.3 * u } }), E('rise', 700, 800));
  an(c.path(ex + ew * 0.12, ey - eh * 0.28, ew * 0.76, eh * 0.6, mv(pp(s8(ew * 0.38, eh * 0.13, eh * 0.07)), 0, 0) + pp(rectP(ew * 0.06, eh * 0.06, ew * 0.18, eh * 0.02)) + pp(rectP(ew * 0.52, eh * 0.06, ew * 0.18, eh * 0.02)), alpha(gold, 0.9), 'Gift card print'), E('rise', 700, 800));
  an(c.rect(ex, ey, ew, eh, env, 'Envelope', { radius: 1.2 * u, shadow: { c: alpha('#000000', 0.22), x: 0, y: 1 * u, blur: 2.6 * u } }), E('rise', 300, 800));
  let pat = '';
  for (let y = eh * 0.2; y < eh; y += eh * 0.2) for (let x = ew * 0.08; x < ew; x += ew * 0.12) pat += pp(s8(x, y, eh * 0.04));
  an(c.path(ex, ey, ew, eh, pat, alpha('#ffffff', 0.1), 'Envelope pattern'), E('fade', 500));
  an(c.path(ex, ey, ew, eh, pp([[0, 0], [ew, 0], [ew / 2, eh * 0.52]]), dk(env, 0.15), 'Envelope flap'), E('fade', 500));
  const sr = eh * 0.17;
  an([c.path(ex + ew / 2 - sr, ey + eh * 0.52 - sr, 2 * sr, 2 * sr, star8(2 * sr), gold, 'Seal'), c.path(ex + ew / 2 - sr * 0.5, ey + eh * 0.52 - sr * 0.5, sr, sr, crescent(sr, 0.8, 0.28, -0.4), dk(env, 0.2), 'Seal crescent')], E('pop', 1000), LP('pulse', 2400));
  const tag = lab(k, 'tag', 'Eidi');
  const tt = T(c, tag, ex + ew * 0.06, ey + eh * 0.7, ew * 0.4, 5 * u, '#ffffff', { name: 'Envelope label', face: G.vibes(), lines: 1 });
  an(tt, E('fade', 1300));
  fin(c, k, 7500);
}

/* ============================== RAMADAN ============================== */

/** Sunset over the horizon with today's iftar time in big numerals, suhoor time below. */
export function l5RmIftar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const top = lc(k, 'top', '#2b2a5c'), low = lc(k, 'low', '#f08a5d');
  const hz = by(c, H * 0.5, H * 0.48, H * 0.46);
  c.bg(pal.dark ? pal.bg : '#1b1b3a');
  an(c.rect(0, 0, W, hz, grad(180, top, low), 'Sunset sky'), E('fade', 0, 800));
  an(c.path(0, 0, W, hz * 0.6, sparkles(W, hz * 0.6, c.r, 10, 0.5 * u, 1.4 * u), alpha('#ffffff', 0.6), 'First stars'), E('fade', 600), LP('neon', 2800));
  const sr = by(c, 22, 20, 17) * u;
  an(c.path(W / 2 - sr, hz - sr, 2 * sr, sr, pp(ellPts(sr, sr, sr, sr, 0, 36, Math.PI, Math.PI * 2)), lc(k, 'sun', '#ffd27a'), 'Setting sun'), E('rise', 200, 1200));
  const S = by(c, 10, 9, 8) * u;
  an(c.path(W * 0.78, hz * 0.18, S, S, crescent(S, 0.8, 0.28, -0.4), '#fff1c9', 'Crescent'), E('pop', 900), LP('breathe', 3000));
  const ground = lc(k, 'ground', '#1b1b3a');
  an(c.rect(0, hz, W, H - hz, ground, 'Ground'), E('fade', 0));
  an(c.path(0, hz - 3 * u, W, 6 * u, hillsD(W, 6 * u, 1.2, 0.3), ground, 'Horizon'), E('fade', 0));
  const ink = on('#ffffff', ground), muted = on('#c9c6e8', ground), acc = on(lc(k, 'acc', '#ffd27a'), ground, 3);
  const time = lab(k, 'iftar', '6:42 PM');
  const kick = T(c, k.kicker ?? 'Iftar today', 8 * u, hz + by(c, 8, 6, 5) * u, W - 16 * u, 3.6 * u, acc, { name: 'Kicker', role: 'label', align: 'center', lines: 1 });
  const tt = T(c, time, 6 * u, kick.y + kick.h + 1 * u, W - 12 * u, by(c, 26, 22, 15) * u, ink, { name: 'Iftar time', face: gf(k, 'nf', G.outfit), align: 'center', lines: 1 });
  an(kick, E('fade', 600)); an(tt, E('pop', 800, 700));
  const chips = parts(lab(k, 'chips', ''));
  let y = tt.y + tt.h + by(c, 4, 3, 2) * u;
  if (chips.length) {
    const cw = (W - 16 * u - (chips.length - 1) * 3 * u) / chips.length;
    chips.forEach((ch, i) => {
      const ci = ch.indexOf(': '), a = ci < 0 ? ch : ch.slice(0, ci), b = ci < 0 ? '' : ch.slice(ci + 2);
      const x = 8 * u + i * (cw + 3 * u), box = c.rect(x, y, cw, by(c, 16, 13, 12) * u, alpha('#ffffff', 0.08), `Chip ${i + 1}`, { radius: 2 * u, stroke: { c: alpha('#ffffff', 0.2), w: 0.2 * u } });
      const l1 = T(c, a ?? '', x + 2 * u, y + 2.4 * u, cw - 4 * u, 2.9 * u, muted, { name: `Chip label ${i + 1}`, role: 'label', align: 'center', lines: 1 });
      const l2 = T(c, b ?? '', x + 2 * u, l1.y + l1.h + 0.8 * u, cw - 4 * u, by(c, 6, 5, 4.4) * u, ink, { name: `Chip value ${i + 1}`, face: G.outfit(), align: 'center', lines: 1 });
      an([box, l1, l2], E('rise', 1100 + i * 200));
    });
    y += by(c, 16, 13, 12) * u + by(c, 5, 4, 3) * u;
  }
  tb(c, { head: k.head, head2: k.head2, sub: k.sub, note: k.note }, { x: 9 * u, w: W - 18 * u, y0: y, y1: H - 6 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 7, 6, 5), h2: gf(k, 'sf', G.vibes), h2s: 5, t0: 1500, scale: 1 });
  fin(c, k, 7500);
}

/** Thirty moon phases on a grid (the month's journey); today's day ringed; greeting above. */
export function l5RmPhases(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#101a33');
  c.bg(grad(180, bg, dk(bg, 0.3)));
  const gold = lc(k, 'gold', '#f2d184');
  const s = sq(c);
  const cols = s ? 10 : 6, rows = s ? 3 : 5, gx = 8 * u, gw = W - 2 * gx, cell = gw / cols;
  const gy = H - rows * cell - by(c, 12, 10, 7) * u;
  const today = Number(lab(k, 'day', '15'));
  let lit = '', dark = '';
  for (let i = 0; i < 30; i++) {
    const cc = i % cols, rr2 = Math.floor(i / cols), r = cell * 0.34, x = gx + cc * cell + cell / 2 - r, y = gy + rr2 * cell + cell / 2 - r;
    dark += disc(x + r, y + r, r, 24);
    lit += mv(moonLit(r, Math.min(0.98, (i + 1) / 29.5)), x, y);
  }
  an(c.path(0, 0, W, H, dark, alpha('#ffffff', 0.08), 'Moon discs'), E('fade', 100));
  an(c.path(0, 0, W, H, lit, gold, 'Moon phases'), E('wipe', 300, 1200));
  const ti = Math.max(1, Math.min(30, today)) - 1, tr = cell * 0.46;
  an(c.circle(gx + (ti % cols) * cell + cell / 2, gy + Math.floor(ti / cols) * cell + cell / 2, tr, { t: 'none' }, 'Today ring', { stroke: { c: '#ffffff', w: 0.35 * u } }), E('pop', 1300), LP('pulse', 1800));
  const lbl = T(c, lab(k, 'daylabel', `Day ${today} of 30`), gx, gy - by(c, 7, 6, 5.4) * u, gw, 3.2 * u, gold, { name: 'Day label', role: 'label', align: s ? 'left' : 'center', lines: 1 });
  an(lbl, E('fade', 1100));
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: lbl.y - by(c, 6, 5, 3) * u, ...LIGHT, acc: gold, head: gf(k, 'hf', SF.cinzel), hs: by(c, 9, 8, 7.4), h2: gf(k, 'sf', G.vibes), h2s: 7, align: s ? 'left' : 'center', t0: 700, kf: SF.cinzelR() });
  fin(c, k, 7500);
}

/** Still life for an iftar invite: bowl of dates, a glass of water, a folded napkin; invitation text above. */
export function l5RmDates(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f4ebdd');
  c.bg(bg);
  const s = sq(c);
  const table = lc(k, 'table', pal.dark ? dk(pal.bg, 0.3) : '#d9c3a3');
  const ty = by(c, H * 0.7, H * 0.66, H * 0.66);
  an(c.rect(0, ty, W, H - ty, table, 'Table'), E('fade', 0));
  an(c.rect(0, ty, W, 1 * u, alpha('#000000', 0.08), 'Table edge'), E('fade', 0));
  const bw = by(c, 46, 40, 34) * u, bh = bw * 0.5, bx = s ? W * 0.5 - bw * 0.2 : W * 0.38 - bw / 2, byy = ty - bh * 0.55;
  let dd = '';
  for (let i = 0; i < 9; i++) { const x = bw * (0.2 + (i % 5) * 0.15), y = bh * 0.08 - Math.floor(i / 5) * bh * 0.18 + (i % 2) * bh * 0.05; dd += dateD(x, y + bh * 0.1, bw * 0.2, (i % 3 - 1) * 0.5); }
  an(c.path(bx, byy - bh * 0.2, bw, bh * 0.5, dd, '#5e2f17', 'Dates'), E('drop', 600));
  an(c.path(bx, byy, bw, bh, pp([[0, bh * 0.12], [bw, bh * 0.12], ...ellPts(bw / 2, bh * 0.12, bw / 2, bh * 0.88, 0, 30, 0, Math.PI).slice(1)]), lc(k, 'bowl', '#1f6f78'), 'Bowl'), E('rise', 300));
  an(c.path(bx, byy, bw, bh, pp(ellPts(bw / 2, bh * 0.12, bw / 2, bh * 0.1, 0, 30)), dk(lc(k, 'bowl', '#1f6f78'), 0.2), 'Bowl rim'), E('rise', 300));
  an(c.path(bx, byy, bw, bh, thick(ellPts(bw / 2, bh * 0.55, bw * 0.4, bh * 0.2, 0, 24, 0.3, Math.PI - 0.3), bh * 0.04, false), alpha(lc(k, 'gold', '#e2b04a'), 0.9), 'Bowl band'), E('rise', 300));
  const gw = by(c, 14, 12, 11) * u, gh = gw * 1.6, gX = s ? W * 0.5 - bw * 0.2 - gw - 4 * u : W * 0.66, gY = ty - gh + 1 * u;
  an([c.path(gX, gY, gw, gh, pp([[0, 0], [gw, 0], [gw * 0.88, gh], [gw * 0.12, gh]]), alpha('#ffffff', 0.7), 'Glass'), c.path(gX, gY, gw, gh, pp([[gw * 0.05, gh * 0.3], [gw * 0.95, gh * 0.3], [gw * 0.88, gh * 0.97], [gw * 0.12, gh * 0.97]]), alpha('#7cc4e6', 0.6), 'Water')], E('rise', 500));
  const nw = by(c, 22, 20, 18) * u;
  an(c.path(s ? W * 0.84 - nw / 2 : W * 0.14, ty + 3 * u, nw, nw * 0.4, pp([[0, nw * 0.4], [nw * 0.2, 0], [nw, 0], [nw * 0.8, nw * 0.4]]), lc(k, 'napkin', '#c0504d'), 'Napkin'), E('pan', 700));
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', pal.accent), bg, 3);
  const S = 9 * u;
  an(c.path(s ? 8 * u : W / 2 - S / 2, 7 * u, S, S, crescent(S, 0.8, 0.28, -0.4), acc, 'Crescent'), E('pop', 200));
  tb(c, s ? k : { ...k, note: undefined }, { x: 8 * u, w: s ? W * 0.5 : W - 16 * u, y0: 7 * u + S + 3 * u, y1: s ? ty - 3 * u : byy - bh * 0.4, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 10, 9, 7.6), h2: gf(k, 'sf', G.vibes), h2s: 6.6, align: s ? 'left' : 'center', anchor: 'top', t0: 900, cta: !!k.cta });
  if (!s && (k.note)) { const n = T(c, k.note, 8 * u, ty + 12 * u, W - 16 * u, 3.6 * u, on('#3b2a1a', table), { name: 'Note', align: 'center', lines: 2 }); an(n, E('fade', 1700)); }
  fin(c, k, 7500);
}

/** Tall pointed arch in gold line work with a rosette in its crown; "Ramadan Kareem" inside. */
export function l5RmKareem(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#0b2e2b');
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.3), 0.5, 0.4, 0.9));
  const gold = lc(k, 'gold', '#e3bf6e');
  let field = '';
  for (let y = 0, j = 0; y < H + 8 * u; y += 8 * u, j++) for (let x = (j % 2) * 4 * u; x < W + 8 * u; x += 8 * u) field += disc(x, y, 0.25 * u, 8);
  an(c.path(0, 0, W, H, field, alpha(gold, 0.25), 'Dot field'), E('fade', 0));
  const aw = by(c, 78, 70, 62) * u, ah = by(c, H * 0.86, H * 0.86, H * 0.88), ax = (W - aw) / 2, ay = (H - ah) / 2;
  const t = 0.5 * u;
  an(c.path(ax, ay, aw, ah, pp(archPts(0, 0, aw, ah, 0.36)) + hole(archPts(t, t * 2, aw - 2 * t, ah - t * 2, 0.36)), gold, 'Arch outline'), E('wipe', 100, 1100));
  an(c.path(ax + 2.4 * u, ay + 4 * u, aw - 4.8 * u, ah - 4 * u, pp(archPts(0, 0, aw - 4.8 * u, ah - 4 * u, 0.36)) + hole(archPts(t * 0.6, t * 1.2, aw - 4.8 * u - t * 1.2, ah - 4 * u - t * 1.2, 0.36)), alpha(gold, 0.6), 'Arch inner'), E('wipe', 300, 1100));
  const R = by(c, 16, 14, 8.5) * u, rx = W / 2, ry = ay + ah * by(c, 0.2, 0.22, 0.2);
  let pet = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; pet += pp(ellPts(R + Math.cos(a) * R * 0.62, R + Math.sin(a) * R * 0.62, R * 0.36, R * 0.14, a, 18)); }
  an([c.path(rx - R, ry - R, 2 * R, 2 * R, pet, alpha(gold, 0.85), 'Rosette petals'), c.path(rx - R * 0.5, ry - R * 0.5, R, R, star8(R, 0.25 * u), gold, 'Rosette star'), c.path(rx - R * 0.22, ry - R * 0.22, R * 0.44, R * 0.44, crescent(R * 0.44, 0.8, 0.28, -0.4), gold, 'Rosette crescent')], E('pop', 700, 800), LP('spin', 40000));
  tb(c, k, { x: ax + 9 * u, w: aw - 18 * u, y0: ry + R + 5 * u, y1: ay + ah - 6 * u, ...LIGHT, acc: gold, head: gf(k, 'hf', SF.cinzel), hs: by(c, 10, 9, 8), h2: gf(k, 'sf', G.vibes), h2s: 8, t0: 1100, kf: SF.cinzelR(), cta: !!k.cta, ctaBg: gold, ctaFg: '#14201e', scale: 1 });
  fin(c, k, 7500);
}

/** Ramadan goals tracker: checklist with ticks, a progress ring for the days, notes line. */
export function l5RmTracker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f3efe6');
  c.bg(bg);
  const card = lc(k, 'card', pal.dark ? pal.surface : '#ffffff');
  const s = sq(c);
  const M = 7 * u;
  an(c.rect(M, M, W - 2 * M, H - 2 * M, card, 'Card', { radius: 3 * u, shadow: { c: alpha('#000000', 0.08), x: 0, y: 0.6 * u, blur: 2 * u } }), E('rise', 0));
  const { ink, muted } = inks(c, card), acc = on(lc(k, 'acc', pal.accent), card, 3);
  const R = by(c, 16, 13, 11) * u, rx = W - M - 7 * u - R, ry = M + 7 * u + R;
  const day = Number(lab(k, 'day', '12')), frac = Math.max(0.03, Math.min(1, day / 30));
  an(c.path(rx - R, ry - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 60)) + hole(ellPts(R, R, R * 0.8, R * 0.8, 0, 60)), alpha(acc, 0.15), 'Progress track'), E('fade', 200));
  const arcO = ellPts(R, R, R, R, 0, 48, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2), arcI = ellPts(R, R, R * 0.8, R * 0.8, 0, 48, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2).reverse();
  an(c.path(rx - R, ry - R, 2 * R, 2 * R, pp([...arcO, ...arcI]), acc, 'Progress arc'), E('wipe', 500, 900));
  const dn = T(c, String(day), rx - R, 0, 2 * R, R * 0.6, ink, { name: 'Day number', face: G.outfit(), align: 'center', lines: 1 });
  dn.y = ry - dn.h * 0.62;
  const dl = T(c, 'of 30', rx - R, dn.y + dn.h * 0.92, 2 * R, 2.6 * u, muted, { name: 'Day caption', role: 'label', align: 'center', lines: 1 });
  an([dn, dl], E('pop', 800));
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: M + 6 * u, w: rx - R - M - 10 * u, y0: M + 6 * u, y1: ry + R + 2 * u, ink, muted, acc, head: gf(k, 'hf', G.urban), hs: by(c, 8, 7, 6.4), h2: gf(k, 'sf', G.caveat), h2s: 6, align: 'left', anchor: 'top', t0: 300, scale: 1 });
  const items = k.items ?? [];
  const done = Number(lab(k, 'done', '3'));
  let y = Math.max(head.bottom, ry + R) + by(c, 8, 6, 4) * u;
  const bs = by(c, 9, 6, 5.4) * u, fs = by(c, 5.8, 4, 3.6) * u, gap = by(c, 10, 4.6, 3) * u;
  items.forEach((it, i) => {
    const [a, b] = it.split('|');
    const on_ = i < done;
    const box = c.rect(M + 6 * u, y, bs, bs, on_ ? acc : { t: 'none' }, `Box ${i + 1}`, { radius: bs / 2, stroke: { c: acc, w: 0.3 * u } });
    const objs: Obj[] = [box];
    if (on_) objs.push(c.path(M + 6 * u + bs * 0.18, y + bs * 0.18, bs * 0.64, bs * 0.64, checkD(bs * 0.64), on('#ffffff', acc), `Tick ${i + 1}`));
    const t = T(c, a ?? '', M + 9 * u + bs, y, W - 2 * M - 30 * u - bs, fs, ink, { name: `Goal ${i + 1}`, role: 'head', lines: 1 });
    t.y = y + (bs - t.h) / 2;
    objs.push(t);
    if (b) { const r2 = T(c, b, W - M - 26 * u, y, 20 * u, fs * 0.8, muted, { name: `Goal note ${i + 1}`, align: 'right', lines: 1 }); r2.y = y + (bs - r2.h) / 2; objs.push(r2); }
    an(objs, E('pan-right', 1000 + i * 220, 600));
    y += bs + gap;
    if (i < items.length - 1) { const ln = c.rect(M + 6 * u, y - gap / 2, W - 2 * M - 12 * u, 0.15 * u, alpha(ink, 0.12), `Rule ${i + 1}`); an(ln, E('fade', 1000 + i * 220)); }
  });
  if (k.note || k.sub) { const n = T(c, [k.sub, k.note].filter(Boolean).join(' · '), M + 6 * u, Math.max(y + 2 * u, H - M - 12 * u), W - 2 * M - 12 * u, 3.4 * u, muted, { name: 'Note', lines: 2 }); an(n, E('fade', 2400)); }
  void s;
  fin(c, k, 8000);
}

void [rr2u, poly, rectP, rrect, disc, G];
function rr2u() { return 0; }
