/**
 * W4-C newspapers (tabloid 11 x 17 in, u = 33 px) and magazine covers (A4). Fictional news only.
 * Copy: brand (nameplate), kicker (edition line), date, price, head, sub, body (lead story, paragraphs split by \n\n),
 * labels.photo / caption / markets ("Name|Value|Change;..."), items ("Section|Headline|Text"), quote/author, note (index).
 */
import type { ImageObj, Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { barcode } from '../art.ts';
import { P, bottom, hatchD, mix, onColor, readable, vc, withAlpha, lin } from './w4c-kit.ts';

/** Photo slot with optional filters (grayscale / sepia) when a real photo is used. */
function photoF(c: Ctx, x: number, y: number, w: number, h: number, hint: string | undefined, f?: ImageObj['filters'], frame = 'none'): Obj {
  const o = c.photo(x, y, w, h, frame, undefined, {}, hint);
  if (o.type === 'image' && f) (o as ImageObj).filters = f;
  return o;
}
/** Split text into n roughly equal word chunks (column flow). */
function chunks(text: string, n: number): string[] {
  const words = text.replace(/\n\n/g, ' ¶ ').split(/\s+/).filter(Boolean);
  const per = Math.ceil(words.length / n);
  return Array.from({ length: n }, (_, i) => words.slice(i * per, (i + 1) * per).join(' ').replace(/ ?¶ ?/g, '\n').replace(/^\n|\n$/g, '')).filter(Boolean);
}
/** Body text in columns between x0..x1 starting at y with max height. Returns bottom. */
function columns(c: Ctx, text: string, x: number, y: number, w: number, n: number, gap: number, maxH: number, size: number, ink: string, rule?: string): number {
  const cw = (w - (n - 1) * gap) / n;
  let b = y;
  chunks(text, n).forEach((t, i) => {
    const o = c.text(t, { x: x + i * (cw + gap), y, w: cw, size, name: 'Article text', color: ink, align: 'justify', lineH: 1.42, maxH });
    b = Math.max(b, o.y + o.h);
    if (rule && i) c.rect(x + i * (cw + gap) - gap / 2, y, Math.max(1, size * 0.05), maxH, rule, 'Column rule');
  });
  return b;
}
function story(c: Ctx, s: string, x: number, y: number, w: number, o: { ink: string; muted: string; acc: string; head: number; body: number; maxH: number; cols?: number; italicKicker?: boolean }): Obj[] {
  const [sec, hd, tx] = P(s);
  const out: Obj[] = [];
  let yy = y;
  if (sec) { const k = c.text(sec.toUpperCase(), { x, y: yy, w, size: o.body * 0.85, role: 'label', name: 'Section', color: o.acc, maxLines: 1 }); out.push(k); yy = k.y + k.h + o.body * 0.4; }
  const h = c.text(hd ?? '', { x, y: yy, w, size: o.head, role: 'head', name: 'Headline', color: o.ink, maxLines: 4 });
  out.push(h);
  yy = h.y + h.h + o.body * 0.6;
  if (tx) {
    const rest = o.maxH - (yy - y);
    if (rest > o.body * 3) {
      const n = o.cols ?? 1, g = o.body * 1.4, cw = (w - (n - 1) * g) / n;
      chunks(tx, n).forEach((t, i) => out.push(c.text(t, { x: x + i * (cw + g), y: yy, w: cw, size: o.body, name: 'Article text', color: o.ink, align: 'justify', lineH: 1.42, maxH: rest })));
    }
  }
  return out;
}

/* ================= newspapers ================= */

/** Classic broadsheet front page: serif nameplate, edition rules, lead across 4 columns with photo, side stories, index box. */
export function w4cNpBroadsheet(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const paperC = pal.dark ? '#f6f3ec' : mix(pal.bg, '#ffffff', 0.5);
  c.bg(paperC);
  const ink = '#141414', muted = '#3d3d3d', acc = readable(pal.dark ? pal.bg : pal.accent, paperC);
  const M = 5 * u, BW = W - 2 * M;
  const body = 1.35 * u;
  c.text(k.brand ?? '', { x: M, y: 4 * u, w: BW, size: 11 * u, role: 'head', name: 'Nameplate', color: ink, align: 'center', maxLines: 1 });
  const ry = 18.2 * u;
  c.rect(M, ry, BW, 0.35 * u, ink, 'Rule thick');
  c.text(k.kicker ?? '', { x: M, y: ry + 0.9 * u, w: BW * 0.33, size: body, role: 'label', name: 'Edition', color: muted, maxLines: 1 });
  c.text(k.date ?? '', { x: M + BW * 0.33, y: ry + 0.9 * u, w: BW * 0.34, size: body, role: 'label', name: 'Date', color: muted, align: 'center', maxLines: 1 });
  c.text(k.price ?? '', { x: M + BW * 0.67, y: ry + 0.9 * u, w: BW * 0.33, size: body, role: 'label', name: 'Price', color: muted, align: 'right', maxLines: 1 });
  c.rect(M, ry + 3.2 * u, BW, 0.12 * u, ink, 'Rule thin');
  const top = ry + 5 * u;
  const g = 1.6 * u, colW = (BW - 4 * g) / 5;
  const lw = 4 * colW + 3 * g, rx = M + lw + g;
  // lead
  const hd = c.text(k.head ?? '', { x: M, y: top, w: lw, size: 6.6 * u, role: 'head', name: 'Lead headline', color: ink, maxLines: 3 });
  const sb = k.sub ? c.text(k.sub, { x: M, y: hd.y + hd.h + 1 * u, w: lw, size: 2.2 * u, name: 'Standfirst', color: muted, maxLines: 3 }) : hd;
  const py = sb.y + sb.h + 1.6 * u;
  const pw = 2 * colW + g, ph = 46 * u;
  photoF(c, M, py, lw, ph, k.labels?.photo, { grayscale: true });
  const cap = c.text(k.labels?.caption ?? '', { x: M, y: py + ph + 0.6 * u, w: lw, size: body * 0.95, name: 'Caption', color: muted, maxLines: 2, italic: true });
  const by = cap.y + cap.h + 1.4 * u;
  const leadH = H * 0.78 - by;
  columns(c, k.body ?? '', M, by, lw, 3, g, leadH, body, ink, withAlpha(ink, 0.3));
  void pw;
  // right column stories
  c.rect(rx - g / 2, top, 0.08 * u, H * 0.78 - top, withAlpha(ink, 0.4), 'Column rule');
  const its = k.items ?? [];
  let y = top;
  const sideH = (H * 0.78 - top) / 2 - 2 * u;
  for (const s of its.slice(0, 2)) {
    const st = story(c, s, rx, y, colW, { ink, muted, acc, head: 2.6 * u, body, maxH: sideH });
    y = bottom(st) + 1.6 * u;
    c.rect(rx, y, colW, 0.1 * u, withAlpha(ink, 0.4), 'Story rule');
    y += 1.6 * u;
  }
  // bottom band: three stories + index box
  const yb = H * 0.78 + 1.6 * u;
  c.rect(M, yb - 1 * u, BW, 0.3 * u, ink, 'Rule thick');
  const bw3 = (BW - 3 * g - colW) / 3;
  its.slice(2, 5).forEach((s, i) => {
    const x = M + i * (bw3 + g);
    if (i) c.rect(x - g / 2, yb, 0.08 * u, H - 5 * u - yb, withAlpha(ink, 0.4), 'Column rule');
    story(c, s, x, yb + 0.8 * u, bw3, { ink, muted, acc, head: 2.4 * u, body, maxH: H - 6 * u - yb });
  });
  const ix = M + 3 * (bw3 + g);
  c.rect(ix, yb + 0.8 * u, colW, H - 6 * u - yb, withAlpha(acc, 0.08), 'Index box', { stroke: { c: ink, w: 0.1 * u } });
  c.text('INSIDE', { x: ix + 1.2 * u, y: yb + 2 * u, w: colW - 2.4 * u, size: 1.6 * u, role: 'head', name: 'Index title', color: acc, maxLines: 1 });
  c.text(k.note ?? '', { x: ix + 1.2 * u, y: yb + 5 * u, w: colW - 2.4 * u, size: body, name: 'Index', color: ink, lineH: 1.6, maxH: H - 13 * u - yb });
}

/** Tabloid front: red nameplate box, giant headline, photo with overlapping caption box, teaser strip. */
export function w4cNpTabloid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const red = pal.dark ? pal.bg : pal.accent, onR = onColor(red);
  const ink = '#111111';
  const M = 4 * u;
  c.rect(M, M, W * 0.58, 15 * u, red, 'Nameplate box');
  vc(c.text(k.brand ?? '', { x: M + 2 * u, y: 0, w: W * 0.58 - 4 * u, size: 10 * u, role: 'head', name: 'Nameplate', color: onR, maxLines: 1 }), M + 7.5 * u);
  c.fitStack(() => [
    c.text(k.date ?? '', { x: W * 0.64, y: 0, w: W * 0.36 - M, size: 1.6 * u, role: 'label', name: 'Date', color: ink, align: 'right', maxLines: 1 }),
    c.text(k.kicker ?? '', { x: W * 0.64, y: 0, w: W * 0.36 - M, size: 1.3 * u, name: 'Edition', color: '#444444', align: 'right', maxLines: 2 }),
    c.text(k.price ?? '', { x: W * 0.64, y: 0, w: W * 0.36 - M, size: 2.6 * u, role: 'head', name: 'Price', color: readable(red, '#ffffff'), align: 'right', maxLines: 1 }),
  ], { y0: M, y1: M + 15 * u, gap: () => 0.6 * u, anchor: 'middle' });
  // teaser strip
  const ts = (k.items ?? []).slice(0, 3);
  const ty = M + 17 * u, tw = (W - 2 * M - 2 * 1.2 * u) / 3;
  ts.forEach((s, i) => {
    const [sec, hd] = P(s);
    const x = M + i * (tw + 1.2 * u);
    const col = i === 1 ? mix(red, '#000000', 0.35) : i === 2 ? '#1c1c1c' : mix(red, '#000000', 0.12);
    c.rect(x, ty, tw, 9 * u, col, 'Teaser box');
    c.text((sec ?? '').toUpperCase(), { x: x + 1.4 * u, y: ty + 1.2 * u, w: tw - 2.8 * u, size: 1.2 * u, role: 'label', name: 'Teaser section', color: onColor(col), maxLines: 1 });
    c.text(hd ?? '', { x: x + 1.4 * u, y: ty + 3.2 * u, w: tw - 2.8 * u, size: 1.9 * u, role: 'head', name: 'Teaser', color: onColor(col), maxLines: 2 });
  });
  const hy = ty + 11 * u;
  const hd = c.text((k.head ?? '').toUpperCase(), { x: M, y: hy, w: W - 2 * M, size: 13 * u, role: 'head', name: 'Headline', color: ink, maxLines: 3, lineH: 0.95 });
  const sb = k.sub ? c.text(k.sub, { x: M, y: hd.y + hd.h + 1.2 * u, w: W - 2 * M, size: 2.8 * u, role: 'head', name: 'Subhead', color: readable(red, '#ffffff'), maxLines: 2 }) : hd;
  const py = sb.y + sb.h + 2 * u, ph = H * 0.87 - py;
  photoF(c, M, py, W - 2 * M, ph, k.labels?.photo);
  if (k.labels?.caption) {
    const cb = c.text(k.labels.caption, { x: M + 3 * u, y: 0, w: W * 0.5, size: 1.5 * u, name: 'Caption', color: '#ffffff', maxLines: 3 });
    cb.y = py + ph - cb.h - 3 * u;
    const box = c.rect(M + 1.6 * u, cb.y - 1.2 * u, cb.w + 2.8 * u, cb.h + 2.4 * u, withAlpha('#000000', 0.78), 'Caption box');
    c.drop(box); c.page.objects.splice(c.page.objects.indexOf(cb), 0, box);
  }
  const by = H * 0.87 + 2 * u;
  c.rect(M, by - 1 * u, W - 2 * M, 0.3 * u, ink, 'Rule');
  columns(c, k.body ?? '', M, by, W - 2 * M, 4, 1.6 * u, H - 3 * u - by, 1.3 * u, ink, withAlpha(ink, 0.3));
}

/** Vintage front page: sepia paper, ornate double rules, many short stories in 6 columns, sepia photo. */
export function w4cNpVintage(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const paperC = '#efe4cf';
  c.bg(lin(180, paperC, '#e6d7bb'));
  const ink = '#2a2016', muted = '#4a3b2b';
  const M = 5 * u, BW = W - 2 * M;
  c.rect(M, 3.5 * u, BW, 0.25 * u, ink, 'Top rule');
  c.rect(M, 4.3 * u, BW, 0.08 * u, ink, 'Top rule fine');
  c.text(k.brand ?? '', { x: M, y: 5.5 * u, w: BW, size: 10 * u, role: 'head', name: 'Nameplate', color: ink, align: 'center', maxLines: 1 });
  const ry = 17.5 * u;
  c.rect(M, ry, BW, 0.08 * u, ink, 'Rule fine');
  c.rect(M, ry + 0.5 * u, BW, 0.25 * u, ink, 'Rule');
  c.text([k.kicker, k.date, k.price].filter(Boolean).join('   ·   '), { x: M, y: ry + 1.4 * u, w: BW, size: 1.3 * u, role: 'label', name: 'Edition line', color: muted, align: 'center', maxLines: 1 });
  c.rect(M, ry + 4 * u, BW, 0.25 * u, ink, 'Rule');
  c.rect(M, ry + 4.6 * u, BW, 0.08 * u, ink, 'Rule fine');
  const top = ry + 6.5 * u;
  const hd = c.text((k.head ?? '').toUpperCase(), { x: M, y: top, w: BW, size: 6 * u, role: 'head', name: 'Headline', color: ink, align: 'center', maxLines: 2 });
  const sb = k.sub ? c.text(k.sub, { x: M + 10 * u, y: hd.y + hd.h + 0.8 * u, w: BW - 20 * u, size: 2 * u, name: 'Deck', color: muted, align: 'center', italic: true, maxLines: 2 }) : hd;
  const y0 = sb.y + sb.h + 2 * u;
  c.rect(W / 2 - 15 * u, y0 - 1 * u, 30 * u, 0.12 * u, ink, 'Ornament rule');
  const g = 1.4 * u, n = 6, cw = (BW - (n - 1) * g) / n;
  // photo across columns 2-5
  const px = M + 1 * (cw + g), pw = 4 * cw + 3 * g, ph = 42 * u;
  photoF(c, px, y0 + 1 * u, pw, ph, k.labels?.photo, { sepia: true, contrast: 0.1 }, 'none');
  c.rect(px, y0 + 1 * u, pw, ph, { t: 'none' }, 'Photo frame', { stroke: { c: ink, w: 0.15 * u } });
  const cap = c.text(k.labels?.caption ?? '', { x: px, y: y0 + ph + 1.6 * u, w: pw, size: 1.1 * u, name: 'Caption', color: muted, align: 'center', italic: true, maxLines: 2 });
  const body = 1.3 * u;
  // lead text: column 1 (beside photo) and columns 2-5 below photo, col 6 for stories
  const below = cap.y + cap.h + 1.4 * u;
  columns(c, k.body ?? '', M, y0 + 1 * u, cw, 1, g, H * 0.72 - y0, body, ink);
  const first = (k.items ?? [])[0];
  if (first) story(c, first, px, below, pw, { ink, muted, acc: muted, head: 2.8 * u, body, maxH: H * 0.72 - below, cols: 4 });
  c.rect(M + cw + g / 2, y0, 0.08 * u, H * 0.72 - y0, withAlpha(ink, 0.5), 'Column rule');
  const rx = M + 5 * (cw + g);
  c.rect(rx - g / 2, y0, 0.08 * u, H - 5 * u - y0, withAlpha(ink, 0.5), 'Column rule');
  let y = y0 + 1 * u;
  for (const s of (k.items ?? []).slice(1, 3)) {
    const st = story(c, s, rx, y, cw, { ink, muted, acc: muted, head: 2 * u, body, maxH: (H * 0.72 - y0) / 2 - 2 * u });
    y = bottom(st) + 1.4 * u;
    c.rect(rx + cw * 0.3, y, cw * 0.4, 0.08 * u, ink, 'Story rule');
    y += 1.4 * u;
  }
  const yb = H * 0.72 + 1 * u;
  c.rect(M, yb - 0.6 * u, rx - g - M, 0.25 * u, ink, 'Rule');
  const its = (k.items ?? []).slice(3, 7);
  const bw = (rx - g - M - (its.length - 1) * g) / Math.max(its.length, 1);
  its.forEach((s, i) => {
    const x = M + i * (bw + g);
    if (i) c.rect(x - g / 2, yb, 0.08 * u, H - 5 * u - yb, withAlpha(ink, 0.5), 'Column rule');
    story(c, s, x, yb + 0.6 * u, bw, { ink, muted, acc: muted, head: 2.1 * u, body, maxH: H - 6 * u - yb });
  });
  if (k.quote) {
    const q = c.text(`“${k.quote}”`, { x: rx, y: Math.max(y, yb), w: cw, size: 1.9 * u, role: 'head', name: 'Pull quote', color: ink, italic: true, align: 'center', maxLines: 8 });
    if (k.author) c.text(`— ${k.author}`, { x: rx, y: q.y + q.h + 0.6 * u, w: cw, size: 1.1 * u, name: 'Quote author', color: muted, align: 'center', maxLines: 2 });
  }
  c.rect(M, H - 3.5 * u, BW, 0.25 * u, ink, 'Bottom rule');
}

/** Student / community paper: bold coloured nameplate band, lead with photo, story grid in rounded boxes, events strip. */
export function w4cNpSchool(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = pal.dark ? pal.bg : pal.accent, on = onColor(band);
  const ink = '#16181d', muted = '#4a4f57', acc = readable(pal.accent, '#ffffff');
  const M = 4 * u, BW = W - 2 * M;
  c.rect(0, 0, W, 17 * u, band, 'Nameplate band');
  c.path(W * 0.7, 0, W * 0.3, 17 * u, hatchD(W * 0.3, 17 * u, 1.6 * u, 0.4 * u), withAlpha(on, 0.12), 'Band hatch');
  if (k.icon) c.icon(k.icon, W - M - 11 * u, 3 * u, 11 * u, on, 'Nameplate icon');
  c.text(k.brand ?? '', { x: M, y: 2.5 * u, w: W * 0.8, size: 9 * u, role: 'head', name: 'Nameplate', color: on, maxLines: 1 });
  c.text([k.kicker, k.date, k.price].filter(Boolean).join('  ·  '), { x: M, y: 13 * u, w: W * 0.8, size: 1.4 * u, role: 'label', name: 'Edition', color: on, maxLines: 1 });
  const top = 20 * u;
  const lw = BW * 0.62, rx = M + lw + 2 * u, rw = BW - lw - 2 * u;
  const hd = c.text(k.head ?? '', { x: M, y: top, w: lw, size: 5 * u, role: 'head', name: 'Lead headline', color: ink, maxLines: 3 });
  photoF(c, M, hd.y + hd.h + 1.4 * u, lw, 40 * u, k.labels?.photo, undefined, 'rounded');
  const cap = c.text(k.labels?.caption ?? '', { x: M, y: hd.y + hd.h + 42 * u, w: lw, size: 1.1 * u, name: 'Caption', color: muted, italic: true, maxLines: 2 });
  const by = cap.y + cap.h + 1.2 * u;
  columns(c, k.body ?? '', M, by, lw, 3, 1.4 * u, H * 0.8 - by, 1.35 * u, ink);
  // side: "In brief" box
  const brief = c.rect(rx, top, rw, H * 0.8 - top, withAlpha(band, 0.08), 'Brief box', { radius: 1.2 * u });
  c.text(k.labels?.briefTitle ?? 'In brief', { x: rx + 1.6 * u, y: top + 1.6 * u, w: rw - 3.2 * u, size: 2.6 * u, role: 'head', name: 'Box title', color: acc, maxLines: 1 });
  let y = top + 6 * u;
  for (const s of (k.items ?? []).slice(0, 3)) {
    const st = story(c, s, rx + 1.6 * u, y, rw - 3.2 * u, { ink, muted, acc, head: 1.9 * u, body: 1.3 * u, maxH: (H * 0.8 - top - 8 * u) / 3 - 1.6 * u });
    y = bottom(st) + 2 * u;
  }
  brief.h = Math.round((Math.max(y, cap.y + cap.h) - top) * 100) / 100;
  // bottom row
  const yb = H * 0.8 + 2 * u;
  const its = (k.items ?? []).slice(3, 6);
  const bw = (BW - (its.length - 1) * 1.6 * u) / Math.max(its.length, 1);
  its.forEach((s, i) => {
    const x = M + i * (bw + 1.6 * u);
    const box = c.rect(x, yb, bw, H - 4 * u - yb, '#ffffff', 'Story box', { radius: 1.2 * u, stroke: { c: withAlpha(band, 0.5), w: 0.15 * u } });
    c.rect(x, yb, bw, 0.8 * u, [pal.accent, pal.accent2, mix(pal.accent, '#000000', 0.25)][i % 3]!, 'Story tab', { radius: 0.4 * u });
    const st = story(c, s, x + 1.4 * u, yb + 2 * u, bw - 2.8 * u, { ink, muted, acc, head: 2.1 * u, body: 1.3 * u, maxH: H - 7 * u - yb });
    box.h = Math.round((bottom(st) + 2 * u - yb) * 100) / 100;
  });
}

/** Business paper: salmon paper, nameplate, market ticker table, lead with chart-like bars, columns. */
export function w4cNpBusiness(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const paperC = '#fbeee4';
  c.bg(paperC);
  const ink = '#1a1410', muted = '#4b3f36', acc = readable(pal.accent, paperC);
  const M = 5 * u, BW = W - 2 * M;
  c.text(k.brand ?? '', { x: M, y: 4 * u, w: BW * 0.7, size: 9 * u, role: 'head', name: 'Nameplate', color: ink, maxLines: 1 });
  c.fitStack(() => [
    c.text(k.date ?? '', { x: M + BW * 0.7, y: 0, w: BW * 0.3, size: 1.4 * u, role: 'label', name: 'Date', color: ink, align: 'right', maxLines: 1 }),
    c.text(k.price ?? '', { x: M + BW * 0.7, y: 0, w: BW * 0.3, size: 1.4 * u, name: 'Price', color: muted, align: 'right', maxLines: 1 }),
  ], { y0: 4 * u, y1: 14 * u, gap: () => 0.6 * u, anchor: 'middle' });
  c.rect(M, 15.5 * u, BW, 0.3 * u, ink, 'Rule');
  // markets strip
  const mk = (k.labels?.markets ?? '').split(';').map(P).filter((r) => r[0]);
  const mw = BW / Math.max(mk.length, 1);
  mk.forEach(([n, v, ch], i) => {
    const x = M + i * mw;
    const up = (ch ?? '').startsWith('+');
    c.text(n ?? '', { x: x + 0.6 * u, y: 16.6 * u, w: mw - 1.2 * u, size: 1.1 * u, role: 'label', name: 'Market', color: muted, maxLines: 1 });
    c.text(v ?? '', { x: x + 0.6 * u, y: 18.4 * u, w: mw * 0.55, size: 1.6 * u, role: 'head', name: 'Market value', color: ink, maxLines: 1 });
    c.text(`${up ? '▲' : '▼'} ${ch}`, { x: x + mw * 0.5, y: 18.6 * u, w: mw * 0.5 - 0.8 * u, size: 1.25 * u, name: 'Market change', color: up ? '#0a6b36' : '#a61b1b', align: 'right', maxLines: 1 });
    if (i) c.rect(x, 16.6 * u, 0.06 * u, 3.8 * u, withAlpha(ink, 0.3), 'Market rule');
  });
  c.rect(M, 21.5 * u, BW, 0.12 * u, ink, 'Rule');
  const top = 24 * u, g = 1.6 * u;
  const lw = BW * 0.66, rx = M + lw + g * 1.5, rw = BW - lw - g * 1.5;
  const hd = c.text(k.head ?? '', { x: M, y: top, w: lw, size: 5.6 * u, role: 'head', name: 'Lead headline', color: ink, maxLines: 3 });
  const sb = k.sub ? c.text(k.sub, { x: M, y: hd.y + hd.h + 1 * u, w: lw, size: 2 * u, name: 'Standfirst', color: muted, maxLines: 3 }) : hd;
  const py = sb.y + sb.h + 1.6 * u;
  photoF(c, M, py, lw, 42 * u, k.labels?.photo, { saturation: -0.3 });
  const cap = c.text(k.labels?.caption ?? '', { x: M, y: py + 42.6 * u, w: lw, size: 1.05 * u, name: 'Caption', color: muted, maxLines: 2, italic: true });
  const by = cap.y + cap.h + 1.4 * u;
  columns(c, k.body ?? '', M, by, lw, 3, g, H * 0.78 - by, 1.3 * u, ink, withAlpha(ink, 0.3));
  c.rect(rx - g * 0.75, top, 0.08 * u, H - 5 * u - top, withAlpha(ink, 0.4), 'Column rule');
  let y = top;
  // chart box
  if (k.stats?.length) {
    c.text(k.labels?.chartTitle ?? 'By the numbers', { x: rx, y, w: rw, size: 1.6 * u, role: 'head', name: 'Chart title', color: acc, maxLines: 1 });
    y += 3 * u;
    const max = Math.max(...k.stats.map((s) => Number(s.v.replace(/[^\d.]/g, '')) || 1));
    for (const s of k.stats.slice(0, 5)) {
      const v = Number(s.v.replace(/[^\d.]/g, '')) || 0;
      c.text(s.l, { x: rx, y, w: rw * 0.6, size: 1.1 * u, name: 'Chart label', color: ink, maxLines: 1 });
      c.text(s.v, { x: rx + rw * 0.6, y, w: rw * 0.4, size: 1.1 * u, role: 'head', name: 'Chart value', color: ink, align: 'right', maxLines: 1 });
      c.rect(rx, y + 1.9 * u, rw, 0.9 * u, withAlpha(ink, 0.1), 'Bar track');
      c.rect(rx, y + 1.9 * u, (rw * v) / max, 0.9 * u, pal.dark ? pal.bg : pal.accent, 'Bar');
      y += 4.4 * u;
    }
    c.text('Sample data', { x: rx, y, w: rw, size: 1 * u, name: 'Chart note', color: muted, maxLines: 1, italic: true });
    y += 3.4 * u;
    c.rect(rx, y, rw, 0.12 * u, ink, 'Rule');
    y += 1.6 * u;
  }
  for (const s of (k.items ?? []).slice(0, 2)) {
    const st = story(c, s, rx, y, rw, { ink, muted, acc, head: 2.2 * u, body: 1.3 * u, maxH: (H * 0.78 - y) / 1.6 });
    y = bottom(st) + 1.6 * u;
    c.rect(rx, y, rw, 0.1 * u, withAlpha(ink, 0.4), 'Story rule');
    y += 1.6 * u;
  }
  const yb = H * 0.78 + 1.4 * u;
  c.rect(M, yb - 0.8 * u, lw, 0.3 * u, ink, 'Rule');
  const its = (k.items ?? []).slice(2, 4);
  const bw = (lw - g) / 2;
  its.forEach((s, i) => story(c, s, M + i * (bw + g), yb + 0.6 * u, bw, { ink, muted, acc, head: 2.2 * u, body: 1.3 * u, maxH: H - 6 * u - yb, cols: 2 }));
  if (k.quote) c.text(`“${k.quote}”${k.author ? `\n— ${k.author}` : ''}`, { x: rx, y: Math.max(y, yb), w: rw, size: 1.7 * u, role: 'head', name: 'Pull quote', color: acc, maxLines: 7 });
}

/* ================= magazine covers (A4) ================= */

/** Full-bleed photo cover: huge masthead, cover lines on the left, main line at the bottom, barcode. */
export function w4cMagCover(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#1a1a1a');
  const ok = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (!ok) c.rect(0, 0, W, H, lin(160, pal.accent, mix(pal.accent, '#000000', 0.5)), 'Cover fallback');
  c.rect(0, 0, W, H * 0.3, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0.6) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Top shade');
  c.rect(0, 0, W * 0.62, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha('#000000', 0.86) }, { o: 0.6, c: withAlpha('#000000', 0.72) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Side shade');
  c.rect(0, H * 0.58, W, H * 0.42, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 0.5, c: withAlpha('#000000', 0.7) }, { o: 1, c: withAlpha('#000000', 0.88) }] }, 'Bottom shade');
  const M = 6 * u;
  const mast = c.text(k.brand ?? '', { x: M, y: 4 * u, w: W - 2 * M, size: 20 * u, role: 'head', name: 'Masthead', color: '#ffffff', maxLines: 1, lineH: 0.95 });
  c.text([k.kicker, k.date, k.price].filter(Boolean).join('   '), { x: M, y: mast.y + mast.h + 0.6 * u, w: W - 2 * M, size: 1.6 * u, role: 'label', name: 'Issue line', color: '#ffffff', maxLines: 1 });
  let y = mast.y + mast.h + 8 * u;
  const accL = '#ffffff';
  for (const s of (k.items ?? []).slice(0, 4)) {
    const [a, b] = P(s);
    c.rect(M, y - 1.2 * u, 6 * u, 0.5 * u, pal.accent2, 'Cover line mark');
    const t1 = c.text(a ?? '', { x: M, y, w: W * 0.42, size: 3.2 * u, role: 'head', name: 'Cover line', color: accL, maxLines: 2 });
    const t2 = b ? c.text(b, { x: M, y: t1.y + t1.h + 0.4 * u, w: W * 0.4, size: 1.8 * u, name: 'Cover line detail', color: '#ffffff', maxLines: 3 }) : t1;
    y = t2.y + t2.h + 3.4 * u;
  }
  c.fitStack((s) => [
    k.sub ? c.text(k.sub.toUpperCase(), { x: M, y: 0, w: W * 0.7, size: 2 * u, role: 'label', name: 'Main kicker', color: accL, maxLines: 1 }) : null,
    c.text(k.head ?? '', { x: M, y: 0, w: W * 0.82, size: 9 * u * s, role: 'head', name: 'Main cover line', color: '#ffffff', maxLines: 3 }),
    k.body ? c.text(k.body, { x: M, y: 0, w: W * 0.6, size: 2 * u, name: 'Main detail', color: '#ffffff', maxLines: 3 }) : null,
  ], { y0: Math.max(y, H * 0.6), y1: H - 8 * u, gap: () => 1.4 * u, anchor: 'bottom' });
  const bw = 14 * u, bh = 8 * u;
  c.rect(W - M - bw - 1 * u, H - 5 * u - bh - 1 * u, bw + 2 * u, bh + 2 * u, '#ffffff', 'Barcode box');
  c.path(W - M - bw, H - 5 * u - bh, bw, bh * 0.8, barcode(bw, bh * 0.8, c.r), '#111111', 'Barcode');
}

/** Minimal editorial cover: colour field, centred masthead, framed photo, one headline + three lines. */
export function w4cMagMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const ink = pal.ink, acc = readable(pal.accent, bg, 3);
  const M = 7 * u;
  c.text(k.brand ?? '', { x: M, y: 6 * u, w: W - 2 * M, size: 13 * u, role: 'head', name: 'Masthead', color: ink, align: 'center', maxLines: 1, lineH: 1 });
  c.rect(M, 21.5 * u, W - 2 * M, 0.15 * u, ink, 'Rule');
  c.text(k.kicker ?? '', { x: M, y: 22.5 * u, w: W * 0.5, size: 1.5 * u, role: 'label', name: 'Issue', color: ink, maxLines: 1 });
  c.text([k.date, k.price].filter(Boolean).join('  ·  '), { x: W * 0.5, y: 22.5 * u, w: W * 0.5 - M, size: 1.5 * u, role: 'label', name: 'Date', color: ink, align: 'right', maxLines: 1 });
  const fw = W * 0.62, fh = H * 0.44, fx = (W - fw) / 2, fy = 30 * u;
  c.rect(fx - 1.6 * u, fy - 1.6 * u, fw + 3.2 * u, fh + 3.2 * u, pal.surface, 'Photo mat', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  photoF(c, fx, fy, fw, fh, k.labels?.photo);
  const y0 = fy + fh + 6 * u;
  c.fitStack((s) => [
    k.sub ? c.text(k.sub.toUpperCase(), { x: M, y: 0, w: W - 2 * M, size: 1.7 * u, role: 'label', name: 'Kicker', color: acc, align: 'center', maxLines: 1 }) : null,
    c.text(k.head ?? '', { x: M + 4 * u, y: 0, w: W - 2 * M - 8 * u, size: 5.4 * u * s, role: 'head', name: 'Main cover line', color: ink, align: 'center', maxLines: 2 }),
  ], { y0, y1: H - 22 * u, gap: () => 1.4 * u, anchor: 'top' });
  const its = (k.items ?? []).slice(0, 3);
  const cw = (W - 2 * M) / Math.max(its.length, 1);
  c.rect(M, H - 19 * u, W - 2 * M, 0.12 * u, ink, 'Rule');
  its.forEach((s, i) => {
    const [a, b] = P(s);
    const x = M + i * cw;
    c.text(a ?? '', { x: x + 1 * u, y: H - 17 * u, w: cw - 2 * u, size: 2 * u, role: 'head', name: 'Cover line', color: ink, align: 'center', maxLines: 2 });
    if (b) c.text(b, { x: x + 1 * u, y: H - 11.5 * u, w: cw - 2 * u, size: 1.4 * u, name: 'Cover line detail', color: pal.muted, align: 'center', maxLines: 3 });
  });
}
