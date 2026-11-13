/**
 * W6-F premium posters (A3 / A4): film one-sheet with billing block + laurel, exhibition colour field, concert sound
 * arcs with programme, vintage travel landscape, botanical bloom, theatre curtain + spotlight, wine festival line art,
 * fashion editorial with giant hollow letters. Original vector art and compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, ak, sf, gp, grain, hair, tt, block, end, pic, sprig,
  scrim, facts, pair, semi, lb, laurel, inkOn, rd6, petals, curtain, bottleD, glassD, n1,
} from './w6f-kit.ts';
import { ridge } from './w5g-kit.ts';

/** Film one-sheet: full-bleed photo, tagline, huge condensed title, laurel award, billing block, date. */
export function p6Cinema(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  an(pic(c, k, 0, 0, 0, W, H * 0.78, { name: 'Key art photo' }), E('fade', 0, 1200));
  an(scrim(c, 0, H * 0.3, W, H * 0.5, t.bg, 1, 'up', 'Fade to black'), E('fade', 0, 600));
  an(c.rect(0, H * 0.78, W, H * 0.22, t.bg, 'Base'), E('fade', 0, 300));
  an(scrim(c, 0, 0, W, H * 0.16, t.bg, 0.92, 'down', 'Top shade'), E('fade', 0, 500));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2, face: s.y.l, color: t.ink, name: 'Presenter line', align: 'center', lines: 1 }), E('fade', 300, 600));
  const aw = lb(k, 'award');
  if (aw) {
    const D = 20 * u, x = W - g.M - D, y = H * 0.36;
    const lw = c.path(x, y, D, D, laurel(D, 8), t.accent, 'Laurel');
    const at = tt(c, aw, { x: x + D * 0.2, y: 0, w: D * 0.6, size: 1.7, face: s.y.l, color: '#ffffff', name: 'Award', align: 'center', lines: 4, extra: { bgBox: { c: withAlpha('#000000', 0.6), pad: 0.5 * u, radius: 0.3 * u } } })!;
    at.y = Math.round((y + D * 0.5 - at.h / 2) * 100) / 100;
    an([lw, at], E('fade', 1400, 800));
  }
  const tag = tt(c, k.sub, { x: g.M, y: H * 0.5, w: g.w, size: 3, face: s.y.i, color: t.ink, name: 'Tagline', align: 'center', lines: 2 });
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: H * 0.52, y1: H * 0.8, anchor: 'bottom', align: 'center', hs: 15, hColor: t.ink, lines: 2, delay: 600, gap: 0 });
  if (tag) { tag.y = Math.round((r.top - tag.h - 2 * u) * 100) / 100; an(tag, E('fade', 400, 800)); }
  const cr = tt(c, lb(k, 'credits'), { x: g.M + 4 * u, y: r.bottom + 3.4 * u, w: g.w - 8 * u, size: 1.7, face: { ...s.y.b, weight: 500, upper: true, ls: 0.06 }, color: t.muted, name: 'Billing block', align: 'center', lines: 4 });
  an(cr, E('fade', 1200, 600));
  const dl = tt(c, k.date, { x: g.M, y: (cr ? cr.y + cr.h : r.bottom) + 3 * u, w: g.w, size: 3.6, face: s.y.h, color: t.accent, name: 'Release date', align: 'center', lines: 1 });
  an(dl, E('pop', 1600, 600));
  an(tt(c, [k.place, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 2 * u, w: g.w, size: 1.8, face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 1 }), E('fade', 1800, 500));
  end(c, k, 9000);
}

/** Exhibition: flat colour field with a circular photo crossed by a band, giant serif title, three-column footer. */
export function p6Exhibit(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const fh = H * 0.6;
  an(c.rect(0, 0, W, fh, t.accent, 'Colour field'), E('fade', 0, 700));
  const D = W * 0.62, cx = W * 0.56, cy = fh * 0.5;
  an(pic(c, k, 0, cx - D / 2, cy - D / 2, D, D, { frame: 'circle', name: 'Object photo' }), E('pop', 300, 1000));
  an(c.rect(0, cy + D * 0.18, W * 0.62, 4.2 * u, t.accent2, 'Cross band'), E('wipe', 900, 800));
  const ia = inkOn(t.accent);
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w * 0.5, size: 2.2, face: s.y.l, color: ia, name: 'Institution', lines: 2 }), E('fade', 200, 500));
  an(tt(c, k.kicker, { x: W / 2, y: g.M, w: g.w / 2, size: 2.2, face: s.y.l, color: ia, name: 'Kicker', align: 'right', lines: 2 }), E('fade', 300, 500));
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: fh + 4 * u, y1: H * 0.84, hs: 14, lines: 2, delay: 600, gap: 0 });
  const [d0, d1] = pair(lb(k, 'dates', '|'));
  const a = tt(c, d0, { x: g.M, y: r.bottom + 2 * u, w: g.w / 2, size: 3.4, face: s.y.i, color: ak(s), name: 'Opens', lines: 1 });
  const b = tt(c, d1, { x: W / 2, y: r.bottom + 2 * u, w: g.w / 2, size: 3.4, face: s.y.i, color: ak(s), name: 'Closes', align: 'right', lines: 1 });
  an([a, b].filter(Boolean) as Obj[], E('fade', 1100, 600));
  const fy = H - g.M - 9 * u;
  an(hair(c, g.M, fy - 2 * u, g.w, t.ink, 'Footer rule', 0.2), E('wipe', 1300, 600));
  facts(c, s, [['Open', k.time], ['Where', k.place], ['Admission', k.price]], g.M, fy, g.w, { cols: 3, size: 1.9, delay: 1400 });
  end(c, k, 9000);
}

/** Concert: night gradient with gold sound arcs, serif title, programme list, performers and venue. */
export function p6Concert(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  grain(c, '#ffffff', 900, 0.03);
  const n = 9;
  let d = '';
  const cx = W / 2, cy = H * 0.34;
  for (let i = 0; i < n; i++) {
    const R = W * (0.12 + i * 0.055), th = Math.max(1.5, 0.12 * u);
    d += `M${n1(cx - R)} ${n1(cy)}A${n1(R)} ${n1(R)} 0 0 1 ${n1(cx + R)} ${n1(cy)}H${n1(cx + R - th)}A${n1(R - th)} ${n1(R - th)} 0 0 0 ${n1(cx - R + th)} ${n1(cy)}Z`;
  }
  an(c.path(0, 0, W, H, d, withAlpha(t.accent, 0.55), 'Sound arcs'), E('rise', 0, 1400), s.anim ? loop('breathe', 4000) : undefined);
  an(c.circle(cx, cy, W * 0.07, t.accent, 'Moon'), E('pop', 400, 900));
  an(c.rect(g.M, cy, g.w, Math.max(2, 0.2 * u), withAlpha(t.accent, 0.8), 'Horizon'), E('wipe', 600, 800));
  const kk = tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.2, face: s.y.l, color: ak(s, t.bg), name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 200, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: cy + 5 * u, y1: H * 0.62, align: 'center', hs: 10, ss: 2.6, lines: 3, delay: 700 });
  const prog = (k.items ?? []).map(pair);
  let y = r.bottom + 5 * u;
  an(hair(c, W / 2 - 6 * u, y - 2 * u, 12 * u, t.accent, 'Programme rule'), E('wipe', 1000, 500));
  prog.forEach(([who, what], i) => {
    const a = tt(c, who, { x: g.M, y, w: g.w, size: 2, face: s.y.l, color: ak(s, t.bg2), name: `Composer ${i + 1}`, align: 'center', lines: 1 });
    const b = tt(c, what, { x: g.M, y: (a ? a.y + a.h : y) + 0.4 * u, w: g.w, size: 3, face: s.y.i, color: t.ink, name: `Work ${i + 1}`, align: 'center', lines: 1 });
    an([a, b].filter(Boolean) as Obj[], E('fade', 1100 + i * 150, 600));
    y = (b ? b.y + b.h : y) + 2.4 * u;
  });
  const pf = tt(c, lb(k, 'performers'), { x: g.M, y: Math.max(y + 2 * u, H - g.M - 18 * u), w: g.w, size: 2.4, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Performers', align: 'center', lines: 2 });
  an(pf, E('fade', 1700, 500));
  an(tt(c, [k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: (pf ? pf.y + pf.h : H - g.M - 10 * u) + 2 * u, w: g.w, size: 2.2, face: s.y.l, color: ak(s, t.bg2), name: 'When and where', align: 'center', lines: 2 }), E('fade', 1900, 500));
  an(tt(c, [k.price, k.web].filter(Boolean).join('  ·  '), { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 1.9, face: s.y.l, color: t.muted, name: 'Tickets', align: 'center', lines: 1 }), E('fade', 2000, 500));
  end(c, k, 9000);
}

/** Vintage travel: layered flat landscape (sky, sun, three ridges, water), serif destination title, base band. */
export function p6Travel(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg }, { o: 0.6, c: t.bg2 }] });
  const hz = H * 0.66;
  an(c.circle(W * 0.64, hz - H * 0.18, W * 0.17, t.accent2, 'Sun'), E('rise', 0, 1200));
  const cols = [mix(t.accent, t.bg2, 0.55), mix(t.accent, t.bg2, 0.3), t.accent];
  [0.34, 0.26, 0.18].forEach((hh, i) => {
    const h = H * hh;
    an(c.path(0, hz - h + H * 0.04 * i, W, h, ridge(W, h, c.r, 4 + i, 0.4, true), cols[i]!, `Ridge ${i + 1}`), E('rise', 200 + i * 200, 1000));
  });
  const wh = H - hz - H * 0.12;
  an(c.rect(0, hz + H * 0.08 - 2, W, wh + 2, mix(t.accent2, t.accent, 0.35), 'Water'), E('fade', 700, 800));
  let ln = '';
  for (let i = 0; i < 6; i++) ln += `M${n1(W * (0.15 + (i % 3) * 0.25))} ${n1(4 * u + i * 3 * u)}h${n1(W * 0.12)}v${n1(Math.max(2, 0.25 * u))}h${n1(-W * 0.12)}Z`;
  an(c.path(0, hz + H * 0.08, W, wh, ln, withAlpha('#ffffff', 0.45), 'Water glints'), E('fade', 900, 800), s.anim ? loop('breathe', 3000) : undefined);
  const bb = H * 0.12;
  an(c.rect(0, H - bb, W, bb, t.ink, 'Base band'), E('rise', 1000, 600));
  const kk = tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.4, face: s.y.l, color: t.ink, name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 200, 500));
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: (kk ? kk.y + kk.h : g.M) + 2 * u, y1: H * 0.3, align: 'center', hs: 14, lines: 2, delay: 400, gap: 0 });
  an(tt(c, k.head2, { x: g.M, y: r.bottom + 1 * u, w: g.w, size: 5, face: s.y.s, color: ak(s, t.bg), name: 'Script line', align: 'center', lines: 1 }), E('fade', 800, 700));
  const bi = inkOn(t.ink);
  const a = tt(c, k.sub, { x: g.M, y: H - bb + 2.6 * u, w: g.w, size: 2.6, face: s.y.b, color: bi, name: 'Subheading', align: 'center', lines: 2 });
  an(a, E('fade', 1200, 500));
  an(tt(c, [k.brand, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M * 0.6 - 2.4 * u, w: g.w, size: 1.9, face: s.y.l, color: bi, name: 'Brand line', align: 'center', lines: 1 }), E('fade', 1400, 500));
  end(c, k, 9000);
}

/** Botanical bloom: large vector flowers and leaves around a serif title, details below. */
export function p6Flora(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg(t.bg);
  grain(c, t.ink, 900, 0.05);
  const fl = (x: number, y: number, D: number, col: string, i: number, rot: number) => {
    an([c.path(x - D / 2, y - D / 2, D, D, petals(D, 5 + (i % 2), 0.95, rot), col, `Flower ${i}`), c.circle(x, y, D * 0.13, t.accent2, `Flower ${i} centre`), c.circle(x, y, D * 0.06, withAlpha(t.ink, 0.25), `Flower ${i} eye`)], E('pop', 200 + i * 150, 900), s.anim && i === 1 ? loop('spin', 30000) : undefined);
  };
  const lv = (x: number, y: number, w: number, h: number, rot: number, i: number) => an(c.path(x, y, w, h, sprig(w, h, 6), withAlpha(mix(t.accent, '#2f5d3a', 0.6), 0.85), `Leaf spray ${i}`, { rot }), E('rise', 100 + i * 120, 900));
  lv(-W * 0.05, H * 0.02, W * 0.28, H * 0.34, -20, 1);
  lv(W * 0.78, H * 0.04, W * 0.26, H * 0.3, 24, 2);
  lv(W * 0.7, H * 0.36, W * 0.24, H * 0.26, 150, 3);
  fl(W * 0.22, H * 0.2, W * 0.36, t.accent, 1, 0);
  fl(W * 0.8, H * 0.3, W * 0.26, mix(t.accent, '#ffffff', 0.35), 2, 0.4);
  fl(W * 0.5, H * 0.08, W * 0.16, mix(t.accent, t.accent2, 0.4), 3, 0.2);
  fl(W * 0.1, H * 0.44, W * 0.14, mix(t.accent, '#ffffff', 0.5), 4, 0.7);
  const kk = tt(c, k.kicker, { x: g.M, y: H * 0.5, w: g.w, size: 2.3, face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 700, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.53, y1: H * 0.78, anchor: 'middle', align: 'center', hs: 12, ss: 2.7, lines: 3, delay: 800 });
  facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Entry', k.price]], g.M, Math.max(r.bottom + 4 * u, H * 0.82), g.w, { cols: 3, size: 1.9, align: 'center', rule: t.line, delay: 1300 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.4 * u, w: g.w, size: 1.9, face: s.y.l, color: ak(s), name: 'Website', align: 'center', lines: 1 }), E('fade', 1600, 500));
  end(c, k, 9000);
}

/** Theatre: curtain folds and pelmet, spotlight cone, centred title, cast list and run dates. */
export function p6Theatre(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg(t.bg);
  an(c.path(W * 0.2, 0, W * 0.6, H * 0.8, `M${n1(W * 0.25)} 0H${n1(W * 0.35)}L${n1(W * 0.6)} ${n1(H * 0.8)}H0Z`, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#fff6dc', 0.32) }, { o: 1, c: withAlpha('#fff6dc', 0) }] }, 'Spotlight'), E('fade', 600, 1400));
  an(c.ellipse(W * 0.2, H * 0.72, W * 0.6, H * 0.08, withAlpha('#fff6dc', 0.12), 'Stage glow'), E('fade', 900, 900));
  const cw = W * 0.2;
  const cl = (x: number, nm: string, flip: boolean) => {
    const sag = `M0 0H${n1(cw)}V${n1(H * 0.9)}Q${n1(flip ? cw * 0.2 : cw * 0.8)} ${n1(H * 0.78)} ${n1(flip ? 0 : cw)} ${n1(H * 0.6)}V0Z`;
    const pth = flip ? `M${n1(cw)} 0H0V${n1(H * 0.9)}Q${n1(cw * 0.2)} ${n1(H * 0.78)} ${n1(cw)} ${n1(H * 0.6)}Z` : `M0 0H${n1(cw)}V${n1(H * 0.6)}Q${n1(cw * 0.8)} ${n1(H * 0.78)} 0 ${n1(H * 0.9)}Z`;
    void sag;
    an([c.path(x, 0, cw, H * 0.9, pth, { t: 'linear', angle: 90, stops: [{ o: 0, c: mix(t.accent, '#000000', 0.35) }, { o: 0.5, c: t.accent }, { o: 1, c: mix(t.accent, '#000000', 0.25) }] }, nm),
      c.path(x, 0, cw, H * 0.6, curtain(cw, H * 0.6, 7, 0), withAlpha('#000000', 0.18), `${nm} folds`)], E('fade', 0, 900));
  };
  cl(0, 'Curtain left', false);
  cl(W - cw, 'Curtain right', true);
  an(c.path(0, 0, W, H * 0.07, curtain(W, H * 0.07, 24, H * 0.025), mix(t.accent, '#000000', 0.25), 'Pelmet'), E('drop', 200, 800));
  an(c.rect(0, 0, W, H * 0.02, t.accent2, 'Pelmet trim'), E('fade', 300, 600));
  const ix = cw + 2 * u, iw = W - 2 * ix;
  const kk = tt(c, k.kicker, { x: ix, y: H * 0.12, w: iw, size: 2, face: s.y.l, color: t.ink, name: 'Company', align: 'center', lines: 2 });
  an(kk, E('fade', 500, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: ix, w: iw, y0: H * 0.18, y1: H * 0.5, anchor: 'middle', align: 'center', hs: 11, ss: 2.5, lines: 4, delay: 800 });
  const cast = semi(lb(k, 'cast'));
  const cs = tt(c, cast.join('   ·   '), { x: ix, y: r.bottom + 5 * u, w: iw, size: 2, face: { ...s.y.b, weight: 700, upper: true, ls: 0.08 }, color: t.ink, name: 'Cast', align: 'center', lines: 4 });
  an(cs, E('fade', 1300, 600));
  const by = H * 0.9;
  an(c.rect(0, by, W, H - by, t.ink, 'Footer band'), E('rise', 1400, 600));
  const fi = inkOn(t.ink);
  an(tt(c, [k.date, k.time].filter(Boolean).join('  ·  '), { x: g.M, y: by + 2.2 * u, w: g.w, size: 3, face: s.y.h, color: fi, name: 'Run dates', align: 'center', lines: 1 }), E('fade', 1600, 500));
  an(tt(c, [k.place, k.price, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: by + 7 * u, w: g.w, size: 1.9, face: s.y.l, color: fi, name: 'Venue', align: 'center', lines: 1 }), E('fade', 1700, 500));
  end(c, k, 9000);
}

/** Wine festival: deep field, bottle and glass line art, serif title, list of producers, details. */
export function p6Wine(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.35, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  grain(c, '#ffffff', 800, 0.035);
  const bw = W * 0.14, bh = H * 0.44, gw = W * 0.16, gh = H * 0.25;
  an(c.path(W * 0.3, H * 0.06, bw, bh, bottleD(bw, bh), withAlpha(t.accent, 0.9), 'Bottle'), E('rise', 0, 1000));
  an(c.rect(W * 0.3, H * 0.06 + bh * 0.58, bw, bh * 0.2, t.surface, 'Label'), E('fade', 400, 600));
  an(tt(c, lb(k, 'vintage', '2027'), { x: W * 0.3, y: H * 0.06 + bh * 0.62, w: bw, size: 2.4, face: s.y.h, color: rd6(t.accent, t.surface), name: 'Vintage', align: 'center', lines: 1 }), E('fade', 600, 600));
  an(c.path(W * 0.52, H * 0.06 + bh - gh, gw, gh, glassD(gw, gh), withAlpha(t.ink, 0.85), 'Glass'), E('rise', 200, 1000));
  an(c.path(W * 0.52 + gw * 0.12, H * 0.06 + bh - gh + gh * 0.22, gw * 0.76, gh * 0.3, `M0 0H${n1(gw * 0.76)}C${n1(gw * 0.72)} ${n1(gh * 0.2)} ${n1(gw * 0.52)} ${n1(gh * 0.3)} ${n1(gw * 0.38)} ${n1(gh * 0.3)}C${n1(gw * 0.24)} ${n1(gh * 0.3)} ${n1(gw * 0.04)} ${n1(gh * 0.2)} 0 0Z`, t.accent, 'Wine'), E('fade', 700, 800));
  an(c.rect(W * 0.18, H * 0.06 + bh, W * 0.64, Math.max(2, 0.25 * u), t.accent2, 'Table line'), E('wipe', 500, 800));
  const sw = W * 0.18;
  an(c.path(W * 0.04, H * 0.18, sw, H * 0.3, sprig(sw, H * 0.3, 7), withAlpha(t.accent2, 0.5), 'Vine left', { rot: -12 }), E('rise', 300, 1000));
  an(c.path(W * 0.78, H * 0.16, sw, H * 0.3, sprig(sw, H * 0.3, 7), withAlpha(t.accent2, 0.5), 'Vine right', { rot: 12 }), E('rise', 400, 1000));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.54, y1: H * 0.76, align: 'center', hs: 11, ss: 2.6, lines: 2, delay: 800, kColor: rd6(t.accent2, t.bg) });
  const pr = (k.items ?? []).join('   ·   ');
  an(tt(c, pr, { x: g.M, y: r.bottom + 3 * u, w: g.w, size: 2, face: s.y.i, color: t.muted, name: 'Producers', align: 'center', lines: 3 }), E('fade', 1300, 600));
  facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Tickets', k.price]], g.M, H - g.M - 8 * u, g.w, { cols: 3, size: 1.9, align: 'center', rule: withAlpha(t.accent2, 0.6), lab: rd6(t.accent2, t.bg), delay: 1500 });
  end(c, k, 9000);
}

/** Fashion editorial: photo panel, giant hollow letters running behind, hairline rules, minimal type. */
export function p6Fashion(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const big = lb(k, 'big', 'SS27');
  const bt = tt(c, big, { x: 0, y: H * 0.04, w: W, size: 38, face: s.y.h, color: t.accent2, name: 'Giant letters', align: 'center', lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(2, 0.2 * u) } } });
  if (bt) { c.overlapOk.add(bt.id); an(bt, E('fade', 0, 1400)); }
  const pw = W * 0.56, ph = H * 0.56, px = (W - pw) / 2, py = H * 0.16;
  an(pic(c, k, 0, px, py, pw, ph, { name: 'Look photo' }), E('rise', 300, 1100));
  const bt2 = tt(c, big, { x: 0, y: bt ? bt.y : H * 0.04, w: W, size: 38, face: s.y.h, color: t.ink, name: 'Giant letters overlay', align: 'center', lines: 1, extra: { hollow: true, stroke: { c: t.ink, w: Math.max(2, 0.25 * u) } } });
  if (bt2) { c.overlapOk.add(bt2.id); bt2.opacity = 0.45; an(bt2, E('fade', 600, 1400)); }
  an(tt(c, k.brand, { x: g.M, y: g.M * 0.6, w: g.w / 2, size: 2.2, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 200, 500));
  an(tt(c, k.kicker, { x: W / 2, y: g.M * 0.6, w: g.w / 2, size: 2.2, face: s.y.l, color: t.ink, name: 'Kicker', align: 'right', lines: 1 }), E('fade', 300, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: py + ph + 4 * u, y1: H * 0.9, align: 'center', hs: 8, ss: 2.4, lines: 2, italicHead: true, delay: 900 });
  an(hair(c, g.M, H - g.M - 6 * u, g.w, t.ink, 'Base rule', 0.18), E('wipe', 1300, 600));
  facts(c, s, [['Show', k.date], ['Venue', k.place], ['Online', k.web]], g.M, H - g.M - 4 * u, g.w, { cols: 3, size: 1.7, vSize: 1.9, delay: 1400, lines: 1 });
  void r;
  end(c, k, 9000);
}

