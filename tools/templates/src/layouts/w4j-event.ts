/**
 * W4-J conference & meetup layouts: speaker card, panel, agenda, badge, roll-up, wide stage banner, conference pass,
 * save the date, meetup flyer with map, countdown. All event names, people and venues in content are fictional.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { K, L, T, accOn, arcsD, brandRow, details, dotsD, fx, hf, iconRows, lab, mapArt, mix, on, parts, pill, pinD, plusGrid, portrait, pp, qrish, readable, ring, rr, slotD, soft, stk, th, vc, withAlpha, chevron, quarter, hatchD } from './w4j-kit.ts';

/** Event mark: small geometric logo (rings / grid / chevrons) + event name. */
function eventMark(c: Ctx, k: Copy, x: number, y: number, s: number, col: string, acc: string, align: 'left' | 'center' = 'left', maxW = c.W * 0.6): Obj[] {
  const name = lab(k, 'event', k.brand ?? '');
  const t = c.text(name, { x: 0, y, w: maxW - s * 1.4, size: s * 0.56, role: 'head', name: 'Event name', color: col, maxLines: 1 });
  c.hug(t);
  const total = s * 1.35 + t.w;
  const x0 = align === 'center' ? x - total / 2 : x;
  const cy = y + t.h / 2;
  const m1 = c.path(x0, cy - s / 2, s, s, ring(s, s * 0.18), acc, 'Event mark ring');
  const m2 = c.circle(x0 + s * 0.72, cy - s * 0.22, s * 0.2, col, 'Event mark dot');
  t.x = x0 + s * 1.35;
  return [m1, m2, t];
}

/** Speaker card: framed portrait with offset outline, name, company, talk title and slot chips. */
export function j4Speaker(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, plusGrid(c.W, c.H, 7 * u, 0.7 * u, 0.12 * u), withAlpha(t.ink, 0.08), 'Deco grid');
  const side = F.wide || (!F.tall && !F.port);
  eventMark(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  L(c, lab(k, 'tag', 'Speaker'), c.W / 2, F.M + 0.6 * u, c.W / 2 - F.M, 2.6 * u, t.acc, 'Speaker tag', 'right');
  let txt: { x: number; y: number; w: number; h: number };
  if (side) {
    const s = Math.min(c.H - 2 * F.M - 22 * u, c.W * 0.42);
    const px = F.M, py = F.M + 10 * u + (c.H - 2 * F.M - 22 * u - s) / 2;
    c.rect(px + 2.6 * u, py + 2.6 * u, s, s, 'transparent', 'Portrait outline', { radius: 3 * u, fill: { t: 'none' }, stroke: { c: p.accent, w: 0.5 * u } });
    portrait(c, px, py, s, s, 'rounded');
    c.rect(px - 1.2 * u, py + s * 0.72, 9 * u, 9 * u, p.accent2, 'Portrait corner chip', { radius: 4.5 * u });
    c.icon(k.icon ?? 'lucide:mic', px + 1 * u, py + s * 0.72 + 2.2 * u, 4.6 * u, p.onAccent2 ?? on(p.accent2), 'Portrait corner icon');
    txt = { x: px + s + 8 * u, y: F.M + 10 * u, w: c.W - F.M - (px + s + 8 * u), h: c.H - 2 * F.M - 20 * u };
  } else {
    const s = Math.min(c.W * 0.62, c.H * 0.4);
    const px = (c.W - s) / 2, py = F.M + 11 * u;
    c.rect(px + 2.6 * u, py + 2.6 * u, s, s, 'transparent', 'Portrait outline', { radius: 3 * u, fill: { t: 'none' }, stroke: { c: p.accent, w: 0.5 * u } });
    portrait(c, px, py, s, s, 'rounded');
    c.rect(px - 2 * u, py + s - 8 * u, 10 * u, 10 * u, p.accent2, 'Portrait corner chip', { radius: 5 * u });
    c.icon(k.icon ?? 'lucide:mic', px + 0.6 * u, py + s - 5.4 * u, 4.8 * u, p.onAccent2 ?? on(p.accent2), 'Portrait corner icon');
    txt = { x: F.M, y: py + s + 6 * u, w: c.W - 2 * F.M, h: c.H - F.M - 10 * u - (py + s + 6 * u) };
  }
  stk(c, txt.x, txt.w, txt.y, txt.y + txt.h, [
    { s: k.name, size: (F.tall ? 8.5 : 7.4) * u, role: 'head', color: t.ink, name: 'Speaker name', lines: 2, face: hf(k) },
    { s: k.role, size: 3 * u, color: t.acc, name: 'Speaker role', lines: 2 },
    { s: k.head, size: 4 * u, color: t.ink, name: 'Talk title', lines: 3, weight: 600 },
  ], {
    anchor: 'middle', gap: 1.8 * u, align: side ? 'left' : 'center',
    extra: () => [K.chips(c, details(k, 3).map((d) => d.text), { x: txt.x, y: 0, maxW: txt.w, size: Math.max(2.3 * u, c.minFont), bg: withAlpha(t.ink, 0.1), color: t.ink, center: !side })],
  });
  if (k.web) L(c, k.web, F.M, c.H - F.M - 2.4 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Website', side ? 'right' : 'center');
}

/** Panel discussion: row of portraits with names, topic headline, date. */
export function j4Panel(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(lin(180, t.bg, mix(t.bg, p.deco, 0.7)));
  c.path(-10 * u, c.H - 40 * u, 50 * u, 50 * u, quarter(50 * u, 'tr'), withAlpha(p.accent, 0.12), 'Deco quarter', { rot: 90 });
  eventMark(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const ppl = (k.items ?? []).map(parts).slice(0, 4);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 10 * u, c.H * (F.tall ? 0.4 : 0.42), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.6 * u });
  const n = ppl.length || 1, gap = 3 * u;
  const footY = c.H - F.M - 8 * u;
  const cw = (c.W - 2 * F.M - gap * (n - 1)) / n;
  const r = Math.min(cw * 0.42, (footY - head.bottom - 18 * u) / 2.3);
  const top = head.bottom + Math.max(4 * u, (footY - head.bottom - (2 * r + 14 * u)) / 2);
  ppl.forEach((pp_, i) => {
    const cx = F.M + i * (cw + gap) + cw / 2, cy = top + r;
    c.path(cx - r - 1 * u, cy - r - 1 * u, 2 * r + 2 * u, 2 * r + 2 * u, ring(2 * r + 2 * u, 0.5 * u), i === 0 ? p.accent : withAlpha(t.ink, 0.25), 'Portrait ring');
    portrait(c, cx - r, cy - r, 2 * r, 2 * r, 'circle');
    if (i === 0 && lab(k, 'host')) pill(c, lab(k, 'host'), { x: cx, y: cy + r - 2.4 * u, size: Math.max(2 * u, c.minFont), bg: p.accent, color: p.onAccent, anchor: 'center', name: 'Host tag', padY: 0.7 * u });
    const a = T(c, pp_[0], cx - cw / 2, cy + r + 3 * u, cw, 3 * u, t.ink, 'Panelist name', { role: 'head', align: 'center', maxLines: 2 });
    if (pp_[1]) T(c, pp_[1], cx - cw / 2, a.y + a.h + 0.4 * u, cw, 2.3 * u, t.muted, 'Panelist role', { align: 'center', maxLines: 2 });
  });
  const det = details(k, 3).map((d) => d.text).join('  ·  ');
  c.rect(0, c.H - F.M - 6.5 * u, c.W, 0.15 * u, withAlpha(t.ink, 0.15), 'Footer rule');
  if (det) T(c, det, F.M, c.H - F.M - 3.6 * u, c.W - 2 * F.M, 2.5 * u, t.ink, 'Event details', { maxLines: 1, role: 'label' });
}

/** Agenda: event header + schedule rows (time | session | speaker) with track tags. */
export function j4Agenda(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, doc = c.W > 2000;
  const M = (doc ? 7 : 6) * u;
  const band = p.dark ? p.bg : mix(p.ink, '#000000', 0.15), bi = on(band);
  c.bg('#ffffff');
  const hh = c.H * (F.tall ? 0.26 : doc ? 0.24 : 0.3);
  c.rect(0, 0, c.W, hh, band, 'Header block');
  c.path(c.W * 0.55, 0, c.W * 0.45, hh, hatchD(c.W * 0.45, hh, 3 * u, 0.25 * u), withAlpha(p.accent, 0.35), 'Header hatch');
  c.rect(0, hh - 1.2 * u, c.W, 1.2 * u, p.accent, 'Header edge');
  eventMark(c, k, M, M, 4.6 * u, bi, p.accent);
  stk(c, M, c.W - 2 * M, M + 9 * u, hh - 4 * u, [
    { s: k.head, size: (doc ? 9 : 7.6) * u, role: 'head', color: bi, name: 'Headline', lines: 2, face: hf(k) },
    { s: details(k, 2).map((d) => d.text).join('  ·  '), size: 2.8 * u, color: mix(bi, band, 0.1), name: 'Event details', lines: 2 },
  ], { anchor: 'bottom', gap: 1.4 * u });
  const rowsD = (k.items ?? []).map(parts);
  const trackCols = [p.accent, p.accent2, mix(p.accent, p.accent2, 0.5), '#9ca3af'];
  const tracks = [...new Set(rowsD.map((r) => r[3]).filter(Boolean))] as string[];
  const footH = (k.web ? 8 : 4) * u;
  const top = hh + 4 * u, avail = c.H - M - footH - top;
  const rh = Math.min(avail / Math.max(1, rowsD.length), (doc ? 13 : 12) * u);
  const ink = '#16181d', muted = '#4b5058', stripe = mix(p.accent, '#ffffff', 0.93), acc = readable(p.accent, stripe, 4.7);
  rowsD.forEach((r, i) => {
    const y = top + i * rh;
    if (i % 2 === 0) c.rect(M - 2 * u, y, c.W - 2 * M + 4 * u, rh, stripe, 'Row stripe', { radius: 1.2 * u });
    const tw = 17 * u;
    vc(T(c, r[0], M, 0, tw, 2.9 * u, acc, 'Session time', { role: 'head', maxLines: 1 }), y + rh / 2);
    const tr = r[3] ? tracks.indexOf(r[3]) : -1;
    const tagW = tr >= 0 ? 16 * u : 0;
    const a = T(c, r[1], M + tw, 0, c.W - 2 * M - tw - tagW - 2 * u, 3.1 * u, ink, 'Session title', { role: 'head', maxLines: 1 });
    const b = r[2] ? T(c, r[2], M + tw, 0, c.W - 2 * M - tw - tagW - 2 * u, 2.4 * u, muted, 'Session speaker', { maxLines: 1 }) : null;
    const h2 = a.h + (b ? b.h + 0.3 * u : 0);
    a.y = y + rh / 2 - h2 / 2; if (b) b.y = a.y + a.h + 0.3 * u;
    if (tr >= 0) {
      const col = trackCols[tr % trackCols.length]!;
      const [rr0, tt0] = pill(c, r[3]!, { x: c.W - M, y: 0, size: Math.max(2 * u, c.minFont), bg: col, color: on(col), anchor: 'right', name: 'Track tag', padY: 0.7 * u, maxW: tagW + 4 * u });
      const dy = y + rh / 2 - (rr0.y + rr0.h / 2);
      rr0.y += dy; tt0.y += dy;
    }
  });
  if (k.web) L(c, k.web, M, c.H - M - 3 * u, c.W - 2 * M, 2.4 * u, muted, 'Website', 'center');
}

/** Conference badge (ID card): lanyard slot, event band, big first name, company, role band, QR placeholder. */
export function j4Badge(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 7 * u;
  c.bg('#ffffff');
  const band = p.dark ? p.bg : p.accent, bi = on(band);
  const topH = c.H * 0.24;
  c.rect(0, 0, c.W, topH, band, 'Event band');
  c.path(0, 0, c.W, topH, dotsD(c.W, topH, 4 * u, 0.4 * u), withAlpha(bi, 0.16), 'Band dots');
  c.path(c.W / 2 - 9 * u, 4 * u, 18 * u, 3.4 * u, slotD(18 * u, 3.4 * u), '#ffffff', 'Lanyard slot');
  eventMark(c, k, c.W / 2, topH * 0.55, 7 * u, bi, p.accent2, 'center', c.W - 2 * M);
  const full = (k.name ?? '').split(' ');
  const first = full[0] ?? '', last = full.slice(1).join(' ');
  const roleBand = lab(k, 'type', 'Attendee');
  const rbH = c.H * 0.1;
  const rbCol = p.dark ? p.accent : mix(p.ink, '#000000', 0.1);
  stk(c, M, c.W - 2 * M, topH + 6 * u, c.H - rbH - 30 * u, [
    { s: first, size: 17 * u, role: 'head', color: '#16181d', name: 'First name', lines: 1, face: hf(k) },
    { s: last, size: 8 * u, role: 'head', color: '#16181d', name: 'Last name', lines: 1 },
    { s: k.role, size: 4.6 * u, color: '#4b5058', name: 'Job title', lines: 2 },
    { s: lab(k, 'company'), size: 4.8 * u, color: readable(p.accent, '#ffffff', 4.7), name: 'Company', lines: 1, role: 'head' },
  ], { anchor: 'middle', gap: 1.4 * u, align: 'center' });
  qrish(c, c.W / 2 - 10 * u, c.H - rbH - 25 * u, 20 * u, '#16181d');
  c.rect(0, c.H - rbH, c.W, rbH, rbCol, 'Role band');
  vc(T(c, roleBand, M, 0, c.W - 2 * M, 6 * u, on(rbCol), 'Badge type', { role: 'label', align: 'center', maxLines: 1 }), c.H - rbH / 2);
}

/** Roll-up stage banner: event mark, big title, ring art, highlights, date/venue/url. */
export function j4Rollup(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 9 * u, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(lin(180, t.bg, mix(t.bg, p.accent, 0.25)));
  const artS = c.W * 1.1;
  c.path(-c.W * 0.05, c.H * 0.36, artS, artS, arcsD(artS, 9, 0.35 * u), withAlpha(p.accent, 0.4), 'Deco arcs');
  c.circle(c.W * 0.78, c.H * 0.42, c.W * 0.18, p.accent2, 'Deco disc');
  c.circle(c.W * 0.78, c.H * 0.42, c.W * 0.09, t.bg, 'Deco disc hole');
  eventMark(c, k, M, M + 4 * u, 9 * u, t.ink, p.accent, 'left', c.W - 2 * M);
  stk(c, M, c.W - 2 * M, M + 22 * u, c.H * 0.34, [
    { s: k.kicker, size: 4 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: 20 * u, role: 'head', color: t.ink, name: 'Headline', lines: 4, face: hf(k) },
  ], { anchor: 'middle', gap: 3 * u });
  const hl = (k.items ?? []).map(parts);
  const hy = c.H * 0.58;
  stk(c, M, c.W - 2 * M, hy, c.H * 0.8, [], {
    anchor: 'middle', gap: 4 * u,
    extra: (s) => hl.map((h) => {
      const ic = 10 * u * s;
      const g: Obj[] = [c.rect(M, 0, ic, ic, withAlpha(t.ink, 0.12), 'Highlight icon bg', { radius: ic * 0.28 }), c.icon(h[0] || 'lucide:check', M + ic * 0.22, ic * 0.22, ic * 0.56, t.ink, 'Highlight icon')];
      const a = c.text(h[1], { x: M + ic + 4 * u, y: 0, w: c.W - 2 * M - ic - 4 * u, size: 6 * u * s, role: 'head', name: 'Highlight', color: t.ink, maxLines: 2 });
      vc(a, ic / 2);
      g.push(a);
      return g;
    }),
  });
  const by = c.H * 0.84;
  c.rect(0, by, c.W, c.H - by, p.accent, 'Footer block');
  stk(c, M, c.W - 2 * M, by + 4 * u, c.H - 6 * u, [
    { s: details(k, 2).map((d) => d.text).join('  ·  '), size: 5 * u, role: 'head', color: p.onAccent, name: 'Event details', lines: 2 },
    { s: k.web, size: 4.4 * u, color: p.onAccent, name: 'Website', lines: 1 },
  ], { anchor: 'middle', gap: 1.6 * u });
}

/** Wide stage / web banner: title left, stage art right (spotlight rings + step pattern). */
export function j4StageWide(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark')), M = 7 * u;
  c.bg(t.bg);
  const ax = c.W * 0.58, aw = c.W - ax;
  c.path(ax, 0, aw, c.H, pp([[aw * 0.18, 0], [aw, 0], [aw, c.H], [0, c.H]]), mix(t.bg, p.accent, 0.22), 'Stage panel');
  const s = c.H * 1.3;
  c.path(c.W - s * 0.75, c.H * 0.5 - s / 2, s, s, ring(s, 0.6 * u), withAlpha(p.accent2, 0.5), 'Spotlight ring');
  c.path(c.W - s * 0.55, c.H * 0.5 - s * 0.32, s * 0.64, s * 0.64, ring(s * 0.64, 0.6 * u), withAlpha(p.accent2, 0.35), 'Spotlight ring');
  for (let i = 0; i < 6; i++) c.path(ax + aw * 0.3 + i * aw * 0.11, c.H * 0.5 - c.H * 0.18, aw * 0.1, c.H * 0.36, chevron(aw * 0.1, c.H * 0.36, aw * 0.04, true), withAlpha(p.accent, 0.25 + i * 0.12), 'Stage chevron');
  eventMark(c, k, M, M, 6 * u, t.ink, p.accent, 'left', c.W * 0.5);
  stk(c, M, ax - 2 * M, M + 10 * u, c.H - M, [
    { s: k.kicker, size: 3 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: 14 * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: details(k, 2).map((d) => d.text).join('  ·  '), size: 4 * u, color: t.muted, name: 'Event details', lines: 1 },
  ], { anchor: 'middle', gap: 2 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: M, y: 0, size: 3.6 * u, bg: p.accent, color: p.onAccent, name: 'Call to action' })] : []) });
}

/** Conference pass (ticket): main area + perforated stub with QR. */
export function j4ConfTicket(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 6 * u;
  const band = p.dark ? p.bg : mix(p.ink, '#000000', 0.1), bi = on(band);
  c.bg(band);
  const stubX = c.W * 0.74;
  c.rect(stubX, 0, c.W - stubX, c.H, '#ffffff', 'Stub');
  c.path(0, 0, stubX * 0.5, c.H, hatchD(stubX * 0.5, c.H, 4 * u, 0.4 * u), withAlpha(p.accent, 0.22), 'Pass hatch');
  c.rect(0, 0, 2.4 * u, c.H, p.accent, 'Pass edge');
  for (let i = 0; i < 14; i++) c.circle(stubX, (i + 0.5) * (c.H / 14), 1 * u, band, 'Perforation hole');
  eventMark(c, k, M + 2 * u, M, 8 * u, bi, p.accent, 'left', stubX * 0.6);
  L(c, lab(k, 'type', 'Full pass'), stubX * 0.55, M + 1.5 * u, stubX * 0.45 - M, 3.4 * u, readable(p.accent, band, 4.7), 'Pass type', 'right');
  stk(c, M + 2 * u, stubX - 2 * M - 2 * u, M + 16 * u, c.H - M, [
    { s: k.head, size: 13 * u, role: 'head', color: bi, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'middle', gap: 2 * u, extra: () => [K.chips(c, details(k, 3).map((d) => d.text), { x: M + 2 * u, y: 0, maxW: stubX - 2 * M - 2 * u, size: 3.4 * u, bg: withAlpha(bi, 0.12), color: bi })] });
  const sw = c.W - stubX, qs = Math.min(sw * 0.56, c.H * 0.5);
  L(c, lab(k, 'admit', 'Admit one'), stubX, M, sw, 3.2 * u, '#16181d', 'Stub label', 'center');
  qrish(c, stubX + (sw - qs) / 2, c.H * 0.5 - qs / 2, qs, '#16181d');
  T(c, k.price ?? lab(k, 'code', ''), stubX, c.H - M - 4 * u, sw, 3 * u, '#4b5058', 'Stub code', { align: 'center', maxLines: 1 });
}

/** Save the date: grid of day numbers with month band, event name and city. */
export function j4SaveDate(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'brand') as 'brand'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 6 * u, 0.3 * u), withAlpha(t.ink, 0.12), 'Deco dots');
  eventMark(c, k, F.M, F.M, 4.6 * u, t.ink, t.dark ? p.accent2 : p.ink);
  L(c, lab(k, 'top', 'Save the date'), c.W / 2, F.M + 0.8 * u, c.W / 2 - F.M, 2.8 * u, t.ink, 'Kicker', 'right');
  const days = lab(k, 'days', '14,15,16').split(',').map((s) => s.trim());
  const n = days.length, gap = 2.4 * u;
  const bw = (c.W - 2 * F.M - gap * (n - 1)) / n, bh = Math.min(bw * 1.25, c.H * 0.36);
  const by = F.M + (F.tall ? 22 : 14) * u;
  const card = t.dark ? '#ffffff' : t.ink;
  days.forEach((d, i) => {
    const x = F.M + i * (bw + gap);
    c.rect(x, by, bw, bh, i === 0 ? card : { t: 'none' }, 'Day card', { radius: 2.4 * u, ...(i ? { stroke: { c: withAlpha(card, 0.5), w: 0.4 * u } } : {}) });
    const ink = i === 0 ? on(card) : t.ink;
    const dn = c.text(d, { x, y: 0, w: bw, size: Math.min(bw * 0.62, bh * 0.6), role: 'head', name: 'Day number', color: ink, align: 'center', maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
    vc(dn, by + bh * 0.46);
    const wd = lab(k, 'weekdays').split(',')[i];
    if (wd) L(c, wd.trim(), x, by + bh - 6 * u, bw, 2.4 * u, i === 0 ? on(card) : t.ink, 'Weekday', 'center');
  });
  stk(c, F.M, c.W - 2 * F.M, by + bh + 4 * u, c.H - F.M - 4 * u, [
    { s: lab(k, 'month', ''), size: 4 * u, role: 'label', color: t.ink, name: 'Month', lines: 1 },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.place, size: 3.2 * u, color: t.muted, name: 'Venue', lines: 2 },
    { s: k.web, size: 2.6 * u, color: t.muted, name: 'Website', lines: 1, role: 'label' },
  ], { anchor: 'middle', gap: 1.6 * u });
}

/** Meetup flyer: topic list + mini street map with pin, venue and food note. */
export function j4Meetup(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  const doc = c.W > 1500;
  c.bg(t.bg);
  eventMark(c, k, F.M, F.M, 4.6 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 10 * u, c.H * 0.36, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall || doc ? 10 : 8) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'top', gap: 1.6 * u });
  const footY = c.H - F.M - 5 * u;
  const top = head.bottom + 4 * u, h = footY - 3 * u - top;
  const split = c.W >= c.H * 0.95 || doc;
  const mapB = split ? { x: c.W * 0.52, y: top, w: c.W * 0.48 - F.M, h } : { x: F.M, y: top + h * 0.48, w: c.W - 2 * F.M, h: h * 0.52 };
  const listB = split ? { x: F.M, y: top, w: c.W * 0.46 - F.M, h } : { x: F.M, y: top, w: c.W - 2 * F.M, h: h * 0.44 };
  c.rect(mapB.x, mapB.y, mapB.w, mapB.h, mix(p.deco, '#ffffff', 0.55), 'Map card', { radius: 2.4 * u });
  const [bl, roads, park, water] = mapArt(mapB.w - 4 * u, mapB.h - 4 * u, c.r);
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, bl!, withAlpha(p.ink, 0.12), 'Map blocks');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, park!, '#86c79a', 'Map park');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, water!, '#93c5fd', 'Map water');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, roads!, '#ffffff', 'Map roads');
  const pw = Math.min(mapB.w, mapB.h) * 0.16;
  c.path(mapB.x + mapB.w * 0.42 - pw / 2, mapB.y + mapB.h * 0.42 - pw * 1.4, pw, pw * 1.4, pinD(pw, pw * 1.4), p.accent, 'Map pin', { shadow: soft(c, 0.25, 0.6, 1.2) });
  const pl = k.place ? pill(c, k.place, { x: mapB.x + mapB.w / 2, y: mapB.y + mapB.h - 7 * u, size: Math.max(2.2 * u, c.minFont), bg: '#ffffff', color: '#16181d', anchor: 'center', name: 'Venue', maxW: mapB.w - 4 * u, padY: 1 * u }) : null;
  void pl;
  stk(c, listB.x, listB.w, listB.y, listB.y + listB.h, [], {
    anchor: 'middle', gap: 1.8 * u,
    extra: (s) => (k.items ?? []).map(parts).map((it, i) => {
      const nb = 4.6 * u * s;
      const g: Obj[] = [c.rect(listB.x, 0, nb, nb, i === 0 ? p.accent : t.card, 'Topic number bg', { radius: nb * 0.3 })];
      g.push(vc(c.text(String(i + 1).padStart(2, '0'), { x: listB.x, y: 0, w: nb, size: Math.max(2.2 * u * s, c.minFont), role: 'label', name: 'Topic number', color: i === 0 ? p.onAccent : t.cardInk, align: 'center', maxLines: 1 }), nb / 2));
      const a = c.text(it[0], { x: listB.x + nb + 2 * u, y: 0, w: listB.w - nb - 2 * u, size: Math.max(3.1 * u * s, c.minFont), role: 'head', name: 'Topic', color: t.ink, maxLines: 2 });
      g.push(a);
      if (it[1]) g.push(c.text(it[1], { x: listB.x + nb + 2 * u, y: a.y + a.h + 0.3 * u, w: listB.w - nb - 2 * u, size: Math.max(2.4 * u * s, c.minFont), name: 'Topic speaker', color: t.muted, maxLines: 1 }));
      return g;
    }),
  });
  const det = [k.date, k.time].filter(Boolean).join(' · ');
  if (det) pill(c, det, { x: F.M, y: footY - 1 * u, size: Math.max(2.5 * u, c.minFont), bg: p.ink === t.ink ? t.ink : p.accent, color: on(p.ink === t.ink ? t.ink : p.accent), name: 'Date and time' });
  if (k.note) T(c, k.note, c.W * 0.45, footY, c.W * 0.55 - F.M, 2.4 * u, t.muted, 'Note', { align: 'right', maxLines: 2 });
}

/** Countdown: big number inside a segmented ring, "days to go", event name and date. */
export function j4Countdown(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(lin(200, t.bg, mix(t.bg, p.accent, 0.2)));
  eventMark(c, k, c.W / 2, F.M, 4.6 * u, t.ink, p.accent, 'center', c.W - 2 * F.M);
  const R = (F.tall ? 30 : F.port ? 26 : 22) * u, cx = c.W / 2, cy = F.M + 10 * u + R;
  const segs = 30, left = Number(lab(k, 'num', '3')), of = Number(lab(k, 'of', '30'));
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2 - Math.PI / 2;
    const on_ = i < Math.round((1 - left / of) * segs);
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    c.rect(x - 0.8 * u, y - 2.4 * u, 1.6 * u, 4.8 * u, on_ ? p.accent : withAlpha(t.ink, 0.18), 'Countdown tick', { radius: 0.8 * u, rot: Math.round(((a + Math.PI / 2) * 180) / Math.PI) });
  }
  const num = c.text(lab(k, 'num', '3'), { x: cx - R * 0.8, y: 0, w: R * 1.6, size: R * 0.9, role: 'head', name: 'Countdown number', color: t.ink, align: 'center', maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
  const unit = c.text(lab(k, 'unit', 'days to go'), { x: cx - R * 0.8, y: 0, w: R * 1.6, size: Math.max(3 * u, c.minFont), role: 'label', name: 'Countdown unit', color: t.acc, align: 'center', maxLines: 1 });
  const hh = num.h + unit.h;
  num.y = cy - hh / 2; unit.y = num.y + num.h;
  stk(c, F.M, c.W - 2 * F.M, cy + R + 5 * u, c.H - F.M - 2 * u, [
    { s: k.head, size: (F.tall ? 8 : 6.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2 },
    { s: details(k, 2).map((d) => d.text).join('  ·  '), size: 3 * u, color: t.muted, name: 'Event details', lines: 2 },
  ], { anchor: 'middle', align: 'center', gap: 1.6 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: c.W / 2, y: 0, size: 2.6 * u, bg: p.accent, color: p.onAccent, anchor: 'center', name: 'Call to action' })] : []) });
  void iconRows; void rr; void accOn;
}
