/**
 * W5-D logo animations (16:9 1920 x 1080 and square 500 x 500). Each layout builds an original mark from simple geometry
 * (no real brand), animates the mark first, then the wordmark and tagline. Copy: head = brand name, sub = tagline,
 * labels.mono = monogram (default: initials), icon = mark icon, labels.est = small line.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, done, lab, on, T, col, hface, mix, alpha, radial, grad, ringD, dashRing, rays, seal, initials, scan, shieldD, ribbonD,
  dotRing, arcD, quarter, letters, allow, mono, vc, pp, rrect, hexD, sparkles, dots,
} from './w5d-kit.ts';

/** Geometry shared by the logo layouts: square side S, unit u, wide flag, centre. */
const g = (c: Ctx) => ({ S: Math.min(c.W, c.H), wide: c.W > c.H * 1.3, cx: c.W / 2, cy: c.H / 2 });

/** Wordmark + tagline stack (centre or left aligned) in [y0, y1]. */
function words(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, align: 'left' | 'center', o: { size?: number; delay?: number; enter?: string; ink?: string; sub?: string } = {}) {
  const { pal } = c;
  const S = Math.min(c.W, c.H), u = S / 100;
  const ink = o.ink ?? pal.ink;
  const res = col(c, x, w, y0, y1, [
    { s: k.head, size: (o.size ?? (c.W > c.H * 1.3 ? 15 : 11)) * u, color: ink, face: hface(c, k), name: 'Wordmark', lines: 2, align },
    { s: k.sub, size: (c.W > c.H * 1.3 ? 4.2 : 3.6) * u, color: o.sub ?? on(pal.muted, c.page.bg.t === 'solid' ? c.page.bg.c : pal.bg), role: 'label', name: 'Tagline', lines: 2, align, gap: 1.6 },
  ], { align, anchor: align === 'left' ? 'middle' : 'top' });
  const d = o.delay ?? 1100;
  an(res.o.Wordmark, E(o.enter ?? 'rise', d, 700));
  an(res.o.Tagline, E('fade', d + 400));
  return res;
}
const monoOf = (k: Copy) => lab(k, 'mono') || initials(k.head) || 'A';
const bgOf = (c: Ctx) => (c.page.bg.t === 'solid' ? c.page.bg.c : c.pal.bg);

/** Three arcs spin in around a monogram disc; wordmark rises below (or beside on 16:9). */
export function d5LogoRing(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx, cy } = g(c);
  const u = S / 100;
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.45, 0.8));
  const D = S * (wide ? 0.56 : 0.4);
  const mx = wide ? W * 0.33 : cx, my = wide ? cy : H * 0.36;
  const arcs: [number, number, string][] = [[-1.4, 0.6, pal.accent], [0.9, 2.6, pal.accent2], [2.9, 4.6, pal.deco]];
  arcs.forEach(([a0, a1, col0], i) => an(c.path(mx - D / 2, my - D / 2, D, D, arcD(D, 2.2 * u, a0, a1), col0, `Arc ${i + 1}`), E('pop', i * 150, 600), LP('spin', 12000 + i * 3000)));
  const Dd = D * 0.66;
  an(c.circle(mx, my, Dd / 2, pal.accent, 'Mark disc'), E('pop', 450, 600));
  an(mono(c, monoOf(k), mx - Dd / 2, my - Dd / 2, Dd, Dd, Dd * 0.42, pal.onAccent, hface(c, k), 'Monogram'), E('pop', 650));
  if (wide) words(c, k, W * 0.52, W * 0.42, H * 0.2, H * 0.8, 'left');
  else words(c, k, 6 * u, S - 12 * u, my + D / 2 + 6 * u, H - 5 * u, 'center', { size: 10 });
  done(c, 5000);
}

/** Wordmark letters drop in one by one, an underline wipes and a small icon hops above. */
export function d5LogoLetters(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx } = g(c);
  const u = S / 100;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, Math.round(W / (6 * u)), Math.round(H / (6 * u)), 0.18 * u), alpha(pal.deco, 0.8), 'Dot grid'), E('fade', 0));
  const name = k.head ?? '';
  const size = (wide ? 22 : 15) * u;
  const L = letters(c, name, cx, H * 0.42, size, pal.ink, hface(c, k), { track: 0.02, maxW: W - 12 * u, name: 'Letter' });
  L.list.forEach((t) => { t.y = H * 0.5 - L.h / 2; });
  allow(c, L.list);
  L.list.forEach((t, i) => an(t, E('drop', 300 + i * Math.min(110, 900 / L.list.length), 500)));
  const ly = H * 0.5 + L.h / 2 + 2 * u;
  an(c.rect(L.x0, ly, L.w, 1.2 * u, pal.accent, 'Underline', { radius: 0.6 * u }), E('wipe', 1300, 600));
  const is = 9 * u;
  an(c.icon(k.icon ?? 'lucide:sparkles', cx - is / 2, H * 0.5 - L.h / 2 - is - 3 * u, is, on(pal.accent, pal.bg, 3), 'Icon'), E('pop', 1500), LP('hop', 2400));
  if (k.sub) an(T(c, k.sub, 6 * u, ly + 4 * u, W - 12 * u, 3.6 * u, on(pal.muted, pal.bg), { name: 'Tagline', role: 'label', lines: 1, align: 'center' }), E('fade', 1800));
  done(c, 5000);
}

/** Two halves of a rounded tile slide together, the icon pops on top, wordmark pans in beside / below. */
export function d5LogoSplit(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx, cy } = g(c);
  const u = S / 100;
  c.bg(pal.dark ? pal.bg : grad(160, pal.bg, pal.bg2));
  const D = S * (wide ? 0.5 : 0.38);
  const mx = wide ? W * 0.3 : cx, my = wide ? cy : H * 0.36;
  const r = D * 0.24;
  an(c.path(mx - D / 2, my - D / 2, D / 2, D, pp([[r, 0], [D / 2, 0], [D / 2, D], [r, D], [0, D - r], [0, r]]), pal.accent, 'Left half'), E('pan', 0, 700));
  an(c.path(mx, my - D / 2, D / 2, D, pp([[0, 0], [D / 2 - r, 0], [D / 2, r], [D / 2, D - r], [D / 2 - r, D], [0, D]]), pal.accent2, 'Right half'), E('pan-right', 0, 700));
  an(c.icon(k.icon ?? 'lucide:leaf', mx - D * 0.28, my - D * 0.28, D * 0.56, on(pal.onAccent, [pal.accent, pal.accent2], 3), 'Icon'), E('pop', 750, 600), LP('breathe', 3000));
  if (wide) words(c, k, W * 0.47, W * 0.47, H * 0.2, H * 0.8, 'left', { enter: 'pan-right' });
  else words(c, k, 6 * u, S - 12 * u, my + D / 2 + 6 * u, H - 5 * u, 'center', { size: 10, enter: 'rise' });
  done(c, 5000);
}

/** Sun-ray burst spins behind a seal badge that stomps in with the name inside; tagline below. */
export function d5LogoBurst(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx } = g(c);
  const u = S / 100;
  c.bg(pal.bg);
  const D = S * (wide ? 0.62 : 0.66);
  const my = wide ? H * 0.46 : H * 0.44;
  const R = D * 1.5;
  an(c.path(cx - R / 2, my - R / 2, R, R, rays(R, 24, 0.45), alpha(pal.accent2, 0.35), 'Rays'), E('fade', 0, 800), LP('spin', 40000));
  an(c.path(cx - D / 2, my - D / 2, D, D, seal(D, 26, 0.9), pal.accent, 'Seal'), E('stomp', 300, 550));
  const ri = D * 0.8;
  an(c.path(cx - ri / 2, my - ri / 2, ri, ri, dashRing(ri, 0.5 * u, 60, 0.5), alpha(pal.onAccent, 0.7), 'Inner ring'), E('fade', 700), LP('spin', 20000));
  const inner = col(c, cx - D * 0.32, D * 0.64, my - D * 0.3, my + D * 0.3, [
    { s: lab(k, 'est'), size: 3 * u, color: pal.onAccent, role: 'label', name: 'Est line', lines: 1, align: 'center' },
    { s: k.head, size: 9 * u, color: pal.onAccent, face: hface(c, k), name: 'Wordmark', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(inner.o['Est line'], E('fade', 900));
  an(inner.o.Wordmark, E('pop', 750, 600));
  if (k.sub) an(T(c, k.sub, 5 * u, my + D / 2 + 4 * u, W - 10 * u, 3.6 * u, on(pal.ink, pal.bg), { name: 'Tagline', role: 'label', lines: 1, align: 'center' }), E('rise', 1300));
  done(c, 5000);
}

/** Three bars rise into a stepped mark, a dot pops on top; wordmark beside / below. */
export function d5LogoBlocks(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx, cy } = g(c);
  const u = S / 100;
  c.bg(pal.bg);
  const D = S * (wide ? 0.5 : 0.36);
  const mx = wide ? W * 0.3 : cx, my = wide ? cy : H * 0.36;
  const bw = D * 0.26, gap = D * 0.11, base = my + D / 2;
  const hs = [0.45, 0.72, 1];
  const cols = [pal.accent2, mix(pal.accent, pal.accent2, 0.5), pal.accent];
  hs.forEach((h, i) => an(c.rect(mx - D / 2 + i * (bw + gap), base - D * h * 0.82, bw, D * h * 0.82, cols[i]!, `Bar ${i + 1}`, { radius: bw * 0.3 }), E('rise', 150 + i * 160, 600)));
  an(c.circle(mx - D / 2 + 2 * (bw + gap) + bw / 2, base - D * 0.82 - bw * 0.85, bw * 0.45, pal.ink, 'Dot'), E('drop', 800, 600), LP('hop', 2400));
  if (wide) words(c, k, W * 0.47, W * 0.47, H * 0.2, H * 0.8, 'left');
  else words(c, k, 6 * u, S - 12 * u, base + 6 * u, H - 5 * u, 'center', { size: 10 });
  done(c, 5000);
}

/** Glitch reveal: scanlines, two colour-shifted copies of the wordmark settle under the main one (neon flicker). */
export function d5LogoGlitch(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide } = g(c);
  const u = S / 100;
  const bg = pal.dark ? pal.bg : '#0f0f14';
  c.bg(bg);
  an(c.path(0, 0, W, H, scan(W, H, 1.2 * u, Math.max(1, 0.25 * u)), alpha('#ffffff', 0.05), 'Scanlines'), E('fade', 0));
  const size = (wide ? 20 : 14) * u, x = 6 * u, w = W - 12 * u;
  const main = T(c, k.head, x, 0, w, size, '#ffffff', { name: 'Wordmark', face: hface(c, k), lines: 2, align: 'center' });
  vc(main, H * 0.47);
  const off = Math.max(2, 0.8 * u);
  const a = T(c, k.head, x - off, main.y - off * 0.5, w, main.size / (hface(c, k).scale ?? 1), pal.accent, { name: 'Shift copy 1', face: hface(c, k), lines: 2, align: 'center', extra: { opacity: 0.8 } });
  const b = T(c, k.head, x + off, main.y + off * 0.5, w, main.size / (hface(c, k).scale ?? 1), pal.accent2, { name: 'Shift copy 2', face: hface(c, k), lines: 2, align: 'center', extra: { opacity: 0.8 } });
  a.size = main.size; b.size = main.size; a.h = main.h; b.h = main.h;
  c.front(main);
  allow(c, [a, b, main]);
  an(a, E('pan', 100, 500));
  an(b, E('pan-right', 100, 500));
  an(main, E('neon', 500, 900), LP('neon', 3200));
  if (k.sub) an(T(c, k.sub, x, main.y + main.h + 4 * u, w, 3.6 * u, on(mix(bg, '#ffffff', 0.7), bg), { name: 'Tagline', role: 'label', lines: 1, align: 'center' }), E('typewriter', 1400, 800));
  done(c, 5000);
}

/** Emblem: shield with an icon drops in, a ribbon with the name unfurls (wipe), est. line fades. */
export function d5LogoShield(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx } = g(c);
  const u = S / 100;
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.4, 0.8));
  const sw = S * (wide ? 0.46 : 0.44), sh = sw * 1.15;
  const sy = wide ? H * 0.1 : H * 0.08;
  an(c.path(cx - sw / 2 - 1.5 * u, sy - 1.5 * u, sw + 3 * u, sh + 3 * u, shieldD(sw + 3 * u, sh + 3 * u), pal.accent2, 'Shield rim'), E('drop', 0, 700));
  an(c.path(cx - sw / 2, sy, sw, sh, shieldD(sw, sh), pal.accent, 'Shield'), E('drop', 150, 700));
  an(c.icon(k.icon ?? 'lucide:mountain', cx - sw * 0.27, sy + sh * 0.2, sw * 0.54, pal.onAccent, 'Icon'), E('pop', 750));
  const rw = Math.min(W - 10 * u, sw * (wide ? 2.6 : 2)), rh = rw * 0.2, ry = sy + sh * 0.82;
  const rib = c.path(cx - rw / 2, ry, rw, rh, ribbonD(rw, rh), pal.dark ? mix(pal.surface, '#ffffff', 0.1) : pal.ink, 'Ribbon');
  an(rib, E('wipe', 1000, 700));
  const ribCol = pal.dark ? mix(pal.surface, '#ffffff', 0.1) : pal.ink;
  const nt = T(c, k.head, cx - rw * 0.36, 0, rw * 0.72, rh * 0.42, on('#ffffff', ribCol), { name: 'Wordmark', face: hface(c, k), lines: 1, align: 'center' });
  vc(nt, ry + rh * 0.39);
  an(nt, E('fade', 1350));
  const est = lab(k, 'est') || k.sub;
  if (est) an(T(c, est, 5 * u, ry + rh + 3 * u, W - 10 * u, 3.4 * u, on(pal.ink, [pal.bg, pal.bg2]), { name: 'Est line', role: 'label', lines: 1, align: 'center' }), E('rise', 1600));
  done(c, 5000);
}

/** Dot ring spins, a hexagon pops with the monogram, wordmark wipes in. */
export function d5LogoDots(c: Ctx, k: Copy) {
  const { W, H, pal, r } = c;
  const { S, wide, cx, cy } = g(c);
  const u = S / 100;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, sparkles(W, H, r, 10, 1 * u, 2.4 * u), alpha(pal.accent2, 0.6), 'Sparkles'), E('fade', 0), LP('breathe', 3000));
  const D = S * (wide ? 0.56 : 0.44);
  const mx = wide ? W * 0.31 : cx, my = wide ? cy : H * 0.37;
  an(c.path(mx - D / 2, my - D / 2, D, D, dotRing(D, 24, 1.1 * u), pal.accent, 'Dot ring'), E('fade', 200, 600), LP('spin', 14000));
  an(c.path(mx - D * 0.4, my - D * 0.4, D * 0.8, D * 0.8, dotRing(D * 0.8, 16, 0.7 * u), pal.deco, 'Inner dots'), E('fade', 350, 600), LP('spin', 20000));
  const hx = D * 0.58;
  an(c.path(mx - hx / 2, my - hx / 2, hx, hx, hexD(hx), pal.accent, 'Hexagon'), E('pop', 600, 600));
  an(mono(c, monoOf(k), mx - hx / 2, my - hx / 2, hx, hx, hx * 0.38, pal.onAccent, hface(c, k), 'Monogram'), E('pop', 800));
  if (wide) words(c, k, W * 0.52, W * 0.42, H * 0.2, H * 0.8, 'left', { enter: 'wipe' });
  else words(c, k, 6 * u, S - 12 * u, my + D / 2 + 5 * u, H - 5 * u, 'center', { size: 10, enter: 'wipe' });
  done(c, 5000);
}

/** Minimal line reveal: a hairline wipes across, the wordmark rises above it, the tagline drops below; end diamonds pop. */
export function d5LogoLine(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, cx, cy } = g(c);
  const u = S / 100;
  c.bg(pal.bg);
  const lw = Math.min(W - 16 * u, S * 1.4);
  an(c.rect(cx - lw / 2, cy - 0.2 * u, lw, 0.4 * u, pal.ink, 'Hairline'), E('wipe', 100, 900));
  const dd = 2.4 * u;
  [cx - lw / 2 - dd, cx + lw / 2].forEach((x, i) => an(c.path(x, cy - dd / 2, dd, dd, pp([[dd / 2, 0], [dd, dd / 2], [dd / 2, dd], [0, dd / 2]]), pal.accent, `Diamond ${i + 1}`), E('pop', 900 + i * 100)));
  const nt = T(c, k.head, cx - lw / 2, 0, lw, (g(c).wide ? 17 : 13) * u, pal.ink, { name: 'Wordmark', face: hface(c, k), lines: 1, align: 'center' });
  nt.y = cy - 3 * u - nt.h;
  an(nt, E('rise', 600, 800));
  if (k.sub) an(T(c, k.sub, cx - lw / 2, cy + 3 * u, lw, 3.6 * u, on(pal.accent, pal.bg, 4.6), { name: 'Tagline', role: 'label', lines: 1, align: 'center' }), E('drop', 1100, 700));
  done(c, 5000);
}

/** Four quarter-disc tiles pop clockwise into a blossom mark; wordmark beside / below. */
export function d5LogoTile(c: Ctx, k: Copy) {
  const { W, H, pal } = c;
  const { S, wide, cx, cy } = g(c);
  const u = S / 100;
  c.bg(pal.dark ? pal.bg : grad(135, pal.bg, pal.bg2));
  const D = S * (wide ? 0.5 : 0.38);
  const mx = wide ? W * 0.3 : cx, my = wide ? cy : H * 0.36;
  const t = D / 2 - 0.8 * u;
  const cols = [pal.accent, pal.accent2, pal.accent, pal.deco];
  // tile i sits in quadrant i (tl, tr, br, bl); its arc faces outward so the four make a blossom
  const pos: [number, number, number][] = [[mx - D / 2, my - D / 2, 2], [mx + 0.8 * u, my - D / 2, 1], [mx + 0.8 * u, my + 0.8 * u, 0], [mx - D / 2, my + 0.8 * u, 3]];
  pos.forEach(([x, y, corner], i) => an(c.path(x, y, t, t, quarter(t, corner), cols[i]!, `Tile ${i + 1}`), E('pop', 150 + i * 160, 500)));
  an(c.circle(mx, my, D * 0.09, pal.ink, 'Centre dot'), E('pop', 900), LP('pulse', 2000));
  if (wide) words(c, k, W * 0.47, W * 0.47, H * 0.2, H * 0.8, 'left');
  else words(c, k, 6 * u, S - 12 * u, my + D / 2 + 6 * u, H - 5 * u, 'center', { size: 10 });
  done(c, 5000);
}

export type _O = Obj;
void bgOf; void ringD; void rrect;
