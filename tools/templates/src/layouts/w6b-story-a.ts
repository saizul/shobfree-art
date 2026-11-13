/** W6-B stories (9:16), premium tier: editorial cover, gallery frame, layered paper, botanical oval, luxe arch, collage, ticket pass, panorama band. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  E, an, loop, rf, T, chip, frame, scrim, bleed, hf, F, mix, withAlpha, tone, fin, ink, outline, archD, archRing, sprigD, perf, scallopD,
  linkSticker, rule, kv, filt, tapeD, btn,
} from './w6b-kit.ts';
import * as A from '../art.ts';

/** Editorial cover: full-bleed photo, oversized serif masthead, issue line, cover lines with rules, link sticker. */
export function s6Editorial(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const mast = hf(c, k.labels?.hf, 'bodoni');
  c.bg(pal.ink === '#ffffff' ? pal.bg : '#1a1a1a');
  an(filt(bleed(c, k.labels?.photo), { brightness: -0.12, contrast: 0.05 }), E('fade', 0, 1200));
  an(scrim(c, 0, H * 0.38, 0.92, true), E('fade', 0, 800));
  an(scrim(c, H * 0.42, H, 0.9), E('fade', 0, 800));
  an(T(c, k.brand ?? 'Journal', { x: g.M - 1 * u, y: g.safeT + 1 * u, w: g.w + 2 * u, size: 21 * u, name: 'Masthead', color: '#ffffff', face: mast, align: 'center', maxLines: 1, extra: { letterSp: 0.02 } }), E('wipe', 200, 900));
  const y1 = g.safeT + 26 * u;
  an(rule(c, g.M, y1, g.w, withAlpha('#ffffff', 0.7), 0.25, 'Masthead rule'), E('wipe', 600, 600));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: y1 + 1.8 * u, w: g.w * 0.6, size: 2.4 * u, role: 'label', name: 'Issue', color: '#ffffff', maxLines: 1 }), E('fade', 800));
  if (k.date) an(T(c, k.date, { x: g.M + g.w * 0.5, y: y1 + 1.8 * u, w: g.w * 0.5, size: 2.4 * u, role: 'label', name: 'Issue date', color: '#ffffff', align: 'right', maxLines: 1 }), E('fade', 850));
  const items = (k.items ?? []).slice(0, 3);
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w * 0.94, size: 11.5 * u * s, name: 'Headline', color: '#ffffff', face: hf(c, k.labels?.hf2, 'bodoniIt'), maxLines: 3 }), E('rise', 900, 800)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w * 0.86, size: 3.8 * u * s, name: 'Subheading', color: '#ffffff', maxLines: 3 }), E('fade', 1200)) : null,
    ...items.map((it, i) => {
      const r = rule(c, g.M, 0, 12 * u, pal.dark ? pal.accent : '#ffffff', 0.35, `Cover line ${i + 1} rule`);
      const t = T(c, it, { x: g.M, y: 1.8 * u, w: g.w * 0.8, size: 3.2 * u * s, role: 'label', name: `Cover line ${i + 1}`, color: '#ffffff', maxLines: 1 });
      return an([r, t], E('pan', 1400 + i * 200));
    }),
  ], { y0: H * 0.44, y1: H * 0.8, gap: (s) => [4 * u * s, 5 * u * s, 3 * u * s], anchor: 'bottom' });
  if (k.cta) an(linkSticker(c, k.cta, W / 2, H * 0.83, { anchor: 'center' }), E('pop', 2000));
  fin(c, k, 7000);
}

/** Gallery frame: lit wall, framed print with passe-partout and a picture light, museum plaque with details. */
export function s6Gallery(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.ellipse(W / 2 - 60 * u, -20 * u, 120 * u, 95 * u, rad(0.5, 0.5, 0.5, withAlpha('#ffffff', pal.dark ? 0.12 : 0.6), withAlpha('#ffffff', 0)), 'Wall light'), E('fade', 0, 1200));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 200));
  const fw = 70 * u, fh = 84 * u, fx = W / 2 - fw / 2, fy = g.safeT + 15 * u;
  const wood = k.labels?.frame ?? (pal.dark ? '#c8a96a' : '#1c1a17');
  an(c.rect(W / 2 - 10 * u, fy - 6 * u, 20 * u, 1.6 * u, mix(wood, '#000000', 0.2), 'Picture light', { radius: 0.8 * u }), E('drop', 300));
  an(c.path(W / 2 - 18 * u, fy - 4.4 * u, 36 * u, 18 * u, `M${18 * u} 0L${36 * u} ${18 * u}H0Z`, rad(0.5, 0, 1, withAlpha('#fff6d8', 0.55), withAlpha('#fff6d8', 0)), 'Light beam'), E('fade', 500, 900));
  const frameGroup = [
    c.rect(fx, fy, fw, fh, pal.surface, 'Mat board', { shadow: { c: withAlpha('#000000', 0.28), x: 0, y: 1.6 * u, blur: 4 * u } }),
    c.path(fx, fy, fw, fh, outline(fw, fh, 2.2 * u), wood, 'Frame'),
  ];
  an(frameGroup, E('fade', 300, 800));
  const m = 8 * u;
  an(frame(c, fx + m, fy + m, fw - 2 * m, fh - 2 * m, 'rect', k.labels?.photo, { name: 'Artwork photo' }), E('fade', 600, 1000));
  // plaque
  const py = fy + fh + 8 * u, pw = 64 * u, px = W / 2 - pw / 2;
  const plaque = c.rect(px, py, pw, 40 * u, pal.surface, 'Plaque', { radius: 0.6 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 1.6 * u } });
  an(plaque, E('rise', 900));
  const st = c.fitStack((s) => [
    an(T(c, k.head, { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 7 * u * s, name: 'Headline', color: pal.ink, face: head, maxLines: 2 }), E('rise', 1100)),
    k.sub ? an(T(c, k.sub, { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 3.5 * u * s, name: 'Subheading', color: pal.muted, italic: true, maxLines: 2 }), E('fade', 1300)) : null,
    an(rule(c, px + 4 * u, 0, 10 * u, pal.accent, 0.3, 'Plaque rule'), E('wipe', 1400)),
    an(T(c, [k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 2.7 * u, role: 'label', name: 'Details', color: pal.ink, maxLines: 2 }), E('fade', 1500)),
  ], { y0: py + 5 * u, y1: py + 40 * u, gap: (s) => [2 * u * s, 2.6 * u * s, 2.4 * u * s], anchor: 'top' });
  plaque.h = Math.round(st.bottom - py + 5 * u);
  if (k.cta) an(linkSticker(c, k.cta, W / 2, plaque.y + plaque.h + 5 * u, { anchor: 'center', color: pal.dark ? pal.bg : pal.accent }), E('pop', 1900));
  fin(c, k, 7000);
}

/** Layered paper: tilted photo print with tape, offset colour block, front text card, handwritten note. */
export function s6Layered(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'play');
  c.bg(pal.bg);
  an(c.rect(W * 0.18, H * 0.1, W * 0.9, H * 0.5, pal.deco, 'Colour block', { rot: 4 }), E('fade', 0, 800));
  an(c.path(-6 * u, H * 0.66, 40 * u, 40 * u, ringPath(40 * u, 0.5 * u), withAlpha(pal.accent, 0.5), 'Ring'), E('fade', 100));
  const pw = 70 * u, ph = 84 * u, px = 10 * u, py = g.safeT + 6 * u;
  an(c.rect(px - 2.4 * u, py - 2.4 * u, pw + 4.8 * u, ph + 12 * u, '#ffffff', 'Print border', { rot: -4, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 1.2 * u, blur: 3.5 * u } }), E('rise', 200, 800));
  an(frame(c, px, py, pw, ph, 'rect', k.labels?.photo, { rot: -4, name: 'Print photo' }), E('rise', 200, 800));
  an(c.path(px + pw * 0.35, py - 5 * u, 22 * u, 6.5 * u, tapeD(22 * u, 6.5 * u), withAlpha(pal.accent2, 0.85), 'Tape', { rot: -8 }), E('pop', 900));
  if (k.note) {
    const nw = 30 * u, nx = W - nw - 5 * u, ny = py + ph * 0.55;
    const paper = mix(pal.accent2, '#ffffff', 0.55);
    const sq = c.rect(nx, ny, nw, nw * 0.8, paper, 'Sticky note', { rot: 6, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2 * u } });
    const nt = T(c, k.note, { x: nx + 2.5 * u, y: ny + 5 * u, w: nw - 5 * u, size: 6 * u, name: 'Handwritten note', color: ink(paper, pal.ink), face: F('caveat', 700, { lineH: 1.0, scale: 1.25 }), align: 'center', maxLines: 2, maxH: nw * 0.6, extra: { rot: 6 } });
    nt.y = Math.round(ny + (nw * 0.8 - nt.h) / 2);
    an([sq, nt], E('pop', 1200));
  }
  const cx = 14 * u, cw = W - 22 * u, cy = H * 0.56;
  const card = c.rect(cx, cy, cw, 50 * u, pal.surface, 'Text card', { shadow: { c: withAlpha('#000000', 0.14), x: 0, y: 1 * u, blur: 3 * u } });
  an(card, E('rise', 600));
  const st = c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: cx + 6 * u, y: 0, w: cw - 12 * u, size: 2.5 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 900)) : null,
    an(T(c, k.head, { x: cx + 6 * u, y: 0, w: cw - 12 * u, size: 8.4 * u * s, name: 'Headline', color: pal.ink, face: head, maxLines: 3 }), E('rise', 1000)),
    k.sub ? an(T(c, k.sub, { x: cx + 6 * u, y: 0, w: cw - 12 * u, size: 3.2 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }), E('fade', 1300)) : null,
    k.cta ? an(chip(c, k.cta, { x: cx + 6 * u, y: 0, size: 2.8 * u, bg: pal.accent, color: pal.onAccent }), E('pop', 1600)) : null,
  ], { y0: cy + 6 * u, y1: H * 0.84, gap: (s) => [2 * u, 3 * u * s, 4 * u * s], anchor: 'top' });
  card.h = Math.round(st.bottom - cy + 6 * u);
  if (k.brand) an(T(c, k.brand, { x: g.M, y: Math.min(H * 0.88, card.y + card.h + 3 * u), w: g.w, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'right', maxLines: 1 }), E('fade', 1800));
  fin(c, k, 6500);
}
const ringPath = (D: number, t: number) => `M0 ${D / 2}A${D / 2} ${D / 2} 0 1 1 ${D} ${D / 2}A${D / 2} ${D / 2} 0 1 1 0 ${D / 2}ZM${t} ${D / 2}A${D / 2 - t} ${D / 2 - t} 0 1 0 ${D - t} ${D / 2}A${D / 2 - t} ${D / 2 - t} 0 1 0 ${t} ${D / 2}Z`;

/** Botanical oval: oval photo wrapped by drawn leaf sprigs, script kicker, tracked serif caps, dotted detail line. */
export function s6Botanical(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'cinzel');
  c.bg(lin(180, pal.bg, pal.bg2));
  const ow = 60 * u, oh = 80 * u, ox = W / 2 - ow / 2, oy = g.safeT + 6 * u;
  an(c.ellipse(ox - 3 * u, oy - 3 * u, ow + 6 * u, oh + 6 * u, { t: 'none' }, 'Oval line', { stroke: { c: pal.accent, w: 0.3 * u } }), E('fade', 200, 900));
  an(frame(c, ox, oy, ow, oh, 'circle', k.labels?.photo, { name: 'Oval photo' }), E('fade', 0, 1000));
  const leaf = withAlpha(pal.accent2 === '#ffffff' ? pal.accent : pal.accent, 0.9);
  an(c.path(ox - 16 * u, oy + oh * 0.45, 30 * u, 52 * u, sprigD(30 * u, 52 * u, 8), leaf, 'Sprig left', { rot: -18 }), E('rise', 600, 900));
  an(c.path(ox + ow - 14 * u, oy - 6 * u, 28 * u, 46 * u, sprigD(28 * u, 46 * u, 7, true), leaf, 'Sprig right', { rot: 160 }), E('drop', 700, 900));
  an(c.path(ox + ow - 8 * u, oy + oh - 26 * u, 22 * u, 34 * u, sprigD(22 * u, 34 * u, 6, true), withAlpha(pal.accent2, 0.9), 'Sprig small', { rot: 20 }), E('rise', 800, 900));
  const script = F(k.labels?.script ?? 'great-vibes', 400, { lineH: 1.1, scale: 1.3 });
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 7 * u * s, name: 'Script line', color: pal.accent, face: script, align: 'center', maxLines: 1 }), E('fade', 1000)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 7 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3 }), E('rise', 1200)),
    k.sub ? an(T(c, k.sub, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: 3.2 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 3 }), E('fade', 1400)) : null,
    an(T(c, [k.date, k.time, k.place].filter(Boolean).join('  •  '), { x: g.M, y: 0, w: g.w, size: 2.6 * u, role: 'label', name: 'Details', color: pal.ink, align: 'center', maxLines: 2 }), E('fade', 1600)),
    k.cta ? an(chip(c, k.cta, { x: W / 2, y: 0, size: 2.8 * u, bg: { t: 'none' }, color: pal.ink, anchor: 'center', stroke: pal.ink }), E('pop', 1800)) : null,
  ], { y0: oy + oh + 8 * u, y1: H * 0.86, gap: (s) => [1.5 * u * s, 3 * u * s, 3.5 * u * s, 4 * u * s], anchor: 'top' });
  fin(c, k, 7000);
}

/** Luxe arch: dark ground, double hairline frame, monogram ring, product in an arch with offset gold outline, caps serif. */
export function s6Lux(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 10);
  const head = hf(c, k.labels?.hf, 'cinzel');
  const gold = pal.accent;
  c.bg(rad(0.5, 0.35, 0.9, mix(pal.bg, gold, 0.12), pal.bg));
  an(c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, outline(W - 8 * u, H - 8 * u, 0.25 * u), withAlpha(gold, 0.8), 'Outer hairline'), E('fade', 0, 900));
  an(c.path(5.6 * u, 5.6 * u, W - 11.2 * u, H - 11.2 * u, outline(W - 11.2 * u, H - 11.2 * u, 0.15 * u), withAlpha(gold, 0.5), 'Inner hairline'), E('fade', 100, 900));
  const D = 14 * u, my = g.safeT + 2 * u;
  an(c.path(W / 2 - D / 2, my, D, D, ringPath(D, 0.25 * u), gold, 'Monogram ring'), E('pop', 300));
  an(T(c, k.labels?.mono ?? 'A', { x: W / 2 - D / 2, y: my + D * 0.2, w: D, size: 6 * u, name: 'Monogram', color: gold, face: F('cormorant-garamond', 500, { lineH: 1.0, scale: 1.12 }), align: 'center', maxLines: 1, maxH: D * 0.62 }), E('pop', 350));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: my + D + 2.4 * u, w: g.w, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1, face: F('cinzel', 500, { ls: 0.3 }) }), E('fade', 500));
  const aw = 56 * u, ah = 74 * u, ax = W / 2 - aw / 2, ay = my + D + 11 * u;
  an(c.path(ax + 3 * u, ay - 3 * u, aw, ah, archRing(aw, ah, 0.3 * u), gold, 'Arch outline'), E('fade', 700, 900));
  const ph = frame(c, ax, ay, aw, ah, 'arch', k.labels?.photo, { name: 'Product photo' });
  an(ph, E('rise', 500, 900));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: gold, align: 'center', maxLines: 1 }), E('fade', 1100)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 7.4 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 }), E('rise', 1200)),
    k.sub ? an(T(c, k.sub, { x: g.M + 3 * u, y: 0, w: g.w - 6 * u, size: 3.6 * u * s, name: 'Subheading', color: pal.muted, face: F('cormorant-garamond', 500, { italic: true, lineH: 1.25, scale: 1.12 }), align: 'center', maxLines: 2 }), E('fade', 1400)) : null,
    k.price ? an(T(c, k.price, { x: g.M, y: 0, w: g.w, size: 5 * u, name: 'Price', color: gold, face: F('cormorant-garamond', 700, { scale: 1.12 }), align: 'center', maxLines: 1 }), E('fade', 1600)) : null,
    k.cta ? an(chip(c, k.cta, { x: W / 2, y: 0, size: 2.6 * u, bg: { t: 'none' }, color: gold, anchor: 'center', stroke: gold, radius: 0, face: F('cinzel', 700, { ls: 0.24 }) }), E('fade', 1800)) : null,
  ], { y0: ay + ah + 6 * u, y1: H * 0.88, gap: (s) => [2 * u * s, 2.4 * u * s, 2.4 * u * s, 3.6 * u * s], anchor: 'top' });
  fin(c, k, 7000);
}

/** Collage: one tall and two stacked photos with white gutters, scalloped badge on the seam, serif headline + script. */
export function s6Collage(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.surface);
  const hints = (k.labels?.photos ?? '').split(',');
  const gut = 1.6 * u, top = g.safeT + 1 * u, ch = H * 0.5;
  const lw = W * 0.58;
  an(frame(c, gut, top, lw - gut * 1.5, ch, 'rect', hints[0] || undefined, { name: 'Photo 1' }), E('rise', 0, 900));
  an(frame(c, lw + gut / 2, top, W - lw - gut * 1.5, ch / 2 - gut / 2, 'rect', hints[1] || hints[0] || undefined, { name: 'Photo 2' }), E('pan-right', 250, 800));
  an(frame(c, lw + gut / 2, top + ch / 2 + gut / 2, W - lw - gut * 1.5, ch / 2 - gut / 2, 'rect', hints[2] || hints[0] || undefined, { name: 'Photo 3' }), E('pan-right', 450, 800));
  const D = 30 * u, bx = lw - D / 2, by = top + ch - D * 0.6;
  if (k.off || k.labels?.badge) {
    an(c.path(bx, by, D, D, scallopD(D, 14, 0.06), pal.accent, 'Badge', { rot: -10 }), E('pop', 900), loop('wobble', 2600));
    an(T(c, k.off ?? k.labels?.badge, { x: bx + D * 0.15, y: by + D * 0.3, w: D * 0.7, size: 5 * u, name: 'Badge text', color: pal.onAccent, face: F('cormorant-garamond', 700, { lineH: 0.95, scale: 1.12 }), align: 'center', maxLines: 2, maxH: D * 0.42, extra: { rot: -10 } }), E('pop', 900));
  }
  const script = F(k.labels?.script ?? 'allura', 400, { lineH: 1.1, scale: 1.3 });
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 7.5 * u * s, name: 'Script line', color: pal.accent, face: script, maxLines: 1 }), E('fade', 1100)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 11.5 * u * s, name: 'Headline', color: pal.ink, face: head, maxLines: 3 }), E('rise', 1200)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w * 0.9, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }), E('fade', 1400)) : null,
    k.cta ? an(chip(c, k.cta, { x: g.M, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.surface }), E('pop', 1700)) : null,
  ], { y0: top + ch + 12 * u, y1: H * 0.85, gap: (s) => [0.5 * u, 3 * u * s, 4 * u * s], anchor: 'top' });
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.87, w: g.w, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }), E('fade', 1900));
  fin(c, k, 6500);
}

/** Ticket pass: tall ticket with photo header, details grid, perforation, stub with barcode and admit line. */
export function s6Ticket(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'abril');
  c.bg(lin(160, pal.bg, pal.bg2));
  an(c.path(-20 * u, H * 0.05, 140 * u, 140 * u, ringPath(140 * u, 0.3 * u), withAlpha(pal.accent, 0.35), 'Ring big'), E('fade', 0, 900));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.dark ? pal.accent : pal.accent, align: 'center', maxLines: 1 }), E('fade', 200));
  const tx = 9 * u, tw = W - 18 * u, ty = g.safeT + 7 * u, th = H * 0.74;
  const tk = c.rect(tx, ty, tw, th, '#ffffff', 'Ticket', { radius: 3.5 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.4 * u, blur: 4 * u } });
  an(tk, E('rise', 300, 800), undefined);
  const phH = th * 0.36;
  an(frame(c, tx + 2.6 * u, ty + 2.6 * u, tw - 5.2 * u, phH, 'rect', k.labels?.photo, { radius: 2.4 * u, name: 'Event photo' }), E('fade', 600, 900));
  const ti = '#141414', tm = '#555555';
  const ny = ty + phH + 6 * u;
  const title = T(c, k.head, { x: tx + 6 * u, y: ny, w: tw - 12 * u, size: 8.4 * u, name: 'Headline', color: ti, face: head, maxLines: 2, maxH: 20 * u });
  an(title, E('rise', 900));
  const gy = title.y + title.h + 4 * u, cw = (tw - 12 * u) / 2;
  const det: [string, string][] = [[k.labels?.l1 ?? 'Date', k.date ?? ''], [k.labels?.l2 ?? 'Time', k.time ?? ''], [k.labels?.l3 ?? 'Venue', k.place ?? ''], [k.labels?.l4 ?? 'Seat', k.labels?.seat ?? 'General admission']];
  det.forEach(([l, v], i) => an(kv(c, l, v, tx + 6 * u + (i % 2) * cw, gy + Math.floor(i / 2) * 13 * u, cw - 3 * u, { lc: pal.dark ? '#7a6a55' : mix(pal.accent, '#000000', 0.15), vc: ti, vs: 3.6 * u, name: l }), E('fade', 1100 + i * 120)));
  const py = ty + th * 0.78;
  an(c.circle(tx, py, 3.6 * u, mix(pal.bg, pal.bg2, 0.75), 'Notch left'), E('rise', 300, 800));
  an(c.circle(tx + tw, py, 3.6 * u, mix(pal.bg, pal.bg2, 0.75), 'Notch right'), E('rise', 300, 800));
  an(c.path(tx + 6 * u, py - 0.4 * u, tw - 12 * u, 0.8 * u, perf(tw - 12 * u, 0.4 * u, 2.2 * u), '#c9c9c9', 'Perforation'), E('wipe', 1500));
  const by = py + 5 * u;
  an(c.path(tx + 6 * u, by, 40 * u, 10 * u, A.barcode(40 * u, 10 * u, c.r), ti, 'Barcode'), E('wipe', 1700));
  an(T(c, k.price ?? k.labels?.admit ?? 'Admit one', { x: tx + 48 * u, y: by + 1 * u, w: tw - 54 * u, size: 4 * u, name: 'Admit', color: ti, face: F('montserrat', 800), align: 'right', maxLines: 1 }), E('fade', 1800));
  if (k.cta) an(btn(c, k.cta, W / 2, ty + th + 5 * u, pal.accent, pal.onAccent, { size: 3 * u }), E('pop', 2000), loop('pulse', 1800));
  fin(c, k, 7000);
}

/** Panorama band: calm colour field, wide photo band across the middle, giant serif title breaking over the band edge. */
export function s6Panorama(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'playIt');
  c.bg(pal.bg);
  const by = H * 0.3, bh = H * 0.36;
  an(frame(c, 0, by, W, bh, 'rect', k.labels?.photo, { name: 'Panorama photo' }), E('wipe', 0, 1100));
  an(c.rect(g.M, by - 9 * u, 0.3 * u, 9 * u, pal.accent, 'Tick top'), E('fade', 600));
  an(c.rect(W - g.M, by + bh, 0.3 * u, 9 * u, pal.accent, 'Tick bottom'), E('fade', 600));
  if (k.kicker) an(T(c, k.kicker, { x: g.M + 3 * u, y: by - 9 * u, w: g.w * 0.8, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 700));
  if (k.labels?.coords) an(T(c, k.labels.coords, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.4 * u, role: 'label', name: 'Coordinates', color: pal.muted, maxLines: 1, face: F('ibm-plex-mono', 500, { ls: 0.08 }) }), E('fade', 300));
  an(T(c, k.head, { x: g.M, y: g.safeT + 7 * u, w: g.w, size: 13 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2, maxH: by - g.safeT - 18 * u }), E('rise', 400, 900));
  const y0 = by + bh + 7 * u;
  c.fitStack((s) => [
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w * 0.9, size: 4.2 * u * s, name: 'Subheading', color: pal.ink, maxLines: 3 }), E('fade', 1100)) : null,
    (k.items ?? []).length ? an(rowItems(c, k.items!.slice(0, 3), g.M, g.w, pal.muted, pal.accent, s), E('fade', 1300)) : null,
    k.cta ? an(linkSticker(c, k.cta, g.M, 0, { color: pal.dark ? pal.bg : pal.accent }), E('pop', 1600)) : null,
  ], { y0, y1: H * 0.86, gap: (s) => [4 * u * s, 5 * u * s], anchor: 'top' });
  fin(c, k, 7000);
}
/** Three short facts in a row with vertical dividers. */
function rowItems(c: Ctx, items: string[], x: number, w: number, col: string, acc: string, s: number) {
  const u = c.u, cw = w / items.length, out = [];
  for (let i = 0; i < items.length; i++) {
    const [a, b] = items[i]!.split('|');
    if (i) out.push(c.rect(x + i * cw - 0.15 * u, 0, 0.3 * u, 12 * u, withAlpha(acc, 0.6), `Divider ${i}`));
    const v = c.text(a, { x: x + i * cw + (i ? 3 * u : 0), y: 0, w: cw - 4 * u, size: 6 * u * s, role: 'num', name: `Fact ${i + 1}`, color: acc, maxLines: 1, face: F('cormorant-garamond', 700, { scale: 1.12, lineH: 1.0 }) });
    out.push(v);
    if (b) out.push(c.text(b, { x: x + i * cw + (i ? 3 * u : 0), y: v.h + 1 * u, w: cw - 4 * u, size: 2.5 * u, role: 'label', name: `Fact ${i + 1} label`, color: col, maxLines: 2 }));
  }
  return out;
}
