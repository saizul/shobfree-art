/**
 * W5-F display ads II (five sizes). Same grid + motion rules as w5f-ads1; adds multi-frame banners
 * (f5AdSequence: hook -> product -> offer, f5AdDuo: two products) that loop through their pages.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  zones, adCopy, adCta, logo, fin, timing, scrim, photoIn, fitBox, an, E, LP, T, F, hface, mix, alpha, on, isDark, pp, ellPts, lab, parts,
  slashes, sparkle, areaD, lineBand, arcD, archD, heartD, starRow, rings, dots, blob, type Box, type Zones,
} from './w5f-kit.ts';

const look = (c: Ctx, bg: string, k: Copy, head?: ReturnType<typeof hface>, accent?: string) => ({
  ink: on(c.pal.ink, bg), muted: on(c.pal.muted, bg), accent: on(accent ?? c.pal.accent, bg, 4.6), head: head ?? hface(c, k),
});

/* 11 ----------------------------------------------------------------- */
/** Food delivery: dish in a round "plate" frame on a colour panel, delivery chip (labels.chip). */
export function f5AdFood(c: Ctx, k: Copy) {
  const z = zones(c, 'top', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const a = z.art!;
  const panel = c.rect(a.x, a.y, a.w, a.h, pal.accent, 'Art panel');
  an(panel, E('wipe', 0, 600));
  an(c.path(a.x, a.y, a.w, a.h, dots(a.w, a.h, Math.max(4, Math.round(a.w / 22)), Math.max(3, Math.round(a.h / 22)), 1.3), alpha(pal.onAccent, 0.25), 'Panel dots'), E('fade', 100, 500));
  const D = Math.min(a.w, a.h) * (z.f === 'lb' ? 0.86 : 0.8);
  const px = a.x + (a.w - D) / 2, py = a.y + (a.h - D) / 2;
  const rim = c.ellipse(px - D * 0.05, py - D * 0.05, D * 1.1, D * 1.1, '#ffffff', 'Plate rim', { shadow: { c: alpha('#000000', 0.22), x: 0, y: 3, blur: 10 } });
  const ph = photoIn(c, { x: px, y: py, w: D, h: D }, k, { shape: 'circle', hint: lab(k, 'photo') || 'food' });
  an([rim, ph], E('tumble', 250, 800), LP('spin', 30000));
  const chipTxt = lab(k, 'chip');
  if (chipTxt && z.f !== 'lb') {
    const s = c.minFont;
    const t = T(c, chipTxt, 0, 0, a.w * 0.9, s, pal.ink, { name: 'Chip text', role: 'label', lines: 1 });
    c.hug(t, 2);
    const ic = s * 1.2, padX = s * 0.6, padY = s * 0.4;
    const w = ic + s * 0.4 + t.w + 2 * padX, h = t.h + 2 * padY;
    const cx = Math.min(a.x + a.w - w - 6, px + D * 0.55), cy = Math.min(a.y + a.h - h - 6, py + D * 0.82);
    const chip = c.rect(cx, cy, w, h, pal.surface, 'Chip', { radius: h / 2, shadow: { c: alpha('#000000', 0.18), x: 0, y: 2, blur: 6 } });
    const icon = c.icon(lab(k, 'chipIcon') || 'lucide:truck', cx + padX, cy + (h - ic) / 2, ic, on(pal.accent, pal.surface, 3), 'Chip icon');
    t.x = cx + padX + ic + s * 0.4; t.y = cy + padY; c.front(t);
    an([chip, icon, t], E('pop', 1000, 500), LP('hop', 2800));
  }
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  adCopy(c, z, k, look(c, bg, k), { price: true });
  adCta(c, z, k, pal.ink, on(pal.bg, pal.ink), { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 12 ----------------------------------------------------------------- */
/** Event: tear-off date card (labels.month, labels.day, labels.time), venue in the subheading, ticket CTA. */
export function f5AdEvent(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.dark ? pal.bg : pal.surface;
  c.bg(bg);
  const a = z.art!;
  const S = Math.min(a.w, a.h) * 1.05;
  an(c.path(a.x + (a.w - S) / 2, a.y + (a.h - S) / 2, S, S, rings(S, 6, Math.max(2, S * 0.018)), alpha(pal.accent2, 0.3), 'Rings'), E('fade', 0, 600), LP('spin', 40000));
  const cb = fitBox(a, z.f === 'lb' ? 1.5 : 0.82, z.f === 'lb' ? 0.84 : 0.72);
  const head = Math.max(c.minFont + 8, cb.h * 0.24);
  const card = c.rect(cb.x, cb.y, cb.w, cb.h, '#ffffff', 'Date card', { radius: cb.w * 0.08, shadow: { c: alpha('#000000', 0.22), x: 0, y: 4, blur: 12 } });
  const top = c.rect(cb.x, cb.y, cb.w, head, pal.accent, 'Date card top', { radius: cb.w * 0.08 });
  const topFix = c.rect(cb.x, cb.y + head * 0.5, cb.w, head * 0.5, pal.accent, 'Date card top edge');
  const mon = T(c, lab(k, 'month') || 'JUN', cb.x, 0, cb.w, Math.max(c.minFont, head * 0.5), pal.onAccent, { name: 'Month', role: 'label', align: 'center', lines: 1 });
  mon.y = cb.y + (head - mon.h) / 2;
  const rest = cb.h - head;
  const tm = lab(k, 'time');
  const showT = !!tm && rest * 0.2 >= c.minFont;
  const day = T(c, lab(k, 'day') || '14', cb.x, 0, cb.w, rest * (showT ? 0.5 : 0.66), '#141414', { name: 'Day', face: F.black(), align: 'center', lines: 1 });
  const tt = showT ? T(c, tm, cb.x + 4, 0, cb.w - 8, c.minFont, on(pal.accent, '#ffffff', 4.6), { name: 'Time', role: 'label', align: 'center', lines: 1 }) : null;
  const hh = day.h + (tt ? tt.h : 0);
  day.y = cb.y + head + (rest - hh) / 2;
  if (tt) tt.y = day.y + day.h;
  an([card, top, topFix, mon, day, ...(tt ? [tt] : [])], E('drop', 200, 700), LP('wobble', 3200));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'spark' });
  adCopy(c, z, k, { ...look(c, bg, k), hin: 'pan' }, {});
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'square' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 13 ----------------------------------------------------------------- */
/** Finance: big rate (labels.rate + labels.rateLabel) over an area chart; small terms line (k.note). */
export function f5AdRate(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] });
  const a = z.art!;
  const ch = { x: a.x, y: a.y + a.h * 0.45, w: a.w, h: a.h * 0.55 };
  const vals = [0.15, 0.22, 0.2, 0.34, 0.38, 0.5, 0.58, 0.72];
  an(c.path(ch.x, ch.y, ch.w, ch.h, areaD(ch.w, ch.h, vals), alpha(pal.accent, 0.22), 'Chart area'), E('rise', 100, 700));
  an(c.path(ch.x, ch.y, ch.w, ch.h, lineBand(ch.w, ch.h, vals.map((v) => v + 0.02), Math.max(2, a.h * 0.018)), pal.accent, 'Chart line'), E('wipe', 300, 900));
  const rate = lab(k, 'rate') || '4.5%';
  const rs = Math.min(a.h * (z.f === 'lb' ? 0.5 : 0.3), a.w * (z.f === 'sky' ? 0.3 : 0.24));
  const rt = T(c, rate, a.x + 8, 0, a.w - 16, rs, on(pal.ink, bg), { name: 'Rate', face: F.black(), align: 'center', lines: 1 });
  const rl = lab(k, 'rateLabel');
  const lt = rl && rs * 0.32 >= c.minFont ? T(c, rl, a.x + 8, 0, a.w - 16, rs * 0.32, on(pal.accent, bg, 4.6), { name: 'Rate label', role: 'label', align: 'center', lines: 1 }) : null;
  const hh = rt.h + (lt ? lt.h : 0);
  rt.y = z.f === 'lb' ? (z.H - hh) / 2 : Math.max(a.y + 10, a.y + a.h * 0.42 - hh);
  if (lt) lt.y = rt.y + rt.h;
  an([rt, ...(lt ? [lt] : [])], E('stomp', 600, 500), LP('breathe', 3000));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'square', onAccent: pal.onAccent });
  const L = look(c, bg, k);
  const extra = k.note && (z.f === 'half' || z.f === 'bill' || z.f === 'sky')
    ? [(kk: number) => { void kk; const t = T(c, k.note, z.text.x, 0, z.text.w, c.minFont, L.muted, { name: 'Terms', lines: 2, italic: true }); an(t, E('fade', 1200, 400)); return [t]; }]
    : [];
  adCopy(c, z, k, L, { extra });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 14 ----------------------------------------------------------------- */
/** Course / education: progress ring with a number inside (labels.ring + labels.ringLabel), floating icons. */
export function f5AdCourse(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.surface;
  c.bg(bg);
  const a = z.art!;
  an(c.rect(a.x, a.y, a.w, a.h, pal.deco, 'Art panel'), E('fade', 0, 400));
  const D = Math.min(a.w, a.h) * (z.f === 'lb' ? 0.84 : 0.66);
  const x = a.x + (a.w - D) / 2, y = a.y + (a.h - D) / 2;
  const t = Math.max(4, D * 0.1);
  an(c.path(x, y, D, D, arcD(D, t, 0.999), alpha(pal.ink, 0.1), 'Ring track'), E('fade', 100, 400));
  an(c.path(x, y, D, D, arcD(D, t, Number(lab(k, 'pct') || 0.72)), pal.accent, 'Ring progress'), E('wipe', 300, 900));
  const ns = D * 0.34;
  const nt = T(c, lab(k, 'ring') || '12', x + t, 0, D - 2 * t, ns, on(pal.ink, pal.deco), { name: 'Ring number', face: F.black(), align: 'center', lines: 1 });
  const rl = lab(k, 'ringLabel');
  const lt = rl && D * 0.12 >= c.minFont ? T(c, rl, x + t * 1.4, 0, D - 2.8 * t, D * 0.12, on(pal.muted, pal.deco), { name: 'Ring label', role: 'label', align: 'center', lines: 1 }) : null;
  const hh = nt.h + (lt ? lt.h : 0);
  nt.y = y + (D - hh) / 2;
  if (lt) lt.y = nt.y + nt.h;
  an([nt, ...(lt ? [lt] : [])], E('pop', 700, 500));
  if (z.f !== 'lb') {
    const icons = parts(lab(k, 'icons') || 'lucide:book-open|lucide:graduation-cap|lucide:lightbulb');
    const s = Math.max(16, D * 0.2);
    const spots: [number, number][] = [[x - s * 0.3, y - s * 0.1], [x + D - s * 0.6, y + D * 0.08 - s], [x + D - s * 0.2, y + D - s * 0.6]];
    icons.slice(0, 3).forEach((ic, i) => {
      const [sx, sy] = spots[i]!;
      const cx = Math.max(a.x + 2, Math.min(a.x + a.w - s * 1.5 - 2, sx)), cy = Math.max(a.y + 2, Math.min(a.y + a.h - s * 1.5 - 2, sy));
      const bub = c.ellipse(cx, cy, s * 1.5, s * 1.5, '#ffffff', `Icon bubble ${i + 1}`, { shadow: { c: alpha('#000000', 0.15), x: 0, y: 2, blur: 6 } });
      const icn = c.icon(ic, cx + s * 0.25, cy + s * 0.25, s, pal.accent, `Icon ${i + 1}`);
      an([bub, icn], E('pop', 900 + i * 150, 450), LP('hop', 2600 + i * 400));
    });
  }
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'ring' });
  adCopy(c, z, k, look(c, bg, k), { price: true });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'arrow' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 15 ----------------------------------------------------------------- */
/** Fitness energy: photo behind a slanted accent panel with speed stripes, condensed uppercase copy. */
export function f5AdEnergy(c: Ctx, k: Copy) {
  const z = zones(c, 'bleed', false, k);
  const { pal } = c;
  const panelCol = pal.dark ? pal.bg : pal.ink;
  c.bg(panelCol);
  const ph = photoIn(c, z.art!, k, { hint: lab(k, 'photo') || 'fitness' });
  an(ph, E('fade', 0, 700), LP('breathe', 5000));
  const sideways = z.f === 'lb' || z.f === 'bill';
  let pb: Box;
  let mask: string;
  if (sideways) { pb = { x: 0, y: 0, w: z.W * (z.f === 'lb' ? 0.8 : 0.62), h: z.H }; mask = 'M0 0H1L0.86 1H0Z'; }
  else { const top = z.f === 'box' ? z.H * 0.34 : z.H * 0.42; pb = { x: 0, y: top, w: z.W, h: z.H - top }; mask = 'M0 0.12L1 0V1H0Z'; }
  const panel = c.rect(pb.x, pb.y, pb.w, pb.h, alpha(panelCol, 0.96), 'Slanted panel', { mask: { d: mask } } as never);
  an(panel, E(sideways ? 'pan' : 'rise', 150, 600));
  const st = sideways ? { x: pb.x + pb.w * 0.84, y: 0, w: pb.w * 0.16, h: z.H } : { x: 0, y: pb.y - z.H * 0.03, w: z.W, h: z.H * 0.05 };
  const stripe = c.path(st.x, st.y, st.w, st.h, slashes(st.w, st.h, sideways ? 5 : 12, 0.35), pal.accent, 'Speed stripes');
  an(stripe, E('wipe', 400, 500));
  if (z.f !== 'lb' && !sideways) z.brand = { ...z.brand, y: pb.y + pb.h * 0.13 + 4 };
  if (!sideways) { z.text = { ...z.text, y: z.brand.y + z.brand.h + 8, h: z.cta.y - (z.brand.y + z.brand.h + 8) - 10 }; z.anchor = 'middle'; }
  logo(c, k, z.brand, '#ffffff', pal.accent, { style: lab(k, 'mark') || 'square', onAccent: on('#ffffff', pal.accent) });
  const acc = on(pal.accent, panelCol, 4.6);
  adCopy(c, z, k, { ink: '#ffffff', muted: mix('#ffffff', panelCol, 0.2), accent: acc, head: hface(c, k, F.anton()), upper: true, hin: 'stomp' }, { price: true });
  adCta(c, z, k, acc, on(pal.onAccent, acc), { style: 'square' });
  fin(c, k, Number(lab(k, 'ms') || 7000));
}

/* 16 ----------------------------------------------------------------- */
/** Beauty: arched photo with an offset outline arch, soft blob, italic serif headline, outline CTA. */
export function f5AdBeauty(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const a = z.art!;
  const bb = fitBox(a, 1, 0.95);
  an(c.path(bb.x, bb.y, bb.w, bb.h, blob(bb.w, bb.h, c.r, 7, 0.16), pal.deco, 'Soft blob'), E('pop', 0, 700), LP('breathe', 4200));
  const ab = z.f === 'lb' ? { x: a.x + a.w * 0.25, y: 10, w: a.w * 0.5, h: z.H - 10 } : fitBox(a, 0.72, 0.8);
  const off = Math.max(4, ab.w * 0.06);
  const outline = c.path(ab.x + off, ab.y - off, ab.w, ab.h, archD(ab.w, ab.h), { t: 'none' } as never, 'Arch outline', { stroke: { c: pal.accent, w: Math.max(1.5, ab.w * 0.012) } });
  an(outline, E('fade', 200, 600));
  const ph = photoIn(c, ab, k, { shape: 'arch', hint: lab(k, 'photo') || 'beauty-03' });
  an(ph, E('rise', 300, 800));
  const sp = Math.max(10, ab.w * 0.14);
  an(c.path(ab.x - sp * 0.3, ab.y + ab.h * 0.15, sp, sp, sparkle(sp, 0.18), pal.accent, 'Sparkle'), E('pop', 900, 400), LP('spin', 6000));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'none' });
  adCopy(c, z, k, { ...look(c, bg, k, hface(c, k, F.serifI())), hin: 'fade' }, { price: true });
  adCta(c, z, k, on(pal.accent, bg, 3.2), pal.onAccent, { style: 'outline' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 17 ----------------------------------------------------------------- */
/**
 * Three-frame sequence: (1) hook question on colour, (2) photo + benefit (labels.mid), (3) offer (k.off or k.head2)
 * + CTA. Pages 3.4–4 s with push / slide transitions; loops through.
 */
export function f5AdSequence(c: Ctx, k: Copy) {
  const { pal } = c;
  const bgA = pal.accent, inkA = pal.onAccent;
  const ms = Number(lab(k, 'ms') || 3600);
  // frame 1 — hook
  c.bg(bgA);
  let z = zones(c, 'type', false, k);
  an(c.path(0, 0, z.W, z.H, slashes(z.W, z.H, z.f === 'lb' ? 30 : 18, 0.06), alpha(inkA, 0.1), 'Stripes'), E('fade', 0, 400));
  logo(c, k, z.brand, inkA, inkA, { style: lab(k, 'mark') || 'disc', onAccent: bgA });
  const hz = { ...z, text: z.f === 'lb' ? { ...z.text, w: z.W - z.text.x - 20 } : { ...z.text, h: z.H - z.text.y - z.P - 10 } } as Zones;
  adCopy(c, hz, k, { ink: inkA, muted: inkA, accent: on(pal.accent2, bgA, 3) === pal.accent2 ? pal.accent2 : inkA, head: hface(c, k, F.black()), hin: 'pop' }, { headScale: z.f === 'lb' ? 1 : 1.25, sub: false, kicker: true, anchor: 'middle', lines: z.f === 'sky' ? 7 : 3 });
  timing(c, ms);
  // frame 2 — product
  c.newPage('Frame 2', pal.dark ? pal.bg : pal.ink);
  z = zones(c, 'bleed', false, k);
  const dark = pal.dark ? pal.bg : pal.ink;
  an(photoIn(c, z.art!, k), E('fade', 0, 500), LP('breathe', 6000));
  const sideways = z.f === 'lb' || z.f === 'bill';
  scrim(c, sideways ? { x: 0, y: 0, w: z.W * (z.f === 'lb' ? 0.8 : 0.62), h: z.H } : { x: 0, y: z.H * 0.35, w: z.W, h: z.H * 0.65 }, dark, sideways ? 90 : 0, 0.97, 0);
  const mid: Copy = { kicker: lab(k, 'midKicker') || undefined, head: lab(k, 'mid') || k.sub, sub: undefined };
  const mz = { ...z, text: z.f === 'lb' ? { ...z.text, w: z.W * 0.62 - z.text.x } : z.f === 'bill' ? z.text : { ...z.text, y: z.H * 0.5, h: z.H * 0.5 - z.P } } as Zones;
  adCopy(c, mz, mid, { ink: '#ffffff', muted: '#ffffff', accent: on(pal.accent, dark, 4.6), head: hface(c, k), hin: 'rise' }, { delay: 300, sub: false, anchor: z.f === 'bill' || z.f === 'lb' ? 'middle' : 'bottom' });
  timing(c, ms, { type: lab(k, 'tr') || 'push', ms: 500 });
  // frame 3 — offer
  c.newPage('Frame 3', pal.surface);
  z = zones(c, 'type', false, k);
  const bg3 = pal.surface;
  an(c.rect(0, z.f === 'lb' || z.f === 'bill' ? 0 : z.H * 0.82, z.f === 'lb' || z.f === 'bill' ? 8 : z.W, z.f === 'lb' || z.f === 'bill' ? z.H : z.H * 0.18, pal.accent, 'Accent band'), E('wipe', 100, 500));
  logo(c, k, z.brand, on(pal.ink, bg3), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  const offer: Copy = { ...k, kicker: lab(k, 'offerKicker') || k.kicker, head: k.head2 ?? k.off ?? k.head, sub: z.sub ? k.sub : undefined };
  adCopy(c, z, offer, { ...look(c, bg3, k, hface(c, k, F.black())), hin: 'stomp' }, { headScale: 1.1, price: true });
  adCta(c, z, k, pal.dark ? pal.bg : pal.ink, pal.dark ? pal.ink : on(pal.surface, pal.ink), { style: 'pill', delay: 900 });
  fin(c, k, ms + 800, { type: lab(k, 'tr2') || 'slide', ms: 500 });
}

/* 18 ----------------------------------------------------------------- */
/** Two products, one page each (labels.nameA/priceA/photoA, nameB/priceB/photoB), slide between them. */
export function f5AdDuo(c: Ctx, k: Copy) {
  const { pal } = c;
  const ms = Number(lab(k, 'ms') || 4200);
  const one = (i: 0 | 1) => {
    const L = i ? 'B' : 'A';
    const kk: Copy = { ...k, head: lab(k, `name${L}`), price: lab(k, `price${L}`) || undefined, old: lab(k, `old${L}`) || undefined, labels: { ...k.labels, photo: lab(k, `photo${L}`) } };
    const bg = i ? pal.bg2 : pal.bg;
    if (i) c.newPage('Product 2', bg); else c.bg(bg);
    const z = zones(c, 'side', i === 1, kk);
    const a = z.art!;
    an(c.rect(a.x, a.y, a.w, a.h, pal.deco, 'Art panel'), E('fade', 0, 300));
    const pb = z.f === 'lb' ? { x: a.x + 10, y: 8, w: a.w - 20, h: z.H - 16 } : fitBox(a, 1, 0.82);
    an(photoIn(c, pb, kk, { radius: Math.min(pb.w, pb.h) * 0.08 }), E('pop', 150, 600));
    const tag = T(c, String(i + 1) + ' / 2', 0, 0, 60, c.minFont, on(pal.muted, pal.deco), { name: 'Counter', role: 'label', lines: 1 });
    c.hug(tag, 1);
    tag.x = a.x + a.w - tag.w - 8; tag.y = z.f === 'lb' ? z.H - tag.h - 4 : a.y + 8;
    if (z.f === 'lb') c.drop(tag); else an(tag, E('fade', 200, 300));
    logo(c, kk, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'square', onAccent: pal.onAccent });
    adCopy(c, z, kk, look(c, bg, kk), { price: true, delay: 200 });
    adCta(c, z, kk, pal.accent, pal.onAccent, { style: 'pill', delay: 800 });
  };
  one(0);
  timing(c, ms);
  one(1);
  fin(c, k, ms, { type: 'slide', ms: 500 });
}

/* 19 ----------------------------------------------------------------- */
/** Nonprofit: big beating heart, fundraising progress bar (labels.pct 0..1, labels.raised), donate CTA. */
export function f5AdDonate(c: Ctx, k: Copy) {
  const z = zones(c, 'side', lab(k, 'flip') === '1', k);
  const { pal } = c;
  const bg = pal.bg;
  c.bg(bg);
  const a = z.art!;
  const hb = fitBox(a, 1.1, z.f === 'lb' ? 0.8 : 0.62);
  an(c.path(a.x, a.y, a.w, a.h, dots(a.w, a.h, Math.max(4, Math.round(a.w / 20)), Math.max(3, Math.round(a.h / 20)), 1.4), alpha(pal.deco, 1), 'Dot field'), E('fade', 0, 500));
  const glow = c.ellipse(hb.x - hb.w * 0.1, hb.y - hb.h * 0.1, hb.w * 1.2, hb.h * 1.2, alpha(pal.accent2, 0.35), 'Heart glow');
  const heart = c.path(hb.x, hb.y, hb.w, hb.h, heartD(hb.w, hb.h), pal.accent, 'Heart');
  an(glow, E('pop', 100, 500), LP('breathe', 1800));
  an(heart, E('pop', 250, 600), LP('pulse', 1200));
  const pct = Math.max(0.05, Math.min(1, Number(lab(k, 'pct') || 0.7)));
  const raised = lab(k, 'raised');
  const L = look(c, bg, k);
  const barItem = (kk: number) => {
    void kk;
    const w = z.text.w, h = Math.max(8, c.minFont * 0.6);
    const track = c.rect(z.text.x, 0, w, h, alpha(pal.ink, 0.12), 'Progress track', { radius: h / 2 });
    const fill = c.rect(z.text.x, 0, w * pct, h, pal.accent, 'Progress fill', { radius: h / 2 });
    const out: Obj[] = [track, fill];
    if (raised) { const t = T(c, raised, z.text.x, h + 4, w, c.minFont, L.muted, { name: 'Raised', lines: 2 }); out.push(t); }
    an([track], E('fade', 1000, 300));
    an([fill], E('wipe', 1100, 800));
    if (out[2]) an(out[2], E('fade', 1300, 400));
    return out;
  };
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'leaf', onAccent: pal.onAccent });
  adCopy(c, z, k, L, { extra: z.f === 'lb' ? [] : [barItem] });
  adCta(c, z, k, pal.accent, pal.onAccent, { style: 'pill' });
  fin(c, k, Number(lab(k, 'ms') || 8000));
}

/* 20 ----------------------------------------------------------------- */
/** Review / social proof: big quote mark, stars, short quote as headline, reviewer line, CTA. */
export function f5AdReview(c: Ctx, k: Copy) {
  const z = zones(c, 'type', false, k);
  const { pal } = c;
  const bg = pal.surface;
  c.bg(bg);
  const qs = z.f === 'lb' ? 80 : z.f === 'bill' ? 230 : Math.min(z.W * 0.7, 180);
  const qm = T(c, '\u201C', z.f === 'lb' ? z.W * 0.55 : z.W - qs * 0.62 - 4, 0, qs * 0.62, qs, alpha(pal.accent, 0.16), { name: 'Quote mark', face: F.serif(), lines: 1 });
  if (qm.y + qm.h > z.H) qm.y = Math.max(0, z.H - qm.h);
  c.overlapOk.add(qm.id);
  an(qm, E('drop', 0, 600));
  if (z.f !== 'lb' && z.f !== 'bill') an(c.rect(0, z.H - 6, z.W, 6, pal.accent, 'Accent edge'), E('wipe', 100, 500));
  else an(c.rect(0, 0, 6, z.H, pal.accent, 'Accent edge'), E('wipe', 100, 500));
  logo(c, k, z.brand, on(pal.ink, bg), pal.accent, { style: lab(k, 'mark') || 'disc', onAccent: pal.onAccent });
  const L = look(c, bg, k, hface(c, k, F.serif()));
  const stars = (kk: number) => {
    const s = Math.max(12, (z.f === 'lb' ? 14 : z.f === 'bill' ? 22 : 18) * kk);
    const st = c.path(z.text.x, 0, s * 5 + s * 0.25 * 4, s, starRow(5, s, s * 0.25), on(pal.accent2, bg, 2.2), 'Stars');
    an(st, E('pop', 250, 500));
    return [st];
  };
  const rk: Copy = { ...k, head: k.quote ?? k.head, sub: k.author, kicker: undefined };
  adCopy(c, z, rk, { ...L, muted: L.muted, hin: 'fade' }, { pre: z.f === 'lb' ? [] : [stars], kicker: false, sub: z.f !== 'lb', price: false });
  adCta(c, z, k, pal.ink, on(pal.bg, pal.ink), { style: 'arrow' });
  fin(c, k, Number(lab(k, 'ms') || 7500));
}

void isDark; void pp; void ellPts; void archD;
