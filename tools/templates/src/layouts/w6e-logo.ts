/**
 * W6-E logo layouts (category `logo`, 500 x 500). Twenty-six original lockups built around the constructed mark library
 * `mark6()` (w6e-kit) — none re-skins the W4-E / W5-N / WP5 logo sets.
 * Premium: ring crest, arch window, foil monogram band, botanical wreath, signature, oval label, deco fan, emboss seal,
 * interlocked monogram. Professional: horizontal lockup, stacked lockup, tab lockup, pixel monogram, cut letter, plaque,
 * two-weight wordmark, orbit accent. Modern: gradient orb, brutalist block, chrome sparkle, stacked words, overlap shapes,
 * tilted sticker, Swiss grid, line-art mark, halftone disc.
 * Copy: brand, head (descriptor), sub (tagline), note (est. line), icon; labels.{th, ty, mark, mc, bgs, sc, est}.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sty6, L, word, centerAll, wreathD, vmid, at, centerV, centerH, symbol6, drawMark, mark6, initials, rd, NOF, gold, ring, arcBandD, archRing, arcText,
  grain, spark, withAlpha, contrast, mix, circ, rr, poly, T, type St,
} from './w6e-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;

function setup(c: Ctx, k: Copy) {
  const s = sty6(c, k), t = s.t;
  const b = L(k, 'bgs', 'flat');
  if (b === 'grad') c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  else if (b === 'radial') c.bg({ t: 'radial', cx: 0.5, cy: 0.45, r: 0.75, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  else c.bg(t.bg);
  if (b === 'grain') grain(c, t.ink, 650, 0.05);
  return s;
}
/** Mark colours: a = accent (or ink with labels.mc = ink), b = accent2 when visible else ink. */
function mc(s: St, k: Copy): [string, string] {
  const t = s.t;
  const a2 = contrast(t.accent2, t.bg) >= 1.7 ? t.accent2 : t.ink;
  if (L(k, 'mc') === 'ink') return [t.ink, t.accent];
  if (L(k, 'mc') === 'mono') return [t.ink, t.ink];
  if (L(k, 'mc') === 'acc') return [t.accent, t.accent];
  return [t.accent, a2];
}
const acc = (s: St, bg?: string) => rd(bg ?? s.t.bg, s.t.accent);

/* ======================= PREMIUM ======================= */

/** 1. Ring crest: double hairline ring, arc brand on top, arc note below, two-letter monogram in the middle. */
export function e6LogoRing(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 50 * u;
  const R = 38 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, ring(R, R, R, 0.5 * u) + ring(R, R, R - 1.6 * u, 0.25 * u), acc(s), 'Ring');
  const R2 = 25 * u;
  c.path(cx - R2, cy - R2, 2 * R2, 2 * R2, ring(R2, R2, R2, 0.3 * u), withAlpha(t.ink, 0.5), 'Inner ring');
  arcText(c, (k.brand ?? '').toUpperCase(), { cx, cy, R: R - 6.4 * u, top: true, size: 5 * u, color: t.ink, maxDeg: 190, ls: 0.24, name: 'Brand arc' });
  if (k.head) arcText(c, k.head.toUpperCase(), { cx, cy, R: R - 6.4 * u, top: false, size: 3 * u, color: acc(s), maxDeg: 110, ls: 0.24, name: 'Descriptor arc' });
  for (const sx of [-1, 1]) c.path(cx + sx * (R - 6.4 * u) - 1.6 * u, cy - 1.6 * u, 3.2 * u, 3.2 * u, spark(3.2 * u, 0.18), acc(s), 'Star');
  const m = L(k, 'mark');
  if (m) drawMark(c, m, cx - 11 * u, cy - 11 * u, 22 * u, ...mc(s, k));
  else {
    const ini = initials(k.brand ?? 'A');
    const a = T(c, ini, { x: cx - R2, y: 0, w: 2 * R2, size: 17 * u, face: y.h, color: t.ink, name: 'Monogram', align: 'center', maxLines: 1 });
    vmid(a, cy);
  }
  if (k.note) vmid(word(c, k.note, cx, 0, 40 * u, 2.9 * u, y.l, t.muted, 'Established'), cy + R + 5 * u);
}

/** 2. Arch window: tall arch outline with the mark inside, spaced-cap brand, descriptor between hairlines. */
export function e6LogoArch(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const aw = 30 * u, ah = 40 * u, ax = cx - aw / 2, ay = 9 * u;
  c.path(ax, ay, aw, ah, archRing(0, 0, aw, ah, 0.5 * u) + archRing(1.6 * u, 1.6 * u, aw - 3.2 * u, ah - 1.6 * u, 0.25 * u), acc(s), 'Arch');
  symbol6(c, k, cx - 9 * u, ay + ah - 23 * u, 18 * u, ...mc(s, k), s);
  const b = word(c, k.brand, cx, 0, 84 * u, 11 * u, y.h, t.ink, 'Brand name', { lines: 2, ls: 0.06 });
  const d = word(c, k.head, cx, 0, 60 * u, 3 * u, y.l, acc(s), 'Descriptor');
  const n = word(c, k.sub, cx, 0, 76 * u, 3 * u, y.b, t.muted, 'Tagline');
  at(b, ay + ah + 5 * u);
  if (d && b) {
    at(d, b.y + b.h + 3 * u);
    for (const sx of [-1, 1]) c.rect(sx < 0 ? d.x - 9 * u : d.x + d.w + 2 * u, d.y + d.h / 2, 7 * u, Math.max(1.5, 0.25 * u), acc(s), 'Rule');
  }
  if (n) at(n, (d ?? b)!.y + (d ?? b)!.h + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 3. Foil monogram band: giant foil-gradient initial, brand set on a band that crosses its lower third. */
export function e6LogoFoil(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const ini = initials(k.brand ?? 'A', 1);
  const big = T(c, ini, { x: 10 * u, y: 0, w: 80 * u, size: 62 * u, face: y.h, fill: gold(t.accent), color: t.accent, name: 'Foil initial', align: 'center', maxLines: 1 });
  vmid(big, 44 * u);
  c.overlapOk.add(big.id);
  const by = 56 * u, bh = 14 * u;
  c.rect(8 * u, by, 84 * u, bh, t.bg, 'Name band');
  c.rect(8 * u, by, 84 * u, Math.max(1.5, 0.3 * u), acc(s), 'Band rule');
  c.rect(8 * u, by + bh - Math.max(1.5, 0.3 * u), 84 * u, Math.max(1.5, 0.3 * u), acc(s), 'Band rule');
  const b = word(c, (k.brand ?? '').toUpperCase(), cx, 0, 78 * u, 6.4 * u, y.h, t.ink, 'Brand name', { ls: 0.18 });
  vmid(b, by + bh / 2);
  if (b) c.overlapOk.add(b.id);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor');
  at(d, by + bh + 4 * u);
  if (k.note) at(word(c, k.note, cx, 0, 50 * u, 2.9 * u, y.l, acc(s), 'Established'), (d ? d.y + d.h : by + bh) + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 4. Botanical wreath: two leaf arcs around a script brand, descriptor below. */
export function e6LogoWreath(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 46 * u;
  const D = 70 * u, R = 31 * u;
  const leaf = acc(s);
  c.path(0, 0, W, c.H, wreathD(cx, cy, R, 200, 340, 8, 7 * u, 0.5 * u), leaf, 'Wreath left');
  c.path(0, 0, W, c.H, wreathD(cx, cy, R, 160, 20, 8, 7 * u, 0.5 * u), leaf, 'Wreath right');
  const sm = L(k, 'mark');
  if (sm) drawMark(c, sm, cx - 4.5 * u, cy - 23 * u, 9 * u, ...mc(s, k));
  const b = T(c, k.brand ?? '', { x: cx - 25 * u, y: 0, w: 50 * u, size: 11 * u, face: y.s, color: t.ink, name: 'Brand name', align: 'center', maxLines: 2 });
  vmid(b, cy + 1 * u);
  const d = word(c, k.head, cx, 0, 64 * u, 3 * u, y.l, t.ink, 'Descriptor', { ls: 0.3 });
  at(d, cy + D / 2 + 3 * u);
  if (k.note) at(word(c, k.note, cx, 0, 50 * u, 2.9 * u, y.l, t.muted, 'Established'), (d ? d.y + d.h : cy + D / 2) + 2 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 5. Signature: small mark, large script name, hairline and tracked descriptor. */
export function e6LogoSignature(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const sm = L(k, 'mark') ? drawMark(c, L(k, 'mark'), cx - 5 * u, 0, 10 * u, ...mc(s, k)) : [];
  const b = T(c, k.brand ?? '', { x: 8 * u, y: 0, w: 84 * u, size: 15 * u, face: y.s, color: t.ink, name: 'Signature', align: 'center', maxLines: 2 });
  c.hug(b); b.x = r2(cx - b.w / 2);
  const rule = c.rect(cx - 16 * u, 0, 32 * u, Math.max(1.5, 0.25 * u), acc(s), 'Rule');
  const d = word(c, k.head, cx, 0, 76 * u, 3 * u, y.l, t.ink, 'Descriptor', { ls: 0.36 });
  const n = word(c, k.sub, cx, 0, 76 * u, 3 * u, y.b, t.muted, 'Tagline');
  let yy = 0;
  for (const o of sm) o.y = 0;
  yy = sm.length ? 10 * u + 4 * u : 0;
  b.y = yy; yy += b.h + 3 * u;
  rule.y = yy; yy += 3.4 * u;
  if (d) { d.y = yy; yy += d.h + 2 * u; }
  if (n) n.y = yy;
  centerV([...sm, b, rule, d, n], 8 * u, 92 * u);
}

/** 6. Oval label: double hairline oval, serif brand, small caps above/below, dots at the ends. */
export function e6LogoOval(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 50 * u;
  const rx = 44 * u, ry = 27 * u;
  const ov = (a: number, b: number) => `M${cx - a} ${cy}A${a} ${b} 0 1 1 ${cx + a} ${cy}A${a} ${b} 0 1 1 ${cx - a} ${cy}Z`;
  const ovH = (a: number, b: number) => `M${cx - a} ${cy}A${a} ${b} 0 1 0 ${cx + a} ${cy}A${a} ${b} 0 1 0 ${cx - a} ${cy}Z`;
  const fillOval = L(k, 'solid') === '1';
  if (fillOval) c.path(0, 0, W, c.H, ov(rx, ry), t.accent, 'Oval fill');
  const ink = fillOval ? rd(t.accent, t.onAccent) : t.ink;
  const ac = fillOval ? rd(t.accent, t.onAccent) : acc(s);
  c.path(0, 0, W, c.H, ov(rx, ry) + ovH(rx - 0.5 * u, ry - 0.5 * u) + ov(rx - 2 * u, ry - 2 * u) + ovH(rx - 2.3 * u, ry - 2.3 * u), fillOval ? t.bg : acc(s), 'Oval frame');
  for (const sx of [-1, 1]) c.circle(cx + sx * (rx + 4 * u), cy, 1.2 * u, acc(s), 'Dot');
  const b = word(c, k.brand, cx, 0, 64 * u, 10 * u, y.h, ink, 'Brand name', { lines: 2 });
  const top = word(c, k.note, cx, 0, 40 * u, 2.9 * u, y.l, ac, 'Established', { ls: 0.24 });
  const d = word(c, k.head, cx, 0, 52 * u, 2.9 * u, y.l, ac, 'Descriptor', { ls: 0.2 });
  let yy = 0;
  if (top) { top.y = 0; yy = top.h + 2 * u; }
  if (b) { b.y = yy; yy += b.h + 2 * u; }
  if (d) d.y = yy;
  centerV([top, b, d], cy - ry * 0.75, cy + ry * 0.75);
  if (k.sub) at(word(c, k.sub, cx, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline'), cy + ry + 6 * u);
}

/** 7. Deco fan: stepped art-deco fan above wide spaced caps between double rules. */
export function e6LogoDeco(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, base = 44 * u;
  const col = acc(s);
  let d = '';
  for (let i = 0; i < 4; i++) d += arcBandD(cx, base, (24 - i * 6) * u, 2.4 * u, 180, 360);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i + 1) * (Math.PI / 8), r0 = 6 * u, r1 = 28 * u;
    const p = (r: number, aa: number) => [cx + r * Math.cos(aa), base + r * Math.sin(aa)] as [number, number];
    d += poly([p(r0, a - 0.012), p(r1, a - 0.03), p(r1, a + 0.03), p(r0, a + 0.012)]);
  }
  c.path(0, 0, W, c.H, d, col, 'Deco fan');
  c.rect(14 * u, base + 2 * u, 72 * u, Math.max(1.5, 0.5 * u), col, 'Rule');
  c.rect(14 * u, base + 3.6 * u, 72 * u, Math.max(1.5, 0.22 * u), col, 'Rule');
  const b = word(c, (k.brand ?? '').toUpperCase(), cx, 0, 84 * u, 10.5 * u, y.h, t.ink, 'Brand name', { lines: 2, ls: 0.2 });
  at(b, base + 8 * u);
  const yb = b ? b.y + b.h + 3 * u : base + 20 * u;
  c.rect(14 * u, yb, 72 * u, Math.max(1.5, 0.22 * u), col, 'Rule');
  const dd = word(c, k.head, cx, 0, 72 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.3 });
  at(dd, yb + 3 * u);
  if (k.note) at(word(c, k.note, cx, 0, 50 * u, 2.9 * u, y.l, col, 'Established'), (dd ? dd.y + dd.h : yb) + 2 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 8. Emboss seal: raised disc with highlight / shadow, mark inside, brand + descriptor below. */
export function e6LogoEmboss(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 36 * u, R = 20 * u;
  const lite = mix(t.bg, '#ffffff', t.dark ? 0.08 : 0.5), dark = mix(t.bg, '#000000', t.dark ? 0.35 : 0.12);
  c.circle(cx, cy, R, t.bg, 'Seal', { shadow: { c: withAlpha(dark, 0.9), x: 0.8 * u, y: 1.2 * u, blur: 2.4 * u } });
  c.circle(cx, cy, R, { t: 'linear', angle: 135, stops: [{ o: 0, c: lite }, { o: 1, c: t.bg2 }] }, 'Seal face');
  c.path(cx - R + 2 * u, cy - R + 2 * u, 2 * R - 4 * u, 2 * R - 4 * u, ring(R - 2 * u, R - 2 * u, R - 2 * u, 0.3 * u), withAlpha(t.accent, 0.7), 'Seal ring');
  symbol6(c, k, cx - 10 * u, cy - 10 * u, 20 * u, ...mc(s, k), s);
  const b = word(c, k.brand, cx, 0, 84 * u, 11 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  at(b, cy + R + 7 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, acc(s), 'Descriptor', { ls: 0.28 });
  at(d, (b ? b.y + b.h : cy + R) + 2.6 * u);
  if (k.sub) at(word(c, k.sub, cx, 0, 80 * u, 3 * u, y.b, t.muted, 'Tagline'), (d ? d.y + d.h : cy + R + 16 * u) + 2 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 9. Interlocked monogram: two initials in head + italic faces overlapping diagonally, caps brand beneath. */
export function e6LogoInterlock(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const ini = initials(k.brand ?? 'AB', 2).padEnd(2, initials(k.brand ?? 'A', 1));
  const a = T(c, ini[0]!, { x: cx - 30 * u, y: 0, w: 30 * u, size: 38 * u, face: y.h, color: t.ink, name: 'Monogram letter 1', align: 'right', maxLines: 1 });
  const b = T(c, ini[1]!, { x: cx - 6 * u, y: 0, w: 30 * u, size: 38 * u, face: y.i, color: acc(s), name: 'Monogram letter 2', align: 'left', maxLines: 1 });
  c.hug(a, 0); c.hug(b, 0);
  a.x = r2(cx - a.w + 4 * u); b.x = r2(cx - 4 * u);
  a.y = r2(14 * u); b.y = r2(20 * u);
  c.overlapOk.add(a.id); c.overlapOk.add(b.id);
  centerH([a, b], 0, W);
  const top = Math.max(a.y + a.h, b.y + b.h);
  c.rect(cx - 5 * u, top + 3 * u, 10 * u, Math.max(1.5, 0.3 * u), acc(s), 'Rule');
  const br = word(c, (k.brand ?? '').toUpperCase(), cx, 0, 86 * u, 5.4 * u, y.h, t.ink, 'Brand name', { ls: 0.26 });
  at(br, top + 7 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.28 });
  at(d, (br ? br.y + br.h : top + 14 * u) + 2.4 * u);
  centerV([a, b, ...c.objs.filter((o) => o.name === 'Rule'), br, d], 8 * u, 92 * u);
}

/* ======================= PROFESSIONAL ======================= */

/** 10. Horizontal lockup: mark, vertical hairline, brand + descriptor; whole group centred. */
export function e6LogoLockupH(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cy = 50 * u;
  const ms = 25 * u;
  const mk = symbol6(c, k, 0, cy - ms / 2, ms, ...mc(s, k), s);
  const b = word(c, k.brand ?? '', 0, 0, 54 * u, 10.5 * u, y.h, t.ink, 'Brand name', { anchor: 'left', lines: 2 })!;
  const d = word(c, k.head, 0, 0, 56 * u, 3 * u, y.l, acc(s), 'Descriptor', { anchor: 'left' });
  const gap = 2 * u;
  const th = b.h + (d ? d.h + gap : 0);
  b.y = r2(cy - th / 2);
  if (d) d.y = r2(b.y + b.h + gap);
  const tw = Math.max(b.w, d?.w ?? 0);
  const total = ms + 10 * u + tw, x0 = (W - total) / 2;
  for (const o of mk) o.x = r2(x0 + (o.x - 0));
  const vx = x0 + ms + 5 * u;
  c.rect(vx, cy - Math.max(th, ms) / 2, Math.max(1.5, 0.25 * u), Math.max(th, ms), withAlpha(t.ink, 0.35), 'Divider');
  b.x = r2(vx + 5 * u); if (d) d.x = r2(vx + 5 * u);
  if (k.sub) at(word(c, k.sub, W / 2, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline'), cy + Math.max(th, ms) / 2 + 8 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 11. Stacked lockup: large mark, brand, descriptor flanked by short rules. */
export function e6LogoLockupV(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const ms = 30 * u;
  const mk = symbol6(c, k, cx - ms / 2, 0, ms, ...mc(s, k), s);
  const b = word(c, k.brand, cx, 0, 86 * u, 12 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  const d = word(c, k.head, cx, 0, 60 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.26 });
  let yy = ms + 6 * u;
  for (const o of mk) o.y = r2(o.y);
  if (b) { b.y = yy; yy += b.h + 2.6 * u; }
  if (d) d.y = yy;
  const rules: Obj[] = [];
  if (d) for (const sx of [-1, 1]) rules.push(c.rect(sx < 0 ? d.x - 8 * u : d.x + d.w + 2 * u, d.y + d.h / 2, 6 * u, Math.max(1.5, 0.25 * u), acc(s), 'Rule'));
  centerV([...mk, b, d, ...rules], 10 * u, 90 * u);
}

/** 12. Tab lockup: brand inside an outlined box, mark sits on the top edge and breaks the border. */
export function e6LogoTab(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const b = word(c, k.brand, cx, 0, 70 * u, 10.5 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  const d = word(c, k.head, cx, 0, 64 * u, 3 * u, y.l, acc(s), 'Descriptor', { ls: 0.22 });
  const bw = Math.max(b?.w ?? 0, d?.w ?? 0) + 16 * u, bh = (b?.h ?? 0) + (d ? d.h + 2 * u : 0) + 18 * u;
  const bx = cx - bw / 2, by = 50 * u - bh / 2 + 6 * u;
  c.rect(bx, by, bw, bh, NOF, 'Box', { stroke: { c: t.ink, w: Math.max(2, 0.5 * u) }, radius: L(k, 'round') ? 3 * u : 0 });
  const ms = 16 * u;
  c.rect(cx - ms / 2 - 2.4 * u, by - 2 * u, ms + 4.8 * u, 4 * u, t.bg, 'Gap');
  symbol6(c, k, cx - ms / 2, by - ms / 2, ms, ...mc(s, k), s);
  if (b) b.y = r2(by + 11 * u);
  if (d) d.y = r2((b ? b.y + b.h : by + 11 * u) + 2 * u);
  if (k.note) at(word(c, k.note, cx, 0, 50 * u, 2.9 * u, y.l, t.muted, 'Established'), by + bh + 4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

const PX: Record<string, string> = {
  A: '.###.#...######...##...#', B: '####.#...#####.#...#####.', C: '.#####....#....#.....####', D: '####.#...##...##...#####.', E: '######....####.#....#####',
  F: '######....####.#....#....', G: '.#####....#..###...#.####', H: '#...##...#######...##...#', I: '#####..#....#....#..#####', J: '..###...#....#.#..#..##..',
  K: '#...##..#.###..#..#.#...#', L: '#....#....#....#....#####', M: '#...###.###.#.##...##...#', N: '#...###..##.#.##..###...#', O: '.###.#...##...##...#.###.',
  P: '####.#...#####.#....#....', Q: '.###.#...##.#.##..#..##.#', R: '####.#...#####.#..#.#...#', S: '.#####.....###.....#####.', T: '#####..#....#....#....#..',
  U: '#...##...##...##...#.###.', V: '#...##...##...#.#.#...#..', W: '#...##...##.#.###.###...#', X: '#...#.#.#...#...#.#.#...#', Y: '#...#.#.#...#....#....#..',
  Z: '#####...#...#...#...#####',
};
/** 13. Pixel monogram: 5 x 5 grid of rounded tiles spelling the initial, faint empty tiles, mono brand. */
export function e6LogoPixel(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const ch = initials(k.brand ?? 'A', 1), bits = PX[ch] ?? PX.A!;
  const cell = 7 * u, gap = 1.2 * u, gw = 5 * cell + 4 * gap, gx = cx - gw / 2, gy = 14 * u;
  let on = '', off = '', hi = '';
  const hiIdx = bits.indexOf('#');
  for (let i = 0; i < 25; i++) {
    const x = (i % 5) * (cell + gap), yy = Math.floor(i / 5) * (cell + gap);
    const d = rr(x, yy, cell, cell, L(k, 'sq') ? 0.6 * u : cell / 2);
    if (bits[i] === '#') { if (i === hiIdx) hi += d; else on += d; } else off += d;
  }
  c.path(gx, gy, gw, gw, off, withAlpha(t.ink, t.dark ? 0.12 : 0.08), 'Grid');
  c.path(gx, gy, gw, gw, on, t.accent, 'Pixel letter');
  c.path(gx, gy, gw, gw, hi, contrast(t.accent2, t.bg) > 1.6 ? t.accent2 : t.ink, 'Pixel accent');
  const b = word(c, k.brand, cx, 0, 86 * u, 10 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  at(b, gy + gw + 7 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor');
  at(d, (b ? b.y + b.h : gy + gw + 16 * u) + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 14. Cut letter: heavy initial sliced by a diagonal cut, accent square; brand + descriptor to the right. */
export function e6LogoCut(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cy = 50 * u;
  const box = 30 * u;
  const tile = c.rect(0, cy - box / 2, box, box, t.accent, 'Letter tile', { radius: L(k, 'round') ? 5 * u : 0 });
  const ini = initials(k.brand ?? 'A', 1);
  const L1 = T(c, ini, { x: 0, y: 0, w: box, size: 24 * u, face: y.h, color: rd(t.accent, t.onAccent, 3), name: 'Initial', align: 'center', maxLines: 1 });
  vmid(L1, cy);
  const slash = c.path(0, cy - box / 2, box, box, poly([[box * 0.62, 0], [box * 0.7, 0], [box * 0.38, box], [box * 0.3, box]]), t.accent, 'Cut');
  c.overlapOk.add(L1.id);
  const b = word(c, k.brand ?? '', 0, 0, 52 * u, 9.5 * u, y.h, t.ink, 'Brand name', { anchor: 'left', lines: 2 })!;
  const d = word(c, k.head, 0, 0, 52 * u, 3 * u, y.l, acc(s), 'Descriptor', { anchor: 'left' });
  const th = b.h + (d ? d.h + 1.6 * u : 0);
  b.y = r2(cy - th / 2); if (d) d.y = r2(b.y + b.h + 1.6 * u);
  const total = box + 6 * u + Math.max(b.w, d?.w ?? 0), x0 = (W - total) / 2;
  tile.x = r2(x0); L1.x = r2(x0); slash.x = r2(x0);
  b.x = r2(x0 + box + 6 * u); if (d) d.x = b.x;
  if (k.sub) at(word(c, k.sub, W / 2, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline'), cy + box / 2 + 9 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 15. Plaque: mark, thick rule, brand, thin rule, descriptor — a sturdy stacked plaque. */
export function e6LogoPlaque(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const ms = 16 * u;
  const mk = symbol6(c, k, cx - ms / 2, 0, ms, ...mc(s, k), s);
  const b = word(c, (k.brand ?? '').toUpperCase(), cx, 0, 80 * u, 11 * u, y.h, t.ink, 'Brand name', { lines: 2, ls: 0.04 });
  const bw = Math.max(40 * u, (b?.w ?? 0) + 6 * u);
  const r1 = c.rect(cx - bw / 2, 0, bw, 1.6 * u, t.ink, 'Thick rule');
  const r3 = c.rect(cx - bw / 2, 0, bw, Math.max(1.5, 0.3 * u), t.ink, 'Thin rule');
  const d = word(c, k.head, cx, 0, bw, 3 * u, y.l, acc(s), 'Descriptor', { ls: 0.3 });
  let yy = ms + 4 * u;
  r1.y = r2(yy); yy += 1.6 * u + 3.4 * u;
  if (b) { b.y = r2(yy); yy += b.h + 3 * u; }
  r3.y = r2(yy); yy += 3.6 * u;
  if (d) d.y = r2(yy);
  for (const o of mk) o.y = r2(o.y);
  centerV([...mk, r1, b, r3, d], 10 * u, 90 * u);
}

/** 16. Two-weight wordmark: first word heavy, rest light in accent, small mark above-left, descriptor under. */
export function e6LogoTwoWeight(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const words = (k.brand ?? '').split(' ');
  const w1 = L(k, 'w1') || words[0]!, w2 = L(k, 'w2') || words.slice(1).join(' ');
  const lightF = { ...y.b, weight: 400, lineH: 1.0 };
  let size = 11 * u, a!: ReturnType<typeof T>, b!: ReturnType<typeof T>;
  for (let i = 0; i < 14; i++) {
    a = T(c, w1, { x: 0, y: 0, w: W, size, face: { ...y.h, lineH: 1.0 }, color: t.ink, name: 'Brand word 1', maxLines: 1 }); c.hug(a, 0);
    b = T(c, w2 || ' ', { x: 0, y: 0, w: W, size, face: lightF, color: acc(s), name: 'Brand word 2', maxLines: 1 }); c.hug(b, 0);
    if (a.w + b.w + 1.6 * u <= 84 * u) break;
    c.drop(a); c.drop(b); size *= 0.93;
  }
  const total = a.w + (w2 ? b.w + 1.6 * u : 0), x0 = cx - total / 2, yy = 46 * u;
  a.x = r2(x0); a.y = r2(yy);
  if (w2) { b.x = r2(x0 + a.w + 1.6 * u); b.y = r2(yy + a.h - b.h); } else c.drop(b);
  const m = L(k, 'mark');
  if (m) drawMark(c, m, x0, yy - 13 * u, 9 * u, ...mc(s, k));
  else c.rect(x0, yy - 4 * u, 8 * u, 1.4 * u, acc(s), 'Accent bar');
  const d = word(c, k.head, x0, 0, 84 * u, 3 * u, y.l, t.muted, 'Descriptor', { anchor: 'left', ls: 0.22 });
  at(d, yy + a.h + 3 * u);
  if (k.sub) at(word(c, k.sub, x0, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline', { anchor: 'left' }), (d ? d.y + d.h : yy + a.h) + 2 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 17. Orbit accent: solid disc with the mark, a partial accent ring orbiting it, brand below. */
export function e6LogoOrbitDisc(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 36 * u, R = 16 * u;
  c.circle(cx, cy, R, t.accent, 'Disc');
  const R2 = R + 4.4 * u;
  const a2 = contrast(t.accent2, t.bg) >= 1.6 ? t.accent2 : t.ink;
  c.path(cx - R2, cy - R2, 2 * R2, 2 * R2, arcBandD(R2, R2, R2, 1.2 * u, 200, 340), a2, 'Orbit arc');
  c.circle(cx + R2 * Math.cos((340 * Math.PI) / 180) - 0.6 * u * Math.cos((340 * Math.PI) / 180), cy + R2 * Math.sin((340 * Math.PI) / 180), 1.8 * u, a2, 'Orbit dot');
  const on = rd(t.accent, t.onAccent, 3);
  symbol6(c, k, cx - 9 * u, cy - 9 * u, 18 * u, on, on, s);
  const b = word(c, k.brand, cx, 0, 86 * u, 11 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  at(b, cy + R2 + 6 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.22 });
  at(d, (b ? b.y + b.h : cy + R2 + 14 * u) + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/* ======================= MODERN ======================= */

/** 18. Gradient orb: layered radial orb mark with glass highlight, lower-case wordmark. */
export function e6LogoOrb(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 38 * u, R = 17 * u;
  const a2 = t.accent2;
  c.circle(cx, cy, R, { t: 'radial', cx: 0.32, cy: 0.3, r: 0.85, stops: [{ o: 0, c: mix(a2, '#ffffff', 0.35) }, { o: 0.55, c: t.accent }, { o: 1, c: mix(t.accent, '#000000', 0.25) }] }, 'Orb');
  c.circle(cx + 6 * u, cy + 5 * u, R * 0.55, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(a2, 0.9) }, { o: 1, c: withAlpha(a2, 0) }] }, 'Orb glow');
  c.ellipse(cx - R * 0.55, cy - R * 0.72, R * 0.7, R * 0.36, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#ffffff', 0.7) }, { o: 1, c: withAlpha('#ffffff', 0) }] }, 'Highlight', { rot: -18 });
  const b = word(c, (k.brand ?? '').toLowerCase(), cx, 0, 86 * u, 12 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  at(b, cy + R + 7 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor');
  at(d, (b ? b.y + b.h : cy + R + 16 * u) + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 19. Brutalist block: ink slab with hard offset shadow, heavy brand, sticker with descriptor. */
export function e6LogoBrutal(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const b0 = T(c, (k.brand ?? '').toUpperCase(), { x: 0, y: 0, w: 64 * u, size: 13 * u, face: y.h, color: t.bg, name: 'Brand name', align: 'left', maxLines: 3 });
  c.hug(b0);
  const pw = b0.w + 12 * u, phh = b0.h + 12 * u, px = cx - pw / 2 - 2 * u, py = 50 * u - phh / 2 - 2 * u;
  c.rect(px + 2.6 * u, py + 2.6 * u, pw, phh, t.accent, 'Hard shadow');
  const slab = c.rect(px, py, pw, phh, t.ink, 'Slab', { stroke: { c: t.ink, w: Math.max(2, 0.6 * u) } });
  b0.fill = { t: 'solid', c: rd(t.ink, t.bg) };
  b0.x = r2(px + 6 * u); b0.y = r2(py + 6 * u);
  c.front(b0);
  if (k.head) {
    const d = word(c, k.head.toUpperCase(), 0, 0, 40 * u, 2.9 * u, y.l, rd(t.accent2, t.ink, 4.5), 'Descriptor', { anchor: 'left' });
    if (d) {
      const sx = px + pw - d.w - 6 * u, sy = py - d.h - 4.4 * u;
      c.rect(sx - 2 * u, sy - 1.4 * u, d.w + 4 * u, d.h + 2.8 * u, t.ink, 'Sticker');
      d.fill = { t: 'solid', c: rd(t.ink, t.accent2 === t.ink ? t.bg : t.accent2) };
      d.x = r2(sx); d.y = r2(sy); c.front(d);
    }
  }
  if (k.sub) at(word(c, k.sub, cx, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline'), slab.y + slab.h + 8 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 20. Chrome sparkle: silver-gradient four-point star, italic brand with an offset echo. */
export function e6LogoChrome(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const S = 22 * u;
  const chrome = { t: 'linear' as const, angle: 160, stops: [{ o: 0, c: '#ffffff' }, { o: 0.35, c: mix(t.accent2, '#b9c0cc', 0.5) }, { o: 0.5, c: '#5a6272' }, { o: 0.62, c: '#e9edf3' }, { o: 1, c: mix(t.accent, '#9aa3b2', 0.4) }] };
  c.path(cx - S / 2, 14 * u, S, S, spark(S, 0.12), chrome, 'Chrome star', { stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(1.5, 0.25 * u) } });
  c.path(cx + S * 0.45, 12 * u, 7 * u, 7 * u, spark(7 * u, 0.16), t.accent, 'Small star');
  const face = { ...y.h, italic: true };
  const e = T(c, k.brand ?? '', { x: 6 * u, y: 0, w: 88 * u, size: 12 * u, face, color: rd(t.bg, t.accent, 3), name: 'Brand echo', align: 'center', maxLines: 2 });
  const b = T(c, k.brand ?? '', { x: 6 * u, y: 0, w: 88 * u, size: 12 * u, face, color: t.ink, name: 'Brand name', align: 'center', maxLines: 2 });
  c.hug(e); c.hug(b);
  b.y = r2(44 * u); e.y = r2(b.y + 1.2 * u); e.x = r2(b.x + 1.2 * u); e.size = b.size;
  c.overlapOk.add(e.id); c.overlapOk.add(b.id);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.3 });
  at(d, b.y + b.h + 5 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 21. Stacked words: brand words stacked flush-left, huge and tight, mark as the full stop, vertical descriptor. */
export function e6LogoStackWords(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c;
  const words = (L(k, 'split') || (k.brand ?? '').replace(/ /g, '|')).split('|').slice(0, 3);
  let size = 20 * u, objs: ReturnType<typeof T>[] = [];
  for (let i = 0; i < 16; i++) {
    objs = words.map((w, j) => T(c, w, { x: 16 * u, y: 0, w: 200 * u, size, face: { ...y.h, lineH: 0.9 }, color: j === words.length - 1 ? acc(s) : t.ink, name: `Brand line ${j + 1}`, maxLines: 1 }));
    objs.forEach((o) => c.hug(o, 0));
    const tall = objs.reduce((a, o) => a + o.h, 0);
    if (Math.max(...objs.map((o) => o.w)) <= 64 * u && tall <= 62 * u) break;
    objs.forEach((o) => c.drop(o)); size *= 0.93;
  }
  const tall = objs.reduce((a, o) => a + o.h, 0);
  let yy = 50 * u - tall / 2;
  for (const o of objs) { o.y = r2(yy); yy += o.h; }
  const last = objs[objs.length - 1]!;
  const ds = Math.max(2.4 * u, size * 0.2);
  const m = L(k, 'mark');
  if (m) drawMark(c, m, last.x + last.w + 1.6 * u, last.y + last.h - ds * 2.2, ds * 2, t.accent, t.accent);
  else c.rect(last.x + last.w + 1.2 * u, last.y + last.h * 0.68, ds, ds, t.accent, 'Full stop');
  if (k.head) {
    const d = T(c, k.head.toUpperCase(), { x: 0, y: 0, w: tall, size: 2.9 * u, face: y.l, color: t.muted, name: 'Vertical descriptor', align: 'center', maxLines: 1, extra: { rot: -90 } });
    c.hug(d);
    d.x = r2(9 * u - d.w / 2 + d.h / 2 - d.h); d.y = r2(50 * u - d.h / 2);
    c.overlapOk.add(d.id);
  }
}

/** 22. Overlap shapes: translucent circle + square overlapping (multiply look), lower-case brand. */
export function e6LogoOverlap(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 34 * u;
  const S = 20 * u;
  const shape = L(k, 'shape', 'sq');
  c.circle(cx - 5 * u, cy, S / 2 + 2 * u, withAlpha(t.accent, 0.88), 'Circle');
  if (shape === 'tri') c.path(cx - 4 * u, cy - S / 2 - 2 * u, S + 4 * u, S + 4 * u, poly([[(S + 4 * u) / 2, 0], [S + 4 * u, S + 4 * u], [0, S + 4 * u]]), withAlpha(t.accent2, 0.85), 'Triangle');
  else c.rect(cx - 1 * u, cy - S / 2, S, S, withAlpha(t.accent2, 0.85), 'Square', { radius: shape === 'round' ? 4 * u : 0 });
  const b = word(c, (k.brand ?? '').toLowerCase(), cx, 0, 86 * u, 12 * u, y.h, t.ink, 'Brand name', { lines: 2 });
  at(b, cy + S / 2 + 10 * u);
  const d = word(c, k.head, cx, 0, 70 * u, 3 * u, y.l, t.muted, 'Descriptor');
  at(d, (b ? b.y + b.h : cy + 24 * u) + 2.4 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 23. Tilted sticker: rounded pill rotated with an outline, brand inside, small spark. */
export function e6LogoSticker(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2, cy = 48 * u;
  const b = T(c, k.brand ?? '', { x: 0, y: 0, w: 66 * u, size: 10 * u, face: y.h, color: rd(t.accent, t.onAccent), name: 'Brand name', align: 'center', maxLines: 2 });
  c.hug(b);
  const pw = b.w + 14 * u, phh = b.h + 9 * u;
  const rotD = Number(L(k, 'rot', '-6'));
  c.rect(cx - pw / 2 + 1.6 * u, cy - phh / 2 + 1.6 * u, pw, phh, t.ink, 'Sticker shadow', { radius: phh / 2, rot: rotD });
  c.rect(cx - pw / 2, cy - phh / 2, pw, phh, t.accent, 'Sticker', { radius: phh / 2, rot: rotD, stroke: { c: t.ink, w: Math.max(2, 0.6 * u) } });
  b.x = r2(cx - b.w / 2); b.y = r2(cy - b.h / 2); b.rot = rotD;
  c.front(b); c.overlapOk.add(b.id);
  c.path(cx + pw / 2 - 4 * u, cy - phh / 2 - 7 * u, 9 * u, 9 * u, spark(9 * u, 0.16), contrast(t.accent2, t.bg) > 1.6 ? t.accent2 : t.ink, 'Spark');
  const d = word(c, k.head, cx, 0, 72 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.24 });
  at(d, cy + phh / 2 + 9 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 24. Swiss grid: hairline grid with crosshairs, mark in a cell, brand flush-left, mono coordinates. */
export function e6LogoGrid(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, H, u } = c;
  const g = withAlpha(t.ink, t.dark ? 0.16 : 0.12), lw = Math.max(1, 0.18 * u);
  for (const x of [10, 30, 50, 70, 90]) c.rect(x * u, 0, lw, H, g, 'Grid line');
  for (const yy of [10, 30, 50, 70, 90]) c.rect(0, yy * u, W, lw, g, 'Grid line');
  for (const [x, yy] of [[10, 10], [90, 10], [10, 90], [90, 90]]) { c.rect(x! * u - 2 * u, yy! * u - 0.15 * u, 4 * u, 0.3 * u, t.ink, 'Crosshair'); c.rect(x! * u - 0.15 * u, yy! * u - 2 * u, 0.3 * u, 4 * u, t.ink, 'Crosshair'); }
  symbol6(c, k, 12 * u, 12 * u, 16 * u, ...mc(s, k), s);
  const b = T(c, k.brand ?? '', { x: 10.8 * u, y: 0, w: 78 * u, size: 9.6 * u, face: y.h, color: t.ink, name: 'Brand name', align: 'left', maxLines: 2 });
  b.y = r2(70 * u - b.h - 1.6 * u);
  const d = word(c, k.head, 10.8 * u, 72 * u, 58 * u, 3 * u, y.l, t.ink, 'Descriptor', { anchor: 'left' });
  void d;
  if (k.note) word(c, k.note, 89 * u, 12 * u, 40 * u, 2.9 * u, y.l, acc(s), 'Meta', { anchor: 'right' });
}

/** 25. Line-art mark: the constructed mark drawn as outlines only, mono wordmark, dotted descriptor. */
export function e6LogoLineArt(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cx = W / 2;
  const S = 28 * u, mx = cx - S / 2, my = 16 * u;
  const m = mark6(L(k, 'mark', 'petals'), S);
  const w = Math.max(2, 0.55 * u);
  if (m.a) c.path(mx, my, S, S, m.a, NOF, 'Mark outline', { stroke: { c: t.accent, w, join: 'round' } });
  if (m.sa) c.path(mx, my, S, S, m.sa.d, NOF, 'Mark lines', { stroke: { c: t.accent, w, cap: 'round', join: 'round' } });
  if (m.b) c.path(mx, my, S, S, m.b, NOF, 'Mark accent outline', { stroke: { c: contrast(t.accent2, t.bg) > 1.6 ? t.accent2 : t.ink, w, join: 'round' } });
  if (m.sb) c.path(mx, my, S, S, m.sb.d, NOF, 'Mark accent lines', { stroke: { c: contrast(t.accent2, t.bg) > 1.6 ? t.accent2 : t.ink, w, cap: 'round', join: 'round' } });
  const b = word(c, k.brand, cx, 0, 86 * u, 10 * u, y.h, t.ink, 'Brand name', { lines: 2, ls: 0.06 });
  at(b, my + S + 7 * u);
  const d = word(c, k.head, cx, 0, 64 * u, 3 * u, y.l, t.muted, 'Descriptor', { ls: 0.24 });
  if (d && b) {
    at(d, b.y + b.h + 3 * u);
    for (const sx of [-1, 1]) c.circle(sx < 0 ? d.x - 3 * u : d.x + d.w + 3 * u, d.y + d.h / 2, 0.7 * u, t.accent, 'Dot');
  }
  centerAll(c, 8 * c.u, 92 * c.u);
}

/** 26. Halftone disc: halftone dot circle mark beside a heavy brand + descriptor. */
export function e6LogoHalftone(c: Ctx, k: Copy) {
  const s = setup(c, k), { t, y } = s, { W, u } = c, cy = 50 * u;
  const D = 28 * u;
  const disc = c.circle(0, cy, D / 2, t.accent, 'Disc');
  const ht = c.path(0, cy - D / 2, D, D, lowerHalftone(D, 1.25 * u), t.bg, 'Halftone');
  const b = T(c, k.brand ?? '', { x: 0, y: 0, w: 52 * u, size: 9 * u, face: y.h, color: t.ink, name: 'Brand name', align: 'left', maxLines: 2 });
  c.hug(b);
  const d = word(c, k.head, 0, 0, 52 * u, 3 * u, y.l, acc(s), 'Descriptor', { anchor: 'left' });
  const th = b.h + (d ? d.h + 1.6 * u : 0);
  b.y = r2(cy - th / 2); if (d) d.y = r2(b.y + b.h + 1.6 * u);
  const total = D + 6 * u + Math.max(b.w, d?.w ?? 0), x0 = (W - total) / 2;
  disc.x = r2(x0); ht.x = r2(x0);
  b.x = r2(x0 + D + 6 * u); if (d) d.x = b.x;
  if (k.sub) at(word(c, k.sub, W / 2, 0, 84 * u, 3 * u, y.b, t.muted, 'Tagline'), cy + D / 2 + 9 * u);
  centerAll(c, 8 * c.u, 92 * c.u);
}
/** Halftone dots inside the lower half of a D circle (sizes grow downwards). */
function lowerHalftone(D: number, rMax: number): string {
  let d = '';
  const R = D / 2, n = 9, step = D / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step, yy = (j + 0.5) * step;
    if (yy < R * 1.02) continue;
    const dist = Math.hypot(x - R, yy - R);
    const r = rMax * (0.35 + 0.65 * ((yy - R) / R));
    if (dist + r > R - 0.6 * rMax) continue;
    d += circ(x, yy, r);
  }
  return d;
}
