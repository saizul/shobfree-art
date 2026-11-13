/** W5-C animated posts: beauty + fashion (1:1 and 4:5). Original drawings: dropper bottle, swatches, routine columns, arch glow, clothes rail, cover, hang tag, lookbook grid. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, rr, circ, circH, poly, twinkle, swoosh, scrim,
  pf, group, line, frame, kick, foot, heads, cta, badgeIcon, inkOn, dropD, type Pt,
} from './w5c-kit.ts';

const inkS = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.5 ? c.pal.ink : inkOn(c, bg));

/* ================= beauty ================= */

/** Dropper bottle with falling droplets; serif headline, price chip. */
export function p5Serum(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(170, pal.bg, pal.bg2));
  const aw = W * 0.46, ax = W - g.M - aw + 2 * u, ah = H * 0.74, ay = H - ah;
  an(c.path(ax, ay, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, mix(pal.bg2, pal.accent, 0.22), 'Arch'), E('rise', 0, 800));
  const bw = 20 * u, bh = 28 * u, bx = ax + aw / 2 - bw / 2, by = H * 0.52;
  const glass = k.labels?.glass ?? mix(pal.accent, '#7c2d12', 0.25);
  const p: Obj[] = [];
  p.push(c.rect(bx + bw * 0.3, by - 15 * u, bw * 0.4, 9 * u, '#2b2420', 'Dropper bulb', { radius: 3.5 * u }));
  p.push(c.rect(bx + bw * 0.22, by - 7 * u, bw * 0.56, 7.5 * u, lin(90, '#d9c3a0', '#f3e6cc', '#c9ad80'), 'Dropper collar', { radius: 0.8 * u }));
  p.push(c.rect(bx, by, bw, bh, lin(90, mix(glass, '#000000', 0.25), mix(glass, '#ffffff', 0.25), mix(glass, '#000000', 0.15)), 'Bottle', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.5 * u, blur: 4 * u } }));
  p.push(c.rect(bx + 2 * u, by + bh * 0.34, bw - 4 * u, bh * 0.4, withAlpha('#fffaf3', 0.92), 'Bottle label', { radius: 0.8 * u }));
  p.push(T(c, k.brand ?? 'Velour', { x: bx + 2.5 * u, y: by + bh * 0.38, w: bw - 5 * u, size: 2.6 * u, name: 'Label brand', color: '#2b2420', face: F('cinzel', 700, { lineH: 1.1, ls: 0.08 }), align: 'center', maxLines: 1 }));
  p.push(T(c, k.labels?.lab ?? 'serum', { x: bx + 2.5 * u, y: by + bh * 0.52, w: bw - 5 * u, size: 2.3 * u, name: 'Label type', color: '#5b4a3c', face: F('cormorant-garamond', 500, { italic: true, lineH: 1.1 }), align: 'center', maxLines: 1 }));
  p.push(c.rect(bx + 2 * u, by + 2 * u, 1.6 * u, bh - 4 * u, withAlpha('#ffffff', 0.35), 'Glass shine', { radius: 0.8 * u }));
  an(group(c, p, 'Serum bottle'), E('rise', 400, 900), loop('hop', 4000));
  for (let i = 0; i < 3; i++) an(c.path(bx + bw / 2 - 1.6 * u + (i - 1) * 7 * u, by - 26 * u + i * 4 * u, 3.2 * u, 4.6 * u, dropD(3.2 * u, 4.6 * u), withAlpha(mix(glass, '#ffffff', 0.35), 0.9), `Droplet ${i + 1}`), E('drop', 1300 + i * 250, 600), loop('hop', 1400 + i * 200));
  for (let i = 0; i < 3; i++) { const s = (3 + i) * u; an(c.path(ax + [4 * u, aw - 10 * u, aw * 0.15][i]!, ay + [aw * 0.4, aw * 0.7, ah * 0.86][i]!, s, s, twinkle(s), '#ffffff', `Sparkle ${i + 1}`), E('pop', 1800 + i * 200), loop('breathe', 2200 + i * 300)); }
  const tw = ax - g.M - 3 * u;
  kick(c, k.kicker, g.M, g.M, tw, pal.accent, { delay: 200 });
  const hb = heads(c, k.head, { x: g.M, w: tw, y0: g.M + 5 * u, y1: H - g.M - 18 * u, face: hf(c, k.labels?.hf, 'bodoniIt'), sub: k.sub, size: 8.5, delay: 400 });
  let y = hb.bottom + 4 * u;
  if (k.price) { const t = an(T(c, k.price, { x: g.M, y, w: tw, size: 5.5 * u, name: 'Price', color: pal.accent, face: hf(c, k.labels?.pf, 'play'), maxLines: 1 }), E('pop', 2100)); y = t.y + t.h + 2 * u; }
  cta(c, k.cta, g.M, Math.min(y, H - g.M - 11 * u), { delay: 2400 });
  foot(c, k.handle, { w: tw, delay: 2700 });
  timing(c, 7000);
  done(c);
}

/** Five colour swatches wipe across one by one with shade names. */
export function p5Swatch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.3 : 0.26), face: hf(c, k.labels?.hf, 'dmIt'), size: 8.5, delay: 200, maxLines: 2 });
  const shades = (k.labels?.shades ?? '#b5323c,#d9665b,#c2416e,#8c2a3c,#e39a86').split(',');
  const names = k.items ?? [];
  const y0 = hb.bottom + 5 * u, y1 = H - g.M - 8 * u, step = (y1 - y0) / shades.length;
  const sw = g.w * 0.62, sh = Math.min(step * 0.82, 11 * u);
  shades.forEach((col, i) => {
    const y = y0 + i * step;
    an(c.path(g.M, y, sw, sh, swoosh(sw, sh), col, `Swatch ${i + 1}`), E('wipe', 700 + i * 260, 700));
    if (names[i]) {
      const [nm, code] = names[i]!.split('|');
      const t = an(T(c, nm, { x: g.M + sw + 3 * u, y: y + sh * 0.1, w: g.w - sw - 3 * u, size: 3.2 * u, name: `Shade ${i + 1}`, color: pal.ink, face: hf(c, k.labels?.nf, 'garIt'), maxLines: 1 }), E('fade', 900 + i * 260));
      if (code) an(T(c, code, { x: g.M + sw + 3 * u, y: t.y + t.h, w: g.w - sw - 3 * u, size: 2.3 * u, role: 'label', name: `Shade code ${i + 1}`, color: pal.muted, maxLines: 1 }), E('fade', 1000 + i * 260));
    }
  });
  foot(c, k.handle, { delay: 2800 });
  timing(c, 7000);
  done(c);
}

/** AM / PM routine columns with numbered steps. */
export function p5Routine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { align: 'center', delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.28 : 0.25), face: hf(c, k.labels?.hf, 'playIt'), align: 'center', size: 8, delay: 200, maxLines: 2 });
  const am = (k.items ?? []).slice(0, 4), pm = (k.labels?.pm ?? '').split('|').filter(Boolean).slice(0, 4);
  const cw = (g.w - 3 * u) / 2, cy = hb.bottom + 4 * u, ch = H - g.M - 6 * u - cy;
  [[am, 'AM', 'lucide:sun', pal.surface], [pm, 'PM', 'lucide:moon', mix(pal.ink, pal.accent, 0.2)]].forEach(([list, lab, ic, bg], col) => {
    const x = g.M + col * (cw + 3 * u);
    const b = bg as string;
    const ink = inkS(c, b);
    const pc: Obj[] = [c.rect(x, cy, cw, ch, b, `${lab} card`, { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.8 * u, blur: 3 * u } })];
    pc.push(...badgeIcon(c, ic as string, x + 3 * u, cy + 3 * u, 8 * u, pal.accent, pal.onAccent, `${lab} icon`));
    pc.push(T(c, lab as string, { x: x + 12.5 * u, y: cy + 4.2 * u, w: cw - 15 * u, size: 4.5 * u, name: `${lab} title`, color: ink, face: hf(c, k.labels?.tf, 'play'), maxLines: 1 }));
    an(group(c, pc, `${lab} column`), E('rise', 600 + col * 300, 700));
    const L = list as string[];
    const rowH = Math.min(11 * u, (ch - 15 * u) / Math.max(1, L.length));
    L.forEach((s, i) => {
      const y = cy + 14 * u + i * rowH;
      const n = c.ellipse(x + 3 * u, y, 5 * u, 5 * u, col ? withAlpha(pal.accent2, 0.9) : pal.accent2, `${lab} step dot ${i + 1}`);
      const nt = T(c, String(i + 1), { x: x + 3 * u, y: y + 0.9 * u, w: 5 * u, size: 2.6 * u, name: `${lab} step no ${i + 1}`, color: inkOn(c, pal.accent2), face: { ...c.fp.body, weight: 700 }, align: 'center', maxLines: 1 });
      const st = T(c, s, { x: x + 10 * u, y: y + 0.6 * u, w: cw - 12 * u, size: 2.8 * u, name: `${lab} step ${i + 1}`, color: ink, maxLines: 2 });
      an([n, nt, st], E('fade', 1300 + col * 300 + i * 220, 500));
    });
  });
  foot(c, k.handle, { align: 'center', delay: 3100, y: H - g.M - 3.5 * u });
  timing(c, 8000);
  done(c);
}

/** Arch photo with twinkling sparkles; italic headline, price and CTA. */
export function p5Glow(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(rad(0.25, 0.4, 0.9, mix(pal.bg, '#ffffff', pal.dark ? 0.05 : 0.5), pal.bg2));
  const fw = W * 0.44, fh = H - 2 * g.M - 4 * u, fx = g.M, fy = g.M + 2 * u;
  an(c.path(fx - 2 * u, fy - 2 * u, fw + 4 * u, fh + 4 * u, `M0 ${fh + 4 * u}V${(fw + 4 * u) / 2}A${(fw + 4 * u) / 2} ${(fw + 4 * u) / 2} 0 0 1 ${fw + 4 * u} ${(fw + 4 * u) / 2}V${fh + 4 * u}Z`, { t: 'none' }, 'Arch outline', { stroke: { c: pal.accent, w: 0.35 * u } }), E('fade', 0, 700));
  an(frame(c, fx, fy, fw, fh, 'arch', k.labels?.photo ?? 'beauty', { name: 'Arch photo' }), E('rise', 200, 900));
  for (let i = 0; i < 5; i++) { const s = (2.5 + r() * 3) * u; an(c.path(fx + r() * fw, fy + fh * (0.1 + r() * 0.8), s, s, twinkle(s), i % 2 ? pal.accent2 : '#ffffff', `Sparkle ${i + 1}`), E('pop', 1100 + i * 160), loop('breathe', 1800 + i * 260)); }
  const tx = fx + fw + 6 * u, tw = W - g.M - tx;
  kick(c, k.kicker, tx, g.M + 4 * u, tw, pal.accent, { delay: 500 });
  const hb = heads(c, k.head, { x: tx, w: tw, y0: g.M + 10 * u, y1: H - g.M - 22 * u, face: hf(c, k.labels?.hf, 'playIt'), sub: k.sub, size: 9, delay: 700, anchor: 'middle' });
  let y = hb.bottom + 4 * u;
  if (k.price) {
    const t = an(T(c, k.price, { x: tx, y, w: tw, size: 5 * u, name: 'Price', color: pal.ink, face: hf(c, k.labels?.pf, 'play'), maxLines: 1 }), E('pop', 2000));
    if (k.old) { c.hug(t); an(T(c, k.old, { x: t.x + t.w + 2 * u, y: t.y + t.h - 4 * u, w: 20 * u, size: 2.8 * u, name: 'Old price', color: pal.muted, maxLines: 1, extra: { strike: true } }), E('fade', 2200)); }
    y = t.y + t.h + 2.5 * u;
  }
  cta(c, k.cta, tx, Math.min(y, H - g.M - 11 * u), { delay: 2500 });
  foot(c, k.handle, { x: tx, w: tw, delay: 2800 });
  timing(c, 7000);
  done(c);
}

/* ================= fashion ================= */
const GARMENT: Record<string, (w: number, h: number) => string> = {
  tee: (w, h) => poly(([[0.3, 0], [0.4, 0.05], [0.6, 0.05], [0.7, 0], [1, 0.2], [0.88, 0.38], [0.78, 0.32], [0.78, 1], [0.22, 1], [0.22, 0.32], [0.12, 0.38], [0, 0.2]] as Pt[]).map(([x, y]) => [x * w, y * h] as Pt)),
  dress: (w, h) => poly(([[0.36, 0], [0.44, 0.05], [0.56, 0.05], [0.64, 0], [0.68, 0.3], [0.6, 0.42], [0.96, 1], [0.04, 1], [0.4, 0.42], [0.32, 0.3]] as Pt[]).map(([x, y]) => [x * w, y * h] as Pt)),
  coat: (w, h) => poly(([[0.32, 0], [0.5, 0.14], [0.68, 0], [1, 0.12], [0.98, 0.62], [0.86, 0.62], [0.86, 1], [0.14, 1], [0.14, 0.62], [0.02, 0.62], [0, 0.12]] as Pt[]).map(([x, y]) => [x * w, y * h] as Pt)),
  skirt: (w, h) => rr(w * 0.22, 0, w * 0.56, h * 0.1, h * 0.02) + poly(([[0.22, 0.1], [0.78, 0.1], [0.98, 1], [0.02, 1]] as Pt[]).map(([x, y]) => [x * w, y * h] as Pt)),
  shirt: (w, h) => poly(([[0.34, 0], [0.5, 0.1], [0.66, 0], [1, 0.16], [0.94, 0.62], [0.82, 0.6], [0.8, 1], [0.2, 1], [0.18, 0.6], [0.06, 0.62], [0, 0.16]] as Pt[]).map(([x, y]) => [x * w, y * h] as Pt)),
};

/** Clothes rail: garments on hangers drop in and sway; big headline + CTA below. */
export function p5Rail(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  an(c.rect(0, H * (g.tall ? 0.58 : 0.6), W, H, pal.bg2, 'Floor band'), E('fade', 0, 600));
  const ry = g.M + 4 * u;
  an(c.rect(g.M - 2 * u, ry, g.w + 4 * u, 1 * u, mix(pal.ink, pal.bg, 0.3), 'Rail', { radius: 0.5 * u }), E('wipe', 0, 700));
  const kinds = (k.labels?.kinds ?? 'coat,dress,tee,skirt').split(',');
  const tints = (k.labels?.tints ?? `${pal.accent},${pal.accent2},${mix(pal.accent, pal.ink, 0.4)},${mix(pal.accent2, pal.bg, 0.3)}`).split(',');
  const n = kinds.length, slot = g.w / n, gw = slot * 0.8, gh = H * (g.tall ? 0.42 : 0.38);
  kinds.forEach((kind, i) => {
    const cx = g.M + slot * (i + 0.5), hy = ry + 0.5 * u;
    const p: Obj[] = [line(c, cx - 1.6 * u, hy - 1 * u, 3.2 * u, 4.5 * u, `M${1.6 * u} ${4.5 * u}V${1.8 * u}Q${1.6 * u} 0 ${3.2 * u} ${0.6 * u}`, mix(pal.ink, pal.bg, 0.3), 0.45 * u, `Hook ${i + 1}`)];
    p.push(line(c, cx - gw * 0.42, hy + 3.5 * u, gw * 0.84, 4 * u, `M0 ${4 * u}L${gw * 0.42} 0L${gw * 0.84} ${4 * u}Z`, mix(pal.ink, pal.bg, 0.3), 0.45 * u, `Hanger ${i + 1}`));
    const col = tints[i % tints.length]!;
    p.push(c.path(cx - gw / 2, hy + 6.5 * u, gw, gh, (GARMENT[kind] ?? GARMENT.tee!)(gw, gh), lin(180, mix(col, '#ffffff', 0.12), mix(col, '#000000', 0.12)), `Garment ${i + 1}`, { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2.5 * u } }));
    an(group(c, p, `Hanging ${kind} ${i + 1}`), E('drop', 300 + i * 250, 700, 'back-out'), loop('wobble', 2800 + i * 300));
  });
  const ty = ry + 6.5 * u + gh + 5 * u;
  kick(c, k.kicker, g.M, ty, g.w, pal.accent, { delay: 1500 });
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.7, y0: ty + 4.5 * u, y1: H - g.M - 2 * u, face: hf(c, k.labels?.hf, 'bodoni'), sub: k.sub, size: 8, delay: 1700, maxLines: 2 });
  cta(c, k.cta, W - g.M, Math.max(ty + 5 * u, hb.bottom - 6 * u), { anchor: 'right', delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Magazine cover: full-bleed photo, masthead wipes in, cover lines stagger. */
export function p5Cover(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 6);
  c.bg(pal.bg2);
  const ph = frame(c, 0, 0, W, H, 'rect', k.labels?.photo ?? 'fashion', { name: 'Cover photo' });
  an(ph, E('fade', 0, 900));
  an(scrim(c, H * 0.34, H, 0.88), E('fade', 300, 700));
  an(c.rect(0, 0, W, H * 0.34, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0.72) }, { o: 0.6, c: withAlpha('#000000', 0.5) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Top scrim'), E('fade', 300, 700));
  const mast = an(T(c, k.brand ?? 'MODE', { x: g.M, y: g.M - 2 * u, w: g.w, size: 20 * u, name: 'Masthead', color: '#ffffff', face: hf(c, k.labels?.mf, 'bodoni'), align: 'center', maxLines: 1, extra: { letterSp: 0.06 } }), E('wipe', 400, 900));
  an(T(c, k.labels?.issue ?? 'Issue 07  |  Autumn 2026', { x: g.M, y: mast.y + mast.h + 1.5 * u, w: g.w, size: 2.3 * u, role: 'label', name: 'Issue line', color: '#ffffff', align: 'center', maxLines: 1, extra: { bgBox: { c: '#141414', pad: 0.8 * u, radius: 0.4 * u } } }), E('fade', 1100));
  const items = (k.items ?? []).slice(0, 3);
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.8, y0: H * 0.56, y1: H - g.M - items.length * 6 * u - 4 * u, face: hf(c, k.labels?.hf, 'bodoniIt'), color: '#ffffff', size: 9, delay: 1300, anchor: 'bottom', maxLines: 3 });
  let y = hb.bottom + 2.5 * u;
  items.forEach((it, i) => {
    an(c.rect(g.M, y + 1.2 * u, 3 * u, 0.4 * u, pal.accent2, `Line mark ${i + 1}`), E('wipe', 1900 + i * 250, 400));
    const t = an(T(c, it, { x: g.M + 4.5 * u, y, w: g.w * 0.8, size: 2.8 * u, name: `Cover line ${i + 1}`, color: '#ffffff', face: { ...c.fp.body, weight: 700 }, maxLines: 1 }), E('pan', 1900 + i * 250, 600));
    y = t.y + t.h + 2 * u;
  });
  if (k.price) an(c.path(W - g.M - 16 * u, H * 0.4, 16 * u, 16 * u, circ(8 * u, 8 * u, 8 * u), pal.accent, 'Price disc'), E('pop', 2400), loop('pulse', 2000));
  if (k.price) { const t = T(c, k.price, { x: W - g.M - 15 * u, y: 0, w: 14 * u, size: 3.4 * u, name: 'Price', color: pal.onAccent, face: { ...c.fp.body, weight: 800 }, align: 'center', maxLines: 2 }); t.y = Math.round(H * 0.4 + 8 * u - t.h / 2); an(t, E('pop', 2500)); }
  timing(c, 7000);
  done(c);
}

/** Big swinging hang tag with the offer; size chips pop below. */
export function p5Tag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(160, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, `M0 ${H * 0.2}Q${W * 0.5} ${H * 0.05} ${W} ${H * 0.25}`, { t: 'none' }, 'String curve', { stroke: { c: withAlpha(pal.ink, 0.25), w: 0.3 * u, dash: [1.2 * u, 0.9 * u] } }), E('wipe', 0, 700));
  const tw = g.w * 0.6, th = Math.min(H * 0.6, 64 * u), tx = W / 2 - tw / 2, ty = g.tall ? Math.round((H - th - 16 * u) / 2) : g.M + 5 * u, pt = tw * 0.22;
  const tagCol = k.labels?.tag ?? pal.surface;
  const ink = inkS(c, tagCol);
  const p: Obj[] = [line(c, W / 2 - 0.2 * u, Math.max(0, ty - 9 * u), 0.4 * u, pt * 0.7 + 9 * u, `M${0.2 * u} 0V${pt * 0.7 + 9 * u}`, mix(pal.ink, pal.bg, 0.35), 0.4 * u, 'Tag string')];
  const vtag = poly([[0, pt], [pt * 0.9, 0], [tw - pt * 0.9, 0], [tw, pt], [tw, th], [0, th]]) + circH(tw / 2, pt * 0.72, 1.6 * u);
  p.push(c.path(tx, ty, tw, th, vtag, tagCol, 'Hang tag', { shadow: { c: withAlpha('#000000', 0.18), x: 1 * u, y: 1 * u, blur: 4 * u } }));
  p.push(c.ellipse(tx + tw / 2 - 2.6 * u, ty + pt * 0.72 - 2.6 * u, 5.2 * u, 5.2 * u, { t: 'none' }, 'Eyelet', { stroke: { c: mix(tagCol, '#000000', 0.25), w: 0.5 * u } }));
  const acc = contrast(pal.accent, tagCol) >= 3 ? pal.accent : ink;
  const kt = k.kicker ? T(c, k.kicker, { x: tx + 5 * u, y: ty + pt + 4 * u, w: tw - 10 * u, size: 2.6 * u, role: 'label', name: 'Tag kicker', color: acc, align: 'center', maxLines: 1 }) : null;
  if (kt) p.push(kt);
  const ht = T(c, k.head, { x: tx + 5 * u, y: (kt ? kt.y + kt.h : ty + pt + 4 * u) + 2 * u, w: tw - 10 * u, size: 10 * u, name: 'Headline', color: ink, face: hf(c, k.labels?.hf, 'abril'), align: 'center', maxLines: 3, maxH: th - pt - 22 * u });
  p.push(ht);
  if (k.off) p.push(T(c, k.off, { x: tx + 5 * u, y: ht.y + ht.h + 2 * u, w: tw - 10 * u, size: 4 * u, name: 'Offer', color: acc, face: { ...c.fp.body, weight: 800 }, align: 'center', maxLines: 2 }));
  const tg = group(c, p, 'Tag');
  an(tg, E('drop', 200, 900, 'back-out'), loop('wobble', 3200));
  const sizes = (k.labels?.sizes ?? 'XS,S,M,L,XL').split(',');
  const sy = ty + th + 5 * u, cs = 8 * u, gap = 2 * u, tot = sizes.length * cs + (sizes.length - 1) * gap;
  sizes.forEach((s, i) => {
    const x = W / 2 - tot / 2 + i * (cs + gap);
    const d = c.ellipse(x, sy, cs, cs, i === 2 ? pal.accent : pal.surface, `Size disc ${i + 1}`, { stroke: { c: withAlpha(pal.ink, 0.2), w: 0.25 * u } });
    const t = T(c, s, { x, y: sy + cs * 0.27, w: cs, size: 2.8 * u, name: `Size ${i + 1}`, color: i === 2 ? pal.onAccent : inkS(c, pal.surface), face: { ...c.fp.body, weight: 700 }, align: 'center', maxLines: 1 });
    an([d, t], E('pop', 1500 + i * 150, 450));
  });
  foot(c, k.handle, { align: 'center', delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Lookbook grid: one tall + two stacked photos wipe in; title band below. */
export function p5Grid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 5);
  c.bg(pal.bg);
  const gap = 1.6 * u, gh = H * (g.tall ? 0.68 : 0.62), lw = g.w * 0.56, rw = g.w - lw - gap;
  const hints = (k.labels?.photos ?? 'fashion,shoes,fashion').split(',');
  an(frame(c, g.M, g.M, lw, gh, 'rect', hints[0], { name: 'Look 1' }), E('wipe', 100, 800));
  an(frame(c, g.M + lw + gap, g.M, rw, (gh - gap) / 2, 'rect', hints[1], { name: 'Look 2' }), E('wipe', 400, 800));
  an(frame(c, g.M + lw + gap, g.M + (gh + gap) / 2, rw, (gh - gap) / 2, 'rect', hints[2], { name: 'Look 3' }), E('wipe', 700, 800));
  ['01', '02', '03'].forEach((n, i) => {
    const x = i ? g.M + lw + gap + 2 * u : g.M + 2 * u, y = i === 2 ? g.M + (gh + gap) / 2 + 2 * u : g.M + 2 * u;
    const t = T(c, n, { x: x + 1.2 * u, y: y + 0.6 * u, w: 8 * u, size: 2.4 * u, role: 'label', name: `Look no ${i + 1}`, color: pal.onAccent, maxLines: 1 });
    c.hug(t);
    const b = c.rect(x, y, t.w + 2.4 * u, t.h + 1.2 * u, pal.accent, `Look tag ${i + 1}`, { radius: 0.6 * u });
    c.front(t);
    an([b, t], E('pop', 1200 + i * 150));
  });
  const by = g.M + gh + 4 * u;
  const big = an(T(c, k.head, { x: g.M, y: by, w: g.w * 0.62, size: 10 * u, name: 'Headline', color: pal.ink, face: hf(c, k.labels?.hf, 'bodoni'), maxLines: 2, maxH: H - by - g.M }), E('rise', 1500, 800));
  void big;
  const sx = g.M + g.w * 0.64, sw = g.w * 0.36;
  kick(c, k.kicker, sx, by + 1 * u, sw, pal.accent, { delay: 1800 });
  if (k.sub) an(T(c, k.sub, { x: sx, y: by + 5 * u, w: sw, size: 2.6 * u, name: 'Subheading', color: pal.muted, maxLines: 4, maxH: H - by - g.M - 10 * u }), E('fade', 2000));
  foot(c, k.handle, { x: sx, w: sw, delay: 2400 });
  timing(c, 7000);
  done(c);
}
