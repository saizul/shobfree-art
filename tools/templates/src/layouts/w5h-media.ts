/**
 * W5-H media kits & rate cards (A4 and 16:9). Copy: name, role (niche), handle, email, web, body (bio),
 * labels.stats ("v|l;…"), labels.demo (age bars "18–24|32;…"), labels.split ("Women|68;Men|30;Other|2"),
 * labels.top (top locations "City|%;…"), labels.rates ("Package|price|detail;…"), labels.partners ("A;B;C"),
 * labels.photo (theme list), cta.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, hr, sp, lab, on, tint, mix, frame, vmid, r2, contacts, type Th } from './w5h-kit.ts';

const L = (s?: string) => sp(s, ';').filter(Boolean).map((x) => sp(x));
const ph = (k: Copy, i = 0) => { const l = sp(lab(k, 'photo'), ',').filter(Boolean); return l.length ? l[i % l.length] : undefined; };

function statGrid(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, cols: number, o: { h?: number; fill?: string; size?: number } = {}) {
  const u = c.u, st = L(lab(k, 'stats'));
  const gap = 1.6 * u, cw = (w - gap * (cols - 1)) / cols, h = o.h ?? 12 * u;
  st.forEach(([v, l], i) => {
    const xx = x + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (h + gap);
    const fill = o.fill ?? (i === 0 ? t.fill : tint(c.pal.accent, t.bg, t.dark ? 0.75 : 0.88));
    box(c, xx, yy, cw, h, fill, `Stat ${i + 1} tile`, 1.2 * u);
    const ink = on(c, fill);
    const a = T(c, v, xx + 1.6 * u, 0, cw - 3.2 * u, (o.size ?? 4.4) * u, ink, { name: `Stat ${i + 1} value`, face: t.nf, lines: 1 });
    const b = T(c, l, xx + 1.6 * u, 0, cw - 3.2 * u, 1.6 * u, ink, { name: `Stat ${i + 1} label`, lines: 2 });
    const tot = a.h + 0.4 * u + b.h; a.y = r2(yy + (h - tot) / 2); b.y = r2(a.y + a.h + 0.4 * u);
  });
  return y + Math.ceil(st.length / cols) * (h + gap) - gap;
}
function bars(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, o: { key?: string; title?: string; size?: number } = {}) {
  const u = c.u, d = L(lab(k, o.key ?? 'demo')), s = o.size ?? 1.6;
  const tt = T(c, o.title ?? lab(k, 'demoLbl', 'Audience age'), x, y, w, s * u, t.acc, { name: `${o.title ?? 'Audience'} heading`, face: t.lf, lines: 1 });
  let yy = tt.y + tt.h + 1.4 * u;
  const max = Math.max(...d.map((r) => Number(r[1])));
  d.forEach(([a, v], i) => {
    const lw = w * 0.24;
    vmid(T(c, a, x, 0, lw - 1 * u, s * u, t.ink, { name: `Bar ${i + 1} label`, lines: 1 }), yy + 1.2 * u);
    const bw = (w - lw - 7 * u) * (Number(v) / max);
    box(c, x + lw, yy + 0.3 * u, w - lw - 7 * u, 1.8 * u, tint(c.pal.accent, t.bg, t.dark ? 0.8 : 0.9), 'Bar track', 0.9 * u);
    box(c, x + lw, yy + 0.3 * u, Math.max(1.8 * u, bw), 1.8 * u, i % 2 ? mix(c.pal.accent, c.pal.accent2, 0.5) : t.fill, `Bar ${i + 1}`, 0.9 * u);
    vmid(T(c, `${v}%`, x + w - 6 * u, 0, 6 * u, s * u, t.ink, { name: `Bar ${i + 1} value`, lines: 1, align: 'right', face: { ...t.bf, weight: 700 } }), yy + 1.2 * u);
    yy += 3.6 * u;
  });
  return yy;
}
function donut(c: Ctx, k: Copy, t: Th, cx: number, cy: number, R: number, lx: number, lw: number) {
  const u = c.u, d = L(lab(k, 'split'));
  const tot = d.reduce((s, r) => s + Number(r[1]), 0) || 1;
  let a0 = -Math.PI / 2;
  const cols = [t.fill, c.pal.accent2, mix(t.ink, t.bg, 0.6)];
  d.forEach(([n, v], i) => {
    const a1 = a0 + (Number(v) / tot) * Math.PI * 2, r = R, ri = R * 0.6;
    const p = (a: number, rr: number) => `${r2(R + Math.cos(a) * rr)} ${r2(R + Math.sin(a) * rr)}`;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    const dd = `M${p(a0, r)}A${r} ${r} 0 ${big} 1 ${p(a1, r)}L${p(a1, ri)}A${ri} ${ri} 0 ${big} 0 ${p(a0, ri)}Z`;
    c.path(cx - R, cy - R, 2 * R, 2 * R, dd, cols[i % 3]!, `Donut slice ${i + 1}`);
    a0 = a1;
    const ly = cy - (d.length * 3.4 * u) / 2 + i * 3.4 * u;
    c.circle(lx + 0.8 * u, ly + 1.1 * u, 0.8 * u, cols[i % 3]!, 'Legend dot');
    T(c, `${n}  ${v}%`, lx + 2.6 * u, ly, lw - 2.6 * u, 1.6 * u, t.ink, { name: `Legend ${i + 1}`, lines: 1 });
  });
}
function rates(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, o: { size?: number; rh?: number } = {}) {
  const u = c.u, r = L(lab(k, 'rates')), s = o.size ?? 1.8, rh = o.rh ?? 7 * u;
  r.forEach(([n, p, d], i) => {
    const yy = y + i * rh;
    const a = T(c, n, x, yy + 1 * u, w * 0.68, s * u, t.ink, { name: `Rate ${i + 1} name`, face: { ...t.hf }, lines: 1 });
    if (d) T(c, d, x, a.y + a.h + 0.3 * u, w * 0.68, s * 0.82 * u, t.mut, { name: `Rate ${i + 1} detail`, lines: 1 });
    vmid(T(c, p, x + w * 0.68, 0, w * 0.32, s * 1.3 * u, t.acc, { name: `Rate ${i + 1} price`, face: t.nf, lines: 1, align: 'right' }), yy + rh / 2);
    hr(c, x, yy + rh, w, t.line, Math.max(2, 0.1 * u), 'Rate rule');
  });
  return y + r.length * rh;
}
function partners(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, s = 1.6) {
  const u = c.u, p = sp(lab(k, 'partners'), ';').filter(Boolean);
  T(c, lab(k, 'partnersLbl', 'Worked with'), x, y, w, s * u, t.acc, { name: 'Partners heading', face: t.lf, lines: 1 });
  const n = p.length, gw = (w - (n - 1) * 1.4 * u) / Math.max(1, n);
  p.forEach((s2, i) => {
    const xx = x + i * (gw + 1.4 * u);
    box(c, xx, y + 3.4 * u, gw, 6 * u, { t: 'none' } as never, `Partner ${i + 1} box`, 0.8 * u, { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } });
    vmid(T(c, s2, xx + 0.8 * u, 0, gw - 1.6 * u, s * u, t.mut, { name: `Partner ${i + 1}`, face: t.lf, lines: 2, align: 'center' }), y + 6.4 * u);
  });
  return y + 9.4 * u;
}

/* ---------------- A4: profile kit (3 pages) ---------------- */
export function h5MkProfile(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k);
  c.bg(t.fill);
  const tc = th(c, k, c.pal.accent);
  const R = c.W * 0.3;
  c.circle(c.W / 2, c.H * 0.34, R + 2 * u, mix(c.pal.accent, '#ffffff', 0.25), 'Photo halo');
  frame(c, c.W / 2 - R, c.H * 0.34 - R, 2 * R, 2 * R, 'circle', ph(k), { name: 'Profile photo' });
  vs(c, M, c.W - 2 * M, c.H * 0.34 + R + 6 * u, c.H - M - 6 * u, [
    { s: lab(k, 'kitLbl', 'Media kit 2027'), size: 1.8 * u, color: tc.ink, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.name, size: 7 * u, color: tc.ink, face: t.hf, name: 'Name', lines: 2, gap: 1 },
    { s: k.role, size: 2.2 * u, color: tc.ink, face: t.bf, name: 'Niche', lines: 2, gap: 1 },
    { s: k.handle, size: 2 * u, color: tc.ink, face: t.lf, name: 'Handle', lines: 1, gap: 2 },
  ], { align: 'center', anchor: 'top' });
  // page 2
  c.newPage('About & audience');
  const W = c.W - 2 * M;
  frame(c, M, M, W * 0.42, W * 0.5, 'rounded', ph(k, 1), { name: 'About photo' });
  const bx = M + W * 0.42 + 4 * u, bw = W - W * 0.42 - 4 * u;
  vs(c, bx, bw, M, M + W * 0.5, [
    { s: lab(k, 'aboutLbl', 'About me'), size: 1.8 * u, color: t.acc, face: t.lf, name: 'About heading', lines: 1 },
    { s: lab(k, 'hello', `Hi, I’m ${k.name?.split(' ')[0]}`), size: 4.4 * u, color: t.ink, face: t.hf, name: 'Hello', lines: 2, gap: 0.8 },
    ...(k.body ?? '').split('\n').filter(Boolean).map((s, i) => ({ s, size: 1.9 * u, color: t.ink, face: { ...t.bf, lineH: 1.6 }, name: `Bio ${i + 1}`, gap: 1.4 })),
  ], { anchor: 'top' });
  let y = M + W * 0.5 + 5 * u;
  y = statGrid(c, k, t, M, y, W, 3) + 5 * u;
  const half = (W - 5 * u) / 2;
  bars(c, k, t, M, y, half);
  T(c, lab(k, 'splitLbl', 'Audience'), M + half + 5 * u, y, half, 1.6 * u, t.acc, { name: 'Split heading', face: t.lf, lines: 1 });
  donut(c, k, t, M + half + 5 * u + 9 * u, y + 13 * u, 8.5 * u, M + half + 5 * u + 20 * u, half - 20 * u);
  // page 3
  c.newPage('Rates & contact');
  box(c, 0, 0, c.W, 30 * u, t.fill, 'Header block');
  T(c, lab(k, 'ratesLbl', 'Rates & packages'), M, M, W, 5.6 * u, tc.ink, { name: 'Rates title', face: t.hf, lines: 1 });
  T(c, lab(k, 'ratesSub', 'All packages include usage rights for 6 months.'), M, M + 8.6 * u, W, 1.8 * u, tc.ink, { name: 'Rates note', lines: 2 });
  y = rates(c, k, t, M, 36 * u, W, { size: 2.2, rh: 9 * u }) + 6 * u;
  y = partners(c, k, t, M, y, W, 1.7) + 6 * u;
  box(c, M, y, W, c.H - M - y, tint(c.pal.accent, c.pal.bg, 0.9), 'Contact panel', 1.6 * u);
  const tp = th(c, k, tint(c.pal.accent, c.pal.bg, 0.9));
  T(c, k.cta ?? 'Let’s create something together', M + 4 * u, y + 4 * u, W - 8 * u, 4 * u, tp.ink, { name: 'Call to action', face: t.hf, lines: 2 });
  contacts(c, k, M + 4 * u, y + 14 * u, W - 8 * u, 1.8 * u, tp.ink, tp.acc);
}

/* ---------------- A4: one-page kit ---------------- */
export function h5MkOnePage(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, t = th(c, k), sw = c.W * 0.36;
  frame(c, 0, 0, sw, c.H * 0.46, 'rect', ph(k), { name: 'Profile photo' });
  box(c, 0, c.H * 0.46, sw, c.H * 0.54, t.fill, 'Side panel');
  const ts = th(c, k, c.pal.accent);
  vs(c, 4 * u, sw - 8 * u, c.H * 0.46 + 5 * u, c.H * 0.7, [
    { s: k.name, size: 5 * u, color: ts.ink, face: t.hf, name: 'Name', lines: 3 },
    { s: k.role, size: 1.9 * u, color: ts.ink, face: t.lf, name: 'Niche', lines: 2, gap: 1.2 },
    { s: k.handle, size: 1.8 * u, color: ts.ink, face: t.bf, name: 'Handle', lines: 1, gap: 1.2 },
  ], { anchor: 'top' });
  contacts(c, k, 4 * u, c.H * 0.76, sw - 8 * u, 1.55 * u, ts.ink, ts.ink);
  const x = sw + 5 * u, w = c.W - x - M;
  const bio = vs(c, x, w, M, M + 30 * u, [
    { s: lab(k, 'kitLbl', 'Media kit'), size: 1.7 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    ...(k.body ?? '').split('\n').filter(Boolean).slice(0, 2).map((s, i) => ({ s, size: 1.8 * u, color: t.ink, face: { ...t.bf, lineH: 1.55 }, name: `Bio ${i + 1}`, gap: 1.2 })),
  ], { anchor: 'top' });
  let y = statGrid(c, k, t, x, bio.bottom + 4 * u, w, 2, { h: 11 * u, size: 4 }) + 4 * u;
  y = bars(c, k, t, x, y, w) + 3 * u;
  T(c, lab(k, 'ratesLbl', 'Rates'), x, y, w, 1.7 * u, t.acc, { name: 'Rates heading', face: t.lf, lines: 1 });
  y = rates(c, k, t, x, y + 3 * u, w, { size: 1.8, rh: 6.4 * u }) + 4 * u;
  partners(c, k, t, x, Math.min(y, c.H - M - 10 * u), w, 1.5);
}

/* ---------------- A4: magazine cover + rate card (2 pages) ---------------- */
export function h5MkMagazine(c: Ctx, k: Copy) {
  const u = c.u, M = 6 * u, t = th(c, k);
  frame(c, 0, 0, c.W, c.H, 'rect', ph(k), { name: 'Cover photo' });
  box(c, 0, 0, c.W, 22 * u, withA(c.pal.bg, 0.94), 'Masthead band');
  const tm = th(c, k, c.pal.bg);
  T(c, k.name, M, 3 * u, c.W - 2 * M, 12 * u, tm.ink, { name: 'Masthead name', face: t.hf, lines: 1, align: 'center' });
  T(c, [k.role, lab(k, 'kitLbl', 'Media kit 2027')].filter(Boolean).join('  ·  '), M, 16.4 * u, c.W - 2 * M, 1.7 * u, tm.acc, { name: 'Issue line', face: t.lf, lines: 1, align: 'center' });
  const st = L(lab(k, 'stats')).slice(0, 3);
  const pw = c.W * 0.42, py = c.H * 0.56;
  box(c, M, py, pw, st.length * 10 * u + 4 * u, withA(c.pal.bg, 0.94), 'Stats panel', 1.2 * u);
  st.forEach(([v, l], i) => {
    T(c, v, M + 3 * u, py + 2 * u + i * 10 * u, pw - 6 * u, 4.6 * u, tm.acc, { name: `Cover stat ${i + 1}`, face: t.nf, lines: 1 });
    T(c, l, M + 3 * u, py + 7.4 * u + i * 10 * u, pw - 6 * u, 1.6 * u, tm.ink, { name: `Cover stat ${i + 1} label`, lines: 1 });
  });
  box(c, 0, c.H - 9 * u, c.W, 9 * u, t.fill, 'Footer band');
  vmid(T(c, [k.handle, k.web].filter(Boolean).join('   ·   '), M, 0, c.W - 2 * M, 1.8 * u, t.onFill, { name: 'Footer handle', face: t.lf, lines: 1, align: 'center' }), c.H - 4.5 * u);
  c.newPage('Rate card');
  const W = c.W - 2 * 8 * u, X = 8 * u;
  T(c, lab(k, 'ratesLbl', 'Rate card'), X, X, W, 6 * u, t.ink, { name: 'Rates title', face: t.hf, lines: 1 });
  const b = T(c, k.body?.split('\n')[0], X, X + 9 * u, W * 0.85, 1.9 * u, t.mut, { name: 'Intro', lines: 4, face: { ...t.bf, lineH: 1.55 } });
  let y = b.y + b.h + 5 * u;
  y = rates(c, k, t, X, y, W, { size: 2.2, rh: 9 * u }) + 6 * u;
  const half = (W - 5 * u) / 2;
  const yb = bars(c, k, t, X, y, half);
  bars(c, k, t, X + half + 5 * u, y, half, { key: 'top', title: lab(k, 'topLbl', 'Top locations') });
  y = yb + 5 * u;
  y = partners(c, k, t, X, y, W, 1.6) + 6 * u;
  contacts(c, k, X, Math.max(y, c.H - X - 6 * u), W, 1.6 * u, t.ink, t.acc, { dir: 'row' });
}
const withA = (hex: string, a: number) => hex + Math.round(a * 255).toString(16).padStart(2, '0');

/* ---------------- 16:9 deck (3 slides) ---------------- */
export function h5MkDeck(c: Ctx, k: Copy) {
  const u = c.u, M = 6 * u, t = th(c, k);
  frame(c, c.W * 0.5, 0, c.W * 0.5, c.H, 'rect', ph(k), { name: 'Cover photo' });
  box(c, c.W * 0.5 - 1 * u, 0, 1 * u, c.H, t.fill, 'Divider');
  vs(c, M, c.W * 0.42, M + 8 * u, c.H - M - 8 * u, [
    { s: lab(k, 'kitLbl', 'Media kit 2027'), size: 2.4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.name, size: 10 * u, color: t.ink, face: t.hf, name: 'Name', lines: 2, gap: 1 },
    { s: k.role, size: 2.8 * u, color: t.mut, face: t.bf, name: 'Niche', lines: 2, gap: 1.6 },
    { s: k.handle, size: 2.6 * u, color: t.ink, face: t.lf, name: 'Handle', lines: 1, gap: 3 },
  ], { anchor: 'middle' });
  c.newPage('Audience');
  T(c, lab(k, 'audLbl', 'My audience'), M, M, c.W * 0.5, 5 * u, t.ink, { name: 'Slide title', face: t.hf, lines: 1 });
  const y = statGrid(c, k, t, M, M + 9 * u, c.W - 2 * M, 4, { h: 16 * u, size: 5.6 }) + 6 * u;
  const half = (c.W - 2 * M - 6 * u) / 2;
  bars(c, k, t, M, y, half, { size: 2.3 });
  bars(c, k, t, M + half + 6 * u, y, half, { key: 'top', title: lab(k, 'topLbl', 'Top locations'), size: 2.3 });
  c.newPage('Rates');
  box(c, 0, 0, c.W * 0.36, c.H, t.fill, 'Side panel');
  const ts = th(c, k, c.pal.accent);
  vs(c, M, c.W * 0.36 - 2 * M, M, c.H - M, [
    { s: lab(k, 'ratesLbl', 'Rates & packages'), size: 6.4 * u, color: ts.ink, face: t.hf, name: 'Slide title', lines: 3 },
    { s: lab(k, 'ratesSub', 'Custom bundles available on request.'), size: 2.4 * u, color: ts.ink, face: t.bf, name: 'Rates note', lines: 3, gap: 2 },
    (kk) => contacts(c, k, M, 0, c.W * 0.36 - 2 * M, 2.3 * u * kk, ts.ink, ts.ink),
  ], { anchor: 'middle', gap: 4 });
  rates(c, k, t, c.W * 0.36 + M, M + 2 * u, c.W * 0.64 - 2 * M, { size: 2.8, rh: (c.H - 2 * M - 4 * u) / Math.max(1, L(lab(k, 'rates')).length) });
}

/* ---------------- 16:9 rate card (1 slide, package columns) ---------------- */
export function h5MkRateCard(c: Ctx, k: Copy) {
  const u = c.u, M = 6 * u, t = th(c, k);
  T(c, lab(k, 'ratesLbl', 'Rate card'), M, M, c.W * 0.6, 5.4 * u, t.ink, { name: 'Title', face: t.hf, lines: 1 });
  T(c, [k.name, k.handle].filter(Boolean).join('  ·  '), c.W * 0.5, M + 1.4 * u, c.W * 0.5 - M, 2.4 * u, t.acc, { name: 'Name and handle', face: t.lf, lines: 1, align: 'right' });
  const r = L(lab(k, 'rates'));
  const n = r.length, gap = 2.4 * u, cw = (c.W - 2 * M - gap * (n - 1)) / n, y = M + 11 * u, ch = c.H - y - M - 9 * u;
  r.forEach(([name, price, det], i) => {
    const x = M + i * (cw + gap), hi = i === Math.floor(n / 2);
    const fill = hi ? t.fill : tint(c.pal.accent, t.bg, t.dark ? 0.82 : 0.9);
    box(c, x, y, cw, ch, fill, `Package ${i + 1}`, 1.6 * u, hi ? { shadow: { c: 'rgba(15,23,42,0.2)', x: 0, y: 0.6 * u, blur: 2 * u } } : {});
    const ink = on(c, fill);
    T(c, name, x + 2.4 * u, y + 3 * u, cw - 4.8 * u, 2.8 * u, ink, { name: `Package ${i + 1} name`, face: t.hf, lines: 2 });
    T(c, price, x + 2.4 * u, y + 10 * u, cw - 4.8 * u, 6 * u, ink, { name: `Package ${i + 1} price`, face: t.nf, lines: 1 });
    hr(c, x + 2.4 * u, y + 19 * u, cw - 4.8 * u, mix(ink, fill, 0.7), 0.2 * u, 'Package rule');
    sp(det, ',').filter(Boolean).forEach((s, j) => {
      c.icon('lucide:check', x + 2.4 * u, y + 21.6 * u + j * 4.4 * u, 2.4 * u, ink, 'Check icon');
      T(c, s, x + 5.8 * u, y + 21.6 * u + j * 4.4 * u, cw - 8.2 * u, 2.3 * u, ink, { name: `Package ${i + 1} item ${j + 1}`, lines: 1 });
    });
  });
  contacts(c, k, M, c.H - M - 3 * u, c.W - 2 * M, 2.3 * u, t.mut, t.acc, { dir: 'row' });
}

/* ---------------- 16:9 stats board (2 slides) ---------------- */
export function h5MkStats(c: Ctx, k: Copy) {
  const u = c.u, M = 6 * u, t = th(c, k);
  const fs = c.H * 0.5;
  frame(c, M, M, fs * 0.8, fs * 0.8, 'circle', ph(k), { name: 'Profile photo' });
  vs(c, M, fs * 0.9, M + fs * 0.8 + 3 * u, c.H - M, [
    { s: k.name, size: 4.6 * u, color: t.ink, face: t.hf, name: 'Name', lines: 2 },
    { s: k.role, size: 2.4 * u, color: t.acc, face: t.lf, name: 'Niche', lines: 2, gap: 1 },
    { s: k.handle, size: 2.4 * u, color: t.mut, face: t.bf, name: 'Handle', lines: 1, gap: 1 },
  ], { anchor: 'top' });
  const x = M + fs * 0.9 + 5 * u, w = c.W - x - M;
  const y = statGrid(c, k, t, x, M, w, 3, { h: 17 * u, size: 5.4 }) + 4 * u;
  const half = (w - 5 * u) / 2;
  bars(c, k, t, x, y, half, { size: 2.3 });
  T(c, lab(k, 'splitLbl', 'Audience'), x + half + 5 * u, y, half, 2.3 * u, t.acc, { name: 'Split heading', face: t.lf, lines: 1 });
  donut(c, k, t, x + half + 5 * u + 9 * u, y + 15 * u, 9 * u, x + half + 5 * u + 21 * u, half - 21 * u);
  c.newPage('Work with me');
  c.bg(t.fill);
  const tc = th(c, k, c.pal.accent);
  vs(c, M, c.W * 0.5, M, c.H - M, [
    { s: lab(k, 'ratesLbl', 'Work with me'), size: 8.4 * u, color: tc.ink, face: t.hf, name: 'Slide title', lines: 2 },
    { s: k.body?.split('\n')[0], size: 2.4 * u, color: tc.ink, face: t.bf, name: 'Intro', lines: 5, gap: 2 },
    (kk) => contacts(c, k, M, 0, c.W * 0.45, 2.3 * u * kk, tc.ink, tc.ink),
  ], { anchor: 'middle', gap: 4 });
  const rx = c.W * 0.55, rw = c.W - rx - M;
  box(c, rx - 3 * u, M, rw + 6 * u, c.H - 2 * M, c.pal.surface, 'Rates card', 1.6 * u);
  const tr = th(c, k, c.pal.surface);
  rates(c, k, tr, rx, M + 2 * u, rw, { size: 2.5, rh: (c.H - 2 * M - 4 * u) / Math.max(1, L(lab(k, 'rates')).length) });
}
