/** W5-C GIF stickers (500 x 500, transparent background, looping emphasis). Original faces, words, badges, arrows. */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import type { ShapeObj, TextObj } from '@art/schema';
import {
  E, an, loop, timing, done, T, mix, withAlpha, onC, burst, star, heartD, bubbleD, checkD, crossD, twinkle, circ, circH, poly, arcBand,
  clear, cut, cutText, face, group, seal, deep, curvedArrowD, swoosh, SF, type Mood, type Pt,
} from './w5c-kit.ts';

/** Sticker ink: dark text that reads on the white die-cut outline. */
const ik = (c: Ctx) => (c.pal.dark ? '#1c1917' : c.pal.ink);
const fxOf = (s: string | undefined, fb: string) => s ?? fb;
/** Face for sticker words (labels.sf picks one of SF). */
const sf = (k: Copy, fb: keyof typeof SF): Face => (SF[(k.labels?.sf as keyof typeof SF) ?? fb] ?? SF[fb])();
/** Die-cut pill with text; returns [shape, text]. */
function pill(c: Ctx, s: string, cx: number, y: number, size: number, bg: string, col: string, f: Face, o: { rot?: number; name?: string; maxW?: number } = {}): [ShapeObj, TextObj] {
  const t = T(c, s, { x: 0, y: 0, w: o.maxW ?? c.W * 0.8, size, name: o.name ?? 'Caption', color: col, face: f, align: 'center', maxLines: 1, extra: o.rot ? { rot: o.rot } : {} });
  c.hug(t);
  const px = size * 0.7, py = size * 0.32;
  const w = t.w + px * 2, h = t.h + py * 2;
  const r = c.rect(cx - w / 2, y, w, h, bg, (o.name ?? 'Caption') + ' pill', { radius: h / 2, ...cut(c, 1.4), ...(o.rot ? { rot: o.rot } : {}) });
  t.x = Math.round((cx - t.w / 2) * 100) / 100;
  t.y = Math.round((y + py) * 100) / 100;
  c.front(t);
  return [r, t];
}
const MOOD_FX: Record<string, string> = { laugh: 'wobble', tears: 'wobble', love: 'pulse', wow: 'hop', sad: 'breathe', cool: 'hop', party: 'wobble', sleepy: 'breathe', think: 'wobble', meh: 'breathe', grumpy: 'pulse', wink: 'hop', happy: 'hop', shy: 'breathe', nervous: 'wobble', starry: 'pulse' };

/** Our own round face (mood / skin from labels) with an optional caption pill. */
export function s5Face(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  clear(c);
  const mood = (k.labels?.mood ?? 'happy') as Mood;
  const cap = k.head;
  const D = cap ? 66 * u : 78 * u;
  const y = cap ? (mood === 'party' ? 16 * u : 8 * u) : 11 * u;
  const f = face(c, W / 2 - D / 2, y, D, mood, { skin: k.labels?.skin, outline: '#ffffff' });
  an(f, E(k.labels?.enter ?? 'pop', 0, 600), loop(fxOf(k.labels?.fx, MOOD_FX[mood] ?? 'hop'), mood === 'sleepy' || mood === 'sad' ? 2400 : 1200));
  if (mood === 'sleepy') ['z', 'z', 'Z'].forEach((z, i) => an(T(c, z, { x: W * 0.74 + i * 5 * u, y: y + (6 - i * 5) * u, w: 10 * u, size: (6 + i * 2.5) * u, name: `Snore ${i + 1}`, color: deep(pal.accent), face: SF.chunk(), maxLines: 1, extra: cutText(c, 1) }), E('rise', 400 + i * 200, 600), loop('breathe', 2000 + i * 200)));
  if (mood === 'think') an(T(c, '?', { x: W * 0.8, y: y - 2 * u, w: 16 * u, size: 22 * u, name: 'Question mark', color: deep(pal.accent), face: SF.chunk(), maxLines: 1, extra: { ...cutText(c, 1.4), rot: 12 } }), E('pop', 600), loop('hop', 1400));
  if (mood === 'love') for (let i = 0; i < 3; i++) an(c.path(W * (0.08 + i * 0.36), (4 + (i % 2) * 6) * u, 12 * u, 11 * u, heartD(12 * u, 11 * u), i % 2 ? pal.accent2 : '#ff3d5e', `Heart ${i + 1}`, cut(c, 1)), E('pop', 500 + i * 180), loop('pulse', 1000 + i * 150));
  if (cap) an(pill(c, cap, W / 2, y + D - 4 * u, 10 * u, pal.accent, pal.onAccent, sf(k, 'chunk'), { rot: -4 }), E('rise', 450, 700));
  timing(c, 3000);
  done(c);
}

/** Small face peeking over a big tilted die-cut word. */
export function s5FaceWord(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const mood = (k.labels?.mood ?? 'laugh') as Mood;
  const word = k.head ?? 'LOL';
  const col = deep(k.labels?.ink ?? pal.accent);
  const t = T(c, word, { x: 6 * u, y: 0, w: 88 * u, size: 30 * u, name: 'Word', color: col, face: sf(k, 'chunk'), align: 'center', maxLines: 2, maxH: 46 * u, extra: cutText(c, 2.2) });
  t.y = Math.round(H * 0.62 - t.h / 2);
  const D = 40 * u;
  const f = face(c, W / 2 - D / 2 - 20 * u, Math.max(1 * u, t.y - D + 2 * u), D, mood, { skin: k.labels?.skin, outline: '#ffffff' });
  c.front(t);
  an(t, E('stomp', 0, 500), loop('pulse', 1100));
  an(f, E('drop', 500, 700, 'bounce-out'), loop(MOOD_FX[mood] ?? 'hop', 1200));
  if (k.sub) an(T(c, k.sub, { x: 10 * u, y: t.y + t.h + 3 * u, w: 80 * u, size: 7 * u, name: 'Caption', color: ik(c), face: SF.round(), align: 'center', maxLines: 1, extra: cutText(c, 1.2) }), E('fade', 900));
  timing(c, 3000);
  done(c);
}

/** Chunky word on a burst / blob with sparkles. */
export function s5Word(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  clear(c);
  const shape = k.labels?.shape ?? 'burst';
  const D = 84 * u, x = W / 2 - D / 2, y = H / 2 - D / 2;
  const bg = k.labels?.bg ?? pal.accent;
  const ink = onC(bg, '#ffffff', '#1a1a1a');
  const d = shape === 'seal' ? seal(D, 14, 0.9) : shape === 'circle' ? circ(D / 2, D / 2, D / 2) : shape === 'star' ? star(D, D, 8, 0.72) : burst(D, 16, 0.82);
  an(c.path(x, y, D, D, d, bg, 'Sticker shape', cut(c, 2)), E('pop', 0, 600), loop(k.labels?.fx ?? 'spin', k.labels?.fx ? 1200 : 9000));
  const t = T(c, k.head, { x: x + 12 * u, y: 0, w: D - 24 * u, size: 22 * u, name: 'Word', color: ink, face: sf(k, 'chunk'), align: 'center', maxLines: 2, maxH: D * 0.5, extra: { rot: -5 } });
  t.y = Math.round(H / 2 - t.h / 2 - (k.sub ? 3 * u : 0));
  an(t, E('stomp', 400, 500), loop('pulse', 1200));
  if (k.sub) an(T(c, k.sub, { x: x + 16 * u, y: t.y + t.h + 1 * u, w: D - 32 * u, size: 6 * u, name: 'Small text', color: ink, face: SF.round(), align: 'center', maxLines: 1, extra: { rot: -5 } }), E('fade', 800));
  for (let i = 0; i < 3; i++) {
    const s = (8 + r() * 5) * u;
    const px = [4, 82, 76][i]! * u, py = [8, 6, 80][i]! * u;
    an(c.path(px, py, s, s, twinkle(s), i === 1 ? pal.accent2 : '#ffffff', `Sparkle ${i + 1}`, { stroke: { c: i === 1 ? '#ffffff' : pal.accent2, w: 0.6 * u } }), E('pop', 500 + i * 180), loop('breathe', 1600 + i * 300));
  }
  timing(c, 3000);
  done(c);
}

/** Round badge: spinning dashed ring, centre disc, two lines. */
export function s5Badge(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const D = 86 * u, x = W / 2 - D / 2, y = H / 2 - D / 2;
  const bg = k.labels?.bg ?? pal.accent;
  const ink = onC(bg, '#ffffff', '#1a1a1a');
  an(c.path(x, y, D, D, seal(D, 22, 0.94), bg, 'Badge edge', cut(c, 1.6)), E('pop', 0, 600), loop('spin', 12000));
  let ring = '';
  for (let i = 0; i < 36; i += 1) ring += arcBand(D * 0.8, 1.1 * u, i * 10, i * 10 + 5).replace(/^/, '');
  an(c.path(x + D * 0.1, y + D * 0.1, D * 0.8, D * 0.8, ring, withAlpha(ink, 0.7), 'Dashed ring'), E('fade', 300), loop('spin', 6000));
  an(c.ellipse(x + D * 0.17, y + D * 0.17, D * 0.66, D * 0.66, mix(bg, '#000000', 0.12), 'Centre disc'), E('pop', 250, 500));
  const t1 = T(c, k.head, { x: x + D * 0.22, y: 0, w: D * 0.56, size: 15 * u, name: 'Badge word', color: ink, face: sf(k, 'anton'), align: 'center', maxLines: 2, maxH: D * 0.34 });
  const t2 = k.sub ? T(c, k.sub, { x: x + D * 0.22, y: 0, w: D * 0.56, size: 5.4 * u, role: 'label', name: 'Badge line', color: ink, align: 'center', maxLines: 1, face: SF.grot() }) : null;
  const tot = t1.h + (t2 ? t2.h + 1.5 * u : 0);
  t1.y = Math.round(H / 2 - tot / 2);
  if (t2) t2.y = Math.round(t1.y + t1.h + 1.5 * u);
  an(t1, E('pop', 600, 500));
  if (t2) an(t2, E('fade', 900));
  timing(c, 3000);
  done(c);
}

/** Curved arrow that wipes in and nudges; caption in marker type. */
export function s5Arrow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const flip = k.labels?.dir === 'left';
  const col = k.labels?.bg ?? pal.accent;
  const aw = 70 * u, ah = 46 * u;
  const ax = flip ? W - aw - 10 * u : 10 * u;
  an(c.path(ax, 40 * u, aw, ah, curvedArrowD(aw, ah, 0.16), col, 'Arrow', { ...cut(c, 1.8), ...(flip ? { flipX: true } : {}) }), E('wipe', 300, 800), loop('hop', 1100));
  const t = T(c, k.head, { x: 6 * u, y: 8 * u, w: 88 * u, size: 15 * u, name: 'Caption', color: deep(k.labels?.ink ?? ik(c)), face: sf(k, 'marker'), align: flip ? 'right' : 'left', maxLines: 2, maxH: 34 * u, extra: { ...cutText(c, 1.6), rot: flip ? 5 : -5 } });
  an(t, E('pop', 0, 550));
  timing(c, 3000);
  done(c);
}

/** Speech bubble with a short line and typing dots (or a heart). */
export function s5Bubble(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  clear(c);
  const bw = 84 * u, bh = 60 * u, x = W / 2 - bw / 2, y = 16 * u;
  const bg = k.labels?.bg ?? pal.surface;
  const ink = onC(bg, '#ffffff', '#1c1917');
  an(c.path(x, y, bw, bh, bubbleD(bw, bh, k.labels?.tail === 'right'), bg, 'Bubble', cut(c, 1.8)), E('pop', 0, 600), loop('hop', 1600));
  const t = T(c, k.head, { x: x + 9 * u, y: 0, w: bw - 18 * u, size: 13 * u, name: 'Bubble text', color: k.labels?.ink ?? ink, face: sf(k, 'round'), align: 'center', maxLines: 2, maxH: bh * 0.52 });
  t.y = Math.round(y + (bh * 0.82 - t.h) / 2 - (k.labels?.dots ? 3 * u : 0));
  an(t, E('fade', 450));
  if (k.labels?.dots) for (let i = 0; i < 3; i++) an(c.ellipse(W / 2 - 9 * u + i * 7 * u, t.y + t.h + 2 * u, 4 * u, 4 * u, pal.accent, `Typing dot ${i + 1}`), E('pop', 700 + i * 120), loop('hop', 900 + i * 60));
  else an(c.path(x + bw - 16 * u, y - 6 * u, 16 * u, 14 * u, heartD(16 * u, 14 * u), k.labels?.heart ?? pal.accent, 'Heart', cut(c, 1)), E('pop', 800), loop('pulse', 1000));
  timing(c, 3000);
  done(c);
}

/** Folded ribbon banner with a label; gentle wobble. */
export function s5Ribbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const bg = k.labels?.bg ?? pal.accent;
  const dk = mix(bg, '#000000', 0.32);
  const bw = 80 * u, bh = 24 * u, x = W / 2 - bw / 2, y = H / 2 - bh / 2;
  const tails = poly([[x - 6 * u, y + 8 * u], [x + 10 * u, y + 8 * u], [x + 10 * u, y + bh + 8 * u], [x - 6 * u, y + bh + 8 * u], [x + 1 * u, y + bh / 2 + 8 * u]]) + poly([[x + bw + 6 * u, y + 8 * u], [x + bw - 10 * u, y + 8 * u], [x + bw - 10 * u, y + bh + 8 * u], [x + bw + 6 * u, y + bh + 8 * u], [x + bw - 1 * u, y + bh / 2 + 8 * u]]);
  const tl = c.path(0, 0, W, H, tails, dk, 'Ribbon tails', cut(c, 1.4));
  const body = c.rect(x, y, bw, bh, bg, 'Ribbon', { radius: 1 * u, ...cut(c, 1.4) });
  const t = T(c, k.head, { x: x + 6 * u, y: 0, w: bw - 12 * u, size: 12 * u, name: 'Ribbon text', color: onC(bg), face: sf(k, 'anton'), align: 'center', maxLines: 1, maxH: bh * 0.7 });
  t.y = Math.round(y + (bh - t.h) / 2);
  const g = group(c, [tl, body, t], 'Ribbon label');
  an(g, E('wipe', 0, 700), loop('wobble', 1600));
  if (k.sub) an(T(c, k.sub, { x: 10 * u, y: y + bh + 14 * u, w: 80 * u, size: 7 * u, name: 'Caption', color: deep(pal.accent2), face: SF.hand(), align: 'center', maxLines: 1, extra: cutText(c, 1.2) }), E('rise', 700));
  for (let i = 0; i < 2; i++) an(c.path(i ? 80 * u : 8 * u, i ? 16 * u : 22 * u, 11 * u, 11 * u, twinkle(11 * u), pal.accent2, `Sparkle ${i + 1}`, { stroke: { c: '#ffffff', w: 0.6 * u } }), E('pop', 600 + i * 200), loop('breathe', 1800));
  timing(c, 3000);
  done(c);
}

/** Beating heart with orbiting mini hearts and a word. */
export function s5Heart(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const bg = k.labels?.bg ?? '#ff3d5e';
  const D = 70 * u, x = W / 2 - D / 2, y = 12 * u;
  an(c.path(x, y, D, D * 0.92, heartD(D, D * 0.92), { t: 'linear', angle: 160, stops: [{ o: 0, c: mix(bg, '#ffffff', 0.25) }, { o: 1, c: mix(bg, '#000000', 0.12) }] }, 'Heart', cut(c, 2)), E('pop', 0, 600), loop('pulse', 900));
  an(c.ellipse(x + D * 0.18, y + D * 0.16, D * 0.16, D * 0.1, withAlpha('#ffffff', 0.55), 'Heart shine', { rot: -30 }), E('fade', 400));
  const pos: Pt[] = [[4, 10], [84, 18], [10, 64], [82, 60]];
  pos.forEach(([px, py], i) => an(c.path(px * u, py * u, 10 * u, 9 * u, heartD(10 * u, 9 * u), i % 2 ? pal.accent2 : mix(bg, '#ffffff', 0.4), `Mini heart ${i + 1}`, cut(c, 0.8)), E('pop', 500 + i * 140), loop('hop', 1000 + i * 120)));
  if (k.head) {
    const t = T(c, k.head, { x: 8 * u, y: 0, w: 84 * u, size: 15 * u, name: 'Word', color: deep(k.labels?.ink ?? ik(c)), face: sf(k, 'script'), align: 'center', maxLines: 1, extra: { ...cutText(c, 1.8), rot: -4 } });
    t.y = Math.round(y + D * 0.84);
    an(t, E('rise', 700));
  }
  timing(c, 3000);
  done(c);
}

/** Five stars pop in a row over a rating pill. */
export function s5Stars(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const n = Number(k.labels?.n ?? 5);
  const s = 17 * u, gap = 1.5 * u, tot = 5 * s + 4 * gap, x0 = W / 2 - tot / 2, y = 26 * u;
  for (let i = 0; i < 5; i++) an(c.path(x0 + i * (s + gap), y - (i === 2 ? 4 * u : i % 2 ? 2 * u : 0), s, s, star(s, s, 5, 0.46), i < n ? '#ffc21a' : '#d6d3d1', `Star ${i + 1}`, cut(c, 1.2)), E('pop', i * 140, 500), loop('hop', 1400 + i * 80));
  const [pr, pt] = pill(c, k.head ?? '5 / 5', W / 2, y + s + 8 * u, 11 * u, k.labels?.bg ?? pal.accent, onC(k.labels?.bg ?? pal.accent), sf(k, 'chunk'));
  an([pr, pt], E('rise', 700, 600));
  if (k.sub) an(T(c, k.sub, { x: 8 * u, y: y + s + 30 * u, w: 84 * u, size: 7.5 * u, name: 'Caption', color: ik(c), face: SF.hand(), align: 'center', maxLines: 1, extra: cutText(c, 1.2) }), E('fade', 900));
  timing(c, 3000);
  done(c);
}

/** LIVE / ON AIR / REC pill with a blinking dot. */
export function s5Live(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const bg = k.labels?.bg ?? '#e11d48';
  const ink = onC(bg);
  const t = T(c, k.head ?? 'LIVE', { x: 0, y: 0, w: 70 * u, size: 17 * u, name: 'Label', color: ink, face: sf(k, 'anton'), maxLines: 1, extra: { letterSp: 0.06 } });
  c.hug(t);
  const dotD = 10 * u, padX = 7 * u, padY = 4 * u;
  const w = padX + dotD + 4 * u + t.w + padX, h = t.h + padY * 2;
  const x = W / 2 - w / 2, y = H / 2 - h / 2 - (k.sub ? 6 * u : 0);
  const pr = c.rect(x, y, w, h, bg, 'Pill', { radius: h / 2, ...cut(c, 1.8) });
  c.front(t);
  t.x = Math.round(x + padX + dotD + 4 * u); t.y = Math.round(y + padY);
  an([pr, t], E('pop', 0, 600));
  an(c.ellipse(x + padX, y + h / 2 - dotD / 2, dotD, dotD, k.labels?.dot ?? '#ffffff', 'Blinking dot'), E('fade', 400), loop('neon', 1200));
  if (k.labels?.ring !== 'off') an(c.path(x + padX - 3 * u, y + h / 2 - dotD / 2 - 3 * u, dotD + 6 * u, dotD + 6 * u, circ(dotD / 2 + 3 * u, dotD / 2 + 3 * u, dotD / 2 + 3 * u) + circH(dotD / 2 + 3 * u, dotD / 2 + 3 * u, dotD / 2 + 1.8 * u), withAlpha(ink, 0.6), 'Dot ring'), E('pop', 500), loop('pulse', 1200));
  if (k.sub) an(T(c, k.sub, { x: 8 * u, y: y + h + 4 * u, w: 84 * u, size: 8 * u, name: 'Caption', color: ik(c), face: SF.round(), align: 'center', maxLines: 1, extra: cutText(c, 1.2) }), E('rise', 700));
  timing(c, 3000);
  done(c);
}

/** Check (or cross) disc with a word. */
export function s5Check(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const no = k.labels?.kind === 'cross';
  const bg = k.labels?.bg ?? (no ? '#ef4444' : '#22c55e');
  const D = 56 * u, x = W / 2 - D / 2, y = 8 * u;
  an(c.ellipse(x, y, D, D, bg, 'Disc', cut(c, 2)), E('pop', 0, 600), loop('pulse', 1400));
  const m = D * 0.56;
  an(c.path(x + (D - m) / 2, y + (D - m) / 2 + (no ? 0 : 1 * u), m, m, no ? crossD(m, m) : checkD(m, m), '#ffffff', no ? 'Cross' : 'Check'), E('wipe', 450, 500));
  const t = T(c, k.head, { x: 6 * u, y: y + D + 7 * u, w: 88 * u, size: 16 * u, name: 'Word', color: deep(k.labels?.ink ?? mix(bg, '#000000', 0.25)), face: sf(k, 'chunk'), align: 'center', maxLines: 1, maxH: 26 * u, extra: cutText(c, 1.8) });
  an(t, E('stomp', 900, 500));
  timing(c, 3000);
  done(c);
}

/** Big score number (100 / 10/10 / +1) with marker underlines and sparkles. */
export function s5Score(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const col = deep(k.labels?.ink ?? '#ef233c');
  const t = T(c, k.head ?? '100', { x: 6 * u, y: 0, w: 88 * u, size: 40 * u, name: 'Score', color: col, face: sf(k, 'marker'), align: 'center', maxLines: 1, maxH: 46 * u, extra: { ...cutText(c, 2), rot: -8 } });
  t.y = Math.round(H * 0.42 - t.h / 2);
  an(t, E('stomp', 0, 500), loop('wobble', 1500));
  an(c.path(14 * u, t.y + t.h + 1 * u, 72 * u, 9 * u, swoosh(72 * u, 9 * u), col, 'Underline 1', { rot: -6, ...cut(c, 1) }), E('wipe', 500, 500));
  an(c.path(20 * u, t.y + t.h + 10 * u, 60 * u, 8 * u, swoosh(60 * u, 8 * u), col, 'Underline 2', { rot: -6, ...cut(c, 1) }), E('wipe', 800, 500));
  for (let i = 0; i < 3; i++) an(c.path([6, 80, 84][i]! * u, [12, 8, 60][i]! * u, 11 * u, 11 * u, twinkle(11 * u), '#ffc21a', `Sparkle ${i + 1}`, { stroke: { c: '#ffffff', w: 0.6 * u } }), E('pop', 600 + i * 150), loop('breathe', 1400 + i * 200));
  if (k.sub) an(T(c, k.sub, { x: 8 * u, y: 82 * u, w: 84 * u, size: 7 * u, name: 'Caption', color: ik(c), face: SF.round(), align: 'center', maxLines: 1, extra: cutText(c, 1.2) }), E('fade', 900));
  timing(c, 3000);
  done(c);
}

/** Sun with spinning rays (morning) or moon with twinkling stars (night), plus a script greeting. */
export function s5Sky(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  clear(c);
  const night = k.labels?.kind === 'night';
  const D = 50 * u, x = W / 2 - D / 2, y = 10 * u;
  if (night) {
    const m = `M${D * 0.62} 0A${D / 2} ${D / 2} 0 1 0 ${D} ${D * 0.62}A${D * 0.4} ${D * 0.4} 0 1 1 ${D * 0.62} 0Z`;
    an(c.path(x, y, D, D, m, '#ffd86b', 'Moon', cut(c, 1.8)), E('pop', 0, 600), loop('wobble', 2400));
    ([[12, 14, 9], [78, 8, 11], [86, 34, 8], [6, 38, 7]] as const).forEach(([px, py, s], i) => an(c.path(px * u, py * u, s * u, s * u, twinkle(s * u), '#fff2b3', `Star ${i + 1}`, { stroke: { c: '#5b4bd6', w: 0.5 * u } }), E('pop', 400 + i * 150), loop('breathe', 1300 + i * 250)));
  } else {
    let rays = '';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const p = (r: number, da: number): Pt => [D * 0.8 + Math.cos(a + da) * r, D * 0.8 + Math.sin(a + da) * r]; rays += poly([p(D * 0.62, -0.12), p(D * 0.8, 0), p(D * 0.62, 0.12)]); }
    an(c.path(x - D * 0.3, y - D * 0.3, D * 1.6, D * 1.6, rays, '#ffb703', 'Sun rays', cut(c, 1)), E('fade', 200), loop('spin', 8000));
    an(face(c, x, y, D, (k.labels?.mood as Mood) ?? 'happy', { skin: 'sun', outline: '#ffffff' }), E('pop', 0, 600), loop('hop', 1400));
  }
  const t = T(c, k.head, { x: 6 * u, y: y + D + (night ? 16 : 10) * u, w: 88 * u, size: 13 * u, name: 'Greeting', color: night ? '#2e1f8f' : deep('#e85d04'), face: sf(k, 'script'), align: 'center', maxLines: 2, maxH: 30 * u, extra: { ...cutText(c, 1.8), rot: -3 } });
  an(t, E('rise', 600, 700));
  timing(c, 3500);
  done(c);
}
