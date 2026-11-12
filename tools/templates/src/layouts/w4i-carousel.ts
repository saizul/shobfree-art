/** W4-I multi-page carousels (LinkedIn / Instagram) and Pinterest pins. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/** Progress dots at the bottom of a carousel page. */
function dots(c: Ctx, i: number, n: number, y: number, on: string, off: string) {
  const s = 1.4 * c.u, g = 1.2 * c.u, w = n * s + (n - 1) * g + s * 2;
  let x = c.W / 2 - w / 2;
  for (let j = 0; j < n; j++) {
    const ww = j === i ? s * 3 : s;
    c.rect(x, y, ww, s, j === i ? on : off, 'Progress dot', { radius: s / 2 });
    x += ww + g;
  }
}
/** Author line: monogram + name + role. */
function author(c: Ctx, k: Copy, x: number, y: number, ink: string, mut: string, disc: string, discInk: string) {
  if (!k.name) return;
  const r = 3.6 * c.u;
  K.monogram(c, k.name, x + r, y + r, r, disc, discInk);
  c.text(k.name, { x: x + 2 * r + 2 * c.u, y: y + 0.2 * c.u, w: c.W * 0.5, size: 2.8 * c.u, role: 'head', name: 'Author', color: ink, maxLines: 1 });
  if (k.role) c.text(k.role, { x: x + 2 * r + 2 * c.u, y: y + 4 * c.u, w: c.W * 0.55, size: 2.4 * c.u, name: 'Author role', color: mut, maxLines: 1 });
}

/* 37. Tips carousel: cover with swipe cue, one numbered tip per page, save/follow end page. items: "Head|Body" */
export function i4CarouselTips(c: Ctx, k: Copy) {
  const tips = K.rows(k).slice(0, 7);
  const n = tips.length + 2;
  const { W, H, u, pal } = c;
  const M = 8 * u;
  // cover
  c.page.name = 'Cover';
  c.bg(pal.accent);
  c.path(W * 0.55, -W * 0.1, W * 0.6, W * 0.6, K.ringD(W * 0.3, W * 0.3, W * 0.3, 6 * u), withAlpha(pal.onAccent, 0.12), 'Ring');
  K.lines(c, M, W - 2 * M, M + 6 * u, H - 22 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 10 * u, role: 'head', color: pal.onAccent, lines: 4, name: 'Title' },
    { s: k.sub, size: 3.4 * u, color: pal.onAccent, lines: 3, name: 'Subtitle' },
  ], { anchor: 'middle', gap: 2 * u });
  author(c, k, M, H - M - 8 * u, pal.onAccent, pal.onAccent, pal.onAccent, pal.accent);
  const aw = 16 * u;
  c.path(W - M - aw, H - M - 6 * u, aw, 6 * u, K.fatArrowD(aw, 6 * u, 0.3), pal.onAccent, 'Swipe arrow');
  K.label(c, k.labels?.swipe ?? 'Swipe', W - M - aw - 2 * u, H - M - 4.6 * u, 2.6 * u, pal.onAccent, 'right', W * 0.3, 'Swipe label');
  // tips
  tips.forEach(([h, b], i) => {
    c.newPage(`Tip ${i + 1}`, pal.bg);
    c.rect(0, 0, W, 1.6 * u, pal.accent, 'Top bar');
    const num = c.text(String(i + 1).padStart(2, '0'), { x: M, y: M, w: W * 0.5, size: 22 * u, role: 'num', name: 'Tip number', color: pal.accent, maxLines: 1, lineH: 0.9 });
    K.lines(c, M, W - 2 * M, num.y + num.h + 4 * u, H - 16 * u, [
      { s: h, size: 9 * u, role: 'head', color: pal.ink, lines: 3, name: 'Tip title' },
      { s: b, size: 5 * u, color: pal.muted, lines: 6, name: 'Tip text' },
    ], { anchor: 'middle', gap: 3 * u });
    dots(c, i + 1, n, H - M, pal.accent, withAlpha(pal.ink, 0.18));
    if (k.handle) K.label(c, k.handle, W - M, M + 1 * u, 2.4 * u, pal.muted, 'right', W * 0.4, 'Handle');
  });
  // end
  c.newPage('Follow', pal.ink);
  K.lines(c, M, W - 2 * M, M, H - 26 * u, [
    { s: k.labels?.endKicker ?? 'Found this useful?', size: 3 * u, role: 'label', color: K.best(pal.ink, pal.accent2, pal.accent, pal.bg), lines: 1, name: 'End kicker' },
    { s: k.labels?.end ?? 'Save it for later and share it with a friend.', size: 8 * u, role: 'head', color: pal.bg, lines: 4, name: 'End title' },
  ], { anchor: 'middle', gap: 2 * u, extra: () => [K.cta(c, k.cta ?? 'Follow for more', M, 0, 3 * u, pal.accent2, K.on(pal.accent2))] });
  author(c, k, M, H - M - 12 * u, pal.bg, mix(pal.bg, pal.ink, 0.3), pal.accent2, K.on(pal.accent2));
  dots(c, n - 1, n, H - M + 1 * u, pal.accent2, withAlpha(pal.bg, 0.25));
}

/* 38. Seamless carousel: one wave ribbon flows across every page; step discs ride on it. items: "Head|Body" */
export function i4CarouselFlow(c: Ctx, k: Copy) {
  const steps = K.rows(k).slice(0, 6);
  const n = steps.length + 1;
  const { W, H, u, pal } = c;
  const M = 8 * u, wy = H * 0.62, amp = H * 0.08, period = W * 1.25, t = 5 * u;
  const wave = (i: number) => {
    c.path(0, wy - amp - t, W, 2 * amp + 2 * t, K.shiftD(K.waveRibbonD(W, amp + t, amp, period, t, (i * W * 2 * Math.PI) / period), 0, 0), pal.accent, 'Flow ribbon');
    c.path(0, wy - amp - t + 6 * u, W, 2 * amp + 2 * t, K.waveRibbonD(W, amp + t, amp * 0.8, period, t * 0.35, (i * W * 2 * Math.PI) / period + 0.6), withAlpha(pal.accent2, 0.8), 'Flow thread');
  };
  const yAt = (i: number, x: number) => wy + Math.sin(((i * W + x) / period) * Math.PI * 2) * amp;
  c.page.name = 'Cover';
  c.bg(lin(180, pal.bg, pal.bg2));
  wave(0);
  K.lines(c, M, W - 2 * M, M, wy - amp - 8 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9.6 * u, role: 'head', color: pal.ink, lines: 4, name: 'Title' },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 2, name: 'Subtitle' },
  ], { anchor: 'middle', gap: 2 * u });
  K.lines(c, M, W - 2 * M, wy + amp + 8 * u, H - M, [
    { s: k.labels?.swipe ?? 'Swipe to follow the steps', size: 3 * u, role: 'label', color: pal.ink, lines: 1, name: 'Swipe label' },
    { s: k.handle, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Handle' },
  ], { anchor: 'middle', gap: 1 * u });
  steps.forEach(([h, b], i) => {
    const p = i + 1;
    c.newPage(`Step ${p}`, lin(180, pal.bg, pal.bg2));
    wave(p);
    const dx = W * 0.3, dy = yAt(p, dx), r = 7 * u;
    c.circle(dx, dy, r + 1 * u, pal.bg, 'Step ring');
    c.circle(dx, dy, r, pal.ink, 'Step disc');
    const nt = c.text(String(p), { x: dx - r, y: 0, w: 2 * r, size: 7 * u, role: 'num', name: 'Step number', color: pal.bg, align: 'center', maxLines: 1, lineH: 1 });
    nt.y = dy - nt.h / 2;
    K.lines(c, M, W - 2 * M, M, wy - amp - 10 * u, [
      { s: `${k.labels?.step ?? 'Step'} ${p}`, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Step label' },
      { s: h, size: 9.4 * u, role: 'head', color: pal.ink, lines: 3, name: 'Step title' },
    ], { anchor: 'bottom', gap: 1.6 * u });
    K.lines(c, M, W - 2 * M, wy + amp + 10 * u, H - M, [
      { s: b, size: 4.8 * u, color: pal.ink, lines: 5, name: 'Step text' },
    ], { anchor: 'top' });
  });
}

/* 39. Data carousel: cover, one big stat per page (bar or donut), takeaway page. items: "72%|label|0.72" */
export function i4CarouselData(c: Ctx, k: Copy) {
  const stats = K.rows(k).slice(0, 5);
  const n = stats.length + 2;
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.page.name = 'Cover';
  c.bg(pal.ink);
  c.path(M, H * 0.55, W - 2 * M, H * 0.3, K.barsD(W - 2 * M, H * 0.3, [0.3, 0.45, 0.4, 0.62, 0.7, 0.9], 0.4, 1 * u), withAlpha(pal.accent2, 0.35), 'Bars');
  K.lines(c, M, W - 2 * M, M, H * 0.52, [
    { s: k.kicker, size: 3 * u, role: 'label', color: K.best(pal.ink, pal.accent2, pal.accent, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.bg, lines: 4, name: 'Title' },
  ], { anchor: 'middle', gap: 2 * u });
  if (k.note) K.label(c, k.note, M, H - M - 3 * u, 2.4 * u, mix(pal.bg, pal.ink, 0.3), 'left', W - 2 * M, 'Source');
  stats.forEach(([v, l, f], i) => {
    c.newPage(`Stat ${i + 1}`, pal.bg);
    const frac = Math.max(0.05, Math.min(1, Number(f ?? 0.5)));
    const donut = i % 2 === 0;
    if (donut) {
      const R = W * 0.26, cx = W / 2, cy = H * 0.36;
      c.path(cx - R, cy - R, 2 * R, 2 * R, K.ringD(R, R, R, 6 * u), withAlpha(pal.ink, 0.08), 'Donut track');
      c.path(cx - R, cy - R, 2 * R, 2 * R, K.donutD(2 * R, 6 * u, 0, Math.PI * 2 * frac), pal.accent, 'Donut value');
      const vt = c.text(v ?? '', { x: cx - R * 0.7, y: 0, w: R * 1.4, size: R * 0.5, role: 'num', name: 'Stat value', color: pal.ink, align: 'center', maxLines: 1 });
      vt.y = cy - vt.h / 2;
      K.lines(c, M, W - 2 * M, cy + R + 6 * u, H - 14 * u, [{ s: l, size: 6 * u, role: 'head', color: pal.ink, lines: 4, name: 'Stat label' }], { anchor: 'top', align: 'center' });
    } else {
      const vt = c.text(v ?? '', { x: M, y: M + 4 * u, w: W - 2 * M, size: 22 * u, role: 'num', name: 'Stat value', color: pal.accent, maxLines: 1 });
      const by = vt.y + vt.h + 5 * u, bw = W - 2 * M;
      c.rect(M, by, bw, 6 * u, withAlpha(pal.ink, 0.08), 'Bar track', { radius: 3 * u });
      c.rect(M, by, bw * frac, 6 * u, pal.accent, 'Bar value', { radius: 3 * u });
      K.lines(c, M, W - 2 * M, by + 12 * u, H - 14 * u, [{ s: l, size: 6.4 * u, role: 'head', color: pal.ink, lines: 4, name: 'Stat label' }], { anchor: 'top' });
    }
    if (k.note) K.label(c, k.note, M, H - M - 8 * u, 2.3 * u, pal.muted, 'left', W - 2 * M, 'Source');
    dots(c, i + 1, n, H - M, pal.accent, withAlpha(pal.ink, 0.18));
  });
  c.newPage('Takeaway', pal.accent);
  K.lines(c, M, W - 2 * M, M, H - 20 * u, [
    { s: k.labels?.endKicker ?? 'The takeaway', size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'End kicker' },
    { s: k.labels?.end ?? k.sub, size: 7.6 * u, role: 'head', color: pal.onAccent, lines: 5, name: 'Takeaway' },
  ], { anchor: 'middle', gap: 2 * u, extra: () => [K.cta(c, k.cta, M, 0, 3 * u, pal.onAccent, pal.accent)] });
  author(c, k, M, H - M - 12 * u, pal.onAccent, pal.onAccent, pal.onAccent, pal.accent);
}

/* 40. Pin guide: photo top, angled title band, numbered list, site footer. items: list */
export function i4PinGuide(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u, ph = H * 0.42;
  c.bg(pal.bg);
  K.ph(c, 0, 0, W, ph + 6 * u, 'none', k.labels?.photo);
  const by = ph - 6 * u, bh = 30 * u;
  c.path(0, by, W, bh + 8 * u, K.poly([[0, 6 * u], [W, 0], [W, bh + 2 * u], [0, bh + 8 * u]]), pal.accent, 'Title band');
  K.lines(c, M, W - 2 * M, by + 8 * u, by + bh, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Title' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center' });
  const items = (k.items ?? []).slice(0, 6);
  const y0 = by + bh + 12 * u, y1 = H - M - 8 * u, rh = (y1 - y0) / Math.max(1, items.length);
  items.forEach((it, i) => {
    const y = y0 + i * rh;
    c.circle(M + 3.6 * u, y + 3.6 * u, 3.6 * u, pal.ink, 'Number disc');
    c.text(String(i + 1), { x: M, y: y + 1.2 * u, w: 7.2 * u, size: 3.8 * u, role: 'num', name: 'Number', color: pal.bg, align: 'center', maxLines: 1, lineH: 1.1 });
    const t = c.text(it, { x: M + 10 * u, y, w: W - 2 * M - 10 * u, size: 4.4 * u, role: 'head', name: 'List item', color: pal.ink, maxLines: 2, maxH: rh - 1 * u });
    t.y = y + 3.6 * u - Math.min(t.h, 4.8 * u) / 2;
  });
  if (k.web) K.label(c, k.web, W / 2, H - M - 3 * u, 2.6 * u, pal.muted, 'center', W - 2 * M, 'Website');
}

/* 41. Checklist pin: taped paper sheet with tick boxes on a coloured ground. items: checklist */
export function i4PinChecklist(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.dotsD(W, H, 5 * u, 0.5 * u), withAlpha(pal.onAccent, 0.12), 'Dots');
  const px = 7 * u, py = 12 * u, pw = W - 14 * u, phh = H - 24 * u;
  c.rect(px, py, pw, phh, '#fffdf8', 'Paper', { rot: -1.2, shadow: K.soft(c, 0.25, 1, 4) });
  c.rect(W / 2 - 12 * u, py - 3 * u, 24 * u, 7 * u, withAlpha('#f6e7a8', 0.9), 'Tape', { rot: 3 });
  const ink = '#1d1b19', mut = '#57524b';
  const x = px + 7 * u, w = pw - 14 * u;
  const top = K.lines(c, x, w, py + 9 * u, py + 40 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: K.best('#fffdf8', pal.accent, ink), lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: ink, lines: 3, name: 'Title' },
  ], { anchor: 'top', gap: 1.4 * u });
  const items = (k.items ?? []).slice(0, 9);
  const y0 = top.bottom + 6 * u, y1 = py + phh - 12 * u, rh = Math.min(13 * u, (y1 - y0) / Math.max(1, items.length));
  items.forEach((it, i) => {
    const y = y0 + i * rh, done = i < Number(k.labels?.done ?? 2);
    c.rect(x, y, 4.4 * u, 4.4 * u, done ? pal.accent : { t: 'none' }, 'Checkbox', { radius: 0.8 * u, stroke: { c: done ? pal.accent : ink, w: 0.35 * u } });
    if (done) c.icon('ph:check', x + 0.5 * u, y + 0.5 * u, 3.4 * u, pal.onAccent, 'Tick');
    c.text(it, { x: x + 7 * u, y: y - 0.3 * u, w: w - 7 * u, size: 4 * u, name: 'Checklist item', color: done ? mut : ink, maxLines: 1, extra: done ? { strike: true } : {} });
    c.rect(x + 7 * u, y + rh - 1.6 * u, w - 7 * u, 0.2 * u, withAlpha(ink, 0.12), 'Rule');
  });
  if (k.web) K.label(c, k.web, W / 2, py + phh - 7 * u, 2.6 * u, mut, 'center', w, 'Website');
}

/* 42. Collage pin: one tall photo, two small photos and an overlapping title card. */
export function i4PinCollage(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = 1.6 * u;
  c.bg(pal.bg);
  const topH = H * 0.5, sw = (W - 3 * g) / 2;
  K.ph(c, g, g, W - 2 * g, topH - g, 'rounded', k.labels?.photo1 ?? k.labels?.photo);
  const by = H * 0.68;
  K.ph(c, g, by, sw, H - by - g, 'rounded', k.labels?.photo2 ?? k.labels?.photo);
  K.ph(c, 2 * g + sw, by, sw, H - by - g, 'rounded', k.labels?.photo3 ?? k.labels?.photo);
  const cw = W * 0.84, cx = (W - cw) / 2, cy = topH - 8 * u, ch = by - cy + 6 * u;
  c.rect(cx, cy, cw, ch, pal.surface, 'Title card', { radius: 2.4 * u, shadow: K.soft(c, 0.2, 1, 4) });
  K.lines(c, cx + 6 * u, cw - 12 * u, cy + 4 * u, cy + ch - 4 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: pal.ink, lines: 3, name: 'Title' },
    { s: k.web, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Website' },
  ], { anchor: 'middle', gap: 1.4 * u, align: 'center' });
}
