/**
 * W5-D video layouts (16:9): promos and photo slideshows (multi-page with transitions).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { polaroid, tape } from './w4m-kit.ts';
import {
  an, E, LP, done, scr, lab, on, T, col, cta, F, hface, mix, alpha, frame, grad, radial, dashRing, ringD, dots, sparkles, slashes, seal,
  parts, dk, inkOn, chevrons, laptop, pp, rrect, triField, plusField, waveTop, vc, starRow,
} from './w5d-kit.ts';

/* ============================== PROMOS ============================== */

/** Product promo: offset photo block on the left, feature rows with icons, price badge and CTA on the right. */
export function d5PromoProduct(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 6);
  c.bg(pal.bg);
  an(c.path(W * 0.5, 0, W * 0.5, H, dots(W * 0.5, H, 24, 13, 0.2 * u), alpha(pal.deco, 0.9), 'Dot field'), E('fade', 0));
  const pw = W * 0.42, ph = H - 2 * M - 4 * u, px = M + 2 * u, py = M + 2 * u;
  an(c.rect(M - 2 * u, M - 2 * u, pw, ph, pal.accent, 'Offset block', { radius: 2 * u }), E('pan', 0, 700));
  an(frame(c, px, py, pw, ph, 'rect', lab(k, 'photo') || undefined, { name: 'Product photo', radius: 2 * u }), E('rise', 250, 800));
  const x0 = px + pw + 7 * u, w = W - M - x0;
  const feats = (k.items ?? []).slice(0, 3), ics = k.icons ?? ['lucide:check', 'lucide:check', 'lucide:check'];
  const res = col(c, x0, w, M, H - M - 12 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 9.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1.2 },
    ...feats.map((f, i) => (kk: number) => {
      const s = 3.3 * u * Math.max(kk, 0.85);
      const d = c.circle(x0 + s * 0.8, 0 + s * 0.8, s * 0.8, alpha(pal.accent, 0.18), `Feature ${i + 1} disc`);
      const ic = c.icon(ics[i] ?? 'lucide:check', x0 + s * 0.35, s * 0.35, s * 0.9, on(pal.accent, pal.bg, 3), `Feature ${i + 1} icon`);
      const t = T(c, f, x0 + s * 2.3, 0, w - s * 2.3, s, pal.ink, { name: `Feature ${i + 1}`, lines: 1 });
      vc(t, s * 0.8);
      return [d, ic, t];
    }),
  ], { gap: 2.4 });
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Headline, E('rise', 650));
  feats.forEach((_, i) => an(res.all.filter((o) => o.name?.startsWith(`Feature ${i + 1}`)), E('pan-right', 1000 + i * 180, 600)));
  const by = H - M - 9 * u;
  let x = x0;
  if (k.price) {
    const pt = T(c, k.price, x0, by, w * 0.4, 7 * u, pal.ink, { name: 'Price', face: hface(c, k), lines: 1 });
    c.hug(pt, 2); vc(pt, by + 3.5 * u);
    an(pt, E('pop', 1600));
    x = pt.x + pt.w + 2 * u;
    if (k.old) {
      const ot = T(c, k.old, x, 0, w * 0.25, 3.2 * u, pal.muted, { name: 'Old price', lines: 1, extra: { strike: true } });
      c.hug(ot, 2); vc(ot, by + 3.5 * u);
      an(ot, E('fade', 1700));
      x = ot.x + ot.w + 3 * u;
    }
  }
  an(cta(c, k.cta, Math.max(x, x0), by + 3.5 * u - 3.4 * u, 3 * u, pal.ink, pal.bg, 'left'), E('pop', 1850), LP('pulse', 1800));
  if (k.off) {
    const D = 20 * u, bx = px + pw - D * 0.7, byy = py - D * 0.25;
    an(c.path(bx, byy, D, D, seal(D, 18, 0.86), pal.accent2, 'Badge'), E('stomp', 1300), LP('wobble', 2600));
    an(T(c, k.off, bx + D * 0.12, byy + D * 0.33, D * 0.76, 5 * u, on(pal.ink, pal.accent2), { name: 'Badge text', face: hface(c, k), lines: 1, align: 'center', maxH: D * 0.34 }), E('pop', 1450));
  }
  void r;
  done(c, 8000);
}

/** Sale promo: two rotated ticker bands cross the screen, giant discount figure, headline + CTA. */
export function d5PromoTicker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.5, 0.8));
  const word = lab(k, 'ticker', 'SALE');
  const line = Array.from({ length: 14 }, () => word).join('   •   ');
  const bands: [number, number, string, string][] = [[H * 0.12, -5, pal.accent, pal.onAccent], [H * 0.88, 4, pal.ink, pal.bg]];
  bands.forEach(([cy, rot, bg, fg], i) => {
    const bh = 9 * u, bw = W * 1.3;
    an(c.rect(-W * 0.15, cy - bh / 2, bw, bh, bg, `Ticker band ${i + 1}`, { rot }), E(i ? 'pan-right' : 'pan', i * 150, 800));
    const t = T(c, line, -W * 0.15, 0, bw, 4 * u, fg, { name: `Ticker text ${i + 1}`, face: F.bebas(), lines: 1, extra: { rot } });
    t.y = cy - t.h / 2;
    c.overlapOk.add(t.id);
    an(t, E(i ? 'pan' : 'pan-right', 250 + i * 150, 900));
  });
  const fig = T(c, k.off, M, 0, W * 0.5, 34 * u, pal.accent, { name: 'Discount', face: hface(c, k), lines: 1 });
  vc(fig, H / 2);
  an(fig, E('stomp', 600, 600), LP('pulse', 2200));
  const x0 = W * 0.56, w = W - M - x0;
  const res = col(c, x0, w, H * 0.22, H * 0.78, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 8.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.4 * u, color: pal.muted, name: 'Subheading', lines: 2, gap: 1.6 },
    (kk: number) => cta(c, k.cta, x0, 0, 3.2 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'left'),
  ], { gap: 2.6 });
  an(res.o.Kicker, E('fade', 900));
  an(res.o.Headline, E('rise', 1050));
  an(res.o.Subheading, E('fade', 1350));
  an(res.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1600), LP('pulse', 1600));
  done(c, 7000);
}

/** Event promo: tear-off calendar block, headline, detail rows with icons, CTA; arch photo on the right. */
export function d5PromoEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  c.bg(grad(140, pal.bg, pal.bg2));
  const aw = W * 0.32, ah = H - 2 * M + 4 * u, ax = W - M - aw, ay = M;
  an(c.path(ax - 4 * u, ay + 4 * u, aw, ah - 4 * u, pp([[0, aw / 2], ...Array.from({ length: 25 }, (_, i) => { const a = Math.PI + (i / 24) * Math.PI; return [aw / 2 + Math.cos(a) * aw / 2, aw / 2 + Math.sin(a) * aw / 2] as [number, number]; }), [aw, ah - 4 * u], [0, ah - 4 * u]]), pal.accent2, 'Arch shadow'), E('fade', 100));
  an(frame(c, ax, ay, aw, ah - 4 * u, 'arch', lab(k, 'photo') || undefined, { name: 'Photo frame' }), E('rise', 200, 800));
  const cw = 20 * u, ch = 22 * u;
  const cal = c.rect(M, M, cw, ch, pal.surface, 'Calendar', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.18), x: 0, y: 0.6 * u, blur: 2 * u } });
  const strip = c.rect(M, M, cw, 6 * u, pal.accent, 'Calendar strip', { radius: 1.6 * u });
  const mon = T(c, lab(k, 'month', 'JUN'), M, M + 0.8 * u, cw, 3 * u, pal.onAccent, { name: 'Month', role: 'label', lines: 1, align: 'center' });
  const day = T(c, lab(k, 'day', '14'), M, 0, cw, 11 * u, on(pal.ink, pal.surface), { name: 'Day', face: hface(c, k), lines: 1, align: 'center' });
  vc(day, M + 6 * u + (ch - 6 * u) / 2);
  an([cal, strip, mon, day], E('drop', 400, 700));
  const tw = ax - M - 10 * u;
  const res = col(c, M, tw, M + ch + 4 * u, H - M - 10 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    ...[['lucide:clock', k.time], ['lucide:map-pin', k.place], ['lucide:globe', k.web]].filter((d) => d[1]).map(([ic, s], i) => (kk: number) => {
      const sz = 3.2 * u * Math.max(kk, 0.85);
      const icon = c.icon(ic!, M, 0, sz * 1.1, on(pal.accent, [pal.bg, pal.bg2], 3), `Detail ${i + 1} icon`);
      const t = T(c, s, M + sz * 1.7, 0, tw - sz * 1.7, sz, pal.ink, { name: `Detail ${i + 1}`, lines: 1 });
      vc(t, sz * 0.55);
      return [icon, t];
    }),
  ], { anchor: 'top', gap: 2 });
  an(res.o.Kicker, E('fade', 700));
  an(res.o.Headline, E('rise', 850));
  [0, 1, 2].forEach((i) => an(res.all.filter((o) => o.name?.startsWith(`Detail ${i + 1}`)), E('pan', 1150 + i * 150, 600)));
  an(cta(c, k.cta, M, H - M - 7 * u, 3 * u, pal.ink, pal.bg, 'left'), E('pop', 1700), LP('pulse', 1800));
  an(c.path(ax - 14 * u, H - M - 12 * u, 10 * u, 10 * u, plusField(10 * u, 10 * u, r, 4, 2.2 * u), pal.accent, 'Plus marks'), E('pop', 1500), LP('breathe', 3000));
  done(c, 8000);
}

/** App / software promo: drawn laptop with a drop-in screen, headline, feature chips, CTA. */
export function d5PromoApp(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  c.bg(pal.bg);
  an(c.path(W * 0.4, -H * 0.2, W * 0.75, W * 0.75, ringD(W * 0.75, 8 * u), alpha(pal.accent2, 0.35), 'Big ring'), E('fade', 0, 900), LP('breathe', 4200));
  const lw = W * 0.5, lh = lw * 0.66, lx = W - M - lw + 2 * u, ly = H / 2 - lh / 2 + 2 * u;
  const lp = laptop(lw, lh);
  an(c.path(lx, ly, lw, lh, lp.d, pal.dark ? mix(pal.surface, '#ffffff', 0.25) : pal.ink, 'Laptop'), E('rise', 200, 800));
  an(frame(c, lx + lp.screen.x, ly + lp.screen.y, lp.screen.w, lp.screen.h, 'rect', lab(k, 'photo', 'none'), { name: 'Screen frame' }), E('fade', 700, 600));
  const tw = lx - M - 6 * u;
  const chips = parts(lab(k, 'chips'));
  const res = col(c, M, tw, M, H - M, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 9.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.4 * u, color: pal.muted, name: 'Subheading', lines: 3, gap: 1.6 },
    chips.length > 0 && ((kk: number) => {
      const out: Obj[] = [];
      let x = M;
      chips.slice(0, 3).forEach((s, i) => {
        const m = cta(c, s, x, 0, 2.5 * u * Math.max(kk, 0.9), pal.bg2, on(pal.ink, pal.bg2), 'left', { name: `Chip ${i + 1}` });
        if (m[0] && m[0].x + m[0].w > M + tw) { for (const o of m) c.drop(o); return; }
        x += (m[0]?.w ?? 0) + 1.4 * u;
        out.push(...m);
      });
      return out;
    }),
    (kk: number) => cta(c, k.cta, M, 0, 3.2 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'left'),
  ], { gap: 2.6 });
  an(res.o.Kicker, E('typewriter', 300, 700));
  an(res.o.Headline, E('rise', 550));
  an(res.o.Subheading, E('fade', 900));
  [1, 2, 3].forEach((i) => an(res.all.filter((o) => o.name?.startsWith(`Chip ${i}`)), E('pop', 1150 + i * 120)));
  an(res.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1700), LP('pulse', 1800));
  an(c.path(M, H - M - 6 * u, 26 * u, 6 * u, triField(26 * u, 6 * u, r, 5, 2.4 * u), alpha(pal.accent, 0.6), 'Triangles'), E('fade', 1800));
  done(c, 8000);
}

/** Three-page promo: hook question -> offer with items -> CTA card. Push / zoom transitions. */
export function d5PromoMulti(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 8);
  // page 1: hook
  c.bg(pal.accent);
  an(c.path(0, 0, W, H, slashes(W, H, 22, 0.1), alpha(pal.onAccent, 0.12), 'Slashes'), E('fade', 0));
  const h1 = col(c, M, W - 2 * M, M, H - M, [
    { s: lab(k, 'hook', k.kicker), size: 12 * u, color: pal.onAccent, face: hface(c, k), name: 'Hook', lines: 3, align: 'center' },
  ], { align: 'center' });
  an(h1.o.Hook, E('pop', 200, 700));
  an(c.path(W / 2 - 9 * u, H - M - 5 * u, 18 * u, 5 * u, chevrons(18 * u, 5 * u, 3), pal.onAccent, 'Chevrons', { opacity: 0.8 }), E('fade', 900), LP('hop', 1200));
  done(c, 3500);
  // page 2: offer
  c.newPage('Offer', pal.bg);
  an(c.path(-W * 0.1, H * 0.55, W * 1.2, H * 0.5, waveTop(W * 1.2, H * 0.5, 3 * u, 2, 1), pal.bg2, 'Wave'), E('rise', 0, 700));
  const its = (k.items ?? []).slice(0, 3);
  const res = col(c, M, W * 0.5, M, H - M, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    ...its.map((s, i) => ({ s: `—  ${s}`, size: 3.6 * u, color: pal.ink, name: `Item ${i + 1}`, lines: 1, gap: i ? 1.2 : 3 })),
  ]);
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Headline, E('rise', 650));
  its.forEach((_, i) => an(res.o[`Item ${i + 1}`], E('pan', 1000 + i * 180)));
  const D = H * 0.5, bx = W - M - D, by = H / 2 - D / 2;
  an(c.path(bx, by, D, D, seal(D, 24, 0.9), pal.accent, 'Price badge'), E('stomp', 800), LP('pulse', 2200));
  const pr = col(c, bx + D * 0.15, D * 0.7, by + D * 0.2, by + D * 0.8, [
    { s: k.price ?? k.off, size: 13 * u, color: pal.onAccent, face: hface(c, k), name: 'Price', lines: 1, align: 'center' },
    { s: lab(k, 'priceNote'), size: 3 * u, color: pal.onAccent, role: 'label', name: 'Price note', lines: 2, align: 'center', gap: 0.6 },
  ], { align: 'center' });
  an([pr.o.Price, pr.o['Price note']], E('pop', 1000));
  done(c, 6000, { type: 'push', ms: 600 });
  // page 3: CTA
  c.newPage('Call to action', pal.dark ? pal.bg2 : pal.ink);
  const bg3 = pal.dark ? pal.bg2 : pal.ink, ink3 = on('#ffffff', bg3);
  an(c.path(0, 0, W, H, sparkles(W, H, r, 14, 1.4 * u, 3.4 * u), alpha(pal.accent2, 0.7), 'Sparkles'), E('fade', 0), LP('breathe', 3000));
  const p3 = col(c, M, W - 2 * M, M, H - M, [
    { s: k.sub, size: 8 * u, color: ink3, face: hface(c, k), name: 'Closing line', lines: 2, align: 'center' },
    (kk: number) => cta(c, k.cta, W / 2, 0, 3.6 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'center'),
    { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 3 * u, color: on(mix(bg3, '#ffffff', 0.7), bg3), role: 'label', name: 'Brand', lines: 1, align: 'center', gap: 3 },
  ], { align: 'center', gap: 4 });
  an(p3.o['Closing line'], E('rise', 500));
  an(p3.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 900), LP('pulse', 1600));
  an(p3.o.Brand, E('fade', 1200));
  done(c, 5000, { type: 'zoom', ms: 700 });
}

/* ============================== SLIDESHOWS ============================== */

/** Photo / caption list from labels: `photos` (comma or | list of themes) and items ("Title|Sub" pairs are not used; one line each). */
const photosOf = (k: Copy, n: number) => {
  const l = parts(lab(k, 'photos').replace(/,/g, '|'));
  return Array.from({ length: n }, (_, i) => l[i % Math.max(1, l.length)] || undefined);
};

/** Full-bleed photo slideshow: caption card bottom-left, page counter pill, dissolve between pages. */
export function d5SlideCaption(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  const caps = [k.head ?? '', ...(k.items ?? [])].slice(0, 5);
  const ph = photosOf(k, caps.length);
  caps.forEach((cap, i) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    c.bg(pal.bg2);
    const img = c.photoBg(0, 0, W, H, ph[i]);
    if (img) an(img, E('fade', 0, 600));
    else an(frame(c, 0, 0, W, H, 'rect', 'none', { name: 'Photo frame' }), E('fade', 0, 600));
    const tw = W * 0.52;
    const first = i === 0;
    const items0 = first
      ? [{ s: k.kicker, size: 3 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label' as const, name: 'Kicker', lines: 1 }, { s: cap, size: 9 * u, color: inkOn(c, pal.surface), face: hface(c, k), name: 'Headline', lines: 2, gap: 1 }]
      : [{ s: cap, size: 6.5 * u, color: inkOn(c, pal.surface), face: hface(c, k), name: 'Caption', lines: 2 }];
    const tmp = col(c, M + 4 * u, tw - 8 * u, 0, H * 0.4, items0, { anchor: 'top' });
    const bh = tmp.bottom - tmp.top + 7 * u, by = H - M - bh;
    for (const o of tmp.all) o.y += by + 3.5 * u - tmp.top;
    const card = c.rect(M, by, tw, bh, pal.surface, 'Caption card', { radius: 1.4 * u });
    const bar = c.rect(M, by, 1.2 * u, bh, pal.accent, 'Caption bar', { radius: 0.6 * u });
    for (const o of tmp.all) c.front(o);
    an([card, bar], E('pan', 400, 700));
    tmp.all.forEach((o, j) => an(o, E(first && j === 1 ? 'rise' : 'fade', 700 + j * 150)));
    const counter = `${String(i + 1).padStart(2, '0')} / ${String(caps.length).padStart(2, '0')}`;
    an(cta(c, counter, W - M, M, 2.4 * u, alpha(pal.ink, 0.85), on(pal.bg, pal.ink), 'right', { name: 'Counter' }), E('fade', 500));
    if (first && k.brand) an(cta(c, k.brand, M, M, 2.4 * u, pal.accent, pal.onAccent, 'left', { name: 'Brand chip' }), E('pop', 900));
    done(c, first ? 4500 : 4000, i ? { type: 'dissolve', ms: 700 } : undefined);
  });
}

/** Polaroid slideshow: one tilted polaroid per page with a handwritten caption, washi tape, side note; slide transition. */
export function d5SlidePolaroid(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  const caps = [k.head ?? '', ...(k.items ?? [])].slice(0, 4);
  const notes = parts(lab(k, 'notes'));
  const ph = photosOf(k, caps.length);
  caps.forEach((cap, i) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    c.bg(pal.bg);
    an(c.path(0, 0, W, H, dots(W, H, 40, 22, 0.16 * u), alpha(pal.deco, 0.9), 'Dot paper'), E('fade', 0, 500));
    const left = i % 2 === 0;
    const pw = H * 0.7, rot = left ? -5 : 4;
    const cx = left ? W * 0.34 : W * 0.66, cy = H * 0.5;
    const pol = polaroid(c, cx, cy, pw, rot, ph[i], { ratio: 0.82, bottom: pw * 0.2 });
    an([pol.card, pol.fr], E('tumble', 200, 800));
    const tp = tape(c, cx + (left ? -1 : 1) * pw * 0.05, cy - pol.h / 2 + 0.5 * u, pw * 0.34, 4.5 * u, rot + (left ? 8 : -8), pal.accent2, 'Tape');
    an(tp, E('pop', 800));
    const capT = T(c, cap, 0, 0, pw * 0.86, 4.2 * u, '#2b2b2b', { name: 'Caption', face: F.hand(), lines: 1, align: 'center', extra: { rot } });
    capT.x = pol.capCenter[0] - capT.w / 2; capT.y = pol.capCenter[1] - capT.h / 2;
    an(capT, E('fade', 900));
    const tx = left ? W * 0.62 : M, tw = W * 0.32;
    const side = col(c, tx, tw, M, H - M, [
      { s: i === 0 ? k.kicker : `${String(i + 1).padStart(2, '0')}`, size: (i === 0 ? 3.2 : 9) * u, color: on(pal.accent, pal.bg, i === 0 ? 4.6 : 3.2), face: i === 0 ? undefined : hface(c, k), role: 'label', name: 'Side label', lines: 1 },
      { s: i === 0 ? k.sub : notes[i - 1], size: (i === 0 ? 6 : 4.4) * u, color: pal.ink, face: i === 0 ? hface(c, k) : undefined, name: 'Side note', lines: 4, gap: 1.4 },
    ]);
    an(side.o['Side label'], E('fade', 1000));
    an(side.o['Side note'], E('rise', 1150));
    an(c.path(left ? W - M - 10 * u : M, H - M - 10 * u, 10 * u, 10 * u, triField(10 * u, 10 * u, r, 3, 2.6 * u), alpha(pal.accent, 0.7), 'Triangles'), E('pop', 1300));
    done(c, 4500, i ? { type: 'slide', ms: 700 } : undefined);
  });
}

/** Split slideshow: photo half alternates sides, colour half with big number, title and line; wipe transition. */
export function d5SlideSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  const its = (k.items ?? []).slice(0, 4).map((s) => { const [a, b] = s.split('|'); return { t: a!.trim(), s: (b ?? '').trim() }; });
  const ph = photosOf(k, its.length + 1);
  const pages = [{ t: k.head ?? '', s: k.sub ?? '' }, ...its];
  pages.forEach((pg, i) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    const panelCol = i % 2 ? pal.accent : (pal.dark ? pal.bg2 : pal.ink);
    c.bg(panelCol);
    const right = i % 2 === 0;
    const fx = right ? W * 0.5 : 0;
    an(frame(c, fx, 0, W * 0.5, H, 'rect', ph[i], { name: 'Photo frame' }), E(right ? 'pan-right' : 'pan', 0, 800));
    const tx = right ? M : W * 0.5 + M, tw = W * 0.5 - 2 * M;
    const fg = on('#ffffff', panelCol);
    const res = col(c, tx, tw, M, H - M, [
      { s: i === 0 ? k.kicker : String(i).padStart(2, '0'), size: (i === 0 ? 3.2 : 14) * u, color: i === 0 ? fg : alpha(fg, 0.4), face: i === 0 ? undefined : hface(c, k), role: 'label', name: 'Number', lines: 1 },
      { s: pg.t, size: (i === 0 ? 10 : 8) * u, color: fg, face: hface(c, k), name: 'Title', lines: 3, gap: 1.2 },
      { s: pg.s, size: 3.6 * u, color: fg, name: 'Line', lines: 3, gap: 1.8 },
    ]);
    if (i) c.overlapOk.add(res.o.Number!.id);
    an(res.o.Number, E('fade', 500));
    an(res.o.Title, E('rise', 650));
    an(res.o.Line, E('fade', 950));
    if (i === 0 && k.brand) an(T(c, k.brand, tx, H - M - 3 * u, tw, 2.4 * u, fg, { name: 'Brand', role: 'label', lines: 1 }), E('fade', 1100));
    done(c, i === 0 ? 4500 : 4000, i ? { type: 'wipe', ms: 700 } : undefined);
  });
}

/** Film-strip slideshow: two pages, a sprocket strip with three frames pans across under a title. */
export function d5SlideFilm(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  const ph = photosOf(k, 6);
  const caps = [k.head ?? '', lab(k, 'head2', k.sub ?? '')];
  caps.forEach((cap, pi) => {
    if (pi) c.newPage('Slide 2');
    c.bg(pal.dark ? pal.bg : grad(180, pal.bg, pal.bg2));
    const sh = H * 0.46, sy = H * 0.42;
    const stripCol = '#161616';
    const hole0 = 2.2 * u;
    let holes = '';
    for (let x = 1.4 * u; x < W; x += hole0 * 2) { holes += pp(rrect(x, 1.2 * u, hole0, hole0 * 0.8, 0.4 * u)) + pp(rrect(x, sh - 1.2 * u - hole0 * 0.8, hole0, hole0 * 0.8, 0.4 * u)); }
    an(c.rect(0, sy, W, sh, stripCol, 'Film strip'), E('pan', 0, 700));
    an(c.path(0, sy, W, sh, holes, alpha('#ffffff', 0.85), 'Sprocket holes'), E('pan', 50, 700));
    const fw = (W - 2 * M - 4 * u) / 3, fh = sh - 8 * u;
    for (let j = 0; j < 3; j++) {
      an(frame(c, M + j * (fw + 2 * u), sy + 4 * u, fw, fh, 'rect', ph[pi * 3 + j], { name: `Frame ${j + 1}` }), E('pan-right', 300 + j * 150, 700));
    }
    const res = col(c, M, W - 2 * M, M, sy - 3 * u, [
      { s: pi === 0 ? k.kicker : lab(k, 'kicker2'), size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
      { s: cap, size: 7.5 * u, color: pal.ink, face: hface(c, k), name: 'Title', lines: 1, align: 'center', gap: 1 },
    ], { align: 'center', anchor: 'bottom' });
    an(res.o.Kicker, E('fade', 700));
    an(res.o.Title, E('rise', 850));
    const foot0 = pi === 0 ? k.brand : k.web ?? k.handle;
    if (foot0) an(T(c, foot0, M, H - M - 3 * u, W - 2 * M, 2.6 * u, pal.muted, { name: 'Footer', role: 'label', lines: 1, align: 'center' }), E('fade', 1200));
    done(c, 5000, pi ? { type: 'slide', ms: 700 } : undefined);
  });
}

/** Mosaic slideshow: title page, then two pages of a three-photo mosaic with a caption chip; zoom transitions. */
export function d5SlideMosaic(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 5);
  const ph = photosOf(k, 6);
  // title page
  c.bg(pal.accent);
  an(c.path(W * 0.62, -H * 0.1, H * 0.9, H * 0.9, dashRing(H * 0.9, 1 * u, 50, 0.5), alpha(pal.onAccent, 0.4), 'Dashed ring'), E('fade', 0), LP('spin', 30000));
  const t1 = col(c, M * 1.6, W * 0.6, M, H - M, [
    { s: k.kicker, size: 3.4 * u, color: pal.onAccent, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 12 * u, color: pal.onAccent, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3.8 * u, color: pal.onAccent, name: 'Subheading', lines: 2, gap: 2 },
  ]);
  an(t1.o.Kicker, E('fade', 200));
  an(t1.o.Headline, E('rise', 350));
  an(t1.o.Subheading, E('fade', 700));
  an(c.path(W - M * 1.6 - 14 * u, H - M - 14 * u, 14 * u, 14 * u, sparkles(14 * u, 14 * u, r, 4, 2 * u, 4.5 * u), pal.onAccent, 'Sparkles', { opacity: 0.8 }), E('pop', 900), LP('breathe', 2600));
  done(c, 4000);
  const caps = (k.items ?? []).slice(0, 2);
  caps.forEach((cap, pi) => {
    c.newPage(`Mosaic ${pi + 1}`, pal.bg);
    const g = 1.4 * u;
    const bigW = (W - 2 * M - g) * 0.6, smW = W - 2 * M - g - bigW, smH = (H - 2 * M - g) / 2;
    const flip = pi % 2 === 1;
    const bx = flip ? M + smW + g : M, sx = flip ? M : M + bigW + g;
    an(frame(c, bx, M, bigW, H - 2 * M, 'rect', ph[pi * 3], { name: 'Big photo', radius: 1.2 * u }), E('fade', 0, 600));
    an(frame(c, sx, M, smW, smH, 'rect', ph[pi * 3 + 1], { name: 'Photo 2', radius: 1.2 * u }), E('drop', 200, 700));
    an(frame(c, sx, M + smH + g, smW, smH, 'rect', ph[pi * 3 + 2], { name: 'Photo 3', radius: 1.2 * u }), E('rise', 350, 700));
    an(cta(c, cap, bx + 3 * u, H - M - 10 * u, 3.4 * u, pal.surface, inkOn(c, pal.surface), 'left', { name: 'Caption chip', radius: 1 * u }), E('pan', 800, 700));
    done(c, 4500, { type: 'zoom', ms: 700 });
  });
}

void starRow; void dk;
