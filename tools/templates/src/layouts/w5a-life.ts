/** W5-A reels: real estate tours, recipes, fitness, travel (9:16, animated). Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, an, loop, timing, done, rf, T, chip, frame, scrim, bleed, hf, brandLine, mix, withAlpha, arcBand, rings, dashes, curvePts, planeD, tapeD, progress, F, onC, type Pt } from './w5a-kit.ts';

/** Real estate tour, 4 pages: exterior + price, interior + stat chips, second room + features, agent card. */
export function r5Tour(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'dm');
  const ph = (k.labels?.photos ?? 'homes,interior,rooms').split(',');
  const n = 4;
  // 1 exterior
  c.page.name = 'Exterior';
  c.bg(pal.ink);
  an(bleed(c, ph[0]), E('fade', 0, 900));
  scrim(c, H * 0.45, H, 0.85);
  an(chip(c, k.kicker ?? 'Just listed', { x: g.M, y: g.safeT + 4 * u, size: 3.2 * u, bg: pal.accent, color: pal.onAccent }), E('pan', 300));
  an(T(c, k.head, { x: g.M, y: H * 0.6, w: g.w, size: 9 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 2, maxH: H * 0.13 }), E('rise', 500));
  if (k.place) an(T(c, k.place, { x: g.M, y: H * 0.74, w: g.w, size: 3.6 * u, name: 'Address', color: '#ffffff', maxLines: 2 }), E('fade', 800));
  if (k.price) an(T(c, k.price, { x: g.M, y: H * 0.79, w: g.w, size: 6.5 * u, role: 'num', name: 'Price', color: '#ffffff', face: F('montserrat', 800), maxLines: 1 }), E('rise', 1100));
  progress(c, 0, n, H * 0.89, '#ffffff', withAlpha('#ffffff', 0.35));
  timing(c, 4000);
  // 2 interior + stats
  c.newPage('Living');
  c.bg(pal.bg);
  an(frame(c, 0, 0, W, H * 0.62, 'rect', ph[1]), E('pan', 0, 1000));
  an(T(c, k.labels?.room1 ?? 'Bright open-plan living', { x: g.M, y: H * 0.66, w: g.w, size: 6.5 * u, name: 'Room title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 400));
  const stats = (k.stats ?? []).slice(0, 3);
  const sw = (g.w - 4 * u) / 3;
  stats.forEach((s, i) => {
    const x = g.M + i * (sw + 2 * u), y = H * 0.75, d = 700 + i * 200;
    an(c.rect(x, y, sw, 15 * u, pal.surface, `Stat ${i + 1} card`, { radius: 2.5 * u }), E('pop', d));
    an(T(c, s.v, { x, y: y + 2.2 * u, w: sw, size: 7 * u, role: 'num', name: `Stat ${i + 1} value`, color: pal.accent, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('pop', d));
    an(T(c, s.l, { x, y: y + 10 * u, w: sw, size: 2.6 * u, role: 'label', name: `Stat ${i + 1} label`, color: pal.muted, align: 'center', maxLines: 1 }), E('fade', d + 150));
  });
  progress(c, 1, n, H * 0.89, pal.accent, pal.deco);
  timing(c, 4000, { type: 'slide', ms: 500 });
  // 3 second room + features
  c.newPage('Features');
  c.bg(pal.bg2);
  an(frame(c, g.M, g.safeT, g.w, H * 0.45, 'rect', ph[2], { radius: 3 * u }), E('pop', 0, 700));
  an(T(c, k.labels?.room2 ?? 'Why you will love it', { x: g.M, y: g.safeT + H * 0.45 + 5 * u, w: g.w, size: 6.5 * u, name: 'Features title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 300));
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    const y = g.safeT + H * 0.45 + 18 * u + i * 8.5 * u, d = 600 + i * 220;
    an(c.circle(g.M + 1.6 * u, y + 2.6 * u, 1.4 * u, pal.accent, `Feature ${i + 1} dot`), E('pop', d));
    an(T(c, it, { x: g.M + 6 * u, y, w: g.w - 6 * u, size: 4 * u, name: `Feature ${i + 1}`, color: pal.ink, maxLines: 1 }), E('pan', d));
  });
  progress(c, 2, n, H * 0.89, pal.accent, pal.deco);
  timing(c, 4500, { type: 'slide', ms: 500 });
  // 4 agent
  c.newPage('Agent', pal.accent);
  const on = pal.onAccent, D = 36 * u;
  an(frame(c, W / 2 - D / 2, H * 0.2, D, D, 'circle', 'none', { name: 'Agent photo' }), E('pop', 100));
  an(T(c, k.name ?? '', { x: g.M, y: H * 0.2 + D + 5 * u, w: g.w, size: 6.5 * u, name: 'Agent name', color: on, face: head, align: 'center', maxLines: 1 }), E('rise', 400));
  if (k.role) an(T(c, k.role, { x: g.M, y: H * 0.2 + D + 14 * u, w: g.w, size: 3.4 * u, name: 'Agent role', color: on, align: 'center', maxLines: 1 }), E('fade', 600));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.6, size: 3.4 * u, bg: on, color: pal.accent, anchor: 'center' }), E('pop', 900), loop('pulse', 1600));
  if (k.phone) an(T(c, k.phone, { x: g.M, y: H * 0.69, w: g.w, size: 4.4 * u, name: 'Phone', color: on, face: F('montserrat', 700), align: 'center', maxLines: 1 }), E('fade', 1100));
  brandLine(c, k.brand, { color: on, delay: 1300, y: H * 0.75 });
  progress(c, 3, n, H * 0.89, on, withAlpha(on, 0.35));
  timing(c, 4000, { type: 'push', ms: 500 });
  done(c);
}

/** Single listing: arch photo, rotating open-house seal, address + price, three icon stats. */
export function r5Listing(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'play');
  c.bg(pal.bg);
  const fw = g.w, fh = H * 0.5, fx = g.M, fy = g.safeT + 2 * u;
  an(frame(c, fx, fy, fw, fh, 'arch', k.labels?.photo ?? 'homes'), E('rise', 0, 900));
  const S = 30 * u, sx = W - g.M - S + 4 * u, sy = fy + fh - S * 0.7;
  an(c.circle(sx + S / 2, sy + S / 2, S / 2, pal.accent, 'Seal'), E('pop', 700), loop('wobble', 2600));
  an(c.path(sx + 2 * u, sy + 2 * u, S - 4 * u, S - 4 * u, arcBand(S - 4 * u, 0.4 * u, 0, 359.9), withAlpha(pal.onAccent, 0.7), 'Seal ring'), E('pop', 700));
  an(T(c, k.labels?.seal ?? 'Open house Sat', { x: sx + 4 * u, y: sy + S * 0.3, w: S - 8 * u, size: 3.6 * u, role: 'label', name: 'Seal text', color: pal.onAccent, align: 'center', maxLines: 3, maxH: S * 0.42 }), E('pop', 800));
  const ty = fy + fh + 6 * u;
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: ty, w: g.w * 0.62, size: 3.1 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 900));
  an(T(c, k.head, { x: g.M, y: ty + 5 * u, w: g.w, size: 7.5 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2 }), E('rise', 1000));
  if (k.place) an(T(c, k.place, { x: g.M, y: ty + 23 * u, w: g.w, size: 3.4 * u, name: 'Address', color: pal.muted, maxLines: 1 }), E('fade', 1200));
  const icons = k.icons ?? ['lucide:bed-double', 'lucide:bath', 'lucide:ruler'];
  const stats = (k.stats ?? []).slice(0, 3);
  const sw = g.w / 3;
  an(c.rect(g.M, ty + 30 * u, g.w, 0.3 * u, pal.deco, 'Divider'), E('wipe', 1300, 600));
  stats.forEach((s, i) => {
    const x = g.M + i * sw, y = ty + 34 * u, d = 1500 + i * 180;
    an(c.icon(icons[i]!, x, y, 6 * u, pal.accent, `Stat ${i + 1} icon`), E('pop', d));
    an(T(c, `${s.v} ${s.l}`, { x: x + 8 * u, y: y + 0.6 * u, w: sw - 9 * u, size: 3.8 * u, name: `Stat ${i + 1}`, color: pal.ink, face: F('montserrat', 700), maxLines: 1 }), E('fade', d));
  });
  if (k.price) an(T(c, k.price, { x: g.M, y: ty + 45 * u, w: g.w, size: 9 * u, role: 'num', name: 'Price', color: pal.ink, face: F('montserrat', 800), maxLines: 1 }), E('rise', 2200), loop('pulse', 2200));
  timing(c, 6000);
  done(c);
}

/** Recipe, 4 pages: dish cover with time chips, ingredients card, method steps, save card. */
export function r5Recipe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'fraunces');
  const n = 4;
  c.page.name = 'Cover';
  c.bg(pal.ink);
  an(bleed(c, k.labels?.photo ?? 'food'), E('fade', 0, 900));
  scrim(c, H * 0.4, H, 0.88);
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: H * 0.56, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 1 }), E('fade', 300));
  an(T(c, k.head, { x: g.M, y: H * 0.6, w: g.w, size: 10 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 3, maxH: H * 0.17 }), E('rise', 500));
  const facts = [k.time, k.labels?.serves, k.labels?.level].filter(Boolean) as string[];
  let x = g.M;
  facts.forEach((f, i) => { const [b, t] = chip(c, f, { x, y: H * 0.79, size: 2.8 * u, bg: withAlpha('#ffffff', 0.2), color: '#ffffff' }); x = b.x + b.w + 2 * u; an([b, t], E('pop', 900 + i * 150)); });
  progress(c, 0, n, H * 0.88, '#ffffff', withAlpha('#ffffff', 0.35));
  timing(c, 3800);
  c.newPage('Ingredients', pal.bg);
  an(T(c, k.labels?.ingTitle ?? 'You will need', { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 8 * u, name: 'Ingredients title', color: pal.ink, face: head, maxLines: 1 }), E('rise', 0));
  const ings = (k.items ?? []).slice(0, 8);
  const top = g.safeT + 18 * u;
  an(c.rect(g.M, top, g.w, ings.length * 12 * u + 6 * u, pal.surface, 'Ingredients card', { radius: 3 * u }), E('fade', 200));
  ings.forEach((it, i) => {
    const [q, nm] = it.includes('|') ? it.split('|') : ['', it];
    const y = top + 4.5 * u + i * 12 * u, d = 400 + i * 180;
    an(T(c, q, { x: g.M + 4 * u, y, w: 18 * u, size: 4.4 * u, name: `Qty ${i + 1}`, color: pal.accent, face: F('montserrat', 800), maxLines: 1 }), E('pan', d));
    an(T(c, nm, { x: g.M + 23 * u, y, w: g.w - 27 * u, size: 4.8 * u, name: `Ingredient ${i + 1}`, color: pal.ink, maxLines: 1 }), E('pan', d));
  });
  progress(c, 1, n, H * 0.88, pal.accent, pal.deco);
  timing(c, Math.max(4500, (400 + ings.length * 180 + 600) * 2), { type: 'slide', ms: 450 });
  c.newPage('Method', pal.bg2);
  an(T(c, k.labels?.methodTitle ?? 'Method', { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 8 * u, name: 'Method title', color: pal.ink, face: head, maxLines: 1 }), E('rise', 0));
  const steps = (k.labels?.steps ?? '').split('|').filter(Boolean).slice(0, 5);
  c.fitStack((s) => steps.map((st, i) => {
    const d = 400 + i * 300;
    const num = an(c.circle(g.M + 3.5 * u, 0, 3.5 * u, pal.accent, `Step ${i + 1} disc`), E('pop', d));
    const nt = an(T(c, String(i + 1), { x: g.M, y: 0, w: 7 * u, size: 3.6 * u, name: `Step ${i + 1} number`, color: pal.onAccent, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('pop', d));
    const t = an(T(c, st, { x: g.M + 11 * u, y: 0, w: g.w - 11 * u, size: 5.2 * u * s, name: `Step ${i + 1}`, color: pal.ink, maxLines: 4 }), E('fade', d + 100));
    num.y = t.y + 0.2 * u; nt.y = num.y + 3.5 * u - nt.h / 2;
    return [t, num, nt];
  }), { y0: g.safeT + 20 * u, y1: H * 0.82, gap: () => 6 * u, anchor: 'top' });
  for (const o of c.objs) if (/^Step \d+ (disc|number)$/.test(o.name ?? '')) {
    const t = c.objs.find((x) => x.name === o.name!.replace(/ (disc|number)$/, ''));
    if (t) { if (o.name!.endsWith('disc')) o.y = t.y; else o.y = t.y + 3.5 * u - o.h / 2; }
  }
  progress(c, 2, n, H * 0.88, pal.accent, pal.deco);
  timing(c, Math.max(5000, (500 + steps.length * 300 + 600) * 2), { type: 'slide', ms: 450 });
  c.newPage('Save', pal.accent);
  const on = pal.onAccent;
  an(T(c, k.labels?.end ?? 'Save this recipe', { x: g.M, y: H * 0.36, w: g.w, size: 10 * u, name: 'End title', color: on, face: head, align: 'center', maxLines: 2 }), E('stomp', 200));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.54, size: 3.3 * u, bg: on, color: pal.accent, anchor: 'center' }), E('pop', 700), loop('pulse', 1600));
  brandLine(c, k.handle, { color: on, delay: 1000, y: H * 0.64 });
  progress(c, 3, n, H * 0.88, on, withAlpha(on, 0.35));
  timing(c, 3500, { type: 'push', ms: 450 });
  done(c);
}

/** Plate from above: round food photo in a slowly turning rim, ingredient chips pop around it, name + time. */
export function r5Plate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'shrikhand');
  c.bg(rad(0.5, 0.4, 0.9, pal.bg2, pal.bg));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 0));
  const D = 74 * u, cx = W / 2, cy = H * 0.38;
  an(c.circle(cx, cy, D / 2 + 6 * u, pal.surface, 'Plate', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } }), E('pop', 100, 700));
  an(c.path(cx - D / 2 - 4 * u, cy - D / 2 - 4 * u, D + 8 * u, D + 8 * u, rings(D + 8 * u, 1, 0.5 * u), withAlpha(pal.accent, 0.5), 'Plate rim'), E('fade', 300));
  an(frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', k.labels?.photo ?? 'food', { name: 'Dish photo' }), E('pop', 400, 800), loop('spin', 40000));
  const ings = (k.items ?? []).slice(0, 5);
  const spots: Pt[] = [[0.06, -0.47], [0.62, -0.42], [0.66, 0.38], [0.02, 0.43], [0.36, 0.5]];
  ings.forEach((it, i) => {
    const [sx, sy] = spots[i]!;
    const [b, t] = chip(c, it, { x: W * sx + (i % 2 ? -2 * u : 2 * u), y: cy + sy * D, size: 2.8 * u, bg: i % 2 ? pal.accent : pal.ink, color: i % 2 ? pal.onAccent : pal.bg, maxW: W * 0.4 });
    if (b.x + b.w > W - 3 * u) { const dx = W - 3 * u - b.x - b.w; b.x += dx; t.x += dx; }
    an([b, t], E('pop', 1000 + i * 180), loop('hop', 2400 + i * 200));
  });
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 10 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 1900)),
    [k.time, k.labels?.serves].some(Boolean) ? an(T(c, [k.time, k.labels?.serves].filter(Boolean).join('  ·  '), { x: g.M, y: 0, w: g.w, size: 3.4 * u * s, role: 'label', name: 'Time', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2200)) : null,
  ], { y0: cy + D / 2 + 15 * u, y1: H * 0.82, gap: () => 2.5 * u, anchor: 'top' });
  brandLine(c, k.handle, { delay: 2400 });
  timing(c, 6000);
  done(c);
}

/** Workout card: total-minutes ring, exercise rows whose duration bars wipe in turn, CTA. */
export function r5Workout(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'teko');
  c.bg(pal.bg);
  const D = 34 * u, cx = W - g.M - D / 2, cy = g.safeT + D / 2 + 2 * u;
  an(c.path(cx - D / 2, cy - D / 2, D, D, arcBand(D, 2.4 * u, 0, 359.9), pal.deco, 'Timer track'), E('fade', 0));
  an(c.path(cx - D / 2, cy - D / 2, D, D, arcBand(D, 2.4 * u, 0, 290), pal.accent, 'Timer'), E('wipe', 200, 800), loop('spin', 8000));
  an(T(c, k.labels?.total ?? '20', { x: cx - D / 2, y: cy - 8 * u, w: D, size: 12 * u, name: 'Total minutes', color: pal.ink, face: F('teko', 700, { lineH: 0.9, scale: 1.2 }), align: 'center', maxLines: 1, maxH: 12 * u }), E('pop', 400));
  an(T(c, 'min', { x: cx - D / 2, y: cy + 4 * u, w: D, size: 2.8 * u, role: 'label', name: 'Minutes label', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 500));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w - D - 4 * u, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: g.safeT + 9 * u, w: g.w - D - 4 * u, size: 11 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 3, maxH: D + 4 * u }), E('rise', 200));
  const rows = (k.items ?? []).slice(0, 6).map((x) => x.split('|'));
  const top = g.safeT + D + 14 * u, rh = Math.min(15 * u, (H * 0.86 - top - 14 * u) / Math.max(1, rows.length));
  const maxS = Math.max(...rows.map(([, s]) => parseInt(s ?? '30', 10) || 30));
  rows.forEach(([name, secs], i) => {
    const y = top + i * rh, d = 700 + i * 260, sec = parseInt(secs ?? '30', 10) || 30;
    an(T(c, String(i + 1).padStart(2, '0'), { x: g.M, y, w: 9 * u, size: 4.4 * u, name: `Row ${i + 1} number`, color: pal.accent, face: F('teko', 700, { scale: 1.2 }), maxLines: 1 }), E('fade', d));
    an(T(c, name, { x: g.M + 10 * u, y, w: g.w * 0.6, size: 4.2 * u, name: `Exercise ${i + 1}`, color: pal.ink, face: F('montserrat', 700), maxLines: 1 }), E('pan', d));
    an(T(c, `${sec}s`, { x: W - g.M - 16 * u, y, w: 16 * u, size: 4 * u, name: `Exercise ${i + 1} time`, color: pal.muted, align: 'right', maxLines: 1 }), E('fade', d + 150));
    an(c.rect(g.M + 10 * u, y + 7.2 * u, g.w - 10 * u, 1.6 * u, pal.deco, `Row ${i + 1} track`, { radius: 0.8 * u }), E('fade', d));
    an(c.rect(g.M + 10 * u, y + 7.2 * u, ((g.w - 10 * u) * sec) / maxS, 1.6 * u, i % 2 ? pal.accent2 : pal.accent, `Row ${i + 1} bar`, { radius: 0.8 * u }), E('wipe', d + 100, 600));
  });
  if (k.cta) an(chip(c, k.cta, { x: g.M, y: top + rows.length * rh + 3 * u, size: 3.2 * u, bg: pal.ink, color: pal.bg }), E('pop', 700 + rows.length * 260 + 200), loop('pulse', 1600));
  brandLine(c, k.handle, { align: 'right', delay: 700 + rows.length * 260 + 300 });
  timing(c, Math.max(6500, (700 + rows.length * 260 + 1000) * 2));
  done(c);
}

/** Interval rounds, multi-page: cover, then one page per move with a huge rep count and a shrinking timer bar. */
export function r5Rounds(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'anton');
  const moves = (k.items ?? []).slice(0, 4).map((x) => x.split('|'));
  const n = moves.length + 1;
  c.page.name = 'Cover';
  c.bg('#111111');
  an(bleed(c, k.labels?.photo ?? 'fitness'), E('fade', 0, 800));
  c.rect(0, 0, W, H, withAlpha('#000000', 0.55), 'Dim');
  an(T(c, k.kicker ?? 'Round 1 of 3', { x: g.M, y: H * 0.3, w: g.w, size: 3.6 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 1 }), E('fade', 200));
  an(T(c, k.head, { x: g.M, y: H * 0.35, w: g.w, size: 15 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 3, maxH: H * 0.3 }), E('stomp', 400));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: H * 0.7, w: g.w, size: 3.8 * u, name: 'Subheading', color: '#ffffff', maxLines: 2 }), E('rise', 900));
  progress(c, 0, n, H * 0.86, pal.accent, withAlpha('#ffffff', 0.3));
  timing(c, 3500);
  moves.forEach(([name, reps, tip], i) => {
    c.newPage(`Move ${i + 1}`, i % 2 ? pal.accent : pal.bg);
    const ink = i % 2 ? pal.onAccent : pal.ink, acc = i % 2 ? pal.onAccent : pal.accent;
    an(T(c, `Move ${i + 1} / ${moves.length}`, { x: g.M, y: g.safeT + 4 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Counter', color: ink, maxLines: 1 }), E('fade', 0));
    an(T(c, reps ?? '', { x: g.M - 1 * u, y: H * 0.18, w: g.w + 2 * u, size: 46 * u, name: 'Reps', color: acc, face: head, maxLines: 1, maxH: H * 0.3 }), E('stomp', 200, 500), loop('pulse', 1000));
    an(T(c, name ?? '', { x: g.M, y: H * 0.5, w: g.w, size: 10 * u, name: 'Move name', color: ink, face: head, maxLines: 2 }), E('rise', 500));
    if (tip) an(T(c, tip, { x: g.M, y: H * 0.66, w: g.w, size: 3.8 * u, name: 'Tip', color: ink, maxLines: 3 }), E('fade', 800));
    an(c.rect(g.M, H * 0.8, g.w, 1.6 * u, withAlpha(ink, 0.25), 'Timer track', { radius: 0.8 * u }), E('fade', 300));
    an(c.rect(g.M, H * 0.8, g.w, 1.6 * u, acc, 'Timer bar', { radius: 0.8 * u }), E('wipe', 400, 1200));
    progress(c, i + 1, n, H * 0.86, acc, withAlpha(ink, 0.3));
    timing(c, 4000, { type: i % 2 ? 'push' : 'slide', ms: 400 });
  });
  done(c);
}

/** Passport travel: photo backdrop, destination in big type, dashed flight path with a plane, ink stamps. */
export function r5Passport(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bebas');
  c.bg('#0f172a');
  an(bleed(c, k.labels?.photo ?? 'travel'), E('fade', 0, 900));
  scrim(c, 0, H * 0.4, 0.6, true);
  scrim(c, H * 0.5, H, 0.85);
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 1 }), E('fade', 200));
  const p0: Pt = [g.M + 4 * u, H * 0.3], p1: Pt = [W - g.M - 6 * u, H * 0.2], q: Pt = [W * 0.5, H * 0.06];
  const pts = curvePts(p0, q, p1, 30);
  an(c.path(0, 0, W, H * 0.4, dashes(pts, 2.2 * u, 1.6 * u, 0.6 * u), '#ffffff', 'Flight path'), E('wipe', 400, 1000));
  an(c.circle(p0[0], p0[1], 1.6 * u, '#ffffff', 'Origin dot'), E('pop', 300));
  an(c.path(p1[0] - 4 * u, p1[1] - 4 * u, 9 * u, 7 * u, planeD(9 * u, 7 * u), pal.accent, 'Plane', { rot: 18 }), E('pan', 1200, 600), loop('hop', 2000));
  const S = 30 * u;
  const stamps = (k.items ?? []).slice(0, 2);
  stamps.forEach((st, i) => {
    const sx = i ? W - g.M - S : g.M, sy = H * 0.36 + i * 4 * u, rot = i ? 10 : -12, col = i ? pal.accent2 : pal.accent;
    an(c.circle(sx + S / 2, sy + S / 2, S / 2 - 0.5 * u, withAlpha('#000000', 0.55), `Stamp ${i + 1} disc`), E('stomp', 1500 + i * 300));
    an(c.path(sx, sy, S, S, rings(S, 2, 0.5 * u), withAlpha(col, 0.9), `Stamp ${i + 1}`, { rot }), E('stomp', 1500 + i * 300));
    an(T(c, st, { x: sx + 5 * u, y: sy + S * 0.36, w: S - 10 * u, size: 3.2 * u, role: 'label', name: `Stamp ${i + 1} text`, color: '#ffffff', align: 'center', maxLines: 2, maxH: S * 0.32, extra: { rot } }), E('stomp', 1500 + i * 300));
  });
  an(T(c, k.head, { x: g.M, y: H * 0.6, w: g.w, size: 20 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 2, maxH: H * 0.18 }), E('rise', 600));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: H * 0.79, w: g.w, size: 3.6 * u, name: 'Subheading', color: '#ffffff', maxLines: 2 }), E('fade', 1000));
  brandLine(c, k.handle, { color: '#ffffff', align: 'left', delay: 2000, y: H * 0.86 });
  timing(c, 6000);
  done(c);
}

/** Travel memories slideshow: one taped polaroid per page with a handwritten caption (dissolve / slide). */
export function r5Polaroids(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const hand = F('caveat', 700, { lineH: 1.0, scale: 1.25 });
  const slides = (k.items ?? []).slice(0, 5).map((x) => x.split('|'));
  const trs = ['slide', 'dissolve', 'push', 'wipe'];
  slides.forEach(([cap, hint], i) => {
    if (i) c.newPage(`Memory ${i + 1}`); else c.page.name = 'Memory 1';
    c.bg(lin(170, i % 2 ? pal.bg2 : pal.bg, mix(pal.bg, pal.accent2, 0.2)));
    if (i === 0) {
      an(T(c, k.head, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 11 * u, name: 'Headline', color: pal.ink, face: hand, align: 'center', maxLines: 2 }), E('fade', 0, 700));
    } else an(T(c, k.kicker ?? k.head, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 6 * u, name: 'Title', color: pal.muted, face: hand, align: 'center', maxLines: 1 }), E('fade', 0));
    const rot = [-4, 3, -2, 4, -3][i]!, cw = 80 * u, fw = cw - 8 * u, ch = fw + 26 * u, cx = W / 2 - cw / 2, cy = H * 0.25;
    an(c.rect(cx, cy, cw, ch, '#ffffff', 'Polaroid', { rot, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } }), E('drop', 200, 800, 'back-out'));
    const a = (rot * Math.PI) / 180, ccx = W / 2, ccy = cy + ch / 2, fcx = W / 2, fcy = cy + 4 * u + fw / 2;
    const rx = ccx + (fcx - ccx) * Math.cos(a) - (fcy - ccy) * Math.sin(a), ry = ccy + (fcx - ccx) * Math.sin(a) + (fcy - ccy) * Math.cos(a);
    an(frame(c, rx - fw / 2, ry - fw / 2, fw, fw, 'rect', hint || 'travel', { rot, name: 'Memory photo' }), E('drop', 200, 800, 'back-out'));
    const capY = cy + fw + 7 * u;
    const cty = ccy + (capY + 7 * u - ccy) * Math.cos(a), ctx2 = ccx - (capY + 7 * u - ccy) * Math.sin(a);
    an(T(c, cap, { x: ctx2 - fw / 2, y: cty - 7 * u, w: fw, size: 8 * u, name: 'Caption', color: '#27272a', face: hand, align: 'center', maxLines: 1, maxH: 14 * u, extra: { rot } }), E('fade', 1000, 700));
    an(c.path(W / 2 - 12 * u, cy - 3.5 * u, 24 * u, 7 * u, tapeD(24 * u, 7 * u), withAlpha(pal.accent2, 0.8), 'Tape', { rot: rot * -1.5 }), E('pop', 900));
    if (i === slides.length - 1) brandLine(c, k.handle, { delay: 1100, color: pal.muted });
    timing(c, 3500, i ? { type: trs[(i - 1) % trs.length]!, ms: 500 } : undefined);
  });
  done(c);
}

/** Itinerary: photo strip header, destination title, vertical Day 1-2-3 timeline drawing down with dots. */
export function r5Itinerary(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'playIt');
  c.bg(pal.bg);
  const hints = (k.labels?.photos ?? 'travel,beach,city').split(',');
  const sw = (W - 4 * u) / 3;
  hints.slice(0, 3).forEach((h, i) => an(frame(c, i * (sw + 2 * u), 0, sw, H * 0.24, 'rect', h, { name: `Strip ${i + 1}` }), E('drop', i * 150, 700)));
  an(T(c, k.head, { x: g.M, y: H * 0.27, w: g.w, size: 10 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2 }), E('rise', 500));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: H * 0.27 + 23 * u, w: g.w, size: 3.4 * u, role: 'label', name: 'Subheading', color: pal.accent, maxLines: 1 }), E('fade', 700));
  const days = (k.items ?? []).slice(0, 4).map((x) => x.split('|'));
  const top = H * 0.27 + 31 * u, rh = Math.min(20 * u, (H * 0.85 - top) / Math.max(1, days.length));
  an(c.rect(g.M + 3 * u - 0.3 * u, top + 2 * u, 0.6 * u, rh * (days.length - 1) + 1 * u, pal.deco, 'Timeline'), E('wipe', 800, 900));
  days.forEach(([d, act], i) => {
    const y = top + i * rh, dl = 1000 + i * 350;
    an(c.circle(g.M + 3 * u, y + 2.6 * u, 2.4 * u, pal.accent, `Day ${i + 1} dot`), E('pop', dl));
    an(T(c, d ?? '', { x: g.M + 9 * u, y, w: g.w - 9 * u, size: 3 * u, role: 'label', name: `Day ${i + 1} label`, color: pal.accent, maxLines: 1 }), E('fade', dl));
    an(T(c, act ?? '', { x: g.M + 9 * u, y: y + 5 * u, w: g.w - 9 * u, size: 4.2 * u, name: `Day ${i + 1}`, color: pal.ink, maxLines: 2, maxH: rh - 7 * u }), E('pan', dl + 100));
  });
  brandLine(c, k.handle, { align: 'right', delay: 2600 });
  timing(c, 6500);
  done(c);
}

