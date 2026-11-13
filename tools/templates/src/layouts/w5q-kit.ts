/**
 * W5-Q helpers (NOT a layout module, never spread into LAYOUTS): marketing print — flyers, posters, brochures,
 * roll-up banners, web banners and menus. Re-uses W5-J / W5-H / W4-D / W4-M / W4-K helpers read-only and adds
 * original art: bursts, slanted bands, drawn street maps, mountains, film strips, team crests, browser and phone
 * mock-ups, envelopes, floor plans, deco fans, sunsets with cut stripes. All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, rrect, hole, ellPts, sp, contrast, read, onColor,
  chip, bigWord, dfc, sfc, hwf, fz, L, hintAt, starPts, qr, brandLockup, mark, type Th, type Pt,
} from './w5j-kit.ts';

export * from './w5j-kit.ts';

const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- basics ---------------- */
/** Is the colour dark (white reads better than near-black)? */
export const dk = (bg: string) => contrast('#ffffff', bg) > contrast('#111111', bg);
/** Margin used by most print layouts (fraction of the short side). */
export const mg = (c: Ctx, k = 7) => k * c.u;
/** Copy items split "a|b|c". */
export const parts = (s?: string) => sp(s).filter((x) => x !== '');
/** Items as rows of parts. */
export const rows = (k: Copy) => (k.items ?? []).map((s) => sp(s));
/** Icon ref (bare lucide names allowed). */
export const ic = (s: string | undefined, d = 'sparkles') => { const v = s && s.length ? s : d; return v.includes(':') ? v : `lucide:${v}`; };

/** Pill button: hugged label centred in a pill. anchor: x is left / centre / right edge. */
export function btn(c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, fg: string, o: { face?: Face; anchor?: 'left' | 'center' | 'right'; name?: string; outline?: boolean; pad?: number } = {}) {
  if (!s) return undefined;
  return chip(c, s, x, y, size, bg, fg, { anchor: o.anchor ?? 'left', name: o.name ?? 'Button', ...(o.face ? { face: o.face } : {}), ...(o.outline ? { outline: true } : {}), ...(o.pad !== undefined ? { pad: o.pad } : {}) });
}

/** Icon rows ("icon|text"), returns bottom y. */
export function irows(c: Ctx, items: [string, string | undefined][], x: number, y: number, w: number, size: number, col: string, icol: string, o: { gap?: number; face?: Face; lines?: number; name?: string } = {}) {
  const s = size * 1.15, g = o.gap ?? size * 0.7;
  let yy = y;
  items.filter((r) => r[1]).forEach(([icn, txt], i) => {
    c.icon(ic(icn), x, yy, s, icol, `${o.name ?? 'Detail'} icon ${i + 1}`);
    const t = T(c, txt, x + s * 1.45, yy, w - s * 1.45, size, col, { name: `${o.name ?? 'Detail'} ${i + 1}`, lines: o.lines ?? 2, ...(o.face ? { face: o.face } : {}) });
    if (t.h <= s * 1.3) vmid(t, yy + s / 2);
    yy = Math.max(yy + s, t.y + t.h) + g;
  });
  return yy - g;
}
/** Standard detail rows from copy (date, time, place, phone, web). */
export const detailRows = (k: Copy, keys: ('date' | 'time' | 'place' | 'phone' | 'web' | 'email' | 'price')[] = ['date', 'time', 'place']): [string, string | undefined][] => {
  const I: Record<string, string> = { date: 'calendar', time: 'clock', place: 'map-pin', phone: 'phone', web: 'globe', email: 'mail', price: 'ticket' };
  return keys.map((key) => [I[key]!, k[key]]);
};

/** Menu / price row: name ...... price, optional description below; returns bottom. */
export function leader(c: Ctx, x: number, y: number, w: number, name: string, price: string | undefined, desc: string | undefined, o: { size: number; ink: string; mut: string; acc: string; face: Face; bf: Face; dots?: string; pf?: Face; center?: boolean; name?: string }) {
  const u = c.u, nm = o.name ?? 'Item';
  const pr = price ? T(c, price, x, y, w * 0.3, o.size, o.acc, { name: `${nm} price`, face: o.pf ?? o.face, lines: 1, align: 'right' }) : undefined;
  if (pr) { c.hug(pr, 1); pr.x = r2(x + w - pr.w); }
  const nw = w - (pr ? pr.w + 3 * u : 0);
  const t = T(c, name, x, y, nw, o.size, o.ink, { name: nm, face: o.face, lines: 2 });
  if (pr) {
    pr.y = r2(t.y + t.h - pr.h);
    const tl = { ...t };
    c.hug(t, 1);
    const lx = t.x + t.w + 1.2 * u, lx2 = pr.x - 1.2 * u;
    if (lx2 - lx > 3 * u && t.h < o.size * 1.6) c.shape('line', lx, t.y + t.h - o.size * 0.35 - u, lx2 - lx, 2 * u, o.dots ?? mix(o.mut, c.pal.bg, 0.4), `${nm} leader`, { stroke: { c: o.dots ?? mix(o.mut, c.pal.bg, 0.4), w: Math.max(2, 0.18 * u), dash: [0.3 * u, 0.9 * u], cap: 'round' } });
    void tl;
  }
  let b = Math.max(t.y + t.h, pr ? pr.y + pr.h : 0);
  if (desc) { const d = T(c, desc, x, b + 0.5 * u, nw, o.size * 0.72, o.mut, { name: `${nm} description`, face: o.bf, lines: 2 }); b = d.y + d.h; }
  return b;
}
/** Fit a list of leader rows into [y0, y1] (shrinks); rows "name|price|desc". */
export function leaders(c: Ctx, items: string[], x: number, w: number, y0: number, y1: number, size: number, o: Omit<Parameters<typeof leader>[7], 'size'> & { gap?: number }) {
  let k = 1;
  for (let i = 0; i < 14; i++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    let y = y0;
    items.forEach((s, j) => { const [n, p, d] = sp(s); y = leader(c, x, y, w, n!, p || undefined, d || undefined, { ...o, size: Math.max(size * k, c.minFont), name: `${o.name ?? 'Item'} ${j + 1}` }) + (o.gap ?? size * 0.75) * k; });
    if (y - (o.gap ?? size * 0.75) * k <= y1 + 0.5 || size * k <= c.minFont) return y;
    c.page.objects = c.page.objects.filter((x2) => before.has(x2));
    c.problems.length = np;
    k *= 0.93;
  }
  return y1;
}

/* ---------------- art ---------------- */
/** Starburst path in a 2R box. */
export const burstD = (R: number, n = 18, inner = 0.82) => pp(starPts(R, R, R, n, inner));
/** Price / offer burst with up to 2 fitted lines centred in it. */
export function burst(c: Ctx, cx: number, cy: number, R: number, fill: string, l1: string | undefined, l2: string | undefined, face: Face, o: { n?: number; inner?: number; rot?: number; ink?: string; name?: string } = {}) {
  const out: Obj[] = [c.path(cx - R, cy - R, 2 * R, 2 * R, burstD(R, o.n ?? 18, o.inner ?? 0.84), fill, o.name ?? 'Offer burst', o.rot ? { rot: o.rot } : {})];
  const ink = o.ink ?? on(c, fill);
  const r = vs(c, cx - R * 0.62, R * 1.24, cy - R * 0.62, cy + R * 0.62, [
    { s: l1, size: R * 0.42, color: ink, face, name: `${o.name ?? 'Offer burst'} value`, lines: 2, lineH: 0.95 },
    { s: l2, size: Math.max(R * 0.17, c.minFont * 1.02), color: ink, name: `${o.name ?? 'Offer burst'} label`, lines: 2, gap: 0.4, upper: true, ls: 0.06, weight: 700 },
  ], { align: 'center', anchor: 'middle' });
  void r;
  return out;
}
/** Parallelogram band (slant s px) w × h. */
export const slantD = (w: number, h: number, s: number) => pp([[s, 0], [w, 0], [w - s, h], [0, h]]);
/** Mountain range silhouette (n peaks) in w × h, seeded. */
export function peaksD(w: number, h: number, r: () => number, n = 4, lo = 0.35): string {
  const pts: Pt[] = [[0, h]];
  pts.push([0, h * (lo + r() * 0.3)]);
  for (let i = 0; i < n; i++) {
    const x0 = (w * (i + 0.5)) / n + (r() - 0.5) * (w / n) * 0.5;
    pts.push([x0, h * (0.02 + r() * 0.22)]);
    if (i < n - 1) pts.push([(w * (i + 1)) / n + (r() - 0.5) * (w / n) * 0.3, h * (lo + r() * 0.3)]);
  }
  pts.push([w, h * (lo + r() * 0.25)], [w, h]);
  return pp(pts);
}
/** Snow caps for peaksD-like range: small triangles at given peak points. */
export function wavesD(w: number, h: number, amp: number, n: number, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 64; i++) { const x = (i / 64) * w; pts.push([x, amp + Math.sin((i / 64) * Math.PI * 2 * n + phase) * amp]); }
  return pp([...pts, [w, h], [0, h]]);
}
/** Sun disc with horizontal cut stripes in the lower half (retro sunset) in s × s. */
export function sunsetD(s: number, cuts = 5): string {
  const R = s / 2;
  let d = pp(ellPts(R, R, R, R, 0, 64));
  for (let i = 0; i < cuts; i++) {
    const y = R + (R * (i + 0.6)) / (cuts + 0.4), hh = (R / (cuts + 1)) * (0.25 + i * 0.13);
    const half = Math.sqrt(Math.max(0, R * R - (y - R) ** 2)) + 2;
    d += hole([[R - half, y], [R + half, y], [R + half, y + hh], [R - half, y + hh]]);
  }
  return d;
}
/** Film strip frame (two perforated rails) in w × h; rails along the long side. */
export function filmD(w: number, h: number, rail: number, vertical = true): string {
  let d = '';
  const hs = rail * 0.5, gap = rail * 0.55;
  if (vertical) {
    d += pp([[0, 0], [rail, 0], [rail, h], [0, h]]) + pp([[w - rail, 0], [w, 0], [w, h], [w - rail, h]]);
    for (let y = gap * 0.6; y + hs < h; y += hs + gap) {
      d += hole(rrect(rail * 0.25, y, rail * 0.5, hs, rail * 0.08)) + hole(rrect(w - rail * 0.75, y, rail * 0.5, hs, rail * 0.08));
    }
  } else {
    d += pp([[0, 0], [w, 0], [w, rail], [0, rail]]) + pp([[0, h - rail], [w, h - rail], [w, h], [0, h]]);
    for (let x = gap * 0.6; x + hs < w; x += hs + gap) {
      d += hole(rrect(x, rail * 0.25, hs, rail * 0.5, rail * 0.08)) + hole(rrect(x, h - rail * 0.75, hs, rail * 0.5, rail * 0.08));
    }
  }
  return d;
}
/** Team crest (shield) in w × h. */
export const shieldD = (w: number, h: number) => `M0 0H${f(w)}V${f(h * 0.5)}C${f(w)} ${f(h * 0.78)} ${f(w * 0.72)} ${f(h * 0.9)} ${f(w / 2)} ${f(h)}C${f(w * 0.28)} ${f(h * 0.9)} 0 ${f(h * 0.78)} 0 ${f(h * 0.5)}Z`;
/** Inner shield ring (same shape inset by t) as a hole path, combine with shieldD for an outline crest. */
export const shieldRing = (w: number, h: number, t: number) => shieldD(w, h) + `M${f(t)} ${f(t)}V${f(h * 0.5)}C${f(t)} ${f(h * 0.75)} ${f(w * 0.3)} ${f(h * 0.86 - t * 0.4)} ${f(w / 2)} ${f(h - t * 1.3)}C${f(w * 0.7)} ${f(h * 0.86 - t * 0.4)} ${f(w - t)} ${f(h * 0.75)} ${f(w - t)} ${f(h * 0.5)}V${f(t)}Z`;
/** Browser window outline: [frame with hole, top bar dots] in w × h. */
export function browserD(w: number, h: number, bar: number): [string, string] {
  const r = bar * 0.4;
  const fr = pp(rrect(0, 0, w, h, r));
  const dots = [0.5, 1.15, 1.8].map((k) => pp(ellPts(bar * k + bar * 0.1, bar / 2, bar * 0.16, bar * 0.16, 0, 20))).join('');
  return [fr, dots];
}
/** Phone body outline with screen hole in w × h. */
export const phoneD = (w: number, h: number) => pp(rrect(0, 0, w, h, w * 0.16)) + hole(rrect(w * 0.06, w * 0.06, w * 0.88, h - w * 0.12, w * 0.11));
/** Envelope (body + flap lines) in w × h: [body, flap]. */
export function envD2(w: number, h: number): [string, string] {
  return [pp(rrect(0, 0, w, h, w * 0.04)), pp([[0, h * 0.04], [w / 2, h * 0.58], [w, h * 0.04], [w, h * 0.16], [w / 2, h * 0.7], [0, h * 0.16]])];
}
/** Floor plan (rooms as wall strokes) in w × h: one path with walls of thickness t. */
export function planD(w: number, h: number, t: number): string {
  const R = (x: number, y: number, ww: number, hh: number) => pp([[x, y], [x + ww, y], [x + ww, y + hh], [x, y + hh]]);
  let d = R(0, 0, w, t) + R(0, h - t, w, t) + R(0, 0, t, h) + R(w - t, 0, t, h);
  d += R(w * 0.45, 0, t, h * 0.42) + R(w * 0.45, h * 0.55, t, h * 0.45); // middle wall with door gap
  d += R(0, h * 0.5, w * 0.18, t) + R(w * 0.3, h * 0.5, w * 0.15 + t, t);
  d += R(w * 0.45, h * 0.62, w * 0.2, t) + R(w * 0.78, h * 0.62, w * 0.22, t);
  d += R(w * 0.72, 0, t, h * 0.25);
  return d;
}
/** Art-deco fan (concentric arcs + rays) in w × h (h ≈ w/2): one path. */
export function fanD(w: number, h: number, t: number, rings = 4, rays = 9): string {
  const cx = w / 2, cy = h, R = Math.min(w / 2, h);
  let d = '';
  for (let i = 1; i <= rings; i++) {
    const r1 = (R * i) / rings, r0 = r1 - t;
    const o: Pt[] = [], n = 48;
    for (let j = 0; j <= n; j++) { const a = Math.PI + (j / n) * Math.PI; o.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); }
    for (let j = n; j >= 0; j--) { const a = Math.PI + (j / n) * Math.PI; o.push([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]); }
    d += pp(o);
  }
  for (let i = 1; i < rays; i++) {
    const a = Math.PI + (i / rays) * Math.PI, ca = Math.cos(a), sa = Math.sin(a), nx = -sa * t / 2, ny = ca * t / 2;
    d += pp([[cx + nx, cy + ny], [cx + ca * R + nx, cy + sa * R + ny], [cx + ca * R - nx, cy + sa * R - ny], [cx - nx, cy - ny]]);
  }
  return d;
}
/** Street map: blocks, two main roads, a river curve and a park; returns objects. Pin at (px, py) fractions. */
export function streetMap(c: Ctx, x: number, y: number, w: number, h: number, cols: { land: string; block: string; road: string; water: string; park: string; pin: string; pinInk: string }, o: { px?: number; py?: number; label?: string; r?: number } = {}) {
  const u = c.u, out: Obj[] = [];
  out.push(c.rect(x, y, w, h, cols.land, 'Map', { radius: o.r ?? 1.6 * u }));
  // river
  const rv: Pt[] = [];
  for (let i = 0; i <= 32; i++) { const t = i / 32; rv.push([t * w, h * (0.78 + Math.sin(t * Math.PI * 1.6) * 0.08)]); }
  const rvB = rv.map(([a, b]) => [a, b + h * 0.07] as Pt).reverse();
  out.push(c.path(x, y, w, h, pp([...rv, ...rvB]), cols.water, 'Map river', { mask: { d: rrectUnit(w, h, o.r ?? 1.6 * u) } } as Partial<ShapeObj>));
  // blocks grid
  let bd = '';
  const nx = 5, ny = 4, gx = w / nx, gy = (h * 0.7) / ny, rw = gx * 0.18;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    if (i === 1 && j === 1) continue; // park
    bd += pp(rrect(i * gx + rw / 2 + gx * 0.06, j * gy + rw / 2 + gy * 0.08, gx - rw - gx * 0.12, gy - rw - gy * 0.16, gx * 0.06));
  }
  out.push(c.path(x, y, w, h * 0.7, bd, cols.block, 'Map blocks'));
  out.push(c.path(x + gx + rw / 2 + gx * 0.06, y + gy + rw / 2 + gy * 0.08, gx - rw - gx * 0.12, gy - rw - gy * 0.16, pp(rrect(0, 0, gx - rw - gx * 0.12, gy - rw - gy * 0.16, gx * 0.2)), cols.park, 'Map park'));
  // two main roads
  const rt = Math.max(3, rw * 0.7);
  out.push(c.rect(x, y + gy * 2 - rt / 2, w, rt, cols.road, 'Map main road'));
  out.push(c.rect(x + gx * 3 - rt / 2, y, rt, h * 0.86, cols.road, 'Map avenue'));
  // pin
  const px = x + w * (o.px ?? 0.6), py = y + h * (o.py ?? 0.42), ps = Math.min(w, h) * 0.16;
  const pinD = `M${f(ps / 2)} ${f(ps * 1.25)}C${f(ps * 0.2)} ${f(ps * 0.85)} 0 ${f(ps * 0.62)} 0 ${f(ps * 0.45)}A${f(ps / 2)} ${f(ps / 2)} 0 1 1 ${f(ps)} ${f(ps * 0.45)}C${f(ps)} ${f(ps * 0.62)} ${f(ps * 0.8)} ${f(ps * 0.85)} ${f(ps / 2)} ${f(ps * 1.25)}Z` + hole(ellPts(ps / 2, ps * 0.45, ps * 0.18, ps * 0.18, 0, 24));
  out.push(c.path(px - ps / 2, py - ps * 1.25, ps, ps * 1.25, pinD, cols.pin, 'Map pin', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.3 * u, blur: 1 * u } }));
  if (o.label) {
    const t = T(c, o.label, 0, 0, w * 0.5, Math.max(c.minFont * 1.02, ps * 0.32), cols.pinInk, { name: 'Map label', role: 'label', lines: 1 });
    c.hug(t, 1);
    const pad = t.h * 0.35, bw = t.w + 2 * pad * 1.4, bh = t.h + 2 * pad;
    let bx = px + ps * 0.7; if (bx + bw > x + w - u) bx = px - ps * 0.7 - bw;
    const by = py - ps * 0.9 - bh / 2;
    c.drop(t);
    out.push(c.rect(bx, by, bw, bh, cols.pin, 'Map label box', { radius: bh / 2 }));
    c.front(t); t.x = r2(bx + pad * 1.4); t.y = r2(by + pad);
    out.push(t);
  }
  return out;
}
/** Rounded-rect unit mask (0..1) for a w × h box with radius r. */
export function rrectUnit(w: number, h: number, r: number): string {
  const rx = Math.min(0.5, r / w), ry = Math.min(0.5, r / h);
  const g = (v: number) => (Math.round(v * 1000) / 1000).toString();
  return `M${g(rx)} 0H${g(1 - rx)}Q1 0 1 ${g(ry)}V${g(1 - ry)}Q1 1 ${g(1 - rx)} 1H${g(rx)}Q0 1 0 ${g(1 - ry)}V${g(ry)}Q0 0 ${g(rx)} 0Z`;
}
/** Unit masks used for drop-in frames. */
export const MASK = {
  slantB: 'M0 0H1V.82L0 1Z',
  slantL: 'M.18 0H1V1H0Z',
  slantR: 'M0 0H1L.84 1H0Z',
  portal: 'M0 1V.32C0 .14 .22 0 .5 0C.78 0 1 .14 1 .32V1Z',
  wave: 'M0 0H1V.9C.8 .98 .65 .84 .5 .9C.35 .96 .2 .84 0 .92Z',
  blob: 'M.52 0C.78 .02 .98 .2 1 .46C1 .74 .8 .98 .5 1C.22 .98 0 .8 .02 .5C.04 .22 .24 .02 .52 0Z',
  hex: 'M.25 0H.75L1 .5L.75 1H.25L0 .5Z',
  pill: 'M.5 0C.78 0 1 .12 1 .3V.7C1 .88 .78 1 .5 1C.22 1 0 .88 0 .7V.3C0 .12 .22 0 .5 0Z',
  ticket: 'M0 0H1V.42A.08 .08 0 0 0 1 .58V1H0V.58A.08 .08 0 0 0 0 .42Z',
} as const;

/** Simple section header: label + rule to the right. */
export function secHead(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, rule: string, face: Face, name = 'Section') {
  const t = T(c, s, x, y, w, size, col, { name, face, lines: 1 });
  c.hug(t, 1);
  const lx = t.x + t.w + size * 0.6;
  if (x + w - lx > size) hr(c, lx, t.y + t.h * 0.55, x + w - lx, rule, Math.max(2, size * 0.06), `${name} rule`);
  return t;
}

/** Feature cells: icon + title (+ desc) in a grid of `cols`. items "icon|title|desc". Returns bottom. */
export function features(c: Ctx, items: string[], x: number, y: number, w: number, cols: number, o: { size: number; ink: string; mut: string; icol: string; disc?: string; face: Face; bf: Face; align?: 'left' | 'center'; gapY?: number; name?: string; lines?: number }) {
  const u = c.u, cw = w / cols, g = cw * 0.08;
  let bottom = y, rowY = y, rowB = y;
  items.forEach((it, i) => {
    const [icn, ttl, desc] = sp(it);
    const col = i % cols;
    if (col === 0 && i) { rowY = rowB + (o.gapY ?? o.size * 1.4); }
    const xx = x + col * cw + (col ? g / 2 : 0), ww = cw - g;
    const s = o.size * 2.1;
    const cx = o.align === 'center' ? xx + ww / 2 : xx + s / 2;
    if (o.disc) c.circle(cx, rowY + s / 2, s / 2 + o.size * 0.5, o.disc, `${o.name ?? 'Feature'} ${i + 1} disc`);
    const ss = o.disc ? s * 0.78 : s;
    c.icon(ic(icn), cx - ss / 2, rowY + (s - ss) / 2, ss, o.icol, `${o.name ?? 'Feature'} ${i + 1} icon`);
    const ty = rowY + s + (o.disc ? o.size * 1.1 : o.size * 0.6);
    const t = T(c, ttl, xx, ty, ww, o.size, o.ink, { name: `${o.name ?? 'Feature'} ${i + 1}`, face: o.face, lines: 2, align: o.align ?? 'left' });
    let b = t.y + t.h;
    if (desc) { const d = T(c, desc, xx, b + 0.4 * u, ww, Math.max(o.size * 0.78, c.minFont), o.mut, { name: `${o.name ?? 'Feature'} ${i + 1} text`, face: o.bf, lines: o.lines ?? 3, align: o.align ?? 'left' }); b = d.y + d.h; }
    rowB = Math.max(rowB, b);
    bottom = Math.max(bottom, b);
  });
  return bottom;
}
/** Fit features into [y0, y1] by shrinking. */
export function fitFeatures(c: Ctx, items: string[], x: number, y0: number, y1: number, w: number, cols: number, o: Parameters<typeof features>[6]) {
  let k = 1;
  for (let i = 0; i < 14; i++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    const b = features(c, items, x, y0, w, cols, { ...o, size: Math.max(o.size * k, c.minFont) });
    if (b <= y1 + 0.5 || o.size * k <= c.minFont) return b;
    c.page.objects = c.page.objects.filter((x2) => before.has(x2));
    c.problems.length = np;
    k *= 0.93;
  }
  return y1;
}

/** Stats row: big value + label in n equal cells; returns bottom. */
export function statsRow(c: Ctx, st: { v: string; l: string }[], x: number, y: number, w: number, h: number, o: { vcol: string; lcol: string; face: Face; bf?: Face; rule?: string; align?: 'left' | 'center'; name?: string }) {
  const n = Math.max(1, st.length), cw = w / n;
  let b = y;
  st.forEach((s, i) => {
    const xx = x + i * cw;
    if (o.rule && i) vr(c, xx, y, h, o.rule, Math.max(2, 0.15 * c.u), 'Stat divider');
    const pad = o.rule ? cw * 0.08 : 0;
    const v = bigWord(c, s.v, xx + pad, y, cw - 2 * pad, h * 0.55, o.vcol, o.face, { align: o.align ?? 'center', name: `${o.name ?? 'Stat'} ${i + 1} value` });
    const l = T(c, s.l, xx + pad, v.y + v.h + h * 0.06, cw - 2 * pad, Math.max(h * 0.15, c.minFont), o.lcol, { name: `${o.name ?? 'Stat'} ${i + 1} label`, lines: 2, align: o.align ?? 'center', ...(o.bf ? { face: o.bf } : {}) });
    b = Math.max(b, l.y + l.h);
  });
  return b;
}

/** Footer strip: brand left, web/phone right (single line each). Returns objects. */
export function footStrip(c: Ctx, k: Copy, y: number, h: number, bg: string | null, ink: string, face: Face, bf: Face, m: number) {
  const out: Obj[] = [];
  if (bg) out.push(box(c, 0, y, c.W, h, bg, 'Footer band'));
  const size = Math.max(h * 0.3, c.minFont * 1.02);
  const left = T(c, k.brand, m, 0, c.W * 0.45 - m, size, ink, { name: 'Footer brand', face, lines: 1 });
  vmid(left, y + h / 2);
  const right = T(c, [k.web, k.phone].filter(Boolean).join('   ·   '), c.W * 0.45, 0, c.W * 0.55 - m, size * 0.9, ink, { name: 'Footer contact', face: bf, lines: 1, align: 'right' });
  vmid(right, y + h / 2);
  out.push(left, right);
  return out;
}

/** Hollow (outline) big word sized to fit. */
export function hollowWord(c: Ctx, s: string, x: number, y: number, w: number, h: number, col: string, face: Face, sw: number, o: { align?: 'left' | 'center' | 'right'; name?: string } = {}) {
  const t = bigWord(c, s, x, y, w, h, col, face, { align: o.align ?? 'left', name: o.name ?? 'Outline word' });
  t.hollow = true;
  t.stroke = { c: col, w: sw };
  return t;
}

/** Snapshot of the current page objects (use with settle). */
export const snap = (c: Ctx) => new Set(c.page.objects);
/**
 * Move every object added since `before` so their bounding box sits in [y0, y1] at `at` (0 = top, 0.5 = middle,
 * 1 = bottom). Only moves down (never above where they were built). Returns the shift.
 */
export function settle(c: Ctx, before: Set<Obj>, y0: number, y1: number, at = 0.5) {
  const objs = c.page.objects.filter((o) => !before.has(o));
  if (!objs.length) return 0;
  const top = Math.min(...objs.map((o) => o.y)), bot = Math.max(...objs.map((o) => o.y + o.h));
  const free = y1 - y0 - (bot - top);
  if (free <= 0) return 0;
  const dy = y0 + free * at - top;
  if (dy <= 0) return 0;
  for (const o of objs) o.y = r2(o.y + dy);
  return dy;
}

/** Hint for photo slot i, defaulting to `d`. */
export const hint = (k: Copy, i: number, d?: string) => hintAt(k, i) ?? d;

export { th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, rrect, hole, ellPts, sp, contrast, read, onColor, chip, bigWord, dfc, sfc, hwf, fz, L, hintAt, starPts, qr, brandLockup, mark };
export type { Th, Pt, Obj, ShapeObj, TextObj };
