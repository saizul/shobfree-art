/** W5-C animated quote cards (ig-post 1:1 and story 9:16). Original layouts: big mark, arch photo, highlighter lines, taped note, framed. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, twinkle, tapeD, rr, poly,
  pf, frame, kick, foot, inkOn, type Pt,
} from './w5c-kit.ts';

/** Giant quote mark pops, quote rises, author line wipes in. */
export function q5Mark(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 9);
  c.bg(pal.dark ? rad(0.2, 0.15, 1, mix(pal.bg2, pal.accent, 0.15), pal.bg) : lin(160, pal.bg, pal.bg2));
  const tall = H > W * 1.4;
  const qm = (tall ? 30 : 22) * u;
  an(c.path(g.M - 2 * u, tall ? H * 0.16 : g.M, qm, qm * 0.8, A.quoteMarks(qm, qm * 0.8), withAlpha(pal.accent, 0.9), 'Quote mark'), E('pop', 0, 600), loop('breathe', 4000));
  const y0 = (tall ? H * 0.16 : g.M) + qm * 0.8 + 3 * u, y1 = tall ? H * 0.72 : H - g.M - 14 * u;
  const res = c.fitStack((s) => [an(T(c, k.quote, { x: g.M, y: 0, w: g.w, size: (tall ? 9 : 7.4) * u * s, name: 'Quote', color: pal.ink, face: hf(c, k.labels?.hf, 'dm'), maxLines: 8 }), E('rise', 500, 900))], { y0, y1, gap: () => 0, anchor: tall ? 'middle' : 'top' });
  an(c.rect(g.M, res.bottom + 4 * u, 12 * u, 0.6 * u, pal.accent, 'Author rule'), E('wipe', 1600, 600));
  if (k.author) an(T(c, k.author, { x: g.M + 15 * u, y: res.bottom + 2.4 * u, w: g.w - 15 * u, size: 3.2 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 1 }), E('fade', 1900));
  foot(c, k.handle, { delay: 2300, y: H - g.M - 3 * u - (tall ? H * 0.06 : 0) });
  timing(c, tall ? 8000 : 7000);
  done(c);
}

/** Arch photo with the quote beside (1:1) or below (story). */
export function q5Arch(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c, 8);
  const tall = H > W * 1.4;
  c.bg(pal.bg);
  const fw = tall ? g.w * 0.7 : W * 0.4, fh = tall ? H * 0.38 : H - 2 * g.M, fx = tall ? W / 2 - fw / 2 : g.M, fy = tall ? H * 0.09 : g.M;
  an(frame(c, fx, fy, fw, fh, 'arch', k.labels?.photo ?? 'nature', { name: 'Arch photo' }), E('rise', 0, 900));
  for (let i = 0; i < 3; i++) { const s = (2.4 + r() * 2) * u; an(c.path(fx + fw * (0.1 + 0.4 * i), fy + fh * (0.15 + 0.3 * (i % 2)), s, s, twinkle(s), '#ffffff', `Sparkle ${i + 1}`), E('pop', 900 + i * 150), loop('breathe', 2000 + i * 300)); }
  const tx = tall ? g.M : fx + fw + 6 * u, tw = tall ? g.w : W - g.M - tx;
  const y0 = tall ? fy + fh + 6 * u : g.M + 6 * u, y1 = tall ? H * 0.8 : H - g.M - 12 * u;
  const res = c.fitStack((s) => [an(T(c, k.quote, { x: tx, y: 0, w: tw, size: (tall ? 9 : 6.4) * u * s, name: 'Quote', color: pal.ink, face: hf(c, k.labels?.hf, 'playIt'), align: tall ? 'center' : 'left', maxLines: 9 }), E('fade', 700, 900))], { y0, y1, gap: () => 0, anchor: 'middle' });
  if (k.author) an(T(c, k.author, { x: tx, y: res.bottom + 3 * u, w: tw, size: 3 * u, role: 'label', name: 'Author', color: pal.accent, align: tall ? 'center' : 'left', maxLines: 1 }), E('rise', 1700));
  foot(c, k.handle, { x: tx, w: tw, align: tall ? 'center' : 'left', delay: 2200, y: tall ? H * 0.86 : H - g.M - 3 * u });
  timing(c, tall ? 8000 : 7000);
  done(c);
}

/** Highlighter lines: each line of the quote gets a marker box, one after another. */
export function q5Highlight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 8);
  const tall = H > W * 1.4;
  c.bg(pal.bg);
  const hl = k.labels?.hl ?? pal.accent2;
  const ink = contrast(pal.ink, hl) >= 4.5 ? pal.ink : inkOn(c, hl);
  const lines = (k.items ?? [k.quote ?? '']).slice(0, 5);
  const face = hf(c, k.labels?.hf, 'archivo');
  const size = (tall ? 11 : 9.2) * u;
  const built = lines.map((ln, i) => T(c, ln, { x: g.M + 1.2 * u, y: 0, w: g.w - 2.4 * u, size, name: i ? `Line ${i + 1}` : 'Quote', color: ink, face, maxLines: 2, extra: { bgBox: { c: hl, pad: 1.1 * u, radius: 0.6 * u } } }));
  const gap = 3 * u, tot = built.reduce((s, t) => s + t.h, 0) + gap * (built.length - 1);
  let y = Math.max(g.M + 10 * u, (H - tot) / 2 - (tall ? 2 * u : 4 * u));
  built.forEach((t, i) => { t.y = Math.round(y); y += t.h + gap; an(t, E('pan', 300 + i * 450, 600)); });
  kick(c, k.kicker, g.M, Math.max(g.M, built[0]!.y - 9 * u), g.w, pal.accent, { delay: 0 });
  if (k.author) an(T(c, `- ${k.author}`, { x: g.M, y: y + 2 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 1 }), E('fade', 400 + lines.length * 450));
  foot(c, k.handle, { delay: 2800, y: H - g.M - 3 * u - (tall ? H * 0.06 : 0) });
  timing(c, tall ? 8000 : 7000);
  done(c);
}

/** Taped paper note with a handwritten quote on a dotted background. */
export function q5Note(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 8);
  const tall = H > W * 1.4;
  c.bg(pal.accent);
  an(c.path(0, 0, W, H, A.dotGrid(W, H, 18, Math.round((18 * H) / W), 0.3 * u), withAlpha(pal.onAccent, 0.2), 'Dot grid'), E('fade', 0, 600));
  const nw = g.w + 2 * u, nh = tall ? H * 0.5 : H * 0.72, nx = W / 2 - nw / 2, ny = (H - nh) / 2 - (tall ? 2 * u : 0);
  const paper = '#fffdf5';
  const torn: Pt[] = [[0, 0], [nw, 0], [nw, nh - 2 * u]];
  for (let i = 12; i >= 0; i--) torn.push([(i / 12) * nw, nh - (i % 2 ? 0 : 2 * u)]);
  an(c.path(nx, ny, nw, nh, poly(torn), paper, 'Paper note', { rot: -2, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } }), E('drop', 200, 800, 'back-out'));
  let lines = '';
  for (let i = 1; i < 14; i++) { const y = i * 6 * u; if (y < nh - 6 * u) lines += rr(4 * u, y, nw - 8 * u, 0.2 * u, 0.1 * u); }
  an(c.path(nx, ny, nw, nh, lines, withAlpha('#3b82f6', 0.18), 'Ruled lines', { rot: -2 }), E('fade', 700));
  an(c.path(W / 2 - 12 * u, ny - 3 * u, 24 * u, 6.5 * u, tapeD(24 * u, 6.5 * u), withAlpha(pal.accent2, 0.85), 'Tape', { rot: 3 }), E('pop', 900));
  const q = T(c, k.quote, { x: nx + 7 * u, y: 0, w: nw - 14 * u, size: (tall ? 8 : 7) * u, name: 'Quote', color: '#1f2937', face: hf(c, k.labels?.hf, 'caveat'), align: 'center', maxLines: 8, maxH: nh - 20 * u, extra: { rot: -2 } });
  q.y = Math.round(ny + (nh - 9 * u - q.h) / 2);
  an(q, E('fade', 1100, 900));
  if (k.author) an(T(c, k.author, { x: nx + 7 * u, y: ny + nh - 11 * u, w: nw - 14 * u, size: 3 * u, role: 'label', name: 'Author', color: '#9a3412', align: 'center', maxLines: 1, extra: { rot: -2 } }), E('rise', 2000));
  foot(c, k.handle, { color: pal.onAccent, align: 'center', delay: 2400, y: H - g.M - 3 * u - (tall ? H * 0.06 : 0) });
  timing(c, tall ? 8000 : 7000);
  done(c);
}

/** Double-line frame draws in, corner ornaments pop, centred quote and author. */
export function q5Frame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 6);
  const tall = H > W * 1.4;
  c.bg(pal.dark ? lin(180, pal.bg, pal.bg2) : rad(0.5, 0.5, 0.8, mix(pal.bg, '#ffffff', 0.4), pal.bg2));
  const fy = tall ? H * 0.12 : g.M, fh = tall ? H * 0.72 : H - 2 * g.M;
  an(c.rect(g.M, fy, g.w, fh, { t: 'none' }, 'Outer frame', { stroke: { c: pal.accent, w: 0.4 * u } }), E('fade', 0, 800));
  an(c.rect(g.M + 2 * u, fy + 2 * u, g.w - 4 * u, fh - 4 * u, { t: 'none' }, 'Inner frame', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.2 * u } }), E('fade', 300, 800));
  const cs = 9 * u;
  ([[g.M - cs / 2 + 1 * u, fy - cs / 2 + 1 * u, 0], [g.M + g.w - cs / 2 - 1 * u, fy - cs / 2 + 1 * u, 90], [g.M + g.w - cs / 2 - 1 * u, fy + fh - cs / 2 - 1 * u, 180], [g.M - cs / 2 + 1 * u, fy + fh - cs / 2 - 1 * u, 270]] as const).forEach(([x, y, rot], i) =>
    an(c.path(x, y, cs, cs, A.sparkle(cs, cs), pal.accent, `Corner ${i + 1}`, { rot }), E('pop', 600 + i * 120), loop('breathe', 3000)));
  kick(c, k.kicker, g.M + 6 * u, fy + 8 * u, g.w - 12 * u, pal.accent, { align: 'center', delay: 700, face: F('cinzel', 700, { lineH: 1.1, ls: 0.12 }) });
  const res = c.fitStack((s) => [an(T(c, k.quote, { x: g.M + 8 * u, y: 0, w: g.w - 16 * u, size: (tall ? 9.5 : 7.2) * u * s, name: 'Quote', color: pal.ink, face: hf(c, k.labels?.hf, 'garIt'), align: 'center', maxLines: 9 }), E('rise', 900, 900))], { y0: fy + 15 * u, y1: fy + fh - 16 * u, gap: () => 0, anchor: 'middle' });
  if (k.author) an(T(c, k.author, { x: g.M + 8 * u, y: res.bottom + 3 * u, w: g.w - 16 * u, size: 3 * u, role: 'label', name: 'Author', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2000));
  foot(c, k.handle, { align: 'center', delay: 2400, y: tall ? fy + fh + 5 * u : fy + fh - 7 * u });
  timing(c, tall ? 8000 : 7000);
  done(c);
}
