/**
 * W5-F helpers for the w5f-* layouts (display ads, blog graphics, product images, hiring posts).
 * NOT a layout module: never spread into LAYOUTS.
 *
 * Display ads: `adf()` names the five IAB-style sizes, `zones()` gives a per-size grid (brand / art / text / CTA) that was
 * drawn for each size separately (a 728x90 strip is a single row, a 160x600 skyscraper is a narrow column, …), and
 * `adCopy()` / `adCta()` / `logo()` put legible type into it (never below the preset minimum).
 * Motion: `fin()` sets page timing with the 50 % rule (via W5-B's `done()`), adds loop-friendly fade-outs on the last page
 * (so a looping banner restarts cleanly) and strips all motion when `labels.still` is set (static variants).
 * All drawings are original geometry written for ShobFree Art.
 */
import type { Obj, Page, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, done, T, col, cta, F, hface, mix, alpha, on, isDark, pp, rrect, disc, ellPts, hole, frame, grad, radial, parts, initials, lab,
  starRow, seal, sparkle, dots, slashes, ringD, dashRing, arrowR, checkD, waveTop, blob, ticket, priceTag, bolt, heartD, star, faceOf, read, contrast, type Pt,
} from './w5b-kit.ts';

export {
  an, E, X, LP, ONE, T, col, cta, F, hface, mix, alpha, on, isDark, pp, rrect, disc, ellPts, hole, frame, grad, radial, parts, initials, lab,
  starRow, seal, sparkle, dots, slashes, ringD, dashRing, arrowR, checkD, waveTop, blob, ticket, priceTag, bolt, heartD, star, faceOf, read, contrast,
};
export type { Pt };

/* ============================== motion ============================== */
export const still = (k: Copy) => k.labels?.still === '1';

/** Timing for one page (50 % rule). Call once per page while it is the current page, or pass the page. */
export function timing(c: Ctx, ms: number, tr?: { type: string; ms: number }, page: Page = c.page) {
  done(c, ms, tr, page);
}

/**
 * Finish a layout: static variant -> remove all motion; animated -> time the current (last) page and add
 * loop-friendly exits (every animated object fades out in the last 0.45 s, so the banner loops without a jump).
 */
export function fin(c: Ctx, k: Copy, ms: number, tr?: { type: string; ms: number }, o: { loop?: boolean } = {}) {
  if (still(k)) {
    for (const p of c.pages) {
      delete p.durationMs; delete p.transition;
      for (const x of p.objects) delete x.anim;
    }
    return;
  }
  timing(c, ms, tr);
  if (o.loop === false || k.labels?.loop === '0') return;
  const last = c.pages[c.pages.length - 1]!;
  for (const x of last.objects) if (x.anim?.enter && !x.anim.exit) x.anim.exit = X('fade', 450, 0);
}

/* ============================== ad sizes ============================== */
export type AdF = 'box' | 'lb' | 'sky' | 'half' | 'bill';
export function adf(c: Ctx): AdF {
  const a = c.W / c.H;
  if (a > 6) return 'lb';
  if (a > 3) return 'bill';
  if (a < 0.3) return 'sky';
  if (a < 0.6) return 'half';
  return 'box';
}
export interface Box { x: number; y: number; w: number; h: number; al?: 'left' | 'center' | 'right' }
export type Variant = 'side' | 'top' | 'bleed' | 'type';
export interface Zones {
  f: AdF; P: number; W: number; H: number;
  brand: Box; art: Box | null; text: Box; cta: { x: number; y: number; anchor: 'left' | 'center' | 'right'; maxW: number };
  sz: { kick: number; head: number; sub: number; price: number; cta: number; brand: number };
  align: 'left' | 'center'; anchor: 'top' | 'middle' | 'bottom';
  /** text lines allowed for the headline */ lines: number;
  /** show the subheading at this size */ sub: boolean;
}

/**
 * Per-size grid. `side`: art beside the copy (lb/bill: a column; box: right half; sky/half: art below the headline);
 * `top`: art first (above the copy, or at the left of a strip); `bleed`: art fills the ad (copy sits on a scrim);
 * `type`: no art zone (type-led). `flip` mirrors the art side where that makes sense.
 */
export function zones(c: Ctx, v: Variant, flip = false, k?: Copy): Zones {
  const f = adf(c), W = c.W, H = c.H;
  const ctaLen = (k?.cta ?? 'Shop now').length;
  const B = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });
  switch (f) {
    case 'lb': {
      const P = 10, brandW = 118, ctaW = Math.round(Math.max(104, Math.min(200, ctaLen * 12.5 + 44)));
      const sz = { kick: 14, head: 25, sub: 14, price: 28, cta: 15, brand: 14 };
      const brand = B(P, 0, brandW, H);
      const ctaBox = { x: W - P - 4, y: 0, anchor: 'right' as const, maxW: ctaW };
      if (v === 'type' || v === 'bleed') {
        const art = v === 'bleed' ? B(0, 0, W, H) : null;
        return { f, P, W, H, brand, art, text: B(P + brandW + 14, 6, W - (P + brandW + 14) - ctaW - 24, H - 12), cta: ctaBox, sz, align: 'left', anchor: 'middle', lines: 2, sub: false };
      }
      const artW = 168;
      if (!flip) {
        const ax = P + brandW + 6;
        return { f, P, W, H, brand, art: B(ax, 0, artW, H), text: B(ax + artW + 16, 6, W - (ax + artW + 16) - ctaW - 20, H - 12), cta: ctaBox, sz, align: 'left', anchor: 'middle', lines: 2, sub: false };
      }
      const ax = W - P - ctaW - 14 - artW;
      return { f, P, W, H, brand, art: B(ax, 0, artW, H), text: B(P + brandW + 12, 6, ax - (P + brandW + 12) - 14, H - 12), cta: ctaBox, sz, align: 'left', anchor: 'middle', lines: 2, sub: false };
    }
    case 'bill': {
      const P = 26;
      const sz = { kick: 16, head: 46, sub: 18, price: 44, cta: 18, brand: 18 };
      if (v === 'type' || v === 'bleed') {
        const art = v === 'bleed' ? B(0, 0, W, H) : null;
        return { f, P, W, H, brand: B(P, 20, 260, 30), art, text: B(P, 58, v === 'bleed' ? W * 0.52 : W * 0.62, H - 58 - 70), cta: { x: P, y: H - P - 40, anchor: 'left', maxW: 300 }, sz, align: 'left', anchor: 'middle', lines: 2, sub: true };
      }
      const aw = W * 0.4;
      const ax = flip ? 0 : W - aw;
      const tx = flip ? aw + P + 6 : P;
      const tw = W - aw - 2 * P - 6;
      return { f, P, W, H, brand: B(tx, 20, 260, 30), art: B(ax, 0, aw, H), text: B(tx, 58, tw, H - 58 - 70), cta: { x: tx, y: H - P - 40, anchor: 'left', maxW: 300 }, sz, align: 'left', anchor: 'middle', lines: 2, sub: true };
    }
    case 'sky': {
      const P = 12;
      const sz = { kick: 14, head: 27, sub: 14, price: 34, cta: 14, brand: 14 };
      const ctaY = H - P - 38;
      if (v === 'type') return { f, P, W, H, brand: B(P, P + 4, W - 2 * P, 24), art: null, text: B(P, 60, W - 2 * P, ctaY - 60 - 14), cta: { x: W / 2, y: ctaY, anchor: 'center', maxW: W - 2 * P }, sz, align: 'left', anchor: 'middle', lines: 6, sub: true };
      if (v === 'bleed') return { f, P, W, H, brand: B(P, P + 4, W - 2 * P, 24), art: B(0, 0, W, H), text: B(P, H * 0.5, W - 2 * P, ctaY - H * 0.5 - 14), cta: { x: W / 2, y: ctaY, anchor: 'center', maxW: W - 2 * P }, sz, align: 'left', anchor: 'bottom', lines: 4, sub: true };
      if (v === 'top') return { f, P, W, H, brand: B(P, P + 4, W - 2 * P, 24), art: B(0, 48, W, 230), text: B(P, 48 + 230 + 14, W - 2 * P, ctaY - (48 + 230 + 14) - 14), cta: { x: W / 2, y: ctaY, anchor: 'center', maxW: W - 2 * P }, sz, align: 'left', anchor: 'top', lines: 4, sub: true };
      // side: headline first, art below
      return { f, P, W, H, brand: B(P, P + 4, W - 2 * P, 24), art: B(0, 300, W, 200), text: B(P, 54, W - 2 * P, 300 - 54 - 14), cta: { x: W / 2, y: ctaY, anchor: 'center', maxW: W - 2 * P }, sz, align: 'left', anchor: 'middle', lines: 5, sub: false };
    }
    case 'half': {
      const P = 20;
      const sz = { kick: 15, head: 38, sub: 16, price: 44, cta: 17, brand: 15 };
      const ctaY = H - P - 44;
      if (v === 'type') return { f, P, W, H, brand: B(P, P, W - 2 * P, 28), art: null, text: B(P, 70, W - 2 * P, ctaY - 70 - 20), cta: { x: P, y: ctaY, anchor: 'left', maxW: W - 2 * P }, sz, align: 'left', anchor: 'middle', lines: 5, sub: true };
      if (v === 'bleed') return { f, P, W, H, brand: B(P, P, W - 2 * P, 28), art: B(0, 0, W, H), text: B(P, H * 0.44, W - 2 * P, ctaY - H * 0.44 - 18), cta: { x: P, y: ctaY, anchor: 'left', maxW: W - 2 * P }, sz, align: 'left', anchor: 'bottom', lines: 3, sub: true };
      if (v === 'top') return { f, P, W, H, brand: B(P, P, W - 2 * P, 28), art: B(0, 64, W, 270), text: B(P, 64 + 270 + 18, W - 2 * P, ctaY - (64 + 270 + 18) - 16), cta: { x: P, y: ctaY, anchor: 'left', maxW: W - 2 * P }, sz, align: 'left', anchor: 'top', lines: 3, sub: true };
      return { f, P, W, H, brand: B(P, P, W - 2 * P, 28), art: B(0, 300, W, 216), text: B(P, 66, W - 2 * P, 300 - 66 - 16), cta: { x: P, y: ctaY, anchor: 'left', maxW: W - 2 * P }, sz, align: 'left', anchor: 'middle', lines: 3, sub: true };
    }
    default: {
      // box 300x250
      const P = 14;
      const sz = { kick: 14, head: 26, sub: 14, price: 30, cta: 14, brand: 14 };
      const ctaY = H - P - 32;
      if (v === 'type') return { f, P, W, H, brand: B(P, P, W - 2 * P, 22), art: null, text: B(P, 44, W - 2 * P, ctaY - 44 - 10), cta: { x: P, y: ctaY, anchor: 'left', maxW: W * 0.6 }, sz, align: 'left', anchor: 'middle', lines: 3, sub: true };
      if (v === 'bleed') return { f, P, W, H, brand: B(P, P, W - 2 * P, 22), art: B(0, 0, W, H), text: B(P, 92, W * 0.78, ctaY - 92 - 10), cta: { x: P, y: ctaY, anchor: 'left', maxW: W * 0.6 }, sz, align: 'left', anchor: 'bottom', lines: 2, sub: false };
      if (v === 'top') return { f, P, W, H, brand: { x: W * 0.5, y: H - P - 38, w: W * 0.5 - P, h: 38, al: 'right' }, art: B(0, 0, W, 116), text: B(P, 126, W - 2 * P, ctaY - 126 - 8), cta: { x: P, y: ctaY, anchor: 'left', maxW: W * 0.55 }, sz: { ...sz, head: 22 }, align: 'left', anchor: 'top', lines: 2, sub: false };
      const aw = W * 0.44;
      return { f, P, W, H, brand: B(flip ? aw + P : P, P, W - aw - 2 * P, 22), art: B(flip ? 0 : W - aw, 0, aw, H), text: B(flip ? aw + P : P, 44, W - aw - 2 * P - 4, ctaY - 44 - 10), cta: { x: flip ? aw + P : P, y: ctaY, anchor: 'left', maxW: W - aw - 2 * P }, sz: { ...sz, head: 24 }, align: 'left', anchor: 'middle', lines: 4, sub: false };
    }
  }
}

/* ============================== ad copy ============================== */
export interface Look {
  ink: string; muted: string; accent: string;
  head?: Face; kickFace?: Face; upper?: boolean;
  /** animation of the headline */ hin?: string;
}
/**
 * Copy stack in z.text: kicker, headline (*marked* words in accent), subheading and (o.price) the price row.
 * On the 728x90 strip the price sits at the right end of the text column instead (one row only).
 * Returns col() result; objects are animated (kicker -> headline -> sub -> price).
 */
export function adCopy(c: Ctx, z: Zones, k: Copy, L: Look, o: { delay?: number; sub?: boolean; price?: boolean; priceFace?: Face; priceInk?: string; align?: 'left' | 'center'; anchor?: 'top' | 'middle' | 'bottom'; headScale?: number; box?: Box; lines?: number; kicker?: boolean; extra?: ((kk: number) => Obj[])[]; pre?: ((kk: number) => Obj[])[] } = {}) {
  const b0 = o.box ?? z.text;
  const b = { ...b0 };
  const al = o.align ?? z.align;
  const d = o.delay ?? 300;
  const sub = (o.sub ?? z.sub) ? k.sub : undefined;
  const pFace = o.priceFace ?? L.head ?? c.fp.head;
  const pInk = o.priceInk ?? L.ink;
  let side: Obj[] = [];
  if (o.price && k.price && z.f === 'lb') {
    side = priceRow(c, k, 0, 0, 150, z.sz.price, pInk, L.muted, pFace, d + 800);
    const bx = { x: Math.min(...side.map((x) => x.x)), y: Math.min(...side.map((x) => x.y)), w: Math.max(...side.map((x) => x.x + x.w)) - Math.min(...side.map((x) => x.x)), h: Math.max(...side.map((x) => x.y + x.h)) - Math.min(...side.map((x) => x.y)) };
    const dx = b.x + b.w - bx.w - bx.x, dy = (z.H - bx.h) / 2 - bx.y;
    for (const x of side) { x.x = Math.round((x.x + dx) * 100) / 100; x.y = Math.round((x.y + dy) * 100) / 100; }
    b.w -= bx.w + 14;
  }
  const items: Parameters<typeof col>[5] = [
    ...(o.pre ?? []),
    o.kicker === false ? null : { s: k.kicker, size: z.sz.kick, color: L.accent, role: 'label' as const, ...(L.kickFace ? { face: L.kickFace } : {}), name: 'Kicker', lines: z.f === 'box' || z.f === 'sky' ? 2 : 1, gap: 0 },
    { s: k.head, size: z.sz.head * (o.headScale ?? 1), color: L.ink, face: L.head ?? c.fp.head, name: 'Headline', lines: o.lines ?? z.lines, mark: L.accent, gap: z.f === 'lb' ? 0.2 : 0.8, ...(L.upper ? { upper: true } : {}) },
    { s: sub, size: z.sz.sub, color: L.muted, name: 'Subheading', lines: z.f === 'sky' ? 4 : z.f === 'bill' ? 1 : 2, gap: 1 },
    o.price && k.price && z.f !== 'lb' ? (kk: number) => priceRow(c, k, b.x, 0, b.w, Math.max(c.minFont * 1.6, z.sz.price * kk), pInk, L.muted, pFace, d + 800, al) : null,
    ...(o.extra ?? []),
  ];
  const res = col(c, b.x, b.w, b.y, b.y + b.h, items, { align: al, anchor: o.anchor ?? z.anchor, gap: z.f === 'bill' ? 1.6 : 1 });
  an(res.o.Kicker, E('fade', d, 500));
  an(res.o.Headline, E(L.hin ?? 'rise', d + 150, 650));
  an(res.o.Subheading, E('fade', d + 500, 550));
  return { ...res, side };
}

/** Price row (price + struck old price) at (x, y); returns objects (animated stomp). */
export function priceRow(c: Ctx, k: Copy, x: number, y: number, maxW: number, size: number, ink: string, mutedCol: string, face: Face, delay = 900, align: 'left' | 'center' = 'left'): Obj[] {
  const out: Obj[] = [];
  if (!k.price) return out;
  const pr = T(c, k.price, x, y, maxW, size, ink, { name: 'Price', face, lines: 1 });
  c.hug(pr);
  out.push(pr);
  if (k.old) {
    const os = Math.max(c.minFont, size * 0.42);
    const ol = T(c, k.old, pr.x + pr.w + size * 0.18, 0, Math.max(40, maxW - pr.w - size * 0.2), os, mutedCol, { name: 'Old price', lines: 1, extra: { strike: true } });
    c.hug(ol);
    ol.y = y + pr.h * 0.62 - ol.h / 2;
    out.push(ol);
  }
  if (align === 'center') {
    const wAll = Math.max(...out.map((o) => o.x + o.w)) - x;
    for (const o of out) o.x = Math.round((o.x + (maxW - wAll) / 2) * 100) / 100;
  }
  an(out, E('stomp', delay, 500));
  return out;
}

/** CTA in the zone: pill (default), square, outline or arrow style. Pulse loop. On the strip it is centred vertically. */
export function adCta(c: Ctx, z: Zones, k: Copy, bg: string, fg: string, o: { style?: 'pill' | 'square' | 'outline' | 'arrow'; delay?: number; y?: number; x?: number; anchor?: 'left' | 'center' | 'right'; size?: number; noPulse?: boolean } = {}): Obj[] {
  if (!k.cta) return [];
  const st = o.style ?? 'pill';
  const size = o.size ?? z.sz.cta;
  const x = o.x ?? z.cta.x, anchor = o.anchor ?? z.cta.anchor;
  const y = o.y ?? z.cta.y;
  const label = st === 'arrow' ? `${k.cta} →` : k.cta;
  const out = cta(c, label, x, y, size, bg, st === 'outline' ? bg : fg, anchor, {
    ...(st === 'outline' ? { outline: true } : {}), ...(st === 'square' ? { radius: Math.max(2, size * 0.2) } : {}), maxW: z.cta.maxW, name: 'Call to action',
  });
  if (z.f === 'lb' && o.y === undefined) {
    const r = out[0]!;
    const dy = (z.H - r.h) / 2 - r.y;
    for (const q of out) q.y = Math.round((q.y + dy) * 100) / 100;
  }
  an(out, E('pop', o.delay ?? 1300, 500), o.noPulse ? undefined : LP('pulse', 1800));
  return out;
}

/**
 * Fictional brand mark: small geometric badge with the brand initial(s) + the brand name.
 * style: 'disc' | 'square' | 'ring' | 'leaf' | 'spark' | 'none'. Returns [mark, name].
 */
export function logo(c: Ctx, k: Copy, b: Box, ink: string, accent: string, o: { style?: string; align?: 'left' | 'center' | 'right'; size?: number; onAccent?: string; delay?: number; upper?: boolean } = {}): Obj[] {
  const name = k.brand;
  if (!name) return [];
  const size = o.size ?? c.minFont;
  const st = o.style ?? 'disc';
  const D = Math.round(size * 1.55);
  const out: Obj[] = [];
  const cy = b.y + b.h / 2;
  const t = T(c, name, 0, 0, b.w - (st === 'none' ? 0 : D + size * 0.5), size, ink, { name: 'Brand', role: 'label', lines: b.h >= size * 2.6 ? 2 : 1, face: faceOf('outfit', 800, { lineH: 1.1, ls: 0.02, ...(o.upper ? { upper: true } : {}) }) });
  c.hug(t, 1);
  const total = (st === 'none' ? 0 : D + size * 0.45) + t.w;
  const al = o.align ?? b.al;
  const x0 = al === 'center' ? b.x + (b.w - total) / 2 : al === 'right' ? b.x + b.w - total : b.x;
  if (st !== 'none') {
    const mx = x0, my = cy - D / 2;
    const ini = initials(name).slice(0, st === 'square' ? 2 : 1) || name[0]!.toUpperCase();
    let mark: Obj;
    if (st === 'ring') mark = c.path(mx, my, D, D, ringD(D, D * 0.16), accent, 'Logo mark');
    else if (st === 'leaf') mark = c.path(mx, my, D, D, pp([[0, D], [0, D * 0.45], ...ellPts(D * 0.55, D * 0.45, D * 0.45, D * 0.45, 0, 20, Math.PI, Math.PI * 1.5).slice(1), [D, 0], [D, D * 0.45], ...ellPts(D * 0.45, D * 0.55, D * 0.55, D * 0.45, 0, 20, 0, Math.PI / 2).slice(1)]), accent, 'Logo mark');
    else if (st === 'spark') mark = c.path(mx, my, D, D, sparkle(D, 0.2), accent, 'Logo mark');
    else mark = c.rect(mx, my, D, D, accent, 'Logo mark', { radius: st === 'square' ? D * 0.22 : D / 2 });
    out.push(mark);
    if (st === 'disc' || st === 'square') {
      const it = T(c, ini, mx, 0, D, size * (ini.length > 1 ? 0.62 : 0.8), o.onAccent ?? on('#ffffff', accent), { name: 'Logo initial', face: faceOf('outfit', 900, { lineH: 1 }), align: 'center', lines: 1, minSize: Math.min(c.minFont, size * 0.62) });
      if (it.size < c.minFont) { c.drop(it); } else { it.y = cy - it.h / 2; out.push(it); }
    }
  }
  t.x = x0 + (st === 'none' ? 0 : D + size * 0.45);
  t.y = cy - t.h / 2;
  out.push(t);
  an(out, E('fade', o.delay ?? 150, 500));
  return out;
}

/** Scrim for copy on photos: a linear gradient from col (opaque) to transparent. */
export function scrim(c: Ctx, b: Box, col: string, angle: number, a0 = 0.94, a1 = 0, name = 'Scrim') {
  return c.rect(b.x, b.y, b.w, b.h, { t: 'linear', angle, stops: [{ o: 0, c: alpha(col, a0) }, { o: 0.55, c: alpha(col, a0 * 0.85) }, { o: 1, c: alpha(col, a1) }] }, name);
}

/** Photo frame (drop-in) in a box with optional inset + radius. */
export function photoIn(c: Ctx, b: Box, k: Copy, o: { inset?: number; shape?: string; radius?: number; name?: string; hint?: string; stroke?: { c: string; w: number }; rot?: number } = {}) {
  const i = o.inset ?? 0;
  return frame(c, b.x + i, b.y + i, b.w - 2 * i, b.h - 2 * i, o.shape ?? 'rect', o.hint ?? (lab(k, 'photo') || undefined), { ...(o.radius ? { radius: o.radius } : {}), name: o.name ?? 'Photo frame', ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.rot ? { rot: o.rot } : {}) });
}

/** Square-ish sub box centred in b with aspect ratio r (w/h) and fill fraction. */
export function fitBox(b: Box, r: number, fill = 0.86): Box {
  let w = b.w * fill, h = w / r;
  if (h > b.h * fill) { h = b.h * fill; w = h * r; }
  return { x: b.x + (b.w - w) / 2, y: b.y + (b.h - h) / 2, w, h };
}

/* ============================== generic (blog / product / hiring) ============================== */
export interface Fr { W: number; H: number; u: number; M: number; tall: boolean; sq: boolean; wide: boolean }
export function fr(c: Ctx, m = 6): Fr {
  const a = c.H / c.W;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, tall: a > 1.4, sq: a >= 0.8 && a <= 1.4, wide: a < 0.8 };
}

/* ============================== art ============================== */
/** Starburst with n points (w x h, rounded-ish). */
export function burst(w: number, h: number, n = 16, k = 0.82): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? k : 1; pts.push([w / 2 + Math.cos(a) * (w / 2) * r, h / 2 + Math.sin(a) * (h / 2) * r]); }
  return pp(pts);
}
/** Phone mock-up outline (body with screen hole) in w x h. */
export function phoneBody(w: number, h: number): string {
  const r = w * 0.16, b = w * 0.06;
  return pp(rrect(0, 0, w, h, r)) + hole(rrect(b, b * 1.6, w - 2 * b, h - b * 3.2, r * 0.6));
}
/** Browser window frame (bar + body) as [bar, dots]. */
export function browserDots(h: number) { return disc(h * 0.55, h / 2, h * 0.16) + disc(h * 1.05, h / 2, h * 0.16) + disc(h * 1.55, h / 2, h * 0.16); }
/** Bar chart bars (n values 0..1) in w x h. */
export function barsD(w: number, h: number, vals: number[], gap = 0.32): string {
  const n = vals.length, bw = w / (n + (n - 1) * gap);
  return vals.map((v, i) => pp(rrect(i * bw * (1 + gap), h - h * v, bw, h * v, Math.min(bw * 0.2, h * v / 2)))).join('');
}
/** Rising line graph as a stroke-like band (thickness t) through points (0..1). */
export function lineBand(w: number, h: number, vals: number[], t: number): string {
  const n = vals.length;
  const P = vals.map((v, i) => [(i / (n - 1)) * w, h - v * (h - t) - t / 2] as Pt);
  const top = P.map(([x, y]) => [x, y - t / 2] as Pt), bot = P.map(([x, y]) => [x, y + t / 2] as Pt).reverse();
  return pp([...top, ...bot]);
}
/** Area under a line (0..1 values) in w x h. */
export function areaD(w: number, h: number, vals: number[]): string {
  const n = vals.length;
  return pp([[0, h], ...vals.map((v, i) => [(i / (n - 1)) * w, h - v * h] as Pt), [w, h]]);
}
/** Progress ring segment (fraction p) of outer diameter s, thickness t. */
export function arcD(s: number, t: number, p: number): string {
  const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * Math.max(0.01, Math.min(0.999, p));
  const o = ellPts(s / 2, s / 2, s / 2, s / 2, 0, 64, a0, a1), i = ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 64, a0, a1).reverse();
  return pp([...o, ...i]);
}
/** Arch (rounded top) rectangle path in w x h (unit-free mask helper uses 0..1 when w = h = 1). */
export function archD(w: number, h: number): string {
  const r = w / 2;
  return pp([[0, h], [0, r], ...ellPts(r, r, r, r, 0, 32, Math.PI, Math.PI * 2).slice(1), [w, h]]);
}
/** Unit mask (0..1) for a slanted panel: left edge slanted. */
export const slantMask = (k = 0.18, right = false) => (right ? `M0 0H${1 - k}L1 1H0Z` : `M${k} 0H1V1H0Z`);
/** Simple house silhouette (roof + body + door) in w x h. */
export function houseD(w: number, h: number): [string, string] {
  const roof = pp([[w * 0.5, 0], [w, h * 0.45], [w * 0.88, h * 0.45], [w * 0.88, h], [w * 0.12, h], [w * 0.12, h * 0.45], [0, h * 0.45]]);
  const door = pp(rrect(w * 0.42, h * 0.62, w * 0.16, h * 0.38, w * 0.03)) + pp(rrect(w * 0.2, h * 0.55, w * 0.14, h * 0.14, w * 0.02)) + pp(rrect(w * 0.66, h * 0.55, w * 0.14, h * 0.14, w * 0.02));
  return [roof, door];
}
/** Paper plane in w x h. */
export const planeD = (w: number, h: number) => pp([[0, h * 0.45], [w, 0], [w * 0.62, h], [w * 0.45, h * 0.62], [w * 0.3, h * 0.82], [w * 0.32, h * 0.56]]);
/** Dashed arc flight path from (0,h) to (w,0) as dashes. */
export function dashArc(w: number, h: number, t: number, n = 14): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 0.55) / n;
    const P = (s: number): Pt => [s * w, h - Math.sin(s * Math.PI * 0.5) * h * 0.95 - s * s * h * 0.05];
    const p0 = P(a), p1 = P(b);
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * t / 2, ny = (dx / L) * t / 2;
    d += pp([[p0[0] + nx, p0[1] + ny], [p1[0] + nx, p1[1] + ny], [p1[0] - nx, p1[1] - ny], [p0[0] - nx, p0[1] - ny]]);
  }
  return d;
}
/** Bottle (cosmetic / drink) silhouette in w x h: [body, cap]. */
export function bottleD(w: number, h: number): [string, string] {
  const neckW = w * 0.36, neckH = h * 0.14, capH = h * 0.14;
  const body = pp([[w * 0.5 - neckW / 2, capH], [w * 0.5 + neckW / 2, capH], [w * 0.5 + neckW / 2, capH + neckH * 0.6], ...ellPts(w * 0.5, capH + neckH + w * 0.1, w * 0.5, w * 0.1, 0, 12, -Math.PI / 2 + 0.6, 0).slice(1), [w, h - w * 0.12], ...ellPts(w - w * 0.12, h - w * 0.12, w * 0.12, w * 0.12, 0, 8, 0, Math.PI / 2).slice(1), [w * 0.12, h], ...ellPts(w * 0.12, h - w * 0.12, w * 0.12, w * 0.12, 0, 8, Math.PI / 2, Math.PI).slice(1), [0, capH + neckH + w * 0.1], ...ellPts(w * 0.5, capH + neckH + w * 0.1, w * 0.5, w * 0.1, 0, 12, Math.PI, Math.PI * 1.5 - 0.6).slice(1), [w * 0.5 - neckW / 2, capH + neckH * 0.6]]);
  const cap = pp(rrect(w * 0.5 - neckW * 0.62, 0, neckW * 1.24, capH + 1, w * 0.05));
  return [body, cap];
}
/** Shopping bag in w x h: [bag, handle]. */
export function bagD(w: number, h: number): [string, string] {
  const bag = pp([[w * 0.06, h * 0.3], [w * 0.94, h * 0.3], [w, h], [0, h]]);
  const t = w * 0.06;
  const handle = pp([...ellPts(w / 2, h * 0.3, w * 0.24, h * 0.24, 0, 24, Math.PI, Math.PI * 2), ...ellPts(w / 2, h * 0.3, w * 0.24 - t, h * 0.24 - t, 0, 24, Math.PI, Math.PI * 2).reverse()]);
  return [bag, handle];
}
/** Gift box: [box, ribbon]. */
export function giftD(w: number, h: number): [string, string] {
  const box = pp(rrect(0, h * 0.3, w, h * 0.7, w * 0.03)) + pp(rrect(-w * 0.04, h * 0.18, w * 1.08, h * 0.16, w * 0.03));
  const rb = pp(rrect(w * 0.44, h * 0.18, w * 0.12, h * 0.82, 0)) + pp(ellPts(w * 0.36, h * 0.12, w * 0.14, h * 0.07, -0.4, 20)) + pp(ellPts(w * 0.64, h * 0.12, w * 0.14, h * 0.07, 0.4, 20));
  return [box, rb];
}
/** Rounded "tile" grid of n x m cells (cell w x h, gap g) — returns path. */
export function tiles(n: number, m: number, cw: number, ch: number, g: number, r: number): string {
  let d = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) d += pp(rrect(i * (cw + g), j * (ch + g), cw, ch, r));
  return d;
}
/** Concentric rings (n) in s x s. */
export function rings(s: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const R = s / 2 - (i * s) / (2 * n); if (R - t <= 0) break; d += pp(ellPts(s / 2, s / 2, R, R, 0, 64)) + hole(ellPts(s / 2, s / 2, R - t, R - t, 0, 64)); }
  return d;
}
/** Measuring ruler ticks (horizontal) in w x h. */
export function rulerD(w: number, h: number, n = 20): string {
  let d = pp([[0, 0], [w, 0], [w, h * 0.12], [0, h * 0.12]]);
  for (let i = 0; i <= n; i++) { const x = (i / n) * (w - 2) + 1, L = i % 5 === 0 ? h : h * 0.55; d += pp([[x - 0.8, 0], [x + 0.8, 0], [x + 0.8, L], [x - 0.8, L]]); }
  return d;
}
/** Quarter-circle corner shape (radius r) at top-right in r x r. */
export const quarter = (r: number) => pp([[0, 0], [r, 0], [r, r], ...ellPts(r, 0, r, r, 0, 24, Math.PI / 2, Math.PI).slice(1)]);
/** Squiggle underline (w x h). */
export function squiggle(w: number, h: number, t: number, waves = 4): string {
  const n = 48, top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= n; i++) { const x = (i / n) * w, y = h / 2 + Math.sin((i / n) * waves * Math.PI * 2) * (h / 2 - t / 2); top.push([x, y - t / 2]); bot.push([x, y + t / 2]); }
  return pp([...top, ...bot.reverse()]);
}
/** Grid lines (cols x rows) in w x h, thickness t. */
export function gridD(w: number, h: number, cols: number, rows: number, t: number): string {
  let d = '';
  for (let i = 0; i <= cols; i++) { const x = Math.min(w - t, (i / cols) * w); d += pp([[x, 0], [x + t, 0], [x + t, h], [x, h]]); }
  for (let j = 0; j <= rows; j++) { const y = Math.min(h - t, (j / rows) * h); d += pp([[0, y], [w, y], [w, y + t], [0, y + t]]); }
  return d;
}
/** Chevron arrows (n) pointing right in w x h. */
export function chevrons(w: number, h: number, n = 3, t = 0.3): string {
  let d = '';
  const cw = w / n;
  for (let i = 0; i < n; i++) { const x = i * cw; d += pp([[x, 0], [x + cw * t, 0], [x + cw * (t + 0.55), h / 2], [x + cw * t, h], [x, h], [x + cw * 0.55, h / 2]]); }
  return d;
}
