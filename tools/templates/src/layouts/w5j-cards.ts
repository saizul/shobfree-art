/**
 * W5-J thank-you cards and save-the-date cards (postcard 6×4 landscape and 5×7 portrait).
 * Copy: kicker, head, sub (message), name (sign-off), brand, date, place, note, web, handle;
 * labels: photo (theme / 'none'), sf (script font), df/dw (display font), word (letters / outline word),
 * lines ("THANK|YOU"), code + offer (business inserts), mm/dd/yy, month/day/weekday/year, ini ("M|T").
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, contrast, pp, rrect, ellPts, hole,
  spray, leafCols, doubleRule, stampD, postmarkD, raysD, bannerD, bowD, parcelD, calPage, chip, bigWord, sfc, dfc, ok, fz,
  isWide, L, hintAt, scallopDisc, wreathRing, sparkleD, heartPts, brandLockup, star, dot,
} from './w5j-kit.ts';

const ARCH = 'M0 1V.5C0 .22 .22 0 .5 0C.78 0 1 .22 1 .5V1Z';

/* ============================== THANK-YOU CARDS ============================== */

/** 1. Script headline between two botanical corner sprays, double rule border. */
export function j5TyScript(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c), m = 4.5 * u;
  if (lab(k, 'tint')) c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: c.pal.bg }, { o: 1, c: c.pal.bg2 }] });
  doubleRule(c, m, 1.3 * u, mix(t.acc, t.bg, 0.3));
  const lc = leafCols(c);
  const sl = Math.min(W, H) * (wide ? 0.4 : 0.36);
  spray(c, m + 2 * u, m + 2 * u, sl, Math.PI * 0.27, lc, { blooms: 2 });
  spray(c, W - m - 2 * u, H - m - 2 * u, sl, Math.PI * 1.27, lc, { blooms: 2, name: 'Botanical spray 2' });
  const bw = wide ? W * 0.56 : W * 0.68;
  vs(c, (W - bw) / 2, bw, H * (wide ? 0.17 : 0.2), H * (wide ? 0.83 : 0.8), [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: (wide ? 17 : 12.5) * u, color: t.ink, face: sfc(c, k), name: "Headline", lines: 2, gap: 0.6 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Message', lines: 5, gap: 1.4 },
    { s: k.name, size: 4.6 * u, color: t.acc, face: sfc(c, k), name: 'Signature', lines: 1, gap: 2.2 },
  ], { align: 'center', anchor: 'middle' });
}

/** 2. Letterpress block: stacked heavy words in a thick frame + round seal. */
export function j5TyStamp(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c), m = 5 * u;
  outline(c, m, m, W - 2 * m, H - 2 * m, t.fill, Math.max(4, 1.6 * u), 'Frame', 1.2 * u);
  const words = L(lab(k, 'lines', 'THANK|YOU'));
  const df = dfc(k, t);
  const ix = m + 6 * u, iw = wide ? W * 0.56 : W - 2 * ix;
  const y0 = m + 7 * u, y1 = wide ? H - m - 7 * u : H * 0.6;
  const lh = (y1 - y0) / words.length;
  const cols = [t.ink, t.acc];
  let yb = y0;
  words.forEach((w, i) => {
    const b = bigWord(c, w, ix, y0 + i * lh, iw, lh * 0.92, cols[i % 2]!, df, { align: 'left', name: `Headline ${i + 1}`, lineH: 0.95 });
    yb = b.y + b.h;
  });
  // seal
  const R = Math.min(W, H) * (wide ? 0.17 : 0.15);
  const scx = wide ? W - m - 6 * u - R : W - m - 4 * u - R, scy = wide ? m + 7 * u + R : y1 + 2 * u - R * 0.2;
  c.path(scx - R, scy - R, 2 * R, 2 * R, scallopDisc(R, R, R, 22, 0.07), t.fill2, 'Seal');
  outline(c, scx - R * 0.8, scy - R * 0.8, R * 1.6, R * 1.6, on(c, t.fill2), Math.max(2, 0.2 * u), 'Seal ring', R * 0.8);
  c.path(scx - R * 0.16, scy - R * 0.62, R * 0.32, R * 0.32, star(R * 0.32), on(c, t.fill2), 'Seal star');
  vs(c, scx - R * 0.7, R * 1.4, scy - R * 0.25, scy + R * 0.6, [
    { s: lab(k, 'seal', 'With love'), size: fz(c, R * 0.2), color: on(c, t.fill2), face: t.lf, name: 'Seal text', lines: 2 },
  ], { align: 'center', anchor: 'top' });
  if (wide) {
    const x = W * 0.66, w = W - m - 6 * u - x;
    vs(c, x, w, scy + R + 4 * u, H - m - 6 * u, [
      { s: k.sub, size: fz(c, 2.9 * u), color: t.mut, face: t.bf, name: 'Message', lines: 6 },
      { s: k.name, size: fz(c, 3 * u), color: t.ink, face: t.lf, name: 'Signature', lines: 2, gap: 2 },
    ], { anchor: 'bottom' });
  } else {
    vs(c, ix, W - 2 * ix - 2 * R - 2 * u, Math.max(yb + 4 * u, scy + R * 0.2), H - m - 6 * u, [
      { s: k.sub, size: fz(c, 2.9 * u), color: t.mut, face: t.bf, name: 'Message', lines: 6 },
      { s: k.name, size: fz(c, 2.8 * u), color: t.ink, face: t.lf, name: 'Signature', lines: 2, gap: 2 },
    ], { anchor: 'bottom' });
  }
}

/** 3. Photo + message (full-bleed panel, arch or circle frame). */
export function j5TyPhoto(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const shape = lab(k, 'shape', 'rect');
  let tx: number, ty: number, tw: number, th_: number;
  if (wide) {
    const pw = W * 0.5;
    if (shape === 'rect') frame(c, 0, 0, pw, H, 'rect', hintAt(k));
    else { const pad = 5 * u; frame(c, pad, pad, pw - 2 * pad, H - 2 * pad, shape === 'arch' ? ARCH : shape, hintAt(k)); }
    tx = pw + 6 * u; ty = 6 * u; tw = W - tx - 6 * u; th_ = H - 12 * u;
  } else {
    const ph = H * 0.55;
    if (shape === 'rect') frame(c, 0, 0, W, ph, 'rect', hintAt(k));
    else { const pad = 6 * u; frame(c, pad, pad, W - 2 * pad, ph - pad, shape === 'arch' ? ARCH : shape, hintAt(k)); }
    tx = 7 * u; ty = ph + 4 * u; tw = W - 14 * u; th_ = H - ty - 6 * u;
  }
  if (shape === 'rect') (wide ? vr(c, W * 0.5, 0, H, t.fill, 1.2 * u, 'Accent edge') : hr(c, 0, H * 0.55, W, t.fill, 1.2 * u, 'Accent edge'));
  vs(c, tx, tw, ty, ty + th_, [
    { s: k.kicker, size: fz(c, 2.3 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: (wide ? 12 : 13) * u, color: t.ink, face: lab(k, 'plain') ? t.hf : sfc(c, k), name: 'Headline', lines: 2, gap: 0.8 },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Message', lines: 6, gap: 1.6 },
    { s: k.name, size: fz(c, 2.6 * u), color: t.ink, face: t.lf, name: 'Signature', lines: 2, gap: 2.4 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

/** 4. Letter tiles: one coloured tile per letter, slightly tilted. */
export function j5TyLetters(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const word = lab(k, 'word', 'THANKS').toUpperCase();
  const ch = [...word];
  const n = ch.length;
  const rows = wide || n <= 4 ? 1 : 2, per = Math.ceil(n / rows);
  const gap = 1.6 * u;
  const s = Math.min((W - 12 * u - gap * (per - 1)) / per, wide ? H * 0.34 : H * 0.2);
  const fills = [t.fill, t.fill2, c.pal.deco, mix(t.fill, t.ink, 0.35)];
  const df = dfc(k, t);
  const top = wide ? H * 0.2 : H * 0.17;
  const kick = T(c, k.kicker, 6 * u, 0, W - 12 * u, fz(c, 2.6 * u), t.acc, { name: 'Kicker', face: t.lf, align: 'center', lines: 1 });
  kick.y = r2(top - kick.h - 3 * u);
  if (!k.kicker) c.drop(kick);
  const tilts = [-4, 3, -2, 4, -3, 2, -4, 3];
  ch.forEach((L0, i) => {
    const r = Math.floor(i / per), col = i % per;
    const inRow = r === rows - 1 ? n - per * (rows - 1) : per;
    const rowW = inRow * s + (inRow - 1) * gap;
    const x = (W - rowW) / 2 + col * (s + gap), y = top + r * (s + gap);
    const fill = fills[i % fills.length]!;
    const rot = lab(k, 'flat') ? 0 : tilts[i % tilts.length]!;
    box(c, x, y, s, s, fill, `Tile ${i + 1}`, s * 0.16, { rot, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.2 * u } });
    const lt = bigWord(c, L0, x, y, s, s * 0.62, on(c, fill), df, { name: `Tile ${i + 1} letter` });
    lt.rot = rot;
    vmid(lt, y + s / 2);
  });
  const by = top + rows * s + (rows - 1) * gap + 5 * u;
  vs(c, 8 * u, W - 16 * u, by, H - 5 * u, [
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Message', lines: 4 },
    { s: k.name, size: 5 * u, color: t.ink, face: sfc(c, k), name: 'Signature', lines: 1, gap: 1.6 },
  ], { align: 'center', anchor: 'middle' });
}

/** 5. Small-business order insert: parcel art, brand, message, discount code, socials. */
export function j5TyOrder(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const panel = c.pal.deco;
  let ax: number, ay: number, as: number, x: number, y0: number, w: number, y1: number;
  if (wide) {
    box(c, 0, 0, W * 0.38, H, panel, 'Art panel');
    as = Math.min(W * 0.26, H * 0.5); ax = W * 0.19 - as / 2; ay = H * 0.5 - as / 2;
    x = W * 0.38 + 6 * u; w = W - x - 6 * u; y0 = 6 * u; y1 = H - 6 * u;
  } else {
    box(c, 0, 0, W, H * 0.34, panel, 'Art panel');
    as = H * 0.22; ax = W / 2 - as / 2; ay = H * 0.17 - as / 2;
    x = 7 * u; w = W - 14 * u; y0 = H * 0.34 + 5 * u; y1 = H - 5 * u;
  }
  const [front, side, tp, hrt] = parcelD(as, as);
  c.path(ax, ay, as, as, front, mix('#c69a6b', panel, 0.1), 'Parcel');
  c.path(ax, ay, as, as, side, mix('#a87b4f', panel, 0.1), 'Parcel side');
  c.path(ax, ay, as, as, tp, withAlpha(t.fill2, 0.85), 'Parcel tape');
  c.path(ax, ay, as, as, hrt, t.fill, 'Heart sticker');
  c.path(ax - as * 0.2, ay - as * 0.05, as * 0.22, as * 0.22, sparkleD(as * 0.22), t.fill, 'Sparkle');
  c.path(ax + as * 1.02, ay + as * 0.15, as * 0.14, as * 0.14, sparkleD(as * 0.14), t.fill2, 'Sparkle 2');
  const al = wide ? 'left' : 'center';
  const code = lab(k, 'code');
  vs(c, x, w, y0, y1, [
    k.brand ? ((kk: number) => { const s = 5.2 * u * kk; const bx = wide ? x : W / 2 - s * 2.6; return brandLockup(c, k, bx, 0, s, t.fill, t.ink, t.hf, Number(lab(k, 'mark', '0'))); }) : null,
    { s: k.head, size: (wide ? 9.5 : 8) * u, color: t.ink, face: t.hf, name: 'Headline', lines: 3, gap: 2 },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Message', lines: 5, gap: 1.2 },
    code ? ((kk: number) => {
      const bw = Math.min(w, 60 * u), bh = 11 * u * kk, bx = wide ? x : W / 2 - bw / 2;
      const b = box(c, bx, 0, bw, bh, { t: 'none' } as never, 'Coupon', 1.2 * u, { stroke: { c: t.fill, w: Math.max(3, 0.3 * u), dash: [1.6 * u, 1 * u] } });
      const o1 = T(c, lab(k, 'offer'), bx + 2 * u, 0, bw * 0.55, fz(c, 2.4 * u * kk), t.ink, { name: 'Offer', lines: 2, face: { ...t.bf, weight: 700 } });
      vmid(o1, bh / 2);
      const cc = T(c, code, bx + bw * 0.55, 0, bw * 0.45 - 2 * u, fz(c, 3.4 * u * kk), t.acc, { name: 'Code', lines: 1, face: t.lf, align: 'right' });
      vmid(cc, bh / 2);
      return [b, o1, cc];
    }) : null,
    (k.handle || k.web) ? ((kk: number) => {
      const s = fz(c, 2.4 * u * kk);
      const line = [k.handle, k.web].filter(Boolean).join('   ·   ');
      const tt = T(c, line, x, 0, w, s, t.ink, { name: 'Socials', lines: 2, align: al, face: { ...t.bf, weight: 700 } });
      return [tt];
    }) : null,
  ], { align: al, anchor: 'middle', gap: 2.4 });
}

/** 6. Giant outlined word with an overlapping message card. */
export function j5TyOutline(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const df = dfc(k, t);
  const word = lab(k, 'word', 'thanks');
  const wy = wide ? H * 0.1 : H * 0.12, wh = wide ? H * 0.42 : H * 0.17;
  const lines = wide ? [word] : L(lab(k, 'stack', `${word}`));
  let yy = wy;
  lines.forEach((w, i) => {
    const b = bigWord(c, w, 4 * u, yy, W - 8 * u, wh, t.acc, df, { name: `Outline word ${i + 1}`, extra: { hollow: true, stroke: { c: t.fill, w: Math.max(3, 0.4 * u) } } });
    c.overlapOk.add(b.id);
    yy = b.y + b.h + 1 * u;
  });
  const cw = wide ? W * 0.5 : W * 0.78, ch = wide ? H * 0.5 : H * 0.42;
  const cx = wide ? W - cw - 6 * u : (W - cw) / 2, cy = wide ? H - ch - 7 * u : H - ch - 7 * u;
  const card = c.pal.surface;
  box(c, cx, cy, cw, ch, card, 'Message card', 1.4 * u, { shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 1 * u, blur: 3 * u } });
  box(c, cx, cy, 1.2 * u, ch, t.fill, 'Card accent', 0);
  const ct = th(c, k, card);
  vs(c, cx + 5 * u, cw - 9 * u, cy + 4 * u, cy + ch - 4 * u, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: ct.acc, face: ct.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 6 * u, color: ct.ink, face: ct.hf, name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: fz(c, 2.7 * u), color: ct.mut, face: ct.bf, name: 'Message', lines: 5, gap: 1.2 },
    { s: k.name, size: fz(c, 2.5 * u), color: ct.ink, face: ct.lf, name: 'Signature', lines: 1, gap: 1.6 },
  ], { anchor: 'middle' });
  if (wide) {
    T(c, lab(k, 'side'), 6 * u, H - 12 * u, W * 0.36, fz(c, 2.4 * u), t.mut, { name: 'Footnote', lines: 2, face: t.bf });
  }
}

/** 7. Sun rays behind a scalloped badge + name banner. */
export function j5TySunburst(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const cx = W / 2, cy = wide ? H * 0.47 : H * 0.44;
  const R = Math.hypot(W, H);
  c.path(0, 0, W, H, raysD(cx, cy, R, 32, 0.05), mix(c.pal.deco, t.bg, 0.15), 'Sun rays');
  const r = Math.min(W, H) * (wide ? 0.38 : 0.36);
  c.path(cx - r * 1.06, cy - r * 1.06, r * 2.12, r * 2.12, scallopDisc(r * 1.06, r * 1.06, r * 1.06, 28, 0.05), t.fill, 'Badge edge');
  const face = c.pal.surface;
  c.circle(cx, cy, r * 0.94, face, 'Badge');
  outline(c, cx - r * 0.86, cy - r * 0.86, r * 1.72, r * 1.72, mix(t.fill, face, 0.35), Math.max(2, 0.2 * u), 'Badge ring', r * 0.86);
  const bt = th(c, k, face);
  vs(c, cx - r * 0.68, r * 1.36, cy - r * 0.62, cy + r * 0.52, [
    { s: k.kicker, size: fz(c, 2.3 * u), color: bt.acc, face: bt.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: r * 0.32, color: bt.ink, face: lab(k, 'script') ? sfc(c, k) : dfc(k, bt), name: 'Headline', lines: 2, gap: 0.8 },
    { s: k.sub, size: fz(c, 2.5 * u), color: bt.mut, face: bt.bf, name: 'Message', lines: 4, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
  if (k.name) {
    const bw = r * 1.9, bh = Math.max(7 * u, c.minFont * 2.1), by = cy + r * 0.78;
    c.path(cx - bw / 2, by, bw, bh, bannerD(bw, bh), t.fill2, 'Name banner');
    const nt = T(c, k.name, cx - bw * 0.36, 0, bw * 0.72, fz(c, bh * 0.42), on(c, t.fill2), { name: 'Signature', align: 'center', lines: 1, face: bt.lf });
    vmid(nt, by + bh / 2);
  }
}

/** 8. Gift ribbon crossing a corner with a bow; message in the open quadrant. */
export function j5TyRibbon(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  if (lab(k, 'dots')) c.rect(0, 0, W, H, { t: 'pattern', c2: '#00000000', id: 'dots', c1: mix(c.pal.deco, t.bg, 0.2), scale: Math.max(1, u / 5) }, 'Paper pattern');
  const bx = W * (wide ? 0.2 : 0.24), by = H * (wide ? 0.27 : 0.2), bw = Math.max(5 * u, Math.min(W, H) * 0.07);
  const rib = t.fill, rib2 = mix(t.fill, '#000000', 0.18);
  box(c, bx - bw / 2, 0, bw, H, rib, 'Ribbon vertical');
  box(c, 0, by - bw / 2, W, bw, rib, 'Ribbon horizontal');
  box(c, bx - bw / 2 + bw * 0.12, 0, bw * 0.08, H, withAlpha('#ffffff', 0.35), 'Ribbon sheen');
  const s = Math.min(W, H) * 0.34;
  const [loops, tails, knot] = bowD(s);
  c.path(bx - s / 2, by - s * 0.42, s, s, tails, rib2, 'Bow tails');
  c.path(bx - s / 2, by - s * 0.42, s, s, loops, rib, 'Bow loops', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.5 * u, blur: 1.5 * u } });
  c.path(bx - s / 2, by - s * 0.42, s, s, knot, rib2, 'Bow knot');
  const x = bx + bw / 2 + 5 * u, y0 = by + bw / 2 + (wide ? 4 : 5) * u;
  vs(c, x, W - x - 6 * u, y0, H - 6 * u, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: (wide ? 11 : 11) * u, color: t.ink, face: lab(k, 'script') ? sfc(c, k) : t.hf, name: 'Headline', lines: 3, gap: 0.8 },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Message', lines: 5, gap: 1.4 },
    { s: k.name, size: fz(c, 2.6 * u), color: t.ink, face: t.lf, name: 'Signature', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
}

/* ============================== SAVE THE DATE ============================== */

const sdNames = (k: Copy) => k.head ?? '';

/** 1. Tear-off desk calendar page with a huge day numeral. */
export function j5SdDeskCal(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const cw = wide ? H * 0.62 : W * 0.56, chh = cw * 1.12;
  const cx = wide ? W * 0.08 + 2 * u : (W - cw) / 2, cy = wide ? (H - chh) / 2 : H * 0.07;
  const band = chh * 0.24;
  const [page, head, rings] = calPage(cw, chh, band);
  const paper = c.pal.surface;
  c.path(cx, cy, cw, chh, page, paper, 'Calendar page', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  c.path(cx, cy, cw, chh, head, t.fill, 'Calendar header');
  c.path(cx, cy - chh * 0.02, cw, chh, rings, mix(t.ink, paper, 0.25), 'Calendar rings');
  const mt = T(c, lab(k, 'month', 'June'), cx, 0, cw, Math.max(c.minFont, band * 0.4), t.onFill, { name: 'Month', align: 'center', lines: 1, face: t.lf });
  vmid(mt, cy + chh * 0.05 + band * 0.55);
  const pt = th(c, k, paper);
  const day = bigWord(c, lab(k, 'day', '14'), cx, cy + chh * 0.05 + band + chh * 0.06, cw, chh * 0.44, pt.ink, dfc(k, pt), { name: 'Day' });
  const wd = T(c, lab(k, 'weekday', 'Saturday'), cx, day.y + day.h + chh * 0.02, cw, Math.max(c.minFont, chh * 0.055), pt.mut, { name: 'Weekday', align: 'center', lines: 1, face: pt.lf });
  void wd;
  const hp = heartPts(0, 0, chh * 0.07, chh * 0.065);
  c.path(cx + cw * 0.78, cy + chh * 0.05 + band + chh * 0.05, chh * 0.07, chh * 0.065, pp(hp.map(([a, b]) => [a + chh * 0.035, b + chh * 0.0325])), t.fill2, 'Heart');
  const x = wide ? cx + cw + 7 * u : 7 * u, w = wide ? W - x - 6 * u : W - 14 * u;
  const y0 = wide ? 6 * u : cy + chh + 4 * u, y1 = H - 6 * u;
  vs(c, x, w, y0, y1, [
    { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: sdNames(k), size: (wide ? 11 : 10) * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 3, gap: 1 },
    { s: k.date, size: fz(c, 3 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Date', lines: 2, gap: 1.6 },
    { s: k.place, size: fz(c, 2.7 * u), color: t.mut, face: t.bf, name: 'Venue', lines: 2, gap: 0.6 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.lf, name: 'Note', lines: 2, gap: 2.2 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

/** 2. Big date numerals (MM · DD · YY) with thin rules. */
export function j5SdNumerals(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c), m = 6 * u;
  const nums = [lab(k, 'mm', '06'), lab(k, 'dd', '14'), lab(k, 'yy', '27')];
  const caps = L(lab(k, 'caps', 'Month|Day|Year'));
  const df = dfc(k, t);
  const ncol = [t.ink, t.acc, t.ink];
  if (wide) {
    const top = vs(c, m, W - 2 * m, m, H * 0.36, [
      { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: sdNames(k), size: 9 * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 2, gap: 1 },
    ], { align: 'center', anchor: 'middle' });
    const cw = (W - 2 * m) / 3, ny = top.bottom + 3 * u, nh = H * 0.3;
    nums.forEach((n, i) => {
      const b = bigWord(c, n, m + i * cw, ny, cw, nh, ncol[i]!, df, { name: `Numeral ${i + 1}` });
      T(c, caps[i], m + i * cw, b.y + b.h + 1 * u, cw, fz(c, 2.2 * u), t.mut, { name: `Numeral ${i + 1} caption`, align: 'center', lines: 1, face: t.lf });
      if (i) vr(c, m + i * cw, ny + nh * 0.1, nh * 0.9, mix(t.ink, t.bg, 0.7), Math.max(2, 0.2 * u), `Rule ${i}`);
    });
    vs(c, m, W - 2 * m, ny + nh + 7 * u, H - m, [
      { s: k.place, size: fz(c, 2.8 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Venue', lines: 1 },
      { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Note', lines: 1, gap: 0.6 },
    ], { align: 'center', anchor: 'middle' });
  } else {
    const top = vs(c, m, W - 2 * m, m + 2 * u, H * 0.27, [
      { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: sdNames(k), size: 10 * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 2, gap: 1 },
    ], { align: 'center', anchor: 'middle' });
    const nh = H * 0.15, x0 = W * 0.18, nw = W * 0.64;
    let y = top.bottom + 3 * u;
    nums.forEach((n, i) => {
      if (i) { hr(c, x0, y - 0.6 * u, nw, mix(t.ink, t.bg, 0.7), Math.max(2, 0.2 * u), `Rule ${i}`); y += 1.2 * u; }
      const b = bigWord(c, n, x0, y, nw * 0.62, nh, ncol[i]!, df, { name: `Numeral ${i + 1}`, align: 'left' });
      const cap = T(c, caps[i], x0 + nw * 0.64, 0, nw * 0.36, fz(c, 2.3 * u), t.mut, { name: `Numeral ${i + 1} caption`, align: 'right', lines: 1, face: t.lf });
      vmid(cap, b.y + b.h / 2);
      y = b.y + b.h + 1.2 * u;
    });
    vs(c, m, W - 2 * m, y + 3 * u, H - m, [
      { s: k.place, size: fz(c, 2.8 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Venue', lines: 2 },
      { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Note', lines: 2, gap: 0.6 },
    ], { align: 'center', anchor: 'middle' });
  }
}

/** 3. Full-bleed photo with a solid text panel and a round seal on the seam. */
export function j5SdPhotoBand(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  frame(c, 0, 0, W, H, 'rect', hintAt(k));
  const pw = wide ? W * 0.42 : W, ph = wide ? H : H * 0.4;
  const px = wide ? W - pw : 0, py = wide ? 0 : H - ph;
  box(c, px, py, pw, ph, c.pal.bg, 'Text panel');
  wide ? vr(c, px, 0, H, t.fill, 0.8 * u, 'Panel edge') : hr(c, 0, py, W, t.fill, 0.8 * u, 'Panel edge');
  const R = Math.min(W, H) * 0.11;
  const sx = wide ? px : W * 0.78, sy = wide ? H * 0.2 : py;
  c.circle(sx, sy, R, t.fill, 'Seal');
  outline(c, sx - R * 0.84, sy - R * 0.84, R * 1.68, R * 1.68, t.onFill, Math.max(2, 0.18 * u), 'Seal ring', R * 0.84);
  vs(c, sx - R * 0.7, R * 1.4, sy - R * 0.6, sy + R * 0.6, [
    { s: lab(k, 'seal', 'Save|the date').replace('|', '\n'), size: fz(c, R * 0.28), color: t.onFill, face: t.lf, name: 'Seal text', lines: 3 },
  ], { align: 'center', anchor: 'middle' });
  const x = px + (wide ? 8 * u : 7 * u), w = pw - (wide ? 13 * u : 14 * u);
  vs(c, x, w, py + (wide ? H * 0.34 : 6 * u), py + ph - 6 * u, [
    { s: sdNames(k), size: (wide ? 9.5 : 10) * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 3 },
    { s: k.date, size: fz(c, 3.1 * u), color: t.acc, face: t.lf, name: 'Date', lines: 2, gap: 1.6 },
    { s: k.place, size: fz(c, 2.7 * u), color: t.ink, face: t.bf, name: 'Venue', lines: 2, gap: 0.6 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Note', lines: 2, gap: 1.6 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

/** 4. Tilted postage stamp with a photo, wavy postmark, details beside. */
export function j5SdStamp(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const sw = wide ? W * 0.34 : W * 0.56, sh = sw * 1.22;
  const sx = wide ? W * 0.07 : (W - sw) / 2 - 2 * u, sy = wide ? (H - sh) / 2 : H * 0.06;
  const rot = -4;
  const card = '#ffffff';
  c.path(sx, sy, sw, sh, stampD(sw, sh, sw * 0.022), card, 'Stamp', { rot, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2.4 * u } });
  const pad = sw * 0.08;
  const fr = frame(c, sx + pad, sy + pad, sw - 2 * pad, sh - 2 * pad - sw * 0.16, 'rect', hintAt(k), { rot });
  void fr;
  // stamp value as a coloured block (no text over the rotated photo)
  const pm = sw * 0.62;
  c.path(sx + sw * 0.62, sy + sh * 0.8, pm, pm * 0.42, postmarkD(pm, pm * 0.42, Math.max(3, 0.3 * u), 4), withAlpha(t.fill, 0.85), 'Postmark', { rot: 8 });
  const x = wide ? sx + sw + 9 * u : 7 * u, w = wide ? W - x - 6 * u : W - 14 * u;
  vs(c, x, w, wide ? 6 * u : sy + sh + 8 * u, H - 6 * u, [
    { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: sdNames(k), size: (wide ? 9 : 9.5) * u, color: t.ink, face: lab(k, 'plain') ? t.hf : sfc(c, k), name: 'Names', lines: 3, gap: 1 },
    { s: k.date, size: fz(c, 3.1 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Date', lines: 2, gap: 1.6 },
    { s: k.place, size: fz(c, 2.7 * u), color: t.mut, face: t.bf, name: 'Venue', lines: 2, gap: 0.6 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.lf, name: 'Note', lines: 2, gap: 2 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

/** 5. Monogram initials inside a leaf wreath. */
export function j5SdMonogram(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const R = Math.min(W, H) * (wide ? 0.3 : 0.27);
  const cx = wide ? W * 0.28 : W / 2, cy = wide ? H / 2 : H * 0.29;
  const lc = leafCols(c);
  c.path(0, 0, W, H, wreathRing(cx, cy, R, 34, R * 0.2, R * 0.08, 15, 18), lc.leaf, 'Wreath');
  c.path(0, 0, W, H, wreathRing(cx, cy, R * 0.9, 26, R * 0.15, R * 0.06, 11, 14), lc.leaf2, 'Wreath inner');
  const [a, b] = L(lab(k, 'ini', 'M|T'));
  const hf = dfc(k, t);
  const la = bigWord(c, a ?? 'A', cx - R * 0.66, cy - R * 0.3, R * 0.5, R * 0.6, t.ink, hf, { name: 'Initial 1', align: 'right' });
  const lb = bigWord(c, b ?? 'B', cx + R * 0.16, cy - R * 0.3, R * 0.5, R * 0.6, t.ink, hf, { name: 'Initial 2', align: 'left' });
  vmid(la, cy); vmid(lb, cy);
  const amp = T(c, '&', cx - R * 0.16, 0, R * 0.32, R * 0.3, t.acc, { name: 'Ampersand', align: 'center', lines: 1, face: sfc(c, k) });
  vmid(amp, cy + R * 0.04);
  c.overlapOk.add(amp.id); c.overlapOk.add(la.id); c.overlapOk.add(lb.id);
  const x = wide ? W * 0.56 : 7 * u, w = wide ? W - x - 6 * u : W - 14 * u;
  vs(c, x, w, wide ? 6 * u : cy + R * 1.15 + 3 * u, H - 6 * u, [
    { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: sdNames(k), size: 6.8 * u, color: t.ink, face: t.hf, name: 'Names', lines: 3, gap: 1.2 },
    (kk: number) => { const ww = Math.min(w * 0.5, 26 * u) * kk; const ox = wide ? x : W / 2 - ww / 2; return [hr(c, ox, 0, ww, t.fill, Math.max(2, 0.2 * u), 'Divider')]; },
    { s: k.date, size: fz(c, 3 * u), color: t.ink, face: t.lf, name: 'Date', lines: 2, gap: 1.6 },
    { s: k.place, size: fz(c, 2.7 * u), color: t.mut, face: t.bf, name: 'Venue', lines: 2, gap: 0.8 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Note', lines: 2, gap: 1.8 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

/** 6. Vertical accent band with rotated "save the date", big date block. */
export function j5SdVertical(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const bw = wide ? W * 0.16 : W * 0.2;
  box(c, 0, 0, bw, H, t.fill, 'Side band');
  const label = T(c, k.kicker ?? 'Save the date', 0, 0, H * 0.84, Math.min(bw * 0.42, 9 * u), t.onFill, { name: 'Vertical title', align: 'center', lines: 1, face: dfc(k, t) });
  label.x = r2(bw / 2 - label.w / 2); label.y = r2(H / 2 - label.h / 2); label.rot = -90; c.overlapOk.add(label.id); // QA compares unrotated boxes
  const x = bw + (wide ? 8 : 6) * u, w = W - x - 6 * u;
  vs(c, x, w, 6 * u, H - 6 * u, [
    { s: lab(k, 'pre', 'Please save the date for the wedding of'), size: fz(c, 2.5 * u), color: t.mut, face: t.bf, name: 'Intro', lines: 2 },
    { s: sdNames(k), size: (wide ? 9 : 9) * u, color: t.ink, face: t.hf, name: 'Names', lines: 3, gap: 1.2 },
    (kk: number) => [hr(c, x, 0, Math.min(w, 30 * u) * kk, t.fill, Math.max(3, 0.35 * u), 'Rule')],
    { s: k.date, size: (wide ? 5.4 : 5) * u, color: t.acc, face: dfc(k, t), name: 'Date', lines: 2, gap: 1.8 },
    { s: k.place, size: fz(c, 2.8 * u), color: t.ink, face: t.bf, name: 'Venue', lines: 2, gap: 1 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.lf, name: 'Note', lines: 2, gap: 2.4 },
  ], { align: 'left', anchor: 'middle' });
}

/** 7. Arched window with a layered sunset scene (destination weddings, retreats). */
export function j5SdSunset(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const aw = wide ? W * 0.36 : W * 0.62, ah = wide ? H * 0.82 : H * 0.5;
  const ax = wide ? W * 0.07 : (W - aw) / 2, ay = wide ? (H - ah) / 2 : H * 0.06;
  const sky = lab(k, 'sky', '#f8b88b|#f6d7a7').split('|');
  const sea = lab(k, 'sea', mix(t.fill, '#1e3a5f', 0.4));
  const mask = { d: ARCH };
  c.rect(ax, ay, aw, ah, { t: 'linear', angle: 180, stops: [{ o: 0, c: sky[0]! }, { o: 1, c: sky[1] ?? sky[0]! }] }, 'Sky', { mask } as never);
  const sr = aw * 0.2;
  c.circle(ax + aw / 2, ay + ah * 0.56, sr, lab(k, 'sun', '#fff3d6'), 'Sun', { opacity: 0.95 });
  const waves = (yy: number, amp: number, ph: number) => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) { const x = (i / 40) * aw; pts.push([x, yy + Math.sin((i / 40) * Math.PI * 3 + ph) * amp]); }
    return pp([...pts, [aw, ah], [0, ah]]);
  };
  c.path(ax, ay, aw, ah, waves(ah * 0.6, ah * 0.02, 0), mix(sea, '#ffffff', 0.35), 'Far water', { mask } as never);
  c.path(ax, ay, aw, ah, waves(ah * 0.72, ah * 0.025, 1.2), mix(sea, '#ffffff', 0.15), 'Water', { mask } as never);
  c.path(ax, ay, aw, ah, waves(ah * 0.84, ah * 0.03, 2.1), sea, 'Near water', { mask } as never);
  const ow = aw + 2.8 * u, oh = ah + 2.8 * u;
  c.path(ax - 1.4 * u, ay - 1.4 * u, ow, oh, `M0 ${r2(oh)}V${r2(ow / 2)}A${r2(ow / 2)} ${r2(ow / 2)} 0 0 1 ${r2(ow)} ${r2(ow / 2)}V${r2(oh)}`, { t: 'none' }, 'Arch outline', { stroke: { c: t.fill, w: Math.max(3, 0.3 * u) } });
  const x = wide ? ax + aw + 8 * u : 7 * u, w = wide ? W - x - 6 * u : W - 14 * u;
  vs(c, x, w, wide ? 6 * u : ay + ah + 4 * u, H - 6 * u, [
    { s: k.kicker ?? 'Save the date', size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: sdNames(k), size: (wide ? 9.5 : 9.5) * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 3, gap: 1 },
    { s: k.date, size: fz(c, 3.1 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Date', lines: 2, gap: 1.4 },
    { s: k.place, size: fz(c, 2.7 * u), color: t.mut, face: t.bf, name: 'Venue', lines: 2, gap: 0.6 },
    { s: k.note, size: fz(c, 2.3 * u), color: t.mut, face: t.lf, name: 'Note', lines: 2, gap: 2 },
  ], { align: wide ? 'left' : 'center', anchor: 'middle' });
}

void [hole, ellPts, rrect, contrast, chip, ok, dot];
