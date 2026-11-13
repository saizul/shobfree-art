/**
 * W5-G carousels I (multi-page 5–10 slides; ig-portrait / ig-post / li-post): notebook tips, editorial listicle,
 * how-to path, case study, product features, before / after, stats, myth vs fact. Static (not animated).
 * Copy: kicker, head (cover), sub, items ("title|body"…), cta, handle, web, labels (end, endKicker, swipe, hf…).
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, F, hf, mix, withAlpha, contrast, rr, circ, poly, dots, twinkle, checkD, crossD, arcBand, tapeD,
  stack, line1, rows, chrome, swipe, pick, ink, acc, card, tile, frame, blob,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };

/** Ends the list at 8 items so a carousel never exceeds 10 slides. */
const its = (k: Copy, max = 8) => rows(k.items).slice(0, max);

/* =====================================================================================
 * 1. Notebook tips — ruled paper, spiral binding, handwritten numbers, sticky-note ending
 * ===================================================================================== */
export function g5Notebook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const tips = its(k);
  const n = tips.length + 2;
  const paper = pal.dark ? '#fbf8f1' : mix(pal.surface, '#fffdf6', 0.5);
  const inkc = pick(paper, [pal.dark ? '#1f2937' : pal.ink, '#1f2937']);
  const mut = pick(paper, [pal.dark ? '#4b5563' : pal.muted, '#4b5563']);
  const accent = pick(paper, [pal.accent, pal.accent2, '#b91c1c'], 3);
  const hand = hf(c, k.labels?.hf, 'caveat');
  const M = 7 * u, L = 17 * u;
  const sheet = (name: string) => {
    if (c.pages.length > 1 || c.page.objects.length) c.newPage(name, paper); else { c.page.name = name; c.bg(paper); }
    c.rect(0, 0, W, H, pal.dark ? pal.bg : mix(pal.bg2, paper, 0.3), 'Desk');
    c.rect(4 * u, 2.5 * u, W - 6.5 * u, H - 5 * u, paper, 'Notebook page', { radius: 1.2 * u, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.6 * u, blur: 2.5 * u } });
    let d = '';
    for (let y = 16 * u; y < H - 6 * u; y += 5.2 * u) d += rr(5 * u, y, W - 9 * u, 0.16 * u, 0);
    c.path(0, 0, W, H, d, withAlpha(mix(pal.accent2, '#5b8bd6', 0.6), 0.35), 'Ruled lines');
    c.rect(L - 2 * u, 2.5 * u, 0.25 * u, H - 5 * u, withAlpha('#e04848', 0.55), 'Margin line');
    let holes = '', rings = '';
    for (let y = 7 * u; y < H - 5 * u; y += 7.5 * u) { holes += circ(8 * u, y, 1.1 * u); rings += rr(1.5 * u, y - 0.55 * u, 7 * u, 1.1 * u, 0.55 * u); }
    c.path(0, 0, W, H, holes, pal.dark ? pal.bg : mix(pal.bg2, '#000000', 0.25), 'Spiral holes');
    c.path(0, 0, W, H, rings, '#9ca3af', 'Spiral rings');
  };
  // cover
  sheet('Cover');
  const top = stack(c, L + 2 * u, W - L - M - 2 * u, 13 * u, H * 0.72, [
    { s: k.kicker, size: 2.8, face: lab(c), color: accent, name: 'Kicker', gap: 3 },
    { s: k.head, size: 12, face: hand, color: inkc, lines: 4, name: 'Title', gap: 3 },
    { s: k.sub, size: 3.6, color: mut, lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  c.path(L + 2 * u, top.bottom + 2 * u, 34 * u, 3 * u, `M0 ${2 * u}Q${10 * u} 0 ${17 * u} ${1.6 * u}T${34 * u} ${1.2 * u}`, { t: 'none' }, 'Underline scribble', { stroke: { c: accent, w: 0.7 * u, cap: 'round' } });
  const nw = 34 * u, nh = 22 * u, nx = W - M - nw, ny = H - M - nh - 2 * u;
  c.rect(nx, ny, nw, nh, pal.accent2 && contrast(inkc, pal.accent2) >= 4.5 ? pal.accent2 : '#fde68a', 'Sticky note', { rot: -3, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2 * u } });
  T(c, k.labels?.swipe ?? 'Swipe for the tips', { x: nx + 3 * u, y: ny + 5 * u, w: nw - 6 * u, size: 5 * u, name: 'Sticky note text', face: hand, color: '#1f2937', align: 'center', maxLines: 2 });
  c.overlapOk.add(c.page.objects[c.page.objects.length - 1]!.id);
  chrome(c, 0, n, { color: mut, dim: withAlpha(inkc, 0.15), handle: k.handle, M: 8 * u });
  // tips
  tips.forEach(([h, b], i) => {
    sheet(`Tip ${i + 1}`);
    const num = T(c, `#${i + 1}`, { x: L + 2 * u, y: 13 * u, w: 30 * u, size: 16 * u, name: 'Tip number', face: hand, color: accent, maxLines: 1 });
    c.hug(num, 4);
    c.ellipse(num.x - 3 * u, num.y - 1.5 * u, num.w + 6 * u, num.h + 2 * u, { t: 'none' }, 'Number circle', { stroke: { c: withAlpha(accent, 0.7), w: 0.5 * u }, rot: -4 });
    stack(c, L + 2 * u, W - L - M - 2 * u, num.y + num.h + 5 * u, H - 13 * u, [
      { s: h, size: 9.5, face: c.fp.head, color: inkc, lines: 3, name: 'Tip title', gap: 3 },
      { s: b, size: 5.2, color: mut, lines: 7, name: 'Tip text' },
    ]);
    c.path(W - M - 9 * u, 12 * u, 6 * u, 6 * u, twinkle(6 * u), withAlpha(accent, 0.8), 'Doodle star');
    chrome(c, i + 1, n, { color: mut, dim: withAlpha(inkc, 0.15), handle: k.handle, M: 8 * u });
  });
  // end
  sheet('Save this');
  const ew = W - L - 2 * M, eh = H * 0.46, ex = L + 1 * u, ey = H * 0.22;
  c.rect(ex, ey, ew, eh, contrast(inkc, pal.accent2) >= 4.5 ? pal.accent2 : '#fde68a', 'Big sticky note', { rot: 2, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1 * u, blur: 3 * u } });
  c.path(ex + ew / 2 - 8 * u, ey - 2.5 * u, 16 * u, 5 * u, tapeD(16 * u, 5 * u), withAlpha('#ffffff', 0.7), 'Tape');
  stack(c, ex + 5 * u, ew - 10 * u, ey + 5 * u, ey + eh - 5 * u, [
    { s: k.labels?.endKicker ?? 'Keep this handy', size: 2.8, face: lab(c), color: '#1f2937', name: 'End kicker', gap: 2.5 },
    { s: k.labels?.end ?? 'Save the post and come back to it next week.', size: 8, face: hand, color: '#1f2937', lines: 4, name: 'End title' },
  ], { anchor: 'middle', align: 'center' });
  line1(c, k.cta ?? 'Follow for more tips', L + 2 * u, ey + eh + 8 * u, W - L - M - 2 * u, 4.2, inkc, 'Call to action', { face: c.fp.head, align: 'center' });
  chrome(c, n - 1, n, { color: mut, dim: withAlpha(inkc, 0.15), handle: k.handle, M: 8 * u });
}

/* =====================================================================================
 * 2. Editorial listicle — masthead, giant serif numerals, rules, folio
 * ===================================================================================== */
export function g5Editorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const list = its(k);
  const n = list.length + 2;
  const M = 7 * u;
  const serif = hf(c, k.labels?.hf, 'play');
  const numF = F(k.labels?.nf ?? 'bodoni-moda', 700, { lineH: 0.9 });
  const mast = (i: number, name: string, bg: string) => {
    if (i) c.newPage(name, bg); else { c.page.name = name; c.bg(bg); }
    const fg = ink(c, bg), mu = pick(bg, [pal.muted, fg]);
    c.rect(M, M + 4 * u, W - 2 * M, 0.3 * u, fg, 'Masthead rule');
    T(c, k.kicker ?? 'The list', { x: M, y: M, w: W * 0.6, size: 2.4 * u, name: 'Masthead', color: fg, face: lab(c), maxLines: 1 });
    T(c, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, { x: W - M - 24 * u, y: M, w: 24 * u, size: 2.4 * u, name: 'Folio', color: mu, face: lab(c), align: 'right', maxLines: 1 });
    c.rect(M, H - M - 4 * u, W - 2 * M, 0.15 * u, withAlpha(fg, 0.5), 'Footer rule');
    if (k.handle) T(c, k.handle, { x: M, y: H - M - 2.6 * u, w: W * 0.6, size: 2.3 * u, name: 'Handle', color: mu, maxLines: 1 });
    return { fg, mu };
  };
  // cover
  const cb = pal.bg;
  const { fg, mu } = mast(0, 'Cover', cb);
  const hasPhoto = k.labels?.photo;
  const big = T(c, String(list.length), { x: M, y: M + 7 * u, w: W - 2 * M, size: 46 * u, name: 'Big numeral', face: numF, color: withAlpha(acc(c, cb), 0.9), maxLines: 1, align: hasPhoto ? 'left' : 'right' });
  if (hasPhoto) { const fw = W * 0.42; frame(c, W - M - fw, M + 8 * u, fw, H * 0.44, 'arch', k.labels?.photo); c.hug(big, 2); }
  stack(c, M, W - 2 * M, Math.max(big.y + big.h + 1 * u, H * 0.5), H - M - 8 * u, [
    { s: k.head, size: 9.5, face: serif, color: fg, lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.5, color: mu, lines: 3, name: 'Standfirst' },
  ], { anchor: 'bottom' });
  // items
  list.forEach(([h, b], i) => {
    const bg = i % 2 ? pal.bg2 : pal.bg;
    const t = mast(i + 1, `Item ${i + 1}`, bg);
    const nm = T(c, String(i + 1), { x: M - 1 * u, y: M + 8 * u, w: 40 * u, size: 34 * u, name: 'Numeral', face: numF, color: acc(c, bg), maxLines: 1 });
    c.hug(nm, 2);
    c.rect(nm.x + nm.w + 3 * u, M + 10 * u, 0.2 * u, nm.h - 4 * u, withAlpha(t.fg, 0.4), 'Column rule');
    line1(c, k.labels?.section ?? 'No.', nm.x + nm.w + 6 * u, M + 11 * u, W - nm.x - nm.w - 6 * u - M, 2.4, t.mu, 'Section label', { face: lab(c) });
    stack(c, M, W - 2 * M, nm.y + nm.h + 4 * u, H - M - 8 * u, [
      { s: h, size: 10, face: serif, color: t.fg, lines: 3, name: 'Item title', gap: 3 },
      { s: b, size: 5, color: t.mu, lines: 7, name: 'Item text' },
    ], { anchor: 'middle' });
  });
  // end
  const eb = pal.dark ? pal.bg2 : pal.ink;
  const e = mast(n - 1, 'More', eb);
  stack(c, M, W - 2 * M, M + 10 * u, H - M - 10 * u, [
    { s: k.labels?.endKicker ?? 'That is the list', size: 2.6, face: lab(c), color: acc(c, eb, 4.5), name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Which one are you trying first?', size: 9, face: serif, color: e.fg, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.6, face: c.fp.head, color: e.fg, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 3. How-to path — a dashed route runs across every slide; each step is a node on it
 * ===================================================================================== */
export function g5Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const steps = its(k, 7);
  const n = steps.length + 2;
  const M = 7 * u, py = H * 0.74;
  const route = (bg: string) => {
    const col = withAlpha(acc(c, bg), 0.55);
    let d = '';
    for (let x = 0; x < W; x += 4 * u) d += rr(x, py - 0.4 * u, 2.4 * u, 0.8 * u, 0.4 * u);
    c.path(0, 0, W, H, d, col, 'Route');
  };
  const pg = (i: number, name: string) => {
    const bg = i % 2 ? pal.bg2 : pal.bg;
    if (i) c.newPage(name, bg); else { c.page.name = name; c.bg(bg); }
    c.bg(lin(180, bg, mix(bg, pal.accent2, 0.12)));
    return bg;
  };
  // cover
  let bg = pg(0, 'Cover');
  route(bg);
  stack(c, M, W - 2 * M, M + 6 * u, py - 9 * u, [
    { s: k.kicker ?? 'How to', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 10, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.6, color: pick(bg, [pal.muted, pal.ink]), lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  c.circle(M + 3 * u, py, 3 * u, pal.accent, 'Start node');
  T(c, k.labels?.start ?? 'Start here', { x: M + 8 * u, y: py + 4 * u, w: 40 * u, size: 2.6 * u, name: 'Start label', color: ink(c, bg), face: lab(c), maxLines: 1 });
  swipe(c, k.labels?.swipe ?? `${steps.length} steps`, ink(c, bg), { y: py - 1.8 * u - 0.01 });
  chrome(c, 0, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  // steps
  steps.forEach(([h, b], i) => {
    bg = pg(i + 1, `Step ${i + 1}`);
    route(bg);
    const D = 17 * u, cx = W / 2;
    c.circle(cx, py, D / 2 + 2.2 * u, withAlpha(pal.accent, 0.18), 'Node halo');
    c.circle(cx, py, D / 2, pal.accent, 'Step node');
    const ic = k.icons?.[i];
    if (ic) c.icon(ic, cx - D * 0.28, py - D * 0.28, D * 0.56, pal.onAccent, 'Step icon');
    else { const t = T(c, String(i + 1), { x: cx - D / 2, y: 0, w: D, size: 9 * u, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1 }); t.y = Math.round(py - t.h / 2); }
    c.circle(M - 1 * u, py, 1.4 * u, withAlpha(pal.accent, 0.6), 'Previous node');
    c.circle(W - M + 1 * u, py, 1.4 * u, withAlpha(pal.accent, 0.6), 'Next node');
    stack(c, M, W - 2 * M, M + 7 * u, py - D / 2 - 6 * u, [
      { s: `${k.labels?.step ?? 'Step'} ${String(i + 1).padStart(2, '0')}`, size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'Step label', gap: 2.4 },
      { s: h, size: 10, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 3, name: 'Step title', gap: 2.6 },
      { s: b, size: 4.8, color: pick(bg, [pal.muted, pal.ink]), lines: 5, name: 'Step text' },
    ], { anchor: 'bottom' });
    chrome(c, i + 1, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  });
  // end
  bg = pg(n - 1, 'Finish');
  route(bg);
  c.path(W - M - 10 * u, py - 14 * u, 10 * u, 14 * u, `M0 0H${10 * u}L${7 * u} ${4 * u}L${10 * u} ${8 * u}H${1.2 * u}V${14 * u}H0Z`, pal.accent, 'Finish flag');
  stack(c, M, W - 2 * M, M + 7 * u, py - 18 * u, [
    { s: k.labels?.endKicker ?? 'You made it', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Now try it yourself and tell us how it went.', size: 8, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'End title', gap: 2.6 },
    { s: k.cta, size: 3.6, face: c.fp.head, color: acc(c, bg, 4.5), lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
  chrome(c, n - 1, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
}

/* =====================================================================================
 * 4. Case study — client cover, challenge / approach / result slides, metrics grid, quote
 * ===================================================================================== */
export function g5Case(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const parts = its(k, 5);
  const stats = (k.stats ?? []).slice(0, 4);
  const pages = 1 + parts.length + (stats.length ? 1 : 0) + (k.quote ? 1 : 0) + 1;
  const M = 7 * u;
  const dk = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.15);
  const lt = pal.dark ? mix(pal.bg2, '#ffffff', 0.04) : pal.bg;
  let pi = 0;
  const pg = (name: string, bg: string) => { if (pi) c.newPage(name, bg); else { c.page.name = name; c.bg(bg); } pi++; return bg; };
  const brand = (bg: string) => {
    const fg = ink(c, bg);
    c.path(M, M - 1 * u, 3.4 * u, 3.4 * u, rr(0, 0, 3.4 * u, 3.4 * u, 0.8 * u) + rr(0.9 * u, 0.9 * u, 1.6 * u, 1.6 * u, 0.3 * u).replace(/Z$/, 'Z'), acc(c, bg), 'Brand mark');
    T(c, k.brand ?? 'Studio', { x: M + 5 * u, y: M - 0.6 * u, w: W * 0.5, size: 2.5 * u, name: 'Brand', color: fg, face: lab(c), maxLines: 1 });
    T(c, `${String(pi).padStart(2, '0')}/${String(pages).padStart(2, '0')}`, { x: W - M - 20 * u, y: M - 0.6 * u, w: 20 * u, size: 2.5 * u, name: 'Slide counter', color: pick(bg, [pal.muted, fg]), face: lab(c), align: 'right', maxLines: 1 });
  };
  // cover
  let bg = pg('Cover', dk);
  c.bg(lin(150, dk, mix(dk, pal.accent, 0.25)));
  c.path(W * 0.45, H * 0.05, W * 0.75, W * 0.75, arcBand(W * 0.75, 7 * u, 20, 250), withAlpha(pal.accent, 0.35), 'Arc');
  brand(bg);
  const cv = stack(c, M, W - 2 * M, M + 10 * u, H - M - 22 * u, [
    { s: k.kicker ?? 'Case study', size: 2.8, face: lab(c), color: pick(dk, [pal.accent, pal.accent2, '#ffffff']), name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 9.5, face: hf(c, k.labels?.hf), color: '#ffffff', lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.5, color: withAlpha('#ffffff', 0.85), lines: 3, name: 'Client line' },
  ], { anchor: 'bottom' });
  if (stats[0]) {
    const [r, t] = [c.rect(M, cv.bottom + 4 * u, 0, 9 * u, pal.accent, 'Headline result shape', { radius: 4.5 * u }), T(c, `${stats[0].v} ${stats[0].l}`, { x: M + 3 * u, y: cv.bottom + 6.2 * u, w: W - 2 * M - 6 * u, size: 3.2 * u, name: 'Headline result', color: pal.onAccent, face: c.fp.head, maxLines: 1 })];
    c.hug(t, 2); r.w = Math.round(t.w + 6 * u); r.y = Math.round(t.y - (9 * u - t.h) / 2);
  }
  // parts
  parts.forEach(([h, b], i) => {
    bg = pg(h, i % 2 ? pal.bg2 : lt);
    brand(bg);
    const fg = ink(c, bg);
    const big = T(c, String(i + 1).padStart(2, '0'), { x: W - M - 40 * u, y: M + 6 * u, w: 40 * u, size: 24 * u, role: 'num', name: 'Part number', color: withAlpha(acc(c, bg), 0.22), align: 'right', maxLines: 1 });
    c.overlapOk.add(big.id);
    const tag = T(c, h, { x: M + 3 * u, y: H * 0.3 + 2 * u, w: W * 0.6, size: 2.8 * u, name: 'Part label', color: pal.onAccent, face: lab(c), maxLines: 1 });
    c.hug(tag, 2);
    const pill = c.rect(M, tag.y - 2 * u, tag.w + 6 * u, tag.h + 4 * u, pal.accent, 'Part label shape', { radius: (tag.h + 4 * u) / 2 });
    c.front(tag);
    stack(c, M, W - 2 * M, pill.y + pill.h + 4 * u, H - M - 6 * u, [
      { s: b, size: 8.5, face: c.fp.head, color: fg, lines: 7, name: 'Part text' },
    ], { anchor: 'top' });
  });
  // metrics
  if (stats.length) {
    bg = pg('Results', dk);
    brand(bg);
    T(c, k.labels?.results ?? 'The results', { x: M, y: M + 8 * u, w: W - 2 * M, size: 8 * u, name: 'Results title', color: '#ffffff', face: hf(c, k.labels?.hf), maxLines: 2 });
    const cols = 2, gw = (W - 2 * M - 4 * u) / cols, y0 = H * 0.36, gh = (H - M - 8 * u - y0 - 4 * u) / 2;
    stats.forEach((s, i) => {
      const x = M + (i % cols) * (gw + 4 * u), y = y0 + Math.floor(i / cols) * (gh + 4 * u);
      card(c, x, y, gw, gh, withAlpha('#ffffff', 0.08), `Metric ${i + 1} card`, { stroke: withAlpha('#ffffff', 0.18) });
      stack(c, x + 4 * u, gw - 8 * u, y + 3 * u, y + gh - 3 * u, [
        { s: s.v, size: 11, role: 'num', color: pick(mix(dk, '#ffffff', 0.1), [pal.accent, pal.accent2, '#ffffff'], 3.4), lines: 1, name: `Metric ${i + 1} value`, gap: 1.2 },
        { s: s.l, size: 3.2, color: withAlpha('#ffffff', 0.86), lines: 3, name: `Metric ${i + 1} label` },
      ], { anchor: 'middle' });
    });
    T(c, k.labels?.note ?? 'Results from the project period; sample figures.', { x: M, y: H - M - 3.4 * u, w: W - 2 * M, size: 2.3 * u, name: 'Footnote', color: withAlpha('#ffffff', 0.8), maxLines: 1 });
  }
  // quote
  if (k.quote) {
    bg = pg('Client quote', pal.accent);
    brand(bg);
    const qf = pal.onAccent;
    c.path(M, H * 0.18, 16 * u, 12 * u, `M0 ${12 * u}V${6 * u}Q0 0 ${6 * u} 0V${3 * u}Q${3 * u} ${3 * u} ${3 * u} ${6 * u}H${6.5 * u}V${12 * u}ZM${9 * u} ${12 * u}V${6 * u}Q${9 * u} 0 ${15 * u} 0V${3 * u}Q${12 * u} ${3 * u} ${12 * u} ${6 * u}H${15.5 * u}V${12 * u}Z`, withAlpha(qf, 0.35), 'Quote mark');
    stack(c, M, W - 2 * M, H * 0.34, H - M - 6 * u, [
      { s: k.quote, size: 6.4, face: F('dm-serif-display', 400, { italic: true, lineH: 1.12 }), color: qf, lines: 7, name: 'Quote', gap: 3 },
      { s: k.author, size: 3, face: lab(c), color: qf, lines: 2, name: 'Quote author' },
    ]);
  }
  // end
  bg = pg('Contact', lt);
  brand(bg);
  stack(c, M, W - 2 * M, M + 10 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'Work with us', size: 2.8, face: lab(c), color: acc(c, bg, 4.5), name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Have a similar challenge? Let us talk.', size: 8.5, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'End title', gap: 3 },
    { s: [k.web, k.email].filter(Boolean).join('  ·  ') || k.cta, size: 3.2, face: c.fp.head, color: pick(bg, [pal.muted, pal.ink]), lines: 2, name: 'Contact line' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 5. Product features — phone mock-up on every slide, feature copy beside it
 * ===================================================================================== */
export function g5Feature(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const feats = its(k, 6);
  const n = feats.length + 2;
  const M = 7 * u;
  const phone = (x: number, y: number, w: number, h: number, i: number, hint?: string) => {
    c.rect(x, y, w, h, '#14161b', 'Phone body', { radius: w * 0.14, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.5 * u, blur: 5 * u } });
    const s = w * 0.05;
    frame(c, x + s, y + s, w - 2 * s, h - 2 * s, 'rect', hint ?? 'none', { radius: w * 0.11, name: 'Phone screen' });
    c.rect(x + w * 0.36, y + s * 1.6, w * 0.28, s * 1.3, '#14161b', 'Camera notch', { radius: s * 0.65 });
    // tiny UI cards on the screen
    const cy = y + h * (0.56 + (i % 3) * 0.04);
    c.rect(x + s * 2.2, cy, w - s * 4.4, h * 0.14, withAlpha('#ffffff', 0.92), 'Screen card', { radius: w * 0.05 });
    c.rect(x + s * 3.4, cy + h * 0.03, (w - s * 6.8) * 0.6, h * 0.022, withAlpha(pal.dark ? pal.bg : pal.ink, 0.75), 'Screen line 1', { radius: h * 0.011 });
    c.rect(x + s * 3.4, cy + h * 0.075, (w - s * 6.8) * 0.85, h * 0.018, withAlpha(pal.accent, 0.7), 'Screen line 2', { radius: h * 0.009 });
  };
  const pg = (i: number, name: string, bg: string) => { if (i) c.newPage(name, bg); else { c.page.name = name; c.bg(bg); } };
  // cover
  let bg = pal.bg;
  pg(0, 'Cover', bg);
  c.bg(lin(165, pal.bg, pal.bg2));
  c.path(W * 0.3, H * 0.3, W * 0.9, W * 0.9, blob(W * 0.9, W * 0.9, c.r, 8, 0.12), withAlpha(pal.accent2, 0.35), 'Blob');
  const pw = W * 0.38, ph = Math.min(H * 0.62, pw * 2.05);
  phone(W - M - pw, H - ph - 4 * u, pw, ph, 0, k.labels?.photo);
  stack(c, M, W * 0.5 - M, M + 8 * u, H - M - 10 * u, [
    { s: k.brand, size: 3, face: lab(c), color: acc(c, bg, 4.5), name: 'Product name', gap: 2.6 },
    { s: k.head, size: 8.5, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 5, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.4, color: pick(bg, [pal.muted, pal.ink]), lines: 4, name: 'Subtitle' },
  ], { anchor: 'middle' });
  line1(c, (k.labels?.swipe ?? 'See what is new') + '  →', M, H - M - 5 * u, W * 0.45, 3.4, ink(c, bg), 'Swipe label', { face: lab(c) });
  // features
  feats.forEach(([h, b], i) => {
    bg = i % 2 ? pal.bg2 : pal.bg;
    pg(i + 1, `Feature ${i + 1}`, bg);
    const left = i % 2 === 0;
    const fw = W * 0.4, fh = Math.min(H * 0.7, fw * 2.05), fx = left ? W - M - fw : M, fy = (H - fh) / 2 + 2 * u;
    c.rect(left ? W * 0.55 : 0, 0, W * 0.45, H, withAlpha(pal.accent, 0.1), 'Side panel');
    phone(fx, fy, fw, fh, i + 1, k.labels?.photo);
    const tx = left ? M : M + fw + 5 * u, tw = W - fw - 2 * M - 5 * u;
    tile(c, k.icons?.[i], tx, H * 0.22, 9 * u, pal.accent, pal.onAccent, 'Feature icon');
    stack(c, tx, tw, H * 0.22 + 13 * u, H - M - 6 * u, [
      { s: `${k.labels?.feature ?? 'Feature'} ${String(i + 1).padStart(2, '0')}`, size: 2.6, face: lab(c), color: acc(c, bg, 4.5), name: 'Feature label', gap: 2 },
      { s: h, size: 8, face: hf(c, k.labels?.hf), color: ink(c, bg), lines: 4, name: 'Feature title', gap: 2.4 },
      { s: b, size: 4.2, color: pick(bg, [pal.muted, pal.ink]), lines: 7, name: 'Feature text' },
    ]);
    chrome(c, i + 1, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  });
  // end
  bg = pal.accent;
  pg(n - 1, 'Get it', bg);
  c.path(-W * 0.2, H * 0.55, W * 1.4, H * 0.7, blob(W * 1.4, H * 0.7, c.r, 9, 0.1), withAlpha(pal.onAccent, 0.1), 'Blob');
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'Available now', size: 2.8, face: lab(c), color: pal.onAccent, name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Try every feature free for 14 days.', size: 8.5, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.web ?? k.cta, size: 3.6, face: c.fp.head, color: pal.onAccent, lines: 2, name: 'Website' },
  ], { anchor: 'middle', align: 'center' });
}

/* =====================================================================================
 * 6. Before / after — each slide split by a slanted seam: muted "before" over bright "after"
 * ===================================================================================== */
export function g5BeforeAfter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const pairs = its(k, 7);
  const n = pairs.length + 2;
  const M = 7 * u;
  const grey = pal.dark ? mix(pal.bg, '#ffffff', 0.08) : mix(pal.bg2, '#9ca3af', 0.25);
  const hot = pal.accent;
  const seam = (yl: number, yr: number) => poly([[0, yl], [W, yr], [W, H], [0, H]]);
  const tag = (s: string, x: number, y: number, bg: string, fg: string, name: string) => {
    const t = T(c, s, { x: x + 2.6 * u, y: y + 1.5 * u, w: W * 0.5, size: 2.5 * u, name, color: fg, face: lab(c), maxLines: 1 });
    c.hug(t, 2);
    const r = c.rect(x, y, t.w + 5.2 * u, t.h + 3 * u, bg, `${name} shape`, { radius: 1 * u });
    c.front(t);
    return r;
  };
  const B = k.labels?.before ?? 'Before', A = k.labels?.after ?? 'After';
  // cover
  c.page.name = 'Cover';
  c.bg(grey);
  c.path(0, 0, W, H, seam(H * 0.62, H * 0.42), hot, 'After half');
  tag(B, M, M + 4 * u, ink(c, grey), grey, 'Before tag');
  tag(A, W - M - 24 * u, H - M - 10 * u, pal.onAccent, hot, 'After tag');
  stack(c, M, W - 2 * M, M + 14 * u, H * 0.42, [
    { s: k.kicker, size: 2.6, face: lab(c), color: ink(c, grey), name: 'Kicker', gap: 2.2 },
    { s: k.head, size: 9, face: hf(c, k.labels?.hf), color: ink(c, grey), lines: 4, name: 'Title' },
  ], { anchor: 'bottom' });
  line1(c, k.sub, M, H * 0.66, W - 2 * M - 26 * u, 3.6, pal.onAccent, 'Subtitle', { lines: 3 });
  // pairs
  pairs.forEach(([b, a], i) => {
    c.newPage(`Pair ${i + 1}`, grey);
    const yl = H * (0.5 + (i % 2 ? 0.04 : -0.04)), yr = H * (0.5 + (i % 2 ? -0.04 : 0.04));
    c.path(0, 0, W, H, seam(yl, yr), hot, 'After half');
    const g1 = ink(c, grey), g2 = pal.onAccent;
    const t1 = tag(B, M, M + 4 * u, g1, grey, 'Before tag');
    c.path(W - M - 7 * u, M + 4 * u, 7 * u, 7 * u, crossD(7 * u, 7 * u), withAlpha(g1, 0.6), 'Cross');
    stack(c, M, W - 2 * M, t1.y + t1.h + 3 * u, Math.min(yl, yr) - 4 * u, [{ s: b, size: 7, color: g1, face: c.fp.body, lines: 5, name: 'Before text' }], { anchor: 'middle' });
    const ay = Math.max(yl, yr) + 3 * u;
    const t2 = tag(A, M, ay, g2, hot, 'After tag');
    c.path(W - M - 7 * u, ay, 7 * u, 7 * u, checkD(7 * u, 7 * u), g2, 'Check');
    stack(c, M, W - 2 * M, t2.y + t2.h + 3 * u, H - M - 6 * u, [{ s: a, size: 8, color: g2, face: hf(c, k.labels?.hf), lines: 5, name: 'After text' }], { anchor: 'middle' });
    T(c, `${i + 2}/${n}`, { x: W - M - 16 * u, y: H - M - 3 * u, w: 16 * u, size: 2.4 * u, name: 'Slide counter', color: g2, face: lab(c), align: 'right', maxLines: 1 });
  });
  // end
  c.newPage('End', hot);
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'Your turn', size: 2.8, face: lab(c), color: pal.onAccent, name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Small changes, big difference.', size: 9, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 4, name: 'End title', gap: 3 },
    { s: k.cta, size: 3.6, face: c.fp.head, color: pal.onAccent, lines: 2, name: 'Call to action', gap: 2 },
    { s: k.handle, size: 2.6, face: lab(c), color: pal.onAccent, lines: 1, name: 'Handle' },
  ], { anchor: 'middle' });
}

/* =====================================================================================
 * 7. Stats — one big number per slide with a ring gauge (percent) or rising bars
 * ===================================================================================== */
export function g5Stats(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const st = its(k, 7);
  const n = st.length + 2;
  const M = 7 * u;
  const dark = pal.dark ? pal.bg : '#101418';
  const fg = '#ffffff', mu = withAlpha('#ffffff', 0.78);
  const hot = pick(mix(dark, pal.accent, 0.14), [pal.accent, pal.accent2, '#7dd3fc'], 4);
  const pg = (i: number, name: string) => { if (i) c.newPage(name, dark); else { c.page.name = name; c.bg(dark); } c.bg(lin(200, dark, mix(dark, pal.accent, 0.14))); c.path(0, 0, W, H, dots(W, H, 14, Math.round((14 * H) / W), 0.14 * u), withAlpha('#ffffff', 0.08), 'Dot grid'); };
  // cover
  pg(0, 'Cover');
  let bars = '';
  for (let i = 0; i < 6; i++) { const bh = H * (0.08 + i * 0.045); bars += rr(M + i * 7 * u, H - M - 8 * u - bh, 4.6 * u, bh, 0.8 * u); }
  c.path(0, 0, W, H, bars, withAlpha(hot, 0.85), 'Bars');
  stack(c, M, W - 2 * M, M + 8 * u, H * 0.6, [
    { s: k.kicker ?? 'By the numbers', size: 2.8, face: lab(c), color: hot, name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 9.5, face: hf(c, k.labels?.hf), color: fg, lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.4, color: mu, lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle' });
  chrome(c, 0, n, { color: mu, dim: withAlpha('#ffffff', 0.15), handle: k.handle });
  // stats
  st.forEach(([v, l], i) => {
    pg(i + 1, `Stat ${i + 1}`);
    const pct = /^(\d+(?:\.\d+)?)%$/.exec(v.trim());
    const D = Math.min(W - 2 * M, H * 0.5) * 0.9, cx = W / 2, cy = M + 8 * u + D / 2;
    if (pct) {
      const p = Math.min(100, Number(pct[1]));
      c.path(cx - D / 2, cy - D / 2, D, D, arcBand(D, 4 * u, 0, 359.9), withAlpha('#ffffff', 0.12), 'Gauge track');
      if (p > 0) c.path(cx - D / 2, cy - D / 2, D, D, arcBand(D, 4 * u, 0, Math.max(2, p * 3.599)), hot, 'Gauge value');
    } else {
      let d = '';
      const nb = 7;
      for (let j = 0; j < nb; j++) { const bh = D * (0.2 + (j / (nb - 1)) * 0.75) * (0.8 + c.r() * 0.2); d += rr(cx - D / 2 + j * (D / nb), cy + D / 2 - bh, D / nb - 2 * u, bh, 1 * u); }
      c.path(0, 0, W, H, d, withAlpha(hot, 0.28), 'Bars');
    }
    const num = T(c, v, { x: M, y: 0, w: W - 2 * M, size: (pct ? 14 : 16) * u, role: 'num', name: 'Stat value', color: pct ? fg : hot, align: 'center', maxLines: 1, maxH: D * 0.45 });
    num.y = Math.round(cy - num.h / 2);
    stack(c, M, W - 2 * M, cy + D / 2 + 5 * u, H - M - 6 * u, [
      { s: l, size: 4.6, face: c.fp.head, color: fg, lines: 4, name: 'Stat label' },
    ], { align: 'center', anchor: 'middle' });
    chrome(c, i + 1, n, { color: mu, dim: withAlpha('#ffffff', 0.15), handle: k.handle });
  });
  // end
  pg(n - 1, 'Source');
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.end ?? 'Numbers tell the story. Share it.', size: 8, face: hf(c, k.labels?.hf), color: fg, lines: 4, name: 'End title', gap: 3 },
    { s: k.note ?? 'Sample data for illustration.', size: 2.8, color: mu, lines: 3, name: 'Source note', gap: 3 },
    { s: k.cta, size: 3.4, face: c.fp.head, color: hot, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
  chrome(c, n - 1, n, { color: mu, dim: withAlpha('#ffffff', 0.15), handle: k.handle });
}

/* =====================================================================================
 * 8. Myth vs fact — a stamped myth card over a solid fact card on a patterned background
 * ===================================================================================== */
export function g5Myth(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const pairs = its(k, 7);
  const n = pairs.length + 2;
  const M = 7 * u;
  const bg = pal.bg2;
  const pat = () => c.path(0, 0, W, H, dots(W, H, 22, Math.round((22 * H) / W), 0.3 * u), withAlpha(pal.ink, 0.07), 'Pattern');
  const red = pick(pal.surface, ['#c62828', pal.accent], 3);
  // cover
  c.page.name = 'Cover';
  c.bg(bg);
  pat();
  const cw = W - 2 * M;
  card(c, M, H * 0.18, cw, H * 0.6, pal.surface, 'Cover card', { radius: 3 * u, shadow: 0.14 });
  stack(c, M + 6 * u, cw - 12 * u, H * 0.18 + 7 * u, H * 0.78 - 7 * u, [
    { s: k.kicker ?? 'Myth vs fact', size: 2.8, face: lab(c), color: acc(c, pal.surface, 4.5), name: 'Kicker', gap: 2.6 },
    { s: k.head, size: 9, face: hf(c, k.labels?.hf), color: ink(c, pal.surface), lines: 4, name: 'Title', gap: 2.6 },
    { s: k.sub, size: 3.4, color: pick(pal.surface, [pal.muted, pal.ink]), lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle', align: 'center' });
  chrome(c, 0, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  pairs.forEach(([m, f], i) => {
    c.newPage(`Myth ${i + 1}`, bg);
    pat();
    const y1 = M + 7 * u, h1 = H * 0.34;
    card(c, M, y1, cw, h1, pal.surface, 'Myth card', { radius: 2.5 * u, shadow: 0.1 });
    stack(c, M + 5 * u, cw - 10 * u, y1 + 11 * u, y1 + h1 - 4 * u, [{ s: m, size: 6.4, color: pick(pal.surface, [pal.muted, pal.ink]), face: c.fp.body, lines: 5, name: 'Myth text' }], { anchor: 'middle' });
    // rubber stamp
    const sw = 22 * u, sh = 8 * u, sx = M + 5 * u, sy = y1 + 2.5 * u;
    c.rect(sx, sy, sw, sh, { t: 'none' }, 'Myth stamp', { radius: 1 * u, stroke: { c: red, w: 0.6 * u }, rot: -6 });
    const st2 = T(c, k.labels?.myth ?? 'Myth', { x: sx, y: sy + 1.4 * u, w: sw, size: 4.2 * u, name: 'Myth stamp text', color: red, face: F('archivo-black', 400, { lineH: 1.1, upper: true, ls: 0.1 }), align: 'center', maxLines: 1, extra: { rot: -6 } });
    c.overlapOk.add(st2.id);
    const y2 = y1 + h1 + 4 * u, h2 = H - M - 6 * u - y2;
    card(c, M, y2, cw, h2, pal.accent, 'Fact card', { radius: 2.5 * u, shadow: 0.16 });
    c.circle(M + cw - 7 * u, y2 + 7 * u, 4 * u, pal.onAccent, 'Fact badge');
    c.path(M + cw - 10 * u, y2 + 4 * u, 6 * u, 6 * u, checkD(6 * u, 6 * u), pal.accent, 'Fact check');
    stack(c, M + 5 * u, cw - 16 * u, y2 + 5 * u, y2 + h2 - 5 * u, [
      { s: k.labels?.fact ?? 'Fact', size: 2.8, face: lab(c), color: pal.onAccent, name: 'Fact label', gap: 2 },
      { s: f, size: 7.4, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 6, name: 'Fact text' },
    ], { anchor: 'middle' });
    chrome(c, i + 1, n, { color: pick(bg, [pal.muted, pal.ink]), dim: withAlpha(pal.ink, 0.12), handle: k.handle });
  });
  c.newPage('End', pal.accent);
  stack(c, M, W - 2 * M, M + 8 * u, H - M - 8 * u, [
    { s: k.labels?.endKicker ?? 'Now you know', size: 2.8, face: lab(c), color: pal.onAccent, name: 'End kicker', gap: 2.4 },
    { s: k.labels?.end ?? 'Share this with someone who still believes the myths.', size: 8, face: hf(c, k.labels?.hf), color: pal.onAccent, lines: 5, name: 'End title', gap: 3 },
    { s: k.note ?? k.cta, size: 3, color: pal.onAccent, lines: 3, name: 'Note' },
  ], { anchor: 'middle', align: 'center' });
}

