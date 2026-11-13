/**
 * W5-R price lists (A4 and 1:1). Six compositions: service cards with duration chips, plan comparison matrix,
 * numbered package rate card, side index tabs with dotted leaders, photo band + round thumbnails, price tiles.
 * Static designs. Items come from labels (`items` = "Name:extra:price[:icon]|…", sections `s1..s3` + `i1..i3`).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { T, col, G, hface, mix, alpha, on, pp, lab, parts, frame, photoIn, fin, checkD, crossD, leader, vc, IC, rules } from './w5r-kit.ts';
import { pill } from './common.ts';

const rows = (s: string) => parts(s).map((r) => r.split(':').map((x) => x.trim()));
/** Page header: kicker, title, sub; returns bottom y. */
function header(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, ink: string, acc: string, muted: string, align: 'left' | 'center' = 'left', scale = 1) {
  const u = c.u;
  const r = col(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.4 * u * scale, color: acc, role: 'label', name: 'Kicker', lines: 1, align, ls: 0.2 },
    { s: k.head, size: 7 * u * scale, color: ink, face: hface(c, k), name: 'Title', lines: 2, gap: 0.8, align },
    { s: k.sub, size: 2.3 * u * scale, color: muted, name: 'Intro', lines: 2, gap: 1, align },
  ], { anchor: 'top', align });
  return r.bottom;
}
function footerLine(c: Ctx, k: Copy, y: number, x: number, w: number, color: string, size: number, align: 'left' | 'center' = 'center') {
  const s = [k.brand, k.phone, k.web, k.place].filter(Boolean).join('   ·   ');
  return s ? T(c, s, x, y, w, size, color, { name: 'Contact', role: 'label', align, lines: 2 }) : null;
}

/* 1 */
/** Service cards: grid of cards with icon disc, name, duration chip and price. */
export function r5PlCards(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  c.bg(pal.bg2);
  const M = (sq ? 6 : 6) * u;
  const s = sq ? 1.45 : 1.3;
  const hb = header(c, k, M, W - 2 * M, M, H * 0.22, on(pal.ink, pal.bg2), on(pal.accent, pal.bg2, 4.6), on(pal.muted, pal.bg2), 'left', s);
  const it = rows(lab(k, 'items'));
  const cols = 2, n = Math.min(it.length, sq ? 4 : 8), rN = Math.ceil(n / cols);
  const gy0 = hb + 4 * u, gy1 = H - M - (sq ? 6 : 5) * u, g = 2.4 * u;
  const cw = (W - 2 * M - g) / cols, ch = Math.min((gy1 - gy0 - (rN - 1) * g) / rN, cw * 0.62);
  const icons = k.icons ?? [];
  for (let i = 0; i < n; i++) {
    const [name, dur, price, desc] = it[i]!;
    const x = M + (i % cols) * (cw + g), y = gy0 + Math.floor(i / cols) * (ch + g);
    c.rect(x, y, cw, ch, pal.surface, `Card ${i + 1}`, { radius: 2 * u, shadow: { c: alpha('#000000', 0.06), x: 0, y: 0.3 * u, blur: 1 * u } });
    const D = Math.min(ch * 0.36, 9 * u * s);
    c.circle(x + 3 * u + D / 2, y + 3 * u + D / 2, D / 2, mix(pal.accent, pal.surface, 0.82), `Icon disc ${i + 1}`);
    c.icon(icons[i % Math.max(1, icons.length)] ?? IC.sparkles, x + 3 * u + D * 0.22, y + 3 * u + D * 0.22, D * 0.56, pal.accent, `Icon ${i + 1}`);
    const pr = T(c, price ?? '', x + cw * 0.5, y + 3 * u, cw * 0.5 - 3 * u, 4.2 * u * s, on(pal.ink, pal.surface), { name: `Price ${i + 1}`, face: G.black(), align: 'right', lines: 1 });
    vc(pr, y + 3 * u + D / 2);
    col(c, x + 3 * u, cw - 6 * u, y + 3 * u + D + 1.6 * u, y + ch - 2.4 * u, [
      { s: name, size: 3 * u * s, color: on(pal.ink, pal.surface), face: c.fp.head, name: `Name ${i + 1}`, lines: 2 },
      { s: sq ? undefined : desc, size: 1.9 * u * s, color: on(pal.muted, pal.surface), name: `Description ${i + 1}`, lines: 2, gap: 0.6 },
      (kk: number) => (dur ? pill(c, dur, { x: x + 3 * u, y: 0, size: 1.7 * u * s * kk, bg: mix(pal.accent, pal.surface, 0.86), color: on(pal.accent, mix(pal.accent, pal.surface, 0.86), 4.6), name: `Duration ${i + 1}` }) : []),
    ], { anchor: 'top', gap: 1 });
  }
  footerLine(c, k, H - M - 2.6 * u * s, M, W - 2 * M, on(pal.muted, pal.bg2), 1.9 * u * s);
  fin(c, k, 6000);
}

/* 2 */
/** Plan comparison: three plan columns (middle highlighted), feature rows with ticks and crosses. */
export function r5PlCompare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  const s = sq ? 1.4 : 1;
  c.bg(pal.surface);
  const M = 6 * u;
  const hb = header(c, k, M, W - 2 * M, M, H * 0.2, on(pal.ink, pal.surface), on(pal.accent, pal.surface, 4.6), on(pal.muted, pal.surface), 'center', s);
  const plans = rows(lab(k, 'plans', 'Basic:$9|Plus:$19|Pro:$39'));
  const feats = rows(lab(k, 'feats', 'Feature:1:1:1'));
  const lw = (W - 2 * M) * 0.4, pw = (W - 2 * M - lw) / 3;
  const top = hb + 4 * u;
  const headH = 15 * u * (sq ? 1.1 : 1.3);
  const rowH = Math.min((sq ? 7 : 10) * u * s, (H - M - 9 * u - top - headH) / Math.max(1, feats.length));
  const tableH = headH + rowH * feats.length;
  // highlighted column
  const hx = M + lw + pw;
  c.rect(hx, top - 4.6 * u, pw, tableH + 7 * u, pal.accent, 'Popular column', { radius: 2 * u });
  const pop = T(c, lab(k, 'popular', sq ? 'Popular' : 'Most popular'), hx + 0.6 * u, top - 3.8 * u, pw - 1.2 * u, (sq ? 1.6 : 1.7) * u * s, pal.onAccent, { name: 'Popular label', role: 'label', align: 'center', lines: 1 });
  void pop;
  plans.slice(0, 3).forEach(([nm, pr, per], j) => {
    const x = M + lw + j * pw, hi = j === 1;
    const ink = hi ? pal.onAccent : on(pal.ink, pal.surface);
    const n = T(c, nm, x, top + 2.2 * u, pw, 2.6 * u * s, ink, { name: `Plan ${j + 1}`, face: c.fp.head, align: 'center', lines: 1 });
    const p = T(c, pr, x, n.y + n.h + 0.4 * u, pw, 5.6 * u * s, ink, { name: `Plan price ${j + 1}`, face: G.black(), align: 'center', lines: 1 });
    T(c, per ?? lab(k, 'per', 'per month'), x, p.y + p.h, pw, 1.7 * u * s, hi ? pal.onAccent : on(pal.muted, pal.surface), { name: `Plan period ${j + 1}`, align: 'center', lines: 1 });
  });
  feats.forEach((f, i) => {
    const y = top + headH + i * rowH;
    if (i % 2 === 0) { c.rect(M, y, lw + pw, rowH, alpha(pal.deco, 0.7), `Row band ${i + 1}a`); c.rect(hx + pw, y, pw, rowH, alpha(pal.deco, 0.7), `Row band ${i + 1}b`); }
    const t = T(c, f[0], M + 2 * u, 0, lw - 3 * u, (sq ? 2.1 : 2.6) * u * s, on(pal.ink, pal.surface), { name: `Feature ${i + 1}`, lines: 2 });
    vc(t, y + rowH / 2);
    for (let j = 0; j < 3; j++) {
      const v = f[j + 1] ?? '0', x = M + lw + j * pw, hi = j === 1;
      const col_ = hi ? pal.onAccent : j === 0 ? on(pal.muted, pal.surface) : pal.accent;
      if (v === '1') { const sz = Math.min(rowH * 0.5, 3 * u * s); c.path(x + pw / 2 - sz / 2, y + rowH / 2 - sz / 2, sz, sz, checkD(sz), col_, `Tick ${i + 1}-${j + 1}`); }
      else if (v === '0') { const sz = Math.min(rowH * 0.3, 1.8 * u * s); c.path(x + pw / 2 - sz / 2, y + rowH / 2 - sz / 2, sz, sz, crossD(sz, 0.16), hi ? alpha(pal.onAccent, 0.7) : alpha(pal.ink, 0.35), `Cross ${i + 1}-${j + 1}`); }
      else { const tv = T(c, v, x, 0, pw, 2 * u * s, hi ? pal.onAccent : on(pal.ink, pal.surface), { name: `Value ${i + 1}-${j + 1}`, align: 'center', lines: 1, role: 'label' }); vc(tv, y + rowH / 2); }
    }
  });
  footerLine(c, k, H - M - 3 * u * s, M, W - 2 * M, on(pal.muted, pal.surface), 1.9 * u * s);
  fin(c, k, 6000);
}

/* 3 */
/** Numbered packages: big outline numbers, package name + inclusions on the left, price on the right, rules between. */
export function r5PlRate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  const s = sq ? 1.4 : 1;
  const dark = pal.dark;
  const bg = dark ? pal.bg : pal.ink;
  const ink = dark ? pal.ink : pal.bg;
  const acc = on(pal.accent2, bg, 3.2) === pal.accent2 ? pal.accent2 : on(pal.accent, bg, 3.2);
  c.bg(bg);
  const M = 7 * u;
  c.rect(0, 0, 1.6 * u, H, acc, 'Edge stripe');
  const hb = header(c, k, M, W - 2 * M, M, H * 0.24, ink, acc, alpha(ink, 1) === ink ? mix(ink, bg, 0.2) : ink, 'left', s);
  const it = rows(lab(k, 'items'));
  const n = Math.min(it.length, sq ? 3 : 5);
  const y0 = hb + 5 * u, y1 = H - M - 6 * u;
  const rh = (y1 - y0) / n;
  for (let i = 0; i < n; i++) {
    const [name, incl, price, note] = it[i]!;
    const y = y0 + i * rh;
    c.rect(M, y, W - 2 * M, Math.max(1.5, 0.12 * u), alpha(ink, 0.3), `Rule ${i + 1}`);
    const num = T(c, String(i + 1).padStart(2, '0'), M, y + 2 * u, 16 * u * s, Math.min(rh * 0.62, 12 * u * s), acc, { name: `Number ${i + 1}`, face: G.black(), lines: 1, extra: { hollow: true, stroke: { c: acc, w: 0.25 * u } } });
    void num;
    const tx = M + 17 * u * s, pw = (W - 2 * M) * 0.26;
    col(c, tx, W - M - pw - tx - 2 * u, y + 2 * u, y + rh - 2 * u, [
      { s: name, size: 3.6 * u * s, color: ink, face: c.fp.head, name: `Package ${i + 1}`, lines: 1 },
      { s: incl, size: 2 * u * s, color: mix(ink, bg, 0.18), name: `Includes ${i + 1}`, lines: 3, gap: 0.6 },
    ], { anchor: 'middle' });
    const pr = T(c, price, W - M - pw, 0, pw, 6 * u * s, acc, { name: `Price ${i + 1}`, face: G.black(), align: 'right', lines: 1 });
    const pn = note ? T(c, note, W - M - pw, 0, pw, 1.8 * u * s, mix(ink, bg, 0.2), { name: `Price note ${i + 1}`, align: 'right', lines: 1 }) : null;
    const hh = pr.h + (pn ? pn.h : 0);
    pr.y = y + rh / 2 - hh / 2; if (pn) pn.y = pr.y + pr.h;
  }
  footerLine(c, k, H - M - 2 * u * s, M, W - 2 * M, mix(ink, bg, 0.2), 1.8 * u * s, 'left');
  fin(c, k, 6000);
}

/* 4 */
/** Index tabs on the right edge (one per section) + sections with dotted leaders to the prices. */
export function r5PlTabs(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  const s = sq ? 1.4 : 1.45;
  c.bg(pal.surface);
  const tabW = 7 * u * s;
  const secs = [1, 2, 3, 4].map((i) => ({ name: lab(k, `s${i}`), items: rows(lab(k, `i${i}`)) })).filter((x) => x.name);
  const tabCols = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.35), mix(pal.accent2, pal.ink, 0.25)];
  const M = 7 * u;
  const hb = header(c, k, M, W - 2 * M - tabW, M, H * 0.2, on(pal.ink, pal.surface), on(pal.accent, pal.surface, 4.6), on(pal.muted, pal.surface), 'left', s);
  const y0 = hb + 4 * u, y1 = H - M - 8 * u;
  const total = secs.reduce((a, x) => a + x.items.length + 2.6, 0);
  const lh = Math.min(5.2 * u * s, (y1 - y0) / total);
  let y = y0;
  const tabH = (y1 - y0) / secs.length;
  secs.forEach((sec, si) => {
    const tc = tabCols[si % tabCols.length]!;
    const ty = y0 + si * tabH;
    c.rect(W - tabW, ty + 0.4 * u, tabW, tabH - 0.8 * u, tc, `Tab ${si + 1}`, { radius: 1.2 * u });
    const tt = T(c, String(si + 1).padStart(2, '0'), W - tabW, 0, tabW, 2.4 * u * s, on(pal.onAccent, tc, 4.6), { name: `Tab number ${si + 1}`, role: 'label', align: 'center', lines: 1 });
    vc(tt, ty + tabH / 2);
    const st = T(c, sec.name, M, y, W - 2 * M - tabW, 2.8 * u * s, on(tc, pal.surface, 4.6), { name: `Section ${si + 1}`, role: 'label', lines: 1 });
    c.rect(M, st.y + st.h + 0.5 * u, 6 * u, 0.3 * u, tc, `Section rule ${si + 1}`);
    y = st.y + st.h + lh * 0.55;
    sec.items.forEach((it, ii) => {
      const isz = Math.min(2.3 * u * s, lh * 0.64);
      const nm = T(c, it[0], M, y, (W - 2 * M - tabW) * 0.62, isz, on(pal.ink, pal.surface), { name: `Item ${si + 1}-${ii + 1}`, lines: 1 });
      c.hug(nm);
      const pr = T(c, it[1] ?? '', W - M - tabW - 22 * u, y, 22 * u - 2 * u, isz, on(pal.ink, pal.surface), { name: `Item price ${si + 1}-${ii + 1}`, face: G.black(), align: 'right', lines: 1 });
      c.hug(pr);
      const lx = nm.x + nm.w + 1 * u, lw = pr.x - 1 * u - lx;
      if (lw > 3 * u) c.path(lx, nm.y + nm.h * 0.68, lw, 0.5 * u, leader(lw, 0.18 * u * s, 1 * u * s), alpha(pal.ink, 0.4), `Leader ${si + 1}-${ii + 1}`);
      y += lh;
    });
    y += lh * 0.8;
  });
  footerLine(c, k, H - M - 2 * u * s, M, W - 2 * M - tabW, on(pal.muted, pal.surface), 1.8 * u * s, 'left');
  fin(c, k, 6000);
}

/* 5 */
/** Photo band across the top, title card overlapping it, rows with round thumbnails, descriptions and prices. */
export function r5PlPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  const s = sq ? 1.4 : 1;
  c.bg(pal.bg);
  const bandH = H * (sq ? 0.3 : 0.24);
  photoIn(c, { x: 0, y: 0, w: W, h: bandH }, k, { name: 'Photo frame' });
  const M = 7 * u;
  const cw = W - 2 * M;
  const card = c.rect(M, bandH - 8 * u * s, cw, 16 * u * s, pal.surface, 'Title card', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } });
  col(c, M + 4 * u, cw - 8 * u, card.y + 2 * u, card.y + card.h - 2 * u, [
    { s: k.kicker, size: 2 * u * s, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: 5.4 * u * s, color: on(pal.ink, pal.surface), face: hface(c, k), name: 'Title', lines: 1, align: 'center', gap: 0.4 },
  ], { anchor: 'middle', align: 'center' });
  const it = rows(lab(k, 'items'));
  const hints = parts(lab(k, 'photos'));
  const n = Math.min(it.length, sq ? 3 : 6);
  const y0 = card.y + card.h + 4 * u, y1 = H - M - 5 * u;
  const rh = (y1 - y0) / n;
  for (let i = 0; i < n; i++) {
    const [name, desc, price] = it[i]!;
    const y = y0 + i * rh;
    const D = Math.min(rh * 0.78, 14 * u * s);
    frame(c, M, y + (rh - D) / 2, D, D, 'circle', hints[i] || undefined, { name: `Thumb ${i + 1}` });
    const tx = M + D + 3 * u, pw = 18 * u * s;
    col(c, tx, W - M - pw - tx - 2 * u, y + 1 * u, y + rh - 1 * u, [
      { s: name, size: 3 * u * s, color: on(pal.ink, pal.bg), face: c.fp.head, name: `Item ${i + 1}`, lines: 1 },
      { s: desc, size: 1.9 * u * s, color: on(pal.muted, pal.bg), name: `Item description ${i + 1}`, lines: 2, gap: 0.4 },
    ], { anchor: 'middle' });
    const pr = T(c, price, W - M - pw, 0, pw, 4 * u * s, on(pal.accent, pal.bg, 3.2), { name: `Price ${i + 1}`, face: G.black(), align: 'right', lines: 1 });
    vc(pr, y + rh / 2);
    if (i < n - 1) c.rect(tx, y + rh - 0.1 * u, W - M - tx, Math.max(1.5, 0.1 * u), alpha(pal.ink, 0.15), `Divider ${i + 1}`);
  }
  footerLine(c, k, H - M - 2 * u * s, M, W - 2 * M, on(pal.muted, pal.bg), 1.8 * u * s);
  fin(c, k, 6000);
}

/* 6 */
/** Price tiles: 3x3 (square) / 3x4 (A4) grid; centre or top tile carries the title, others a big price + name. */
export function r5PlTiles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = Math.abs(W - H) < 10;
  const s = sq ? 1.3 : 1;
  c.bg(pal.surface);
  const g = 1.2 * u, M = 3 * u;
  const cols = 3, rN = sq ? 3 : 4;
  const tw = (W - 2 * M - (cols - 1) * g) / cols, th = (H - 2 * M - (rN - 1) * g) / rN;
  const it = rows(lab(k, 'items'));
  const tones = [pal.bg, pal.bg2, mix(pal.accent, pal.surface, 0.85)];
  let n = 0;
  for (let j = 0; j < rN; j++) for (let i = 0; i < cols; i++) {
    const x = M + i * (tw + g), y = M + j * (th + g);
    const titleTile = sq ? i === 1 && j === 1 : j === 0 && i < 2;
    if (!sq && j === 0 && i === 1) continue;
    if (titleTile) {
      const ww = sq ? tw : tw * 2 + g;
      c.rect(x, y, ww, th, pal.accent, 'Title tile', { radius: 1.2 * u });
      col(c, x + 3 * u, ww - 6 * u, y + 3 * u, y + th - 3 * u, [
        { s: k.kicker, size: 2 * u * s, color: pal.onAccent, role: 'label', name: 'Kicker', lines: 2, align: sq ? 'center' : 'left' },
        { s: k.head, size: 6 * u * s, color: pal.onAccent, face: hface(c, k), name: 'Title', lines: 3, gap: 0.6, align: sq ? 'center' : 'left' },
        { s: k.sub, size: 1.9 * u * s, color: pal.onAccent, name: 'Intro', lines: 3, gap: 0.8, align: sq ? 'center' : 'left' },
      ], { anchor: 'middle', align: sq ? 'center' : 'left' });
      continue;
    }
    const item = it[n % Math.max(1, it.length)] ?? ['Item', '$0'];
    const bg = tones[(i + j) % tones.length]!;
    c.rect(x, y, tw, th, bg, `Tile ${n + 1}`, { radius: 1.2 * u });
    col(c, x + 2.4 * u, tw - 4.8 * u, y + 2.4 * u, y + th - 2.4 * u, [
      { s: item[1], size: 7 * u * s, color: on(pal.accent, bg, 3.2), face: G.black(), name: `Tile price ${n + 1}`, lines: 1 },
      { s: item[0], size: 2.4 * u * s, color: on(pal.ink, bg), face: c.fp.head, name: `Tile name ${n + 1}`, lines: 2, gap: 0.6 },
      { s: item[2], size: 1.8 * u * s, color: on(pal.muted, bg), name: `Tile note ${n + 1}`, lines: 2, gap: 0.4 },
    ], { anchor: 'bottom' });
    n++;
  }
  fin(c, k, 6000);
}

void pp; void rules; void (null as unknown as Obj);
