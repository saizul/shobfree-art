/**
 * W4-C infographics (1080 x 2700, u = 10.8 px, min text 24 px ≈ 2.2 u). Six compositions:
 * zigzag steps, stats dashboard, vertical timeline, versus comparison, numbered list, pyramid.
 * Copy: kicker, head, sub, items ("icon|Title|Text" / "Year|Title|Text"), stats, labels.chart / labels.donut
 * ("Label|value;..."), labels.source, labels.verdict, brand, web.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { P, bars, bottom, donut, dotsD, hbars, mix, onColor, pp, readable, thick, vc, withAlpha, type Pt } from './w4c-kit.ts';

const T = 2.5; // body text (u)
const iconOf = (s: string | undefined) => (s && s.includes(':') ? s : s ? `lucide:${s}` : 'lucide:circle-check');
const pairs = (s: string | undefined) => (s ?? '').split(';').map(P).filter((r) => r[0]).map(([l, v, sv]) => ({ l: l ?? '', v: Number(v), s: sv || v }));

interface I { bg: string; ink: string; muted: string; acc: string; fill: string; on: string; card: string }
function ink(c: Ctx): I {
  const p = c.pal;
  const bg = p.bg;
  return { bg, ink: p.ink, muted: p.muted, acc: readable(p.accent, bg, 3.2), fill: p.accent, on: p.onAccent, card: p.dark ? p.surface : '#ffffff' };
}
/** Header block (kicker, title, sub) on a coloured band; returns bottom y. */
function header(c: Ctx, k: Copy, I: I, style: 'band' | 'plain' | 'split' = 'band'): number {
  const { W, u, pal } = c;
  const M = 7 * u;
  if (style === 'band') {
    const h = 62 * u;
    c.rect(0, 0, W, h, lin(160, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Header band');
    c.path(W * 0.55, -10 * u, W * 0.6, W * 0.6, dotsD(W * 0.6, W * 0.6, 4 * u, 0.6 * u), withAlpha(pal.onAccent, 0.18), 'Header dots');
    c.path(0, h - 6 * u, W, 6 * u, pp([[0, 6 * u], [W, 0], [W, 6 * u]]), I.bg, 'Header slope');
    c.fitStack((s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head ?? '', { x: M, y: 0, w: W - 2 * M, size: 8 * u * s, role: 'head', name: 'Title', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3 * u, name: 'Subtitle', color: pal.onAccent, maxLines: 3 }) : null,
    ], { y0: 7 * u, y1: h - 9 * u, gap: () => 2 * u, anchor: 'middle' });
    return h + 4 * u;
  }
  if (style === 'split') {
    c.rect(M, 8 * u, 2 * u, 34 * u, I.fill, 'Title bar');
    const r = c.fitStack((s) => [
      k.kicker ? c.text(k.kicker, { x: M + 6 * u, y: 0, w: W - 2 * M - 6 * u, size: 2.6 * u, role: 'label', name: 'Kicker', color: I.acc, maxLines: 1 }) : null,
      c.text(k.head ?? '', { x: M + 6 * u, y: 0, w: W - 2 * M - 6 * u, size: 7.6 * u * s, role: 'head', name: 'Title', color: I.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M + 6 * u, y: 0, w: W - 2 * M - 6 * u, size: 3 * u, name: 'Subtitle', color: I.muted, maxLines: 3 }) : null,
    ], { y0: 8 * u, y1: 50 * u, gap: () => 2 * u, anchor: 'top' });
    return r.bottom + 6 * u;
  }
  const r = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Kicker', color: I.acc, maxLines: 1, align: 'center' }) : null,
    c.text(k.head ?? '', { x: M, y: 0, w: W - 2 * M, size: 8 * u * s, role: 'head', name: 'Title', color: I.ink, maxLines: 3, align: 'center' }),
    k.sub ? c.text(k.sub, { x: M + 4 * u, y: 0, w: W - 2 * M - 8 * u, size: 3 * u, name: 'Subtitle', color: I.muted, maxLines: 3, align: 'center' }) : null,
  ], { y0: 9 * u, y1: 56 * u, gap: () => 2 * u, anchor: 'top' });
  c.rect(c.W / 2 - 8 * u, r.bottom + 3 * u, 16 * u, 0.8 * u, I.fill, 'Title rule');
  return r.bottom + 8 * u;
}
/** Footer: source line + brand/web; returns its top y. */
function footer(c: Ctx, k: Copy, I: I): number {
  const { W, H, u } = c;
  const y = H - 15 * u;
  c.rect(7 * u, y, W - 14 * u, 0.2 * u, withAlpha(I.ink, 0.2), 'Footer rule');
  if (k.labels?.source) c.text(k.labels.source, { x: 7 * u, y: y + 2 * u, w: W - 14 * u, size: 2.2 * u, name: 'Source', color: I.muted, maxLines: 1 });
  c.text([k.brand, k.web].filter(Boolean).join('  ·  '), { x: 7 * u, y: H - 8 * u, w: W - 14 * u, size: 2.3 * u, role: 'label', name: 'Brand', color: I.ink, maxLines: 2 });
  return y;
}
/** Distribute groups to fill [y0, y1] evenly. */
function distribute(groups: Obj[][], y0: number, y1: number) {
  const hs = groups.map((g) => bottom(g) - Math.min(...g.map((o) => o.y)));
  const total = hs.reduce((a, b) => a + b, 0);
  const gap = Math.max(0, (y1 - y0 - total) / Math.max(groups.length, 1));
  let y = y0 + gap / 2;
  groups.forEach((g, i) => { const top = Math.min(...g.map((o) => o.y)); for (const o of g) o.y = Math.round((o.y + y - top) * 100) / 100; y += hs[i]! + gap; });
}

/** Zigzag steps: numbered discs joined by a winding path, text alternating left / right. */
export function w4cIgSteps(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(I.bg);
  const top = header(c, k, I, 'band');
  const fy = footer(c, k, I);
  const items = (k.items ?? []).slice(0, 7);
  const n = items.length, step = (fy - top - 6 * u) / n;
  const pts: Pt[] = items.map((_, i) => [i % 2 ? W * 0.72 : W * 0.28, top + step * (i + 0.5)]);
  c.path(0, 0, W, c.H, thick(pts, 1.2 * u), withAlpha(pal.accent, 0.3), 'Route');
  items.forEach((it, i) => {
    const [ic, a, b] = P(it);
    const [cx, cy] = pts[i]!;
    const R = 9 * u;
    const col = i % 2 ? pal.accent2 : pal.accent;
    c.circle(cx, cy, R + 1.2 * u, I.bg, 'Disc ring');
    c.circle(cx, cy, R, col, 'Step disc');
    c.icon(iconOf(ic), cx - R * 0.5, cy - R * 0.5, R, onColor(col), 'Step icon');
    c.circle(cx + R * 0.75, cy - R * 0.75, 3.2 * u, I.ink, 'Number badge');
    vc(c.text(String(i + 1), { x: cx + R * 0.75 - 3 * u, y: 0, w: 6 * u, size: 2.6 * u, role: 'head', name: 'Step number', color: I.bg, align: 'center', maxLines: 1 }), cy - R * 0.75);
    const left = i % 2 === 1;
    const tx = left ? 7 * u : W * 0.28 + R + 4 * u, tw = left ? W * 0.72 - R - 11 * u : W - tx - 7 * u;
    const al = left ? 'right' : 'left';
    const t1 = c.text(a ?? '', { x: tx, y: 0, w: tw, size: 3.6 * u, role: 'head', name: 'Step title', color: I.ink, maxLines: 2, align: al });
    const t2 = b ? c.text(b, { x: tx, y: 0, w: tw, size: T * u, name: 'Step text', color: I.muted, maxLines: 4, align: al }) : null;
    const h = t1.h + (t2 ? t2.h + 1 * u : 0);
    t1.y = cy - h / 2; if (t2) t2.y = t1.y + t1.h + 1 * u;
  });
}

/** Stats dashboard: header, 2x2 stat tiles with icons, donut with legend, bar chart, footnote. */
export function w4cIgStats(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(I.bg);
  const top = header(c, k, I, 'plain');
  const fy = footer(c, k, I);
  const M = 7 * u, g = 3 * u;
  const groups: Obj[][] = [];
  const st = (k.stats ?? []).slice(0, 4);
  if (st.length) {
    const tw = (W - 2 * M - g) / 2, th = 30 * u;
    const g1: Obj[] = [];
    st.forEach((s, i) => {
      const x = M + (i % 2) * (tw + g), y = top + Math.floor(i / 2) * (th + g);
      const hi = i === 0;
      g1.push(c.rect(x, y, tw, th, hi ? I.fill : I.card, 'Stat tile', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.6 * u, blur: 2 * u } }));
      const icn = (k.icons ?? [])[i];
      if (icn) g1.push(c.icon(icn, x + tw - 11 * u, y + 4 * u, 7 * u, hi ? I.on : I.acc, 'Stat icon'));
      g1.push(c.text(s.v, { x: x + 4 * u, y: y + 7 * u, w: tw - 8 * u, size: 9 * u, role: 'num', name: 'Stat value', color: hi ? I.on : I.acc, maxLines: 1 }));
      g1.push(c.text(s.l, { x: x + 4 * u, y: y + 19 * u, w: tw - 8 * u, size: T * u, name: 'Stat label', color: hi ? I.on : (pal.dark ? pal.ink : I.ink), maxLines: 3 }));
    });
    groups.push(g1);
  }
  const dn = pairs(k.labels?.donut);
  if (dn.length) {
    const cols = [pal.accent, pal.accent2, mix(pal.accent, I.bg, 0.5), mix(pal.accent2, '#000000', 0.25), mix(pal.accent, '#000000', 0.35)];
    const s = 46 * u, g2: Obj[] = [];
    g2.push(c.text(k.labels?.donutTitle ?? 'Breakdown', { x: M, y: 0, w: W - 2 * M, size: 4 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 }));
    const y0 = 7 * u;
    g2.push(...donut(c, M + s / 2, y0 + s / 2, s, 9 * u, dn.map((d) => d.v), cols));
    const tot = dn.reduce((a, d) => a + d.v, 0);
    g2.push(vc(c.text(k.labels?.donutCenter ?? `${Math.round((dn[0]!.v / tot) * 100)}%`, { x: M + 8 * u, y: 0, w: s - 16 * u, size: 6 * u, role: 'num', name: 'Donut centre', color: I.ink, align: 'center', maxLines: 1 }), y0 + s / 2));
    let ly = y0 + 2 * u;
    dn.forEach((d, i) => {
      g2.push(c.rect(M + s + 6 * u, ly + 0.6 * u, 3 * u, 3 * u, cols[i % cols.length]!, 'Legend swatch', { radius: 0.6 * u }));
      const t = c.text(`${d.l} — ${d.s}`, { x: M + s + 11 * u, y: ly, w: W - M - (M + s + 11 * u), size: T * u, name: 'Legend', color: I.ink, maxLines: 2 });
      g2.push(t);
      ly = t.y + t.h + 2 * u;
    });
    groups.push(g2);
  }
  const ch = pairs(k.labels?.chart);
  if (ch.length) {
    const g3: Obj[] = [];
    g3.push(c.text(k.labels?.chartTitle ?? 'Trend', { x: M, y: 0, w: W - 2 * M, size: 4 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 }));
    g3.push(...bars(c, M, 7 * u, W - 2 * M, 44 * u, ch, { col: withAlpha(I.acc, 0.45), hi: I.acc, hiIndex: ch.length - 1, ink: I.ink, muted: I.muted, grid: withAlpha(I.ink, 0.1), size: T * u }));
    groups.push(g3);
  }
  // stack groups from top with relative y (each group built at y=0 based)
  let y = top + (st.length ? 0 : 0);
  const placed: Obj[][] = [];
  groups.forEach((gp, i) => {
    const t0 = Math.min(...gp.map((o) => o.y));
    const dy = i === 0 && st.length ? 0 : y - t0;
    for (const o of gp) o.y = Math.round((o.y + dy) * 100) / 100;
    y = bottom(gp) + 8 * u;
    placed.push(gp);
  });
  const rest = placed.slice(st.length ? 1 : 0);
  if (rest.length) distribute(rest, st.length ? bottom(placed[0]!) + 4 * u : top, fy - 2 * u);
}

/** Vertical timeline: centre spine, year bubbles, cards alternating sides. */
export function w4cIgTimeline(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(lin(180, I.bg, pal.bg2));
  const top = header(c, k, I, 'plain');
  const fy = footer(c, k, I);
  const items = (k.items ?? []).slice(0, 8);
  const n = items.length, step = (fy - top - 4 * u) / n;
  c.rect(W / 2 - 0.5 * u, top, 1 * u, fy - top - 4 * u, withAlpha(pal.accent, 0.35), 'Spine');
  items.forEach((it, i) => {
    const [yr, a, b] = P(it);
    const cy = top + step * (i + 0.5);
    const left = i % 2 === 0;
    const cw = W / 2 - 14 * u, cx = left ? 7 * u : W / 2 + 7 * u;
    const t1 = c.text(a ?? '', { x: cx + 3 * u, y: 0, w: cw - 6 * u, size: 3.3 * u, role: 'head', name: 'Event title', color: I.ink, maxLines: 2 });
    const t2 = b ? c.text(b, { x: cx + 3 * u, y: 0, w: cw - 6 * u, size: T * u, name: 'Event text', color: pal.dark ? pal.muted : I.muted, maxLines: 4 }) : null;
    const h = t1.h + (t2 ? t2.h + 1 * u : 0) + 6 * u;
    const ch = Math.min(h, step - 3 * u);
    const card = c.rect(cx, cy - ch / 2, cw, ch, I.card, 'Event card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.6 * u, blur: 2 * u } });
    c.drop(card); c.page.objects.splice(c.page.objects.indexOf(t1), 0, card);
    t1.y = cy - ch / 2 + 3 * u; if (t2) t2.y = t1.y + t1.h + 1 * u;
    c.path(left ? cx + cw : W / 2 + 4.5 * u, cy - 1.5 * u, 2.5 * u, 3 * u, left ? pp([[0, 0], [2.5 * u, 1.5 * u], [0, 3 * u]]) : pp([[2.5 * u, 0], [0, 1.5 * u], [2.5 * u, 3 * u]]), I.card, 'Card pointer');
    const col = i % 2 ? pal.accent2 : pal.accent;
    c.circle(W / 2, cy, 5.5 * u, col, 'Year bubble', { stroke: { c: I.bg, w: 0.8 * u } });
    vc(c.text(yr ?? '', { x: W / 2 - 5 * u, y: 0, w: 10 * u, size: 2.4 * u, role: 'num', name: 'Year', color: onColor(col), align: 'center', maxLines: 1 }), cy);
  });
}

/** Versus comparison: two coloured column heads with icons, rows of paired facts, verdict box. */
export function w4cIgCompare(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(I.bg);
  const top = header(c, k, I, 'split');
  const fy = footer(c, k, I);
  const M = 7 * u, g = 3 * u, cw = (W - 2 * M - g) / 2;
  const [la, lb] = P(k.labels?.sides ?? 'A|B');
  const [ia, ib] = k.icons ?? [];
  const cols = [pal.accent, pal.accent2];
  [la, lb].forEach((t, i) => {
    const x = M + i * (cw + g);
    c.rect(x, top, cw, 26 * u, cols[i]!, 'Side head', { radius: 3 * u });
    const ic = [ia, ib][i];
    if (ic) c.icon(ic, x + cw / 2 - 5 * u, top + 3 * u, 10 * u, onColor(cols[i]!), 'Side icon');
    c.text(t ?? '', { x: x + 2 * u, y: top + 15 * u, w: cw - 4 * u, size: 4.4 * u, role: 'head', name: 'Side title', color: onColor(cols[i]!), align: 'center', maxLines: 1 });
  });
  c.circle(W / 2, top + 13 * u, 6 * u, I.ink, 'VS disc', { stroke: { c: I.bg, w: 0.8 * u } });
  vc(c.text('VS', { x: W / 2 - 5 * u, y: 0, w: 10 * u, size: 3.4 * u, role: 'head', name: 'VS', color: I.bg, align: 'center', maxLines: 1 }), top + 13 * u);
  const rows = (k.items ?? []).slice(0, 7).map(P);
  const verdict = k.labels?.verdict;
  const y0 = top + 30 * u, y1 = fy - (verdict ? 26 * u : 4 * u);
  const rh = (y1 - y0) / Math.max(rows.length, 1);
  rows.forEach(([topic, a, b], i) => {
    const y = y0 + i * rh;
    if (i % 2 === 0) c.rect(M, y, W - 2 * M, rh - 1 * u, withAlpha(pal.accent, pal.dark ? 0.12 : 0.07), 'Row stripe', { radius: 2 * u });
    vc(c.text((topic ?? '').toUpperCase(), { x: M, y: 0, w: W - 2 * M, size: 2.3 * u, role: 'label', name: 'Row topic', color: I.muted, align: 'center', maxLines: 1 }), y + 3 * u);
    const mid = y + 6 * u + (rh - 7 * u) / 2;
    vc(c.text(a ?? '', { x: M + 3 * u, y: 0, w: cw - 6 * u, size: 3.3 * u, role: 'head', name: 'Left value', color: I.ink, align: 'center', maxLines: 3 }), mid);
    vc(c.text(b ?? '', { x: M + cw + g + 3 * u, y: 0, w: cw - 6 * u, size: 3.3 * u, role: 'head', name: 'Right value', color: I.ink, align: 'center', maxLines: 3 }), mid);
  });
  if (verdict) {
    const vy = fy - 22 * u;
    c.rect(M, vy, W - 2 * M, 18 * u, I.ink, 'Verdict box', { radius: 3 * u });
    c.icon('lucide:lightbulb', M + 4 * u, vy + 5 * u, 8 * u, pal.accent, 'Verdict icon');
    vc(c.text(verdict, { x: M + 15 * u, y: 0, w: W - 2 * M - 19 * u, size: 2.9 * u, name: 'Verdict', color: I.bg, maxLines: 4 }), vy + 9 * u);
  }
}

/** Numbered list: big outlined numbers, icon discs, title + text on alternating tinted rows. */
export function w4cIgList(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(I.bg);
  const top = header(c, k, I, 'band');
  const fy = footer(c, k, I);
  const M = 7 * u;
  const items = (k.items ?? []).slice(0, 8);
  const rh = (fy - top - 4 * u) / items.length;
  items.forEach((it, i) => {
    const [ic, a, b] = P(it);
    const y = top + i * rh;
    if (i % 2 === 0) c.rect(0, y, W, rh, withAlpha(pal.accent, pal.dark ? 0.12 : 0.07), 'Row band');
    const cy = y + rh / 2;
    const num = c.text(String(i + 1).padStart(2, '0'), { x: M, y: 0, w: 16 * u, size: 10 * u, role: 'num', name: 'Number', color: I.acc, maxLines: 1, lineH: 1 });
    vc(num, cy);
    c.circle(M + 24 * u, cy, 6.5 * u, I.fill, 'Icon disc');
    c.icon(iconOf(ic), M + 24 * u - 3.6 * u, cy - 3.6 * u, 7.2 * u, I.on, 'Item icon');
    const tx = M + 35 * u, tw = W - tx - M;
    const t1 = c.text(a ?? '', { x: tx, y: 0, w: tw, size: 3.6 * u, role: 'head', name: 'Item title', color: I.ink, maxLines: 2 });
    const t2 = b ? c.text(b, { x: tx, y: 0, w: tw, size: T * u, name: 'Item text', color: I.muted, maxLines: 3 }) : null;
    const h = t1.h + (t2 ? t2.h + 0.8 * u : 0);
    t1.y = cy - h / 2; if (t2) t2.y = t1.y + t1.h + 0.8 * u;
  });
}

/** Pyramid / hierarchy: stacked trapezoid layers with labels, explanation rows beside, facts strip. */
export function w4cIgPyramid(c: Ctx, k: Copy) {
  const { W, u, pal } = c;
  const I = ink(c);
  c.bg(I.bg);
  const top = header(c, k, I, 'plain');
  const fy = footer(c, k, I);
  const M = 7 * u;
  const items = (k.items ?? []).slice(0, 6);
  const n = items.length;
  const st = (k.stats ?? []).slice(0, 3);
  const pyH = Math.min(n * 22 * u, fy - top - (st.length ? 40 * u : 8 * u));
  const pw = W - 2 * M, lh = pyH / n, gap = 1.2 * u;
  const half = (y: number) => (pw / 2) * (0.18 + 0.82 * (y / pyH));
  items.forEach((it, i) => {
    const [ic, a, b] = P(it);
    const y0 = top + i * lh, y1 = y0 + lh - gap;
    const h0 = half(i * lh), h1 = half((i + 1) * lh - gap);
    const col = [pal.accent, mix(pal.accent, pal.accent2, 0.35), mix(pal.accent, pal.accent2, 0.65), pal.accent2, mix(pal.accent2, '#000000', 0.2), mix(pal.accent, '#000000', 0.3)][i % 6]!;
    c.path(M, y0, pw, lh - gap, pp([[pw / 2 - h0, 0], [pw / 2 + h0, 0], [pw / 2 + h1, lh - gap], [pw / 2 - h1, lh - gap]]), col, 'Layer');
    const on = onColor(col);
    const iw = Math.min(2 * h0, 2 * h1) - 4 * u;
    if (iw > 30 * u) {
      if (ic) c.icon(iconOf(ic), W / 2 - 3 * u, y0 + 2 * u, 6 * u, on, 'Layer icon');
      const t1 = c.text(a ?? '', { x: W / 2 - iw / 2, y: y0 + (ic ? 9 * u : 3 * u), w: iw, size: 3.3 * u, role: 'head', name: 'Layer title', color: on, align: 'center', maxLines: 1 });
      if (b && t1.y + t1.h + 1 * u + 6 * u < y1) c.text(b, { x: W / 2 - iw / 2, y: t1.y + t1.h + 0.6 * u, w: iw, size: T * u, name: 'Layer text', color: on, align: 'center', maxLines: 2 });
    } else {
      // narrow tip: label only
      vc(c.text(a ?? '', { x: W / 2 - 14 * u, y: 0, w: 28 * u, size: 2.6 * u, role: 'head', name: 'Layer title', color: on, align: 'center', maxLines: 2 }), (y0 + y1) / 2 + 2 * u);
    }
    void bottom;
  });
  if (st.length) {
    const y = top + pyH + 8 * u, sw = (W - 2 * M - (st.length - 1) * 3 * u) / st.length;
    st.forEach((s, i) => {
      const x = M + i * (sw + 3 * u);
      c.rect(x, y, sw, 26 * u, I.card, 'Fact card', { radius: 2.4 * u, stroke: { c: withAlpha(I.acc, 0.4), w: 0.3 * u } });
      c.text(s.v, { x: x + 2 * u, y: y + 3 * u, w: sw - 4 * u, size: 6.4 * u, role: 'num', name: 'Fact value', color: I.acc, align: 'center', maxLines: 1 });
      c.text(s.l, { x: x + 2 * u, y: y + 13 * u, w: sw - 4 * u, size: T * u * 0.92, name: 'Fact label', color: pal.dark ? pal.ink : I.ink, align: 'center', maxLines: 4 });
    });
  }
  void hbars;
}
