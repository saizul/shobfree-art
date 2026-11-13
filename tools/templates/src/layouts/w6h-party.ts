/**
 * W6-H party / event invitation layouts (5 x 7 portrait): balloon cluster, milestone numeral, cocktail coupe, garden
 * lights, dinner place setting, baby mobile, tea party, gala sunburst, corporate grid, graduation tassel, retirement
 * sunset, housewarming, citrus brunch, typographic poster, Y2K chrome, confetti, notepaper letter.
 * Original compositions and art (w6h-kit).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  hs, card, tx, foil, foilText, rd, rdL, wash, branch, bloom, blossom, rays, confetti, balloonD, coupeD, bunting, lights, capD, houseD, cupD,
  moonD, cloudD, citrus, gingham, plateD, forkD, knifeD, divider, grain, mesh, spark, end, an, E, loop, withAlpha, mix, circ, poly, rr, cord,
  hair, vhair, NONE, stem, qpts, type Pt,
} from './w6h-kit.ts';

/** Balloon cluster on strings with a round age badge; playful birthday column. */
export function p6Balloons(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const cols = [t.accent, t.accent2, t.leaf, mix(t.accent, t.accent2, 0.5), mix(t.accent2, '#ffffff', 0.3)];
  const spots: [number, number, number][] = [[0.18, 0.08, 15], [0.36, 0.03, 17], [0.56, 0.06, 16], [0.76, 0.02, 15], [0.27, 0.19, 13], [0.66, 0.18, 14], [0.86, 0.15, 12]];
  const knotY = H * 0.43;
  spots.forEach(([x, y, sz], i) => {
    const bw = sz * u, bh = bw * 1.22, bx = W * x - bw / 2, by = H * y;
    const st = c.path(0, 0, W, H, stem(qpts([bx + bw / 2, by + bh], [bx + bw / 2 + (W / 2 - bx - bw / 2) * 0.3, (by + bh + knotY) / 2], [W / 2, knotY], 20), 0.25 * u), withAlpha(t.ink, 0.35), `Balloon string ${i + 1}`);
    const b = c.path(bx, by, bw, bh, balloonD(bw, bh), cols[i % cols.length]!, `Balloon ${i + 1}`);
    const hl = c.ellipse(bx + bw * 0.22, by + bh * 0.12, bw * 0.18, bh * 0.2, withAlpha('#ffffff', 0.45), `Balloon shine ${i + 1}`, { rot: -25 });
    an([st, b, hl], E('rise', 100 + i * 120, 900), i % 2 ? loop('hop', 2400) : undefined);
  });
  const age = k.labels?.age;
  let y0 = knotY + 3 * u;
  if (age) {
    const D = 15 * u;
    an(c.circle(W / 2, knotY + D / 2 - 1 * u, D / 2, t.accent, 'Age badge', { stroke: { c: t.surface, w: 0.6 * u } }), E('pop', 1000, 600));
    const at = tx(c, age, { x: W / 2 - D / 2, y: knotY, w: D, size: 8, face: s.y.n, color: rd(t.onAccent, t.accent, 3), name: 'Age', lines: 1 });
    if (at) { at.y = Math.round((knotY + D / 2 - 1 * u - at.h / 2) * 100) / 100; an(at, E('pop', 1100, 600)); }
    y0 = knotY + D + 2 * u;
  }
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0, y1: H - 9 * u, ns: 8.5, nameFace: s.y.h, stacked: false, delay: 1200, divider: 'dot' });
  end(c, k, 7000);
}

/** Milestone: giant hollow numeral in foil with a solid echo, formal column on a dark ground. */
export function p6Milestone(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.3, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an(c.path(0, 0, W, H, confetti(c, W, H * 0.45, 40, 1.4 * u), withAlpha(t.foil[1], 0.55), 'Gold flecks'), E('fade', 0, 900));
  const num = k.labels?.age ?? '40';
  const echo = tx(c, num, { x: 6 * u, y: 7 * u, w: W - 12 * u, size: 46, face: s.y.n, color: withAlpha(t.accent, 0.18), name: 'Numeral echo', lines: 1 });
  const big = tx(c, num, { x: 6 * u, y: 5 * u, w: W - 12 * u, size: 46, face: s.y.n, color: t.foil[1], name: 'Numeral', lines: 1, extra: { hollow: true, stroke: { c: t.foil[1], w: 0.5 * u } } });
  if (echo && big) { echo.opacity = 0.4; echo.x = big.x + 1.6 * u; c.overlapOk.add(echo.id); c.overlapOk.add(big.id); }
  an(echo, E('fade', 200, 900)); an(big, E('pop', 300, 900));
  const nb = (big?.y ?? 5 * u) + (big?.h ?? 30 * u);
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: nb + 1 * u, y1: H - 9 * u, ns: 8, delay: 900 });
  const nm = c.page.objects.find((o) => o.name === 'Names');
  if (nm && nm.type === 'text') nm.fill = foilText(t);
  end(c, k, 7500);
}

/** Cocktail: one big coupe with rising bubbles and a garnish, cocktail-party column below. */
export function p6Cocktail(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const gw = W * 0.4, gh = gw * 1.05, gx = W / 2 - gw / 2, gy = 12 * u;
  an(c.circle(W / 2, gy + gh * 0.32, gw * 0.62, withAlpha(t.accent2, 0.35), 'Glow'), E('fade', 0, 800));
  an(c.path(gx, gy + gh * 0.05, gw, gh * 0.95, coupeD(gw, gh * 0.95), NONE, 'Coupe', { stroke: { c: t.accent, w: 0.45 * u, join: 'round' } }), E('rise', 200, 800));
  an(c.path(gx + gw * 0.04, gy + gh * 0.08, gw * 0.92, gh * 0.3, `M0 0H${(gw * 0.92).toFixed(1)}C${(gw * 0.92).toFixed(1)} ${(gh * 0.22).toFixed(1)} ${(gw * 0.6).toFixed(1)} ${(gh * 0.3).toFixed(1)} ${(gw * 0.46).toFixed(1)} ${(gh * 0.3).toFixed(1)}C${(gw * 0.32).toFixed(1)} ${(gh * 0.3).toFixed(1)} 0 ${(gh * 0.22).toFixed(1)} 0 0Z`, withAlpha(t.accent2, 0.85), 'Drink'), E('fade', 500, 600));
  let bub = '';
  for (let i = 0; i < 9; i++) bub += circ(gx + gw * (0.25 + c.r() * 0.5), gy - i * 1.8 * u, (0.4 + c.r() * 0.6) * u);
  an(c.path(0, 0, W, H, bub, withAlpha(t.accent, 0.6), 'Bubbles'), E('rise', 700, 900), loop('breathe', 2400));
  an(c.circle(gx + gw * 0.82, gy + gh * 0.04, 2.2 * u, t.leaf, 'Olive garnish'), E('pop', 900, 500));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: gy + gh + 5 * u, y1: H - 9 * u, ns: 9, delay: 1000, divider: 'dot' });
  end(c, k, 7000);
}

/** Garden party: string lights and bunting sagging across the top, wash of greenery at the bottom. */
export function p6Garden(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const L = lights(-2 * u, W + 2 * u, 8 * u, 5 * u, 11);
  an(c.path(0, 0, W, H, stem(L.wire, 0.35 * u), withAlpha(t.ink, 0.55), 'Light wire'), E('wipe', 0, 800));
  L.bulbs.forEach(([x, y], i) => {
    an([c.circle(x, y + 2.4 * u, 2.6 * u, withAlpha(t.accent2, 0.35), `Bulb glow ${i + 1}`), c.ellipse(x - 1 * u, y + 0.6 * u, 2 * u, 2.8 * u, t.accent2, `Bulb ${i + 1}`)], E('fade', 300 + i * 70, 400), i % 3 === 0 ? loop('neon', 1800) : undefined);
  });
  const b = bunting(-2 * u, W + 2 * u, 15 * u, 6 * u, 14, 6 * u, 7 * u, 3);
  an(c.path(0, 0, W, H, b.wire, withAlpha(t.ink, 0.45), 'Bunting cord'), E('wipe', 400, 800));
  const fc = [t.accent, t.leaf, t.accent2];
  b.flags.forEach((d, i) => an(c.path(0, 0, W, H, d, fc[i]!, `Bunting flags ${i + 1}`), E('drop', 600 + i * 120, 600)));
  an(c.path(0, 0, W, H, branch([-3 * u, H + 2 * u], [W * 0.15, H * 0.82], [W * 0.38, H * 0.9], 'fern', 6 * u, c.r) + branch([W + 3 * u, H + 2 * u], [W * 0.85, H * 0.8], [W * 0.62, H * 0.92], 'fern', 6 * u, c.r), withAlpha(t.leaf, 0.85), 'Ferns'), E('rise', 800, 800));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: H * 0.2, y1: H * 0.8, ns: 9, nameFace: s.y.s, stacked: false, delay: 1000, divider: 'leaf' });
  end(c, k, 7500);
}

/** Dinner party: a place setting seen from above — title inside the plate, cutlery either side. */
export function p6Dinner(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  an(c.rect(0, H * 0.06, W, H * 0.44, withAlpha(t.surface, 0.45), 'Linen runner'), E('fade', 0, 600));
  const D = W * 0.6, px = W / 2 - D / 2, py = H * 0.07;
  an(c.path(px, py, D, D, plateD(D), t.surface, 'Plate', { shadow: { c: withAlpha('#000000', 0.14), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('pop', 200, 700));
  an(c.circle(W / 2, py + D / 2, D * 0.345, t.surface, 'Plate centre'), E('pop', 200, 700));
  an(c.path(px - 9 * u, py + D * 0.15, 5 * u, D * 0.7, forkD(5 * u, D * 0.7), t.accent, 'Fork'), E('pan', 500, 700));
  an(c.path(px + D + 4 * u, py + D * 0.15, 5 * u, D * 0.7, knifeD(5 * u, D * 0.7), t.accent, 'Knife'), E('pan-right', 500, 700));
  const kk = tx(c, k.kicker, { x: W / 2 - D * 0.3, y: py + D * 0.3, w: D * 0.6, size: 2.2, face: s.y.l, color: rd(t.accent, t.surface), name: 'Invitation line', lines: 2 });
  const hd = tx(c, k.head, { x: W / 2 - D * 0.3, y: 0, w: D * 0.6, size: 7, face: s.y.s, color: t.ink, name: 'Title', lines: 2, maxH: D * 0.34 });
  if (kk && hd) { const tot = kk.h + 1 * u + hd.h, y = py + D / 2 - tot / 2; kk.y = Math.round(y * 100) / 100; hd.y = Math.round((y + kk.h + 1 * u) * 100) / 100; }
  an(kk, E('fade', 800, 500)); an(hd, E('rise', 900, 800));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: py + D + 5 * u, y1: H - 8 * u, ns: 0, bg: t.bg2, delay: 1200, skip: ['kicker', 'head'], scale: 1.3 });
  end(c, k, 7000);
}

/** Baby mobile: clouds, moon and stars hanging on threads from a bar; soft pastel column. */
export function p6Mobile(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg2 }, { o: 0.55, c: t.bg }] });
  const bx = W * 0.18, bw = W * 0.64, by = 7 * u;
  an(c.rect(bx, by, bw, 0.7 * u, t.accent, 'Mobile bar', { radius: 0.35 * u }), E('drop', 0, 600));
  const hang: [number, number, 'cloud' | 'moon' | 'star'][] = [[0.04, 0.17, 'star'], [0.28, 0.26, 'cloud'], [0.5, 0.15, 'moon'], [0.72, 0.25, 'cloud'], [0.96, 0.18, 'star']];
  hang.forEach(([f, l, kind], i) => {
    const x = bx + bw * f, y1 = by + H * l;
    const cd = cord(c, x, by, y1, withAlpha(t.ink, 0.4), `Thread ${i + 1}`);
    let o;
    if (kind === 'cloud') o = c.path(x - 8 * u, y1 - 1 * u, 16 * u, 10 * u, cloudD(16 * u, 10 * u), t.surface, `Cloud ${i + 1}`, { stroke: { c: t.accent2, w: 0.3 * u } });
    else if (kind === 'moon') o = c.path(x - 6 * u, y1, 12 * u, 12 * u, moonD(12 * u), t.accent2, 'Moon');
    else o = c.path(x - 4 * u, y1, 8 * u, 8 * u, spark(8 * u, 0.2), t.accent, `Star ${i + 1}`);
    an([cd, o], E('drop', 200 + i * 150, 800), loop('wobble', 2600 + i * 200));
  });
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: by + H * 0.36, y1: H - 9 * u, ns: 9, delay: 1100, divider: 'dot' });
  end(c, k, 7500);
}

/** Tea party: line-drawn teacup with steam swirls and blossoms; shower / tea column. */
export function p6Tea(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(wash(c, W * 0.15, 5 * u, W * 0.7, H * 0.3, t.wash, 3, 0.55), E('fade', 0, 800));
  const cw = W * 0.38, ch = cw * 0.7, cx = W / 2 - cw * 0.43, cy = H * 0.14;
  an(c.path(cx, cy, cw, ch, cupD(cw, ch), t.surface, 'Teacup', { stroke: { c: t.accent, w: 0.35 * u, join: 'round' } }), E('rise', 200, 800));
  an(c.rect(cx + cw * 0.14, cy + ch * 0.36, cw * 0.58, 0.5 * u, t.accent2, 'Cup band'), E('fade', 500, 500));
  let steam = '';
  for (let i = 0; i < 3; i++) { const x0 = cx + cw * (0.28 + i * 0.16); steam += stem(qpts([x0, cy + ch * 0.12], [x0 + 3 * u, cy - 5 * u], [x0 - 1 * u, cy - 11 * u], 16), 0.35 * u); }
  an(c.path(0, 0, W, H, steam, withAlpha(t.accent, 0.55), 'Steam'), E('rise', 700, 900), loop('breathe', 2400));
  for (const [x, y, D] of [[W * 0.2, H * 0.27, 6], [W * 0.76, H * 0.12, 5], [W * 0.8, H * 0.3, 4]] as const)
    an(c.path(x - D * u / 2, y, D * u, D * u, blossom(D * u), t.accent2, 'Blossom'), E('pop', 900, 500));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: cy + ch + 6 * u, y1: H - 9 * u, ns: 9.5, delay: 1100, divider: 'heart' });
  end(c, k, 7500);
}

/** Gala: foil sunburst rising from the horizon on a dark ground; capitals and a black-tie line. */
export function p6Gala(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const rh = H * 0.36;
  an(c.path(0, 0, W, rh, rays(W, rh, 26), withAlpha(t.foil[1], 0.22), 'Sunburst rays'), E('fade', 0, 900));
  an(c.circle(W / 2, rh, 16 * u, foil(t, 90), 'Sun disc'), E('rise', 200, 900));
  an(c.rect(0, rh - 0.1 * u, W, 0.35 * u, foil(t, 0), 'Horizon'), E('wipe', 400, 700));
  an(c.rect(0, rh, W, H - rh, t.bg, 'Lower ground'), E('fade', 0, 300));
  an([c.rect(6 * u, 6 * u, W - 12 * u, H - 12 * u, NONE, 'Frame', { stroke: { c: withAlpha(t.foil[1], 0.6), w: 0.18 * u } })], E('fade', 300, 600));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: rh + 5 * u, y1: H - 11 * u, ns: 6.5, nameFace: s.y.h, stacked: false, delay: 800 });
  end(c, k, 7500);
}

/** Corporate: Swiss grid with an accent date column, big day numeral, lockup and agenda rows. */
export function p6Corporate(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const cw = W * 0.3;
  an(c.rect(0, 0, cw, H, t.accent, 'Date column'), E('wipe', 0, 700));
  const on = rd(t.onAccent, t.accent);
  const day = tx(c, k.labels?.day ?? '14', { x: 5 * u, y: 8 * u, w: cw - 10 * u, size: 22, face: s.y.n, color: on, name: 'Day', align: 'left', lines: 1 });
  const mon = tx(c, k.labels?.month ?? 'May', { x: 5 * u, y: (day?.y ?? 0) + (day?.h ?? 0), w: cw - 10 * u, size: 4, face: s.y.l, color: on, name: 'Month', align: 'left', lines: 1 });
  an([day, mon], E('rise', 300, 700));
  const lk = tx(c, k.brand, { x: 5 * u, y: H - 14 * u, w: cw - 10 * u, size: 2.3, face: s.y.l, color: on, name: 'Brand', align: 'left', lines: 3 });
  if (lk) { lk.y = Math.round((H - 8 * u - lk.h) * 100) / 100; an(lk, E('fade', 1800, 500)); }
  const x = cw + 8 * u, w = W - x - 8 * u;
  const r = card(c, s, k, { x, w, y0: 8 * u, y1: H * 0.56, ns: 7, nameFace: s.y.h, stacked: false, align: 'left', anchor: 'top', delay: 400, divider: false, skip: ['note', 'cta'] });
  let y = r.bottom + 6 * u;
  const ag = (k.items ?? []).slice(0, 5), step = Math.min(14 * u, (H - 20 * u - y) / Math.max(1, ag.length));
  ag.forEach((it, i) => {
    const [a, b] = it.split('|').map((p) => p.trim());
    const hr = hair(c, x, y, w, t.line, `Agenda rule ${i + 1}`);
    const at = tx(c, a, { x, y: y + 1.6 * u, w: w * 0.3, size: 2.4, face: s.y.l, color: rd(t.accent, t.bg), name: `Agenda time ${i + 1}`, align: 'left', lines: 1 })!;
    const bt = tx(c, b, { x: x + w * 0.32, y: y + 1.4 * u, w: w * 0.68, size: 2.7, face: s.y.b, color: t.ink, name: `Agenda item ${i + 1}`, align: 'left', lines: 2 })!;
    an([hr, at, bt], E('fade', 1300 + i * 150, 500));
    y = Math.max(Math.max(at.y + at.h, bt.y + bt.h) + 1.8 * u, y + step);
  });
  const cta = tx(c, k.cta, { x, y: H - 12 * u, w, size: 2.4, face: s.y.l, color: rd(t.accent, t.bg), name: 'Register line', align: 'left', lines: 2 });
  an(cta, E('pop', 2000, 500));
  end(c, k, 7000);
}

/** Graduation: cap hanging by its tassel cord, oversized class year behind, bold column. */
export function p6Grad(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const yr = tx(c, k.labels?.year ?? '2027', { x: 4 * u, y: 10 * u, w: W - 8 * u, size: 34, face: s.y.n, color: t.bg2, name: 'Class year', lines: 1 });
  if (yr) { yr.opacity = 0.45; c.overlapOk.add(yr.id); an(yr, E('fade', 0, 900)); }
  const cw = W * 0.38, ch = cw * 0.62, cx = W / 2 - cw / 2, cy = H * 0.12;
  an(c.path(cx, cy, cw, ch, capD(cw, ch), t.accent, 'Graduation cap'), E('drop', 300, 800), loop('hop', 2600));
  const tx0 = cx + cw * 0.5;
  an([c.rect(tx0, cy + ch * 0.3, cw * 0.38, 0.4 * u, t.accent2, 'Tassel cord'), c.rect(tx0 + cw * 0.36, cy + ch * 0.3, 0.5 * u, ch * 0.62, t.accent2, 'Tassel drop'), c.path(tx0 + cw * 0.36 - 1.4 * u, cy + ch * 0.9, 3.4 * u, 6 * u, poly([[1.7 * u, 0], [3.4 * u, 6 * u], [0, 6 * u]]), t.accent2, 'Tassel')], E('fade', 700, 500));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: cy + ch + 8 * u, y1: H - 9 * u, ns: 8, nameFace: s.y.h, stacked: false, delay: 1000 });
  end(c, k, 7000);
}

/** Retirement / farewell: striped setting sun on the horizon, "next chapter" column below. */
export function p6Sunset(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const hy = H * 0.4, R = W * 0.3;
  an(c.circle(W / 2, hy, R, { t: 'linear', angle: 180, stops: [{ o: 0, c: t.accent2 }, { o: 1, c: t.accent }] }, 'Sun'), E('rise', 0, 1000));
  for (let i = 0; i < 4; i++) an(c.rect(0, hy - R * 0.36 + i * R * 0.12, W, R * 0.035 * (i + 1), t.bg, `Sun stripe ${i + 1}`), E('fade', 300, 500));
  an(c.rect(0, hy, W, H - hy, t.bg2, 'Ground'), E('fade', 0, 400));
  an(c.rect(0, hy, W, 0.4 * u, t.ink, 'Horizon line'), E('wipe', 500, 700));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: hy + 5 * u, y1: H - 9 * u, ns: 8.5, bg: t.bg2, delay: 900 });
  end(c, k, 7000);
}

/** Housewarming: outlined house with a lit window and a key tag; warm friendly column. */
export function p6House(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const hw = W * 0.42, hh = hw * 0.9, hx = W / 2 - hw / 2, hy = 10 * u;
  an(c.rect(0, hy + hh - 0.3 * u, W, H * 0.04, t.bg2, 'Lawn'), E('fade', 0, 500));
  an(c.path(hx, hy, hw, hh, houseD(hw, hh), t.accent, 'House'), E('rise', 200, 800));
  an([c.rect(hx + hw * 0.2, hy + hh * 0.5, hw * 0.14, hw * 0.14, t.accent2, 'Window left'), c.rect(hx + hw * 0.66, hy + hh * 0.5, hw * 0.14, hw * 0.14, t.accent2, 'Window right')], E('fade', 600, 500), loop('breathe', 2600));
  an(c.path(hx + hw * 0.66, hy + hh * 0.05, hw * 0.1, hh * 0.25, rr(0, 0, hw * 0.1, hh * 0.25, 0.4 * u), t.accent, 'Chimney'), E('fade', 400, 400));
  an(c.path(0, 0, W, H, branch([hx - 8 * u, hy + hh], [hx - 9 * u, hy + hh * 0.6], [hx - 2 * u, hy + hh * 0.35], 'bay', 5 * u, c.r) + branch([hx + hw + 8 * u, hy + hh], [hx + hw + 9 * u, hy + hh * 0.6], [hx + hw + 2 * u, hy + hh * 0.38], 'bay', 5 * u, c.r), t.leaf, 'Shrubs'), E('rise', 700, 700));
  card(c, s, k, { x: 12 * u, w: W - 24 * u, y0: hy + hh + 7 * u, y1: H - 9 * u, ns: 9, delay: 1000, divider: 'dot' });
  end(c, k, 7000);
}

/** Brunch: scattered citrus slices on a sunny ground with a gingham band at the foot. */
export function p6Brunch(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const gh = H * 0.14, [ga, gb] = gingham(W, gh, 3 * u);
  an([c.rect(0, H - gh, W, gh, t.surface, 'Cloth'), c.path(0, H - gh, W, gh, ga, withAlpha(t.accent, 0.35), 'Gingham rows'), c.path(0, H - gh, W, gh, gb, withAlpha(t.accent, 0.35), 'Gingham columns')], E('rise', 0, 700));
  const spots: [number, number, number, number][] = [[0.12, 0.08, 16, 10], [0.84, 0.05, 13, -20], [0.62, 0.17, 10, 30], [0.92, 0.6, 12, 15], [0.06, 0.62, 11, -10]];
  spots.forEach(([x, y, D0, r0], i) => {
    const D = D0 * u, [rind, seg] = citrus(D);
    an([c.path(W * x - D / 2, H * y, D, D, rind, i % 2 ? t.accent2 : t.accent, `Citrus rind ${i + 1}`, { rot: r0 }), c.path(W * x - D / 2, H * y, D, D, seg, withAlpha(i % 2 ? t.accent2 : t.accent, 0.55), `Citrus slice ${i + 1}`, { rot: r0 })], E('pop', 200 + i * 140, 600), i === 0 ? loop('spin', 9000) : undefined);
  });
  card(c, s, k, { x: 16 * u, w: W - 32 * u, y0: H * 0.27, y1: H - gh - 6 * u, ns: 9.5, nameFace: s.y.h, stacked: false, delay: 900, divider: 'dot' });
  end(c, k, 7000);
}

/** Poster: brutalist stacked words edge to edge, hard rules, rotated sticker with the date. */
export function p6Poster(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 6 * u;
  const words = (k.head ?? '').split(/\s+/).filter(Boolean).slice(0, 4);
  let y = M + 6 * u;
  const kk = tx(c, k.kicker, { x: M, y: M, w: W - 2 * M, size: 2.4, face: s.y.l, color: t.ink, name: 'Kicker', align: 'left', lines: 1 });
  an(kk, E('fade', 100, 400));
  words.forEach((wd, i) => {
    const o = tx(c, wd, { x: M, y, w: W - 2 * M, size: words.length > 3 ? 19 : 24, face: s.y.h, color: i % 2 ? rdL(t.accent, t.bg) : t.ink, name: `Word ${i + 1}`, align: 'left', lines: 1 });
    if (o) { an(o, E('pan', 200 + i * 150, 600)); y = o.y + o.h + 0.6 * u; }
  });
  an(c.rect(M, y + 2 * u, W - 2 * M, 0.8 * u, t.ink, 'Rule'), E('wipe', 900, 500));
  const info = [k.date, k.time, k.place].filter(Boolean).join('\n');
  const it = tx(c, info, { x: M, y: y + 5 * u, w: W * 0.58, size: 3.2, face: s.y.b, color: t.ink, name: 'Details', align: 'left', lines: 6, maxH: H - y - 5 * u - M - 8 * u });
  an(it, E('fade', 1100, 500));
  const sy0 = (it?.y ?? y) + (it?.h ?? 0) + 3 * u, room = H - sy0 - M - 7 * u;
  const sub = room > 6 * u ? tx(c, k.sub, { x: M, y: sy0, w: W * 0.58, size: 2.6, face: s.y.b, color: t.muted, name: 'Sub', align: 'left', lines: 4, maxH: room }) : null;
  an(sub, E('fade', 1300, 500));
  const D = W * 0.3, sx = W - M - D, sy = H - M - D - 5 * u;
  an(c.circle(sx + D / 2, sy + D / 2, D / 2, t.accent, 'Sticker', { stroke: { c: t.ink, w: 0.5 * u } }), E('stomp', 1500, 500));
  const st = tx(c, k.labels?.sticker ?? 'You’re invited', { x: sx + D * 0.12, y: sy, w: D * 0.76, size: 3.8, face: s.y.h, color: rd(t.onAccent, t.accent, 3), name: 'Sticker text', lines: 3, extra: { rot: -12 } });
  if (st) { st.y = Math.round((sy + D / 2 - st.h / 2) * 100) / 100; c.overlapOk.add(st.id); an(st, E('stomp', 1600, 500)); }
  const cta = tx(c, k.cta, { x: M, y: H - M - 3 * u, w: W * 0.58, size: 2.3, face: s.y.l, color: t.ink, name: 'Reply line', align: 'left', lines: 1 });
  an(cta, E('fade', 1800, 400));
  end(c, k, 6500);
}

/** Y2K chrome: gradient mesh, sparkles, glossy pill with the date, chunky sans column. */
export function p6Y2k(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(mesh(c, [t.accent2, t.accent, t.wash[0]!, t.leaf]), E('fade', 0, 900));
  for (const [x, y, D] of [[0.12, 0.1, 9], [0.82, 0.16, 12], [0.88, 0.72, 8], [0.1, 0.78, 10], [0.5, 0.06, 6]] as const)
    an(c.path(W * x - D * u / 2, H * y, D * u, D * u, spark(D * u, 0.12), withAlpha('#ffffff', 0.9), 'Sparkle'), E('pop', 300, 500), loop('pulse', 1600));
  const m = 9 * u;
  an(c.rect(m, H * 0.2, W - 2 * m, H * 0.62, withAlpha(t.surface, 0.9), 'Glass card', { radius: 5 * u, stroke: { c: withAlpha('#ffffff', 0.95), w: 0.3 * u } }), E('rise', 200, 800));
  card(c, s, k, { x: m + 6 * u, w: W - 2 * m - 12 * u, y0: H * 0.2 + 6 * u, y1: H * 0.82 - 6 * u, ns: 9, nameFace: s.y.h, stacked: false, bg: t.surface, delay: 700, divider: 'dot', scale: 1.2 });
  end(c, k, 6500);
}

/** Confetti: text-aware confetti scatter around a big headline. */
export function p6Confetti(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const box = { x: 10 * u, y: H * 0.16, w: W - 20 * u, h: H * 0.7 };
  [t.accent, t.accent2, t.leaf].forEach((col, i) => an(c.path(0, 0, W, H, confetti(c, W, H, 34, 2 * u, box), col, `Confetti ${i + 1}`), E('drop', i * 200, 900)));
  card(c, s, k, { x: box.x + 2 * u, w: box.w - 4 * u, y0: box.y, y1: box.y + box.h, ns: 10, nameFace: s.y.h, stacked: false, delay: 700, divider: 'dot', scale: 1.3 });
  end(c, k, 6500);
}

/** Notepaper letter: ruled sheet with a margin line, handwritten note and a stamp corner. */
export function p6Letter(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  const m = 6 * u;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, t.surface, 'Notepaper', { rot: -1, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('fade', 0, 600));
  let rules = '';
  for (let y = H * 0.24; y < H - m - 4 * u; y += 5.2 * u) rules += rr(m + 3 * u, y, W - 2 * m - 6 * u, 0.15 * u, 0);
  an(c.path(0, 0, W, H, rules, withAlpha(t.accent2, 0.55), 'Ruled lines'), E('fade', 200, 600));
  an(vhair(c, m + 13 * u, m, H - 2 * m, withAlpha(t.accent, 0.5), 'Margin line'), E('fade', 300, 500));
  const sw = 14 * u, sh = 17 * u, sx = W - m - sw - 4 * u, sy = m + 4 * u;
  an([c.rect(sx, sy, sw, sh, t.accent, 'Stamp', { stroke: { c: t.surface, w: 0.6 * u, dash: [0.6 * u, 0.6 * u] } }), c.path(sx + sw * 0.2, sy + sh * 0.2, sw * 0.6, sw * 0.6, blossom(sw * 0.6), withAlpha(t.surface, 0.85), 'Stamp flower')], E('stomp', 600, 500));
  const x = m + 17 * u, w = W - x - m - 6 * u;
  const hd = tx(c, k.head, { x, y: m + 7 * u, w: sx - x - 3 * u, size: 6.5, face: s.y.h, color: t.ink, name: 'Title', align: 'left', lines: 3 })!;
  an(hd, E('rise', 700, 700));
  card(c, s, k, { x, w, y0: Math.max(H * 0.24, hd.y + hd.h + 3 * u), y1: H - m - 8 * u, ns: 0, align: 'left', anchor: 'top', bg: t.surface, delay: 900, divider: false, skip: ['head'], scale: 1.7 });
  end(c, k, 7000);
}

void bloom; void moonD; void stem; void grain; void divider; void (0 as unknown as Pt);
