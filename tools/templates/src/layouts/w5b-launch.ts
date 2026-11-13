/**
 * W5-B animated posts: product launch + announcement (1:1 and 4:5).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, ONE, done, tall, box, lab, on, T, col, cta, foot, F, hface, mix, alpha, seal, ringD, dashRing, dots, sparkles, frame, grad, radial,
  rrect, pp, parts, rays, megaphone, soundArcs, laurel, envBack, blob, slashes, plusField, waveTop,
} from './w5b-kit.ts';

/* ============================== LAUNCH ============================== */

/** Product in a circle with orbit rings and satellites, "new" sticker, headline + CTA below. */
export function b5LaunchOrbit(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.36, 0.8));
  const cx = W / 2, cy = t ? H * 0.34 : H * 0.33;
  const D = (t ? 40 : 28) * u;
  an(c.path(0, 0, W, H * 0.7, sparkles(W, H * 0.7, r, 12, 1.2 * u, 2.8 * u), pal.accent2, 'Sparkles', { opacity: 0.7 }), E('fade', 800), LP('breathe', 3200));
  const R1 = D + (t ? 18 : 14) * u, R2 = D + (t ? 34 : 26) * u;
  an(c.path(cx - R2 / 2, cy - R2 / 2, R2, R2, dashRing(R2, 0.4 * u, 64, 0.4), pal.deco, 'Outer orbit'), E('fade', 100), LP('spin', 30000));
  an(c.path(cx - R1 / 2, cy - R1 / 2, R1, R1, ringD(R1, 0.35 * u), pal.accent, 'Inner orbit', { opacity: 0.6 }), E('pop', 200));
  // satellites on the orbit rings (spin together as one layer each)
  const sat1 = c.path(cx - R1 / 2, cy - R1 / 2, R1, R1, `M${R1 / 2 - 1.6 * u} ${-1.6 * u + 1.6 * u}a${1.6 * u} ${1.6 * u} 0 1 0 ${3.2 * u} 0a${1.6 * u} ${1.6 * u} 0 1 0 ${-3.2 * u} 0Z`, pal.accent, 'Satellite 1');
  an(sat1, E('pop', 900), LP('spin', 9000));
  const sat2 = c.path(cx - R2 / 2, cy - R2 / 2, R2, R2, `M${R2 - 2.2 * u} ${R2 / 2}a${1.1 * u} ${1.1 * u} 0 1 0 ${2.2 * u} 0a${1.1 * u} ${1.1 * u} 0 1 0 ${-2.2 * u} 0Z`, pal.accent2, 'Satellite 2');
  an(sat2, E('pop', 1000), LP('spin', 16000));
  const p = frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', lab(k, 'photo') || undefined, { name: 'Photo frame' });
  an(p, E('pop', 300, 700));
  const sd = 15 * u;
  const st = c.path(cx + D * 0.28, cy - D * 0.56, sd, sd, seal(sd, 14, 0.84), pal.accent, 'New sticker', { rot: 12 });
  const stt = T(c, lab(k, 'sticker', 'NEW'), cx + D * 0.28 + sd * 0.1, 0, sd * 0.8, 3.4 * u, pal.onAccent, { name: 'Sticker text', role: 'label', align: 'center', lines: 1, extra: { rot: 12 } });
  stt.y = cy - D * 0.56 + sd / 2 - stt.h / 2;
  an([st, stt], E('stomp', 1100), LP('wobble', 2400));
  const res = col(c, M, w, cy + R2 / 2 + 3 * u, H - M - (k.cta ? 8 : 3) * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 9 : 7.6) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
    { s: k.sub, size: 3.3 * u, color: pal.muted, name: 'Subheading', lines: 2, align: 'center', gap: 1.2 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 1200));
  an(res.o.Headline, E('rise', 1350));
  an(res.o.Subheading, E('fade', 1650));
  an(cta(c, k.cta, cx, H - M - 6 * u, 3 * u, pal.accent, pal.onAccent, 'center'), E('pop', 1900));
  done(c, 7000);
}

/** Curtain panels slide in, centre card rises: "Introducing" kicker, product name, three feature chips. */
export function b5LaunchReveal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  c.bg(pal.bg);
  an(c.rect(0, 0, W / 2, H, pal.accent, 'Left panel'), E('pan', 0, 800));
  an(c.rect(W / 2, 0, W / 2, H, pal.dark ? pal.bg2 : mix(pal.accent, '#000000', 0.25), 'Right panel'), E('pan-right', 0, 800));
  an(c.path(W * 0.06, H * 0.05, W * 0.3, W * 0.3, dots(W * 0.3, W * 0.3, 7, 7, 0.4 * u), alpha(pal.onAccent, 0.35), 'Dots'), E('fade', 700));
  const cw = W - 16 * u, ch = t ? H * 0.68 : H * 0.7, cx = 8 * u, cy = (H - ch) / 2;
  const card = c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 3 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1.5 * u, blur: 5 * u } });
  an(card, E('rise', 500, 700));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2), mut = on(pal.muted, pal.surface);
  const chips = parts(lab(k, 'chips'));
  const res = col(c, cx + 7 * u, cw - 14 * u, cy + 6 * u, cy + ch - 6 * u, [
    { s: k.kicker, size: 3.4 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 13 : 11) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1.4 },
    { s: k.sub, size: 3.4 * u, color: mut, name: 'Subheading', lines: 3, align: 'center', gap: 1.6 },
    chips.length > 0 && ((kk: number) => {
      const out: Obj[] = [];
      const avail = cw - 12 * u;
      let list = chips.slice();
      let sz = 2.6 * u * Math.max(kk, 0.9);
      let made: Obj[][] = [];
      let wid = 0;
      for (let guard = 0; guard < 12; guard++) {
        made = list.map((s, i) => cta(c, s, 0, 0, sz, pal.bg2, on(pal.ink, pal.bg2), 'left', { name: `Chip ${i + 1}` }));
        wid = made.reduce((a, m) => a + (m[0]?.w ?? 0), 0) + (made.length - 1) * 1.6 * u;
        if (wid <= avail) break;
        for (const m of made) for (const o of m) c.drop(o);
        if (sz > c.minFont * 1.02) sz = Math.max(c.minFont, sz * 0.92); else list = list.slice(0, -1);
      }
      let x = W / 2 - wid / 2;
      made.forEach((m) => { const dx = x - m[0]!.x; for (const o of m) o.x += dx; x += m[0]!.w + 1.6 * u; out.push(...m); });
      return out;
    }),
    (kk: number) => cta(c, k.cta, W / 2, 0, 3.2 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'center'),
    { s: [k.brand, k.handle].filter(Boolean).join('  ·  '), size: 2.5 * u, color: mut, role: 'label', name: 'Brand', lines: 1, align: 'center' },
  ], { align: 'center', gap: 3 });
  an(res.o.Kicker, E('typewriter', 900, 800));
  an(res.o.Headline, E('wipe', 1200, 800));
  an(res.o.Subheading, E('fade', 1600));
  chips.forEach((_, i) => an(res.all.filter((o) => o.name?.startsWith(`Chip ${i + 1}`)), E('pop', 1800 + i * 150)));
  an(res.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 2400), LP('pulse', 1800));
  an(res.o.Brand, E('fade', 2500));
  done(c, 7500);
}

/** Spec sheet: grid background, product photo panel, icon spec rows, headline. */
export function b5LaunchSpec(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  // grid
  let g = '';
  const step = 6 * u;
  for (let x = step; x < W; x += step) g += pp([[x, 0], [x + 1, 0], [x + 1, H], [x, H]]);
  for (let y = step; y < H; y += step) g += pp([[0, y], [W, y], [W, y + 1], [0, y + 1]]);
  an(c.path(0, 0, W, H, g, pal.deco, 'Grid', { opacity: 0.8 }), E('fade', 0, 600));
  const head = col(c, M, w, M, M + (t ? 26 : 22) * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), face: F.mono(700), name: 'Kicker', lines: 1, upper: true },
    { s: k.head, size: (t ? 9 : 8) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('typewriter', 100, 700));
  an(head.o.Headline, E('rise', 400));
  const y0 = head.bottom + 4 * u;
  const pw = t ? w : w * 0.48, phh = t ? H * 0.34 : H - y0 - M - 8 * u;
  const p = frame(c, M, y0, pw, phh, 'rounded', lab(k, 'photo') || undefined, { name: 'Photo frame' });
  an(p, E('rise', 600, 800));
  const items = (k.items ?? []).slice(0, 4);
  const icons = k.icons ?? [];
  const vals = parts(lab(k, 'vals'));
  const sx = t ? M : M + pw + 5 * u, sw = t ? w : w - pw - 5 * u;
  const sy0 = t ? y0 + phh + 4 * u : y0, sy1 = H - M - 8 * u;
  const cols = t ? 2 : 1;
  const rows = Math.ceil(items.length / cols);
  const rh = (sy1 - sy0) / rows;
  const cw = (sw - (cols - 1) * 3 * u) / cols;
  items.forEach((it, i) => {
    const cx = sx + (i % cols) * (cw + 3 * u), cy = sy0 + Math.floor(i / cols) * rh;
    const bxh = rh - 2.4 * u;
    const bx = c.rect(cx, cy, cw, bxh, pal.surface, `Spec ${i + 1} box`, { radius: 1.6 * u, stroke: { c: pal.deco, w: 2 } });
    const ic = c.icon(icons[i] ?? 'lucide:check', cx + 2.4 * u, cy + bxh / 2 - 3 * u, 6 * u, on(pal.accent, pal.surface, 3), `Spec ${i + 1} icon`);
    const vt = T(c, vals[i] ?? '', cx + 10.5 * u, 0, cw - 12.5 * u, 4.4 * u, on(pal.ink, pal.surface), { name: `Spec ${i + 1} value`, face: hface(c, k), lines: 1 });
    const lt = T(c, it, cx + 10.5 * u, 0, cw - 12.5 * u, 2.5 * u, on(pal.muted, pal.surface), { name: `Spec ${i + 1}`, lines: 2 });
    const hh = vt.h + 0.4 * u + lt.h;
    vt.y = cy + bxh / 2 - hh / 2; lt.y = vt.y + vt.h + 0.4 * u;
    an([bx, ic, vt, lt], E('rise', 1000 + i * 180, 600));
  });
  an(cta(c, k.cta, M, H - M - 6 * u, 2.9 * u, pal.ink, pal.bg, 'left'), E('pop', 1900));
  const bl = k.brand ?? k.handle;
  if (bl) an(T(c, bl, W / 2, H - M - 4.4 * u, W / 2 - M, 2.6 * u, pal.muted, { name: 'Brand', role: 'label', align: 'right', lines: 1 }), E('fade', 2000));
  done(c, 7500);
}

/** Launch date poster: giant day numeral, month + weekday, product circle overlapping, pre-order CTA. */
export function b5LaunchCount(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  an(c.path(0, 0, W, H, slashes(W, H, 40, 0.06), alpha(oa, 0.08), 'Texture'), E('fade', 0));
  const top = col(c, M, w, M, M + 12 * u, [
    { s: k.kicker, size: 3.4 * u, color: oa, role: 'label', name: 'Kicker', lines: 1 },
  ], { anchor: 'top' });
  an(top.o.Kicker, E('typewriter', 100, 700));
  const day = lab(k, 'day', '12');
  const dsz = (t ? 62 : 52) * u;
  const dn = T(c, day, M - 1.5 * u, 0, w * 0.6, dsz, oa, { name: 'Day', face: F.black(), lines: 1, lineH: 0.9 });
  dn.y = M + 8 * u;
  an(dn, E('stomp', 300, 600));
  const mx = M + w * 0.62;
  const mo = col(c, mx, W - M - mx, dn.y + 4 * u, dn.y + dn.h - 2 * u, [
    { s: lab(k, 'month', 'June'), size: 7 * u, color: oa, face: hface(c, k), name: 'Month', lines: 1, align: 'right' },
    { s: lab(k, 'weekday'), size: 3 * u, color: oa, role: 'label', name: 'Weekday', lines: 1, align: 'right', gap: 1 },
  ], { anchor: 'top', align: 'right' });
  an(mo.o.Month, E('pan-right', 600));
  an(mo.o.Weekday, E('fade', 800));
  const D = (t ? 36 : 30) * u;
  const px = W - M - D, py = dn.y + dn.h - D * 0.35;
  an(c.ellipse(px - 1.2 * u, py - 1.2 * u, D + 2.4 * u, D + 2.4 * u, oa, 'Photo ring'), E('pop', 900));
  an(frame(c, px, py, D, D, 'circle', lab(k, 'photo') || undefined, { name: 'Photo frame' }), E('pop', 1000), LP('breathe', 4200));
  const res = col(c, M, w - D - 4 * u, dn.y + dn.h + 2 * u, H - M - 8 * u, [
    { s: k.head, size: (t ? 8 : 7) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 3 },
    { s: k.sub, size: 3.2 * u, color: oa, name: 'Subheading', lines: 3, gap: 1.2 },
  ], { anchor: 'top' });
  an(res.o.Headline, E('rise', 1200));
  an(res.o.Subheading, E('fade', 1500));
  const bg2 = pal.dark ? pal.ink : pal.ink;
  an(cta(c, k.cta, M, H - M - 6.4 * u, 3.1 * u, bg2, on(pal.accent, bg2, 4.6), 'left'), E('pop', 1800), LP('pulse', 1700));
  const bl = k.brand ?? k.handle;
  if (bl) an(T(c, bl, W / 2, H - M - 4.6 * u, W / 2 - M, 2.6 * u, oa, { name: 'Brand', role: 'label', align: 'right', lines: 1 }), E('fade', 1900));
  done(c, 7000);
}

/** Neon glow: dark stage, glowing concentric rings, slow rays, flickering product name, outline CTA. */
export function b5LaunchGlow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  const bg = pal.dark ? pal.bg : mix(pal.accent, '#0b0b12', 0.86);
  c.bg(radial(mix(bg, pal.accent, 0.18), bg, 0.5, 0.42, 0.75));
  const glow = pal.dark ? pal.accent : mix(pal.accent, '#ffffff', 0.35);
  const cx = W / 2, cy = t ? H * 0.42 : H * 0.41;
  const S = W * 1.3;
  an(c.path(cx - S / 2, cy - S / 2, S, S, rays(S, 24, 0.35), alpha(glow, 0.07), 'Rays'), E('fade', 0, 900), LP('spin', 40000));
  [62, 48, 34].forEach((d, i) => {
    const D = d * u;
    an(c.path(cx - D / 2, cy - D / 2, D, D, ringD(D, (0.5 + i * 0.25) * u), alpha(glow, 0.22 + i * 0.12), `Glow ring ${i + 1}`), E('pop', 200 + i * 180, 600), i === 2 ? LP('breathe', 2800) : undefined);
  });
  const res = col(c, M, w, cy - 22 * u, cy + 22 * u, [
    { s: k.head, size: (t ? 11 : 9.6) * u, color: '#ffffff', face: hface(c, k, F.orbit(900)), name: 'Headline', lines: 2, align: 'center', gap: 1, extra: { glow: { c: glow, blur: 2.4 * u } } },
  ], { align: 'center' });
  an(res.o.Headline, E('neon', 900, 900), LP('neon', 3200));
  if (k.kicker) an(T(c, k.kicker, M, cy - 31 * u - 6 * u, w, 3.2 * u, on(glow, bg, 4.6), { name: 'Kicker', role: 'label', align: 'center', lines: 1 }), E('fade', 700));
  const low = col(c, M, w, cy + 33 * u, H - M * 0.45, [
    { s: k.sub, size: 3.4 * u, color: on('#d8d8e8', bg), name: 'Subheading', lines: 2, align: 'center' },
    (kk: number) => cta(c, k.cta, cx, 0, 3.1 * u * Math.max(kk, 0.85), glow, glow, 'center', { outline: true }),
    { s: [k.date, k.brand].filter(Boolean).join('  ·  '), size: 2.6 * u, color: on('#c8c8d8', bg), role: 'label', name: 'Brand', lines: 1, align: 'center', gap: 3 },
  ], { align: 'center', gap: 2.4 });
  an(low.o.Subheading, E('fade', 1500));
  an(low.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1800), LP('neon', 4000));
  an(low.o.Brand, E('fade', 2000));
  // outline CTA text colour must read on the dark stage
  for (const o of low.all) if (o.type === 'text' && o.name === 'Button text') o.fill = { t: 'solid', c: on(glow, bg, 4.6) };
  done(c, 7000);
}

/* ============================== ANNOUNCEMENT ============================== */

/** Megaphone with pulsing sound arcs on a blob, big headline, sub, handle. */
export function b5AnnMegaphone(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  const bw = W * 0.86, bh = (t ? 0.46 : 0.5) * H;
  an(c.path(W - bw * 0.92, -bh * 0.18, bw, bh, blob(bw, bh, r, 8, 0.16), pal.bg2, 'Blob'), E('pop', 0, 800), LP('breathe', 5000));
  const mw = (t ? 40 : 34) * u, mh = mw * 0.7;
  const mx = M, my = t ? H * 0.1 : H * 0.08;
  an(c.path(mx, my, mw, mh, megaphone(mw, mh), pal.accent, 'Megaphone', { rot: -14 }), E('tumble', 200, 800), LP('wobble', 2600));
  an(c.path(mx + mw * 1.02, my - mh * 0.15, mw * 0.55, mh * 1.1, soundArcs(mw * 0.55, mh * 1.1, 1.1 * u, 3), pal.accent2, 'Sound arcs', { rot: -14 }), E('fade', 700), LP('pulse', 1100));
  const res = col(c, M, w, my + mh + 8 * u, H - M - 5 * u, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 12 : 10) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1, mark: on(pal.accent, pal.bg, 3) },
    { s: k.sub, size: 3.5 * u, color: pal.muted, name: 'Subheading', lines: 3, gap: 1.6 },
  ], { anchor: 'middle' });
  an(res.o.Kicker, E('fade', 900));
  an(res.o.Headline, E('rise', 1050));
  an(res.o.Subheading, E('fade', 1400));
  an(foot(c, k, H - M - 2.8 * u, M, W - M, 2.6 * u, pal.muted), E('fade', 1700));
  done(c, 7000);
}

/** News ticker band on top, stamp label, heavy condensed headline, date line, brand band below. */
export function b5AnnBreaking(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  const bh = 8 * u;
  an(c.rect(0, M * 0.6, W, bh, pal.ink, 'Ticker band'), E('pan', 0, 700));
  const tick = Array.from({ length: 4 }, () => lab(k, 'ticker', 'UPDATE')).join('   /   ');
  const tt = T(c, tick, M, 0, w, 3.2 * u, on(pal.bg, pal.ink), { name: 'Ticker text', role: 'label', lines: 1 });
  tt.y = M * 0.6 + (bh - tt.h) / 2;
  an(tt, E('pan', 200, 900));
  an(c.path(W - M - 18 * u, M * 0.6 + bh + 4 * u, 18 * u, 12 * u, slashes(18 * u, 12 * u, 6, 0.4), pal.accent, 'Stripes'), E('wipe', 500));
  const [lb, lbt] = cta(c, lab(k, 'label', 'Announcement'), M, M * 0.6 + bh + 5 * u, 3 * u, pal.accent, pal.onAccent, 'left', { radius: 0.6 * u, name: 'Label' }) as [Obj, Obj];
  an([lb!, lbt!], E('stomp', 600));
  const y0 = M * 0.6 + bh + 16 * u;
  const res = col(c, M, w, y0, H - M - 14 * u, [
    { s: k.head, size: (t ? 17 : 13) * u, color: pal.ink, face: hface(c, k, F.anton()), name: 'Headline', lines: 4, upper: true },
    (kk: number) => [c.rect(M, 0, w * 0.3 * kk, Math.max(3, 0.6 * u), pal.accent, 'Rule')],
    { s: k.sub, size: 3.6 * u, color: pal.muted, name: 'Subheading', lines: 4, gap: 2 },
    { s: k.date, size: 3 * u, color: pal.ink, face: F.mono(700), name: 'Date', lines: 1, gap: 1.6 },
  ], { anchor: t ? 'middle' : 'top', gap: 2.4 });
  an(res.o.Headline, E('rise', 800, 800));
  an(res.o.Rule, E('wipe', 1200));
  an(res.o.Subheading, E('fade', 1400));
  an(res.o.Date, E('typewriter', 1600, 700));
  const fy = H - M - 6 * u;
  an(c.rect(M, fy - 2 * u, w, 2, pal.deco, 'Footer rule'), E('wipe', 1800));
  an(foot(c, k, fy, M, W - M, 2.7 * u, pal.muted), E('fade', 1900));
  done(c, 7000);
}

/** Milestone: number in a laurel wreath, confetti, kicker + thanks line. */
export function b5AnnMilestone(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(grad(180, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H * 0.6, plusField(W, H * 0.6, r, 22, 2.2 * u), pal.accent2, 'Confetti', { opacity: 0.8 }), E('pop', 1100, 600), LP('breathe', 3400));
  const cx = W / 2, cy = t ? H * 0.36 : H * 0.38;
  const LW = (t ? 30 : 26) * u, LH = LW * 1.6;
  an(c.path(cx - LW * 1.25, cy - LH / 2, LW, LH, laurel(LW, LH, false, 7), pal.accent, 'Laurel left'), E('pan', 300, 800));
  an(c.path(cx + LW * 0.25, cy - LH / 2, LW, LH, laurel(LW, LH, true, 7), pal.accent, 'Laurel right'), E('pan-right', 300, 800));
  const top = col(c, M, w, M, cy - LH / 2 - 1 * u, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
  ], { anchor: 'bottom', align: 'center' });
  an(top.o.Kicker, E('fade', 100));
  const num = T(c, k.head2 ?? '10K', cx - LW * 0.75, 0, LW * 1.5, (t ? 22 : 20) * u, pal.ink, { name: 'Number', face: hface(c, k, F.black()), align: 'center', lines: 1, maxH: LH * 0.5 });
  num.y = cy - num.h / 2 - 2 * u;
  an(num, E('pop', 600, 700), ONE('pulse', 900));
  const unit = T(c, lab(k, 'unit', 'followers'), cx - LW * 0.75, num.y + num.h, LW * 1.5, 3.4 * u, pal.muted, { name: 'Unit', role: 'label', align: 'center', lines: 1 });
  an(unit, E('fade', 900));
  const res = col(c, M, w, cy + LH / 2 + 4 * u, H - M - 5 * u, [
    { s: k.head, size: (t ? 8 : 7) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center' },
    { s: k.sub, size: 3.4 * u, color: pal.muted, name: 'Subheading', lines: 3, align: 'center', gap: 1.2 },
  ], { align: 'center', anchor: 'top' });
  an(res.o.Headline, E('rise', 1200));
  an(res.o.Subheading, E('fade', 1500));
  an(foot(c, k, H - M - 2.8 * u, M, W - M, 2.6 * u, pal.muted, { center: true }), E('fade', 1700));
  done(c, 7000);
}

/** We're moving / new hours: street-map texture, dropping pin, address card. */
export function b5AnnMove(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg2);
  // streets
  const sw = 2.2 * u;
  let d = '';
  [0.18, 0.46, 0.8].forEach((f) => { d += pp([[0, H * f], [W, H * f - H * 0.06], [W, H * f - H * 0.06 + sw], [0, H * f + sw]]); });
  [0.22, 0.6, 0.88].forEach((f) => { d += pp([[W * f, 0], [W * f + W * 0.05, H], [W * f + W * 0.05 + sw, H], [W * f + sw, 0]]); });
  an(c.path(0, 0, W, H, d, pal.surface, 'Streets', { opacity: 0.9 }), E('fade', 0, 600));
  an(c.path(W * 0.62, H * 0.04, W * 0.34, H * 0.22, blob(W * 0.34, H * 0.22, c.r, 7, 0.2), pal.deco, 'Park'), E('fade', 200));
  const pinS = (t ? 22 : 18) * u;
  const px = W * 0.66, py = t ? H * 0.1 : H * 0.07;
  an(c.ellipse(px + pinS * 0.25, py + pinS * 1.02, pinS * 0.5, pinS * 0.14, alpha('#000000', 0.18), 'Pin shadow'), E('fade', 700));
  an(c.icon('lucide:map-pin', px, py, pinS, pal.accent, 'Map pin'), E('drop', 500, 700), LP('hop', 2200));
  const cw = t ? w : w * 0.9, cx = M;
  const cy0 = t ? H * 0.34 : H * 0.3;
  const card = c.rect(cx, cy0, cw, H - cy0 - M, pal.surface, 'Card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.18), x: 0, y: 1 * u, blur: 4 * u } });
  an(card, E('rise', 200, 700));
  const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface), acc = on(pal.accent, pal.surface, 3.2);
  const res = col(c, cx + 6 * u, cw - 12 * u, cy0 + 6 * u, H - M - 6 * u, [
    { s: k.kicker, size: 3.2 * u, color: acc, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 10 : 8.6) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: 3.3 * u, color: mut, name: 'Subheading', lines: 3, gap: 1.4 },
    (kk: number) => [c.rect(cx + 6 * u, 0, cw - 12 * u, 2, pal.deco, 'Divider')],
    { s: k.place, size: 3.6 * u * 1, color: ink, face: hface(c, k), name: 'Address', lines: 2, gap: 2 },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, color: mut, role: 'label', name: 'Date', lines: 2, gap: 1 },
  ], { anchor: 'middle', gap: 2.2 });
  an(res.o.Kicker, E('fade', 700));
  an(res.o.Headline, E('rise', 850));
  an(res.o.Subheading, E('fade', 1150));
  an(res.o.Divider, E('wipe', 1300));
  an(res.o.Address, E('rise', 1450));
  an(res.o.Date, E('fade', 1650));
  const bl = k.handle ?? k.brand;
  if (bl) an(T(c, bl, M, M * 0.6, W * 0.5, 2.6 * u, on(pal.muted, pal.bg2), { name: 'Brand', role: 'label', lines: 1 }), E('fade', 1800));
  done(c, 7000);
}

/** Letter rising out of an envelope: headline on the card, details under the envelope. */
export function b5AnnCard(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  an(c.path(0, 0, W, H, sparkles(W, H, r, 16, 1.4 * u, 3.2 * u), alpha(pal.onAccent, 0.35), 'Sparkles'), E('fade', 1200), LP('breathe', 3000));
  const ew = W * (t ? 0.78 : 0.72), eh = ew * 0.56, ex = (W - ew) / 2, ey = t ? H * 0.5 : H * 0.42;
  const envCol = pal.dark ? pal.bg2 : mix(pal.accent, '#000000', 0.25);
  an(c.rect(ex, ey, ew, eh, envCol, 'Envelope back', { radius: 1.2 * u }), E('rise', 0, 700));
  const cw = ew * 0.88, ch = (t ? 0.46 : 0.42) * H, cx = (W - cw) / 2, cy = ey + eh * 0.5 - ch;
  const card = c.rect(cx, cy, cw, ch + eh * 0.2, pal.surface, 'Letter card', { radius: 1.2 * u });
  an(card, E('rise', 400, 800));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2);
  const res = col(c, cx + 5 * u, cw - 10 * u, cy + 5 * u, ey + eh * 0.22, [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 9 : 8) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 3, align: 'center', gap: 1.2 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 900));
  an(res.o.Headline, E('rise', 1050));
  const front = c.path(ex, ey + eh * 0.12, ew, eh * 0.88, envBack(ew, eh * 0.88), mix(envCol, '#ffffff', 0.12), 'Envelope front');
  an(front, E('rise', 0, 700));
  const sd = 9 * u;
  an(c.path(W / 2 - sd / 2, ey + eh * 0.48 - sd / 2, sd, sd, seal(sd, 16, 0.86), pal.accent2, 'Seal'), E('pop', 1300), LP('pulse', 2200));
  const low = col(c, M, w, ey + eh + 3 * u, H - M * 0.6, [
    { s: k.sub, size: 3.3 * u, color: pal.onAccent, name: 'Subheading', lines: 2, align: 'center' },
    { s: [k.brand, k.handle].filter(Boolean).join('  ·  '), size: 2.6 * u, color: pal.onAccent, role: 'label', name: 'Brand', lines: 1, align: 'center', gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
  an(low.o.Subheading, E('fade', 1600));
  an(low.o.Brand, E('fade', 1800));
  done(c, 7000);
}

void ONE; void rrect; void waveTop;
