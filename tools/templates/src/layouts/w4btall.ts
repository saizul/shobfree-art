/** W4-B story (9:16) and Pinterest (2:3) layouts. Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha } from '../color.ts';
import { pill } from './common.ts';
import * as K2 from './social2kit.ts';
import * as B from './w4bkit.ts';

/* 21. Shop story: photo top, rounded sheet with product, rating, price, swipe cue. */
export function b4StoryShop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const phh = H * 0.6;
  B.ph(c, 0, 0, W, phh + 6 * u, 'none', k.labels?.photo);
  c.rect(0, 0, W, 26 * u, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0.7) }, { o: 0.6, c: withAlpha('#000000', 0.35) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Top scrim');
  B.brand(c, k.brand, M, M, 3 * u, '#ffffff', pal.accent);
  if (k.kicker) pill(c, k.kicker, { x: W - M, y: M - 1 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Kicker' });
  const sy = phh;
  c.rect(0, sy, W, H - sy, pal.bg, 'Sheet', { radius: 6 * u, shadow: B.soft(c, 0.18, -0.6, 4) });
  c.rect(W / 2 - 6 * u, sy + 2.4 * u, 12 * u, 1 * u, pal.deco, 'Sheet handle', { radius: 0.5 * u });
  const res = B.lines(c, M, W - 2 * M, sy + 7 * u, H - 22 * u, [
    { s: k.head, size: 7.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { gap: 1.6 * u, extra: () => [B.stars(c, M, 0, 3.6 * u, pal.accent)] });
  const py = res.bottom + 3 * u;
  if (k.price) {
    const pt = c.hug(c.text(k.price, { x: M, y: py, w: W * 0.45, size: 8 * u, role: 'num', name: 'Price', color: pal.ink, maxLines: 1 }));
    if (k.old) c.text(k.old, { x: pt.x + pt.w + 3 * u, y: py + 3 * u, w: W * 0.3, size: 3.4 * u, name: 'Old price', color: pal.muted, maxLines: 1, extra: { strike: true } });
  }
  if (k.cta) {
    c.icon('lucide:chevrons-up', W / 2 - 3 * u, H - 19 * u, 6 * u, pal.accent, 'Swipe cue');
    pill(c, k.cta, { x: W / 2, y: H - 12 * u, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' });
  }
}

/* 22. This-or-that vote story: two stacked photos with A/B labels and an "or" badge. items: "label|detail" */
export function b4StoryVote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.accent);
  const hb = B.lines(c, M, W - 2 * M, M + 4 * u, H * 0.17, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  const it = B.rows(k);
  const y0 = hb.bottom + 4 * u, y1 = H - (k.brand ? 12 : 6) * u, g = 3 * u;
  const ph2 = (y1 - y0 - g) / 2;
  [0, 1].forEach((i) => {
    const y = y0 + i * (ph2 + g);
    c.rect(M, y, W - 2 * M, ph2, pal.deco, 'Photo backing', { radius: 4 * u });
    B.ph(c, M, y, W - 2 * M, ph2, 'rounded', i ? k.labels?.photo2 ?? k.labels?.photo : k.labels?.photo);
    const [lab, det] = it[i] ?? [i ? 'B' : 'A'];
    const cw = W - 2 * M - 8 * u;
    const cardH = det ? 13 * u : 9 * u;
    const cy = y + ph2 - cardH - 3 * u;
    c.rect(M + 4 * u, cy, cw, cardH, withAlpha(pal.surface, 0.95), 'Option card', { radius: 2.5 * u });
    c.circle(M + 10 * u, cy + cardH / 2, 4 * u, i ? pal.ink : pal.accent, 'Option disc');
    B.vc(c.text(i ? 'B' : 'A', { x: M + 6 * u, y: 0, w: 8 * u, size: 4 * u, role: 'head', name: 'Option letter', color: i ? pal.surface : pal.onAccent, align: 'center', maxLines: 1 }), cy + cardH / 2);
    B.lines(c, M + 16 * u, cw - 14 * u, cy, cy + cardH, [
      { s: lab, size: 3.6 * u, role: 'head', color: pal.ink, lines: 1, name: 'Option' },
      { s: det, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Option detail' },
    ], { anchor: 'middle', gap: 0.4 * u });
  });
  const oy = y0 + ph2 + g / 2;
  c.circle(W / 2, oy, 6.5 * u, pal.ink, 'Or badge', { stroke: { c: pal.accent, w: 1 * u } });
  B.vc(c.text(k.labels?.or ?? 'or', { x: W / 2 - 5 * u, y: 0, w: 10 * u, size: 4 * u, role: 'head', name: 'Or', color: pal.bg, align: 'center', maxLines: 1 }), oy);
  B.brand(c, k.brand, W / 2, H - 8.5 * u, 2.8 * u, pal.onAccent, pal.onAccent, 'center');
}

/* 23. Boarding pass story (travel): photo backdrop, pass card with codes, grid, barcode. labels: from, to, fromCity, toCity */
export function b4BoardingPass(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const p = c.photoBg(0, 0, W, H * 0.62, k.labels?.photo ?? 'travel');
  if (!p) c.rect(0, 0, W, H * 0.62, lin(160, pal.accent, pal.accent2), 'Photo fallback');
  K2.scrim(c, 0, 0, W, H * 0.62, pal.bg, 180, 0, 'Photo fade');
  const hb = B.lines(c, M, W - 2 * M, M + 4 * u, H * 0.3, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.ink, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
  ], { anchor: 'bottom', gap: 1.4 * u });
  void hb;
  const L = k.labels ?? {};
  const cx = M, cw = W - 2 * M, cy = H * 0.34, ch = H * 0.56;
  const stubY = ch * 0.72;
  c.path(cx, cy, cw, ch, B.ticketHD(cw, ch, 3.4 * u, stubY), pal.surface, 'Pass card', { shadow: B.soft(c, 0.25, 1, 5) });
  c.rect(cx, cy, cw, 11 * u, pal.accent, 'Pass header', { radius: 3 * u });
  c.rect(cx, cy + 6 * u, cw, 5 * u, pal.accent, 'Pass header base');
  B.vc(c.text(k.brand ?? 'Boarding pass', { x: cx + 5 * u, y: 0, w: cw * 0.6, size: 3 * u, role: 'label', name: 'Carrier', color: pal.onAccent, maxLines: 1 }), cy + 5.5 * u);
  c.icon('lucide:plane', cx + cw - 10 * u, cy + 2.5 * u, 6 * u, pal.onAccent, 'Plane icon');
  const ry = cy + 16 * u, colW = cw / 2 - 8 * u;
  const code = (x: number, al: 'left' | 'right', a?: string, b?: string) => {
    c.text(a ?? '', { x, y: ry, w: colW, size: 14 * u, role: 'head', name: 'Airport code', color: pal.ink, align: al, maxLines: 1, lineH: 1 });
    c.text(b ?? '', { x, y: ry + 16 * u, w: colW, size: 2.8 * u, name: 'City', color: pal.muted, align: al, maxLines: 1 });
  };
  code(cx + 5 * u, 'left', L.from, L.fromCity);
  code(cx + cw - 5 * u - colW, 'right', L.to, L.toCity);
  c.path(cx + cw / 2 - 6 * u, ry + 5 * u, 12 * u, 0.5 * u, B.dashLineD(12 * u, 0.5 * u, 1.4 * u, 1 * u), pal.muted, 'Route line');
  c.icon('lucide:plane', cx + cw / 2 - 3 * u, ry + 1.2 * u, 6 * u, pal.accent, 'Route plane');
  const st = (k.stats ?? []).slice(0, 4);
  const gy = ry + 24 * u, gw = (cw - 10 * u) / 2;
  st.forEach((s, i) => {
    const x = cx + 5 * u + (i % 2) * gw, y = gy + Math.floor(i / 2) * 11 * u;
    c.text(s.l, { x, y, w: gw - 2 * u, size: 2.4 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.text(s.v, { x, y: y + 3.6 * u, w: gw - 2 * u, size: 4 * u, role: 'head', name: 'Field value', color: pal.ink, maxLines: 1 });
  });
  c.path(cx + 4 * u, cy + stubY - 0.25 * u, cw - 8 * u, 0.5 * u, B.dashLineD(cw - 8 * u, 0.5 * u, 1.6 * u, 1.2 * u), pal.deco, 'Tear line');
  const by = cy + stubY + 4 * u, bh = ch - stubY - 8 * u;
  const bars = B.barsD(cw * 0.5, bh, Array.from({ length: 34 }, (_, i) => 0.6 + ((i * 37) % 11) / 30), 0.6);
  c.path(cx + 5 * u, by, cw * 0.5, bh, bars, pal.ink, 'Barcode');
  B.lines(c, cx + cw * 0.58, cw * 0.38, by, by + bh, [
    { s: k.price, size: 6 * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
    { s: k.off, size: 2.5 * u, color: pal.muted, lines: 2, name: 'Price note' },
  ], { anchor: 'middle', gap: 0.6 * u, align: 'right' });
  if (k.cta) pill(c, k.cta, { x: W / 2, y: H - 8 * u, size: 3 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' });
}

/* 24. Pin list: colour title band, 3 stacked photos with numbered captions. items: "caption" */
export function b4PinList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, 3);
  const bandH = H * 0.24;
  c.rect(0, 0, W, bandH, pal.accent, 'Title band');
  B.lines(c, M + 2 * u, W - 2 * M - 4 * u, 3 * u, bandH - 3 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  const y0 = bandH + 3 * u, y1 = H - (k.web ? 9 : 3) * u, g = 2.4 * u;
  const n = Math.max(items.length, 1), rh = (y1 - y0 - (n - 1) * g) / n;
  items.forEach((cap, i) => {
    const y = y0 + i * (rh + g);
    const left = i % 2 === 0;
    const pw = W * 0.58;
    const px = left ? M : W - M - pw;
    B.ph(c, px, y, pw, rh, 'rounded', k.labels?.[`photo${i + 1}`] ?? k.labels?.photo);
    const tx = left ? px + pw + 3 * u : M, tw = W - pw - 2 * M - 3 * u;
    c.text(String(i + 1).padStart(2, '0'), { x: tx, y: y + 2 * u, w: tw, size: 9 * u, role: 'num', name: 'Number', color: pal.accent, maxLines: 1, align: left ? 'left' : 'right', lineH: 1 });
    B.lines(c, tx, tw, y + 13 * u, y + rh, [{ s: cap, size: 3.6 * u, role: 'head', color: pal.ink, lines: 5, name: 'Caption' }], { align: left ? 'left' : 'right' });
  });
  if (k.web) c.text(k.web, { x: M, y: H - 6.5 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Website', color: pal.muted, align: 'center', maxLines: 1 });
}

/* 25. Pin recipe / how-to: photo top, title tab, two lists (ingredients + steps). */
export function b4PinRecipe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const phh = H * 0.4;
  B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo ?? 'food');
  const tw = W - 2 * M - 4 * u;
  const tb = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M + 4 * u, y: 0, w: tw - 4 * u, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
    c.text(k.head, { x: M + 4 * u, y: 0, w: tw - 4 * u, size: 7 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
  ], { y0: phh - 8 * u, y1: phh + 14 * u, gap: () => 1 * u, anchor: 'middle' });
  const card = c.rect(M + 2 * u, tb.top - 3 * u, tw, tb.bottom - tb.top + 6 * u, pal.surface, 'Title card', { radius: 2.5 * u, shadow: B.soft(c, 0.16, 0.8, 3) });
  c.drop(card); c.objs.splice(c.objs.length - (k.kicker ? 2 : 1), 0, card);
  const L = k.labels ?? {};
  const st = (k.stats ?? []).slice(0, 3);
  let y = tb.bottom + 6 * u;
  if (st.length) {
    const cw = (W - 2 * M) / st.length;
    st.forEach((s, i) => {
      c.text(s.v, { x: M + i * cw, y, w: cw, size: 4 * u, role: 'num', name: 'Stat value', color: pal.accent, align: 'center', maxLines: 1 });
      c.text(s.l, { x: M + i * cw, y: y + 5.4 * u, w: cw, size: 2.3 * u, role: 'label', name: 'Stat label', color: pal.muted, align: 'center', maxLines: 1 });
    });
    y += 11 * u;
  }
  const items = k.items ?? [];
  const steps = (k.labels?.steps ?? '').split('|').filter(Boolean);
  const colW = (W - 2 * M - 5 * u) / 2;
  const y1 = H - (k.web ? 8 : 4) * u;
  c.fitStack((s) => {
    const out: Obj[] = [];
    out.push(c.text(L.list1 ?? 'You need', { x: M, y: 0, w: colW, size: 2.6 * u, role: 'label', name: 'List title', color: pal.accent, maxLines: 1 }));
    let yy = 4.4 * u;
    for (const it of items) {
      out.push(c.circle(M + 0.7 * u, yy + 1.7 * u * s, 0.7 * u, pal.accent, 'Bullet'));
      const t = c.text(it, { x: M + 2.6 * u, y: yy, w: colW - 2.6 * u, size: 2.7 * u * s, name: 'Item', color: pal.ink, maxLines: 2 });
      out.push(t); yy += t.h + 1 * u * s;
    }
    const x2 = M + colW + 5 * u;
    out.push(c.text(L.list2 ?? 'Steps', { x: x2, y: 0, w: colW, size: 2.6 * u, role: 'label', name: 'List title', color: pal.accent, maxLines: 1 }));
    yy = 4.4 * u;
    steps.forEach((st2, i) => {
      out.push(c.text(String(i + 1), { x: x2, y: yy, w: 3 * u, size: 2.8 * u, role: 'num', name: 'Step number', color: pal.accent, maxLines: 1 }));
      const t = c.text(st2, { x: x2 + 3.6 * u, y: yy, w: colW - 3.6 * u, size: 2.7 * u * s, name: 'Step', color: pal.ink, maxLines: 4 });
      out.push(t); yy += t.h + 1.4 * u * s;
    });
    return [out];
  }, { y0: y, y1, gap: () => 0, anchor: 'top' });
  c.rect(M + colW + 2.4 * u, y, 0.2 * u, y1 - y - 2 * u, pal.deco, 'Column rule');
  if (k.web) c.text(k.web, { x: M, y: H - 6 * u, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Website', color: pal.muted, align: 'center', maxLines: 1 });
}

/* 26. Lifestyle quote: full photo, dark wash, framed serif quote. */
export function b4PhotoQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (!p) c.rect(0, 0, W, H, lin(160, pal.bg2, pal.deco), 'Photo fallback');
  c.rect(0, 0, W, H, withAlpha('#111111', 0.52), 'Dark wash');
  const M = 9 * u;
  const fr = c.rect(M, M * (B.tall(c) ? 2.4 : 1), W - 2 * M, H - 2 * M * (B.tall(c) ? 2.4 : 1), { t: 'none' }, 'Frame', { stroke: { c: withAlpha('#ffffff', 0.7), w: 0.3 * u } });
  B.lines(c, M + 6 * u, W - 2 * M - 12 * u, fr.y + 8 * u, fr.y + fr.h - 8 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: '#ffffff', lines: 1, name: 'Kicker' },
    { s: k.quote ?? k.head, size: 7.4 * u, role: 'head', color: '#ffffff', lines: 7, name: 'Quote', italic: false },
    { s: k.author ? `— ${k.author}` : undefined, size: 3 * u, color: '#ffffff', lines: 1, name: 'Author' },
  ], { align: 'center', anchor: 'middle', gap: 3 * u });
  if (k.handle || k.brand) {
    const t = c.text(k.handle ?? k.brand, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Handle', color: '#ffffff', align: 'center', maxLines: 1 });
    t.y = fr.y + fr.h - t.h / 2;
    c.hug(t, 4 * u);
    const bg = c.rect(t.x - 1 * u, t.y - 0.6 * u, t.w + 2 * u, t.h + 1.2 * u, withAlpha('#111111', 0.9), 'Handle plate');
    c.drop(bg); c.objs.splice(c.objs.indexOf(t), 0, bg);
  }
}
