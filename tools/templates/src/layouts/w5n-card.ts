/**
 * W5-N business cards (front + back; 89 x 51 mm and 85 x 55 mm). Fifteen original compositions: edge stripe, corner
 * arc, Swiss grid, art deco, tear-off stub, wave, terrazzo, big name, organic blobs, half circle, code terminal,
 * folded corner, layered panels, service chips and pinstripes.
 * Copy: name, role, brand, sub, phone, email, web, place, items (services), icon, labels.{mark, np, hf, bf, lf, sf, ...}.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  nt, lab, sp, tx, wd, vmid, bot, stack, symbol, mcol, mone, contactItems, contactCol, initials, pp, ellPts, mix, withAlpha, ok, faceOf, r2,
  raysD, arcsD, waveFill, blobD, terrazzo, ringD, dotsD, type NT, type CI,
} from './w5n-kit.ts';

const S = (c: Ctx) => Math.max(5.3 * c.u, c.minFont * 1.02);
const back = (c: Ctx, bg: string) => c.newPage('Back', bg);
const nameRole = (c: Ctx, k: Copy, t: NT, x: number, w: number, y0: number, y1: number, o: { ink?: string; acc?: string; align?: 'left' | 'center' | 'right'; nameFace?: 'h' | 's'; size?: number; anchor?: 'top' | 'middle' | 'bottom' } = {}) =>
  stack(c, y0, y1, (sc) => [
    tx(c, k.name, x, 0, w, (o.size ?? 10.5) * c.u * sc, o.ink ?? t.ink, o.nameFace === 's' ? t.sf : t.hf, { name: 'Name', lines: 1, align: o.align ?? 'left' }),
    k.role ? tx(c, k.role, x, 0, w, S(c), o.acc ?? t.acc, t.lf, { name: 'Job title', lines: 1, align: o.align ?? 'left' }) : null,
  ], [1.4 * c.u], o.anchor ?? 'top');

/** 1. Edge stripe: colour stripe on the right edge with the brand set vertically; back with a large watermark symbol. */
export function n5CardEdge(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const sw = 17 * u, M = 9 * u;
  c.rect(W - sw, 0, sw, H, t.fill, 'Edge stripe');
  const vt = tx(c, k.brand, 0, 0, H - 14 * u, S(c), t.onFill, t.lf, { name: 'Brand (vertical)', lines: 1, align: 'center' });
  vt.x = r2(W - sw / 2 - vt.w / 2); vt.y = r2(H / 2 - vt.h / 2); vt.rot = -90; c.overlapOk.add(vt.id);
  nameRole(c, k, t, M, W - sw - 2 * M, M, H * 0.45);
  const items = contactItems(k);
  const g = contactCol(c, items, M, 0, W - sw - 2 * M, S(c), t.ink, t.acc, t.bf, { gap: 1.4 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  const s = 10 * u; symbol(c, k, t, W - sw - M - s, M, s, mcol(t));
  back(c, t.fill);
  const ws = 70 * u; symbol(c, k, t, W - ws * 0.72, H - ws * 0.8, ws, mone(withAlpha(t.onFill, 0.16), t.fill), { name: 'Watermark' });
  stack(c, M, H - M, () => [
    tx(c, k.brand, M, 0, W * 0.62, 9.5 * u, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.02 }),
    k.sub ? tx(c, k.sub, M, 0, W * 0.6, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 2 }) : null,
  ], [2 * u], 'middle');
}

/** 2. Corner arc: big quarter circle in the lower right holding the symbol; back with concentric arcs. */
export function n5CardArc(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const R = 50 * u, M = 9 * u;
  c.path(W - R - 6 * u, H - R - 6 * u, R + 6 * u, R + 6 * u, pp([[R + 6 * u, R + 6 * u], ...ellPts(R + 6 * u, R + 6 * u, R + 6 * u, R + 6 * u, 0, 30, Math.PI, Math.PI * 1.5)]), t.fill2, 'Arc outer');
  c.path(W - R, H - R, R, R, pp([[R, R], ...ellPts(R, R, R, R, 0, 30, Math.PI, Math.PI * 1.5)]), t.fill, 'Arc');
  const s = 15 * u; symbol(c, k, t, W - s - 9 * u, H - s - 9 * u, s, mone(t.onFill, t.fill));
  nameRole(c, k, t, M, W * 0.6, M, H * 0.42);
  const g = contactCol(c, contactItems(k), M, 0, W - R - 2 * M, S(c), t.ink, t.acc, t.bf, { gap: 1.3 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.fill);
  c.path(0, 0, W, H, arcsD(0, H, 9, 13 * u, 1.1 * u, -Math.PI / 2, 0), withAlpha(t.onFill, 0.16), 'Arc pattern');
  const ms = 16 * u;
  stack(c, M, H - M, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mone(t.onFill, t.fill)),
    tx(c, k.brand, M, 0, W - 2 * M, 8.5 * u * sc, t.onFill, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    k.sub ? tx(c, k.sub, M, 0, W - 2 * M, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 1, align: 'center' }) : null,
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [3 * u, 1.6 * u], 'middle');
}

/** 3. Swiss grid: hairline grid with name, brand and lettered contact cells; back with a giant lower-case brand. */
export function n5CardSwiss(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 8 * u, lw = Math.max(2, 0.3 * u), vx = W * 0.52, hy = H * 0.56;
  c.rect(vx - lw / 2, M * 0.6, lw, hy - M * 0.6, t.line, 'Grid line vertical');
  c.rect(M * 0.6, hy - lw / 2, W - 1.2 * M, lw, t.line, 'Grid line horizontal');
  nameRole(c, k, t, M, vx - 2 * M, M, hy - 3 * u, { size: 9.5 });
  const s = 8 * u; symbol(c, k, t, vx + 4 * u, M, s, mcol(t));
  stack(c, M + s + 2 * u, hy - 3 * u, () => [
    tx(c, k.brand, vx + 4 * u, 0, W - vx - M - 4 * u, S(c), t.ink, { ...t.hf }, { name: 'Brand', lines: 1 }),
    k.web ? tx(c, k.web, vx + 4 * u, 0, W - vx - M - 4 * u, S(c), t.acc, t.bf, { name: 'Website', lines: 1 }) : null,
  ], [0.6 * u], 'top');
  const row = (lbl: string, v: string | undefined, x: number, y: number, w: number) => {
    if (!v) return y;
    const l = tx(c, lbl, x, y, 6.5 * u, S(c), t.acc, { ...t.bf, weight: 700 }, { name: 'Contact label', lines: 1 });
    const vv = tx(c, v, x + 7 * u, y, w - 7 * u, S(c), t.ink, t.bf, { name: 'Contact', lines: 1 });
    return Math.max(bot(l), bot(vv)) + 1.4 * u;
  };
  const y = hy + 4 * u;
  const y2 = row('T', k.phone, M, y, vx - M);
  row('A', k.place, vx + 4 * u, y, W - vx - M - 4 * u);
  row('E', k.email, M, y2, W - 2 * M);
  back(c, t.ink);
  const bgk = t.ink, fg = ok(t.bg, bgk);
  symbol(c, k, t, M, M, 9 * u, mone(ok(t.fill, bgk, 3), bgk));
  const big = tx(c, (k.brand ?? '').toLowerCase(), M, 0, W - 2 * M, 22 * u, fg, t.hf, { name: 'Brand', lines: 2, lineH: 0.95, maxH: H * 0.6 });
  big.y = r2(H - M - big.h);
  if (k.sub) tx(c, k.sub, W * 0.5, M, W * 0.5 - M, S(c), fg, t.bf, { name: 'Tagline', lines: 2, align: 'right' });
}

/** 4. Art deco: gold fan, stepped double frame, centred serif name; back with a rising sunburst fan. */
export function n5CardDeco(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const gold = t.fill, M = 5 * u, st = 4 * u, lw = Math.max(2, 0.3 * u);
  const frame = (ins: number, nm: string) => {
    const x0 = ins, y0 = ins, x1 = W - ins, y1 = H - ins, s2 = st;
    const P: [number, number][] = [[x0 + s2, y0], [x1 - s2, y0], [x1 - s2, y0 + s2], [x1, y0 + s2], [x1, y1 - s2], [x1 - s2, y1 - s2], [x1 - s2, y1], [x0 + s2, y1], [x0 + s2, y1 - s2], [x0, y1 - s2], [x0, y0 + s2], [x0 + s2, y0 + s2]];
    c.path(0, 0, W, H, `M${P.map((p) => p.join(' ')).join('L')}Z`, { t: 'none' }, nm, { stroke: { c: gold, w: lw } });
  };
  frame(M, 'Deco frame'); frame(M + 1.8 * u, 'Deco frame inner');
  const fr = 16 * u;
  c.path(W / 2 - fr, M + 1.8 * u, 2 * fr, fr, pp([[fr, 0], ...ellPts(fr, 0, fr, fr, 0, 30, 0, Math.PI)]), withAlpha(gold, 0.18), 'Fan');
  c.path(0, 0, W, H, raysD(W / 2, M + 1.8 * u, fr, 18, 3 * u).replace(/^/, ''), withAlpha(gold, 0.55), 'Fan rays', { opacity: 1 });
  stack(c, M + fr + 4 * u, H - M - 15 * u, (sc) => [
    tx(c, k.name, 14 * u, 0, W - 28 * u, 10 * u * sc, t.ink, t.hf, { name: 'Name', lines: 1, align: 'center' }),
    k.role ? tx(c, k.role, 14 * u, 0, W - 28 * u, S(c), t.acc, t.lf, { name: 'Job title', lines: 1, align: 'center' }) : null,
  ], [1.4 * u], 'middle');
  const line = [k.phone, k.email].filter(Boolean).join('   ·   ');
  const cl = tx(c, line, 12 * u, 0, W - 24 * u, S(c), t.mut, t.bf, { name: 'Contact', lines: 1, align: 'center' }); cl.y = r2(H - M - 6 * u - cl.h);
  // back
  back(c, t.bg);
  c.path(0, 0, W, H, raysD(W / 2, H + 4 * u, H * 0.95, 30, 22 * u), withAlpha(gold, 0.2), 'Sunburst');
  frame(M, 'Deco frame');
  const ms = 15 * u;
  stack(c, M + 6 * u, H - M - 6 * u, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mone(gold, t.bg)),
    tx(c, k.brand, 12 * u, 0, W - 24 * u, 8.5 * u * sc, t.ink, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    k.web ? tx(c, k.web, 12 * u, 0, W - 24 * u, S(c), t.acc, t.lf, { name: 'Website', lines: 1, align: 'center' }) : null,
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2.6 * u, 1.6 * u], 'middle');
}

/** 5. Tear-off stub: coloured stub with a perforation, symbol and brand; details on the right. Back mirrors the stub. */
export function n5CardStub(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const sw = W * 0.31, M = 8 * u;
  c.rect(0, 0, sw, H, t.fill, 'Stub');
  c.shape('line', sw - H / 2, H / 2 - 0.3 * u, H, 0.6 * u, t.bg, 'Perforation', { rot: 90, stroke: { c: t.bg, w: Math.max(3, 0.6 * u), dash: [1.2 * u, 1.2 * u], cap: 'round' } });
  for (const y of [0, H]) c.circle(sw, y, 3 * u, t.bg, 'Notch');
  const s = 14 * u;
  stack(c, M, H - M, () => [
    (() => symbol(c, k, t, sw / 2 - s / 2, 0, s, mone(t.onFill, t.fill)))(),
    tx(c, k.brand, 3 * u, 0, sw - 6 * u, S(c), t.onFill, t.lf, { name: 'Brand', lines: 2, align: 'center' }),
  ], [3 * u], 'middle');
  const x = sw + 8 * u, w = W - x - M;
  nameRole(c, k, t, x, w, M, H * 0.45);
  const g = contactCol(c, contactItems(k), x, 0, w, S(c), t.ink, t.acc, t.bf, { gap: 1.3 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.soft);
  c.path(0, 0, W - sw, H, dotsD(W - sw, H, 6 * u, 0.5 * u), withAlpha(t.ink, 0.12), 'Dot grid');
  c.rect(W - sw, 0, sw, H, t.fill, 'Stub');
  for (const y of [0, H]) c.circle(W - sw, y, 3 * u, t.soft, 'Notch');
  const fg = ok(t.ink, t.soft);
  stack(c, M, H - M, (sc) => [
    tx(c, k.brand, M, 0, W - sw - 2 * M, 9 * u * sc, fg, t.hf, { name: 'Brand', lines: 2, align: 'center', lineH: 1.02 }),
    k.sub ? tx(c, k.sub, M, 0, W - sw - 2 * M, S(c), ok(t.mut, t.soft), t.bf, { name: 'Tagline', lines: 2, align: 'center' }) : null,
  ], [2 * u], 'middle');
  const ic = 12 * u; symbol(c, k, t, W - sw / 2 - ic / 2, H / 2 - ic / 2, ic, mone(t.onFill, t.fill));
}

/** 6. Wave: contacts on a wave band at the foot; back with layered waves. */
export function n5CardWave(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u, wy = H * 0.5;
  c.path(0, 0, W, H, waveFill(W, H, wy - 2 * u, 3 * u, 1.2, 0.6), withAlpha(t.fill2, 0.6), 'Wave back');
  c.path(0, 0, W, H, waveFill(W, H, wy, 3 * u, 1.2), t.fill, 'Wave');
  nameRole(c, k, t, M, W * 0.68, M, wy - 5 * u, { size: 9.5 });
  const s = 11 * u; symbol(c, k, t, W - M - s, M, s, mcol(t));
  contactCol(c, contactItems(k, false), M, wy + 5 * u, W - 2 * M, S(c), t.onFill, t.onFill, t.bf, { gap: 1 * u });
  back(c, t.fill);
  const fg = t.onFill;
  for (let i = 0; i < 3; i++) c.path(0, 0, W, H, waveFill(W, H, H * (0.62 + i * 0.11), 2.6 * u, 1.3, i * 1.1), withAlpha(fg, 0.1 + i * 0.06), `Wave ${i + 1}`);
  const ms = 13 * u;
  stack(c, M, H * 0.62, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mone(fg, t.fill)),
    tx(c, k.brand, M, 0, W - 2 * M, 8.5 * u * sc, fg, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    k.sub ? tx(c, k.sub, M, 0, W - 2 * M, S(c), fg, t.bf, { name: 'Tagline', lines: 1, align: 'center' }) : null,
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2.4 * u, 1.2 * u], 'middle');
}

/** 7. Terrazzo: speckled stone strip on the front; back fully speckled with a centred plate. */
export function n5CardTerrazzo(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u, sh = H * 0.24;
  const chips = (x: number, y: number, w: number, h: number, n: number) => {
    c.rect(x, y, w, h, t.soft, 'Terrazzo base');
    c.path(x, y, w, h, terrazzo(w, h, c.r, n, 1.2 * u, 3.4 * u), t.fill, 'Terrazzo chips 1');
    c.path(x, y, w, h, terrazzo(w, h, c.r, n, 0.8 * u, 2.4 * u), t.fill2, 'Terrazzo chips 2');
    c.path(x, y, w, h, terrazzo(w, h, c.r, Math.round(n * 0.8), 0.5 * u, 1.4 * u), mix(t.ink, t.soft, 0.4), 'Terrazzo chips 3');
  };
  chips(0, 0, W, sh, 26);
  nameRole(c, k, t, M, W - 2 * M, sh + 6 * u, H * 0.62, { anchor: 'top', size: 9.5 });
  const items = contactItems(k);
  const g = contactCol(c, items, W * 0.4, 0, W * 0.6 - M, S(c), t.ink, t.acc, t.bf, { gap: 1.2 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  const bl = tx(c, k.brand, M, 0, W * 0.36, S(c), t.mut, t.lf, { name: 'Brand', lines: 2 }); bl.y = r2(H - M - bl.h);
  back(c, t.soft);
  chips(0, 0, W, H, 90);
  const pw = W * 0.58, ph = H * 0.56;
  c.rect((W - pw) / 2, (H - ph) / 2, pw, ph, t.bg, 'Plate', { radius: 2 * u });
  const ms = 12 * u;
  stack(c, (H - ph) / 2 + 4 * u, (H + ph) / 2 - 4 * u, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mcol(t)),
    tx(c, k.brand, (W - pw) / 2 + 4 * u, 0, pw - 8 * u, 7.5 * u * sc, t.ink, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2.4 * u], 'middle');
}

/** 8. Big name: first and last name set huge in two colours; back carries brand and contacts. */
export function n5CardBigName(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u;
  const parts = (k.name ?? '').split(' ');
  const first = parts[0] ?? '', last = parts.slice(1).join(' ');
  stack(c, M, H - M, (sc) => [
    tx(c, first, M, 0, W - 2 * M, 20 * u * sc, t.ink, t.hf, { name: 'First name', lines: 1, lineH: 0.95 }),
    tx(c, last, M, 0, W - 2 * M, 20 * u * sc, t.acc, t.hf, { name: 'Last name', lines: 1, lineH: 0.95 }),
    k.role ? tx(c, k.role, M, 0, W - 2 * M, S(c), t.mut, t.lf, { name: 'Job title', lines: 1 }) : null,
  ], [0.4 * u, 3 * u], 'middle');
  const s = 8 * u; symbol(c, k, t, W - M - s, H - M - s, s, mcol(t));
  back(c, t.fill);
  const fg = t.onFill;
  const g = contactCol(c, contactItems(k), M, 0, W * 0.58, S(c), fg, fg, t.bf, { gap: 1.4 * u });
  const bx = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H / 2 - (bx - g[0]!.y) / 2 - g[0]!.y));
  const ms = 12 * u;
  symbol(c, k, t, W - M - ms, M, ms, mone(fg, t.fill));
  const br = tx(c, k.brand, W * 0.5, 0, W * 0.5 - M, S(c), fg, t.lf, { name: 'Brand', lines: 2, align: 'right' }); br.y = r2(H - M - br.h);
}

/** 9. Organic blobs: soft blobs in two corners, script name; back with a big blob carrying the brand. */
export function n5CardBlob(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u;
  c.path(0, 0, W, H, blobD(W * 0.92, H * 0.08, 32 * u, 26 * u, c.r), t.soft, 'Blob top');
  c.path(0, 0, W, H, blobD(W * 0.04, H * 1.02, 26 * u, 22 * u, c.r), withAlpha(t.fill2, 0.55), 'Blob bottom');
  stack(c, M, H * 0.55, (sc) => [
    tx(c, k.name, M, 0, W * 0.7, 13 * u * sc, t.ink, t.sf, { name: 'Name', lines: 1 }),
    k.role ? tx(c, k.role, M, 0, W * 0.7, S(c), t.acc, t.lf, { name: 'Job title', lines: 1 }) : null,
  ], [1 * u], 'middle');
  const g = contactCol(c, contactItems(k), W * 0.36, 0, W * 0.64 - M, S(c), t.ink, t.acc, t.bf, { gap: 1.2 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.soft);
  c.path(0, 0, W, H, blobD(W / 2, H / 2, W * 0.34, H * 0.4, c.r, 9, 0.12), t.fill, 'Blob');
  const ms = 13 * u;
  stack(c, H * 0.18, H * 0.82, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mone(t.onFill, t.fill)),
    tx(c, k.brand, W * 0.22, 0, W * 0.56, 8 * u * sc, t.onFill, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    k.sub ? tx(c, k.sub, W * 0.22, 0, W * 0.56, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 1, align: 'center' }) : null,
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2 * u, 1 * u], 'middle');
}

/** 10. Half circle: a circle cut by the left edge carries the symbol; details on the right. Back with rings. */
export function n5CardHalf(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const R = H * 0.44, M = 9 * u;
  c.path(0, H / 2 - R, R, 2 * R, pp(ellPts(0, R, R, R, 0, 30, -Math.PI / 2, Math.PI / 2)), t.fill, 'Half circle');
  const s = R * 0.5; symbol(c, k, t, R * 0.18, H / 2 - s / 2, s, mone(t.onFill, t.fill));
  const x = R + 10 * u, w = W - x - M;
  nameRole(c, k, t, x, w, M, H * 0.46);
  const g = contactCol(c, contactItems(k), x, 0, w, S(c), t.ink, t.acc, t.bf, { gap: 1.3 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.fill);
  for (let i = 1; i <= 6; i++) { const r = i * 11 * u; c.path(W - r, H / 2 - r, 2 * r, 2 * r, ringD(r, r, r, 0.6 * u), withAlpha(t.onFill, 0.22), `Ring ${i}`); }
  stack(c, M, H - M, (sc) => [
    tx(c, k.brand, M, 0, W * 0.55, 9 * u * sc, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.02 }),
    k.sub ? tx(c, k.sub, M, 0, W * 0.5, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 2 }) : null,
  ], [2 * u], 'middle');
}

/** 11. Code terminal: window chrome and numbered code lines in a mono face; back with a cursor line. */
export function n5CardTerminal(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const mono = faceOf(lab(k, 'mono', 'jetbrains-mono'), 400, { lineH: 1.3 });
  const M = 7 * u, bar = 9 * u;
  c.rect(0, 0, W, bar, t.surf, 'Window bar');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => c.circle(M + i * 4.6 * u, bar / 2, 1.4 * u, col, 'Window dot'));
  const file = tx(c, lab(k, 'file', 'card.ts'), W / 2 - 30 * u, 0, 60 * u, S(c), ok(t.mut, t.surf), mono, { name: 'File name', lines: 1, align: 'center' }); vmid(file, bar / 2);
  const kw = ok(t.fill2, t.bg), str = ok(t.fill, t.bg);
  const varName = lab(k, 'var', 'me');
  const lines: { s: string; runs?: { text: string; c: string }[] }[] = [
    { s: '', runs: [{ text: 'const ', c: kw }, { text: `${varName} = {`, c: t.ink }] },
    { s: '', runs: [{ text: '  name: ', c: t.mut }, { text: `"${k.name ?? ''}",`, c: str }] },
    { s: '', runs: [{ text: '  role: ', c: t.mut }, { text: `"${k.role ?? ''}",`, c: str }] },
    { s: '', runs: [{ text: '  mail: ', c: t.mut }, { text: `"${k.email ?? ''}",`, c: str }] },
    { s: '', runs: [{ text: '  web: ', c: t.mut }, { text: `"${k.web ?? ''}"`, c: str }] },
    { s: '', runs: [{ text: '};', c: t.ink }] },
  ];
  const lh = (H - bar - 2 * M) / lines.length;
  lines.forEach((ln, i) => {
    const y = bar + M + i * lh;
    vmid(tx(c, String(i + 1), M * 0.6, 0, 6 * u, S(c), mix(t.mut, t.bg, 0.25), mono, { name: 'Line number', lines: 1, align: 'right' }), y + lh / 2);
    const tt = c.text(ln.runs!.map((r) => r.text).join(''), { x: M + 7 * u, y, w: W - 2 * M - 7 * u, size: S(c), face: mono, name: `Code line ${i + 1}`, maxLines: 1, runs: ln.runs!.map((r) => ({ text: r.text, fill: r.c })) });
    vmid(tt, y + lh / 2);
  });
  back(c, t.bg);
  const ms = 14 * u;
  stack(c, M, H - M, (sc) => [
    (kk: number) => symbol(c, k, t, W / 2 - (ms * kk) / 2, 0, ms * kk, mcol(t)),
    tx(c, k.brand, M, 0, W - 2 * M, 8 * u * sc, t.ink, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    (() => { const g = wd(c, `> ${k.sub ?? ''}`, W / 2, 0, W - 2 * M - 4 * u, S(c), str, mono, { name: 'Prompt line' }); const cur = c.rect(g.x + g.w + 0.8 * u, g.y + g.h * 0.12, 2.4 * u, g.h * 0.76, t.fill, 'Cursor'); return [g, cur]; })(),
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2.4 * u, 2 * u], 'middle');
}

/** 12. Folded corner: page with a folded top-right corner; back with a diagonal light half. */
export function n5CardFold(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.surf);
  const F = 26 * u, M = 9 * u;
  c.path(W - F, 0, F, F, pp([[0, 0], [F, F], [0, F]]), t.fill, 'Fold', { shadow: { c: withAlpha('#000000', 0.25), x: -0.6 * u, y: 0.8 * u, blur: 2 * u } });
  c.path(W - F, 0, F, F, pp([[0, 0], [F, 0], [F, F]]), t.bg2, 'Fold gap');
  nameRole(c, k, t, M, W - F - 2 * M, M, H * 0.46, { ink: ok(t.ink, t.surf), acc: ok(t.fill, t.surf) });
  const g = contactCol(c, contactItems(k), M, 0, W * 0.7, S(c), ok(t.ink, t.surf), ok(t.fill, t.surf), t.bf, { gap: 1.3 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  const s = 9 * u; symbol(c, k, t, W - M - s, H - M - s, s, mcol(t, t.surf));
  back(c, t.fill);
  c.path(0, 0, W, H, pp([[W * 0.4, 0], [W, 0], [W, H], [W * 0.75, H]]), withAlpha('#ffffff', t.dark ? 0.06 : 0.12), 'Diagonal light');
  const ms = 14 * u;
  stack(c, M, H - M, (sc) => [
    (kk: number) => symbol(c, k, t, M, 0, ms * kk, mone(t.onFill, t.fill)),
    tx(c, k.brand, M, 0, W * 0.6, 8.5 * u * sc, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.02 }),
    k.sub ? tx(c, k.sub, M, 0, W * 0.6, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 2 }) : null,
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2.4 * u, 1.2 * u], 'middle');
}

/** 13. Layered panels: stacked offset cards, details on the top panel; back repeats the stack with the brand. */
export function n5CardLayers(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.soft);
  const pad = 7 * u, off = 3 * u;
  const panels = (x: number, y: number, w: number, h: number) => {
    c.rect(x + 2 * off, y + 2 * off, w, h, t.fill2, 'Panel back', { radius: 2.4 * u });
    c.rect(x + off, y + off, w, h, t.fill, 'Panel middle', { radius: 2.4 * u });
    c.rect(x, y, w, h, t.surf, 'Panel front', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.4 * u } });
  };
  const px = pad, py = pad, pw = W - 2 * pad - 2 * off, ph = H - 2 * pad - 2 * off;
  panels(px, py, pw, ph);
  const ink = ok(t.ink, t.surf), acc = ok(t.fill, t.surf), M = 6 * u;
  nameRole(c, k, t, px + M, pw * 0.62, py + M, py + ph * 0.5, { ink, acc, size: 9.5 });
  const s = 10 * u; symbol(c, k, t, px + pw - M - s, py + M, s, mcol(t, t.surf));
  const g = contactCol(c, contactItems(k), px + M, 0, pw - 2 * M, S(c), ink, acc, t.bf, { gap: 1.1 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (py + ph - M - b));
  back(c, t.soft);
  const bw = W * 0.6, bh = H * 0.56, bx = (W - bw) / 2 - off, by = (H - bh) / 2 - off;
  panels(bx, by, bw, bh);
  const ms = 11 * u;
  stack(c, by + 4 * u, by + bh - 4 * u, (sc) => [
    (kk: number) => symbol(c, k, t, bx + bw / 2 - (ms * kk) / 2, 0, ms * kk, mcol(t, t.surf)),
    tx(c, k.brand, bx + 4 * u, 0, bw - 8 * u, 7 * u * sc, ink, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
  ].map((x) => (typeof x === 'function' ? x(sc) : x)), [2 * u], 'middle');
}

/** 14. Service chips: classic front with a side bar; back lists services as outlined chips. */
export function n5CardChips(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 10 * u;
  c.rect(M * 0.5, M, 1.2 * u, H - 2 * M, t.fill, 'Side bar');
  nameRole(c, k, t, M, W * 0.66, M, H * 0.46);
  const s = 10 * u; symbol(c, k, t, W - M - s, M, s, mcol(t));
  const g = contactCol(c, contactItems(k), M, 0, W - 2 * M, S(c), t.ink, t.acc, t.bf, { gap: 1.2 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.fill);
  const fg = t.onFill, M2 = 8 * u;
  const ms = 9 * u;
  symbol(c, k, t, M2, M2, ms, mone(fg, t.fill));
  const br = tx(c, k.brand, M2 + ms + 3 * u, 0, W - 2 * M2 - ms - 3 * u, 6.5 * u, fg, t.hf, { name: 'Brand', lines: 1 }); vmid(br, M2 + ms / 2);
  const chips = k.items ?? [];
  let x = M2, y = M2 + ms + 7 * u;
  const chH = S(c) * 1.9;
  for (const [i, s2] of chips.entries()) {
    const tt = c.hug(tx(c, s2, 0, 0, W - 2 * M2 - 6 * u, S(c), fg, t.bf, { name: `Service ${i + 1}`, lines: 1 }), 0);
    const cw = tt.w + 6 * u;
    if (x + cw > W - M2) { x = M2; y += chH + 2 * u; }
    if (y + chH > H - M2) { c.drop(tt); break; }
    c.rect(x, y, cw, chH, { t: 'none' }, `Service chip ${i + 1}`, { radius: chH / 2, stroke: { c: withAlpha(fg, 0.75), w: Math.max(2, 0.35 * u) } });
    tt.x = r2(x + 3 * u); vmid(tt, y + chH / 2); c.front(tt);
    x += cw + 2 * u;
  }
}

/** 15. Pinstripes: a band of uneven vertical stripes with the symbol on a disc; back fully striped with the brand. */
export function n5CardPinstripe(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const sw = W * 0.34, M = 9 * u;
  const stripes = (x0: number, w: number, col: string, a: number, nm: string) => {
    let d = '', x = 0;
    while (x < w) { const wd2 = (0.6 + c.r() * 2.6) * u; if (x + wd2 > w) break; d += pp([[x, 0], [x + wd2, 0], [x + wd2, H], [x, H]]); x += wd2 + (0.8 + c.r() * 2.4) * u; }
    c.path(x0, 0, w, H, d, withAlpha(col, a), nm);
  };
  c.rect(0, 0, sw, H, t.fill, 'Stripe band');
  stripes(0, sw, t.onFill, 0.22, 'Pinstripes');
  const R = 11 * u;
  c.circle(sw / 2, H / 2, R, t.bg, 'Symbol disc');
  const s = R * 1.1; symbol(c, k, t, sw / 2 - s / 2, H / 2 - s / 2, s, mcol(t));
  const x = sw + 8 * u, w = W - x - M;
  nameRole(c, k, t, x, w, M, H * 0.46);
  const g = contactCol(c, contactItems(k), x, 0, w, S(c), t.ink, t.acc, t.bf, { gap: 1.3 * u });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - b));
  back(c, t.fill);
  stripes(0, W, t.onFill, 0.12, 'Pinstripes');
  const pw = W * 0.62, ph = H * 0.42;
  c.rect((W - pw) / 2, (H - ph) / 2, pw, ph, t.fill, 'Name plate');
  stack(c, (H - ph) / 2 + 3 * u, (H + ph) / 2 - 3 * u, (sc) => [
    tx(c, k.brand, (W - pw) / 2 + 4 * u, 0, pw - 8 * u, 8.5 * u * sc, t.onFill, t.hf, { name: 'Brand', lines: 1, align: 'center' }),
    k.sub ? tx(c, k.sub, (W - pw) / 2 + 4 * u, 0, pw - 8 * u, S(c), t.onFill, t.bf, { name: 'Tagline', lines: 1, align: 'center' }) : null,
  ], [1.4 * u], 'middle');
}

void sp; void initials; void lin; void (null as unknown as Obj); void (null as unknown as CI);
