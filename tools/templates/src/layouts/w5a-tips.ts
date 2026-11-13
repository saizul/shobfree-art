/** W5-A reels: tips, listicles, how-to steps, myths vs facts, stats, polls, FAQs (9:16, animated). Original layouts. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast } from '../color.ts';
const contrastOk = (a: string, b: string) => contrast(a, b) >= 3.2;
import { E, an, loop, timing, done, rf, T, chip, frame, hf, brandLine, mix, withAlpha, checkD, crossD, arrowD, bubbleD, rr, progress, F, onC } from './w5a-kit.ts';

/** How-to steps: cover page, one page per step (giant numeral + text, slide), end card with CTA. */
export function r5Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'outfit');
  const steps = (k.items ?? []).slice(0, 5);
  const n = steps.length + 2;
  c.page.name = 'Cover';
  c.bg(pal.accent);
  const on = pal.onAccent;
  an(T(c, String(steps.length), { x: g.M, y: H * 0.1, w: g.w, size: 60 * u, name: 'Count', color: withAlpha(on, 0.16), face: F('archivo', 900, { lineH: 0.9 }), align: 'center', maxLines: 1 }), E('pop', 0, 700));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.3 * u, role: 'label', name: 'Kicker', color: on, align: 'center', maxLines: 1 }), E('fade', 300)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 11 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 4 }), E('rise', 500)),
  ], { y0: H * 0.5, y1: H * 0.78, gap: () => 2.5 * u, anchor: 'top' });
  progress(c, 0, n, H * 0.84, on, withAlpha(on, 0.35));
  timing(c, 3500);
  steps.forEach((st, i) => {
    c.newPage(`Step ${i + 1}`, i % 2 ? pal.bg2 : pal.bg);
    an(c.rect(g.M, g.safeT + 5 * u, 16 * u, 1.2 * u, pal.accent, 'Bar', { radius: 0.6 * u }), E('wipe', 0, 500));
    an(T(c, `${k.labels?.step ?? 'Step'} ${i + 1}`, { x: g.M, y: g.safeT + 9 * u, w: g.w, size: 3.4 * u, role: 'label', name: 'Step label', color: pal.accent, maxLines: 1 }), E('fade', 100));
    an(T(c, String(i + 1).padStart(2, '0'), { x: g.M - 2 * u, y: H * 0.17, w: g.w, size: 42 * u, name: 'Step number', color: pal.ink, face: F('archivo', 900, { lineH: 0.9, ls: -0.04 }), maxLines: 1 }), E('drop', 200, 600, 'back-out'));
    const [t1, t2] = st.split('|');
    c.fitStack((s) => [
      an(T(c, t1, { x: g.M, y: 0, w: g.w, size: 10 * u * s, name: 'Step title', color: pal.ink, face: head, maxLines: 3 }), E('rise', 600)),
      t2 ? an(T(c, t2, { x: g.M, y: 0, w: g.w, size: 5.2 * u * s, name: 'Step detail', color: pal.muted, maxLines: 4 }), E('fade', 1000)) : null,
    ], { y0: H * 0.48, y1: H * 0.8, gap: () => 3 * u, anchor: 'top' });
    progress(c, i + 1, n, H * 0.84, pal.accent, pal.deco);
    timing(c, 4000, { type: 'slide', ms: 450 });
  });
  c.newPage('End', pal.ink);
  an(T(c, k.labels?.end ?? 'Save this for later', { x: g.M, y: H * 0.36, w: g.w, size: 9 * u, name: 'End title', color: pal.bg, face: head, align: 'center', maxLines: 3 }), E('pop', 200));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.56, size: 3.3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('rise', 700), loop('pulse', 1600));
  brandLine(c, k.handle, { color: pal.bg, delay: 1000, y: H * 0.66 });
  progress(c, n - 1, n, H * 0.84, pal.accent, withAlpha(pal.bg, 0.3));
  timing(c, 3500, { type: 'push', ms: 450 });
  done(c);
}

/** Checklist: boxes appear, check marks pop one by one, headline + note. */
export function r5Check(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(c.rect(0, 0, W, H * 0.3, pal.accent, 'Header band'), E('fade', 0, 500));
  const on = pal.onAccent;
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: on, maxLines: 1 }), E('fade', 100)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 9 * u * s, name: 'Headline', color: on, face: head, maxLines: 3 }), E('rise', 250)),
  ], { y0: g.safeT + 3 * u, y1: H * 0.27, gap: () => 2 * u, anchor: 'bottom' });
  const items = (k.items ?? []).slice(0, 6);
  const top = H * 0.34, rowH = Math.min(15 * u, (H * 0.44) / Math.max(1, items.length));
  items.forEach((it, i) => {
    const y = top + i * rowH, d = 700 + i * 300, b = 7 * u;
    an(c.rect(g.M, y, b, b, { t: 'none' }, `Box ${i + 1}`, { radius: 1.4 * u, stroke: { c: pal.ink, w: 0.5 * u } }), E('fade', d - 200, 400));
    an(c.path(g.M + 0.6 * u, y - 0.8 * u, b, b, checkD(b, b), pal.accent, `Check ${i + 1}`), E('pop', d + 300, 400));
    an(T(c, it, { x: g.M + b + 4 * u, y: y + 0.2 * u, w: g.w - b - 4 * u, size: 4.2 * u, name: `Item ${i + 1}`, color: pal.ink, maxLines: 2, maxH: rowH - 3 * u }), E('pan', d, 500));
  });
  if (k.note) an(T(c, k.note, { x: g.M, y: top + items.length * rowH + 3 * u, w: g.w, size: 3.4 * u, name: 'Note', color: pal.muted, maxLines: 2 }), E('fade', 700 + items.length * 300 + 300));
  brandLine(c, k.handle, { align: 'left', delay: 700 + items.length * 300 + 400 });
  timing(c, Math.max(6000, (700 + items.length * 300 + 1100) * 2));
  done(c);
}

/** Myth vs fact: page 1 red cross "Myth" + claim, page 2 check "Fact" + the truth (push), optional source. */
export function r5Myth(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'grotesk');
  const red = k.labels?.red ?? '#c62828', green = k.labels?.green ?? '#1b7f4b';
  const page = (i: number, lab: string, txt: string, col: string, isFact: boolean) => {
    if (i) c.newPage(lab); else c.page.name = lab;
    c.bg(isFact ? pal.bg2 : pal.bg);
    if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 0));
    const D = 34 * u, cx = W / 2, cy = H * 0.26;
    an(c.circle(cx, cy, D / 2, col, 'Badge'), E('pop', 100, 600));
    an(c.path(cx - D * 0.26, cy - D * 0.26, D * 0.52, D * 0.52, isFact ? checkD(D * 0.52, D * 0.52) : crossD(D * 0.52, D * 0.52), '#ffffff', 'Badge mark'), E('pop', 300, 500));
    an(T(c, lab, { x: g.M, y: cy + D / 2 + 4 * u, w: g.w, size: 7 * u, name: 'Label', color: contrastOk(col, isFact ? pal.bg2 : pal.bg) ? col : pal.ink, face: F('archivo', 900, { ls: 0.08, upper: true }), align: 'center', maxLines: 1 }), E('rise', 500));
    c.fitStack((s) => [
      an(T(c, txt, { x: g.M, y: 0, w: g.w, size: 9.5 * u * s, name: isFact ? 'Fact' : 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 5 }), E(isFact ? 'rise' : 'fade', 800, 700)),
      isFact && k.note ? an(T(c, k.note, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: 3.4 * u * s, name: 'Source', color: pal.muted, align: 'center', maxLines: 3 }), E('fade', 1300)) : null,
    ], { y0: cy + D / 2 + 16 * u, y1: H * 0.78, gap: () => 5 * u, anchor: 'middle' });
    progress(c, i, 2, H * 0.84, col, pal.deco);
  };
  page(0, k.labels?.myth ?? 'Myth', k.head ?? '', red, false);
  timing(c, 4500);
  page(1, k.labels?.fact ?? 'Fact', k.sub ?? '', green, true);
  brandLine(c, k.handle, { delay: 1600, y: H * 0.88 });
  timing(c, 5500, { type: 'push', ms: 500 });
  done(c);
}

/** Big stat: huge number stomps, three comparison bars wipe in with labels, takeaway + source. */
export function r5Stat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'inter');
  c.bg(lin(180, pal.bg, pal.bg2));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 0));
  const big = T(c, k.labels?.big ?? '72%', { x: g.M - 1 * u, y: g.safeT + 9 * u, w: g.w + 2 * u, size: 36 * u, name: 'Big number', color: pal.accent, face: F('inter', 900, { lineH: 0.9, ls: -0.05 }), maxLines: 1 });
  an(big, E('stomp', 200, 500), loop('pulse', 2400));
  const hy = big.y + big.h + 3 * u;
  const ht = an(T(c, k.head, { x: g.M, y: hy, w: g.w, size: 6.5 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 4 }), E('rise', 600));
  const stats = (k.stats ?? []).slice(0, 4);
  const max = Math.max(...stats.map((s) => parseFloat(s.v) || 1), 1);
  const by = ht.y + ht.h + 7 * u;
  stats.forEach((s, i) => {
    const y = by + i * 13 * u, bw = (g.w * 0.72 * (parseFloat(s.v) || 1)) / max, d = 1100 + i * 250;
    an(T(c, s.l, { x: g.M, y, w: g.w * 0.7, size: 3.2 * u, name: `Bar ${i + 1} label`, color: pal.muted, maxLines: 1 }), E('fade', d));
    an(c.rect(g.M, y + 5 * u, g.w * 0.72, 4.5 * u, pal.deco, `Bar ${i + 1} track`, { radius: 2.25 * u }), E('fade', d, 400));
    an(c.rect(g.M, y + 5 * u, Math.max(4.5 * u, bw), 4.5 * u, i === 0 ? pal.accent : mix(pal.accent, pal.bg, 0.4), `Bar ${i + 1}`, { radius: 2.25 * u }), E('wipe', d + 100, 700));
    an(T(c, s.v, { x: g.M + g.w * 0.75, y: y + 4.2 * u, w: g.w * 0.25, size: 4.4 * u, role: 'num', name: `Bar ${i + 1} value`, color: pal.ink, align: 'right', maxLines: 1 }), E('fade', d + 400));
  });
  if (k.note) an(T(c, k.note, { x: g.M, y: by + stats.length * 13 * u + 4 * u, w: g.w, size: 2.6 * u, name: 'Source', color: pal.muted, maxLines: 2 }), E('fade', 2400));
  brandLine(c, k.handle, { align: 'left', delay: 2500 });
  timing(c, 6500);
  done(c);
}

/** This or that: two photos stacked, a VS badge pops between, question on top, comment prompt. */
export function r5Versus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 6);
  const head = hf(c, k.labels?.hf, 'bungee');
  c.bg(pal.ink);
  const [a, b] = (k.items ?? ['A', 'B']).map((x) => x.split('|'));
  const hints = (k.labels?.photos ?? '').split(',');
  const qh = H * 0.2, ph = (H - qh - H * 0.12) / 2;
  an(T(c, k.head, { x: g.M, y: g.safeT, w: g.w, size: 7 * u, name: 'Headline', color: pal.bg, face: head, align: 'center', maxLines: 2, maxH: qh - g.safeT + 2 * u }), E('drop', 0));
  const slot = (i: number, lab: string[] | undefined) => {
    const y = qh + i * ph;
    an(frame(c, 0, y, W, ph - 0.6 * u, 'rect', hints[i] || 'none', { name: `Option ${i ? 'B' : 'A'} photo` }), E(i ? 'pan-right' : 'pan', 300 + i * 250, 800));
    const col = i ? pal.accent2 : pal.accent;
    const lb = an(chip(c, `${i ? 'B' : 'A'}  ·  ${lab?.[0] ?? ''}`, { x: i ? W - g.M : g.M, y: i ? y + ph - 13 * u : y + 4 * u, size: 4 * u, bg: col, color: onC(col), anchor: i ? 'right' : 'left', face: F('montserrat', 900), role: 'head' }), E('pop', 900 + i * 250));
    return lb;
  };
  slot(0, a);
  slot(1, b);
  const D = 22 * u, cy = qh + ph - 0.3 * u;
  an(c.circle(W / 2, cy, D / 2 + 1.2 * u, pal.ink, 'VS ring'), E('pop', 1400));
  an(c.circle(W / 2, cy, D / 2, pal.bg, 'VS disc'), E('pop', 1450), loop('pulse', 1500));
  an(T(c, 'VS', { x: W / 2 - D / 2, y: cy - 4.4 * u, w: D, size: 7 * u, name: 'VS', color: pal.ink, face: F('archivo', 900, { lineH: 1.1 }), align: 'center', maxLines: 1 }), E('pop', 1500), loop('pulse', 1500));
  an(T(c, k.cta ?? 'Comment A or B', { x: g.M, y: H - H * 0.12 + 2.5 * u, w: g.w, size: 3.4 * u, role: 'label', name: 'Prompt', color: pal.bg, align: 'center', maxLines: 1 }), E('fade', 2000));
  timing(c, 6000);
  done(c);
}

/** FAQ chat: question bubbles (left) and answer bubbles (right) pop in turn, like a messaging thread. */
export function r5Chat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 6);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg2);
  an(c.rect(0, 0, W, H * 0.17, pal.surface, 'Top bar'), E('fade', 0, 400));
  an(c.circle(g.M + 6 * u, H * 0.17 - 9 * u, 5 * u, pal.accent, 'Avatar'), E('pop', 100));
  an(T(c, (k.brand ?? 'A').slice(0, 1), { x: g.M + 1 * u, y: H * 0.17 - 12.6 * u, w: 10 * u, size: 5 * u, name: 'Avatar letter', color: pal.onAccent, face: F('montserrat', 900), align: 'center', maxLines: 1 }), E('pop', 100));
  an(T(c, k.brand ?? '', { x: g.M + 14 * u, y: H * 0.17 - 12 * u, w: g.w - 16 * u, size: 3.6 * u, name: 'Brand', color: pal.ink, face: F('montserrat', 800), maxLines: 1 }), E('fade', 200));
  an(T(c, k.head, { x: g.M, y: H * 0.19, w: g.w, size: 6.5 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 1 }), E('rise', 300));
  let y = H * 0.27;
  const pairs = (k.items ?? []).slice(0, 3).map((x) => x.split('|'));
  pairs.forEach(([q, a], i) => {
    const d = 700 + i * 900;
    for (const [txt, right, dd] of [[q, false, d], [a, true, d + 400]] as [string | undefined, boolean, number][]) {
      if (!txt) continue;
      const bw = g.w * 0.78, x = right ? W - g.M - bw : g.M;
      const col = right ? pal.accent : pal.surface, ink = right ? pal.onAccent : pal.ink;
      const t = T(c, txt, { x: x + 4 * u, y: y + 2.5 * u, w: bw - 8 * u, size: 4 * u, name: right ? `Answer ${i + 1}` : `Question ${i + 1}`, color: ink, maxLines: 4 });
      c.hug(t, 1);
      const w = t.w + 8 * u, h = t.h + 5 * u, bx = right ? W - g.M - w : g.M;
      t.x = bx + 4 * u;
      const bub = c.path(bx, y, w, h + 2.4 * u, bubbleD(w, h + 2.4 * u, right), col, right ? `Answer ${i + 1} bubble` : `Question ${i + 1} bubble`);
      c.front(t);
      an([bub, t] as Obj[], E('pop', Math.min(dd, 2700), 450));
      y += h + 5 * u;
    }
  });
  if (k.cta && y < H * 0.8) an(chip(c, k.cta, { x: W / 2, y: Math.max(y + 1 * u, H * 0.74), size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('fade', 2900));
  timing(c, 7500);
  done(c);
}

/** Notebook tips: ruled paper with a margin line, handwritten title, tips written in, doodle arrow + circle. */
export function r5Notebook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c, 9);
  const paper = '#fffdf6', ink = '#1f2a44', red = '#d9534f';
  c.bg(paper);
  let lines = '';
  for (let y = H * 0.12; y < H; y += 6.5 * u) lines += rr(0, y, W, 0.18 * u, 0);
  an(c.path(0, 0, W, H, lines, withAlpha('#7aa7d9', 0.45), 'Ruled lines'), E('fade', 0, 500));
  an(c.rect(g.M + 2 * u, 0, 0.3 * u, H, withAlpha(red, 0.6), 'Margin line'), E('wipe', 0, 600));
  const title = F('caveat', 700, { lineH: 1.0, scale: 1.25 }), hand = F('kalam', 400, { lineH: 1.25 });
  const tx = g.M + 6 * u, tw = W - tx - 6 * u;
  an(T(c, k.head, { x: tx, y: g.safeT + 3 * u, w: tw, size: 10 * u, name: 'Headline', color: ink, face: title, maxLines: 2 }), E('fade', 200, 800));
  const items = (k.items ?? []).slice(0, 5);
  let y = H * 0.3;
  items.forEach((it, i) => {
    const d = 900 + i * 400;
    an(T(c, `${i + 1}.`, { x: tx, y, w: 8 * u, size: 5.2 * u, name: `Number ${i + 1}`, color: red, face: F('caveat', 700, { scale: 1.2 }), maxLines: 1 }), E('pop', d));
    const t = an(T(c, it, { x: tx + 8 * u, y, w: tw - 8 * u, size: 4.6 * u, name: `Tip ${i + 1}`, color: ink, face: hand, maxLines: 3 }), E('wipe', d + 100, 700));
    y += Math.max(t.h, 6 * u) + 4.5 * u;
  });
  an(c.path(W - 30 * u, y + 2 * u, 22 * u, 12 * u, arrowD(22 * u, 12 * u), withAlpha(red, 0.85), 'Doodle arrow', { rot: 160 }), E('pop', 900 + items.length * 400));
  if (k.note) an(T(c, k.note, { x: tx, y: y + 3 * u, w: tw - 28 * u, size: 5 * u, name: 'Note', color: red, face: title, maxLines: 2 }), E('fade', 1000 + items.length * 400));
  brandLine(c, k.handle, { align: 'left', color: '#55607a', delay: 1100 + items.length * 400 });
  timing(c, Math.max(6500, (1700 + items.length * 400) * 2));
  done(c);
}

/** Hook + tips: page 1 bold hook with a bouncing arrow, page 2 three numbered tip cards (push). */
export function r5Hook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'anton');
  c.page.name = 'Hook';
  c.bg(rad(0.5, 0.4, 0.9, mix(pal.accent, '#ffffff', 0.12), pal.accent));
  const on = pal.onAccent;
  an(chip(c, k.kicker ?? 'Stop scrolling', { x: W / 2, y: g.safeT + 8 * u, size: 3.4 * u, bg: on, color: pal.accent, anchor: 'center' }), E('drop', 0), loop('wobble', 2200));
  an(T(c, k.head, { x: g.M, y: H * 0.3, w: g.w, size: 13 * u, name: 'Headline', color: on, face: head, align: 'center', maxLines: 4, maxH: H * 0.36 }), E('stomp', 300, 500));
  an(c.path(W / 2 - 6 * u, H * 0.72, 12 * u, 16 * u, arrowD(16 * u, 12 * u), on, 'Arrow', { rot: 90 }), E('drop', 900), loop('hop', 1200));
  timing(c, 3500);
  c.newPage('Tips', pal.bg);
  an(T(c, k.labels?.tipsTitle ?? k.head, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 6 * u, name: 'Tips title', color: pal.ink, face: head, maxLines: 2 }), E('fade', 0));
  const items = (k.items ?? []).slice(0, 3);
  items.forEach((it, i) => {
    const y = H * 0.24 + i * 19 * u, d = 300 + i * 350;
    an(c.rect(g.M, y, g.w, 16 * u, i === 0 ? pal.accent : pal.surface, `Card ${i + 1}`, { radius: 3 * u }), E('pan-right', d));
    const ink = i === 0 ? pal.onAccent : pal.ink;
    an(T(c, String(i + 1), { x: g.M + 3 * u, y: y + 2.5 * u, w: 10 * u, size: 9 * u, name: `Card ${i + 1} number`, color: ink, face: head, align: 'center', maxLines: 1, maxH: 11 * u }), E('pop', d + 200));
    an(T(c, it, { x: g.M + 16 * u, y: y + 3.5 * u, w: g.w - 20 * u, size: 4 * u, name: `Tip ${i + 1}`, color: ink, maxLines: 2, maxH: 9.5 * u }), E('pan-right', d));
  });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.24 + items.length * 19 * u + 4 * u, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 1700), loop('pulse', 1600));
  brandLine(c, k.handle, { delay: 1900 });
  timing(c, 5500, { type: 'push', ms: 450 });
  done(c);
}
