/**
 * W5-I report cards (A4): formal term report, skills progress report (rating dots), modern percentage bars with an
 * average ring, early-years star report, sidebar profile with subject grade cards. Grades come from copy
 * (items "Subject|score|comment") — missing scores are filled from the seeded RNG so every sample looks realistic.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { inks, faces, bold, crest, frame, T, vmid, bot, outline, hr, lab, sp, mix, inkOn, contrast, star, circ, ansLines, type Ink, type Faces } from './w5i-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
interface Sub { name: string; score: number; comment: string }
function subjects(c: Ctx, k: Copy, lo = 68, hi = 98): Sub[] {
  return (k.items ?? []).map((s) => {
    const [name, sc, comment] = sp(s);
    const score = sc ? Number(sc) : Math.round(lo + c.r() * (hi - lo));
    return { name: name ?? '', score, comment: comment ?? '' };
  });
}
const letter = (s: number) => (s >= 93 ? 'A' : s >= 90 ? 'A-' : s >= 87 ? 'B+' : s >= 83 ? 'B' : s >= 80 ? 'B-' : s >= 77 ? 'C+' : s >= 73 ? 'C' : s >= 70 ? 'C-' : 'D');
const info = (k: Copy) => sp(lab(k, 'info'), '|').filter(Boolean).map((s) => { const i = s.indexOf(':'); return [s.slice(0, i).trim(), s.slice(i + 1).trim()] as [string, string]; });

function infoGrid(c: Ctx, k: Copy, x: number, y: number, w: number, cols: number, I: Ink, f: Faces): number {
  const u = c.u;
  const it = info(k);
  const cw = w / cols, rh = 4.6 * u;
  it.forEach(([a, b], i) => {
    const xx = x + (i % cols) * cw, yy = y + Math.floor(i / cols) * rh;
    const l = T(c, a, xx, yy, cw - 1.4 * u, 1.15 * u, I.muted, { name: 'Info label', face: f.lf, lines: 1 });
    T(c, b, xx, bot(l) + 0.2 * u, cw - 1.4 * u, 1.55 * u, I.ink, { name: 'Info value', face: bold(f.bf), lines: 1 });
  });
  return y + Math.ceil(it.length / cols) * rh;
}
function signatures(c: Ctx, k: Copy, x: number, y: number, w: number, I: Ink, f: Faces) {
  const u = c.u;
  const names = sp(lab(k, 'sign', 'Class teacher|Principal|Parent / guardian'));
  const sw = (w - 2 * u * (names.length - 1)) / names.length;
  names.forEach((n, i) => {
    const xx = x + i * (sw + 2 * u);
    hr(c, xx, y, sw, I.ink, Math.max(2, 0.1 * u), 'Signature line');
    T(c, n, xx, y + 0.6 * u, sw, 1.25 * u, I.muted, { name: 'Signature caption', face: f.bf, lines: 1 });
  });
}

/** Formal term report: crest header, student details, subjects table with term marks, grade and comment, attendance, signatures. */
export function i5RcFormal(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  outline(c, 2.6 * u, 2.6 * u, W - 5.2 * u, H - 5.2 * u, I.band, 0.25 * u, 'Outer frame');
  outline(c, 3.4 * u, 3.4 * u, W - 6.8 * u, H - 6.8 * u, I.band2 === '#ffffff' ? I.band : mix(I.band2, '#000000', 0.1), 0.1 * u, 'Inner frame');
  crest(c, W / 2 - 3.5 * u, M, 7 * u, I.band, '#ffffff');
  let y = M + 8.6 * u;
  const sn = T(c, k.brand, M, y, W - 2 * M, 2.4 * u, I.ink, { name: 'School name', face: f.hf, align: 'center', lines: 1 });
  y = bot(sn) + 0.3 * u;
  if (k.place) { const p = T(c, k.place, M, y, W - 2 * M, 1.25 * u, I.muted, { name: 'School address', face: f.bf, align: 'center', lines: 1 }); y = bot(p); }
  y += 1.4 * u;
  const tt = T(c, k.head, M, y, W - 2 * M, 1.7 * u, I.onBand, { name: 'Report title', face: f.lf, align: 'center', lines: 1 });
  const tb = c.rect(W / 2 - 22 * u, y - 0.8 * u, 44 * u, tt.h + 1.6 * u, I.band, 'Title band', { radius: (tt.h + 1.6 * u) / 2 });
  c.front(tt);
  y = bot(tb) + 2.2 * u;
  y = infoGrid(c, k, M, y, W - 2 * M, 3, I, f) + 1.4 * u;
  const subs = subjects(c, k);
  const cols = sp(lab(k, 'cols', 'Subject|Term 1|Term 2|Final|Grade|Teacher comment'));
  const fr = [0.2, 0.09, 0.09, 0.09, 0.09, 0.44];
  const tw = W - 2 * M;
  const hh = 3.6 * u;
  let x = M;
  cols.forEach((h, i) => {
    c.rect(x, y, fr[i]! * tw, hh, I.ink, 'Table header', { stroke: { c: '#ffffff', w: Math.max(2, 0.1 * u) } });
    const t = T(c, h, x + 0.8 * u, y, fr[i]! * tw - 1.6 * u, 1.2 * u, '#ffffff', { name: 'Column', face: f.lf, align: i === 0 || i === 5 ? 'left' : 'center', lines: 1 });
    vmid(t, y + hh / 2);
    x += fr[i]! * tw;
  });
  y += hh;
  const bottomH = 25 * u;
  const rh = Math.min(6 * u, (H - M - bottomH - y) / Math.max(1, subs.length));
  subs.forEach((s, ri) => {
    const t1 = Math.max(55, s.score - Math.round(c.r() * 8)), t2 = Math.min(100, Math.round((t1 + s.score) / 2 + c.r() * 4));
    const vals = [s.name, String(t1), String(t2), String(s.score), letter(s.score), s.comment];
    c.rect(M, y, tw, rh, ri % 2 ? I.soft : '#ffffff', 'Table row');
    let xx = M;
    vals.forEach((v, i) => {
      const t = T(c, v, xx + 0.8 * u, y, fr[i]! * tw - 1.6 * u, i === 5 ? 1.25 * u : 1.45 * u, i === 4 ? I.accT : i === 5 ? I.muted : I.ink, { name: cols[i] ?? 'Cell', face: i === 0 || i === 4 ? bold(f.bf) : f.bf, align: i === 0 || i === 5 ? 'left' : 'center', lines: 2, maxH: rh * 0.9 });
      vmid(t, y + rh / 2);
      xx += fr[i]! * tw;
    });
    y += rh;
    hr(c, M, y, tw, I.line, Math.max(2, 0.08 * u), 'Row rule');
  });
  // bottom: attendance + key + comment + signatures
  const by = H - M - bottomH + 1.6 * u;
  const aw = tw * 0.32;
  c.rect(M, by, aw, 11 * u, I.soft2, 'Attendance box', { radius: 1.2 * u });
  const at = T(c, 'Attendance', M + 1.4 * u, by + 1.1 * u, aw - 2.8 * u, 1.2 * u, I.ink, { name: 'Attendance title', face: f.lf, lines: 1 });
  const att = sp(lab(k, 'att', 'Days present: 86|Days absent: 2|Times late: 1'));
  att.forEach((s, i) => T(c, s, M + 1.4 * u, bot(at) + 0.6 * u + i * 2.2 * u, aw - 2.8 * u, 1.4 * u, I.ink, { name: 'Attendance line', face: f.bf, lines: 1 }));
  const cx = M + aw + 2 * u, cw = tw - aw - 2 * u;
  outline(c, cx, by, cw, 11 * u, I.line, Math.max(2, 0.1 * u), 'Comment box', 1.2 * u);
  const ct = T(c, 'General comment', cx + 1.4 * u, by + 1.1 * u, cw - 2.8 * u, 1.2 * u, I.accT, { name: 'Comment title', face: f.lf, lines: 1 });
  if (k.note) T(c, k.note, cx + 1.4 * u, bot(ct) + 0.5 * u, cw - 2.8 * u, 1.35 * u, I.ink, { name: 'General comment', face: f.bf, lines: 4, maxH: 7.4 * u });
  const key = T(c, lab(k, 'key', 'Grading key: A 90–100 · B 80–89 · C 70–79 · D 60–69 · E below 60'), M, by + 12 * u, tw, 1.2 * u, I.muted, { name: 'Grading key', face: f.bf, lines: 1 });
  signatures(c, k, M, bot(key) + 5.6 * u, tw, I, f);
}

/** Skills progress report: grouped skills with a 4-step rating scale shown as dots, legend and teacher comment. */
export function i5RcSkills(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  // header: left title block, right student card
  c.rect(0, 0, W, 17 * u, I.soft, 'Header panel');
  c.rect(0, 17 * u, W, 0.5 * u, I.band, 'Header rule');
  const kk = T(c, k.brand, M, M - 1.6 * u, W * 0.5, 1.35 * u, I.accT, { name: 'School', face: f.lf, lines: 1 });
  const t = T(c, k.head, M, bot(kk) + 0.3 * u, W * 0.52, 3.4 * u, I.ink, { name: 'Title', face: f.hf, lines: 2 });
  if (k.sub) T(c, k.sub, M, bot(t) + 0.2 * u, W * 0.52, 1.35 * u, I.muted, { name: 'Term', face: f.bf, lines: 1 });
  const cw = W * 0.36, cx = W - M - cw;
  c.rect(cx, M - 2 * u, cw, 13 * u, '#ffffff', 'Student card', { radius: 1.4 * u, shadow: { c: 'rgba(15,23,42,0.1)', x: 0, y: 0.3 * u, blur: 1.2 * u } });
  info(k).slice(0, 4).forEach(([a, b], i) => {
    const yy = M - 0.8 * u + i * 2.8 * u;
    T(c, a, cx + 1.4 * u, yy, cw * 0.36, 1.2 * u, I.muted, { name: 'Info label', face: f.lf, lines: 1 });
    T(c, b, cx + cw * 0.4, yy - 0.2 * u, cw * 0.56, 1.45 * u, I.ink, { name: 'Info value', face: bold(f.bf), lines: 1 });
  });
  let y = 19.6 * u;
  // legend
  const scale = sp(lab(k, 'scale', 'Beginning|Developing|Secure|Exceeding'));
  const dotCols = [mix(I.band, '#ffffff', 0.75), mix(I.band, '#ffffff', 0.5), mix(I.band, '#ffffff', 0.25), I.band];
  const lw = (W - 2 * M) / scale.length;
  scale.forEach((s, i) => {
    const x = M + i * lw;
    c.circle(x + 0.9 * u, y + 0.9 * u, 0.9 * u, dotCols[i]!, 'Legend dot');
    const lt = T(c, `${i + 1} · ${s}`, x + 2.4 * u, y, lw - 2.8 * u, 1.3 * u, I.ink, { name: 'Legend', face: f.bf, lines: 1 });
    vmid(lt, y + 0.9 * u);
  });
  y += 3.6 * u;
  const groups = sp(lab(k, 'groups'), ';').filter(Boolean).map((g) => sp(g));
  const commentH = 15 * u;
  const total = groups.reduce((s, g) => s + g.length - 1 + 1.3, 0);
  const rh = Math.min(5.2 * u, (H - M - commentH - y) / total);
  const colX = W - M - 4 * 4 * u;
  groups.forEach((g, gi) => {
    c.rect(M, y, W - 2 * M, rh * 1.15, gi % 2 ? mix(I.band2, '#ffffff', 0.75) : mix(I.band, '#ffffff', 0.85), 'Group band', { radius: rh * 0.3 });
    const gt = T(c, g[0], M + 1.4 * u, y, W * 0.5, 1.5 * u, I.ink, { name: 'Skill area', face: f.hf, lines: 1 });
    vmid(gt, y + rh * 0.575);
    if (gi === 0) for (let i = 0; i < 4; i++) { const n = T(c, String(i + 1), colX + i * 4 * u, y, 4 * u, 1.3 * u, I.ink, { name: 'Scale number', face: bold(f.bf), align: 'center', lines: 1 }); vmid(n, y + rh * 0.575); }
    y += rh * 1.3;
    g.slice(1).forEach((s0) => {
      const [skill, lv0] = s0.split('@');
      const lv = lv0 ? Number(lv0) : 2 + Math.floor(c.r() * 3);
      const st = T(c, skill, M + 2.4 * u, y, colX - M - 4 * u, 1.35 * u, I.ink, { name: 'Skill', face: f.bf, lines: 1 });
      vmid(st, y + rh / 2);
      for (let i = 0; i < 4; i++) {
        const on = i + 1 === lv;
        c.circle(colX + i * 4 * u + 2 * u, y + rh / 2, 0.85 * u, on ? dotCols[i]! : '#ffffff', on ? 'Rating dot' : 'Rating ring', { stroke: { c: on ? dotCols[i]! : mix(I.ink, '#ffffff', 0.7), w: Math.max(2, 0.12 * u) } });
      }
      hr(c, M + 2.4 * u, y + rh, W - 2 * M - 2.4 * u, mix(I.ink, '#ffffff', 0.9), Math.max(2, 0.06 * u), 'Skill rule');
      y += rh;
    });
  });
  const cy = H - M - commentH + 1.4 * u;
  c.rect(M, cy, W - 2 * M, commentH - 7 * u, I.soft, 'Comment box', { radius: 1.4 * u });
  const ct = T(c, 'Teacher’s comment', M + 1.6 * u, cy + 1 * u, W * 0.5, 1.25 * u, I.accT, { name: 'Comment title', face: f.lf, lines: 1 });
  if (k.note) T(c, k.note, M + 1.6 * u, bot(ct) + 0.4 * u, W - 2 * M - 3.2 * u, 1.35 * u, I.ink, { name: 'Comment', face: f.bf, lines: 3 });
  signatures(c, k, M, H - M - 1.6 * u, W - 2 * M, I, f);
}

/** Modern report: subject percentage bars, average ring, strengths / next steps, comment. */
export function i5RcBars(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  const dark = c.pal.dark;
  c.bg('#ffffff');
  const hb = 24 * u;
  c.rect(0, 0, W, hb, I.band, 'Header');
  const kk = T(c, k.brand, M, M - 1 * u, W * 0.6, 1.35 * u, I.onBand, { name: 'School', face: f.lf, lines: 1 });
  const t = T(c, k.head, M, bot(kk) + 0.4 * u, W * 0.6, 4 * u, I.onBand, { name: 'Title', face: f.hf, lines: 2 });
  if (k.sub) T(c, k.sub, M, bot(t) + 0.3 * u, W * 0.6, 1.4 * u, I.onBand, { name: 'Term', face: f.bf, lines: 1 });
  const subs = subjects(c, k, 64, 97);
  const avg = Math.round(subs.reduce((s, x) => s + x.score, 0) / Math.max(1, subs.length));
  // ring
  const R = 8.4 * u, rcx = W - M - R, rcy = hb / 2 + 0.4 * u;
  c.circle(rcx, rcy, R, mix(I.band, '#ffffff', dark ? 0.2 : 0.25), 'Ring track');
  const a = (avg / 100) * Math.PI * 2;
  const p = (ang: number, r: number) => [R + Math.sin(ang) * r, R - Math.cos(ang) * r];
  const [x0, y0] = p(0, R), [x1, y1] = p(a, R), [x2, y2] = p(a, R * 0.78), [x3, y3] = p(0, R * 0.78);
  c.path(rcx - R, rcy - R, 2 * R, 2 * R, `M${n1(x0!)} ${n1(y0!)}A${n1(R)} ${n1(R)} 0 ${a > Math.PI ? 1 : 0} 1 ${n1(x1!)} ${n1(y1!)}L${n1(x2!)} ${n1(y2!)}A${n1(R * 0.78)} ${n1(R * 0.78)} 0 ${a > Math.PI ? 1 : 0} 0 ${n1(x3!)} ${n1(y3!)}Z`, I.onBand, 'Ring progress');
  c.circle(rcx, rcy, R * 0.74, I.band, 'Ring centre');
  const av = T(c, `${avg}%`, rcx - R, rcy, 2 * R, 3 * u, I.onBand, { name: 'Average', face: bold(f.nf), align: 'center', lines: 1 });
  vmid(av, rcy - 0.8 * u);
  T(c, 'Average', rcx - R, bot(av), 2 * R, 1.2 * u, I.onBand, { name: 'Average label', face: f.lf, align: 'center', lines: 1 });
  let y = hb + 2.4 * u;
  // info chips
  const it = info(k);
  let px = M;
  for (const [a2, b] of it) {
    const s = `${a2}: ${b}`;
    const tt = T(c, s, px + 1.2 * u, y, W * 0.4, 1.35 * u, I.ink, { name: 'Info chip', face: f.bf, lines: 1 });
    c.hug(tt);
    const bx = c.rect(px, y - 0.6 * u, tt.w + 2.4 * u, tt.h + 1.2 * u, I.soft, 'Chip', { radius: (tt.h + 1.2 * u) / 2 });
    c.front(tt);
    px += bx.w + 1 * u;
  }
  y += 4.4 * u;
  const lowH = 30 * u;
  const rh = Math.min(10 * u, (H - M - lowH - y) / Math.max(1, subs.length));
  const lw = 18 * u, bx0 = M + lw, bw = W - 2 * M - lw - 12 * u;
  subs.forEach((s, i) => {
    const yy = y + i * rh;
    const nt = T(c, s.name, M, yy, lw - 1 * u, 1.5 * u, I.ink, { name: 'Subject', face: bold(f.bf), lines: 1 });
    vmid(nt, yy + rh * 0.4);
    if (s.comment) { const cm = T(c, s.comment, M, bot(nt), W - 2 * M, 1.2 * u, I.muted, { name: 'Subject note', face: f.bf, lines: 1 }); cm.x = bx0; cm.w = bw; c.remeasure(cm); cm.y = yy + rh * 0.62; }
    const bh = rh * 0.26;
    c.rect(bx0, yy + rh * 0.4 - bh / 2, bw, bh, I.soft, 'Bar track', { radius: bh / 2 });
    c.rect(bx0, yy + rh * 0.4 - bh / 2, (bw * s.score) / 100, bh, i % 2 && I.band2 !== '#ffffff' ? I.band2 : I.band, 'Bar', { radius: bh / 2 });
    const sc = T(c, `${s.score}%  ${letter(s.score)}`, bx0 + bw + 1 * u, yy, 11 * u, 1.45 * u, I.ink, { name: 'Score', face: bold(f.nf), align: 'right', lines: 1 });
    vmid(sc, yy + rh * 0.4);
  });
  y = H - M - lowH + 2 * u;
  const hw = (W - 2 * M - 2 * u) / 2;
  [['Strengths', lab(k, 'strengths')], ['Next steps', lab(k, 'next')]].forEach(([h, v], i) => {
    const x = M + i * (hw + 2 * u);
    c.rect(x, y, hw, 13 * u, i ? mix(I.band2, '#ffffff', 0.82) : I.soft, 'Note box', { radius: 1.4 * u });
    c.icon(i ? 'lucide:trending-up' : 'lucide:star', x + 1.4 * u, y + 1.2 * u, 2 * u, I.acc, 'Note icon');
    const ht = T(c, h!, x + 4 * u, y + 1.2 * u, hw - 5.4 * u, 1.3 * u, I.accT, { name: 'Note title', face: f.lf, lines: 1 });
    if (v) T(c, v, x + 1.4 * u, bot(ht) + 0.8 * u, hw - 2.8 * u, 1.35 * u, I.ink, { name: 'Note text', face: f.bf, lines: 5 });
  });
  const ny = y + 14.6 * u;
  if (k.note) T(c, `“${k.note}”`, M, ny, W - 2 * M, 1.45 * u, I.ink, { name: 'Teacher comment', face: { ...f.bf, italic: true }, lines: 3 });
  signatures(c, k, M, H - M - 1.6 * u, W - 2 * M, I, f);
}

/** Early-years star report: playful header, learning areas rated with 1–3 stars, photo frame and teacher note. */
export function i5RcKids(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg(mix(I.soft2, '#ffffff', 0.55));
  // scalloped header
  const hh = 22 * u;
  let sc = `M0 0H${n1(W)}V${n1(hh)}`;
  const n = 12, sw = W / n;
  for (let i = n; i > 0; i--) sc += `Q${n1((i - 0.5) * sw)} ${n1(hh + 3 * u)} ${n1((i - 1) * sw)} ${n1(hh)}`;
  c.path(0, 0, W, hh + 3 * u, sc + 'Z', I.band, 'Scalloped header');
  for (let i = 0; i < 7; i++) { const s = (1.4 + c.r() * 1.6) * u; c.path(M * 0.6 + c.r() * (W - M * 1.2), 1.4 * u + c.r() * (hh - 6 * u), s, s, star(s, s), mix(I.band, '#ffffff', 0.35), 'Header star'); }
  const t = T(c, k.head, M, M * 0.8, W - 2 * M - 22 * u, 4.4 * u, I.onBand, { name: 'Title', face: f.hf, lines: 2 });
  if (k.sub) T(c, k.sub, M, bot(t) + 0.3 * u, W - 2 * M - 22 * u, 1.5 * u, I.onBand, { name: 'Subtitle', face: f.bf, lines: 1 });
  frame(c, W - M - 18 * u, M * 0.6, 18 * u, 18 * u, 'circle', 'none', { name: 'Child photo frame', stroke: { c: '#ffffff', w: 0.6 * u } });
  let y = hh + 5 * u;
  const it = info(k);
  it.forEach(([a, b], i) => {
    const x = M + i * ((W - 2 * M) / it.length);
    const l = T(c, a, x, y, (W - 2 * M) / it.length - 1 * u, 1.2 * u, I.accT, { name: 'Info label', face: f.lf, lines: 1 });
    T(c, b, x, bot(l) + 0.2 * u, (W - 2 * M) / it.length - 1 * u, 1.7 * u, I.ink, { name: 'Info value', face: f.hf, lines: 1 });
  });
  y += 6 * u;
  const areas = (k.items ?? []).map((s) => sp(s));
  const noteH = 20 * u;
  const cols = 2, gap = 1.8 * u, cw = (W - 2 * M - gap) / cols;
  const rowsN = Math.ceil(areas.length / cols);
  const ch = (H - M - noteH - y - gap * (rowsN - 1)) / rowsN;
  areas.forEach(([name, stars0, text, icon], i) => {
    const x = M + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
    c.rect(x, yy, cw, ch, '#ffffff', 'Area card', { radius: 2 * u, shadow: { c: 'rgba(15,23,42,0.08)', x: 0, y: 0.3 * u, blur: 1 * u } });
    const isz = 4.6 * u;
    c.circle(x + 1.6 * u + isz / 2, yy + 1.6 * u + isz / 2, isz / 2 + 0.6 * u, mix(I.band, '#ffffff', 0.8), 'Icon disc');
    if (icon) c.icon(icon, x + 1.6 * u, yy + 1.6 * u, isz, '#000000', 'Area icon');
    const nt = T(c, name, x + isz + 3.4 * u, yy + 1.4 * u, cw - isz - 5 * u, 1.75 * u, I.ink, { name: 'Area', face: f.hf, lines: 1 });
    const ns = Number(stars0 ?? 3);
    for (let s = 0; s < 3; s++) { const ss = 2.4 * u; c.path(x + isz + 3.4 * u + s * (ss + 0.5 * u), bot(nt) + 0.4 * u, ss, ss, star(ss, ss), s < ns ? '#f59e0b' : mix(I.ink, '#ffffff', 0.85), s < ns ? 'Gold star' : 'Empty star'); }
    if (text) T(c, text, x + 1.6 * u, yy + isz + 4.4 * u, cw - 3.2 * u, 1.35 * u, I.muted, { name: 'Area note', face: f.bf, lines: 4, maxH: ch - isz - 5.4 * u });
  });
  const ny = H - M - noteH + 1.6 * u;
  c.rect(M, ny, W - 2 * M, noteH - 1.6 * u, '#ffffff', 'Note card', { radius: 2 * u, stroke: { c: I.band, w: Math.max(3, 0.2 * u), dash: [1.2 * u, 0.8 * u] } });
  const nt = T(c, lab(k, 'noteHead', 'A note from your teacher'), M + 2 * u, ny + 1.4 * u, W * 0.6, 1.3 * u, I.accT, { name: 'Note title', face: f.lf, lines: 1 });
  if (k.note) T(c, k.note, M + 2 * u, bot(nt) + 0.6 * u, W - 2 * M - 4 * u, 1.6 * u, I.ink, { name: 'Teacher note', face: f.sf, lines: 3 });
  if (k.author) { const a = T(c, k.author, M + 2 * u, ny + noteH - 5 * u, W - 2 * M - 4 * u, 1.4 * u, I.ink, { name: 'Teacher name', face: bold(f.bf), align: 'right', lines: 1 }); void a; }
}

/** Sidebar profile report: dark sidebar (photo frame, details, attendance) + subject grade cards. */
export function i5RcCards(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 5 * u;
  const I = inks(c, k), f = faces(c, k);
  c.bg('#ffffff');
  const sw = W * 0.31;
  const sb = c.pal.dark ? c.pal.bg : I.band;
  const sInk = inkOn(c, sb), sMut = contrast(mix(sInk, sb, 0.25), sb) >= 4.6 ? mix(sInk, sb, 0.25) : sInk;
  c.rect(0, 0, sw, H, sb, 'Sidebar');
  const fs = sw - 2 * M;
  frame(c, M, M + 2 * u, fs, fs, 'rounded', 'none', { name: 'Student photo frame' });
  let y = M + 2 * u + fs + 2.4 * u;
  const nm = T(c, k.name, M, y, fs, 2.6 * u, sInk, { name: 'Student name', face: f.hf, lines: 2 });
  y = bot(nm) + 0.4 * u;
  if (k.role) { const r = T(c, k.role, M, y, fs, 1.4 * u, sMut, { name: 'Class', face: f.bf, lines: 1 }); y = bot(r); }
  y += 2.4 * u;
  for (const [a, b] of info(k)) {
    const l = T(c, a, M, y, fs, 1.15 * u, sMut, { name: 'Info label', face: f.lf, lines: 1 });
    const v = T(c, b, M, bot(l) + 0.2 * u, fs, 1.45 * u, sInk, { name: 'Info value', face: bold(f.bf), lines: 1 });
    y = bot(v) + 1.4 * u;
  }
  // attendance stats
  const stats = sp(lab(k, 'stats', '97%|Attendance;2|Late arrivals'), ';').map((s) => sp(s));
  y += 1 * u;
  for (const [v, l] of stats) {
    const vt = T(c, v, M, y, fs, 3.4 * u, sInk, { name: 'Stat value', face: bold(f.nf), lines: 1 });
    const lt = T(c, l, M, bot(vt), fs, 1.25 * u, sMut, { name: 'Stat label', face: f.bf, lines: 1 });
    y = bot(lt) + 1.6 * u;
  }
  // main
  const mx = sw + M, mw = W - sw - 2 * M;
  const kk = T(c, k.brand, mx, M, mw, 1.35 * u, I.accT, { name: 'School', face: f.lf, lines: 1 });
  const t = T(c, k.head, mx, bot(kk) + 0.3 * u, mw, 3.8 * u, I.ink, { name: 'Title', face: f.hf, lines: 2 });
  let my = bot(t) + 0.3 * u;
  if (k.sub) { const s = T(c, k.sub, mx, my, mw, 1.4 * u, I.muted, { name: 'Term', face: f.bf, lines: 1 }); my = bot(s); }
  my += 2.4 * u;
  const subs = subjects(c, k);
  const commentH = 16 * u;
  const cols = 2, gap = 1.6 * u, cw = (mw - gap) / cols;
  const rowsN = Math.ceil(subs.length / cols);
  const ch = (H - M - commentH - my - gap * (rowsN - 1)) / rowsN;
  subs.forEach((s, i) => {
    const x = mx + (i % cols) * (cw + gap), yy = my + Math.floor(i / cols) * (ch + gap);
    c.rect(x, yy, cw, ch, I.soft, 'Subject card', { radius: 1.4 * u });
    const gw = Math.min(ch - 2 * u, 7.4 * u);
    c.rect(x + cw - gw - 1 * u, yy + 1 * u, gw, gw, I.band, 'Grade tile', { radius: 1.2 * u });
    const g = T(c, letter(s.score), x + cw - gw - 1 * u, yy, gw, gw * 0.42, I.onBand, { name: 'Grade', face: bold(f.nf), align: 'center', lines: 1 });
    vmid(g, yy + 1 * u + gw / 2);
    const nt = T(c, s.name, x + 1.4 * u, yy + 1.2 * u, cw - gw - 4 * u, 1.6 * u, I.ink, { name: 'Subject', face: bold(f.bf), lines: 1 });
    const pt = T(c, `${s.score} / 100`, x + 1.4 * u, bot(nt) + 0.2 * u, cw - gw - 4 * u, 1.25 * u, I.muted, { name: 'Score', face: f.bf, lines: 1 });
    if (s.comment) T(c, s.comment, x + 1.4 * u, bot(pt) + 0.6 * u, cw - gw - 4 * u, 1.25 * u, I.ink, { name: 'Comment', face: f.bf, lines: 3, maxH: yy + ch - bot(pt) - 1.4 * u });
  });
  const cy = H - M - commentH + 1.6 * u;
  const ct = T(c, 'Teacher’s comment', mx, cy, mw, 1.25 * u, I.accT, { name: 'Comment title', face: f.lf, lines: 1 });
  if (k.note) T(c, k.note, mx, bot(ct) + 0.5 * u, mw, 1.35 * u, I.ink, { name: 'Comment', face: f.bf, lines: 3 });
  else ansLines(c, mx, bot(ct), mw, 3, 2.6 * u, mix(I.ink, '#ffffff', 0.6));
  signatures(c, k, mx, H - M - 1.6 * u, mw, I, f);
}

void circ;
