/** W6-B reels (9:16, animated), premium tier: cinema letterbox, lookbook pages, orbit features, ritual steps, kinetic quote, estate tour. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, X, an, loop, timing, rf, T, chip, frame, scrim, bleed, hf, F, mix, withAlpha, tone, fin, ink, filt, btn, rule, progress, archRing, ringD, linkSticker, outline } from './w6b-kit.ts';

const split = (s?: string) => (s ?? '').split('|');

/** Cinema: letterbox bars over a slow photo, centred serif title card; page 2 credits-style details. */
export function r6Cinema(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'playIt');
  c.page.name = 'Title';
  c.bg('#0b0b0b');
  an(filt(bleed(c, k.labels?.photo), { brightness: -0.18 }), E('fade', 0, 1400));
  an(scrim(c, H * 0.3, H * 0.75, 0.55, false), E('fade', 0, 800));
  const bar = H * 0.16;
  an(c.rect(0, 0, W, bar, '#0b0b0b', 'Letterbox top'), E('drop', 0, 900));
  an(c.rect(0, H - bar, W, bar, '#0b0b0b', 'Letterbox bottom'), E('rise', 0, 900));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: bar - 7 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: '#e8e2d6', align: 'center', maxLines: 1, face: F('cinzel', 500, { ls: 0.3 }) }), E('fade', 600, 900));
  an(T(c, k.head, { x: g.M, y: H * 0.42, w: g.w, size: 12 * u, name: 'Headline', color: '#ffffff', face: head, align: 'center', maxLines: 3, maxH: H * 0.2 }), E('fade', 900, 1100));
  an(rule(c, W / 2 - 8 * u, H * 0.64, 16 * u, pal.accent === '#111111' ? '#ffffff' : mix(pal.accent, '#ffffff', 0.3), 0.3, 'Title rule'), E('wipe', 1500, 700));
  if (k.sub) an(T(c, k.sub, { x: g.M, y: H * 0.66, w: g.w, size: 3.2 * u, name: 'Tagline', color: '#e8e2d6', align: 'center', maxLines: 2, italic: true }), E('fade', 1800));
  timing(c, 5000);
  c.newPage('Details', '#0b0b0b');
  const gold = mix(pal.accent, '#ffffff', pal.dark ? 0 : 0.35);
  an(c.path(6 * u, H * 0.2, W - 12 * u, H * 0.6, outline(W - 12 * u, H * 0.6, 0.2 * u), withAlpha('#ffffff', 0.35), 'Frame line'), E('fade', 0, 800));
  an(T(c, k.head2 ?? k.head, { x: g.M, y: H * 0.26, w: g.w, size: 7.5 * u, name: 'Title', color: '#ffffff', face: head, align: 'center', maxLines: 2 }), E('rise', 300));
  const rows: [string, string | undefined][] = [[k.labels?.l1 ?? 'When', k.date], [k.labels?.l2 ?? 'Time', k.time], [k.labels?.l3 ?? 'Where', k.place]];
  rows.filter(([, v]) => v).forEach(([l, v], i) => {
    const y = H * 0.4 + i * 11 * u, d = 600 + i * 220;
    an(T(c, l, { x: g.M, y, w: g.w, size: 2.4 * u, role: 'label', name: `${l} label`, color: gold, align: 'center', maxLines: 1, face: F('cinzel', 700, { ls: 0.3 }) }), E('fade', d));
    an(T(c, v!, { x: g.M, y: y + 4 * u, w: g.w, size: 4 * u, name: l, color: '#ffffff', align: 'center', maxLines: 1 }), E('rise', d + 80));
  });
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.72, '#ffffff', '#111111', { size: 3 * u }), E('pop', 1500), loop('pulse', 1800));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.84, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: '#bdb6a7', align: 'center', maxLines: 1 }), E('fade', 1700));
  timing(c, 5000, { type: 'dissolve', ms: 700 });
  fin(c, k);
}

/** Lookbook: one framed photo per page with a page counter and item caption, then a brand + CTA page. */
export function r6Lookbook(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'bodoni');
  const looks = (k.items ?? []).slice(0, 4).map(split);
  const n = looks.length + 1;
  looks.forEach(([name, price, hint], i) => {
    if (i) c.newPage(`Look ${i + 1}`, pal.bg); else { c.page.name = 'Look 1'; c.bg(pal.bg); }
    const fx = 7 * u, fw = W - 14 * u, fy = g.safeT + 8 * u, fh = H * 0.62;
    an(c.rect(fx - 1.6 * u, fy - 1.6 * u, fw + 3.2 * u, fh + 3.2 * u, pal.surface, `Look ${i + 1} mat`, { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 0, 700));
    an(frame(c, fx, fy, fw, fh, 'rect', hint || k.labels?.photo, { name: `Look ${i + 1} photo` }), E('rise', 0, 700));
    an(T(c, `${String(i + 1).padStart(2, '0')} / ${String(looks.length).padStart(2, '0')}`, { x: g.M, y: g.safeT, w: g.w, size: 2.6 * u, name: 'Counter', color: pal.muted, maxLines: 1, face: F('ibm-plex-mono', 500, { ls: 0.1 }) }), E('fade', 200));
    if (k.brand) an(T(c, k.brand, { x: g.M, y: g.safeT, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 }), E('fade', 200));
    an(T(c, name ?? '', { x: g.M, y: fy + fh + 6 * u, w: g.w * 0.7, size: 7 * u, name: 'Item name', color: pal.ink, face: head, maxLines: 2 }), E('rise', 600));
    if (price) an(T(c, price, { x: g.M + g.w * 0.7, y: fy + fh + 7 * u, w: g.w * 0.3, size: 4.4 * u, name: 'Item price', color: pal.accent, align: 'right', maxLines: 1, weight: 700 }), E('pop', 900));
    progress(c, i, n, H * 0.88, pal.ink, pal.deco);
    timing(c, 3500, i ? { type: 'slide', ms: 500 } : undefined);
  });
  c.newPage('Shop', pal.accent);
  const on = pal.onAccent;
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: H * 0.3, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: on, align: 'center', maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: H * 0.35, w: g.w, size: 12 * u, name: 'Headline', color: on, face: head, align: 'center', maxLines: 3, maxH: H * 0.24 }), E('rise', 300, 800));
  if (k.sub) an(T(c, k.sub, { x: g.M + 4 * u, y: H * 0.6, w: g.w - 8 * u, size: 3.4 * u, name: 'Subheading', color: on, align: 'center', maxLines: 3 }), E('fade', 700));
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.7, on, pal.accent, { size: 3.2 * u }), E('pop', 1000), loop('pulse', 1700));
  progress(c, n - 1, n, H * 0.88, on, withAlpha(on, 0.35));
  timing(c, 4000, { type: 'push', ms: 600 });
  fin(c, k);
}

/** Orbit: product disc, thin orbit ring, four feature callouts popping round it, headline above, price chip below. */
export function r6Orbit(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(rad(0.5, 0.48, 0.75, mix(pal.accent, pal.bg, 0.78), pal.bg));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 10 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, maxH: 24 * u }), E('rise', 200, 800));
  const cx = W / 2, cy = H * 0.5, R = 40 * u, D = 52 * u;
  an(c.path(cx - R, cy - R, 2 * R, 2 * R, ringD(2 * R, 0.25 * u), withAlpha(pal.ink, 0.35), 'Orbit ring'), E('fade', 400, 800), loop('spin', 20000));
  an(c.circle(cx, cy, D / 2 + 1.5 * u, pal.surface, 'Product mat'), E('pop', 500));
  an(frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', k.labels?.photo, { name: 'Product photo' }), E('pop', 550, 700), loop('breathe', 5000));
  const feats = (k.items ?? []).slice(0, 4);
  const pos: [number, number, 'left' | 'right'][] = [[cx - R * 0.95, cy - R * 0.85, 'left'], [cx + R * 0.95, cy - R * 0.55, 'right'], [cx - R * 1.0, cy + R * 0.55, 'left'], [cx + R * 0.95, cy + R * 0.9, 'right']];
  feats.forEach((f, i) => {
    const [x, y, side] = pos[i]!, d = 1000 + i * 250;
    an(c.circle(side === 'left' ? x + R * 0.33 : x - R * 0.33, y + 2.5 * u, 1.2 * u, pal.accent, `Feature ${i + 1} dot`), E('pop', d));
    an(chip(c, f, { x: side === 'left' ? Math.max(3 * u, x - 6 * u) : Math.min(W - 3 * u, x + 6 * u), y, size: 2.8 * u, bg: pal.surface, color: pal.ink, anchor: side === 'left' ? 'left' : 'right', maxW: 34 * u, name: `Feature ${i + 1}`, role: 'body' }), E(side === 'left' ? 'pan' : 'pan-right', d));
  });
  const by = cy + R + 10 * u;
  if (k.price) an(T(c, k.price, { x: g.M, y: by, w: g.w, size: 7 * u, name: 'Price', color: pal.ink, face: head, align: 'center', maxLines: 1 }), E('rise', 2100));
  if (k.cta) an(btn(c, k.cta, W / 2, by + 11 * u, pal.accent, pal.onAccent, { size: 3 * u }), E('pop', 2300), loop('pulse', 1700));
  timing(c, 6500);
  fin(c, k);
}

/** Ritual: one step per page — big clock time, arch photo, step title + note, progress — then a summary list page. */
export function r6Ritual(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'dm');
  const steps = (k.items ?? []).slice(0, 4).map(split);
  const n = steps.length + 2;
  c.page.name = 'Intro';
  c.bg(lin(180, pal.bg, pal.bg2));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: H * 0.25, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: H * 0.3, w: g.w, size: 12 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3, maxH: H * 0.2 }), E('rise', 300, 900));
  an(c.circle(W / 2, H * 0.68, 22 * u, pal.accent, 'Sun disc'), E('rise', 700, 900), loop('breathe', 4000));
  an(c.path(W / 2 - 34 * u, H * 0.68, 68 * u, 22 * u, `M0 ${22 * u}C${12 * u} ${4 * u} ${24 * u} 0 ${34 * u} ${6 * u}C${46 * u} ${12 * u} ${56 * u} ${2 * u} ${68 * u} ${10 * u}V${22 * u}Z`, mix(pal.accent, pal.ink, 0.45), 'Hill'), E('rise', 800, 900));
  an(c.rect(W / 2 - 34 * u, H * 0.68 + 22 * u, 68 * u, 0.4 * u, pal.ink, 'Ground line'), E('wipe', 900));
  progress(c, 0, n, H * 0.88, pal.accent, pal.deco);
  timing(c, 3500);
  steps.forEach(([time, title, note, hint], i) => {
    c.newPage(`Step ${i + 1}`, pal.bg);
    an(T(c, time ?? '', { x: g.M, y: g.safeT + 1 * u, w: g.w, size: 14 * u, name: 'Time', color: pal.accent, face: F('dm-serif-display', 400, { lineH: 1.0 }), maxLines: 1 }), E('rise', 0, 700));
    const aw = W - 2 * g.M - 10 * u, ah = H * 0.44, ax = W - g.M - aw, ay = g.safeT + 18 * u;
    an(c.path(ax - 3 * u, ay + 3 * u, aw, ah, archRing(aw, ah, 0.3 * u), pal.accent, 'Arch line'), E('fade', 300));
    an(frame(c, ax, ay, aw, ah, 'arch', hint || k.labels?.photo, { name: 'Step photo' }), E('rise', 200, 800));
    an(T(c, title ?? '', { x: g.M, y: ay + ah + 6 * u, w: g.w, size: 8 * u, name: 'Step title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 700));
    if (note) an(T(c, note, { x: g.M, y: ay + ah + 24 * u, w: g.w * 0.9, size: 3.6 * u, name: 'Step note', color: pal.muted, maxLines: 3 }), E('fade', 1000));
    progress(c, i + 1, n, H * 0.88, pal.accent, pal.deco);
    timing(c, 4000, { type: 'slide', ms: 500 });
  });
  c.newPage('Summary', pal.surface);
  an(T(c, k.head2 ?? 'Save this routine', { x: g.M, y: g.safeT + 6 * u, w: g.w, size: 8.4 * u, name: 'Summary title', color: pal.ink, face: head, maxLines: 2 }), E('rise', 100));
  steps.forEach(([time, title], i) => {
    const y = g.safeT + 30 * u + i * 13 * u, d = 400 + i * 200;
    an(rule(c, g.M, y - 2 * u, g.w, pal.deco, 0.2, `Row ${i + 1} rule`), E('fade', d));
    an(T(c, time ?? '', { x: g.M, y, w: 22 * u, size: 4 * u, name: `Row ${i + 1} time`, color: pal.accent, maxLines: 1, weight: 700 }), E('fade', d));
    an(T(c, title ?? '', { x: g.M + 24 * u, y, w: g.w - 24 * u, size: 4 * u, name: `Row ${i + 1} title`, color: pal.ink, maxLines: 1 }), E('pan', d));
  });
  if (k.cta) an(btn(c, k.cta, W / 2, g.safeT + 36 * u + steps.length * 13 * u, pal.accent, pal.onAccent, { size: 3 * u }), E('pop', 1400), loop('pulse', 1700));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.82, w: g.w, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1500));
  progress(c, n - 1, n, H * 0.88, pal.accent, pal.deco);
  timing(c, 4500, { type: 'push', ms: 600 });
  fin(c, k);
}

/** Kinetic quote: quote lines ('|' breaks) appear one by one, one key line gets a highlight bar, author slides in. */
export function r6Quote(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const qf = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.bg);
  an(c.path(g.M, g.safeT + 4 * u, 18 * u, 14 * u, quote(18 * u, 14 * u), pal.accent, 'Quote mark'), E('pop', 100), loop('breathe', 4500));
  const lines = split(k.quote);
  const hi = Number(k.labels?.hi ?? lines.length - 1);
  let y = H * 0.27;
  const size = Number(k.labels?.qs ?? 11) * u;
  lines.forEach((l, i) => {
    const t = T(c, l, { x: g.M, y, w: g.w, size, name: `Line ${i + 1}`, color: i === hi ? ink(pal.accent2, pal.ink) : pal.ink, face: qf, maxLines: 2 });
    if (i === hi) {
      c.hug(t, 2 * u);
      const bar = c.rect(t.x - 1.5 * u, t.y + t.h * 0.12, t.w + 3 * u, t.h * 0.86, pal.accent2, 'Highlight bar');
      c.drop(bar); c.page.objects.splice(c.page.objects.indexOf(t), 0, bar);
      an(bar, E('wipe', 600 + i * 450 + 300, 600));
    }
    an(t, E('rise', 600 + i * 450, 600));
    y += t.h + 1.5 * u;
  });
  an(rule(c, g.M, y + 5 * u, 10 * u, pal.accent, 0.4, 'Author rule'), E('wipe', 900 + lines.length * 450));
  if (k.author) an(T(c, k.author, { x: g.M + 13 * u, y: y + 3.2 * u, w: g.w - 13 * u, size: 3.4 * u, name: 'Author', color: pal.ink, weight: 700, maxLines: 1 }), E('pan', 1000 + lines.length * 450));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.84, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }), E('fade', 1200 + lines.length * 450));
  timing(c, Math.max(6000, 2 * (2000 + lines.length * 450)));
  fin(c, k);
}
const quote = (w: number, h: number) => {
  const bw = w * 0.42, r = bw / 2;
  const one = (x: number) => `M${x + r} ${h * 0.55}A${r} ${r} 0 1 1 ${x + bw} ${h * 0.55 - r}C${x + bw} ${h * 0.2} ${x + bw * 0.7} ${h * 0.05} ${x + bw * 0.25} 0L${x + bw * 0.2} ${h * 0.1}C${x + bw * 0.55} ${h * 0.18} ${x + bw * 0.7} ${h * 0.3} ${x + bw * 0.72} ${h * 0.4}A${r} ${r} 0 1 1 ${x + r} ${h * 0.55}Z`;
  return one(0) + one(w - bw);
};

/** Estate tour: hero photo + frosted price card; room grid with labels; agent card with key stats. */
export function r6Estate(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'play');
  const ph = (k.labels?.photos ?? 'homes,interior,interior,interior').split(',');
  c.page.name = 'Hero';
  c.bg('#111111');
  an(bleed(c, ph[0]), E('fade', 0, 1200));
  an(scrim(c, H * 0.45, H, 0.75), E('fade', 0, 600));
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, size: 2.8 * u, bg: '#ffffff', color: '#111111' }), E('pan', 300));
  const cy = H * 0.6, ch = 24 * u;
  an(c.rect(g.M, cy, g.w, ch, withAlpha('#111111', 0.55), 'Price card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.45), w: 0.25 * u } }), E('rise', 600));
  an(T(c, k.head, { x: g.M + 5 * u, y: cy + 4 * u, w: g.w - 10 * u, size: 6.5 * u, name: 'Headline', color: '#ffffff', face: head, maxLines: 1 }), E('rise', 800));
  if (k.place) an(T(c, k.place, { x: g.M + 5 * u, y: cy + 13 * u, w: g.w * 0.55, size: 3 * u, name: 'Address', color: '#ffffff', maxLines: 2 }), E('fade', 1000));
  if (k.price) an(T(c, k.price, { x: g.M + g.w * 0.5, y: cy + 13 * u, w: g.w * 0.5 - 5 * u, size: 5 * u, name: 'Price', color: '#ffffff', align: 'right', maxLines: 1, weight: 800 }), E('pop', 1200));
  timing(c, 4500);
  c.newPage('Rooms', pal.bg);
  an(T(c, k.head2 ?? 'Inside', { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 8 * u, name: 'Rooms title', color: pal.ink, face: head, maxLines: 1 }), E('rise', 100));
  const rooms = (k.items ?? []).slice(0, 3);
  const gy = g.safeT + 16 * u, gh = H * 0.62, gap = 1.6 * u;
  const cells: [number, number, number, number][] = [[g.M, gy, g.w, gh * 0.5 - gap / 2], [g.M, gy + gh * 0.5 + gap / 2, g.w / 2 - gap / 2, gh * 0.5 - gap / 2], [g.M + g.w / 2 + gap / 2, gy + gh * 0.5 + gap / 2, g.w / 2 - gap / 2, gh * 0.5 - gap / 2]];
  cells.forEach(([x, y, w, h], i) => {
    const d = 200 + i * 250;
    an(frame(c, x, y, w, h, 'rect', ph[i + 1], { radius: 2 * u, name: `Room ${i + 1} photo` }), E(i ? 'rise' : 'fade', d, 700));
    if (rooms[i]) an(chip(c, rooms[i]!, { x: x + 2.5 * u, y: y + h - 9 * u, size: 2.6 * u, bg: pal.surface, color: pal.ink, name: `Room ${i + 1} label`, role: 'body' }), E('pan', d + 400));
  });
  timing(c, 4500, { type: 'slide', ms: 500 });
  c.newPage('Agent', pal.accent);
  const on = pal.onAccent;
  const stats = (k.stats ?? []).slice(0, 3), sw = g.w / 3;
  stats.forEach((s, i) => {
    an(T(c, s.v, { x: g.M + i * sw, y: g.safeT + 8 * u, w: sw, size: 9 * u, name: `Stat ${i + 1}`, color: on, face: head, align: 'center', maxLines: 1 }), E('rise', 100 + i * 150));
    an(T(c, s.l, { x: g.M + i * sw, y: g.safeT + 20 * u, w: sw, size: 2.6 * u, role: 'label', name: `Stat ${i + 1} label`, color: on, align: 'center', maxLines: 1 }), E('fade', 200 + i * 150));
  });
  const D = 34 * u;
  an(frame(c, W / 2 - D / 2, H * 0.36, D, D, 'circle', 'none', { name: 'Agent photo' }), E('pop', 700));
  an(T(c, k.name ?? '', { x: g.M, y: H * 0.36 + D + 4 * u, w: g.w, size: 6 * u, name: 'Agent name', color: on, face: head, align: 'center', maxLines: 1 }), E('rise', 900));
  if (k.role) an(T(c, k.role, { x: g.M, y: H * 0.36 + D + 13 * u, w: g.w, size: 3 * u, name: 'Agent role', color: on, align: 'center', maxLines: 1 }), E('fade', 1000));
  if (k.cta) an(linkSticker(c, k.cta, W / 2, H * 0.72, { anchor: 'center', color: ink('#ffffff', pal.accent) }), E('pop', 1300), loop('pulse', 1800));
  if (k.phone) an(T(c, k.phone, { x: g.M, y: H * 0.8, w: g.w, size: 3.6 * u, name: 'Phone', color: on, align: 'center', maxLines: 1, weight: 700 }), E('fade', 1500));
  timing(c, 5000, { type: 'push', ms: 600 });
  fin(c, k);
}
void X;
