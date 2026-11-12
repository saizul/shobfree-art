/**
 * W4-H menus, price lists, service flyers and posters. Original compositions:
 *   menus   h4MenuCafe (arch photo, two columns, price dots), h4MenuBistro (centred classic, ornament dividers),
 *           h4MenuRack (DL rack card, photo top, section pills), h4MenuGrid (dish photo cards + list)
 *   prices  h4PriceSalon (photo strip + dotted leaders), h4PriceBands (package bands with feature ticks),
 *           h4PriceTable (service / time / price table with notes)
 *   flyers  h4FlyCheck (diagonal photo, checklist, price burst), h4FlyPair (two photos + benefits), h4FlySteps
 *           (three big numbered steps), h4FlyTutor (subject chips, schedule rows, contact bar)
 *   posters h4PosterBold (huge type, service icon grid), h4PosterHours (opening-hours board + services)
 * Items: '# Section' headers, rows 'Name|description|price'.
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as H from './w4h-kit.ts';
import { ARCH } from './w4d-kit.ts';

const { pp, disc, withAlpha, mix, onColor, rectP, T, cell, vc, read } = H;

interface Sec { head: string; rows: string[][] }
const sections = (k: Copy): Sec[] => {
  const out: Sec[] = [];
  for (const it of k.items ?? []) {
    if (it.startsWith('#')) out.push({ head: it.slice(1).trim(), rows: [] });
    else { if (!out.length) out.push({ head: '', rows: [] }); out[out.length - 1]!.rows.push(H.parts(it)); }
  }
  return out;
};
/** Name ……… price row with optional description. Returns bottom. */
function leaderRow(c: Ctx, r: string[], x: number, y: number, w: number, size: number, ink: string, muted: string, acc: string, o: { dots?: boolean; priceW?: number } = {}): number {
  const u = c.u, pw = o.priceW ?? size * 4.2;
  const nt = c.hug(T(c, r[0], x, y, w - pw - 1.5 * u, size, ink, 'Item name', { role: 'head', lines: 2 }));
  const pt = T(c, r[2], x + w - pw, y, pw, size, acc, 'Price', { role: 'head', align: 'right', lines: 1 });
  if (o.dots !== false && nt.h < size * 1.8) {
    let d = '';
    const x0 = nt.x + nt.w + 1 * u, x1 = x + w - pw - 0.5 * u;
    for (let xx = x0; xx < x1; xx += 1 * u) d += disc(xx, 0.15 * u, 0.14 * u, 6);
    if (x1 > x0) c.path(0, y + size * 0.95, c.W, 0.3 * u, d, withAlpha(muted, 0.6), 'Leader dots');
  }
  let b = Math.max(nt.y + nt.h, pt.y + pt.h);
  if (r[1]) { const dt = T(c, r[1], x, b + 0.3 * u, w - pw - 1.5 * u, size * 0.72, muted, 'Item description', { lines: 2 }); b = dt.y + dt.h; }
  return b;
}
/** Contact/footer line. */
const contact = (k: Copy) => [k.place, k.phone, k.web].filter(Boolean).join('   ·   ');

/* ================= MENUS ================= */
/* M1. Café menu: arch photo top-left, title right, two columns with round price dots. */
export function h4MenuCafe(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u, I = H.inks(c, k);
  const bg = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.3);
  const ink = pal.dark ? pal.ink : I.ink, muted = pal.dark ? pal.muted : I.muted, acc = pal.dark ? pal.accent : I.accT;
  c.bg(bg);
  const aw = W * 0.4, ah = aw * 1.15;
  c.photo(M, M, aw, ah, 'none', undefined, { mask: { d: ARCH } } as never, k.labels?.photo ?? 'coffee');
  if (c.lastPhotoArt) c.lastPhotoArt.mask = { d: ARCH };
  const tx = M + aw + 5 * u, tw = W - M - tx;
  H.stack(c, tx, tw, M, M + ah, [
    { s: k.kicker, size: 1.9 * u, role: 'label', color: acc, name: 'Kicker', lines: 2 },
    { s: k.head, size: 8 * u, role: 'head', color: ink, name: 'Title', lines: 3, gap: 1.5 },
    { s: k.sub, size: 1.9 * u, color: muted, name: 'Intro', lines: 4, gap: 2 },
    { s: k.time, size: 1.7 * u, role: 'label', color: ink, name: 'Hours', lines: 2, gap: 3 },
  ], { align: 'left', anchor: 'middle' });
  const secs = sections(k), cw = (W - 2 * M - 5 * u) / 2;
  const top = M + ah + 5 * u;
  const half = Math.ceil(secs.length / 2);
  H.grow(c, Hh - M - 4 * u, (z) => { let bot = 0; [secs.slice(0, half), secs.slice(half)].forEach((col, ci) => {
    let y = top;
    const x = M + ci * (cw + 5 * u);
    col.forEach((s) => {
      const st = T(c, s.head, x, y, cw, 2.6 * u * z, ink, 'Section', { role: 'head', lines: 1 });
      c.rect(x, st.y + st.h + 0.6 * u, 6 * u, 0.4 * u, acc, 'Section rule');
      y = st.y + st.h + 2.4 * u * z;
      s.rows.forEach((r) => {
        const pr = 2.4 * u * Math.min(z, 1.25);
        c.circle(x + cw - pr, y + pr * 0.8, pr, pal.dark ? pal.accent : I.band, 'Price dot');
        cell(c, r[2], x + cw - 2 * pr, y - pr * 0.2, 2 * pr, 2 * pr, 1.35 * u * Math.min(z, 1.25), pal.dark ? pal.onAccent : I.onBand, 'Price', { role: 'head', align: 'center', lines: 1 });
        const nt = T(c, r[0], x, y, cw - 2 * pr - 1.5 * u, 1.75 * u * z, ink, 'Item name', { role: 'head', lines: 2 });
        let b = nt.y + nt.h;
        if (r[1]) { const d = T(c, r[1], x, b + 0.3 * u, cw - 2 * pr - 1.5 * u, 1.35 * u * z, muted, 'Item description', { lines: 2 }); b = d.y + d.h; }
        y = Math.max(b, y + 2 * pr) + 1.8 * u * z;
      });
      y += 2.4 * u * z;
    });
    bot = Math.max(bot, y);
  }); return bot; }, 2.1);
  c.rect(M, Hh - M - 2 * u, W - 2 * M, 0.14 * u, withAlpha(ink, 0.3), 'Footer rule');
  T(c, contact(k), M, Hh - M - 0.8 * u, W - 2 * M, 1.4 * u, muted, 'Contact', { align: 'center', lines: 1 });
}

/* M2. Bistro menu: centred classic, double frame, ornament dividers, name … price rows. */
export function h4MenuBistro(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 9 * u;
  const ink = pal.ink, muted = pal.muted, acc = read(pal.accent, [pal.bg, pal.bg2], 4.6);
  c.bg(lin(180, pal.bg, pal.bg2));
  H.box(c, 3.5 * u, 3.5 * u, W - 7 * u, Hh - 7 * u, acc, 0, 'Outer frame', 0.35);
  H.box(c, 5 * u, 5 * u, W - 10 * u, Hh - 10 * u, withAlpha(acc, 0.6), 0, 'Inner frame', 0.12);
  let y = M + 1 * u;
  const kt = T(c, k.kicker, M, y, W - 2 * M, 1.7 * u, acc, 'Kicker', { role: 'label', align: 'center', lines: 1 });
  const ht = T(c, k.head, M, kt.y + kt.h + 1 * u, W - 2 * M, 7 * u, ink, 'Title', { role: 'head', align: 'center', lines: 2 });
  y = ht.y + ht.h + 1 * u;
  if (k.sub) { const st = T(c, k.sub, M * 1.6, y, W - 3.2 * M, 1.7 * u, muted, 'Intro', { align: 'center', lines: 2, italic: true }); y = st.y + st.h; }
  y += 3 * u;
  const secs = sections(k), two = (k.labels?.cols ?? (secs.length > 3 ? '2' : '1')) === '2';
  const cols = two ? [secs.slice(0, Math.ceil(secs.length / 2)), secs.slice(Math.ceil(secs.length / 2))] : [secs];
  const cw = two ? (W - 2 * M - 6 * u) / 2 : W - 2 * M - 16 * u;
  H.grow(c, Hh - M - 6 * u, (z) => { let bot = 0; cols.forEach((col, ci) => {
    let yy = y;
    const x = two ? M + ci * (cw + 6 * u) : M + 8 * u;
    col.forEach((s) => {
      const st = T(c, s.head, x, yy, cw, 2.4 * u * z, acc, 'Section', { role: 'label', align: 'center', lines: 1, ls: 0.25 });
      const cx = x + cw / 2, ry = st.y + st.h + 1.4 * u;
      c.rect(cx - 12 * u, ry, 9 * u, 0.12 * u, acc, 'Divider');
      c.rect(cx + 3 * u, ry, 9 * u, 0.12 * u, acc, 'Divider');
      c.path(cx - 1 * u, ry - 1 * u, 2 * u, 2 * u, pp([[1 * u, 0], [2 * u, 1 * u], [1 * u, 2 * u], [0, 1 * u]]), acc, 'Divider ornament');
      yy = ry + 2.6 * u * z;
      s.rows.forEach((r) => { yy = leaderRow(c, r, x, yy, cw, 1.7 * u * z, ink, muted, ink) + 1.7 * u * z; });
      yy += 2.4 * u * z;
    });
    bot = Math.max(bot, yy);
  }); return bot; }, 2.1);
  T(c, k.note, M, Hh - M - 4 * u, W - 2 * M, 1.35 * u, muted, 'Note', { align: 'center', lines: 2, italic: true });
  T(c, contact(k), M, Hh - M - 0.8 * u, W - 2 * M, 1.4 * u, muted, 'Contact', { align: 'center', lines: 1 });
}

/* M3. DL rack menu: photo top with brand plate, section pills, compact rows, QR-style badge. */
export function h4MenuRack(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const ph = Hh * 0.27;
  c.photo(0, 0, W, ph, 'none', undefined, {}, k.labels?.photo ?? 'food');
  c.path(0, ph - 6 * u, W, 6 * u, H.waveBand(W, 6 * u, 1.5 * u, 1.5), I.paper, 'Photo wave');
  const plate = 28 * u;
  c.circle(W / 2, ph - 3 * u, plate / 2.4, I.band, 'Brand plate');
  cell(c, H.initials(k.brand), W / 2 - plate / 2.4, ph - 3 * u - plate / 2.4, plate / 1.2, plate / 1.2, 5 * u, I.onBand, 'Brand initials', { role: 'head', align: 'center', lines: 1 });
  let y = ph + plate / 2.4 + 1 * u;
  const bt = T(c, k.brand, M, y, W - 2 * M, 3.4 * u, I.ink, 'Brand', { role: 'head', align: 'center', lines: 1 });
  const kt = T(c, k.kicker, M, bt.y + bt.h + 0.4 * u, W - 2 * M, 1.4 * u, I.accT, 'Kicker', { role: 'label', align: 'center', lines: 1 });
  const y0 = kt.y + kt.h + 3 * u;
  H.grow(c, Hh - 13 * u, (z) => { let y = y0; for (const s of sections(k)) {
    const [, pt] = H.pill(c, s.head, { x: W / 2, y, size: 1.5 * u * z, bg: I.band2 === pal.accent2 ? mix(I.band2, '#ffffff', 0.5) : I.soft2, color: I.ink, anchor: 'center', name: 'Section' });
    y = pt.y + pt.h + 2.4 * u * z;
    for (const r of s.rows) y = leaderRow(c, r, M, y, W - 2 * M, 1.5 * u * z, I.ink, I.muted, I.accT, { priceW: 9 * u * z }) + 1.3 * u * z;
    y += 1.8 * u * z;
  } return y - 1.8 * u * z; }, 1.8);
  c.rect(0, Hh - 11 * u, W, 11 * u, I.band, 'Footer band');
  T(c, k.time, M, Hh - 9.4 * u, W - 2 * M, 1.4 * u, I.onBand, 'Hours', { align: 'center', lines: 2, role: 'label' });
  T(c, [k.phone, k.web].filter(Boolean).join('  ·  '), M, Hh - 4.6 * u, W - 2 * M, 1.4 * u, I.onBand, 'Contact', { align: 'center', lines: 1 });
}

/* M4. Grid menu: header bar, 2 × 3 dish cards with photos and prices, then a compact list (drinks/sides). */
export function h4MenuGrid(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 6 * u, I = H.inks(c, k);
  const dark = pal.dark;
  const bg = dark ? pal.bg : I.paper, ink = dark ? pal.ink : I.ink, muted = dark ? pal.muted : I.muted, acc = dark ? pal.accent : I.accT, card = dark ? pal.surface : I.soft;
  c.bg(bg);
  T(c, k.kicker, M, M, W * 0.6, 1.7 * u, acc, 'Kicker', { role: 'label', lines: 1 });
  const ht = T(c, k.head, M, M + 2.6 * u, W * 0.66, 7 * u, ink, 'Title', { role: 'head', lines: 1 });
  T(c, k.time, W * 0.6, M + 3.4 * u, W * 0.4 - M, 1.6 * u, muted, 'Hours', { align: 'right', lines: 3 });
  let y = ht.y + ht.h + 3 * u;
  const secs = sections(k), dishes = secs[0]?.rows ?? [], rest = secs.slice(1);
  const cols = 3, gap = 2.4 * u, cw = (W - 2 * M - (cols - 1) * gap) / cols, chh = cw * 1.32;
  const photos = H.parts(k.labels?.photos);
  dishes.slice(0, 6).forEach((r, i) => {
    const x = M + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (chh + gap);
    c.rect(x, yy, cw, chh, card, 'Dish card', { radius: 1.6 * u });
    c.photo(x + 1 * u, yy + 1 * u, cw - 2 * u, cw * 0.72, 'rounded', undefined, { radius: 1.2 * u } as never, photos[i] || k.labels?.photo || 'food');
    const nt = T(c, r[0], x + 1.8 * u, yy + cw * 0.72 + 2.4 * u, cw - 3.6 * u, 1.9 * u, ink, 'Dish name', { role: 'head', lines: 2 });
    if (r[1]) T(c, r[1], x + 1.8 * u, nt.y + nt.h + 0.5 * u, cw - 3.6 * u, 1.3 * u, muted, 'Dish description', { lines: 2 });
    const [, pt] = H.pill(c, r[2] ?? '', { x: x + cw - 1.8 * u, y: yy + chh - 5.4 * u, size: 1.4 * u, bg: dark ? pal.accent : I.band, color: dark ? pal.onAccent : I.onBand, anchor: 'right', name: 'Price', role: 'head' });
    void pt;
  });
  y += Math.ceil(Math.min(dishes.length, 6) / cols) * (chh + gap) + 2 * u;
  const lw = (W - 2 * M - 5 * u) / Math.max(rest.length, 1);
  H.grow(c, Hh - M - 4 * u, (z) => { let bot = 0; rest.forEach((s, i) => {
    const x = M + i * (lw + 5 * u);
    let yy = y;
    const st = T(c, s.head, x, yy, lw, 2.2 * u * z, ink, 'Section', { role: 'head', lines: 1 });
    c.rect(x, st.y + st.h + 0.6 * u, lw, 0.14 * u, withAlpha(ink, 0.3), 'Section rule');
    yy = st.y + st.h + 2 * u * z;
    for (const r of s.rows) yy = leaderRow(c, r, x, yy, lw, 1.5 * u * z, ink, muted, acc, { dots: false }) + 1.1 * u * z;
    bot = Math.max(bot, yy);
  }); return bot; }, 1.5);
  T(c, contact(k), M, Hh - M - 0.8 * u, W - 2 * M, 1.4 * u, muted, 'Contact', { align: 'center', lines: 1 });
}

/* ================= PRICE LISTS ================= */
/* P1. Salon / spa price list: tall photo strip on the left, sections with dotted leaders on the right. */
export function h4PriceSalon(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, I = H.inks(c, k);
  const sq = Hh / W < 1.2, M = sq ? 6 * u : 7 * u;
  c.bg(pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.4));
  const ink = pal.dark ? pal.ink : I.ink, muted = pal.dark ? pal.muted : I.muted, acc = pal.dark ? pal.accent : I.accT;
  const pw = W * (sq ? 0.34 : 0.36);
  c.photo(0, 0, pw, Hh, 'none', undefined, {}, k.labels?.photo ?? 'beauty');
  c.rect(pw, 0, 1 * u, Hh, pal.dark ? pal.accent : I.band, 'Photo edge');
  const x = pw + 6 * u, w = W - x - M;
  let y = M;
  const kt = T(c, k.kicker, x, y, w, 1.7 * u, acc, 'Kicker', { role: 'label', lines: 1 });
  const ht = T(c, k.head, x, kt.y + kt.h + 1 * u, w, (sq ? 6 : 6.5) * u, ink, 'Title', { role: 'head', lines: 2 });
  y = ht.y + ht.h + 3 * u;
  const secs = sections(k);
  const size0 = sq ? 1.9 * u : 1.7 * u, y0 = y;
  H.grow(c, Hh - M - (k.note ? 9 : 5) * u, (z) => {
    let yy = y0;
    const size = size0 * z;
    for (const s of secs) {
      const st = T(c, s.head, x, yy, w, size * 0.95, acc, 'Section', { role: 'label', lines: 1 });
      yy = st.y + st.h + 1.4 * u * z;
      for (const r of s.rows) yy = leaderRow(c, r, x, yy, w, size, ink, muted, ink) + 1.2 * u * z;
      yy += 2 * u * z;
    }
    return yy - 2 * u * z;
  }, 2.1);
  if (k.note) T(c, k.note, x, Hh - M - 7 * u, w, 1.4 * u, muted, 'Note', { lines: 2, italic: true });
  T(c, [k.phone, k.web].filter(Boolean).join('  ·  '), x, Hh - M - 2 * u, w, 1.5 * u, ink, 'Contact', { lines: 1, role: 'label' });
}

/* P2. Package bands: stacked horizontal packages, each with name + price block and feature ticks. */
export function h4PriceBands(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, I = H.inks(c, k);
  const sq = Hh / W < 1.2, M = 6 * u;
  c.bg(I.paper);
  c.rect(0, 0, W, sq ? 20 * u : 22 * u, I.band, 'Header band');
  c.path(W - 30 * u, 0, 30 * u, sq ? 20 * u : 22 * u, H.shapesField(30 * u, 22 * u, c.r, 10, 2.4 * u), withAlpha(I.onBand, 0.18), 'Header shapes');
  T(c, k.kicker, M, 4 * u, W * 0.7, 1.7 * u, I.onBand, 'Kicker', { role: 'label', lines: 1 });
  T(c, k.head, M, 7 * u, W - 2 * M - 10 * u, (sq ? 5.4 : 5.6) * u, I.onBand, 'Title', { role: 'head', lines: 1 });
  if (k.sub) T(c, k.sub, M, sq ? 14 * u : 14.6 * u, W - 2 * M, 1.7 * u, I.onBand, 'Intro', { lines: 2 });
  const pk = (k.items ?? []).map((s) => H.parts(s));
  const top = (sq ? 24 : 27) * u, bot = Hh - (sq ? 9 : 11) * u, gap = 2 * u;
  const bh = (bot - top - (pk.length - 1) * gap) / Math.max(pk.length, 1);
  pk.forEach(([name, price, per, feats, hot], i) => {
    const y = top + i * (bh + gap), star = !!hot;
    c.rect(M, y, W - 2 * M, bh, star ? I.soft2 : I.soft, 'Package band', { radius: 1.6 * u, ...(star ? { stroke: { c: I.band, w: 0.3 * u } } : {}) });
    const pw = W * 0.3;
    c.rect(M, y, pw, bh, star ? I.band : mix(I.soft, I.band, 0.12), 'Price block', { radius: 1.6 * u });
    const ink2 = star ? I.onBand : I.ink;
    const nt = T(c, name, M + 2 * u, y + 1.6 * u, pw - 4 * u, 1.7 * u, ink2, 'Package name', { role: 'label', lines: 1 });
    const pt = T(c, price, M + 2 * u, nt.y + nt.h + 0.6 * u, pw - 4 * u, (sq ? 4.6 : 4.8) * u, ink2, 'Package price', { role: 'head', lines: 1, maxH: bh - nt.h - 5 * u });
    if (per) T(c, per, M + 2 * u, pt.y + pt.h + 0.2 * u, pw - 4 * u, 1.3 * u, ink2, 'Price unit', { lines: 1 });
    const fs = H.parts((feats ?? '').replace(/;/g, '|'));
    const fx = M + pw + 3 * u, fw = W - M - fx - 2 * u, two = fs.length > 3, cw = two ? fw / 2 : fw;
    const rows = two ? Math.ceil(fs.length / 2) : fs.length, rh = Math.min((bh - 2 * u) / Math.max(rows, 1), 4.4 * u);
    const fy = y + (bh - rows * rh) / 2;
    fs.forEach((f, j) => {
      const xx = fx + (two ? Math.floor(j / rows) * cw : 0), yy = fy + (j % rows) * rh;
      c.path(xx, yy + rh * 0.2, rh * 0.5, rh * 0.5, H.thick([[rh * 0.06, rh * 0.26], [rh * 0.2, rh * 0.42], [rh * 0.46, rh * 0.08]], rh * 0.08), I.accT, 'Tick');
      cell(c, f, xx + rh * 0.7, yy, cw - rh * 0.8, rh, 1.45 * u, I.ink, 'Feature', { lines: 1 });
    });
    if (star) { const [, t] = H.pill(c, hot!, { x: W - M - 1.6 * u, y: y - 1.4 * u, size: 1.25 * u, bg: pal.dark ? pal.accent : I.band2, color: onColor(pal.dark ? pal.accent : I.band2), anchor: 'right', name: 'Badge' }); c.overlapOk.add(t.id); }
  });
  T(c, [k.phone, k.web].filter(Boolean).join('   ·   '), M, Hh - (sq ? 6 : 7) * u, W - 2 * M, 1.6 * u, I.ink, 'Contact', { align: 'center', lines: 1, role: 'label' });
}

/* P3. Repair / service price table: icon header, table (service, time, price), notes column, guarantee badge. */
export function h4PriceTable(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, W, Hh * 0.2, I.band, 'Header band');
  c.path(0, Hh * 0.2 - 0.01 * u, W, 3 * u, pp([[0, 0], [W, 0], [W, 0.5 * u], [0, 3 * u]]), I.band, 'Header slant');
  H.badge(c, M, 5 * u, 13 * u, '#ffffff', I.band, k.icon ?? 'lucide:wrench', 'Service icon', 'square');
  T(c, k.kicker, M + 17 * u, 5.6 * u, W - 2 * M - 17 * u, 1.7 * u, I.onBand, 'Kicker', { role: 'label', lines: 1 });
  T(c, k.head, M + 17 * u, 8.6 * u, W - 2 * M - 17 * u, 5.4 * u, I.onBand, 'Title', { role: 'head', lines: 2, maxH: Hh * 0.2 - 10 * u });
  let y = Hh * 0.2 + 6 * u;
  const secs = sections(k);
  const rowsN = secs.reduce((n, s) => n + s.rows.length + 1, 0);
  const rh = Math.min(7.4 * u, (Hh - y - 30 * u) / Math.max(rowsN, 1)), fs = Math.min(2.1 * u, rh * 0.31);
  for (const s of secs) {
    y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.58, 0.2, 0.22], head: [s.head, k.labels?.col2 ?? 'Time', k.labels?.col3 ?? 'Price'], rows: s.rows.map((r) => [r[0] ?? '', r[1] ?? '', r[2] ?? '']), rowH: rh, headH: rh, size: fs, ink: I.ink, muted: I.muted, headBg: I.soft2, headInk: I.ink, line: I.line, align: ['left', 'center', 'right'], radius: 1 * u }) + 2.6 * u;
  }
  const by = Hh - 22 * u;
  const sr = 8 * u;
  c.path(M, by, 2 * sr, 2 * sr, H.pp(H.starPts(sr, sr, sr, 14, 0.86)), pal.dark ? pal.accent : I.band2, 'Guarantee seal');
  cell(c, k.off ?? '90-day', M + 2 * u, by + 3 * u, 2 * sr - 4 * u, 5 * u, 1.9 * u, onColor(pal.dark ? pal.accent : I.band2), 'Seal value', { role: 'head', align: 'center', lines: 1 });
  cell(c, 'guarantee', M + 2 * u, by + 8 * u, 2 * sr - 4 * u, 3 * u, 1.3 * u, onColor(pal.dark ? pal.accent : I.band2), 'Seal label', { role: 'label', align: 'center', lines: 1 });
  H.stack(c, M + 2 * sr + 4 * u, W - 2 * M - 2 * sr - 4 * u, by, by + 2 * sr, [
    { s: k.note, size: 1.5 * u, color: I.muted, name: 'Note', lines: 3 },
    { s: [k.phone, k.web].filter(Boolean).join('  ·  '), size: 2 * u, role: 'head', color: I.ink, name: 'Contact', lines: 1, gap: 1.6 },
    { s: k.place, size: 1.4 * u, color: I.muted, name: 'Address', lines: 1, gap: 0.6 },
  ], { align: 'left', anchor: 'middle' });
}

/* ================= FLYERS ================= */
/* F1. Checklist flyer: diagonal photo top, title, checklist, price burst, contact bar. */
export function h4FlyCheck(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const ph = Hh * 0.42;
  c.photo(0, 0, W, ph, 'none', undefined, { mask: { d: 'M0 0H1V.82L0 1Z' } } as never, k.labels?.photo);
  if (c.lastPhotoArt) c.lastPhotoArt.mask = { d: 'M0 0H1V.82L0 1Z' };
  c.path(0, ph * 0.78, W, ph * 0.24, pp([[0, ph * 0.22], [W, 0], [W, ph * 0.06], [0, ph * 0.24]]), I.band, 'Diagonal stripe');
  if (k.price) {
    const r = 11 * u, cx = W - M - r, cy = ph * 0.82;
    c.path(cx - r, cy - r, 2 * r, 2 * r, pp(H.starPts(r, r, r, 18, 0.84)), pal.dark ? pal.accent : I.band2, 'Price burst');
    H.stack(c, cx - r * 0.7, r * 1.4, cy - r * 0.7, cy + r * 0.7, [
      { s: k.old ?? 'From', size: 1.4 * u, role: 'label', color: onColor(pal.dark ? pal.accent : I.band2), name: 'Price label', lines: 1 },
      { s: k.price, size: 4.6 * u, role: 'head', color: onColor(pal.dark ? pal.accent : I.band2), name: 'Price', lines: 1, gap: 0.2 },
    ], { anchor: 'middle' });
  }
  let y = ph + 4 * u;
  const kt = T(c, k.kicker, M, y, W - 2 * M - 26 * u, 1.8 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
  const ht = T(c, k.head, M, kt.y + kt.h + 1 * u, W - 2 * M, 6.4 * u, I.ink, 'Title', { role: 'head', lines: 2 });
  y = ht.y + ht.h + 2 * u;
  if (k.sub) { const st = T(c, k.sub, M, y, W - 2 * M, 1.9 * u, I.muted, 'Intro', { lines: 3 }); y = st.y + st.h + 3 * u; }
  const items = k.items ?? [], two = items.length > 4, cw = two ? (W - 2 * M - 4 * u) / 2 : W - 2 * M;
  const per = two ? Math.ceil(items.length / 2) : items.length;
  let yb = y;
  H.grow(c, Hh - 22 * u, (z) => {
    yb = y;
    for (let ci = 0; ci < (two ? 2 : 1); ci++) {
      let yy = y;
      items.slice(ci * per, ci * per + per).forEach((it) => {
        const s = 3 * u * z, x = M + ci * (cw + 4 * u);
        c.circle(x + s / 2, yy + s / 2, s / 2, I.band, 'Check circle');
        c.path(x, yy, s, s, H.thick([[s * 0.28, s * 0.52], [s * 0.44, s * 0.68], [s * 0.72, s * 0.34]], s * 0.11), I.onBand, 'Check mark');
        const t = T(c, it, x + s + 1.6 * u, yy, cw - s - 1.6 * u, 1.9 * u * z, I.ink, 'Checklist item', { lines: 2 });
        vc(t, Math.max(yy + s / 2, t.y + t.h / 2));
        yy = Math.max(yy + s, t.y + t.h) + 2.2 * u * z;
      });
      yb = Math.max(yb, yy);
    }
    return yb;
  }, 1.5);
  if (k.cta) H.pill(c, k.cta, { x: M, y: Math.min(yb + 2 * u, Hh - 20 * u), size: 2 * u, bg: I.band, color: I.onBand, name: 'Call to action', role: 'head' });
  c.rect(0, Hh - 11 * u, W, 11 * u, I.ink, 'Contact bar');
  c.icon('lucide:phone', M, Hh - 7.6 * u, 3.4 * u, read(pal.dark ? pal.accent : pal.accent2, I.ink, 3), 'Phone icon');
  T(c, k.phone, M + 5 * u, Hh - 8 * u, W * 0.45, 2.6 * u, '#ffffff', 'Phone', { role: 'head', lines: 1 });
  T(c, [k.web, k.place].filter(Boolean).join('  ·  '), W * 0.45, Hh - 7.4 * u, W * 0.55 - M, 1.5 * u, '#ffffff', 'Contact', { align: 'right', lines: 2 });
}

/* F2. Photo pair flyer: two framed photos (before / after or two scenes), headline band, benefits row. */
export function h4FlyPair(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 6 * u, I = H.inks(c, k);
  const bg = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.2);
  const ink = pal.dark ? pal.ink : I.ink, muted = pal.dark ? pal.muted : I.muted, acc = pal.dark ? pal.accent : I.accT;
  c.bg(bg);
  const kt = T(c, k.kicker, M, M, W - 2 * M, 1.8 * u, acc, 'Kicker', { role: 'label', align: 'center', lines: 1 });
  const ht = T(c, k.head, M, kt.y + kt.h + 1 * u, W - 2 * M, 6.4 * u, ink, 'Title', { role: 'head', align: 'center', lines: 2 });
  let y = ht.y + ht.h + 3 * u;
  const gap = 2.4 * u, pw = (W - 2 * M - gap) / 2, phh = pw * 1.05;
  const labs = H.parts(k.labels?.pair ?? 'Before|After'), photos = H.parts(k.labels?.photos);
  [0, 1].forEach((i) => {
    const x = M + i * (pw + gap);
    c.rect(x - 0.8 * u, y - 0.8 * u, pw + 1.6 * u, phh + 1.6 * u, '#ffffff', 'Photo frame', { radius: 1.6 * u });
    c.photo(x, y, pw, phh, 'rounded', undefined, { radius: 1.2 * u } as never, photos[i] || k.labels?.photo);
    H.pill(c, labs[i] ?? '', { x: x + 1.6 * u, y: y + phh - 5.6 * u, size: 1.5 * u, bg: i ? (pal.dark ? pal.accent : I.band) : '#ffffff', color: i ? (pal.dark ? pal.onAccent : I.onBand) : '#1f2937', name: 'Photo label' });
  });
  y += phh + 4 * u;
  if (k.sub) { const st = T(c, k.sub, M + 4 * u, y, W - 2 * M - 8 * u, 1.9 * u, muted, 'Intro', { align: 'center', lines: 3 }); y = st.y + st.h + 3 * u; }
  const items = (k.items ?? []).slice(0, 4).map((s) => H.parts(s));
  const bw = (W - 2 * M - (items.length - 1) * gap) / Math.max(items.length, 1), bh = Math.max(Hh - y - 18 * u, 12 * u);
  items.forEach(([ic, t], i) => {
    const x = M + i * (bw + gap);
    c.rect(x, y, bw, bh, pal.dark ? pal.surface : I.soft, 'Benefit card', { radius: 1.6 * u });
    const isz = Math.min(bw * 0.4, bh * 0.36);
    c.icon(ic ?? 'lucide:check', x + bw / 2 - isz / 2, y + bh * 0.12, isz, acc, 'Benefit icon');
    cell(c, t, x + 1 * u, y + bh * 0.12 + isz + 1 * u, bw - 2 * u, bh * 0.88 - isz - 2 * u, 2 * u, ink, 'Benefit', { align: 'center', lines: 3, role: 'head' });
  });
  const by = Hh - 13 * u;
  c.rect(M, by, W - 2 * M, 9 * u, pal.dark ? pal.accent : I.band, 'Offer bar', { radius: 4.5 * u });
  const onB = pal.dark ? pal.onAccent : I.onBand;
  cell(c, [k.off, k.cta].filter(Boolean).join('  —  '), M + 3 * u, by, W * 0.5, 9 * u, 1.9 * u, onB, 'Offer', { role: 'head', lines: 2 });
  cell(c, [k.phone, k.web].filter(Boolean).join('\n'), W * 0.55, by, W * 0.45 - M - 3 * u, 9 * u, 1.5 * u, onB, 'Contact', { align: 'right', lines: 2 });
}

/* F3. Steps flyer: bold header, three big numbered steps, guarantee strip and contact. */
export function h4FlySteps(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u, I = H.inks(c, k);
  const head = pal.dark ? pal.bg : I.band, onH = pal.dark ? pal.ink : I.onBand;
  c.bg(I.paper);
  const hh0 = Hh * 0.34;
  c.rect(0, 0, W, hh0, head, 'Header block');
  c.photo(W * 0.52, 5 * u, W * 0.48 - M, hh0 - 10 * u, 'rounded', undefined, { radius: 2 * u } as never, k.labels?.photo);
  H.stack(c, M, W * 0.44, M, hh0 - 5 * u, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: onH, name: 'Kicker', lines: 2 },
    { s: k.head, size: 6 * u, role: 'head', color: onH, name: 'Title', lines: 4, gap: 1.2 },
    { s: k.sub, size: 1.7 * u, color: onH, name: 'Intro', lines: 4, gap: 1.6 },
  ], { align: 'left', anchor: 'middle' });
  let y = hh0 + 5 * u;
  T(c, k.labels?.stepsHead ?? 'How it works', M, y, W - 2 * M, 2.2 * u, I.accT, 'Steps title', { role: 'label', lines: 1 });
  y += 5 * u;
  const steps = (k.items ?? []).map((s) => H.parts(s)).slice(0, 4);
  const sh = (Hh - y - 26 * u) / Math.max(steps.length, 1);
  steps.forEach(([t, d], i) => {
    const yy = y + i * sh;
    T(c, String(i + 1).padStart(2, '0'), M, yy - 0.6 * u, 16 * u, Math.min(9 * u, sh * 0.8), withAlpha(I.acc, 0.85), 'Step number', { role: 'head', lines: 1 });
    const tt = T(c, t, M + 18 * u, yy, W - 2 * M - 18 * u, 2.6 * u, I.ink, 'Step title', { role: 'head', lines: 1 });
    if (d) T(c, d, M + 18 * u, tt.y + tt.h + 0.6 * u, W - 2 * M - 18 * u, 1.7 * u, I.muted, 'Step text', { lines: 2, maxH: sh - tt.h - 2 * u });
    if (i < steps.length - 1) c.rect(M + 18 * u, yy + sh - 1.4 * u, W - 2 * M - 18 * u, 0.12 * u, I.line, 'Step rule');
  });
  const gy = Hh - 21 * u;
  c.rect(M, gy, W - 2 * M, 8 * u, I.soft2, 'Promise strip', { radius: 1.4 * u });
  c.icon(k.icon ?? 'lucide:shield-check', M + 2 * u, gy + 2 * u, 4 * u, I.ink, 'Promise icon');
  cell(c, k.note, M + 8 * u, gy, W - 2 * M - 10 * u, 8 * u, 1.6 * u, I.ink, 'Promise', { lines: 2, role: 'head' });
  T(c, k.phone, M, Hh - 10 * u, W * 0.5, 3 * u, I.ink, 'Phone', { role: 'head', lines: 1 });
  T(c, [k.web, k.place].filter(Boolean).join('\n'), W * 0.5, Hh - 10 * u, W * 0.5 - M, 1.5 * u, I.muted, 'Contact', { align: 'right', lines: 2 });
  if (k.cta) H.pill(c, k.cta, { x: W - M, y: Hh - 15.6 * u, size: 1.5 * u, bg: I.band, color: I.onBand, anchor: 'right', name: 'Call to action' });
}

/* F4. Tutoring / class flyer: title with icon cluster, subject chips, schedule rows, contact bar with tear tabs. */
export function h4FlyTutor(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.circle(W - 4 * u, 6 * u, 26 * u, I.soft2, 'Corner circle');
  c.circle(4 * u, Hh * 0.46, 10 * u, I.soft, 'Side circle');
  const icons = k.icons ?? [k.icon ?? 'noto:books'];
  icons.slice(0, 3).forEach((ic, i) => c.icon(ic, W - M - 14 * u - i * 11 * u + (i ? 0 : 0), M + (i % 2) * 5 * u, (i ? 9 : 13) * u, I.ink, 'Header picture'));
  const kt = T(c, k.kicker, M, M + 1 * u, W * 0.55, 1.8 * u, I.accT, 'Kicker', { role: 'label', lines: 2 });
  const ht = T(c, k.head, M, kt.y + kt.h + 1 * u, W * 0.62, 6.4 * u, I.ink, 'Title', { role: 'head', lines: 3 });
  let y = Math.max(ht.y + ht.h, M + 26 * u) + 2.4 * u;
  if (k.sub) { const st = T(c, k.sub, M, y, W - 2 * M, 2.3 * u, I.muted, 'Intro', { lines: 3 }); y = st.y + st.h + 3.4 * u; }
  // subject chips
  const chips = k.skills ?? [];
  let cx = M;
  chips.forEach((s, i) => {
    const [r, t] = H.pill(c, s, { x: cx, y, size: 2 * u, bg: i % 2 ? I.soft2 : I.band, color: i % 2 ? I.ink : I.onBand, name: 'Subject chip', role: 'head' });
    if (r.x + r.w > W - M) { r.x = M; t.x = M + 2 * u * 0.9; y += r.h + 1.2 * u; r.y = y; t.y = y + 2 * u * 0.5; }
    cx = r.x + r.w + 1.2 * u;
    if (i === chips.length - 1) y = r.y + r.h + 4 * u;
  });
  // schedule
  const rows = (k.items ?? []).map((s) => H.parts(s));
  if (rows.length) {
    y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.3, 0.4, 0.3], head: H.parts(k.labels?.cols ?? 'Group|Day & time|Fee'), rows, rowH: Math.max(4.6 * u, Math.min(8.5 * u, (Hh - 32 * u - y) / (rows.length + 1))), headH: 5 * u, size: Math.max(1.6 * u, Math.min(2.3 * u, (Hh - 32 * u - y) / (rows.length + 1) * 0.3)), ink: I.ink, muted: I.muted, headBg: I.band, headInk: I.onBand, line: I.line, zebra: I.soft, radius: 1 * u, firstBold: true }) + 4 * u;
  }
  if (k.cta) H.pill(c, k.cta, { x: M, y, size: 2.4 * u, bg: pal.dark ? pal.accent : I.band2, color: onColor(pal.dark ? pal.accent : I.band2), name: 'Call to action', role: 'head' });
  // tear-off tabs
  const n = 6, tw = (W - 2 * u) / n, ty = Hh - 17 * u;
  H.dashH(c, 0, ty, W, I.line, 0.14 * u, 1 * u, 0.7 * u, 'Cut line');
  for (let i = 0; i < n; i++) {
    const x = 1 * u + i * tw;
    if (i) c.rect(x - 0.06 * u, ty + 1 * u, 0.12 * u, 15 * u, I.line, 'Tab divider');
    const t = T(c, [k.brand, k.phone].filter(Boolean).join('\n'), 0, 0, 15.5 * u, 1.3 * u, I.ink, 'Tear tab', { lines: 3, align: 'center' });
    t.rot = -90; t.x = Math.round(x + tw / 2 - t.w / 2); t.y = Math.round(ty + 8.4 * u - t.h / 2);
  }
  T(c, k.web, M, ty - 4 * u, W - 2 * M, 1.5 * u, I.muted, 'Website', { align: 'right', lines: 1 });
}

/* ================= POSTERS ================= */
/* PO1. Bold type poster: giant stacked headline, service icon grid, contact footer. */
export function h4PosterBold(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u;
  const bg = pal.dark ? pal.bg : pal.accent, on = pal.dark ? pal.ink : pal.onAccent, acc2 = pal.dark ? pal.accent : read(pal.accent2, bg, 3);
  c.bg(bg);
  c.path(0, 0, W, Hh, H.shapesField(W, Hh * 0.45, c.r, 18, 4 * u), withAlpha(on, 0.1), 'Background shapes');
  const kt = T(c, k.kicker, M, M, W - 2 * M, 2 * u, read(acc2, bg, 4.6), 'Kicker', { role: 'label', lines: 1 });
  const ht = T(c, k.head, M, kt.y + kt.h + 1.4 * u, W - 2 * M, 15 * u, on, 'Title', { role: 'head', lines: 3, upper: true, lineH: 0.95 });
  let y = ht.y + ht.h + 2 * u;
  if (k.sub) { const st = T(c, k.sub, M, y, W * 0.75, 2.2 * u, on, 'Intro', { lines: 3 }); y = st.y + st.h + 4 * u; }
  const items = (k.items ?? []).map((s) => H.parts(s)).slice(0, 6);
  const cols = 3, gap = 2.4 * u, cw = (W - 2 * M - (cols - 1) * gap) / cols, chh = Math.min(cw * 0.8, (Hh - y - 26 * u - gap) / 2);
  items.forEach(([ic, t], i) => {
    const x = M + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (chh + gap);
    c.rect(x, yy, cw, chh, mix(bg, H.contrast(on, '#ffffff') < 1.5 ? '#000000' : '#ffffff', 0.14), 'Service tile', { radius: 2 * u });
    c.icon(ic ?? 'lucide:star', x + 2.4 * u, yy + 2.4 * u, chh * 0.32, on, 'Service icon');
    T(c, t, x + 2.4 * u, yy + chh * 0.32 + 4 * u, cw - 4.8 * u, 2 * u, on, 'Service', { role: 'head', lines: 2, maxH: chh * 0.68 - 6 * u });
  });
  const fy = Hh - 20 * u;
  c.rect(0, fy, W, 20 * u, pal.dark ? pal.surface : mix(bg, '#000000', 0.25), 'Footer block');
  const ft = T(c, k.phone, M, fy + 4 * u, W * 0.55, 4.4 * u, '#ffffff', 'Phone', { role: 'head', lines: 1 });
  T(c, [k.web, k.place].filter(Boolean).join('  ·  '), M, ft.y + ft.h + 1 * u, W * 0.6, 1.6 * u, '#ffffff', 'Contact', { lines: 2 });
  if (k.cta) H.pill(c, k.cta, { x: W - M, y: fy + 6 * u, size: 2 * u, bg: '#ffffff', color: '#141414', anchor: 'right', name: 'Call to action', role: 'head' });
}

/* PO2. Opening-hours poster (clinic, gym, salon): photo circle, hours board, services list, appointment line. */
export function h4PosterHours(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, W, Hh * 0.38, I.soft, 'Top wash');
  const r = W * 0.24;
  c.photo(W - M - 2 * r, M, 2 * r, 2 * r, 'circle', undefined, {}, k.labels?.photo);
  c.circle(W - M - 2 * r + 2 * u, M + 2 * r - 2 * u, 6 * u, I.band, 'Icon badge');
  c.icon(k.icon ?? 'lucide:heart-pulse', W - M - 2 * r - 1.4 * u, M + 2 * r - 5.4 * u, 6.8 * u, I.onBand, 'Badge icon');
  H.stack(c, M, W - 2 * M - 2 * r - 4 * u, M, Hh * 0.38 - 3 * u, [
    { s: k.brand, size: 1.8 * u, role: 'label', color: I.accT, name: 'Brand', lines: 2 },
    { s: k.head, size: 6 * u, role: 'head', color: I.ink, name: 'Title', lines: 3, gap: 1.2 },
    { s: k.sub, size: 1.8 * u, color: I.muted, name: 'Intro', lines: 4, gap: 1.6 },
  ], { align: 'left', anchor: 'middle' });
  let y = Hh * 0.38 + 4 * u;
  const lw = (W - 2 * M) * 0.5;
  T(c, k.labels?.hoursHead ?? 'Opening hours', M, y, lw, 2.2 * u, I.ink, 'Hours title', { role: 'head', lines: 1 });
  T(c, k.labels?.servHead ?? 'Our services', M + lw + 4 * u, y, W - 2 * M - lw - 4 * u, 2.2 * u, I.ink, 'Services title', { role: 'head', lines: 1 });
  y += 5 * u;
  const hours = (k.labels?.hours ?? '').split(';').filter(Boolean).map((x) => H.parts(x));
  const rh = Math.min(7.6 * u, (Hh - 22 * u - y) / Math.max(hours.length, 1)), hs = Math.min(2.2 * u, rh * 0.32);
  hours.forEach(([d, t], i) => {
    const yy = y + i * rh;
    c.rect(M, yy, lw, rh - 0.6 * u, i % 2 ? '#ffffff' : I.soft, 'Hours row', { radius: 1 * u });
    cell(c, d, M + 1.6 * u, yy, lw * 0.5, rh - 0.6 * u, hs, I.ink, 'Day', { role: 'head', lines: 1 });
    cell(c, t, M + lw * 0.45, yy, lw * 0.55 - 1.6 * u, rh - 0.6 * u, hs, /closed/i.test(t ?? '') ? I.accT : I.muted, 'Time', { align: 'right', lines: 1 });
  });
  H.bullets(c, k.items ?? [], M + lw + 4 * u, y + 0.6 * u, W - 2 * M - lw - 4 * u, 2.1 * u, I.ink, I.band, 2.2 * u, { lines: 2 });
  const fy = Hh - 17 * u;
  c.rect(M, fy, W - 2 * M, 11 * u, I.band, 'Appointment bar', { radius: 2 * u });
  c.icon('lucide:calendar-check', M + 3 * u, fy + 3 * u, 5 * u, I.onBand, 'Appointment icon');
  cell(c, k.cta, M + 10 * u, fy, W * 0.4, 11 * u, 2 * u, I.onBand, 'Call to action', { role: 'head', lines: 2 });
  cell(c, [k.phone, k.web].filter(Boolean).join('\n'), W * 0.5, fy, W * 0.5 - M - 3 * u, 11 * u, 1.7 * u, I.onBand, 'Contact', { align: 'right', lines: 2 });
  T(c, k.place, M, Hh - 5 * u, W - 2 * M, 1.4 * u, I.muted, 'Address', { align: 'center', lines: 1 });
  void pal;
}
