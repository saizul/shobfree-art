/**
 * W4-J corporate decks (16:9, 8–12 slides). Three new design systems — Corporate rail, KPI dark, Band header —
 * each rendering corporate slide kinds: cover, agenda, statement, about, numbers, services, timeline, chart, team,
 * swot, roadmap, table, kpi, funnel, process, end. u = 1 % of the slide height.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { avatar, chevron, contacts, dotsD, initials, mix, on, parts, plusGrid, pp, readable, ring, soft, stk, vc, withAlpha, arcsD, hatchD } from './w4j-kit.ts';

export interface JSlide {
  kind: 'cover' | 'agenda' | 'statement' | 'about' | 'numbers' | 'services' | 'timeline' | 'chart' | 'team' | 'swot' | 'roadmap' | 'table' | 'kpi' | 'funnel' | 'process' | 'end';
  head: string; sub?: string; kicker?: string; items?: string[]; stats?: { v: string; l: string }[]; photo?: string;
}
type Sys = 'corp' | 'kpi' | 'band';
interface Th { bg: string; ink: string; muted: string; acc: string; accFill: string; onAcc: string; card: string; cardInk: string; cardMuted: string; line: string; dark: boolean; acc2: string }
interface Box { x: number; y: number; w: number; h: number }

function mkTheme(c: Ctx, bg: string, card: string): Th {
  const p = c.pal;
  const dark = on(bg) === '#ffffff';
  const ink = dark ? '#ffffff' : (p.dark ? '#14161b' : p.ink);
  const muted = dark ? '#cfd3da' : (p.dark ? '#4a4f57' : p.muted);
  const cardDark = on(card) === '#ffffff';
  return {
    bg, dark, ink: readable(ink, bg, 7), muted: readable(muted, bg, 4.7), acc: readable(p.accent, bg, 4.7), accFill: p.accent, onAcc: p.onAccent,
    card, cardInk: cardDark ? '#ffffff' : (p.dark ? '#14161b' : p.ink), cardMuted: readable(cardDark ? '#d1d5db' : (p.dark ? '#4a4f57' : p.muted), card, 4.7),
    line: withAlpha(dark ? '#ffffff' : '#000000', 0.14), acc2: p.accent2,
  };
}
function theme(c: Ctx, sys: Sys): Th {
  const p = c.pal;
  if (sys === 'kpi') { const b = p.dark ? p.bg : mix(p.ink, '#0b0d12', 0.55); return mkTheme(c, b, mix(b, '#ffffff', 0.07)); }
  if (sys === 'band') return mkTheme(c, p.dark ? '#f6f7f9' : mix(p.bg, '#ffffff', 0.4), '#ffffff');
  return mkTheme(c, '#ffffff', p.dark ? '#f3f4f6' : mix(p.bg, '#ffffff', 0.3));
}

/* ---------------- chrome ---------------- */
function chrome(c: Ctx, k: Copy, s: JSlide, n: number, total: number, sys: Sys, t: Th): Box {
  const { W, H, u } = c, p = c.pal;
  const M = 6 * u;
  if (sys === 'corp') {
    const rw = 7 * u;
    c.rect(0, 0, rw, H, p.dark ? p.bg : mix(p.ink, p.accent, 0.25), 'Side rail');
    c.rect(rw, 0, 0.5 * u, H, p.accent, 'Rail edge');
    vc(c.text(String(n).padStart(2, '0'), { x: 0, y: 0, w: rw, size: 2.6 * u, role: 'head', name: 'Slide number', color: '#ffffff', align: 'center', maxLines: 1 }), 6 * u);
    const sec = s.kicker ?? k.brand ?? '';
    if (sec) { const st = c.text(sec, { x: 0, y: 0, w: H * 0.5, size: 2 * u, role: 'label', name: 'Rail label', color: '#e5e7eb', maxLines: 1, extra: { rot: -90 } }); st.x = rw / 2 - st.w / 2; st.y = H - H * 0.28 - st.h / 2; c.overlapOk.add(st.id); }
    const x0 = rw + M;
    const h = c.text(s.head, { x: x0, y: 5.4 * u, w: W - x0 - M - 46 * u, size: 5.2 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    c.text(k.brand ?? '', { x: W - M - 44 * u, y: 6.4 * u, w: 44 * u, size: 2.2 * u, role: 'label', name: 'Footer brand', color: t.muted, align: 'right', maxLines: 1 });
    c.rect(x0, h.y + h.h + 2 * u, 10 * u, 0.6 * u, p.accent, 'Title underline');
    c.rect(x0, H - 4.4 * u, W - x0 - M, 0.12 * u, t.line, 'Footer rule');
    c.text(`${n} / ${total}`, { x: W - M - 20 * u, y: H - 3.6 * u, w: 20 * u, size: 1.9 * u, name: 'Page count', color: t.muted, align: 'right', maxLines: 1 });
    return { x: x0, y: h.y + h.h + 6 * u, w: W - x0 - M, h: H - 6 * u - (h.y + h.h + 6 * u) };
  }
  if (sys === 'kpi') {
    c.path(0, 0, W, H, plusGrid(W, H, 6 * u, 0.5 * u, 0.08 * u), withAlpha('#ffffff', 0.06), 'Grid pattern');
    c.circle(W, 0, 30 * u, withAlpha(p.accent, 0.18), 'Corner glow');
    if (s.kicker) c.text(s.kicker, { x: M, y: 5 * u, w: W * 0.6, size: 2.2 * u, role: 'label', name: 'Slide kicker', color: t.acc, maxLines: 1 });
    const h = c.text(s.head, { x: M, y: 8 * u, w: W * 0.72, size: 5.4 * u, role: 'head', name: 'Slide title', color: t.ink, maxLines: 1 });
    c.rect(W - M - 14 * u, 6 * u, 14 * u, 4.6 * u, withAlpha('#ffffff', 0.08), 'Number chip', { radius: 2.3 * u });
    vc(c.text(`${String(n).padStart(2, '0')}/${String(total).padStart(2, '0')}`, { x: W - M - 14 * u, y: 0, w: 14 * u, size: 2.2 * u, role: 'label', name: 'Slide number', color: t.muted, align: 'center', maxLines: 1 }), 8.3 * u);
    c.text(k.brand ?? '', { x: M, y: H - 5 * u, w: W * 0.4, size: 2 * u, role: 'label', name: 'Footer brand', color: t.muted, maxLines: 1 });
    return { x: M, y: h.y + h.h + 5 * u, w: W - 2 * M, h: H - 8 * u - (h.y + h.h + 5 * u) };
  }
  // band
  const bh = 17 * u;
  const band = p.dark ? p.bg : mix(p.ink, p.accent, 0.3);
  c.rect(0, 0, W, bh, band, 'Header band');
  c.path(W * 0.62, 0, W * 0.38, bh, hatchD(W * 0.38, bh, 2.4 * u, 0.25 * u), withAlpha('#ffffff', 0.1), 'Band hatch');
  c.rect(0, bh, W, 0.7 * u, p.accent, 'Band edge');
  const bi = on(band);
  if (s.kicker) c.text(s.kicker, { x: M, y: 3.6 * u, w: W * 0.6, size: 2.1 * u, role: 'label', name: 'Slide kicker', color: mix(bi, band, 0.12), maxLines: 1 });
  const h = c.text(s.head, { x: M, y: 0, w: W * 0.75, size: 5.2 * u, role: 'head', name: 'Slide title', color: bi, maxLines: 1 });
  vc(h, s.kicker ? 10.4 * u : bh / 2);
  vc(c.text(String(n), { x: W - M - 10 * u, y: 0, w: 10 * u, size: 4.4 * u, role: 'head', name: 'Slide number', color: mix(bi, band, 0.3), align: 'right', maxLines: 1 }), bh / 2);
  c.text(k.brand ?? '', { x: M, y: H - 4.6 * u, w: W * 0.4, size: 2 * u, role: 'label', name: 'Footer brand', color: t.muted, maxLines: 1 });
  return { x: M, y: bh + 5 * u, w: W - 2 * M, h: H - 7 * u - (bh + 5 * u) };
}

/* ---------------- covers & end ---------------- */
function cover(c: Ctx, k: Copy, s: JSlide, sys: Sys, end = false) {
  const { W, H, u } = c, p = c.pal, M = 7 * u;
  const brandCol = p.dark ? p.bg : mix(p.ink, p.accent, sys === 'band' ? 0.3 : 0.2);
  if (sys === 'corp') {
    c.bg('#ffffff');
    const split = W * 0.56;
    c.path(0, 0, split + 12 * u, H, pp([[0, 0], [split + 12 * u, 0], [split - 8 * u, H], [0, H]]), brandCol, 'Cover block');
    const ph = c.photoBg(split - 8 * u, 0, W - split + 8 * u, H, s.photo ?? 'city');
    if (ph) c.path(split - 8.5 * u, 0, 21 * u, H, pp([[0, 0], [20.5 * u, 0], [0.5 * u, H], [0, H]]), brandCol, 'Cover edge');
    else c.path(split, 0, W - split, H, dotsD(W - split, H, 3 * u, 0.4 * u), withAlpha(p.accent, 0.35), 'Cover dots');
    c.path(split + 10 * u, 0, 3 * u, H, pp([[2 * u, 0], [3 * u, 0], [-17 * u, H], [-18 * u, H]]), p.accent, 'Cover accent stripe');
    const bi = on(brandCol);
    c.text(k.brand ?? '', { x: M, y: M, w: split * 0.7, size: 2.6 * u, role: 'label', name: 'Brand', color: bi, maxLines: 1 });
    stk(c, M, split - 22 * u, M + 8 * u, H - M - 8 * u, [
      { s: s.kicker, size: 2.4 * u, role: 'label', color: readable(p.accent, brandCol, 4.7), name: 'Cover kicker' },
      { s: s.head, size: end ? 8 * u : 8.8 * u, role: 'head', color: bi, name: 'Cover title', lines: 3 },
      { s: s.sub, size: 2.8 * u, color: mix(bi, brandCol, 0.15), name: 'Cover subtitle', lines: 3 },
    ], { anchor: 'middle', gap: 2 * u });
    if (end) { const cs = contacts(k); if (cs.length) c.text(cs.map((x) => x.text).join('   ·   '), { x: M, y: H - M - 2 * u, w: split - 16 * u, size: 2.2 * u, name: 'Contacts', color: bi, maxLines: 1 }); }
    else c.text(s.items?.[0] ?? '', { x: M, y: H - M - 2 * u, w: split - 16 * u, size: 2.2 * u, role: 'label', name: 'Cover date', color: mix(bi, brandCol, 0.15), maxLines: 1 });
    return;
  }
  if (sys === 'kpi') {
    const b = p.dark ? p.bg : mix(p.ink, '#0b0d12', 0.55);
    c.bg(b);
    c.path(0, 0, W, H, plusGrid(W, H, 6 * u, 0.5 * u, 0.08 * u), withAlpha('#ffffff', 0.06), 'Grid pattern');
    c.path(W - 70 * u, H - 70 * u, 90 * u, 90 * u, arcsD(90 * u, 8, 0.25 * u), withAlpha(p.accent, 0.5), 'Cover arcs');
    c.circle(W - 22 * u, 26 * u, 9 * u, p.accent, 'Cover dot');
    c.circle(W - 22 * u, 26 * u, 4 * u, b, 'Cover dot hole');
    const bars = [0.35, 0.5, 0.42, 0.64, 0.58, 0.8, 0.95];
    bars.forEach((v, i) => c.rect(W - 74 * u + i * 6.5 * u, H - 10 * u - v * 34 * u, 4.4 * u, v * 34 * u, i === bars.length - 1 ? p.accent : withAlpha('#ffffff', 0.16), 'Cover bar', { radius: 0.8 * u }));
    c.text(k.brand ?? '', { x: M, y: M, w: W * 0.5, size: 2.4 * u, role: 'label', name: 'Brand', color: '#cfd3da', maxLines: 1 });
    stk(c, M, W * 0.58, M + 6 * u, H - M - 6 * u, [
      { s: s.kicker, size: 2.4 * u, role: 'label', color: readable(p.accent, b, 4.7), name: 'Cover kicker' },
      { s: s.head, size: 9 * u, role: 'head', color: '#ffffff', name: 'Cover title', lines: 3 },
      { s: s.sub, size: 2.8 * u, color: '#cfd3da', name: 'Cover subtitle', lines: 3 },
    ], { anchor: 'middle', gap: 2 * u });
    const foot = end ? contacts(k).map((x) => x.text).join('   ·   ') : s.items?.[0] ?? '';
    if (foot) c.text(foot, { x: M, y: H - M - 2 * u, w: W * 0.6, size: 2.2 * u, name: end ? 'Contacts' : 'Cover date', color: '#cfd3da', maxLines: 1 });
    return;
  }
  c.bg(brandCol);
  const bi = on(brandCol);
  c.circle(W * 0.8, H * 0.5, H * 0.62, withAlpha(p.accent, 0.9), 'Cover circle');
  c.circle(W * 0.8, H * 0.5, H * 0.42, brandCol, 'Cover circle inner');
  c.path(W * 0.8 - H * 0.3, H * 0.5 - H * 0.3, H * 0.6, H * 0.6, ring(H * 0.6, 0.3 * u), withAlpha(bi, 0.5), 'Cover ring');
  const ph = s.photo ? c.photo(W * 0.8 - H * 0.26, H * 0.24, H * 0.52, H * 0.52, 'circle', undefined, {}, s.photo) : null;
  void ph;
  c.rect(0, H - 2 * u, W, 2 * u, p.accent, 'Cover base');
  c.text(k.brand ?? '', { x: M, y: M, w: W * 0.5, size: 2.6 * u, role: 'label', name: 'Brand', color: bi, maxLines: 1 });
  stk(c, M, W * 0.52, M + 6 * u, H - M - 6 * u, [
    { s: s.kicker, size: 2.4 * u, role: 'label', color: mix(bi, brandCol, 0.1), name: 'Cover kicker' },
    { s: s.head, size: 9 * u, role: 'head', color: bi, name: 'Cover title', lines: 3 },
    { s: s.sub, size: 2.8 * u, color: mix(bi, brandCol, 0.12), name: 'Cover subtitle', lines: 3 },
  ], { anchor: 'middle', gap: 2 * u });
  const foot = end ? contacts(k).map((x) => x.text).join('   ·   ') : s.items?.[0] ?? '';
  if (foot) c.text(foot, { x: M, y: H - M - 3 * u, w: W * 0.6, size: 2.2 * u, name: end ? 'Contacts' : 'Cover date', color: mix(bi, brandCol, 0.12), maxLines: 1 });
}

/* ---------------- slide bodies ---------------- */
function body(c: Ctx, s: JSlide, b: Box, t: Th, sys: Sys) {
  const u = c.u, p = c.pal;
  const it = (s.items ?? []).map(parts);
  const card = (x: number, y: number, w: number, h: number, name: string) => c.rect(x, y, w, h, t.card, name, { radius: (sys === 'kpi' ? 1.6 : 1.2) * u, ...(sys === 'band' ? { shadow: soft(c, 0.08, 0.4, 1.4) } : {}), ...(sys === 'corp' ? { stroke: { c: t.line, w: 0.12 * u } } : {}) });
  switch (s.kind) {
    case 'agenda': {
      const cols = it.length > 4 ? 2 : 1, rowsN = Math.ceil(it.length / cols);
      const cw = (b.w - 4 * u * (cols - 1)) / cols, rh = Math.min(b.h / rowsN, 14 * u);
      it.forEach((r, i) => {
        const x = b.x + Math.floor(i / rowsN) * (cw + 4 * u), y = b.y + (i % rowsN) * rh;
        c.rect(x, y + rh - 0.12 * u, cw, 0.12 * u, t.line, 'Agenda rule');
        vc(c.text(String(i + 1).padStart(2, '0'), { x, y: 0, w: 9 * u, size: 4.4 * u, role: 'head', name: 'Agenda number', color: t.acc, maxLines: 1 }), y + rh / 2);
        const a = c.text(r[0], { x: x + 10 * u, y: 0, w: cw - 10 * u, size: 4 * u, role: 'head', name: 'Agenda item', color: t.ink, maxLines: 1 });
        const d = r[1] ? c.text(r[1], { x: x + 10 * u, y: 0, w: cw - 10 * u, size: 2.6 * u, name: 'Agenda detail', color: t.muted, maxLines: 1 }) : null;
        const hh = a.h + (d ? d.h : 0); a.y = y + rh / 2 - hh / 2; if (d) d.y = a.y + a.h;
      });
      break;
    }
    case 'statement': {
      const q = c.text(s.sub ?? '', { x: b.x + b.w * 0.08, y: 0, w: b.w * 0.84, size: 6 * u, role: 'head', name: 'Statement', color: t.ink, align: 'center', maxLines: 4, maxH: b.h * 0.7 });
      vc(q, b.y + b.h * 0.45);
      c.rect(b.x + b.w / 2 - 5 * u, q.y - 4 * u, 10 * u, 0.6 * u, t.accFill, 'Statement mark');
      if (s.items?.[0]) c.text(s.items[0], { x: b.x, y: q.y + q.h + 3 * u, w: b.w, size: 2.4 * u, role: 'label', name: 'Statement source', color: t.muted, align: 'center', maxLines: 1 });
      break;
    }
    case 'about': {
      const tw = b.w * 0.5;
      stk(c, b.x, tw, b.y, b.y + b.h, [
        { s: s.sub, size: 3.6 * u, color: t.ink, name: 'About text', lines: 7, lineH: 1.5 },
      ], {
        anchor: 'middle', gap: 3 * u,
        extra: (sc) => [it.map((r) => c.text('—  ' + r[0], { x: b.x, y: 0, w: tw, size: Math.max(3 * u * sc, c.minFont), name: 'About point', color: t.muted, maxLines: 2 }))].map((arr) => { let yy = 0; for (const o of arr) { o.y = yy; yy += o.h + 1 * u; } return arr; }),
      });
      const px = b.x + tw + 5 * u, pw = b.w - tw - 5 * u;
      c.photo(px, b.y, pw, b.h, 'rounded', undefined, {}, s.photo ?? 'workspace');
      break;
    }
    case 'numbers': {
      const st = s.stats ?? [];
      const n = Math.max(1, st.length), gap = 3 * u, cw = (b.w - gap * (n - 1)) / n, ch = Math.min(b.h * 0.7, 34 * u), y = b.y + (b.h - ch) / 2 - (s.sub ? 3 * u : 0);
      st.forEach((x, i) => {
        const cx = b.x + i * (cw + gap);
        if (sys === 'corp') c.rect(cx, y, 0.5 * u, ch, i === 0 ? t.accFill : t.line, 'Number rule');
        else card(cx, y, cw, ch, 'Number card');
        const pad = sys === 'corp' ? 3 * u : 3 * u;
        const v = c.text(x.v, { x: cx + pad, y: 0, w: cw - 2 * pad, size: 9 * u, role: 'head', name: 'Number value', color: i === 0 ? t.acc : (sys === 'corp' ? t.ink : t.cardInk), maxLines: 1 });
        const l = c.text(x.l, { x: cx + pad, y: 0, w: cw - 2 * pad, size: 2.9 * u, name: 'Number label', color: sys === 'corp' ? t.muted : t.cardMuted, maxLines: 3 });
        const hh = v.h + l.h + 1 * u; v.y = y + ch / 2 - hh / 2; l.y = v.y + v.h + 1 * u;
      });
      if (s.sub) c.text(s.sub, { x: b.x, y: b.y + b.h - 4 * u, w: b.w, size: 2.2 * u, name: 'Footnote', color: t.muted, maxLines: 1 });
      break;
    }
    case 'services': case 'process': {
      const n = Math.max(1, it.length), cols = Math.min(4, n), rowsN = Math.ceil(n / cols), gap = 2.4 * u;
      const cw = (b.w - gap * (cols - 1)) / cols, ch = Math.min((b.h - gap * (rowsN - 1)) / rowsN, 44 * u);
      const y0 = b.y + (b.h - (rowsN * ch + (rowsN - 1) * gap)) / 2;
      it.forEach((r, i) => {
        const x = b.x + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
        const ic = 7 * u;
        const chf = i === 0 ? t.accFill : mix(t.bg, t.accFill, Math.min(0.85, 0.25 + 0.15 * i));
        if (s.kind === 'process') c.path(x, y, cw, 8 * u, chevron(cw, 8 * u, 3 * u, i === 0), chf, 'Process chevron');
        else card(x, y, cw, ch, 'Service card');
        const ty = s.kind === 'process' ? y + 11 * u : y + 3 * u + ic + 2.4 * u;
        if (s.kind === 'process') vc(c.text(String(i + 1).padStart(2, '0'), { x: x + (i === 0 ? 2.2 : 4.4) * u, y: 0, w: cw * 0.5, size: 2.8 * u, role: 'head', name: 'Step number', color: i === 0 ? t.onAcc : on(chf), maxLines: 1 }), y + 4 * u);
        else { c.rect(x + 3 * u, y + 3 * u, ic, ic, withAlpha(t.accFill, 0.16), 'Service icon bg', { radius: 1.4 * u }); c.icon(r[0] || 'lucide:star', x + 3 * u + ic * 0.2, y + 3 * u + ic * 0.2, ic * 0.6, t.dark ? t.acc : readable(p.accent, t.card, 3.2), 'Service icon'); }
        const title = s.kind === 'process' ? r[0] : r[1];
        const text = s.kind === 'process' ? r[1] : r[2];
        const inkC = s.kind === 'process' ? t.ink : t.cardInk, mutC = s.kind === 'process' ? t.muted : t.cardMuted;
        c.fitStack((sc) => [
          c.text(title, { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 3.8 * u * sc, role: 'head', name: 'Card title', color: inkC, maxLines: 2 }),
          text ? c.text(text, { x: x + 3 * u, y: 0, w: cw - 6 * u, size: Math.max(2.9 * u * sc, c.minFont), name: 'Card text', color: mutC, maxLines: 4 }) : null,
        ], { y0: ty, y1: y + ch - 2.4 * u, gap: () => 0.8 * u, anchor: 'top' });
      });
      break;
    }
    case 'timeline': {
      const n = Math.max(1, it.length), cw = b.w / n, ly = b.y + b.h * 0.42;
      c.rect(b.x, ly - 0.2 * u, b.w, 0.4 * u, t.line, 'Timeline line');
      it.forEach((r, i) => {
        const cx = b.x + i * cw + cw / 2;
        c.circle(cx, ly, 1.6 * u, i === n - 1 ? t.accFill : t.bg, 'Timeline dot', { stroke: { c: p.accent, w: 0.4 * u } });
        const yr = c.text(r[0], { x: cx - cw / 2, y: 0, w: cw, size: 4.4 * u, role: 'head', name: 'Milestone year', color: i === n - 1 ? t.acc : t.ink, align: 'center', maxLines: 1 });
        yr.y = ly - 4 * u - yr.h;
        const a = c.text(r[1], { x: cx - cw / 2 + 1 * u, y: ly + 4 * u, w: cw - 2 * u, size: 3.4 * u, role: 'head', name: 'Milestone title', color: t.ink, align: 'center', maxLines: 2 });
        if (r[2]) c.text(r[2], { x: cx - cw / 2 + 1 * u, y: a.y + a.h + 0.6 * u, w: cw - 2 * u, size: 2.7 * u, name: 'Milestone text', color: t.muted, align: 'center', maxLines: 3 });
      });
      break;
    }
    case 'chart': {
      const cwid = b.w * 0.62;
      const data = it.map((r) => ({ l: r[0]!, v: Number((r[1] ?? '0').replace(/[^\d.]/g, '')) || 0, s: r[1] }));
      const max = Math.max(...data.map((d) => d.v), 1) * 1.12;
      const n = data.length, gw = cwid / n, bw = gw * 0.56, chH = b.h - 8 * u;
      for (let g = 0; g <= 3; g++) c.rect(b.x, b.y + 3 * u + chH - (chH * g) / 3, cwid, 0.1 * u, t.line, 'Grid line');
      data.forEach((d, i) => {
        const bh = (d.v / max) * chH, x = b.x + i * gw + (gw - bw) / 2, y = b.y + 3 * u + chH - bh;
        c.rect(x, y, bw, bh, i === n - 1 ? t.accFill : withAlpha(t.accFill, 0.35), 'Bar', { radius: 0.6 * u });
        c.text(d.s ?? '', { x: b.x + i * gw, y: y - 3.6 * u, w: gw, size: 2.8 * u, role: 'head', name: 'Bar value', color: t.ink, align: 'center', maxLines: 1 });
        c.text(d.l, { x: b.x + i * gw, y: b.y + 3.6 * u + chH, w: gw, size: 2.5 * u, name: 'Bar label', color: t.muted, align: 'center', maxLines: 1 });
      });
      const sx = b.x + cwid + 5 * u, sw = b.w - cwid - 5 * u;
      card(sx, b.y, sw, b.h, 'Takeaway card');
      stk(c, sx + 3 * u, sw - 6 * u, b.y + 3 * u, b.y + b.h - 3 * u, [
        { s: s.kicker ? 'Takeaway' : 'Key insight', size: 2.2 * u, role: 'label', color: t.dark ? t.acc : readable(p.accent, t.card, 4.7), name: 'Takeaway label' },
        { s: s.sub, size: 3.4 * u, role: 'head', color: t.cardInk, name: 'Takeaway', lines: 6 },
      ], { anchor: 'middle', gap: 1.4 * u });
      break;
    }
    case 'team': {
      const n = Math.max(1, it.length), gap = 2.4 * u, cw = (b.w - gap * (n - 1)) / n;
      const r = Math.min(cw * 0.26, b.h * 0.2);
      it.forEach((m, i) => {
        const x = b.x + i * (cw + gap), cy = b.y + b.h * 0.34;
        if (sys !== 'corp') card(x, b.y, cw, b.h, 'Team card');
        avatar(c, x + cw / 2, cy, r, m[0]!, [p.accent, mix(p.accent2, '#000000', 0.2), mix(p.accent, p.ink, 0.5), mix(p.accent2, p.ink, 0.4)][i % 4]!);
        const inkC = sys === 'corp' ? t.ink : t.cardInk, mutC = sys === 'corp' ? t.muted : t.cardMuted;
        const a = c.text(m[0], { x: x + 1.5 * u, y: cy + r + 3 * u, w: cw - 3 * u, size: 3.4 * u, role: 'head', name: 'Member name', color: inkC, align: 'center', maxLines: 1 });
        const rl = c.text(m[1] ?? '', { x: x + 1.5 * u, y: a.y + a.h + 0.4 * u, w: cw - 3 * u, size: 2.4 * u, role: 'label', name: 'Member role', color: sys === 'corp' ? t.acc : (t.dark ? t.acc : readable(p.accent, t.card, 4.7)), align: 'center', maxLines: 1 });
        if (m[2]) c.text(m[2], { x: x + 1.5 * u, y: rl.y + rl.h + 1 * u, w: cw - 3 * u, size: 2.6 * u, name: 'Member bio', color: mutC, align: 'center', maxLines: 3 });
      });
      break;
    }
    case 'swot': {
      const gap = 2 * u, cw = (b.w - gap) / 2, ch = (b.h - gap) / 2;
      const cols = [p.accent, mix(p.accent2, '#000000', 0.15), mix(p.accent, p.ink, 0.5), '#9ca3af'];
      it.slice(0, 4).forEach((q, i) => {
        const x = b.x + (i % 2) * (cw + gap), y = b.y + Math.floor(i / 2) * (ch + gap);
        card(x, y, cw, ch, 'Quadrant');
        c.rect(x, y, 1 * u, ch, cols[i]!, 'Quadrant accent', { radius: 0.5 * u });
        const lt = c.text(q[0], { x: x + 3.4 * u, y: y + 2.4 * u, w: cw - 6 * u, size: 3.8 * u, role: 'head', name: 'Quadrant title', color: t.cardInk, maxLines: 1 });
        const pts = (q[1] ?? '').split(';').map((x) => x.trim()).filter(Boolean);
        c.fitStack((sc) => pts.map((pt) => c.text('•  ' + pt, { x: x + 3.4 * u, y: 0, w: cw - 6 * u, size: Math.max(3 * u * sc, c.minFont), name: 'Quadrant point', color: t.cardMuted, maxLines: 2 })), { y0: lt.y + lt.h + 1.4 * u, y1: y + ch - 2 * u, gap: () => 0.6 * u, anchor: 'top' });
      });
      break;
    }
    case 'roadmap': {
      const qs = (s.sub ?? 'Q1|Q2|Q3|Q4').split('|');
      const lw = b.w * 0.24, gw = b.w - lw, qw = gw / qs.length;
      qs.forEach((q, i) => {
        c.rect(b.x + lw + i * qw, b.y, 0.12 * u, b.h, t.line, 'Quarter line');
        c.text(q, { x: b.x + lw + i * qw, y: b.y, w: qw, size: 2.4 * u, role: 'label', name: 'Quarter', color: t.muted, align: 'center', maxLines: 1 });
      });
      const n = Math.max(1, it.length), rh = Math.min((b.h - 6 * u) / n, 11 * u);
      it.forEach((r, i) => {
        const y = b.y + 6 * u + i * rh;
        vc(c.text(r[0], { x: b.x, y: 0, w: lw - 2 * u, size: 3 * u, role: 'head', name: 'Workstream', color: t.ink, maxLines: 1 }), y + rh / 2);
        const a = Number(r[1] ?? 1) - 1, e = Number(r[2] ?? 2);
        const col = [p.accent, mix(p.accent2, '#000000', 0.15), mix(p.accent, p.ink, 0.45), mix(p.accent, '#ffffff', 0.3)][i % 4]!;
        const bx = b.x + lw + a * qw + 0.6 * u, bw = (e - a) * qw - 1.2 * u, bh = rh * 0.56;
        c.rect(bx, y + rh / 2 - bh / 2, bw, bh, col, 'Roadmap bar', { radius: bh / 2 });
        if (r[3]) vc(c.text(r[3], { x: bx + 1.6 * u, y: 0, w: bw - 3.2 * u, size: 2 * u, name: 'Roadmap label', color: on(col), maxLines: 1, minSize: c.minFont }), y + rh / 2);
      });
      break;
    }
    case 'table': {
      const rowsT = it, cols = Math.max(...rowsT.map((r) => r.length), 1);
      const rh = Math.min(b.h / Math.max(1, rowsT.length), 11 * u), cw0 = b.w * 0.34, cw = (b.w - cw0) / Math.max(1, cols - 1);
      rowsT.forEach((r, i) => {
        const y = b.y + i * rh, hdr = i === 0;
        if (hdr) c.rect(b.x, y, b.w, rh, t.accFill, 'Table header', { radius: 0.8 * u });
        else if (i % 2 === 0) c.rect(b.x, y, b.w, rh, withAlpha(t.dark ? '#ffffff' : '#000000', 0.04), 'Table stripe');
        r.forEach((cell, j) => {
          const x = j === 0 ? b.x + 2 * u : b.x + cw0 + (j - 1) * cw;
          const w = j === 0 ? cw0 - 3 * u : cw - 2 * u;
          vc(c.text(cell, { x, y: 0, w, size: 2.9 * u, role: hdr || j === 0 ? 'head' : 'body', name: hdr ? 'Table head' : 'Table cell', color: hdr ? t.onAcc : t.ink, align: j === 0 ? 'left' : 'right', maxLines: 1 }), y + rh / 2);
        });
      });
      break;
    }
    case 'kpi': {
      const n = Math.max(1, it.length), cols = n > 4 ? 3 : n, rowsN = Math.ceil(n / cols), gap = 2.4 * u;
      const cw = (b.w - gap * (cols - 1)) / cols, ch = Math.min((b.h - gap * (rowsN - 1)) / rowsN, 30 * u);
      const y0 = b.y + (b.h - (rowsN * ch + (rowsN - 1) * gap)) / 2;
      it.forEach((r, i) => {
        const x = b.x + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
        card(x, y, cw, ch, 'KPI card');
        c.text(r[0], { x: x + 3 * u, y: y + 2.6 * u, w: cw - 6 * u, size: 2.6 * u, role: 'label', name: 'KPI label', color: t.cardMuted, maxLines: 2 });
        const v = c.text(r[1], { x: x + 3 * u, y: 0, w: cw * 0.62, size: 7.2 * u, role: 'head', name: 'KPI value', color: t.cardInk, maxLines: 1 });
        vc(v, y + ch * 0.6);
        if (r[2]) {
          const good = (r[3] ?? 'good') !== 'bad';
          const col = good ? '#15803d' : '#b91c1c';
          const bgc = good ? '#dcfce7' : '#fee2e2';
          const dt = c.text(r[2], { x: x + cw * 0.5, y: 0, w: cw * 0.5 - 4.6 * u, size: 2.6 * u, role: 'head', name: 'KPI delta', color: col, align: 'right', maxLines: 1 });
          c.hug(dt);
          vc(dt, v.y + v.h / 2);
          const db = c.rect(dt.x - 1.6 * u, dt.y - 0.8 * u, dt.w + 3.2 * u, dt.h + 1.6 * u, bgc, 'KPI delta bg', { radius: (dt.h + 1.6 * u) / 2 });
          void db; c.front(dt);
        }
      });
      break;
    }
    case 'funnel': {
      const n = Math.max(1, it.length), fw = b.w * 0.56, rh = b.h / n;
      it.forEach((r, i) => {
        const w0 = fw * (1 - i * (0.6 / n)), w1 = fw * (1 - (i + 1) * (0.6 / n));
        const y = b.y + i * rh, cx = b.x + fw / 2;
        const col = mix(p.accent, t.dark ? '#ffffff' : p.ink, i * 0.12);
        c.path(cx - w0 / 2, y, w0, rh - 1 * u, pp([[0, 0], [w0, 0], [w0 - (w0 - w1) / 2, rh - 1 * u], [(w0 - w1) / 2, rh - 1 * u]]), col, 'Funnel stage');
        vc(c.text(r[1] ?? '', { x: cx - w1 / 2, y: 0, w: w1, size: 3.4 * u, role: 'head', name: 'Funnel value', color: on(col), align: 'center', maxLines: 1 }), y + (rh - 1 * u) / 2);
        const a = c.text(r[0], { x: b.x + fw + 5 * u, y: 0, w: b.w - fw - 5 * u, size: 3.6 * u, role: 'head', name: 'Funnel stage label', color: t.ink, maxLines: 1 });
        const d = r[2] ? c.text(r[2], { x: b.x + fw + 5 * u, y: 0, w: b.w - fw - 5 * u, size: 2.6 * u, name: 'Funnel note', color: t.muted, maxLines: 1 }) : null;
        const hh = a.h + (d ? d.h : 0); a.y = y + (rh - 1 * u) / 2 - hh / 2; if (d) d.y = a.y + a.h;
      });
      break;
    }
    default: break;
  }
}

function deck(c: Ctx, k: Copy, sys: Sys) {
  const sl = (k.slides ?? []) as unknown as JSlide[];
  const total = sl.length;
  sl.forEach((s, i) => {
    if (i > 0) c.newPage();
    if (s.kind === 'cover' || s.kind === 'end') { cover(c, k, s, sys, s.kind === 'end'); return; }
    const t = theme(c, sys);
    c.bg(t.bg);
    const b = chrome(c, k, s, i + 1, total, sys, t);
    body(c, s, b, t, sys);
  });
}

/** Corporate rail deck: white slides with a coloured side rail (number + vertical section label). */
export function j4DeckCorp(c: Ctx, k: Copy) { deck(c, k, 'corp'); }
/** KPI dark deck: dark grid background, card-based content, number chips. */
export function j4DeckKpi(c: Ctx, k: Copy) { deck(c, k, 'kpi'); }
/** Band header deck: coloured header band with hatch, light content area. */
export function j4DeckBand(c: Ctx, k: Copy) { deck(c, k, 'band'); }
void initials; void lin;
