/**
 * W4-E logo layouts (category `logo`, 500 x 500). Sixteen original compositions: stacked, inline lockup, solid seal,
 * crest, outline stamp, typographic wordmark, duo monogram, geometric mark, ruled vintage lockup, script, app icon,
 * speed tag, framed initial, laurel, hang-tag label and line monogram. Copy slots: brand (name), head (descriptor),
 * sub (tagline), note (est. / city), icon, labels.{mark, shape, bg, style}.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { sprig } from '../art.ts';
import { contrast } from '../color.ts';
import {
  L, arcText, bannerD, dk, drawMark, emblemMark, flanked, hcenter, hexagon, initials, laurel, lin, logoBg, lt, markOnBg, mix, parts,
  polyRing, pp, rrect, shieldPts, vc, withAlpha, word, diamond, ringD, circ, type MarkKind,
} from './w4e-kit.ts';

const accFill = (c: Ctx, k: Copy) => (L(k, 'grad') ? lin(135, c.pal.accent, mix(c.pal.accent, c.pal.accent2, 0.45)) : c.pal.accent);
const fg2 = (c: Ctx) => mix(c.pal.onAccent, c.pal.accent, 0.35);

/** 1. Stacked: icon in a container shape, wordmark, descriptor and tagline below. */
export function e4LogoStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const s = 34 * u, y = 13 * u;
  const shape = L(k, 'shape', 'squircle');
  emblemMark(c, k, (W - s) / 2, y, s, { shape, bg: accFill(c, k), fg: pal.onAccent, fg2: fg2(c), ...(L(k, 'ring') ? { ring: withAlpha(pal.onAccent, 0.5) } : {}) });
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 14 * u, size: 10.5 * u * sc, color: pal.ink, lines: 2, lineH: 1.02 }),
    k.head ? word(c, k.head, { cx: W / 2, y: 0, w: W - 20 * u, size: 3.6 * u, role: 'label', color: pal.accent, name: 'Descriptor' }) : null,
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3.1 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: y + s + 6 * u, y1: H - 8 * u, gap: (sc) => [2.2 * u * sc, 2.6 * u * sc], anchor: 'middle' });
}

/** 2. Inline lockup: mark left, divider, two-line wordmark right; tagline under the whole lockup. */
export function e4LogoInline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const s = 25 * u, cy = H * 0.46;
  const shape = L(k, 'shape', 'none');
  const group: Obj[] = [];
  if (shape === 'none' && k.labels?.mark) group.push(...drawMark(c, k.labels.mark as MarkKind, 0, cy - s / 2, s, markOnBg(c)));
  else if (shape === 'none') group.push(c.icon(k.icon ?? 'ph:star-four-fill', 0, cy - s / 2, s, pal.accent, 'Logo icon'));
  else group.push(...emblemMark(c, k, 0, cy - s / 2, s, { shape, bg: accFill(c, k), fg: pal.onAccent, fg2: fg2(c) }));
  const tx = s + 7 * u;
  if (L(k, 'divider')) group.push(c.rect(s + 3.4 * u, cy - s * 0.42, Math.max(2, 0.35 * u), s * 0.84, withAlpha(pal.ink, 0.35), 'Divider'));
  const words = parts(k.brand?.replace(' ', '|') ?? '');
  const lines = L(k, 'oneLine') ? [k.brand ?? ''] : words.length > 1 ? [words[0]!, words.slice(1).join(' ')] : words;
  let txt: Obj[] = [];
  c.fitStack((sc) => {
    txt = [
      ...lines.map((ln, i) => c.hug(word(c, ln, { x: tx, y: 0, w: W - tx - 8 * u, size: 9.6 * u * sc, color: i && L(k, 'two') ? pal.accent : pal.ink, align: 'left', lineH: 0.98, name: i ? 'Wordmark line 2' : 'Wordmark' }), 0)),
      ...(k.head ? [c.hug(word(c, k.head, { x: tx, y: 0, w: W - tx - 8 * u, size: 3.2 * u, role: 'label', color: pal.accent, align: 'left', name: 'Descriptor' }), 0)] : []),
    ];
    return txt.map((o, i) => (i < lines.length - 1 ? o : o));
  }, { y0: cy - s / 2 - 6 * u, y1: cy + s / 2 + 6 * u, gap: () => [0.6 * u, 1.8 * u], anchor: 'middle' });
  group.push(...txt);
  hcenter(group, W / 2);
  if (k.sub) word(c, k.sub, { cx: W / 2, y: cy + s / 2 + 12 * u, w: W - 20 * u, size: 3.1 * u, role: 'body', color: pal.muted, name: 'Tagline' });
}

/** 3. Solid seal: filled disc, curved name on top, curved tagline below, icon centre, star separators. */
export function e4LogoSeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const cx = W / 2, cy = H / 2, R = 41 * u;
  c.circle(cx, cy, R, accFill(c, k), 'Seal disc');
  c.path(cx - R + 2.4 * u, cy - R + 2.4 * u, 2 * R - 4.8 * u, 2 * R - 4.8 * u, ringD(R - 2.4 * u, R - 2.4 * u, R - 2.4 * u, 0.5 * u), withAlpha(pal.onAccent, 0.7), 'Outer ring');
  const ri = R - 14.5 * u;
  c.path(cx - ri, cy - ri, 2 * ri, 2 * ri, ringD(ri, ri, ri, 0.5 * u), withAlpha(pal.onAccent, 0.7), 'Inner ring');
  arcText(c, k.brand ?? '', { cx, cy, R: R - 10.5 * u, top: true, size: 5.4 * u, color: pal.onAccent, maxDeg: 150, ls: 0.12, name: 'Brand (curved)' });
  arcText(c, k.sub ?? '', { cx, cy, R: R - 10.2 * u, top: false, size: 3.5 * u, color: pal.onAccent, maxDeg: 110, ls: 0.18, name: 'Tagline (curved)' });
  for (const sx of [-1, 1]) c.path(cx + sx * (R - 8.2 * u) - 1.6 * u, cy - 1.6 * u, 3.2 * u, 3.2 * u, diamond(3.2 * u, 3.2 * u), pal.onAccent, 'Separator');
  const is = 23 * u;
  if (k.icon) c.icon(k.icon, cx - is / 2, cy - is / 2 - (k.note ? 3 * u : 0), is, pal.onAccent, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'spark') as MarkKind, cx - is / 2, cy - is / 2 - (k.note ? 3 * u : 0), is, { a: pal.onAccent, b: fg2(c), c: pal.onAccent, x: pal.accent });
  if (k.note) word(c, k.note, { cx, y: cy + is / 2 + 0.6 * u, w: 2 * ri - 8 * u, size: 2.9 * u, role: 'label', color: pal.onAccent, name: 'Established' });
}

/** 4. Crest: shield with icon and a ribbon banner; name and tagline below. */
export function e4LogoCrest(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const sw = 38 * u, sh = 45 * u, x = (W - sw) / 2, y = 7 * u;
  const pts = shieldPts(sw, sh);
  c.path(x, y, sw, sh, pp(pts), accFill(c, k), 'Shield', { shadow: shadow(withAlpha('#000000', 0.12), 0, 0.6 * u, 1.2 * u) });
  c.path(x, y, sw, sh, polyRing(pts.map(([px, py]) => [sw / 2 + (px - sw / 2) * 0.88, sh * 0.46 + (py - sh * 0.46) * 0.88 - 0.4 * u] as [number, number]), 0.55 * u), withAlpha(pal.onAccent, 0.7), 'Shield inner line');
  const is = 16 * u;
  if (k.icon) c.icon(k.icon, W / 2 - is / 2, y + sh * 0.2, is, pal.onAccent, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'peaks') as MarkKind, W / 2 - is / 2, y + sh * 0.2, is, { a: pal.onAccent, b: fg2(c), c: pal.onAccent, x: pal.accent });
  // ribbon banner across the lower shield
  const bw = 62 * u, bh = 9.5 * u, by = y + sh * 0.6;
  const [tails, band] = bannerD(bw, bh, 1.6 * u);
  const ribbon = pal.dark ? pal.ink : pal.ink;
  c.path(W / 2 - bw / 2, by, bw, bh + 4 * u, tails, dk(ribbon, 0.25), 'Ribbon tails');
  c.path(W / 2 - bw / 2, by, bw, bh, band, ribbon, 'Ribbon');
  const rt = word(c, k.head ?? '', { cx: W / 2, y: 0, w: bw - 2.6 * bh, size: 4.2 * u, role: 'label', color: pal.bg, name: 'Ribbon text' });
  vc(rt, by + bh / 2 - 1.2 * u);
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 14 * u, size: 9 * u * sc, color: pal.ink, lines: 2, lineH: 1.02 }),
    k.sub ? flanked(c, k.sub, W / 2, 0, 3 * u, pal.muted, pal.accent, W - 34 * u) : null,
  ], { y0: y + sh + 6 * u, y1: H - 6 * u, gap: () => 2.2 * u, anchor: 'middle' });
}

/** 5. Outline stamp: double ring, curved texts, band with the name across the middle. */
export function e4LogoStamp(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const cx = W / 2, cy = H / 2, R = 42 * u, ink = pal.ink;
  c.path(cx - R, cy - R, 2 * R, 2 * R, ringD(R, R, R, 1.1 * u), ink, 'Outer ring');
  c.path(cx - R + 2.2 * u, cy - R + 2.2 * u, 2 * R - 4.4 * u, 2 * R - 4.4 * u, ringD(R - 2.2 * u, R - 2.2 * u, R - 2.2 * u, 0.35 * u), ink, 'Second ring');
  const ri = R - 13.5 * u;
  c.path(cx - ri, cy - ri, 2 * ri, 2 * ri, ringD(ri, ri, ri, 0.35 * u), ink, 'Inner ring');
  arcText(c, k.sub ?? '', { cx, cy, R: R - 9.6 * u, top: true, size: 4.3 * u, color: ink, maxDeg: 140, ls: 0.16, name: 'Tagline (curved)' });
  arcText(c, k.note ?? '', { cx, cy, R: R - 9.4 * u, top: false, size: 3.5 * u, color: ink, maxDeg: 100, ls: 0.2, name: 'Place (curved)' });
  for (const sx of [-1, 1]) c.circle(cx + sx * (R - 7.6 * u), cy, 1.1 * u, pal.accent, 'Dot');
  const bh = 14 * u, bw = 2 * R + 8 * u;
  c.rect(cx - bw / 2, cy - bh / 2, bw, bh, pal.accent, 'Name band', { shadow: shadow(withAlpha('#000000', 0.12), 0, 0.5 * u, 1 * u) });
  const bt = word(c, k.brand ?? '', { cx, y: 0, w: bw - 8 * u, size: 7.4 * u, color: pal.onAccent, name: 'Wordmark' });
  vc(bt, cy);
  const is = 12 * u;
  if (k.icon) c.icon(k.icon, cx - is / 2, cy - bh / 2 - is - 1.8 * u, is, ink, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'sunrise') as MarkKind, cx - is / 2, cy - bh / 2 - is - 1.8 * u, is, markOnBg(c));
  const stars = 'M0 0';
  void stars;
  for (let i = -1; i <= 1; i++) c.path(cx + i * 4.4 * u - 1.4 * u, cy + bh / 2 + 3 * u - (i === 0 ? 0.6 * u : 0), 2.8 * u, 2.8 * u, starPath(2.8 * u), pal.accent, 'Star');
}
const starPath = (s: number) => pp(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? s * 0.22 : s / 2; return [s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r] as [number, number]; }));

/** 6. Typographic wordmark with an accent device (underline swoosh, full-stop dot, side bar, open box, two-tone). */
export function e4LogoWord(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const style = L(k, 'style', 'underline');
  const name = k.brand ?? '';
  const cy = H * 0.46;
  if (style === 'two') {
    const [a, ...b] = name.split(' ');
    const t = c.text(name, { x: 8 * u, y: 0, w: W - 16 * u, size: 13 * u, role: 'head', name: 'Wordmark', color: pal.ink, align: 'center', maxLines: 2, lineH: 1, runs: [{ text: a + (b.length ? ' ' : '') }, ...(b.length ? [{ text: b.join(' '), fill: pal.accent }] : [])] });
    vc(t, cy);
    if (k.sub) word(c, k.sub, { cx: W / 2, y: t.y + t.h + 4 * u, w: W - 24 * u, size: 3.2 * u, role: 'label', color: pal.muted, name: 'Tagline' });
    return;
  }
  const t = c.hug(word(c, name, { cx: W / 2, y: 0, w: W - (style === 'bar' ? 24 : 16) * u, size: 13 * u, color: pal.ink, lines: style === 'dot' ? 1 : 2, lineH: 1 }), 0);
  vc(t, cy);
  let bottom = t.y + t.h;
  if (style === 'dot') {
    t.x = Math.round(W / 2 - t.w / 2 - 2 * u);
    c.circle(t.x + t.w + 2.4 * u, t.y + t.h * 0.74, 2 * u, pal.accent, 'Accent dot');
  } else if (style === 'underline') {
    const sw = t.w * 0.86, sh = 5 * u, sx = W / 2 - sw / 2, sy = bottom + 0.6 * u;
    const pts: [number, number][] = [];
    for (let i = 0; i <= 30; i++) { const tt = i / 30; pts.push([sw * tt, sh * 0.75 - Math.sin(tt * Math.PI * 0.9 + 0.2) * sh * 0.55]); }
    for (let i = 30; i >= 0; i--) { const tt = i / 30; pts.push([sw * tt, sh * 0.75 - Math.sin(tt * Math.PI * 0.9 + 0.2) * sh * 0.55 + Math.sin(tt * Math.PI) * sh * 0.32 + 0.2 * u]); }
    c.path(sx, sy, sw, sh, pp(pts), pal.accent, 'Swoosh');
    bottom = sy + sh;
  } else if (style === 'bar') {
    t.align = 'left';
    const bw = 2 * u;
    const gx = W / 2 - (t.w + bw + 4 * u) / 2;
    c.rect(gx, t.y + 0.6 * u, bw, t.h - 1.2 * u, pal.accent, 'Accent bar');
    t.x = gx + bw + 4 * u;
  } else if (style === 'box') {
    const px = 6 * u, py = 4.5 * u, bx = W / 2 - t.w / 2 - px, byy = t.y - py, bw = t.w + 2 * px, bh = t.h + 2 * py + 2 * u;
    const lw = 0.6 * u;
    c.rect(bx, byy, bw, lw, pal.ink, 'Box top');
    c.rect(bx, byy, lw, bh, pal.ink, 'Box left');
    c.rect(bx + bw - lw, byy, lw, bh, pal.ink, 'Box right');
    if (k.sub) {
      const tg = c.hug(word(c, k.sub, { cx: W / 2, y: 0, w: bw - 10 * u, size: 3 * u, role: 'label', color: pal.accent, name: 'Tagline' }), 0);
      tg.x = Math.round(W / 2 - tg.w / 2);
      vc(tg, byy + bh);
      const gap = 2 * u;
      c.rect(bx, byy + bh - lw / 2, tg.x - gap - bx, lw, pal.ink, 'Box bottom left');
      c.rect(tg.x + tg.w + gap, byy + bh - lw / 2, bx + bw - (tg.x + tg.w + gap), lw, pal.ink, 'Box bottom right');
      if (k.head) word(c, k.head, { cx: W / 2, y: byy + bh + 6 * u, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Descriptor' });
      return;
    }
    c.rect(bx, byy + bh - lw, bw, lw, pal.ink, 'Box bottom');
    bottom = byy + bh;
  }
  c.fitStack(() => [
    k.head ? word(c, k.head, { cx: W / 2, y: 0, w: W - 24 * u, size: 3.4 * u, role: 'label', color: pal.accent, name: 'Descriptor' }) : null,
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: bottom + 4 * u, y1: H - 6 * u, gap: () => 1.6 * u, anchor: 'top' });
}

/** 7. Duo monogram: first initial solid, second initial outlined and overlapping; name + tagline below. */
export function e4LogoDuo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const ini = L(k, 'ini', initials(k.brand ?? 'AB'));
  const [a, b] = [ini[0] ?? 'A', ini[1] ?? ''];
  const size = 36 * u, y = 9 * u;
  const t1 = c.hug(c.text(a, { x: 0, y, w: W, size, role: 'head', name: 'Initial 1', color: pal.accent, align: 'left', maxLines: 1, lineH: 1 }), 0);
  const objs: Obj[] = [t1];
  if (b) {
    const t2 = c.hug(c.text(b, { x: 0, y: y + size * 0.16, w: W, size, role: 'head', name: 'Initial 2', color: pal.bg, align: 'left', maxLines: 1, lineH: 1, extra: { hollow: true, stroke: { c: pal.ink, w: 0.7 * u } } }), 0);
    t2.x = t1.x + t1.w * 0.62;
    c.overlapOk.add(t1.id); c.overlapOk.add(t2.id);
    objs.push(t2);
  }
  hcenter(objs, W / 2);
  const top = Math.max(...objs.map((o) => o.y + o.h));
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 16 * u, size: 5.6 * u * sc, role: 'label', color: pal.ink, ls: 0.2, name: 'Wordmark' }),
    c.rect(W / 2 - 6 * u, 0, 12 * u, 0.5 * u, pal.accent, 'Rule'),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 22 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: top + 4 * u, y1: H - 7 * u, gap: () => 2.2 * u, anchor: 'middle' });
}

/** 8. Geometric mark (original two/three-tone construction) above a wordmark. */
export function e4LogoGeo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const s = 38 * u, y = 12 * u;
  drawMark(c, (k.labels?.mark ?? 'petals') as MarkKind, (W - s) / 2, y, s, markOnBg(c));
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 14 * u, size: 10 * u * sc, color: pal.ink, lines: 2, lineH: 1.02, ...(L(k, 'lower') ? { extra: { transform: 'lower' as const } } : {}) }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 22 * u, size: 3.2 * u, role: 'label', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: y + s + 6 * u, y1: H - 8 * u, gap: () => 2.4 * u, anchor: 'middle' });
}

/** 9. Vintage ruled lockup: icon with EST | year, name between double rules, tracked tagline. */
export function e4LogoRules(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const x0 = 11 * u, x1 = W - 11 * u, ink = pal.ink;
  const dbl = (name: string): Obj[] => [
    c.rect(x0, 0, x1 - x0, 0.6 * u, ink, `${name} rule`),
    c.rect(x0, 1.4 * u, x1 - x0, 0.25 * u, ink, `${name} hairline`),
    c.path(x0 - 3.4 * u, -0.4 * u, 2.4 * u, 2.4 * u, diamond(2.4 * u, 2.4 * u), pal.accent, `${name} ornament left`),
    c.path(x1 + 1 * u, -0.4 * u, 2.4 * u, 2.4 * u, diamond(2.4 * u, 2.4 * u), pal.accent, `${name} ornament right`),
  ];
  const [l, r] = parts(k.note ?? 'EST|2026');
  c.fitStack((sc) => {
    const is = 12 * u;
    const iconRow: Obj[] = [];
    if (k.icon) iconRow.push(c.icon(k.icon, W / 2 - is / 2, 0, is, pal.accent, 'Logo icon'));
    else iconRow.push(...drawMark(c, (k.labels?.mark ?? 'sunrise') as MarkKind, W / 2 - is / 2, 0, is, markOnBg(c)));
    const lt1 = c.text(l ?? '', { x: x0, y: 0, w: W / 2 - is / 2 - 3 * u - x0, size: 3.2 * u, role: 'label', name: 'Est', color: ink, align: 'right', maxLines: 1 });
    const rt1 = c.text(r ?? '', { x: W / 2 + is / 2 + 3 * u, y: 0, w: x1 - W / 2 - is / 2 - 3 * u, size: 3.2 * u, role: 'label', name: 'Year', color: ink, align: 'left', maxLines: 1 });
    vc(lt1, is / 2); vc(rt1, is / 2);
    iconRow.push(lt1, rt1);
    return [
      iconRow,
      dbl('Top'),
      word(c, k.brand ?? '', { cx: W / 2, y: 0, w: x1 - x0, size: 10 * u * sc, color: ink, lines: 2, lineH: 1.04 }),
      dbl('Bottom'),
      k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: x1 - x0, size: 3.3 * u, role: 'label', color: pal.accent, name: 'Tagline' }) : null,
    ];
  }, { y0: 9 * u, y1: H - 9 * u, gap: (sc) => [3.4 * u * sc, 3 * u * sc, 2.4 * u * sc, 3.4 * u * sc], anchor: 'middle' });
}

/** 10. Script signature: flourish, script name, flanked descriptor, tagline. */
export function e4LogoScript(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  c.fitStack((sc) => {
    const fw = 26 * u, fh = 8 * u;
    const fl = [
      c.path(W / 2 - fw - 1 * u, 0, fw, fh, sprig(fw, fh, 5), pal.accent, 'Flourish left', { flipX: true }),
      c.path(W / 2 + 1 * u, 0, fw, fh, sprig(fw, fh, 5), pal.accent, 'Flourish right'),
      c.circle(W / 2, fh * 0.42, 1 * u, pal.accent, 'Flourish dot'),
    ];
    return [
      fl,
      word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 12 * u, size: 15 * u * sc, role: 'script', color: pal.ink, lines: 2, lineH: 1.08 }),
      k.head ? flanked(c, k.head, W / 2, 0, 3.4 * u, pal.accent, withAlpha(pal.ink, 0.5), W - 40 * u, 'Descriptor') : null,
      k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
    ];
  }, { y0: 10 * u, y1: H - 10 * u, gap: (sc) => [3 * u * sc, 3.6 * u * sc, 2.4 * u * sc], anchor: 'middle' });
}

/** 11. App icon: gradient squircle with a white mark and soft shadow; name and descriptor below. */
export function e4LogoApp(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const s = 40 * u, x = (W - s) / 2, y = 11 * u;
  const g = lin(140, lt(pal.accent, pal.dark ? 0.1 : 0.12), dk(pal.accent, 0.22));
  c.path(x, y, s, s, pp(rrect(0, 0, s, s, s * 0.24)), g, 'App icon', { shadow: shadow(withAlpha(dk(pal.accent, 0.5), 0.35), 0, 2 * u, 5 * u) });
  c.path(x + s * 0.06, y + s * 0.06, s * 0.88, s * 0.44, pp(rrect(0, 0, s * 0.88, s * 0.44, s * 0.2)), withAlpha('#ffffff', 0.08), 'Gloss');
  const is = s * 0.52;
  const white = '#ffffff';
  const fg = onColor2(pal.accent, white);
  if (k.icon) c.icon(k.icon, x + (s - is) / 2, y + (s - is) / 2, is, fg, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'spark') as MarkKind, x + (s - is) / 2, y + (s - is) / 2, is, { a: fg, b: withAlpha(fg, 0.7), c: fg, x: dk(pal.accent, 0.1) });
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 16 * u, size: 8.6 * u * sc, color: pal.ink, lines: 2, lineH: 1.04 }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 22 * u, size: 3.2 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: y + s + 7 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'middle' });
}
const onColor2 = (bg: string, white: string) => (contrastOk(white, bg) ? white : '#141414');
const contrastOk = (a: string, b: string) => contrast(a, b) >= 3;

/** 12. Speed tag: slanted block with the name knocked out, icon disc at the left, speed lines. */
export function e4LogoTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const cy = H * 0.48, bh = 21 * u;
  const t = c.hug(word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 44 * u, size: 10.5 * u, color: pal.onAccent, name: 'Wordmark', extra: { italic: true } }), 0);
  const sk = 6 * u, padL = 15 * u, padR = 7 * u;
  const bw = t.w + padL + padR + sk;
  const bx = W / 2 - bw / 2 + 5 * u;
  c.path(bx, cy - bh / 2, bw, bh, pp([[sk, 0], [bw, 0], [bw - sk, bh], [0, bh]]), pal.accent, 'Name block');
  t.x = Math.round(bx + padL + sk * 0.5);
  vc(t, cy);
  c.front(t);
  const r = 14 * u, dcx = bx + 1 * u, ink = pal.dark ? pal.ink : pal.ink;
  c.circle(dcx, cy, r + 1.2 * u, pal.bg, 'Disc halo');
  c.circle(dcx, cy, r, ink, 'Icon disc');
  const is = r * 1.15;
  if (k.icon) c.icon(k.icon, dcx - is / 2, cy - is / 2, is, pal.bg, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'bolt') as MarkKind, dcx - is / 2, cy - is / 2, is, { a: pal.bg, b: pal.bg, c: pal.bg, x: ink });
  for (let i = 0; i < 3; i++) c.rect(dcx - r - 4 * u - (10 - i * 2.4) * u, cy - 4.6 * u + i * 3.6 * u, (10 - i * 2.4) * u, 1.4 * u, pal.accent, 'Speed line', { radius: 0.7 * u });
  if (k.head) word(c, k.head, { cx: W / 2 + 5 * u, y: cy - bh / 2 - 7.4 * u, w: W - 30 * u, size: 3.4 * u, role: 'label', color: pal.accent, name: 'Descriptor' });
  if (k.sub) word(c, k.sub, { cx: W / 2, y: cy + bh / 2 + 6 * u, w: W - 22 * u, size: 3.1 * u, role: 'body', color: pal.muted, name: 'Tagline' });
}

/** 13. Framed initial: big initial inside a fine square frame whose bottom edge is broken by the name. */
export function e4LogoCorner(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const fw = 52 * u, fh = 50 * u, fx = (W - fw) / 2, fy = 12 * u, lw = 0.5 * u, ink = pal.ink;
  const ini = L(k, 'ini', initials(k.brand ?? 'A', 1));
  const big = c.text(ini, { x: fx, y: 0, w: fw, size: 34 * u, role: 'head', name: 'Initial', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  vc(big, fy + fh * 0.47);
  c.rect(fx, fy, fw, lw, ink, 'Frame top');
  c.rect(fx, fy, lw, fh, ink, 'Frame left');
  c.rect(fx + fw - lw, fy, lw, fh, ink, 'Frame right');
  for (const [px, py] of [[fx - 1.2 * u, fy - 1.2 * u], [fx + fw - 1.2 * u, fy - 1.2 * u]] as const) c.rect(px, py, 2.4 * u, 2.4 * u, pal.accent, 'Corner');
  const nm = c.hug(word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 16 * u, size: 5.2 * u, role: 'label', color: ink, ls: 0.24, name: 'Wordmark' }), 0);
  nm.x = Math.round(W / 2 - nm.w / 2);
  vc(nm, fy + fh);
  const gap = 3 * u;
  const lx = Math.min(fx + fw * 0.2, nm.x - gap);
  if (nm.x - gap > fx) c.rect(fx, fy + fh - lw / 2, nm.x - gap - fx, lw, ink, 'Frame bottom left');
  if (fx + fw > nm.x + nm.w + gap) c.rect(nm.x + nm.w + gap, fy + fh - lw / 2, fx + fw - (nm.x + nm.w + gap), lw, ink, 'Frame bottom right');
  void lx;
  c.fitStack(() => [
    k.head ? word(c, k.head, { cx: W / 2, y: 0, w: W - 24 * u, size: 3.2 * u, role: 'label', color: pal.accent, name: 'Descriptor' }) : null,
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: fy + fh + 7 * u, y1: H - 6 * u, gap: () => 1.6 * u, anchor: 'top' });
}

/** 14. Laurel: wreath around an icon or initials, star on top, name and tagline below. */
export function e4LogoLaurel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const cx = W / 2, cy = 33 * u, R = 22 * u, box = 2 * R + 14 * u;
  const lc = L(k, 'leaf') === 'accent2' ? pal.accent2 : pal.accent;
  c.path(cx - box / 2, cy - box / 2, box, box, laurel(box / 2, box / 2, R, 1) + laurel(box / 2, box / 2, R, -1), lc, 'Laurel');
  c.path(cx - 2 * u, cy - R - 8.6 * u, 4 * u, 4 * u, starPath(4 * u), pal.accent, 'Star');
  const is = 17 * u;
  if (k.icon) c.icon(k.icon, cx - is / 2, cy - is / 2, is, pal.ink, 'Logo icon');
  else {
    const t = c.text(L(k, 'ini', initials(k.brand ?? 'A')), { x: cx - R, y: 0, w: 2 * R, size: 14 * u, role: 'head', name: 'Monogram', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 });
    vc(t, cy);
  }
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 14 * u, size: 8.6 * u * sc, color: pal.ink, lines: 2, lineH: 1.04 }),
    k.head ? word(c, k.head, { cx: W / 2, y: 0, w: W - 24 * u, size: 3.3 * u, role: 'label', color: pal.accent, name: 'Descriptor' }) : null,
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: cy + R + 9 * u, y1: H - 6 * u, gap: () => 1.8 * u, anchor: 'middle' });
}

/** 15. Hang-tag label: two-tone tag (icon panel + name panel) with a punched hole. */
export function e4LogoLabel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const tw = 58 * u, th = 76 * u, tx = (W - tw) / 2, ty = 12 * u, r = 6 * u;
  const surf = pal.dark ? pal.surface : '#ffffff';
  c.path(tx, ty, tw, th, pp(rrect(0, 0, tw, th, r)), surf, 'Tag', { shadow: shadow(withAlpha('#000000', 0.14), 0, 0.8 * u, 2.4 * u) });
  const ph = th * 0.5;
  const rp = rrect(0, 0, tw, ph + r, r);
  c.path(tx, ty, tw, ph, pp([...rp.slice(21), ...rp.slice(0, 7), [tw, ph], [0, ph]]), accFill(c, k), 'Icon panel');
  c.circle(W / 2, ty + 6 * u, 2.2 * u, pal.bg, 'Punched hole');
  c.path(W / 2 - 3.4 * u, ty + 2.6 * u, 6.8 * u, 6.8 * u, ringD(3.4 * u, 3.4 * u, 3.4 * u, 0.5 * u), withAlpha(pal.onAccent, 0.8), 'Eyelet');
  const is = 20 * u;
  if (k.icon) c.icon(k.icon, W / 2 - is / 2, ty + ph / 2 - is / 2 + 3 * u, is, pal.onAccent, 'Logo icon');
  else drawMark(c, (k.labels?.mark ?? 'flower') as MarkKind, W / 2 - is / 2, ty + ph / 2 - is / 2 + 3 * u, is, { a: pal.onAccent, b: fg2(c), c: pal.onAccent, x: pal.accent });
  const ink = pal.dark ? pal.ink : pal.ink;
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: tw - 8 * u, size: 7 * u * sc, color: ink, lines: 2, lineH: 1.04 }),
    c.rect(W / 2 - 5 * u, 0, 10 * u, 0.5 * u, pal.accent, 'Rule'),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: tw - 8 * u, size: 2.9 * u, role: 'label', color: pal.muted, name: 'Tagline', lines: 2 }) : null,
  ], { y0: ty + ph + 3 * u, y1: ty + th - 4 * u, gap: () => 2 * u, anchor: 'middle' });
}

/** 16. Line monogram: outline hexagon / diamond / circle with initials, widely tracked name, hairlines. */
export function e4LogoLine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  logoBg(c, L(k, 'bg', 'flat'));
  const s = 36 * u, x = (W - s) / 2, y = 12 * u, ink = pal.ink, lw = 0.5 * u;
  const shape = L(k, 'shape', 'hex');
  if (shape === 'hex') c.path(x, y, s, s, polyRing(hexagon(s, s), lw), ink, 'Outline');
  else if (shape === 'diamond') c.path(x, y, s, s, polyRing([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]], lw), ink, 'Outline');
  else c.path(x, y, s, s, ringD(s / 2, s / 2, s / 2, lw) + circ(s / 2, s / 2, 0.001), ink, 'Outline');
  const inner = s * 0.08;
  if (shape === 'circle') c.path(x + inner, y + inner, s - 2 * inner, s - 2 * inner, ringD(s / 2 - inner, s / 2 - inner, s / 2 - inner, 0.25 * u), pal.accent, 'Inner outline');
  const t = c.text(L(k, 'ini', initials(k.brand ?? 'A')), { x, y: 0, w: s, size: 13 * u, role: 'head', name: 'Monogram', color: ink, align: 'center', maxLines: 1, lineH: 1 });
  vc(t, y + s / 2);
  c.fitStack((sc) => [
    word(c, k.brand ?? '', { cx: W / 2, y: 0, w: W - 12 * u, size: 5 * u * sc, role: 'label', color: ink, ls: 0.32, name: 'Wordmark', lines: 2 }),
    [c.rect(W / 2 - 14 * u, 0, 28 * u, 0.25 * u, withAlpha(ink, 0.5), 'Hairline'), c.circle(W / 2, 0.12 * u, 0.9 * u, pal.accent, 'Hairline dot')],
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: y + s + 7 * u, y1: H - 8 * u, gap: () => 2.6 * u, anchor: 'middle' });
}
