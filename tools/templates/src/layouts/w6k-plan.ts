/**
 * W6-K planners (A4, undated write-in pages): day dial, week grid, month list, habit tracker, meal plan, budget,
 * workout, content calendar, cleaning schedule, year at a glance. Copy: head (title), sub, brand (footer), items
 * (habits / tasks / categories, "a|b" where useful), labels (section names, fields, year, word).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sk, L, list, pairs, tx, hair, vhair, NONE, grain, on, push, ak, withAlpha, mix, end, rules, field, sect, tag, outline, sprig, ring, n1,
  boxesD, ringsD, dotsD, gridD, rr, circ, poly, type St,
} from './w6k-kit.ts';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const D3 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Planner header: title + sub on the left, write-in fields on the right. Returns bottom y. */
function pHead(c: Ctx, s: St, k: Copy, M: number, o: { fields?: string[]; ink?: string; muted?: string; size?: number; align?: 'left' | 'center'; bg?: string } = {}): number {
  const u = c.u, W = c.W, w = W - 2 * M;
  const fl = o.fields ?? list(k, 'fields');
  const fw = fl.length ? w * 0.34 : 0;
  const tw = w - fw - (fw ? 4 * u : 0);
  const st = c.fitStack((kk) => [
    tx(c, k.kicker ?? '', { x: M, y: 0, w: tw, size: 1.5, face: s.y.l, color: o.bg ? push(s.t.accent, o.bg, 4.5) : ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: M, y: 0, w: tw, size: (o.size ?? 6) * kk, face: s.y.h, color: o.ink ?? s.t.ink, name: 'Planner title', lines: 2 }),
    tx(c, k.sub ?? '', { x: M, y: 0, w: tw, size: 1.6, face: s.y.b, color: o.muted ?? s.t.muted, name: 'Planner subtitle', lines: 2 }),
  ], { y0: M, y1: M + 18 * u, gap: () => [1 * u, 1 * u], anchor: 'top' });
  let fy = M + 1.6 * u;
  for (const f of fl) fy = field(c, s, f, M + w - fw, fy, fw, { ...(o.muted ? { col: o.muted } : {}) }) + 2.2 * u;
  return Math.max(st.bottom, fy);
}
function foot(c: Ctx, s: St, k: Copy, M: number, col: string) {
  const u = c.u;
  if (k.brand) tx(c, k.brand, { x: M, y: c.H - M + 1.4 * u, w: c.W - 2 * M, size: 1.3, face: s.y.l, color: col, name: 'Footer', align: 'center', lines: 1 });
}
/** Numbered priority rows (circle number + rule). */
function numbered(c: Ctx, s: St, n: number, x: number, y: number, w: number, gap: number, col: string, ink: string): number {
  const u = c.u, D = 3 * u;
  for (let i = 0; i < n; i++) {
    const yy = y + i * gap;
    c.circle(x + D / 2, yy + D / 2, D / 2, col, 'Number disc');
    const t = tx(c, String(i + 1), { x, y: 0, w: D, size: 1.5, face: s.y.l, color: on(col, '#ffffff'), name: 'Number', align: 'center', lines: 1 });
    t.y = yy + (D - t.h) / 2;
    c.rect(x + D + 1.6 * u, yy + D - 0.1 * u, w - D - 1.6 * u, Math.max(2, 0.12 * u), withAlpha(ink, 0.3), 'Write line');
  }
  return y + (n - 1) * gap + D;
}

/* 1 — Day dial: 24-hour ring dial, top three, gratitude, hourly schedule, water + notes. */
export function k6PlDial(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 1200, 0.035);
  const M = 8 * u, w = W - 2 * M;
  const spH = 30 * u;
  c.path(W - M - spH * 0.45, H - M - spH, spH * 0.42, spH, sprig(spH * 0.42, spH, 7), withAlpha(t.accent, 0.35), 'Sprig', { rot: 10 });
  const top = pHead(c, s, k, M, { fields: ['Date', 'Day'] }) + 4 * u;
  // dial
  const D = w * 0.44, cx = M + D / 2, cy = top + D / 2;
  c.path(M, top, D, D, ring(D, 0.3 * u), withAlpha(t.ink, 0.6), 'Dial ring');
  const D2 = D * 0.7;
  c.path(cx - D2 / 2, cy - D2 / 2, D2, D2, ring(D2, 0.15 * u), withAlpha(t.ink, 0.25), 'Dial inner ring');
  let ticks = '';
  for (let h = 0; h < 24; h++) {
    const a = (h / 24) * Math.PI * 2 - Math.PI / 2, r0 = D / 2 - (h % 3 === 0 ? 3 * u : 1.6 * u), r1 = D / 2 - 0.3 * u, tw = 0.14 * u;
    const p = (r: number, s0: number): [number, number] => [D / 2 + Math.cos(a) * r - Math.sin(a) * s0, D / 2 + Math.sin(a) * r + Math.cos(a) * s0];
    ticks += poly([p(r0, -tw), p(r1, -tw), p(r1, tw), p(r0, tw)]);
  }
  c.path(M, top, D, D, ticks, t.ink, 'Hour ticks');
  // shaded sleep arc segment (22–6) as wedge
  const wedge = (h0: number, h1: number, r: number) => {
    const pts: [number, number][] = [[D / 2, D / 2]];
    for (let i = 0; i <= 20; i++) { const h = h0 + ((h1 - h0) * i) / 20, a = (h / 24) * Math.PI * 2 - Math.PI / 2; pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]); }
    return poly(pts);
  };
  c.path(M, top, D, D, wedge(22, 30, D * 0.35 - 0.2 * u), withAlpha(t.accent2, 0.45), 'Sleep segment');
  c.path(M, top, D, D, wedge(9, 12, D * 0.35 - 0.2 * u), withAlpha(t.accent, 0.3), 'Focus segment');
  [0, 6, 12, 18].forEach((h) => {
    const a = (h / 24) * Math.PI * 2 - Math.PI / 2, r = D / 2 - 6 * u;
    const lt = tx(c, h === 0 ? '24' : String(h), { x: 0, y: 0, w: 6 * u, size: 1.8, face: s.y.h, color: t.ink, name: 'Hour label', align: 'center', lines: 1 });
    lt.x = cx + Math.cos(a) * r - 3 * u; lt.y = cy + Math.sin(a) * r - lt.h / 2;
  });
  const ct = tx(c, L(k, 'dial', 'My day'), { x: cx - D2 * 0.35, y: 0, w: D2 * 0.7, size: 2.4, face: s.y.i, color: t.ink, name: 'Dial centre', align: 'center', lines: 2 });
  ct.y = cy - ct.h / 2;
  // right column
  const rx = M + D + 5 * u, rw = w - D - 5 * u;
  let y = sect(c, s, L(k, 'top', 'Top three'), rx, top, rw) + 2.4 * u;
  y = numbered(c, s, 3, rx, y, rw, 5.6 * u, t.accent, t.ink) + 4 * u;
  y = sect(c, s, L(k, 'grateful', 'Grateful for'), rx, y, rw) + 3.2 * u;
  rules(c, rx, y, rw, 3, 4.6 * u, withAlpha(t.ink, 0.25));
  y += 3 * 4.6 * u + 2 * u;
  y = sect(c, s, L(k, 'water', 'Water'), rx, y, rw) + 2 * u;
  c.path(rx, y, rw, 4 * u, ringsD(8, 3.6 * u, rw / 8, 0.25 * u), withAlpha(t.accent, 0.8), 'Water rings');
  // schedule
  const sy = Math.max(top + D, y + 4 * u) + 5 * u;
  sect(c, s, L(k, 'schedule', 'Schedule'), M, sy, w);
  const hours = ['6', '7', '8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const colW = (w - 5 * u) / 2, rowH = (H - M - 22 * u - sy - 5 * u) / 8;
  hours.forEach((h, i) => {
    const col = Math.floor(i / 8), row = i % 8, x = M + col * (colW + 5 * u), yy = sy + 4.6 * u + row * rowH;
    tx(c, `${h}${i < 6 ? ' am' : ' pm'}`, { x, y: yy, w: 7 * u, size: 1.4, face: s.y.l, color: t.muted, name: 'Hour', lines: 1 });
    c.rect(x + 8 * u, yy + rowH * 0.62, colW - 8 * u, Math.max(2, 0.1 * u), withAlpha(t.ink, 0.22), 'Hour line');
  });
  const ny = H - M - 17 * u;
  sect(c, s, L(k, 'notes', 'Notes'), M, ny, w);
  c.path(M, ny + 3.6 * u, w * 0.8, 13 * u, dotsD(w * 0.8, 13 * u, 2.6 * u, 0.16 * u), withAlpha(t.ink, 0.3), 'Dot grid');
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 2 — Week grid: big week number, seven day boxes + priorities box, focus line. */
export function k6PlWeek(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const wk = tx(c, L(k, 'big', 'Week'), { x: M, y: M, w: w * 0.5, size: 8, face: s.y.i, color: t.ink, name: 'Planner title', lines: 1 });
  c.rect(M + wk.w * 0 + c.hug(wk).w + 2 * u, wk.y + wk.h * 0.78, 14 * u, Math.max(2, 0.14 * u), t.ink, 'Week number line');
  tx(c, k.sub ?? '', { x: M, y: wk.y + wk.h + 0.6 * u, w: w * 0.55, size: 1.6, face: s.y.b, color: t.muted, name: 'Planner subtitle', lines: 2 });
  let fy = M + 1.6 * u;
  for (const f of list(k, 'fields').length ? list(k, 'fields') : ['Month', 'Focus']) fy = field(c, s, f, M + w * 0.6, fy, w * 0.4) + 2.4 * u;
  const top = Math.max(wk.y + wk.h + 7 * u, fy + 2 * u);
  const g = 2.4 * u, bw = (w - g) / 2, bh = (H - M - 4 * u - top - 3 * g) / 4;
  const boxes = [...DAYS, L(k, 'extra', 'Priorities')];
  boxes.forEach((d, i) => {
    const x = M + (i % 2) * (bw + g), y = top + Math.floor(i / 2) * (bh + g);
    const last = i === 7;
    const f = last ? t.surface : t.bg;
    if (last) c.rect(x, y, bw, bh, f, 'Priorities box', { radius: 1.6 * u });
    else outline(c, x, y, bw, bh, withAlpha(t.ink, 0.35), 0.12 * u, 'Day box', 1.6 * u);
    const lab = tx(c, d, { x: x + 2.6 * u, y: y + 2.2 * u, w: bw * 0.6, size: 2.6, face: last ? s.y.i : s.y.h, color: on(f, t.ink), name: 'Day name', lines: 1 });
    if (!last) c.path(x + bw - 5.4 * u, y + 2.4 * u, 2.8 * u, 2.8 * u, boxesD(1, 2.8 * u, 0, 0.2 * u, 0.6 * u), withAlpha(t.accent, 0.9), 'Done box');
    const ly = lab.y + lab.h + 2.6 * u, n = Math.max(1, Math.floor((y + bh - 2 * u - ly) / (4.2 * u)) + 1);
    if (last) c.path(x + 2.6 * u, ly - 0.4 * u, 2.4 * u, (n - 1) * 4.2 * u + 2.4 * u, boxesD(n, 2.4 * u, 4.2 * u, 0.18 * u, 0.4 * u), withAlpha(t.ink, 0.5), 'Check boxes');
    rules(c, x + (last ? 6.4 * u : 2.6 * u), ly + 2 * u, bw - (last ? 9 * u : 5.2 * u), n, 4.2 * u, withAlpha(t.ink, 0.18));
  });
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 3 — Month list: goals box, then one row per day (1–31) with weekday write-in, entry line and three habit dots. */
export function k6PlMonthList(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: list(k, 'fields').length ? list(k, 'fields') : ['Month', 'Year'] }) + 3 * u;
  // goals strip
  const gh = 13 * u, gf = t.surface;
  c.rect(M, top, w, gh, gf, 'Goals box', { radius: 1.4 * u });
  tx(c, L(k, 'goals', 'This month'), { x: M + 3 * u, y: top + 2.4 * u, w: 22 * u, size: 1.5, face: s.y.l, color: on(gf, ak(s, gf)), name: 'Goals label', lines: 1 });
  rules(c, M + 26 * u, top + 4.4 * u, w - 29 * u, 2, 4.6 * u, withAlpha(t.ink, 0.25));
  const hab = (k.items ?? ['Move', 'Read', 'Sleep']).slice(0, 3);
  const ty0 = top + gh + 3 * u;
  const hw = 7.2 * u, hx = M + w - hab.length * hw;
  hab.forEach((h, i) => tx(c, h, { x: hx + i * hw, y: ty0, w: hw, size: 1.3, face: s.y.l, color: t.muted, name: 'Habit label', align: 'center', lines: 1 }));
  const ry0 = ty0 + 3.4 * u, rh = (H - M - 3 * u - ry0) / 31;
  for (let d = 0; d < 31; d++) {
    const y = ry0 + d * rh;
    if (d % 2 === 0) c.rect(M, y, w, rh, withAlpha(t.ink, t.dark ? 0.06 : 0.035), 'Row tint');
    tx(c, String(d + 1).padStart(2, '0'), { x: M + 1 * u, y: y + (rh - 1.9 * u) / 2, w: 5 * u, size: 1.45, face: s.y.h, color: d % 7 === 6 ? push(t.accent, t.bg, 5.4) : t.ink, name: 'Day number', lines: 1 });
    c.rect(M + 7 * u, y + rh * 0.72, 7 * u, Math.max(1.5, 0.08 * u), withAlpha(t.ink, 0.3), 'Weekday line');
    c.rect(M + 16 * u, y + rh * 0.72, hx - M - 18 * u, Math.max(1.5, 0.08 * u), withAlpha(t.ink, 0.18), 'Entry line');
  }
  const dr = Math.min(1.1 * u, rh * 0.3);
  let dd = '';
  for (let d = 0; d < 31; d++) for (let i = 0; i < hab.length; i++) dd += circ(i * hw + hw / 2, d * rh + rh / 2, dr) + circ(i * hw + hw / 2, d * rh + rh / 2, dr - 0.18 * u).replace(/A([\d.]+) ([\d.]+) 0 1 1/g, 'A$1 $2 0 1 0');
  c.path(hx, ry0, hab.length * hw, 31 * rh, dd, withAlpha(t.accent, 0.85), 'Habit dots');
  vhair(c, M + 15 * u, ry0, 31 * rh, t.line, 'Column rule', 0.08);
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 4 — Habit tracker: rounded grid of habits x 31 days, reflection boxes. */
export function k6PlHabit(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Month'] }) + 4 * u;
  const habits = (k.items ?? []).slice(0, 10);
  const lw = 19 * u, gw = w - lw, cw = gw / 31;
  const card = t.surface;
  const ch = 6.6 * u * habits.length + 8 * u;
  c.rect(M - 2 * u, top - 2 * u, w + 4 * u, ch + 4 * u, card, 'Tracker card', { radius: 2.4 * u });
  for (let d = 0; d < 31; d++) tx(c, String(d + 1), { x: M + lw + d * cw, y: top, w: cw, size: 1.3, face: { ...s.y.b, weight: 500, ls: 0 }, color: on(card, t.muted), name: 'Day number', align: 'center', lines: 1 });
  const ry = top + 4.4 * u, rh = 6.6 * u;
  const cols = [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5)];
  habits.forEach((h, i) => {
    const y = ry + i * rh;
    const col = cols[i % 3]!;
    tx(c, h, { x: M, y: y + (rh - 2.2 * u) / 2, w: lw - 2 * u, size: 1.6, face: s.y.b, color: on(card, t.ink), name: 'Habit name', lines: 1 });
    let d = '';
    const r = Math.min(cw * 0.38, 1.3 * u);
    for (let j = 0; j < 31; j++) { const x0 = j * cw + cw / 2, y0 = rh / 2; d += circ(x0, y0, r) + circ(x0, y0, r - 0.2 * u).replace(/A([\d.]+) ([\d.]+) 0 1 1/g, 'A$1 $2 0 1 0'); }
    c.path(M + lw, y, gw, rh, d, withAlpha(col, 0.9), 'Habit circles');
    // a few filled to show use
    let f = '';
    const filled = Number(L(k, 'filled', '0'));
    for (let j = 0; j < filled; j++) if ((i + j) % 4 !== 3) f += circ(j * cw + cw / 2, rh / 2, r - 0.2 * u);
    if (f) c.path(M + lw, y, gw, rh, f, withAlpha(col, 0.55), 'Filled days');
    if (i) c.rect(M, y, w, Math.max(1.5, 0.08 * u), withAlpha(on(card, t.ink), 0.12), 'Row rule');
  });
  // reflections
  const y2 = top + ch + 8 * u;
  const refl = list(k, 'refl').length ? list(k, 'refl') : ['Wins', 'Hard days', 'Next month'];
  const bw = (w - 2 * 3 * u) / 3, bh = H - M - 4 * u - y2;
  refl.slice(0, 3).forEach((r0, i) => {
    const x = M + i * (bw + 3 * u);
    outline(c, x, y2, bw, bh, withAlpha(t.ink, 0.3), 0.12 * u, 'Reflection box', 2 * u);
    tx(c, r0, { x: x + 3 * u, y: y2 + 2.6 * u, w: bw - 6 * u, size: 2.4, face: s.y.i, color: t.ink, name: 'Reflection title', lines: 1 });
    const n = Math.floor((bh - 10 * u) / (4.4 * u));
    rules(c, x + 3 * u, y2 + 9 * u, bw - 6 * u, n, 4.4 * u, withAlpha(t.ink, 0.18));
  });
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 5 — Meal plan: day tabs x four meals table, grocery list in four groups. */
export function k6PlMeal(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Week of'] }) + 3 * u;
  const meals = list(k, 'meals').length ? list(k, 'meals') : ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  const dw = 15 * u, mw = (w - dw) / meals.length;
  const tableH = H * 0.5, rh = (tableH - 4 * u) / 7;
  meals.forEach((m, i) => tx(c, m, { x: M + dw + i * mw + 1.4 * u, y: top, w: mw - 2 * u, size: 1.45, face: s.y.l, color: ak(s), name: 'Meal label', lines: 1 }));
  const ty0 = top + 4 * u;
  const tabCols = [t.accent, t.accent2];
  DAYS.forEach((d, i) => {
    const y = ty0 + i * rh;
    const f = tabCols[i % 2]!;
    c.rect(M, y + 0.4 * u, dw - 1.4 * u, rh - 0.8 * u, f, 'Day tab', { radius: 1.2 * u });
    const tt0 = tx(c, D3[i]!, { x: M, y: 0, w: dw - 1.4 * u, size: 2.2, face: s.y.h, color: on(f, '#ffffff'), name: 'Day', align: 'center', lines: 1 });
    tt0.y = y + (rh - tt0.h) / 2;
    c.rect(M + dw, y + 0.4 * u, w - dw, rh - 0.8 * u, t.surface, 'Meal row', { radius: 1.2 * u });
    for (let j = 1; j < meals.length; j++) vhair(c, M + dw + j * mw, y + 1.6 * u, rh - 3.2 * u, t.line, 'Meal divider', 0.1);
  });
  const gy = ty0 + 7 * rh + 5 * u;
  sect(c, s, L(k, 'shop', 'Shopping list'), M, gy, w);
  const groups = list(k, 'groups').length ? list(k, 'groups') : ['Produce', 'Pantry', 'Fridge', 'Other'];
  const gw = (w - 3 * 3 * u) / 4, lh = 4.2 * u;
  const n = Math.floor((H - M - 4 * u - gy - 10 * u) / lh);
  groups.slice(0, 4).forEach((g, i) => {
    const x = M + i * (gw + 3 * u);
    tag(c, s, g, x, gy + 4.4 * u, i % 2 ? t.accent2 : t.accent, { size: 1.35, col: on(i % 2 ? t.accent2 : t.accent, '#ffffff') });
    c.path(x, gy + 10.6 * u, 2.2 * u, (n - 1) * lh + 2.2 * u, boxesD(n, 2.2 * u, lh, 0.16 * u, 0.4 * u), withAlpha(t.ink, 0.45), 'Check boxes');
    rules(c, x + 3.4 * u, gy + 12.6 * u, gw - 3.4 * u, n, lh, withAlpha(t.ink, 0.2));
  });
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 6 — Budget: income + expense tables, savings jar with level marks, bills checklist, summary. */
export function k6PlBudget(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : '#ffffff';
  c.bg(page);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Month', 'Year'], ink: on(page, t.ink), muted: on(page, t.muted), bg: page }) + 3 * u;
  const table = (x: number, y: number, tw: number, title: string, heads: string[], rows: string[], f: string) => {
    tx(c, title, { x, y, w: tw, size: 2.2, face: s.y.h, color: on(page, t.ink), name: 'Table title', lines: 1 });
    const hy = y + 4 * u, rh = 4.6 * u, c0 = tw * 0.4, cw = (tw - c0) / (heads.length - 1);
    c.rect(x, hy, tw, rh, f, 'Table header', { radius: 0.8 * u });
    heads.forEach((h, i) => tx(c, h, { x: i ? x + c0 + (i - 1) * cw + 1 * u : x + 1.4 * u, y: hy + 1.3 * u, w: (i ? cw : c0) - 2 * u, size: 1.3, face: s.y.l, color: on(f, '#ffffff'), name: 'Column head', lines: 1, align: i ? 'right' : 'left' }));
    rows.forEach((r0, i) => {
      const yy = hy + rh * (i + 1);
      if (i % 2) c.rect(x, yy, tw, rh, withAlpha(t.accent, 0.07), 'Row tint');
      tx(c, r0, { x: x + 1.4 * u, y: yy + 1.3 * u, w: c0 - 2 * u, size: 1.45, face: s.y.b, color: on(page, t.ink), name: 'Row label', lines: 1 });
      for (let j = 1; j < heads.length; j++) c.rect(x + c0 + (j - 1) * cw + 1.6 * u, yy + rh - 1.1 * u, cw - 2.6 * u, Math.max(1.5, 0.08 * u), withAlpha(on(page, t.ink), 0.25), 'Amount line');
    });
    return hy + rh * (rows.length + 1);
  };
  const lw = w * 0.6;
  let y = table(M, top, lw, L(k, 'income', 'Income'), ['Source', 'Expected', 'Actual'], list(k, 'inc').length ? list(k, 'inc') : ['Salary', 'Side work', 'Other'], t.accent) + 5 * u;
  const cats = (k.items ?? ['Housing', 'Utilities', 'Groceries', 'Transport', 'Insurance', 'Phone & internet', 'Eating out', 'Fun', 'Savings', 'Giving']);
  y = table(M, y, lw, L(k, 'expenses', 'Expenses'), ['Category', 'Budget', 'Actual', 'Diff.'], cats, t.ink) + 5 * u;
  // jar
  const rx = M + lw + 5 * u, rw = w - lw - 5 * u;
  let ry = sect(c, s, L(k, 'goal', 'Savings goal'), rx, top, rw, { bg: page }) + 2 * u;
  field(c, s, 'Goal', rx, ry, rw); ry += 5 * u;
  const jw = rw * 0.7, jh = jw * 1.25, jx = rx + (rw - jw) / 2;
  const jarD = `M${n1(jw * 0.22)} 0H${n1(jw * 0.78)}V${n1(jh * 0.08)}Q${n1(jw)} ${n1(jh * 0.14)} ${n1(jw)} ${n1(jh * 0.3)}V${n1(jh * 0.9)}Q${n1(jw)} ${n1(jh)} ${n1(jw * 0.88)} ${n1(jh)}H${n1(jw * 0.12)}Q0 ${n1(jh)} 0 ${n1(jh * 0.9)}V${n1(jh * 0.3)}Q0 ${n1(jh * 0.14)} ${n1(jw * 0.22)} ${n1(jh * 0.08)}Z`;
  c.path(jx, ry, jw, jh, jarD, withAlpha(t.accent2, 0.25), 'Jar', { stroke: { c: on(page, t.ink), w: Math.max(3, 0.25 * u) } });
  c.rect(jx + jw * 0.18, ry - 1.4 * u, jw * 0.64, 2.4 * u, t.accent, 'Jar lid', { radius: 0.6 * u });
  for (let i = 1; i < 10; i++) {
    const ly = ry + jh - (i * jh * 0.68) / 10 - jh * 0.06;
    c.rect(jx + jw * 0.08, ly, jw * (i % 5 === 0 ? 0.3 : 0.16), Math.max(2, 0.12 * u), withAlpha(on(page, t.ink), 0.5), 'Level mark');
    if (i % 5 === 0) tx(c, `${i * 10}%`, { x: jx + jw * 0.42, y: ly - 1 * u, w: jw * 0.4, size: 1.3, face: s.y.l, color: on(page, t.muted), name: 'Level label', lines: 1 });
  }
  ry += jh + 5 * u;
  ry = sect(c, s, L(k, 'bills', 'Bills due'), rx, ry, rw, { bg: page }) + 2.4 * u;
  const nb = Math.max(3, Math.floor((y - ry - 2 * u) / (4.4 * u)));
  c.path(rx, ry, 2.2 * u, (nb - 1) * 4.4 * u + 2.2 * u, boxesD(nb, 2.2 * u, 4.4 * u, 0.16 * u, 0.4 * u), withAlpha(on(page, t.ink), 0.5), 'Check boxes');
  rules(c, rx + 3.6 * u, ry + 2.1 * u, rw - 3.6 * u, nb, 4.4 * u, withAlpha(on(page, t.ink), 0.2));
  // summary
  const sy = Math.max(y, ry + nb * 4.4 * u + 2 * u);
  const sh = H - M - 4 * u - sy;
  if (sh > 10 * u) {
    const sf = t.dark ? t.surface : t.bg2;
    c.rect(M, sy, w, sh, sf, 'Summary box', { radius: 1.6 * u });
    const lab = ['Total in', 'Total out', 'Left over'];
    lab.forEach((l, i) => {
      const x = M + 3 * u + i * ((w - 6 * u) / 3);
      tx(c, l, { x, y: sy + 2.4 * u, w: (w - 6 * u) / 3 - 3 * u, size: 1.45, face: s.y.l, color: on(sf, t.muted), name: 'Summary label', lines: 1 });
      c.rect(x, sy + sh - 3 * u, (w - 6 * u) / 3 - 4 * u, Math.max(2, 0.12 * u), withAlpha(on(sf, t.ink), 0.35), 'Summary line');
    });
  }
  foot(c, s, k, M, on(page, t.muted));
  end(c, k);
}

/* 7 — Workout: weekly split cards with focus pills, exercise log table, body measurements row. */
export function k6PlFitness(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 6 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Week', 'Goal'], size: 7 }) + 3 * u;
  const split = pairs(k.items);
  const g = 2 * u, cw4 = (w - 3 * g) / 4, ch = 21 * u;
  DAYS.forEach((d, i) => {
    const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4;
    const x = M + col * (cw4 + g), y = top + row * (ch + g);
    const f = t.surface;
    c.rect(x, y, cw4, ch, f, 'Day card', { radius: 1.6 * u });
    tx(c, D3[i]!, { x: x + 2.2 * u, y: y + 2 * u, w: cw4 * 0.5, size: 2.6, face: s.y.h, color: on(f, t.ink), name: 'Day', lines: 1 });
    const focus = split[i]?.[0] ?? '';
    if (focus) tag(c, s, focus, x + cw4 - 2.2 * u, y + 2.2 * u, i % 2 ? mix(t.accent2, '#000000', 0.25) : t.accent, { anchor: 'right', size: 1.3 });
    rules(c, x + 2.2 * u, y + 9.4 * u, cw4 - 4.4 * u, 3, 4 * u, withAlpha(on(f, t.ink), 0.2));
  });
  // notes card in the 8th slot
  const nx = M + 3 * (cw4 + g), ny = top + ch + g;
  c.rect(nx, ny, cw4, ch, t.accent, 'Rest card', { radius: 1.6 * u });
  const rt = tx(c, L(k, 'rest', 'Rest well. Drink water. Show up.'), { x: nx + 2.4 * u, y: ny + 2.4 * u, w: cw4 - 4.8 * u, size: 2.2, face: s.y.h, color: on(t.accent, t.onAccent), name: 'Rest note', lines: 5, maxH: ch - 4.8 * u });
  void rt;
  // log table
  const ly = top + 2 * ch + g + 5 * u;
  sect(c, s, L(k, 'log', 'Exercise log'), M, ly, w);
  const heads = ['Exercise', 'Sets', 'Reps', 'Weight', 'Notes'];
  const widths = [0.36, 0.12, 0.12, 0.14, 0.26].map((x) => x * w);
  const hy = ly + 4.4 * u, rh = 4.6 * u;
  c.rect(M, hy, w, rh, t.ink, 'Log header', { radius: 0.8 * u });
  let x = M;
  heads.forEach((h, i) => { tx(c, h, { x: x + 1.4 * u, y: hy + 1.3 * u, w: widths[i]! - 2 * u, size: 1.35, face: s.y.l, color: on(t.ink, '#ffffff'), name: 'Column head', lines: 1 }); x += widths[i]!; });
  const nrows = Math.floor((H - M - 22 * u - hy - rh) / rh);
  c.path(M, hy + rh, w, nrows * rh, gridD(w, nrows * rh, 1, nrows, Math.max(1.5, 0.08 * u)), withAlpha(t.ink, 0.2), 'Log rows');
  x = M;
  for (let i = 0; i < heads.length - 1; i++) { x += widths[i]!; vhair(c, x, hy + rh, nrows * rh, withAlpha(t.ink, 0.2), 'Log column', 0.08); }
  // measurements
  const my = H - M - 14 * u;
  sect(c, s, L(k, 'measure', 'Check-in'), M, my, w);
  const ms = list(k, 'ms').length ? list(k, 'ms') : ['Weight', 'Waist', 'Energy', 'Sleep', 'Steps'];
  const mw = (w - (ms.length - 1) * 2 * u) / ms.length;
  ms.forEach((m, i) => {
    const xx = M + i * (mw + 2 * u);
    outline(c, xx, my + 4 * u, mw, 9 * u, withAlpha(t.ink, 0.3), 0.12 * u, 'Measure box', 1.2 * u);
    tx(c, m, { x: xx + 1.6 * u, y: my + 5.2 * u, w: mw - 3.2 * u, size: 1.3, face: s.y.l, color: t.muted, name: 'Measure label', lines: 1 });
  });
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 8 — Content calendar: day rows x platform / idea / format / status, ideas box + key dates. */
export function k6PlContent(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.bg : '#ffffff';
  c.bg(page);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Week of', 'Campaign'], ink: on(page, t.ink), muted: on(page, t.muted), bg: page }) + 3 * u;
  const plats = list(k, 'plats').length ? list(k, 'plats') : ['Instagram', 'LinkedIn', 'Blog', 'Newsletter', 'Video', 'Instagram', 'Stories'];
  const heads = ['Day', 'Channel', 'Idea / caption', 'Format', 'Done'];
  const widths = [0.12, 0.2, 0.42, 0.16, 0.1].map((x) => x * w);
  const hy = top, hh = 4.6 * u;
  let x = M;
  heads.forEach((h, i) => { tx(c, h, { x: x + 1 * u, y: hy + 1.2 * u, w: widths[i]! - 2 * u, size: 1.35, face: s.y.l, color: ak(s, page), name: 'Column head', lines: 1 }); x += widths[i]!; });
  hair(c, M, hy + hh, w, on(page, t.ink), 'Header rule', 0.2);
  const rh = (H * 0.62 - hy - hh) / 7;
  const pc = [t.accent, t.accent2, mix(t.accent, t.ink, 0.35)];
  DAYS.forEach((d, i) => {
    const y = hy + hh + i * rh;
    if (i % 2 === 0) c.rect(M, y, w, rh, withAlpha(t.accent, 0.06), 'Row tint');
    tx(c, D3[i]!, { x: M + 1 * u, y: y + 1.6 * u, w: widths[0]! - 2 * u, size: 2, face: s.y.h, color: on(page, t.ink), name: 'Day', lines: 1 });
    const pf = pc[i % 3]!;
    tag(c, s, plats[i] ?? '', M + widths[0]! + 1 * u, y + 1.4 * u, pf, { size: 1.3, col: on(pf, '#ffffff') });
    rules(c, M + widths[0]! + widths[1]! + 1 * u, y + rh * 0.42, widths[2]! - 2 * u, 2, rh * 0.32, withAlpha(on(page, t.ink), 0.2));
    rules(c, M + widths[0]! + widths[1]! + widths[2]! + 1 * u, y + rh * 0.42, widths[3]! - 2 * u, 1, 0, withAlpha(on(page, t.ink), 0.2));
    c.path(M + w - widths[4]! / 2 - 1.4 * u, y + rh / 2 - 1.4 * u, 2.8 * u, 2.8 * u, boxesD(1, 2.8 * u, 0, 0.2 * u, 0.6 * u), withAlpha(on(page, t.ink), 0.6), 'Done box');
    hair(c, M, y + rh, w, withAlpha(on(page, t.ink), 0.15), 'Row rule', 0.08);
  });
  const by = hy + hh + 7 * rh + 5 * u, bw = (w - 4 * u) / 2, bh = H - M - 3 * u - by;
  const f1 = t.dark ? t.surface : t.bg2;
  c.rect(M, by, bw, bh, f1, 'Ideas box', { radius: 1.6 * u });
  tx(c, L(k, 'ideas', 'Ideas bank'), { x: M + 3 * u, y: by + 2.6 * u, w: bw - 6 * u, size: 2.2, face: s.y.h, color: on(f1, t.ink), name: 'Box title', lines: 1 });
  c.path(M + 3 * u, by + 8 * u, bw - 6 * u, bh - 11 * u, dotsD(bw - 6 * u, bh - 11 * u, 2.6 * u, 0.16 * u), withAlpha(on(f1, t.ink), 0.35), 'Dot grid');
  outline(c, M + bw + 4 * u, by, bw, bh, withAlpha(on(page, t.ink), 0.3), 0.12 * u, 'Dates box', 1.6 * u);
  tx(c, L(k, 'dates', 'Key dates'), { x: M + bw + 7 * u, y: by + 2.6 * u, w: bw - 6 * u, size: 2.2, face: s.y.h, color: on(page, t.ink), name: 'Box title', lines: 1 });
  const kd = pairs(k.skills);
  const n = Math.floor((bh - 10 * u) / (4.4 * u));
  for (let i = 0; i < n; i++) {
    const y = by + 9 * u + i * 4.4 * u;
    const p = kd[i];
    if (p) { tx(c, p[0], { x: M + bw + 7 * u, y, w: 10 * u, size: 1.4, face: { ...s.y.b, weight: 700 }, color: on(page, t.ink), name: 'Key date', lines: 1 }); tx(c, p[1], { x: M + bw + 18 * u, y, w: bw - 21 * u, size: 1.4, face: s.y.b, color: on(page, t.muted), name: 'Key date note', lines: 1 }); }
    c.rect(M + bw + 7 * u, y + 3.2 * u, bw - 6 * u, Math.max(1.5, 0.08 * u), withAlpha(on(page, t.ink), 0.18), 'Write line');
  }
  foot(c, s, k, M, on(page, t.muted));
  end(c, k);
}

/* 9 — Cleaning schedule: daily / weekly / monthly sections, task rows with seven tick boxes, room icons. */
export function k6PlClean(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 7 * u, w = W - 2 * M;
  const top = pHead(c, s, k, M, { fields: ['Week of'] }) + 3 * u;
  const secs = [
    { name: L(k, 's1', 'Every day'), items: list(k, 'daily'), icon: 'lucide:sparkles', col: t.accent },
    { name: L(k, 's2', 'Every week'), items: list(k, 'weekly'), icon: 'lucide:calendar', col: t.accent2 },
    { name: L(k, 's3', 'Every month'), items: list(k, 'monthly'), icon: 'lucide:house', col: mix(t.accent, t.ink, 0.3) },
  ];
  const total = secs.reduce((a, x) => a + x.items.length + 2, 0);
  const avail = H - M - 4 * u - top - 2 * 3 * u;
  const rh = Math.min(5.4 * u, avail / total);
  const tickW = 4.4 * u, tx0 = M + w - 7 * tickW;
  let y = top;
  secs.forEach((sc) => {
    const hh = rh * 1.6;
    c.rect(M, y, w, hh, sc.col, 'Section band', { radius: 1.2 * u });
    const ic = on(sc.col, '#ffffff');
    c.icon(sc.icon, M + 1.6 * u, y + (hh - 3 * u) / 2, 3 * u, ic, 'Section icon');
    const nt = tx(c, sc.name, { x: M + 6 * u, y: 0, w: w * 0.5, size: 2.2, face: s.y.h, color: ic, name: 'Section name', lines: 1 });
    nt.y = y + (hh - nt.h) / 2;
    D3.forEach((d, i) => { const dt = tx(c, d.slice(0, 1), { x: tx0 + i * tickW, y: 0, w: tickW, size: 1.5, face: s.y.l, color: ic, name: 'Weekday', align: 'center', lines: 1 }); dt.y = y + (hh - dt.h) / 2; });
    y += hh + 0.6 * u;
    sc.items.forEach((it, j) => {
      const yy = y + j * rh;
      tx(c, it, { x: M + 1.6 * u, y: yy + (rh - 2 * u) / 2, w: tx0 - M - 4 * u, size: 1.5, face: s.y.b, color: t.ink, name: 'Task', lines: 1 });
      c.path(tx0 + (tickW - 2.6 * u) / 2, yy + (rh - 2.6 * u) / 2, 6 * tickW + 2.6 * u, 2.6 * u, boxesD(7, 2.6 * u, tickW, 0.18 * u, 0.6 * u, true), withAlpha(sc.col, 0.85), 'Tick boxes');
      hair(c, M, yy + rh, w, t.line, 'Task rule', 0.06);
    });
    y += sc.items.length * rh + 3 * u;
  });
  foot(c, s, k, M, t.muted);
  end(c, k);
}

/* 10 — Year at a glance: big year + word of the year, twelve month tiles, three big goals. */
export function k6PlYear(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 1200, 0.035);
  const M = 7 * u, w = W - 2 * M;
  const yr = tx(c, L(k, 'year', '2027'), { x: M, y: M - 1 * u, w: w * 0.55, size: 15, face: s.y.h, color: t.accent, name: 'Year', lines: 1 });
  c.hug(yr);
  const hx = M + yr.w + 4 * u;
  c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: hx, y: 0, w: M + w - hx, size: 4.4 * kk, face: s.y.i, color: t.ink, name: 'Planner title', lines: 2 }),
    tx(c, k.sub ?? '', { x: hx, y: 0, w: M + w - hx, size: 1.6, face: s.y.b, color: t.muted, name: 'Planner subtitle', lines: 3 }),
  ], { y0: yr.y + 1 * u, y1: yr.y + yr.h, gap: () => [1 * u], anchor: 'middle' });
  let y = yr.y + yr.h + 3 * u;
  const wf = t.accent;
  c.rect(M, y, w, 11 * u, wf, 'Word box', { radius: 2 * u });
  tx(c, L(k, 'wordlabel', 'Word of the year'), { x: M + 3 * u, y: y + 4.4 * u, w: 26 * u, size: 1.45, face: s.y.l, color: on(wf, t.onAccent), name: 'Word label', lines: 1 });
  c.rect(M + 30 * u, y + 7.4 * u, w - 34 * u, Math.max(2, 0.14 * u), withAlpha(on(wf, t.onAccent), 0.6), 'Word line');
  y += 15 * u;
  const g = 2.2 * u, cw = (w - 2 * g) / 3, gh = 30 * u;
  const ch = (H - M - 4 * u - y - gh - g * 3) / 4;
  MONTHS.forEach((m, i) => {
    const x = M + (i % 3) * (cw + g), yy = y + Math.floor(i / 3) * (ch + g);
    const f = t.surface;
    c.rect(x, yy, cw, ch, f, 'Month tile', { radius: 1.6 * u });
    tx(c, String(i + 1).padStart(2, '0'), { x: x + cw - 9 * u, y: yy + 2 * u, w: 7 * u, size: 2.2, face: s.y.h, color: withAlpha(on(f, t.accent, 3), 0.9), name: 'Month number', align: 'right', lines: 1 });
    tx(c, m, { x: x + 2.4 * u, y: yy + 2 * u, w: cw * 0.6, size: 2.2, face: s.y.i, color: on(f, t.ink), name: 'Month', lines: 1 });
    const n = Math.max(1, Math.floor((ch - 9 * u) / (3.8 * u)));
    rules(c, x + 2.4 * u, yy + 8.6 * u, cw - 4.8 * u, n, 3.8 * u, withAlpha(on(f, t.ink), 0.2));
  });
  const gy = H - M - 4 * u - gh;
  sect(c, s, L(k, 'goals', 'Three big goals'), M, gy, w);
  numbered(c, s, 3, M, gy + 5 * u, w, 8 * u, t.accent, t.ink);
  foot(c, s, k, M, t.muted);
  end(c, k);
}

void [NONE, rr, gridD, hair, dotsD];
