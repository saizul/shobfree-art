/** W4-K price lists (A4 + square) for salons, barbers, groomers, car washes, cleaners, photographers, tutors. Original compositions. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

const sqr = (c: Ctx) => c.H < c.W * 1.15;

function head(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, align: 'left' | 'center', ink: string, muted: string, acc: string, big = 1) {
  const { u } = c;
  const sq = sqr(c);
  return K.lines(c, x, w, y0, y1, [
    { s: k.brand, size: (sq ? 2.6 : 2.1) * u, role: 'label', color: acc, lines: 1, name: 'Brand' },
    { s: k.head, size: (sq ? 7.4 : 7.6) * u * big, role: 'head', color: ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (sq ? 2.7 : 2.4) * u, color: muted, lines: 2, name: 'Subheading' },
  ], { align, anchor: 'middle', gap: 1.2 * u });
}

/* 10. Size chart: table with icon column headers (labels.cols "Small|Medium|Large"), zebra rows. items: "Service|p1|p2|p3" */
export function k4PriceChart(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 6 * u;
  c.bg(pal.bg);
  c.path(W * 0.62, -W * 0.08, W * 0.5, W * 0.5, K.circ(W * 0.25, W * 0.25, W * 0.25), pal.deco, 'Corner disc');
  const hb = head(c, k, M, W * 0.66, M, M + (sq ? 22 : 22) * u, 'left', pal.ink, pal.muted, pal.accent);
  const cols = K.lab(k, 'cols', 'Small|Medium|Large').split('|');
  const rows = K.rowsOf(k);
  const foot = k.note || k.phone || k.web ? (sq ? 9 : 8) * u : 0;
  const top = hb.bottom + 4 * u, bottom = H - M - foot;
  const nameW = (W - 2 * M) * (cols.length > 3 ? 0.34 : 0.4), colW = (W - 2 * M - nameW) / cols.length;
  const hh = (sq ? 13 : 12) * u;
  c.rect(M, top, W - 2 * M, hh, pal.accent, 'Table header', { radius: 2 * u });
  cols.forEach((t, i) => {
    const x = M + nameW + i * colW;
    const is = (sq ? 4.6 : 4.2) * u;
    c.icon(k.icons?.[i] ?? k.icon ?? 'lucide:paw-print', x + colW / 2 - is / 2 * (0.7 + i * 0.15), top + 1.6 * u + (is - is * (0.7 + i * 0.15)), is * (0.7 + i * 0.15), pal.onAccent, 'Column icon');
    c.text(t, { x: x + 0.5 * u, y: top + hh - (sq ? 5 : 4.6) * u, w: colW - 1 * u, size: (sq ? 2.4 : 2) * u, role: 'label', name: 'Column', color: pal.onAccent, align: 'center', maxLines: 1 });
  });
  K.vc(c.text(K.lab(k, 'corner', 'Service'), { x: M + 2 * u, y: 0, w: nameW - 3 * u, size: (sq ? 2.4 : 2) * u, role: 'label', name: 'Corner label', color: pal.onAccent, maxLines: 1 }), top + hh / 2);
  const rh = Math.min((bottom - top - hh - 1 * u) / rows.length, (sq ? 11 : 15) * u);
  const fs = sq ? 3 * u : Math.min(4 * u, rh * 0.3);
  rows.forEach(([name, ...ps], r) => {
    const y = top + hh + 1 * u + r * rh;
    if (r % 2 === 0) c.rect(M, y, W - 2 * M, rh, pal.dark ? pal.surface : pal.bg2, 'Row band', { radius: 1.4 * u });
    const [n, note] = K.parts((name ?? '').replace(' / ', '|'));
    K.lines(c, M + 2 * u, nameW - 3 * u, y, y + rh, [
      { s: n, size: fs, role: 'head', color: pal.ink, lines: 1, name: 'Service' },
      { s: note, size: fs * 0.7, color: pal.muted, lines: 1, name: 'Service note' },
    ], { anchor: 'middle', gap: 0.2 * u });
    ps.forEach((p, i) => K.vc(c.text(p, { x: M + nameW + i * colW, y: 0, w: colW, size: fs, role: 'num', name: 'Price', color: pal.ink, align: 'center', maxLines: 1 }), y + rh / 2));
  });
  if (foot) {
    const fy = H - M - foot + 2.4 * u;
    if (k.note) K.tx(c, k.note, M, fy, W - 2 * M, (sq ? 2.2 : 1.8) * u, pal.muted, { lines: 1, name: 'Note', align: 'center' });
    K.details(c, k, { x0: M, x1: W - M, y: fy + (k.note ? (sq ? 3.6 : 3) * u : 1 * u), size: (sq ? 2.2 : 1.8) * u, color: pal.ink, iconColor: pal.accent, max: 3 });
  }
}

/* 11. Service tiles: grid of cards with icon discs, name, duration and a price chip. items: "Name|price|duration" */
export function k4PriceCards(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 6 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  const hb = head(c, k, M, W - 2 * M, M, M + (sq ? 22 : 24) * u, 'center', pal.ink, pal.muted, pal.accent);
  const rows = K.rowsOf(k);
  const cols = sq ? 3 : rows.length > 8 ? 3 : 2;
  const nR = Math.ceil(rows.length / cols);
  const foot = k.cta || k.phone || k.web ? (sq ? 10 : 9) * u : 0;
  const y0 = hb.bottom + 4 * u, y1 = H - M - foot;
  const gap = 2.6 * u;
  const cw = (W - 2 * M - (cols - 1) * gap) / cols, ch = (y1 - y0 - (nR - 1) * gap) / nR;
  rows.forEach(([name, price, dur], i) => {
    const x = M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Service card', { radius: 2.4 * u, shadow: K.soft(c, 0.08, 0.4, 1.2) });
    const ds = Math.min(ch * 0.34, cw * 0.32, (sq ? 10 : 9) * u);
    const tint = i % 2 ? K.mix(pal.accent2, pal.surface, 0.45) : K.mix(pal.accent, pal.surface, 0.82);
    c.circle(x + cw / 2, y + 1.8 * u + ds / 2, ds / 2, tint, 'Icon disc');
    c.icon(k.icons?.[i] ?? k.icon ?? 'lucide:sparkles', x + cw / 2 - ds * 0.28, y + 1.8 * u + ds * 0.22, ds * 0.56, K.ink(c, tint), 'Service icon');
    K.lines(c, x + 1.6 * u, cw - 3.2 * u, y + 2.6 * u + ds, y + ch - 1.6 * u, [
      { s: name, size: (sq ? 2.8 : 2.8) * u, role: 'head', color: pal.ink, lines: 2, name: 'Service' },
      { s: dur, size: (sq ? 2.2 : 1.8) * u, color: pal.muted, lines: 1, name: 'Duration' },
      { s: price, size: (sq ? 3.2 : 3.2) * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
    ], { align: 'center', anchor: 'middle', gap: 0.5 * u });
  });
  if (foot) {
    const fy = H - M - foot + 2 * u;
    if (k.cta) {
      const p = pill(c, k.cta, { x: M, y: fy, size: (sq ? 2.4 : 2) * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' });
      K.details(c, k, { x0: p[0].x + p[0].w + 3 * u, x1: W - M, y: fy + p[0].h / 2 - (sq ? 1.3 : 1.1) * u, size: (sq ? 2.2 : 1.8) * u, color: pal.ink, iconColor: pal.accent, center: false, max: 2 });
    } else K.details(c, k, { x0: M, x1: W - M, y: fy, size: (sq ? 2.2 : 1.8) * u, color: pal.ink, iconColor: pal.accent });
  }
}

/* 12. Barber board: pole-stripe column on the left, rows as bars with price blocks. items: "Name|price|note" */
export function k4PriceBarber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const sw = (sq ? 9 : 8) * u;
  c.bg(pal.bg);
  c.rect(0, 0, sw, H, pal.surface, 'Pole base');
  c.path(0, 0, sw, H, K.poleD(sw, H, sw * 1.6), pal.accent, 'Pole stripes');
  c.rect(sw, 0, 0.6 * u, H, pal.accent2, 'Pole edge');
  const M = sw + 6 * u, R = W - 6 * u;
  c.icon(k.icon ?? 'lucide:scissors', R - (sq ? 9 : 8) * u, 6 * u, (sq ? 9 : 8) * u, pal.accent, 'Corner icon');
  const hb = head(c, k, M, R - M - 12 * u, 5 * u, (sq ? 27 : 24) * u, 'left', pal.ink, pal.muted, pal.accent);
  const rows = K.rowsOf(k);
  const foot = k.time || k.phone || k.place ? (sq ? 9 : 7) * u : 0;
  const y0 = hb.bottom + 3 * u, y1 = H - 5 * u - foot;
  const gap = 1.4 * u;
  const rh = Math.min((y1 - y0 - (rows.length - 1) * gap) / rows.length, (sq ? 12 : 10) * u);
  const ty = y0 + (y1 - y0 - (rows.length * rh + (rows.length - 1) * gap)) / 2;
  const pw = (sq ? 18 : 16) * u;
  rows.forEach(([name, price, note], i) => {
    const y = ty + i * (rh + gap);
    c.rect(M, y, R - M, rh, pal.dark ? pal.surface : pal.bg2, 'Service bar', { radius: 0.8 * u });
    c.rect(R - pw, y, pw, rh, i % 2 ? pal.accent2 : pal.accent, 'Price block', { radius: 0.8 * u });
    K.lines(c, M + 2.4 * u, R - pw - M - 4 * u, y, y + rh, [
      { s: name, size: (sq ? 3.4 : 3) * u, role: 'head', color: pal.ink, lines: 1, name: 'Service' },
      { s: note, size: (sq ? 2.2 : 1.8) * u, color: pal.muted, lines: 1, name: 'Service note' },
    ], { anchor: 'middle', gap: 0.2 * u });
    const bgc = i % 2 ? pal.accent2 : pal.accent;
    K.vc(c.text(price ?? '', { x: R - pw, y: 0, w: pw, size: (sq ? 3.6 : 3.2) * u, role: 'num', name: 'Price', color: K.ink(c, bgc), align: 'center', maxLines: 1 }), y + rh / 2);
  });
  if (foot) K.details(c, k, { x0: M, x1: R, y: H - 5 * u - foot + 3 * u, size: (sq ? 2.3 : 1.9) * u, color: pal.ink, iconColor: pal.accent, center: false });
}

/* 13. Package bands: stacked horizontal packages, price block left, features in two columns with ticks. items: "# Name|price|tagline" then features */
export function k4PricePackages(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 6 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, (sq ? 30 : 26) * u, pal.bg2, 'Header band');
  const hb = head(c, k, M, W - 2 * M, M - 1 * u, (sq ? 27 : 24) * u, 'center', pal.ink, pal.muted, pal.accent);
  void hb;
  const pk: { name: string; price: string; tag: string; f: string[] }[] = [];
  for (const it of k.items ?? []) { if (it.startsWith('#')) { const [n, p, t] = K.parts(it.slice(1)); pk.push({ name: n ?? '', price: p ?? '', tag: t ?? '', f: [] }); } else pk[pk.length - 1]?.f.push(it); }
  const foot = k.note || k.phone || k.web ? (sq ? 8 : 7) * u : 0;
  const y0 = (sq ? 33 : 29) * u, y1 = H - M - foot;
  const gap = 2.6 * u, bh = (y1 - y0 - (pk.length - 1) * gap) / pk.length;
  const hi = Number(K.lab(k, 'best', '1'));
  pk.forEach((p, i) => {
    const y = y0 + i * (bh + gap);
    const best = i === hi;
    c.rect(M, y, W - 2 * M, bh, pal.surface, 'Package band', { radius: 2 * u, shadow: K.soft(c, best ? 0.18 : 0.08, 0.5, 1.6), ...(best ? { stroke: { c: pal.accent, w: 0.5 * u } } : {}) });
    const lw = (W - 2 * M) * 0.34;
    const lb = best ? pal.accent : pal.dark ? pal.bg2 : K.mix(pal.accent, pal.surface, 0.88);
    c.rect(M, y, lw, bh, lb, 'Price block', { radius: 2 * u });
    const fg = K.ink(c, lb);
    K.lines(c, M + 1.6 * u, lw - 3.2 * u, y + 1.2 * u, y + bh - 1.2 * u, [
      { s: p.name, size: (sq ? 2.4 : 2.2) * u, role: 'label', color: fg, lines: 1, name: 'Package' },
      { s: p.price, size: (sq ? 6 : 6) * u, role: 'num', color: fg, lines: 1, name: 'Price' },
      { s: p.tag, size: (sq ? 2.1 : 1.8) * u, color: fg, lines: 2, name: 'Tagline' },
    ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
    if (best) pill(c, K.lab(k, 'bestLabel', 'Most popular'), { x: W - M - 2 * u, y: y + 1.6 * u, size: (sq ? 1.9 : 1.6) * u, bg: pal.accent2, color: K.ink(c, pal.accent2), anchor: 'right', name: 'Badge' });
    const fx = M + lw + 3 * u, fw = W - M - 2 * u - fx;
    const half = Math.ceil(p.f.length / 2), colW = fw / 2;
    const top = y + (best ? (sq ? 6.4 : 5.6) * u : 1.6 * u);
    c.fitStack((s) => {
      const out: Obj[] = [];
      p.f.forEach((f, j) => {
        const cx = fx + (j >= half ? colW : 0), ry = (j % half) * (sq ? 4.6 : 5.6) * u * s;
        out.push(c.icon('lucide:circle-check', cx, ry + 0.2 * u, (sq ? 2.6 : 3) * u * s, pal.accent, 'Tick'));
        out.push(c.text(f, { x: cx + (sq ? 3.6 : 4.4) * u, y: ry, w: colW - (sq ? 4.4 : 5.4) * u, size: (sq ? 2.3 : 2.8) * u * s, name: 'Feature', color: pal.ink, maxLines: 1 }));
      });
      return [out];
    }, { y0: top, y1: y + bh - 1.6 * u, gap: () => 0, anchor: 'middle' });
  });
  if (foot) {
    const fy = H - M - foot + 2 * u;
    if (k.note) K.tx(c, k.note, M, fy, W - 2 * M, (sq ? 2.2 : 1.8) * u, pal.muted, { lines: 1, name: 'Note', align: 'center' });
    else K.details(c, k, { x0: M, x1: W - M, y: fy, size: (sq ? 2.2 : 1.8) * u, color: pal.ink, iconColor: pal.accent });
  }
}

/* 14. How-it-works + rates: three connected step discs, rate list in two columns, CTA band. labels.steps "Book|We clean|Relax"; items like sectionList */
export function k4PriceSteps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = sqr(c);
  const M = 6 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H * 0.4, K.bubblesD(W, H * 0.4, c.r, 9), K.withAlpha(pal.accent, 0.12), 'Bubbles');
  const hb = head(c, k, M, W - 2 * M, M, M + (sq ? 20 : 20) * u, 'center', pal.ink, pal.muted, pal.accent);
  const steps = K.lab(k, 'steps', 'Book online|We do the work|You relax').split('|');
  const sy = hb.bottom + (sq ? 4 : 5) * u, ds = (sq ? 11 : 11) * u;
  const sx = (i: number) => M + (W - 2 * M) * ((i + 0.5) / steps.length);
  c.path(sx(0), sy + ds / 2 - 0.3 * u, sx(steps.length - 1) - sx(0), 0.6 * u, K.dashLineD(sx(steps.length - 1) - sx(0), 0.6 * u, 1.6 * u, 1.2 * u), pal.accent, 'Step connector');
  steps.forEach((s, i) => {
    c.circle(sx(i), sy + ds / 2, ds / 2, i === 1 ? pal.accent : pal.surface, 'Step disc', { stroke: { c: pal.accent, w: 0.5 * u } });
    const ic = k.icons?.[i] ?? ['lucide:calendar-check', 'lucide:sparkles', 'lucide:sofa'][i] ?? 'lucide:check';
    c.icon(ic, sx(i) - ds * 0.27, sy + ds * 0.23, ds * 0.54, i === 1 ? pal.onAccent : pal.accent, 'Step icon');
    c.text(s, { x: sx(i) - (W - 2 * M) / steps.length / 2 + 1 * u, y: sy + ds + 1.4 * u, w: (W - 2 * M) / steps.length - 2 * u, size: (sq ? 2.4 : 2.2) * u, role: 'head', name: 'Step', color: pal.ink, align: 'center', maxLines: 2 });
  });
  const ly = sy + ds + (sq ? 9 : 9) * u;
  const ctaH = k.cta || k.phone ? (sq ? 12 : 10) * u : 0;
  c.rect(M, ly, W - 2 * M, H - M - ctaH - ly - 2 * u, pal.surface, 'Rates card', { radius: 2.4 * u });
  K.sectionList(c, k, M + 4 * u, W - 2 * M - 8 * u, ly + 3 * u, H - M - ctaH - 5 * u, { size: (sq ? 3.4 : 4) * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, cols: 2, colGap: 6 * u, dots: pal.deco, anchor: 'middle', rowGap: 1 });
  if (ctaH) {
    const y = H - M - ctaH;
    c.rect(M, y, W - 2 * M, ctaH, pal.accent, 'CTA band', { radius: 2.4 * u });
    const t = K.tx(c, k.cta, M + 3 * u, 0, (W - 2 * M) * 0.5, (sq ? 3.2 : 2.8) * u, pal.onAccent, { role: 'head', lines: 2, name: 'Call to action' });
    if (t) K.vc(t, y + ctaH / 2);
    if (k.phone) K.vc(c.text(k.phone, { x: W / 2, y: 0, w: W / 2 - M - 3 * u, size: (sq ? 3.6 : 3.2) * u, role: 'num', name: 'Phone', color: pal.onAccent, align: 'right', maxLines: 1 }), y + ctaH / 2);
  }
}
