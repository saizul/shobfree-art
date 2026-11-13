/**
 * W5-J door hangers (4.25×11 in), table tents (4×6 in), place cards (3.5×2 in) and name tags (4×3 in).
 * Copy: kicker, head, sub, brand, name, role, date, time, place, phone, web, handle, cta, note, items ("a|b"), stats;
 * labels: lines (stacked words), photo, code, offer, num (table number), month/day, wifi/pass, ini, type, group, ask,
 * pron, meal, df/sf/nf fonts.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, lab, on, mix, frame, vmid, r2, withAlpha, pp, rrect, ellPts, sp,
  spray, leafCols, raysD, bannerD, chip, bigWord, sfc, dfc, hwf, fz, L, hintAt, wreathRing, sparkleD, star, crescentD,
  hangerCut, cutLine, rules, bullets, fitList, qr, brandLockup, cloudPuff, starPts, scallopDisc, contrast, blobD, type Th,
} from './w5j-kit.ts';
import { sunD } from './w4m-kit.ts';

const ARCH = 'M0 1V.5C0 .22 .22 0 .5 0C.78 0 1 .22 1 .5V1Z';

/* ============================== DOOR HANGERS ============================== */
/** Hole + slit guide; returns the y where content may start. */
function hangerTop(c: Ctx, t: Th, bg = c.pal.bg) {
  const W = c.W, R = W * 0.19, cy = W * 0.3;
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  hangerCut(c, W / 2, cy, R, dark ? withAlpha('#ffffff', 0.7) : mix(t.ink, bg, 0.45), dark ? mix(bg, '#ffffff', 0.12) : '#ffffff');
  return cy + R + 6 * c.u;
}

/** 1. Hotel "do not disturb" (front) / "please make up room" (back). */
export function j5DhDnd(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const side = (bg: string, words: string[], art: 'moon' | 'sun', sub?: string, name = 'Front') => {
    const t = th(c, k, bg);
    c.page.name = name;
    c.bg(bg);
    const y0 = hangerTop(c, t, bg);
    const as = W * 0.52, ay = y0 + 4 * u;
    if (art === 'moon') {
      c.path(W / 2 - as / 2, ay, as, as, crescentD(as), t.fill, 'Moon');
      [[0.12, 0.2, 0.1], [0.82, 0.12, 0.08], [0.9, 0.62, 0.06], [0.05, 0.7, 0.07]].forEach(([x, y, s], i) =>
        c.path(W / 2 - as / 2 + as * x! - as * s! / 2, ay + as * y!, as * s!, as * s!, star(as * s!), t.fill2, `Star ${i + 1}`));
    } else {
      const [rays, disc0] = sunD(as, 14, 0.3, 0.5);
      c.path(W / 2 - as / 2, ay, as, as, rays, t.fill2, 'Sun rays');
      c.path(W / 2 - as / 2, ay, as, as, disc0, t.fill, 'Sun');
    }
    const df = dfc(k, t);
    let y = ay + as + 7 * u;
    const lh = Math.min(13 * u, (H * 0.84 - y) / Math.max(3, words.length));
    words.forEach((w, i) => { const b = bigWord(c, w, 8 * u, y, W - 16 * u, lh, i % 2 ? t.acc : t.ink, df, { name: `${name} word ${i + 1}` }); y = b.y + b.h + 1.6 * u; });
    vs(c, 9 * u, W - 18 * u, y + 3 * u, H - 7 * u, [
      { s: sub, size: fz(c, 3.2 * u), color: t.mut, face: t.bf, name: `${name} message`, lines: 4 },
      (kk: number) => [hr(c, W / 2 - 10 * u * kk, 0, 20 * u * kk, t.fill, Math.max(2, 0.3 * u), `${name} rule`)],
      { s: k.brand, size: fz(c, 3 * u), color: t.ink, face: t.lf, name: `${name} brand`, lines: 2, gap: 2.4 },
    ], { align: 'center', anchor: 'bottom' });
  };
  side(c.pal.bg, L(lab(k, 'lines', 'Do not|disturb')), 'moon', k.sub, 'Front');
  c.newPage('Back');
  side(c.pal.surface, L(lab(k, 'lines2', 'Please|make up|my room')), 'sun', k.note, 'Back');
}

/** 2. Local business promo with photo, checklist, offer burst and a tear-off coupon; back page with reasons + QR. */
export function j5DhPromo(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  c.page.name = 'Front';
  box(c, 0, 0, W, W * 0.62, c.pal.bg2, 'Top band');
  const y0 = hangerTop(c, t, c.pal.bg2);
  void y0;
  const m = 7 * u;
  let y = W * 0.62 + 5 * u;
  const bl = brandLockup(c, k, m, y, 6 * u, t.fill, t.ink, t.hf, Number(lab(k, 'mark', '0')));
  y = Math.max(bl[0]!.y + bl[0]!.h, bl[1]!.y + bl[1]!.h) + 4 * u;
  const hd = vs(c, m, W - 2 * m, y, y + 30 * u, [
    { s: k.head, size: 9.5 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3 },
    { s: k.sub, size: fz(c, 3.2 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.4 },
  ], { anchor: 'top' });
  y = hd.bottom + 4 * u;
  const ph = W * 0.58;
  frame(c, m, y, W - 2 * m, ph, 'rounded', hintAt(k), { name: 'Photo' });
  // offer burst over the photo corner
  const R = W * 0.17, bx = W - m - R * 0.8, by = y + ph - R * 0.4;
  c.path(bx - R, by - R, 2 * R, 2 * R, pp(starPts(R, R, R, 16, 0.84)), t.fill, 'Offer burst');
  vs(c, bx - R * 0.68, R * 1.36, by - R * 0.6, by + R * 0.6, [
    { s: lab(k, 'burst', '20% off'), size: R * 0.36, color: t.onFill, face: dfc(k, t), name: 'Burst text', lines: 2 },
  ], { align: 'center', anchor: 'middle' });
  y += ph + 6 * u;
  const cutY = H * 0.79;
  const items = k.items ?? [];
  y = fitList(c, items, m, W - 2 * m - R * 0.4, y, cutY - 6 * u, fz(c, 3.4 * u), t.ink, t.fill, { gap: 1.4 * u, name: 'Service' });
  cutLine(c, m * 0.6, cutY, W - 1.2 * m, t.mut);
  const cy0 = cutY + 4 * u, ch = H - cy0 - 5 * u;
  box(c, m, cy0, W - 2 * m, ch, t.fill2 === c.pal.bg ? c.pal.surface : mix(t.fill2, c.pal.bg, 0.55), 'Coupon', 1.4 * u);
  const cbg = t.fill2 === c.pal.bg ? c.pal.surface : mix(t.fill2, c.pal.bg, 0.55);
  const ct = th(c, k, cbg);
  vs(c, m + 4 * u, W - 2 * m - 8 * u, cy0 + 3 * u, cy0 + ch - 3 * u, [
    { s: lab(k, 'ctitle', 'Coupon'), size: fz(c, 2.8 * u), color: ct.acc, face: ct.lf, name: 'Coupon label', lines: 1 },
    { s: lab(k, 'offer'), size: 6 * u, color: ct.ink, face: dfc(k, ct), name: 'Coupon offer', lines: 2, gap: 0.8 },
    { s: [lab(k, 'code') && `Code ${lab(k, 'code')}`, k.phone].filter(Boolean).join('  ·  '), size: fz(c, 3 * u), color: ct.ink, face: { ...ct.bf, weight: 700 }, name: 'Coupon code', lines: 2, gap: 1 },
    { s: k.note, size: fz(c, 2.5 * u), color: ct.mut, face: ct.bf, name: 'Coupon terms', lines: 2, gap: 0.8 },
  ], { align: 'center', anchor: 'middle' });
  // back
  c.newPage('Back');
  const y1 = hangerTop(c, t);
  const st = k.stats ?? [];
  const rs = vs(c, m, W - 2 * m, y1, y1 + 30 * u, [
    { s: lab(k, 'backKicker', 'Why neighbours choose us'), size: fz(c, 3 * u), color: t.acc, face: t.lf, name: 'Back kicker', lines: 2 },
    { s: lab(k, 'backHead', k.brand ?? ''), size: 8 * u, color: t.ink, face: dfc(k, t), name: 'Back headline', lines: 3, gap: 1 },
  ], { align: 'center', anchor: 'top' });
  let yy = rs.bottom + 5 * u;
  const rowH = 16 * u;
  st.forEach((s, i) => {
    box(c, m, yy, W - 2 * m, rowH, i % 2 ? c.pal.surface : c.pal.bg2, `Reason ${i + 1} card`, 1.2 * u);
    const rbg = i % 2 ? c.pal.surface : c.pal.bg2, rt = th(c, k, rbg);
    const v = bigWord(c, s.v, m + 3 * u, yy + 2 * u, W * 0.32, rowH - 5 * u, rt.acc, dfc(k, rt), { name: `Reason ${i + 1} value`, align: 'left' });
    vmid(v, yy + rowH / 2);
    const l = T(c, s.l, m + W * 0.38, 0, W - 2 * m - W * 0.38 - 3 * u, fz(c, 3 * u), rt.ink, { name: `Reason ${i + 1}`, lines: 3, face: rt.bf });
    vmid(l, yy + rowH / 2);
    yy += rowH + 2 * u;
  });
  const qs = W * 0.34, qy = H - 7 * u - qs;
  qr(c, W / 2 - qs / 2, qy, qs);
  vs(c, m, W - 2 * m, yy + 3 * u, qy - 3 * u, [
    { s: k.cta, size: 5 * u, color: t.ink, face: t.hf, name: 'Call to action', lines: 2 },
    { s: k.phone, size: fz(c, 4 * u), color: t.acc, face: { ...t.bf, weight: 700 }, name: 'Phone', lines: 1, gap: 1.2 },
    { s: k.web, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Website', lines: 1, gap: 0.6 },
  ], { align: 'center', anchor: 'middle' });
}

/** 3. Community event / civic notice with date tile, schedule, place and QR. */
export function j5DhCommunity(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 7 * u;
  const y0 = hangerTop(c, t);
  const hd = vs(c, m, W - 2 * m, y0, y0 + 50 * u, [
    { s: k.kicker, size: fz(c, 3 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 10 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, gap: 1 },
    { s: k.sub, size: fz(c, 3.2 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 1.6 },
  ], { align: 'center', anchor: 'top' });
  let y = hd.bottom + 6 * u;
  // date tile + time/place block
  const ts = W * 0.36;
  box(c, m, y, ts, ts, t.fill, 'Date tile', 1.6 * u);
  const mo = T(c, lab(k, 'month', 'May'), m, y + ts * 0.1, ts, fz(c, ts * 0.15), t.onFill, { name: 'Month', align: 'center', lines: 1, face: t.lf });
  bigWord(c, lab(k, 'day', '15'), m, mo.y + mo.h, ts, ts * 0.55, t.onFill, dfc(k, t), { name: 'Day' });
  vs(c, m + ts + 4 * u, W - 2 * m - ts - 4 * u, y, y + ts, [
    { s: k.date, size: fz(c, 3.4 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Date', lines: 2 },
    { s: k.time, size: fz(c, 3.2 * u), color: t.ink, face: t.bf, name: 'Time', lines: 2, gap: 0.6 },
    { s: k.place, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Place', lines: 3, gap: 1 },
  ], { anchor: 'middle' });
  y += ts + 6 * u;
  const qs = W * 0.3, qy = H - 7 * u - qs;
  box(c, m, y, W - 2 * m, qy - 6 * u - y, c.pal.surface, 'Schedule card', 1.4 * u);
  const sbg = c.pal.surface, st = th(c, k, sbg);
  const rows = (k.items ?? []).map((s) => sp(s));
  const rh = Math.min(12 * u, (qy - 10 * u - y - 10 * u) / Math.max(1, rows.length));
  const ttl = T(c, lab(k, 'schedTitle', 'Schedule'), m + 4 * u, y + 3 * u, W - 2 * m - 8 * u, fz(c, 3 * u), st.acc, { name: 'Schedule title', lines: 1, face: st.lf });
  let ry = ttl.y + ttl.h + 2 * u;
  rows.forEach(([tm, what], i) => {
    const a = T(c, tm, m + 4 * u, ry, W * 0.26, fz(c, 3 * u), st.ink, { name: `Row ${i + 1} time`, lines: 1, face: { ...st.bf, weight: 700 } });
    const b = T(c, what, m + 4 * u + W * 0.28, ry, W - 2 * m - 8 * u - W * 0.28, fz(c, 3 * u), st.mut, { name: `Row ${i + 1}`, lines: 2, face: st.bf });
    ry = Math.max(a.y + a.h, b.y + b.h, ry + rh * 0.7) + 1.6 * u;
    if (i < rows.length - 1) hr(c, m + 4 * u, ry - 0.8 * u, W - 2 * m - 8 * u, st.line, Math.max(2, 0.12 * u), `Row ${i + 1} line`);
  });
  qr(c, m, qy, qs);
  vs(c, m + qs + 4 * u, W - 2 * m - qs - 4 * u, qy, qy + qs, [
    { s: k.cta, size: fz(c, 3.4 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Call to action', lines: 3 },
    { s: k.web, size: fz(c, 2.8 * u), color: t.acc, face: t.bf, name: 'Website', lines: 2, gap: 0.8 },
    { s: k.brand, size: fz(c, 2.6 * u), color: t.mut, face: t.lf, name: 'Organiser', lines: 2, gap: 1.2 },
  ], { anchor: 'middle' });
}

/** 4. Playful bedroom / nursery sign with blobs and stars. */
export function j5DhPlayful(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const y0 = hangerTop(c, t);
  const r = c.r;
  c.path(-W * 0.2, H * 0.3, W * 1.4, W * 1.2, blobD(W * 1.4, W * 1.2, r, 9, 0.12), mix(t.fill2, t.bg, 0.55), 'Blob');
  c.path(-W * 0.1, H * 0.64, W * 1.2, W * 1.1, blobD(W * 1.2, W * 1.1, r, 9, 0.14), mix(t.fill, t.bg, 0.7), 'Blob 2');
  for (let i = 0; i < 7; i++) { const s = (3 + r() * 3) * u; c.path(i % 2 ? r() * 2 * u : W - s - r() * 2 * u, y0 + 14 * u + r() * (H - y0 - s - 44 * u), s, s, i % 2 ? star(s) : sparkleD(s), i % 3 ? t.fill : t.fill2, `Sticker star ${i + 1}`); }
  const words = L(lab(k, 'lines', 'Shh|baby|sleeping'));
  const df = dfc(k, t);
  const top = vs(c, 7 * u, W - 14 * u, y0 + 2 * u, y0 + 10 * u, [{ s: k.kicker, size: fz(c, 3.2 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 }], { align: 'center', anchor: 'middle' });
  const pw = W - 12 * u, ph = H - top.bottom - 32 * u;
  box(c, 6 * u, top.bottom + 3 * u, pw, ph, c.pal.surface, 'Sign panel', 6 * u, { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1 * u, blur: 3 * u } });
  const pt = th(c, k, c.pal.surface);
  const lh = Math.min(16 * u, (ph - 10 * u) / words.length);
  let y = top.bottom + 3 * u + (ph - lh * words.length - (words.length - 1) * 1.5 * u) / 2;
  words.forEach((w, i) => { const b = bigWord(c, w, 10 * u, y, W - 20 * u, lh, i % 2 ? pt.acc : pt.ink, df, { name: `Word ${i + 1}` }); y = b.y + b.h + 1.5 * u; });
  vs(c, 8 * u, W - 16 * u, H - 27 * u, H - 6 * u, [
    { s: k.sub, size: fz(c, 3.2 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Message', lines: 3 },
    { s: k.name, size: 6 * u, color: t.acc, face: sfc(c, k), name: 'Name', lines: 1, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
}

/** 5. "Sorry we missed you" service / delivery note with checkboxes and write-in lines. */
export function j5DhMissed(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 7 * u;
  box(c, 0, 0, W, H * 0.3, t.fill, 'Header band');
  hangerTop(c, t, t.fill);
  const hb = vs(c, m, W - 2 * m, W * 0.62, H * 0.3 - 4 * u, [
    { s: k.brand, size: fz(c, 3 * u), color: t.onFill, face: t.lf, name: 'Brand', lines: 2 },
    { s: k.head, size: 9 * u, color: t.onFill, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
  void hb;
  let y = H * 0.3 + 6 * u;
  const intro = T(c, k.sub, m, y, W - 2 * m, fz(c, 3.2 * u), t.ink, { name: 'Intro', lines: 3, face: t.bf });
  y = intro.y + intro.h + 4 * u;
  const bs = 4.4 * u;
  (k.items ?? []).forEach((s, i) => {
    outline(c, m, y, bs, bs, t.ink, Math.max(3, 0.3 * u), `Checkbox ${i + 1}`, 0.6 * u);
    const tt = T(c, s, m + bs + 3 * u, y, W - 2 * m - bs - 3 * u, fz(c, 3.2 * u), t.ink, { name: `Option ${i + 1}`, lines: 2, face: t.bf });
    vmid(tt, y + bs / 2);
    y += Math.max(bs, tt.h) + 3.4 * u;
  });
  y += 2 * u;
  const fields = L(lab(k, 'fields', 'Date|Time|Notes'));
  const fs = fz(c, 2.8 * u);
  fields.forEach((f0, i) => {
    const l = T(c, f0, m, y, W - 2 * m, fs, t.mut, { name: `Field ${i + 1} label`, lines: 1, face: t.lf });
    y = l.y + l.h + 6 * u;
    const n = i === fields.length - 1 ? 3 : 1;
    rules(c, m, y, W - 2 * m, n, 8 * u, mix(t.ink, t.bg, 0.6), `Field ${i + 1} line`);
    y += (n - 1) * 8 * u + 5 * u;
  });
  vs(c, m, W - 2 * m, y + 2 * u, H - 6 * u, [
    { s: k.cta, size: fz(c, 3.4 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Call to action', lines: 3 },
    { s: k.phone, size: 5 * u, color: t.acc, face: t.hf, name: 'Phone', lines: 1, gap: 1 },
    { s: k.web, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Website', lines: 1, gap: 0.6 },
  ], { align: 'center', anchor: 'bottom' });
}

/* ============================== TABLE TENTS + PLACE CARDS ============================== */

/** 1. Table number inside a leaf wreath, script "Table". */
export function j5TbWreath(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  outline(c, 4 * u, 4 * u, W - 8 * u, H - 8 * u, mix(t.acc, t.bg, 0.35), Math.max(2, 0.25 * u), 'Border');
  const R = W * 0.36, cx = W / 2, cy = H * 0.48;
  const lc = leafCols(c);
  c.path(0, 0, W, H, wreathRing(cx, cy, R, 30, R * 0.22, R * 0.09, 14, 16), lc.leaf, 'Wreath');
  c.path(0, 0, W, H, wreathRing(cx, cy, R * 0.92, 22, R * 0.16, R * 0.065, 10, 11), lc.leaf2, 'Wreath inner');
  const tl = T(c, lab(k, 'word', 'Table'), 6 * u, 0, W - 12 * u, 11 * u, t.acc, { name: 'Table word', align: 'center', lines: 1, face: sfc(c, k) });
  tl.y = r2(cy - R - tl.h - 2 * u);
  const n = bigWord(c, lab(k, 'num', '1'), cx - R * 0.7, cy - R * 0.45, R * 1.4, R * 0.9, t.ink, dfc(k, t), { name: 'Table number' });
  vmid(n, cy);
  vs(c, 8 * u, W - 16 * u, cy + R + 4 * u, H - 7 * u, [
    { s: k.head, size: 4.6 * u, color: t.ink, face: sfc(c, k), name: 'Names', lines: 2 },
    { s: k.date, size: fz(c, 2.7 * u), color: t.mut, face: t.lf, name: 'Date', lines: 1, gap: 0.8 },
  ], { align: 'center', anchor: 'middle' });
}

/** 2. Arch panel with table number and the guest list below. */
export function j5TbArch(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const aw = W * 0.62, ah = H * 0.4, ax = (W - aw) / 2, ay = 7 * u;
  c.path(ax, ay, aw, ah, `M0 ${r2(ah)}V${r2(aw / 2)}A${r2(aw / 2)} ${r2(aw / 2)} 0 0 1 ${r2(aw)} ${r2(aw / 2)}V${r2(ah)}Z`, t.fill, 'Arch panel');
  const tw = T(c, lab(k, 'word', 'Table'), ax, ay + aw * 0.22, aw, fz(c, 3.4 * u), t.onFill, { name: 'Table word', align: 'center', lines: 1, face: t.lf });
  bigWord(c, lab(k, 'num', '1'), ax + 4 * u, tw.y + tw.h + 1 * u, aw - 8 * u, ah - (tw.y + tw.h - ay) - 6 * u, t.onFill, dfc(k, t), { name: 'Table number' });
  const g = k.items ?? [];
  const y0 = ay + ah + 6 * u;
  const hd = T(c, k.kicker, 8 * u, y0, W - 16 * u, fz(c, 2.8 * u), t.acc, { name: 'Guests title', align: 'center', lines: 1, face: t.lf });
  if (!k.kicker) c.drop(hd);
  const gy = k.kicker ? hd.y + hd.h + 3 * u : y0;
  const fs = fz(c, 3.3 * u);
  const per = Math.ceil(g.length / 2), cw = (W - 16 * u) / 2;
  let maxY = gy;
  g.forEach((s, i) => {
    const col = g.length > 6 ? Math.floor(i / per) : 0, row = g.length > 6 ? i % per : i;
    const x = g.length > 6 ? 8 * u + col * cw : 8 * u, w = g.length > 6 ? cw : W - 16 * u;
    const tt = T(c, s, x, gy + row * fs * 1.75, w, fs, t.ink, { name: `Guest ${i + 1}`, align: 'center', lines: 1, face: t.bf });
    maxY = Math.max(maxY, tt.y + tt.h);
  });
  vs(c, 8 * u, W - 16 * u, maxY + 4 * u, H - 6 * u, [
    { s: k.head, size: 4.4 * u, color: t.acc, face: sfc(c, k), name: 'Event', lines: 1 },
  ], { align: 'center', anchor: 'bottom' });
}

/** 3. Restaurant / café tent card: scan-to-order QR, Wi-Fi details, socials. */
export function j5TbMenuQR(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 7 * u;
  box(c, 0, H * 0.72, W, H * 0.28, t.fill, 'Footer band');
  const bl = brandLockup(c, k, W / 2 - 18 * u, 7 * u, 6 * u, t.fill, t.ink, t.hf, Number(lab(k, 'mark', '1')));
  const bw = bl[1]!.x + bl[1]!.w - bl[0]!.x;
  const dx = W / 2 - bw / 2 - bl[0]!.x; bl.forEach((o) => { o.x = r2(o.x + dx); });
  const hd = vs(c, m, W - 2 * m, 17 * u, H * 0.3, [
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 2 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
  const qs = Math.min(W * 0.5, H * 0.72 - hd.bottom - 10 * u);
  c.rect(W / 2 - qs / 2 - 2 * u, hd.bottom + 3 * u, qs + 4 * u, qs + 4 * u, { t: 'none' }, 'QR frame', { radius: 2 * u, stroke: { c: t.fill, w: Math.max(3, 0.4 * u) } });
  qr(c, W / 2 - qs / 2, hd.bottom + 5 * u, qs);
  const ft = th(c, k, t.fill);
  c.icon('lucide:wifi', m, H * 0.72 + 5 * u, 7 * u, t.onFill, 'Wi-Fi icon');
  vs(c, m + 10 * u, W - 2 * m - 10 * u, H * 0.72 + 4 * u, H * 0.72 + 17 * u, [
    { s: `Wi-Fi: ${lab(k, 'wifi', 'Guest')}`, size: fz(c, 3.2 * u), color: t.onFill, face: { ...ft.bf, weight: 700 }, name: 'Wi-Fi network', lines: 1 },
    { s: `Password: ${lab(k, 'pass', 'welcome')}`, size: fz(c, 3 * u), color: t.onFill, face: ft.bf, name: 'Wi-Fi password', lines: 1, gap: 0.4 },
  ], { anchor: 'middle' });
  hr(c, m, H * 0.72 + 19 * u, W - 2 * m, withAlpha(t.onFill, 0.4), Math.max(2, 0.15 * u), 'Footer rule');
  vs(c, m, W - 2 * m, H * 0.72 + 21 * u, H - 4 * u, [
    { s: k.handle, size: fz(c, 3.2 * u), color: t.onFill, face: ft.lf, name: 'Handle', lines: 1 },
    { s: k.note, size: fz(c, 2.6 * u), color: t.onFill, face: ft.bf, name: 'Note', lines: 2, gap: 0.6 },
  ], { align: 'center', anchor: 'middle' });
}

/** 4. "Reserved" card (table tent or place card) with corner flourishes. */
export function j5TbReserved(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, small = H < 900;
  const m = (small ? 5 : 5) * u;
  outline(c, m, m, W - 2 * m, H - 2 * m, t.fill, Math.max(3, 0.35 * u), 'Frame');
  const cs = (small ? 12 : 9) * u;
  [[m, m, 0], [W - m, m, 90], [W - m, H - m, 180], [m, H - m, 270]].forEach(([x, y, a], i) => {
    const d = pp([[0, 0], [cs, 0], [cs, cs * 0.18], [cs * 0.18, cs * 0.18], [cs * 0.18, cs], [0, cs]]);
    c.path(x! - (a === 90 || a === 180 ? cs : 0), y! - (a === 180 || a === 270 ? cs : 0), cs, cs, d, t.fill, `Corner ${i + 1}`, { rot: a! });
  });
  const cx = m + 4 * u, cw = W - 2 * cx;
  vs(c, cx, cw, m + (small ? 6 : 8) * u, H - m - (small ? 6 : 8) * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head ?? 'Reserved', size: (small ? 26 : 13) * u, color: t.ink, face: lab(k, 'script') ? sfc(c, k) : dfc(k, t), name: 'Headline', lines: 1, gap: 1 },
    !small && ((kk: number) => [hr(c, W / 2 - 12 * u * kk, 0, 24 * u * kk, t.fill, Math.max(2, 0.25 * u), 'Divider')]),
    { s: k.name, size: (small ? 7 : 4.6) * u, color: t.ink, face: t.bf, name: 'Reserved for', lines: 2, gap: 1.6 },
    { s: k.time, size: fz(c, 2.8 * u), color: t.mut, face: t.lf, name: 'Time', lines: 1, gap: 0.8 },
  ], { align: 'center', anchor: 'middle' });
}

/** 5. Place card: script name, sprig and a small detail line. */
export function j5PlScript(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  if (lab(k, 'fold')) hr(c, 0, H * 0.08, W, mix(t.ink, t.bg, 0.85), Math.max(2, 0.3 * u), 'Fold guide');
  const lc = leafCols(c);
  spray(c, W * 0.06, H * 0.9, H * 0.55, -Math.PI * 0.3, lc, { blooms: 1, n: 5 });
  spray(c, W * 0.94, H * 0.9, H * 0.55, -Math.PI * 0.7, lc, { blooms: 1, n: 5, name: 'Botanical spray 2' });
  vs(c, W * 0.18, W * 0.64, H * 0.12, H * 0.9, [
    { s: k.name, size: 24 * u, color: t.ink, face: sfc(c, k), name: 'Guest name', lines: 1 },
    { s: [lab(k, 'num') && `Table ${lab(k, 'num')}`, lab(k, 'meal')].filter(Boolean).join('  ·  '), size: fz(c, 5.4 * u), color: t.acc, face: t.lf, name: 'Details', lines: 1, gap: 1.6 },
  ], { align: 'center', anchor: 'middle' });
}

/** 6. Place card: colour band with the table number, name in caps on the right. */
export function j5PlBand(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const bw = W * 0.3;
  box(c, 0, 0, bw, H, t.fill, 'Number band');
  const tw = T(c, lab(k, 'word', 'Table'), 0, H * 0.14, bw, fz(c, 5.4 * u), t.onFill, { name: 'Table word', align: 'center', lines: 1, face: t.lf });
  const n = bigWord(c, lab(k, 'num', '1'), 4 * u, tw.y + tw.h + 2 * u, bw - 8 * u, H * 0.5, t.onFill, dfc(k, t), { name: 'Table number' });
  void n;
  vs(c, bw + 7 * u, W - bw - 13 * u, H * 0.14, H * 0.86, [
    { s: k.name, size: 15 * u, color: t.ink, face: dfc(k, t), name: 'Guest name', lines: 2 },
    (kk: number) => [hr(c, bw + 7 * u, 0, 22 * u * kk, t.fill, Math.max(3, 0.6 * u), 'Rule')],
    { s: lab(k, 'meal') || k.role, size: fz(c, 5.4 * u), color: t.mut, face: t.bf, name: 'Details', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
}

/** 7. Place card: monogram initial disc + name. */
export function j5PlMono(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const r = H * 0.3, cx = W * 0.2, cy = H / 2;
  c.circle(cx, cy, r, t.fill, 'Monogram disc');
  outline(c, cx - r * 1.12, cy - r * 1.12, r * 2.24, r * 2.24, t.fill, Math.max(2, 0.4 * u), 'Monogram ring', r * 1.12);
  const ini = (k.name ?? 'A').trim()[0] ?? 'A';
  const it = bigWord(c, ini, cx - r, cy - r * 0.6, r * 2, r * 1.15, t.onFill, lab(k, 'script') ? sfc(c, k) : dfc(k, t), { name: 'Initial' });
  vmid(it, cy);
  vs(c, W * 0.4, W * 0.54, H * 0.14, H * 0.86, [
    { s: k.name, size: 13 * u, color: t.ink, face: lab(k, 'script') ? sfc(c, k) : t.hf, name: 'Guest name', lines: 2 },
    { s: [lab(k, 'num') && `Table ${lab(k, 'num')}`, lab(k, 'meal')].filter(Boolean).join(' · '), size: fz(c, 5.4 * u), color: t.acc, face: t.lf, name: 'Details', lines: 1, gap: 1.4 },
  ], { anchor: 'middle' });
}

/* ============================== NAME TAGS ============================== */

/** 1. Classic "hello my name is" with a rounded header band and write-in area. */
export function j5NtHello(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  c.bg(t.fill);
  const hh = H * 0.33;
  bigWord(c, lab(k, 'hello', 'HELLO'), 6 * u, 4 * u, W - 12 * u, hh * 0.6, t.onFill, dfc(k, t), { name: 'Hello' });
  const ft = th(c, k, t.fill);
  T(c, lab(k, 'mine', 'my name is'), 6 * u, hh * 0.68, W - 12 * u, fz(c, 4.4 * u), t.onFill, { name: 'My name is', align: 'center', lines: 1, face: ft.bf });
  const pad = 4 * u, py = hh + 3 * u, ph = H - py - 8 * u;
  box(c, pad, py, W - 2 * pad, ph, '#ffffff', 'Write-in area', 2.4 * u);
  const nm = T(c, k.name, pad + 4 * u, 0, W - 2 * pad - 8 * u, ph * 0.5, read0(t.fill), { name: 'Name', align: 'center', lines: 1, face: hwf(k) });
  vmid(nm, py + ph / 2);
  T(c, k.brand, 6 * u, H - 7 * u, W - 12 * u, fz(c, 3.6 * u), t.onFill, { name: 'Event', align: 'center', lines: 1, face: ft.lf });
  function read0(col: string) { return contrast(col, '#ffffff') >= 4.6 ? col : mix(col, '#000000', 0.45); }
}

/** 2. Conference badge: lanyard slot, event, big name, role, coloured attendee bar. */
export function j5NtBadge(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 6 * u;
  outline(c, W / 2 - 9 * u, 3 * u, 18 * u, 3.4 * u, mix(t.ink, t.bg, 0.5), Math.max(2, 0.3 * u), 'Lanyard slot', 1.7 * u, [1 * u, 0.7 * u]);
  const bl = brandLockup(c, k, m, 10 * u, 6 * u, t.fill, t.ink, t.lf, Number(lab(k, 'mark', '4')));
  void bl;
  const barH = H * 0.2;
  vs(c, m, W - 2 * m, 20 * u, H - barH - 4 * u, [
    { s: k.name, size: 15 * u, color: t.ink, face: dfc(k, t), name: 'Name', lines: 2 },
    { s: k.role, size: fz(c, 5 * u), color: t.acc, face: { ...t.bf, weight: 700 }, name: 'Role', lines: 1, gap: 1.2 },
    { s: k.place, size: fz(c, 4.2 * u), color: t.mut, face: t.bf, name: 'Company', lines: 1, gap: 0.4 },
  ], { anchor: 'middle' });
  box(c, 0, H - barH, W, barH, t.fill, 'Attendee bar');
  const bt = T(c, lab(k, 'type', 'ATTENDEE'), m, 0, W - 2 * m, barH * 0.5, t.onFill, { name: 'Attendee type', align: 'center', lines: 1, face: dfc(k, t), ls: 0.12 });
  vmid(bt, H - barH / 2);
}

/** 3. Staff badge with a round photo frame and an "ask me about" pill. */
export function j5NtStaff(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 6 * u;
  box(c, 0, 0, W, 2.4 * u, t.fill, 'Top stripe');
  const r = H * 0.25;
  frame(c, m, H * 0.2, 2 * r, 2 * r, 'circle', hintAt(k) ?? 'none', { name: 'Photo' });
  outline(c, m - 1 * u, H * 0.2 - 1 * u, 2 * r + 2 * u, 2 * r + 2 * u, t.fill, Math.max(3, 0.5 * u), 'Photo ring', r + 1 * u);
  const x = m + 2 * r + 6 * u, w = W - x - m;
  vs(c, x, w, H * 0.12, H * 0.72, [
    { s: k.brand, size: fz(c, 3.6 * u), color: t.acc, face: t.lf, name: 'Brand', lines: 1 },
    { s: k.name, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Name', lines: 2, gap: 1 },
    { s: k.role, size: fz(c, 4.4 * u), color: t.mut, face: t.bf, name: 'Role', lines: 2, gap: 0.6 },
  ], { anchor: 'middle' });
  if (lab(k, 'ask')) chip(c, lab(k, 'ask'), W / 2, H - 15 * u, fz(c, 3.8 * u), t.fill, t.onFill, { name: 'Ask me' });
}

/** 4. Kids name tag: cloud panel, stickers, "Hi, I'm", group pill. */
export function j5NtKids(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  c.rect(0, 0, W, H, { t: 'pattern', c2: '#00000000', id: 'dots', c1: mix(t.fill2, t.bg, 0.4), scale: 2 }, 'Dots');
  const cw = W * 0.9, ch = H * 0.74;
  c.path((W - cw) / 2, H * 0.08, cw, ch, cloudPuff(cw, ch), c.pal.surface, 'Cloud panel', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2 * u } });
  const pt = th(c, k, c.pal.surface);
  vs(c, W * 0.17, W * 0.66, H * 0.32, H * 0.78, [
    { s: lab(k, 'hi', "Hi, I'm"), size: fz(c, 5 * u), color: pt.acc, face: { ...pt.hf }, name: 'Hi', lines: 1 },
    { s: k.name, size: 17 * u, color: pt.ink, face: dfc(k, pt), name: 'Name', lines: 1, gap: 0.6 },
  ], { align: 'center', anchor: 'middle' });
  [[0.06, 0.06, 9], [0.86, 0.1, 7], [0.9, 0.62, 8]].forEach(([x, y, s], i) => c.path(W * x!, H * y!, s! * u, s! * u, star(s! * u), i % 2 ? t.fill2 : t.fill, `Sticker ${i + 1}`));
  if (lab(k, 'group')) chip(c, lab(k, 'group'), W / 2, H - 15 * u, fz(c, 4 * u), t.fill, t.onFill, { name: 'Group' });
}

/** 5. Diagonal stripe corner, role label, name, pronouns, event. */
export function j5NtStripe(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 6 * u;
  const s = H * 0.5;
  c.path(W - s, 0, s, s, pp([[0, 0], [s, 0], [s, s]]), t.fill, 'Corner');
  c.path(W - s, 0, s, s, pp([[0, 0], [s, 0], [s, s]]), { t: 'pattern', c2: '#00000000', id: 'diagonal', c1: withAlpha(t.onFill, 0.25), scale: 3 }, 'Corner stripes');
  box(c, 0, H - 3 * u, W, 3 * u, t.fill, 'Bottom stripe');
  const lb = chip(c, lab(k, 'type', 'Volunteer'), m, m, fz(c, 3.8 * u), t.fill, t.onFill, { name: 'Role label', anchor: 'left' });
  vs(c, m, W - 2 * m - s * 0.25, lb.b.y + lb.h + 4 * u, H - 15 * u, [
    { s: k.name, size: 15 * u, color: t.ink, face: dfc(k, t), name: 'Name', lines: 2 },
    { s: [lab(k, 'pron'), k.role].filter(Boolean).join('  ·  '), size: fz(c, 4.4 * u), color: t.mut, face: t.bf, name: 'Pronouns and role', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  T(c, k.brand, m, H - 13 * u, W - 2 * m, fz(c, 3.6 * u), t.acc, { name: 'Event', lines: 1, face: t.lf });
}

void [ellPts, rrect, raysD, bannerD, bullets, scallopDisc, ARCH, on];
