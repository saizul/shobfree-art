/**
 * W6-A lifestyle posts (1:1 and 4:5): recipe card, journal page with taped photo, travel postcard with stamp,
 * timed ritual, apothecary label, product hang tag, polaroid pair, café menu card, photo / colour split.
 * Original compositions; photos from the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, mix, withAlpha, circ, rr, NONE, ak, geo, by, sty, on, grad, grain, hair, vhair, tt, lockup, block, btn, end, pic, tapeD, F, sprig,
} from './w6a-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const split = (x: string | undefined) => (x ?? '').split('|').map((p) => p.trim());
const HAND = F('caveat', 700, { lineH: 1.05, scale: 1.25 });

/** Recipe card: rounded photo on top, title, time / serves chips, ingredient list in two columns. */
export function a6Recipe(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const phh = H * by(g, 0.4, 0.42, 0.42);
  an(pic(c, k, 0, g.M, g.M, g.w, phh, { radius: 2.4 * u, name: 'Dish photo' }), E('fade', 0, 900));
  const chips = [k.time, k.labels?.serves].filter(Boolean) as string[];
  let x = g.M + 2.4 * u;
  chips.forEach((ch, i) => {
    const o = tt(c, ch, { x: 0, y: g.M + phh - 6.6 * u, w: g.w, size: 2.4, face: s.y.l, color: on(t.surface, t.ink), name: `Chip ${i + 1} text`, lines: 1 })!;
    c.hug(o);
    const p = c.rect(x, o.y - 1 * u, o.w + 3.6 * u, o.h + 2 * u, t.surface, `Chip ${i + 1}`, { radius: (o.h + 2 * u) / 2 });
    o.x = x + 1.8 * u; c.front(o);
    an([p, o], E('pop', 600 + i * 150, 400));
    x += o.w + 5 * u;
  });
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M + phh + 3.6 * u, y1: g.M + phh + by(g, 16, 18, 18) * u, hs: by(g, 5.6, 6.2, 6.6), lines: 2 });
  const list = (k.items ?? []).slice(0, 8), half = Math.ceil(list.length / 2), cw = g.w / 2;
  const y0 = r.bottom + 2.6 * u, rowH = Math.min(7 * u, (H - g.M - 6 * u - y0) / half);
  an(hair(c, g.M, y0 - 1 * u, g.w, t.line, 'List rule'), E('wipe', 900, 500));
  list.forEach((it, i) => {
    const col = i < half ? 0 : 1, row = i % half;
    const xx = g.M + col * cw, yy = y0 + 0.8 * u + row * rowH;
    const dot = c.circle(xx + 0.8 * u, yy + 1.9 * u, 0.6 * u, t.accent, `Bullet ${i + 1}`);
    const o = tt(c, it, { x: xx + 3 * u, y: yy, w: cw - 4 * u, size: by(g, 2.8, 3, 3), face: s.y.b, color: t.ink, name: `Ingredient ${i + 1}`, lines: 1 });
    an([dot, ...(o ? [o] : [])], E('fade', 1100 + i * 90, 400));
  });
  an(tt(c, k.handle, { x: g.M, y: H - g.M - 2 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Handle', align: 'right', lines: 1 }), E('fade', 1900, 400));
  end(c, k, 7000);
}

/** Journal page: ruled paper with a margin line, taped tilted photo, handwritten note, date stamp. */
export function a6Journal(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  const paper = t.dark ? '#f4efe4' : t.surface;
  c.bg(t.bg);
  an(c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, paper, 'Paper', { shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 0.8 * u, blur: 3 * u } }), E('fade', 0, 600));
  let lines = '';
  for (let y = 12 * u; y < H - 5 * u; y += 5.2 * u) lines += rr(0, y, W - 6 * u, 0.12 * u, 0);
  an(c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, lines, withAlpha('#5a7aa6', 0.22), 'Ruled lines'), E('fade', 100, 600));
  an(vhair(c, 12 * u, 3 * u, H - 6 * u, withAlpha('#c0392b', 0.35), 'Margin line'), E('fade', 100, 600));
  const pw = W * by(g, 0.42, 0.48, 0.5), phh = pw * 1.18, px = W - g.M - pw, py = g.M + 2 * u;
  an(c.rect(px - 1.6 * u, py - 1.6 * u, pw + 3.2 * u, phh + 7 * u, '#ffffff', 'Photo border', { rot: 3, shadow: { c: withAlpha('#000000', 0.18), x: 0.4 * u, y: 1 * u, blur: 2 * u } }), E('drop', 300, 700));
  an(pic(c, k, 0, px, py, pw, phh, { name: 'Journal photo' }), E('drop', 300, 700));
  const last = c.page.objects[c.page.objects.length - 1]!; last.rot = 3;
  an(c.path(px + pw / 2 - 6 * u, py - 3.6 * u, 12 * u, 4.4 * u, tapeD(12 * u, 4.4 * u), withAlpha(t.accent2, 0.75), 'Tape', { rot: -6 }), E('pop', 900, 400));
  const ink = '#2b2a28';
  const lx = 15 * u, lw = px - lx - 4 * u;
  const dt = tt(c, k.date, { x: lx, y: g.M + 1 * u, w: lw, size: 2.4, face: s.y.l, color: on(paper, t.accent), name: 'Date', lines: 2 });
  an(dt, E('fade', 400, 400));
  const r = block(c, s, { head: k.head }, { x: lx, w: lw, y0: (dt ? dt.y + dt.h : g.M) + 2.4 * u, y1: py + phh, hs: by(g, 6.6, 7.2, 7.6), hColor: ink, lines: 5, delay: 600, hFace: s.y.i });
  const noteY = Math.max(r.bottom, py + phh + 8 * u) + 3 * u;
  an(tt(c, k.quote ?? k.sub, { x: lx, y: noteY, w: W - lx - g.M, size: by(g, 4.6, 5, 5.4), face: HAND, color: on(paper, '#2c4a7a'), name: 'Handwritten note', lines: 4, maxH: H - g.M - 6 * u - noteY }), E('fade', 1300, 900));
  an(tt(c, k.handle, { x: lx, y: H - g.M - 3 * u, w: W - lx - g.M, size: 2.3, face: s.y.l, color: on(paper, '#555555'), name: 'Handle', align: 'right', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7000);
}

/** Travel postcard: photo panel, perforated stamp with a second photo, postmark rings, message and address lines. */
export function a6Postcard(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 5);
  c.bg(t.bg);
  grain(c, t.ink, 600, 0.05);
  const tall = g.tall;
  const pw = tall ? g.w : g.w * 0.48, phh = tall ? H * 0.42 : H - 2 * g.M;
  an(pic(c, k, 0, g.M, g.M, pw, phh, { name: 'Postcard photo' }), E('fade', 0, 900));
  an(tt(c, k.kicker, { x: g.M + 2.4 * u, y: g.M + phh - 6.4 * u, w: pw - 4.8 * u, size: 2.6, face: s.y.l, color: '#ffffff', name: 'Greetings', lines: 2, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.8 * u, radius: 0.3 * u } } }), E('rise', 500, 500));
  const rx = tall ? g.M : g.M + pw + 4 * u, ry = tall ? g.M + phh + 4 * u : g.M, rw = tall ? g.w : W - g.M - rx, rh = tall ? H - g.M - ry : phh;
  const SW = by(g, 15, 16, 16) * u, SH = SW * 1.2, sx = rx + rw - SW, sy = ry;
  let perf = '';
  const pr = 0.7 * u;
  for (let x = sx + pr; x < sx + SW; x += 2.2 * u) perf += circ(x - sx, 0, pr) + circ(x - sx, SH, pr);
  for (let y = sy + pr; y < sy + SH; y += 2.2 * u) perf += circ(0, y - sy, pr) + circ(SW, y - sy, pr);
  const stamp = c.rect(sx, sy, SW, SH, '#ffffff', 'Stamp', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1 * u } });
  const holes = c.path(sx, sy, SW, SH, perf, t.bg, 'Stamp perforation');
  const sp = pic(c, k, 1, sx + 1.4 * u, sy + 1.4 * u, SW - 2.8 * u, SH - 2.8 * u, { name: 'Stamp photo' });
  an([stamp, holes, sp], E('pop', 600, 600));
  const pm = 13 * u;
  an(c.path(sx - pm * 0.75, sy + SH * 0.45, pm, pm, circ(pm / 2, pm / 2, pm / 2) + circ(pm / 2, pm / 2, pm / 2 - 0.3 * u).replace(/A/g, 'A') , NONE, 'Postmark', { stroke: { c: withAlpha(t.ink, 0.45), w: Math.max(2, 0.2 * u) } }), E('fade', 900, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: rx, w: rw - SW - 4 * u, y0: ry, y1: ry + rh * 0.62, hs: by(g, 5.6, 6.4, 6.8), italicHead: true, lines: 4, delay: 700 });
  let y = Math.max(r.bottom, sy + SH) + 5 * u;
  [k.name, k.place, k.web].filter(Boolean).forEach((v, i) => {
    an(hair(c, rx, y + 4 * u, rw, t.line, `Address line ${i + 1}`), E('wipe', 1400 + i * 150, 400));
    an(tt(c, v, { x: rx, y: y + 0.4 * u, w: rw, size: 2.6, face: HAND, color: t.ink, name: `Address ${i + 1}`, lines: 1 }), E('fade', 1500 + i * 150, 400));
    y += 6.4 * u;
  });
  end(c, k, 7000);
}

/** Timed ritual: thin serif times down the left with steps, round photo, soft gradient, brand. */
export function a6Ritual(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 180));
  const D = W * by(g, 0.36, 0.4, 0.42);
  an(pic(c, k, 0, W - g.M - D, g.M, D, D, { frame: 'circle', name: 'Ritual photo' }), E('pop', 200, 800));
  an(c.circle(W - g.M - D / 2, g.M + D / 2, D / 2 + 1.6 * u, NONE, 'Photo ring', { stroke: { c: t.accent, w: Math.max(1.5, 0.14 * u) } }), E('fade', 600, 600), loop('breathe', 3600));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w - D - 4 * u, y0: g.M, y1: g.M + D, anchor: 'middle', hs: by(g, 6.4, 7.2, 7.6), lines: 4 });
  const list = (k.items ?? []).slice(0, 5);
  const y0 = Math.max(r.bottom, g.M + D) + 5 * u, step = (H - g.M - y0) / Math.max(1, list.length);
  list.forEach((it, i) => {
    const [time, what] = split(it);
    const y = y0 + i * step;
    const a = tt(c, time, { x: g.M, y, w: 18 * u, size: by(g, 4.6, 5, 5.4), face: s.y.i, color: ak(s, t.bg2, 3), name: `Time ${i + 1}`, lines: 1 });
    const b = tt(c, what, { x: g.M + 20 * u, y: y + 0.8 * u, w: g.w - 20 * u, size: by(g, 3.1, 3.3, 3.4), face: s.y.b, color: t.ink, name: `Step ${i + 1}`, lines: 2 });
    const ln = hair(c, g.M + 20 * u, y + step - 2 * u, g.w - 20 * u, t.line, `Step rule ${i + 1}`);
    an([...(a ? [a] : []), ...(b ? [b] : []), ln], E('fade', 900 + i * 200, 500));
  });
  end(c, k, 7500);
}

/** Apothecary label: tinted bottle-label panel with a scalloped double border, number, product name, sprigs, notes. */
export function a6Label(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 10);
  c.bg(t.bg);
  grain(c, t.dark ? '#ffffff' : t.ink, 700, 0.06);
  const lw = W * 0.72, lh = H * by(g, 0.78, 0.76, 0.74), lx = (W - lw) / 2, ly = (H - lh) / 2;
  an(c.rect(lx, ly, lw, lh, t.surface, 'Label', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 1.4 * u, blur: 4 * u } }), E('rise', 0, 800));
  an(c.rect(lx + 2 * u, ly + 2 * u, lw - 4 * u, lh - 4 * u, NONE, 'Label border', { radius: 3 * u, stroke: { c: t.accent, w: Math.max(2, 0.24 * u) } }), E('fade', 400, 600));
  an(c.rect(lx + 3.2 * u, ly + 3.2 * u, lw - 6.4 * u, lh - 6.4 * u, NONE, 'Label inner border', { radius: 2.4 * u, stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(1.5, 0.12 * u) } }), E('fade', 500, 600));
  const ix = lx + 7 * u, iw = lw - 14 * u;
  const ink = on(t.surface, t.ink), acc = on(t.surface, t.accent, 3);
  an(tt(c, k.labels?.no ?? 'No. 01', { x: ix, y: ly + 7 * u, w: iw, size: 2.6, face: s.y.l, color: acc, name: 'Number', align: 'center', lines: 1 }), E('fade', 700, 400));
  const sw = 10 * u, sh = 16 * u;
  an(c.path(W / 2 - sw / 2, ly + 11.4 * u, sw, sh, sprig(sw, sh, 5), withAlpha(t.accent, 0.7), 'Sprig'), E('rise', 800, 700));
  const r = block(c, s, { kicker: k.brand, head: k.head, sub: k.sub }, { x: ix, w: iw, y0: ly + 11.4 * u + sh + 2 * u, y1: ly + lh - 24 * u, anchor: 'middle', align: 'center', hs: by(g, 6.8, 7.4, 7.8), hColor: ink, sColor: on(t.surface, t.muted), kColor: acc, lines: 3, delay: 900, bg: t.surface });
  an(hair(c, W / 2 - 6 * u, r.bottom + 3 * u, 12 * u, acc, 'Label rule'), E('wipe', 1500, 400));
  an(tt(c, (k.items ?? []).join('  ·  '), { x: ix, y: r.bottom + 5 * u, w: iw, size: 2.3, face: s.y.l, color: ink, name: 'Notes', align: 'center', lines: 2, maxH: ly + lh - 11 * u - r.bottom - 5 * u }), E('fade', 1700, 500));
  an(tt(c, k.price, { x: ix, y: ly + lh - 9.4 * u, w: iw, size: 2.6, face: s.y.l, color: acc, name: 'Volume', align: 'center', lines: 1 }), E('fade', 1900, 400));
  end(c, k, 7000);
}

/** Hang tag: photo on the left, kraft tag with eyelet and string on the right, product, price, note. */
export function a6Hangtag(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  an(pic(c, k, 0, 0, 0, W * 0.5, H, { name: 'Product photo' }), E('fade', 0, 900));
  const tw = W * 0.38, th = H * by(g, 0.62, 0.6, 0.58), tx = W * 0.56, ty = H * 0.24;
  const cut = tw * 0.22;
  const tagD = `M${n1(cut)} 0H${n1(tw)}V${n1(th)}H0V${n1(cut)}Z`;
  const kraft = t.dark ? '#d9c3a0' : mix(t.surface, '#c8a978', 0.35);
  an(c.path(W * 0.3, ty + cut * 0.4, tx - W * 0.3 + 2 * u, 1.2 * u, `M0 ${n1(0.6 * u)}Q${n1((tx - W * 0.3) / 2)} ${n1(-6 * u)} ${n1(tx - W * 0.3 + 2 * u)} ${n1(0.6 * u)}`, NONE, 'String', { stroke: { c: t.ink, w: Math.max(2, 0.2 * u) } }), E('fade', 300, 500));
  const tag = c.path(tx, ty, tw, th, tagD, kraft, 'Tag', { rot: -4, shadow: { c: withAlpha('#000000', 0.2), x: 0.6 * u, y: 1.2 * u, blur: 2.4 * u } });
  const eye = c.circle(tx + cut * 0.75, ty + cut * 0.75, 1.4 * u, t.bg, 'Eyelet', { stroke: { c: mix(kraft, '#000000', 0.3), w: Math.max(2, 0.3 * u) } });
  an([tag, eye], E('drop', 200, 800), loop('wobble', 4000));
  const ink = on(kraft, t.ink);
  const ix = tx + 4 * u, iw = tw - 8 * u;
  const objs: (Obj | null)[] = [];
  objs.push(tt(c, k.brand, { x: ix, y: ty + cut + 3 * u, w: iw, size: 2.4, face: s.y.l, color: ink, name: 'Brand', lines: 1, extra: { rot: -4 } }));
  const hd = tt(c, k.head, { x: ix, y: ty + cut + 8 * u, w: iw, size: by(g, 5.4, 6, 6.4), face: s.y.h, color: ink, name: 'Product name', lines: 3, extra: { rot: -4 } });
  objs.push(hd);
  const py = (hd ? hd.y + hd.h : ty + th * 0.5) + 3 * u;
  objs.push(tt(c, k.price, { x: ix, y: py, w: iw, size: by(g, 6.6, 7.4, 7.6), face: s.y.h, color: ink, name: 'Price', lines: 1, extra: { rot: -4 } }));
  objs.push(tt(c, k.sub, { x: ix, y: py + 10 * u, w: iw, size: 2.4, face: s.y.b, color: ink, name: 'Note', lines: 3, maxH: ty + th - py - 12 * u, extra: { rot: -4 } }));
  objs.filter(Boolean).forEach((o, i) => { c.overlapOk.add(o!.id); an(o, E('fade', 900 + i * 150, 500)); });
  an(tt(c, k.kicker, { x: W * 0.54, y: g.M, w: W * 0.46 - g.M, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 2 }), E('fade', 400, 400));
  btn(c, s, k.cta, W * 0.56, H - g.M - 7 * u, { delay: 1800 });
  end(c, k, 7000);
}

/** Polaroid pair: two tilted instant prints with handwritten captions on a soft field, headline and footer. */
export function a6Polaroids(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  grain(c, t.ink, 600, 0.05);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.27, 0.25, 0.25), align: 'center', anchor: 'middle', hs: by(g, 6.4, 7.2, 7.6), lines: 2 });
  const pw = W * by(g, 0.4, 0.43, 0.45), pad = 2.2 * u, ph0 = pw - 2 * pad, ph = ph0 + pad + 9 * u;
  const spots: [number, number, number][] = [[W * 0.1, r.bottom + 5 * u, -6], [W * 0.9 - pw, r.bottom + by(g, 10, 14, 16) * u, 5]];
  spots.forEach(([x, y, rot], i) => {
    const card = c.rect(x, y, pw, ph, '#fffdf8', `Polaroid ${i + 1}`, { rot, shadow: { c: withAlpha('#000000', 0.2), x: 0.4 * u, y: 1.2 * u, blur: 2.6 * u } });
    const p = pic(c, k, i, x + pad, y + pad, ph0, ph0, { name: `Polaroid ${i + 1} photo` });
    p.rot = rot;
    // caption box shares the card's centre so it rotates with it
    const cap = tt(c, k.items?.[i], { x: x + pad, y: y + pad + ph0 + 1.4 * u, w: ph0, size: 4, face: HAND, color: '#2b2a28', name: `Caption ${i + 1}`, align: 'center', lines: 1 });
    if (cap) { cap.rot = rot; const cx = x + pw / 2, cy = y + ph / 2, a = (rot * Math.PI) / 180, ox = cap.x + cap.w / 2 - cx, oy = cap.y + cap.h / 2 - cy; cap.x = Math.round((cx + ox * Math.cos(a) - oy * Math.sin(a) - cap.w / 2) * 100) / 100; cap.y = Math.round((cy + ox * Math.sin(a) + oy * Math.cos(a) - cap.h / 2) * 100) / 100; }
    an([card, p, ...(cap ? [cap] : [])], E('drop', 500 + i * 300, 700));
  });
  an(tt(c, [k.date, k.web ?? k.handle].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 1, extra: { bgBox: { c: t.bg, pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 1500, 400));
  end(c, k, 7000);
}

/** Café menu card: photo strip, serif title, dotted price list with notes, small footer. */
export function a6Menu(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const sh = H * by(g, 0.24, 0.26, 0.26);
  an(pic(c, k, 0, 0, 0, W, sh, { name: 'Menu photo' }), E('fade', 0, 900));
  an(c.rect(0, sh, W, 1 * u, t.accent, 'Photo edge'), E('wipe', 300, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: sh + 4 * u, y1: sh + by(g, 20, 22, 22) * u, align: 'center', hs: by(g, 5.8, 6.6, 7), lines: 1 });
  const list = (k.items ?? []).slice(0, 6);
  const y0 = r.bottom + 3.4 * u, rh = Math.min(13 * u, (H - g.M - 5 * u - y0) / Math.max(1, list.length));
  list.forEach((it, i) => {
    const [name, price, note] = split(it);
    const y = y0 + i * rh;
    const a = tt(c, name, { x: g.M, y, w: g.w * 0.7, size: by(g, 3.4, 3.8, 3.8), face: s.y.h, color: t.ink, name: `Dish ${i + 1}`, lines: 1 });
    const b = tt(c, price, { x: g.M + g.w * 0.75, y, w: g.w * 0.25, size: by(g, 3.4, 3.8, 3.8), face: s.y.h, color: ak(s, t.bg, 3), name: `Price ${i + 1}`, align: 'right', lines: 1 });
    const parts: Obj[] = [];
    if (a && b) {
      c.hug(a); c.hug(b);
      let d = '';
      for (let x = a.x + a.w + 1.6 * u; x < b.x - 1.4 * u; x += 1.3 * u) d += circ(x - g.M, 0.3 * u, 0.2 * u);
      if (d) parts.push(c.path(g.M, y + a.h * 0.68, g.w, 0.6 * u, d, t.line, `Leader ${i + 1}`));
      parts.push(a, b);
    }
    const n = tt(c, note, { x: g.M, y: (a ? a.y + a.h : y) + 0.2 * u, w: g.w * 0.8, size: 2.6, face: s.y.b, color: t.muted, name: `Dish note ${i + 1}`, lines: 1 });
    if (n) parts.push(n);
    an(parts, E('fade', 800 + i * 150, 400));
  });
  an(tt(c, [k.time, k.place].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7000);
}

/** Photo / colour split: half photo, half colour block with a big serif headline, details and button. */
export function a6Split(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  const tall = g.tall, flip = k.labels?.flip === '1';
  c.bg(t.bg);
  const px = tall ? 0 : flip ? W / 2 : 0, py = tall ? (flip ? H * 0.5 : 0) : 0, pw = tall ? W : W / 2, phh = tall ? H * 0.5 : H;
  an(pic(c, k, 0, px, py, pw, phh, { name: 'Split photo' }), E(tall ? 'drop' : flip ? 'pan-right' : 'pan', 0, 900));
  const bx = tall ? 0 : flip ? 0 : W / 2, byy = tall ? (flip ? 0 : H * 0.5) : 0, bw = tall ? W : W / 2, bh = tall ? H * 0.5 : H;
  an(c.rect(bx, byy, bw, bh, t.bg, 'Colour block'), E('fade', 0, 500));
  const ix = bx + 6 * u, iw = bw - 12 * u;
  an(lockup(c, k.brand, ix, byy + 6 * u, t.ink, s, { size: 2.2 }), E('fade', 200, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: ix, w: iw, y0: byy + 14 * u, y1: byy + bh - 16 * u, anchor: 'middle', hs: by(g, 6.6, 7.4, 7.8), lines: 4 });
  void r;
  btn(c, s, k.cta, ix, byy + bh - 13 * u, { delay: 1500 });
  an(tt(c, k.web, { x: ix, y: byy + bh - 5.4 * u, w: iw, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 7000);
}
void loop; void grain;
