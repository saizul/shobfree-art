/**
 * W6-I display ads, every layout drawn for all five IAB sizes (300x250, 728x90, 160x600, 300x600, 970x250) through the
 * pixel grid `adz()`: editorial arch, glass card, word ticker, product podium, Swiss numeral, duotone photo, countdown
 * tiles, SaaS dashboard card, promo-code ticket, noir luxe frame, three-frame sequence, review stars, colour split.
 * Type never goes under the 14 px preset minimum. Original compositions; photos from the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, poly, NONE, sty6, inkOn, rd6, grad, mesh, spark, pic, push,
  adz, at, adCopy6, adCta6, abrand, fin6, podiumD, seal, barcodeD, notchD, hdash, vdash, burst6, pairs, n1, type AdZ, type Bx,
} from './w6i-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const ctaW = (k: Copy) => Math.round((k.cta ?? 'Shop now').length * 10 + 50);
const inset = (b: Bx, i: number): Bx => ({ x: b.x + i, y: b.y + i, w: b.w - 2 * i, h: b.h - 2 * i });
const archMask = (w: number, h: number) => { const ry = Math.round(((w / 2) / h) * 1000) / 1000; return `M0 1V${ry}A.5 ${ry} 0 0 1 1 ${ry}V1Z`; };
const pick = (z: AdZ, v: Record<AdZ['f'], 'split' | 'stack' | 'full' | 'type'>) => v[z.f];

/** Editorial: paper, inset hairline frame, arched photo, serif headline, outline arrow CTA. */
export function i6AdEditorial(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const f0 = adz(c, 'split');
  const z = adz(c, pick(f0, { box: 'split', lb: 'split', sky: 'split', half: 'stack', bill: 'split' }), true, ctaW(k));
  c.bg(t.bg);
  an(c.rect(5, 5, c.W - 10, c.H - 10, NONE, 'Inset frame', { stroke: { c: withAlpha(t.ink, 0.35), w: 1 } }), E('fade', 0, 600));
  if (z.art) {
    const a = z.f === 'lb' ? inset(z.art, 8) : z.f === 'half' || z.f === 'sky' ? { x: z.art.x + 22, y: z.art.y + 6, w: z.art.w - 44, h: z.art.h - 6 } : inset(z.art, 14);
    const arch = z.f !== 'lb' && z.f !== 'bill';
    an(c.rect(a.x + 6, a.y + 6, a.w, a.h, NONE, 'Offset outline', { stroke: { c: s.t.accent, w: 1.5 }, ...(arch ? { mask: undefined } : {}) }), E('fade', 500, 600));
    const p = pic(c, k, 0, a.x, a.y, a.w, a.h, { name: 'Photo', ...(arch ? { mask: archMask(a.w, a.h) } : {}) });
    an(p, E('mask-up', 100, 900));
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'ring' });
  adCopy6(c, z, k, s, { price: !!k.price, kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.ink, { outline: true, arrow: true });
  fin6(c, k, 8000);
}

/** Glass card over a gradient mesh; big gradient discount; pill CTA. */
export function i6AdGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'type', false, ctaW(k));
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent2, '#ffffff', 0.3)], [[0.1, 0.2, 0.6], [0.9, 0.3, 0.55], [0.6, 1, 0.6]]), E('fade', 0, 1000));
  const ink = t.dark ? '#ffffff' : t.ink;
  // the glass card holds the copy (strip: the whole ad is the card)
  const cb = z.f === 'lb' ? { x: 6, y: 6, w: c.W - 12, h: c.H - 12 } : { x: z.P / 2, y: z.f === 'sky' || z.f === 'half' ? z.brand.y + z.brand.h + 8 : z.P / 2, w: c.W - z.P, h: (z.f === 'sky' || z.f === 'half' ? z.cta.y - 10 : c.H - z.P / 2) - (z.f === 'sky' || z.f === 'half' ? z.brand.y + z.brand.h + 8 : z.P / 2) };
  an(c.rect(cb.x, cb.y, cb.w, cb.h, withAlpha('#ffffff', t.dark ? 0.12 : 0.4), 'Glass card', { radius: Math.min(18, cb.h * 0.2), stroke: { c: withAlpha('#ffffff', 0.7), w: 1.2 } }), E('blur-in', 100, 800));
  abrand(c, k, z.f === 'box' || z.f === 'bill' ? { ...z.brand, x: z.brand.x + 6, y: z.brand.y + 4 } : z.brand, s, ink, ink, { mark: 'ring' });
  // big value: right column (box/bill/lb) or top of the copy (sky/half)
  let copyBox = z.copy;
  if (k.off) {
    const side = z.f === 'box' || z.f === 'bill' || z.f === 'lb';
    const vw = z.f === 'lb' ? 120 : z.f === 'bill' ? 300 : z.f === 'box' ? 120 : z.copy.w;
    const vs = z.f === 'lb' ? 40 : z.f === 'bill' ? 110 : z.f === 'box' ? 52 : z.f === 'half' ? 96 : 54;
    const vx = side ? (z.f === 'lb' ? z.cta.x - vw - 12 : c.W - z.P - vw) : z.copy.x;
    const fill = { t: 'linear' as const, angle: 90, stops: [{ o: 0, c: ink }, { o: 1, c: t.dark ? mix(t.accent, '#ffffff', 0.35) : push(t.accent, '#ffffff', 4.5) }] };
    const v = at(c, k.off, vx, 0, vw, vs, s.y.h, ink, 'Discount', { align: side ? 'center' : 'left', lines: 1, extra: { fill } });
    if (v) {
      v.y = r2(side ? (z.f === 'lb' ? (c.H - v.h) / 2 : z.f === 'box' ? 52 : (c.H - v.h) / 2 - 8) : z.copy.y);
      an(v, E('zoom-out', 500, 700), loop('shimmer', 2600));
      if (side) copyBox = { ...z.copy, w: (z.f === 'lb' ? vx - 10 : vx - 12) - z.copy.x };
      else copyBox = { ...z.copy, y: v.y + v.h + 6, h: z.copy.y + z.copy.h - (v.y + v.h + 6) };
      if (z.f === 'box') copyBox = { ...copyBox, x: z.P + 4, w: vx - z.P - 10 };
    }
  }
  adCopy6(c, z, k, s, { box: copyBox, ink, muted: t.dark ? '#efe9f7' : t.muted, kcol: ink, sub: z.f !== 'box' && z.sub });
  adCta6(c, z, k, s, ink, { fg: t.dark ? t.bg : '#ffffff', center: z.f === 'sky' || z.f === 'half' });
  fin6(c, k, 8000);
}

/** Bold colour, a tilted band of repeated words through the art zone, huge condensed headline, square CTA. */
export function i6AdTicker(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', false, ctaW(k));
  c.bg(t.accent);
  const onA = inkOn(t.accent, s);
  const word = (k.labels?.ribbon ?? k.off ?? 'Sale').toUpperCase();
  if (z.art) {
    const a = z.art;
    const bh = z.f === 'lb' ? 32 : z.f === 'sky' ? 40 : 46;
    const rot = z.f === 'lb' ? -3 : -4;
    const bw = a.w - (z.f === 'lb' ? 10 : 16), bx = a.x + (a.w - bw) / 2;
    const cy = a.y + a.h / 2;
    const fs = Math.max(c.minFont, bh * 0.44);
    const rep = Math.max(1, Math.floor(bw / (fs * 0.75 * (word.length + 3))));
    const txt = Array.from({ length: rep }, () => word).join(' ✦ ');
    const mk = (y: number, r: number, bg: string, fg: string, nm: string, d: number) => {
      const b = c.rect(bx, y, bw, bh, bg, nm, { rot: r });
      const tx = at(c, txt, bx + 4, y, bw - 8, fs, s.y.l, fg, `${nm} words`, { align: 'center', lines: 1, extra: { rot: r } });
      if (tx) { tx.y = r2(y + (bh - tx.h) / 2); c.overlapOk.add(tx.id); }
      an([b, tx].filter(Boolean) as Obj[], E('skid', d, 800));
    };
    mk(cy - bh - 2, rot, t.ink, t.bg, 'Band', 200);
    mk(cy + 2, -rot, t.bg, t.ink, 'Second band', 450);
  }
  abrand(c, k, z.brand, s, onA, onA, { mark: 'square' });
  adCopy6(c, z, k, s, { ink: onA, muted: onA, kcol: onA, price: !!k.price, hs: z.hs * 1.15 });
  adCta6(c, z, k, s, t.ink, { radius: 2, fg: t.bg });
  fin6(c, k, 7000);
}

/** Product on a drawn two-step podium, price seal, soft studio gradient. */
export function i6AdPodium(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const f0 = adz(c, 'split');
  const z = adz(c, pick(f0, { box: 'split', lb: 'split', sky: 'split', half: 'stack', bill: 'split' }), f0.f === 'bill', ctaW(k));
  c.bg({ t: 'radial', cx: z.art ? (z.art.x + z.art.w / 2) / c.W : 0.5, cy: 0.55, r: 0.9, stops: [{ o: 0, c: t.surface }, { o: 1, c: t.bg2 }] });
  if (z.art) {
    const a = z.art;
    const pw = Math.min(a.w * 0.84, z.f === 'lb' ? 150 : a.w * 0.84), phh = Math.min(a.h * 0.3, pw * 0.45);
    const px = a.x + (a.w - pw) / 2, py = a.y + a.h - phh - (z.f === 'lb' ? 4 : 10);
    const [tops, sides] = podiumD(pw, phh);
    an([c.path(px, py, pw, phh, sides, mix(t.accent2, t.ink, 0.12), 'Podium sides'), c.path(px, py, pw, phh, tops, mix(t.accent2, '#ffffff', 0.35), 'Podium tops')], E('rise', 100, 700));
    const D = Math.min(a.w * 0.7, py - a.y - 8, z.f === 'lb' ? 70 : 999);
    const p = pic(c, k, 0, px + (pw - D) / 2, py - D + phh * 0.08, D, D, { frame: 'circle', name: 'Product photo' });
    an(p, E('drop-bounce', 300, 1100));
    if (k.off && z.f !== 'lb') {
      const sd = z.f === 'box' ? 62 : z.f === 'sky' ? 66 : 84;
      const sx = Math.min(a.x + a.w - sd - 4, px + pw / 2 + D / 2 - sd * 0.5), sy = Math.max(a.y + 6, py - D);
      const st = c.path(sx, sy, sd, sd, seal(sd, 22, 0.88), t.accent, 'Price seal');
      const sv = at(c, k.off, sx + sd * 0.1, sy, sd * 0.8, Math.max(c.minFont, sd * 0.26), s.y.h, inkOn(t.accent, s), 'Seal value', { align: 'center', lines: 2 });
      if (sv) sv.y = r2(sy + (sd - sv.h) / 2);
      an([st, sv].filter(Boolean) as Obj[], E('pop', 1100, 500), loop('spin', 12000));
    }
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'disc' });
  adCopy6(c, z, k, s, { price: true, kcol: push(t.accent, t.bg2, 4.5) });
  adCta6(c, z, k, s, t.accent, {});
  fin6(c, k, 8000);
}

/** Swiss: hairline column grid, huge numeral in the art zone, red square, grotesk copy, square CTA. */
export function i6AdSwiss(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', false, ctaW(k));
  c.bg(t.bg);
  const n = z.f === 'lb' || z.f === 'bill' ? 12 : 4;
  for (let i = 1; i < n; i++) an(c.rect((c.W / n) * i, 0, 1, c.H, withAlpha(t.ink, 0.1), `Grid line ${i}`), E('mask-down', i * 40, 600));
  if (z.art) {
    const a = z.art;
    const sq = Math.min(a.w, a.h) * (z.f === 'lb' ? 0.5 : 0.34);
    an(c.rect(a.x + a.w - sq - 8, a.y + 8, sq, sq, t.accent, 'Red square'), E('pop', 300, 500));
    const v = at(c, k.off ?? k.price, a.x, 0, a.w, Math.min(a.h * 0.62, a.w * 0.5), s.y.h, t.ink, 'Numeral', { align: 'left', lines: 1, extra: { letterSp: -0.04 } });
    if (v) { v.y = r2(a.y + a.h - v.h - (z.f === 'lb' ? 0 : 6)); an(v, E('mask-up', 500, 800)); c.overlapOk.add(v.id); }
  }
  abrand(c, k, z.brand, s, t.ink, t.ink, { mark: 'none' });
  adCopy6(c, z, k, s, { kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.ink, { radius: 0, fg: t.bg, arrow: true });
  fin6(c, k, 7000);
}

/** Duotone: full photo in grey with a multiply colour wash, outline headline over a solid copy plate. */
export function i6AdDuotone(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'full', false, ctaW(k));
  c.bg(t.bg);
  const p = pic(c, k, 0, 0, 0, c.W, c.H, { name: 'Photo' });
  if (p.type === 'image') (p as { filters?: object }).filters = { grayscale: true, contrast: 0.15 };
  an(p, E('fade', 0, 900));
  an(c.rect(0, 0, c.W, c.H, t.bg, 'Colour wash', { blend: 'multiply' as never, opacity: 0.78 }), E('fade', 0, 900));
  const dark = mix(t.bg, '#000000', 0.55);
  // copy plate
  const pb = z.f === 'lb' ? { x: z.copy.x - 12, y: 0, w: z.cta.x - z.copy.x + 4, h: c.H } : z.f === 'bill' ? { x: 0, y: 0, w: c.W * 0.6, h: c.H } : { x: 0, y: z.copy.y - 10, w: c.W, h: c.H - z.copy.y + 10 };
  an(c.rect(pb.x, pb.y, pb.w, pb.h, withAlpha(dark, 0.86), 'Copy plate'), E('mask-up', 200, 700));
  const box = z.f === 'bill' ? { ...z.copy, w: c.W * 0.6 - 2 * z.P } : z.copy;
  if (z.f !== 'lb' && z.f !== 'bill') an(c.rect(0, 0, c.W, z.brand.y + z.brand.h + 10, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(dark, 0.9) }, { o: 1, c: withAlpha(dark, 0.55) }] }, 'Brand plate'), E('fade', 0, 400));
  abrand(c, k, z.brand, s, '#ffffff', t.accent, { mark: 'ring' });
  adCopy6(c, z, k, s, { box, ink: '#ffffff', muted: '#f2f2f2', kcol: '#ffffff', price: !!k.price, sub: z.f === 'half' || z.f === 'bill' });
  adCta6(c, z, k, s, t.accent, { fg: inkOn(t.accent, s) });
  fin6(c, k, 8000);
}

/** Countdown tiles in the art zone (or under the copy on narrow sizes). */
export function i6AdCountdown(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', false, ctaW(k));
  c.bg(grad(t.bg, t.bg2, 160));
  const units = (k.items ?? ['02|days', '11|hrs', '45|min']).slice(0, z.f === 'lb' || z.f === 'box' ? 3 : 4);
  if (z.art) {
    const a = inset(z.art, z.f === 'lb' ? 6 : 12);
    const vertical = false;
    const grid = z.f === 'sky';
    const n = grid ? 2 : units.length, gap = z.f === 'lb' ? 6 : 8;
    const tw = vertical ? a.w : (a.w - gap * (n - 1)) / n;
    const th = Math.min(a.h * (z.f === 'lb' ? 1 : grid ? 0.46 : 0.62), tw * 1.2);
    const rowsN = grid ? Math.ceil(units.length / 2) : 1;
    const y00 = a.y + (a.h - th * rowsN - gap * (rowsN - 1)) / 2;
    units.forEach((u0, i) => {
      const [v, l] = u0.split('|');
      const x = a.x + (grid ? i % 2 : i) * (tw + gap);
      const y0 = y00 + (grid ? Math.floor(i / 2) : 0) * (th + gap);
      const tile = c.rect(x, y0, tw, th, t.surface, `Tile ${i + 1}`, { radius: 6, stroke: { c: withAlpha(t.ink, 0.2), w: 1 } });
      const lab = z.f === 'lb' || tw < 50 ? null : at(c, l, x, 0, tw, c.minFont, { ...s.y.l, ls: 0.04 }, t.muted, `Unit ${i + 1}`, { align: 'center', lines: 1 });
      const vv = at(c, v, x, 0, tw, Math.max(c.minFont, Math.min(tw * 0.5, (th - (lab ? lab.h + 6 : 0)) * 0.7)), s.y.h, t.ink, `Time ${i + 1}`, { align: 'center', lines: 1 })!;
      const total = vv.h + (lab ? lab.h + 2 : 0);
      vv.y = r2(y0 + (th - total) / 2);
      if (lab) lab.y = r2(vv.y + vv.h + 2);
      an([tile, vv, lab].filter(Boolean) as Obj[], E('flip-up', 600 + i * 150, 700));
    });
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'disc' });
  adCopy6(c, z, k, s, { kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.accent, {});
  fin6(c, k, 7000);
}

/** SaaS: drawn dashboard card (bars, line, stat chip) in the art zone; clean professional copy. */
export function i6AdSaas(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', false, ctaW(k));
  c.bg(t.bg);
  if (z.art) {
    an(c.rect(z.art.x, z.art.y, z.art.w, z.art.h, t.bg2, 'Art panel'), E('fade', 0, 500));
    const a = inset(z.art, z.f === 'lb' ? 8 : 16);
    const card = c.rect(a.x, a.y, a.w, a.h, '#ffffff', 'Dashboard card', { radius: 8, shadow: { c: withAlpha('#000000', 0.14), x: 0, y: 3, blur: 10 } });
    an(card, E('rise', 200, 700));
    const bar = Math.max(8, Math.min(14, a.h * 0.08));
    const dots = [0, 1, 2].map((i) => c.ellipse(a.x + 8 + i * (bar * 0.9), a.y + 8, bar * 0.55, bar * 0.55, [t.accent, t.accent2, withAlpha(t.ink, 0.25)][i]!, `Window dot ${i + 1}`));
    an(dots, E('fade', 500, 400));
    const ch = { x: a.x + 10, y: a.y + 8 + bar + 6, w: a.w - 20, h: a.h - (bar + 6) - 18 };
    const vals = (k.labels?.bars ?? '0.35,0.5,0.42,0.66,0.58,0.8,0.92').split(',').map(Number);
    const n = vals.length, bw = ch.w / n;
    let d = '';
    vals.forEach((v, i) => { const h = ch.h * v; d += `M${n1(i * bw + bw * 0.18)} ${n1(ch.h - h)}H${n1(i * bw + bw * 0.82)}V${n1(ch.h)}H${n1(i * bw + bw * 0.18)}Z`; });
    an(c.path(ch.x, ch.y, ch.w, ch.h, d, withAlpha(t.accent, 0.85), 'Bar chart'), E('mask-up', 700, 900));
    if (z.f !== 'lb' && k.off) {
      const tx = at(c, k.off, 0, 0, 300, c.minFont, { ...s.y.l, ls: 0.04 }, '#ffffff', 'Stat', { align: 'center', lines: 1 })!;
      c.hug(tx);
      const chipW = tx.w + 16;
      if (chipW > a.w - 12) c.drop(tx);
      else {
        const cx = a.x + a.w - chipW - 6, cy = ch.y + 2;
        const chip = c.rect(cx, cy, chipW, 28, t.ink, 'Stat chip', { radius: 14 });
        tx.x = r2(cx + 8); tx.y = r2(cy + (28 - tx.h) / 2); c.front(tx);
        an([chip, tx], E('pop', 1300, 500), loop('float', 3000));
      }
    }
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'square' });
  adCopy6(c, z, k, s, { kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.accent, { radius: 6 });
  fin6(c, k, 7500);
}

/** Promo code ticket: notched coupon with a dashed code box, scissors line, barcode. */
export function i6AdCode(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', false, ctaW(k));
  c.bg(t.bg);
  if (z.art) {
    const a = inset(z.art, z.f === 'lb' ? 8 : 12);
    const across = z.f === 'lb' || z.f === 'bill';
    const tk = c.rect(a.x, a.y, a.w, a.h, t.accent, 'Coupon ticket', { radius: 6, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 2, blur: 6 } });
    an(tk, E('swing-in', 200, 900));
    const onA = inkOn(t.accent, s);
    const nr = Math.min(a.w, a.h) * 0.07;
    // half-way tear: notches in the background colour + dashed line
    const notches = across
      ? [c.ellipse(a.x + a.w * 0.42 - nr, a.y - nr, 2 * nr, 2 * nr, t.bg, 'Notch top'), c.ellipse(a.x + a.w * 0.42 - nr, a.y + a.h - nr, 2 * nr, 2 * nr, t.bg, 'Notch bottom')]
      : [c.ellipse(a.x - nr, a.y + a.h * 0.5 - nr, 2 * nr, 2 * nr, t.bg, 'Notch left'), c.ellipse(a.x + a.w - nr, a.y + a.h * 0.5 - nr, 2 * nr, 2 * nr, t.bg, 'Notch right')];
    an(notches, E('swing-in', 200, 900));
    an(across
      ? c.path(a.x + a.w * 0.42 - 0.75, a.y + nr + 4, 1.5, a.h - 2 * nr - 8, vdash(a.h - 2 * nr - 8, 1.5, 5, 4), withAlpha(onA, 0.7), 'Tear line')
      : c.path(a.x + nr + 4, a.y + a.h * 0.5 - 0.75, a.w - 2 * nr - 8, 1.5, hdash(a.w - 2 * nr - 8, 1.5, 5, 4), withAlpha(onA, 0.7), 'Tear line'), E('fade', 700, 400));
    const tf = across ? 0.42 : 0.5;
    const A = across ? { x: a.x + 6, y: a.y, w: a.w * tf - 12, h: a.h } : { x: a.x + 6, y: a.y, w: a.w - 12, h: a.h / 2 };
    const B = across ? { x: a.x + a.w * tf + 6, y: a.y, w: a.w * (1 - tf) - 12, h: a.h } : { x: a.x + 6, y: a.y + a.h / 2, w: a.w - 12, h: a.h / 2 };
    const v = at(c, k.off, A.x, 0, A.w, Math.max(c.minFont, Math.min(A.w * 0.4, A.h * 0.42)), s.y.h, onA, 'Discount', { align: 'center', lines: 1 });
    if (v) { v.y = r2(A.y + (A.h - v.h) / 2); an(v, E('stomp', 900, 500)); }
    const code = k.labels?.code ?? 'SAVE';
    const cb = at(c, code, B.x + 4, 0, B.w - 8, Math.max(c.minFont, Math.min(B.w * 0.14, B.h * 0.22)), { ...s.y.l, ls: 0.06 }, onA, 'Code', { align: 'center', lines: 1 })!;
    const bh = cb.h + 10;
    const showBar = z.f !== 'lb' && B.h > 80;
    const by0 = B.y + (B.h - bh - (showBar ? 26 : 0)) / 2;
    cb.y = r2(by0 + 5);
    an(c.rect(B.x, by0, B.w, bh, NONE, 'Code box', { radius: 4, stroke: { c: onA, w: 1.5, dash: [5, 3] } }), E('fade', 1000, 400));
    an(cb, E('fade', 1100, 400));
    if (showBar) an(c.path(B.x + B.w * 0.15, by0 + bh + 8, B.w * 0.7, 18, barcodeD(B.w * 0.7, 18, code), onA, 'Barcode'), E('fade', 1200, 400));
    an(across ? c.icon('lucide:scissors', a.x + a.w * 0.42 - 7, a.y - 7, 14, t.ink, 'Scissors') : c.icon('lucide:scissors', a.x - 2, a.y + a.h / 2 - 22, 14, t.ink, 'Scissors'), E('pan-right', 1300, 700));
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'disc' });
  adCopy6(c, z, k, s, { kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.ink, { fg: t.bg });
  fin6(c, k, 7500);
}

/** Noir luxe: double gold hairline frame, monogram, serif italic headline, gold outline CTA. */
export function i6AdLuxe(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const f0 = adz(c, 'type');
  const z = adz(c, pick(f0, { box: 'type', lb: 'split', sky: 'stack', half: 'stack', bill: 'split' }), f0.f === 'bill', ctaW(k));
  c.bg({ t: 'radial', cx: 0.5, cy: 0.4, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an([c.rect(6, 6, c.W - 12, c.H - 12, NONE, 'Outer frame', { stroke: { c: t.accent, w: 1.4 } }), c.rect(10, 10, c.W - 20, c.H - 20, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.5), w: 0.8 } })], E('fade', 0, 700));
  if (z.art) {
    const a = z.f === 'lb' ? inset(z.art, 14) : z.f === 'bill' ? inset(z.art, 22) : { x: z.art.x + 24, y: z.art.y + 6, w: z.art.w - 48, h: z.art.h - 12 };
    an(pic(c, k, 0, a.x, a.y, a.w, a.h, { name: 'Photo', mask: z.f === 'lb' ? undefined : archMask(a.w, a.h) }), E('blur-in', 200, 900));
    an(c.rect(a.x - 4, a.y - 4, a.w + 8, a.h + 8, NONE, 'Photo frame', { stroke: { c: t.accent, w: 1 }, ...(z.f === 'lb' ? {} : { mask: undefined }) }), E('fade', 600, 500));
  }
  abrand(c, k, z.brand, s, t.accent, t.accent, { mark: 'none', align: z.f === 'box' || z.f === 'sky' ? 'center' : 'left' });
  const center = z.f === 'box' || z.f === 'sky';
  adCopy6(c, z, k, s, { align: center ? 'center' : 'left', hFace: s.y.i, ink: t.ink, muted: t.muted, kcol: t.accent, price: !!k.price, pcol: t.accent });
  adCta6(c, z, k, s, t.accent, { outline: true, center: center || z.f === 'half' });
  fin6(c, k, 8000);
}

/** Three-frame sequence: hook word → photo + benefit → offer + CTA (slide / push / zoom transitions). */
export function i6AdSequence(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z0 = adz(c, 'type', false, ctaW(k));
  const hook = k.labels?.hook ?? k.kicker ?? 'New';
  // frame 1: hook
  c.bg(t.accent);
  const onA = inkOn(t.accent, s);
  const hs = z0.f === 'lb' ? 44 : z0.f === 'bill' ? 96 : z0.f === 'sky' ? 46 : z0.f === 'half' ? 70 : 54;
  const h1 = at(c, hook, z0.f === 'lb' ? 140 : z0.P, 0, c.W - 2 * z0.P - (z0.f === 'lb' ? 140 : 0), hs, s.y.h, onA, 'Hook', { align: 'center', lines: z0.f === 'lb' ? 1 : 3, maxH: z0.f === 'lb' ? c.H - 12 : c.H - 2 * z0.P - 70 })!;
  h1.y = r2((c.H - h1.h) / 2);
  an(h1, E('words-rise', 200, 1200));
  const sp = Math.min(c.W, c.H) * 0.22;
  an(c.path(c.W - z0.P - sp, z0.f === 'lb' ? 6 : z0.P, sp, sp, spark(sp), onA, 'Sparkle'), E('pop', 900, 500), loop('pulse', 1600));
  if (z0.f !== 'lb') abrand(c, k, { x: z0.P, y: c.H - z0.P - 24, w: c.W - 2 * z0.P, h: 24 }, s, onA, onA, { mark: 'ring', align: 'center' });
  else abrand(c, k, { x: z0.P, y: 0, w: 120, h: c.H }, s, onA, onA, {});
  c.page.name = 'Hook';
  c.page.durationMs = 3000;
  // frame 2: photo + benefit
  c.newPage('Benefit', t.bg);
  const z = adz(c, 'full', false, ctaW(k));
  an(pic(c, k, 0, 0, 0, c.W, c.H, { name: 'Photo' }), E('zoom-out', 0, 900));
  const plateH = z.f === 'lb' ? c.H : z.f === 'bill' ? c.H : Math.min(c.H * 0.42, z.f === 'box' ? 96 : 220);
  const plate = z.f === 'lb' ? { x: c.W * 0.38, y: 0, w: c.W * 0.62, h: c.H } : z.f === 'bill' ? { x: 0, y: 0, w: c.W * 0.55, h: c.H } : { x: 0, y: c.H - plateH, w: c.W, h: plateH };
  an(c.rect(plate.x, plate.y, plate.w, plate.h, withAlpha(t.ink, 0.88), 'Benefit plate'), E('mask-up', 300, 700));
  const bt = at(c, k.head, plate.x + z.P, 0, plate.w - 2 * z.P, z.f === 'lb' ? 24 : z.f === 'bill' ? 42 : z.f === 'half' ? 34 : z.f === 'sky' ? 24 : 24, s.y.h, rd6(t.ink, [t.bg, '#ffffff']), 'Benefit', { lines: z.f === 'lb' ? 2 : 4 })!;
  bt.y = r2(plate.y + (plate.h - bt.h) / 2);
  an(bt, E('rise', 600, 700));
  c.page.durationMs = 3200;
  // frame 3: offer + CTA
  c.newPage('Offer', t.bg);
  const z3 = adz(c, 'type', false, ctaW(k));
  abrand(c, k, z3.brand, s, t.ink, t.accent, { mark: 'disc' });
  adCopy6(c, z3, k, s, { price: !!k.price, kcol: push(t.accent, t.bg, 4.5), sub: z3.f !== 'box' && z3.sub, hs: z3.hs * 0.95, ...(k.labels?.offhead ? {} : {}) });
  adCta6(c, z3, k, s, t.accent, { arrow: true });
  // timing per page + transitions, loop fade on last page
  const tr = [undefined, { type: 'push', ms: 500 }, { type: 'zoom', ms: 500 }];
  c.pages.forEach((p, i) => { p.durationMs = [3000, 3200, 4400][i] ?? 3000; if (tr[i]) p.transition = tr[i]; });
  const ms = c.pages.map((p) => p.durationMs!);
  if (k.labels?.anim !== '1') { fin6(c, k, 0); return; }
  // fin6 sets one duration for all pages: emulate per page instead
  for (const [i, p] of c.pages.entries()) {
    p.durationMs = ms[i];
    const need = Math.ceil(p.objects.length * 0.55);
    let have = p.objects.filter((o) => o.anim).length;
    for (const o of p.objects) { if (have >= need) break; if (!o.anim) { o.anim = { enter: E('fade', 0, 400) }; have++; } }
    for (const o of p.objects) { const a = o.anim?.enter; if (a && (a.delayMs ?? 0) + a.ms > ms[i]! / 2) { a.ms = Math.min(a.ms, Math.floor(ms[i]! / 2)); a.delayMs = Math.max(0, Math.floor(ms[i]! / 2 - a.ms)); } }
  }
  const last = c.pages[c.pages.length - 1]!;
  for (const o of last.objects) if (o.anim?.enter && !o.anim.exit) o.anim.exit = { type: 'fade', ms: 450, delayMs: 0 };
}

/** Review: stars, short quote with oversized marks, reviewer line, photo side. */
export function i6AdReview(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, c.W / c.H > 6 ? 'type' : 'split', false, ctaW(k));
  c.bg(t.bg);
  if (z.art) {
    an(pic(c, k, 0, z.art.x, z.art.y, z.art.w, z.art.h, { name: 'Photo' }), E('fade', 0, 800));
    an(c.rect(z.art.x, z.art.y, 4, z.art.h, t.accent, 'Accent edge'), E('mask-down', 200, 600));
  }
  abrand(c, k, z.brand, s, t.ink, t.accent, { mark: 'disc' });
  const b = z.copy;
  const starS = z.f === 'lb' ? 12 : z.f === 'bill' ? 20 : 16;
  let d = '';
  for (let i = 0; i < 5; i++) {
    const cx = i * (starS + 3) + starS / 2, cy = starS / 2, R = starS / 2, r = R * 0.45;
    const pts: [number, number][] = [];
    for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + (j * Math.PI) / 5; const rr0 = j % 2 ? r : R; pts.push([cx + Math.cos(a) * rr0, cy + Math.sin(a) * rr0]); }
    d += poly(pts);
  }
  const stars = c.path(b.x, b.y + (z.f === 'lb' ? (b.h - starS) / 2 : 0), (starS + 3) * 5, starS, d, push('#f5a623', t.bg, 3), 'Stars');
  an(stars, E('wipe', 300, 700));
  const qb = z.f === 'lb' ? { x: b.x + (starS + 3) * 5 + 12, y: b.y, w: b.w - (starS + 3) * 5 - 12, h: b.h } : { x: b.x, y: b.y + starS + 8, w: b.w, h: b.h - starS - 8 };
  const q = { ...k, kicker: undefined, head: `“${k.quote ?? k.head ?? ''}”`, sub: k.author ? `— ${k.author}` : k.sub };
  adCopy6(c, { ...z, sub: true }, q, s, { box: qb, kicker: false, hFace: s.y.i, hs: z.hs * 0.88, muted: t.muted });
  adCta6(c, z, k, s, t.ink, { fg: t.bg, arrow: true });
  fin6(c, k, 7500);
}

/** Colour split: diagonal two-colour field, round product photo across the seam, price burst. */
export function i6AdSplit(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s;
  const z = adz(c, 'split', true, ctaW(k));
  c.bg(t.bg);
  if (z.art) {
    const a = z.art;
    const seam = a.x + a.w;
    const k0 = z.f === 'lb' ? 30 : z.f === 'sky' || z.f === 'half' ? 0 : 50;
    const right = a.x > c.W / 2 - 1;
    const d = z.f === 'sky' || z.f === 'half'
      ? `M0 ${n1(a.y + 30)}L${n1(c.W)} ${n1(a.y - 10)}V${n1(c.H)}H0Z`
      : right ? `M${n1(a.x + k0 * 1.6)} 0H${n1(c.W)}V${n1(c.H)}H${n1(a.x)}Z` : `M0 0H${n1(seam + k0)}L${n1(seam - k0)} ${n1(c.H)}H0Z`;
    an(c.path(0, 0, c.W, c.H, d, t.accent, 'Colour field'), E('wipe', 0, 700));
    const D = Math.min(a.w, a.h) * (z.f === 'lb' ? 0.86 : 0.78);
    const px = a.x + (a.w - D) / 2, py = a.y + (a.h - D) / 2;
    an(c.ellipse(px - 4, py - 4, D + 8, D + 8, t.bg, 'Photo ring'), E('pop', 200, 500));
    an(pic(c, k, 0, px, py, D, D, { frame: 'circle', name: 'Product photo' }), E('spin-in', 300, 900));
    if (k.off && z.f !== 'lb') {
      const bd = z.f === 'box' ? 58 : 76;
      const bx = Math.min(c.W - bd - 4, px + D - bd * 0.6), byy = Math.max(4, py - bd * 0.2);
      const b = c.path(bx, byy, bd, bd, burst6(bd, 16, 0.84), t.ink, 'Burst');
      const bt = at(c, k.off, bx + bd * 0.12, byy, bd * 0.76, Math.max(c.minFont, bd * 0.24), s.y.h, t.bg, 'Burst text', { align: 'center', lines: 2 });
      if (bt) bt.y = r2(byy + (bd - bt.h) / 2);
      an([b, bt].filter(Boolean) as Obj[], E('pop', 1100, 500), loop('wobble', 2400));
    }
  }
  const onBg = t.ink;
  abrand(c, k, z.brand, s, onBg, t.accent, { mark: 'square' });
  adCopy6(c, z, k, s, { price: !!k.price, kcol: push(t.accent, t.bg, 4.5) });
  adCta6(c, z, k, s, t.ink, { fg: t.bg });
  fin6(c, k, 7500);
}
void pairs; void hdash; void barcodeD; void rd6;
