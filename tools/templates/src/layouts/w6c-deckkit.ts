/**
 * W6-C deck engine (NOT a layout module): slide copy type, looks (card painters, badges, frames), the content-slide
 * renderers shared by every W6-C deck system, and `deck(sys)` which turns a system (cover / section / end / chrome /
 * heading) into a layout. Big, screen-first type: headings 6–7 % of the slide height, body ≥ 2.6 %.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  type Th, th, on, T, vmid, H, B, BB, L, N, rr, ring, bars, hbars, lineChart, donut, pieRing, frame, mix, withAlpha, initials, hr, vr,
  softShadow, archD, blobD, r2, parts, lab, chip, motion6, type MotionOpt, arrow, contrast,
} from './w6c-kit.ts';

export type Kind = 'cover' | 'agenda' | 'section' | 'statement' | 'split' | 'cards' | 'stats' | 'chart' | 'line' | 'donut' | 'timeline'
  | 'compare' | 'team' | 'quote' | 'gallery' | 'pricing' | 'process' | 'market' | 'matrix' | 'table' | 'end';
/** Slide copy (cast into Copy.slides). items: "Title|detail" (timeline "When|Title|detail", team "Name|Role", pricing "Tier|Price|f1;f2;f3"). */
export interface S6 {
  k: Kind; h: string; s?: string; kick?: string; n?: string;
  items?: string[]; icons?: string[]; stats?: { v: string; l: string }[]; vals?: number[]; cats?: string[];
  cols?: string[]; rows?: string[]; a?: string; b?: string; ia?: string[]; ib?: string[]; photo?: string; note?: string; hi?: string;
}
export const slidesOf = (k: Copy) => (k.slides ?? []) as unknown as S6[];
export interface Bx { x: number; y: number; w: number; h: number }

/* ---------------- looks ---------------- */
export type CardFn = (c: Ctx, t: Th, x: number, y: number, w: number, h: number, i: number) => Th;
export interface Look { card: CardFn; badge: 'circle' | 'square' | 'ring' | 'plain'; frame: string; radius: number; numCol?: 'acc' | 'ink'; hiCard?: CardFn; flat?: boolean }
export const cards = {
  soft: (r = 1.6): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.surf, 'Card', r * c.u, softShadow(c, t.dark ? 0.35 : 0.09)); return on(t, t.surf); },
  tint: (r = 1.2): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.soft, 'Card', r * c.u); return on(t, t.soft); },
  line: (): CardFn => (c, t, x, y, w) => { hr(c, x, y, w, t.acc, Math.max(3, 0.32 * c.u), 'Card rule'); return t; },
  outline: (r = 0): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, { t: 'none' }, 'Card', r * c.u, { stroke: { c: t.line, w: Math.max(2, 0.16 * c.u) } }); return t; },
  glass: (): CardFn => (c, t, x, y, w, h) => {
    const f = t.dark ? mix(t.bg, '#ffffff', 0.09) : mix(t.bg, '#ffffff', 0.6);
    rr(c, x, y, w, h, withAlpha(f, 0.88), 'Glass card', 1.8 * c.u, { stroke: { c: withAlpha('#ffffff', t.dark ? 0.24 : 0.95), w: Math.max(2, 0.14 * c.u) } });
    return on(t, f);
  },
  brutal: (): CardFn => (c, t, x, y, w, h, i) => {
    const f = i % 3 === 1 ? t.acc : t.surf;
    rr(c, x, y, w, h, f, 'Card', 0, { stroke: { c: t.ink, w: 0.36 * c.u }, shadow: { c: t.ink, x: 0.8 * c.u, y: 0.8 * c.u, blur: 0 } });
    return on(t, f);
  },
  notch: (): CardFn => (c, t, x, y, w, h) => {
    const s = 2.4 * c.u;
    c.path(x, y, w, h, `M0 0H${r2(w - s)}L${r2(w)} ${r2(s)}V${r2(h)}H0Z`, t.surf, 'Card');
    return on(t, t.surf);
  },
  side: (): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.surf, 'Card', 0.6 * c.u); rr(c, x, y, 0.5 * c.u, h, t.acc, 'Card accent'); return on(t, t.surf); },
  accent: (r = 1.6): CardFn => (c, t, x, y, w, h) => { rr(c, x, y, w, h, t.acc, 'Card', r * c.u); return on(t, t.acc); },
};
export function badge(c: Ctx, t: Th, look: Look, icon: string | undefined, x: number, y: number, s: number, i = 0): Obj[] {
  if (!icon) return [];
  const col = i % 2 && contrast(t.acc2, t.bg) > 1.6 ? t.acc2 : t.acc, fg = col === t.acc ? t.onAcc : t.onAcc2;
  if (look.badge === 'plain') return [c.icon(icon, x, y, s * 0.8, t.accT, 'Icon')];
  if (look.badge === 'ring') return [ring(c, x + s / 2, y + s / 2, s / 2 - 1, t.accT, Math.max(2, 0.18 * c.u), 'Icon badge'), c.icon(icon, x + s * 0.26, y + s * 0.26, s * 0.48, t.accT, 'Icon')];
  const sh = look.badge === 'circle' ? c.ellipse(x, y, s, s, col, 'Icon badge') : c.rect(x, y, s, s, col, 'Icon badge', { radius: s * 0.28 });
  return [sh, c.icon(icon, x + s * 0.25, y + s * 0.25, s * 0.5, fg, 'Icon')];
}
const pf = (s: string) => parts(s);
/** Text with highlighted words: "plain *accent* plain". */
export function HR(c: Ctx, t: Th, s: string, x: number, y: number, w: number, size: number, col: string, hi: string, o: { face?: Face; align?: 'left' | 'center' | 'right'; lines?: number; name?: string } = {}): TextObj {
  const runs = s.split('*').map((p, i) => (i % 2 ? { text: p, fill: hi } : { text: p })).filter((r) => r.text);
  const f = o.face ?? t.hf;
  return c.text(s.replace(/\*/g, ''), { x, y, w, size, face: f, color: col, name: o.name ?? 'Statement', align: o.align ?? 'left', maxLines: o.lines ?? 4, runs });
}

/* ---------------- content renderers (draw inside b) ---------------- */
const U = (c: Ctx) => c.u;
export function rAgenda(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = s.items ?? [], two = it.length > 4, colsN = two ? 2 : 1;
  const per = Math.ceil(it.length / colsN), cw = (b.w - (colsN - 1) * 5 * u) / colsN, rh = Math.min(b.h / per, 17 * u);
  it.forEach((x, i) => {
    const col = Math.floor(i / per), row = i % per, xx = b.x + col * (cw + 5 * u), yy = b.y + row * rh;
    const [a, d] = pf(x);
    hr(c, xx, yy, cw, t.line, Math.max(2, 0.14 * u), 'Rule');
    N(c, t, String(i + 1).padStart(2, '0'), xx, yy + 2 * u, 12 * u, 6.4 * u, look.numCol === 'ink' ? t.ink : t.accT, { name: 'Number' });
    BB(c, t, a, xx + 13 * u, yy + 2.2 * u, cw - 13 * u, 3.7 * u, t.ink, { lines: 1, name: 'Agenda item' });
    if (d) B(c, t, d, xx + 13 * u, yy + 7.6 * u, cw - 13 * u, 2.7 * u, t.mut, { lines: 1, name: 'Agenda detail' });
  });
}
export function rStatement(c: Ctx, t: Th, s: S6, b: Bx) {
  const u = U(c);
  const st = HR(c, t, s.s ?? s.h, b.x, b.y, b.w * 0.86, 6.4 * u, t.ink, t.accT, { lines: 4 });
  vmid(st, b.y + b.h * 0.42);
  if (s.note) { const nt = B(c, t, s.note, b.x, st.y + st.h + 4 * u, b.w * 0.6, 2.7 * u, t.mut, { lines: 2, name: 'Note' }); hr(c, b.x, nt.y - 1.8 * u, 8 * u, t.acc, 0.4 * u, 'Rule'); }
}
export function rSplit(c: Ctx, t: Th, s: S6, b: Bx, look: Look, hint?: string) {
  const u = U(c), tw = b.w * 0.48, px = b.x + tw + 5 * u, pw = b.x + b.w - px;
  frame(c, px, b.y, pw, b.h, look.frame, s.photo ?? hint, { radius: look.radius * u, name: 'Photo frame' });
  let y = b.y;
  if (s.s) { const p = B(c, t, s.s, b.x, y, tw, 3.3 * u, t.mut, { lines: 5 }); y = p.y + p.h + 4.5 * u; }
  (s.items ?? []).slice(0, 4).forEach((x, i) => {
    const [a, d] = pf(x);
    c.circle(b.x + 1.6 * u, y + 2.2 * u, 1.6 * u, t.acc, 'Dot');
    c.icon('lucide:check', b.x + 0.7 * u, y + 1.3 * u, 1.8 * u, t.onAcc, 'Icon');
    const h = BB(c, t, a, b.x + 5 * u, y, tw - 5 * u, 3.4 * u, t.ink, { lines: 1, name: `Point ${i + 1}` });
    let yy = h.y + h.h;
    if (d) { const dd = B(c, t, d, b.x + 5 * u, yy + 0.6 * u, tw - 5 * u, 2.8 * u, t.mut, { lines: 2, name: 'Point detail' }); yy = dd.y + dd.h; }
    y = yy + 3.4 * u;
  });
}
export function rCards(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 4), n = it.length, g = 2.4 * u, cw = (b.w - (n - 1) * g) / n;
  const ch = Math.min(b.h, 54 * u), y = b.y;
  it.forEach((x, i) => {
    const [a, d] = pf(x), cx = b.x + i * (cw + g);
    const tt = (i === 1 && look.hiCard ? look.hiCard : look.card)(c, t, cx, y, cw, ch, i);
    const pad = look.flat ? 0 : 3.2 * u;
    let yy = y + pad + (pad ? 0 : 3 * u);
    if (s.icons?.[i]) { badge(c, tt, look, s.icons[i], cx + pad, yy, 8.4 * u, i); yy += 13 * u; }
    else { N(c, tt, String(i + 1).padStart(2, '0'), cx + pad, yy, cw - 2 * pad, 7 * u, tt.accT, { name: 'Number' }); yy += 11 * u; }
    const h = BB(c, tt, a, cx + pad, yy, cw - 2 * pad, 3.7 * u, tt.ink, { lines: 2, name: 'Card title' });
    if (d) B(c, tt, d, cx + pad, h.y + h.h + 1.8 * u, cw - 2 * pad, 2.8 * u, tt.mut, { lines: 4, name: 'Card text' });
  });
}
export function rStats(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), st = (s.stats ?? []).slice(0, 4), n = st.length, cw = b.w / n;
  const y = b.y + Math.max(0, (b.h - 30 * u) * 0.4);
  st.forEach((x, i) => {
    const cx = b.x + i * cw;
    if (i) vr(c, cx, y, 28 * u, t.line, Math.max(2, 0.14 * u), 'Rule');
    const pad = i ? 3.4 * u : 0;
    N(c, t, x.v, cx + pad, y, cw - pad - 2 * u, 13.5 * u, i === 0 ? t.accT : t.ink, { name: 'Big figure' });
    B(c, t, x.l, cx + pad, y + 16.5 * u, cw - pad - 3 * u, 3 * u, t.mut, { lines: 3, name: 'Figure label' });
  });
  if (s.note) B(c, t, s.note, b.x, b.y + b.h - 3.6 * u, b.w, 2.3 * u, t.mut, { lines: 1, name: 'Note' });
  void look;
}
export function rChart(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), cw = b.w * 0.6;
  const v = s.vals ?? [3, 5, 6, 8, 11, 14];
  bars(c, t, b.x, b.y, cw, b.h, v, s.cats ?? [], { hi: v.length - 1, size: 2.6 * u, radius: look.radius ? 0.8 * u : 0 });
  const px = b.x + cw + 5 * u, pw = b.w - cw - 5 * u;
  const tt = look.card(c, t, px, b.y, pw, b.h, 0);
  const pad = look.flat ? 0 : 3 * u;
  const st = s.stats?.[0];
  if (st) { N(c, tt, st.v, px + pad, b.y + pad + 2 * u, pw - 2 * pad, 11 * u, tt.accT, { name: 'Big figure' }); BB(c, tt, st.l, px + pad, b.y + pad + 15 * u, pw - 2 * pad, 3.3 * u, tt.ink, { lines: 2, name: 'Figure label' }); }
  if (s.s) B(c, tt, s.s, px + pad, b.y + pad + 25 * u, pw - 2 * pad, 2.8 * u, tt.mut, { lines: 5 });
  if (s.note) B(c, t, s.note, b.x, b.y + b.h + 1.2 * u, cw, 2.22 * u, t.mut, { lines: 1, name: 'Note' });
}
export function rLine(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), cw = b.w * 0.66, ch = b.h - 5 * u;
  for (let i = 0; i <= 3; i++) hr(c, b.x, b.y + (ch * i) / 3, cw, t.line, Math.max(1.5, 0.1 * u), 'Bg grid');
  const v = s.vals ?? [12, 14, 13, 18, 22, 27, 31];
  const { pts } = lineChart(c, b.x, b.y, cw, ch, v, t.acc, { dotFill: t.bg, min: 0 });
  (s.cats ?? []).forEach((x, i) => T(c, x, b.x + (cw * i) / Math.max(1, v.length - 1) - 4 * u, b.y + ch + 1.4 * u, 8 * u, 2.3 * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Axis label' }));
  const last = pts[pts.length - 1]!;
  if (s.hi) chip(c, t, s.hi, last[0], last[1] - 7 * u, 2.3 * u, t.acc, t.onAcc, { anchor: 'right' });
  const px = b.x + cw + 5 * u, pw = b.w - cw - 5 * u;
  (s.stats ?? []).slice(0, 2).forEach((x, i) => {
    const y = b.y + i * (b.h / 2);
    const tt = look.card(c, t, px, y, pw, b.h / 2 - 2 * u, i);
    const pad = look.flat ? 0 : 2.6 * u;
    N(c, tt, x.v, px + pad, y + pad + 1.5 * u, pw - 2 * pad, 8.6 * u, i ? tt.ink : tt.accT, { name: 'Big figure' });
    B(c, tt, x.l, px + pad, y + pad + 11.5 * u, pw - 2 * pad, 2.8 * u, tt.mut, { lines: 2, name: 'Figure label' });
  });
}
export function rDonut(c: Ctx, t: Th, s: S6, b: Bx) {
  const u = U(c), st = (s.stats ?? []).slice(0, 3), n = st.length, cw = b.w / n, R = Math.min(cw * 0.32, b.h * 0.33);
  st.forEach((x, i) => {
    const cx = b.x + cw * (i + 0.5), cy = b.y + R + Math.max(1, (b.h - 2 * R - 14 * u) * 0.35);
    const f = Math.min(1, parseFloat(x.v) / 100 || 0.5);
    donut(c, t, cx, cy, R, f, i === 1 ? t.acc2 : t.acc, x.v, { th: R * 0.16, size: R * 0.42 });
    B(c, t, x.l, cx - cw * 0.42, cy + R + 3.6 * u, cw * 0.84, 3.1 * u, t.ink, { lines: 3, align: 'center', name: 'Figure label' });
  });
}
export function rTimeline(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 5), n = it.length, cw = b.w / n, ly = b.y + Math.min(b.h * 0.3, 14 * u);
  hr(c, b.x, ly, b.w, t.line, Math.max(3, 0.24 * u), 'Track');
  const doneN = Number(s.n ?? Math.ceil(n / 2));
  rr(c, b.x, ly - Math.max(3, 0.24 * u) / 2, cw * (doneN - 0.5), Math.max(3, 0.24 * u) * 1.0, t.acc, 'Track progress');
  it.forEach((x, i) => {
    const [w, a, d] = pf(x), cx = b.x + i * cw;
    L(c, t, w, cx, ly - 7.4 * u, cw - 2 * u, 2.5 * u, i < doneN ? t.accT : t.mut, { name: 'When' });
    const r = 1.8 * u;
    c.circle(cx + r, ly, r, i < doneN ? t.acc : t.bg, 'Milestone dot', { stroke: { c: t.acc, w: Math.max(2, 0.3 * u) } });
    const mh = BB(c, t, a, cx, ly + 5 * u, cw - 2.4 * u, 3.5 * u, t.ink, { lines: 2, name: 'Milestone' });
    if (d) B(c, t, d, cx, mh.y + mh.h + 1.6 * u, cw - 2.4 * u, 2.8 * u, t.mut, { lines: 3, name: 'Milestone detail' });
  });
  void look;
}
export function rCompare(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), g = 3 * u, cw = (b.w - g) / 2;
  [[s.a ?? 'Before', s.ia ?? []], [s.b ?? 'After', s.ib ?? []]].forEach(([hd, li], i) => {
    const x = b.x + i * (cw + g);
    const tt = i ? cards.accent(look.radius)(c, t, x, b.y, cw, b.h, 1) : look.card(c, t, x, b.y, cw, b.h, 0);
    const pad = 3.4 * u;
    L(c, tt, hd as string, x + pad, b.y + pad, cw - 2 * pad, 2.6 * u, i ? tt.ink : tt.mut, { name: 'Column label' });
    (li as string[]).slice(0, 4).forEach((x2, j) => {
      const yy = b.y + pad + 8 * u + j * Math.min(11 * u, (b.h - 2 * pad - 8 * u) / 4);
      c.icon(i ? 'lucide:check' : 'lucide:minus', x + pad, yy + 0.5 * u, 3.2 * u, i ? tt.ink : tt.mut, 'Icon');
      T(c, x2, x + pad + 5.4 * u, yy, cw - 2 * pad - 5.4 * u, 3.4 * u, i ? tt.ink : tt.mut, { face: i ? t.bb : t.bf, lines: 2, name: 'Compare item' });
    });
  });
}
export function rTeam(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 4), n = it.length, g = 3 * u, cw = (b.w - (n - 1) * g) / n, ph = Math.min(cw * 1.05, b.h - 12 * u);
  it.forEach((x, i) => {
    const [nm, role] = pf(x), cx = b.x + i * (cw + g);
    const sh = look.frame === 'circle' ? 'circle' : look.frame === 'arch' ? 'arch' : 'rect';
    const tile = i % 2 ? mix(t.acc2, t.bg, 0.55) : mix(t.acc, t.bg, 0.72);
    if (sh === 'arch') c.path(cx, b.y, cw, ph, archD(cw, ph), tile, 'Portrait tile');
    else rr(c, cx, b.y, cw, ph, tile, 'Portrait tile', sh === 'circle' ? Math.min(cw, ph) / 2 : look.radius * u);
    const tm = on(t, tile);
    vmid(T(c, initials(nm ?? ''), cx, 0, cw, Math.min(cw, ph) * 0.34, tm.ink, { face: t.nf, lines: 1, align: 'center', name: 'Monogram' }), b.y + ph / 2);
    BB(c, t, nm, cx, b.y + ph + 2.4 * u, cw, 3.3 * u, t.ink, { lines: 1, name: 'Name' });
    L(c, t, role, cx, b.y + ph + 7.4 * u, cw, 2.4 * u, t.mut, { name: 'Role' });
  });
}
export function rQuote(c: Ctx, t: Th, s: S6, b: Bx, look: Look, hint?: string) {
  const u = U(c), withPhoto = !!s.photo;
  const tw = withPhoto ? b.w * 0.58 : b.w * 0.86;
  if (withPhoto) frame(c, b.x + b.w * 0.64, b.y, b.w * 0.36, b.h, look.frame, s.photo ?? hint, { radius: look.radius * u, name: 'Photo frame' });
  const qm = T(c, '\u201C', b.x - 0.6 * u, b.y - 4 * u, 14 * u, 16 * u, t.accT, { face: t.nf, lines: 1, name: 'Quote mark' });
  c.overlapOk.add(qm.id);
  const q = H(c, t, s.s ?? '', b.x, b.y + 11 * u, tw, 5.2 * u, t.ink, { lines: 5, name: 'Quote' });
  hr(c, b.x, q.y + q.h + 4 * u, 6 * u, t.acc, 0.4 * u, 'Rule');
  BB(c, t, s.note ?? '', b.x, q.y + q.h + 6.6 * u, tw, 3 * u, t.ink, { lines: 1, name: 'Author' });
}
export function rGallery(c: Ctx, t: Th, s: S6, b: Bx, look: Look, hint?: string) {
  const u = U(c), g = 2 * u, w1 = b.w * 0.5;
  frame(c, b.x, b.y, w1 - g / 2, b.h, look.frame === 'arch' ? 'arch' : 'rect', s.photo ?? hint, { radius: look.radius * u, name: 'Photo frame' });
  frame(c, b.x + w1 + g / 2, b.y, w1 - g / 2, b.h * 0.55 - g / 2, 'rect', s.photo ?? hint, { radius: look.radius * u, name: 'Photo frame' });
  const yy = b.y + b.h * 0.55 + g / 2, ww = (w1 - g / 2 - g) / 2;
  frame(c, b.x + w1 + g / 2, yy, ww, b.h * 0.45 - g / 2, 'rect', s.photo ?? hint, { radius: look.radius * u, name: 'Photo frame' });
  const tt = cards.accent(look.radius)(c, t, b.x + w1 + g / 2 + ww + g, yy, ww, b.h * 0.45 - g / 2, 0);
  B(c, tt, s.s ?? '', b.x + w1 + g / 2 + ww + g + 2.6 * u, yy + 2.6 * u, ww - 5.2 * u, 2.8 * u, tt.ink, { lines: 5, name: 'Caption' });
}
export function rPricing(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 3), n = it.length, g = 2.6 * u, cw = (b.w - (n - 1) * g) / n;
  it.forEach((x, i) => {
    const [tier, price, feats] = pf(x), cx = b.x + i * (cw + g), hi = i === 1;
    const tt = hi ? cards.accent(look.radius)(c, t, cx, b.y - 2 * u, cw, b.h + 2 * u, i) : look.card(c, t, cx, b.y, cw, b.h, i);
    const pad = 3 * u, y0 = hi ? b.y : b.y + 1.5 * u;
    L(c, tt, tier, cx + pad, y0 + pad, cw - 2 * pad, 2.6 * u, hi ? tt.ink : tt.accT, { name: 'Tier' });
    N(c, tt, price, cx + pad, y0 + pad + 5 * u, cw - 2 * pad, 8.4 * u, tt.ink, { name: 'Price' });
    hr(c, cx + pad, y0 + pad + 16 * u, cw - 2 * pad, hi ? withAlpha(tt.ink, 0.35) : tt.line, Math.max(2, 0.12 * u), 'Rule');
    (feats ?? '').split(';').slice(0, 4).forEach((f, j) => {
      const yy = y0 + pad + 19 * u + j * Math.min(6.4 * u, (b.h - pad - 21 * u) / 4);
      c.icon('lucide:check', cx + pad, yy + 0.3 * u, 2.9 * u, hi ? tt.ink : tt.accT, 'Icon');
      T(c, f.trim(), cx + pad + 4.6 * u, yy, cw - 2 * pad - 4.6 * u, 2.9 * u, tt.ink, { face: t.bf, lines: 1, name: 'Feature' });
    });
  });
}
export function rProcess(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 5), n = it.length, g = 1.2 * u, cw = (b.w - (n - 1) * g) / n, ah = 15 * u, y = b.y + Math.max(2 * u, (b.h - 46 * u) * 0.35);
  it.forEach((x, i) => {
    const [a, d] = pf(x), cx = b.x + i * (cw + g), tip = 3.4 * u;
    const col = mix(t.acc, t.bg, (i / Math.max(1, n - 1)) * 0.55);
    const dd = `M0 0H${r2(cw - tip)}L${r2(cw)} ${r2(ah / 2)}L${r2(cw - tip)} ${r2(ah)}H0${i ? `L${r2(tip)} ${r2(ah / 2)}` : ''}Z`;
    c.path(cx, y, cw, ah, dd, col, 'Step arrow');
    const tt = on(t, col);
    vmid(N(c, tt, String(i + 1).padStart(2, '0'), cx + (i ? tip + 1.6 * u : 2.4 * u), 0, cw - tip * 2 - 2 * u, 6 * u, tt.ink, { name: 'Step number' }), y + ah / 2);
    const sh2 = BB(c, t, a, cx, y + ah + 4 * u, cw - 1.6 * u, 3.5 * u, t.ink, { lines: 2, name: 'Step title' });
    if (d) B(c, t, d, cx, sh2.y + sh2.h + 1.6 * u, cw - 1.6 * u, 2.8 * u, t.mut, { lines: 4, name: 'Step detail' });
  });
  void look;
}
export function rMarket(c: Ctx, t: Th, s: S6, b: Bx) {
  const u = U(c), st = (s.stats ?? []).slice(0, 3), R = Math.min(b.h / 2, b.w * 0.24), cx = b.x + R, cy = b.y + b.h / 2;
  const cols = [mix(t.acc, t.bg, 0.78), mix(t.acc, t.bg, 0.5), t.acc];
  st.forEach((_, i) => { const r = R * (1 - i * 0.3); c.circle(cx, cy + (R - r), r, cols[i]!, 'Market circle'); });
  const tx = on(t, t.acc);
  vmid(N(c, tx, st[2]?.v ?? '', cx - R * 0.36, 0, R * 0.72, 4.6 * u, tx.ink, { align: 'center', name: 'Big figure' }), cy + R * 0.6);
  const lx = b.x + 2 * R + 6 * u, lw = b.x + b.w - lx;
  st.forEach((x, i) => {
    const yy = b.y + i * (b.h / 3) + 1.5 * u;
    c.circle(lx + 1.4 * u, yy + 3.6 * u, 1.4 * u, cols[i]!, 'Legend dot', i === 0 ? { stroke: { c: t.line, w: 2 } } : {});
    N(c, t, x.v, lx + 5 * u, yy, lw * 0.4, 7.4 * u, i === 2 ? t.accT : t.ink, { name: 'Big figure' });
    B(c, t, x.l, lx + 5 * u + lw * 0.42, yy + 1 * u, lw * 0.55 - 5 * u, 2.9 * u, t.mut, { lines: 3, name: 'Figure label' });
  });
}
export function rMatrix(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), it = (s.items ?? []).slice(0, 4), g = 2 * u, cw = (b.w - g) / 2, ch = (b.h - g) / 2;
  it.forEach((x, i) => {
    const [a, d] = pf(x), cx = b.x + (i % 2) * (cw + g), cy = b.y + Math.floor(i / 2) * (ch + g);
    const tt = i === 0 ? cards.accent(look.radius)(c, t, cx, cy, cw, ch, i) : look.card(c, t, cx, cy, cw, ch, i);
    const pad = 3 * u;
    N(c, tt, (a ?? '').slice(0, 1), cx + cw - pad - 10 * u, cy + pad - 1 * u, 10 * u, 9 * u, i === 0 ? withAlpha(tt.ink, 0.9) : tt.accT, { align: 'right', name: 'Letter' });
    BB(c, tt, a, cx + pad, cy + pad, cw - 2 * pad - 11 * u, 3.6 * u, tt.ink, { lines: 1, name: 'Quadrant title' });
    if (d) B(c, tt, d, cx + pad, cy + pad + 6.6 * u, cw - 2 * pad - 9 * u, 2.9 * u, tt.ink === t.ink ? tt.mut : tt.ink, { lines: 3, name: 'Quadrant text' });
  });
}
export function rTable(c: Ctx, t: Th, s: S6, b: Bx, look: Look) {
  const u = U(c), cols = s.cols ?? [], rows = (s.rows ?? []).map(pf), n = cols.length;
  const fr = cols.map((_, i) => (i ? 1 : 1.7)), tot = fr.reduce((a, x) => a + x, 0);
  const xs: number[] = []; let acc = b.x; fr.forEach((f) => { xs.push(acc); acc += (b.w * f) / tot; });
  const rh = Math.min(10 * u, (b.h - 4 * u) / (rows.length + 1));
  rr(c, b.x, b.y, b.w, rh, t.acc, 'Table header', look.radius ? 0.8 * u : 0);
  const th2 = on(t, t.acc);
  cols.forEach((h, i) => vmid(L(c, th2, h, xs[i]! + 2 * u, 0, (b.w * fr[i]!) / tot - 3 * u, 2.5 * u, th2.ink, { align: i ? 'right' : 'left', name: 'Column head' }), b.y + rh / 2));
  rows.forEach((r, j) => {
    const yy = b.y + (j + 1) * rh;
    if (j % 2 === 1) rr(c, b.x, yy, b.w, rh, t.soft, 'Table stripe');
    hr(c, b.x, yy + rh, b.w, t.line, Math.max(1.5, 0.1 * u), 'Rule');
    r.slice(0, n).forEach((v, i) => vmid(T(c, v, xs[i]! + 2 * u, 0, (b.w * fr[i]!) / tot - 3 * u, 2.9 * u, t.ink, { face: i ? t.bf : t.bb, lines: 1, align: i ? 'right' : 'left', name: 'Cell' }), yy + rh / 2));
  });
  if (s.note) B(c, t, s.note, b.x, b.y + (rows.length + 1) * rh + 2 * u, b.w, 2.22 * u, t.mut, { lines: 1, name: 'Note' });
}

export const RENDER: Partial<Record<Kind, (c: Ctx, t: Th, s: S6, b: Bx, look: Look, hint?: string) => void>> = {
  agenda: rAgenda, statement: rStatement, split: rSplit, cards: rCards, stats: rStats, chart: rChart, line: rLine, donut: rDonut,
  timeline: rTimeline, compare: rCompare, team: rTeam, quote: rQuote, gallery: rGallery, pricing: rPricing, process: rProcess,
  market: rMarket, matrix: rMatrix, table: rTable,
};

/* ---------------- systems ---------------- */
export interface Sys {
  look: Look;
  /** Paint background + chrome of a content slide; returns the theme for content and the content box (below the heading). */
  page: (c: Ctx, t: Th, k: Copy, s: S6, i: number, n: number) => { t: Th; b: Bx };
  cover: (c: Ctx, t: Th, k: Copy, s: S6) => void;
  section: (c: Ctx, t: Th, k: Copy, s: S6, i: number) => void;
  end: (c: Ctx, t: Th, k: Copy, s: S6) => void;
  motion?: MotionOpt;
}
/** Photo hint of a deck (labels.photo). */
export const ph = (k: Copy) => lab(k, 'photo') || undefined;
/** Standard heading block: kicker label + heading; returns the bottom y. */
export function head(c: Ctx, t: Th, s: S6, x: number, y: number, w: number, o: { size?: number; align?: 'left' | 'center'; kickCol?: string; lines?: number } = {}) {
  const u = c.u;
  let yy = y;
  if (s.kick) { const k = L(c, t, s.kick, x, yy, w, 2.3 * u, o.kickCol ?? t.accT, { align: o.align ?? 'left', name: 'Kicker' }); yy = k.y + k.h + 1.4 * u; }
  const h = H(c, t, s.h, x, yy, w, (o.size ?? 6.2) * u, t.ink, { lines: o.lines ?? 2, align: o.align ?? 'left', name: 'Heading' });
  return h.y + h.h;
}
export const pageNo = (i: number, n: number) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
/** Turn a system into a layout. */
export function deck(sys: Sys) {
  return (c: Ctx, k: Copy) => {
    const sl = slidesOf(k);
    const hint = lab(k, 'photo') || undefined;
    sl.forEach((s, i) => {
      if (i) c.newPage(s.h.slice(0, 40));
      else c.page.name = 'Cover';
      const t = th(c, k);
      if (s.k === 'cover') sys.cover(c, t, k, s);
      else if (s.k === 'section') sys.section(c, t, k, s, i);
      else if (s.k === 'end') sys.end(c, t, k, s);
      else {
        const { t: tt, b } = sys.page(c, t, k, s, i, sl.length);
        RENDER[s.k]?.(c, tt, s, b, sys.look, hint);
      }
    });
    if (lab(k, 'anim') === '1') motion6(c, sys.motion ?? {});
  };
}
export { th, on, T, vmid, H, B, BB, L, N, rr, ring, frame, mix, withAlpha, hr, vr, softShadow, archD, blobD, r2, parts, lab, chip, arrow, initials, pieRing, hbars };

/** Brand lockup: small geometric mark + name. kind 0 half-cut circle, 1 square, 2 diamond, 3 ring. Returns right x. */
export function brand(c: Ctx, t: Th, k: Copy, x: number, y: number, s: number, col = t.ink, mk = t.acc, kind = 0, align: 'left' | 'right' | 'center' = 'left') {
  const tx = T(c, k.brand ?? '', 0, 0, c.W * 0.4, Math.max(s * 0.62, c.minFont), col, { face: t.bb, lines: 1, name: 'Brand' });
  c.hug(tx, 2);
  const total = s * 1.45 + tx.w;
  const x0 = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
  c.drop(tx);
  if (kind === 1) c.rect(x0, y, s, s, mk, 'Brand mark', { radius: s * 0.22 });
  else if (kind === 2) c.path(x0, y, s, s, `M${r2(s / 2)} 0L${r2(s)} ${r2(s / 2)}L${r2(s / 2)} ${r2(s)}L0 ${r2(s / 2)}Z`, mk, 'Brand mark');
  else if (kind === 3) ring(c, x0 + s / 2, y + s / 2, s * 0.4, mk, s * 0.2, 'Brand mark');
  else c.path(x0, y, s, s, `M${r2(s / 2)} 0A${r2(s / 2)} ${r2(s / 2)} 0 1 1 ${r2(s / 2)} ${r2(s)}V${r2(s / 2)}H0A${r2(s / 2)} ${r2(s / 2)} 0 0 1 ${r2(s / 2)} 0Z`, mk, 'Brand mark');
  tx.x = r2(x0 + s * 1.45);
  tx.y = r2(y + s / 2 - tx.h / 2);
  c.add(tx);
  return x0 + total;
}
/** Footer row: left text, right page number. */
export function foot(c: Ctx, t: Th, left: string, i: number, n: number, y: number, x0: number, x1: number, col = t.mut) {
  const u = c.u;
  L(c, t, left, x0, y, (x1 - x0) * 0.6, 2.22 * u, col, { name: 'Footer' });
  L(c, t, pageNo(i, n), x1 - 20 * u, y, 20 * u, 2.22 * u, col, { align: 'right', name: 'Page number' });
}
/** Contact lines (web, email, phone) stacked; returns the bottom y. */
export function contactRows(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, size: number, col = t.ink, align: 'left' | 'center' = 'left') {
  let yy = y;
  for (const [ic, v] of [['lucide:globe', k.web], ['lucide:mail', k.email], ['lucide:phone', k.phone]] as const) {
    if (!v) continue;
    const tx = T(c, v, x + (align === 'left' ? size * 1.8 : 0), yy, w - (align === 'left' ? size * 1.8 : 0), size, col, { face: t.bf, lines: 1, align, name: 'Contact' });
    if (align === 'left') c.icon(ic, x, yy + (tx.h - size * 1.1) / 2, size * 1.1, t.accT, 'Icon');
    yy = tx.y + tx.h + size * 0.7;
  }
  return yy;
}
