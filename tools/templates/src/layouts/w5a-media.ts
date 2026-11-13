/** W5-A reels: news flash, daily brief, podcast clips, captions, reviews, hiring, app features (9:16, animated). Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, an, loop, timing, done, rf, T, chip, frame, hf, brandLine, mix, withAlpha, bars, star, progress, F, playD } from './w5a-kit.ts';

/** Breaking news: photo top, BREAKING bar wipes, headline panel, live time, ticker sliding along the bottom. */
export function r5Breaking(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'oswald');
  const red = k.labels?.red ?? '#d7191f';
  c.bg('#0b0d12');
  an(frame(c, 0, 0, W, H * 0.46, 'rect', k.labels?.photo ?? 'city'), E('fade', 0, 900));
  const by = H * 0.43;
  an(c.rect(g.M, by, 50 * u, 9 * u, red, 'Breaking bar'), E('wipe', 300, 600));
  an(T(c, k.kicker ?? 'Breaking', { x: g.M + 3 * u, y: by + 2 * u, w: 44 * u, size: 4.6 * u, name: 'Breaking', color: '#ffffff', face: F('oswald', 700, { upper: true, ls: 0.08 }), maxLines: 1 }), E('wipe', 300, 600), loop('neon', 3000));
  an(c.rect(g.M + 50 * u, by, g.w - 50 * u, 9 * u, '#ffffff', 'Live box'), E('pan-right', 500));
  an(c.circle(g.M + 54 * u, by + 4.5 * u, 1.3 * u, red, 'Live dot'), E('pop', 700), loop('pulse', 900));
  an(T(c, k.time ?? 'LIVE', { x: g.M + 57 * u, y: by + 2.4 * u, w: g.w - 59 * u, size: 3.4 * u, role: 'label', name: 'Live time', color: '#111111', maxLines: 1 }), E('fade', 700));
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 9 * u * s, name: 'Headline', color: '#ffffff', face: head, maxLines: 4 }), E('rise', 900)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w, size: 3.8 * u * s, name: 'Subheading', color: '#cbd5e1', maxLines: 4 }), E('fade', 1300)) : null,
  ], { y0: by + 14 * u, y1: H * 0.8, gap: () => 3 * u, anchor: 'top' });
  const ty = H * 0.82;
  an(c.rect(0, ty, W, 10 * u, mix(red, '#000000', 0.25), 'Ticker band'), E('wipe', 1500, 500));
  an(c.rect(0, ty, 34 * u, 10 * u, '#ffffff', 'Ticker label box'), E('wipe', 1500, 500));
  an(T(c, k.brand ?? 'NEWS', { x: 1.5 * u, y: ty + 3.1 * u, w: 31 * u, size: 3 * u, role: 'label', name: 'Ticker label', color: '#111111', align: 'center', maxLines: 1 }), E('fade', 1700));
  an(T(c, k.note ?? '', { x: 36 * u, y: ty + 1.2 * u, w: W - 38 * u, size: 2.6 * u, name: 'Ticker', color: '#ffffff', maxLines: 2, lineH: 1.25 }), E('pan-right', 1700, 1000));
  timing(c, 6500);
  done(c);
}

/** Daily brief: date masthead, "three things to know" with category tags, rule lines, sign-off. */
export function r5Brief(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bodoni');
  c.bg(pal.bg);
  an(T(c, k.date ?? '', { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 3 * u, role: 'label', name: 'Date', color: pal.muted, maxLines: 1 }), E('fade', 0));
  an(c.rect(g.M, g.safeT + 8 * u, g.w, 0.5 * u, pal.ink, 'Masthead rule'), E('wipe', 100, 600));
  an(T(c, k.head, { x: g.M, y: g.safeT + 11 * u, w: g.w, size: 12 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2 }), E('rise', 300));
  const items = (k.items ?? []).slice(0, 3).map((x) => x.split('|'));
  const top = H * 0.33, rh = (H * 0.5) / Math.max(1, items.length);
  items.forEach(([tag, txt], i) => {
    const y = top + i * rh, d = 800 + i * 400;
    an(T(c, String(i + 1), { x: g.M, y, w: 14 * u, size: 16 * u, name: `Story ${i + 1} number`, color: pal.accent, face: F('bodoni-moda', 700, { lineH: 0.9 }), maxLines: 1 }), E('drop', d));
    an(chip(c, tag ?? '', { x: g.M + 16 * u, y: y + 1 * u, size: 2.5 * u, bg: pal.ink, color: pal.bg, padY: 1.1 * u, radius: 0.6 * u, name: `Story ${i + 1} tag` }), E('fade', d + 100));
    an(T(c, txt ?? '', { x: g.M + 16 * u, y: y + 8 * u, w: g.w - 16 * u, size: 5.6 * u, name: `Story ${i + 1}`, color: pal.ink, face: F('source-serif-4', 700, { lineH: 1.18 }), maxLines: 4, maxH: rh - 13 * u }), E('rise', d + 150));
    if (i < items.length - 1) an(c.rect(g.M, y + rh - 3 * u, g.w, 0.2 * u, pal.deco, `Rule ${i + 1}`), E('wipe', d + 300, 500));
  });
  brandLine(c, k.brand, { align: 'left', delay: 2300, color: pal.ink });
  timing(c, 6500);
  done(c);
}

/** Podcast clip: generated cover art square, episode title, pulsing waveform, scrubber, pull quote. */
export function r5Wave(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'grotesk');
  c.bg(lin(170, pal.bg, pal.bg2));
  const S = 50 * u, sx = W / 2 - S / 2, sy = g.safeT + 3 * u;
  an(c.rect(sx, sy, S, S, pal.accent, 'Cover', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 4 * u } }), E('pop', 0, 700));
  an(c.circle(sx + S * 0.72, sy + S * 0.3, S * 0.2, withAlpha(pal.onAccent, 0.18), 'Cover circle'), E('pop', 200));
  an(c.rect(sx, sy + S * 0.66, S, S * 0.34, withAlpha('#000000', 0.18), 'Cover band', { radius: 0 }), E('fade', 200));
  an(T(c, k.brand ?? '', { x: sx + 4 * u, y: sy + 5 * u, w: S - 8 * u, size: 7.5 * u, name: 'Show name', color: pal.onAccent, face: F('archivo', 900, { lineH: 0.95 }), maxLines: 3, maxH: S * 0.55 }), E('rise', 300));
  an(T(c, k.labels?.ep ?? 'EP 01', { x: sx + 4 * u, y: sy + S * 0.75, w: S - 8 * u, size: 3.4 * u, role: 'label', name: 'Episode number', color: pal.onAccent, maxLines: 1 }), E('fade', 500));
  an(T(c, k.head, { x: g.M, y: sy + S + 6 * u, w: g.w, size: 6.5 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 700));
  if (k.name) an(T(c, k.name, { x: g.M, y: sy + S + 22 * u, w: g.w, size: 3.4 * u, name: 'Guest', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 900));
  const wy = sy + S + 30 * u, wh = 14 * u;
  an(c.path(g.M, wy, g.w, wh, bars(g.w, wh, 34, r), pal.accent, 'Waveform'), E('wipe', 1000, 700), loop('pulse', 900));
  an(c.rect(g.M, wy + wh + 4 * u, g.w, 0.8 * u, pal.deco, 'Scrubber track', { radius: 0.4 * u }), E('fade', 1100));
  an(c.rect(g.M, wy + wh + 4 * u, g.w * 0.38, 0.8 * u, pal.ink, 'Scrubber', { radius: 0.4 * u }), E('wipe', 1200, 1000));
  an(c.circle(W / 2, wy + wh + 15 * u, 5.5 * u, pal.ink, 'Play button'), E('pop', 1400));
  an(c.path(W / 2 - 1.6 * u, wy + wh + 12.4 * u, 4.6 * u, 5.2 * u, playD(4.6 * u, 5.2 * u), pal.bg, 'Play icon'), E('pop', 1400));
  if (k.quote) an(T(c, `“${k.quote}”`, { x: g.M, y: wy + wh + 24 * u, w: g.w, size: 4.4 * u, name: 'Quote', color: pal.ink, face: F('dm-serif-display', 400, { italic: true, lineH: 1.15 }), align: 'center', maxLines: 3, maxH: H * 0.86 - (wy + wh + 24 * u) }), E('fade', 1700, 800));
  timing(c, 6000);
  done(c);
}

/** Podcast captions: speaker frame stays, one big caption chunk per page (kinetic subtitles), show name. */
export function r5Captions(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'inter');
  const chunks = (k.items ?? []).slice(0, 5);
  const n = chunks.length;
  chunks.forEach((ch, i) => {
    if (i) c.newPage(`Caption ${i + 1}`); else c.page.name = 'Caption 1';
    c.bg(pal.bg);
    const D = 52 * u;
    an(c.circle(W / 2, g.safeT + 6 * u + D / 2, D / 2 + 2 * u, pal.accent, 'Speaker ring'), i ? E('fade', 0, 300) : E('pop', 0, 600), loop('breathe', 2400));
    an(frame(c, W / 2 - D / 2, g.safeT + 6 * u, D, D, 'circle', 'none', { name: 'Speaker photo' }), i ? E('fade', 0, 300) : E('pop', 100, 600));
    an(chip(c, k.name ?? 'Guest', { x: W / 2, y: g.safeT + 6 * u + D + 4 * u, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('fade', 200));
    const words = ch.split(' ');
    const hi = k.labels?.hi?.split(',').map((x) => x.toLowerCase()) ?? [];
    const runs = words.map((w, j) => ({ text: (j ? ' ' : '') + w, ...(hi.includes(w.toLowerCase().replace(/[^a-z0-9']/g, '')) ? { fill: pal.accent } : {}) }));
    const t = T(c, ch, { x: g.M, y: H * 0.47, w: g.w, size: 10 * u, name: i ? `Caption ${i + 1}` : 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 4, maxH: H * 0.3, runs });
    an(t, E(i % 2 ? 'pop' : 'rise', 300, 500));
    brandLine(c, k.brand, { delay: 600, y: H * 0.8 });
    progress(c, i, n, H * 0.85, pal.accent, pal.deco);
    timing(c, 3000, i ? { type: 'dissolve', ms: 250 } : undefined);
  });
  done(c);
}

/** Review: five stars pop in sequence, customer quote, initials avatar, name, rating summary. */
export function r5Review(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(rad(0.5, 0.3, 1, mix(pal.bg, pal.accent2, 0.25), pal.bg));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 0));
  const s = 12 * u, gap = 2.5 * u, total = 5 * s + 4 * gap;
  for (let i = 0; i < 5; i++) an(c.path(W / 2 - total / 2 + i * (s + gap), g.safeT + 11 * u, s, s, star(s, s), k.labels?.star ?? '#f5b301', `Star ${i + 1}`), E('pop', 200 + i * 150, 450), i === 4 ? loop('pulse', 1800) : undefined);
  const cardY = g.safeT + 30 * u;
  an(c.rect(g.M, cardY, g.w, H * 0.44, pal.surface, 'Quote card', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 900));
  c.fitStack((sc) => [
    an(T(c, k.quote, { x: g.M + 6 * u, y: 0, w: g.w - 12 * u, size: 7 * u * sc, name: 'Quote', color: pal.ink, face: head, align: 'center', maxLines: 7 }), E('fade', 1200, 700)),
  ], { y0: cardY + 6 * u, y1: cardY + H * 0.44 - 20 * u, gap: () => 0, anchor: 'middle' });
  const ay = cardY + H * 0.44 - 15 * u;
  an(c.circle(W / 2 - 18 * u, ay + 5 * u, 5 * u, pal.accent, 'Avatar'), E('pop', 1700));
  an(T(c, (k.author ?? 'A').split(' ').map((x) => x[0]).join('').slice(0, 2), { x: W / 2 - 23 * u, y: ay + 2.5 * u, w: 10 * u, size: 3.6 * u, name: 'Initials', color: pal.onAccent, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('pop', 1700));
  an(T(c, k.author ?? '', { x: W / 2 - 11 * u, y: ay + 1 * u, w: g.w / 2 + 4 * u, size: 3.6 * u, name: 'Author', color: pal.ink, face: F('montserrat', 700), maxLines: 1 }), E('fade', 1800));
  if (k.role) an(T(c, k.role, { x: W / 2 - 11 * u, y: ay + 6 * u, w: g.w / 2 + 4 * u, size: 2.8 * u, name: 'Author detail', color: pal.muted, maxLines: 1 }), E('fade', 1900));
  if (k.note) an(T(c, k.note, { x: g.M, y: cardY + H * 0.44 + 6 * u, w: g.w, size: 3.6 * u, name: 'Rating summary', color: pal.ink, face: F('montserrat', 700), align: 'center', maxLines: 2 }), E('rise', 2100));
  brandLine(c, k.brand, { delay: 2400 });
  timing(c, 6000);
  done(c);
}

/** We are hiring: huge stacked title, role cards with location pills, perks row, apply CTA. */
export function r5Hiring(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'archivo');
  c.bg(pal.accent);
  const on = pal.onAccent;
  an(T(c, k.kicker ?? 'Join the team', { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: on, maxLines: 1 }), E('fade', 0));
  an(T(c, k.head ?? "We're hiring", { x: g.M - 1 * u, y: g.safeT + 8 * u, w: g.w + 2 * u, size: 17 * u, name: 'Headline', color: on, face: head, maxLines: 2, maxH: H * 0.24 }), E('stomp', 200, 500));
  const roles = (k.items ?? []).slice(0, 4).map((x) => x.split('|'));
  const top = H * 0.36;
  roles.forEach(([role, loc], i) => {
    const y = top + i * 16 * u, d = 700 + i * 250;
    an(c.rect(g.M, y, g.w, 13 * u, pal.bg, `Role ${i + 1} card`, { radius: 2.5 * u }), E('pan-right', d));
    an(T(c, role ?? '', { x: g.M + 4 * u, y: y + 3.6 * u, w: g.w * 0.6, size: 4.6 * u, name: `Role ${i + 1}`, color: pal.ink, face: F('montserrat', 800), maxLines: 1 }), E('pan-right', d));
    if (loc) an(chip(c, loc, { x: W - g.M - 3 * u, y: y + 3.4 * u, size: 2.6 * u, bg: pal.accent, color: on, anchor: 'right', padY: 1.2 * u, name: `Role ${i + 1} location` }), E('pop', d + 200));
  });
  const py = top + roles.length * 16 * u + 4 * u;
  const perks = (k.labels?.perks ?? '').split('|').filter(Boolean).slice(0, 3);
  let x = g.M;
  let prow = 0;
  perks.forEach((p, i) => {
    const [b, t] = chip(c, p, { x, y: py, size: 2.6 * u, bg: { t: 'none' }, color: on, stroke: on, name: `Perk ${i + 1}` });
    if (b.x + b.w > W - g.M) { prow++; const dx = g.M - b.x, dy = prow * 8 * u; b.x += dx; t.x += dx; b.y += dy; t.y += dy; }
    x = b.x + b.w + 2 * u;
    an([b, t], E('fade', 1800 + i * 150));
  });
  if (k.cta) an(chip(c, k.cta, { x: g.M, y: py + 10 * u + prow * 8 * u, size: 3.4 * u, bg: pal.ink, color: pal.bg }), E('pop', 2300), loop('pulse', 1600));
  brandLine(c, k.web, { align: 'left', color: on, delay: 2500 });
  timing(c, 6500);
  done(c);
}

/** App feature: drawn phone with a simple UI, callouts pop out on both sides with leader lines, title + CTA. */
export function r5Phone(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(lin(180, pal.bg, pal.bg2));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 0)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 8.5 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 150)),
  ], { y0: g.safeT + 2 * u, y1: H * 0.22, gap: () => 1.5 * u, anchor: 'top' });
  const pw = 46 * u, ph = pw * 2.05, px = g.M - 2 * u, py = H * 0.25;
  const dev = '#111318', scr = pal.surface;
  an(c.rect(px, py, pw, ph, dev, 'Phone body', { radius: 7 * u, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.5 * u, blur: 5 * u } }), E('rise', 300, 800, 'back-out'));
  const sx = px + 2 * u, sy = py + 2 * u, sw = pw - 4 * u, sh = ph - 4 * u;
  an(c.rect(sx, sy, sw, sh, scr, 'Phone screen', { radius: 5.5 * u }), E('rise', 300, 800, 'back-out'));
  an(c.rect(px + pw / 2 - 7 * u, sy + 1.6 * u, 14 * u, 3 * u, dev, 'Camera notch', { radius: 1.5 * u }), E('rise', 300, 800, 'back-out'));
  const ui = [
    c.rect(sx + 3 * u, sy + 9 * u, sw - 6 * u, 16 * u, pal.accent, 'UI header card', { radius: 2.5 * u }),
    c.rect(sx + 3 * u, sy + 28 * u, (sw - 9 * u) / 2, 14 * u, mix(pal.accent2, '#ffffff', 0.4), 'UI tile 1', { radius: 2 * u }),
    c.rect(sx + 6 * u + (sw - 9 * u) / 2, sy + 28 * u, (sw - 9 * u) / 2, 14 * u, pal.deco, 'UI tile 2', { radius: 2 * u }),
    ...[0, 1, 2, 3].map((i) => c.rect(sx + 3 * u, sy + 46 * u + i * 9 * u, sw - 6 * u, 6.5 * u, i === 1 ? mix(pal.accent, '#ffffff', 0.7) : mix(pal.ink, scr, 0.92), `UI row ${i + 1}`, { radius: 1.6 * u })),
  ];
  ui.forEach((o, i) => an(o, E('fade', 900 + i * 90, 400)));
  const calls = (k.items ?? []).slice(0, 4);
  calls.forEach((it, i) => {
    const y = py + 12 * u + i * 20 * u, d = 1500 + i * 250;
    const bx = px + pw + 7 * u, cw = W - bx - 3 * u;
    const [b, t] = chip(c, it, { x: bx, y, size: 3 * u, bg: pal.ink, color: pal.bg, maxW: cw - 5 * u, radius: 2 * u, name: `Callout ${i + 1}` });
    an(c.rect(px + pw - 4 * u, y + b.h / 2 - 0.2 * u, 11 * u, 0.4 * u, pal.ink, `Callout ${i + 1} line`), E('wipe', d - 100, 400));
    an(c.circle(px + pw - 4 * u, y + b.h / 2, 1 * u, pal.accent, `Callout ${i + 1} dot`), E('pop', d - 150, 300));
    an([b, t], E('pop', d, 450));
  });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: py + ph + 4 * u, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 2700), loop('pulse', 1600));
  timing(c, 6500);
  done(c);
}

