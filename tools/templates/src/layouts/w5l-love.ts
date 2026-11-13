/**
 * W5-L love & family occasions: Valentine's Day (posts, stories, 5x7 cards), anniversaries (posts, 5x7 invitations),
 * Mother's & Father's Day. Photo slots are empty drop-in frames (app.kind = 'frame') for the user's own pictures.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, on, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, lab, parts, thick, by, asp, dk, lt, lc,
  rectP, qpts, fin, G, gf, tb, mv, inks, LIGHT, laurel, frame, SF, dots, heartD, type Pt,
} from './w5l-kit.ts';
import { heartPts, heart, rose, tulip, leafPts, scallopDisc, rosetteSeal, tieD, bloom, heartsField } from './w4d-kit.ts';
import { polaroid } from './w4m-kit.ts';

const sq = (c: Ctx) => asp(c) === 'sq';

/* ============================== VALENTINE ============================== */

/** Open envelope with a love letter sliding up out of it; heart wax seal; handwriting on the letter. */
export function l5VlLetter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f9e1e4');
  c.bg(bg);
  an(c.path(0, 0, W, H, heartsField(W, H, c.r, 14, 2 * u, 5 * u), alpha(lc(k, 'env', '#d6455d'), 0.12), 'Hearts'), E('fade', 0), LP('breathe', 3600));
  const env = lc(k, 'env', '#d6455d');
  const ew = by(c, 82, 80, 76) * u, eh = ew * 0.62, ex = (W - ew) / 2, ey = H - eh - by(c, 12, 9, 6) * u;
  const lw = ew * 0.86, lx = (W - lw) / 2, ly = by(c, 12, 9, 6) * u, lh = ey + eh * 0.55 - ly;
  an(c.path(ex, ey - eh * 0.5, ew, eh * 0.5 + 1, pp([[0, eh * 0.5], [ew / 2, 0], [ew, eh * 0.5]]), dk(env, 0.18), 'Envelope flap'), E('fade', 0));
  an(c.rect(ex, ey, ew, eh, dk(env, 0.25), 'Envelope inside'), E('fade', 0));
  const paper = lc(k, 'paper', '#fffaf3');
  const letter = c.rect(lx, ly, lw, lh, paper, 'Letter', { radius: 0.6 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.4 * u } });
  an(letter, E('rise', 500, 1000));
  let lines = '';
  for (let y = ly + 10 * u; y < ey - 2 * u; y += 6 * u) lines += pp(rectP(lx + 5 * u, y, lw - 10 * u, 0.12 * u));
  an(c.path(0, 0, W, H, lines, alpha('#d6455d', 0.18), 'Letter lines'), E('rise', 500, 1000));
  const ink = on(lc(k, 'ink', '#3a1d2a'), paper), acc = on(env, paper, 3);
  tb(c, k, { x: lx + 6 * u, w: lw - 12 * u, y0: ly + 5 * u, y1: ey - 3 * u, ink, muted: on('#6b4a55', paper), acc, head: gf(k, 'hf', G.vibes), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.caveat), h2s: 6, t0: 1300, scale: 1, detail: G.caveat() });
  an(c.path(ex, ey, ew, eh, pp([[0, 0], [ew * 0.5, eh * 0.55], [ew, 0], [ew, eh], [0, eh]]), env, 'Envelope front', { shadow: { c: alpha('#000000', 0.15), x: 0, y: -0.3 * u, blur: 1 * u } }), E('rise', 200, 800));
  const sr = eh * 0.16;
  an([c.path(W / 2 - sr, ey + eh * 0.52 - sr, 2 * sr, 2 * sr, scallopDisc(sr, sr, sr, 12, 0.1), lc(k, 'seal', '#8e1b33'), 'Wax seal'), c.path(W / 2 - sr * 0.5, ey + eh * 0.52 - sr * 0.45, sr, sr * 0.92, heart(sr, sr * 0.92), alpha('#ffffff', 0.55), 'Seal heart')], E('pop', 1000), LP('pulse', 1800));
  const sig = k.brand ?? k.name;
  if (sig) { const t = T(c, sig, ex, ey + eh * 0.75, ew, 4 * u, on('#ffffff', env), { name: 'Signature', face: G.caveat(), align: 'center', lines: 1 }); an(t, E('fade', 1500)); }
  fin(c, k, 7500);
}

/** Conversation-heart candies with our own short messages scattered around a headline. */
export function l5VlCandy(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fff4f6');
  c.bg(bg);
  an(c.path(0, 0, W, H, dots(W, H, 14, Math.round(14 * H / W), 0.3 * u), alpha('#e05a7a', 0.15), 'Dots'), E('fade', 0));
  const words = parts(lab(k, 'words', 'Be mine|XOXO|Hug me|You + me|So sweet|Cutie|Call me|True love'));
  const cols = ['#ffc2d1', '#ffe08a', '#c7f0d8', '#cbd8ff', '#ffd3b0', '#e9d1ff', '#ffb3c1', '#d7f5a3'];
  const s = sq(c);
  const spots: [number, number, number][] = s
    ? [[0.13, 0.15, -12], [0.42, 0.1, 8], [0.75, 0.14, -6], [0.12, 0.86, 10], [0.46, 0.9, -8], [0.82, 0.85, 12], [0.88, 0.5, -10], [0.1, 0.5, 6]]
    : [[0.2, 0.08, -12], [0.72, 0.1, 8], [0.12, 0.25, 6], [0.84, 0.28, -10], [0.18, 0.78, 10], [0.78, 0.76, -6], [0.3, 0.92, -8], [0.74, 0.92, 12]];
  const hw = by(c, 24, 22, 20) * u, hh = hw * 0.92;
  spots.forEach(([fx, fy, rot], i) => {
    const x = W * fx - hw / 2, y = H * fy - hh / 2, col = cols[i % cols.length]!;
    const hP = c.path(x, y, hw, hh, heart(hw, hh), col, `Candy heart ${i + 1}`, { rot, shadow: { c: alpha('#b03a5b', 0.18), x: 0, y: 0.5 * u, blur: 1 * u } });
    const t = T(c, words[i % words.length], x + hw * 0.18, 0, hw * 0.64, hw * 0.16, dk(col, 0.6), { name: `Candy text ${i + 1}`, face: G.fred(), align: 'center', lines: 2, upper: true });
    t.y = y + hh * 0.42 - t.h / 2; t.rot = rot;
    c.overlapOk.add(t.id);
    an([hP, t], E('bounce', 200 + i * 130, 900), i % 3 === 0 ? LP('hop', 2200 + i * 200) : undefined);
  });
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', '#d6455d'), bg, 3);
  tb(c, k, { x: s ? 22 * u : 12 * u, w: s ? W - 44 * u : W - 24 * u, y0: s ? 24 * u : H * 0.36, y1: s ? H - 24 * u : H * 0.66, ink, muted, acc, head: gf(k, 'hf', G.shrik), hs: by(c, 12, 11, 9), h2: gf(k, 'sf', G.yellow), h2s: 7, t0: 1100, cta: !!k.cta, scale: 1 });
  fin(c, k, 7000);
}

/** One continuous ribbon that loops into a heart and trails off; greeting below. */
export function l5VlRibbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fdf6f0');
  c.bg(bg);
  const rib = lc(k, 'rib', pal.dark ? '#ff7a9a' : '#c8102e');
  const s = sq(c);
  const hw = by(c, 64, 58, 46) * u, hcx = s ? W * 0.3 : W / 2, hcy = by(c, H * 0.3, H * 0.32, H * 0.48);
  const hp = heartPts(hcx, hcy, hw, hw * 0.92, 0, 90);
  // start at the bottom tip and go around, then trail off to the right edge
  const tipI = hp.reduce((bi, p, i) => (p[1] > hp[bi]![1] ? i : bi), 0);
  const loop = [...hp.slice(tipI), ...hp.slice(0, tipI + 1)];
  const lead = qpts([0, hcy + hw * 0.55], loop[0]!, [hcx - hw * 0.6, hcy + hw * 0.7], 20);
  const tail = s ? qpts(loop[loop.length - 1]!, [hcx + hw * 0.7, H], [hcx + hw * 0.25, hcy + hw * 0.85], 20) : qpts(loop[loop.length - 1]!, [W, hcy + hw * 0.2], [hcx + hw * 0.7, hcy + hw * 0.9], 20);
  const path = thick([...lead, ...loop.slice(1), ...tail.slice(1)], by(c, 1.6, 1.5, 1.3) * u, false);
  an(c.path(0, 0, W, H, path, rib, 'Ribbon heart', { shadow: { c: alpha(rib, 0.35), x: 0, y: 0.5 * u, blur: 1 * u } }), E('wipe', 100, 1600));
  an(c.path(0, 0, W, H, sparkles(W, H * 0.7, c.r, 8, 1 * u, 2.4 * u), alpha(rib, 0.35), 'Sparkles'), E('fade', 900), LP('neon', 2600));
  const { ink, muted } = inks(c, bg), acc = on(rib, bg, 3);
  if (s) tb(c, k, { x: W * 0.58, w: W * 0.36, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1400, cta: !!k.cta });
  else tb(c, k, { x: 10 * u, w: W - 20 * u, y0: hcy + hw * 0.62, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1400, cta: !!k.cta });
  fin(c, k, 7000);
}

/** Two photos pegged to a string with heart clips (empty drop-in frames for your own pictures). */
export function l5VlPhotos(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fbe9e7');
  c.bg(grad(170, bg, dk(bg, 0.06)));
  const s = sq(c);
  const sy = by(c, H * 0.1, H * 0.1, H * 0.1), sag = 6 * u;
  const str: Pt[] = Array.from({ length: 41 }, (_, i) => [(i / 40) * W, sy + Math.sin((i / 40) * Math.PI) * sag] as Pt);
  an(c.path(0, sy - 1 * u, W, sag + 2 * u, mv(thick(str, 0.25 * u, false), 0, -sy + 1 * u), alpha(pal.dark ? '#ffffff' : '#5a3a3a', 0.6), 'String'), E('wipe', 0, 800));
  const pw = by(c, 40, 38, 34) * u;
  const ps: [number, number][] = [[W * 0.3, -4], [W * 0.7, 5]];
  const clip = lc(k, 'clip', '#e0435f');
  let bottom = 0;
  ps.forEach(([x, rot], i) => {
    const yAt = sy + Math.sin((x / W) * Math.PI) * sag;
    const p = polaroid(c, x, yAt + pw * 0.62, pw, rot, 'none', { ratio: 1.1 });
    const hs = 6 * u;
    const cl = c.path(x - hs / 2, yAt - hs * 0.3, hs, hs * 0.92, heart(hs, hs * 0.92), clip, `Heart clip ${i + 1}`);
    an([p.card, p.fr, cl], E('drop', 300 + i * 250, 900), LP('wobble', 3000 + i * 400));
    bottom = Math.max(bottom, yAt + pw * 0.62 + p.h / 2);
  });
  const { ink, muted } = inks(c, bg), acc = on(clip, bg, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: bottom + by(c, 5, 4, 2) * u, y1: H - 6 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 10, 9, 8.4), h2: gf(k, 'sf', G.vibes), h2s: by(c, 8, 7, 7), t0: 1100 });
  fin(c, k, 7500);
}

/** "Admit two" date-night ticket with a perforated stub, seat row and barcode-free details. */
export function l5VlTicket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#2b0f1e');
  c.bg(bg);
  an(c.path(0, 0, W, H, heartsField(W, H, c.r, 18, 1.6 * u, 4 * u), alpha('#ffffff', 0.07), 'Hearts'), E('fade', 0));
  const s = sq(c);
  const tk = lc(k, 'ticket', '#f7d6dc'), acc0 = lc(k, 'acc', '#b3123b');
  const tw = by(c, 76, 72, 84) * u, th = by(c, H * 0.78, H * 0.8, H * 0.62), tx = (W - tw) / 2, ty = (H - th) / 2;
  const stubH = s ? 0 : th * 0.2, stubW = s ? tw * 0.26 : 0;
  const nr = 3.2 * u;
  const body = pp(rrect(0, 0, tw, th, 2.4 * u)) + (s ? hole(ellPts(tw - stubW, 0, nr, nr, 0, 20)) + hole(ellPts(tw - stubW, th, nr, nr, 0, 20)) : hole(ellPts(0, th - stubH, nr, nr, 0, 20)) + hole(ellPts(tw, th - stubH, nr, nr, 0, 20)));
  an(c.path(tx, ty, tw, th, body, tk, 'Ticket', { shadow: { c: alpha('#000000', 0.35), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 100, 900));
  let perf = '';
  if (s) for (let y = nr * 1.6; y < th - nr * 1.6; y += 2.2 * u) perf += pp(rectP(tw - stubW - 0.15 * u, y, 0.3 * u, 1.1 * u));
  else for (let x = nr * 1.6; x < tw - nr * 1.6; x += 2.2 * u) perf += pp(rectP(x, th - stubH - 0.15 * u, 1.1 * u, 0.3 * u));
  an(c.path(tx, ty, tw, th, perf, alpha(acc0, 0.5), 'Perforation'), E('fade', 500));
  an(c.rect(tx + 2 * u, ty + 2 * u, tw - 4 * u - stubW, th - 4 * u - stubH, { t: 'none' }, 'Ticket border', { radius: 1.4 * u, stroke: { c: alpha(acc0, 0.5), w: 0.25 * u } }), E('fade', 600));
  const ink = on('#3a0f1f', tk), muted = on('#6b3a48', tk), acc = on(acc0, tk, 4.6);
  tb(c, k, { x: tx + 7 * u, w: tw - 14 * u - stubW, y0: ty + 6 * u, y1: ty + th - stubH - 6 * u, ink, muted, acc, head: gf(k, 'hf', G.black), hs: by(c, 10, 9, 8), h2: gf(k, 'sf', G.vibes), h2s: 7.4, t0: 900, scale: 1 });
  const adm = lab(k, 'admit', 'Admit two');
  if (s) {
    const t = T(c, adm, tx + tw - stubW, 0, th * 0.8, 4.4 * u, acc, { name: 'Stub text', role: 'label', align: 'center', lines: 1 });
    t.rot = 90; t.x = tx + tw - stubW / 2 - t.w / 2; t.y = ty + th / 2 - t.h / 2;
    c.overlapOk.add(t.id);
    an(t, E('fade', 1300));
    const hs2 = stubW * 0.4;
    an(c.path(tx + tw - stubW / 2 - hs2 / 2, ty + 5 * u, hs2, hs2 * 0.92, heart(hs2, hs2 * 0.92), acc0, 'Stub heart'), E('pop', 1400), LP('pulse', 1600));
  } else {
    const t = T(c, adm, tx + 6 * u, ty + th - stubH + 4 * u, tw - 12 * u, 5 * u, acc, { name: 'Stub text', role: 'label', align: 'center', lines: 1 });
    an(t, E('fade', 1300));
    const no = T(c, lab(k, 'seat', 'Row H · Seats 7 & 8'), tx + 6 * u, t.y + t.h + 1.5 * u, tw - 12 * u, 3.6 * u, muted, { name: 'Seats', align: 'center', lines: 1 });
    an(no, E('fade', 1400));
  }
  fin(c, k, 7000);
}

/** Kraft-wrapped bouquet of roses and tulips with a ribbon tie; greeting beside / above. */
export function l5VlBouquet(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f6efe9');
  c.bg(bg);
  const s = sq(c);
  const bw = by(c, 70, 64, 54) * u, bh = bw * 1.25, bx = s ? W - bw - 2 * u : (W - bw) / 2, byy = H - bh - by(c, 4, 3, 2) * u;
  const cx = bw / 2, knot: Pt = [cx, bh * 0.62];
  const heads: [number, number, number, 'r' | 't'][] = [[cx, bh * 0.14, bw * 0.14, 'r'], [cx - bw * 0.22, bh * 0.22, bw * 0.12, 't'], [cx + bw * 0.22, bh * 0.2, bw * 0.13, 'r'], [cx - bw * 0.1, bh * 0.32, bw * 0.12, 'r'], [cx + bw * 0.1, bh * 0.34, bw * 0.11, 't'], [cx - bw * 0.34, bh * 0.36, bw * 0.1, 'r'], [cx + bw * 0.34, bh * 0.36, bw * 0.1, 't']];
  let stems = '', leaves = '', outer = '', inner = '', swirl = '', tul = '';
  heads.forEach(([x, y, r, kind], i) => {
    stems += thick(qpts([x, y], knot, [(x + cx) / 2, (y + knot[1]) / 2]), bw * 0.012, false);
    if (kind === 'r') { const [o, n, w] = rose(x, y, r); outer += o; inner += n; swirl += w; } else tul += tulip(x, y + r * 0.3, r * 1.4, r * 1.6);
    if (i < 4) leaves += pp(leafPts(x, y + r, (i % 2 ? -0.3 : -2.8), r * 1.6, r * 0.6));
  });
  const rc = lc(k, 'rose', '#c8102e'), tc = lc(k, 'tulip', '#f28fa8');
  an(c.path(bx, byy, bw, bh, stems + leaves, lc(k, 'leaf', '#4f7a4a'), 'Stems and leaves'), E('rise', 300, 900));
  an([c.path(bx, byy, bw, bh, outer, rc, 'Roses'), c.path(bx, byy, bw, bh, inner, dk(rc, 0.12), 'Rose centres'), c.path(bx, byy, bw, bh, swirl, alpha('#000000', 0.25), 'Rose swirls'), c.path(bx, byy, bw, bh, tul, tc, 'Tulips')], E('pop', 600, 800), LP('breathe', 3000));
  const kraft = lc(k, 'wrap', '#d9b38c');
  an(c.path(bx, byy, bw, bh, pp([[bw * 0.08, bh * 0.4], [bw * 0.92, bh * 0.4], [bw * 0.58, bh], [bw * 0.42, bh]]), kraft, 'Kraft wrap'), E('rise', 200, 900));
  an(c.path(bx, byy, bw, bh, pp([[bw * 0.08, bh * 0.4], [bw * 0.36, bh * 0.4], [bw * 0.48, bh], [bw * 0.42, bh]]), dk(kraft, 0.1), 'Wrap fold'), E('rise', 200, 900));
  const rib = lc(k, 'ribbon', '#e0435f');
  an(c.path(bx, byy, bw, bh, pp(ellPts(cx - bw * 0.07, bh * 0.66, bw * 0.08, bw * 0.04, -0.4, 20)) + pp(ellPts(cx + bw * 0.07, bh * 0.66, bw * 0.08, bw * 0.04, 0.4, 20)) + disc(cx, bh * 0.66, bw * 0.025) + pp([[cx - bw * 0.02, bh * 0.66], [cx - bw * 0.1, bh * 0.8], [cx - bw * 0.06, bh * 0.81], [cx, bh * 0.68]]) + pp([[cx + bw * 0.02, bh * 0.66], [cx + bw * 0.1, bh * 0.8], [cx + bw * 0.06, bh * 0.81], [cx, bh * 0.68]]), rib, 'Ribbon bow'), E('pop', 1000));
  const { ink, muted } = inks(c, bg), acc = on(rc, bg, 3);
  if (s) tb(c, k, { x: 8 * u, w: W - bw - 10 * u, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1200, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: byy + bh * 0.08, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1200, cta: !!k.cta });
  fin(c, k, 7500);
}

/* ============================== ANNIVERSARY ============================== */

/** Big milestone number inside a laurel wreath with a ribbon banner; for couples or businesses. */
export function l5AnBadge(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : pal.bg);
  c.bg(radial(lt(bg, 0.06), dk(bg, 0.06), 0.5, 0.4, 0.9));
  const gold = lc(k, 'gold', pal.dark ? '#e6c47a' : on(pal.accent, bg, 3));
  const s = sq(c);
  const R = by(c, 34, 32, 26) * u, cx = W / 2, cy = by(c, H * 0.36, H * 0.34, H * 0.36);
  an([c.path(cx - R * 1.15, cy - R, R * 1.1, R * 2, laurel(R * 1.1, R * 2), gold, 'Laurel left'), c.path(cx + R * 0.05, cy - R, R * 1.1, R * 2, laurel(R * 1.1, R * 2, true), gold, 'Laurel right')], E('wipe', 100, 1100));
  const num = T(c, lab(k, 'num', '10'), cx - R * 0.8, 0, R * 1.6, R * 1.05, on(pal.ink, bg), { name: 'Milestone number', face: gf(k, 'nf', G.dms), align: 'center', lines: 1 });
  num.y = cy - num.h * 0.62;
  an(num, E('stomp', 700, 600));
  const unit = T(c, lab(k, 'unit', 'years'), cx - R * 0.8, num.y + num.h * 1.0, R * 1.6, 3.6 * u, gold, { name: 'Milestone unit', role: 'label', align: 'center', lines: 1 });
  an(unit, E('fade', 1000));
  const bw = R * 2.6, bh = 9 * u, bx = cx - bw / 2, by0 = cy + R * 0.92;
  const rib = lc(k, 'ribbon', pal.accent);
  an([c.path(bx, by0 + bh * 0.3, bw, bh, pp([[0, 0], [bw * 0.14, 0], [bw * 0.14, bh], [0, bh], [bw * 0.05, bh / 2]]) + pp([[bw, 0], [bw * 0.86, 0], [bw * 0.86, bh], [bw, bh], [bw * 0.95, bh / 2]]), dk(rib, 0.2), 'Ribbon tails'), c.rect(bx + bw * 0.1, by0, bw * 0.8, bh, rib, 'Ribbon')], E('rise', 900));
  const rt = T(c, k.kicker ?? 'Happy anniversary', bx + bw * 0.12, by0, bw * 0.76, 3.4 * u, on('#ffffff', rib), { name: 'Ribbon text', role: 'label', align: 'center', lines: 1 });
  rt.y = by0 + (bh - rt.h) / 2;
  an(rt, E('fade', 1100));
  const { ink, muted } = inks(c, bg);
  tb(c, { head: k.head, head2: k.head2, sub: k.sub, date: k.date, place: k.place, note: k.note }, { x: 10 * u, w: W - 20 * u, y0: by0 + bh + by(c, 6, 5, 3) * u, y1: H - 6 * u, ink, muted, acc: gold, head: gf(k, 'hf', G.dms), hs: by(c, 8, 7, s ? 6 : 7), h2: gf(k, 'sf', G.vibes), h2s: 6, t0: 1300, scale: 1 });
  fin(c, k, 7500);
}

/** Open heart locket on a chain with two heart-shaped drop-in photo frames. */
export function l5AnLocket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f3ece6');
  c.bg(bg);
  const gold = lc(k, 'gold', '#c9a24a');
  const s = sq(c);
  const hw = by(c, 36, 34, 28) * u, gap = 3 * u, cy = by(c, H * 0.3, H * 0.3, H * 0.34);
  const lx = W / 2 - hw - gap / 2, rx = W / 2 + gap / 2;
  const chain: Pt[] = Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [W * 0.2 + t * W * 0.6, cy - hw * 0.6 - Math.sin(t * Math.PI) * hw * 0.5 * -1 - hw * 0.5] as Pt; });
  let links = '';
  chain.forEach(([x, y], i) => { if (i % 2 === 0) links += pp(ellPts(x, y, 0.8 * u, 0.5 * u, 0.4, 10)) + hole(ellPts(x, y, 0.4 * u, 0.2 * u, 0.4, 8)); });
  an(c.path(0, 0, W, H, links, gold, 'Chain'), E('fade', 0, 700));
  const objs: Obj[] = [];
  for (const [x, i] of [[lx, 0], [rx, 1]] as [number, number][]) {
    objs.push(c.path(x - 1 * u, cy - hw * 0.46 - 1 * u, hw + 2 * u, hw * 0.92 + 2 * u, heart(hw + 2 * u, hw * 0.92 + 2 * u), gold, `Locket half ${i + 1}`, { shadow: { c: alpha('#000000', 0.2), x: 0, y: 0.6 * u, blur: 1.6 * u } }));
    objs.push(frame(c, x + 1 * u, cy - hw * 0.46 + 1 * u, hw - 2 * u, hw * 0.92 - 2 * u, 'heart', 'none', { name: `Photo frame ${i + 1}` }));
  }
  an(c.circle(W / 2, cy - hw * 0.5, 1.4 * u, gold, 'Hinge'), E('pop', 300));
  an(objs, E('pop', 300, 900));
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', '#9e4f5c'), bg, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: cy + hw * 0.5 + by(c, 7, 6, 4) * u, y1: H - 7 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 10, 9, s ? 7 : 8.4), h2: gf(k, 'sf', G.vibes), h2s: by(c, 8, 7, 6), t0: 1100, cta: !!k.cta });
  fin(c, k, 7500);
}

/** Faceted milestone gem (paper, crystal, ruby, sapphire, gold, diamond …) with the year name. */
export function l5AnGem(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const gem = lc(k, 'gem', '#c8102e');
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#14121c');
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.25), 0.5, 0.35, 0.9));
  const s = sq(c);
  const gw = by(c, 52, 48, 40) * u, gh = gw * 0.82, gx = (W - gw) / 2, gy = by(c, H * 0.1, H * 0.1, H * 0.08);
  const top = gh * 0.32;
  const crown: Pt[] = [[gw * 0.22, 0], [gw * 0.78, 0], [gw, top], [0, top]];
  const pav: Pt[] = [[0, top], [gw, top], [gw / 2, gh]];
  const fA = pp([[gw * 0.22, 0], [gw * 0.38, top], [0, top]]) + pp([[gw * 0.5, 0], [gw * 0.62, top], [gw * 0.38, top]]) + pp([[gw * 0.78, 0], [gw, top], [gw * 0.62, top]]);
  const fB = pp([[0, top], [gw * 0.38, top], [gw / 2, gh]]) + pp([[gw * 0.62, top], [gw, top], [gw / 2, gh]]);
  an(c.ellipse(gx - gw * 0.3, gy - gh * 0.2, gw * 1.6, gh * 1.5, radial(alpha(gem, 0.35), alpha(gem, 0)), 'Gem glow'), E('fade', 300), LP('breathe', 2800));
  an([c.path(gx, gy, gw, gh, pp(crown) + pp(pav), gem, 'Gem'), c.path(gx, gy, gw, gh, fA, lt(gem, 0.3), 'Gem facets light'), c.path(gx, gy, gw, gh, fB, dk(gem, 0.25), 'Gem facets dark'), c.path(gx, gy, gw, gh, pp([[gw * 0.3, top * 0.25], [gw * 0.42, top * 0.25], [gw * 0.36, top * 0.8]]), alpha('#ffffff', 0.7), 'Gem shine')], E('pop', 200, 900));
  an(c.path(gx - 6 * u, gy - 3 * u, gw + 12 * u, gh + 6 * u, mv(sparklesAt(gw + 12 * u, gh + 6 * u, 1.6 * u), 0, 0), '#ffffff', 'Glints'), E('fade', 1000), LP('neon', 1800));
  const name = T(c, lab(k, 'gemname', 'Ruby'), 8 * u, gy + gh + by(c, 7, 5, 4) * u, W - 16 * u, by(c, 12, 11, 9) * u, lt(gem, 0.45), { name: 'Gem name', face: gf(k, 'nf', SF.cinzel), align: 'center', lines: 1 });
  an(name, E('rise', 900));
  tb(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub, note: k.note }, { x: 10 * u, w: W - 20 * u, y0: name.y + name.h + 3 * u, y1: H - 7 * u, ...LIGHT, acc: lt(gem, 0.5), head: gf(k, 'hf', G.dms), hs: by(c, 8, 7, s ? 6 : 7), h2: gf(k, 'sf', G.vibes), h2s: 6.4, t0: 1200, scale: 1 });
  fin(c, k, 7500);
}
function sparklesAt(w: number, h: number, s: number): string {
  const pts: Pt[] = [[0.08, 0.2], [0.92, 0.12], [0.86, 0.7], [0.12, 0.8]];
  return pts.map(([fx, fy]) => { const x = w * fx, y = h * fy; return pp([[x, y - s], [x + s * 0.25, y - s * 0.25], [x + s, y], [x + s * 0.25, y + s * 0.25], [x, y + s], [x - s * 0.25, y + s * 0.25], [x - s, y], [x - s * 0.25, y - s * 0.25]]); }).join('');
}

/** Anniversary party invitation: arch panel with giant outline numerals behind the names and details. */
export function l5AnInvite(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.bg);
  c.bg(bg);
  const panel = lc(k, 'panel', pal.dark ? pal.surface : '#ffffff');
  const acc0 = lc(k, 'gold', pal.dark ? '#e6c47a' : pal.accent);
  const aw = W - 16 * u, ah = H - 16 * u, ax = 8 * u, ay = 8 * u;
  an(c.path(ax, ay, aw, ah, pp([[0, ah], [0, aw / 2], ...ellPts(aw / 2, aw / 2, aw / 2, aw / 2, 0, 40, Math.PI, Math.PI * 2).slice(1), [aw, ah]]), panel, 'Arch panel', { shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('rise', 0, 900));
  an(c.path(ax + 2 * u, ay + 2 * u, aw - 4 * u, ah - 4 * u, pp([[0, ah - 4 * u], [0, (aw - 4 * u) / 2], ...ellPts((aw - 4 * u) / 2, (aw - 4 * u) / 2, (aw - 4 * u) / 2, (aw - 4 * u) / 2, 0, 40, Math.PI, Math.PI * 2).slice(1), [aw - 4 * u, ah - 4 * u]]) + hole([[0.3 * u, ah - 4.3 * u], [0.3 * u, (aw - 4 * u) / 2], ...ellPts((aw - 4 * u) / 2, (aw - 4 * u) / 2, (aw - 4 * u) / 2 - 0.3 * u, (aw - 4 * u) / 2 - 0.3 * u, 0, 40, Math.PI, Math.PI * 2).slice(1), [aw - 4.3 * u, ah - 4.3 * u]]), alpha(acc0, 0.7), 'Arch line'), E('wipe', 300, 900));
  const big = T(c, lab(k, 'num', '25'), ax, ay + by(c, 14, 10, 8) * u, aw, by(c, 46, 44, 40) * u, alpha(acc0, 0.26), { name: 'Big numerals', face: gf(k, 'nf', G.dms), align: 'center', lines: 1 });
  c.overlapOk.add(big.id);
  an(big, E('fade', 400, 900));
  const { ink, muted } = inks(c, panel), acc = on(acc0, panel, 3);
  tb(c, k, { x: ax + 9 * u, w: aw - 18 * u, y0: ay + by(c, 24, 20, 18) * u, y1: ay + ah - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 9, 9, 12), h2: gf(k, 'sf', G.vibes), h2s: 8, t0: 900, cta: !!k.cta, scale: 1 });
  fin(c, k, 7500);
}

/* ============================== MOTHER'S / FATHER'S DAY ============================== */

/** Window-box planter where tulips grow up one by one; greeting above. */
export function l5MdGarden(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fdf3ee');
  c.bg(bg);
  const s = sq(c);
  const pw = by(c, 80, 76, 70) * u, ph = by(c, 14, 12, 11) * u, px = (W - pw) / 2, py = H - ph - by(c, 10, 8, 6) * u;
  const n = 5, cols = [lc(k, 'f1', '#f28fa8'), lc(k, 'f2', '#f6c453'), lc(k, 'f3', '#e2557a'), lc(k, 'f4', '#b892e8'), lc(k, 'f5', '#ff9b6a')];
  const stemH = by(c, 40, 32, 26) * u;
  for (let i = 0; i < n; i++) {
    const x = px + pw * (0.12 + i * 0.19), h = stemH * (0.8 + ((i * 37) % 5) / 10), top = py - h;
    const lean = (i - 2) * 0.04;
    const st = thick(qpts([x, py], [x + lean * h, top], [x - lean * h * 0.5, py - h * 0.5]), 0.7 * u, false);
    const lv = pp(leafPts(x, py - h * 0.25, -Math.PI / 2 + (i % 2 ? 0.5 : -0.5), h * 0.42, h * 0.12));
    const head = i % 2 ? bloom(x + lean * h, top, 5 * u, 6, i)[0] : tulip(x + lean * h, top + 2 * u, 8 * u, 9 * u);
    const cen = i % 2 ? bloom(x + lean * h, top, 5 * u, 6, i)[1] : '';
    an([c.path(0, 0, W, H, st + lv, lc(k, 'leaf', '#5f8f5a'), `Stem ${i + 1}`), c.path(0, 0, W, H, head, cols[i]!, `Flower ${i + 1}`), ...(cen ? [c.path(0, 0, W, H, cen, '#f9e27d', `Flower centre ${i + 1}`)] : [])], E('rise', 300 + i * 200, 800), i === 2 ? LP('wobble', 2600) : undefined);
  }
  const pot = lc(k, 'pot', '#c86b4a');
  an([c.rect(px, py, pw, ph, pot, 'Planter', { radius: 1 * u }), c.rect(px - 2 * u, py - 1.5 * u, pw + 4 * u, 3 * u, dk(pot, 0.12), 'Planter rim', { radius: 0.8 * u })], E('rise', 100));
  const lbl = lab(k, 'pot', '');
  if (lbl) { const t = T(c, lbl, px, py + 2 * u, pw, ph * 0.5, on('#ffffff', pot), { name: 'Planter label', face: G.caveat(), align: 'center', lines: 1 }); t.y = py + (ph - t.h) / 2 + 0.5 * u; an(t, E('fade', 1400)); }
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', '#c2416b'), bg, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: py - stemH * 1.3 - 4 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, s ? 8 : 9), h2: gf(k, 'sf', G.vibes), h2s: by(c, 9, 8, 7), t0: 1300, cta: !!k.cta });
  fin(c, k, 7500);
}

/** Cosy still life: teacup with rising steam and a little vase; greeting beside / above. */
export function l5MdTea(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#eef2ea');
  c.bg(bg);
  const s = sq(c);
  const ty = by(c, H * 0.74, H * 0.72, H * 0.72);
  const table = lc(k, 'table', dk(bg, 0.08));
  an(c.rect(0, ty, W, H - ty, table, 'Table'), E('fade', 0));
  const cw = by(c, 40, 36, 30) * u, chh = cw * 0.62, cx = s ? W * 0.62 : W * 0.55 - cw / 2, cyy = ty - chh * 0.9;
  const cup = lc(k, 'cup', '#ffffff'), pat = lc(k, 'pattern', '#e2557a');
  an([c.path(cx, cyy, cw, chh, pp([[0, 0], [cw * 0.8, 0], ...ellPts(cw * 0.4, 0, cw * 0.4, chh, 0, 30, 0, Math.PI).slice(1)]), cup, 'Cup', { shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 1.4 * u } }), c.path(cx, cyy, cw, chh, pp(ellPts(cw * 0.88, chh * 0.32, cw * 0.14, chh * 0.24, 0, 24)) + hole(ellPts(cw * 0.88, chh * 0.32, cw * 0.08, chh * 0.15, 0, 20)), cup, 'Cup handle'), c.path(cx, cyy, cw, chh, Array.from({ length: 4 }, (_, i) => heartD(cw * 0.1, cw * 0.09).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + cw * (0.12 + i * 0.16)) * 10) / 10} ${Math.round((Number(b) + chh * 0.3) * 10) / 10}`)).join(''), pat, 'Cup hearts'), c.path(cx - cw * 0.1, cyy + chh * 0.92, cw, chh * 0.2, pp(ellPts(cw * 0.5, chh * 0.1, cw * 0.5, chh * 0.1, 0, 30)), cup, 'Saucer')], E('rise', 200, 800));
  const steam = [0, 1, 2].map((i) => thick(Array.from({ length: 13 }, (_, j) => [cw * (0.22 + i * 0.18) + Math.sin(j / 2 + i) * cw * 0.03, -j * chh * 0.08] as Pt), 0.5 * u, false)).join('');
  an(c.path(cx, cyy - chh * 1.1, cw, chh * 1.1, mv(steam, 0, chh * 1.05), alpha(on('#9aa59a', bg, 1.6), 0.7), 'Steam'), E('rise', 900), LP('hop', 2200));
  const vw = by(c, 14, 12, 10) * u, vh = vw * 1.3, vx = s ? W * 0.9 - vw : W * 0.18, vy = ty - vh;
  an(c.path(vx, vy, vw, vh, pp([[vw * 0.3, 0], [vw * 0.7, 0], [vw * 0.66, vh * 0.25], [vw, vh * 0.6], [vw * 0.8, vh], [vw * 0.2, vh], [0, vh * 0.6], [vw * 0.34, vh * 0.25]]), lc(k, 'vase', '#7fb3c8'), 'Vase'), E('rise', 400));
  const [p1, c1] = bloom(vw * 0.5, -vh * 0.5, vw * 0.3, 5, 0.3), [p2, c2] = bloom(vw * 0.15, -vh * 0.2, vw * 0.22, 5, 0.1), [p3, c3] = bloom(vw * 0.85, -vh * 0.25, vw * 0.24, 5, 0.6);
  an([c.path(vx, vy - vh, vw, vh, mv(thick([[vw * 0.5, vh], [vw * 0.5, vh * 0.5]], 0.4 * u, false) + thick([[vw * 0.45, vh], [vw * 0.15, vh * 0.8]], 0.4 * u, false) + thick([[vw * 0.55, vh], [vw * 0.85, vh * 0.75]], 0.4 * u, false), 0, 0), '#5f8f5a', 'Vase stems'), c.path(vx, vy - vh, vw, vh, mv(p1 + p2 + p3, 0, vh), lc(k, 'bloom', '#f6a5b5'), 'Vase blooms'), c.path(vx, vy - vh, vw, vh, mv(c1 + c2 + c3, 0, vh), '#f9e27d', 'Bloom centres')], E('pop', 700));
  const { ink, muted } = inks(c, bg), acc = on(pat, bg, 3);
  if (s) tb(c, k, { x: 8 * u, w: W * 0.46, y0: 8 * u, y1: ty - 4 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1100, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: cyy - chh * 1.2, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1100, cta: !!k.cta });
  if (!s && k.note) { const t = T(c, k.note, 9 * u, ty + 6 * u, W - 18 * u, 4 * u, on(pal.ink, table), { name: 'Note', face: G.caveat(), align: 'center', lines: 2 }); an(t, E('fade', 1800)); }
  fin(c, k, 7500);
}

/** "Things I love about you" note with a taped drop-in photo and a pressed flower. */
export function l5MdNote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#e9dfd3');
  c.bg(bg);
  const s = sq(c);
  const paper = lc(k, 'paper', '#fffdf8');
  const nx = 8 * u, ny = 8 * u, nw = W - 16 * u, nh = H - 16 * u;
  an(c.rect(nx, ny, nw, nh, paper, 'Note card', { radius: 1 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('rise', 0));
  const pw = by(c, 44, 40, 34) * u;
  const pcx = s ? nx + nw - pw * 0.62 : W / 2, pcy = s ? ny + pw * 0.66 : ny + pw * 0.7;
  const p = polaroid(c, pcx, pcy, pw, s ? 5 : -3, 'none', { ratio: 1 });
  an([p.card, p.fr], E('drop', 300, 900));
  const tapeD = pp([[0, 0], [10 * u, 0], [10 * u, 3 * u], [0, 3 * u]]);
  an(c.path(pcx - 5 * u, pcy - p.h / 2 - 1.6 * u, 10 * u, 3 * u, tapeD, alpha(lc(k, 'tape', '#f2c4ce'), 0.85), 'Tape', { rot: -4 }), E('fade', 700));
  const fl = by(c, 16, 14, 12) * u;
  const [pt, ce] = bloom(fl / 2, fl / 2, fl * 0.42, 6, 0.2);
  an([c.path(nx + 4 * u, ny + nh - fl * 1.6, fl, fl * 1.5, thick([[fl / 2, fl / 2], [fl * 0.6, fl * 1.5]], 0.5 * u, false) + pp(leafPts(fl * 0.55, fl * 1.05, -0.4, fl * 0.5, fl * 0.18)), '#7aa874', 'Pressed stem'), c.path(nx + 4 * u, ny + nh - fl * 1.6, fl, fl, pt, lc(k, 'flower', '#e88aa2'), 'Pressed flower'), c.path(nx + 4 * u, ny + nh - fl * 1.6, fl, fl, ce, '#f6d77a', 'Flower centre')], E('pop', 1600));
  const ink = on(lc(k, 'ink', '#3b2a2a'), paper), acc = on(lc(k, 'acc', '#c2416b'), paper, 3);
  const x0 = nx + 7 * u, w0 = s ? nw - pw - 16 * u : nw - 14 * u, y0 = s ? ny + 7 * u : pcy + p.h / 2 + 5 * u;
  const head = T(c, k.head ?? 'Things I love about you', x0, y0, w0, by(c, 9, 8, 7) * u, acc, { name: 'Headline', face: gf(k, 'hf', G.caveat), lines: 3 });
  an(head, E('wipe', 900, 800));
  let y = head.y + head.h + 2 * u;
  const items = k.items ?? [];
  const fs = by(c, 5.6, 4.8, 4.2) * u;
  items.forEach((it, i) => {
    const bl = c.path(x0, y + fs * 0.3, fs * 0.7, fs * 0.65, heart(fs * 0.7, fs * 0.65), acc, `Bullet ${i + 1}`);
    const t = T(c, it, x0 + fs * 1.1, y, (s ? nw - 14 * u : w0) - fs * 1.1, fs, ink, { name: `Item ${i + 1}`, face: G.caveat(), lines: 2 });
    an([bl, t], E('pan-right', 1200 + i * 220, 600));
    y += t.h + 1.2 * u;
  });
  const sig = [k.sub, k.note].filter(Boolean).join('  ');
  if (sig) { const t = T(c, sig, x0 + fl, Math.max(y + 2 * u, ny + nh - 10 * u), nw - 14 * u - fl, by(c, 5, 4.6, 4) * u, ink, { name: 'Signature', face: G.vibes(), align: 'right', lines: 1 }); an(t, E('fade', 2200)); }
  fin(c, k, 8000);
}

/** Father's Day: necktie-stripe background, big rosette "No. 1" badge and a mug with steam. */
export function l5MdDad(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#1f3a5f');
  c.bg(bg);
  const st = lc(k, 'stripe', lt(bg, 0.08));
  let d = '';
  for (let i = -H; i < W + H; i += 9 * u) d += pp([[i, 0], [i + 3 * u, 0], [i + 3 * u + H, H], [i + H, H]]);
  an(c.path(0, 0, W, H, d, st, 'Tie stripes'), E('fade', 0));
  const s = sq(c);
  const gold = lc(k, 'gold', '#f2c14e'), rib = lc(k, 'ribbon', '#c8102e');
  const R = by(c, 30, 26, 22) * u, rcx = s ? W * 0.72 : W / 2, rcy = by(c, H * 0.24, H * 0.24, H * 0.36);
  const rs = rosetteSeal(R * 2, R * 2.7, 28);
  an([c.path(rcx - R, rcy - R, R * 2, R * 2.7, rs.tails, rib, 'Rosette tails'), c.path(rcx - R, rcy - R, R * 2, R * 2.7, rs.outer, gold, 'Rosette'), c.path(rcx - R, rcy - R, R * 2, R * 2.7, rs.inner, dk(gold, 0.08), 'Rosette centre')], E('pop', 200, 900), LP('wobble', 3200));
  const no = T(c, lab(k, 'badge', 'No. 1'), rcx - R * 0.7, 0, R * 1.4, R * 0.62, '#2a1d05', { name: 'Badge text', face: gf(k, 'nf', G.slab), align: 'center', lines: 1 });
  no.y = rcy - no.h * 0.62;
  const sub = T(c, lab(k, 'badge2', 'Dad'), rcx - R * 0.7, no.y + no.h * 0.9, R * 1.4, R * 0.26, '#2a1d05', { name: 'Badge caption', role: 'label', align: 'center', lines: 1 });
  an([no, sub], E('fade', 800));
  const mw = by(c, 22, 20, 17) * u, mh = mw * 1.05, mx = s ? W * 0.72 - mw / 2 : W * 0.7, my = H - mh - by(c, 7, 6, 6) * u;
  const mug = lc(k, 'mug', '#ffffff');
  an([c.path(mx, my, mw * 1.3, mh, pp(rrect(0, 0, mw, mh, mw * 0.08)) + pp(ellPts(mw, mh * 0.45, mw * 0.24, mh * 0.24, 0, 24)) + hole(ellPts(mw, mh * 0.45, mw * 0.13, mh * 0.13, 0, 20)), mug, 'Mug'), c.path(mx, my, mw, mh, tieD(mw * 0.4, mh * 0.6)[0] ? mv(tieD(mw * 0.4, mh * 0.6)[0] + tieD(mw * 0.4, mh * 0.6)[1], mw * 0.3, mh * 0.2) : '', rib, 'Mug tie print')], E('rise', 600));
  an(c.path(mx, my - mh * 0.7, mw, mh * 0.7, [0, 1, 2].map((i) => thick(Array.from({ length: 11 }, (_, j) => [mw * (0.25 + i * 0.25) + Math.sin(j / 2 + i) * mw * 0.04, mh * 0.68 - j * mh * 0.06] as Pt), 0.5 * u, false)).join(''), alpha('#ffffff', 0.5), 'Steam'), E('rise', 1100), LP('hop', 2200));
  const ink = on('#ffffff', bg), muted = on('#d7e1ee', bg);
  if (s) tb(c, k, { x: 8 * u, w: W * 0.46, y0: 8 * u, y1: H - 8 * u, ink, muted, acc: on(gold, bg, 3), head: gf(k, 'hf', G.slab), hs: 9, h2: gf(k, 'sf', G.marker), h2s: 6, align: 'left', t0: 1100, cta: !!k.cta, ctaBg: gold, ctaFg: '#2a1d05' });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: rcy + R * 1.9, y1: my - 4 * u, ink, muted, acc: on(gold, bg, 3), head: gf(k, 'hf', G.slab), hs: by(c, 10, 9, 8), h2: gf(k, 'sf', G.marker), h2s: 6.4, t0: 1100, cta: !!k.cta, ctaBg: gold, ctaFg: '#2a1d05' });
  fin(c, k, 7500);
}

void [hole, rrect, radial, heartPts, lt, LIGHT];
