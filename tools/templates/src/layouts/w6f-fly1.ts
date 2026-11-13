/**
 * W6-F premium flyers (A5 / A4 / DL): deckled photo, matted frame, gold ribbons, botanical arch, colour split with seal,
 * estate listing, concierge crest with price leaders, gourmet plate with orbit rings. Original compositions; photos from
 * the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, circ, NONE, archD, archM, ak, sf, gp, bd, fu, grain, hair, vhair, sprig, seal, tt, lockup, block, btn, end, pic,
  scrim, facts, irows6, leader6, qr6, pair, lb, deckle, laurel, inkOn, rd6, orbit, n1, on,
} from './w6f-kit.ts';

const det = (k: Copy): [string, string | undefined][] => [['Date', k.date], ['Time', k.time], ['Where', k.place]];

/** Deckled photo: photo top with a torn-paper edge, script + serif headline, fact row, footer with price / CTA. */
export function f6Atelier(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, bd(gp(c), 7, 8));
  c.bg(t.bg);
  grain(c, t.ink, 900, 0.05);
  const ph = H * bd(g, 0.5, 0.44);
  an(pic(c, k, 0, 0, 0, W, ph + 4 * u, { name: 'Photo' }), E('fade', 0, 900));
  an(scrim(c, 0, 0, W, bd(g, 16, 22) * u, '#000000', 0.7, 'down', 'Top shade'), E('fade', 0, 500));
  an(c.path(0, ph - 3 * u, W, 7.5 * u, deckle(W, 7.5 * u, 2.4 * u, c.r, 70), t.bg, 'Paper edge'), E('fade', 0, 400));
  an(lockup(c, k.brand, g.M, g.M * 0.7, '#ffffff', s, { size: bd(g, 2.2, 2.8) }), E('fade', 200, 500));
  const scr = tt(c, k.head2, { x: g.M, y: ph + 4 * u, w: g.w, size: bd(g, 6.4, 7.2), face: s.y.s, color: ak(s), name: 'Script line', lines: 1 });
  an(scr, E('fade', 400, 700));
  const factsH = bd(g, 13, 24) * u, footH = 9 * u;
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (scr ? scr.y + scr.h : ph + 4 * u) + 1 * u, y1: H - g.M - factsH - footH, hs: bd(g, 10, 10.5), ss: fu(c, bd(g, 2.7, 3.2)), lines: 3, delay: 500 });
  let y = r.bottom + bd(g, 3.6, 6) * u;
  an(hair(c, g.M, y, g.w, t.line, 'Facts rule'), E('wipe', 1100, 600));
  y = facts(c, s, det(k), g.M, y + 2.4 * u, g.w, { cols: g.dl ? 2 : 3, size: bd(g, 2, 3), rule: g.dl ? undefined : t.line });
  const fy = H - g.M - 6 * u;
  an(hair(c, g.M, fy - 2.4 * u, g.w, t.line, 'Footer rule'), E('wipe', 1500, 600));
  an(tt(c, k.web ?? k.phone, { x: g.M, y: fy + 0.6 * u, w: g.dl ? g.w * 0.62 : g.w * 0.5, size: fu(c, 2.1), face: s.y.l, color: t.muted, name: 'Website', lines: 1 }), E('fade', 1700, 500));
  btn(c, s, k.price && !g.dl ? `${k.cta ? k.cta + '  ·  ' : ''}${k.price}` : k.cta, W - g.M, fy - 0.4 * u, { anchor: 'right', size: fu(c, bd(g, 2.1, 2.7)), delay: 1800 });
  void y;
  end(c, k, 8000);
}

/** Matted frame: offset colour block behind a matted photo, index number, headline + details column. */
export function f6Frame(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const fw = g.dl ? W - 2 * g.M : W * 0.56, fh = H * bd(g, 0.5, 0.46), fx = g.dl ? g.M : W - g.M - fw, fy = g.M + bd(g, 6, 10) * u;
  an(c.rect(fx - 4 * u, fy + 5 * u, fw, fh, t.accent2, 'Offset block'), E('rise', 0, 800));
  an(c.rect(fx, fy, fw, fh, t.surface, 'Mat', { shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 1 * u, blur: 3.5 * u } }), E('fade', 200, 700));
  an(pic(c, k, 0, fx + 2.4 * u, fy + 2.4 * u, fw - 4.8 * u, fh - 4.8 * u, { name: 'Photo' }), E('fade', 400, 900));
  const no = tt(c, lb(k, 'no', 'No. 01'), { x: g.M, y: g.M, w: 30 * u, size: fu(c, bd(g, 2.2, 3)), face: s.y.l, color: ak(s), name: 'Index', lines: 1 });
  an(no, E('fade', 100, 500));
  an(lockup(c, k.brand, W - g.M, g.M - 0.6 * u, t.ink, s, { size: fu(c, bd(g, 2, 2.7)), align: 'right' }), E('fade', 200, 500));
  if (!g.dl) {
    const kx = g.M, kw = fx - g.M - 6 * u;
    an(vhair(c, kx, fy, fh * 0.55, t.accent, 'Side rule', 0.3), E('wipe', 600, 700));
    an(tt(c, k.kicker, { x: kx + 2.4 * u, y: fy, w: kw - 2.4 * u, size: fu(c, 2.2), face: s.y.l, color: t.ink, name: 'Kicker', lines: 4 }), E('fade', 700, 500));
  }
  const top = fy + fh + 9 * u;
  const colW = g.dl ? g.w : g.w * 0.58;
  const r = block(c, s, { kicker: g.dl ? k.kicker : undefined, head: k.head, sub: k.sub }, { x: g.M, w: colW, y0: top, y1: H - g.M - (g.dl ? 30 * u : 0), hs: bd(g, 9.6, 12), ss: fu(c, bd(g, 2.6, 3.3)), lines: 4, delay: 600 });
  const dx = g.dl ? g.M : g.M + colW + 5 * u, dw = g.dl ? g.w : g.w - colW - 5 * u;
  let y = g.dl ? r.bottom + 4 * u : top + 1 * u;
  if (!g.dl) an(vhair(c, dx - 2.5 * u, top, H - g.M - top, t.line, 'Column rule'), E('fade', 1000, 500));
  y = facts(c, s, [['When', k.date], ['Time', k.time], ['Where', k.place], ['Entry', k.price]], dx, y, dw, { cols: g.dl ? 2 : 1, size: fu(c, bd(g, 2, 2.9)), delay: 1200 });
  an(tt(c, k.web, { x: dx, y: Math.min(y + 3 * u, H - g.M - 3 * u), w: dw, size: fu(c, 2), face: s.y.l, color: ak(s), name: 'Website', lines: 1 }), E('fade', 1700, 500));
  end(c, k, 8000);
}

/** Sweeping gold ribbons across a dark field, centred serif copy, three columns of details with gold rules. */
export function f6Ribbon(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.4, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  grain(c, '#ffffff', 700, 0.04);
  const band = (y0: number, y1: number, th: number, a: number, name: string, d: number) => {
    const p = `M0 ${n1(y0)}C${n1(W * 0.35)} ${n1(y0 - H * 0.12)} ${n1(W * 0.6)} ${n1(y1 + H * 0.1)} ${n1(W)} ${n1(y1)}V${n1(y1 + th)}C${n1(W * 0.6)} ${n1(y1 + th + H * 0.1)} ${n1(W * 0.35)} ${n1(y0 + th - H * 0.12)} 0 ${n1(y0 + th)}Z`;
    an(c.path(0, 0, W, H, p, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha(t.accent, a * 0.4) }, { o: 0.5, c: withAlpha(mix(t.accent, '#ffffff', 0.35), a) }, { o: 1, c: withAlpha(t.accent, a * 0.5) }] }, name), E('wipe', d, 1100));
  };
  const rb = g.dl ? 0.1 : 0;
  band(H * (0.8 + rb), H * (0.6 + rb * 1.5), 3 * u, 0.9, 'Ribbon 1', 0);
  band(H * (0.86 + rb * 0.8), H * (0.66 + rb * 1.5), 1.2 * u, 0.6, 'Ribbon 2', 200);
  band(H * (0.76 + rb), H * (0.55 + rb * 1.5), 0.5 * u, 0.5, 'Ribbon 3', 400);
  an([c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, NONE, 'Frame', { stroke: { c: withAlpha(t.accent, 0.7), w: Math.max(2, 0.2 * u) } })], E('fade', 0, 700));
  const kk = tt(c, k.kicker, { x: g.M, y: g.M + 2 * u, w: g.w, size: fu(c, bd(g, 2.1, 2.8)), face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 2 });
  an(kk, E('fade', 200, 500));
  const scr = tt(c, k.head2, { x: g.M, y: (kk ? kk.y + kk.h : g.M) + bd(g, 7, 14) * u, w: g.w, size: bd(g, 8, 9.5), face: s.y.s, color: t.accent, name: 'Script line', align: 'center', lines: 1 });
  an(scr, E('fade', 500, 800));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (scr ? scr.y + scr.h : g.M + 12 * u) + 1 * u, y1: H * bd(g, 0.54, 0.5), align: 'center', hs: bd(g, 11, 13), ss: fu(c, bd(g, 2.7, 3.3)), lines: 4, delay: 700 });
  let y = r.bottom + bd(g, 6, 9) * u;
  y = facts(c, s, det(k), g.M, y, g.w, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 2.1, 3)), rule: withAlpha(t.accent, 0.6), align: 'center', lab: ak(s, t.bg2), delay: 1300 });
  btn(c, s, k.cta, W / 2, y + 4 * u, { anchor: 'center', outline: true, color: t.ink, size: fu(c, bd(g, 2.1, 2.7)), delay: 1700 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.5 * u, w: g.w, size: fu(c, 2), face: s.y.l, color: t.muted, name: 'Website', align: 'center', lines: 1 }), E('fade', 1900, 500));
  end(c, k, 8000);
}

/** Botanical arch: centred arch photo with line-art sprigs, elegant centred copy, details and website. */
export function f6Botanic(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg(t.bg);
  grain(c, t.ink, 700, 0.05);
  const aw = W * bd(g, 0.5, 0.66), ah = H * bd(g, 0.42, 0.36), ax = (W - aw) / 2, ay = g.M + bd(g, 7, 9) * u;
  an(c.path(ax - 1.8 * u, ay - 1.8 * u, aw + 3.6 * u, ah + 3.6 * u, archD(aw + 3.6 * u, ah + 3.6 * u), NONE, 'Arch line', { stroke: { c: t.accent, w: Math.max(2, 0.2 * u) } }), E('fade', 500, 700));
  an(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), E('rise', 0, 900));
  const sw = W * 0.2, sh = ah * 0.9;
  an(c.path(ax - sw * 0.85, ay + ah - sh, sw, sh, sprig(sw, sh, 7), withAlpha(t.accent, 0.7), 'Sprig left', { rot: -14 }), E('rise', 300, 900));
  an(c.path(ax + aw - sw * 0.15, ay + ah - sh, sw, sh, sprig(sw, sh, 7), withAlpha(t.accent, 0.7), 'Sprig right', { rot: 14 }), E('rise', 400, 900));
  an(tt(c, k.brand, { x: g.M, y: g.M * 0.8, w: g.w, size: fu(c, bd(g, 2.1, 2.8)), face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 }), E('fade', 100, 500));
  const scr = tt(c, k.head2, { x: g.M, y: ay + ah + 4 * u, w: g.w, size: bd(g, 6, 7), face: s.y.s, color: ak(s), name: 'Script line', align: 'center', lines: 1 });
  an(scr, E('fade', 600, 700));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (scr ? scr.y + scr.h : ay + ah + 4 * u) + 1 * u, y1: H - g.M - bd(g, 14, 30) * u, align: 'center', hs: bd(g, 8.4, 10), ss: fu(c, bd(g, 2.5, 3.2)), lines: 3, delay: 700 });
  const y = facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Tickets', k.price]], g.M, r.bottom + 4 * u, g.w, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 1.9, 2.8)), align: 'center', rule: t.line, delay: 1200 });
  an(tt(c, k.web, { x: g.M, y: Math.max(y + 2 * u, H - g.M - 3 * u), w: g.w, size: fu(c, 2), face: s.y.l, color: ak(s), name: 'Website', align: 'center', lines: 1 }), E('fade', 1700, 500));
  end(c, k, 8000);
}

/** Colour split: accent panel with oversized italic headline, stacked photos, round seal across the seam. */
export function f6Split(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const onA = inkOn(t.accent);
  let px: number, pw: number, py: number, phh: number;
  if (g.dl) {
    an(pic(c, k, 0, 0, 0, W, H * 0.42, { name: 'Photo 1' }), E('fade', 0, 900));
    an(c.rect(0, H * 0.42, W, H * 0.58, t.accent, 'Colour panel'), E('rise', 200, 800));
    px = g.M; pw = g.w; py = H * 0.42 + 9 * u; phh = H - g.M - py;
  } else {
    const sx = W * 0.5;
    an(c.rect(0, 0, sx, H, t.accent, 'Colour panel'), E('rise', 0, 800));
    an(pic(c, k, 0, sx, 0, W - sx, H * 0.56, { name: 'Photo 1' }), E('fade', 200, 900));
    an(pic(c, k, 1, sx, H * 0.56 + 1.2 * u, W - sx, H * 0.44 - 1.2 * u, { name: 'Photo 2' }), E('fade', 400, 900));
    px = g.M; pw = sx - 2 * g.M; py = g.M; phh = H - 2 * g.M;
  }
  an(lockup(c, k.brand, px, py, onA, s, { size: fu(c, bd(g, 2.2, 2.6)), disc: onA }), E('fade', 300, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: px, w: pw, y0: py + 10 * u, y1: py + phh - bd(g, 24, 24) * u, anchor: 'middle', hs: bd(g, 10.5, 12), ss: fu(c, bd(g, 2.5, 3)), italicHead: true, kColor: onA, hColor: onA, sColor: onA, lines: 4, bg: t.accent, delay: 500 });
  irows6(c, s, [['calendar', k.date], ['clock', k.time], ['map-pin', k.place], ['phone', k.phone], ['globe', k.web]], px, Math.max(r.bottom + 4 * u, py + phh - 22 * u), pw, { size: fu(c, bd(g, 2.1, 2.7)), col: onA, icol: onA, lines: 1, gap: 1.2 });
  if (k.off) {
    const D = bd(g, 22, 26) * u, cx = g.dl ? W - g.M - D / 2 : W * 0.5, cy = g.dl ? H * 0.42 : H * 0.56;
    const sl = c.path(cx - D / 2, cy - D / 2, D, D, seal(D, 30, 0.93), t.surface, 'Seal', { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2.5 * u } });
    const ring = c.path(cx - D * 0.4, cy - D * 0.4, D * 0.8, D * 0.8, orbit(D * 0.8, 1, Math.max(1.5, 0.15 * u)), withAlpha(t.accent, 0.6), 'Seal ring');
    const st = tt(c, k.off, { x: cx - D * 0.33, y: 0, w: D * 0.66, size: fu(c, bd(g, 3, 3.6)), face: s.y.h, color: rd6(t.accent, t.surface), name: 'Seal text', align: 'center', lines: 3 })!;
    st.y = Math.round((cy - st.h / 2) * 100) / 100;
    an([sl, ring, st], E('pop', 1400, 600), s.anim ? loop('breathe', 2600) : undefined);
  }
  end(c, k, 8000);
}

/** Estate listing: angled photo, price tag, address headline, icon facts, agent card with drop-in portrait and QR. */
export function f6Estate(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const ph = H * bd(g, 0.5, 0.44);
  const cut = 7 * u;
  an(pic(c, k, 0, 0, 0, W, ph, { name: 'Property photo', mask: `M0 0H1V${(1 - cut / ph).toFixed(3)}L0 1Z` }), E('fade', 0, 900));
  an(c.path(0, ph - cut, W, cut + 1.4 * u, `M0 ${n1(cut)}L${n1(W)} 0V${n1(1.4 * u)}L0 ${n1(cut + 1.4 * u)}Z`, t.accent, 'Accent edge'), E('wipe', 400, 700));
  an(scrim(c, 0, 0, W, bd(g, 16, 24) * u, '#000000', 0.78, 'down', 'Top shade'), E('fade', 0, 400));
  an(lockup(c, k.brand, g.M, g.M * 0.8, '#ffffff', s, { size: fu(c, bd(g, 2.1, 2.6)) }), E('fade', 200, 500));
  if (k.price) {
    const ptx = tt(c, k.price, { x: 0, y: 0, w: W * 0.5, size: bd(g, 4.6, 5.2), face: s.y.h, color: inkOn(t.accent), name: 'Price', lines: 1 })!;
    c.hug(ptx);
    const bw = ptx.w + 6 * u, bh = ptx.h + 3.2 * u, bx = W - g.M - bw, by0 = ph - cut - bh - 3 * u;
    const box = c.rect(bx, by0, bw, bh, t.accent, 'Price tag', { radius: 0.6 * u });
    ptx.x = bx + 3 * u; ptx.y = by0 + 1.6 * u; c.front(ptx);
    const lb0 = tt(c, k.off ?? 'Guide price', { x: bx, y: by0 - 4 * u, w: bw, size: fu(c, 1.9), face: s.y.l, color: '#ffffff', name: 'Price label', align: 'center', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.6), pad: 0.6 * u, radius: 0.3 * u } } });
    an([box, ptx, ...(lb0 ? [lb0] : [])], E('pop', 1200, 600));
  }
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: ph + 4 * u, y1: H * bd(g, 0.74, 0.7), hs: bd(g, 7.2, 9), ss: fu(c, bd(g, 2.5, 3.2)), lines: 3, delay: 500 });
  const it = (k.items ?? []).map(pair);
  const cols = g.dl ? 2 : Math.min(4, it.length);
  const cw = g.w / Math.max(1, cols);
  let fy = r.bottom + 3.4 * u, rowB = fy;
  it.forEach(([ic, v], i) => {
    const x = g.M + (i % cols) * cw, y = fy + Math.floor(i / cols) * bd(g, 9, 12) * u;
    const D = bd(g, 5.4, 6.6) * u;
    const o: Obj[] = [c.rect(x, y, D, D, withAlpha(t.accent, 0.14), `Fact ${i + 1} tile`, { radius: 1 * u }), c.icon(`lucide:${ic}`, x + D * 0.22, y + D * 0.22, D * 0.56, ak(s), `Fact ${i + 1} icon`)];
    const tx = tt(c, v, { x: x + D + 1.4 * u, y: y + D / 2 - 1.6 * u, w: cw - D - 2.4 * u, size: fu(c, bd(g, 2.1, 2.6)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Fact ${i + 1}`, lines: 2 });
    if (tx) { tx.y = Math.round((y + D / 2 - tx.h / 2) * 100) / 100; o.push(tx); }
    an(o, E('fade', 1100 + i * 120, 500));
    rowB = Math.max(rowB, y + D);
  });
  const cy0 = Math.max(rowB + 4 * u, H - g.M - bd(g, 16, 30) * u);
  an(hair(c, g.M, cy0, g.w, t.line, 'Agent rule'), E('wipe', 1500, 600));
  const D = bd(g, 11, 13) * u;
  an(pic(c, k, 9, g.M, cy0 + 3 * u, D, D, { frame: 'circle', name: 'Agent photo' }), E('pop', 1600, 500));
  const S = bd(g, 12, 13) * u;
  const ax = g.M + D + 3 * u, aw = g.dl ? g.w - D - 3 * u : g.w - D - S - 7 * u;
  const nm = tt(c, k.name, { x: ax, y: cy0 + 3 * u, w: aw, size: fu(c, bd(g, 2.8, 3.2)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Agent name', lines: 1 });
  const ro = tt(c, k.role, { x: ax, y: (nm ? nm.y + nm.h : cy0) + 0.4 * u, w: aw, size: fu(c, 2), face: s.y.l, color: t.muted, name: 'Agent role', lines: 1 });
  const ph1 = tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x: ax, y: (ro ? ro.y + ro.h : cy0) + 1 * u, w: aw, size: fu(c, 2.2), face: s.y.b, color: ak(s), name: 'Agent contact', lines: 2 });
  an([nm, ro, ph1].filter(Boolean) as Obj[], E('fade', 1700, 500));
  if (!g.dl) an(qr6(c, s, W - g.M - S, cy0 + 2.4 * u, S, lb(k, 'qr', 'Scan for the tour'), t.muted), E('fade', 1900, 500));
  end(c, k, 8000);
}

/** Concierge crest: laurel + monogram crest, double frame, centred headline, service list with dotted leaders. */
export function f6Concierge(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 10);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.2, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an([c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, NONE, 'Outer frame', { stroke: { c: t.accent, w: Math.max(2, 0.28 * u) } }), c.rect(4.6 * u, 4.6 * u, W - 9.2 * u, H - 9.2 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.55), w: Math.max(1.5, 0.12 * u) } })], E('fade', 0, 700));
  const D = bd(g, 22, 34) * u, cx = W / 2, cy0 = g.M;
  an(c.path(cx - D / 2, cy0, D, D, laurel(D, 8), withAlpha(t.accent, 0.85), 'Laurel'), E('fade', 200, 900));
  const ini = (k.labels?.mono ?? k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1);
  const m = tt(c, ini, { x: cx - D / 2, y: 0, w: D, size: D / u * 0.36, face: s.y.h, color: t.accent, name: 'Monogram', align: 'center', lines: 1 });
  if (m) { m.y = Math.round((cy0 + D * 0.47 - m.h / 2) * 100) / 100; an(m, E('pop', 400, 700)); }
  const br = tt(c, k.brand, { x: g.M, y: cy0 + D + 1 * u, w: g.w, size: fu(c, bd(g, 2.2, 3)), face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 });
  an(br, E('fade', 500, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (br ? br.y + br.h : cy0 + D) + bd(g, 4, 6) * u, y1: H * bd(g, 0.52, 0.5), align: 'center', hs: bd(g, 8.4, 10), ss: fu(c, bd(g, 2.5, 3.1)), lines: 3, delay: 600 });
  const items = (k.items ?? []).map((x) => x.split('|').map((y) => y.trim()));
  let y = r.bottom + bd(g, 5, 6) * u;
  const footY = H - g.M - 6 * u;
  const room = footY - y - 3 * u, per = room / Math.max(1, items.length);
  const size = Math.min(bd(g, 3.4, 4.4), Math.max(fu(c, 2), per / u / (items.some((x) => x[2]) ? 3.4 : 2.2)));
  items.forEach(([n, p, d], i) => {
    const b = leader6(c, s, n ?? '', p, d, g.M, y, g.w, { size, idx: i, acc: ak(s) });
    an(c.page.objects.slice(-4).filter((o) => o.name?.startsWith(`Item ${i + 1}`)), E('fade', 1100 + i * 120, 500));
    y = b + Math.max(1.4 * u, (per - (b - y)) * 0.5);
  });
  an(hair(c, W / 2 - 8 * u, footY - 2 * u, 16 * u, t.accent, 'Footer rule'), E('wipe', 1800, 500));
  an(tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: footY, w: g.w, size: fu(c, 2), face: s.y.l, color: t.muted, name: 'Contact', align: 'center', lines: 2 }), E('fade', 1900, 500));
  end(c, k, 8000);
}

/** Gourmet plate: dark field, round photo inside orbit rings, serif headline above, details + CTA below. */
export function f6Gourmet(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.bg(t.bg);
  grain(c, '#ffffff', 600, 0.035);
  an(lockup(c, k.brand, W / 2, g.M * 0.8, t.ink, s, { size: fu(c, bd(g, 2.1, 2.8)), align: 'center' }), E('fade', 100, 500));
  const kk = tt(c, k.kicker, { x: g.M, y: g.M + bd(g, 6, 8) * u, w: g.w, size: fu(c, bd(g, 2.1, 2.8)), face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 200, 500));
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: (kk ? kk.y + kk.h : g.M) + 2 * u, y1: H * bd(g, 0.3, 0.26), align: 'center', hs: bd(g, 9.6, 11), lines: 3, delay: 400 });
  const D = Math.min(W * bd(g, 0.5, 0.74), H * bd(g, 0.28, 0.3)), cx = W / 2, cy = r.bottom + 6 * u + D * 0.62;
  const OD = D * 1.24;
  an(c.path(cx - OD / 2, cy - OD / 2, OD, OD, orbit(OD, 2, Math.max(1.5, 0.12 * u)), withAlpha(t.accent, 0.7), 'Orbit rings'), E('fade', 300, 900), s.anim ? loop('spin', 24000) : undefined);
  const dd = Math.max(2, 0.9 * u);
  an(c.path(cx + OD / 2 - dd, cy - dd, dd * 2, dd * 2, circ(dd, dd, dd), t.accent, 'Orbit dot'), E('pop', 900, 400));
  an(pic(c, k, 0, cx - D / 2, cy - D / 2, D, D, { frame: 'circle', name: 'Plate photo', shadow: true }), E('pop', 500, 900));
  const scr = tt(c, k.head2, { x: g.M, y: cy + OD / 2 + 3 * u, w: g.w, size: bd(g, 6, 7), face: s.y.s, color: ak(s), name: 'Script line', align: 'center', lines: 1 });
  an(scr, E('fade', 900, 600));
  const sub = tt(c, k.sub, { x: g.M + 4 * u, y: (scr ? scr.y + scr.h : cy + OD / 2 + 3 * u) + 1.4 * u, w: g.w - 8 * u, size: fu(c, bd(g, 2.4, 2.9)), face: s.y.b, color: t.muted, name: 'Subheading', align: 'center', lines: 3 });
  an(sub, E('fade', 1100, 600));
  const y = facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(' · ')], ['Where', k.place], ['Per guest', k.price]], g.M, (sub ? sub.y + sub.h : cy + OD / 2) + 4 * u, g.w, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 1.8, 2.5)), align: 'center', rule: t.line, delay: 1300 });
  btn(c, s, k.cta, W / 2, Math.min(y + 4 * u, H - g.M - 6 * u), { anchor: 'center', size: fu(c, bd(g, 2.1, 2.6)), delay: 1700 });
  end(c, k, 8000);
}
