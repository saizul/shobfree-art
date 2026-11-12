/**
 * W4-J real-estate layouts: just listed, open house, sold, listing flyer, neighbourhood map, price drop.
 * Photos come from the CC0 interior / city set; text always sits on solid panels.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { L, T, avatar, brandRow, fx, hf, lab, mapArt, mix, on, parts, pill, pinD, pp, qrish, readable, ring, soft, stk, th, vc, withAlpha, house, dotsD } from './w4j-kit.ts';

const ROOMS = ['interior-01', 'interior-02', 'interior-03', 'interior-04', 'interior-05', 'interior-06', 'interior-07'];
/** Room photo id for slot i (real rooms only, never the still-life chairs); explicit labels.photo wins. */
function room(c: Ctx, k: Copy, i = 0): string {
  const hint = k.labels?.photo;
  if (hint && hint !== 'interior') return hint;
  const seed = [...c.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return ROOMS[(seed + i * 3) % ROOMS.length]!;
}

/** Spec row: beds / baths / area icons with values. */
function specs(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, col: string, icol: string): Obj[] {
  const sp = [['lucide:bed-double', lab(k, 'beds')], ['lucide:bath', lab(k, 'baths')], ['lucide:ruler', lab(k, 'area')], ['lucide:car', lab(k, 'parking')]].filter((s) => s[1]) as [string, string][];
  const out: Obj[] = [];
  const cw = w / Math.max(1, sp.length);
  sp.forEach(([ic, v], i) => {
    const xx = x + i * cw;
    out.push(c.icon(ic, xx, y, size * 1.3, icol, 'Spec icon'));
    out.push(vc(c.text(v, { x: xx + size * 1.8, y: 0, w: cw - size * 2, size, name: 'Spec', color: col, maxLines: 1 }), y + size * 0.65));
  });
  return out;
}

/** Agent strip: monogram, name, role, phone. */
function agent(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, ink: string, muted: string, bg: string): Obj[] {
  if (!k.name) return [];
  const r = size * 1.6;
  const out: Obj[] = [...avatar(c, x + r, y + r, r, k.name, bg)];
  const rr_ = (out[0]!.w) / 2;
  const a = c.text(k.name, { x: x + rr_ * 2 + size, y: 0, w: w - rr_ * 2 - size, size, role: 'head', name: 'Agent name', color: ink, maxLines: 1 });
  const b = c.text([k.role, k.phone].filter(Boolean).join('  ·  '), { x: a.x, y: 0, w: a.w, size: Math.max(size * 0.8, c.minFont), name: 'Agent details', color: muted, maxLines: 1 });
  const hh = a.h + b.h;
  a.y = y + rr_ - hh / 2; b.y = a.y + a.h;
  out.push(a, b);
  return out;
}

/** Just listed: big photo, label ribbon, white info panel with price, address and specs. */
export function j4Listed(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal;
  c.bg('#ffffff');
  const panelH = c.H * (F.tall ? 0.36 : F.port ? 0.4 : F.wide ? 1 : 0.42);
  const side = F.wide;
  const phB = side ? { x: 0, y: 0, w: c.W * 0.58, h: c.H } : { x: 0, y: 0, w: c.W, h: c.H - panelH + 4 * u };
  const img = c.photoBg(phB.x, phB.y, phB.w, phB.h, room(c, k));
  if (!img) c.rect(phB.x, phB.y, phB.w, phB.h, lin(150, p.deco, p.accent2), 'Photo fallback');
  const acc = p.dark ? p.accent : p.accent;
  const [rb] = pill(c, lab(k, 'ribbon', 'Just listed'), { x: F.M, y: F.M, size: 3 * u, bg: acc, color: p.onAccent, name: 'Ribbon', radius: 0.8 * u });
  void rb;
  const pb = side ? { x: c.W * 0.58, y: 0, w: c.W * 0.42, h: c.H } : { x: 0, y: c.H - panelH, w: c.W, h: panelH };
  const panel = p.dark ? p.bg : '#ffffff';
  c.rect(pb.x, pb.y, pb.w, pb.h, panel, 'Info panel', side ? {} : { radius: 0 });
  const pi = on(panel) === '#ffffff' ? '#ffffff' : '#16181d', pm = on(panel) === '#ffffff' ? mix('#ffffff', panel, 0.2) : '#4b5058';
  const ax = readable(p.accent, panel, 4.7);
  const M2 = side ? 5 * u : F.M;
  stk(c, pb.x + M2, pb.w - 2 * M2, pb.y + (side ? F.M : 4 * u), pb.y + pb.h - (side ? F.M : 3.5 * u), [
    { s: k.price, size: (F.tall ? 9 : 7.6) * u, role: 'head', color: pi, name: 'Price', lines: 1, face: hf(k) },
    { s: k.head, size: 3.6 * u, role: 'head', color: pi, name: 'Property title', lines: 2 },
    { s: k.place, size: 2.8 * u, color: pm, name: 'Address', lines: 2 },
  ], {
    anchor: side ? 'middle' : 'top', gap: 1.2 * u,
    extra: () => {
      const out: (Obj | Obj[])[] = [];
      out.push(specs(c, k, pb.x + M2, 0, pb.w - 2 * M2, Math.max(2.6 * u, c.minFont), pi, ax));
      if (k.name) out.push(agent(c, k, pb.x + M2, 0, pb.w - 2 * M2, Math.max(2.6 * u, c.minFont), pi, pm, p.accent));
      return out;
    },
  });
  if (k.brand && !side) brandRow(c, k, c.W - F.M, F.M, 4.2 * u, '#ffffff', p.accent, { align: 'right', scrim: withAlpha('#0b0c10', 0.6) });
  if (k.brand && side) brandRow(c, k, c.W - F.M, F.M, 4 * u, pi, p.accent, { align: 'right' });
}

/** Open house: arch photo, big date block, time, address. */
export function j4OpenHouse(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 5 * u, 0.25 * u), withAlpha(t.ink, 0.07), 'Deco dots');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const side = c.W >= c.H;
  const aw = side ? c.W * 0.42 : c.W * (F.tall ? 0.78 : 0.56);
  const ah = side ? c.H - 2 * F.M - 8 * u : Math.min(aw * 1.15, c.H * 0.46);
  const ax = side ? c.W - F.M - aw : (c.W - aw) / 2, ay = side ? F.M + 8 * u : F.M + 10 * u;
  c.rect(ax - 1.4 * u, ay - 1.4 * u, aw + 2.8 * u, ah + 2.8 * u, p.accent, 'Arch frame', { mask: { frame: 'arch' } });
  c.photo(ax, ay, aw, ah, 'arch', undefined, {}, room(c, k));
  const tb = side ? { x: F.M, y: F.M + 8 * u, w: c.W - aw - 3 * F.M, h: c.H - 2 * F.M - 8 * u } : { x: F.M, y: ay + ah + 4 * u, w: c.W - 2 * F.M, h: c.H - F.M - (ay + ah + 4 * u) };
  const al = side ? 'left' : 'center';
  stk(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: lab(k, 'top', 'Open house'), size: 3 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.date, size: (F.tall ? 10 : 8) * u, role: 'head', color: t.ink, name: 'Date', lines: 2, face: hf(k) },
    { s: k.time, size: 3.6 * u, role: 'head', color: t.ink, name: 'Time', lines: 1 },
    { s: k.place, size: 3 * u, color: t.muted, name: 'Address', lines: 2 },
    { s: [lab(k, 'beds'), lab(k, 'baths'), lab(k, 'area')].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.muted, name: 'Specs', lines: 1, role: 'label' },
  ], { anchor: 'middle', align: al as 'left', gap: 1.4 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: al === 'center' ? c.W / 2 : tb.x, y: 0, size: Math.max(2.5 * u, c.minFont), bg: p.accent, color: p.onAccent, anchor: al === 'center' ? 'center' : 'left', name: 'Call to action' })] : []) });
}

/** Sold: photo with a rotated SOLD stamp, thank-you line and agent strip. */
export function j4Sold(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal;
  const band = p.dark ? p.bg : mix(p.ink, '#000000', 0.15), bi = on(band);
  c.bg(band);
  const phH = c.H * (F.tall ? 0.6 : F.wide ? 1 : 0.62);
  const phW = F.wide ? c.W * 0.55 : c.W;
  const img = c.photoBg(0, 0, phW, phH, room(c, k));
  if (!img) c.rect(0, 0, phW, phH, lin(150, p.deco, p.accent2), 'Photo fallback');
  const sw = Math.min(phW * 0.62, 70 * u), sh = sw * 0.36, scx = phW / 2, scy = phH * 0.5;
  const stampCol = p.dark ? p.accent : '#d62839';
  c.rect(scx - sw / 2, scy - sh / 2, sw, sh, withAlpha('#ffffff', 0.92), 'Stamp', { rot: -12, radius: 1.4 * u, stroke: { c: stampCol, w: 1.1 * u } });
  c.rect(scx - sw / 2 + 2 * u, scy - sh / 2 + 2 * u, sw - 4 * u, sh - 4 * u, { t: 'none' }, 'Stamp inner line', { rot: -12, radius: 0.8 * u, stroke: { c: stampCol, w: 0.35 * u } });
  const stt = c.text(lab(k, 'stamp', 'Sold'), { x: scx - sw / 2 + 3 * u, y: 0, w: sw - 6 * u, size: sh * 0.62, role: 'head', name: 'Stamp text', color: readable(stampCol, '#ffffff', 4.7), align: 'center', maxLines: 1, upper: true, extra: { rot: -12 }, face: { font: 'anton', weight: 400, lineH: 1, ls: 0.08 } });
  vc(stt, scy);
  const tb = F.wide ? { x: phW + 5 * u, y: F.M, w: c.W - phW - 5 * u - F.M, h: c.H - 2 * F.M } : { x: F.M, y: phH + 3 * u, w: c.W - 2 * F.M, h: c.H - phH - 3 * u - F.M };
  stk(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: readable(p.accent, band, 4.7), name: 'Kicker' },
    { s: k.head, size: (F.tall ? 7.6 : 6.4) * u, role: 'head', color: bi, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.place, size: 2.8 * u, color: mix(bi, band, 0.18), name: 'Address', lines: 2 },
  ], { anchor: 'middle', gap: 1.2 * u, extra: () => [agent(c, k, tb.x, 0, tb.w, Math.max(2.6 * u, c.minFont), bi, mix(bi, band, 0.18), p.accent)] });
  if (k.brand) brandRow(c, k, F.M, F.M, 4.2 * u, '#ffffff', p.accent, { scrim: withAlpha('#0b0c10', 0.6) });
}

/** Listing flyer (A4/A5): hero + 3 thumbs, price block, features, description, agent + QR. */
export function j4ListingFlyer(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 6 * u, ink = '#16181d', muted = '#4b5058';
  c.bg('#ffffff');
  const band = p.dark ? p.bg : mix(p.ink, '#000000', 0.1), bi = on(band);
  c.rect(0, 0, c.W, 11 * u, band, 'Top bar');
  brandRow(c, k, M, 3.2 * u, 4.6 * u, bi, p.accent);
  vc(T(c, lab(k, 'ribbon', 'For sale'), c.W / 2, 0, c.W / 2 - M, 3 * u, readable(p.accent, band, 4.7), 'Status', { role: 'label', align: 'right', maxLines: 1 }), 5.5 * u);
  const heroY = 11 * u, heroH = c.H * 0.27;
  c.photo(0, heroY, c.W, heroH, 'none', undefined, {}, room(c, k));
  const tw = (c.W - 2 * M - 2 * 2 * u) / 3, ty = heroY + heroH + 2 * u, thH = tw * 0.48;
  for (let i = 0; i < 3; i++) c.photo(M + i * (tw + 2 * u), ty, tw, thH, 'rounded', undefined, {}, room(c, k, i + 1));
  const py = ty + thH + 3 * u;
  const priceBox = c.rect(M, py, c.W * 0.42 - M, 18 * u, p.accent, 'Price block', { radius: 1.6 * u });
  void priceBox;
  stk(c, M + 3 * u, c.W * 0.42 - M - 6 * u, py + 1.5 * u, py + 16.5 * u, [
    { s: lab(k, 'priceLabel', 'Asking price'), size: 2.4 * u, role: 'label', color: p.onAccent, name: 'Price label' },
    { s: k.price, size: 7 * u, role: 'head', color: p.onAccent, name: 'Price', lines: 1, face: hf(k) },
  ], { anchor: 'middle', gap: 0.6 * u });
  stk(c, c.W * 0.42 + 3 * u, c.W * 0.58 - M - 3 * u, py, py + 18 * u, [
    { s: k.head, size: 4.4 * u, role: 'head', color: ink, name: 'Property title', lines: 2 },
    { s: k.place, size: 2.8 * u, color: muted, name: 'Address', lines: 2 },
  ], { anchor: 'middle', gap: 1 * u });
  const sy = py + 21 * u;
  specs(c, k, M, sy, c.W - 2 * M, 3 * u, ink, readable(p.accent, '#ffffff', 4.7));
  const fy = sy + 6 * u;
  c.rect(M, fy - 1.5 * u, c.W - 2 * M, 0.15 * u, '#d4d6db', 'Divider');
  const feats = (k.items ?? []);
  const footH = 17 * u;
  const colW = (c.W - 2 * M - 4 * u) / 2;
  stk(c, M, colW, fy + 1 * u, c.H - footH - 2 * u, [
    { s: lab(k, 'aboutLabel', 'About the home'), size: 2.6 * u, role: 'label', color: readable(p.accent, '#ffffff', 4.7), name: 'Section label' },
    { s: k.body, size: 2.9 * u, color: muted, name: 'Description', lines: 10, lineH: 1.5 },
  ], { anchor: 'top', gap: 1.2 * u });
  stk(c, M + colW + 4 * u, colW, fy + 1 * u, c.H - footH - 2 * u, [
    { s: lab(k, 'featLabel', 'Features'), size: 2.6 * u, role: 'label', color: readable(p.accent, '#ffffff', 4.7), name: 'Section label' },
    ...feats.map((f) => ({ s: '•  ' + f, size: 2.9 * u, color: ink, name: 'Feature', lines: 2 })),
  ], { anchor: 'top', gap: 1 * u });
  const ay = c.H - footH;
  c.rect(0, ay, c.W, footH, mix(p.deco, '#ffffff', p.dark ? 0.85 : 0.5), 'Footer');
  agent(c, k, M, ay + footH / 2 - 5 * u, c.W * 0.6, 3 * u, ink, muted, p.accent);
  qrish(c, c.W - M - 13 * u, ay + footH / 2 - 6.5 * u, 13 * u, ink);
  if (k.web) vc(T(c, k.web, c.W * 0.5, 0, c.W * 0.5 - M - 17 * u, 2.4 * u, muted, 'Website', { align: 'right', maxLines: 1 }), ay + footH / 2);
}

/** Neighbourhood: stylised map with pins + list of nearby places with travel times. */
export function j4Neighborhood(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.28 : F.wide ? 0.4 : 0.3), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'top', gap: 1.4 * u });
  const places = (k.items ?? []).map(parts);
  const side = c.W > c.H * 1.2;
  const top = head.bottom + 3 * u, h = c.H - F.M - top;
  const mapB = side ? { x: c.W * 0.46, y: top, w: c.W * 0.54 - F.M, h } : { x: F.M, y: top, w: c.W - 2 * F.M, h: h * 0.52 };
  const listB = side ? { x: F.M, y: top, w: c.W * 0.42 - F.M, h } : { x: F.M, y: top + h * 0.56, w: c.W - 2 * F.M, h: h * 0.44 };
  c.rect(mapB.x, mapB.y, mapB.w, mapB.h, mix(p.deco, '#ffffff', p.dark ? 0.85 : 0.55), 'Map card', { radius: 2.4 * u });
  const [bl, roads, park, water] = mapArt(mapB.w - 4 * u, mapB.h - 4 * u, c.r);
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, bl!, withAlpha('#1f2937', 0.12), 'Map blocks');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, park!, '#86c79a', 'Map park');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, water!, '#93c5fd', 'Map water');
  c.path(mapB.x + 2 * u, mapB.y + 2 * u, mapB.w - 4 * u, mapB.h - 4 * u, roads!, '#ffffff', 'Map roads');
  const hs = Math.min(mapB.w, mapB.h) * 0.16;
  const hx = mapB.x + mapB.w * 0.45 - hs / 2, hy = mapB.y + mapB.h * 0.42 - hs / 2;
  c.circle(hx + hs / 2, hy + hs / 2, hs * 0.75, p.accent, 'Home marker', { shadow: soft(c, 0.25, 0.6, 1.6) });
  const hd = house(hs, hs);
  hd.forEach((d, i) => c.path(hx + hs * 0.15, hy + hs * 0.12, hs * 0.7, hs * 0.7, d, i >= 2 ? p.accent : p.onAccent, 'Home icon'));
  const pins: [number, number][] = [[0.18, 0.2], [0.78, 0.22], [0.82, 0.7], [0.2, 0.72], [0.56, 0.86]];
  const pw = hs * 0.4;
  places.slice(0, 5).forEach((_, i) => {
    const [fx_, fy_] = pins[i]!;
    const x = mapB.x + mapB.w * fx_, y = mapB.y + mapB.h * fy_;
    c.path(x - pw / 2, y - pw * 1.4, pw, pw * 1.4, pinD(pw, pw * 1.4), mix(p.ink, '#000000', 0.1), 'Map pin');
  });
  stk(c, listB.x, listB.w, listB.y, listB.y + listB.h, [], {
    anchor: 'middle', gap: 1.6 * u,
    extra: (s) => places.map((pl, i) => {
      const nb = 4.4 * u * s;
      const g: Obj[] = [c.circle(listB.x + nb / 2, nb / 2, nb / 2, mix(p.ink, '#000000', 0.1), 'Place number bg')];
      g.push(vc(c.text(String(i + 1), { x: listB.x, y: 0, w: nb, size: Math.max(2.2 * u * s, c.minFont), role: 'head', name: 'Place number', color: '#ffffff', align: 'center', maxLines: 1 }), nb / 2));
      g.push(vc(c.text(pl[0], { x: listB.x + nb + 2 * u, y: 0, w: listB.w * 0.62 - nb - 2 * u, size: Math.max(2.9 * u * s, c.minFont), role: 'head', name: 'Place name', color: t.ink, maxLines: 1 }), nb / 2));
      if (pl[1]) g.push(vc(c.text(pl[1], { x: listB.x + listB.w * 0.62, y: 0, w: listB.w * 0.38, size: Math.max(2.4 * u * s, c.minFont), name: 'Travel time', color: t.muted, align: 'right', maxLines: 1 }), nb / 2));
      return g;
    }),
  });
}

/** Price drop: circular photo, old price struck through, new price tag, arrow. */
export function j4PriceDrop(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'brand') as 'brand'));
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, t.dark ? withAlpha('#ffffff', 0.2) : p.ink);
  const side = F.wide;
  const R = side ? c.H * 0.36 : Math.min(c.W * 0.32, c.H * 0.2);
  const cx = side ? c.W * 0.73 : c.W / 2, cy = side ? c.H / 2 : F.M + 10 * u + R;
  c.path(cx - R - 2 * u, cy - R - 2 * u, 2 * R + 4 * u, 2 * R + 4 * u, ring(2 * R + 4 * u, 0.8 * u), t.ink, 'Photo ring');
  c.photo(cx - R, cy - R, 2 * R, 2 * R, 'circle', undefined, {}, room(c, k));
  const tg = 11 * u;
  c.circle(cx + R * 0.72, cy + R * 0.72, tg, '#ffffff', 'Arrow badge', { shadow: soft(c, 0.2, 0.6, 2) });
  c.icon('lucide:trending-down', cx + R * 0.72 - tg * 0.55, cy + R * 0.72 - tg * 0.55, tg * 1.1, readable(p.accent, '#ffffff', 3.2), 'Arrow icon');
  const tb = side ? { x: F.M, y: F.M + 8 * u, w: c.W * 0.46, h: c.H - 2 * F.M - 8 * u } : { x: F.M, y: cy + R + 4 * u, w: c.W - 2 * F.M, h: c.H - F.M - cy - R - 4 * u };
  const al = side ? 'left' : 'center';
  stk(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: lab(k, 'top', 'New price'), size: 3 * u, role: 'label', color: t.ink, name: 'Kicker' },
    { s: k.old, size: 4.4 * u, color: t.muted, name: 'Old price', lines: 1 },
    { s: k.price, size: (F.tall ? 13 : 11) * u, role: 'head', color: t.ink, name: 'New price', lines: 1, face: hf(k) },
    { s: k.head, size: 3.4 * u, role: 'head', color: t.ink, name: 'Property title', lines: 2 },
    { s: k.place, size: 2.8 * u, color: t.muted, name: 'Address', lines: 2 },
  ], { anchor: 'middle', align: al as 'left', gap: 1.2 * u });
  // strike through the old price
  const oldT = c.objs.find((o) => o.name === 'Old price');
  if (oldT && oldT.type === 'text') { c.hug(oldT); c.rect(oldT.x - 0.5 * u, oldT.y + oldT.h * 0.52, oldT.w + 1 * u, 0.4 * u, t.ink, 'Strike line'); }
  void L; void pp; void qrish;
}
