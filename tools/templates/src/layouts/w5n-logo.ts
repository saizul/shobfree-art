/**
 * W5-N logo layouts (category `logo`, 500 x 500). Eighteen original compositions, none a re-skin of the W4-E / WP5 sets:
 * Swiss grid box, diamond flank, ticket badge, hexagon band, hanging banner, sunburst seal, offset retro wordmark,
 * translucent mark, corner brackets, arch scene, vertical monogram, split circle, brush script, editorial stack,
 * split block, outline initial, letter tiles and stitched patch.
 * Copy: brand, head (descriptor), sub (tagline), note (est. line), icon, labels.{mark, np, hf, bf, lf, sf, bgs, ...}.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  nt, lab, sp, tx, wd, vmid, bot, hcenter, vcenter, initials, stack, symbol, mcol, mone, nmark, ringD, hexPts, polyRingD, ticketD, raysD, scallopD,
  blobD, waveFill, pp, ellPts, hole, mix, withAlpha, ok, faceOf, r2, type NT, type NMark,
} from './w5n-kit.ts';
import { arcText } from './w4e-kit.ts';

function bgOf(c: Ctx, k: Copy, t: NT) {
  const s = lab(k, 'bgs', 'flat');
  if (s === 'grad') c.bg(lin(150, t.bg, t.bg2));
  else if (s === 'radial') c.bg({ t: 'radial', cx: 0.5, cy: 0.42, r: 0.75, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  else c.bg(t.bg);
}
const brandLines = (k: Copy) => { const w = (k.brand ?? '').split(' '); return lab(k, 'split') ? sp(lab(k, 'split')) : w.length > 2 ? [w.slice(0, Math.ceil(w.length / 2)).join(' '), w.slice(Math.ceil(w.length / 2)).join(' ')] : w.length === 2 && (k.brand ?? '').length > 11 ? w : [k.brand ?? '']; };

/** 1. Swiss grid box: hairline square split by a rule; mark in the top cell, name + descriptor below, est. tabs on the frame. */
export function n5LogoGridBox(c: Ctx, k: Copy) {
  const { W, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const x0 = 13 * u, w = W - 26 * u, y0 = 11 * u, h = 78 * u, sw = Math.max(2, 0.55 * u);
  c.rect(x0, y0, w, h, { t: 'none' }, 'Frame', { stroke: { c: t.ink, w: sw } });
  const ry = y0 + h * 0.5;
  c.rect(x0, ry - sw / 2, w, sw, t.ink, 'Divider');
  const s = 26 * u;
  symbol(c, k, t, W / 2 - s / 2, y0 + (h * 0.5 - s) / 2, s, mcol(t));
  stack(c, ry + 4 * u, y0 + h - 4 * u, (sc) => [
    tx(c, k.brand, x0 + 4 * u, 0, w - 8 * u, 8.6 * u * sc, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 2, lineH: 1.0 }),
    k.head ? tx(c, k.head, x0 + 4 * u, 0, w - 8 * u, 3.2 * u, t.acc, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
  ], [2.4 * u]);
  if (k.note) {
    const nt_ = wd(c, k.note, W / 2, 0, w * 0.6, 3 * u, t.mut, t.lf, { name: 'Established' });
    nt_.y = r2(y0 + h + 2.2 * u);
  }
  if (k.sub) { const s2 = wd(c, k.sub, W / 2, 0, w * 0.8, 3 * u, t.mut, t.bf, { name: 'Tagline' }); s2.y = r2(y0 - 2.2 * u - s2.h); }
}

/** 2. Diamond flank: outlined diamond with initials; brand words left and right of it; tagline with dots below. */
export function n5LogoDiamond(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const cy = H * 0.45, R = 13 * u;
  const dpts: [number, number][] = [[R, 0], [2 * R, R], [R, 2 * R], [0, R]];
  const inner: [number, number][] = dpts.map(([x, y]) => [R + (x - R) * 0.86, R + (y - R) * 0.86]);
  c.path(W / 2 - R, cy - R, 2 * R, 2 * R, pp(dpts) + hole(inner), t.fill, 'Diamond frame');
  if (lab(k, 'solid')) c.path(W / 2 - R, cy - R, 2 * R, 2 * R, pp(inner.map(([x, y]) => [R + (x - R) * 0.86, R + (y - R) * 0.86])), t.fill, 'Diamond fill');
  const inCol = lab(k, 'solid') ? t.onFill : t.acc;
  if (k.icon && lab(k, 'useIcon')) c.icon(k.icon, W / 2 - R * 0.55, cy - R * 0.55, R * 1.1, inCol, 'Logo icon');
  else vmid(tx(c, initials(k.brand ?? '', 1), W / 2 - R, 0, 2 * R, 9 * u, inCol, t.hf, { name: 'Initial', align: 'center', lines: 1 }), cy);
  const words = sp(lab(k, 'split') || (k.brand ?? '').replace(' ', '|'));
  const left = words[0] ?? '', right = words.slice(1).join(' ');
  const fz = 6.4 * u;
  let size = fz;
  for (let i = 0; i < 12; i++) {
    const a = tx(c, left, 0, 0, 200 * u, size, t.ink, t.hf, { lines: 1, name: 'probe' }); c.hug(a, 0);
    const b = tx(c, right, 0, 0, 200 * u, size, t.ink, t.hf, { lines: 1, name: 'probe' }); c.hug(b, 0);
    const fits = a.w <= W / 2 - R - 9 * u && b.w <= W / 2 - R - 9 * u;
    c.drop(a); c.drop(b);
    if (fits) break;
    size *= 0.93;
  }
  const lt = wd(c, left, W / 2 - R - 3 * u, 0, W / 2 - R - 6 * u, size, t.ink, t.hf, { name: 'Brand left', anchor: 'right' });
  const rt = wd(c, right, W / 2 + R + 3 * u, 0, W / 2 - R - 6 * u, size, t.ink, t.hf, { name: 'Brand right', anchor: 'left' });
  vmid(lt, cy); vmid(rt, cy);
  const yb = cy + R + 7 * u;
  if (k.head) {
    const d = wd(c, k.head, W / 2, yb, W - 30 * u, 3.3 * u, t.mut, t.lf, { name: 'Descriptor' });
    for (const sx of [-1, 1]) c.circle(W / 2 + sx * (d.w / 2 + 3 * u), yb + d.h / 2, 0.8 * u, t.fill, 'Dot');
  }
  if (k.sub) wd(c, k.sub, W / 2, yb + 7 * u, W - 24 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline' });
  if (k.note) wd(c, k.note, W / 2, cy - R - 9 * u, W - 40 * u, 3 * u, t.acc, t.lf, { name: 'Established' });
}

/** 3. Ticket badge: filled ticket shape with side notches, est. line, big condensed name and descriptor; stars by the notches. */
export function n5LogoTicket(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const w = 80 * u, h = 46 * u, x = (W - w) / 2, y = (H - h) / 2 - 2 * u;
  c.path(x, y, w, h, ticketD(w, h, 5.5 * u), t.fill, 'Ticket badge');
  const iw = w - 6 * u, ih = h - 6 * u;
  c.path(x + 3 * u, y + 3 * u, iw, ih, ticketD(iw, ih, 4 * u), { t: 'none' }, 'Ticket inner line', { stroke: { c: withAlpha(t.onFill, 0.7), w: Math.max(2, 0.4 * u), dash: [1.6 * u, 1.1 * u] } });
  const yy = stack(c, y + 7 * u, y + h - 7 * u, (sc) => [
    k.note ? wd(c, k.note, W / 2, 0, w - 24 * u, 3 * u, t.onFill, t.lf, { name: 'Established' }) : null,
    tx(c, k.brand, x + 10 * u, 0, w - 20 * u, 11 * u * sc, t.onFill, t.hf, { name: 'Brand name', align: 'center', lines: 2, lineH: 0.98 }),
    k.head ? wd(c, k.head, W / 2, 0, w - 24 * u, 3.1 * u, t.onFill, t.lf, { name: 'Descriptor' }) : null,
  ], [2 * u, 2 * u]);
  void yy;
  if (k.icon) { const s = 9 * u; c.circle(W / 2, y, s * 0.78, t.fill2, 'Icon disc'); c.icon(k.icon, W / 2 - s / 2, y - s / 2, s, t.onFill2, 'Logo icon'); }
  if (k.sub) wd(c, k.sub, W / 2, y + h + 6 * u, W - 26 * u, 3.2 * u, t.mut, t.bf, { name: 'Tagline' });
}

/** 4. Hexagon band: double hex ring, icon above a full-width band carrying the name, est. under. */
export function n5LogoHexBand(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const cx = W / 2, cy = H * 0.47, R = 34 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, polyRingD(hexPts(R, R, R, true), hexPts(R, R, R - 2.2 * u, true)), t.fill, 'Hexagon ring');
  c.path(cx - R, cy - R, 2 * R, 2 * R, polyRingD(hexPts(R, R, R - 4 * u, true), hexPts(R, R, R - 4.6 * u, true)), t.fill, 'Hexagon inner line');
  const bh = 15 * u, bw = 2 * R + 14 * u;
  c.rect(cx - bw / 2, cy - bh / 2, bw, bh, t.fill, 'Name band');
  for (const sx of [-1, 1]) c.path(cx + sx * (bw / 2) - (sx > 0 ? 0 : 5 * u), cy - bh / 2 + 2.5 * u, 5 * u, bh - 5 * u, sx > 0 ? pp([[0, 0], [5 * u, 0], [2.4 * u, (bh - 5 * u) / 2], [5 * u, bh - 5 * u], [0, bh - 5 * u]]) : pp([[0, 0], [5 * u, 0], [5 * u, bh - 5 * u], [0, bh - 5 * u], [2.6 * u, (bh - 5 * u) / 2]]), mix(t.fill, '#000000', 0.25), 'Band tail');
  vmid(tx(c, k.brand, cx - bw / 2 + 4 * u, 0, bw - 8 * u, 7.4 * u, t.onFill, t.hf, { name: 'Brand name', align: 'center', lines: 1 }), cy);
  const s = 15 * u;
  symbol(c, k, t, cx - s / 2, cy - bh / 2 - s - 4 * u, s, mcol(t));
  stack(c, cy + bh / 2 + 3 * u, cy + R - 7 * u, () => [
    k.head ? wd(c, k.head, cx, 0, R * 1.3, 3 * u, t.acc, t.lf, { name: 'Descriptor' }) : null,
    k.note ? wd(c, k.note, cx, 0, R * 1.1, 3 * u, t.mut, t.lf, { name: 'Established' }) : null,
  ], [1.2 * u]);
  if (k.sub) wd(c, k.sub, cx, cy + R + 4 * u, W - 24 * u, 3.2 * u, t.mut, t.bf, { name: 'Tagline' });
}

/** 5. Hanging banner: vertical swallowtail banner from a bar, icon top, stacked name, descriptor. */
export function n5LogoBanner(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const w = 48 * u, x = (W - w) / 2, y = 9 * u, h = 76 * u, notch = 10 * u;
  c.rect(x - 6 * u, y - 1.5 * u, w + 12 * u, 3 * u, t.ink, 'Hanging bar', { radius: 1.5 * u });
  c.path(x, y, w, h, pp([[0, 0], [w, 0], [w, h], [w / 2, h - notch], [0, h]]), t.fill, 'Banner');
  c.path(x + 2.6 * u, y + 2 * u, w - 5.2 * u, h - 5 * u, pp([[0, 0], [w - 5.2 * u, 0], [w - 5.2 * u, h - 5 * u], [(w - 5.2 * u) / 2, h - 5 * u - notch * 0.9], [0, h - 5 * u]]), { t: 'none' }, 'Banner inner line', { stroke: { c: withAlpha(t.onFill, 0.55), w: Math.max(2, 0.4 * u) } });
  const s = 16 * u;
  symbol(c, k, t, W / 2 - s / 2, y + 9 * u, s, mone(t.onFill, t.fill));
  const lines = brandLines(k);
  stack(c, y + 9 * u + s + 5 * u, y + h - notch - 7 * u, (sc) => [
    ...lines.map((ln, i) => tx(c, ln, x + 5 * u, 0, w - 10 * u, 8 * u * sc, t.onFill, t.hf, { name: i ? 'Brand name line 2' : 'Brand name', align: 'center', lines: 1 })),
    c.rect(W / 2 - 5 * u, 0, 10 * u, Math.max(2, 0.5 * u), withAlpha(t.onFill, 0.7), 'Rule'),
    k.head ? tx(c, k.head, x + 4 * u, 0, w - 8 * u, 3 * u, t.onFill, t.lf, { name: 'Descriptor', align: 'center', lines: 2 }) : null,
    k.note ? tx(c, k.note, x + 4 * u, 0, w - 8 * u, 3 * u, t.onFill, t.bf, { name: 'Established', align: 'center', lines: 1 }) : null,
  ], [...lines.slice(1).map(() => 0.6 * u), 2.4 * u, 2.4 * u, 1.2 * u]);
}

/** 6. Sunburst seal: rays behind a scalloped disc, curved name, centre icon, ribbon with descriptor across the bottom. */
export function n5LogoSunburst(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const cx = W / 2, cy = H * 0.47, R = 33 * u;
  c.path(0, 0, W, H, raysD(cx, cy, 47 * u, 28, 20 * u), withAlpha(t.fill2, t.dark ? 0.35 : 0.45), 'Sun rays');
  c.path(cx - R - 3 * u, cy - R - 3 * u, 2 * R + 6 * u, 2 * R + 6 * u, scallopD(R + 3 * u, R + 3 * u, R + 3 * u, 26, 0.07), t.fill, 'Scalloped badge');
  c.path(cx - R + 3 * u, cy - R + 3 * u, 2 * R - 6 * u, 2 * R - 6 * u, ringD(R - 3 * u, R - 3 * u, R - 3 * u, 0.5 * u), withAlpha(t.onFill, 0.75), 'Badge ring');
  arcText(c, k.brand ?? '', { cx, cy, R: R - 9.5 * u, top: true, size: 5.6 * u, color: t.onFill, maxDeg: 160, ls: 0.1, name: 'Brand (curved)' });
  const s = 19 * u;
  symbol(c, k, t, cx - s / 2, cy - s / 2 - 1 * u, s, mone(t.onFill, t.fill));
  const rw = 2 * R + 10 * u, rh = 11 * u, ry = cy + R * 0.42;
  c.path(cx - rw / 2, ry, rw, rh, pp([[0, 0], [rw, 0], [rw - 3.5 * u, rh / 2], [rw, rh], [0, rh], [3.5 * u, rh / 2]]), t.fill2, 'Ribbon');
  vmid(tx(c, k.head ?? k.note ?? '', cx - rw / 2 + 6 * u, 0, rw - 12 * u, 3.6 * u, t.onFill2, t.lf, { name: 'Ribbon text', align: 'center', lines: 1 }), ry + rh / 2);
  void k.sub; // rays leave no calm space for a tagline
}

/** 7. Offset retro wordmark: name with an offset shadow copy on a soft blob, script kicker, descriptor tag. */
export function n5LogoOffset(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  c.path(0, 0, W, H, blobD(W / 2, H * 0.48, 40 * u, 30 * u, c.r, 8, 0.12), t.soft, 'Blob');
  const lines = brandLines(k);
  const face = t.hf;
  const shCol = ok(t.fill, t.bg, 3.05);
  const objs: Obj[] = [];
  const res = stack(c, 26 * u, 72 * u, (sc) => lines.map((ln, i) => tx(c, ln, 8 * u, 0, W - 16 * u, 13 * u * sc, t.ink, face, { name: i ? 'Brand name line 2' : 'Brand name', align: 'center', lines: 1, lineH: 1.0 })), [0.4 * u]);
  void res;
  for (const o of c.objs.filter((o) => o.type === 'text' && (o.name === 'Brand name' || o.name === 'Brand name line 2'))) {
    const off = Math.max(1.3 * u, (o as { size: number }).size * 0.1);
    const sh = { ...o, id: c.nid(), name: o.name + ' shadow', x: r2(o.x + off), y: r2(o.y + off), fill: { t: 'solid' as const, c: shCol } };
    c.objs.splice(c.objs.indexOf(o), 0, sh); objs.push(o); c.overlapOk.add(sh.id); c.overlapOk.add(o.id);
  }
  const top = Math.min(...objs.map((o) => o.y)), bt = Math.max(...objs.map((o) => o.y + o.h));
  if (k.note) { const s = wd(c, k.note, W / 2, 0, W * 0.6, 7 * u, t.ink, t.sf, { name: 'Script kicker' }); s.y = r2(top - s.h - 0.5 * u); }
  if (k.head) {
    const d = wd(c, k.head, W / 2, 0, W * 0.6, 3.2 * u, t.onFill, t.lf, { name: 'Descriptor' });
    d.y = r2(bt + 4.5 * u);
    c.rect(d.x - 3 * u, d.y - 1.4 * u, d.w + 6 * u, d.h + 2.8 * u, t.fill, 'Descriptor tag', { radius: (d.h + 2.8 * u) / 2 });
    c.front(d);
  }
  if (k.sub) { const s = wd(c, k.sub, W / 2, 0, W - 24 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline' }); s.y = r2(H - 9 * u - s.h); }
}

/** 8. Translucent mark: large overlapping mark (soft opacity) above a lowercase wordmark and a thin descriptor. */
export function n5LogoGlass(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const s = 36 * u, y = 14 * u;
  nmark(c, (lab(k, 'mark', 'venn')) as NMark, W / 2 - s / 2, y, s, mcol(t), 'Logo mark', 0.86);
  stack(c, y + s + 6 * u, H - 9 * u, (sc) => [
    tx(c, lab(k, 'lower') ? (k.brand ?? '').toLowerCase() : k.brand, 8 * u, 0, W - 16 * u, 11 * u * sc, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 1 }),
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.2 * u, t.mut, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
    k.sub ? tx(c, k.sub, 10 * u, 0, W - 20 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline', align: 'center', lines: 1 }) : null,
  ], [2 * u, 1.4 * u]);
}

/** 9. Corner brackets: the name framed by four corner brackets, small mark above, mono descriptor below. */
export function n5LogoBrackets(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const bw = 72 * u, bh = 30 * u, x = (W - bw) / 2, y = H * 0.5 - bh / 2, L = 7 * u, th = Math.max(3, 1.1 * u);
  // draw four L shapes explicitly
  const Ld = (flipX: boolean, flipY: boolean) => pp([[0, 0], [L, 0], [L, th], [th, th], [th, L], [0, L]].map(([a, b]) => [flipX ? L - a! : a!, flipY ? L - b! : b!] as [number, number]));
  c.path(x, y, L, L, Ld(false, false), t.fill, 'Bracket top left');
  c.path(x + bw - L, y, L, L, Ld(true, false), t.fill, 'Bracket top right');
  c.path(x, y + bh - L, L, L, Ld(false, true), t.fill, 'Bracket bottom left');
  c.path(x + bw - L, y + bh - L, L, L, Ld(true, true), t.fill, 'Bracket bottom right');
  vmid(tx(c, k.brand, x + 6 * u, 0, bw - 12 * u, 9.5 * u, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 2, lineH: 1.0, maxH: bh - 8 * u }), y + bh / 2);
  const s = 11 * u;
  symbol(c, k, t, W / 2 - s / 2, y - s - 6 * u, s, mcol(t));
  if (k.head) wd(c, k.head, W / 2, y + bh + 5 * u, bw, 3.2 * u, t.acc, t.lf, { name: 'Descriptor' });
  if (k.sub) wd(c, k.sub, W / 2, y + bh + 11 * u, bw + 8 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline' });
}

/** 10. Arch scene: arch window with sky, sun and hills / waves; serif name and descriptor below. */
export function n5LogoArch(c: Ctx, k: Copy) {
  const { W, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const w = 40 * u, h = 46 * u, x = (W - w) / 2, y = 9 * u;
  const arch = pp([...ellPts(w / 2, w / 2, w / 2, w / 2, 0, 36, Math.PI, Math.PI * 2), [w, h], [0, h]]);
  c.path(x, y, w, h, arch, lin(180, mix(t.fill2, t.bg, 0.45), t.fill2), 'Arch sky');
  c.circle(x + w / 2, y + h * 0.56, w * 0.17, t.dark ? t.ink : '#ffffff', 'Sun', { opacity: 0.92 });
  const scene = lab(k, 'scene', 'hills');
  if (scene === 'waves') {
    c.path(x, y, w, h, waveFill(w, h, h * 0.66, 1.4 * u, 1.5), t.fill, 'Wave back');
    c.path(x, y, w, h, waveFill(w, h, h * 0.8, 1.4 * u, 1.5, 1.6), mix(t.fill, '#000000', 0.25), 'Wave front');
  } else {
    c.path(x, y, w, h, pp([[0, h * 0.74], [w * 0.38, h * 0.58], [w * 0.7, h * 0.72], [w, h * 0.62], [w, h], [0, h]]), t.fill, 'Hill back');
    c.path(x, y, w, h, pp([[0, h * 0.86], [w * 0.5, h * 0.72], [w, h * 0.88], [w, h], [0, h]]), mix(t.fill, '#000000', 0.25), 'Hill front');
  }
  c.path(x - 1.6 * u, y - 1.6 * u, w + 3.2 * u, h + 1.6 * u, pp([...ellPts(w / 2 + 1.6 * u, w / 2 + 1.6 * u, w / 2 + 1.6 * u, w / 2 + 1.6 * u, 0, 40, Math.PI, Math.PI * 2), [w + 3.2 * u, h + 1.6 * u], [w + 2.2 * u, h + 1.6 * u], ...ellPts(w / 2 + 1.6 * u, w / 2 + 1.6 * u, w / 2 + 0.6 * u, w / 2 + 0.6 * u, 0, 40, Math.PI * 2, Math.PI), [1 * u, h + 1.6 * u], [0, h + 1.6 * u]]), t.ink, 'Arch outline');
  stack(c, y + h + 6 * u, 92 * u, (sc) => [
    tx(c, k.brand, 8 * u, 0, W - 16 * u, 9 * u * sc, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 2, lineH: 1.02 }),
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.2 * u, t.acc, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
    k.sub ? tx(c, k.sub, 10 * u, 0, W - 20 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline', align: 'center', lines: 1 }) : null,
  ], [2 * u, 1.4 * u]);
}

/** 11. Vertical monogram: tall frame with initials stacked over a short rule, name and descriptor underneath. */
export function n5LogoVertical(c: Ctx, k: Copy) {
  const { W, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const w = 26 * u, h = 50 * u, x = (W - w) / 2, y = 8 * u;
  c.rect(x, y, w, h, { t: 'none' }, 'Tall frame', { stroke: { c: t.fill, w: Math.max(2, 0.45 * u) }, radius: lab(k, 'round') ? w / 2 : 0 });
  c.rect(x + 1.6 * u, y + 1.6 * u, w - 3.2 * u, h - 3.2 * u, { t: 'none' }, 'Tall frame inner', { stroke: { c: t.fill, w: Math.max(1.5, 0.2 * u) }, radius: lab(k, 'round') ? w / 2 - 1.6 * u : 0 });
  const ini = lab(k, 'ini') || initials(k.name ?? k.brand ?? '', 2);
  const [a, b] = [ini[0] ?? '', ini[1] ?? ''];
  const ta = tx(c, a, x, 0, w, 15 * u, t.ink, t.hf, { name: 'Initial 1', align: 'center', lines: 1 });
  const tb = tx(c, b, x, 0, w, 15 * u, t.acc, t.hf, { name: 'Initial 2', align: 'center', lines: 1 });
  vmid(ta, y + h * 0.29); vmid(tb, y + h * 0.71);
  c.rect(W / 2 - 5 * u, y + h / 2 - 0.25 * u, 10 * u, 0.5 * u, t.fill, 'Rule');
  stack(c, y + h + 7 * u, 93 * u, (sc) => [
    tx(c, k.brand, 8 * u, 0, W - 16 * u, 7 * u * sc, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 1, ls: 0.12, upper: true }),
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.1 * u, t.mut, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
    k.note ? tx(c, k.note, 10 * u, 0, W - 20 * u, 3 * u, t.acc, t.bf, { name: 'Established', align: 'center', lines: 1, italic: true }) : null,
  ], [2.2 * u, 1.2 * u]);
}

/** 12. Split circle: solid half and outline half with an initial in each; name to the right in two weights. */
export function n5LogoSplit(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const R = 15 * u, cy = H * 0.46;
  const g: Obj[] = [];
  g.push(c.path(0, cy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 30, Math.PI / 2, Math.PI * 1.5)), t.fill, 'Half disc'));
  g.push(c.path(0, cy - R, 2 * R, 2 * R, pp([...ellPts(R, R, R, R, 0, 30, -Math.PI / 2, Math.PI / 2), ...ellPts(R, R, R - 0.9 * u, R - 0.9 * u, 0, 30, Math.PI / 2, -Math.PI / 2)]), t.fill, 'Half ring'));
  const ini = initials(k.brand ?? '', 2).padEnd(2, initials(k.brand ?? '', 1));
  g.push(vmid(tx(c, ini[0], 0, 0, R, 12 * u, t.onFill, t.hf, { name: 'Initial 1', align: 'center', lines: 1 }), cy));
  g.push(vmid(tx(c, ini[1], R, 0, R, 12 * u, t.acc, t.hf, { name: 'Initial 2', align: 'center', lines: 1 }), cy));
  const words = sp(lab(k, 'split') || (k.brand ?? '').replace(' ', '|'));
  const x0 = 2 * R + 5 * u, maxW = W - 18 * u - x0;
  const l1 = c.hug(tx(c, words[0], x0, 0, maxW, 9.4 * u, t.ink, t.hf, { name: 'Brand name', lines: 1 }), 0);
  const l2 = c.hug(tx(c, words.slice(1).join(' ') || ' ', x0, 0, maxW, 9.4 * u, t.mut, { ...t.hf, weight: lab(k, 'w2') ? Number(lab(k, 'w2')) : 400 }, { name: 'Brand name line 2', lines: 1, weight: lab(k, 'w2') ? Number(lab(k, 'w2')) : 300 }), 0);
  l1.y = r2(cy - l1.h + 0.6 * u); l2.y = r2(cy - 0.6 * u);
  c.overlapOk.add(l1.id); c.overlapOk.add(l2.id);
  g.push(l1, l2);
  hcenter(g, W / 2);
  if (k.head) wd(c, k.head, W / 2, cy + R + 9 * u, W - 24 * u, 3.2 * u, t.acc, t.lf, { name: 'Descriptor' });
  if (k.sub) wd(c, k.sub, W / 2, cy + R + 15 * u, W - 24 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline' });
}

/** 13. Brush script: soft brush swatch behind a script name, tracked descriptor and est. line. */
export function n5LogoBrush(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const cy = H * 0.45, sw = 78 * u, sh = 24 * u;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 30; i++) { const x = (sw * i) / 30; pts.push([x, sh * 0.12 + Math.sin(i * 1.7) * sh * 0.05 + (i === 0 || i === 30 ? sh * 0.15 : 0)]); }
  for (let i = 30; i >= 0; i--) { const x = (sw * i) / 30 + Math.sin(i) * u * 0.4; pts.push([x, sh * 0.9 + Math.cos(i * 1.3) * sh * 0.06 - (i === 0 || i === 30 ? sh * 0.15 : 0)]); }
  c.path((W - sw) / 2, cy - sh / 2, sw, sh, pp(pts), lab(k, 'swatch') === 'fill' ? t.fill : t.soft, 'Brush swatch', { rot: -3 });
  const col = lab(k, 'swatch') === 'fill' ? t.onFill : t.ink;
  const nm = tx(c, k.brand, 10 * u, 0, W - 20 * u, 15 * u, col, t.sf, { name: 'Brand script', align: 'center', lines: 1 });
  vmid(nm, cy);
  stack(c, cy + sh / 2 + 6 * u, H - 8 * u, () => [
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.4 * u, t.ink, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
    k.note ? tx(c, k.note, 10 * u, 0, W - 20 * u, 3 * u, t.mut, t.bf, { name: 'Established', align: 'center', lines: 1 }) : null,
  ], [1.4 * u], 'top');
  if (k.icon) { const s = 9 * u; c.icon(k.icon, W / 2 - s / 2, cy - sh / 2 - s - 5 * u, s, t.acc, 'Logo icon'); }
}

/** 14. Editorial stack: name words stacked large and left-aligned beside an accent bar; mark top-right; descriptor bottom. */
export function n5LogoEditorial(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const words = sp(lab(k, 'split') || (k.brand ?? '').split(' ').join('|'));
  const x0 = 18 * u, x1 = W - 12 * u;
  const res = stack(c, 22 * u, 74 * u, (sc) => words.map((w, i) => c.hug(tx(c, w, x0, 0, x1 - x0, 15 * u * sc, i === words.length - 1 && lab(k, 'lastAcc') ? t.acc : t.ink, t.hf, { name: i ? `Brand line ${i + 1}` : 'Brand name', lines: 1, lineH: 0.95 }), 0)), [0.2 * u], 'middle');
  c.rect(x0 - 5 * u, res.top + 0.6 * u, 1.6 * u, res.bottom - res.top - 1.2 * u, t.fill, 'Accent bar');
  const s = 11 * u;
  symbol(c, k, t, x1 - s, 11 * u, s, mcol(t));
  if (k.head) tx(c, k.head, x0, res.bottom + 4 * u, x1 - x0, 3.2 * u, t.acc, t.lf, { name: 'Descriptor', lines: 1 });
  if (k.sub) tx(c, k.sub, x0, res.bottom + 9.5 * u, x1 - x0, 3.1 * u, t.mut, t.bf, { name: 'Tagline', lines: 1 });
  if (k.note) { const n = tx(c, k.note, x0, 0, 40 * u, 3 * u, t.mut, t.lf, { name: 'Established', lines: 1 }); n.y = r2(11 * u + (s - n.h) / 2); }
}

/** 15. Split block: top solid field with the mark, bottom field with name and descriptor (full bleed). */
export function n5LogoBlock(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const sy = H * Number(lab(k, 'cut', '0.56'));
  c.rect(0, 0, W, sy, lab(k, 'grad') ? lin(160, t.fill, mix(t.fill, t.fill2, 0.5)) : t.fill, 'Top field');
  if (lab(k, 'curve')) c.path(0, sy - 6 * u, W, 12 * u, pp([...ellPts(W / 2, 0, W * 0.7, 6 * u, 0, 30, 0, Math.PI)]), t.fill, 'Curve');
  const s = 26 * u;
  symbol(c, k, t, W / 2 - s / 2, (sy - s) / 2, s, mone(t.onFill, t.fill));
  stack(c, sy + 5 * u, H - 6 * u, (sc) => [
    tx(c, k.brand, 8 * u, 0, W - 16 * u, 9.6 * u * sc, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 1 }),
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.2 * u, t.acc, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
  ], [2 * u]);
}

/** 16. Outline initial: huge hollow initial behind, name set solid across it on a background band. */
export function n5LogoOutline(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const ini = initials(k.brand ?? '', 1);
  const big = tx(c, ini, 0, 0, W, 72 * u, t.fill, t.hf, { name: 'Outline initial', align: 'center', lines: 1, hollow: Math.max(3, 0.6 * u) });
  vmid(big, H * 0.45);
  c.overlapOk.add(big.id);
  const nm = tx(c, k.brand, 8 * u, 0, W - 16 * u, 8.6 * u, t.ink, t.hf, { name: 'Brand name', align: 'center', lines: 1, upper: !!lab(k, 'upper'), ls: lab(k, 'upper') ? 0.08 : 0 });
  c.hug(nm, 0);
  vmid(nm, H * 0.47);
  c.rect(nm.x - 3 * u, nm.y - 1.4 * u, nm.w + 6 * u, nm.h + 2.8 * u, t.bg, 'Name band');
  c.front(nm); c.overlapOk.add(nm.id);
  if (k.head) { const d = wd(c, k.head, W / 2, 0, W - 26 * u, 3.2 * u, t.acc, t.lf, { name: 'Descriptor' }); d.y = r2(bot(big) + 3 * u); }
  if (k.sub) { const d = wd(c, k.sub, W / 2, 0, W - 22 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline' }); d.y = r2(bot(big) + 9 * u); }
}

/** 17. Letter tiles: each letter of a short name in its own tile (alternating colours), descriptor under. */
export function n5LogoTiles(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const word = (lab(k, 'tiles') || k.brand || '').replace(/\s+/g, '');
  const n = [...word].length;
  const g = 1.6 * u, s = Math.min(18 * u, (W - 16 * u - g * (n - 1)) / n);
  const total = n * s + (n - 1) * g, x0 = (W - total) / 2, cy = H * 0.44;
  const cols = [t.fill, t.fill2, mix(t.fill, t.dark ? '#ffffff' : '#000000', 0.3)];
  const shapes = lab(k, 'shape', 'square');
  [...word].forEach((ch, i) => {
    const col = cols[i % cols.length]!, x = x0 + i * (s + g), y = cy - s / 2 + (lab(k, 'jump') ? (i % 2 ? 1.6 * u : -1.6 * u) : 0);
    if (shapes === 'circle') c.circle(x + s / 2, y + s / 2, s / 2, col, `Tile ${i + 1}`);
    else c.rect(x, y, s, s, col, `Tile ${i + 1}`, { radius: shapes === 'round' ? s * 0.24 : s * 0.04 });
    vmid(tx(c, ch, x, 0, s, s * 0.66, ok(t.onFill, col, 3.1) === t.onFill ? t.onFill : ok('#ffffff', col, 3.1), t.hf, { name: `Letter ${i + 1}`, align: 'center', lines: 1, upper: true }), y + s / 2);
  });
  stack(c, cy + s / 2 + 6 * u, H - 8 * u, () => [
    k.head ? tx(c, k.head, 10 * u, 0, W - 20 * u, 3.6 * u, t.ink, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
    k.sub ? tx(c, k.sub, 10 * u, 0, W - 20 * u, 3.1 * u, t.mut, t.bf, { name: 'Tagline', align: 'center', lines: 1 }) : null,
  ], [1.6 * u], 'top');
  if (k.note) { const nn = wd(c, k.note, W / 2, 0, W * 0.6, 3 * u, t.acc, t.lf, { name: 'Established' }); nn.y = r2(cy - s / 2 - 6 * u - nn.h); }
}

/** 18. Stitched patch: rounded patch with a dashed stitch border, icon, arched-free stacked name and est. */
export function n5LogoPatch(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); bgOf(c, k, t);
  const shape = lab(k, 'shape', 'round');
  const w = shape === 'oval' ? 80 * u : 70 * u, h = shape === 'oval' ? 54 * u : 70 * u, x = (W - w) / 2, y = (H - h) / 2;
  const r = shape === 'round' ? 14 * u : shape === 'oval' ? h / 2 : 3 * u;
  c.rect(x, y, w, h, t.fill, 'Patch', { radius: r, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2 * u } });
  c.rect(x + 2.6 * u, y + 2.6 * u, w - 5.2 * u, h - 5.2 * u, { t: 'none' }, 'Stitching', { radius: Math.max(0, r - 2.6 * u), stroke: { c: t.fill2, w: Math.max(2, 0.55 * u), dash: [1.8 * u, 1.2 * u], cap: 'round' } });
  const s = 13 * u;
  const lines = brandLines(k);
  const fg = ok(t.onFill, t.fill);
  stack(c, y + 8 * u, y + h - 8 * u, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (s * kk) / 2, 0, s * kk, mone(t.fill2 && ok(t.fill2, t.fill, 3) === t.fill2 ? t.fill2 : fg, t.fill)),
    ...lines.map((ln, i) => tx(c, ln, x + 7 * u, 0, w - 14 * u, 8.4 * u * sc, fg, t.hf, { name: i ? 'Brand name line 2' : 'Brand name', align: 'center', lines: 1, upper: true, ls: 0.04 })),
    k.head || k.note ? tx(c, k.head ?? k.note, x + 8 * u, 0, w - 16 * u, 3 * u, fg, t.lf, { name: 'Descriptor', align: 'center', lines: 1 }) : null,
  ].map((it) => (typeof it === 'function' ? it(sc) : it)), [2.6 * u, ...lines.slice(1).map(() => 0.4 * u), 2.2 * u]);
}

void vcenter;
void faceOf;
