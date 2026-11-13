/** W6-B reels (9:16, animated), professional tier: numbered explainer, bar chart, event teaser, review carousel, before/after, phone walkthrough. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, timing, rf, T, chip, frame, bleed, hf, F, mix, withAlpha, tone, fin, ink, filt, btn, rule, progress, starsRow, rr, linkSticker } from './w6b-kit.ts';

const split = (s?: string) => (s ?? '').split('|');
const sans = (w = 800) => F('plus-jakarta-sans', w, { lineH: 1.04, ls: -0.02 });

/** Explainer: hook page, one numbered point per page (giant number, title, text, progress bar), closing CTA page. */
export function r6Explainer(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'jakarta');
  const pts = (k.items ?? []).slice(0, 5).map(split);
  const n = pts.length + 2;
  const bar = (i: number) => {
    an(c.rect(g.M, H * 0.86, g.w, 0.8 * u, withAlpha(pal.ink, 0.12), 'Progress track', { radius: 0.4 * u }), E('fade', 0, 300));
    an(c.rect(g.M, H * 0.86, (g.w * (i + 1)) / n, 0.8 * u, pal.accent, 'Progress fill', { radius: 0.4 * u }), E('wipe', 100, 800));
  };
  c.page.name = 'Hook';
  c.bg(pal.accent);
  const on = pal.onAccent;
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: H * 0.28, size: 2.8 * u, bg: on, color: pal.accent }), E('pop', 100));
  an(T(c, k.head, { x: g.M, y: H * 0.34, w: g.w, size: 13 * u, name: 'Headline', color: on, face: head, maxLines: 4, maxH: H * 0.34 }), E('rise', 300, 800));
  an(c.icon('lucide:arrow-right', W - g.M - 10 * u, H * 0.74, 10 * u, on, 'Swipe arrow'), E('pan', 900), loop('hop', 1400));
  timing(c, 3500);
  pts.forEach(([t, d], i) => {
    c.newPage(`Point ${i + 1}`, pal.bg);
    an(T(c, String(i + 1).padStart(2, '0'), { x: g.M - 1 * u, y: g.safeT + 2 * u, w: g.w, size: 40 * u, name: 'Number', color: pal.accent, face: F('space-grotesk', 700, { lineH: 0.9, ls: -0.05 }), maxLines: 1 }), E('rise', 0, 700));
    an(rule(c, g.M, H * 0.42, 14 * u, pal.ink, 0.5, 'Point rule'), E('wipe', 300));
    an(T(c, t ?? '', { x: g.M, y: H * 0.45, w: g.w, size: 8.4 * u, name: 'Point title', color: pal.ink, face: head, maxLines: 3, maxH: H * 0.16 }), E('rise', 400));
    if (d) an(T(c, d, { x: g.M, y: H * 0.63, w: g.w * 0.92, size: 3.8 * u, name: 'Point text', color: pal.muted, maxLines: 5, maxH: H * 0.18 }), E('fade', 700));
    bar(i + 1);
    timing(c, 4500, { type: 'push', ms: 500 });
  });
  c.newPage('Close', pal.ink);
  const bg = pal.ink, fg = ink(bg, pal.bg);
  an(T(c, k.head2 ?? 'Save this for later', { x: g.M, y: H * 0.36, w: g.w, size: 10 * u, name: 'Close title', color: fg, face: head, align: 'center', maxLines: 3 }), E('rise', 100));
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.58, pal.accent, pal.onAccent, { size: 3.2 * u }), E('pop', 600), loop('pulse', 1700));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.68, w: g.w, size: 3 * u, role: 'label', name: 'Brand', color: fg, align: 'center', maxLines: 1 }), E('fade', 800));
  timing(c, 3500, { type: 'zoom', ms: 500 });
  fin(c, k);
}

/** Bar chart: title, five bars rising one after another with value labels, highlighted bar, takeaway line. */
export function r6Chart(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'grotesk');
  const mono = F('ibm-plex-mono', 500, { lineH: 1.2 });
  c.bg(lin(180, pal.bg, pal.bg2));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1, face: { ...mono, upper: true, ls: 0.08 } }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 8.4 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 3, maxH: 30 * u }), E('rise', 200));
  const bars = (k.stats ?? []).slice(0, 6);
  const max = Math.max(...bars.map((b) => parseFloat(b.v.replace(/[^\d.]/g, '')) || 1));
  const bx = g.M, bw = g.w, base = H * 0.76, top = H * 0.38, gap = 3 * u;
  const cw = (bw - gap * (bars.length - 1)) / bars.length;
  const hi = Number(k.labels?.hi ?? bars.length - 1);
  an(c.rect(bx, base, bw, Math.max(2, 0.3 * u), pal.ink, 'Baseline'), E('wipe', 400));
  bars.forEach((b, i) => {
    const v = parseFloat(b.v.replace(/[^\d.]/g, '')) || 0, h = Math.max(2 * u, ((base - top - 10 * u) * v) / max);
    const x = bx + i * (cw + gap), d = 700 + i * 220;
    const col = i === hi ? pal.accent : mix(pal.accent, pal.bg, 0.6);
    an(c.rect(x, base - h, cw, h, col, `Bar ${i + 1}`, { radius: 1 * u }), E('rise', d, 700));
    an(T(c, b.v, { x: x - 2 * u, y: base - h - 6 * u, w: cw + 4 * u, size: 3.2 * u, name: `Bar ${i + 1} value`, color: pal.ink, align: 'center', maxLines: 1, weight: 700 }), E('pop', d + 400));
    an(T(c, b.l, { x: x - 2 * u, y: base + 2 * u, w: cw + 4 * u, size: 2.4 * u, name: `Bar ${i + 1} label`, color: pal.muted, align: 'center', maxLines: 1, face: mono }), E('fade', d + 200));
  });
  if (k.sub) an(T(c, k.sub, { x: g.M, y: base + 9 * u, w: g.w, size: 3.4 * u, name: 'Takeaway', color: pal.ink, maxLines: 2, weight: 600 }), E('fade', 2300));
  if (k.note) an(T(c, k.note, { x: g.M, y: H * 0.86, w: g.w, size: 2.4 * u, name: 'Source', color: pal.muted, maxLines: 1 }), E('fade', 2400));
  timing(c, 6000);
  fin(c, k);
}

/** Event teaser: save-the-date tiles page, line-up / highlights page, details + ticket CTA page. */
export function r6Teaser(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'anton');
  c.page.name = 'Save the date';
  c.bg(pal.bg);
  an(c.path(-30 * u, H * 0.1, 160 * u, 160 * u, A.sunburst(160 * u, 160 * u, 28), withAlpha(pal.accent2, 0.18), 'Rays'), E('fade', 0, 900), loop('spin', 30000));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: H * 0.22, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100));
  const tiles = split(k.labels?.tiles ?? '12|SEP|2026');
  const tw = (g.w - 4 * u) / 3;
  tiles.slice(0, 3).forEach((t, i) => {
    const x = g.M + i * (tw + 2 * u), y = H * 0.3, d = 300 + i * 220;
    an(c.rect(x, y, tw, tw * 1.2, pal.surface, `Tile ${i + 1}`, { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1 * u, blur: 2 * u } }), E('drop', d));
    an(c.rect(x, y + tw * 0.6 - 0.15 * u, tw, 0.3 * u, withAlpha(pal.ink, 0.15), `Tile ${i + 1} split`), E('drop', d));
    an(T(c, t, { x, y: y + tw * 0.25, w: tw, size: 13 * u, name: `Tile ${i + 1} text`, color: pal.ink, face: head, align: 'center', maxLines: 1, maxH: tw * 0.7 }), E('drop', d));
  });
  an(T(c, k.head, { x: g.M, y: H * 0.56, w: g.w, size: 11 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 1100));
  timing(c, 4000);
  c.newPage('Line-up', pal.accent);
  const on = pal.onAccent;
  an(T(c, k.head2 ?? 'Line-up', { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 9 * u, name: 'Line-up title', color: on, face: head, maxLines: 1 }), E('rise', 100));
  (k.items ?? []).slice(0, 6).forEach((it, i) => {
    const y = g.safeT + 22 * u + i * 15 * u, d = 300 + i * 200;
    an(T(c, it, { x: g.M, y, w: g.w, size: i === 0 ? 9 * u : 6.4 * u, name: `Act ${i + 1}`, color: on, face: head, maxLines: 1, align: i % 2 ? 'right' : 'left' }), E(i % 2 ? 'pan-right' : 'pan', d));
  });
  timing(c, 4500, { type: 'wipe', ms: 600 });
  const bg3 = pal.dark ? pal.bg : pal.ink;
  c.newPage('Tickets', bg3);
  const fg = ink(bg3, pal.dark ? pal.ink : pal.bg);
  const acc3 = ink(bg3, pal.accent, 3);
  const rows: [string, string | undefined][] = [['lucide:calendar', k.date], ['lucide:clock', k.time], ['lucide:map-pin', k.place]];
  rows.filter(([, v]) => v).forEach(([ic, v], i) => {
    const y = H * 0.3 + i * 12 * u, d = 200 + i * 200;
    an(c.icon(ic, g.M, y, 6 * u, acc3, `Detail ${i + 1} icon`), E('pop', d));
    an(T(c, v!, { x: g.M + 10 * u, y: y + 0.6 * u, w: g.w - 10 * u, size: 4.4 * u, name: `Detail ${i + 1}`, color: fg, maxLines: 1, weight: 700 }), E('pan', d));
  });
  if (k.price) an(T(c, k.price, { x: g.M, y: H * 0.56, w: g.w, size: 12 * u, name: 'Price', color: acc3, face: head, maxLines: 1 }), E('stomp', 900));
  if (k.cta) an(btn(c, k.cta, g.M, H * 0.68, pal.accent, pal.onAccent, { anchor: 'left', size: 3.4 * u }), E('pop', 1200), loop('pulse', 1600));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.8, w: g.w, size: 2.8 * u, role: 'label', name: 'Brand', color: fg, maxLines: 1 }), E('fade', 1400));
  timing(c, 4500, { type: 'slide', ms: 500 });
  fin(c, k);
}

/** Review carousel: three review cards (one per page, stars pop, quote, name), then an average-rating page. */
export function r6Stars(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const qf = hf(c, k.labels?.hf, 'dm');
  const revs = (k.items ?? []).slice(0, 3).map(split);
  revs.forEach(([q, who, what], i) => {
    if (i) c.newPage(`Review ${i + 1}`, pal.bg); else { c.page.name = 'Review 1'; c.bg(pal.bg); }
    if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 0));
    const cx = g.M, cw = g.w, cy = H * 0.24, ch = H * 0.5;
    an(c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.14), x: 0, y: 1.4 * u, blur: 4 * u }, rot: i % 2 ? 1.5 : -1.5 }), E('pop', 100, 600));
    const [sf] = starsRow(7 * u, 1.6 * u, 5);
    an(c.path(W / 2 - 21.4 * u, cy + 8 * u, 42.8 * u, 7 * u, sf, '#f2b01e', 'Stars'), E('wipe', 500, 700));
    an(T(c, `“${q}”`, { x: cx + 7 * u, y: cy + 21 * u, w: cw - 14 * u, size: 6 * u, name: 'Review', color: pal.ink, face: qf, align: 'center', maxLines: 6, maxH: ch - 42 * u }), E('rise', 800));
    an(T(c, who ?? '', { x: cx + 7 * u, y: cy + ch - 17 * u, w: cw - 14 * u, size: 3.4 * u, name: 'Reviewer', color: pal.ink, align: 'center', maxLines: 1, weight: 700 }), E('fade', 1100));
    if (what) an(T(c, what, { x: cx + 7 * u, y: cy + ch - 11 * u, w: cw - 14 * u, size: 2.6 * u, name: 'Reviewer note', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1200));
    progress(c, i, revs.length + 1, H * 0.86, pal.accent, pal.deco);
    timing(c, 4000, i ? { type: 'slide', ms: 500 } : undefined);
  });
  c.newPage('Rating', pal.accent);
  const on = pal.onAccent;
  an(T(c, k.labels?.avg ?? '4.9', { x: g.M, y: H * 0.26, w: g.w, size: 36 * u, name: 'Average', color: on, face: qf, align: 'center', maxLines: 1 }), E('pop', 100, 700));
  const [sf2] = starsRow(7 * u, 1.6 * u, 5);
  an(c.path(W / 2 - 21.4 * u, H * 0.5, 42.8 * u, 7 * u, sf2, on, 'Rating stars'), E('wipe', 500));
  an(T(c, k.head ?? '', { x: g.M, y: H * 0.56, w: g.w, size: 5 * u, name: 'Headline', color: on, align: 'center', maxLines: 2, weight: 700 }), E('rise', 800));
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.68, on, pal.accent, { size: 3.2 * u }), E('pop', 1100), loop('pulse', 1700));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.78, w: g.w, size: 2.8 * u, role: 'label', name: 'Brand', color: on, align: 'center', maxLines: 1 }), E('fade', 1300));
  progress(c, revs.length, revs.length + 1, H * 0.86, on, withAlpha(on, 0.35));
  timing(c, 4000, { type: 'zoom', ms: 500 });
  fin(c, k);
}

/** Before / after: grayscale "before" page, wipe transition to the colour "after" page with result chips and CTA. */
export function r6BeforeAfter(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'jakarta');
  const tag = (t: string, bg: string, fg: string, d: number) => an(chip(c, t, { x: g.M, y: g.safeT + 4 * u, size: 3.4 * u, bg, color: fg, radius: 1 * u, face: sans(800), name: 'Tag' }), E('pop', d));
  c.page.name = 'Before';
  c.bg('#222222');
  an(filt(bleed(c, k.labels?.photo), { grayscale: true, brightness: -0.1, contrast: -0.1 }), E('fade', 0, 900));
  tag(k.labels?.before ?? 'Before', '#ffffff', '#111111', 400);
  an(c.rect(0, H * 0.72, W, H * 0.28, withAlpha('#111111', 0.82), 'Caption band'), E('rise', 600));
  an(T(c, k.head, { x: g.M, y: H * 0.75, w: g.w, size: 7 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 2 }), E('rise', 800));
  timing(c, 3500);
  c.newPage('After', pal.bg);
  an(filt(bleed(c, k.labels?.photo), { saturation: 0.2, brightness: 0.03 }), E('fade', 0, 300));
  tag(k.labels?.after ?? 'After', pal.accent, pal.onAccent, 600);
  an(c.rect(0, H * 0.62, W, H * 0.38, pal.surface, 'Result panel', { radius: 0 }), E('rise', 600));
  an(T(c, k.head2 ?? '', { x: g.M, y: H * 0.65, w: g.w, size: 7 * u, name: 'Result title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 800));
  const items = (k.items ?? []).slice(0, 3);
  let x = g.M;
  items.forEach((it, i) => {
    const p = chip(c, it, { x, y: H * 0.77, size: 2.7 * u, bg: mix(pal.accent, pal.surface, 0.85), color: ink(mix(pal.accent, pal.surface, 0.85), pal.ink), name: `Result ${i + 1}`, role: 'body' });
    x += p[0].w + 2 * u;
    if (x > W - g.M) { c.drop(p[0]); c.drop(p[1]); return; }
    an(p, E('pop', 1100 + i * 150));
  });
  if (k.cta) an(btn(c, k.cta, g.M, H * 0.83, pal.ink, pal.surface, { anchor: 'left', size: 3 * u }), E('pop', 1600), loop('pulse', 1700));
  timing(c, 4500, { type: 'wipe', ms: 900 });
  fin(c, k);
}

/** Phone walkthrough: drawn phone with simple UI per step (cards / toggles / confirm), caption above, final CTA page. */
export function r6Phone(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'jakarta');
  const steps = (k.items ?? []).slice(0, 3).map(split);
  const n = steps.length + 1;
  const phone = (i: number, label: string) => {
    const pw = 56 * u, ph = 108 * u, px = W / 2 - pw / 2, py = H * 0.3;
    an(c.rect(px, py, pw, ph, '#111111', 'Phone body', { radius: 7 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 2 * u, blur: 5 * u } }), E('rise', 0, 700));
    const sx = px + 2 * u, sy = py + 2 * u, sw = pw - 4 * u, sh = ph - 4 * u;
    an(c.rect(sx, sy, sw, sh, pal.surface, 'Screen', { radius: 5.4 * u }), E('rise', 0, 700));
    an(c.rect(W / 2 - 8 * u, sy + 1.6 * u, 16 * u, 3 * u, '#111111', 'Notch', { radius: 1.5 * u }), E('rise', 0, 700));
    an(T(c, label, { x: sx + 4 * u, y: sy + 8 * u, w: sw - 8 * u, size: 3.6 * u, name: 'Screen title', color: pal.ink, maxLines: 1, face: sans(800) }), E('fade', 500));
    const cy0 = sy + 16 * u;
    if (i === 0) for (let r = 0; r < 4; r++) {
      an(c.rect(sx + 4 * u, cy0 + r * 14 * u, sw - 8 * u, 11 * u, mix(pal.accent, pal.surface, r === 1 ? 0.75 : 0.92), `Card ${r + 1}`, { radius: 2 * u }), E('rise', 700 + r * 150));
      an(c.circle(sx + 9 * u, cy0 + r * 14 * u + 5.5 * u, 2.4 * u, r === 1 ? pal.accent : mix(pal.accent, pal.surface, 0.6), `Card ${r + 1} dot`), E('rise', 700 + r * 150));
      an(c.rect(sx + 14 * u, cy0 + r * 14 * u + 3.5 * u, sw * 0.45, 1.6 * u, withAlpha(pal.ink, 0.35), `Card ${r + 1} line`, { radius: 0.8 * u }), E('rise', 700 + r * 150));
    } else if (i === 1) for (let r = 0; r < 4; r++) {
      const on = r !== 2, y = cy0 + r * 12 * u;
      an(c.rect(sx + 4 * u, y + 2 * u, sw * 0.4, 1.6 * u, withAlpha(pal.ink, 0.35), `Setting ${r + 1}`, { radius: 0.8 * u }), E('fade', 700 + r * 150));
      an(c.rect(sx + sw - 16 * u, y, 11 * u, 6 * u, on ? pal.accent : withAlpha(pal.ink, 0.2), `Toggle ${r + 1}`, { radius: 3 * u }), E('fade', 700 + r * 150));
      an(c.circle(on ? sx + sw - 8 * u : sx + sw - 13 * u, y + 3 * u, 2.4 * u, '#ffffff', `Knob ${r + 1}`), E('pan', 900 + r * 150, 500));
    } else {
      an(c.circle(sx + sw / 2, cy0 + 22 * u, 13 * u, pal.accent, 'Done disc'), E('pop', 700), loop('pulse', 1500));
      an(c.icon('lucide:check', sx + sw / 2 - 8 * u, cy0 + 14 * u, 16 * u, pal.onAccent, 'Done check'), E('pop', 750));
      an(c.rect(sx + 8 * u, cy0 + 44 * u, sw - 16 * u, 8 * u, pal.ink, 'Screen button', { radius: 4 * u }), E('rise', 1000));
    }
    an(c.circle(W / 2 + (i === 0 ? 10 : i === 1 ? 14 : 0) * u, py + ph * (i === 2 ? 0.62 : 0.4), 4 * u, withAlpha(pal.accent2, 0.6), 'Tap ripple', { stroke: { c: pal.accent2, w: 0.4 * u } }), E('pop', 1500), loop('pulse', 1200));
  };
  steps.forEach(([t, d, scr], i) => {
    if (i) c.newPage(`Step ${i + 1}`, pal.bg); else { c.page.name = 'Step 1'; c.bg(pal.bg); }
    an(T(c, `Step ${i + 1}`, { x: g.M, y: g.safeT, w: g.w, size: 2.8 * u, role: 'label', name: 'Step label', color: pal.accent, maxLines: 1 }), E('fade', 0));
    an(T(c, t ?? '', { x: g.M, y: g.safeT + 5 * u, w: g.w, size: 7 * u, name: 'Step title', color: pal.ink, face: head, maxLines: 2, maxH: 17 * u }), E('rise', 100));
    if (d) an(T(c, d, { x: g.M, y: g.safeT + 23 * u, w: g.w, size: 3.2 * u, name: 'Step text', color: pal.muted, maxLines: 2 }), E('fade', 300));
    phone(i, scr ?? (k.brand ?? 'App'));
    timing(c, 4500, i ? { type: 'push', ms: 500 } : undefined);
  });
  c.newPage('Get it', pal.accent);
  const on = pal.onAccent;
  an(T(c, k.head ?? '', { x: g.M, y: H * 0.34, w: g.w, size: 11 * u, name: 'Headline', color: on, face: head, align: 'center', maxLines: 3 }), E('rise', 100));
  if (k.cta) an(linkSticker(c, k.cta, W / 2, H * 0.6, { anchor: 'center', color: ink('#ffffff', pal.accent), icon: 'lucide:smartphone' }), E('pop', 600), loop('pulse', 1700));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.7, w: g.w, size: 3 * u, role: 'label', name: 'Brand', color: on, align: 'center', maxLines: 1 }), E('fade', 800));
  progress(c, n - 1, n, H * 0.86, on, withAlpha(on, 0.35));
  timing(c, 3500, { type: 'zoom', ms: 500 });
  fin(c, k);
}
void rad; void frame; void rr;
