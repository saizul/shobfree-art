/** W5-C animated posts: technology + science (1:1 and 4:5). Original line art: terminal, circuit, notifications, pixels, laptop, atom, flask, sky, chart, helix. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, dots, twinkle, rr, circ, poly, curve,
  pf, group, line, pl, frame, kick, foot, heads, cta, badgeIcon, inkOn, flaskD, flaskLiquid, type Pt,
} from './w5c-kit.ts';

const light = (c: Ctx, col: string, bg: string, fb = '#7ee7a8') => (contrast(col, bg) >= 3.2 ? col : fb);

/** Code terminal: headline, then a window whose command types in and output lines appear; blinking cursor. */
export function p5Terminal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  const b0 = pal.dark ? pal.bg : '#0f1420', b1 = pal.dark ? pal.bg2 : '#1b2333';
  c.bg(lin(160, b0, b1));
  an(c.path(0, 0, W, H, dots(W, H, 18, Math.round((18 * H) / W), 0.16 * u), withAlpha('#ffffff', 0.08), 'Dot grid'), E('fade', 0, 600));
  const acc = light(c, pal.accent, b0);
  kick(c, k.kicker, g.M, g.M, g.w, acc, { delay: 0, face: F('space-mono', 700, { lineH: 1.2 }) });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 6 * u, y1: H * (g.tall ? 0.44 : 0.4), face: hf(c, k.labels?.hf, 'grotesk'), color: '#f5f7fb', sub: k.sub, subColor: '#b8c2d6', size: 8.5, delay: 200 });
  const wy = Math.max(hb.bottom + 4 * u, H * (g.tall ? 0.48 : 0.45)), wh = H - g.M - 7 * u - wy;
  const parts: Obj[] = [];
  parts.push(c.rect(g.M, wy, g.w, wh, '#0b0f17', 'Terminal window', { radius: 2 * u, stroke: { c: withAlpha('#ffffff', 0.16), w: 0.2 * u }, shadow: { c: withAlpha('#000000', 0.45), x: 0, y: 1.5 * u, blur: 5 * u } }));
  parts.push(c.path(g.M, wy, g.w, 6 * u, `M0 ${6 * u}V${2 * u}Q0 0 ${2 * u} 0H${g.w - 2 * u}Q${g.w} 0 ${g.w} ${2 * u}V${6 * u}Z`, '#1f2733', 'Title bar'));
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => parts.push(c.ellipse(g.M + 2.4 * u + i * 3.2 * u, wy + 2 * u, 2 * u, 2 * u, col, `Window dot ${i + 1}`)));
  parts.push(T(c, k.labels?.dir ?? '~/project', { x: g.M + 14 * u, y: wy + 1.4 * u, w: g.w - 28 * u, size: 2.3 * u, name: 'Window title', color: '#9aa4b5', face: F('space-mono', 400, { lineH: 1.2 }), align: 'center', maxLines: 1 }));
  an(group(c, parts, 'Terminal'), E('rise', 900, 700));
  const mono = F('space-mono', 700, { lineH: 1.25 });
  const accW = contrast(pal.accent, '#0b0f17') >= 4.6 ? pal.accent : '#7ee7a8';
  const cmd = an(T(c, `$ ${k.labels?.cmd ?? 'npm run launch'}`, { x: g.M + 3 * u, y: wy + 9 * u, w: g.w - 6 * u, size: 3.4 * u, name: 'Command', color: accW, face: mono, maxLines: 1 }), E('typewriter', 1600, 900));
  let y = cmd.y + cmd.h + 1.6 * u;
  const items = (k.items ?? []).slice(0, 4);
  const outF = F('space-mono', 400, { lineH: 1.25 });
  items.forEach((it, i) => {
    const t = an(T(c, `+ ${it}`, { x: g.M + 3 * u, y, w: g.w - 6 * u, size: 2.9 * u, name: `Output ${i + 1}`, color: i === items.length - 1 ? accW : '#d6deeb', face: outF, maxLines: 1 }), E('fade', 2500 + i * 250, 500));
    y = t.y + t.h + 0.8 * u;
  });
  an(c.rect(g.M + 3 * u, y + 0.4 * u, 1.6 * u, 3 * u, accW, 'Cursor'), E('fade', 3400, 300), loop('neon', 1100));
  foot(c, k.handle, { color: '#c3cad6', delay: 3300, y: H - g.M - 3 * u });
  timing(c, 8000);
  done(c);
}

/** Circuit traces wipe in towards a central chip; headline + sub + CTA below. */
export function p5Circuit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.dark ? rad(0.5, 0.35, 0.8, mix(pal.bg2, pal.accent, 0.12), pal.bg) : lin(180, pal.bg, pal.bg2));
  const S = 26 * u, cx = W / 2, cy = H * (g.tall ? 0.3 : 0.32), x0 = cx - S / 2, y0 = cy - S / 2;
  const tc = withAlpha(pal.accent, pal.dark ? 0.75 : 0.6);
  const traces: Pt[][] = [
    [[x0, cy - 6 * u], [x0 - 10 * u, cy - 6 * u], [x0 - 16 * u, cy - 14 * u], [0, cy - 14 * u]],
    [[x0, cy + 6 * u], [x0 - 18 * u, cy + 6 * u], [x0 - 24 * u, cy + 14 * u], [0, cy + 14 * u]],
    [[x0 + S, cy - 6 * u], [x0 + S + 14 * u, cy - 6 * u], [x0 + S + 20 * u, cy - 16 * u], [W, cy - 16 * u]],
    [[x0 + S, cy + 6 * u], [x0 + S + 8 * u, cy + 6 * u], [x0 + S + 16 * u, cy + 12 * u], [W, cy + 12 * u]],
    [[cx - 6 * u, y0], [cx - 6 * u, y0 - 6 * u], [cx - 14 * u, y0 - 12 * u], [cx - 14 * u, 0]],
    [[cx + 6 * u, y0], [cx + 6 * u, y0 - 8 * u], [cx + 16 * u, y0 - 14 * u], [cx + 16 * u, 0]],
  ];
  traces.forEach((t, i) => {
    an(line(c, 0, 0, W, H, pl(t), tc, 0.55 * u, `Trace ${i + 1}`), E('wipe', i * 120, 900));
    const e = t[1]!;
    an(c.ellipse(e[0] - 1.2 * u, e[1] - 1.2 * u, 2.4 * u, 2.4 * u, pal.accent2, `Node ${i + 1}`), E('pop', 700 + i * 90), i % 3 ? undefined : loop('pulse', 1400 + i * 100));
  });
  let pins = '';
  for (let i = 0; i < 5; i++) { const o = -10 * u + i * 5 * u; pins += rr(cx + o - 0.8 * u, y0 - 2.2 * u, 1.6 * u, 2.4 * u, 0.3 * u) + rr(cx + o - 0.8 * u, y0 + S - 0.2 * u, 1.6 * u, 2.4 * u, 0.3 * u) + rr(x0 - 2.2 * u, cy + o - 0.8 * u, 2.4 * u, 1.6 * u, 0.3 * u) + rr(x0 + S - 0.2 * u, cy + o - 0.8 * u, 2.4 * u, 1.6 * u, 0.3 * u); }
  const chipCol = pal.accent;
  const parts: Obj[] = [c.path(0, 0, W, H, pins, mix(pal.accent, pal.ink, 0.35), 'Chip pins'), c.rect(x0, y0, S, S, lin(135, mix(chipCol, '#ffffff', 0.15), mix(chipCol, '#000000', 0.15)), 'Chip', { radius: 2.5 * u, shadow: { c: withAlpha(pal.accent, 0.45), x: 0, y: 0, blur: 6 * u } }), c.rect(x0 + 2.5 * u, y0 + 2.5 * u, S - 5 * u, S - 5 * u, { t: 'none' }, 'Chip inner line', { radius: 1.5 * u, stroke: { c: withAlpha(inkOn(c, chipCol), 0.35), w: 0.3 * u } })];
  const lbl = T(c, k.labels?.chip ?? 'AI', { x: x0 + 3 * u, y: 0, w: S - 6 * u, size: 9 * u, name: 'Chip label', color: inkOn(c, chipCol), face: F('space-grotesk', 700, { lineH: 1.0 }), align: 'center', maxLines: 1, maxH: S * 0.5 });
  lbl.y = Math.round(cy - lbl.h / 2);
  parts.push(lbl);
  an(group(c, parts, 'Chip'), E('pop', 600, 600), loop('breathe', 3000));
  kick(c, k.kicker, g.M, cy + S / 2 + 9 * u, g.w, pal.accent, { align: 'center', delay: 1100 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: cy + S / 2 + 14 * u, y1: H - g.M - 11 * u, face: hf(c, k.labels?.hf, 'jakarta'), align: 'center', sub: k.sub, size: g.tall ? 8.5 : 7.5, delay: 1300 });
  cta(c, k.cta, W / 2, Math.min(hb.bottom + 3 * u, H - g.M - 6 * u), { anchor: 'center', delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Notification cards drop in one after another under a headline. */
export function p5Notify(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(200, pal.bg, mix(pal.bg2, pal.accent, 0.18)));
  an(c.ellipse(W * 0.55, -H * 0.15, W * 0.7, W * 0.7, withAlpha(pal.accent2, 0.25), 'Glow'), E('fade', 0, 900), loop('breathe', 4000));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const items = (k.items ?? []).slice(0, 3);
  const ch = 13 * u, gap = 2.6 * u, stackH = items.length * ch + (items.length - 1) * gap;
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H - g.M - stackH - 16 * u, face: hf(c, k.labels?.hf, 'jakarta'), sub: k.sub, size: 8.5, delay: 200 });
  let y = Math.max(hb.bottom + 5 * u, H - g.M - 11 * u - stackH);
  const card = pal.dark ? mix(pal.surface, '#ffffff', 0.08) : '#ffffff';
  const ink = contrast(pal.ink, card) >= 4.5 ? pal.ink : inkOn(c, card);
  const mut = contrast(pal.muted, card) >= 4.5 ? pal.muted : ink;
  const times = (k.labels?.times ?? 'now,2m,9m').split(',');
  items.forEach((it, i) => {
    const sx = g.M + i * 1.5 * u, sw = g.w - i * 3 * u;
    const p: Obj[] = [c.rect(sx, y, sw, ch, card, `Card ${i + 1}`, { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 1 * u, blur: 4 * u } })];
    p.push(...badgeIcon(c, k.icons?.[i] ?? 'lucide:bell', sx + 2.5 * u, y + 2.5 * u, ch - 5 * u, i % 2 ? pal.accent2 : pal.accent, i % 2 ? (pal.onAccent2 ?? inkOn(c, pal.accent2)) : pal.onAccent, `Card icon ${i + 1}`));
    const [title, body] = it.split('|');
    p.push(T(c, title, { x: sx + ch + 1 * u, y: y + 2.4 * u, w: sw - ch - 12 * u, size: 2.9 * u, name: `Card title ${i + 1}`, color: ink, face: { ...c.fp.body, weight: 700 }, maxLines: 1 }));
    if (body) p.push(T(c, body, { x: sx + ch + 1 * u, y: y + 6.8 * u, w: sw - ch - 4 * u, size: 2.4 * u, name: `Card text ${i + 1}`, color: mut, face: c.fp.body, maxLines: 1 }));
    p.push(T(c, times[i] ?? 'now', { x: sx + sw - 10 * u, y: y + 2.6 * u, w: 8 * u, size: 2.3 * u, name: `Card time ${i + 1}`, color: mut, face: c.fp.body, align: 'right', maxLines: 1 }));
    an(group(c, p, `Notification ${i + 1}`), E('drop', 1000 + i * 380, 650, 'back-out'));
    y += ch + gap;
  });
  foot(c, k.handle, { delay: 2600, align: 'center' });
  timing(c, 7000);
  done(c);
}

/** Pixel cluster pops row by row; mono headline, sub, CTA. */
export function p5Pixel(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(pal.bg);
  const cols = 9, rows = 7, s = 5.4 * u, gx = W - g.M - cols * s, gy = g.M;
  const mask = (k.labels?.mask ?? '000111000|001111100|011101110|111111111|011111110|001010100|010000010').split('|');
  for (let j = 0; j < rows; j++) {
    const cells: Obj[] = [];
    for (let i = 0; i < cols; i++) {
      if (mask[j]?.[i] !== '1') continue;
      const col = r() < 0.18 ? pal.accent2 : r() < 0.5 ? pal.accent : mix(pal.accent, pal.ink, 0.35);
      cells.push(c.rect(gx + i * s, gy + j * s, s - 0.5 * u, s - 0.5 * u, col, `Pixel ${j + 1}-${i + 1}`, { radius: 0.4 * u }));
    }
    if (cells.length) an(group(c, cells, `Pixel row ${j + 1}`), E('pop', j * 140, 450));
  }
  an(c.path(g.M, gy + rows * s + 3 * u, g.w, 1.2 * u, dots(g.w, 1.2 * u, 40, 1, 0.3 * u), withAlpha(pal.ink, 0.35), 'Dotted rule'), E('wipe', 900, 700));
  const mono = F('space-mono', 700, { lineH: 1.12 });
  kick(c, k.kicker, g.M, g.M + 1 * u, g.w - cols * s - 4 * u, pal.accent, { delay: 200, face: F('space-mono', 700, { lineH: 1.2 }) });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: gy + rows * s + 8 * u, y1: H - g.M - 12 * u, face: k.labels?.hf ? hf(c, k.labels.hf) : mono, sub: k.sub, size: 8, delay: 1100 });
  cta(c, k.cta, g.M, Math.min(hb.bottom + 3 * u, H - g.M - 6 * u), { delay: 2500 });
  foot(c, k.handle, { align: 'right', delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Laptop line drawing with a photo screen; headline above, feature chips below. */
export function p5Device(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { align: 'center', delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.36 : 0.32), face: hf(c, k.labels?.hf, 'jakarta'), align: 'center', size: 7.5, delay: 200, maxLines: 2 });
  const lw = g.w * 0.86, lx = W / 2 - lw / 2, sh = lw * 0.6, ly = hb.bottom + 5 * u;
  const ink = pal.dark ? mix(pal.ink, pal.bg, 0.2) : pal.ink;
  const lap: Obj[] = [c.rect(lx, ly, lw, sh, pal.dark ? '#0b0f17' : '#1c1917', 'Laptop lid', { radius: 2 * u })];
  lap.push(c.path(lx - lw * 0.08, ly + sh, lw * 1.16, 3.4 * u, `M0 0H${lw * 1.16}L${lw * 1.12} ${3.4 * u}H${lw * 0.04}Z`, mix(ink, pal.bg, 0.25), 'Laptop base'));
  lap.push(c.rect(W / 2 - 7 * u, ly + sh, 14 * u, 1.2 * u, mix(ink, pal.bg, 0.5), 'Trackpad notch', { radius: 0.6 * u }));
  an(group(c, lap, 'Laptop'), E('rise', 700, 700));
  an(frame(c, lx + 1.6 * u, ly + 1.6 * u, lw - 3.2 * u, sh - 3.2 * u, 'rect', k.labels?.photo ?? 'tech', { name: 'Screen photo' }), E('wipe', 1200, 800));
  const items = (k.items ?? []).slice(0, 3);
  const cy = ly + sh + 7 * u;
  let x = g.M;
  const chips: Obj[][] = [];
  items.forEach((it) => {
    const p = cta(c, it, x, cy, { bg: pal.surface, color: contrast(pal.ink, pal.surface) >= 4.5 ? pal.ink : inkOn(c, pal.surface), delay: 0, pulse: false, size: 2.5 * u })!;
    chips.push(p as Obj[]);
    x = (p[0] as Obj).x + (p[0] as Obj).w + 1.6 * u;
  });
  const tot = x - 1.6 * u - g.M, dx = (W - tot) / 2 - g.M;
  chips.forEach((p, i) => { for (const o of p) { o.x = Math.round((o.x + dx) * 100) / 100; o.anim = { enter: { type: 'pop', ms: 500, delayMs: 2100 + i * 220 } }; } });
  foot(c, k.handle, { align: 'center', delay: 2900 });
  timing(c, 7000);
  done(c);
}

/** Atom: three orbits spin around a pulsing nucleus; fact text on the other side. */
export function p5Atom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.dark ? rad(0.75, 0.3, 0.9, mix(pal.bg2, pal.accent, 0.18), pal.bg) : lin(160, pal.bg, pal.bg2));
  const D = 46 * u, ax = W - g.M - D + 4 * u, ay = g.M - 2 * u;
  [0, 60, -60].forEach((rot, i) => {
    const o = c.ellipse(ax, ay + D * 0.32, D, D * 0.36, { t: 'none' }, `Orbit ${i + 1}`, { stroke: { c: withAlpha(pal.accent, 0.8), w: 0.45 * u }, rot });
    const e = c.ellipse(ax + D - 1.8 * u, ay + D * 0.5 - 1.8 * u, 3.6 * u, 3.6 * u, i === 1 ? pal.accent2 : pal.accent, `Electron ${i + 1}`, { rot });
    an(group(c, [o, e], `Orbit group ${i + 1}`), E('fade', 200 + i * 200, 700), loop('spin', 7000 + i * 1600));
  });
  an(c.ellipse(ax + D / 2 - 5 * u, ay + D / 2 - 5 * u, 10 * u, 10 * u, rad(0.4, 0.35, 0.7, mix(pal.accent2, '#ffffff', 0.4), pal.accent2), 'Nucleus'), E('pop', 0, 600), loop('pulse', 1600));
  kick(c, k.kicker, g.M, g.M, W - D - 2 * g.M, pal.accent, { delay: 600 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: ay + D + 3 * u, y1: H - g.M - 9 * u, face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: g.tall ? 11 : 9.5, subSize: 3.6, delay: 900, anchor: 'middle' });
  if (k.note) an(T(c, k.note, { x: g.M, y: Math.min(hb.bottom + 3 * u, H - g.M - 8 * u), w: g.w * 0.8, size: 2.4 * u, role: 'label', name: 'Note', color: pal.muted, maxLines: 2 }), E('fade', 2300));
  foot(c, k.handle, { align: 'right', delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Flask with rising bubbles; "Did you know?" fact. */
export function p5Flask(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(pal.bg);
  an(c.rect(W * 0.58, 0, W * 0.42, H, pal.bg2, 'Side panel'), E('wipe', 0, 700));
  const fw = 30 * u, fh = 40 * u, fx = W * 0.79 - fw / 2, fy = H * 0.5 - fh / 2 + 4 * u;
  const liq = pal.accent;
  const parts: Obj[] = [c.path(fx, fy, fw, fh, flaskD(fw, fh), withAlpha('#ffffff', pal.dark ? 0.12 : 0.6), 'Flask glass', { stroke: { c: pal.ink, w: 0.5 * u, join: 'round' } })];
  parts.push(c.path(fx, fy, fw, fh, flaskLiquid(fw, fh, 0.6), lin(180, mix(liq, '#ffffff', 0.2), liq), 'Liquid'));
  parts.push(c.rect(fx + fw * 0.33, fy - 1 * u, fw * 0.34, 2 * u, pal.ink, 'Flask lip', { radius: 1 * u }));
  an(group(c, parts, 'Flask'), E('rise', 300, 800));
  for (let i = 0; i < 5; i++) {
    const s = (1.6 + r() * 2.4) * u;
    an(c.ellipse(fx + fw * (0.3 + r() * 0.4), fy + fh * (0.62 + r() * 0.25), s, s, withAlpha('#ffffff', 0.8), `Bubble ${i + 1}`, { stroke: { c: mix(liq, '#000000', 0.2), w: 0.25 * u } }), E('rise', 1000 + i * 180, 600), loop('hop', 1200 + i * 170));
  }
  for (let i = 0; i < 3; i++) an(c.ellipse(fx + fw * (0.38 + i * 0.1), fy - (6 + i * 5) * u, (2 + i) * u, (2 + i) * u, withAlpha(liq, 0.55), `Vapour ${i + 1}`), E('fade', 1500 + i * 200), loop('breathe', 2000 + i * 300));
  const tw = W * 0.58 - g.M - 4 * u;
  const kk = an(T(c, k.kicker ?? 'Did you know?', { x: g.M, y: g.M + 2 * u, w: tw, size: 6 * u, name: 'Kicker', color: pal.accent, face: hf(c, k.labels?.kf, 'caveat'), maxLines: 1 }), E('pop', 500));
  heads(c, k.head, { x: g.M, w: tw, y0: kk.y + kk.h + 3 * u, y1: H - g.M - 8 * u, face: hf(c, k.labels?.hf, 'jakarta'), sub: k.sub, size: g.tall ? 7.6 : 6.6, delay: 800, anchor: g.tall ? 'middle' : 'top' });
  foot(c, k.handle, { w: tw, delay: 2500 });
  timing(c, 7000);
  done(c);
}

/** Night sky: twinkling stars, a ringed planet, event details. */
export function p5Space(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  const top = '#070b1f', bot = mix('#1b1446', pal.accent, 0.2);
  c.bg(lin(180, top, bot));
  let field = '';
  for (let i = 0; i < 70; i++) field += circ(r() * W, r() * H, (0.12 + r() * 0.28) * u);
  an(c.path(0, 0, W, H, field, withAlpha('#ffffff', 0.7), 'Star field'), E('fade', 0, 900));
  for (let i = 0; i < 6; i++) { const s = (2 + r() * 2.5) * u; an(c.path(r() * (W - s), r() * H * 0.5, s, s, twinkle(s), '#fff6d5', `Twinkle ${i + 1}`), E('pop', 300 + i * 150), loop('breathe', 1800 + i * 350)); }
  const D = 34 * u, px = W - g.M - D, py = g.M + 4 * u;
  const pl1: Obj[] = [c.ellipse(px, py, D, D, rad(0.35, 0.3, 0.8, mix(pal.accent2, '#ffffff', 0.35), mix(pal.accent2, '#000000', 0.35)), 'Planet')];
  const RW = D * 1.7, RH = D * 0.42;
  pl1.push(c.path(px + D / 2 - RW / 2, py + D / 2 - RH / 2, RW, RH, `M0 ${RH / 2}A${RW / 2} ${RH / 2} 0 0 0 ${RW} ${RH / 2}A${RW / 2 - 2 * u} ${RH / 2 - 1.4 * u} 0 0 1 0 ${RH / 2}Z`, withAlpha(pal.accent, 0.9), 'Planet ring', { rot: -16 }));
  an(group(c, pl1, 'Ringed planet'), E('rise', 400, 900), loop('hop', 4200));
  const ink = '#f4f1ff', mut = '#c9c3ea', acc = light(c, pal.accent, top, '#ffd166');
  kick(c, k.kicker, g.M, g.M + 4 * u, W - D - 2 * g.M - 4 * u, acc, { delay: 700 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: py + D + 6 * u, y1: H - g.M - 16 * u, face: hf(c, k.labels?.hf, 'play'), color: ink, sub: k.sub, subColor: mut, size: 9, delay: 900 });
  const info = [k.date, k.time, k.place].filter(Boolean) as string[];
  let x = g.M;
  info.forEach((s, i) => {
    const t = an(T(c, s, { x, y: Math.min(hb.bottom + 4 * u, H - g.M - 8 * u), w: g.w, size: 2.6 * u, role: 'label', name: `Info ${i + 1}`, color: i === 0 ? acc : ink, maxLines: 1 }), E('fade', 2200 + i * 250));
    c.hug(t);
    x = t.x + t.w + 4 * u;
  });
  if (x > W - g.M) { /* too wide: stack vertically */
    const objs = c.page.objects.filter((o) => o.name?.startsWith('Info '));
    objs.forEach((o, i) => { o.x = g.M; o.y = Math.round(Math.min(hb.bottom + 3 * u, H - g.M - 16 * u) + i * 4.2 * u); });
  }
  foot(c, k.handle, { color: mut, align: 'right', delay: 3000 });
  timing(c, 8000);
  done(c);
}

/** Bar chart grows bar by bar; big stat pops; headline above. */
export function p5Chart(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.36 : 0.32), face: hf(c, k.labels?.hf, 'grotesk'), size: 7.5, delay: 200, maxLines: 3 });
  const cy0 = hb.bottom + 5 * u, cy1 = H - g.M - 10 * u;
  an(c.rect(g.M, cy0, g.w, cy1 - cy0, pal.surface, 'Chart card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.8 * u, blur: 3 * u } }), E('fade', 500, 600));
  const vals = (k.labels?.bars ?? '35,48,52,66,84').split(',').map(Number);
  const xl = k.items ?? [];
  const n = vals.length, ix = g.M + 5 * u, iw = g.w * 0.58, base = cy1 - 8 * u, top = cy0 + 6 * u;
  const bw = iw / (n * 1.5), mx = Math.max(...vals);
  const ink2 = contrast(pal.muted, pal.surface) >= 4.5 ? pal.muted : pal.ink;
  for (let i = 0; i <= 3; i++) an(c.rect(ix, base - ((base - top) * i) / 3, iw, 0.15 * u, withAlpha(pal.ink, 0.12), `Grid line ${i + 1}`), E('fade', 600));
  vals.forEach((v, i) => {
    const h = ((base - top) * v) / mx, x = ix + i * bw * 1.5;
    an(c.rect(x, base - h, bw, h, i === n - 1 ? pal.accent : mix(pal.accent, pal.surface, 0.55), `Bar ${i + 1}`, { radius: 0.8 * u }), E('rise', 900 + i * 180, 600));
    if (xl[i]) an(T(c, xl[i], { x: x - bw * 0.25, y: base + 1.5 * u, w: bw * 1.5, size: 2.3 * u, name: `Axis ${i + 1}`, color: ink2, align: 'center', maxLines: 1 }), E('fade', 1000 + i * 180));
  });
  const sx = ix + iw + 3 * u, sw = g.M + g.w - sx - 3 * u;
  const st = k.stats?.[0];
  if (st) {
    const v = an(T(c, st.v, { x: sx, y: top + 2 * u, w: sw, size: 10 * u, name: 'Stat value', color: pal.accent, face: hf(c, k.labels?.sf, 'archivo'), maxLines: 1 }), E('pop', 2100, 550));
    an(T(c, st.l, { x: sx, y: v.y + v.h + 1 * u, w: sw, size: 2.7 * u, name: 'Stat label', color: contrast(pal.ink, pal.surface) >= 4.5 ? pal.ink : inkOn(c, pal.surface), maxLines: 5 }), E('fade', 2400));
  }
  if (k.note) an(T(c, k.note, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3 * u, role: 'label', name: 'Source note', color: pal.muted, maxLines: 1 }), E('fade', 2800));
  timing(c, 7000);
  done(c);
}

/** DNA helix strands wipe in on one side; fact or event on the other. */
export function p5Helix(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.dark ? lin(160, pal.bg, pal.bg2) : lin(160, pal.bg2, pal.bg));
  const hx = g.M, hw = 24 * u, hy = g.M, hh = H - 2 * g.M;
  const A: Pt[] = [], B: Pt[] = [];
  const N = 16;
  for (let i = 0; i <= N; i++) { const t = i / N, y = hy + t * hh, s = Math.sin(t * Math.PI * 3); A.push([hx + hw / 2 + s * hw / 2, y]); B.push([hx + hw / 2 - s * hw / 2, y]); }
  let rungs = '';
  for (let i = 1; i < N; i++) { const [ax, ay] = A[i]!, [bx] = B[i]!; if (Math.abs(ax - bx) > 3 * u) rungs += rr(Math.min(ax, bx), ay - 0.3 * u, Math.abs(ax - bx), 0.6 * u, 0.3 * u); }
  an(c.path(0, 0, W, H, rungs, withAlpha(pal.ink, 0.25), 'Rungs'), E('fade', 900, 700));
  an(line(c, 0, 0, W, H, curve(A), pal.accent, 1.1 * u, 'Strand A'), E('wipe', 0, 1000));
  an(line(c, 0, 0, W, H, curve(B), pal.accent2, 1.1 * u, 'Strand B'), E('wipe', 300, 1000));
  let nodes = '';
  for (let i = 1; i < N; i += 2) nodes += circ(A[i]![0], A[i]![1], 1.1 * u) + circ(B[i]![0], B[i]![1], 1.1 * u);
  an(c.path(0, 0, W, H, nodes, pal.ink, 'Nodes'), E('fade', 1200), loop('breathe', 3000));
  const tx = hx + hw + 7 * u, tw = W - g.M - tx;
  kick(c, k.kicker, tx, g.M + 2 * u, tw, pal.accent, { delay: 500 });
  const hb = heads(c, k.head, { x: tx, w: tw, y0: g.M + 8 * u, y1: H - g.M - 14 * u, face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: g.tall ? 9 : 8, delay: 700, anchor: g.tall ? 'middle' : 'top' });
  cta(c, k.cta, tx, Math.min(hb.bottom + 4 * u, H - g.M - 11 * u), { delay: 2300 });
  foot(c, k.handle, { x: tx, w: tw, delay: 2600 });
  timing(c, 7000);
  done(c);
}
