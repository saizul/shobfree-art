/**
 * W6-K certificates (A4 landscape): premium (gilt filigree, laurel panel, botanical arch, texture mat, foil guilloche),
 * professional (verified course record, colour band, Swiss grid, credential column) and modern (glass on mesh,
 * neo-brutalist stamp, orbit lines). Copy: brand (issuer), head (title), sub (presented-to line), name (recipient),
 * body (citation), date, items ["Name|Role", …] signatories, labels.seal ("A;B;C"), labels.no (record number), stats.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  sk, L, pairs, list, tx, sig, rosette, filigree, guilloche, laurelD, qrBlock, outline, boxD, ring, hair, vhair, NONE, grain, mesh, on, push, ak,
  withAlpha, mix, an, E, end, pic, archM, sprig, spark, orbit, n1, type St,
} from './w6k-kit.ts';

/** Centred / left citation stack: issuer kicker, title, presented-to, recipient, citation. Returns the stack bottom. */
function citation(c: Ctx, s: St, k: Copy, o: { x: number; w: number; y0: number; y1: number; align?: TextObj['align']; anchor?: 'top' | 'middle'; ink?: string; muted?: string; acc?: string; nameFace?: 'script' | 'head' | 'italic'; titleSize?: number; nameSize?: number; rule?: string; bg?: string }) {
  const u = c.u, al = o.align ?? 'center';
  const ink = o.ink ?? s.t.ink, muted = o.muted ?? s.t.muted, acc = o.acc ?? ak(s, o.bg);
  const nf = o.nameFace === 'head' ? s.y.h : o.nameFace === 'italic' ? s.y.i : s.y.s;
  const made: Obj[][] = [];
  const res = c.fitStack((kk) => {
    made.length = 0;
    const g: (Obj | Obj[] | null)[] = [];
    if (k.brand) g.push(tx(c, k.brand, { x: o.x, y: 0, w: o.w, size: 1.6 * Math.max(kk, 0.85), face: s.y.l, color: acc, name: 'Issuer', align: al, lines: 1 }));
    g.push(tx(c, k.head ?? '', { x: o.x, y: 0, w: o.w, size: (o.titleSize ?? 6.8) * kk, face: s.y.h, color: ink, name: 'Certificate title', align: al, lines: 2 }));
    if (k.sub) g.push(tx(c, k.sub, { x: o.x, y: 0, w: o.w, size: 1.9 * Math.max(kk, 0.85), face: s.y.l, color: muted, name: 'Presented to', align: al, lines: 1 }));
    const nm = tx(c, k.name ?? '', { x: o.x, y: 0, w: o.w, size: (o.nameSize ?? (o.nameFace === 'script' || !o.nameFace ? 10.5 : 8)) * kk, face: nf, color: ink, name: 'Recipient name', align: al, lines: 1 });
    const rw = Math.min(o.w, 70 * u);
    const rl = c.rect(al === 'center' ? o.x + (o.w - rw) / 2 : o.x, 0, rw, Math.max(2, 0.14 * u), o.rule ?? withAlpha(ink, 0.35), 'Name rule');
    g.push([nm, rl]);
    if (k.body) g.push(tx(c, k.body, { x: al === 'center' ? o.x + o.w * 0.1 : o.x, y: 0, w: al === 'center' ? o.w * 0.8 : o.w * 0.92, size: 2.2 * Math.max(kk, 0.8), face: s.y.b, color: muted, name: 'Citation', align: al, lines: 3 }));
    // name rule sits under the name
    rl.y = 0;
    return g;
  }, { y0: o.y0, y1: o.y1, gap: (kk) => [2.2 * u * kk, 1.6 * u * kk, 1.2 * u * kk, 2.4 * u * kk, 1.6 * u * kk], anchor: o.anchor ?? 'middle' });
  // put the rule just under the recipient name
  const objs = c.page.objects;
  const nm = [...objs].reverse().find((x) => x.name === 'Recipient name');
  const rl = [...objs].reverse().find((x) => x.name === 'Name rule');
  if (nm && rl) rl.y = Math.round((nm.y + nm.h + 0.6 * u) * 100) / 100;
  void made;
  return res;
}
/** Signatures row: up to 2 signatories + date block. */
function sigRow(c: Ctx, s: St, k: Copy, x: number, y: number, w: number, o: { ink?: string; muted?: string; line?: string; gapMid?: number; date?: boolean; align?: TextObj['align'] } = {}) {
  const sg = pairs(k.items).slice(0, 2);
  const u = c.u;
  const slots: { n?: string; r?: string }[] = sg.map(([n, r]) => ({ n, r }));
  if (o.date !== false && k.date) slots.splice(slots.length > 1 ? 1 : slots.length, 0, { n: k.date, r: 'Date' });
  const n = slots.length;
  if (!n) return;
  const cw = Math.min(34 * u, (w - (n - 1) * 4 * u) / n);
  const gap = n > 1 ? (w - n * cw) / (n - 1) : 0;
  slots.forEach((sl, i) => {
    const xx = n === 1 ? x + (w - cw) / 2 : x + i * (cw + gap);
    const isDate = sl.r === 'Date';
    sig(c, s, xx, y, cw, sl.n, sl.r, { ...(o.ink ? { ink: o.ink } : {}), ...(o.muted ? { muted: o.muted } : {}), ...(o.line ? { line: o.line } : {}), script: !isDate, align: o.align ?? 'center' });
  });
}

/* 1 — Gilt: double frame, filigree corners, faint monogram watermark, rosette with ribbons. */
export function k6CertGilt(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 1400, 0.05);
  const gold = t.dark ? t.accent : push(t.accent, t.bg, 3);
  outline(c, 3 * u, 3 * u, W - 6 * u, H - 6 * u, gold, 0.5 * u, 'Outer frame');
  outline(c, 4.6 * u, 4.6 * u, W - 9.2 * u, H - 9.2 * u, withAlpha(gold, 0.6), 0.14 * u, 'Inner frame');
  const S = 15 * u;
  ([[0, 0, false, false], [1, 0, true, false], [0, 1, false, true], [1, 1, true, true]] as const).forEach(([ix, iy, fx, fy], i) =>
    c.path(ix ? W - 6 * u - S : 6 * u, iy ? H - 6 * u - S : 6 * u, S, S, filigree(S), gold, `Filigree corner ${i + 1}`, { ...(fx ? { flipX: true } : {}), ...(fy ? { flipY: true } : {}) }));
  const mono = (L(k, 'mono') || (k.brand ?? 'A').replace(/[^A-Z]/g, '').slice(0, 2) || 'A');
  const wm = tx(c, mono, { x: W * 0.25, y: H * 0.16, w: W * 0.5, size: 58, face: s.y.h, color: withAlpha(gold, 0.07), name: 'Watermark monogram', align: 'center', lines: 1 });
  c.overlapOk.add(wm.id);
  // top ornament: diamond on rule
  const cx = W / 2;
  c.rect(cx - 22 * u, 13 * u, 44 * u, Math.max(2, 0.14 * u), withAlpha(gold, 0.8), 'Top rule');
  c.path(cx - 1.4 * u, 11.6 * u, 2.8 * u, 2.8 * u, `M${n1(1.4 * u)} 0L${n1(2.8 * u)} ${n1(1.4 * u)}L${n1(1.4 * u)} ${n1(2.8 * u)}L0 ${n1(1.4 * u)}Z`, gold, 'Top diamond');
  citation(c, s, k, { x: 20 * u, w: W - 40 * u, y0: 16 * u, y1: H * 0.66, rule: withAlpha(gold, 0.7), bg: t.bg });
  const sealD = 21 * u;
  rosette(c, s, cx, H * 0.79, sealD, { fill: gold, ink: on(gold, t.dark ? t.bg : '#ffffff'), lines: list(k, 'seal'), tails: mix(gold, t.dark ? '#000000' : '#5a3d10', 0.25) });
  const sg = pairs(k.items);
  if (sg[0]) sig(c, s, 22 * u, H * 0.74, 36 * u, sg[0][0], sg[0][1]);
  if (sg[1]) sig(c, s, W - 58 * u, H * 0.74, 36 * u, sg[1][0], sg[1][1]);
  else if (k.date) sig(c, s, W - 58 * u, H * 0.74, 36 * u, k.date, 'Date', { script: false });
  if (L(k, 'no')) tx(c, L(k, 'no'), { x: W - 50 * u, y: 7 * u, w: 40 * u, size: 1.35, face: s.y.l, color: t.muted, name: 'Record number', align: 'right', lines: 1 });
  end(c, k, 8000);
}

/* 2 — Laurel panel: dark side panel with laurel wreath + year, editorial left-aligned citation. */
export function k6CertPanel(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.dark ? t.surface : '#ffffff');
  const page = t.dark ? t.surface : '#ffffff';
  const PW = W * 0.34;
  const pan = c.rect(0, 0, PW, H, t.dark ? t.bg : t.accent, 'Side panel');
  const pc = pan.fill.t === 'solid' ? pan.fill.c : t.accent;
  const pink = on(pc, t.dark ? t.accent : '#ffffff', 3);
  const lw = PW * 0.62, lh = lw * 1.05, lx = PW / 2, ly = H * 0.42;
  c.path(lx - lw / 2, ly - lh / 2, lw / 2, lh, laurelD(lw / 2, lh), withAlpha(pink, 0.9), 'Laurel left');
  c.path(lx, ly - lh / 2, lw / 2, lh, laurelD(lw / 2, lh), withAlpha(pink, 0.9), 'Laurel right', { flipX: true });
  const big = tx(c, L(k, 'year', '2027'), { x: lx - lw * 0.25, y: 0, w: lw * 0.5, size: 7, face: s.y.h, color: on(pc, '#ffffff'), name: 'Award year', align: 'center', lines: 1 });
  big.y = ly - big.h / 2;
  const aw = tx(c, L(k, 'award', 'Award'), { x: lx - lw * 0.25, y: ly + big.h / 2 + 0.6 * u, w: lw * 0.5, size: 1.6, face: s.y.l, color: on(pc, '#ffffff'), name: 'Award label', align: 'center', lines: 2 });
  void aw;
  tx(c, k.brand ?? '', { x: 6 * u, y: H - 12 * u, w: PW - 12 * u, size: 1.6, face: s.y.l, color: on(pc, '#ffffff'), name: 'Issuer footer', align: 'center', lines: 2 });
  vhair(c, PW + 1.2 * u, 6 * u, H - 12 * u, withAlpha(t.dark ? t.accent : t.accent, 0.5), 'Panel edge rule', 0.12);
  const X = PW + 12 * u, Wd = W - X - 12 * u;
  const kk = { ...k, brand: L(k, 'kicker') || 'Certificate' };
  citation(c, s, kk, { x: X, w: Wd, y0: 12 * u, y1: H * 0.68, align: 'left', anchor: 'middle', nameFace: 'italic', nameSize: 9, titleSize: 6.2, ink: on(page, t.ink), muted: on(page, t.muted), bg: page });
  sigRow(c, s, k, X, H * 0.75, Wd, { align: 'left', ink: on(page, t.ink), muted: on(page, t.muted) });
  end(c, k, 8000);
}

/* 3 — Botanical arch: tinted arch window holding the text, line-art sprigs either side. */
export function k6CertArch(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  grain(c, t.ink, 900, 0.04);
  const aw = W * 0.56, ah = H * 0.86, ax = (W - aw) / 2, ay = H - ah - 5 * u;
  c.path(ax, ay, aw, ah, `M0 ${n1(ah)}V${n1(aw / 2)}A${n1(aw / 2)} ${n1(aw / 2)} 0 0 1 ${n1(aw)} ${n1(aw / 2)}V${n1(ah)}Z`, t.surface, 'Arch window');
  const ao = 1.6 * u;
  c.path(ax - ao, ay - ao, aw + 2 * ao, ah + ao, (() => { const w2 = aw + 2 * ao, h2 = ah + ao, tt0 = Math.max(2, 0.14 * u); return `M0 ${n1(h2)}V${n1(w2 / 2)}A${n1(w2 / 2)} ${n1(w2 / 2)} 0 0 1 ${n1(w2)} ${n1(w2 / 2)}V${n1(h2)}H${n1(w2 - tt0)}V${n1(w2 / 2)}A${n1(w2 / 2 - tt0)} ${n1(w2 / 2 - tt0)} 0 0 0 ${n1(tt0)} ${n1(w2 / 2)}V${n1(h2)}Z`; })(), withAlpha(t.accent, 0.6), 'Arch outline');
  const spH = H * 0.62, spW = spH * 0.42;
  c.path(ax * 0.5 - spW / 2, H - spH - 6 * u, spW, spH, sprig(spW, spH, 7), withAlpha(t.accent, 0.55), 'Sprig left', { rot: -8 });
  c.path(W - ax * 0.5 - spW / 2, H - spH - 6 * u, spW, spH, sprig(spW, spH, 7), withAlpha(t.accent, 0.55), 'Sprig right', { rot: 8 });
  c.path(ax * 0.5 - spW * 0.3, H - spH * 0.6 - 4 * u, spW * 0.6, spH * 0.6, sprig(spW * 0.6, spH * 0.6, 5), withAlpha(t.accent2, 0.7), 'Small sprig left', { rot: 14 });
  c.path(W - ax * 0.5 - spW * 0.3, H - spH * 0.6 - 4 * u, spW * 0.6, spH * 0.6, sprig(spW * 0.6, spH * 0.6, 5), withAlpha(t.accent2, 0.7), 'Small sprig right', { rot: -14 });
  const ix = ax + 7 * u, iw = aw - 14 * u;
  citation(c, s, k, { x: ix, w: iw, y0: ay + aw * 0.22, y1: H * 0.68, titleSize: 5.6, nameSize: 9, bg: t.surface });
  const sg = pairs(k.items);
  const sy = H * 0.74;
  const cw = (iw - 6 * u) / 2;
  if (sg[0]) sig(c, s, ix, sy, cw, sg[0][0], sg[0][1]);
  if (k.date) sig(c, s, ix + cw + 6 * u, sy, cw, k.date, sg[1]?.[1] ? 'Date' : 'Date', { script: false });
  end(c, k, 8000);
}

/* 4 — Texture mat: full-bleed texture photo with an inset paper card and corner mounts. */
export function k6CertMat(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg2);
  c.photoBg(0, 0, W, H, L(k, 'tex', 'stocktexture'));
  const m = 7 * u;
  c.rect(m, m, W - 2 * m, H - 2 * m, t.surface, 'Paper card', { shadow: { c: withAlpha('#000000', 0.35), x: 0, y: 1 * u, blur: 4 * u } });
  outline(c, m + 2.4 * u, m + 2.4 * u, W - 2 * m - 4.8 * u, H - 2 * m - 4.8 * u, withAlpha(t.accent, 0.55), 0.14 * u, 'Card hairline');
  const cm = 6 * u;
  ([[m, m], [W - m - cm, m], [m, H - m - cm], [W - m - cm, H - m - cm]] as const).forEach(([x, y], i) => {
    const d = i === 0 ? `M0 0H${n1(cm)}L0 ${n1(cm)}Z` : i === 1 ? `M0 0H${n1(cm)}V${n1(cm)}Z` : i === 2 ? `M0 0L${n1(cm)} ${n1(cm)}H0Z` : `M${n1(cm)} 0V${n1(cm)}H0Z`;
    c.path(x, y, cm, cm, d, t.accent, `Photo corner ${i + 1}`);
  });
  const X = m + 12 * u, Wd = W - 2 * X;
  citation(c, s, k, { x: X, w: Wd, y0: m + 9 * u, y1: H * 0.66, bg: t.surface, nameFace: 'script' });
  const by = H * 0.73;
  sigRow(c, s, k, X + 6 * u, by, Wd - 12 * u, {});
  end(c, k, 8000);
}

/* 5 — Foil: dark ground, large guilloche rosette, gold gradient title. */
export function k6CertFoil(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.45, r: 0.8, stops: [{ o: 0, c: mix(t.bg, '#ffffff', 0.06) }, { o: 1, c: t.bg }] });
  const D = H * 1.2;
  c.path(W / 2 - D / 2, H * 0.45 - D / 2, D, D, guilloche(D, 36, Math.max(1.5, 0.08 * u), 0.38), withAlpha(t.accent, 0.13), 'Guilloche rosette');
  const D2 = H * 0.5;
  c.path(W / 2 - D2 / 2, H * 0.45 - D2 / 2, D2, D2, guilloche(D2, 24, Math.max(1.5, 0.07 * u), 0.6), withAlpha(t.accent, 0.1), 'Guilloche centre');
  outline(c, 4 * u, 4 * u, W - 8 * u, H - 8 * u, withAlpha(t.accent, 0.8), 0.18 * u, 'Foil frame');
  outline(c, 5.2 * u, 5.2 * u, W - 10.4 * u, H - 10.4 * u, withAlpha(t.accent, 0.4), 0.1 * u, 'Foil inner frame');
  const res = citation(c, s, k, { x: 22 * u, w: W - 44 * u, y0: 12 * u, y1: H * 0.68, ink: t.ink, muted: t.muted, acc: t.accent, rule: withAlpha(t.accent, 0.7), bg: t.bg });
  void res;
  const title = [...c.page.objects].reverse().find((o) => o.name === 'Certificate title') as TextObj | undefined;
  if (title) title.fill = { t: 'linear', angle: 90, stops: [{ o: 0, c: t.accent }, { o: 0.5, c: mix(t.accent, '#ffffff', 0.45) }, { o: 1, c: t.accent }] };
  rosette(c, s, W / 2, H * 0.8, 19 * u, { fill: t.accent, ink: on(t.accent, t.bg), lines: list(k, 'seal'), tails: mix(t.accent, '#000000', 0.3) });
  const sg = pairs(k.items);
  if (sg[0]) sig(c, s, 20 * u, H * 0.75, 38 * u, sg[0][0], sg[0][1]);
  if (sg[1]) sig(c, s, W - 58 * u, H * 0.75, 38 * u, sg[1][0], sg[1][1]);
  else if (k.date) sig(c, s, W - 58 * u, H * 0.75, 38 * u, k.date, 'Date', { script: false });
  end(c, k, 8000);
}

/* 6 — Verified course record: brand lockup, accent edge, details table, QR verify, signatures. */
export function k6CertCorp(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const bg = t.dark ? t.bg : '#ffffff';
  c.bg(bg);
  c.rect(0, 0, 2.2 * u, H, t.accent, 'Accent edge');
  c.rect(2.2 * u, 0, 0.8 * u, H, t.accent2, 'Accent edge 2');
  const X = 13 * u, R = W - 13 * u;
  // brand mark
  const D = 5 * u;
  c.rect(X, 10 * u, D, D, t.accent, 'Brand mark', { radius: 1.2 * u });
  const ini = tx(c, (k.brand ?? 'A').slice(0, 1), { x: X, y: 0, w: D, size: 2.6, face: s.y.h, color: on(t.accent, '#ffffff'), name: 'Brand initial', align: 'center', lines: 1 });
  ini.y = 10 * u + (D - ini.h) / 2;
  const bt = tx(c, k.brand ?? '', { x: X + D + 1.6 * u, y: 0, w: 60 * u, size: 2, face: { ...s.y.h, scale: 1 }, color: t.ink, name: 'Brand', lines: 1 });
  bt.y = 10 * u + (D - bt.h) / 2;
  if (L(k, 'no')) tx(c, L(k, 'no'), { x: R - 50 * u, y: 11 * u, w: 50 * u, size: 1.45, face: s.y.l, color: t.muted, name: 'Record number', align: 'right', lines: 1 });
  const top = 24 * u;
  const st = c.fitStack((kk) => [
    tx(c, L(k, 'kicker', 'Certificate of completion'), { x: X, y: 0, w: W * 0.6, size: 1.8, face: s.y.l, color: ak(s, bg), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: X, y: 0, w: W * 0.66, size: 5.6 * kk, face: s.y.h, color: t.ink, name: 'Certificate title', lines: 2 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w: W * 0.6, size: 1.8, face: s.y.b, color: t.muted, name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: W * 0.66, size: 7.6 * kk, face: s.y.h, color: t.ink, name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: W * 0.58, size: 2.1, face: s.y.b, color: t.muted, name: 'Citation', lines: 3 }),
  ], { y0: top, y1: H * 0.62, gap: (kk) => [1.8 * u, 2.6 * u * kk, 1 * u, 2.4 * u * kk], anchor: 'top' });
  // details table
  const stats = (k.stats ?? []).slice(0, 4);
  const ty0 = Math.max(st.bottom + 4 * u, H * 0.66), cw = (W * 0.62) / Math.max(1, stats.length);
  hair(c, X, ty0, W * 0.62, t.line, 'Table rule', 0.12);
  stats.forEach((sv, i) => {
    const x = X + i * cw;
    if (i) vhair(c, x, ty0 + 1.4 * u, 7 * u, t.line, 'Table divider', 0.12);
    tx(c, sv.l, { x: x + (i ? 2 * u : 0), y: ty0 + 1.6 * u, w: cw - 3 * u, size: 1.4, face: s.y.l, color: t.muted, name: 'Detail label', lines: 1 });
    tx(c, sv.v, { x: x + (i ? 2 * u : 0), y: ty0 + 4 * u, w: cw - 3 * u, size: 2.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Detail value', lines: 1 });
  });
  hair(c, X, ty0 + 9.6 * u, W * 0.62, t.line, 'Table rule', 0.12);
  // right column: QR + seal ring
  const qs = 16 * u;
  qrBlock(c, R - qs, H - 14 * u - qs - 3 * u, qs, t.ink, bg, L(k, 'verify', 'Scan to verify'), t.muted, s.y.l);
  const sg = pairs(k.items).slice(0, 2);
  sg.forEach(([n, r], i) => sig(c, s, X + i * 44 * u, H - 19 * u, 36 * u, n, r, { align: 'left' }));
  if (k.date) tx(c, `Issued ${k.date}`, { x: R - 50 * u, y: 24 * u, w: 50 * u, size: 1.6, face: s.y.b, color: t.muted, name: 'Issue date', align: 'right', lines: 1 });
  const RD = 22 * u;
  c.path(R - RD, 30 * u, RD, RD, ring(RD, 0.35 * u), withAlpha(t.accent, 0.9), 'Badge ring');
  c.path(R - RD * 0.82 - RD * 0.09, 30 * u + RD * 0.09, RD * 0.82, RD * 0.82, ring(RD * 0.82, 0.12 * u), withAlpha(t.accent, 0.6), 'Badge inner ring');
  const bl = list(k, 'seal');
  const b1 = tx(c, bl[1] ?? bl[0] ?? '', { x: R - RD + 2 * u, y: 0, w: RD - 4 * u, size: 4.4, face: s.y.h, color: ak(s, bg, 3), name: 'Badge value', align: 'center', lines: 1 });
  const b2 = tx(c, bl[2] ?? bl[0] ?? '', { x: R - RD + 3 * u, y: 0, w: RD - 6 * u, size: 1.4, face: s.y.l, color: t.muted, name: 'Badge label', align: 'center', lines: 2 });
  b1.y = 30 * u + RD / 2 - (b1.h + b2.h) / 2; b2.y = b1.y + b1.h;
  end(c, k, 8000);
}

/* 7 — Colour band: title in a full-width top band, seal straddling its edge, diagonal corner stripes. */
export function k6CertBand(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  const page = t.dark ? t.surface : '#ffffff';
  c.bg(page);
  const BH = H * 0.33;
  const band = t.dark ? t.bg : t.accent;
  c.rect(0, 0, W, BH, band, 'Title band');
  let d = '';
  for (let i = 0; i < 7; i++) { const o = i * 3.2 * u; d += `M${n1(W - 34 * u + o)} ${n1(H)}L${n1(W - 34 * u + o + 1.4 * u)} ${n1(H)}L${n1(W)} ${n1(H - 34 * u + o + 1.4 * u)}V${n1(H - 34 * u + o)}Z`; }
  c.path(0, 0, W, H, d, withAlpha(t.accent, 0.35), 'Corner stripes');
  const bi = on(band, '#ffffff');
  tx(c, k.brand ?? '', { x: 12 * u, y: 10 * u, w: W * 0.5, size: 1.7, face: s.y.l, color: bi, name: 'Issuer', lines: 1 });
  const title = tx(c, k.head ?? '', { x: 12 * u, y: 0, w: W * 0.66, size: 5.4, face: s.y.h, color: bi, name: 'Certificate title', lines: 2, maxH: BH - 20 * u });
  title.y = BH - 7 * u - title.h;
  const sd = 22 * u;
  rosette(c, s, W - 32 * u, BH, sd, { fill: t.dark ? t.accent : t.accent2, ink: on(t.dark ? t.accent : t.accent2, '#ffffff'), lines: list(k, 'seal'), ring: withAlpha(on(t.dark ? t.accent : t.accent2, '#ffffff'), 0.7) });
  const X = 12 * u;
  c.fitStack((kk) => [
    tx(c, k.sub ?? '', { x: X, y: 0, w: W * 0.6, size: 1.8, face: s.y.l, color: on(page, t.muted), name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: W * 0.64, size: 9 * kk, face: s.y.i, color: on(page, t.ink), name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: W * 0.6, size: 2, face: s.y.b, color: on(page, t.muted), name: 'Citation', lines: 3 }),
  ], { y0: BH + 9 * u, y1: H * 0.72, gap: () => [1.4 * u, 2.4 * u], anchor: 'top' });
  sigRow(c, s, k, X, H * 0.77, W * 0.6, { align: 'left', ink: on(page, t.ink), muted: on(page, t.muted) });
  end(c, k, 8000);
}

/* 8 — Swiss grid: column hairlines, giant index numeral, text blocks set on the grid. */
export function k6CertGrid(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const M = 8 * u, cols = 6, cw = (W - 2 * M) / cols;
  for (let i = 1; i < cols; i++) vhair(c, M + i * cw, M, H - 2 * M, withAlpha(t.ink, 0.12), 'Grid line', 0.1);
  hair(c, M, M, W - 2 * M, t.ink, 'Top rule', 0.3);
  hair(c, M, H - M, W - 2 * M, t.ink, 'Bottom rule', 0.3);
  tx(c, k.brand ?? '', { x: M, y: M + 1.6 * u, w: cw * 2 - 2 * u, size: 1.6, face: s.y.l, color: t.ink, name: 'Issuer', lines: 2 });
  tx(c, L(k, 'no'), { x: M + cw * 4, y: M + 1.6 * u, w: cw * 2, size: 1.45, face: s.y.l, color: t.muted, name: 'Record number', align: 'right', lines: 1 });
  const num = tx(c, L(k, 'big', '01'), { x: M - 1 * u, y: 0, w: cw * 2.4, size: 30, face: s.y.h, color: t.accent, name: 'Index numeral', lines: 1 });
  num.y = H - M - num.h - 2 * u;
  const X = M + cw * 2 + 2 * u, Wd = cw * 4 - 2 * u;
  c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w: Wd, size: 6 * kk, face: s.y.h, color: t.ink, name: 'Certificate title', lines: 2 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w: Wd, size: 1.7, face: s.y.l, color: t.muted, name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: Wd, size: 7.6 * kk, face: s.y.h, color: ak(s, t.bg, 3), name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: cw * 3, size: 1.9, face: s.y.b, color: t.muted, name: 'Citation', lines: 4 }),
  ], { y0: M + 12 * u, y1: H * 0.68, gap: () => [3 * u, 1 * u, 2.4 * u], anchor: 'top' });
  const sg = pairs(k.items).slice(0, 2);
  sg.forEach(([n, r], i) => sig(c, s, X + i * cw * 2, H - M - 15 * u, cw * 1.6, n, r, { align: 'left', script: true }));
  if (k.date) { tx(c, 'Date', { x: X + cw * 3.4, y: H - M - 6.4 * u, w: cw * 0.6, size: 1.4, face: s.y.l, color: t.muted, name: 'Date label', align: 'right', lines: 1 }); tx(c, k.date, { x: X + cw * 2.4, y: H - M - 10 * u, w: cw * 1.6, size: 2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Date', align: 'right', lines: 1 }); }
  end(c, k, 8000);
}

/* 9 — Credential column: right column of stacked credential tiles (hours, grade, level), left citation. */
export function k6CertSide(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const CW = W * 0.27, cx0 = W - CW;
  c.rect(cx0, 0, CW, H, t.bg2, 'Credential column');
  const stats = (k.stats ?? []).slice(0, 3);
  const th0 = 10 * u, gap = 2.4 * u, tw = CW - 14 * u;
  const tH = (H - 2 * th0 - gap * (Math.max(1, stats.length) - 1)) / Math.max(1, stats.length);
  stats.forEach((sv, i) => {
    const y = th0 + i * (tH + gap);
    const fill = i === 0 ? t.accent : t.surface;
    c.rect(cx0 + 7 * u, y, tw, tH, fill, 'Credential tile', { radius: 1.6 * u });
    const v = tx(c, sv.v, { x: cx0 + 10 * u, y: 0, w: tw - 6 * u, size: 6, face: s.y.h, color: on(fill, i === 0 ? '#ffffff' : t.ink), name: 'Credential value', lines: 1, maxH: tH * 0.55 });
    const l = tx(c, sv.l, { x: cx0 + 10 * u, y: 0, w: tw - 6 * u, size: 1.5, face: s.y.l, color: on(fill, i === 0 ? '#ffffff' : t.muted), name: 'Credential label', lines: 2 });
    v.y = y + (tH - v.h - l.h - 0.6 * u) / 2; l.y = v.y + v.h + 0.6 * u;
  });
  const X = 12 * u, Wd = cx0 - 24 * u;
  const lk = lockupMini(c, s, k.brand, X, 11 * u, t.ink);
  void lk;
  c.fitStack((kk) => [
    tx(c, L(k, 'kicker', 'Certificate'), { x: X, y: 0, w: Wd, size: 1.8, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }),
    tx(c, k.head ?? '', { x: X, y: 0, w: Wd, size: 5.8 * kk, face: s.y.h, color: t.ink, name: 'Certificate title', lines: 2 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w: Wd, size: 1.8, face: s.y.b, color: t.muted, name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: Wd, size: 9.5 * kk, face: s.y.s, color: t.ink, name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: Wd * 0.9, size: 1.9, face: s.y.b, color: t.muted, name: 'Citation', lines: 3 }),
  ], { y0: 22 * u, y1: H * 0.7, gap: (kk) => [1.4 * u, 2.4 * u * kk, 0.6 * u, 2 * u], anchor: 'middle' });
  sigRow(c, s, k, X, H * 0.77, Wd, { align: 'left' });
  end(c, k, 8000);
}
function lockupMini(c: Ctx, s: St, brand: string | undefined, x: number, y: number, col: string): Obj[] {
  if (!brand) return [];
  const u = c.u, D = 4.2 * u;
  const r = c.path(x, y, D, D, ring(D, 0.22 * u), col, 'Brand mark');
  const ini = tx(c, brand.replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase(), { x, y: 0, w: D, size: 2.2, face: s.y.h, color: col, name: 'Brand initial', align: 'center', lines: 1 });
  ini.y = y + (D - ini.h) / 2;
  const t = tx(c, brand, { x: x + D + 1.4 * u, y: 0, w: 70 * u, size: 1.7, face: s.y.l, color: col, name: 'Brand', lines: 1 });
  t.y = y + (D - t.h) / 2;
  return [r, ini, t];
}

/* 10 — Glass on mesh: gradient mesh, frosted card, award chip; animated variant for screens. */
export function k6CertMesh(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, '#ffffff', 0.4), t.accent2], [[0.1, 0.15, 0.55], [0.92, 0.2, 0.5], [0.75, 1.0, 0.6], [0.05, 0.95, 0.4]]), E('fade', 0, 1200));
  const m = 8 * u;
  const card = c.rect(m, m, W - 2 * m, H - 2 * m, t.dark ? withAlpha(t.bg, 0.8) : withAlpha('#ffffff', 0.62), 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.7), w: Math.max(2, 0.14 * u) } });
  an(card, E('fade', 200, 700));
  const cbg = t.dark ? t.bg : mix(t.bg, '#ffffff', 0.62);
  const X = m + 10 * u, Wd = W - 2 * X;
  const chipT = L(k, 'chip', 'Awarded');
  const ch = tagLocal(c, s, chipT, X, m + 9 * u, t.accent);
  an(ch, E('pop', 500, 500));
  const st = c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w: Wd * 0.8, size: 7 * kk, face: s.y.h, color: on(cbg, t.ink), name: 'Certificate title', lines: 2 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w: Wd, size: 1.8, face: s.y.l, color: on(cbg, t.muted), name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: Wd, size: 10 * kk, face: s.y.h, color: on(cbg, t.ink), name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: Wd * 0.62, size: 2, face: s.y.b, color: on(cbg, t.muted), name: 'Citation', lines: 3 }),
  ], { y0: m + 17 * u, y1: H * 0.72, gap: (kk) => [3 * u * kk, 1 * u, 2.4 * u], anchor: 'top' });
  void st;
  const named = (n: string) => c.page.objects.filter((o) => o.name === n);
  an(named('Certificate title'), E('rise', 600, 700));
  an(named('Presented to'), E('fade', 1000, 500));
  an(named('Recipient name'), E(s.anim ? 'blur-in' : 'rise', 1200, 800));
  an(named('Citation'), E('fade', 1700, 600));
  const mark = c.page.objects.length;
  sigRow(c, s, k, X, H - m - 16 * u, Wd * 0.62, { align: 'left', ink: on(cbg, t.ink), muted: on(cbg, t.muted) });
  an(c.page.objects.slice(mark), E('fade', 2100, 600));
  const SD = 20 * u;
  const sp = c.path(W - m - 8 * u - SD, H - m - 8 * u - SD, SD, SD, spark(SD, 0.16), t.accent, 'Sparkle');
  an(sp, E('spin-in', 1600, 900), s.anim ? { type: 'pulse', ms: 2400, loop: true } : undefined);
  const sp2 = c.path(W - m - 8 * u - SD * 1.35, H - m - 8 * u - SD * 1.1, SD * 0.35, SD * 0.35, spark(SD * 0.35, 0.16), t.accent2, 'Sparkle small');
  an(sp2, E('pop', 1900, 500));
  end(c, k, 8000);
}
function tagLocal(c: Ctx, s: St, label: string, x: number, y: number, bg: string): Obj[] {
  const u = c.u;
  const t = tx(c, label, { x: 0, y: 0, w: 60 * u, size: 1.6, face: s.y.l, color: on(bg, '#ffffff'), name: 'Chip text', align: 'center', lines: 1 });
  c.hug(t);
  const w = t.w + 3.2 * u, h = t.h + 1.4 * u;
  const r = c.rect(x, y, w, h, bg, 'Chip', { radius: h / 2 });
  t.x = x + 1.6 * u; t.y = y + 0.7 * u;
  c.front(t);
  return [r, t];
}

/* 11 — Brutal stamp: thick border, hard offset card, outline giant word, rotated rubber stamp. */
export function k6CertBrutal(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const ink = t.dark ? t.ink : '#111111';
  outline(c, 0, 0, W, H, ink, 1.6, 'Heavy border');
  const big = tx(c, L(k, 'word', 'CERTIFIED'), { x: 4 * u, y: 3.6 * u, w: W - 8 * u, size: 22, face: s.y.h, color: ink, name: 'Outline word', align: 'center', lines: 1, extra: { hollow: true, stroke: { c: ink, w: Math.max(2, 0.18 * u) } } });
  c.overlapOk.add(big.id);
  const cx = 12 * u, cy = big.y + big.h + 2 * u, cw = W - 24 * u, ch = H - cy - 9 * u;
  c.rect(cx + 1.6 * u, cy + 1.6 * u, cw, ch, ink, 'Card shadow');
  const card = t.dark ? t.surface : (L(k, 'card') || '#ffffff');
  c.rect(cx, cy, cw, ch, card, 'Card', { stroke: { c: ink, w: Math.max(3, 0.3 * u) } });
  const X = cx + 7 * u, Wd = cw * 0.58;
  c.fitStack((kk) => [
    tx(c, k.brand ?? '', { x: X, y: 0, w: Wd, size: 1.7, face: s.y.l, color: on(card, ink), name: 'Issuer', lines: 1 }),
    tx(c, k.head ?? '', { x: X, y: 0, w: Wd, size: 5 * kk, face: s.y.h, color: on(card, ink), name: 'Certificate title', lines: 2 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: Wd, size: 9 * kk, face: s.y.h, color: on(card, t.accent, 3), name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: Wd, size: 1.9, face: s.y.b, color: on(card, t.muted), name: 'Citation', lines: 3 }),
  ], { y0: cy + 6 * u, y1: cy + ch * 0.66, gap: () => [1.6 * u, 2.4 * u, 1.8 * u], anchor: 'top' });
  sigRow(c, s, k, X, cy + ch - 15 * u, Wd, { align: 'left', ink: on(card, ink), muted: on(card, t.muted), line: ink });
  const SD = ch * 0.46, sx = cx + cw - SD - 8 * u, sy = cy + (ch - SD) / 2;
  const scol = t.accent;
  c.path(sx, sy, SD, SD, ring(SD, 0.5 * u) + ringInner(SD, 0.2 * u, 0.86), withAlpha(scol, 0.9), 'Stamp rings', { rot: -12 });
  const sl = list(k, 'seal');
  const s1 = tx(c, sl[0] ?? 'Approved', { x: sx + SD * 0.15, y: sy + SD * 0.28, w: SD * 0.7, size: 1.6, face: s.y.l, color: push(scol, card, 4.5), name: 'Stamp top', align: 'center', lines: 1, extra: { rot: -12 } });
  const s2 = tx(c, sl[1] ?? '', { x: sx + SD * 0.1, y: sy + SD * 0.4, w: SD * 0.8, size: 5, face: s.y.h, color: push(scol, card, 3), name: 'Stamp word', align: 'center', lines: 1, extra: { rot: -12 } });
  const s3 = tx(c, sl[2] ?? '', { x: sx + SD * 0.15, y: sy + SD * 0.62, w: SD * 0.7, size: 1.5, face: s.y.l, color: push(scol, card, 4.5), name: 'Stamp bottom', align: 'center', lines: 1, extra: { rot: -12 } });
  for (const x of [s1, s2, s3]) c.overlapOk.add(x.id);
  end(c, k, 8000);
}
function ringInner(D: number, t: number, k: number): string {
  const d = D * k, o = (D - d) / 2;
  const r = d / 2, cx = o + r, cy = o + r;
  return `M${n1(cx - r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 1 ${n1(cx + r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 1 ${n1(cx - r)} ${n1(cy)}Z` + `M${n1(cx - r + t)} ${n1(cy)}A${n1(r - t)} ${n1(r - t)} 0 1 0 ${n1(cx + r - t)} ${n1(cy)}A${n1(r - t)} ${n1(r - t)} 0 1 0 ${n1(cx - r + t)} ${n1(cy)}Z`;
}

/* 12 — Orbit: concentric orbit rings from a corner, planet dots, wide modern type; animated variant. */
export function k6CertOrbit(c: Ctx, k: Copy) {
  const s = sk(c, k), u = c.u, W = c.W, H = c.H, t = s.t;
  c.bg(t.bg);
  const D = H * 1.5;
  const orb = c.path(W - D * 0.55, -D * 0.45, D, D, orbit(D, 9, Math.max(3, 0.22 * u)), withAlpha(t.accent, 0.55), 'Orbit rings');
  an(orb, E('zoom-out', 0, 1200));
  const dots: [number, number, number][] = [[0.62, 0.18, 2.2], [0.8, 0.48, 1.4], [0.93, 0.08, 1.1]];
  dots.forEach(([x, y, r], i) => an(c.circle(W * x, H * y, r * u, i ? t.accent2 : t.accent, `Planet ${i + 1}`), E('pop', 400 + i * 200, 500)));
  const PR = 10 * u, px = W * 0.8, py = H * 0.36;
  an(c.circle(px, py, PR, { t: 'linear', angle: 135, stops: [{ o: 0, c: mix(t.accent, '#ffffff', 0.35) }, { o: 1, c: t.accent }] }, 'Planet'), E('pop', 300, 700), s.anim ? { type: 'float', ms: 3000, loop: true } : undefined);
  an(c.ellipse(px - PR * 1.9, py - PR * 0.45, PR * 3.8, PR * 0.9, NONE, 'Planet ring', { rot: -16, stroke: { c: t.accent2, w: Math.max(3, 0.35 * u) } }), E('fade', 600, 600));
  const X = 12 * u, Wd = W * 0.58;
  tx(c, k.brand ?? '', { x: X, y: 11 * u, w: Wd, size: 1.7, face: s.y.l, color: t.ink, name: 'Issuer', lines: 1 });
  c.fitStack((kk) => [
    tx(c, k.head ?? '', { x: X, y: 0, w: Wd, size: 6.4 * kk, face: s.y.h, color: t.ink, name: 'Certificate title', lines: 2 }),
    tx(c, k.sub ?? '', { x: X, y: 0, w: Wd, size: 1.8, face: s.y.l, color: t.muted, name: 'Presented to', lines: 1 }),
    tx(c, k.name ?? '', { x: X, y: 0, w: W * 0.6, size: 10 * kk, face: s.y.h, color: ak(s, t.bg, 3), name: 'Recipient name', lines: 1 }),
    tx(c, k.body ?? '', { x: X, y: 0, w: Wd * 0.9, size: 2, face: s.y.b, color: t.muted, name: 'Citation', lines: 3 }),
  ], { y0: 22 * u, y1: H * 0.7, gap: (kk) => [2.6 * u * kk, 1 * u, 2.6 * u], anchor: 'middle' });
  const named = (n: string) => c.page.objects.filter((o) => o.name === n);
  an(named('Issuer'), E('fade', 300, 500));
  an(named('Certificate title'), E('rise', 500, 700));
  an(named('Presented to'), E('fade', 900, 500));
  an(named('Recipient name'), E(s.anim ? 'words-rise' : 'rise', 1100, 900));
  an(named('Citation'), E('fade', 1700, 600));
  const mark = c.page.objects.length;
  sigRow(c, s, k, X, H * 0.78, Wd, { align: 'left' });
  an(c.page.objects.slice(mark), E('fade', 2000, 600));
  end(c, k, 8000);
}

/* keep a few kit names referenced for tree-shaking-free type checks */
void [boxD, NONE, pic, archM];
