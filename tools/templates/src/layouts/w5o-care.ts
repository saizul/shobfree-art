/**
 * W5-O nonprofit + memorial posts / stories (1:1, 4:5, 9:16). Nonprofit: donation jar, impact tiers, raised hands,
 * cleanup day, annual highlights rings. Memorial (calm, respectful, gentle fades only): arch tribute, wreath portrait,
 * remembrance ribbon, dove at dawn, typographic service notice. Portrait slots are empty drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, poly, circ, arcBand, heartD, checkD,
  geo, by, fin, rd, push, tx, pill, of, heads, sign, group, frame, cta, sprigArc, doveD, leafD, waveTop, frameD, rows, shiftSince, bottomSince,
} from './w5o-kit.ts';

/** Donation jar filling with coins and hearts, goal progress and a donate CTA. */
export function o5Jar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const story = g.story;
  const tw = story ? g.w : g.w * 0.52;
  const hb = heads(c, k.head, { x: g.M, w: tw, y0: g.top + 5 * u, y1: story ? g.top + 34 * u : g.bot - 30 * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 7, 7.6, 8.6), sub: k.sub, delay: 150, maxLines: 4 });
  // jar
  const jw = story ? 52 * u : g.w * 0.42, jh = jw * 1.2;
  const jx = story ? g.cx - jw / 2 : W - g.M - jw, jy = story ? hb.bottom + 8 * u : g.top + (g.bot - g.top - jh) / 2 + 2 * u;
  const body = (w: number, h: number) => `M${w * 0.16} ${h * 0.1}H${w * 0.84}V${h * 0.16}C${w * 0.98} ${h * 0.22} ${w} ${h * 0.32} ${w} ${h * 0.42}V${h * 0.9}C${w} ${h * 0.96} ${w * 0.94} ${h} ${w * 0.86} ${h}H${w * 0.14}C${w * 0.06} ${h} 0 ${h * 0.96} 0 ${h * 0.9}V${h * 0.42}C0 ${h * 0.32} ${w * 0.02} ${h * 0.22} ${w * 0.16} ${h * 0.16}Z`;
  an(c.path(jx, jy, jw, jh, body(jw, jh), withAlpha('#ffffff', 0.55), 'Jar glass', { stroke: { c: withAlpha(pal.ink, 0.35), w: 0.4 * u } }), E('fade', 300, 600));
  const pct = Math.max(0.1, Math.min(1, Number(k.labels?.pct ?? 0.64)));
  const fillTop = jy + jh * (1 - 0.82 * pct) - 1 * u;
  // coins
  const cd = jw * 0.17;
  let i = 0;
  for (let row = 0; ; row++) {
    const y = jy + jh - 2 * u - cd * 0.55 * (row + 1);
    if (y < fillTop) break;
    const n = 5, x0 = jx + jw * 0.08 + (row % 2) * cd * 0.4;
    for (let j = 0; j < n; j++) {
      const x = x0 + j * cd * 0.95;
      if (x + cd > jx + jw * 0.94) continue;
      const isHeart = (row * 3 + j) % 7 === 3;
      const col = isHeart ? pal.accent : j % 2 ? '#f2c14e' : '#e0a92e';
      an(isHeart ? c.path(x, y, cd, cd * 0.9, heartD(cd, cd * 0.9), col, `Heart ${i + 1}`) : c.ellipse(x, y, cd, cd * 0.55, col, `Coin ${i + 1}`, { stroke: { c: '#b07d14', w: 0.25 * u } }), E('drop', 600 + i * 45, 400, 'bounce-out'));
      i++;
    }
  }
  an(c.rect(jx + jw * 0.12, jy, jw * 0.76, jh * 0.1, mix(pal.accent, '#000000', 0.15), 'Jar lid', { radius: 1 * u }), E('drop', 200, 500));
  const lab = c.rect(jx + jw * 0.2, jy + jh * 0.46, jw * 0.6, jh * 0.18, pal.surface, 'Jar label', { radius: 1 * u });
  const lt = T(c, k.labels?.jar ?? 'Give', { x: jx + jw * 0.22, y: 0, w: jw * 0.56, size: jh * 0.075, name: 'Jar label text', color: rd(pal.surface, pal.accent, 3), align: 'center', face: of(c, k.labels?.hf, 'pair'), maxLines: 1 });
  lt.y = Math.round(jy + jh * 0.55 - lt.h / 2);
  an([lab, lt], E('pop', 1600, 400), loop('hop', 2400));
  // progress
  const py = story ? jy + jh + 6 * u : Math.max(hb.bottom + 5 * u, g.bot - 24 * u);
  const pw = story ? g.w : tw;
  an(c.rect(g.M, py, pw, 2.4 * u, withAlpha(pal.ink, 0.12), 'Goal track', { radius: 1.2 * u }), E('fade', 1700, 400));
  an(c.rect(g.M, py, pw * pct, 2.4 * u, pal.accent, 'Goal fill', { radius: 1.2 * u }), E('wipe', 1800, 700));
  const gt = tx(c, k.note, { x: g.M, y: py + 3.6 * u, w: pw, size: 2.8 * u, name: 'Goal', color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2 });
  an(gt, E('fade', 2000, 400));
  if (k.cta) cta(c, k.cta, g.M, (gt ? gt.y + gt.h : py + 4 * u) + 2.6 * u, { delay: 2300 });
  sign(c, g, k.handle, { delay: 2500, align: story ? 'center' : 'left', w: story ? g.w : tw });
  fin(c, k, 7500);
}

/** Impact tiers: amount blocks with what each gift provides. */
export function o5Tiers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.path(W - 26 * u, g.top - 2 * u, 22 * u, 20 * u, heartD(22 * u, 20 * u), withAlpha(pal.accent, 0.12), 'Heart mark'), E('pop', 0, 600), loop('pulse', 2200));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w * 0.7, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.86, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 32) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 6.8, 7.4, 8.2), delay: 150, maxLines: 3 });
  const tiers = (k.items ?? []).slice(0, g.story ? 4 : 3);
  const y0 = hb.bottom + 4 * u, y1 = g.bot - (k.cta ? 11 * u : 3 * u) - (k.handle ? 4 * u : 0), gap = 2 * u;
  const th = Math.min(by(g, 17, 20, 22) * u, (y1 - y0 - gap * (tiers.length - 1)) / Math.max(1, tiers.length));
  tiers.forEach((s, i) => {
    const [amt, what] = s.split('|');
    const y = y0 + i * (th + gap);
    const blk = i === tiers.length - 1 ? pal.accent : mix(pal.accent, pal.bg, 0.25 + (tiers.length - 1 - i) * 0.18);
    const p: Obj[] = [c.rect(g.M, y, g.w, th, pal.surface, `Tier card ${i + 1}`, { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.6 * u, blur: 2 * u } })];
    const bw = by(g, 24, 26, 28) * u;
    p.push(c.rect(g.M, y, bw, th, blk, `Amount block ${i + 1}`, { radius: 2 * u }));
    const at = T(c, amt ?? '', { x: g.M + 1 * u, y: 0, w: bw - 2 * u, size: th * 0.36, name: `Amount ${i + 1}`, color: rd(blk, '#ffffff', 3), align: 'center', face: of(c, k.labels?.nf, 'pair'), maxLines: 1 });
    at.y = Math.round(y + (th - at.h) / 2);
    p.push(at);
    const wt = T(c, what ?? '', { x: g.M + bw + 3 * u, y: 0, w: g.w - bw - 6 * u, size: by(g, 3.3, 3.5, 3.8) * u, name: `Impact ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 600 }, maxLines: 3, maxH: th - 3 * u });
    wt.y = Math.round(y + (th - wt.h) / 2);
    p.push(wt);
    an(group(c, p, `Tier ${i + 1}`), E('pan-right', 700 + i * 300, 500));
  });
  if (k.cta) cta(c, k.cta, g.M, g.bot - (k.handle ? 13 * u : 7 * u), { delay: 2200 });
  sign(c, g, k.handle, { delay: 2400 });
  fin(c, k, 7500);
}

/** Raised hands of many skin tones rising from the bottom edge; volunteer call with details above. */
export function o5Hands(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const kk = pill(c, k.kicker, g.M, g.top, pal.accent, { size: 2.5 * u, color: pal.onAccent });
  an(kk, E('pop', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 7 * u, y1: g.top + by(g, 26, 32, 40) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 8, 8.8, 9.8), sub: k.sub, delay: 200, maxLines: 3 });
  const dy = rows(c, [{ icon: 'lucide:calendar', text: k.date }, { icon: 'lucide:map-pin', text: k.place }, { icon: 'lucide:clock', text: k.time }], g.M, hb.bottom + 3 * u, g.w, { color: pal.ink, iconColor: push(pal.accent, pal.bg, 3), size: 3 * u, delay: 900 });
  // hands
  const skins = ['#f2c9a0', '#8d5a3b', '#d9a074', '#5c3a24', '#e8b48a', '#a86b45', '#f0d2b4'];
  const n = 7, hw = W / n * 0.9;
  const topLimit = dy + 6 * u;
  const maxH = Math.max(20 * u, Math.min(H - topLimit, by(g, 40, 52, 70) * u));
  const hand = (w: number, h: number) => {
    const palmTop = h * 0.36, fw = w * 0.17;
    let d = rr(w * 0.12, palmTop, w * 0.76, h - palmTop + 2, w * 0.18);
    const fl = [0.78, 0.92, 0.88, 0.74];
    fl.forEach((f, i) => { const fh = palmTop * f + w * 0.2; d += rr(w * 0.13 + i * (fw + w * 0.018), palmTop + w * 0.12 - fh, fw, fh + w * 0.1, fw / 2); });
    d += rr(-w * 0.04, palmTop + h * 0.08, w * 0.24, h * 0.28, w * 0.11);
    return d;
  };
  for (let i = 0; i < n; i++) {
    const hh = maxH * [0.78, 0.94, 0.72, 1, 0.82, 0.9, 0.7][i]!;
    const x = i * (W / n) + (W / n - hw) / 2;
    const sleeve = [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.35), mix(pal.accent2, '#000000', 0.15)][i % 4]!;
    const p: Obj[] = [];
    p.push(c.path(x, H - hh, hw, hh * 0.9, hand(hw, hh * 0.9), skins[i]!, `Hand ${i + 1}`));
    p.push(c.rect(x + hw * 0.06, H - hh * 0.22, hw * 0.88, hh * 0.22 + 1, sleeve, `Sleeve ${i + 1}`, { radius: hw * 0.1 }));
    an(group(c, p, `Raised hand ${i + 1}`), E('rise', 1100 + i * 130, 600), loop('hop', 2200 + i * 140));
  }
  if (k.cta) cta(c, k.cta, g.M, Math.min(dy + 1 * u, H - maxH - 8 * u), { delay: 2300, bg: pal.ink, color: pal.bg });
  fin(c, k, 7000);
}

/** Cleanup day: sun, wave band, gear icons in discs and a short "bring" checklist. */
export function o5Cleanup(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const sky = pal.dark ? pal.bg : mix(pal.bg, pal.accent2, 0.12);
  c.bg(lin(180, sky, pal.bg));
  const waveH = by(g, 24, 28, 44) * u;
  an(c.ellipse(W - g.M - 22 * u, g.top - 2 * u, 22 * u, 22 * u, mix(pal.accent2, '#ffd23f', 0.5), 'Sun'), E('pop', 0, 600), loop('breathe', 3600));
  an(c.path(0, H - waveH, W, waveH, waveTop(W, waveH, 3, 1.6 * u), withAlpha(pal.accent, 0.35), 'Wave back'), E('rise', 100, 700));
  an(c.path(0, H - waveH * 0.7, W, waveH * 0.7, waveTop(W, waveH * 0.7, 4, 1.4 * u), pal.accent, 'Wave front'), E('rise', 200, 700), loop('breathe', 4200));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w * 0.65, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, sky), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.8, y0: g.top + 5 * u, y1: g.top + by(g, 24, 28, 36) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 7.6, 8.2, 9.4), sub: k.sub, delay: 200, maxLines: 3 });
  const markC = c.page.objects.length;
  const icons = k.icons ?? ['lucide:trash', 'lucide:hand', 'lucide:recycle'];
  const D = by(g, 13, 15, 22) * u, gap = 3 * u;
  const iy = hb.bottom + 4 * u;
  icons.slice(0, 3).forEach((ic, i) => {
    const x = g.M + i * (D + gap);
    const d = c.ellipse(x, iy, D, D, pal.surface, `Gear disc ${i + 1}`, { shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 0.6 * u, blur: 2 * u } });
    const ii = c.icon(ic, x + D * 0.25, iy + D * 0.25, D * 0.5, push(pal.accent, pal.surface, 3), `Gear icon ${i + 1}`);
    an([d, ii], E('pop', 800 + i * 200, 400));
  });
  let y = iy + D + 4 * u;
  const det = tx(c, [k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y, w: g.w, size: by(g, 3, 3, 3.6) * u, name: 'Details', color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2 });
  an(det, E('fade', 1400, 400));
  y = (det ? det.y + det.h : y) + 2.4 * u;
  const bring = (k.items ?? []).slice(0, g.story ? 4 : 3);
  const limit = H - waveH - 3 * u;
  bring.forEach((b, i) => {
    if (y + 4 * u > limit) return;
    const s = 3.2 * u;
    const ck = c.path(g.M, y + 0.3 * u, s, s, checkD(s, s), push(pal.accent, sky, 3), `Check ${i + 1}`);
    const t = T(c, b, { x: g.M + s + 2 * u, y, w: g.w - s - 2 * u, size: by(g, 2.9, 2.9, 3.5) * u, name: `Bring ${i + 1}`, color: pal.ink, maxLines: 1 });
    an([ck, t], E('fade', 1600 + i * 180, 400));
    y = t.y + t.h + 1.2 * u;
  });
  if (g.story) { const fr = H - waveH - 22 * u - bottomSince(c, markC); if (fr > 0) shiftSince(c, markC, fr * 0.45); }
  const onW = rd(pal.accent, '#ffffff');
  const hY = g.story ? g.bot - 2 * u : H - waveH * 0.35;
  const hd = tx(c, k.handle, { x: g.M, y: hY, w: g.w, size: 2.6 * u, name: 'Handle', color: onW, align: 'center', role: 'label', maxLines: 1 });
  an(hd, E('fade', 2200, 400));
  if (k.cta) cta(c, k.cta, g.cx, hY - 9 * u, { anchor: 'center', delay: 2300, bg: pal.ink, color: pal.bg });
  fin(c, k, 7000);
}

/** Annual highlights: three progress rings with figures and labels, thank-you line. */
export function o5Annual(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.rect(0, 0, W, by(g, 30, 32, 36) * u + (g.story ? g.top - g.M : 0), pal.accent, 'Header band'), E('drop', 0, 600));
  const onA = pal.onAccent;
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: onA, role: 'label', maxLines: 1 });
  an(kk, E('fade', 100, 400));
  heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: by(g, 27, 29, 33) * u + (g.story ? g.top - g.M : 0), face: of(c, k.labels?.hf, 'pair'), size: by(g, 7, 7.6, 8.4), color: onA, delay: 200, maxLines: 2 });
  const stats = (k.stats ?? []).slice(0, 3);
  const pcts = (k.labels?.pcts ?? '0.8,0.65,0.9').split(',').map(Number);
  const top = by(g, 30, 32, 36) * u + (g.story ? g.top - g.M : 0) + 6 * u;
  const vertical = g.story || g.tall;
  const gapV = by(g, 4, 3.4, 6) * u;
  const D = vertical ? Math.min(by(g, 26, 22, 30) * u, (g.bot - 16 * u - top) / 3 - gapV) : (g.w - 8 * u) / 3;
  stats.forEach((s, i) => {
    const x = vertical ? g.M : g.M + i * (D + 4 * u);
    const y = vertical ? top + i * (D + gapV) : top;
    const ringBg = c.path(x, y, D, D, arcBand(D, D * 0.1, 0, 359.9), withAlpha(pal.ink, 0.1), `Ring track ${i + 1}`);
    const ring = c.path(x, y, D, D, arcBand(D, D * 0.1, 0, 360 * (pcts[i] ?? 0.7)), i % 2 ? pal.accent2 : pal.accent, `Ring ${i + 1}`);
    const v = T(c, s.v, { x: x + D * 0.14, y: 0, w: D * 0.72, size: D * 0.22, name: `Figure ${i + 1}`, color: pal.ink, align: 'center', face: of(c, k.labels?.nf, 'pair'), maxLines: 1 });
    v.y = Math.round(y + D / 2 - v.h / 2);
    an(ringBg, E('fade', 700 + i * 250, 400));
    an(ring, E('pop', 800 + i * 250, 600));
    an(v, E('fade', 900 + i * 250, 400));
    const lx = vertical ? x + D + 4 * u : x, lw = vertical ? g.w - D - 4 * u : D;
    const lt = T(c, s.l, { x: lx, y: vertical ? y + D / 2 - 3 * u : y + D + 2.4 * u, w: lw, size: by(g, 3, 3.4, 3.8) * u, name: `Figure label ${i + 1}`, color: pal.ink, align: vertical ? 'left' : 'center', face: { ...c.fp.body, weight: 600 }, maxLines: 3 });
    if (vertical) lt.y = Math.round(y + D / 2 - lt.h / 2);
    an(lt, E('fade', 1000 + i * 250, 400));
  });
  const ty = vertical ? top + stats.length * (D + gapV) + 1 * u : top + D + 14 * u;
  an(tx(c, k.sub, { x: g.M, y: Math.min(ty, g.bot - 10 * u), w: g.w, size: 3 * u, name: 'Thank you', color: pal.muted, align: vertical ? 'left' : 'center', maxLines: 3 }), E('fade', 1900, 500));
  sign(c, g, k.handle, { delay: 2300, align: vertical ? 'left' : 'center' });
  fin(c, k, 7500);
}

/* ---------------- memorial ---------------- */

/** Arch tribute: soft arch portrait frame, name in serif, years, a short line and service details. */
export function o5Tribute(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  c.bg(lin(180, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker ?? 'In loving memory', { x: g.M, y: g.top, w: g.w, size: by(g, 4.6, 5, 5.6) * u, name: 'Kicker', color: push(pal.accent, pal.bg, 3), align: 'center', face: of(c, k.labels?.sf, 'allura'), maxLines: 1 });
  an(kk, E('fade', 0, 1000));
  const aw = by(g, 36, 46, 62) * u, ah = aw * 1.25;
  const ax = g.cx - aw / 2, ay = g.top + by(g, 8, 9, 10) * u;
  an(c.path(ax - 1.4 * u, ay - 1.4 * u, aw + 2.8 * u, ah + 2.8 * u, `M0 ${ah + 2.8 * u}V${(aw + 2.8 * u) / 2}A${(aw + 2.8 * u) / 2} ${(aw + 2.8 * u) / 2} 0 0 1 ${aw + 2.8 * u} ${(aw + 2.8 * u) / 2}V${ah + 2.8 * u}Z`, withAlpha(pal.accent, 0.35), 'Arch border'), E('fade', 300, 1000));
  an(frame(c, ax, ay, aw, ah, 'arch', 'none', { name: 'Portrait frame' }), E('fade', 400, 1000));
  const nm = T(c, k.name, { x: g.M, y: ay + ah + 4 * u, w: g.w, size: by(g, 6, 6.6, 7.4) * u, name: 'Name', color: pal.ink, align: 'center', face: of(c, k.labels?.hf, 'garamond'), maxLines: 2 });
  an(nm, E('fade', 1100, 1000));
  const yr = tx(c, k.date, { x: g.M, y: nm.y + nm.h + 1 * u, w: g.w, size: 2.8 * u, name: 'Years', color: pal.muted, align: 'center', role: 'label', maxLines: 1 });
  an(yr, E('fade', 1400, 900));
  const ln = tx(c, k.quote, { x: g.M + 4 * u, y: (yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u, w: g.w - 8 * u, size: by(g, 3.2, 3.4, 3.8) * u, name: 'Tribute line', color: pal.ink, align: 'center', face: of(c, k.labels?.qf, 'garIt'), maxLines: 3, maxH: g.bot - 8 * u - ((yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u) });
  an(ln, E('fade', 1700, 900));
  const det = [k.time, k.place].filter(Boolean).join('  ·  ');
  an(tx(c, det, { x: g.M, y: g.bot - 4 * u, w: g.w, size: 2.5 * u, name: 'Service details', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2100, 800));
  fin(c, k, 8000);
}

/** Wreath portrait: round frame inside an olive wreath; name, years and a quiet line. */
export function o5Wreath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  c.bg(pal.bg);
  const D = by(g, 50, 58, 70) * u, wx = g.cx - D / 2, wy = g.top + by(g, 2, 4, 8) * u;
  const leafCol = pal.dark ? mix(pal.accent2, '#ffffff', 0.15) : mix('#5b7f4a', pal.accent2, 0.25);
  an(c.path(wx + D * 0.05, wy + D * 0.05, D * 0.9, D * 0.9, arcBand(D * 0.9, 0.35 * u, 196, 344) + arcBand(D * 0.9, 0.35 * u, 16, 164), withAlpha(leafCol, 0.8), 'Wreath stems'), E('fade', 150, 1200));
  an(c.path(wx, wy, D, D, sprigArc(D, D * 0.45, 198, 342, 13, D * 0.1) + sprigArc(D, D * 0.45, 18, 162, 13, D * 0.1), leafCol, 'Wreath'), E('fade', 200, 1200));
  const pd = D * 0.66;
  an(frame(c, g.cx - pd / 2, wy + (D - pd) / 2, pd, pd, 'circle', 'none', { name: 'Portrait frame', stroke: { c: withAlpha(pal.accent, 0.4), w: 0.6 * u } }), E('fade', 500, 1000));
  const kk = tx(c, k.kicker ?? 'Forever in our hearts', { x: g.M, y: wy + D + 3 * u, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 1000, 900));
  const nm = T(c, k.name, { x: g.M, y: (kk ? kk.y + kk.h : wy + D) + 2 * u, w: g.w, size: by(g, 6.4, 7, 8) * u, name: 'Name', color: pal.ink, align: 'center', face: of(c, k.labels?.hf, 'cinzel'), maxLines: 2 });
  an(nm, E('fade', 1300, 1000));
  const yr = tx(c, k.date, { x: g.M, y: nm.y + nm.h + 1.2 * u, w: g.w, size: 2.9 * u, name: 'Years', color: pal.muted, align: 'center', maxLines: 1 });
  an(yr, E('fade', 1600, 800));
  an(tx(c, k.quote, { x: g.M + 6 * u, y: (yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u, w: g.w - 12 * u, size: by(g, 3, 3.3, 3.8) * u, name: 'Quiet line', color: pal.ink, align: 'center', face: of(c, k.labels?.qf, 'garIt'), maxLines: 3, maxH: g.bot - 2 * u - ((yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u) }), E('fade', 1900, 800));
  fin(c, k, 8000);
}

/** Remembrance ribbon: a looped awareness ribbon, day name, short message and walk details. */
export function o5Ribbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const rcol = k.labels?.ribbon ?? pal.accent;
  const story = g.story, tall = g.tall;
  const rw = by(g, 34, 40, 54) * u, rh = rw * 1.5;
  const rx = story || tall ? g.cx - rw / 2 : g.M, ry = g.top + 2 * u;
  // ribbon: two crossing tails and a loop
  const loopD = (w: number, h: number) => `M${w * 0.5} ${h * 0.48}C${w * 0.08} ${h * 0.3} ${w * 0.1} 0 ${w * 0.5} 0C${w * 0.9} 0 ${w * 0.92} ${h * 0.3} ${w * 0.5} ${h * 0.48}ZM${w * 0.5} ${h * 0.38}C${w * 0.78} ${h * 0.24} ${w * 0.74} ${h * 0.08} ${w * 0.5} ${h * 0.08}C${w * 0.26} ${h * 0.08} ${w * 0.22} ${h * 0.24} ${w * 0.5} ${h * 0.38}Z`;
  const tailL = (w: number, h: number) => poly([[w * 0.56, h * 0.44], [w * 0.68, h * 0.52], [w * 0.22, h], [w * 0.06, h * 0.9]]);
  const tailR = (w: number, h: number) => poly([[w * 0.44, h * 0.44], [w * 0.32, h * 0.52], [w * 0.78, h], [w * 0.94, h * 0.9]]);
  const p: Obj[] = [];
  p.push(c.path(rx, ry, rw, rh, tailR(rw, rh), mix(rcol, '#000000', 0.2), 'Ribbon tail back'));
  p.push(c.path(rx, ry, rw, rh, loopD(rw, rh), rcol, 'Ribbon loop'));
  p.push(c.path(rx, ry, rw, rh, tailL(rw, rh), rcol, 'Ribbon tail front'));
  an(group(c, p, 'Ribbon'), E('fade', 200, 1000), loop('breathe', 4000));
  const tx0 = story || tall ? g.M : rx + rw + 5 * u, tw = story || tall ? g.w : W - g.M - tx0;
  const ty0 = story || tall ? ry + rh + 5 * u : g.top + 4 * u;
  const align = story || tall ? 'center' : 'left';
  const kk = tx(c, k.kicker, { x: tx0, y: ty0, w: tw, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align, role: 'label', maxLines: 2 });
  an(kk, E('fade', 800, 800));
  const hb = heads(c, k.head, { x: tx0, w: tw, y0: (kk ? kk.y + kk.h : ty0) + 2 * u, y1: g.bot - 12 * u, face: of(c, k.labels?.hf, 'dm'), size: by(g, 6.6, 7, 8), sub: k.sub, delay: 1000, maxLines: 4, align, enter: 'fade' });
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ·  ');
  an(tx(c, det, { x: story || tall ? g.M : g.M, y: Math.max(hb.bottom + 3 * u, g.bot - 9 * u), w: g.w, size: 2.8 * u, name: 'Details', color: pal.ink, align: story || tall ? 'center' : 'left', face: { ...c.fp.body, weight: 700 }, maxLines: 2 }), E('fade', 1800, 800));
  sign(c, g, k.handle, { delay: 2200, align: story || tall ? 'center' : 'left' });
  fin(c, k, 8000);
}

/** Dove at dawn: soft sky gradient, horizon lines, a dove in flight, name and message. */
export function o5Dove(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  const sky1 = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.3), sky2 = pal.dark ? mix(pal.bg, pal.accent, 0.3) : mix(pal.accent2, pal.bg, 0.5);
  c.bg(lin(180, sky1, sky2));
  const hy = H * by(g, 0.5, 0.48, 0.46);
  an(c.ellipse(g.cx - 18 * u, hy - 14 * u, 36 * u, 36 * u, withAlpha('#ffffff', pal.dark ? 0.12 : 0.55), 'Dawn sun'), E('fade', 0, 1200), loop('breathe', 5000));
  for (let i = 0; i < 4; i++) an(c.rect(g.M + i * 6 * u, hy + i * 3 * u, g.w - i * 12 * u, 0.3 * u, withAlpha(pal.ink, 0.18 - i * 0.03), `Horizon line ${i + 1}`), E('fade', 300 + i * 150, 800));
  const dw = by(g, 36, 40, 50) * u, dh = dw * 0.6;
  an(c.path(g.cx - dw / 2, hy - dh - 10 * u, dw, dh, doveD(dw, dh), pal.dark ? '#ffffff' : '#ffffff', 'Dove', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } }), E('pan-right', 600, 1400), loop('hop', 3200));
  const ink = rd(sky2, pal.ink);
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: rd(sky1, pal.muted), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 200, 800));
  const nm = T(c, k.name ?? k.head, { x: g.M, y: hy + 14 * u, w: g.w, size: by(g, 6.6, 7.2, 8.2) * u, name: 'Name', color: ink, align: 'center', face: of(c, k.labels?.hf, 'garamond'), maxLines: 2 });
  an(nm, E('fade', 1200, 1000));
  const yr = tx(c, k.date, { x: g.M, y: nm.y + nm.h + 1 * u, w: g.w, size: 2.8 * u, name: 'Years', color: ink, align: 'center', role: 'label', maxLines: 1 });
  an(yr, E('fade', 1500, 800));
  an(tx(c, k.sub, { x: g.M + 4 * u, y: (yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u, w: g.w - 8 * u, size: by(g, 3.2, 3.4, 3.8) * u, name: 'Message', color: ink, align: 'center', face: of(c, k.labels?.qf, 'garIt'), maxLines: 3, maxH: g.bot - 6 * u - ((yr ? yr.y + yr.h : nm.y + nm.h) + 3 * u) }), E('fade', 1800, 800));
  an(tx(c, [k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: g.bot - 3.6 * u, w: g.w, size: 2.5 * u, name: 'Service details', color: ink, align: 'center', maxLines: 1 }), E('fade', 2100, 800));
  fin(c, k, 8000);
}

/** Service notice: double rule border, leaf ornament, name, years and service rows (viewing, service, reception). */
export function o5Notice(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  c.bg(pal.bg);
  const bx = 4 * u, byy = g.story ? g.top - 3 * u : 4 * u, bw = W - 8 * u, bh = (g.story ? g.bot + 3 * u : H - 4 * u) - byy;
  an(c.path(bx, byy, bw, bh, frameD(bw, bh, 0.5 * u, 0), withAlpha(pal.accent, 0.7), 'Outer rule'), E('fade', 0, 1000));
  an(c.path(bx + 1.6 * u, byy + 1.6 * u, bw - 3.2 * u, bh - 3.2 * u, frameD(bw - 3.2 * u, bh - 3.2 * u, 0.2 * u, 0), withAlpha(pal.accent, 0.5), 'Inner rule'), E('fade', 100, 1000));
  const L = 5 * u;
  const orn = c.path(g.cx - L, byy + 6 * u, L * 0.9, L * 1.6, leafD(L * 0.9, L * 1.6), withAlpha(pal.accent, 0.75), 'Leaf left', { rot: -35 });
  const orn2 = c.path(g.cx + L * 0.1, byy + 6 * u, L * 0.9, L * 1.6, leafD(L * 0.9, L * 1.6), withAlpha(pal.accent, 0.75), 'Leaf right', { rot: 35 });
  an([orn, orn2], E('fade', 300, 1000));
  const kk = tx(c, k.kicker ?? 'Celebration of life', { x: g.M, y: byy + 15 * u, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 500, 900));
  const nm = T(c, k.name, { x: g.M, y: byy + 20 * u, w: g.w, size: by(g, 7, 7.6, 8.4) * u, name: 'Name', color: pal.ink, align: 'center', face: of(c, k.labels?.hf, 'cinzel'), maxLines: 2 });
  an(nm, E('fade', 800, 1000));
  const yr = tx(c, k.date, { x: g.M, y: nm.y + nm.h + 1.2 * u, w: g.w, size: 2.9 * u, name: 'Years', color: pal.muted, align: 'center', maxLines: 1 });
  an(yr, E('fade', 1100, 800));
  const sub = tx(c, k.sub, { x: g.M + 4 * u, y: (yr ? yr.y + yr.h : nm.y + nm.h) + 2.6 * u, w: g.w - 8 * u, size: by(g, 2.9, 3.1, 3.4) * u, name: 'Invitation line', color: pal.ink, align: 'center', face: of(c, k.labels?.qf, 'garIt'), maxLines: 3 });
  an(sub, E('fade', 1300, 800));
  const list = (k.items ?? []).slice(0, g.story ? 4 : 3);
  const y0 = (sub ? sub.y + sub.h : nm.y + nm.h) + by(g, 4, 6, 8) * u;
  const y1 = byy + bh - (k.note ? 10 * u : 5 * u);
  const rh = Math.min(by(g, 10, 13, 16) * u, (y1 - y0) / Math.max(1, list.length));
  list.forEach((s, i) => {
    const [what, when, where] = s.split('|');
    const y = y0 + i * rh;
    const a = T(c, what ?? '', { x: g.M, y, w: g.w, size: 2.5 * u, role: 'label', name: `Event ${i + 1}`, color: push(pal.accent, pal.bg), align: 'center', maxLines: 1 });
    const b = T(c, [when, where].filter(Boolean).join(', '), { x: g.M, y: a.y + a.h + 0.6 * u, w: g.w, size: by(g, 2.8, 3, 3.3) * u, name: `Event details ${i + 1}`, color: pal.ink, align: 'center', maxLines: 2 });
    an([a, b], E('fade', 1600 + i * 250, 800));
  });
  an(tx(c, k.note, { x: g.M + 4 * u, y: byy + bh - 8 * u, w: g.w - 8 * u, size: 2.4 * u, name: 'Note', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 2300, 800));
  void circ;
  fin(c, k, 8000);
}
