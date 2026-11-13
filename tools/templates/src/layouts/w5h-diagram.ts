/**
 * W5-H diagrams I (16:9 presentation + A4 landscape): mind maps, flowcharts, swimlanes, org charts, decision trees,
 * sitemaps. Everything is editable: nodes are shapes + text, links are line/connector objects.
 * Copy: kicker/head/sub = title block, items = nodes ("Label|detail|…" per layout), note = footer, brand.
 * labels.v = visual variant ('1' outline, '2' filled, '3' soft), labels.bgp = background pattern (dots|grid).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, box, arrow, elbow, curve, segs, node, sp, lab, on, tint, mix, vmid, withAlpha } from './w5h-kit.ts';
import { dBg, dHead, dFoot, gfill } from './w5h-dkit.ts';

/* ---------------- mind map: radial ---------------- */
export function h5MindRadial(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  dHead(c, k, t, M, M, c.W * 0.34, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  const br = (k.items ?? []).map((s) => sp(s));
  const n = br.length;
  const cx = c.W * 0.56, cy = (M + 10 * u + fy) / 2 + 2 * u;
  const rx = c.W * 0.3, ry = (fy - M) * 0.31;
  const pw = 25 * u, ph = 6.4 * u;
  const pos = br.map((_, i) => { const a = (-90 + 180 / n + (i * 360) / n) * Math.PI / 180; return { a, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) }; });
  // links first
  pos.forEach((p, i) => { const g = gfill(c, t, i, v); curve(c, cx, cy, p.x, p.y, g.line, Math.max(3, 0.55 * u), 'none', 'Branch link'); });
  const R = 11 * u;
  const centre = node(c, cx - R * 1.25, cy - R, R * 2.5, R * 2, t.fill, lab(k, 'centre', k.head ?? ''), 3.4 * u, { shape: 'ellipse', name: 'Central idea', lines: 3, face: t.hf, shadow: true });
  void centre;
  br.forEach((b, i) => {
    const p = pos[i]!, g = gfill(c, t, i, v);
    node(c, p.x - pw / 2, p.y - ph / 2, pw, ph, g.fill, b[0]!, 2.8 * u, { shape: 'pill', name: `Branch ${i + 1}`, lines: 1, ...(v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.4 * u) } } : {}) });
    const leaves = b.slice(1).filter(Boolean);
    if (!leaves.length) return;
    const up = Math.sin(p.a) < -0.2;
    const lt = T(c, leaves.join('\n'), p.x - pw / 2, 0, pw, 2.3 * u, t.mut, { name: `Branch ${i + 1} ideas`, align: 'center', lines: 4, lineH: 1.3 });
    lt.y = up ? p.y - ph / 2 - 1 * u - lt.h : p.y + ph / 2 + 1 * u;
  });
}

/* ---------------- mind map: left-to-right tree ---------------- */
export function h5MindTree(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '1');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.6);
  const fy = dFoot(c, k, t, M);
  const br = (k.items ?? []).map((s) => sp(s));
  const y0 = hb + 3 * u, y1 = fy;
  const rw = 26 * u, rh = 13 * u;
  const rx = M, ry = (y0 + y1) / 2 - rh / 2;
  const bx = rx + rw + 12 * u, bw = 26 * u, bh = 6 * u;
  const lx = bx + bw + 10 * u, lw = c.W - M - lx;
  const n = br.length, slot = (y1 - y0) / n;
  br.forEach((b, i) => {
    const g = gfill(c, t, i, v);
    const by = y0 + slot * i + slot / 2;
    elbow(c, rx + rw, ry + rh / 2, bx, by, g.line, Math.max(3, 0.45 * u), 'none', 'Branch link');
    node(c, bx, by - bh / 2, bw, bh, g.fill, b[0]!, 2.7 * u, { r: 1.2 * u, name: `Branch ${i + 1}`, lines: 1, ...(v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.4 * u) } } : {}) });
    const leaves = b.slice(1).filter(Boolean);
    const lh = Math.min(5 * u, (slot - 1.2 * u) / Math.max(1, leaves.length));
    leaves.forEach((s, j) => {
      const ly = by + (j - (leaves.length - 1) / 2) * lh;
      curve(c, bx + bw, by, lx, ly, mix(g.line, t.bg, 0.25), Math.max(2, 0.3 * u), 'none', 'Idea link');
      c.circle(lx + 0.6 * u, ly, 0.6 * u, g.line, 'Idea dot');
      vmid(T(c, s, lx + 2.2 * u, 0, lw - 2.2 * u, 2.4 * u, t.ink, { name: `Idea ${i + 1}.${j + 1}`, lines: 1 }), ly);
    });
  });
  node(c, rx, ry, rw, rh, t.fill, lab(k, 'centre', 'Main idea'), 3.4 * u, { r: 2 * u, name: 'Central idea', face: t.hf, shadow: true });
}

/* ---------------- flowchart (left-to-right with a decision) ---------------- */
export function h5Flow(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.62);
  const fy = dFoot(c, k, t, M);
  // items: [start, step, step, decision?, step(yes), end]; labels.no = text of the "no" branch box, labels.yes/noLbl
  const it = k.items ?? [];
  const n = it.length;
  const dec = Number(lab(k, 'dec', String(n - 3)));
  const sw = Math.max(3, 0.45 * u), lc = t.dark ? mix(t.ink, t.bg, 0.3) : mix(t.ink, t.bg, 0.25);
  const gap = 5 * u, dk = 1.45;
  const nw = (c.W - 2 * M - gap * (n - 1)) / (n - 1 + dk);
  const nh = Math.min(13 * u, nw * 0.62);
  const midY = hb + (fy - hb) * 0.42;
  const xs: number[] = [];
  let ax = M;
  it.forEach((_, i) => { xs.push(i === dec ? ax + nw * (dk - 1) / 2 : ax); ax += (i === dec ? nw * dk : nw) + gap; });
  it.forEach((s, i) => {
    const x = xs[i]!;
    const prevR = i ? (i - 1 === dec ? xs[i - 1]! + nw * (1 + (dk - 1) / 2) : xs[i - 1]! + nw) : 0;
    const curL = i === dec ? x - nw * (dk - 1) / 2 : x;
    if (i) arrow(c, prevR + 0.4 * u, midY, curL - 0.6 * u, midY, lc, sw, { name: 'Flow arrow' });
    const first = i === 0, last = i === n - 1, isDec = i === dec;
    const g = gfill(c, t, isDec ? 1 : first || last ? 0 : 3, v);
    const [lbl, sub] = sp(s);
    if (isDec) node(c, x - nw * (dk - 1) / 2, midY - nh * 0.7, nw * dk, nh * 1.4, g.fill, lbl!, 2.4 * u, { shape: 'diamond', name: 'Decision', lines: 2, pad: 0.4 * u, ...(v === '1' ? { stroke: { c: g.line, w: sw } } : {}) });
    else node(c, x, midY - nh / 2, nw, nh, g.fill, lbl!, 2.6 * u, { shape: first || last ? 'pill' : 'rect', r: 1.4 * u, name: first ? 'Start' : last ? 'End' : `Step ${i}`, lines: 3, ...(sub ? { sub, subSize: 2.3 * u } : {}), ...(v === '1' ? { stroke: { c: g.line, w: sw } } : {}), shadow: v !== '1' });
  });
  // "no" branch under the decision, looping back to the step before it
  const dx = xs[dec]! + nw / 2, bw = nw * 1.5, bh = nh * 0.8, by = midY + nh * 0.7 + 8 * u;
  if (by + bh < fy) {
    const lbl = lab(k, 'no', 'Revise and try again');
    arrow(c, dx, midY + nh * 0.7 + 0.4 * u, dx, by - 0.6 * u, lc, sw, { name: 'No arrow' });
    c.hug(T(c, lab(k, 'noLbl', 'No'), dx + 1.6 * u, midY + nh * 0.7 + 2 * u, 10 * u, 2.4 * u, t.acc, { name: 'No label', face: t.lf, lines: 1, bgBox: { c: t.bg, pad: 0.5 * u, radius: 0.4 * u } }));
    const g = gfill(c, t, 2, v === '1' ? '1' : '3');
    node(c, dx - bw / 2, by, bw, bh, g.fill, lbl, 2.5 * u, { r: 1.4 * u, name: 'Alternative step', lines: 2, stroke: { c: g.line, w: sw, dash: [2 * u, 1.2 * u] } });
    const px = xs[dec - 1]! + nw / 2;
    elbowBack(c, dx - bw / 2, by + bh / 2, px, midY + nh / 2 + 0.6 * u, lc, sw);
    c.hug(T(c, lab(k, 'yesLbl', 'Yes'), xs[dec]! + nw * (1 + (dk - 1) / 2) + gap / 2 - 6 * u, midY - 5 * u, 12 * u, 2.4 * u, t.acc, { name: 'Yes label', face: t.lf, lines: 1, align: 'center', bgBox: { c: t.bg, pad: 0.4 * u, radius: 0.4 * u } }));
  }
}
function elbowBack(c: Ctx, x1: number, y1: number, x2: number, y2: number, col: string, sw: number) {
  // horizontal left from the alternative box, then up into the bottom of the earlier step (arrow head up)
  const d = `M${x1 - x2} ${y1 - y2}L0 ${y1 - y2}L0 0`;
  const s = Math.max(sw * 3.2, 10);
  const o = c.path(x2, y2, x1 - x2, y1 - y2, d + `M${-s * 0.6} ${s}L0 0L${s * 0.6} ${s}`, { t: 'none' }, 'Loop-back line', { stroke: { c: col, w: sw, cap: 'round', join: 'round' } });
  return o;
}

/* ---------------- swimlane process ---------------- */
export function h5Swim(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '3');
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.4 });
  const fy = dFoot(c, k, t, M);
  const lanes = sp(lab(k, 'lanes', 'Customer|Sales|Operations'));
  // items: "lane index|column index|label"
  const steps = (k.items ?? []).map((s) => { const [l, col, txt] = sp(s); return { l: Number(l), col: Number(col), txt: txt! }; });
  const cols = Math.max(...steps.map((s) => s.col)) + 1;
  const y0 = hb + 2.5 * u, lh = (fy - y0) / lanes.length, hw = 20 * u;
  const x0 = M + hw, cw = (c.W - M - x0) / cols;
  lanes.forEach((ln, i) => {
    const g = gfill(c, t, i, '3');
    box(c, M, y0 + i * lh, c.W - 2 * M, lh - 0.6 * u, i % 2 ? t.bg : tint(t.ink, t.bg, t.dark ? 0.9 : 0.95), `Lane ${i + 1}`, 1 * u, { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } });
    box(c, M, y0 + i * lh, hw - 1.2 * u, lh - 0.6 * u, g.line, `Lane ${i + 1} header`, 1 * u);
    vmid(T(c, ln, M + 1.2 * u, 0, hw - 3.6 * u, 2.7 * u, on(c, g.line), { name: `Lane ${i + 1} name`, face: t.hf, lines: 2, align: 'center' }), y0 + i * lh + (lh - 0.6 * u) / 2);
  });
  const nw = cw * 0.84, nh = Math.min(lh * 0.66, 13 * u);
  const ctr = (s: { l: number; col: number }) => ({ x: x0 + s.col * cw + cw / 2, y: y0 + s.l * lh + (lh - 0.6 * u) / 2 });
  const sw = Math.max(3, 0.4 * u), lc = mix(t.ink, t.bg, 0.3);
  steps.forEach((s, i) => {
    if (!i) return;
    const a = ctr(steps[i - 1]!), b = ctr(s);
    if (Math.abs(a.y - b.y) < 2) arrow(c, a.x + nw / 2 + 0.4 * u, a.y, b.x - nw / 2 - 0.6 * u, b.y, lc, sw, { name: 'Flow arrow' });
    else elbow(c, a.x + nw / 2, a.y, b.x - nw / 2 - 0.4 * u, b.y, lc, sw, 'arrow', 'Flow connector');
  });
  steps.forEach((s, i) => {
    const p = ctr(s), g = gfill(c, t, s.l, v);
    node(c, p.x - nw / 2, p.y - nh / 2, nw, nh, i === steps.length - 1 ? t.fill : g.fill, s.txt, 2.8 * u, { r: 1.2 * u, name: `Step ${i + 1}`, lines: 3, shadow: true, ...(v === '1' ? { stroke: { c: g.line, w: sw } } : {}) });
  });
}

/* ---------------- org chart ---------------- */
export function h5Org(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.8, 'center', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  // items: "Name|Role|parentIndex" (index -1 = top); depth computed
  const ppl = (k.items ?? []).map((s) => { const [n, r, p] = sp(s); return { n: n!, r: r!, p: Number(p ?? -1) }; });
  const depth = (i: number): number => (ppl[i]!.p < 0 ? 0 : 1 + depth(ppl[i]!.p));
  const D = ppl.map((_, i) => depth(i));
  const levels = Math.max(...D) + 1;
  const y0 = hb + 3 * u, lh = (fy - y0) / levels;
  const nh = Math.min(lh * 0.6, 12 * u);
  const leafs = ppl.map((_, i) => i).filter((i) => !ppl.some((q) => q.p === i));
  const slotW = (c.W - 2 * M) / leafs.length;
  const X = new Array<number>(ppl.length).fill(0);
  leafs.forEach((i, j) => (X[i] = M + slotW * (j + 0.5)));
  for (let d = levels - 1; d >= 0; d--) ppl.forEach((_, i) => { if (D[i] === d && !leafs.includes(i)) { const ch = ppl.map((q, j) => (q.p === i ? X[j]! : NaN)).filter((x) => !isNaN(x)); X[i] = (Math.min(...ch) + Math.max(...ch)) / 2; } });
  const Y = D.map((d) => y0 + d * lh + (lh - nh) / 2);
  const nw = Math.min(slotW * 0.9, 34 * u);
  const lines: [number, number][][] = [];
  ppl.forEach((q, i) => { if (q.p >= 0) { const py = Y[q.p]! + nh, my = (py + Y[i]!) / 2; lines.push([[X[q.p]!, py], [X[q.p]!, my], [X[i]!, my], [X[i]!, Y[i]!]]); } });
  if (lines.length) segs(c, lines, mix(t.ink, t.bg, 0.45), Math.max(3, 0.35 * u), 'Reporting lines');
  ppl.forEach((q, i) => {
    const g = gfill(c, t, D[i]!, D[i] === 0 ? '2' : v);
    const x = X[i]! - nw / 2, y = Y[i]!;
    const av = nh * 0.62;
    const sh = node(c, x, y, nw, nh, g.fill, q.n, 2.6 * u, { r: 1.4 * u, name: `Person ${i + 1}`, sub: q.r, subSize: 2.3 * u, lines: 1, align: 'left', pad: 1.2 * u, inL: av + 1.2 * u, shadow: v !== '1', ...(v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.35 * u) } } : {}) });
    void sh;
    const ini = q.n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2);
    const acol = D[i] === 0 ? on(c, g.fill) : g.line;
    c.circle(x + 1.2 * u + av / 2, y + nh / 2, av / 2, acol, 'Avatar');
    vmid(T(c, ini, x + 1.2 * u, 0, av, av * 0.38, on(c, acol), { name: 'Initials', face: t.hf, align: 'center', lines: 1 }), y + nh / 2);
  });
}

/* ---------------- decision tree (top-down) ---------------- */
export function h5Decision(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.42, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  // items: [q1, q2 (yes), q3 (no), a1, a2, a3, a4] => binary tree, 3 levels
  const it = k.items ?? [];
  const y0 = Math.max(M + 2 * u, hb - 14 * u), lh = (fy - y0) / 3;
  const sw = Math.max(3, 0.4 * u), lc = mix(t.ink, t.bg, 0.35);
  const W = c.W - 2 * M;
  const X = [c.W * 0.62, M + W * 0.3, M + W * 0.78, M + W * 0.12, M + W * 0.37, M + W * 0.64, M + W * 0.89];
  const Y = [y0, y0 + lh, y0 + lh, y0 + 2 * lh, y0 + 2 * lh, y0 + 2 * lh, y0 + 2 * lh];
  const dw = 30 * u, dh = Math.min(lh * 0.82, 16 * u), aw = W * 0.22, ah = Math.min(lh * 0.66, 12 * u);
  const yes = lab(k, 'yes', 'Yes'), no = lab(k, 'no', 'No');
  const par = [-1, 0, 0, 1, 1, 2, 2];
  for (let i = 1; i < 7 && i < it.length; i++) {
    const p = par[i]!, py = Y[p]! + dh, cy = Y[i]!;
    elbowDown(c, X[p]!, py - 0.5 * u, X[i]!, cy - 0.6 * u, lc, sw);
    const left = X[i]! < X[p]!;
    c.hug(T(c, i % 2 ? yes : no, left ? X[i]! + 1.2 * u : X[i]! - 13.2 * u, (py + cy) / 2 + 0.8 * u, 12 * u, 2.4 * u, t.acc, { name: i % 2 ? 'Yes label' : 'No label', face: t.lf, lines: 1, align: left ? 'left' : 'right', bgBox: { c: t.bg, pad: 0.5 * u, radius: 0.4 * u } }));
  }
  it.slice(0, 7).forEach((s, i) => {
    const q = i < 3;
    const g = gfill(c, t, q ? 1 : 0, q ? v : v === '1' ? '1' : '3');
    if (q) node(c, X[i]! - dw / 2, Y[i]!, dw, dh, g.fill, s, 2.9 * u, { shape: 'hex', name: `Question ${i + 1}`, lines: 3, shadow: v !== '1', ...(v === '1' ? { stroke: { c: g.line, w: sw } } : {}) });
    else { const [a, b] = sp(s); node(c, X[i]! - aw / 2, Y[i]!, aw, ah, g.fill, a!, 2.8 * u, { r: 1.4 * u, name: `Outcome ${i - 2}`, lines: 2, ...(b ? { sub: b, subSize: 2.3 * u } : {}), stroke: { c: g.line, w: sw } }); }
  });
}
function elbowDown(c: Ctx, x1: number, y1: number, x2: number, y2: number, col: string, sw: number) {
  const my = (y1 + y2) / 2, s = Math.max(sw * 3.2, 10);
  const x0 = Math.min(x1, x2);
  const d = `M${x1 - x0} 0L${x1 - x0} ${my - y1}L${x2 - x0} ${my - y1}L${x2 - x0} ${y2 - y1}M${x2 - x0 - s * 0.6} ${y2 - y1 - s}L${x2 - x0} ${y2 - y1}L${x2 - x0 + s * 0.6} ${y2 - y1 - s}`;
  return c.path(x0, y1, Math.max(1, Math.abs(x2 - x1)), y2 - y1, d, { t: 'none' }, 'Branch line', { stroke: { c: col, w: sw, cap: 'round', join: 'round' } });
}

/* ---------------- sitemap ---------------- */
export function h5Sitemap(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '3');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  // items: "Section|page;page;page"
  const secs = (k.items ?? []).map((s) => { const [a, b] = sp(s); return { s: a!, p: sp(b, ';').filter(Boolean) }; });
  const n = secs.length, gap = 2.4 * u;
  const cw = (c.W - 2 * M - gap * (n - 1)) / n;
  const hy = hb + 3 * u, hh = 7.5 * u, hwid = 30 * u;
  const sy = hy + hh + 7 * u, sh = 7 * u;
  const sw = Math.max(3, 0.35 * u), lc = mix(t.ink, t.bg, 0.4);
  const lines: [number, number][][] = [];
  secs.forEach((s, i) => { const x = M + i * (cw + gap) + cw / 2; lines.push([[c.W / 2, hy + hh], [c.W / 2, hy + hh + 3.5 * u], [x, hy + hh + 3.5 * u], [x, sy]]); });
  segs(c, lines, lc, sw, 'Site links');
  node(c, c.W / 2 - hwid / 2, hy, hwid, hh, t.fill, lab(k, 'home', 'Home'), 3 * u, { r: 1.4 * u, name: 'Home page', lines: 1, shadow: true, face: t.hf });
  secs.forEach((s, i) => {
    const x = M + i * (cw + gap), g = gfill(c, t, i, v === '1' ? '1' : '2');
    node(c, x, sy, cw, sh, g.fill, s.s, 2.6 * u, { r: 1.2 * u, name: `Section ${i + 1}`, lines: 1, ...(v === '1' ? { stroke: { c: g.line, w: sw } } : {}) });
    const ph = Math.min(6 * u, (fy - sy - sh - 3 * u) / Math.max(1, s.p.length) - 1.4 * u);
    const pl: [number, number][][] = [];
    s.p.forEach((p, j) => {
      const py = sy + sh + 2.4 * u + j * (ph + 1.4 * u);
      pl.push([[x + 2 * u, sy + sh], [x + 2 * u, py + ph / 2], [x + 4 * u, py + ph / 2]]);
      node(c, x + 4 * u, py, cw - 4 * u, ph, tint(g.line, t.bg, t.dark ? 0.75 : 0.88), p, 2.3 * u, { r: 0.8 * u, name: `Page ${i + 1}.${j + 1}`, lines: 1, align: 'left', pad: 1.4 * u });
    });
    if (pl.length) segs(c, pl, mix(g.line, t.bg, 0.2), Math.max(2, 0.25 * u), 'Page links');
  });
  void withAlpha;
}
