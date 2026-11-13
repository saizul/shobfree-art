/** W6-B stories (9:16), modern tier: Swiss grid, glassmorphism, Y2K window, brutalist boxes, duotone, kinetic type rows. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, an, loop, rf, T, chip, frame, bleed, F, mix, withAlpha, tone, fin, ink, contrast, rule, linkSticker, btn, y2kStar, gridFloor, filt, wash, rr, slashes } from './w6b-kit.ts';

/** Swiss grid: faint 6-column grid, giant numeral, red block, flush-left grotesk headline, two text columns, base rule. */
export function s6Swiss(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const grot = F(k.labels?.hf ?? 'archivo', 900, { lineH: 0.92, ls: -0.035 });
  c.bg(pal.bg);
  const col = g.w / 6;
  for (let i = 0; i <= 6; i++) an(c.rect(g.M + i * col - 0.06 * u, 0, Math.max(1.5, 0.12 * u), H, withAlpha(pal.ink, 0.08), `Grid ${i + 1}`), E('fade', i * 40, 500));
  an(c.rect(g.M + col * 3, g.safeT, col * 3 + g.M, 46 * u, pal.accent, 'Colour block'), E('wipe', 200, 700));
  const numT = T(c, k.labels?.num ?? '01', { x: g.M - 1.5 * u, y: g.safeT - 4 * u, w: col * 4, size: 40 * u, name: 'Numeral', color: pal.ink, face: grot, maxLines: 1 });
  c.overlapOk.add(numT.id);
  an(numT, E('rise', 300, 800));
  if (k.kicker) an(T(c, k.kicker, { x: g.M + col * 3 + 3 * u, y: g.safeT + 3 * u, w: col * 3 - 4 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 3, face: F('inter', 700, { ls: 0.04, upper: true, lineH: 1.25 }) }), E('fade', 700));
  if (k.date) an(T(c, k.date, { x: g.M + col * 3 + 3 * u, y: g.safeT + 36 * u, w: col * 3 - 4 * u, size: 3.4 * u, name: 'Date', color: pal.onAccent, weight: 700, maxLines: 2, face: F('inter', 700) }), E('fade', 800));
  const ht = T(c, k.head, { x: g.M, y: g.safeT + 56 * u, w: g.w, size: 13 * u, name: 'Headline', color: pal.ink, face: grot, maxLines: 4, maxH: 54 * u });
  an(ht, E('rise', 900, 800));
  const y = ht.y + ht.h + 6 * u;
  an(rule(c, g.M, y, g.w, pal.ink, 0.35, 'Rule'), E('wipe', 1200));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: y + 3 * u, w: col * 3 - 3 * u, size: 3 * u, name: 'Column 1', color: pal.ink, maxLines: 6, face: F('inter', 500, { lineH: 1.35 }) }), E('fade', 1400));
  if (k.note) an(T(c, k.note, { x: g.M + col * 3, y: y + 3 * u, w: col * 3, size: 3 * u, name: 'Column 2', color: pal.muted, maxLines: 6, face: F('inter', 400, { lineH: 1.35 }) }), E('fade', 1500));
  const by = H * 0.83;
  an(rule(c, g.M, by, g.w, pal.ink, 0.35, 'Base rule'), E('wipe', 1700));
  if (k.place) an(T(c, k.place, { x: g.M, y: by + 2 * u, w: col * 4, size: 2.8 * u, name: 'Place', color: pal.ink, weight: 700, maxLines: 1, face: F('inter', 700) }), E('fade', 1800));
  if (k.cta) an(T(c, k.cta + ' →', { x: g.M + col * 3, y: by + 2 * u, w: col * 3, size: 2.8 * u, name: 'Call to action', color: pal.accent, weight: 700, align: 'right', maxLines: 1, face: F('inter', 700) }), E('fade', 1900));
  fin(c, k, 6500);
}

/** Glassmorphism: gradient-mesh blobs behind a frosted card with icon chips, headline and button. */
export function s6Glass(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u, r } = c;
  const g = rf(c, 8);
  const head = F(k.labels?.hf ?? 'sora', 800, { lineH: 1.02, ls: -0.02 });
  c.bg(pal.bg);
  const blobs: [number, number, number, string][] = [[-20, 8, 95, pal.accent], [55, 30, 85, pal.accent2], [-10, 62, 90, mix(pal.accent, pal.accent2, 0.5)], [60, 80, 70, pal.accent]];
  blobs.forEach(([x, y, d, col], i) => an(c.ellipse(x * u, (y / 100) * H, d * u, d * u, rad(0.5, 0.5, 0.5, withAlpha(col, 0.85), withAlpha(col, 0)), `Mesh blob ${i + 1}`), E('fade', i * 150, 1000), i === 1 ? loop('breathe', 6000) : undefined));
  void r;
  const cx = 8 * u, cw = W - 16 * u, cy = g.safeT + 20 * u, ch = H * 0.58;
  const glass = c.rect(cx, cy, cw, ch, pal.dark ? withAlpha(pal.bg, 0.62) : withAlpha('#ffffff', 0.55), 'Glass card', { radius: 6 * u, stroke: { c: withAlpha('#ffffff', 0.55), w: 0.3 * u }, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 2 * u, blur: 6 * u } });
  an(glass, E('rise', 400, 800));
  const fg = pal.ink;
  if (k.kicker) an(chip(c, k.kicker, { x: cx + 7 * u, y: cy + 7 * u, size: 2.6 * u, bg: withAlpha('#ffffff', pal.dark ? 0.18 : 0.7), color: fg, stroke: undefined }), E('pop', 700));
  const st = c.fitStack((s) => [
    an(T(c, k.head, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 10 * u * s, name: 'Headline', color: fg, face: head, maxLines: 4 }), E('rise', 800)),
    k.sub ? an(T(c, k.sub, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 3.5 * u * s, name: 'Subheading', color: fg, maxLines: 4 }), E('fade', 1000)) : null,
  ], { y0: cy + 18 * u, y1: cy + ch - 30 * u, gap: () => 4 * u, anchor: 'top' });
  const items = (k.items ?? []).slice(0, 3), icons = k.icons ?? [];
  const iw = (cw - 14 * u - 4 * u) / 3, iy = Math.max(st.bottom + 6 * u, cy + ch - 26 * u);
  items.forEach((it, i) => {
    const x = cx + 7 * u + i * (iw + 2 * u), d = 1200 + i * 150;
    an(c.rect(x, iy, iw, 18 * u, withAlpha('#ffffff', pal.dark ? 0.14 : 0.6), `Widget ${i + 1}`, { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.5), w: 0.2 * u } }), E('pop', d));
    an(c.icon(icons[i] ?? 'lucide:sparkles', x + iw / 2 - 2.6 * u, iy + 3 * u, 5.2 * u, pal.dark ? pal.accent : pal.ink, `Widget ${i + 1} icon`), E('pop', d));
    an(T(c, it, { x: x + 1.5 * u, y: iy + 10 * u, w: iw - 3 * u, size: 2.5 * u, name: `Widget ${i + 1} text`, color: fg, weight: 700, align: 'center', maxLines: 2, maxH: 7 * u }), E('pop', d));
  });
  glass.h = Math.round(iy + 18 * u + 7 * u - cy);
  if (k.cta) an(btn(c, k.cta, W / 2, glass.y + glass.h + 6 * u, pal.ink, pal.bg, { size: 3.2 * u }), E('pop', 1800), loop('pulse', 1800));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Brand', color: fg, align: 'center', maxLines: 1 }), E('fade', 200));
  fin(c, k, 6500);
}

/** Y2K window: dark ground, chrome sparkles, perspective grid floor, retro OS photo window, bubbly headline, pill tags. */
export function s6Y2K(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = F(k.labels?.hf ?? 'righteous', 400, { lineH: 1.0 });
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.path(-10 * u, H * 0.72, W + 20 * u, H * 0.28, gridFloor(W + 20 * u, H * 0.28, 9, 10, 0.3 * u), withAlpha(pal.accent2, 0.55), 'Grid floor'), E('rise', 0, 900));
  [[8, 0.2, 12], [80, 0.12, 9], [86, 0.5, 15], [5, 0.62, 8]].forEach(([x, y, s], i) => an(c.path(x! * u, y! * H, s! * u, s! * u, y2kStar(s! * u), lin(135, '#ffffff', pal.accent, pal.accent2), `Sparkle ${i + 1}`), E('pop', 300 + i * 120), i % 2 ? loop('spin', 6000) : loop('pulse', 1800)));
  const wx = 10 * u, ww = W - 20 * u, wy = g.safeT + 8 * u, wh = 70 * u, bar = 6 * u;
  an(c.rect(wx, wy, ww, wh + bar, pal.surface, 'Window', { radius: 2 * u, stroke: { c: pal.accent, w: 0.5 * u }, shadow: { c: withAlpha(pal.accent2, 0.6), x: 1.6 * u, y: 1.6 * u, blur: 0 } }), E('pop', 200, 700));
  an(c.rect(wx, wy, ww, bar, pal.accent, 'Title bar', { radius: 2 * u }), E('pop', 200, 700));
  [0, 1, 2].forEach((i) => an(c.circle(wx + ww - 4 * u - i * 3.6 * u, wy + bar / 2, 1.1 * u, pal.onAccent, `Window dot ${i + 1}`), E('pop', 250, 700)));
  an(T(c, k.labels?.file ?? 'new_drop.jpg', { x: wx + 3 * u, y: wy + bar / 2 - 1.5 * u, w: ww - 20 * u, size: 2.2 * u, name: 'Window title', color: pal.onAccent, maxLines: 1, face: F('space-mono', 700) }), E('pop', 250, 700));
  an(frame(c, wx + 1.4 * u, wy + bar + 1.4 * u, ww - 2.8 * u, wh - 2.8 * u, 'rect', k.labels?.photo, { name: 'Window photo' }), E('fade', 500, 800));
  const st = c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 12 * u * s, name: 'Headline', color: pal.accent, face: head, align: 'center', maxLines: 3 }), E('bounce', 800, 900)),
    k.sub ? an(T(c, k.sub, { x: g.M + 2 * u, y: 0, w: g.w - 4 * u, size: 3.4 * u * s, name: 'Subheading', color: pal.ink, align: 'center', maxLines: 3 }), E('fade', 1100)) : null,
  ], { y0: wy + wh + bar + 6 * u, y1: H * 0.74, gap: () => 3 * u, anchor: 'top' });
  const tags = (k.items ?? []).slice(0, 3);
  let tx = 0; const pills: ReturnType<typeof chip>[] = [];
  tags.forEach((t, i) => { const pc = ink(pal.bg, i === 1 ? pal.accent2 : pal.accent, 4.5); const p = chip(c, t, { x: 0, y: st.bottom + 4 * u, size: 2.6 * u, bg: pal.bg, color: pc, name: `Tag ${i + 1}`, face: F('space-mono', 700, { upper: true }) }); p[0].stroke = { c: pc, w: Math.max(2, 0.25 * u) }; pills.push(p); tx += p[0].w + 2 * u; });
  let px = W / 2 - (tx - 2 * u) / 2;
  pills.forEach((p, i) => { p[0].x = px; p[1].x = px + (p[0].w - p[1].w) / 2; px += p[0].w + 2 * u; an(p, E('pop', 1300 + i * 120)); });
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.8, pal.accent, pal.onAccent, { size: 3.2 * u, face: F('space-mono', 700, { upper: true }) }), E('pop', 1800), loop('pulse', 1600));
  fin(c, k, 6500);
}

/** Brutalist boxes: thick black borders, mono labels, giant caps headline box, bordered photo, price box, stripe band, tilted sticker. */
export function s6Brutal(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 6);
  const blk = '#111111', t = 0.9 * u;
  const paper = pal.dark ? '#f4f4f0' : pal.surface;
  const mono = F('space-mono', 700, { lineH: 1.2 });
  const big = F(k.labels?.hf ?? 'archivo-black', 400, { lineH: 0.95, ls: -0.02 });
  c.bg(pal.bg);
  const box = (x: number, y: number, w: number, h: number, fill: string, name: string) => c.rect(x, y, w, h, fill, name, { stroke: { c: blk, w: t } });
  const x0 = g.M, w0 = g.w;
  an(box(x0, g.safeT, w0, 8 * u, paper, 'Label bar'), E('wipe', 0, 500));
  an(T(c, k.kicker ?? 'Notice', { x: x0 + 2.5 * u, y: g.safeT + 2.4 * u, w: w0 * 0.6, size: 2.6 * u, name: 'Kicker', color: blk, maxLines: 1, face: { ...mono, upper: true } }), E('wipe', 0, 500));
  if (k.date) an(T(c, k.date, { x: x0 + w0 * 0.5, y: g.safeT + 2.4 * u, w: w0 * 0.5 - 2.5 * u, size: 2.6 * u, name: 'Date', color: blk, align: 'right', maxLines: 1, face: { ...mono, upper: true } }), E('wipe', 0, 500));
  const hy = g.safeT + 10 * u;
  const hb = box(x0, hy, w0, 44 * u, pal.accent, 'Headline box');
  an(hb, E('wipe', 200, 600));
  const ht = T(c, k.head, { x: x0 + 4 * u, y: hy + 4 * u, w: w0 - 8 * u, size: 14 * u, name: 'Headline', color: ink(pal.accent, pal.onAccent), face: { ...big, upper: true }, maxLines: 4, maxH: 60 * u });
  an(ht, E('stomp', 500));
  hb.h = Math.round(ht.h + 8 * u);
  const py = hy + hb.h + 2 * u, pw = w0 * 0.6, phh = 58 * u;
  an(box(x0, py, pw, phh, paper, 'Photo box'), E('rise', 700));
  an(frame(c, x0 + t / 2, py + t / 2, pw - t, phh - t, 'rect', k.labels?.photo, { name: 'Photo' }), E('rise', 700));
  const rx = x0 + pw + 2 * u, rw = w0 - pw - 2 * u;
  an(box(rx, py, rw, phh * 0.55, '#ffffff', 'Price box'), E('rise', 900));
  an(T(c, k.price ?? k.off ?? '', { x: rx + 2 * u, y: py + 3 * u, w: rw - 4 * u, size: 9 * u, name: 'Price', color: blk, face: big, maxLines: 1, maxH: phh * 0.22 }), E('pop', 1100));
  if (k.old) an(T(c, k.old, { x: rx + 2 * u, y: py + phh * 0.4, w: rw - 4 * u, size: 2.8 * u, name: 'Note', color: blk, face: mono, maxLines: 2 }), E('fade', 1200));
  const sy = py + phh * 0.55 + 2 * u, sh = phh * 0.45 - 2 * u;
  an(box(rx, sy, rw, sh, blk, 'Stripe box'), E('rise', 1000));
  an(c.path(rx + t, sy + t, rw - 2 * t, sh - 2 * t, slashes(rw - 2 * t, sh - 2 * t, 6, 0.4), pal.accent, 'Stripes'), E('wipe', 1100));
  const by = py + phh + 2 * u;
  const bb = box(x0, by, w0, 10 * u, paper, 'Body box');
  an(bb, E('rise', 1300));
  const bt = T(c, k.sub ?? '', { x: x0 + 3 * u, y: by + 2.6 * u, w: w0 - 6 * u, size: 3 * u, name: 'Body', color: blk, maxLines: 4, face: F('space-mono', 400, { lineH: 1.3 }) });
  an(bt, E('fade', 1400));
  bb.h = Math.round(bt.h + 5.2 * u);
  if (k.cta) {
    const cy = by + bb.h + 2 * u;
    an(box(x0, cy, w0, 10 * u, blk, 'Button box'), E('rise', 1600));
    an(T(c, `${k.cta} →`, { x: x0 + 3 * u, y: cy + 2.8 * u, w: w0 - 6 * u, size: 3.4 * u, name: 'Button text', color: ink(blk, pal.dark ? pal.accent : pal.bg), maxLines: 1, face: { ...mono, upper: true } }), E('rise', 1600));
  }
  if (k.note) {
    const S = 22 * u, sx = x0 + pw - S * 0.75, sy2 = hy + hb.h + 6 * u;
    an(c.circle(sx + S / 2, sy2 + S / 2, S / 2, '#ffffff', 'Sticker', { stroke: { c: blk, w: t } }), E('stomp', 1800), loop('wobble', 2400));
    const ntx = T(c, k.note, { x: sx + 3 * u, y: sy2 + S * 0.3, w: S - 6 * u, size: 3 * u, name: 'Sticker text', color: blk, align: 'center', maxLines: 3, maxH: S * 0.44, face: { ...mono, upper: true }, extra: { rot: -12 } });
    ntx.y = Math.round(sy2 + (S - ntx.h) / 2);
    an(ntx, E('stomp', 1800));
    c.overlapOk.add(ntx.id);
  }
  fin(c, k, 6500);
}

/** Duotone: grayscale photo mapped to two colours (screen + multiply), giant headline on a solid foot band, round badge. */
export function s6Duotone(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = F(k.labels?.hf ?? 'anton', 400, { lineH: 0.95, scale: 1.08 });
  const dark = k.labels?.dark ?? mix(pal.accent, '#000000', 0.55), light = k.labels?.light ?? mix(pal.accent2, '#ffffff', 0.25);
  c.bg(dark);
  const ph = H * 0.66;
  const p = bleed(c, k.labels?.photo, 0, ph);
  filt(p, { grayscale: true, contrast: 0.15 });
  an(p, E('fade', 0, 900));
  an(wash(c, 0, 0, W, ph, dark, 'screen', 1, 'Duotone shadows'), E('fade', 0, 900));
  an(wash(c, 0, 0, W, ph, light, 'multiply', 1, 'Duotone highlights'), E('fade', 0, 900));
  an(c.rect(0, ph, W, H - ph, dark, 'Foot band'), E('fade', 0, 600));
  const fg = ink(dark, light, 4.5);
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, size: 2.8 * u, bg: dark, color: ink(dark, light) }), E('pan', 300));
  const ht = T(c, k.head, { x: g.M, y: ph + 4 * u, w: g.w, size: 16 * u, name: 'Headline', color: fg, face: { ...head, upper: true }, maxLines: 2, maxH: 34 * u });
  an(ht, E('rise', 500, 800));
  const y = ht.y + ht.h + 3 * u;
  if (k.sub) an(T(c, k.sub, { x: g.M, y, w: g.w * 0.66, size: 3.2 * u, name: 'Subheading', color: fg, maxLines: 3 }), E('fade', 900));
  if (k.cta) an(btn(c, k.cta, W - g.M, y, light, ink(light, dark), { anchor: 'right', size: 2.8 * u }), E('pop', 1200), loop('pulse', 1800));
  if (k.off) {
    const D = 26 * u, bx = W - g.M - D, by = ph - D * 0.7;
    an(c.circle(bx + D / 2, by + D / 2, D / 2, light, 'Badge', { stroke: { c: dark, w: 0.6 * u } }), E('pop', 1000), loop('spin', 9000));
    an(T(c, k.off, { x: bx + 3 * u, y: by + D * 0.3, w: D - 6 * u, size: 6 * u, name: 'Badge text', color: ink(light, dark), face: head, align: 'center', maxLines: 2, maxH: D * 0.45 }), E('pop', 1000));
  }
  fin(c, k, 6500);
}

/** Kinetic rows: repeated word rows in two tints (pan in alternately), photo sticker in the middle, CTA at the foot. */
export function s6Kinetic(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 6);
  const big = F(k.labels?.hf ?? 'anton', 400, { lineH: 0.9, scale: 1.08 });
  c.bg(pal.accent);
  const word = (k.labels?.word ?? k.head ?? 'NEW').toUpperCase();
  const a = pal.onAccent, b = contrast(mix(a, pal.accent, 0.45), pal.accent) >= 3 ? mix(a, pal.accent, 0.45) : a;
  const rows = 8, top = g.safeT - 2 * u, rh = (H * 0.78 - top) / rows;
  const D = rh * 2.9, dx = W / 2 - D / 2, dy = top + rh * 2 + (rh * 3 - D) / 2;
  for (let i = 0; i < rows; i++) {
    if (i >= 2 && i <= 4) continue;
    const t = T(c, i % 2 ? `${word} ${word}` : `${word} ${word} ${word}`, { x: 2 * u, y: top + i * rh, w: W - 4 * u, size: rh * 0.82, name: `Word row ${i + 1}`, color: i % 2 ? b : a, face: big, align: i % 2 ? 'right' : 'left', maxLines: 1 });
    an(t, E(i % 2 ? 'pan-right' : 'pan', i * 90, 900));
  }
  an(c.circle(W / 2, dy + D / 2, D / 2 + 1.6 * u, pal.onAccent, 'Sticker edge'), E('pop', 900));
  [[g.M, dy + D * 0.15, 14], [W - g.M - 18 * u, dy + D * 0.55, 18]].forEach(([x, y, z], i) => an(c.path(x!, y!, z! * u, z! * u, y2kStar(z! * u, 0.09), pal.onAccent, `Spark ${i + 1}`), E('pop', 1000 + i * 150), loop('spin', 7000)));
  an(frame(c, dx, dy, D, D, 'circle', k.labels?.photo, { name: 'Sticker photo' }), E('pop', 950), loop('breathe', 4800));
  const fy = H * 0.79;
  an(c.rect(0, fy - 2 * u, W, H - fy + 2 * u, pal.onAccent, 'Foot panel'), E('wipe', 1200));
  const fg = ink(pal.onAccent, pal.accent);
  if (k.sub) an(T(c, k.sub, { x: g.M, y: fy + 1 * u, w: g.w * 0.62, size: 3.2 * u, name: 'Subheading', color: fg, maxLines: 3, weight: 700 }), E('fade', 1400));
  if (k.cta) an(btn(c, k.cta, W - g.M, fy + 1 * u, pal.accent, pal.onAccent, { anchor: 'right', size: 2.8 * u }), E('pop', 1600));
  fin(c, k, 6000);
}
void rr;
