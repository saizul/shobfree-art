/**
 * W5-P YouTube thumbnails II (1280 × 720, u = 7.2 px). Same title conventions as w5p-thumb1 ('|' lines, '*accent*').
 */
import type { ImageObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';
import { dashCurve, qcurve } from './w4m-kit.ts';

const { lin, rad, mix, withAlpha } = K;
const AN = (k: Copy) => K.hf(k, 'anton', 400);

/* 11. Warning: tilted caution tape across the top, product photo in a circle with a red X badge, stark title. */
export function p5ThWarning(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const yel = K.lab(k, 'tape', '#ffd23f');
  c.rect(0, H - 4 * u, W, 4 * u, yel, 'Stripe band');
  c.path(0, H - 4 * u, W, 4 * u, K.stripesD(W, 4 * u, 4 * u, 2 * u, 1), '#111111', 'Hazard stripes');
  const R = H * 0.31, cx = W * 0.76, cy = H * 0.56;
  c.circle(cx, cy, R + 1.6 * u, '#111111', 'Photo ring');
  K.shot(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', K.lab(k, 'photo'), { name: 'Product photo' });
  const xr = 7.5 * u, xx = cx - R * 0.78, xy = cy - R * 0.78;
  const red = K.lab(k, 'red', '#e11d2e');
  c.circle(xx, xy, xr, red, 'Warning badge', { stroke: { c: '#ffffff', w: 0.8 * u }, shadow: K.soft(c, 0.3, 1.5) });
  c.path(xx - xr * 0.5, xy - xr * 0.5, xr, xr, K.cross(xr, 1.2 * u), '#ffffff', 'Cross');
  // tape across the top (rotated band + rotated words)
  const th = 8.5 * u, ty = 6 * u;
  c.rect(-4 * u, ty, W + 8 * u, th, yel, 'Caution tape', { rot: -3, stroke: { c: '#111111', w: 0.4 * u } });
  const word = K.lab(k, 'tapeText', 'Warning');
  const tt = K.tx(c, Array.from({ length: 6 }, () => word).join('   ·   '), -2 * u, 0, W + 4 * u, 4.2 * u, '#111111', { name: 'Tape text', face: AN(k), lines: 1, align: 'center', upper: true, ls: 0.06 });
  K.vc(tt, ty + th / 2); tt.rot = -3;
  const M = 5 * u;
  const ink = K.ink(bg, pal.ink);
  if (k.kicker) K.chip(c, k.kicker, M, 19 * u, 3 * u, ink, bg, { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, 27 * u, cx - R - M - 6 * u, H - 9 * u, { size: 18 * u, color: ink, mark: K.read(red, bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, gap: 0.4, anchor: 'top' });
}

/* 12. Top list: TOP chip, giant rank number, title beside it, three stacked photo strips with rank tabs. */
export function p5ThTopList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(135, pal.bg, pal.bg2));
  const M = 4.5 * u, g = 1.6 * u, x1 = W * 0.52, sw = W - x1 - M, sh = (H - 2 * M - 2 * g) / 3;
  const hints = K.hints(k);
  ['1', '2', '3'].forEach((n, i) => {
    const y = M + i * (sh + g);
    K.shot(c, x1, y, sw, sh, 'rounded', hints[i] ?? hints[0], { name: `Pick ${n} photo` });
    const col = i === 0 ? pal.accent : pal.ink;
    K.chip(c, `#${n}`, x1 - 2 * u, y + sh / 2 - 3.4 * u, 4 * u, col, K.ink(col), { name: `Rank ${n}`, face: AN(k), radius: 0.8 * u, padX: 0.5, shadow: K.soft(c, 0.25, 1) });
  });
  const ink = K.ink(pal.bg, pal.ink);
  K.chip(c, K.lab(k, 'top', 'TOP'), M, M, 4.4 * u, ink, pal.bg, { name: 'Top label', face: AN(k), radius: 0.8 * u });
  const num = K.tx(c, K.lab(k, 'num', '10'), M - 1 * u, M + 6 * u, W * 0.24, 64 * u, K.read(pal.accent, [pal.bg, pal.bg2], 3.2), { name: 'Rank number', face: AN(k), lines: 1, lineH: 0.92, shadow: K.hard(withAlpha(pal.ink, 0.9), 0.9 * u) });
  c.hug(num, 1);
  const tx0 = num.x + num.w + 2.5 * u;
  K.punch(c, k.head, tx0, M + 9 * u, x1 - tx0 - 6 * u, H - M - 2 * u, { size: 9 * u, color: ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, gap: 0.6 });
  if (k.sub) K.tx(c, k.sub, M, H - M - 3.5 * u, x1 - M - 6 * u, 2.6 * u, K.ink(pal.bg, pal.muted), { name: 'Sub', lines: 1 });
}

/* 13. Device: tilted phone mock-up with a photo screen, glow and sparkles; spec chips under the title. */
export function p5ThDevice(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0f1220';
  c.bg(rad(0.72, 0.5, 0.7, mix(bg, pal.accent, 0.4), bg));
  c.path(0, 0, W, H, K.dotsD(W, H, 3.2 * u, 0.25 * u), withAlpha('#ffffff', 0.06), 'Dots');
  const pw = H * 0.5, ph = H * 1.02, px = W * 0.66, py = H * 0.05;
  c.circle(px + pw / 2, py + ph / 2, H * 0.42, withAlpha(pal.accent, 0.25), 'Glow');
  K.shot(c, px, py, pw, ph, 'rounded', K.lab(k, 'photo', 'tech'), { rot: 10, name: 'Screen photo' });
  const [body] = K.phoneD(pw, ph);
  c.path(px, py, pw, ph, body, '#e8eaf0', 'Phone body', { rot: 10, shadow: K.soft(c, 0.45, 3, 1.5) });
  K.tiltTo(c.rect(0, 0, pw * 0.24, 1.4 * u, '#111111', 'Phone notch', { radius: 0.7 * u }), px + pw / 2, py + ph * 0.035, [px + pw / 2, py + ph / 2], 10);
  for (const [sx, sy, s] of [[0.6, 0.18, 6], [0.95, 0.7, 4.5], [0.58, 0.8, 3.2]] as const)
    c.path(W * sx, H * sy, s * u, s * u, K.sparkD(s * u), pal.accent2, 'Sparkle');
  const M = 5 * u, tw = W * 0.54;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, K.ink(pal.accent), { name: 'Kicker', upper: true });
  const P = K.punch(c, k.head, M, M + 9 * u, tw, H - 15 * u, { size: 16 * u, color: '#ffffff', mark: K.read(pal.accent2, bg, 3.1), face: K.hf(k, 'kanit', 900), upper: true, gap: 0.2, lineH: 0.98 });
  if (k.items?.length) K.chipRow(c, k.items, M, Math.min(P.bottom + 3 * u, H - 10 * u), 3 * u, withAlpha('#ffffff', 0.14), '#ffffff', tw + M, { name: 'Spec' });
}

/* 14. Route: map tint with land blobs, dashed route, pins and a plane, tilted polaroid, title top-left. */
export function p5ThRoute(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sea = K.lab(k, 'sea', mix(pal.bg, '#9fd3ff', 0.35));
  c.bg(sea);
  c.path(0, 0, W, H, K.gridD(W, H, 12 * u, 0.12 * u), withAlpha(pal.ink, 0.08), 'Map grid');
  const land = K.lab(k, 'land', mix(pal.bg2, '#ffffff', 0.25));
  for (const [x, y, w, h] of [[-0.05, 0.5, 0.42, 0.6], [0.38, 0.62, 0.3, 0.45], [0.6, -0.1, 0.45, 0.5]] as const)
    c.path(W * x, H * y, W * w, H * h, K.blobD(W * w, H * h, c.r, 9, 0.18), land, 'Land');
  const pts = qcurve([W * 0.05, H * 0.9], [W * 0.6, H * 0.26], [W * 0.5, H * 0.98], 40);
  c.path(0, 0, W, H, dashCurve(pts, 0.7 * u, 2.4 * u, 1.6 * u), pal.accent, 'Route');
  const pinCol = K.lab(k, 'pin', '#e11d48');
  for (const i of [0, 22, 40]) {
    const [x, y] = pts[i]!;
    c.path(x - 2.6 * u, y - 7 * u, 5.2 * u, 7 * u, K.pinD(5.2 * u, 7 * u), pinCol, 'Pin', { shadow: K.soft(c, 0.25, 1) });
  }
  const [ex, ey] = pts[40]!;
  c.icon('lucide:plane', ex + 2 * u, ey - 4 * u, 8 * u, pal.ink, 'Plane', { rot: 10 });
  const pw = W * 0.3, phh = pw * 0.86, px = W * 0.64, py = H * 0.4;
  c.rect(px, py, pw, phh, '#ffffff', 'Polaroid card', { rot: 5, shadow: K.soft(c, 0.3, 2.5) });
  K.shot(c, px + 1.6 * u, py + 1.6 * u, pw - 3.2 * u, phh - 8 * u, 'rect', K.lab(k, 'photo', 'travel'), { rot: 5, name: 'Trip photo' });
  if (k.place) { const pl = K.tx(c, k.place, px + 2 * u, py + phh - 6.2 * u, pw - 4 * u, 3.8 * u, '#222222', { name: 'Place', face: K.faceOf('caveat', 700), align: 'center', lines: 1 }); pl.rot = 5; }
  const M = 5 * u, ink = K.ink(sea, pal.ink);
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, K.ink(pal.accent), { name: 'Kicker', upper: true });
  const P = K.punch(c, k.head, M, M + 8 * u, W * 0.5, H * 0.6, { size: 15 * u, color: ink, mark: K.read(pal.accent, [sea, land], 3.1), face: K.hf(k, 'kanit', 900), upper: true, anchor: 'top', gap: 0.2, lineH: 0.95 });
  if (k.price) K.chip(c, k.price, M, P.bottom + 2.5 * u, 3.6 * u, pal.ink, K.ink(pal.ink), { name: 'Budget', face: AN(k), radius: 0.8 * u });
}

/* 15. Talk: title band, two round drop-in frames (host / guest) with speech bubbles, episode chip. */
export function p5ThTalk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const bh = H * 0.3;
  c.rect(0, 0, W, bh, pal.accent, 'Title band');
  const on = K.ink(pal.accent);
  const M = 4.5 * u;
  const [eb] = K.chip(c, K.lab(k, 'ep', 'EP 01'), M, bh / 2 - 4.4 * u, 5 * u, on, pal.accent, { name: 'Episode', face: AN(k), radius: 1 * u });
  K.punch(c, k.head, eb.x + eb.w + 3 * u, 2 * u, W - eb.w - 2 * M - 3 * u, bh - 2 * u, { size: 9 * u, color: on, face: K.hf(k, 'archivo-black', 400), upper: true, gap: 0.4, mark: K.read(pal.accent2, pal.accent, 3.1) });
  const r = H * 0.24, ly = H * 0.64;
  K.person(c, W * 0.15 - r, ly - r, 2 * r, 2 * r, 'circle', { name: 'Host photo frame', stroke: { c: pal.accent, w: 1 * u } });
  K.person(c, W * 0.85 - r, ly - r, 2 * r, 2 * r, 'circle', { name: 'Guest photo frame', stroke: { c: pal.accent2, w: 1 * u } });
  const n1 = K.lab(k, 'n1'), n2 = K.lab(k, 'n2');
  if (n1) K.chip(c, n1, W * 0.15, ly + r - 3 * u, 2.8 * u, pal.ink, K.ink(pal.ink), { name: 'Host name', anchor: 'center' });
  if (n2) K.chip(c, n2, W * 0.85, ly + r - 3 * u, 2.8 * u, pal.ink, K.ink(pal.ink), { name: 'Guest name', anchor: 'center' });
  const bub = (s: string, x: number, y: number, w: number, h: number, tail: 'left' | 'right', col: string, nm: string) => {
    c.path(x, y, w, h, K.bubbleD(w, h, tail), col, `${nm} bubble`, { shadow: K.soft(c, 0.18, 1.5) });
    const t = K.tx(c, s, x + 3 * u, 0, w - 6 * u, 6 * u, K.ink(col), { name: nm, align: 'center', face: K.hf(k, 'archivo-black', 400), lines: 2, lineH: 1.05 });
    K.vc(t, y + h * 0.4);
  };
  bub(K.lab(k, 'q1', '“Wait, really?”'), W * 0.31, H * 0.36, W * 0.34, H * 0.24, 'left', pal.surface, 'Quote 1');
  bub(K.lab(k, 'q2', '“Here is how.”'), W * 0.36, H * 0.66, W * 0.32, H * 0.24, 'right', K.lab(k, 'b2', pal.ink), 'Quote 2');
}

/* 16. Gauge: dimmed photo, big speedometer (track, value arc, ticks, needle), reading under it, title on the left. */
export function p5ThGauge(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const base = K.lab(k, 'bg', '#0d0f14');
  c.bg(base);
  K.bgPhoto(c, W * 0.4, 0, W * 0.6, H, K.lab(k, 'photo'), [mix(base, pal.accent, 0.3), base]);
  c.rect(0, 0, W, H, lin(90, base, base, withAlpha(base, 0.55)), 'Shade');
  const s = H * 0.82, gx = W * 0.97 - s, gy = H * 0.04;
  const v = Number(K.lab(k, 'value', '0.85'));
  const [track, val, needle] = K.gaugeD(s, 3.2 * u, v);
  c.path(gx, gy, s, s, track, withAlpha('#ffffff', 0.16), 'Gauge track');
  const acc = K.lab(k, 'accent', pal.accent);
  c.path(gx, gy, s, s, val, lin(0, '#22c55e', '#facc15', acc), 'Gauge value');
  let ticks = '';
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.8 + (Math.PI * 1.4 * i) / 10, r1 = s * 0.37, r2 = s * (i % 5 ? 0.34 : 0.32);
    ticks += K.thick([[s / 2 + Math.cos(a) * r1, s * 0.56 + Math.sin(a) * r1], [s / 2 + Math.cos(a) * r2, s * 0.56 + Math.sin(a) * r2]], 0.5 * u, false);
  }
  c.path(gx, gy, s, s, ticks, withAlpha('#ffffff', 0.7), 'Gauge ticks');
  c.path(gx, gy, s, s, needle, '#ffffff', 'Needle', { shadow: K.soft(c, 0.4, 1.5) });
  const rd = K.tx(c, K.lab(k, 'reading', '4.1 s'), gx, gy + s * 0.68, s, 8 * u, '#ffffff', { name: 'Reading', align: 'center', face: AN(k), lines: 1, lineH: 1 });
  if (K.lab(k, 'unit')) K.tx(c, K.lab(k, 'unit'), gx, rd.y + rd.h + 0.5 * u, s, 2.6 * u, '#d4d4d8', { name: 'Unit', align: 'center', role: 'label', lines: 1 });
  const M = 5 * u, tw = W * 0.44;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, acc, K.ink(acc), { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, M + 9 * u, tw, H - 8 * u, { size: 15 * u, color: '#ffffff', mark: K.read(acc, base, 3.1), face: K.hf(k, 'oswald', 700), upper: true, gap: 0.4 });
}

/* 17. Mega word: one giant word fills the frame, title strip below, rotated sticker. */
export function p5ThMega(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = K.lab(k, 'bg', pal.bg);
  c.bg(bg);
  const M = 3.5 * u;
  const acc = K.read(K.lab(k, 'accent', pal.accent), bg, 3.1);
  const word = K.tx(c, K.lab(k, 'word', 'STOP'), M, 0, W - 2 * M, 80 * u, acc, { name: 'Big word', align: 'center', face: K.hf(k, 'anton', 400), lines: 1, lineH: 0.9, upper: true });
  word.y = Math.max(1 * u, (H * 0.74 - word.h) / 2);
  const sh = H * 0.24, sy = H - sh;
  const strip = K.lab(k, 'strip', K.ink(bg));
  c.rect(0, sy, W, sh, strip, 'Title strip');
  K.punch(c, k.head, 4 * u, sy + 2 * u, W - 8 * u, H - 2 * u, { size: 9 * u, color: K.ink(strip), mark: K.read(pal.accent2, strip, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, align: 'center' });
  const bs = 21 * u, b2 = K.lab(k, 'accent2', pal.accent2);
  c.path(W - bs - 2 * u, 2 * u, bs, bs, K.burstD(bs, bs, 14, 0.8), b2, 'Sticker', { rot: 12, shadow: K.hard(withAlpha('#000000', 0.3), 0.8 * u) });
  const st = K.tx(c, K.lab(k, 'badge', 'WATCH'), W - bs - 2 * u + bs * 0.14, 0, bs * 0.72, 4.6 * u, K.ink(b2), { name: 'Sticker text', align: 'center', face: K.faceOf('luckiest-guy', 400), lines: 2, lineH: 0.95 });
  K.vc(st, 2 * u + bs / 2); st.rot = 12;
  c.overlapOk.add(word.id);
}

/* 18. Calendar: tilted tear-off calendar page (rings, month band, big day), title and ticked checklist. */
export function p5ThCalendar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.gridD(W, H, 6 * u, 0.12 * u), withAlpha(pal.ink, 0.06), 'Paper grid');
  const cw = W * 0.36, ch = H * 0.8, cx = 5 * u, cy = H * 0.12;
  c.rect(cx + 1.4 * u, cy + 1.6 * u, cw, ch, withAlpha('#000000', 0.12), 'Card shadow', { radius: 2 * u, rot: -4 });
  c.rect(cx, cy, cw, ch, pal.surface === pal.bg ? '#ffffff' : pal.surface, 'Calendar card', { radius: 2 * u, rot: -4 });
  const band = pal.accent;
  const q: K.Pt = [cx + cw / 2, cy + ch / 2];
  K.tiltTo(c.rect(0, 0, cw, ch * 0.28, band, 'Month band', { radius: 2 * u }), cx + cw / 2, cy + ch * 0.14, q, -4);
  const mo = K.tx(c, K.lab(k, 'month', 'JAN'), cx, cy + ch * 0.04, cw, 9 * u, K.ink(band), { name: 'Month', align: 'center', face: AN(k), lines: 1, lineH: 1, upper: true }); K.tiltTo(mo, cx + cw / 2, cy + ch * 0.14, q, -4);
  const card = pal.surface === pal.bg ? '#ffffff' : pal.surface;
  const dy = K.tx(c, K.lab(k, 'day', '1'), cx, cy + ch * 0.3, cw, 38 * u, K.ink(card, pal.ink), { name: 'Day', align: 'center', face: AN(k), lines: 1, lineH: 1 }); K.tiltTo(dy, cx + cw / 2, cy + ch * 0.56, q, -4);
  const wd = K.tx(c, K.lab(k, 'weekday', 'MONDAY'), cx, cy + ch * 0.84, cw, 3.4 * u, K.ink(card, pal.muted), { name: 'Weekday', align: 'center', role: 'label', lines: 1 }); K.tiltTo(wd, cx + cw / 2, cy + ch * 0.88, q, -4);
  for (const f of [0.28, 0.72]) K.tiltTo(c.rect(0, 0, 2 * u, 6 * u, '#3f3f46', 'Ring', { radius: 1 * u }), cx + cw * f, cy, q, -4);
  const x0 = W * 0.45, M = 5 * u, tw = W - x0 - M;
  if (k.kicker) K.chip(c, k.kicker, x0, M, 3 * u, pal.ink, pal.bg, { name: 'Kicker', upper: true });
  const P = K.punch(c, k.head, x0, M + 8 * u, tw, H * 0.6, { size: 12 * u, color: K.ink(pal.bg, pal.ink), mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, anchor: 'top', gap: 0.5 });
  let y = P.bottom + 3 * u;
  for (const it of (k.items ?? []).slice(0, 3)) {
    if (y > H - 8 * u) break;
    const s = 4.6 * u;
    c.rect(x0, y, s, s, pal.accent, 'Check box', { radius: 0.8 * u });
    c.path(x0 + s * 0.15, y + s * 0.15, s * 0.7, s * 0.7, K.check(s * 0.7, 0.7 * u), K.ink(pal.accent), 'Tick');
    const t = K.tx(c, it, x0 + s + 2 * u, 0, tw - s - 2 * u, 3.8 * u, K.ink(pal.bg, pal.ink), { name: 'Checklist item', lines: 1, weight: 700 });
    K.vc(t, y + s / 2);
    y += s + 1.8 * u;
  }
}

/* 19. Loupe: full photo, slanted title panel, magnifier lens showing a zoomed-in copy of the photo. */
export function p5ThLoupe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const im = c.photoBg(W * 0.3, 0, W * 0.7, H, K.lab(k, 'photo'));
  if (!im) c.rect(W * 0.3, 0, W * 0.7, H, lin(140, pal.accent2, pal.accent), 'Photo fallback');
  const ls = H * 0.56, lx = W * 0.62, ly = H * 0.2, lr = ls * 0.36;
  const lcx = lx + ls * 0.4, lcy = ly + ls * 0.4;
  if (im && im.crop) {
    const z = 2.8, sx = im.crop.w / im.w, sy = im.crop.h / im.h;
    const ccx = im.crop.x + (lcx - im.x) * sx, ccy = im.crop.y + (lcy - im.y) * sy;
    const cw = (2 * lr * sx) / z, chh = (2 * lr * sy) / z;
    const zoom: ImageObj = { ...im, id: c.nid(), name: 'Zoomed photo', x: lcx - lr, y: lcy - lr, w: 2 * lr, h: 2 * lr, crop: { x: Math.round(ccx - cw / 2), y: Math.round(ccy - chh / 2), w: Math.round(cw), h: Math.round(chh) }, mask: { frame: 'circle' } };
    c.add(zoom);
  }
  const [ring, handle] = K.loupeD(ls, 1.8 * u);
  c.path(lx, ly, ls, ls, handle, '#1f1f1f', 'Loupe handle', { shadow: K.soft(c, 0.35, 2) });
  c.path(lx, ly, ls, ls, ring, '#ffffff', 'Loupe ring', { shadow: K.soft(c, 0.35, 2) });
  const pw = W * 0.48;
  c.path(0, 0, pw + 8 * u, H, K.poly([[0, 0], [pw + 8 * u, 0], [pw, H], [0, H]]), pal.bg, 'Title panel');
  const M = 5 * u, ink = K.ink(pal.bg, pal.ink);
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, K.ink(pal.accent), { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, M + 9 * u, pw - M - 3 * u, H - 11 * u, { size: 17 * u, color: ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'kanit', 900), upper: true, gap: 0.2, lineH: 0.95 });
  if (k.sub) K.tx(c, k.sub, M, H - 8.5 * u, pw - M - 4 * u, 3 * u, K.ink(pal.bg, pal.muted), { name: 'Sub', lines: 1 });
}

/* 20. Fan: three fanned photo cards with numbered discs, slanted ribbon, title on the left. */
export function p5ThFan(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  c.circle(W * 0.74, H * 0.52, H * 0.44, withAlpha(pal.accent, 0.14), 'Glow disc');
  const cw = W * 0.26, ch = cw * 0.72, cx = W * 0.74, cy = H * 0.52;
  const hints = K.hints(k);
  [[-14, -11, 3], [0, 0, 0], [14, 11, -3]].forEach(([rot, dx, dy], i) => {
    const x = cx - cw / 2 + dx! * u, y = cy - ch / 2 + dy! * u + (i - 1) * 4 * u;
    c.rect(x - 1 * u, y - 1 * u, cw + 2 * u, ch + 2 * u, '#ffffff', `Card ${i + 1}`, { radius: 1.6 * u, rot: rot!, shadow: K.soft(c, 0.28, 2) });
    K.shot(c, x, y, cw, ch, 'rounded', hints[i] ?? hints[0], { rot: rot!, name: `Step ${i + 1} photo` });
  });
  [[0.56, 0.2], [0.75, 0.1], [0.93, 0.26]].forEach(([fx, fy], i) => {
    const r = 4.2 * u, x = W * fx!, y = H * fy!;
    c.circle(x, y, r, i === 1 ? pal.accent : pal.ink, `Step ${i + 1} disc`, { stroke: { c: '#ffffff', w: 0.6 * u } });
    const t = K.tx(c, String(i + 1), x - r, 0, 2 * r, 4.4 * u, K.ink(i === 1 ? pal.accent : pal.ink), { name: `Step ${i + 1}`, align: 'center', face: AN(k), lines: 1, lineH: 1 });
    K.vc(t, y);
  });
  const rib = K.lab(k, 'ribbon', 'Beginner');
  const rc = pal.accent2;
  c.rect(-6 * u, 5 * u, 38 * u, 7 * u, rc, 'Ribbon', { rot: -8 });
  const rt = K.tx(c, rib, -2 * u, 0, 32 * u, 3.6 * u, K.ink(rc), { name: 'Ribbon text', align: 'center', face: AN(k), lines: 1, upper: true, ls: 0.06 });
  K.vc(rt, 8.5 * u); rt.rot = -8;
  const M = 5 * u, ink = K.ink(pal.bg, pal.ink);
  K.punch(c, k.head, M, 17 * u, W * 0.47, H - 10 * u, { size: 14 * u, color: ink, mark: K.read(pal.accent, [pal.bg, pal.bg2], 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, gap: 0.6 });
  if (k.sub) K.tx(c, k.sub, M, H - 8 * u, W * 0.46, 3 * u, K.ink(pal.bg, pal.muted), { name: 'Sub', lines: 1 });
}
