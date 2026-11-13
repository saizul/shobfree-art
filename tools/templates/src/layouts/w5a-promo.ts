/** W5-A reels: promos, product drops, sales, launches, openings (9:16, animated). Original layouts. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, timing, done, rf, T, chip, frame, scrim, bleed, hf, brandLine, onC, mix, withAlpha, burst, tagD, boltD, crossD, twinkle, arcBand, poly, progress, F, type Pt } from './w5a-kit.ts';

/** Product drop: giant outlined drop number, product in a circle with a spinning dashed ring, name, price tag, reminder bar. */
export function r5Drop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'archivo');
  c.bg(rad(0.5, 0.42, 0.9, mix(pal.bg2, pal.accent, 0.12), pal.bg));
  an(T(c, k.labels?.num ?? '01', { x: g.M - 2 * u, y: g.safeT + 5 * u, w: W * 0.9, size: 48 * u, name: 'Drop number', color: pal.accent, face: F('archivo', 900, { lineH: 0.9, ls: -0.04 }), maxLines: 1, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.55), w: 0.35 * u } } }), E('fade', 0, 900));
  an(T(c, k.kicker ?? 'New drop', { x: g.M, y: g.safeT - 1 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.ink, align: 'right', maxLines: 1 }), E('pan-right', 200));
  const D = 70 * u, cx = W / 2, cy = H * 0.43;
  // dashed ring of 16 arc segments
  let ring = '';
  for (let i = 0; i < 16; i++) ring += arcBand(D + 12 * u, 0.9 * u, i * 22.5, i * 22.5 + 13);
  an(c.path(cx - D / 2 - 6 * u, cy - D / 2 - 6 * u, D + 12 * u, D + 12 * u, ring, pal.accent, 'Dashed ring'), E('fade', 300, 700), loop('spin', 16000));
  an(frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', k.labels?.photo, { name: 'Product photo' }), E('pop', 450, 700));
  const res = c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 9.5 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 1000)),
    k.sub ? an(T(c, k.sub, { x: g.M + 6 * u, y: 0, w: g.w - 12 * u, size: 3.6 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1300)) : null,
  ], { y0: cy + D / 2 + 9 * u, y1: H * 0.76, gap: () => 2.4 * u, anchor: 'top' });
  if (k.price) {
    const tw = 30 * u, th = 11 * u, tx = cx + D / 2 - tw + 4 * u, ty = cy + D / 2 - th - 2 * u;
    an(c.path(tx, ty, tw, th, tagD(tw, th), pal.accent, 'Price tag', { rot: -8 }), E('tumble', 1500, 800));
    an(T(c, k.price, { x: tx + th * 0.62, y: ty + th * 0.18, w: tw - th * 0.72, size: 5.6 * u, role: 'num', name: 'Price', color: pal.onAccent, align: 'center', maxLines: 1, maxH: th * 0.64, extra: { rot: -8 } }), E('tumble', 1500, 800));
  }
  const by = Math.max(res.bottom + 4 * u, H * 0.77);
  an(c.rect(g.M, by, g.w, 10 * u, pal.surface, 'Reminder bar', { radius: 5 * u }), E('rise', 1900));
  if (k.date) an(T(c, k.date, { x: g.M + 5 * u, y: by + 3.3 * u, w: g.w * 0.5, size: 3.2 * u, role: 'label', name: 'Date', color: pal.ink, maxLines: 1 }), E('rise', 1900));
  if (k.cta) an(chip(c, k.cta, { x: W - g.M - 1.5 * u, y: by + 1.5 * u, size: 2.9 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', padY: 2.2 * u }), E('pop', 2300), loop('pulse', 1600));
  brandLine(c, k.brand, { y: by + 13 * u, delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Marquee sale: two rotated repeating bands, huge percentage on a slow-spinning seal, headline, code, CTA. */
export function r5Marquee(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'anton');
  c.bg(lin(165, pal.accent, mix(pal.accent, pal.ink, 0.25)));
  const word = (k.labels?.band ?? 'SALE').toUpperCase();
  const rep = Array.from({ length: 7 }, () => word).join('  ·  ');
  const band = (y: number, rot: number, i: number, col: string, txt: string) => {
    const bh = 11 * u;
    an(c.rect(-W * 0.2, y, W * 1.4, bh, col, `Band ${i}`, { rot }), E(i % 2 ? 'pan-right' : 'pan', 100 + i * 150, 900));
    an(T(c, rep, { x: -W * 0.2, y: y + bh * 0.2, w: W * 1.4, size: 5.4 * u, name: `Band ${i} text`, color: txt, face: F('anton', 400, { lineH: 1.1 }), align: 'center', maxLines: 1, extra: { rot } }), E(i % 2 ? 'pan-right' : 'pan', 100 + i * 150, 900));
  };
  band(g.safeT + 6 * u, -7, 1, pal.ink, pal.bg);
  band(H * 0.78, 6, 2, pal.onAccent, pal.accent);
  const D = 64 * u, cx = W / 2, cy = H * 0.4;
  an(c.path(cx - D / 2, cy - D / 2, D, D, burst(D, 24, 0.9), pal.onAccent, 'Seal'), E('pop', 400, 600), loop('spin', 30000));
  if (k.off) an(T(c, k.off, { x: cx - D * 0.42, y: cy - D * 0.26, w: D * 0.84, size: 22 * u, name: 'Discount', color: pal.accent, face: head, align: 'center', maxLines: 1, maxH: D * 0.42 }), E('stomp', 800), loop('pulse', 1800));
  if (k.labels?.offLabel) an(T(c, k.labels.offLabel, { x: cx - D * 0.3, y: cy + D * 0.17, w: D * 0.6, size: 4.6 * u, role: 'label', name: 'Discount label', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 1100));
  const on = pal.onAccent;
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 8 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 2 }), E('rise', 1300)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w, size: 3.5 * u * s, name: 'Subheading', color: on, align: 'center', maxLines: 2 }), E('fade', 1600)) : null,
    k.cta ? an(chip(c, k.cta, { x: W / 2, y: 0, size: 3.4 * u * s, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 1900), loop('pulse', 1500)) : null,
  ], { y0: cy + D / 2 + 4 * u, y1: H * 0.77 - 2 * u, gap: () => 2.6 * u, anchor: 'middle' });
  if (k.note) an(T(c, k.note, { x: g.M, y: H * 0.86, w: g.w, size: 2.8 * u, role: 'label', name: 'Code', color: on, align: 'center', maxLines: 1 }), E('fade', 2200));
  timing(c, 6000);
  done(c);
}

/** New arrival / unboxing: open box art, product rising out of it, twinkles, headline, two benefit chips. */
export function r5Unbox(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(lin(180, pal.bg, pal.bg2));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 0)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 10 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('drop', 150)),
  ], { y0: g.safeT + 3 * u, y1: H * 0.3, gap: () => 2 * u, anchor: 'top' });
  const bw = 62 * u, bh = 34 * u, bx = W / 2 - bw / 2, byy = H * 0.66;
  const box = mix(pal.accent, pal.ink, 0.15), boxL = mix(pal.accent, '#ffffff', 0.18);
  // product (behind the box front) rises out
  const pw = 46 * u, ph = 52 * u;
  an(frame(c, W / 2 - pw / 2, byy - ph + 10 * u, pw, ph, 'rect', k.labels?.photo, { radius: 3 * u, name: 'Product photo', shadow: true }), E('rise', 900, 900, 'back-out'));
  an(c.path(bx - 4 * u, byy - 9 * u, 24 * u, 12 * u, poly([[0, 12 * u], [4 * u, 0], [24 * u, 0], [24 * u, 12 * u]]), boxL, 'Box flap left', { rot: -14 }), E('drop', 500));
  an(c.path(bx + bw - 20 * u, byy - 9 * u, 24 * u, 12 * u, poly([[0, 0], [20 * u, 0], [24 * u, 12 * u], [0, 12 * u]]), boxL, 'Box flap right', { rot: 14 }), E('drop', 600));
  an(c.rect(bx, byy, bw, bh, box, 'Box front', { radius: 1.2 * u }), E('rise', 300));
  an(c.rect(bx, byy + bh * 0.42, bw, 4 * u, mix(box, '#000000', 0.18), 'Box tape'), E('wipe', 700));
  if (k.labels?.boxText) an(T(c, k.labels.boxText, { x: bx + 4 * u, y: byy + bh * 0.62, w: bw - 8 * u, size: 3 * u, role: 'label', name: 'Box text', color: onC(box), align: 'center', maxLines: 1 }), E('fade', 900));
  for (let i = 0; i < 5; i++) {
    const s = (3 + r() * 4) * u, x = W * (0.12 + r() * 0.76), y = H * (0.3 + r() * 0.22);
    an(c.path(x, y, s, s, twinkle(s), i % 2 ? pal.accent : pal.accent2, `Twinkle ${i + 1}`), E('pop', 1500 + i * 120), loop('breathe', 1800 + i * 200));
  }
  const items = (k.items ?? []).slice(0, 2);
  items.forEach((it, i) => an(chip(c, it, { x: i ? W / 2 + 1.5 * u : W / 2 - 1.5 * u, y: byy + bh + 4 * u, size: 2.8 * u, bg: pal.surface, color: pal.ink, anchor: i ? 'left' : 'right', maxW: g.w / 2 - 4 * u }), E('rise', 2000 + i * 200)));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: byy + bh + 13 * u, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 2500), loop('pulse', 1600));
  timing(c, 6500);
  done(c);
}

/** Was / now: page 1 old price gets struck through; page 2 new price stomps in with the saving (push). */
export function r5WasNow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bebas');
  const fw = 66 * u, fh = 66 * u, fx = W / 2 - fw / 2, fy = H * 0.12;
  let first: Obj | undefined;
  const pages: [string, boolean][] = [[k.labels?.was ?? 'Was', false], [k.labels?.now ?? 'Now', true]];
  pages.forEach(([lab, now], i) => {
    if (i) c.newPage('Now'); else c.page.name = 'Was';
    c.bg(now ? pal.accent : pal.bg);
    const ink = now ? pal.onAccent : pal.ink;
    an(c.rect(fx - 2.5 * u, fy - 2.5 * u, fw + 5 * u, fh + 5 * u, now ? pal.onAccent : pal.surface, 'Photo mat', { radius: 4 * u }), E('fade', 0, 400));
    const ph = first ? c.add({ ...first, id: c.nid() }) : (first = frame(c, fx, fy, fw, fh, 'rect', k.labels?.photo, { radius: 3 * u, name: 'Product photo' }));
    an(ph, now ? E('pop', 100, 500) : E('fade', 0, 500));
    an(T(c, lab, { x: g.M, y: fy + fh + 7 * u, w: g.w, size: 4 * u, role: 'label', name: 'Label', color: ink, align: 'center', maxLines: 1 }), E('fade', 300));
    const pr = T(c, now ? k.price : k.old, { x: g.M, y: fy + fh + 13 * u, w: g.w, size: 26 * u, name: 'Price', color: now ? ink : pal.muted, face: head, align: 'center', maxLines: 1, ...(now ? {} : { extra: { strike: true } }) });
    an(pr, now ? E('stomp', 600) : E('rise', 400), now ? loop('pulse', 1400) : undefined);
    if (!now) {
      an(c.path(W - g.M - 9 * u, pr.y + pr.h * 0.25, 10 * u, 10 * u, crossD(10 * u, 10 * u), pal.accent, 'Cross'), E('pop', 1000), loop('wobble', 1800));
      if (k.head) an(T(c, k.head, { x: g.M, y: pr.y + pr.h + 6 * u, w: g.w, size: 5 * u, name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }), E('fade', 1300));
      timing(c, 4000);
    } else {
      const tail: Obj[] = [];
      let y = pr.y + pr.h + 4 * u;
      if (k.off) { const o = an(chip(c, k.off, { x: W / 2, y, size: 3.6 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 1100)); y = o[0].y + o[0].h + 3 * u; tail.push(...o); }
      if (k.cta) { const o = an(chip(c, k.cta, { x: W / 2, y, size: 3.2 * u, bg: ink, color: ink, anchor: 'center', stroke: ink }), E('rise', 1600)); y = o[0].y + o[0].h + 4 * u; }
      brandLine(c, k.brand, { color: ink, delay: 1900, y: Math.max(y, H * 0.84) });
      timing(c, 5000, { type: 'push', ms: 500 });
    }
  });
  done(c);
}

/** Hanging price tags: three tags swing in on strings with item + price, headline above, CTA below. */
export function r5Tags(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'play');
  c.bg(pal.bg);
  an(c.rect(0, 0, W, 1.2 * u, pal.ink, 'Rail'), E('wipe', 0, 600));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 10 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 250)),
  ], { y0: g.safeT + 4 * u, y1: H * 0.3, gap: () => 2 * u, anchor: 'top' });
  const items = (k.items ?? []).slice(0, 3);
  const n = items.length || 1, tw = 26 * u, gap = (W - n * tw) / (n + 1);
  const cols = [pal.accent, pal.ink, pal.accent2];
  items.forEach((it, i) => {
    const [name, price] = it.split('|');
    const tx = gap + i * (tw + gap), drop = [H * 0.36, H * 0.44, H * 0.38][i]!, th = 40 * u;
    const col = cols[i % 3]!, on = onC(col);
    const d = 600 + i * 260;
    an(c.rect(tx + tw / 2 - 0.15 * u, 1.2 * u, 0.3 * u, drop - 1.2 * u + 4 * u, pal.muted, `String ${i + 1}`), E('drop', d - 100, 500));
    an(c.path(tx, drop, tw, th, poly([[tw / 2, 0], [tw, 8 * u], [tw, th], [0, th], [0, 8 * u]]), col, `Tag ${i + 1}`), E('drop', d, 800, 'bounce-out'));
    an(c.circle(tx + tw / 2, drop + 6 * u, 1.5 * u, pal.bg, `Tag ${i + 1} hole`), E('drop', d, 800, 'bounce-out'));
    an(T(c, name, { x: tx + 2 * u, y: drop + 12 * u, w: tw - 4 * u, size: 3.2 * u, name: `Tag ${i + 1} item`, color: on, align: 'center', maxLines: 3, maxH: 12 * u }), E('drop', d, 800, 'bounce-out'));
    if (price) an(T(c, price, { x: tx + 1.5 * u, y: drop + 26 * u, w: tw - 3 * u, size: 7 * u, role: 'num', name: `Tag ${i + 1} price`, color: on, align: 'center', maxLines: 1, maxH: 10 * u }), E('drop', d, 800, 'bounce-out'));
  });
  const yb = H * 0.44 + 40 * u + 7 * u;
  if (k.sub) an(T(c, k.sub, { x: g.M, y: yb, w: g.w, size: 3.6 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1700));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: yb + 11 * u, size: 3.3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 2000), loop('pulse', 1600));
  brandLine(c, k.brand, { delay: 2300 });
  timing(c, 6500);
  done(c);
}

/** Flash sale: neon bolts, flickering title, hour / minute / second tiles, promo code ticket. */
export function r5Flash(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'monoton');
  const glow = pal.accent;
  c.bg(rad(0.5, 0.35, 1, mix(pal.bg, glow, 0.14), pal.bg));
  an(c.path(-6 * u, H * 0.05, 40 * u, 60 * u, boltD(40 * u, 60 * u), withAlpha(glow, 0.22), 'Bolt left', { rot: -12 }), E('fade', 0, 500));
  an(c.path(W - 30 * u, H * 0.58, 36 * u, 54 * u, boltD(36 * u, 54 * u), withAlpha(pal.accent2, 0.22), 'Bolt right', { rot: 14 }), E('fade', 100, 500));
  const bs = 18 * u;
  an(c.path(W / 2 - bs / 2, g.safeT + 3 * u, bs, bs * 1.4, boltD(bs, bs * 1.4), glow, 'Bolt'), E('neon', 200), loop('neon', 2600));
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M - 2 * u, y: 0, w: g.w + 4 * u, size: 12 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3, extra: { glow: { c: glow, blur: 2.4 * u } } }), E('neon', 500)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1100)) : null,
  ], { y0: g.safeT + 30 * u, y1: H * 0.52, gap: () => 3 * u, anchor: 'middle' });
  const parts = (k.time ?? '05:59:59').split(':');
  const labs = (k.labels?.units ?? 'hours|mins|secs').split('|');
  const tw = 22 * u, gap = 4 * u, total = parts.length * tw + (parts.length - 1) * gap;
  parts.forEach((p, i) => {
    const x = W / 2 - total / 2 + i * (tw + gap), y = H * 0.56;
    an(c.rect(x, y, tw, 24 * u, pal.surface, `Tile ${i + 1}`, { radius: 2.5 * u, stroke: { c: withAlpha(glow, 0.7), w: 0.4 * u } }), E('pop', 1300 + i * 150));
    an(T(c, p, { x, y: y + 3 * u, w: tw, size: 12 * u, role: 'num', name: `Tile ${i + 1} value`, color: pal.ink, align: 'center', maxLines: 1, maxH: 14 * u }), E('pop', 1300 + i * 150));
    an(T(c, labs[i] ?? '', { x, y: y + 17.5 * u, w: tw, size: 2.4 * u, role: 'label', name: `Tile ${i + 1} unit`, color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1500 + i * 150));
  });
  if (k.note) {
    const y = H * 0.56 + 32 * u;
    an(c.rect(g.M + 6 * u, y, g.w - 12 * u, 11 * u, { t: 'none' }, 'Code ticket', { radius: 2 * u, stroke: { c: glow, w: 0.45 * u, dash: [1.6 * u, 1.1 * u] } }), E('wipe', 2000));
    an(T(c, k.note, { x: g.M + 8 * u, y: y + 3.4 * u, w: g.w - 16 * u, size: 3.4 * u, role: 'label', name: 'Code', color: pal.ink, align: 'center', maxLines: 1 }), E('fade', 2300));
  }
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.8, size: 3.2 * u, bg: glow, color: pal.onAccent, anchor: 'center' }), E('pop', 2700), loop('pulse', 1500));
  timing(c, 6500);
  done(c);
}

/** The edit: three product cards fan out (rotated), headline, chips, CTA. */
export function r5Fan(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bodoniIt');
  c.bg(pal.bg);
  an(c.circle(W / 2, H * 0.47, 46 * u, pal.deco, 'Halo'), E('pop', 0, 700), loop('breathe', 4200));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.1 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 11 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 250)),
  ], { y0: g.safeT + 3 * u, y1: H * 0.28, gap: () => 1.5 * u, anchor: 'top' });
  const cw = 40 * u, ch = 54 * u, cy = H * 0.47;
  const hints = (k.labels?.photos ?? k.labels?.photo ?? '').split(',');
  ([[-26, -12, 0], [26, 12, 1], [0, 0, 2]] as [number, number, number][]).forEach(([dx, rot, i]) => {
    const x = W / 2 + dx * u - cw / 2, y = cy - ch / 2 + (i === 2 ? -3 * u : 3 * u);
    an(c.rect(x - 1.6 * u, y - 1.6 * u, cw + 3.2 * u, ch + 3.2 * u, '#ffffff', `Card ${i + 1}`, { rot, radius: 2.5 * u, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 700 + i * 250, 800, 'back-out'));
    an(frame(c, x, y, cw, ch, 'rect', hints[i] || hints[0] || undefined, { radius: 1.8 * u, rot, name: `Card ${i + 1} photo` }), E('rise', 700 + i * 250, 800, 'back-out'));
  });
  const items = (k.items ?? []).slice(0, 3);
  const y0 = cy + ch / 2 + 9 * u;
  let x = 0;
  const made = items.map((it, i) => chip(c, it, { x: 0, y: y0, size: 2.7 * u, bg: pal.surface, color: pal.ink, name: `Chip ${i + 1}` }));
  const tot = made.reduce((s, [b]) => s + b.w, 0) + (made.length - 1) * 2 * u;
  x = W / 2 - tot / 2;
  made.forEach(([b, t], i) => { const dx = x - b.x; b.x += dx; t.x += dx; x += b.w + 2 * u; an([b, t], E('pop', 1600 + i * 150)); });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: y0 + 11 * u, size: 3.3 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('rise', 2200));
  brandLine(c, k.brand, { delay: 2500 });
  timing(c, 6500);
  done(c);
}

/** Product launch, 4 pages: teaser (pulsing mark) -> photo reveal -> three features -> CTA end card. */
export function r5Launch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'urban');
  // 1 teaser
  c.page.name = 'Teaser';
  c.bg('#0b0b0f');
  const bgp = c.photoBg(0, 0, W, H, k.labels?.photo, { filters: { blur: 0.5, brightness: -0.1 } });
  if (bgp) an(bgp, E('fade', 0, 900));
  c.rect(0, 0, W, H, withAlpha('#0b0b0f', 0.62), 'Dim');
  const D = 46 * u;
  an(c.path(W / 2 - D / 2, H * 0.2, D, D, A.ring(D, D, 1.2 * u), pal.accent, 'Ring'), E('pop', 200, 600), loop('pulse', 1400));
  an(c.circle(W / 2, H * 0.2 + D / 2, 6 * u, pal.accent, 'Dot'), E('pop', 400, 500), loop('breathe', 1600));
  an(T(c, k.kicker ?? 'Something new is coming', { x: g.M, y: H * 0.47, w: g.w, size: 10 * u, name: 'Teaser', color: '#ffffff', face: head, align: 'center', maxLines: 4, maxH: H * 0.26 }), E('rise', 600, 800));
  an(T(c, k.labels?.soon ?? 'Coming soon', { x: g.M, y: H * 0.76, w: g.w, size: 3.2 * u, role: 'label', name: 'Soon', color: '#ffffff', align: 'center', maxLines: 1 }), E('fade', 1100));
  progress(c, 0, 4, H * 0.84, pal.accent, withAlpha('#ffffff', 0.3));
  timing(c, 3600);
  // 2 reveal
  c.newPage('Reveal');
  bleed(c, k.labels?.photo);
  scrim(c, H * 0.45, H, 0.85);
  an(T(c, k.head, { x: g.M, y: H * 0.62, w: g.w, size: 12 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 2, maxH: H * 0.16 }), E('rise', 300));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: H * 0.79, w: g.w * 0.86, size: 3.6 * u, name: 'Subheading', color: '#ffffff', maxLines: 2 }), E('fade', 800));
  progress(c, 1, 4, H * 0.89, '#ffffff', withAlpha('#ffffff', 0.35));
  timing(c, 4000, { type: 'zoom', ms: 500 });
  // 3 features
  c.newPage('Features', pal.bg);
  an(T(c, k.labels?.featTitle ?? 'Why you will love it', { x: g.M, y: g.safeT + 6 * u, w: g.w, size: 7 * u, name: 'Features title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 100));
  const icons = k.icons ?? ['lucide:zap', 'lucide:leaf', 'lucide:shield-check'];
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const y = H * 0.3 + i * 30 * u, d = 500 + i * 300;
    an(c.rect(g.M, y, g.w, 24 * u, pal.surface, `Feature ${i + 1} card`, { radius: 3 * u }), E('pan', d));
    an(c.circle(g.M + 11 * u, y + 12 * u, 7 * u, pal.accent, `Feature ${i + 1} disc`), E('pop', d + 150));
    an(c.icon(icons[i % icons.length]!, g.M + 7 * u, y + 8 * u, 8 * u, pal.onAccent, `Feature ${i + 1} icon`), E('pop', d + 150));
    an(T(c, it, { x: g.M + 22 * u, y: y + 5 * u, w: g.w - 26 * u, size: 4.6 * u, name: `Feature ${i + 1}`, color: pal.ink, maxLines: 2, maxH: 14 * u }), E('pan', d));
  });
  progress(c, 2, 4, H * 0.89, pal.accent, pal.deco);
  timing(c, 5000, { type: 'slide', ms: 500 });
  // 4 end card
  c.newPage('End card', pal.accent);
  an(T(c, k.labels?.end ?? 'Available now', { x: g.M, y: H * 0.34, w: g.w, size: 11 * u, name: 'End title', color: pal.onAccent, face: head, align: 'center', maxLines: 2 }), E('stomp', 200));
  if (k.price) an(T(c, k.price, { x: g.M, y: H * 0.5, w: g.w, size: 6 * u, role: 'num', name: 'Price', color: pal.onAccent, align: 'center', maxLines: 1 }), E('rise', 600));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.6, size: 3.6 * u, bg: pal.onAccent, color: pal.accent, anchor: 'center' }), E('pop', 900), loop('pulse', 1500));
  if (k.web) an(T(c, k.web, { x: g.M, y: H * 0.72, w: g.w, size: 3.2 * u, role: 'label', name: 'Website', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 1200));
  timing(c, 4000, { type: 'push', ms: 500 });
  done(c);
}

/** Grand opening: ribbon with a bow across the page, confetti, script title, date + address card. */
export function r5Opening(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'yellowtail');
  c.bg(rad(0.5, 0.4, 0.9, pal.bg2, pal.bg));
  an(c.path(0, 0, W, H * 0.6, A.confetti(W, H * 0.6, r, 50, 1.3 * u), pal.accent2, 'Confetti', { opacity: 0.9 }), E('drop', 1200, 900));
  an(T(c, k.kicker ?? 'You are invited', { x: g.M, y: g.safeT + 6 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 0));
  an(T(c, k.head, { x: g.M - 2 * u, y: g.safeT + 13 * u, w: g.w + 4 * u, size: 16 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, maxH: H * 0.24 }), E('pop', 200, 700));
  const ry = H * 0.47, rh = 9 * u, rc = pal.accent;
  an(c.rect(0, ry, W / 2, rh, rc, 'Ribbon left'), E('pan', 700, 700));
  an(c.rect(W / 2, ry, W / 2, rh, rc, 'Ribbon right'), E('pan-right', 700, 700));
  const lw = 22 * u, lh = 16 * u, dark = mix(rc, '#000000', 0.2);
  const loopD = (flip: boolean) => { const p: Pt[] = [[0, lh / 2], [lw, 0], [lw * 0.8, lh / 2], [lw, lh]]; return poly(flip ? p.map(([x, y]) => [lw - x, y] as Pt) : p); };
  an(c.path(W / 2 - lw, ry + rh / 2 - lh / 2, lw, lh, loopD(true), dark, 'Bow loop left'), E('pop', 1300));
  an(c.path(W / 2, ry + rh / 2 - lh / 2, lw, lh, loopD(false), dark, 'Bow loop right'), E('pop', 1300));
  an(c.path(W / 2 - 9 * u, ry + rh / 2, 8 * u, 20 * u, poly([[4 * u, 0], [8 * u, 0], [3 * u, 20 * u], [0, 17 * u]]), rc, 'Bow tail left'), E('drop', 1400));
  an(c.path(W / 2 + 1 * u, ry + rh / 2, 8 * u, 20 * u, poly([[0, 0], [4 * u, 0], [8 * u, 17 * u], [5 * u, 20 * u]]), rc, 'Bow tail right'), E('drop', 1400));
  an(c.circle(W / 2, ry + rh / 2, 4.5 * u, mix(rc, '#ffffff', 0.15), 'Bow knot'), E('pop', 1450), loop('pulse', 2000));
  const cy = ry + 30 * u;
  an(c.rect(g.M, cy, g.w, 32 * u, pal.surface, 'Details card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 3 * u } }), E('rise', 1700));
  c.fitStack((s) => [
    k.date ? an(T(c, k.date, { x: g.M + 5 * u, y: 0, w: g.w - 10 * u, size: 5.4 * u * s, name: 'Date', color: pal.ink, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('rise', 1900)) : null,
    k.time ? an(T(c, k.time, { x: g.M + 5 * u, y: 0, w: g.w - 10 * u, size: 3.4 * u * s, role: 'label', name: 'Time', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 2100)) : null,
    k.place ? an(T(c, k.place, { x: g.M + 5 * u, y: 0, w: g.w - 10 * u, size: 3.4 * u * s, name: 'Address', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 2300)) : null,
  ], { y0: cy + 4 * u, y1: cy + 28 * u, gap: () => 1.8 * u, anchor: 'middle' });
  if (k.note) an(T(c, k.note, { x: g.M, y: cy + 36 * u, w: g.w, size: 3.2 * u, name: 'Note', color: pal.ink, align: 'center', maxLines: 2 }), E('fade', 2600));
  timing(c, 6500);
  done(c);
}
