/**
 * W5-T infographics (1080 × 2700): waffle chart, cycle wheel, road map, pictogram rows, ranking bars, myth vs fact,
 * hub & callouts, do / don't, yes-no decision path, butterfly comparison. Original compositions.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, on, lab, mix, withAlpha, contrast, read, vmid, bot, pp, ellPts, checkD, crossD, frame, hintOf,
  heading, foot, items, donut, ringD, personD, badge, chartCols, r2, type Th,
} from './w5t-kit.ts';

const ic = (c: Ctx, ref: string | undefined, x: number, y: number, s: number, col: string) => (ref ? c.icon(ref.includes(':') ? ref : `lucide:${ref}`, x, y, s, col, 'Icon') : null);

/** Header block variants shared by the infographics. Returns the bottom y. */
function igHead(c: Ctx, t: Th, k: Copy, style: string, h: number): number {
  const u = c.u, M = 7 * u, W = c.W;
  if (style === 'band') {
    box(c, 0, 0, W, h, t.fill, 'Header band');
    c.path(0, h - 4 * u, W, 8 * u, `M0 ${4 * u}Q${W / 2} ${12 * u} ${W} ${4 * u}V0H0Z`, t.fill, 'Header curve');
    heading(c, t, k, M, W - 2 * M, 6 * u, h - 2 * u, { size: 8.4 * u, anchor: 'middle', ink: t.onFill, mut: t.onFill, acc: t.onFill, align: 'center' });
    return h + 6 * u;
  }
  if (style === 'block') {
    box(c, M, 6 * u, 1.4 * u, h - 10 * u, t.fill, 'Accent bar');
    heading(c, t, k, M + 4 * u, W - 2 * M - 4 * u, 6 * u, h - 4 * u, { size: 8.6 * u, anchor: 'middle' });
    return h;
  }
  if (style === 'framed') {
    outline(c, M * 0.6, M * 0.6, W - 1.2 * M, h - M * 0.6, t.acc, Math.max(3, 0.3 * u), 'Header frame', 2 * u);
    heading(c, t, k, M + 2 * u, W - 2 * M - 4 * u, M + 2 * u, h - 4 * u, { size: 8 * u, anchor: 'middle', align: 'center' });
    return h + 4 * u;
  }
  heading(c, t, k, M, W - 2 * M, 7 * u, h - 2 * u, { size: 8.8 * u, anchor: 'middle', align: 'center' });
  hr(c, W / 2 - 6 * u, h, 12 * u, t.fill, 0.6 * u, 'Header rule');
  return h + 5 * u;
}
function igFoot(c: Ctx, t: Th, k: Copy, bgCol = t.bg) {
  const u = c.u, M = 7 * u;
  const y = c.H - 6 * u;
  hr(c, M, y - 2.2 * u, c.W - 2 * M, mix(t.ink, bgCol, 0.8), Math.max(2, 0.12 * u), 'Footer rule');
  foot(c, t, k, y - 0.6 * u, M, c.W - M, 2.3 * u);
  return y - 4 * u;
}
function noteLine(c: Ctx, t: Th, s: string | undefined, y: number) {
  if (!s) return y;
  const u = c.u, M = 7 * u;
  const n = T(c, s, M, y, c.W - 2 * M, 2.35 * u, t.mut, { name: 'Source note', lines: 2, align: 'center', italic: true });
  return bot(n);
}

/* 1 — waffle chart: 10 × 10 squares, big percentage, three stat bars */
export function t5IgWaffle(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'plain'), 52 * u);
  const pct = Math.max(1, Math.min(99, Number(lab(k, 'pct', '64'))));
  const gw = W * 0.56, cell = gw / 10, gx = M;
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), col = i % 10;
    const filled = 99 - i < pct;
    c.rect(gx + col * cell + cell * 0.08, y + r * cell + cell * 0.08, cell * 0.84, cell * 0.84, filled ? t.fill : mix(t.soft, t.bg, 0.2), filled ? 'Waffle filled' : 'Waffle empty', { radius: cell * 0.22 });
  }
  const rx = gx + gw + 4 * u, rw = W - M - rx;
  vs(c, rx, rw, y, y + gw, [
    { s: `${pct}%`, size: 17 * u, face: t.nf, color: t.acc, name: 'Big percentage', lines: 1 },
    { s: lab(k, 'pctText', k.body ?? ''), size: 3 * u, face: t.bf, color: t.ink, name: 'Percentage caption', lines: 6, gap: 1 },
  ], { anchor: 'middle' });
  y += gw + 7 * u;
  const st = k.stats ?? [];
  const yEnd = igFoot(c, t, k) - 10 * u;
  const rowH = (yEnd - y) / Math.max(1, st.length);
  st.forEach((s, i) => {
    const yy = y + i * rowH + Math.max(0, rowH - 14 * u) / 2;
    const v = Math.max(3, Math.min(100, parseFloat(s.v) || 50));
    const lt = T(c, s.l, M, yy, W * 0.62, 3.6 * u, t.ink, { name: 'Stat label', face: { ...t.bf, weight: 700 }, lines: 1 });
    const vt = T(c, s.v, W - M - 20 * u, yy, 20 * u, 4.6 * u, t.acc, { name: 'Stat value', face: t.nf, lines: 1, align: 'right' });
    vt.y = r2(bot(lt) - vt.h);
    const by = bot(lt) + 1.6 * u;
    box(c, M, by, W - 2 * M, 3.2 * u, mix(t.soft, t.bg, 0.3), 'Bar track', 1.6 * u);
    box(c, M, by, (W - 2 * M) * (v / 100), 3.2 * u, i % 2 ? t.fill2 : t.fill, 'Bar', 1.6 * u);
  });
  noteLine(c, t, k.note, yEnd + 2 * u);
}

/* 2 — cycle wheel: stages around a ring + numbered legend */
export function t5IgCycle(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'band'), 46 * u);
  const it = items(k).slice(0, 6), n = it.length;
  const R = 34 * u, cx = W / 2, cy = y + R + 8 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, ringD(R, 1.2 * u), mix(t.fill, t.bg, 0.55), 'Cycle ring');
  const cols = chartCols(c);
  it.forEach((s, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
    const nx = cx + R * Math.cos(a), ny = cy + R * Math.sin(a), nr = 9.5 * u;
    const am = a + Math.PI / n;
    // arrow head between nodes on the ring
    const ax = cx + R * Math.cos(am), ay = cy + R * Math.sin(am), s3 = 2.2 * u, d = am + Math.PI / 2;
    c.path(ax - s3, ay - s3, 2 * s3, 2 * s3, pp([[s3 + Math.cos(d) * s3 * 1.2, s3 + Math.sin(d) * s3 * 1.2], [s3 + Math.cos(d + 2.3) * s3, s3 + Math.sin(d + 2.3) * s3], [s3 + Math.cos(d - 2.3) * s3, s3 + Math.sin(d - 2.3) * s3]]), mix(t.fill, t.bg, 0.3), 'Cycle arrow');
    const f = i % 2 ? t.fill2 : t.fill;
    c.circle(nx, ny, nr, f, 'Stage node', { stroke: { c: t.bg, w: 0.8 * u } });
    ic(c, s[2], nx - 3.6 * u, ny - 5 * u, 7.2 * u, on(c, f));
    const nt = T(c, String(i + 1).padStart(2, '0'), nx - nr, 0, 2 * nr, 2.6 * u, on(c, f), { name: 'Stage number', face: t.lf, align: 'center', lines: 1 });
    nt.y = r2(ny + 2.4 * u);
    void cols;
  });
  vs(c, cx - R * 0.62, R * 1.24, cy - R * 0.5, cy + R * 0.5, [
    { s: lab(k, 'center', 'The cycle'), size: 5.4 * u, face: t.hf, color: t.ink, name: 'Cycle centre', lines: 3 },
    { s: lab(k, 'centerSub'), size: 2.5 * u, face: t.bf, color: t.mut, name: 'Cycle centre note', lines: 3, gap: 1 },
  ], { anchor: 'middle', align: 'center' });
  y = cy + R + 16 * u;
  const yEnd = igFoot(c, t, k);
  const colW = (W - 2 * M - 4 * u) / 2, rows = Math.ceil(n / 2), rh = (yEnd - 2 * u - y) / rows;
  it.forEach((s, i) => {
    const x = M + (i % 2) * (colW + 4 * u), yy = y + Math.floor(i / 2) * rh;
    box(c, x, yy, colW, rh - 3 * u, t.surf, 'Stage card', 2 * u);
    const f = i % 2 ? t.fill2 : t.fill;
    badge(c, x + 5 * u, yy + 5.5 * u, 3.2 * u, f, String(i + 1), t.nf);
    vs(c, x + 10 * u, colW - 13 * u, yy + 2.4 * u, yy + rh - 5 * u, [
      { s: s[0], size: 4 * u, face: t.hf, color: t.ink, name: 'Stage title', lines: 2 },
      { s: s[1], size: 3 * u, face: t.bf, color: t.mut, name: 'Stage text', lines: 6, gap: 0.8 },
    ]);
  });
}

/* 3 — road map: a winding road with numbered pins and side notes */
export function t5IgRoad(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  const y0 = igHead(c, t, k, lab(k, 'hs', 'block'), 44 * u);
  const yEnd = igFoot(c, t, k) - 6 * u;
  const it = items(k).slice(0, 6), n = it.length;
  const seg = (yEnd - y0) / n;
  const xl = W * 0.3, xr = W * 0.7, rw = 9 * u;
  // road: a serpentine path built from half circles (stroke)
  let d = `M${r2(W / 2)} 0`;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const x = i % 2 ? xr : xl, yy = seg * i + seg / 2;
    pts.push([x, yy]);
  }
  d = `M${r2(pts[0]![0])} 0` + pts.map((p, i) => {
    const prev: [number, number] = i ? pts[i - 1]! : [pts[0]![0], 0];
    const my = (prev[1] + p[1]) / 2;
    return i ? `C${r2(prev[0])} ${r2(my)} ${r2(p[0])} ${r2(my)} ${r2(p[0])} ${r2(p[1])}` : `L${r2(p[0])} ${r2(p[1])}`;
  }).join('') + `L${r2(pts[n - 1]![0])} ${r2(yEnd - y0)}`;
  c.path(0, y0, W, yEnd - y0, d, { t: 'none' }, 'Road', { stroke: { c: mix(t.ink, t.bg, 0.15), w: rw, cap: 'round', join: 'round' } });
  c.path(0, y0, W, yEnd - y0, d, { t: 'none' }, 'Road centre line', { stroke: { c: t.bg, w: 0.6 * u, cap: 'butt', dash: [2.4 * u, 2 * u] } });
  it.forEach((s, i) => {
    const [px, py0] = pts[i]!, py = y0 + py0;
    const f = i % 2 ? t.fill2 : t.fill;
    c.path(px - 5 * u, py - 13 * u, 10 * u, 13 * u, `M${5 * u} ${13 * u}C${1 * u} ${8 * u} 0 ${6.5 * u} 0 ${5 * u}A${5 * u} ${5 * u} 0 1 1 ${10 * u} ${5 * u}C${10 * u} ${6.5 * u} ${9 * u} ${8 * u} ${5 * u} ${13 * u}Z`, f, 'Map pin');
    const nt = T(c, String(i + 1), px - 4 * u, py - 11 * u, 8 * u, 3.6 * u, on(c, f), { name: 'Pin number', face: t.nf, align: 'center', lines: 1 });
    vmid(nt, py - 8 * u);
    const left = i % 2 === 1; // text on the opposite side of the bend
    const tx = left ? M : W * 0.42, tw = W * 0.58 - M - (left ? 4 * u : 0);
    vs(c, left ? M : px + 10 * u, left ? px - 10 * u - M : W - M - px - 10 * u, py - seg * 0.42, py + seg * 0.42, [
      { s: s[0], size: 3.8 * u, face: t.hf, color: t.ink, name: 'Step title', lines: 2 },
      { s: s[1], size: 2.6 * u, face: t.bf, color: t.mut, name: 'Step text', lines: 5, gap: 0.8 },
    ], { anchor: 'middle', align: left ? 'right' : 'left' });
    void tx; void tw;
  });
  T(c, lab(k, 'finish', 'Finish'), 0, yEnd + 0.5 * u, W, 2.6 * u, t.acc, { name: 'Finish label', face: t.lf, align: 'center', lines: 1 });
}

/* 4 — pictogram rows: "7 in 10" people rows */
export function t5IgPicto(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'framed'), 46 * u);
  const it = items(k).slice(0, 5);
  const yEnd = igFoot(c, t, k) - 12 * u;
  const rh = (yEnd - y) / it.length;
  const pd = personD(1, 2.2);
  void pd;
  it.forEach((s, i) => {
    const yy = y + i * rh, nOn = Math.max(0, Math.min(10, Number(s[0]) || 0));
    const f = i % 2 ? t.fill2 : t.fill;
    const big = T(c, `${nOn} in 10`, M, yy, W - 2 * M, 6 * u, read(f, t.bg, 3.2), { name: 'Ratio', face: t.nf, lines: 1 });
    const cap = T(c, s[1], M, bot(big) + 0.6 * u, W - 2 * M, 2.8 * u, t.ink, { name: 'Ratio caption', face: t.bf, lines: 2 });
    const py = bot(cap) + 2.4 * u, ph = Math.max(6 * u, Math.min(14 * u, yy + rh - 4 * u - py)), pw = ph / 2.2, gap = (W - 2 * M - pw * 10) / 9;
    for (let j = 0; j < 10; j++) c.path(M + j * (pw + gap), py, pw, ph, personD(pw, ph), j < nOn ? f : mix(t.soft, t.bg, 0.15), j < nOn ? 'Person (counted)' : 'Person');
    if (i < it.length - 1) hr(c, M, yy + rh - 1.4 * u, W - 2 * M, mix(t.ink, t.bg, 0.85), Math.max(2, 0.12 * u), 'Row rule');
  });
  noteLine(c, t, k.note, yEnd + 3 * u);
}

/* 5 — ranking bars: big ranks, proportional bars, highlight callout */
export function t5IgRank(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'plain'), 46 * u);
  const it = items(k).slice(0, 8);
  const max = Math.max(...it.map((s) => parseFloat(s[1] ?? '0') || 0), 1);
  const callH = k.quote ? 30 * u : 0;
  const yEnd = igFoot(c, t, k) - callH - 4 * u;
  const rh = (yEnd - y) / it.length;
  it.forEach((s, i) => {
    const yy = y + i * rh;
    const v = parseFloat(s[1] ?? '0') || 0;
    const top = i === 0;
    const nr = T(c, String(i + 1), M, yy, 12 * u, Math.min(9 * u, rh * 0.62), top ? t.acc : mix(t.ink, t.bg, 0.25), { name: 'Rank', face: t.nf, lines: 1 });
    vmid(nr, yy + rh * 0.45);
    const bx = M + 14 * u, bw = W - M - bx;
    const lt = T(c, s[0], bx, yy + rh * 0.08, bw * 0.7, 3 * u, t.ink, { name: 'Item', face: { ...t.bf, weight: 700 }, lines: 1 });
    const bh = Math.min(5 * u, rh * 0.28);
    const by = bot(lt) + 1.2 * u;
    const L = Math.max(bh, (bw - 18 * u) * (v / max));
    box(c, bx, by, L, bh, top ? t.fill : mix(t.fill, t.bg, 0.35 + i * 0.05), 'Bar', bh / 2);
    const vt = T(c, `${s[1]}${s[2] ? ' ' + s[2] : ''}`, bx + L + 2 * u, by, 16 * u, 2.8 * u, t.ink, { name: 'Value', face: t.nf, lines: 1 });
    vmid(vt, by + bh / 2);
  });
  if (k.quote) {
    const qy = yEnd + 2 * u;
    box(c, M, qy, W - 2 * M, callH - 2 * u, t.fill, 'Callout', 2.4 * u);
    vs(c, M + 5 * u, W - 2 * M - 10 * u, qy + 3 * u, qy + callH - 5 * u, [
      { s: lab(k, 'calloutLabel', 'Did you know?'), size: 2.6 * u, face: t.lf, color: t.onFill, name: 'Callout label', lines: 1 },
      { s: k.quote, size: 3.6 * u, face: t.hf, color: t.onFill, name: 'Callout text', lines: 4, gap: 1 },
    ], { anchor: 'middle' });
  }
}

/* 6 — myth vs fact rows */
export function t5IgMyth(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'band'), 44 * u);
  const it = items(k).slice(0, 5);
  const yEnd = igFoot(c, t, k) - 3 * u;
  const colW = (W - 2 * M - 3 * u) / 2;
  const hh = 7 * u;
  [lab(k, 'a', 'Myth'), lab(k, 'b', 'Fact')].forEach((s, i) => {
    const x = M + i * (colW + 3 * u);
    const f = i ? t.fill : mix(t.ink, t.bg, 0.25);
    box(c, x, y, colW, hh, f, 'Column header', hh / 2);
    const tt = T(c, s, x, y, colW, 3 * u, on(c, f), { name: 'Column title', face: t.lf, align: 'center', lines: 1 });
    vmid(tt, y + hh / 2);
  });
  y += hh + 3 * u;
  const rh = (yEnd - y) / it.length;
  it.forEach((s, i) => {
    const yy = y + i * rh;
    [s[0], s[1]].forEach((txt, j) => {
      const x = M + j * (colW + 3 * u);
      const bgc = j ? mix(t.fill, t.bg, 0.85) : t.surf;
      box(c, x, yy, colW, rh - 3 * u, bgc, j ? 'Fact card' : 'Myth card', 2 * u, j ? {} : { stroke: { c: mix(t.ink, t.bg, 0.8), w: Math.max(2, 0.15 * u), dash: [1.2 * u, 0.8 * u] } });
      const s2 = 4.4 * u, colr = j ? read(t.fill, bgc, 3.2) : mix(t.ink, bgc, 0.35);
      c.circle(x + 4 * u + s2 / 2, yy + 4 * u + s2 / 2, s2 / 2 + 0.6 * u, colr, j ? 'Fact badge' : 'Myth badge');
      c.path(x + 4 * u + s2 * 0.22, yy + 4 * u + s2 * 0.22, s2 * 0.56, s2 * 0.56, j ? checkD(s2 * 0.56, s2 * 0.56) : crossD(s2 * 0.56, s2 * 0.56), on(c, colr), j ? 'Check mark' : 'Cross mark');
      const ink = contrast(t.ink, bgc) >= 4.6 ? t.ink : on(c, bgc);
      vs(c, x + 3.6 * u, colW - 7.2 * u, yy + 11 * u, yy + rh - 6 * u, [
        { s: txt, size: j ? 3.7 * u : 3.6 * u, face: j ? { ...t.bf, weight: 700 } : t.bf, color: ink, name: j ? 'Fact text' : 'Myth text', lines: 7, italic: !j },
      ]);
    });
  });
}

/* 7 — hub & callouts: central disc (photo frame) with six cards linked by lines */
export function t5IgHub(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'plain'), 44 * u);
  const it = items(k).slice(0, 6);
  const tipH = k.note ? 26 * u : 0;
  const yEnd = igFoot(c, t, k) - tipH - 2 * u;
  const R = 20 * u, cx = W / 2;
  const rows = Math.ceil(it.length / 2), rh = (yEnd - y) / rows;
  const cy = y + (yEnd - y) / 2;
  const cardW = W / 2 - M - R * 0.55 - 6 * u;
  // connectors first
  it.forEach((_, i) => {
    const left = i % 2 === 0, row = Math.floor(i / 2);
    const yy = y + row * rh + rh / 2, x1 = left ? M + cardW : W - M - cardW;
    c.path(Math.min(x1, cx), Math.min(yy, cy), Math.max(2, Math.abs(cx - x1)), Math.max(2, Math.abs(cy - yy)),
      (left ? yy < cy : yy > cy) ? `M0 0L${r2(Math.abs(cx - x1))} ${r2(Math.abs(cy - yy))}` : `M0 ${r2(Math.abs(cy - yy))}L${r2(Math.abs(cx - x1))} 0`,
      { t: 'none' }, 'Connector line', { stroke: { c: mix(t.fill, t.bg, 0.4), w: 0.4 * u, cap: 'round', dash: [1.2 * u, 1 * u] } });
  });
  c.circle(cx, cy, R + 2.4 * u, t.fill, 'Hub ring');
  frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', hintOf(k, 0) ?? 'none', { name: 'Hub photo' });
  it.forEach((s, i) => {
    const left = i % 2 === 0, row = Math.floor(i / 2);
    const x = left ? M : W - M - cardW, yy = y + row * rh + rh * 0.1, h = rh * 0.8;
    box(c, x, yy, cardW, h, t.surf, 'Callout card', 2 * u, { shadow: { c: withAlpha('#0f172a', 0.12), x: 0, y: 0.4 * u, blur: 1.6 * u } });
    const f = i % 2 ? t.fill2 : t.fill;
    c.circle(left ? x + cardW : x, yy + h / 2, 1.4 * u, f, 'Connector dot');
    const ib = 7 * u;
    box(c, x + 3 * u, yy + 3 * u, ib, ib, f, 'Icon tile', 1.6 * u);
    ic(c, s[2], x + 3 * u + ib * 0.2, yy + 3 * u + ib * 0.2, ib * 0.6, on(c, f));
    vs(c, x + 3 * u, cardW - 6 * u, yy + ib + 5 * u, yy + h - 2.4 * u, [
      { s: s[0], size: 3.9 * u, face: t.hf, color: t.ink, name: 'Callout title', lines: 2 },
      { s: s[1], size: 2.9 * u, face: t.bf, color: t.mut, name: 'Callout text', lines: 6, gap: 0.6 },
    ]);
  });
  if (k.note) {
    const ty = yEnd + 2 * u;
    box(c, M, ty, W - 2 * M, tipH - 2 * u, mix(t.fill2, t.bg, 0.7), 'Tip box', 2.4 * u);
    const bgc = mix(t.fill2, t.bg, 0.7);
    ic(c, 'lightbulb', M + 4 * u, ty + (tipH - 2 * u) / 2 - 3.5 * u, 7 * u, read(t.fill, bgc, 3.2));
    vs(c, M + 14 * u, W - 2 * M - 18 * u, ty + 2 * u, ty + tipH - 4 * u, [
      { s: k.note, size: 2.9 * u, face: t.bf, color: contrast(t.ink, bgc) >= 4.6 ? t.ink : on(c, bgc), name: 'Tip text', lines: 4 },
    ], { anchor: 'middle' });
  }
}

/* 8 — do / don't: hero icon + two lists */
export function t5IgDoDont(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  const hh = 50 * u;
  box(c, 0, 0, W, hh, t.surf, 'Header panel');
  c.circle(W - 14 * u, 16 * u, 24 * u, mix(t.fill2, t.surf, 0.55), 'Header circle');
  ic(c, lab(k, 'icon', 'sparkles'), W - 24 * u, 6 * u, 20 * u, read(t.fill, mix(t.fill2, t.surf, 0.55), 3.2));
  heading(c, t, k, M, W * 0.62, 7 * u, hh - 5 * u, { size: 8.4 * u, anchor: 'middle', ink: contrast(t.ink, t.surf) >= 4.6 ? t.ink : on(c, t.surf), mut: contrast(t.mut, t.surf) >= 4.6 ? t.mut : on(c, t.surf) });
  let y = hh + 6 * u;
  const it = items(k).slice(0, 7);
  const yEnd = igFoot(c, t, k) - 3 * u;
  const colW = (W - 2 * M - 4 * u) / 2;
  [[lab(k, 'a', 'Do'), t.fill, true], [lab(k, 'b', "Don't"), mix(t.ink, t.bg, 0.2), false]].forEach(([s, f, ok], j) => {
    const x = M + j * (colW + 4 * u);
    box(c, x, y, colW, 10 * u, f as string, 'Column header', 2 * u);
    c.path(x + 3 * u, y + 2.6 * u, 4.8 * u, 4.8 * u, ok ? checkD(4.8 * u, 4.8 * u) : crossD(4.8 * u, 4.8 * u), on(c, f as string), ok ? 'Check mark' : 'Cross mark');
    const tt = T(c, s as string, x + 10 * u, y, colW - 13 * u, 4.4 * u, on(c, f as string), { name: 'Column title', face: t.hf, lines: 1 });
    vmid(tt, y + 5 * u);
  });
  y += 13 * u;
  const rh = (yEnd - y) / it.length;
  it.forEach((s, i) => {
    const yy = y + i * rh;
    [s[0], s[1]].forEach((txt, j) => {
      const x = M + j * (colW + 4 * u);
      const f = j ? mix(t.ink, t.bg, 0.2) : t.fill;
      c.circle(x + 2.2 * u, yy + 3.4 * u, 1.3 * u, f, 'Bullet');
      vs(c, x + 6 * u, colW - 7 * u, yy + 1.2 * u, yy + rh - 2.4 * u, [{ s: txt, size: 4 * u, face: t.bf, color: t.ink, name: j ? "Don't item" : 'Do item', lines: 6 }]);
      if (i < it.length - 1) hr(c, x, yy + rh - 1 * u, colW, mix(t.ink, t.bg, 0.86), Math.max(2, 0.12 * u), 'Row rule');
    });
  });
}

/* 9 — decision path: yes/no questions down the page */
export function t5IgDecision(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'framed'), 44 * u);
  const it = items(k).slice(0, 5);
  const finH = 24 * u;
  const yEnd = igFoot(c, t, k) - finH - 4 * u;
  const rh = (yEnd - y) / it.length;
  const qx = M, qw = W * 0.5, rx = W * 0.64, rw = W - M - rx;
  it.forEach((s, i) => {
    const yy = y + i * rh, h = rh * 0.62;
    const f = mix(t.fill, t.bg, 0.12);
    c.path(qx, yy, qw, h, `M${qw / 2} 0L${qw} ${h / 2}L${qw / 2} ${h}L0 ${h / 2}Z`, f, 'Question diamond');
    vs(c, qx + qw * 0.2, qw * 0.6, yy + h * 0.18, yy + h * 0.82, [{ s: s[0], size: 3 * u, face: t.hf, color: on(c, f), name: 'Question', lines: 4 }], { anchor: 'middle', align: 'center' });
    // No branch → result card
    const ay = yy + h / 2;
    c.shape('line', qx + qw, ay - 2 * u, rx - qx - qw - 1 * u, 4 * u, t.mut, 'No arrow', { stroke: { c: t.mut, w: 0.45 * u, cap: 'round' }, heads: { start: 'none', end: 'arrow' } });
    const nl = T(c, lab(k, 'no', 'No'), qx + qw + 1 * u, ay - 5.6 * u, rx - qx - qw - 2 * u, 2.4 * u, t.mut, { name: 'No label', face: t.lf, align: 'center', lines: 1 });
    void nl;
    box(c, rx, yy + h * 0.1, rw, h * 0.8, t.surf, 'Result card', 2 * u, { stroke: { c: mix(t.fill2, t.bg, 0.3), w: Math.max(2, 0.25 * u) } });
    vs(c, rx + 2.4 * u, rw - 4.8 * u, yy + h * 0.14, yy + h * 0.86, [{ s: s[1], size: 2.6 * u, face: t.bf, color: t.ink, name: 'Result', lines: 6 }], { anchor: 'middle' });
    // Yes arrow downwards
    const ny = yy + rh;
    c.shape('line', qx + qw / 2 - (rh - h) / 2, yy + h + (rh - h) / 2 - 2 * u, rh - h - 1 * u, 4 * u, t.acc, 'Yes arrow', { rot: 90, stroke: { c: t.acc, w: 0.45 * u, cap: 'round' }, heads: { start: 'none', end: 'arrow' } });
    T(c, lab(k, 'yes', 'Yes'), qx + qw / 2 + 2 * u, yy + h + (rh - h) / 2 - 1.6 * u, 14 * u, 2.4 * u, t.acc, { name: 'Yes label', face: t.lf, lines: 1 });
    void ny;
  });
  const fy = yEnd + 1 * u;
  box(c, M, fy, W - 2 * M, finH, t.fill, 'Final result', finH / 2);
  vs(c, M + 8 * u, W - 2 * M - 16 * u, fy + 2 * u, fy + finH - 2 * u, [
    { s: lab(k, 'final', 'You are ready!'), size: 4.6 * u, face: t.hf, color: t.onFill, name: 'Final text', lines: 2 },
    { s: lab(k, 'finalSub'), size: 2.5 * u, face: t.bf, color: t.onFill, name: 'Final note', lines: 2, gap: 0.6 },
  ], { anchor: 'middle', align: 'center' });
}

/* 10 — butterfly comparison: mirrored bars by category + donut summary */
export function t5IgButterfly(c: Ctx, k: Copy) {
  const u = c.u, M = 7 * u, W = c.W;
  const t = th(c, k);
  let y = igHead(c, t, k, lab(k, 'hs', 'block'), 44 * u);
  const it = items(k).slice(0, 8);
  const max = Math.max(...it.flatMap((s) => [parseFloat(s[1] ?? '0') || 0, parseFloat(s[2] ?? '0') || 0]), 1);
  const A = lab(k, 'a', 'Group A'), B = lab(k, 'b', 'Group B');
  // legend
  const lw = (W - 2 * M) / 2;
  [[A, t.fill], [B, t.fill2]].forEach(([s, f], i) => {
    const x = M + i * lw;
    box(c, x + (i ? lw - 6 * u : 0), y, 4 * u, 4 * u, f as string, 'Legend swatch', 1 * u);
    const tt = T(c, s as string, i ? x : x + 6 * u, y, lw - 6 * u, 3.2 * u, t.ink, { name: 'Legend', face: { ...t.bf, weight: 700 }, lines: 1, align: i ? 'right' : 'left' });
    vmid(tt, y + 2 * u);
  });
  y += 10 * u;
  const sumH = 46 * u;
  const yEnd = igFoot(c, t, k) - sumH - 4 * u;
  const rh = (yEnd - y) / it.length, cx = W / 2, mid = 22 * u, bw = W / 2 - M - mid / 2 - 9 * u;
  it.forEach((s, i) => {
    const yy = y + i * rh;
    const a = parseFloat(s[1] ?? '0') || 0, b = parseFloat(s[2] ?? '0') || 0, bh = Math.min(6 * u, rh * 0.5);
    const cy = yy + rh / 2;
    const lt = T(c, s[0], cx - mid / 2, cy, mid, 2.5 * u, t.ink, { name: 'Category', face: t.lf, align: 'center', lines: 2 });
    vmid(lt, cy);
    const la = bw * (a / max), lb = bw * (b / max);
    box(c, cx - mid / 2 - 1 * u - la, cy - bh / 2, la, bh, t.fill, 'Bar A', bh * 0.3);
    box(c, cx + mid / 2 + 1 * u, cy - bh / 2, lb, bh, t.fill2, 'Bar B', bh * 0.3);
    const va = T(c, s[1], cx - mid / 2 - la - 10 * u, cy, 8.4 * u, 2.6 * u, t.ink, { name: 'Value A', face: t.nf, align: 'right', lines: 1 });
    vmid(va, cy);
    const vb = T(c, s[2], cx + mid / 2 + lb + 1.6 * u, cy, 8.4 * u, 2.6 * u, t.ink, { name: 'Value B', face: t.nf, lines: 1 });
    vmid(vb, cy);
  });
  const sy = yEnd + 4 * u;
  box(c, M, sy, W - 2 * M, sumH - 2 * u, t.surf, 'Summary card', 2.4 * u);
  const ta = it.reduce((s, x) => s + (parseFloat(x[1] ?? '0') || 0), 0), tb = it.reduce((s, x) => s + (parseFloat(x[2] ?? '0') || 0), 0);
  const R = (sumH - 10 * u) / 2;
  donut(c, M + 5 * u + R, sy + (sumH - 2 * u) / 2, R, R * 0.62, [ta, tb], [t.fill, t.fill2]);
  const pctA = Math.round((ta / (ta + tb || 1)) * 100);
  const pt = T(c, `${pctA}%`, M + 5 * u, sy, 2 * R, R * 0.5, t.ink, { name: 'Donut value', face: t.nf, align: 'center', lines: 1 });
  vmid(pt, sy + (sumH - 2 * u) / 2);
  vs(c, M + 10 * u + 2 * R, W - 2 * M - 16 * u - 2 * R, sy + 3 * u, sy + sumH - 5 * u, [
    { s: lab(k, 'sumTitle', 'In total'), size: 3.6 * u, face: t.hf, color: t.ink, name: 'Summary title', lines: 2 },
    { s: k.note, size: 2.5 * u, face: t.bf, color: t.mut, name: 'Summary text', lines: 5, gap: 0.8 },
  ], { anchor: 'middle' });
}

void vr;
void ellPts;
type _O = Obj;
