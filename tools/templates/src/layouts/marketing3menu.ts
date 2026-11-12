/** WP13-B: menus (A4, DL) and price lists (A4, square). u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import { qr } from './print2-kit.ts';
import * as B from './print2-art.ts';
import * as K from './marketing3kit.ts';

type Sec = { title: string; rows: string[][] };
function sections(items: string[] = []): Sec[] {
  const out: Sec[] = [];
  for (const it of items) if (it.startsWith('#')) out.push({ title: it.slice(1), rows: [] }); else { if (!out.length) out.push({ title: '', rows: [] }); out.at(-1)!.rows.push(K.parts(it)); }
  return out;
}
function splitCols(secs: Sec[]): [Sec[], Sec[]] {
  const total = secs.reduce((a, x) => a + x.rows.length + 1.5, 0);
  let acc = 0, half = secs.length;
  for (let i = 0; i < secs.length; i++) { acc += secs[i]!.rows.length + 1.5; if (acc >= total / 2) { half = i + 1; break; } }
  if (half >= secs.length && secs.length > 1) half = secs.length - 1;
  return [secs.slice(0, half), secs.slice(half)];
}

/** One menu row: name ..... price, optional description. Returns the group. */
function leaderRow(c: Ctx, row: string[], x: number, w: number, s: number, o: { ink: string; muted: string; dots: string; size: number; leader?: boolean }): Obj[] {
  const [name, price, desc] = row;
  const { u } = c;
  const pt = c.text(price ?? '', { x: x + w - 16 * u, y: 0, w: 16 * u, size: o.size * s, role: 'head', weight: 700, name: 'Price', color: o.ink, align: 'right', maxLines: 1 });
  c.hug(pt);
  const nt = c.text(name ?? '', { x, y: 0, w: w - pt.w - 3 * u, size: o.size * s, role: 'head', weight: 600, name: 'Item', color: o.ink, maxLines: 2 });
  pt.y = nt.y + nt.h - pt.h;
  const out: Obj[] = [nt, pt];
  if (o.leader !== false) {
    const wide = c.text(name ?? '', { x: 0, y: -999, w: nt.w, size: nt.size, role: 'head', weight: 600, name: 'probe', maxLines: 2 });
    const lw = c.hug(wide).w; c.drop(wide);
    const lx = nt.x + (nt.h > nt.size * 2 ? 0 : lw) + 1.2 * u, lx1 = pt.x - 1.2 * u;
    if (nt.h <= nt.size * 2 && lx1 - lx > 3 * u) out.push(c.path(lx, nt.y + nt.h - nt.size * 0.42, lx1 - lx, 0.5 * u, K.dotsD(lx1 - lx, 0.18 * u, 0.6 * u), o.dots, 'Leader dots'));
  }
  if (desc) out.push(c.text(desc, { x, y: nt.y + nt.h + 0.4 * u, w: w - pt.w - 4 * u, size: o.size * 0.72 * s, name: 'Item note', color: o.muted, maxLines: 2 }));
  return out;
}

/** A4 restaurant menu: food photo header, title plate overlapping it, two columns with dotted leaders, footer bar + QR. */
export function m3MenuLeaders(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u, ph = H * 0.25;
  c.bg(pal.bg);
  c.rect(0, 0, W, ph, pal.deco, 'Photo backing');
  c.photo(0, 0, W, ph, 'none', undefined, {}, k.labels?.photo);
  c.rect(0, ph * 0.45, W, ph * 0.55, lin(180, withAlpha('#000000', 0), withAlpha('#000000', 0.35)), 'Photo shade');
  const pw = W * 0.72, px = (W - pw) / 2, py = ph - 9 * u, phh = 21 * u;
  c.rect(px, py, pw, phh, pal.surface, 'Title plate', { radius: 1.2 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.6 * u, 2.5 * u) });
  c.rect(px + 1.2 * u, py + 1.2 * u, pw - 2.4 * u, phh - 2.4 * u, { t: 'none' }, 'Plate rule', { radius: 0.8 * u, stroke: { c: pal.accent, w: 0.2 * u } });
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 2.2 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 8 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 2.3 * u, name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: py + 3 * u, y1: py + phh - 3 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  const fh = 12 * u, y0 = py + phh + 6 * u, y1 = H - fh - 5 * u;
  const colW = (W - 2 * M - 7 * u) / 2;
  const split = splitCols(sections(k.items));
  split.forEach((col, ci) => {
    const x = M + ci * (colW + 7 * u);
    c.fitStack(
      (s) => col.flatMap((sec, si) => [
        [
          ...(k.icons?.[si + (ci ? split[0].length : 0)] ? [c.icon(k.icons[si + (ci ? split[0].length : 0)]!, x, 0, 4.4 * u * s, pal.accent, 'Section icon')] : []),
          c.text(sec.title, { x: x + (k.icons?.length ? 6 * u * s : 0), y: 0, w: colW - 6 * u, size: 5.4 * u * s, role: 'head', name: 'Section', color: pal.accent, maxLines: 1 }),
        ],
        c.line(x, 0, colW, withAlpha(pal.accent, 0.5), 0.1 * u, 'Section rule'),
        ...sec.rows.map((rw) => leaderRow(c, rw, x, colW, s, { ink: pal.ink, muted: pal.muted, dots: withAlpha(pal.ink, 0.45), size: 3.7 * u })),
      ]),
      { y0, y1, gap: (s) => col.flatMap((sec) => [1.4 * u * s, 2.6 * u * s, ...sec.rows.map(() => 2.8 * u * s).slice(0, -1), 6.5 * u * s]), anchor: 'top' },
    );
  });
  c.rect(0, H - fh, W, fh, pal.accent, 'Footer bar');
  const qs = fh - 3 * u;
  if (k.web) { c.rect(W - M - qs - 0.6 * u, H - fh + 0.9 * u, qs + 1.2 * u, qs + 1.2 * u, '#ffffff', 'QR backing', { radius: 0.6 * u }); qr(c, W - M - qs, H - fh + 1.5 * u, qs, `https://${k.web}`, '#111111', '#ffffff'); }
  const ft = c.text([k.time, k.phone, k.place].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M - (k.web ? qs + 4 * u : 0), size: 2.4 * u, role: 'label', name: 'Footer', color: pal.onAccent, maxLines: 2 });
  K.vc(ft, H - fh / 2);
}

/** DL chalkboard / dark menu card: thin frame, script title, centred sections, ornament dividers. */
export function m3MenuChalk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.hatch(W, H, 1.6 * u, 0.06 * u), withAlpha(pal.ink, 0.05), 'Board texture');
  const ins = 4 * u;
  c.rect(ins, ins, W - 2 * ins, H - 2 * ins, { t: 'none' }, 'Frame', { stroke: { c: pal.accent, w: 0.5 * u } });
  c.rect(ins + 1.5 * u, ins + 1.5 * u, W - 2 * ins - 3 * u, H - 2 * ins - 3 * u, { t: 'none' }, 'Inner frame', { stroke: { c: withAlpha(pal.accent, 0.5), w: 0.15 * u } });
  const M = 12 * u;
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 16 * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
      c.path(W / 2 - 18 * u, 0, 36 * u, 3.5 * u, B.starBand(36 * u, 3.5 * u, 5), pal.accent, 'Ornament'),
    ],
    { y0: 10 * u, y1: H * 0.2, gap: () => 2 * u, anchor: 'middle' },
  );
  const secs = sections(k.items);
  const x = M, w = W - 2 * M;
  c.fitStack(
    (s) => secs.flatMap((sec) => [
      [
        c.line(x, 0, w * 0.22, withAlpha(pal.accent, 0.7), 0.15 * u, 'Section line left'),
        c.text(sec.title, { x: x + w * 0.25, y: -2.6 * u * s, w: w * 0.5, size: 6.6 * u * s, role: 'head', name: 'Section', color: pal.accent, align: 'center', maxLines: 1 }),
        c.line(x + w * 0.78, 0, w * 0.22, withAlpha(pal.accent, 0.7), 0.15 * u, 'Section line right'),
      ],
      ...sec.rows.map((rw) => leaderRow(c, rw, x, w, s, { ink: pal.ink, muted: pal.muted, dots: withAlpha(pal.ink, 0.3), size: 5.6 * u, leader: false })),
    ]),
    { y0: top.bottom + 7 * u, y1: H - 22 * u, gap: (s) => secs.flatMap((sec) => [4 * u * s, ...sec.rows.map(() => 3.6 * u * s).slice(0, -1), 8 * u * s]), anchor: 'top' },
  );
  const ft = c.fitStack((s) => [
    k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3.3 * u * s, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Order button' }) : null,
    c.text([k.phone, k.time].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * s, name: 'Footer', color: pal.muted, align: 'center', maxLines: 2 }),
  ], { y0: H - 21 * u, y1: H - 9 * u, gap: () => 2 * u, anchor: 'middle' });
  void ft;
}

/** Set-menu / combo card grid (A4): header, 2 x 3 cards with round food photos and price discs, footer. */
export function m3MenuSets(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H * 0.3, K.waveFill(W, H * 0.3, 2 * u, 1.2, 1), pal.bg2, 'Header wave', { flipY: true });
  c.path(W * 0.62, -6 * u, 46 * u, 46 * u, K.ringsD(46 * u, 46 * u, 5, 0.25 * u), withAlpha(pal.accent, 0.25), 'Rings');
  const hd = c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.7, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.66, size: 2.6 * u, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H * 0.22, gap: () => 1.8 * u, anchor: 'middle' },
  );
  const rows = K.rowsOf(k).slice(0, 6);
  const cols = 2, rN = Math.ceil(rows.length / cols), gap = 4 * u;
  const gy0 = Math.max(hd.bottom + 5 * u, H * 0.24), gy1 = H - 14 * u;
  const cw = (W - 2 * M - gap) / cols, ch = (gy1 - gy0 - gap * (rN - 1)) / rN;
  rows.forEach((rw, i) => {
    const [name, price, desc] = rw;
    const x = M + (i % cols) * (cw + gap), y = gy0 + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.08), 0, 0.4 * u, 1.6 * u) });
    const R = Math.min(ch * 0.4, cw * 0.19);
    const pcx = x + 3 * u + R, pcy = y + ch / 2;
    c.circle(pcx, pcy, R + 0.8 * u, pal.deco, 'Photo ring');
    c.photo(pcx - R, pcy - R, 2 * R, 2 * R, 'circle', undefined, {}, k.labels?.photo ?? 'food');
    const pr = 6.5 * u;
    c.circle(pcx + R * 0.72, pcy + R * 0.72, pr, pal.accent, 'Price disc', { stroke: { c: pal.surface, w: 0.5 * u } });
    const ptx = c.text(price ?? '', { x: pcx + R * 0.72 - pr * 0.85, y: 0, w: pr * 1.7, size: 2.6 * u, role: 'head', name: 'Price', color: pal.onAccent, align: 'center', maxLines: 1, minSize: 1 });
    K.vc(ptx, pcy + R * 0.72);
    const tx = pcx + R + pr * 0.9 + 1.5 * u, tw = x + cw - 2.5 * u - tx;
    c.fitStack((s) => [
      c.text(String(i + 1).padStart(2, '0'), { x: tx, y: 0, w: tw, size: 2.2 * u, role: 'label', name: 'Number', color: pal.muted, maxLines: 1 }),
      c.text(name ?? '', { x: tx, y: 0, w: tw, size: 3.8 * u * s, role: 'head', name: 'Set name', color: pal.ink, maxLines: 2 }),
      desc ? c.text(desc.split(';').map((d) => '• ' + d.trim()).join('\n'), { x: tx, y: 0, w: tw, size: 2.7 * u * s, name: 'Contents', color: pal.muted, maxLines: 7 }) : null,
    ], { y0: y + 2.5 * u, y1: y + ch - 2.5 * u, gap: () => 1 * u, anchor: 'middle' });
  });
  c.rect(0, H - 10 * u, W, 10 * u, pal.ink, 'Footer bar');
  const ft = c.text([k.note, k.phone, k.place].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.3 * u, role: 'label', name: 'Footer', color: pal.bg, align: 'center', maxLines: 1 });
  K.vc(ft, H - 5 * u);
}

/** Café drinks menu: tall photo column, sections with S/M/L price columns and section icons. */
export function m3MenuCafe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W * 0.3;
  c.rect(W - pw, 0, pw, H, pal.deco, 'Photo backing');
  c.photo(W - pw, 0, pw, H * 0.62, 'none', undefined, {}, k.labels?.photo ?? 'coffee');
  c.rect(W - pw, H * 0.62, pw, H * 0.38, pal.accent, 'Side panel');
  c.path(W - pw, H * 0.62 - 3 * u, pw, 6 * u, K.waveFill(pw, 6 * u, 1.5 * u, 1, 0), pal.accent, 'Panel wave');
  const sx = W - pw + 4 * u, sw = pw - 8 * u;
  c.fitStack((s) => [
    k.quote ? c.text(k.quote, { x: sx, y: 0, w: sw, size: 3.6 * u * s, role: 'script', name: 'Side quote', color: pal.onAccent, maxLines: 5 }) : null,
    c.line(sx, 0, 10 * u, withAlpha(pal.onAccent, 0.6), 0.15 * u, 'Side rule'),
    c.text([k.time, k.phone, k.place].filter(Boolean).join('\n'), { x: sx, y: 0, w: sw, size: 2.3 * u * s, name: 'Side info', color: pal.onAccent, maxLines: 6 }),
  ], { y0: H * 0.67, y1: H - 6 * u, gap: () => 3 * u, anchor: 'middle' });
  const M = 7 * u, cw = W - pw - 2 * M;
  const hd = c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x: M, y: 0, w: cw, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: cw, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: cw, size: 2.5 * u, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: M, y1: H * 0.2, gap: () => 1.5 * u, anchor: 'bottom' });
  const L = k.labels ?? {};
  const heads = [L.c1, L.c2, L.c3].filter(Boolean) as string[];
  const pcw = 9 * u, nameW = cw - pcw * heads.length;
  const secs = sections(k.items);
  c.fitStack(
    (s) => secs.flatMap((sec, si) => [
      [
        c.circle(M + 2.6 * u * s, 2.6 * u * s, 2.6 * u * s, pal.accent, 'Section icon disc'),
        c.icon(k.icons?.[si] ?? 'lucide:coffee', M + 1.1 * u * s, 1.1 * u * s, 3 * u * s, pal.onAccent, 'Section icon'),
        c.text(sec.title, { x: M + 7 * u, y: 0.2 * u, w: nameW - 7 * u, size: 4.8 * u * s, role: 'head', name: 'Section', color: pal.ink, maxLines: 1 }),
        ...heads.map((h, j) => c.text(h, { x: M + nameW + j * pcw, y: 1.4 * u * s, w: pcw, size: 2.1 * u, role: 'label', name: `Column ${j + 1}`, color: pal.muted, align: 'right', maxLines: 1 })),
      ],
      ...sec.rows.map((rw, ri) => {
        const nt = c.text(rw[0] ?? '', { x: M, y: 0, w: nameW - 2 * u, size: 3.4 * u * s, name: 'Item', color: pal.ink, maxLines: 1 });
        const g: Obj[] = [nt, ...rw.slice(1, 1 + heads.length).map((p, j) => c.text(p, { x: M + nameW + j * pcw, y: 0, w: pcw, size: 3.4 * u * s, role: 'head', weight: 700, name: 'Price', color: pal.ink, align: 'right', maxLines: 1 }))];
        if (ri < sec.rows.length - 1) g.push(c.line(M, nt.h + 1.1 * u * s, cw, withAlpha(pal.ink, 0.12), 0.06 * u, 'Row rule'));
        return g;
      }),
    ]),
    { y0: hd.bottom + 6 * u, y1: H - 7 * u, gap: (s) => secs.flatMap((sec) => [3 * u * s, ...sec.rows.map(() => 3 * u * s).slice(0, -1), 7 * u * s]), anchor: 'top' },
  );
}

/* ---------------- price lists ---------------- */

/** Package tiers: three cards (middle one highlighted with a badge), feature ticks, CTA under each. */
export function m3PriceTiers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sq = H / W < 1.2;
  const M = sq ? 5 * u : 6 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, H * 0.62, W, H * 0.38, K.waveFill(W, H * 0.38, 2.5 * u, 1.3, 0.5), withAlpha(pal.accent, 0.08), 'Wave');
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: (sq ? 2.6 : 2.4) * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: (sq ? 7 : 8) * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M * 2, y: 0, w: W - 4 * M, size: (sq ? 2.8 : 2.6) * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
  ], { y0: M, y1: sq ? H * 0.24 : H * 0.2, gap: () => 1.6 * u, anchor: 'middle' });
  const tiers = K.rowsOf(k).slice(0, 3);
  const gap = sq ? 2.4 * u : 3 * u;
  const cw = (W - 2 * M - gap * 2) / 3;
  const y0 = hd.bottom + (sq ? 6 : 8) * u, y1 = H - (k.note ? (sq ? 9 : 10) : 5) * u;
  const fs = sq ? 2.4 * u : 2.3 * u;
  if (!sq) {
    // tall pages: three horizontal plan rows (price block left, features in two columns right)
    const g2 = 4 * u, rh = (y1 - y0 - 2 * g2) / 3;
    tiers.forEach(([name, price, period, feats], i) => {
      const hi = i === 1, y = y0 + i * (rh + g2), x = M, w = W - 2 * M;
      const ink = hi ? pal.onAccent : pal.ink, mut = hi ? pal.onAccent : pal.muted;
      c.rect(x, y, w, rh, hi ? pal.accent : pal.surface, hi ? 'Highlighted card' : 'Card', { radius: 2.5 * u, shadow: shadow(withAlpha('#000000', hi ? 0.2 : 0.08), 0, 0.5 * u, 2 * u) });
      if (hi && k.labels?.badge) pill(c, k.labels.badge, { x: x + w - 4 * u, y: y - 2.4 * u, size: 2.4 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Badge' });
      const lw = w * 0.36;
      c.fitStack((s) => [
        c.text(name ?? '', { x: x + 4 * u, y: 0, w: lw - 6 * u, size: 3 * u * s, role: 'label', name: 'Plan name', color: ink, maxLines: 1 }),
        c.text(price ?? '', { x: x + 4 * u, y: 0, w: lw - 6 * u, size: 9 * u * s, role: 'num', name: 'Plan price', color: ink, maxLines: 1 }),
        period ? c.text(period, { x: x + 4 * u, y: 0, w: lw - 6 * u, size: 2.6 * u * s, name: 'Period', color: mut, maxLines: 1 }) : null,
        k.cta ? pill(c, k.cta, { x: x + 4 * u, y: 0, size: 2.4 * u * s, bg: hi ? pal.onAccent : pal.accent, color: hi ? pal.accent : pal.onAccent, name: 'Plan button' }) : null,
      ], { y0: y + 3 * u, y1: y + rh - 3 * u, gap: (s) => 1.4 * u * s, anchor: 'middle' });
      c.rect(x + lw, y + 4 * u, 0.15 * u, rh - 8 * u, withAlpha(ink, 0.25), 'Divider');
      const fl = (feats ?? '').split(';').filter(Boolean);
      const fx = x + lw + 4 * u, fw = (w - lw - 8 * u) / 2;
      c.fitStack((s) => {
        const rowsN = Math.ceil(fl.length / 2);
        return Array.from({ length: rowsN }, (_, r) => fl.slice(r * 2, r * 2 + 2).flatMap((ft, j) => [
          c.icon('lucide:circle-check', fx + j * fw, 0.3 * u, 3 * u * s, hi ? pal.onAccent : pal.accent, 'Tick'),
          c.text(ft.trim(), { x: fx + j * fw + 4.2 * u * s, y: 0, w: fw - 5 * u, size: 2.8 * u * s, name: 'Feature', color: ink, maxLines: 2 }),
        ]));
      }, { y0: y + 3 * u, y1: y + rh - 3 * u, gap: () => 2.4 * u, anchor: 'middle' });
    });
    if (k.note) c.text(k.note, { x: M, y: H - 7 * u, w: W - 2 * M, size: 2.4 * u, name: 'Note', color: pal.muted, align: 'center', maxLines: 1 });
    return;
  }
  tiers.forEach(([name, price, period, feats], i) => {
    const hi = i === 1;
    const x = M + i * (cw + gap), y = hi ? y0 - 2.5 * u : y0, h = y1 - y0 + (hi ? 2.5 * u : 0);
    const bgc = hi ? pal.accent : pal.surface, ink = hi ? pal.onAccent : pal.ink, mut = hi ? pal.onAccent : pal.muted;
    c.rect(x, y, cw, h, bgc, hi ? 'Highlighted card' : 'Card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', hi ? 0.2 : 0.08), 0, 0.5 * u, 2 * u) });
    if (hi && k.labels?.badge) pill(c, k.labels.badge, { x: x + cw / 2, y: y - 2.2 * u, size: fs * 0.85, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Badge' });
    const ix = x + 2.6 * u, iw = cw - 5.2 * u;
    c.fitStack((s) => [
      c.text(name ?? '', { x: ix, y: 0, w: iw, size: fs * 1.1, role: 'label', name: 'Plan name', color: ink, maxLines: 1 }),
      c.text(price ?? '', { x: ix, y: 0, w: iw, size: (sq ? 6.5 : 6) * u * s, role: 'num', name: 'Plan price', color: ink, maxLines: 1 }),
      period ? c.text(period, { x: ix, y: 0, w: iw, size: fs, name: 'Period', color: mut, maxLines: 1 }) : null,
      c.line(ix, 0, iw, withAlpha(ink, 0.25), 0.08 * u, 'Card rule'),
      ...(feats ?? '').split(';').filter(Boolean).map((ft) => {
        const ic = c.icon('lucide:check', ix, 0.2 * u, fs * 1.1, hi ? pal.onAccent : pal.accent, 'Tick');
        const t = c.text(ft.trim(), { x: ix + fs * 1.6, y: 0, w: iw - fs * 1.6, size: fs * s, name: 'Feature', color: ink, maxLines: 3 });
        return [ic, t];
      }),
    ], { y0: y + 3 * u, y1: y + h - (k.cta ? 9 : 3) * u, gap: (s) => [1 * u, 0.5 * u, 2 * u * s, 2 * u * s, ...Array(8).fill(1.4 * u * s)], anchor: 'top' });
    if (k.cta) pill(c, k.cta, { x: x + cw / 2, y: y + h - 7 * u, size: fs * 0.9, bg: hi ? pal.onAccent : pal.accent, color: hi ? pal.accent : pal.onAccent, anchor: 'center', name: 'Plan button', maxW: cw - 3 * u });
  });
  if (k.note) c.text(k.note, { x: M, y: H - (sq ? 6.5 : 7) * u, w: W - 2 * M, size: fs, name: 'Note', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Daily rate board (square): header strip with date chip, rows with icon discs, unit and price, trend arrows. */
export function m3PriceRows(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u;
  c.bg(pal.bg);
  const hh = H * 0.2;
  c.rect(0, 0, W, hh, pal.accent, 'Header');
  c.path(W * 0.55, 0, W * 0.45, hh, B.hatch(W * 0.45, hh, 2.6 * u, 0.3 * u), withAlpha(pal.onAccent, 0.1), 'Header texture');
  const ic = hh - 8 * u;
  c.rect(M, 4 * u, ic, ic, withAlpha(pal.onAccent, 0.16), 'Icon tile', { radius: 2 * u });
  c.icon(k.icon ?? 'lucide:shopping-basket', M + ic * 0.2, 4 * u + ic * 0.2, ic * 0.6, pal.onAccent, 'Header icon');
  const tx = M + ic + 3.5 * u;
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: tx, y: 0, w: W - tx - M, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
    c.text(k.head, { x: tx, y: 0, w: W - tx - M, size: 6.4 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 2 }),
  ], { y0: 3 * u, y1: hh - 3 * u, gap: () => 0.8 * u, anchor: 'middle' });
  if (k.date) pill(c, k.date, { x: W - M, y: hh - 3 * u, size: 2.4 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Date chip' });
  const L = k.labels ?? {};
  let y = hh + 5 * u;
  const hdr = [c.text(L.c1 ?? 'Item', { x: M + 9 * u, y, w: W * 0.4, size: 2.3 * u, role: 'label', name: 'Column 1', color: pal.muted, maxLines: 1 }), c.text(L.c2 ?? 'Price', { x: W - M - 30 * u, y, w: 24 * u, size: 2.3 * u, role: 'label', name: 'Column 2', color: pal.muted, align: 'right', maxLines: 1 })];
  y = hdr[0]!.y + hdr[0]!.h + 1.5 * u;
  const rows = K.rowsOf(k).slice(0, 9);
  const fh = k.note || k.brand ? 10 * u : 3 * u;
  const rh = Math.min(9.5 * u, (H - fh - 2 * u - y) / Math.max(rows.length, 1));
  rows.forEach(([name, unit, price, trend], i) => {
    const ry = y + i * rh, cy = ry + rh / 2;
    c.rect(M, ry + 0.4 * u, W - 2 * M, rh - 0.8 * u, i % 2 ? pal.bg : pal.surface, 'Row', { radius: 1.2 * u, ...(i % 2 ? {} : { shadow: shadow(withAlpha('#000000', 0.05), 0, 0.2 * u, 0.8 * u) }) });
    const r = Math.min(3.2 * u, rh * 0.34);
    c.circle(M + 2.2 * u + r, cy, r, withAlpha(pal.accent, 0.14), 'Icon disc');
    c.icon(k.icons?.[i] ?? 'lucide:circle-dot', M + 2.2 * u + r * 0.4, cy - r * 0.6, r * 1.2, pal.accent, 'Row icon');
    const nt = c.text(name ?? '', { x: M + 9 * u, y: 0, w: W * 0.42, size: 3 * u, role: 'head', weight: 600, name: 'Item', color: pal.ink, maxLines: 1 });
    K.vc(nt, cy);
    if (unit) { const ut = c.text(unit, { x: W * 0.5, y: 0, w: W * 0.16, size: 2.3 * u, name: 'Unit', color: pal.muted, maxLines: 1 }); K.vc(ut, cy); }
    const pt = c.text(price ?? '', { x: W - M - 30 * u, y: 0, w: 24 * u, size: 3.2 * u, role: 'head', weight: 700, name: 'Price', color: pal.ink, align: 'right', maxLines: 1 });
    K.vc(pt, cy);
    if (trend === 'up' || trend === 'down') c.icon(trend === 'up' ? 'lucide:trending-up' : 'lucide:trending-down', W - M - 5 * u, cy - 1.6 * u, 3.2 * u, trend === 'up' ? '#c0262d' : '#0f7a3d', trend === 'up' ? 'Price up' : 'Price down');
  });
  if (fh > 3 * u) {
    c.rect(0, H - 9 * u, W, 9 * u, pal.ink, 'Footer');
    const ft = c.text([k.note, k.brand].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.3 * u, name: 'Footer', color: pal.bg, align: 'center', maxLines: 1 });
    K.vc(ft, H - 4.5 * u);
  }
}

/** Service price list (A4): photo column with brand seal, sections with dotted leaders, booking strip. */
export function m3PriceSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W * 0.34;
  c.rect(0, 0, pw, H, pal.deco, 'Photo backing');
  c.photo(0, 0, pw, H, 'none', undefined, {}, k.labels?.photo);
  c.rect(0, 0, pw, H, lin(180, withAlpha(pal.accent, 0), withAlpha(pal.accent, 0.15), withAlpha(pal.accent, 0.9)), 'Photo tint');
  const R = 11 * u, cx = pw, cy = H * 0.16;
  c.circle(cx, cy, R + 1 * u, pal.bg, 'Seal ring');
  c.circle(cx, cy, R, pal.accent, 'Seal');
  c.icon(k.icon ?? 'lucide:sparkles', cx - R * 0.45, cy - R * 0.45, R * 0.9, pal.onAccent, 'Seal icon');
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: 4 * u, y: 0, w: pw - 10 * u, size: 4.6 * u * s, role: 'head', name: 'Brand', color: pal.onAccent, maxLines: 3 }),
    k.place ? c.text(k.place, { x: 4 * u, y: 0, w: pw - 10 * u, size: 2.2 * u, name: 'Address', color: pal.onAccent, maxLines: 3 }) : null,
  ], { y0: H * 0.78, y1: H - 6 * u, gap: () => 1.5 * u, anchor: 'bottom' });
  const x = pw + 14 * u, w = W - x - 6 * u;
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.3 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 2.4 * u, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: 7 * u, y1: H * 0.24, gap: () => 1.4 * u, anchor: 'middle' });
  const secs = sections(k.items);
  c.fitStack(
    (s) => secs.flatMap((sec) => [
      [c.rect(x, 0, 1 * u, 4.2 * u * s, pal.accent, 'Section mark'), c.text(sec.title, { x: x + 2.4 * u, y: 0, w: w - 2.4 * u, size: 4.6 * u * s, role: 'head', name: 'Section', color: pal.ink, maxLines: 1 })],
      ...sec.rows.map((rw) => leaderRow(c, rw, x, w, s, { ink: pal.ink, muted: pal.muted, dots: withAlpha(pal.ink, 0.4), size: 3.3 * u })),
    ]),
    { y0: hd.bottom + 5 * u, y1: H - 16 * u, gap: (s) => secs.flatMap((sec) => [2.6 * u * s, ...sec.rows.map(() => 2.6 * u * s).slice(0, -1), 6 * u * s]), anchor: 'top' },
  );
  c.rect(x - 2 * u, H - 13 * u, W - x - 4 * u, 8 * u, mix(pal.bg, pal.accent, 0.12), 'Booking strip', { radius: 4 * u });
  c.icon('lucide:phone', x + 1 * u, H - 11 * u, 4 * u, pal.accent, 'Phone icon');
  const bt = c.text([k.cta, k.phone].filter(Boolean).join('  ·  '), { x: x + 6.5 * u, y: 0, w: W - x - 14 * u, size: 2.6 * u, role: 'head', weight: 700, name: 'Booking', color: pal.ink, maxLines: 1 });
  K.vc(bt, H - 9 * u);
}
