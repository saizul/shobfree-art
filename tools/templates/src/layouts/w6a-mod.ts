/**
 * W6-A modern trend posts (1:1 and 4:5): mega stacked type, brutalist boxes, glass card over a gradient mesh,
 * Y2K chrome, duotone photo, soft orb, outline ticker, bento grid, orbit rings, halftone pop, tilted pill stack,
 * giant number tip. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj, ImageObj } from '@art/schema';
import {
  E, an, loop, mix, withAlpha, NONE, ak, geo, by, sty, on, grad, grain, mesh, spark, orbit, seal, halftone, tt, lockup, block, btn, end, pic, hair,
} from './w6a-kit.ts';

const split = (x: string | undefined) => (x ?? '').split('|').map((p) => p.trim());

/** Mega type: headline words stacked edge to edge at the largest size that fits, corner labels, accent dot. */
export function a6Mega(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 5);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.4, face: s.y.l, color: t.ink, name: 'Kicker', lines: 1 }), E('fade', 0, 500));
  an(tt(c, k.date, { x: g.M + g.w * 0.5, y: g.M, w: g.w * 0.5, size: 2.4, face: s.y.l, color: t.ink, name: 'Date', align: 'right', lines: 1 }), E('fade', 100, 500));
  const words = (k.head ?? '').split(/\s+/).filter(Boolean).slice(0, 5);
  const top = g.M + 7 * u, bot = H - g.M - 12 * u, lh = (bot - top) / words.length;
  let y = top;
  words.forEach((w, i) => {
    const hi = i === Number(k.labels?.hi ?? words.length - 1);
    const o = tt(c, w, { x: g.M, y, w: g.w, size: Math.min(lh / u / 0.98, 34), face: s.y.h, color: hi ? ak(s, t.bg, 3) : t.ink, name: `Word ${i + 1}`, lines: 1, extra: { transform: 'upper' } });
    if (o) { an(o, E('rise', 200 + i * 160, 600)); y = o.y + o.h + 0.4 * u; }
  });
  const D = 5 * u;
  an(c.circle(W - g.M - D / 2, H - g.M - 7 * u, D / 2, t.accent, 'Accent dot'), E('pop', 1200, 500), loop('pulse', 1800));
  an(tt(c, k.sub, { x: g.M, y: H - g.M - 8.6 * u, w: g.w * 0.72, size: 2.6, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 }), E('fade', 1300, 500));
  an(tt(c, k.web ?? k.handle, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.ink, name: 'Website', lines: 1 }), E('fade', 1500, 400));
  end(c, k, 6500);
}

/** Brutalist: thick-bordered boxes with hard offset shadows, mono type, tilted sticker, CTA box. */
export function a6Brutal(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const bw = Math.max(4, 0.6 * u), hard = { c: t.ink, x: 1.4 * u, y: 1.4 * u, blur: 0 };
  const box = (x: number, y: number, w: number, h: number, fill: string, name: string) => c.rect(x, y, w, h, fill, name, { stroke: { c: t.ink, w: bw }, shadow: hard });
  const hy = g.M, hh = H * by(g, 0.5, 0.52, 0.5);
  an(box(g.M, hy, g.w - 1.4 * u, hh, t.surface, 'Headline box'), E('drop', 0, 600));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M + 4 * u, w: g.w - 9.4 * u, y0: hy + 4 * u, y1: hy + hh - 4 * u, anchor: 'bottom', hs: by(g, 8.6, 9.6, 10), hColor: on(t.surface, t.ink), kColor: on(t.surface, t.ink), lines: 4, bg: t.surface });
  void r;
  const ly = hy + hh + 5 * u, lw = (g.w - 1.4 * u) * 0.58, lh = H - g.M - ly - 1.4 * u;
  an(box(g.M, ly, lw, lh, t.accent, 'Info box'), E('rise', 500, 600));
  const ink = on(t.accent, t.onAccent);
  let y = ly + 3 * u;
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    const o = tt(c, `> ${it}`, { x: g.M + 3 * u, y, w: lw - 6 * u, size: 2.7, face: s.y.l, color: ink, name: `Item ${i + 1}`, lines: 1, maxH: ly + lh - y - 2 * u });
    if (o) { an(o, E('fade', 900 + i * 150, 400)); y = o.y + o.h + 1.4 * u; }
  });
  const cx = g.M + lw + 4 * u, cw = g.w - 1.4 * u - lw - 4 * u;
  an(box(cx, ly, cw, lh, t.ink, 'CTA box'), E('rise', 700, 600));
  an(tt(c, k.cta, { x: cx + 2.4 * u, y: ly + lh / 2 - 4 * u, w: cw - 4.8 * u, size: 3.4, face: s.y.h, color: on(t.ink, t.bg), name: 'CTA', align: 'center', lines: 3 }), E('pop', 1300, 500), loop('hop', 2200));
  if (k.off) {
    const D = 16 * u;
    an([c.path(W - g.M - D * 0.9, hy - 3 * u, D, D, seal(D, 14, 0.86), t.accent2, 'Sticker', { rot: 12, stroke: { c: t.ink, w: bw * 0.7 } }), tt(c, k.off, { x: W - g.M - D * 0.9 + D * 0.15, y: hy - 3 * u + D * 0.36, w: D * 0.7, size: 2.6, face: s.y.l, color: on(t.accent2, t.ink), name: 'Sticker text', align: 'center', lines: 2, extra: { rot: 12 } })!], E('pop', 1600, 500));
  }
  end(c, k, 6500);
}

/** Glass card: gradient mesh glows, frosted translucent card with hairline edge, chips and button. */
export function a6Glass(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5), t.bg2]), E('fade', 0, 1200));
  const blob = c.circle(W * 0.78, H * 0.22, W * 0.16, grad(t.accent2, t.accent, 135), 'Floating orb');
  an(blob, E('pop', 300, 800), loop('breathe', 3600));
  const cx = g.M, cy = H * by(g, 0.2, 0.22, 0.24), cw = g.w, ch = H - cy - g.M;
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.35), 0.62) : withAlpha('#ffffff', 0.5);
  an(c.rect(cx, cy, cw, ch, glass, 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.55), w: Math.max(2, 0.2 * u) }, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 2 * u, blur: 6 * u } }), E('rise', 400, 800));
  const ink = t.dark ? '#ffffff' : t.ink, mu = t.dark ? '#f1f1f6' : t.ink;
  const chips = (k.items ?? []).slice(0, 3);
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: cx + 5 * u, w: cw - 10 * u, y0: cy + 5 * u, y1: cy + ch - (chips.length ? 20 : 12) * u, hs: by(g, 7.6, 8.4, 9), hColor: ink, sColor: mu, kColor: ink, lines: 4, delay: 700 });
  let x = cx + 5 * u;
  const yy = r.bottom + 3.4 * u;
  chips.forEach((ch0, i) => {
    const o = tt(c, ch0, { x: 0, y: yy + 1 * u, w: cw, size: 2.4, face: s.y.l, color: ink, name: `Chip ${i + 1} text`, lines: 1 });
    if (!o) return;
    c.hug(o);
    if (x + o.w + 4 * u > cx + cw - 5 * u) { c.drop(o); return; }
    const pill = c.rect(x, yy, o.w + 4 * u, o.h + 2 * u, withAlpha('#ffffff', t.dark ? 0.16 : 0.5), `Chip ${i + 1}`, { radius: (o.h + 2 * u) / 2, stroke: { c: withAlpha('#ffffff', 0.6), w: 2 } });
    o.x = x + 2 * u; c.front(o);
    an([pill, o], E('pop', 1400 + i * 150, 400));
    x += o.w + 6 * u;
  });
  btn(c, s, k.cta, cx + 5 * u, cy + ch - 10 * u, { bg: t.dark ? '#ffffff' : t.ink, color: t.dark ? '#111111' : '#ffffff', delay: 1900 });
  end(c, k, 7000);
}

/** Y2K chrome: metallic gradient field, sparkles, outlined echo of the headline, pill tags, star badge. */
export function a6Chrome(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: t.bg }, { o: 0.45, c: '#ffffff' }, { o: 0.7, c: t.bg2 }, { o: 1, c: t.bg }] });
  const sp: [number, number, number][] = [[0.12, 0.14, 7], [0.86, 0.1, 10], [0.9, 0.55, 6], [0.08, 0.62, 9], [0.7, 0.86, 7]];
  sp.forEach(([x, y, sz], i) => an(c.path(x * W - sz * u / 2, y * H - sz * u / 2, sz * u, sz * u, spark(sz * u), i % 2 ? t.accent : t.accent2, `Sparkle ${i + 1}`), E('pop', 200 + i * 150, 500), i % 2 ? loop('spin', 6000) : loop('breathe', 2400)));
  const echo = tt(c, k.head, { x: g.M, y: 0, w: g.w, size: by(g, 12, 13, 14), face: s.y.h, color: t.accent, name: 'Headline echo', align: 'center', lines: 3, extra: { hollow: true, stroke: { c: withAlpha(t.accent, 0.45), w: Math.max(2, 0.2 * u) } } });
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + 4 * u, y1: H - g.M - 14 * u, anchor: 'middle', align: 'center', hs: by(g, 12, 13, 14), hFace: s.y.h, lines: 3, kColor: ak(s, '#ffffff'), sColor: t.ink, delay: 500 });
  const head = r.objs.find((o) => o.name === 'Headline');
  if (echo && head) { echo.size = head.size; echo.h = head.h; echo.x = head.x + 1.2 * u; echo.y = head.y + 1.2 * u; c.overlapOk.add(echo.id); an(echo, E('fade', 200, 800)); c.drop(echo); c.page.objects.splice(c.page.objects.indexOf(head), 0, echo); }
  const tags = (k.items ?? []).slice(0, 3);
  const ty = H - g.M - 8 * u;
  let tw = 0;
  const made = tags.map((x, i) => { const o = tt(c, x, { x: 0, y: ty + 1.2 * u, w: g.w, size: 2.5, face: s.y.l, color: '#ffffff', name: `Tag ${i + 1} text`, lines: 1 })!; c.hug(o); tw += o.w + 5 * u + 1.6 * u; return o; });
  let x = W / 2 - (tw - 1.6 * u) / 2;
  made.forEach((o, i) => {
    const p = c.rect(x, ty, o.w + 5 * u, o.h + 2.4 * u, grad(t.accent, mix(t.accent, t.accent2, 0.5), 90), `Tag ${i + 1}`, { radius: (o.h + 2.4 * u) / 2 });
    o.x = x + 2.5 * u; o.fill = { t: 'solid', c: on(t.accent, '#ffffff') }; c.front(o);
    an([p, o], E('pop', 1500 + i * 150, 450));
    x += o.w + 6.6 * u;
  });
  end(c, k, 6500);
}

/** Duotone: grayscale photo tinted with a multiply colour, bottom shade, oversized knocked-out type, small labels. */
export function a6Duo(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.accent);
  const p = pic(c, k, 0, 0, 0, W, H, { name: 'Duotone photo' });
  if (p.type === 'image') (p as ImageObj).filters = { grayscale: true, contrast: 0.25, brightness: 0.05 };
  an(p, E('fade', 0, 900));
  an(c.rect(0, 0, W, H, t.accent, 'Duotone tint', { blend: 'multiply' }), E('fade', 0, 600));
  an(c.rect(0, H * 0.4, W, H * 0.6, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(mix(t.accent, '#000000', 0.6), 0) }, { o: 1, c: withAlpha(mix(t.accent, '#000000', 0.6), 0.85) }] }, 'Bottom shade'), E('fade', 0, 600));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.5, face: s.y.l, color: '#ffffff', name: 'Kicker', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.5), pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 200, 500));
  an(tt(c, k.date, { x: g.M + g.w * 0.5, y: g.M, w: g.w * 0.5, size: 2.5, face: s.y.l, color: '#ffffff', name: 'Date', align: 'right', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.5), pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 300, 500));
  block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.42, y1: H - g.M - 6 * u, anchor: 'bottom', hs: by(g, 13, 15, 16), hColor: '#ffffff', sColor: '#ffffff', lines: 3, delay: 400 });
  an(tt(c, k.web ?? k.handle, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: '#ffffff', name: 'Website', lines: 1 }), E('fade', 1400, 400));
  end(c, k, 6500);
}

/** Soft orb: large blurred gradient orb with grain, tiny label, centred headline and sub, footer row. */
export function a6Orb(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  const R = W * 0.5;
  an(c.ellipse(W / 2 - R, H * 0.42 - R, 2 * R, 2 * R, { t: 'radial', cx: 0.4, cy: 0.35, r: 0.6, stops: [{ o: 0, c: withAlpha(t.accent2, 0.6) }, { o: 0.55, c: withAlpha(t.accent, 0.4) }, { o: 1, c: withAlpha(t.accent, 0) }] }, 'Orb'), E('pop', 0, 1200), loop('breathe', 4000));
  grain(c, t.dark ? '#ffffff' : t.ink, 1400, 0.08);
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.24, y1: H * 0.8, anchor: 'middle', align: 'center', hs: by(g, 8.4, 9.4, 10), lines: 3, kColor: t.ink, sColor: t.ink, delay: 600 });
  void r;
  hair(c, g.M, H - g.M - 6 * u, g.w, t.line, 'Footer rule');
  an(tt(c, k.brand, { x: g.M, y: H - g.M - 3.6 * u, w: g.w / 2, size: 2.3, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 1500, 400));
  an(tt(c, k.web ?? k.date, { x: g.M + g.w / 2, y: H - g.M - 3.6 * u, w: g.w / 2, size: 2.3, face: s.y.l, color: t.ink, name: 'Website', align: 'right', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 7000);
}

/** Ticker: rows of outlined repeated words, one solid accent band carrying the headline, info card below. */
export function a6Ticker(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const word = (k.labels?.word ?? k.brand ?? 'NEW').toUpperCase();
  const rowH = 11 * u, n = Math.ceil((H * 0.62) / rowH);
  for (let i = 0; i < n; i++) {
    const o = tt(c, `${word} ${word} ${word}`, { x: 0, y: i * rowH, w: W, size: 9, align: i % 2 ? 'right' : 'left', face: s.y.h, color: t.accent, name: `Ticker row ${i + 1}`, lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.25), w: Math.max(2, 0.16 * u) } } });
    if (o) { c.overlapOk.add(o.id); an(o, E(i % 2 ? 'pan' : 'pan-right', i * 80, 900)); }
  }
  // the ticker rows overflow horizontally by design: clip them with one solid band and let the card cover the rest
  const by0 = H * 0.3, bh = by(g, 22, 24, 26) * u;
  an(c.rect(0, by0, W, bh, t.accent, 'Headline band', { rot: -3 }), E('wipe', 400, 700));
  const hd = tt(c, k.head, { x: g.M, y: by0 + 3 * u, w: g.w, size: by(g, 8, 8.8, 9.4), face: s.y.h, color: on(t.accent, t.onAccent, 3), name: 'Headline', align: 'center', lines: 2, maxH: bh - 6 * u, extra: { rot: -3 } });
  if (hd) { hd.y = Math.round((by0 + bh / 2 - hd.h / 2) * 100) / 100; c.overlapOk.add(hd.id); an(hd, E('pop', 800, 600)); }
  const cy = H * 0.62, ch = H - cy - g.M;
  an(c.rect(g.M, cy, g.w, ch, t.surface, 'Info card', { radius: 1.6 * u, stroke: { c: t.line, w: 2 } }), E('rise', 900, 600));
  const r = block(c, s, { sub: k.sub }, { x: g.M + 4 * u, w: g.w - 8 * u, y0: cy + 4 * u, y1: cy + ch - 12 * u, hs: 3, ss: 3.2, sColor: on(t.surface, t.ink), delay: 1100 });
  void r;
  btn(c, s, k.cta, g.M + 4 * u, cy + ch - 10 * u, { delay: 1600 });
  an(tt(c, k.web, { x: g.M + g.w / 2, y: cy + ch - 7.4 * u, w: g.w / 2 - 4 * u, size: 2.3, face: s.y.l, color: on(t.surface, t.muted), name: 'Website', align: 'right', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 6500);
}

/** Bento grid: photo tile, headline tile, stat tile, icon tile and CTA tile with rounded corners. */
export function a6Bento(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 4);
  c.bg(t.bg);
  const gap = 1.6 * u, x0 = g.M, y0 = g.M, w = g.w, h = H - 2 * g.M;
  const cw = (w - gap) / 2, rH = by(g, 0.58, 0.55, 0.55) * h, rH2 = h - rH - gap;
  const R = 2.4 * u;
  // A: headline tile (left, top)
  an(c.rect(x0, y0, cw, rH, t.surface, 'Headline tile', { radius: R }), E('rise', 0, 600));
  block(c, s, { kicker: k.kicker, head: k.head }, { x: x0 + 3.6 * u, w: cw - 7.2 * u, y0: y0 + 3.6 * u, y1: y0 + rH - 3.6 * u, anchor: 'bottom', hs: by(g, 6.4, 7, 7.4), hColor: on(t.surface, t.ink), kColor: ak(s, t.surface), lines: 5, bg: t.surface });
  // B: photo (right, top)
  an(pic(c, k, 0, x0 + cw + gap, y0, cw, rH, { radius: R, name: 'Photo tile' }), E('rise', 200, 700));
  // C: stat tile (left bottom), D: icon tile + E: CTA tile (right bottom split)
  const st = k.stats?.[0];
  an(c.rect(x0, y0 + rH + gap, cw, rH2, t.accent, 'Stat tile', { radius: R }), E('rise', 400, 600));
  const ink = on(t.accent, t.onAccent);
  const v = tt(c, st?.v, { x: x0 + 3.6 * u, y: y0 + rH + gap + 3 * u, w: cw - 7.2 * u, size: by(g, 9, 10, 11), face: s.y.h, color: ink, name: 'Stat', lines: 1 });
  an(v, E('pop', 900, 500));
  an(tt(c, st?.l, { x: x0 + 3.6 * u, y: (v ? v.y + v.h : y0 + rH) + 0.6 * u, w: cw - 7.2 * u, size: 2.5, face: s.y.b, color: ink, name: 'Stat label', lines: 2 }), E('fade', 1000, 400));
  const dw = (cw - gap) / 2, dy = y0 + rH + gap;
  an(c.rect(x0 + cw + gap, dy, dw, rH2, t.bg2, 'Icon tile', { radius: R, stroke: { c: t.line, w: 2 } }), E('rise', 500, 600));
  const icS = Math.min(dw, rH2) * 0.42;
  an(c.icon(k.icon ?? 'lucide:sparkles', x0 + cw + gap + dw / 2 - icS / 2, dy + rH2 / 2 - icS / 2, icS, t.accent, 'Tile icon'), E('pop', 1100, 500), loop('spin', 8000));
  const ex = x0 + cw + gap + dw + gap;
  an(c.rect(ex, dy, dw, rH2, t.ink, 'CTA tile', { radius: R }), E('rise', 600, 600));
  an(tt(c, k.cta, { x: ex + 2.4 * u, y: dy + 2.4 * u, w: dw - 4.8 * u, size: 2.8, face: s.y.h, color: on(t.ink, t.bg), name: 'CTA', lines: 3 }), E('fade', 1200, 400));
  an(c.icon('lucide:arrow-up-right', ex + dw - 6.4 * u, dy + rH2 - 6.4 * u, 4 * u, on(t.ink, t.bg), 'CTA arrow'), E('pop', 1300, 400));
  end(c, k, 7000);
}

/** Orbit: concentric rings with planets, central label disc, launch copy at the top, footer. */
export function a6Orbit(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 180));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.3, 0.28, 0.28), align: 'center', anchor: 'middle', hs: by(g, 7, 8, 8.4), lines: 2 });
  const D = Math.min(g.w * 1.05, (H - r.bottom - g.M - 8 * u) * 1.15), cx = W / 2, cy = r.bottom + 4 * u + D * 0.45;
  an(c.path(cx - D / 2, cy - D / 2, D, D, orbit(D, 4, Math.max(2, 0.14 * u)), withAlpha(t.ink, 0.22), 'Orbits'), E('fade', 300, 900), loop('spin', 20000));
  const pl: [number, number, number, string][] = [[0.5, 30, 2.4, t.accent], [0.375, 150, 1.8, t.accent2], [0.25, 260, 1.4, t.ink], [0.5, 210, 1.2, t.accent2]];
  pl.forEach(([rr0, a, sz, col], i) => {
    const rad = (a * Math.PI) / 180, R = rr0 * D;
    an(c.circle(cx + Math.sin(rad) * R, cy - Math.cos(rad) * R, sz * u, col, `Planet ${i + 1}`), E('pop', 700 + i * 150, 500));
  });
  const cd = D * 0.32;
  an(c.circle(cx, cy, cd / 2, t.accent, 'Core'), E('pop', 500, 700), loop('pulse', 2600));
  an(tt(c, k.date ?? k.off, { x: cx - cd * 0.4, y: cy - 2.6 * u, w: cd * 0.8, size: 3.2, face: s.y.h, color: on(t.accent, t.onAccent, 3), name: 'Core label', align: 'center', lines: 2 }), E('fade', 1100, 500));
  an(tt(c, k.sub, { x: g.M, y: H - g.M - 6 * u, w: g.w, size: 2.6, face: s.y.b, color: t.ink, name: 'Subheading', align: 'center', lines: 2, extra: { bgBox: { c: t.bg2, pad: 0.8 * u, radius: 0.6 * u } } }), E('fade', 1500, 500));
  end(c, k, 7000);
}

/** Halftone pop: dot gradient corner, bold headline, comic-style burst sticker with price/offer, CTA. */
export function a6Halftone(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const hw = W * 0.7, hh = H * 0.55;
  an(c.path(W - hw, H - hh, hw, hh, halftone(hw, hh, 16, 12, hw / 32), withAlpha(t.accent, 0.5), 'Halftone dots', { rot: 180 }), E('fade', 0, 900));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.86, y0: g.M, y1: H * 0.66, hs: by(g, 10, 11, 12), lines: 4, sColor: t.ink });
  const D = by(g, 24, 26, 28) * u, bx = W - g.M - D, byy = H - g.M - D;
  if (k.off) {
    an(c.path(bx, byy, D, D, seal(D, 16, 0.78), t.accent2, 'Burst', { rot: -8, stroke: { c: t.ink, w: Math.max(3, 0.4 * u) } }), E('pop', 1000, 600), loop('hop', 2400));
    an(tt(c, k.off, { x: bx + D * 0.2, y: byy + D * 0.3, w: D * 0.6, size: 4.6, face: s.y.h, color: on(t.accent2, t.ink), name: 'Burst text', align: 'center', lines: 2, extra: { rot: -8 } }), E('pop', 1100, 500));
  }
  btn(c, s, k.cta, g.M, Math.min(r.bottom + 5 * u, H - g.M - 8 * u), { bg: t.ink, color: on(t.ink, t.bg), radius: 0.4 * u, delay: 1500 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 3 * u, w: g.w * 0.5, size: 2.3, face: s.y.l, color: t.ink, name: 'Website', lines: 1, extra: { bgBox: { c: t.bg, pad: 0.5 * u, radius: 0.3 * u } } }), E('fade', 1700, 400));
  end(c, k, 6500);
}

/** Pill stack: words of the headline in coloured, slightly tilted pills stacked down the page, footer. */
export function a6Pills(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.5, face: s.y.l, color: t.ink, name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  const parts = (k.items?.length ? k.items : (k.head ?? '').split(/\s+/)).slice(0, 5);
  const cols = [t.accent, t.accent2, t.ink, t.surface, mix(t.accent, t.accent2, 0.5)];
  const top = g.M + 9 * u, bot = H - g.M - 14 * u, ph = Math.min(16 * u, (bot - top) / parts.length);
  parts.forEach((p, i) => {
    const bg = cols[i % cols.length]!, rot = [-4, 3, -2, 5, -3][i % 5]!;
    const o = tt(c, p, { x: 0, y: 0, w: g.w - 8 * u, size: Math.min(ph / u * 0.58, 11), face: s.y.h, color: on(bg, t.dark ? t.bg : '#ffffff', 3), name: `Pill ${i + 1} text`, lines: 1, extra: { rot } });
    if (!o) return;
    c.hug(o);
    const pw = o.w + 8 * u, x = g.M + (i % 2 ? g.w - pw : (g.w - pw) * 0.15), y = top + i * ph;
    const pill = c.rect(x, y, pw, ph * 0.9, bg, `Pill ${i + 1}`, { radius: ph * 0.45, rot, ...(bg === t.surface ? { stroke: { c: t.ink, w: 3 } } : {}) });
    o.x = x + 4 * u; o.y = y + (ph * 0.9 - o.h) / 2; c.front(o);
    an([pill, o], E('drop', 200 + i * 180, 600));
  });
  an(tt(c, k.sub, { x: g.M, y: H - g.M - 10 * u, w: g.w * 0.7, size: 2.6, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 }), E('fade', 1400, 500));
  an(tt(c, k.web ?? k.handle, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.ink, name: 'Website', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 6500);
}

/** Giant number tip: grainy gradient, huge numeral, tip title and text, progress dots, handle. */
export function a6Number(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 135));
  grain(c, t.dark ? '#ffffff' : '#000000', 1200, 0.07);
  const num = tt(c, k.labels?.num ?? '01', { x: g.M - 1 * u, y: g.M - 4 * u, w: g.w, size: by(g, 44, 50, 54), face: s.y.h, color: t.accent, name: 'Number', lines: 1 });
  an(num, E('rise', 0, 900));
  an(lockup(c, k.brand, W - g.M, g.M, t.ink, s, { size: 2.3, align: 'right' }), E('fade', 200, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.9, y0: (num ? num.y + num.h : H * 0.45), y1: H - g.M - 8 * u, anchor: 'bottom', hs: by(g, 7, 7.8, 8.4), lines: 3, kColor: ak(s, t.bg2), sColor: t.ink, delay: 500 });
  void r;
  const n = Number(k.labels?.of ?? 5), cur = Number((k.labels?.num ?? '1').replace(/\D/g, '')) - 1;
  const dots: Obj[] = [];
  for (let i = 0; i < n; i++) dots.push(c.rect(g.M + i * 4.4 * u, H - g.M - 2.4 * u, i === cur ? 6 * u : 2.4 * u, 1.2 * u, i === cur ? t.accent : withAlpha(t.ink, 0.25), `Dot ${i + 1}`, { radius: 0.6 * u }));
  dots.forEach((d, i) => { if (i > cur) d.x += 3.6 * u; });
  an(dots, E('fade', 1400, 400));
  an(tt(c, k.handle, { x: g.M + g.w / 2, y: H - g.M - 3.4 * u, w: g.w / 2, size: 2.3, face: s.y.l, color: t.ink, name: 'Handle', align: 'right', lines: 1 }), E('fade', 1500, 400));
  end(c, k, 6500);
}
void NONE; void split;
