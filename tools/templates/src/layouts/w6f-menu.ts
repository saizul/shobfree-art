/**
 * W6-F menus (A4 / DL): bistro with photo strip, tasting menu with gold frame, pastel café cards, cocktail bar with
 * glass icons, photo-card grid, specials board. Items: "#Section" starts a section, other items are
 * "Name|price|description". Every section list is fitted to its column. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  E, an, withAlpha, mix, NONE, ak, sf, gp, bd, fu, grain, hair, tt, block, end, pic, laurel, seal, glassD,
  leader6, lb, inkOn, rd6, n1, lockup, type St,
} from './w6f-kit.ts';

interface Sec { title: string; items: string[][] }
function sections(k: Copy): Sec[] {
  const out: Sec[] = [];
  for (const raw of k.items ?? []) {
    if (raw.startsWith('#')) out.push({ title: raw.slice(1).trim(), items: [] });
    else { if (!out.length) out.push({ title: '', items: [] }); out[out.length - 1]!.items.push(raw.split('|').map((x) => x.trim())); }
  }
  return out;
}
/** Split sections into n columns with balanced item counts. */
function split(secs: Sec[], n: number): Sec[][] {
  if (n <= 1) return [secs];
  const total = secs.reduce((a, s) => a + s.items.length + 1.5, 0);
  const cols: Sec[][] = Array.from({ length: n }, () => []);
  let acc = 0, ci = 0;
  for (const s of secs) {
    if (ci < n - 1 && acc > (total / n) * (ci + 1) - 0.5) ci++;
    cols[ci]!.push(s);
    acc += s.items.length + 1.5;
  }
  return cols;
}
interface ColOpt { size: number; head?: Face; headCol?: string; ink?: string; mut?: string; acc?: string; align?: 'left' | 'center'; rule?: string; dots?: boolean; gapK?: number }
/** Render sections in [x, x+w] × [y0, y1], shrinking until the list fits. Returns bottom. */
function menuCol(c: Ctx, s: St, secs: Sec[], x: number, y0: number, y1: number, w: number, o: ColOpt, fixed?: number): number {
  const u = c.u;
  let size = fixed ?? o.size;
  for (let tries = 0; tries < 16; tries++) {
    const mark = c.page.objects.length, pm = c.problems.length;
    let y = y0;
    secs.forEach((sec, si) => {
      if (sec.title) {
        const h = tt(c, sec.title, { x, y, w, size: size * 1.35, face: o.head ?? s.y.h, color: o.headCol ?? ak(s), name: `${sec.title} heading`, align: o.align ?? 'left', lines: 1 });
        y = (h ? h.y + h.h : y) + 0.6 * u;
        if (o.rule) { c.rect(o.align === 'center' ? x + w / 2 - 4 * u : x, y, 8 * u, Math.max(2, 0.22 * u), o.rule, `${sec.title} rule`); y += 1.4 * u; }
        y += size * 0.35 * u;
      }
      sec.items.forEach((it, i) => {
        const b = leader6(c, s, it[0] ?? '', it[1], it[2], x, y, w, { size, ink: o.ink, mut: o.mut, acc: o.acc, idx: si * 20 + i, align: o.align, dots: o.dots });
        y = b + size * (o.gapK ?? 0.75) * u;
      });
      y += size * 0.9 * u;
    });
    if (y <= y1 || size <= fu(c, 1.5) + 0.01 || fixed !== undefined) return y;
    c.page.objects.splice(mark); c.problems.length = pm;
    size = Math.max(fu(c, 1.5), size * 0.92);
  }
  return y1;
}
/** Find the largest common size that fits every column, then render all columns at that size. */
function menuCols(c: Ctx, s: St, cols: Sec[][], xs: number[], y0: number, y1: number, w: number, o: ColOpt) {
  let size = o.size;
  for (let tries = 0; tries < 16; tries++) {
    const mark = c.page.objects.length, pm = c.problems.length;
    const bottoms = cols.map((cl, i) => menuCol(c, s, cl, xs[i]!, y0, y1, w, o, size));
    c.page.objects.splice(mark); c.problems.length = pm;
    if (Math.max(...bottoms) <= y1 || size <= fu(c, 1.5) + 0.01) break;
    size = Math.max(fu(c, 1.5), size * 0.96);
  }
  const mark = c.page.objects.length;
  const first = cols.map((cl, i) => menuCol(c, s, cl, xs[i]!, y0, y1, w, o, size));
  const left = y1 - Math.max(...first);
  if (left < 2 * c.u) return first;
  c.page.objects.splice(mark);
  const units = Math.max(...cols.map((cl) => cl.reduce((a, x) => a + x.items.length + 2, 0)));
  const gk = (o.gapK ?? 0.75) + (left * 0.9) / units / (size * c.u);
  return cols.map((cl, i) => menuCol(c, s, cl, xs[i]!, y0, y1, w, { ...o, gapK: gk }, size));
}

/** Bistro: cream paper, centred serif masthead, photo strip, two balanced columns with dotted leaders, footer. */
export function m6Bistro(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, bd(gp(c), 7, 8));
  c.bg(t.bg);
  grain(c, t.ink, 1200, 0.05);
  c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, NONE, 'Frame', { stroke: { c: withAlpha(t.ink, 0.35), w: Math.max(2, 0.12 * u) } });
  const kk = tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: fu(c, 2), face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 });
  const r = block(c, s, { head: k.brand }, { x: g.M, w: g.w, y0: (kk ? kk.y + kk.h : g.M) + 1.4 * u, y1: g.M + bd(g, 16, 22) * u, align: 'center', hs: bd(g, 8, 9), lines: 1 });
  const sc = tt(c, k.head2, { x: g.M, y: r.bottom + 0.6 * u, w: g.w, size: bd(g, 4, 5), face: s.y.s, color: ak(s), name: 'Script line', align: 'center', lines: 1 });
  let y = (sc ? sc.y + sc.h : r.bottom) + 3 * u;
  const n = g.dl ? 1 : 3, gap = 1.6 * u, pw = (g.w - gap * (n - 1)) / n, ph = bd(g, 17, 15) * u;
  for (let i = 0; i < n; i++) pic(c, k, i, g.M + i * (pw + gap), y, pw, ph, { name: `Dish photo ${i + 1}`, radius: 0.6 * u });
  y += ph + 5 * u;
  const foot = 8 * u;
  const secs = sections(k);
  const ncol = g.dl ? 1 : 2, cw = (g.w - 6 * u * (ncol - 1)) / ncol;
  const cols = split(secs, ncol);
  if (ncol > 1) c.rect(W / 2 - 1, y, 2, H - g.M - foot - y - 2 * u, t.line, 'Column rule');
  menuCols(c, s, cols, cols.map((_, i) => g.M + i * (cw + 6 * u)), y, H - g.M - foot, cw, { size: bd(g, 4, 4.8), rule: t.accent, acc: ak(s) });
  hair(c, g.M, H - g.M - foot + 1 * u, g.w, t.line, 'Footer rule');
  tt(c, [k.place, k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - foot + 3 * u, w: g.w, size: fu(c, 1.9), face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 });
  end(c, k);
}

/** Tasting menu: dark field, gold double frame, laurel crest, centred courses with pairings, price per guest. */
export function m6Tasting(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, bd(gp(c), 12, 12));
  c.bg({ t: 'radial', cx: 0.5, cy: 0.3, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  c.rect(3.4 * u, 3.4 * u, W - 6.8 * u, H - 6.8 * u, NONE, 'Outer frame', { stroke: { c: t.accent, w: Math.max(2, 0.3 * u) } });
  c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.55), w: Math.max(1.5, 0.12 * u) } });
  const D = bd(g, 16, 24) * u;
  c.path(W / 2 - D / 2, g.M - 2 * u, D, D, laurel(D, 7), withAlpha(t.accent, 0.85), 'Laurel');
  tt(c, k.brand, { x: g.M, y: g.M + D - 1 * u, w: g.w, size: fu(c, bd(g, 2.2, 3)), face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 });
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + D + 4 * u, y1: g.M + D + bd(g, 22, 30) * u, align: 'center', hs: bd(g, 6.4, 7.4), ss: fu(c, bd(g, 2.2, 2.8)), italicHead: true, lines: 2 });
  const items = (k.items ?? []).filter((x) => !x.startsWith('#')).map((x) => x.split('|').map((z) => z.trim()));
  const y0 = r.bottom + 5 * u, y1 = H - g.M - 12 * u;
  let size = bd(g, 5, 5.8);
  for (let tries = 0; tries < 14; tries++) {
    const mark = c.page.objects.length, pm = c.problems.length;
    let y = y0;
    const per = (y1 - y0) / Math.max(1, items.length);
    items.forEach(([nm, pairing, desc], i) => {
      const yy = y0 + i * per;
      const a = tt(c, nm, { x: g.M, y: yy, w: g.w, size, face: s.y.h, color: t.ink, name: `Course ${i + 1}`, align: 'center', lines: 2 });
      const b = tt(c, desc, { x: g.M, y: (a ? a.y + a.h : yy) + 0.3 * u, w: g.w, size: fu(c, size * 0.7), face: s.y.b, color: t.muted, name: `Course ${i + 1} note`, align: 'center', lines: 2 });
      const p = tt(c, pairing, { x: g.M, y: (b ? b.y + b.h : yy) + 0.3 * u, w: g.w, size: fu(c, size * 0.72), face: s.y.i, color: ak(s, t.bg), name: `Course ${i + 1} pairing`, align: 'center', lines: 1 });
      y = Math.max(y, p ? p.y + p.h : b ? b.y + b.h : yy);
      if (i < items.length - 1) c.path(W / 2 - 1.2 * u, yy + per - 1.6 * u, 2.4 * u, 1 * u, `M0 ${n1(0.5 * u)}Q${n1(0.6 * u)} 0 ${n1(1.2 * u)} ${n1(0.5 * u)}T${n1(2.4 * u)} ${n1(0.5 * u)}V${n1(0.7 * u)}Q${n1(1.8 * u)} ${n1(0.2 * u)} ${n1(1.2 * u)} ${n1(0.7 * u)}T0 ${n1(0.7 * u)}Z`, t.accent, `Divider ${i + 1}`);
      if (yy + (y - yy) > yy + per - 2.4 * u) y = 1e9;
    });
    if (y <= y1 || size <= fu(c, 1.6)) break;
    c.page.objects.splice(mark); c.problems.length = pm;
    size *= 0.92;
  }
  hair(c, W / 2 - 8 * u, H - g.M - 9 * u, 16 * u, t.accent, 'Price rule');
  tt(c, [k.price, k.note].filter(Boolean).join('  ·  '), { x: g.M, y: H - g.M - 6.6 * u, w: g.w, size: fu(c, bd(g, 2.4, 3)), face: s.y.l, color: t.ink, name: 'Price', align: 'center', lines: 2 });
  end(c, k);
}

/** Pastel café: soft colour field, rounded section cards in a grid, rounded type, price chips, hours. */
export function m6Cafe(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  c.ellipse(W * 0.55, -W * 0.25, W * 0.7, W * 0.7, withAlpha(t.accent2, 0.5), 'Corner blob');
  c.ellipse(-W * 0.2, H * 0.8, W * 0.5, W * 0.5, withAlpha(t.accent, 0.18), 'Bottom blob');
  lockup(c, k.brand, g.M, g.M, t.ink, s, { size: fu(c, bd(g, 2.2, 2.8)) });
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w * bd(g, 0.62, 1), y0: g.M + 7 * u, y1: g.M + bd(g, 24, 34) * u, hs: bd(g, 8.4, 10), ss: fu(c, bd(g, 2.3, 2.8)), lines: 2 });
  if (!g.dl) pic(c, k, 0, W - g.M - W * 0.28, g.M + 2 * u, W * 0.28, W * 0.28, { frame: 'circle', name: 'Drink photo' });
  const secs = sections(k);
  const cols = g.dl ? 1 : 2, gap = 3 * u, cw = (g.w - gap * (cols - 1)) / cols;
  const y0 = Math.max(r.bottom, g.dl ? 0 : g.M + 2 * u + W * 0.28) + 4 * u, y1 = H - g.M - 8 * u;
  const rows = Math.ceil(secs.length / cols);
  const ch = (y1 - y0 - gap * (rows - 1)) / rows;
  const tints = [mix(t.accent, '#ffffff', 0.82), mix(t.accent2, '#ffffff', 0.55), t.surface, mix(t.accent, t.accent2, 0.5)].map((x) => mix(x, '#ffffff', 0.3));
  const counts = Math.max(...secs.map((x) => x.items.length));
  const size = Math.min(bd(g, 3.6, 4.6), ((ch - 9 * u) / Math.max(1, counts)) / u / 2.5);
  secs.forEach((sec, i) => {
    const x = g.M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    const bg = tints[i % tints.length]!;
    c.rect(x, y, cw, ch, bg, `${sec.title} card`, { radius: 2.4 * u });
    const ink = rd6(t.ink, bg), mut = rd6(t.muted, bg);
    const hd = tt(c, sec.title, { x: x + 3 * u, y: y + 2.4 * u, w: cw - 6 * u, size: fu(c, size * 1.4), face: s.y.h, color: ink, name: `${sec.title} heading`, lines: 1 });
    menuCol(c, s, [{ title: '', items: sec.items }], x + 3 * u, (hd ? hd.y + hd.h : y) + 1.6 * u, y + ch - 2 * u, cw - 6 * u, { size: fu(c, size), ink, mut, acc: rd6(t.accent, bg), dots: false, gapK: 0.6 });
  });
  tt(c, [lb(k, 'hours'), k.place, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 4 * u, w: g.w, size: fu(c, 2), face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 });
  end(c, k);
}

/** Cocktail bar: dark, neon accent line art glasses, two columns of drinks with prices, happy hour band. */
export function m6Bar(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  grain(c, '#ffffff', 900, 0.03);
  const gw = bd(g, 9, 14) * u, gh = gw * 1.5;
  [0.2, 0.5, 0.8].forEach((fx, i) => c.path(W * fx - gw / 2, g.M, gw, gh, glassD(gw, gh), withAlpha(i === 1 ? t.accent : t.accent2, 0.9), `Glass ${i + 1}`));
  const r = block(c, s, { kicker: k.kicker, head: k.brand, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + gh + 3 * u, y1: g.M + gh + bd(g, 24, 34) * u, align: 'center', hs: bd(g, 9, 10), ss: fu(c, bd(g, 2.2, 2.8)), lines: 2 });
  const hb = bd(g, 9, 13) * u;
  const secs = sections(k);
  const ncol = g.dl ? 1 : 2, cw = (g.w - 6 * u * (ncol - 1)) / ncol;
  const cols = split(secs, ncol);
  menuCols(c, s, cols, cols.map((_, i) => g.M + i * (cw + 6 * u)), r.bottom + 5 * u, H - g.M - hb - 4 * u, cw, { size: bd(g, 4, 4.8), headCol: t.accent, acc: rd6(t.accent2, t.bg), rule: t.accent2 });
  c.rect(0, H - hb - g.M * 0.6, W, hb, t.accent, 'Happy hour band');
  const hh = tt(c, k.head, { x: g.M, y: 0, w: g.w, size: fu(c, bd(g, 2.8, 3.2)), face: s.y.h, color: inkOn(t.accent), name: 'Happy hour', align: 'center', lines: 2 });
  if (hh) hh.y = Math.round((H - hb - g.M * 0.6 + hb / 2 - hh.h / 2) * 100) / 100;
  tt(c, k.web, { x: g.M, y: H - g.M * 0.5 - 1.2 * u, w: g.w, size: fu(c, 1.8), face: s.y.l, color: t.muted, name: 'Website', align: 'center', lines: 1 });
  end(c, k);
}

/** Photo cards: header, grid of dish cards (photo + name + price + note), footer with order info. */
export function m6Cards(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const hh = bd(g, 30, 36) * u;
  c.rect(0, 0, W, hh, t.ink, 'Header band');
  const hi = inkOn(t.ink);
  lockup(c, k.brand, g.M, g.M * 0.8, hi, s, { size: fu(c, bd(g, 2.1, 2.7)) });
  block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + 6 * u, y1: hh - 3 * u, anchor: 'bottom', hs: bd(g, 7.6, 9), ss: fu(c, bd(g, 2.2, 2.7)), hColor: hi, sColor: hi, lines: 2, bg: t.ink });
  const items = (k.items ?? []).filter((x) => !x.startsWith('#')).map((x) => x.split('|').map((z) => z.trim()));
  const cols = g.dl ? 1 : 2, rows = Math.ceil(items.length / cols), gap = 2.6 * u;
  const y0 = hh + 4 * u, y1 = H - g.M - 8 * u;
  const cw = (g.w - gap * (cols - 1)) / cols, ch = (y1 - y0 - gap * (rows - 1)) / rows;
  items.forEach(([nm, pr, ds], i) => {
    const x = g.M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, t.surface, `Card ${i + 1}`, { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.5 * u, blur: 2 * u } });
    if (g.dl) {
      const P = ch - 2.4 * u;
      pic(c, k, i, x + 1.2 * u, y + 1.2 * u, P, P, { name: `Dish ${i + 1} photo`, radius: 1.2 * u });
      const tx = x + P + 4 * u, tw = cw - P - 5.6 * u;
      const a = tt(c, nm, { x: tx, y: y + 2 * u, w: tw, size: fu(c, 3.4), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Dish ${i + 1}`, lines: 2 });
      tt(c, ds, { x: tx, y: (a ? a.y + a.h : y) + 0.4 * u, w: tw, size: fu(c, 2.4), face: s.y.b, color: t.muted, name: `Dish ${i + 1} note`, lines: 3 });
      tt(c, pr, { x: tx, y: y + ch - 6.4 * u, w: tw, size: fu(c, 3.6), face: s.y.h, color: ak(s, t.surface), name: `Dish ${i + 1} price`, lines: 1 });
    } else {
      const ph = ch * 0.56;
      pic(c, k, i, x + 1.2 * u, y + 1.2 * u, cw - 2.4 * u, ph, { name: `Dish ${i + 1} photo`, radius: 1.2 * u });
      const tx = x + 3 * u, tw = cw - 6 * u;
      const pt = tt(c, pr, { x: tx, y: y + ph + 3 * u, w: tw, size: 3.2, face: s.y.h, color: ak(s, t.surface), name: `Dish ${i + 1} price`, align: 'right', lines: 1 })!;
      c.hug(pt);
      const a = tt(c, nm, { x: tx, y: y + ph + 3 * u, w: tw - pt.w - 2 * u, size: 2.8, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Dish ${i + 1}`, lines: 2 });
      tt(c, ds, { x: tx, y: (a ? a.y + a.h : y) + 0.5 * u, w: tw, size: 2.1, face: s.y.b, color: t.muted, name: `Dish ${i + 1} note`, lines: 2 });
    }
  });
  tt(c, [k.note, k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 4.4 * u, w: g.w, size: fu(c, 2), face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 });
  end(c, k);
}

/** Specials board: colour header band with seal, section tabs on the left, lists on the right, specials box. */
export function m6Board(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const hh = bd(g, 20, 26) * u;
  c.rect(0, 0, W, hh, t.accent, 'Header band');
  const ia = inkOn(t.accent);
  block(c, s, { kicker: k.kicker, head: k.brand }, { x: g.M, w: g.w * 0.7, y0: g.M * 0.8, y1: hh - 3 * u, anchor: 'middle', hs: bd(g, 9, 10), kColor: ia, hColor: ia, lines: 2, bg: t.accent });
  const D = bd(g, 16, 22) * u;
  c.path(W - g.M - D, hh - D * 0.55, D, D, seal(D, 22, 0.88), t.accent2, 'Seal');
  const st = tt(c, k.off, { x: W - g.M - D * 0.85, y: 0, w: D * 0.7, size: fu(c, bd(g, 2.2, 2.6)), face: s.y.h, color: inkOn(t.accent2), name: 'Seal text', align: 'center', lines: 3 });
  if (st) st.y = Math.round((hh - D * 0.05 - st.h / 2) * 100) / 100;
  const secs = sections(k);
  const spH = bd(g, 22, 30) * u;
  const y0 = hh + bd(g, 9, 14) * u, y1 = H - g.M - spH - 4 * u;
  const tabW = g.dl ? 0 : g.w * 0.26;
  const total = secs.reduce((a, x) => a + x.items.length + 1.2, 0);
  let y = y0;
  const avail = y1 - y0;
  let size = bd(g, 4, 4.8);
  for (let tries = 0; tries < 14; tries++) {
    const mark = c.page.objects.length, pm = c.problems.length;
    y = y0;
    secs.forEach((sec, i) => {
      const h0 = y;
      if (g.dl) { const hd = tt(c, sec.title, { x: g.M, y, w: g.w, size: size * 1.3, face: s.y.h, color: ak(s), name: `${sec.title} heading`, lines: 1 }); y = (hd ? hd.y + hd.h : y) + 1 * u; }
      else tt(c, sec.title, { x: g.M, y, w: tabW - 2 * u, size: size * 1.3, face: s.y.h, color: ak(s), name: `${sec.title} heading`, lines: 2 });
      sec.items.forEach((it, j) => { const b = leader6(c, s, it[0] ?? '', it[1], it[2], g.M + tabW, y, g.w - tabW, { size, idx: i * 20 + j, acc: t.ink }); y = b + size * 0.7 * u; });
      y = Math.max(y, h0 + size * 2 * u) + size * 0.6 * u;
      if (i < secs.length - 1) { c.rect(g.M, y, g.w, Math.max(2, 0.12 * u), t.line, `Section rule ${i + 1}`); y += size * 0.9 * u; }
    });
    if (y <= y1 || size <= fu(c, 1.5)) break;
    c.page.objects.splice(mark); c.problems.length = pm;
    size *= 0.92;
  }
  void total; void avail;
  const sy = H - g.M - spH;
  c.rect(g.M, sy, g.w, spH, t.bg2, 'Specials box', { radius: 1.6 * u, stroke: { c: t.accent, w: Math.max(2, 0.25 * u), dash: [1.2 * u, 0.8 * u] } });
  const sh = tt(c, k.head, { x: g.M + 4 * u, y: sy + 3 * u, w: g.w - 8 * u, size: fu(c, bd(g, 3, 3.6)), face: s.y.h, color: ak(s, t.bg2), name: 'Specials title', lines: 1 });
  tt(c, k.sub, { x: g.M + 4 * u, y: (sh ? sh.y + sh.h : sy) + 1 * u, w: g.w - 8 * u, size: fu(c, bd(g, 2.2, 2.8)), face: s.y.b, color: t.ink, name: 'Specials text', lines: 4 });
  tt(c, [k.place, k.phone].filter(Boolean).join('  ·  '), { x: g.M, y: H - g.M * 0.6 - 1.2 * u, w: g.w, size: fu(c, 1.8), face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 1 });
  end(c, k);
}

void [E, an];
