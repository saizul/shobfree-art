/** W4-K menus (A4 + DL) for restaurants, cafés, bakeries, food trucks, tea rooms, kids. Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/* 1. Tasting / set menu: inset double frame, crest, numbered courses with roman numerals and sprig dividers, price plate. items: "Course|description|pairing" */
export function k4MenuCourses(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  c.bg(lin(180, pal.bg, pal.bg2));
  const ins = 4 * u;
  c.path(ins, ins, W - 2 * ins, H - 2 * ins, K.frameD(W - 2 * ins, H - 2 * ins, 0.35 * u, 0), pal.accent, 'Frame outer');
  const ins2 = ins + 1.6 * u;
  const fr = c.path(ins2, ins2, W - 2 * ins2, H - 2 * ins2, K.frameD(W - 2 * ins2, H - 2 * ins2, 0.15 * u, 0), K.mix(pal.accent, pal.bg, 0.4), 'Frame inner');
  void fr;
  const M = ins2 + (narrow ? 5 : 7) * u;
  const cw = W - 2 * M;
  // crest
  const cr = (narrow ? 7 : 5.5) * u;
  const cy0 = M + cr;
  c.path(W / 2 - cr, cy0 - cr, 2 * cr, 2 * cr, K.ringD(cr, cr, cr, 0.3 * u), pal.accent, 'Crest ring');
  c.icon(k.icon ?? 'lucide:utensils', W / 2 - cr * 0.55, cy0 - cr * 0.55, cr * 1.1, pal.accent, 'Crest icon');
  const hb = K.lines(c, M, cw, cy0 + cr + 2.5 * u, H * (narrow ? 0.3 : 0.27), [
    { s: k.brand, size: (narrow ? 3.4 : 2.2) * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.head, size: (narrow ? 11 : 7.5) * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.6 : 2.3) * u, color: pal.muted, lines: 2, name: 'Subheading', italic: true },
  ], { align: 'center', anchor: 'top', gap: 1.4 * u });
  const rows = K.rowsOf(k);
  const yEnd = H - M - (k.price ? (narrow ? 18 : 12) * u : 4 * u);
  c.fitStack((s) => {
    const out: (Obj | Obj[])[] = [];
    rows.forEach(([name, desc, pair], i) => {
      const g: Obj[] = [];
      const num = c.text(ROMAN[i] ?? String(i + 1), { x: M, y: 0, w: cw, size: (narrow ? 4 : 2.8) * u * s, role: 'label', name: 'Course number', color: pal.accent, align: 'center', maxLines: 1 });
      g.push(num);
      const nt = c.text(name ?? '', { x: M, y: num.y + num.h + 0.6 * u * s, w: cw, size: (narrow ? 7 : 5) * u * s, role: 'head', name: 'Course', color: pal.ink, align: 'center', maxLines: 2 });
      g.push(nt);
      let y = nt.y + nt.h;
      if (desc) { const t = c.text(desc, { x: M + cw * 0.06, y: y + 0.5 * u * s, w: cw * 0.88, size: (narrow ? 4 : 2.8) * u * s, name: 'Course description', color: pal.muted, align: 'center', maxLines: 3 }); g.push(t); y = t.y + t.h; }
      if (pair) { const t = c.text(pair, { x: M, y: y + 0.4 * u * s, w: cw, size: (narrow ? 3.6 : 2.5) * u * s, name: 'Pairing', color: pal.accent, align: 'center', maxLines: 1, italic: true }); g.push(t); }
      out.push(g);
      if (i < rows.length - 1) { const sw = 12 * u * s, sh = 2.4 * u * s; out.push(c.path(W / 2 - sw / 2, 0, sw, sh, K.sprigD(sw, sh, 5), K.mix(pal.accent, pal.bg, 0.25), 'Divider sprig')); }
    });
    return out;
  }, { y0: hb.bottom + 4 * u, y1: yEnd, gap: (s) => 2.4 * u * s, anchor: 'middle' });
  if (k.price) {
    const py = H - M - (narrow ? 12 : 8) * u;
    const pp = pill(c, k.price, { x: W / 2, y: py, size: (narrow ? 3.6 : 2.4) * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Price', role: 'label' });
    if (k.note) K.tx(c, k.note, M, pp[0].y + pp[0].h + 1.4 * u, cw, (narrow ? 2.8 : 1.8) * u, pal.ink, { align: 'center', lines: 1, name: 'Note' });
  }
}

/* 2. Food truck menu: big truck illustration on a road band, combos as notched tickets in a grid, weekly stops chips. items: "Combo|price|desc"; labels.stops: "Mon Harbor St|Tue …" */
export function k4MenuTruck(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = (narrow ? 7 : 6) * u;
  c.bg(pal.bg);
  const topH = H * (narrow ? 0.27 : 0.3);
  c.rect(0, 0, W, topH, lin(180, pal.accent, K.dk(pal.accent, 0.15)), 'Sky band');
  c.path(0, topH * 0.55, W, topH * 0.45, K.hillsD(W, topH * 0.45, topH * 0.3, 5), K.mix(pal.accent, '#000000', 0.25), 'Skyline hills');
  c.rect(0, topH - 3 * u, W, 3 * u, K.dk(pal.ink, 0.1), 'Road');
  c.path(0, topH - 1.8 * u, W, 0.5 * u, K.dashLineD(W, 0.5 * u, 4 * u, 3 * u), pal.accent2, 'Road markings');
  const tw = W * (narrow ? 0.84 : 0.62), th = tw * 0.5;
  const tx0 = (W - tw) / 2, ty0 = topH - 3 * u - th * 0.94;
  const [body, wheels, win, aw] = K.foodTruckD(tw, th);
  const bodyCol = K.isDark(pal.accent) ? pal.surface : pal.ink;
  const bodyFill = pal.dark ? pal.bg2 : pal.surface;
  c.path(tx0, ty0, tw, th, body, bodyFill, 'Truck body', { shadow: K.soft(c, 0.25, 1, 2) });
  c.path(tx0, ty0, tw, th, win, K.dk(pal.accent, 0.35), 'Truck window');
  c.path(tx0, ty0, tw, th, aw, pal.accent2, 'Truck awning');
  c.path(tx0, ty0, tw, th, wheels, K.dk(pal.ink, 0.2), 'Truck wheels');
  void bodyCol;
  const bt = K.tx(c, k.brand, tx0 + tw * 0.34, ty0 + th * 0.6, tw * 0.52, th * 0.11, K.ink(c, bodyFill), { role: 'label', align: 'center', lines: 1, name: 'Brand on truck' });
  void bt;
  const hb = K.lines(c, M, W - 2 * M, topH + 4 * u, topH + (narrow ? 26 : 22) * u, [
    { s: k.head, size: (narrow ? 11 : 8.5) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.6 : 2.4) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.2 * u });
  const rows = K.rowsOf(k);
  const cols = narrow ? 1 : 2, gap = 3 * u;
  const stops = K.lab(k, 'stops') ? K.lab(k, 'stops').split('|') : [];
  const y0 = hb.bottom + 4 * u, y1 = H - M - (stops.length ? (narrow ? 20 : 17) * u : 2 * u);
  const nRows = Math.ceil(rows.length / cols);
  const cw = (W - 2 * M - (cols - 1) * gap) / cols, chh = Math.min((y1 - y0 - (nRows - 1) * gap) / nRows, (narrow ? 26 : 22) * u);
  const gy = y0 + (y1 - y0 - (nRows * chh + (nRows - 1) * gap)) / 2;
  rows.forEach(([name, price, desc], i) => {
    const x = M + (i % cols) * (cw + gap), y = gy + Math.floor(i / cols) * (chh + gap);
    const nx = cw * 0.74;
    c.path(x, y, cw, chh, K.ticketD(cw, chh, Math.min(chh * 0.12, 2.4 * u), nx), pal.dark ? pal.surface : pal.surface, 'Combo ticket', { shadow: K.soft(c, 0.12, 0.5, 1.5) });
    c.rect(x + nx - 0.12 * u, y + chh * 0.18, 0.24 * u, chh * 0.64, K.mix(pal.muted, pal.surface, 0.5), 'Ticket perforation');
    const ns = (narrow ? 5.4 : 4.4) * u;
    c.circle(x + 2.6 * u + ns / 2, y + chh / 2, ns / 2, pal.accent, 'Combo number disc');
    const nt = c.text(String(i + 1), { x: x + 2.6 * u, y: 0, w: ns, size: ns * 0.55, role: 'num', name: 'Combo number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
    K.vc(nt, y + chh / 2);
    const lx = x + 2.6 * u + ns + 2.4 * u, lw = nx - (lx - x) - 2 * u;
    K.lines(c, lx, lw, y + 1.2 * u, y + chh - 1.2 * u, [
      { s: name, size: (narrow ? 4.4 : 3.2) * u, role: 'head', color: pal.ink, lines: 2, name: 'Combo name' },
      { s: desc, size: (narrow ? 3 : 2) * u, color: pal.muted, lines: 3, name: 'Combo description' },
    ], { anchor: 'middle', gap: 0.6 * u });
    const pt = c.text(price ?? '', { x: x + nx, y: 0, w: cw - nx, size: (narrow ? 5.4 : 4.2) * u, role: 'num', name: 'Combo price', color: pal.accent, align: 'center', maxLines: 1 });
    K.vc(pt, y + chh / 2);
  });
  if (stops.length) {
    const sy = H - M - (narrow ? 11 : 9) * u;
    K.tx(c, K.lab(k, 'stopsTitle', 'Find us this week'), M, sy - (narrow ? 8.4 : 7.2) * u, W - 2 * M, (narrow ? 2.8 : 1.9) * u, pal.accent, { role: 'label', align: 'center', lines: 1, name: 'Stops title' });
    const chips: Obj[][] = [];
    let x = 0;
    for (const s of stops) { const g = K.chip(c, s, x, sy, (narrow ? 2.7 : 1.9) * u, pal.dark ? pal.surface : pal.bg2, pal.ink, 'left', 'Stop'); chips.push(g); x = g[0]!.x + g[0]!.w + 1.4 * u; }
    const flat = chips.flat();
    const bb = { x0: Math.min(...flat.map((o) => o.x)), x1: Math.max(...flat.map((o) => o.x + o.w)) };
    if (bb.x1 - bb.x0 > W - 2 * M) {
      // wrap into two rows
      let row = 0, xx = 0; const half = Math.ceil(chips.length / 2);
      chips.forEach((g, i) => { if (i === half) { row = 1; xx = 0; } const dx = xx - g[0]!.x; for (const o of g) { o.x += dx; o.y += row * (g[0]!.h + 1.2 * u) - (narrow ? 3 : 2.4) * u; } xx = g[0]!.x + g[0]!.w + 1.4 * u; });
      for (const r of [0, 1]) { const gs = chips.filter((_, i) => (i >= half ? 1 : 0) === r).flat(); const a = Math.min(...gs.map((o) => o.x)), b = Math.max(...gs.map((o) => o.x + o.w)); const dx = (W - (b - a)) / 2 - a; for (const o of gs) o.x += dx; }
    } else { const dx = (W - (bb.x1 - bb.x0)) / 2 - bb.x0; for (const o of flat) o.x += dx; }
  }
}

/* 3. Build-your-own (bowl, pizza, burger): photo disc top-right, numbered steps with option chips that wrap. items: "# Step title|extra price" then options "Option" or "Option|+$1" */
export function k4MenuBuild(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const pr = W * 0.24;
  c.circle(W - M - pr + 2 * u, M + pr + 2 * u, pr, pal.deco, 'Photo shadow disc');
  K.slot(c, W - M - 2 * pr, M, 2 * pr, 2 * pr, 'circle', k);
  c.path(W - M - 2 * pr - 3 * u, M + 2 * pr - 10 * u, 16 * u, 16 * u, K.sealD(16 * u, 16 * u, 20, 0.86), pal.accent, 'Price seal');
  if (k.price) {
    K.lines(c, W - M - 2 * pr - 1.6 * u, 12.8 * u, M + 2 * pr - 8.4 * u, M + 2 * pr + 4.4 * u, [
      { s: K.lab(k, 'from', 'from'), size: 1.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Price label' },
      { s: k.price, size: 4.2 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Price' },
    ], { align: 'center', anchor: 'middle', gap: 0.2 * u });
  }
  const hb = K.lines(c, M, W - 2 * M - 2 * pr - 4 * u, M, M + 2 * pr, [
    { s: k.brand, size: 2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: 8.5 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.4 * u });
  void hb;
  const items = k.items ?? [];
  const steps: { title: string; extra?: string; opts: string[] }[] = [];
  for (const it of items) { if (it.startsWith('#')) { const [t, e] = K.parts(it.slice(1)); steps.push({ title: t ?? '', ...(e ? { extra: e } : {}), opts: [] }); } else steps[steps.length - 1]?.opts.push(it); }
  const y0 = M + 2 * pr + 5 * u, y1 = H - M - (k.phone || k.web || k.place ? 7 : 0) * u;
  c.fitStack((s) => {
    const out: Obj[][] = [];
    steps.forEach((st, i) => {
      const g: Obj[] = [];
      const ns = 6 * u * s;
      g.push(c.circle(M + ns / 2, ns / 2, ns / 2, pal.accent, 'Step disc'));
      const n = c.text(String(i + 1), { x: M, y: 0, w: ns, size: ns * 0.56, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
      K.vc(n, ns / 2); g.push(n);
      const tt = c.text(st.title, { x: M + ns + 2 * u, y: 0, w: W * 0.6, size: 3.6 * u * s, role: 'head', name: 'Step title', color: pal.ink, maxLines: 1 });
      c.hug(tt); K.vc(tt, ns / 2); g.push(tt);
      if (st.extra) { const e = c.text(st.extra, { x: tt.x + tt.w + 2 * u, y: 0, w: W - M - (tt.x + tt.w + 2 * u), size: 2 * u, name: 'Step note', color: pal.muted, maxLines: 1 }); K.vc(e, ns / 2); g.push(e); }
      // chips flow
      let x = M + ns + 2 * u, y = ns + 1.6 * u * s;
      const x1 = W - M;
      for (const o of st.opts) {
        const [name, add] = K.parts(o);
        const label = add ? `${name}  ${add}` : name ?? '';
        const ch = pill(c, label, { x, y, size: 2.2 * u * Math.max(s, 0.8), bg: pal.dark ? pal.surface : pal.bg2, color: pal.ink, name: 'Option', role: 'body', radius: 1.2 * u, padX: 1.8 * u, padY: 1 * u });
        if (ch[0].x + ch[0].w > x1 && x > M + ns + 2 * u + 1) { x = M + ns + 2 * u; y += ch[0].h + 1.2 * u * s; ch[0].x = x; ch[1].x = x + 1.8 * u; ch[0].y = y; ch[1].y = y + 1 * u; }
        x = ch[0].x + ch[0].w + 1.2 * u;
        g.push(...ch);
      }
      out.push(g);
    });
    return out;
  }, { y0, y1, gap: (s) => 3.6 * u * s, anchor: 'middle' });
  if (k.phone || k.web || k.place) {
    c.rect(0, H - 7 * u, W, 7 * u, pal.accent, 'Footer band');
    K.details(c, k, { x0: M, x1: W - M, y: H - 4.7 * u, size: 2 * u, color: pal.onAccent, iconColor: pal.onAccent });
  }
}

/* 4. Brunch broadsheet: newspaper masthead, dateline rules, headline, three ruled columns, photo with caption in col 1. */
export function k4MenuPaper(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const mt = K.tx(c, k.brand, M, M, W - 2 * M, 9 * u, pal.ink, { role: 'head', align: 'center', lines: 1, name: 'Masthead' })!;
  const dy = mt.y + mt.h + 1.4 * u;
  c.rect(M, dy, W - 2 * M, 0.5 * u, pal.ink, 'Masthead rule thick');
  const dl = (K.lab(k, 'dateline') || [k.date, k.time].filter(Boolean).join(' · ')).split('|');
  const third = (W - 2 * M) / 3;
  dl.slice(0, 3).forEach((s, i) => K.tx(c, s, M + i * third, dy + 1.4 * u, third, 1.7 * u, pal.ink, { role: 'label', align: (['left', 'center', 'right'] as const)[i]!, lines: 1, name: 'Dateline' }));
  c.rect(M, dy + 5 * u, W - 2 * M, 0.15 * u, pal.ink, 'Dateline rule');
  const hb = K.lines(c, M, W - 2 * M, dy + 7 * u, dy + 30 * u, [
    { s: k.head, size: 7.5 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Subheading', italic: true },
  ], { align: 'center', anchor: 'top', gap: 1.2 * u });
  const top = hb.bottom + 3 * u, bottom = H - M - 6 * u;
  const gap = 3.4 * u, cw = (W - 2 * M - 2 * gap) / 3;
  for (let i = 1; i < 3; i++) c.rect(M + i * cw + (i - 0.5) * gap - 0.07 * u, top, 0.14 * u, bottom - top, pal.muted, 'Column rule');
  // col 1: photo + caption, then first section(s)
  const phH = cw * 1.05;
  K.slot(c, M, top, cw, phH, 'none', k);
  const cap = K.tx(c, K.lab(k, 'caption'), M, top + phH + 1 * u, cw, 1.8 * u, pal.muted, { lines: 2, name: 'Caption' });
  const items = k.items ?? [];
  // split sections: first third of items → col1 under photo, rest split in col2 / col3
  const secs: string[][] = [];
  for (const it of items) { if (it.startsWith('#') || !secs.length) secs.push([]); secs[secs.length - 1]!.push(it); }
  const col1 = secs.slice(0, 1), rest = secs.slice(1);
  const half = Math.ceil(rest.length / 2);
  const col2 = rest.slice(0, half), col3 = rest.slice(half);
  const draw = (ss: string[][], x: number, y0: number) => K.sectionList(c, { items: ss.flat() }, x, cw, y0, bottom, { size: 2.9 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, sectionStyle: 'head', rowGap: 0.9 });
  draw(col1, M, (cap ? cap.y + cap.h : top + phH) + 2.4 * u);
  draw(col2, M + cw + gap, top);
  draw(col3, M + 2 * (cw + gap), top);
  c.rect(M, H - M - 4.4 * u, W - 2 * M, 0.15 * u, pal.ink, 'Footer rule');
  K.details(c, k, { x0: M, x1: W - M, y: H - M - 2.8 * u, size: 1.7 * u, color: pal.ink, iconColor: pal.accent });
}

/* 5. Bakery display case: scalloped awning, shelves of round items with hanging price tags. items: "Name|price" */
export function k4MenuCase(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = (narrow ? 6 : 5) * u;
  c.bg(pal.bg);
  const awH = (narrow ? 12 : 9) * u, n = narrow ? 6 : 10, sw = W / n;
  for (let i = 0; i < n; i++) c.rect(i * sw, 0, sw, awH * 0.62, i % 2 ? pal.surface : pal.accent, 'Awning stripe');
  c.path(0, awH * 0.6, W, awH * 0.4, K.scallopEdgeD(W, awH * 0.4, n), pal.accent, 'Awning scallops');
  const hb = K.lines(c, M, W - 2 * M, awH + 3 * u, awH + (narrow ? 32 : 24) * u, [
    { s: k.brand, size: (narrow ? 3 : 2) * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (narrow ? 11 : 8.5) * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.4 : 2.3) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.2 * u });
  const rows = K.rowsOf(k);
  const cols = narrow ? 2 : 3;
  const nR = Math.ceil(rows.length / cols);
  const y0 = hb.bottom + 3 * u, y1 = H - M - (k.phone || k.place || k.time ? (narrow ? 9 : 6) : 0) * u;
  const rowH = (y1 - y0) / nR;
  const cellW = (W - 2 * M) / cols;
  const shelf = pal.dark ? K.lt(pal.bg2, 0.12) : K.mix(pal.accent2, pal.ink, 0.25);
  rows.forEach(([name, price], i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const cx = M + col * cellW + cellW / 2, top = y0 + row * rowH;
    const shelfY = top + rowH * 0.58;
    if (col === 0) {
      c.rect(M - 2 * u, shelfY, W - 2 * M + 4 * u, 1.4 * u, shelf, 'Shelf');
      c.rect(M - 2 * u, shelfY + 1.4 * u, W - 2 * M + 4 * u, 0.8 * u, K.dk(shelf, 0.25), 'Shelf edge');
    }
    const d = Math.min(cellW * 0.66, rowH * 0.5);
    c.ellipse(cx - d * 0.46, shelfY - d * 0.08, d * 0.92, d * 0.16, K.withAlpha('#000000', 0.12), 'Item shadow');
    K.slot(c, cx - d / 2, shelfY - d - 0.2 * u, d, d, 'circle', k, i);
    // hanging tag from shelf
    const tw = Math.min(cellW * 0.78, (narrow ? 34 : 24) * u), th = rowH * 0.34;
    const tyy = shelfY + 2.2 * u + 1.6 * u;
    c.rect(cx - 0.12 * u, shelfY + 2.2 * u, 0.24 * u, 1.6 * u, pal.muted, 'Tag string');
    c.rect(cx - tw / 2, tyy, tw, th, pal.surface, 'Price tag', { radius: 1 * u, stroke: { c: pal.deco, w: 0.2 * u } });
    K.lines(c, cx - tw / 2 + 1 * u, tw - 2 * u, tyy + 0.8 * u, tyy + th - 0.8 * u, [
      { s: name, size: (narrow ? 3.4 : 2.4) * u, role: 'head', color: pal.ink, lines: 2, name: 'Item' },
      { s: price, size: (narrow ? 3.2 : 2.2) * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
    ], { align: 'center', anchor: 'middle', gap: 0.3 * u });
  });
  K.details(c, k, { x0: M, x1: W - M, y: H - M - (narrow ? 4 : 3) * u, size: (narrow ? 2.7 : 1.8) * u, color: pal.muted, iconColor: pal.accent, max: narrow ? 2 : 3 });
}

/* 6. Kids menu: scalloped frame, cards with big icon discs, activity corner (tic-tac-toe + drawing box). items: "Meal|price|note" */
export function k4MenuKids(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.accent);
  c.rect(2.5 * u, 2.5 * u, W - 5 * u, H - 5 * u, pal.bg, 'Paper', { radius: 5 * u });
  c.path(2.5 * u, 2.5 * u, W - 5 * u, 5 * u, K.dotsD(W - 5 * u, 5 * u, 4 * u, 0.9 * u), K.mix(pal.accent, pal.bg, 0.5), 'Top dots');
  const hb = K.lines(c, M + 2 * u, W - 2 * M - 4 * u, M + 3 * u, M + 26 * u, [
    { s: k.kicker, size: 2.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1 * u });
  const rows = K.rowsOf(k);
  const actH = 30 * u;
  const y0 = hb.bottom + 3 * u, y1 = H - M - actH - 4 * u;
  const cols = 2, gap = 3 * u, nR = Math.ceil(rows.length / cols);
  const cw = (W - 2 * M - 4 * u - gap) / cols, ch = (y1 - y0 - (nR - 1) * gap) / nR;
  const tints = [pal.deco, K.mix(pal.accent2, pal.bg, 0.55), K.mix(pal.accent, pal.bg, 0.8)];
  rows.forEach(([name, price, note], i) => {
    const x = M + 2 * u + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Meal card', { radius: 3 * u, stroke: { c: tints[i % 3]!, w: 0.5 * u } });
    const ds = Math.min(ch * 0.7, cw * 0.32);
    c.circle(x + 2.4 * u + ds / 2, y + ch / 2, ds / 2, tints[i % 3]!, 'Icon disc');
    c.icon(k.icons?.[i] ?? 'lucide:utensils', x + 2.4 * u + ds * 0.22, y + ch / 2 - ds * 0.28, ds * 0.56, K.ink(c, tints[i % 3]!), 'Meal icon');
    const lx = x + 4.4 * u + ds;
    K.lines(c, lx, x + cw - lx - 2 * u, y + 1.4 * u, y + ch - 1.4 * u, [
      { s: name, size: 3.2 * u, role: 'head', color: pal.ink, lines: 2, name: 'Meal' },
      { s: note, size: 1.9 * u, color: pal.muted, lines: 2, name: 'Meal note' },
      { s: price, size: 3 * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
    ], { anchor: 'middle', gap: 0.5 * u });
  });
  // activity corner
  const ay = H - M - actH;
  const gw = actH * 0.82, gx = M + 4 * u;
  K.tx(c, K.lab(k, 'game', 'Play while you wait'), gx, ay - 0.5 * u, gw * 1.6, 2 * u, pal.accent, { role: 'label', lines: 1, name: 'Activity title' });
  const gy = ay + 4 * u, cell = (gw - 1 * u) / 3, t = 0.5 * u;
  for (let i = 1; i < 3; i++) { c.rect(gx + i * cell - t / 2, gy, t, gw - 4 * u, pal.ink, 'Grid line'); c.rect(gx, gy + i * (gw - 4 * u) / 3 - t / 2, gw - 1 * u, t, pal.ink, 'Grid line'); }
  c.path(gx + cell * 0.2, gy + 0.6 * u, cell * 0.6, cell * 0.6, K.ringD(cell * 0.3, cell * 0.3, cell * 0.3, t * 1.2), pal.accent, 'Circle mark');
  const bx = gx + gw + 6 * u, bw = W - M - 4 * u - bx;
  c.rect(bx, ay + 4 * u, bw, actH - 4 * u, pal.surface, 'Drawing box', { radius: 2 * u, stroke: { c: pal.muted, w: 0.3 * u, dash: [1.4 * u, 1 * u] } });
  K.tx(c, K.lab(k, 'draw', 'Draw your favourite meal here!'), bx + 2 * u, ay + 6 * u, bw - 4 * u, 2.2 * u, pal.muted, { lines: 2, name: 'Drawing prompt', align: 'center' });
  if (k.brand) K.tx(c, k.brand, bx + 2 * u, ay + actH - 5 * u, bw - 4 * u, 1.8 * u, pal.accent, { role: 'label', lines: 1, name: 'Brand', align: 'center' });
}

/* 7. Tea / juice / bean tins: grid of tin cards with label bands, origin above, price and time below. items: "Name|price|origin|time" */
export function k4MenuTins(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = (narrow ? 6 : 6) * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const hb = K.lines(c, M, W - 2 * M, M, M + (narrow ? 34 : 24) * u, [
    { s: k.brand, size: (narrow ? 3 : 2) * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.head, size: (narrow ? 11 : 8) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.4 : 2.3) * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: narrow ? 'center' : 'left', anchor: 'top', gap: 1.2 * u });
  if (!narrow) { const s = 18 * u; c.path(W - M - s * 0.75, M, s * 0.5, s * 0.3, K.steamD(s * 0.5, s * 0.3), K.mix(pal.accent, pal.bg, 0.4), 'Steam'); const [cup, sau] = K.cupD(s, s * 0.8); c.path(W - M - s, M + s * 0.3, s, s * 0.8, cup, pal.accent, 'Cup'); c.path(W - M - s, M + s * 0.3, s, s * 0.8, sau, K.dk(pal.accent, 0.2), 'Saucer'); }
  const rows = K.rowsOf(k);
  const cols = narrow ? 2 : 3, gap = (narrow ? 3 : 3) * u;
  const nR = Math.ceil(rows.length / cols);
  const y0 = hb.bottom + 4 * u, y1 = H - M - (k.note || k.phone || k.web ? (narrow ? 10 : 7) : 0) * u;
  const cw = (W - 2 * M - (cols - 1) * gap) / cols, ch = (y1 - y0 - (nR - 1) * gap) / nR;
  const bands = [pal.accent, pal.accent2, K.mix(pal.accent, pal.accent2, 0.5)];
  rows.forEach(([name, price, origin, time], i) => {
    const x = M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    const lid = ch * 0.1;
    c.rect(x + cw * 0.04, y, cw * 0.92, lid, K.dk(pal.dark ? pal.surface : pal.deco, 0.15), 'Tin lid', { radius: 1 * u });
    c.rect(x, y + lid * 0.8, cw, ch - lid * 0.8, pal.dark ? pal.surface : pal.surface, 'Tin', { radius: 1.6 * u, shadow: K.soft(c, 0.1, 0.5, 1.4) });
    const by = y + ch * 0.38, bh = ch * 0.28, band = bands[i % 3]!;
    c.rect(x, by, cw, bh, band, 'Tin label band');
    const bf = K.ink(c, band);
    const nt = c.text(name ?? '', { x: x + 1.4 * u, y: 0, w: cw - 2.8 * u, size: (narrow ? 4 : 3) * u, role: 'head', name: 'Name', color: bf, align: 'center', maxLines: 2 });
    K.vc(nt, by + bh / 2);
    if (origin) K.vc(c.text(origin, { x: x + 1.4 * u, y: 0, w: cw - 2.8 * u, size: (narrow ? 2.7 : 1.8) * u, role: 'label', name: 'Origin', color: pal.muted, align: 'center', maxLines: 2 }), y + lid + (by - y - lid) / 2);
    const ly = by + bh + (y + ch - by - bh) / 2;
    if (time) {
      const half = cw / 2;
      const pt = c.text(price ?? '', { x, y: 0, w: half, size: (narrow ? 3.6 : 2.6) * u, role: 'num', name: 'Price', color: pal.ink, align: 'center', maxLines: 1 }); K.vc(pt, ly);
      const tt = c.text(time, { x: x + half, y: 0, w: half - 1 * u, size: (narrow ? 2.7 : 1.8) * u, name: 'Time', color: pal.muted, align: 'center', maxLines: 2 }); K.vc(tt, ly);
      c.rect(x + half - 0.1 * u, ly - 2 * u, 0.2 * u, 4 * u, pal.deco, 'Divider');
    } else { const pt = c.text(price ?? '', { x, y: 0, w: cw, size: (narrow ? 3.6 : 2.6) * u, role: 'num', name: 'Price', color: pal.ink, align: 'center', maxLines: 1 }); K.vc(pt, ly); }
  });
  const fy = H - M - (narrow ? 6 : 4) * u;
  if (k.note) K.tx(c, k.note, M, fy, W - 2 * M, (narrow ? 2.7 : 1.8) * u, pal.muted, { align: 'center', lines: 2, name: 'Note' });
  else K.details(c, k, { x0: M, x1: W - M, y: fy, size: (narrow ? 2.7 : 1.8) * u, color: pal.muted, iconColor: pal.accent, max: 2 });
}

/* 8. Today's specials: tear-off calendar tile, headline, three specials with numeral price discs, chef's note in script. items: "Dish|price|desc" */
export function k4MenuSpecials(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const narrow = W / H < 0.6;
  const M = (narrow ? 7 : 6) * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * (narrow ? 0.24 : 0.22), pal.bg2, 'Header tint');
  const cw = (narrow ? 26 : 20) * u, chh = cw * 1.1;
  const [pg, band, rings] = K.calPageD(cw, chh);
  const cx0 = narrow ? (W - cw) / 2 : M, cy0 = M;
  c.path(cx0, cy0, cw, chh, pg, pal.surface, 'Calendar page', { shadow: K.soft(c, 0.14, 0.6, 1.6) });
  c.path(cx0, cy0, cw, chh, band, pal.accent, 'Calendar band');
  c.path(cx0, cy0, cw, chh, rings, K.dk(pal.ink, 0), 'Calendar rings');
  const bandMid = cy0 + chh * 0.08 + chh * 0.13;
  K.vc(c.text(K.lab(k, 'day', 'Today'), { x: cx0, y: 0, w: cw, size: cw * 0.11, role: 'label', name: 'Weekday', color: pal.onAccent, align: 'center', maxLines: 1 }), bandMid + 0.6 * u);
  K.vc(c.text(K.lab(k, 'dd', '12'), { x: cx0, y: 0, w: cw, size: cw * 0.42, role: 'num', name: 'Day number', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 }), cy0 + chh * 0.66);
  const hx = narrow ? M : cx0 + cw + 5 * u;
  const hb = K.lines(c, hx, W - M - hx, narrow ? cy0 + chh + 3 * u : M, narrow ? H * 0.36 : M + chh, [
    { s: k.kicker, size: (narrow ? 3 : 2.1) * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (narrow ? 10 : 8) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: (narrow ? 3.3 : 2.3) * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: narrow ? 'center' : 'left', anchor: narrow ? 'top' : 'middle', gap: 1.2 * u });
  const rows = K.rowsOf(k);
  const noteH = k.note ? (narrow ? 20 : 14) * u : 0;
  const y0 = Math.max(hb.bottom, H * (narrow ? 0.24 : 0.22)) + 5 * u, y1 = H - M - noteH;
  const rh = (y1 - y0) / rows.length;
  rows.forEach(([dish, price, desc], i) => {
    const y = y0 + i * rh;
    const d = Math.min(rh * 0.72, (narrow ? 22 : 18) * u);
    const dc = i % 2 ? pal.accent2 : pal.accent;
    c.circle(M + d / 2, y + rh / 2, d / 2, dc, 'Price disc');
    K.vc(c.text(price ?? '', { x: M + d * 0.08, y: 0, w: d * 0.84, size: d * 0.3, role: 'num', name: 'Price', color: K.ink(c, dc), align: 'center', maxLines: 1 }), y + rh / 2);
    const lx = M + d + 4 * u;
    K.lines(c, lx, W - M - lx, y, y + rh, [
      { s: dish, size: (narrow ? 5 : 4) * u, role: 'head', color: pal.ink, lines: 2, name: 'Dish' },
      { s: desc, size: (narrow ? 3 : 2.2) * u, color: pal.muted, lines: 3, name: 'Dish description' },
    ], { anchor: 'middle', gap: 0.6 * u });
    if (i < rows.length - 1) c.path(lx, y + rh - 0.1 * u, W - M - lx, 0.3 * u, K.dashLineD(W - M - lx, 0.3 * u, 1.2 * u, 1 * u), pal.deco, 'Divider');
  });
  if (k.note) {
    const ny = H - M - noteH;
    c.rect(M, ny + 2 * u, W - 2 * M, noteH - 2 * u, pal.dark ? pal.surface : pal.bg2, 'Note card', { radius: 2 * u });
    K.lines(c, M + 3 * u, W - 2 * M - 6 * u, ny + 3 * u, H - M - 1 * u, [
      { s: k.note, size: (narrow ? 3 : 2.2) * u, color: pal.ink, lines: 3, name: 'Chef note', italic: true },
      { s: k.author, size: (narrow ? 5 : 3.6) * u, role: 'script', color: pal.accent, lines: 1, name: 'Signature' },
    ], { anchor: 'middle', gap: 0.4 * u, align: 'center' });
  }
}

/* 9. Takeaway trifold sheet: three panels with fold shading; panel 1 coloured with brand, hours and order number. labels.hours: "Mon–Fri|11–22|Sat–Sun|12–23" */
export function k4MenuFold(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W / 3;
  c.rect(0, 0, pw, H, pal.accent, 'Panel one');
  for (let i = 1; i < 3; i++) c.rect(i * pw - 1.2 * u, 0, 2.4 * u, H, lin(90, K.withAlpha('#000000', 0), K.withAlpha('#000000', 0.06), K.withAlpha('#000000', 0)), 'Fold shade');
  const fg = pal.onAccent, M = 4 * u;
  c.path(M, M, pw - 2 * M, 6 * u, K.dotsD(pw - 2 * M, 6 * u, 3 * u, 0.5 * u), K.withAlpha(fg, 0.35), 'Dots');
  const ic = 12 * u;
  c.circle(pw / 2, M + 16 * u, ic * 0.75, K.withAlpha(fg, 0.15), 'Icon halo');
  c.icon(k.icon ?? 'lucide:soup', pw / 2 - ic / 2, M + 16 * u - ic / 2, ic, fg, 'Brand icon');
  const hb = K.lines(c, M, pw - 2 * M, M + 27 * u, H * 0.48, [
    { s: k.brand, size: 2 * u, role: 'label', color: fg, lines: 2, name: 'Brand' },
    { s: k.head, size: 6.4 * u, role: 'head', color: fg, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2 * u, color: fg, lines: 4, name: 'Subheading' },
  ], { align: 'center', anchor: 'top', gap: 1.2 * u });
  const hrs = K.lab(k, 'hours').split('|').filter(Boolean);
  let y = hb.bottom + 4 * u;
  if (hrs.length) {
    const t = K.tx(c, K.lab(k, 'hoursTitle', 'Opening hours'), M, y, pw - 2 * M, 1.8 * u, fg, { role: 'label', align: 'center', lines: 1, name: 'Hours title' })!;
    y = t.y + t.h + 1.4 * u;
    for (let i = 0; i + 1 < hrs.length; i += 2) {
      c.rect(M, y, pw - 2 * M, 4.6 * u, K.withAlpha(fg, 0.12), 'Hours row', { radius: 1 * u });
      K.vc(c.text(hrs[i]!, { x: M + 1.4 * u, y: 0, w: (pw - 2 * M) / 2, size: 1.9 * u, name: 'Days', color: fg, maxLines: 1 }), y + 2.3 * u);
      K.vc(c.text(hrs[i + 1]!, { x: M + (pw - 2 * M) / 2, y: 0, w: (pw - 2 * M) / 2 - 1.4 * u, size: 1.9 * u, role: 'num', name: 'Hours', color: fg, align: 'right', maxLines: 1 }), y + 2.3 * u);
      y += 5.4 * u;
    }
  }
  if (k.phone) {
    const py = H - M - 16 * u;
    c.rect(M, py, pw - 2 * M, 16 * u, pal.surface, 'Order card', { radius: 2 * u });
    K.lines(c, M + 1.4 * u, pw - 2 * M - 2.8 * u, py + 1.4 * u, py + 14.6 * u, [
      { s: k.cta ?? 'Order by phone', size: 1.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Order label' },
      { s: k.phone, size: 3.6 * u, role: 'num', color: pal.ink, lines: 1, name: 'Phone' },
      { s: k.web ?? k.place, size: 1.7 * u, color: pal.muted, lines: 1, name: 'Website' },
    ], { align: 'center', anchor: 'middle', gap: 0.5 * u });
  }
  const items = k.items ?? [];
  const secs: string[][] = [];
  for (const it of items) { if (it.startsWith('#') || !secs.length) secs.push([]); secs[secs.length - 1]!.push(it); }
  const half = Math.ceil(secs.length / 2);
  const p2 = secs.slice(0, half).flat(), p3 = secs.slice(half).flat();
  const inner = 4.4 * u;
  K.sectionList(c, { items: p2 }, pw + inner, pw - 2 * inner, M + 2 * u, H - M, { size: 3.5 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, sectionStyle: 'ruled', dots: pal.deco, anchor: 'middle', rowGap: 1.1 });
  K.sectionList(c, { items: p3 }, 2 * pw + inner, pw - 2 * inner, M + 2 * u, H - M, { size: 3.5 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, sectionStyle: 'ruled', dots: pal.deco, anchor: 'middle', rowGap: 1.1 });
}
