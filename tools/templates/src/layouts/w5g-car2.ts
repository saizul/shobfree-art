/**
 * W5-G carousels II: growing checklist (clipboard), lesson quotes, toolkit / resources, timeline, comparison,
 * glossary (dictionary thumb index), FAQ chat, photo story. Static multi-page (5–10 slides).
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, F, hf, mix, withAlpha, contrast, rr, poly, checkD, crossD, bubbleD, scrim,
  stack, line1, rows, chrome, swipe, pick, ink, acc, card, tile, frame, bleed, blob, quarterD,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };
const its = (k: Copy, max = 8) => rows(k.items).slice(0, max);
const page = (c: Ctx, i: number, name: string, bg: string) => { if (i) c.newPage(name, bg); else { c.page.name = name; c.bg(bg); } };

/* =====================================================================================
 * 9. Growing checklist — a clipboard whose list fills in slide by slide
 * ===================================================================================== */
export function g5Checklist(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const list = its(k, 7);
  const n = list.length + 2;
  const M = 7 * u;
  const bg = pal.accent;
  const paper = '#ffffff', pi = pick(paper, [pal.ink, '#1f2937']), pm = pick(paper, [pal.muted, '#4b5563']);
  const board = (i: number, name: string, upto: number) => {
    page(c, i, name, bg);
    c.path(-W * 0.2, -H * 0.1, W * 0.8, W * 0.8, blob(W * 0.8, W * 0.8, c.r, 7, 0.15), withAlpha(pal.onAccent, 0.08), 'Blob');
    const bx = M, by = M + 4 * u, bw = W - 2 * M, bh = H - by - M;
    c.rect(bx, by, bw, bh, mix(pal.accent2, '#7c5a3a', 0.55), 'Clipboard', { radius: 2.5 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1 * u, blur: 4 * u } });
    c.rect(bx + 3 * u, by + 5 * u, bw - 6 * u, bh - 8 * u, paper, 'Paper', { radius: 0.8 * u });
    c.rect(W / 2 - 12 * u, by - 3 * u, 24 * u, 8 * u, '#9ca3af', 'Clip', { radius: 1.6 * u });
    c.rect(W / 2 - 5 * u, by - 1.6 * u, 10 * u, 2.4 * u, mix('#9ca3af', '#000000', 0.3), 'Clip hole', { radius: 1.2 * u });
    // rows already done
    const x0 = bx + 8 * u, rw = bw - 16 * u;
    let y = by + 12 * u;
    const rowH = Math.min(8 * u, (bh * 0.4) / Math.max(1, list.length));
    list.forEach(([h], j) => {
      if (j >= upto) return;
      const s = rowH * 0.7;
      c.rect(x0, y, s, s, j === upto - 1 && i < n - 1 ? pal.accent : withAlpha(pal.accent, 0.85), `Box ${j + 1}`, { radius: s * 0.2 });
      c.path(x0 + s * 0.1, y + s * 0.1, s * 0.8, s * 0.8, checkD(s * 0.8, s * 0.8), pal.onAccent, `Tick ${j + 1}`);
      T(c, h, { x: x0 + s + 2.4 * u, y: y + s / 2 - Math.max(c.minFont, rowH * 0.5) * 0.62, w: rw - s - 2.4 * u, size: Math.max(c.minFont / u, rowH * 0.5 / u) * u, name: `Done ${j + 1}`, color: j === upto - 1 ? pi : pm, face: j === upto - 1 ? c.fp.head : c.fp.body, maxLines: 1 });
      y += rowH;
    });
    return { x0, rw, y, by, bh };
  };
  // cover
  const cv = board(0, 'Cover', 0);
  stack(c, cv.x0, cv.rw, cv.by + 12 * u, cv.by + cv.bh - 12 * u, [
    { s: k.kicker ?? 'Checklist', size: 2.8, face: lab(c), color: acc(c, paper, 4.5), name: 'Kicker', gap: 2.4 },
    { s: k.head, size: 9, face: hf(c, k.labels?.hf), color: pi, lines: 4, name: 'Title', gap: 2.4 },
    { s: k.sub, size: 3.4, color: pm, lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  T(c, `${list.length} ${k.labels?.unit ?? 'things to check'}`, { x: cv.x0, y: cv.by + cv.bh - 10 * u, w: cv.rw, size: 2.6 * u, name: 'Count line', color: pm, face: lab(c), maxLines: 1 });
  // items
  list.forEach(([h, b], i) => {
    const r = board(i + 1, `Item ${i + 1}`, i + 1);
    c.rect(r.x0, r.y + 1.5 * u, r.rw, 0.2 * u, withAlpha(pi, 0.15), 'Divider');
    stack(c, r.x0, r.rw, r.y + 4 * u, r.by + r.bh - 9 * u, [
      { s: h, size: 8, face: hf(c, k.labels?.hf), color: pi, lines: 3, name: 'Item title', gap: 2.4 },
      { s: b, size: 5, color: pm, lines: 7, name: 'Item text' },
    ], { anchor: 'middle' });
    T(c, `${i + 1} of ${list.length}`, { x: r.x0, y: r.by + r.bh - 7.5 * u, w: r.rw, size: 2.4 * u, name: 'Progress label', color: pm, face: lab(c), align: 'right', maxLines: 1 });
  });
  // end
  const e = board(n - 1, 'All done', list.length);
  stack(c, e.x0, e.rw, e.y + 3 * u, e.by + e.bh - 6 * u, [
    { s: k.labels?.end ?? 'All set. Save this list for next time.', size: 5.6, face: hf(c, k.labels?.hf), color: pi, lines: 3, name: 'End title', gap: 2 },
    { s: k.cta ?? k.handle, size: 3, face: lab(c), color: acc(c, paper, 4.5), lines: 1, name: 'Call to action' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 10. Lesson quotes — colour-block slides, huge quote mark, serif italic lines
 * ===================================================================================== */
export function g5Lessons(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const qs = its(k, 8);
  const n = qs.length + 2;
  const M = 8 * u;
  const cols = [pal.accent, pal.dark ? pal.bg2 : pal.ink, pal.bg, pal.dark ? mix(pal.bg, pal.accent, 0.25) : mix(pal.accent2, pal.bg, 0.2)].filter((x) => Math.max(contrast(pal.ink, x), contrast('#ffffff', x), contrast('#15130f', x), contrast(pal.bg, x)) >= 4.6);
  const qF = F(k.labels?.qf ?? 'playfair-display', 400, { italic: true, lineH: 1.16 });
  const mark = (x: number, y: number, s: number, col: string) => c.path(x, y, s, s * 0.8, `M0 ${s * 0.8}V${s * 0.42}Q0 ${s * 0.04} ${s * 0.4} 0V${s * 0.18}Q${s * 0.2} ${s * 0.22} ${s * 0.2} ${s * 0.4}H${s * 0.42}V${s * 0.8}ZM${s * 0.56} ${s * 0.8}V${s * 0.42}Q${s * 0.56} ${s * 0.04} ${s * 0.96} 0V${s * 0.18}Q${s * 0.76} ${s * 0.22} ${s * 0.76} ${s * 0.4}H${s * 0.98}V${s * 0.8}Z`, col, 'Quote mark');
  // cover
  let bg = pal.bg;
  page(c, 0, 'Cover', bg);
  c.path(W - W * 0.55, H - W * 0.55, W * 0.55, W * 0.55, quarterD(W * 0.55, 'br'), pal.accent, 'Corner shape');
  stack(c, M, W - 2 * M, M + 8 * u, H - W * 0.5, [
    { s: k.kicker, size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 10, face: hf(c, k.labels?.hf, 'dm'), color: ink(c, bg), lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.4, color: pick(bg, [pal.muted, pal.ink]), lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  swipe(c, k.labels?.swipe ?? 'Swipe', pal.onAccent);
  // quotes
  qs.forEach(([q, a], i) => {
    bg = cols[i % cols.length]!;
    page(c, i + 1, `Lesson ${i + 1}`, bg);
    const fg = ink(c, bg), mu = fg;
    mark(M, M + 6 * u, 16 * u, withAlpha(acc(c, bg), 0.6));
    c.rect(M, H - M - 12 * u, 10 * u, 0.5 * u, fg, 'Rule');
    stack(c, M, W - 2 * M, M + 22 * u, H - M - 16 * u, [{ s: q, size: 9.5, face: qF, color: fg, lines: 8, name: 'Quote' }], { anchor: 'middle' });
    line1(c, a || `${k.labels?.lesson ?? 'Lesson'} ${i + 1}`, M, H - M - 9 * u, W - 2 * M, 2.8, fg, 'Attribution', { face: lab(c) });
    T(c, `${i + 2} / ${n}`, { x: W - M - 20 * u, y: M, w: 20 * u, size: 2.4 * u, name: 'Slide counter', color: mu, face: lab(c), align: 'right', maxLines: 1 });
    if (k.handle) T(c, k.handle, { x: M, y: M, w: W * 0.55, size: 2.4 * u, name: 'Handle', color: mu, face: lab(c), maxLines: 1 });
  });
  bg = pal.accent;
  page(c, n - 1, 'End', bg);
  mark(W / 2 - 8 * u, M + 10 * u, 16 * u, withAlpha(pal.onAccent, 0.4));
  stack(c, M, W - 2 * M, M + 26 * u, H - M - 8 * u, [
    { s: k.labels?.end ?? 'Which one stays with you?', size: 8, face: hf(c, k.labels?.hf, 'dm'), color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.4, face: lab(c), color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle', align: 'center' });
}

/* =====================================================================================
 * 11. Toolkit / resources — big icon tile per slide on a faint grid, name, one-liner, price tag
 * ===================================================================================== */
export function g5Toolkit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const tools = its(k, 8).map(([a, b]) => { const [d, t] = b.split('|'); return [a, d ?? '', t ?? ''] as const; });
  const n = tools.length + 2;
  const M = 7 * u;
  const grid = (bg: string) => {
    let d = '';
    const s = 9 * u;
    for (let x = 0; x <= W; x += s) d += rr(x, 0, 0.12 * u, H, 0);
    for (let y = 0; y <= H; y += s) d += rr(0, y, W, 0.12 * u, 0);
    c.path(0, 0, W, H, d, withAlpha(ink(c, bg), 0.08), 'Grid');
  };
  let bg = pal.bg;
  page(c, 0, 'Cover', bg);
  grid(bg);
  const icons = k.icons ?? [];
  const sz = 14 * u;
  icons.slice(0, 6).forEach((ic, i) => {
    const x = M + (i % 3) * (sz + 3 * u), y = H - M - 8 * u - (2 - Math.floor(i / 3)) * (sz + 3 * u);
    tile(c, ic, x, y, sz, i % 2 ? pal.accent : pal.surface, i % 2 ? pal.onAccent : acc(c, pal.surface), `Cover icon ${i + 1}`);
  });
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u - 2 * (sz + 3 * u) - 6 * u, [
    { s: k.kicker ?? 'Toolkit', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 9.5, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.4, color: pick(bg, [pal.muted, pal.ink]), lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  chrome(c, 0, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  tools.forEach(([name, desc, tag], i) => {
    bg = i % 2 ? pal.bg2 : pal.bg;
    page(c, i + 1, name, bg);
    grid(bg);
    const S = Math.min(W, H) * 0.32, x = M, y = M + 9 * u;
    c.rect(x + 2 * u, y + 2 * u, S, S, withAlpha(pal.ink, 0.12), 'Tile shadow', { radius: S * 0.24 });
    tile(c, icons[i] ?? 'lucide:wrench', x, y, S, pal.accent, pal.onAccent, 'Tool icon');
    if (tag) {
      const t = T(c, tag, { x: x + S + 6 * u, y: y + S / 2 - 1.8 * u, w: W - x - S - 6 * u - M, size: 2.6 * u, name: 'Tag', color: ink(c, pal.surface), face: lab(c), maxLines: 1 });
      c.hug(t, 2);
      const r = c.rect(t.x - 2.4 * u, t.y - 1.4 * u, t.w + 4.8 * u, t.h + 2.8 * u, pal.surface, 'Tag shape', { radius: (t.h + 2.8 * u) / 2, stroke: { c: withAlpha(pal.ink, 0.2), w: 0.2 * u } });
      void r; c.front(t);
    }
    stack(c, M, W - 2 * M, y + S + 7 * u, H - M - 6 * u, [
      { s: name, size: 10.5, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 2, name: 'Tool name', gap: 2.8 },
      { s: desc, size: 5.2, color: pick(bg, [pal.muted, pal.ink]), lines: 6, name: 'Tool text' },
    ]);
    chrome(c, i + 1, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  });
  bg = pal.dark ? pal.bg2 : pal.ink;
  page(c, n - 1, 'End', bg);
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'Bookmark this', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Which tool did we miss? Tell us in the comments.', size: 8, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.4, face: c.fp.head, color: acc(c, bg, 4.5), lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 12. Timeline — one horizontal line runs through every slide; a year marker per slide
 * ===================================================================================== */
export function g5Timeline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const evs = its(k, 8).map(([y, b]) => { const [t, d] = b.split('|'); return [y, t ?? '', d ?? ''] as const; });
  const n = evs.length + 2;
  const M = 7 * u, ly = H * 0.46;
  const bg = pal.dark ? pal.bg : pal.bg2;
  const fg = ink(c, bg), mu = pick(bg, [pal.muted, fg]);
  const tl = () => {
    c.rect(0, ly - 0.35 * u, W, 0.7 * u, acc(c, bg), 'Timeline');
    let t = '';
    for (let x = 4 * u; x < W; x += 8 * u) t += rr(x - 0.15 * u, ly + 1.2 * u, 0.3 * u, 1.8 * u, 0);
    c.path(0, 0, W, H, t, withAlpha(fg, 0.25), 'Ticks');
  };
  page(c, 0, 'Cover', bg);
  c.bg(lin(180, bg, mix(bg, pal.accent, 0.1)));
  tl();
  stack(c, M, W - 2 * M, M + 8 * u, ly - 8 * u, [
    { s: k.kicker ?? 'Timeline', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.4 },
    { s: k.head, size: 9, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Title' },
  ], { anchor: 'bottom' });
  line1(c, k.sub, M, ly + 8 * u, W - 2 * M, 3.6, mu, 'Subtitle', { lines: 4 });
  if (evs[0]) line1(c, `${evs[0][0]} – ${evs[evs.length - 1]![0]}`, M, H - M - 12 * u, W - 2 * M, 6, acc(c, bg), 'Range', { role: 'num' });
  chrome(c, 0, n, { color: mu, dim: withAlpha(fg, 0.12), handle: k.handle });
  evs.forEach(([year, t, d], i) => {
    page(c, i + 1, year, bg);
    c.bg(lin(180, bg, mix(bg, pal.accent, 0.1)));
    tl();
    const cx = W * (0.3 + (i % 2) * 0.4);
    c.circle(cx, ly, 4 * u, pal.accent, 'Marker');
    c.circle(cx, ly, 1.8 * u, pal.onAccent, 'Marker dot');
    c.rect(cx - 0.15 * u, ly - 16 * u, 0.3 * u, 12 * u, withAlpha(fg, 0.4), 'Stem');
    const yr = T(c, year, { x: M, y: 0, w: W - 2 * M, size: 16 * u, role: 'num', name: 'Year', color: acc(c, bg), maxLines: 1, align: i % 2 ? 'right' : 'left', maxH: ly - M - 26 * u });
    yr.y = Math.round(ly - 17 * u - yr.h);
    stack(c, M, W - 2 * M, ly + 8 * u, H - M - 6 * u, [
      { s: t, size: 8.5, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Event title', gap: 2.6 },
      { s: d, size: 5, color: mu, lines: 6, name: 'Event text' },
    ], { align: i % 2 ? 'right' : 'left' });
    chrome(c, i + 1, n, { color: mu, dim: withAlpha(fg, 0.12), handle: k.handle });
  });
  page(c, n - 1, 'Next', pal.accent);
  c.rect(0, ly - 0.35 * u, W * 0.5, 0.7 * u, pal.onAccent, 'Timeline end');
  c.path(W * 0.5, ly - 3 * u, 6 * u, 6 * u, poly([[0, 0], [6 * u, 3 * u], [0, 6 * u]]), pal.onAccent, 'Arrow head');
  stack(c, M, W - 2 * M, M + 8 * u, ly - 8 * u, [{ s: k.labels?.end ?? 'And the story continues.', size: 8, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 3, name: 'End title' }], { anchor: 'bottom' });
  line1(c, k.cta, M, ly + 8 * u, W - 2 * M, 3.6, pal.onAccent, 'Call to action', { lines: 3, face: c.fp.head });
}

/* =====================================================================================
 * 13. Comparison — option A vs option B cards per criterion, the recommended side highlighted
 * ===================================================================================== */
export function g5Compare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const crit = its(k, 7).map(([t, b]) => { const [a, bb] = b.split('|'); return [t, a ?? '', bb ?? ''] as const; });
  const n = crit.length + 2;
  const M = 6 * u;
  const A = k.labels?.a ?? 'Option A', B = k.labels?.b ?? 'Option B';
  const bg = pal.bg;
  const fg = ink(c, bg), mu = pick(bg, [pal.muted, fg]);
  page(c, 0, 'Cover', bg);
  const hw = (W - 2 * M - 4 * u) / 2;
  card(c, M, H * 0.46, hw, H * 0.4, pal.surface, 'Option A card', { radius: 3 * u, stroke: withAlpha(pal.ink, 0.15) });
  card(c, M + hw + 4 * u, H * 0.46, hw, H * 0.4, pal.accent, 'Option B card', { radius: 3 * u, shadow: 0.2 });
  const vs = c.circle(W / 2, H * 0.66, 6 * u, ink(c, bg), 'VS disc');
  void vs;
  const vt = T(c, 'vs', { x: W / 2 - 6 * u, y: 0, w: 12 * u, size: 4.4 * u, name: 'VS', color: bg, face: F('archivo-black', 400, { lineH: 1 }), align: 'center', maxLines: 1 });
  vt.y = Math.round(H * 0.66 - vt.h / 2);
  line1(c, A, M + 4 * u, H * 0.5, hw - 8 * u - 6 * u, 5, ink(c, pal.surface), 'Option A name', { face: hf(c, k.labels?.hf), lines: 2 });
  line1(c, B, M + hw + 4 * u + 4 * u + 6 * u, H * 0.5, hw - 8 * u - 6 * u, 5, pal.onAccent, 'Option B name', { face: hf(c, k.labels?.hf), lines: 2 });
  stack(c, M, W - 2 * M, M + 6 * u, H * 0.42, [
    { s: k.kicker ?? 'Compared', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.4 },
    { s: k.head, size: 8.5, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Title', gap: 2.2 },
    { s: k.sub, size: 3.3, color: mu, lines: 2, name: 'Subtitle' },
  ], { anchor: 'middle' });
  crit.forEach(([t, a, b], i) => {
    page(c, i + 1, t, i % 2 ? pal.bg2 : bg);
    const pb = i % 2 ? pal.bg2 : bg;
    const ttl = stack(c, M, W - 2 * M, M + 6 * u, H * 0.3, [
      { s: `${String(i + 1).padStart(2, '0')}  ${k.labels?.round ?? 'Round'}`, size: 2.6, face: lab(c), color: acc(c, pb, 4.5), name: 'Round label', gap: 2 },
      { s: t, size: 7.4, face: hf(c, k.labels?.hf), color: ink(c, pb), lines: 2, name: 'Criterion' },
    ], { anchor: 'bottom' });
    const y = ttl.bottom + 5 * u, ch = H - M - 6 * u - y;
    card(c, M, y, hw, ch, pal.surface, 'Option A card', { radius: 3 * u, stroke: withAlpha(pal.ink, 0.15) });
    card(c, M + hw + 4 * u, y, hw, ch, pal.accent, 'Option B card', { radius: 3 * u, shadow: 0.18 });
    const ai = pick(pal.surface, [pal.ink, '#1f2937']);
    c.path(M + 4 * u, y + 4 * u, 5 * u, 5 * u, crossD(5 * u, 5 * u), withAlpha(ai, 0.5), 'Option A mark');
    c.path(M + hw + 8 * u, y + 4 * u, 5 * u, 5 * u, checkD(5 * u, 5 * u), pal.onAccent, 'Option B mark');
    stack(c, M + 4 * u, hw - 8 * u, y + 12 * u, y + ch - 4 * u, [
      { s: A, size: 2.5, face: lab(c), color: pick(pal.surface, [pal.muted, ai]), name: 'Option A label', gap: 1.6 },
      { s: a, size: 5.2, color: ai, lines: 8, name: 'Option A text' },
    ]);
    stack(c, M + hw + 8 * u, hw - 8 * u, y + 12 * u, y + ch - 4 * u, [
      { s: B, size: 2.5, face: lab(c), color: pal.onAccent, name: 'Option B label', gap: 1.6 },
      { s: b, size: 5.2, face: c.fp.head, color: pal.onAccent, lines: 8, name: 'Option B text' },
    ]);
    chrome(c, i + 1, n, { color: pick(pb, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle, M });
  });
  page(c, n - 1, 'Verdict', pal.accent);
  stack(c, M + 2 * u, W - 2 * M - 4 * u, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'The verdict', size: 2.8, face: lab(c), color: pal.onAccent, name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? `${B} wins for most people.`, size: 8.5, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.4, face: c.fp.head, color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 14. Glossary — dictionary entries with a thumb-index tab of letters on the right edge
 * ===================================================================================== */
export function g5Glossary(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const terms = its(k, 8).map(([t, b]) => { const [p, d] = b.split('|'); return [t, p ?? '', d ?? ''] as const; });
  const n = terms.length + 2;
  const M = 7 * u, TW = 9 * u;
  const bg = pal.dark ? pal.bg : mix(pal.surface, pal.bg, 0.5);
  const fg = ink(c, bg), mu = pick(bg, [pal.muted, fg]);
  const serif = hf(c, k.labels?.hf, 'dm');
  const letters = [...new Set(terms.map(([t]) => t[0]!.toUpperCase()))];
  const thumb = (cur?: string) => {
    c.rect(W - TW, 0, TW, H, pal.dark ? pal.bg2 : pal.ink, 'Thumb index');
    const step = Math.min(8 * u, (H - 2 * M) / Math.max(1, letters.length));
    letters.forEach((L, i) => {
      const y = M + i * step;
      if (L === cur) c.rect(W - TW - 2 * u, y, TW + 2 * u, step - 0.6 * u, pal.accent, 'Current tab', { radius: 1 * u });
      const t = T(c, L, { x: W - TW, y: y + step / 2 - 2.2 * u, w: TW, size: 3.4 * u, name: `Letter ${L}`, color: L === cur ? pal.onAccent : pick(pal.dark ? pal.bg2 : pal.ink, ['#ffffff', pal.bg]), face: F('dm-serif-display', 400, { lineH: 1.2 }), align: 'center', maxLines: 1 });
      void t;
    });
  };
  page(c, 0, 'Cover', bg);
  thumb();
  stack(c, M, W - 2 * M - TW, M + 6 * u, H - M - 6 * u, [
    { s: k.kicker ?? 'Glossary', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 3 },
    { s: k.head, size: 10, face: serif, color: fg, lines: 4, name: 'Title', gap: 3 },
    { s: k.sub, size: 3.4, color: mu, lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  if (k.handle) T(c, k.handle, { x: M, y: H - M - 3 * u, w: W * 0.6, size: 2.4 * u, name: 'Handle', color: mu, face: lab(c), maxLines: 1 });
  terms.forEach(([t, p, d], i) => {
    page(c, i + 1, t, bg);
    thumb(t[0]!.toUpperCase());
    const w = W - 2 * M - TW;
    const head = stack(c, M, w, M + 10 * u, H * 0.5, [
      { s: t, size: 14, face: serif, color: fg, lines: 2, name: 'Term', gap: 2 },
      { s: p, size: 4, face: F('ibm-plex-mono', 500, { lineH: 1.3 }), color: acc(c, bg, 4.5), lines: 1, name: 'Pronunciation' },
    ], { anchor: 'bottom' });
    c.rect(M, head.bottom + 3 * u, w, 0.25 * u, withAlpha(fg, 0.35), 'Rule');
    const lines = d.split(' / ');
    stack(c, M, w, head.bottom + 7 * u, H - M - 8 * u, [
      { s: lines[0], size: 6.2, face: c.fp.body, color: fg, lines: 6, name: 'Definition', gap: 3 },
      { s: lines[1] ? `“${lines[1]}”` : null, size: 4.8, face: F('playfair-display', 400, { italic: true, lineH: 1.3 }), color: mu, lines: 4, name: 'Example' },
    ]);
    T(c, `${i + 2}/${n}`, { x: M, y: H - M - 3 * u, w: 20 * u, size: 2.4 * u, name: 'Slide counter', color: mu, face: lab(c), maxLines: 1 });
  });
  page(c, n - 1, 'End', pal.accent);
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.end ?? 'Now you speak the language.', size: 9, face: serif, color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.4, face: lab(c), color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 15. FAQ chat — the question arrives as a grey bubble, the answer as an accent bubble
 * ===================================================================================== */
export function g5Faq(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const qa = its(k, 8);
  const n = qa.length + 2;
  const M = 7 * u;
  const bg = pal.bg;
  const fg = ink(c, bg), mu = pick(bg, [pal.muted, fg]);
  const qb = pal.dark ? pal.bg2 : mix(pal.bg2, '#000000', 0.04), qi = ink(c, qb);
  page(c, 0, 'Cover', bg);
  c.bg(lin(180, bg, pal.bg2));
  const S = W * 0.42;
  c.circle(W - M - S / 2, H * 0.36, S / 2, pal.accent, 'Question disc');
  const qm = T(c, '?', { x: W - M - S, y: 0, w: S, size: S * 0.75, name: 'Question mark', color: pal.onAccent, face: F('dm-serif-display', 400, { lineH: 1 }), align: 'center', maxLines: 1 });
  qm.y = Math.round(H * 0.36 - qm.h / 2);
  stack(c, M, W - 2 * M, H * 0.6, H - M - 8 * u, [
    { s: k.kicker ?? 'FAQ', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.4 },
    { s: k.head, size: 8.5, face: hf(c, k.labels?.hf), color: fg, lines: 3, name: 'Title', gap: 2.4 },
    { s: k.sub, size: 3.3, color: mu, lines: 2, name: 'Subtitle' },
  ], { anchor: 'top' });
  chrome(c, 0, n, { color: mu, dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  qa.forEach(([q, a], i) => {
    page(c, i + 1, `Question ${i + 1}`, bg);
    c.bg(lin(180, bg, pal.bg2));
    const bw = W - 2 * M - 10 * u;
    // question bubble (left)
    const qt = T(c, q, { x: M + 4 * u, y: M + 12 * u, w: bw - 8 * u, size: 6.4 * u, name: 'Question', color: qi, face: c.fp.head, maxLines: 4 });
    const qh = qt.h + 7 * u;
    c.path(M, M + 9 * u, bw, qh + qh * 0.22, bubbleD(bw, qh + qh * 0.22), qb, 'Question bubble');
    c.front(qt);
    // answer bubble (right)
    const ay = M + 9 * u + qh * 1.22 + 6 * u, ax = M + 10 * u;
    const at = T(c, a, { x: ax + 4 * u, y: ay + 3.5 * u, w: bw - 8 * u, size: 5.4 * u, name: 'Answer', color: pal.onAccent, maxLines: 9, maxH: H - M - 16 * u - ay });
    const ah = at.h + 7 * u;
    c.path(ax, ay, bw, ah * 1.22, bubbleD(bw, ah * 1.22, true), pal.accent, 'Answer bubble');
    c.front(at);
    T(c, k.labels?.asker ?? 'You asked', { x: M, y: M + 4.5 * u, w: W * 0.5, size: 2.4 * u, name: 'Asker', color: mu, face: lab(c), maxLines: 1 });
    chrome(c, i + 1, n, { color: mu, dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  });
  page(c, n - 1, 'Ask us', pal.accent);
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.end ?? 'Still have a question? Send us a message.', size: 8, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta ?? k.web, size: 3.4, face: lab(c), color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle', align: 'center' });
}

/* =====================================================================================
 * 16. Photo story — a full-bleed CC0 photo per slide with a numbered caption card
 * ===================================================================================== */
export function g5PhotoStory(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const caps = its(k, 8);
  const n = caps.length + 2;
  const M = 6 * u;
  const hint = k.labels?.photo;
  page(c, 0, 'Cover', pal.ink);
  bleed(c, hint);
  scrim(c, H * 0.35, H, 0.78);
  stack(c, M, W - 2 * M, H * 0.5, H - M - 6 * u, [
    { s: k.kicker, size: 2.8, face: lab(c), color: '#ffffff', name: 'Kicker', gap: 2.4 },
    { s: k.head, size: 10, face: hf(c, k.labels?.hf), color: '#ffffff', lines: 4, name: 'Title', gap: 2.4 },
    { s: k.sub, size: 3.4, color: withAlpha('#ffffff', 0.9), lines: 2, name: 'Subtitle' },
  ], { anchor: 'bottom' });
  if (k.handle) T(c, k.handle, { x: M, y: M, w: W * 0.6, size: 2.5 * u, name: 'Handle', color: '#ffffff', face: lab(c), maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.8 * u, radius: 0.8 * u } } });
  caps.forEach(([t, b], i) => {
    page(c, i + 1, t, pal.ink);
    bleed(c, hint);
    const cw = W - 2 * M, cy = i % 2 ? M + 4 * u : H * 0.58;
    const cardBg = pal.dark ? pal.bg : pal.surface;
    const st2 = stack(c, M + 12 * u, cw - 16 * u, cy + 4 * u, cy + H * 0.36 - 4 * u, [
      { s: t, size: 6.4, face: hf(c, k.labels?.hf), color: ink(c, cardBg), lines: 2, name: 'Caption title', gap: 1.6 },
      { s: b, size: 4.4, color: pick(cardBg, [pal.muted, pal.ink]), lines: 4, name: 'Caption text' },
    ]);
    const ch = st2.bottom - cy + 4 * u;
    const box = card(c, M, cy, cw, ch, cardBg, 'Caption card', { radius: 2 * u, shadow: 0.25 });
    c.front(box); for (const o of st2.objs) c.front(o);
    const num = T(c, String(i + 1).padStart(2, '0'), { x: M + 3 * u, y: cy + 4 * u, w: 10 * u, size: 5.4 * u, role: 'num', name: 'Caption number', color: acc(c, cardBg), maxLines: 1 });
    void num;
    T(c, `${i + 2}/${n}`, { x: W - M - 16 * u, y: i % 2 ? H - M - 3 * u : M, w: 16 * u, size: 2.4 * u, name: 'Slide counter', color: '#ffffff', face: lab(c), align: 'right', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.8 * u, radius: 0.8 * u } } });
  });
  page(c, n - 1, 'End', pal.accent);
  const fw = W * 0.5;
  frame(c, W / 2 - fw / 2, M + 6 * u, fw, fw * 1.1, 'arch', hint);
  stack(c, M, W - 2 * M, M + 10 * u + fw * 1.1, H - M - 4 * u, [
    { s: k.labels?.end ?? 'Save it for your next trip.', size: 6.4, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 3, name: 'End title', gap: 2 },
    { s: k.cta, size: 3, face: lab(c), color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle', align: 'center' });
}

