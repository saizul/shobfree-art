/**
 * W5-G album covers (3000 x 3000, fictional artists): Swiss grid, retro sun, duotone photo, echo type, Bauhaus tiles,
 * topographic contours, paper collage, script on soft light, lo-fi night window. Static.
 * Copy: name (artist), head (album title), kicker (format, e.g. "EP"), date (year), items (tracks), labels (photo, hf, bg, a).
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, F, hf, mix, withAlpha, contrast, rr, poly, twinkle, tapeD, dots, rings,
  line1, pick, ink, frame, blob, ridge, contours, quarterD, halfD, slicedSun, plantD, windowD, scatter, type Pt,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };
/** Colour overrides: labels.bg / labels.a (hex) else palette. */
const colours = (c: Ctx, k: Copy) => ({ bg: k.labels?.bg ?? c.pal.bg, a: k.labels?.a ?? c.pal.accent, b: k.labels?.b ?? c.pal.accent2 });

/* 1. Swiss grid — seeded squares on a 4 x 4 grid, lower-case title, track column */
export function a5Swiss(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const { bg, a, b } = colours(c, k);
  c.bg(bg);
  const fg = ink(c, bg);
  const M = 7 * u, G = 4, cell = (W - 2 * M) / G;
  const filled = new Set<number>();
  while (filled.size < 6) filled.add(Math.floor(c.r() * 12));
  for (let i = 0; i < 12; i++) {
    const x = M + (i % G) * cell, y = M + Math.floor(i / G) * cell;
    if (filled.has(i)) {
      const col = [a, b, fg][i % 3]!;
      const kind = Math.floor(c.r() * 3);
      if (kind === 0) c.rect(x, y, cell, cell, col, 'Grid square');
      else if (kind === 1) c.circle(x + cell / 2, y + cell / 2, cell / 2, col, 'Grid circle');
      else c.path(x, y, cell, cell, quarterD(cell, (['tl', 'tr', 'bl', 'br'] as const)[Math.floor(c.r() * 4)]!), col, 'Grid quarter');
    }
  }
  let gl = '';
  for (let i = 0; i <= G; i++) gl += rr(M + i * cell - 0.1 * u, M, 0.2 * u, cell * 3, 0) + (i < 4 ? rr(M, M + i * cell - 0.1 * u, W - 2 * M, 0.2 * u, 0) : '');
  c.path(0, 0, W, H, gl, withAlpha(fg, 0.25), 'Grid lines');
  const yT = M + 3 * cell + 3 * u;
  const t = T(c, (k.head ?? '').toLowerCase(), { x: M, y: yT, w: cell * 2.55, size: 11 * u, name: 'Album title', face: hf(c, k.labels?.hf, 'inter'), color: fg, maxLines: 2, maxH: H - M - yT - 6 * u });
  line1(c, k.name, M, t.y + t.h + 2 * u, cell * 2.6, 3.2, fg, 'Artist', { face: lab(c) });
  const tracks = (k.items ?? []).slice(0, 4).map((s, i) => `${String(i + 1).padStart(2, '0')} ${s}`).join('\n');
  if (tracks) T(c, tracks, { x: M + 2.65 * cell, y: yT + 1 * u, w: cell * 1.35, size: 2.4 * u, name: 'Track list', color: pick(bg, [c.pal.muted, fg]), maxLines: 9, maxH: H - M - yT - 2 * u, face: F('ibm-plex-mono', 500, { lineH: 1.45 }) });
  line1(c, [k.kicker, k.date].filter(Boolean).join(' · '), M, 2.2 * u, W - 2 * M, 2.4, fg, 'Release line', { face: lab(c), align: 'right' });
}

/* 2. Retro sun — sliced sun over a perspective grid floor, glowing chrome title */
export function a5Sun(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const top = k.labels?.bg ?? '#1a0b3b', mid = k.labels?.b ?? '#5b1d6e';
  const a = k.labels?.a ?? pal.accent2;
  c.bg(lin(180, top, mid, mix(mid, a, 0.4)));
  c.path(0, 0, W, H * 0.6, scatter(W, H * 0.45, 70, 0.15 * u, 0.4 * u, c.r), withAlpha('#ffffff', 0.7), 'Stars');
  const D = W * 0.56, hz = H * 0.62;
  c.path(W / 2 - D / 2, hz - D * 0.78, D, D, slicedSun(D, 7), lin(180, '#ffe36e', a, mix(a, '#ff2d75', 0.6)), 'Sun', { shadow: { c: withAlpha(a, 0.6), x: 0, y: 0, blur: 10 * u } });
  c.rect(0, hz, W, H - hz, lin(180, mix(top, '#000000', 0.3), top), 'Floor');
  const gc = withAlpha(mix(a, '#ff4fd8', 0.5), 0.75);
  let g = '';
  for (let i = -10; i <= 10; i++) { const xb = W / 2 + i * W * 0.12; g += poly([[W / 2 + i * 0.6 * u - 0.12 * u, hz], [W / 2 + i * 0.6 * u + 0.12 * u, hz], [xb + 0.35 * u, H], [xb - 0.35 * u, H]]); }
  for (let j = 1; j < 9; j++) { const y = hz + (H - hz) * Math.pow(j / 9, 1.8); g += rr(0, y - 0.15 * u * (1 + j * 0.2), W, 0.3 * u * (1 + j * 0.2), 0); }
  c.path(0, 0, W, H, g, gc, 'Grid floor');
  c.path(0, hz - 1.2 * u, W, H * 0.12, ridge(W, H * 0.12, c.r, 7, 0.2), mix(top, '#000000', 0.45), 'Mountains');
  c.rect(0, hz - 0.2 * u, W, 0.4 * u, withAlpha('#ffd6f5', 0.8), 'Horizon');
  const ti = T(c, k.head, { x: 6 * u, y: H * 0.68, w: W - 12 * u, size: 10 * u, name: 'Album title', face: hf(c, k.labels?.hf, 'monoton'), color: '#fff3fb', align: 'center', maxLines: 2, extra: { glow: { c: '#ff4fd8', blur: 2.5 * u } } });
  line1(c, k.name, 6 * u, ti.y + ti.h + 3 * u, W - 12 * u, 3.6, '#ffffff', 'Artist', { face: F('orbitron', 700, { lineH: 1.2, ls: 0.2 }), align: 'center' });
  line1(c, k.kicker, 6 * u, 5 * u, W - 12 * u, 2.6, '#ffffff', 'Format', { face: lab(c), align: 'center' });
}

/* 3. Duotone photo — tinted full-bleed photo, thin inset frame, title plate in a corner */
export function a5Duotone(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = k.labels?.a ?? pal.accent, dark = k.labels?.bg ?? (pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.3));
  c.bg(dark);
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (p) (p as { filters?: object }).filters = { grayscale: true, contrast: 0.25 };
  else frame(c, 0, 0, W, H, 'rect', 'none', { name: 'Background frame' });
  c.rect(0, 0, W, H, a, 'Colour tint', { opacity: 0.55, blend: 'multiply' });
  c.rect(0, 0, W, H, lin(180, withAlpha(dark, 0), withAlpha(dark, 0.6)), 'Shade');
  const M = 5 * u;
  c.rect(M, M, W - 2 * M, H - 2 * M, { t: 'none' }, 'Inset frame', { stroke: { c: withAlpha('#ffffff', 0.85), w: 0.35 * u } });
  const corner = k.labels?.corner ?? 'bl';
  const pw = W * 0.5, px = corner === 'br' ? W - M - pw - 3 * u : M + 3 * u;
  const t = T(c, k.head, { x: px + 3 * u, y: 0, w: pw - 6 * u, size: 7 * u, name: 'Album title', face: hf(c, k.labels?.hf, 'bodoni'), color: '#ffffff', maxLines: 3 });
  const n = T(c, k.name, { x: px + 3 * u, y: 0, w: pw - 6 * u, size: 2.8 * u, name: 'Artist', face: lab(c), color: '#ffffff', maxLines: 1 });
  const ph = t.h + n.h + 9 * u, py = H - M - 3 * u - ph;
  c.rect(px, py, pw, ph, withAlpha('#000000', 0.55), 'Title plate');
  t.y = Math.round(py + 3.5 * u); n.y = Math.round(t.y + t.h + 2 * u);
  c.front(t); c.front(n);
  line1(c, [k.kicker, k.date].filter(Boolean).join('  /  '), M + 3 * u, M + 3 * u, W - 2 * M - 6 * u, 2.4, '#ffffff', 'Release line', { face: lab(c), align: corner === 'br' ? 'left' : 'right' });
  const rl = c.page.objects[c.page.objects.length - 1]; if (rl?.type === 'text') { rl.bgBox = { c: withAlpha('#000000', 0.5), pad: 0.8 * u, radius: 0.4 * u }; c.hug(rl, 2); }
  void pal;
}

/* 4. Echo type — the title repeated in outline down the cover, one copy solid */
export function a5Echo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a } = colours(c, k);
  c.bg(bg);
  const fg = ink(c, bg);
  const face = hf(c, k.labels?.hf, 'anton');
  const M = 5 * u;
  const probe = T(c, k.head, { x: M, y: 0, w: W - 2 * M, size: 16 * u, name: 'Probe', face, color: fg, align: 'center', maxLines: 1 });
  const lh = probe.h; c.drop(probe);
  const n = Math.max(3, Math.min(9, Math.floor((H - 2 * M) / (lh * 0.95))));
  const solid = Math.floor(n / 2);
  const y0 = (H - n * lh * 0.95) / 2;
  for (let i = 0; i < n; i++) {
    const t = T(c, k.head, { x: M, y: y0 + i * lh * 0.95, w: W - 2 * M, size: 16 * u, name: i === solid ? 'Album title' : `Echo ${i + 1}`, face, color: i === solid ? a : fg, align: 'center', maxLines: 1, ...(i === solid ? {} : { extra: { hollow: true, stroke: { c: withAlpha(fg, 0.3 + 0.6 * (1 - Math.abs(i - solid) / n)), w: 0.25 * u } } }) });
    c.overlapOk.add(t.id);
  }
  if (contrast(a, bg) < 3) c.page.objects.forEach((o) => { if (o.name === 'Album title' && o.type === 'text') o.fill = { t: 'solid', c: fg }; });
  const nb = T(c, k.name, { x: M, y: H - M - 4 * u, w: W - 2 * M, size: 3 * u, name: 'Artist', face: lab(c), color: fg, align: 'center', maxLines: 1, extra: { bgBox: { c: bg, pad: 1.2 * u, radius: 0 } } });
  c.overlapOk.add(nb.id);
  const kb = T(c, k.kicker, { x: M, y: M + 1 * u, w: W - 2 * M, size: 2.6 * u, name: 'Format', face: lab(c), color: fg, align: 'center', maxLines: 1, extra: { bgBox: { c: bg, pad: 1.2 * u, radius: 0 } } });
  c.overlapOk.add(kb.id);
  void pal;
}

/* 5. Bauhaus tiles — 3 x 3 primitive tiles in three colours, title band */
export function a5Bauhaus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = colours(c, k);
  const third = k.labels?.c ?? (pal.dark ? '#f2e8d5' : pal.ink);
  c.bg(bg);
  const N = 3, band = H * 0.2, s = W / N, th = (H - band) / N;
  const cols = [a, b, third, bg];
  for (let i = 0; i < N * N; i++) {
    const x = (i % N) * s, y = Math.floor(i / N) * th;
    const back = cols[Math.floor(c.r() * 3)]!;
    let fore = cols[Math.floor(c.r() * 4)]!; if (fore === back) fore = bg === back ? a : bg;
    c.rect(x, y, s, th, back, `Tile ${i + 1}`);
    const kind = Math.floor(c.r() * 5);
    if (kind === 0) c.circle(x + s / 2, y + th / 2, Math.min(s, th) * 0.38, fore, `Tile ${i + 1} circle`);
    else if (kind === 1) c.path(x, y, s, th, quarterD(Math.min(s, th), (['tl', 'tr', 'bl', 'br'] as const)[i % 4]!), fore, `Tile ${i + 1} quarter`);
    else if (kind === 2) c.path(x, y + th / 2, s, th / 2, halfD(s, th / 2, i % 2 === 0), fore, `Tile ${i + 1} half`);
    else if (kind === 3) { let d = ''; for (let j = 0; j < 4; j++) d += rr(x + s * (0.12 + j * 0.2), y + th * 0.12, s * 0.1, th * 0.76, 0); c.path(0, 0, W, H, d, fore, `Tile ${i + 1} bars`); }
    else c.path(x + s * 0.15, y + th * 0.15, s * 0.7, th * 0.7, poly([[0, th * 0.7], [s * 0.35, 0], [s * 0.7, th * 0.7]]), fore, `Tile ${i + 1} triangle`);
  }
  const bb = pal.dark ? pal.bg : '#151515';
  c.rect(0, H - band, W, band, bb, 'Title band');
  const t = T(c, k.head, { x: 5 * u, y: H - band + 3.5 * u, w: W * 0.66, size: 7 * u, name: 'Album title', face: hf(c, k.labels?.hf, 'archivo'), color: '#ffffff', maxLines: 2, maxH: band - 7 * u });
  void t;
  line1(c, k.name, W * 0.7, H - band + 4 * u, W * 0.3 - 5 * u, 2.8, '#ffffff', 'Artist', { face: lab(c), align: 'right', lines: 2 });
  line1(c, [k.kicker, k.date].filter(Boolean).join(' · '), W * 0.7, H - 7 * u, W * 0.3 - 5 * u, 2.3, pick(bb, [a, b, '#ffffff']), 'Release line', { face: lab(c), align: 'right' });
}

/* 6. Topographic contours — wobbly rings around an off-centre peak, small centred label */
export function a5Contour(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a } = colours(c, k);
  c.bg(bg);
  const fg = ink(c, bg);
  const cx = W * (0.3 + c.r() * 0.4), cy = H * (0.3 + c.r() * 0.3);
  c.path(0, 0, W, H, contours(W, H, cx, cy, 26, 4.2 * u, 0.28 * u, c.r), withAlpha(a, 0.75), 'Contours');
  c.path(0, 0, W, H, contours(W, H, W - cx * 0.6, H - cy * 0.4, 9, 4.2 * u, 0.28 * u, c.r), withAlpha(fg, 0.25), 'Second peak');
  c.circle(cx, cy, 1.2 * u, a, 'Summit');
  const lw = W * 0.62, lx = (W - lw) / 2, ly = H * 0.7;
  c.rect(lx, ly, lw, H * 0.19, bg, 'Label', { stroke: { c: fg, w: 0.3 * u } });
  line1(c, k.head, lx + 3 * u, ly + 3 * u, lw - 6 * u, 7.5, fg, 'Album title', { face: hf(c, k.labels?.hf, 'grotesk'), align: 'center', lines: 2, maxH: H * 0.1 });
  line1(c, k.name, lx + 3 * u, ly + H * 0.19 - 6.5 * u, lw - 6 * u, 3, pick(bg, [pal.muted, fg]), 'Artist', { face: lab(c), align: 'center' });
  line1(c, `${k.labels?.coords ?? '41.2° N  ·  8.6° W'}`, 5 * u, 5 * u, W - 10 * u, 2.3, fg, 'Coordinates', { face: F('ibm-plex-mono', 500, { lineH: 1.3 }) });
  line1(c, [k.kicker, k.date].filter(Boolean).join(' · '), 5 * u, 5 * u, W - 10 * u, 2.3, fg, 'Release line', { face: F('ibm-plex-mono', 500, { lineH: 1.3 }), align: 'right' });
}

/* 7. Paper collage — kraft background, taped photo pieces, torn note with a handwritten title, ink stamp */
export function a5Collage(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const kraft = k.labels?.bg ?? '#cfb48c';
  c.bg(kraft);
  c.path(0, 0, W, H, dots(W, H, 60, 60, 0.12 * u), withAlpha('#5a3d1e', 0.18), 'Paper grain');
  const hints = (k.labels?.photo ?? 'nature').split(',');
  frame(c, W * 0.08, H * 0.08, W * 0.52, H * 0.56, 'rect', hints[0], { rot: -4, shadow: true, name: 'Photo one' });
  frame(c, W * 0.48, H * 0.26, W * 0.44, H * 0.4, 'rect', hints[1] ?? hints[0], { rot: 5, shadow: true, name: 'Photo two' });
  c.path(W * 0.12, H * 0.05, 16 * u, 5 * u, tapeD(16 * u, 5 * u), withAlpha('#fff8e6', 0.75), 'Tape 1', { rot: -12 });
  c.path(W * 0.72, H * 0.23, 16 * u, 5 * u, tapeD(16 * u, 5 * u), withAlpha('#fff8e6', 0.75), 'Tape 2', { rot: 10 });
  // torn note
  const ny = H * 0.68, nh = H * 0.22;
  const pts: Pt[] = [[W * 0.06, ny]];
  for (let i = 1; i <= 24; i++) pts.push([W * 0.06 + (W * 0.88 * i) / 24, ny + (c.r() - 0.5) * 1.6 * u]);
  for (let i = 24; i >= 0; i--) pts.push([W * 0.06 + (W * 0.88 * i) / 24, ny + nh + (c.r() - 0.5) * 1.6 * u]);
  c.path(0, 0, W, H, poly(pts), '#fbf7ee', 'Torn note', { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.5 * u, blur: 1.5 * u } });
  const inkc = k.labels?.ink ?? '#1d2a44';
  line1(c, k.head, W * 0.1, ny + 2.5 * u, W * 0.8, 9, inkc, 'Album title', { face: hf(c, k.labels?.hf, 'caveat'), align: 'center', maxH: nh * 0.6 });
  line1(c, k.name, W * 0.1, ny + nh - 6.5 * u, W * 0.8, 3, inkc, 'Artist', { face: lab(c), align: 'center' });
  const S = 16 * u, sx = W * 0.78, sy = H * 0.04;
  c.path(sx, sy, S, S, rings(S, 2, 0.5 * u), withAlpha(pal.accent, 0.8), 'Stamp rings', { rot: 12 });
  line1(c, k.date ?? k.kicker, sx, sy + S / 2 - 2 * u, S, 3, pick('#cfb48c', [pal.accent, '#7a1f1f'], 3), 'Stamp text', { face: lab(c), align: 'center' });
  c.overlapOk.add(c.page.objects[c.page.objects.length - 1]!.id);
}

/* 8. Script on soft light — blurred colour blobs, large script artist name, small caps title */
export function a5Script(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = colours(c, k);
  c.bg(bg);
  c.path(-W * 0.2, -H * 0.15, W * 0.9, W * 0.9, blob(W * 0.9, W * 0.9, c.r, 7, 0.18), rad(0.5, 0.5, 0.5, withAlpha(a, 0.75), withAlpha(a, 0)), 'Glow one');
  c.path(W * 0.35, H * 0.35, W * 0.85, W * 0.85, blob(W * 0.85, W * 0.85, c.r, 7, 0.18), rad(0.5, 0.5, 0.5, withAlpha(b, 0.7), withAlpha(b, 0)), 'Glow two');
  c.path(0, 0, W, H, scatter(W, H, 40, 0.1 * u, 0.25 * u, c.r), withAlpha(ink(c, bg), 0.25), 'Grain dots');
  const fg = ink(c, bg);
  const nm = T(c, k.name, { x: 6 * u, y: 0, w: W - 12 * u, size: 17 * u, name: 'Artist', face: hf(c, k.labels?.hf, 'vibes'), color: fg, align: 'center', maxLines: 2 });
  nm.y = Math.round(H * 0.45 - nm.h / 2);
  const t = T(c, k.head, { x: 10 * u, y: nm.y + nm.h + 3 * u, w: W - 20 * u, size: 3.4 * u, name: 'Album title', face: { ...lab(c), ls: 0.3 }, color: fg, align: 'center', maxLines: 2 });
  c.rect(W / 2 - 6 * u, t.y + t.h + 3 * u, 12 * u, 0.25 * u, fg, 'Rule');
  line1(c, [k.kicker, k.date].filter(Boolean).join('  ·  '), 10 * u, H - 9 * u, W - 20 * u, 2.4, fg, 'Release line', { face: lab(c), align: 'center' });
  void pal;
}

/* 9. Lo-fi night window — window panes, moon and stars, skyline, a plant on the sill */
export function a5Lofi(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = k.labels?.bg ?? (pal.dark ? pal.bg2 : mix(pal.accent, '#1b1530', 0.75));
  const sky = k.labels?.b ?? '#1b2a52';
  c.bg(wall);
  const wx = W * 0.14, wy = H * 0.1, ww = W * 0.72, wh = H * 0.56, t = 2.2 * u;
  c.rect(wx, wy, ww, wh, lin(180, mix(sky, '#000000', 0.3), sky, mix(sky, pal.accent2, 0.35)), 'Night sky');
  c.path(wx, wy, ww, wh * 0.7, scatter(ww, wh * 0.6, 40, 0.15 * u, 0.35 * u, c.r), withAlpha('#ffffff', 0.8), 'Stars');
  c.path(wx + ww * 0.62, wy + wh * 0.12, 6 * u, 6 * u, twinkle(6 * u), '#fff4c9', 'Twinkle');
  c.circle(wx + ww * 0.28, wy + wh * 0.27, 6.5 * u, '#fff1c1', 'Moon', { shadow: { c: withAlpha('#fff1c1', 0.6), x: 0, y: 0, blur: 6 * u } });
  c.circle(wx + ww * 0.28 + 2.4 * u, wy + wh * 0.27 - 1.2 * u, 5.8 * u, mix(sky, '#000000', 0.15), 'Moon shadow');
  // skyline with lit windows
  let sk = '', lit = '';
  let x = wx;
  while (x < wx + ww) {
    const bw = (4 + c.r() * 6) * u, bh = (8 + c.r() * 16) * u;
    sk += rr(x, wy + wh - bh, Math.min(bw, wx + ww - x), bh, 0);
    for (let yy = wy + wh - bh + 1.5 * u; yy < wy + wh - 1.5 * u; yy += 2.6 * u) for (let xx = x + 1 * u; xx < x + bw - 1.5 * u && xx < wx + ww - 1.5 * u; xx += 2 * u) if (c.r() < 0.28) lit += rr(xx, yy, 0.9 * u, 1.2 * u, 0);
    x += bw;
  }
  c.path(0, 0, W, H, sk, mix(sky, '#000000', 0.55), 'Skyline');
  c.path(0, 0, W, H, lit, withAlpha('#ffd98a', 0.85), 'Lit windows');
  c.path(wx, wy, ww, wh, windowD(ww, wh, t), mix(wall, '#000000', 0.35), 'Window frame');
  c.rect(wx - 3 * u, wy + wh - 0.5 * u, ww + 6 * u, 3 * u, mix(wall, '#000000', 0.45), 'Sill', { radius: 0.5 * u });
  const [pot, lv] = plantD(16 * u, 22 * u, 7);
  c.path(wx + ww * 0.72, wy + wh - 21.5 * u, 16 * u, 22 * u, lv, mix('#2f6b4f', wall, 0.2), 'Plant leaves');
  c.path(wx + ww * 0.72, wy + wh - 21.5 * u, 16 * u, 22 * u, pot, mix(pal.accent, '#000000', 0.2), 'Plant pot');
  c.rect(wx + ww * 0.18, wy + wh - 7 * u, 10 * u, 7 * u, mix('#f4efe6', wall, 0.15), 'Mug', { radius: 1 * u });
  c.path(wx + ww * 0.18 + 10 * u, wy + wh - 5.6 * u, 3 * u, 4 * u, `M0 0H${1.5 * u}A${1.5 * u} ${2 * u} 0 0 1 ${1.5 * u} ${4 * u}H0V${3 * u}H${1.4 * u}A${0.6 * u} ${1 * u} 0 0 0 ${1.4 * u} ${1 * u}H0Z`, mix('#f4efe6', wall, 0.15), 'Mug handle');
  const fg = ink(c, wall);
  line1(c, k.head, 8 * u, H * 0.73, W - 16 * u, 8, fg, 'Album title', { face: hf(c, k.labels?.hf, 'fredoka'), align: 'center', lines: 2, maxH: H * 0.15 });
  line1(c, [k.name, k.kicker].filter(Boolean).join('  ·  '), 8 * u, H - 9 * u, W - 16 * u, 2.8, fg, 'Artist', { face: lab(c), align: 'center' });
}

