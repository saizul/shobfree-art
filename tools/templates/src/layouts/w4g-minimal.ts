/**
 * W4-G minimal layouts (clean grids, hairlines, lots of air). Every layout adapts to square, 4:5, story/pin and 16:9.
 * Original compositions written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fr, tb, tx, vmid, pair, bottom, pp, disc, rectP, ringD, leader, read, onColor, mix, withAlpha, hface, soft, stack, type Box } from './w4g-kit.ts';
import { photo } from './w4d-kit.ts';

/** Museum-label post: matted photo + caption block with an index tag. */
export function g4Gallery(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const ph: Box = F.wide ? { x: M, y: M, w: W * 0.52, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.56 : F.port ? 0.56 : 0.54) };
  c.rect(ph.x - 1.2 * u, ph.y - 1.2 * u, ph.w + 2.4 * u, ph.h + 2.4 * u, pal.surface, 'Mat', { shadow: soft(c, 0.1) });
  photo(c, ph.x, ph.y, ph.w, ph.h, 'none', k.labels?.photo);
  const no = k.labels?.no;
  if (no) {
    const t = tx(c, no, 0, 0, 20 * u, 2.6 * u * F.ts, pal.ink, { role: 'label', name: 'Index' });
    c.hug(t, 2);
    const bw = t.w + 3.2 * u, bh = t.h + 2 * u;
    c.rect(ph.x, ph.y + ph.h - bh, bw, bh, pal.surface, 'Index tag');
    t.x = ph.x + 1.6 * u; t.y = ph.y + ph.h - bh + u; c.front(t);
  }
  const txt: Box = F.wide ? { x: ph.x + ph.w + 6 * u, y: M, w: W - ph.x - ph.w - 6 * u - M, h: H - 2 * M - 6 * u } : { x: M, y: ph.y + ph.h + 5 * u, w: W - 2 * M, h: H - ph.y - ph.h - 5 * u - M - 5 * u };
  c.line(txt.x, txt.y, F.wide ? txt.w : 12 * u, pal.ink, 0.15 * u, 'Hairline');
  tb(c, k, { ...txt, y: txt.y + 2.5 * u, h: txt.h - 2.5 * u }, { head: 6.4 * u * F.ts, face: hface(c, k), anchor: 'top', headLines: 3, subLines: F.tall ? 5 : 3, cta: 'text' });
  bottom(c, k);
}

/** Swiss grid: oversized index number, headline, three hairline columns. */
export function g4Columns(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, 3).map(pair);
  const no = k.labels?.no ?? '01';
  const big = tx(c, no, M - 0.6 * u, M - 2 * u, W * 0.5, (F.wide ? 26 : 30) * u, pal.accent, { role: 'num', name: 'Index number', lineH: 0.95 });
  c.hug(big);
  let colTop = F.tall ? H * 0.5 : F.wide ? H * 0.56 : H * 0.6;
  const hb: Box = F.wide ? { x: W * 0.36, y: M, w: W * 0.64 - M, h: colTop - M - 4 * u } : { x: M, y: big.y + big.h + 2 * u, w: W - 2 * M, h: colTop - big.y - big.h - 6 * u };
  const hr = tb(c, k, hb, { head: 7.2 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'bottom' : 'top', headLines: 3, subLines: 2, cta: 'none' });
  const bot = H - M - 6 * u;
  if (!F.wide) colTop = Math.min(colTop, hr.bottom + (F.tall ? 10 : 7) * u);
  if (F.tall) {
    const rh = (bot - colTop) / items.length;
    items.forEach(([a, b], i) => {
      const y = colTop + i * rh;
      c.line(M, y, W - 2 * M, pal.ink, 0.12 * u, 'Hairline');
      tx(c, String(i + 1).padStart(2, '0'), M, y + 2.4 * u, 10 * u, 2.6 * u * F.ts, pal.accent, { role: 'label', name: 'Column number' });
      stack(c, M + 14 * u, W - 2 * M - 14 * u, y + 2 * u, y + rh - 2 * u, [
        { s: a, size: 4 * u * F.ts, role: 'head', color: pal.ink, lines: 2, name: 'Column title' },
        { s: b, size: 2.8 * u * F.ts, color: pal.muted, lines: 3, name: 'Column text', gap: 1 },
      ], { align: 'left', anchor: 'top' });
    });
  } else {
    const g = 4 * u, cw = (W - 2 * M - g * (items.length - 1)) / items.length;
    items.forEach(([a, b], i) => {
      const x = M + i * (cw + g);
      c.line(x, colTop, cw, pal.ink, 0.12 * u, 'Hairline');
      tx(c, String(i + 1).padStart(2, '0'), x, colTop + 2 * u, cw, 2.4 * u * F.ts, pal.accent, { role: 'label', name: 'Column number' });
      stack(c, x, cw, colTop + 6.5 * u, bot - 2 * u, [
        { s: a, size: 3.5 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Column title' },
        { s: b, size: 2.5 * u * F.ts, color: pal.muted, lines: 6, name: 'Column text', gap: 1.2 },
      ], { align: 'left', anchor: 'top' });
    });
  }
  bottom(c, k);
}

/** One giant word across the base, quiet text above. */
export function g4BigWord(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const word = (k.labels?.word ?? 'Calm').toUpperCase();
  const wf = hface(c, k, k.labels?.wf ?? 'bebas-neue', 400);
  const wt = c.text(word, { x: M, y: 0, w: W - 2 * M, size: (F.wide ? 40 : F.tall ? 34 : 36) * u, face: wf, name: 'Big word', color: pal.accent, align: 'left', maxLines: 1, lineH: 0.9 });
  c.hug(wt, 0);
  wt.y = H - M - 5 * u - wt.h;
  c.line(M, wt.y - 3 * u, W - 2 * M, pal.ink, 0.12 * u, 'Hairline');
  const by = M + 2 * u, bh = wt.y - 6 * u - by;
  const b: Box = F.wide ? { x: W * 0.45, y: by, w: W * 0.55 - M, h: bh } : { x: F.tall ? M : W * 0.3, y: by + (F.tall ? 6 * u : 0), w: F.tall ? W - 2 * M : W * 0.7 - M, h: bh - (F.tall ? 6 * u : 0) };
  if (F.tall || F.port) {
    const R = W * 0.3;
    c.path(W - M - 2 * R, M + 4 * u, 2 * R, 2 * R, ringD(R, R, R, 0.25 * u, 80), mix(pal.accent, pal.bg, 0.55), 'Ring ornament');
    c.circle(W - M - R, M + 4 * u + R, R * 0.12, pal.accent, 'Ring dot');
  }
  tb(c, k, F.tall || F.port ? { ...b, y: b.y + W * 0.5, h: b.h - W * 0.5 } : b, { head: (F.tall ? 7.4 : 6) * u * F.ts, face: hface(c, k), anchor: F.tall || F.port ? 'bottom' : 'top', headLines: 4, subLines: 4, cta: 'text' });
  if (k.labels?.no) tx(c, k.labels.no, M, M + 2 * u, W * 0.25, 2.5 * u * F.ts, pal.muted, { role: 'label', name: 'Index' });
  bottom(c, k);
}

/** Dot timeline: horizontal on square/wide, vertical on tall formats. */
export function g4Timeline(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, F.tall ? 5 : 4).map(pair);
  const vertical = F.tall || F.port;
  const hb: Box = { x: M, y: M, w: W - 2 * M, h: vertical ? H * 0.24 : H * 0.34 };
  const r = tb(c, k, hb, { head: 7 * u * F.ts, face: hface(c, k), anchor: 'top', headLines: 3, subLines: 2, cta: 'none' });
  if (vertical) {
    const y0 = r.bottom + 7 * u, y1 = H - M - 8 * u, step = (y1 - y0) / items.length, lx = M + 2.4 * u;
    c.rect(lx - 0.15 * u, y0 + 1.5 * u, 0.3 * u, step * (items.length - 1), pal.accent2 === pal.bg ? pal.deco : mix(pal.ink, pal.bg, 0.7), 'Timeline line');
    items.forEach(([a, b], i) => {
      const y = y0 + i * step;
      c.circle(lx, y + 1.6 * u, 1.6 * u, i === items.length - 1 ? pal.accent : pal.bg, 'Timeline dot', { stroke: { c: pal.accent, w: 0.5 * u } });
      stack(c, M + 8 * u, W - 2 * M - 8 * u, y - 0.4 * u, y + step - 2 * u, [
        { s: a, size: 2.6 * u * F.ts, role: 'label', color: read(pal.accent, [pal.bg], 4.5), lines: 1, name: 'Step label' },
        { s: b, size: 3.4 * u * F.ts, color: pal.ink, lines: 3, name: 'Step text', gap: 0.8 },
      ], { align: 'left', anchor: 'top' });
    });
  } else {
    const ly = F.wide ? H * 0.56 : H * 0.55, x0 = M + 2 * u, x1 = W - M - 2 * u, step = (x1 - x0) / Math.max(1, items.length - 1);
    c.rect(x0, ly - 0.15 * u, x1 - x0, 0.3 * u, mix(pal.ink, pal.bg, 0.7), 'Timeline line');
    const cw = Math.min(step * 0.64, 34 * u);
    items.forEach(([a, b], i) => {
      const x = x0 + i * step;
      c.circle(x, ly, 1.6 * u, i === items.length - 1 ? pal.accent : pal.bg, 'Timeline dot', { stroke: { c: pal.accent, w: 0.5 * u } });
      const al = i === 0 ? 'left' : i === items.length - 1 ? 'right' : 'center';
      const bx = al === 'left' ? x - 1.6 * u : al === 'right' ? x + 1.6 * u - cw : x - cw / 2;
      tx(c, a, bx, ly - 7 * u, cw, 2.6 * u * F.ts, read(pal.accent, [pal.bg], 4.5), { role: 'label', name: 'Step label', align: al });
      stack(c, bx, cw, ly + 4 * u, H - M - 8 * u, [{ s: b, size: 2.9 * u * F.ts, color: pal.ink, lines: 5, name: 'Step text' }], { align: al, anchor: 'top' });
    });
  }
  bottom(c, k);
}

/** Contents list: numbered rows with dotted leaders. */
export function g4Index(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, F.tall ? 7 : F.wide ? 5 : 6).map(pair);
  const hb: Box = F.wide ? { x: M, y: M, w: W * 0.36, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.28) };
  const r = tb(c, k, hb, { head: 7.4 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'middle' : 'top', headLines: 3, subLines: 2, cta: 'text' });
  const lx = F.wide ? W * 0.44 : M, lw = F.wide ? W - lx - M : W - 2 * M;
  const y0 = F.wide ? M + 2 * u : r.bottom + 5 * u, y1 = H - M - 7 * u, rh = (y1 - y0) / items.length;
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh, cy = y + rh / 2;
    c.line(lx, y, lw, mix(pal.ink, pal.bg, 0.75), 0.1 * u, 'Row rule');
    const s = Math.min(3.4 * u * F.ts, rh * 0.36);
    const n = vmid(tx(c, String(i + 1).padStart(2, '0'), lx, 0, 8 * u, s * 0.8, pal.accent, { role: 'label', name: 'Row number' }), cy);
    const bt = b ? c.hug(tx(c, b, lx + lw * 0.6, 0, lw * 0.4, s * 0.82, pal.muted, { name: 'Row detail', align: 'right' })) : undefined;
    if (bt) vmid(bt, cy);
    const at = c.hug(vmid(tx(c, a, lx + 9 * u, 0, lw * (b ? 0.58 : 0.9) - 9 * u, s, pal.ink, { role: 'head', name: 'Row title' }), cy));
    const lx0 = at.x + at.w + 1.5 * u, lx1 = (bt ? bt.x : lx + lw) - 1.5 * u;
    if (lx1 - lx0 > 4 * u) c.path(lx0, cy + s * 0.2, lx1 - lx0, 0.5 * u, leader(lx1 - lx0, 0.22 * u, 1.3 * u), mix(pal.ink, pal.bg, 0.55), 'Leader');
    void n;
  });
  c.line(lx, y1, lw, mix(pal.ink, pal.bg, 0.75), 0.1 * u, 'Row rule');
  bottom(c, k);
}

/** Single large circle with the headline inside, satellite ring. */
export function g4Orb(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const R = F.wide ? H * 0.38 : F.tall ? W * 0.4 : F.port ? W * 0.32 : W * 0.29;
  const cx = F.wide ? W * 0.68 : F.tall ? W / 2 : W * 0.6, cy = F.wide ? H * 0.5 : F.tall ? H * 0.36 : F.port ? H * 0.38 : H * 0.37;
  c.circle(cx, cy, R, pal.accent, 'Orb');
  c.path(cx - R * 1.32, cy - R * 1.32, R * 2.64, R * 2.64, ringD(R * 1.32, R * 1.32, R * 1.18, 0.12 * u, 72), mix(pal.ink, pal.bg, 0.7), 'Orbit ring');
  c.circle(cx + R * 1.18 * Math.cos(-0.7), cy + R * 1.18 * Math.sin(-0.7), 1.6 * u, pal.ink, 'Satellite');
  const fg = pal.onAccent;
  stack(c, cx - R * 0.72, R * 1.44, cy - R * 0.62, cy + R * 0.62, [
    { s: k.kicker, size: 2.5 * u * F.ts, role: 'label', color: fg, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.wide ? 6 : 7) * u * F.ts, face: hface(c, k), color: fg, lines: 4, name: 'Headline', gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
  const tbx: Box = F.wide ? { x: M, y: M, w: W * 0.36, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: cy + R * 1.4, w: W - 2 * M, h: H - cy - R * 1.4 - M - 6 * u } : { x: M, y: cy + R * 1.22, w: W * 0.66, h: H - cy - R * 1.22 - M - 6 * u };
  stack(c, tbx.x, tbx.w, tbx.y, tbx.y + tbx.h, [
    { s: k.sub, size: 3.2 * u * F.ts, color: pal.muted, lines: 5, name: 'Subheading' },
    k.cta && ((kk: number) => [c.text(k.cta!, { x: tbx.x, y: 0, w: tbx.w, size: Math.max(2.8 * u * F.ts * kk, c.minFont), role: 'label', name: 'Call to action', color: read(pal.accent, [pal.bg], 4.5), align: F.tall ? 'center' : 'left', maxLines: 1 })]),
  ], { align: F.tall ? 'center' : 'left', anchor: F.wide ? 'bottom' : 'top', gap: 2.4 });
  bottom(c, k);
}

/** Colour panel with one big figure + text column. */
export function g4SideTab(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const st = k.stats?.[0] ?? { v: k.labels?.no ?? '01', l: k.kicker ?? '' };
  const vertical = F.tall || F.port;
  const pb: Box = vertical ? { x: 0, y: 0, w: W, h: H * (F.tall ? 0.36 : 0.38) } : { x: 0, y: 0, w: W * (F.wide ? 0.38 : 0.4), h: H };
  c.rect(pb.x, pb.y, pb.w, pb.h, pal.accent, 'Panel');
  const fg = pal.onAccent;
  stack(c, pb.x + M, pb.w - 2 * M, pb.y + M, pb.y + pb.h - M, [
    { s: st.v, size: (vertical ? 22 : 18) * u, face: hface(c, k), color: fg, lines: 1, name: 'Figure', lineH: 1 },
    { s: st.l, size: 2.8 * u * F.ts, color: fg, lines: 3, name: 'Figure label', gap: 1 },
  ], { align: 'left', anchor: vertical ? 'bottom' : 'middle' });
  const tbx: Box = vertical ? { x: M, y: pb.h + 5 * u, w: W - 2 * M, h: H - pb.h - 5 * u - M - 6 * u } : { x: pb.w + 5 * u, y: M, w: W - pb.w - 5 * u - M, h: H - 2 * M - 6 * u };
  const kk = { ...k, kicker: k.stats?.[0] ? k.kicker : undefined };
  tb(c, kk, tbx, { head: 6.4 * u * F.ts, face: hface(c, k), anchor: vertical ? 'top' : 'middle', headLines: 4, subLines: 4, cta: 'text',
    extra: (k.items ?? []).slice(0, 3).map((s) => ({ s: '— ' + s, size: 2.8 * u * F.ts, color: pal.ink, lines: 2, name: 'Point', gap: 1.2 })) });
  bottom(c, k, vertical ? {} : { x0: pb.w + 5 * u, noRight: true });
}

/** Memo card: hairline fields, message and a signature. */
export function g4Memo(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg2);
  const cb: Box = F.wide ? { x: W * 0.16, y: M * 0.8, w: W * 0.68, h: H - 1.6 * M } : { x: M * 0.8, y: M * (F.tall ? 2 : 1), w: W - 1.6 * M, h: H - M * (F.tall ? 4 : 2) - 4 * u };
  c.rect(cb.x, cb.y, cb.w, cb.h, pal.surface, 'Memo card', { shadow: soft(c, 0.12) });
  const p = 5 * u, ix = cb.x + p, iw = cb.w - 2 * p;
  const top = tx(c, k.labels?.memo ?? 'Memo', ix, cb.y + p, iw * 0.5, 2.6 * u * F.ts, pal.accent, { role: 'label', name: 'Memo label' });
  if (k.date) tx(c, k.date, ix + iw * 0.5, cb.y + p, iw * 0.5, 2.6 * u * F.ts, pal.muted, { role: 'label', name: 'Date', align: 'right' });
  let y = top.y + top.h + 2.4 * u;
  c.line(ix, y, iw, pal.ink, 0.2 * u, 'Rule');
  y += 2.4 * u;
  for (const it of (k.items ?? []).slice(0, 3)) {
    const [a, b] = pair(it);
    const la = tx(c, a, ix, y, 16 * u, 2.4 * u * F.ts, pal.muted, { role: 'label', name: 'Field label' });
    tx(c, b, ix + 17 * u, y - 0.2 * u, iw - 17 * u, 2.8 * u * F.ts, pal.ink, { name: 'Field value' });
    y += Math.max(la.h, 3.4 * u * F.ts) + 1.4 * u;
    c.line(ix, y, iw, mix(pal.ink, pal.surface, 0.8), 0.1 * u, 'Field rule');
    y += 2 * u;
  }
  const sigH = k.author ? 9 * u : 0;
  tb(c, { ...k, kicker: undefined, cta: undefined }, { x: ix, y: y + 2 * u, w: iw, h: cb.y + cb.h - p - sigH - y - 2 * u }, { head: 6 * u * F.ts, face: hface(c, k), anchor: 'top', headLines: 4, subLines: F.tall ? 9 : 6, bgs: [pal.surface] });
  if (k.author) tx(c, k.author, ix, cb.y + cb.h - p - 6.5 * u, iw, 4.6 * u, pal.ink, { role: 'script', name: 'Signature' });
  if (k.brand || k.handle) bottom(c, k, F.wide ? { y: H - M * 0.55, x0: cb.x, x1: cb.x + cb.w, size: 2 * u } : { y: H - M - u });
}

/** Dictionary entry: word, pronunciation, part of speech, numbered senses. */
export function g4Define(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const x = M, w = F.wide ? W * 0.44 : W - 2 * M;
  const senses = (k.items ?? []).slice(0, 3);
  if (F.wide) {
    c.rect(W * 0.52, 0, W * 0.48, H, pal.bg2, 'Senses panel');
    stack(c, W * 0.56, W * 0.44 - M, M, H - M - 6 * u, [
      ...senses.flatMap((s, i) => [{ s: `${i + 1}.  ${s}`, size: 3.6 * u * F.ts, color: pal.ink, lines: 4, name: 'Sense', gap: i ? 2.4 : 0 }]),
      { s: k.sub, size: 3 * u * F.ts, color: pal.muted, lines: 3, name: 'Example', gap: 3, italic: true },
    ], { align: 'left', anchor: 'middle' });
  }
  const res = stack(c, x, w, M, H - M - 8 * u, [
    { s: k.kicker, size: 2.5 * u * F.ts, role: 'label', color: read(pal.accent, [pal.bg], 4.5), lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u * F.ts, face: hface(c, k), color: pal.ink, lines: 2, name: 'Word', gap: 2 },
    (kk: number) => {
      const out: Obj[] = [];
      const ph = tx(c, k.labels?.ph ?? '', x, 0, w * 0.6, 3.2 * u * F.ts * kk, pal.muted, { name: 'Pronunciation' });
      c.hug(ph);
      out.push(ph);
      if (k.labels?.pos) {
        const t = tx(c, k.labels.pos, 0, 0, w * 0.4, Math.max(2.3 * u * F.ts * kk, c.minFont), pal.accent, { role: 'label', name: 'Part of speech' });
        c.hug(t, 1);
        const bx = ph.x + ph.w + 3 * u;
        const box = c.rect(bx, ph.y + (ph.h - t.h - 1.2 * u) / 2, t.w + 2.4 * u, t.h + 1.2 * u, { t: 'none' }, 'Part of speech box', { radius: 0.6 * u, stroke: { c: pal.accent, w: 0.25 * u } });
        t.x = bx + 1.2 * u; t.y = box.y + 0.6 * u; c.front(t);
        out.push(box, t);
      }
      return out;
    },
    (kk: number) => [c.line(x, 0, w, pal.ink, 0.15 * u * kk, 'Rule')],
    ...(F.wide ? [] : senses.flatMap((s, i) => [{ s: `${i + 1}.  ${s}`, size: 3.4 * u * F.ts, color: pal.ink, lines: 4, name: 'Sense', gap: i ? 1.6 : 3 }])),
    !F.wide && { s: k.sub, size: 2.9 * u * F.ts, color: pal.muted, lines: 3, name: 'Example', gap: 2.6, italic: true },
  ], { align: 'left', anchor: 'middle' });
  void res;
  bottom(c, k, F.wide ? { x0: x, x1: x + w, noRight: true } : {});
}

/** Mood-board swatches: grid of colour tiles (one may hold a photo) with names. */
export function g4Swatch(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const names = (k.items ?? []).slice(0, 4).map(pair);
  const cols = [pal.accent, pal.accent2, pal.deco, pal.ink, mix(pal.accent, pal.bg, 0.5), pal.muted];
  const hb: Box = F.wide ? { x: M, y: M, w: W * 0.34, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.22 : 0.25) };
  const r = tb(c, k, hb, { head: 6.6 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'middle' : 'top', headLines: 3, subLines: 2, cta: 'none' });
  const gx = F.wide ? W * 0.42 : M, gy = F.wide ? M : r.bottom + 4 * u, gw = F.wide ? W - gx - M : W - 2 * M, gh = (F.wide ? H - 2 * M : H - gy - M - 7 * u);
  const g = 1.6 * u;
  // layout: big photo tile left (or top), 4 swatches
  const big = F.tall ? { x: gx, y: gy, w: gw, h: gh * 0.42 } : { x: gx, y: gy, w: gw * 0.46, h: gh };
  photo(c, big.x, big.y, big.w, big.h, 'none', k.labels?.photo);
  const sx = F.tall ? gx : gx + big.w + g, sy = F.tall ? gy + big.h + g : gy, sw = F.tall ? gw : gw - big.w - g, sh = F.tall ? gh - big.h - g : gh;
  const tw = (sw - g) / 2, th = (sh - g) / 2;
  names.forEach(([n, hex], i) => {
    const x = sx + (i % 2) * (tw + g), y = sy + Math.floor(i / 2) * (th + g), col = cols[i]!;
    c.rect(x, y, tw, th, col, 'Swatch');
    const fg = onColor(col);
    const t1 = tx(c, n, x + 2 * u, 0, tw - 4 * u, 2.7 * u * F.ts, fg, { role: 'head', name: 'Swatch name', lines: 2 });
    const t2 = tx(c, hex || col.toUpperCase(), x + 2 * u, 0, tw - 4 * u, 2.2 * u * F.ts, fg, { role: 'label', name: 'Swatch code' });
    t2.y = y + th - 2 * u - t2.h; t1.y = t2.y - 0.8 * u - t1.h;
  });
  bottom(c, k, F.wide ? { x1: W * 0.36, noRight: true } : {});
}

/** Photo with an offset outline frame and a quiet text block. */
export function g4Offset(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const off = 2.6 * u;
  const ph: Box = F.wide ? { x: W * 0.55, y: M, w: W * 0.45 - M - off, h: H - 2 * M - off } : F.tall ? { x: M + 4 * u, y: M + 2 * u, w: W - 2 * M - 8 * u - off, h: H * 0.5 } : F.port ? { x: W * 0.36, y: M, w: W * 0.64 - M - off, h: H * 0.56 } : { x: W * 0.46, y: M, w: W * 0.54 - M - off, h: H - 2 * M - 10 * u };
  c.rect(ph.x + off, ph.y + off, ph.w, ph.h, { t: 'none' }, 'Offset frame', { stroke: { c: pal.accent, w: 0.3 * u } });
  photo(c, ph.x, ph.y, ph.w, ph.h, 'none', k.labels?.photo);
  const tbx: Box = F.wide ? { x: M, y: M, w: W * 0.47 - M, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: ph.y + ph.h + off + 5 * u, w: W - 2 * M, h: H - ph.y - ph.h - off - 5 * u - M - 6 * u } : F.port ? { x: M, y: ph.y + ph.h + off + 5 * u, w: W - 2 * M, h: H - ph.y - ph.h - off - 5 * u - M - 6 * u } : { x: M, y: M, w: W * 0.4 - M, h: H - 2 * M - 8 * u };
  tb(c, k, tbx, { head: 6.6 * u * F.ts, face: hface(c, k), anchor: F.tall || F.port ? 'top' : 'bottom', headLines: 4, subLines: 4, cta: 'text' });
  bottom(c, k);
}

/** Progress ruler: tick scale with a filled share and marker, plus small stats. */
export function g4Ruler(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const pct = Math.max(0, Math.min(100, Number(k.labels?.pct ?? 64)));
  const hb: Box = { x: M, y: M, w: F.wide ? W * 0.62 : W - 2 * M, h: F.wide ? H * 0.42 : H * (F.tall ? 0.32 : 0.36) };
  const r = tb(c, k, hb, { head: 7 * u * F.ts, face: hface(c, k), anchor: 'top', headLines: 3, subLines: 3, cta: 'none' });
  const ry = r.bottom + (F.tall ? 16 : 13) * u, rx = M, rw = W - 2 * M, bh = 3.2 * u;
  c.rect(rx, ry, rw, bh, mix(pal.ink, pal.bg, 0.86), 'Ruler track', { radius: bh / 2 });
  c.rect(rx, ry, rw * pct / 100, bh, pal.accent, 'Ruler fill', { radius: bh / 2 });
  let ticks = '';
  for (let i = 0; i <= 20; i++) { const x = (i / 20) * rw, l = i % 5 ? 1.4 * u : 2.8 * u; ticks += pp(rectP(x - 0.08 * u, 0, 0.16 * u, l)); }
  c.path(rx, ry + bh + 1 * u, rw + 0.2 * u, 3 * u, ticks, mix(pal.ink, pal.bg, 0.4), 'Ticks');
  for (const v of [0, 50, 100]) tx(c, `${v}%`, rx + rw * v / 100 - 6 * u, ry + bh + 4.4 * u, 12 * u, 2.3 * u * F.ts, pal.muted, { role: 'label', name: 'Tick label', align: v === 0 ? 'left' : v === 100 ? 'right' : 'center' }).x = v === 0 ? rx : v === 100 ? rx + rw - 12 * u : rx + rw / 2 - 6 * u;
  const mxp = rx + rw * pct / 100;
  const val = k.labels?.value ?? `${pct}%`;
  const vt = tx(c, val, 0, 0, 40 * u, 5.4 * u * F.ts, pal.ink, { role: 'num', name: 'Marker value' });
  c.hug(vt, 1);
  const bw = vt.w + 3 * u, bxx = Math.max(rx, Math.min(rx + rw - bw, mxp - bw / 2)), byy = ry - vt.h - 4.6 * u;
  c.rect(bxx, byy, bw, vt.h + 1.6 * u, pal.surface, 'Marker', { radius: 1 * u, shadow: soft(c, 0.14) });
  c.path(mxp - 1.2 * u, byy + vt.h + 1.5 * u, 2.4 * u, 1.4 * u, pp([[0, 0], [2.4 * u, 0], [1.2 * u, 1.4 * u]]), pal.surface, 'Marker tip');
  vt.x = bxx + 1.5 * u; vt.y = byy + 0.8 * u; c.front(vt);
  const st = (k.stats ?? []).slice(0, 3);
  if (st.length) {
    const sy = ry + bh + 12 * u, g = 3 * u, sw = (rw - g * (st.length - 1)) / st.length;
    st.forEach((s, i) => {
      const x = rx + i * (sw + g);
      c.line(x, sy, sw, pal.ink, 0.12 * u, 'Stat rule');
      stack(c, x, sw, sy + 2 * u, H - M - 7 * u, [
        { s: s.v, size: 5.4 * u * F.ts, role: 'num', color: pal.ink, lines: 1, name: 'Stat value' },
        { s: s.l, size: 2.5 * u * F.ts, color: pal.muted, lines: 3, name: 'Stat label', gap: 0.6 },
      ], { align: 'left', anchor: 'top' });
    });
  }
  if (k.cta) tx(c, k.cta, M, H - M - 9 * u, W - 2 * M, 2.8 * u * F.ts, read(pal.accent, [pal.bg], 4.5), { role: 'label', name: 'Call to action' });
  bottom(c, k);
}
void disc; void withAlpha;
