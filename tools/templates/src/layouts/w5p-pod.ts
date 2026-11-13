/** W5-P podcast covers (3000 × 3000, u = 30 px, min text 67 px). Big, simple, readable as a tiny square. */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';

const { lin, rad, mix, withAlpha } = K;

/* P1. Vinyl: record sliding out of a square sleeve; show title above, host line on the sleeve. */
export function p5PodVinyl(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  const R = 27 * u, vx = 66 * u, vy = 64 * u;
  const [disc, grooves, label] = K.vinylD(2 * R);
  c.path(vx - R, vy - R, 2 * R, 2 * R, disc, '#151515', 'Record', { shadow: K.soft(c, 0.35, 2) });
  c.path(vx - R, vy - R, 2 * R, 2 * R, grooves, withAlpha('#ffffff', 0.12), 'Grooves');
  c.path(vx - R, vy - R, 2 * R, 2 * R, label, pal.accent2, 'Record label');
  const sx = 7 * u, sy = 36 * u, ss = 56 * u;
  c.rect(sx, sy, ss, ss, pal.accent, 'Sleeve', { radius: 1.5 * u, shadow: K.soft(c, 0.3, 2.5) });
  c.path(sx, sy, ss, ss, K.stripesD(ss, ss, 6 * u, 1.6 * u, 1), withAlpha(pal.onAccent, 0.08), 'Sleeve stripes', { mask: { frame: 'rounded' } });
  const on = pal.onAccent;
  c.fitStack((s) => [
    K.tx(c, k.kicker, sx + 5 * u, 0, ss - 10 * u, 3 * u * s, on, { name: 'Kicker', role: 'label', lines: 1 }),
    K.tx(c, k.head, sx + 5 * u, 0, ss - 10 * u, 11 * u * s, on, { name: 'Show title', face: K.hf(k, 'abril-fatface', 400), lines: 3, lineH: 1 }),
  ], { y0: sy + 5 * u, y1: sy + ss * 0.72, gap: (s) => 1.5 * u * s, anchor: 'top' });
  if (k.name) K.tx(c, k.name, sx + 5 * u, sy + ss - 9 * u, ss - 10 * u, 3 * u, on, { name: 'Host', lines: 1, weight: 700 });
  K.punch(c, k.sub ?? '', 7 * u, 7 * u, W - 14 * u, 27 * u, { size: 6.5 * u, color: pal.ink, face: K.hf(k, 'archivo-black', 400), upper: true, anchor: 'middle', name: 'Tagline', maxLines: 2, mark: K.read(pal.accent, pal.bg, 3.1) });
}

/* P2. Giant type: three stacked words fill the square, mic disc, dot grid, host line and format chip. */
export function p5PodType(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 4 * u, 0.35 * u), withAlpha(pal.ink, 0.1), 'Dots');
  const M = 7 * u;
  K.punch(c, k.head, M, M, W - 2 * M, H * 0.7, { size: 30 * u, color: pal.ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'anton', 400), upper: true, anchor: 'top', gap: 0, lineH: 0.92, name: 'Show title' });
  const r = 10 * u, cx = W - M - r, cy = H - M - r;
  c.circle(cx, cy, r, pal.accent, 'Mic disc');
  c.icon(K.lab(k, 'icon', 'lucide:mic'), cx - r * 0.55, cy - r * 0.55, r * 1.1, pal.onAccent, 'Mic icon');
  const y = H - M - 13 * u;
  if (k.kicker) K.chip(c, k.kicker, M, y, 3 * u, pal.ink, K.ink(pal.ink), { name: 'Format', upper: true });
  if (k.name) K.tx(c, k.name, M, y + 7 * u, cx - r - M - 3 * u, 3.4 * u, pal.muted, { name: 'Host', lines: 1, weight: 700 });
}

/* P3. Signal: dark field, glowing mic disc with broadcast arcs, title below. */
export function p5PodSignal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const base = pal.dark ? pal.bg : mix(pal.accent, '#000000', 0.6);
  c.bg(rad(0.5, 0.36, 0.7, mix(base, pal.accent, 0.35), base));
  const cx = W / 2, cy = H * 0.38, r = 11 * u;
  c.path(0, 0, W, H, K.signalD(cx, cy, r + 5 * u, 6 * u, 1.6 * u, 4), withAlpha(pal.accent2, 0.85), 'Signal arcs');
  c.circle(cx, cy, r, pal.accent, 'Mic disc', { shadow: { c: pal.accent, x: 0, y: 0, blur: 4 * u } });
  c.icon(K.lab(k, 'icon', 'lucide:mic'), cx - r * 0.55, cy - r * 0.55, r * 1.1, pal.onAccent, 'Mic icon');
  const M = 8 * u;
  if (k.kicker) K.chip(c, k.kicker, W / 2, 6 * u, 3 * u, withAlpha('#ffffff', 0.14), '#ffffff', { name: 'Kicker', upper: true, anchor: 'center' });
  c.fitStack((s) => [
    K.tx(c, k.head, M, 0, W - 2 * M, 12 * u * s, '#ffffff', { name: 'Show title', face: K.hf(k, 'exo-2', 900), align: 'center', lines: 2, lineH: 1, upper: true, mark: K.read(pal.accent2, base, 3.1) }),
    k.name ? K.tx(c, k.name, M, 0, W - 2 * M, Math.max(3.4 * u * s, c.minFont), '#e5e7eb', { name: 'Host', align: 'center', lines: 1 }) : null,
  ], { y0: H * 0.66, y1: H - 7 * u, gap: (s) => 2 * u * s, anchor: 'middle' });
}

/* P4. Duo: two overlapping round drop-in frames for the hosts, title band, episode-style chip. */
export function p5PodDuo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H * 0.62, K.stripesD(W, H * 0.62, 7 * u, 2.5 * u, 1), withAlpha(pal.onAccent, 0.07), 'Stripes');
  const r = 21 * u, cy = H * 0.36;
  K.person(c, W * 0.37 - r, cy - r, 2 * r, 2 * r, 'circle', { name: 'Host 1 photo frame', stroke: { c: pal.onAccent, w: 1 * u } });
  K.person(c, W * 0.63 - r, cy - r, 2 * r, 2 * r, 'circle', { name: 'Host 2 photo frame', stroke: { c: pal.onAccent, w: 1 * u } });
  const by = H * 0.66;
  c.rect(0, by, W, H - by, pal.ink, 'Title band');
  const ink = K.ink(pal.ink);
  if (k.kicker) K.chip(c, k.kicker, W / 2, by - 3.5 * u, 3.2 * u, pal.accent2, K.ink(pal.accent2), { name: 'Kicker', upper: true, anchor: 'center' });
  c.fitStack((s) => [
    K.tx(c, k.head, 7 * u, 0, W - 14 * u, 11 * u * s, ink, { name: 'Show title', face: K.hf(k, 'titan-one', 400), align: 'center', lines: 2, lineH: 1, mark: K.read(pal.accent2, pal.ink, 3.1) }),
    k.name ? K.tx(c, k.name, 7 * u, 0, W - 14 * u, Math.max(3.2 * u * s, c.minFont), K.ink(pal.ink, mix(ink, pal.ink, 0.2)), { name: 'Hosts', align: 'center', lines: 1 }) : null,
  ], { y0: by + 5 * u, y1: H - 5 * u, gap: (s) => 1.6 * u * s, anchor: 'middle' });
}

/* P5. Cassette: tilted tape with the show name on its label, tagline strip underneath. */
export function p5PodCassette(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, H * 0.7, W, H * 0.3, K.bandD(W, H * 0.3, 2.4 * u, 1.5), pal.accent2, 'Wave');
  const cw = 80 * u, ch = cw * 0.63, cx = (W - cw) / 2, cy = H * 0.12;
  const shell = pal.dark ? '#f2f2f2' : '#1c1c1c';
  const [body, reels, lab] = K.cassetteD(cw, ch);
  c.path(cx, cy, cw, ch, body, shell, 'Cassette', { rot: -6, shadow: K.soft(c, 0.35, 2.5, 1.5) });
  c.path(cx, cy, cw, ch, reels, pal.accent, 'Reels', { rot: -6 });
  const lb = pal.accent;
  const q: K.Pt = [cx + cw / 2, cy + ch / 2];
  K.tiltTo(c.rect(0, 0, lab.w, lab.h, lb, 'Tape label', { radius: 1 * u }), cx + lab.x + lab.w / 2, cy + lab.y + lab.h / 2, q, -6);
  const on = pal.onAccent;
  const kk = k.kicker ? K.tx(c, k.kicker, 0, 0, lab.w - 8 * u, 2.4 * u, on, { name: 'Side', role: 'label', lines: 1 }) : undefined;
  if (kk) K.tiltTo(kk, cx + lab.x + lab.w / 2, cy + lab.y + 2 * u + kk.h / 2, q, -6);
  const top = kk ? lab.y + 3 * u + kk.h : lab.y + 2 * u;
  const t = K.tx(c, k.head, 0, 0, lab.w - 8 * u, 9 * u, on, { name: 'Show title', face: K.hf(k, 'permanent-marker', 400), align: 'center', lines: 2, lineH: 1, });
  K.tiltTo(t, cx + lab.x + lab.w / 2, cy + top + (lab.y + lab.h - top) / 2, q, -6);
  const M = 8 * u;
  c.fitStack((s) => [
    K.tx(c, k.sub, M, 0, W - 2 * M, 5.5 * u * s, K.ink(pal.accent2, pal.ink), { name: 'Tagline', face: K.hf(k, 'archivo-black', 400), align: 'center', lines: 2, lineH: 1.1, upper: true }),
    k.name ? K.tx(c, k.name, M, 0, W - 2 * M, Math.max(3 * u * s, c.minFont), K.ink(pal.accent2, pal.ink), { name: 'Host', align: 'center', lines: 1 }) : null,
  ], { y0: H * 0.76, y1: H - 5 * u, gap: (s) => 1.4 * u * s, anchor: 'middle' });
}
