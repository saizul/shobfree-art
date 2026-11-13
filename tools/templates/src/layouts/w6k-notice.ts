/**
 * W6-K notices. A4: office memo, tear-off community notice, formal public notice, event notice with calendar block,
 * elegant closure / opening-hours notice. Square (fb-post, often animated for screens): alert, ticker bands, split
 * panel with vertical word, glass card on mesh. Copy: brand, kicker, head, sub, body, date, time, place, phone,
 * email, web, items (rows "label|value" or points), labels (ref, to, from, word, month, day, hours…).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sk, L, list, pairs, tx, hair, vhair, NONE, grain, mesh, on, push, ak, withAlpha, mix, an, E, end, pic, outline, sect, tag, ring, n1, rr, poly,
  sig, sprig, archD, btn, spark, rosette, type St,
} from './w6k-kit.ts';

const named = (c: Ctx, n: string) => c.page.objects.filter((o) => o.name === n);
/** Icon + text row; returns bottom. */
function irow(c: Ctx, s: St, icon: string, label: string, value: string, x: number, y: number, w: number, o: { ink: string; muted: string; acc: string; size?: number }): number {
  const u = c.u, sz = o.size ?? 1.8, D = sz * 2.4 * u;
  c.circle(x + D / 2, y + D / 2, D / 2, withAlpha(o.acc, 0.16), 'Icon disc');
  c.icon(icon, x + D * 0.22, y + D * 0.22, D * 0.56, o.acc, 'Detail icon');
  const l = tx(c, label, { x: x + D + 1.6 * u, y, w: w - D - 1.6 * u, size: sz * 0.72, face: s.y.l, color: o.muted, name: 'Detail label', lines: 1 });
  const v = tx(c, value, { x: x + D + 1.6 * u, y: l.y + l.h + 0.2 * u, w: w - D - 1.6 * u, size: sz, face: { ...s.y.b, weight: 700 }, color: o.ink, name: 'Detail value', lines: 2 });
  return Math.max(y + D, v.y + v.h);
}

/* 1 — Memo: header strip with lockup, big word, To / From / Date / Subject table, body, actions, sign-off. */
export function k6NtMemo(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : '#ffffff';
  c.bg(page);
  const M = 9 * u, w = W - 2 * M, ink = on(page, t.ink), mut = on(page, t.muted);
  c.rect(0, 0, W, 2.4 * u, t.accent, 'Top strip');
  const D = 5.4 * u;
  c.rect(M, 8 * u, D, D, t.accent, 'Brand mark', { radius: 1.2 * u });
  const ini = tx(c, (k.brand ?? 'A').slice(0, 1), { x: M, y: 0, w: D, size: 2.8, face: s.y.h, color: on(t.accent, '#ffffff'), name: 'Brand initial', align: 'center', lines: 1 });
  ini.y = 8 * u + (D - ini.h) / 2;
  const bt = tx(c, k.brand ?? '', { x: M + D + 1.8 * u, y: 0, w: w * 0.6, size: 2.2, face: s.y.h, color: ink, name: 'Brand', lines: 1 });
  bt.y = 8 * u + (D - bt.h) / 2;
  tx(c, L(k, 'ref'), { x: M + w * 0.6, y: 8 * u + 1.4 * u, w: w * 0.4, size: 1.45, face: s.y.l, color: mut, name: 'Reference', align: 'right', lines: 1 });
  const word = tx(c, L(k, 'word', 'Notice'), { x: M, y: 18 * u, w, size: 10, face: s.y.h, color: ink, name: 'Notice word', lines: 1 });
  let y = word.y + word.h + 2 * u;
  hair(c, M, y, w, ink, 'Rule', 0.3);
  y += 2.4 * u;
  const rows: [string, string][] = [['To', L(k, 'to')], ['From', L(k, 'from')], ['Date', k.date ?? ''], ['Subject', k.head ?? '']];
  rows.forEach(([a, b]) => {
    if (!b) return;
    tx(c, a, { x: M, y, w: 16 * u, size: 1.5, face: s.y.l, color: ak(s, page), name: 'Field label', lines: 1 });
    const v = tx(c, b, { x: M + 18 * u, y: y - 0.3 * u, w: w - 18 * u, size: a === 'Subject' ? 3 : 2, face: a === 'Subject' ? s.y.h : s.y.b, color: ink, name: a === 'Subject' ? 'Notice title' : 'Field value', lines: 2 });
    y = v.y + v.h + 1.6 * u;
    hair(c, M, y, w, withAlpha(ink, 0.15), 'Field rule', 0.1);
    y += 1.8 * u;
  });
  y += 2 * u;
  const body = tx(c, k.body ?? '', { x: M, y, w, size: 2.1, face: s.y.b, color: ink, name: 'Notice text', lines: 30, maxH: H * 0.2 });
  y = body.y + body.h + 4 * u;
  const pts = k.items ?? [];
  if (pts.length) {
    const box = c.rect(M, y, w, 10, t.dark ? t.surface : t.bg2, 'Points box', { radius: 1.4 * u });
    const bf = t.dark ? t.surface : t.bg2;
    let yy = y + 3 * u;
    tx(c, L(k, 'pts', 'Please note'), { x: M + 3 * u, y: yy, w: w - 6 * u, size: 1.5, face: s.y.l, color: on(bf, ak(s, bf)), name: 'Points label', lines: 1 });
    yy += 3.6 * u;
    pts.forEach((p) => {
      c.circle(M + 4 * u, yy + 1.6 * u, 0.7 * u, t.accent, 'Bullet');
      const pt = tx(c, p, { x: M + 6 * u, y: yy, w: w - 9 * u, size: 1.85, face: s.y.b, color: on(bf, t.ink), name: 'Point', lines: 3 });
      yy = pt.y + pt.h + 1.4 * u;
    });
    box.h = Math.round(yy - y + 1.6 * u);
    y += box.h + 5 * u;
  }
  const sg = pairs(k.jobs?.map((j) => `${j.role}|${j.org}`) ?? []);
  void sg;
  if (L(k, 'signer')) sig(c, s, M, Math.min(y, H - 43 * u), 40 * u, L(k, 'signer'), L(k, 'signrole'), { align: 'left', ink, muted: mut });
  // contact panel at the foot
  const qh = 16 * u, qy = H - 13 * u - qh;
  const qf = t.accent;
  c.rect(M, qy, w, qh, qf, 'Contact panel', { radius: 1.6 * u });
  c.icon('lucide:message-circle', M + 3.4 * u, qy + (qh - 6 * u) / 2, 6 * u, on(qf, '#ffffff', 3), 'Contact icon');
  const q1 = tx(c, L(k, 'q', 'Questions?'), { x: M + 13 * u, y: qy + 3 * u, w: w - 16 * u, size: 2.6, face: s.y.h, color: on(qf, '#ffffff'), name: 'Contact heading', lines: 1 });
  tx(c, `Contact ${L(k, 'from', k.brand ?? '')} — we are happy to help.`, { x: M + 13 * u, y: q1.y + q1.h + 0.6 * u, w: w - 16 * u, size: 1.7, face: s.y.b, color: on(qf, '#ffffff'), name: 'Contact text', lines: 2 });
  hair(c, M, H - 9 * u, w, withAlpha(ink, 0.2), 'Footer rule', 0.1);
  tx(c, [k.phone, k.email, k.web].filter(Boolean).join('   ·   '), { x: M, y: H - 7.6 * u, w, size: 1.4, face: s.y.b, color: mut, name: 'Footer contacts', lines: 1 });
  end(c, k);
}

/* 2 — Tear-off community notice: taped paper sheet on a coloured board, pin, details, tear-off phone tabs. */
export function k6NtTearoff(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.accent2);
  grain(c, '#000000', 1600, 0.06);
  const px = 7 * u, py = 9 * u, pw = W - 14 * u, ph = H - 16 * u;
  const paper = '#fffdf7';
  c.rect(px, py, pw, ph, paper, 'Paper sheet', { shadow: { c: withAlpha('#000000', 0.28), x: 0, y: 0.8 * u, blur: 3 * u } });
  c.rect(px + pw * 0.08, py - 2 * u, 16 * u, 4.6 * u, withAlpha('#f3e6b8', 0.85), 'Tape left', { rot: -6 });
  c.rect(px + pw * 0.92 - 16 * u, py - 2 * u, 16 * u, 4.6 * u, withAlpha('#f3e6b8', 0.85), 'Tape right', { rot: 5 });
  const ink = '#1d1a16', mut = '#4d473d';
  const X = px + 7 * u, w = pw - 14 * u;
  tag(c, s, k.kicker ?? 'Community notice', X, py + 7 * u, t.accent, { size: 1.6 });
  const st = c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w, size: 9 * kk, face: s.y.h, color: ink, name: 'Notice title', lines: 3 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w, size: 3, face: s.y.i, color: mut, name: 'Subtitle', lines: 2 }),
  ], { y0: py + 14 * u, y1: py + 50 * u, gap: () => [1.6 * u], anchor: 'top' });
  let y = st.bottom + 3 * u;
  const body = tx(c, k.body ?? '', { x: X, y, w, size: 2.4, face: s.y.b, color: ink, name: 'Notice text', lines: 12, maxH: 30 * u });
  y = body.y + body.h + 4 * u;
  const det: [string, string, string][] = [['lucide:calendar', 'When', [k.date, k.time].filter(Boolean).join(' · ')], ['lucide:map-pin', 'Where', k.place ?? ''], ['lucide:phone', 'Contact', [L(k, 'person'), k.phone].filter(Boolean).join(' · ')]];
  const dets = det.filter((d) => d[2]);
  const rowsN = Math.ceil(dets.length / 2);
  const tabTop = py + ph - 22 * u;
  y = Math.max(y, tabTop - 8 * u - rowsN * 12 * u);
  hair(c, X, y - 3 * u, w, withAlpha(ink, 0.2), 'Details rule', 0.12);
  const dw = (w - 4 * u) / 2;
  dets.forEach((d, i) => { irow(c, s, d[0], d[1], d[2], X + (i % 2) * (dw + 4 * u), y + Math.floor(i / 2) * 12 * u, dw, { ink, muted: mut, acc: push(t.accent, paper, 3), size: 2.3 }); });
  // tear-off tabs
  const tabs = 8, th = 22 * u, ty0 = py + ph - th, tw = pw / tabs;
  let cut = '';
  for (let i = 1; i < tabs; i++) cut += rr(i * tw - 0.1 * u, 0, 0.2 * u, th, 0);
  c.path(px, ty0, pw, th, cut, withAlpha(ink, 0.35), 'Tab cuts');
  c.path(px, ty0, pw, 0.4 * u, (() => { let d = ''; for (let x = 0; x < pw; x += 2 * u) d += rr(x, 0, 1.1 * u, 0.25 * u, 0); return d; })(), withAlpha(ink, 0.5), 'Tear line');
  const tabText = [L(k, 'tab', k.head ?? ''), k.phone ?? ''].filter(Boolean).join('  ');
  for (let i = 0; i < tabs; i++) {
    const tt0 = tx(c, tabText, { x: px + i * tw + tw / 2 - th / 2 + 1 * u, y: ty0 + th / 2 - tw * 0.32, w: th - 2 * u, size: 1.35, face: { ...s.y.b, weight: 700 }, color: ink, name: 'Tab text', align: 'center', lines: 2, extra: { rot: -90 } });
    c.overlapOk.add(tt0.id);
  }
  // pin
  c.circle(W / 2, py + 2.6 * u, 2 * u, t.accent, 'Pin head', { shadow: { c: withAlpha('#000000', 0.3), x: 0.4 * u, y: 0.6 * u, blur: 0.8 * u } });
  c.circle(W / 2 - 0.6 * u, py + 2 * u, 0.6 * u, withAlpha('#ffffff', 0.6), 'Pin shine');
  end(c, k);
}

/* 3 — Public notice: double border, spaced caps heading, reference + date, numbered clauses, crest, signature. */
export function k6NtPublic(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  outline(c, 4 * u, 4 * u, W - 8 * u, H - 8 * u, t.ink, 0.4 * u, 'Outer border');
  outline(c, 5.6 * u, 5.6 * u, W - 11.2 * u, H - 11.2 * u, t.ink, 0.12 * u, 'Inner border');
  const M = 12 * u, w = W - 2 * M;
  const CD = 13 * u;
  rosette(c, s, W / 2, 10 * u + CD / 2, CD, { fill: t.accent, ink: on(t.accent, '#ffffff'), lines: [L(k, 'crest', (k.brand ?? 'A').replace(/[^A-Z]/g, '').slice(0, 3))], burst: false });
  const br = tx(c, k.brand ?? '', { x: M, y: 12 * u + CD, w, size: 2, face: s.y.h, color: t.ink, name: 'Authority', align: 'center', lines: 2 });
  const word = tx(c, L(k, 'word', 'Public Notice'), { x: M, y: br.y + br.h + 2 * u, w, size: 5.6, face: s.y.h, color: t.ink, name: 'Notice word', align: 'center', lines: 1, ls: 0.12 });
  let y = word.y + word.h + 2 * u;
  hair(c, M + w * 0.3, y, w * 0.4, t.accent, 'Rule', 0.3);
  y += 3 * u;
  tx(c, L(k, 'ref'), { x: M, y, w: w / 2, size: 1.5, face: s.y.l, color: t.muted, name: 'Reference', lines: 1 });
  tx(c, k.date ?? '', { x: M + w / 2, y, w: w / 2, size: 1.5, face: s.y.l, color: t.muted, name: 'Date', align: 'right', lines: 1 });
  y += 5 * u;
  const ti = tx(c, k.head ?? '', { x: M, y, w, size: 3.8, face: s.y.h, color: t.ink, name: 'Notice title', align: 'center', lines: 3 });
  y = ti.y + ti.h + 3 * u;
  const intro = tx(c, k.body ?? '', { x: M, y, w, size: 2.15, face: s.y.b, color: t.ink, name: 'Notice text', lines: 10 });
  y = intro.y + intro.h + 3 * u;
  (k.items ?? []).forEach((cl, i) => {
    const n = tx(c, `${i + 1}.`, { x: M, y, w: 5 * u, size: 2.15, face: s.y.h, color: ak(s), name: 'Clause number', lines: 1 });
    const ct = tx(c, cl, { x: M + 5.6 * u, y, w: w - 5.6 * u, size: 2.1, face: s.y.b, color: t.ink, name: 'Clause', lines: 6 });
    y = Math.max(n.y + n.h, ct.y + ct.h) + 2.6 * u;
  });
  const sy = Math.max(y + 4 * u, H - 34 * u);
  tx(c, L(k, 'by', 'By order of'), { x: M, y: sy, w: 50 * u, size: 1.5, face: s.y.l, color: t.muted, name: 'By order', lines: 1 });
  sig(c, s, M, sy + 3 * u, 46 * u, L(k, 'signer'), L(k, 'signrole'), { align: 'left' });
  const cont = [k.phone, k.email, k.web].filter(Boolean).join('\n');
  const ct = tx(c, cont, { x: M + w * 0.55, y: sy + 3 * u, w: w * 0.45, size: 1.5, face: s.y.b, color: t.muted, name: 'Contacts', align: 'right', lines: 4 });
  void ct;
  end(c, k);
}

/* 4 — Event notice: calendar date block, large serif title, detail rows with icons, photo strip. */
export function k6NtEvent(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 9 * u, w = W - 2 * M;
  const CW = 24 * u, CH = 28 * u;
  c.rect(M, M, CW, CH, t.surface, 'Calendar block', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  c.rect(M, M, CW, 8 * u, t.accent, 'Calendar band', { radius: 2 * u });
  c.rect(M, M + 4 * u, CW, 4 * u, t.accent, 'Calendar band base');
  const mo = tx(c, L(k, 'month'), { x: M, y: 0, w: CW, size: 2, face: s.y.l, color: on(t.accent, '#ffffff'), name: 'Month', align: 'center', lines: 1 });
  mo.y = M + (8 * u - mo.h) / 2;
  const dy = tx(c, L(k, 'day'), { x: M, y: 0, w: CW, size: 12, face: s.y.h, color: on(t.surface, t.ink), name: 'Day number', align: 'center', lines: 1 });
  dy.y = M + 8 * u + (CH - 8 * u - dy.h) / 2;
  const hx = M + CW + 6 * u, hw = w - CW - 6 * u;
  c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: hx, y: 0, w: hw, size: 1.7, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: hx, y: 0, w: hw, size: 6.4 * kk, face: s.y.h, color: t.ink, name: 'Notice title', lines: 3 }),
  ], { y0: M, y1: M + CH, gap: () => [1.4 * u], anchor: 'middle' });
  let y = M + CH + 6 * u;
  const sub = tx(c, k.sub ?? '', { x: M, y, w, size: 2.6, face: s.y.i, color: t.ink, name: 'Subtitle', lines: 3 });
  y = sub.y + sub.h + 3 * u;
  const body = tx(c, k.body ?? '', { x: M, y, w, size: 1.85, face: s.y.b, color: t.muted, name: 'Notice text', lines: 10, maxH: 22 * u });
  y = body.y + body.h + 5 * u;
  const det: [string, string, string][] = [['lucide:clock', 'Time', k.time ?? ''], ['lucide:map-pin', 'Place', k.place ?? ''], ['lucide:info', L(k, 'extraL', 'Bring'), L(k, 'extra')], ['lucide:phone', 'Questions', [k.phone, k.email].filter(Boolean).join(' · ')]];
  const dw = (w - 5 * u) / 2;
  let bot = y;
  det.filter((d) => d[2]).forEach((d, i) => { bot = Math.max(bot, irow(c, s, d[0], d[1], d[2], M + (i % 2) * (dw + 5 * u), y + Math.floor(i / 2) * 11 * u, dw, { ink: t.ink, muted: t.muted, acc: push(t.accent, t.bg, 3), size: 2 })); });
  const py = bot + 6 * u, ph = H - M - py;
  if (ph > 18 * u) pic(c, k, 0, M, py, w, ph, { name: 'Photo', radius: 2 * u });
  end(c, k);
}

/* 5 — Closure / opening hours: arch window with serif headline, hours table, reopening note, sprigs. */
export function k6NtClosure(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 1500, 0.04);
  const aw = W * 0.74, ah = H * 0.82, ax = (W - aw) / 2, ay = (H - ah) / 2 + 2 * u;
  c.path(ax, ay, aw, ah, archD(aw, ah), t.surface, 'Arch panel');
  const spH = 34 * u, spW = spH * 0.42;
  c.path(ax - spW * 0.7, ay + ah - spH, spW, spH, sprig(spW, spH, 7), withAlpha(t.accent, 0.55), 'Sprig left', { rot: -10 });
  c.path(ax + aw - spW * 0.3, ay + ah - spH, spW, spH, sprig(spW, spH, 7), withAlpha(t.accent, 0.55), 'Sprig right', { rot: 10 });
  const X = ax + 8 * u, w = aw - 16 * u;
  const st = c.fitStack((kk) => [
    tx(c, k.brand ?? '', { x: X, y: 0, w, size: 1.7, face: s.y.l, color: on(t.surface, ak(s, t.surface)), name: 'Brand', align: 'center', lines: 1 }),
    tx(c, k.head ?? '', { x: X, y: 0, w, size: 8 * kk, face: s.y.h, color: on(t.surface, t.ink), name: 'Notice title', align: 'center', lines: 3 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w, size: 2.4, face: s.y.i, color: on(t.surface, t.muted), name: 'Subtitle', align: 'center', lines: 3 }),
  ], { y0: ay + aw * 0.28, y1: ay + aw * 0.28 + 40 * u, gap: () => [2 * u, 2 * u], anchor: 'top' });
  let y = st.bottom + 4 * u;
  c.rect(W / 2 - 12 * u, y, 24 * u, Math.max(2, 0.14 * u), withAlpha(t.accent, 0.7), 'Divider');
  y += 4 * u;
  const hrs = pairs(k.items);
  tx(c, L(k, 'hoursL', 'Opening hours'), { x: X, y, w, size: 1.6, face: s.y.l, color: on(t.surface, ak(s, t.surface)), name: 'Hours label', align: 'center', lines: 1 });
  y += 4.4 * u;
  hrs.forEach(([d, h0]) => {
    const tw = w * 0.8, tx0 = X + w * 0.1;
    tx(c, d, { x: tx0, y, w: tw * 0.5, size: 1.9, face: s.y.b, color: on(t.surface, t.ink), name: 'Hours day', lines: 1 });
    tx(c, h0, { x: tx0 + tw * 0.5, y, w: tw * 0.5, size: 1.9, face: { ...s.y.b, weight: 700 }, color: on(t.surface, t.ink), name: 'Hours time', align: 'right', lines: 1 });
    c.path(tx0, y + 3 * u, tw, 0.3 * u, (() => { let d = ''; for (let x = 0; x < tw; x += 1.2 * u) d += rr(x, 0, 0.3 * u, 0.3 * u, 0.15 * u); return d; })(), withAlpha(on(t.surface, t.ink), 0.3), 'Dotted leader');
    y += 4.6 * u;
  });
  y += 3 * u;
  if (k.note) {
    const nf = t.accent;
    const nt = tx(c, k.note, { x: X + 3 * u, y: y + 2 * u, w: w - 6 * u, size: 1.9, face: s.y.b, color: on(nf, t.onAccent), name: 'Reopening note', align: 'center', lines: 3 });
    const nb = c.rect(X, y, w, nt.h + 4 * u, nf, 'Note band', { radius: 1.4 * u });
    c.front(nt);
    void nb;
    y += nt.h + 7 * u;
  }
  tx(c, [k.phone, k.web].filter(Boolean).join('  ·  '), { x: X, y: Math.min(y, ay + ah - 8 * u), w, size: 1.5, face: s.y.b, color: on(t.surface, t.muted), name: 'Contacts', align: 'center', lines: 1 });
  end(c, k);
}

/* ---------------- square posts (fb-post) ---------------- */

/* 6 — Alert: big icon disc, headline, detail, date pill. */
export function k6NtSqAlert(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 8 * u, w = W - 2 * M;
  const ring0 = c.path(W - 46 * u, -16 * u, 62 * u, 62 * u, ring(62 * u, 1 * u), withAlpha(t.accent, 0.25), 'Deco ring');
  an(ring0, E('zoom-out', 0, 900));
  const D = 20 * u;
  const disc = c.circle(M + D / 2, M + D / 2, D / 2, t.accent, 'Icon disc');
  const ic = c.icon(k.icon ?? 'lucide:info', M + D * 0.24, M + D * 0.24, D * 0.52, on(t.accent, '#ffffff', 3), 'Notice icon');
  an([disc, ic], E('pop', 200, 600), s.anim ? { type: 'pulse', ms: 1600, loop: true } : undefined);
  const kk0 = tx(c, k.kicker ?? 'Notice', { x: M + D + 3 * u, y: 0, w: w - D - 3 * u, size: 2.6, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  kk0.y = M + (D - kk0.h) / 2;
  an(kk0, E('fade', 400, 500));
  const st = c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: M, y: 0, w, size: 9.4 * kk, face: s.y.h, color: t.ink, name: 'Notice title', lines: 4 }),
    tx(c, k.sub ?? '', { x: M, y: 0, w: w * 0.92, size: 3.2, face: s.y.b, color: t.muted, name: 'Notice text', lines: 4 }),
  ], { y0: M + D + 6 * u, y1: H - M - 14 * u, gap: () => [3 * u], anchor: 'top' });
  void st;
  an(named(c, 'Notice title'), E(s.anim ? 'words-rise' : 'rise', 600, 1000));
  an(named(c, 'Notice text'), E('fade', 1400, 600));
  const pill = tag(c, s, [k.date, k.time].filter(Boolean).join(' · ') || 'Today', M, H - M - 9 * u, t.ink, { size: 2.6, col: on(t.ink, '#ffffff') });
  an(pill, E('pop', 1800, 500));
  const br = tx(c, k.brand ?? '', { x: W / 2, y: H - M - 7 * u, w: w / 2, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 });
  an(br, E('fade', 2000, 500));
  end(c, k, 6000);
}

/* 7 — Ticker bands: two tilted repeating bands, centre card with the message. */
export function k6NtSqTicker(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const word = (L(k, 'word', 'Important update')).toUpperCase();
  const band = (y: number, rot: number, f: string, name: string, dir: string) => {
    const b = c.rect(-10 * u, y, W + 20 * u, 10 * u, f, name, { rot });
    const tt0 = tx(c, `${word}  •  ${word}  •  ${word}`, { x: -10 * u, y: y + 2.6 * u, w: W + 20 * u, size: 3.6, face: s.y.l, color: on(f, '#ffffff'), name: `${name} text`, align: 'center', lines: 1, extra: { rot } });
    c.overlapOk.add(tt0.id);
    an([b, tt0], E(dir, 0, 900));
  };
  band(8 * u, -4, t.accent, 'Top band', 'pan');
  band(H - 18 * u, -4, t.ink, 'Bottom band', 'pan-right');
  const M = 10 * u, cw = W - 2 * M, cy = 26 * u, ch = H - cy - 30 * u;
  const cf = t.surface;
  const card = c.rect(M, cy, cw, ch, cf, 'Message card', { radius: 3 * u, stroke: { c: t.ink, w: Math.max(3, 0.4 * u) } });
  an(card, E('zoom-out', 300, 700));
  const st = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M + 6 * u, y: 0, w: cw - 12 * u, size: 2.6, face: s.y.l, color: on(cf, ak(s, cf)), name: 'Kicker', align: 'center', lines: 1 }),
    tx(c, k.head ?? '', { x: M + 6 * u, y: 0, w: cw - 12 * u, size: 8 * kk, face: s.y.h, color: on(cf, t.ink), name: 'Notice title', align: 'center', lines: 4 }),
    tx(c, k.sub ?? '', { x: M + 6 * u, y: 0, w: cw - 12 * u, size: 3, face: s.y.b, color: on(cf, t.muted), name: 'Notice text', align: 'center', lines: 4 }),
  ], { y0: cy + 6 * u, y1: cy + ch - 6 * u, gap: () => [2 * u, 3 * u], anchor: 'middle' });
  void st;
  an(named(c, 'Kicker'), E('fade', 700, 500));
  an(named(c, 'Notice title'), E('rise', 900, 800));
  an(named(c, 'Notice text'), E('fade', 1500, 600));
  end(c, k, 6000);
}

/* 8 — Split panel: colour panel with a vertical giant word, details on the right. */
export function k6NtSqSplit(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const PW = W * 0.3;
  const pan = c.rect(0, 0, PW, H, t.accent, 'Side panel');
  an(pan, E('wipe', 0, 700));
  const word = (L(k, 'word', 'Notice')).toUpperCase();
  const vw = tx(c, word, { x: PW / 2 - H * 0.45, y: H / 2 - PW * 0.35, w: H * 0.9, size: 17, face: s.y.h, color: on(t.accent, t.onAccent, 3), name: 'Vertical word', align: 'center', lines: 1, maxH: PW * 0.7, extra: { rot: -90 } });
  vw.y = Math.round((H / 2 - vw.h / 2) * 100) / 100;
  c.overlapOk.add(vw.id);
  an(vw, E('fade', 300, 700));
  const X = PW + 7 * u, w = W - X - 7 * u;
  const br = tx(c, k.brand ?? '', { x: X, y: 8 * u, w, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', lines: 1 });
  an(br, E('fade', 400, 500));
  const st = c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w, size: 7.4 * kk, face: s.y.h, color: t.ink, name: 'Notice title', lines: 4 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w, size: 3, face: s.y.b, color: t.muted, name: 'Notice text', lines: 5 }),
  ], { y0: 16 * u, y1: H * 0.62, gap: () => [3 * u], anchor: 'top' });
  an(named(c, 'Notice title'), E('rise', 600, 800));
  an(named(c, 'Notice text'), E('fade', 1100, 600));
  let y = Math.max(st.bottom + 5 * u, H * 0.62);
  pairs(k.items).slice(0, 3).forEach(([a, b], i) => {
    const m0 = c.page.objects.length;
    hair(c, X, y, w, t.line, 'Row rule', 0.2);
    tx(c, a, { x: X, y: y + 2 * u, w: w * 0.4, size: 2.3, face: s.y.l, color: ak(s), name: 'Row label', lines: 1 });
    const v = tx(c, b, { x: X + w * 0.38, y: y + 1.6 * u, w: w * 0.62, size: 2.8, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Row value', align: 'right', lines: 2 });
    y = v.y + v.h + 2 * u;
    an(c.page.objects.slice(m0), E('fade', 1500 + i * 250, 500));
  });
  end(c, k, 6000);
}

/* 9 — Glass card on gradient mesh with icon chip, title, time + place rows, button. */
export function k6NtSqGlass(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const mm = mesh(c, [t.accent, t.accent2, mix(t.accent, '#ffffff', 0.3)], [[0.1, 0.1, 0.55], [0.95, 0.4, 0.5], [0.4, 1.0, 0.55]]);
  an(mm, E('fade', 0, 1000));
  const M = 9 * u, cw = W - 2 * M, ch = H - 2 * M;
  const gf = t.dark ? withAlpha(t.bg, 0.78) : withAlpha('#ffffff', 0.72);
  const gb = t.dark ? t.bg : mix(t.bg, '#ffffff', 0.72);
  const card = c.rect(M, M, cw, ch, gf, 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: Math.max(2, 0.25 * u) } });
  an(card, E('rise', 200, 700));
  const X = M + 7 * u, w = cw - 14 * u;
  const ch0 = tag(c, s, k.kicker ?? 'Update', X, M + 7 * u, t.accent, { size: 2.4 });
  an(ch0, E('pop', 500, 500));
  const sp = c.path(M + cw - 15 * u, M + 6 * u, 9 * u, 9 * u, spark(9 * u, 0.16), t.accent, 'Sparkle');
  an(sp, E('spin-in', 700, 800), s.anim ? { type: 'pulse', ms: 2000, loop: true } : undefined);
  c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w, size: 8 * kk, face: s.y.h, color: on(gb, t.ink), name: 'Notice title', lines: 4 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w, size: 3, face: s.y.b, color: on(gb, t.muted), name: 'Notice text', lines: 4 }),
  ], { y0: M + 17 * u, y1: H * 0.62, gap: () => [2.6 * u], anchor: 'top' });
  an(named(c, 'Notice title'), E(s.anim ? 'blur-in' : 'rise', 800, 900));
  an(named(c, 'Notice text'), E('fade', 1400, 600));
  let y = H * 0.65;
  const rows: [string, string, string][] = [['lucide:calendar', 'When', [k.date, k.time].filter(Boolean).join(' · ')], ['lucide:map-pin', 'Where', k.place ?? '']];
  rows.filter((r) => r[2]).forEach((r, i) => {
    const m0 = c.page.objects.length;
    y = irow(c, s, r[0], r[1], r[2], X, y, w, { ink: on(gb, t.ink), muted: on(gb, t.muted), acc: push(t.accent, gb, 3), size: 3 }) + 2.4 * u;
    an(c.page.objects.slice(m0), E('fade', 1700 + i * 250, 500));
  });
  void btn; void NONE; void poly; void n1; void list; void sect; void vhair; void grain; void spark;
  end(c, k, 6000);
}

void [(null as unknown as Obj)];
