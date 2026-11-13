/** W6-B Pinterest pins (2:3): editorial card, mood board, colour palette, guide cover, itinerary route, listicle, shop the look, how-to, comparison, Swiss tip, duotone, glass checklist. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, an, loop, rf, T, chip, frame, bleed, hf, F, mix, withAlpha, tone, fin, ink, contrast, rule, btn, archRing, filt, wash, pinD, dashes, checkD, crossD, rr, type Pt } from './w6b-kit.ts';

const split = (s?: string) => (s ?? '').split('|');
const url = (c: Ctx, s: string | undefined, x: number, y: number, w: number, col: string, align: 'left' | 'center' | 'right' = 'center', d = 1600) =>
  s ? an(T(c, s, { x, y, w, size: 2.4 * c.u, role: 'label', name: 'Website', color: col, align, maxLines: 1 }), E('fade', d)) : null;

/** Editorial card: tall photo, overlapping cream card with kicker, serif title, dek, round "read" badge and site line. */
export function p6Editorial(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const head = hf(c, k.labels?.hf, 'play');
  c.bg(pal.bg);
  an(frame(c, 0, 0, W, H * 0.64, 'rect', k.labels?.photo, { name: 'Photo' }), E('fade', 0, 900));
  const cx = 7 * u, cw = W - 14 * u, cy = H * 0.52;
  const card = c.rect(cx, cy, cw, H * 0.4, pal.surface, 'Card', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 3 * u } });
  an(card, E('rise', 300));
  const st = c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: cx + 7 * u, y: 0, w: cw - 30 * u, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 500)) : null,
    an(T(c, k.head, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 9 * u * s, name: 'Headline', color: pal.ink, face: head, maxLines: 4 }), E('rise', 600)),
    k.sub ? an(T(c, k.sub, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 3.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }), E('fade', 800)) : null,
    an(rule(c, cx + 7 * u, 0, 12 * u, pal.accent, 0.35, 'Card rule'), E('wipe', 1000)),
    k.web ? an(T(c, `${k.web}  →`, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 2.6 * u, role: 'label', name: 'Website', color: pal.ink, maxLines: 1 }), E('fade', 1100)) : null,
  ], { y0: cy + 7 * u, y1: H - 9 * u, gap: (s) => [2.4 * u, 3 * u * s, 4 * u * s, 3 * u], anchor: 'top' });
  card.h = Math.round(st.bottom - cy + 7 * u);
  if (k.labels?.badge) {
    const D = 20 * u, bx = cx + cw - D - 4 * u, by = cy - D / 2;
    an(c.circle(bx + D / 2, by + D / 2, D / 2, pal.accent, 'Badge'), E('pop', 900), loop('spin', 9000));
    an(T(c, k.labels.badge, { x: bx + 2 * u, y: by + D * 0.32, w: D - 4 * u, size: 2.8 * u, role: 'label', name: 'Badge text', color: pal.onAccent, align: 'center', maxLines: 2, maxH: D * 0.4 }), E('pop', 900));
  }
  fin(c, k, 6000);
}

/** Mood board: five-photo masonry, colour chips with hex codes, script + serif title. */
export function p6Moodboard(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 6);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.bg);
  const ph = (k.labels?.photos ?? '').split(',');
  const gap = 1.6 * u, x0 = g.M, w = g.w, y0 = g.M, h = H * 0.58;
  const c1 = w * 0.58, c2 = w - c1 - gap;
  const cells: [number, number, number, number][] = [[x0, y0, c1, h * 0.62], [x0, y0 + h * 0.62 + gap, c1, h * 0.38 - gap], [x0 + c1 + gap, y0, c2, h * 0.3], [x0 + c1 + gap, y0 + h * 0.3 + gap, c2, h * 0.4 - gap], [x0 + c1 + gap, y0 + h * 0.7 + gap, c2, h * 0.3 - gap]];
  cells.forEach(([x, y, cw, chh], i) => an(frame(c, x, y, cw, chh, 'rect', ph[i] || ph[0] || undefined, { name: `Photo ${i + 1}` }), E('fade', i * 150, 700)));
  const sw = (k.labels?.swatches ?? '#d8c3a5,#8e8d8a,#e98074,#e85a4f').split(',');
  const sy = y0 + h + 6 * u, D = 13 * u, sg = (w - sw.length * D) / (sw.length - 1);
  sw.forEach((col, i) => {
    const x = x0 + i * (D + sg), d = 900 + i * 120;
    an(c.circle(x + D / 2, sy + D / 2, D / 2, col, `Swatch ${i + 1}`, { stroke: { c: withAlpha(pal.ink, 0.15), w: 0.2 * u } }), E('pop', d));
    an(T(c, col.toUpperCase(), { x: x - 3 * u, y: sy + D + 1.4 * u, w: D + 6 * u, size: 2.2 * u, name: `Swatch ${i + 1} code`, color: pal.muted, align: 'center', maxLines: 1, face: F('ibm-plex-mono', 500) }), E('fade', d + 100));
  });
  const ty = sy + D + 8 * u;
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: ty, w: g.w, size: 6 * u, name: 'Script line', color: pal.accent, face: F(k.labels?.script ?? 'allura', 400, { scale: 1.3, lineH: 1.1 }), align: 'center', maxLines: 1 }), E('fade', 1300));
  an(T(c, k.head, { x: g.M, y: ty + 8 * u, w: g.w, size: 7.5 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, maxH: H - ty - 18 * u }), E('rise', 1400));
  url(c, k.web, g.M, H - 6 * u, g.w, pal.muted);
  fin(c, k, 6000);
}

/** Colour palette: arch photo, five horizontal swatch bars with names and hex codes, title. */
export function p6Palette(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.surface);
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: 6 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: 11 * u, w: g.w, size: 7.4 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, maxH: 18 * u }), E('rise', 200));
  const aw = 46 * u, ah = 94 * u, ax = g.M, ay = 33 * u;
  an(c.path(ax + 2.4 * u, ay - 2.4 * u, aw, ah, archRing(aw, ah, 0.3 * u), pal.ink, 'Arch line'), E('fade', 400));
  an(frame(c, ax, ay, aw, ah, 'arch', k.labels?.photo, { name: 'Photo' }), E('rise', 300, 800));
  const sws = (k.labels?.swatches ?? 'Sand|#d9c7a7,Clay|#b46a4b,Moss|#6b7a4b,Ink|#24303a,Bone|#f1ece2').split(',').map(split);
  const sx = ax + aw + 5 * u, swd = W - g.M - sx, sh = (ah - 4 * 1.4 * u) / sws.length;
  sws.forEach(([name, hex], i) => {
    const y = ay + i * (sh + 1.4 * u), col = hex ?? '#cccccc', d = 700 + i * 150, fg = ink(col);
    an(c.rect(sx, y, swd, sh, col, `Swatch ${i + 1}`, { radius: 1.2 * u, stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } }), E('pan-right', d));
    an(T(c, name ?? '', { x: sx + 3 * u, y: y + sh / 2 - 5.2 * u, w: swd - 6 * u, size: 3.2 * u, name: `Swatch ${i + 1} name`, color: fg, maxLines: 1, weight: 700 }), E('fade', d + 100));
    an(T(c, col.toUpperCase(), { x: sx + 3 * u, y: y + sh / 2 + 0.8 * u, w: swd - 6 * u, size: 2.4 * u, name: `Swatch ${i + 1} hex`, color: fg, maxLines: 1, face: F('ibm-plex-mono', 500) }), E('fade', d + 150));
  });
  const by = ay + ah + 5 * u;
  if (k.sub) an(T(c, k.sub, { x: g.M, y: by, w: g.w, size: 3.2 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2, maxH: H - 10 * u - by }), E('fade', 1500));
  url(c, k.web, g.M, H - 7 * u, g.w, pal.ink);
  fin(c, k, 6000);
}

/** Guide cover: photo strips top and bottom, solid centre band with a huge title, chapter chips, site. */
export function p6Guide(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'abril');
  c.bg(pal.accent);
  const ph = (k.labels?.photos ?? '').split(',');
  an(frame(c, 0, 0, W, H * 0.3, 'rect', ph[0] || k.labels?.photo, { name: 'Top photo' }), E('drop', 0, 800));
  an(frame(c, 0, H * 0.74, W, H * 0.26, 'rect', ph[1] || ph[0] || k.labels?.photo, { name: 'Bottom photo' }), E('rise', 0, 800));
  const on = pal.onAccent;
  if (k.kicker) an(chip(c, k.kicker, { x: W / 2, y: H * 0.3 - 3 * u, size: 2.6 * u, bg: pal.ink === on ? pal.bg : pal.surface, color: pal.ink, anchor: 'center' }), E('pop', 400));
  const st = c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 13 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 3 }), E('rise', 500)),
    k.sub ? an(T(c, k.sub, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: 3.4 * u * s, name: 'Subheading', color: on, align: 'center', maxLines: 2 }), E('fade', 800)) : null,
  ], { y0: H * 0.34, y1: H * 0.6, gap: () => 2.5 * u, anchor: 'middle' });
  const items = (k.items ?? []).slice(0, 4);
  let x = 0; const chips: ReturnType<typeof chip>[] = [];
  items.forEach((it, i) => { const p = chip(c, it, { x: 0, y: Math.max(st.bottom + 4 * u, H * 0.63), size: 2.5 * u, bg: { t: 'none' }, color: on, stroke: on, name: `Chapter ${i + 1}`, role: 'body' }); chips.push(p); x += p[0].w + 1.6 * u; });
  let px = W / 2 - (x - 1.6 * u) / 2;
  chips.forEach((p, i) => { p[0].x = px; p[1].x = px + (p[0].w - p[1].w) / 2; px += p[0].w + 1.6 * u; an(p, E('pop', 1000 + i * 120)); });
  if (k.web) an(chip(c, k.web, { x: W / 2, y: H * 0.74 - 3 * u, size: 2.4 * u, bg: pal.ink === on ? pal.bg : pal.surface, color: pal.ink, anchor: 'center', role: 'label' }), E('pop', 1500));
  fin(c, k, 6000);
}

/** Itinerary route: header photo circle + title, dotted route snaking through numbered map pins with day labels. */
export function p6Itinerary(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(lin(180, pal.bg, pal.bg2));
  const D = 30 * u;
  an(frame(c, W - g.M - D, 6 * u, D, D, 'circle', k.labels?.photo, { name: 'Photo' }), E('pop', 200));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: 8 * u, w: g.w - D - 4 * u, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: 13 * u, w: g.w - D - 4 * u, size: 7.6 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 3, maxH: 24 * u }), E('rise', 300));
  const stops = (k.items ?? []).slice(0, 5).map(split);
  const top = 46 * u, bot = H - 16 * u, n = stops.length, step = (bot - top) / n;
  const pts: Pt[] = stops.map((_, i) => [i % 2 ? W - g.M - 12 * u : g.M + 12 * u, top + i * step + 4 * u]);
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    const curve: Pt[] = []; for (let t = 0; t <= 20; t++) { const s = t / 20; curve.push([x0 + (x1 - x0) * s, y0 + (y1 - y0) * (s * s * (3 - 2 * s))]); }
    an(c.path(0, 0, W, H, dashes(curve, 1.6 * u, 1.2 * u, 0.5 * u), withAlpha(pal.ink, 0.45), `Route ${i + 1}`), E('wipe', 500 + i * 250, 500));
  }
  stops.forEach(([day, title, note], i) => {
    const [x, y] = pts[i]!, left = i % 2 === 0, d = 600 + i * 250;
    an(c.path(x - 4 * u, y - 10 * u, 8 * u, 11 * u, pinD(8 * u, 11 * u), pal.accent, `Pin ${i + 1}`), E('drop', d));
    const tx = left ? x + 8 * u : g.M, tw = left ? W - g.M - x - 8 * u : x - 8 * u - g.M;
    an(T(c, day ?? '', { x: tx, y: y - 9 * u, w: tw, size: 2.4 * u, role: 'label', name: `Stop ${i + 1} day`, color: pal.accent, align: left ? 'left' : 'right', maxLines: 1 }), E('fade', d + 100));
    an(T(c, title ?? '', { x: tx, y: y - 5 * u, w: tw, size: 4.2 * u, name: `Stop ${i + 1}`, color: pal.ink, align: left ? 'left' : 'right', maxLines: 1, weight: 700 }), E('fade', d + 150));
    if (note) an(T(c, note, { x: tx, y: y + 1 * u, w: tw, size: 2.8 * u, name: `Stop ${i + 1} note`, color: pal.ink, align: left ? 'left' : 'right', maxLines: 2 }), E('fade', d + 200));
  });
  url(c, k.web, g.M, H - 7 * u, g.w, pal.muted);
  fin(c, k, 6500);
}

/** Listicle: big number + title header, four photo tiles each with a numbered caption, site footer. */
export function p6Listicle(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 6);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(T(c, k.labels?.num ?? '10', { x: g.M, y: 4 * u, w: 34 * u, size: 26 * u, name: 'Number', color: pal.accent, face: F('dm-serif-display', 400, { lineH: 0.95 }), maxLines: 1 }), E('rise', 100));
  an(T(c, k.head, { x: g.M + 34 * u, y: 7 * u, w: g.w - 34 * u, size: 6 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 3, maxH: 22 * u }), E('rise', 250));
  const items = (k.items ?? []).slice(0, 4).map(split);
  const gy = 34 * u, gap = 2 * u, cw = (g.w - gap) / 2, ch = (H - gy - 12 * u - gap) / 2;
  items.forEach(([t, hint], i) => {
    const x = g.M + (i % 2) * (cw + gap), y = gy + Math.floor(i / 2) * (ch + gap), d = 500 + i * 150;
    an(frame(c, x, y, cw, ch - 13 * u, 'rect', hint || k.labels?.photo, { radius: 2 * u, name: `Tile ${i + 1} photo` }), E('rise', d));
    an(c.circle(x + 6 * u, y + ch - 13 * u, 4.4 * u, pal.accent, `Tile ${i + 1} badge`, { stroke: { c: pal.bg, w: 0.6 * u } }), E('pop', d + 100));
    an(T(c, String(i + 1), { x: x + 1.6 * u, y: y + ch - 15.8 * u, w: 8.8 * u, size: 3.4 * u, name: `Tile ${i + 1} number`, color: pal.onAccent, align: 'center', maxLines: 1, weight: 800 }), E('pop', d + 100));
    an(T(c, t ?? '', { x, y: y + ch - 7.6 * u, w: cw, size: 3.2 * u, name: `Tile ${i + 1} text`, color: pal.ink, maxLines: 2, weight: 700 }), E('fade', d + 200));
  });
  if (k.web) an(T(c, `+ ${k.labels?.more ?? 'more ideas'} at ${k.web}`, { x: g.M, y: H - 7 * u, w: g.w, size: 2.6 * u, name: 'Website', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1400));
  fin(c, k, 6000);
}

/** Shop the look: photo with numbered hotspots, list of items with prices, CTA. */
export function p6Shop(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.surface);
  const ph = H * 0.56;
  an(frame(c, 0, 0, W, ph, 'rect', k.labels?.photo, { name: 'Photo' }), E('fade', 0, 900));
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: 5 * u, size: 2.6 * u, bg: pal.surface, color: pal.ink }), E('pan', 200));
  const items = (k.items ?? []).slice(0, 4).map(split);
  const spots = (k.labels?.spots ?? '30,30;68,22;55,62;22,72').split(';').map((p) => p.split(',').map(Number));
  items.forEach((_, i) => {
    const [sx, sy] = spots[i] ?? [50, 50], x = (sx! / 100) * W, y = (sy! / 100) * ph, d = 600 + i * 200;
    an(c.circle(x, y, 4.6 * u, withAlpha('#ffffff', 0.45), `Hotspot ${i + 1} halo`), E('pop', d), loop('pulse', 1600));
    an(c.circle(x, y, 3 * u, '#ffffff', `Hotspot ${i + 1}`), E('pop', d));
    an(T(c, String(i + 1), { x: x - 3 * u, y: y - 2 * u, w: 6 * u, size: 2.8 * u, name: `Hotspot ${i + 1} number`, color: '#111111', align: 'center', maxLines: 1, weight: 800 }), E('pop', d));
  });
  an(T(c, k.head, { x: g.M, y: ph + 5 * u, w: g.w, size: 7 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2, maxH: 16 * u }), E('rise', 800));
  const ly = ph + 22 * u, rh = 8.5 * u;
  items.forEach(([name, price], i) => {
    const y = ly + i * rh, d = 1000 + i * 150;
    an(T(c, String(i + 1), { x: g.M, y, w: 6 * u, size: 3.2 * u, name: `Item ${i + 1} number`, color: pal.accent, maxLines: 1, weight: 800 }), E('fade', d));
    an(T(c, name ?? '', { x: g.M + 6 * u, y, w: g.w - 30 * u, size: 3.2 * u, name: `Item ${i + 1}`, color: pal.ink, maxLines: 1 }), E('fade', d));
    an(T(c, price ?? '', { x: W - g.M - 24 * u, y, w: 24 * u, size: 3.2 * u, name: `Item ${i + 1} price`, color: pal.ink, align: 'right', maxLines: 1, weight: 700 }), E('fade', d));
    an(rule(c, g.M, y + rh - 2 * u, g.w, withAlpha(pal.ink, 0.12), 0.12, `Item ${i + 1} rule`), E('fade', d));
  });
  if (k.cta) an(btn(c, k.cta, W / 2, H - 13 * u, pal.ink, pal.surface, { size: 2.8 * u }), E('pop', 1800));
  fin(c, k, 6000);
}

/** How-to: icon steps in a zig-zag with curved connectors, header band, tip box. */
export function p6HowTo(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(c.rect(0, 0, W, 34 * u, pal.accent, 'Header band'), E('fade', 0, 600));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: 6 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: 11 * u, w: g.w, size: 7.6 * u, name: 'Headline', color: pal.onAccent, face: head, maxLines: 2, maxH: 19 * u }), E('rise', 200));
  const steps = (k.items ?? []).slice(0, 5).map(split), icons = k.icons ?? [];
  const top = 42 * u, rh = (H - top - 30 * u) / steps.length, D = 14 * u;
  steps.forEach(([t, d], i) => {
    const left = i % 2 === 0, cx = left ? g.M + D / 2 : W - g.M - D / 2, y = top + i * rh, dl = 400 + i * 200;
    if (i < steps.length - 1) {
      const nx = left ? W - g.M - D / 2 : g.M + D / 2, curve: Pt[] = [];
      for (let s = 0; s <= 20; s++) { const tt = s / 20; curve.push([cx + (nx - cx) * tt, y + D / 2 + rh * tt + Math.sin(tt * Math.PI) * 2 * u]); }
      an(c.path(0, 0, W, H, dashes(curve, 1.4 * u, 1 * u, 0.4 * u), withAlpha(pal.accent, 0.6), `Connector ${i + 1}`), E('wipe', dl + 150, 400));
    }
    an(c.circle(cx, y + D / 2, D / 2, pal.surface, `Step ${i + 1} disc`, { stroke: { c: pal.accent, w: 0.5 * u } }), E('pop', dl));
    an(c.icon(icons[i] ?? 'lucide:check', cx - D * 0.27, y + D * 0.23, D * 0.54, pal.accent, `Step ${i + 1} icon`), E('pop', dl));
    const tx = left ? g.M + D + 4 * u : g.M, tw = g.w - D - 4 * u;
    an(T(c, `${i + 1}. ${t ?? ''}`, { x: tx, y: y + 1 * u, w: tw, size: 4 * u, name: `Step ${i + 1} title`, color: pal.ink, maxLines: 1, weight: 800, align: left ? 'left' : 'right' }), E('fade', dl + 100));
    if (d) an(T(c, d, { x: tx, y: y + 6.6 * u, w: tw, size: 2.8 * u, name: `Step ${i + 1} text`, color: pal.muted, maxLines: 2, align: left ? 'left' : 'right' }), E('fade', dl + 150));
  });
  if (k.note) {
    const ty = H - 24 * u;
    an(c.rect(g.M, ty, g.w, 15 * u, mix(pal.accent, pal.bg, 0.85), 'Tip box', { radius: 2 * u }), E('rise', 1600));
    an(T(c, k.note, { x: g.M + 4 * u, y: ty + 3 * u, w: g.w - 8 * u, size: 2.9 * u, name: 'Tip', color: ink(mix(pal.accent, pal.bg, 0.85), pal.ink), maxLines: 3, maxH: 10 * u }), E('fade', 1700));
  }
  url(c, k.web, g.M, H - 6 * u, g.w, pal.muted);
  fin(c, k, 6500);
}

/** Comparison: two photo heads (this vs that), VS disc, row table with ticks and crosses, verdict line. */
export function p6Compare(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 6);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(T(c, k.head, { x: g.M, y: 5 * u, w: g.w, size: 7 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, maxH: 16 * u }), E('rise', 100));
  const [a, b] = [split(k.labels?.a ?? 'This|'), split(k.labels?.b ?? 'That|')];
  const cw = (g.w - 3 * u) / 2, py = 24 * u, ph = 40 * u;
  [a, b].forEach(([n, hint], i) => {
    const x = g.M + i * (cw + 3 * u), d = 300 + i * 200;
    an(frame(c, x, py, cw, ph, 'rect', hint || undefined, { radius: 2.5 * u, name: `Option ${i + 1} photo` }), E(i ? 'pan-right' : 'pan', d));
    an(T(c, n ?? '', { x, y: py + ph + 2 * u, w: cw, size: 4.4 * u, name: `Option ${i + 1}`, color: pal.ink, align: 'center', maxLines: 1, weight: 800 }), E('fade', d + 200));
  });
  const V = 13 * u;
  an(c.circle(W / 2, py + ph / 2, V / 2, pal.accent, 'VS disc', { stroke: { c: pal.bg, w: 0.8 * u } }), E('pop', 800), loop('pulse', 1500));
  an(T(c, 'VS', { x: W / 2 - V / 2, y: py + ph / 2 - 2.4 * u, w: V, size: 3.6 * u, name: 'VS', color: pal.onAccent, align: 'center', maxLines: 1, weight: 900 }), E('pop', 800));
  const rows = (k.items ?? []).slice(0, 6).map(split);
  const ty = py + ph + 11 * u, rh = 8.6 * u;
  rows.forEach(([label, va, vb], i) => {
    const y = ty + i * rh, d = 1000 + i * 120;
    an(c.rect(g.M, y, g.w, rh - 1 * u, i % 2 ? pal.bg : mix(pal.accent, pal.bg, 0.92), `Row ${i + 1}`, { radius: 1.2 * u }), E('fade', d));
    an(T(c, label ?? '', { x: g.M + 2.5 * u, y: y + 2.2 * u, w: g.w * 0.4, size: 2.8 * u, name: `Row ${i + 1} label`, color: pal.ink, maxLines: 1, weight: 700 }), E('fade', d));
    [va, vb].forEach((v, j) => {
      const cx = g.M + g.w * (j ? 0.84 : 0.6), s = 3.6 * u;
      if (v === 'y' || v === 'n') an(c.path(cx - s / 2, y + rh / 2 - 0.5 * u - s / 2, s, s, v === 'y' ? checkD(s, s) : crossD(s, s), v === 'y' ? pal.accent : withAlpha(pal.ink, 0.5), `Row ${i + 1} mark ${j + 1}`), E('pop', d + 100));
      else an(T(c, v ?? '', { x: cx - 10 * u, y: y + 2.2 * u, w: 20 * u, size: 2.8 * u, name: `Row ${i + 1} value ${j + 1}`, color: pal.ink, align: 'center', maxLines: 1 }), E('fade', d + 100));
    });
  });
  const vy = ty + rows.length * rh + 4 * u;
  if (k.sub) an(T(c, k.sub, { x: g.M, y: vy, w: g.w, size: 3.4 * u, name: 'Verdict', color: pal.ink, align: 'center', maxLines: 3, weight: 600 }), E('fade', 1900));
  url(c, k.web, g.M, H - 6 * u, g.w, pal.muted);
  fin(c, k, 6500);
}

/** Swiss tip: grid lines, giant numeral, colour block, flush-left grotesk tip, small print columns. */
export function p6Swiss(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const grot = F(k.labels?.hf ?? 'archivo', 900, { lineH: 0.92, ls: -0.035 });
  c.bg(pal.bg);
  const col = g.w / 4;
  for (let i = 0; i <= 4; i++) an(c.rect(g.M + i * col, 0, Math.max(1.5, 0.12 * u), H, withAlpha(pal.ink, 0.08), `Grid ${i + 1}`), E('fade', i * 50));
  an(c.rect(g.M + col * 2, 0, col * 2 + g.M, H * 0.36, pal.accent, 'Block'), E('wipe', 200));
  const nt = T(c, k.labels?.num ?? '03', { x: g.M - 1 * u, y: 4 * u, w: col * 2.6, size: 36 * u, name: 'Numeral', color: pal.ink, face: grot, maxLines: 1 });
  c.overlapOk.add(nt.id);
  an(nt, E('rise', 300));
  if (k.kicker) an(T(c, k.kicker, { x: g.M + col * 2 + 3 * u, y: 6 * u, w: col * 2 - 4 * u, size: 2.6 * u, name: 'Kicker', color: pal.onAccent, maxLines: 3, face: F('inter', 700, { upper: true, ls: 0.04, lineH: 1.25 }) }), E('fade', 500));
  const ht = T(c, k.head, { x: g.M, y: H * 0.38, w: g.w, size: 14 * u, name: 'Headline', color: pal.ink, face: grot, maxLines: 5, maxH: H * 0.36 });
  an(ht, E('rise', 600));
  const y = ht.y + ht.h + 5 * u;
  an(rule(c, g.M, y, g.w, pal.ink, 0.3, 'Rule'), E('wipe', 800));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: y + 3 * u, w: col * 2 - 3 * u, size: 3.2 * u, name: 'Column 1', color: pal.ink, maxLines: 6, face: F('inter', 500, { lineH: 1.35 }) }), E('fade', 1000));
  if (k.note) an(T(c, k.note, { x: g.M + col * 2, y: y + 3 * u, w: col * 2, size: 3.2 * u, name: 'Column 2', color: pal.muted, maxLines: 6, face: F('inter', 400, { lineH: 1.35 }) }), E('fade', 1100));
  if (k.web) an(T(c, `${k.web} →`, { x: g.M, y: H - 7 * u, w: g.w - 20 * u, size: 2.6 * u, name: 'Website', color: pal.ink, maxLines: 1, face: F('inter', 700) }), E('fade', 1300));
  an(c.circle(W - g.M - 8 * u, H - 14 * u, 8 * u, pal.accent, 'Arrow disc'), E('pop', 1400));
  an(c.icon('lucide:arrow-right', W - g.M - 13 * u, H - 19 * u, 10 * u, pal.onAccent, 'Arrow'), E('pop', 1400));
  fin(c, k, 6000);
}

/** Duotone pin: duotone photo top two-thirds, offset caps headline on a solid foot, numbered tag. */
export function p6Duo(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const big = F(k.labels?.hf ?? 'anton', 400, { lineH: 0.95, scale: 1.08 });
  const dark = k.labels?.dark ?? '#1d1b3a', light = k.labels?.light ?? '#ffd27a';
  c.bg(dark);
  const ph = H * 0.62;
  const p = bleed(c, k.labels?.photo, 0, ph);
  filt(p, { grayscale: true, contrast: 0.15 });
  an(p, E('fade', 0, 900));
  an(wash(c, 0, 0, W, ph, dark, 'screen', 1, 'Duotone shadows'), E('fade', 0, 900));
  an(wash(c, 0, 0, W, ph, light, 'multiply', 1, 'Duotone highlights'), E('fade', 0, 900));
  const fg = ink(dark, light);
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: 5 * u, size: 2.6 * u, bg: dark, color: fg }), E('pan', 200));
  const ht = T(c, k.head, { x: g.M, y: ph + 5 * u, w: g.w, size: 13 * u, name: 'Headline', color: fg, face: { ...big, upper: true }, maxLines: 3, maxH: H * 0.22 });
  an(ht, E('rise', 400));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: ht.y + ht.h + 3 * u, w: g.w, size: 3 * u, name: 'Subheading', color: fg, maxLines: 2 }), E('fade', 700));
  if (k.web) an(T(c, k.web, { x: g.M, y: H - 6 * u, w: g.w, size: 2.4 * u, role: 'label', name: 'Website', color: fg, maxLines: 1 }), E('fade', 900));
  fin(c, k, 6000);
}

/** Glass checklist: gradient mesh, frosted card with tick rows, title, site pill. */
export function p6Glass(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = F(k.labels?.hf ?? 'sora', 800, { lineH: 1.02, ls: -0.02 });
  c.bg(pal.bg);
  ([[-20, 5, 80, pal.accent], [50, 25, 75, pal.accent2], [-10, 60, 80, mix(pal.accent, pal.accent2, 0.5)], [55, 78, 60, pal.accent]] as [number, number, number, string][]).forEach(([x, y, d, col], i) =>
    an(c.ellipse(x * u, (y / 100) * H, d * u, d * u, rad(0.5, 0.5, 0.5, withAlpha(col, 0.85), withAlpha(col, 0)), `Mesh blob ${i + 1}`), E('fade', i * 120, 900)));
  const cx = g.M, cw = g.w, cy = 10 * u;
  const card = c.rect(cx, cy, cw, H - 22 * u, pal.dark ? withAlpha(pal.bg, 0.62) : withAlpha('#ffffff', 0.6), 'Glass card', { radius: 5 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: 0.3 * u } });
  an(card, E('rise', 300));
  if (k.kicker) an(T(c, k.kicker, { x: cx + 6 * u, y: cy + 6 * u, w: cw - 12 * u, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.ink, maxLines: 1 }), E('fade', 400));
  const ht = T(c, k.head, { x: cx + 6 * u, y: cy + 11 * u, w: cw - 12 * u, size: 8.4 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 3 });
  an(ht, E('rise', 500));
  const items = (k.items ?? []).slice(0, 7);
  const ly = ht.y + ht.h + 8 * u, rh = Math.min(14 * u, (cy + card.h - 10 * u - ly) / Math.max(1, items.length));
  items.forEach((it, i) => {
    const y = ly + i * rh, d = 800 + i * 120, s = 6 * u;
    an(c.rect(cx + 6 * u, y, s, s, pal.accent, `Tick ${i + 1} box`, { radius: 1.2 * u }), E('pop', d));
    an(c.path(cx + 6.6 * u, y + 0.6 * u, s - 1.2 * u, s - 1.2 * u, checkD(s - 1.2 * u, s - 1.2 * u), pal.onAccent, `Tick ${i + 1}`), E('pop', d));
    an(T(c, it, { x: cx + 16 * u, y: y + 0.2 * u, w: cw - 22 * u, size: 4.2 * u, name: `Item ${i + 1}`, color: pal.ink, maxLines: 1 }), E('fade', d + 80));
  });
  if (k.web) an(chip(c, k.web, { x: W / 2, y: H - 9 * u, size: 2.4 * u, bg: pal.ink, color: ink(pal.ink, pal.bg), anchor: 'center', role: 'label' }), E('pop', 1700));
  fin(c, k, 6000);
}
void contrast; void rr; void lin;
