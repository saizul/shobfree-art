/**
 * W5-M deck helpers (NOT a layout module): slide copy type, card styles and the shared content renderers
 * (agenda, text, cards, stats, chart, timeline, compare, team, quote, photo, table, kpi, steps) that every
 * W5-M deck system calls inside its own chrome. Each system supplies its own title / section / end slides.
 */
import type { Obj, ShapeObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { type Th, on, T, vs, vmid, H, B, L, rr, bars, hbars, lineChart, donut, frame, mix, withAlpha, initials, hr, softShadow, hardShadow, archD, blobD, r2 } from './w5m-kit.ts';

/** Slide copy (cast into Copy.slides). items use "Title|detail" (timeline "When|Title|detail", team "Name|Role", kpi "Value|Label|Delta"). */
export interface MSlide {
  k: 'title' | 'agenda' | 'section' | 'text' | 'cards' | 'stats' | 'chart' | 'timeline' | 'compare' | 'team' | 'quote' | 'photo' | 'table' | 'kpi' | 'steps' | 'end';
  h: string;
  s?: string;
  kick?: string;
  n?: string;
  items?: string[];
  icons?: string[];
  stats?: { v: string; l: string }[];
  vals?: number[];
  cats?: string[];
  cols?: string[];
  rows?: string[];
  a?: string; b?: string; ia?: string[]; ib?: string[];
  photo?: string;
  note?: string;
}
export const slidesOf = (k: Copy) => (k.slides ?? []) as unknown as MSlide[];
export interface Bx { x: number; y: number; w: number; h: number }
const parts = (s: string) => s.split('|').map((x) => x.trim());

/** Card painter: draws the card background and returns the theme to set text on it. */
export type CardFn = (c: Ctx, t: Th, x: number, y: number, w: number, h: number, i: number) => Th;
export interface Look {
  card: CardFn;
  /** icon badge: circle | square | blob | none */
  badge: 'circle' | 'square' | 'blob' | 'plain';
  radius: number; // in u
  portraits: boolean; // team slide: photo frames (else monograms)
  frameShape: string; // photo frame shape for photo slides
  archCards?: boolean;
}

/* ---------------- card styles ---------------- */
export const cards = {
  fill: (radius: number, shadow = false): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.surf, 'Card', radius * c.u, shadow ? softShadow(c, t.dark ? 0.3 : 0.1) : {}); return on(t, t.surf); },
  soft: (radius: number): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.soft, 'Card', radius * c.u); return on(t, t.soft); },
  line: (): CardFn => (c, t, x, y, w, h) => { hr(c, x, y, w, t.acc, Math.max(3, 0.35 * c.u), 'Card rule'); return t; },
  outline: (radius = 0): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.bg, 'Card', radius * c.u, { stroke: { c: t.line, w: Math.max(2, 0.18 * c.u) } }); return t; },
  glass: (): CardFn => (c, t, x, y, w, h) => {
    rr(c, x, y, w, h, withAlpha('#ffffff', t.dark ? 0.07 : 0.55), 'Glass card', 2 * c.u, { stroke: { c: withAlpha('#ffffff', t.dark ? 0.22 : 0.9), w: Math.max(2, 0.16 * c.u) } });
    const g = on(t, t.dark ? mix(t.bg, '#ffffff', 0.07) : mix(t.bg, '#ffffff', 0.55));
    return { ...g, mut: mix(g.ink, g.bg, 0.12) };
  },
  brutal: (): CardFn => (c, t, x, y, w, h, i) => {
    const f = i % 3 === 1 ? t.acc2 : t.surf;
    rr(c, x, y, w, h, f, 'Card', 0.6 * c.u, { stroke: { c: t.ink, w: 0.4 * c.u }, ...hardShadow(c, t.ink, 0.9) });
    return on(t, f);
  },
  bar: (): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.surf, 'Card', 0.8 * c.u); rr(c, x, y, 0.6 * c.u, h, t.acc, 'Card accent'); return on(t, t.surf); },
  arch: (): CardFn => (c, t, x, y, w, h) => { c.path(x, y, w, h, archD(w, h), t.surf, 'Arch card'); return on(t, t.surf); },
};

/** Icon badge of a look; returns objects. */
export function badge(c: Ctx, t: Th, look: Look, icon: string | undefined, x: number, y: number, s: number, i = 0): Obj[] {
  if (!icon) return [];
  const col = i % 2 ? t.acc2 : t.acc;
  const fg = i % 2 ? t.onAcc2 : t.onAcc;
  if (look.badge === 'plain') return [c.icon(icon, x, y, s * 0.8, t.accT, 'Icon')];
  const sh = look.badge === 'circle' ? c.ellipse(x, y, s, s, col, 'Icon badge')
    : look.badge === 'blob' ? c.path(x, y, s, s, blobD(s, s, c.r, 7, 0.12), col, 'Icon badge')
    : c.rect(x, y, s, s, col, 'Icon badge', { radius: s * 0.26 });
  return [sh, c.icon(icon, x + s * 0.24, y + s * 0.24, s * 0.52, fg, 'Icon')];
}

/* ---------------- renderers ---------------- */
export function rAgenda(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const colsN = it.length > 4 ? 2 : 1;
  const per = Math.ceil(it.length / colsN);
  const gap = 4 * u, cw = (b.w - gap * (colsN - 1)) / colsN;
  const rh = Math.min(b.h / per, 15 * u);
  const top = b.y + (b.h - rh * per) / 2;
  it.forEach((row, i) => {
    const [a, d] = parts(row);
    const x = b.x + Math.floor(i / per) * (cw + gap), y = top + (i % per) * rh;
    hr(c, x, y, cw, t.line, Math.max(2, 0.14 * u), 'Agenda rule');
    const num = H(c, t, String(i + 1).padStart(2, '0'), x, y, 9 * u, Math.min(5.2 * u, rh * 0.42), t.accT, { lines: 1, face: t.nf, name: 'Agenda number' });
    vmid(num, y + rh / 2);
    const st = vs(c, x + 10 * u, cw - 10 * u, y + 0.8 * u, y + rh - 0.8 * u, [
      { s: a, size: Math.min(3.3 * u, rh * 0.3), color: t.ink, face: t.bb, name: 'Agenda item', lines: 1 },
      d ? { s: d, size: 2.4 * u, color: t.mut, face: t.bf, name: 'Agenda detail', lines: 1, gap: 0.6 } : null,
    ], { anchor: 'middle' });
    void st;
  });
  void look;
}

export function rText(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const lw = s.photo ? b.w * 0.5 : b.w * 0.42;
  vs(c, b.x, lw - 4 * u, b.y, b.y + b.h, [
    { s: s.s, size: 3.4 * u, color: t.ink, face: t.bf, name: 'Lead', lines: 8 },
    ...(s.photo ? it.map((row, i) => ({ s: '— ' + parts(row)[0], size: 2.6 * u, color: t.mut, face: t.bf, name: `Point ${i + 1}`, lines: 2, gap: 1.2 })) : []),
  ], { anchor: 'middle' });
  const rx = b.x + lw + 2 * u, rw = b.w - lw - 2 * u;
  if (s.photo) {
    frame(c, rx, b.y, rw, b.h, look.frameShape, s.photo, { radius: look.radius * u, name: 'Photo frame' });
    return;
  }
  const n = it.length, gap = 2.4 * u;
  const rh = Math.min((b.h - gap * (n - 1)) / n, 16 * u);
  const top = b.y + (b.h - (rh * n + gap * (n - 1))) / 2;
  it.forEach((row, i) => {
    const [a, d] = parts(row);
    const y = top + i * (rh + gap);
    const tt = look.card(c, t, rx, y, rw, rh, i);
    const ic = s.icons?.[i];
    const pad = 2.2 * u;
    const bs = Math.min(6 * u, rh - 2 * pad);
    if (ic) badge(c, tt, look, ic, rx + pad, y + (rh - bs) / 2, bs, i);
    else vmid(H(c, tt, String(i + 1), rx + pad, y, bs, 3.6 * u, tt.accT, { lines: 1, face: t.nf, name: 'Point number' }), y + rh / 2);
    const tx = rx + pad + bs + 2 * u;
    vs(c, tx, rw - (tx - rx) - pad, y + 0.8 * u, y + rh - 0.8 * u, [
      { s: a, size: 3 * u, color: tt.ink, face: t.bb, name: `Point ${i + 1}`, lines: 2 },
      d ? { s: d, size: 2.4 * u, color: tt.mut, face: t.bf, name: `Point ${i + 1} detail`, lines: 2, gap: 0.5 } : null,
    ], { anchor: 'middle' });
  });
}

export function rCards(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const n = it.length, gap = 2.4 * u;
  const cw = (b.w - gap * (n - 1)) / n;
  const ch = Math.min(b.h, n > 3 ? 34 * u : 31 * u);
  const y = b.y + (b.h - ch) / 2;
  it.forEach((row, i) => {
    const [a, d] = parts(row);
    const x = b.x + i * (cw + gap);
    const tt = look.card(c, t, x, y, cw, ch, i);
    const pad = 2.6 * u;
    const off = look.archCards ? Math.min(cw * 0.42, ch * 0.3) : 0; // arch cards: content starts below the curve
    const bs = 6.4 * u;
    badge(c, tt, look, s.icons?.[i], x + pad, y + pad + off, bs, i);
    const ty = y + pad + off + (s.icons?.[i] ? bs + 2 * u : 0);
    vs(c, x + pad, cw - 2 * pad, ty, y + ch - pad, [
      { s: a, size: 3.2 * u, color: tt.ink, face: t.bb, name: `Card ${i + 1} title`, lines: 2 },
      d ? { s: d, size: 2.4 * u, color: tt.mut, face: t.bf, name: `Card ${i + 1} text`, lines: 6, gap: 1 } : null,
    ], { anchor: 'top' });
  });
}

export function rStats(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look, o: { boxed?: boolean } = {}) {
  const u = c.u * 1.25, st = s.stats ?? [];
  const n = st.length, gap = 3 * u;
  const cw = (b.w - gap * (n - 1)) / n;
  const noteH = s.note ? 4 * u : 0;
  const ch = Math.min(b.h - noteH, 34 * u);
  const y = b.y + (b.h - noteH - ch) / 2;
  st.forEach((x0, i) => {
    const x = b.x + i * (cw + gap);
    const tt = o.boxed ? look.card(c, t, x, y, cw, ch, i) : t;
    if (!o.boxed) hr(c, x, y, cw, i === 0 ? t.acc : t.line, Math.max(3, 0.3 * u), 'Stat rule');
    const pad = o.boxed ? 2.6 * u : 0;
    vs(c, x + pad, cw - 2 * pad, y + 2.4 * u, y + ch - pad, [
      { s: x0.v, size: (n > 3 ? 8 : 10) * u, color: tt.accT, face: t.nf, name: 'Stat number', lines: 1 },
      { s: x0.l, size: 2.6 * u, color: tt.mut, face: t.bf, name: 'Stat label', lines: 3, gap: 1.4 },
    ], { anchor: o.boxed ? 'middle' : 'top' });
  });
  if (s.note) B(c, t, s.note, b.x, b.y + b.h - 3 * u, b.w, 2.2 * u, t.mut, { lines: 1, name: 'Note' });
}

export function rChart(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look, kind: 'bars' | 'line' | 'hbars' = 'bars') {
  const u = c.u * 1.25;
  const cw = b.w * 0.6;
  const vals = s.vals ?? [], cats = s.cats ?? [];
  if (kind === 'line') {
    lineChart(c, t, b.x, b.y + 4 * u, cw, b.h - 10 * u, vals, t.acc);
    cats.forEach((ct, i) => T(c, ct, b.x + (cw * i) / (cats.length - 1) - 4 * u, b.y + b.h - 4.2 * u, 8 * u, 2.3 * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Axis label' }));
    hr(c, b.x, b.y + b.h - 5.2 * u, cw, t.line, Math.max(2, 0.14 * u), 'Chart axis');
  } else if (kind === 'hbars') {
    const rows = cats.map((ct, i) => [ct, vals[i] ?? 0] as [string, number]);
    const rh = Math.min(b.h / rows.length, 9 * u);
    hbars(c, t, b.x, b.y + (b.h - rh * rows.length) / 2, cw, rows, { rowH: rh, fmt: (v) => `${v}%` });
  } else bars(c, t, b.x, b.y, cw, b.h, vals, cats, { hi: vals.length - 1, radius: look.radius > 1 ? u : 0.3 * u });
  const rx = b.x + cw + 5 * u, rw = b.w - cw - 5 * u;
  const st = s.stats?.[0];
  vs(c, rx, rw, b.y, b.y + b.h, [
    st ? { s: st.v, size: 9 * u, color: t.accT, face: t.nf, name: 'Highlight number', lines: 1 } : null,
    st ? { s: st.l, size: 2.6 * u, color: t.ink, face: t.bb, name: 'Highlight label', lines: 2, gap: 1 } : null,
    { s: s.s, size: 2.6 * u, color: t.mut, face: t.bf, name: 'Takeaway', lines: 6, gap: 2.4 },
    s.note ? { s: s.note, size: 2.2 * u, color: t.mut, face: t.bf, name: 'Note', lines: 2, gap: 2 } : null,
  ], { anchor: 'middle' });
}

export function rTimeline(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const n = it.length, cw = b.w / n;
  const ly = b.y + b.h * 0.34;
  hr(c, b.x, ly, b.w, t.line, Math.max(3, 0.3 * u), 'Timeline line');
  it.forEach((row, i) => {
    const [when, a, d] = parts(row);
    const x = b.x + i * cw;
    const done = s.n ? i < Number(s.n) : true;
    c.circle(x + 1.6 * u, ly, 1.6 * u, done ? t.acc : t.bg, 'Timeline dot', done ? {} : { stroke: { c: t.acc, w: 0.35 * u } });
    if (done && i < n - 1 && s.n) rr(c, x, ly - 0.15 * u, cw, 0.3 * u, t.acc, 'Timeline progress');
    L(c, t, when, x, ly - 6 * u, cw - 2 * u, 2.3 * u, t.accT, { name: 'Timeline date' });
    vs(c, x, cw - 2.4 * u, ly + 4 * u, b.y + b.h, [
      { s: a, size: 3 * u, color: t.ink, face: t.bb, name: `Milestone ${i + 1}`, lines: 2 },
      d ? { s: d, size: 2.4 * u, color: t.mut, face: t.bf, name: `Milestone ${i + 1} detail`, lines: 4, gap: 0.8 } : null,
    ]);
  });
  void look;
}

export function rCompare(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, gap = 3 * u, cw = (b.w - gap) / 2;
  const sides: [string | undefined, string[] | undefined, boolean][] = [[s.a, s.ia, false], [s.b, s.ib, true]];
  sides.forEach(([head, list, hot], i) => {
    const x = b.x + i * (cw + gap);
    const f = hot ? t.acc : t.soft;
    rr(c, x, b.y, cw, b.h, f, hot ? 'Panel highlight' : 'Panel', look.radius * u);
    const tt = on(t, f);
    const pad = 3.4 * u;
    L(c, tt, head, x + pad, b.y + pad, cw - 2 * pad, 2.6 * u, tt.ink, { name: 'Panel title' });
    const items = list ?? [];
    const rh = Math.min((b.h - 2 * pad - 6 * u) / Math.max(1, items.length), 10 * u);
    items.forEach((row, j) => {
      const y = b.y + pad + 6 * u + j * rh;
      c.icon(hot ? 'lucide:check' : 'lucide:minus', x + pad, y + rh / 2 - 1.5 * u, 3 * u, hot ? tt.ink : tt.mut, 'Icon');
      vmid(T(c, row, x + pad + 4.6 * u, y, cw - 2 * pad - 4.6 * u, 2.8 * u, tt.ink, { face: t.bf, lines: 2, name: `Panel ${i + 1} item ${j + 1}` }), y + rh / 2);
    });
  });
}

export function rTeam(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const n = it.length, gap = 3 * u;
  const cw = (b.w - gap * (n - 1)) / n;
  const D = Math.min(cw * 0.7, b.h * 0.52, 26 * u);
  const top = b.y + (b.h - D - 13 * u) / 2;
  it.forEach((row, i) => {
    const [nm, role, line] = parts(row);
    const x = b.x + i * (cw + gap), cx = x + cw / 2;
    if (look.portraits) frame(c, cx - D / 2, top, D, D, look.frameShape === 'rect' ? 'rounded' : 'circle', 'none', { name: 'Portrait frame' });
    else {
      c.circle(cx, top + D / 2, D / 2, i % 2 ? t.acc2 : t.acc, 'Monogram');
      vmid(H(c, t, initials(nm!), cx - D / 2, 0, D, D * 0.34, i % 2 ? t.onAcc2 : t.onAcc, { lines: 1, align: 'center', name: 'Monogram initials' }), top + D / 2);
    }
    vs(c, x, cw, top + D + 2.4 * u, b.y + b.h, [
      { s: nm, size: 3 * u, color: t.ink, face: t.bb, name: 'Person name', lines: 1 },
      { s: role, size: 2.4 * u, color: t.accT, face: t.bf, name: 'Person role', lines: 1, gap: 0.4 },
      line ? { s: line, size: 2.3 * u, color: t.mut, face: t.bf, name: 'Person note', lines: 2, gap: 0.6 } : null,
    ], { align: 'center' });
  });
}

export function rQuote(c: Ctx, t: Th, s: MSlide, b: Bx) {
  const u = c.u * 1.25;
  H(c, t, '“', b.x, b.y - 2 * u, 14 * u, 20 * u, t.accT, { lines: 1, name: 'Quote mark' });
  vs(c, b.x + 14 * u, b.w - 14 * u, b.y, b.y + b.h, [
    { s: s.h, size: 5.4 * u, color: t.ink, face: t.hf, name: 'Quote', lines: 5 },
    { s: s.s, size: 2.6 * u, color: t.mut, face: t.lf, name: 'Quote author', lines: 1, gap: 3 },
  ], { anchor: 'middle' });
}

export function rPhoto(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look, side: 'left' | 'right' = 'left') {
  const u = c.u * 1.25, pw = b.w * 0.5;
  const px = side === 'left' ? b.x : b.x + b.w - pw;
  frame(c, px, b.y, pw, b.h, look.frameShape, s.photo, { radius: look.radius * u, name: 'Photo frame' });
  const tx = side === 'left' ? b.x + pw + 4 * u : b.x;
  const it = s.items ?? [];
  vs(c, tx, b.w - pw - 4 * u, b.y, b.y + b.h, [
    { s: s.s, size: 3.2 * u, color: t.ink, face: t.bf, name: 'Lead', lines: 6 },
    ...it.map((row, i) => (k: number) => {
      const [a, d] = parts(row);
      const yy = 0;
      const dot = c.rect(tx, yy + 1.1 * u, 1.2 * u, 1.2 * u, i % 2 ? t.acc2 : t.acc, 'Bullet', { radius: 0.3 * u });
      const tt = T(c, d ? `${a} — ${d}` : a, tx + 3 * u, yy, b.w - pw - 7 * u, 2.6 * u * Math.max(k, 0.85), t.mut, { face: t.bf, lines: 3, name: `Point ${i + 1}` });
      return [dot, tt];
    }),
  ], { anchor: 'middle', gap: 2 });
}

export function rTable(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, cols = s.cols ?? [], rows = (s.rows ?? []).map(parts);
  const n = cols.length;
  const fr = cols.map((_, i) => (i === 0 ? 1.6 : 1));
  const tot = fr.reduce((a, x) => a + x, 0);
  const xs = fr.reduce<number[]>((a, f, i) => [...a, a[i]! + (f / tot) * b.w], [0]);
  const rh = Math.min(b.h / (rows.length + 1), 8.5 * u);
  const top = b.y + (b.h - rh * (rows.length + 1)) / 2;
  rr(c, b.x, top, b.w, rh, t.acc, 'Table header', look.radius > 0 ? 0.8 * u : 0);
  const hk = on(t, t.acc);
  const cell = (str: string, i: number, y: number, col: string, bold: boolean, nm: string) =>
    vmid(T(c, str, b.x + xs[i]! + 2 * u, y, xs[i + 1]! - xs[i]! - 4 * u, 2.6 * u, col, { face: bold ? t.bb : t.bf, lines: 1, align: i === 0 ? 'left' : 'right', name: nm }), y + rh / 2);
  cols.forEach((h, i) => cell(h, i, top, hk.ink, true, `Column ${i + 1}`));
  rows.forEach((r, ri) => {
    const y = top + (ri + 1) * rh;
    if (ri % 2 === 1) rr(c, b.x, y, b.w, rh, t.soft, 'Row band');
    r.forEach((v, i) => cell(v, i, y, i === 0 ? t.ink : t.mut, i === 0, `Row ${ri + 1} cell ${i + 1}`));
  });
  if (s.note) B(c, t, s.note, b.x, top + rh * (rows.length + 1) + 1.4 * u, b.w, 2.2 * u, t.mut, { lines: 1, name: 'Note' });
  void n;
}

export function rKpi(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const n = it.length, cols = n > 4 ? 3 : n === 4 ? 2 : n, rowsN = Math.ceil(n / cols);
  const gap = 2.4 * u;
  const cw = (b.w - gap * (cols - 1)) / cols, ch = (b.h - gap * (rowsN - 1)) / rowsN;
  it.forEach((row, i) => {
    const [v, l, d] = parts(row);
    const x = b.x + (i % cols) * (cw + gap), y = b.y + Math.floor(i / cols) * (ch + gap);
    const tt = look.card(c, t, x, y, cw, ch, i);
    const pad = 2.6 * u;
    L(c, tt, l, x + pad, y + pad, cw - 2 * pad - 14 * u, 2.3 * u, tt.mut, { name: 'KPI label' });
    if (d) {
      const up = !d.startsWith('-');
      const pw = 12 * u, ph = 4 * u;
      rr(c, x + cw - pad - pw, y + pad - 0.6 * u, pw, ph, up ? t.acc : tt.line, 'Delta pill', ph / 2);
      vmid(T(c, d, x + cw - pad - pw, y, pw, 2.3 * u, up ? t.onAcc : tt.ink, { face: t.bb, lines: 1, align: 'center', name: 'Delta' }), y + pad - 0.6 * u + ph / 2);
    }
    vmid(H(c, tt, v, x + pad, y, cw - 2 * pad, Math.min(8 * u, ch * 0.42), tt.ink, { lines: 1, face: t.nf, name: 'KPI value' }), y + ch * 0.6);
  });
}

export function rSteps(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look) {
  const u = c.u * 1.25, it = s.items ?? [];
  const n = it.length, gap = 4 * u, cw = (b.w - gap * (n - 1)) / n;
  const top = b.y + b.h * 0.12;
  it.forEach((row, i) => {
    const [a, d] = parts(row);
    const x = b.x + i * (cw + gap);
    const num = H(c, t, String(i + 1).padStart(2, '0'), x, top, cw, 11 * u, i === n - 1 ? t.accT : t.mut, { lines: 1, face: t.nf, name: 'Step number' });
    if (i < n - 1) c.icon('lucide:arrow-right', x + cw - 3 * u, top + num.h / 2 - 2 * u, 4 * u, t.mut, 'Icon');
    vs(c, x, cw - 2 * u, top + num.h + 2.4 * u, b.y + b.h, [
      { s: a, size: 3.2 * u, color: t.ink, face: t.bb, name: `Step ${i + 1}`, lines: 2 },
      d ? { s: d, size: 2.5 * u, color: t.mut, face: t.bf, name: `Step ${i + 1} detail`, lines: 5, gap: 1 } : null,
    ]);
  });
  void look;
}

/** Dispatch a content slide into the box (title/section/end/quote handled by the system). */
export function content(c: Ctx, t: Th, s: MSlide, b: Bx, look: Look, o: { chart?: 'bars' | 'line' | 'hbars'; statsBoxed?: boolean; photoSide?: 'left' | 'right' } = {}) {
  switch (s.k) {
    case 'agenda': return rAgenda(c, t, s, b, look);
    case 'text': return rText(c, t, s, b, look);
    case 'cards': return rCards(c, t, s, b, look);
    case 'stats': return rStats(c, t, s, b, look, { boxed: o.statsBoxed });
    case 'chart': return rChart(c, t, s, b, look, s.n === 'hbars' ? 'hbars' : o.chart === 'hbars' ? 'bars' : (s.n as 'bars' | 'line' | undefined) ?? o.chart ?? 'bars');
    case 'timeline': return rTimeline(c, t, s, b, look);
    case 'compare': return rCompare(c, t, s, b, look);
    case 'team': return rTeam(c, t, s, b, look);
    case 'quote': return rQuote(c, t, s, b);
    case 'photo': return rPhoto(c, t, s, b, look, o.photoSide);
    case 'table': return rTable(c, t, s, b, look);
    case 'kpi': return rKpi(c, t, s, b, look);
    case 'steps': return rSteps(c, t, s, b, look);
    default: return rText(c, t, s, b, look);
  }
}
export { donut, r2 };
export type { ShapeObj };
