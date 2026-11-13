/**
 * W5-M newsletters (A4): Magazine, Sidebar, Cards, Classic, School, Tech changelog, Letter, Photo grid, Stats, Two-page.
 * Copy: brand (masthead), kicker (issue line), head + body (lead story, paragraphs split by \n), items ("Title|text"
 * secondary stories), labels.dates ("12 Mar|What"), quote/author, stats, cta, name/role (letter signatory),
 * labels.photo (comma list of photo themes), labels.tags ("New,Improved,…" for the tech changelog).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy, Stat } from '../copy.ts';
import { th, on, lab, type Th, H, B, L, T, vs, vmid, rr, hr, frame, mix, withAlpha, bars, wavesD, dotsD, bot, initials, faceOf } from './w5m-kit.ts';

const parts = (s: string) => s.split('|').map((x) => x.trim());
const paras = (k: Copy) => (k.body ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
const photoN = (k: Copy, i: number) => { const a = lab(k, 'photo').split(',').map((x) => x.trim()).filter(Boolean); return a.length ? a[i % a.length] : undefined; };
const dates = (k: Copy) => lab(k, 'dates').split(';').map((x) => x.trim()).filter(Boolean).map(parts);
const tops = (o: Obj[]) => Math.max(...o.map((x) => x.y + x.h));

/** Text columns from paragraphs, fitted into the box (all columns shrink together). */
function columns(c: Ctx, t: Th, ps: string[], x: number, y: number, w: number, h: number, n: number, o: { size?: number; gap?: number; col?: string } = {}) {
  const u = c.u, gap = o.gap ?? 3 * u, cw = (w - gap * (n - 1)) / n;
  const per = Math.ceil(ps.length / n);
  let k = 1.4;
  for (let it = 0; it < 20; it++) {
    const before = new Set(c.page.objects);
    let ok = true;
    for (let j = 0; j < n; j++) {
      const r = vs(c, x + j * (cw + gap), cw, y, y + h, ps.slice(j * per, (j + 1) * per).map((p, i) => ({ s: p, size: (o.size ?? 1.45) * u * k, color: o.col ?? t.mut, face: t.bf, name: `Story text ${j + 1}.${i + 1}`, lines: 30, gap: 1 })));
      if (r.k < 0.999) ok = false;
    }
    if (ok || it === 19) return;
    c.page.objects = c.page.objects.filter((ob) => before.has(ob));
    k *= 0.95;
  }
}
/** Small story: title + text (+ optional kicker). */
function story(c: Ctx, t: Th, s: string, x: number, y0: number, w: number, y1: number, o: { size?: number; kick?: string; anchor?: 'top' | 'middle'; scale?: number } = {}) {
  const [a, b] = parts(s);
  const u = c.u;
  return vs(c, x, w, y0, y1, [
    o.kick ? { s: o.kick, size: 1.2 * u, color: t.accT, face: t.lf, name: 'Story kicker', lines: 1 } : null,
    { s: a, size: (o.size ?? 2.1) * u, color: t.ink, face: t.hf, name: 'Story title', lines: 3, gap: 0.6 },
    b ? { s: b, size: 1.4 * u * (o.scale ?? 1), color: t.mut, face: t.bf, name: 'Story text', lines: 8, gap: 0.8 } : null,
  ], { anchor: o.anchor ?? 'top' });
}
/** Masthead line: name + issue line, returns bottom. */
function mast(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, o: { size?: number; align?: 'left' | 'center'; ink?: string; mut?: string; upper?: boolean } = {}) {
  const u = c.u;
  const m = T(c, k.brand, x, y, w, (o.size ?? 6) * u, o.ink ?? t.ink, { face: t.hf, lines: 1, align: o.align ?? 'left', name: 'Masthead', ...(o.upper ? { upper: true } : {}) });
  const i = L(c, t, k.kicker, x, bot(m) + 0.8 * u, w, 1.3 * u, o.mut ?? t.mut, { name: 'Issue line', align: o.align ?? 'left', lines: 2 });
  return bot(i);
}
/** Date list rows. */
function dateRows(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, o: { ink?: string; acc?: string; chip?: string; chipInk?: string; max?: number } = {}) {
  const u = c.u;
  let yy = y;
  for (const [d, what] of dates(k).slice(0, o.max ?? 5)) {
    const cw = 10 * u, ch = 3.4 * u;
    rr(c, x, yy, cw, ch, o.chip ?? t.acc, 'Date chip', 0.6 * u);
    vmid(T(c, d, x, yy, cw, 1.25 * u, o.chipInk ?? t.onAcc, { face: t.bb, lines: 1, align: 'center', name: 'Date' }), yy + ch / 2);
    const tx = T(c, what, x + cw + 1.4 * u, yy, w - cw - 1.4 * u, 1.35 * u, o.ink ?? t.ink, { face: t.bf, lines: 2, name: 'Event' });
    vmid(tx, yy + ch / 2);
    if (tx.h > ch) tx.y = yy;
    yy = Math.max(yy + ch, bot(tx)) + 1.2 * u;
  }
  return yy;
}
const footer = (c: Ctx, t: Th, k: Copy, M: number, col = t.mut) =>
  T(c, [k.web, k.email, k.phone].filter(Boolean).join('   ·   '), M, c.H - M * 0.6 - 1.4 * c.u, c.W - 2 * M, 1.25 * c.u, col, { face: t.bf, lines: 1, align: 'center', name: 'Footer' });

/* 1. Magazine: masthead band, hero photo, lead, three stories */
export function m5NlMagazine(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5.5 * u;
  const bh = 13 * u;
  rr(c, 0, 0, c.W, bh, t.acc, 'Masthead band');
  const a = on(t, t.acc);
  const m = T(c, k.brand, M, 0, c.W * 0.6, 6.4 * u, a.ink, { face: t.hf, lines: 1, name: 'Masthead' });
  vmid(m, bh / 2);
  vmid(T(c, k.kicker, c.W * 0.6, 0, c.W * 0.4 - M, 1.3 * u, a.ink, { face: t.lf, lines: 2, align: 'right', name: 'Issue line' }), bh / 2);
  const ph = c.H * 0.3;
  frame(c, 0, bh, c.W, ph, 'rect', photoN(k, 0), { name: 'Hero photo' });
  const y0 = bh + ph + 3.4 * u;
  const hd = H(c, t, k.head, M, y0, c.W - 2 * M, 4.6 * u, t.ink, { lines: 2, name: 'Lead headline' });
  const sy = bot(hd) + 2 * u;
  const lh = c.H * 0.32;
  columns(c, t, paras(k), M, sy, c.W - 2 * M, lh - (sy - y0), 2);
  const y2 = y0 + lh + 2 * u;
  hr(c, M, y2, c.W - 2 * M, t.ink, 0.2 * u, 'Rule');
  const it = (k.items ?? []).slice(0, 3);
  const cw = (c.W - 2 * M - 6 * u) / 3;
  it.forEach((s, i) => {
    if (i) rr(c, M + i * (cw + 3 * u) - 1.5 * u, y2 + 2.4 * u, 0.1 * u, c.H - y2 - 9 * u, t.line, 'Column rule');
    story(c, t, s, M + i * (cw + 3 * u), y2 + 2.4 * u, cw, c.H - 6.5 * u, { kick: ['News', 'People', 'Ahead'][i] });
  });
  footer(c, t, k, M);
}

/* 2. Sidebar: coloured contents column + main stories */
export function m5NlSidebar(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u;
  const sw = c.W * 0.3;
  rr(c, 0, 0, sw, c.H, t.acc, 'Sidebar');
  const s = on(t, t.acc);
  let y = M;
  L(c, s, 'In this issue', M, y, sw - 2 * M, 1.4 * u, s.ink, { name: 'Sidebar title' });
  y += 3.4 * u;
  (k.items ?? []).forEach((it, i) => {
    const n = H(c, s, String(i + 1).padStart(2, '0'), M, y, 5 * u, 2.6 * u, s.ink, { lines: 1, face: t.nf, name: 'Contents number' });
    const tx = T(c, parts(it)[0], M + 5.4 * u, y + 0.3 * u, sw - 2 * M - 5.4 * u, 1.45 * u, s.ink, { face: t.bb, lines: 3, name: 'Contents item' });
    y = Math.max(bot(n), bot(tx)) + 1.4 * u;
  });
  y += 2 * u;
  hr(c, M, y, sw - 2 * M, withAlpha(s.ink, 0.4), 0.1 * u, 'Sidebar rule');
  L(c, s, 'Dates', M, y + 2 * u, sw - 2 * M, 1.4 * u, s.ink, { name: 'Sidebar title' });
  y = dateRows(c, s, k, M, y + 5.4 * u, sw - 2 * M, { chip: s.ink, chipInk: t.acc, ink: s.ink });
  if (k.quote) {
    const q = vs(c, M, sw - 2 * M, y + 2 * u, c.H - M - 6 * u, [
      { s: '“' + k.quote + '”', size: 2 * u, color: s.ink, face: t.hf, name: 'Sidebar quote', lines: 8 },
      { s: k.author, size: 1.25 * u, color: s.ink, face: t.lf, name: 'Quote author', lines: 2, gap: 1 },
    ]);
    void q;
  }
  T(c, [k.web, k.email].filter(Boolean).join('\n'), M, c.H - M - 4 * u, sw - 2 * M, 1.25 * u, s.ink, { face: t.bf, lines: 2, name: 'Contacts' });
  const x = sw + M, w = c.W - x - M;
  const mb = mast(c, t, k, x, M, w, { size: 6.4 });
  hr(c, x, mb + 2 * u, w, t.ink, 0.25 * u, 'Rule');
  const ph = c.H * 0.24;
  frame(c, x, mb + 4.4 * u, w, ph, 'rect', photoN(k, 0), { name: 'Lead photo', radius: 0.6 * u });
  const hd = H(c, t, k.head, x, mb + 7.4 * u + ph, w, 4 * u, t.ink, { lines: 3, name: 'Lead headline' });
  const by = bot(hd) + 1.6 * u;
  columns(c, t, paras(k), x, by, w, c.H * 0.7 - by, 2, { gap: 2.4 * u });
  const it = (k.items ?? []).slice(0, 2);
  const cw = (w - 3 * u) / 2, y2 = c.H * 0.72;
  hr(c, x, y2, w, t.line, 0.12 * u, 'Rule');
  it.forEach((s2, i) => story(c, t, s2, x + i * (cw + 3 * u), y2 + 2.2 * u, cw, c.H - M));
}

/* 3. Cards: header band + wide lead card + 2×2 story cards */
export function m5NlCards(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 4.4 * u, g = 2 * u;
  c.bg(mix(t.bg, t.ink, t.dark ? 0.03 : 0.04));
  const mb = mast(c, t, k, M, M, c.W - 2 * M, { size: 5.6 });
  const y0 = mb + 3 * u;
  const lw = c.W - 2 * M, lh = c.H * 0.27;
  rr(c, M, y0, lw, lh, t.surf, 'Lead card', 2 * u);
  const ls = on(t, t.surf);
  frame(c, M, y0, lw * 0.46, lh, 'rect', photoN(k, 0), { name: 'Lead photo', radius: 2 * u });
  vs(c, M + lw * 0.46 + 3.4 * u, lw * 0.54 - 6.8 * u, y0 + 3 * u, y0 + lh - 3 * u, [
    { s: 'Top story', size: 1.25 * u, color: ls.accT, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 3.6 * u, color: ls.ink, face: t.hf, name: 'Lead headline', lines: 3, gap: 1 },
    { s: paras(k)[0], size: 1.45 * u, color: ls.mut, face: t.bf, name: 'Lead text', lines: 9, gap: 1.2 },
  ], { anchor: 'middle' });
  const y1 = y0 + lh + g, ch = (c.H - y1 - 7 * u - g) / 2, cw = (lw - g) / 2;
  (k.items ?? []).slice(0, 4).forEach((s, i) => {
    const x = M + (i % 2) * (cw + g), y = y1 + Math.floor(i / 2) * (ch + g);
    rr(c, x, y, cw, ch, t.surf, 'Story card', 2 * u);
    const ss = on(t, t.surf);
    const fh = ch * 0.42;
    frame(c, x, y, cw, fh, 'rect', photoN(k, i + 1), { name: 'Story photo', radius: 2 * u });
    story(c, ss, s, x + 2.6 * u, y + fh + 2 * u, cw - 5.2 * u, y + ch - 2 * u, { size: 2.2 });
  });
  footer(c, t, k, M);
}

/* 4. Classic: centred serif masthead, rules, 3 columns, pull quote, dates strip */
export function m5NlClassic(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  hr(c, M, M, c.W - 2 * M, t.ink, 0.3 * u, 'Rule');
  const m = T(c, k.brand, M, M + 1.6 * u, c.W - 2 * M, 7 * u, t.ink, { face: t.hf, lines: 1, align: 'center', name: 'Masthead' });
  hr(c, M, bot(m) + 1.4 * u, c.W - 2 * M, t.ink, 0.1 * u, 'Rule');
  const il = L(c, t, k.kicker, M, bot(m) + 2.4 * u, c.W - 2 * M, 1.3 * u, t.mut, { name: 'Issue line', align: 'center' });
  hr(c, M, bot(il) + 1 * u, c.W - 2 * M, t.ink, 0.3 * u, 'Rule');
  const hd = H(c, t, k.head, M, bot(il) + 4 * u, c.W - 2 * M, 5 * u, t.ink, { lines: 2, align: 'center', name: 'Lead headline' });
  const y0 = bot(hd) + 3 * u;
  const pw = (c.W - 2 * M) * 0.36;
  frame(c, M, y0, c.W - 2 * M - pw - 3 * u, c.H * 0.24, 'rect', photoN(k, 0), { name: 'Lead photo' });
  rr(c, c.W - M - pw, y0, pw, c.H * 0.24, t.soft, 'Pull quote box');
  const qs = on(t, t.soft);
  vs(c, c.W - M - pw + 3 * u, pw - 6 * u, y0 + 3 * u, y0 + c.H * 0.24 - 3 * u, [
    { s: '“' + (k.quote ?? '') + '”', size: 2.6 * u, color: qs.ink, face: t.hf, name: 'Pull quote', lines: 7 },
    { s: k.author, size: 1.25 * u, color: qs.accT, face: t.lf, name: 'Quote author', lines: 2, gap: 1.4 },
  ], { anchor: 'middle' });
  const y1 = y0 + c.H * 0.24 + 3 * u;
  const dh = 15 * u;
  columns(c, t, paras(k).concat((k.items ?? []).slice(0, 2).map((s) => parts(s).join('. '))), M, y1, c.W - 2 * M, c.H - M - dh - y1 - 2 * u, 3, { size: 1.42 });
  const dy = c.H - M - dh;
  hr(c, M, dy, c.W - 2 * M, t.ink, 0.2 * u, 'Rule');
  L(c, t, 'Diary dates', M, dy + 1.6 * u, 40 * u, 1.4 * u, t.accT, { name: 'Dates title' });
  const ds = dates(k).slice(0, 4);
  const cw = (c.W - 2 * M) / Math.max(1, ds.length);
  ds.forEach(([d, w], i) => {
    const dd = T(c, d, M + i * cw, dy + 5 * u, cw - 2 * u, 2.2 * u, t.ink, { face: t.hf, lines: 1, name: 'Date' });
    T(c, w, M + i * cw, bot(dd) + 0.4 * u, cw - 2 * u, 1.3 * u, t.mut, { face: t.bf, lines: 2, name: 'Event' });
  });
}

/* 5. School: wavy header, hello note, date chips, rounded boxes */
export function m5NlSchool(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u;
  const hh = c.H * 0.15;
  const wave = `M0 0H${c.W}V${hh * 0.82}` + Array.from({ length: 9 }, (_, i) => { const x0 = c.W - (i * c.W) / 8; return `Q${Math.round(x0 - c.W / 16)} ${Math.round(hh * (i % 2 ? 0.7 : 1.0))} ${Math.round(x0 - c.W / 8)} ${Math.round(hh * 0.85)}`; }).join('') + 'V0Z';
  c.path(0, 0, c.W, hh, wave, t.acc, 'Wavy header');
  const a = on(t, t.acc);
  c.circle(c.W - M - 7 * u, hh * 0.38, 6 * u, t.acc2, 'Header circle');
  c.path(c.W - M - 24 * u, hh * 0.12, 8 * u, 8 * u, dotsD(8 * u, 8 * u, 2 * u, 0.4 * u), withAlpha(a.ink, 0.5), 'Header dots');
  const m = T(c, k.brand, M, M * 0.8, c.W * 0.62, 5.6 * u, a.ink, { face: t.hf, lines: 1, name: 'Masthead' });
  L(c, a, k.kicker, M, bot(m) + 0.6 * u, c.W * 0.6, 1.3 * u, a.ink, { name: 'Issue line', lines: 2 });
  const y0 = hh + 2 * u;
  const pw = c.W * 0.34;
  frame(c, c.W - M - pw, y0, pw, pw * 0.8, 'rounded', photoN(k, 0), { name: 'Photo frame' });
  vs(c, M, c.W - 2 * M - pw - 3 * u, y0, y0 + pw * 0.8, [
    { s: k.head, size: 3.4 * u, color: t.ink, face: t.hf, name: 'Lead headline', lines: 3 },
    { s: paras(k).join(' '), size: 1.45 * u, color: t.mut, face: t.bf, name: 'Lead text', lines: 14, gap: 1.2 },
    { s: k.name ? `— ${k.name}, ${k.role}` : undefined, size: 1.35 * u, color: t.accT, face: t.bb, name: 'Signed', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  let y = y0 + pw * 0.8 + 3 * u;
  L(c, t, 'Coming up', M, y, 40 * u, 1.5 * u, t.accT, { name: 'Section title' });
  y += 3.6 * u;
  const ds = dates(k).slice(0, 4), dw = (c.W - 2 * M - 4.5 * u) / 4;
  ds.forEach(([d, w], i) => {
    const x = M + i * (dw + 1.5 * u);
    const col = i % 2 ? t.acc2 : t.acc;
    rr(c, x, y, dw, 11 * u, col, 'Date card', 1.6 * u);
    const dc = on(t, col);
    vs(c, x + 1.6 * u, dw - 3.2 * u, y + 1.2 * u, y + 11 * u - 1.2 * u, [
      { s: d, size: 2 * u, color: dc.ink, face: t.hf, name: 'Date', lines: 1 },
      { s: w, size: 1.25 * u, color: dc.ink, face: t.bf, name: 'Event', lines: 3, gap: 0.4 },
    ], { anchor: 'middle' });
  });
  y += 14 * u;
  const it = (k.items ?? []).slice(0, 4), bw = (c.W - 2 * M - 2 * u) / 2, bh = (c.H - y - M - 2 * u) / 2;
  it.forEach((s, i) => {
    const x = M + (i % 2) * (bw + 2 * u), yy = y + Math.floor(i / 2) * (bh + 2 * u);
    rr(c, x, yy, bw, bh, t.surf, 'Story box', 2.4 * u, { stroke: { c: i % 2 ? t.acc2 : t.acc, w: 0.3 * u } });
    story(c, on(t, t.surf), s, x + 3 * u, yy + 2.4 * u, bw - 6 * u, yy + bh - 2.4 * u, { size: 2.8, scale: 1.3, anchor: 'middle' });
  });
}

/* 6. Tech changelog: dark header, numbered sections, tag pills, tip box */
export function m5NlTech(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u;
  const hh = c.H * 0.2;
  const dk = t.dark ? mix(t.bg, '#000000', 0.35) : mix(t.acc, '#000000', 0.62);
  rr(c, 0, 0, c.W, hh, dk, 'Header');
  c.path(c.W * 0.55, 0, c.W * 0.45, hh, wavesD(c.W * 0.45, hh, 9, 1.2 * u, 1.2), { t: 'none' }, 'Header lines', { stroke: { c: withAlpha(t.acc, 0.6), w: 0.12 * u } });
  const d = on(t, dk);
  L(c, d, k.kicker, M, M, c.W - 2 * M, 1.3 * u, d.ink, { name: 'Issue line' });
  const m = T(c, k.brand, M, M + 3 * u, c.W * 0.6, 3 * u, d.ink, { face: t.lf, lines: 1, upper: false, name: 'Masthead' });
  H(c, d, k.head, M, bot(m) + 1.6 * u, c.W * 0.7, 4.2 * u, d.ink, { lines: 2, name: 'Lead headline' });
  let y = hh + 3.4 * u;
  const st: Stat[] = k.stats ?? [];
  if (st.length) {
    const cw = (c.W - 2 * M) / st.length;
    st.forEach((s, i) => {
      const v = H(c, t, s.v, M + i * cw, y, cw - 2 * u, 4.4 * u, t.accT, { lines: 1, face: t.nf, name: 'Stat number' });
      T(c, s.l, M + i * cw, bot(v) + 0.4 * u, cw - 2 * u, 1.3 * u, t.mut, { face: t.bf, lines: 2, name: 'Stat label' });
    });
    y += 10.5 * u;
  }
  hr(c, M, y, c.W - 2 * M, t.line, 0.12 * u, 'Rule');
  y += 2.4 * u;
  L(c, t, "What's new", M, y, 40 * u, 1.5 * u, t.accT, { name: 'Section title' });
  y += 3.6 * u;
  const tags = lab(k, 'tags', 'New,Improved,Fixed,New,Beta').split(',');
  const it = k.items ?? [];
  const tipH = 13 * u, avail = c.H - M - tipH - 3 * u - y;
  const rh = avail / Math.max(1, it.length);
  it.forEach((s, i) => {
    const yy = y + i * rh;
    const [a, b] = parts(s);
    const n = H(c, t, String(i + 1).padStart(2, '0'), M, yy, 6 * u, 2.4 * u, t.mut, { lines: 1, face: t.lf, name: 'Item number' });
    void n;
    const tg = tags[i % tags.length]!;
    const pw = 12 * u;
    const pcol = tg === 'Fixed' ? t.line : tg === 'Improved' ? t.acc2 : t.acc;
    rr(c, c.W - M - pw, yy, pw, 3 * u, pcol, 'Tag pill', 1.5 * u);
    vmid(T(c, tg, c.W - M - pw, yy, pw, 1.2 * u, on(t, pcol).ink, { face: t.bb, lines: 1, align: 'center', name: 'Tag' }), yy + 1.5 * u);
    vs(c, M + 6 * u, c.W - 2 * M - 6 * u - pw - 3 * u, yy, yy + rh - 1.6 * u, [
      { s: a, size: 2 * u, color: t.ink, face: t.hf, name: 'Item title', lines: 2 },
      { s: b, size: 1.4 * u, color: t.mut, face: t.bf, name: 'Item text', lines: 4, gap: 0.5 },
    ]);
    if (i < it.length - 1) hr(c, M + 6 * u, yy + rh - 0.8 * u, c.W - 2 * M - 6 * u, t.line, 0.08 * u, 'Item rule');
  });
  const ty = c.H - M - tipH;
  rr(c, M, ty, c.W - 2 * M, tipH, dk, 'Tip box', 1.2 * u);
  rr(c, M, ty, 0.8 * u, tipH, t.acc, 'Tip accent');
  vs(c, M + 4 * u, c.W - 2 * M - 8 * u, ty + 2 * u, ty + tipH - 2 * u, [
    { s: 'Tip of the month', size: 1.3 * u, color: d.accT, face: t.lf, name: 'Tip title', lines: 1 },
    { s: k.cta, size: 1.6 * u, color: d.ink, face: t.bf, name: 'Tip text', lines: 3, gap: 0.8 },
  ], { anchor: 'middle' });
}

/* 7. Letter: from the director (portrait frame, signature) + highlights */
export function m5NlLetter(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const mb = mast(c, t, k, M, M, c.W - 2 * M, { size: 5.6, align: 'center' });
  hr(c, c.W / 2 - 8 * u, mb + 2 * u, 16 * u, t.acc, 0.35 * u, 'Rule');
  const y0 = mb + 5.4 * u;
  const D = 16 * u;
  frame(c, M, y0, D, D, 'circle', 'none', { name: 'Portrait frame' });
  const fx = M + D + 3 * u;
  const lt = L(c, t, 'A letter from', fx, y0 + 3 * u, c.W - fx - M, 1.3 * u, t.accT, { name: 'Letter label' });
  const nm = H(c, t, `${k.name}, ${k.role}`, fx, bot(lt) + 0.6 * u, c.W - fx - M, 2.6 * u, t.ink, { lines: 2, name: 'Letter from' });
  void nm;
  const ly = y0 + D + 3 * u;
  const hd = H(c, t, k.head, M, ly, c.W - 2 * M, 3.8 * u, t.ink, { lines: 2, name: 'Lead headline' });
  const by = bot(hd) + 2 * u;
  const lh = c.H * 0.6 - by;
  columns(c, t, paras(k), M, by, c.W - 2 * M, lh - 7 * u, 2, { size: 1.5 });
  const sig = T(c, k.name, M, by + lh - 6 * u, 60 * u, 3.4 * u, t.accT, { face: faceOf('homemade-apple', 400, { lineH: 1.4, scale: 0.9 }), lines: 1, name: 'Signature' });
  void sig;
  const y1 = c.H * 0.62;
  rr(c, 0, y1, c.W, c.H - y1, t.soft, 'Lower band');
  const s = on(t, t.soft);
  L(c, s, 'Highlights', M, y1 + 3 * u, 40 * u, 1.4 * u, s.accT, { name: 'Section title' });
  const st = k.stats ?? [];
  const cw = (c.W - 2 * M) / Math.max(1, st.length);
  st.forEach((x, i) => {
    const v = H(c, s, x.v, M + i * cw, y1 + 6.4 * u, cw - 2 * u, 5 * u, s.accT, { lines: 1, face: t.nf, name: 'Stat number' });
    T(c, x.l, M + i * cw, bot(v) + 0.4 * u, cw - 3 * u, 1.35 * u, s.mut, { face: t.bf, lines: 2, name: 'Stat label' });
  });
  const y2 = y1 + 20 * u;
  const lw = (c.W - 2 * M) * 0.55;
  (k.items ?? []).slice(0, 2).forEach((it, i) => story(c, s, it, M, y2 + i * ((c.H - y2 - M) / 2), lw, y2 + (i + 1) * ((c.H - y2 - M) / 2) - 2 * u, { size: 2 }));
  const dx = M + lw + 5 * u;
  L(c, s, 'Dates for your diary', dx, y2, c.W - dx - M, 1.35 * u, s.accT, { name: 'Dates title' });
  dateRows(c, s, k, dx, y2 + 3.6 * u, c.W - dx - M);
}

/* 8. Photo grid: masthead, 4-photo mosaic with captions, lead + stories */
export function m5NlPhotoGrid(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u, g = 1.2 * u;
  const m = T(c, k.brand, M, M, c.W * 0.7, 6.6 * u, t.ink, { face: t.hf, lines: 1, name: 'Masthead' });
  L(c, t, k.kicker, c.W * 0.6, M + 1 * u, c.W * 0.4 - M, 1.3 * u, t.mut, { name: 'Issue line', align: 'right', lines: 2 });
  rr(c, M, bot(m) + 1.2 * u, c.W - 2 * M, 0.5 * u, t.acc, 'Rule');
  const y0 = bot(m) + 3.6 * u, gh = c.H * 0.36, W = c.W - 2 * M;
  const cells: [number, number, number, number][] = [[0, 0, 0.58, 1], [0.58, 0, 0.42, 0.5], [0.58, 0.5, 0.21, 0.5], [0.79, 0.5, 0.21, 0.5]];
  cells.forEach(([x, y, w, h], i) => frame(c, M + x * W + (x ? g / 2 : 0), y0 + y * gh + (y ? g / 2 : 0), w * W - (x ? g / 2 : 0) - (x + w < 0.99 ? g / 2 : 0), h * gh - (y ? g / 2 : 0) - (y + h < 0.99 ? g / 2 : 0), 'rect', photoN(k, i), { name: 'Gallery photo' }));
  const cap = rr(c, M, y0 + gh - 6 * u, W * 0.58 - g / 2, 6 * u, withAlpha('#111111', 0.86), 'Caption band');
  void cap;
  T(c, lab(k, 'caption', 'Photos from this month'), M + 2 * u, y0 + gh - 4.4 * u, W * 0.56 - 4 * u, 1.35 * u, '#ffffff', { face: t.bb, lines: 1, name: 'Caption' });
  const y1 = y0 + gh + 3.4 * u;
  const lw = W * 0.58;
  const hd = H(c, t, k.head, M, y1, lw, 3.8 * u, t.ink, { lines: 3, name: 'Lead headline' });
  columns(c, t, paras(k), M, bot(hd) + 1.6 * u, lw, c.H - M - 3 * u - bot(hd) - 1.6 * u, 1, { size: 1.5 });
  const sx = M + lw + 4 * u, sw = W - lw - 4 * u;
  rr(c, sx - 2 * u, y1, 0.1 * u, c.H - M - y1, t.line, 'Column rule');
  const it = (k.items ?? []).slice(0, 3);
  const sh = (c.H - M - y1) / Math.max(1, it.length);
  it.forEach((s, i) => story(c, t, s, sx, y1 + i * sh, sw, y1 + (i + 1) * sh - 2 * u, { size: 2, kick: dates(k)[i]?.[0] }));
}

/* 9. Stats: KPI tiles, bar chart, stories */
export function m5NlStats(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u;
  const mb = mast(c, t, k, M, M, c.W - 2 * M, { size: 5.4 });
  hr(c, M, mb + 1.8 * u, c.W - 2 * M, t.ink, 0.2 * u, 'Rule');
  const hd = H(c, t, k.head, M, mb + 4 * u, c.W - 2 * M, 4.2 * u, t.ink, { lines: 2, name: 'Lead headline' });
  const intro = B(c, t, paras(k)[0], M, bot(hd) + 1.4 * u, c.W * 0.8, 1.5 * u, t.mut, { lines: 4, name: 'Intro' });
  let y = bot(intro) + 3 * u;
  const st = k.stats ?? [];
  const g = 1.6 * u, cw = (c.W - 2 * M - g * (st.length - 1)) / Math.max(1, st.length);
  st.forEach((s, i) => {
    const x = M + i * (cw + g);
    const f = i === 0 ? t.acc : t.soft;
    rr(c, x, y, cw, 13 * u, f, 'KPI tile', 1.2 * u);
    const ft = on(t, f);
    const v = H(c, ft, s.v, x + 2 * u, y + 2 * u, cw - 4 * u, 4.6 * u, i === 0 ? ft.ink : ft.accT, { lines: 1, face: t.nf, name: 'KPI value' });
    T(c, s.l, x + 2 * u, bot(v) + 0.6 * u, cw - 4 * u, 1.3 * u, ft.ink, { face: t.bf, lines: 2, name: 'KPI label' });
  });
  y += 16 * u;
  const chW = (c.W - 2 * M) * 0.56, chH = c.H * 0.27;
  L(c, t, lab(k, 'chart', 'Monthly trend'), M, y, chW, 1.35 * u, t.accT, { name: 'Chart title' });
  const vals = lab(k, 'vals', '12,15,14,19,22,26').split(',').map(Number);
  bars(c, t, M, y + 3.4 * u, chW, chH - 3.4 * u, vals, ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], { hi: vals.length - 1, size: 1.3 * u, radius: 0.4 * u });
  const sx = M + chW + 4 * u, sw = c.W - M - sx;
  vs(c, sx, sw, y, y + chH, [
    { s: '“' + (k.quote ?? '') + '”', size: 2.4 * u, color: t.ink, face: t.hf, name: 'Quote', lines: 7 },
    { s: k.author, size: 1.25 * u, color: t.accT, face: t.lf, name: 'Quote author', lines: 2, gap: 1.4 },
  ], { anchor: 'middle' });
  y += chH + 3 * u;
  hr(c, M, y, c.W - 2 * M, t.line, 0.12 * u, 'Rule');
  const it = (k.items ?? []).slice(0, 3), sc = (c.W - 2 * M - 6 * u) / 3;
  it.forEach((s, i) => story(c, t, s, M + i * (sc + 3 * u), y + 2.4 * u, sc, c.H - M - 3 * u, { size: 2 }));
  footer(c, t, k, M);
}

/* 10. Two-page: cover page + inside page with spotlight Q&A and events table */
export function m5NlTwoPage(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  // page 1
  const ph = c.H * 0.5;
  frame(c, 0, 0, c.W, ph, 'rect', photoN(k, 0), { name: 'Cover photo' });
  rr(c, M, ph - 12 * u, c.W - 2 * M, 24 * u, t.acc, 'Masthead block');
  const a = on(t, t.acc);
  const m = T(c, k.brand, M + 3 * u, ph - 9 * u, c.W - 2 * M - 6 * u, 7 * u, a.ink, { face: t.hf, lines: 1, name: 'Masthead' });
  L(c, a, k.kicker, M + 3 * u, bot(m) + 1 * u, c.W - 2 * M - 6 * u, 1.35 * u, a.ink, { name: 'Issue line' });
  const y0 = ph + 16 * u;
  const lw = (c.W - 2 * M) * 0.6;
  const hd = H(c, t, k.head, M, y0, lw, 4.4 * u, t.ink, { lines: 3, name: 'Lead headline' });
  columns(c, t, paras(k), M, bot(hd) + 1.6 * u, lw, c.H - M - bot(hd) - 1.6 * u, 1, { size: 1.5 });
  const sx = M + lw + 5 * u, sw = c.W - M - sx;
  L(c, t, 'Inside', sx, y0, sw, 1.4 * u, t.accT, { name: 'Contents title' });
  let y = y0 + 3.6 * u;
  (k.items ?? []).forEach((s, i) => {
    const tx = T(c, parts(s)[0], sx, y, sw - 6 * u, 1.6 * u, t.ink, { face: t.bb, lines: 2, name: 'Contents item' });
    T(c, `p${i < 1 ? 1 : 2}`, c.W - M - 5 * u, y, 5 * u, 1.4 * u, t.mut, { face: t.bf, lines: 1, align: 'right', name: 'Page ref' });
    y = bot(tx) + 0.8 * u;
    hr(c, sx, y, sw, t.line, 0.08 * u, 'Contents rule');
    y += 1.2 * u;
  });
  // page 2
  c.newPage('Inside', t.bg);
  L(c, t, `${k.brand} · ${k.kicker}`, M, M * 0.6, c.W - 2 * M, 1.2 * u, t.mut, { name: 'Running head' });
  const sy = M + 2 * u;
  const pw = (c.W - 2 * M) * 0.36;
  frame(c, M, sy, pw, pw * 1.15, 'rounded', 'none', { name: 'Portrait frame', radius: 1.2 * u });
  const qa = lab(k, 'qa').split(';').map((x) => x.trim()).filter(Boolean).map(parts);
  vs(c, M + pw + 4 * u, c.W - 2 * M - pw - 4 * u, sy, sy + pw * 1.15, [
    { s: 'Spotlight', size: 1.4 * u, color: t.accT, face: t.lf, name: 'Section title', lines: 1 },
    { s: k.name, size: 4 * u, color: t.ink, face: t.hf, name: 'Spotlight name', lines: 2, gap: 0.8 },
    { s: k.role, size: 1.5 * u, color: t.mut, face: t.bf, name: 'Spotlight role', lines: 2, gap: 0.4 },
    ...qa.flatMap(([q, an2], i) => [
      { s: q, size: 1.55 * u, color: t.ink, face: t.bb, name: `Question ${i + 1}`, lines: 2, gap: 2 },
      { s: an2, size: 1.45 * u, color: t.mut, face: t.bf, name: `Answer ${i + 1}`, lines: 6, gap: 0.5 },
    ]),
  ], { anchor: 'top' });
  y = sy + pw * 1.15 + 5 * u;
  rr(c, M, y, c.W - 2 * M, 0.5 * u, t.acc, 'Rule');
  L(c, t, 'What’s on', M, y + 2.4 * u, 40 * u, 1.5 * u, t.accT, { name: 'Section title' });
  y += 6 * u;
  const rows = dates(k);
  const rh = 5.6 * u;
  rows.forEach(([d, w, where], i) => {
    const yy = y + i * rh;
    if (i % 2 === 0) rr(c, M, yy, c.W - 2 * M, rh, t.soft, 'Row band');
    const rs = i % 2 === 0 ? on(t, t.soft) : t;
    vmid(T(c, d, M + 2 * u, yy, 16 * u, 1.5 * u, rs.accT, { face: t.bb, lines: 1, name: 'Date' }), yy + rh / 2);
    vmid(T(c, w, M + 20 * u, yy, c.W - 2 * M - 46 * u, 1.5 * u, rs.ink, { face: t.bf, lines: 1, name: 'Event' }), yy + rh / 2);
    vmid(T(c, where ?? 'Main hall', c.W - M - 26 * u, yy, 24 * u, 1.35 * u, rs.mut, { face: t.bf, lines: 1, align: 'right', name: 'Venue' }), yy + rh / 2);
  });
  y += rows.length * rh + 4 * u;
  const it = (k.items ?? []).slice(1, 4);
  const sc = (c.W - 2 * M - 6 * u) / 3;
  if (k.quote) {
    rr(c, M, y, c.W - 2 * M, 14 * u, t.acc, 'Quote band', 1 * u);
    vs(c, M + 4 * u, c.W - 2 * M - 8 * u, y + 2 * u, y + 12 * u, [
      { s: '“' + k.quote + '”', size: 2.4 * u, color: a.ink, face: t.hf, name: 'Quote', lines: 3 },
      { s: k.author, size: 1.25 * u, color: a.ink, face: t.lf, name: 'Quote author', lines: 1, gap: 0.8 },
    ], { anchor: 'middle', align: 'center' });
    y += 18 * u;
  }
  it.forEach((s, i) => story(c, t, s, M + i * (sc + 3 * u), y, sc, c.H - M - 4 * u, { size: 2 }));
  footer(c, t, k, M);
  void initials; void tops;
}
