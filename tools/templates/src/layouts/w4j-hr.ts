/**
 * W4-J HR & internal comms layouts: welcome new hire, employee of the month, policy notice, memo, office closure,
 * work anniversary, org-chart team announcement, all-hands invite. Adaptive social sizes + A4 notices.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { K, L, T, accOn, brandRow, confetti, fx, hf, lab, laurelD, mix, on, parts, pill, pp, portrait, readable, ring, rr, soft, stk, th, vc, withAlpha, arcsD, burst, dotsD, quarter, iconRows, details, plusGrid } from './w4j-kit.ts';

/** Welcome a new hire: portrait ring with confetti, name, role and three intro facts. */
export function j4Welcome(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(lin(165, t.bg, mix(t.bg, p.accent2, 0.22)));
  c.path(0, 0, 30 * u, 30 * u, quarter(30 * u, 'tl'), withAlpha(p.accent, 0.16), 'Deco corner');
  c.path(c.W - 22 * u, c.H - 22 * u, 22 * u, 22 * u, quarter(22 * u, 'br'), withAlpha(p.accent2, 0.5), 'Deco corner');
  const R = (F.tall ? 17 : F.port ? 14 : 12) * u, cx = c.W / 2, cy = F.M + 9 * u + R;
  confetti(c, { x: cx - R * 2.2, y: cy - R * 1.2, w: R * 4.4, h: R * 2.4 }, [p.accent, p.accent2, mix(p.accent, '#ffffff', 0.4)], 22, 1.5);
  L(c, lab(k, 'top', 'Welcome to the team'), F.M, F.M, c.W - 2 * F.M, 2.8 * u, t.acc, 'Kicker', 'center');
  c.path(cx - R - 1.6 * u, cy - R - 1.6 * u, 2 * R + 3.2 * u, 2 * R + 3.2 * u, ring(2 * R + 3.2 * u, 0.8 * u), p.accent, 'Portrait ring');
  portrait(c, cx - R, cy - R, 2 * R, 2 * R, 'circle');
  const hi = pill(c, lab(k, 'badge', 'New'), { x: cx + R * 0.62, y: cy + R * 0.55, size: 2.4 * u, bg: p.accent, color: p.onAccent, name: 'New badge' });
  void hi;
  const facts = (k.items ?? []).map(parts);
  const footY = c.H - F.M - 4 * u;
  stk(c, F.M, c.W - 2 * F.M, cy + R + 4 * u, footY - 3 * u, [
    { s: k.name, size: (F.tall ? 8.5 : 7) * u, role: 'head', color: t.ink, name: 'New hire name', lines: 2, face: hf(k) },
    { s: k.role, size: 3.2 * u, color: t.muted, name: 'New hire role', lines: 2 },
  ], {
    anchor: 'middle', align: 'center', gap: 1.4 * u,
    extra: (s) => {
      if (!facts.length) return [];
      const g: Obj[] = [];
      const n = facts.length, gw = (c.W - 2 * F.M) / n;
      facts.forEach((f, i) => {
        const x = F.M + i * gw;
        g.push(c.circle(x + gw / 2, 3.2 * u, 3.2 * u, '#ffffff', 'Fact icon bg', { shadow: soft(c, 0.1, 0.4, 1.2) }));
        g.push(c.icon(f[0] || 'lucide:star', x + gw / 2 - 1.7 * u, 1.5 * u, 3.4 * u, accOn(c, '#ffffff', 3.2), 'Fact icon'));
        g.push(c.text(f[1], { x: x + 1 * u, y: 7.6 * u, w: gw - 2 * u, size: Math.max(2.5 * u * s, c.minFont), name: 'Fact', color: t.ink, align: 'center', maxLines: 3 }));
      });
      return [g];
    },
  });
  brandRow(c, k, F.M, footY, 4 * u, t.ink, p.accent);
  if (k.web || k.handle) vc(T(c, k.handle ?? k.web, c.W / 2, 0, c.W / 2 - F.M, 2.4 * u, t.ink, 'Handle', { align: 'right', maxLines: 1 }), footY + 2 * u);
}

/** Employee of the month: laurel + medal around a portrait, month label, citation. */
export function j4Eotm(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(t.bg);
  const gold = p.dark ? p.accent : mix(p.accent, '#c9a227', 0.5);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 5 * u, 0.25 * u), withAlpha(gold, 0.12), 'Deco dots');
  c.path(c.W - 40 * u, -12 * u, 52 * u, 52 * u, arcsD(52 * u, 5, 0.3 * u), withAlpha(gold, 0.3), 'Deco arcs', { rot: 90 });
  L(c, lab(k, 'top', 'Employee of the month'), F.M, F.M, c.W - 2 * F.M, 2.8 * u, readable(gold, t.bg, 4.7), 'Kicker', 'center');
  const R = (F.tall ? 15 : F.port ? 13 : 11) * u, cx = c.W / 2, cy = F.M + 10 * u + R * 1.15;
  const lw = R * 1.1, lh = R * 2.6;
  c.path(cx - R - lw * 0.9, cy - lh / 2, lw, lh, laurelD(lw, lh), gold, 'Laurel left');
  c.path(cx + R - lw * 0.1, cy - lh / 2, lw, lh, laurelD(lw, lh, true), gold, 'Laurel right');
  c.path(cx - R - 1.2 * u, cy - R - 1.2 * u, 2 * R + 2.4 * u, 2 * R + 2.4 * u, ring(2 * R + 2.4 * u, 0.7 * u), gold, 'Portrait ring');
  portrait(c, cx - R, cy - R, 2 * R, 2 * R, 'circle');
  const mr = 4.6 * u, my = cy + R - 1 * u;
  c.path(cx - mr * 0.9, my, mr * 0.7, mr * 1.6, pp([[0, 0], [mr * 0.7, 0], [mr * 0.7, mr * 1.6], [mr * 0.35, mr * 1.25], [0, mr * 1.6]]), mix(p.accent2, '#000000', 0.1), 'Medal ribbon');
  c.path(cx + mr * 0.2, my, mr * 0.7, mr * 1.6, pp([[0, 0], [mr * 0.7, 0], [mr * 0.7, mr * 1.6], [mr * 0.35, mr * 1.25], [0, mr * 1.6]]), mix(p.accent2, '#000000', 0.25), 'Medal ribbon');
  c.path(cx - mr, my - mr * 0.4, 2 * mr, 2 * mr, burst(2 * mr, 2 * mr, 14, 0.86), gold, 'Medal');
  c.icon('lucide:star', cx - mr * 0.5, my - mr * 0.4 + mr * 0.5, mr, on(gold), 'Medal star');
  const footY = c.H - F.M - 4 * u;
  stk(c, F.M, c.W - 2 * F.M, my + mr * 2 + 2 * u, footY - 3 * u, [
    { s: lab(k, 'month', ''), size: 2.6 * u, role: 'label', color: t.muted, name: 'Month' },
    { s: k.name, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Employee name', lines: 2, face: hf(k) },
    { s: k.role, size: 3 * u, color: readable(gold, t.bg, 4.7), name: 'Employee role', lines: 1 },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Citation', lines: 4 },
  ], { anchor: 'middle', align: 'center', gap: 1.4 * u });
  if (k.brand) L(c, k.brand, F.M, footY + 1 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Brand', 'center');
}

/** Policy notice document (A4 or social): band header, effective-date box, numbered sections, sign-off. */
export function j4Policy(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, doc = c.H / c.W > 1.3 && c.W > 2000;
  const M = (doc ? 8 : 6.5) * u;
  c.bg('#ffffff');
  const band = p.dark ? p.bg : mix(p.ink, p.accent, 0.35), bi = on(band);
  const bandH = (doc ? 24 : 26) * u;
  c.rect(0, 0, c.W, bandH, band, 'Header band');
  c.path(c.W - bandH * 1.4, 0, bandH * 1.4, bandH, plusGrid(bandH * 1.4, bandH, 3.4 * u, 0.6 * u, 0.12 * u), withAlpha(bi, 0.22), 'Header pattern');
  const ib = 9 * u;
  c.rect(M, bandH / 2 - ib / 2, ib, ib, p.accent, 'Notice icon bg', { radius: 2 * u });
  c.icon(k.icon ?? 'lucide:file-text', M + ib * 0.22, bandH / 2 - ib * 0.28, ib * 0.56, p.onAccent, 'Notice icon');
  stk(c, M + ib + 3 * u, c.W - 2 * M - ib - 3 * u, 3 * u, bandH - 3 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: mix(bi, band, 0.08), name: 'Kicker' },
    { s: k.head, size: 6 * u, role: 'head', color: bi, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'middle', gap: 1 * u });
  let y = bandH + 4.5 * u;
  const ink = '#16181d', muted = '#4b5058', acc = readable(p.accent, '#ffffff', 4.7);
  if (k.date) {
    const bx = c.rect(M, y, c.W - 2 * M, 7.5 * u, mix(p.accent, '#ffffff', 0.9), 'Effective date box', { radius: 1.6 * u });
    c.icon('lucide:calendar-check', M + 2.4 * u, y + 2 * u, 3.5 * u, acc, 'Date icon');
    const dt = T(c, `${lab(k, 'dateLabel', 'Effective')}: ${k.date}`, M + 7.5 * u, 0, c.W - 2 * M - 10 * u, 3 * u, ink, 'Effective date', { role: 'head', maxLines: 1 });
    vc(dt, y + 3.75 * u); void bx;
    y += 11 * u;
  }
  if (k.sub) { const s = T(c, k.sub, M, y, c.W - 2 * M, 3.1 * u, muted, 'Intro', { maxLines: 4 }); y = s.y + s.h + 3.5 * u; }
  const secs = (k.items ?? []).map(parts);
  const footH = 14 * u;
  const avail = c.H - footH - y;
  stk(c, M, c.W - 2 * M, y, y + avail, [], {
    anchor: 'top', gap: (doc ? 3.4 : 2.2) * u,
    extra: (s) => secs.map((sec, i) => {
      const nb = 5 * u;
      const g: Obj[] = [c.rect(M, 0, nb, nb, mix(p.accent, '#ffffff', 0.85), 'Section number bg', { radius: nb / 2 })];
      g.push(vc(c.text(String(i + 1), { x: M, y: 0, w: nb, size: 2.6 * u, role: 'head', name: 'Section number', color: acc, align: 'center', maxLines: 1 }), nb / 2));
      const h = c.text(sec[0], { x: M + nb + 2.5 * u, y: 0.4 * u, w: c.W - 2 * M - nb - 2.5 * u, size: Math.max(3.4 * u * s, c.minFont), role: 'head', name: 'Section title', color: ink, maxLines: 2 });
      g.push(h);
      if (sec[1]) g.push(c.text(sec[1], { x: M + nb + 2.5 * u, y: h.y + h.h + 0.8 * u, w: c.W - 2 * M - nb - 2.5 * u, size: Math.max(2.8 * u * s, c.minFont), name: 'Section text', color: muted, maxLines: 5 }));
      return g;
    }),
  });
  const fy = c.H - footH + 3 * u;
  c.rect(M, fy - 1.6 * u, c.W - 2 * M, 0.15 * u, '#d4d6db', 'Footer rule');
  brandRow(c, k, M, fy + 1 * u, 4 * u, ink, band);
  const ct = [k.name && `${lab(k, 'contactLabel', 'Questions')}: ${k.name}`, k.email].filter(Boolean).join(' · ');
  if (ct) vc(T(c, ct, c.W * 0.45, 0, c.W * 0.55 - M, 2.4 * u, muted, 'Contact', { align: 'right', maxLines: 2 }), fy + 3 * u);
}

/** Internal memo: MEMO header, TO/FROM/DATE/RE grid, body and action checklist. */
export function j4Memo(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 9 * u, ink = '#16181d', muted = '#4b5058';
  c.bg('#ffffff');
  const acc = readable(p.accent, '#ffffff', 4.7);
  c.rect(0, 0, 2.2 * u, c.H, p.accent, 'Edge bar');
  c.rect(2.2 * u, 0, 0.6 * u, c.H, p.accent2, 'Edge bar 2');
  brandRow(c, k, M, M, 4.6 * u, ink, p.dark ? p.bg : p.accent);
  const mt = T(c, lab(k, 'memo', 'Memo'), M, M + 9 * u, c.W - 2 * M, 16 * u, ink, 'Memo title', { role: 'head', maxLines: 1, upper: true, ...(hf(k) ? { face: hf(k) } : {}) });
  let y = mt.y + mt.h + 3 * u;
  const fields: [string, string | undefined][] = [[lab(k, 'toLabel', 'To'), lab(k, 'to')], [lab(k, 'fromLabel', 'From'), lab(k, 'from')], [lab(k, 'dateLabel', 'Date'), k.date], [lab(k, 'reLabel', 'Subject'), k.head]];
  for (const [a, b] of fields) {
    if (!b) continue;
    L(c, a, M, y + 0.4 * u, 22 * u, 2.6 * u, acc, 'Field label');
    const v = T(c, b, M + 24 * u, y, c.W - 2 * M - 24 * u, 3.2 * u, ink, 'Field value', { role: a === lab(k, 'reLabel', 'Subject') ? 'head' : 'body', maxLines: 2 });
    y = v.y + v.h + 2 * u;
  }
  c.rect(M, y + 1 * u, c.W - 2 * M, 0.5 * u, ink, 'Memo rule');
  y += 5 * u;
  const actions = (k.items ?? []);
  const sign = k.name ? 14 * u : 0;
  stk(c, M, c.W - 2 * M, y, c.H - M - sign, [
    { s: k.body, size: 3.1 * u, color: ink, name: 'Memo body', lineH: 1.6 },
    actions.length > 0 && { s: lab(k, 'actionsLabel', 'Action items'), size: 2.6 * u, role: 'label', color: acc, name: 'Section label' },
  ], {
    anchor: 'top', gap: 3 * u,
    extra: (s) => {
      if (!actions.length) return [];
      const g: Obj[] = [];
      let yy = 0;
      for (const a of actions) {
        const tt = c.text(a, { x: M + 6 * u, y: yy, w: c.W - 2 * M - 6 * u, size: Math.max(3 * u * s, c.minFont), name: 'Action item', color: ink, maxLines: 2 });
        g.push(c.rect(M, yy + 0.4 * u, 3.4 * u, 3.4 * u, '#ffffff', 'Checkbox', { radius: 0.6 * u, stroke: { c: acc, w: 0.35 * u } }), tt);
        yy = tt.y + tt.h + 1.8 * u;
      }
      return [g];
    },
  });
  if (k.name) {
    const sy = c.H - M - 10 * u;
    c.rect(M, sy, 40 * u, 0.2 * u, muted, 'Signature line');
    T(c, k.name, M, sy + 1.5 * u, 60 * u, 3 * u, ink, 'Signer name', { role: 'head', maxLines: 1 });
    if (k.role) T(c, k.role, M, sy + 5.6 * u, 60 * u, 2.5 * u, muted, 'Signer role', { maxLines: 1 });
  }
}

/** Office closure / holiday hours: month grid with highlighted closed days. */
export function j4Closure(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  const doc = c.W > 2000;
  c.bg(t.bg);
  c.circle(c.W, 0, 30 * u, withAlpha(p.accent2, 0.35), 'Deco disc');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.34 : doc ? 0.3 : 0.36), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'top', gap: 1.6 * u });
  const closed = new Set(lab(k, 'closed').split(',').map((x) => Number(x.trim())).filter(Boolean));
  const start = Number(lab(k, 'start', '0')), days = Number(lab(k, 'days', '31'));
  const footH = (k.note ? 12 : 7) * u;
  const gy = head.bottom + 4 * u, gh = c.H - F.M - footH - gy;
  const cardW = Math.min(c.W - 2 * F.M, gh * 1.15), cardX = (c.W - cardW) / 2;
  const card = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#ffffff';
  c.rect(cardX, gy, cardW, gh, card, 'Calendar card', { radius: 2.4 * u, shadow: soft(c, 0.1, 0.8, 2.4) });
  const ci = on(card) === '#ffffff' ? '#ffffff' : '#16181d', cm = on(card) === '#ffffff' ? '#d1d5db' : '#4b5058';
  const mh = 8 * u;
  c.rect(cardX, gy, cardW, mh, p.accent, 'Calendar header', { radius: 2.4 * u });
  c.rect(cardX, gy + mh - 2.4 * u, cardW, 2.4 * u, p.accent, 'Calendar header base');
  vc(T(c, lab(k, 'month', 'December'), cardX, 0, cardW, 3.4 * u, p.onAccent, 'Month', { role: 'head', align: 'center', maxLines: 1 }), gy + mh / 2);
  const pad = 2 * u, cw = (cardW - 2 * pad) / 7;
  const rowsN = Math.ceil((start + days) / 7);
  const ch = (gh - mh - 2 * pad - 4 * u) / rowsN;
  'MTWTFSS'.split('').forEach((d, i) => L(c, d, cardX + pad + i * cw, gy + mh + 1.2 * u, cw, 2.2 * u, cm, 'Weekday', 'center'));
  const s = Math.min(cw, ch) * 0.8;
  for (let d = 1; d <= days; d++) {
    const i = start + d - 1, x = cardX + pad + (i % 7) * cw, y = gy + mh + 4 * u + Math.floor(i / 7) * ch;
    const off = closed.has(d);
    if (off) c.rect(x + (cw - s) / 2, y + (ch - s) / 2, s, s, p.accent, 'Closed day', { radius: s * 0.3 });
    vc(T(c, String(d), x, 0, cw, Math.max(Math.min(2.6 * u, s * 0.42), c.minFont), off ? p.onAccent : ci, off ? 'Closed date' : 'Date', { align: 'center', maxLines: 1, role: off ? 'head' : 'body' }), y + ch / 2);
  }
  const fy = c.H - F.M - footH + 2 * u;
  c.rect(F.M, fy + 0.4 * u, 2.6 * u, 2.6 * u, p.accent, 'Legend swatch', { radius: 0.6 * u });
  T(c, lab(k, 'legend', 'Office closed'), F.M + 4 * u, fy, c.W * 0.4, 2.6 * u, t.ink, 'Legend', { maxLines: 1 });
  if (k.note) T(c, k.note, F.M, fy + 4.5 * u, c.W - 2 * F.M, 2.5 * u, t.muted, 'Note', { maxLines: 2 });
  if (k.web) T(c, k.web, c.W * 0.5, fy, c.W * 0.5 - F.M, 2.4 * u, t.muted, 'Website', { align: 'right', maxLines: 1 });
}

/** Work anniversary: big number inside rings, years label, name and thanks. */
export function j4Milestone(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'brand') as 'brand'));
  c.bg(t.bg);
  const R = (F.tall ? 24 : F.port ? 21 : 18) * u, cx = c.W / 2, cy = F.M + 8 * u + R;
  for (let i = 3; i >= 1; i--) c.path(cx - R * (0.7 + i * 0.18), cy - R * (0.7 + i * 0.18), 2 * R * (0.7 + i * 0.18), 2 * R * (0.7 + i * 0.18), ring(2 * R * (0.7 + i * 0.18), 0.3 * u), withAlpha(t.ink, 0.1 + 0.08 * (3 - i)), 'Deco ring');
  c.circle(cx, cy, R * 0.82, t.dark ? withAlpha('#ffffff', 0.1) : withAlpha('#000000', 0.06), 'Number disc');
  confetti(c, { x: F.M, y: F.M, w: c.W - 2 * F.M, h: cy + R - F.M }, [t.accFill, withAlpha(t.ink, 0.5), c.pal.accent2], 18, 1.4);
  L(c, lab(k, 'top', 'Work anniversary'), F.M, F.M, c.W - 2 * F.M, 2.8 * u, t.ink, 'Kicker', 'center');
  const num = c.text(lab(k, 'num', '5'), { x: cx - R, y: 0, w: 2 * R, size: R * 0.95, role: 'head', name: 'Milestone number', color: t.ink, align: 'center', maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
  const yl = c.text(lab(k, 'unit', 'years'), { x: cx - R, y: 0, w: 2 * R, size: Math.max(3 * u, c.minFont), role: 'label', name: 'Milestone unit', color: t.ink, align: 'center', maxLines: 1 });
  const hh = num.h + yl.h;
  num.y = cy - hh / 2; yl.y = num.y + num.h;
  const footY = c.H - F.M - 4 * u;
  stk(c, F.M, c.W - 2 * F.M, cy + R + 4 * u, footY - 2 * u, [
    { s: k.head, size: 3 * u, color: t.muted, name: 'Headline', lines: 2 },
    { s: k.name, size: (F.tall ? 8 : 6.6) * u, role: 'head', color: t.ink, name: 'Employee name', lines: 2 },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Message', lines: 4 },
  ], { anchor: 'middle', align: 'center', gap: 1.4 * u });
  if (k.brand) L(c, k.brand, F.M, footY + 1 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Brand', 'center');
}

/** Team announcement with a small org chart (lead + reports). */
export function j4OrgChart(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 4.5 * u, 0.26 * u), withAlpha(t.ink, 0.09), 'Deco dots');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.34 : 0.38), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9.5 : 7.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'top', gap: 1.6 * u });
  const ppl = (k.items ?? []).map(parts);
  const lead = ppl[0], reps = ppl.slice(1, 5);
  if (!lead) return;
  const footY = c.H - F.M - 4 * u;
  const top = head.bottom + 4 * u, avail = footY - 4 * u - top;
  const boxH = Math.min(avail * 0.36, 18 * u), gapV = Math.min(avail - 2 * boxH, 12 * u);
  const y1 = top + (avail - (2 * boxH + gapV)) / 2, y2 = y1 + boxH + gapV;
  const card = t.dark ? mix(t.bg, '#ffffff', 0.08) : '#ffffff', ci = on(card) === '#ffffff' ? '#ffffff' : '#16181d', cm = on(card) === '#ffffff' ? '#d1d5db' : '#4b5058';
  const node = (x: number, y: number, w: number, r: string[], main: boolean) => {
    c.rect(x, y, w, boxH, main ? p.accent : card, main ? 'Lead card' : 'Member card', { radius: 2 * u, shadow: soft(c, 0.1, 0.5, 1.6) });
    const ar = Math.min(boxH * 0.24, w * 0.16);
    const ink = main ? p.onAccent : ci, mut = main ? mix(p.onAccent, p.accent, 0.12) : cm;
    c.circle(x + w / 2, y + boxH * 0.3, ar, main ? withAlpha(p.onAccent, 0.2) : withAlpha(p.accent, 0.15), 'Avatar');
    vc(c.text(r[0]!.split(' ').map((s) => s[0]).join('').slice(0, 2), { x: x + w / 2 - ar, y: 0, w: 2 * ar, size: Math.max(ar * 0.8, c.minFont), role: 'head', name: 'Avatar initials', color: main ? p.onAccent : accOn(c, card, 4.7), align: 'center', maxLines: 1 }), y + boxH * 0.3);
    const a = c.text(r[0], { x: x + 1 * u, y: y + boxH * 0.3 + ar + 1 * u, w: w - 2 * u, size: Math.max(2.8 * u, c.minFont), role: 'head', name: 'Member name', color: ink, align: 'center', maxLines: 1 });
    if (r[1]) c.text(r[1], { x: x + 1 * u, y: a.y + a.h + 0.3 * u, w: w - 2 * u, size: Math.max(2.2 * u, c.minFont), name: 'Member role', color: mut, align: 'center', maxLines: 2 });
  };
  const lw = Math.min(c.W * 0.4, 40 * u);
  const n = reps.length, gap = 2 * u, rw = (c.W - 2 * F.M - gap * (n - 1)) / Math.max(1, n);
  const lineCol = withAlpha(t.ink, 0.35), lt0 = 0.35 * u;
  c.rect(c.W / 2 - lt0 / 2, y1 + boxH, lt0, gapV / 2, lineCol, 'Chart line');
  if (n > 1) c.rect(F.M + rw / 2, y1 + boxH + gapV / 2 - lt0 / 2, (n - 1) * (rw + gap), lt0, lineCol, 'Chart line');
  reps.forEach((_, i) => c.rect(F.M + i * (rw + gap) + rw / 2 - lt0 / 2, y1 + boxH + gapV / 2, lt0, gapV / 2, lineCol, 'Chart line'));
  node(c.W / 2 - lw / 2, y1, lw, lead, true);
  reps.forEach((r, i) => node(F.M + i * (rw + gap), y2, rw, r, false));
  if (k.web) L(c, k.web, F.M, footY + 1 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Website', 'center');
}

/** All-hands / town hall invite: date block + agenda timeline + join details. */
export function j4Townhall(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(lin(150, t.bg, mix(t.bg, p.accent, 0.18)));
  c.path(c.W - 50 * u, c.H - 50 * u, 60 * u, 60 * u, arcsD(60 * u, 6, 0.3 * u), withAlpha(t.ink, 0.12), 'Deco arcs');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.36 : 0.4), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u, extra: () => [K.chips(c, details(k, 3).map((d) => d.text), { x: F.M, y: 0, maxW: c.W - 2 * F.M, size: Math.max(2.4 * u, c.minFont), bg: p.accent, color: p.onAccent })] });
  const ag = (k.items ?? []).map(parts);
  const footY = c.H - F.M - 4 * u;
  const top = head.bottom + 4 * u, avail = footY - 4 * u - top;
  const rh = Math.min(avail / Math.max(1, ag.length), (F.tall ? 14 : 11) * u);
  const off = (avail - rh * ag.length) / 2;
  const lx = F.M + 18 * u;
  c.rect(lx - 0.15 * u, top + off + rh * 0.3, 0.3 * u, rh * (ag.length - 1), withAlpha(t.ink, 0.3), 'Timeline line');
  ag.forEach((a, i) => {
    const y = top + off + i * rh, cy = y + rh * 0.3;
    c.circle(lx, cy, 1.3 * u, i === 0 ? p.accent : t.bg, 'Timeline dot', { stroke: { c: p.accent, w: 0.4 * u } });
    vc(T(c, a[0], F.M, 0, 15 * u, 2.6 * u, t.acc, 'Agenda time', { role: 'label', maxLines: 1 }), cy);
    const ttl = T(c, a[1], lx + 4 * u, 0, c.W - F.M - lx - 4 * u, 3.4 * u, t.ink, 'Agenda item', { role: 'head', maxLines: 1 });
    vc(ttl, cy);
    if (a[2]) T(c, a[2], lx + 4 * u, ttl.y + ttl.h + 0.4 * u, c.W - F.M - lx - 4 * u, 2.4 * u, t.muted, 'Agenda detail', { maxLines: 1 });
  });
  if (k.cta || k.web) vc(T(c, [k.cta, k.web].filter(Boolean).join('  ·  '), F.M, 0, c.W - 2 * F.M, 2.5 * u, t.muted, 'Join details', { maxLines: 1 }), footY + 2 * u);
  void iconRows; void rr;
}
