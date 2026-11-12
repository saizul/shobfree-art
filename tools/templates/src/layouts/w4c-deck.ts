/**
 * W4-C presentation decks (16:9, 8–12 slides). One layout = one deck design system that renders every slide kind:
 * title, agenda, section, bullets, grid, stats, chart, timeline, process, compare, team, table, quote, photo, end.
 * Six systems: Swiss, Bold, Photo, Dark, Editorial, Playful. u = 1 % of the slide height (10.8 px).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox, moveY } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { quoteMarks } from '../art.ts';
import { P, bars, bottom, contacts, disc, dotsD, ellPts, hatchD, hole, initials, lin, lineArea, mix, onColor, pp, readable, ringsD, thick, vc, withAlpha, K, type Pt } from './w4c-kit.ts';

import type { DSlide } from '../content/w4c-tags.ts';

type StyleId = 'swiss' | 'bold' | 'photo' | 'dark' | 'editorial' | 'playful';
interface T { bg: string; ink: string; muted: string; acc: string; accFill: string; onAcc: string; card: string; cardInk: string; cardMuted: string; line: string; dark: boolean }
interface Box { x: number; y: number; w: number; h: number }

const BODY = 3.1, SMALL = 2.5;

/* ---------------- theme per style ---------------- */
function theme(c: Ctx, st: StyleId, alt = false): T {
  const p = c.pal;
  const mk = (bg: string, card: string): T => {
    const dark = onColor(bg) === '#ffffff';
    const ink = dark ? (p.dark ? p.ink : '#ffffff') : (p.dark ? '#15171c' : p.ink);
    const muted = dark ? (p.dark ? p.muted : withAlpha('#ffffff', 0.86)) : (p.dark ? '#4b5058' : p.muted);
    const acc = readable(p.dark ? p.accent : p.accent, bg, 3.2);
    const cardDark = onColor(card) === '#ffffff';
    return {
      bg, ink: readable(ink.slice(0, 7), bg), muted: readable(muted.slice(0, 7), bg), acc, accFill: p.accent, onAcc: p.onAccent, card,
      cardInk: cardDark ? '#ffffff' : (p.dark ? '#15171c' : p.ink), cardMuted: cardDark ? '#e6e8ee' : (p.dark ? '#4b5058' : p.muted),
      line: withAlpha(dark ? '#ffffff' : '#000000', 0.14), dark,
    };
  };
  switch (st) {
    case 'swiss': return mk(p.dark ? '#ffffff' : '#ffffff', p.dark ? '#f2f3f5' : p.bg);
    case 'bold': return alt ? mk(p.accent, mix(p.accent, '#ffffff', 0.85)) : mk(p.dark ? p.bg : p.bg, p.dark ? p.surface : '#ffffff');
    case 'photo': return mk(p.dark ? '#ffffff' : p.bg, p.dark ? '#f2f3f5' : '#ffffff');
    case 'dark': { const b = p.dark ? p.bg : mix(p.ink, '#000000', 0.25); return mk(b, mix(b, '#ffffff', 0.08)); }
    case 'editorial': return mk(p.dark ? '#f7f3ec' : p.bg, p.dark ? '#ffffff' : p.surface);
    case 'playful': return mk(p.dark ? '#fffaf2' : p.bg, '#ffffff');
  }
}

/* ---------------- shared bits ---------------- */
function footer(c: Ctx, k: Copy, n: number, total: number, t: T, st: StyleId) {
  const { W, H, u } = c;
  const y = H - 6.2 * u;
  if (st === 'editorial') c.rect(6 * u, y - 1.6 * u, W - 12 * u, 0.12 * u, t.line, 'Footer rule');
  c.text(k.brand ?? '', { x: 6 * u, y, w: W * 0.5, size: SMALL * u, role: 'label', name: 'Footer brand', color: t.muted, maxLines: 1 });
  c.text(st === 'swiss' || st === 'editorial' ? `${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : String(n), { x: W - 26 * u, y, w: 20 * u, size: SMALL * u, role: 'label', name: 'Page number', color: t.muted, align: 'right', maxLines: 1 });
}

/** Content header for the style. Returns the content box. */
function header(c: Ctx, s: DSlide, n: number, t: T, st: StyleId): Box {
  const { W, H, u } = c;
  const M = 6 * u;
  let y = 7 * u;
  if (st === 'swiss') {
    c.rect(0, 0, 1.2 * u, H, t.accFill, 'Edge bar');
    const num = c.text(String(n).padStart(2, '0'), { x: M, y, w: 12 * u, size: 2.6 * u, role: 'label', name: 'Slide number', color: t.acc, maxLines: 1 });
    const h = c.text(s.head, { x: M + 10 * u, y: y - 0.9 * u, w: W - 2 * M - 10 * u, size: 5.2 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    void num;
    y = h.y + h.h + 2.2 * u;
    c.rect(M, y, W - 2 * M, 0.15 * u, t.line, 'Title rule');
    y += 3 * u;
  } else if (st === 'bold') {
    if (s.kicker) { const kk = c.text(s.kicker, { x: M, y, w: W * 0.6, size: SMALL * u, role: 'label', name: 'Slide kicker', color: t.acc, maxLines: 1 }); y = kk.y + kk.h + 1 * u; }
    const h = c.text(s.head, { x: M, y, w: W * 0.8, size: 6.4 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    y = h.y + h.h + 1.6 * u;
    c.rect(M, y, 9 * u, 0.9 * u, t.accFill, 'Title underline');
    c.circle(W - 4 * u, 4 * u, 14 * u, withAlpha(c.pal.accent2, 0.5), 'Corner disc');
    y += 4.2 * u;
  } else if (st === 'photo') {
    c.rect(M, y, 0.8 * u, 6.2 * u, t.accFill, 'Title mark');
    const h = c.text(s.head, { x: M + 2.6 * u, y: 0, w: W * 0.8, size: 5 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    vc(h, y + 3.1 * u);
    y += 6.2 * u + 4.5 * u;
  } else if (st === 'dark') {
    if (s.kicker) { const kk = c.text(s.kicker.toUpperCase(), { x: M, y, w: W * 0.6, size: SMALL * u, role: 'label', name: 'Slide kicker', color: t.acc, maxLines: 1 }); y = kk.y + kk.h + 1.2 * u; }
    const h = c.text(s.head, { x: M, y, w: W * 0.82, size: 5.4 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    y = h.y + h.h + 4.5 * u;
  } else if (st === 'editorial') {
    c.rect(M, 5 * u, W - 2 * M, 0.25 * u, t.ink, 'Header rule');
    c.text((s.kicker ?? 'Section').toUpperCase(), { x: M, y: 6.2 * u, w: W * 0.5, size: SMALL * u, role: 'label', name: 'Running head', color: t.muted, maxLines: 1 });
    const h = c.text(s.head, { x: M, y: 11 * u, w: W * 0.85, size: 6 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    y = h.y + h.h + 4 * u;
  } else {
    // playful: title in a rounded tab + blobs
    c.path(W - 26 * u, -10 * u, 36 * u, 30 * u, pp(ellPts(18 * u, 15 * u, 18 * u, 15 * u, 0.3, 40)), withAlpha(c.pal.accent2, 0.55), 'Corner blob');
    c.path(-8 * u, H - 16 * u, 24 * u, 22 * u, pp(ellPts(12 * u, 11 * u, 12 * u, 11 * u, -0.4, 40)), withAlpha(c.pal.accent, 0.18), 'Corner blob');
    const h = c.text(s.head, { x: 0, y: 0, w: W * 0.78, size: 4.6 * u, role: 'head', name: 'Slide title', color: t.onAcc, maxLines: 1 });
    c.hug(h, 4);
    const tw = h.w + 7 * u, th = h.h + 3.2 * u;
    c.rect(M, y - 1 * u, tw, th, t.accFill, 'Title tab', { radius: th / 2 });
    h.x = M + 3.5 * u; h.y = y - 1 * u + 1.6 * u;
    c.front(h);
    y += th + 4 * u;
  }
  return { x: M, y, w: W - 2 * M, h: H - 10 * u - y };
}

function bg(c: Ctx, t: T, st: StyleId) {
  const { W, H, u } = c;
  if (st === 'dark') {
    c.bg(lin(135, t.bg, mix(t.bg, '#000000', 0.35)));
    c.path(W * 0.62, -H * 0.3, W * 0.6, W * 0.6, pp(ellPts(W * 0.3, W * 0.3, W * 0.3, W * 0.3, 0, 60)), { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(c.pal.accent, 0.22) }, { o: 1, c: withAlpha(c.pal.accent, 0) }] }, 'Glow');
    c.path(0, 0, W, H, dotsD(W, H, 4 * u, 0.12 * u), withAlpha('#ffffff', 0.06), 'Dot grid');
  } else if (st === 'editorial') {
    c.bg(t.bg);
  } else c.bg(t.bg);
}

const iconOf = (s: string | undefined) => (s && s.includes(':') ? s : s ? `lucide:${s}` : 'lucide:circle-check');

/* ---------------- content renderers ---------------- */
function cardRect(c: Ctx, x: number, y: number, w: number, h: number, t: T, st: StyleId, name = 'Card') {
  const u = c.u;
  const r = st === 'playful' ? 3 * u : st === 'editorial' || st === 'swiss' ? 0.4 * u : 1.6 * u;
  const extra = st === 'editorial' || st === 'swiss' ? { stroke: { c: t.line, w: 0.15 * u } } : st === 'playful' || st === 'photo' ? { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2.5 * u } } : {};
  return c.rect(x, y, w, h, st === 'editorial' ? withAlpha(t.card, 0) : t.card, name, { radius: r, ...extra });
}

function agenda(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 8);
  const cols = items.length > 4 ? 2 : 1;
  const rows = Math.ceil(items.length / cols);
  const cw = (b.w - (cols - 1) * 5 * u) / cols, rh = Math.min(b.h / rows, 17 * u);
  items.forEach((it, i) => {
    const [a, d] = P(it);
    const x = b.x + Math.floor(i / rows) * (cw + 5 * u), y = b.y + (i % rows) * rh;
    const num = c.text(String(i + 1).padStart(2, '0'), { x, y, w: 10 * u, size: 5.6 * u, role: 'head', name: 'Agenda number', color: t.acc, maxLines: 1 });
    const tt = c.text(a ?? '', { x: x + 12 * u, y: y + 0.4 * u, w: cw - 12 * u, size: 3.7 * u, role: 'head', name: 'Agenda item', color: t.ink, maxLines: 1 });
    if (d) c.text(d, { x: x + 12 * u, y: tt.y + tt.h + 0.5 * u, w: cw - 12 * u, size: SMALL * u, name: 'Agenda detail', color: t.muted, maxLines: 1 });
    void num;
    if (i % rows < rows - 1) c.rect(x, y + rh - 1.6 * u, cw, 0.12 * u, t.line, 'Row rule');
  });
}

function bullets(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 6);
  let x0 = b.x, w0 = b.w;
  if (s.sub) {
    const lw = b.w * 0.34;
    c.text(s.sub, { x: b.x, y: b.y, w: lw - 4 * u, size: 3.2 * u, role: st === 'editorial' ? 'head' : 'body', name: 'Lead text', color: t.ink, maxH: b.h });
    x0 = b.x + lw; w0 = b.w - lw;
  }
  const rh = Math.min(b.h / items.length, 16 * u);
  items.forEach((it, i) => {
    const [a, d] = P(it);
    const y = b.y + i * rh;
    if (st === 'playful' || st === 'bold') {
      c.circle(x0 + 2.4 * u, y + 2.4 * u, 2.4 * u, t.accFill, 'Bullet disc');
      vc(c.text(String(i + 1), { x: x0, y: 0, w: 4.8 * u, size: 2.4 * u, role: 'head', name: 'Bullet number', color: t.onAcc, align: 'center', maxLines: 1 }), y + 2.4 * u);
    } else c.icon('lucide:check', x0, y + 0.4 * u, 3.4 * u, t.acc, 'Bullet icon');
    const tt = c.text(a ?? '', { x: x0 + 7 * u, y, w: w0 - 7 * u, size: 3.6 * u, role: 'head', name: 'Bullet title', color: t.ink, maxLines: 1 });
    if (d) c.text(d, { x: x0 + 7 * u, y: tt.y + tt.h + 0.4 * u, w: w0 - 7 * u, size: BODY * u * 0.92, name: 'Bullet text', color: t.muted, maxLines: rh > 12 * u ? 2 : 1 });
  });
}

function grid(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 6);
  const n = items.length, cols = n <= 4 ? n : 3, rows = Math.ceil(n / cols);
  const g = 2.5 * u, cw = (b.w - (cols - 1) * g) / cols, ch = Math.min((b.h - (rows - 1) * g) / rows, rows > 1 ? 30 * u : 44 * u);
  items.forEach((it, i) => {
    const [ic, a, d] = P(it);
    const x = b.x + (i % cols) * (cw + g), y = b.y + Math.floor(i / cols) * (ch + g);
    cardRect(c, x, y, cw, ch, t, st);
    const p = 3 * u, is = 7.5 * u;
    if (st === 'dark' || st === 'swiss') c.rect(x + p, y + p, is, is, withAlpha(c.pal.accent, 0.18), 'Icon tile', { radius: 1.2 * u });
    else c.circle(x + p + is / 2, y + p + is / 2, is / 2, st === 'editorial' ? withAlpha(t.accFill, 0.14) : t.accFill, 'Icon disc');
    c.icon(iconOf(ic), x + p + is * 0.22, y + p + is * 0.22, is * 0.56, st === 'dark' || st === 'swiss' || st === 'editorial' ? readable(c.pal.accent, t.card, 3) : t.onAcc, 'Card icon');
    const tt = c.text(a ?? '', { x: x + p, y: y + p + is + 2 * u, w: cw - 2 * p, size: 3.4 * u, role: 'head', name: 'Card title', color: t.cardInk, maxLines: 2 });
    if (d) c.text(d, { x: x + p, y: tt.y + tt.h + 0.8 * u, w: cw - 2 * p, size: SMALL * u * 1.1, name: 'Card text', color: t.cardMuted, maxH: y + ch - p - (tt.y + tt.h + 0.8 * u) });
  });
}

function stats(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const ss = (s.stats ?? []).slice(0, 4);
  const n = ss.length, g = 3 * u, cw = (b.w - (n - 1) * g) / n;
  const ch = Math.min(s.sub ? b.h - 9 * u : b.h, 38 * u);
  ss.forEach((x, i) => {
    const cx = b.x + i * (cw + g);
    if (st === 'editorial' || st === 'swiss') {
      c.rect(cx, b.y, cw, 0.5 * u, i === 0 ? t.accFill : t.ink, 'Stat rule');
      const v = c.text(x.v, { x: cx, y: b.y + 3 * u, w: cw - 2 * u, size: 10 * u, role: 'num', name: 'Stat value', color: i === 0 ? t.acc : t.ink, maxLines: 1 });
      c.text(x.l, { x: cx, y: v.y + v.h + 1.5 * u, w: cw - 2 * u, size: 3 * u, name: 'Stat label', color: t.muted, maxLines: 3 });
    } else {
      const hi = i === 0 && st !== 'dark';
      c.rect(cx, b.y, cw, ch, hi ? t.accFill : t.card, 'Stat card', { radius: st === 'playful' ? 3 * u : 1.6 * u });
      const ink = hi ? t.onAcc : t.cardInk, mut = hi ? t.onAcc : t.cardMuted;
      const v = c.text(x.v, { x: cx + 3 * u, y: 0, w: cw - 6 * u, size: 9.5 * u, role: 'num', name: 'Stat value', color: st === 'dark' && !hi ? readable(c.pal.accent, t.card, 3) : ink, maxLines: 1 });
      const l = c.text(x.l, { x: cx + 3 * u, y: 0, w: cw - 6 * u, size: 3 * u, name: 'Stat label', color: mut, maxLines: 3 });
      const tot = v.h + 1.2 * u + l.h;
      v.y = b.y + ch / 2 - tot / 2; l.y = v.y + v.h + 1.2 * u;
    }
  });
  if (s.sub) c.text(s.sub, { x: b.x, y: b.y + ch + 4 * u, w: b.w, size: SMALL * u, name: 'Footnote', color: t.muted, maxLines: 1 });
}

function chart(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const data = (s.items ?? []).map((it) => { const [l, v, sv] = P(it); return { l: l ?? '', v: Number(v), s: sv || v }; });
  const cw = b.w * 0.6;
  if (st !== 'editorial') cardRect(c, b.x, b.y, cw, b.h, t, st, 'Chart card');
  const p = st === 'editorial' ? 0 : 3 * u;
  const ink = st === 'editorial' ? t.ink : t.cardInk, mut = st === 'editorial' ? t.muted : t.cardMuted;
  const bg = st === 'editorial' ? t.bg : t.card;
  if (s.kind === 'line') {
    const max = Math.max(...data.map((d) => d.v)) * 1.15;
    const ch = b.h - 2 * p - 6 * u;
    lineArea(c, b.x + p + 2 * u, b.y + p + 2 * u, cw - 2 * p - 4 * u, ch - 2 * u, data.map((d) => d.v / max), readable(c.pal.accent, bg, 3), 0.5 * u);
    data.forEach((d, i) => c.text(d.l, { x: b.x + p + 2 * u + (i / (data.length - 1)) * (cw - 2 * p - 4 * u) - 5 * u, y: b.y + b.h - p - 3.4 * u, w: 10 * u, size: SMALL * u * 0.95, name: 'Axis label', color: mut, align: 'center', maxLines: 1 }));
  } else bars(c, b.x + p, b.y + p, cw - 2 * p, b.h - 2 * p, data, { col: withAlpha(readable(c.pal.accent, bg, 2.2), 0.45), hi: readable(c.pal.accent, bg, 3), hiIndex: data.length - 1, ink, muted: mut, grid: withAlpha(ink, 0.1), size: SMALL * u });
  const rx = b.x + cw + 5 * u, rw = b.w - cw - 5 * u;
  let y = b.y;
  if (s.sub) { const t1 = c.text(s.sub, { x: rx, y, w: rw, size: 3.4 * u, role: 'head', name: 'Chart insight', color: t.ink, maxLines: 4 }); y = t1.y + t1.h + 3 * u; }
  for (const it of (s.stats ?? []).slice(0, 3)) {
    const v = c.text(it.v, { x: rx, y, w: rw, size: 4.8 * u, role: 'num', name: 'Key figure', color: t.acc, maxLines: 1 });
    const l = c.text(it.l, { x: rx, y: v.y + v.h + 0.3 * u, w: rw, size: SMALL * u, name: 'Key figure label', color: t.muted, maxLines: 2 });
    y = l.y + l.h + 2.4 * u;
  }
}

function timeline(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 6);
  const n = items.length, step = b.w / n;
  const ly = b.y + 9 * u;
  c.rect(b.x, ly - 0.25 * u, b.w, 0.5 * u, withAlpha(t.ink, 0.2), 'Timeline line');
  items.forEach((it, i) => {
    const [when, a, d] = P(it);
    const x = b.x + i * step;
    const w = c.text(when ?? '', { x, y: b.y, w: step - 2 * u, size: 3.6 * u, role: 'num', name: 'Timeline date', color: t.acc, maxLines: 1 });
    void w;
    c.circle(x + 1.6 * u, ly, 1.6 * u, i === n - 1 ? t.accFill : t.bg, 'Timeline dot', { stroke: { c: t.accFill, w: 0.5 * u } });
    const tt = c.text(a ?? '', { x, y: ly + 4.5 * u, w: step - 3 * u, size: 3.4 * u, role: 'head', name: 'Milestone', color: t.ink, maxLines: 2 });
    if (d) c.text(d, { x, y: tt.y + tt.h + 1 * u, w: step - 3 * u, size: SMALL * u, name: 'Milestone text', color: t.muted, maxH: b.y + b.h - tt.y - tt.h - 1 * u });
  });
  void st;
}

function process(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 5);
  const n = items.length, g = 1.2 * u, cw = (b.w - (n - 1) * g) / n, ah = 11 * u, tip = 3.5 * u;
  items.forEach((it, i) => {
    const [a, d] = P(it);
    const x = b.x + i * (cw + g);
    const pts: Pt[] = i === 0 ? [[0, 0], [cw - tip, 0], [cw, ah / 2], [cw - tip, ah], [0, ah]] : [[0, 0], [cw - tip, 0], [cw, ah / 2], [cw - tip, ah], [0, ah], [tip, ah / 2]];
    const col = mix(c.pal.accent, t.dark ? '#000000' : '#ffffff', (n - 1 - i) * (0.5 / Math.max(1, n - 1)));
    c.path(x, b.y, cw, ah, pp(pts), col, 'Process arrow');
    vc(c.text(`${String(i + 1).padStart(2, '0')}`, { x: x + (i ? tip + 1.5 * u : 2.5 * u), y: 0, w: cw * 0.5, size: 4 * u, role: 'num', name: 'Step number', color: onColor(col), maxLines: 1 }), b.y + ah / 2);
    const tt = c.text(a ?? '', { x, y: b.y + ah + 3 * u, w: cw - 1.5 * u, size: 3.4 * u, role: 'head', name: 'Step title', color: t.ink, maxLines: 2 });
    if (d) c.text(d, { x, y: tt.y + tt.h + 1 * u, w: cw - 1.5 * u, size: SMALL * u, name: 'Step text', color: t.muted, maxH: b.y + b.h - tt.y - tt.h - 1 * u });
  });
  void st;
}

function compare(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = s.items ?? [];
  const cut = items.indexOf('---');
  const L = items.slice(0, cut), R = items.slice(cut + 1);
  const g = 4 * u, cw = (b.w - g) / 2;
  b = { ...b, h: Math.min(b.h, 50 * u) };
  [L, R].forEach((col, j) => {
    const x = b.x + j * (cw + g);
    const hi = j === 1;
    cardRect(c, x, b.y, cw, b.h, t, st, 'Compare card');
    const hh = 8 * u;
    c.rect(x, b.y, cw, hh, hi ? t.accFill : withAlpha(t.dark ? '#ffffff' : '#000000', 0.08), 'Compare header', { radius: st === 'playful' ? 3 * u : st === 'editorial' || st === 'swiss' ? 0.4 * u : 1.6 * u });
    vc(c.text(col[0] ?? '', { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 3.2 * u, role: 'head', name: 'Compare title', color: hi ? t.onAcc : t.cardInk, maxLines: 1 }), b.y + hh / 2);
    const rows = col.slice(1, 6);
    const rh = Math.min((b.h - hh - 4 * u) / Math.max(rows.length, 1), 10 * u);
    rows.forEach((r, i) => {
      const y = b.y + hh + 3 * u + i * rh;
      c.icon(hi ? 'lucide:circle-check' : 'lucide:circle-minus', x + 3 * u, y + 0.2 * u, 3 * u, hi ? readable(c.pal.accent, t.card, 3) : t.cardMuted, 'Compare icon');
      c.text(r, { x: x + 7.5 * u, y, w: cw - 10.5 * u, size: BODY * u, name: 'Compare point', color: t.cardInk, maxLines: 2 });
    });
  });
}

function team(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const items = (s.items ?? []).slice(0, 5);
  const n = items.length, cw = b.w / n, r = Math.min(11 * u, cw * 0.3);
  items.forEach((it, i) => {
    const [name, role, d] = P(it);
    const cx = b.x + i * cw + cw / 2, cy = b.y + r + 2 * u;
    const col = i % 2 ? c.pal.accent2 : c.pal.accent;
    c.circle(cx, cy, r + 0.8 * u, t.bg, 'Avatar ring', { stroke: { c: withAlpha(col, 0.6), w: 0.4 * u } });
    c.circle(cx, cy, r, col, 'Avatar');
    vc(c.text(initials(name ?? ''), { x: cx - r, y: 0, w: 2 * r, size: r * 0.7, role: 'head', name: 'Initials', color: onColor(col), align: 'center', maxLines: 1 }), cy);
    const nt = c.text(name ?? '', { x: cx - cw / 2 + u, y: cy + r + 3 * u, w: cw - 2 * u, size: 3.5 * u, role: 'head', name: 'Member name', color: t.ink, align: 'center', maxLines: 1 });
    const rt = c.text(role ?? '', { x: cx - cw / 2 + u, y: nt.y + nt.h + 0.6 * u, w: cw - 2 * u, size: SMALL * u, role: 'label', name: 'Member role', color: t.acc, align: 'center', maxLines: 2 });
    if (d) c.text(d, { x: cx - cw / 2 + 2 * u, y: rt.y + rt.h + 1.2 * u, w: cw - 4 * u, size: SMALL * u, name: 'Member bio', color: t.muted, align: 'center', maxLines: 3 });
  });
  void st;
}

function table(c: Ctx, s: DSlide, b: Box, t: T, st: StyleId) {
  const u = c.u;
  const rows = (s.items ?? []).map(P).slice(0, 7);
  const cols = rows[0]?.length ?? 1;
  const rh = Math.min(b.h / rows.length, 10.5 * u);
  const fw = b.w * (cols > 3 ? 0.34 : 0.4), ow = (b.w - fw) / Math.max(cols - 1, 1);
  const cx = (j: number) => (j === 0 ? b.x : b.x + fw + (j - 1) * ow);
  const cwid = (j: number) => (j === 0 ? fw : ow);
  rows.forEach((r, i) => {
    const y = b.y + i * rh;
    const head = i === 0;
    if (head) c.rect(b.x, y, b.w, rh, t.accFill, 'Table header', { radius: st === 'playful' ? 2 * u : 0.4 * u });
    else if (i % 2 === 0) c.rect(b.x, y, b.w, rh, withAlpha(t.dark ? '#ffffff' : c.pal.accent, t.dark ? 0.06 : 0.07), 'Table stripe');
    if (!head) c.rect(b.x, y + rh - 0.1 * u, b.w, 0.1 * u, t.line, 'Row rule');
    r.forEach((cell, j) => {
      const col = head ? t.onAcc : j === 0 ? t.ink : t.muted;
      vc(c.text(cell, { x: cx(j) + 2.4 * u, y: 0, w: cwid(j) - 4 * u, size: head ? SMALL * u * 1.05 : BODY * u * 0.95, role: head ? 'label' : j === 0 ? 'head' : 'body', name: head ? 'Column head' : 'Cell', color: col, align: j === 0 ? 'left' : 'center', maxLines: 1 }), y + rh / 2);
    });
  });
}

function quote(c: Ctx, s: DSlide, k: Copy, t: T, st: StyleId) {
  const { W, H, u } = c;
  const qs = 12 * u;
  c.path(W / 2 - qs / 2, H * 0.14, qs, qs * 0.75, quoteMarks(qs, qs * 0.75), st === 'dark' ? c.pal.accent : withAlpha(t.accFill, 0.85), 'Quote marks');
  c.fitStack((sc) => [
    c.text(s.sub ?? '', { x: W * 0.14, y: 0, w: W * 0.72, size: 5 * u * sc, role: st === 'editorial' || st === 'photo' ? 'head' : 'head', name: 'Quote', color: t.ink, align: 'center', maxLines: 4, italic: st === 'editorial' }),
    c.text(s.head, { x: W * 0.2, y: 0, w: W * 0.6, size: 2.6 * u, role: 'label', name: 'Quote author', color: t.acc, align: 'center', maxLines: 1 }),
  ], { y0: H * 0.28, y1: H - 12 * u, gap: () => 4 * u, anchor: 'middle' });
  void k;
}

/* ---------------- full-slide compositions per style ---------------- */
function titleSlide(c: Ctx, s: DSlide, k: Copy, st: StyleId, hint?: string) {
  const { W, H, u, pal } = c;
  const kick = s.kicker ?? k.kicker;
  const block = (x: number, w: number, y0: number, y1: number, ink: string, sub: string, acc: string, size = 9, align: 'left' | 'center' = 'left', anchor: 'top' | 'middle' | 'bottom' = 'middle') =>
    c.fitStack((sc) => [
      kick ? c.text(kick, { x, y: 0, w, size: 2.6 * u, role: 'label', name: 'Kicker', color: acc, maxLines: 1, align }) : null,
      c.text(s.head, { x, y: 0, w, size: size * u * sc, role: 'head', name: 'Deck title', color: ink, maxLines: 3, align }),
      s.sub ? c.text(s.sub, { x, y: 0, w, size: 3.2 * u, name: 'Deck subtitle', color: sub, maxLines: 3, align }) : null,
    ], { y0, y1, gap: () => 2.6 * u, anchor });
  if (st === 'swiss') {
    c.bg('#ffffff');
    const t = theme(c, st);
    const pw = W * 0.38;
    c.rect(W - pw, 0, pw, H, pal.dark ? pal.bg : pal.accent, 'Colour field');
    const on = onColor(pal.dark ? pal.bg : pal.accent);
    c.path(W - pw * 0.85, H - pw * 0.95, pw * 1.1, pw * 1.1, ringsD(pw * 1.1, 6, 0.18 * u), withAlpha(on, 0.25), 'Rings');
    c.rect(6 * u, 8 * u, 10 * u, 1.2 * u, t.accFill, 'Accent bar');
    block(6 * u, W - pw - 14 * u, 14 * u, H - 16 * u, t.ink, t.muted, t.acc, 9, 'left', 'middle');
    c.text(k.brand ?? '', { x: 6 * u, y: H - 9 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: t.muted, maxLines: 1 });
    if (k.date) c.text(k.date, { x: W - pw + 6 * u, y: H - 9 * u, w: pw - 12 * u, size: SMALL * u, role: 'label', name: 'Date', color: on, align: 'right', maxLines: 1 });
  } else if (st === 'bold') {
    c.bg(pal.accent);
    const on = pal.onAccent;
    c.circle(W * 0.82, H * 0.5, H * 0.46, withAlpha(pal.accent2, 0.9), 'Big disc');
    c.circle(W * 0.82, H * 0.5, H * 0.28, pal.accent, 'Inner disc');
    c.circle(W * 0.66, H * 0.2, 4 * u, on, 'Small dot');
    block(7 * u, W * 0.47, 10 * u, H - 14 * u, on, on, on, 10, 'left', 'middle');
    c.text(k.brand ?? '', { x: 7 * u, y: H - 9 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: on, maxLines: 1 });
  } else if (st === 'photo') {
    const has = c.photoBg(0, 0, W, H, hint);
    if (!has) c.bg(lin(135, pal.accent, mix(pal.accent, '#000000', 0.5)));
    c.rect(0, 0, W * 0.72, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha('#0b0d12', 0.9) }, { o: 0.65, c: withAlpha('#0b0d12', 0.72) }, { o: 1, c: withAlpha('#0b0d12', 0) }] }, 'Scrim');
    c.rect(7 * u, H * 0.3, 8 * u, 0.8 * u, pal.accent, 'Accent bar');
    block(7 * u, W * 0.55, H * 0.33, H - 12 * u, '#ffffff', '#e8eaef', '#ffffff', 9, 'left', 'top');
    c.text(k.brand ?? '', { x: 7 * u, y: H - 9 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: '#ffffff', maxLines: 1 });
  } else if (st === 'dark') {
    const t = theme(c, st);
    bg(c, t, st);
    const sz = H * 0.62;
    c.path(W - sz - 6 * u, (H - sz) / 2, sz, sz, ringsD(sz, 5, 0.2 * u), withAlpha(pal.accent, 0.35), 'Orbit rings');
    c.circle(W - sz / 2 - 6 * u, H / 2, sz * 0.13, pal.accent, 'Core');
    c.circle(W - sz * 0.15 - 6 * u, H / 2 - sz * 0.3, 1.6 * u, pal.accent2, 'Satellite');
    block(7 * u, W * 0.56, 10 * u, H - 14 * u, t.ink, t.muted, t.acc, 9, 'left', 'middle');
    c.text(k.brand ?? '', { x: 7 * u, y: H - 9 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: t.muted, maxLines: 1 });
  } else if (st === 'editorial') {
    const t = theme(c, st);
    c.bg(t.bg);
    const pw = W * 0.4;
    c.photo(W - pw - 6 * u, 6 * u, pw, H - 12 * u, 'none', undefined, {}, hint);
    c.rect(6 * u, 6 * u, W - pw - 18 * u, 0.4 * u, t.ink, 'Top rule');
    c.text((k.brand ?? '').toUpperCase(), { x: 6 * u, y: 8 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: t.ink, maxLines: 1 });
    block(6 * u, W - pw - 20 * u, 16 * u, H - 16 * u, t.ink, t.muted, t.acc, 9.5, 'left', 'bottom');
    c.rect(6 * u, H - 9.5 * u, W - pw - 18 * u, 0.15 * u, t.ink, 'Bottom rule');
    if (k.date) c.text(k.date, { x: 6 * u, y: H - 8.2 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Date', color: t.muted, maxLines: 1 });
  } else {
    const t = theme(c, st);
    c.bg(t.bg);
    c.path(W * 0.55, -H * 0.15, W * 0.55, H * 1.1, pp(ellPts(W * 0.275, H * 0.55, W * 0.27, H * 0.55, 0.15, 60)), pal.accent, 'Big blob');
    c.path(W * 0.5, H * 0.62, H * 0.42, H * 0.42, pp(ellPts(H * 0.21, H * 0.21, H * 0.21, H * 0.19, 0.6, 40)), pal.accent2, 'Small blob');
    c.path(W * 0.62, H * 0.12, W * 0.3, W * 0.3, dotsD(W * 0.3, W * 0.3, 3.2 * u, 0.5 * u), withAlpha(pal.onAccent, 0.35), 'Dots');
    if (s.kicker === undefined && k.icon) c.icon(k.icon, W * 0.72, H * 0.3, H * 0.34, pal.onAccent, 'Hero icon');
    block(7 * u, W * 0.46, 10 * u, H - 14 * u, t.ink, t.muted, t.acc, 8.5, 'left', 'middle');
    c.text(k.brand ?? '', { x: 7 * u, y: H - 9 * u, w: W * 0.4, size: SMALL * u, role: 'label', name: 'Brand', color: t.muted, maxLines: 1 });
  }
}

function sectionSlide(c: Ctx, s: DSlide, n: number, st: StyleId, hint?: string) {
  const { W, H, u, pal } = c;
  const no = String(s.kicker ?? String(n).padStart(2, '0'));
  if (st === 'photo') {
    c.bg(pal.dark ? pal.bg : pal.ink);
    c.photo(W * 0.5, 0, W * 0.5, H, 'none', undefined, {}, s.photo ?? hint);
    const on = onColor(pal.dark ? pal.bg : pal.ink);
    c.fitStack((sc) => [
      c.text(no, { x: 7 * u, y: 0, w: W * 0.38, size: 12 * u, role: 'num', name: 'Section number', color: pal.accent, maxLines: 1 }),
      c.text(s.head, { x: 7 * u, y: 0, w: W * 0.38, size: 7 * u * sc, role: 'head', name: 'Section title', color: on, maxLines: 3 }),
      s.sub ? c.text(s.sub, { x: 7 * u, y: 0, w: W * 0.38, size: 3 * u, name: 'Section text', color: on, maxLines: 3 }) : null,
    ], { y0: 10 * u, y1: H - 10 * u, gap: () => 2.5 * u, anchor: 'middle' });
    return;
  }
  const bgc = st === 'swiss' ? (pal.dark ? pal.bg : pal.accent) : st === 'bold' ? (pal.dark ? pal.accent : pal.ink) : st === 'dark' ? pal.accent : st === 'editorial' ? (pal.dark ? pal.bg : pal.accent) : pal.accent;
  const on = onColor(bgc);
  if (st === 'dark') {
    const t = theme(c, st);
    bg(c, t, st);
    c.text(no, { x: 6 * u, y: H * 0.1, w: W * 0.5, size: 30 * u, role: 'num', name: 'Section number', color: withAlpha(pal.accent, 0.3), maxLines: 1 });
    c.fitStack((sc) => [
      c.text(s.head, { x: 7 * u, y: 0, w: W * 0.7, size: 7.5 * u * sc, role: 'head', name: 'Section title', color: t.ink, maxLines: 2 }),
      s.sub ? c.text(s.sub, { x: 7 * u, y: 0, w: W * 0.6, size: 3 * u, name: 'Section text', color: t.muted, maxLines: 3 }) : null,
    ], { y0: H * 0.45, y1: H - 10 * u, gap: () => 2.5 * u, anchor: 'top' });
    return;
  }
  c.bg(bgc);
  if (st === 'editorial') {
    c.rect(6 * u, 6 * u, W - 12 * u, H - 12 * u, { t: 'none' }, 'Frame', { stroke: { c: withAlpha(on, 0.5), w: 0.2 * u } });
    c.fitStack((sc) => [
      c.text(no, { x: W * 0.2, y: 0, w: W * 0.6, size: 3 * u, role: 'label', name: 'Section number', color: on, align: 'center', maxLines: 1 }),
      c.text(s.head, { x: W * 0.15, y: 0, w: W * 0.7, size: 8 * u * sc, role: 'head', name: 'Section title', color: on, align: 'center', maxLines: 2 }),
      s.sub ? c.text(s.sub, { x: W * 0.2, y: 0, w: W * 0.6, size: 3 * u, name: 'Section text', color: on, align: 'center', maxLines: 3 }) : null,
    ], { y0: 12 * u, y1: H - 12 * u, gap: () => 3 * u, anchor: 'middle' });
    return;
  }
  if (st === 'playful') {
    c.path(-W * 0.1, H * 0.55, W * 0.5, H * 0.7, pp(ellPts(W * 0.25, H * 0.35, W * 0.25, H * 0.35, 0.2, 40)), withAlpha(pal.accent2, 0.8), 'Blob');
    c.path(W * 0.7, -H * 0.2, W * 0.4, H * 0.6, pp(ellPts(W * 0.2, H * 0.3, W * 0.2, H * 0.3, -0.3, 40)), withAlpha(on, 0.15), 'Blob');
  } else if (st === 'bold') {
    c.path(W * 0.6, 0, W * 0.4, H, hatchD(W * 0.4, H, 4 * u, 1.2 * u), withAlpha(pal.accent, 0.8), 'Hatch');
  } else {
    c.path(W - H * 0.9, H * 0.05, H * 0.9, H * 0.9, ringsD(H * 0.9, 6, 0.18 * u), withAlpha(on, 0.25), 'Rings');
  }
  c.fitStack((sc) => [
    c.text(no, { x: 7 * u, y: 0, w: W * 0.5, size: 14 * u, role: 'num', name: 'Section number', color: on, maxLines: 1 }),
    c.text(s.head, { x: 7 * u, y: 0, w: W * 0.55, size: 7.5 * u * sc, role: 'head', name: 'Section title', color: on, maxLines: 2 }),
    s.sub ? c.text(s.sub, { x: 7 * u, y: 0, w: W * 0.5, size: 3 * u, name: 'Section text', color: on, maxLines: 3 }) : null,
  ], { y0: 10 * u, y1: H - 10 * u, gap: () => 2.4 * u, anchor: 'middle' });
}

function photoSlide(c: Ctx, s: DSlide, k: Copy, t: T, st: StyleId, n: number, total: number, hint?: string) {
  const { W, H, u } = c;
  bg(c, t, st);
  const pw = W * 0.46;
  const left = n % 2 === 0;
  const px = left ? 0 : W - pw;
  if (st === 'playful') c.photo(left ? 5 * u : W - pw + 1 * u, 6 * u, pw - 6 * u, H - 12 * u, 'rounded', undefined, {}, s.photo ?? hint);
  else c.photo(px, 0, pw, H, 'none', undefined, {}, s.photo ?? hint);
  const x = left ? pw + 6 * u : 6 * u, w = W - pw - 12 * u;
  c.fitStack((sc) => [
    s.kicker ? c.text(s.kicker, { x, y: 0, w, size: SMALL * u, role: 'label', name: 'Slide kicker', color: t.acc, maxLines: 1 }) : null,
    c.text(s.head, { x, y: 0, w, size: 6 * u * sc, role: 'head', name: 'Slide title', color: t.ink, maxLines: 3 }),
    s.sub ? c.text(s.sub, { x, y: 0, w, size: 2.9 * u, name: 'Slide text', color: t.muted, maxLines: 5 }) : null,
    ...(s.items ?? []).slice(0, 4).map((it) => {
      const [a, d] = P(it);
      const ic = c.icon('lucide:arrow-right', x, 0, 3 * u, t.acc, 'Point icon');
      const tt = c.text(d ? `${a} — ${d}` : (a ?? ''), { x: x + 5 * u, y: 0, w: w - 5 * u, size: BODY * u, name: 'Point', color: t.ink, maxLines: 2 });
      ic.y = tt.y + 0.3 * u;
      return [ic, tt] as Obj[];
    }),
  ], { y0: 9 * u, y1: H - 12 * u, gap: () => 2.4 * u, anchor: 'middle' });
  // footer on the text side only
  const fy = H - 6.2 * u;
  c.text(String(n), { x: left ? W - 26 * u : pw - 26 * u, y: fy, w: 20 * u, size: SMALL * u, role: 'label', name: 'Page number', color: t.muted, align: 'right', maxLines: 1 });
  void k; void total;
}

function endSlide(c: Ctx, s: DSlide, k: Copy, st: StyleId) {
  const { W, H, u, pal } = c;
  const bgc = st === 'dark' ? (pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.25)) : st === 'editorial' ? theme(c, st).bg : pal.dark ? pal.bg : st === 'swiss' ? '#ffffff' : pal.accent;
  if (st === 'dark') bg(c, theme(c, st), st); else c.bg(bgc);
  const on = st === 'editorial' || st === 'swiss' ? readable(theme(c, st).ink.slice(0, 7), bgc) : onColor(bgc);
  const acc = readable(pal.accent, bgc, 3);
  if (st === 'bold' || st === 'playful') {
    c.circle(W * 0.1, H * 0.95, H * 0.3, withAlpha(pal.accent2, 0.8), 'Disc');
    c.circle(W * 0.92, H * 0.08, H * 0.2, withAlpha(on, 0.15), 'Disc');
  } else if (st === 'swiss') c.rect(0, H - 2 * u, W, 2 * u, pal.accent, 'Bottom band');
  else if (st === 'editorial') c.rect(W / 2 - 6 * u, H * 0.2, 12 * u, 0.4 * u, acc, 'Rule');
  else if (st === 'photo') { const ok = c.photoBg(0, 0, W, H, k.labels?.photo); if (ok) c.rect(0, 0, W, H, withAlpha('#0b0d12', 0.78), 'Scrim'); }
  const onP = st === 'photo' && !pal.dark && c.page.objects.some((o) => o.type === 'image') ? '#ffffff' : on;
  const rows = contacts(k, false).slice(0, 3);
  c.fitStack((sc) => [
    c.text(s.head, { x: W * 0.12, y: 0, w: W * 0.76, size: 10 * u * sc, role: 'head', name: 'Closing title', color: onP, align: 'center', maxLines: 2 }),
    s.sub ? c.text(s.sub, { x: W * 0.15, y: 0, w: W * 0.7, size: 3.2 * u, name: 'Closing text', color: onP, align: 'center', maxLines: 3 }) : null,
    rows.length ? c.text(rows.map((r) => r.text).join('   ·   '), { x: W * 0.08, y: 0, w: W * 0.84, size: 2.6 * u, role: 'label', name: 'Contacts', color: st === 'swiss' || st === 'editorial' ? acc : onP, align: 'center', maxLines: 2 }) : null,
  ], { y0: 12 * u, y1: H - 12 * u, gap: () => 3.2 * u, anchor: 'middle' });
}

/* ---------------- deck driver ---------------- */
function deck(c: Ctx, k: Copy, st: StyleId) {
  const u = c.u;
  const list = (k.slides ?? []) as unknown as DSlide[];
  const hint = k.labels?.photo;
  const total = list.length;
  list.forEach((s, i) => {
    const n = i + 1;
    if (i > 0) c.newPage(`Slide ${n}`);
    else c.page.name = 'Slide 1';
    if (s.kind === 'title') return titleSlide(c, s, k, st, s.photo ?? hint);
    if (s.kind === 'section') return sectionSlide(c, s, n, st, hint);
    if (s.kind === 'end') return endSlide(c, s, k, st);
    const t = theme(c, st);
    if (s.kind === 'photo') return photoSlide(c, s, k, t, st, n, total, hint);
    bg(c, t, st);
    if (s.kind === 'quote') { quote(c, s, k, t, st); footer(c, k, n, total, t, st); return; }
    const b = header(c, s, n, t, st);
    const fn = { agenda, bullets, grid, stats, chart, timeline, process, compare, team, table, line: chart }[s.kind as 'agenda'];
    const mark = c.page.objects.length;
    fn?.(c, s, b, t, st);
    const added = c.page.objects.slice(mark);
    if (added.length) { const bb = bbox(added); const free = b.y + b.h - (bb.y + bb.h); if (free > 3 * u) moveY(added, Math.min(free / 2, 14 * u)); }
    footer(c, k, n, total, t, st);
  });
}

export const w4cDeckSwiss = (c: Ctx, k: Copy) => deck(c, k, 'swiss');
export const w4cDeckBold = (c: Ctx, k: Copy) => deck(c, k, 'bold');
export const w4cDeckPhoto = (c: Ctx, k: Copy) => deck(c, k, 'photo');
export const w4cDeckDark = (c: Ctx, k: Copy) => deck(c, k, 'dark');
export const w4cDeckEditorial = (c: Ctx, k: Copy) => deck(c, k, 'editorial');
export const w4cDeckPlayful = (c: Ctx, k: Copy) => deck(c, k, 'playful');

void bottom; void disc; void hole; void thick;
