/**
 * W5-I worksheets A (A4 portrait): reading comprehension, vocabulary matching, fill in the blanks, arithmetic drills,
 * fractions, telling the time, spelling practice. Page chrome from `wsPage()` (4 header styles via labels.hs).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { wsPage, secHead, badgeNum, ansLines, pillLabel, clock, pie, fbar, grow, T, vmid, bot, outline, hr, polyLine, lab, sp, mix, bold, inkOn, type Area } from './w5i-kit.ts';

/** Deterministic shuffle that moves every element (for matching columns). */
function derange<T>(c: Ctx, a: T[]): T[] {
  const n = a.length;
  if (n < 2) return a.slice();
  const shift = 1 + Math.floor(c.r() * (n - 1));
  return a.map((_, i) => a[(i + shift) % n]!);
}
const blanks = (s: string) => s.replace(/_{2,}/g, '__________');

/** Reading comprehension: passage card + open and multiple-choice questions. */
export function i5WsReading(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:book-open' });
  const u = c.u, { ink, f } = A;
  const paras = (k.body ?? '').split('\n').filter(Boolean);
  const qs = k.items ?? [];
  const nl = Number(lab(k, 'lines', '2'));
  grow(c, A.y1, (s) => {
    let y = A.y;
    // passage card
    const pad = 2.4 * s * u;
    const tx = A.x + pad + 1.2 * u, tw = A.w - 2 * pad - 1.2 * u;
    const objs: Obj[] = [];
    let py = y + pad;
    if (k.head2) { const t = T(c, k.head2, tx, py, tw, 2.5 * s * u, ink.ink, { name: 'Passage title', face: f.hf, lines: 2 }); objs.push(t); py = bot(t) + 1.0 * s * u; }
    for (const [i, p] of paras.entries()) { const t = T(c, p, tx, py, tw, 1.62 * s * u, ink.ink, { name: `Passage paragraph ${i + 1}`, face: f.bf, lineH: 1.55 }); objs.push(t); py = bot(t) + 0.9 * s * u; }
    const card = c.rect(A.x, y, A.w, py - y - 0.9 * s * u + pad, ink.soft, 'Passage card', { radius: 1.6 * u });
    const bar = c.rect(A.x, y, 0.9 * u, card.h, ink.band, 'Passage accent', { radius: 0.45 * u });
    for (const o of objs) c.front(o);
    y = bot(card) + 2.6 * s * u;
    void bar;
    y = secHead(c, A, lab(k, 'qhead', 'Answer the questions'), y, undefined, 2.2 * s) + 1.4 * s * u;
    qs.forEach((q0, i) => {
      const [q, opts] = q0.split('||').map((x) => x.trim());
      const d = 2.6 * s * u;
      badgeNum(c, i + 1, A.x + d / 2, y + d / 2, d, ink.band, f.hf, 'Question number');
      const t = T(c, q, A.x + d + 1.4 * u, y, A.w - d - 1.4 * u, 1.62 * s * u, ink.ink, { name: `Question ${i + 1}`, face: bold(f.bf, 500), lines: 3 });
      if (t.h < d) vmid(t, y + d / 2);
      y = Math.max(bot(t), y + d) + 0.9 * s * u;
      if (opts) {
        const os = sp(opts);
        const ow = (A.w - d - 1.4 * u) / os.length;
        let rowB = y;
        os.forEach((o, j) => {
          const ox = A.x + d + 1.4 * u + j * ow, r = 1.05 * s * u;
          c.circle(ox + r, y + r, r, '#ffffff', 'Option circle', { stroke: { c: ink.acc, w: Math.max(2, 0.14 * u) } });
          const lt = T(c, String.fromCharCode(65 + j), ox, y, 2 * r, 1.25 * s * u, ink.accT, { name: 'Option letter', face: bold(f.bf), align: 'center', lines: 1 });
          vmid(lt, y + r);
          const ot = T(c, o, ox + 2 * r + 0.8 * u, y, ow - 2 * r - 1.6 * u, 1.5 * s * u, ink.ink, { name: `Option ${String.fromCharCode(65 + j)}`, face: f.bf, lines: 2 });
          if (ot.h < 2 * r) vmid(ot, y + r);
          rowB = Math.max(rowB, bot(ot), y + 2 * r);
        });
        y = rowB + 1.8 * s * u;
      } else {
        y = ansLines(c, A.x + d + 1.4 * u, y - 0.6 * u, A.w - d - 1.4 * u, nl, 3.2 * s * u, mix(ink.ink, '#ffffff', 0.6)) + 1.8 * s * u;
      }
    });
    return y - 1.8 * s * u;
  }, 1.6, 0.7);
}

/** Vocabulary matching: words left, shuffled definitions right, dots to join, sentence practice. */
export function i5WsMatch(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:spline' });
  const u = c.u, { ink, f } = A;
  const pairs = (k.items ?? []).map((s) => sp(s));
  const right = derange(c, pairs.map((p) => p[1] ?? ''));
  const extra = lab(k, 'extra');
  grow(c, A.y1, (s) => {
    let y = A.y;
    const lw = A.w * 0.3, rw = A.w * 0.46, rx = A.x + A.w - rw;
    const gap = 1.6 * s * u;
    const rowH = Math.max(5.2 * s * u, 4.4 * u);
    const dotR = 0.75 * u;
    const ys: number[] = [];
    pairs.forEach((p, i) => {
      const cy = y + rowH / 2;
      ys.push(cy);
      c.rect(A.x, y, lw, rowH, ink.soft2, 'Word chip', { radius: 1.2 * u });
      const t = T(c, p[0], A.x + 1.6 * u, y, lw - 4.4 * u, 1.9 * s * u, ink.ink, { name: `Word ${i + 1}`, face: f.hf, lines: 2, maxH: rowH * 0.9 });
      vmid(t, cy);
      c.circle(A.x + lw - 1.6 * u, cy, dotR, ink.band, 'Join dot');
      outline(c, rx, y, rw, rowH, mix(ink.ink, '#ffffff', 0.7), Math.max(2, 0.12 * u), 'Definition box', 1.2 * u);
      const d = T(c, right[i], rx + 3.2 * u, y, rw - 4.4 * u, 1.5 * s * u, ink.ink, { name: `Definition ${String.fromCharCode(65 + i)}`, face: f.bf, lines: 3, maxH: rowH * 0.9 });
      vmid(d, cy);
      c.circle(rx + 1.6 * u, cy, dotR, ink.band, 'Join dot');
      y += rowH + gap;
    });
    // worked example: first word -> its definition
    const j = right.indexOf(pairs[0]?.[1] ?? '');
    if (j >= 0 && lab(k, 'example', 'yes') !== 'no') {
      polyLine(c, [[A.x + lw - 1.6 * u, ys[0]!], [rx + 1.6 * u, ys[j]!]], ink.acc, Math.max(3, 0.2 * u), 'Example line', [2 * u, 1.2 * u]);
      const et = T(c, 'Example', A.x + lw + 1 * u, ys[0]! - 3.2 * u, A.w * 0.2, 1.3 * u, ink.accT, { name: 'Example label', face: f.lf, lines: 1 });
      c.overlapOk.add(et.id);
    }
    y += 1.2 * s * u;
    if (extra) {
      y = secHead(c, A, extra, y, undefined, 2.0 * s) + 0.4 * u;
      y = ansLines(c, A.x, y, A.w, Number(lab(k, 'xlines', '3')), 3.3 * s * u, mix(ink.ink, '#ffffff', 0.6));
    }
    return y;
  }, 1.7, 0.7);
}

/** Fill in the blanks with a word bank. */
export function i5WsBlanks(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:text-cursor-input' });
  const u = c.u, { ink, f } = A;
  const bank = sp(lab(k, 'bank'));
  const items = k.items ?? [];
  grow(c, A.y1, (s) => {
    let y = A.y;
    // word bank box
    const pad = 1.8 * u;
    const lt = T(c, lab(k, 'bankHead', 'Word bank'), A.x + pad, y + pad, A.w * 0.5, 1.4 * u, ink.accT, { name: 'Word bank title', face: f.lf, lines: 1 });
    let px = A.x + pad, py = bot(lt) + 1.0 * u;
    const pills: Obj[][] = [];
    for (const w of bank) {
      const p = pillLabel(c, w, px, py, 1.7 * s * u, ink.soft2, bold(f.bf), { name: 'Bank word', ink: ink.ink });
      const pw = p[0]!.w;
      if (px + pw > A.x + A.w - pad && px > A.x + pad) {
        const dx = A.x + pad - p[0]!.x, dy = p[0]!.h + 1.0 * u;
        for (const o of p) { o.x += dx; o.y += dy; }
        px = A.x + pad; py += dy;
      }
      px += pw + 1.2 * u;
      pills.push(p);
    }
    const last = pills[pills.length - 1]?.[0];
    const bh = (last ? bot(last) : py) - y + pad;
    outline(c, A.x, y, A.w, bh, ink.acc, Math.max(3, 0.16 * u), 'Word bank box', 1.6 * u, [1.4 * u, 0.9 * u]);
    y += bh + 2.6 * s * u;
    items.forEach((it, i) => {
      const d = 2.4 * s * u;
      badgeNum(c, i + 1, A.x + d / 2, y + d / 2 + 0.1 * u, d, ink.band, f.hf, 'Sentence number');
      const t = T(c, blanks(it), A.x + d + 1.4 * u, y, A.w - d - 1.4 * u, 1.75 * s * u, ink.ink, { name: `Sentence ${i + 1}`, face: f.bf, lineH: 1.7, lines: 3 });
      if (t.h < d) vmid(t, y + d / 2);
      y = Math.max(bot(t), y + d) + 3.4 * s * u;
    });
    if (k.note) {
      y += 0.6 * u;
      y = secHead(c, A, k.note, y, undefined, 2.0 * s) + 0.4 * u;
      y = ansLines(c, A.x, y, A.w, 2, 3.3 * s * u, mix(ink.ink, '#ffffff', 0.6));
    }
    return y;
  }, 1.7, 0.7);
}

/** Arithmetic drill: a grid of vertical sums (+, −, ×, ÷) generated from a seeded range. */
export function i5WsDrill(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:calculator', score: lab(k, 'score', 'Time: ______   Score: ____ / 24') });
  const u = c.u, { ink, f } = A;
  const op = lab(k, 'op', '+');
  const [a0, a1] = sp(lab(k, 'a', '10-99'), '-').map(Number) as [number, number];
  const [b0, b1] = sp(lab(k, 'b', '10-99'), '-').map(Number) as [number, number];
  const n = Number(lab(k, 'n', '24')), cols = Number(lab(k, 'cols', '4'));
  const ri = (lo: number, hi: number) => lo + Math.floor(c.r() * (hi - lo + 1));
  const probs: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    let a = ri(a0, a1), b = ri(b0, b1);
    if (op === '−' && b > a) [a, b] = [b, a];
    if (op === '÷') a = a * b;
    probs.push([a, b]);
  }
  const rows = Math.ceil(n / cols);
  const gx = 1.6 * u, gy = 1.6 * u;
  let y = A.y;
  if (k.note) {
    const t = T(c, k.note, A.x + 1.6 * u, y + 1.1 * u, A.w - 3.2 * u, 1.55 * u, ink.ink, { name: 'Tip', face: f.bf, lines: 2 });
    const b = c.rect(A.x, y, A.w, t.h + 2.2 * u, ink.soft2, 'Tip box', { radius: 1.2 * u });
    c.front(t);
    y = bot(b) + 2 * u;
  }
  const cw = (A.w - gx * (cols - 1)) / cols, ch = Math.min((A.y1 - y - gy * (rows - 1)) / rows, cw * 1.05);
  const numFace = bold(f.nf);
  probs.forEach(([a, b], i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = A.x + col * (cw + gx), yy = y + row * (ch + gy);
    c.rect(x, yy, cw, ch, i % 2 ? '#ffffff' : ink.soft, 'Problem card', { radius: 1.2 * u, stroke: { c: mix(ink.ink, '#ffffff', 0.82), w: Math.max(2, 0.1 * u) } });
    T(c, String.fromCharCode(97 + (i % 26)) + (i >= 26 ? '2' : '') + ')', x + 1.0 * u, yy + 0.8 * u, cw * 0.4, 1.3 * u, ink.muted, { name: 'Problem label', face: f.bf, lines: 1 });
    const sz = Math.min(ch * 0.2, cw * 0.17);
    const rx = x + cw * 0.12, rw = cw * 0.76;
    const t1 = T(c, String(a), rx, yy + ch * 0.2, rw, sz, ink.ink, { name: 'Top number', face: numFace, align: 'right', lines: 1 });
    const t2 = T(c, `${op}  ${b}`, rx, bot(t1) + sz * 0.1, rw, sz, ink.ink, { name: 'Bottom number', face: numFace, align: 'right', lines: 1 });
    hr(c, rx, bot(t2) + sz * 0.25, rw, ink.ink, Math.max(3, 0.18 * u), 'Answer rule');
  });
}

/** Fractions: name the shaded part, shade a fraction, compare. */
export function i5WsFractions(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:chart-pie' });
  const u = c.u, { ink, f } = A;
  const maxD = Number(lab(k, 'max', '8'));
  const ri = (lo: number, hi: number) => lo + Math.floor(c.r() * (hi - lo + 1));
  const shade = ink.band2 === '#ffffff' ? ink.band : mix(ink.band, '#ffffff', 0.15);
  const empty = '#ffffff', line = ink.ink;
  const ansBox = (x: number, y: number, s: number) => {
    outline(c, x, y, s, s, ink.muted, Math.max(2, 0.12 * u), 'Numerator box', 0.4 * u);
    hr(c, x - 0.3 * s, y + s * 1.2, s * 1.6, ink.ink, Math.max(3, 0.16 * u), 'Fraction bar');
    outline(c, x, y + s * 1.4, s, s, ink.muted, Math.max(2, 0.12 * u), 'Denominator box', 0.4 * u);
  };
  let y = A.y;
  y = secHead(c, A, lab(k, 's1', 'What fraction is shaded?'), y, 1) + 1.6 * u;
  const cols = 4, rowsN = 2, cw = A.w / cols, ch = Math.min(19 * u, (A.y1 - A.y) * 0.2);
  for (let i = 0; i < cols * rowsN; i++) {
    const n = ri(2, maxD), kk = ri(1, n - 1);
    const x = A.x + (i % cols) * cw, yy = y + Math.floor(i / cols) * (ch + 1.4 * u);
    const s = Math.min(cw * 0.5, ch * 0.62);
    if (i % 2 === 0) pie(c, x + cw * 0.08 + s / 2, yy + ch * 0.45, s / 2, n, kk, shade, empty, line);
    else fbar(c, x + cw * 0.04, yy + ch * 0.45 - s * 0.22, cw * 0.58, s * 0.44, n, kk, shade, empty, line);
    ansBox(x + cw * 0.74, yy + ch * 0.45 - 2.5 * u, 2.1 * u);
  }
  y += rowsN * (ch + 1.4 * u) + 1.2 * u;
  y = secHead(c, A, lab(k, 's2', 'Shade to show the fraction'), y, 2) + 1.6 * u;
  const ch2 = Math.min(18 * u, (A.y1 - y) * 0.4);
  for (let i = 0; i < 4; i++) {
    const n = ri(3, maxD), kk = ri(1, n - 1);
    const x = A.x + i * cw, s = Math.min(cw * 0.62, ch2 * 0.7);
    if (i % 2 === 0) pie(c, x + cw / 2, y + s / 2, s / 2, n, 0, shade, empty, line);
    else fbar(c, x + cw * 0.1, y + s * 0.28, cw * 0.8, s * 0.44, n, 0, shade, empty, line);
    const t = T(c, `${kk}/${n}`, x, y + s + 0.8 * u, cw, 2.4 * u, ink.ink, { name: 'Fraction to shade', face: bold(f.nf), align: 'center', lines: 1 });
    void t;
  }
  y += ch2 + 1.2 * u;
  y = secHead(c, A, lab(k, 's3', 'Compare. Write <, > or ='), y, 3) + 1.6 * u;
  const pairs = 4, pw = A.w / 2, ph = Math.min(7.5 * u, (A.y1 - y) / 2 - 0.8 * u);
  for (let i = 0; i < pairs; i++) {
    const x = A.x + (i % 2) * pw, yy = y + Math.floor(i / 2) * (ph + 1.2 * u);
    const d1 = ri(2, maxD), d2 = ri(2, maxD);
    c.rect(x, yy, pw - 1.6 * u, ph, ink.soft, 'Compare card', { radius: ph / 2 });
    const t1 = T(c, `${ri(1, d1 - 1)}/${d1}`, x + 1.6 * u, yy, pw * 0.3, 2.3 * u, ink.ink, { name: 'Fraction A', face: bold(f.nf), align: 'center', lines: 1 });
    vmid(t1, yy + ph / 2);
    c.circle(x + (pw - 1.6 * u) / 2, yy + ph / 2, ph * 0.34, '#ffffff', 'Answer circle', { stroke: { c: ink.acc, w: Math.max(2, 0.15 * u) } });
    const t2 = T(c, `${ri(1, d2 - 1)}/${d2}`, x + pw - 1.6 * u - 1.6 * u - pw * 0.3, yy, pw * 0.3, 2.3 * u, ink.ink, { name: 'Fraction B', face: bold(f.nf), align: 'center', lines: 1 });
    vmid(t2, yy + ph / 2);
  }
}

/** Telling the time: read six clocks, draw the hands on three. */
export function i5WsClock(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:alarm-clock' });
  const u = c.u, { ink, f } = A;
  const step = Number(lab(k, 'step', '30'));
  const ri = (lo: number, hi: number) => lo + Math.floor(c.r() * (hi - lo + 1));
  const times = Array.from({ length: 9 }, () => [ri(1, 12), ri(0, 60 / step - 1) * step] as [number, number]);
  const fmt = ([h, m]: [number, number]) => `${h}:${String(m).padStart(2, '0')}`;
  let y = secHead(c, A, lab(k, 's1', 'What time is it? Write the time.'), A.y, 1) + 1.4 * u;
  const cols = 3, cw = A.w / cols;
  const avail = A.y1 - y - 9 * u;
  const ch = Math.min(cw * 1.02, avail / 3);
  const r = Math.min(cw * 0.36, ch * 0.36);
  const rim = ink.band, face = '#ffffff';
  const draw = (i: number, yy: number, hands: boolean) => {
    const cx = A.x + (i % cols) * cw + cw / 2, cy = yy + r + 0.4 * u;
    clock(c, cx, cy, r, hands ? times[i]![0] : null, hands ? times[i]![1] : 0, { rim, face, ink: ink.ink, hand: ink.ink, nums: true, numFace: bold(f.nf) });
    const by = cy + r + 1.4 * u;
    if (hands) {
      hr(c, cx - r * 0.75, by + 2.6 * u, r * 0.6, ink.muted, Math.max(2, 0.12 * u), 'Hour line');
      const colon = T(c, ':', cx - r * 0.15, by + 0.4 * u, r * 0.3, 2.4 * u, ink.ink, { name: 'Colon', face: bold(f.nf), align: 'center', lines: 1 });
      void colon;
      hr(c, cx + r * 0.15, by + 2.6 * u, r * 0.6, ink.muted, Math.max(2, 0.12 * u), 'Minute line');
    } else pillLabel(c, fmt(times[i]!), cx, by, 1.9 * u, ink.soft2, bold(f.nf), { name: 'Time to draw', ink: ink.ink, center: true });
  };
  for (let i = 0; i < 6; i++) draw(i, y + Math.floor(i / cols) * ch, true);
  y += 2 * ch + 0.6 * u;
  y = secHead(c, A, lab(k, 's2', 'Draw the hands to show the time.'), y, 2) + 1.4 * u;
  for (let i = 6; i < 9; i++) draw(i, y, false);
}

/** Spelling practice table: look, say, cover, write, check — plus sentence lines. */
export function i5WsSpelling(c: Ctx, k: Copy) {
  const A = wsPage(c, k, { icon: k.icon ?? 'lucide:spell-check' });
  const u = c.u, { ink, f } = A;
  const words = k.items ?? [];
  const heads = sp(lab(k, 'cols', 'Word|Look & say|Cover & write|Check'));
  grow(c, A.y1, (s) => {
    let y = A.y;
    const rh = Math.max(4.6 * s * u, 3.6 * u);
    const fr = [0.08, 0.26, 0.26, 0.28, 0.12];
    const xs = fr.reduce<number[]>((a, v, i) => [...a, a[i]! + v * A.w], [A.x]);
    c.rect(A.x, y, A.w, rh, ink.band, 'Table header', { radius: 1.0 * u });
    ['#', ...heads].forEach((h, i) => {
      const t = T(c, h, xs[i]! + 1.0 * u, y, fr[i]! * A.w - 2 * u, 1.35 * u, ink.onBand, { name: `Column ${i + 1}`, face: f.lf, lines: 1, align: i === 0 ? 'center' : 'left' });
      vmid(t, y + rh / 2);
    });
    y += rh;
    words.forEach((w, i) => {
      if (i % 2 === 1) c.rect(A.x, y, A.w, rh, ink.soft, 'Row band');
      const n = T(c, String(i + 1), xs[0]!, y, fr[0]! * A.w, 1.5 * s * u, ink.muted, { name: 'Row number', face: bold(f.bf), align: 'center', lines: 1 });
      vmid(n, y + rh / 2);
      const t = T(c, w, xs[1]! + 1.0 * u, y, fr[1]! * A.w - 2 * u, 2.0 * s * u, ink.ink, { name: `Word ${i + 1}`, face: f.hf, lines: 1 });
      vmid(t, y + rh / 2);
      for (const ci of [2, 3]) hr(c, xs[ci]! + 1.0 * u, y + rh * 0.72, fr[ci]! * A.w - 2.4 * u, mix(ink.ink, '#ffffff', 0.6), Math.max(2, 0.1 * u), 'Write line');
      const bs = rh * 0.42;
      outline(c, xs[4]! + (fr[4]! * A.w - bs) / 2, y + (rh - bs) / 2, bs, bs, ink.acc, Math.max(2, 0.14 * u), 'Check box', 0.3 * u);
      y += rh;
      hr(c, A.x, y, A.w, mix(ink.ink, '#ffffff', 0.85), Math.max(2, 0.08 * u), 'Row line');
    });
    y += 2.6 * s * u;
    y = secHead(c, A, lab(k, 'extra', 'Choose three words and write a sentence for each.'), y, undefined, 2.0 * s) + 0.4 * u;
    y = ansLines(c, A.x, y, A.w, Number(lab(k, 'xlines', '3')), 3.3 * s * u, mix(ink.ink, '#ffffff', 0.6));
    return y;
  }, 1.7, 0.7);
}

export type _A = Area;
void inkOn;
