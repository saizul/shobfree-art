/**
 * W4-H planners, lesson plans, school notices, timetables and 2027 calendars (A4 / A4 landscape). Original layouts:
 *   planners  h4PlanDaily, h4PlanWeekly, h4PlanMeal, h4PlanBudget (computed totals), h4PlanHabit, h4LessonPlan,
 *             h4LessonWeek
 *   notices   h4ClassTimetable, h4SchoolNotice, h4NoticeBoard (pinned paper, also square post), h4ExamSchedule
 *   calendars h4CalYearLinear (months × days strip), h4CalYearPortrait, h4CalMonthPlanner (13 pages), h4CalHalfYear
 * Calendar maths: real dates (Date.UTC), 1 Jan 2027 = Friday; weekdays start on Sunday or Monday (labels.start).
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as H from './w4h-kit.ts';
import { EN_MONTHS, daysIn, firstDow } from './print3-kit.ts';

const { pp, disc, withAlpha, mix, onColor, rectP, T, cell, vc } = H;
type Ink = H.Ink;
const P = (s?: string) => H.parts(s).filter(Boolean);
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SUBJ = ['#ffd6a5', '#caffbf', '#9bf6ff', '#bdb2ff', '#ffc6ff', '#fdffb6', '#ffadad', '#a0c4ff'];
const subjColor = (s: string) => { let h = 0; for (const ch of s.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return SUBJ[h % SUBJ.length]!; };

/** Section label with a short accent bar. Returns bottom y. */
function sec(c: Ctx, s: string, x: number, y: number, w: number, I: Ink, size = 1.9): number {
  const u = c.u;
  c.rect(x, y + 0.5 * u, 0.6 * u, size * u, I.band, 'Section marker');
  const t = T(c, s, x + 1.6 * u, y, w - 1.6 * u, size * u, I.ink, 'Section title', { role: 'label', lines: 1 });
  return t.y + t.h + 1.4 * u;
}
/** Header: big title left, small kicker, optional right block. Returns bottom y. */
function docHead(c: Ctx, k: Copy, I: Ink, M: number, style: 'line' | 'band' = 'line'): number {
  const { W, u } = c;
  if (style === 'band') {
    c.rect(0, 0, W, 16 * u, I.band, 'Header band');
    T(c, k.kicker, M, 3.6 * u, W * 0.6, 1.5 * u, I.onBand, 'Kicker', { role: 'label', lines: 1 });
    T(c, k.head, M, 6 * u, W - 2 * M, 5 * u, I.onBand, 'Title', { role: 'head', lines: 1 });
    return 20 * u;
  }
  T(c, k.kicker, M, M, W * 0.6, 1.5 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
  const t = T(c, k.head, M, M + 2.6 * u, W - 2 * M, 5 * u, I.ink, 'Title', { role: 'head', lines: 1 });
  c.rect(M, t.y + t.h + 1.6 * u, W - 2 * M, 0.25 * u, I.ink, 'Header rule');
  return t.y + t.h + 4.4 * u;
}

/* ================= PLANNERS ================= */
/* P1. Daily planner: date block, hourly schedule, top three, to-do, water + mood trackers, notes. */
export function h4PlanDaily(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  // date block
  const db = 22 * u;
  c.rect(M, M, db, db, I.band, 'Date block', { radius: 2.4 * u });
  cell(c, k.labels?.date ?? '12', M, M + 1.5 * u, db, db * 0.62, 10 * u, I.onBand, 'Day number', { role: 'head', align: 'center', lines: 1 });
  cell(c, k.labels?.month ?? 'April 2027', M, M + db * 0.62, db, db * 0.3, 1.6 * u, I.onBand, 'Month', { role: 'label', align: 'center', lines: 1 });
  T(c, k.kicker ?? 'Daily planner', M + db + 4 * u, M + 2 * u, W * 0.5, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
  T(c, k.labels?.day ?? 'Monday', M + db + 4 * u, M + 5 * u, W - 2 * M - db - 4 * u, 7 * u, I.ink, 'Weekday', { role: 'head', lines: 1 });
  T(c, k.head, M + db + 4 * u, M + 14.5 * u, W - 2 * M - db - 4 * u, 2 * u, I.muted, 'Title', { lines: 1 });
  let y = M + db + 5 * u;
  // schedule column
  const lw = (W - 2 * M) * 0.52;
  let ys = sec(c, 'Schedule', M, y, lw, I);
  const h0 = Number(k.labels?.start ?? 6), h1 = Number(k.labels?.end ?? 21), n = h1 - h0 + 1;
  const rh = (Hh - M - 5 * u - ys) / n;
  for (let i = 0; i < n; i++) {
    const hr = h0 + i, lab = `${((hr + 11) % 12) + 1} ${hr < 12 ? 'am' : 'pm'}`;
    if (i % 2 === 0) c.rect(M, ys + i * rh, lw, rh, I.soft, 'Hour band');
    cell(c, lab, M + 1 * u, ys + i * rh, 8 * u, rh, 1.5 * u, I.muted, 'Hour', { role: 'label', lines: 1 });
    c.rect(M + 10 * u, ys + (i + 1) * rh - 0.06 * u, lw - 10 * u, 0.12 * u, I.line, 'Hour line');
  }
  // right column
  const rx = M + lw + 5 * u, rw = W - M - rx;
  y = sec(c, 'Top three', rx, y, rw, I);
  const pri = P(k.labels?.prio);
  for (let i = 0; i < 3; i++) {
    c.rect(rx, y, rw, 6.4 * u, '#ffffff', 'Priority box', { radius: 1.2 * u, stroke: { c: I.line, w: 0.14 * u } });
    c.circle(rx + 3.2 * u, y + 3.2 * u, 2 * u, I.band2, 'Priority dot');
    cell(c, String(i + 1), rx + 1.2 * u, y + 1.2 * u, 4 * u, 4 * u, 1.8 * u, onColor(I.band2), 'Priority number', { role: 'head', align: 'center', lines: 1 });
    cell(c, pri[i], rx + 7 * u, y, rw - 8 * u, 6.4 * u, 1.7 * u, I.ink, 'Priority', { lines: 2 });
    y += 7.6 * u;
  }
  y = sec(c, 'To do', rx, y + 1.5 * u, rw, I);
  const todos = k.items ?? [];
  for (let i = 0; i < 8; i++) {
    H.box(c, rx, y + 0.4 * u, 2 * u, 2 * u, I.ink, 0.4 * u, 'Tick box', 0.16);
    if (todos[i]) cell(c, todos[i], rx + 3.4 * u, y - 0.4 * u, rw - 3.4 * u, 3.6 * u, 1.6 * u, I.ink, 'To-do item', { lines: 1 });
    c.rect(rx + 3.4 * u, y + 3.2 * u, rw - 3.4 * u, 0.1 * u, I.line, 'To-do line');
    y += 4.4 * u;
  }
  y = sec(c, 'Water', rx, y + 1.5 * u, rw, I);
  let d = '';
  for (let i = 0; i < 8; i++) { const cx = rx + 1.8 * u + i * (rw / 8); d += pp([[cx, y], [cx + 1.4 * u, y + 2 * u], ...H.ellPts(cx, y + 2.4 * u, 1.45 * u, 1.45 * u, 0, 16, 0, Math.PI).map(([a, b]) => [a, b] as H.Pt), [cx - 1.4 * u, y + 2 * u]]); }
  c.path(0, 0, W, Hh, d, { t: 'none' } as never, 'Water drops', { stroke: { c: I.acc, w: 0.2 * u, join: 'round' } });
  y += 6.5 * u;
  y = sec(c, 'Notes', rx, y, rw, I);
  const nl = Math.max(1, Math.floor((Hh - M - 5 * u - y) / (3.6 * u)));
  H.rules(c, rx, y + 3 * u, rw, nl, 3.6 * u, I.line);
  if (k.quote) T(c, k.quote, M, Hh - M - 2 * u, W - 2 * M, 1.5 * u, I.muted, 'Quote', { lines: 1, italic: true, align: 'center' });
}

/* P2. Weekly planner: day rows with date tabs, sidebar with goals / priorities / notes. */
export function h4PlanWeekly(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const y0 = docHead(c, k, I, M, 'band');
  T(c, k.labels?.week ?? 'Week of ____________', M, y0, W - 2 * M, 1.8 * u, I.ink, 'Week', { role: 'label', lines: 1 });
  const sw = (W - 2 * M) * 0.3, mw = W - 2 * M - sw - 4 * u;
  const days = P(k.labels?.days ?? 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday');
  const top = y0 + 4.5 * u, rh = (Hh - M - top) / days.length;
  days.forEach((dname, i) => {
    const y = top + i * rh;
    c.rect(M, y + 0.5 * u, 7 * u, rh - 1 * u, i >= 5 ? I.band2 : I.band, 'Day tab', { radius: 1.2 * u });
    const t = T(c, dname.slice(0, 3).toUpperCase(), M, 0, 7 * u, 1.9 * u, i >= 5 ? onColor(I.band2) : I.onBand, 'Day name', { role: 'head', align: 'center', lines: 1 });
    vc(t, y + rh / 2);
    c.rect(M + 8 * u, y + 0.5 * u, mw - 8 * u, rh - 1 * u, I.soft, 'Day panel', { radius: 1.2 * u });
    H.rules(c, M + 10 * u, y + rh * 0.36, mw - 12 * u, 3, rh * 0.2, I.line);
  });
  const sx = M + mw + 4 * u;
  let y = top;
  y = sec(c, 'Goals this week', sx, y, sw, I);
  y = H.checks(c, (k.items ?? []).concat(['', '', '']).slice(0, 4).map((s) => s || ' '), sx, y, sw, 1.6 * u, I.ink, I.ink, 1.6 * u, 'Goal') + 3 * u;
  y = sec(c, 'Don’t forget', sx, y, sw, I);
  c.rect(sx, y, sw, 22 * u, I.soft2, 'Sticky note', { radius: 1 * u });
  H.rules(c, sx + 2 * u, y + 5 * u, sw - 4 * u, 4, 4.2 * u, withAlpha(I.ink, 0.25));
  y += 26 * u;
  y = sec(c, 'Habits', sx, y, sw, I);
  const habits = P(k.labels?.habits ?? 'Read|Move|Water|Sleep');
  habits.forEach((h, i) => {
    const yy = y + i * 4.6 * u;
    T(c, h, sx, yy - 0.4 * u, sw * 0.38, 1.4 * u, I.ink, 'Habit', { lines: 2 });
    for (let j = 0; j < 7; j++) c.circle(sx + sw * 0.4 + j * (sw * 0.6 / 7) + 1.2 * u, yy + 1 * u, 1.1 * u, { t: 'none' } as never, 'Habit dot', { stroke: { c: I.acc, w: 0.15 * u } });
  });
  y += habits.length * 4.6 * u + 3 * u;
  y = sec(c, 'Notes', sx, y, sw, I);
  H.rules(c, sx, y + 3 * u, sw, Math.max(1, Math.floor((Hh - M - y - 3 * u) / (3.6 * u))), 3.6 * u, I.line);
  if (k.quote) { /* quote shown in header band */ T(c, k.quote, W * 0.5, 4 * u, W * 0.5 - M, 1.5 * u, I.onBand, 'Quote', { align: 'right', lines: 2, italic: true }); }
}

/* P3. Meal planner: week × meals table + grocery list by aisle. */
export function h4PlanMeal(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.photo(0, 0, W, 26 * u, 'none', undefined, {}, k.labels?.photo ?? 'food');
  c.rect(0, 0, W, 26 * u, withAlpha('#0b0b0b', 0.55), 'Photo scrim');
  T(c, k.kicker, M, 7 * u, W * 0.6, 1.6 * u, '#ffffff', 'Kicker', { role: 'label', lines: 1 });
  T(c, k.head, M, 10 * u, W * 0.7, 5.6 * u, '#ffffff', 'Title', { role: 'head', lines: 1 });
  T(c, k.labels?.week ?? 'Week of ________', M, 18 * u, W * 0.6, 1.8 * u, '#ffffff', 'Week', { lines: 1 });
  let y = 30 * u;
  const meals = P(k.labels?.cols ?? 'Breakfast|Lunch|Dinner|Snack');
  const days = P(k.labels?.days ?? 'Mon|Tue|Wed|Thu|Fri|Sat|Sun');
  const rows = days.map((d) => { const r = (k.items ?? []).find((x) => x.startsWith(d + '|')); return [d, ...meals.map((_, i) => (r ? H.parts(r)[i + 1] ?? '' : ''))]; });
  const tw = W - 2 * M, tb = Hh * 0.62;
  y = H.table(c, { x: M, y, w: tw, cols: [0.12, ...meals.map(() => 0.88 / meals.length)], head: ['', ...meals], rows, rowH: (tb - y - 5 * u) / days.length, headH: 5 * u, size: 1.6 * u, ink: I.ink, headBg: I.band, headInk: I.onBand, line: I.line, zebra: I.soft, firstBold: true, radius: 0, lines: 3 }) + 5 * u;
  y = sec(c, 'Grocery list', M, y, tw, I, 2.2);
  const groups = (k.labels?.groceries ?? 'Produce:;Dairy & eggs:;Pantry:;Other:').split(';').map((g) => { const [h, list] = g.split(':'); return { h: h!.trim(), items: (list ?? '').split(',').map((x) => x.trim()).filter(Boolean) }; });
  const gw = (tw - (groups.length - 1) * 3 * u) / groups.length;
  groups.forEach((g, i) => {
    const x = M + i * (gw + 3 * u);
    c.rect(x, y, gw, Hh - M - y, I.soft, 'Grocery card', { radius: 1.6 * u });
    T(c, g.h, x + 2 * u, y + 1.8 * u, gw - 4 * u, 1.7 * u, I.accT, 'Aisle', { role: 'label', lines: 1 });
    const n = Math.floor((Hh - M - y - 7 * u) / (3.8 * u));
    for (let j = 0; j < n; j++) {
      const yy = y + 6 * u + j * 3.8 * u;
      H.box(c, x + 2 * u, yy, 1.8 * u, 1.8 * u, I.ink, 0.3 * u, 'Tick box', 0.14);
      if (g.items[j]) cell(c, g.items[j], x + 4.8 * u, yy - 0.8 * u, gw - 6.6 * u, 3.4 * u, 1.5 * u, I.ink, 'Grocery item', { lines: 1 });
      else c.rect(x + 4.8 * u, yy + 1.8 * u, gw - 6.6 * u, 0.1 * u, I.line, 'Grocery line');
    }
  });
}

/* P4. Monthly budget: income cards, expense table with computed differences and totals, savings goal bar. */
export function h4PlanBudget(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  const cur = k.labels?.cur ?? '$';
  c.bg(I.paper);
  let y = docHead(c, k, I, M);
  T(c, k.labels?.month ?? 'Month: ____________', W - M - 40 * u, M + 3.4 * u, 40 * u, 1.7 * u, I.muted, 'Month', { align: 'right', lines: 1 });
  const inc = (k.labels?.income ?? '').split(';').filter(Boolean).map((x) => H.parts(x));
  const rows = (k.items ?? []).map((x) => H.parts(x));
  const totInc = inc.reduce((s, r) => s + H.num(r[1]), 0), totB = rows.reduce((s, r) => s + H.num(r[1]), 0), totA = rows.reduce((s, r) => s + H.num(r[2]), 0);
  // summary cards
  const cards: [string, string, string][] = [['Income', H.money(totInc, cur), I.band], ['Spent', H.money(totA, cur), I.band2], ['Left over', H.money(totInc - totA, cur), mix(I.band, '#ffffff', 0.25)]];
  const cw = (W - 2 * M - 2 * 3 * u) / 3;
  cards.forEach(([l, v, col], i) => {
    const x = M + i * (cw + 3 * u);
    c.rect(x, y, cw, 13 * u, col, 'Summary card', { radius: 2 * u });
    T(c, l, x + 2.4 * u, y + 2.2 * u, cw - 4.8 * u, 1.6 * u, onColor(col), 'Summary label', { role: 'label', lines: 1 });
    T(c, v, x + 2.4 * u, y + 5.4 * u, cw - 4.8 * u, 4.4 * u, onColor(col), 'Summary value', { role: 'head', lines: 1 });
  });
  y += 17 * u;
  y = sec(c, 'Income', M, y, W - 2 * M, I);
  y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.7, 0.3], head: ['Source', 'Amount'], rows: [...inc.map((r) => [r[0]!, H.money(H.num(r[1]), cur)]), ['Total income', H.money(totInc, cur)]], rowH: 4.4 * u, headH: 4.4 * u, size: 1.6 * u, ink: I.ink, headBg: I.soft2, headInk: I.ink, line: I.line, align: ['left', 'right'], radius: 1 * u }) + 4 * u;
  y = sec(c, 'Expenses', M, y, W - 2 * M, I);
  const er = rows.map((r) => { const b = H.num(r[1]), a = H.num(r[2]), d = b - a; return [r[0]!, H.money(b, cur), H.money(a, cur), (d < 0 ? '−' : '+') + H.money(Math.abs(d), cur)]; });
  er.push(['Total', H.money(totB, cur), H.money(totA, cur), (totB - totA < 0 ? '−' : '+') + H.money(Math.abs(totB - totA), cur)]);
  const rh = Math.min(4.4 * u, (Hh - y - 34 * u) / (er.length + 1));
  y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.4, 0.2, 0.2, 0.2], head: ['Category', 'Budget', 'Actual', 'Difference'], rows: er, rowH: rh, headH: 4.4 * u, size: 1.6 * u, ink: I.ink, headBg: I.band, headInk: I.onBand, line: I.line, zebra: I.soft, align: ['left', 'right', 'right', 'right'], radius: 1 * u }) + 5 * u;
  // savings goal
  const [gname, gtarget, gsaved] = H.parts(k.labels?.goal ?? 'Savings goal|1000|250');
  y = sec(c, `Savings goal: ${gname}`, M, y, W - 2 * M, I);
  const t = H.num(gtarget), s = H.num(gsaved), pct = t ? Math.min(1, s / t) : 0;
  c.rect(M, y, W - 2 * M, 4 * u, I.soft, 'Goal track', { radius: 2 * u });
  c.rect(M, y, Math.max(4 * u, (W - 2 * M) * pct), 4 * u, I.band, 'Goal progress', { radius: 2 * u });
  T(c, `${H.money(s, cur)} of ${H.money(t, cur)} saved (${Math.round(pct * 100)}%)`, M, y + 5.4 * u, W - 2 * M, 1.6 * u, I.muted, 'Goal note', { lines: 1 });
  y += 10 * u;
  if (y < Hh - M - 8 * u) {
    y = sec(c, 'Notes', M, y, W - 2 * M, I);
    H.rules(c, M, y + 3 * u, W - 2 * M, Math.max(1, Math.floor((Hh - M - y - 3 * u) / (3.6 * u))), 3.6 * u, I.line);
  }
}

/* P5. Habit tracker: habits × 31 days grid of circles, month title, streak legend. */
export function h4PlanHabit(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, 3 * u, Hh, I.band, 'Edge stripe');
  T(c, k.kicker, M, M, W * 0.6, 1.6 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
  const t = T(c, k.head, M, M + 2.8 * u, W * 0.62, 6 * u, I.ink, 'Title', { role: 'head', lines: 2 });
  c.rect(W - M - 34 * u, M, 34 * u, 12 * u, I.soft2, 'Month box', { radius: 2 * u });
  T(c, 'Month', W - M - 32 * u, M + 1.6 * u, 30 * u, 1.4 * u, I.muted, 'Month label', { role: 'label', lines: 1 });
  T(c, k.labels?.month ?? '__________', W - M - 32 * u, M + 4.4 * u, 30 * u, 3.6 * u, I.ink, 'Month', { role: 'head', lines: 1 });
  let y = Math.max(t.y + t.h, M + 12 * u) + 5 * u;
  const habits = k.items ?? [];
  const nd = Number(k.labels?.days ?? 31), nameW = 26 * u, gw = W - 2 * M - nameW, cw = gw / nd;
  for (let d = 0; d < nd; d++) T(c, String(d + 1), M + nameW + d * cw, y, cw, 1.3 * u, I.muted, 'Day', { align: 'center', lines: 1, role: 'body', weight: 700 });
  y += 3.4 * u;
  const rh = Math.min(7.5 * u, (Hh - M - 14 * u - y) / Math.max(habits.length + 2, 1));
  [...habits, '', ''].forEach((h, i) => {
    const yy = y + i * rh;
    if (i % 2 === 0) c.rect(M, yy, W - 2 * M, rh, I.soft, 'Habit band', { radius: 1 * u });
    if (h) cell(c, h, M + 1.4 * u, yy, nameW - 2.4 * u, rh, 1.6 * u, I.ink, 'Habit', { lines: 2 });
    else c.rect(M + 1.4 * u, yy + rh * 0.72, nameW - 3 * u, 0.1 * u, I.line, 'Habit line');
    let d = '';
    for (let j = 0; j < nd; j++) d += pp(H.ellPts(M + nameW + j * cw + cw / 2, yy + rh / 2, cw * 0.36, cw * 0.36, 0, 18)) + H.hole(H.ellPts(M + nameW + j * cw + cw / 2, yy + rh / 2, cw * 0.36 - 0.14 * u, cw * 0.36 - 0.14 * u, 0, 18));
    c.path(0, 0, W, Hh, d, withAlpha(I.acc, 0.8), 'Habit circles');
  });
  y += (habits.length + 2) * rh + 4 * u;
  const lg: [string, string][] = [['Done', I.band], ['Partly', I.band2], ['Rest day', I.line]];
  lg.forEach(([l, col], i) => {
    const x = M + i * 26 * u;
    c.circle(x + 1.4 * u, y + 1.2 * u, 1.4 * u, col, 'Legend swatch');
    T(c, l, x + 4 * u, y, 20 * u, 1.6 * u, I.ink, 'Legend label', { lines: 1 });
  });
  if (k.quote) T(c, k.quote, M, Hh - M - 3 * u, W - 2 * M, 2 * u, I.muted, 'Quote', { italic: true, lines: 2, align: 'right' });
}

/* P6. Lesson plan: info grid, objectives, materials, timed procedure table, assessment, differentiation, homework. */
export function h4LessonPlan(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, W, 2 * u, I.band, 'Top stripe');
  let y = docHead(c, k, I, M);
  const info: [string, string][] = [['Subject', k.labels?.subject ?? ''], ['Grade / class', k.labels?.grade ?? ''], ['Date', k.date ?? ''], ['Duration', k.labels?.duration ?? ''], ['Teacher', k.name ?? ''], ['Unit', k.labels?.unit ?? '']];
  const cw = (W - 2 * M) / 3;
  info.forEach(([l, v], i) => {
    const x = M + (i % 3) * cw, yy = y + Math.floor(i / 3) * 7 * u;
    c.rect(x + 0.4 * u, yy, cw - 0.8 * u, 6.2 * u, I.soft, 'Info cell', { radius: 1 * u });
    T(c, l, x + 1.8 * u, yy + 0.8 * u, cw - 3.6 * u, 1.3 * u, I.muted, 'Info label', { role: 'label', lines: 1 });
    T(c, v || ' ', x + 1.8 * u, yy + 2.9 * u, cw - 3.6 * u, 1.7 * u, I.ink, 'Info value', { role: 'head', lines: 1 });
  });
  y += 15.5 * u;
  const half = (W - 2 * M - 4 * u) / 2;
  const y1 = sec(c, 'Learning objectives', M, y, half, I);
  const b1 = H.bullets(c, k.skills ?? [], M, y1, half, 1.6 * u, I.ink, I.band, 1 * u, { lines: 2 });
  const y2 = sec(c, 'Materials', M + half + 4 * u, y, half, I);
  const b2 = H.bullets(c, k.langs ?? [], M + half + 4 * u, y2, half, 1.6 * u, I.ink, I.band2, 1 * u, { lines: 2 });
  y = Math.max(b1, b2) + 4 * u;
  y = sec(c, 'Lesson procedure', M, y, W - 2 * M, I);
  const proc = (k.items ?? []).map((r) => H.parts(r));
  const rh = Math.min(8.5 * u, (Hh - y - 46 * u) / Math.max(proc.length + 1, 1));
  y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.13, 0.22, 0.65], head: ['Time', 'Stage', 'Activity'], rows: proc.map((r) => [r[0] ?? '', r[1] ?? '', r[2] ?? '']), rowH: rh, headH: 4.4 * u, size: 1.55 * u, ink: I.ink, headBg: I.band, headInk: I.onBand, line: I.line, zebra: I.soft, firstBold: true, lines: 3, radius: 1 * u }) + 4 * u;
  const blocks: [string, string | undefined][] = [['Assessment', k.labels?.assess], ['Differentiation', k.labels?.diff], ['Homework', k.labels?.home]];
  const bw = (W - 2 * M - 2 * 3 * u) / 3, bh = Hh - M - 6 * u - y;
  blocks.forEach(([h, txt], i) => {
    const x = M + i * (bw + 3 * u);
    c.rect(x, y, bw, bh, '#ffffff', 'Note card', { radius: 1.4 * u, stroke: { c: I.line, w: 0.14 * u } });
    c.rect(x, y, bw, 0.8 * u, i === 1 ? I.band2 : I.band, 'Note card accent');
    T(c, h, x + 2 * u, y + 2.2 * u, bw - 4 * u, 1.6 * u, I.accT, 'Note title', { role: 'label', lines: 1 });
    if (txt) T(c, txt, x + 2 * u, y + 5.4 * u, bw - 4 * u, 1.5 * u, I.ink, 'Note text', { lines: 7, maxH: bh - 7 * u });
  });
  T(c, k.labels?.reflect ?? 'Reflection: what worked, what to change next time?', M, Hh - M - 3 * u, W - 2 * M, 1.4 * u, I.muted, 'Reflection prompt', { italic: true, lines: 1 });
}

/* P7. Teacher's weekly lesson planner: 5 day columns, period blocks with subject chips and writing lines. */
export function h4LessonWeek(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const y0 = docHead(c, k, I, M, 'band');
  T(c, k.labels?.week ?? 'Week of ____________', M, y0, W * 0.5, 1.7 * u, I.ink, 'Week', { role: 'label', lines: 1 });
  T(c, k.name, W * 0.5, y0, W * 0.5 - M, 1.7 * u, I.muted, 'Teacher', { align: 'right', lines: 1 });
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const per = (k.items ?? []).map((r) => H.parts(r));
  const tw = 11 * u, x0 = M + tw, cw = (W - M - x0) / 5, top = y0 + 4.5 * u;
  days.forEach((d, i) => {
    c.rect(x0 + i * cw + 0.3 * u, top, cw - 0.6 * u, 4.4 * u, I.band, 'Day header', { radius: 1 * u });
    cell(c, d, x0 + i * cw, top, cw, 4.4 * u, 1.6 * u, I.onBand, 'Day', { role: 'label', align: 'center', lines: 1 });
  });
  const y1 = top + 5.4 * u, rh = (Hh - M - 10 * u - y1) / Math.max(per.length, 1);
  per.forEach((r, j) => {
    const y = y1 + j * rh;
    const [pl, pt] = (r[0] ?? '').split(' ');
    T(c, pl, M, y + 0.8 * u, tw - 1 * u, 1.7 * u, I.ink, 'Period', { role: 'head', lines: 1 });
    T(c, pt, M, y + 3.4 * u, tw - 1 * u, 1.3 * u, I.muted, 'Period time', { lines: 1 });
    for (let i = 0; i < 5; i++) {
      const subj = r[i + 1] ?? '', x = x0 + i * cw;
      const brk = subj.startsWith('*');
      c.rect(x + 0.3 * u, y + 0.3 * u, cw - 0.6 * u, rh - 0.6 * u, brk ? I.soft2 : '#ffffff', 'Period cell', { radius: 1 * u, stroke: { c: I.line, w: 0.12 * u } });
      if (brk) { cell(c, subj.slice(1), x, y, cw, rh, 1.5 * u, I.ink, 'Break', { role: 'label', align: 'center', lines: 1 }); continue; }
      if (subj) {
        const [, st] = H.pill(c, subj, { x: x + 1.2 * u, y: y + 1.1 * u, size: 1.3 * u, bg: subjColor(subj), color: '#1f2937', name: 'Subject', maxW: cw - 3 * u, padX: 0.8 * u, padY: 0.4 * u, role: 'head' });
        H.rules(c, x + 1.2 * u, st.y + st.h + 2.6 * u, cw - 2.4 * u, Math.max(1, Math.floor((y + rh - st.y - st.h - 2.6 * u) / (2.6 * u))), 2.6 * u, I.line);
      }
    }
  });
  T(c, k.labels?.foot ?? 'Notes · duties · meetings: ____________________________________________', M, Hh - M - 3 * u, W - 2 * M, 1.4 * u, I.muted, 'Footer', { lines: 1 });
}

/* ================= NOTICES & SCHEDULES ================= */
/* N1. Class timetable: periods × weekdays with colour-coded subject tiles, full-width break rows. */
export function h4ClassTimetable(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  // header with class badge
  c.rect(0, 0, W, 22 * u, I.band, 'Header band');
  c.path(0, 18 * u, W, 6 * u, H.waveBand(W, 6 * u, 1.4 * u, 3), I.paper, 'Header wave');
  T(c, k.kicker, M, 4 * u, W * 0.6, 1.6 * u, I.onBand, 'Kicker', { role: 'label', lines: 1 });
  T(c, k.head, M, 6.8 * u, W * 0.66, 5.6 * u, I.onBand, 'Title', { role: 'head', lines: 1 });
  T(c, k.brand, M, 13.6 * u, W * 0.6, 1.7 * u, I.onBand, 'School', { lines: 1 });
  c.circle(W - M - 9 * u, 10 * u, 9 * u, '#ffffff', 'Class badge');
  cell(c, k.labels?.cls ?? '4B', W - M - 17 * u, 3 * u, 16 * u, 10 * u, 5.4 * u, I.ink, 'Class', { role: 'head', align: 'center', lines: 1 });
  T(c, 'Class', W - M - 17 * u, 12.6 * u, 16 * u, 1.4 * u, I.muted, 'Class label', { role: 'label', align: 'center', lines: 1 });
  const days = P(k.labels?.days ?? 'Mon|Tue|Wed|Thu|Fri');
  const rows = (k.items ?? []).map((r) => H.parts(r));
  const tw = 13 * u, x0 = M + tw, cw = (W - M - x0) / days.length, top = 27 * u;
  days.forEach((d, i) => cell(c, d, x0 + i * cw, top, cw, 4 * u, 1.9 * u, I.accT, 'Weekday', { role: 'label', align: 'center', lines: 1 }));
  const y1 = top + 5 * u, rh = (Hh - M - 8 * u - y1) / Math.max(rows.length, 1);
  rows.forEach((r, j) => {
    const y = y1 + j * rh;
    cell(c, r[0], M, y, tw - 1 * u, rh, 1.5 * u, I.muted, 'Time', { role: 'label', lines: 2 });
    if (r[1]?.startsWith('*')) {
      c.rect(x0 + 0.4 * u, y + 0.4 * u, W - M - x0 - 0.8 * u, rh - 0.8 * u, withAlpha(I.band, 0.12), 'Break row', { radius: 1.4 * u });
      cell(c, r[1].slice(1), x0, y, W - M - x0, rh, 1.9 * u, I.ink, 'Break', { role: 'label', align: 'center', lines: 1 });
      return;
    }
    days.forEach((_, i) => {
      const s = r[i + 1] ?? '';
      if (!s) return;
      const col = subjColor(s);
      c.rect(x0 + i * cw + 0.4 * u, y + 0.4 * u, cw - 0.8 * u, rh - 0.8 * u, col, 'Subject tile', { radius: 1.4 * u });
      cell(c, s, x0 + i * cw + 1 * u, y, cw - 2 * u, rh, 1.75 * u, '#1f2937', 'Subject', { role: 'head', align: 'center', lines: 2 });
    });
  });
  T(c, k.note, M, Hh - M - 3 * u, W - 2 * M, 1.5 * u, I.muted, 'Note', { lines: 1 });
}

/* N2. Formal school notice: centred crest + school name, NOTICE band, reference/date, body, key-facts box, signature. */
export function h4SchoolNotice(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 9 * u, I = H.inks(c, k);
  c.bg(I.paper);
  H.box(c, 3 * u, 3 * u, W - 6 * u, Hh - 6 * u, I.band, 0, 'Page border', 0.3);
  H.badge(c, W / 2 - 6 * u, M, 12 * u, I.band, I.onBand, k.icon ?? 'lucide:graduation-cap', 'School crest', 'shield');
  let y = M + 15 * u;
  const bt = T(c, k.brand, M, y, W - 2 * M, 3.6 * u, I.ink, 'School name', { role: 'head', align: 'center', lines: 2 });
  y = bt.y + bt.h + 0.8 * u;
  const ad = T(c, k.labels?.addr, M, y, W - 2 * M, 1.5 * u, I.muted, 'Address', { align: 'center', lines: 2 });
  y = ad.y + ad.h + 3 * u;
  c.rect(M, y, W - 2 * M, 5.4 * u, I.band, 'Notice band');
  cell(c, k.kicker ?? 'NOTICE', M, y, W - 2 * M, 5.4 * u, 2.4 * u, I.onBand, 'Notice label', { role: 'label', align: 'center', lines: 1, ls: 0.4 });
  y += 8 * u;
  T(c, k.labels?.ref ? `Ref: ${k.labels.ref}` : '', M, y, (W - 2 * M) / 2, 1.6 * u, I.muted, 'Reference', { lines: 1 });
  T(c, k.date ? `Date: ${k.date}` : '', W / 2, y, (W - 2 * M) / 2, 1.6 * u, I.muted, 'Date', { align: 'right', lines: 1 });
  y += 4.6 * u;
  const ht = T(c, k.head, M, y, W - 2 * M, 3 * u, I.ink, 'Subject', { role: 'head', lines: 2 });
  y = ht.y + ht.h + 2.6 * u;
  const bd = T(c, k.body, M, y, W - 2 * M, 1.75 * u, I.ink, 'Notice text', { lines: 14, lineH: 1.55 });
  y = bd.y + bd.h + 3.4 * u;
  const facts = (k.items ?? []).map((x) => H.parts(x));
  if (facts.length) {
    const fh = facts.length * 4.6 * u + 3 * u;
    c.rect(M, y, W - 2 * M, fh, I.soft, 'Key facts box', { radius: 1.4 * u });
    c.rect(M, y, 0.8 * u, fh, I.band, 'Key facts accent');
    facts.forEach(([a, b], i) => {
      T(c, a, M + 3 * u, y + 1.8 * u + i * 4.6 * u, 26 * u, 1.65 * u, I.accT, 'Fact label', { role: 'label', lines: 1 });
      T(c, b, M + 30 * u, y + 1.8 * u + i * 4.6 * u, W - 2 * M - 33 * u, 1.65 * u, I.ink, 'Fact', { lines: 1 });
    });
    y += fh + 4 * u;
  }
  const sy = Math.max(y + 6 * u, Hh - M - 16 * u);
  c.rect(W - M - 40 * u, sy, 40 * u, 0.14 * u, I.ink, 'Signature line');
  T(c, k.labels?.sig, W - M - 40 * u, sy + 1.2 * u, 40 * u, 1.8 * u, I.ink, 'Signatory', { role: 'head', lines: 1 });
  T(c, k.labels?.sigr, W - M - 40 * u, sy + 4 * u, 40 * u, 1.5 * u, I.muted, 'Signatory role', { lines: 1 });
  T(c, [k.phone, k.email, k.web].filter(Boolean).join('  ·  '), M, Hh - M - 1 * u, W - 2 * M, 1.4 * u, I.muted, 'Contact', { align: 'center', lines: 1 });
}

/* N3. Notice-board poster: pinned paper sheet on colour, date tile, title, details, bring-list, CTA. */
export function h4NoticeBoard(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const sq = Hh / W < 1.2;
  const bg = pal.dark ? pal.bg : pal.accent;
  c.bg(bg);
  let dots = '';
  for (let x = 2 * u; x < W; x += 4 * u) for (let y = 2 * u; y < Hh; y += 4 * u) dots += disc(x, y, 0.25 * u, 8);
  c.path(0, 0, W, Hh, dots, withAlpha(onColor(bg), 0.12), 'Board texture');
  const px = sq ? 8 * u : 7 * u, py = sq ? 9 * u : 9 * u, pw = W - 2 * px, ph = Hh - py - (sq ? 7 * u : 7 * u);
  c.rect(px + 0.8 * u, py + 1.2 * u, pw, ph, withAlpha('#000000', 0.18), 'Paper shadow', { rot: -1 });
  c.rect(px, py, pw, ph, '#fffdf8', 'Paper', { rot: -1 });
  c.circle(W / 2, py + 1 * u, 2.4 * u, pal.dark ? pal.accent : pal.accent2, 'Pin');
  c.circle(W / 2 - 0.6 * u, py + 0.4 * u, 0.8 * u, withAlpha('#ffffff', 0.7), 'Pin shine');
  const ink = H.read(pal.dark ? pal.bg : pal.ink, '#fffdf8', 7), acc = H.read(pal.accent, '#fffdf8', 4.6), muted = H.read(pal.muted, '#fffdf8', 4.6);
  const x = px + 6 * u, w = pw - 12 * u;
  let y = py + 6 * u;
  // date tile
  const dt = sq ? 17 * u : 16 * u;
  c.rect(x, y, dt, dt * 1.1, acc, 'Date tile', { radius: 1.6 * u });
  cell(c, k.labels?.month ?? 'JUN', x, y + 0.6 * u, dt, dt * 0.32, 2.2 * u, onColor(acc), 'Date month', { role: 'label', align: 'center', lines: 1 });
  cell(c, k.labels?.day ?? '14', x, y + dt * 0.32, dt, dt * 0.72, 7 * u, onColor(acc), 'Date day', { role: 'head', align: 'center', lines: 1 });
  const kt = T(c, k.kicker, x + dt + 4 * u, y + 0.6 * u, w - dt - 4 * u, 2 * u, acc, 'Kicker', { role: 'label', lines: 2 });
  T(c, k.head, x + dt + 4 * u, kt.y + kt.h + 1 * u, w - dt - 4 * u, (sq ? 6.4 : 6) * u, ink, 'Title', { role: 'head', lines: 3, maxH: dt * 1.1 - kt.h - 1 * u });
  y += dt * 1.1 + 4 * u;
  const st = T(c, k.sub, x, y, w, 2.4 * u, muted, 'Message', { lines: sq ? 3 : 5 });
  y = st.y + st.h + 3 * u;
  const det = H.parts(k.place ? `${k.time ?? ''}|${k.place}` : k.time).filter(Boolean);
  const rows: [string, string][] = [];
  if (k.time) rows.push(['lucide:clock', k.time]);
  if (k.place) rows.push(['lucide:map-pin', k.place]);
  void det;
  rows.forEach(([ic, s]) => {
    c.icon(ic, x, y + 0.1 * u, 2.6 * u, acc, 'Detail icon');
    const t = T(c, s, x + 4 * u, y, w - 4 * u, 2.2 * u, ink, 'Detail', { role: 'head', lines: 2 });
    y = t.y + t.h + 1.6 * u;
  });
  if (k.items?.length) {
    y += 1.4 * u;
    T(c, k.labels?.listHead ?? 'Please bring', x, y, w, 1.8 * u, acc, 'List title', { role: 'label', lines: 1 });
    y += 4 * u;
    const cols = sq ? 2 : 1, cw = w / cols;
    const n = k.items.length, per = Math.ceil(n / cols);
    let yb = y;
    for (let ci = 0; ci < cols; ci++) yb = Math.max(yb, H.bullets(c, k.items.slice(ci * per, ci * per + per), x + ci * cw, y, cw - 2 * u, 2 * u, ink, acc, 1 * u, { lines: 2 }));
    y = yb + 3 * u;
  }
  if (k.cta) H.pill(c, k.cta, { x, y: Math.min(y, py + ph - 12 * u), size: 2 * u, bg: acc, color: onColor(acc), name: 'Call to action' });
  T(c, k.brand, x, py + ph - 5 * u, w, 1.6 * u, muted, 'Organiser', { lines: 1, align: 'right' });
}

/* N4. Exam / event schedule: stacked date tiles with subject, time and room. */
export function h4ExamSchedule(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 8 * u, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, W * 0.34, Hh, I.band, 'Side panel');
  c.path(0, Hh * 0.62, W * 0.34, Hh * 0.38, H.shapesField(W * 0.34, Hh * 0.38, c.r, 26, 2.4 * u), withAlpha(I.onBand, 0.14), 'Panel shapes');
  c.icon(k.icon ?? 'lucide:pencil-line', M, M, 9 * u, I.onBand, 'Panel icon');
  H.stack(c, M, W * 0.34 - 2 * M, M + 14 * u, Hh * 0.62, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: I.onBand, name: 'Kicker', lines: 2 },
    { s: k.head, size: 5.2 * u, role: 'head', color: I.onBand, name: 'Title', lines: 4, gap: 1.6 },
    { s: k.sub, size: 1.8 * u, color: I.onBand, name: 'Intro', lines: 8, gap: 2.4 },
    { s: k.brand, size: 1.6 * u, color: I.onBand, name: 'School', lines: 3, gap: 4 },
  ], { align: 'left', anchor: 'top' });
  const rows = (k.items ?? []).map((r) => H.parts(r));
  const x0 = W * 0.34 + 5 * u, w = W - M - x0, top = M, rh = Math.min(15 * u, (Hh - 2 * M - 10 * u) / Math.max(rows.length, 1));
  rows.forEach(([date, subj, time, room], i) => {
    const y = top + i * rh;
    const [d1, d2] = (date ?? '').split(' ');
    c.rect(x0, y, 11 * u, rh - 2 * u, i % 2 ? I.band2 : I.soft2, 'Date tile', { radius: 1.4 * u });
    cell(c, d1, x0, y + 0.6 * u, 11 * u, (rh - 2 * u) * 0.38, 1.4 * u, I.ink, 'Weekday', { role: 'label', align: 'center', lines: 1 });
    cell(c, (date ?? '').split(' ').slice(1).join(' ') || d2, x0, y + (rh - 2 * u) * 0.36, 11 * u, (rh - 2 * u) * 0.6, 2.2 * u, I.ink, 'Date', { role: 'head', align: 'center', lines: 2 });
    T(c, subj, x0 + 14 * u, y + 1.2 * u, w - 14 * u, 2.6 * u, I.ink, 'Subject', { role: 'head', lines: 1 });
    T(c, [time, room].filter(Boolean).join('   ·   '), x0 + 14 * u, y + 5.4 * u, w - 14 * u, 1.65 * u, I.muted, 'Time and room', { lines: 1 });
    c.rect(x0 + 14 * u, y + rh - 1 * u, w - 14 * u, 0.12 * u, I.line, 'Row rule');
  });
  if (k.note) {
    const ny = Hh - M - 8 * u;
    c.rect(x0, ny, w, 8 * u, I.soft, 'Note box', { radius: 1.4 * u });
    c.icon('lucide:info', x0 + 2 * u, ny + 2.4 * u, 3.2 * u, I.acc, 'Note icon');
    cell(c, k.note, x0 + 7 * u, ny, w - 9 * u, 8 * u, 1.55 * u, I.ink, 'Note', { lines: 3 });
  }
}

/* ================= CALENDARS 2027 ================= */
const Y = 2027;
const startOf = (k: Copy) => Number(k.labels?.start ?? 1);
/* C1. Linear year: 12 month rows × 31 day columns with weekday letters; weekends shaded. */
export function h4CalYearLinear(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const t = T(c, k.head ?? '2027', M, M - 1 * u, W * 0.4, 9 * u, I.ink, 'Year', { role: 'head', lines: 1 });
  T(c, k.kicker, M + W * 0.42, M + 1 * u, W - 2 * M - W * 0.42, 1.8 * u, I.accT, 'Kicker', { role: 'label', align: 'right', lines: 1 });
  T(c, k.sub, M + W * 0.42, M + 4.4 * u, W - 2 * M - W * 0.42, 1.6 * u, I.muted, 'Subtitle', { align: 'right', lines: 2 });
  const top = t.y + t.h + 3 * u, lw = 12 * u, gw = W - 2 * M - lw, cw = gw / 31;
  for (let d = 0; d < 31; d++) T(c, String(d + 1), M + lw + d * cw, top, cw, 1.3 * u, I.muted, 'Day number', { role: 'label', align: 'center', lines: 1 });
  const y1 = top + 3 * u, rh = (Hh - M - 4 * u - y1) / 12;
  const wk = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  for (let m = 0; m < 12; m++) {
    const y = y1 + m * rh;
    if (m % 2 === 0) c.rect(M, y, W - 2 * M, rh, I.soft, 'Month band');
    cell(c, EN_MONTHS[m]!.slice(0, 3).toUpperCase(), M + 1 * u, y, lw - 2 * u, rh, 1.9 * u, I.ink, 'Month', { role: 'head', lines: 1 });
    const n = daysIn(Y, m), f = firstDow(Y, m);
    let sh = '';
    for (let d = 0; d < n; d++) {
      const dow = (f + d) % 7;
      if (dow === 0 || dow === 6) sh += pp(rectP(M + lw + d * cw + 0.15 * u, y + 0.3 * u, cw - 0.3 * u, rh - 0.6 * u));
    }
    c.path(0, 0, W, Hh, sh, withAlpha(I.band, 0.18), 'Weekend shading');
    for (let d = 0; d < n; d++) {
      const dow = (f + d) % 7;
      cell(c, wk[dow], M + lw + d * cw, y, cw, rh * 0.5, 1.3 * u, dow === 0 || dow === 6 ? H.read(I.accT, mix(m % 2 === 0 ? I.soft : I.paper, I.band, 0.18), 4.6) : H.read(I.muted, I.soft, 4.6), 'Weekday letter', { role: 'label', align: 'center', lines: 1 });
    }
    c.rect(M + lw, y + rh - 0.06 * u, gw, 0.12 * u, I.line, 'Row rule');
  }
  T(c, k.brand, M, Hh - M - 0.5 * u, W - 2 * M, 1.3 * u, I.muted, 'Footer', { lines: 1, align: 'right' });
}

/* C2. Year on A4 portrait: vertical year band on the left, 12 months in 3 × 4, notes strip. */
export function h4CalYearPortrait(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 6 * u, I = H.inks(c, k);
  c.bg(I.paper);
  const bw = 16 * u;
  c.rect(0, 0, bw, Hh, I.band, 'Year band');
  const yr = T(c, k.head ?? '2027', 0, 0, Hh * 0.5, 13 * u, I.onBand, 'Year', { role: 'head', lines: 1, align: 'center' });
  yr.rot = -90;
  yr.x = Math.round(bw / 2 - yr.w / 2); yr.y = Math.round(Hh / 2 - yr.h / 2);
  T(c, k.kicker, bw + M, M - 1 * u, W - bw - 2 * M, 1.7 * u, I.accT, 'Kicker', { role: 'label', lines: 1 });
  T(c, k.sub, bw + M, M + 2 * u, W - bw - 2 * M, 2.6 * u, I.ink, 'Subtitle', { role: 'head', lines: 1 });
  const x0 = bw + M, gw = W - x0 - M, top = M + 8 * u, gap = 3 * u, cols = 3, rows = 4;
  const mw = (gw - (cols - 1) * gap) / cols, mh = (Hh - top - M - 12 * u - (rows - 1) * gap) / rows;
  for (let m = 0; m < 12; m++) {
    const x = x0 + (m % cols) * (mw + gap), y = top + Math.floor(m / cols) * (mh + gap);
    c.rect(x, y, mw, mh, m % 2 ? '#ffffff' : I.soft, 'Month card', { radius: 1.4 * u, ...(m % 2 ? { stroke: { c: I.line, w: 0.12 * u } } : {}) });
    H.month(c, { year: Y, month: m, x: x + 1.4 * u, y: y + 1.4 * u, w: mw - 2.8 * u, h: mh - 2.8 * u, start: startOf(k), bangla: false, ink: I.ink, muted: I.muted, acc: I.accT, weekend: [0, 6], head: EN_MONTHS[m], headSize: 2.2 * u, headColor: I.ink, numSize: 1.4 * u, wdSize: 1.25 * u, wdLetters: true, markHolidays: false, rows6: true });
  }
  const ny = Hh - M - 9 * u;
  T(c, 'Notes', x0, ny, 20 * u, 1.5 * u, I.accT, 'Notes label', { role: 'label', lines: 1 });
  H.rules(c, x0, ny + 4.4 * u, gw, 2, 3.6 * u, I.line);
}

/* C3. Monthly planner calendar: cover + 12 pages, left column (month name, goals, notes, next-month mini), big grid. */
export function h4CalMonthPlanner(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 6 * u, I = H.inks(c, k);
  // cover
  c.page.name = 'Cover';
  c.bg(I.band);
  c.path(0, 0, W, Hh, H.shapesField(W, Hh, c.r, 40, 5 * u, { x: W * 0.08, y: Hh * 0.2, w: W * 0.6, h: Hh * 0.6 }), withAlpha(I.onBand, 0.16), 'Cover shapes');
  H.stack(c, W * 0.08, W * 0.6, Hh * 0.18, Hh * 0.82, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: I.onBand, name: 'Kicker', lines: 1 },
    { s: k.head ?? '2027', size: 26 * u, role: 'head', color: I.onBand, name: 'Year', lines: 1, gap: 1 },
    { s: k.sub, size: 3 * u, color: I.onBand, name: 'Subtitle', lines: 2, gap: 1 },
    { s: k.brand, size: 1.8 * u, role: 'label', color: I.onBand, name: 'Brand', lines: 1, gap: 4 },
  ], { align: 'left', anchor: 'middle' });
  const st = startOf(k);
  for (let m = 0; m < 12; m++) {
    c.newPage(EN_MONTHS[m]!);
    c.bg(I.paper);
    const lw = W * 0.25;
    c.rect(0, 0, lw, Hh, I.soft, 'Side column');
    T(c, String(m + 1).padStart(2, '0'), M, M - 1 * u, lw - 2 * M, 3 * u, I.accT, 'Month number', { role: 'head', lines: 1 });
    const mt = T(c, EN_MONTHS[m], M, M + 3 * u, lw - 2 * M, 6 * u, I.ink, 'Month', { role: 'head', lines: 1 });
    T(c, String(Y), M, mt.y + mt.h + 0.4 * u, lw - 2 * M, 2 * u, I.muted, 'Year', { role: 'label', lines: 1 });
    let y = mt.y + mt.h + 6 * u;
    y = sec(c, 'Goals', M, y, lw - 2 * M, I);
    y = H.checks(c, [' ', ' ', ' '], M, y, lw - 2 * M, 1.6 * u, I.ink, I.ink, 1.8 * u, 'Goal') + 4 * u;
    y = sec(c, 'Notes', M, y, lw - 2 * M, I);
    const nmh = 26 * u, nl = Math.max(1, Math.floor((Hh - M - nmh - 4 * u - y) / (3.4 * u)));
    H.rules(c, M, y + 3 * u, lw - 2 * M, nl, 3.4 * u, I.line);
    const nm = (m + 1) % 12;
    H.month(c, { year: m === 11 ? Y + 1 : Y, month: nm, x: M, y: Hh - M - nmh, w: lw - 2 * M, h: nmh, start: st, bangla: false, ink: I.ink, muted: I.muted, acc: I.accT, weekend: [0, 6], head: `${EN_MONTHS[nm]} ${m === 11 ? Y + 1 : ''}`.trim(), headSize: 1.7 * u, headColor: I.muted, numSize: 1.3 * u, wdSize: 1.25 * u, wdLetters: true, markHolidays: false });
    H.month(c, { year: Y, month: m, x: lw + 3 * u, y: M - 1 * u, w: W - lw - 3 * u - M, h: Hh - 2 * M + 1 * u, start: st, bangla: false, ink: I.ink, muted: I.muted, acc: I.accT, weekend: [0, 6], numSize: 2 * u, wdSize: 1.6 * u, markHolidays: false, rows6: true, boxes: { fill: '#ffffff', line: I.line, radius: 0.6 * u, pad: 0.5 * u, numAlign: 'left' } });
  }
}

/* C4. Half-year calendar: 2 A4 portrait pages (Jan–Jun, Jul–Dec), photo header, 2 × 3 months. */
export function h4CalHalfYear(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, M = 7 * u, I = H.inks(c, k);
  const photos = H.parts(k.labels?.photos ?? 'nature|mountain');
  for (let p = 0; p < 2; p++) {
    if (p) c.newPage('July – December'); else c.page.name = 'January – June';
    c.bg(I.paper);
    const ph = Hh * 0.3;
    c.photo(0, 0, W, ph, 'none', undefined, {}, photos[p] ?? photos[0]);
    c.rect(0, ph - 15 * u, W, 15 * u, withAlpha('#0b0b0b', 0.66), 'Photo scrim');
    T(c, k.head ?? '2027', M, ph - 12.5 * u, W * 0.5, 9 * u, '#ffffff', 'Year', { role: 'head', lines: 1 });
    T(c, p ? 'July – December' : 'January – June', W * 0.45, ph - 7.4 * u, W * 0.55 - M, 2.2 * u, '#ffffff', 'Half label', { role: 'label', align: 'right', lines: 1 });
    c.rect(0, ph, W, 1 * u, I.band, 'Accent strip');
    const top = ph + 5 * u, gap = 4 * u, mw = (W - 2 * M - gap) / 2, mh = (Hh - top - M - 6 * u - 2 * gap) / 3;
    for (let i = 0; i < 6; i++) {
      const m = p * 6 + i, x = M + (i % 2) * (mw + gap), y = top + Math.floor(i / 2) * (mh + gap);
      H.month(c, { year: Y, month: m, x, y, w: mw, h: mh, start: startOf(k), bangla: false, ink: I.ink, muted: I.muted, acc: I.accT, weekend: [0, 6], head: EN_MONTHS[m], headSize: 2.6 * u, headColor: I.accT, numSize: 1.7 * u, wdSize: 1.35 * u, markHolidays: false, rows6: true });
    }
    T(c, k.brand, M, Hh - M - 1 * u, W - 2 * M, 1.4 * u, I.muted, 'Footer', { lines: 1, align: 'center' });
  }
}
