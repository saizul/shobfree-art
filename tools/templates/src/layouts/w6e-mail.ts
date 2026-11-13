/**
 * W6-E email header layouts (category `email-header`, 1200 x 400). Ten original compositions, none a re-skin of the
 * W4-E / W4-L / W5-R email sets: arch launch, editorial masthead, gala frame, tilted photo collage, webinar with speaker,
 * product update cards, KPI strip, glass on gradient mesh, Swiss colour blocks, duotone split.
 * Motion only with labels.anim = '1' (via `end()`; static otherwise).
 */
import type { ImageObj, Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sty6, L, word, rd, NOF, gold, centerV, block, btn, tt, pic, archM, archD, hair, vhair, grain, mesh, spark, end, an, E, loop,
  withAlpha, mix, contrast, lockup, symbol6, type St,
} from './w6e-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const M = (c: Ctx) => c.W * 0.05;
const acc = (s: St, bg?: string) => rd(bg ?? s.t.bg, s.t.accent);

/** Brand line in the top-left corner (mark or monogram + name). */
function brandTop(c: Ctx, k: Copy, s: St, x: number, y: number, col: string, o: { align?: 'left' | 'right' } = {}): Obj[] {
  return an(lockup(c, k.brand, x, y, col, s, { size: 3.5, align: o.align ?? 'left' }), E('fade', 100, 500));
}

/** 1. Arch launch: serif headline left, arch-masked photo right with an offset outline arch and a spark. */
export function e6MailArch(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  if (L(k, 'grain')) grain(c, t.ink, 900, 0.045);
  const aw = 34 * u * 1.9, ah = H - 10 * u, ax = W - m - aw, ay = 10 * u;
  an(c.path(ax - 3 * u, ay - 3 * u, aw, ah, archD(aw, ah), NOF, 'Arch outline', { stroke: { c: acc(s), w: Math.max(2, 0.4 * u) } }), E('fade', 300, 700));
  an(pic(c, k, 0, ax, ay, aw, ah + 1, { mask: archM(aw, ah + 1), name: 'Arch photo' }), E('rise', 0, 900));
  an(c.path(ax - 9 * u, ay + 10 * u, 12 * u, 12 * u, spark(12 * u, 0.16), t.accent, 'Spark'), E('pop', 900, 500), loop('pulse', 2600));
  brandTop(c, k, s, m, 8 * u, t.ink);
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: m, w: ax - m - 16 * u, y0: 20 * u, y1: H - 24 * u, anchor: 'middle', hs: 15, ks: 3.6, ss: 4.4, italicHead: L(k, 'ital') === '1', lines: 2, delay: 300 });
  btn(c, s, k.cta, m, Math.min(r.bottom + 5 * u, H - 17 * u), { size: 3.6, delay: 1500 });
  end(c, k, 6000);
}

/** 2. Editorial masthead: meta row, huge serif title, italic tagline, double rule. */
export function e6MailMasthead(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  const ink = t.ink;
  an(hair(c, m, 12 * u, W - 2 * m, ink, 'Top rule', 0.3), E('wipe', 0, 700));
  an(tt(c, k.kicker, { x: m, y: 6 * u, w: 90 * u, size: 3.5, face: y.l, color: ink, name: 'Issue', lines: 1 }), E('fade', 200, 400));
  an(tt(c, k.date, { x: W - m - 90 * u, y: 6 * u, w: 90 * u, size: 3.5, face: y.l, color: ink, name: 'Date', align: 'right', lines: 1 }), E('fade', 250, 400));
  const title = word(c, k.head, W / 2, 0, W - 2 * m, 30 * u, y.h, ink, 'Masthead', { lines: 1 });
  const sub = word(c, k.sub, W / 2, 0, W - 2 * m - 40 * u, 7 * u, y.i, t.muted, 'Tagline', { lines: 1 });
  if (title) title.y = r2(15 * u);
  if (sub && title) sub.y = r2(title.y + title.h + 2 * u);
  centerV([title, sub], 15 * u, H - 20 * u);
  an(title, E('rise', 300, 800)); an(sub, E('fade', 800, 600));
  an(hair(c, m, H - 14 * u, W - 2 * m, ink, 'Rule', 0.6), E('wipe', 500, 700));
  an(hair(c, m, H - 12.4 * u, W - 2 * m, ink, 'Rule', 0.2), E('wipe', 600, 700));
  const items = (k.items ?? []).slice(0, 4);
  const cw = (W - 2 * m) / Math.max(1, items.length);
  items.forEach((it, i) => an(tt(c, it, { x: m + i * cw, y: H - 9.4 * u, w: cw, size: 3.5, face: y.l, color: i === 0 ? acc(s) : ink, name: `Section ${i + 1}`, align: 'center', lines: 1 }), E('fade', 1100 + i * 120, 400)));
  end(c, k, 6000);
}

/** 3. Gala frame: dark ground, foil double frame, kicker, script line, serif headline, date · place. */
export function e6MailGala(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const f = gold(t.accent, 100);
  const fr = (i: number, w: number) => c.rect(i, i, W - 2 * i, H - 2 * i, NOF, 'Frame', { stroke: { c: t.accent, w } });
  an(fr(4 * u, Math.max(2, 0.6 * u)), E('fade', 0, 800));
  an(fr(6.4 * u, Math.max(1.5, 0.25 * u)), E('fade', 100, 800));
  for (const [x, yy] of [[4, 4], [96, 4], [4, 96], [96, 96]] as const) an(c.path(x * W / 100 - 4 * u, yy * H / 100 - 4 * u, 8 * u, 8 * u, spark(8 * u, 0.2), f, 'Corner star'), E('pop', 600, 500));
  const kk = word(c, k.kicker, W / 2, 0, 160 * u, 4 * u, y.l, t.accent, 'Kicker', { ls: 0.3 });
  const sc = word(c, k.head2, W / 2, 0, 160 * u, 13 * u, y.s, t.accent, 'Script line');
  const hd = word(c, k.head, W / 2, 0, 230 * u, 17 * u, y.h, t.ink, 'Headline', { lines: 1 });
  const dt = word(c, [k.date, k.place].filter(Boolean).join('  ·  '), W / 2, 0, 200 * u, 4.2 * u, y.l, t.muted, 'Date and place', { ls: 0.2 });
  let yy = 0;
  for (const o of [kk, sc, hd, dt]) if (o) { o.y = r2(yy); yy += o.h + 1.6 * u; }
  centerV([kk, sc, hd, dt], 10 * u, H - 10 * u);
  if (sc) c.overlapOk.add(sc.id);
  an(kk, E('fade', 300, 500)); an(sc, E('fade', 600, 700)); an(hd, E('rise', 800, 700)); an(dt, E('fade', 1300, 500));
  end(c, k, 6000);
}

/** 4. Collage: three tilted photos overlapping on the right, headline + button left, grain. */
export function e6MailCollage(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  grain(c, t.ink, 1000, 0.04);
  const pw = 46 * u, ph = 62 * u;
  const spots: [number, number, number][] = [[W - m - pw * 2.2, 19 * u, -7], [W - m - pw * 1.45, 12 * u, 3], [W - m - pw * 0.8, 21 * u, -2]];
  spots.forEach(([x, yy, rot], i) => {
    const card = c.rect(x - 1.6 * u, yy - 1.6 * u, pw + 3.2 * u, ph + 9 * u, t.surface, `Print ${i + 1}`, { rot, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.4 * u, blur: 4 * u } });
    const p = pic(c, k, i, x, yy, pw, ph, { name: `Photo ${i + 1}` });
    p.rot = rot;
    an([card, p], E('drop', 200 + i * 220, 700));
  });
  brandTop(c, k, s, m, 8 * u, t.ink);
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: m, w: W * 0.4, y0: 20 * u, y1: H - 22 * u, anchor: 'middle', hs: 14, ks: 3.6, ss: 4.2, lines: 2, delay: 300 });
  btn(c, s, k.cta, m, Math.min(r.bottom + 5 * u, H - 17 * u), { size: 3.6, delay: 1500 });
  end(c, k, 6000);
}

/** 5. Webinar: chip, headline, date tiles; speaker circle + name on the right. */
export function e6MailWebinar(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  const panelX = W * 0.66;
  an(c.rect(panelX, 0, W - panelX, H, t.bg2, 'Speaker panel'), E('fade', 0, 600));
  const D = 46 * u, cx = panelX + (W - panelX) / 2, cy = H * 0.4;
  an(c.circle(cx, cy, D / 2 + 2 * u, NOF, 'Ring', { stroke: { c: t.accent, w: Math.max(2, 0.5 * u), dash: [6, 6] } }), E('fade', 500, 600), loop('spin', 20000));
  an(pic(c, k, 0, cx - D / 2, cy - D / 2, D, D, { frame: 'circle', name: 'Speaker photo' }), E('pop', 300, 700));
  const nm = word(c, k.name, cx, cy + D / 2 + 5 * u, W - panelX - 8 * u, 4.4 * u, y.h, rd(t.bg2, t.ink), 'Speaker name');
  if (nm) an([nm, ...[word(c, k.role, cx, nm.y + nm.h + 1 * u, W - panelX - 8 * u, 3.5 * u, y.b, rd(t.bg2, t.muted), 'Speaker role')].filter(Boolean) as Obj[]], E('fade', 900, 500));
  const chipT = tt(c, L(k, 'chip', 'Live webinar'), { x: m + 3 * u, y: 9 * u, w: 80 * u, size: 3.5, face: y.l, color: rd(t.accent, t.onAccent), name: 'Chip text', lines: 1 });
  if (chipT) { c.hug(chipT); const ch = c.rect(m, 8 * u, chipT.w + 6 * u, chipT.h + 2 * u, t.accent, 'Chip', { radius: 4 * u }); c.front(chipT); an([ch, chipT], E('pop', 100, 400)); }
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: m, w: panelX - m - 10 * u, y0: 22 * u, y1: H - 32 * u, anchor: 'top', hs: 13, ss: 4.2, lines: 2, delay: 300 });
  const tiles = [L(k, 'day'), L(k, 'month'), k.time].filter(Boolean);
  let x = m;
  tiles.forEach((tx, i) => {
    const o = tt(c, tx, { x: 0, y: 0, w: 60 * u, size: 4, face: y.h, color: t.ink, name: `Date tile ${i + 1} text`, lines: 1 });
    if (!o) return;
    c.hug(o);
    const bw = o.w + 6 * u, bh = o.h + 3.4 * u, by0 = Math.max(r.bottom + 4 * u, H - 8 * u - bh);
    const b = c.rect(x, by0, bw, bh, NOF, `Date tile ${i + 1}`, { radius: 1.6 * u, stroke: { c: t.line, w: Math.max(2, 0.3 * u) } });
    o.x = r2(x + 3 * u); o.y = r2(by0 + 1.7 * u); c.front(o);
    an([b, o], E('rise', 1200 + i * 150, 500));
    x += bw + 2.4 * u;
  });
  end(c, k, 6500);
}

/** 6. Product update: version chip + headline left, three feature cards with icons on the right. */
export function e6MailUpdate(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  brandTop(c, k, s, m, 8 * u, t.ink);
  const leftW = W * 0.36;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: m, w: leftW - m, y0: 22 * u, y1: H - 8 * u, anchor: 'middle', hs: 11, ks: 3.6, ss: 4, lines: 3, delay: 300 });
  void r;
  const items = (k.items ?? []).slice(0, 3), icons = k.icons ?? [];
  const x0 = leftW + 6 * u, gw = W - m - x0, cw = (gw - 2 * 4 * u) / 3;
  items.forEach((it, i) => {
    const [h0, b0] = it.split('|');
    const x = x0 + i * (cw + 4 * u);
    const card = c.rect(x, 0, cw, 10, t.surface, `Card ${i + 1}`, { radius: 3 * u, stroke: { c: t.line, w: Math.max(1.5, 0.2 * u) }, shadow: { c: withAlpha('#000000', t.dark ? 0.3 : 0.06), x: 0, y: 1.2 * u, blur: 4 * u } });
    const ib = c.rect(x + 5 * u, 5 * u, 13 * u, 13 * u, withAlpha(t.accent, 0.14), `Icon box ${i + 1}`, { radius: 6.5 * u });
    const ic = icons[i] ? c.icon(icons[i]!, x + 8 * u, 8 * u, 7 * u, acc(s, t.surface), `Icon ${i + 1}`) : null;
    const ht = tt(c, h0, { x: x + 5 * u, y: 22 * u, w: cw - 10 * u, size: 5.6, face: y.h, color: rd(t.surface, t.ink), name: `Feature ${i + 1}`, lines: 2 });
    const bt = tt(c, b0, { x: x + 5 * u, y: (ht ? ht.y + ht.h : 28 * u) + 1.6 * u, w: cw - 10 * u, size: 4, face: y.b, color: rd(t.surface, t.muted), name: `Feature ${i + 1} text`, lines: 3 });
    const bottom = (bt ?? ht ?? ib).y + (bt ?? ht ?? ib).h + 5 * u;
    card.h = Math.round(bottom * 100) / 100;
    const dy = (H - bottom) / 2;
    for (const o of [card, ib, ic, ht, bt]) if (o) o.y = Math.round((o.y + dy) * 100) / 100;
    an([card, ib, ic, ht, bt].filter(Boolean) as Obj[], E('rise', 700 + i * 200, 600));
  });
  end(c, k, 6500);
}

/** 7. KPI strip: headline left, three big figures with labels split by hairlines. */
export function e6MailStats(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  an(c.rect(0, 0, 2.4 * u, H, t.accent, 'Accent edge'), E('wipe', 0, 600));
  brandTop(c, k, s, m, 8 * u, t.ink);
  const leftW = W * 0.38;
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: m, w: leftW - m - 4 * u, y0: 22 * u, y1: H - 8 * u, anchor: 'middle', hs: 11, ks: 3.6, ss: 4, lines: 3, delay: 300 });
  const st = (k.stats ?? []).slice(0, 3);
  const x0 = leftW + 4 * u, cw = (W - m - x0) / Math.max(1, st.length);
  st.forEach((sv, i) => {
    const x = x0 + i * cw;
    if (i) an(vhair(c, x, 18 * u, H - 36 * u, t.line, 'Divider', 0.25), E('fade', 600, 400));
    const v = word(c, sv.v, x + cw / 2, 0, cw - 8 * u, 18 * u, y.h, i === 0 ? acc(s) : t.ink, `Figure ${i + 1}`);
    const l = word(c, sv.l, x + cw / 2, 0, cw - 8 * u, 3.6 * u, y.l, t.muted, `Figure ${i + 1} label`, { lines: 2 });
    if (v) v.y = 0; if (l && v) l.y = r2(v.h + 2 * u);
    centerV([v, l], 10 * u, H - 10 * u);
    an(v, E('rise', 800 + i * 200, 600)); an(l, E('fade', 1000 + i * 200, 400));
  });
  end(c, k, 6500);
}

/** 8. Glass on mesh: gradient mesh ground with a frosted card holding the headline and button. */
export function e6MailGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5), t.bg2], [[0.1, 0.2, 0.45], [0.9, 0.3, 0.45], [0.55, 1.0, 0.5], [0.75, 0.9, 0.3]]), E('fade', 0, 1200));
  an(c.circle(W * 0.83, H * 0.32, 18 * u, { t: 'linear', angle: 135, stops: [{ o: 0, c: t.accent2 }, { o: 1, c: t.accent }] }, 'Floating orb'), E('pop', 300, 800), loop('breathe', 3600));
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.35), 0.62) : withAlpha('#ffffff', 0.55);
  const cw = W * 0.6, ch = H - 16 * u, cx = m, cy = 8 * u;
  an(c.rect(cx, cy, cw, ch, glass, 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: Math.max(2, 0.3 * u) }, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 2 * u, blur: 6 * u } }), E('rise', 400, 800));
  const ink = t.dark ? '#ffffff' : t.ink;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: cx + 7 * u, w: cw - 14 * u, y0: cy + 7 * u, y1: cy + ch - 20 * u, hs: 13, ks: 3.6, ss: 4.2, hColor: ink, sColor: ink, kColor: ink, lines: 2, delay: 600 });
  btn(c, s, k.cta, cx + 7 * u, Math.min(r.bottom + 4 * u, cy + ch - 16 * u), { bg: t.dark ? '#ffffff' : t.ink, color: t.dark ? '#111111' : '#ffffff', size: 3.6, delay: 1600 });
  end(c, k, 7000);
}

/** 9. Swiss blocks: colour block grid, giant figure in one block, headline + details in another. */
export function e6MailBlocks(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c;
  c.bg(t.bg);
  const bw = W * 0.34;
  an(c.rect(0, 0, bw, H, t.accent, 'Figure block'), E('wipe', 0, 600));
  const a2 = contrast(t.accent2, t.bg) > 1.3 ? t.accent2 : t.ink;
  an(c.rect(W - 26 * u, 0, 26 * u, H * 0.5, a2, 'Corner block'), E('wipe', 200, 600));
  an(c.circle(W - 13 * u, H * 0.75, 9 * u, t.ink, 'Dot'), E('pop', 500, 500), loop('pulse', 2400));
  const onA = rd(t.accent, t.onAccent, 3);
  const fig = word(c, k.price ?? k.off, bw / 2, 0, bw - 10 * u, 34 * u, y.h, onA, 'Figure');
  const fl = word(c, k.note, bw / 2, 0, bw - 10 * u, 3.8 * u, y.l, rd(t.accent, t.onAccent), 'Figure label');
  if (fig) fig.y = 0; if (fl && fig) fl.y = r2(fig.h + 1 * u);
  centerV([fig, fl], 8 * u, H - 8 * u);
  an(fig, E('pop', 300, 600)); an(fl, E('fade', 700, 400));
  const x = bw + 9 * u, w = W - x - 34 * u;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x, w, y0: 9 * u, y1: H - 22 * u, anchor: 'middle', hs: 13, ks: 3.6, ss: 4.2, lines: 2, delay: 500 });
  btn(c, s, k.cta, x, Math.min(r.bottom + 4 * u, H - 16 * u), { bg: t.ink, color: t.bg, size: 3.6, radius: 0, delay: 1500 });
  end(c, k, 6000);
}

/** 10. Duotone split: grayscale photo with colour tint on the left half, bold type on a solid right half. */
export function e6MailDuo(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = M(c);
  c.bg(t.bg);
  const pw = W * 0.46;
  const p = pic(c, k, 0, 0, 0, pw, H, { name: 'Duotone photo' });
  if (p.type === 'image') (p as ImageObj).filters = { grayscale: true, contrast: 0.2, brightness: 0.3 };
  an(p, E('fade', 0, 900));
  an(c.rect(0, 0, pw, H, t.accent, 'Duotone tint', { blend: 'multiply' }), E('fade', 0, 600));
  an(c.path(pw - 10 * u, 0, 20 * u, H, `M${10 * u} 0H${20 * u}V${H}H0Z`, t.bg, 'Slant edge'), E('fade', 200, 500));
  const tag = word(c, L(k, 'tag'), 6 * u, H - 14 * u, pw * 0.7, 3.6 * u, y.l, '#ffffff', 'Photo tag', { anchor: 'left', extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 1.2 * u, radius: 0.6 * u } } });
  an(tag, E('fade', 900, 400));
  const x = pw + 12 * u, w = W - x - m;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x, w, y0: 10 * u, y1: H - 22 * u, anchor: 'middle', hs: 15, ks: 3.6, ss: 4.2, lines: 2, delay: 400 });
  btn(c, s, k.cta, x, Math.min(r.bottom + 4 * u, H - 16 * u), { size: 3.6, delay: 1500 });
  end(c, k, 6000);
}
void symbol6;
