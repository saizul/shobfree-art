/** W5-O gaming posts / stories (1:1, 4:5, 9:16): tournament bracket, HUD level-up, stream schedule, gamepad promo, versus match card. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, contrast, rr, circ, plusD, burst, slashes, dots, poly,
  geo, by, fin, rd, push, tx, pill, of, OF, brackets, heads, cta, sign, group, line, type Pt,
} from './w5o-kit.ts';

/** Tournament bracket: four teams per side meet in a centre final with a trophy. */
export function o5Bracket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 6);
  c.bg(lin(160, pal.bg, mix(pal.bg2, pal.bg, 0.3)));
  an(c.path(0, 0, W, H * 0.42, slashes(W, H * 0.42, 22, 0.18), withAlpha(pal.accent, 0.07), 'Slash texture'), E('fade', 0, 600));
  const kp = pill(c, k.kicker, g.cx, g.top, pal.accent, { anchor: 'center', size: 2.5 * u, color: pal.onAccent });
  an(kp, E('pop', 0, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 7 * u, y1: g.top + by(g, 25, 30, 36) * u, align: 'center', face: of(c, k.labels?.hf, 'ops'), size: by(g, 8, 8.5, 9.5), sub: k.sub, delay: 250, maxLines: 2 });
  const teams = (k.items ?? []).slice(0, 8);
  const L = teams.slice(0, 4), R = teams.slice(4, 8);
  const y0 = hb.bottom + by(g, 4, 6, 9) * u, y1 = g.bot - by(g, 15, 17, 22) * u;
  const sw = 24 * u, sh = by(g, 6.4, 7.4, 9) * u;
  const gapY = (y1 - y0 - 4 * sh) / 3;
  const slot = (x: number, y: number, name: string, i: number, right: boolean) => {
    const r = c.rect(x, y, sw, sh, pal.surface, `Team slot ${i + 1}`, { radius: 1.2 * u, stroke: { c: withAlpha(pal.accent, 0.5), w: 0.25 * u } });
    const bar = c.rect(right ? x + sw - 1.1 * u : x, y, 1.1 * u, sh, pal.accent, `Team mark ${i + 1}`, { radius: 0.5 * u });
    const t = T(c, name, { x: x + 2 * u, y: y + (sh - 3.6 * u) / 2, w: sw - 4 * u, size: 2.4 * u, role: 'label', name: `Team ${i + 1}`, color: rd(pal.surface, pal.ink), align: right ? 'right' : 'left', maxLines: 1 });
    t.y = Math.round(y + (sh - t.h) / 2);
    an(group(c, [r, bar, t], `Team ${i + 1} slot`), E(right ? 'pan-right' : 'pan', 700 + i * 120, 500));
  };
  const xL = g.M, xR = W - g.M - sw;
  const ys = [0, 1, 2, 3].map((i) => y0 + i * (sh + gapY));
  L.forEach((n, i) => slot(xL, ys[i]!, n, i, false));
  R.forEach((n, i) => slot(xR, ys[i]!, n, i + 4, true));
  // bracket lines
  const lc = withAlpha(pal.ink, 0.55), lw = 0.35 * u;
  const semiX = xL + sw + 5 * u, semiXR = xR - 5 * u, finX = g.cx;
  const mids = [(ys[0]! + ys[1]! + sh) / 2, (ys[2]! + ys[3]! + sh) / 2];
  const midY = (mids[0]! + mids[1]!) / 2;
  let dL = '', dR = '';
  for (let p = 0; p < 2; p++) {
    const a = ys[p * 2]! + sh / 2, b = ys[p * 2 + 1]! + sh / 2, m = mids[p]!;
    dL += `M${xL + sw} ${a}H${semiX}V${b}H${xL + sw}M${semiX} ${m}H${semiX + 4 * u}`;
    dR += `M${xR} ${a}H${semiXR}V${b}H${xR}M${semiXR} ${m}H${semiXR - 4 * u}`;
  }
  dL += `M${semiX + 4 * u} ${mids[0]}V${mids[1]}M${semiX + 4 * u} ${midY}H${finX - 9 * u}`;
  dR += `M${semiXR - 4 * u} ${mids[0]}V${mids[1]}M${semiXR - 4 * u} ${midY}H${finX + 9 * u}`;
  an(line(c, 0, 0, W, H, dL, lc, lw, 'Bracket lines left'), E('wipe', 1300, 700));
  an(line(c, 0, 0, W, H, dR, lc, lw, 'Bracket lines right'), E('wipe', 1400, 700));
  const D = 18 * u;
  an(c.path(finX - D / 2, midY - D / 2, D, D, burst(D, 16, 0.86), pal.accent, 'Final burst'), E('pop', 1900, 600), loop('spin', 9000));
  an(c.icon(k.icon ?? 'lucide:trophy', finX - D * 0.27, midY - D * 0.27, D * 0.54, pal.onAccent, 'Trophy'), E('pop', 2100, 500), loop('hop', 1600));
  const fy = g.bot - by(g, 10, 11, 14) * u;
  const info = tx(c, [k.date, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: fy, w: g.w, size: 2.8 * u, name: 'Date and place', color: pal.ink, align: 'center', role: 'label', maxLines: 1 });
  an(info, E('fade', 2300, 500));
  const pr = k.price ? tx(c, k.price, { x: g.M, y: fy + 4.6 * u, w: g.w, size: 3.2 * u, name: 'Prize', color: push(pal.accent, pal.bg, 3), align: 'center', face: of(c, k.labels?.hf, 'ops'), maxLines: 1 }) : null;
  an(pr, E('rise', 2500, 500));
  fin(c, k, 7500);
}

/** HUD level-up: viewfinder corners, pixel headline, XP bar filling and small stat bars. */
export function o5Hud(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  c.bg(rad(0.5, 0.45, 0.8, mix(pal.bg2, pal.accent, 0.12), pal.bg));
  an(c.path(0, 0, W, H, dots(W, H, 27, Math.round(27 * H / W), 0.18 * u), withAlpha(pal.ink, 0.12), 'Dot grid'), E('fade', 0, 600));
  const B = 4 * u;
  an(c.path(B, B + (g.story ? g.top - g.M : 0), W - 2 * B, (g.story ? g.bot + 3 * u : H - B) - B - (g.story ? g.top - g.M : 0), brackets(W - 2 * B, (g.story ? g.bot + 3 * u : H - B) - B - (g.story ? g.top - g.M : 0), 9 * u, 0.9 * u), pal.accent, 'HUD corners'), E('pop', 100, 600));
  const lab = tx(c, k.kicker ?? 'Player', { x: g.M, y: g.top + 1 * u, w: g.w * 0.55, size: 2.4 * u, name: 'Player label', color: pal.muted, role: 'label', maxLines: 1 });
  an(lab, E('fade', 200, 500));
  const lv = tx(c, k.labels?.level ?? 'LV 24 > 25', { x: g.cx, y: g.top + 1 * u, w: g.w / 2, size: 2.2 * u, name: 'Level', color: push(pal.accent, pal.bg), align: 'right', face: OF.pixel(), maxLines: 1 });
  an(lv, E('typewriter', 300, 700));
  const midY = g.top + (g.bot - g.top) * by(g, 0.2, 0.22, 0.24);
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: midY, y1: midY + by(g, 30, 38, 52) * u, align: 'center', face: of(c, k.labels?.hf, 'pixel'), size: by(g, 8.4, 9, 10), color: push(pal.accent, pal.bg, 3), sub: k.sub, subColor: pal.ink, subSize: 3.6, delay: 500, enter: 'stomp', maxLines: 3, gap: 4 });
  // XP bar
  const by0 = hb.bottom + by(g, 6, 8, 12) * u, bw = g.w, bh = 4.6 * u;
  an(c.rect(g.M, by0, bw, bh, withAlpha(pal.ink, 0.12), 'XP track', { radius: bh / 2 }), E('fade', 1100, 400));
  an(c.rect(g.M, by0, bw, bh, lin(90, pal.accent, pal.accent2), 'XP fill', { radius: bh / 2 }), E('wipe', 1300, 1000), loop('pulse', 1800));
  const xl = tx(c, k.labels?.xp ?? 'XP 10,000 / 10,000', { x: g.M, y: by0 + bh + 1.6 * u, w: g.w, size: 2.3 * u, name: 'XP label', color: pal.muted, align: 'right', face: OF.monoR(), maxLines: 1 });
  an(xl, E('fade', 1700, 400));
  // stats
  const stats = (k.items ?? []).slice(0, g.story ? 4 : 3).map((s) => { const [l, v] = s.split('|'); return { l: l!, v: Math.max(5, Math.min(100, Number(v) || 50)) }; });
  let y = by0 + bh + 7 * u;
  const room = g.bot - 9 * u - y;
  const rowH = Math.min(8.5 * u, room / Math.max(1, stats.length));
  stats.forEach((s, i) => {
    const t = T(c, s.l, { x: g.M, y, w: 30 * u, size: 2.5 * u, role: 'label', name: `Stat ${i + 1}`, color: pal.ink, maxLines: 1 });
    const tw = g.w - 34 * u, tx0 = g.M + 34 * u, th = 2.2 * u, ty = y + (t.h - th) / 2;
    const tr = c.rect(tx0, ty, tw, th, withAlpha(pal.ink, 0.12), `Stat track ${i + 1}`, { radius: th / 2 });
    const fl = c.rect(tx0, ty, (tw * s.v) / 100, th, i % 2 ? pal.accent2 : pal.accent, `Stat fill ${i + 1}`, { radius: th / 2 });
    an([t, tr], E('fade', 1800 + i * 200, 400));
    an(fl, E('wipe', 1900 + i * 200, 600));
    y += rowH;
  });
  const ct = cta(c, k.cta, g.cx, g.bot - 7 * u, { anchor: 'center', delay: 2700, bg: pal.accent, color: pal.onAccent });
  void ct;
  fin(c, k, 7000);
}

/** Weekly stream schedule: day blocks, time, show title and an icon per row; off days are dimmed. */
export function o5Schedule(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.rect(0, 0, 2.2 * u, H, lin(180, pal.accent, pal.accent2), 'Side stripe'), E('wipe', 0, 700));
  an(c.path(W - 30 * u, -8 * u, 40 * u, 40 * u, circ(20 * u, 20 * u, 20 * u), withAlpha(pal.accent, 0.12), 'Glow disc'), E('pop', 100, 700), loop('breathe', 4000));
  const kp = pill(c, k.kicker ?? 'Stream schedule', g.M, g.top, pal.accent, { size: 2.4 * u, color: pal.onAccent });
  an(kp, E('pop', 100, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.9, y0: g.top + 7 * u, y1: g.top + by(g, 24, 28, 34) * u, face: of(c, k.labels?.hf, 'audio'), size: by(g, 6.6, 7.2, 8), sub: k.sub, delay: 250, maxLines: 2 });
  const list = (k.items ?? []).slice(0, g.story ? 7 : g.tall ? 6 : 5);
  const icons = k.icons ?? [];
  const y0 = hb.bottom + 4 * u, y1 = g.bot - 9 * u, gap = 1.6 * u;
  const rh = Math.min(by(g, 11, 12, 13) * u, (y1 - y0 - gap * (list.length - 1)) / Math.max(1, list.length));
  list.forEach((r0, i) => {
    const [day, time, title] = r0.split('|');
    const off = /off|rest/i.test(time ?? '');
    const y = y0 + i * (rh + gap);
    const rowBg = off ? withAlpha(pal.ink, 0.05) : pal.surface;
    const parts: Obj[] = [c.rect(g.M, y, g.w, rh, rowBg, `Row ${i + 1}`, { radius: 1.6 * u, ...(off ? {} : { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.6 * u } }) })];
    const dw = 15 * u, dbg = off ? mix(pal.ink, pal.bg, 0.75) : i % 2 ? pal.accent2 : pal.accent;
    parts.push(c.rect(g.M, y, dw, rh, dbg, `Day block ${i + 1}`, { radius: 1.6 * u }));
    const dt = T(c, day ?? '', { x: g.M, y: y, w: dw, size: 3.2 * u, name: `Day ${i + 1}`, color: rd(dbg, i % 2 ? pal.onAccent2 ?? '#111111' : pal.onAccent), align: 'center', face: of(c, k.labels?.df, 'teko'), maxLines: 1 });
    dt.y = Math.round(y + (rh - dt.h) / 2);
    parts.push(dt);
    const tt = T(c, title ?? '', { x: g.M + dw + 3 * u, y: y, w: g.w - dw - 22 * u, size: 3.2 * u, name: `Show ${i + 1}`, color: rd(rowBg === pal.surface ? pal.surface : pal.bg, off ? pal.muted : pal.ink), face: { ...c.fp.body, weight: 700 }, maxLines: 1 });
    tt.y = Math.round(y + (rh - tt.h) / 2);
    parts.push(tt);
    const tm = T(c, time ?? '', { x: W - g.M - 18 * u, y, w: 15 * u, size: 2.5 * u, role: 'label', name: `Time ${i + 1}`, color: rd(rowBg === pal.surface ? pal.surface : pal.bg, off ? pal.muted : pal.ink), align: 'right', maxLines: 1 });
    tm.y = Math.round(y + (rh - tm.h) / 2);
    parts.push(tm);
    if (icons[i] && !off) parts.push(c.icon(icons[i]!, W - g.M - 2.6 * u - 0.1, y + rh / 2 - 1.3 * u, 2.6 * u, push(pal.accent, pal.surface, 3), `Row icon ${i + 1}`));
    an(group(c, parts, `Schedule row ${i + 1}`), E('pan', 800 + i * 160, 500));
  });
  const ly = g.bot - 4 * u;
  an(c.ellipse(g.M, ly + 0.4 * u, 2.4 * u, 2.4 * u, '#ef4444', 'Live dot'), E('pop', 2300, 400), loop('pulse', 1000));
  an(tx(c, k.handle, { x: g.M + 4 * u, y: ly, w: g.w - 4 * u, size: 2.5 * u, name: 'Handle', color: pal.muted, role: 'label', maxLines: 1 }), E('fade', 2300, 400));
  fin(c, k, 7500);
}

/** Gamepad promo: our own controller drawing (grips, d-pad, buttons, sticks) with headline, offer and CTA. */
export function o5Controller(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(rad(0.5, 0.62, 0.75, mix(pal.bg2, pal.accent, 0.18), pal.bg));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 26, 32, 40) * u, align: 'center', face: of(c, k.labels?.hf, 'kanit'), size: by(g, 8.6, 9.2, 10), sub: k.sub, delay: 200, maxLines: 3 });
  // bottom block (built bottom-up): handle, CTA, note, offer
  const hy = g.bot - 3.2 * u;
  sign(c, g, k.handle, { align: 'center', delay: 2500, y: hy });
  const ctaY = hy - 3 * u - 6.4 * u;
  if (k.cta) cta(c, k.cta, g.cx, ctaY, { anchor: 'center', delay: 2300 });
  let yb = k.cta ? ctaY - 2.6 * u : hy - 2 * u;
  const note = tx(c, k.note, { x: g.M, y: 0, w: g.w, size: 2.6 * u, name: 'Note', color: pal.muted, align: 'center', maxLines: 2 });
  if (note) { note.y = Math.round(yb - note.h); yb = note.y - 1.4 * u; an(note, E('fade', 1800, 500)); }
  const offer = k.price ? tx(c, k.price, { x: g.M, y: 0, w: g.w, size: by(g, 5.4, 6, 7) * u, name: 'Offer', color: push(pal.accent, pal.bg, 3), align: 'center', face: of(c, k.labels?.hf, 'kanit'), maxLines: 1 }) : null;
  if (offer) { offer.y = Math.round(yb - offer.h); yb = offer.y; an(offer, E('pop', 1600, 500)); }
  // controller fitted between the headline and the offer
  const gapC = by(g, 4, 6, 9) * u;
  const avail = yb - hb.bottom - 2 * gapC;
  const cw = Math.min(by(g, 64, 74, 80) * u, avail / 0.56), ch = cw * 0.56;
  const cx0 = g.cx - cw / 2;
  const cy0 = hb.bottom + gapC + (avail - ch) / 2;
  const body = `M${cw * 0.24} 0H${cw * 0.76}C${cw * 0.93} 0 ${cw} ${ch * 0.25} ${cw} ${ch * 0.6}C${cw} ${ch * 0.95} ${cw * 0.9} ${ch} ${cw * 0.82} ${ch}C${cw * 0.74} ${ch} ${cw * 0.7} ${ch * 0.86} ${cw * 0.64} ${ch * 0.74}H${cw * 0.36}C${cw * 0.3} ${ch * 0.86} ${cw * 0.26} ${ch} ${cw * 0.18} ${ch}C${cw * 0.1} ${ch} 0 ${ch * 0.95} 0 ${ch * 0.6}C0 ${ch * 0.25} ${cw * 0.07} 0 ${cw * 0.24} 0Z`;
  const parts: Obj[] = [];
  parts.push(c.path(cx0, cy0 + 1.5 * u, cw, ch, body, withAlpha('#000000', 0.25), 'Controller shadow'));
  parts.push(c.path(cx0, cy0, cw, ch, body, lin(160, mix(pal.surface, '#ffffff', 0.1), mix(pal.surface, '#000000', 0.12)), 'Controller body', { stroke: { c: withAlpha(pal.ink, 0.25), w: 0.3 * u } }));
  const dp = ch * 0.34;
  parts.push(c.path(cx0 + cw * 0.17, cy0 + ch * 0.22, dp, dp, plusD(dp, 0.32), mix(pal.ink, pal.surface, 0.25), 'D-pad'));
  const bd = ch * 0.12, bx = cx0 + cw * 0.73, byy = cy0 + ch * 0.38;
  const bcol = [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.35), mix(pal.accent2, '#000000', 0.2)];
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], i) => parts.push(c.ellipse(bx + dx! * bd * 1.1 - bd / 2, byy + dy! * bd * 1.1 - bd / 2, bd, bd, bcol[i]!, `Button ${i + 1}`)));
  const sd = ch * 0.24;
  for (const [i, sx] of [[0, 0.36], [1, 0.64]] as const) {
    parts.push(c.ellipse(cx0 + cw * sx - sd / 2, cy0 + ch * 0.54 - sd / 2, sd, sd, mix(pal.ink, pal.surface, 0.3), `Stick ${i + 1}`));
    parts.push(c.ellipse(cx0 + cw * sx - sd * 0.32, cy0 + ch * 0.54 - sd * 0.32, sd * 0.64, sd * 0.64, mix(pal.ink, pal.surface, 0.5), `Stick top ${i + 1}`));
  }
  parts.push(c.rect(cx0 + cw * 0.45, cy0 + ch * 0.2, cw * 0.1, ch * 0.07, pal.accent, 'Light bar', { radius: ch * 0.035 }));
  an(group(c, parts, 'Gamepad'), E('rise', 800, 800), loop('hop', 2600));
  fin(c, k, 7000);
}

/** Versus match card: diagonal split, two shield crests with monograms, VS burst, match time. */
export function o5Versus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const vivid = (col: string, fb: string) => (contrast(col, '#ffffff') >= 2.6 ? push(col, '#ffffff', 4.6) : fb);
  const cA = vivid(pal.accent, k.labels?.ca ?? '#c2410c'), cB = vivid(pal.dark ? pal.accent2 : mix(pal.ink, pal.accent2, 0.25), k.labels?.cb ?? '#1e40af');
  c.bg(pal.bg);
  const vert = g.story;
  const halfA = vert ? poly([[0, 0], [W, 0], [W, H * 0.44], [0, H * 0.56]]) : poly([[0, 0], [W * 0.58, 0], [W * 0.42, H], [0, H]]);
  const halfB = vert ? poly([[0, H * 0.56], [W, H * 0.44], [W, H], [0, H]]) : poly([[W * 0.58, 0], [W, 0], [W, H], [W * 0.42, H]]);
  an(c.path(0, 0, W, H, halfA, lin(vert ? 180 : 135, cA, mix(cA, '#000000', 0.3)), 'Side A'), E(vert ? 'drop' : 'pan', 0, 700));
  an(c.path(0, 0, W, H, halfB, lin(vert ? 0 : 315, cB, mix(cB, '#000000', 0.35)), 'Side B'), E(vert ? 'rise' : 'pan-right', 0, 700));
  an(c.path(0, 0, W, H, slashes(W, H, 30, 0.1), withAlpha('#ffffff', 0.05), 'Speed lines'), E('fade', 300, 600));
  const teams = (k.items ?? ['North Owls|NO', 'Ember Fox|EF']).slice(0, 2).map((s) => { const [n, m] = s.split('|'); return { n: n!, m: m ?? n!.slice(0, 2).toUpperCase() }; });
  const sw = by(g, 30, 32, 28) * u, sh = sw * 1.15;
  const shield = (w: number, h: number) => `M${w / 2} 0L${w} ${h * 0.14}V${h * 0.5}C${w} ${h * 0.78} ${w * 0.72} ${h * 0.92} ${w / 2} ${h}C${w * 0.28} ${h * 0.92} 0 ${h * 0.78} 0 ${h * 0.5}V${h * 0.14}Z`;
  const pos = vert
    ? [[g.cx - sw / 2, g.top + 8 * u], [g.cx - sw / 2, H * 0.53]]
    : [[W * 0.25 - sw / 2, H * by(g, 0.3, 0.32, 0.3)], [W * 0.75 - sw / 2, H * by(g, 0.3, 0.32, 0.3)]];
  teams.forEach((t, i) => {
    const [x, y] = pos[i]! as [number, number];
    const col = i ? cB : cA;
    const p: Obj[] = [];
    p.push(c.path(x, y, sw, sh, shield(sw, sh), '#ffffff', `Crest ${i + 1} edge`, { shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1 * u, blur: 3 * u } }));
    p.push(c.path(x + 1.6 * u, y + 1.6 * u, sw - 3.2 * u, sh - 3.2 * u, shield(sw - 3.2 * u, sh - 3.2 * u), mix(col, '#000000', 0.15), `Crest ${i + 1}`));
    const mt = T(c, t.m, { x: x + 2 * u, y: y + sh * 0.26, w: sw - 4 * u, size: sw * 0.32, name: `Monogram ${i + 1}`, color: '#ffffff', align: 'center', face: of(c, k.labels?.mf, 'ops'), maxLines: 1 });
    p.push(mt);
    an(group(c, p, `Crest group ${i + 1}`), E('pop', 600 + i * 400, 600));
    const nm = T(c, t.n, { x: vert ? g.M : x - 6 * u, y: y + sh + 2.4 * u, w: vert ? g.w : sw + 12 * u, size: 3.6 * u, name: `Team name ${i + 1}`, color: '#ffffff', align: 'center', face: of(c, k.labels?.hf, 'teko'), maxLines: 1 });
    an(nm, E('rise', 900 + i * 400, 500));
  });
  const D = by(g, 20, 22, 22) * u, vx = g.cx - D / 2, vy = vert ? H / 2 - D / 2 : pos[0]![1]! + sh / 2 - D / 2;
  an(c.path(vx, vy, D, D, burst(D, 14, 0.78), pal.accent2 === cB ? '#ffffff' : pal.accent2, 'VS burst', { shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 0.8 * u, blur: 2 * u } }), E('stomp', 1500, 500), loop('pulse', 1400));
  const vbg = pal.accent2 === cB ? '#ffffff' : pal.accent2;
  const vs = T(c, 'VS', { x: vx, y: vy, w: D, size: D * 0.34, name: 'VS', color: rd(vbg, '#111111'), align: 'center', face: OF.ops(), maxLines: 1 });
  vs.y = Math.round(vy + (D - vs.h) / 2);
  an(vs, E('stomp', 1600, 500));
  // header + footer on a dark band
  const top = tx(c, k.kicker, { x: g.M, y: vert ? g.top : g.M, w: g.w, size: 2.6 * u, name: 'Kicker', color: '#ffffff', align: vert ? 'center' : 'left', role: 'label', maxLines: 1 });
  an(top, E('fade', 200, 500));
  const bandH = by(g, 17, 19, 16) * u, bandY = vert ? g.bot - bandH : H - bandH - (g.tall ? 4 * u : 3 * u);
  an(c.rect(g.M, bandY, g.w, bandH, withAlpha('#000000', 0.55), 'Info band', { radius: 2 * u }), E('rise', 2000, 500));
  const hd = T(c, k.head, { x: g.M + 3 * u, y: bandY + 2 * u, w: g.w - 6 * u, size: 4.4 * u, name: 'Headline', color: '#ffffff', align: 'center', face: of(c, k.labels?.hf, 'teko'), maxLines: 1 });
  an(hd, E('rise', 2100, 500));
  an(tx(c, [k.date, k.time].filter(Boolean).join('  ·  '), { x: g.M + 3 * u, y: hd.y + hd.h + 1 * u, w: g.w - 6 * u, size: 2.6 * u, name: 'Match time', color: '#e5e7eb', align: 'center', role: 'label', maxLines: 1 }), E('fade', 2300, 500));
  fin(c, k, 6500);
}
