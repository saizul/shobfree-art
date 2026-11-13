/**
 * W6-K worksheets (A4): handwriting tracing, number lines, place value with base-ten blocks, 2D shape properties,
 * Frayer vocabulary cards, life cycles, counting coins, shape patterns, word sorting, tally + bar graph, grid map skills.
 * Copy: head (title), kicker (subject · grade), sub (instructions), brand (school / footer), items / labels per layout.
 * All drawings (cycles, coins, blocks, map) are original geometry.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sk, L, list, pairs, tx, hair, vhair, NONE, on, push, ak, withAlpha, mix, end, rules, field, sect, tag, outline, ring, n1, dashD,
  boxesD, gridD, rr, circ, poly, star, heartD, arrowD, type St,
} from './w6k-kit.ts';

/** Worksheet chrome: header band style by labels.hs (band | tab | frame), title, Name/Date/Class fields, instructions. Returns content top. */
function wsHead(c: Ctx, s: St, k: Copy, M: number): number {
  const u = c.u, W = c.W, H = c.H, t = s.t, w = W - 2 * M;
  const hs = L(k, 'hs', 'band');
  let y = M;
  if (hs === 'band') {
    c.rect(0, 0, W, 4 * u, t.accent, 'Top band');
    c.rect(0, 4 * u, W, 1 * u, t.accent2, 'Top band 2');
    y = M + 2 * u;
  } else if (hs === 'frame') {
    outline(c, 3 * u, 3 * u, W - 6 * u, H - 6 * u, t.accent, 0.4 * u, 'Page frame', 2.4 * u);
    y = M + 1 * u;
  } else {
    c.rect(M, 0, 26 * u, 6.6 * u, t.accent, 'Subject tab', { radius: 1.2 * u });
    c.rect(M, 0, 26 * u, 2 * u, t.accent, 'Subject tab top');
    y = M + 1.4 * u;
  }
  const kick = hs === 'tab'
    ? tx(c, k.kicker ?? '', { x: M + 1.6 * u, y: 1.8 * u, w: 23 * u, size: 1.4, face: s.y.l, color: on(t.accent, '#ffffff'), name: 'Subject', lines: 1 })
    : tag(c, s, k.kicker ?? '', M, y, t.accent, { size: 1.4 })[1];
  void kick;
  const ty0 = hs === 'tab' ? y : y + 4.8 * u;
  const ti = tx(c, k.head ?? '', { x: M, y: ty0, w: w * 0.7, size: 4.6, face: s.y.h, color: t.ink, name: 'Worksheet title', lines: 2 });
  // icon badge right
  const ic = L(k, 'icon');
  if (ic) {
    const D = 9 * u;
    c.circle(M + w - D / 2, ty0 + D / 2 - 1 * u, D / 2, withAlpha(t.accent, 0.16), 'Icon badge');
    c.icon(ic, M + w - D / 2 - 2.6 * u, ty0 + D / 2 - 3.6 * u, 5.2 * u, push(t.accent, t.bg, 3), 'Subject icon');
  }
  let fy = ti.y + ti.h + 2.6 * u;
  const fw = (w - 2 * 3 * u) / 3;
  ['Name', 'Date', 'Class'].forEach((f, i) => field(c, s, f, M + i * (fw + 3 * u), fy, fw));
  fy += 5 * u;
  if (k.sub) {
    const box = c.rect(M, fy, w, 10, withAlpha(t.accent, 0.1), 'Instructions box', { radius: 1.2 * u });
    c.rect(M, fy, 0.8 * u, 10, t.accent, 'Instructions edge');
    const it = tx(c, k.sub, { x: M + 3 * u, y: fy + 1.6 * u, w: w - 5 * u, size: 1.6, face: s.y.b, color: t.ink, name: 'Instructions', lines: 3 });
    box.h = Math.round(it.h + 3.2 * u);
    c.page.objects.find((o) => o.name === 'Instructions edge')!.h = box.h;
    fy += box.h + 3 * u;
  }
  return fy;
}
function wsFoot(c: Ctx, s: St, k: Copy, M: number) {
  const u = c.u, t = s.t, w = c.W - 2 * M, y = c.H - M + 0.6 * u;
  hair(c, M, y - 0.8 * u, w, t.line, 'Footer rule', 0.1);
  tx(c, k.brand ?? '', { x: M, y, w: w * 0.6, size: 1.3, face: s.y.b, color: t.muted, name: 'Footer', lines: 1 });
  tx(c, `Score: ____ / ${L(k, 'score', '10')}`, { x: M + w * 0.6, y, w: w * 0.4, size: 1.3, face: s.y.l, color: t.muted, name: 'Score', align: 'right', lines: 1 });
}
/** Regular polygon path (n sides) in a D box. */
const ngon = (D: number, n: number, rot = -Math.PI / 2) => poly(Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2; return [D / 2 + Math.cos(a) * D / 2, D / 2 + Math.sin(a) * D / 2] as [number, number]; }));
/** Outline version of a filled path made with even thickness (approximate: same shape inset, reversed). */
function shapeD(kind: string, D: number): string {
  switch (kind) {
    case 'circle': return circ(D / 2, D / 2, D / 2);
    case 'square': return rr(D * 0.08, D * 0.08, D * 0.84, D * 0.84, 0);
    case 'rectangle': return rr(0, D * 0.2, D, D * 0.6, 0);
    case 'triangle': return poly([[D / 2, D * 0.04], [D, D * 0.92], [0, D * 0.92]]);
    case 'star': return star(D, D, 5, 0.45);
    case 'heart': return heartD(D, D * 0.9);
    case 'diamond': return poly([[D / 2, 0], [D * 0.9, D / 2], [D / 2, D], [D * 0.1, D / 2]]);
    case 'pentagon': return ngon(D, 5);
    case 'hexagon': return ngon(D, 6, 0);
    case 'octagon': return ngon(D, 8, Math.PI / 8);
    case 'oval': return `M0 ${n1(D / 2)}A${n1(D / 2)} ${n1(D * 0.32)} 0 1 1 ${n1(D)} ${n1(D / 2)}A${n1(D / 2)} ${n1(D * 0.32)} 0 1 1 0 ${n1(D / 2)}Z`;
    default: return circ(D / 2, D / 2, D / 2);
  }
}

/* 1 — Handwriting tracing: four-line guides, model word, faint tracing copies, empty practice line. */
export function k6WsTrace(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const words = (k.items ?? []).slice(0, 6);
  const big = L(k, 'letter');
  if (big) {
    const D = 13 * u;
    c.rect(M + w - D, y - 1 * u, D, D, t.accent, 'Letter tile', { radius: 2 * u });
    const lt = tx(c, big, { x: M + w - D, y: 0, w: D, size: 8, face: s.y.h, color: on(t.accent, '#ffffff', 3), name: 'Focus letter', align: 'center', lines: 1 });
    lt.y = y - 1 * u + (D - lt.h) / 2;
    y += D + 2 * u;
  }
  const avail = H - M - 4 * u - y;
  const rowH = avail / Math.max(1, words.length * 2);
  const guide = (yy: number) => {
    const gh = rowH * 0.7, top = yy + rowH * 0.12;
    c.rect(M, top, w, Math.max(2, 0.12 * u), withAlpha(t.ink, 0.45), 'Top line');
    c.path(M, top + gh / 2, w, Math.max(2, 0.1 * u), dashD(w, Math.max(2, 0.1 * u), 1.2 * u, 0.8 * u), withAlpha(t.accent, 0.7), 'Mid line');
    c.rect(M, top + gh * 0.78, w, Math.max(3, 0.18 * u), withAlpha(t.ink, 0.65), 'Base line');
    c.rect(M, top + gh, w, Math.max(2, 0.1 * u), withAlpha(t.ink, 0.25), 'Bottom line');
    return { top, gh };
  };
  const face = { ...s.y.b, font: L(k, 'font', 'patrick-hand'), weight: 400, lineH: 1.0 };
  words.forEach((wd, i) => {
    const y1 = y + i * 2 * rowH;
    const g = guide(y1);
    const sz = (g.gh * 0.98) / u;
    const model = tx(c, wd, { x: M + 1 * u, y: 0, w: w * 0.3, size: sz, face, color: t.ink, name: 'Model word', lines: 1 });
    model.y = g.top + g.gh * 0.78 - model.h * 0.8;
    c.hug(model);
    let x = model.x + model.w + 4 * u;
    for (let j = 0; j < 6; j++) {
      const tr = tx(c, wd, { x, y: 0, w: w * 0.3, size: sz, face, color: t.ink, name: 'Trace word', lines: 1 });
      c.hug(tr);
      if (tr.x + tr.w > M + w) { c.drop(tr); break; }
      tr.y = model.y; tr.opacity = 0.28;
      x = tr.x + tr.w + 4 * u;
    }
    guide(y1 + rowH);
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 2 — Number lines: ticks and numbers, a worked hop example, write-in answers. */
export function k6WsNumberLine(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const y0 = wsHead(c, s, k, M);
  const probs = (k.items ?? []).map((p) => p.split('|'));
  const avail = H - M - 4 * u - y0, ph = avail / Math.max(1, probs.length);
  probs.forEach(([a0, b0, e0, q], i) => {
    const a = Number(a0), step = Number(b0), e = Number(e0);
    const y = y0 + i * ph;
    const D = 3.4 * u;
    c.circle(M + D / 2, y + D / 2, D / 2, t.accent, 'Question disc');
    const qn = tx(c, String(i + 1), { x: M, y: 0, w: D, size: 1.5, face: s.y.l, color: on(t.accent, '#ffffff'), name: 'Question number', align: 'center', lines: 1 });
    qn.y = y + (D - qn.h) / 2;
    tx(c, q ?? '', { x: M + D + 2 * u, y: y + 0.2 * u, w: w * 0.6, size: 2, face: s.y.h, color: t.ink, name: 'Question', lines: 1 });
    tx(c, 'Answer:', { x: M + w - 26 * u, y: y + 0.6 * u, w: 11 * u, size: 1.5, face: s.y.l, color: t.muted, name: 'Answer label', lines: 1 });
    c.rect(M + w - 14 * u, y + 3 * u, 14 * u, Math.max(2, 0.14 * u), withAlpha(t.ink, 0.5), 'Answer line');
    const ly = y + ph * 0.62, lx = M + 2 * u, lw = w - 4 * u;
    const n = Math.round((e - a) / step);
    c.rect(lx, ly, lw, Math.max(3, 0.22 * u), t.ink, 'Number line');
    c.path(lx - 1.6 * u, ly - 1.1 * u, 1.8 * u, 2.4 * u, poly([[1.8 * u, 0], [0, 1.2 * u], [1.8 * u, 2.4 * u]]), t.ink, 'Arrow left');
    c.path(lx + lw - 0.2 * u, ly - 1.1 * u, 1.8 * u, 2.4 * u, poly([[0, 0], [1.8 * u, 1.2 * u], [0, 2.4 * u]]), t.ink, 'Arrow right');
    let tk = '';
    for (let j = 0; j <= n; j++) tk += rr(1 * u + (j * (lw - 2 * u)) / n - 0.1 * u, 0, 0.2 * u, 2.4 * u, 0);
    c.path(lx, ly - 1 * u, lw, 2.4 * u, tk, t.ink, 'Ticks');
    const showEvery = n > 20 ? 2 : 1;
    for (let j = 0; j <= n; j += showEvery) {
      const x = lx + 1 * u + (j * (lw - 2 * u)) / n;
      tx(c, String(Math.round((a + j * step) * 100) / 100), { x: x - 3 * u, y: ly + 1.8 * u, w: 6 * u, size: 1.35, face: { ...s.y.b, weight: 500 }, color: t.ink, name: 'Tick number', align: 'center', lines: 1 });
    }
    if (i === 0) {
      // worked example hops
      const hops = Number(L(k, 'hops', '3')), from = Number(L(k, 'from', '0'));
      let d = '';
      const sw = (lw - 2 * u) / n;
      for (let h = 0; h < hops; h++) {
        const x0 = 1 * u + (from + h) * sw, x1 = x0 + sw, r = sw / 2;
        const pts: [number, number][] = [], inner: [number, number][] = [];
        for (let q2 = 0; q2 <= 16; q2++) { const an0 = Math.PI - (q2 / 16) * Math.PI; pts.push([x0 + r + Math.cos(an0) * r, 4 * u - Math.sin(an0) * r * 0.8]); inner.push([x0 + r + Math.cos(an0) * (r - 0.25 * u), 4 * u - Math.sin(an0) * (r - 0.25 * u) * 0.8]); }
        d += poly([...pts, ...inner.reverse()]);
        void x1;
      }
      c.path(lx, ly - 5 * u, lw, 5 * u, d, t.accent, 'Hops');
      tx(c, L(k, 'example', 'Example'), { x: M + w * 0.55, y: y + 0.6 * u, w: 14 * u, size: 1.3, face: s.y.l, color: ak(s), name: 'Example label', lines: 1 });
    }
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 3 — Place value: base-ten block pictures to count, H/T/O table to fill, expanded form lines. */
export function k6WsPlaceValue(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const nums = (k.items ?? ['243', '135', '312']).slice(0, 3).map(Number);
  y = sect(c, s, L(k, 's1', 'Count the blocks'), M, y, w) + 2.4 * u;
  const nRows = (list(k, 'table').length || 4) + 1;
  const bh = Math.min(19 * u, (H - M - 5 * u - y - nRows * 5.6 * u - 9 * u) / 3 - 3 * u);
  nums.forEach((nm, i) => {
    const h = Math.floor(nm / 100), te = Math.floor((nm % 100) / 10), o = nm % 10;
    const yy = y + i * (bh + 3 * u);
    c.rect(M, yy, w, bh, t.surface, 'Block card', { radius: 1.4 * u });
    tx(c, `${String.fromCharCode(97 + i)})`, { x: M + 2 * u, y: yy + 1.6 * u, w: 4 * u, size: 1.8, face: s.y.h, color: t.ink, name: 'Item letter', lines: 1 });
    const S = Math.min(15 * u, bh - 3 * u), cell = S / 10;
    let x = M + 7 * u;
    const by = yy + (bh - S) / 2;
    for (let j = 0; j < h; j++) { c.rect(x, by, S, S, withAlpha(t.accent, 0.25), 'Hundred flat'); c.path(x, by, S, S, gridD(S, S, 10, 10, Math.max(1.5, 0.08 * u)), t.accent, 'Hundred grid'); x += S + 1.6 * u; }
    x += 1.6 * u;
    for (let j = 0; j < te; j++) { c.rect(x, by, cell, S, withAlpha(t.accent2, 0.35), 'Ten rod'); c.path(x, by, cell, S, gridD(cell, S, 1, 10, Math.max(1.5, 0.08 * u)), mix(t.accent2, t.ink, 0.4), 'Ten rod grid'); x += cell + 0.8 * u; }
    x += 1.6 * u;
    for (let j = 0; j < o; j++) { const ox = x + (j % 3) * (cell + 0.6 * u), oy = by + S - cell - Math.floor(j / 3) * (cell + 0.6 * u); c.rect(ox, oy, cell, cell, withAlpha(t.ink, 0.15), 'One cube', { stroke: { c: t.ink, w: Math.max(1.5, 0.08 * u) } }); }
    const ax = M + w - 18 * u;
    tx(c, '=', { x: ax - 4 * u, y: yy + bh / 2 - 2 * u, w: 3 * u, size: 2.6, face: s.y.h, color: t.ink, name: 'Equals', lines: 1 });
    c.rect(ax, yy + bh / 2 - 3.4 * u, 15 * u, 7 * u, t.bg, 'Answer box', { radius: 1 * u, stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(2, 0.14 * u) } });
  });
  y += 3 * (bh + 3 * u) + 2 * u;
  y = sect(c, s, L(k, 's2', 'Fill the table'), M, y, w) + 2.4 * u;
  const rows = list(k, 'table').length ? list(k, 'table') : ['418', '506', '790', '362'];
  const cols = ['Number', 'Hundreds', 'Tens', 'Ones', 'Expanded form'];
  const cw = [0.16, 0.14, 0.14, 0.14, 0.42].map((x) => x * w);
  const rh = 5.6 * u;
  c.rect(M, y, w, rh, t.accent, 'Table header', { radius: 0.8 * u });
  let x = M;
  cols.forEach((h, i) => { tx(c, h, { x: x + 1.2 * u, y: y + (rh - 2 * u) / 2, w: cw[i]! - 2 * u, size: 1.4, face: s.y.l, color: on(t.accent, '#ffffff'), name: 'Column head', lines: 1 }); x += cw[i]!; });
  c.path(M, y + rh, w, rows.length * rh, gridD(w, rows.length * rh, 1, rows.length, Math.max(1.5, 0.08 * u)), withAlpha(t.ink, 0.3), 'Table rows');
  x = M;
  for (let i = 0; i < cols.length - 1; i++) { x += cw[i]!; vhair(c, x, y + rh, rows.length * rh, withAlpha(t.ink, 0.3), 'Table column', 0.08); }
  rows.forEach((r0, i) => tx(c, r0, { x: M + 1.4 * u, y: y + rh * (i + 1) + (rh - 2.4 * u) / 2, w: cw[0]! - 2 * u, size: 1.8, face: s.y.h, color: t.ink, name: 'Table number', lines: 1 }));
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 4 — 2D shapes: drawn shapes with name / sides / corners write-ins. */
export function k6WsShapes(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const y0 = wsHead(c, s, k, M);
  const shapes = (k.items ?? ['triangle', 'square', 'rectangle', 'pentagon', 'hexagon', 'circle']).slice(0, 8);
  const cols = 2, g = 3 * u, cw = (w - g) / cols;
  const rowsN = Math.ceil(shapes.length / cols);
  const ch = (H - M - 4 * u - y0 - (rowsN - 1) * g) / rowsN;
  const pal = [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5), mix(t.accent, '#ffffff', 0.3)];
  shapes.forEach((sh, i) => {
    const x = M + (i % cols) * (cw + g), y = y0 + Math.floor(i / cols) * (ch + g);
    c.rect(x, y, cw, ch, t.surface, 'Shape card', { radius: 2 * u });
    const D = Math.min(ch - 6 * u, cw * 0.4);
    c.path(x + 3 * u, y + (ch - D) / 2, D, D, shapeD(sh, D), pal[i % pal.length]!, 'Shape', { stroke: { c: t.ink, w: Math.max(3, 0.25 * u), join: 'round' } });
    const fx = x + D + 7 * u, fw = cw - D - 10 * u;
    const lines = ['Name', 'Sides', 'Corners'];
    lines.forEach((l, j) => field(c, s, l, fx, y + ch * 0.2 + j * (ch * 0.24), fw, { col: on(t.surface, t.muted) }));
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 5 — Frayer cards: word in a centre oval over four quadrants (definition, characteristics, examples, non-examples). */
export function k6WsFrayer(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const y0 = wsHead(c, s, k, M);
  const words = (k.items ?? []).slice(0, 2);
  const quads = list(k, 'quads').length ? list(k, 'quads') : ['Definition', 'Characteristics', 'Examples', 'Non-examples'];
  const g = 4 * u, ch = (H - M - 4 * u - y0 - g * (words.length - 1)) / Math.max(1, words.length);
  words.forEach((wd, i) => {
    const y = y0 + i * (ch + g);
    const qw = w / 2, qh = ch / 2;
    quads.forEach((q, j) => {
      const x = M + (j % 2) * qw, yy = y + Math.floor(j / 2) * qh;
      const f = j % 3 === 0 ? withAlpha(t.accent, 0.1) : withAlpha(t.accent2, 0.16);
      c.rect(x, yy, qw, qh, f, 'Quadrant', { stroke: { c: withAlpha(t.ink, 0.4), w: Math.max(2, 0.12 * u) } });
      const right = j % 2 === 1, bottom = j >= 2;
      tx(c, q, { x: x + 2.4 * u, y: bottom ? yy + qh - 4.6 * u : yy + 2 * u, w: qw - 4.8 * u, size: 1.6, face: s.y.l, color: push(t.accent, t.bg, 5.5), name: 'Quadrant label', align: right ? 'right' : 'left', lines: 1 });
      const ly0 = bottom ? yy + 3 * u : yy + 7 * u;
      const n = Math.max(1, Math.floor((qh - 11 * u) / (4 * u)));
      const lx = right ? x + qw * 0.2 : x + 2.4 * u;
      rules(c, lx, ly0 + 3 * u, qw * 0.78 - 2.4 * u, n, 4 * u, withAlpha(t.ink, 0.2));
    });
    const ow = w * 0.36, oh = ch * 0.26;
    c.ellipse(M + (w - ow) / 2, y + (ch - oh) / 2, ow, oh, t.bg, 'Word oval', { stroke: { c: t.ink, w: Math.max(3, 0.3 * u) } });
    const wt = tx(c, wd, { x: M + (w - ow) / 2 + 3 * u, y: 0, w: ow - 6 * u, size: 4, face: s.y.h, color: t.ink, name: 'Vocabulary word', align: 'center', lines: 1 });
    wt.y = y + (ch - wt.h) / 2;
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 6 — Life cycle: four stage circles round a ring with arrows, write-in labels, word bank, two questions. */
export function k6WsCycle(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const stages = (k.items ?? []).slice(0, 5);
  const bank = list(k, 'bank').length ? list(k, 'bank') : [...stages];
  // word bank
  const bx = M, bw = w;
  c.rect(bx, y, bw, 8.4 * u, t.surface, 'Word bank', { radius: 1.4 * u, stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(2, 0.12 * u) } });
  tx(c, L(k, 'banklabel', 'Word bank'), { x: bx + 2.4 * u, y: y + 3 * u, w: 16 * u, size: 1.5, face: s.y.l, color: on(t.surface, ak(s, t.surface)), name: 'Word bank label', lines: 1 });
  let cx0 = bx + 20 * u;
  [...bank].sort().forEach((b) => {
    const [r] = tag(c, s, b, cx0, y + 2 * u, t.bg, { size: 1.5, col: t.ink, stroke: withAlpha(t.ink, 0.4), face: s.y.b });
    cx0 = r.x + r.w + 1.6 * u;
  });
  y += 13 * u;
  const n = stages.length;
  const R = Math.min(w * 0.32, (H - y - 50 * u) / 2);
  const cx = W / 2, cy = y + R + 7 * u;
  const SD = R * 0.62;
  // ring arrows between stages
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + 0.42, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - 0.42;
    const pts: [number, number][] = [], inner: [number, number][] = [];
    for (let j = 0; j <= 20; j++) { const a = a0 + ((a1 - a0) * j) / 20; pts.push([R * 1.1 + Math.cos(a) * R, R * 1.1 + Math.sin(a) * R]); inner.push([R * 1.1 + Math.cos(a) * (R - 0.5 * u), R * 1.1 + Math.sin(a) * (R - 0.5 * u)]); }
    d += poly([...pts, ...inner.reverse()]);
    const hx = R * 1.1 + Math.cos(a1) * (R - 0.25 * u), hy = R * 1.1 + Math.sin(a1) * (R - 0.25 * u), ta = a1 + Math.PI / 2, hs = 2.2 * u;
    d += poly([[hx + Math.cos(ta) * hs, hy + Math.sin(ta) * hs], [hx + Math.cos(ta + 2.5) * hs, hy + Math.sin(ta + 2.5) * hs], [hx + Math.cos(ta - 2.5) * hs, hy + Math.sin(ta - 2.5) * hs]]);
  }
  c.path(cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2, d, t.accent, 'Cycle arrows');
  const ct = tx(c, L(k, 'centre', 'Life cycle'), { x: cx - R * 0.45, y: 0, w: R * 0.9, size: 2.8, face: s.y.i, color: t.ink, name: 'Cycle title', align: 'center', lines: 2 });
  ct.y = cy - ct.h / 2;
  const shown = Number(L(k, 'shown', '1'));
  stages.forEach((st0, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
    c.circle(sx, sy, SD / 2, t.surface, 'Stage circle', { stroke: { c: t.ink, w: Math.max(3, 0.25 * u) } });
    const num = tx(c, String(i + 1), { x: sx - SD / 2, y: sy - SD / 2 + 1 * u, w: SD, size: 2.2, face: s.y.h, color: ak(s, t.surface), name: 'Stage number', align: 'center', lines: 1 });
    void num;
    const ic = (k.icons ?? [])[i];
    if (ic) c.icon(ic, sx - SD * 0.18, sy - SD * 0.14, SD * 0.36, mix(t.accent, t.ink, 0.3), 'Stage icon');
    // label line under the circle
    const lw = SD * 1.15, ly = sy + SD / 2 + 1.8 * u;
    if (i < shown) tx(c, st0, { x: sx - lw / 2, y: ly - 0.4 * u, w: lw, size: 1.8, face: s.y.h, color: t.ink, name: 'Stage label', align: 'center', lines: 1 });
    c.rect(sx - lw / 2, ly + 3 * u, lw, Math.max(2, 0.14 * u), withAlpha(t.ink, 0.5), 'Stage line');
  });
  // questions
  let qy = cy + R + SD / 2 + 9 * u;
  pairs(list(k, 'qs').map((q) => `${q}|`)).slice(0, 2).forEach(([q], i) => {
    const qt = tx(c, `${i + 1}. ${q}`, { x: M, y: qy, w, size: 1.75, face: s.y.b, color: t.ink, name: 'Question', lines: 2 });
    const nlines = 2;
    rules(c, M, qt.y + qt.h + 4 * u, w, nlines, 4.4 * u, withAlpha(t.ink, 0.25));
    qy = qt.y + qt.h + 4 * u + nlines * 4.4 * u + 1 * u;
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 7 — Counting coins: rows of drawn coins with values, total write-in; price tags to pay. */
export function k6WsMoney(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const unit = L(k, 'unit', '¢');
  const rows = (k.items ?? []).map((r0) => r0.split(' ').map(Number)).slice(0, 5);
  const coinCol: Record<number, string> = { 1: '#c98a4b', 5: '#c7ccd3', 10: '#d9dde3', 25: '#c4c9cf', 50: '#e6c65a', 100: '#e6c65a' };
  const rh = 12 * u;
  rows.forEach((coins, i) => {
    const yy = y + i * (rh + 2.4 * u);
    c.rect(M, yy, w, rh, i % 2 ? t.surface : withAlpha(t.accent, 0.08), 'Coin row', { radius: 1.6 * u });
    tx(c, `${i + 1}`, { x: M + 2 * u, y: yy + (rh - 2.6 * u) / 2, w: 4 * u, size: 2.2, face: s.y.h, color: push(t.accent, t.bg, 5.5), name: 'Row number', lines: 1 });
    let x = M + 8 * u;
    coins.forEach((v) => {
      const D = v >= 50 ? 10 * u : v >= 25 ? 9 * u : v >= 10 ? 7 * u : v >= 5 ? 8 * u : 7.6 * u;
      const f = coinCol[v] ?? '#d0d4da';
      c.circle(x + D / 2, yy + rh / 2, D / 2, f, 'Coin', { stroke: { c: mix(f, '#000000', 0.35), w: Math.max(2, 0.18 * u) } });
      c.path(x + D * 0.12, yy + rh / 2 - D * 0.38, D * 0.76, D * 0.76, ring(D * 0.76, 0.12 * u), withAlpha(mix(f, '#000000', 0.4), 0.7), 'Coin rim');
      const vt = tx(c, `${v}${unit}`, { x, y: 0, w: D, size: Math.max(1.4, D / u * 0.22), face: s.y.h, color: '#1d1a14', name: 'Coin value', align: 'center', lines: 1 });
      vt.y = yy + (rh - vt.h) / 2;
      x += D + 1.8 * u;
    });
    const ax = M + w - 20 * u;
    tx(c, '=', { x: ax - 4 * u, y: yy + (rh - 3.4 * u) / 2, w: 3 * u, size: 2.6, face: s.y.h, color: t.ink, name: 'Equals', lines: 1 });
    c.rect(ax, yy + (rh - 8 * u) / 2, 17 * u, 8 * u, '#ffffff', 'Total box', { radius: 1 * u, stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(2, 0.14 * u) } });
    tx(c, unit, { x: ax + 12 * u, y: yy + (rh - 2.4 * u) / 2, w: 4 * u, size: 1.8, face: s.y.b, color: '#3a3a3a', name: 'Unit', lines: 1 });
  });
  y += rows.length * (rh + 2.4 * u) + 3 * u;
  y = sect(c, s, L(k, 's2', 'Shop sums'), M, y, w) + 2.4 * u;
  const tags = pairs(list(k, 'tags'));
  const tw = (w - 3 * 3 * u) / 4, th0 = Math.min(20 * u, H - M - 14 * u - y);
  tags.slice(0, 4).forEach(([item, price], i) => {
    const x = M + i * (tw + 3 * u);
    const tf = i % 2 ? t.accent2 : t.accent;
    c.path(x, y, tw, th0 * 0.55, poly([[0, th0 * 0.12], [tw * 0.12, 0], [tw, 0], [tw, th0 * 0.55], [tw * 0.12, th0 * 0.55], [0, th0 * 0.43]]), tf, 'Price tag');
    c.circle(x + tw * 0.08, y + th0 * 0.275, 0.9 * u, t.bg, 'Tag hole');
    const pt = tx(c, `${price}${unit}`, { x: x + tw * 0.18, y: 0, w: tw * 0.78, size: 3.4, face: s.y.h, color: on(tf, '#ffffff', 3), name: 'Price', align: 'center', lines: 1 });
    pt.y = y + (th0 * 0.55 - pt.h) / 2;
    const it = tx(c, item, { x, y: y + th0 * 0.55 + 1 * u, w: tw, size: 1.6, face: s.y.b, color: t.ink, name: 'Item', align: 'center', lines: 1 });
    const pp = tx(c, L(k, 'pay', 'Coins I need:'), { x, y: it.y + it.h + 0.6 * u, w: tw, size: 1.35, face: s.y.l, color: t.muted, name: 'Pay prompt', align: 'center', lines: 1 });
    c.rect(x + 2 * u, pp.y + pp.h + 3.4 * u, tw - 4 * u, Math.max(2, 0.12 * u), withAlpha(t.ink, 0.4), 'Write line');
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 8 — Patterns: rows of coloured shapes with empty boxes to continue the pattern. */
export function k6WsPattern(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const y0 = wsHead(c, s, k, M);
  const rows = (k.items ?? []).slice(0, 7);
  const rh = (H - M - 4 * u - y0) / Math.max(1, rows.length);
  const cols: Record<string, string> = { a: t.accent, b: t.accent2, c: mix(t.accent, '#ffffff', 0.45), d: mix(t.accent2, t.ink, 0.35) };
  rows.forEach((row, i) => {
    const seq = row.split(' ');
    const y = y0 + i * rh;
    const D = Math.min(rh * 0.62, (w - 10 * u) / (seq.length + 3) - 1.6 * u);
    c.rect(M, y + rh * 0.08, w, rh * 0.84, i % 2 ? t.surface : withAlpha(t.accent, 0.07), 'Pattern row', { radius: 2 * u });
    let x = M + 3 * u;
    seq.forEach((tok) => {
      const [sh, col] = tok.split(':');
      const yy = y + (rh - D) / 2;
      if (sh === '?') c.rect(x, yy, D, D, NONE, 'Answer box', { radius: 1 * u, stroke: { c: withAlpha(t.ink, 0.5), w: Math.max(3, 0.2 * u), dash: [1.2 * u, 0.8 * u] } });
      else c.path(x, yy, D, D, shapeD(sh!, D), cols[col ?? 'a'] ?? t.accent, 'Pattern shape', { stroke: { c: t.ink, w: Math.max(2, 0.18 * u), join: 'round' } });
      x += D + 1.8 * u;
    });
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 9 — Word sort: word bank chips, three category columns with lines, sentence labelling below. */
export function k6WsSort(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const words = k.items ?? [];
  // chips wrap
  let x = M, ry = y;
  const chipFill = [withAlpha(t.accent, 0.14), withAlpha(t.accent2, 0.22)];
  words.forEach((wd, i) => {
    const [r, tt0] = tag(c, s, wd, 0, 0, chipFill[i % 2]!, { size: 1.7, col: t.ink, face: { ...s.y.b, weight: 600 }, radius: 1 * u });
    if (x + r.w > M + w) { x = M; ry += r.h + 1.6 * u; }
    const dx = x - r.x, dy = ry - r.y;
    r.x += dx; r.y += dy; tt0.x += dx; tt0.y += dy;
    x += r.w + 1.6 * u;
  });
  y = ry + 9 * u;
  const cats = list(k, 'cats').length ? list(k, 'cats') : ['Nouns', 'Verbs', 'Adjectives'];
  const g = 3 * u, cw = (w - g * (cats.length - 1)) / cats.length;
  const colH = (H - M - y) * 0.52;
  const cf = [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5)];
  cats.forEach((ct, i) => {
    const cx = M + i * (cw + g);
    c.rect(cx, y, cw, 6 * u, cf[i % 3]!, 'Category head', { radius: 1.2 * u });
    const ht = tx(c, ct, { x: cx, y: 0, w: cw, size: 2.2, face: s.y.h, color: on(cf[i % 3]!, '#ffffff'), name: 'Category', align: 'center', lines: 1 });
    ht.y = y + (6 * u - ht.h) / 2;
    outline(c, cx, y + 6 * u, cw, colH - 6 * u, withAlpha(t.ink, 0.25), 0.12 * u, 'Category box');
    const n = Math.floor((colH - 10 * u) / (4.6 * u));
    rules(c, cx + 2 * u, y + 11 * u, cw - 4 * u, n, 4.6 * u, withAlpha(t.ink, 0.22));
  });
  let sy = y + colH + 5 * u;
  sy = sect(c, s, L(k, 's2', 'Circle the noun, underline the verb'), M, sy, w) + 2.4 * u;
  const sents = list(k, 'sents');
  const sh = (H - M - 3 * u - sy) / Math.max(1, sents.length);
  sents.forEach((st0, i) => tx(c, `${i + 1}.  ${st0}`, { x: M, y: sy + i * sh, w, size: 2, face: s.y.b, color: t.ink, name: 'Sentence', lines: 1 }));
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 10 — Tally and graph: data table with drawn tally marks, empty bar graph grid to colour, questions. */
export function k6WsTally(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  let y = wsHead(c, s, k, M);
  const data = pairs(k.items).map(([a, b]) => [a, Number(b)] as [string, number]).slice(0, 6);
  const tw = w * 0.5, rh = 6 * u;
  const cw = [tw * 0.4, tw * 0.4, tw * 0.2];
  c.rect(M, y, tw, rh, t.accent, 'Table header', { radius: 0.8 * u });
  ['Item', 'Tally', 'Total'].forEach((h, i) => tx(c, h, { x: M + cw.slice(0, i).reduce((a, b) => a + b, 0) + 1.4 * u, y: y + (rh - 2 * u) / 2, w: cw[i]! - 2 * u, size: 1.45, face: s.y.l, color: on(t.accent, '#ffffff'), name: 'Column head', lines: 1 }));
  c.path(M, y + rh, tw, data.length * rh, gridD(tw, data.length * rh, 1, data.length, Math.max(1.5, 0.08 * u)), withAlpha(t.ink, 0.3), 'Table rows');
  vhair(c, M + cw[0]!, y + rh, data.length * rh, withAlpha(t.ink, 0.3), 'Table column', 0.08);
  vhair(c, M + cw[0]! + cw[1]!, y + rh, data.length * rh, withAlpha(t.ink, 0.3), 'Table column', 0.08);
  data.forEach(([nm, v], i) => {
    const yy = y + rh * (i + 1);
    tx(c, nm, { x: M + 1.4 * u, y: yy + (rh - 2.2 * u) / 2, w: cw[0]! - 2 * u, size: 1.7, face: s.y.b, color: t.ink, name: 'Item', lines: 1 });
    let d = '';
    const mh = rh * 0.6, step = 1.2 * u;
    let x = 1.4 * u;
    for (let j = 0; j < v; j++) {
      if ((j + 1) % 5 === 0) { const x0 = x - 4 * step - 0.4 * u; d += poly([[x0, mh * 0.85], [x0 + 0.25 * u, mh], [x + 0.2 * u, mh * 0.15], [x - 0.05 * u, 0]]); x += 1.6 * u; }
      else { d += rr(x, 0, 0.22 * u, mh, 0); x += step; }
    }
    c.path(M + cw[0]!, yy + (rh - mh) / 2, cw[1]!, mh, d, t.ink, 'Tally marks');
  });
  // pictogram key on right
  const rx = M + tw + 5 * u, rw = w - tw - 5 * u;
  sect(c, s, L(k, 'qhead', 'Questions'), rx, y, rw);
  let qy = y + 5 * u;
  list(k, 'qs').slice(0, 3).forEach((q, i) => {
    const qt = tx(c, `${i + 1}. ${q}`, { x: rx, y: qy, w: rw, size: 1.6, face: s.y.b, color: t.ink, name: 'Question', lines: 3 });
    c.rect(rx, qt.y + qt.h + 4 * u, rw, Math.max(2, 0.12 * u), withAlpha(t.ink, 0.35), 'Answer line');
    qy = qt.y + qt.h + 7 * u;
  });
  y += rh * (data.length + 1) + 6 * u;
  y = sect(c, s, L(k, 'ghead', 'Colour the bar graph'), M, y, w) + 3 * u;
  const max = Number(L(k, 'max', '12'));
  const gx = M + 7 * u, gw = w - 7 * u, gh = H - M - 12 * u - y;
  const cellH = gh / max, cellW = gw / data.length;
  c.path(gx, y, gw, gh, gridD(gw, gh, data.length * 2, max, Math.max(1.5, 0.08 * u)), withAlpha(t.ink, 0.2), 'Graph grid');
  c.rect(gx, y + gh - 0.15 * u, gw, 0.3 * u, t.ink, 'X axis');
  c.rect(gx - 0.15 * u, y, 0.3 * u, gh, t.ink, 'Y axis');
  for (let v = 0; v <= max; v += 2) tx(c, String(v), { x: M, y: y + gh - v * cellH - 1 * u, w: 6 * u, size: 1.3, face: s.y.b, color: t.muted, name: 'Axis number', align: 'right', lines: 1 });
  data.forEach(([nm], i) => tx(c, nm, { x: gx + i * cellW, y: y + gh + 1 * u, w: cellW, size: 1.4, face: s.y.b, color: t.ink, name: 'Axis label', align: 'center', lines: 1 }));
  wsFoot(c, s, k, M);
  end(c, k);
}

/* 11 — Map skills: lettered / numbered grid map with icon places, river, compass rose and grid-reference questions. */
export function k6WsMap(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const y = wsHead(c, s, k, M);
  const N = 6, G = Math.min(w - 8 * u, (H - y - 46 * u)), cell = G / N;
  const gx = M + 5 * u, gy = y + 4 * u;
  c.rect(gx, gy, G, G, mix(t.accent2, '#ffffff', 0.55), 'Map ground');
  // river
  const rv: [number, number][] = [], rv2: [number, number][] = [];
  for (let i = 0; i <= 30; i++) { const yy = (i / 30) * G, xx = G * 0.62 + Math.sin(i / 4.5) * cell * 0.7; rv.push([xx - cell * 0.18, yy]); rv2.push([xx + cell * 0.18, yy]); }
  c.path(gx, gy, G, G, poly([...rv, ...rv2.reverse()]), '#7cc4e4', 'River');
  c.path(gx, gy, G, G, gridD(G, G, N, N, Math.max(2, 0.12 * u)), withAlpha(t.ink, 0.45), 'Map grid');
  for (let i = 0; i < N; i++) {
    tx(c, String.fromCharCode(65 + i), { x: gx + i * cell, y: gy - 3.6 * u, w: cell, size: 1.8, face: s.y.h, color: t.ink, name: 'Column letter', align: 'center', lines: 1 });
    tx(c, String(N - i), { x: M, y: gy + i * cell + (cell - 2.4 * u) / 2, w: 4 * u, size: 1.8, face: s.y.h, color: t.ink, name: 'Row number', align: 'center', lines: 1 });
  }
  const places = pairs(k.items).slice(0, 7);
  places.forEach(([ic, ref]) => {
    const col = ref.charCodeAt(0) - 65, row = N - Number(ref.slice(1));
    const D = cell * 0.56;
    c.circle(gx + col * cell + cell / 2, gy + row * cell + cell / 2, D * 0.62, '#ffffff', 'Place disc', { stroke: { c: t.ink, w: Math.max(2, 0.14 * u) } });
    c.icon(ic, gx + col * cell + (cell - D * 0.8) / 2, gy + row * cell + (cell - D * 0.8) / 2, D * 0.8, mix(t.accent, t.ink, 0.25), 'Place icon');
  });
  // compass rose
  const CD = 15 * u, ccx = gx + G + (M + w - gx - G) / 2, ccy = gy + CD;
  if (M + w - gx - G > 12 * u) {
    c.path(ccx - CD / 2, ccy - CD / 2, CD, CD, star(CD, CD, 4, 0.22), t.accent, 'Compass rose');
    ['N', 'E', 'S', 'W'].forEach((l, i) => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2; const lt = tx(c, l, { x: 0, y: 0, w: 4 * u, size: 1.8, face: s.y.h, color: t.ink, name: 'Compass letter', align: 'center', lines: 1 }); lt.x = ccx + Math.cos(a) * (CD / 2 + 2.4 * u) - 2 * u; lt.y = ccy + Math.sin(a) * (CD / 2 + 2.4 * u) - lt.h / 2; });
  }
  // key + questions
  let qy = gy + G + 5 * u;
  qy = sect(c, s, L(k, 'qhead', 'Use the grid'), M, qy, w) + 2.4 * u;
  const qs = list(k, 'qs').slice(0, 4);
  const qw = (w - 4 * u) / 2;
  qs.forEach((q, i) => {
    const x = M + (i % 2) * (qw + 4 * u), yy = qy + Math.floor(i / 2) * 11 * u;
    const qt = tx(c, `${i + 1}. ${q}`, { x, y: yy, w: qw, size: 1.6, face: s.y.b, color: t.ink, name: 'Question', lines: 2 });
    c.rect(x, qt.y + qt.h + 3.4 * u, qw * 0.6, Math.max(2, 0.12 * u), withAlpha(t.ink, 0.4), 'Answer line');
  });
  wsFoot(c, s, k, M);
  end(c, k);
}

void [arrowD, boxesD, hair];
