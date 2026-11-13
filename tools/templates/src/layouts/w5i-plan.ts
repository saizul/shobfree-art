/**
 * W5-I lesson plans & class schedules (A4 portrait + landscape): classic lesson plan, six-card lesson plan, weekly
 * planner grid, colour-coded class timetable, daily teacher planner, unit plan, student week (day bands), term overview.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { inks, faces, bold, badgeNum, ansLines, pillLabel, crest, T, vmid, bot, outline, hr, lab, sp, mix, inkOn, contrast, type Ink, type Faces } from './w5i-kit.ts';

const rows = (s: string | undefined) => sp(s, ';').filter(Boolean).map((r) => sp(r));
/** Subject colour: stable tint from a small classroom set. */
const SUBJ = ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca', '#ddd6fe', '#fed7aa', '#a5f3fc', '#fbcfe8', '#d9f99d', '#e5e7eb'];
function subjCol(name: string, map: Map<string, string>) {
  const key = name.toLowerCase();
  if (!map.has(key)) map.set(key, SUBJ[map.size % SUBJ.length]!);
  return map.get(key)!;
}
const ICONS: Record<string, string> = {
  math: 'lucide:calculator', maths: 'lucide:calculator', reading: 'lucide:book-open', english: 'lucide:book-open', writing: 'lucide:pencil', science: 'lucide:flask-conical',
  art: 'lucide:palette', music: 'lucide:list-music', pe: 'lucide:volleyball', history: 'lucide:landmark', geography: 'lucide:globe', computing: 'lucide:laptop',
  spanish: 'lucide:languages', french: 'lucide:languages', lunch: 'lucide:utensils', break: 'lucide:coffee', assembly: 'lucide:users', library: 'lucide:library', drama: 'lucide:drama', health: 'lucide:heart-pulse',
};
const iconFor = (s: string) => ICONS[s.toLowerCase().split(/[\s&]/)[0]!] ?? 'lucide:book';

/** Header for planning documents: coloured band with crest, title, sub; info row of label: value pairs. Returns bottom y. */
function planHead(c: Ctx, k: Copy, I: Ink, f: Faces, M: number, style: 'band' | 'line' | 'block' = 'band'): number {
  const u = c.u, W = c.W;
  let y: number;
  if (style === 'band') {
    const t = T(c, k.head, M + 9 * u, M * 0.7, W - 2 * M - 9 * u, 3.8 * u, I.onBand, { name: 'Title', face: f.hf, lines: 1 });
    let yy = bot(t) + 0.4 * u;
    if (k.sub) { const s = T(c, k.sub, M + 9 * u, yy, W - 2 * M - 9 * u, 1.5 * u, I.onBand, { name: 'Subtitle', face: f.bf, lines: 1 }); yy = bot(s); }
    const bh = yy + M * 0.6;
    const band = c.rect(0, 0, W, bh, I.band, 'Header band');
    c.rect(0, bh, W, 0.6 * u, I.band2, 'Header accent');
    c.drop(band); c.page.objects.unshift(band);
    crest(c, M, M * 0.7, 6.6 * u, I.onBand, I.band, 'School crest');
    y = bh + 2.4 * u;
  } else if (style === 'block') {
    const bw = 1.6 * u;
    c.rect(M, M, bw, 6.4 * u, I.band, 'Title marker');
    const kk = T(c, k.kicker ?? '', M + bw + 1.6 * u, M - 0.2 * u, W * 0.5, 1.4 * u, I.accT, { name: 'Kicker', face: f.lf, lines: 1 });
    const t = T(c, k.head, M + bw + 1.6 * u, bot(kk) + 0.2 * u, W - 2 * M - 30 * u, 3.6 * u, I.ink, { name: 'Title', face: f.hf, lines: 1 });
    if (k.brand) { const b = T(c, k.brand, W - M - 28 * u, M, 28 * u, 1.5 * u, I.muted, { name: 'School', face: bold(f.bf), align: 'right', lines: 1 }); void b; }
    y = Math.max(bot(t), M + 6.4 * u) + 2 * u;
  } else {
    const t = T(c, k.head, M, M, W - 2 * M - 30 * u, 4.2 * u, I.ink, { name: 'Title', face: f.hf, lines: 1 });
    if (k.sub) T(c, k.sub, M, bot(t) + 0.3 * u, W - 2 * M - 30 * u, 1.5 * u, I.muted, { name: 'Subtitle', face: f.bf, lines: 1 });
    if (k.brand) { const p = pillLabel(c, k.brand, W - M, M + 0.6 * u, 1.4 * u, I.band, f.lf, { name: 'School' }); const dx = W - M - (p[0]!.x + p[0]!.w); for (const o of p) o.x += dx; }
    y = M + 8 * u;
    hr(c, M, y, W - 2 * M, I.ink, Math.max(3, 0.18 * u), 'Header rule');
    y += 1.8 * u;
  }
  // info row
  const info = sp(lab(k, 'info'), '|').filter(Boolean);
  if (info.length) {
    const w = (W - 2 * M) / info.length;
    info.forEach((s, i) => {
      const [a, b] = s.split(':').map((x) => x.trim());
      const x = M + i * w;
      const l = T(c, a ?? '', x, y, w - 1.6 * u, 1.2 * u, I.muted, { name: 'Info label', face: f.lf, lines: 1 });
      const v = T(c, b ?? '', x, bot(l) + 0.2 * u, w - 1.6 * u, 1.6 * u, I.ink, { name: 'Info value', face: bold(f.bf), lines: 1 });
      hr(c, x, bot(v) + 0.5 * u, w - 1.6 * u, I.line, Math.max(2, 0.1 * u), 'Info line');
    });
    y += 5.6 * u;
  }
  return y;
}
/** Small section title with a coloured square. Returns bottom y. */
function sec(c: Ctx, s: string, x: number, y: number, w: number, I: Ink, f: Faces, size = 1.7): number {
  const u = c.u;
  c.rect(x, y + 0.35 * u, 1.1 * u, 1.1 * u, I.band, 'Section marker', { radius: 0.25 * u });
  const t = T(c, s, x + 1.9 * u, y, w - 1.9 * u, size * u, I.ink, { name: 'Section title', face: f.lf, lines: 1 });
  vmid(t, y + 0.9 * u);
  return y + 2.6 * u;
}
function bulletsAt(c: Ctx, items: string[], x: number, y: number, w: number, size: number, I: Ink, f: Faces, check = false): number {
  const u = c.u;
  for (const [i, s] of items.entries()) {
    if (check) outline(c, x, y + 0.25 * u, 1.3 * u, 1.3 * u, I.acc, Math.max(2, 0.12 * u), 'Checkbox', 0.25 * u);
    else c.circle(x + 0.5 * u, y + size * 0.62, 0.32 * u, I.band, 'Bullet');
    const t = T(c, s, x + (check ? 2.2 : 1.6) * u, y, w - (check ? 2.2 : 1.6) * u, size, I.ink, { name: `Item ${i + 1}`, face: f.bf, lines: 3 });
    y = bot(t) + 0.6 * u;
  }
  return y;
}

/** Classic lesson plan (A4 portrait): objectives, materials, timed procedure, assessment, differentiation, homework. */
export function i5LpClassic(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6.5 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  let y = planHead(c, k, I, f, M, 'band');
  const colW = (W - 2 * M - 2.4 * u) / 2;
  // objectives + materials
  let yl = sec(c, lab(k, 'objHead', 'Learning objectives'), M, y, colW, I, f);
  const pre = T(c, lab(k, 'objLead', 'By the end of the lesson, students will be able to:'), M, yl, colW, 1.4 * u, I.muted, { name: 'Objectives lead', face: f.bf, italic: true, lines: 2 });
  yl = bulletsAt(c, k.items ?? [], M, bot(pre) + 0.6 * u, colW, 1.5 * u, I, f, true);
  const rx = M + colW + 2.4 * u;
  let yr = sec(c, 'Materials', rx, y, colW, I, f);
  yr = bulletsAt(c, sp(lab(k, 'mat')), rx, yr, colW, 1.5 * u, I, f);
  if (lab(k, 'vocab')) {
    yr = sec(c, 'Key vocabulary', rx, yr + 0.8 * u, colW, I, f);
    let px = rx;
    for (const v of sp(lab(k, 'vocab'))) {
      const p = pillLabel(c, v, px, yr, 1.35 * u, I.soft2, bold(f.bf), { name: 'Vocabulary word', ink: I.ink });
      if (p[0]!.x + p[0]!.w > rx + colW) { const dx = rx - p[0]!.x, dy = p[0]!.h + 0.8 * u; for (const o of p) { o.x += dx; o.y += dy; } yr += dy; px = rx; }
      px = p[0]!.x + p[0]!.w + 0.8 * u;
    }
    yr += 3.4 * u;
  }
  y = Math.max(yl, yr) + 1.6 * u;
  // procedure timeline
  y = sec(c, lab(k, 'procHead', 'Lesson procedure'), M, y, W - 2 * M, I, f) + 0.4 * u;
  const steps = rows(lab(k, 'proc'));
  const bottomH = 22 * u;
  const avail = H - M - bottomH - y;
  const sh = avail / Math.max(1, steps.length);
  const lx = M + 6 * u;
  c.rect(lx - 0.15 * u, y + sh * 0.3, 0.3 * u, sh * (steps.length - 0.6), mix(I.band, '#ffffff', 0.6), 'Timeline');
  steps.forEach(([name, min, desc], i) => {
    const yy = y + i * sh;
    const tm = T(c, `${min} min`, M, yy + 0.6 * u, 4.6 * u, 1.3 * u, I.accT, { name: 'Minutes', face: bold(f.bf), lines: 1, align: 'right' });
    void tm;
    c.circle(lx, yy + 1.3 * u, 0.8 * u, I.band, 'Timeline dot', { stroke: { c: '#ffffff', w: Math.max(3, 0.25 * u) } });
    const card = c.rect(lx + 2 * u, yy, W - M - lx - 2 * u, sh - 1 * u, i % 2 ? '#ffffff' : I.soft, 'Step card', { radius: 1.2 * u, stroke: { c: mix(I.ink, '#ffffff', 0.85), w: Math.max(2, 0.08 * u) } });
    const nt = T(c, name, card.x + 1.4 * u, yy + 0.6 * u, card.w - 2.8 * u, 1.6 * u, I.ink, { name: `Step ${i + 1} title`, face: f.hf, lines: 1 });
    T(c, desc, card.x + 1.4 * u, bot(nt) + 0.3 * u, card.w - 2.8 * u, 1.35 * u, I.muted, { name: `Step ${i + 1} detail`, face: f.bf, lines: 3, maxH: sh - 1 * u - (bot(nt) - yy) - 1 * u });
  });
  // bottom three boxes
  const by = H - M - bottomH + 1.2 * u, bw = (W - 2 * M - 2 * 1.6 * u) / 3;
  [['Assessment', lab(k, 'assess')], ['Differentiation', lab(k, 'diff')], ['Homework & notes', lab(k, 'hw')]].forEach(([h, t], i) => {
    const x = M + i * (bw + 1.6 * u);
    c.rect(x, by, bw, bottomH - 1.2 * u, i === 1 ? mix(I.band2, '#ffffff', 0.82) : I.soft, 'Note box', { radius: 1.4 * u });
    const ht = T(c, h!, x + 1.4 * u, by + 1.2 * u, bw - 2.8 * u, 1.3 * u, I.ink, { name: 'Box title', face: f.lf, lines: 1 });
    if (t) T(c, t, x + 1.4 * u, bot(ht) + 0.6 * u, bw - 2.8 * u, 1.35 * u, I.ink, { name: 'Box text', face: f.bf, lines: 7, maxH: bottomH - 6 * u });
    else ansLines(c, x + 1.4 * u, bot(ht), bw - 2.8 * u, 5, 2.8 * u, mix(I.ink, '#ffffff', 0.6));
  });
}

/** Six-card lesson plan (A4 landscape): hook → teach → practise → check → reflect … with icons and minutes. */
export function i5LpCards(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5.5 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg(lab(k, 'paper') === 'tint' ? I.soft : '#ffffff');
  let y = planHead(c, k, I, f, M, 'line');
  if (k.items?.length) {
    const t = T(c, `Goal: ${k.items.join('  ·  ')}`, M + 1.6 * u, y + 1 * u, W - 2 * M - 3.2 * u, 1.55 * u, I.onBand, { name: 'Lesson goal', face: bold(f.bf), lines: 2 });
    const b = c.rect(M, y, W - 2 * M, t.h + 2 * u, I.band, 'Goal bar', { radius: 1.2 * u });
    c.front(t); y = bot(b) + 1.8 * u;
  }
  const cards = rows(lab(k, 'cards'));
  const cols = 3, gap = 1.8 * u, cw = (W - 2 * M - gap * (cols - 1)) / cols;
  const rn = Math.ceil(cards.length / cols), ch = (H - M - y - gap * (rn - 1)) / rn;
  cards.forEach(([title, min, text, icon], i) => {
    const x = M + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
    const col = i % 2 ? I.band2 : I.band;
    c.rect(x, yy, cw, ch, '#ffffff', 'Card', { radius: 1.8 * u, stroke: { c: mix(col, '#ffffff', 0.4), w: Math.max(3, 0.18 * u) }, shadow: { c: 'rgba(15,23,42,0.08)', x: 0, y: 0.4 * u, blur: 1.4 * u } });
    c.rect(x, yy, cw, 7.4 * u, mix(col, '#ffffff', 0.8), 'Card head', { radius: 1.8 * u });
    badgeNum(c, i + 1, x + 4 * u, yy + 3.7 * u, 4.4 * u, contrast('#ffffff', col) >= 3 ? col : mix(col, '#000000', 0.45), f.hf, 'Card number');
    const tt = T(c, title ?? '', x + 7.4 * u, yy, cw - 16 * u, 2.1 * u, I.ink, { name: 'Card title', face: f.hf, lines: 1 });
    vmid(tt, yy + 3.7 * u);
    if (min) { const m = T(c, `${min} min`, x + cw - 9 * u, yy, 7.6 * u, 1.3 * u, I.ink, { name: 'Card minutes', face: bold(f.bf), align: 'right', lines: 1 }); vmid(m, yy + 3.7 * u); }
    if (icon) c.icon(icon, x + cw - 7.6 * u, yy + ch - 7.6 * u, 5.6 * u, mix(col, '#ffffff', 0.35), 'Card icon');
    T(c, text ?? '', x + 1.8 * u, yy + 9 * u, cw - 3.6 * u - (icon ? 4 * u : 0), 1.9 * u, I.ink, { name: 'Card text', face: f.bf, lines: 8, maxH: ch - 11 * u, lineH: 1.5 });
  });
}

/** Weekly lesson planner grid (A4 landscape): subjects × days, short topic text in each cell + notes column. */
export function i5LpWeek(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  let y = planHead(c, k, I, f, M, 'block');
  const days = sp(lab(k, 'days', 'Monday|Tuesday|Wednesday|Thursday|Friday'));
  const grid = rows(lab(k, 'grid'));
  const subs = grid.map((r) => r[0]!);
  const map = new Map<string, string>();
  const lw = 15 * u, gw = W - 2 * M - lw, cw = gw / days.length;
  const hh = 4 * u;
  days.forEach((d, i) => {
    const x = M + lw + i * cw;
    c.rect(x + 0.3 * u, y, cw - 0.6 * u, hh, I.band, 'Day header', { radius: 1 * u });
    const t = T(c, d, x + 0.3 * u, y, cw - 0.6 * u, 1.45 * u, I.onBand, { name: 'Day', face: f.lf, align: 'center', lines: 1 });
    vmid(t, y + hh / 2);
  });
  y += hh + 0.8 * u;
  const notesH = 9 * u;
  const rh = (H - M - y - notesH) / Math.max(1, subs.length);
  grid.forEach((r, ri) => {
    const yy = y + ri * rh, col = subjCol(r[0]!, map);
    c.rect(M, yy + 0.3 * u, lw - 0.6 * u, rh - 0.6 * u, col, 'Subject cell', { radius: 1 * u });
    c.icon(iconFor(r[0]!), M + 1.2 * u, yy + 1.2 * u, 2.4 * u, mix(col, '#000000', 0.6), 'Subject icon');
    const st = T(c, r[0], M + 1.2 * u, yy + 4 * u, lw - 3 * u, 1.6 * u, '#1f2937', { name: 'Subject', face: f.hf, lines: 2 });
    void st;
    days.forEach((_, di) => {
      const x = M + lw + di * cw;
      c.rect(x + 0.3 * u, yy + 0.3 * u, cw - 0.6 * u, rh - 0.6 * u, mix(col, '#ffffff', 0.7), 'Plan cell', { radius: 1 * u });
      const txt = r[di + 1];
      if (txt) T(c, txt, x + 1.2 * u, yy + 1.1 * u, cw - 2.4 * u, 1.3 * u, '#1f2937', { name: 'Plan text', face: f.bf, lines: 4, maxH: rh - 2.2 * u });
    });
  });
  const ny = H - M - notesH + 1.2 * u;
  outline(c, M, ny, W - 2 * M, notesH - 1.2 * u, I.line, Math.max(2, 0.12 * u), 'Notes box', 1.2 * u);
  const nt = T(c, lab(k, 'notes', 'Notes & reminders'), M + 1.4 * u, ny + 1 * u, 24 * u, 1.3 * u, I.accT, { name: 'Notes title', face: f.lf, lines: 1 });
  if (k.note) T(c, k.note, M + 1.4 * u, bot(nt) + 0.4 * u, W - 2 * M - 2.8 * u, 1.4 * u, I.ink, { name: 'Notes', face: f.bf, lines: 2 });
}

/** Colour-coded class timetable (A4 landscape): time column, day columns, subject chips with icons, break rows. */
export function i5LpTimetable(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const I = inks(c, k), f = faces(c, k);
  const dark = c.pal.dark;
  const bg = dark ? c.pal.bg : '#ffffff';
  c.bg(bg);
  const ink = dark ? c.pal.ink : I.ink, muted = dark ? c.pal.muted : I.muted;
  // header: big title left, class badge right
  const kk = T(c, k.kicker ?? '', M, M - 0.4 * u, W * 0.5, 1.5 * u, dark ? c.pal.accent : I.accT, { name: 'Kicker', face: f.lf, lines: 1 });
  const t = T(c, k.head, M, bot(kk) + 0.2 * u, W * 0.62, 4.6 * u, ink, { name: 'Title', face: f.hf, lines: 1 });
  if (k.name) {
    const bw = 22 * u, bh = 7 * u;
    c.rect(W - M - bw, M, bw, bh, dark ? c.pal.accent : I.band, 'Class badge', { radius: 1.6 * u });
    const n = T(c, k.name, W - M - bw + 1 * u, M, bw - 2 * u, 2.4 * u, dark ? c.pal.onAccent : I.onBand, { name: 'Class name', face: f.hf, align: 'center', lines: 1 });
    vmid(n, M + bh / 2 - (k.role ? 1 * u : 0));
    if (k.role) { const r = T(c, k.role, W - M - bw + 1 * u, bot(n), bw - 2 * u, 1.2 * u, dark ? c.pal.onAccent : I.onBand, { name: 'Teacher', face: f.bf, align: 'center', lines: 1 }); void r; }
  }
  let y = bot(t) + 2.2 * u;
  const days = sp(lab(k, 'days', 'Mon|Tue|Wed|Thu|Fri'));
  const times = sp(lab(k, 'times'));
  const grid = rows(lab(k, 'grid'));
  const map = new Map<string, string>();
  const tw = 11 * u, cw = (W - 2 * M - tw) / days.length;
  const hh = 3.8 * u;
  days.forEach((d, i) => {
    const t2 = T(c, d, M + tw + i * cw, y, cw, 1.7 * u, ink, { name: 'Day', face: f.lf, align: 'center', lines: 1 });
    vmid(t2, y + hh / 2);
  });
  y += hh;
  hr(c, M, y, W - 2 * M, dark ? c.pal.deco : I.line, Math.max(3, 0.15 * u), 'Header rule');
  y += 0.8 * u;
  const foot = k.note ? 4 * u : 0;
  const isBreak = (r: string[]) => r.length === 1;
  const units = grid.reduce((s, r) => s + (isBreak(r) ? 0.45 : 1), 0);
  const unit = (H - M - foot - y) / units;
  grid.forEach((r, ri) => {
    const rh = (isBreak(r) ? 0.45 : 1) * unit;
    const tm = times[ri] ?? '';
    const tt = T(c, tm, M, y, tw - 1.6 * u, 1.35 * u, muted, { name: 'Time', face: bold(f.bf), lines: 2 });
    vmid(tt, y + rh / 2);
    if (isBreak(r)) {
      c.rect(M + tw, y + 0.3 * u, W - 2 * M - tw, rh - 0.6 * u, dark ? c.pal.surface : I.soft, 'Break band', { radius: (rh - 0.6 * u) / 2 });
      c.icon(iconFor(r[0]!), M + tw + 2 * u, y + rh / 2 - 1.1 * u, 2.2 * u, muted, 'Break icon');
      const b = T(c, r[0], M + tw + 5.2 * u, y, W * 0.5, 1.45 * u, ink, { name: 'Break', face: f.lf, lines: 1 });
      vmid(b, y + rh / 2);
    } else {
      r.forEach((s, di) => {
        if (!s || di >= days.length) return;
        const col = subjCol(s, map);
        const x = M + tw + di * cw;
        c.rect(x + 0.4 * u, y + 0.4 * u, cw - 0.8 * u, rh - 0.8 * u, col, 'Subject chip', { radius: 1.2 * u });
        const isz = Math.min(2.4 * u, rh * 0.32);
        c.icon(iconFor(s), x + 1.4 * u, y + rh / 2 - isz / 2, isz, mix(col, '#000000', 0.62), 'Subject icon');
        const st = T(c, s, x + 2.2 * u + isz, y, cw - 4 * u - isz, 1.5 * u, '#1f2937', { name: 'Subject', face: bold(f.bf), lines: 2, maxH: rh * 0.8 });
        vmid(st, y + rh / 2);
      });
    }
    y += rh;
  });
  if (k.note) T(c, k.note, M, H - M - 2.2 * u, W - 2 * M, 1.3 * u, muted, { name: 'Footnote', face: f.bf, lines: 1 });
}

/** Daily teacher planner (A4 portrait): periods with class, room and notes lines; to-do list and reminders column. */
export function i5LpDaily(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  let y = planHead(c, k, I, f, M, 'line');
  const per = rows(lab(k, 'periods'));
  const sw = W * 0.3, lw = W - 2 * M - sw - 2 * u;
  const rh = (H - M - y) / Math.max(1, per.length);
  per.forEach(([time, cls, room, plan], i) => {
    const yy = y + i * rh;
    c.rect(M, yy + 0.4 * u, 9 * u, rh - 0.8 * u, i % 2 ? I.soft2 : I.soft, 'Time block', { radius: 1 * u });
    const pn = T(c, `P${i + 1}`, M + 0.8 * u, yy + 1 * u, 7.4 * u, 2.2 * u, I.accT, { name: 'Period', face: f.hf, lines: 1 });
    T(c, time ?? '', M + 0.8 * u, bot(pn) + 0.2 * u, 7.4 * u, 1.25 * u, I.ink, { name: 'Time', face: bold(f.bf), lines: 2 });
    const x = M + 10.4 * u, w = lw - 10.4 * u;
    const ct = T(c, cls ?? '', x, yy + 0.9 * u, w * 0.7, 1.7 * u, I.ink, { name: 'Class', face: f.hf, lines: 1 });
    if (room) { const rt = T(c, room, x + w * 0.7, yy + 1.1 * u, w * 0.3, 1.25 * u, I.muted, { name: 'Room', face: f.bf, align: 'right', lines: 1 }); void rt; }
    let yb = bot(ct) + 0.3 * u;
    if (plan) { const pt = T(c, plan, x, yb, w, 1.35 * u, I.muted, { name: 'Plan', face: f.bf, lines: 2 }); yb = bot(pt); }
    ansLines(c, x, yb - 0.4 * u, w, Math.max(0, Math.floor((yy + rh - yb - 1 * u) / (2.6 * u))), 2.6 * u, mix(I.ink, '#ffffff', 0.7));
    hr(c, M, yy + rh, lw, I.line, Math.max(2, 0.08 * u), 'Period rule');
  });
  // side column
  const sx = W - M - sw;
  c.rect(sx, y, sw, H - M - y, I.soft, 'Side column', { radius: 1.6 * u });
  let yy = sec(c, 'To do', sx + 1.6 * u, y + 1.6 * u, sw - 3.2 * u, I, f);
  const todo = k.items ?? [];
  yy = bulletsAt(c, todo, sx + 1.6 * u, yy, sw - 3.2 * u, 1.4 * u, I, f, true);
  for (let i = 0; i < 4; i++) { outline(c, sx + 1.6 * u, yy + 0.25 * u, 1.3 * u, 1.3 * u, I.acc, Math.max(2, 0.12 * u), 'Checkbox', 0.25 * u); hr(c, sx + 3.8 * u, yy + 1.5 * u, sw - 5.4 * u, mix(I.ink, '#ffffff', 0.7), Math.max(2, 0.08 * u), 'To-do line'); yy += 2.6 * u; }
  yy = sec(c, 'Reminders', sx + 1.6 * u, yy + 1.6 * u, sw - 3.2 * u, I, f);
  if (k.note) { const n = T(c, k.note, sx + 1.6 * u, yy, sw - 3.2 * u, 1.4 * u, I.ink, { name: 'Reminder', face: f.bf, lines: 4 }); yy = bot(n) + 0.6 * u; }
  yy = sec(c, 'Notes', sx + 1.6 * u, yy + 1.2 * u, sw - 3.2 * u, I, f);
  ansLines(c, sx + 1.6 * u, yy - 1 * u, sw - 3.2 * u, Math.max(1, Math.floor((H - M - yy - 1.6 * u) / (2.6 * u))), 2.6 * u, mix(I.ink, '#ffffff', 0.6));
}

/** Unit plan (A4 portrait): big idea banner, essential questions, standards, week-by-week table, final project. */
export function i5LpUnit(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  let y = planHead(c, k, I, f, M, 'block');
  // big idea
  if (k.quote) {
    const t = T(c, k.quote, M + 8 * u, y + 2 * u, W - 2 * M - 10 * u, 2.2 * u, I.onBand, { name: 'Big idea', face: f.hf, lines: 3 });
    const b = c.rect(M, y, W - 2 * M, t.h + 4 * u, I.band, 'Big idea banner', { radius: 2 * u });
    c.icon('lucide:lightbulb', M + 2 * u, y + b.h / 2 - 2.2 * u, 4.4 * u, I.onBand, 'Big idea icon');
    c.front(t); y = bot(b) + 2 * u;
  }
  const colW = (W - 2 * M - 2 * u) / 2;
  let yl = sec(c, 'Essential questions', M, y, colW, I, f);
  for (const [i, q] of (k.items ?? []).entries()) { const t = T(c, `${i + 1}. ${q}`, M, yl, colW, 1.45 * u, I.ink, { name: 'Essential question', face: f.bf, lines: 3 }); yl = bot(t) + 0.6 * u; }
  let yr = sec(c, 'Skills & standards', M + colW + 2 * u, y, colW, I, f);
  yr = bulletsAt(c, sp(lab(k, 'skills')), M + colW + 2 * u, yr, colW, 1.45 * u, I, f);
  y = Math.max(yl, yr) + 1.4 * u;
  y = sec(c, 'Week by week', M, y, W - 2 * M, I, f) + 0.2 * u;
  const wk = rows(lab(k, 'weeks'));
  const projH = k.cta ? 11 * u : 0;
  const hh = 3.4 * u;
  const fr = [0.13, 0.27, 0.36, 0.24];
  const heads = ['Week', 'Focus', 'Activities', 'Check-in'];
  let x = M;
  heads.forEach((h, i) => { c.rect(x, y, fr[i]! * (W - 2 * M), hh, I.ink, 'Table header', { stroke: { c: '#ffffff', w: Math.max(2, 0.1 * u) } }); const t = T(c, h, x + 1 * u, y, fr[i]! * (W - 2 * M) - 2 * u, 1.3 * u, '#ffffff', { name: 'Column', face: f.lf, lines: 1 }); vmid(t, y + hh / 2); x += fr[i]! * (W - 2 * M); });
  y += hh;
  const rh = (H - M - projH - y - 1 * u) / Math.max(1, wk.length);
  wk.forEach((r, ri) => {
    let xx = M;
    c.rect(M, y, W - 2 * M, rh, ri % 2 ? I.soft : '#ffffff', 'Table row', { stroke: { c: mix(I.ink, '#ffffff', 0.85), w: Math.max(2, 0.08 * u) } });
    r.forEach((s, ci) => {
      const cwid = fr[ci]! * (W - 2 * M);
      if (ci === 0) badgeNum(c, s, xx + cwid / 2, y + rh / 2, Math.min(4 * u, rh * 0.6), ri % 2 ? I.band2 === '#ffffff' ? I.band : I.band : I.band, f.hf, 'Week number');
      else { const t = T(c, s, xx + 1 * u, y + 0.8 * u, cwid - 2 * u, ci === 1 ? 1.5 * u : 1.3 * u, ci === 1 ? I.ink : I.muted, { name: heads[ci]!, face: ci === 1 ? bold(f.bf) : f.bf, lines: 4, maxH: rh - 1.6 * u }); vmid(t, y + rh / 2); }
      xx += cwid;
    });
    y += rh;
  });
  if (k.cta) {
    const py = H - M - projH + 1.4 * u;
    c.rect(M, py, W - 2 * M, projH - 1.4 * u, mix(I.band2, '#ffffff', 0.8), 'Project box', { radius: 1.6 * u });
    const pt = T(c, 'Final project', M + 2 * u, py + 1.2 * u, W * 0.4, 1.35 * u, I.accT, { name: 'Project title', face: f.lf, lines: 1 });
    T(c, k.cta, M + 2 * u, bot(pt) + 0.4 * u, W - 2 * M - 4 * u, 1.5 * u, I.ink, { name: 'Project', face: f.bf, lines: 3 });
  }
}

/** Student week (A4 portrait): each day a coloured band with subject pills and icons; homework strip. */
export function i5LpStudent(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg(lab(k, 'paper') === 'tint' ? mix(I.soft2, '#ffffff', 0.5) : '#ffffff');
  // header: title + name field
  const t = T(c, k.head, M, M, W - 2 * M - 12 * u, 5 * u, I.ink, { name: 'Title', face: f.hf, lines: 1 });
  if (k.icon) c.icon(k.icon, W - M - 10 * u, M - 0.6 * u, 10 * u, '#000000', 'Header picture');
  let y = bot(t) + 1 * u;
  const nf = T(c, 'My name:', M, y, 20 * u, 1.6 * u, I.ink, { name: 'Name label', face: bold(f.bf), lines: 1 });
  c.hug(nf);
  hr(c, nf.x + nf.w + 1 * u, bot(nf) - 0.2 * u, W * 0.4, I.muted, Math.max(2, 0.1 * u), 'Name line');
  if (k.name) { const cl = T(c, k.name, W - M - 42 * u, y, 30 * u, 1.6 * u, I.accT, { name: 'Class', face: bold(f.bf), align: 'right', lines: 1 }); void cl; }
  y = bot(nf) + 2.4 * u;
  const days = rows(lab(k, 'week'));
  const hwH = k.note ? 8 * u : 0;
  const gap = 1.4 * u;
  const bh = (H - M - hwH - y - gap * (days.length - 1)) / Math.max(1, days.length);
  const map = new Map<string, string>();
  const palette = [I.band, I.band2 === '#ffffff' ? mix(I.band, '#ffffff', 0.3) : I.band2];
  days.forEach((r, i) => {
    const yy = y + i * (bh + gap);
    const dcol = palette[i % 2]!;
    const dw = 14 * u;
    c.rect(M, yy, W - 2 * M, bh, mix(dcol, '#ffffff', 0.85), 'Day band', { radius: 2 * u });
    c.rect(M, yy, dw, bh, dcol, 'Day tab', { radius: 2 * u });
    const dt = T(c, r[0], M + 0.6 * u, yy, dw - 1.2 * u, 2.2 * u, inkOn(c, dcol), { name: 'Day', face: f.hf, align: 'center', lines: 1 });
    vmid(dt, yy + bh / 2);
    const subs = r.slice(1);
    const pw = (W - 2 * M - dw - 2 * u - 1 * u * (subs.length - 1)) / Math.max(1, subs.length);
    subs.forEach((s, j) => {
      const px = M + dw + 1 * u + j * (pw + 1 * u), col = subjCol(s, map);
      const ph = bh - 2.4 * u;
      c.rect(px, yy + 1.2 * u, pw, ph, col, 'Subject tile', { radius: 1.4 * u });
      const isz = Math.min(3.4 * u, ph * 0.4);
      c.icon(iconFor(s), px + pw / 2 - isz / 2, yy + 1.2 * u + ph * 0.14, isz, mix(col, '#000000', 0.6), 'Subject icon');
      const st = T(c, s, px + 0.4 * u, yy + 1.2 * u + ph * 0.14 + isz + 0.3 * u, pw - 0.8 * u, 1.35 * u, '#1f2937', { name: 'Subject', face: bold(f.bf), align: 'center', lines: 2, maxH: ph * 0.4 });
      void st;
    });
  });
  if (k.note) {
    const hy = H - M - hwH + 1.4 * u;
    outline(c, M, hy, W - 2 * M, hwH - 1.4 * u, I.acc, Math.max(3, 0.16 * u), 'Reminder box', 1.6 * u, [1.2 * u, 0.8 * u]);
    c.icon('lucide:backpack', M + 1.6 * u, hy + (hwH - 1.4 * u) / 2 - 1.8 * u, 3.6 * u, I.acc, 'Backpack icon');
    const nt = T(c, k.note, M + 6.6 * u, hy, W - 2 * M - 8 * u, 1.5 * u, I.ink, { name: 'Reminder', face: f.bf, lines: 2 });
    vmid(nt, hy + (hwH - 1.4 * u) / 2);
  }
}

/** Term overview (A4 landscape): weeks across, subjects down, topic text per block; key dates strip. */
export function i5LpTerm(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  let y = planHead(c, k, I, f, M, 'band');
  const grid = rows(lab(k, 'grid'));
  const nW = Number(lab(k, 'weeks', '10'));
  const lw = 14 * u, cw = (W - 2 * M - lw) / nW;
  const hh = 3.2 * u;
  for (let i = 0; i < nW; i++) {
    const t = T(c, `Wk ${i + 1}`, M + lw + i * cw, y, cw, 1.3 * u, I.muted, { name: 'Week', face: f.lf, align: 'center', lines: 1 });
    vmid(t, y + hh / 2);
  }
  y += hh;
  const datesH = k.note ? 6 * u : 0;
  const rh = (H - M - datesH - y) / Math.max(1, grid.length);
  const map = new Map<string, string>();
  grid.forEach((r, ri) => {
    const yy = y + ri * rh, col = subjCol(r[0]!, map);
    const st = T(c, r[0], M, yy, lw - 1 * u, 1.6 * u, I.ink, { name: 'Subject', face: f.hf, lines: 2 });
    vmid(st, yy + rh / 2);
    hr(c, M, yy + rh, W - 2 * M, I.line, Math.max(2, 0.08 * u), 'Row rule');
    // blocks: "topic@weeks" e.g. "Fractions@3"
    let wk = 0;
    for (const b of r.slice(1)) {
      const [topic, n0] = b.split('@');
      const n = Math.max(1, Number(n0 ?? 1));
      const x = M + lw + wk * cw;
      c.rect(x + 0.3 * u, yy + 0.6 * u, n * cw - 0.6 * u, rh - 1.2 * u, col, 'Topic block', { radius: 1 * u });
      const t = T(c, topic, x + 1 * u, yy, n * cw - 2 * u, 1.35 * u, '#1f2937', { name: 'Topic', face: bold(f.bf), lines: 2, maxH: rh - 1.8 * u });
      vmid(t, yy + rh / 2);
      wk += n;
    }
  });
  if (k.note) {
    const dy = H - M - datesH + 1.2 * u;
    c.rect(M, dy, W - 2 * M, datesH - 1.2 * u, I.soft, 'Key dates strip', { radius: (datesH - 1.2 * u) / 2 });
    c.icon('lucide:calendar-days', M + 1.8 * u, dy + (datesH - 1.2 * u) / 2 - 1.3 * u, 2.6 * u, I.acc, 'Calendar icon');
    const t = T(c, k.note, M + 5.6 * u, dy, W - 2 * M - 7 * u, 1.4 * u, I.ink, { name: 'Key dates', face: f.bf, lines: 1 });
    vmid(t, dy + (datesH - 1.2 * u) / 2);
  }
}

export type _O = Obj;
