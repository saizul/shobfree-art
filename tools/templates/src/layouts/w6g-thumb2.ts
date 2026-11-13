/**
 * W6-G YouTube thumbnails II (1280 × 720): candlestick chart, polaroid collage, Swiss numeral, reaction arrow,
 * duotone photo, cinema letterbox, interview arches, three steps, podium ranks, magazine cover, explainer split.
 * Original compositions; people slots are empty drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  E, an, loop, withAlpha, mix, NONE, ak, on, grain, hair, end, sg, big, barBehind, chip6, tx6, vmid, scrim, bleed6, shot6, face6,
  acc3, rd6, lab6, parts, P, stag, rr, candlesD, archM, curvedArrowD,
} from './w6g-kit.ts';

/** Candles: dark market board, candlestick series with a level line + price tag, title top left. */
export function g6ThCandles(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  c.path(0, 0, W, H, P.gridD(W, H, 7 * u, Math.max(1, 0.1 * u)), withAlpha(t.ink, 0.05), 'Chart grid');
  const up = '#2ecc8f', dn = '#ff5f6d';
  const n = 12, vals: [number, number, number, number][] = [];
  let v = Number(lab6(k, 'dir', '1')) > 0 ? 0.14 : 0.82;
  for (let i = 0; i < n; i++) {
    const trend = Number(lab6(k, 'dir', '1')) * 0.055, o = v, cl = Math.max(0.06, Math.min(0.9, v + trend + (c.r() - 0.42) * 0.14));
    vals.push([o, cl, Math.max(o, cl) + c.r() * 0.05, Math.min(o, cl) - c.r() * 0.05]);
    v = cl;
  }
  const cx = W * 0.42, cy = H * 0.2, cw = W - cx - M, ch = H - cy - M - 2 * u;
  const [ud, dd] = candlesD(cw, ch, vals);
  an(c.path(cx, cy, cw, ch, ud, up, 'Up candles'), E('wipe', 300, 900));
  an(c.path(cx, cy, cw, ch, dd, dn, 'Down candles'), E('wipe', 300, 900));
  const ly = cy + ch * (1 - vals[n - 1]![1]);
  let dash = '';
  for (let x = 0; x < W - M - 16 * u; x += 2.4 * u) dash += rr(x, 0, 1.4 * u, 0.3 * u, 0);
  an(c.path(M, ly, W - M - 16 * u, 0.3 * u, dash, withAlpha(t.ink, 0.5), 'Level line'), E('fade', 900, 400));
  const tag = chip6(c, lab6(k, 'price', '+12.4%'), W - M, ly - 2.6 * u, 3, Number(lab6(k, 'dir', '1')) > 0 ? up : dn, { anchor: 'right', name: 'Price tag', fg: '#0b1410', radius: 0.8, face: s.y.h });
  if (tag) an(tag, E('pop', 1100, 400), loop('pulse', 2000));
  const ck = chip6(c, k.kicker, M, M, 2.5, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true });
  if (ck) an(ck, E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 7 * u, W * 0.5, H - M - 10 * u, { size: 17, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top' });
  stag(ti.objs, 'rise', 150, 130, 600);
  an(tx6(c, k.note ?? 'General information, not financial advice', M, H - M - 3 * u, W * 0.36, 2.3, t.muted, s.y.b, { name: 'Disclaimer', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 6000);
}

/** Collage: kraft board, three taped polaroids at angles, heavy title + script second line. */
export function g6ThCollage(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  grain(c, t.dark ? '#ffffff' : '#3a2a18', 1100, 0.08);
  const cards: [number, number, number, number][] = [[W * 0.62, H * 0.33, 33 * u, -7], [W * 0.85, H * 0.36, 31 * u, 6], [W * 0.73, H * 0.7, 30 * u, -2]];
  cards.forEach(([cx, cy, w, rot], i) => {
    const h = w * 1.18, pad = 1.6 * u;
    const card = c.rect(cx - w / 2, cy - h / 2, w, h, '#fbfaf7', `Polaroid ${i + 1}`, { rot, shadow: { c: withAlpha('#000000', 0.28), x: 0, y: 1 * u, blur: 3 * u } });
    const pw = w - 2 * pad, ph = pw;
    const pcx = cx + Math.sin((-rot * Math.PI) / 180) * 0 , pcy = cy - (h / 2 - pad - ph / 2);
    const [qx, qy] = P.rotP([pcx, pcy], [cx, cy], rot);
    const pic = shot6(c, k, i, qx - pw / 2, qy - ph / 2, pw, ph, 'rect', { rot, name: `Photo ${i + 1}` });
    const [tx, ty] = P.rotP([cx, cy - h / 2], [cx, cy], rot);
    const tape = c.rect(tx - 5 * u, ty - 1.8 * u, 10 * u, 3.6 * u, withAlpha(t.accent2, 0.7), `Tape ${i + 1}`, { rot: rot + (i % 2 ? 6 : -5) });
    an([card, pic, tape], E('drop', 200 + i * 200, 600));
  });
  const ti = big(c, k.head, M, M + 4 * u, W * 0.46, H * 0.62, { size: 18, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'bottom' });
  stag(ti.objs, 'rise', 100, 130, 600);
  const sc = tx6(c, k.sub, M, H * 0.64, W * 0.44, 8, ak(s, t.bg, 3), s.y.s, { name: 'Script line', lines: 1 });
  an(sc, E('fade', 800, 600));
  an(tx6(c, k.handle, M, H - M - 3 * u, W * 0.4, 2.5, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 1100, 400));
  end(c, k, 6000);
}

/** Swiss: giant numeral column, hairline grid, right-aligned title, small square photo. */
export function g6ThSwiss(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg(t.bg);
  const num = tx6(c, lab6(k, 'n', '07'), M - 1 * u, 0, W * 0.44, 62, acc3(s), s.y.h, { name: 'Numeral', lines: 1 });
  if (num) { vmid(num, H * 0.5); an(num, E('rise', 0, 800)); }
  const vx = W * 0.47;
  an(c.rect(vx, M, Math.max(1.5, 0.15 * u), H - 2 * M, t.ink, 'Column rule'), E('wipe', 200, 600));
  for (let i = 1; i < 4; i++) c.rect(vx + 2 * u, M + (i * (H - 2 * M)) / 4, W - vx - M - 2 * u, Math.max(1, 0.08 * u), withAlpha(t.ink, 0.18), `Grid line ${i}`);
  an(tx6(c, k.kicker, vx + 3 * u, M, W * 0.3, 2.6, t.ink, s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 300, 400));
  an(tx6(c, lab6(k, 'date'), W - M - W * 0.2, M, W * 0.2, 2.6, t.muted, s.y.l, { name: 'Date', align: 'right', lines: 1 }), E('fade', 300, 400));
  const ti = big(c, k.head, vx + 3 * u, M + 8 * u, W - vx - M - 3 * u, H * 0.68, { size: 16, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', gap: 0.8 });
  stag(ti.objs, 'rise', 400, 130, 600);
  const ps = 22 * u;
  an(shot6(c, k, 0, W - M - ps, H - M - ps, ps, ps, 'rect', { name: 'Photo' }), E('fade', 800, 600));
  an(tx6(c, k.sub, vx + 3 * u, H - M - 9 * u, W - vx - M - ps - 6 * u, 2.8, t.muted, s.y.b, { name: 'Subheading', lines: 3 }), E('fade', 1000, 400));
  end(c, k, 6000);
}

/** Reaction: big circular drop-in frame, curved arrow pointing at an object card, burst with exclamation. */
export function g6ThReact(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg({ t: 'radial', cx: 0.25, cy: 0.8, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  c.path(0, 0, W, H, P.stripesD(W, H, 5 * u, 1.2 * u, 1), withAlpha(t.ink, 0.04), 'Stripes');
  const D = H * 0.66;
  an(c.circle(M + D / 2 - 2 * u, H - D / 2 + 6 * u, D / 2 + 1.6 * u, t.accent, 'Frame ring'), E('pop', 0, 600));
  an(face6(c, M - 2 * u, H - D + 6 * u, D, D, 'circle', { name: 'Your photo frame' }), E('pop', 100, 600));
  const ox = W * 0.6, oy = H * 0.4, ow = W - ox - M, oh = H - oy - M;
  an(c.rect(ox - 1.2 * u, oy - 1.2 * u, ow + 2.4 * u, oh + 2.4 * u, t.surface, 'Object card', { radius: 2.6 * u, rot: 3, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 4 * u } }), E('pop', 300, 600));
  an(shot6(c, k, 0, ox, oy, ow, oh, 'rounded', { rot: 3, radius: 2 * u, name: 'Object photo' }), E('pop', 350, 600));
  const aw = W * 0.22, ah = H * 0.26;
  an(c.path(W * 0.38, H * 0.52, aw, ah, curvedArrowD(aw, ah, 0.11), t.accent2, 'Curved arrow', { stroke: { c: t.ink, w: 0.35 * u } }), E('wipe', 700, 500));
  const ti = big(c, k.head, M, M - 1 * u, W * 0.92, H * 0.36, { size: 22, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', stroke: { c: t.bg, w: 0 }, shadow: { c: withAlpha('#000000', t.dark ? 0.5 : 0.15), x: 0.5 * u, y: 0.5 * u, blur: 0 } });
  stag(ti.objs, 'stomp', 200, 120, 500);
  const BD = 15 * u, bx = ox - BD * 0.45, by = oy + oh - BD * 0.7;
  an(c.path(bx, by, BD, BD, P.burstD(BD, BD, 12, 0.76), t.accent, 'Burst', { rot: -8 }), E('pop', 900, 400), loop('pulse', 1600));
  const bt = tx6(c, lab6(k, 'tag', '?!'), bx, 0, BD, 6, on(t.accent, t.onAccent), s.y.h, { name: 'Burst text', align: 'center', lines: 1, extra: { rot: -8 } });
  vmid(bt, by + BD / 2);
  if (bt) { c.overlapOk.add(bt.id); an(bt, E('pop', 1000, 400)); }
  end(c, k, 6000);
}

/** Duotone: greyscale photo tinted with the accent (multiply), outlined echo behind a massive bottom title. */
export function g6ThDuo(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg(t.accent);
  const ph = bleed6(c, k, 0, 0, 0, W, H, [t.bg2, t.accent], { gray: true });
  an(ph, E('fade', 0, 800));
  an(c.rect(0, 0, W, H, t.accent, 'Duotone tint', { blend: 'multiply', opacity: 0.9 } as never), E('fade', 0, 600));
  an(scrim(c, 0, H * 0.3, W, H * 0.7, t.bg, 0, 0.92, 0.45, 'Bottom shade'), E('fade', 100, 600));
  const ti = big(c, k.head, M, H * 0.42, W - 2 * M, H - M - 2 * u, { size: 22, color: t.ink, mark: on(t.bg, t.accent2, 3), face: s.y.h, anchor: 'bottom', upper: true, gap: 0.2 });
  const first = ti.objs[0];
  if (first) an(c.rect(M, first.y - 3 * u, 18 * u, 1.1 * u, on(t.bg, t.accent2, 3), 'Title bar'), E('wipe', 300, 500));
  stag(ti.objs, 'rise', 200, 130, 600);
  const ck = chip6(c, k.kicker, M, M, 2.6, t.bg, { name: 'Kicker', fg: t.ink, upper: true });
  if (ck) an(ck, E('fade', 0, 400));
  const ep = chip6(c, lab6(k, 'n'), W - M, M, 2.6, withAlpha(t.bg, 0.85), { anchor: 'right', name: 'Episode', fg: t.ink, upper: true, stroke: { c: withAlpha(t.ink, 0.5), w: 0.2 * u } });
  if (ep) an(ep, E('fade', 200, 400));
  end(c, k, 6000);
}

/** Cinema: full photo, letterbox bars, spaced-caps title on a soft vignette, credit line in the bottom bar. */
export function g6ThCinema(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u, bar = H * 0.13;
  c.bg('#050505');
  an(bleed6(c, k, 0, 0, bar, W, H - 2 * bar, ['#1a1a1a', '#333333']), E('fade', 0, 900));
  an(c.rect(0, bar, W, H - 2 * bar, { t: 'radial', cx: 0.5, cy: 0.55, r: 0.7, stops: [{ o: 0, c: withAlpha('#000000', 0.62) }, { o: 1, c: withAlpha('#000000', 0.25) }] }, 'Vignette'), E('fade', 0, 600));
  c.rect(0, 0, W, bar, '#050505', 'Top bar');
  c.rect(0, H - bar, W, bar, '#050505', 'Bottom bar');
  const gold = mix(t.accent, '#ffffff', 0.1);
  an(tx6(c, k.kicker, M, bar / 2 - 1.6 * u, W - 2 * M, 2.8, rd6('#050505', gold), s.y.l, { name: 'Kicker', align: 'center', lines: 1, ls: 0.4 }), E('fade', 200, 600));
  const ti = big(c, k.head, M * 3, bar + 3 * u, W - 6 * M, H - bar - 3 * u, { size: 15, color: '#ffffff', face: s.y.h, align: 'center', anchor: 'middle', upper: true, gap: 0.6, mark: rd6('#000000', gold, 3) });
  stag(ti.objs, 'fade', 400, 250, 900);
  const lw = 16 * u;
  an(c.rect(W / 2 - lw / 2, (ti.bottom || H / 2) + 2.6 * u, lw, Math.max(2, 0.2 * u), gold, 'Title rule'), E('wipe', 1100, 500));
  an(tx6(c, k.sub, M, H - bar / 2 - 1.6 * u, W - 2 * M, 2.6, '#d9d4cc', s.y.l, { name: 'Credit line', align: 'center', lines: 1, ls: 0.3 }), E('fade', 1300, 500));
  grain(c, '#ffffff', 800, 0.05);
  end(c, k, 6500);
}

/** Interview: two arch drop-in frames with name tags, quote mark + title on the left. */
export function g6ThInterview(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  an(c.rect(W * 0.46, 0, W * 0.54, H, t.bg2, 'Right panel'), E('fade', 0, 500));
  const aw = W * 0.21, ah = H * 0.7, gap = 2.5 * u, x0 = W - M - 2 * aw - gap, y0 = H * 0.1;
  const names = parts(k.name ?? 'Host|Guest'), roles = parts(k.role ?? '');
  [0, 1].forEach((i) => {
    const x = x0 + i * (aw + gap), y = y0 + (i ? 5 * u : 0);
    an(c.path(x + 1.4 * u, y + 1.4 * u, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, i ? t.accent2 : t.accent, `Arch shadow ${i + 1}`), E('rise', 100 + i * 150, 600));
    an(face6(c, x, y, aw, ah, 'rect', { name: `Guest frame ${i + 1}`, mask: archM(aw, ah) }), E('rise', 200 + i * 150, 600));
    const nm = chip6(c, names[i], x + aw / 2, y + ah - 9 * u, 3.4, t.ink, { anchor: 'center', name: `Name ${i + 1}`, fg: rd6(t.ink, t.bg), face: s.y.h });
    if (nm) an(nm, E('rise', 700 + i * 150, 400));
    an(tx6(c, roles[i], x, y + ah + 1.4 * u, aw, 2.4, t.muted, s.y.l, { name: `Role ${i + 1}`, align: 'center', lines: 1 }), E('fade', 900 + i * 150, 400));
  });
  an(tx6(c, '“', M - 1 * u, M - 4 * u, 20 * u, 17, acc3(s), s.y.h, { name: 'Quote mark', lines: 1 }), E('pop', 0, 500));
  const ti = big(c, k.head, M, M + 17 * u, W * 0.4, H - M - 11 * u, { size: 15, color: t.ink, mark: acc3(s), face: s.y.i, anchor: 'top', gap: 0.8 });
  stag(ti.objs, 'rise', 300, 130, 600);
  const ep = chip6(c, k.kicker, M, H - M - 6 * u, 2.6, t.accent, { name: 'Episode chip', fg: on(t.accent, t.onAccent), upper: true });
  if (ep) an(ep, E('fade', 1000, 400));
  end(c, k, 6000);
}

/** Three steps: title band, three numbered cards with icons joined by chevrons. */
export function g6ThSteps(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg(t.bg);
  const ck = chip6(c, k.kicker, M, M, 2.6, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true });
  if (ck) an(ck, E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 6 * u, W - 2 * M, H * 0.44, { size: 14, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 100, 130, 600);
  const items = (k.items ?? []).slice(0, 3), icons = k.icons ?? [];
  const y = H * 0.5, h = H - y - M, gap = 6 * u, w = (W - 2 * M - 2 * gap) / 3;
  items.forEach((it, i) => {
    const x = M + i * (w + gap), fill = i === 2 ? t.accent : t.surface, ink = i === 2 ? on(t.accent, t.onAccent) : rd6(t.surface, t.ink);
    const card = c.rect(x, y, w, h, fill, `Step card ${i + 1}`, { radius: 2.6 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 3 * u } });
    const nm = tx6(c, String(i + 1).padStart(2, '0'), x + 3 * u, y + 2.4 * u, 14 * u, 8, i === 2 ? ink : ak(s, t.surface, 3), s.y.h, { name: `Step number ${i + 1}`, lines: 1 });
    const ic = icons[i] ? c.icon(icons[i]!, x + w - 10.5 * u, y + 3 * u, 7.5 * u, ink, `Step icon ${i + 1}`) : null;
    const tx = tx6(c, it, x + 3 * u, y + h - 12 * u, w - 6 * u, 5.2, ink, { ...s.y.b, weight: 700 }, { name: `Step ${i + 1}`, lines: 2 });
    if (tx) tx.y = Math.round((y + h - 2.6 * u - tx.h) * 100) / 100;
    an([card, ...(nm ? [nm] : []), ...(ic ? [ic] : []), ...(tx ? [tx] : [])], E('rise', 500 + i * 220, 550));
    if (i < 2) an(c.path(x + w + gap * 0.18, y + h / 2 - 2.4 * u, gap * 0.64, 4.8 * u, P.chevronsD(gap * 0.64, 4.8 * u, 1, 1.1 * u), acc3(s), `Chevron ${i + 1}`), E('fade', 700 + i * 220, 400));
  });
  end(c, k, 6500);
}

/** Podium: 2-1-3 podium blocks with numerals and round drop-in/product frames on top, title above. */
export function g6ThPodium(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg({ t: 'radial', cx: 0.65, cy: 0.35, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  c.path(0, 0, W, H, P.dotsD(W, H, 3.6 * u, 0.3 * u), withAlpha(t.ink, 0.07), 'Dots');
  const ti = big(c, k.head, M, M, W * 0.4, H - M - 8 * u, { size: 17, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 0, 130, 600);
  an(tx6(c, k.handle, M, H - M - 3 * u, W * 0.4, 2.4, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 1000, 400));
  const order = [1, 0, 2], heights = [0.42, 0.3, 0.22], cols = [t.accent, mix(t.surface, t.accent2, 0.35), mix(t.surface, t.accent2, 0.15)];
  const bx0 = W * 0.46, bw = (W - bx0 - M) / 3;
  order.forEach((rank, slot) => {
    const bh = H * heights[rank]!, x = bx0 + slot * bw, y = H - bh;
    const block = c.rect(x + 0.4 * u, y, bw - 0.8 * u, bh, cols[rank]!, `Podium ${rank + 1}`, { radius: 1.2 * u });
    const num = tx6(c, String(rank + 1), x, y + 2 * u, bw, 10, rd6(cols[rank]!, t.ink, 3), s.y.h, { name: `Rank ${rank + 1}`, align: 'center', lines: 1 });
    an([block, ...(num ? [num] : [])], E('rise', 300 + slot * 150, 600));
    const D = bw * (rank === 0 ? 0.86 : 0.74), cx = x + bw / 2, cy = y - D / 2 - 2 * u;
    an(c.circle(cx, cy, D / 2 + 0.8 * u, rank === 0 ? t.accent : t.surface, `Ring ${rank + 1}`), E('pop', 700 + slot * 150, 450));
    an(shot6(c, k, rank, cx - D / 2, cy - D / 2, D, D, 'circle', { name: `Pick ${rank + 1}` }), E('pop', 750 + slot * 150, 450));
    if (rank === 0) an(c.icon('lucide:crown', cx - 3.5 * u, cy - D / 2 - 8 * u, 7 * u, acc3(s), 'Crown'), E('drop', 1200, 500), loop('hop', 1800));
  });
  end(c, k, 6000);
}

/** Magazine: masthead across the top, full photo, cover lines over a side shade, issue tag. */
export function g6ThMag(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg(t.bg);
  an(bleed6(c, k, 0, 0, 0, W, H, [t.bg2, t.accent2]), E('fade', 0, 900));
  an(scrim(c, 0, 0, W * 0.62, H, t.bg, 90, 0.94, 0.5, 'Side shade'), E('fade', 0, 600));
  an(scrim(c, 0, 0, W, H * 0.36, t.bg, 180, 0.85, 0.35, 'Top shade'), E('fade', 0, 600));
  const mast = tx6(c, k.brand, M, M - 2 * u, W * 0.7, 17, t.ink, s.y.h, { name: 'Masthead', lines: 1 });
  if (mast) an(mast, E('drop', 100, 700));
  an(tx6(c, lab6(k, 'issue'), W - M - W * 0.25, M, W * 0.25, 2.8, t.ink, s.y.l, { name: 'Issue', align: 'right', lines: 1, extra: { shadow: { c: withAlpha(t.bg, 0.7), x: 0, y: 0, blur: 1 * u } } }), E('fade', 300, 400));
  const top = (mast ? mast.y + mast.h : M + 16 * u) + 3 * u;
  an(hair(c, M, top - 1.5 * u, W * 0.4, t.accent, 'Masthead rule', 0.35), E('wipe', 400, 500));
  const ti = big(c, k.head, M, top, W * 0.5, H - M - 11 * u, { size: 15, color: t.ink, mark: acc3(s), face: s.y.i, anchor: 'top', gap: 0.6 });
  stag(ti.objs, 'rise', 500, 130, 600);
  const lines = (k.items ?? []).slice(0, 2);
  lines.forEach((l, i) => an(tx6(c, l, M, H - M - (lines.length - i) * 5 * u, W * 0.44, 2.8, t.ink, { ...s.y.b, weight: 700 }, { name: `Cover line ${i + 1}`, lines: 1 }), E('fade', 1000 + i * 150, 400)));
  end(c, k, 6500);
}

/** Explainer split: solid panel with title and kicker, photo right with stacked key-fact chips. */
export function g6ThExplainer(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u, px = W * 0.5;
  c.bg(t.bg);
  an(bleed6(c, k, 0, px, 0, W - px, H, [t.bg2, t.accent2]), E('pan', 0, 900));
  an(c.rect(px - 0.8 * u, 0, 1.6 * u, H, t.accent, 'Divider'), E('wipe', 200, 500));
  const ck = chip6(c, k.kicker, M, M, 2.6, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true, radius: 0.4 });
  if (ck) an(ck, E('fade', 0, 400));
  an(tx6(c, lab6(k, 'date'), M + W * 0.22, M + 0.5 * u, px - 2 * M - W * 0.22, 2.4, t.muted, s.y.l, { name: 'Date', align: 'right', lines: 1 }), E('fade', 100, 400));
  const ti = big(c, k.head, M, M + 8 * u, px - 2 * M, H - M - 9 * u, { size: 15, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 200, 130, 600);
  an(tx6(c, k.sub, M, H - M - 4.5 * u, px - 2 * M, 2.7, t.muted, s.y.b, { name: 'Subheading', lines: 1 }), E('fade', 900, 400));
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const ch = chip6(c, it, W - M, H * 0.4 + i * 10.5 * u, 3.8, i === 0 ? t.accent : t.bg, { anchor: 'right', name: `Fact ${i + 1}`, fg: i === 0 ? on(t.accent, t.onAccent) : t.ink, radius: 0.6, face: { ...s.y.b, weight: 700 } });
    if (ch) { ch[0].shadow = { c: withAlpha('#000000', 0.3), x: 0, y: 0.6 * u, blur: 2 * u }; an(ch, E('pan', 700 + i * 180, 450)); }
  });
  void NONE; void barBehind;
  end(c, k, 6000);
}
