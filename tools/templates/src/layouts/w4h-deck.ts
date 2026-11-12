/**
 * W4-H education & training slide decks (16:9, 8–12 slides). Five original deck systems share one set of content
 * renderers (bullets, agenda, split + photo, stats, quote, steps, vocabulary cards, quiz, timeline, recap, end):
 *   h4DeckNotebook (grid paper, spiral, highlighter), h4DeckBlocks (bold colour columns), h4DeckCampus (academic,
 *   photo title, serif), h4DeckWorkshop (dark module rail + progress chips), h4DeckPlay (rounded card, confetti frame).
 * Slide kinds beyond the schema ('section' | 'steps' | 'vocab' | 'quiz' | 'timeline') are read as strings.
 * Copy: kicker (course/unit), brand (school/org), name (teacher/trainer), date, web, labels.photo, slides[].
 */
import type { Ctx } from '../kit.ts';
import type { Copy, Slide } from '../copy.ts';
import * as H from './w4h-kit.ts';

const { pp, disc, withAlpha, mix, read, onColor, rectP, T, cell, vc } = H;

interface Box { x: number; y: number; w: number; h: number }
interface DS { ink: string; muted: string; acc: string; card: string; cardInk: string; cardMuted: string; num: string; onNum: string; radius: number; line: string; head?: 'head' | 'label' }
type K = Slide['kind'] | 'section' | 'steps' | 'vocab' | 'quiz' | 'timeline';
const kindOf = (s: Slide) => s.kind as K;
const pages = (c: Ctx, k: Copy, draw: (s: Slide, i: number, n: number) => void) => {
  const sl = k.slides ?? [];
  sl.forEach((s, i) => { if (i) c.newPage(s.head.slice(0, 32)); else c.page.name = s.head.slice(0, 32); draw(s, i, sl.length); });
};

/* ================= shared content renderers ================= */
function body(c: Ctx, k: Copy, s: Slide, b: Box, d: DS) {
  const u = c.u;
  const kind = kindOf(s);
  const items = s.items ?? [];
  let y = b.y;
  if (s.sub && kind !== 'quiz' && kind !== 'quote') {
    const t = T(c, s.sub, b.x, y, b.w * (kind === 'split' ? 0.48 : 0.9), 3.8 * u, d.muted, 'Intro', { lines: 3 });
    y = t.y + t.h + 3.5 * u;
  }
  const B: Box = { x: b.x, y, w: b.w, h: b.y + b.h - y };
  const mid = (need: number) => { const off = Math.max(0, (B.h - need) / 2.4); B.y += off; B.h -= off; };
  if (kind === "steps") mid(36 * u);
  if (kind === "stats") mid(46 * u);
  switch (kind) {
    case 'agenda': {
      const n = items.length, cols = n > 4 ? 2 : 1, rowsN = Math.ceil(n / cols), gap = 2 * u;
      const cw = (B.w - (cols - 1) * 3 * u) / cols, rh = Math.min((B.h - (rowsN - 1) * gap) / rowsN, 15 * u);
      items.forEach((it, i) => {
        const x = B.x + Math.floor(i / rowsN) * (cw + 3 * u), yy = B.y + (i % rowsN) * (rh + gap);
        c.rect(x, yy, cw, rh, d.card, 'Agenda card', { radius: d.radius });
        c.rect(x, yy, rh, rh, d.num, 'Agenda number tile', { radius: d.radius });
        cell(c, String(i + 1).padStart(2, '0'), x, yy, rh, rh, rh * 0.42, d.onNum, 'Agenda number', { role: 'head', align: 'center', lines: 1 });
        cell(c, it, x + rh + 3 * u, yy, cw - rh - 5 * u, rh, 4.4 * u, d.cardInk, 'Agenda item', { lines: 2 });
      });
      return;
    }
    case 'split': {
      const pw = B.w * 0.46;
      const ph = Math.min(b.y + b.h - b.y, b.h);
      c.photo(b.x + b.w - pw, b.y, pw, ph, 'rounded', undefined, { radius: d.radius } as never, k.labels?.photo);
      H.bullets(c, items, B.x, B.y, B.w - pw - 5 * u, 4 * u, d.ink, d.acc, 2.6 * u, { lines: 3 });
      return;
    }
    case 'stats': {
      const st = (s.stats ?? []).slice(0, 4), n = Math.max(st.length, 1), gap = 2.5 * u;
      const cw = (B.w - (n - 1) * gap) / n, ch = Math.min(B.h, 46 * u);
      st.forEach((x, i) => {
        const cx = B.x + i * (cw + gap);
        c.rect(cx, B.y, cw, ch, d.card, 'Stat card', { radius: d.radius });
        c.rect(cx + 3 * u, B.y + 3 * u, 6 * u, 0.8 * u, d.acc, 'Stat accent');
        const sv = T(c, x.v, cx + 3 * u, B.y + 6.5 * u, cw - 6 * u, 12 * u, d.cardInk, 'Stat value', { role: 'head', lines: 1 });
        T(c, x.l, cx + 3 * u, sv.y + sv.h + 2 * u, cw - 6 * u, 3.5 * u, d.cardMuted, 'Stat label', { lines: 4, maxH: B.y + ch - sv.y - sv.h - 4 * u });
      });
      return;
    }
    case 'steps': {
      const n = Math.max(items.length, 1), gap = 2 * u, cw = (B.w - (n - 1) * gap) / n, r = 5.6 * u;
      c.rect(B.x + cw / 2, B.y + r - 0.2 * u, B.w - cw, 0.4 * u, withAlpha(d.acc, 0.45), 'Process line');
      items.forEach((it, i) => {
        const [t1, t2] = H.parts(it), cx = B.x + i * (cw + gap) + cw / 2;
        c.circle(cx, B.y + r, r, d.num, 'Step circle');
        cell(c, String(i + 1), cx - r, B.y, 2 * r, 2 * r, 4.8 * u, d.onNum, 'Step number', { role: 'head', align: 'center', lines: 1 });
        const a = T(c, t1, cx - cw / 2, B.y + 2 * r + 3 * u, cw, 4.4 * u, d.ink, 'Step title', { role: 'head', align: 'center', lines: 2 });
        if (t2) T(c, t2, cx - cw / 2 + u, a.y + a.h + 1.6 * u, cw - 2 * u, 3.3 * u, d.muted, 'Step text', { align: 'center', lines: 4, maxH: B.y + B.h - a.y - a.h - 1.2 * u });
      });
      return;
    }
    case 'vocab': {
      const n = items.length, cols = n > 4 ? 3 : 2, rowsN = Math.ceil(n / cols), gap = 2.2 * u;
      const cw = (B.w - (cols - 1) * gap) / cols, ch = (B.h - (rowsN - 1) * gap) / rowsN;
      items.forEach((it, i) => {
        const [term, def] = H.parts(it);
        const x = B.x + (i % cols) * (cw + gap), y0 = B.y + Math.floor(i / cols) * (ch + gap);
        c.rect(x, y0, cw, ch, d.card, 'Word card', { radius: d.radius });
        c.rect(x, y0 + 2 * u, 0.7 * u, ch - 4 * u, d.acc, 'Word card accent', { radius: 0.35 * u });
        const t = T(c, term, x + 3.5 * u, y0 + 2.6 * u, cw - 6 * u, 4.8 * u, d.cardInk, 'Word', { role: 'head', lines: 1 });
        T(c, def, x + 3.5 * u, t.y + t.h + 1.2 * u, cw - 6 * u, 3.4 * u, d.cardMuted, 'Meaning', { lines: 4, maxH: y0 + ch - t.y - t.h - 2.4 * u });
      });
      return;
    }
    case 'quiz': {
      const q = T(c, s.sub, B.x, B.y, B.w, 5.2 * u, d.ink, 'Question', { role: 'head', lines: 3 });
      const y0 = q.y + q.h + 3.5 * u, gap = 2 * u, cw = (B.w - gap) / 2, ch = Math.min((B.y + B.h - y0 - gap) / 2, 16 * u);
      items.slice(0, 4).forEach((it, i) => {
        const right = it.startsWith('*');
        const x = B.x + (i % 2) * (cw + gap), yy = y0 + Math.floor(i / 2) * (ch + gap);
        c.rect(x, yy, cw, ch, d.card, 'Answer card', { radius: d.radius, ...(right ? { stroke: { c: d.acc, w: 0.4 * u } } : {}) });
        c.circle(x + ch / 2, yy + ch / 2, ch * 0.3, d.num, 'Answer letter dot');
        cell(c, 'ABCD'[i], x + ch * 0.2, yy, ch * 0.6, ch, 3.6 * u, d.onNum, 'Answer letter', { role: 'head', align: 'center', lines: 1 });
        cell(c, it.replace(/^\*/, ''), x + ch, yy, cw - ch - 2 * u, ch, 4.4 * u, d.cardInk, 'Answer', { lines: 2 });
      });
      return;
    }
    case 'timeline': {
      const n = Math.max(items.length, 1), ly = B.y + B.h * 0.36, cw = B.w / n;
      c.rect(B.x, ly - 0.25 * u, B.w, 0.5 * u, withAlpha(d.acc, 0.5), 'Timeline line');
      items.forEach((it, i) => {
        const [yr, lab] = H.parts(it), cx = B.x + cw * (i + 0.5);
        c.circle(cx, ly, 2.4 * u, d.num, 'Timeline dot');
        c.circle(cx, ly, 0.9 * u, d.onNum, 'Timeline dot centre');
        const top = i % 2 === 0;
        const yt = T(c, yr, cx - cw / 2, 0, cw, 6 * u, d.ink, 'Timeline year', { role: 'head', align: 'center', lines: 1 });
        yt.y = top ? ly - 4 * u - yt.h : ly + 3.6 * u;
        const lt = T(c, lab, cx - cw / 2 + u, 0, cw - 2 * u, 3.3 * u, d.muted, 'Timeline label', { align: 'center', lines: 3 });
        lt.y = top ? ly + 3.6 * u : yt.y + yt.h + 1 * u;
      });
      return;
    }
    default: {
      // bullets / recap: two columns when long
      if (items.length > 4) {
        const half = Math.ceil(items.length / 2), cw = (B.w - 5 * u) / 2;
        H.bullets(c, items.slice(0, half), B.x, B.y, cw, 3.8 * u, d.ink, d.num, 2.2 * u, { num: true, numInk: d.onNum, lines: 3 });
        const rest = items.slice(half);
        let yy = B.y;
        rest.forEach((it, j) => {
          const sz = 3.8 * u, x = B.x + cw + 5 * u;
          c.circle(x + sz * 0.55, yy + sz * 0.62, sz * 0.62, d.num, 'Number dot');
          T(c, String(half + j + 1), x, yy + sz * 0.17, sz * 1.1, sz * 0.62, d.onNum, 'Number', { role: 'head', align: 'center', lines: 1 });
          const t = T(c, it, x + sz * 1.7, yy, cw - sz * 1.7, sz, d.ink, 'List item', { lines: 3 });
          yy = t.y + t.h + 2.2 * u;
        });
      } else H.bullets(c, items, B.x, B.y, B.w * 0.86, 4.5 * u, d.ink, d.num, 3.4 * u, { num: true, numInk: d.onNum, lines: 3 });
    }
  }
}

/** Big centred quote/definition slide content. */
function quoteBody(c: Ctx, s: Slide, b: Box, ink: string, muted: string, acc: string, align: 'left' | 'center' = 'center') {
  const u = c.u;
  const r = H.stack(c, b.x, b.w, b.y, b.y + b.h, [
    { s: '“', size: 16 * u, role: 'head', color: acc, name: 'Quote mark', lines: 1 },
    { s: s.sub ?? s.head, size: 7.2 * u, role: 'head', color: ink, name: 'Quote', lines: 4, gap: -3 },
    { s: s.sub ? s.head : undefined, size: 3.2 * u, role: 'label', color: muted, name: 'Quote source', lines: 1, gap: 3 },
  ], { align, anchor: 'middle' });
  for (const o of c.page.objects) if (o.name === 'Quote mark') c.overlapOk.add(o.id);
  return r;
}

const footLine = (k: Copy) => [k.kicker, k.brand].filter(Boolean).join('  ·  ');

/* ================= D1. Notebook ================= */
export function h4DeckNotebook(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const paper = pal.dark ? '#fbfaf6' : mix(pal.bg, '#ffffff', 0.55);
  const I = H.inks(c);
  const hi = withAlpha(pal.dark ? pal.accent : pal.accent2, 0.55);
  const grid = (o = 0.09) => {
    let g = '';
    for (let x = 4 * u; x < W; x += 4 * u) g += pp(rectP(x, 0, 0.08 * u, Hh));
    for (let y = 4 * u; y < Hh; y += 4 * u) g += pp(rectP(0, y, W, 0.08 * u));
    c.path(0, 0, W, Hh, g, withAlpha(I.band, o), 'Grid paper');
  };
  const spiral = () => {
    c.rect(0, 0, 7 * u, Hh, withAlpha(I.band, 0.08), 'Binding strip');
    let d = '';
    for (let y = 5 * u; y < Hh - 3 * u; y += 6 * u) d += disc(3.5 * u, y, 1 * u, 16);
    c.path(0, 0, 7 * u, Hh, d, withAlpha(I.ink, 0.75), 'Binding holes');
  };
  const d: DS = { ink: I.ink, muted: I.muted, acc: I.acc, card: '#ffffff', cardInk: I.ink, cardMuted: I.muted, num: I.band, onNum: I.onBand, radius: 1.2 * u, line: I.line };
  pages(c, k, (s, i, n) => {
    c.bg(paper);
    grid();
    spiral();
    const kind = kindOf(s), X = 14 * u, R = W - 10 * u;
    // index tabs on the right edge
    const tabs = 5, th = 11 * u;
    for (let t = 0; t < tabs; t++) c.rect(W - 3.2 * u, 10 * u + t * (th + 1.2 * u), 3.2 * u, th, t === i % tabs ? I.band : withAlpha(I.band, 0.18), 'Index tab', { radius: 0.8 * u });
    if (kind === 'title' || kind === 'section' || kind === 'end') {
      const sticky = { x: W * 0.62, y: Hh * 0.16, w: W * 0.27, h: W * 0.27 };
      c.rect(sticky.x + 0.8 * u, sticky.y + 1.2 * u, sticky.w, sticky.h, withAlpha('#000000', 0.08), 'Sticky note shadow', { rot: 4 });
      c.rect(sticky.x, sticky.y, sticky.w, sticky.h, pal.dark ? pal.accent : pal.accent2, 'Sticky note', { rot: 4 });
      const sInk = onColor(pal.dark ? pal.accent : pal.accent2);
      const big = kind === 'section' ? String(i).padStart(2, '0') : kind === 'end' ? 'A+' : (k.labels?.big ?? 'A+');
      const st = cell(c, big, sticky.x, sticky.y, sticky.w, sticky.h * 0.75, 15 * u, sInk, 'Sticky note text', { role: 'head', align: 'center', lines: 1 });
      if (st) st.rot = 4;
      if (k.labels?.note && kind === 'title') { const nt = T(c, k.labels.note, sticky.x + 2 * u, sticky.y + sticky.h * 0.72, sticky.w - 4 * u, 2.6 * u, sInk, 'Sticky caption', { align: 'center', lines: 2 }); nt.rot = 4; }
      const res = H.stack(c, X, W * 0.46, Hh * 0.14, Hh * 0.86, [
        { s: kind === 'section' ? `Part ${i}` : kind === 'end' ? undefined : k.kicker, size: 3 * u, role: 'label', color: I.accT, name: 'Kicker', lines: 1 },
        { s: s.head, size: 9.5 * u, role: 'head', color: I.ink, name: 'Title', lines: 3, gap: 2 },
        { s: s.sub, size: 3.2 * u, color: I.muted, name: 'Subtitle', lines: 3, gap: 2.5 },
        { s: kind === 'title' ? [k.name, k.date].filter(Boolean).join('  ·  ') : kind === 'end' ? [k.name, k.web].filter(Boolean).join('  ·  ') : undefined, size: 2.6 * u, role: 'label', color: I.ink, name: 'Presenter', lines: 1, gap: 5 },
      ], { align: 'left', anchor: 'middle' });
      const ttl = c.page.objects.find((o) => o.name === 'Title');
      if (ttl && ttl.type === 'text') { c.hug(ttl); c.rect(ttl.x - u, ttl.y + ttl.h * 0.6, ttl.w + 2 * u, ttl.h * 0.36, hi, 'Highlighter', {}); c.front(ttl); }
      void res;
      return;
    }
    const t = T(c, s.head, X, 7 * u, R - X - 20 * u, 6.8 * u, I.ink, 'Slide title', { role: 'head', lines: 1 });
    c.hug(t);
    c.rect(X - u, t.y + t.h * 0.55, t.w + 2 * u, t.h * 0.42, hi, 'Highlighter');
    c.front(t);
    T(c, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, R - 18 * u, 8.5 * u, 18 * u, 2.4 * u, I.muted, 'Page number', { role: 'label', align: 'right', lines: 1 });
    if (kind === 'quote') { quoteBody(c, s, { x: X + 6 * u, y: 18 * u, w: R - X - 12 * u, h: Hh - 26 * u }, I.ink, I.muted, I.acc); return; }
    body(c, k, s, { x: X, y: t.y + t.h + 5 * u, w: R - X - 4 * u, h: Hh - t.y - t.h - 13 * u }, d);
    T(c, footLine(k), X, Hh - 5.5 * u, W * 0.6, 2.3 * u, I.muted, 'Footer', { lines: 1 });
  });
}

/* ================= D2. Blocks ================= */
export function h4DeckBlocks(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const I = H.inks(c);
  const A = pal.dark ? pal.bg : pal.accent, onA = pal.dark ? pal.ink : pal.onAccent;
  const B2 = pal.dark ? pal.accent : pal.accent2, onB2 = onColor(B2);
  const d: DS = { ink: I.ink, muted: I.muted, acc: I.acc, card: I.soft, cardInk: I.ink, cardMuted: I.muted, num: A, onNum: onA, radius: 0, line: I.line };
  pages(c, k, (s, i, n) => {
    const kind = kindOf(s);
    if (kind === 'title' || kind === 'section' || kind === 'end') {
      c.bg(A);
      c.rect(W * 0.62, 0, W * 0.38, Hh * 0.55, B2, 'Colour block');
      c.rect(W * 0.62, Hh * 0.55, W * 0.19, Hh * 0.45, mix(A, '#ffffff', pal.dark ? 0.12 : 0.18), 'Colour block 2');
      c.path(W * 0.81, Hh * 0.55, W * 0.19, Hh * 0.45, disc(W * 0.19, Hh * 0.45, W * 0.19, 40), withAlpha(onA, 0.9), 'Quarter circle');
      c.path(W * 0.62, Hh * 0.55, W * 0.19, Hh * 0.45, pp([[0, Hh * 0.45], [W * 0.19, 0], [W * 0.19, Hh * 0.45]]), withAlpha(B2, 0.85), 'Triangle');
      cell(c, kind === 'section' ? String(i).padStart(2, '0') : kind === 'end' ? '?' : (k.labels?.big ?? '2027'), W * 0.62, 0, W * 0.38, Hh * 0.55, 20 * u, onB2, 'Block number', { role: 'head', align: 'center', lines: 1 });
      H.stack(c, 8 * u, W * 0.5, 8 * u, Hh - 8 * u, [
        { s: kind === 'section' ? 'Next up' : kind === 'end' ? undefined : k.kicker, size: 3 * u, role: 'label', color: onA, name: 'Kicker', lines: 1 },
        { s: s.head, size: 10 * u, role: 'head', color: onA, name: 'Title', lines: 3, gap: 2 },
        { s: s.sub, size: 3.2 * u, color: withAlpha(onA, 0.9), name: 'Subtitle', lines: 3, gap: 3 },
        { s: kind !== 'section' ? [k.name, kind === 'end' ? k.web : k.brand].filter(Boolean).join('  ·  ') : undefined, size: 2.6 * u, role: 'label', color: onA, name: 'Presenter', lines: 1, gap: 6 },
      ], { align: 'left', anchor: 'bottom' });
      return;
    }
    c.bg('#ffffff');
    const cw = W * 0.3;
    c.rect(0, 0, cw, Hh, A, 'Title column');
    c.rect(cw, 0, 1.6 * u, Hh, B2, 'Column edge');
    T(c, String(i + 1).padStart(2, '0'), 6 * u, 6 * u, cw - 12 * u, 12 * u, withAlpha(onA, 0.92), 'Slide number', { role: 'head', lines: 1 });
    H.stack(c, 6 * u, cw - 12 * u, 22 * u, Hh - 14 * u, [
      { s: s.head, size: 6 * u, role: 'head', color: onA, name: 'Slide title', lines: 5 },
      { s: kind === 'quiz' || kind === 'quote' ? undefined : s.sub, size: 2.6 * u, color: onA, name: 'Slide intro', lines: 6, gap: 3 },
    ], { align: 'left', anchor: 'top' });
    T(c, footLine(k), 6 * u, Hh - 7 * u, cw - 12 * u, 2.2 * u, withAlpha(onA, 0.95), 'Footer', { lines: 1 });
    const bx: { x: number; y: number; w: number; h: number } = { x: cw + 8 * u, y: 9 * u, w: W - cw - 15 * u, h: Hh - 17 * u };
    if (kind === 'quote') { quoteBody(c, s, bx, I.ink, I.muted, I.acc, 'left'); return; }
    body(c, k, { ...s, sub: kind === 'quiz' ? s.sub : undefined }, bx, d);
    c.rect(W - 4 * u, Hh - 4 * u, 4 * u, 4 * u, B2, 'Corner block');
    void n;
  });
}

/* ================= D3. Campus ================= */
export function h4DeckCampus(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const I = H.inks(c);
  const serif = H.faceOf(k.labels?.hf ?? 'libre-baskerville', 700, { lineH: 1.12 });
  const d: DS = { ink: I.ink, muted: I.muted, acc: I.acc, card: '#f6f5f2', cardInk: I.ink, cardMuted: I.muted, num: I.band, onNum: I.onBand, radius: 0.6 * u, line: I.line };
  pages(c, k, (s, i, n) => {
    const kind = kindOf(s);
    if (kind === 'title' || kind === 'end') {
      c.bg('#1b1b1b');
      c.photo(0, 0, W, Hh * 0.62, 'none', undefined, {}, k.labels?.photo);
      c.rect(0, Hh * 0.56, W, Hh * 0.44, '#ffffff', 'Title panel');
      c.rect(8 * u, Hh * 0.56 - 0.6 * u, 22 * u, 1.2 * u, I.band, 'Panel accent');
      if (k.brand) {
        const bt = c.hug(T(c, k.brand, 8 * u, 5 * u, W * 0.5, 2.6 * u, '#ffffff', 'Institution', { role: 'label', lines: 1 }));
        c.rect(6 * u, 3.4 * u, bt.w + 4 * u, bt.h + 3.2 * u, withAlpha('#111111', 0.72), 'Institution backing', { radius: 0.6 * u });
        c.front(bt);
        c.overlapOk.add(bt.id);
      }
      H.stack(c, 8 * u, W * 0.62, Hh * 0.6, Hh - 6 * u, [
        { s: kind === 'end' ? undefined : k.kicker, size: 2.6 * u, role: 'label', color: I.accT, name: 'Course code', lines: 1 },
        { s: s.head, size: 7 * u, face: serif, color: I.ink, name: 'Title', lines: 2, gap: 1.2 },
        { s: s.sub, size: 2.8 * u, color: I.muted, name: 'Subtitle', lines: 2, gap: 1.6 },
      ], { align: 'left', anchor: 'middle' });
      H.stack(c, W * 0.72, W * 0.2, Hh * 0.62, Hh - 6 * u, [
        { s: k.name, size: 2.8 * u, role: 'head', color: I.ink, name: 'Lecturer', lines: 2 },
        { s: kind === 'end' ? k.web : k.date, size: 2.4 * u, color: I.muted, name: 'Date', lines: 2, gap: 1 },
      ], { align: 'left', anchor: 'middle' });
      c.rect(W * 0.7, Hh * 0.64, 0.15 * u, Hh * 0.28, I.line, 'Divider');
      return;
    }
    c.bg('#ffffff');
    const X = 9 * u, R = W - 9 * u;
    if (kind === 'section') {
      c.rect(0, 0, W * 0.38, Hh, I.band, 'Section panel');
      c.photo(W * 0.38, 0, W * 0.62, Hh, 'none', undefined, {}, k.labels?.photo);
      T(c, `Section ${String(i).padStart(2, '0')}`, X, Hh * 0.3, W * 0.3, 2.6 * u, I.onBand, 'Section label', { role: 'label', lines: 1 });
      T(c, s.head, X, Hh * 0.37, W * 0.28, 6.5 * u, I.onBand, 'Section title', { face: serif, lines: 4 });
      return;
    }
    T(c, k.kicker, X, 4.6 * u, W * 0.5, 2.2 * u, I.accT, 'Course code', { role: 'label', lines: 1 });
    const t = T(c, s.head, X, 8.4 * u, R - X, 6.4 * u, I.ink, 'Slide title', { face: serif, lines: 1 });
    c.rect(X, t.y + t.h + 2 * u, R - X, 0.14 * u, I.line, 'Title rule');
    c.rect(X, t.y + t.h + 1.75 * u, 14 * u, 0.6 * u, I.band, 'Title rule accent');
    c.rect(X, Hh - 7.4 * u, R - X, 0.12 * u, I.line, 'Footer rule');
    T(c, k.brand, X, Hh - 5.6 * u, W * 0.5, 2.2 * u, I.muted, 'Footer', { lines: 1 });
    T(c, `${i + 1} / ${n}`, R - 20 * u, Hh - 5.6 * u, 20 * u, 2.2 * u, I.muted, 'Slide number', { align: 'right', lines: 1 });
    const bx = { x: X, y: t.y + t.h + 6 * u, w: R - X, h: Hh - t.y - t.h - 16 * u };
    if (kind === 'quote') { quoteBody(c, s, bx, I.ink, I.muted, I.acc); return; }
    body(c, k, s, bx, d);
  });
}

/* ================= D4. Workshop ================= */
export function h4DeckWorkshop(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const dark = pal.dark ? pal.bg : mix(pal.ink, '#0b0b10', 0.4);
  const onD = '#ffffff', mutD = mix('#ffffff', dark, 0.25);
  const acc = pal.dark ? pal.accent : read(pal.accent2, dark, 3.2) === pal.accent2 ? pal.accent2 : read(pal.accent, dark, 3.2);
  const onAcc = onColor(acc);
  const I = H.inks(c);
  const mods = (k.slides ?? []).filter((s) => kindOf(s) === 'section').map((s) => s.head);
  const d: DS = { ink: I.ink, muted: I.muted, acc: I.acc, card: '#ffffff', cardInk: I.ink, cardMuted: I.muted, num: dark, onNum: onD, radius: 1 * u, line: I.line };
  let mod = 0;
  pages(c, k, (s, i, n) => {
    const kind = kindOf(s);
    if (kind === 'section') mod++;
    if (kind === 'title' || kind === 'section' || kind === 'end') {
      c.bg(dark);
      let g = '';
      for (let x = 0; x < W; x += 6 * u) for (let y = 0; y < Hh; y += 6 * u) g += disc(x + 3 * u, y + 3 * u, 0.22 * u, 8);
      c.path(0, 0, W, Hh, g, withAlpha(onD, 0.1), 'Dot grid');
      const big = kind === 'section' ? String(mod).padStart(2, '0') : kind === 'end' ? 'Q&A' : (k.labels?.big ?? '01');
      T(c, big, W * 0.56, Hh * 0.08, W * 0.4, 34 * u, withAlpha(acc, 0.9), 'Module number', { role: 'head', align: 'right', lines: 1 });
      c.rect(8 * u, Hh * 0.62 - 7 * u, 3 * u, 3 * u, acc, 'Accent square');
      H.stack(c, 8 * u, W * 0.62, Hh * 0.42, Hh - 8 * u, [
        { s: kind === 'section' ? `Module ${mod}` : kind === 'end' ? undefined : k.kicker, size: 2.8 * u, role: 'label', color: acc, name: 'Kicker', lines: 1 },
        { s: s.head, size: 8.5 * u, role: 'head', color: onD, name: 'Title', lines: 2, gap: 1.5 },
        { s: s.sub, size: 3 * u, color: mutD, name: 'Subtitle', lines: 3, gap: 2.2 },
        { s: kind !== 'section' ? [k.name, kind === 'end' ? k.web : k.date].filter(Boolean).join('  ·  ') : undefined, size: 2.5 * u, role: 'label', color: onD, name: 'Trainer', lines: 1, gap: 4 },
      ], { align: 'left', anchor: 'bottom' });
      if (kind === 'title' && k.brand) T(c, k.brand, 8 * u, 7 * u, W * 0.4, 2.6 * u, onD, 'Organisation', { role: 'label', lines: 1 });
      return;
    }
    c.bg('#f4f4f6');
    c.rect(0, 0, W, 11 * u, dark, 'Top rail');
    // progress chips for modules
    const chipW = Math.min(30 * u, (W * 0.58) / Math.max(mods.length, 1));
    mods.forEach((m, j) => {
      const x = W - 6 * u - (mods.length - j) * (chipW + 1 * u);
      const on = j + 1 === mod;
      c.rect(x, 3.2 * u, chipW, 4.6 * u, on ? acc : withAlpha(onD, 0.12), 'Module chip', { radius: 2.3 * u });
      cell(c, `${j + 1}. ${m}`, x + 1.4 * u, 3.2 * u, chipW - 2.8 * u, 4.6 * u, 2.2 * u, on ? onAcc : onD, 'Module chip text', { align: 'center', lines: 1 });
    });
    T(c, k.brand ?? k.kicker, 6 * u, 3.6 * u, W * 0.3, 2.4 * u, onD, 'Rail label', { role: 'label', lines: 1 });
    const t = T(c, s.head, 8 * u, 16 * u, W - 16 * u, 6.4 * u, I.ink, 'Slide title', { role: 'head', lines: 1 });
    c.rect(0, 16 * u, 2.2 * u, t.h, acc === pal.accent2 ? I.band : acc, 'Title marker');
    c.rect(0, Hh - 1.2 * u, W * ((i + 1) / n), 1.2 * u, acc, 'Progress bar');
    T(c, `${i + 1}/${n}`, W - 20 * u, Hh - 5.4 * u, 14 * u, 2.2 * u, I.muted, 'Slide number', { align: 'right', lines: 1 });
    const bx = { x: 8 * u, y: t.y + t.h + 4.5 * u, w: W - 16 * u, h: Hh - t.y - t.h - 13 * u };
    if (kind === 'quote') { quoteBody(c, s, bx, I.ink, I.muted, I.acc); return; }
    body(c, k, s, bx, d);
  });
}

/* ================= D5. Play (kids) ================= */
export function h4DeckPlay(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.accent;
  const I = H.inks(c);
  const cols = [pal.accent2, '#ffd166', '#06d6a0', '#ef476f', '#4cc9f0'].map((x) => mix(x, bg, 0.05));
  const d: DS = { ink: I.ink, muted: I.muted, acc: I.acc, card: I.soft, cardInk: I.ink, cardMuted: I.muted, num: I.band, onNum: I.onBand, radius: 2.4 * u, line: I.line };
  pages(c, k, (s, i, n) => {
    const kind = kindOf(s);
    c.bg(bg);
    const M = 4 * u;
    // confetti frame
    const r = H.shapesField(W, Hh, c.r, 70, 2.6 * u, { x: M + 2 * u, y: M + 2 * u, w: W - 2 * M - 4 * u, h: Hh - 2 * M - 4 * u });
    c.path(0, 0, W, Hh, r, withAlpha(cols[i % cols.length]!, 0.9), 'Confetti frame');
    c.rect(M + 0.8 * u, M + 1.2 * u, W - 2 * M, Hh - 2 * M, withAlpha('#000000', 0.12), 'Card shadow', { radius: 4 * u });
    c.rect(M, M, W - 2 * M, Hh - 2 * M, '#ffffff', 'Card', { radius: 4 * u });
    if (kind === 'title' || kind === 'section' || kind === 'end') {
      const icon = k.icons?.[i % (k.icons?.length || 1)] ?? k.icon ?? 'noto:books';
      c.circle(W * 0.74, Hh * 0.5, Hh * 0.3, I.soft2, 'Picture circle');
      c.icon(icon, W * 0.74 - Hh * 0.2, Hh * 0.3, Hh * 0.4, I.ink, 'Picture');
      H.stack(c, 11 * u, W * 0.5, 12 * u, Hh - 12 * u, [
        { s: kind === 'section' ? `Part ${i}` : kind === 'end' ? undefined : k.kicker, size: 3 * u, role: 'label', color: I.accT, name: 'Kicker', lines: 1 },
        { s: s.head, size: 10 * u, role: 'head', color: I.ink, name: 'Title', lines: 3, gap: 1.5 },
        { s: s.sub, size: 3.4 * u, color: I.muted, name: 'Subtitle', lines: 3, gap: 2.5 },
        { s: kind === 'title' ? k.name : undefined, size: 2.8 * u, role: 'label', color: I.ink, name: 'Teacher', lines: 1, gap: 4 },
      ], { align: 'left', anchor: 'middle' });
      return;
    }
    const [pr, pt] = H.pill(c, s.head, { x: 10 * u, y: 9 * u, size: 4.2 * u, bg: I.band, color: I.onBand, role: 'head', name: 'Slide title', maxW: W - 34 * u, padX: 3 * u, padY: 1.4 * u });
    void pr;
    c.circle(W - 14 * u, 14 * u, 4.4 * u, cols[i % cols.length]!, 'Page bubble');
    cell(c, String(i + 1), W - 18.4 * u, 9.6 * u, 8.8 * u, 8.8 * u, 3.8 * u, onColor(cols[i % cols.length]!), 'Page number', { role: 'head', align: 'center', lines: 1 });
    const bx = { x: 11 * u, y: pt.y + pt.h + 7 * u, w: W - 22 * u, h: Hh - pt.y - pt.h - 18 * u };
    if (kind === 'quote') { quoteBody(c, s, bx, I.ink, I.muted, I.acc); return; }
    body(c, k, s, bx, d);
    void n;
  });
}
