/**
 * W6-I product images (2000x2000 marketplace / shop listings): studio podium, feature icon column, what's-in-the-box
 * grid, colourways, facts label, badge ring, how-to steps, editorial spec sheet, size scale, rating breakdown.
 * Every product slot is a CC0 stand-in photo or a drop-in frame. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, archM, sty6, inkOn, grad, grain, hair, vhair, seal, tt, btn, end, pic, ak, podiumD, pairs, soft, push, rd6,
} from './w6i-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const M0 = 7;

/** Studio podium: soft spotlight, two-step podium, round product, name + price, spec chips. */
export function i6ProdPodium(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.38, r: 0.8, stops: [{ o: 0, c: t.surface }, { o: 1, c: t.bg2 }] });
  an(c.ellipse(W * 0.18, -H * 0.12, W * 0.64, H * 0.7, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha('#ffffff', 0.55) }, { o: 1, c: withAlpha('#ffffff', 0) }] }, 'Spotlight'), E('fade', 0, 900));
  const pw = W * 0.6, phh = H * 0.16, px = (W - pw) / 2, py = H * 0.6;
  const [tops, sides] = podiumD(pw, phh);
  an([c.path(px, py, pw, phh, sides, mix(t.accent2, t.ink, 0.15), 'Podium sides'), c.path(px, py, pw, phh, tops, mix(t.accent2, '#ffffff', 0.4), 'Podium tops')], E('rise', 0, 800));
  const D = W * 0.42;
  an(c.ellipse(W / 2 - D * 0.42, py - D * 0.02, D * 0.84, D * 0.08, withAlpha('#000000', 0.12), 'Contact shadow'), E('fade', 300, 500));
  an(pic(c, k, 0, (W - D) / 2, py - D + phh * 0.06, D, D, { frame: 'circle', name: 'Product photo', shadow: true }), E('drop-bounce', 200, 1100));
  an(tt(c, k.brand, { x: M, y: M, w: W - 2 * M, size: 2.6, face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 }), E('fade', 0, 400));
  if (k.off) an([c.path(W - M - 17 * u, M + 6 * u, 17 * u, 17 * u, seal(17 * u, 24, 0.9), t.accent, 'Badge'), tt(c, k.off, { x: W - M - 15.5 * u, y: M + 11.6 * u, w: 14 * u, size: 3.2, face: s.y.l, color: inkOn(t.accent, s), name: 'Badge text', align: 'center', lines: 2 })!].filter(Boolean), E('pop', 900, 500), loop('spin', 20000));
  const nm = tt(c, k.head, { x: M, y: py + phh + 3.4 * u, w: W - 2 * M, size: 5.6, face: s.y.h, color: t.ink, name: 'Product name', align: 'center', lines: 1 });
  an(nm, E('rise', 600, 600));
  const pr = tt(c, [k.sub, k.price].filter(Boolean).join('   ·   '), { x: M, y: (nm ? nm.y + nm.h : py + phh + 10 * u) + 1.2 * u, w: W - 2 * M, size: 2.8, face: s.y.b, color: t.muted, name: 'Details', align: 'center', lines: 1 });
  an(pr, E('fade', 800, 500));
  const chips = (k.items ?? []).slice(0, 4);
  let cx = 0;
  const made: Obj[][] = chips.map((ch, i) => {
    const tx = tt(c, ch, { x: 0, y: 0, w: W * 0.4, size: 2.3, face: s.y.l, color: t.ink, name: `Chip ${i + 1}`, align: 'center', lines: 1 })!;
    c.hug(tx);
    const bw = tx.w + 3.6 * u, bh = tx.h + 1.8 * u;
    const r = c.rect(cx, 0, bw, bh, NONE, `Chip outline ${i + 1}`, { radius: bh / 2, stroke: { c: withAlpha(t.ink, 0.4), w: Math.max(2, 0.16 * u) } });
    tx.x = r2(cx + 1.8 * u); tx.y = r2(0.9 * u); c.front(tx);
    cx += bw + 1.6 * u;
    return [r, tx];
  });
  const total = cx - 1.6 * u, dx = (W - total) / 2, cy = (pr ? pr.y + pr.h : H - 12 * u) + 2.4 * u;
  made.forEach((g, i) => { for (const o of g) { o.x = r2(o.x + dx); o.y = r2(o.y + cy); } an(g, E('fade', 1000 + i * 120, 400)); });
  end(c, k, 6000);
}

/** Feature column: hero photo in a tall rounded frame, four icon rows beside it. */
export function i6ProdIcons(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  const pw = W * 0.5, ph = H - 2 * M;
  an(c.rect(M, M, pw, ph, t.bg2, 'Photo panel', { radius: 3 * u }), E('fade', 0, 500));
  an(pic(c, k, 0, M + 3 * u, M + 3 * u, pw - 6 * u, ph - 6 * u, { radius: 2.4 * u, name: 'Product photo' }), E('rise', 100, 800));
  const x = M + pw + 6 * u, w = W - x - M;
  an(tt(c, k.brand, { x, y: M + 1 * u, w, size: 2.4, face: s.y.l, color: ak(s), name: 'Brand', lines: 1 }), E('fade', 200, 400));
  const nm = tt(c, k.head, { x, y: M + 5.6 * u, w, size: 5.2, face: s.y.h, color: t.ink, name: 'Product name', lines: 3 });
  an(nm, E('rise', 300, 600));
  const rows = pairs(k.items).slice(0, 4);
  const icons = k.icons ?? ['lucide:check', 'lucide:check', 'lucide:check', 'lucide:check'];
  const y0 = (nm ? nm.y + nm.h : M + 20 * u) + 5 * u, y1 = H - M - (k.price ? 12 * u : 2 * u);
  const rh = (y1 - y0) / Math.max(1, rows.length);
  rows.forEach(([a, b], i) => {
    const y = y0 + i * rh;
    const T0 = 9 * u;
    const tile = c.rect(x, y, T0, T0, t.accent, `Icon tile ${i + 1}`, { radius: 2 * u });
    const ic = c.icon(icons[i] ?? 'lucide:check', x + 2.2 * u, y + 2.2 * u, T0 - 4.4 * u, inkOn(t.accent, s), `Icon ${i + 1}`);
    const ta = tt(c, a, { x: x + T0 + 2.6 * u, y: y + 0.2 * u, w: w - T0 - 2.6 * u, size: 3, face: s.y.h, color: t.ink, name: `Feature ${i + 1}`, lines: 1 });
    const tb = tt(c, b, { x: x + T0 + 2.6 * u, y: (ta ? ta.y + ta.h : y) + 0.4 * u, w: w - T0 - 2.6 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Feature detail ${i + 1}`, lines: 2, maxH: rh - 6 * u });
    an([tile, ic, ta, tb].filter(Boolean) as Obj[], E('pan-right', 600 + i * 150, 600));
    if (i < rows.length - 1) an(hair(c, x, y + rh - 1.6 * u, w, t.line, `Row rule ${i + 1}`), E('wipe', 700 + i * 150, 500));
  });
  const pr = tt(c, k.price, { x, y: H - M - 8 * u, w, size: 5.6, face: s.y.h, color: ak(s, t.bg, 3), name: 'Price', lines: 1 });
  an(pr, E('stomp', 1400, 500));
  end(c, k, 6000);
}

/** What's in the box: header + 2x3 grid of numbered item cards (photo hero first). */
export function i6ProdBox(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg2);
  grain(c, t.ink, 500, 0.04);
  const kk = tt(c, k.kicker ?? 'What’s in the box', { x: M, y: M, w: W - 2 * M, size: 2.6, face: s.y.l, color: ak(s, t.bg2), name: 'Kicker', align: 'center', lines: 1 });
  const hd = tt(c, k.head, { x: M, y: (kk ? kk.y + kk.h : M) + 1.4 * u, w: W - 2 * M, size: 6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2 });
  an([kk, hd].filter(Boolean) as Obj[], E('rise', 100, 600));
  const items = pairs(k.items).slice(0, 5);
  const gx = M, gy = (hd ? hd.y + hd.h : M + 14 * u) + 5 * u, gw = W - 2 * M, gh = H - M - gy;
  const cols = 3, rowsN = 2, gap = 2.4 * u, cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap) / rowsN;
  // hero photo spans the first cell
  an(c.rect(gx, gy, cw, ch, t.surface, 'Hero card', { radius: 2.4 * u }), E('pop', 300, 500));
  an(pic(c, k, 0, gx + 1.6 * u, gy + 1.6 * u, cw - 3.2 * u, ch - 3.2 * u, { radius: 1.6 * u, name: 'Product photo' }), E('fade', 400, 600));
  const icons = k.icons ?? [];
  items.forEach(([a, b], i) => {
    const j = i + 1, col = j % cols, row = Math.floor(j / cols);
    const x = gx + col * (cw + gap), y = gy + row * (ch + gap);
    const card = c.rect(x, y, cw, ch, t.surface, `Item card ${i + 1}`, { radius: 2.4 * u });
    const n = tt(c, String(i + 1).padStart(2, '0'), { x: x + 2.4 * u, y: y + 2.2 * u, w: 8 * u, size: 2.4, face: s.y.l, color: ak(s, t.surface), name: `Number ${i + 1}`, lines: 1 });
    const D = Math.min(cw, ch) * 0.36;
    const disc = c.ellipse(x + (cw - D) / 2, y + ch * 0.2, D, D, withAlpha(t.accent, 0.14), `Icon disc ${i + 1}`);
    const ic = c.icon(icons[i] ?? 'lucide:package', x + (cw - D * 0.5) / 2, y + ch * 0.2 + D * 0.25, D * 0.5, push(t.accent, t.surface, 3), `Icon ${i + 1}`);
    const ta = tt(c, a, { x: x + 2 * u, y: y + ch * 0.2 + D + 2.4 * u, w: cw - 4 * u, size: 2.8, face: s.y.h, color: t.ink, name: `Item ${i + 1}`, align: 'center', lines: 2 });
    const tb = tt(c, b, { x: x + 2 * u, y: (ta ? ta.y + ta.h : y + ch * 0.7) + 0.6 * u, w: cw - 4 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Item detail ${i + 1}`, align: 'center', lines: 1 });
    an([card, n, disc, ic, ta, tb].filter(Boolean) as Obj[], E('pop', 500 + i * 120, 500));
  });
  end(c, k, 6000);
}

/** Colourways: large photo, swatch dots with names, product name and price. */
export function i6ProdColors(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  const ph = H * 0.66;
  an(pic(c, k, 0, M, M, W - 2 * M, ph - M, { radius: 3 * u, name: 'Product photo' }), E('fade', 0, 800));
  if (k.off) an(tt(c, k.off, { x: M + 3 * u, y: M + 3 * u, w: 40 * u, size: 2.6, face: s.y.l, color: inkOn(t.accent, s), name: 'Tag', lines: 1, extra: { bgBox: { c: t.accent, pad: 1.2 * u, radius: 1 * u } } }), E('pop', 600, 500));
  const nm = tt(c, k.head, { x: M, y: ph + 4 * u, w: W * 0.58, size: 5, face: s.y.h, color: t.ink, name: 'Product name', lines: 2 });
  an(nm, E('rise', 300, 600));
  an(tt(c, k.price, { x: W * 0.6, y: ph + 4 * u, w: W * 0.4 - M, size: 5, face: s.y.h, color: ak(s, t.bg, 3), name: 'Price', align: 'right', lines: 1 }), E('stomp', 700, 500));
  const sw = pairs(k.items).slice(0, 5);
  const lab = tt(c, k.kicker ?? 'Available in', { x: M, y: (nm ? nm.y + nm.h : ph + 12 * u) + 3 * u, w: W - 2 * M, size: 2.4, face: s.y.l, color: t.muted, name: 'Colours label', lines: 1 });
  an(lab, E('fade', 800, 400));
  const y = (lab ? lab.y + lab.h : H - 14 * u) + 2.4 * u, n = Math.max(1, sw.length), slot = (W - 2 * M) / n, D = Math.min(8 * u, slot * 0.4);
  sw.forEach(([name, hex], i) => {
    const x = M + i * slot;
    const ring = i === 0 ? c.ellipse(x - 0.8 * u, y - 0.8 * u, D + 1.6 * u, D + 1.6 * u, NONE, `Selected ring`, { stroke: { c: t.ink, w: Math.max(2, 0.2 * u) } }) : null;
    const dot = c.ellipse(x, y, D, D, hex || t.accent, `Swatch ${i + 1}`, { stroke: { c: withAlpha(t.ink, 0.2), w: 2 } });
    const tx = tt(c, name, { x: x + D + 1.6 * u, y: y + D / 2 - 1.6 * u, w: slot - D - 2.4 * u, size: 2.3, face: s.y.b, color: t.ink, name: `Colour ${i + 1}`, lines: 1 });
    if (tx) tx.y = r2(y + (D - tx.h) / 2);
    an([ring, dot, tx].filter(Boolean) as Obj[], E('pop', 900 + i * 120, 400));
  });
  end(c, k, 6000);
}

/** Facts label: bold-ruled panel (like a pack label) beside the product photo. */
export function i6ProdLabel(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(grad(t.bg, t.bg2, 150));
  const lw = W * 0.42, lx = W - M - lw, ly = M, lh = H - 2 * M;
  an(pic(c, k, 0, M, M, lx - M - 4 * u, lh, { radius: 2.4 * u, name: 'Product photo' }), E('fade', 0, 800));
  an(c.rect(lx, ly, lw, lh, '#ffffff', 'Label panel', { stroke: { c: '#111111', w: Math.max(3, 0.3 * u) }, shadow: soft(c, 0.12, 0.8, 3) }), E('rise', 200, 700));
  const ix = lx + 3 * u, iw = lw - 6 * u, ink = '#111111', mut = '#3d3d3d';
  let y = ly + 3 * u;
  const add: Obj[] = [];
  const hd = tt(c, k.kicker ?? 'Product facts', { x: ix, y, w: iw, size: 5, face: s.y.h, color: ink, name: 'Label title', lines: 2 });
  if (hd) { add.push(hd); y = hd.y + hd.h + 1 * u; }
  const nm = tt(c, k.head, { x: ix, y, w: iw, size: 2.6, face: s.y.b, color: mut, name: 'Product name', lines: 2 });
  if (nm) { add.push(nm); y = nm.y + nm.h + 1.6 * u; }
  add.push(c.rect(ix, y, iw, 1.4 * u, ink, 'Thick rule')); y += 3 * u;
  const rows = pairs(k.items).slice(0, 8);
  for (const [i, [a, b]] of rows.entries()) {
    const ta = tt(c, a, { x: ix, y, w: iw * 0.48, size: 2.4, face: i === 0 ? s.y.h : s.y.b, color: ink, name: `Fact ${i + 1}`, lines: 1 });
    const tb = tt(c, b, { x: ix + iw * 0.48, y, w: iw * 0.52, size: 2.4, face: { ...s.y.b, weight: 700 }, color: ink, name: `Fact value ${i + 1}`, align: 'right', lines: 1 });
    if (ta) add.push(ta); if (tb) add.push(tb);
    y += (ta?.h ?? 3 * u) + 1 * u;
    add.push(c.rect(ix, y, iw, Math.max(2, (i === 0 ? 0.6 : 0.15) * u), ink, `Fact rule ${i + 1}`));
    y += 1.4 * u;
  }
  const foot = tt(c, k.sub, { x: ix, y: y + 1 * u, w: iw, size: 2.2, face: s.y.b, color: mut, name: 'Footnote', lines: 4, maxH: ly + lh - y - 4 * u });
  if (foot) add.push(foot);
  add.forEach((o, i) => an(o, E('fade', 600 + i * 50, 400)));
  end(c, k, 6000);
}

/** Badge ring: hero photo centred in a soft circle, four round claim badges around it, name below. */
export function i6ProdBadges(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  grain(c, t.ink, 500, 0.04);
  const D = W * 0.56, cx = W / 2, cy = H * 0.44;
  an(c.ellipse(cx - D * 0.6, cy - D * 0.6, D * 1.2, D * 1.2, t.bg2, 'Halo'), E('iris', 0, 800));
  an(pic(c, k, 0, cx - D / 2, cy - D / 2, D, D, { frame: 'circle', name: 'Product photo' }), E('zoom-out', 200, 800));
  const bad = pairs(k.items).slice(0, 4);
  const icons = k.icons ?? [];
  const B = 18 * u, R = D * 0.64;
  const ang = [-135, -45, 135, 45].map((a) => (a * Math.PI) / 180);
  bad.forEach(([a], i) => {
    const bx = cx + Math.cos(ang[i]!) * R - B / 2, by0 = cy + Math.sin(ang[i]!) * R - B / 2;
    const disc = c.ellipse(bx, by0, B, B, t.accent, `Badge ${i + 1}`, { shadow: soft(c, 0.14, 0.6, 2) });
    const ring = c.ellipse(bx + 0.9 * u, by0 + 0.9 * u, B - 1.8 * u, B - 1.8 * u, NONE, `Badge ring ${i + 1}`, { stroke: { c: withAlpha(inkOn(t.accent, s), 0.6), w: Math.max(2, 0.14 * u), dash: [0.6 * u, 0.5 * u] } });
    const ic = c.icon(icons[i] ?? 'lucide:leaf', bx + B * 0.36, by0 + B * 0.16, B * 0.28, inkOn(t.accent, s), `Badge icon ${i + 1}`);
    const tx = tt(c, a, { x: bx + B * 0.07, y: by0 + B * 0.5, w: B * 0.86, size: 2.2, face: { ...s.y.l, ls: 0.02 }, color: inkOn(t.accent, s), name: `Badge text ${i + 1}`, align: 'center', lines: 2 });
    an([disc, ring, ic, tx].filter(Boolean) as Obj[], E('pop', 700 + i * 150, 500), i === 0 ? loop('float', 3200) : undefined);
  });
  const nm = tt(c, k.head, { x: M, y: H * 0.8, w: W - 2 * M, size: 5.4, face: s.y.h, color: t.ink, name: 'Product name', align: 'center', lines: 1 });
  an(nm, E('rise', 500, 600));
  an(tt(c, k.sub, { x: M, y: (nm ? nm.y + nm.h : H * 0.86) + 1 * u, w: W - 2 * M, size: 2.6, face: s.y.b, color: t.muted, name: 'Details', align: 'center', lines: 2 }), E('fade', 800, 400));
  end(c, k, 6000);
}

/** How to use: photo band on top, three numbered steps with arrows. */
export function i6ProdSteps(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  const ph = H * 0.44;
  an(pic(c, k, 0, 0, 0, W, ph, { name: 'Product photo' }), E('fade', 0, 800));
  const hd = tt(c, k.head, { x: M, y: ph + 4 * u, w: W - 2 * M, size: 5.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2 });
  an(hd, E('rise', 200, 600));
  if (k.kicker) an(tt(c, k.kicker, { x: M, y: ph - 7.4 * u, w: 50 * u, size: 2.6, face: s.y.l, color: inkOn(t.accent, s), name: 'Kicker', lines: 1, extra: { bgBox: { c: t.accent, pad: 1.2 * u, radius: 1 * u } } }), E('pop', 400, 400));
  const steps = pairs(k.items).slice(0, 3);
  const y0 = (hd ? hd.y + hd.h : ph + 12 * u) + 5 * u, gap = 4 * u, cw = (W - 2 * M - gap * 2) / 3, ch = H - M - y0;
  steps.forEach(([a, b], i) => {
    const x = M + i * (cw + gap);
    const card = c.rect(x, y0, cw, ch, t.surface, `Step card ${i + 1}`, { radius: 2.4 * u });
    const D = 9 * u;
    const disc = c.ellipse(x + 3 * u, y0 + 3 * u, D, D, t.accent, `Step disc ${i + 1}`);
    const n = tt(c, String(i + 1), { x: x + 3 * u, y: y0 + 3 * u, w: D, size: 4, face: s.y.h, color: inkOn(t.accent, s), name: `Step number ${i + 1}`, align: 'center', lines: 1 });
    if (n) n.y = r2(y0 + 3 * u + (D - n.h) / 2);
    const ta = tt(c, a, { x: x + 3 * u, y: y0 + 3 * u + D + 3 * u, w: cw - 6 * u, size: 3.2, face: s.y.h, color: t.ink, name: `Step ${i + 1}`, lines: 2 });
    const tb = tt(c, b, { x: x + 3 * u, y: (ta ? ta.y + ta.h : y0 + 20 * u) + 1 * u, w: cw - 6 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Step detail ${i + 1}`, lines: 4, maxH: y0 + ch - ((ta ? ta.y + ta.h : y0 + 20 * u) + 1 * u) - 2 * u });
    an([card, disc, n, ta, tb].filter(Boolean) as Obj[], E('rise', 600 + i * 200, 600));
    if (i < steps.length - 1) an(c.icon('lucide:chevron-right', x + cw - 0.6 * u, y0 + 4.4 * u, gap + 1.2 * u, ak(s), `Arrow ${i + 1}`), E('fade', 900 + i * 200, 400));
  });
  end(c, k, 6000);
}

/** Editorial spec sheet: big serif name, arched photo, spec rows with hairlines, price seal. */
export function i6ProdMag(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  grain(c, t.ink, 700, 0.05);
  an(tt(c, k.brand, { x: M, y: M, w: W / 2, size: 2.4, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 0, 400));
  an(tt(c, k.labels?.ref ?? k.kicker, { x: W / 2, y: M, w: W / 2 - M, size: 2.4, face: s.y.l, color: t.muted, name: 'Reference', align: 'right', lines: 1 }), E('fade', 0, 400));
  an(hair(c, M, M + 4.4 * u, W - 2 * M, t.ink, 'Top rule'), E('wipe', 100, 600));
  const aw = W * 0.44, ah = H * 0.72, ax = W - M - aw, ay = M + 8 * u;
  an(c.path(ax - 2 * u, ay + 2 * u, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, NONE, 'Arch outline', { stroke: { c: t.accent, w: Math.max(2, 0.22 * u) } }), E('fade', 500, 600));
  an(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Product photo' }), E('mask-up', 100, 900));
  const cw = ax - M - 5 * u;
  const nm = tt(c, k.head, { x: M, y: ay, w: cw, size: 8.4, face: s.y.h, color: t.ink, name: 'Product name', lines: 3 });
  an(nm, E('rise', 300, 700));
  const it = tt(c, k.head2, { x: M, y: (nm ? nm.y + nm.h : ay + 20 * u) + 0.6 * u, w: cw, size: 4, face: s.y.i, color: ak(s), name: 'Tagline', lines: 2 });
  an(it, E('fade', 600, 500));
  let y = (it ? it.y + it.h : ay + 30 * u) + 5 * u;
  for (const [i, [a, b]] of pairs(k.items).slice(0, 4).entries()) {
    const r = hair(c, M, y, cw, t.line, `Spec rule ${i + 1}`);
    const ta = tt(c, a, { x: M, y: y + 1.4 * u, w: cw * 0.5, size: 2.3, face: { ...s.y.l, ls: 0.06 }, color: t.muted, name: `Spec ${i + 1}`, lines: 1 });
    const tb = tt(c, b, { x: M + cw * 0.5, y: y + 1.2 * u, w: cw * 0.5, size: 2.6, face: s.y.b, color: t.ink, name: `Spec value ${i + 1}`, align: 'right', lines: 1 });
    an([r, ta, tb].filter(Boolean) as Obj[], E('fade', 800 + i * 120, 400));
    y += Math.max(ta?.h ?? 0, tb?.h ?? 0) + 3.2 * u;
  }
  if (k.price) {
    const D = 20 * u, sx = ax + aw - D * 0.75, sy = ay + ah - D * 0.85;
    an([c.path(sx, sy, D, D, seal(D, 28, 0.93), t.accent, 'Price seal'), tt(c, k.price, { x: sx + D * 0.12, y: sy + D * 0.36, w: D * 0.76, size: 4.2, face: s.y.h, color: inkOn(t.accent, s), name: 'Price', align: 'center', lines: 1 })!].filter(Boolean), E('pop', 1300, 500), loop('breathe', 2600));
  }
  an(hair(c, M, H - M - 3 * u, W - 2 * M, t.ink, 'Bottom rule'), E('wipe', 1400, 600));
  an(tt(c, k.web, { x: M, y: H - M - 2 * u, w: W - 2 * M, size: 2.2, face: s.y.l, color: t.muted, name: 'Website', lines: 1 }), E('fade', 1500, 400));
  end(c, k, 6000);
}

/** Size scale: three round photos scaled S / M / L on a baseline with measurement brackets. */
export function i6ProdScale(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  const kk = tt(c, k.kicker ?? 'Size guide', { x: M, y: M, w: W - 2 * M, size: 2.6, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  const hd = tt(c, k.head, { x: M, y: (kk ? kk.y + kk.h : M) + 1.2 * u, w: W - 2 * M, size: 6.4, face: s.y.h, color: t.ink, name: 'Headline', lines: 2 });
  an([kk, hd].filter(Boolean) as Obj[], E('rise', 0, 600));
  const sizes = pairs(k.items).slice(0, 3);
  const base = H * 0.74;
  const scales = [0.55, 0.78, 1];
  const maxD = (W - 2 * M - 8 * u) / (scales.reduce((a, b) => a + b, 0));
  let x = M;
  sizes.forEach(([a, b], i) => {
    const D = maxD * scales[i]!;
    const p = pic(c, k, 0, x, base - D, D, D, { frame: 'circle', name: `Size ${a} photo` });
    // bracket above
    const by0 = base - D - 4 * u;
    const br = c.path(x, by0, D, 2 * u, `M0 ${2 * u}V0H${D}V${2 * u}H${D - 0.25 * u}V${0.25 * u}H${0.25 * u}V${2 * u}Z`, t.ink, `Bracket ${i + 1}`);
    const lb = tt(c, b, { x, y: by0 - 4.4 * u, w: D, size: 2.4, face: s.y.l, color: t.ink, name: `Measure ${i + 1}`, align: 'center', lines: 1 });
    const nm = tt(c, a, { x, y: base + 2.6 * u, w: D, size: 4, face: s.y.h, color: t.ink, name: `Size ${i + 1}`, align: 'center', lines: 1 });
    an([p, br, lb, nm].filter(Boolean) as Obj[], E('rise', 400 + i * 200, 700));
    x += D + 4 * u;
  });
  an(c.rect(M, base, W - 2 * M, Math.max(3, 0.3 * u), t.ink, 'Baseline'), E('wipe', 200, 700));
  an(tt(c, k.sub, { x: M, y: H - M - 6 * u, w: W - 2 * M, size: 2.4, face: s.y.b, color: t.muted, name: 'Note', lines: 2 }), E('fade', 1200, 400));
  end(c, k, 6000);
}

/** Rating breakdown: photo panel, big average score, five bars, short quote. */
export function i6ProdRatings(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, M = M0 * u;
  c.bg(t.bg);
  const pw = W * 0.46;
  an(pic(c, k, 0, 0, 0, pw, H, { name: 'Product photo' }), E('fade', 0, 800));
  const x = pw + 6 * u, w = W - x - M;
  an(tt(c, k.head, { x, y: M, w, size: 4.4, face: s.y.h, color: t.ink, name: 'Product name', lines: 2 }), E('rise', 200, 600));
  const avg = tt(c, k.labels?.avg ?? '4.8', { x, y: H * 0.2, w: w * 0.5, size: 16, face: s.y.h, color: t.ink, name: 'Average score', lines: 1 });
  an(avg, E('stomp', 500, 500));
  const starY = (avg ? avg.y + avg.h : H * 0.34) + 0.6 * u;
  an(c.path(x, starY, 5 * 4.6 * u, 4 * u, starsD(4 * u, 0.6 * u), push('#f2a516', t.bg, 3), 'Stars'), E('wipe', 700, 700));
  an(tt(c, k.labels?.count ?? 'from verified buyers', { x, y: starY + 5.4 * u, w, size: 2.3, face: s.y.b, color: t.muted, name: 'Review count', lines: 1 }), E('fade', 800, 400));
  const bars = (k.labels?.bars ?? '82,12,4,1,1').split(',').map(Number);
  let y = starY + 12 * u;
  bars.forEach((v, i) => {
    const lab = tt(c, `${5 - i}★`, { x, y, w: 7 * u, size: 2.4, face: s.y.l, color: t.ink, name: `Stars label ${i + 1}`, lines: 1 });
    const bw = w - 17 * u, bh = 1.6 * u, by0 = y + ((lab?.h ?? 3 * u) - bh) / 2;
    const tr = c.rect(x + 8 * u, by0, bw, bh, withAlpha(t.ink, 0.12), `Bar track ${i + 1}`, { radius: bh / 2 });
    const fl = c.rect(x + 8 * u, by0, Math.max(bh, bw * v / 100), bh, t.accent, `Bar ${i + 1}`, { radius: bh / 2 });
    const pc = tt(c, `${v}%`, { x: x + w - 8 * u, y, w: 8 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Percent ${i + 1}`, align: 'right', lines: 1 });
    an([lab, tr, pc].filter(Boolean) as Obj[], E('fade', 900 + i * 100, 400));
    an(fl, E('wipe', 1000 + i * 100, 600));
    y += (lab?.h ?? 3 * u) + 2 * u;
  });
  const q = tt(c, k.quote ? `“${k.quote}”` : undefined, { x, y: y + 4 * u, w, size: 3.2, face: s.y.i, color: t.ink, name: 'Quote', lines: 4, maxH: H - M - y - 12 * u });
  an(q, E('fade', 1500, 500));
  an(tt(c, k.author ? `— ${k.author}` : undefined, { x, y: (q ? q.y + q.h : y + 10 * u) + 1.4 * u, w, size: 2.3, face: s.y.l, color: t.muted, name: 'Reviewer', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 6000);
}
function starsD(S: number, gap: number): string {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const cx = i * (S + gap) + S / 2, cy = S / 2, R = S / 2, r = R * 0.45;
    const pts: string[] = [];
    for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + (j * Math.PI) / 5, rr0 = j % 2 ? r : R; pts.push(`${(cx + Math.cos(a) * rr0).toFixed(1)} ${(cy + Math.sin(a) * rr0).toFixed(1)}`); }
    d += `M${pts.join('L')}Z`;
  }
  return d;
}
void vhair; void btn; void rd6;
