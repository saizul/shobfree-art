/**
 * W5-H proposals (A4 / US Letter): six 3-page proposal systems (cover + overview & scope + timeline, investment
 * & sign-off) with distinct covers and inner-page chrome, and five one-pagers. Photo slots are drop-in frames.
 * Copy: brand, head, sub, date, body (overview), items (scope "Title|desc"), stats ("v|l" via labels.stats),
 * labels.client, labels.steps ("Phase|when|detail;…"), labels.price ("Item|amount;…"), labels.total, labels.terms,
 * labels.photo (theme), name/role (signer), phone/email/web.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, hr, vr, sp, lab, on, tint, mix, frame, vmid, r2, mark, contacts, signLine, type Th } from './w5h-kit.ts';

type Style = 'band' | 'rail' | 'minimal' | 'card';
const L = (s?: string) => sp(s, ';').filter(Boolean).map((x) => sp(x));
const ph = (k: Copy, i = 0) => { const l = sp(lab(k, 'photo'), ',').filter(Boolean); return l.length ? l[i % l.length] : undefined; };

/* ---------------- shared inner pages ---------------- */
function chrome(c: Ctx, k: Copy, t: Th, style: Style, page: number, title: string) {
  const u = c.u, M = 8 * u;
  let x0 = M, x1 = c.W - M, y0 = M + 6 * u;
  const y1 = c.H - M - 3 * u;
  if (style === 'band') {
    box(c, 0, 0, c.W, 9 * u, t.fill, 'Header band');
    T(c, k.brand, M, 0, c.W * 0.5, 1.7 * u, t.onFill, { name: 'Header brand', face: t.lf, lines: 1 }).y = r2(4.5 * u - 1.1 * u);
    T(c, title, c.W * 0.5, 4.5 * u - 1.1 * u, c.W * 0.5 - M, 1.7 * u, t.onFill, { name: 'Header title', face: t.lf, lines: 1, align: 'right' });
    y0 = 9 * u + 6 * u;
  } else if (style === 'rail') {
    const rw = c.W * 0.075;
    box(c, 0, 0, rw, c.H, t.fill, 'Side rail');
    T(c, String(page).padStart(2, '0'), 0, M, rw, 3.4 * u, t.onFill, { name: 'Page number', face: t.hf, lines: 1, align: 'center' });
    x0 = rw + 6 * u;
    T(c, k.brand, x0, M - 1 * u, c.W * 0.5, 1.6 * u, t.mut, { name: 'Header brand', face: t.lf, lines: 1 });
  } else if (style === 'minimal') {
    T(c, k.brand, M, M - 1 * u, c.W * 0.5, 1.6 * u, t.ink, { name: 'Header brand', face: t.lf, lines: 1 });
    T(c, title, c.W * 0.5, M - 1 * u, c.W * 0.5 - M, 1.6 * u, t.mut, { name: 'Header title', lines: 1, align: 'right' });
    hr(c, M, M + 2.4 * u, c.W - 2 * M, t.ink, 0.15 * u, 'Header rule');
  } else {
    c.bg(tint(c.pal.accent, c.pal.bg, 0.86));
    box(c, M * 0.6, M * 0.6, c.W - 1.2 * M, c.H - 1.2 * M, c.pal.surface, 'Page card', 1.6 * u);
    x0 = M + 2 * u; x1 = c.W - M - 2 * u; y0 = M + 4 * u;
    T(c, k.brand, x0, M * 0.6 + 2.6 * u, c.W * 0.5, 1.6 * u, t.acc, { name: 'Header brand', face: t.lf, lines: 1 });
  }
  if (style !== 'rail') T(c, `${page}`, x1 - 6 * u, c.H - M + 0.6 * u, 6 * u, 1.6 * u, t.mut, { name: 'Page number', lines: 1, align: 'right' });
  return { x0, x1, y0, y1 };
}
function secHead(c: Ctx, t: Th, x: number, y: number, w: number, num: string, title: string) {
  const u = c.u;
  const n = T(c, num, x, y, 6 * u, 2 * u, t.acc, { name: 'Section number', face: t.lf, lines: 1 });
  const h = T(c, title, x, n.y + n.h + 0.6 * u, w, 4.2 * u, t.ink, { name: 'Section title', face: t.hf, lines: 1 });
  return h.y + h.h + 2 * u;
}
function overviewPage(c: Ctx, k: Copy, t0: Th, style: Style) {
  const u = c.u;
  c.newPage('Overview & scope');
  const g = chrome(c, k, t0, style, 2, lab(k, 'p2', 'Overview'));
  const t = style === 'card' ? th(c, k, c.pal.surface) : t0;
  const W = g.x1 - g.x0;
  let y = secHead(c, t, g.x0, g.y0, W, '01', lab(k, 'h1', 'Project overview'));
  const ov = vs(c, g.x0, W * 0.9, y, y + c.H * 0.2, (k.body ?? '').split('\n').filter(Boolean).map((s, i) => ({ s, size: 2.1 * u, color: t.ink, face: { ...t.bf, lineH: 1.6 }, name: `Overview ${i + 1}`, gap: 1.2 })), { anchor: 'top' });
  y = ov.bottom + 4 * u;
  const st = L(lab(k, 'stats'));
  if (st.length) {
    const gap = 2 * u, sw = (W - gap * (st.length - 1)) / st.length, sh = 14 * u;
    st.forEach(([v, l], i) => {
      const x = g.x0 + i * (sw + gap);
      const fill = i === 0 ? t.fill : tint(c.pal.accent, style === 'card' ? c.pal.surface : c.pal.bg, 0.86);
      box(c, x, y, sw, sh, fill, `Stat ${i + 1} tile`, 1.2 * u);
      const ink = on(c, fill);
      T(c, v, x + 2 * u, y + 2.2 * u, sw - 4 * u, 5.2 * u, ink, { name: `Stat ${i + 1} value`, face: t.nf, lines: 1 });
      T(c, l, x + 2 * u, y + 8.8 * u, sw - 4 * u, 1.8 * u, ink, { name: `Stat ${i + 1} label`, lines: 2 });
    });
    y += sh + 5 * u;
  }
  y = secHead(c, t, g.x0, y, W, '02', lab(k, 'h2', 'Scope of work'));
  const it = (k.items ?? []).map((s) => sp(s));
  const cols = 2, gap = 2.4 * u, cw = (W - gap) / cols, rows = Math.ceil(it.length / cols);
  const ch = Math.min(26 * u, (g.y1 - y - gap * (rows - 1)) / rows);
  it.forEach(([h, d], i) => {
    const x = g.x0 + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
    const bg = style === 'card' ? c.pal.surface : c.pal.bg;
    box(c, x, yy, cw, ch, bg, `Scope ${i + 1} card`, 1 * u, { stroke: { c: t.line, w: 0.12 * u } });
    box(c, x, yy, 0.6 * u, ch, t.fill, `Scope ${i + 1} accent`);
    T(c, String(i + 1).padStart(2, '0'), x + 2.6 * u, yy + 2 * u, 6 * u, 1.7 * u, t.acc, { name: `Scope ${i + 1} number`, face: t.lf, lines: 1 });
    const a = T(c, h, x + 2.6 * u, yy + 5 * u, cw - 5 * u, 2.9 * u, t.ink, { name: `Scope ${i + 1} title`, face: t.hf, lines: 2 });
    if (d) T(c, d, x + 2.6 * u, a.y + a.h + 1 * u, cw - 5 * u, 1.9 * u, t.mut, { name: `Scope ${i + 1} detail`, lines: 5, maxH: yy + ch - a.y - a.h - 2 * u });
  });
}
function investPage(c: Ctx, k: Copy, t0: Th, style: Style) {
  const u = c.u;
  c.newPage('Timeline & investment');
  const g = chrome(c, k, t0, style, 3, lab(k, 'p3', 'Timeline & investment'));
  const t = style === 'card' ? th(c, k, c.pal.surface) : t0;
  const W = g.x1 - g.x0;
  let y = secHead(c, t, g.x0, g.y0, W, '03', lab(k, 'h3', 'Timeline'));
  const steps = L(lab(k, 'steps'));
  const n = steps.length, sw = W / n;
  hr(c, g.x0 + sw / 2, y + 2.4 * u, W - sw, mix(t.fill, t.bg, 0.4), 0.3 * u, 'Timeline line');
  steps.forEach(([p, when, d], i) => {
    const cx = g.x0 + sw * (i + 0.5);
    c.circle(cx, y + 2.4 * u, 2.4 * u, t.fill, `Phase ${i + 1} dot`);
    vmid(T(c, String(i + 1), cx - 2.4 * u, 0, 4.8 * u, 1.9 * u, t.onFill, { name: `Phase ${i + 1} number`, face: t.hf, lines: 1, align: 'center' }), y + 2.4 * u);
    const a = T(c, p, cx - sw / 2 + 0.8 * u, y + 6.4 * u, sw - 1.6 * u, 2.4 * u, t.ink, { name: `Phase ${i + 1} title`, face: t.hf, lines: 2, align: 'center' });
    const b = T(c, when, cx - sw / 2 + 0.8 * u, a.y + a.h + 0.5 * u, sw - 1.6 * u, 1.6 * u, t.acc, { name: `Phase ${i + 1} timing`, face: t.lf, lines: 2, align: 'center' });
    if (d) T(c, d, cx - sw / 2 + 0.8 * u, b.y + b.h + 0.5 * u, sw - 1.6 * u, 1.7 * u, t.mut, { name: `Phase ${i + 1} detail`, lines: 3, align: 'center' });
  });
  y += 24 * u;
  y = secHead(c, t, g.x0, y, W, '04', lab(k, 'h4', 'Investment'));
  const pr = L(lab(k, 'price'));
  const rh = 5.4 * u;
  pr.forEach(([a, b], i) => {
    const yy = y + i * rh;
    T(c, a, g.x0, yy + 1.4 * u, W * 0.7, 2.05 * u, t.ink, { name: `Price item ${i + 1}`, lines: 1 });
    T(c, b, g.x0 + W * 0.7, yy + 1.4 * u, W * 0.3, 2.05 * u, t.ink, { name: `Price ${i + 1}`, lines: 1, align: 'right' });
    hr(c, g.x0, yy + rh, W, t.line, 0.1 * u, 'Price rule');
  });
  y += pr.length * rh + 1.4 * u;
  box(c, g.x0, y, W, 6 * u, t.fill, 'Total bar', 0.8 * u);
  vmid(T(c, lab(k, 'totalLbl', 'Total investment'), g.x0 + 2 * u, 0, W * 0.6, 1.9 * u, t.onFill, { name: 'Total label', face: t.lf, lines: 1 }), y + 3 * u);
  vmid(T(c, lab(k, 'total'), g.x0 + W * 0.5, 0, W * 0.5 - 2 * u, 2.8 * u, t.onFill, { name: 'Total amount', face: t.nf, lines: 1, align: 'right' }), y + 3 * u);
  y += 10 * u;
  y = secHead(c, t, g.x0, y, W, '05', lab(k, 'h5', 'Next steps'));
  const terms = T(c, lab(k, 'terms', 'This proposal is valid for 30 days. Sign below to approve and we will book your kick-off meeting.'), g.x0, y, W, 1.95 * u, t.ink, { name: 'Terms', lines: 5, face: { ...t.bf, lineH: 1.55 } });
  const sy = Math.max(terms.y + terms.h + 10 * u, g.y1 - 12 * u);
  const half = (W - 6 * u) / 2;
  signLine(c, g.x0, sy, half, `${lab(k, 'client', 'Client')} — signature & date`, t, 1.5 * u);
  signLine(c, g.x0 + half + 6 * u, sy, half, `${k.name ?? k.brand}${k.role ? ', ' + k.role : ''}`, t, 1.5 * u);
  contacts(c, k, g.x0, sy + 5.4 * u, W, 1.45 * u, t.mut, t.acc, { dir: 'row' });
}
function prepared(c: Ctx, k: Copy, x: number, y: number, w: number, ink: string, mut: string, t: Th, align: 'left' | 'center' | 'right' = 'left') {
  const u = c.u;
  return vs(c, x, w, y, y + 14 * u, [
    { s: lab(k, 'prepLbl', 'Prepared for'), size: 1.5 * u, color: mut, face: t.lf, name: 'Prepared for label', lines: 1 },
    { s: lab(k, 'client'), size: 2.2 * u, color: ink, face: t.hf, name: 'Client', lines: 1, gap: 0.5 },
    { s: [k.date, k.brand].filter(Boolean).join('  ·  '), size: 1.6 * u, color: mut, face: t.bf, name: 'Date and author', lines: 1, gap: 1 },
  ], { align, anchor: 'top' });
}

/* ---------------- 3-page systems: covers ---------------- */
export function h5PrBlock(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k);
  const style = (lab(k, 'style', 'band') as Style);
  c.bg(t.fill);
  frame(c, 0, 0, c.W, c.H * 0.5, 'rect', ph(k), { name: 'Cover photo' });
  const tc = th(c, k, c.pal.accent);
  mark(c, M, c.H * 0.5 + 5 * u, 5 * u, tc.ink, Number(lab(k, 'mark', '0')), 'Brand mark');
  vs(c, M, c.W - 2 * M, c.H * 0.5 + 14 * u, c.H * 0.84, [
    { s: k.kicker ?? 'Proposal', size: 1.9 * u, color: tc.ink, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: tc.ink, face: t.hf, name: 'Title', lines: 3, gap: 1 },
    { s: k.sub, size: 2.2 * u, color: tc.ink, face: t.bf, name: 'Subtitle', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  prepared(c, k, M, c.H - M - 9 * u, c.W * 0.6, tc.ink, tc.ink, t);
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}
export function h5PrSplit(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), pw = c.W * 0.44;
  const style = (lab(k, 'style', 'rail') as Style);
  frame(c, 0, 0, pw, c.H, 'rect', ph(k), { name: 'Cover photo' });
  box(c, pw, 0, 1.2 * u, c.H, t.fill, 'Divider');
  const x = pw + 7 * u, w = c.W - x - M;
  T(c, k.brand, x, M, w, 1.8 * u, t.acc, { name: 'Brand', face: t.lf, lines: 1 });
  vs(c, x, w, c.H * 0.3, c.H * 0.7, [
    { s: k.kicker ?? 'Proposal', size: 1.9 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 1 },
    (kk) => [box(c, x, 0, 10 * u, 0.6 * u, t.fill, 'Title rule')],
    { s: k.sub, size: 2 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 4, gap: 2 },
  ], { anchor: 'top', gap: 2.4 });
  prepared(c, k, x, c.H - M - 10 * u, w, t.ink, t.mut, t);
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}
export function h5PrMinimal(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k);
  const style = (lab(k, 'style', 'minimal') as Style);
  T(c, k.brand, M, M, c.W * 0.5, 1.8 * u, t.ink, { name: 'Brand', face: t.lf, lines: 1 });
  T(c, k.date, c.W * 0.5, M, c.W * 0.5 - M, 1.6 * u, t.mut, { name: 'Date', lines: 1, align: 'right' });
  hr(c, M, M + 3 * u, c.W - 2 * M, t.ink, 0.2 * u, 'Top rule');
  const big = T(c, lab(k, 'big', 'Proposal'), M - 0.6 * u, c.H * 0.14, c.W - 2 * M, 12 * u, t.acc, { name: 'Big word', face: t.hf, lines: 1 });
  vs(c, M, c.W * 0.7, big.y + big.h + 6 * u, c.H * 0.7, [
    { s: k.head, size: 4.8 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3 },
    { s: k.sub, size: 2 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2 },
  ], { anchor: 'top' });
  const gy = c.H * 0.72;
  for (let i = 0; i < 6; i++) box(c, M + i * ((c.W - 2 * M) / 6), gy, (c.W - 2 * M) / 6 - 1 * u, 1 * u, i === 0 ? t.fill : tint(c.pal.accent, c.pal.bg, 0.8), 'Grid tick');
  prepared(c, k, M, gy + 5 * u, c.W * 0.5, t.ink, t.mut, t);
  hr(c, M, c.H - M, c.W - 2 * M, t.ink, 0.2 * u, 'Bottom rule');
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}
export function h5PrArch(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), cx = c.W / 2;
  const style = (lab(k, 'style', 'card') as Style);
  c.bg(tint(c.pal.accent, c.pal.bg, 0.9));
  const fw = c.W * 0.52, fh = c.H * 0.4;
  frame(c, cx - fw / 2, M + 8 * u, fw, fh, 'arch', ph(k), { name: 'Cover photo' });
  const t2 = th(c, k, tint(c.pal.accent, c.pal.bg, 0.9));
  T(c, k.brand, M, M, c.W - 2 * M, 1.7 * u, t2.acc, { name: 'Brand', face: t.lf, lines: 1, align: 'center' });
  vs(c, M * 1.5, c.W - 3 * M, M + 8 * u + fh + 6 * u, c.H * 0.84, [
    { s: k.kicker ?? 'A proposal for', size: 1.8 * u, color: t2.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: t2.ink, face: t.hf, name: 'Title', lines: 3, gap: 1 },
    { s: k.sub, size: 2 * u, color: t2.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 1.6 },
  ], { align: 'center', anchor: 'top' });
  prepared(c, k, M, c.H - M - 9 * u, c.W - 2 * M, t2.ink, t2.mut, t, 'center');
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}
export function h5PrGeo(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k);
  const style = (lab(k, 'style', 'band') as Style);
  const s = c.W / 4;
  const cols = [c.pal.accent, c.pal.accent2, mix(c.pal.accent, c.pal.bg, 0.5), mix(c.pal.accent2, '#000000', 0.2)];
  for (let i = 0; i < 8; i++) {
    const x = (i % 4) * s, y = Math.floor(i / 4) * s, col = cols[(i * 3) % 4]!;
    const kind = (i * 5) % 4;
    if (kind === 0) c.rect(x, y, s, s, col, 'Pattern tile');
    else if (kind === 1) c.path(x, y, s, s, `M0 ${s}A${s} ${s} 0 0 1 ${s} 0V${s}Z`, col, 'Pattern quarter');
    else if (kind === 2) c.circle(x + s / 2, y + s / 2, s / 2, col, 'Pattern circle');
    else c.path(x, y, s, s, `M0 0H${s}L0 ${s}Z`, col, 'Pattern triangle');
  }
  vs(c, M, c.W - 2 * M, 2 * s + 8 * u, c.H * 0.82, [
    { s: k.kicker ?? 'Proposal', size: 1.9 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1 },
    { s: k.sub, size: 2.1 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  prepared(c, k, M, c.H - M - 9 * u, c.W * 0.6, t.ink, t.mut, t);
  mark(c, c.W - M - 6 * u, c.H - M - 6 * u, 6 * u, t.fill, Number(lab(k, 'mark', '2')), 'Brand mark');
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}
export function h5PrBand(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k);
  const style = (lab(k, 'style', 'minimal') as Style);
  c.bg(t.ink === c.pal.ink ? c.pal.bg : c.pal.bg);
  const by = c.H * 0.56;
  frame(c, 0, by, c.W, c.H - by, 'rect', ph(k), { name: 'Cover photo' });
  c.path(0, by - 8 * u, c.W, 16 * u, `M0 0H${r2(c.W)}V${r2(8 * u)}L0 ${r2(16 * u)}Z`, t.fill, 'Diagonal band');
  mark(c, M, M, 5 * u, t.fill, Number(lab(k, 'mark', '3')), 'Brand mark');
  T(c, k.brand, M + 7 * u, M + 1.4 * u, c.W * 0.5, 1.8 * u, t.ink, { name: 'Brand', face: t.lf, lines: 1 });
  vs(c, M, c.W - 2 * M, c.H * 0.13, by - 28 * u, [
    { s: k.kicker ?? 'Proposal', size: 1.9 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 6.4 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1 },
    { s: k.sub, size: 2.1 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  prepared(c, k, M, by - 26 * u, c.W * 0.6, t.ink, t.mut, t);
  overviewPage(c, k, t, style); investPage(c, k, t, style);
}

/* ---------------- one-pagers ---------------- */
function onePagerHead(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, o: { ink?: string; mut?: string; acc?: string; size?: number } = {}) {
  const u = c.u;
  return vs(c, x, w, y, y + 26 * u, [
    { s: k.kicker ?? 'One-page proposal', size: 1.8 * u, color: o.acc ?? t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: (o.size ?? 5) * u, color: o.ink ?? t.ink, face: t.hf, name: 'Title', lines: 3, gap: 0.8 },
    { s: k.sub, size: 1.9 * u, color: o.mut ?? t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 1.2 },
  ], { anchor: 'top' }).bottom;
}
function sectionText(c: Ctx, t: Th, x: number, y: number, w: number, h: string, body: string, o: { ink?: string; mut?: string; acc?: string; num?: string } = {}) {
  const u = c.u;
  const a = T(c, o.num ? `${o.num}  ${h}` : h, x, y, w, 1.9 * u, o.acc ?? t.acc, { name: `${h} heading`, face: t.lf, lines: 1 });
  const b = T(c, body, x, a.y + a.h + 0.8 * u, w, 1.9 * u, o.ink ?? t.ink, { name: `${h} text`, lines: 9, face: { ...t.bf, lineH: 1.55 } });
  return b.y + b.h;
}
export function h5OneColumns(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), W = c.W - 2 * M;
  brandTop(c, k, t, M);
  let y = onePagerHead(c, k, t, M, M + 9 * u, W * 0.8) + 3 * u;
  const intro = T(c, k.body, M, y, W, 2.2 * u, t.ink, { name: 'Introduction', lines: 6, face: { ...t.bf, lineH: 1.6 } });
  y = intro.y + intro.h + 4 * u;
  const it = (k.items ?? []).map((s) => sp(s)).slice(0, 3);
  const gap = 3 * u, cw = (W - gap * 2) / 3;
  let yb = y;
  it.forEach(([h, d], i) => {
    const x = M + i * (cw + gap);
    box(c, x, y, cw, 0.6 * u, i === 1 ? c.pal.accent2 : t.fill, 'Column rule');
    yb = Math.max(yb, sectionText(c, t, x, y + 2.4 * u, cw, h!, d ?? '', { num: String(i + 1).padStart(2, '0') }));
  });
  y = Math.max(yb + 5 * u, c.H - M - Math.max(20 * u, L(lab(k, 'price')).length * 4 * u + 12 * u) - 8 * u);
  priceBox(c, k, t, M, y, W);
}
function brandTop(c: Ctx, k: Copy, t: Th, M: number) {
  const u = c.u;
  mark(c, M, M, 4 * u, t.fill, Number(lab(k, 'mark', '0')), 'Brand mark');
  T(c, k.brand, M + 5.6 * u, M + 1 * u, c.W * 0.45, 1.7 * u, t.ink, { name: 'Brand', face: t.lf, lines: 1 });
  T(c, [lab(k, 'client') ? `For ${lab(k, 'client')}` : '', k.date].filter(Boolean).join('  ·  '), c.W * 0.45, M + 1 * u, c.W * 0.55 - M, 1.6 * u, t.mut, { name: 'Client and date', lines: 1, align: 'right' });
}
function priceBox(c: Ctx, k: Copy, t: Th, x: number, y: number, W: number) {
  const u = c.u;
  const pr = L(lab(k, 'price'));
  const bh = Math.max(20 * u, pr.length * 4 * u + 12 * u);
  y = Math.min(y, c.H - 5 * u - bh - 7 * u);
  const fill = tint(c.pal.accent, c.pal.bg, 0.88);
  box(c, x, y, W, bh, fill, 'Investment box', 1.4 * u);
  const ink = on(c, fill);
  T(c, lab(k, 'h4', 'Investment'), x + 3 * u, y + 2.6 * u, W * 0.4, 1.7 * u, ink, { name: 'Investment heading', face: t.lf, lines: 1 });
  pr.forEach(([a, b], i) => {
    const yy = y + 6.6 * u + i * 4 * u;
    T(c, a, x + 3 * u, yy, W * 0.42, 1.65 * u, ink, { name: `Price item ${i + 1}`, lines: 1 });
    T(c, b, x + 3 * u + W * 0.42, yy, W * 0.14, 1.65 * u, ink, { name: `Price ${i + 1}`, lines: 1, align: 'right' });
  });
  const tx = x + W * 0.64;
  vr(c, tx - 2 * u, y + 3 * u, bh - 6 * u, mix(ink, fill, 0.7), 0.12 * u, 'Divider');
  T(c, lab(k, 'totalLbl', 'Total'), tx, y + 3 * u, W * 0.33, 1.6 * u, ink, { name: 'Total label', face: t.lf, lines: 1 });
  T(c, lab(k, 'total'), tx, y + 6 * u, W * 0.33, 4.4 * u, ink, { name: 'Total amount', face: t.nf, lines: 1 });
  const cta = T(c, k.cta ?? 'Approve by reply to start', tx, y + 12 * u, W * 0.33, 1.5 * u, ink, { name: 'Call to action', lines: 2 });
  if (bh < 16 * u) cta.y = r2(y + 12 * u);
  void cta;
  contacts(c, k, x, y + bh + 4 * u, W, 1.45 * u, t.mut, t.acc, { dir: 'row' });
}
export function h5OneSidebar(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, sw = c.W * 0.32;
  const side = c.pal.accent;
  box(c, 0, 0, sw, c.H, side, 'Sidebar');
  const ts = th(c, k, side), t = th(c, k);
  const x = 4.6 * u, w = sw - 9 * u;
  mark(c, x, M, 5 * u, ts.ink, Number(lab(k, 'mark', '1')), 'Brand mark');
  T(c, k.brand, x, M + 7 * u, w, 2.2 * u, ts.ink, { name: 'Brand', face: t.hf, lines: 2 });
  const st = L(lab(k, 'stats'));
  let y = c.H * 0.24;
  st.forEach(([v, l], i) => {
    T(c, v, x, y, w, 5 * u, ts.ink, { name: `Stat ${i + 1} value`, face: t.nf, lines: 1 });
    const lt = T(c, l, x, y + 6.4 * u, w, 1.6 * u, ts.ink, { name: `Stat ${i + 1} label`, lines: 2 });
    y = lt.y + lt.h + 2 * u;
    hr(c, x, y, w, mix(ts.ink, side, 0.6), 0.12 * u, 'Stat rule');
    y += 3 * u;
  });
  T(c, lab(k, 'prepLbl', 'Prepared for'), x, c.H - M - 12 * u, w, 1.5 * u, ts.ink, { name: 'Prepared for label', face: t.lf, lines: 1 });
  T(c, lab(k, 'client'), x, c.H - M - 9 * u, w, 2 * u, ts.ink, { name: 'Client', face: t.hf, lines: 2 });
  T(c, k.date, x, c.H - M - 3 * u, w, 1.5 * u, ts.ink, { name: 'Date', lines: 1 });
  const X = sw + 6 * u, W = c.W - X - M;
  let yy = onePagerHead(c, k, t, X, M, W) + 3 * u;
  yy = sectionText(c, t, X, yy, W, lab(k, 'h1', 'The opportunity'), k.body ?? '') + 3 * u;
  const it = (k.items ?? []).map((s) => sp(s));
  T(c, lab(k, 'h2', 'What we will do'), X, yy, W, 1.7 * u, t.acc, { name: 'Scope heading', face: t.lf, lines: 1 });
  yy += 4 * u;
  it.forEach(([h, d], i) => {
    c.circle(X + 1.6 * u, yy + 1.6 * u, 1.6 * u, t.fill, 'Step dot');
    vmid(T(c, String(i + 1), X, 0, 3.2 * u, 1.5 * u, t.onFill, { name: 'Step number', face: t.hf, lines: 1, align: 'center' }), yy + 1.6 * u);
    const a = T(c, h, X + 5 * u, yy, W - 5 * u, 1.9 * u, t.ink, { name: `Scope ${i + 1} title`, face: t.hf, lines: 1 });
    const b = d ? T(c, d, X + 5 * u, a.y + a.h + 0.4 * u, W - 5 * u, 1.6 * u, t.mut, { name: `Scope ${i + 1} detail`, lines: 2 }) : a;
    yy = b.y + b.h + 2.2 * u;
  });
  yy += 1 * u;
  const pr = L(lab(k, 'price'));
  T(c, lab(k, 'h4', 'Investment'), X, yy, W, 1.7 * u, t.acc, { name: 'Investment heading', face: t.lf, lines: 1 });
  yy += 4 * u;
  pr.forEach(([a, b], i) => {
    T(c, a, X, yy, W * 0.7, 1.65 * u, t.ink, { name: `Price item ${i + 1}`, lines: 1 });
    T(c, b, X + W * 0.7, yy, W * 0.3, 1.65 * u, t.ink, { name: `Price ${i + 1}`, lines: 1, align: 'right' });
    yy += 3.2 * u;
    hr(c, X, yy - 0.6 * u, W, t.line, 0.1 * u, 'Price rule');
  });
  box(c, X, yy + 0.6 * u, W, 5.6 * u, t.fill, 'Total bar', 0.8 * u);
  vmid(T(c, lab(k, 'totalLbl', 'Total'), X + 2 * u, 0, W * 0.5, 1.7 * u, t.onFill, { name: 'Total label', face: t.lf, lines: 1 }), yy + 3.4 * u);
  vmid(T(c, lab(k, 'total'), X + W * 0.4, 0, W * 0.6 - 2 * u, 2.6 * u, t.onFill, { name: 'Total amount', face: t.nf, lines: 1, align: 'right' }), yy + 3.4 * u);
  contacts(c, k, X, c.H - M - 2 * u, W, 1.4 * u, t.mut, t.acc, { dir: 'row' });
}
export function h5OneHero(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), W = c.W - 2 * M, hh = c.H * 0.33;
  frame(c, 0, 0, c.W, hh, 'rect', ph(k), { name: 'Hero photo' });
  const pw = W * 0.78, py = hh - 12 * u;
  box(c, M, py, pw, 26 * u, c.pal.surface, 'Title panel', 1.2 * u, { shadow: { c: 'rgba(15,23,42,0.16)', x: 0, y: 0.6 * u, blur: 2.4 * u } });
  const tp = th(c, k, c.pal.surface);
  vs(c, M + 3 * u, pw - 6 * u, py + 3 * u, py + 23 * u, [
    { s: k.kicker ?? 'Proposal', size: 1.7 * u, color: tp.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 4.4 * u, color: tp.ink, face: t.hf, name: 'Title', lines: 2, gap: 0.6 },
    { s: [lab(k, 'client') ? `For ${lab(k, 'client')}` : '', k.date, k.brand].filter(Boolean).join('  ·  '), size: 1.6 * u, color: tp.mut, face: t.bf, name: 'Client and date', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  let y = py + 30 * u;
  const it = (k.items ?? []).map((s) => sp(s));
  const half = (W - 4 * u) / 2;
  const left = sectionText(c, t, M, y, half, lab(k, 'h1', 'Overview'), k.body ?? '');
  let ry = y;
  T(c, lab(k, 'h2', 'Deliverables'), M + half + 4 * u, ry, half, 1.7 * u, t.acc, { name: 'Deliverables heading', face: t.lf, lines: 1 });
  ry += 3.6 * u;
  it.forEach(([h, d], i) => {
    c.circle(M + half + 4.8 * u, ry + 1.1 * u, 0.5 * u, t.fill, 'Bullet');
    const a = T(c, d ? `${h} — ${d}` : h, M + half + 6.4 * u, ry, half - 2.4 * u, 1.9 * u, t.ink, { name: `Deliverable ${i + 1}`, lines: 2 });
    ry = a.y + a.h + 1.2 * u;
  });
  y = Math.max(Math.max(left, ry) + 5 * u, c.H - M - Math.max(20 * u, L(lab(k, 'price')).length * 4 * u + 12 * u) - 8 * u);
  priceBox(c, k, t, M, y, W);
}
export function h5OneGrid(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), W = c.W - 2 * M;
  c.bg(c.pal.bg2);
  brandTop(c, k, t, M);
  let y = onePagerHead(c, k, th(c, k, c.pal.bg2), M, M + 9 * u, W * 0.85, { size: 5.4 }) + 3 * u;
  const it = (k.items ?? []).map((s) => sp(s)).slice(0, 4);
  const gap = 2.4 * u, cw = (W - gap) / 2, ch = Math.min(26 * u, (c.H - M - y - 50 * u) / 2);
  it.forEach(([h, d], i) => {
    const x = M + (i % 2) * (cw + gap), yy = y + Math.floor(i / 2) * (ch + gap);
    const fill = i === 0 ? t.fill : c.pal.surface;
    box(c, x, yy, cw, ch, fill, `Card ${i + 1}`, 1.6 * u);
    const tf = th(c, k, fill);
    T(c, String(i + 1).padStart(2, '0'), x + 3 * u, yy + 2.6 * u, 10 * u, 3 * u, i === 0 ? tf.ink : tf.acc, { name: `Card ${i + 1} number`, face: t.nf, lines: 1 });
    const a = T(c, h, x + 3 * u, yy + 7.2 * u, cw - 6 * u, 2.4 * u, tf.ink, { name: `Card ${i + 1} title`, face: t.hf, lines: 1 });
    if (d) T(c, d, x + 3 * u, a.y + a.h + 1 * u, cw - 6 * u, 1.65 * u, tf.ink, { name: `Card ${i + 1} text`, lines: 5, maxH: yy + ch - a.y - a.h - 3 * u });
  });
  y += Math.ceil(it.length / 2) * (ch + gap) + 3 * u;
  const steps = L(lab(k, 'steps'));
  const sw = W / Math.max(1, steps.length);
  steps.forEach(([p, when], i) => {
    const x = M + i * sw;
    c.path(x, y, sw - 0.4 * u, 7 * u, `M0 0H${r2(sw - 2.4 * u)}L${r2(sw - 0.4 * u)} ${r2(3.5 * u)}L${r2(sw - 2.4 * u)} ${r2(7 * u)}H0L${i ? r2(2 * u) : 0} ${r2(3.5 * u)}Z`, i % 2 ? mix(c.pal.accent, c.pal.bg2, 0.35) : c.pal.accent, `Phase ${i + 1}`);
    const ink = on(c, i % 2 ? mix(c.pal.accent, c.pal.bg2, 0.35) : c.pal.accent);
    vmid(T(c, `${p} · ${when}`, x + 2.6 * u, 0, sw - 5.4 * u, 1.5 * u, ink, { name: `Phase ${i + 1} label`, face: t.lf, lines: 1, align: 'center' }), y + 3.5 * u);
  });
  y += 11 * u;
  priceBox(c, k, th(c, k, c.pal.bg2), M, y, W);
}
export function h5OneQuote(c: Ctx, k: Copy) {
  const u = c.u, M = 8 * u, t = th(c, k), W = c.W - 2 * M;
  box(c, 0, 0, c.W, 22 * u, t.ink === c.pal.ink ? mix(c.pal.ink, '#000000', 0.1) : c.pal.ink, 'Header block');
  const th_ = th(c, k, mix(c.pal.ink, '#000000', 0.1));
  mark(c, M, 7 * u, 5 * u, c.pal.accent2, Number(lab(k, 'mark', '4')), 'Brand mark');
  T(c, k.brand, M + 7 * u, 8.2 * u, c.W * 0.4, 2 * u, th_.ink, { name: 'Brand', face: t.hf, lines: 1 });
  T(c, lab(k, 'big', 'Quote'), c.W * 0.5, 5.6 * u, c.W * 0.5 - M, 6 * u, th_.ink, { name: 'Document type', face: t.hf, lines: 1, align: 'right' });
  T(c, lab(k, 'ref', 'Ref. Q-2027-014'), c.W * 0.5, 13.6 * u, c.W * 0.5 - M, 1.6 * u, th_.ink, { name: 'Reference', lines: 1, align: 'right' });
  let y = 28 * u;
  const half = (W - 4 * u) / 2;
  T(c, lab(k, 'prepLbl', 'Prepared for'), M, y, half, 1.5 * u, t.acc, { name: 'Client label', face: t.lf, lines: 1 });
  T(c, lab(k, 'client'), M, y + 3 * u, half, 2.2 * u, t.ink, { name: 'Client', face: t.hf, lines: 1 });
  T(c, lab(k, 'clientAddr'), M, y + 6.6 * u, half, 1.6 * u, t.mut, { name: 'Client address', lines: 2 });
  T(c, lab(k, 'dateLbl', 'Date'), M + half + 4 * u, y, half, 1.5 * u, t.acc, { name: 'Date label', face: t.lf, lines: 1 });
  T(c, k.date, M + half + 4 * u, y + 3 * u, half, 1.8 * u, t.ink, { name: 'Date', lines: 1 });
  T(c, lab(k, 'valid', 'Valid for 30 days'), M + half + 4 * u, y + 6.6 * u, half, 1.6 * u, t.mut, { name: 'Validity', lines: 1 });
  y += 14 * u;
  const hd = T(c, k.head, M, y, W, 3.4 * u, t.ink, { name: 'Project title', face: t.hf, lines: 2 });
  const ds = T(c, k.body, M, hd.y + hd.h + 1 * u, W, 1.7 * u, t.mut, { name: 'Project summary', lines: 4, face: { ...t.bf, lineH: 1.55 } });
  y = ds.y + ds.h + 3 * u;
  // table
  const rows = L(lab(k, 'price'));
  const rh = 5 * u;
  box(c, M, y, W, rh, t.fill, 'Table header', 0.6 * u);
  const cols = sp(lab(k, 'cols', 'Description|Qty|Rate|Amount'));
  const fx = [0, 0.58, 0.72, 0.86];
  cols.forEach((s, i) => vmid(T(c, s, M + fx[i]! * W + 1.6 * u, 0, (i < 3 ? fx[i + 1]! - fx[i]! : 0.14) * W - 3.2 * u, 1.5 * u, t.onFill, { name: `Column ${i + 1}`, face: t.lf, lines: 1, align: i ? 'right' : 'left' }), y + rh / 2));
  y += rh;
  rows.forEach((r, ri) => {
    if (ri % 2) box(c, M, y, W, rh, tint(c.pal.accent, c.pal.bg, 0.92), 'Row band');
    r.forEach((s, i) => vmid(T(c, s, M + fx[i]! * W + 1.6 * u, 0, (i < 3 ? fx[i + 1]! - fx[i]! : 0.14) * W - 3.2 * u, 1.6 * u, i ? t.ink : t.ink, { name: `Row ${ri + 1} cell ${i + 1}`, lines: 1, align: i ? 'right' : 'left' }), y + rh / 2));
    y += rh;
  });
  hr(c, M, y, W, t.ink, 0.15 * u, 'Table rule');
  y += 2 * u;
  const tl = sp(lab(k, 'totals', 'Subtotal|—;Tax|—'), ';');
  tl.forEach((s, i) => {
    const [a, b] = sp(s);
    T(c, a, M + W * 0.58, y + i * 3.4 * u, W * 0.24, 1.6 * u, t.mut, { name: `Total line ${i + 1} label`, lines: 1, align: 'right' });
    T(c, b, M + W * 0.82, y + i * 3.4 * u, W * 0.18 - 1.6 * u, 1.6 * u, t.ink, { name: `Total line ${i + 1}`, lines: 1, align: 'right' });
  });
  y += tl.length * 3.4 * u + 1 * u;
  box(c, M + W * 0.56, y, W * 0.44, 6 * u, t.fill, 'Total bar', 0.6 * u);
  vmid(T(c, lab(k, 'totalLbl', 'Total'), M + W * 0.56 + 2 * u, 0, W * 0.18, 1.7 * u, t.onFill, { name: 'Total label', face: t.lf, lines: 1 }), y + 3 * u);
  vmid(T(c, lab(k, 'total'), M + W * 0.72, 0, W * 0.28 - 2 * u, 2.6 * u, t.onFill, { name: 'Total amount', face: t.nf, lines: 1, align: 'right' }), y + 3 * u);
  y += 10 * u;
  const terms = T(c, lab(k, 'terms'), M, y, W * 0.5, 1.5 * u, t.mut, { name: 'Terms', lines: 6, face: { ...t.bf, lineH: 1.5 } });
  const sy = Math.max(terms.y + terms.h + 6 * u, c.H - M - 12 * u);
  signLine(c, M, sy, half, lab(k, 'accept', 'Accepted by (name, signature, date)'), t, 1.4 * u);
  contacts(c, k, M, c.H - M - 2 * u, W, 1.4 * u, t.mut, t.acc, { dir: 'row' });
}
