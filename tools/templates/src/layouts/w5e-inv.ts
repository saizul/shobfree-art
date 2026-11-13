/**
 * W5-E video invitations (category `animated-invitation`, 9:16 video + 4:5 portrait): wedding, birthday, baby shower,
 * party, corporate, graduation. Every top-level object animates in reading order; `done()` keeps every entrance
 * inside the first half of each page so the thumbnail equals the settled frame.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { inv } from './w5e-kit.ts';
import {
  an, E, LP, done, T, cta, F, SF, lf, st, joinD, asp, by, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, sparkAt, dots, rays,
  ringD, dashRing, lab, parts, dk, lt, lc, curtain, valance, decoFan, pennants, blockD, gift, tiers, bubbles, sprinkles, stemFlower, strings, crescent,
  star8, pointArch, roundArch, rectP, rotAll, qpts, thick, seal, laurel, type SL, type Pt,
} from './w5e-kit.ts';
import { envelope, scallopDisc, branch, bloom, rose, mortarboard, diploma, rosetteSeal, disco, balloon, cloudD, starPts, confettiD, barcodeD, dashH, greens } from './w4d-kit.ts';
import { frame, polaroid, tape } from './w4m-kit.ts';

const hf = (c: Ctx, k: Copy, d: () => Face) => lf(k, 'hf', d);
const h2f = (k: Copy, d: () => Face) => lf(k, 'sf', d);

/* ============================== 1. Curtain call ============================== */
/** Stage: valance, two drapes wiping in from the sides, spotlight, title centre-stage. */
export function e5Curtain(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const cloth = lc(k, 'cloth', pal.dark ? pal.accent2 : '#7a1f2b');
  const stage = pal.dark ? pal.bg : '#1b1220';
  c.bg(grad(180, dk(stage, 0.1), stage));
  an(c.rect(0, 0, W, H, radial(alpha(lt(cloth, 0.6), 0.35), alpha(stage, 0), 0.5, 0.42, 0.6), 'Spotlight'), E('fade', 200, 900), LP('breathe', 3600));
  an(c.ellipse(W * 0.2, H * 0.84, W * 0.6, H * 0.08, alpha('#ffffff', 0.08), 'Stage light pool'), E('fade', 400));
  const cw = W * 0.3;
  const L = curtain(cw, H, false), R = curtain(cw, H, true);
  an([c.path(0, 0, cw, H, L.cloth, cloth, 'Curtain left'), c.path(0, 0, cw, H, L.folds, dk(cloth, 0.28), 'Curtain left folds')], E('pan', 0, 900));
  an([c.path(W - cw, 0, cw, H, R.cloth, cloth, 'Curtain right'), c.path(W - cw, 0, cw, H, R.folds, dk(cloth, 0.28), 'Curtain right folds')], E('pan-right', 0, 900));
  const vh = by(c, 9, 11, 12) * u;
  an(c.path(0, 0, W, vh, valance(W, vh, 6), dk(cloth, 0.12), 'Valance'), E('drop', 100));
  an(c.path(0, vh * 0.45, W, 1.2 * u, pp(rectP(0, 0, W, 0.5 * u)), lc(k, 'trim', '#d9b25f'), 'Valance trim'), E('drop', 150));
  const ink = '#fff8ee', gold = lc(k, 'trim', '#e8c47c');
  an(c.path(W * 0.3, H * 0.2, W * 0.4, H * 0.6, sparkles(W * 0.4, H * 0.6, c.r, 9, 1.2 * u, 2.6 * u), alpha(gold, 0.7), 'Sparkles'), E('fade', 900), LP('neon', 2600));
  inv(c, k, { x: W * 0.26, w: W * 0.48, y0: vh + 6 * u, y1: H - by(c, 14, 8, 8) * u, ink, muted: on('#e9dccf', stage), acc: gold, head: hf(c, k, SF.cinzel), hs: by(c, 8, 7, 7), h2: h2f(k, SF.pinyon), h2s: 7, ctaBg: gold, ctaFg: '#1b1220', t0: 700 });
  done(c, 8000);
}

/* ============================== 2. Monogram ring ============================== */
/** Wedding monogram: slow dashed ring, initials + script ampersand, names, date in caps, thin frame. */
export function e5Monogram(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(170, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const inset = 4 * u;
  an(c.rect(inset, inset, W - 2 * inset, H - 2 * inset, { t: 'none' }, 'Frame', { stroke: { c: alpha(acc, 0.55), w: 0.25 * u } }), E('fade', 0, 900));
  an(c.rect(inset + 1.2 * u, inset + 1.2 * u, W - 2 * inset - 2.4 * u, H - 2 * inset - 2.4 * u, { t: 'none' }, 'Frame inner', { stroke: { c: alpha(acc, 0.3), w: 0.15 * u } }), E('fade', 150, 900));
  const R = by(c, 30, 21, 20) * u, cx = W / 2, cy = by(c, H * 0.3, H * 0.24, H * 0.26);
  an(c.path(cx - R, cy - R, 2 * R, 2 * R, dashRing(2 * R, 0.5 * u, 72, 0.5), alpha(acc, 0.8), 'Dashed ring'), E('fade', 200, 900), LP('spin', 40000));
  an(c.path(cx - R * 0.86, cy - R * 0.86, 1.72 * R, 1.72 * R, ringD(1.72 * R, 0.18 * u), alpha(acc, 0.5), 'Inner ring'), E('pop', 300));
  const ini = parts(lab(k, 'ini', 'A|T'));
  const mf = lf(k, 'mf', SF.bodoni);
  const a1 = T(c, ini[0], cx - R * 0.78, 0, R * 0.7, R * 0.7, pal.ink, { name: 'Initial 1', face: mf, align: 'center', lines: 1 });
  a1.y = cy - a1.h * 0.62;
  const a2 = T(c, ini[1], cx + R * 0.08, 0, R * 0.7, R * 0.7, pal.ink, { name: 'Initial 2', face: mf, align: 'center', lines: 1 });
  a2.y = cy - a2.h * 0.38;
  const amp = T(c, '&', cx - R * 0.3, 0, R * 0.6, R * 0.5, acc, { name: 'Ampersand', face: h2f(k, SF.allura), align: 'center', lines: 1 });
  amp.y = cy - amp.h / 2;
  c.overlapOk.add(a1.id); c.overlapOk.add(a2.id); c.overlapOk.add(amp.id);
  an(a1, E('pan', 500)); an(a2, E('pan-right', 600)); an(amp, E('pop', 900));
  inv(c, k, { x: 10 * u, w: W - 20 * u, y0: cy + R + 5 * u, y1: H - 9 * u, anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.corm), hs: by(c, 7.6, 6.4, 6), h2: h2f(k, SF.corm), kf: SF.montL(), detailFace: SF.montL(), t0: 1100, ctaBg: pal.ink, ctaFg: pal.bg });
  done(c, 9000);
}

/* ============================== 3. Envelope (3 pages) ============================== */
/** Page 1 sealed envelope + wax seal + script line; page 2 the card (names, date); page 3 venue + RSVP. */
export function e5Letter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const paper = pal.dark ? lt(pal.surface, 0.1) : pal.surface;
  const env = lc(k, 'env', pal.dark ? pal.accent2 : mix(pal.accent, '#ffffff', 0.55));
  const ink = on(pal.ink, paper), acc = on(pal.accent, paper, 3.2);
  // ---- page 1
  c.bg(grad(160, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, dots(W, H, 14, Math.round(14 * H / W), 0.25 * u), alpha(pal.ink, 0.08), 'Dot texture'), E('fade', 0));
  const ew = W * 0.78, eh = ew * 0.66, ex = (W - ew) / 2, ey = H * 0.5 - eh / 2;
  const e1 = envelope(ew, eh, false);
  const envObjs = [
    c.path(ex, ey, ew, eh, e1.body, env, 'Envelope', { shadow: { c: alpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }),
    c.path(ex, ey, ew, eh, e1.sides, dk(env, 0.06), 'Envelope pocket'),
    c.path(ex, ey, ew, eh, e1.flap, dk(env, 0.12), 'Envelope flap'),
  ];
  an(envObjs, E('rise', 200, 900));
  const sr = 7 * u, sx = W / 2, sy = ey + eh * 0.56;
  const sealCol = lc(k, 'seal', pal.dark ? pal.accent : dk(pal.accent, 0.1));
  an(c.path(sx - sr, sy - sr, 2 * sr, 2 * sr, scallopDisc(sr, sr, sr, 16, 0.07), sealCol, 'Wax seal'), E('stomp', 1000), LP('breathe', 2600));
  const ini = lab(k, 'ini', 'A&T');
  const si = T(c, ini, sx - sr, 0, 2 * sr, sr * 0.8, on('#ffffff', sealCol), { name: 'Seal initials', face: SF.cinzel(), align: 'center', lines: 1 });
  si.y = sy - si.h / 2;
  an(si, E('fade', 1300));
  const s1 = T(c, lab(k, 'p1', "You're invited"), 8 * u, 0, W - 16 * u, by(c, 11, 10, 9) * u, pal.ink, { name: 'Opening line', face: h2f(k, SF.parisienne), align: 'center', lines: 2 });
  s1.y = ey - s1.h - by(c, 8, 4, 3) * u;
  an(s1, E('fade', 1500, 900));
  const hint = T(c, lab(k, 'p1b', 'Open me'), 8 * u, ey + eh + 6 * u, W - 16 * u, 2.8 * u, pal.muted, { name: 'Open hint', role: 'label', align: 'center', lines: 1 });
  an(hint, E('rise', 1800), LP('hop', 1600));
  done(c, 4500);
  // ---- page 2
  c.newPage('The card', pal.bg);
  c.bg(grad(160, pal.bg, pal.bg2));
  const cw = W * 0.82, ch = by(c, H * 0.66, H * 0.78, H * 0.78), cx = (W - cw) / 2, cy = (H - ch) / 2;
  an(c.rect(cx, cy, cw, ch, paper, 'Card', { radius: 1 * u, shadow: { c: alpha('#000000', 0.16), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 0, 800));
  an(c.rect(cx + 2.5 * u, cy + 2.5 * u, cw - 5 * u, ch - 5 * u, { t: 'none' }, 'Card border', { radius: 0.6 * u, stroke: { c: alpha(acc, 0.6), w: 0.22 * u } }), E('fade', 300));
  const g = greens(false);
  const br = branch([cw * 0.15, ch * 0.13], [cw * 0.85, ch * 0.11], -ch * 0.04, 9, cw * 0.06, cw * 0.025, 0.25 * u);
  an([c.path(cx, cy, cw, ch * 0.2, br.stem, g.stem, 'Sprig stem'), c.path(cx, cy, cw, ch * 0.2, br.leaves, g.leaf, 'Sprig leaves')], E('wipe', 400, 1000));
  inv(c, { ...k, cta: undefined, place: undefined, note: undefined }, { x: cx + 7 * u, w: cw - 14 * u, y0: cy + ch * 0.2, y1: cy + ch - 6 * u, ink, muted: on(pal.muted, paper), acc, head: hf(c, k, SF.corm), hs: by(c, 8, 7, 7), h2: h2f(k, SF.parisienne), h2s: 6.5, kf: SF.josefin(), detailFace: SF.josefin(), t0: 700, noCta: true });
  done(c, 6500, { type: 'zoom', ms: 700 });
  // ---- page 3
  c.newPage('Details', pal.bg);
  c.bg(grad(200, pal.bg2, pal.bg));
  const pw = W * 0.6, ph = by(c, H * 0.3, H * 0.34, H * 0.36), px = (W - pw) / 2, py = by(c, 12, 7, 6) * u;
  an(frame(c, px, py, pw, ph, 'arch', lab(k, 'photo', 'wedding'), { name: 'Venue photo' }), E('rise', 100, 900));
  an(c.path(px - 1.5 * u, py - 1.5 * u, pw + 3 * u, ph + 1.5 * u, roundArch(pw + 3 * u, ph + 1.5 * u, 0.25 * u), alpha(pal.accent, 0.7), 'Arch outline'), E('fade', 400));
  inv(c, { kicker: lab(k, 'p3k', 'Where & when'), head: k.place, sub: k.note, date: k.date, time: k.time, cta: k.cta }, { x: 9 * u, w: W - 18 * u, y0: py + ph + 4 * u, y1: H - 8 * u, ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [pal.bg, pal.bg2], 3.2), head: hf(c, k, SF.corm), hs: by(c, 6.4, 5.4, 5), kf: SF.josefin(), detailFace: SF.josefin(), t0: 600, ctaBg: pal.accent, ctaFg: pal.onAccent });
  done(c, 6500, { type: 'slide', ms: 700 });
}

/* ============================== 4. Story slides (4 pages) ============================== */
/** Video-style invitation in four beats: names → giant date → venue photo → RSVP. */
export function e5Story(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const HF = hf(c, k, SF.play9), SFc = h2f(k, SF.alex);
  const bar = (i: number) => {
    const n = 4, gw = (W - 16 * u - (n - 1) * 1.2 * u) / n;
    for (let j = 0; j < n; j++) an(c.rect(8 * u + j * (gw + 1.2 * u), 5 * u, gw, 0.5 * u, j <= i ? acc : alpha(pal.ink, 0.18), `Progress ${j + 1}`, { radius: 0.25 * u }), j === i ? E('wipe', 100, 1200) : E('fade', 0, 300));
  };
  // p1 names
  c.bg(grad(165, pal.bg, pal.bg2));
  bar(0);
  an(c.path(0, H * 0.55, W, H * 0.45, sparkles(W, H * 0.45, c.r, 14, 1 * u, 2.4 * u), alpha(acc, 0.5), 'Sparkles'), E('fade', 300), LP('neon', 3000));
  const r1 = st(c, 9 * u, W - 18 * u, H * 0.18, H * 0.82, [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 2, fx: 'fade' },
    { s: k.head, size: by(c, 13, 11, 10) * u, color: pal.ink, face: HF, name: 'Headline', lines: 3, gap: 2 },
    { s: k.head2, size: by(c, 10, 8, 8) * u, color: acc, face: SFc, name: 'Headline 2', lines: 2, gap: 1 },
  ], { align: 'center', anchor: 'middle', t0: 400, step: 450 });
  void r1;
  done(c, 4500);
  // p2 date
  c.newPage('Date', pal.bg);
  c.bg(grad(195, pal.bg2, pal.bg));
  bar(1);
  const dp = parts(lab(k, 'dp', 'JUNE|14|2027'));
  const big = by(c, 34, 24, 22) * u;
  const m = T(c, dp[0], 8 * u, 0, W - 16 * u, 4.4 * u, acc, { name: 'Month', face: SF.montL(), align: 'center', lines: 1 });
  const d = T(c, dp[1], 8 * u, 0, W - 16 * u, big, pal.ink, { name: 'Day', face: HF, align: 'center', lines: 1 });
  const y = T(c, dp[2], 8 * u, 0, W - 16 * u, 4.4 * u, acc, { name: 'Year', face: SF.montL(), align: 'center', lines: 1 });
  const tot = m.h + d.h + y.h + 4 * u;
  m.y = (H - tot) / 2 - 2 * u; d.y = m.y + m.h + 2 * u; y.y = d.y + d.h + 2 * u;
  an(m, E('drop', 200)); an(d, E('pop', 500, 700)); an(y, E('rise', 900));
  const tl = T(c, joinD(lab(k, 'dow', 'Saturday'), k.time), 8 * u, y.y + y.h + 5 * u, W - 16 * u, 3.2 * u, pal.muted, { name: 'Day and time', align: 'center', lines: 2 });
  an(tl, E('fade', 1200));
  done(c, 4500, { type: 'push', ms: 600 });
  // p3 venue
  c.newPage('Venue', pal.bg);
  c.bg(pal.bg);
  bar(2);
  const ph = by(c, H * 0.5, H * 0.46, H * 0.46);
  an(frame(c, 8 * u, 9 * u, W - 16 * u, ph, 'rounded', lab(k, 'photo', 'wedding'), { name: 'Venue photo', radius: 3 * u }), E('rise', 100, 900));
  st(c, 9 * u, W - 18 * u, 9 * u + ph + 4 * u, H - 8 * u, [
    { s: lab(k, 'p3k', 'The venue'), size: 3 * u, color: acc, role: 'label', name: 'Venue kicker', lines: 1, fx: 'fade' },
    { s: k.place, size: by(c, 7.4, 6, 6) * u, color: pal.ink, face: HF, name: 'Venue', lines: 3, gap: 1.2 },
    { s: k.note, size: 3 * u, color: pal.muted, name: 'Note', lines: 3, gap: 1.6, fx: 'fade' },
  ], { align: 'center', anchor: 'middle', t0: 600, step: 300 });
  done(c, 5000, { type: 'slide', ms: 600 });
  // p4 rsvp
  c.newPage('RSVP', pal.accent);
  const ab = pal.accent, ink = on('#ffffff', ab);
  c.bg(grad(160, ab, dk(ab, 0.18)));
  bar(3);
  for (const o of c.objs.filter((x) => x.name?.startsWith('Progress'))) (o as { fill: unknown }).fill = { t: 'solid', c: alpha(ink, 0.6) };
  an(c.path(W / 2 - 22 * u, H * 0.2, 44 * u, 44 * u, rays(44 * u, 24, 0.35), alpha(ink, 0.1), 'Rays'), E('fade', 100), LP('spin', 30000));
  st(c, 9 * u, W - 18 * u, H * 0.18, H * 0.86, [
    { s: lab(k, 'p4', 'Will you join us?'), size: by(c, 11, 9, 9) * u, color: ink, face: SFc, name: 'Question', lines: 2 },
    { s: k.sub, size: 3.2 * u, color: ink, name: 'Invitation line', lines: 3, gap: 2, fx: 'fade' },
    (kk: number) => cta(c, k.cta ?? 'RSVP', W / 2, 0, 3.2 * u * kk, ink, ab, 'center'),
    { s: k.web, size: 2.8 * u, color: ink, role: 'label', name: 'Website', lines: 1, gap: 2.4 },
  ], { align: 'center', anchor: 'middle', t0: 400, step: 350 });
  const cb = c.objs.filter((x) => x.name?.startsWith('Call to action'));
  an(cb, E('pop', 1200), LP('pulse', 1600));
  done(c, 5000, { type: 'dissolve', ms: 600 });
}

/* ============================== 5. Vines ============================== */
/** Botanical corners: branches wipe in from two corners, blooms pop, centred serif block. */
export function e5Vines(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = greens(pal.dark);
  const flo = lc(k, 'flower', pal.dark ? lt(pal.accent, 0.2) : mix(pal.accent, '#ffffff', 0.35));
  const flo2 = pal.accent2;
  const corner = (flip: boolean, t0: number) => {
    const bw = W * 0.62, bh = by(c, H * 0.3, H * 0.34, H * 0.38);
    const x = flip ? W - bw : 0, y = flip ? H - bh : 0;
    const M = (p: Pt): Pt => (flip ? [bw - p[0], bh - p[1]] : p);
    const b1 = branch(M([-bw * 0.05, bh * 0.08]), M([bw * 0.95, bh * 0.02]), bh * 0.16, 9, bw * 0.1, bw * 0.04, 0.3 * u);
    const b2 = branch(M([bw * 0.02, -bh * 0.02]), M([bw * 0.08, bh * 0.95]), -bw * 0.06, 7, bw * 0.09, bw * 0.035, 0.3 * u);
    an([c.path(x, y, bw, bh, b1.stem + b2.stem, g.stem, `Vine stems ${flip ? 2 : 1}`), c.path(x, y, bw, bh, b1.leaves + b2.leaves, g.leaf, `Vine leaves ${flip ? 2 : 1}`)], E('wipe', t0, 1100));
    const spots: [number, number, number][] = [[bw * 0.12, bh * 0.14, bw * 0.08], [bw * 0.3, bh * 0.07, bw * 0.055], [bw * 0.06, bh * 0.36, bw * 0.05]];
    spots.forEach(([px, py, r], i) => {
      const [qx, qy] = M([px, py]);
      const [pe, ce] = i % 2 ? rose(qx, qy, r) : bloom(qx, qy, r, 6, i);
      const col = i % 2 ? flo2 : flo;
      an([c.path(x, y, bw, bh, pe, col, `Bloom ${flip ? 2 : 1}-${i + 1}`), c.path(x, y, bw, bh, ce, dk(col, 0.25), `Bloom centre ${flip ? 2 : 1}-${i + 1}`)], E('pop', t0 + 700 + i * 200));
    });
  };
  corner(false, 0); corner(true, 300);
  const acc = on(pal.accent, pal.bg, 3.2);
  inv(c, k, { x: 12 * u, w: W - 24 * u, y0: by(c, H * 0.3, H * 0.25, H * 0.34), y1: by(c, H * 0.72, H * 0.76, H * 0.64), ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.prata), hs: by(c, 8, 6.6, 6), h2: h2f(k, SF.allura), h2s: 7, kf: SF.ralewayL(), detailFace: SF.ralewayL(), t0: 1200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  done(c, 9000);
}

/* ============================== 6. Balloon bunch ============================== */
/** Birthday / party: a bunch of balloons rises from below, big age numeral, text block. */
export function e5Balloons(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const cols = [pal.accent, pal.accent2, lc(k, 'b3', mix(pal.accent, pal.accent2, 0.5)), lt(pal.accent, 0.35)];
  const t = asp(c) === 'tall';
  const bw = by(c, 16, 13, 12) * u;
  const spots: [number, number, number][] = t
    ? [[0.06, 0.5, 0], [0.24, 0.45, 1], [0.42, 0.52, 2], [0.6, 0.46, 3], [0.78, 0.51, 0], [0.14, 0.6, 2], [0.66, 0.6, 1]]
    : [[0.02, 0.7, 0], [0.18, 0.64, 1], [0.36, 0.72, 2], [0.54, 0.65, 3], [0.72, 0.71, 0], [0.86, 0.64, 2]];
  spots.forEach(([fx, fy, ci], i) => {
    const x = W * fx, y = H * fy, bh = bw * 2.6;
    const b = balloon(bw, bh, 0.22 * u, i);
    const col = cols[ci]!;
    an([c.path(x, y, bw, bh, b.string, alpha(pal.ink, 0.35), `Balloon string ${i + 1}`), c.path(x, y, bw, bh, b.balloon, col, `Balloon ${i + 1}`), c.path(x, y, bw, bh, b.shine, alpha('#ffffff', 0.45), `Balloon shine ${i + 1}`)], E('rise', 100 + i * 160, 1100), LP('hop', 2200 + i * 230));
  });
  const age = lab(k, 'age', '');
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const top = by(c, 8, 7, 6) * u;
  let y0 = top;
  if (age) {
    const n = T(c, age, 8 * u, top, W - 16 * u, by(c, 30, 26, 24) * u, acc, { name: 'Age', face: lf(k, 'nf', SF.titan), align: 'center', lines: 1 });
    an(n, E('stomp', 500, 600), LP('breathe', 2800));
    y0 = n.y + n.h + 1 * u;
  }
  if (t) {
    inv(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 9 * u, w: W - 18 * u, y0, y1: H * 0.55, anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.lilita), hs: 9, h2: h2f(k, SF.pacifico), h2s: 6, t0: 900, noCta: true });
    an(c.rect(6 * u, H * 0.79, W - 12 * u, H * 0.18, alpha(pal.dark ? '#000000' : '#ffffff', 0.72), 'Details card', { radius: 3 * u }), E('rise', 1500));
    inv(c, { date: k.date, time: k.time, place: k.place, note: k.note, cta: k.cta }, { x: 10 * u, w: W - 20 * u, y0: H * 0.8, y1: H * 0.96, ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.lilita), hs: 6, t0: 1700, scale: 0.85, ctaBg: pal.ink, ctaFg: pal.bg });
  } else inv(c, k, { x: 9 * u, w: W - 18 * u, y0, y1: by(c, H * 0.62, H * 0.6, H * 0.46), anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.lilita), hs: by(c, 9, 7, 6.4), h2: h2f(k, SF.pacifico), h2s: 6, t0: 900, scale: age ? 0.92 : 1, ctaBg: pal.ink, ctaFg: pal.bg });
  // details strip bottom
  done(c, 8000);
}

/* ============================== 7. Cake ============================== */
/** Birthday: two-tier cake with flickering candle flames on a stand; text above. */
export function e5Cake(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = on(pal.accent, pal.bg, 3.2);
  an(c.path(0, 0, W, H, sprinkles(W, H, c.r, 60, 2.2 * u, { x: W * 0.15, y: H * 0.08, w: W * 0.7, h: H * 0.5 }), alpha(pal.accent2, 0.7), 'Sprinkles'), E('drop', 0, 900));
  const cw = by(c, W * 0.66, W * 0.4, W * 0.4), ch = cw * 0.9, cx = (W - cw) / 2, cy = H - by(c, 10, 6, 6) * u - ch;
  const n = Number(lab(k, 'candles', '3'));
  const tr = tiers(cw, ch, n);
  const frost = lc(k, 'icing', pal.dark ? '#fff4f0' : '#ffffff');
  an(c.rect(cx - cw * 0.08, cy + ch, cw * 1.16, 1.4 * u, dk(pal.accent2, 0.2), 'Cake stand', { radius: 0.7 * u }), E('rise', 200));
  an(c.ellipse(cx + cw * 0.15, cy - ch * 0.08, cw * 0.7, ch * 0.4, radial(alpha('#ffd166', pal.dark ? 0.22 : 0.35), alpha('#ffd166', 0)), 'Flame glow'), E('fade', 1100), LP('breathe', 1800));
  an(c.path(cx, cy, cw, ch, tr.tiers, pal.accent, 'Cake tiers'), E('rise', 300, 800));
  an(c.path(cx, cy, cw, ch, tr.icing, frost, 'Icing'), E('drop', 600));
  an(c.path(cx, cy, cw, ch, tr.candles, pal.accent2, 'Candles'), E('rise', 800));
  an(c.path(cx, cy, cw, ch, tr.flames, '#ffb703', 'Flames'), E('neon', 1000, 800), LP('pulse', 900));
  inv(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: cy - 6 * u, ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.chewy), hs: by(c, 10, 7, 6.4), h2: h2f(k, SF.dancing), h2s: 6.4, t0: 1300, ctaBg: pal.accent, ctaFg: pal.onAccent });
  done(c, 8000);
}

/* ============================== 8. Confetti stack ============================== */
/** Party: confetti rains in three colours, huge left-aligned stacked title, detail rows with rules. */
export function e5Confetti(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 8 * u;
  const cols = [pal.accent, pal.accent2, lc(k, 'c3', pal.dark ? '#ffffff' : pal.ink)];
  const subBox = { x: M - 2 * u, y: by(c, 9, 6, 6) * u + H * 0.04 - 2 * u, w: W * 0.74, h: 12 * u };
  const ch0 = by(c, H * 0.3, H * 0.26, H * 0.24) - 2 * u;
  cols.forEach((col, i) => an(c.path(0, 0, W, ch0, confettiD(W, ch0, c.r, 22, 2.6 * u, subBox), alpha(col, 0.9), `Confetti ${i + 1}`), E('drop', i * 250, 1000)));
  const acc = on(pal.accent, pal.bg, 3.2);
  const words = parts(lab(k, 'stack', k.head ?? 'Party|Time'));
  const HF = hf(c, k, SF.mont);
  let y = by(c, H * 0.3, H * 0.26, H * 0.24);
  const sz = by(c, 19, 15, 13) * u;
  words.forEach((w, i) => {
    const t = T(c, w, M, y, W - 2 * M, sz, i % 2 ? acc : pal.ink, { name: `Title word ${i + 1}`, face: HF, lines: 1, upper: true });
    an(t, E(i % 2 ? 'pan-right' : 'pan', 500 + i * 250));
    y += t.h - sz * 0.05;
  });
  const rows: [string, string | undefined][] = [[lab(k, 'l1', 'When'), joinD(k.date, k.time)], [lab(k, 'l2', 'Where'), k.place], [lab(k, 'l3', 'Bring'), k.note]];
  y += 4 * u;
  const lw = 16 * u;
  rows.filter((r) => r[1]).forEach(([l, v], i) => {
    const ln = c.line(M, y, W - 2 * M, alpha(pal.ink, 0.4), 0.12 * u, `Rule ${i + 1}`);
    const a = T(c, l, M, y + 1.6 * u, lw, 2.6 * u, acc, { name: `Label ${i + 1}`, role: 'label', lines: 1 });
    const b = T(c, v, M + lw, y + 1.4 * u, W - 2 * M - lw, 3.2 * u, pal.ink, { name: `Detail ${i + 1}`, lines: 2 });
    an([ln], E('wipe', 1200 + i * 250, 600)); an([a, b], E('fade', 1350 + i * 250));
    y = Math.max(a.y + a.h, b.y + b.h) + 2 * u;
  });
  if (k.cta) {
    const cb = cta(c, k.cta, M, Math.min(y + 2 * u, H - M - 7 * u), 3 * u, pal.ink, on('#ffffff', pal.ink));
    an(cb, E('pop', 2200), LP('pulse', 1600));
  }
  if (k.sub) an(T(c, k.sub, M, by(c, 9, 6, 6) * u + H * 0.04, W * 0.7, 3 * u, pal.muted, { name: 'Invitation line', lines: 2 }), E('fade', 300));
  done(c, 8000);
}

/* ============================== 9. Neon night ============================== */
/** Party night: dark wall, neon rounded frame flickers on, glowing script title, details. */
export function e5Neon(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const wall = lc(k, 'wall', '#120d1f'), n1 = lc(k, 'n1', '#ff4fd8'), n2 = lc(k, 'n2', '#3ef0ff');
  c.bg(grad(180, wall, dk(wall, 0.3)));
  an(c.path(0, 0, W, H, dots(W, H, 18, Math.round(18 * H / W), 0.18 * u), alpha('#ffffff', 0.05), 'Wall texture'), E('fade', 0));
  const inset = 7 * u;
  const glow = (col: string) => ({ c: alpha(col, 0.9), x: 0, y: 0, blur: 2.4 * u });
  an(c.rect(inset, inset, W - 2 * inset, H - 2 * inset, { t: 'none' }, 'Neon frame', { radius: 6 * u, stroke: { c: n2, w: 0.6 * u }, shadow: glow(n2) }), E('neon', 200, 1000), LP('neon', 3200));
  const sz = by(c, 16, 13, 12) * u;
  const ttl = T(c, lab(k, 'neon', "Let's party"), inset + 4 * u, by(c, H * 0.2, H * 0.16, H * 0.14), W - 2 * inset - 8 * u, sz, '#fff4fd', { name: 'Neon title', face: lf(k, 'nf', SF.kaushan), align: 'center', lines: 2, extra: { shadow: glow(n1) } });
  an(ttl, E('neon', 900, 1100), LP('neon', 2600));
  inv(c, { ...k, head: k.head }, { x: inset + 5 * u, w: W - 2 * inset - 10 * u, y0: ttl.y + ttl.h + 4 * u, y1: H - inset - 6 * u, anchor: 'top', ink: '#ffffff', muted: '#d9d2ee', acc: n2, head: hf(c, k, SF.audio), hs: by(c, 6.4, 5.4, 5), kf: SF.montL(), detailFace: SF.montL(), t0: 1500, ctaBg: n1, ctaFg: '#12061a' });
  done(c, 8000);
}

/* ============================== 10. Disco ============================== */
/** Disco ball hangs from the top and spins over a fan of light beams; chunky title below. */
export function e5Disco(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#1d1238';
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.3), 0.5, 0.25, 0.9));
  const beams = lc(k, 'beam', pal.accent);
  const D = by(c, 30, 24, 22) * u, bx = W / 2 - D / 2, sh = by(c, 10, 4, 3) * u;
  an(c.path(W / 2 - W * 0.7, sh + D * 0.5 - W * 0.7, W * 1.4, W * 1.4, rays(W * 1.4, 16, 0.22), alpha(beams, 0.16), 'Light beams'), E('fade', 300, 900), LP('spin', 24000));
  const db = disco(D, D * 1.16 + sh, 11);
  an(c.path(bx, 0, D, D * 1.16 + sh, db.string, alpha('#ffffff', 0.6), 'Ball string'), E('drop', 0));
  an(c.path(bx, 0, D, D * 1.16 + sh, db.ball, '#8f97a8', 'Disco ball'), E('drop', 100, 900));
  an(c.path(bx, 0, D, D * 1.16 + sh, db.tilesA, '#f2f5fb', 'Mirror tiles light'), E('drop', 100, 900), LP('neon', 1700));
  an(c.path(bx, 0, D, D * 1.16 + sh, db.tilesB, '#c3cad8', 'Mirror tiles'), E('drop', 100, 900));
  an(c.path(bx, 0, D, D * 1.16 + sh, db.cap, '#e3c46b', 'Ball cap'), E('drop', 100, 900));
  an(c.path(W * 0.1, sh + D * 0.2, W * 0.8, D, sparkles(W * 0.8, D, c.r, 10, 1.4 * u, 3 * u), '#ffffff', 'Glints'), E('fade', 900), LP('neon', 2200));
  const ink = '#ffffff';
  inv(c, k, { x: 9 * u, w: W - 18 * u, y0: sh + D * 1.2 + 4 * u, y1: H - 8 * u, ink, muted: '#e2dbf5', acc: on(mix(pal.accent2, '#ffffff', 0.4), [bg, lt(bg, 0.2)], 5.2), head: hf(c, k, SF.bungee), hs: by(c, 9, 7, 6.4), h2: h2f(k, SF.lobster), h2s: 6.4, t0: 1100, ctaBg: beams, ctaFg: on('#ffffff', beams) });
  done(c, 8000);
}

/* ============================== 11. Baby mobile ============================== */
/** Baby shower: crib mobile (crescent, star, cloud, heart) swinging on strings, soft pastel text. */
export function e5Mobile(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const barY = by(c, 10, 6, 5) * u, bw = W * 0.7, bx = (W - bw) / 2;
  an(c.rect(bx, barY, bw, 0.9 * u, dk(pal.accent2, 0.15), 'Mobile bar', { radius: 0.45 * u }), E('drop', 0));
  an(c.rect(W / 2 - 0.15 * u, 0, 0.3 * u, barY, dk(pal.accent2, 0.15), 'Mobile hook'), E('drop', 0));
  const n = 4, lens = by(c, [24, 14, 30, 18], [14, 8, 18, 10], [12, 6, 15, 8]).map((x) => x * u);
  const shapes = ['moon', 'star', 'cloud', 'heart'];
  const cols = [pal.accent, pal.accent2, '#ffffff', lt(pal.accent, 0.3)];
  const S = by(c, 13, 10, 9) * u;
  for (let i = 0; i < n; i++) {
    const x = bx + bw * (0.1 + (i * 0.8) / (n - 1)), L = lens[i]!;
    const str = c.rect(x - 0.1 * u, barY + 0.9 * u, 0.2 * u, L, alpha(pal.ink, 0.35), `String ${i + 1}`);
    const kind = shapes[i]!, y = barY + L;
    const d = kind === 'moon' ? crescent(S) : kind === 'star' ? pp(starPts(S / 2, S / 2, S / 2, 5, 0.48)) : kind === 'cloud' ? cloudD(S * 1.3, S * 0.8) : heartPath(S);
    const ow = kind === 'cloud' ? S * 1.3 : S, oh = kind === 'cloud' ? S * 0.8 : S;
    const sh = c.path(x - ow / 2, y, ow, oh, d, cols[i]!, `Mobile ${kind}`, { shadow: { c: alpha('#000000', 0.08), x: 0, y: 0.4 * u, blur: 1 * u } });
    an([str, sh], E('drop', 200 + i * 200, 900), LP('wobble', 2400 + i * 300));
  }
  const top = barY + Math.max(...lens) + S + 5 * u;
  an(c.path(0, top - 4 * u, W, H - top, sparkles(W, H - top, c.r, 8, 1 * u, 2 * u), alpha(acc, 0.35), 'Twinkles'), E('fade', 900), LP('neon', 3000));
  inv(c, k, { x: 9 * u, w: W - 18 * u, y0: top, y1: H - 8 * u, ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.comfortaa), hs: by(c, 7.6, 6, 5.6), h2: h2f(k, SF.playball), h2s: 7, kf: SF.josefin(), t0: 1200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  done(c, 8500);
}
const heartPath = (s: number) => {
  const pts: Pt[] = [];
  for (let i = 0; i < 60; i++) { const t = (i / 60) * Math.PI * 2; pts.push([s / 2 + (16 * Math.sin(t) ** 3) * s / 34, s * 0.45 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s / 34]); }
  return pp(pts);
};

/* ============================== 12. Toy blocks ============================== */
/** Baby shower: letter blocks bounce in one by one (B-A-B-Y or a name), text block underneath. */
export function e5Blocks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = on(pal.accent, pal.bg, 3.2);
  const word = lab(k, 'word', 'BABY').slice(0, 6);
  const n = word.length;
  const s = Math.min(by(c, 20, 17, 15) * u, (W - 14 * u) / (n * 1.06));
  const gap = s * 0.06, tot = n * s + (n - 1) * gap, x0 = (W - tot) / 2, y0 = by(c, H * 0.18, H * 0.12, H * 0.1);
  const cols = [pal.accent, pal.accent2, lc(k, 'b3', mix(pal.accent, '#ffffff', 0.4)), lc(k, 'b4', mix(pal.accent2, pal.accent, 0.4))];
  an(c.rect(x0 - 3 * u, y0 + s + 0.5 * u, tot + 6 * u, 1 * u, alpha(pal.ink, 0.12), 'Shelf', { radius: 0.5 * u }), E('wipe', 0, 700));
  [...word].forEach((ch, i) => {
    const b = blockD(s), x = x0 + i * (s + gap), col = cols[i % cols.length]!;
    const objs = [c.path(x, y0, s, s, b.side, dk(col, 0.22), `Block ${i + 1} side`), c.path(x, y0, s, s, b.top, lt(col, 0.25), `Block ${i + 1} top`), c.path(x, y0, s, s, b.front, col, `Block ${i + 1}`)];
    const t = T(c, ch, x, 0, s * 0.82, s * 0.62, on('#ffffff', col), { name: `Block ${i + 1} letter`, face: SF.titan(), align: 'center', lines: 1 });
    t.y = y0 + s * 0.18 + (s * 0.82 - t.h) / 2;
    an([...objs, t], E('bounce', 200 + i * 260, 900));
  });
  inv(c, k, { x: 9 * u, w: W - 18 * u, y0: y0 + s + 7 * u, y1: H - 8 * u, ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.varela), hs: by(c, 7.4, 6, 5.6), h2: h2f(k, SF.cookie), h2s: 7, t0: 1500, ctaBg: pal.ink, ctaFg: pal.bg });
  done(c, 8000);
}

/* ============================== 13. Corporate grid ============================== */
/** Corporate event: blueprint grid, accent bar, big left title, labelled info rows, footer brand. */
export function e5Grid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 8 * u, acc = on(pal.accent, pal.bg, 3.2);
  let g = '';
  const cell = 9 * u;
  for (let x = cell; x < W; x += cell) g += pp(rectP(x, 0, 0.1 * u, H));
  for (let y = cell; y < H; y += cell) g += pp(rectP(0, y, W, 0.1 * u));
  an(c.path(0, 0, W, H, g, alpha(pal.ink, 0.07), 'Grid'), E('fade', 0, 900));
  an(c.rect(0, 0, 2 * u, H, pal.accent, 'Accent bar'), E('drop', 100, 800));
  an(c.path(W - 40 * u, -12 * u, 52 * u, 52 * u, ringD(52 * u, 0.4 * u), alpha(pal.accent, 0.5), 'Ring'), E('pop', 300), LP('breathe', 4000));
  an(c.circle(W - 14 * u, 14 * u, 4 * u, pal.accent2, 'Dot'), E('pop', 500), LP('hop', 2400));
  const r = st(c, M + 2 * u, W - 2 * M - 4 * u, by(c, H * 0.14, H * 0.1, H * 0.1), by(c, H * 0.5, H * 0.5, H * 0.5), [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 2, fx: 'fade' },
    { s: k.head, size: by(c, 11, 9, 8) * u, color: pal.ink, face: hf(c, k, () => c.fp.head), name: 'Headline', lines: 4, gap: 1.6, fx: 'pan' },
    { s: k.sub, size: 3.2 * u, color: pal.muted, name: 'Invitation line', lines: 3, gap: 2, fx: 'fade' },
  ], { anchor: 'top', t0: 400, step: 300 });
  const rows: [string, string | undefined][] = [[lab(k, 'l1', 'Date'), k.date], [lab(k, 'l2', 'Time'), k.time], [lab(k, 'l3', 'Venue'), k.place], [lab(k, 'l4', 'Dress code'), k.note]];
  let y = r.bottom + 5 * u;
  const colW = (W - 2 * M - 4 * u) / 2;
  rows.filter((x) => x[1]).forEach(([l, v], i) => {
    const x = M + 2 * u + (i % 2) * colW;
    if (i % 2 === 0 && i) y += 12 * u;
    const ln = c.rect(x, y, colW - 3 * u, 0.25 * u, acc, `Row rule ${i + 1}`);
    const a = T(c, l, x, y + 1.4 * u, colW - 3 * u, 2.5 * u, pal.muted, { name: `Row label ${i + 1}`, role: 'label', lines: 1 });
    const b = T(c, v, x, a.y + a.h + 0.6 * u, colW - 3 * u, 3.4 * u, pal.ink, { name: `Row value ${i + 1}`, role: 'head', lines: 2, maxH: 8.5 * u });
    an(ln, E('wipe', 1300 + i * 200, 600)); an([a, b], E('rise', 1400 + i * 200));
  });
  y += 14 * u;
  if (k.cta) an(cta(c, k.cta, M + 2 * u, Math.min(y, H - M - 9 * u), 3 * u, pal.accent, pal.onAccent, 'left', { radius: 0.8 * u }), E('pop', 2300), LP('pulse', 1800));
  if (k.brand) an(T(c, k.brand, M + 2 * u, H - M - 2.6 * u, W - 2 * M, 2.6 * u, pal.muted, { name: 'Brand', role: 'label', lines: 1 }), E('fade', 2400));
  done(c, 8500);
}

/* ============================== 14. Art deco gala ============================== */
/** Gala: gold art-deco fan rising behind the title, stepped frame lines, Cinzel caps. */
export function e5Deco(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#101820', gold = lc(k, 'gold', '#d4af6a');
  c.bg(grad(180, bg, dk(bg, 0.25)));
  const R = by(c, 42, 34, 32) * u, fy = by(c, H * 0.36, H * 0.38, H * 0.42);
  const [A, B, arcs] = decoFan(R, 14, 0.3 * u);
  an(c.path(W / 2 - R, fy - R, 2 * R, R, A, alpha(gold, 0.3), 'Fan light'), E('rise', 100, 1000));
  an(c.path(W / 2 - R, fy - R, 2 * R, R, B, alpha(gold, 0.12), 'Fan dark'), E('rise', 100, 1000));
  an(c.path(W / 2 - R, fy - R, 2 * R, R, arcs, gold, 'Fan arcs'), E('wipe', 400, 1000));
  an(c.rect(6 * u, fy, W - 12 * u, 0.3 * u, gold, 'Horizon line'), E('wipe', 600, 800));
  const fr = 4 * u;
  an(c.rect(fr, fr, W - 2 * fr, H - 2 * fr, { t: 'none' }, 'Frame', { stroke: { c: alpha(gold, 0.8), w: 0.25 * u } }), E('fade', 0));
  for (const [x, y] of [[fr, fr], [W - fr - 6 * u, fr], [fr, H - fr - 6 * u], [W - fr - 6 * u, H - fr - 6 * u]] as Pt[])
    an(c.path(x, y, 6 * u, 6 * u, pp(rectP(1.2 * u, 1.2 * u, 3.6 * u, 3.6 * u)) + hole(rectP(2 * u, 2 * u, 2 * u, 2 * u)), gold, 'Corner square'), E('pop', 700));
  an(c.path(W / 2 - 3 * u, fy - 3 * u, 6 * u, 6 * u, star8(6 * u), gold, 'Centre star'), E('pop', 900), LP('spin', 12000));
  inv(c, k, { x: 10 * u, w: W - 20 * u, y0: fy + 6 * u, y1: H - 9 * u, anchor: 'top', ink: '#f7f1e3', muted: '#cfc6b4', acc: gold, head: hf(c, k, SF.cinzel), hs: by(c, 7.6, 6.4, 6), h2: h2f(k, SF.corm), h2s: 5.6, kf: SF.cinzelR(), detailFace: SF.cinzelR(), t0: 1100, ctaBg: gold, ctaFg: '#101820' });
  done(c, 9000);
}

/* ============================== 15. Cap toss ============================== */
/** Graduation: mortarboards tumble in across the top, "Class of" big type, details. */
export function e5Caps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const capC = lc(k, 'cap', pal.dark ? '#0b0b12' : pal.ink), tas = lc(k, 'tassel', pal.accent2);
  const spots: [number, number, number, number][] = [[0.08, 0.06, 15, -0.3], [0.38, 0.02, 19, 0.15], [0.7, 0.07, 14, 0.35], [0.22, 0.17, 11, 0.2], [0.58, 0.18, 12, -0.2]];
  const sc = by(c, 1, 0.75, 0.66);
  spots.forEach(([fx, fy, s, rot], i) => {
    const w = s * u * sc * 1.4, h = w * 0.8, m = mortarboard(w, h);
    const rd = rot * 57.3;
    an([c.path(W * fx, H * fy, w, h, m.cap, dk(capC, 0.1), `Cap ${i + 1} crown`, { rot: rd }), c.path(W * fx, H * fy, w, h, m.board, capC, `Cap ${i + 1} board`, { rot: rd }), c.path(W * fx, H * fy, w, h, m.tassel, tas, `Cap ${i + 1} tassel`, { rot: rd })], E('tumble', 100 + i * 180, 1000), LP('hop', 2600 + i * 200));
  });
  an(c.path(0, 0, W, H * 0.4, confettiD(W, H * 0.4, c.r, 22, 1.8 * u), alpha(pal.accent, 0.6), 'Confetti'), E('drop', 500, 900));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const y0 = by(c, H * 0.32, H * 0.3, H * 0.3);
  const cls = T(c, lab(k, 'class', 'Class of 2027'), 8 * u, y0, W - 16 * u, by(c, 13, 10, 9) * u, acc, { name: 'Class line', face: lf(k, 'cf', SF.ultra), align: 'center', lines: 2 });
  an(cls, E('stomp', 900, 600));
  inv(c, k, { x: 9 * u, w: W - 18 * u, y0: cls.y + cls.h + 3 * u, y1: H - 8 * u, anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.jost), hs: by(c, 6.6, 5.4, 5), h2: h2f(k, SF.satisfy), h2s: 6, t0: 1300, ctaBg: pal.ink, ctaFg: pal.bg });
  done(c, 8000);
}

/* ============================== 16. Diploma ============================== */
/** Graduation: diploma scroll unrolls (wipe), rosette seal stomps on, laurels; ceremony details. */
export function e5Diploma(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = on(pal.accent, pal.bg, 3.2);
  const dw = W * 0.8, dh = dw * 0.5, dx = (W - dw) / 2, dy = by(c, H * 0.1, H * 0.07, H * 0.06);
  const dp = diploma(dw, dh);
  const paper = lc(k, 'paper', pal.dark ? '#f4ecd8' : '#fbf3df');
  an(c.path(dx, dy, dw, dh, dp.paper, paper, 'Diploma paper', { shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2 * u } }), E('wipe', 200, 1100));
  an(c.path(dx, dy, dw, dh, dp.ends, dk(paper, 0.12), 'Diploma rolls'), E('wipe', 200, 1100));
  an(c.path(dx, dy, dw, dh, dp.ribbon, pal.accent, 'Diploma ribbon'), E('drop', 900));
  const rs = 13 * u, rx = W / 2 - rs / 2 + dw * 0.3, ry = dy + dh * 0.45;
  const ro = rosetteSeal(rs, rs * 1.4);
  an([c.path(rx, ry, rs, rs * 1.4, ro.tails, dk(pal.accent2, 0.1), 'Seal tails'), c.path(rx, ry, rs, rs * 1.4, ro.outer, pal.accent2, 'Seal'), c.path(rx, ry, rs, rs * 1.4, ro.inner, lt(pal.accent2, 0.25), 'Seal centre')], E('stomp', 1300), LP('breathe', 2600));
  const ly = dy + dh + 4 * u;
  const lw = 12 * u, lh = 24 * u;
  an(c.path(8 * u, ly + 4 * u, lw, lh, laurel(lw, lh, false), alpha(acc, 0.7), 'Laurel left'), E('fade', 1000));
  an(c.path(W - 8 * u - lw, ly + 4 * u, lw, lh, laurel(lw, lh, true), alpha(acc, 0.7), 'Laurel right'), E('fade', 1000));
  inv(c, k, { x: 8 * u + lw + 2 * u, w: W - 2 * (10 * u + lw), y0: ly, y1: H - 8 * u, anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.yeseva), hs: by(c, 7.6, 6, 5.6), h2: h2f(k, SF.marck), h2s: 6, kf: SF.ralewayL(), t0: 1500, ctaBg: pal.accent, ctaFg: pal.onAccent });
  done(c, 8500);
}

/* ============================== 17. Admit-one ticket ============================== */
/** Party / launch / gala: a tall ticket rises; title, details grid, stub with barcode. */
export function e5Ticket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(150, pal.bg, pal.bg2));
  const RS = Math.max(W, H) * 1.3;
  an(c.path(W / 2 - RS / 2, H / 2 - RS / 2, RS, RS, rays(RS, 28, 0.3), alpha(pal.accent2, 0.14), 'Rays'), E('fade', 0, 900), LP('spin', 60000));
  const tw = by(c, W * 0.78, W * 0.62, W * 0.56), th = by(c, H * 0.8, H * 0.86, H * 0.88), tx = (W - tw) / 2, ty = (H - th) / 2;
  const paper = pal.dark ? pal.surface : '#ffffff', ink = on(pal.ink, paper), acc = on(pal.accent, paper, 3.2);
  const stubY = th * 0.78;
  const shape = ticketV(tw, th, 2 * u, 3.2 * u, stubY);
  an(c.path(tx, ty, tw, th, shape, paper, 'Ticket', { shadow: { c: alpha('#000000', 0.22), x: 0, y: 1.4 * u, blur: 4 * u } }), E('rise', 100, 900));
  an(c.rect(tx, ty, tw, th * 0.2, pal.accent, 'Ticket band', { radius: 2 * u }), E('wipe', 400, 800));
  an(c.path(tx + 3.6 * u, ty + stubY - 0.15 * u, tw - 7.2 * u, 0.3 * u, dashH(tw - 7.2 * u, 0.3 * u, 1.2 * u, 0.9 * u), alpha(ink, 0.4), 'Perforation'), E('fade', 800));
  const adm = T(c, lab(k, 'admit', 'Admit one'), tx + 5 * u, ty + 4 * u, tw - 10 * u, 2.8 * u, pal.onAccent, { name: 'Admit', role: 'label', align: 'center', lines: 1 });
  an(adm, E('fade', 700));
  const kk = T(c, k.kicker, tx + 5 * u, adm.y + adm.h + 1 * u, tw - 10 * u, by(c, 6, 4.6, 4.2) * u, pal.onAccent, { name: 'Kicker', face: lf(k, 'kf', SF.lobster), align: 'center', lines: 1, maxH: th * 0.2 - 9 * u });
  an(kk, E('pop', 850));
  inv(c, { ...k, kicker: undefined, cta: undefined }, { x: tx + 6 * u, w: tw - 12 * u, y0: ty + th * 0.22, y1: ty + stubY - 3 * u, ink, muted: on(pal.muted, paper), acc, head: hf(c, k, SF.abril), hs: by(c, 8, 6.4, 6), h2: h2f(k, SF.courgette), h2s: 5, t0: 1000, noCta: true, scale: by(c, 1, 0.9, 0.86) });
  const bw = tw * 0.5;
  an(c.path(tx + (tw - bw) / 2, ty + stubY + 3 * u, bw, th - stubY - 10 * u, barcodeD(bw, th - stubY - 10 * u, c.r), ink, 'Barcode'), E('wipe', 1800, 700));
  const sn = T(c, k.cta ?? lab(k, 'no', 'No. 0427'), tx + 5 * u, ty + th - 6 * u, tw - 10 * u, 2.4 * u, on(pal.muted, paper), { name: 'Ticket number', role: 'label', align: 'center', lines: 1 });
  an(sn, E('fade', 2000));
  done(c, 8000);
}
/** Vertical ticket with rounded corners and side notches at y = ny. */
function ticketV(w: number, h: number, r: number, nr: number, ny: number): string {
  const pts: Pt[] = [];
  const corner = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  corner(r, r, Math.PI); corner(w - r, r, -Math.PI / 2);
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 - (i / 12) * Math.PI; pts.push([w + Math.cos(a) * nr, ny + Math.sin(a) * nr]); }
  corner(w - r, h - r, 0); corner(r, h - r, Math.PI / 2);
  for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 - (i / 12) * Math.PI; pts.push([Math.cos(a) * nr, ny + Math.sin(a) * nr]); }
  return pp(pts);
}

/* ============================== 18. Polaroid ============================== */
/** Engagement / graduation / birthday: tilted polaroid (drop-in photo), washi tape, handwritten caption, details. */
export function e5Polaroid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, 16, Math.round(16 * H / W), 0.2 * u), alpha(pal.ink, 0.08), 'Dot grid'), E('fade', 0));
  const pw = by(c, W * 0.7, W * 0.56, W * 0.5), cy = by(c, H * 0.32, H * 0.3, H * 0.34);
  const rot = Number(lab(k, 'rot', '-4'));
  an(c.rect(W / 2 - pw * 0.48, cy - pw * 0.6, pw * 0.96, pw * 1.2, pal.accent2, 'Backing card', { rot: -rot * 1.6, radius: 0.6 * u }), E('fade', 100));
  const p = polaroid(c, W / 2, cy, pw, rot, lab(k, 'photo', 'none'), { bottom: pw * 0.22 });
  an([p.card, p.fr], E('drop', 300, 900));
  an(tape(c, W / 2, cy - p.h / 2 + 0.5 * u, pw * 0.34, 4.2 * u, rot + 4, pal.accent), E('pop', 900));
  const cap = T(c, lab(k, 'caption', k.head2 ?? ''), W / 2 - pw * 0.42, 0, pw * 0.84, by(c, 5.6, 4.6, 4.4) * u, '#2a2a2a', { name: 'Caption', face: SF.patrick(), align: 'center', lines: 1, extra: { rot } });
  cap.x = p.capCenter[0] - cap.w / 2; cap.y = p.capCenter[1] - cap.h / 2;
  an(cap, E('typewriter', 1100, 900));
  const acc = on(pal.accent, pal.bg, 3.2);
  inv(c, { ...k, head2: undefined }, { x: 9 * u, w: W - 18 * u, y0: cy + p.h / 2 + 5 * u, y1: H - 7 * u, anchor: 'top', ink: pal.ink, muted: pal.muted, acc, head: hf(c, k, SF.dancing), hs: by(c, 9, 7.4, 7), t0: 1400, ctaBg: pal.ink, ctaFg: pal.bg });
  done(c, 8000);
}

void [disc, rrect, bubbles, gift, stemFlower, strings, pennants, star8, pointArch, rotAll, qpts, thick, seal, ringD, starPts, F, sparkAt, ellPts, mix, hole];
