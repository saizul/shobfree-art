/**
 * W4-E wide brand formats: email headers (1200 x 400) and YouTube channel art (2560 x 1440, everything important
 * inside the 1546 x 423 safe area that shows on every device).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { shadow, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import {
  L, drawMark, miniLogo, word, vc, hcenter, withAlpha, lin, mix, dk, lt, onColor, scrim, stripesD, gridD, pp, rrect, ringD, parts, initials, sparkle, type MarkKind,
} from './w4e-kit.ts';
import { shiftD } from './w4e-kit.ts';

const mk = (k: Copy) => (k.labels?.mark ?? 'spark') as MarkKind;

/* ======================= email headers ======================= */

/** Email hero: logo, headline, sub and button left; photo right with a curved edge. */
export function e4MailHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const px = W * 0.58;
  c.circle(px + 4 * u, H * 0.82, H * 0.36, pal.accent2, 'Accent circle');
  c.photo(px, 0, W - px, H, 'none', undefined, { mask: { d: 'M.16 0H1V1H.02C.16 .72 .2 .36 .16 0Z' } }, L(k, 'photo') || undefined);
  const M = 8 * u;
  miniLogo(c, k, M, 13 * u, 9 * u, { bg: pal.accent, fg: pal.onAccent, ink: pal.ink });
  c.fitStack((s) => [
    word(c, k.head ?? '', { x: M, y: 0, w: px - M - 10 * u, size: 13 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 1.02, name: 'Headline' }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: px - M - 14 * u, size: 4 * u, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Button' }) : null,
  ], { y0: 26 * u, y1: H - 7 * u, gap: (s) => [3 * u * s, 4 * u * s], anchor: 'middle' });
}

/** Email sale: big discount block left, headline + promo code chip centre, date and sparkles right. */
export function e4MailSale(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const bw = W * 0.3;
  c.path(0, 0, bw + 14 * u, H, pp([[0, 0], [bw + 14 * u, 0], [bw, H], [0, H]]), pal.accent, 'Discount block');
  const off = c.text(k.off ?? '30%', { x: 4 * u, y: 0, w: bw - 6 * u, size: 30 * u, role: 'head', name: 'Discount', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.95 });
  vc(off, H * 0.44);
  word(c, L(k, 'offLabel', 'OFF'), { cx: bw / 2, y: off.y + off.h + 1 * u, w: bw - 10 * u, size: 5 * u, role: 'label', color: pal.onAccent, name: 'Off label' });
  const x0 = bw + 22 * u, x1 = W - 52 * u;
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { x: x0, y: 0, w: x1 - x0, size: 3.8 * u, role: 'label', color: pal.accent, align: 'left', name: 'Kicker' }) : null,
    word(c, k.head ?? '', { x: x0, y: 0, w: x1 - x0, size: 10 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 1.02, name: 'Headline' }),
    k.note ? codeChip(c, k.note, x0, 4 * u, pal.ink, pal.surface) : null,
  ], { y0: 10 * u, y1: H - 10 * u, gap: (s) => [2 * u * s, 4 * u * s], anchor: 'middle' });
  const rx = W - 46 * u;
  c.path(rx, 12 * u, 36 * u, 36 * u, sparkle(36 * u, 36 * u, 0.12) + shiftD(sparkle(12 * u, 12 * u, 0.14), 30 * u, -4 * u), pal.accent2, 'Sparkles');
  if (k.date) word(c, k.date, { x: rx - 6 * u, y: H - 26 * u, w: 44 * u, size: 4 * u, role: 'label', color: pal.ink, align: 'center', lines: 2, name: 'Dates' });
  miniLogo(c, k, rx + 16 * u, H - 9 * u, 7 * u, { bg: pal.ink, fg: pal.bg, ink: pal.ink, align: 'center', maxW: 40 * u });
}
/** Dashed promo-code chip. */
function codeChip(c: Ctx, code: string, x: number, size: number, ink: string, bg: string): Obj[] {
  const t = c.hug(c.text(code, { x: x + 3 * size, y: 0, w: c.W * 0.5, size, role: 'label', name: 'Promo code', color: ink, maxLines: 1 }), 0);
  const pad = size * 0.9;
  const r = c.rect(x, 0, t.w + 2 * pad + 2 * size, t.h + 2 * pad * 0.8, bg, 'Code chip', { radius: size * 0.4, stroke: { c: ink, w: Math.max(2, size * 0.12), dash: [size * 0.5, size * 0.35] } });
  t.x = x + pad + 2 * size; t.y = pad * 0.8;
  const sc = c.icon('ph:scissors', x + pad * 0.6, t.y + t.h / 2 - size * 0.7, size * 1.4, ink, 'Scissors');
  c.front(t);
  return [r, sc, t];
}

/** Newsletter masthead: issue / date row between rules, big title, section list. */
export function e4MailIssue(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface === '#ffffff' ? pal.bg : pal.bg);
  const M = 10 * u, ink = pal.ink;
  const [l, r] = parts(k.note ?? 'Issue 01|Spring 2027');
  c.text(l ?? '', { x: M, y: 8 * u, w: 80 * u, size: 3.6 * u, role: 'label', name: 'Issue', color: ink, maxLines: 1 });
  c.text(r ?? '', { x: W - M - 100 * u, y: 8 * u, w: 100 * u, size: 3.6 * u, role: 'label', name: 'Date', color: ink, align: 'right', maxLines: 1 });
  c.rect(M, 16 * u, W - 2 * M, 0.8 * u, ink, 'Rule top');
  c.rect(M, 18 * u, W - 2 * M, 0.3 * u, ink, 'Hairline top');
  const is = 9 * u;
  drawMark(c, mk(k), W / 2 - is / 2, 22 * u, is, { a: pal.accent, b: pal.accent2, c: dk(pal.accent, 0.3), x: pal.bg });
  const t = word(c, k.head ?? k.brand ?? '', { cx: W / 2, y: 0, w: W - 2 * M, size: 18 * u, color: ink, lineH: 1, name: 'Masthead' });
  vc(t, 50 * u);
  if (k.sub) word(c, k.sub, { cx: W / 2, y: t.y + t.h + 1 * u, w: W - 4 * M, size: 4 * u, role: 'body', color: pal.muted, name: 'Subheading', extra: { italic: false } });
  c.rect(M, H - 18 * u, W - 2 * M, 0.3 * u, ink, 'Hairline bottom');
  c.rect(M, H - 16.6 * u, W - 2 * M, 0.8 * u, ink, 'Rule bottom');
  const items = k.items ?? [];
  if (items.length) word(c, items.join('   ·   '), { cx: W / 2, y: H - 11.5 * u, w: W - 2 * M, size: 3.6 * u, role: 'label', color: pal.accent, name: 'Sections' });
}

/** Welcome header: patterned side bands of the brand mark, welcome message centred. */
export function e4MailWelcome(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bw = W * 0.2, s = 16 * u, g = 6 * u;
  for (const side of [0, 1]) {
    const x0 = side ? W - bw : 0;
    c.rect(x0, 0, bw, H, pal.accent, side ? 'Band right' : 'Band left');
    const cols = Math.floor((bw - g) / (s + g)), rows = Math.ceil(H / (s + g));
    const offX = x0 + (bw - (cols * s + (cols - 1) * g)) / 2;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const kind = (j + i) % 2 ? mk(k) : (L(k, 'mark2', 'dots') as MarkKind);
      drawMark(c, kind, offX + i * (s + g), 4 * u + j * (s + g), s, { a: withAlpha(pal.onAccent, 0.35), b: withAlpha(pal.onAccent, 0.2), c: withAlpha(pal.onAccent, 0.28), x: pal.accent }, 'Pattern');
    }
  }
  const x0 = bw + 10 * u, w = W - 2 * x0;
  c.fitStack((s2) => [
    k.kicker ? word(c, k.kicker, { x: x0, y: 0, w, size: 4 * u, role: 'label', color: pal.accent, name: 'Kicker' }) : null,
    word(c, k.head ?? '', { x: x0, y: 0, w, size: 12 * u * s2, color: pal.ink, lines: 2, lineH: 1.02, name: 'Headline' }),
    k.sub ? c.text(k.sub, { x: x0, y: 0, w, size: 4 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
  ], { y0: 10 * u, y1: H - 10 * u, gap: (s2) => [2.4 * u * s2, 3 * u * s2], anchor: 'middle' });
}

/** Event header: date tile, title with time and place, RSVP stub. */
export function e4MailEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 9 * u, ts = H - 2 * M;
  c.rect(M, M, ts, ts, pal.accent, 'Date tile', { radius: 3 * u });
  const [mon, day, wk] = parts(k.date ?? 'MAY|18|SAT');
  const mt = word(c, mon ?? '', { cx: M + ts / 2, y: M + 6 * u, w: ts - 8 * u, size: 5 * u, role: 'label', color: pal.onAccent, name: 'Month' });
  const dt = word(c, day ?? '', { cx: M + ts / 2, y: 0, w: ts - 6 * u, size: 30 * u, color: pal.onAccent, lineH: 1, name: 'Day' });
  vc(dt, M + ts / 2 + 1 * u);
  word(c, wk ?? '', { cx: M + ts / 2, y: M + ts - 12 * u, w: ts - 8 * u, size: 4 * u, role: 'label', color: pal.onAccent, name: 'Weekday' });
  void mt;
  const sw = 64 * u, sx = W - sw;
  c.rect(sx, 0, sw, H, pal.deco, 'Stub');
  for (let y = 3 * u; y < H; y += 5 * u) c.circle(sx, y, 0.9 * u, pal.bg, 'Perforation');
  c.fitStack(() => [
    word(c, L(k, 'price', 'Free entry'), { cx: sx + sw / 2, y: 0, w: sw - 10 * u, size: 6 * u, color: pal.ink, name: 'Price' }),
    k.cta ? pill(c, k.cta, { x: sx + sw / 2, y: 0, size: 3.6 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'RSVP' }) : null,
  ], { y0: 10 * u, y1: H - 10 * u, gap: () => 4 * u, anchor: 'middle' });
  const x0 = M + ts + 10 * u, w = sx - x0 - 8 * u;
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { x: x0, y: 0, w, size: 3.8 * u, role: 'label', color: pal.accent, align: 'left', name: 'Kicker' }) : null,
    word(c, k.head ?? '', { x: x0, y: 0, w, size: 12 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 1.02, name: 'Headline' }),
    infoRow(c, x0, w, 3.8 * u, [k.time && ['ph:clock-fill', k.time], k.place && ['ph:map-pin-fill', k.place]].filter(Boolean) as [string, string][], pal.ink, pal.accent),
  ], { y0: 9 * u, y1: H - 9 * u, gap: (s) => [2 * u * s, 4 * u * s], anchor: 'middle' });
}
/** Icon + text pairs in one row. */
function infoRow(c: Ctx, x: number, w: number, size: number, items: [string, string][], ink: string, acc: string): Obj[] {
  const out: Obj[] = [];
  let cx = x;
  for (const [ic, tx] of items) {
    out.push(c.icon(ic, cx, size * 0.15, size * 1.2, acc, 'Info icon'));
    const t = c.hug(c.text(tx, { x: cx + size * 1.6, y: 0, w: Math.max(size * 4, x + w - cx - size * 1.6), size, name: 'Info', color: ink, maxLines: 1 }), 0);
    out.push(t);
    cx = t.x + t.w + size * 2;
  }
  return out;
}

/* ======================= YouTube channel art ======================= */
const SAFE = (c: Ctx) => { const sw = 1546 * (c.W / 2560), sh = 423 * (c.H / 1440); return { x: (c.W - sw) / 2, y: (c.H - sh) / 2, w: sw, h: sh }; };
const schedule = (c: Ctx, k: Copy, cx: number, y: number, size: number, bg: string, fg: string, align: 'center' | 'left' = 'center'): Obj[] => {
  const out: Obj[] = [];
  let x = 0;
  for (const it of k.items ?? []) {
    const [r, t] = pill(c, it, { x, y, size, bg, color: fg, name: 'Schedule' });
    out.push(r, t);
    x = r.x + r.w + size * 0.8;
  }
  if (out.length) { if (align === 'center') hcenter(out, cx); else { const minX = Math.min(...out.map((o) => o.x)); for (const o of out) o.x += cx - minX; } }
  return out;
};

/** Centred channel art: gradient, big corner marks outside the safe area, name, tagline, schedule pills. */
export function e4YtbCentered(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(135, pal.bg, pal.bg2));
  const S = SAFE(c);
  const big = 52 * u;
  const col = { a: withAlpha(pal.accent, 0.9), b: withAlpha(pal.accent2, 0.9), c: withAlpha(dk(pal.accent, 0.3), 0.9), x: pal.bg };
  drawMark(c, mk(k), -big * 0.25, -big * 0.2, big, col, 'Corner mark');
  drawMark(c, (L(k, 'mark2', 'dots')) as MarkKind, W - big * 0.8, H - big * 0.85, big, col, 'Corner mark');
  drawMark(c, (L(k, 'mark2', 'dots')) as MarkKind, W - big * 0.55, -big * 0.3, big * 0.6, col, 'Corner mark small');
  drawMark(c, mk(k), big * 0.1, H - big * 0.5, big * 0.55, col, 'Corner mark small');
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { cx: W / 2, y: 0, w: S.w, size: 2.6 * u, role: 'label', color: pal.accent, name: 'Kicker' }) : null,
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: S.w, size: 12 * u * s, color: pal.ink, lineH: 1, name: 'Channel name' }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: S.w * 0.9, size: 2.8 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
    schedule(c, k, W / 2, 0, 2.4 * u, pal.accent, pal.onAccent),
  ], { y0: S.y, y1: S.y + S.h, gap: (s) => [1.4 * u * s, 1.6 * u * s, 2.2 * u * s], anchor: 'middle' });
}

/** Photo channel art: full photo, dark band across the safe area, name left, upload schedule box right. */
export function e4YtbPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.dark ? pal.bg : '#14161c');
  c.photoBg(0, 0, W, H, L(k, 'photo') || undefined);
  const S = SAFE(c);
  const band = '#0d0f14';
  c.rect(0, S.y - 4 * u, W, S.h + 8 * u, withAlpha(band, 0.84), 'Band');
  c.rect(0, S.y - 4 * u, W, 0.5 * u, pal.accent, 'Band line top');
  c.rect(0, S.y + S.h + 3.5 * u, W, 0.5 * u, pal.accent, 'Band line bottom');
  const lw = S.w * 0.62;
  const ink = '#ffffff';
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { x: S.x, y: 0, w: lw, size: 2.4 * u, role: 'label', color: lt(pal.accent, 0.65), align: 'left', name: 'Kicker' }) : null,
    word(c, k.brand ?? '', { x: S.x, y: 0, w: lw, size: 10.5 * u * s, color: ink, align: 'left', lineH: 1, name: 'Channel name' }),
    k.sub ? word(c, k.sub, { x: S.x, y: 0, w: lw, size: 2.5 * u, role: 'body', color: '#e5e7eb', align: 'left', name: 'Tagline' }) : null,
  ], { y0: S.y, y1: S.y + S.h, gap: () => 1.4 * u, anchor: 'middle' });
  const bx = S.x + lw + 4 * u, bw = S.x + S.w - bx;
  c.rect(bx, S.y + S.h * 0.18, bw, S.h * 0.64, withAlpha('#ffffff', 0.1), 'Schedule box', { radius: 1.4 * u, stroke: { c: withAlpha('#ffffff', 0.5), w: 0.2 * u } });
  c.fitStack(() => [
    word(c, L(k, 'when', 'New videos'), { cx: bx + bw / 2, y: 0, w: bw - 4 * u, size: 2.3 * u, role: 'label', color: ink, name: 'Schedule title' }),
    word(c, (k.items ?? []).join(' · '), { cx: bx + bw / 2, y: 0, w: bw - 4 * u, size: 3.4 * u, color: lt(pal.accent, 0.65), lines: 2, name: 'Schedule' }),
  ], { y0: S.y + S.h * 0.18, y1: S.y + S.h * 0.82, gap: () => 1 * u, anchor: 'middle' });
}

/** Split channel art: diagonal accent panel with a hollow echo of the name; mark on the panel, text on the page. */
export function e4YtbSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const S = SAFE(c);
  const sx = S.x + S.w * 0.3;
  c.path(0, 0, sx + 16 * u, H, pp([[0, 0], [sx + 16 * u, 0], [sx - 8 * u, H], [0, H]]), pal.accent, 'Panel');
  for (let i = 0; i < 5; i++) {
    const e = c.text(k.brand ?? '', { x: 0, y: 1 * u + i * 20 * u, w: sx, size: 16 * u, role: 'head', name: 'Echo', color: pal.accent, maxLines: 1, lineH: 1, minSize: 1, extra: { hollow: true, stroke: { c: withAlpha(pal.onAccent, 0.22), w: 0.18 * u } } });
    c.overlapOk.add(e.id);
  }
  const ms = S.h * 0.78, mx = S.x + S.w * 0.13 - ms / 2 + 4 * u, my = S.y + (S.h - ms) / 2;
  c.circle(mx + ms / 2, my + ms / 2, ms / 2, pal.bg, 'Logo disc', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 2 * u) });
  const is = ms * 0.52;
  if (k.icon) c.icon(k.icon, mx + (ms - is) / 2, my + (ms - is) / 2, is, pal.accent, 'Logo icon');
  else drawMark(c, mk(k), mx + (ms - is) / 2, my + (ms - is) / 2, is, { a: pal.accent, b: pal.accent2, c: dk(pal.accent, 0.3), x: pal.bg });
  const x0 = sx + 10 * u, w = S.x + S.w - x0;
  c.fitStack((s) => [
    word(c, k.brand ?? '', { x: x0, y: 0, w, size: 10 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 1, name: 'Channel name' }),
    k.sub ? word(c, k.sub, { x: x0, y: 0, w, size: 2.6 * u, role: 'body', color: pal.muted, align: 'left', name: 'Tagline' }) : null,
    k.handle ? word(c, k.handle, { x: x0, y: 0, w, size: 2.4 * u, role: 'label', color: pal.accent, align: 'left', name: 'Handle' }) : null,
  ], { y0: S.y, y1: S.y + S.h, gap: () => 1.4 * u, anchor: 'middle' });
}

/** Stripes channel art: retro diagonal stripes across, a card with the name in the safe area. */
export function e4YtbStripes(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sh = H * 0.62, sy = (H - sh) / 2;
  const t = 9 * u, g = 3 * u;
  const cols = [pal.accent, pal.accent2, dk(pal.accent, 0.25), pal.accent2];
  cols.forEach((col, i) => c.path(0, sy, W, sh, shiftStripes(W, sh, t, g, i), col, `Stripe ${i + 1}`, { mask: { d: 'M0 0H1V1H0Z' } }));
  void stripesD;
  const S = SAFE(c);
  const cw = S.w * 0.74, ch = S.h * 0.92, cx = W / 2 - cw / 2, cy = H / 2 - ch / 2;
  c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, 1 * u, 3 * u), stroke: { c: pal.ink, w: 0.35 * u } });
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { cx: W / 2, y: 0, w: cw - 8 * u, size: 2.4 * u, role: 'label', color: pal.accent, name: 'Kicker' }) : null,
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: cw - 8 * u, size: 10 * u * s, color: pal.ink, lineH: 1, name: 'Channel name' }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: cw - 10 * u, size: 2.5 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: cy + 3 * u, y1: cy + ch - 3 * u, gap: () => 1.3 * u, anchor: 'middle' });
}
function shiftStripes(w: number, h: number, t: number, g: number, i: number): string {
  let d = '';
  const step = 4 * (t + g);
  for (let x = -h + i * (t + g); x < w + h; x += step) d += pp([[x, h], [x + h, 0], [x + h + t, 0], [x + t, h]]);
  return d;
}

/** Tech channel art: dark grid, soft glows, mono kicker, name and handle pills. */
export function e4YtbGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0b1020';
  c.bg(bg);
  c.path(0, 0, W, H, gridD(W, H, 8 * u, 0.12 * u), withAlpha(pal.dark ? pal.ink : '#ffffff', 0.08), 'Grid');
  c.circle(W * 0.18, H * 0.25, 40 * u, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.55), withAlpha(pal.accent, 0)), 'Glow');
  c.circle(W * 0.85, H * 0.78, 46 * u, rad(0.5, 0.5, 0.5, withAlpha(pal.accent2, 0.45), withAlpha(pal.accent2, 0)), 'Glow 2');
  const S = SAFE(c);
  const ink = pal.dark ? pal.ink : '#ffffff', acc = onColor(bg, pal.accent, lt(pal.accent, 0.5)) === pal.accent ? pal.accent : lt(pal.accent, 0.45);
  c.fitStack((s) => [
    k.kicker ? word(c, `> ${k.kicker}`, { cx: W / 2, y: 0, w: S.w, size: 2.5 * u, role: 'label', color: acc, name: 'Kicker' }) : null,
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: S.w, size: 11.5 * u * s, color: ink, lineH: 1, name: 'Channel name' }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: S.w * 0.9, size: 2.6 * u, role: 'body', color: withAlpha(ink, 0.85), name: 'Tagline' }) : null,
    schedule(c, k, W / 2, 0, 2.3 * u, withAlpha('#ffffff', 0.12), ink),
  ], { y0: S.y, y1: S.y + S.h, gap: (s) => [1.2 * u * s, 1.4 * u * s, 2 * u * s], anchor: 'middle' });
}

void ringD; void initials; void rrect; void mix;
