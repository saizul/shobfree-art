/** W5-A reels: quotes, affirmations, motivation (9:16, animated). Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, timing, done, rf, T, chip, hf, brandLine, mix, withAlpha, swoosh, tapeD, dots, twinkle, progress, F, onC } from './w5a-kit.ts';

/** Quote with a hand-drawn marker swoosh wiping under it; big quote mark, author, handle. */
export function r5QuoteMark(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'playIt');
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.path(g.M - 2 * u, g.safeT + 6 * u, 22 * u, 18 * u, A.quoteMarks(22 * u, 18 * u), pal.accent, 'Quote marks'), E('pop', 0));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 1 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'right', maxLines: 1 }), E('fade', 100));
  const res = c.fitStack((s) => [
    an(T(c, k.quote, { x: g.M, y: 0, w: g.w, size: 9.5 * u * s, name: 'Quote', color: pal.ink, face: head, maxLines: 8 }), E('rise', 400, 900)),
  ], { y0: H * 0.24, y1: H * 0.66, gap: () => 0, anchor: 'middle' });
  an(c.path(g.M - 1 * u, res.bottom + 1.5 * u, g.w * 0.72, 5 * u, swoosh(g.w * 0.72, 5 * u), pal.accent, 'Marker swoosh'), E('wipe', 1500, 800));
  if (k.author) an(T(c, k.author, { x: g.M, y: res.bottom + 10 * u, w: g.w, size: 4 * u, role: 'label', name: 'Author', color: pal.ink, maxLines: 2 }), E('pan', 2100, 700));
  if (k.labels?.role) an(T(c, k.labels.role, { x: g.M, y: res.bottom + 16 * u, w: g.w, size: 3 * u, name: 'Author note', color: pal.muted, maxLines: 1 }), E('fade', 2300));
  brandLine(c, k.handle, { align: 'left', delay: 2350 });
  timing(c, 6000);
  done(c);
}

/** Quote on a taped paper card tilted over a dotted ground; author in script. */
export function r5QuoteCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.accent);
  an(c.path(0, 0, W, H, dots(W, H, 14, 25, 0.35 * u), withAlpha(pal.onAccent, 0.18), 'Dot grid'), E('fade', 0, 600));
  const cw = g.w + 4 * u, ch = H * 0.5, cx = W / 2 - cw / 2, cy = H * 0.22, rot = -3;
  const card = mix(pal.surface, '#ffffff', 0.5);
  an(c.rect(cx, cy, cw, ch, card, 'Paper card', { rot, radius: 1 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } }), E('drop', 200, 800, 'back-out'));
  an(c.path(W / 2 - 13 * u, cy - 3 * u, 26 * u, 7 * u, tapeD(26 * u, 7 * u), withAlpha(pal.accent2, 0.85), 'Tape', { rot: 4 }), E('pop', 900));
  const ink = onC(card, pal.ink, '#ffffff') === pal.ink ? pal.ink : '#1c1917';
  const q = T(c, k.quote, { x: cx + 7 * u, y: cy + 10 * u, w: cw - 14 * u, size: 8.5 * u, name: 'Quote', color: ink, face: head, align: 'center', maxLines: 8, maxH: ch - 30 * u, extra: { rot } });
  q.y = Math.round(cy + (ch - 14 * u - q.h) / 2);
  an(q, E('fade', 1000, 700));
  if (k.author) an(T(c, k.author, { x: cx + 7 * u, y: cy + ch - 14 * u, w: cw - 14 * u, size: 6 * u, name: 'Author', color: pal.accent, face: F('caveat', 700, { scale: 1.2 }), align: 'center', maxLines: 1, extra: { rot } }), E('pan', 1700));
  const on = pal.onAccent;
  if (k.sub) an(T(c, k.sub, { x: g.M, y: cy + ch + 9 * u, w: g.w, size: 3.6 * u, name: 'Caption', color: on, align: 'center', maxLines: 2 }), E('rise', 2100));
  brandLine(c, k.handle, { color: on, delay: 2400 });
  timing(c, 6000);
  done(c);
}

/** Line-by-line quote: one line per page (dissolve), final page with the author and a save prompt. */
export function r5QuoteLines(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'bodoni');
  const lines = k.items?.length ? k.items : [k.quote ?? ''];
  const n = lines.length + 1;
  lines.forEach((ln, i) => {
    if (i) c.newPage(`Line ${i + 1}`); else c.page.name = 'Line 1';
    c.bg(i % 2 ? pal.bg2 : pal.bg);
    an(c.rect(W / 2 - 0.25 * u, g.safeT + 4 * u, 0.5 * u, 12 * u, pal.accent, 'Rule'), E('wipe', 0, 500));
    an(T(c, `${String(i + 1).padStart(2, '0')} / ${String(lines.length).padStart(2, '0')}`, { x: g.M, y: g.safeT + 18 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Counter', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 100));
    const lt = T(c, ln, { x: g.M, y: 0, w: g.w, size: 13 * u, name: i ? `Line ${i + 1}` : 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 5, maxH: H * 0.3 });
    lt.y = Math.round(H * 0.44 - lt.h / 2);
    an(lt, E(i % 2 ? 'fade' : 'rise', 300, 900));
    an(T(c, String(i + 1).padStart(2, '0'), { x: g.M, y: H * 0.62, w: g.w, size: 34 * u, name: 'Big number', color: pal.accent, face: F('bodoni-moda', 700, { lineH: 0.9 }), align: 'center', maxLines: 1, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.5), w: 0.3 * u } } }), E('fade', 600, 800));
    progress(c, i, n, H * 0.84, pal.accent, pal.deco);
    timing(c, 3200, i ? { type: 'dissolve', ms: 500 } : undefined);
  });
  c.newPage('Author', pal.accent);
  an(c.path(W / 2 - 10 * u, H * 0.3, 20 * u, 16 * u, A.quoteMarks(20 * u, 16 * u), pal.onAccent, 'Quote marks'), E('pop', 100));
  if (k.author) an(T(c, k.author, { x: g.M, y: H * 0.42, w: g.w, size: 7 * u, name: 'Author', color: pal.onAccent, face: head, align: 'center', maxLines: 2 }), E('rise', 400));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.58, size: 3.2 * u, bg: pal.onAccent, color: pal.accent, anchor: 'center' }), E('pop', 900), loop('pulse', 1600));
  brandLine(c, k.handle, { color: pal.onAccent, delay: 1200, y: H * 0.7 });
  progress(c, n - 1, n, H * 0.84, pal.onAccent, withAlpha(pal.onAccent, 0.35));
  timing(c, 4000, { type: 'dissolve', ms: 500 });
  done(c);
}

/** Affirmations: a soft breathing orb, three "I am" lines rise in turn, save prompt. */
export function r5Affirm(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'garIt');
  c.bg(lin(180, pal.bg, mix(pal.bg2, pal.accent2, 0.25)));
  const D = 92 * u;
  an(c.ellipse(W / 2 - D / 2, H * 0.12, D, D, rad(0.5, 0.5, 0.5, withAlpha(pal.accent2, 0.75), withAlpha(pal.accent2, 0)), 'Orb'), E('fade', 0, 900), loop('breathe', 5000));
  for (let i = 0; i < 6; i++) {
    const s = (2 + r() * 3) * u;
    an(c.path(W * (0.08 + r() * 0.84), H * (0.1 + r() * 0.12), s, s, twinkle(s), withAlpha(pal.accent, 0.7), `Sparkle ${i + 1}`), E('pop', 300 + i * 120), loop('breathe', 2200 + i * 300));
  }
  an(T(c, k.kicker ?? 'Say it slowly', { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 200));
  an(T(c, k.head, { x: g.M, y: H * 0.26, w: g.w, size: 11 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('fade', 400, 800));
  const items = (k.items ?? []).slice(0, 4);
  c.fitStack((s) => items.map((it, i) => an(T(c, it, { x: g.M, y: 0, w: g.w, size: 5.6 * u * s, name: `Affirmation ${i + 1}`, color: i % 2 ? pal.accent : pal.ink, face: F('montserrat', 700, { lineH: 1.15 }), align: 'center', maxLines: 2 }), E('rise', 1100 + i * 450, 700))), { y0: H * 0.46, y1: H * 0.76, gap: () => 4 * u, anchor: 'middle' });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.79, size: 2.9 * u, bg: pal.surface, color: pal.ink, anchor: 'center' }), E('fade', 3000));
  brandLine(c, k.handle, { delay: 3100, y: H * 0.85 });
  timing(c, 8000);
  done(c);
}

/** Echo word: one word stacked in outline, the middle copy filled and pulsing; sub line + author. */
export function r5Echo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 6);
  const face = hf(c, k.labels?.hf, 'anton');
  c.bg(pal.bg);
  const word = (k.head ?? '').toUpperCase();
  const n = 7, mid = 3, y0 = H * 0.1, step = H * 0.088;
  for (let i = 0; i < n; i++) {
    const filled = i === mid;
    const t = T(c, word, { x: g.M, y: y0 + i * step, w: g.w, size: 17 * u, name: filled ? 'Headline' : `Echo ${i + 1}`, color: filled ? pal.accent : pal.ink, face, align: 'center', maxLines: 1, maxH: step * 0.98, ...(filled ? {} : { extra: { hollow: true, stroke: { c: withAlpha(pal.ink, 0.45 - Math.abs(i - mid) * 0.1), w: 0.25 * u } } }) });
    t.y = Math.round(y0 + i * step + (step - t.h) / 2);
    an(t, E(filled ? 'stomp' : 'fade', filled ? 900 : Math.abs(i - mid) * 150, filled ? 500 : 600), filled ? loop('pulse', 1800) : undefined);
  }
  const yb = y0 + n * step + 3 * u;
  if (k.sub) an(T(c, k.sub, { x: g.M + 4 * u, y: yb, w: g.w - 8 * u, size: 4.8 * u, name: 'Subheading', color: pal.ink, align: 'center', maxLines: 3 }), E('rise', 1500));
  if (k.author) an(T(c, k.author, { x: g.M, y: yb + 14 * u, w: g.w, size: 3 * u, role: 'label', name: 'Author', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1900));
  timing(c, 5500);
  done(c);
}
