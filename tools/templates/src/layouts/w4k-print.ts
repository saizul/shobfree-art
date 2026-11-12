/** W4-K flyers, rack cards and posters for local services, tours, venues and vendors. Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

type Pt = [number, number];

/* 15. Service flyer: diagonal colour header, headline, two-column checklist, area chips, quote seal, phone bar. items: checklist; labels.areas "A|B|C" */
export function k4FlyerService(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const hy = H * 0.36;
  c.path(0, 0, W, hy + 10 * u, K.poly([[0, 0], [W, 0], [W, hy - 6 * u], [0, hy + 10 * u]]), pal.accent, 'Header shape');
  c.path(W * 0.55, 0, W * 0.45, hy * 0.7, K.dotsD(W * 0.45, hy * 0.7, 4 * u, 0.6 * u), K.withAlpha(pal.onAccent, 0.18), 'Header dots');
  const ic = 16 * u;
  c.icon(k.icon ?? 'lucide:sparkles', W - M - ic, M, ic, K.withAlpha(pal.onAccent, 0.9), 'Header icon');
  K.lines(c, M, W * 0.6, M, hy - 2 * u, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: k.head, size: 10 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.onAccent, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.4 * u });
  const sr = 11 * u;
  c.path(W - M - 2 * sr, hy - 6 * u - sr, 2 * sr, 2 * sr, K.sealD(2 * sr, 2 * sr, 22, 0.88), pal.accent2, 'Seal', { rot: -8 });
  const st = c.text(K.lab(k, 'seal', 'Free quote'), { x: W - M - 2 * sr + sr * 0.3, y: 0, w: sr * 1.4, size: 3 * u, role: 'head', name: 'Seal text', color: K.ink(c, pal.accent2), align: 'center', maxLines: 2, lineH: 1 });
  K.vc(st, hy - 6 * u); st.rot = -8;
  const items = k.items ?? [];
  const y0 = hy + 14 * u;
  const areas = K.lab(k, 'areas').split('|').filter(Boolean);
  const barH = 14 * u, areaH = areas.length ? 15 * u : 0;
  const y1 = H - M - barH - areaH - 3 * u;
  const colW = (W - 2 * M - 4 * u) / 2, half = Math.ceil(items.length / 2);
  c.fitStack((s) => {
    const out: Obj[] = [];
    let yl = 0, yr = 0;
    items.forEach((it, i) => {
      const left = i < half, x = M + (left ? 0 : colW + 4 * u), y = left ? yl : yr;
      out.push(c.icon('lucide:circle-check', x, y + 0.2 * u, 4 * u * s, pal.accent, 'Tick'));
      const t = c.text(it, { x: x + 5.6 * u * s, y, w: colW - 5.6 * u * s, size: 3 * u * s, name: 'Checklist item', color: pal.ink, maxLines: 2 });
      out.push(t);
      const ny = y + Math.max(t.h, 4.4 * u * s) + 2.4 * u * s;
      if (left) yl = ny; else yr = ny;
    });
    return [out];
  }, { y0, y1, gap: () => 0, anchor: 'middle' });
  if (areas.length) {
    const ay = H - M - barH - areaH;
    K.tx(c, K.lab(k, 'areasTitle', 'Areas we cover'), M, ay, W - 2 * M, 2.2 * u, pal.muted, { role: 'label', lines: 1, name: 'Areas title' });
    let x = M;
    for (const a of areas) { const ch = K.chip(c, a, x, ay + 5 * u, 2.4 * u, pal.dark ? pal.surface : pal.bg2, pal.ink, 'left', 'Area'); x = ch[0]!.x + ch[0]!.w + 1.6 * u; }
  }
  const by = H - M - barH;
  c.rect(M, by, W - 2 * M, barH, pal.ink, 'Phone bar', { radius: barH / 2 });
  c.circle(M + barH / 2, by + barH / 2, barH * 0.36, pal.accent, 'Phone disc');
  c.icon('lucide:phone', M + barH / 2 - barH * 0.18, by + barH * 0.32, barH * 0.36, pal.onAccent, 'Phone icon');
  const pf = K.ink(c, pal.ink);
  K.vc(c.text(k.phone ?? '', { x: M + barH * 1.05, y: 0, w: (W - 2 * M) * 0.55, size: 5 * u, role: 'num', name: 'Phone', color: pf, maxLines: 1 }), by + barH / 2);
  const w2 = K.tx(c, k.web ?? k.cta, W / 2 + 4 * u, 0, W / 2 - M - barH * 0.4 - 4 * u, 2.4 * u, pf, { align: 'right', lines: 2, name: 'Website' });
  if (w2) K.vc(w2, by + barH / 2);
}

/* 16. Weekly class timetable grid: day columns × time rows with coloured class blocks. labels.days, labels.times; items: "dayIdx|timeIdx|Class|tone" */
export function k4FlyerTimetable(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const hb = K.lines(c, M, W - 2 * M, M, M + 30 * u, [
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'top', gap: 1.2 * u });
  const days = K.lab(k, 'days', 'Mon|Tue|Wed|Thu|Fri|Sat|Sun').split('|');
  const times = K.lab(k, 'times', '07:00|09:30|12:15|18:00|19:30').split('|');
  const foot = 14 * u;
  const top = hb.bottom + 4 * u, bottom = H - M - foot;
  const tw = 12 * u, gw = (W - 2 * M - tw) / days.length, hh = 6 * u, rh = (bottom - top - hh) / times.length;
  days.forEach((d, i) => c.text(d, { x: M + tw + i * gw, y: top + 1 * u, w: gw, size: 2.4 * u, role: 'label', name: 'Day', color: pal.ink, align: 'center', maxLines: 1 }));
  times.forEach((t, j) => {
    const y = top + hh + j * rh;
    c.rect(M, y, W - 2 * M, 0.15 * u, pal.deco, 'Grid line');
    K.vc(c.text(t, { x: M, y: 0, w: tw - 1 * u, size: 2.3 * u, role: 'num', name: 'Time', color: pal.muted, maxLines: 1 }), y + rh / 2);
  });
  const tones = [pal.accent, pal.accent2, K.mix(pal.accent, pal.accent2, 0.5), pal.dark ? pal.surface : pal.ink];
  for (const it of k.items ?? []) {
    const [di, ti, name, tone] = K.parts(it);
    const x = M + tw + Number(di) * gw + 0.6 * u, y = top + hh + Number(ti) * rh + 0.8 * u;
    const bg = tones[Number(tone ?? 0) % tones.length]!;
    c.rect(x, y, gw - 1.2 * u, rh - 1.6 * u, bg, 'Class block', { radius: 1.2 * u });
    const t = c.text(name ?? '', { x: x + 0.6 * u, y: 0, w: gw - 2.4 * u, size: 2.2 * u, role: 'head', name: 'Class', color: K.ink(c, bg), align: 'center', maxLines: 3, lineH: 1.05 });
    K.vc(t, y + (rh - 1.6 * u) / 2);
  }
  const fy = H - M - foot + 4 * u;
  c.rect(M, fy - 2 * u, W - 2 * M, 0.2 * u, pal.deco, 'Footer rule');
  if (k.cta) pill(c, k.cta, { x: M, y: fy + 1 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' });
  K.details(c, k, { x0: k.cta ? W * 0.45 : M, x1: W - M, y: fy + 2.4 * u, size: 2.3 * u, color: pal.ink, iconColor: pal.accent, center: !k.cta, max: 2 });
}

/* 17. Before / after: two framed panels with labels and a slider handle, headline and bullet benefits below. */
export function k4FlyerBeforeAfter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const hb = K.lines(c, M, W - 2 * M, M, M + 26 * u, [
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'top', gap: 1.2 * u, align: 'center' });
  const py = hb.bottom + 4 * u, ph = H * 0.4, pw = (W - 2 * M) / 2;
  K.slot(c, M, py, pw, ph, 'none', k, 0);
  c.rect(M, py, pw, ph, K.withAlpha('#3a3a3a', 0.5), 'Before tint');
  K.slot(c, M + pw, py, pw, ph, 'none', k, 1);
  c.rect(M + pw - 0.4 * u, py, 0.8 * u, ph, '#ffffff', 'Slider line');
  const hr = 5 * u;
  c.circle(M + pw, py + ph / 2, hr, '#ffffff', 'Slider handle', { shadow: K.soft(c, 0.25, 0.5, 1.5) });
  c.path(M + pw - hr * 0.6, py + ph / 2 - hr * 0.35, hr * 1.2, hr * 0.7, K.poly([[0, hr * 0.35], [hr * 0.38, 0], [hr * 0.38, hr * 0.7]]) + K.poly([[hr * 1.2, hr * 0.35], [hr * 0.82, hr * 0.7], [hr * 0.82, 0]]), pal.accent, 'Slider arrows');
  K.chip(c, K.lab(k, 'before', 'Before'), M + 2 * u, py + 2 * u, 2.4 * u, '#ffffff', '#161616', 'left', 'Before label');
  K.chip(c, K.lab(k, 'after', 'After'), M + 2 * pw - 2 * u, py + 2 * u, 2.4 * u, pal.accent, pal.onAccent, 'right', 'After label');
  const items = k.items ?? [];
  const by = py + ph + 5 * u;
  const foot = 12 * u;
  const out = K.lines(c, M, W - 2 * M, by, by + 14 * u, [{ s: k.sub, size: 3.2 * u, color: pal.ink, lines: 3, name: 'Subheading' }], { align: 'center', anchor: 'top' });
  const iy = out.bottom + 3 * u, n = items.length, iw = (W - 2 * M) / Math.max(1, n);
  items.forEach((it, i) => {
    const cx = M + iw * (i + 0.5), ds = 9 * u;
    c.circle(cx, iy + ds / 2, ds / 2, pal.surface, 'Benefit disc', { stroke: { c: pal.accent, w: 0.4 * u } });
    c.icon(k.icons?.[i] ?? 'lucide:check', cx - ds * 0.27, iy + ds * 0.23, ds * 0.54, pal.accent, 'Benefit icon');
    c.text(it, { x: cx - iw / 2 + 1 * u, y: iy + ds + 1.4 * u, w: iw - 2 * u, size: 2.5 * u, name: 'Benefit', color: pal.ink, align: 'center', maxLines: 3 });
  });
  const fy = H - M - foot;
  c.rect(0, fy, W, H - fy, pal.accent, 'Footer band');
  const g = K.lines(c, M, W * 0.5, fy, H, [
    { s: k.cta, size: 3.6 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Call to action' },
  ], { anchor: 'middle' });
  void g;
  K.vc(c.text(k.phone ?? k.web ?? '', { x: W * 0.5, y: 0, w: W * 0.5 - M, size: 4 * u, role: 'num', name: 'Phone', color: pal.onAccent, align: 'right', maxLines: 1 }), fy + (H - fy) / 2);
}

/* 18. Tour route: photo top, wavy dashed route with numbered stops, info grid (labels.info "Duration|3 h|Price|$45|Departs|9 am"). items: stop names */
export function k4FlyerRoute(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const ph = H * 0.34;
  K.slot(c, 0, 0, W, ph, 'none', k);
  c.rect(0, ph * 0.2, W, ph * 0.8, { t: 'linear', angle: 180, stops: [{ o: 0, c: K.withAlpha('#000000', 0.05) }, { o: 0.4, c: K.withAlpha('#000000', 0.5) }, { o: 1, c: K.withAlpha('#000000', 0.7) }] }, 'Photo scrim');
  K.lines(c, M, W - 2 * M, ph * 0.35, ph - 4 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: '#ffffff', lines: 1, name: 'Kicker' },
    { s: k.head, size: 9.5 * u, role: 'head', color: '#ffffff', lines: 2, name: 'Headline' },
  ], { anchor: 'bottom', gap: 1 * u });
  const stops = k.items ?? [];
  const ry0 = ph + 5 * u, ih = 15 * u, iy = H - M - 10 * u - ih - 2 * u, rh = Math.min(H * 0.3, iy - 22 * u - ry0);
  const pts: Pt[] = stops.map((_, i) => [M + 4 * u + (W - 2 * M - 8 * u) * (i / Math.max(1, stops.length - 1)), ry0 + rh * (i % 2 ? 0.62 : 0.18)]);
  K.tx(c, k.sub, M, ry0 - 1 * u, W - 2 * M, 2.8 * u, pal.muted, { align: 'center', lines: 2, name: 'Subheading' });
  const route = K.routeD(pts.map(([x, y]) => [x, y + 6 * u]), 0.7 * u, 1.6 * u);
  c.path(0, 0, W, H, route, pal.accent, 'Route');
  stops.forEach((s, i) => {
    const [x, y0] = pts[i]!, y = y0 + 6 * u, r = 4 * u;
    c.circle(x, y, r, i === 0 || i === stops.length - 1 ? pal.accent : pal.surface, 'Stop disc', { stroke: { c: pal.accent, w: 0.5 * u } });
    K.vc(c.text(String(i + 1), { x: x - r, y: 0, w: 2 * r, size: 3 * u, role: 'num', name: 'Stop number', color: i === 0 || i === stops.length - 1 ? pal.onAccent : pal.accent, align: 'center', maxLines: 1, lineH: 1 }), y);
    const lw = (W - 2 * M) / Math.max(2, stops.length) * 1.3;
    const lx = Math.max(M, Math.min(W - M - lw, x - lw / 2));
    c.text(s, { x: lx, y: y + r + 1.4 * u, w: lw, size: 2.4 * u, role: 'head', name: 'Stop', color: pal.ink, align: 'center', maxLines: 2 });
  });
  const info = K.lab(k, 'info').split('|');
  const n = Math.floor(info.length / 2), iw = (W - 2 * M) / Math.max(1, n);
  c.rect(M, iy, W - 2 * M, ih, pal.dark ? pal.surface : pal.bg2, 'Info card', { radius: 2 * u });
  for (let i = 0; i < n; i++) {
    if (i) c.rect(M + i * iw, iy + 3 * u, 0.2 * u, ih - 6 * u, pal.deco, 'Info divider');
    K.lines(c, M + i * iw + 1 * u, iw - 2 * u, iy, iy + ih, [
      { s: info[2 * i], size: 2.1 * u, role: 'label', color: pal.muted, lines: 1, name: 'Info label' },
      { s: info[2 * i + 1], size: 4.2 * u, role: 'head', color: pal.ink, lines: 1, name: 'Info value' },
    ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  }
  const fy = iy + ih + 2 * u;
  K.lines(c, M, W - 2 * M, fy, H - M, [
    { s: k.cta, size: 3.4 * u, role: 'head', color: pal.accent, lines: 1, name: 'Call to action' },
    { s: [k.phone, k.web].filter(Boolean).join('  ·  '), size: 2.6 * u, color: pal.ink, lines: 1, name: 'Contact' },
  ], { align: 'center', anchor: 'middle', gap: 0.8 * u });
}

/* 19. Pet care flyer: paw trail, round photo/art with ring, services as tag pills, CTA. items: services */
export function k4FlyerPet(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  for (let i = 0; i < 7; i++) { const s = 6 * u; c.path(W * 0.06 + i * W * 0.14, H * 0.9 - i * H * 0.12 + (i % 2) * 3 * u, s, s, K.pawD(s, s), K.withAlpha(pal.accent, 0.12), 'Paw print', { rot: 30 }); }
  const r = W * 0.27, cx = W / 2, cy = M + r + 2 * u;
  c.circle(cx, cy, r + 2.4 * u, pal.accent2, 'Photo ring');
  K.slot(c, cx - r, cy - r, 2 * r, 2 * r, 'circle', k, 0, { icon: k.icon ?? 'lucide:dog' });
  K.chip(c, k.brand ?? '', cx, cy + r - 2 * u, 2.6 * u, pal.accent, pal.onAccent, 'center', 'Brand');
  const hb = K.lines(c, M, W - 2 * M, cy + r + 6 * u, cy + r + 34 * u, [
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.4 * u });
  const items = k.items ?? [];
  let x = 0, y = hb.bottom + 4 * u;
  const rows: Obj[][][] = [[]];
  for (const it of items) {
    const p = pill(c, it, { x, y, size: 2.8 * u, bg: pal.surface, color: pal.ink, name: 'Service', role: 'body', stroke: undefined, radius: 3 * u, padX: 2.4 * u, padY: 1.3 * u });
    const ic = c.icon('lucide:bone', 0, 0, 2.6 * u, pal.accent, 'Service icon');
    const w = p[0].w + 3.4 * u;
    if (x + w > W - 2 * M && x > 0) { x = 0; y += p[0].h + 1.8 * u; rows.push([]); }
    p[0].x = M + x; p[0].y = y; p[0].w = w; p[1].x = M + x + 2.4 * u + 3.4 * u; p[1].y = y + 1.3 * u;
    ic.x = M + x + 2 * u; ic.y = y + (p[0].h - 2.6 * u) / 2;
    c.front(ic);
    rows[rows.length - 1]!.push([p[0], p[1], ic]);
    x += w + 1.8 * u;
  }
  for (const row of rows) { const fl = row.flat(); if (!fl.length) continue; const a = Math.min(...fl.map((o) => o.x)), b = Math.max(...fl.map((o) => o.x + o.w)); const dx = (W - (b - a)) / 2 - a; for (const o of fl) o.x += dx; }
  const fy = H - M - 10 * u;
  if (k.cta) pill(c, k.cta, { x: W / 2, y: fy - 9 * u, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' });
  K.details(c, k, { x0: M, x1: W - M, y: fy + 3 * u, size: 2.5 * u, color: pal.ink, iconColor: pal.accent });
}

/* 20. Report-card flyer (tutors, music, swim): subjects table with level dots and an A+ stamp. items: "Subject|levels (1-5)|note" */
export function k4FlyerReport(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg2);
  c.rect(M * 0.6, M * 0.6, W - 1.2 * M, H - 1.2 * M, pal.surface, 'Card', { shadow: K.soft(c, 0.12, 0.6, 2) });
  c.rect(M * 0.6, M * 0.6, W - 1.2 * M, 3 * u, pal.accent, 'Card top band');
  const hb = K.lines(c, M + 2 * u, W * 0.62, M + 5 * u, M + 34 * u, [
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 8.5 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.2 * u });
  const sr = 12 * u, sx = W - M - 2 * u - sr, sy = M + 5 * u + sr + 4 * u;
  c.path(sx - sr, sy - sr, 2 * sr, 2 * sr, K.ringD(sr, sr, sr, 0.8 * u) + K.ringD(sr, sr, sr * 0.8, 0.3 * u), pal.accent2 === '#e4e4e7' ? pal.accent : pal.accent, 'Stamp rings', { rot: -12 });
  const gt = c.text(K.lab(k, 'grade', 'A+'), { x: sx - sr * 0.7, y: 0, w: sr * 1.4, size: 9 * u, role: 'head', name: 'Grade', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  K.vc(gt, sy); gt.rot = -12;
  const rows = K.rowsOf(k);
  const top = Math.max(hb.bottom, sy + sr) + 5 * u, foot = 16 * u, bottom = H - M - foot;
  const cols = K.lab(k, 'cols', 'Subject|Levels|Format').split('|');
  const x0 = M + 2 * u, x1 = W - M - 2 * u, w = x1 - x0;
  const cw = [w * 0.38, w * 0.3, w * 0.32];
  const hh = 6 * u;
  c.rect(x0, top, w, hh, pal.ink, 'Table header');
  let cx = x0;
  cols.forEach((t, i) => { K.vc(c.text(t, { x: cx + 1.4 * u, y: 0, w: cw[i]! - 2.8 * u, size: 2.2 * u, role: 'label', name: 'Column', color: K.ink(c, pal.ink), maxLines: 1 }), top + hh / 2); cx += cw[i]!; });
  const rh = Math.min((bottom - top - hh) / rows.length, 11 * u);
  rows.forEach(([sub, lv, note], r) => {
    const y = top + hh + r * rh;
    c.rect(x0, y + rh - 0.15 * u, w, 0.15 * u, pal.deco, 'Row line');
    K.vc(c.text(sub ?? '', { x: x0 + 1.4 * u, y: 0, w: cw[0]! - 2.8 * u, size: 3 * u, role: 'head', name: 'Subject', color: pal.ink, maxLines: 1 }), y + rh / 2);
    const n = Number(lv ?? 3), ds = 2.4 * u;
    for (let i = 0; i < 5; i++) c.circle(x0 + cw[0]! + 1.4 * u + ds / 2 + i * ds * 1.5, y + rh / 2, ds / 2, i < n ? pal.accent : pal.deco, 'Level dot');
    K.vc(c.text(note ?? '', { x: x0 + cw[0]! + cw[1]! + 1.4 * u, y: 0, w: cw[2]! - 2.8 * u, size: 2.4 * u, name: 'Format', color: pal.muted, maxLines: 2 }), y + rh / 2);
  });
  const fy = H - M - foot + 3 * u;
  if (k.cta) pill(c, k.cta, { x: x0, y: fy, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' });
  K.lines(c, W / 2, x1 - W / 2, fy - 1 * u, fy + 10 * u, [
    { s: k.phone, size: 3.4 * u, role: 'num', color: pal.ink, lines: 1, name: 'Phone' },
    { s: k.web, size: 2.3 * u, color: pal.muted, lines: 1, name: 'Website' },
  ], { align: 'right', anchor: 'middle', gap: 0.4 * u });
}

/* 21. Vendor collage flyer (weddings, events): three offset photos, elegant text, booking date pills. labels.dates "Jun|Jul|Sep" */
export function k4FlyerVendor(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const pw = W * 0.44, phh = H * 0.22;
  c.rect(M + 3 * u, M + 3 * u, pw, phh, pal.deco, 'Photo backing');
  K.slot(c, M, M, pw, phh, 'none', k, 0);
  K.slot(c, W - M - pw * 0.86, M + phh * 0.35, pw * 0.86, phh * 0.9, 'none', k, 1, { icon: k.icons?.[1] });
  const sw = pw * 0.52;
  c.rect(W / 2 - sw / 2 - 1 * u, M + phh * 0.95 - 1 * u, sw + 2 * u, sw * 0.8 + 2 * u, pal.surface, 'Photo frame');
  K.slot(c, W / 2 - sw / 2, M + phh * 0.95, sw, sw * 0.8, 'none', k, 2, { icon: k.icons?.[2] });
  const ty = M + phh * 0.95 + sw * 0.8 + 6 * u;
  const hb = K.lines(c, M, W - 2 * M, ty, ty + 36 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 10 * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 4, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.4 * u });
  const items = k.items ?? [];
  const lw = W - 2 * M;
  const fy0 = H - M - 12 * u;
  c.fitStack((s) => {
    const out: Obj[][] = [];
    for (const it of items) { const t = c.text(it, { x: M, y: 0, w: lw, size: 2.8 * u * s, name: 'Offer', color: pal.ink, align: 'center', maxLines: 1 }); const sw2 = 3 * u; out.push([t, c.path(W / 2 - sw2 / 2, t.h + 0.6 * u, sw2, 0.9 * u, K.poly([[0, 0.45 * u], [sw2 / 2, 0], [sw2, 0.45 * u], [sw2 / 2, 0.9 * u]]), pal.accent, 'Diamond')]); }
    return out;
  }, { y0: hb.bottom + 2 * u, y1: fy0 - 11 * u, gap: (s) => 1.4 * u * s, anchor: 'middle' });
  const dates = K.lab(k, 'dates').split('|').filter(Boolean);
  const fy = H - M - 12 * u;
  if (dates.length) {
    K.tx(c, K.lab(k, 'datesTitle', 'Dates still open'), M, fy - 9 * u, lw, 2.2 * u, pal.muted, { role: 'label', align: 'center', lines: 1, name: 'Dates title' });
    const g: Obj[] = [];
    let x = 0;
    for (const d of dates) { const p = pill(c, d, { x, y: fy - 4.4 * u, size: 2.4 * u, bg: 'none' === d ? pal.bg : pal.bg, color: pal.accent, name: 'Date', stroke: pal.accent }); g.push(...p); x = p[0].x + p[0].w + 1.6 * u; }
    const a = Math.min(...g.map((o) => o.x)), b = Math.max(...g.map((o) => o.x + o.w)); for (const o of g) o.x += (W - (b - a)) / 2 - a;
  }
  K.details(c, k, { x0: M, x1: W - M, y: fy + 5 * u, size: 2.4 * u, color: pal.ink, iconColor: pal.accent });
}

/* 22. Rack card (A5 / DL): photo top with wave edge, brand chip, headline, icon features, address + QR, CTA band. items: "icon|text" */
export function k4RackCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = (narrow ? 7 : 7) * u;
  c.bg(pal.bg);
  const ph = H * 0.4;
  K.slot(c, 0, 0, W, ph, 'none', k);
  c.path(0, ph - 8 * u, W, 9 * u, `M0 ${6 * u}C${W * 0.3} 0 ${W * 0.6} ${10 * u} ${W} ${3 * u}V${9 * u}H0Z`, pal.bg, 'Wave edge');
  K.chip(c, k.brand ?? '', M, M, (narrow ? 3.2 : 2.6) * u, pal.accent, pal.onAccent, 'left', 'Brand');
  const ctaH = (narrow ? 12 : 11) * u;
  const hb = K.lines(c, M, W - 2 * M, ph + 2 * u, ph + (narrow ? 34 : 26) * u, [
    { s: k.kicker, size: (narrow ? 3 : 2.4) * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (narrow ? 10 : 8.5) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.4 : 2.8) * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'top', gap: 1.2 * u });
  const rows = K.rowsOf(k);
  const qs = (narrow ? 20 : 15) * u;
  const y1 = H - ctaH - qs - 6 * u;
  c.fitStack((s) => {
    const out: Obj[][] = [];
    for (const [ic, t] of rows) {
      const ds = (narrow ? 7 : 6) * u * s;
      const g: Obj[] = [c.circle(M + ds / 2, ds / 2, ds / 2, pal.dark ? pal.surface : pal.bg2, 'Feature disc'), c.icon(ic ?? 'lucide:check', M + ds * 0.22, ds * 0.22, ds * 0.56, pal.accent, 'Feature icon')];
      const tt = c.text(t ?? '', { x: M + ds + 2.4 * u, y: 0, w: W - 2 * M - ds - 2.4 * u, size: (narrow ? 3.4 : 2.8) * u * s, name: 'Feature', color: pal.ink, maxLines: 2 });
      K.vc(tt, ds / 2); g.push(tt);
      out.push(g);
    }
    return out;
  }, { y0: hb.bottom + 3 * u, y1, gap: (s) => 1.6 * u * s, anchor: 'middle' });
  const qy = H - ctaH - qs - 3 * u;
  K.qr(c, W - M - qs, qy, qs, pal.ink, '#ffffff');
  K.lines(c, M, W - 2 * M - qs - 3 * u, qy, qy + qs, [
    { s: k.place, size: (narrow ? 3 : 2.5) * u, color: pal.ink, lines: 2, name: 'Address' },
    { s: k.time, size: (narrow ? 2.9 : 2.4) * u, color: pal.muted, lines: 2, name: 'Hours' },
    { s: k.web, size: (narrow ? 2.9 : 2.4) * u, color: pal.accent, lines: 1, name: 'Website' },
  ], { anchor: 'middle', gap: 0.6 * u });
  c.rect(0, H - ctaH, W, ctaH, pal.accent, 'CTA band');
  K.vc(c.text([k.cta, k.phone].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: (narrow ? 3.4 : 3) * u, role: 'head', name: 'Call to action', color: pal.onAccent, align: 'center', maxLines: 2 }), H - ctaH / 2);
}

/* 23. Stacked rack card: three photo bands with caption strips, header and contact footer. items: "Caption|detail" */
export function k4RackStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = 6 * u;
  c.bg(pal.bg);
  const hb = K.lines(c, M, W - 2 * M, M, M + (narrow ? 36 : 28) * u, [
    { s: k.brand, size: (narrow ? 3 : 2.4) * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (narrow ? 10 : 8.5) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.3 : 2.7) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'top', gap: 1.2 * u, align: 'center' });
  const rows = K.rowsOf(k).slice(0, 3);
  const foot = (narrow ? 16 : 13) * u;
  const y0 = hb.bottom + 3 * u, y1 = H - foot, gap = 2 * u;
  const bh = (y1 - y0 - (rows.length - 1) * gap) / rows.length;
  rows.forEach(([cap, det], i) => {
    const y = y0 + i * (bh + gap);
    K.slot(c, M, y, W - 2 * M, bh, 'rounded', k, i);
    const sh = (narrow ? 11 : 9) * u, sw = (W - 2 * M) * 0.7;
    const sx = i % 2 ? W - M - sw - 2 * u : M + 2 * u;
    c.rect(sx, y + bh - sh - 2 * u, sw, sh, pal.surface, 'Caption strip', { radius: 1.4 * u, shadow: K.soft(c, 0.15, 0.4, 1.2) });
    K.lines(c, sx + 2 * u, sw - 4 * u, y + bh - sh - 2 * u, y + bh - 2 * u, [
      { s: cap, size: (narrow ? 3.6 : 3) * u, role: 'head', color: pal.ink, lines: 1, name: 'Caption' },
      { s: det, size: (narrow ? 2.8 : 2.3) * u, color: pal.muted, lines: 1, name: 'Caption detail' },
    ], { anchor: 'middle', gap: 0.2 * u });
  });
  c.rect(0, H - foot + 3 * u, W, foot - 3 * u, pal.accent, 'Footer band');
  K.lines(c, M, W - 2 * M, H - foot + 3 * u, H, [
    { s: k.cta, size: (narrow ? 3.4 : 2.8) * u, role: 'head', color: pal.onAccent, lines: 1, name: 'Call to action' },
    { s: [k.phone, k.web].filter(Boolean).join('  ·  '), size: (narrow ? 2.8 : 2.3) * u, color: pal.onAccent, lines: 1, name: 'Contact' },
  ], { anchor: 'middle', align: 'center', gap: 0.4 * u });
}

/* 24. Event poster: huge left-aligned headline, date badge disc, vertical side label, thin grid lines, details block. */
export function k4PosterEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  for (let i = 1; i < 4; i++) c.rect(W * (i / 4), 0, 0.12 * u, H, K.withAlpha(pal.muted, 0.25), 'Grid line');
  c.rect(0, H * 0.62, W, 0.12 * u, K.withAlpha(pal.muted, 0.25), 'Grid line');
  const ic = W * 0.5;
  c.icon(k.icon ?? 'lucide:mic', W - ic * 0.85, H * 0.06, ic, K.withAlpha(pal.accent2, 0.35), 'Big icon');
  const br = 15 * u;
  c.circle(M + br, M + br, br, pal.accent, 'Date badge');
  K.lines(c, M + br * 0.2, br * 1.6, M + br * 0.3, M + br * 1.7, [
    { s: K.lab(k, 'month', 'Nov'), size: 3.2 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Month' },
    { s: K.lab(k, 'dd', '21'), size: 11 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Day', lineH: 0.95 },
  ], { align: 'center', anchor: 'middle', gap: 0 });
  const side = c.text(k.brand ?? '', { x: 0, y: 0, w: H * 0.4, size: 2.6 * u, role: 'label', name: 'Side label', color: pal.muted, maxLines: 1, ls: 0.3 });
  c.hug(side); side.rot = 90; side.x = W - M + 1 * u - side.w / 2 - side.h / 2; side.y = H * 0.55 - side.h / 2;
  c.overlapOk.add(side.id);
  K.lines(c, M, W - 2 * M - 4 * u, H * 0.3, H * 0.6, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 20 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', lineH: 0.92 },
  ], { anchor: 'bottom', gap: 2 * u });
  const b = K.lines(c, M, W * 0.62, H * 0.65, H - M - 12 * u, [
    { s: k.sub, size: 3.4 * u, color: pal.ink, lines: 4, name: 'Subheading' },
  ], { anchor: 'top' });
  const rows = K.detailRows(k, 4);
  let y = b.bottom + 3 * u;
  for (const r of rows) { c.icon(r.icon, M, y, 3.4 * u, pal.accent, 'Detail icon'); const t = c.text(r.text, { x: M + 5 * u, y, w: W * 0.6, size: 2.9 * u, name: 'Detail', color: pal.ink, maxLines: 1 }); K.vc(t, y + 1.7 * u); y += 5.4 * u; }
  if (k.price || k.cta) {
    const pr = 13 * u;
    c.path(W - M - 2 * pr, H - M - 2 * pr, 2 * pr, 2 * pr, K.sealD(2 * pr, 2 * pr, 26, 0.9), pal.accent2, 'Price seal');
    K.lines(c, W - M - 2 * pr + pr * 0.25, pr * 1.5, H - M - 2 * pr + pr * 0.3, H - M - pr * 0.3, [
      { s: k.price, size: 6 * u, role: 'num', color: K.ink(c, pal.accent2), lines: 1, name: 'Price' },
      { s: k.cta, size: 2.2 * u, role: 'label', color: K.ink(c, pal.accent2), lines: 2, name: 'Call to action' },
    ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  }
}

/* 25. Plate poster: dish photo in a plate rim with fork and knife, curved kicker, headline and price under. */
export function k4PosterPlate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.dotsD(W, H, 6 * u, 0.5 * u), K.withAlpha(pal.onAccent, 0.12), 'Table dots');
  const R = W * 0.3, cx = W / 2, cy = H * 0.36;
  c.circle(cx, cy + 1.5 * u, R + 5 * u, K.withAlpha('#000000', 0.18), 'Plate shadow');
  c.circle(cx, cy, R + 5 * u, '#ffffff', 'Plate rim');
  c.path(cx - R - 2.6 * u, cy - R - 2.6 * u, 2 * R + 5.2 * u, 2 * R + 5.2 * u, K.ringD(R + 2.6 * u, R + 2.6 * u, R + 2.6 * u, 0.3 * u), K.withAlpha('#000000', 0.08), 'Plate groove');
  K.slot(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k);
  const fw = 7 * u, fh = R * 1.8;
  c.path(cx - R - 14 * u, cy - fh / 2, fw, fh, K.forkD(fw, fh), K.withAlpha(pal.onAccent, 0.9), 'Fork');
  c.path(cx + R + 7 * u, cy - fh / 2, fw, fh, K.knifeD(fw, fh), K.withAlpha(pal.onAccent, 0.9), 'Knife');
  if (k.kicker) K.arcText(c, k.kicker, { cx, cy, R: R + 8 * u, top: true, size: 3 * u, color: pal.onAccent, maxDeg: 120, ls: 0.25 });
  K.lines(c, M, W - 2 * M, cy + R + 12 * u, H - M - 14 * u, [
    { s: k.head, size: 13 * u, role: 'script', color: pal.onAccent, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3.4 * u, color: pal.onAccent, lines: 3, name: 'Subheading' },
    { s: k.price, size: 7 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Price' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u });
  c.rect(M, H - M - 9 * u, W - 2 * M, 0.2 * u, K.withAlpha(pal.onAccent, 0.5), 'Footer rule');
  const ft = c.text([k.brand, k.time, k.place].filter(Boolean).join('  ·  '), { x: M, y: H - M - 6 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Footer', color: pal.onAccent, align: 'center', maxLines: 1 });
  void ft;
}

/* 26. Retreat poster: sunset gradient arch with sun disc and ridge silhouette, title under, info grid. labels.info pairs */
export function k4PosterRetreat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  const aw = W - 2 * M, ah = H * 0.42;
  const arch = K.archMask(aw, ah);
  c.rect(M, M, aw, ah, lin(180, K.mix(pal.accent2, '#ffffff', 0.35), pal.accent2, pal.accent), 'Sky', { mask: { d: arch } });
  c.circle(W / 2, M + ah * 0.55, aw * 0.18, K.mix('#ffffff', pal.accent2, 0.3), 'Sun');
  c.path(M, M + ah * 0.55, aw, ah * 0.45, K.ridgeD(aw, ah * 0.45), K.dk(pal.accent, 0.35), 'Far ridge');
  c.path(M, M + ah * 0.7, aw, ah * 0.3, K.hillsD(aw, ah * 0.3, ah * 0.12, 3), K.dk(pal.accent, 0.55), 'Near hills');
  const hb = K.lines(c, M, W - 2 * M, M + ah + 5 * u, M + ah + 36 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.4 * u });
  const info = K.lab(k, 'info').split('|');
  const n = Math.floor(info.length / 2), cols = Math.min(n, 3), nr = Math.ceil(n / cols);
  const ftop = H - M - 10 * u;
  const gy = hb.bottom + 3 * u, cw = (W - 2 * M) / cols, rh = Math.min(nr > 1 ? 11 * u : 13 * u, (ftop - gy - 1 * u) / nr);
  for (let i = 0; i < n; i++) {
    const x = M + (i % cols) * cw, y = gy + Math.floor(i / cols) * rh;
    K.lines(c, x + 1 * u, cw - 2 * u, y, y + rh - 2 * u, [
      { s: info[2 * i], size: 2.3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Info label' },
      { s: info[2 * i + 1], size: 3.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Info value' },
    ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
    if (i % cols) c.rect(x, y + 2 * u, 0.2 * u, rh - 6 * u, pal.deco, 'Info divider');
  }
  const fy = ftop;
  K.lines(c, M, W - 2 * M, fy, H - M, [
    { s: k.cta, size: 3.4 * u, role: 'head', color: pal.accent, lines: 1, name: 'Call to action' },
    { s: [k.phone, k.web].filter(Boolean).join('  ·  '), size: 2.6 * u, color: pal.ink, lines: 1, name: 'Contact' },
  ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
}

/* 27. Hiring poster: giant word, role tags, perks with icons, apply QR. items: roles; labels.perks "icon:text|…" */
export function k4PosterHiring(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.accent2);
  c.rect(M * 0.5, M * 0.5, W - M, H - M, pal.bg, 'Panel', { radius: 3 * u });
  const big = c.text(K.lab(k, 'big', 'Hiring'), { x: M, y: M + 10 * u, w: W - 2 * M, size: 26 * u, role: 'head', name: 'Big word', color: pal.accent, maxLines: 1, lineH: 0.9 });
  void big;
  K.tx(c, k.kicker ?? 'We’re', M, M + 2 * u, W - 2 * M, 5 * u, pal.ink, { role: 'script', lines: 1, name: 'Kicker' });
  const hb = K.lines(c, M, W - 2 * M, big.y + big.h + 3 * u, big.y + big.h + 26 * u, [
    { s: k.head, size: 6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'top', gap: 1.2 * u });
  let x = M, y = hb.bottom + 4 * u;
  for (const r of k.items ?? []) {
    const p = pill(c, r, { x, y, size: 3 * u, bg: pal.ink, color: K.ink(c, pal.ink), name: 'Role', role: 'head', radius: 1.2 * u });
    if (p[0].x + p[0].w > W - M && x > M) { x = M; y += p[0].h + 1.6 * u; p[0].x = x; p[1].x = x + 2.7 * u; p[0].y = y; p[1].y = y + 1.5 * u; }
    x = p[0].x + p[0].w + 1.6 * u;
  }
  const perks = K.lab(k, 'perks').split('|').filter(Boolean);
  const py = y + 12 * u, pw = (W - 2 * M) / 2;
  perks.forEach((p, i) => {
    const cut = p.lastIndexOf(':'), ic = p.slice(0, cut), t = p.slice(cut + 1);
    const xx = M + (i % 2) * pw, yy = py + Math.floor(i / 2) * 9 * u;
    c.circle(xx + 3 * u, yy + 3 * u, 3 * u, pal.dark ? pal.surface : pal.bg2, 'Perk disc');
    c.icon(ic ?? 'lucide:check', xx + 1.4 * u, yy + 1.4 * u, 3.2 * u, pal.accent, 'Perk icon');
    K.vc(c.text(t ?? '', { x: xx + 8 * u, y: 0, w: pw - 9 * u, size: 2.9 * u, name: 'Perk', color: pal.ink, maxLines: 2 }), yy + 3 * u);
  });
  const qs = 22 * u, qy = H - M - qs - 2 * u;
  K.qr(c, W - M - qs, qy, qs, pal.ink, '#ffffff');
  K.lines(c, M, W - 2 * M - qs - 4 * u, qy, qy + qs, [
    { s: k.cta ?? 'Scan to apply', size: 4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Call to action' },
    { s: k.email ?? k.web, size: 2.8 * u, color: pal.accent, lines: 1, name: 'Email' },
    { s: k.brand, size: 2.4 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
  ], { anchor: 'middle', gap: 0.8 * u });
}
