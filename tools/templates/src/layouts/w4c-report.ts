/**
 * W4-C report covers and newsletters (A4, u = 1 % of the width, H = 141 u).
 * Report copy: kicker, head, sub, brand, date, labels.by, labels.year, labels.photo, icon, items (contents).
 * Newsletter copy: brand (masthead), kicker (issue line), head/sub/body (lead story), items ("Title|Text" stories),
 * labels.dates ("12 Apr|Event;..."), quote/author, stats, labels.photo.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { P, bottom, brandCol, dotsD, ellPts, hatchD, lineArea, logo, initials, mix, onColor, paper, pp, readable, ringsD, vc, withAlpha, waveD } from './w4c-kit.ts';

/* ================= report covers ================= */
function meta(c: Ctx, k: Copy, x: number, y: number, w: number, col: string, acc: string, align: 'left' | 'right' = 'left'): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const [a, b] of [[k.labels?.byLabel ?? 'Prepared by', k.labels?.by], ['Date', k.date]] as [string, string | undefined][]) {
    if (!b) continue;
    const l = c.text(a.toUpperCase(), { x, y: yy, w, size: 1.35 * u, role: 'label', name: 'Meta label', color: acc, maxLines: 1, align });
    const v = c.text(b, { x, y: l.y + l.h + 0.4 * u, w, size: 1.75 * u, name: 'Meta value', color: col, maxLines: 2, align });
    out.push(l, v);
    yy = v.y + v.h + 2 * u;
  }
  return out;
}
function titleStack(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, ink: string, muted: string, acc: string, o: { size?: number; anchor?: 'top' | 'middle' | 'bottom'; align?: 'left' | 'center' } = {}) {
  const { u } = c;
  return c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 1.8 * u, role: 'label', name: 'Kicker', color: acc, maxLines: 2, align: o.align }) : null,
    c.text(k.head ?? '', { x, y: 0, w, size: (o.size ?? 7) * u * s, role: 'head', name: 'Report title', color: ink, maxLines: 4, align: o.align }),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 2.2 * u, name: 'Subtitle', color: muted, maxLines: 4, align: o.align }) : null,
  ], { y0, y1, gap: (s) => [2 * u, 3 * u * s], anchor: o.anchor ?? 'top' });
}

/** Big outlined year numerals at the bottom, accent bars, title top-left. */
export function w4cRcYear(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(lin(165, bg, pal.bg2));
  const acc = readable(pal.accent, bg, 3);
  c.rect(8 * u, 8 * u, 14 * u, 1.2 * u, pal.accent, 'Accent bar');
  c.rect(24 * u, 8 * u, 5 * u, 1.2 * u, pal.accent2, 'Accent bar small');
  if (k.brand) c.text(k.brand.toUpperCase(), { x: W * 0.45, y: 7.4 * u, w: W * 0.55 - 8 * u, size: 1.6 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 });
  titleStack(c, k, 8 * u, W * 0.78, 16 * u, 70 * u, pal.ink, pal.muted, acc, { size: 7.5 });
  const yr = k.labels?.year ?? '2027';
  const t = c.text(yr, { x: 4 * u, y: 0, w: W - 8 * u, size: 34 * u, role: 'num', name: 'Year', color: pal.accent, maxLines: 1, lineH: 0.9, minSize: 1, extra: { hollow: true, stroke: { c: pal.accent, w: 0.35 * u } } });
  t.y = H - 14 * u - t.h;
  c.overlapOk.add(t.id);
  c.rect(0, H - 12 * u, W, 12 * u, pal.accent, 'Footer band');
  const on = pal.onAccent;
  vc(c.text([k.labels?.by, k.date].filter(Boolean).join('   ·   '), { x: 8 * u, y: 0, w: W - 16 * u, size: 1.7 * u, name: 'Footer meta', color: on, maxLines: 1 }), H - 6 * u);
}

/** Photo in a tall arch window, title block below. */
export function w4cRcWindow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(bg);
  const acc = readable(pal.accent, bg, 3);
  const ww = W - 16 * u, wh = H * 0.5;
  c.rect(8 * u + 2 * u, 9 * u + 2 * u, ww, wh, withAlpha(pal.accent, 0.35), 'Window shadow', { radius: 3 * u });
  c.photo(8 * u, 9 * u, ww, wh, 'none', undefined, { mask: { d: 'M0 1V.32C0 .14 .22 0 .5 0C.78 0 1 .14 1 .32V1Z' } }, k.labels?.photo);
  if (k.icon) { c.circle(W - 14 * u, 9 * u + wh, 6 * u, pal.accent, 'Badge'); c.icon(k.icon, W - 17.2 * u, 9 * u + wh - 3.2 * u, 6.4 * u, pal.onAccent, 'Badge icon'); }
  const y0 = 9 * u + wh + 6 * u;
  titleStack(c, k, 8 * u, W * 0.75, y0, H - 22 * u, pal.ink, pal.muted, acc, { size: 6 });
  c.rect(8 * u, H - 17 * u, W - 16 * u, 0.15 * u, withAlpha(pal.ink, 0.3), 'Rule');
  c.text(k.brand ?? '', { x: 8 * u, y: H - 13.5 * u, w: W * 0.45, size: 1.8 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 2 });
  c.text([k.labels?.by, k.date].filter(Boolean).join('\n'), { x: W * 0.5, y: H - 13.5 * u, w: W * 0.5 - 8 * u, size: 1.6 * u, name: 'Meta', color: pal.muted, align: 'right', maxLines: 3 });
}

/** Diagonal colour stripes from the top-right corner; title left; contents list. */
export function w4cRcStripes(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? '#ffffff' : '#ffffff';
  c.bg(bg);
  const pp2 = paper(pal);
  const cols = [brandCol(pal), pal.accent2, mix(brandCol(pal), '#ffffff', 0.4)];
  cols.forEach((col, i) => {
    const o = i * 11 * u, t = 8 * u;
    c.path(0, 0, W, H, pp([[W * 0.35 + o, 0], [W * 0.35 + o + t, 0], [W, W * 0.65 - o - t + 0], [W, W * 0.65 - o]]), col, 'Diagonal stripe');
  });
  const acc = readable(brandCol(pal), bg, 3);
  logo(c, 8 * u, 9 * u, 8 * u, { kind: 'square', bg: brandCol(pal), fg: onColor(brandCol(pal)), icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: 18 * u, y: 10.5 * u, w: W * 0.32, size: 1.9 * u, role: 'head', name: 'Brand', color: pp2.ink, maxLines: 2 });
  const ts = titleStack(c, k, 8 * u, W * 0.68, H * 0.42, H * 0.72, pp2.ink, pp2.muted, acc, { size: 6.5, anchor: 'top' });
  if (k.items?.length) {
    let y = Math.max(ts.bottom + 6 * u, H * 0.75);
    c.text('CONTENTS', { x: 8 * u, y, w: W * 0.4, size: 1.4 * u, role: 'label', name: 'Contents label', color: acc, maxLines: 1 });
    y += 3 * u;
    k.items.slice(0, 5).forEach((it, i) => {
      const [a, b] = P(it);
      c.text(String(i + 1).padStart(2, '0'), { x: 8 * u, y, w: 5 * u, size: 1.6 * u, role: 'num', name: 'Contents number', color: acc, maxLines: 1 });
      c.text(a ?? '', { x: 14 * u, y, w: W * 0.5, size: 1.6 * u, name: 'Contents item', color: pp2.ink, maxLines: 1 });
      if (b) c.text(b, { x: W * 0.62, y, w: 8 * u, size: 1.6 * u, name: 'Contents page', color: pp2.muted, align: 'right', maxLines: 1 });
      y += 2.9 * u;
    });
  }
  meta(c, k, W * 0.6, H - 20 * u, W * 0.4 - 8 * u, pp2.ink, acc, 'right');
}

/** Modular grid of tiles (colours, icon, photo) over the top half; title band below. */
export function w4cRcGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(bg);
  const g = 1.6 * u, x0 = 8 * u, y0 = 8 * u, gw = W - 16 * u;
  const cw = (gw - 2 * g) / 3, ch = cw;
  const tiles: [number, number, number, number][] = [[0, 0, 2, 1], [2, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1], [2, 1, 1, 1]];
  const icons = (k.icons ?? []).slice(0, 3);
  tiles.forEach(([cx, cy, sw, sh], i) => {
    const x = x0 + cx * (cw + g), y = y0 + cy * (ch + g), w = sw * cw + (sw - 1) * g, h = sh * ch + (sh - 1) * g;
    if (i === 0) { c.photo(x, y, w, h, 'rounded', undefined, {}, k.labels?.photo); return; }
    const col = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.55), pal.dark ? pal.surface : pal.ink][i - 1]!;
    c.rect(x, y, w, h, col, 'Tile', { radius: 1.6 * u });
    if (i === 1) c.path(x, y, w, h, ringsD(w, 5, 0.25 * u), withAlpha(onColor(col), 0.35), 'Tile rings');
    else if (i === 3) c.path(x, y, w, h, dotsD(w, h, 3 * u, 0.5 * u), withAlpha(onColor(col), 0.3), 'Tile dots');
    else {
      const ic = icons[i === 2 ? 0 : 1];
      if (ic) c.icon(ic, x + w * 0.3, y + h * 0.3, w * 0.4, onColor(col), 'Tile icon');
      else c.path(x, y, w, h, hatchD(w, h, 2.5 * u, 0.4 * u), withAlpha(onColor(col), 0.3), 'Tile hatch');
    }
  });
  const ty = y0 + 2 * ch + g + 7 * u;
  const acc = readable(pal.accent, bg, 3);
  titleStack(c, k, 8 * u, W * 0.8, ty, H - 24 * u, pal.ink, pal.muted, acc, { size: 6 });
  c.rect(8 * u, H - 18 * u, W - 16 * u, 0.2 * u, pal.ink, 'Rule');
  c.text(k.brand ?? '', { x: 8 * u, y: H - 15 * u, w: W * 0.45, size: 2 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 2 });
  meta(c, k, W * 0.55, H - 15 * u, W * 0.45 - 8 * u, pal.ink, acc, 'right');
}

/** Minimal: thin inset border, small brand, big title mid-left, sparkline motif, meta at the bottom. */
export function w4cRcMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? '#fbfaf7' : pal.bg;
  c.bg(bg);
  const pp2 = pal.dark ? paper(pal) : pal;
  const acc = readable(pal.dark ? pal.bg : pal.accent, bg, 3);
  c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, { t: 'none' }, 'Border', { stroke: { c: withAlpha(pp2.ink, 0.35), w: 0.12 * u } });
  c.text((k.brand ?? '').toUpperCase(), { x: 11 * u, y: 11 * u, w: W * 0.6, size: 1.6 * u, role: 'label', name: 'Brand', color: pp2.ink, maxLines: 1 });
  if (k.labels?.code) c.text(k.labels.code, { x: W * 0.6, y: 11 * u, w: W * 0.4 - 11 * u, size: 1.6 * u, role: 'label', name: 'Code', color: pp2.muted, align: 'right', maxLines: 1 });
  lineArea(c, 11 * u, H * 0.18, W - 22 * u, H * 0.16, [0.2, 0.35, 0.3, 0.5, 0.45, 0.62, 0.58, 0.8, 0.95], acc, 0.35 * u, 0.1);
  titleStack(c, k, 11 * u, W * 0.72, H * 0.42, H * 0.78, pp2.ink, pp2.muted, acc, { size: 6.5, anchor: 'top' });
  c.rect(11 * u, H - 26 * u, 10 * u, 0.6 * u, acc, 'Accent rule');
  meta(c, k, 11 * u, H - 22 * u, W * 0.5, pp2.ink, acc);
}

/** Split: solid colour half with title, photo half (full height). */
export function w4cRcSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const band = brandCol(pal), on = onColor(band);
  c.bg(band);
  const pw = W * 0.42;
  c.photo(W - pw, 0, pw, H, 'none', undefined, {}, k.labels?.photo);
  c.rect(W - pw, 0, 1.2 * u, H, pal.accent2, 'Photo edge');
  c.path(0, 0, W - pw, H, hatchD(W - pw, H, 4 * u, 0.12 * u), withAlpha(on, 0.06), 'Hatch');
  logo(c, 8 * u, 9 * u, 8 * u, { kind: 'circle', bg: on, fg: band, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: 8 * u, y: 19 * u, w: W - pw - 16 * u, size: 1.9 * u, role: 'head', name: 'Brand', color: on, maxLines: 2 });
  titleStack(c, k, 8 * u, W - pw - 16 * u, H * 0.34, H * 0.78, on, on, on, { size: 6, anchor: 'middle' });
  meta(c, k, 8 * u, H - 22 * u, W - pw - 16 * u, on, on);
  void ellPts;
}

/* ================= newsletters ================= */
const dates = (k: Copy) => (k.labels?.dates ?? '').split(';').map((s) => P(s)).filter((r) => r[0]);

function story(c: Ctx, s: string, x: number, y: number, w: number, ink: string, muted: string, acc: string, o: { size?: number; maxH?: number; kicker?: string } = {}): Obj[] {
  const { u } = c;
  const [a, b] = P(s);
  const out: Obj[] = [];
  let yy = y;
  if (o.kicker) { const kk = c.text(o.kicker, { x, y: yy, w, size: 1.3 * u, role: 'label', name: 'Story label', color: acc, maxLines: 1 }); out.push(kk); yy = kk.y + kk.h + 0.6 * u; }
  const h = c.text(a ?? '', { x, y: yy, w, size: (o.size ?? 2.2) * u, role: 'head', name: 'Story headline', color: ink, maxLines: 3 });
  out.push(h);
  if (b) out.push(c.text(b, { x, y: h.y + h.h + 0.8 * u, w, size: 1.6 * u, name: 'Story text', color: muted, lineH: 1.5, ...(o.maxH ? { maxH: o.maxH } : {}) }));
  return out;
}

/** Corporate newsletter: masthead, issue bar, lead story with photo, two story columns, sidebar with dates + quote. */
export function w4cNlCorporate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), on = onColor(band);
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const M = 6 * u;
  c.text(k.brand ?? '', { x: M, y: 6 * u, w: W - 2 * M, size: 7 * u, role: 'head', name: 'Masthead', color: pp2.ink, maxLines: 1 });
  c.rect(0, 16.5 * u, W, 4.2 * u, band, 'Issue bar');
  vc(c.text(k.kicker ?? '', { x: M, y: 0, w: W * 0.6, size: 1.45 * u, role: 'label', name: 'Issue', color: on, maxLines: 1 }), 18.6 * u);
  vc(c.text(k.web ?? '', { x: W * 0.5, y: 0, w: W * 0.5 - M, size: 1.45 * u, name: 'Web', color: on, align: 'right', maxLines: 1 }), 18.6 * u);
  const top = 24 * u;
  const sw = W * 0.28, mx = M, mw = W - 2 * M - sw - 4 * u, sx = M + mw + 4 * u;
  c.photo(mx, top, mw, 30 * u, 'rounded', undefined, {}, k.labels?.photo);
  const lh = c.text(k.head ?? '', { x: mx, y: top + 33 * u, w: mw, size: 3.8 * u, role: 'head', name: 'Lead headline', color: pp2.ink, maxLines: 3 });
  const ls = k.sub ? c.text(k.sub, { x: mx, y: lh.y + lh.h + 1 * u, w: mw, size: 1.9 * u, name: 'Lead summary', color: acc, maxLines: 3 }) : lh;
  const lb = c.text(k.body ?? '', { x: mx, y: ls.y + ls.h + 1.4 * u, w: mw, size: 1.6 * u, name: 'Lead text', color: pp2.ink, lineH: 1.5, maxH: 22 * u });
  const sy = lb.y + lb.h + 3 * u;
  c.rect(mx, sy - 1.5 * u, mw, 0.12 * u, withAlpha(pp2.ink, 0.2), 'Rule');
  const cw = (mw - 4 * u) / 2;
  (k.items ?? []).slice(0, 4).forEach((s, i) => {
    const x = mx + (i % 2) * (cw + 4 * u);
    const y = sy + Math.floor(i / 2) * ((H - 8 * u - sy) / 2);
    story(c, s, x, y, cw, pp2.ink, pp2.muted, acc, { maxH: (H - 8 * u - sy) / 2 - 9 * u, size: 2 });
  });
  c.rect(sx, top, sw, H - top - 6 * u, withAlpha(band, 0.07), 'Sidebar', { radius: 1 * u });
  let y = top + 3 * u;
  const px = sx + 2.5 * u, pw = sw - 5 * u;
  c.text('IN THIS ISSUE', { x: px, y, w: pw, size: 1.4 * u, role: 'label', name: 'Sidebar title', color: acc, maxLines: 1 });
  y += 3.2 * u;
  for (const s of (k.items ?? []).slice(0, 4)) { const t = c.text(P(s)[0] ?? '', { x: px, y, w: pw, size: 1.55 * u, name: 'Issue item', color: pp2.ink, maxLines: 2 }); y = t.y + t.h + 1 * u; }
  y += 3 * u;
  if (dates(k).length) {
    c.text('DATES', { x: px, y, w: pw, size: 1.4 * u, role: 'label', name: 'Sidebar title', color: acc, maxLines: 1 });
    y += 3.2 * u;
    for (const [d, e] of dates(k).slice(0, 5)) {
      c.rect(px, y, 10 * u, 4.6 * u, band, 'Date chip', { radius: 0.6 * u });
      vc(c.text(d ?? '', { x: px + 0.4 * u, y: 0, w: 9.2 * u, size: 1.3 * u, role: 'label', name: 'Date', color: on, align: 'center', maxLines: 2, lineH: 1.1 }), y + 2.3 * u);
      const t = c.text(e ?? '', { x: px + 11.2 * u, y: y + 0.2 * u, w: pw - 11.2 * u, size: 1.5 * u, name: 'Event', color: pp2.ink, maxLines: 2 });
      y = Math.max(y + 4.6 * u, t.y + t.h) + 1.4 * u;
    }
  }
  if (k.quote) {
    y += 3 * u;
    c.text('“', { x: px, y, w: 6 * u, size: 6 * u, role: 'head', name: 'Quote mark', color: acc, maxLines: 1, lineH: 0.8 });
    const q = c.text(k.quote, { x: px, y: y + 5 * u, w: pw, size: 1.9 * u, role: 'head', name: 'Pull quote', color: pp2.ink, maxLines: 7 });
    if (k.author) c.text(`— ${k.author}`, { x: px, y: q.y + q.h + 1 * u, w: pw, size: 1.45 * u, name: 'Quote author', color: pp2.muted, maxLines: 2 });
  }
}

/** School newsletter: playful masthead with blobs, welcome note, event tiles, notices in coloured cards, stars of the week. */
export function w4cNlSchool(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? '#fffaf2' : pal.bg;
  c.bg(bg);
  const pp2 = pal.dark ? paper(pal) : pal;
  const acc = readable(pal.dark ? pal.accent : pal.accent, bg, 3.2);
  const hh = 24 * u;
  c.rect(0, 0, W, hh, pal.accent, 'Masthead band');
  c.path(W * 0.68, -6 * u, 40 * u, 34 * u, pp(ellPts(20 * u, 17 * u, 20 * u, 17 * u, 0.3, 40)), pal.accent2, 'Blob');
  c.path(W * 0.82, 6 * u, 16 * u, 16 * u, dotsD(16 * u, 16 * u, 2.4 * u, 0.5 * u), withAlpha(pal.onAccent, 0.4), 'Dots');
  if (k.icon) c.icon(k.icon, W * 0.74, 5 * u, 13 * u, onColor(pal.accent2), 'Mascot icon');
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: 6 * u, y: 0, w: W * 0.62, size: 5.6 * u * s, role: 'head', name: 'Masthead', color: pal.onAccent, maxLines: 2 }),
    c.text(k.kicker ?? '', { x: 6 * u, y: 0, w: W * 0.62, size: 1.6 * u, role: 'label', name: 'Issue', color: pal.onAccent, maxLines: 1 }),
  ], { y0: 4 * u, y1: hh - 4 * u, gap: () => 1.2 * u, anchor: 'middle' });
  c.path(0, hh - 0.1 * u, W, 4 * u, waveD(W, 4 * u, 1.5 * u, 6), pal.accent, 'Wave edge', { flipY: true });
  const M = 6 * u;
  let y = hh + 7 * u;
  const hd = c.text(k.head ?? '', { x: M, y, w: W * 0.6, size: 3.4 * u, role: 'head', name: 'Welcome title', color: pp2.ink, maxLines: 2 });
  const bd = c.text(k.body ?? '', { x: M, y: hd.y + hd.h + 1.2 * u, w: W * 0.6, size: 1.65 * u, name: 'Welcome text', color: pp2.ink, lineH: 1.55, maxH: 30 * u });
  if (k.author) c.text(k.author, { x: M, y: bd.y + bd.h + 1.2 * u, w: W * 0.6, size: 1.6 * u, role: 'head', name: 'Signed', color: readable(pal.accent, bg, 4.6), maxLines: 1 });
  const px = W * 0.66 + 2 * u, pw = W - px - M;
  c.photo(px, hh + 7 * u, pw, pw * 1.05, 'rounded', undefined, {}, k.labels?.photo);
  y = Math.max(bd.y + bd.h + 7 * u, hh + 7 * u + pw * 1.05 + 4 * u);
  // date tiles
  const ds = dates(k).slice(0, 4);
  if (ds.length) {
    c.text(k.labels?.datesTitle ?? 'Coming up', { x: M, y, w: W * 0.5, size: 2.4 * u, role: 'head', name: 'Section title', color: pp2.ink, maxLines: 1 });
    y += 4.4 * u;
    const tw = (W - 2 * M - (ds.length - 1) * 2 * u) / ds.length;
    ds.forEach(([d, e], i) => {
      const x = M + i * (tw + 2 * u);
      const col = [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.35), mix(pal.accent2, '#000000', 0.15)][i % 4]!;
      c.rect(x, y, tw, 15 * u, col, 'Event tile', { radius: 2 * u });
      c.text(d ?? '', { x: x + 2 * u, y: y + 2 * u, w: tw - 4 * u, size: 2.2 * u, role: 'head', name: 'Event date', color: onColor(col), maxLines: 1 });
      c.text(e ?? '', { x: x + 2 * u, y: y + 6 * u, w: tw - 4 * u, size: 1.5 * u, name: 'Event', color: onColor(col), maxLines: 4 });
    });
    y += 19 * u;
  }
  // notices
  const items = (k.items ?? []).slice(0, 4);
  const cw = (W - 2 * M - 3 * u) / 2, chh = Math.min((H - 7 * u - y - 3 * u) / 2, 26 * u);
  items.forEach((s, i) => {
    const x = M + (i % 2) * (cw + 3 * u), yy = y + Math.floor(i / 2) * (chh + 3 * u);
    c.rect(x, yy, cw, chh, '#ffffff', 'Notice card', { radius: 2 * u, stroke: { c: withAlpha(pal.accent, 0.4), w: 0.2 * u } });
    story(c, s, x + 2.5 * u, yy + 2.5 * u, cw - 5 * u, pp2.ink, pp2.muted, acc, { size: 2, maxH: chh - 10 * u });
  });
}

/** Tech/product newsletter: dark masthead, stats row, update cards with tags, tip box. */
export function w4cNlTech(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const dark = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.3), on = onColor(dark);
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const hh = 34 * u;
  c.rect(0, 0, W, hh, lin(135, dark, mix(dark, '#000000', 0.3)), 'Masthead');
  c.path(0, 0, W, hh, dotsD(W, hh, 2.6 * u, 0.12 * u), withAlpha(on, 0.12), 'Dot grid');
  c.circle(W - 14 * u, 8 * u, 16 * u, withAlpha(pal.accent, 0.25), 'Glow');
  const M = 7 * u;
  c.text(`${k.brand ?? ''} · ${k.kicker ?? ''}`.toUpperCase(), { x: M, y: 6 * u, w: W - 2 * M, size: 1.45 * u, role: 'label', name: 'Issue', color: readable(pal.accent, dark, 4.6), maxLines: 1 });
  c.fitStack((s) => [
    c.text(k.head ?? '', { x: M, y: 0, w: W * 0.75, size: 4.6 * u * s, role: 'head', name: 'Lead headline', color: on, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.7, size: 1.9 * u, name: 'Lead summary', color: on, maxLines: 3 }) : null,
  ], { y0: 10 * u, y1: hh - 5 * u, gap: () => 1.6 * u, anchor: 'middle' });
  let y = hh + 5 * u;
  const st = (k.stats ?? []).slice(0, 3);
  if (st.length) {
    const sw = (W - 2 * M - (st.length - 1) * 3 * u) / st.length;
    st.forEach((s, i) => {
      const x = M + i * (sw + 3 * u);
      c.rect(x, y, sw, 11.5 * u, withAlpha(pal.accent, 0.1), 'Stat card', { radius: 1.2 * u });
      c.text(s.v, { x: x + 2.4 * u, y: y + 1.6 * u, w: sw - 4.8 * u, size: 3.6 * u, role: 'num', name: 'Stat value', color: acc, maxLines: 1 });
      c.text(s.l, { x: x + 2.4 * u, y: y + 6.8 * u, w: sw - 4.8 * u, size: 1.45 * u, name: 'Stat label', color: pp2.ink, maxLines: 2 });
    });
    y += 15 * u;
  }
  c.text(k.labels?.updatesTitle ?? 'What’s new', { x: M, y, w: W * 0.5, size: 2.6 * u, role: 'head', name: 'Section title', color: pp2.ink, maxLines: 1 });
  y += 5 * u;
  const items = (k.items ?? []).slice(0, 4);
  const tagCols = [pal.accent, pal.accent2, mix(pal.accent, '#000000', 0.2), mix(pal.accent2, '#000000', 0.2)];
  const avail = H - 25 * u - y;
  const ch = Math.min(avail / items.length - 2 * u, 18 * u);
  items.forEach((s, i) => {
    const [a, b, tg] = P(s);
    const yy = y + i * (ch + 2 * u);
    c.rect(M, yy, W - 2 * M, ch, '#ffffff', 'Update card', { radius: 1.2 * u, stroke: { c: withAlpha(pp2.ink, 0.12), w: 0.12 * u } });
    c.rect(M, yy, 0.8 * u, ch, tagCols[i % 4]!, 'Update edge', { radius: 0.4 * u });
    const tcol = tagCols[i % 4]!;
    const tt = c.text((tg ?? 'New').toUpperCase(), { x: W - M - 21 * u, y: yy + 2.4 * u, w: 18 * u, size: 1.3 * u, role: 'label', name: 'Tag', color: onColor(tcol), maxLines: 1 });
    c.hug(tt, 2);
    const tagBg = c.rect(tt.x - 1 * u, tt.y - 0.4 * u, tt.w + 2 * u, tt.h + 0.8 * u, tcol, 'Tag chip', { radius: 0.5 * u });
    c.front(tt);
    tt.x = Math.round((W - M - 3 * u - tt.w) * 100) / 100; tagBg.x = Math.round((tt.x - 1 * u) * 100) / 100;
    const h = c.text(a ?? '', { x: M + 3 * u, y: yy + 2 * u, w: W - 2 * M - 28 * u, size: 1.9 * u, role: 'head', name: 'Update title', color: pp2.ink, maxLines: 1 });
    if (b) c.text(b, { x: M + 3 * u, y: h.y + h.h + 0.5 * u, w: W - 2 * M - 6 * u, size: 1.5 * u, name: 'Update text', color: pp2.muted, maxLines: 2 });
  });
  const ty = H - 22 * u;
  c.rect(M, ty, W - 2 * M, 16 * u, dark, 'Tip box', { radius: 1.6 * u });
  c.icon('lucide:lightbulb', M + 3 * u, ty + 3 * u, 4 * u, pal.accent, 'Tip icon');
  c.text(k.quote ? (k.author ?? 'Tip of the month') : 'Tip of the month', { x: M + 9 * u, y: ty + 3 * u, w: W - 2 * M - 12 * u, size: 1.45 * u, role: 'label', name: 'Tip label', color: readable(pal.accent, dark, 4.6), maxLines: 1 });
  c.text(k.quote ?? '', { x: M + 9 * u, y: ty + 6.4 * u, w: W - 2 * M - 12 * u, size: 1.75 * u, name: 'Tip text', color: on, maxLines: 3 });
}

/** Community newsletter: classic serif nameplate with rules, three columns of stories, photo, boxed notices. */
export function w4cNlCommunity(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? '#fbf8f1' : pal.bg;
  c.bg(bg);
  const pp2 = pal.dark ? paper(pal) : pal;
  const acc = readable(pal.dark ? pal.bg : pal.accent, bg);
  const M = 6 * u;
  c.rect(M, 6 * u, W - 2 * M, 0.4 * u, pp2.ink, 'Top rule');
  c.text(k.brand ?? '', { x: M, y: 8 * u, w: W - 2 * M, size: 6.4 * u, role: 'head', name: 'Nameplate', color: pp2.ink, align: 'center', maxLines: 1 });
  c.rect(M, 17.8 * u, W - 2 * M, 0.12 * u, pp2.ink, 'Rule');
  c.text(k.kicker ?? '', { x: M, y: 18.6 * u, w: W - 2 * M, size: 1.45 * u, role: 'label', name: 'Issue', color: pp2.muted, align: 'center', maxLines: 1 });
  c.rect(M, 21.6 * u, W - 2 * M, 0.12 * u, pp2.ink, 'Rule');
  const top = 25 * u, g = 3 * u, cw = (W - 2 * M - 2 * g) / 3;
  // lead spans two columns
  const lw = 2 * cw + g;
  const hd = c.text(k.head ?? '', { x: M, y: top, w: lw, size: 3.6 * u, role: 'head', name: 'Lead headline', color: pp2.ink, maxLines: 3 });
  const ph = c.photo(M, hd.y + hd.h + 1.6 * u, lw, 24 * u, 'none', undefined, {}, k.labels?.photo);
  const by = ph.y + ph.h + 1.6 * u;
  const body = (k.body ?? '').split('\n\n');
  const half = Math.ceil(body.length / 2);
  [body.slice(0, half).join('\n\n'), body.slice(half).join('\n\n')].forEach((t, i) => c.text(t, { x: M + i * (cw + g), y: by, w: cw, size: 1.55 * u, name: 'Lead text', color: pp2.ink, lineH: 1.5, maxH: 40 * u }));
  // right column: stories
  const rx = M + 2 * (cw + g);
  c.rect(rx - g / 2, top, 0.1 * u, H - top - 8 * u, withAlpha(pp2.ink, 0.3), 'Column rule');
  let y = top;
  for (const s of (k.items ?? []).slice(0, 3)) {
    const g2 = story(c, s, rx, y, cw, pp2.ink, pp2.muted, acc, { size: 2, maxH: 22 * u });
    y = bottom(g2) + 2 * u;
    c.rect(rx, y, cw, 0.1 * u, withAlpha(pp2.ink, 0.3), 'Story rule');
    y += 2 * u;
  }
  // bottom: notices box (dates)
  const ds = dates(k);
  const nbY = Math.max(y, H * 0.72);
  if (ds.length) {
    const bx = M, bw = lw;
    const boxY = H - 8 * u - 26 * u;
    c.rect(bx, boxY, bw, 26 * u, withAlpha(pal.dark ? pal.bg : pal.accent, 0.08), 'Notice box', { stroke: { c: acc, w: 0.15 * u } });
    c.text(k.labels?.datesTitle ?? 'Diary dates', { x: bx + 2.5 * u, y: boxY + 2 * u, w: bw - 5 * u, size: 2 * u, role: 'head', name: 'Box title', color: acc, maxLines: 1 });
    ds.slice(0, 6).forEach(([d, e], i) => {
      const x = bx + 2.5 * u + (i % 2) * (bw / 2), yy = boxY + 6.5 * u + Math.floor(i / 2) * 6 * u;
      c.text(d ?? '', { x, y: yy, w: 11 * u, size: 1.5 * u, role: 'head', name: 'Date', color: pp2.ink, maxLines: 1 });
      c.text(e ?? '', { x: x + 11 * u, y: yy, w: bw / 2 - 15 * u, size: 1.5 * u, name: 'Event', color: pp2.muted, maxLines: 2 });
    });
  }
  if (k.quote && Math.max(nbY, y) + 20 * u < H - 8 * u) {
    const qy = Math.max(nbY, y);
    c.text(`“${k.quote}”`, { x: rx, y: qy, w: cw, size: 2.2 * u, role: 'head', italic: true, name: 'Pull quote', color: acc, maxLines: 6 });
  }
  c.rect(M, H - 6 * u, W - 2 * M, 0.12 * u, pp2.ink, 'Bottom rule');
  c.text([k.web, k.email, k.phone].filter(Boolean).join('  ·  '), { x: M, y: H - 5 * u, w: W - 2 * M, size: 1.35 * u, name: 'Footer', color: pp2.muted, align: 'center', maxLines: 1 });
}
