/**
 * W5-Q posters (A3 / A4 portrait). Copy: kicker, head, sub, date, time, place, price, cta, web, brand, quote, author,
 * items, stats, name; labels: lines (stacked words), photo, day/month, a/b (teams), word, credits, stub.
 */
import { lin, type Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, hr, vr, lab, on, mix, frame, vmid, withAlpha, sp,
  bigWord, dfc, fz, L, hint, mg, rows, ic, btn, irows, detailRows, peaksD, raysD, filmD, shieldD, MASK, statsRow,
  snap, settle, barsD,
} from './w5q-kit.ts';

/* 1. Stacked words: each line fills the width; alternate colours and inverted bars; three info columns. */
export function q5PosStack(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  const words = L(lab(k, 'lines')).length ? L(lab(k, 'lines')) : sp(k.head, ' ');
  const df = dfc(k, t);
  const kk = T(c, k.kicker, m, m, W - 2 * m, fz(c, 2.6 * u), t.acc, { name: 'Kicker', face: t.lf, lines: 1 });
  const infoH = 22 * u, y1 = H - m - infoH - 4 * u;
  const n = words.length, gap = 1.2 * u;
  const lh = (y1 - (kk.y + kk.h + 3 * u) - gap * (n - 1)) / n;
  let y = kk.y + kk.h + 3 * u;
  const inv = Number(lab(k, 'inv', '1'));
  words.forEach((w, i) => {
    if (i === inv) {
      box(c, 0, y - gap * 0.4, W, lh + gap * 0.8, t.fill, `Bar ${i + 1}`);
      const b = bigWord(c, w, m, y, W - 2 * m, lh * 0.86, t.onFill, df, { align: 'left', name: `Word ${i + 1}` });
      vmid(b, y + lh / 2);
    } else {
      const b = bigWord(c, w, m, y, W - 2 * m, lh * 0.94, i % 2 ? t.acc : t.ink, df, { align: 'left', name: `Word ${i + 1}` });
      vmid(b, y + lh / 2);
    }
    y += lh + gap;
  });
  const iy = H - m - infoH;
  hr(c, m, iy, W - 2 * m, t.ink, Math.max(3, 0.35 * u), 'Info rule');
  const cols: [string, string | undefined][] = [[lab(k, 'l1', 'When'), [k.date, k.time].filter(Boolean).join('\n')], [lab(k, 'l2', 'Where'), k.place], [lab(k, 'l3', 'Tickets'), [k.price, k.web].filter(Boolean).join('\n')]];
  const cw = (W - 2 * m) / 3;
  cols.forEach(([l, v], i) => {
    const a = T(c, l, m + i * cw, iy + 2.4 * u, cw - 2 * u, fz(c, 2.2 * u), t.acc, { name: `Info ${i + 1} label`, face: t.lf, lines: 1 });
    T(c, v, m + i * cw, a.y + a.h + 0.8 * u, cw - 2 * u, fz(c, 2.8 * u), t.ink, { name: `Info ${i + 1}`, face: { ...t.bf, weight: 600 }, lines: 4 });
  });
}

/* 2. Portal: tall arched photo with concentric outline arches, serif title above, details below. */
export function q5PosPortal(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  c.bg(lin(180, c.pal.bg, c.pal.bg2));
  const hd = vs(c, m, W - 2 * m, m, H * 0.25, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 10 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 2, gap: 1.4, lineH: 1.0 },
  ], { align: 'center', anchor: 'middle' });
  const pw = W * 0.56, ph = H * 0.47, px = (W - pw) / 2, py = hd.bottom + 6 * u;
  const arch = (inset: number, col: string, sw: number, nm: string, dash?: number[]) => {
    const w = pw + 2 * inset, h = ph + inset, x = px - inset, y = py - inset;
    const r = w / 2;
    const d = `M0 ${h}V${r}A${r} ${r} 0 0 1 ${w} ${r}V${h}`;
    c.path(x, y, w, h, d, { t: 'none' }, nm, { stroke: { c: col, w: sw, ...(dash ? { dash } : {}) } });
  };
  arch(6 * u, mix(t.fill, c.pal.bg, 0.4), Math.max(2, 0.2 * u), 'Arch outline outer', [1 * u, 1 * u]);
  arch(3 * u, t.fill, Math.max(3, 0.35 * u), 'Arch outline');
  frame(c, px, py, pw, ph, 'arch', hint(k, 0), { name: 'Photo' });
  c.circle(px + pw + 3 * u, py + ph * 0.18, 3.2 * u, t.fill2, 'Sun dot');
  const y0 = py + ph + 5 * u;
  vs(c, m, W - 2 * m, y0, H - m, [
    { s: k.sub, size: fz(c, 3.2 * u), color: t.mut, face: { ...t.bf, italic: true }, name: 'Subhead', lines: 3 },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: fz(c, 3.6 * u), color: t.ink, face: { ...t.hf }, name: 'Date', lines: 2, gap: 2.4 },
    { s: k.place, size: fz(c, 2.8 * u), color: t.ink, face: t.bf, name: 'Place', lines: 2, gap: 1 },
    (kk: number) => { const b = btn(c, [k.price, k.web].filter(Boolean).join('  ·  '), W / 2, 0, fz(c, 2.8 * u * kk), t.fill, t.onFill, { anchor: 'center', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
  ], { align: 'center', anchor: 'middle' });
}

/* 3. Bauhaus: grid of geometric tiles (circles, quarter circles, bars), title block and info column. */
export function q5PosBauhaus(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  const gw = W - 2 * m, cols = 3, rowsN = 4, cs = gw / cols, gy = m;
  const cl = [t.fill, t.fill2, t.ink, mix(t.fill, c.pal.bg, 0.55), c.pal.bg2];
  const seq = [0, 2, 1, 1, 3, 0, 2, 0, 4, 3, 1, 2];
  const kinds = ['circle', 'quarter', 'bar', 'half', 'square', 'ring', 'quarter2', 'tri', 'circle', 'half2', 'bars', 'quarter'];
  const R = (n: number) => Math.round(n * 10) / 10;
  for (let i = 0; i < cols * rowsN - 3; i++) {
    const x = m + (i % cols) * cs, y = gy + Math.floor(i / cols) * cs;
    if (y + cs > H * 0.66) break;
    const col = cl[seq[(i + Math.floor(c.r() * 3)) % seq.length]!]!, kind = kinds[(i * 5 + Math.floor(c.r() * 4)) % kinds.length]!;
    const nm = `Tile ${i + 1}`;
    if (kind === 'circle') c.circle(x + cs / 2, y + cs / 2, cs / 2, col, nm);
    else if (kind === 'ring') c.circle(x + cs / 2, y + cs / 2, cs * 0.4, { t: 'none' }, nm, { stroke: { c: col, w: cs * 0.14 } });
    else if (kind === 'quarter') c.path(x, y, cs, cs, `M0 0H${R(cs)}A${R(cs)} ${R(cs)} 0 0 1 0 ${R(cs)}Z`, col, nm);
    else if (kind === 'quarter2') c.path(x, y, cs, cs, `M${R(cs)} ${R(cs)}H0A${R(cs)} ${R(cs)} 0 0 1 ${R(cs)} 0Z`, col, nm);
    else if (kind === 'half') c.path(x, y, cs, cs / 2, `M0 ${R(cs / 2)}A${R(cs / 2)} ${R(cs / 2)} 0 0 1 ${R(cs)} ${R(cs / 2)}Z`, col, nm, { y: y + cs / 2 } as never);
    else if (kind === 'half2') c.path(x, y, cs / 2, cs, `M0 0A${R(cs / 2)} ${R(cs / 2)} 0 0 1 0 ${R(cs)}Z`, col, nm);
    else if (kind === 'bar') box(c, x, y + cs * 0.35, cs, cs * 0.3, col, nm);
    else if (kind === 'bars') { for (let j = 0; j < 3; j++) box(c, x + j * cs * 0.36, y, cs * 0.22, cs, col, `${nm} bar ${j + 1}`); }
    else if (kind === 'tri') c.path(x, y, cs, cs, `M0 ${R(cs)}L${R(cs / 2)} 0L${R(cs)} ${R(cs)}Z`, col, nm);
    else box(c, x + cs * 0.1, y + cs * 0.1, cs * 0.8, cs * 0.8, col, nm);
  }
  const ty = Math.min(gy + Math.floor((H * 0.66 - gy) / cs) * cs, H * 0.66) + 4 * u;
  const lw = gw * 0.62;
  vs(c, m, lw, ty, H - m, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1, lineH: 0.98 },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 1.6 },
  ], { anchor: 'top' });
  const ix = m + lw + 4 * u, iw = W - m - ix;
  vr(c, ix - 2 * u, ty, H - m - ty, t.ink, Math.max(3, 0.3 * u), 'Info rule');
  vs(c, ix, iw, ty, H - m, [
    { s: lab(k, 'day', ''), size: 10 * u, color: t.acc, face: dfc(k, t), name: 'Day', lines: 1 },
    { s: lab(k, 'month', ''), size: fz(c, 2.6 * u), color: t.ink, face: t.lf, name: 'Month', lines: 1, gap: 0.4 },
    { s: k.time, size: fz(c, 2.6 * u), color: t.ink, face: t.bf, name: 'Time', lines: 2, gap: 2 },
    { s: k.place, size: fz(c, 2.5 * u), color: t.ink, face: t.bf, name: 'Place', lines: 4, gap: 1 },
    { s: k.web, size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Website', lines: 2, gap: 1.6 },
  ], { anchor: 'top' });
}

/* 4. Screening: widescreen photo between film rails, huge title, condensed credit block, date tile. */
export function q5PosScreen(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  T(c, k.kicker, m, m, W - 2 * m, fz(c, 2.6 * u), t.acc, { name: 'Kicker', face: t.lf, lines: 1, align: 'center' });
  const fw = W, fh = W * 0.62, fy = m + 7 * u, rail = 5 * u;
  c.path(0, fy, fw, fh, filmD(fw, fh, rail, false), mix(c.pal.bg, t.ink, 0.18), 'Film strip');
  frame(c, 0, fy + rail, fw, fh - 2 * rail, 'rect', hint(k, 0), { name: 'Photo' });
  const y0 = fy + fh + 5 * u;
  const credY = H - m - 26 * u;
  vs(c, m, W - 2 * m, y0, credY - 4 * u, [
    { s: k.head, size: 13 * u, color: t.ink, face: dfc(k, t), name: 'Title', lines: 2, lineH: 0.92, upper: true },
    { s: k.sub, size: fz(c, 3.2 * u), color: t.acc, face: { ...t.bf, italic: true }, name: 'Tagline', lines: 2, gap: 1.6 },
  ], { align: 'center', anchor: 'middle' });
  // credits block (condensed small caps)
  const ts = 20 * u;
  box(c, m, credY, ts, ts, t.fill, 'Date tile', 1.2 * u);
  const mo = T(c, lab(k, 'month', 'Oct'), m, credY + 2 * u, ts, fz(c, 2.4 * u), t.onFill, { name: 'Month', face: t.lf, lines: 1, align: 'center' });
  bigWord(c, lab(k, 'day', '12'), m, mo.y + mo.h, ts, ts * 0.55, t.onFill, dfc(k, t), { name: 'Day' });
  const cx = m + ts + 4 * u, cw = W - m - cx;
  vs(c, cx, cw, credY, credY + ts, [
    { s: lab(k, 'credits'), size: fz(c, 2.2 * u), color: t.mut, face: { ...t.bf, weight: 400 }, name: 'Credits', lines: 4, upper: true, ls: 0.06, lineH: 1.25 },
    { s: [k.time, k.place].filter(Boolean).join('  ·  '), size: fz(c, 2.7 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Time and place', lines: 2, gap: 1.6 },
    { s: [k.price, k.web].filter(Boolean).join('  ·  '), size: fz(c, 2.5 * u), color: t.acc, face: t.bf, name: 'Tickets', lines: 1, gap: 0.8 },
  ], { anchor: 'middle' });
}

/* 5. Festival lineup: rays, header, headliners in decreasing size separated by dots, footer tickets. items = rows of names. */
export function q5PosLineup(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  c.path(0, 0, W, H, raysD(W / 2, H * 0.12, H * 1.2, 36), withAlpha(t.fill2, 0.12), 'Rays');
  c.circle(W / 2, H * 0.12, W * 0.18, t.fill, 'Sun');
  const sunB = H * 0.12 + W * 0.18;
  const hd = vs(c, m, W - 2 * m, sunB + 4 * u, sunB + H * 0.2, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.ink, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Festival name', lines: 2, gap: 1, lineH: 0.95, upper: true },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: fz(c, 3 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Dates and place', lines: 2, gap: 1.4 },
  ], { align: 'center', anchor: 'top' });
  const lines = k.items ?? [];
  const footH = 16 * u, ly1 = H - m - footH - 4 * u;
  const sizes = [6.5, 4.6, 3.6, 3, 2.6, 2.4];
  const b0 = snap(c);
  vs(c, m, W - 2 * m, hd.bottom + 5 * u, ly1, lines.map((s, i) => ({ s: s.split('|').map((x) => x.trim()).join('  •  '), size: Math.max(fz(c, 2.4 * u), (sizes[i] ?? 2.4) * u), color: i === 0 ? t.acc : t.ink, face: i < 2 ? dfc(k, t) : { ...t.hf }, name: `Lineup row ${i + 1}`, lines: 2, gap: 2.2, upper: true })), { align: 'center', anchor: 'top' });
  settle(c, b0, hd.bottom + 5 * u, ly1, 0.45);
  const fy = H - m - footH;
  box(c, m, fy, W - 2 * m, footH, t.ink, 'Ticket bar', footH / 2);
  const bi = on(c, t.ink);
  const a = T(c, k.cta, m + 5 * u, 0, (W - 2 * m) * 0.5, fz(c, 3.4 * u), bi, { name: 'Call to action', face: { ...t.hf }, lines: 1 });
  vmid(a, fy + footH / 2);
  const b = T(c, [k.price, k.web].filter(Boolean).join('  ·  '), W / 2, 0, W / 2 - m - 5 * u, fz(c, 2.6 * u), bi, { name: 'Tickets', face: t.bf, lines: 2, align: 'right' });
  vmid(b, fy + footH / 2);
}

/* 6. Public info: big icon badge, headline, numbered step cards with icons, organisation footer. items "icon|title|text". */
export function q5PosSteps(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  box(c, 0, 0, W, H * 0.34, t.fill, 'Header');
  const R = 11 * u;
  c.circle(W - m - R, m + R, R, c.pal.surface, 'Icon badge');
  c.icon(ic(k.icon, 'info'), W - m - R * 1.6, m + R * 0.4, R * 1.2, t.acc === t.fill ? t.ink : t.fill, 'Badge icon');
  vs(c, m, W - 2 * m - 2 * R - 4 * u, m, H * 0.34 - 5 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.onFill, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9.5 * u, color: t.onFill, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2 },
    { s: k.sub, size: fz(c, 3 * u), color: t.onFill, face: t.bf, name: 'Subhead', lines: 3, gap: 1.6 },
  ], { anchor: 'bottom' });
  const items = rows(k);
  const fy = H - m - 10 * u;
  const y0 = H * 0.34 + 5 * u, gap = 3 * u;
  const ch = (fy - 4 * u - y0 - gap * (items.length - 1)) / Math.max(1, items.length);
  items.forEach(([icn, ttl, txt], i) => {
    const y = y0 + i * (ch + gap);
    box(c, m, y, W - 2 * m, ch, i % 2 ? c.pal.bg2 : c.pal.surface, `Step ${i + 1} card`, 2 * u);
    const bg = i % 2 ? c.pal.bg2 : c.pal.surface, st = th(c, k, bg);
    const d = Math.min(ch * 0.6, 14 * u);
    c.circle(m + 4 * u + d / 2, y + ch / 2, d / 2, t.fill, `Step ${i + 1} disc`);
    const n = T(c, String(i + 1), m + 4 * u, 0, d, d * 0.5, t.onFill, { name: `Step ${i + 1} number`, face: dfc(k, t), lines: 1, align: 'center' });
    vmid(n, y + ch / 2);
    const ix = m + 8 * u + d, is = Math.min(ch * 0.4, 7 * u);
    c.icon(ic(icn), W - m - 4 * u - is, y + (ch - is) / 2, is, st.acc, `Step ${i + 1} icon`);
    vs(c, ix, W - m - ix - is - 8 * u, y + 2 * u, y + ch - 2 * u, [
      { s: ttl, size: 4.2 * u, color: st.ink, face: { ...t.hf }, name: `Step ${i + 1} title`, lines: 2 },
      { s: txt, size: fz(c, 2.8 * u), color: st.mut, face: t.bf, name: `Step ${i + 1} text`, lines: 3, gap: 0.8 },
    ], { anchor: 'middle' });
  });
  const ft = T(c, [k.brand, k.web].filter(Boolean).join('   ·   '), m, fy + 2 * u, W - 2 * m, fz(c, 2.6 * u), t.mut, { name: 'Footer', face: { ...t.bf, weight: 600 }, lines: 2, align: 'center' });
  void ft;
}

/* 7. Ticket stub: main poster area, perforated tear-off stub with notches, admit text and number. */
export function q5PosStub(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  const sh = H * 0.2, sy = H - sh;
  box(c, 0, sy, W, sh, t.fill, 'Stub');
  // perforation
  c.shape('line', 0, sy - u, W, 2 * u, c.pal.bg, 'Perforation', { stroke: { c: c.pal.bg, w: Math.max(3, 0.5 * u), dash: [0.5 * u, 1.1 * u], cap: 'round' } });
  c.circle(0, sy, 3 * u, c.pal.bg, 'Notch left');
  c.circle(W, sy, 3 * u, c.pal.bg, 'Notch right');
  // main
  const ph = H * 0.38;
  frame(c, m, m, W - 2 * m, ph, MASK.ticket, hint(k, 0), { name: 'Photo' });
  const b0 = snap(c);
  vs(c, m, W - 2 * m, m + ph + 5 * u, sy - 5 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1, lineH: 0.95 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.6 },
    (kk: number) => { const a = irows(c, detailRows(k, ['date', 'time', 'place']), m, 0, W - 2 * m, fz(c, 3 * u * kk), t.ink, t.acc, { face: { ...t.bf, weight: 600 }, lines: 1, gap: 1 * u }); void a; return c.page.objects.slice(-[k.date, k.time, k.place].filter(Boolean).length * 2); },
  ], { anchor: 'top', gap: 3 });
  settle(c, b0, m + ph + 5 * u, sy - 5 * u, 0.5);
  // stub
  const so = t.onFill;
  const lw = W * 0.62;
  vs(c, m, lw - m, sy + 3 * u, H - 3 * u, [
    { s: lab(k, 'stub', 'Admit one'), size: 6 * u, color: so, face: dfc(k, t), name: 'Admit', lines: 1, upper: true },
    { s: [k.price, k.web].filter(Boolean).join('  ·  '), size: fz(c, 2.8 * u), color: so, face: { ...t.bf, weight: 700 }, name: 'Tickets', lines: 2, gap: 1 },
  ], { anchor: 'middle' });
  vr(c, lw, sy + 3 * u, sh - 6 * u, withAlpha(so, 0.5), Math.max(2, 0.2 * u), 'Stub divider');
  const no = T(c, lab(k, 'no', 'No. 0427'), lw + 3 * u, sy + 3.5 * u, W - m - lw - 3 * u, fz(c, 2.6 * u), so, { name: 'Ticket number', face: t.lf, lines: 1 });
  c.path(lw + 3 * u, no.y + no.h + 2 * u, W - m - lw - 3 * u, sh - (no.y + no.h - sy) - 6 * u, barsD(W - m - lw - 3 * u, sh - (no.y + no.h - sy) - 6 * u, c.r), so, 'Barcode');
}

/* 8. Versus: diagonal split, two shield crests with initials, VS disc, match info. labels a / b = team names. */
export function q5PosVersus(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6);
  const top = H * 0.16, bot = H * 0.66;
  c.path(0, top, W, bot - top, `M0 0H${W}V${(bot - top) * 0.32}L0 ${(bot - top) * 0.68}Z`, t.fill, 'Split A');
  c.path(0, top, W, bot - top, `M${W} ${(bot - top) * 0.32}V${bot - top}H0V${(bot - top) * 0.68}Z`, t.ink, 'Split B');
  const hd = vs(c, m, W - 2 * m, m, top - 3 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 2, gap: 0.8, upper: true },
  ], { align: 'center', anchor: 'middle' });
  void hd;
  const crest = (cx: number, cy: number, name: string, fill: string, ink: string, i: number) => {
    const sw = W * 0.27, shh = sw * 1.18;
    c.path(cx - sw / 2, cy - shh / 2, sw, shh, shieldD(sw, shh), fill, `Crest ${i}`, { stroke: { c: ink, w: Math.max(4, 0.6 * u) } });
    const ini = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const it = bigWord(c, ini, cx - sw * 0.4, cy - shh * 0.3, sw * 0.8, shh * 0.36, ink, dfc(k, t), { name: `Crest ${i} initials` });
    vmid(it, cy - shh * 0.06);
    return cy + shh / 2;
  };
  const A = lab(k, 'a', 'Harbour City'), B = lab(k, 'b', 'Ridgeway United');
  const ay = top + (bot - top) * 0.3, by = top + (bot - top) * 0.7;
  const ca = crest(W * 0.27, ay, A, c.pal.surface, t.fill === c.pal.surface ? t.ink : t.fill, 1);
  const cb = crest(W * 0.73, by, B, c.pal.surface, t.ink, 2);
  const na = T(c, A, W * 0.48, 0, W * 0.48 - m, fz(c, 4.5 * u), t.onFill, { name: 'Team A', face: dfc(k, t), lines: 2, upper: true });
  vmid(na, ay - (bot - top) * 0.12);
  const ob = on(c, t.ink);
  const nb = T(c, B, m, 0, W * 0.48 - m, fz(c, 4.5 * u), ob, { name: 'Team B', face: dfc(k, t), lines: 2, upper: true, align: 'right' });
  vmid(nb, by + (bot - top) * 0.12);
  void ca; void cb;
  const vr0 = 8 * u;
  c.circle(W / 2, (top + bot) / 2, vr0, t.fill2, 'VS disc', { stroke: { c: c.pal.bg, w: Math.max(4, 0.6 * u) } });
  const vt = bigWord(c, 'VS', W / 2 - vr0 * 0.7, 0, vr0 * 1.4, vr0 * 0.8, t.onFill2, dfc(k, t), { name: 'VS' });
  vmid(vt, (top + bot) / 2);
  const y0 = bot + 5 * u;
  vs(c, m, W - 2 * m, y0, H - m, [
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 5 * u, color: t.ink, face: dfc(k, t), name: 'Kick-off', lines: 2, upper: true },
    { s: k.place, size: fz(c, 3.2 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Venue', lines: 2, gap: 1.2 },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.6 },
    (kk: number) => { const b = btn(c, [k.price, k.web].filter(Boolean).join('  ·  '), W / 2, 0, fz(c, 3 * u * kk), t.fill, t.onFill, { anchor: 'center', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
  ], { align: 'center', anchor: 'middle' });
}

/* 9. Peaks: sky gradient, sun, layered mountain silhouettes, title on top, route stats on the foreground. */
export function q5PosPeaks(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  c.bg(lin(180, c.pal.bg, c.pal.bg2));
  const hd = vs(c, m, W - 2 * m, m, H * 0.36, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 12 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1, lineH: 0.95 },
    { s: k.sub, size: fz(c, 3.1 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  const sy = Math.max(hd.bottom + 4 * u, H * 0.36);
  c.circle(W * 0.68, sy + 10 * u, 11 * u, t.fill2, 'Sun');
  const gy = H * 0.72;
  const layers = [mix(t.fill, c.pal.bg, 0.6), mix(t.fill, c.pal.bg, 0.3), t.fill];
  layers.forEach((col, i) => {
    const h = (gy - sy) * (1 - i * 0.22) + 2;
    c.path(0, gy - h + 2, W, h, peaksD(W, h, c.r, 3 + i, 0.4 + i * 0.1), col, `Mountains ${i + 1}`);
  });
  const fg = mix(t.fill, t.ink, 0.35);
  box(c, 0, gy, W, H - gy, fg, 'Foreground');
  const fi = on(c, fg);
  const st = k.stats ?? [];
  const sb = statsRow(c, st, m, gy + 4 * u, W - 2 * m, 14 * u, { vcol: fi, lcol: fi, face: dfc(k, t), bf: t.bf, rule: withAlpha(fi, 0.4) });
  vs(c, m, W - 2 * m, sb + 3 * u, H - m, [
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: fz(c, 3.2 * u), color: fi, face: { ...t.bf, weight: 700 }, name: 'Date and start', lines: 2 },
    { s: [k.price, k.web].filter(Boolean).join('  ·  '), size: fz(c, 2.8 * u), color: fi, face: t.bf, name: 'Entry', lines: 2, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
}

/* 10. Quote poster: oversized quote marks, framed serif quote, author line, corner marks. */
export function q5PosQuote(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 8);
  const fr = m * 0.6, L0 = 8 * u, sw = Math.max(4, 0.5 * u);
  for (const [x, y, sx, sy] of [[fr, fr, 1, 1], [W - fr, fr, -1, 1], [fr, H - fr, 1, -1], [W - fr, H - fr, -1, -1]] as const) {
    c.path(Math.min(x, x + sx * L0), Math.min(y, y + sy * L0), L0, L0, `M${sx > 0 ? 0 : L0} ${sy > 0 ? L0 : 0}V${sy > 0 ? 0 : L0}H${sx > 0 ? L0 : 0}`, { t: 'none' }, 'Corner mark', { stroke: { c: t.fill, w: sw } });
  }
  const qm = T(c, '“', m, m, 30 * u, 40 * u, mix(t.fill, c.pal.bg, 0.15), { name: 'Quote mark', face: dfc(k, t), lines: 1, lineH: 1 });
  c.overlapOk.add(qm.id);
  vs(c, m, W - 2 * m, m + 22 * u, H - m - 6 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.quote, size: 11.5 * u, color: t.ink, face: dfc(k, t), name: 'Quote', lines: 8, gap: 2, lineH: 1.1 },
    (kk: number) => [hr(c, m, 0, 16 * u * kk, t.fill, Math.max(4, 0.6 * u), 'Quote rule')],
    { s: k.author, size: fz(c, 3.2 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Author', lines: 2, gap: 2.4 },
    { s: k.sub, size: fz(c, 2.6 * u), color: t.mut, face: t.bf, name: 'Caption', lines: 3, gap: 1 },
  ], { anchor: 'middle' });
  T(c, k.brand, m, H - m - 2 * u, W - 2 * m, fz(c, 2.4 * u), t.mut, { name: 'Brand', face: t.lf, lines: 1, align: 'right' });
}

/* 11. Photo grid exhibition: 3 × 2 tile grid with one colour tile carrying the date, title band below. */
export function q5PosGrid(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 5);
  const g = 1.6 * u, cols = 3, gw = W - 2 * m, cs = (gw - g * (cols - 1)) / cols;
  const gh = cs * 2 + g;
  const slots = [0, 1, 2, 3, 5];
  slots.forEach((s, i) => frame(c, m + (s % cols) * (cs + g), m + Math.floor(s / cols) * (cs + g), cs, cs, 'rect', hint(k, i), { name: `Photo ${i + 1}` }));
  const dx = m + 1 * (cs + g), dy = m + cs + g;
  box(c, dx, dy, cs, cs, t.fill, 'Date tile');
  vs(c, dx + 2 * u, cs - 4 * u, dy + 2 * u, dy + cs - 2 * u, [
    { s: lab(k, 'day', '01'), size: 12 * u, color: t.onFill, face: dfc(k, t), name: 'Day', lines: 1 },
    { s: lab(k, 'month', 'March'), size: fz(c, 2.8 * u), color: t.onFill, face: t.lf, name: 'Month', lines: 1, gap: 0.4 },
  ], { align: 'center', anchor: 'middle' });
  const y0 = m + gh + 5 * u;
  const hd = vs(c, m, W - 2 * m, y0, H - m - 18 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 2, gap: 1, lineH: 0.95 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  void hd;
  const fy = H - m - 14 * u;
  hr(c, m, fy, W - 2 * m, t.ink, Math.max(3, 0.3 * u), 'Footer rule');
  const cw = (W - 2 * m) / 3;
  [[k.date, k.time], [k.place], [k.price, k.web]].forEach((v, i) => T(c, v.filter(Boolean).join('\n'), m + i * cw, fy + 2.4 * u, cw - 2 * u, fz(c, 2.6 * u), t.ink, { name: `Footer ${i + 1}`, face: { ...t.bf, weight: i ? 400 : 700 }, lines: 3 }));
}

