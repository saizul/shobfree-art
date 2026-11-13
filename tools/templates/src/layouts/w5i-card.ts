/**
 * W5-I flashcards (5 × 3 in, 1500 × 900 px at 300 dpi), two pages each: front (prompt) and back (answer).
 * Seven card systems: vocabulary word, maths fact with dot array, question & answer, picture card with letter tiles,
 * language word, formula card, history date card. All geometry original.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { faces, bold, T, vmid, bot, outline, hr, lab, sp, mix, read, withAlpha, contrast, onColor, inkOn, pillLabel, segs, type Pt } from './w5i-kit.ts';

const MINU = 3.6; // min text in u (31 px at u = 9)
const isDarkBg = (c: string) => contrast('#ffffff', c) > contrast('#161616', c);
const inkFor = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.6 ? c.pal.ink : contrast(c.pal.surface, bg) >= 4.6 ? c.pal.surface : onColor(bg));
const mutedFor = (c: Ctx, bg: string) => read(contrast(c.pal.muted, bg) >= 4.6 ? c.pal.muted : mix(inkFor(c, bg), bg, 0.3), bg, 4.7);
/** Tiny "front / back" marker in a corner. */
function side(c: Ctx, s: string, bg: string, f: ReturnType<typeof faces>) {
  const u = c.u;
  const t = T(c, s, c.W - 40 * u, c.H - 8.5 * u, 35 * u, MINU * u, mutedFor(c, bg), { name: 'Side label', face: f.lf, align: 'right', lines: 1 });
  return t;
}

/** Vocabulary word: big word + pronunciation + part of speech / definition, example, synonyms. */
export function i5FcWord(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const paper = '#ffffff';
  c.bg(paper);
  const strip = p.dark ? p.bg : p.accent;
  c.rect(0, 0, 9 * u, c.H, strip, 'Colour strip');
  c.rect(9 * u, 0, 1.4 * u, c.H, p.dark ? p.accent : p.accent2, 'Strip accent');
  const x = 17 * u, w = c.W - x - 8 * u;
  const ink = inkFor(c, paper), acc = read(p.accent, paper, 4.6);
  T(c, k.kicker ?? 'Vocabulary', x, 7 * u, w * 0.7, MINU * u, acc, { name: 'Category', face: f.lf, lines: 1 });
  if (lab(k, 'no')) T(c, lab(k, 'no'), x + w * 0.7, 7 * u, w * 0.3, MINU * u, mutedFor(c, paper), { name: 'Card number', face: f.bf, align: 'right', lines: 1 });
  const word = T(c, k.head, x, 0, w, 17 * u, ink, { name: 'Word', face: f.hf, lines: 1 });
  const pr = k.sub ? T(c, k.sub, x, 0, w, 4.4 * u, mutedFor(c, paper), { name: 'Pronunciation', face: f.bf, lines: 1 }) : null;
  const tot = word.h + (pr ? pr.h + 1.5 * u : 0);
  word.y = (c.H - tot) / 2 - 2 * u;
  if (pr) pr.y = bot(word) + 1.5 * u;
  if (lab(k, 'pos')) pillLabel(c, lab(k, 'pos'), x, c.H - 15 * u, MINU * u, mix(p.accent, '#ffffff', 0.85), bold(f.bf), { name: 'Part of speech', ink: read(p.accent, mix(p.accent, '#ffffff', 0.85), 4.7) });
  side(c, 'Front', paper, f);
  // back
  const bg = p.dark ? mix(p.bg, '#000000', 0.1) : p.bg;
  c.newPage('Back', bg);
  const bi = inkFor(c, bg), bm = mutedFor(c, bg), ba = read(p.accent, bg, 4.6);
  const M = 9 * u, bw = c.W - 2 * M;
  T(c, `${k.head}${lab(k, 'pos') ? ` (${lab(k, 'pos')})` : ''}`, M, 7 * u, bw, MINU * u, ba, { name: 'Word reminder', face: f.lf, lines: 1 });
  const d = T(c, k.body, M, 14 * u, bw, 6.4 * u, bi, { name: 'Definition', face: bold(f.bf, 500), lines: 3, lineH: 1.3 });
  let y = bot(d) + 4 * u;
  if (k.note) {
    const e = T(c, `“${k.note}”`, M + 3 * u, y, bw - 3 * u, 4.4 * u, bm, { name: 'Example sentence', face: f.bf, lines: 2 });
    c.rect(M, y, 0.9 * u, e.h, p.dark ? p.accent : p.accent2, 'Example rule');
    y = bot(e) + 4 * u;
  }
  const syn = k.items ?? [];
  if (syn.length) {
    let px = M;
    const lt = T(c, lab(k, 'synHead', 'Similar'), px, c.H - 15 * u, 30 * u, MINU * u, bm, { name: 'Synonyms label', face: f.lf, lines: 1 });
    c.hug(lt);
    px = lt.x + lt.w + 2.5 * u;
    for (const s of syn) {
      const pl = pillLabel(c, s, px, c.H - 16.4 * u, MINU * u, p.dark ? p.accent : p.accent, bold(f.bf), { name: 'Synonym' });
      vmid(lt, pl[0]!.y + pl[0]!.h / 2);
      px += pl[0]!.w + 2 * u;
    }
  }
}

/** Maths fact: expression on a grid-paper front; answer + dot array on the back. */
export function i5FcMath(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const bg = p.dark ? p.bg : p.accent;
  c.bg(bg);
  const L: Pt[][] = [];
  for (let x = 0; x <= c.W; x += 6 * u) L.push([[x, 0], [x, c.H]]);
  for (let y = 0; y <= c.H; y += 6 * u) L.push([[0, y], [c.W, y]]);
  const g = segs(c, L, withAlpha(isDarkBg(bg) ? '#ffffff' : '#000000', 0.12), Math.max(2, 0.18 * u), 'Grid paper');
  void g;
  const cw = c.W * 0.62, ch = c.H * 0.5, cx = (c.W - cw) / 2, cy = (c.H - ch) / 2 + 3 * u;
  c.rect(cx, cy, cw, ch, '#ffffff', 'Problem card', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 3 * u } });
  const e = T(c, k.head, cx + 4 * u, 0, cw - 8 * u, 20 * u, '#161616', { name: 'Expression', face: bold(f.nf), align: 'center', lines: 1 });
  vmid(e, cy + ch / 2);
  const onb = inkFor(c, bg);
  T(c, k.kicker ?? 'Maths facts', 8 * u, 7 * u, c.W * 0.6, MINU * u, onb, { name: 'Category', face: f.lf, lines: 1 });
  T(c, lab(k, 'prompt', '= ?'), 8 * u, c.H - 13 * u, c.W * 0.5, 6 * u, onb, { name: 'Prompt', face: bold(f.bf), lines: 1 });
  // back
  c.newPage('Back', '#ffffff');
  const acc = read(p.accent, '#ffffff', 4.6);
  const a = T(c, k.body, 6 * u, 0, c.W * 0.42, 30 * u, acc, { name: 'Answer', face: bold(f.nf), align: 'center', lines: 1 });
  vmid(a, c.H / 2 - 4 * u);
  T(c, k.head + ' = ' + (k.body ?? ''), 6 * u, bot(a) + 2 * u, c.W * 0.42, 4.2 * u, inkFor(c, '#ffffff'), { name: 'Full fact', face: f.bf, align: 'center', lines: 1 });
  const R = Number(lab(k, 'r', '0')), C = Number(lab(k, 'c', '0'));
  const ax = c.W * 0.5, aw = c.W * 0.44, ay = 8 * u, ah = c.H - 22 * u;
  c.rect(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, mix(p.accent, '#ffffff', 0.9), 'Array panel', { radius: 3 * u });
  if (R > 0 && C > 0) {
    const s = Math.min(aw / C, ah / R);
    const r = s * 0.34;
    let d = '';
    const ox = ax + (aw - s * C) / 2, oy = ay + (ah - s * R) / 2;
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const cx2 = s * j + s / 2, cy2 = s * i + s / 2; d += `M${(cx2 - r).toFixed(1)} ${cy2.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0Z`; }
    c.path(ox, oy, s * C, s * R, d, p.dark ? p.accent : p.accent, 'Dot array');
  }
  T(c, lab(k, 'hint', `${R} rows of ${C}`), ax, c.H - 11 * u, aw, MINU * u, mutedFor(c, '#ffffff'), { name: 'Array hint', face: f.bf, align: 'center', lines: 1 });
}

/** Question & answer card with Q / A discs and a "did you know" strip. */
export function i5FcQA(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const bg = p.dark ? p.bg : mix(p.accent, '#000000', 0.25);
  c.bg(bg);
  const ink = inkFor(c, bg);
  const D = 26 * u;
  c.circle(8 * u + D / 2, c.H / 2, D / 2, p.dark ? p.accent : p.accent2, 'Q disc');
  const q = T(c, 'Q', 8 * u, 0, D, 16 * u, inkOn(c, p.dark ? p.accent : p.accent2), { name: 'Q letter', face: f.hf, align: 'center', lines: 1 });
  vmid(q, c.H / 2);
  const x = 8 * u + D + 7 * u, w = c.W - x - 8 * u;
  T(c, k.kicker ?? 'Quiz card', x, 8 * u, w, MINU * u, read(p.dark ? p.accent : p.accent2, bg, 4.6), { name: 'Subject', face: f.lf, lines: 1 });
  const qt = T(c, k.head, x, 0, w, 7.4 * u, ink, { name: 'Question', face: f.hf, lines: 4, maxH: c.H - 30 * u, lineH: 1.15 });
  vmid(qt, c.H / 2 + 1 * u);
  side(c, lab(k, 'no', 'Front'), bg, f);
  // back
  const bb = p.dark ? '#ffffff' : p.bg;
  c.newPage('Back', bb);
  const bi = inkFor(c, bb);
  const fill = p.dark ? p.bg : mix(p.accent, '#000000', 0.25);
  c.circle(8 * u + 9 * u, 15 * u, 9 * u, fill, 'A disc');
  const al = T(c, 'A', 8 * u, 0, 18 * u, 10 * u, inkOn(c, fill), { name: 'A letter', face: f.hf, align: 'center', lines: 1 });
  vmid(al, 15 * u);
  const stripH = k.note ? 24 * u : 0;
  const an = T(c, k.body, 32 * u, 0, c.W - 40 * u, 7 * u, bi, { name: 'Answer', face: bold(f.bf, 700), lines: 3, maxH: c.H - stripH - 14 * u, lineH: 1.2 });
  an.y = Math.max(8 * u, (c.H - stripH - an.h) / 2);
  if (k.note) {
    const sy = c.H - stripH;
    const sf = p.dark ? p.accent : p.accent2;
    c.rect(0, sy, c.W, stripH, sf, 'Fact strip');
    const sk = inkFor(c, sf);
    const l = T(c, lab(k, 'factHead', 'Did you know?'), 8 * u, sy, 40 * u, MINU * u, sk, { name: 'Fact label', face: f.lf, lines: 1 });
    const n = T(c, k.note, 8 * u, sy, c.W - 16 * u, 4 * u, sk, { name: 'Fun fact', face: f.bf, lines: 2 });
    const tot = l.h + 1 * u + n.h;
    l.y = sy + (stripH - tot) / 2; n.y = bot(l) + 1 * u;
  }
}

/** Picture card: big picture front; word + letter tiles + sentence back. */
export function i5FcPicture(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const bg = p.dark ? p.bg : p.bg2;
  c.bg(bg);
  const D = c.H * 0.7;
  c.circle(c.W / 2, c.H / 2 - 3 * u, D / 2, '#ffffff', 'Picture circle');
  c.circle(c.W / 2, c.H / 2 - 3 * u, D / 2 + 1.6 * u, { t: 'none' }, 'Picture ring', { stroke: { c: p.accent, w: 1 * u, dash: [2.4 * u, 1.6 * u] } });
  c.icon(k.icon ?? 'noto:red-apple', c.W / 2 - D * 0.33, c.H / 2 - 3 * u - D * 0.33, D * 0.66, '#000000', 'Picture');
  T(c, lab(k, 'prompt', 'What is it?'), 6 * u, c.H - 10 * u, c.W - 12 * u, 4 * u, inkFor(c, bg), { name: 'Prompt', face: bold(f.bf), align: 'center', lines: 1 });
  T(c, k.kicker ?? '', 6 * u, 5 * u, 50 * u, MINU * u, read(p.accent, bg, 4.6), { name: 'Set name', face: f.lf, lines: 1 });
  // back
  c.newPage('Back', '#ffffff');
  const word = (k.head ?? '').toUpperCase();
  const n = word.length, gap = 2 * u;
  const s = Math.min(22 * u, (c.W - 24 * u - gap * (n - 1)) / n);
  const tx = (c.W - (s * n + gap * (n - 1))) / 2, ty = 12 * u;
  const cols = [p.accent, p.dark ? p.surface : p.accent2, mix(p.accent, '#ffffff', 0.3)];
  [...word].forEach((ch, i) => {
    const fill = cols[i % cols.length]!;
    c.rect(tx + i * (s + gap), ty, s, s, fill, 'Letter tile', { radius: 2.4 * u });
    const t = T(c, ch, tx + i * (s + gap), 0, s, s * 0.62, inkOn(c, fill), { name: 'Letter', face: f.hf, align: 'center', lines: 1 });
    vmid(t, ty + s / 2);
  });
  const ic = 22 * u;
  c.icon(k.icon ?? 'noto:red-apple', 14 * u, ty + s + 12 * u, ic, '#000000', 'Small picture');
  const w = T(c, k.head, 14 * u + ic + 5 * u, ty + s + 11 * u, c.W - 33 * u - ic, 13 * u, inkFor(c, '#ffffff'), { name: 'Word', face: f.hf, lines: 1 });
  if (k.note) T(c, k.note, 14 * u + ic + 5 * u, bot(w) + 1.5 * u, c.W - 33 * u - ic, 5.2 * u, mutedFor(c, '#ffffff'), { name: 'Sentence', face: f.bf, lines: 2 });
}

/** Language card: word with a language band on the front; meaning, pronunciation and example pair on the back. */
export function i5FcLang(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const paper = p.dark ? p.bg : '#ffffff';
  c.bg(paper);
  const band = p.dark ? p.accent : p.accent;
  const bh = 15 * u;
  c.rect(0, 0, c.W, bh, band, 'Language band');
  c.rect(0, bh, c.W, 1.2 * u, p.accent2, 'Band accent');
  const bl = T(c, k.kicker ?? 'Language', 8 * u, 0, c.W * 0.6, 4.6 * u, inkOn(c, band), { name: 'Language', face: f.lf, lines: 1 });
  vmid(bl, bh / 2);
  if (lab(k, 'level')) { const lv = T(c, lab(k, 'level'), c.W * 0.6, 0, c.W * 0.4 - 8 * u, MINU * u, inkOn(c, band), { name: 'Level', face: f.bf, align: 'right', lines: 1 }); vmid(lv, bh / 2); }
  const ink = inkFor(c, paper);
  const word = T(c, k.head, 8 * u, 0, c.W - 16 * u, 18 * u, ink, { name: 'Word', face: f.hf, align: 'center', lines: 1 });
  const g = lab(k, 'gender') ? T(c, lab(k, 'gender'), 8 * u, 0, c.W - 16 * u, 4.2 * u, mutedFor(c, paper), { name: 'Grammar note', face: f.bf, align: 'center', lines: 1 }) : null;
  const tot = word.h + (g ? g.h + 2 * u : 0);
  word.y = bh + (c.H - bh - tot) / 2;
  if (g) g.y = bot(word) + 2 * u;
  // back
  c.newPage('Back', p.dark ? mix(p.bg, '#000000', 0.12) : p.bg);
  const bg = p.dark ? mix(p.bg, '#000000', 0.12) : p.bg;
  const bi = inkFor(c, bg), bm = mutedFor(c, bg);
  T(c, lab(k, 'meanHead', 'English'), 8 * u, 7 * u, 50 * u, MINU * u, read(p.accent, bg, 4.6), { name: 'Meaning label', face: f.lf, lines: 1 });
  const m = T(c, k.body, 8 * u, 13 * u, c.W - 16 * u, 15 * u, bi, { name: 'Meaning', face: f.hf, lines: 1 });
  let y = bot(m) + 3 * u;
  if (k.sub) { const pl = pillLabel(c, `say: ${k.sub}`, 8 * u, y, 4.8 * u, p.dark ? p.accent : p.accent, bold(f.bf), { name: 'Pronunciation' }); y = bot(pl[0]!) + 5 * u; }
  const ex = sp(k.note ?? '');
  const codes = sp(lab(k, 'codes', 'ES|EN'));
  ex.slice(0, 2).forEach((s, i) => {
    if (!s) return;
    const code = pillLabel(c, codes[i] ?? '', 8 * u, y + 0.6 * u, 4.2 * u, i ? mix(bi, bg, 0.2) : p.accent2, f.lf, { name: 'Language code', ...(i ? {} : { ink: inkFor(c, p.accent2) }) });
    const t = T(c, s, 8 * u + code[0]!.w + 3 * u, y, c.W - 19 * u - code[0]!.w, 5.4 * u, i ? bm : bi, { name: i ? 'Example translation' : 'Example', face: f.bf, lines: 2 });
    y = Math.max(bot(t), bot(code[0]!)) + 2.6 * u;
  });
}

/** Formula card: concept name on a blueprint grid front; formula + variable legend back. */
export function i5FcFormula(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const bg = p.dark ? p.bg : '#16365c';
  c.bg(bg);
  const L: Pt[][] = [];
  for (let x = 0; x <= c.W; x += 4 * u) L.push([[x, 0], [x, c.H]]);
  for (let y = 0; y <= c.H; y += 4 * u) L.push([[0, y], [c.W, y]]);
  segs(c, L, withAlpha('#ffffff', 0.08), Math.max(2, 0.12 * u), 'Blueprint grid');
  outline(c, 5 * u, 5 * u, c.W - 10 * u, c.H - 10 * u, withAlpha('#ffffff', 0.55), 0.4 * u, 'Blueprint frame');
  const ink = inkFor(c, bg);
  if (k.icon) c.icon(k.icon, c.W / 2 - 7 * u, 15 * u, 14 * u, p.dark ? p.accent : '#9cd3ff', 'Subject icon');
  const t = T(c, k.head, 12 * u, 0, c.W - 24 * u, 11 * u, ink, { name: 'Concept', face: f.hf, align: 'center', lines: 2 });
  vmid(t, c.H / 2 + 6 * u);
  T(c, k.kicker ?? 'Formula card', 12 * u, bot(t) + 3 * u, c.W - 24 * u, MINU * u, read('#9cd3ff', bg, 4.6), { name: 'Subject', face: f.lf, align: 'center', lines: 1 });
  // back
  c.newPage('Back', '#ffffff');
  const acc = p.dark ? p.accent : '#16365c';
  const fm = T(c, k.body, 8 * u, 9 * u, c.W - 16 * u, 16 * u, read(acc, '#ffffff', 4.6), { name: 'Formula', face: bold(f.nf), align: 'center', lines: 1 });
  hr(c, c.W * 0.3, bot(fm) + 3 * u, c.W * 0.4, mix(acc, '#ffffff', 0.5), 0.5 * u, 'Formula rule');
  const items = (k.items ?? []).map((s) => sp(s));
  const cols = 2, cw = (c.W - 16 * u) / cols;
  let y0 = bot(fm) + 8 * u;
  const rh = (c.H - y0 - 7 * u) / Math.ceil(items.length / cols);
  items.forEach(([sym, def], i) => {
    const x = 8 * u + (i % cols) * cw, y = y0 + Math.floor(i / cols) * rh;
    const D = Math.min(rh * 0.85, 13 * u);
    const fill = mix(acc, '#ffffff', 0.85);
    c.circle(x + D / 2, y + rh / 2, D / 2, fill, 'Symbol disc');
    const st = T(c, sym, x, 0, D, D * 0.5, read(acc, fill, 4.6), { name: 'Symbol', face: bold(f.nf), align: 'center', lines: 1 });
    vmid(st, y + rh / 2);
    const dt = T(c, def, x + D + 2.5 * u, 0, cw - D - 4 * u, 5 * u, inkFor(c, '#ffffff'), { name: 'Meaning', face: f.bf, lines: 2, maxH: rh });
    vmid(dt, y + rh / 2);
  });
}

/** History date card: event on a framed parchment front; year, summary and a mini timeline back. */
export function i5FcDate(c: Ctx, k: Copy) {
  const u = c.u, f = faces(c, k), p = c.pal;
  const bg = p.dark ? p.bg : p.bg;
  c.bg(bg);
  const fc = p.dark ? p.accent : p.accent;
  outline(c, 4 * u, 4 * u, c.W - 8 * u, c.H - 8 * u, fc, 0.5 * u, 'Outer frame');
  outline(c, 6.4 * u, 6.4 * u, c.W - 12.8 * u, c.H - 12.8 * u, fc, 0.2 * u, 'Inner frame');
  const ink = inkFor(c, bg);
  const kick = T(c, k.kicker ?? 'History', 14 * u, 0, c.W - 28 * u, MINU * u, read(fc, bg, 4.6), { name: 'Era', face: f.lf, align: 'center', lines: 1 });
  const ev = T(c, k.head, 14 * u, 0, c.W - 28 * u, 9 * u, ink, { name: 'Event', face: f.hf, align: 'center', lines: 3, maxH: c.H * 0.5 });
  const q = T(c, lab(k, 'prompt', 'When did it happen?'), 14 * u, 0, c.W - 28 * u, 4.2 * u, mutedFor(c, bg), { name: 'Prompt', face: f.bf, align: 'center', lines: 1 });
  const tot = kick.h + 3 * u + ev.h + 3 * u + q.h;
  kick.y = (c.H - tot) / 2; ev.y = bot(kick) + 3 * u; q.y = bot(ev) + 3 * u;
  // back
  c.newPage('Back', bg);
  outline(c, 4 * u, 4 * u, c.W - 8 * u, c.H - 8 * u, fc, 0.5 * u, 'Outer frame');
  const yr = T(c, k.body, 11 * u, 12 * u, c.W * 0.36, 24 * u, read(fc, bg, 3.2), { name: 'Year', face: bold(f.nf), lines: 1 });
  const sm = T(c, k.note, c.W * 0.46, 11 * u, c.W * 0.46, 5.4 * u, ink, { name: 'Summary', face: f.bf, lines: 6, maxH: c.H * 0.56, lineH: 1.35 });
  vmid(sm, 10 * u + yr.h / 2 + 4 * u); if (sm.y < 9 * u) sm.y = 9 * u;
  const tlY = c.H - 22 * u, x0 = 14 * u, x1 = c.W - 14 * u;
  hr(c, x0, tlY, x1 - x0, mix(ink, bg, 0.4), 0.5 * u, 'Timeline');
  const [a, b] = sp(lab(k, 'span', '1000|2000')).map(Number) as [number, number];
  const v = Number((k.body ?? '').replace(/[^\d]/g, '')) || a;
  const px = x0 + ((v - a) / (b - a)) * (x1 - x0);
  c.circle(px, tlY, 2.2 * u, fc, 'Timeline marker');
  T(c, String(a), x0 - 6 * u, tlY + 3 * u, 20 * u, MINU * u, mutedFor(c, bg), { name: 'Timeline start', face: f.bf, lines: 1 });
  T(c, String(b), x1 - 14 * u, tlY + 3 * u, 20 * u, MINU * u, mutedFor(c, bg), { name: 'Timeline end', face: f.bf, align: 'right', lines: 1 });
  void yr;
}
