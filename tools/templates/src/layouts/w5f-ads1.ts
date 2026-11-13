/**
 * W5-F display ads I (300x250, 728x90, 160x600, 300x600, 970x250). Every layout draws each size from its own grid
 * (`zones()`), keeps type at legible sizes (never below the 14 px preset minimum) and animates loop-friendly
 * (staggered entrance, CTA pulse, fade-out at the end of the loop). `labels.still = '1'` gives the static variant.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  zones, adCopy, adCta, logo, fin, scrim, photoIn, fitBox, an, E, LP, ONE, T, F, hface, mix, alpha, on, isDark, pp, rrect, disc, ellPts, lab, parts,
  burst, slashes, sparkle, dots, phoneBody, browserDots, barsD, lineBand, areaD, archD, houseD, planeD, dashArc, ticket, starRow, arrowR, chevrons, rings, type Box, type Zones,
} from './w5f-kit.ts';

const look = (c: Ctx, bg: string, k: Copy, head?: ReturnType<typeof hface>, accent?: string) => ({
  ink: on(c.pal.ink, bg), muted: on(c.pal.muted, bg), accent: on(accent ?? c.pal.accent, bg, 4.6), head: head ?? hface(c, k),
});
const lightInk = (bg: string) => (isDark(bg) ? '#ffffff' : '#141414');

/* 1 ------------------------------------------------------------------ */
/** Photo split: product photo in its own column / band, solid copy panel, thin accent rule, price + pill CTA. */
export function f5AdSplit(c: Ctx, k: Copy) {
  const flip = lab(k, 'flip') === '1';
  const z = zones(c, 'side', flip, k);
  const { pal } = c;
  const bg = pal.surface;
  c.bg(bg);
  const a = z.art!;
  const ph = photoIn(c, a, k);
  an(ph, E('pan-right', 0, 900), LP('breathe', 6000));
  // accent rule on the seam
  const vertSeam = z.f === 'box' || z.f === 'lb' || z.f === 'bill';
  const rule = vertSeam
    ? c.rect(flip ? a.x + a.w - 1 : a.x - 2, 0, 4, z.H, pal.accent, 'Accent rule')
    : c.rect(0, a.y - 2, z.W, 4, pal.accent, 'Accent rule');
  an(rule, E('wipe', 200, 600));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  adCopy(c, z, k, look(c, bg, k), { price: true });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: (lab(k, 'cta') as 'pill') || 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 7500));
}

/* 2 ------------------------------------------------------------------ */
/** Spinning starburst with the discount, diagonal stripe field, bold copy. */
export function f5AdBurst(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg({ t: 'linear', angle: 135, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] });
  const a = z.art!;
  an(c.path(a.x, a.y, a.w, a.h, slashes(a.w, a.h, z.f === 'lb' ? 10 : 16, 0.2), alpha(pal.deco, 0.9), 'Stripes'), E('fade', 0, 600));
  const D = Math.min(a.w, a.h) * (z.f === 'lb' ? 0.94 : 0.84);
  const bx = a.x + (a.w - D) / 2, by = a.y + (a.h - D) / 2;
  const b = c.path(bx, by, D, D, burst(D, D, z.f === 'lb' ? 14 : 18, 0.84), pal.accent, 'Burst');
  an(b, E('pop', 250, 600), LP('spin', 16000));
  const ink = pal.onAccent;
  const big = T(c, k.off, bx + D * 0.14, 0, D * 0.72, D * 0.3, ink, { name: 'Discount', face: F.black(), align: 'center', lines: 1 });
  const labS = D * 0.12;
  const showLab = labS >= c.minFont && !!lab(k, 'offLabel');
  const sm = showLab ? T(c, lab(k, 'offLabel'), bx + D * 0.15, 0, D * 0.7, labS, ink, { name: 'Discount label', role: 'label', align: 'center', lines: 1 }) : null;
  const hh = big.h + (sm ? sm.h : 0);
  big.y = by + D / 2 - hh / 2;
  if (sm) sm.y = big.y + big.h;
  an([big, ...(sm ? [sm] : [])], E('stomp', 500, 500), ONE('pulse', 900));
  logo(c, k, z.brand, on(pal.ink, bg), pal.ink, { style: lab(k, 'mark') || 'square', onAccent: pal.bg });
  adCopy(c, z, k, { ...look(c, bg, k, hface(c, k, F.black())), hin: 'drop' }, {});
  adCta(c, z, k, pal.ink, on(pal.bg, pal.ink), { style: 'square' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 3 ------------------------------------------------------------------ */
/** Full-bleed photo with a deep scrim; light type sits on the dark side; brand on a chip. */
export function f5AdBleed(c: Ctx, k: Copy) {
  const z = zones(c, 'bleed', false, k);
  const { pal } = c;
  const dark = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.25);
  c.bg(dark);
  const ph = photoIn(c, z.art!, k);
  an(ph, E('fade', 0, 900), LP('breathe', 7000));
  const sideways = z.f === 'lb' || z.f === 'bill';
  const sb: Box = sideways ? { x: 0, y: 0, w: z.f === 'lb' ? z.W * 0.86 : z.W * 0.66, h: z.H } : { x: 0, y: z.f === 'box' ? z.H * 0.12 : z.H * 0.3, w: z.W, h: z.H * (z.f === 'box' ? 0.88 : 0.7) };
  scrim(c, sb, dark, sideways ? 90 : 0, 0.96, 0);
  if (z.f === 'lb') c.rect(0, 0, z.W * 0.6, z.H, alpha(dark, 0.55), 'Scrim solid');
  // brand chip
  const chipB = { ...z.brand };
  const lg = logo(c, k, chipB, '#ffffff', pal.accent, { style: lab(k, 'mark') || 'ring' });
  if (!sideways && lg.length) {
    const x0 = Math.min(...lg.map((o) => o.x)) - 8, y0 = Math.min(...lg.map((o) => o.y)) - 6, x1 = Math.max(...lg.map((o) => o.x + o.w)) + 10, y1 = Math.max(...lg.map((o) => o.y + o.h)) + 6;
    const chip = c.rect(x0, y0, x1 - x0, y1 - y0, alpha(dark, 0.92), 'Brand chip', { radius: (y1 - y0) / 2 });
    c.drop(chip); c.page.objects.splice(Math.min(...lg.map((q) => c.page.objects.indexOf(q))), 0, chip);
    an(chip, E('fade', 150, 500));
  }
  const L = { ink: '#ffffff', muted: mix('#ffffff', dark, 0.18), accent: on(pal.accent, dark, 7), head: hface(c, k), hin: 'wipe' };
  adCopy(c, z, k, L, { price: true });
  adCta(c, z, k, on(pal.accent, dark, 3.2), on(pal.onAccent, on(pal.accent, dark, 3.2)), { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 4 ------------------------------------------------------------------ */
/** Countdown tiles (labels.clock "02|14|36", labels.units) as the art, urgent copy, CTA. */
export function f5AdCountdown(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  if (z.f === 'box') {
    // full-width tile row between the headline and the CTA
    z.brand = { x: z.P, y: z.P, w: z.W - 2 * z.P, h: 22 };
    z.text = { x: z.P, y: 42, w: z.W - 2 * z.P, h: 64 };
    z.art = { x: 0, y: 110, w: z.W, h: 84 };
    z.cta = { ...z.cta, x: z.P, maxW: z.W - 2 * z.P };
    z.sz = { ...z.sz, head: 24 };
    z.lines = 2; z.anchor = 'top';
  }
  const { pal } = c;
  const bg = pal.dark ? pal.bg : pal.ink;
  c.bg({ t: 'radial', cx: 0.7, cy: 0.3, r: 1, stops: [{ o: 0, c: mix(bg, pal.accent, 0.18) }, { o: 1, c: bg }] });
  const a = z.art!;
  const vals = parts(lab(k, 'clock') || '02|14|36');
  const units = parts(lab(k, 'units') || 'Days|Hrs|Min');
  const n = vals.length;
  const pad = z.f === 'lb' ? 6 : z.f === 'sky' ? 10 : 14;
  const gap = z.f === 'lb' ? 5 : z.f === 'sky' ? 5 : 8;
  const vertical = z.f === 'sky';
  const tw = vertical ? Math.min(a.w - 2 * pad, 110) : (a.w - 2 * pad - gap * (n - 1)) / n;
  const th = vertical ? (a.h - 2 * pad - gap * (n - 1)) / n : Math.min(a.h - 2 * pad, tw * 1.25);
  const x0 = vertical ? a.x + (a.w - tw) / 2 : a.x + pad;
  const y0 = vertical ? a.y + pad : a.y + (a.h - th) / 2;
  const tileFill = mix(bg, '#ffffff', 0.1);
  const ink = '#ffffff';
  vals.forEach((v, i) => {
    const x = vertical ? x0 : x0 + i * (tw + gap), y = vertical ? y0 + i * (th + gap) : y0;
    const tile = c.rect(x, y, tw, th, tileFill, `Tile ${i + 1}`, { radius: Math.min(tw, th) * 0.14, stroke: { c: alpha(pal.accent, 0.8), w: 1.5 } });
    const showU = c.minFont <= Math.min(th * 0.24, tw * 0.3);
    const numS = Math.min(th * (showU ? 0.5 : 0.62), tw * 0.5);
    const nt = T(c, v, x, 0, tw, numS, ink, { name: `Number ${i + 1}`, face: F.jet(800), align: 'center', lines: 1, minSize: Math.min(c.minFont, numS) });
    const ut = showU && units[i] ? T(c, units[i], x, 0, tw, c.minFont, on(pal.accent, tileFill, 4.6), { name: `Unit ${i + 1}`, role: 'label', align: 'center', lines: 1 }) : null;
    const hh = nt.h + (ut ? ut.h : 0);
    nt.y = y + (th - hh) / 2;
    if (ut) ut.y = nt.y + nt.h;
    an([tile, nt, ...(ut ? [ut] : [])], E('drop', 200 + i * 160, 550));
  });
  logo(c, k, z.brand, '#ffffff', pal.accent, { style: lab(k, 'mark') || 'spark' });
  adCopy(c, z, k, { ink, muted: mix('#ffffff', bg, 0.2), accent: on(pal.accent, bg, 4.6), head: hface(c, k), hin: 'rise' }, {});
  adCta(c, z, k, on(pal.accent, bg, 3.2), on(pal.onAccent, on(pal.accent, bg, 3.2)), { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 9000));
}

/* 5 ------------------------------------------------------------------ */
/** Type-led: huge condensed headline in colour blocks, sparkle field, square CTA. No photo. */
export function f5AdType(c: Ctx, k: Copy) {
  const z = zones(c, 'type', false, k);
  const { pal } = c;
  const bg = pal.accent;
  c.bg(bg);
  const ink = pal.onAccent;
  // blocks
  const blk = mix(bg, pal.dark ? '#ffffff' : '#000000', 0.12);
  const deco: Obj[] = [];
  if (z.f === 'lb') deco.push(c.rect(z.W * 0.68, 0, z.W * 0.32, z.H, blk, 'Colour block', { mask: { d: 'M0.18 0H1V1H0Z' } as never }));
  else if (z.f === 'bill') deco.push(c.rect(z.W * 0.62, 0, z.W * 0.38, z.H, blk, 'Colour block', { mask: { d: 'M0.2 0H1V1H0Z' } as never }));
  else deco.push(c.rect(0, z.H * (z.f === 'box' ? 0.72 : 0.78), z.W, z.H * 0.3, blk, 'Colour block'));
  an(deco, E('wipe', 0, 700));
  const sp = c.path(z.W * 0.55, 0, z.W * 0.45, z.H * (z.f === 'lb' ? 1 : 0.4), dotsField(c, z.W * 0.45, z.H * (z.f === 'lb' ? 1 : 0.4)), alpha(ink, 0.22), 'Sparkles');
  an(sp, E('fade', 300, 700), LP('breathe', 4000));
  logo(c, k, z.brand, ink, ink, { style: lab(k, 'mark') || 'square', onAccent: bg });
  const head = hface(c, k, F.anton());
  adCopy(c, z, k, { ink, muted: mix(ink, bg, 0.12), accent: on(pal.accent2, bg, 3.2) === pal.accent2 ? pal.accent2 : ink, head, hin: 'stomp' }, { headScale: z.f === 'lb' ? 1.08 : z.f === 'box' ? 1.25 : z.f === 'sky' ? 1.45 : 1.3, lines: z.f === 'sky' ? 7 : undefined, price: true, priceFace: F.black() });
  adCta(c, z, k, ink, bg, { style: 'square' });
  fin(c, k, Number(lab(k, 'ms') || 7000));
}
function dotsField(c: Ctx, w: number, h: number) {
  let d = '';
  const r = c.r;
  for (let i = 0; i < 9; i++) {
    const s = 6 + r() * 12, x = r() * (w - s), y = r() * (h - s);
    d += sparkle(s).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + x) * 10) / 10} ${Math.round((Number(b) + y) * 10) / 10}`);
  }
  return d;
}

/* 6 ------------------------------------------------------------------ */
/** Coupon ticket with the discount and code (labels.code), notches, dashed perforation. */
export function f5AdCoupon(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  an(c.path(0, 0, z.W, z.H, dots(z.W, z.H, Math.round(z.W / 18), Math.round(z.H / 18), 1.2), alpha(pal.deco, 0.9), 'Dot grid'), E('fade', 0, 500));
  const a = z.art!;
  const tb = fitBox(a, z.f === 'lb' ? 2.1 : z.f === 'sky' ? 0.62 : 1.45, z.f === 'lb' ? 0.84 : 0.86);
  const nr = Math.min(tb.w, tb.h) * 0.09;
  const tk = c.path(tb.x, tb.y, tb.w, tb.h, ticket(tb.w, tb.h, Math.min(tb.w, tb.h) * 0.08, nr, 0.62), pal.accent, 'Coupon', { shadow: { c: alpha('#000000', 0.18), x: 0, y: 3, blur: 8 } });
  const perfY = tb.y + tb.h * 0.62;
  const perf = c.path(tb.x + nr * 1.4, perfY - 1, tb.w - nr * 2.8, 2, dashes(tb.w - nr * 2.8, 2, 14), alpha(pal.onAccent, 0.6), 'Perforation');
  const ink = pal.onAccent;
  const offT = T(c, k.off, tb.x + 6, 0, tb.w - 12, Math.min(tb.h * 0.62 * 0.6, tb.w * 0.3), ink, { name: 'Discount', face: F.black(), align: 'center', lines: 1, maxH: tb.h * 0.5 });
  offT.y = tb.y + (tb.h * 0.62 - offT.h) / 2;
  const code = lab(k, 'code');
  const cs = Math.max(c.minFont, Math.min(tb.h * 0.38 * 0.5, tb.w * 0.11));
  const codeT = code ? T(c, code, tb.x + 6, 0, tb.w - 12, cs, ink, { name: 'Code', face: F.mono(700), align: 'center', lines: 1, ls: 0.08 }) : null;
  if (codeT) codeT.y = perfY + (tb.h * 0.38 - codeT.h) / 2;
  an([tk, perf], E('tumble', 200, 700));
  an(offT, E('pop', 600, 500));
  if (codeT) an(codeT, E('typewriter', 900, 700));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  adCopy(c, z, k, look(c, bg, k), {});
  adCta(c, z, k, pal.ink, on(pal.bg, pal.ink), { style: 'arrow' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}
function dashes(w: number, h: number, n: number) {
  let d = '';
  const s = w / n;
  for (let i = 0; i < n; i++) d += pp([[i * s, 0], [i * s + s * 0.55, 0], [i * s + s * 0.55, h], [i * s, h]]);
  return d;
}

/* 7 ------------------------------------------------------------------ */
/** App install: drawn phone with a mini app screen (cards + chart), star rating, CTA. */
export function f5AdApp(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] });
  const a = z.art!;
  // glow disc behind the phone
  const gd = Math.min(a.w, a.h) * 0.9;
  an(c.ellipse(a.x + (a.w - gd) / 2, a.y + (a.h - gd) / 2, gd, gd, alpha(pal.accent2, 0.35), 'Glow'), E('pop', 0, 600), LP('breathe', 3600));
  const pb = fitBox(a, 0.5, z.f === 'lb' ? 0.92 : 0.84);
  if (z.f === 'lb') { pb.y = 8; pb.h = z.H; pb.w = pb.h * 0.5; pb.x = a.x + (a.w - pb.w) / 2; }
  const scr = mix(pal.surface, '#ffffff', pal.dark ? 0 : 0.5);
  const objs: Obj[] = [];
  const bez = pb.w * 0.06;
  objs.push(c.rect(pb.x + bez, pb.y + bez * 1.6, pb.w - 2 * bez, pb.h - bez * 3.2, scr, 'Phone screen', { radius: pb.w * 0.1 }));
  const sx = pb.x + bez * 2.2, sw = pb.w - bez * 4.4;
  let sy = pb.y + bez * 3.2;
  const unit = (pb.h - bez * 6) / 10;
  objs.push(c.rect(sx, sy, sw * 0.5, unit * 0.5, alpha(pal.ink, 0.5), 'Screen title', { radius: unit * 0.25 }));
  sy += unit * 0.9;
  objs.push(c.rect(sx, sy, sw, unit * 3.2, pal.accent, 'Screen card', { radius: unit * 0.4 }));
  objs.push(c.path(sx + sw * 0.08, sy + unit * 0.9, sw * 0.84, unit * 2, lineBand(sw * 0.84, unit * 2, [0.2, 0.35, 0.3, 0.55, 0.5, 0.8, 0.95], Math.max(1.5, unit * 0.18)), pal.onAccent, 'Screen chart'));
  sy += unit * 3.6;
  for (let i = 0; i < 3; i++) {
    objs.push(c.rect(sx, sy, sw, unit * 1.3, alpha(pal.ink, 0.08), `Screen row ${i + 1}`, { radius: unit * 0.3 }));
    objs.push(c.ellipse(sx + unit * 0.25, sy + unit * 0.25, unit * 0.8, unit * 0.8, i === 0 ? pal.accent2 : alpha(pal.accent, 0.6), `Screen dot ${i + 1}`));
    sy += unit * 1.6;
  }
  objs.push(c.path(pb.x, pb.y, pb.w, pb.h, phoneBody(pb.w, pb.h), pal.dark ? '#e5e7eb' : '#1f2937', 'Phone body', { shadow: { c: alpha('#000000', 0.25), x: 0, y: 4, blur: 12 } }));
  an(objs, E('rise', 200, 800));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'square', onAccent: pal.onAccent });
  const rating = lab(k, 'rating');
  const L = look(c, bg, k);
  const extra = rating && z.f !== 'lb'
    ? [(kk: number) => {
        const s = Math.max(10, z.sz.kick * kk);
        const st = c.path(z.text.x, 0, s * 5 + s * 0.2 * 4, s, starRow(5, s, s * 0.2), pal.dark ? pal.accent : on(pal.accent2, bg, 2) , 'Stars');
        const rt = T(c, rating, z.text.x + s * 6.2, 0, Math.max(60, z.text.w - s * 6.2), c.minFont, L.muted, { name: 'Rating', lines: 2 });
        rt.y = st.y + (s - rt.h) / 2;
        if (z.f === 'sky') { rt.x = z.text.x; rt.y = s + 4; }
        an([st, rt], E('fade', 1100, 500));
        return [st, rt];
      }]
    : [];
  adCopy(c, z, k, L, { extra });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 8 ------------------------------------------------------------------ */
/** SaaS: browser window with a bar chart + floating stat chip, clean copy, trial CTA. */
export function f5AdSaas(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const a = z.art!;
  an(c.path(a.x, a.y, a.w, a.h, gridLines(a.w, a.h, z.f === 'lb' ? 12 : 22), alpha(pal.deco, 0.8), 'Grid'), E('fade', 0, 500));
  const wb = fitBox(a, z.f === 'sky' ? 0.95 : z.f === 'lb' ? 2.2 : 1.35, z.f === 'lb' ? 0.8 : 0.82);
  const bar = Math.max(8, wb.h * 0.11);
  const objs: Obj[] = [];
  objs.push(c.rect(wb.x, wb.y, wb.w, wb.h, pal.surface, 'Window', { radius: Math.max(4, wb.h * 0.05), shadow: { c: alpha('#000000', 0.16), x: 0, y: 4, blur: 14 }, stroke: { c: alpha(pal.ink, 0.12), w: 1 } }));
  objs.push(c.path(wb.x + 4, wb.y, bar * 2.2, bar, browserDots(bar), alpha(pal.ink, 0.35), 'Window dots'));
  objs.push(c.rect(wb.x, wb.y + bar, wb.w, 1, alpha(pal.ink, 0.1), 'Window bar line'));
  const ch = { x: wb.x + wb.w * 0.08, y: wb.y + bar + wb.h * 0.12, w: wb.w * 0.84, h: wb.h - bar - wb.h * 0.2 };
  objs.push(c.path(ch.x, ch.y, ch.w, ch.h, barsD(ch.w, ch.h, [0.3, 0.45, 0.4, 0.6, 0.72, 0.95], 0.4), alpha(pal.accent, 0.85), 'Bars'));
  an(objs, E('rise', 150, 700));
  const stat = lab(k, 'stat');
  if (stat) {
    const s = Math.max(c.minFont, Math.min(wb.h * 0.2, 26));
    const t = T(c, stat, 0, 0, wb.w, s, pal.onAccent, { name: 'Stat', face: F.black(), lines: 1 });
    c.hug(t, 2);
    const px = s * 0.5, py = s * 0.3;
    const cx = Math.min(wb.x + wb.w - t.w - px * 2 + px, z.W - t.w - 2 * px - 4);
    const cy = Math.max(2, wb.y - (t.h + 2 * py) * 0.45);
    const chip = c.rect(cx, cy, t.w + 2 * px, t.h + 2 * py, pal.accent, 'Stat chip', { radius: (t.h + 2 * py) / 2 });
    t.x = cx + px; t.y = cy + py; c.front(t);
    an([chip, t], E('pop', 900, 500), LP('hop', 2400));
  }
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'ring' });
  adCopy(c, z, k, look(c, bg, k), {});
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'square' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}
function gridLines(w: number, h: number, step: number) {
  let d = '';
  for (let x = step; x < w; x += step) d += pp([[x, 0], [x + 1, 0], [x + 1, h], [x, h]]);
  for (let y = step; y < h; y += step) d += pp([[0, y], [w, y], [w, y + 1], [0, y + 1]]);
  return d;
}

/* 9 ------------------------------------------------------------------ */
/** Real estate: arched photo, price, bed/bath/area facts row (labels.facts "3 bd|2 ba|1,850 sq ft"). */
export function f5AdHome(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.surface;
  c.bg(bg);
  const a = z.art!;
  const pane = c.rect(a.x, a.y, a.w, a.h, pal.deco, 'Art panel');
  an(pane, E('fade', 0, 400));
  const ab = z.f === 'lb' ? { x: a.x + 14, y: 8, w: a.w - 28, h: z.H - 8 } : fitBox(a, z.f === 'sky' ? 0.7 : 0.78, 0.84);
  if (z.f !== 'lb') ab.y = a.y + a.h - ab.h - (a.h - ab.h) * 0.3;
  const ph = photoIn(c, ab, k, { shape: 'arch', hint: lab(k, 'photo') || 'homes' });
  an(ph, E('rise', 150, 800));
  const L = look(c, bg, k);
  const facts = parts(lab(k, 'facts'));
  const icons = ['lucide:bed-double', 'lucide:bath', 'lucide:ruler'];
  const extra = facts.length && (z.f === 'half' || z.f === 'bill' || z.f === 'sky')
    ? [(kk: number) => {
        const s = c.minFont;
        const out: Obj[] = [];
        let x = z.text.x, y = 0;
        facts.forEach((f, i) => {
          const ic = c.icon(icons[i % 3]!, x, y + 1, s * 1.1, L.accent, `Fact icon ${i + 1}`);
          const t = T(c, f, x + s * 1.5, y, 140, s, L.ink, { name: `Fact ${i + 1}`, lines: 1 });
          c.hug(t, 1);
          out.push(ic, t);
          if (z.f === 'sky') y += s * 1.6; else x = t.x + t.w + s * 1.1;
        });
        void kk;
        an(out, E('fade', 1100, 500));
        return out;
      }]
    : [];
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'leaf', onAccent: pal.onAccent });
  adCopy(c, z, k, L, { price: true, extra });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'outline' === lab(k, 'cta') ? 'outline' : 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 10 ----------------------------------------------------------------- */
/** Travel: photo with a dashed flight arc and paper plane flying in, "from $" price. */
export function f5AdTravel(c: Ctx, k: Copy) {
  const z = zones(c, lab(k, 'v') === 'top' ? 'top' : 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const a = z.art!;
  const ph = photoIn(c, a, k, { hint: lab(k, 'photo') || 'travel' });
  an(ph, E('fade', 0, 800), LP('breathe', 8000));
  const arcB = { x: a.x + a.w * 0.1, y: a.y + a.h * 0.18, w: a.w * 0.75, h: a.h * 0.55 };
  const t = Math.max(1.6, Math.min(a.w, a.h) * 0.012);
  const arc = c.path(arcB.x, arcB.y, arcB.w, arcB.h, dashArc(arcB.w, arcB.h, t * 1.6, 14), alpha('#ffffff', 0.9), 'Flight path');
  an(arc, E('wipe', 400, 900));
  const ps = Math.max(16, Math.min(a.w, a.h) * 0.16);
  const pl = c.path(arcB.x + arcB.w - ps * 0.4, arcB.y - ps * 0.5, ps, ps * 0.8, planeD(ps, ps * 0.8), '#ffffff', 'Paper plane', { shadow: { c: alpha('#000000', 0.25), x: 0, y: 2, blur: 4 } });
  an(pl, E('pan', 900, 700), LP('hop', 2600));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  adCopy(c, z, k, look(c, bg, k), { price: true });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'arrow' });
  fin(c, k, Number(lab(k, 'ms') || 8500));
}

void ellPts; void disc; void rrect; void archD; void houseD; void areaD; void arrowR; void chevrons; void rings; void ONE;

