/**
 * W4-M everyday personal posts: birthday wishes, congratulations, thank-you, good morning / night, quotes, travel memories,
 * life announcements (engagement, new baby, new job, moving), weekday greetings, WhatsApp-status wishes, countdowns.
 * Square, 4:5 and 9:16 adapt. Photo slots are drop-in frames (`app.kind='frame'`). u = 1 % of the short side.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as M from './w4m-kit.ts';
import { hintOf, title } from './w4m-kit.ts';
import { bloom } from './w4d-kit.ts';

const meta = (k: Copy) => [k.date, k.place].filter(Boolean).join('  ·  ');

/* 16. Birthday photo: confetti, ringed circle frame, stacked headline, script name. */
export function m4Bday(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, M.confettiD(W, H, c.r, F.tall ? 60 : 44, 1.4 * u), M.withAlpha(pal.accent, 0.35), 'Confetti');
  c.path(0, 0, W, H, M.confettiD(W, H, c.r, F.tall ? 40 : 30, 1.1 * u), M.withAlpha(pal.accent2, 0.45), 'Confetti 2');
  const side = F.sq;
  const R = side ? W * 0.22 : W * (F.tall ? 0.3 : 0.25);
  const cx = side ? W * 0.29 : W / 2, cy = side ? H / 2 : (F.tall ? H * 0.27 : H * 0.29);
  c.circle(cx, cy, R + 3 * u, pal.accent, 'Frame ring');
  c.circle(cx, cy, R + 1.2 * u, pal.bg, 'Frame gap');
  M.frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', hintOf(k, 0));
  const x = side ? W * 0.56 : 8 * u, w = side ? W * 0.38 : W - 16 * u, y0 = side ? 8 * u : cy + R + 6 * u, y1 = H - 7 * u;
  M.stack(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 10) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 3, name: 'Headline', gap: 1 },
    { s: k.name, size: (F.tall ? 11 : 9) * u, face: M.scriptFace(c, k), color: M.acc(c, pal.bg), lines: 1, name: 'Name', gap: 0.6 },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg), lines: 4, name: 'Message', gap: 1.8 },
    { s: k.note, size: 2.6 * u, role: 'label', color: M.inkOn(c, pal.bg), lines: 1, name: 'From', gap: 2 },
  ], { align: side ? 'left' : 'center' });
}

/* 17. Birthday cake: bunting across the top, illustrated layer cake with candles, wish below. */
export function m4BdayCake(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const bh = (F.tall ? 9 : 10) * u, sag = 4 * u, n = F.tall ? 7 : 9;
  const by = F.tall ? 9 * u : 3 * u;
  c.path(0, by, W, sag + 0.5 * u, M.stringD(W, sag, 0.35 * u), M.inkOn(c, pal.bg), 'Bunting string');
  const flags = M.bunting(W, bh, n, sag, 3);
  const cols = [pal.accent, pal.accent2, pal.deco];
  flags.forEach((d, i) => d && c.path(0, by, W, bh, d, cols[i]!, 'Bunting flags'));
  const cw = W * (F.tall ? 0.62 : F.sq ? 0.42 : 0.5), ch = cw * 0.86;
  const top = by + bh + (F.tall ? 6 : 3) * u;
  const textTop = F.sq ? top : top;
  // head above the cake
  const hb = M.stack(c, 8 * u, W - 16 * u, textTop, textTop + H * (F.tall ? 0.16 : 0.18), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 11 : 8.5) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline', gap: 0.6 },
  ], { anchor: 'top' });
  const cy = hb.bottom + 3 * u;
  const [plate, tiers, drips, candles, flames] = M.cakeD(cw, ch, Number(k.labels?.candles ?? 5));
  const cx = (W - cw) / 2;
  c.path(cx, cy, cw, ch, plate, M.dk(pal.deco, 0.15), 'Cake plate');
  c.path(cx, cy, cw, ch, tiers, pal.accent, 'Cake tiers');
  c.path(cx, cy, cw, ch, drips, '#fffaf2', 'Icing');
  c.path(cx, cy, cw, ch, candles, pal.accent2, 'Candles');
  c.path(cx, cy, cw, ch, flames, '#f6b33c', 'Flames');
  M.stack(c, 8 * u, W - 16 * u, cy + ch + 3 * u, H - 6 * u, [
    { s: k.name, size: (F.tall ? 8 : 6.5) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg2), lines: 1, name: 'Name' },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg2), lines: 3, name: 'Message', gap: 1.2 },
    { s: k.note, size: 2.5 * u, role: 'label', color: M.acc(c, pal.bg2), lines: 1, name: 'From', gap: 1.6 },
  ]);
}

/* 18. Big age: giant numeral with offset shadow, sparkles, name and wish. */
export function m4BdayAge(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.accent);
  const on = pal.onAccent;
  c.path(0, 0, W, H, M.confettiD(W, H, c.r, 26, 1.6 * u), M.withAlpha(on, 0.18), 'Confetti');
  const age = M.lab(k, 'age', '30');
  const face = M.faceOf(k.labels?.nf ?? 'anton', 400);
  const size = (F.tall ? 62 : F.sq ? 46 : 52) * u;
  const ny = F.tall ? H * 0.22 : H * 0.12;
  const sh = M.tx(c, age, 1.6 * u, ny + 1.6 * u, W - 1.6 * u, size, '#000000', { face, align: 'center', lines: 1, name: 'Age shadow' });
  sh.opacity = 0.28;
  const t = M.tx(c, age, 0, ny, W - 1.6 * u, size, on, { face, align: 'center', lines: 1, name: 'Age' });
  c.overlapOk.add(sh.id); c.overlapOk.add(t.id);
  for (const [fx, fy, s] of [[0.16, 0.12, 6], [0.84, 0.2, 4], [0.12, 0.5, 3.5], [0.88, 0.52, 5]] as [number, number, number][]) c.path(W * fx - s * u / 2, H * fy, s * u, s * u, M.sparkleD(s * u), on, 'Sparkle');
  M.stack(c, 8 * u, W - 16 * u, t.y + t.h + 2 * u, H - 7 * u, [
    { s: k.head, size: (F.tall ? 7 : 5.6) * u, role: 'label', color: on, lines: 2, name: 'Headline' },
    { s: k.name, size: (F.tall ? 12 : 9.5) * u, face: M.scriptFace(c, k), color: on, lines: 1, name: 'Name', gap: 1 },
    { s: k.sub, size: 3 * u, color: on, lines: 3, name: 'Message', gap: 1.4 },
  ]);
}

/* 19. Congratulations: rosette medal with trophy, streamers, name + message. */
export function m4Congrats(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H * 0.5, rayD(W, H * 0.5, 22), M.withAlpha(pal.accent2, 0.18), 'Rays');
  const R = W * (F.tall ? 0.2 : 0.16), cx = W / 2, cy = F.tall ? H * 0.24 : H * 0.25;
  c.path(cx - R, cy - R, 2 * R, 2.8 * R, M.tailsD(R), M.dk(pal.accent, 0.2), 'Ribbon tails');
  c.path(cx - R * 1.15, cy - R * 1.15, R * 2.3, R * 2.3, M.scallop(R * 2.3, 22, 0.07), pal.accent, 'Rosette');
  c.circle(cx, cy, R * 0.8, pal.accent2, 'Rosette centre');
  c.circle(cx, cy, R * 0.68, { t: 'none' }, 'Rosette rule', { stroke: { c: M.withAlpha(M.onColor(pal.accent2), 0.6), w: 0.3 * u } });
  c.icon(M.lab(k, 'icon', 'lucide:trophy'), cx - R * 0.42, cy - R * 0.42, R * 0.84, M.onColor(pal.accent2), 'Medal icon');
  const st = 3 * u;
  for (const [fx, fy] of [[0.18, 0.12], [0.82, 0.16], [0.24, 0.36], [0.78, 0.34]] as M.Pt[]) c.path(W * fx - st / 2, H * fy, st, st, M.sparkleD(st), pal.accent, 'Sparkle');
  M.stack(c, 8 * u, W - 16 * u, cy + R * 1.9 + 3 * u, H - 7 * u, [
    { s: k.head, size: (F.tall ? 12 : 9) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline' },
    { s: k.name, size: (F.tall ? 6 : 4.8) * u, face: M.headFace(c, k), color: M.acc(c, pal.bg), lines: 2, name: 'Name', gap: 1 },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg), lines: 4, name: 'Message', gap: 1.4 },
    { s: k.note, size: 2.5 * u, role: 'label', color: M.inkOn(c, pal.bg), lines: 1, name: 'From', gap: 1.8 },
  ]);
}

/* 20. Thank you: card rising from an envelope, script thank-you on the card, message under. */
export function m4Thanks(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const ew = W * (F.tall ? 0.8 : 0.6), eh = ew * 0.5, ex = (W - ew) / 2, ey = F.tall ? H * 0.42 : H * 0.46;
  const cw = ew * 0.86, chh = eh * 1.5, ccx = (W - cw) / 2, ccy = ey - chh * 0.78;
  c.path(ex, ey - eh * 0.55, ew, eh * 0.55, M.pp([[0, eh * 0.55], [ew / 2, 0], [ew, eh * 0.55]]), M.dk(pal.accent, 0.12), 'Envelope back flap');
  c.rect(ccx, ccy, cw, chh, '#fffdf8', 'Card', { shadow: { c: M.withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.4 * u } });
  c.rect(ccx + 1.5 * u, ccy + 1.5 * u, cw - 3 * u, chh - 3 * u, { t: 'none' }, 'Card rule', { stroke: { c: M.read(pal.accent, '#fffdf8', 3), w: 0.25 * u } });
  const cardBottom = ey + eh * 0.12;
  M.stack(c, ccx + 4 * u, cw - 8 * u, ccy + 3 * u, ey - 1 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: M.read(pal.accent, '#fffdf8'), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 12 : 10) * u, face: M.scriptFace(c, k), color: '#2a2622', lines: 2, name: 'Headline', gap: 0.4 },
  ]);
  void cardBottom;
  const [body] = M.envD(ew, eh);
  c.path(ex, ey, ew, eh, body, pal.accent, 'Envelope');
  c.path(ex, ey, ew, eh, M.pp([[0, 0], [ew / 2, eh * 0.52], [ew, 0], [ew, eh], [0, eh]]), M.dk(pal.accent, 0.08), 'Envelope front');
  c.circle(W / 2, ey + eh * 0.52, 3.2 * u, pal.accent2, 'Seal');
  c.path(W / 2 - 1.6 * u, ey + eh * 0.52 - 1.4 * u, 3.2 * u, 2.8 * u, M.pp(M.heartPts(1.6 * u, 1.4 * u, 3.2 * u, 2.8 * u)), M.onColor(pal.accent2), 'Seal heart');
  M.stack(c, 9 * u, W - 18 * u, ey + eh + 4 * u, H - 6 * u, [
    { s: k.sub, size: (F.tall ? 4.4 : 3.8) * u, color: M.inkOn(c, pal.bg2), lines: 4, name: 'Message' },
    { s: k.name, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg2), lines: 1, name: 'From', gap: 1.6 },
  ]);
}

/* 21. Good morning: sunrise over rolling hills, coffee badge, greeting + line. */
export function m4Morning(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, M.lt(pal.accent2, 0.55), M.lt(pal.accent, 0.7)));
  const hy = H * (F.tall ? 0.56 : 0.58);
  const S = W * (F.tall ? 0.7 : 0.56);
  const [disc, rays] = M.sunD(S, 14, 0.27, 0.5);
  c.path(W / 2 - S / 2, hy - S * 0.42, S, S, rays, M.withAlpha('#f7b733', 0.55), 'Sun rays');
  c.path(W / 2 - S / 2, hy - S * 0.42, S, S, disc, '#f9a826', 'Sun');
  c.path(0, hy - 4 * u, W, H - hy + 4 * u, M.waveTop(W, H - hy + 4 * u, 2.5 * u, 1.2, 0.6), M.mix(pal.accent, '#ffffff', 0.25), 'Hill back');
  c.path(0, hy + 3 * u, W, H - hy - 3 * u, M.waveTop(W, H - hy - 3 * u, 3 * u, 0.8, 2.2), pal.bg, 'Hill front');
  const tTop = F.tall ? 10 * u : 6 * u;
  M.stack(c, 8 * u, W - 16 * u, tTop, hy - S * 0.42 - 1 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.read('#3a2a10', M.lt(pal.accent2, 0.55)), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 10) * u, face: M.scriptFace(c, k), color: M.read(M.dk(pal.accent, 0.5), M.lt(pal.accent2, 0.55)), lines: 2, name: 'Headline', gap: 0.6 },
  ], { anchor: 'middle' });
  const br = 5 * u;
  c.circle(W / 2, hy + 9 * u, br, pal.accent, 'Badge');
  c.icon(M.lab(k, 'icon', 'lucide:coffee'), W / 2 - br * 0.55, hy + 9 * u - br * 0.55, br * 1.1, pal.onAccent, 'Badge icon');
  M.stack(c, 9 * u, W - 18 * u, hy + 9 * u + br + 3 * u, H - 6 * u, [
    { s: k.sub, size: (F.tall ? 4 : 3.4) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 4, name: 'Message' },
    { s: k.name, size: 2.5 * u, role: 'label', color: M.mutedOn(c, pal.bg), lines: 1, name: 'From', gap: 1.6 },
  ]);
}

/* 22. Good night: deep night sky, crescent moon, stars and soft clouds. */
export function m4Night(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u } = c;
  const top = M.lab(k, 'sky', '#121a3d'), bot = M.lab(k, 'sky2', '#3a3474');
  c.bg(lin(180, top, bot));
  c.path(0, 0, W, H * 0.7, starsD(W, H * 0.7, c.r, F.tall ? 70 : 50, 0.5 * u), M.withAlpha('#ffffff', 0.75), 'Stars');
  for (const [fx, fy, s] of [[0.15, 0.1, 3.4], [0.82, 0.62, 2.6], [0.2, 0.55, 2.2]] as [number, number, number][]) c.path(W * fx, H * fy, s * u, s * u, M.sparkleD(s * u), '#fff3c4', 'Twinkle');
  const S = W * (F.tall ? 0.42 : 0.32), mx = F.sq ? W * 0.62 : W / 2 - S / 2, my = F.tall ? H * 0.12 : H * 0.08;
  c.circle(mx + S / 2, my + S / 2, S * 0.75, rad(0.5, 0.5, 0.5, M.withAlpha('#fff3c4', 0.22), M.withAlpha('#fff3c4', 0)), 'Moon glow');
  c.path(mx, my, S, S, M.moonD(S), '#fff1b8', 'Moon');
  const cw = W * 0.6, chh = cw * 0.4;
  c.path(-cw * 0.2, H - chh * 1.1, cw, chh, M.cloudD(cw, chh), M.withAlpha('#ffffff', 0.18), 'Cloud');
  c.path(W - cw * 0.75, H - chh * 0.8, cw, chh, M.cloudD(cw, chh), M.withAlpha('#ffffff', 0.12), 'Cloud 2');
  const y0 = F.sq ? H * 0.42 : my + S + 5 * u;
  const x = F.sq ? 8 * u : 8 * u, w = F.sq ? W * 0.84 : W - 16 * u;
  M.stack(c, x, w, y0, H - 10 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: '#d8d4ff', lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 10) * u, face: M.scriptFace(c, k), color: '#ffffff', lines: 2, name: 'Headline', gap: 0.6 },
    { s: k.sub, size: (F.tall ? 3.8 : 3.2) * u, color: '#e6e4ff', lines: 4, name: 'Message', gap: 1.6 },
    { s: k.name, size: 2.5 * u, role: 'label', color: '#fff1b8', lines: 1, name: 'From', gap: 1.8 },
  ], { align: F.sq ? 'left' : 'center' });
}

/* 23. Big quote: oversized quote marks, quote in display face, author with rule, corner dot grid. */
export function m4Quote(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W - 26 * u, 4 * u, 22 * u, 22 * u, dotGrid(22 * u, 6, 0.5 * u), M.withAlpha(pal.accent, 0.4), 'Dot grid');
  c.path(4 * u, H - 26 * u, 22 * u, 22 * u, dotGrid(22 * u, 6, 0.5 * u), M.withAlpha(pal.accent2, 0.5), 'Dot grid 2');
  const qs = (F.tall ? 26 : 20) * u, qy = F.tall ? H * 0.16 : 9 * u;
  c.path(9 * u, qy, qs, qs * 0.8, quoteD(qs, qs * 0.8), pal.accent, 'Quote mark');
  M.stack(c, 9 * u, W - 18 * u, qy + qs * 0.8 + 3 * u, H - 9 * u, [
    { s: k.quote, size: (F.tall ? 9 : 8.4) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 7, name: 'Quote' },
    (kk: number) => [c.rect(9 * u, 0, 10 * u * kk, 0.5 * u, pal.accent, 'Author rule')],
    { s: k.author, size: 2.8 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Author', gap: 3 },
    { s: k.handle, size: 2.4 * u, color: M.mutedOn(c, pal.bg), lines: 1, name: 'Handle', gap: 1 },
  ], { align: 'left', anchor: F.tall ? 'top' : 'middle', gap: 2.6 });
}

/* 24. Photo quote: full-bleed photo frame with an inset card holding the quote. */
export function m4QuotePhoto(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  M.frame(c, 0, 0, W, H, 'rect', hintOf(k, 0));
  const cw = W - 14 * u, chMax = H * (F.tall ? 0.42 : 0.5);
  const cx = 7 * u;
  const card = c.rect(cx, 0, cw, chMax, pal.bg, 'Quote card', { radius: 2 * u, shadow: { c: M.withAlpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 3 * u } });
  const n0 = c.objs.length;
  const r = M.stack(c, cx + 6 * u, cw - 12 * u, 0, chMax - 12 * u, [
    { s: '“', size: 14 * u, face: M.faceOf('playfair-display', 700), color: pal.accent, lines: 1, name: 'Quote glyph', lineH: 0.7 },
    { s: k.quote, size: (F.tall ? 5.6 : 4.8) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 6, name: 'Quote', gap: 0 },
    { s: k.author, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Author', gap: 2 },
  ], { anchor: 'top' });
  const h = r.bottom - r.top + 12 * u;
  const cy = F.tall ? H - h - 14 * u : H - h - 7 * u;
  card.h = h; card.y = cy;
  for (const o of c.objs.slice(n0)) o.y += cy + 6 * u - r.top;
}

/* 25. Sticky-note quote: grid paper, rotated note with tape, handwritten quote. */
export function m4QuoteNote(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg('#f7f6f2');
  c.path(0, 0, W, H, gridD(W, H, 5 * u, 0.12 * u), M.withAlpha('#7aa0c4', 0.35), 'Grid paper');
  const nw = W * (F.tall ? 0.82 : 0.72), nh = Math.min(nw * 1.02, H * 0.72), rot = -2.5;
  const nx = (W - nw) / 2, ny = (H - nh) / 2 - (F.tall ? 4 : 0) * u;
  const note = M.lab(k, 'note', '#ffe27a');
  c.rect(nx, ny, nw, nh, note, 'Sticky note', { rot, shadow: { c: M.withAlpha('#000000', 0.18), x: 0.6 * u, y: 1.2 * u, blur: 2.4 * u } });
  const tp = M.rotP([W / 2, ny], [W / 2, ny + nh / 2], rot);
  M.tape(c, tp[0], tp[1], nw * 0.36, 4.2 * u, rot + 3, '#e8e2d2');
  const face = M.faceOf(k.labels?.qf ?? 'caveat', 700);
  const n0 = c.objs.length;
  M.stack(c, nx + 6 * u, nw - 12 * u, ny + 7 * u, ny + nh - 6 * u, [
    { s: k.quote, size: (F.tall ? 8 : 7) * u, face, color: '#2a2a2a', lines: 7, name: 'Quote' },
    { s: k.author ? `— ${k.author}` : undefined, size: 4 * u, face, color: M.read(pal.accent, note), lines: 1, name: 'Author', gap: 2 },
  ]);
  for (const o of c.objs.slice(n0)) { const p = M.rotP([o.x + o.w / 2, o.y + o.h / 2], [W / 2, ny + nh / 2], rot); o.x = p[0] - o.w / 2; o.y = p[1] - o.h / 2; o.rot = rot; }
  if (k.handle) M.tx(c, k.handle, 8 * u, H - 6 * u, W - 16 * u, 2.4 * u, '#5b5b5b', { align: 'center', lines: 1, name: 'Handle' });
}

/* 26. Travel memory: bordered photo frame, dashed flight path with a paper plane, pin + place. */
export function m4Travel(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W - (F.tall ? 14 : 18) * u, phh = H * (F.tall ? 0.48 : F.port ? 0.5 : 0.52);
  const px = (W - pw) / 2, py = F.tall ? H * 0.17 : 13 * u;
  const pts = M.qcurve([6 * u, py - 2 * u], [W - 12 * u, py - 7 * u], [W * 0.45, py - 14 * u]);
  c.path(0, 0, W, py, M.dashCurve(pts, 0.4 * u, 1.6 * u, 1.2 * u), M.acc(c, pal.bg), 'Flight path');
  const ps = 7 * u;
  c.path(W - 12 * u, py - 7 * u - ps / 2, ps, ps, M.planeD(ps), pal.accent, 'Paper plane', { rot: -8 });
  c.rect(px - 1.6 * u, py - 1.6 * u, pw + 3.2 * u, phh + 3.2 * u, '#ffffff', 'Photo border', { shadow: { c: M.withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  M.frame(c, px, py, pw, phh, 'rect', hintOf(k, 0));
  const ty = py + phh + 5 * u;
  c.icon('lucide:map-pin', 8 * u, ty, 5 * u, pal.accent, 'Pin icon');
  M.stack(c, 15 * u, W - 23 * u, ty - 0.6 * u, H - 6 * u, [
    { s: k.head, size: (F.tall ? 8 : 6.2) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline' },
    { s: meta(k), size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Date and place', gap: 1 },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg), lines: 3, name: 'Caption', gap: 1.4 },
  ], { align: 'left', anchor: 'top' });
  if (k.kicker) M.tx(c, k.kicker, 8 * u, F.tall ? H * 0.08 : 4 * u, W * 0.5, 2.6 * u, M.acc(c, pal.bg), { role: 'label', lines: 1, name: 'Kicker' });
}

/* 27. Boarding pass memory: ticket card with FROM → TO codes, info fields, photo stub, barcode. items "Label|Value" */
export function m4Boarding(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  const cw = W - 12 * u, chh = F.tall ? H * 0.74 : H * 0.8;
  const cx = 6 * u, cy = (H - chh) / 2;
  c.rect(cx, cy, cw, chh, '#ffffff', 'Ticket', { radius: 3 * u, shadow: { c: M.withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  const hh = 11 * u;
  c.rect(cx, cy, cw, hh, pal.accent, 'Ticket header', { radius: 3 * u });
  c.rect(cx, cy + hh - 3 * u, cw, 3 * u, pal.accent, 'Ticket header base');
  M.vc(M.tx(c, k.kicker ?? 'Boarding pass', cx + 5 * u, 0, cw * 0.6, 3 * u, pal.onAccent, { role: 'label', lines: 1, name: 'Kicker' }), cy + hh / 2);
  c.icon('lucide:plane', cx + cw - 10 * u, cy + hh / 2 - 2.6 * u, 5.2 * u, pal.onAccent, 'Plane icon');
  const [from, fromN] = M.parts(M.lab(k, 'from', 'HOM|Home'));
  const [to, toN] = M.parts(M.lab(k, 'to', 'SEA|Seaside'));
  const rowY = cy + hh + 5 * u, codeS = (F.tall ? 14 : 11) * u, colW = cw * 0.36;
  const ink = '#1f1f24', mut = '#5d5d66', ac = M.read(pal.accent, '#ffffff');
  M.tx(c, from, cx + 5 * u, rowY, colW, codeS, ink, { face: M.headFace(c, k), lines: 1, name: 'From code' });
  M.tx(c, to, cx + cw - 5 * u - colW, rowY, colW, codeS, ink, { face: M.headFace(c, k), lines: 1, align: 'right', name: 'To code' });
  const midY = rowY + codeS * 0.55;
  c.path(cx + 5 * u + colW, midY, cw - 10 * u - 2 * colW, 0.5 * u, M.dashH(cw - 10 * u - 2 * colW, 0.3 * u, 1.2 * u, 1 * u), ac, 'Route');
  const fl = M.tx(c, fromN, cx + 5 * u, rowY + codeS * 1.15, colW, 2.6 * u, mut, { lines: 1, name: 'From name' });
  M.tx(c, toN, cx + cw - 5 * u - colW, rowY + codeS * 1.15, colW, 2.6 * u, mut, { lines: 1, align: 'right', name: 'To name' });
  let y = fl.y + fl.h + 4 * u;
  const rows = (k.items ?? []).map(M.parts);
  const fw = (cw - 10 * u) / 2;
  rows.forEach(([l, v], i) => {
    const x = cx + 5 * u + (i % 2) * fw, yy = y + Math.floor(i / 2) * 10 * u;
    M.tx(c, l, x, yy, fw - 2 * u, 2.2 * u, mut, { role: 'label', lines: 1, name: 'Field label' });
    M.tx(c, v, x, yy + 3.4 * u, fw - 2 * u, 3.4 * u, ink, { role: 'head', lines: 1, name: 'Field value' });
  });
  y += Math.ceil(rows.length / 2) * 10 * u + 1 * u;
  // perforation
  c.path(cx + 3 * u, y, cw - 6 * u, 0.4 * u, M.dashH(cw - 6 * u, 0.3 * u, 1 * u, 0.9 * u), '#c8c8d0', 'Perforation');
  c.circle(cx, y, 2.4 * u, pal.bg, 'Notch'); c.circle(cx + cw, y, 2.4 * u, pal.bg2, 'Notch');
  const sy = y + 4 * u, sh = cy + chh - sy - 4 * u;
  const fw2 = cw * 0.5;
  M.frame(c, cx + 5 * u, sy, fw2, sh, 'rounded', hintOf(k, 0), { radius: 1.5 * u });
  const bx = cx + 8 * u + fw2, bw = cw - fw2 - 13 * u;
  M.stack(c, bx, bw, sy, sy + sh * 0.62, [
    { s: k.head, size: (F.tall ? 5.6 : 4.4) * u, face: M.headFace(c, k), color: ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.5 * u, color: mut, lines: 3, name: 'Caption', gap: 1 },
  ], { align: 'left', anchor: 'top' });
  c.path(bx, sy + sh * 0.7, bw, sh * 0.3, barcode(bw, sh * 0.3, c.r), ink, 'Barcode');
}

/* 28. Engagement: arch frame with a ring medallion overlapping, script "said yes", names + date. */
export function m4Engaged(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const side = F.sq;
  const aw = side ? W * 0.42 : W * (F.tall ? 0.7 : 0.56), ah = side ? H - 16 * u : aw * 1.15;
  const ax = side ? 8 * u : (W - aw) / 2, ay = side ? 8 * u : (F.tall ? H * 0.1 : 6 * u);
  c.path(ax - 1.4 * u, ay - 1.4 * u, aw + 2.8 * u, ah + 2.8 * u, archOutline(aw + 2.8 * u, ah + 2.8 * u, 0.3 * u), pal.accent, 'Arch outline');
  M.frame(c, ax, ay, aw, ah, 'arch', hintOf(k, 0));
  const rs = (side ? 14 : 16) * u, rx = ax + aw - rs * 0.6, ry = ay + ah - rs * 0.7;
  c.circle(rx, ry, rs * 0.72, pal.bg, 'Medallion', { shadow: { c: M.withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1.4 * u } });
  const [band, gem] = M.ringD(rs);
  c.path(rx - rs / 2, ry - rs / 2, rs, rs, band, '#d4a74a', 'Ring band');
  c.path(rx - rs / 2, ry - rs / 2, rs, rs, gem, '#bfe6f2', 'Ring gem', { stroke: { c: '#7cb8cc', w: 0.2 * u } });
  const x = side ? ax + aw + 7 * u : 8 * u, w = side ? W - x - 6 * u : W - 16 * u;
  M.stack(c, x, w, side ? 8 * u : ay + ah + rs * 0.3 + 3 * u, H - 7 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 2, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 10) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Headline', gap: 0.6 },
    { s: k.name, size: (F.tall ? 5 : 4.2) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Names', gap: 1 },
    { s: k.sub, size: 2.9 * u, color: M.mutedOn(c, pal.bg), lines: 3, name: 'Message', gap: 1.2 },
    { s: k.date, size: 2.5 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Date', gap: 1.6 },
  ], { align: side ? 'left' : 'center' });
}

/* 29. New baby: clouds and stars, drop-in arch frame, script name, birth stats tiles. items "Label|Value" */
export function m4Baby(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg2, pal.bg));
  const cw = W * 0.34, ch = cw * 0.42;
  c.path(-cw * 0.15, F.tall ? H * 0.06 : 3 * u, cw, ch, M.cloudD(cw, ch), '#ffffff', 'Cloud');
  c.path(W - cw * 0.8, F.tall ? H * 0.12 : 8 * u, cw * 0.8, ch * 0.8, M.cloudD(cw * 0.8, ch * 0.8), '#ffffff', 'Cloud 2');
  for (const [fx, fy, s] of [[0.12, 0.3, 3], [0.88, 0.36, 2.4], [0.8, 0.06, 2]] as [number, number, number][]) c.path(W * fx, H * fy, s * u, s * u, M.starD(s * u), pal.accent2, 'Star');
  const side = F.sq;
  const aw = side ? W * 0.38 : W * (F.tall ? 0.56 : 0.44), ah = aw * 1.2;
  const ax = side ? 9 * u : (W - aw) / 2, ay = side ? (H - ah) / 2 : (F.tall ? H * 0.14 : 7 * u);
  c.path(ax - 1.2 * u, ay - 1.2 * u, aw + 2.4 * u, ah + 2.4 * u, archOutline(aw + 2.4 * u, ah + 2.4 * u, 1.2 * u), '#ffffff', 'Arch border');
  M.frame(c, ax, ay, aw, ah, 'arch', hintOf(k, 0));
  const x = side ? ax + aw + 6 * u : 8 * u, w = side ? W - x - 6 * u : W - 16 * u;
  const rows = (k.items ?? []).map(M.parts).slice(0, 4);
  M.stack(c, x, w, side ? 7 * u : ay + ah + 4 * u, H - 6 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 2, name: 'Kicker' },
    { s: k.name, size: (F.tall ? 13 : 10) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 2, name: 'Baby name', gap: 0.6 },
    { s: k.sub, size: 2.9 * u, color: M.mutedOn(c, pal.bg), lines: 3, name: 'Message', gap: 1 },
    rows.length > 0 && ((kk: number) => {
      const cols = side ? 2 : rows.length, gap = 1.6 * u, tw = (w - (cols - 1) * gap) / cols, th = 10 * u * Math.max(kk, 0.8);
      const out = [];
      for (let i = 0; i < rows.length; i++) {
        const tx0 = x + (i % cols) * (tw + gap), ty0 = Math.floor(i / cols) * (th + gap);
        out.push(c.rect(tx0, ty0, tw, th, '#ffffff', 'Stat tile', { radius: 1.6 * u, stroke: { c: M.withAlpha(pal.accent, 0.5), w: 0.2 * u } }));
        out.push(M.tx(c, rows[i]![0], tx0 + 1 * u, ty0 + th * 0.16, tw - 2 * u, 2 * u, M.read(pal.accent, '#ffffff'), { role: 'label', align: 'center', lines: 1, name: 'Stat label' }));
        out.push(M.tx(c, rows[i]![1], tx0 + 1 * u, ty0 + th * 0.46, tw - 2 * u, 3.2 * u, '#262626', { role: 'head', align: 'center', lines: 1, name: 'Stat value' }));
      }
      return out;
    }),
  ], { align: side ? 'left' : 'center', gap: 2 });
}

/* 30. New job / new chapter: rising steps with a flag, role + company, message. */
export function m4NewJob(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sw = W * (F.tall ? 0.8 : 0.62), shh = sw * 0.62;
  const sx = W - sw - (F.tall ? 10 : 6) * u, sy = H - shh - (F.tall ? 10 : 6) * u;
  const [steps, flag, pole] = M.stepsD(sw, shh, 4);
  c.path(sx, sy, sw, shh, steps, M.withAlpha(pal.accent, 0.9), 'Steps');
  c.path(sx, sy, sw, shh, pole, M.inkOn(c, pal.bg), 'Flag pole');
  c.path(sx, sy, sw, shh, flag, pal.accent2, 'Flag');
  c.circle(sx + sw * 0.12, sy + shh * 0.62, 1.4 * u, pal.accent2, 'Dot');
  const x = 8 * u, w = F.tall ? W - 16 * u : W * 0.62;
  M.stack(c, x, w, F.tall ? 10 * u : 8 * u, F.tall ? sy - 4 * u : H * 0.66, [
    (kk: number) => pill(c, k.kicker ?? 'New chapter', { x, y: 0, size: 2.6 * u * Math.max(kk, 0.85), bg: pal.accent, color: pal.onAccent, anchor: 'left' }),
    { s: k.head, size: (F.tall ? 11 : 8.5) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg), lines: 3, name: 'Headline', gap: 2.4 },
    { s: k.role, size: (F.tall ? 4.6 : 3.8) * u, role: 'head', color: M.acc(c, pal.bg), lines: 2, name: 'Role', gap: 1.4 },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg), lines: 4, name: 'Message', gap: 1.4 },
    { s: k.name, size: 2.5 * u, role: 'label', color: M.inkOn(c, pal.bg), lines: 1, name: 'Name', gap: 1.8 },
  ], { align: 'left', anchor: 'top' });
}

/* 31. We've moved: house illustration in a disc, new-address card with ruled lines. items = address lines */
export function m4Moved(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const side = F.sq;
  const R = side ? W * 0.2 : W * (F.tall ? 0.26 : 0.2);
  const cx = side ? W * 0.27 : W / 2, cy = side ? H * 0.4 : (F.tall ? H * 0.2 : H * 0.2);
  c.circle(cx, cy, R, pal.accent, 'House disc');
  const hs = R * 1.15;
  c.path(cx - hs / 2, cy - hs * 0.55, hs, hs * 0.92, M.houseD(hs, hs * 0.92), pal.onAccent, 'House');
  c.path(cx + R * 0.45, cy - R * 1.05, R * 0.5, R * 0.5, M.sparkleD(R * 0.5), pal.accent2, 'Sparkle');
  const x = side ? W * 0.52 : 8 * u, w = side ? W * 0.42 : W - 16 * u;
  const hb = M.stack(c, x, w, side ? 8 * u : cy + R + 4 * u, side ? H * 0.5 : cy + R + H * 0.2, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg2), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 11 : 8) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg2), lines: 2, name: 'Headline', gap: 1 },
    { s: k.sub, size: 2.9 * u, color: M.mutedOn(c, pal.bg2), lines: 3, name: 'Message', gap: 1.2 },
  ], { align: side ? 'left' : 'center', anchor: side ? 'bottom' : 'top' });
  const lines = k.items ?? [];
  const ax = side ? 8 * u : 10 * u, aw = side ? W - 16 * u : W - 20 * u;
  const ay = side ? Math.max(hb.bottom, cy + R) + 5 * u : hb.bottom + 5 * u;
  const lh = (F.tall ? 7.4 : 6) * u;
  const ah = 9 * u + lines.length * lh + 2 * u;
  c.rect(ax, ay, aw, ah, '#ffffff', 'Address card', { radius: 2 * u, shadow: { c: M.withAlpha('#000000', 0.1), x: 0, y: 0.5 * u, blur: 1.6 * u } });
  c.rect(ax, ay, 1.4 * u, ah, pal.accent, 'Card edge', { radius: 0.6 * u });
  M.tx(c, M.lab(k, 'addr', 'Our new address'), ax + 5 * u, ay + 3 * u, aw - 10 * u, 2.4 * u, M.read(pal.accent, '#ffffff'), { role: 'label', lines: 1, name: 'Card label' });
  lines.forEach((l, i) => {
    const yy = ay + 8.5 * u + i * lh;
    M.tx(c, l, ax + 5 * u, yy, aw - 10 * u, (F.tall ? 3.8 : 3.2) * u, '#222222', { role: i === 0 ? 'head' : 'body', lines: 1, name: 'Address line' });
    c.rect(ax + 5 * u, yy + lh - 1.2 * u, aw - 10 * u, 0.15 * u, '#d9d9d9', 'Rule');
  });
  if (k.date) M.tx(c, k.date, 8 * u, Math.min(H - 6 * u, ay + ah + 3 * u), W - 16 * u, 2.5 * u, M.inkOn(c, pal.bg2), { role: 'label', align: 'center', lines: 1, name: 'Date' });
}

/* 32. Weekday greeting: giant day word echoed three times in fading tones, script lead-in, message. */
export function m4Weekday(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.accent);
  const on = pal.onAccent;
  const face = M.faceOf(k.labels?.nf ?? 'anton', 400);
  const word = k.head ?? 'Friday';
  const size = (F.tall ? 24 : 20) * u;
  const tones = [on, on, on];
  const ops = [0.2, 0.42, 1];
  const top = F.tall ? H * 0.2 : H * 0.16;
  M.tx(c, k.kicker, 0, top - 9 * u, W, (F.tall ? 10 : 8) * u, on, { face: M.scriptFace(c, k), align: 'center', lines: 1, name: 'Kicker' });
  let y = top + 4 * u, last = null as null | ReturnType<typeof M.tx>;
  tones.forEach((col, i) => {
    last = M.tx(c, word, 4 * u, y, W - 8 * u, size, col, { face, align: 'center', lines: 1, upper: true, name: i === 2 ? 'Day' : 'Day echo' });
    last.opacity = ops[i]!;
    y += last.h * 0.86;
    if (i < 2) c.overlapOk.add(last.id);
  });
  c.overlapOk.add(last!.id);
  M.stack(c, 9 * u, W - 18 * u, last!.y + last!.h + 4 * u, H - 7 * u, [
    { s: k.sub, size: (F.tall ? 4.2 : 3.4) * u, face: M.headFace(c, k), color: on, lines: 4, name: 'Message' },
    { s: k.name, size: 2.5 * u, role: 'label', color: on, lines: 1, name: 'From', gap: 1.6 },
  ]);
}

/* 33. Wish (WhatsApp status / story): soft blob, little blooms, big script wish, message, sender. */
export function m4Wish(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bw = W * 0.96, bh = H * (F.tall ? 0.56 : 0.72);
  const bx = (W - bw) / 2, by = (H - bh) / 2;
  c.path(bx, by, bw, bh, M.blobD(bw, bh, c.r, 8, 0.12), M.lt(pal.accent2, 0.55), 'Blob');
  const fl = (cx: number, cy: number, r: number, col: string, a: number) => {
    const [pet, mid] = bloom(r, r, r, 6, a);
    c.path(cx - r, cy - r, 2 * r, 2 * r, pet, col, 'Bloom');
    c.path(cx - r, cy - r, 2 * r, 2 * r, mid, '#f6c445', 'Bloom centre');
  };
  const s = F.tall ? 1.3 : 1;
  fl(bx + bw * 0.1, by + bh * 0.08, 6 * u * s, pal.accent, 0.2);
  fl(bx + bw * 0.22, by + bh * 0.02, 3.6 * u * s, pal.deco, 0.5);
  fl(bx + bw * 0.88, by + bh * 0.92, 7 * u * s, pal.accent, 0.1);
  fl(bx + bw * 0.74, by + bh * 1.0, 4 * u * s, pal.deco, 0.4);
  const ink = M.inkOn(c, M.lt(pal.accent2, 0.55));
  M.stack(c, 12 * u, W - 24 * u, by + bh * 0.16, by + bh * 0.84, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: M.read(pal.accent, M.lt(pal.accent2, 0.55)), lines: 2, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 15 : 11) * u, face: M.scriptFace(c, k), color: ink, lines: 3, name: 'Headline', gap: 0.8 },
    { s: k.sub, size: (F.tall ? 4 : 3.2) * u, color: ink, lines: 5, name: 'Message', gap: 1.6 },
    { s: k.name, size: 2.6 * u, role: 'label', color: M.read(pal.accent, M.lt(pal.accent2, 0.55)), lines: 1, name: 'From', gap: 2 },
  ]);
}

/* 34. Countdown: progress ring with the number of days, event name, date. */
export function m4Countdown(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(165, pal.bg, pal.bg2));
  const R = W * (F.tall ? 0.34 : F.sq ? 0.24 : 0.28), cx = W / 2, cy = F.tall ? H * 0.36 : F.sq ? H * 0.38 : H * 0.36;
  const t = 2.6 * u, frac = Math.min(0.95, Math.max(0.05, Number(k.labels?.frac ?? 0.75)));
  c.path(cx - R, cy - R, 2 * R, 2 * R, M.ringO(2 * R, t), M.withAlpha(pal.accent, 0.18), 'Ring track');
  c.path(cx - R, cy - R, 2 * R, 2 * R, arcBand(R, R, R, t, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2), pal.accent, 'Ring progress');
  const num = M.lab(k, 'days', '7');
  const nt = M.tx(c, num, cx - R * 0.8, 0, R * 1.6, R * 0.95, M.inkOn(c, pal.bg), { face: M.faceOf(k.labels?.nf ?? 'anton', 400), align: 'center', lines: 1, name: 'Days' });
  M.vc(nt, cy - R * 0.1);
  M.vc(M.tx(c, M.lab(k, 'unit', 'days to go'), cx - R * 0.7, 0, R * 1.4, 2.8 * u, M.acc(c, pal.bg), { role: 'label', align: 'center', lines: 1, name: 'Unit' }), cy + R * 0.48);
  M.stack(c, 8 * u, W - 16 * u, F.sq ? 4 * u : 6 * u, cy - R - 3 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
  ], { anchor: 'bottom' });
  M.stack(c, 8 * u, W - 16 * u, cy + R + 4 * u, H - 6 * u, [
    { s: k.head, size: (F.tall ? 9 : 7) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg2), lines: 2, name: 'Headline' },
    { s: meta(k), size: 2.6 * u, role: 'label', color: M.acc(c, pal.bg2), lines: 1, name: 'Date and place', gap: 1.2 },
    { s: k.sub, size: 3 * u, color: M.mutedOn(c, pal.bg2), lines: 3, name: 'Message', gap: 1.2 },
  ]);
}

/* 35. Big news announcement: pill, oversized headline, rounded photo frame, date chip. */
export function m4Announce(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, F.tall ? H * 0.5 : H * 0.46, pal.bg2, 'Top field');
  const m = 8 * u;
  const hb = M.stack(c, m, W - 2 * m, F.tall ? 10 * u : 6 * u, F.tall ? H * 0.42 : H * 0.36, [
    (kk: number) => pill(c, k.kicker ?? 'Big news', { x: m, y: 0, size: 2.6 * u * Math.max(kk, 0.85), bg: pal.accent, color: pal.onAccent, anchor: 'left' }),
    { s: k.head, size: (F.tall ? 12 : 9.5) * u, face: M.headFace(c, k), color: M.inkOn(c, pal.bg2), lines: 3, name: 'Headline', gap: 2 },
  ], { align: 'left', anchor: 'top' });
  const fy = hb.bottom + 4 * u, fh = (F.tall ? H * 0.38 : F.sq ? H * 0.34 : H * 0.36);
  const fw = F.sq ? W * 0.5 : W - 2 * m;
  M.frame(c, m, fy, fw, fh, 'rounded', hintOf(k, 0), { radius: 3 * u });
  if (k.date) {
    const [r, t] = pill(c, k.date, { x: m + fw - 2 * u, y: fy + fh - 4 * u, size: 2.6 * u, bg: pal.accent2, color: M.onColor(pal.accent2), anchor: 'right' });
    void r; void t;
  }
  const x = F.sq ? m + fw + 5 * u : m, w = F.sq ? W - x - m : W - 2 * m;
  M.stack(c, x, w, F.sq ? fy : fy + fh + 4 * u, H - 6 * u, [
    { s: k.sub, size: 3.1 * u, color: M.mutedOn(c, pal.bg), lines: 6, name: 'Message' },
    { s: k.name, size: 2.5 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Name', gap: 1.6 },
  ], { align: 'left', anchor: F.sq ? 'middle' : 'top' });
}

/* ---------------- local art ---------------- */
function rayD(w: number, h: number, n: number): string {
  let d = '';
  for (let i = 0; i < n; i += 2) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 1) / n) * Math.PI, R = Math.hypot(w, h);
    d += M.pp([[w / 2, h], [w / 2 + Math.cos(a0) * R, h + Math.sin(a0) * R], [w / 2 + Math.cos(a1) * R, h + Math.sin(a1) * R]].map(([x, y]) => [Math.max(0, Math.min(w, x!)), Math.max(0, Math.min(h, y!))] as M.Pt));
  }
  return d;
}
function starsD(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += M.disc(r() * w, r() * h, s * (0.4 + r() * 0.9), 8);
  return d;
}
function dotGrid(s: number, n: number, r: number): string {
  let d = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d += M.disc(r + (i * (s - 2 * r)) / (n - 1), r + (j * (s - 2 * r)) / (n - 1), r, 8);
  return d;
}
function quoteD(w: number, h: number): string {
  const one = (x0: number) => {
    const r = w * 0.2;
    return M.pp([...M.ellPts(x0 + r, h * 0.3, r, r, 0, 28).slice(0)]) + M.pp([[x0 + r * 1.9, h * 0.32], [x0 + r * 1.6, h * 0.75], [x0 + r * 0.6, h], [x0 + r * 1.05, h * 0.68], [x0 + r * 0.3, h * 0.5]]);
  };
  return one(0) + one(w * 0.52);
}
function gridD(w: number, h: number, step: number, t: number): string {
  let d = '';
  for (let x = step; x < w; x += step) d += M.pp(M.rectP(x, 0, t, h));
  for (let y = step; y < h; y += step) d += M.pp(M.rectP(0, y, w, t));
  return d;
}
function archOutline(w: number, h: number, t: number): string {
  const arch = (x: number, y: number, ww: number, hh: number) => {
    const pts: M.Pt[] = [[x, y + hh]];
    for (let i = 0; i <= 32; i++) { const a = Math.PI + (i / 32) * Math.PI; pts.push([x + ww / 2 + Math.cos(a) * ww / 2, y + ww / 2 + Math.sin(a) * ww / 2]); }
    pts.push([x + ww, y + hh]);
    return pts;
  };
  return M.pp(arch(0, 0, w, h)) + M.hole(arch(t, t, w - 2 * t, h - 2 * t));
}
function arcBand(cx: number, cy: number, r: number, t: number, a0: number, a1: number): string {
  const o: M.Pt[] = [], i: M.Pt[] = [];
  for (let s = 0; s <= 60; s++) { const a = a0 + ((a1 - a0) * s) / 60; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); i.push([cx + Math.cos(a) * (r - t), cy + Math.sin(a) * (r - t)]); }
  return M.pp([...o, ...i.reverse()]);
}
function barcode(w: number, h: number, r: () => number): string {
  let d = '', x = 0;
  while (x < w) { const bw = (0.4 + r() * 1.6) * (w / 90); if (x + bw > w) break; d += M.pp(M.rectP(x, 0, bw, h)); x += bw + (0.5 + r() * 1.2) * (w / 90); }
  return d;
}
