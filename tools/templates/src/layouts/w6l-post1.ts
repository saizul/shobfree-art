/**
 * W6-L premium animated posts (1:1 and 4:5): arch window, editorial cover, gold frame launch, vellum card over a photo,
 * diptych lookbook with a spinning badge, spotlight pedestal, tasting menu plate, property listing.
 * Motion moods come from labels.mv (WP25 presets). Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  sty6, geo, by, mo, EN, LP, fin6, centerSince, tm, blk, ak6, rdx, grain, mesh, pic, archM, archBand, spark, sprig, hair, vhair, btn, lockup,
  withAlpha, mix, beadsD, ringD6, NONE, grad, parts, tt, on,
} from './w6l-kit.ts';

/** Arch window photo with an offset outline arch, centred serif block underneath. */
export function p6Arch(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'luxe'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(grain(c, t.ink, 700, 0.05), EN('fade', 0, 500));
  tm(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.3, face: s.y.l, color: ak6(s), name: 'Kicker', align: 'center', lines: 1 }, s.m.t(0));
  const aw = W * by(g, 0.46, 0.56, 0.6), ah = H * by(g, 0.52, 0.5, 0.5), ax = (W - aw) / 2, ay = g.M + 6.5 * u;
  mo(c.path(ax + 2 * u, ay - 2 * u, aw, ah, archBand(aw, ah, Math.max(2, 0.22 * u)), t.accent, 'Arch outline'), s.m.o(150));
  mo(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), EN('iris', 250, 1000));
  const S = 5 * u;
  mo(c.path(ax + aw - S * 0.2, ay + aw * 0.12, S, S, spark(S), t.accent, 'Sparkle'), EN('scale-down', 900, 600), LP('float', 3000));
  const r = blk(c, s, { head: k.head, sub: k.sub }, { x: g.M + 4 * u, w: g.w - 8 * u, y0: ay + ah + 4 * u, y1: H - g.M - 6 * u, align: 'center', hs: by(g, 7.6, 8.6, 9.4), lines: 3, delay: 700, emph: true });
  void r;
  tm(c, k.web ?? k.handle ?? k.brand, { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2.2, face: s.y.l, color: t.muted, name: 'Website', align: 'center', lines: 1 }, s.m.t(1500));
  fin6(c, 8000);
}

/** Editorial cover: photo panel, issue number in a vertical rail, oversized italic headline on a solid panel. */
export function p6Editorial(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const band = 9 * u, ph = H * by(g, 0.54, 0.58, 0.6);
  mo(pic(c, k, 0, 0, band, W, ph - band, { name: 'Cover photo' }), EN('mask-down', 0, 1000));
  tm(c, k.brand, { x: g.M, y: 2.6 * u, w: g.w * 0.6, size: 3.4, face: s.y.h, color: t.ink, name: 'Masthead', lines: 1, extra: { letterSp: 0.3 } }, s.m.h(100));
  const [no, line2] = parts(k.date);
  tm(c, [no ? `No. ${no}` : '', line2].filter(Boolean).join('  ·  '), { x: W / 2, y: 3.4 * u, w: W / 2 - g.M, size: 2, face: s.y.l, color: t.muted, name: 'Issue label', align: 'right', lines: 1 }, s.m.t(300));
  const rail = 14 * u;
  mo(vhair(c, g.M + rail, ph + 4 * u, H - ph - 8 * u, t.line, 'Rail rule'), EN('mask-down', 500, 700));
  tm(c, no, { x: g.M, y: ph + 3.4 * u, w: rail - 2 * u, size: 9, face: s.y.i, color: ak6(s, t.bg, 3), name: 'Issue number', lines: 1 }, s.m.h(600));
  const x0 = g.M + rail + 4 * u, w0 = W - x0 - g.M;
  blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x0, w: w0, y0: ph + 4 * u, y1: H - g.M - 4 * u, hs: by(g, 6.8, 7.6, 8.4), italicHead: true, lines: 3, delay: 500 });
  tm(c, k.web, { x: x0, y: H - g.M - 2.4 * u, w: w0, size: 2.1, face: s.y.l, color: t.muted, name: 'Website', lines: 1 }, s.m.t(1600));
  fin6(c, 8000);
}

/** Gold frame launch: double hairline frame, monogram ring, centred serif name, price between rules, outline button. */
export function p6Gold(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'luxe'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(grad(t.bg2, t.bg, 180));
  mo(c.ellipse(W * 0.1, H * 0.15, W * 0.8, W * 0.8, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(t.accent, 0.22) }, { o: 1, c: withAlpha(t.accent, 0) }] }, 'Glow'), EN('fade', 0, 900), LP('breathe', 3600));
  const fs = { c: t.accent, w: Math.max(2, 0.2 * u) };
  mo(c.rect(g.M, g.M, g.w, H - 2 * g.M, NONE, 'Outer frame', { stroke: fs }), EN('iris', 0, 900));
  mo(c.rect(g.M + 1.6 * u, g.M + 1.6 * u, g.w - 3.2 * u, H - 2 * g.M - 3.2 * u, NONE, 'Inner frame', { stroke: { ...fs, w: Math.max(1.5, 0.12 * u) } }), EN('iris', 200, 900));
  const mark = c.objs.length;
  const D = 15 * u, cy0 = 0;
  mo(c.path(W / 2 - D / 2, cy0, D, D, ringD6(D, 0.3 * u), t.accent, 'Monogram ring'), s.m.o(500));
  mo(c.path(W / 2 - D * 0.65, cy0 - D * 0.15, D * 1.3, D * 1.3, beadsD(D * 1.3, 36, 0.22 * u), withAlpha(t.accent, 0.7), 'Bead ring'), EN('fade', 700, 600), LP('spin', 24000));
  tm(c, (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase(), { x: W / 2 - D / 2, y: cy0 + D * 0.16, w: D, size: 7.4, face: s.y.h, color: t.accent, name: 'Monogram', align: 'center', lines: 1 }, s.m.h(600));
  const y0 = cy0 + D * 1.15 + 5 * u;
  const r = blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M + 7 * u, w: g.w - 14 * u, y0, y1: y0 + H * by(g, 0.36, 0.42, 0.45), align: 'center', hs: by(g, 8, 9, 9.6), lines: 3, delay: 900, emph: true, kColor: t.accent });
  let yb = r.bottom + 4 * u;
  if (k.price) {
    const pt = tm(c, k.price, { x: g.M, y: yb, w: g.w, size: 3.4, face: s.y.i, color: t.ink, name: 'Price', align: 'center', lines: 1 }, s.m.t(1500));
    if (pt) { c.hug(pt); mo([hair(c, pt.x - 10 * u, pt.y + pt.h / 2, 7 * u, t.accent, 'Price rule left'), hair(c, pt.x + pt.w + 3 * u, pt.y + pt.h / 2, 7 * u, t.accent, 'Price rule right')], EN('mask-up', 1600, 500)); yb = pt.y + pt.h + 5 * u; }
  }
  btn(c, s, k.cta, W / 2, yb, { anchor: 'center', outline: true, bg: t.accent, delay: 1900 });
  centerSince(c, mark, g.M + 6 * u, H - g.M - 5 * u);
  fin6(c, 8000);
}

/** Vellum card: full-bleed photo, translucent frosted card with a line-art sprig, serif block, date line. */
export function p6Vellum(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'dreamy'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg2);
  mo(pic(c, k, 0, 0, 0, W, H, { name: 'Background photo' }), EN('blur-in', 0, 1100));
  const cw = g.w * by(g, 0.78, 0.84, 0.86), chh = H * by(g, 0.66, 0.62, 0.56), cx = (W - cw) / 2, cy = (H - chh) / 2;
  const card = t.dark ? withAlpha(t.bg, 0.86) : withAlpha('#ffffff', 0.88);
  mo(c.rect(cx, cy, cw, chh, card, 'Vellum card', { radius: 1.2 * u, stroke: { c: withAlpha('#ffffff', 0.7), w: Math.max(2, 0.18 * u) }, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1.6 * u, blur: 5 * u } }), s.m.o(300));
  const sw = 7 * u, sh = 11 * u;
  mo(c.path(W / 2 - sw / 2, cy + 4 * u, sw, sh, sprig(sw, sh, 5), t.accent, 'Sprig'), EN('float-in', 700, 900), LP('float', 3200));
  const bg = t.dark ? mix(t.bg, '#000000', 0.1) : '#ffffff';
  blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: cx + 5 * u, w: cw - 10 * u, y0: cy + sh + 7 * u, y1: cy + chh - 11 * u, align: 'center', anchor: 'middle', hs: by(g, 8, 8.8, 9.6), ss: 3.3, italicHead: true, lines: 3, delay: 900, bg, hColor: t.ink, sColor: t.muted, kColor: ak6(s, bg, 6) });
  const dl = [k.date, k.place].filter(Boolean).join('  ·  ');
  tm(c, dl, { x: cx + 4 * u, y: cy + chh - 7.4 * u, w: cw - 8 * u, size: 2.2, face: s.y.l, color: rdx(bg, t.ink), name: 'Date line', align: 'center', lines: 1 }, s.m.t(1700));
  fin6(c, 8500);
}

/** Diptych lookbook: two tall photos, gutter badge with a spinning bead ring, headline band with CTA. */
export function p6Split(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 5);
  c.bg(t.bg);
  const gap = 1.4 * u, ph = H * by(g, 0.66, 0.68, 0.7), pw = (g.w - gap) / 2;
  mo(pic(c, k, 0, g.M, g.M, pw, ph - g.M, { name: 'Photo left' }), EN('mask-up', 0, 900));
  mo(pic(c, k, 1, g.M + pw + gap, g.M, pw, ph - g.M, { name: 'Photo right' }), EN('mask-down', 250, 900));
  const D = 17 * u, bx = W / 2 - D / 2, by0 = ph - D * 0.6;
  mo(c.circle(W / 2, by0 + D / 2, D / 2, t.accent, 'Badge'), EN('scale-down', 800, 600));
  mo(c.path(bx - 1.6 * u, by0 - 1.6 * u, D + 3.2 * u, D + 3.2 * u, beadsD(D + 3.2 * u, 30, 0.35 * u), t.accent, 'Badge beads'), EN('fade', 1000, 500), LP('spin', 16000));
  const [b1, b2] = parts(k.off);
  tm(c, b1, { x: bx, y: by0 + D * 0.24, w: D, size: 4.6, face: s.y.h, color: on(t.accent, t.onAccent), name: 'Badge text', align: 'center', lines: 1 }, EN('pop', 1100, 500));
  tm(c, b2, { x: bx + D * 0.1, y: by0 + D * 0.58, w: D * 0.8, size: 1.9, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Badge label', align: 'center', lines: 1 }, EN('fade', 1200, 400));
  const y0 = by0 + D + 2 * u;
  const bw = g.w * 0.62;
  blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: bw, y0, y1: H - g.M, anchor: 'middle', hs: by(g, 5.6, 6.4, 7), lines: 2, delay: 900 });
  btn(c, s, k.cta, W - g.M, y0 + (H - g.M - y0) / 2 - 3 * u, { anchor: 'right', delay: 1700, bg: t.ink, color: t.bg });
  fin6(c, 8000);
}

/** Spotlight pedestal: light cone from above, product photo on a drawn cylinder, price chip. */
export function p6Spotlight(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg2, t.bg, 180));
  const cone = `M${W * 0.42} 0H${W * 0.58}L${W * 0.86} ${H}H${W * 0.14}Z`;
  mo(c.path(0, 0, W, H, cone, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#ffffff', t.dark ? 0.22 : 0.6) }, { o: 1, c: withAlpha('#ffffff', 0) }] }, 'Light cone'), EN('fade', 0, 900), LP('breathe', 3400));
  const kb = mix(t.bg2, '#ffffff', t.dark ? 0.2 : 0.5);
  const blkB = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.3, 0.3, 0.3), align: 'center', hs: by(g, 6.6, 7.4, 8), lines: 2, delay: 200, emph: false, kColor: rdx(kb, ak6(s, kb, 5.5), 5.5), hColor: rdx(kb, t.ink, 5) });
  const pw = W * 0.5, pyTop = H * by(g, 0.78, 0.78, 0.78), ry = 3.6 * u;
  const col = t.dark ? mix(t.surface, '#ffffff', 0.12) : mix(t.bg2, '#000000', 0.06);
  mo([c.rect((W - pw) / 2, pyTop, pw, H - pyTop, grad(mix(col, '#000000', 0.1), col, 90), 'Pedestal body'), c.ellipse((W - pw) / 2, pyTop - ry, pw, ry * 2, mix(col, '#ffffff', 0.25), 'Pedestal top')], s.m.o(400));
  const D = Math.min(pw * 0.86, pyTop - blkB.bottom - 6 * u);
  mo(c.ellipse(W / 2 - D * 0.45, pyTop - ry * 0.8, D * 0.9, ry * 1.4, withAlpha('#000000', 0.25), 'Shadow'), EN('fade', 700, 500));
  mo(pic(c, k, 0, W / 2 - D / 2, pyTop - D - ry * 0.4, D, D, { frame: 'circle', name: 'Product photo', stroke: { c: t.accent, w: Math.max(3, 0.4 * u) } }), s.m.h(600), s.m.em);
  if (k.price) {
    const [p1, p2] = parts(k.price);
    const P = 15 * u, px = W / 2 + D * 0.3, py = pyTop - D - ry;
    mo(c.circle(px + P / 2, py + P / 2, P / 2, t.accent, 'Price disc'), EN('elastic', 1300, 900));
    tm(c, p1, { x: px, y: py + P * 0.24, w: P, size: 4.2, face: s.y.h, color: on(t.accent, t.onAccent), name: 'Price', align: 'center', lines: 1 }, EN('elastic', 1400, 900));
    tm(c, p2, { x: px + P * 0.1, y: py + P * 0.6, w: P * 0.8, size: 1.8, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Price label', align: 'center', lines: 1 }, EN('fade', 1600, 400));
  }
  tm(c, k.sub, { x: g.M + 6 * u, y: pyTop + 4 * u, w: g.w - 12 * u, size: 2.6, face: s.y.b, color: rdx(mix(col, '#000000', 0.1), t.ink, 5.2), name: 'Subheading', align: 'center', lines: 2, maxH: H - pyTop - 10 * u }, s.m.t(1500));
  tm(c, k.web, { x: g.M, y: H - g.M - 2.4 * u, w: g.w, size: 2.1, face: s.y.l, color: rdx(mix(col, '#000000', 0.1), t.muted, 5.2), name: 'Website', align: 'center', lines: 1 }, s.m.t(1700));
  fin6(c, 7500);
}

/** Tasting menu: round plate photo off the right edge with a ring, numbered courses with hairlines on the left. */
export function p6Tasting(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'calm'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(grain(c, t.ink, 600, 0.05), EN('fade', 0, 400));
  const D = H * by(g, 0.62, 0.56, 0.5), px = W - D * 0.58, py = H * by(g, 0.2, 0.24, 0.28);
  mo(c.path(px - 2.6 * u, py - 2.6 * u, D + 5.2 * u, D + 5.2 * u, ringD6(D + 5.2 * u, Math.max(2, 0.2 * u)), t.accent, 'Plate ring'), EN('iris', 300, 900), LP('spin', 30000));
  mo(pic(c, k, 0, px, py, D, D, { frame: 'circle', name: 'Plate photo' }), s.m.o(100), s.m.em);
  const lw = px - g.M - 6 * u;
  const r = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: lw, y0: g.M, y1: H * 0.42, hs: by(g, 6.6, 7.4, 8), lines: 3, delay: 300 });
  let y = r.bottom + 4 * u;
  (k.items ?? []).slice(0, 5).forEach((it, i) => {
    const [a, b] = parts(it);
    const n = tm(c, String(i + 1).padStart(2, '0'), { x: g.M, y, w: 6 * u, size: 2.2, face: s.y.l, color: ak6(s), name: `Course ${i + 1} number`, lines: 1 }, s.m.t(900 + i * 180));
    const o = tm(c, a, { x: g.M + 6.5 * u, y: y - 0.4 * u, w: lw - 6.5 * u, size: 3, face: s.y.h, color: t.ink, name: `Course ${i + 1}`, lines: 1 }, s.m.t(950 + i * 180));
    const d = tm(c, b, { x: g.M + 6.5 * u, y: (o ? o.y + o.h : y) + 0.3 * u, w: lw - 6.5 * u, size: 2.1, face: s.y.b, color: t.muted, name: `Course ${i + 1} note`, lines: 1 }, s.m.t(1000 + i * 180));
    void n;
    y = (d ?? o)!.y + (d ?? o)!.h + 1.6 * u;
    if (i < (k.items ?? []).length - 1) mo(hair(c, g.M, y, lw, t.line, `Course rule ${i + 1}`), EN('mask-up', 1000 + i * 180, 400));
    y += 1.8 * u;
  });
  const foot = [k.price, k.date].filter(Boolean).join('  ·  ');
  tm(c, foot, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.4, face: s.y.l, color: t.ink, name: 'Price line', lines: 1 }, s.m.t(1900));
  fin6(c, 9000);
}

/** Property listing: photo with a ribbon tag, overlapping price card, facts row with icons, agent lockup. */
export function p6Estate(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const ph = H * by(g, 0.56, 0.58, 0.6);
  mo(pic(c, k, 0, 0, 0, W, ph, { name: 'Property photo' }), EN('mask-down', 0, 1000));
  if (k.kicker) {
    const kt = tt(c, k.kicker, { x: 0, y: 0, w: W * 0.5, size: 2.4, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Ribbon text', lines: 1 });
    if (kt) { c.hug(kt); const rw = kt.w + 5 * u, rh = kt.h + 2.6 * u; kt.x = g.M + 2.5 * u; kt.y = g.M + 1.3 * u; mo([c.rect(g.M, g.M, rw, rh, t.accent, 'Ribbon'), kt], EN('skid', 600, 700)); c.front(kt); }
  }
  const cw = g.w * 0.62, ch = by(g, 16, 17, 18) * u, cy = ph - ch * 0.55;
  mo(c.rect(g.M, cy, cw, ch, t.surface, 'Price card', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } }), EN('rise', 700, 700));
  blk(c, s, { head: k.price, sub: k.place }, { x: g.M + 3.4 * u, w: cw - 6.8 * u, y0: cy + 2.6 * u, y1: cy + ch - 2.4 * u, anchor: 'middle', hs: 6, lines: 1, delay: 800, bg: t.surface, hColor: rdx(t.surface, t.ink), sColor: rdx(t.surface, t.muted) });
  const facts = (k.items ?? []).slice(0, 3), icons = k.icons ?? ['lucide:bed-double', 'lucide:bath', 'lucide:ruler'];
  const fy = cy + ch + 4 * u, fw = g.w / 3;
  facts.forEach((f, i) => {
    const x = g.M + i * fw;
    mo(c.icon(icons[i] ?? 'lucide:home', x, fy, 4.4 * u, ak6(s, t.bg, 3), `Fact ${i + 1} icon`), EN('scale-down', 1200 + i * 150, 500));
    tm(c, f, { x: x + 6 * u, y: fy + 0.6 * u, w: fw - 7 * u, size: 2.6, face: s.y.b, color: t.ink, name: `Fact ${i + 1}`, lines: 1 }, s.m.t(1250 + i * 150));
    if (i) mo(vhair(c, x - 2 * u, fy, 4.4 * u, t.line, `Fact rule ${i}`), EN('fade', 1200, 400));
  });
  const ly = H - g.M - 4.6 * u;
  mo(lockup(c, k.brand, g.M, ly, t.ink, s, { size: 2.3 }) as Obj[], EN('fade', 1700, 500));
  tm(c, k.phone ?? k.web, { x: W / 2, y: ly + 0.8 * u, w: W / 2 - g.M, size: 2.3, face: s.y.l, color: t.muted, name: 'Contact', align: 'right', lines: 1 }, s.m.t(1800));
  fin6(c, 8500);
}
