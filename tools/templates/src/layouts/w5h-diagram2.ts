/**
 * W5-H diagrams II: timelines, roadmaps, SWOT, journey maps, Venn, fishbone, cycles, 2×2 matrices, funnels,
 * pyramids, business model canvas, staircases. Editable shapes, lines and text only (no flattened art).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Pt } from './w5h-kit.ts';
import { th, T, box, arrow, segs, poly, node, sp, lab, on, tint, mix, vmid, withAlpha, pp, ellPts, r2, hr, vr, outline } from './w5h-kit.ts';
import { dBg, dHead, dFoot, gfill } from './w5h-dkit.ts';

const words = (s?: string) => sp(s, ';').filter(Boolean);

/* ---------------- horizontal timeline ---------------- */
export function h5Timeline(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.7);
  const fy = dFoot(c, k, t, M);
  const ms = (k.items ?? []).map((s) => sp(s));
  const n = ms.length, ly = (hb + fy) / 2 + 1 * u;
  const x0 = M + 2 * u, x1 = c.W - M - 2 * u, step = (x1 - x0) / n;
  box(c, M, ly - 0.5 * u, c.W - 2 * M, 1 * u, mix(t.fill, t.bg, 0.15), 'Timeline bar', 0.5 * u);
  const cw = step * 0.92, ch = Math.min((ly - hb) - 6 * u, 22 * u);
  ms.forEach(([d, h, s], i) => {
    const cx = x0 + step * (i + 0.5), up = i % 2 === 0;
    const g = gfill(c, t, i, v);
    vr(c, cx, up ? ly - 4.5 * u : ly + 1.6 * u, 2.9 * u, mix(t.ink, t.bg, 0.55), Math.max(2, 0.25 * u), 'Stem');
    c.circle(cx, ly, 1.8 * u, t.bg, 'Milestone ring', { stroke: { c: g.line, w: Math.max(3, 0.6 * u) } });
    c.circle(cx, ly, 0.9 * u, g.line, 'Milestone dot');
    const cy = up ? ly - 4.5 * u - ch : ly + 4.5 * u;
    if (v !== '1') box(c, cx - cw / 2, cy, cw, ch, v === '2' ? t.surf : tint(g.line, t.bg, 0.86), `Milestone ${i + 1} card`, 1.4 * u, { shadow: { c: withAlpha('#0f172a', 0.1), x: 0, y: 0.4 * u, blur: 1.4 * u }, ...(v === '2' ? { stroke: { c: g.line, w: Math.max(2, 0.3 * u) } } : {}) });
    const cardBg = v === '1' ? t.bg : v === '2' ? t.surf : tint(g.line, t.bg, 0.86);
    const ink = on(c, cardBg), acc = contrastOk(c, g.line, cardBg) ? g.line : ink;
    const pad = 1.6 * u;
    const st = c.fitStack((kk) => [
      T(c, d, cx - cw / 2 + pad, 0, cw - 2 * pad, 2.4 * u * kk, acc, { name: `Milestone ${i + 1} date`, face: t.lf, lines: 1, align: 'center' }),
      T(c, h, cx - cw / 2 + pad, 0, cw - 2 * pad, 2.9 * u * kk, ink, { name: `Milestone ${i + 1} title`, face: t.hf, lines: 2, align: 'center' }),
      s ? T(c, s, cx - cw / 2 + pad, 0, cw - 2 * pad, 2.3 * u * kk, ink, { name: `Milestone ${i + 1} detail`, face: t.bf, lines: 3, align: 'center' }) : null,
    ], { y0: cy + pad, y1: cy + ch - pad, gap: (kk) => [0.8 * u * kk, 0.8 * u * kk], anchor: 'middle' });
    void st;
  });
}
const contrastOk = (c: Ctx, a: string, b: string) => on(c, b) !== a && mixC(a, b) >= 4.6;
function mixC(a: string, b: string) {
  const l = (h: string) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0]! + 0.7152 * v[1]! + 0.0722 * v[2]!; };
  const A = l(a), B = l(b);
  return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05);
}

/* ---------------- roadmap / gantt ---------------- */
export function h5Roadmap(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  const cols = sp(lab(k, 'cols', 'Q1|Q2|Q3|Q4'));
  const rows = (k.items ?? []).map((s) => { const [n, a, b, l] = sp(s); return { n: n!, a: Number(a), b: Number(b), l: l ?? '' }; });
  const lw = 24 * u, x0 = M + lw, cw = (c.W - M - x0) / cols.length;
  const y0 = hb + 2.5 * u, hh = 6 * u, rh = Math.min(11 * u, (fy - y0 - hh) / rows.length);
  cols.forEach((s, i) => {
    box(c, x0 + i * cw + 0.3 * u, y0, cw - 0.6 * u, hh, i % 2 ? mix(t.fill, t.bg, 0.2) : t.fill, `Column ${i + 1} header`, 1 * u);
    vmid(T(c, s, x0 + i * cw, 0, cw, 2.6 * u, i % 2 ? on(c, mix(t.fill, t.bg, 0.2)) : t.onFill, { name: `Column ${i + 1}`, face: t.lf, lines: 1, align: 'center' }), y0 + hh / 2);
    if (i) vr(c, x0 + i * cw, y0 + hh + 1 * u, rows.length * rh, t.line, Math.max(2, 0.12 * u), 'Grid line');
  });
  rows.forEach((r, i) => {
    const y = y0 + hh + 1 * u + i * rh;
    if (i % 2 === 0) box(c, M, y, c.W - 2 * M, rh, tint(t.ink, t.bg, t.dark ? 0.92 : 0.96), 'Row band', 0.8 * u);
    vmid(T(c, r.n, M + 1.4 * u, 0, lw - 2.8 * u, 2.6 * u, t.ink, { name: `Workstream ${i + 1}`, face: t.hf, lines: 2 }), y + rh / 2);
    const g = gfill(c, t, i, v);
    const bx = x0 + r.a * cw + 0.6 * u, bw = (r.b - r.a) * cw - 1.2 * u, bh = rh * 0.6;
    node(c, bx, y + (rh - bh) / 2, bw, bh, g.fill, r.l, 2.4 * u, { shape: 'pill', name: `Bar ${i + 1}`, lines: 1, align: 'left', pad: 1.6 * u, ...(v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.35 * u) } } : {}) });
  });
  const today = Number(lab(k, 'today', ''));
  if (today) {
    const x = x0 + today * cw;
    vr(c, x, y0 + hh + 0.4 * u, rows.length * rh + 1 * u, t.acc, Math.max(3, 0.3 * u), 'Today marker');
  }
}

/* ---------------- SWOT ---------------- */
export function h5Swot(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const side = lab(k, 'side') === '1';
  const hb = side ? M : dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  const q = (k.items ?? []).map((s) => sp(s));
  const gx = side ? M + c.W * 0.27 : M, gy = side ? M : hb + 2.5 * u;
  if (side) dHead(c, k, t, M, M + 6 * u, c.W * 0.24, 'left', { size: 5, max: 40 });
  const gw = c.W - M - gx, gh = fy - gy, gap = 1.4 * u, qw = (gw - gap) / 2, qh = (gh - gap) / 2;
  const L = ['S', 'W', 'O', 'T'];
  q.slice(0, 4).forEach(([h, pts], i) => {
    const x = gx + (i % 2) * (qw + gap), y = gy + Math.floor(i / 2) * (qh + gap);
    const col = [c.pal.accent, mix(c.pal.accent, t.ink, 0.35), c.pal.accent2, mix(c.pal.accent2, t.ink, 0.3)][i]!;
    const fill = v === '2' ? col : v === '3' ? tint(col, t.bg, t.dark ? 0.6 : 0.8) : t.bg;
    box(c, x, y, qw, qh, fill, `${h} panel`, 1.6 * u, v === '1' ? { stroke: { c: col, w: Math.max(3, 0.4 * u) } } : {});
    const ink = on(c, fill);
    const big = T(c, L[i], x + qw - 16 * u, y + 0.5 * u, 14 * u, 14 * u, v === '1' ? col : ink, { name: `${L[i]} letter`, face: t.hf, lines: 1, align: 'right' });
    big.opacity = v === '1' ? 0.3 : 0.2;
    c.overlapOk.add(big.id);
    const pad = 2.6 * u;
    T(c, h, x + pad, y + pad, qw - 18 * u, 3.4 * u, ink, { name: `${h} title`, face: t.hf, lines: 1 });
    const items = words(pts);
    const ty = y + pad + 6 * u, avail = y + qh - pad - ty;
    const lh = Math.min(4.6 * u, avail / Math.max(1, items.length));
    items.forEach((s, j) => {
      c.circle(x + pad + 0.6 * u, ty + j * lh + 1.5 * u, 0.5 * u, ink, 'Bullet');
      T(c, s, x + pad + 2.2 * u, ty + j * lh, qw - 2 * pad - 2.2 * u, 2.5 * u, ink, { name: `${h} point ${j + 1}`, lines: 1 });
    });
  });
  if (v === '1') { const cx = gx + gw / 2, cy = gy + gh / 2; c.circle(cx, cy, 6 * u, t.fill, 'Centre badge'); vmid(T(c, lab(k, 'badge', 'SWOT'), cx - 5.4 * u, 0, 10.8 * u, 2.6 * u, t.onFill, { name: 'Badge text', face: t.lf, lines: 1, align: 'center' }), cy); }
}

/* ---------------- customer journey map ---------------- */
export function h5Journey(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 5 * u, v = lab(k, 'v', '2');
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.2 });
  const fy = dFoot(c, k, t, M);
  const st = (k.items ?? []).map((s) => { const [n, d, th_, f, o] = sp(s); return { n: n!, d: d!, t: th_!, f: Number(f), o: o! }; });
  const rl = sp(lab(k, 'rows', 'Doing|Thinking|Feeling|Ideas'));
  const lw = 19 * u, x0 = M + lw, cw = (c.W - M - x0) / st.length;
  const y0 = hb + 2 * u, sh = 6.4 * u;
  // stage chevrons
  st.forEach((s, i) => {
    const x = x0 + i * cw, g = gfill(c, t, i, '2');
    const tip = 2.4 * u;
    const d = `M0 0H${r2(cw - tip)}L${r2(cw)} ${r2(sh / 2)}L${r2(cw - tip)} ${r2(sh)}H0L${i ? r2(tip) : 0} ${r2(sh / 2)}Z`;
    c.path(x, y0, cw + (i < st.length - 1 ? 0.2 * u : 0), sh, d, g.fill, `Stage ${i + 1}`);
    vmid(T(c, s.n, x + tip + 0.6 * u, 0, cw - 2 * tip - 1.2 * u, 2.6 * u, g.ink, { name: `Stage ${i + 1} name`, face: t.hf, lines: 1, align: 'center' }), y0 + sh / 2);
  });
  const ry = y0 + sh + 1.4 * u, rows = fy - ry;
  const hs = [0.25, 0.22, 0.27, 0.26].map((f) => f * rows);
  let y = ry;
  rl.forEach((name, r) => {
    const h = hs[r]!;
    box(c, M, y, c.W - 2 * M, h - 0.8 * u, r % 2 ? t.bg : tint(t.ink, t.bg, t.dark ? 0.92 : 0.955), 'Row band', 1 * u);
    vmid(T(c, name, M + 1.2 * u, 0, lw - 2.4 * u, 2.5 * u, t.acc, { name: `Row ${r + 1} label`, face: t.lf, lines: 2 }), y + (h - 0.8 * u) / 2);
    if (r === 2) {
      // emotion curve
      const pts: Pt[] = st.map((s, i) => [x0 + i * cw + cw / 2, y + 1.6 * u + (h - 4.4 * u) * (1 - (s.f - 1) / 4)]);
      poly(c, pts, t.fill, Math.max(3, 0.5 * u), 'Emotion curve');
      pts.forEach((p, i) => {
        const f = st[i]!.f, col = f >= 4 ? c.pal.accent : f <= 2 ? mix(t.ink, t.bg, 0.3) : c.pal.accent2;
        c.circle(p[0], p[1], 1.5 * u, col, 'Feeling dot', { stroke: { c: t.bg, w: Math.max(2, 0.3 * u) } });
        face(c, p[0], p[1], 1.5 * u, f, on(c, col));
      });
    } else {
      st.forEach((s, i) => {
        const txt = r === 0 ? s.d : r === 1 ? s.t : s.o;
        const x = x0 + i * cw + 1 * u;
        if (r === 3 && v !== '1') box(c, x, y + 1 * u, cw - 2 * u, h - 2.8 * u, tint(c.pal.accent2, t.bg, t.dark ? 0.6 : 0.7), 'Opportunity note', 0.6 * u, { rot: i % 2 ? 0.8 : -0.8 });
        const bgc = r === 3 && v !== '1' ? tint(c.pal.accent2, t.bg, t.dark ? 0.6 : 0.7) : r % 2 ? t.bg : tint(t.ink, t.bg, t.dark ? 0.92 : 0.955);
        const tt = T(c, r === 1 ? `“${txt}”` : txt, x + 0.8 * u, 0, cw - 3.6 * u, 2.4 * u, on(c, bgc), { name: `${name} ${i + 1}`, lines: 4, maxH: h - 4 * u, italic: r === 1, ...(r === 3 ? { face: { ...t.bf, weight: 700 } } : {}) });
        vmid(tt, y + (h - 0.8 * u) / 2);
      });
    }
    y += h;
  });
}
function face(c: Ctx, cx: number, cy: number, r: number, f: number, col: string) {
  const e = r * 0.32, ey = cy - r * 0.22;
  c.circle(cx - e, ey, r * 0.11, col, 'Eye'); c.circle(cx + e, ey, r * 0.11, col, 'Eye');
  const my = cy + r * 0.3, mw = r * 0.5, bend = (f - 3) * r * 0.12;
  const d = `M0 ${r2(Math.max(0, -bend))}Q${r2(mw)} ${r2(Math.max(0, -bend) + bend * 2)} ${r2(mw * 2)} ${r2(Math.max(0, -bend))}`;
  c.path(cx - mw, my - Math.abs(bend), mw * 2, Math.max(1, Math.abs(bend) * 2), d, { t: 'none' }, 'Mouth', { stroke: { c: col, w: Math.max(2, r * 0.1), cap: 'round' } });
}

/* ---------------- Venn ---------------- */
export function h5Venn(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u;
  dBg(c, k, t);
  dHead(c, k, t, M, M + 4 * u, c.W * 0.3, 'left', { size: 5, max: 36 });
  const fy = dFoot(c, k, t, M);
  const it = (k.items ?? []).map((s) => sp(s));
  const n = Math.min(3, it.length);
  const cx = c.W * 0.64, cy = (M + fy) / 2 + 1 * u, R = Math.min((fy - M) * 0.3, c.W * 0.15);
  const off = n === 3 ? R * 0.62 : R * 0.6;
  const C: Pt[] = n === 3 ? [[cx, cy - off * 0.75], [cx - off, cy + off * 0.55], [cx + off, cy + off * 0.55]] : [[cx - off, cy], [cx + off, cy]];
  const cols = [c.pal.accent, c.pal.accent2, mix(c.pal.accent, t.ink, 0.4)];
  C.forEach((p, i) => c.circle(p[0], p[1], R, withAlpha(cols[i]!, t.dark ? 0.3 : 0.42), `Circle ${i + 1}`, { ...(t.dark ? {} : { blend: 'multiply' as const }), stroke: { c: cols[i]!, w: Math.max(3, 0.4 * u) } }));
  const lw = R * 0.95;
  C.forEach((p, i) => {
    const [h, d] = it[i]!;
    const dirx = n === 3 ? (i === 0 ? 0 : i === 1 ? -1 : 1) : i ? 1 : -1, diry = n === 3 ? (i === 0 ? -1 : 0.55) : 0;
    const tx = p[0] + dirx * R * 0.42, ty = p[1] + diry * R * 0.42;
    const bg = t.dark ? mix(cols[i]!, t.bg, 0.55) : mix(cols[i]!, t.bg, 0.58);
    const ink = t.dark ? t.ink : on(c, bg);
    const a = T(c, h, tx - lw / 2, 0, lw, 3 * u, ink, { name: `Circle ${i + 1} title`, face: t.hf, lines: 2, align: 'center' });
    const b = d ? T(c, d, tx - lw / 2, 0, lw, 2.3 * u, ink, { name: `Circle ${i + 1} detail`, lines: 3, align: 'center' }) : null;
    const tot = a.h + (b ? b.h + 0.6 * u : 0);
    a.y = r2(ty - tot / 2); if (b) b.y = r2(a.y + a.h + 0.6 * u);
  });
  const centre = lab(k, 'centre');
  if (centre) {
    const pcx = n === 3 ? cx : cx, pcy = n === 3 ? cy + off * 0.12 : cy;
    const w = R * 0.95;
    node(c, pcx - w / 2, pcy - 3.8 * u, w, 7.6 * u, t.ink, centre, 2.5 * u, { shape: 'pill', name: 'Sweet spot', lines: 2, color: t.bg });
  }
}

/* ---------------- fishbone (cause and effect) ---------------- */
export function h5Fishbone(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4.4 });
  const fy = dFoot(c, k, t, M);
  const cats = (k.items ?? []).map((s) => { const [h, cs] = sp(s); return { h: h!, cs: words(cs) }; });
  const sy = (hb + fy) / 2 + 1 * u, headW = 26 * u, headH = 13 * u;
  const sx0 = M + 2 * u, sx1 = c.W - M - headW;
  const sw = Math.max(4, 0.6 * u), lc = mix(t.ink, t.bg, 0.25);
  arrow(c, sx0, sy, sx1 - 0.4 * u, sy, lc, sw, { name: 'Spine' });
  node(c, sx1, sy - headH / 2, headW, headH, t.fill, lab(k, 'effect', 'Problem'), 3 * u, { shape: v === '1' ? 'rect' : 'hex', r: 1.4 * u, name: 'Effect', lines: 3, face: t.hf, shadow: true });
  const per = Math.ceil(cats.length / 2), span = (sx1 - sx0 - 6 * u) / per;
  const bh = Math.min(sy - hb - 9 * u, fy - sy - 9 * u);
  cats.forEach((ct, i) => {
    const top = i % 2 === 0, j = Math.floor(i / 2);
    const ex = sx0 + 6 * u + span * (j + 0.85), ey = sy;
    const bx = ex - bh * 0.55, by = top ? sy - bh : sy + bh;
    segs(c, [[[bx, by], [ex, ey]]], lc, Math.max(3, 0.4 * u), 'Bone');
    const g = gfill(c, t, i, v === '1' ? '1' : '2');
    const lw2 = Math.min(span * 0.9, 22 * u), lh = 5.6 * u;
    node(c, bx - lw2 / 2, top ? by - lh - 0.6 * u : by + 0.6 * u, lw2, lh, g.fill, ct.h, 2.6 * u, { r: 1 * u, name: `Category ${i + 1}`, lines: 1, ...(v === '1' ? { stroke: { c: g.line, w: Math.max(2, 0.3 * u) } } : {}) });
    ct.cs.slice(0, 3).forEach((s, m) => {
      const f = (m + 1) / 4, px = bx + (ex - bx) * f, py = by + (ey - by) * f;
      hr(c, px - span * 0.42, py, span * 0.42, mix(lc, t.bg, 0.35), Math.max(2, 0.22 * u), 'Cause line');
      T(c, s, px - span * 0.44, py - (top ? 3.2 * u : -0.6 * u), span * 0.42, 2.3 * u, t.ink, { name: `Cause ${i + 1}.${m + 1}`, lines: 1, align: 'right' });
    });
  });
}

/* ---------------- cycle ---------------- */
export function h5Cycle(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  dHead(c, k, t, M, M + 4 * u, c.W * 0.3, 'left', { size: 5, max: 34 });
  const fy = dFoot(c, k, t, M);
  const st = (k.items ?? []).map((s) => sp(s));
  const n = st.length;
  const cx = c.W * 0.62, cy = (M + fy) / 2 + 1 * u, R = Math.min((fy - M) * 0.33, c.W * 0.17, c.W - M - 26 * u - 6.6 * u - cx);
  // ring of arc segments with arrowheads
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n + 0.32, a1 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n - 0.32;
    const pts = ellPts(cx, cy, R, R, 0, 18, a0, a1) as Pt[];
    const g = gfill(c, t, i, '2');
    poly(c, pts, mix(g.line, t.bg, 0.2), Math.max(4, 0.7 * u), 'Cycle arc');
    const e = pts[pts.length - 1]!, p = pts[pts.length - 2]!;
    const ang = Math.atan2(e[1] - p[1], e[0] - p[0]), s = 2 * u;
    c.path(e[0] - s, e[1] - s, 2 * s, 2 * s, pp([[s + Math.cos(ang) * s, s + Math.sin(ang) * s], [s + Math.cos(ang + 2.4) * s, s + Math.sin(ang + 2.4) * s], [s + Math.cos(ang - 2.4) * s, s + Math.sin(ang - 2.4) * s]]), mix(g.line, t.bg, 0.2), 'Arrow head');
  }
  const centre = lab(k, 'centre');
  if (centre) node(c, cx - R * 0.55, cy - R * 0.32, R * 1.1, R * 0.64, 'none', centre, 3.2 * u, { name: 'Cycle name', lines: 3, face: t.hf, color: t.ink });
  const nr = 5 * u;
  st.forEach(([h, d], i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const px = cx + R * Math.cos(a), py = cy + R * Math.sin(a);
    const g = gfill(c, t, i, v);
    c.circle(px, py, nr, g.fill, `Step ${i + 1} badge`, v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.5 * u) } } : { shadow: { c: withAlpha('#0f172a', 0.15), x: 0, y: 0.4 * u, blur: 1.2 * u } });
    vmid(T(c, String(i + 1).padStart(2, '0'), px - nr, 0, nr * 2, 3.2 * u, g.ink, { name: `Step ${i + 1} number`, face: t.hf, lines: 1, align: 'center' }), py);
    const right = Math.cos(a) > 0.25, left = Math.cos(a) < -0.25;
    const lw = 26 * u;
    const lx = right ? px + nr + 1.6 * u : left ? px - nr - 1.6 * u - lw : px - lw / 2;
    const align = right ? 'left' : left ? 'right' : 'center';
    const a1 = T(c, h, lx, 0, lw, 2.8 * u, t.ink, { name: `Step ${i + 1} title`, face: t.hf, lines: 1, align });
    const b1 = d ? T(c, d, lx, 0, lw, 2.3 * u, t.mut, { name: `Step ${i + 1} detail`, lines: 2, align }) : null;
    const tot = a1.h + (b1 ? b1.h + 0.4 * u : 0);
    const top = !right && !left ? (Math.sin(a) < 0 ? py - nr - 1.2 * u - tot : py + nr + 1.2 * u) : py - tot / 2;
    a1.y = r2(top); if (b1) b1.y = r2(top + a1.h + 0.4 * u);
  });
}

/* ---------------- 2×2 matrix ---------------- */
export function h5Matrix(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  dHead(c, k, t, M, M + 4 * u, c.W * 0.27, 'left', { size: 4.8, max: 40 });
  const fy = dFoot(c, k, t, M);
  const gx = M + c.W * 0.31, gy = M, gw = c.W - M - gx, gh = fy - gy - 5 * u;
  const q = sp(lab(k, 'quads', 'Quick wins|Big bets|Fill-ins|Money pits'));
  const ax = sp(lab(k, 'axes', 'Effort →|Impact →'));
  const qw = gw / 2, qh = gh / 2;
  q.forEach((s, i) => {
    const x = gx + (i % 2) * qw, y = gy + Math.floor(i / 2) * qh;
    const fill = i === 0 ? tint(c.pal.accent, t.bg, t.dark ? 0.7 : 0.82) : i === 3 ? tint(t.ink, t.bg, t.dark ? 0.86 : 0.93) : tint(c.pal.accent2, t.bg, t.dark ? 0.72 : 0.84);
    box(c, x, y, qw, qh, v === '1' ? t.bg : fill, `Quadrant ${i + 1}`, 0, v === '1' ? { stroke: { c: t.line, w: Math.max(2, 0.2 * u) } } : {});
    T(c, s, x + 2 * u, y + 1.6 * u, qw - 4 * u, 2.6 * u, on(c, v === '1' ? t.bg : fill), { name: `Quadrant ${i + 1} name`, face: t.lf, lines: 1 });
  });
  arrow(c, gx, gy + gh + 2 * u, gx + gw, gy + gh + 2 * u, t.ink, Math.max(3, 0.35 * u), { name: 'X axis' });
  T(c, ax[0], gx, gy + gh + 3 * u, gw, 2.4 * u, t.mut, { name: 'X axis label', face: t.lf, lines: 1, align: 'right' });
  arrow(c, gx - 2 * u, gy + gh, gx - 2 * u, gy, t.ink, Math.max(3, 0.35 * u), { name: 'Y axis' });
  const yl = T(c, ax[1], gx - 3.6 * u - 30 * u, 0, 30 * u, 2.4 * u, t.mut, { name: 'Y axis label', face: t.lf, lines: 1, align: 'right' });
  yl.y = gy;
  // sticky notes: items "x|y|text" in 0..1 (x = effort, y = impact)
  (k.items ?? []).forEach((s, i) => {
    const [xs, ys, txt] = sp(s);
    const nw = Math.min(qw * 0.42, 22 * u), nh = Math.min(qh * 0.34, 9 * u);
    const x = gx + Number(xs) * (gw - nw), y = gy + (1 - Number(ys)) * (gh - nh);
    const cols = ['#fef08a', '#bae6fd', '#fbcfe8', '#bbf7d0', '#fed7aa', '#e9d5ff'];
    const col = cols[i % cols.length]!;
    node(c, x, y, nw, nh, col, txt!, 2.4 * u, { r: 0.4 * u, name: `Sticky note ${i + 1}`, lines: 3, color: '#1f2937', shadow: true, face: lab(k, 'nf') ? t.nf : t.bf });
  });
}

/* ---------------- funnel ---------------- */
export function h5Funnel(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.8, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  const st = (k.items ?? []).map((s) => sp(s));
  const n = st.length, y0 = hb + 2.5 * u, gap = 0.8 * u, sh = (fy - y0 - gap * (n - 1)) / n;
  const fx = M, fw = c.W * 0.5, minW = fw * 0.28;
  st.forEach(([h, val, d], i) => {
    const w0 = fw - (fw - minW) * (i / n), w1 = fw - (fw - minW) * ((i + 1) / n);
    const y = y0 + i * (sh + gap), cx = fx + fw / 2;
    const g = gfill(c, t, i, v);
    const dd = `M0 0H${r2(w0)}L${r2(w0 - (w0 - w1) / 2)} ${r2(sh)}H${r2((w0 - w1) / 2)}Z`;
    c.path(cx - w0 / 2, y, w0, sh, dd, g.fill, `Stage ${i + 1}`, v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.4 * u) } } : {});
    vmid(T(c, h, cx - w1 / 2 + 1 * u, 0, w1 - 2 * u, 2.9 * u, g.ink, { name: `Stage ${i + 1} name`, face: t.hf, lines: 1, align: 'center' }), y + sh / 2);
    const lx = fx + fw + 4 * u;
    hr(c, cx + w0 / 2 - (w0 - w1) / 4 + 1 * u, y + sh / 2, lx - (cx + w0 / 2 - (w0 - w1) / 4) - 2 * u, mix(t.ink, t.bg, 0.6), Math.max(2, 0.2 * u), 'Leader line');
    const vt = T(c, val, lx, 0, 22 * u, 4.4 * u, t.acc, { name: `Stage ${i + 1} value`, face: t.nf, lines: 1 });
    vmid(vt, y + sh / 2);
    if (d) vmid(T(c, d, lx + 23 * u, 0, c.W - M - lx - 23 * u, 2.4 * u, t.mut, { name: `Stage ${i + 1} detail`, lines: 2 }), y + sh / 2);
  });
}

/* ---------------- pyramid ---------------- */
export function h5Pyramid(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  const hb = dHead(c, k, t, M, M, c.W * 0.8, 'left', { size: 4.6 });
  const fy = dFoot(c, k, t, M);
  const lv = (k.items ?? []).map((s) => sp(s));
  const n = lv.length, y0 = hb + 2 * u, H = fy - y0, gap = 0.7 * u, lh = (H - gap * (n - 1)) / n;
  const bw = Math.min(c.W * 0.46, H * 1.25), cx = M + bw / 2 + 2 * u;
  lv.forEach(([h, d], i) => {
    const yt = y0 + i * (lh + gap), yb = yt + lh;
    const wt = bw * (yt - y0) / H, wb = bw * (yb - y0) / H;
    const g = gfill(c, t, i, v);
    const dd = i === 0 ? `M${r2(wb / 2)} 0L${r2(wb)} ${r2(lh)}H0Z` : `M${r2((wb - wt) / 2)} 0H${r2((wb + wt) / 2)}L${r2(wb)} ${r2(lh)}H0Z`;
    c.path(cx - wb / 2, yt, wb, lh, dd, g.fill, `Level ${i + 1}`, v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.4 * u) } } : {});
    const tw = i === 0 ? wb * 0.74 : (wt + wb) / 2 * 0.8;
    vmid(T(c, h, cx - tw / 2, 0, tw, (i === 0 ? 2.3 : 2.7) * u, g.ink, { name: `Level ${i + 1} name`, face: t.hf, lines: 1, align: 'center' }), yt + lh * (i === 0 ? 0.74 : 0.5));
    const lx = M + bw + 8 * u;
    hr(c, cx + (wt + wb) / 4 + 1 * u, yt + lh / 2, lx - cx - (wt + wb) / 4 - 2.5 * u, mix(t.ink, t.bg, 0.6), Math.max(2, 0.2 * u), 'Leader line');
    c.circle(lx - 1.2 * u, yt + lh / 2, 0.6 * u, g.line, 'Leader dot');
    if (d) vmid(T(c, d, lx, 0, c.W - M - lx, 2.5 * u, t.ink, { name: `Level ${i + 1} detail`, lines: 2 }), yt + lh / 2);
  });
}

/* ---------------- business model canvas ---------------- */
export function h5Canvas(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 5 * u, v = lab(k, 'v', '1');
  const hb = dHead(c, k, t, M, M, c.W * 0.7, 'left', { size: 4 });
  const fy = dFoot(c, k, t, M);
  const it = (k.items ?? []).map((s) => sp(s));
  const x0 = M, y0 = hb + 2 * u, W = c.W - 2 * M, H = fy - y0, g = 0.8 * u;
  const cw = (W - 4 * g) / 5, th1 = (H - g) * 0.68, th2 = H - g - th1;
  // [x col, y, w cols, h] cells: KP, KA, KR, VP, CR, CH, CS, Cost, Revenue
  const cells: [number, number, number, number][] = [
    [0, 0, 1, th1], [1, 0, 1, (th1 - g) / 2], [1, (th1 + g) / 2, 1, (th1 - g) / 2], [2, 0, 1, th1], [3, 0, 1, (th1 - g) / 2], [3, (th1 + g) / 2, 1, (th1 - g) / 2], [4, 0, 1, th1],
    [0, th1 + g, 2.5, th2], [2.5, th1 + g, 2.5, th2],
  ];
  const icons = ['lucide:handshake', 'lucide:list-checks', 'lucide:package', 'lucide:gift', 'lucide:heart', 'lucide:truck', 'lucide:users', 'lucide:receipt', 'lucide:coins'];
  cells.forEach(([cx, cy, cwn, ch], i) => {
    const [h, body] = it[i] ?? ['', ''];
    const x = x0 + cx * (cw + g) - (cx === 2.5 ? g / 2 : 0), y = y0 + cy, w = cwn * cw + (cwn - 1) * g + (cwn === 2.5 ? g / 2 : 0);
    const hi = i === 3;
    const fill = v === '2' ? (hi ? t.fill : tint(c.pal.accent2, t.bg, t.dark ? 0.75 : 0.86)) : hi ? tint(c.pal.accent, t.bg, t.dark ? 0.7 : 0.84) : t.bg;
    box(c, x, y, w, ch, fill, `${h} box`, 0.8 * u, { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } });
    const ink = on(c, fill);
    c.icon(icons[i]!, x + w - 4.6 * u, y + 1.4 * u, 3 * u, mix(ink, fill, 0.35), `${h} icon`);
    const ht = T(c, h, x + 1.4 * u, y + 1.4 * u, w - 7.4 * u, 2.4 * u, ink, { name: `${h} title`, face: t.lf, lines: 2 });
    const pts = words(body);
    let yy = Math.max(y + 6.4 * u, ht.y + ht.h + 1.4 * u);
    pts.forEach((s, j) => {
      const tt = T(c, s, x + 1.4 * u, yy, w - 2.8 * u, 2.3 * u, ink, { name: `${h} note ${j + 1}`, lines: 2, maxH: y + ch - yy - 1 * u });
      yy += tt.h + 0.9 * u;
    });
  });
}

/* ---------------- staircase ---------------- */
export function h5Stairs(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, v = lab(k, 'v', '2');
  dBg(c, k, t);
  dHead(c, k, t, M, M, c.W * 0.45, 'left', { size: 5 });
  const fy = dFoot(c, k, t, M);
  const st = (k.items ?? []).map((s) => sp(s));
  const n = st.length, x0 = M, x1 = c.W - M, sw = (x1 - x0) / n;
  const top = M + 20 * u, H = fy - top, base = Math.max(H * 0.38, 24 * u);
  st.forEach(([h, d], i) => {
    const x = x0 + i * sw, y = fy - (base + (H - base) * (n > 1 ? i / (n - 1) : 1));
    const g = gfill(c, t, i, v);
    box(c, x + 0.3 * u, y, sw - 0.6 * u, fy - y, g.fill, `Step ${i + 1}`, 0, v === '1' ? { stroke: { c: g.line, w: Math.max(3, 0.4 * u) } } : {});
    box(c, x + 0.3 * u, y, sw - 0.6 * u, 1.2 * u, mix(g.line, '#000000', 0.15), `Step ${i + 1} edge`);
    const pad = 1.8 * u;
    T(c, String(i + 1).padStart(2, '0'), x + pad, y + 2.2 * u, sw - 2 * pad, 5 * u, mix(g.ink, g.fill, 0.25), { name: `Step ${i + 1} number`, face: t.nf, lines: 1 });
    const a = T(c, h, x + pad, y + 8.4 * u, sw - 2 * pad, 2.8 * u, g.ink, { name: `Step ${i + 1} title`, face: t.hf, lines: 2 });
    if (d) T(c, d, x + pad, a.y + a.h + 0.8 * u, sw - 2 * pad, 2.3 * u, g.ink, { name: `Step ${i + 1} detail`, lines: 4, maxH: fy - a.y - a.h - 2 * u });
  });
  void outline;
}
