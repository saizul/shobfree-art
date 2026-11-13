/**
 * W6-C infographics (1080 × 2700): StatHero, Zigzag, Versus, Anatomy, Spine, Bento, Pyramid, Tips, Iceberg, Funnel,
 * Rings, Story. Copy: kicker/head/sub header, items "Title|detail|value", icons, stats, note (source line), brand, web.
 * labels.hs = header style (band | plain | center), labels.photo = photo theme. All art is original geometry.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  type Th, th, on, H, B, BB, L, N, T, rr, ring, frame, mix, withAlpha, hr, vr, lab, parts, donut, lineChart, arcD, hbars, lin, pp, mesh, hillsD, vmid, r2, dotsD, arrow,
} from './w6c-kit.ts';

const P = parts;
/** Header block; returns the y below it. */
function hdr(c: Ctx, t: Th, k: Copy, o: { style?: string; bandCol?: string } = {}): number {
  const u = c.u, st = o.style ?? lab(k, 'hs', 'plain'), m = 7 * u;
  if (st === 'band') {
    const col = o.bandCol ?? t.acc;
    rr(c, 0, 0, c.W, 62 * u, col, 'Header band');
    const tb = on(t, col);
    L(c, tb, k.kicker, m, 10 * u, c.W - 2 * m, 2.4 * u, tb.ink, { name: 'Kicker' });
    const h = H(c, tb, k.head, m, 15 * u, c.W - 2 * m, 8 * u, tb.ink, { lines: 3, name: 'Title' });
    const sb = k.sub ? B(c, tb, k.sub, m, h.y + h.h + 2.4 * u, c.W - 2 * m, 2.8 * u, tb.mut, { lines: 3, name: 'Intro' }) : h;
    const bh = Math.max(62 * u, sb.y + sb.h + 8 * u);
    (c.page.objects.find((x) => x.name === 'Header band')!).h = r2(bh);
    return bh + 8 * u;
  }
  const al = st === 'center' ? 'center' : 'left';
  L(c, t, k.kicker, m, 10 * u, c.W - 2 * m, 2.4 * u, t.accT, { name: 'Kicker', align: al });
  const h = H(c, t, k.head, m, 15 * u, c.W - 2 * m, 8.4 * u, t.ink, { lines: 3, name: 'Title', align: al });
  let y = h.y + h.h;
  if (k.sub) { const sb = B(c, t, k.sub, m + (al === 'center' ? 6 * u : 0), y + 2.6 * u, c.W - 2 * m - (al === 'center' ? 12 * u : 0), 2.8 * u, t.mut, { lines: 3, name: 'Intro', align: al }); y = sb.y + sb.h; }
  if (al === 'center') hr(c, c.W / 2 - 6 * u, y + 5 * u, 12 * u, t.acc, 0.6 * u, 'Rule');
  else hr(c, m, y + 5 * u, 14 * u, t.acc, 0.6 * u, 'Rule');
  return y + 11 * u;
}
/** Footer: source note + brand · web. Returns its top y. */
function ftr(c: Ctx, t: Th, k: Copy, col?: string): number {
  const u = c.u, m = 7 * u, y = c.H - 14 * u;
  const tf = col ? on(t, col) : t;
  if (col) rr(c, 0, y - 4 * u, c.W, c.H - y + 4 * u, col, 'Footer band');
  else hr(c, m, y - 2 * u, c.W - 2 * m, t.line, Math.max(2, 0.14 * u), 'Rule');
  B(c, tf, k.note ?? 'Sample data for this template.', m, y, c.W * 0.55, 2.22 * u, tf.mut, { lines: 2, name: 'Source' });
  T(c, [k.brand, k.web].filter(Boolean).join(' · '), c.W * 0.55, y, c.W * 0.45 - m, 2.22 * u, tf.ink, { face: t.bb, lines: 2, align: 'right', name: 'Brand' });
  return y - 6 * u;
}
const M = (c: Ctx) => 7 * c.u;

/* 1. StatHero — hero ring statistic, three icon stats, ranked bars, highlighted takeaway. */
export function i6StatHero(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c), w = c.W - 2 * m;
  mesh(c, 0, 0, c.W, 70 * u, [t.acc, t.acc2], { dim: t.bg, dimK: 0.86, a: 0.6, k: 0.5 });
  let y = hdr(c, t, k);
  const y1 = ftr(c, t, k);
  const st = k.stats ?? [];
  const R = 20 * u, hero = st[0];
  if (hero) {
    donut(c, t, m + R, y + R, R, Math.min(1, parseFloat(hero.v) / 100 || 0.6), t.acc, hero.v, { th: R * 0.2, size: R * 0.46 });
    const hx = m + 2 * R + 6 * u;
    const ht = H(c, t, hero.l, hx, y + 4 * u, c.W - hx - m, 4.2 * u, t.ink, { lines: 4, name: 'Hero statement' });
    vmid(ht, y + R);
    y += 2 * R + 10 * u;
  }
  const rest = st.slice(1, 4), cw = (w - 2 * 3 * u) / 3;
  rest.forEach((x, i) => {
    const cx = m + i * (cw + 3 * u);
    rr(c, cx, y, cw, 32 * u, t.surf, 'Stat card', 2 * u);
    const ts = on(t, t.surf);
    if (k.icons?.[i]) { c.circle(cx + 3 * u + 3.4 * u, y + 6.4 * u, 3.4 * u, i % 2 ? t.acc2 : t.acc, 'Icon badge'); c.icon(k.icons[i]!, cx + 4.6 * u, y + 4.2 * u, 4.4 * u, i % 2 ? t.onAcc2 : t.onAcc, 'Icon'); }
    N(c, ts, x.v, cx + 3 * u, y + 12.4 * u, cw - 6 * u, 6.4 * u, ts.ink, { name: 'Big figure' });
    B(c, ts, x.l, cx + 3 * u, y + 20.4 * u, cw - 6 * u, 2.4 * u, ts.mut, { lines: 3, name: 'Figure label' });
  });
  y += 42 * u;
  const rows = (k.items ?? []).map((x) => { const [a, , v] = P(x); return [a!, Number(v ?? 0)] as [string, number]; }).slice(0, 7);
  L(c, t, lab(k, 'barsTitle', 'By group'), m, y, w, 2.4 * u, t.accT, { name: 'Section label' });
  y += 6 * u;
  const rh = Math.min(9 * u, (y1 - y - 40 * u) / rows.length);
  hbars(c, t, m, y, w, rows, { size: 2.6 * u, rowH: rh, labelW: w * 0.36, fmt: (v) => `${v}%`, max: 100 });
  y += rows.length * rh + 6 * u;
  const box = Math.min(30 * u, y1 - y);
  if (box > 16 * u && k.quote) {
    rr(c, m, y, w, box, t.acc, 'Takeaway panel', 2 * u);
    const ta = on(t, t.acc);
    L(c, ta, lab(k, 'boxTitle', 'Key takeaway'), m + 4 * u, y + 4 * u, w - 8 * u, 2.3 * u, ta.ink, { name: 'Panel label' });
    BB(c, ta, k.quote, m + 4 * u, y + 9 * u, w - 8 * u, 3.2 * u, ta.ink, { lines: 3, name: 'Takeaway', maxH: box - 12 * u });
  }
}

/* 2. Zigzag — numbered process steps alternating sides, joined by a dashed S-curve. */
export function i6Zigzag(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k);
  const y1 = ftr(c, t, k);
  const it = (k.items ?? []).slice(0, 7), n = it.length, sh = (y1 - y) / n, R = Math.min(9 * u, sh * 0.3);
  const pts: [number, number][] = it.map((_, i) => [i % 2 ? c.W - m - R - 4 * u : m + R + 4 * u, y + sh * i + sh * 0.42]);
  let d = '';
  pts.forEach(([x, yy], i) => {
    if (!i) { d += `M${r2(x)} ${r2(yy)}`; return; }
    const [px, py] = pts[i - 1]!;
    d += `C${r2(px)} ${r2(py + sh * 0.55)} ${r2(x)} ${r2(yy - sh * 0.55)} ${r2(x)} ${r2(yy)}`;
  });
  const x0 = Math.min(...pts.map((p) => p[0])), yTop = pts[0]![1];
  const path = d.replace(/-?\d+(\.\d+)?/g, (v, _a, off: number) => v) ;
  void path;
  // translate path into local box coordinates
  const loc = d.replace(/([MC])([^MC]*)/g, (_s, cmd: string, args: string) => cmd + args.trim().split(/\s+/).map((v, j) => r2(Number(v) - (j % 2 ? yTop : x0))).join(' '));
  c.path(x0, yTop, Math.max(...pts.map((p) => p[0])) - x0, pts[n - 1]![1] - yTop, loc, { t: 'none' }, 'Connector path', { stroke: { c: t.acc, w: 0.6 * u, dash: [1.6 * u, 1.4 * u], cap: 'round' } });
  it.forEach((x, i) => {
    const [a, d2] = P(x), [cx, cy] = pts[i]!, left = i % 2 === 0;
    c.circle(cx, cy, R, i % 2 ? t.acc2 : t.acc, 'Step disc', { stroke: { c: t.bg, w: 0.8 * u } });
    const tn = on(t, i % 2 ? t.acc2 : t.acc);
    vmid(N(c, tn, String(i + 1).padStart(2, '0'), cx - R, 0, 2 * R, R * 0.8, tn.ink, { align: 'center', name: 'Step number' }), cy);
    if (k.icons?.[i]) c.icon(k.icons[i]!, left ? cx + R + 4 * u : cx - R - 9 * u, cy - 2.5 * u, 5 * u, t.accT, 'Icon');
    const tx = left ? cx + R + 11 * u : m, tw = c.W - m - R * 2 - 19 * u;
    const h = BB(c, t, a, tx, cy - 4 * u, tw, 3.6 * u, t.ink, { lines: 2, name: 'Step title', align: left ? 'left' : 'right' });
    if (d2) B(c, t, d2, tx, h.y + h.h + 1 * u, tw, 2.5 * u, t.mut, { lines: 3, name: 'Step detail', align: left ? 'left' : 'right' });
  });
}

/* 3. Versus — two-colour split header, paired rows with a central "vs" spine. */
export function i6Versus(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c), half = c.W / 2;
  let y = hdr(c, t, k, { style: 'center' });
  const y1 = ftr(c, t, k);
  const [A, Bn] = [lab(k, 'a', 'Option A'), lab(k, 'b', 'Option B')];
  rr(c, 0, y, half, 22 * u, t.acc, 'Side A head');
  rr(c, half, y, half, 22 * u, t.acc2, 'Side B head');
  const ta = on(t, t.acc), tb = on(t, t.acc2);
  if (k.icons?.[0]) c.icon(k.icons[0], m, y + 6 * u, 10 * u, ta.ink, 'Icon');
  if (k.icons?.[1]) c.icon(k.icons[1], c.W - m - 10 * u, y + 6 * u, 10 * u, tb.ink, 'Icon');
  vmid(H(c, ta, A, m + 13 * u, 0, half - m - 20 * u, 5 * u, ta.ink, { lines: 2, name: 'Side A' }), y + 11 * u);
  vmid(H(c, tb, Bn, half + 7 * u, 0, half - m - 20 * u, 5 * u, tb.ink, { lines: 2, name: 'Side B', align: 'right' }), y + 11 * u);
  c.circle(half, y + 22 * u, 6 * u, t.ink, 'VS badge', { stroke: { c: t.bg, w: 0.8 * u } });
  vmid(N(c, on(t, t.ink), 'VS', half - 5 * u, 0, 10 * u, 3.6 * u, on(t, t.ink).ink, { align: 'center', name: 'VS' }), y + 22 * u);
  y += 34 * u;
  const rows = (k.items ?? []).slice(0, 7), rh = (y1 - y) / rows.length;
  vr(c, half, y - 4 * u, y1 - y, t.line, Math.max(2, 0.2 * u), 'Spine');
  rows.forEach((x, i) => {
    const [topic, a, b] = P(x), yy = y + i * rh;
    if (i % 2 === 0) rr(c, m - 2 * u, yy, c.W - 2 * m + 4 * u, rh - 1.6 * u, t.surf, 'Row band', 1.6 * u);
    const tr = i % 2 === 0 ? on(t, t.surf) : t;
    vmid(L(c, tr, topic, half - 20 * u, 0, 40 * u, 2.3 * u, tr.accT, { align: 'center', name: 'Row topic' }), yy + 4 * u);
    T(c, a, m, yy + 8 * u, half - m - 4 * u, 2.9 * u, tr.ink, { face: t.bb, lines: 3, align: 'right', name: 'Side A text' });
    T(c, b, half + 4 * u, yy + 8 * u, half - m - 4 * u, 2.9 * u, tr.ink, { face: t.bb, lines: 3, name: 'Side B text' });
  });
}

/* 4. Anatomy — central circular photo with labelled callouts and leader lines. */
export function i6Anatomy(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k, { style: 'center' });
  const y1 = ftr(c, t, k);
  const R = 18 * u, cx = c.W / 2, it = (k.items ?? []).slice(0, 6), rowsN = Math.ceil(it.length / 2);
  const cy = y + Math.max(R + 6 * u, ((y1 - y) * 0.42));
  ring(c, cx, cy, R + 1.6 * u, withAlpha(t.acc, 0.6), 0.3 * u, 'Halo ring');
  ring(c, cx, cy, R + 3 * u, withAlpha(t.acc, 0.3), 0.2 * u, 'Halo ring');
  frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', lab(k, 'photo') || undefined, { name: 'Centre photo' });
  const span = (y1 - y - 4 * u) / rowsN;
  it.forEach((x, i) => {
    const [a, d] = P(x), left = i % 2 === 0, row = Math.floor(i / 2);
    const ly = y + 2 * u + row * span + span * 0.2, tx = left ? m : c.W - m - 21 * u, tw = 21 * u;
    const dotX = left ? m + tw + 2 * u : c.W - m - tw - 2 * u, dotY = ly + 2 * u;
    const ang = Math.atan2(dotY - cy, dotX - cx), ex = cx + Math.cos(ang) * (R + 3.4 * u), ey = cy + Math.sin(ang) * (R + 3.4 * u);
    arrow(c, dotX, dotY, ex, ey, t.accT, Math.max(2, 0.2 * u), { end: 'circle', start: 'none', name: 'Leader line' });
    c.circle(dotX, dotY, 1 * u, t.acc, 'Leader dot');
    if (k.icons?.[i]) c.icon(k.icons[i]!, left ? tx : tx + tw - 5 * u, ly - 7 * u, 5 * u, t.accT, 'Icon');
    const h = BB(c, t, a, tx, ly, tw, 3.2 * u, t.ink, { lines: 2, name: 'Callout title', align: left ? 'left' : 'right' });
    if (d) B(c, t, d, tx, h.y + h.h + 1 * u, tw, 2.4 * u, t.mut, { lines: 4, name: 'Callout text', align: left ? 'left' : 'right' });
  });
}

/* 5. Spine — vertical timeline: centre spine, alternating year cards. */
export function i6Spine(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c), cx = c.W / 2;
  let y = hdr(c, t, k, { style: lab(k, 'hs', 'band') });
  const y1 = ftr(c, t, k);
  const it = (k.items ?? []).slice(0, 8), rh = (y1 - y) / it.length;
  rr(c, cx - 0.4 * u, y, 0.8 * u, y1 - y - rh * 0.3, t.line, 'Spine');
  it.forEach((x, i) => {
    const [when, a, d] = P(x), yy = y + i * rh, left = i % 2 === 0;
    c.circle(cx, yy + 4 * u, 2.4 * u, i === it.length - 1 ? t.acc2 : t.acc, 'Year dot', { stroke: { c: t.bg, w: 0.6 * u } });
    const cw = cx - m - 7 * u, bx = left ? m : cx + 7 * u;
    rr(c, bx, yy, cw, rh - 3 * u, t.surf, 'Event card', 1.8 * u);
    const ts = on(t, t.surf);
    N(c, ts, when, bx + 3 * u, yy + 2.6 * u, cw - 6 * u, 5.2 * u, ts.accT, { name: 'Year' });
    const h = BB(c, ts, a, bx + 3 * u, yy + 9.6 * u, cw - 6 * u, 3 * u, ts.ink, { lines: 2, name: 'Event title' });
    if (d) B(c, ts, d, bx + 3 * u, h.y + h.h + 0.8 * u, cw - 6 * u, 2.4 * u, ts.mut, { lines: 3, name: 'Event text', maxH: yy + rh - 5 * u - (h.y + h.h + 0.8 * u) });
    if (k.icons?.[i]) c.icon(k.icons[i]!, left ? cx + 6 * u : cx - 13 * u, yy + 1 * u, 7 * u, t.accT, 'Icon');
  });
}

/* 6. Bento — KPI dashboard of rounded tiles: big number, sparkline, donut, bars, icon facts. */
export function i6Bento(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c), g = 2.4 * u, w = c.W - 2 * m;
  let y = hdr(c, t, k);
  const y1 = ftr(c, t, k);
  const st = k.stats ?? [], it = k.items ?? [];
  const H1 = (y1 - y - 3 * g) / 4;
  const tile = (x: number, yy: number, ww: number, hh: number, col: string, nm = 'Tile') => { rr(c, x, yy, ww, hh, col, nm, 2.6 * u); return on(t, col); };
  // row 1: big hero tile (accent) + sparkline tile
  let tt = tile(m, y, w * 0.55 - g / 2, H1, t.acc);
  L(c, tt, st[0]?.l ?? '', m + 4 * u, y + 4 * u, w * 0.5 - 8 * u, 2.3 * u, tt.ink, { name: 'Tile label', lines: 2 });
  N(c, tt, st[0]?.v ?? '', m + 4 * u, y + H1 - 22 * u, w * 0.55 - 10 * u, 16 * u, tt.ink, { name: 'Big figure' });
  const x2 = m + w * 0.55 + g / 2, w2 = w * 0.45 - g / 2;
  tt = tile(x2, y, w2, H1, t.surf);
  L(c, tt, st[1]?.l ?? '', x2 + 3.4 * u, y + 4 * u, w2 - 7 * u, 2.3 * u, tt.mut, { name: 'Tile label', lines: 2 });
  N(c, tt, st[1]?.v ?? '', x2 + 3.4 * u, y + 10 * u, w2 - 7 * u, 7 * u, tt.ink, { name: 'Big figure' });
  lineChart(c, x2 + 3.4 * u, y + H1 * 0.55, w2 - 7 * u, H1 * 0.35, [3, 4, 3.6, 5, 6.2, 5.8, 7.4, 8.6], t.acc, { dots: false, sw: 0.5 * u });
  y += H1 + g;
  // row 2: donut tile + two stacked icon facts
  tt = tile(m, y, w * 0.45 - g / 2, H1, t.surf);
  const R = Math.min(w * 0.14, H1 * 0.3);
  donut(c, tt, m + (w * 0.45) / 2, y + 4 * u + R, R, Math.min(1, parseFloat(st[2]?.v ?? '50') / 100), t.acc2, st[2]?.v ?? '', { th: R * 0.24, size: R * 0.42 });
  B(c, tt, st[2]?.l ?? '', m + 3 * u, y + 8 * u + 2 * R, w * 0.45 - 7 * u, 2.4 * u, tt.ink, { lines: 3, align: 'center', name: 'Figure label' });
  const x3 = m + w * 0.45 + g / 2, w3 = w * 0.55 - g / 2, hh = (H1 - g) / 2;
  [st[3], st[4]].forEach((s, i) => {
    if (!s) return;
    const yy = y + i * (hh + g), col = i ? mix(t.acc3, '#000000', 0.28) : t.soft;
    const tq = tile(x3, yy, w3, hh, col);
    if (k.icons?.[i]) c.icon(k.icons[i]!, x3 + 3.4 * u, yy + hh / 2 - 3.4 * u, 6.8 * u, tq.accT, 'Icon');
    N(c, tq, s.v, x3 + 13 * u, yy + 3 * u, w3 - 16 * u, 5.6 * u, tq.ink, { name: 'Big figure' });
    B(c, tq, s.l, x3 + 13 * u, yy + 10 * u, w3 - 16 * u, 2.3 * u, tq.ink, { lines: 2, name: 'Figure label' });
  });
  y += H1 + g;
  // row 3: bars tile full width
  tt = tile(m, y, w, H1, t.surf);
  L(c, tt, lab(k, 'barsTitle', 'By month'), m + 4 * u, y + 4 * u, w - 8 * u, 2.3 * u, tt.mut, { name: 'Tile label' });
  const vals = it.map((x) => Number(P(x)[2] ?? 0)).slice(0, 8), cats = it.map((x) => P(x)[0]!).slice(0, 8);
  const max = Math.max(...vals), bw = (w - 8 * u) / (vals.length * 1.6), base = y + H1 - 8 * u;
  vals.forEach((v, i) => {
    const bx = m + 4 * u + i * bw * 1.6, bh = ((H1 - 22 * u) * v) / max;
    c.rect(bx, base - bh, bw, bh, i === vals.length - 1 ? t.acc : mix(t.acc, tt.bg, 0.55), 'Chart bar', { radius: 0.8 * u });
    T(c, cats[i], bx - bw * 0.3, base + 1.4 * u, bw * 1.6, 2.22 * u, tt.mut, { face: t.bf, lines: 1, align: 'center', name: 'Bar label' });
  });
  y += H1 + g;
  // row 4: quote tile
  tt = tile(m, y, w, H1, t.ink === t.bg ? t.acc : mix(t.ink, t.bg, 0.05));
  T(c, '“', m + 3 * u, y + 2 * u, 12 * u, 12 * u, tt.accT, { face: t.nf, lines: 1, name: 'Quote mark' });
  H(c, tt, k.quote ?? '', m + 4 * u, y + 13 * u, w - 8 * u, 4 * u, tt.ink, { lines: 4, name: 'Quote', maxH: H1 - 22 * u });
  if (k.author) L(c, tt, k.author, m + 4 * u, y + H1 - 7 * u, w - 8 * u, 2.3 * u, tt.mut, { name: 'Author' });
}

/* 7. Pyramid — stacked trapezoid layers, labels and notes to the right. */
export function i6Pyramid(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k);
  const y1 = ftr(c, t, k);
  const it = (k.items ?? []).slice(0, 6), n = it.length, pw = c.W * 0.5, g = 1.2 * u;
  const ph = Math.min(y1 - y - 30 * u, n * 30 * u), lh = (ph - (n - 1) * g) / n, px = m;
  it.forEach((x, i) => {
    const [a, d] = P(x), yy = y + i * (lh + g);
    const wTop = (pw * (i + 0.2)) / n, wBot = (pw * (i + 1.2)) / n, cxp = px + pw / 2;
    const col = mix(t.acc, t.acc2, i / Math.max(1, n - 1));
    c.path(cxp - wBot / 2, yy, wBot, lh, pp([[(wBot - wTop) / 2, 0], [(wBot + wTop) / 2, 0], [wBot, lh], [0, lh]]), col, 'Pyramid layer');
    const tl = on(t, col);
    if (k.icons?.[i] && wTop > 10 * u) c.icon(k.icons[i]!, cxp - 2.6 * u, yy + lh / 2 - 2.6 * u, 5.2 * u, tl.ink, 'Icon');
    const lx = px + pw + 5 * u, lw = c.W - lx - m;
    hr(c, cxp + wBot / 2 + 1 * u, yy + lh / 2, lx - (cxp + wBot / 2) - 2 * u, t.line, Math.max(2, 0.14 * u), 'Leader line');
    const h = BB(c, t, a, lx, yy + lh / 2 - 4.4 * u, lw, 3.2 * u, t.ink, { lines: 1, name: 'Layer title' });
    if (d) B(c, t, d, lx, h.y + h.h + 0.6 * u, lw, 2.4 * u, t.mut, { lines: 3, name: 'Layer text', maxH: lh - 4 * u });
  });
  y += ph + 8 * u;
  if (k.quote && y1 - y > 16 * u) {
    rr(c, m, y, c.W - 2 * m, Math.min(26 * u, y1 - y), t.soft, 'Note panel', 2 * u);
    const ts = on(t, t.soft);
    BB(c, ts, k.quote, m + 4 * u, y + 4 * u, c.W - 2 * m - 8 * u, 3 * u, ts.ink, { lines: 3, name: 'Takeaway', maxH: Math.min(26 * u, y1 - y) - 8 * u });
  }
}

/* 8. Tips — giant numerals on alternating colour bands. */
export function i6Tips(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k, { style: 'band', bandCol: t.ink === t.bg ? t.acc : t.acc3 });
  const y1 = ftr(c, t, k, t.acc3);
  const it = (k.items ?? []).slice(0, 7), rh = (y1 - y + 6 * u) / it.length;
  y -= 8 * u;
  it.forEach((x, i) => {
    const [a, d] = P(x), yy = y + i * rh, col = i % 2 ? t.bg : t.soft;
    if (i % 2 === 0) rr(c, 0, yy, c.W, rh, col, 'Tip band');
    const tt = on(t, col);
    N(c, tt, String(i + 1), m, yy + rh / 2 - 9 * u, 18 * u, 18 * u, tt.accT, { name: 'Tip number' });
    const tx = m + 22 * u, tw = c.W - tx - m - (k.icons?.[i] ? 12 * u : 0);
    if (k.icons?.[i]) c.icon(k.icons[i]!, c.W - m - 8 * u, yy + rh / 2 - 4 * u, 8 * u, tt.accT, 'Icon');
    const h = BB(c, tt, a, tx, yy + rh * 0.24, tw, 3.6 * u, tt.ink, { lines: 2, name: 'Tip title' });
    if (d) B(c, tt, d, tx, h.y + h.h + 1 * u, tw, 2.5 * u, tt.mut, { lines: 3, name: 'Tip text', maxH: yy + rh - 2 * u - (h.y + h.h + 1 * u) });
  });
}

/* 9. Iceberg — what people see above the waterline vs what lies beneath. */
export function i6Iceberg(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k, { style: 'center' });
  const y1 = ftr(c, t, k, mix(t.acc3, '#000000', 0.25));
  const wl = y + 34 * u, cx = c.W / 2;
  c.path(0, wl, c.W, c.H - wl, `M0 0H${r2(c.W)}V${r2(c.H - wl)}H0Z`, lin(180, t.acc3, mix(t.acc3, '#000000', 0.25)), 'Water');
  c.path(0, wl - 2 * u, c.W, 6 * u, hillsD(c.W, 6 * u, 1.4 * u, 0.4, 5), mix(t.acc3, '#ffffff', 0.25), 'Wave');
  const tipW = 34 * u, baseW = c.W * 0.8;
  c.path(cx - tipW / 2, wl - 26 * u, tipW, 26 * u, pp([[tipW * 0.45, 0], [tipW * 0.62, 6 * u], [tipW, 26 * u], [0, 26 * u], [tipW * 0.2, 10 * u]]), '#ffffff', 'Iceberg tip');
  const bh = y1 - wl - 10 * u;
  c.path(cx - baseW / 2, wl, baseW, bh, pp([[baseW * 0.29, 0], [baseW * 0.71, 0], [baseW * 0.92, bh * 0.35], [baseW * 0.74, bh * 0.8], [baseW * 0.5, bh], [baseW * 0.24, bh * 0.78], [baseW * 0.06, bh * 0.4]]), withAlpha('#ffffff', 0.16), 'Iceberg body');
  const top = (k.items ?? []).slice(0, 2), deep = (k.items ?? []).slice(2, 8);
  L(c, t, lab(k, 'above', 'What people see'), m, y, 50 * u, 2.4 * u, t.accT, { name: 'Above label' });
  top.forEach((x, i) => {
    const [a] = P(x), left = i === 0;
    BB(c, t, a, left ? m : cx + tipW / 2 + 4 * u, y + 8 * u, cx - tipW / 2 - m - 4 * u, 3.2 * u, t.ink, { lines: 3, name: 'Visible item', align: left ? 'left' : 'right' });
  });
  const tw = on(t, t.acc3);
  L(c, tw, lab(k, 'below', 'What lies beneath'), m, wl + 8 * u, c.W - 2 * m, 2.4 * u, tw.ink, { align: 'center', name: 'Below label' });
  const rh = (bh - 18 * u) / Math.ceil(deep.length / 2);
  deep.forEach((x, i) => {
    const [a, d] = P(x), col = i % 2, yy = wl + 16 * u + Math.floor(i / 2) * rh, bx = col ? cx + 3 * u : cx - 3 * u - 30 * u;
    const tc = on(t, mix(t.acc3, '#000000', 0.12));
    const h = BB(c, tc, a, bx, yy, 30 * u, 3 * u, tc.ink, { lines: 2, name: 'Hidden item', align: col ? 'left' : 'right' });
    if (d) B(c, tc, d, bx, h.y + h.h + 0.6 * u, 30 * u, 2.3 * u, tc.ink, { lines: 3, name: 'Hidden text', align: col ? 'left' : 'right', maxH: rh - h.h - 3 * u });
  });
}

/* 10. Funnel — stages narrowing down the page with percentages and side notes. */
export function i6Funnel(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k);
  const y1 = ftr(c, t, k);
  const it = (k.items ?? []).slice(0, 6), n = it.length, g = 1.4 * u, fw = c.W * 0.58, fx = m;
  const sh = Math.min(30 * u, (y1 - y - 34 * u - (n - 1) * g) / n);
  it.forEach((x, i) => {
    const [a, d, v] = P(x), yy = y + i * (sh + g);
    const w0 = fw * (1 - (i / n) * 0.62), w1 = fw * (1 - ((i + 1) / n) * 0.62), cxp = fx + fw / 2;
    const col = mix(t.acc, t.acc2, i / Math.max(1, n - 1));
    c.path(cxp - w0 / 2, yy, w0, sh, pp([[0, 0], [w0, 0], [(w0 + w1) / 2, sh], [(w0 - w1) / 2, sh]]), col, 'Funnel stage');
    const tl = on(t, col);
    vmid(N(c, tl, v ?? '', cxp - w1 / 2, 0, w1, 5.6 * u, tl.ink, { align: 'center', name: 'Stage value' }), yy + sh / 2);
    const lx = fx + fw + 5 * u, lw = c.W - lx - m;
    const h = BB(c, t, a, lx, yy + 2 * u, lw, 3.2 * u, t.ink, { lines: 1, name: 'Stage title' });
    if (d) B(c, t, d, lx, h.y + h.h + 0.6 * u, lw, 2.4 * u, t.mut, { lines: 3, name: 'Stage text', maxH: sh - h.h - 3 * u });
  });
  y += n * (sh + g) + 6 * u;
  const st = (k.stats ?? []).slice(0, 3);
  if (st.length && y1 - y > 22 * u) {
    const cw = (c.W - 2 * m - 2 * 2 * u) / st.length;
    st.forEach((s, i) => {
      const x = m + i * (cw + 2 * u);
      rr(c, x, y, cw, Math.min(26 * u, y1 - y), t.surf, 'Stat card', 2 * u);
      const ts = on(t, t.surf);
      N(c, ts, s.v, x + 3 * u, y + 3 * u, cw - 6 * u, 6 * u, ts.accT, { name: 'Big figure' });
      B(c, ts, s.l, x + 3 * u, y + 11 * u, cw - 6 * u, 2.3 * u, ts.mut, { lines: 3, name: 'Figure label', maxH: Math.min(26 * u, y1 - y) - 13 * u });
    });
  }
}

/* 11. Rings — grid of percentage rings with a headline answer on a dark panel. */
export function i6Rings(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c);
  let y = hdr(c, t, k, { style: 'center' });
  const y1 = ftr(c, t, k);
  const st = (k.stats ?? []).slice(0, 6), cols = 2, rows = Math.ceil(st.length / cols), cw = (c.W - 2 * m) / cols;
  const ph = Math.min((y1 - y - 40 * u) / rows, 50 * u), R = Math.min(cw * 0.3, ph * 0.32);
  st.forEach((s, i) => {
    const cx = m + (i % cols) * cw + cw / 2, cy = y + Math.floor(i / cols) * ph + R + 2 * u;
    const f = Math.min(1, parseFloat(s.v) / 100 || 0.5);
    c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, R * 0.14, 0, 359.9), t.line, 'Ring track');
    c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, R * 0.14, 0, Math.max(4, f * 360)), i % 2 ? t.acc2 : t.acc, 'Ring value');
    if (k.icons?.[i]) c.icon(k.icons[i]!, cx - R * 0.22, cy - R * 0.5, R * 0.44, t.accT, 'Icon');
    vmid(N(c, t, s.v, cx - R * 0.8, 0, R * 1.6, R * 0.38, t.ink, { align: 'center', name: 'Ring value label' }), cy + R * 0.18);
    B(c, t, s.l, cx - cw * 0.44, cy + R + 2.6 * u, cw * 0.88, 2.6 * u, t.ink, { lines: 3, align: 'center', name: 'Ring label' });
  });
  y += rows * ph + 4 * u;
  if (k.quote && y1 - y > 18 * u) {
    const hh = Math.min(34 * u, y1 - y);
    rr(c, m, y, c.W - 2 * m, hh, t.acc3, 'Answer panel', 2.4 * u);
    const ta = on(t, t.acc3);
    L(c, ta, lab(k, 'boxTitle', 'The short answer'), m + 4 * u, y + 4 * u, c.W - 2 * m - 8 * u, 2.3 * u, ta.accT, { name: 'Panel label' });
    H(c, ta, k.quote, m + 4 * u, y + 9 * u, c.W - 2 * m - 8 * u, 4 * u, ta.ink, { lines: 3, name: 'Answer', maxH: hh - 12 * u });
  }
}

/* 12. Story — annotated line chart, big callouts and a closing bar comparison. */
export function i6Story(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = M(c), w = c.W - 2 * m;
  let y = hdr(c, t, k, { style: lab(k, 'hs', 'band') });
  const y1 = ftr(c, t, k);
  const it = k.items ?? [], vals = it.map((x) => Number(P(x)[2] ?? 0)), cats = it.map((x) => P(x)[0]!);
  const chH = 52 * u;
  L(c, t, lab(k, 'chartTitle', 'Over time'), m, y, w, 2.4 * u, t.accT, { name: 'Section label' });
  y += 6 * u;
  for (let i = 0; i <= 4; i++) hr(c, m, y + (chH * i) / 4, w, t.line, Math.max(1.5, 0.1 * u), 'Grid line');
  const { pts } = lineChart(c, m, y, w, chH, vals, t.acc, { dotFill: t.bg, min: 0, sw: 0.6 * u });
  cats.forEach((x, i) => { if (i % Math.ceil(cats.length / 6) === 0 || i === cats.length - 1) T(c, x, pts[i]![0] - 6 * u, y + chH + 1.6 * u, 12 * u, 2.22 * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Axis label' }); });
  const notes = it.map((x, i) => [P(x)[1], i] as const).filter(([n]) => n);
  notes.slice(0, 2).forEach(([n, i]) => {
    const [px, py] = pts[i]!, bx = Math.min(Math.max(m, px - 16 * u), c.W - m - 32 * u), by = Math.max(y + 0.5 * u, py - 16 * u);
    rr(c, bx, by, 32 * u, 9 * u, t.ink, 'Note box', 1.2 * u);
    const tn = on(t, t.ink);
    vmid(T(c, n, bx + 2 * u, 0, 28 * u, 2.3 * u, tn.ink, { face: t.bb, lines: 2, align: 'center', name: 'Chart note' }), by + 4.5 * u);
    vr(c, px, by + 9 * u, Math.max(1, py - by - 10.5 * u), t.ink, Math.max(2, 0.15 * u), 'Note line');
  });
  y += chH + 12 * u;
  const st = (k.stats ?? []).slice(0, 2);
  st.forEach((s, i) => {
    const cw = (w - 3 * u) / 2, x = m + i * (cw + 3 * u);
    N(c, t, s.v, x, y, cw, 11 * u, i ? t.ink : t.accT, { name: 'Big figure' });
    B(c, t, s.l, x, y + 13.5 * u, cw, 2.6 * u, t.mut, { lines: 3, name: 'Figure label' });
  });
  y += 28 * u;
  const cmp = (k.stats ?? []).slice(2, 6).map((s) => [s.l, parseFloat(s.v)] as [string, number]);
  if (cmp.length && y1 - y > 20 * u) {
    L(c, t, lab(k, 'barsTitle', 'Compared'), m, y, w, 2.4 * u, t.accT, { name: 'Section label' });
    hbars(c, t, m, y + 5 * u, w, cmp, { size: 2.5 * u, rowH: Math.min(9 * u, (y1 - y - 6 * u) / cmp.length), labelW: w * 0.38, col: t.acc2, fmt: (v) => `${v}%`, max: 100 });
  }
  void dotsD;
}
