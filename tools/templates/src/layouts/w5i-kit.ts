/**
 * W5-I helpers (NOT a layout module, never spread into LAYOUTS): education documents — worksheet / lesson-plan /
 * report-card page chrome, answer lines, number badges, clock faces, fraction pies, school crests, comic characters
 * and speech bubbles. Re-uses W4-H / W5-H / W5-A helpers read-only. All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { inks, grow, type Ink } from './w4h-kit.ts';
import { T, vs, vmid, bot, box, outline, hr, vr, node, arrow, segs, poly as polyLine, frame, faceOf, mix, withAlpha, contrast, read, onColor, lab, sp, type Pt } from './w5h-kit.ts';
import { E, X, an, loop, once, timing, done, st, rr, circ, circH, star, poly } from './w5a-kit.ts';

export { inks, grow, T, vs, vmid, bot, box, outline, hr, vr, node, arrow, segs, polyLine, frame, faceOf, mix, withAlpha, contrast, read, onColor, lab, sp, E, X, an, loop, once, timing, done, st, rr, circ, circH, star, poly };
export type { Ink, Pt };

export const r2 = (v: number) => Math.round(v * 100) / 100;
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);
export const inkOn = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.6 ? c.pal.ink : onColor(bg));

/* ---------------- faces ---------------- */
export interface Faces { hf: Face; bf: Face; lf: Face; nf: Face; sf: Face }
/** Head / body / label / number / script faces; labels hf, bf, lf, nf, sf override the pair. */
export function faces(c: Ctx, k: Copy): Faces {
  const L = k.labels ?? {};
  const hf = L.hf ? faceOf(L.hf, Number(L.hw ?? 700)) : c.fp.head;
  const bf = L.bf ? faceOf(L.bf, 400, { lineH: 1.45 }) : c.fp.body;
  const lf = L.lf ? faceOf(L.lf, Number(L.lw ?? 700), { ls: 0.12, upper: true }) : c.fp.label ?? { ...bf, weight: 700, ls: 0.12, upper: true };
  const nf = L.nf ? faceOf(L.nf, Number(L.nw ?? 700)) : hf;
  const sf = L.sf ? faceOf(L.sf, 400) : c.fp.script ?? faceOf('caveat', 700);
  return { hf, bf, lf, nf, sf };
}
export const bold = (f: Face, w = 700): Face => ({ ...f, weight: w });

/* ---------------- lines ---------------- */
/** n ruled answer lines (one stroked path). Returns bottom y. */
export function ansLines(c: Ctx, x: number, y: number, w: number, n: number, gap: number, col: string, name = 'Answer lines', dash?: number[]): number {
  if (n <= 0) return y;
  const L: Pt[][] = [];
  for (let i = 0; i < n; i++) L.push([[x, y + gap * (i + 1)], [x + w, y + gap * (i + 1)]]);
  const o = segs(c, L, col, Math.max(2, 0.1 * c.u), name);
  if (dash) (o as ShapeObj).stroke = { ...(o as ShapeObj).stroke!, dash };
  return y + gap * n;
}
/** Label + underline field ("Name: ______"). Returns the objects. */
export function field(c: Ctx, label: string, x: number, y: number, w: number, size: number, ink: string, line: string, face: Face, name = 'Field'): Obj[] {
  const t = T(c, label, x, y, w * 0.6, size, ink, { name: `${name} label`, face, lines: 1 });
  c.hug(t);
  const lx = t.x + t.w + size * 0.4;
  const l = hr(c, lx, y + t.h * 0.86, Math.max(size, x + w - lx), line, Math.max(2, 0.1 * c.u), `${name} line`);
  return [t, l];
}
/** Number badge: circle + centred number. */
export function badgeNum(c: Ctx, n: string | number, cx: number, cy: number, d: number, fill: string, face: Face, name = 'Number'): Obj[] {
  const ci = c.circle(cx, cy, d / 2, fill, `${name} badge`);
  const t = T(c, String(n), cx - d / 2, cy, d, d * 0.5, inkOn(c, fill), { name, face: bold(face), align: 'center', lines: 1 });
  vmid(t, cy);
  return [ci, t];
}
/** Pill label (rounded rect + text) hugging its text; x is left edge (or centre when align center). */
export function pillLabel(c: Ctx, s: string, x: number, y: number, size: number, fill: string, face: Face, o: { ink?: string; name?: string; center?: boolean; maxW?: number; pad?: number } = {}): Obj[] {
  const ink = o.ink ?? inkOn(c, fill);
  const pad = o.pad ?? size * 0.7;
  const t = T(c, s, x + pad, y, (o.maxW ?? c.W * 0.6) - 2 * pad, size, ink, { name: o.name ?? 'Label', face, lines: 1 });
  c.hug(t);
  const h = t.h + size * 0.5;
  const w = t.w + 2 * pad;
  const bx = o.center ? x - w / 2 : x;
  t.x = r2(bx + pad);
  const b = c.rect(bx, y, w, h, fill, `${o.name ?? 'Label'} pill`, { radius: h / 2 });
  c.front(t);
  vmid(t, y + h / 2);
  return [b, t];
}

/* ---------------- worksheet / document chrome ---------------- */
export interface Area { x: number; y: number; w: number; y1: number; M: number; ink: Ink; f: Faces }
/**
 * Worksheet page: header (kicker, title, instructions, optional icon), Name / Date / Class fields, footer with a score box.
 * labels.hs = header style: 'tab' (default) | 'spine' | 'frame' | 'band'. Returns the free content area.
 */
export function wsPage(c: Ctx, k: Copy, o: { icon?: string; score?: string; fields?: string[] } = {}): Area {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const ink = inks(c, k), f = faces(c, k);
  const hs = lab(k, 'hs', 'tab');
  c.bg('#ffffff');
  let x = M, w = W - 2 * M, y = M;
  const icon = o.icon ?? k.icon;
  if (hs === 'spine') {
    c.rect(0, 0, 3.2 * u, H, ink.band, 'Spine');
    c.rect(3.2 * u, 0, 0.8 * u, H, ink.band2, 'Spine accent');
    x = M + 1.5 * u; w = W - x - M;
  } else if (hs === 'frame') {
    outline(c, 3.4 * u, 3.4 * u, W - 6.8 * u, H - 6.8 * u, ink.band, 0.35 * u, 'Page frame', 3 * u);
    y = M + 0.6 * u;
  } else if (hs === 'band') {
    c.rect(0, 0, W, 2.2 * u, ink.band, 'Top band');
    c.rect(0, 2.2 * u, W, 0.7 * u, ink.band2, 'Top band accent');
    y = M + 0.8 * u;
  }
  // kicker
  const kick = k.kicker ?? '';
  let ty = y;
  if (hs === 'tab') {
    const p = pillLabel(c, kick || 'Worksheet', x, y, 1.45 * u, ink.band, f.lf, { name: 'Subject', ink: ink.onBand });
    ty = bot(p[0]!) + 1.6 * u;
  } else if (kick) {
    const t = T(c, kick, x, y, w * 0.7, 1.45 * u, ink.accT, { name: 'Subject', face: f.lf, lines: 1 });
    ty = bot(t) + 1 * u;
  }
  const iw = icon ? 9 * u : 0;
  const title = T(c, k.head, x, ty, w - iw - 2 * u, 4.6 * u, ink.ink, { name: 'Title', face: f.hf, lines: 2 });
  let yy = bot(title) + 1 * u;
  if (k.sub) { const s = T(c, k.sub, x, yy, w - iw - 2 * u, 1.75 * u, ink.muted, { name: 'Instructions', face: f.bf, lines: 3 }); yy = bot(s) + 0.4 * u; }
  if (icon) {
    const s = 9 * u, ix = x + w - s, iy = y;
    c.rect(ix, iy, s, s, ink.soft2, 'Icon tile', { radius: 2.2 * u });
    c.icon(icon, ix + 1.6 * u, iy + 1.6 * u, s - 3.2 * u, icon.startsWith('noto:') ? '#000000' : ink.acc, 'Topic icon');
    yy = Math.max(yy, iy + s);
  }
  // fields strip
  yy += 1.8 * u;
  const flds = o.fields ?? sp(lab(k, 'fields', 'Name|Date|Class'));
  const fh = 4.6 * u;
  c.rect(x, yy, w, fh, ink.soft, 'Fields strip', { radius: fh / 2 });
  const total = flds.reduce((s, l) => s + (l.toLowerCase().startsWith('name') ? 2.2 : 1), 0);
  let fx = x + 2 * u;
  const fw = w - 4 * u;
  flds.forEach((l, i) => {
    const ww = (fw * (l.toLowerCase().startsWith('name') ? 2.2 : 1)) / total;
    field(c, `${l}:`, fx, yy + fh / 2 - 1.05 * u, ww - 2 * u, 1.5 * u, ink.ink, mix(ink.ink, '#ffffff', 0.45), bold(f.bf), `Field ${i + 1}`);
    fx += ww;
  });
  yy += fh + 2.6 * u;
  // footer
  const fy = H - M + 1.2 * u;
  hr(c, x, fy - 1.6 * u, w, ink.line, Math.max(2, 0.1 * u), 'Footer rule');
  const brand = [k.brand, lab(k, 'grade')].filter(Boolean).join('  ·  ');
  if (brand) T(c, brand, x, fy - 0.6 * u, w * 0.6, 1.3 * u, ink.muted, { name: 'Footer', face: f.bf, lines: 1 });
  const score = o.score ?? lab(k, 'score', 'Score:   ____ / 10');
  if (score !== '-') {
    const t = T(c, score, x + w * 0.5, fy - 0.6 * u, w * 0.5, 1.3 * u, ink.ink, { name: 'Score', face: bold(f.bf), align: 'right', lines: 1 });
    c.hug(t);
  }
  return { x, y: yy, w, y1: fy - 3.4 * u, M, ink, f };
}

/** Section heading inside a worksheet: small numbered/coloured tag + text. Returns bottom y. */
export function secHead(c: Ctx, A: Area, s: string, y: number, n?: string | number, size = 2.1): number {
  const u = c.u;
  let x = A.x;
  if (n !== undefined) { badgeNum(c, n, x + 1.6 * u, y + 1.6 * u, 3.2 * u, A.ink.band, A.f.hf, 'Section number'); x += 4.4 * u; }
  const t = T(c, s, x, y, A.x + A.w - x, size * u, A.ink.ink, { name: 'Section title', face: A.f.hf, lines: 2 });
  if (n !== undefined) vmid(t, y + 1.6 * u);
  return Math.max(bot(t), y + 3.2 * u);
}

/* ---------------- art ---------------- */
/** Clock face: rim, 12 ticks, numbers (optional), hands for h:m (or none). Returns objects. */
export function clock(c: Ctx, cx: number, cy: number, r: number, h: number | null, m: number, o: { rim: string; face: string; ink: string; hand: string; nums?: boolean; numFace?: Face; name?: string }): Obj[] {
  const out: Obj[] = [];
  const nm = o.name ?? 'Clock';
  out.push(c.circle(cx, cy, r, o.rim, `${nm} rim`));
  out.push(c.circle(cx, cy, r * 0.9, o.face, `${nm} face`));
  let d = '';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
    const r0 = r * (big ? 0.76 : 0.82), r1 = r * 0.87, t = r * (big ? 0.022 : 0.009);
    const s = Math.sin(a), co = Math.cos(a);
    const p = (rad: number, off: number): Pt => [r + s * rad + co * off, r - co * rad + s * off];
    d += poly([p(r0, -t), p(r1, -t), p(r1, t), p(r0, t)]);
  }
  out.push(c.path(cx - r, cy - r, 2 * r, 2 * r, d, o.ink, `${nm} ticks`));
  if (o.nums && o.numFace) {
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2, rr0 = r * 0.665;
      const t = T(c, String(i), cx + Math.sin(a) * rr0 - r * 0.15, 0, r * 0.3, Math.max(c.minFont, r * 0.135), o.ink, { name: `${nm} number`, face: o.numFace, align: 'center', lines: 1 });
      vmid(t, cy - Math.cos(a) * rr0);
      c.overlapOk.add(t.id);
      out.push(t);
    }
  }
  if (h !== null) {
    const hand = (ang: number, len: number, wd: number, name: string) => {
      const s = Math.sin(ang), co = Math.cos(ang);
      const p = (rad: number, off: number): Pt => [r + s * rad + co * off, r - co * rad + s * off];
      out.push(c.path(cx - r, cy - r, 2 * r, 2 * r, poly([p(-len * 0.12, -wd), p(len, -wd * 0.45), p(len, wd * 0.45), p(-len * 0.12, wd)]), o.hand, name));
    };
    hand((((h % 12) + m / 60) / 12) * Math.PI * 2, r * 0.33, r * 0.05, `${nm} hour hand`);
    hand((m / 60) * Math.PI * 2, r * 0.49, r * 0.036, `${nm} minute hand`);
  }
  out.push(c.circle(cx, cy, r * 0.06, o.hand, `${nm} centre`));
  return out;
}

/** Sector path (pie slice) in a 2r box, from a0 to a1 (radians, 0 = top, clockwise). */
export function sector(r: number, a0: number, a1: number): string {
  const p = (a: number): Pt => [r + Math.sin(a) * r, r - Math.cos(a) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return `M${n1(r)} ${n1(r)}L${n1(x0)} ${n1(y0)}A${n1(r)} ${n1(r)} 0 ${big} 1 ${n1(x1)} ${n1(y1)}Z`;
}
/** Fraction pie: n slices, first k shaded. */
export function pie(c: Ctx, cx: number, cy: number, r: number, n: number, k: number, fill: string, empty: string, line: string, name = 'Fraction circle'): Obj[] {
  const out: Obj[] = [];
  out.push(c.circle(cx, cy, r, empty, `${name} base`));
  if (k > 0) out.push(c.path(cx - r, cy - r, 2 * r, 2 * r, k >= n ? circ(r, r, r) : sector(r, 0, (k / n) * Math.PI * 2), fill, `${name} shaded`));
  const L: Pt[][] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; L.push([[cx, cy], [cx + Math.sin(a) * r, cy - Math.cos(a) * r]]); }
  if (n > 1) out.push(segs(c, L, line, Math.max(2, r * 0.03), `${name} spokes`));
  out.push(c.circle(cx, cy, r, { t: 'none' }, `${name} outline`, { stroke: { c: line, w: Math.max(2, r * 0.035) } }));
  return out;
}
/** Fraction bar: n cells, first k shaded. */
export function fbar(c: Ctx, x: number, y: number, w: number, h: number, n: number, k: number, fill: string, empty: string, line: string, name = 'Fraction bar'): Obj[] {
  const out: Obj[] = [];
  out.push(c.rect(x, y, w, h, empty, `${name} base`));
  if (k > 0) out.push(c.rect(x, y, (w * k) / n, h, fill, `${name} shaded`));
  const L: Pt[][] = [];
  for (let i = 1; i < n; i++) L.push([[x + (w * i) / n, y], [x + (w * i) / n, y + h]]);
  if (L.length) out.push(segs(c, L, line, Math.max(2, h * 0.04), `${name} dividers`));
  out.push(c.rect(x, y, w, h, { t: 'none' }, `${name} outline`, { stroke: { c: line, w: Math.max(2, h * 0.05) } }));
  return out;
}

/** School crest: shield with an open book and a star. */
export function crest(c: Ctx, x: number, y: number, s: number, fill: string, fg: string, name = 'School crest'): Obj[] {
  const w = s, h = s * 1.15;
  const sh = `M0 0H${n1(w)}V${n1(h * 0.52)}C${n1(w)} ${n1(h * 0.8)} ${n1(w * 0.7)} ${n1(h * 0.93)} ${n1(w / 2)} ${n1(h)}C${n1(w * 0.3)} ${n1(h * 0.93)} 0 ${n1(h * 0.8)} 0 ${n1(h * 0.52)}Z`;
  const out: Obj[] = [c.path(x, y, w, h, sh, fill, name)];
  const bw = w * 0.62, bh = h * 0.26, bx = (w - bw) / 2, by = h * 0.48;
  const book = poly([[bx, by], [bx + bw * 0.48, by + bh * 0.16], [bx + bw * 0.48, by + bh], [bx, by + bh * 0.84]]) + poly([[bx + bw * 0.52, by + bh * 0.16], [bx + bw, by], [bx + bw, by + bh * 0.84], [bx + bw * 0.52, by + bh]]);
  out.push(c.path(x, y, w, h, book, fg, `${name} book`));
  const ss = w * 0.3;
  out.push(c.path(x + (w - ss) / 2, y + h * 0.12, ss, ss, star(ss, ss), fg, `${name} star`));
  return out;
}

/* ---------------- comics ---------------- */
export type Mood = 'happy' | 'grin' | 'wow' | 'sad' | 'think' | 'cross' | 'smirk' | 'calm';
export interface Who { skin: string; hair: string; shirt: string; style: number; kind?: 'kid' | 'robot' | 'cat' | 'owl'; pants?: string }
const SKINS = ['#f6d3b3', '#e8b48c', '#c98e62', '#8d5a3b', '#f1c9a5', '#5c3a24'];
const HAIRS = ['#2b1d16', '#6b3e1f', '#c98a3b', '#1d1d1d', '#a3562b', '#e0b85a'];
/** Pick a cast member from a seed string "skin,hair,shirt,style[,kind]" or defaults. */
export function who(spec: string | undefined, i: number, shirt: string): Who {
  const a = (spec ?? '').split(',').map((x) => x.trim());
  const kind = (a[4] as Who['kind']) || 'kid';
  return { skin: SKINS[Number(a[0] ?? i) % SKINS.length]!, hair: HAIRS[Number(a[1] ?? i + 1) % HAIRS.length]!, shirt: a[2] && a[2].startsWith('#') ? a[2] : shirt, style: Number(a[3] ?? i) % 6, kind };
}
/**
 * Our own simple cartoon figure (head-and-shoulders bust) in a box (x, y, w=h*0.8, h). Faces left or right.
 * kinds: kid (6 hair styles), robot, cat, owl. Returns the objects (not grouped so each part is editable).
 */
export function figure(c: Ctx, x: number, y: number, h: number, p: Who, mood: Mood, o: { flip?: boolean; ink?: string; name?: string; arm?: 'up' | 'point' | 'none' } = {}): Obj[] {
  const out: Obj[] = [];
  const nm = o.name ?? 'Character';
  const ink = o.ink ?? '#1f1a17';
  const w = h * 0.8, cx = x + w / 2;
  const hr0 = h * 0.26; // head radius
  const hcY = y + h * 0.36;
  const sw = Math.max(2, h * 0.012);
  const st0 = { stroke: { c: ink, w: sw, join: 'round' as const } };
  // body (shoulders)
  const bw = w * 0.86, bt = y + h * 0.66;
  const body = `M${n1(w / 2 - bw / 2)} ${n1(h)}C${n1(w / 2 - bw / 2)} ${n1(h * 0.78)} ${n1(w / 2 - bw * 0.3)} ${n1(bt - y)} ${n1(w / 2)} ${n1(bt - y)}C${n1(w / 2 + bw * 0.3)} ${n1(bt - y)} ${n1(w / 2 + bw / 2)} ${n1(h * 0.78)} ${n1(w / 2 + bw / 2)} ${n1(h)}Z`;
  const kind = p.kind ?? 'kid';
  if (kind === 'robot') {
    out.push(c.path(x, y, w, h, body, p.shirt, `${nm} body`, st0));
    out.push(c.rect(cx - w * 0.12, bt + h * 0.08, w * 0.24, h * 0.12, mix(p.shirt, '#ffffff', 0.5), `${nm} panel`, { radius: h * 0.02, ...st0 }));
    out.push(c.rect(cx - w * 0.03, hcY + hr0 * 0.8, w * 0.06, h * 0.08, '#9aa4b2', `${nm} neck`, st0));
    out.push(c.rect(cx - hr0 * 1.1, hcY - hr0 * 0.95, hr0 * 2.2, hr0 * 1.85, '#cbd5e1', `${nm} head`, { radius: hr0 * 0.35, ...st0 }));
    out.push(c.rect(cx - sw, hcY - hr0 * 1.4, sw * 2, hr0 * 0.45, ink, `${nm} antenna`));
    out.push(c.circle(cx, hcY - hr0 * 1.45, hr0 * 0.13, p.shirt, `${nm} antenna tip`, st0));
    out.push(c.rect(cx - hr0 * 0.85, hcY - hr0 * 0.55, hr0 * 1.7, hr0 * 0.75, '#1e293b', `${nm} visor`, { radius: hr0 * 0.3 }));
    const ex = hr0 * 0.4, ey = hcY - hr0 * 0.18, er = hr0 * 0.15;
    const eyeC = mood === 'cross' ? '#f87171' : '#67e8f9';
    out.push(c.circle(cx - ex, ey, er, eyeC, `${nm} eye`));
    out.push(c.circle(cx + ex, ey, er, eyeC, `${nm} eye`));
    const my = hcY + hr0 * 0.5;
    out.push(c.path(cx - hr0 * 0.45, my - hr0 * 0.15, hr0 * 0.9, hr0 * 0.3, mood === 'sad' || mood === 'cross' ? `M0 ${n1(hr0 * 0.3)}Q${n1(hr0 * 0.45)} 0 ${n1(hr0 * 0.9)} ${n1(hr0 * 0.3)}` : mood === 'wow' ? circ(hr0 * 0.45, hr0 * 0.15, hr0 * 0.13) : `M0 0Q${n1(hr0 * 0.45)} ${n1(hr0 * 0.3)} ${n1(hr0 * 0.9)} 0`, mood === 'wow' ? ink : { t: 'none' }, `${nm} mouth`, mood === 'wow' ? {} : { stroke: { c: ink, w: sw * 1.4, cap: 'round' } }));
    return out;
  }
  if (kind === 'cat' || kind === 'owl') {
    const fur = p.hair, belly = mix(fur, '#ffffff', 0.6);
    out.push(c.path(x, y, w, h, body, fur, `${nm} body`, st0));
    out.push(c.ellipse(cx - w * 0.2, bt + h * 0.06, w * 0.4, h * 0.3, belly, `${nm} belly`));
    if (kind === 'cat') {
      const ear = (dx: number) => poly([[cx + dx * hr0 * 0.95 - x, hcY - hr0 * 0.4 - y], [cx + dx * hr0 * 0.85 - x, hcY - hr0 * 1.25 - y], [cx + dx * hr0 * 0.2 - x, hcY - hr0 * 0.85 - y]]);
      out.push(c.path(x, y, w, h, ear(-1) + ear(1), fur, `${nm} ears`, st0));
      out.push(c.ellipse(cx - hr0 * 1.05, hcY - hr0 * 0.9, hr0 * 2.1, hr0 * 1.8, fur, `${nm} head`, st0));
    } else {
      const tuft = poly([[cx - hr0 * 1.0 - x, hcY - hr0 * 0.6 - y], [cx - hr0 * 0.8 - x, hcY - hr0 * 1.25 - y], [cx - hr0 * 0.3 - x, hcY - hr0 * 0.85 - y]]) + poly([[cx + hr0 * 1.0 - x, hcY - hr0 * 0.6 - y], [cx + hr0 * 0.3 - x, hcY - hr0 * 0.85 - y], [cx + hr0 * 0.8 - x, hcY - hr0 * 1.25 - y]]);
      out.push(c.path(x, y, w, h, tuft, fur, `${nm} tufts`, st0));
      out.push(c.ellipse(cx - hr0 * 1.05, hcY - hr0 * 0.95, hr0 * 2.1, hr0 * 1.95, fur, `${nm} head`, st0));
      out.push(c.circle(cx - hr0 * 0.42, hcY - hr0 * 0.15, hr0 * 0.42, '#ffffff', `${nm} eye ring`, st0));
      out.push(c.circle(cx + hr0 * 0.42, hcY - hr0 * 0.15, hr0 * 0.42, '#ffffff', `${nm} eye ring`, st0));
      out.push(c.path(cx - hr0 * 0.13, hcY + hr0 * 0.15, hr0 * 0.26, hr0 * 0.3, poly([[0, 0], [hr0 * 0.26, 0], [hr0 * 0.13, hr0 * 0.3]]), '#f59e0b', `${nm} beak`, st0));
    }
  } else {
    out.push(c.path(x, y, w, h, body, p.shirt, `${nm} shirt`, st0));
    out.push(c.path(x, y, w, h, `M${n1(w / 2 - w * 0.09)} ${n1(bt - y)}Q${n1(w / 2)} ${n1(bt - y + h * 0.07)} ${n1(w / 2 + w * 0.09)} ${n1(bt - y)}Z`, mix(p.shirt, '#ffffff', 0.35), `${nm} collar`));
    out.push(c.rect(cx - hr0 * 0.32, hcY + hr0 * 0.7, hr0 * 0.64, h * 0.1, p.skin, `${nm} neck`, st0));
    // back hair (long styles)
    if (p.style === 2 || p.style === 5) out.push(c.path(x, y, w, h, rr(cx - hr0 * 1.15 - x, hcY - hr0 * 1.05 - y, hr0 * 2.3, hr0 * (p.style === 2 ? 2.5 : 1.9), hr0 * 0.9), p.hair, `${nm} hair back`, st0));
    out.push(c.ellipse(cx - hr0 * 1.12, hcY - hr0 * 0.12, hr0 * 0.4, hr0 * 0.5, p.skin, `${nm} ear`, st0));
    out.push(c.ellipse(cx + hr0 * 0.72, hcY - hr0 * 0.12, hr0 * 0.4, hr0 * 0.5, p.skin, `${nm} ear`, st0));
    out.push(c.circle(cx, hcY, hr0, p.skin, `${nm} head`, st0));
    // front hair
    const hx = cx - x, hy = hcY - y, R = hr0;
    const top = [
      `M${n1(hx - R * 1.02)} ${n1(hy - R * 0.05)}C${n1(hx - R * 1.1)} ${n1(hy - R * 1.2)} ${n1(hx + R * 1.1)} ${n1(hy - R * 1.25)} ${n1(hx + R * 1.02)} ${n1(hy - R * 0.05)}C${n1(hx + R * 0.6)} ${n1(hy - R * 0.55)} ${n1(hx - R * 0.2)} ${n1(hy - R * 0.35)} ${n1(hx - R * 1.02)} ${n1(hy - R * 0.05)}Z`,
      poly([[hx - R * 1.02, hy - R * 0.1], [hx - R * 0.8, hy - R * 0.85], [hx - R * 0.45, hy - R * 0.75], [hx - R * 0.3, hy - R * 1.1], [hx, hy - R * 0.85], [hx + R * 0.25, hy - R * 1.15], [hx + R * 0.5, hy - R * 0.8], [hx + R * 0.85, hy - R * 0.9], [hx + R * 1.02, hy - R * 0.1], [hx + R * 0.5, hy - R * 0.5], [hx - R * 0.5, hy - R * 0.45]]),
      `M${n1(hx - R * 1.08)} ${n1(hy + R * 0.2)}C${n1(hx - R * 1.2)} ${n1(hy - R * 1.3)} ${n1(hx + R * 1.2)} ${n1(hy - R * 1.3)} ${n1(hx + R * 1.08)} ${n1(hy + R * 0.2)}L${n1(hx + R * 0.8)} ${n1(hy - R * 0.3)}C${n1(hx + R * 0.3)} ${n1(hy - R * 0.55)} ${n1(hx - R * 0.3)} ${n1(hy - R * 0.55)} ${n1(hx - R * 0.8)} ${n1(hy - R * 0.3)}Z`,
      `M${n1(hx - R * 0.95)} ${n1(hy - R * 0.3)}C${n1(hx - R * 0.9)} ${n1(hy - R * 1.05)} ${n1(hx + R * 0.9)} ${n1(hy - R * 1.05)} ${n1(hx + R * 0.95)} ${n1(hy - R * 0.3)}C${n1(hx + R * 0.4)} ${n1(hy - R * 0.62)} ${n1(hx - R * 0.4)} ${n1(hy - R * 0.62)} ${n1(hx - R * 0.95)} ${n1(hy - R * 0.3)}Z`,
      circ(hx - R * 0.55, hy - R * 0.75, R * 0.45) + circ(hx, hy - R * 0.95, R * 0.5) + circ(hx + R * 0.55, hy - R * 0.75, R * 0.45) + circ(hx - R * 0.9, hy - R * 0.3, R * 0.32) + circ(hx + R * 0.9, hy - R * 0.3, R * 0.32),
      `M${n1(hx - R * 1.05)} ${n1(hy)}C${n1(hx - R * 1.15)} ${n1(hy - R * 1.25)} ${n1(hx + R * 1.15)} ${n1(hy - R * 1.25)} ${n1(hx + R * 1.05)} ${n1(hy)}C${n1(hx + R * 0.7)} ${n1(hy - R * 0.4)} ${n1(hx + R * 0.1)} ${n1(hy - R * 0.75)} ${n1(hx - R * 0.15)} ${n1(hy - R * 0.4)}C${n1(hx - R * 0.45)} ${n1(hy - R * 0.5)} ${n1(hx - R * 0.8)} ${n1(hy - R * 0.3)} ${n1(hx - R * 1.05)} ${n1(hy)}Z`,
    ][p.style % 6]!;
    out.push(c.path(x, y, w, h, top, p.hair, `${nm} hair`, st0));
    if (p.style === 2) out.push(c.circle(cx + (o.flip ? -1 : 1) * hr0 * 0.95, hcY - hr0 * 0.75, hr0 * 0.22, p.shirt, `${nm} hair bow`, st0));
  }
  // face features (kid / cat / owl share)
  const look = (o.flip ? -1 : 1) * hr0 * 0.08;
  const ey = hcY - hr0 * 0.12, ex = hr0 * 0.4;
  const eyeR = kind === 'owl' ? hr0 * 0.2 : hr0 * 0.12;
  if (mood === 'happy' || mood === 'grin' || mood === 'calm') {
    if (mood === 'calm') {
      const arc = (x0: number) => `M${n1(x0 - eyeR)} ${n1(eyeR * 0.6)}Q${n1(x0)} ${n1(-eyeR * 0.6)} ${n1(x0 + eyeR)} ${n1(eyeR * 0.6)}`;
      out.push(c.path(cx - ex - eyeR * 2, ey - eyeR, ex * 2 + eyeR * 4, eyeR * 1.6, arc(eyeR * 2) + arc(eyeR * 2 + ex * 2), { t: 'none' }, `${nm} eyes`, { stroke: { c: ink, w: sw * 1.5, cap: 'round' } }));
    } else {
      out.push(c.circle(cx - ex + look, ey, eyeR, ink, `${nm} eye`));
      out.push(c.circle(cx + ex + look, ey, eyeR, ink, `${nm} eye`));
    }
  } else {
    out.push(c.circle(cx - ex + look, ey, eyeR * (mood === 'wow' ? 1.25 : 1), ink, `${nm} eye`));
    out.push(c.circle(cx + ex + look, ey, eyeR * (mood === 'wow' ? 1.25 : 1), ink, `${nm} eye`));
  }
  if (kind !== 'owl') {
    out.push(c.circle(cx - ex + look - eyeR * 0.3, ey - eyeR * 0.35, eyeR * 0.32, '#ffffff', `${nm} eye shine`));
    out.push(c.circle(cx + ex + look - eyeR * 0.3, ey - eyeR * 0.35, eyeR * 0.32, '#ffffff', `${nm} eye shine`));
  }
  // brows
  const bY = ey - hr0 * 0.32;
  const bh = hr0 * 0.3, mid = bh / 2;
  const brow = (x0: number, dir: number) => {
    const tilt = mood === 'cross' ? dir * hr0 * 0.1 : mood === 'sad' ? -dir * hr0 * 0.09 : mood === 'think' ? (dir > 0 ? -hr0 * 0.1 : 0) : 0;
    return `M${n1(x0 - hr0 * 0.16)} ${n1(mid - tilt)}L${n1(x0 + hr0 * 0.16)} ${n1(mid + tilt)}`;
  };
  if (kind === 'kid') out.push(c.path(cx - ex - hr0 * 0.3 + look, bY - mid, ex * 2 + hr0 * 0.6, bh, brow(hr0 * 0.3, -1) + brow(hr0 * 0.3 + ex * 2, 1), { t: 'none' }, `${nm} brows`, { stroke: { c: mix(p.hair, ink, 0.4), w: sw * 1.6, cap: 'round' } }));
  // cheeks
  if (mood === 'happy' || mood === 'grin' || mood === 'calm') {
    out.push(c.circle(cx - hr0 * 0.62, hcY + hr0 * 0.25, hr0 * 0.13, withAlpha('#f472b6', 0.45), `${nm} cheek`));
    out.push(c.circle(cx + hr0 * 0.62, hcY + hr0 * 0.25, hr0 * 0.13, withAlpha('#f472b6', 0.45), `${nm} cheek`));
  }
  // mouth
  if (kind !== 'owl') {
    const my = hcY + hr0 * (kind === 'cat' ? 0.38 : 0.42), mw = hr0 * 0.5;
    const mx = cx - mw / 2 + look;
    if (mood === 'grin' || mood === 'wow') {
      const d = mood === 'grin' ? `M0 0H${n1(mw)}Q${n1(mw)} ${n1(mw * 0.7)} ${n1(mw / 2)} ${n1(mw * 0.7)}Q0 ${n1(mw * 0.7)} 0 0Z` : circ(mw / 2, mw * 0.32, mw * 0.3);
      out.push(c.path(mx, my - mw * 0.05, mw, mw * 0.7, d, '#7f1d1d', `${nm} mouth`, { stroke: { c: ink, w: sw, join: 'round' } }));
    } else {
      const d = mood === 'sad' ? `M0 ${n1(mw * 0.3)}Q${n1(mw / 2)} 0 ${n1(mw)} ${n1(mw * 0.3)}` : mood === 'cross' || mood === 'think' ? `M0 ${n1(mw * 0.15)}L${n1(mw * 0.8)} ${n1(mw * 0.1)}` : mood === 'smirk' ? `M0 ${n1(mw * 0.12)}Q${n1(mw * 0.6)} ${n1(mw * 0.3)} ${n1(mw)} 0` : `M0 0Q${n1(mw / 2)} ${n1(mw * 0.4)} ${n1(mw)} 0`;
      out.push(c.path(mx, my, mw, mw * 0.4, d, { t: 'none' }, `${nm} mouth`, { stroke: { c: ink, w: sw * 1.5, cap: 'round' } }));
    }
  }
  if (kind === 'cat') {
    out.push(c.path(cx - hr0 * 0.08 + look, hcY + hr0 * 0.18, hr0 * 0.16, hr0 * 0.12, poly([[0, 0], [hr0 * 0.16, 0], [hr0 * 0.08, hr0 * 0.12]]), '#f472b6', `${nm} nose`));
    const wh: Pt[][] = [[[cx - hr0 * 0.35, hcY + hr0 * 0.3], [cx - hr0 * 1.05, hcY + hr0 * 0.2]], [[cx - hr0 * 0.35, hcY + hr0 * 0.38], [cx - hr0 * 1.0, hcY + hr0 * 0.45]], [[cx + hr0 * 0.35, hcY + hr0 * 0.3], [cx + hr0 * 1.05, hcY + hr0 * 0.2]], [[cx + hr0 * 0.35, hcY + hr0 * 0.38], [cx + hr0 * 1.0, hcY + hr0 * 0.45]]];
    out.push(segs(c, wh, ink, sw * 0.8, `${nm} whiskers`));
  }
  // raised hand
  if (o.arm === 'up' || o.arm === 'point') {
    const s = o.flip ? -1 : 1;
    const hx2 = cx + s * w * 0.42, hy2 = o.arm === 'up' ? y + h * 0.42 : y + h * 0.6;
    const col = kind === 'kid' ? p.skin : p.hair;
    out.push(c.circle(hx2, hy2, h * 0.07, col, `${nm} hand`, st0));
  }
  return out;
}

/** Speech bubble (or thought / shout) pointing at (tx, ty) with text inside. Returns [shape, text]. */
export function bubble(c: Ctx, x: number, y: number, w: number, h: number, tx: number, ty: number, s: string, size: number, face: Face, o: { kind?: 'say' | 'think' | 'shout'; fill?: string; ink?: string; line?: string; name?: string; lines?: number; top?: boolean } = {}): [ShapeObj, TextObj] {
  const nm = o.name ?? 'Speech bubble';
  const fill = o.fill ?? '#ffffff', ink = o.ink ?? '#161616', line = o.line ?? '#161616';
  const sw = Math.max(2, 0.28 * c.u);
  const kind = o.kind ?? 'say';
  // text first (to size the bubble height)
  const kx = kind === 'say' ? 1.3 : 2.2, ky = kind === 'say' ? 0.8 : 1.5;
  const t = T(c, s, x + size * kx, y, Math.max(size * 3, w - 2 * size * kx), size, ink, { name: `${nm} text`, face, align: 'center', lines: o.lines ?? 5, maxH: Math.max(size * 1.3, h - 2 * size * ky) });
  c.hug(t, 4);
  const padX = size * (kind === 'say' ? 1.3 : 2.2), padY = size * (kind === 'say' ? 0.8 : 1.5);
  const hh = Math.min(h, Math.max(t.h + 2 * padY, size * 3));
  const W2 = Math.min(w, Math.max(t.w + 2 * padX, hh * 1.4));
  const lx = x + (w - W2) / 2, ly = o.top ? y : y + (h - hh) / 2;
  t.x = r2(lx + (W2 - t.w) / 2);
  const H2 = hh;
  let d: string;
  if (kind === 'shout') {
    const pts: Pt[] = [];
    const n = 22;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rk = i % 2 ? 1.0 : 0.84;
      pts.push([W2 / 2 + Math.cos(a) * (W2 / 2) * rk, H2 / 2 + Math.sin(a) * (H2 / 2) * rk]);
    }
    d = poly(pts);
  } else if (kind === 'think') {
    const n = Math.max(9, Math.round((W2 + H2) / (size * 1.6)));
    const P: Pt[] = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; P.push([W2 / 2 + Math.cos(a) * W2 * 0.43, H2 / 2 + Math.sin(a) * H2 * 0.4]); }
    d = 'M' + n1(P[0]![0]) + ' ' + n1(P[0]![1]);
    for (let i = 0; i < n; i++) { const p = P[i]!, q = P[(i + 1) % n]!; const ch = Math.hypot(q[0] - p[0], q[1] - p[1]); d += 'A' + n1(ch * 0.62) + ' ' + n1(ch * 0.62) + ' 0 0 1 ' + n1(q[0]) + ' ' + n1(q[1]); }
    d += 'Z';
  } else {
    d = rr(0, 0, W2, H2, Math.min(H2 * 0.45, W2 * 0.2));
  }
  // tail
  const bx = lx + W2 / 2, byc = ly + H2 / 2;
  const ang = Math.atan2(ty - byc, tx - bx);
  const edgeX = bx + Math.cos(ang) * W2 * 0.36, edgeY = byc + Math.sin(ang) * H2 * 0.36;
  const nx = -Math.sin(ang), ny = Math.cos(ang), tw = Math.min(W2, H2) * 0.16;
  { const f = 0.82; tx = edgeX + (tx - edgeX) * f; ty = edgeY + (ty - edgeY) * f; }
  let tailD = '';
  if (kind === 'think') {
    for (let i = 1; i <= 3; i++) { const f = 0.25 + i * 0.22; const px = edgeX + (tx - edgeX) * f - lx, py = edgeY + (ty - edgeY) * f - ly; tailD += circ(px, py, tw * (0.8 - i * 0.18)); }
  } else tailD = poly([[edgeX + nx * tw - lx, edgeY + ny * tw - ly], [tx - lx, ty - ly], [edgeX - nx * tw - lx, edgeY - ny * tw - ly]]);
  // bounding box including the tail point
  const minX = Math.min(0, tx - lx), minY = Math.min(0, ty - ly), maxX = Math.max(W2, tx - lx), maxY = Math.max(H2, ty - ly);
  const shift = (dd: string) => dd.replace(/([MLHVQCA])([^MLHVQCAZ]*)/g, (m, cmd: string, args: string) => {
    const nums = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (!nums.length) return cmd;
    if (cmd === 'H') return `H${n1(nums[0]! - minX)}`;
    if (cmd === 'V') return `V${n1(nums[0]! - minY)}`;
    if (cmd === 'A') return `A${nums.map((v, i) => (i === 5 ? n1(v - minX) : i === 6 ? n1(v - minY) : String(v))).join(' ')}`;
    return cmd + nums.map((v, i) => n1(i % 2 ? v - minY : v - minX)).join(' ');
  });
  c.path(lx + minX, ly + minY, maxX - minX, maxY - minY, shift(tailD), fill, nm + ' tail', { stroke: { c: line, w: sw, join: 'round' } });
  const sh = c.path(lx + minX, ly + minY, maxX - minX, maxY - minY, shift(d), fill, nm, { stroke: { c: line, w: sw, join: 'round' } });
  c.front(t);
  vmid(t, byc);
  return [sh, t];
}
/** Caption box (rectangular narration). */
export function caption(c: Ctx, x: number, y: number, w: number, s: string, size: number, face: Face, fill: string, ink: string, line: string, name = 'Caption'): Obj[] {
  const pad = size * 0.5;
  const t = T(c, s, x + pad, y + pad * 0.7, w - 2 * pad, size, ink, { name: `${name} text`, face, lines: 3 });
  const b = c.rect(x, y, w, t.h + pad * 1.4, fill, name, { stroke: { c: line, w: Math.max(2, 0.22 * c.u) } });
  c.front(t);
  return [b, t];
}

/* ---------------- animation helpers for decks ---------------- */
/** Stagger entrances for a list of objects (skips page-covering shapes): returns next delay. */
export function stagger(objs: (Obj | Obj[] | null | undefined)[], type: string, start: number, step: number, ms?: number): number {
  let d = start;
  for (const o of objs) {
    if (!o || (Array.isArray(o) && !o.length)) continue;
    an(o, E(type, d, ms));
    d += step;
  }
  return d;
}
