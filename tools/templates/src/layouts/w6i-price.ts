/**
 * W6-I price lists (A4 print and square social): editorial two-column with leaders, stacked tier bars, dark menu
 * board, Swiss numbered table, photo sidebar, round price badges, glass panels. Items: '#Section' starts a section,
 * 'name|price|note' is a row. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj, TextObj } from '@art/schema';
import type { Face } from '../fonts.ts';
import {
  E, an, withAlpha, mix, NONE, sty6, inkOn, grad, grain, mesh, hair, vhair, tt, end, pic, ak, push, soft, n1,
} from './w6i-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const mn = (c: Ctx) => c.minFont / c.u + 0.05;
type Sec = { title?: string; rows: [string, string, string][] };
function sections(items: string[] | undefined): Sec[] {
  const out: Sec[] = [];
  let cur: Sec = { rows: [] };
  for (const it of items ?? []) {
    if (it.startsWith('#')) { if (cur.title || cur.rows.length) out.push(cur); cur = { title: it.slice(1).trim(), rows: [] }; continue; }
    const [a, b, x] = it.split('|');
    cur.rows.push([(a ?? '').trim(), (b ?? '').trim(), (x ?? '').trim()]);
  }
  if (cur.title || cur.rows.length) out.push(cur);
  return out;
}
const isA4 = (c: Ctx) => c.H > c.W * 1.2;
/** dotted leader between x0 and x1 at y */
function leader(c: Ctx, x0: number, x1: number, y: number, col: string, i: number): Obj | null {
  if (x1 - x0 < 3 * c.u) return null;
  const r = Math.max(1.6, 0.12 * c.u), step = 0.9 * c.u;
  let d = '';
  for (let x = r; x < x1 - x0 - r; x += step) d += `M${n1(x - r)} ${n1(r)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(x + r)} ${n1(r)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(x - r)} ${n1(r)}Z`;
  return c.path(x0, y - r, x1 - x0, 2 * r, d, col, `Leader ${i}`);
}
/** One price row: name (+ note under), leader, price at right. Returns bottom y. */
function priceRow(c: Ctx, s: ReturnType<typeof sty6>, row: [string, string, string], x: number, y: number, w: number, o: { size: number; ink: string; muted: string; pcol: string; face?: Face; pface?: Face; leader?: boolean; i: number; delay: number }) {
  const m = mn(c), u = c.u;
  const pr = tt(c, row[1], { x: x + w * 0.6, y, w: w * 0.4, size: o.size, face: o.pface ?? s.y.h, color: o.pcol, name: `Price ${o.i}`, align: 'right', lines: 1 });
  if (pr) c.hug(pr);
  const nmw = (pr ? pr.x - x : w) - 2 * u;
  const nm = tt(c, row[0], { x, y, w: nmw, size: o.size, face: o.face ?? s.y.h, color: o.ink, name: `Item ${o.i}`, lines: 2 });
  let bot = Math.max(nm ? nm.y + nm.h : y, pr ? pr.y + pr.h : y);
  const objs: (Obj | null)[] = [nm, pr];
  if (o.leader !== false && nm && pr) {
    const lw = (c as unknown as { __m?: number }).__m; void lw;
    const nmEnd = nm.x + Math.min(nm.w, c.hug({ ...nm } as TextObj).w) + 1 * u;
    objs.push(leader(c, nmEnd, pr.x - 1 * u, nm.y + nm.h * 0.72, withAlpha(o.ink, 0.35), o.i));
  }
  if (row[2]) {
    const nt = tt(c, row[2], { x, y: bot + 0.3 * u, w: nmw, size: Math.max(m, o.size * 0.62), face: s.y.b, color: o.muted, name: `Note ${o.i}`, lines: 2 });
    if (nt) { objs.push(nt); bot = nt.y + nt.h; }
  }
  an(objs.filter(Boolean) as Obj[], E('fade', o.delay, 400));
  return bot;
}

/** Editorial: masthead, photo strip, two columns of sections with dotted leaders, footer contacts. */
export function i6PlEditorial(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  grain(c, t.ink, 900, 0.04);
  const M = (a4 ? 7 : 6) * u;
  an(tt(c, k.kicker, { x: M, y: M, w: W - 2 * M, size: Math.max(m, 2.2), face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 }), E('fade', 0, 400));
  const hd = tt(c, k.head, { x: M, y: M + (a4 ? 3.4 : 4) * u, w: W - 2 * M, size: a4 ? 8 : 6.6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 1 });
  an(hd, E('rise', 100, 600));
  let y = (hd ? hd.y + hd.h : M + 10 * u) + 2 * u;
  an(hair(c, M, y, W - 2 * M, t.ink, 'Top rule'), E('wipe', 300, 600));
  if (a4) {
    const ph = H * 0.17;
    an(pic(c, k, 0, M, y + 2.4 * u, W - 2 * M, ph, { name: 'Photo strip' }), E('fade', 300, 700));
    y += ph + 5 * u;
  } else y += 3 * u;
  const secs = sections(k.items);
  const cols = 2, gap = 5 * u, cw = (W - 2 * M - gap) / cols;
  const bottom = H - M - (k.web || k.phone ? 5 * u : 0);
  const per = Math.ceil(secs.length / cols);
  let idx = 0;
  for (let col = 0; col < cols; col++) {
    let yy = y;
    const x = M + col * (cw + gap);
    for (const sec of secs.slice(col * per, col * per + per)) {
      const st = tt(c, sec.title, { x, y: yy, w: cw, size: Math.max(m, a4 ? 2.6 : 3), face: s.y.l, color: ak(s), name: `Section ${sec.title}`, lines: 1 });
      if (st) { an(st, E('fade', 500, 400)); yy = st.y + st.h + 1.6 * u; }
      for (const row of sec.rows) {
        if (yy > bottom - 4 * u) break;
        yy = priceRow(c, s, row, x, yy, cw, { size: Math.max(m, a4 ? 2.7 : 2.7), ink: t.ink, muted: t.muted, pcol: t.ink, face: s.y.b, i: ++idx, delay: 600 + idx * 50 }) + (a4 ? 1.8 : 1.4) * u;
      }
      yy += (a4 ? 2.6 : 2) * u;
    }
  }
  if (cols === 2) an(vhair(c, M + cw + gap / 2, y, bottom - y - 2 * u, t.line, 'Column rule'), E('mask-down', 500, 600));
  const ft = [k.brand, k.phone, k.web].filter(Boolean).join('   ·   ');
  an(tt(c, ft, { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 }), E('fade', 1200, 400));
  end(c, k, 7000);
}

/** Tier bars: stacked full-width packages (name + features + price block), the featured one inverted. */
export function i6PlTiers(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  const M = 6 * u;
  an(tt(c, k.brand, { x: M, y: M, w: W - 2 * M, size: Math.max(m, 2.4), face: s.y.l, color: ak(s), name: 'Brand', lines: 1 }), E('fade', 0, 400));
  const hd = tt(c, k.head, { x: M, y: M + 4 * u, w: W * 0.8, size: a4 ? 8 : 6.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2 });
  an(hd, E('rise', 100, 600));
  const sub = tt(c, k.sub, { x: M, y: (hd ? hd.y + hd.h : M + 14 * u) + 1.4 * u, w: W * 0.8, size: Math.max(m, 2.4), face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 });
  an(sub, E('fade', 300, 400));
  const tiers = (k.items ?? []).map((x) => x.split('|').map((p) => p.trim()));
  const y0 = (sub ? sub.y + sub.h : M + 22 * u) + 4 * u, y1 = H - M - (k.note ? 5 * u : 0), gap = 2 * u;
  const n = Math.max(1, tiers.length), th = (y1 - y0 - gap * (n - 1)) / n;
  const feat = Number(k.labels?.feat ?? 1);
  tiers.forEach(([name, price, per, feats], i) => {
    const y = y0 + i * (th + gap), F = i === feat;
    const bg = F ? t.ink : t.surface, ink = F ? t.bg : t.ink, mut = F ? withAlpha(t.bg, 0.8) : t.muted;
    const card = c.rect(M, y, W - 2 * M, th, bg, `Tier ${i + 1}`, { radius: 2 * u, ...(F ? {} : { stroke: { c: t.line, w: Math.max(2, 0.12 * u) } }) });
    const pw = (W - 2 * M) * 0.3;
    const pb = c.rect(W - M - pw, y, pw, th, F ? t.accent : t.bg2, `Price block ${i + 1}`, { radius: 2 * u });
    const pink = inkOn(F ? t.accent : t.bg2, s);
    const pr = tt(c, price, { x: W - M - pw + 2 * u, y: y + th * 0.2, w: pw - 4 * u, size: a4 ? 7 : 5.4, face: s.y.h, color: pink, name: `Tier price ${i + 1}`, align: 'center', lines: 1 });
    const pp = tt(c, per, { x: W - M - pw + 2 * u, y: (pr ? pr.y + pr.h : y + th / 2), w: pw - 4 * u, size: m, face: s.y.l, color: pink, name: `Tier period ${i + 1}`, align: 'center', lines: 1 });
    if (pr && pp) { const tot = pr.h + pp.h; pr.y = r2(y + (th - tot) / 2); pp.y = r2(pr.y + pr.h); }
    const tx = M + 4 * u, tw = W - 2 * M - pw - 8 * u;
    const nm = tt(c, name, { x: tx, y: y + 3 * u, w: tw, size: a4 ? 4.4 : 4, face: s.y.h, color: ink, name: `Tier name ${i + 1}`, lines: 1 });
    const ft = tt(c, (feats ?? '').split(';').map((x) => x.trim()).filter(Boolean).join('  ·  '), { x: tx, y: (nm ? nm.y + nm.h : y + 8 * u) + 1 * u, w: tw, size: Math.max(m, 2.4), face: s.y.b, color: mut, name: `Tier features ${i + 1}`, lines: 3, maxH: th - (nm ? nm.h : 5 * u) - 6 * u });
    const tag = F && k.labels?.tag ? tt(c, k.labels.tag, { x: tx, y: y + 3.2 * u, w: tw, size: m, face: s.y.l, color: push(t.accent, t.ink, 4.6), name: 'Featured tag', align: 'right', lines: 1 }) : null;
    an([card, pb, pr, pp, nm, ft, tag].filter(Boolean) as Obj[], E('rise', 400 + i * 160, 600));
  });
  an(tt(c, k.note, { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.b, color: t.muted, name: 'Note', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 7000);
}

/** Menu board: dark slate, condensed headline, sections in outlined boxes, accent prices. */
export function i6PlBoard(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  grain(c, '#ffffff', 1200, 0.05);
  const M = 5 * u;
  an(c.rect(2.4 * u, 2.4 * u, W - 4.8 * u, H - 4.8 * u, NONE, 'Board frame', { stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(3, 0.3 * u) }, radius: 1 * u }), E('fade', 0, 600));
  const hd = tt(c, k.head, { x: M, y: M + 1 * u, w: W - 2 * M, size: a4 ? 11 : 8.6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 1 });
  an(hd, E('drop', 100, 700));
  const kk = tt(c, k.kicker, { x: M, y: (hd ? hd.y + hd.h : M + 12 * u) + 0.4 * u, w: W - 2 * M, size: Math.max(m, 2.4), face: s.y.l, color: t.accent, name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 300, 400));
  const secs = sections(k.items);
  const y0 = (kk ? kk.y + kk.h : M + 18 * u) + 3.4 * u, y1 = H - M - (k.phone || k.web ? 4 * u : 0);
  const cols = a4 ? 1 : 2, gap = 3 * u;
  const rowsN = Math.ceil(secs.length / cols);
  const cw = (W - 2 * M - gap * (cols - 1)) / cols, bh = (y1 - y0 - gap * (rowsN - 1)) / rowsN;
  let idx = 0;
  secs.forEach((sec, i) => {
    const x = M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (bh + gap);
    const box = c.rect(x, y, cw, bh, NONE, `Section box ${i + 1}`, { radius: 1.2 * u, stroke: { c: withAlpha(t.ink, 0.35), w: Math.max(2, 0.14 * u) } });
    an(box, E('fade', 400 + i * 120, 500));
    const st = tt(c, sec.title, { x: x + 2.6 * u, y: y + 2.2 * u, w: cw - 5.2 * u, size: a4 ? 4 : 3.4, face: s.y.h, color: t.accent, name: `Section ${i + 1}`, lines: 1 });
    an(st, E('fade', 450 + i * 120, 400));
    let yy = (st ? st.y + st.h : y + 6 * u) + 1.4 * u;
    for (const row of sec.rows) {
      if (yy > y + bh - 4 * u) break;
      yy = priceRow(c, s, row, x + 2.6 * u, yy, cw - 5.2 * u, { size: Math.max(m, a4 ? 2.6 : 2.6), ink: t.ink, muted: t.muted, pcol: t.accent, face: s.y.b, i: ++idx, delay: 600 + idx * 50 }) + 1.1 * u;
    }
  });
  an(tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 }), E('fade', 1200, 400));
  end(c, k, 7000);
}

/** Swiss table: huge header numeral, hairline grid, numbered rows with price column, red accent rule. */
export function i6PlSwiss(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  const M = 6 * u;
  const big = tt(c, k.labels?.year ?? k.off, { x: M - 0.6 * u, y: M - 1 * u, w: W * 0.5, size: a4 ? 17 : 14, face: s.y.h, color: t.accent, name: 'Header numeral', lines: 1 });
  an(big, E('mask-up', 0, 800));
  const hx = W * 0.56, hw = W - hx - M;
  const kk = tt(c, k.kicker, { x: hx, y: M, w: hw, size: Math.max(m, 2.2), face: s.y.l, color: t.muted, name: 'Kicker', lines: 1 });
  const hd = tt(c, k.head, { x: hx, y: (kk ? kk.y + kk.h : M) + 1 * u, w: hw, size: a4 ? 5.4 : 5, face: s.y.h, color: t.ink, name: 'Headline', lines: 3 });
  an([kk, hd].filter(Boolean) as Obj[], E('rise', 300, 600));
  let y = Math.max(big ? big.y + big.h : 0, hd ? hd.y + hd.h : 0) + 4 * u;
  an(c.rect(M, y, W - 2 * M, Math.max(4, 0.5 * u), t.ink, 'Header rule'), E('wipe', 500, 600));
  y += 2.4 * u;
  const rows = (k.items ?? []).filter((x) => !x.startsWith('#')).map((x) => x.split('|').map((p) => p.trim()));
  const bottom = H - M - (k.web || k.phone ? 5 * u : 0);
  const rh = Math.min((bottom - y) / Math.max(1, rows.length), (a4 ? 13 : 11) * u);
  rows.forEach(([a, b, x2], i) => {
    const ry = y + i * rh;
    const num = tt(c, String(i + 1).padStart(2, '0'), { x: M, y: ry + 0.8 * u, w: 7 * u, size: Math.max(m, 2.4), face: s.y.l, color: push(t.accent, t.bg, 4.6), name: `Row number ${i + 1}`, lines: 1 });
    const nm = tt(c, a, { x: M + 8 * u, y: ry + 0.4 * u, w: W * 0.46, size: Math.max(m, a4 ? 3.4 : 3), face: s.y.h, color: t.ink, name: `Item ${i + 1}`, lines: 1 });
    const nt = tt(c, x2, { x: W * 0.56, y: ry + 0.8 * u, w: W * 0.24, size: m, face: s.y.b, color: t.muted, name: `Note ${i + 1}`, lines: 2, maxH: rh - 1.4 * u });
    const pr = tt(c, b, { x: W - M - 18 * u, y: ry + 0.4 * u, w: 18 * u, size: Math.max(m, a4 ? 3.4 : 3), face: s.y.h, color: t.ink, name: `Price ${i + 1}`, align: 'right', lines: 1 });
    const ln = hair(c, M, ry + rh - 0.6 * u, W - 2 * M, t.line, `Row rule ${i + 1}`);
    an([num, nm, nt, pr, ln].filter(Boolean) as Obj[], E('fade', 600 + i * 80, 400));
  });
  an(tt(c, [k.brand, k.phone, k.web].filter(Boolean).join('   /   '), { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.l, color: t.ink, name: 'Footer', lines: 2 }), E('fade', 1200, 400));
  end(c, k, 7000);
}

/** Photo sidebar: tall photo column with the brand on a colour tab, list of sections on the right. */
export function i6PlSide(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  const pw = W * (a4 ? 0.34 : 0.38);
  an(pic(c, k, 0, 0, 0, pw, H, { name: 'Photo column' }), E('fade', 0, 800));
  const tabH = (a4 ? 14 : 16) * u;
  an(c.rect(0, H - tabH, pw, tabH, t.accent, 'Brand tab'), E('mask-up', 300, 600));
  an(tt(c, k.brand, { x: 3 * u, y: H - tabH + 3 * u, w: pw - 6 * u, size: a4 ? 3.6 : 3.4, face: s.y.h, color: inkOn(t.accent, s), name: 'Brand', lines: 2, maxH: tabH - 6 * u }), E('fade', 500, 400));
  const x = pw + 5 * u, w = W - x - 5 * u;
  const kk = tt(c, k.kicker, { x, y: 5 * u, w, size: Math.max(m, 2.2), face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  const hd = tt(c, k.head, { x, y: (kk ? kk.y + kk.h : 5 * u) + 1 * u, w, size: a4 ? 6.6 : 5.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2 });
  an([kk, hd].filter(Boolean) as Obj[], E('rise', 200, 600));
  let y = (hd ? hd.y + hd.h : 16 * u) + 4 * u;
  const bottom = H - 5 * u - (k.phone || k.web ? 4 * u : 0);
  let idx = 0;
  for (const sec of sections(k.items)) {
    const st = tt(c, sec.title, { x, y, w, size: Math.max(m, a4 ? 2.4 : 2.6), face: s.y.l, color: t.ink, name: `Section ${sec.title}`, lines: 1, extra: { bgBox: { c: t.bg2, pad: 0.6 * u, radius: 0.4 * u } } });
    if (st) { an(st, E('fade', 500, 400)); y = st.y + st.h + 1.8 * u; }
    for (const row of sec.rows) {
      if (y > bottom - 4 * u) break;
      y = priceRow(c, s, row, x, y, w, { size: Math.max(m, a4 ? 2.4 : 2.6), ink: t.ink, muted: t.muted, pcol: ak(s, t.bg), face: s.y.b, leader: false, i: ++idx, delay: 600 + idx * 50 }) + 1.2 * u;
    }
    y += 2 * u;
  }
  an(tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x, y: H - 5 * u - m * u * 1.2, w, size: m, face: s.y.l, color: t.muted, name: 'Footer', lines: 2 }), E('fade', 1200, 400));
  end(c, k, 7000);
}

/** Round price badges: services as circles (price inside, name under) on a soft grid. */
export function i6PlBadges(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(grad(t.bg, t.bg2, 170));
  const M = 6 * u;
  an(tt(c, k.brand, { x: M, y: M, w: W - 2 * M, size: Math.max(m, 2.4), face: s.y.l, color: ak(s, t.bg2), name: 'Brand', align: 'center', lines: 1 }), E('fade', 0, 400));
  const hd = tt(c, k.head, { x: M, y: M + 4 * u, w: W - 2 * M, size: a4 ? 8 : 6.6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2 });
  an(hd, E('rise', 100, 600));
  const rows = (k.items ?? []).filter((x) => !x.startsWith('#')).map((x) => x.split('|').map((p) => p.trim()));
  const cols = 3, n = rows.length, rowsN = Math.ceil(n / cols);
  const y0 = (hd ? hd.y + hd.h : M + 14 * u) + 5 * u, y1 = H - M - (k.note ? 6 * u : 0);
  const cw = (W - 2 * M) / cols, ch = (y1 - y0) / rowsN;
  const D = Math.min(cw * 0.62, ch * 0.56);
  rows.forEach(([a, b, x2], i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const cx = M + col * cw + cw / 2, cy = y0 + row * ch;
    const alt = (i + row) % 2 === 0;
    const fill = alt ? t.accent : t.surface;
    const disc = c.ellipse(cx - D / 2, cy, D, D, fill, `Badge ${i + 1}`, { shadow: soft(c, 0.1, 0.5, 2), ...(alt ? {} : { stroke: { c: t.line, w: Math.max(2, 0.14 * u) } }) });
    const pr = tt(c, b, { x: cx - D * 0.42, y: cy, w: D * 0.84, size: D / u * 0.24, face: s.y.h, color: alt ? inkOn(t.accent, s) : t.ink, name: `Badge price ${i + 1}`, align: 'center', lines: 1 });
    if (pr) pr.y = r2(cy + (D - pr.h) / 2);
    const nm = tt(c, a, { x: cx - cw / 2 + 1 * u, y: cy + D + 1.4 * u, w: cw - 2 * u, size: Math.max(m, a4 ? 2.6 : 2.6), face: s.y.h, color: t.ink, name: `Service ${i + 1}`, align: 'center', lines: 1 });
    const nt = tt(c, x2, { x: cx - cw / 2 + 1 * u, y: (nm ? nm.y + nm.h : cy + D + 4 * u) + 0.2 * u, w: cw - 2 * u, size: m, face: s.y.b, color: t.muted, name: `Service note ${i + 1}`, align: 'center', lines: 1 });
    an([disc, pr, nm, nt].filter(Boolean) as Obj[], E('pop', 400 + i * 90, 500));
  });
  an(tt(c, k.note, { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.b, color: t.muted, name: 'Note', align: 'center', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 7000);
}

/** Glass panels: gradient mesh, one frosted panel per section, prices right-aligned. */
export function i6PlGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t } = s, { W, H, u } = c, m = mn(c), a4 = isA4(c);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent2, '#ffffff', 0.3)]), E('fade', 0, 1000));
  const dark = t.dark, ink = dark ? '#ffffff' : t.ink, mut = dark ? '#ece6f5' : t.muted;
  const M = 6 * u;
  const glass = dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.65) : withAlpha('#ffffff', 0.5);
  const hp = c.rect(M - 1 * u, M - 1 * u, W - 2 * M + 2 * u, 10 * u, glass, 'Header glass', { radius: 2.4 * u });
  an(hp, E('blur-in', 100, 600));
  const hd = tt(c, k.head, { x: M + 2 * u, y: M + 1 * u, w: W - 2 * M - 4 * u, size: a4 ? 8.4 : 6.8, face: s.y.h, color: ink, name: 'Headline', lines: 2 });
  an(hd, E('rise', 100, 600));
  const kk = tt(c, k.kicker, { x: M + 2 * u, y: (hd ? hd.y + hd.h : M + 10 * u) + 1 * u, w: W - 2 * M - 4 * u, size: Math.max(m, 2.4), face: s.y.l, color: ink, name: 'Kicker', lines: 1 });
  an(kk, E('fade', 300, 400));
  hp.h = Math.round(((kk ? kk.y + kk.h : hd ? hd.y + hd.h : M + 10 * u) + 2 * u - hp.y) * 100) / 100;
  const secs = sections(k.items);
  const y0 = (kk ? kk.y + kk.h : M + 16 * u) + 3.4 * u, y1 = H - M - (k.web ? 4 * u : 0), gap = 2.4 * u;
  const total = secs.reduce((a, x) => a + x.rows.length + 1.4, 0);
  let y = y0, idx = 0;
  secs.forEach((sec, i) => {
    const ph = (y1 - y0 - gap * (secs.length - 1)) * ((sec.rows.length + 1.4) / total);
    an(c.rect(M, y, W - 2 * M, ph, dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.65) : withAlpha('#ffffff', 0.5), `Glass panel ${i + 1}`, { radius: 2.4 * u, stroke: { c: withAlpha('#ffffff', 0.7), w: Math.max(2, 0.14 * u) } }), E('blur-in', 300 + i * 150, 700));
    const st = tt(c, sec.title, { x: M + 3 * u, y: y + 2.2 * u, w: W - 2 * M - 6 * u, size: Math.max(m, a4 ? 3.2 : 3), face: s.y.h, color: ink, name: `Section ${i + 1}`, lines: 1 });
    an(st, E('fade', 400 + i * 150, 400));
    let yy = (st ? st.y + st.h : y + 6 * u) + 1.2 * u;
    for (const row of sec.rows) {
      if (yy > y + ph - 3 * u) break;
      yy = priceRow(c, s, row, M + 3 * u, yy, W - 2 * M - 6 * u, { size: Math.max(m, a4 ? 2.4 : 2.5), ink, muted: mut, pcol: ink, face: s.y.b, i: ++idx, delay: 600 + idx * 50 }) + 1 * u;
    }
    y += ph + gap;
  });
  an(tt(c, k.web, { x: M, y: H - M - m * u * 1.2, w: W - 2 * M, size: m, face: s.y.l, color: ink, name: 'Website', lines: 1, extra: { bgBox: { c: dark ? withAlpha(mix(t.bg, '#000000', 0.25), 0.8) : withAlpha('#ffffff', 0.8), pad: 0.6 * u, radius: 0.4 * u } } }), E('fade', 1300, 400));
  end(c, k, 7000);
}
void push;
