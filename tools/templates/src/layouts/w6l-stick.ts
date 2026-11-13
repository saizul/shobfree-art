/**
 * W6-L GIF stickers (500×500, transparent page, seamless loops: everything enters by 45 %, moves, and leaves at the
 * very end so the GIF restarts cleanly): 3D extruded word, weather, food & drink, scribble annotations, status pills,
 * swinging shop tags, seasonal icons, party popper, neon sign on a board, holographic seal.
 * All drawings are original geometry; no faces of people, no brands.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj, TextObj } from '@art/schema';
import type { Face } from '../fonts.ts';
import {
  sty6, mo, EN, LP, fin6, tt, withAlpha, mix, NONE, grad, parts, on, toward, contrast, clear, cut, cutText, deep, group, rr, circ, poly, n1,
  spark, star, burst, seal, scallopD, cloudD, scribbleD, petalD, ringD6, raysD, dropD, tagD, curvedArrowD, boltD, heartD, type Pt,
} from './w6l-kit.ts';

const LOOP = { exitAll: 'fade', exitMs: 300 } as const;
/** Sticker word: die-cut white outline + soft shadow, colour deepened to read on white. */
function word(c: Ctx, s: string | undefined, o: { x: number; y: number; w: number; size: number; col: string; face: Face; name?: string; lines?: number; rot?: number; outline?: number }) {
  const t = tt(c, s, { x: o.x, y: o.y, w: o.w, size: o.size, face: o.face, color: deep(o.col, 4.5), name: o.name ?? 'Word', align: 'center', lines: o.lines ?? 2, extra: { stroke: { c: '#ffffff', w: (o.outline ?? 1.6) * c.u, join: 'round' }, ...(o.rot ? { rot: o.rot } : {}) } });
  return t;
}

/** 3D extruded lettering: stacked offset copies make the depth, light front face, sparkles. */
export function k6Extrude(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H, u } = c;
  clear(c);
  const depth = 7, front = mix(t.accent, '#ffffff', 0.1), side = mix(t.accent, '#000000', 0.55);
  const parts0: Obj[] = [];
  let fT: TextObj | null = null;
  for (let i = depth; i >= 0; i--) {
    const o = tt(c, k.head, { x: 8 * u + i * 0.7 * u, y: 0, w: W - 16 * u, size: 21, face: s.y.h, color: i ? side : front, name: i ? `Depth ${i}` : 'Word', align: 'center', lines: 2, maxH: H * 0.58, ...(i === depth ? { extra: { stroke: { c: '#ffffff', w: 2.4 * u, join: 'round' }, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1 * u, blur: 2 * u } } } : i === 0 ? { extra: { stroke: { c: side, w: 0.5 * u, join: 'round' } } } : {}) });
    if (!o) continue;
    o.y = Math.round((H / 2 - o.h / 2 + i * 0.7 * u - 3 * u) * 100) / 100;
    c.overlapOk.add(o.id);
    parts0.push(o);
    if (!i) fT = o;
  }
  if (fT) mo(group(c, parts0, 'Extruded word'), EN('elastic', 100, 1000), LP('jelly', 1600));
  const S = 12 * u;
  ([[6, 10], [80, 70], [84, 14]] as const).forEach(([x, y], i) => mo(c.path(x * u, y * u, S * (i === 1 ? 0.7 : 1), S * (i === 1 ? 0.7 : 1), spark(S * (i === 1 ? 0.7 : 1)), i === 1 ? t.accent2 : '#ffd23f', `Sparkle ${i + 1}`, cut(c, 1)), EN('scale-down', 500 + i * 150, 500), LP('flash', 1200 + i * 200)));
  fin6(c, 3600, undefined, LOOP);
}

/** Weather: sun with spinning rays / cloud with rain / snowflake / rainbow / storm bolt + label. */
export function k6Weather(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'calm'), { t } = s, { W, H, u } = c;
  clear(c);
  const v = k.labels?.v ?? 'sun';
  const cx = W / 2, cy = H * 0.4;
  if (v === 'sun' || v === 'rainbow') {
    if (v === 'rainbow') {
      const cols = ['#ff5a5f', '#ffb13b', '#ffe14d', '#3fcf8e', '#3a9bff', '#8a5cff'];
      cols.forEach((col, i) => { const R = (38 - i * 4.4) * u; mo(c.path(cx - R, cy + 8 * u - R, R * 2, R, `M0 ${n1(R)}A${n1(R)} ${n1(R)} 0 0 1 ${n1(2 * R)} ${n1(R)}H${n1(2 * R - 4.4 * u)}A${n1(R - 4.4 * u)} ${n1(R - 4.4 * u)} 0 0 0 ${n1(4.4 * u)} ${n1(R)}Z`, col, `Band ${i + 1}`, i === 0 ? cut(c, 1.2) : {}), EN('mask-up', i * 90, 600)); });
      mo(c.path(cx - 46 * u, cy - 2 * u, 34 * u, 20 * u, cloudD(34 * u, 20 * u), '#ffffff', 'Cloud left', cut(c, 0.6)), EN('float-in', 600, 800), LP('float', 2600));
      mo(c.path(cx + 12 * u, cy - 2 * u, 34 * u, 20 * u, cloudD(34 * u, 20 * u), '#ffffff', 'Cloud right', { ...cut(c, 0.6), flipX: true }), EN('float-in', 700, 800), LP('float', 3000));
    } else {
      const R = 52 * u;
      mo(c.path(cx - R / 2, cy - R / 2, R, R, raysD(R, 12, 0.45, 0.32), '#ffb703', 'Rays', cut(c, 1)), EN('spin-in', 0, 900), LP('spin', 6000));
      mo(c.circle(cx, cy, 15 * u, { t: 'radial', cx: 0.4, cy: 0.35, r: 0.7, stops: [{ o: 0, c: '#fff1a8' }, { o: 1, c: '#ffc21a' }] }, 'Sun', cut(c, 1)), EN('scale-down', 200, 600), LP('heartbeat', 1600));
    }
  } else {
    mo(c.path(cx - 32 * u, cy - 20 * u, 64 * u, 36 * u, cloudD(64 * u, 36 * u), v === 'storm' ? '#8a93a6' : '#ffffff', 'Cloud', cut(c, 1.2)), EN('float-in', 0, 800), LP('float', 2800));
    if (v === 'rain') for (let i = 0; i < 4; i++) mo(c.path(cx - 22 * u + i * 13 * u, cy + 18 * u + (i % 2) * 5 * u, 6 * u, 9 * u, dropD(6 * u, 9 * u), '#3a9bff', `Drop ${i + 1}`, cut(c, 0.5)), EN('drop', 500 + i * 120, 500), LP('hop', 900 + i * 150));
    if (v === 'storm') mo(c.path(cx - 7 * u, cy + 8 * u, 14 * u, 24 * u, boltD(14 * u, 24 * u), '#ffd23f', 'Bolt', cut(c, 0.8)), EN('zoom-out', 600, 400), LP('flash', 900));
    if (v === 'snow') for (let i = 0; i < 3; i++) {
      const S = 12 * u; let d = '';
      for (let j = 0; j < 3; j++) { const a = (j * Math.PI) / 3; const p = (r: number, b: number): Pt => [S / 2 + Math.cos(b) * r, S / 2 + Math.sin(b) * r]; const w = 0.09 * S; d += poly([p(S / 2, a - w / S), p(S / 2, a + w / S), p(S / 2, a + Math.PI - w / S), p(S / 2, a + Math.PI + w / S)]); }
      mo(c.path(cx - 24 * u + i * 18 * u, cy + 20 * u + (i % 2) * 6 * u, S, S, d + circ(S / 2, S / 2, S * 0.12), '#a8d8ff', `Flake ${i + 1}`, cut(c, 0.5)), EN('spin-in', 500 + i * 150, 700), LP('spin', 4000 + i * 600));
    }
  }
  const bg = k.labels?.c ?? t.accent;
  const lb = tt(c, k.head, { x: 0, y: 0, w: W * 0.8, size: 9, face: s.y.h, color: on(bg, '#ffffff'), name: 'Label', align: 'center', lines: 1 });
  if (lb) { c.hug(lb); const pw = lb.w + 9 * u, ph = lb.h + 4 * u, px = cx - pw / 2, py = H * 0.74; lb.x = px + 4.5 * u; lb.y = py + 2 * u; mo([c.rect(px, py, pw, ph, bg, 'Label pill', { radius: ph / 2, ...cut(c, 1.2) }), lb], EN('elastic', 700, 900)); c.front(lb); }
  fin6(c, 3600, undefined, LOOP);
}

/** Food & drink: coffee cup with steam, donut, boba cup, ice-cream cone or pizza slice + word. */
export function k6Food(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c;
  clear(c);
  const v = k.labels?.v ?? 'coffee', cx = W / 2, top = 6 * u;
  const ink = '#3b2412';
  if (v === 'coffee') {
    const cw = 40 * u, ch = 38 * u, x = cx - cw / 2, y = top + 18 * u;
    mo([c.path(x, y, cw, ch, `M0 0H${n1(cw)}L${n1(cw * 0.86)} ${n1(ch)}H${n1(cw * 0.14)}Z`, t.accent, 'Cup', cut(c, 1.4)), c.path(x + cw * 0.86, y + ch * 0.18, 12 * u, 16 * u, ringD6(12 * u, 3 * u), t.accent, 'Handle'), c.rect(x - 2 * u, y - 3 * u, cw + 4 * u, 5 * u, mix(t.accent, '#000000', 0.25), 'Lid', { radius: 2 * u })], EN('drop-bounce', 0, 1000));
    for (let i = 0; i < 3; i++) mo(c.path(cx - 12 * u + i * 9 * u, top - 2 * u, 6 * u, 16 * u, `M${n1(3 * u)} ${n1(16 * u)}C0 ${n1(12 * u)} ${n1(6 * u)} ${n1(8 * u)} ${n1(3 * u)} ${n1(4 * u)}C${n1(1.5 * u)} ${n1(2 * u)} ${n1(3 * u)} 0 ${n1(3 * u)} 0`, NONE, `Steam ${i + 1}`, { stroke: { c: '#c9c3bb', w: 1.6 * u, cap: 'round' } }), EN('blur-in', 600 + i * 150, 700), LP('float', 1600 + i * 300));
  } else if (v === 'donut') {
    const D = 58 * u, x = cx - D / 2, y = top + 4 * u;
    mo([c.path(x, y, D, D, ringD6(D, D * 0.32), '#e8a663', 'Dough', cut(c, 1.4)), c.path(x + D * 0.04, y + D * 0.02, D * 0.92, D * 0.92, ringD6(D * 0.92, D * 0.28), t.accent, 'Icing'), c.path(x, y, D, D, (() => { let d = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = D * 0.36, px = D / 2 + Math.cos(a) * r, py = D / 2 + Math.sin(a) * r; d += rr(px - 1.6 * u, py - 0.6 * u, 3.2 * u, 1.2 * u, 0.6 * u); } return d; })(), '#ffffff', 'Sprinkles')], EN('spin-in', 0, 900), LP('spin', 5000));
  } else if (v === 'boba') {
    const cw = 36 * u, ch = 48 * u, x = cx - cw / 2, y = top + 8 * u;
    mo([c.path(x, y, cw, ch, `M0 0H${n1(cw)}L${n1(cw * 0.86)} ${n1(ch)}H${n1(cw * 0.14)}Z`, mix(t.accent, '#ffffff', 0.45), 'Cup', cut(c, 1.4)), c.rect(x + cw * 0.62, y - 16 * u, 3.4 * u, 22 * u, t.accent2, 'Straw', { rot: 12 }), c.rect(x - 2 * u, y - 2 * u, cw + 4 * u, 4 * u, t.accent, 'Lid', { radius: 2 * u }), c.path(x + cw * 0.18, y + ch * 0.62, cw * 0.64, ch * 0.3, (() => { let d = ''; for (let i = 0; i < 7; i++) d += circ((i % 4) * cw * 0.16 + 3 * u, Math.floor(i / 4) * 5.4 * u + 3 * u, 2.6 * u); return d; })(), '#3b2412', 'Pearls')], EN('drop-bounce', 0, 1000), LP('wobble', 1800));
  } else if (v === 'icecream') {
    const w = 32 * u, x = cx - w / 2, y = top;
    mo([c.circle(cx, y + 16 * u, 16 * u, t.accent, 'Scoop top', cut(c, 1.2)), c.circle(cx - 8 * u, y + 28 * u, 12 * u, mix(t.accent2, '#ffffff', 0.3), 'Scoop left'), c.circle(cx + 8 * u, y + 28 * u, 12 * u, '#fff3d6', 'Scoop right'), c.path(x, y + 36 * u, w, 34 * u, poly([[0, 0], [w, 0], [w / 2, 34 * u]]), '#e3a35e', 'Cone', cut(c, 1)), c.path(x, y + 36 * u, w, 34 * u, (() => { let d = ''; for (let i = 1; i < 4; i++) d += poly([[i * w / 4 - 0.4 * u, 0], [i * w / 4 + 0.4 * u, 0], [w / 2 + 0.4 * u, 34 * u], [w / 2 - 0.4 * u, 34 * u]]); return d; })(), '#c0803e', 'Cone lines')], EN('swing-in', 0, 900), LP('swing', 2000));
  } else {
    const w = 54 * u, h = 52 * u, x = cx - w / 2, y = top;
    mo([c.path(x, y, w, h, poly([[0, 0], [w, 0], [w / 2, h]]), '#ffcf5c', 'Slice', cut(c, 1.4)), c.rect(x - 1 * u, y - 2 * u, w + 2 * u, 7 * u, '#d9893d', 'Crust', { radius: 3.5 * u }), c.path(x, y, w, h, circ(w * 0.32, h * 0.22, 4.5 * u) + circ(w * 0.64, h * 0.3, 4 * u) + circ(w * 0.48, h * 0.55, 3.6 * u), '#d6402b', 'Toppings')], EN('flip-up', 0, 900), LP('wobble', 1800));
  }
  const wd = word(c, k.head, { x: 4 * u, y: H * 0.78, w: W - 8 * u, size: 12, col: k.labels?.c ?? t.accent, face: s.y.h, lines: 1, rot: -4 });
  if (wd) mo(wd, EN('elastic', 700, 900), LP('pulse', 1400));
  void ink;
  fin6(c, 3600, undefined, LOOP);
}

/** Scribble annotations: marker circle around a word / underline swoosh / arrow + note / sparkle cluster. */
export function k6Scribble(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'swing'), { t } = s, { W, H, u } = c;
  clear(c);
  const v = k.labels?.v ?? 'circle', col = k.labels?.c ?? t.accent;
  const mk = (d: string, x: number, y: number, w: number, h: number, name: string) => c.path(x, y, w, h, d, deep(col, 3), name, { stroke: { c: '#ffffff', w: 1.4 * u, join: 'round' } });
  const wd = word(c, k.head, { x: 12 * u, y: 0, w: W - 24 * u, size: 15, col: t.ink, face: s.y.s, lines: 2 });
  if (wd) { wd.y = Math.round((H / 2 - wd.h / 2 - (v === 'arrow' ? 10 * u : 0)) * 100) / 100; mo(wd, EN('words', 0, 900)); }
  if (v === 'circle') mo(mk(scribbleD(W * 0.9, H * 0.56, 2 * u), W * 0.05, H * 0.22, W * 0.9, H * 0.56, 'Scribble circle'), EN('wipe', 500, 800), LP('wobble', 2200));
  if (v === 'underline') mo(mk(`M0 ${n1(6 * u)}Q${n1(W * 0.35)} ${n1(-2 * u)} ${n1(W * 0.75)} ${n1(4 * u)}L${n1(W * 0.75)} ${n1(7 * u)}Q${n1(W * 0.35)} ${n1(1.4 * u)} 0 ${n1(9 * u)}Z`, W * 0.12, H * 0.68, W * 0.75, 10 * u, 'Underline'), EN('wipe', 500, 700), LP('pulse', 1400));
  if (v === 'arrow') mo(mk(curvedArrowD(40 * u, 30 * u, 0.14), W * 0.3, H * 0.58, 40 * u, 30 * u, 'Arrow'), EN('skid', 500, 700), LP('hop', 1200));
  if (v === 'sparkle') ([[8, 12, 16], [74, 8, 12], [80, 68, 14], [10, 70, 10]] as const).forEach(([x, y, z], i) => mo(c.path(x * u, y * u, z * u, z * u, spark(z * u), deep(col, 3), `Sparkle ${i + 1}`, cut(c, 1)), EN('scale-down', 400 + i * 120, 500), LP('flash', 1200 + i * 250)));
  if (v === 'stamp') { const D = 30 * u; mo([c.path(W - D - 4 * u, 4 * u, D, D, burst(D, 14, 0.8), deep(col, 3), 'Burst', cut(c, 1.2)), tt(c, k.sub ?? 'NEW', { x: W - D - 4 * u + D * 0.15, y: 4 * u + D * 0.36, w: D * 0.7, size: 5.2, face: s.y.l, color: on(deep(col, 3), '#ffffff'), name: 'Burst text', align: 'center', lines: 1 })!], EN('spin-in', 600, 700), LP('tada', 1800)); }
  fin6(c, 3400, undefined, LOOP);
}

/** Status pill: frosted pill with an icon disc, status text and a pulsing live dot. */
export function k6Status(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'flip'), { t } = s, { W, H, u } = c;
  clear(c);
  const col = k.labels?.c ?? t.accent;
  const lb = tt(c, k.head, { x: 0, y: 0, w: W * 0.6, size: 7.6, face: s.y.h, color: '#16131f', name: 'Status', lines: 2 });
  const sb = tt(c, k.sub, { x: 0, y: 0, w: W * 0.6, size: 5, face: s.y.b, color: '#3d3a48', name: 'Status note', lines: 1 });
  const D = 20 * u, pad = 4 * u;
  const tw = Math.max(lb ? c.hug(lb).w : 0, sb ? c.hug(sb).w : 0);
  const th = (lb?.h ?? 0) + (sb ? sb.h + 0.6 * u : 0);
  const pw = D + pad * 3 + tw, ph = Math.max(D, th) + pad * 2, px = (W - pw) / 2, py = (H - ph) / 2;
  mo(c.rect(px, py, pw, ph, '#ffffff', 'Pill', { radius: ph / 2, ...cut(c, 0.01), stroke: { c: mix(col, '#ffffff', 0.5), w: 1 * u } }), EN('scale-down', 0, 600));
  mo(c.circle(px + pad + D / 2, py + ph / 2, D / 2, col, 'Icon disc'), EN('flip', 300, 700), LP('jelly', 1600));
  mo(c.icon(k.icon ?? 'lucide:coffee', px + pad + D * 0.22, py + ph / 2 - D * 0.28, D * 0.56, on(col, '#ffffff'), 'Icon'), EN('flip', 300, 700), LP('jelly', 1600));
  const tx = px + pad * 2 + D;
  if (lb) { lb.x = tx; lb.y = Math.round((py + (ph - th) / 2) * 100) / 100; mo(lb, s.m.t(500)); c.front(lb); }
  if (sb) { sb.x = tx; sb.y = Math.round(((lb ? lb.y + lb.h : py) + 0.6 * u) * 100) / 100; mo(sb, s.m.t(700)); c.front(sb); }
  mo(c.circle(px + pw - 3.6 * u, py + 3.6 * u, 2.2 * u, k.labels?.dot ?? '#22c55e', 'Live dot', cut(c, 0.6)), EN('pop', 900, 400), LP('pulse', 1000));
  fin6(c, 3200, undefined, LOOP);
}

/** Swinging shop tag on a string: punched tag with a big word and a small line, swings from the pin. */
export function k6Tag(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'swing'), { t } = s, { W, H, u } = c;
  clear(c);
  const col = k.labels?.c ?? t.accent;
  const tw = 78 * u, th = 40 * u, x = (W - tw) / 2, y = H * 0.38;
  const ink = on(col, '#ffffff');
  const parts1: Obj[] = [];
  parts1.push(c.path(W / 2 - 0.4 * u, 10 * u, 0.8 * u, y - 10 * u + th / 2, rr(0, 0, 0.8 * u, y - 10 * u + th / 2, 0.4 * u), '#6b5a48', 'String'));
  parts1.push(c.path(x, y, tw, th, tagD(tw, th), col, 'Tag', cut(c, 1.4)));
  const w1 = tt(c, k.head, { x: x + th * 0.6, y: y + 4 * u, w: tw - th * 0.6 - 4 * u, size: 12, face: s.y.h, color: ink, name: 'Tag word', align: 'center', lines: 1, maxH: th * 0.55 });
  const w2 = tt(c, k.sub, { x: x + th * 0.6, y: y + th - 12 * u, w: tw - th * 0.6 - 4 * u, size: 5.2, face: s.y.l, color: ink, name: 'Tag line', align: 'center', lines: 1 });
  if (w1) { w1.y = Math.round((y + (th - w1.h - (w2 ? w2.h + 1 * u : 0)) / 2) * 100) / 100; parts1.push(w1); }
  if (w2) { w2.y = Math.round(((w1 ? w1.y + w1.h : y) + 1 * u) * 100) / 100; parts1.push(w2); }
  mo(group(c, parts1, 'Hanging tag'), EN('swing-in', 0, 900), LP('swing', 2000));
  mo(c.circle(W / 2, 10 * u, 2.4 * u, '#b9a48c', 'Pin', cut(c, 0.6)), EN('pop', 0, 300));
  fin6(c, 3600, undefined, LOOP);
}

/** Seasonal icons: snowflake / pumpkin / gift box / firework burst / autumn leaf + greeting word. */
export function k6Season(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c;
  clear(c);
  const v = k.labels?.v ?? 'gift', cx = W / 2, cy = H * 0.36;
  if (v === 'gift') {
    const w = 46 * u, h = 34 * u, x = cx - w / 2, y = cy - h / 2 + 6 * u, col = t.accent, rib = t.accent2;
    mo([c.rect(x, y, w, h, col, 'Box', cut(c, 1.2)), c.rect(x - 2 * u, y - 8 * u, w + 4 * u, 10 * u, mix(col, '#000000', 0.15), 'Lid'), c.rect(cx - 3 * u, y - 8 * u, 6 * u, h + 8 * u, rib, 'Ribbon')], EN('drop-bounce', 0, 1000), LP('jelly', 1800));
    mo([c.path(cx - 16 * u, y - 20 * u, 16 * u, 12 * u, petalD(12 * u, 16 * u), rib, 'Bow left', { rot: -60 }), c.path(cx, y - 20 * u, 16 * u, 12 * u, petalD(12 * u, 16 * u), rib, 'Bow right', { rot: 60 })], EN('pop', 600, 500));
  } else if (v === 'pumpkin') {
    const w = 56 * u, h = 42 * u, x = cx - w / 2, y = cy - h / 2;
    mo([c.ellipse(x, y, w * 0.5, h, '#e8731c', 'Lobe left', cut(c, 1.2)), c.ellipse(x + w * 0.5, y, w * 0.5, h, '#e8731c', 'Lobe right', cut(c, 1.2)), c.ellipse(x + w * 0.22, y - 1 * u, w * 0.56, h + 2 * u, '#f58a2e', 'Lobe middle'), c.rect(cx - 2.4 * u, y - 9 * u, 4.8 * u, 11 * u, '#5b7a2e', 'Stem', { radius: 1.6 * u }), c.path(cx + 2 * u, y - 10 * u, 14 * u, 9 * u, petalD(9 * u, 14 * u), '#7da043', 'Leaf', { rot: 70 })], EN('drop-bounce', 0, 1000), LP('wobble', 1800));
  } else if (v === 'firework') {
    const cols = [t.accent, t.accent2, '#ffd23f'];
    cols.forEach((col, i) => { const D = (56 - i * 14) * u; mo(c.path(cx - D / 2 + (i - 1) * 8 * u, cy - D / 2 + (i % 2) * 6 * u, D, D, raysD(D, 14, 0.25, 0.25), col, `Burst ${i + 1}`, cut(c, 0.6)), EN('zoom-out', i * 250, 600), LP('flash', 1100 + i * 200)); });
  } else if (v === 'leaf') {
    const w = 34 * u, h = 52 * u;
    mo(c.path(cx - w / 2, cy - h / 2, w, h, petalD(w, h) + rr(w / 2 - 0.6 * u, h * 0.1, 1.2 * u, h * 0.95, 0.6 * u), '#d9622b', 'Leaf', { ...cut(c, 1.2), rot: 20 }), EN('float-in', 0, 900), LP('swing', 2200));
  } else {
    const S = 56 * u; let d = '';
    for (let j = 0; j < 3; j++) { const a = (j * Math.PI) / 3; const p = (r: number, b: number): Pt => [S / 2 + Math.cos(b) * r, S / 2 + Math.sin(b) * r]; d += poly([p(S / 2, a - 0.07), p(S / 2, a + 0.07), p(S / 2, a + Math.PI - 0.07), p(S / 2, a + Math.PI + 0.07)]); for (const sd of [1, -1]) { const m = p(S * 0.3 * sd, a); d += poly([[m[0], m[1]], p(S * 0.42, a + 0.32 * sd), p(S * 0.44, a + 0.26 * sd)]); } }
    mo(c.path(cx - S / 2, cy - S / 2, S, S, d + circ(S / 2, S / 2, S * 0.1), '#6cc4ff', 'Snowflake', cut(c, 1)), EN('spin-in', 0, 900), LP('spin', 6000));
  }
  const wd = word(c, k.head, { x: 4 * u, y: H * 0.76, w: W - 8 * u, size: 12, col: k.labels?.c ?? t.accent, face: s.y.s, lines: 1, rot: -3 });
  if (wd) mo(wd, EN('elastic', 700, 900), LP('pulse', 1500));
  fin6(c, 3600, undefined, LOOP);
}

/** Party popper: striped cone, confetti pieces burst out and float, celebratory word. */
export function k6Popper(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c;
  clear(c);
  const cw = 26 * u, chh = 40 * u, x = 10 * u, y = H * 0.3;
  let st = '';
  for (let i = 1; i < 4; i++) st += poly([[0, (chh * i) / 4 - 1.6 * u], [cw, (chh * i) / 4 - 3 * u], [cw, (chh * i) / 4], [0, (chh * i) / 4 + 1.4 * u]]);
  mo([c.path(x, y, cw, chh, poly([[0, 0], [cw, 0], [cw * 0.5, chh]]), t.accent, 'Cone', { ...cut(c, 1.2), rot: -35 }), c.path(x, y, cw, chh, st, withAlpha('#ffffff', 0.7), 'Cone stripes', { rot: -35 })], EN('swing-in', 0, 800));
  const cols = [t.accent2, '#ffd23f', t.accent, '#3fcf8e', '#3a9bff', '#ff5a8a'];
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 0.12 - (i / 11) * Math.PI * 0.6, r = (22 + (i % 3) * 11) * u;
    const px = x + cw * 0.9 + Math.cos(a) * r, py = y - 2 * u + Math.sin(a) * r;
    const sh = i % 3 === 0 ? circ(2 * u, 2 * u, 2 * u) : i % 3 === 1 ? rr(0, 0, 5 * u, 2 * u, 1 * u) : star(4.4 * u, 4.4 * u, 5, 0.45);
    mo(c.path(px, py, 5 * u, 4.4 * u, sh, cols[i % cols.length]!, `Confetti ${i + 1}`, { rot: (i * 47) % 360 }), EN('zoom-out', 400 + i * 50, 500), LP('float', 1600 + (i % 4) * 300));
  }
  const wd = word(c, k.head, { x: 6 * u, y: H * 0.7, w: W - 12 * u, size: 13, col: k.labels?.c ?? t.accent, face: s.y.h, lines: 2, rot: -4 });
  if (wd) mo(wd, EN('drop-bounce', 600, 1000), LP('tada', 2000));
  fin6(c, 3600, undefined, LOOP);
}

/** Neon sign: dark rounded board with screws, glowing tube word (neon flicker), small underline tube. */
export function k6Neon(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'glitch'), { t } = s, { W, H, u } = c;
  clear(c);
  const col = k.labels?.c ?? '#ff4fd8';
  const bw = 88 * u, bh = 56 * u, bx = (W - bw) / 2, by = (H - bh) / 2;
  mo(c.rect(bx, by, bw, bh, '#15131c', 'Board', { radius: 5 * u, ...cut(c, 1.4) }), EN('scale-down', 0, 600));
  ([[bx + 4 * u, by + 4 * u], [bx + bw - 6 * u, by + 4 * u], [bx + 4 * u, by + bh - 6 * u], [bx + bw - 6 * u, by + bh - 6 * u]] as const).forEach(([x, y], i) => mo(c.circle(x + 1 * u, y + 1 * u, 1 * u, '#4a4658', `Screw ${i + 1}`), EN('fade', 200, 300)));
  const wd = tt(c, k.head, { x: bx + 6 * u, y: by + 8 * u, w: bw - 12 * u, size: 15, face: s.y.s, color: mix(col, '#ffffff', 0.55), name: 'Neon word', align: 'center', lines: 2, maxH: bh - 22 * u, extra: { stroke: { c: col, w: 0.8 * u, join: 'round' }, shadow: { c: col, x: 0, y: 0, blur: 3.4 * u } } });
  if (wd) { wd.y = Math.round((by + (bh - wd.h) / 2 - 3 * u) * 100) / 100; mo(wd, EN('neon', 300, 900), LP('neon', 1800)); }
  const ly = (wd ? wd.y + wd.h : by + bh * 0.6) + 2 * u;
  mo(c.rect(W / 2 - 18 * u, ly, 36 * u, 1.2 * u, k.labels?.c2 ?? '#3df2c9', 'Neon line', { radius: 0.6 * u, shadow: { c: k.labels?.c2 ?? '#3df2c9', x: 0, y: 0, blur: 2.4 * u } }), EN('neon', 700, 900), LP('neon', 2400));
  fin6(c, 3600, undefined, LOOP);
}

/** Holographic seal: scalloped iridescent edge with a shimmer, inner disc, icon + short word. */
export function k6Holo(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'luxe'), { t } = s, { W, H, u } = c;
  clear(c);
  const D = 84 * u, x = (W - D) / 2, y = (H - D) / 2;
  const holo = { t: 'linear' as const, angle: 135, stops: [{ o: 0, c: '#b8f2ff' }, { o: 0.3, c: '#e6c4ff' }, { o: 0.55, c: '#fff1b8' }, { o: 0.8, c: '#bfffe0' }, { o: 1, c: '#ffc4e8' }] };
  mo(c.path(x, y, D, D, scallopD(D, 20, 0.05), holo, 'Holo edge', cut(c, 1.2)), EN('spin-in', 0, 900), LP('shimmer', 2000));
  mo(c.path(x + D * 0.08, y + D * 0.08, D * 0.84, D * 0.84, ringD6(D * 0.84, 0.6 * u), withAlpha('#4a3f6b', 0.5), 'Inner ring'), EN('iris', 300, 600));
  const col = k.labels?.c ?? '#2d2550';
  mo(c.icon(k.icon ?? 'lucide:leaf', W / 2 - 9 * u, y + D * 0.2, 18 * u, col, 'Icon'), EN('flip', 500, 700));
  const w1 = tt(c, k.head, { x: x + D * 0.16, y: y + D * 0.46, w: D * 0.68, size: 9.4, face: s.y.h, color: col, name: 'Seal word', align: 'center', lines: 2, maxH: D * 0.24 });
  if (w1) mo(w1, EN('mask-up', 700, 600));
  const w2 = tt(c, k.sub, { x: x + D * 0.2, y: (w1 ? w1.y + w1.h : y + D * 0.6) + 1 * u, w: D * 0.6, size: 5, face: s.y.l, color: col, name: 'Seal line', align: 'center', lines: 1 });
  if (w2) mo(w2, EN('fade', 900, 400));
  fin6(c, 3600, undefined, LOOP);
}
