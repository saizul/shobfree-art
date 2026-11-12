/**
 * W4-J case study / customer story and agency & consultancy layouts. Testimonial blocks are always visible
 * placeholders ("Your customer's words here"), never presented as real reviews.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { quoteMarks } from '../art.ts';
import { K, L, T, accOn, arrowR, brandRow, burst, dotsD, fx, hf, lab, mix, on, parts, pill, plusGrid, portrait, pp, readable, ring, rr, soft, stk, th, vc, withAlpha, arcsD, ph, quarter, hatchD, chevron, stat } from './w4j-kit.ts';

type Mode = 'light' | 'dark' | 'brand' | 'paper';
const mode = (k: Copy, d: Mode): Mode => (k.labels?.mode as Mode) ?? d;
const PLACEHOLDER_NOTE = 'Placeholder — replace with a real quote you have permission to use';

/** Case study post: client + label, 3 big result metrics, challenge -> result line. */
export function j4CaseSocial(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(t.bg);
  c.path(c.W - 40 * u, c.H - 40 * u, 50 * u, 50 * u, quarter(50 * u, 'tl'), withAlpha(p.accent, 0.18), 'Deco quarter');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  L(c, lab(k, 'tag', 'Case study'), c.W / 2, F.M + 0.8 * u, c.W / 2 - F.M, 2.6 * u, t.acc, 'Case tag', 'right');
  const stats = k.stats ?? [];
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 10 * u, c.H * (F.tall ? 0.4 : 0.42), [
    { s: lab(k, 'client'), size: 2.8 * u, role: 'label', color: t.muted, name: 'Client' },
    { s: k.head, size: (F.tall ? 9 : F.wide ? 8 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u });
  const footY = c.H - F.M - (k.cta ? 6 : 2) * u;
  const n = Math.max(1, stats.length), vertical = F.tall;
  const top = head.bottom + 5 * u, avail = footY - 3 * u - top;
  if (vertical) {
    const rh = Math.min(avail / n, 22 * u);
    stats.forEach((s, i) => {
      const y = top + (avail - rh * n) / 2 + i * rh;
      c.rect(F.M, y + rh - 0.15 * u, c.W - 2 * F.M, 0.15 * u, t.line, 'Stat rule');
      const v = c.text(s.v, { x: F.M, y: 0, w: c.W * 0.5, size: 12 * u, role: 'head', name: 'Stat value', color: i === 0 ? t.acc : t.ink, maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
      vc(v, y + rh / 2);
      vc(T(c, s.l, c.W * 0.52, 0, c.W * 0.48 - F.M, 3 * u, t.muted, 'Stat label', { maxLines: 3 }), y + rh / 2);
    });
  } else {
    const gap = 2.4 * u, cw = (c.W - 2 * F.M - gap * (n - 1)) / n, ch = Math.min(avail, 34 * u);
    stats.forEach((s, i) => {
      const x = F.M + i * (cw + gap), y = top + (avail - ch) / 2;
      const card = i === 0 ? p.accent : t.card;
      c.rect(x, y, cw, ch, card, 'Stat card', { radius: 2.4 * u });
      const vi = i === 0 ? p.onAccent : t.cardInk, li_ = i === 0 ? readable(mix(p.onAccent, p.accent, 0.12), p.accent, 4.7) : t.cardMuted;
      c.fitStack((sc) => [
        c.text(s.v, { x: x + 2.4 * u, y: 0, w: cw - 4.8 * u, size: 10 * u * sc, role: 'head', name: 'Stat value', color: vi, maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) }),
        c.text(s.l, { x: x + 2.4 * u, y: 0, w: cw - 4.8 * u, size: Math.max(2.6 * u * sc, c.minFont), name: 'Stat label', color: li_, maxLines: 3 }),
      ], { y0: y + 2.4 * u, y1: y + ch - 2.4 * u, gap: () => 1 * u, anchor: 'bottom' });
    });
  }
  if (k.cta) pill(c, `${k.cta}${k.web ? '  ·  ' + k.web : ''}`, { x: F.M, y: c.H - F.M - 5 * u, size: Math.max(2.4 * u, c.minFont), bg: t.ink, color: t.bg, name: 'Call to action', maxW: c.W - 2 * F.M });
}

/** Testimonial placeholder card: big quote marks, placeholder quote, name/role placeholders, note. */
export function j4QuoteCard(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(lin(150, t.bg, mix(t.bg, p.accent2, 0.25)));
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 5 * u, 0.26 * u), withAlpha(t.ink, 0.08), 'Deco dots');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  L(c, lab(k, 'tag', 'Customer story'), c.W / 2, F.M + 0.8 * u, c.W / 2 - F.M, 2.6 * u, t.acc, 'Story tag', 'right');
  const cardX = F.M, cardY = F.M + 10 * u, cardW = c.W - 2 * F.M, cardH = c.H - cardY - F.M - 6 * u;
  const card = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#ffffff';
  const ci = on(card) === '#ffffff' ? '#ffffff' : '#16181d', cm = on(card) === '#ffffff' ? '#d1d5db' : '#4b5058';
  c.rect(cardX, cardY, cardW, cardH, card, 'Quote card', { radius: 3 * u, shadow: soft(c, 0.12, 1, 3) });
  const qs = 11 * u;
  c.path(cardX + 4 * u, cardY - qs * 0.35, qs * 1.3, qs, quoteMarks(qs * 1.3, qs), p.accent, 'Quote marks');
  stk(c, cardX + 5 * u, cardW - 10 * u, cardY + qs * 0.9, cardY + cardH - 4 * u, [
    { s: k.quote ?? "Your customer's words here — a short, specific sentence about the result they got.", size: (F.tall ? 8 : 6.6) * u, role: 'head', color: ci, name: 'Quote placeholder', lines: 6, face: hf(k) },
  ], {
    anchor: 'middle', gap: 3 * u,
    extra: () => {
      const g: Obj[] = [];
      const pr = 4.6 * u;
      g.push(...portrait(c, cardX + 5 * u, 0, 2 * pr, 2 * pr, 'circle'));
      const a = c.text(k.name ?? 'Customer name', { x: cardX + 5 * u + 2 * pr + 2 * u, y: 0, w: cardW - 14 * u - 2 * pr, size: Math.max(3 * u, c.minFont), role: 'head', name: 'Customer name placeholder', color: ci, maxLines: 1 });
      const b = c.text(k.role ?? 'Role, Company', { x: a.x, y: 0, w: a.w, size: Math.max(2.4 * u, c.minFont), name: 'Customer role placeholder', color: cm, maxLines: 1 });
      const hh = a.h + b.h;
      a.y = pr - hh / 2; b.y = a.y + a.h;
      g.push(a, b);
      return [g];
    },
  });
  T(c, lab(k, 'note', PLACEHOLDER_NOTE), F.M, c.H - F.M - 3.4 * u, c.W - 2 * F.M, Math.max(2.1 * u, c.minFont), t.muted, 'Placeholder note', { maxLines: 1, align: 'center' });
}

/** A4 case study one-pager: header, metric band, challenge / solution / results, placeholder quote, photo. */
export function j4CaseDoc(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 7 * u, ink = '#16181d', muted = '#4b5058';
  c.bg('#ffffff');
  const band = p.dark ? p.bg : mix(p.ink, p.accent, 0.2), bi = on(band);
  const hh = c.H * 0.26;
  c.rect(0, 0, c.W, hh, band, 'Header block');
  const img = c.photoBg(c.W * 0.55, 0, c.W * 0.45, hh, ph(k));
  if (img) c.rect(c.W * 0.55, 0, c.W * 0.45, hh, lin(90, band, withAlpha(band, 0)), 'Photo fade');
  else c.path(c.W * 0.55, 0, c.W * 0.45, hh, hatchD(c.W * 0.45, hh, 3 * u, 0.3 * u), withAlpha(p.accent, 0.3), 'Header hatch');
  brandRow(c, k, M, M, 4.6 * u, bi, p.accent);
  stk(c, M, c.W * 0.5, M + 9 * u, hh - 4 * u, [
    { s: `${lab(k, 'tag', 'Case study')}  ·  ${lab(k, 'client')}`, size: 2.6 * u, role: 'label', color: mix(bi, band, 0.08), name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: bi, name: 'Headline', lines: 3, face: hf(k) },
  ], { anchor: 'bottom', gap: 1.4 * u });
  const stats = k.stats ?? [];
  const sy = hh, sh = 16 * u;
  c.rect(0, sy, c.W, sh, mix(p.accent, '#ffffff', 0.9), 'Metric band');
  const sw = (c.W - 2 * M) / Math.max(1, stats.length);
  const acc = readable(p.accent, mix(p.accent, '#ffffff', 0.9), 4.7);
  stats.forEach((s, i) => {
    const x = M + i * sw;
    if (i) c.rect(x, sy + 3 * u, 0.15 * u, sh - 6 * u, withAlpha(ink, 0.15), 'Metric divider');
    const v = c.text(s.v, { x: x + 2 * u, y: 0, w: sw - 4 * u, size: 7 * u, role: 'head', name: 'Metric value', color: acc, maxLines: 1 });
    const l = c.text(s.l, { x: x + 2 * u, y: 0, w: sw - 4 * u, size: 2.4 * u, name: 'Metric label', color: muted, maxLines: 2 });
    const h2 = v.h + l.h;
    v.y = sy + sh / 2 - h2 / 2; l.y = v.y + v.h;
  });
  const secs = (k.items ?? []).map(parts);
  const colW = (c.W - 2 * M - 8 * u) / 3, cy = sy + sh + 6 * u;
  const qH = 30 * u, colH = c.H - M - qH - 6 * u - cy;
  secs.slice(0, 3).forEach((s, i) => {
    const x = M + i * (colW + 4 * u);
    c.rect(x, cy, 6 * u, 0.6 * u, p.accent, 'Section mark');
    stk(c, x, colW, cy + 2.6 * u, cy + colH, [
      { s: s[0], size: 2.8 * u, role: 'label', color: readable(p.accent, '#ffffff', 4.7), name: 'Section label' },
      { s: s[1], size: 4.6 * u, role: 'head', color: ink, name: 'Section title', lines: 3 },
      { s: s[2], size: 3.5 * u, color: muted, name: 'Section text', lines: 14, lineH: 1.55 },
    ], { anchor: 'top', gap: 1.4 * u });
  });
  const qy = c.H - M - qH;
  const qb = mix(p.deco, '#ffffff', p.dark ? 0.85 : 0.4);
  c.rect(M, qy, c.W - 2 * M, qH, qb, 'Quote box', { radius: 2.4 * u });
  const qs = 7 * u;
  c.path(M + 4 * u, qy + 4 * u, qs * 1.3, qs, quoteMarks(qs * 1.3, qs), p.accent, 'Quote marks');
  stk(c, M + 6 * u + qs * 1.3, c.W - 2 * M - 10 * u - qs * 1.3, qy + 3 * u, qy + qH - 3 * u, [
    { s: k.quote ?? "Your customer's words here — what changed for them, in one or two sentences.", size: 4 * u, role: 'head', color: ink, name: 'Quote placeholder', lines: 3 },
    { s: `${k.name ?? 'Customer name'}, ${k.role ?? 'Role, Company'}`, size: 2.6 * u, color: muted, name: 'Customer placeholder', lines: 1 },
    { s: lab(k, 'note', PLACEHOLDER_NOTE), size: 2.1 * u, color: muted, name: 'Placeholder note', lines: 1, italic: true },
  ], { anchor: 'middle', gap: 1.2 * u });
}

/** Before / after comparison of metrics. items: "label|before|after" */
export function j4BeforeAfter(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.32 : 0.36), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u });
  const rowsD = (k.items ?? []).map(parts);
  const footY = c.H - F.M - (k.web ? 4 : 0) * u;
  const top = head.bottom + 4 * u, h = footY - 2 * u - top;
  const colW = (c.W - 2 * F.M - 3 * u) / 2;
  const before = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#eceef1', after = p.accent;
  c.rect(F.M, top, colW, h, before, 'Before panel', { radius: 2.4 * u });
  c.rect(F.M + colW + 3 * u, top, colW, h, after, 'After panel', { radius: 2.4 * u });
  const bi = on(before) === '#ffffff' ? '#ffffff' : '#16181d', bm = on(before) === '#ffffff' ? '#d1d5db' : '#4b5058';
  const ai = p.onAccent, am = readable(mix(p.onAccent, p.accent, 0.12), p.accent, 4.7);
  L(c, lab(k, 'before', 'Before'), F.M + 3 * u, top + 3 * u, colW - 6 * u, 2.8 * u, bm, 'Before label');
  L(c, lab(k, 'after', 'After'), F.M + colW + 6 * u, top + 3 * u, colW - 6 * u, 2.8 * u, am, 'After label');
  const ah = 8 * u;
  c.circle(c.W / 2, top + h / 2, ah / 2 + 0.6 * u, t.bg, 'Arrow ring');
  c.circle(c.W / 2, top + h / 2, ah / 2, t.ink, 'Arrow disc');
  c.icon('lucide:arrow-right', c.W / 2 - ah * 0.3, top + h / 2 - ah * 0.3, ah * 0.6, t.bg, 'Arrow icon');
  const n = Math.max(1, rowsD.length), rh = (h - 9 * u) / n;
  rowsD.forEach((r, i) => {
    const y = top + 8 * u + i * rh;
    for (const [x, v, ink, mut] of [[F.M + 3 * u, r[1], bi, bm], [F.M + colW + 6 * u, r[2], ai, am]] as const) {
      const vt = c.text(v, { x, y: 0, w: colW - 9 * u, size: (F.tall ? 8 : 6.4) * u, role: 'head', name: 'Metric value', color: ink, maxLines: 1 });
      const lt_ = c.text(r[0], { x, y: 0, w: colW - 9 * u, size: Math.max(2.4 * u, c.minFont), name: 'Metric label', color: mut, maxLines: 2 });
      const hh = vt.h + lt_.h;
      vt.y = y + rh / 2 - hh / 2; lt_.y = vt.y + vt.h;
    }
  });
  if (k.web) L(c, k.web, F.M, c.H - F.M - 2.4 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Website', 'right');
}

/** Agency services: numbered list with big serif numbers and thin rules. */
export function j4AgencyServices(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'paper'));
  const doc = c.W > 1500 && c.H > c.W;
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  if (k.web) L(c, k.web, c.W / 2, F.M + 0.8 * u, c.W / 2 - F.M, 2.4 * u, t.muted, 'Website', 'right');
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 10 * u, c.H * (F.tall || doc ? 0.32 : 0.36), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall || doc ? 10 : 8.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u });
  const svc = (k.items ?? []).map(parts);
  const footY = c.H - F.M - (k.cta ? 7 : 0) * u;
  const top = head.bottom + 4 * u, rh = (footY - 2 * u - top) / Math.max(1, svc.length);
  svc.forEach((s, i) => {
    const y = top + i * rh;
    c.rect(F.M, y, c.W - 2 * F.M, 0.18 * u, withAlpha(t.ink, 0.25), 'Service rule');
    const nw = Math.min(16 * u, c.W * 0.16);
    const num = c.text(String(i + 1).padStart(2, '0'), { x: F.M, y: 0, w: nw, size: Math.min(rh * 0.5, 9 * u), role: 'head', name: 'Service number', color: t.acc, maxLines: 1, face: { font: 'dm-serif-display', weight: 400, lineH: 1 } });
    vc(num, y + rh / 2);
    const tw = c.W - 2 * F.M - nw - 2 * u;
    const a = c.text(s[0], { x: F.M + nw + 2 * u, y: 0, w: tw * (s[1] ? 0.48 : 1), size: Math.min(4.4 * u, rh * 0.32), role: 'head', name: 'Service title', color: t.ink, maxLines: 2 });
    vc(a, y + rh / 2);
    if (s[1]) vc(c.text(s[1], { x: F.M + nw + 2 * u + tw * 0.52, y: 0, w: tw * 0.48, size: Math.max(Math.min(2.6 * u, rh * 0.2), c.minFont), name: 'Service text', color: t.muted, maxLines: 3 }), y + rh / 2);
  });
  c.rect(F.M, top + svc.length * rh, c.W - 2 * F.M, 0.18 * u, withAlpha(t.ink, 0.25), 'Service rule');
  if (k.cta) pill(c, k.cta, { x: F.M, y: c.H - F.M - 5.5 * u, size: Math.max(2.6 * u, c.minFont), bg: p.accent, color: p.onAccent, name: 'Call to action' });
}

/** Process: numbered circles connected by a dashed path, step titles + text. */
export function j4AgencyProcess(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, plusGrid(c.W, c.H, 6 * u, 0.6 * u, 0.1 * u), withAlpha(t.ink, 0.08), 'Deco grid');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.wide ? 0.42 : F.tall ? 0.3 : 0.34), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u });
  const steps = (k.items ?? []).map(parts);
  const n = Math.max(1, steps.length);
  const footY = c.H - F.M - (k.cta ? 7 : 0) * u;
  const top = head.bottom + 4 * u, h = footY - 2 * u - top;
  const vertical = F.tall || (!F.wide && n > 3 && c.H >= c.W);
  const cr = Math.min(5.5 * u, vertical ? h / n * 0.3 : (c.W - 2 * F.M) / n * 0.2);
  if (vertical) {
    const rh = h / n, x = F.M + cr;
    c.shape('line', x - (rh * (n - 1)) / 2, top + rh / 2 + (rh * (n - 1)) / 2 - 0.2 * u, rh * (n - 1), 0.4 * u, withAlpha(t.ink, 0.4), 'Process path', { rot: 90, stroke: { c: withAlpha(t.ink, 0.4), w: 0.25 * u, dash: [1 * u, 0.8 * u] } });
    steps.forEach((s, i) => {
      const cy = top + rh * i + rh / 2;
      c.circle(x, cy, cr, i === 0 ? p.accent : t.bg, 'Step circle', { stroke: { c: p.accent, w: 0.4 * u } });
      vc(c.text(String(i + 1), { x: x - cr, y: 0, w: 2 * cr, size: cr * 0.9, role: 'head', name: 'Step number', color: i === 0 ? p.onAccent : t.ink, align: 'center', maxLines: 1 }), cy);
      c.fitStack((sc) => [
        c.text(s[0], { x: x + cr + 3 * u, y: 0, w: c.W - F.M - x - cr - 3 * u, size: 3.8 * u * sc, role: 'head', name: 'Step title', color: t.ink, maxLines: 1 }),
        s[1] ? c.text(s[1], { x: x + cr + 3 * u, y: 0, w: c.W - F.M - x - cr - 3 * u, size: Math.max(2.6 * u * sc, c.minFont), name: 'Step text', color: t.muted, maxLines: 2 }) : null,
      ], { y0: cy - rh / 2 + 1 * u, y1: cy + rh / 2 - 1 * u, gap: () => 0.6 * u, anchor: 'middle' });
    });
  } else {
    const cw = (c.W - 2 * F.M) / n, cy = top + cr + 2 * u;
    c.shape('line', F.M + cw / 2, cy - 0.2 * u, cw * (n - 1), 0.4 * u, withAlpha(t.ink, 0.4), 'Process path', { stroke: { c: withAlpha(t.ink, 0.4), w: 0.25 * u, dash: [1 * u, 0.8 * u] } });
    steps.forEach((s, i) => {
      const cx = F.M + cw * i + cw / 2;
      c.circle(cx, cy, cr, i === 0 ? p.accent : t.bg, 'Step circle', { stroke: { c: p.accent, w: 0.4 * u } });
      vc(c.text(String(i + 1), { x: cx - cr, y: 0, w: 2 * cr, size: cr * 0.9, role: 'head', name: 'Step number', color: i === 0 ? p.onAccent : t.ink, align: 'center', maxLines: 1 }), cy);
      c.fitStack((sc) => [
        c.text(s[0], { x: cx - cw / 2 + 1 * u, y: 0, w: cw - 2 * u, size: 3.4 * u * sc, role: 'head', name: 'Step title', color: t.ink, align: 'center', maxLines: 2 }),
        s[1] ? c.text(s[1], { x: cx - cw / 2 + 1 * u, y: 0, w: cw - 2 * u, size: Math.max(2.4 * u * sc, c.minFont), name: 'Step text', color: t.muted, align: 'center', maxLines: 4 }) : null,
      ], { y0: cy + cr + 3 * u, y1: top + h, gap: () => 0.8 * u, anchor: 'top' });
    });
  }
  if (k.cta) pill(c, `${k.cta}${k.web ? '  ·  ' + k.web : ''}`, { x: F.M, y: c.H - F.M - 5.5 * u, size: Math.max(2.5 * u, c.minFont), bg: p.accent, color: p.onAccent, name: 'Call to action', maxW: c.W - 2 * F.M });
}

/** Bold statement with sticker shapes (burst + arrow) and CTA. */
export function j4AgencyBold(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'brand'));
  c.bg(t.bg);
  const sr = (F.tall ? 15 : 12) * u;
  c.path(c.W - F.M - 2 * sr, F.M + 6 * u, 2 * sr, 2 * sr, burst(2 * sr, 2 * sr, 14, 0.78), t.dark ? p.accent2 : p.ink, 'Sticker burst', { rot: 12 });
  const stc = on(t.dark ? p.accent2 : p.ink);
  const st = c.text(lab(k, 'sticker', 'Since 2014'), { x: c.W - F.M - 2 * sr + sr * 0.35, y: 0, w: sr * 1.3, size: sr * 0.24, role: 'head', name: 'Sticker text', color: stc, align: 'center', maxLines: 2, extra: { rot: 12 } });
  vc(st, F.M + 6 * u + sr);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, t.dark ? p.accent : p.ink);
  const footY = c.H - F.M - 6 * u;
  stk(c, F.M, c.W - 2 * F.M, F.M + 6 * u + 2 * sr, footY - 4 * u, [
    { s: k.head, size: (F.tall ? 15 : F.wide ? 11 : 12.5) * u, role: 'head', color: t.ink, name: 'Headline', lines: 5, face: hf(k), lineH: 0.98 },
    { s: k.sub, size: 3.2 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'middle', gap: 3 * u });
  const aw = 12 * u, ah = 6 * u;
  c.path(c.W - F.M - aw, footY - 0.5 * u, aw, ah, arrowR(aw, ah), t.ink, 'Arrow');
  if (k.cta) pill(c, k.cta, { x: F.M, y: footY - 0.5 * u, size: Math.max(2.6 * u, c.minFont), bg: t.ink, color: t.bg, name: 'Call to action' });
  if (k.web) L(c, k.web, F.M, c.H - F.M - 0.5 * u - 2.2 * u, c.W - 2 * F.M - aw - 3 * u, 2.2 * u, t.muted, 'Website', 'right');
}

/** Consultation booking: calendar slot picker UI with times. */
export function j4Consult(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(lin(180, t.bg, mix(t.bg, p.accent2, 0.2)));
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = F.wide ? { tx: F.M, tw: c.W * 0.46 - F.M, ux: c.W * 0.5, uw: c.W * 0.5 - F.M, uy: F.M + 6 * u, uh: c.H - 2 * F.M - 6 * u, ty: F.M + 8 * u, th: c.H - 2 * F.M - 8 * u }
    : { tx: F.M, tw: c.W - 2 * F.M, ty: F.M + 9 * u, th: c.H * (F.tall ? 0.34 : 0.36) - F.M - 9 * u, ux: F.M, uw: c.W - 2 * F.M, uy: c.H * (F.tall ? 0.36 : 0.4), uh: c.H * (F.tall ? 0.64 : 0.6) - F.M };
  stk(c, z.tx, z.tw, z.ty, z.ty + z.th, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'middle', gap: 1.6 * u });
  const card = '#ffffff';
  c.rect(z.ux, z.uy, z.uw, z.uh, card, 'Booking card', { radius: 2.6 * u, shadow: soft(c, 0.12, 1, 3) });
  const pad = 3 * u;
  const hd = T(c, lab(k, 'month', 'March 2027'), z.ux + pad, z.uy + pad, z.uw * 0.6, 3 * u, '#16181d', 'Booking month', { role: 'head', maxLines: 1 });
  c.icon('lucide:chevron-left', z.ux + z.uw - pad - 8 * u, hd.y, 3 * u, '#4b5058', 'Prev');
  c.icon('lucide:chevron-right', z.ux + z.uw - pad - 3 * u, hd.y, 3 * u, '#4b5058', 'Next');
  const days = lab(k, 'days', 'Mon 10,Tue 11,Wed 12,Thu 13,Fri 14').split(',');
  const dw = (z.uw - 2 * pad) / days.length, dy = hd.y + hd.h + 2 * u, dh = 9 * u;
  const sel = Number(lab(k, 'sel', '2'));
  days.forEach((d, i) => {
    const [a, b] = d.trim().split(' ');
    const on_ = i === sel;
    c.rect(z.ux + pad + i * dw + 0.5 * u, dy, dw - 1 * u, dh, on_ ? p.accent : '#f2f3f5', 'Day chip', { radius: 1.4 * u });
    const ta = c.text(a, { x: z.ux + pad + i * dw, y: 0, w: dw, size: Math.max(2 * u, c.minFont), name: 'Day name', color: on_ ? p.onAccent : '#4b5058', align: 'center', maxLines: 1 });
    const tb = c.text(b, { x: z.ux + pad + i * dw, y: 0, w: dw, size: Math.max(3 * u, c.minFont), role: 'head', name: 'Day number', color: on_ ? p.onAccent : '#16181d', align: 'center', maxLines: 1 });
    const hh = ta.h + tb.h;
    ta.y = dy + dh / 2 - hh / 2; tb.y = ta.y + ta.h;
  });
  const times = lab(k, 'times', '9:00,10:30,13:00,14:30,16:00,17:30').split(',');
  const cols = 3, sy = dy + dh + 3 * u, bh = 7 * u;
  const tw = (z.uw - 2 * pad - 2 * 1.5 * u) / cols;
  const pick = Number(lab(k, 'pick', '3'));
  times.forEach((tm, i) => {
    const x = z.ux + pad + (i % cols) * (tw + 1.5 * u), y = sy + Math.floor(i / cols) * (bh + 1.5 * u);
    if (y + bh > z.uy + z.uh - 12 * u) return;
    const on_ = i === pick;
    c.rect(x, y, tw, bh, on_ ? mix(p.accent, '#ffffff', 0.85) : '#ffffff', 'Time slot', { radius: 1.2 * u, stroke: { c: on_ ? p.accent : '#d4d6db', w: 0.25 * u } });
    vc(c.text(tm.trim(), { x, y: 0, w: tw, size: Math.max(2.6 * u, c.minFont), name: 'Time', color: on_ ? readable(p.accent, mix(p.accent, '#ffffff', 0.85), 4.7) : '#16181d', align: 'center', maxLines: 1, role: on_ ? 'head' : 'body' }), y + bh / 2);
  });
  const bx = z.ux + pad, bw = z.uw - 2 * pad, by = z.uy + z.uh - pad - 7.5 * u;
  c.rect(bx, by, bw, 7.5 * u, p.accent, 'Confirm button', { radius: 1.6 * u });
  vc(T(c, k.cta ?? 'Book a free call', bx, 0, bw, Math.max(2.8 * u, c.minFont), p.onAccent, 'Confirm label', { role: 'head', align: 'center', maxLines: 1 }), by + 3.75 * u);
}

/** Portfolio grid: 4 photo tiles with captions and a header. */
export function j4Portfolio(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'paper'));
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  if (k.web) L(c, k.web, c.W / 2, F.M + 0.8 * u, c.W / 2 - F.M, 2.4 * u, t.muted, 'Website', 'right');
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.28 : F.wide ? 0.36 : 0.32), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'top', gap: 1.4 * u });
  const tiles = (k.items ?? []).map(parts).slice(0, F.wide ? 3 : 4);
  const cols = F.wide ? tiles.length : 2, rowsN = Math.ceil(tiles.length / cols);
  const gap = 2 * u, top = head.bottom + 3 * u, h = c.H - F.M - top;
  const cw = (c.W - 2 * F.M - gap * (cols - 1)) / cols, ch = (h - gap * (rowsN - 1)) / rowsN;
  tiles.forEach((tl, i) => {
    const x = F.M + (i % cols) * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap);
    const capH = Math.max(10 * u, c.minFont * 3.6);
    c.photo(x, y, cw, ch - capH, 'rounded', undefined, {}, tl[2] || ph(k));
    const a = T(c, tl[0], x, y + ch - capH + 1 * u, cw, Math.max(2.8 * u, c.minFont), t.ink, 'Project name', { role: 'head', maxLines: 1 });
    if (tl[1]) T(c, tl[1], x, a.y + a.h + 0.2 * u, cw, Math.max(2.1 * u, c.minFont), t.muted, 'Project tag', { maxLines: 1, role: 'label' });
  });
}
void K; void accOn; void ring; void rr; void arcsD; void chevron; void stat; void pp;
