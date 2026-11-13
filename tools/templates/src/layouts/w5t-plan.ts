/**
 * W5-T planners (A4 printables): time-blocking day, goal ladder, project tracker, trip planner, revision grid, savings
 * challenge, weekly ribbon rows, wellness week, event countdown checklist. Original compositions.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, on, lab, sp, mix, read, contrast, vmid, bot, frame, hintOf, foot, rules, checkbox, boxTitle,
  ellPts, pp, r2, items, onColor, type Th,
} from './w5t-kit.ts';

const line = (c: Ctx, t: Th, x: number, y: number, w: number) => hr(c, x, y, w, mix(t.ink, t.bg, 0.78), Math.max(2, 0.08 * c.u), 'Write-on line');
const ink2 = (c: Ctx, t: Th, bg: string) => (contrast(t.ink, bg) >= 5.5 ? t.ink : onColor(bg, '#ffffff', '#111111'));

/** Planner header; returns bottom y. */
function plHead(c: Ctx, t: Th, k: Copy, def = 'tab'): number {
  const u = c.u, W = c.W, M = 6 * u;
  const st = lab(k, 'hs', def);
  const fields = sp(lab(k, 'fields', 'Date')).filter(Boolean);
  const fieldRow = (y: number, x0: number, x1: number, col = t.mut) => {
    const fw = (x1 - x0) / fields.length;
    fields.forEach((f, i) => {
      const fx = x0 + i * fw;
      const lt = T(c, f, fx, y, fw * 0.4, 1.4 * u, col, { name: 'Field label', face: t.lf, lines: 1 });
      c.hug(lt);
      hr(c, lt.x + lt.w + 1 * u, bot(lt), fw - lt.w - 3 * u, mix(col, t.bg, 0.3), Math.max(2, 0.1 * u), 'Field line');
    });
  };
  if (st === 'bar') {
    box(c, 0, 0, W, 16 * u, t.fill, 'Header band');
    const ht = T(c, k.head, M, 0, W * 0.6, 6 * u, t.onFill, { name: 'Title', face: t.hf, lines: 1 });
    vmid(ht, 7 * u);
    if (k.kicker) { const kt = T(c, k.kicker, W * 0.6, 0, W * 0.4 - M, 1.6 * u, t.onFill, { name: 'Kicker', face: t.lf, lines: 1, align: 'right' }); vmid(kt, 7 * u); }
    fieldRow(19 * u, M, W - M);
    return 24 * u;
  }
  if (st === 'center') {
    const kt = T(c, k.kicker, M, M, W - 2 * M, 1.6 * u, t.acc, { name: 'Kicker', face: t.lf, lines: 1, align: 'center' });
    const ht = T(c, k.head, M, bot(kt) + 0.4 * u, W - 2 * M, 7 * u, t.ink, { name: 'Title', face: t.hf, lines: 1, align: 'center' });
    hr(c, W / 2 - 8 * u, bot(ht) + 1.4 * u, 16 * u, t.fill, 0.4 * u, 'Title rule');
    fieldRow(bot(ht) + 3.4 * u, W * 0.2, W * 0.8);
    return bot(ht) + 8.4 * u;
  }
  // tab
  box(c, M, M, 2.2 * u, 9 * u, t.fill, 'Title tab', 1.1 * u);
  const kt = T(c, k.kicker, M + 4 * u, M, W * 0.5, 1.5 * u, t.acc, { name: 'Kicker', face: t.lf, lines: 1 });
  const ht = T(c, k.head, M + 4 * u, bot(kt) + 0.3 * u, W * 0.56, 5.8 * u, t.ink, { name: 'Title', face: t.hf, lines: 1 });
  const fx = W * 0.62;
  fields.forEach((f, i) => {
    const y = M + 0.6 * u + i * 3.8 * u;
    const lt = T(c, f, fx, y, 10 * u, 1.4 * u, t.mut, { name: 'Field label', face: t.lf, lines: 1 });
    hr(c, fx + 10 * u, bot(lt), W - M - fx - 10 * u, mix(t.ink, t.bg, 0.6), Math.max(2, 0.1 * u), 'Field line');
  });
  return Math.max(bot(ht), M + fields.length * 3.8 * u) + 3.6 * u;
}
function card(c: Ctx, t: Th, x: number, y: number, w: number, h: number, title: string, fillMode: 'surf' | 'line' | 'soft' = 'surf') {
  const u = c.u;
  const bg = fillMode === 'surf' ? t.surf : fillMode === 'soft' ? mix(t.soft, t.bg, 0.5) : t.bg;
  box(c, x, y, w, h, bg, 'Section box', 1.6 * u, fillMode === 'line' ? { stroke: { c: mix(t.ink, t.bg, 0.75), w: Math.max(2, 0.1 * u) } } : {});
  if (title) boxTitle(c, t, title, x + 2 * u, y + 1.8 * u, w - 4 * u, 1.5 * u, read(t.acc, bg));
  return bg;
}
/** Simple face for mood rows: kind 0..4 (sad → joyful). */
function face(c: Ctx, cx: number, cy: number, r: number, col: string, kind: number) {
  const sw = Math.max(2, r * 0.12);
  c.circle(cx, cy, r, { t: 'none' } as never, 'Mood face', { stroke: { c: col, w: sw } });
  c.circle(cx - r * 0.35, cy - r * 0.2, r * 0.1, col, 'Eye');
  c.circle(cx + r * 0.35, cy - r * 0.2, r * 0.1, col, 'Eye');
  const curve = [-0.3, -0.15, 0, 0.15, 0.32][kind]!;
  const w = r * 1.0, my = cy + r * 0.35;
  c.path(cx - w / 2, my - r * 0.3, w, r * 0.6, `M0 ${r2(r * 0.3)}Q${r2(w / 2)} ${r2(r * 0.3 + curve * r * 2)} ${r2(w)} ${r2(r * 0.3)}`, { t: 'none' } as never, 'Mouth', { stroke: { c: col, w: sw, cap: 'round' } });
}
/** Water drop outline. */
const dropD = (w: number, h: number) => `M${r2(w / 2)} 0C${r2(w * 0.5)} 0 ${r2(w)} ${r2(h * 0.5)} ${r2(w)} ${r2(h * 0.66)}A${r2(w / 2)} ${r2(w / 2)} 0 1 1 0 ${r2(h * 0.66)}C0 ${r2(h * 0.5)} ${r2(w * 0.5)} 0 ${r2(w / 2)} 0Z`;

/* 1 — time-blocking day */
export function t5PlTimeBlock(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  const y0 = plHead(c, t, k, 'tab');
  const lw = W * 0.56, rx = M + lw + 3 * u, rw = W - M - rx, bottom = H - M - 3 * u;
  const h0 = Number(lab(k, 'from', '6')), h1 = Number(lab(k, 'to', '22'));
  const n = h1 - h0 + 1, rh = (bottom - y0) / n;
  const blocks = items(k); // "start|end|label"
  for (let i = 0; i < n; i++) {
    const y = y0 + i * rh, hh = h0 + i;
    const lbl = lab(k, 'h24') === '1' ? `${String(hh).padStart(2, '0')}:00` : `${((hh + 11) % 12) + 1} ${hh < 12 ? 'am' : 'pm'}`;
    const ht = T(c, lbl, M, y, 8 * u, 1.4 * u, t.mut, { name: 'Hour', face: t.lf, lines: 1 });
    ht.y = r2(y + 0.4 * u);
    hr(c, M + 9 * u, y, lw - 9 * u, mix(t.ink, t.bg, 0.8), Math.max(2, 0.08 * u), 'Hour line');
    c.rect(M + 9 * u, y + rh / 2 - 0.05 * u, lw - 9 * u, 0.1 * u, { t: 'none' }, 'Half-hour line', { stroke: { c: mix(t.ink, t.bg, 0.88), w: Math.max(2, 0.06 * u), dash: [0.6 * u, 0.6 * u] } });
  }
  hr(c, M + 9 * u, y0 + n * rh, lw - 9 * u, mix(t.ink, t.bg, 0.8), Math.max(2, 0.08 * u), 'Hour line');
  blocks.forEach((b, i) => {
    const s = Number(b[0]), e = Number(b[1]);
    if (!(e > s)) return;
    const y = y0 + (s - h0) * rh + 0.3 * u, h = (e - s) * rh - 0.6 * u;
    const f = [mix(t.fill, t.bg, 0.7), mix(t.fill2, t.bg, 0.55), mix(t.fill, t.bg, 0.85)][i % 3]!;
    box(c, M + 10 * u, y, lw - 11 * u, h, f, 'Time block', 1 * u);
    box(c, M + 10 * u, y, 0.6 * u, h, t.fill, 'Time block edge');
    const bt = T(c, b[2], M + 12 * u, y, lw - 15 * u, 1.6 * u, ink2(c, t, f), { name: 'Block label', face: { ...t.bf, weight: 700 }, lines: 1 });
    vmid(bt, y + Math.min(h / 2, rh / 2));
  });
  // right column
  let y = y0;
  const top3 = Math.min(26 * u, (bottom - y0) * 0.24);
  let bg = card(c, t, rx, y, rw, top3, lab(k, 'b1', 'Top 3 priorities'));
  for (let i = 0; i < 3; i++) {
    const yy = y + 6 * u + i * ((top3 - 8 * u) / 3);
    T(c, String(i + 1), rx + 2 * u, yy - 1.2 * u, 3 * u, 2.6 * u, read(t.acc, bg, 3.2), { name: 'Priority number', face: t.nf, lines: 1 });
    hr(c, rx + 5.6 * u, yy + 1.4 * u, rw - 7.6 * u, mix(ink2(c, t, bg), bg, 0.7), Math.max(2, 0.08 * u), 'Write-on line');
  }
  y += top3 + 2.4 * u;
  const todoH = (bottom - y) * 0.42;
  bg = card(c, t, rx, y, rw, todoH, lab(k, 'b2', 'To do'), 'line');
  const nTodo = Math.floor((todoH - 6 * u) / (3.6 * u));
  for (let i = 0; i < nTodo; i++) {
    const yy = y + 5.6 * u + i * 3.6 * u;
    checkbox(c, rx + 2 * u, yy, 1.8 * u, t.acc);
    line(c, t, rx + 4.8 * u, yy + 1.8 * u, rw - 6.8 * u);
  }
  y += todoH + 2.4 * u;
  const wH = 12 * u;
  bg = card(c, t, rx, y, rw, wH, lab(k, 'b3', 'Water'), 'soft');
  const dw = (rw - 4 * u) / 8;
  for (let i = 0; i < 8; i++) c.path(rx + 2 * u + i * dw + dw * 0.2, y + 5 * u, dw * 0.6, dw * 0.85, dropD(dw * 0.6, dw * 0.85), { t: 'none' } as never, 'Water drop', { stroke: { c: read(t.acc, bg, 3), w: Math.max(2, 0.12 * u) } });
  y += wH + 2.4 * u;
  bg = card(c, t, rx, y, rw, bottom - y, lab(k, 'b4', 'Grateful for'), 'surf');
  rules(c, rx + 2 * u, rw - 4 * u, y + 3.4 * u, bottom - 1.6 * u, 3.6 * u, mix(ink2(c, t, bg), bg, 0.7));
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 2 — goal planner: goal + why, milestone ladder, actions, progress bar */
export function t5PlGoal(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, 'center');
  const bottom = H - M - 3 * u;
  // goal banner
  const gh = 22 * u;
  box(c, M, y, W - 2 * M, gh, t.fill, 'Goal banner', 2 * u);
  T(c, lab(k, 'b1', 'My goal'), M + 3 * u, y + 2 * u, W * 0.4, 1.5 * u, t.onFill, { name: 'Goal label', face: t.lf, lines: 1 });
  if (k.sub) vs(c, M + 3 * u, W - 2 * M - 6 * u, y + 5 * u, y + gh - 2 * u, [{ s: k.sub, size: 3.4 * u, face: t.hf, color: t.onFill, name: 'Goal', lines: 2 }], { anchor: 'middle' });
  else for (let i = 0; i < 2; i++) hr(c, M + 3 * u, y + 11 * u + i * 6 * u, W - 2 * M - 6 * u, mix(t.onFill, t.fill, 0.5), Math.max(2, 0.1 * u), 'Write-on line');
  y += gh + 3 * u;
  // why + reward
  const cw = (W - 2 * M - 3 * u) / 2, wh = 20 * u;
  [lab(k, 'b2', 'Why it matters'), lab(k, 'b3', 'My reward')].forEach((s, i) => {
    const x = M + i * (cw + 3 * u);
    const bg = card(c, t, x, y, cw, wh, s, i ? 'line' : 'surf');
    rules(c, x + 2 * u, cw - 4 * u, y + 3.6 * u, y + wh - 1.6 * u, 4 * u, mix(ink2(c, t, bg), bg, 0.7));
  });
  y += wh + 3.6 * u;
  // milestone ladder (left) + actions (right)
  const lw = W * 0.46, rx = M + lw + 3 * u, rw = W - M - rx, ph = 16 * u;
  const lh = bottom - y - ph - 3 * u;
  boxTitle(c, t, lab(k, 'b4', 'Milestones'), M, y, lw, 1.5 * u);
  const ms = (k.items?.length ? k.items : ['Milestone 1', 'Milestone 2', 'Milestone 3', 'Milestone 4', 'Finish line']).slice(0, 5);
  const step = (lh - 4 * u) / ms.length;
  ms.forEach((m, i) => {
    const j = ms.length - 1 - i; // top = last milestone
    const yy = y + 4 * u + j * step, sx = M + (lw * 0.4 * i) / ms.length;
    const sw = lw - (sx - M);
    const f = i === ms.length - 1 ? t.fill : i % 2 ? t.surf : mix(t.soft, t.surf, 0.4);
    box(c, sx, yy, sw, step - 1.4 * u, f, 'Milestone step', 1.2 * u);
    const bh = step - 1.4 * u;
    const nt = T(c, String(i + 1), sx + 1.6 * u, yy, 3 * u, Math.min(2.6 * u, bh * 0.55), ink2(c, t, f), { name: 'Step number', face: t.nf, lines: 1 });
    vmid(nt, yy + (step - 1.4 * u) / 2);
    const mt = T(c, m, sx + 5 * u, yy, sw - 16 * u, Math.min(1.6 * u, bh * 0.4), ink2(c, t, f), { name: 'Milestone', face: { ...t.bf, weight: 700 }, lines: 1 });
    vmid(mt, yy + (step - 1.4 * u) / 2);
    const dt = T(c, lab(k, 'by', 'by ___'), sx + sw - 11 * u, yy, 10 * u, 1.3 * u, ink2(c, t, f), { name: 'Due', face: t.lf, lines: 1, align: 'right' });
    vmid(dt, yy + (step - 1.4 * u) / 2);
  });
  const bg = card(c, t, rx, y, rw, lh, lab(k, 'b5', 'Action steps'), 'line');
  const na = Math.floor((lh - 6 * u) / (3.8 * u));
  for (let i = 0; i < na; i++) {
    const yy = y + 5.6 * u + i * 3.8 * u;
    checkbox(c, rx + 2 * u, yy, 1.9 * u, read(t.acc, bg), false, true);
    line(c, t, rx + 5 * u, yy + 1.9 * u, rw - 7 * u);
  }
  y += lh + 3 * u;
  boxTitle(c, t, lab(k, 'b6', 'Progress'), M, y, W - 2 * M, 1.5 * u);
  const segs = 10, sgw = (W - 2 * M) / segs;
  for (let i = 0; i < segs; i++) {
    box(c, M + i * sgw + 0.3 * u, y + 3.4 * u, sgw - 0.6 * u, 6 * u, { t: 'none' } as never, 'Progress cell', 1 * u, { stroke: { c: mix(t.fill, t.bg, 0.3), w: Math.max(2, 0.14 * u) } });
    T(c, `${(i + 1) * 10}%`, M + i * sgw, y + 10.2 * u, sgw, 1.3 * u, t.mut, { name: 'Percent', face: t.lf, lines: 1, align: 'center' });
  }
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 3 — project tracker table with status keys */
export function t5PlProject(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, 'bar');
  const bottom = H - M - 3 * u;
  // overview tiles
  const ov = sp(lab(k, 'overview', 'Project|Owner|Start|Deadline'));
  const tw = (W - 2 * M - 2 * u * (ov.length - 1)) / ov.length;
  ov.forEach((s, i) => {
    const x = M + i * (tw + 2 * u);
    box(c, x, y, tw, 9 * u, t.surf, 'Overview tile', 1.2 * u);
    T(c, s, x + 1.6 * u, y + 1.2 * u, tw - 3.2 * u, 1.3 * u, read(t.acc, t.surf), { name: 'Overview label', face: t.lf, lines: 1 });
    hr(c, x + 1.6 * u, y + 7 * u, tw - 3.2 * u, mix(ink2(c, t, t.surf), t.surf, 0.7), Math.max(2, 0.08 * u), 'Write-on line');
  });
  y += 12 * u;
  // status key
  const sts = sp(lab(k, 'status', 'To do|In progress|Review|Done'));
  const scol = [mix(t.ink, t.bg, 0.85), mix(t.fill2, t.bg, 0.4), mix(t.fill, t.bg, 0.6), t.fill];
  let sx = M;
  sts.forEach((s, i) => {
    c.circle(sx + 1 * u, y + 1 * u, 1 * u, scol[i % 4]!, 'Status key dot');
    const st = T(c, s, sx + 2.8 * u, y, 18 * u, 1.4 * u, t.mut, { name: 'Status key', face: t.bf, lines: 1 });
    c.hug(st); vmid(st, y + 1 * u);
    sx = st.x + st.w + 3 * u;
  });
  y += 4.4 * u;
  // table
  const cols = sp(lab(k, 'cols', 'Task|Owner|Due|Status'));
  const fr = [0.5, 0.2, 0.14, 0.16];
  const xs = fr.reduce<number[]>((a, f, i) => [...a, (a[i] ?? 0) + f * (W - 2 * M)], [0]);
  const hh = 5 * u;
  box(c, M, y, W - 2 * M, hh, t.fill, 'Table header', 1 * u);
  cols.forEach((s, i) => { const ct = T(c, s, M + xs[i]! + 1.6 * u, y, fr[i]! * (W - 2 * M) - 3.2 * u, 1.5 * u, t.onFill, { name: 'Column', face: t.lf, lines: 1 }); vmid(ct, y + hh / 2); });
  y += hh;
  const nlH = 20 * u;
  const tasks = items(k);
  const rh = 5 * u, nRows = Math.floor((bottom - y - nlH - 3 * u) / rh);
  for (let r = 0; r < nRows; r++) {
    const yy = y + r * rh;
    if (r % 2) box(c, M, yy, W - 2 * M, rh, mix(t.soft, t.bg, 0.65), 'Row band');
    const tk = tasks[r];
    checkbox(c, M + 1.4 * u, yy + rh / 2 - 0.9 * u, 1.8 * u, t.mut);
    if (tk) {
      const a = T(c, tk[0], M + 4.4 * u, yy, fr[0]! * (W - 2 * M) - 6 * u, 1.5 * u, t.ink, { name: 'Task', face: t.bf, lines: 1 }); vmid(a, yy + rh / 2);
      const b = T(c, tk[1], M + xs[1]! + 1.6 * u, yy, fr[1]! * (W - 2 * M) - 3.2 * u, 1.4 * u, t.mut, { name: 'Owner', face: t.bf, lines: 1 }); vmid(b, yy + rh / 2);
      const d = T(c, tk[2], M + xs[2]! + 1.6 * u, yy, fr[2]! * (W - 2 * M) - 3.2 * u, 1.4 * u, t.mut, { name: 'Due', face: t.bf, lines: 1 }); vmid(d, yy + rh / 2);
      const si = Math.max(0, sts.indexOf(tk[3] ?? ''));
      const pw = fr[3]! * (W - 2 * M) - 3.2 * u, pf = scol[si % 4]!;
      box(c, M + xs[3]! + 1.6 * u, yy + 1 * u, pw, rh - 2 * u, pf, 'Status pill', (rh - 2 * u) / 2);
      const p = T(c, sts[si], M + xs[3]! + 1.6 * u, yy, pw, 1.3 * u, ink2(c, t, pf), { name: 'Status', face: t.lf, lines: 1, align: 'center' }); vmid(p, yy + rh / 2);
    }
    hr(c, M, yy + rh, W - 2 * M, mix(t.ink, t.bg, 0.85), Math.max(2, 0.06 * u), 'Row line');
  }
  for (let i = 1; i < 4; i++) vr(c, M + xs[i]!, y, nRows * rh, mix(t.ink, t.bg, 0.85), Math.max(2, 0.06 * u), 'Column line');
  const ny = y + nRows * rh + 3 * u;
  const bg = card(c, t, M, ny, W - 2 * M, bottom - ny, lab(k, 'b1', 'Notes & risks'), 'line');
  rules(c, M + 2 * u, W - 2 * M - 4 * u, ny + 3.4 * u, bottom - 1.4 * u, 3.8 * u, mix(ink2(c, t, bg), bg, 0.75));
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 4 — trip planner: photo header, day cards, packing list, budget */
export function t5PlTravel(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  const ph = H * 0.2;
  frame(c, 0, 0, W, ph, 'rect', hintOf(k, 0), { name: 'Destination photo' });
  const tagW = W * 0.62, tagH = 17 * u;
  box(c, M, ph - tagH / 2, tagW, tagH, t.fill, 'Title tag', 2 * u);
  vs(c, M + 3 * u, tagW - 6 * u, ph - tagH / 2 + 1.6 * u, ph + tagH / 2 - 1.6 * u, [
    { s: k.kicker, size: 1.5 * u, face: t.lf, color: t.onFill, name: 'Kicker', lines: 1 },
    { s: k.head, size: 5 * u, face: t.hf, color: t.onFill, name: 'Title', lines: 1, gap: 0.4 },
  ], { anchor: 'middle' });
  const fx = M + tagW + 3 * u, fw = W - M - fx;
  ['From', 'To'].forEach((s, i) => {
    const yy = ph + 1.4 * u + i * 3.8 * u;
    const lt = T(c, lab(k, i ? 'f2' : 'f1', s), fx, yy, 7 * u, 1.4 * u, t.mut, { name: 'Field label', face: t.lf, lines: 1 });
    hr(c, fx + 7 * u, bot(lt), fw - 7 * u, mix(t.ink, t.bg, 0.6), Math.max(2, 0.1 * u), 'Field line');
  });
  let y = ph + tagH / 2 + 3.6 * u;
  const bottom = H - M - 3 * u;
  const days = Number(lab(k, 'days', '5'));
  boxTitle(c, t, lab(k, 'b1', 'Itinerary'), M, y, W - 2 * M, 1.5 * u);
  y += 3.2 * u;
  const ih = (bottom - y) * 0.5;
  const cols = days > 4 ? 3 : 2, rowsN = Math.ceil(days / cols), dg = 2 * u;
  const dw = (W - 2 * M - dg * (cols - 1)) / cols, dh = (ih - dg * (rowsN - 1)) / rowsN;
  const plan = k.items ?? [];
  for (let d = 0; d < days; d++) {
    const x = M + (d % cols) * (dw + dg), yy = y + Math.floor(d / cols) * (dh + dg);
    const bg = card(c, t, x, yy, dw, dh, '', 'surf');
    box(c, x, yy, 9 * u, 4.4 * u, t.fill2, 'Day tab', 1.2 * u);
    const dt = T(c, `${lab(k, 'day', 'Day')} ${d + 1}`, x, yy, 9 * u, 1.4 * u, on(c, t.fill2), { name: 'Day', face: t.lf, lines: 1, align: 'center' });
    vmid(dt, yy + 2.2 * u);
    if (plan[d]) T(c, plan[d], x + 10.4 * u, yy + 1.2 * u, dw - 12 * u, 1.5 * u, ink2(c, t, bg), { name: 'Day plan', face: { ...t.bf, weight: 700 }, lines: 1 });
    rules(c, x + 2 * u, dw - 4 * u, yy + 5 * u, yy + dh - 1 * u, 3.4 * u, mix(ink2(c, t, bg), bg, 0.75));
  }
  y += ih + 3 * u;
  const pw = W * 0.56, bx = M + pw + 3 * u, bw = W - M - bx;
  const pk = sp(lab(k, 'pack', 'Passport|Tickets|Chargers|Toiletries|Medicines|Sunglasses|Swimwear|Snacks|Book|Camera|Adapter|Reusable bottle'));
  const bg = card(c, t, M, y, pw, bottom - y, lab(k, 'b2', 'Packing list'), 'line');
  const per = Math.ceil(pk.length / 2), rowH = Math.min(3.8 * u, (bottom - y - 6 * u) / per);
  pk.forEach((s, i) => {
    const x = M + 2 * u + Math.floor(i / per) * (pw / 2 - 1 * u), yy = y + 5.4 * u + (i % per) * rowH;
    checkbox(c, x, yy, 1.8 * u, read(t.acc, bg));
    T(c, s, x + 2.8 * u, yy - 0.1 * u, pw / 2 - 6 * u, 1.45 * u, t.ink, { name: 'Packing item', face: t.bf, lines: 1 });
  });
  const bg2 = card(c, t, bx, y, bw, bottom - y, lab(k, 'b3', 'Budget'), 'surf');
  const bl = sp(lab(k, 'budget', 'Travel|Stay|Food|Activities|Extras|Total'));
  const brh = Math.min(5 * u, (bottom - y - 6 * u) / bl.length);
  bl.forEach((s, i) => {
    const yy = y + 5.4 * u + i * brh;
    const last = i === bl.length - 1;
    T(c, s, bx + 2 * u, yy, bw * 0.45, 1.45 * u, ink2(c, t, bg2), { name: 'Budget item', face: last ? { ...t.bf, weight: 700 } : t.bf, lines: 1 });
    hr(c, bx + bw * 0.5, yy + 1.9 * u, bw * 0.5 - 2 * u, mix(ink2(c, t, bg2), bg2, last ? 0.2 : 0.7), Math.max(2, (last ? 0.16 : 0.08) * u), 'Write-on line');
  });
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 5 — revision grid: subjects × days tick circles, exam dates, focus sessions */
export function t5PlStudy(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, lab(k, 'hs', 'center'));
  const bottom = H - M - 3 * u;
  const subs = (k.items?.length ? k.items : ['Maths', 'English', 'Science', 'History', 'Geography', 'Languages', 'Art', 'Music']).slice(0, 9);
  const days = sp(lab(k, 'days', 'Mon|Tue|Wed|Thu|Fri|Sat|Sun'));
  const gh = (bottom - y) * 0.5;
  const nameW = 22 * u, cw = (W - 2 * M - nameW) / days.length, rh = (gh - 5 * u) / subs.length;
  box(c, M, y, W - 2 * M, 5 * u, t.fill, 'Grid header', 1.2 * u);
  T(c, lab(k, 'b1', 'Subject'), M + 1.6 * u, y + 1.6 * u, nameW - 3 * u, 1.4 * u, t.onFill, { name: 'Grid label', face: t.lf, lines: 1 });
  days.forEach((d, i) => { const dt = T(c, d, M + nameW + i * cw, y, cw, 1.4 * u, t.onFill, { name: 'Day', face: t.lf, lines: 1, align: 'center' }); vmid(dt, y + 2.5 * u); });
  y += 5 * u;
  subs.forEach((s, r) => {
    const yy = y + r * rh;
    if (r % 2 === 0) box(c, M, yy, W - 2 * M, rh, mix(t.soft, t.bg, 0.6), 'Row band');
    const st = T(c, s, M + 1.6 * u, yy, nameW - 3 * u, 1.6 * u, t.ink, { name: 'Subject', face: { ...t.bf, weight: 700 }, lines: 1 });
    vmid(st, yy + rh / 2);
    days.forEach((_, i) => c.circle(M + nameW + i * cw + cw / 2, yy + rh / 2, Math.min(cw, rh) * 0.24, { t: 'none' } as never, 'Tick circle', { stroke: { c: mix(t.fill, t.bg, 0.25), w: Math.max(2, 0.12 * u) } }));
  });
  y += subs.length * rh + 3 * u;
  const lw = (W - 2 * M - 3 * u) / 2;
  // exam dates
  let bg = card(c, t, M, y, lw, bottom - y, lab(k, 'b2', 'Exam dates'), 'surf');
  const ex = sp(lab(k, 'exams', '')).filter(Boolean);
  const n = Math.floor((bottom - y - 6 * u) / (4.4 * u));
  for (let i = 0; i < n; i++) {
    const yy = y + 5.4 * u + i * 4.4 * u;
    box(c, M + 2 * u, yy, 8 * u, 3.2 * u, mix(t.fill2, bg, 0.5), 'Date chip', 0.8 * u);
    if (ex[i]) {
      const [d, s] = ex[i]!.split('@');
      const dt = T(c, d, M + 2 * u, yy, 8 * u, 1.3 * u, ink2(c, t, mix(t.fill2, bg, 0.5)), { name: 'Exam date', face: t.lf, lines: 1, align: 'center' }); vmid(dt, yy + 1.6 * u);
      const tt = T(c, s, M + 11.4 * u, yy, lw - 13.4 * u, 1.5 * u, ink2(c, t, bg), { name: 'Exam', face: t.bf, lines: 1 }); vmid(tt, yy + 1.6 * u);
    } else line(c, t, M + 11.4 * u, yy + 3 * u, lw - 13.4 * u);
  }
  // focus sessions (pomodoro rings)
  const fx = M + lw + 3 * u;
  bg = card(c, t, fx, y, lw, bottom - y, lab(k, 'b3', 'Focus sessions · 25 min'), 'line');
  const per = 4, rows = Math.floor((bottom - y - 6 * u) / (8 * u));
  const rr = Math.min((lw - 4 * u) / per / 2 - 1 * u, 2.8 * u);
  for (let r = 0; r < Math.min(rows, 6); r++) for (let i = 0; i < per; i++) {
    const cx = fx + 2 * u + (lw - 4 * u) * (i + 0.5) / per, cy = y + 8.4 * u + r * 8 * u;
    c.circle(cx, cy, rr, { t: 'none' } as never, 'Focus ring', { stroke: { c: read(t.acc, bg, 3), w: Math.max(2, 0.2 * u) } });
  }
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 6 — savings challenge: numbered circles + thermometer */
export function t5PlSavings(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, lab(k, 'hs', 'bar'));
  const bottom = H - M - 3 * u;
  // goal fields
  const ff = sp(lab(k, 'goalFields', 'Saving for|Target|Start date'));
  const fw = (W - 2 * M - 2 * u * (ff.length - 1)) / ff.length;
  ff.forEach((s, i) => {
    const x = M + i * (fw + 2 * u);
    card(c, t, x, y, fw, 9 * u, s, 'surf');
    hr(c, x + 2 * u, y + 7 * u, fw - 4 * u, mix(ink2(c, t, t.surf), t.surf, 0.7), Math.max(2, 0.08 * u), 'Write-on line');
  });
  y += 12 * u;
  const amounts = lab(k, 'amounts', '').split(',').map((x) => x.trim()).filter(Boolean);
  const n = amounts.length || 100;
  const tw = 14 * u, gx0 = M, gw = W - 2 * M - tw - 3 * u;
  const cols = Number(lab(k, 'cols', '10')), rowsN = Math.ceil(n / cols);
  const cell = Math.min(gw / cols, (bottom - y) / rowsN);
  const r = cell * 0.42;
  for (let i = 0; i < n; i++) {
    const cx = gx0 + (i % cols) * (gw / cols) + gw / cols / 2, cy = y + Math.floor(i / cols) * cell + cell / 2;
    c.circle(cx, cy, r, i % 7 === 3 ? mix(t.fill2, t.bg, 0.6) : { t: 'none' } as never, 'Savings circle', { stroke: { c: mix(t.fill, t.bg, 0.2), w: Math.max(2, 0.12 * u) } });
    const at = T(c, amounts[i] ?? String(i + 1), cx - r, cy, 2 * r, Math.min(1.8 * u, r * 0.7), t.ink, { name: 'Amount', face: t.nf, lines: 1, align: 'center' });
    vmid(at, cy);
  }
  // thermometer
  const tx = W - M - tw, th0 = y, th1 = bottom;
  const bulb = tw * 0.42, tubeW = tw * 0.36;
  box(c, tx + (tw - tubeW) / 2, th0, tubeW, th1 - th0 - bulb, { t: 'none' } as never, 'Thermometer tube', tubeW / 2, { stroke: { c: t.fill, w: Math.max(3, 0.25 * u) } });
  c.circle(tx + tw / 2, th1 - bulb, bulb, t.fill, 'Thermometer bulb');
  for (let i = 1; i <= 4; i++) {
    const yy = th0 + ((th1 - th0 - bulb * 2) * (4 - i)) / 4 + bulb * 0.5;
    hr(c, tx + tw / 2 + tubeW / 2 + 0.6 * u, yy, 2 * u, t.mut, Math.max(2, 0.12 * u), 'Scale tick');
    T(c, `${i * 25}%`, tx - 4.6 * u, yy - 0.9 * u, 4.4 * u, 1.3 * u, t.mut, { name: 'Scale label', face: t.lf, lines: 1, align: 'right' });
  }
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 7 — weekly ribbon rows: each day a row with ribbon date tab, lines and three habit dots */
export function t5PlWeekRows(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, lab(k, 'hs', 'tab'));
  const bottom = H - M - 3 * u;
  // weekly focus strip
  box(c, M, y, W - 2 * M, 7 * u, mix(t.fill2, t.bg, 0.6), 'Focus strip', 3.5 * u);
  const fl = T(c, lab(k, 'b1', 'This week\'s focus'), M + 3 * u, y, 30 * u, 1.5 * u, ink2(c, t, mix(t.fill2, t.bg, 0.6)), { name: 'Focus label', face: t.lf, lines: 1 });
  c.hug(fl); vmid(fl, y + 3.5 * u);
  if (k.sub) { const ft = T(c, k.sub, fl.x + fl.w + 2 * u, y, W - 2 * M - fl.w - 8 * u, 1.6 * u, ink2(c, t, mix(t.fill2, t.bg, 0.6)), { name: 'Focus', face: t.bf, lines: 1 }); vmid(ft, y + 3.5 * u); }
  y += 10 * u;
  const days = sp(lab(k, 'days', 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday'));
  const habits = sp(lab(k, 'habits', 'Water|Move|Read'));
  const rh = (bottom - y) / days.length;
  // habit legend above the dots
  const dx0 = W - M - habits.length * 7 * u;
  habits.forEach((hb, i) => { T(c, hb, dx0 + i * 7 * u - 1 * u, y - 3 * u, 9 * u, 1.25 * u, t.mut, { name: 'Habit', face: t.lf, lines: 1, align: 'center' }); });
  days.forEach((d, i) => {
    const yy = y + i * rh;
    const f = i >= 5 ? t.fill2 : t.fill;
    const rw = 24 * u, rH = Math.min(6 * u, rh * 0.4);
    c.path(M, yy + 0.6 * u, rw, rH, `M0 0H${rw}L${rw - rH * 0.4} ${rH / 2}L${rw} ${rH}H0Z`, f, 'Day ribbon');
    const dt = T(c, d, M + 1.6 * u, yy, rw - 4 * u, 1.6 * u, on(c, f), { name: 'Day', face: t.lf, lines: 1 });
    vmid(dt, yy + 0.6 * u + rH / 2);
    const lx = M + rw + 2 * u, lwid = dx0 - lx - 3 * u;
    rules(c, lx, lwid, yy, yy + rh - 1 * u, Math.max(3.4 * u, (rh - 1 * u) / 4), mix(t.ink, t.bg, 0.8));
    habits.forEach((_, j) => c.circle(dx0 + j * 7 * u + 3.5 * u, yy + rh / 2, 1.6 * u, { t: 'none' } as never, 'Habit dot', { stroke: { c: mix(f, t.bg, 0.2), w: Math.max(2, 0.14 * u) } }));
    if (i) hr(c, M, yy - 0.2 * u, W - 2 * M, mix(t.ink, t.bg, 0.9), Math.max(2, 0.06 * u), 'Day divider');
  });
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 8 — wellness week: mood faces, sleep bars, water cups, movement, journal */
export function t5PlWellness(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, lab(k, 'hs', 'center'));
  const bottom = H - M - 3 * u;
  const days = sp(lab(k, 'days', 'M|T|W|T|F|S|S'));
  const lblW = 18 * u, cw = (W - 2 * M - lblW) / days.length;
  // day header
  days.forEach((d, i) => { T(c, d, M + lblW + i * cw, y, cw, 1.6 * u, t.acc, { name: 'Day', face: t.lf, lines: 1, align: 'center' }); });
  y += 4 * u;
  const sections = sp(lab(k, 'rows', 'Mood|Sleep|Water|Movement|Screen-free'));
  const jh = 30 * u;
  const sh = (bottom - y - jh - 3 * u) / sections.length;
  sections.forEach((s, r) => {
    const yy = y + r * sh;
    const bg = r % 2 ? t.bg : t.surf;
    box(c, M, yy, W - 2 * M, sh - 1 * u, bg, 'Row band', 1.4 * u);
    const lt = T(c, s, M + 1.6 * u, yy, lblW - 2 * u, 1.6 * u, ink2(c, t, bg), { name: 'Row label', face: { ...t.bf, weight: 700 }, lines: 2 });
    vmid(lt, yy + (sh - 1 * u) / 2);
    const col = read(t.fill, bg, 3);
    days.forEach((_, i) => {
      const cx = M + lblW + i * cw + cw / 2, cy = yy + (sh - 1 * u) / 2;
      if (r === 0) face(c, cx, cy, Math.min(cw, sh) * 0.28, col, i % 5);
      else if (r === 1) {
        const bh = (sh - 4 * u), bw = cw * 0.3;
        box(c, cx - bw / 2, yy + 1.5 * u, bw, bh, { t: 'none' } as never, 'Sleep bar', bw / 2, { stroke: { c: col, w: Math.max(2, 0.12 * u) } });
      } else if (r === 2) {
        for (let j = 0; j < 4; j++) {
          const gw = cw * 0.16, gx = cx - cw * 0.38 + j * cw * 0.2, gh = Math.min(sh * 0.4, gw * 1.6);
          c.path(gx, cy - gh / 2, gw, gh, `M0 0H${r2(gw)}L${r2(gw * 0.85)} ${r2(gh)}H${r2(gw * 0.15)}Z`, { t: 'none' } as never, 'Water glass', { stroke: { c: col, w: Math.max(2, 0.1 * u), join: 'round' } });
        }
      } else {
        const s2 = Math.min(cw, sh) * 0.4;
        checkbox(c, cx - s2 / 2, cy - s2 / 2, s2, col, false, r % 2 === 0);
      }
    });
  });
  y += sections.length * sh + 2 * u;
  const bg = card(c, t, M, y, W - 2 * M, bottom - y, lab(k, 'b1', 'This week I felt good when…'), 'line');
  if (k.quote) T(c, k.quote, M + 2 * u, bottom - 3.6 * u, W - 2 * M - 4 * u, 1.4 * u, t.mut, { name: 'Prompt note', face: t.bf, lines: 1, italic: true, align: 'right' });
  rules(c, M + 2 * u, W - 2 * M - 4 * u, y + 3.4 * u, bottom - (k.quote ? 5 : 1.4) * u, 4 * u, mix(ink2(c, t, bg), bg, 0.75));
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

/* 9 — event countdown checklist: four time columns + guest / budget boxes */
export function t5PlEvent(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  let y = plHead(c, t, k, lab(k, 'hs', 'bar'));
  const bottom = H - M - 3 * u;
  const info = sp(lab(k, 'info', 'Event|Date|Venue|Guests|Budget'));
  const iw = (W - 2 * M - 1.6 * u * (info.length - 1)) / info.length;
  info.forEach((s, i) => {
    const x = M + i * (iw + 1.6 * u);
    box(c, x, y, iw, 9 * u, { t: 'none' } as never, 'Info box', 1.2 * u, { stroke: { c: mix(t.fill, t.bg, 0.3), w: Math.max(2, 0.12 * u) } });
    T(c, s, x + 1.4 * u, y + 1.2 * u, iw - 2.8 * u, 1.3 * u, t.acc, { name: 'Info label', face: t.lf, lines: 1 });
    line(c, t, x + 1.4 * u, y + 7 * u, iw - 2.8 * u);
  });
  y += 12 * u;
  const groups = (k.items ?? []).map((g) => { const [h, rest] = g.split('::'); return { h: h ?? '', l: sp(rest) }; });
  const n = groups.length || 4, cg = 2 * u, cw = (W - 2 * M - cg * (n - 1)) / n;
  const ch = (bottom - y) * 0.68;
  groups.forEach((g, i) => {
    const x = M + i * (cw + cg);
    const f = mix(t.fill, t.bg, i / Math.max(1, n - 1) * 0.6);
    c.path(x, y, cw, 6 * u, `M0 0H${r2(cw - 2 * u)}L${r2(cw)} ${3 * u}L${r2(cw - 2 * u)} ${6 * u}H0Z`, f, 'Phase arrow');
    const ht = T(c, g.h, x + 1.4 * u, y, cw - 4 * u, 1.5 * u, ink2(c, t, f), { name: 'Phase', face: t.lf, lines: 1 });
    vmid(ht, y + 3 * u);
    const rh = Math.min(5.6 * u, (ch - 8 * u) / Math.max(6, g.l.length + 2));
    const nr = Math.floor((ch - 8 * u) / rh);
    for (let j = 0; j < nr; j++) {
      const yy = y + 8 * u + j * rh;
      checkbox(c, x, yy, 1.7 * u, t.acc);
      if (g.l[j]) T(c, g.l[j], x + 2.6 * u, yy - 0.2 * u, cw - 2.8 * u, 1.4 * u, t.ink, { name: 'Task', face: t.bf, lines: 2 });
      else line(c, t, x + 2.6 * u, yy + 1.7 * u, cw - 2.8 * u);
    }
  });
  y += ch + 2 * u;
  const bw = (W - 2 * M - 3 * u) / 2;
  [lab(k, 'b1', 'Guest list'), lab(k, 'b2', 'Shopping & suppliers')].forEach((s, i) => {
    const x = M + i * (bw + 3 * u);
    const bg = card(c, t, x, y, bw, bottom - y, s, i ? 'surf' : 'soft');
    rules(c, x + 2 * u, bw - 4 * u, y + 3.4 * u, bottom - 1.4 * u, 3.6 * u, mix(ink2(c, t, bg), bg, 0.72));
  });
  foot(c, t, k, H - M + 0.2 * u, M, W - M, 1.3 * u);
}

type _O = Obj;
void outline;
void ellPts;
void pp;
