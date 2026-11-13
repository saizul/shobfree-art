/**
 * W6-H save-the-date layouts (6 x 4 postcard, landscape): arched photo split, week strip, giant numerals, destination
 * map, taped polaroids, boarding pass, laurel wreath, foil frame. Original compositions and art (w6h-kit).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  hs, tx, namesT, foil, foilText, rd, rdL, wash, branch, laurel, blossom, octRing, confetti, divider, grain, end, an, E, loop, withAlpha, mix, circ, circH, poly, rr,
  pic, frame, archM, hair, vhair, NONE, stem, qpts, tapeD, split2, type Pt,
} from './w6h-kit.ts';
import type { TextObj } from '@art/schema';

const ini = (k: Copy) => k.labels?.mono ?? split2(k.head).map((x) => x[0]).join('');
const L = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;

/** Right-hand text column for landscape save the dates: script title, names, date line, place, note. */
function stdCol(c: Ctx, s: ReturnType<typeof hs>, k: Copy, x: number, w: number, y0: number, y1: number, o: { bg?: string; align?: TextObj['align']; title?: boolean; delay?: number; ns?: number } = {}) {
  const u = c.u, t = s.t, bg = o.bg ?? t.bg, al = o.align ?? 'center';
  const res = c.fitStack((kk) => [
    o.title !== false ? tx(c, k.kicker ?? 'Save the date', { x, y: 0, w, size: 10.5 * kk, face: s.y.s, color: rdL(t.accent, bg), name: 'Save the date', align: al, lines: 1 }) : null,
    namesT(c, s, k.head, { x, y: 0, w, size: (o.ns ?? 7) * kk, face: s.y.h, stacked: false, color: rd(t.ink, bg), amp: rd(t.accent, bg), align: al, lines: 2, ampK: 0.8 }),
    tx(c, k.date, { x, y: 0, w, size: Math.max(2.6, 3 * kk), face: s.y.l, color: rd(t.ink, bg), name: 'Date', align: al, lines: 2 }),
    tx(c, k.place, { x, y: 0, w, size: Math.max(2.6, 2.9 * kk), face: s.y.b, color: rd(t.muted, bg), name: 'Place', align: al, lines: 2 }),
    tx(c, k.note ?? 'Formal invitation to follow', { x, y: 0, w, size: Math.max(2.6, 2.8 * kk), face: s.y.i, color: rd(t.muted, bg), name: 'Note', align: al, lines: 2 }),
  ], { y0, y1, gap: (kk) => [2.4 * u * kk, 2.6 * u * kk, 1.2 * u * kk, 2 * u * kk], anchor: 'middle' });
  const objs = c.page.objects.filter((ob) => ['Save the date', 'Names', 'Date', 'Place', 'Note'].includes(ob.name ?? ''));
  objs.forEach((ob, i) => an(ob, E(i === 0 ? 'rise' : 'fade', (o.delay ?? 500) + i * 250, 700)));
  return res;
}

/** Arched photo split: photo (or drop-in frame) in a tall arch on the left, text column on the right. */
export function s6Arch(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const aw = W * 0.36, ah = H - 16 * u, ax = 9 * u, ay = 8 * u;
  an(c.path(ax + 2 * u, ay + 2 * u, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, t.bg2, 'Arch shadow'), E('fade', 0, 600));
  an(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), E('rise', 200, 900));
  an(c.path(ax - 1.4 * u, ay - 1.4 * u, aw + 2.8 * u, ah + 1.4 * u, `M0 ${(ah + 1.4 * u).toFixed(1)}V${((aw + 2.8 * u) / 2).toFixed(1)}A${((aw + 2.8 * u) / 2).toFixed(1)} ${((aw + 2.8 * u) / 2).toFixed(1)} 0 0 1 ${(aw + 2.8 * u).toFixed(1)} ${((aw + 2.8 * u) / 2).toFixed(1)}V${(ah + 1.4 * u).toFixed(1)}`, NONE, 'Arch outline', { stroke: { c: t.accent, w: 0.25 * u } }), E('fade', 400, 600));
  const x = ax + aw + 10 * u;
  stdCol(c, s, k, x, W - x - 9 * u, 9 * u, H - 9 * u);
  end(c, k, 7000);
}

/** Week strip: the wedding week as seven day cells with the day ringed and a heart. */
export function s6Week(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 9 * u;
  const st = tx(c, k.kicker ?? 'Save the date', { x: M, y: M, w: W - 2 * M, size: 9, face: s.y.s, color: rdL(t.accent, t.bg), name: 'Save the date', lines: 1 })!;
  an(st, E('rise', 100, 800));
  const nm = namesT(c, s, k.head, { x: M, y: st.y + st.h + 1 * u, w: W - 2 * M, size: 5.4, face: s.y.h, stacked: false, lines: 1, ampK: 0.8 })!;
  an(nm, E('fade', 400, 700));
  const days = L(k, 'days', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun').split(',');
  const nums = L(k, 'nums', '7,8,9,10,11,12,13').split(',');
  const hit = Number(L(k, 'hit', '5'));
  const cy = nm.y + nm.h + 6 * u, cw = (W - 2 * M) / 7, ch = 21 * u;
  an(hair(c, M, cy, W - 2 * M, t.line, 'Week rule top'), E('wipe', 600, 600));
  an(hair(c, M, cy + ch, W - 2 * M, t.line, 'Week rule bottom'), E('wipe', 650, 600));
  days.forEach((d, i) => {
    const x = M + i * cw, on = i === hit;
    if (on) an(c.circle(x + cw / 2, cy + ch * 0.62, 6.5 * u, t.accent, 'Day ring'), E('pop', 1300, 600), loop('pulse', 1600));
    const a = tx(c, d, { x, y: cy + 1.8 * u, w: cw, size: 2.6, face: s.y.l, color: on ? rd(t.accent, t.bg) : t.muted, name: `Weekday ${i + 1}`, lines: 1 })!;
    const b = tx(c, nums[i], { x, y: cy + ch * 0.62 - 3 * u, w: cw, size: 6, face: s.y.n, color: on ? rd(t.onAccent, t.accent, 3) : t.ink, name: `Day ${i + 1}`, lines: 1 })!;
    b.y = Math.round((cy + ch * 0.62 - b.h / 2) * 100) / 100;
    an([a, b], E('fade', 800 + i * 70, 400));
  });
  const ft = tx(c, [L(k, 'month'), k.place].filter(Boolean).join('  ·  '), { x: M, y: cy + ch + 3.5 * u, w: W - 2 * M, size: 2.8, face: s.y.l, color: t.ink, name: 'Month and place', lines: 1 })!;
  const nt = tx(c, k.note ?? 'Formal invitation to follow', { x: M, y: ft.y + ft.h + 1 * u, w: W - 2 * M, size: 2.8, face: s.y.i, color: t.muted, name: 'Note', lines: 1 });
  an([ft, nt], E('fade', 1500, 500));
  const bot = (nt ?? ft).y + (nt ?? ft).h, dy = (H - M - bot) / 2;
  for (const o of c.page.objects) o.y = Math.round((o.y + dy) * 100) / 100;
  end(c, k, 7000);
}

/** Giant numerals: the date across the card in huge type, script names crossing it. */
export function s6Numerals(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const M = 7 * u;
  const big = tx(c, L(k, 'nums', '06.12.27'), { x: M, y: H * 0.2, w: W - 2 * M, size: 34, face: s.y.n, color: t.ink, name: 'Date numerals', lines: 1 })!;
  an(big, E('rise', 100, 900));
  const nm = namesT(c, s, k.head, { x: M, y: big.y + big.h + 1 * u, w: W - 2 * M, size: 12, face: s.y.s, stacked: false, color: rdL(t.accent, t.bg), amp: rdL(t.accent, t.bg), lines: 1, ampK: 0.7 })!;
  an(nm, E('fade', 700, 900));
  const kk = tx(c, k.kicker ?? 'Save the date', { x: M, y: M, w: W - 2 * M, size: 2.8, face: s.y.l, color: t.muted, name: 'Kicker', lines: 1 });
  an(kk, E('fade', 300, 500));
  const pl = tx(c, [k.place, k.note].filter(Boolean).join('  ·  '), { x: M, y: H - M - 3.5 * u, w: W - 2 * M, size: 2.8, face: s.y.l, color: t.ink, name: 'Place', lines: 1 });
  an(pl, E('fade', 1200, 500));
  end(c, k, 6500);
}

/** Destination map: stylised coastline, dashed route to a pin, text column on the right. */
export function s6Map(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const mw = W * 0.5;
  an(c.rect(0, 0, mw, H, mix(t.accent2, t.bg, 0.55), 'Sea'), E('fade', 0, 600));
  let waves = '';
  for (let y = 6 * u; y < H; y += 7 * u) for (let x = 3 * u + ((y / u) % 14 ? 0 : 3 * u); x < mw - 4 * u; x += 10 * u) waves += `M${x.toFixed(1)} ${y.toFixed(1)}q${(1.5 * u).toFixed(1)} ${(-1 * u).toFixed(1)} ${(3 * u).toFixed(1)} 0q${(1.5 * u).toFixed(1)} ${(1 * u).toFixed(1)} ${(3 * u).toFixed(1)} 0`;
  an(c.path(0, 0, mw, H, waves, NONE, 'Sea waves', { stroke: { c: withAlpha(t.accent, 0.35), w: 0.2 * u, cap: 'round' } }), E('fade', 200, 600));
  const land: Pt[] = [[mw * 0.3, 0], [mw * 0.42, H * 0.2], [mw * 0.36, H * 0.36], [mw * 0.55, H * 0.5], [mw * 0.48, H * 0.7], [mw * 0.62, H * 0.86], [mw * 0.58, H], [mw, H], [mw, 0]];
  an(c.path(0, 0, mw, H, poly(land), t.bg2, 'Coastline'), E('fade', 300, 700));
  an(c.path(mw * 0.08, H * 0.6, mw * 0.18, H * 0.16, poly([[0, H * 0.08], [mw * 0.06, 0], [mw * 0.18, H * 0.04], [mw * 0.14, H * 0.16], [mw * 0.03, H * 0.14]]), t.bg2, 'Island'), E('fade', 400, 600));
  const route = qpts([mw * 0.14, H * 0.66], [mw * 0.2, H * 0.2], [mw * 0.62, H * 0.3], 30);
  let dash = '';
  for (let i = 0; i < route.length - 1; i += 2) dash += stem([route[i]!, route[i + 1]!], 0.45 * u);
  an(c.path(0, 0, mw, H, dash, t.accent, 'Route'), E('wipe', 700, 900));
  const px = mw * 0.62, py = H * 0.3;
  an([c.path(px - 3 * u, py - 8 * u, 6 * u, 8 * u, `M${3 * u} ${8 * u}C${-1 * u} ${4 * u} 0 0 ${3 * u} 0C${6 * u} 0 ${7 * u} ${4 * u} ${3 * u} ${8 * u}Z` + circH(3 * u, 3 * u, 1.2 * u), t.accent, 'Map pin'), c.ellipse(px - 2 * u, py - 0.5 * u, 4 * u, 1.2 * u, withAlpha(t.ink, 0.2), 'Pin shadow')], E('drop', 1300, 600), loop('hop', 2400));
  const lab = tx(c, L(k, 'spot', ''), { x: px - 18 * u, y: py + 2 * u, w: 36 * u, size: 2.6, face: s.y.l, color: rd(t.ink, t.bg2), name: 'Map label', lines: 1 });
  an(lab, E('fade', 1500, 500));
  stdCol(c, s, k, mw + 8 * u, W - mw - 16 * u, 8 * u, H - 8 * u, { delay: 600 });
  end(c, k, 7000);
}

/** Taped polaroids: two tilted instant-photo frames (drop-in) on the left, text on the right. */
export function s6Polaroid(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  an(grain(c, t.ink, 900, 0.05), E('fade', 0, 500));
  const pw = W * 0.24, ph = pw * 1.2, sh = { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2.4 * u };
  const P = [[7 * u, 10 * u, -6], [7 * u + pw * 0.72, 22 * u, 5]] as const;
  P.forEach(([x, y, r0], i) => {
    an(c.rect(x, y, pw, ph, '#fbfaf6', `Polaroid ${i + 1}`, { rot: r0, shadow: sh }), E('drop', 200 + i * 300, 700));
    an(frame(c, x + pw * 0.07, y + pw * 0.07, pw * 0.86, pw * 0.86, 'rect', i ? 'none' : k.labels?.ph ?? 'none', { name: `Photo frame ${i + 1}`, rot: r0 }), E('fade', 400 + i * 300, 600));
    an(c.path(x + pw * 0.3, y - 2 * u, pw * 0.4, 4 * u, tapeD(pw * 0.4, 4 * u), withAlpha(t.accent2, 0.75), `Tape ${i + 1}`, { rot: r0 }), E('fade', 600 + i * 300, 400));
  });
  const cap = tx(c, L(k, 'caption', 'us, always'), { x: P[1][0], y: P[1][1] + ph - pw * 0.24, w: pw, size: 3.6, face: s.y.s, color: '#3a3530', name: 'Polaroid caption', lines: 1, extra: { rot: 5 } });
  if (cap) { c.overlapOk.add(cap.id); an(cap, E('fade', 1100, 500)); }
  const x = W * 0.58;
  an(c.rect(x - 3 * u, 8 * u, W - x - 5 * u, H - 16 * u, t.bg, 'Text panel', { radius: 1 * u }), E('fade', 300, 500));
  stdCol(c, s, k, x, W - x - 11 * u, 12 * u, H - 12 * u, { delay: 800 });
  end(c, k, 7000);
}

/** Boarding pass: ticket with a perforated stub, flight-style fields and a decorative barcode. */
export function s6Boarding(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg2);
  const m = 7 * u, tw = W - 2 * m, th = H - 2 * m, sx = m + tw * 0.72;
  an(c.rect(m, m, tw, th, t.surface, 'Ticket', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 0, 700));
  an(c.rect(m, m, tw, 13 * u, t.accent, 'Ticket header', { radius: 2 * u }), E('wipe', 200, 700));
  an(c.rect(m, m + 8 * u, tw, 5 * u, t.accent, 'Ticket header base'), E('wipe', 200, 700));
  let perf = '';
  for (let y = m + 15 * u; y < m + th - 2 * u; y += 2.4 * u) perf += circ(sx, y, 0.45 * u);
  an(c.path(0, 0, W, H, perf, t.bg2, 'Perforation'), E('fade', 500, 400));
  const on = rd(t.onAccent, t.accent);
  const ht = tx(c, k.kicker ?? 'Save the date  ·  Boarding pass', { x: m + 5 * u, y: m + 4 * u, w: tw * 0.7, size: 3, face: s.y.l, color: on, name: 'Header', align: 'left', lines: 1 });
  an(ht, E('fade', 400, 500));
  const nm = namesT(c, s, k.head, { x: m + 5 * u, y: m + 18 * u, w: sx - m - 10 * u, size: 7, face: s.y.h, stacked: false, align: 'left', lines: 2, ampK: 0.8 })!;
  an(nm, E('rise', 600, 700));
  const fields = (k.items ?? []).map((x) => x.split('|').map((p) => p.trim()));
  const fw = (sx - m - 10 * u) / 3;
  fields.slice(0, 6).forEach(([l, v], i) => {
    const x = m + 5 * u + (i % 3) * fw, y = nm.y + nm.h + 5 * u + Math.floor(i / 3) * 14 * u;
    const a = tx(c, l, { x, y, w: fw - 2 * u, size: 2.6, face: s.y.l, color: rd(t.accent, t.surface), name: `Field label ${i + 1}`, align: 'left', lines: 1 })!;
    const b = tx(c, v, { x, y: a.y + a.h + 0.6 * u, w: fw - 2 * u, size: 3.6, face: s.y.b, color: t.ink, name: `Field ${i + 1}`, align: 'left', lines: 2 });
    an([a, b], E('fade', 900 + i * 120, 400));
  });
  const stx = sx + 4 * u, stw = m + tw - stx - 4 * u;
  const big = tx(c, L(k, 'code', 'I DO'), { x: stx, y: m + 18 * u, w: stw, size: 8, face: s.y.n, color: t.ink, name: 'Stub code', align: 'left', lines: 1 });
  const sd = tx(c, L(k, 'short', k.date ?? ''), { x: stx, y: (big?.y ?? 0) + (big?.h ?? 0) + 2 * u, w: stw, size: 2.8, face: s.y.l, color: t.muted, name: 'Stub date', align: 'left', lines: 2 });
  an([big, sd], E('fade', 1200, 500));
  let bars = '';
  for (let x = 0; x < stw; x += 0.9 * u) { const bw = (c.r() < 0.5 ? 0.3 : 0.6) * u; bars += rr(x, 0, bw, 9 * u, 0); }
  an(c.path(stx, m + th - 15 * u, stw, 9 * u, bars, t.ink, 'Barcode'), E('wipe', 1400, 600));
  const nt = tx(c, k.note ?? 'Invitation to follow', { x: m + 5 * u, y: m + th - 7 * u, w: sx - m - 10 * u, size: 2.6, face: s.y.i, color: t.muted, name: 'Note', align: 'left', lines: 1 });
  an(nt, E('fade', 1600, 400));
  end(c, k, 6500);
}

/** Laurel wreath: a full leaf wreath around initials on the left, text column on the right. */
export function s6Wreath(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(wash(c, 0, 0, W * 0.5, H, t.wash, 3, 0.45), E('fade', 0, 800));
  const cx = W * 0.26, cy = H / 2, R = H * 0.3;
  an(c.path(0, 0, W, H, laurel(cx, cy, R, Math.PI * 0.55, Math.PI * 1.45, 14, 4 * u) + laurel(cx, cy, R, Math.PI * 0.45, -Math.PI * 0.45, 14, 4 * u), t.leaf, 'Laurel wreath'), E('fade', 200, 900), loop('breathe', 3000));
  for (const a of [Math.PI * 0.5, Math.PI * 1.5]) an(c.path(cx + Math.cos(a) * R - 2.5 * u, cy + Math.sin(a) * R - 2.5 * u, 5 * u, 5 * u, blossom(5 * u), t.accent2, 'Wreath blossom'), E('pop', 700, 500));
  const mono = tx(c, ini(k).replace(/(.)(.)/, '$1 & $2'), { x: cx - R * 0.7, y: cy - 6 * u, w: R * 1.4, size: 9, face: s.y.h, color: t.ink, name: 'Initials', lines: 1 });
  if (mono) { mono.y = Math.round((cy - mono.h / 2) * 100) / 100; an(mono, E('pop', 900, 600)); }
  const x = W * 0.54;
  stdCol(c, s, k, x, W - x - 8 * u, 8 * u, H - 8 * u, { delay: 700 });
  end(c, k, 7000);
}

/** Foil frame: dark ground, foil double frame with corner fans, centred formal save the date. */
export function s6Foil(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const m = 5 * u, F = foil(t);
  an([c.path(m, m, W - 2 * m, H - 2 * m, octRing(W - 2 * m, H - 2 * m, 6 * u, 0.3 * u), F, 'Foil frame'), c.path(m + 1.6 * u, m + 1.6 * u, W - 2 * m - 3.2 * u, H - 2 * m - 3.2 * u, octRing(W - 2 * m - 3.2 * u, H - 2 * m - 3.2 * u, 5.2 * u, 0.14 * u), F, 'Foil frame inner')], E('fade', 0, 800));
  an(c.path(0, 0, W, H, confetti(c, W, H, 30, 1 * u, { x: W * 0.15, y: H * 0.12, w: W * 0.7, h: H * 0.76 }), withAlpha(t.foil[1], 0.6), 'Gold flecks'), E('fade', 300, 700));
  const r = stdCol(c, s, k, W * 0.15, W * 0.7, 10 * u, H - 10 * u, { bg: t.bg, delay: 500, ns: 6 });
  void r;
  const nm = c.page.objects.find((o) => o.name === 'Names');
  if (nm && nm.type === 'text') nm.fill = foilText(t);
  end(c, k, 7000);
}

void branch; void divider; void vhair; void hair; void rr; void blossom;
