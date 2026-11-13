/**
 * W6-K newsletters (A4): premium (editorial masthead, journal letter with drop cap, photo collage, cover card),
 * professional (monthly brief with KPIs, digest rail, team update with timeline) and modern (bento tiles, bold
 * condensed, glow glass for screens — animated variants). Copy: brand (masthead), labels.issue, kicker, head, body
 * (paragraphs split by a blank line), quote/author, items ["Title|Text"], skills ["Date|Event"], stats, web/email.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sk, L, pairs, tx, hair, vhair, NONE, grain, mesh, on, push, ak, withAlpha, mix, an, E, end, pic, n1, outline, sect, tag, btn, ring, spark,
  type St,
} from './w6k-kit.ts';

const paras = (s?: string) => (s ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
const named = (c: Ctx, n: string) => c.page.objects.filter((o) => o.name === n);
/** Body paragraphs flowed into n columns (paragraphs assigned in order, balanced by length). */
function columns(c: Ctx, s: St, body: string | undefined, x: number, y: number, w: number, h: number, n: number, o: { gap?: number; size?: number; color?: string; name?: string } = {}): TextObj[] {
  const ps = paras(body);
  if (!ps.length) return [];
  const u = c.u, gap = o.gap ?? 3 * u, cw = (w - gap * (n - 1)) / n;
  const total = ps.reduce((a, p) => a + p.length, 0);
  const groups: string[][] = Array.from({ length: n }, () => []);
  let acc = 0;
  for (const p of ps) { const col = Math.min(n - 1, Math.floor((acc / total) * n + 0.0001)); groups[col]!.push(p); acc += p.length; }
  const out: TextObj[] = [];
  groups.forEach((g, i) => { if (g.length) out.push(tx(c, g.join('\n\n'), { x: x + i * (cw + gap), y, w: cw, size: o.size ?? 1.75, face: s.y.b, color: o.color ?? s.t.muted, name: o.name ?? 'Story text', lines: 40, maxH: h })); });
  return out;
}
/** Footer line: brand · web / email. */
function foot(c: Ctx, s: St, k: Copy, y: number, x: number, w: number, col: string, rule?: string) {
  const u = c.u;
  hair(c, x, y, w, rule ?? withAlpha(col, 0.3), 'Footer rule', 0.12);
  tx(c, k.brand ?? '', { x, y: y + 1 * u, w: w * 0.34, size: 1.35, face: s.y.l, color: col, name: 'Footer brand', lines: 2 });
  tx(c, [k.web, k.email, k.phone].filter(Boolean).join('   ·   '), { x: x + w * 0.35, y: y + 1 * u, w: w * 0.65, size: 1.35, face: s.y.b, color: col, name: 'Footer contacts', align: 'right', lines: 1 });
}
/** Story block: title + text, returns bottom. */
function story(c: Ctx, s: St, t: string, body: string, x: number, y: number, w: number, o: { ink?: string; muted?: string; ts?: number; bs?: number; maxH?: number; lines?: number } = {}): number {
  const u = c.u;
  const a = tx(c, t, { x, y, w, size: o.ts ?? 2.3, face: s.y.h, color: o.ink ?? s.t.ink, name: 'Story title', lines: 3 });
  const b = tx(c, body, { x, y: a.y + a.h + 0.8 * u, w, size: o.bs ?? 1.6, face: s.y.b, color: o.muted ?? s.t.muted, name: 'Story text', lines: o.lines ?? (o.maxH ? 20 : 8), ...(o.maxH ? { maxH: o.maxH } : {}) });
  return b.y + b.h;
}

/* 1 — Editorial: full-width serif masthead between rules, hero photo, two-column lead + "inside" list, events strip. */
export function k6NlEditorial(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 8 * u, w = W - 2 * M;
  hair(c, M, M, w, t.ink, 'Masthead rule', 0.3);
  tx(c, L(k, 'issue'), { x: M, y: M + 1 * u, w: w / 2, size: 1.4, face: s.y.l, color: t.muted, name: 'Issue', lines: 1 });
  tx(c, L(k, 'date'), { x: M + w / 2, y: M + 1 * u, w: w / 2, size: 1.4, face: s.y.l, color: t.muted, name: 'Date line', align: 'right', lines: 1 });
  const mh = tx(c, k.brand ?? '', { x: M, y: M + 4 * u, w, size: 11, face: s.y.h, color: t.ink, name: 'Masthead', align: 'center', lines: 1 });
  const ry = mh.y + mh.h + 1.6 * u;
  hair(c, M, ry, w, t.ink, 'Masthead rule', 0.3);
  hair(c, M, ry + 0.8 * u, w, t.ink, 'Masthead rule', 0.1);
  const py = ry + 3.4 * u, phH = H * 0.23;
  pic(c, k, 0, M, py, w, phH, { name: 'Lead photo' });
  const cap = tx(c, L(k, 'caption'), { x: M, y: py + phH + 0.8 * u, w, size: 1.3, face: s.y.i, color: t.muted, name: 'Photo caption', lines: 1 });
  const y0 = cap.y + cap.h + 3 * u;
  const lw = w * 0.63, rx = M + lw + 4 * u, rw = w - lw - 4 * u;
  const hd = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w: lw, size: 1.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: lw, size: 4.6 * kk, face: s.y.h, color: t.ink, name: 'Lead headline', lines: 3 }),
  ], { y0, y1: y0 + 18 * u, gap: () => [1.2 * u], anchor: 'top' });
  const evY = H - M - 19 * u;
  columns(c, s, k.body, M, hd.bottom + 2.4 * u, lw, evY - hd.bottom - 6 * u, 2, { gap: 3 * u, size: 1.6 });
  vhair(c, rx - 2 * u, y0, evY - y0 - 4 * u, t.line, 'Column rule', 0.1);
  let yy = sect(c, s, L(k, 'inside', 'Inside this issue'), rx, y0, rw) + 2 * u;
  pairs(k.items).slice(0, 4).forEach(([a, b], i) => {
    const nt = tx(c, String(i + 1).padStart(2, '0'), { x: rx, y: yy, w: 6 * u, size: 3, face: s.y.h, color: ak(s, t.bg, 4.5), name: 'Inside number', lines: 1 });
    const bot = story(c, s, a, b, rx + 7 * u, yy + 0.4 * u, rw - 7 * u, { ts: 1.9, bs: 1.45, lines: 4 });
    yy = Math.max(nt.y + nt.h, bot) + 2.4 * u;
  });
  if (k.quote && yy < evY - 16 * u) {
    const qa = tx(c, `“${k.quote}”`, { x: rx, y: yy, w: rw, size: 2.4, face: s.y.i, color: t.ink, name: 'Pull quote', lines: 5, maxH: evY - yy - 9 * u });
    tx(c, k.author ?? '', { x: rx, y: qa.y + qa.h + 0.8 * u, w: rw, size: 1.35, face: s.y.l, color: t.muted, name: 'Quote author', lines: 1 });
  }
  // events strip
  const ev = pairs(k.skills).slice(0, 4);
  hair(c, M, evY - 1.6 * u, w, t.ink, 'Events rule', 0.2);
  tx(c, L(k, 'events', 'Dates for the diary'), { x: M, y: evY, w: w * 0.3, size: 1.5, face: s.y.l, color: ak(s), name: 'Events heading', lines: 1 });
  const ew = (w - 3 * u * (Math.max(1, ev.length) - 1)) / Math.max(1, ev.length);
  ev.forEach(([d, e], i) => {
    const x = M + i * (ew + 3 * u);
    tx(c, d, { x, y: evY + 3 * u, w: ew, size: 2.2, face: s.y.h, color: t.ink, name: 'Event date', lines: 1 });
    tx(c, e, { x, y: evY + 6.6 * u, w: ew, size: 1.45, face: s.y.b, color: t.muted, name: 'Event', lines: 2 });
  });
  foot(c, s, k, H - M + 1 * u, M, w, t.muted);
  end(c, k, 9000);
}

/* 2 — Journal letter: centred script masthead, ornamental rule, drop cap essay, pull quote, three notes, signature. */
export function k6NlJournal(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 1600, 0.04);
  const M = 11 * u, w = W - 2 * M;
  const mh = tx(c, k.brand ?? '', { x: M, y: 9 * u, w, size: 9, face: s.y.s, color: t.ink, name: 'Masthead', align: 'center', lines: 1 });
  const is = tx(c, L(k, 'issue'), { x: M, y: mh.y + mh.h + 0.6 * u, w, size: 1.45, face: s.y.l, color: t.muted, name: 'Issue', align: 'center', lines: 1 });
  const oy = is.y + is.h + 2.4 * u;
  c.rect(M + w * 0.2, oy, w * 0.6, Math.max(2, 0.12 * u), withAlpha(t.accent, 0.7), 'Ornament rule');
  const dd = 2.2 * u;
  c.path(W / 2 - dd, oy - dd + 0.06 * u, dd * 2, dd * 2, `M${n1(dd)} 0L${n1(dd * 2)} ${n1(dd)}L${n1(dd)} ${n1(dd * 2)}L0 ${n1(dd)}Z`, t.accent, 'Ornament diamond');
  c.path(W / 2 - dd * 0.45, oy - dd * 0.45 + 0.06 * u, dd * 0.9, dd * 0.9, `M${n1(dd * 0.45)} 0L${n1(dd * 0.9)} ${n1(dd * 0.45)}L${n1(dd * 0.45)} ${n1(dd * 0.9)}L0 ${n1(dd * 0.45)}Z`, t.bg, 'Ornament diamond inner');
  const hy = oy + 4.4 * u;
  // round photo right + headline left
  const PD = 24 * u;
  pic(c, k, 0, W - M - PD, hy, PD, PD, { frame: 'circle', name: 'Photo' });
  const hd = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w: w - PD - 5 * u, size: 1.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: w - PD - 5 * u, size: 5 * kk, face: s.y.h, color: t.ink, name: 'Lead headline', lines: 3 }),
    tx(c, L(k, 'dek'), { x: M, y: 0, w: w - PD - 5 * u, size: 2, face: s.y.i, color: t.muted, name: 'Standfirst', lines: 3 }),
  ], { y0: hy, y1: hy + PD, gap: () => [1.2 * u, 1.6 * u], anchor: 'middle' });
  const by = Math.max(hd.bottom, hy + PD) + 4 * u;
  const ps = paras(k.body);
  const first = ps[0] ?? '';
  const cap = tx(c, first.slice(0, 1), { x: M - 0.4 * u, y: by - 0.6 * u, w: 9 * u, size: 9.5, face: s.y.h, color: t.accent, name: 'Drop cap', lines: 1 });
  c.hug(cap);
  const p1 = tx(c, first.slice(1), { x: cap.x + cap.w + 1 * u, y: by, w: M + w - (cap.x + cap.w + 1 * u), size: 1.7, face: s.y.b, color: t.ink, name: 'Letter text', lines: 30 });
  let yy = Math.max(p1.y + p1.h, cap.y + cap.h) + 2.4 * u;
  if (k.quote) {
    hair(c, M + w * 0.12, yy, w * 0.76, withAlpha(t.accent, 0.6), 'Quote rule', 0.12);
    const q = tx(c, `“${k.quote}”`, { x: M + w * 0.12, y: yy + 2 * u, w: w * 0.76, size: 2.6, face: s.y.i, color: t.ink, name: 'Pull quote', align: 'center', lines: 4 });
    hair(c, M + w * 0.12, q.y + q.h + 2 * u, w * 0.76, withAlpha(t.accent, 0.6), 'Quote rule', 0.12);
    yy = q.y + q.h + 4.6 * u;
  }
  const notesY = H - 32 * u;
  if (ps.length > 1) {
    const p2 = tx(c, ps.slice(1).join('\n\n'), { x: M, y: yy, w, size: 1.7, face: s.y.b, color: t.ink, name: 'Letter text', lines: 40, maxH: notesY - yy - 9 * u });
    yy = p2.y + p2.h + 1.6 * u;
  }
  const sg = tx(c, k.author ?? '', { x: M, y: yy, w: w * 0.5, size: 3.6, face: s.y.s, color: t.ink, name: 'Signature', lines: 1 });
  tx(c, L(k, 'role'), { x: M, y: sg.y + sg.h, w: w * 0.5, size: 1.35, face: s.y.l, color: t.muted, name: 'Signature role', lines: 1 });
  // three notes
  hair(c, M, notesY, w, t.ink, 'Notes rule', 0.2);
  const its = pairs(k.items).slice(0, 3), nw = (w - 6 * u) / 3;
  its.forEach(([a, b], i) => {
    const x = M + i * (nw + 3 * u);
    if (i) vhair(c, x - 1.5 * u, notesY + 3 * u, 18 * u, t.line, 'Notes divider', 0.1);
    story(c, s, a, b, x, notesY + 3 * u, nw, { ts: 1.9, bs: 1.4, lines: 7, maxH: 14 * u });
  });
  foot(c, s, k, H - 9 * u, M, w, t.muted);
  end(c, k, 9000);
}

/* 3 — Collage: overlapping framed photos, colour block headline, 2x2 story cards. */
export function k6NlCollage(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 8 * u, w = W - 2 * M;
  const is0 = tx(c, L(k, 'issue'), { x: M, y: M, w, size: 1.4, face: s.y.l, color: t.muted, name: 'Issue', lines: 1 });
  const mh = tx(c, k.brand ?? '', { x: M, y: is0.y + is0.h + 1 * u, w, size: 6.4, face: s.y.h, color: t.ink, name: 'Masthead', lines: 1 });
  const top = mh.y + mh.h + 3 * u;
  const bw = 6 * u / 4;
  const fr = (i: number, x: number, y: number, ww: number, hh: number, rot: number) => {
    c.rect(x, y, ww, hh, '#ffffff', 'Photo border', { rot, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 2.6 * u } });
    const p = pic(c, k, i, x + bw * 1.6, y + bw * 1.6, ww - bw * 3.2, hh - bw * 3.2, { name: `Photo ${i + 1}` });
    p.rot = rot;
  };
  fr(0, M + 2 * u, top + 2 * u, w * 0.5, H * 0.22, -3);
  fr(1, M + w * 0.46, top, w * 0.52, H * 0.19, 2.5);
  fr(2, M + w * 0.56, top + H * 0.14, w * 0.38, H * 0.16, -1.5);
  const by = top + H * 0.235;
  const bxw = w * 0.62;
  const blk = c.rect(M, by, bxw, 10, t.accent, 'Headline block');
  const bi = on(t.accent, t.onAccent);
  const hs = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M + 3 * u, y: 0, w: bxw - 6 * u, size: 1.5, face: s.y.l, color: bi, name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M + 3 * u, y: 0, w: bxw - 6 * u, size: 4.2 * kk, face: s.y.h, color: bi, name: 'Lead headline', lines: 3 }),
  ], { y0: by + 3 * u, y1: by + 22 * u, gap: () => [1 * u], anchor: 'top' });
  blk.h = Math.round(hs.bottom - by + 3 * u);
  const ly = by + blk.h + 3 * u;
  const lead = columns(c, s, k.body, M, ly, w, 26 * u, 2, { gap: 4 * u, color: t.ink, size: 1.6 });
  const lb = lead.reduce((a, o) => Math.max(a, o.y + o.h), ly);
  const cy = lb + 4 * u, ch = H - M - 4 * u - cy, cw = (w - 3 * u) / 2, rh = (ch - 3 * u) / 2;
  pairs(k.items).slice(0, 4).forEach(([a, b], i) => {
    const x = M + (i % 2) * (cw + 3 * u), y = cy + Math.floor(i / 2) * (rh + 3 * u);
    c.rect(x, y, cw, rh, t.surface, 'Story card', { radius: 1.2 * u });
    c.rect(x, y, cw, 0.8 * u, i % 2 ? t.accent2 : t.accent, 'Card accent');
    story(c, s, a, b, x + 3 * u, y + 3.4 * u, cw - 6 * u, { ts: 2, bs: 1.45, maxH: rh - 11 * u });
  });
  foot(c, s, k, H - M + 1 * u, M, w, t.muted);
  end(c, k, 9000);
}

/* 4 — Cover card: colour masthead band, photo, overlapping headline card, three numbered stories, dates. */
export function k6NlCover(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : t.surface;
  c.bg(page);
  const M = 8 * u, w = W - 2 * M;
  const bandH = 15 * u, band = t.dark ? t.surface : t.accent, bi = on(band, t.dark ? t.ink : t.onAccent);
  c.rect(0, 0, W, bandH, band, 'Masthead band');
  const mh = tx(c, k.brand ?? '', { x: M, y: 0, w: w * 0.56, size: 6, face: s.y.h, color: bi, name: 'Masthead', lines: 1 });
  mh.y = (bandH - mh.h) / 2;
  const is = tx(c, L(k, 'issue'), { x: M + w * 0.6, y: 0, w: w * 0.4, size: 1.4, face: s.y.l, color: bi, name: 'Issue', align: 'right', lines: 2 });
  is.y = (bandH - is.h) / 2;
  const phH = H * 0.36;
  pic(c, k, 0, 0, bandH, W, phH, { name: 'Cover photo' });
  const cw = w * 0.74, cx = M, cy = bandH + phH - 14 * u;
  const card = c.rect(cx, cy, cw, 10, page, 'Headline card', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 3 * u } });
  c.rect(cx, cy, 1 * u, 10, t.accent, 'Card edge');
  const st = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: cx + 5 * u, y: 0, w: cw - 9 * u, size: 1.5, face: s.y.l, color: ak(s, page), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: cx + 5 * u, y: 0, w: cw - 9 * u, size: 4.6 * kk, face: s.y.h, color: on(page, t.ink), name: 'Lead headline', lines: 3 }),
    tx(c, paras(k.body)[0] ?? '', { x: cx + 5 * u, y: 0, w: cw - 9 * u, size: 1.7, face: s.y.b, color: on(page, t.muted), name: 'Lead text', lines: 6 }),
  ], { y0: cy + 4 * u, y1: cy + 46 * u, gap: () => [1.2 * u, 1.8 * u], anchor: 'top' });
  card.h = Math.round(st.bottom - cy + 4 * u);
  (c.page.objects.find((o) => o.name === 'Card edge')!).h = card.h;
  const sy = cy + card.h + 5 * u;
  const its = pairs(k.items).slice(0, 3), sw = (w - 6 * u) / 3;
  const evY = H - M - 17 * u;
  its.forEach(([a, b], i) => {
    const x = M + i * (sw + 3 * u);
    const D = 4.4 * u;
    c.circle(x + D / 2, sy + D / 2, D / 2, i === 1 ? t.accent2 : t.accent, 'Story number disc');
    const nn = tx(c, String(i + 1), { x, y: 0, w: D, size: 2, face: s.y.h, color: on(i === 1 ? t.accent2 : t.accent, '#ffffff'), name: 'Story number', align: 'center', lines: 1 });
    nn.y = sy + (D - nn.h) / 2;
    story(c, s, a, b, x, sy + D + 1.6 * u, sw, { ink: on(page, t.ink), muted: on(page, t.muted), ts: 2.1, bs: 1.5, maxH: evY - sy - D - 14 * u });
  });
  const ev = pairs(k.skills).slice(0, 4);
  c.rect(M, evY, w, 13 * u, t.dark ? t.surface : t.bg, 'Dates panel', { radius: 1.2 * u });
  const ew = (w - 8 * u) / Math.max(1, ev.length);
  const pb = t.dark ? t.surface : t.bg;
  ev.forEach(([d, e], i) => {
    const x = M + 4 * u + i * ew;
    tx(c, d, { x, y: evY + 2.6 * u, w: ew - 2 * u, size: 2, face: s.y.h, color: on(pb, ak(s, pb)), name: 'Event date', lines: 1 });
    tx(c, e, { x, y: evY + 6 * u, w: ew - 2 * u, size: 1.4, face: s.y.b, color: on(pb, t.muted), name: 'Event', lines: 2 });
  });
  foot(c, s, k, H - M + 1.6 * u, M, w, on(page, t.muted));
  end(c, k, 9000);
}

/* 5 — Monthly brief: header bar with lockup, KPI tiles, lead story with photo, three columns, events table. */
export function k6NlBrief(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : '#ffffff';
  c.bg(page);
  const M = 8 * u, w = W - 2 * M;
  const hb = 17 * u;
  c.rect(0, 0, W, hb, t.dark ? t.surface : t.ink, 'Header bar');
  const hc = t.dark ? t.surface : t.ink, hi = on(hc, '#ffffff');
  const D = 6 * u;
  c.rect(M, (hb - D) / 2, D, D, t.accent, 'Brand mark', { radius: 1.4 * u });
  const ini = tx(c, (k.brand ?? 'A').slice(0, 1), { x: M, y: 0, w: D, size: 3, face: s.y.h, color: on(t.accent, '#ffffff'), name: 'Brand initial', align: 'center', lines: 1 });
  ini.y = (hb - ini.h) / 2;
  const bt = tx(c, k.brand ?? '', { x: M + D + 2 * u, y: 0, w: w * 0.55, size: 3.4, face: s.y.h, color: hi, name: 'Masthead', lines: 1 });
  bt.y = (hb - bt.h) / 2;
  const is = tx(c, L(k, 'issue'), { x: M + w * 0.55, y: 0, w: w * 0.45, size: 1.45, face: s.y.l, color: hi, name: 'Issue', align: 'right', lines: 2 });
  is.y = (hb - is.h) / 2;
  // KPI tiles
  const stats = (k.stats ?? []).slice(0, 3);
  const ky = hb + 5 * u, kh = 15 * u, kw = (w - 4 * u * (Math.max(1, stats.length) - 1)) / Math.max(1, stats.length);
  stats.forEach((sv, i) => {
    const x = M + i * (kw + 4 * u), f = i === 0 ? t.accent : (t.dark ? t.surface : t.bg2);
    c.rect(x, ky, kw, kh, f, 'KPI tile', { radius: 1.4 * u });
    const v = tx(c, sv.v, { x: x + 3 * u, y: ky + 2.4 * u, w: kw - 6 * u, size: 5, face: s.y.h, color: on(f, i === 0 ? '#ffffff' : t.ink), name: 'KPI value', lines: 1, maxH: 7 * u });
    tx(c, sv.l, { x: x + 3 * u, y: v.y + v.h + 0.6 * u, w: kw - 6 * u, size: 1.4, face: s.y.l, color: on(f, i === 0 ? '#ffffff' : t.muted), name: 'KPI label', lines: 2 });
  });
  const ly = ky + kh + 5 * u;
  const pw = w * 0.42, lw = w - pw - 4 * u;
  pic(c, k, 0, M + lw + 4 * u, ly, pw, 30 * u, { name: 'Lead photo', radius: 1.4 * u });
  c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w: lw, size: 1.5, face: s.y.l, color: ak(s, page), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: lw, size: 4 * kk, face: s.y.h, color: on(page, t.ink), name: 'Lead headline', lines: 3 }),
    tx(c, paras(k.body).join('\n\n'), { x: M, y: 0, w: lw, size: 1.65, face: s.y.b, color: on(page, t.muted), name: 'Lead text', lines: 14 }),
  ], { y0: ly, y1: ly + 30 * u, gap: () => [1.2 * u, 1.8 * u], anchor: 'top' });
  const cy = ly + 35 * u;
  hair(c, M, cy - 2 * u, w, t.line, 'Section rule', 0.12);
  const its = pairs(k.items).slice(0, 3), cw = (w - 8 * u) / 3;
  const icons = (k.icons ?? ['lucide:users', 'lucide:lightbulb', 'lucide:calendar']);
  const evY = H - M - 30 * u;
  its.forEach(([a, b], i) => {
    const x = M + i * (cw + 4 * u);
    c.rect(x, cy + 1 * u, 6 * u, 6 * u, withAlpha(t.accent, 0.14), 'Icon tile', { radius: 1.4 * u });
    c.icon(icons[i] ?? 'lucide:check', x + 1.4 * u, cy + 2.4 * u, 3.2 * u, push(t.accent, page, 3), 'Story icon');
    story(c, s, a, b, x, cy + 9.6 * u, cw, { ink: on(page, t.ink), muted: on(page, t.muted), ts: 1.9, bs: 1.45, maxH: evY - cy - 17 * u });
  });
  // events table
  sect(c, s, L(k, 'events', 'Upcoming'), M, evY, w, { bg: page });
  pairs(k.skills).slice(0, 4).forEach(([d, e], i) => {
    const y = evY + 4.4 * u + i * 5.4 * u;
    if (i % 2 === 0) c.rect(M, y - 0.8 * u, w, 5.2 * u, t.dark ? t.surface : t.bg2, 'Table row');
    const rb = i % 2 === 0 ? (t.dark ? t.surface : t.bg2) : page;
    tx(c, d, { x: M + 2 * u, y: y + 0.6 * u, w: w * 0.25, size: 1.55, face: { ...s.y.b, weight: 700 }, color: on(rb, t.ink), name: 'Event date', lines: 1 });
    tx(c, e, { x: M + w * 0.27, y: y + 0.6 * u, w: w * 0.7, size: 1.55, face: s.y.b, color: on(rb, t.muted), name: 'Event', lines: 1 });
  });
  foot(c, s, k, H - M + 1 * u, M, w, on(page, t.muted));
  end(c, k, 9000);
}

/* 6 — Digest rail: coloured left rail with masthead, contents and contacts; stacked stories with thumbnails. */
export function k6NlDigest(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : '#ffffff';
  c.bg(page);
  const RW = W * 0.3, rc = t.dark ? t.surface : t.accent, ri = on(rc, t.dark ? t.ink : t.onAccent), rm = on(rc, t.dark ? t.muted : t.onAccent);
  c.rect(0, 0, RW, H, rc, 'Side rail');
  const rx = 6 * u, rw = RW - 12 * u;
  const mh = tx(c, k.brand ?? '', { x: rx, y: 9 * u, w: rw, size: 5.2, face: s.y.h, color: ri, name: 'Masthead', lines: 3 });
  const is = tx(c, L(k, 'issue'), { x: rx, y: mh.y + mh.h + 1.4 * u, w: rw, size: 1.4, face: s.y.l, color: rm, name: 'Issue', lines: 2 });
  let ry = is.y + is.h + 4 * u;
  c.rect(rx, ry, rw, Math.max(2, 0.14 * u), withAlpha(ri, 0.5), 'Rail rule');
  ry += 2.4 * u;
  tx(c, L(k, 'inside', 'In this issue'), { x: rx, y: ry, w: rw, size: 1.45, face: s.y.l, color: ri, name: 'Contents heading', lines: 1 });
  ry += 4 * u;
  [k.head ?? '', ...pairs(k.items).map(([a]) => a)].slice(0, 5).forEach((a, i) => {
    const n = tx(c, String(i + 1).padStart(2, '0'), { x: rx, y: ry, w: 5 * u, size: 2.2, face: s.y.h, color: ri, name: 'Contents number', lines: 1 });
    const tt0 = tx(c, a, { x: rx + 6 * u, y: ry + 0.3 * u, w: rw - 6 * u, size: 1.55, face: s.y.b, color: ri, name: 'Contents item', lines: 4 });
    ry = Math.max(n.y + n.h, tt0.y + tt0.h) + 2.2 * u;
  });
  if (k.quote) {
    const q = tx(c, `“${k.quote}”`, { x: rx, y: ry + 3 * u, w: rw, size: 2.2, face: s.y.i, color: ri, name: 'Pull quote', lines: 7, maxH: H - ry - 34 * u });
    tx(c, k.author ?? '', { x: rx, y: q.y + q.h + 1 * u, w: rw, size: 1.35, face: s.y.l, color: rm, name: 'Quote author', lines: 2 });
  }
  const ct = [k.web, k.phone].filter(Boolean).join('\n');
  const cto = tx(c, ct, { x: rx, y: 0, w: rw, size: 1.3, face: s.y.b, color: ri, name: 'Contacts', lines: 7 });
  cto.y = H - 8 * u - cto.h;
  // right column
  const X = RW + 7 * u, w = W - X - 7 * u;
  const leadH = H * 0.24;
  pic(c, k, 0, X, 8 * u, w, leadH, { name: 'Lead photo' });
  const hd = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: X, y: 0, w, size: 1.5, face: s.y.l, color: ak(s, page), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: X, y: 0, w, size: 4.4 * kk, face: s.y.h, color: on(page, t.ink), name: 'Lead headline', lines: 3 }),
    tx(c, paras(k.body).join('\n\n'), { x: X, y: 0, w, size: 1.65, face: s.y.b, color: on(page, t.muted), name: 'Lead text', lines: 10 }),
  ], { y0: 8 * u + leadH + 3 * u, y1: H * 0.56, gap: () => [1.2 * u, 1.6 * u], anchor: 'top' });
  let y = hd.bottom + 3 * u;
  const its = pairs(k.items).slice(0, 3);
  const rowH = (H - 8 * u - y - (its.length - 1) * 3 * u) / Math.max(1, its.length);
  its.forEach(([a, b], i) => {
    hair(c, X, y, w, t.line, 'Story rule', 0.12);
    const th = Math.min(rowH - 4 * u, 22 * u);
    pic(c, k, i + 1, X, y + 2.4 * u, th, th, { name: `Story photo ${i + 1}`, radius: 1 * u });
    story(c, s, a, b, X + th + 3 * u, y + 2.4 * u, w - th - 3 * u, { ink: on(page, t.ink), muted: on(page, t.muted), ts: 2.1, bs: 1.5, maxH: rowH - 9 * u });
    y += rowH + 3 * u;
  });
  end(c, k, 9000);
}

/* 7 — Team update: big title + week, highlights checklist, milestone timeline, spotlight card, coming up. */
export function k6NlUpdate(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 8 * u, w = W - 2 * M;
  tx(c, k.brand ?? '', { x: M, y: M, w: w * 0.6, size: 1.6, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 });
  tx(c, L(k, 'issue'), { x: M + w * 0.5, y: M, w: w * 0.5, size: 1.45, face: s.y.l, color: t.muted, name: 'Issue', align: 'right', lines: 1 });
  const ti = c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: M, y: 0, w: w * 0.8, size: 8 * kk, face: s.y.h, color: t.ink, name: 'Lead headline', lines: 2 }),
    tx(c, paras(k.body)[0] ?? '', { x: M, y: 0, w: w * 0.72, size: 2, face: s.y.b, color: t.muted, name: 'Intro', lines: 5 }),
  ], { y0: M + 6 * u, y1: M + 36 * u, gap: () => [2 * u], anchor: 'top' });
  // bottom-up: stats strip, timeline, then highlights + spotlight fill the rest
  const bh = 14 * u, cy = H - M - 3 * u - bh;
  const ly = cy - 13 * u, ty0 = ly - 10 * u;
  const y1 = ti.bottom + 5 * u, lw = w * 0.55, rw = w - lw - 4 * u, rx = M + lw + 4 * u;
  const sh = ty0 - 5 * u - y1;
  sect(c, s, L(k, 'hl', 'Highlights'), M, y1, lw);
  c.fitStack((kk) => pairs(k.items).slice(0, 4).map(([a, b]) => {
    const D = 3.6 * u;
    const g: Obj[] = [c.circle(M + D / 2, D / 2 + 0.2 * u, D / 2, t.accent, 'Check disc'), c.icon('lucide:check', M + D * 0.2, D * 0.2 + 0.2 * u, D * 0.6, on(t.accent, '#ffffff'), 'Check')];
    const ta = tx(c, a, { x: M + D + 2 * u, y: 0, w: lw - D - 2 * u, size: 2 * kk, face: s.y.h, color: t.ink, name: 'Story title', lines: 2 });
    const tb = tx(c, b, { x: M + D + 2 * u, y: ta.h + 0.6 * u, w: lw - D - 2 * u, size: 1.5 * Math.max(kk, 0.85), face: s.y.b, color: t.muted, name: 'Story text', lines: 4 });
    return [...g, ta, tb];
  }), { y0: y1 + 4.6 * u, y1: y1 + sh, gap: () => 2.4 * u, anchor: 'top' });
  const sc = t.dark ? t.surface : t.bg2;
  c.rect(rx, y1, rw, sh, sc, 'Spotlight card', { radius: 2 * u });
  tx(c, L(k, 'spot', 'Spotlight'), { x: rx + 4 * u, y: y1 + 3.6 * u, w: rw - 8 * u, size: 1.45, face: s.y.l, color: on(sc, ak(s, sc)), name: 'Spotlight label', lines: 1 });
  const PD = Math.min(18 * u, sh * 0.3);
  pic(c, k, 0, rx + 4 * u, y1 + 8 * u, PD, PD, { frame: 'circle', name: 'Spotlight portrait' });
  const nm = tx(c, L(k, 'person'), { x: rx + 4 * u, y: y1 + 9.4 * u + PD, w: rw - 8 * u, size: 2.6, face: s.y.h, color: on(sc, t.ink), name: 'Spotlight name', lines: 2 });
  const rl = tx(c, L(k, 'prole'), { x: rx + 4 * u, y: nm.y + nm.h + 0.4 * u, w: rw - 8 * u, size: 1.4, face: s.y.l, color: on(sc, t.muted), name: 'Spotlight role', lines: 2 });
  if (k.quote) tx(c, `“${k.quote}”`, { x: rx + 4 * u, y: rl.y + rl.h + 2 * u, w: rw - 8 * u, size: 1.9, face: s.y.i, color: on(sc, t.ink), name: 'Spotlight quote', lines: 8, maxH: y1 + sh - rl.y - rl.h - 6 * u });
  // timeline
  sect(c, s, L(k, 'tl', 'Milestones'), M, ty0, w);
  const ms = pairs(k.skills).slice(0, 5);
  c.rect(M, ly, w, 0.5 * u, t.line, 'Timeline track');
  const done = Number(L(k, 'done', '2'));
  const sw = w / Math.max(1, ms.length);
  c.rect(M, ly, sw * (done - 0.5), 0.5 * u, t.accent, 'Timeline progress');
  ms.forEach(([d, e], i) => {
    const cx = M + sw * (i + 0.5);
    const D = 3 * u;
    if (i < done) c.circle(cx, ly + 0.25 * u, D / 2, t.accent, 'Milestone dot');
    else c.path(cx - D / 2, ly + 0.25 * u - D / 2, D, D, ring(D, 0.4 * u), t.accent, 'Milestone ring');
    tx(c, d, { x: cx - sw / 2 + 1 * u, y: ly - 5.4 * u, w: sw - 2 * u, size: 1.55, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Milestone date', align: 'center', lines: 1 });
    tx(c, e, { x: cx - sw / 2 + 1 * u, y: ly + 3 * u, w: sw - 2 * u, size: 1.4, face: s.y.b, color: t.muted, name: 'Milestone', align: 'center', lines: 2 });
  });
  const stats = (k.stats ?? []).slice(0, 3);
  const bw = (w - 6 * u) / Math.max(1, stats.length);
  stats.forEach((sv, i) => {
    const x = M + i * (bw + 3 * u);
    outline(c, x, cy, bw, bh, t.line, 0.14 * u, 'Stat box', 1.4 * u);
    const v = tx(c, sv.v, { x: x + 3 * u, y: cy + 2.4 * u, w: bw - 6 * u, size: 4.2, face: s.y.h, color: ak(s, t.bg, 3), name: 'Stat value', lines: 1 });
    tx(c, sv.l, { x: x + 3 * u, y: v.y + v.h + 0.4 * u, w: bw - 6 * u, size: 1.4, face: s.y.l, color: t.muted, name: 'Stat label', lines: 2 });
  });
  foot(c, s, k, H - M + 1 * u, M, w, t.muted);
  end(c, k, 9000);
}

/* 8 — Bento: rounded tiles of varied size (masthead, lead photo, stat, quote, stories, dates). */
export function k6NlBento(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 6 * u, g = 2.4 * u, w = W - 2 * M, R = 2.6 * u;
  const cw = (w - g) / 2;
  const tiles: Obj[][] = [];
  const tile = (x: number, y: number, ww: number, hh: number, f: string, name: string) => c.rect(x, y, ww, hh, f, name, { radius: R });
  // row 1: masthead tile full width
  const r1 = 22 * u;
  const m0 = c.page.objects.length;
  tile(M, M, w, r1, t.accent, 'Masthead tile');
  const mi = on(t.accent, t.onAccent);
  tx(c, L(k, 'issue'), { x: M + 4 * u, y: M + 3.4 * u, w: w * 0.6, size: 1.45, face: s.y.l, color: mi, name: 'Issue', lines: 1 });
  const mh = tx(c, k.brand ?? '', { x: M + 4 * u, y: 0, w: w - 8 * u, size: 8.5, face: s.y.h, color: mi, name: 'Masthead', lines: 1 });
  mh.y = M + r1 - 3.4 * u - mh.h;
  tiles.push(c.page.objects.slice(m0));
  // row 2: lead photo tile (left, tall) + lead text tile (right)
  const y2 = M + r1 + g, r2 = H * 0.3;
  const m1 = c.page.objects.length;
  pic(c, k, 0, M, y2, cw, r2, { name: 'Lead photo', radius: R });
  tiles.push(c.page.objects.slice(m1));
  const m2 = c.page.objects.length;
  const lf = t.surface;
  tile(M + cw + g, y2, cw, r2, lf, 'Lead tile');
  c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M + cw + g + 4 * u, y: 0, w: cw - 8 * u, size: 1.45, face: s.y.l, color: on(lf, ak(s, lf)), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M + cw + g + 4 * u, y: 0, w: cw - 8 * u, size: 3.8 * kk, face: s.y.h, color: on(lf, t.ink), name: 'Lead headline', lines: 4 }),
    tx(c, paras(k.body)[0] ?? '', { x: M + cw + g + 4 * u, y: 0, w: cw - 8 * u, size: 1.55, face: s.y.b, color: on(lf, t.muted), name: 'Lead text', lines: 9 }),
  ], { y0: y2 + 4 * u, y1: y2 + r2 - 4 * u, gap: () => [1.2 * u, 1.6 * u], anchor: 'top' });
  tiles.push(c.page.objects.slice(m2));
  // row 3: stat tile + quote tile + story tile (3 columns)
  const y3 = y2 + r2 + g, r3 = H * 0.17, c3 = (w - 2 * g) / 3;
  const sv = (k.stats ?? [])[0];
  const m3 = c.page.objects.length;
  const sf = t.ink;
  tile(M, y3, c3, r3, sf, 'Stat tile');
  if (sv) {
    const v = tx(c, sv.v, { x: M + 3.4 * u, y: 0, w: c3 - 6.8 * u, size: 8, face: s.y.h, color: on(sf, t.accent, 3), name: 'Stat value', lines: 1 });
    const l = tx(c, sv.l, { x: M + 3.4 * u, y: 0, w: c3 - 6.8 * u, size: 1.5, face: s.y.l, color: on(sf, '#ffffff'), name: 'Stat label', lines: 3 });
    v.y = y3 + r3 - 3.4 * u - l.h - 0.8 * u - v.h; l.y = v.y + v.h + 0.8 * u;
  }
  tiles.push(c.page.objects.slice(m3));
  const m4 = c.page.objects.length;
  const qf = t.dark ? t.surface : t.accent2;
  tile(M + c3 + g, y3, c3 * 2 + g, r3, qf, 'Quote tile');
  c.path(M + c3 + g + 3.4 * u, y3 + 3.4 * u, 6 * u, 5 * u, `M0 ${n1(5 * u)}V${n1(2.4 * u)}Q0 0 ${n1(2.6 * u)} 0V${n1(1.2 * u)}Q${n1(1.3 * u)} ${n1(1.2 * u)} ${n1(1.3 * u)} ${n1(2.4 * u)}H${n1(2.6 * u)}V${n1(5 * u)}ZM${n1(3.4 * u)} ${n1(5 * u)}V${n1(2.4 * u)}Q${n1(3.4 * u)} 0 ${n1(6 * u)} 0V${n1(1.2 * u)}Q${n1(4.7 * u)} ${n1(1.2 * u)} ${n1(4.7 * u)} ${n1(2.4 * u)}H${n1(6 * u)}V${n1(5 * u)}Z`, on(qf, t.ink), 'Quote mark');
  const q = tx(c, k.quote ?? '', { x: M + c3 + g + 3.4 * u, y: y3 + 10 * u, w: c3 * 2 + g - 6.8 * u, size: 2.6, face: s.y.i, color: on(qf, t.ink), name: 'Pull quote', lines: 4, maxH: r3 - 16 * u });
  tx(c, k.author ?? '', { x: M + c3 + g + 3.4 * u, y: q.y + q.h + 1 * u, w: c3 * 2, size: 1.4, face: s.y.l, color: on(qf, t.ink), name: 'Quote author', lines: 1 });
  tiles.push(c.page.objects.slice(m4));
  // row 4: stories (3) + dates tile
  const y4 = y3 + r3 + g, r4 = H - M - y4;
  const its = pairs(k.items).slice(0, 2);
  its.forEach(([a, b], i) => {
    const m5 = c.page.objects.length;
    const x = M + i * (c3 + g);
    tile(x, y4, c3, r4, t.surface, 'Story tile');
    story(c, s, a, b, x + 3.4 * u, y4 + 3.4 * u, c3 - 6.8 * u, { ink: on(t.surface, t.ink), muted: on(t.surface, t.muted), ts: 2.1, bs: 1.45, maxH: r4 - 14 * u });
    tiles.push(c.page.objects.slice(m5));
  });
  const m6 = c.page.objects.length;
  const df = t.dark ? t.bg2 : t.bg2;
  const dx = M + 2 * (c3 + g);
  tile(dx, y4, c3, r4, df, 'Dates tile');
  tx(c, L(k, 'events', 'Coming up'), { x: dx + 3.4 * u, y: y4 + 3.4 * u, w: c3 - 6.8 * u, size: 1.45, face: s.y.l, color: on(df, ak(s, df)), name: 'Dates heading', lines: 1 });
  c.fitStack((kk) => pairs(k.skills).slice(0, 3).map(([d, e]) => {
    const a = tx(c, d, { x: dx + 3.4 * u, y: 0, w: c3 - 6.8 * u, size: 2 * kk, face: s.y.h, color: on(df, t.ink), name: 'Event date', lines: 1 });
    return [a, tx(c, e, { x: dx + 3.4 * u, y: a.h + 0.4 * u, w: c3 - 6.8 * u, size: 1.4, face: s.y.b, color: on(df, t.muted), name: 'Event', lines: 2 })];
  }), { y0: y4 + 8 * u, y1: y4 + r4 - 3.4 * u, gap: () => 1.6 * u, anchor: 'top' });
  tiles.push(c.page.objects.slice(m6));
  tiles.forEach((objs, i) => an(objs, E(i === 1 ? 'zoom-out' : 'rise', 150 + i * 280, 650)));
  end(c, k, 9000);
}

/* 9 — Bold: giant condensed masthead, thick rules, ticker band, boxed stories with hard shadows. */
export function k6NlBold(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 6 * u, w = W - 2 * M, ink = t.ink;
  const mh = tx(c, k.brand ?? '', { x: M, y: M, w, size: 22, face: s.y.h, color: ink, name: 'Masthead', align: 'center', lines: 1 });
  c.rect(M, mh.y + mh.h + 1 * u, w, 1.2 * u, ink, 'Thick rule');
  const iy = mh.y + mh.h + 3.4 * u;
  tx(c, L(k, 'issue'), { x: M, y: iy, w: w / 2, size: 1.5, face: s.y.l, color: ink, name: 'Issue', lines: 1 });
  tx(c, L(k, 'date'), { x: M + w / 2, y: iy, w: w / 2, size: 1.5, face: s.y.l, color: ink, name: 'Date line', align: 'right', lines: 1 });
  // ticker band (tilted)
  const by = iy + 5.4 * u, bh = 7 * u;
  c.rect(-4 * u, by, W + 8 * u, bh, t.accent, 'Ticker band', { rot: -2 });
  const words = (L(k, 'ticker', 'News · Updates · Events · People')).toUpperCase();
  const tk = tx(c, `${words}  ·  ${words}`, { x: 0, y: by + 1.4 * u, w: W, size: 2.4, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Ticker', align: 'center', lines: 1, extra: { rot: -2 } });
  c.overlapOk.add(tk.id);
  const ly = by + bh + 6 * u;
  const lw = w * 0.56;
  c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w: lw, size: 1.6, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: lw, size: 6.4 * kk, face: s.y.h, color: ink, name: 'Lead headline', lines: 4 }),
    tx(c, paras(k.body).join('\n\n'), { x: M, y: 0, w: lw, size: 1.7, face: s.y.b, color: t.muted, name: 'Lead text', lines: 14 }),
  ], { y0: ly, y1: ly + 56 * u, gap: () => [1.2 * u, 2 * u], anchor: 'top' });
  const px = M + lw + 4 * u, pw = w - lw - 4 * u, ph = 42 * u;
  c.rect(px + 1.4 * u, ly + 1.4 * u, pw, ph, ink, 'Photo shadow');
  pic(c, k, 0, px, ly, pw, ph, { name: 'Lead photo', stroke: { c: ink, w: Math.max(3, 0.3 * u) } });
  const sv = (k.stats ?? [])[0];
  if (sv) {
    const sy = ly + ph + 4 * u;
    const v = tx(c, sv.v, { x: px, y: sy, w: pw, size: 8, face: s.y.h, color: ak(s, t.bg, 3), name: 'Stat value', lines: 1 });
    tx(c, sv.l, { x: px, y: v.y + v.h, w: pw, size: 1.5, face: s.y.l, color: ink, name: 'Stat label', lines: 2 });
  }
  const cy = ly + 61 * u, its = pairs(k.items).slice(0, 3), cw = (w - 6 * u) / 3;
  const ch = H - M - cy - 1.4 * u;
  its.forEach(([a, b], i) => {
    const x = M + i * (cw + 3 * u);
    const f = i === 1 ? (t.dark ? mix(t.accent2, '#000000', 0.4) : t.accent2) : (t.dark ? t.surface : '#ffffff');
    c.rect(x + 1.2 * u, cy + 1.2 * u, cw, ch, ink, 'Box shadow');
    c.rect(x, cy, cw, ch, f, 'Story box', { stroke: { c: ink, w: Math.max(3, 0.28 * u) } });
    const nn = tx(c, `0${i + 1}`, { x: x + 3 * u, y: cy + 2.4 * u, w: cw - 6 * u, size: 4, face: s.y.h, color: on(f, ink), name: 'Story number', lines: 1 });
    story(c, s, a, b, x + 3 * u, nn.y + nn.h + 1 * u, cw - 6 * u, { ink: on(f, ink), muted: on(f, t.muted), ts: 2, bs: 1.45, maxH: ch - nn.h - 12 * u });
  });
  end(c, k, 9000);
}

/* 10 — Glow: dark gradient mesh, glass cards, rounded photo, read-online button (screen newsletter). */
export function k6NlGlow(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const mm = mesh(c, [t.accent, t.accent2, mix(t.accent2, '#ffffff', 0.2)], [[0.1, 0.05, 0.5], [0.95, 0.35, 0.45], [0.2, 0.9, 0.5]]);
  for (const o of mm) o.opacity = t.dark ? 0.45 : 0.6;
  an(mm, E('fade', 0, 1200));
  const M = 7 * u, w = W - 2 * M;
  const glass = withAlpha(t.dark ? mix(t.bg, '#000000', 0.2) : '#ffffff', t.dark ? 0.72 : 0.7);
  const gb = t.dark ? mix(t.bg, '#000000', 0.15) : mix(t.bg, '#ffffff', 0.7);
  const ink = on(gb, t.ink), mut = on(gb, t.muted);
  const hdr = c.page.objects.length;
  const sp = c.path(M, M, 5 * u, 5 * u, spark(5 * u, 0.18), t.accent, 'Spark mark');
  void sp;
  const mh = tx(c, k.brand ?? '', { x: M + 6.4 * u, y: M, w: w * 0.6, size: 3.6, face: s.y.h, color: t.ink, name: 'Masthead', lines: 1 });
  mh.y = M + (5 * u - mh.h) / 2;
  tx(c, L(k, 'issue'), { x: M + w * 0.5, y: M + 1.4 * u, w: w * 0.5, size: 1.45, face: s.y.l, color: t.muted, name: 'Issue', align: 'right', lines: 1 });
  an(c.page.objects.slice(hdr), E('fade', 200, 600));
  const hy = M + 12 * u;
  const hs = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w, size: 1.6, face: s.y.l, color: t.dark ? t.ink : push(t.accent, t.bg, 4.5), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: w * 0.92, size: 7.2 * kk, face: s.y.h, color: t.ink, name: 'Lead headline', lines: 3 }),
  ], { y0: hy, y1: hy + 30 * u, gap: () => [1.4 * u], anchor: 'top' });
  an(named(c, 'Kicker'), E('fade', 400, 500));
  an(named(c, 'Lead headline'), E(s.anim ? 'words-rise' : 'rise', 600, 1200));
  const py = hs.bottom + 4 * u, ph = H * 0.22;
  const p = pic(c, k, 0, M, py, w, ph, { name: 'Lead photo', radius: 3 * u });
  an(p, E('zoom-out', 1200, 800));
  const cy = py + ph + 3 * u;
  const leadCard = c.rect(M, cy, w, 10, glass, 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.35), w: Math.max(2, 0.12 * u) } });
  const lt = tx(c, paras(k.body).join('\n\n'), { x: M + 4 * u, y: cy + 4 * u, w: w - 8 * u, size: 1.7, face: s.y.b, color: ink, name: 'Lead text', lines: 6 });
  leadCard.h = Math.round(lt.h + 8 * u);
  an([leadCard, lt], E('rise', 1500, 700));
  const sy = cy + leadCard.h + 3 * u;
  const its = pairs(k.items).slice(0, 3), sw = (w - 6 * u) / 3;
  const btnY = H - M - 9 * u;
  const sh = btnY - sy - 4 * u;
  its.forEach(([a, b], i) => {
    const x = M + i * (sw + 3 * u);
    const m0 = c.page.objects.length;
    c.rect(x, sy, sw, sh, glass, 'Glass card', { radius: 2.4 * u, stroke: { c: withAlpha('#ffffff', 0.3), w: Math.max(2, 0.12 * u) } });
    c.rect(x + 3 * u, sy + 3 * u, 6 * u, 0.6 * u, t.accent, 'Card accent', { radius: 0.3 * u });
    story(c, s, a, b, x + 3 * u, sy + 5.4 * u, sw - 6 * u, { ink, muted: mut, ts: 2.1, bs: 1.45, maxH: sh - 16 * u });
    an(c.page.objects.slice(m0), E('rise', 1900 + i * 250, 600));
  });
  const b = btn(c, s, k.cta ?? 'Read online', M, btnY, { size: 2.2, bg: t.accent, delay: 2700 });
  void b;
  tx(c, [k.web, k.email].filter(Boolean).join('  ·  '), { x: M + w * 0.4, y: btnY + 2.2 * u, w: w * 0.6, size: 1.4, face: s.y.b, color: t.muted, name: 'Footer contacts', align: 'right', lines: 1 });
  end(c, k, 9000);
}

void [NONE, tag];
