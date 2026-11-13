/**
 * W6-H wedding stationery layouts (5 x 7 portrait; most also serve formal invitations): vellum wrap, deckled card,
 * watercolour wash, eucalyptus drape, foil octagon, gothic window, monoline, editorial, flat-lay suite, order of the
 * day, menu, RSVP, details, lace, tropical, groovy, terrazzo, cartouche, frosted glass, pressed flower.
 * Original compositions and art (w6h-kit); couple photos are empty drop-in frames.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  hs, card, tx, namesT, foil, rd, rdL, wash, branch, bloom, blossom, pampas, palm, deckle, lace, wavyRing, octRing, pointed, pointedM,
  cartouche, waxSeal, bow, laurel, rays, rainbowBand, terrazzo, divider, details, grain, end, an, E, loop, withAlpha, mix, circ, poly, rr,
  pic, frame, hair, vhair, split2, NONE, tapeD, type Pt,
} from './w6h-kit.ts';

const ini = (k: Copy) => k.labels?.mono ?? split2(k.head).map((x) => x[0]).join(' ');

/** Vellum wrap: photo or wash background, translucent vellum panel, ribbon band with a bow, wax seal, classic column. */
export function h6Vellum(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  const hint = k.labels?.ph;
  const photo = hint ? c.photoBg(0, 0, W, H, hint) : undefined;
  if (photo) an(photo, E('fade', 0, 900));
  else an(wash(c, -10 * u, -10 * u, W + 20 * u, H + 20 * u, t.wash, 6, 0.75), E('fade', 0, 900));
  const px = 11 * u, py = 13 * u, pw = W - 2 * px, ph = H - 2 * py;
  const panel = c.rect(px, py, pw, ph, withAlpha(t.surface, photo ? 0.9 : 0.82), 'Vellum panel', { stroke: { c: withAlpha('#ffffff', 0.9), w: Math.max(2, 0.2 * u) }, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 1.2 * u, blur: 4 * u } });
  an(panel, E('rise', 150, 800));
  const by = py + 14 * u;
  an(c.rect(0, by, W, 2.6 * u, t.accent, 'Ribbon band', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1 * u } }), E('wipe', 500, 800));
  an(c.path(W / 2 - 9 * u, by - 5 * u, 18 * u, 13 * u, bow(18 * u, 13 * u), mix(t.accent, '#000000', 0.12), 'Ribbon bow'), E('pop', 900, 600));
  card(c, s, k, { x: px + 8 * u, w: pw - 16 * u, y0: by + 12 * u, y1: py + ph - 15 * u, ns: 10.5, bg: t.surface, delay: 1000 });
  const D = 11 * u, [sd, ring] = waxSeal(D, c.r);
  const sx = W / 2 - D / 2, sy = py + ph - D / 2 - 1 * u;
  const seal = c.path(sx, sy, D, D, sd, t.accent, 'Wax seal', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.5 * u, blur: 1.2 * u } });
  const sr = c.path(sx, sy, D, D, ring, withAlpha(mix(t.accent, '#000000', 0.25), 0.9), 'Wax seal ring');
  const si = tx(c, ini(k), { x: sx, y: sy + D * 0.28, w: D, size: 3.2, face: s.y.h, color: rd(t.onAccent, t.accent, 3), name: 'Seal initials', lines: 1 });
  if (si) si.y = Math.round((sy + (D - si.h) / 2) * 100) / 100;
  an([seal, sr, si], E('stomp', 2400, 500));
  end(c, k, 8000);
}

/** Deckled card: hand-torn paper on a linen ground, blind-deboss border, laurel monogram, roman capitals. */
export function h6Deckle(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  an(grain(c, t.ink, 1400, 0.05), E('fade', 0, 600));
  const m = 7 * u;
  const paper = c.path(m, m, W - 2 * m, H - 2 * m, deckle(W - 2 * m, H - 2 * m, c.r, 0.9 * u, 1.1 * u), t.surface, 'Deckled paper', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  an(paper, E('fade', 100, 800));
  const b = 13 * u;
  an([
    c.rect(b, b, W - 2 * b, H - 2 * b, NONE, 'Deboss border', { stroke: { c: withAlpha(mix(t.surface, '#000000', 0.25), 0.7), w: Math.max(2, 0.18 * u) } }),
    c.rect(b + 0.25 * u, b + 0.25 * u, W - 2 * b, H - 2 * b, NONE, 'Deboss highlight', { stroke: { c: withAlpha('#ffffff', 0.9), w: Math.max(1.5, 0.12 * u) } }),
  ], E('fade', 300, 700));
  const cx = W / 2, cy = b + 17 * u, R = 9.5 * u;
  an(c.path(0, 0, W, H, laurel(cx, cy, R, Math.PI * 0.62, Math.PI * 1.42, 8, 3.2 * u) + laurel(cx, cy, R, Math.PI * 0.38, -Math.PI * 0.42, 8, 3.2 * u), t.leaf, 'Laurel wreath'), E('fade', 500, 900));
  const mono = tx(c, ini(k).replace(/\s+/g, ''), { x: cx - R, y: cy - 3 * u, w: 2 * R, size: 5.2, face: s.y.h, color: t.accent, name: 'Monogram', lines: 1 });
  if (mono) { mono.y = Math.round((cy - mono.h / 2) * 100) / 100; an(mono, E('pop', 800, 600)); }
  card(c, s, k, { x: b + 7 * u, w: W - 2 * b - 14 * u, y0: cy + R + 6 * u, y1: H - b - 8 * u, ns: 6, nameFace: s.y.h, bg: t.surface, delay: 1000, ampK: 0.7 });
  end(c, k, 7500);
}

/** Watercolour wash corners + a branch laid over them; large script names. */
export function h6Wash(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(wash(c, -16 * u, -14 * u, W * 0.75, H * 0.36, t.wash, 4, 0.7, 'Wash top'), E('fade', 0, 900));
  an(wash(c, W * 0.38, H * 0.76, W * 0.75, H * 0.32, t.wash.slice().reverse(), 4, 0.7, 'Wash bottom'), E('fade', 200, 900));
  an(c.path(0, 0, W, H, branch([-2 * u, 30 * u], [26 * u, 6 * u], [W * 0.56, 3 * u], 'olive', 7 * u, c.r), withAlpha(t.leaf, 0.9), 'Olive branch top'), E('wipe', 400, 1000));
  an(c.path(0, 0, W, H, branch([W + 2 * u, H - 30 * u], [W - 28 * u, H - 6 * u], [W * 0.42, H - 4 * u], 'olive', 7 * u, c.r), withAlpha(t.leaf, 0.9), 'Olive branch bottom'), E('wipe', 600, 1000));
  card(c, s, k, { x: 14 * u, w: W - 28 * u, y0: H * 0.18, y1: H * 0.76, ns: 12, delay: 900, divider: 'leaf' });
  end(c, k, 8000);
}

/** Eucalyptus drape: two crossing branches hanging from the top edge, quiet column below. */
export function h6Euca(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg2 }, { o: 0.45, c: t.bg }, { o: 1, c: t.bg }] });
  const leafC = t.leaf, leaf2 = mix(t.leaf, t.bg, 0.35);
  an(c.path(0, 0, W, H, branch([W * 0.08, -4 * u], [W * 0.18, H * 0.2], [W * 0.62, H * 0.24], 'euca', 8 * u, c.r), leaf2, 'Eucalyptus back'), E('drop', 100, 1000));
  an(c.path(0, 0, W, H, branch([W * 0.95, -4 * u], [W * 0.82, H * 0.17], [W * 0.3, H * 0.2], 'euca', 8.5 * u, c.r), leafC, 'Eucalyptus front'), E('drop', 300, 1000));
  const [o, i2, ce] = bloom(17 * u, c.r, 7);
  const bx = W * 0.5 - 8.5 * u, by = H * 0.13;
  an([c.path(bx, by, 17 * u, 17 * u, o, t.accent2, 'Bloom petals'), c.path(bx, by, 17 * u, 17 * u, i2, mix(t.accent2, t.accent, 0.45), 'Bloom inner'), c.path(bx, by, 17 * u, 17 * u, ce, t.accent, 'Bloom centre')], E('pop', 700, 700));
  card(c, s, k, { x: 13 * u, w: W - 26 * u, y0: H * 0.33, y1: H - 11 * u, ns: 10, delay: 1000 });
  end(c, k, 8000);
}

/** Foil octagon: dark ground, stepped deco fan, double octagon frame in foil, foil names. */
export function h6Foil(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.42, r: 0.85, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const m = 7 * u, F = foil(t);
  an([c.path(m, m, W - 2 * m, H - 2 * m, octRing(W - 2 * m, H - 2 * m, 9 * u, 0.35 * u), F, 'Foil frame outer'), c.path(m + 1.6 * u, m + 1.6 * u, W - 2 * m - 3.2 * u, H - 2 * m - 3.2 * u, octRing(W - 2 * m - 3.2 * u, H - 2 * m - 3.2 * u, 8 * u, 0.15 * u), F, 'Foil frame inner')], E('fade', 0, 900));
  const fw = 36 * u, fh = 18 * u, fx = W / 2 - fw / 2, fy = m + 9 * u;
  let fan = '';
  for (let i = 0; i < 3; i++) { const r0 = fw / 2 - i * 5.5 * u; fan += `M${(fw / 2 - r0).toFixed(1)} ${fh}A${r0.toFixed(1)} ${r0.toFixed(1)} 0 0 1 ${(fw / 2 + r0).toFixed(1)} ${fh}H${(fw / 2 + r0 - 0.35 * u).toFixed(1)}A${(r0 - 0.35 * u).toFixed(1)} ${(r0 - 0.35 * u).toFixed(1)} 0 0 0 ${(fw / 2 - r0 + 0.35 * u).toFixed(1)} ${fh}Z`; }
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI, x1 = fw / 2 + Math.cos(a) * (fw / 2 - 11 * u), y1 = fh + Math.sin(a) * (fw / 2 - 11 * u); fan += poly([[fw / 2 - 0.12 * u, fh], [x1 - 0.12 * u, y1], [x1 + 0.12 * u, y1], [fw / 2 + 0.12 * u, fh]]); }
  an(c.path(fx, fy, fw, fh, fan, F, 'Deco fan'), E('rise', 300, 800));
  const ink = t.ink;
  const r = card(c, s, k, { x: m + 9 * u, w: W - 2 * m - 18 * u, y0: fy + fh + 6 * u, y1: H - m - 10 * u, ns: 9, nameFace: s.y.h, stacked: true, bg: t.bg, ink, delay: 900, ampK: 0.6 });
  const nm = r.objs.find((o) => o.name === 'Names');
  if (nm && nm.type === 'text') nm.fill = { t: 'linear', angle: 90, stops: [{ o: 0, c: t.foil[1] }, { o: 0.5, c: mix(t.foil[1], '#ffffff', 0.35) }, { o: 1, c: t.foil[1] }] };
  end(c, k, 8000);
}

/** Gothic window: pointed-arch photo / wash window with an offset outline, column underneath. */
export function h6Gothic(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const aw = W * 0.56, ah = H * 0.38, ax = W / 2 - aw / 2, ay = 9 * u;
  an(c.path(ax - 1.8 * u, ay - 1.8 * u, aw + 3.6 * u, ah + 1.8 * u, pointed(aw + 3.6 * u, ah + 1.8 * u, 0.42), NONE, 'Arch outline', { stroke: { c: t.accent, w: Math.max(2, 0.2 * u) } }), E('fade', 100, 800));
  const p = pic(c, k, 0, ax, ay, aw, ah, { mask: pointedM(0.42), name: 'Arch photo' });
  an(p, E('rise', 300, 900));
  an(c.rect(ax - 6 * u, ay + ah - 0.1 * u, aw + 12 * u, Math.max(2, 0.2 * u), t.accent, 'Arch sill'), E('wipe', 700, 600));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: ay + ah + 6 * u, y1: H - 9 * u, ns: 8.5, delay: 900 });
  end(c, k, 8000);
}

/** Monoline: huge hairline ampersand behind left-aligned names, Swiss detail grid with rules. */
export function h6Mono(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 10 * u;
  const amp = tx(c, '&', { x: W * 0.3, y: H * 0.04, w: W * 0.66, size: 66, face: { ...s.y.i, weight: 400 }, color: t.accent2, name: 'Giant ampersand', align: 'right', lines: 1 });
  if (amp) { amp.opacity = 0.45; c.overlapOk.add(amp.id); an(amp, E('fade', 0, 1200)); }
  const kick = tx(c, k.kicker, { x: M, y: M, w: W - 2 * M, size: 2.3, face: s.y.l, color: rd(t.accent, t.bg), name: 'Invitation line', align: 'left', lines: 2 });
  an(kick, E('fade', 200, 600));
  const [a, b] = split2(k.head);
  const n1t = tx(c, a, { x: M, y: H * 0.2, w: W - 2 * M, size: 13, face: s.y.h, color: t.ink, name: 'Name one', align: 'left', lines: 1 })!;
  const n2t = tx(c, b, { x: M, y: n1t.y + n1t.h + 1 * u, w: W - 2 * M, size: 13, face: s.y.h, color: t.ink, name: 'Name two', align: 'left', lines: 1 });
  if (n2t) { const z = Math.min(n1t.size, n2t.size); n1t.size = n2t.size = z; c.remeasure(n1t); c.remeasure(n2t); n2t.y = Math.round((n1t.y + n1t.h + 1 * u) * 100) / 100; }
  an(n1t, E('rise', 400, 800)); an(n2t, E('rise', 650, 800));
  const nb = (n2t ?? n1t).y + (n2t ?? n1t).h;
  const sub = tx(c, k.sub, { x: M, y: nb + 4 * u, w: W * 0.62, size: 3, face: s.y.b, color: t.muted, name: 'Request line', align: 'left', lines: 4 });
  an(sub, E('fade', 900, 600));
  const gy = H * 0.66, cw = (W - 2 * M) / 2;
  an(hair(c, M, gy, W - 2 * M, t.ink, 'Grid rule top'), E('wipe', 1100, 700));
  const cells: [string, string | undefined][] = [['When', [k.date, k.time].filter(Boolean).join('\n')], ['Where', k.place], ['After', k.note], ['Reply', k.cta]];
  cells.forEach(([l, v], i) => {
    if (!v) return;
    const x = M + (i % 2) * cw, y = gy + 2.4 * u + Math.floor(i / 2) * (H * 0.13);
    if (i === 2) an(hair(c, M, y - 1.6 * u, W - 2 * M, t.line, 'Grid rule middle'), E('wipe', 1300, 600));
    const lt = tx(c, l, { x: x + (i % 2 ? 2 * u : 0), y, w: cw - 3 * u, size: 2.2, face: s.y.l, color: rd(t.accent, t.bg), name: `${l} label`, align: 'left', lines: 1 })!;
    const vt = tx(c, v, { x: x + (i % 2 ? 2 * u : 0), y: lt.y + lt.h + 0.8 * u, w: cw - 3 * u, size: 2.75, face: s.y.b, color: t.ink, name: `${l} text`, align: 'left', lines: 4, maxH: H * 0.1 });
    an([lt, vt], E('fade', 1400 + i * 160, 500));
  });
  an(vhair(c, M + cw, gy + 1.6 * u, H * 0.25, t.line, 'Grid rule vertical'), E('fade', 1300, 500));
  end(c, k, 7000);
}

/** Editorial: oversized stacked names with an italic "and", vertical date on the edge, framed portrait slot. */
export function h6Editorial(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 8 * u;
  const fw = W * 0.46, fh = H * 0.36, fx = W - M - fw, fy = M;
  an(frame(c, fx, fy, fw, fh, 'rect', 'none', { name: 'Couple photo frame' }), E('fade', 100, 900));
  const kick = tx(c, k.kicker, { x: M, y: M, w: W - fw - 3 * M, size: 2.3, face: s.y.l, color: rd(t.accent, t.bg), name: 'Invitation line', align: 'left', lines: 4 });
  an(kick, E('fade', 200, 600));
  const [a, b] = split2(k.head);
  const y0 = fy + fh + 4 * u;
  const A = tx(c, a, { x: M, y: y0, w: W - 2 * M, size: 16, face: s.y.h, color: t.ink, name: 'Name one', align: 'left', lines: 1 })!;
  const and = tx(c, 'and', { x: M + 4 * u, y: A.y + A.h - 1 * u, w: W * 0.5, size: 7, face: s.y.i, color: rd(t.accent, t.bg, 3), name: 'And', align: 'left', lines: 1 })!;
  const B = tx(c, b ?? '', { x: M, y: and.y + and.h - 1 * u, w: W - 2 * M, size: 16, face: s.y.h, color: t.ink, name: 'Name two', align: 'right', lines: 1 });
  if (B) { const z = Math.min(A.size, B.size); A.size = B.size = z; c.remeasure(A); c.remeasure(B); B.y = Math.round((and.y + and.h - 1 * u) * 100) / 100; c.overlapOk.add(and.id); }
  an(A, E('pan', 400, 800)); an(and, E('fade', 700, 600)); an(B, E('pan-right', 800, 800));
  const nb = (B ?? and).y + (B ?? and).h + 3.5 * u;
  an(hair(c, M, nb, W - 2 * M, t.ink, 'Rule'), E('wipe', 1000, 600));
  const lw = (W - 2 * M - 4 * u) / 2;
  const L = tx(c, [k.sub, k.note].filter(Boolean).join(' '), { x: M, y: nb + 2.6 * u, w: lw, size: 2.7, face: s.y.b, color: t.muted, name: 'Request line', align: 'left', lines: 7, maxH: H - nb - 2.6 * u - M });
  const R = tx(c, [k.date, k.time, k.place].filter(Boolean).join('\n'), { x: M + lw + 4 * u, y: nb + 2.6 * u, w: lw, size: 2.7, face: s.y.b, color: t.ink, name: 'Details', align: 'left', lines: 7, maxH: H - nb - 2.6 * u - M - 5 * u });
  an([L, R], E('fade', 1200, 600));
  const cta = tx(c, k.cta, { x: M + lw + 4 * u, y: H - M - 3.2 * u, w: lw, size: 2.2, face: s.y.l, color: rd(t.accent, t.bg), name: 'Reply line', align: 'left', lines: 1 });
  an(cta, E('fade', 1500, 600));
  const vd = tx(c, k.labels?.short ?? k.date, { x: 0, y: 0, w: fh, size: 2.2, face: s.y.l, color: t.muted, name: 'Vertical date', lines: 1, extra: { rot: -90 } });
  if (vd) { vd.x = Math.round((fx - 3 * u - vd.w / 2) * 100) / 100; vd.y = Math.round((fy + fh / 2 - vd.h / 2) * 100) / 100; c.overlapOk.add(vd.id); an(vd, E('fade', 1300, 600)); }
  end(c, k, 7000);
}

/** Flat-lay suite: tilted reply card and envelope behind the main card, with a sprig and a ribbon. */
export function h6Suite(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  an(grain(c, t.ink, 900, 0.04), E('fade', 0, 500));
  const sh = { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2.6 * u };
  const env = c.rect(W * 0.3, H * 0.52, W * 0.86, H * 0.42, mix(t.accent2, t.bg2, 0.35), 'Envelope', { rot: -8, shadow: sh });
  const flap = c.path(W * 0.3, H * 0.52, W * 0.86, H * 0.2, poly([[0, 0], [W * 0.86, 0], [W * 0.43, H * 0.2]]), mix(t.accent2, '#000000', 0.08), 'Envelope flap', { rot: -8 });
  const reply = c.rect(-W * 0.06, H * 0.6, W * 0.5, H * 0.34, t.surface, 'Reply card', { rot: 7, shadow: sh });
  an([env, flap], E('fade', 100, 700)); an(reply, E('rise', 300, 800));
  an(c.path(-W * 0.06 + 4 * u, H * 0.66, W * 0.4, 2 * u, rr(0, 0, W * 0.3, 0.5 * u, 0.25 * u) + rr(0, 1.5 * u, W * 0.22, 0.5 * u, 0.25 * u), t.line, 'Reply lines', { rot: 7 }), E('fade', 400, 500));
  const cx = 12 * u, cy = 9 * u, cw = W - 24 * u, ch = H * 0.8;
  an(c.rect(cx, cy, cw, ch, t.surface, 'Main card', { shadow: sh }), E('rise', 500, 800));
  an(c.rect(cx + 2 * u, cy + 2 * u, cw - 4 * u, ch - 4 * u, NONE, 'Card border', { stroke: { c: withAlpha(t.accent, 0.6), w: Math.max(1.5, 0.12 * u) } }), E('fade', 700, 600));
  an(c.path(0, 0, W, H, branch([cx + cw + 1 * u, cy + ch + 4 * u], [cx + cw + 12 * u, cy + ch * 0.72], [cx + cw - 1 * u, cy + ch * 0.52], 'bay', 5.5 * u, c.r), t.leaf, 'Bay sprig'), E('wipe', 900, 800));
  card(c, s, k, { x: cx + 8 * u, w: cw - 16 * u, y0: cy + 8 * u, y1: cy + ch - 8 * u, ns: 9.5, bg: t.surface, delay: 1000 });
  end(c, k, 8000);
}

/** Order of the day: names header + a vertical timeline (items "time|event|detail") with leaf nodes. */
export function h6Program(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 10 * u;
  an(c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, NONE, 'Frame', { stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(1.5, 0.14 * u) } }), E('fade', 0, 600));
  const kick = tx(c, k.kicker ?? 'Order of the day', { x: M, y: M + 2 * u, w: W - 2 * M, size: 2.4, face: s.y.l, color: rd(t.accent, t.bg), name: 'Title', lines: 1 });
  an(kick, E('fade', 200, 500));
  const nm = namesT(c, s, k.head, { x: M, y: (kick?.y ?? M) + (kick?.h ?? 0) + 2 * u, w: W - 2 * M, size: 8, stacked: false, lines: 2 })!;
  an(nm, E('rise', 400, 800));
  const dt = tx(c, [k.date, k.place].filter(Boolean).join('  ·  '), { x: M, y: nm.y + nm.h + 1.5 * u, w: W - 2 * M, size: 2.6, face: s.y.b, color: t.muted, name: 'Date and venue', lines: 2 })!;
  an(dt, E('fade', 700, 500));
  const items = (k.items ?? []).map((x) => x.split('|').map((p) => p.trim()));
  const y0 = dt.y + dt.h + 7 * u, y1 = H - M - (k.note ? 8 * u : 2 * u);
  const step = (y1 - y0) / Math.max(1, items.length);
  const lx = W * 0.36;
  an(c.rect(lx - 0.1 * u, y0, Math.max(2, 0.2 * u), step * (items.length - 1) + 1, t.accent2, 'Timeline'), E('wipe', 900, 900));
  items.forEach(([tm, ev, de], i) => {
    const y = y0 + i * step;
    const node = c.path(lx - 1.6 * u, y - 1.6 * u, 3.2 * u, 3.2 * u, blossom(3.2 * u), t.accent, `Node ${i + 1}`);
    const a = tx(c, tm, { x: M - 2 * u, y: y - 1.8 * u, w: lx - M - 2 * u, size: 2.6, face: s.y.l, color: rd(t.accent, t.bg), name: `Time ${i + 1}`, align: 'right', lines: 1 })!;
    const b = tx(c, ev, { x: lx + 4 * u, y: y - 2.6 * u, w: W - lx - 4 * u - M, size: 4.2, face: s.y.h, color: t.ink, name: `Event ${i + 1}`, align: 'left', lines: 1 })!;
    const d = tx(c, de, { x: lx + 4 * u, y: b.y + b.h + 0.4 * u, w: W - lx - 4 * u - M, size: 2.4, face: s.y.b, color: t.muted, name: `Event note ${i + 1}`, align: 'left', lines: 2, maxH: step - b.h - 2 * u });
    an([node, a, b, d], E('fade', 1100 + i * 180, 500));
  });
  const note = tx(c, k.note, { x: M, y: H - M - 4.2 * u, w: W - 2 * M, size: 3, face: s.y.i, color: t.muted, name: 'Note', lines: 1 });
  an(note, E('fade', 2200, 500));
  end(c, k, 8000);
}

/** Dinner menu: monogram medallion, courses ("Course|dish") separated by small ornaments. */
export function h6Menu(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 10 * u;
  an(c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, cartouche(W - 8 * u, H - 8 * u, 6 * u, 0.2 * u), t.accent, 'Menu frame'), E('fade', 0, 700));
  const D = 15 * u;
  an(c.ellipse(W / 2 - D / 2, M, D, D, NONE, 'Medallion', { stroke: { c: t.accent, w: Math.max(2, 0.18 * u) } }), E('pop', 200, 600));
  const mono = tx(c, ini(k).replace(/\s+/g, ''), { x: W / 2 - D / 2, y: M, w: D, size: 4.6, face: s.y.h, color: t.ink, name: 'Monogram', lines: 1 });
  if (mono) { mono.y = Math.round((M + (D - mono.h) / 2) * 100) / 100; an(mono, E('fade', 400, 600)); }
  const ttl = tx(c, k.kicker ?? 'Dinner menu', { x: M, y: M + D + 3 * u, w: W - 2 * M, size: 2.5, face: s.y.l, color: rd(t.accent, t.bg), name: 'Menu title', lines: 1 })!;
  const nm = tx(c, k.head, { x: M, y: ttl.y + ttl.h + 1 * u, w: W - 2 * M, size: 7, face: s.y.s, color: t.ink, name: 'Names', lines: 1 })!;
  an([ttl, nm], E('fade', 500, 600));
  const items = (k.items ?? []).map((x) => x.split('|').map((p) => p.trim()));
  const y0 = nm.y + nm.h + 5 * u, y1 = H - M - 7 * u, step = (y1 - y0) / Math.max(1, items.length);
  items.forEach(([course, dish], i) => {
    const y = y0 + i * step;
    const a = tx(c, course, { x: M, y, w: W - 2 * M, size: 2.3, face: s.y.l, color: rd(t.accent, t.bg), name: `Course ${i + 1}`, lines: 1 })!;
    const b = tx(c, dish, { x: M + 4 * u, y: a.y + a.h + 1 * u, w: W - 2 * M - 8 * u, size: 3.1, face: s.y.i, color: t.ink, name: `Dish ${i + 1}`, lines: 3, maxH: step - a.h - 6 * u });
    const dv = i < items.length - 1 ? divider(c, W / 2, y + step - 2 * u, 10 * u, withAlpha(t.accent, 0.7), { kind: 'dot', name: `Course ornament ${i + 1}` }) : [];
    an([a, b, ...dv] as Obj[], E('fade', 800 + i * 200, 500));
  });
  const ft = tx(c, [k.date, k.place].filter(Boolean).join('  ·  '), { x: M, y: H - M - 3.6 * u, w: W - 2 * M, size: 2.2, face: s.y.l, color: t.muted, name: 'Footer', lines: 1 });
  an(ft, E('fade', 1800, 500));
  end(c, k, 7000);
}

/** RSVP card: reply-by line, name rule, accept / decline boxes, meal choices, note lines. */
export function h6Rsvp(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 11 * u;
  an(c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, NONE, 'Frame', { stroke: { c: t.accent, w: Math.max(2, 0.2 * u) } }), E('fade', 0, 600));
  const sc = tx(c, k.kicker ?? 'Kindly reply', { x: M, y: M + 2 * u, w: W - 2 * M, size: 11, face: s.y.s, color: t.ink, name: 'RSVP title', lines: 1 })!;
  an(sc, E('rise', 200, 800));
  const by = tx(c, k.sub, { x: M, y: sc.y + sc.h + 1 * u, w: W - 2 * M, size: 2.8, face: s.y.b, color: t.muted, name: 'Reply by', lines: 2 })!;
  an(by, E('fade', 500, 500));
  let y = by.y + by.h + 9 * u;
  const lab = (txt: string, yy: number, nm: string) => tx(c, txt, { x: M, y: yy, w: W - 2 * M, size: 2.3, face: s.y.l, color: rd(t.accent, t.bg), name: nm, align: 'left', lines: 1 })!;
  const l1 = lab('Name(s)', y, 'Name label');
  an([l1, hair(c, M, l1.y + l1.h + 5 * u, W - 2 * M, t.line, 'Name rule')], E('fade', 700, 500));
  y = l1.y + l1.h + 11 * u;
  const opts = (k.items?.length ? k.items : ['Joyfully accepts', 'Regretfully declines']).slice(0, 4);
  opts.forEach((o, i) => {
    const yy = y + i * 7 * u, B = 3 * u;
    const box = c.rect(M, yy, B, B, NONE, `Choice box ${i + 1}`, { radius: 0.5 * u, stroke: { c: t.ink, w: Math.max(2, 0.16 * u) } });
    const tt = tx(c, o, { x: M + B + 2.5 * u, y: yy - 0.3 * u, w: W - 2 * M - B - 3 * u, size: 3, face: s.y.b, color: t.ink, name: `Choice ${i + 1}`, align: 'left', lines: 1 })!;
    tt.y = Math.round((yy + B / 2 - tt.h / 2) * 100) / 100;
    an([box, tt], E('fade', 900 + i * 150, 500));
  });
  y += opts.length * 7 * u + 4 * u;
  const l2 = lab(k.labels?.meal ?? 'Dietary notes or song request', y, 'Notes label');
  an([l2, hair(c, M, l2.y + l2.h + 5 * u, W - 2 * M, t.line, 'Notes rule 1'), hair(c, M, l2.y + l2.h + 11 * u, W - 2 * M, t.line, 'Notes rule 2')], E('fade', 1500, 500));
  const ft = tx(c, [k.head, k.date].filter(Boolean).join('  ·  '), { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', lines: 2 });
  if (ft) { ft.y = Math.round((H - M - ft.h) * 100) / 100; an(ft, E('fade', 1800, 500)); }
  end(c, k, 7000);
}

/** Details card: icon badges with labels and short texts ("icon|Label|text") in two columns, names header. */
export function h6Details(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 9 * u;
  an(c.rect(0, 0, W, H * 0.24, t.bg2, 'Header band'), E('fade', 0, 600));
  an(c.path(0, H * 0.24 - 3 * u, W, 6 * u, lace(W, 6 * u, 24), t.bg, 'Scalloped edge', { rot: 180 }), E('fade', 200, 600));
  const ttl = tx(c, k.kicker ?? 'The details', { x: M, y: M, w: W - 2 * M, size: 2.4, face: s.y.l, color: rd(t.accent, t.bg2), name: 'Title', lines: 1 })!;
  const nm = namesT(c, s, k.head, { x: M, y: ttl.y + ttl.h + 1 * u, w: W - 2 * M, size: 7.5, stacked: false, lines: 1 })!;
  an([ttl, nm], E('rise', 300, 700));
  const items = (k.items ?? []).map((x) => x.split('|').map((p) => p.trim()));
  const cols = 2, cw = (W - 2 * M) / cols, y0 = H * 0.3, rows = Math.ceil(items.length / cols), rh = (H - M - 6 * u - y0) / Math.max(1, rows);
  items.forEach(([ic, l, v], i) => {
    const x = M + (i % cols) * cw, y = y0 + Math.floor(i / cols) * rh, D = 8 * u;
    const disc = c.ellipse(x + cw / 2 - D / 2, y, D, D, t.bg2, `Icon disc ${i + 1}`);
    const icon = c.icon(ic ?? 'lucide:heart', x + cw / 2 - D * 0.28, y + D * 0.22, D * 0.56, rd(t.accent, t.bg2, 3), `Icon ${i + 1}`);
    const a = tx(c, l, { x: x + 2 * u, y: y + D + 2 * u, w: cw - 4 * u, size: 2.4, face: s.y.l, color: t.ink, name: `Detail label ${i + 1}`, lines: 1 })!;
    const b = tx(c, v, { x: x + 2 * u, y: a.y + a.h + 0.8 * u, w: cw - 4 * u, size: 2.5, face: s.y.b, color: t.muted, name: `Detail text ${i + 1}`, lines: 4, maxH: rh - D - a.h - 6 * u });
    an([disc, icon, a, b], E('pop', 700 + i * 170, 500));
  });
  const ft = tx(c, k.web ?? k.cta, { x: M, y: H - M - 2.8 * u, w: W - 2 * M, size: 2.2, face: s.y.l, color: rd(t.accent, t.bg), name: 'Footer', lines: 1 });
  an(ft, E('fade', 1900, 500));
  end(c, k, 7000);
}

/** Lace: scalloped eyelet lace bands at top and bottom, script names, centred column. */
export function h6Lace(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const lh = 9 * u, lc = t.dark ? mix(t.bg, '#ffffff', 0.12) : t.surface;
  an(c.rect(0, 0, W, H * 0.09, t.bg2, 'Top band'), E('fade', 0, 500));
  an(c.path(0, H * 0.09 - 1, W, lh, lace(W, lh, 15), t.bg2, 'Lace top', { rot: 180 }), E('drop', 100, 700));
  an(c.rect(0, H * 0.91, W, H * 0.09, t.bg2, 'Bottom band'), E('fade', 0, 500));
  an(c.path(0, H * 0.91 - lh + 1, W, lh, lace(W, lh, 15), t.bg2, 'Lace bottom'), E('rise', 100, 700));
  void lc;
  card(c, s, k, { x: 13 * u, w: W - 26 * u, y0: H * 0.09 + lh + 5 * u, y1: H * 0.91 - lh - 5 * u, ns: 11, delay: 700, divider: 'heart' });
  end(c, k, 8000);
}

/** Tropical: palm fronds from three corners, sun disc, destination copy. */
export function h6Tropical(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(c.circle(W * 0.5, H * 0.17, 13 * u, withAlpha(t.accent2, 0.75), 'Sun'), E('rise', 0, 900));
  const P = 42 * u;
  an(c.path(-P * 0.35, -P * 0.25, P, P, palm(P, P), t.leaf, 'Palm top left', { rot: 135 }), E('fade', 200, 900));
  an(c.path(W - P * 0.65, -P * 0.25, P, P, palm(P, P), mix(t.leaf, t.bg, 0.25), 'Palm top right', { rot: -140 }), E('fade', 350, 900));
  an(c.path(W - P * 0.7, H - P * 0.72, P, P, palm(P, P), t.leaf, 'Palm bottom right', { rot: -40 }), E('fade', 500, 900));
  an(c.path(-P * 0.32, H - P * 0.7, P * 0.9, P * 0.9, palm(P * 0.9, P * 0.9), mix(t.leaf, t.bg, 0.3), 'Palm bottom left', { rot: 40 }), E('fade', 600, 900));
  card(c, s, k, { x: 15 * u, w: W - 30 * u, y0: H * 0.27, y1: H * 0.76, ns: 10, delay: 900 });
  end(c, k, 8000);
}

/** Groovy: seventies rainbow arch, wavy frame, fat retro names. */
export function h6Groovy(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, wavyRing(W - 6 * u, H - 6 * u, 1 * u, 22, 1.2 * u), t.accent, 'Wavy frame'), E('fade', 0, 700));
  const D = W * 0.7, cols = [t.accent, t.accent2, t.leaf, mix(t.accent, t.accent2, 0.5)];
  for (let i = 0; i < 4; i++) an(c.path(W / 2 - D / 2, 12 * u, D, D / 2, rainbowBand(D, i, 4 * u, 1 * u), cols[i]!, `Rainbow band ${i + 1}`), E('wipe', 200 + i * 150, 700));
  card(c, s, k, { x: 13 * u, w: W - 26 * u, y0: 12 * u + D / 2 + 4 * u, y1: H - 11 * u, ns: 8, nameFace: s.y.h, stacked: true, ampK: 0.65, delay: 900, divider: 'dot' });
  end(c, k, 7000);
}

/** Terrazzo: speckled stone ground with a white card and modern sans setting. */
export function h6Terrazzo(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  an(c.path(0, 0, W, H, terrazzo(c, W, H, 70, 1.6 * u), withAlpha(t.accent, 0.75), 'Terrazzo chips 1'), E('fade', 0, 600));
  an(c.path(0, 0, W, H, terrazzo(c, W, H, 70, 1.3 * u), withAlpha(t.accent2, 0.9), 'Terrazzo chips 2'), E('fade', 100, 600));
  an(c.path(0, 0, W, H, terrazzo(c, W, H, 50, 1.1 * u), withAlpha(t.leaf, 0.7), 'Terrazzo chips 3'), E('fade', 200, 600));
  const m = 11 * u;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, t.surface, 'Card', { radius: 1.2 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('rise', 300, 800));
  card(c, s, k, { x: m + 7 * u, w: W - 2 * m - 14 * u, y0: m + 8 * u, y1: H - m - 8 * u, ns: 8, nameFace: s.y.h, bg: t.surface, delay: 700, divider: 'dot', stacked: true, ampK: 0.6 });
  end(c, k, 7000);
}

/** Cartouche: scooped-corner frame with an inner hairline, roman-capital names, small crest. */
export function h6Cartouche(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const m = 7 * u;
  an([c.path(m, m, W - 2 * m, H - 2 * m, cartouche(W - 2 * m, H - 2 * m, 7 * u, 0.4 * u), t.accent, 'Cartouche frame'), c.path(m + 2 * u, m + 2 * u, W - 2 * m - 4 * u, H - 2 * m - 4 * u, cartouche(W - 2 * m - 4 * u, H - 2 * m - 4 * u, 6 * u, 0.14 * u), withAlpha(t.accent, 0.7), 'Cartouche inner')], E('fade', 0, 800));
  const cx = W / 2, cy = m + 14 * u;
  an(c.path(0, 0, W, H, laurel(cx, cy + 4 * u, 8 * u, Math.PI * 0.95, Math.PI * 0.35, 5, 2.6 * u) + laurel(cx, cy + 4 * u, 8 * u, Math.PI * 0.05, Math.PI * 0.65, 5, 2.6 * u), t.leaf, 'Crest leaves'), E('fade', 300, 800));
  an(c.path(cx - 2 * u, cy - 2 * u, 4 * u, 4 * u, blossom(4 * u), t.accent, 'Crest flower'), E('pop', 500, 500));
  card(c, s, k, { x: m + 10 * u, w: W - 2 * m - 20 * u, y0: cy + 10 * u, y1: H - m - 10 * u, ns: 6.2, nameFace: s.y.h, stacked: true, ampK: 0.8, delay: 800 });
  end(c, k, 8000);
}

/** Frosted glass: photo (or gradient mesh) background with a frosted card and modern sans type. */
export function h6Glass(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'linear', angle: 150, stops: [{ o: 0, c: t.accent2 }, { o: 1, c: t.bg2 }] });
  const photo = c.photoBg(0, 0, W, H, k.labels?.ph ?? 'flowers');
  if (photo) an(photo, E('fade', 0, 900));
  else an(wash(c, 0, 0, W, H, t.wash, 5, 0.8), E('fade', 0, 900));
  const m = 10 * u;
  const glass = c.rect(m, H * 0.3, W - 2 * m, H * 0.62, withAlpha(t.surface, 0.92), 'Frosted card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.9), w: Math.max(2, 0.2 * u) }, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } });
  an(glass, E('rise', 300, 900));
  card(c, s, k, { x: m + 6 * u, w: W - 2 * m - 12 * u, y0: H * 0.3 + 6 * u, y1: H * 0.92 - 6 * u, ns: 8.5, nameFace: s.y.h, bg: t.surface, delay: 800, stacked: true, ampK: 0.6, divider: 'dot' });
  end(c, k, 7000);
}

/** Pressed flower: specimen bloom on vellum with washi tape, handwritten label, card text below. */
export function h6Pressed(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(grain(c, t.ink, 1000, 0.04), E('fade', 0, 500));
  const vw = W * 0.5, vh = H * 0.34, vx = W / 2 - vw / 2, vy = 9 * u;
  an(c.rect(vx, vy, vw, vh, withAlpha(t.surface, 0.9), 'Vellum sheet', { rot: -2, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } }), E('fade', 100, 700));
  const sw = vw * 0.5, sh = vh * 0.84;
  const [stemD, fl] = (() => { const st: Pt[] = [[sw * 0.5, sh], [sw * 0.48, sh * 0.5], [sw * 0.52, sh * 0.24]]; return [branch(st[0]!, st[1]!, st[2]!, 'bay', sw * 0.22, c.r), bloom(sw * 0.5, c.r, 6)]; })();
  an(c.path(vx + vw / 2 - sw / 2, vy + vh * 0.1, sw, sh, stemD, t.leaf, 'Pressed stem', { rot: -2 }), E('rise', 300, 800));
  const D = sw * 0.5, fx = vx + vw / 2 - D / 2 + sw * 0.02, fy = vy + vh * 0.06;
  an([c.path(fx, fy, D, D, fl[0], t.accent2, 'Pressed petals', { rot: -2 }), c.path(fx, fy, D, D, fl[1], mix(t.accent2, t.accent, 0.5), 'Pressed inner', { rot: -2 }), c.path(fx, fy, D, D, fl[2], t.accent, 'Pressed centre', { rot: -2 })], E('pop', 600, 600));
  for (const [x, y, r0] of [[vx - 3 * u, vy - 1 * u, -30], [vx + vw - 9 * u, vy + vh - 3 * u, -30]] as const)
    an(c.path(x, y, 12 * u, 4 * u, tapeD(12 * u, 4 * u), withAlpha(t.accent2, 0.7), 'Washi tape', { rot: r0 }), E('fade', 800, 400));
  const lbl = tx(c, k.labels?.specimen ?? 'gathered for you', { x: vx + vw * 0.48, y: vy + vh - 1 * u, w: vw * 0.62, size: 3.4, face: s.y.s, color: t.muted, name: 'Specimen label', align: 'left', lines: 1, extra: { rot: -4 } });
  if (lbl) { c.overlapOk.add(lbl.id); an(lbl, E('fade', 1000, 500)); }
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: vy + vh + 7 * u, y1: H - 9 * u, ns: 9, delay: 1100 });
  end(c, k, 7500);
}

void pampas; void rays; void rdL; void loop; void details; void circ;
