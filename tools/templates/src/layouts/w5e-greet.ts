/**
 * W5-E animated greetings: birthday, valentine, mother's / father's day, anniversary (1:1 posts, 9:16 stories,
 * 5×7 cards, WhatsApp status). Staged reveals: art → greeting → name → message → sign-off.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, LP, done, T, SF, lf, st, inv, asp, by, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, sparkAt, dots,
  ringD, lab, parts, dk, lt, lc, gift, sprinkles, stemFlower, pennants, ecg, vinyl, rectP, rotAll, laurel, heartD, bubbles, type Pt,
} from './w5e-kit.ts';
import { confettiD, heartsField, wreathRing, leafPts, greens } from './w4d-kit.ts';
import { frame } from './w4m-kit.ts';

const hf = (k: Copy, d: () => Face) => lf(k, 'hf', d);
const sf = (k: Copy, d: () => Face) => lf(k, 'sf', d);
/** Greeting block: kicker → head → head2 (name) → sub (message) → note (sign-off). */
function greetBlock(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { ink: string; muted: string; acc: string; head: Face; hs: number; h2?: Face; h2s?: number; anchor?: 'top' | 'middle' | 'bottom'; align?: 'left' | 'center' | 'right'; t0?: number; kf?: Face }) {
  return inv(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub, note: k.note }, { x, w, y0, y1, ink: o.ink, muted: o.muted, acc: o.acc, head: o.head, hs: o.hs * 1.2, h2: o.h2, h2s: o.h2s ? o.h2s * 1.15 : undefined, anchor: 'middle', align: o.align, scale: 1.2, t0: o.t0, kf: o.kf, noCta: true });
}
const tallish = (c: Ctx) => asp(c) !== 'sq';

/* ============================== BIRTHDAY ============================== */

/** Stacked "HAPPY / BIRTH / DAY" block type, sprinkles rain, name on a tilted ribbon. */
export function g5Sprinkle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const box = { x: W * 0.08, y: H * 0.2, w: W * 0.84, h: H * 0.55 };
  const cols = [pal.accent, pal.accent2, lc(k, 'c3', mix(pal.accent, pal.accent2, 0.5))];
  cols.forEach((col, i) => an(c.path(0, 0, W, H, sprinkles(W, H, c.r, 28, 3 * u, box), col, `Sprinkles ${i + 1}`), E('drop', i * 200, 900)));
  const words = parts(lab(k, 'stack', 'Happy|Birth|day'));
  const HF = hf(k, SF.ultra);
  const sz = by(c, 22, 19, 17) * u;
  let y = by(c, H * 0.22, H * 0.18, H * 0.14);
  const objs = words.map((wd, i) => {
    const t = T(c, wd, 7 * u, y, W - 14 * u, sz, i === 1 ? on(pal.accent, pal.bg, 3) : pal.ink, { name: `Word ${i + 1}`, face: HF, align: 'center', lines: 1, upper: true });
    an(t, E('stomp', 400 + i * 300, 500));
    y += t.h * 0.92;
    return t;
  });
  const ry = y + 3 * u, rw = W * 0.7, rh = by(c, 11, 10, 9.5) * u;
  an(c.rect((W - rw) / 2, ry, rw, rh, pal.accent, 'Name ribbon', { rot: -3, radius: 1 * u }), E('wipe', 1400, 700));
  const nm = T(c, k.head2, (W - rw) / 2 + 2 * u, ry, rw - 4 * u, rh * 0.62, pal.onAccent, { name: 'Name', face: sf(k, SF.pacifico), align: 'center', lines: 1, extra: { rot: -3 } });
  nm.y = ry + (rh - nm.h) / 2;
  an(nm, E('pop', 1700), LP('pulse', 1800));
  greetBlock(c, { sub: k.sub, note: k.note }, 10 * u, W - 20 * u, ry + rh + 3 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc: pal.accent, head: SF.jost(), hs: 4, t0: 2000, anchor: 'top' });
  void objs;
  done(c, 7000);
}

/** Gift box: lid drops on, bow pops, sparkles; greeting above, message below. */
export function g5Gift(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(170, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3.2);
  const sq = asp(c) === 'sq';
  const gw = by(c, W * 0.56, W * 0.46, W * 0.4), gh = gw * 1.05;
  const gx = sq ? 7 * u : (W - gw) / 2, gy = by(c, H * 0.36, H * 0.36, (H - gh) / 2 + 4 * u);
  const g = gift(gw, gh);
  const box = lc(k, 'box', pal.accent), rib = lc(k, 'ribbon', pal.accent2);
  an(c.ellipse(gx - gw * 0.1, gy + gh - gh * 0.04, gw * 1.2, gh * 0.1, alpha('#000000', 0.12), 'Shadow'), E('fade', 100));
  an(c.path(gx, gy, gw, gh, g.box, box, 'Gift box'), E('rise', 200, 800));
  an(c.path(gx, gy, gw, gh, g.ribbon, rib, 'Ribbon'), E('wipe', 600, 600));
  an(c.path(gx, gy, gw, gh, g.lid, dk(box, 0.12), 'Gift lid'), E('drop', 800, 600), LP('hop', 2400));
  an(c.path(gx, gy, gw, gh, g.bow, rib, 'Bow'), E('pop', 1100), LP('hop', 2400));
  an(c.path(gx - gw * 0.3, gy - gh * 0.2, gw * 1.6, gh * 0.6, sparkles(gw * 1.6, gh * 0.6, c.r, 9, 1.2 * u, 3 * u), alpha(acc, 0.8), 'Sparkles'), E('fade', 1300), LP('neon', 2200));
  if (sq) {
    greetBlock(c, k, gx + gw + 5 * u, W - gx - gw - 11 * u, 7 * u, H - 7 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.lilita), hs: 8, h2: sf(k, SF.dancing), h2s: 6.4, t0: 300, align: 'left' });
    done(c, 7000);
    return;
  }
  greetBlock(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, 8 * u, W - 16 * u, 6 * u, gy - gh * 0.18, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.lilita), hs: by(c, 11, 9.5, 8.5), h2: sf(k, SF.dancing), h2s: by(c, 8, 7, 6.4), t0: 300 });
  greetBlock(c, { sub: k.sub, note: k.note }, 9 * u, W - 18 * u, gy + gh + 3 * u, H - 5 * u, { ink: pal.ink, muted: pal.muted, acc, head: SF.jost(), hs: 4, t0: 1600 });
  done(c, 7000);
}

/** Pennant garland across the top, big script greeting, confetti floor. */
export function g5Pennant(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = [pal.accent, pal.accent2, lc(k, 'c3', mix(pal.accent, '#ffffff', 0.45))];
  const gy = by(c, 6, 3, 2) * u, sag = by(c, 8, 7, 6) * u, fh = by(c, 12, 10, 9) * u;
  for (let row = 0; row < (tallish(c) ? 2 : 1); row++) {
    const y = gy + row * (sag + fh + 6 * u);
    an(c.path(-2 * u, y, W + 4 * u, sag + 0.4 * u, pp([...Array.from({ length: 41 }, (_, i) => [(i / 40) * (W + 4 * u), Math.sin((i / 40) * Math.PI) * sag] as Pt), ...Array.from({ length: 41 }, (_, i) => [((40 - i) / 40) * (W + 4 * u), Math.sin(((40 - i) / 40) * Math.PI) * sag + 0.3 * u] as Pt)]), alpha(pal.ink, 0.4), `String ${row + 1}`), E('wipe', row * 300, 700));
    pennants(W + 4 * u, sag, 9, fh, 3).forEach((d, i) => an(c.path(-2 * u, y, W + 4 * u, sag + fh, d, cols[(i + row) % 3]!, `Pennants ${row + 1}-${i + 1}`), E('drop', 300 + row * 300 + i * 150), LP('wobble', 2600 + i * 300)));
  }
  an(c.path(0, H * 0.8, W, H * 0.2, confettiD(W, H * 0.2, c.r, 30, 2.2 * u), alpha(pal.accent, 0.7), 'Confetti floor'), E('rise', 600));
  const acc = on(pal.accent, pal.bg, 3.2);
  greetBlock(c, k, 9 * u, W - 18 * u, gy + (tallish(c) ? 2 : 1) * (sag + fh + 6 * u), H * 0.8, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.lobster), hs: by(c, 13, 11, 10), h2: sf(k, SF.mont), h2s: by(c, 6, 5.4, 5), t0: 900 });
  done(c, 7000);
}

/** Single tall candle on a dark field: flame flickers, glow breathes, "make a wish". */
export function g5Candle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#1a1430';
  c.bg(radial(lt(bg, 0.08), dk(bg, 0.25), 0.5, 0.35, 0.9));
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 18, 0.8 * u, 2 * u), alpha('#ffe9b0', 0.5), 'Stars'), E('fade', 0), LP('neon', 3200));
  const cw = by(c, 9, 8, 7) * u, ch = by(c, H * 0.3, H * 0.28, H * 0.26), cx = W / 2 - cw / 2, cy = by(c, H * 0.24, H * 0.22, H * 0.18);
  const wax = lc(k, 'wax', pal.accent);
  an(c.ellipse(W / 2 - 18 * u, cy - 26 * u, 36 * u, 36 * u, radial(alpha('#ffd166', 0.45), alpha('#ffd166', 0)), 'Glow'), E('fade', 800), LP('breathe', 1800));
  an(c.rect(cx, cy, cw, ch, wax, 'Candle', { radius: 1 * u }), E('rise', 200, 800));
  an(c.path(cx, cy, cw, ch, stripesIn(cw, ch), alpha('#ffffff', 0.35), 'Candle stripes'), E('rise', 200, 800));
  an(c.rect(W / 2 - 0.25 * u, cy - 2.4 * u, 0.5 * u, 2.6 * u, '#3a2a1a', 'Wick'), E('fade', 700));
  const fw = 5 * u, fh = 9 * u;
  an(c.path(W / 2 - fw / 2, cy - 2.2 * u - fh, fw, fh, pp([...ellPts(fw / 2, fh * 0.7, fw / 2, fh * 0.3, 0, 20, 0, Math.PI), [fw / 2, 0]]), '#ffb703', 'Flame'), E('neon', 900, 900), LP('pulse', 800));
  an(c.path(W / 2 - fw / 4, cy - 2.2 * u - fh * 0.5, fw / 2, fh * 0.5, pp([...ellPts(fw / 4, fh * 0.35, fw / 4, fh * 0.15, 0, 16, 0, Math.PI), [fw / 4, 0]]), '#fff3c4', 'Flame core'), E('neon', 950, 900), LP('pulse', 800));
  greetBlock(c, k, 9 * u, W - 18 * u, cy + ch + 5 * u, H - 6 * u, { ink: '#fff8ec', muted: '#e6dcf2', acc: '#ffd166', head: hf(k, SF.playI), hs: by(c, 10, 8.4, 7.4), h2: sf(k, SF.alex), h2s: by(c, 9, 8, 7), t0: 1300, anchor: 'top' });
  done(c, 7000);
}
const stripesIn = (w: number, h: number) => { let d = ''; for (let i = 0; i < 7; i++) { const y = (i / 7) * h; d += pp([[0, y + h * 0.04], [w, y], [w, y + h * 0.03], [0, y + h * 0.07]]); } return d; };

/** Giant age numeral with an offset shadow layer, confetti dots, greeting and name. */
export function g5Number(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(160, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, confettiD(W, H, c.r, 34, 2 * u, { x: W * 0.1, y: H * 0.2, w: W * 0.8, h: H * 0.6 }), alpha(pal.accent2, 0.8), 'Confetti'), E('drop', 0, 900));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  const NF = lf(k, 'nf', SF.abril);
  const sz = by(c, 52, 46, 40) * u;
  const ny = by(c, H * 0.12, H * 0.08, H * 0.05);
  const sh = T(c, lab(k, 'age', '30'), 8 * u + 1.6 * u, ny + 1.6 * u, W - 16 * u, sz, alpha(pal.ink, 0.18), { name: 'Age shadow', face: NF, align: 'center', lines: 1 });
  const n = T(c, lab(k, 'age', '30'), 8 * u, ny, W - 16 * u, sz, acc, { name: 'Age', face: NF, align: 'center', lines: 1 });
  c.overlapOk.add(sh.id); c.overlapOk.add(n.id);
  an(sh, E('fade', 500)); an(n, E('pop', 300, 700), LP('breathe', 3000));
  greetBlock(c, k, 9 * u, W - 18 * u, n.y + n.h + 1 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.mont), hs: by(c, 8, 7, 6), h2: sf(k, SF.satisfy), h2s: by(c, 8, 7, 6.4), t0: 900, anchor: 'top' });
  done(c, 7000);
}

/** Sticker-style plaques ("HAPPY" "BIRTHDAY" "name") tumble in at angles, stars pop around. */
export function g5Sticker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, 12, Math.round(12 * H / W), 0.35 * u), alpha(pal.ink, 0.07), 'Dots'), E('fade', 0));
  const words = parts(lab(k, 'stack', 'Happy|Birthday'));
  if (k.head2) words.push(k.head2);
  const cols = [pal.accent, pal.accent2, lc(k, 'c3', pal.ink)];
  const rots = [-6, 4, -3];
  const sz = by(c, 17, 14, 11) * u;
  let y = by(c, H * 0.2, H * 0.14, H * 0.08);
  words.forEach((wd, i) => {
    const bg = cols[i % 3]!, fg = on('#ffffff', bg);
    const face = i === 2 ? lf(k, 'sf', SF.pacifico) : lf(k, 'hf', SF.titan);
    const t = T(c, wd, 0, 0, W - 24 * u, i === 2 ? sz * 0.8 : sz, fg, { name: `Sticker word ${i + 1}`, face, align: 'center', lines: 1, upper: i < 2, extra: { rot: rots[i % 3]! } });
    c.hug(t, 2);
    const pw = t.w + 6 * u, ph = t.h * 1.18 + 2.4 * u, px = (W - pw) / 2 + (i % 2 ? 4 : -4) * u;
    const pl = c.rect(px, y, pw, ph, bg, `Sticker ${i + 1}`, { rot: rots[i % 3]!, radius: ph / 2, stroke: { c: '#ffffff', w: 1.2 * u }, shadow: { c: alpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 1.6 * u } });
    t.x = px + 3 * u; t.y = y + (ph - t.h) / 2 + t.h * 0.08;
    c.front(t);
    an([pl, t], E('tumble', 300 + i * 350, 800));
    y += ph + by(c, 4, 3, 2) * u;
  });
  for (let i = 0; i < 6; i++) {
    const s = (2.5 + c.r() * 3) * u, x = c.r() * (W - s), yy = c.r() < 0.5 ? c.r() * H * 0.12 : H * 0.12 + c.r() * (y - H * 0.12);
    an(c.path(x, yy, s, s, sparkAt(s / 2, s / 2, s), i % 2 ? pal.accent : pal.accent2, `Star ${i + 1}`), E('pop', 1200 + i * 120), LP('pulse', 1400 + i * 200));
  }
  greetBlock(c, { sub: k.sub, note: k.note }, 9 * u, W - 18 * u, y + 2 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc: pal.accent, head: SF.jost(), hs: 4, t0: 1800, anchor: 'top' });
  done(c, 7000);
}

/* ============================== VALENTINE ============================== */

/** One big heart beats while a heartbeat line wipes across; short line + names. */
export function v5Pulse(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(170, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  const hs = by(c, 56, 46, 40) * u, hy = by(c, H * 0.16, H * 0.12, H * 0.08);
  an(c.path(W / 2 - hs / 2, hy, hs, hs * 0.92, heartD(hs, hs * 0.92), lc(k, 'heart', pal.accent), 'Heart'), E('pop', 200, 700), LP('pulse', 1000));
  an(c.path(0, hy + hs * 0.3, W, hs * 0.32, ecg(W, hs * 0.32, 0.6 * u), on('#ffffff', pal.accent), 'Heartbeat line'), E('wipe', 700, 1200));
  greetBlock(c, k, 9 * u, W - 18 * u, hy + hs + 3 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.play9), hs: by(c, 9, 7.6, 6.4), h2: sf(k, SF.allura), h2s: by(c, 9, 8, 7), t0: 1300, anchor: 'top' });
  done(c, 6500);
}

/** Lined notepaper on a pinboard: typed opener, handwritten message, doodled hearts. */
export function v5Note(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lc(k, 'board', pal.dark ? pal.bg : mix(pal.accent, '#ffffff', 0.82)));
  const pw = W * 0.8, ph = by(c, H * 0.66, H * 0.74, H * 0.8), px = (W - pw) / 2, py = (H - ph) / 2;
  const paper = '#fffdf6', lineC = '#cfe0ef', red = '#e8a0a0', ink = '#2b2b3a';
  an(c.rect(px, py, pw, ph, paper, 'Notepaper', { rot: -1.5, shadow: { c: alpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 100, 800));
  let lines = '';
  for (let y = 12 * u; y < ph - 3 * u; y += 6 * u) lines += pp(rectP(0, y, pw, 0.15 * u));
  an(c.path(px, py, pw, ph, lines, lineC, 'Ruled lines', { rot: -1.5 }), E('fade', 300));
  an(c.path(px, py, pw, ph, pp(rectP(9 * u, 0, 0.2 * u, ph)), red, 'Margin line', { rot: -1.5 }), E('fade', 300));
  an(c.circle(W / 2, py + 1.5 * u, 2 * u, pal.accent, 'Pin', { shadow: { c: alpha('#000000', 0.25), x: 0.3 * u, y: 0.5 * u, blur: 0.8 * u } }), E('drop', 600));
  const top = T(c, k.kicker, px + 12 * u, py + 7 * u, pw - 18 * u, 3 * u, ink, { name: 'Typed line', face: SF.mono(), lines: 1, extra: { rot: -1.5 } });
  an(top, E('typewriter', 900, 900));
  const r = st(c, px + 12 * u, pw - 18 * u, py + 14 * u, py + ph - 14 * u, [
    { s: k.head, size: by(c, 11, 10, 9) * u, color: on(pal.accent, paper, 3), face: hf(k, SF.patrick), name: 'Headline', lines: 3, extra: { rot: -1.5 } },
    { s: k.sub, size: by(c, 5, 4.6, 4.2) * u, color: ink, face: SF.handlee(), name: 'Message', lines: 6, gap: 2, extra: { rot: -1.5 } },
    { s: k.note, size: by(c, 5.4, 5, 4.6) * u, color: on(pal.accent, paper, 3), face: sf(k, SF.marck), name: 'Sign-off', lines: 2, gap: 3, extra: { rot: -1.5 } },
  ], { anchor: 'top', t0: 1300, step: 400, fx: 'fade' });
  const hy = Math.min(r.bottom + 3 * u, py + ph - 12 * u);
  an(c.path(px + pw - 26 * u, hy, 20 * u, 10 * u, heartD(9 * u, 8 * u) + heartD(6 * u, 5.4 * u).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + 11 * u) * 10) / 10} ${Math.round((Number(b) + 3 * u) * 10) / 10}`), alpha(pal.accent, 0.75), 'Doodle hearts', { rot: -8 }), E('pop', 2200), LP('pulse', 1200));
  done(c, 7500);
}

/** Hearts float up in three layers behind a soft rounded card with the greeting. */
export function v5Float(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg2, pal.bg));
  const cols = [pal.accent, pal.accent2, lt(pal.accent, 0.4)];
  cols.forEach((col, i) => an(c.path(0, 0, W, H, heartsField(W, H, c.r, 9, (2 + i) * u, (4 + i * 2) * u), alpha(col, 0.75), `Hearts ${i + 1}`), E('rise', i * 250, 1200), LP('hop', 2400 + i * 400)));
  const cw = W * 0.74, ch = by(c, H * 0.44, H * 0.5, H * 0.56), cx = (W - cw) / 2, cy = (H - ch) / 2;
  const card = pal.dark ? pal.surface : '#ffffff';
  an(c.rect(cx, cy, cw, ch, alpha(card, 0.94), 'Card', { radius: 4 * u, shadow: { c: alpha('#000000', 0.14), x: 0, y: 1 * u, blur: 4 * u } }), E('pop', 500, 700));
  greetBlock(c, k, cx + 6 * u, cw - 12 * u, cy + 5 * u, cy + ch - 5 * u, { ink: on(pal.ink, card), muted: on(pal.muted, card), acc: on(pal.accent, card, 3), head: hf(k, SF.yeseva), hs: by(c, 8, 7, 6.4), h2: sf(k, SF.parisienne), h2s: by(c, 9, 8, 7), t0: 1000 });
  done(c, 7000);
}

/** Two round photo frames (drop-in) overlapping with a heart badge; names below. */
export function v5Pair(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, heartsField(W, H, c.r, 14, 1.5 * u, 3 * u), alpha(pal.accent2, 0.6), 'Tiny hearts'), E('fade', 0), LP('neon', 3000));
  const D = by(c, 44, 38, 34) * u, cy = by(c, H * 0.3, H * 0.3, H * 0.3);
  const ring = { c: '#ffffff', w: 1.2 * u };
  an(frame(c, W / 2 - D * 0.9, cy - D / 2, D, D, 'circle', lab(k, 'photo', 'none'), { name: 'Photo 1', stroke: ring }), E('pan', 200, 900));
  an(frame(c, W / 2 - D * 0.1, cy - D / 2, D, D, 'circle', lab(k, 'photo2', lab(k, 'photo', 'none')), { name: 'Photo 2', stroke: ring }), E('pan-right', 300, 900));
  const hs = 14 * u;
  an(c.circle(W / 2, cy + D * 0.36, hs * 0.75, '#ffffff', 'Badge'), E('pop', 900));
  an(c.path(W / 2 - hs / 2, cy + D * 0.36 - hs * 0.46, hs, hs * 0.92, heartD(hs, hs * 0.92), pal.accent, 'Heart badge'), E('pop', 1000), LP('pulse', 1000));
  const acc = on(pal.accent, pal.bg, 3);
  greetBlock(c, k, 9 * u, W - 18 * u, cy + D / 2 + 6 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.prata), hs: by(c, 8, 7, 6), h2: sf(k, SF.pinyon), h2s: by(c, 8, 7, 6.4), t0: 1300, anchor: 'top' });
  done(c, 7000);
}

/* ============================== MOTHER'S / FATHER'S DAY ============================== */

/** A row of stem flowers grows from the bottom edge; greeting in the sky above. */
export function m5Bloom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const g = greens(pal.dark);
  const n = 7, fw = W / (n - 1.2);
  const cols = [pal.accent, pal.accent2, lc(k, 'f3', mix(pal.accent, '#ffffff', 0.4)), lc(k, 'f4', '#f2b8c6')];
  for (let i = 0; i < n; i++) {
    const fh = (by(c, 0.36, 0.34, 0.32) + (i % 3) * 0.05) * H, x = -fw * 0.4 + i * fw * 0.95, y = H - fh;
    const f = stemFlower(fw, fh, 5 + (i % 3), (i % 2 ? 1 : -1) * 0.5);
    const col = cols[i % 4]!;
    an([c.path(x, y, fw, fh, f.stem, g.stem, `Stem ${i + 1}`), c.path(x, y, fw, fh, f.leaves, g.leaf, `Leaves ${i + 1}`)], E('rise', 100 + i * 120, 900));
    an([c.path(x, y, fw, fh, f.petals, col, `Bloom ${i + 1}`), c.path(x, y, fw, fh, f.centre, dk(col, 0.3), `Bloom centre ${i + 1}`)], E('pop', 800 + i * 120), LP('wobble', 2600 + i * 250));
  }
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  greetBlock(c, k, 9 * u, W - 18 * u, 6 * u, H * (1 - by(c, 0.36, 0.34, 0.32) - 0.1) - 4 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cormB), hs: by(c, 10, 8.4, 7.6), h2: sf(k, SF.alex), h2s: by(c, 10, 8.6, 7.6), t0: 1200 });
  done(c, 7000);
}

/** Big script word with a swash underline wiping in, three qualities pop as pills. */
export function m5Swash(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, 10, Math.round(10 * H / W), 0.3 * u), alpha(pal.accent, 0.12), 'Dots'), E('fade', 0));
  const acc = on(pal.accent, pal.bg, 3);
  const y0 = by(c, H * 0.18, H * 0.14, H * 0.1);
  const kk = T(c, k.kicker, 8 * u, y0, W - 16 * u, 3.2 * u, acc, { name: 'Kicker', role: 'label', align: 'center', lines: 2 });
  an(kk, E('fade', 200));
  const big = T(c, lab(k, 'word', 'Mom'), 6 * u, kk.y + kk.h + 2 * u, W - 12 * u, by(c, 34, 30, 26) * u, pal.ink, { name: 'Big word', face: sf(k, SF.alex), align: 'center', lines: 1 });
  an(big, E('fade', 500, 1000));
  const sw = W * 0.6, sh = 5 * u;
  const swD = (() => { const top: Pt[] = [], bot: Pt[] = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = t * sw, y = sh * 0.5 + Math.sin(t * Math.PI * 1.2 - 0.3) * sh * 0.4, th = Math.sin(t * Math.PI) * sh * 0.22 + 0.15 * u; top.push([x, y - th]); bot.push([x, y + th]); } return pp([...top, ...bot.reverse()]); })();
  an(c.path((W - sw) / 2, big.y + big.h - 1 * u, sw, sh, swD, pal.accent, 'Swash'), E('wipe', 1100, 800));
  const q = parts(lab(k, 'q', 'Kind|Strong|Loved'));
  let y = big.y + big.h + sh + 4 * u;
  const pills = q.map((s, i) => {
    const t = T(c, s, 0, 0, W * 0.4, by(c, 4.2, 3.8, 3.4) * u, i === 1 ? pal.onAccent : pal.ink, { name: `Quality ${i + 1}`, face: SF.jost(500), align: 'center', lines: 1 });
    c.hug(t, 2);
    return t;
  });
  const gap = 2 * u, pad = 2.6 * u;
  const tot = pills.reduce((a, t) => a + t.w + 2 * pad, 0) + gap * (pills.length - 1);
  let x = (W - tot) / 2;
  if (tot > W - 12 * u) x = 6 * u;
  pills.forEach((t, i) => {
    const pw = t.w + 2 * pad, ph = t.h + 1.6 * u;
    const r = c.rect(x, y, pw, ph, i === 1 ? pal.accent : alpha(pal.accent, 0.12), `Quality pill ${i + 1}`, { radius: ph / 2 });
    t.x = x + pad; t.y = y + 0.8 * u; c.front(t);
    an([r, t], E('pop', 1500 + i * 250));
    x += pw + gap;
  });
  y += pills[0] ? pills[0].h + 6 * u : 0;
  greetBlock(c, { head: k.head, sub: k.sub, note: k.note }, 9 * u, W - 18 * u, y, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.prata), hs: by(c, 6.4, 5.6, 5), t0: 2200, anchor: 'top' });
  done(c, 7500);
}

/** Arch photo frame (drop-in) with leafy branch, greeting beside / under it. */
export function m5Arch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const sq = asp(c) === 'sq';
  const aw = sq ? W * 0.42 : W * 0.66, ah = sq ? H * 0.7 : by(c, H * 0.44, H * 0.46, H * 0.5), ax = sq ? 7 * u : (W - aw) / 2, ay = sq ? (H - ah) / 2 : 7 * u;
  an(c.rect(ax + 2 * u, ay + 2 * u, aw, ah, pal.accent, 'Arch backdrop', { mask: { frame: 'arch' } }), E('rise', 100, 800));
  an(frame(c, ax, ay, aw, ah, 'arch', lab(k, 'photo', 'flowers'), { name: 'Photo frame' }), E('rise', 250, 800));
  const g = greens(pal.dark);
  const bw = aw * 0.7, bh = aw * 0.7;
  let leaves = '';
  for (let i = 0; i < 7; i++) { const t = i / 6; leaves += pp(leafPts(bw * 0.1 + t * bw * 0.7, bh * 0.9 - t * bh * 0.75, -0.9 + (i % 2 ? 0.7 : -0.7), bw * 0.28, bw * 0.1)); }
  an(c.path(ax - aw * 0.12, ay + ah - bh * 0.85, bw, bh, leaves, g.leaf, 'Leaves'), E('wipe', 900, 900));
  const acc = on(pal.accent, pal.bg2, 3);
  if (sq) greetBlock(c, k, ax + aw + 6 * u, W - ax - aw - 12 * u, 8 * u, H - 8 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cormB), hs: 8, h2: sf(k, SF.allura), h2s: 7, t0: 1100, align: 'left' });
  else greetBlock(c, k, 9 * u, W - 18 * u, ay + ah + 5 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cormB), hs: by(c, 9, 7.6, 7), h2: sf(k, SF.allura), h2s: by(c, 9, 8, 7), t0: 1100, anchor: 'top' });
  done(c, 7000);
}

/** Word tiles: a grid of rounded tiles with qualities pops in, centre tile carries the name. */
export function m5Tiles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const acc = on(pal.accent, pal.bg, 3);
  const q = parts(lab(k, 'q', 'Patient|Funny|Wise|Brave|Warm|Strong|Kind|Loving'));
  const cols = 3, gap = 2 * u, M = 8 * u, tw = (W - 2 * M - (cols - 1) * gap) / cols, th = tw * by(c, 0.95, 0.7, 0.42);
  const gy = by(c, H * 0.1, H * 0.07, H * 0.05);
  const cells = [...q.slice(0, 4), '', ...q.slice(4, 8)];
  cells.forEach((wd, i) => {
    const x = M + (i % cols) * (tw + gap), y = gy + Math.floor(i / cols) * (th + gap);
    if (i === 4) {
      an(c.rect(x, y, tw, th, pal.accent, 'Centre tile', { radius: 2 * u }), E('pop', 200), LP('breathe', 2600));
      const t = T(c, lab(k, 'word', 'Mom'), x + 1 * u, 0, tw - 2 * u, th * 0.55, pal.onAccent, { name: 'Centre word', face: sf(k, SF.pacifico), align: 'center', lines: 1 });
      t.y = y + (th - t.h) / 2;
      an(t, E('pop', 300));
      return;
    }
    const bg = i % 2 ? alpha(pal.accent2, 0.35) : pal.surface;
    an(c.rect(x, y, tw, th, bg, `Tile ${i + 1}`, { radius: 2 * u, stroke: { c: alpha(pal.ink, 0.08), w: 0.15 * u } }), E('pop', 500 + i * 120));
    const t = T(c, wd, x + 1 * u, 0, tw - 2 * u, by(c, 4.2, 3.8, 3.4) * u, on(pal.ink, i % 2 ? mix(pal.accent2, pal.bg, 0.65) : pal.surface), { name: `Tile word ${i + 1}`, face: SF.jost(700), align: 'center', lines: 1 });
    t.y = y + (th - t.h) / 2;
    an(t, E('fade', 600 + i * 120));
  });
  const y1 = gy + 3 * (th + gap) + 3 * u;
  greetBlock(c, k, 9 * u, W - 18 * u, y1, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.play9), hs: by(c, 8.4, 7, 6), h2: sf(k, SF.dancing), h2s: by(c, 7, 6, 5.4), t0: 1700 });
  done(c, 7500);
}

/* ============================== ANNIVERSARY ============================== */

/** Two interlocking rings drop in from either side, glints, greeting + names. */
export function a5Rings(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(radial(lt(pal.bg, 0.06), pal.bg2, 0.5, 0.3, 0.9));
  const gold = lc(k, 'gold', pal.dark ? '#e9c46a' : '#b8913f');
  const R = by(c, 32, 28, 24) * u, cy = by(c, H * 0.26, H * 0.26, H * 0.26), t = 2.4 * u;
  an(c.path(W / 2 - R * 0.85, cy - R / 2, R, R, ringD(R, t), gold, 'Ring 1'), E('pan', 200, 900));
  an(c.path(W / 2 - R * 0.15, cy - R / 2, R, R, ringD(R, t), lt(gold, 0.25), 'Ring 2'), E('pan-right', 300, 900));
  an(c.path(W / 2 - R, cy - R * 0.9, 2 * R, R * 1.8, sparkles(2 * R, R * 1.8, c.r, 7, 1.5 * u, 3.4 * u), lt(gold, 0.4), 'Glints'), E('fade', 1000), LP('neon', 2400));
  const acc = on(gold, [pal.bg, pal.bg2], 4.6);
  greetBlock(c, k, 9 * u, W - 18 * u, cy + R / 2 + 5 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.cinzel), hs: by(c, 7.6, 6.6, 6), h2: sf(k, SF.pinyon), h2s: by(c, 9, 8, 7), t0: 1200, anchor: 'top', kf: SF.cinzelR() });
  done(c, 7000);
}

/** Years numeral inside a leaf wreath that draws itself; "years of us" line. */
export function a5Years(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = greens(pal.dark);
  const R = by(c, 30, 27, 24) * u, cx = W / 2, cy = by(c, H * 0.3, H * 0.3, H * 0.32);
  an(c.path(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4, wreathRing(R * 1.2, R * 1.2, R, 26, R * 0.26, R * 0.1, 12, 14), g.leaf, 'Wreath'), E('wipe', 100, 1200));
  an(c.path(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4, sparkles(R * 2.4, R * 2.4, c.r, 6, 1.2 * u, 2.6 * u), alpha(pal.accent, 0.7), 'Sparkles'), E('fade', 1200), LP('neon', 2600));
  const acc = on(pal.accent, pal.bg, 3);
  const n = T(c, lab(k, 'years', '10'), cx - R * 0.8, 0, R * 1.6, R * 0.95, acc, { name: 'Years', face: lf(k, 'nf', SF.bodoni), align: 'center', lines: 1 });
  n.y = cy - n.h * 0.62;
  an(n, E('pop', 600, 700));
  const yl = T(c, lab(k, 'yl', 'years'), cx - R * 0.8, n.y + n.h - 1 * u, R * 1.6, 3.4 * u, pal.muted, { name: 'Years label', face: SF.montL(), align: 'center', lines: 1 });
  an(yl, E('fade', 900));
  greetBlock(c, k, 9 * u, W - 18 * u, cy + R * 1.2 + 2 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.corm), hs: by(c, 9, 7.6, 6.4), h2: sf(k, SF.allura), h2s: by(c, 8, 7, 6), t0: 1300, anchor: 'top' });
  done(c, 7000);
}

/** "Our song": a vinyl record spins half out of its sleeve; anniversary text as the track listing. */
export function a5Record(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const S = by(c, W * 0.62, W * 0.54, W * 0.46), sy = by(c, H * 0.12, H * 0.08, H * 0.08), sx = W / 2 - S * 0.72;
  const sleeve = lc(k, 'sleeve', pal.accent);
  const v = vinyl(S);
  an([c.path(sx + S * 0.44, sy, S, S, v.disc, '#16161c', 'Record'), c.path(sx + S * 0.44, sy, S, S, v.grooves, '#2e2e38', 'Grooves')], E('pan-right', 600, 900), LP('spin', 6000));
  an(c.path(sx + S * 0.44, sy, S, S, v.label, pal.accent2, 'Record label'), E('pan-right', 600, 900), LP('spin', 6000));
  an(c.rect(sx, sy, S, S, sleeve, 'Sleeve', { shadow: { c: alpha('#000000', 0.25), x: 0.8 * u, y: 0.8 * u, blur: 2.4 * u } }), E('rise', 100, 800));
  an(c.path(sx, sy, S, S, heartD(S * 0.4, S * 0.36).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + S * 0.3) * 10) / 10} ${Math.round((Number(b) + S * 0.3) * 10) / 10}`), alpha(on('#ffffff', sleeve), 0.85), 'Sleeve heart'), E('pop', 400));
  const st1 = T(c, lab(k, 'side', 'Side A · our song'), sx + 3 * u, sy + S - 6 * u, S - 6 * u, 2.6 * u, on('#ffffff', sleeve), { name: 'Sleeve text', face: SF.mono(), lines: 1 });
  an(st1, E('fade', 700));
  const acc = on(pal.accent, pal.bg, 3);
  greetBlock(c, k, 9 * u, W - 18 * u, sy + S + 6 * u, H - 6 * u, { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.righteous), hs: by(c, 8, 7, 6), h2: sf(k, SF.satisfy), h2s: by(c, 8, 7, 6), t0: 1300, anchor: 'top' });
  done(c, 7000);
}

/** Timeline: a line draws between "then" and "now" years, dots pulse, milestones fade in. */
export function a5Timeline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(grad(180, pal.bg, pal.bg2));
  const acc = on(pal.accent, [pal.bg, pal.bg2], 3);
  const top = greetBlock(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, 9 * u, W - 18 * u, 6 * u, by(c, H * 0.42, H * 0.42, H * 0.5), { ink: pal.ink, muted: pal.muted, acc, head: hf(k, SF.yeseva), hs: by(c, 9, 8, 7), h2: sf(k, SF.playball), h2s: by(c, 7, 6, 5.4), t0: 200 });
  const ms = parts(lab(k, 'ms', '2017 · First date|2019 · Engaged|2020 · Married|Today · Still us'));
  const ly = Math.max(top.bottom + by(c, 8, 5, 6) * u, by(c, 0, 0, H * 0.6)), lx = 8 * u, lw = W - 16 * u;
  const tl = asp(c) !== 'sq';
  if (tl) {
    const lh = Math.min(H - ly - 18 * u, ms.length * by(c, 22, 18, 14) * u);
    an(c.rect(W * 0.3, ly, 0.5 * u, lh, alpha(pal.ink, 0.35), 'Timeline'), E('wipe', 900, 900));
    ms.forEach((m, i) => {
      const y = ly + (i / Math.max(1, ms.length - 1)) * (lh - 4 * u);
      an(c.circle(W * 0.3 + 0.25 * u, y + 2 * u, 1.8 * u, i === ms.length - 1 ? pal.accent : pal.accent2, `Dot ${i + 1}`), E('pop', 1100 + i * 250), i === ms.length - 1 ? LP('pulse', 1100) : undefined);
      const [a, b] = m.split('·').map((x) => x.trim());
      an(T(c, a, 6 * u, y + 0.8 * u, W * 0.3 - 10 * u, 3.4 * u, acc, { name: `Year ${i + 1}`, role: 'label', align: 'right', lines: 1 }), E('fade', 1200 + i * 250));
      an(T(c, b, W * 0.3 + 5 * u, y, W * 0.6, 4.6 * u, pal.ink, { name: `Milestone ${i + 1}`, role: 'head', lines: 1 }), E('pan-right', 1200 + i * 250));
    });
  } else {
    an(c.rect(lx, ly, lw, 0.5 * u, alpha(pal.ink, 0.35), 'Timeline'), E('wipe', 900, 900));
    const cw = lw / ms.length;
    ms.forEach((m, i) => {
      const x = lx + cw * i + cw / 2;
      an(c.circle(x, ly + 0.25 * u, 2.4 * u, i === ms.length - 1 ? pal.accent : pal.accent2, `Dot ${i + 1}`), E('pop', 1100 + i * 250), i === ms.length - 1 ? LP('pulse', 1100) : undefined);
      const [a, b] = m.split('·').map((x2) => x2.trim());
      an(T(c, a, x - cw / 2, ly + 4 * u, cw, 3.4 * u, acc, { name: `Year ${i + 1}`, role: 'label', align: 'center', lines: 1 }), E('fade', 1200 + i * 250));
      an(T(c, b, x - cw / 2 + 0.5 * u, ly + 9 * u, cw - 1 * u, 3.6 * u, pal.ink, { name: `Milestone ${i + 1}`, role: 'head', align: 'center', lines: 2 }), E('rise', 1200 + i * 250));
    });
  }
  if (k.note) an(T(c, k.note, 9 * u, H - 9 * u, W - 18 * u, 3 * u, pal.muted, { name: 'Sign-off', align: 'center', lines: 1 }), E('fade', 2400));
  done(c, 7500);
}

void [disc, rrect, hole, mix, bubbles, laurel, sparkAt];
