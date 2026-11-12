/** W4-F social layouts, part 2 (faith, nature, quiz/fact, style-led sets). Adaptive square / 4:5 / tall / 16:9. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import * as P2 from './print2-art.ts';
import * as K from './w4f-kit.ts';
import { illo } from './w4f-art.ts';
import { withAlpha, mix } from '../color.ts';

const art = (k: Copy, d: string) => k.labels?.art ?? d;

/* 13. Community arch: patterned field, arched window with a silhouette scene, centred event details. */
export function f4Arch(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  c.path(0, 0, W, H, P2.starLattice(W, H, 14 * u, 0.25 * u), withAlpha(pal.accent, 0.12), 'Lattice pattern');
  const pointed = k.labels?.arch === 'pointed';
  const ab = F.wide ? { x: M, y: M, w: W * 0.36, h: H - 2 * M } : { x: W * 0.2, y: M, w: W * 0.6, h: H * (F.tall ? 0.42 : 0.46) };
  const d = pointed ? P2.mughalArch(ab.w, ab.h) : P2.archTop(ab.w, ab.h);
  c.path(ab.x - 1.4 * u, ab.y - 1.4 * u, ab.w + 2.8 * u, ab.h + 2.8 * u, pointed ? P2.mughalArch(ab.w + 2.8 * u, ab.h + 2.8 * u) : P2.archTop(ab.w + 2.8 * u, ab.h + 2.8 * u), pal.accent, 'Arch rim');
  c.path(ab.x, ab.y, ab.w, ab.h, d, lin(180, pal.bg2, mix(pal.bg2, pal.accent, 0.25)), 'Arch window');
  c.path(ab.x, ab.y + ab.h * 0.1, ab.w, ab.h * 0.5, A.sparkleField(ab.w, ab.h * 0.5, c.r, 9, 0.8 * u, 1.8 * u), withAlpha(pal.accent2, 0.7), 'Stars');
  illo(c, art(k, 'mosque'), { x: ab.x + ab.w * 0.06, y: ab.y + ab.h * 0.36, w: ab.w * 0.88, h: ab.h * 0.62 }, { bg: 'none', main: mix(pal.ink, pal.bg2, 0.15), second: pal.accent2 });
  const tb = F.wide ? { x: W * 0.44, y: M, w: W * 0.56 - M, h: H - 2 * M - 6 * u } : { x: M, y: ab.y + ab.h + 4 * u, w: W - 2 * M, h: H - ab.y - ab.h - M - 10 * u };
  const al = F.wide ? 'left' : 'center';
  const res = K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 8 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, role: 'head', color: pal.ink, lines: 2, name: 'Date', weight: 700 },
    { s: k.place, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Venue' },
  ], { align: al, anchor: 'middle', gap: 1.8 * u });
  void res;
  K.foot(c, k, H - M - 2 * u, F.wide ? { x0: W * 0.44 } : { center: true });
}

/* 14. Leafy frame: leaf clusters in two corners, centred message, eco fact chips. */
export function f4Leafy(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const cluster = (x: number, y: number, s: number, flip: boolean) => {
    const cols = [pal.accent, mix(pal.accent, pal.ink, 0.3), pal.accent2, mix(pal.accent, '#ffffff', 0.35)];
    const angs = [-60, -25, 10, 45, 80, -95];
    angs.forEach((a, i) => { const lw = s * (0.22 + (i % 3) * 0.04), lh = s * (0.6 + (i % 2) * 0.15); c.path(x - lw / 2, y - lh, lw, lh, K.leaf(lw, lh), cols[i % cols.length]!, 'Leaf', { rot: flip ? a + 180 : a }); });
  };
  const s = Math.min(W, H) * 0.5;
  cluster(s * 0.12, s * 0.32, s, false);
  cluster(W - s * 0.12, H - s * 0.32, s, true);
  c.circle(W - 10 * u, 12 * u, 5 * u, pal.accent2, 'Sun dot');
  const tb = F.wide ? { x: W * 0.24, y: M, w: W * 0.52, h: H - 2 * M - 8 * u } : { x: M + 4 * u, y: H * 0.2, w: W - 2 * M - 8 * u, h: H * 0.56 };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u * F.ts, role: 'head', color: pal.ink, lines: 4, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3.1 * u, color: pal.muted, lines: 4, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u, extra: (kk) => {
    const chips = (k.items ?? []).slice(0, 3);
    if (!chips.length) return [];
    return [K.chipRow(c, chips, tb.x + tb.w / 2, 2.4 * u * kk * F.ts, pal.surface, pal.ink, tb.w)];
  } });
  K.foot(c, k, H - M - 1 * u, { center: true });
}

/* 15. Clean-up drive: map card with route + pins, what-to-bring list, meeting point. */
export function f4Cleanup(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const mb = F.wide ? { x: W * 0.52, y: M, w: W * 0.48 - M, h: H - 2 * M } : { x: M, y: F.tall ? H * 0.26 : H * 0.34, w: W - 2 * M, h: F.tall ? H * 0.36 : H * 0.3 };
  c.rect(mb.x, mb.y, mb.w, mb.h, pal.bg2, 'Map card', { radius: 3 * u, shadow: K.soft(c, 0.1) });
  c.path(mb.x, mb.y, mb.w, mb.h, K.grid(mb.w, mb.h, 7 * u, 0.15 * u), withAlpha(pal.ink, 0.08), 'Map grid', { mask: { d: 'M0 0H1V1H0Z' } });
  c.path(mb.x, mb.y + mb.h * 0.62, mb.w, mb.h * 0.38, A.waveBand(mb.w, mb.h * 0.38, mb.h * 0.04, 2), withAlpha(pal.accent2, 0.5), 'River');
  const rt = K.route(mb.w, mb.h, c.r, 1 * u);
  c.path(mb.x, mb.y, mb.w, mb.h, rt.line, pal.accent, 'Route');
  for (const [p, ic] of [[rt.a, 'lucide:flag'], [rt.b, 'lucide:map-pin']] as const) { c.circle(mb.x + p[0], mb.y + p[1], 3.4 * u, pal.surface, 'Pin disc', { shadow: K.soft(c, 0.2, 0.4, 1) }); c.icon(ic, mb.x + p[0] - 2 * u, mb.y + p[1] - 2 * u, 4 * u, pal.accent, 'Pin icon'); }
  const tb = F.wide ? { x: M, y: M, w: W * 0.45, h: H * 0.42 } : { x: M, y: M, w: W - 2 * M, h: mb.y - M - 3 * u };
  K.heads(c, k, tb, { head: 8 * u, sub: 2.9 * u, cta: false, subLines: 2, anchor: F.wide ? 'top' : 'bottom', gap: 1.4, kicker: 'pill' });
  const ly = F.wide ? M + H * 0.46 : mb.y + mb.h + 4 * u, lx = M, lw = F.wide ? W * 0.45 : (W - 2 * M) * 0.5;
  const items = (k.items ?? []).slice(0, 4);
  c.text(k.labels?.bring ?? 'Bring along', { x: lx, y: ly, w: lw, size: 2.5 * u, role: 'label', name: 'List label', color: pal.accent, maxLines: 1 });
  let y = ly + 4.5 * u;
  for (const it of items) { const t = c.text(it, { x: lx + 4.5 * u, y, w: lw - 4.5 * u, size: 2.7 * u * F.ts, name: 'List item', color: pal.ink, maxLines: 1 }); c.path(lx, y + t.h / 2 - 1.4 * u, 2.8 * u, 2.8 * u, K.thick([[0.3 * u, 1.5 * u], [1.1 * u, 2.4 * u], [2.6 * u, 0.4 * u]], 0.6 * u), pal.accent, 'Tick'); y += t.h + 1 * u; }
  const det = K.details(k, 3);
  const dx = F.wide ? M : M + (W - 2 * M) * 0.54, dw = F.wide ? W * 0.45 : (W - 2 * M) * 0.46;
  const dy = F.wide ? Math.max(y + 3 * u, H - M - det.length * 6 * u - 2 * u) : ly;
  K.iconRows(c, det, dx, dy, dw, 2.6 * u * (F.tall ? 1.1 : 1), pal.ink, pal.accent, 1.4);
  if (!F.wide) K.foot(c, k, H - M - 2 * u);
}

/* 16. Quiz card: question panel + four answer tiles (A–D) + answer prompt. */
export function f4Quiz(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  c.path(0, 0, W, H, A.dotGrid(W, H, Math.round(W / (6 * u)), Math.round(H / (6 * u)), 0.35 * u), withAlpha(pal.ink, 0.08), 'Dot grid');
  const opts = (k.items ?? []).slice(0, 4);
  const qb = F.wide ? { x: M, y: M, w: W * 0.46, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.38 : 0.42) };
  c.rect(qb.x, qb.y, qb.w, qb.h, pal.accent, 'Question card', { radius: 3 * u, shadow: K.soft(c, 0.14) });
  c.icon(k.icon ?? 'tabler:help-circle', qb.x + qb.w - 13 * u, qb.y + 3 * u, 10 * u, withAlpha(pal.onAccent, 0.35), 'Question icon');
  K.stack(c, qb.x + 4 * u, qb.w - 8 * u, qb.y + 4 * u, qb.y + qb.h - 4 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7 * u * F.ts, role: 'head', color: pal.onAccent, lines: 5, name: 'Question', face: K.hf(k) },
  ], { anchor: 'middle', gap: 2 * u });
  const ob = F.wide ? { x: W * 0.52, y: M, w: W * 0.48 - M, h: H - 2 * M - 7 * u } : { x: M, y: qb.y + qb.h + 3 * u, w: W - 2 * M, h: H - qb.y - qb.h - M - 10 * u };
  const twoCol = !F.tall && !F.wide;
  const g = 2 * u, rowsN = twoCol ? 2 : 4, colsN = twoCol ? 2 : 1;
  const tw = (ob.w - (colsN - 1) * g) / colsN, th = (ob.h - (rowsN - 1) * g) / rowsN;
  opts.forEach((o, i) => {
    const x = ob.x + (i % colsN) * (tw + g), y = ob.y + Math.floor(i / colsN) * (th + g);
    c.rect(x, y, tw, th, pal.surface, 'Answer tile', { radius: 2.4 * u, stroke: { c: pal.deco, w: 0.3 * u } });
    const ds = Math.min(th * 0.5, 7 * u);
    c.circle(x + 2.5 * u + ds / 2, y + th / 2, ds / 2, pal.ink, 'Letter disc');
    K.vc(c.text('ABCD'[i]!, { x: x + 2.5 * u, y: 0, w: ds, size: ds * 0.5, role: 'head', name: 'Letter', color: pal.bg, align: 'center', maxLines: 1 }), y + th / 2);
    K.vc(c.text(o, { x: x + 4.5 * u + ds, y: 0, w: tw - ds - 7 * u, size: 3 * u * F.ts, role: 'head', weight: 600, name: 'Answer', color: pal.ink, maxLines: 3 }), y + th / 2);
  });
  const fy = H - M - 3.5 * u;
  c.text(k.note ?? 'Comment your answer', { x: F.wide ? W * 0.52 : M, y: fy, w: F.wide ? W * 0.24 : W * 0.5, size: 2.5 * u, role: 'label', name: 'Prompt', color: pal.accent, maxLines: 1 });
  c.text(k.handle ?? k.brand ?? '', { x: W * 0.62, y: fy, w: W * 0.38 - M, size: 2.4 * u, name: 'Handle', color: pal.muted, align: 'right', maxLines: 1 });
}

/* 17. Fact ring: donut chart with a big percentage, the fact and a source line. labels.pct */
export function f4Fact(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const pct = Math.max(0.02, Math.min(0.98, Number(k.labels?.pct ?? 50) / 100));
  const rs = F.wide ? H * 0.62 : F.tall ? W * 0.62 : Math.min(W, H) * 0.44;
  const rx = F.wide ? M + 4 * u : (W - rs) / 2, ry = F.wide ? (H - rs) / 2 : M + (F.tall ? 10 * u : 2 * u);
  c.circle(rx + rs / 2, ry + rs / 2, rs * 0.62, withAlpha(pal.accent2, 0.18), 'Halo');
  const t = rs * 0.13;
  c.path(rx, ry, rs, rs, A.ring(rs, rs, t), pal.deco, 'Ring track');
  c.path(rx, ry, rs, rs, K.pp([...K.ellPts(rs / 2, rs / 2, rs / 2, rs / 2, 0, 60, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2), ...K.ellPts(rs / 2, rs / 2, rs / 2 - t, rs / 2 - t, 0, 60, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2).reverse()]), pal.accent, 'Ring value');
  K.vc(c.text(k.labels?.big ?? `${Math.round(pct * 100)}%`, { x: rx + rs * 0.2, y: 0, w: rs * 0.6, size: rs * 0.22, role: 'num', name: 'Big number', color: pal.ink, align: 'center', maxLines: 1 }), ry + rs / 2);
  const tb = F.wide ? { x: rx + rs + 8 * u, y: M, w: W - rx - rs - 8 * u - M, h: H - 2 * M - 6 * u } : { x: M, y: ry + rs + 4 * u, w: W - 2 * M, h: H - ry - rs - M - 10 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.4 * u * F.ts, role: 'head', color: pal.ink, lines: 4, name: 'Fact', face: K.hf(k) },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 4, name: 'Detail' },
    { s: k.note, size: 2.3 * u, color: pal.muted, lines: 2, name: 'Source', italic: true },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 1.8 * u });
  K.foot(c, k, H - M - 2 * u, F.wide ? { x0: tb.x } : {});
}

/* 18. Bold blocks: headline words stacked in colour bands, sub and footer on a contrasting strip. */
export function f4Bold(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  const base = pal.dark ? pal.bg : pal.ink, fgc = K.on(base);
  c.bg(base);
  const words = (k.labels?.lines ?? k.head ?? '').split('/').map((s) => s.trim()).filter(Boolean).slice(0, 4);
  const cols = [pal.accent, pal.accent2, pal.dark ? pal.ink : pal.bg, mix(pal.accent, pal.accent2, 0.5)];
  const top = M, bot = H - (F.wide ? 22 : F.tall ? 30 : 24) * u;
  const bh = (bot - top) / words.length;
  const face = K.hf(k) ?? K.FACES.anton;
  words.forEach((w, i) => {
    const col = cols[i % cols.length]!, y = top + i * bh;
    const inset = (i % 2 ? 6 : 0) * u;
    c.rect(M + inset, y + 0.8 * u, W - 2 * M - inset, bh - 1.6 * u, col, 'Colour band', { radius: 1.6 * u });
    const t = c.text(w, { x: M + inset + 4 * u, y: 0, w: W - 2 * M - inset - 8 * u, size: bh * 0.62, role: 'head', name: 'Headline word', color: K.on(col, pal.ink === col ? '#ffffff' : '#ffffff', '#111111'), maxLines: 1, face, upper: true, align: i % 2 ? 'right' : 'left' });
    K.vc(t, y + bh / 2);
  });
  if (k.kicker) K.pill(c, k.kicker, { x: W - M - 2 * u, y: M - 2 * u, size: 2.6 * u, bg: pal.bg, color: pal.ink, anchor: 'right', name: 'Kicker' });
  K.stack(c, M, W * (F.wide ? 0.6 : 0.95) - M, bot + 2 * u, H - M - 5 * u, [
    { s: k.sub, size: 3.2 * u * F.ts, color: fgc, lines: 3, name: 'Subheading', weight: 500 },
  ], { anchor: 'middle' });
  const fy = H - M - 3 * u;
  c.text([k.brand, k.web ?? k.handle].filter(Boolean).join('  ·  '), { x: M, y: fy - 1.5 * u, w: W * 0.62 - M, size: 2.4 * u, role: 'label', name: 'Footer', color: fgc, maxLines: 2 });
  if (k.cta) K.pill(c, k.cta, { x: W - M, y: fy - 2.6 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action' });
}

/* 19. Swiss minimal: thin grid, oversized index number, small meta columns, quiet headline bottom-left. */
export function f4Swiss(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const cols = F.wide ? 6 : 4;
  for (let i = 1; i < cols; i++) c.rect(M + ((W - 2 * M) * i) / cols, 0, 0.12 * u, H, withAlpha(pal.ink, 0.12), 'Grid line');
  c.rect(0, H * 0.5, W, 0.12 * u, withAlpha(pal.ink, 0.12), 'Grid line');
  const num = c.text(k.labels?.num ?? '01', { x: M, y: M - 2 * u, w: W * 0.6, size: (F.wide ? 30 : F.tall ? 52 : 34) * u, role: 'num', name: 'Index number', color: pal.ink, maxLines: 1, face: K.hf(k) ?? K.FACES.inter });
  c.circle(W - M - 3 * u, M + 3 * u, 3 * u, pal.accent, 'Dot');
  if (F.tall) c.circle(W * 0.8, H * 0.6, W * 0.24, { t: 'none' }, 'Outline circle', { stroke: { c: pal.accent, w: 0.3 * u } });
  const meta = K.rows(k).slice(0, F.wide ? 3 : 2);
  const mw = (W - 2 * M) / cols;
  meta.forEach(([a, b], i) => {
    const x = M + mw * (cols - meta.length + i) + 1.5 * u;
    K.stack(c, x, mw - 3 * u, num.y + num.h + 2 * u, H * 0.5 - 2 * u, [{ s: a, size: 2.3 * u, role: 'label', color: pal.muted, lines: 1, name: 'Meta label' }, { s: b, size: 2.6 * u, color: pal.ink, lines: 4, name: 'Meta value' }], { gap: 0.8 * u, anchor: F.tall ? 'top' : 'bottom' });
  });
  const hb = K.stack(c, M, F.wide ? W * 0.62 : W - 2 * M, H * 0.5 + 4 * u, H - M - 8 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.2 * u * F.ts, role: 'head', color: pal.ink, lines: 4, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'bottom', gap: 1.6 * u });
  void hb;
  K.foot(c, k, H - M - 2.5 * u);
}

/* 20. Gilded: thin double frame with corner brackets, ornament divider, serif headline, script line, small caps details. */
export function f4Gilded(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.dark ? rad(0.5, 0.4, 0.8, pal.bg2, pal.bg) : lin(180, pal.bg, pal.bg2));
  const gold = pal.accent, i1 = 4 * u, i2 = 5.6 * u;
  c.rect(i1, i1, W - 2 * i1, H - 2 * i1, { t: 'none' }, 'Outer frame', { stroke: { c: gold, w: 0.35 * u } });
  c.rect(i2, i2, W - 2 * i2, H - 2 * i2, { t: 'none' }, 'Inner frame', { stroke: { c: withAlpha(gold, 0.6), w: 0.15 * u } });
  const cb = 9 * u;
  ([[i2, i2, 0], [W - i2 - cb, i2, 90], [W - i2 - cb, H - i2 - cb, 180], [i2, H - i2 - cb, 270]] as const).forEach(([x, y, r]) => c.path(x + 1 * u, y + 1 * u, cb, cb, P2.cornerBracket(cb, cb), gold, 'Corner ornament', { rot: r }));
  const orn = (y: number) => { const w = Math.min(W * 0.36, 40 * u); c.rect(W / 2 - w / 2, y, w, 0.2 * u, gold, 'Divider'); c.path(W / 2 - 1.6 * u, y - 1.5 * u, 3.2 * u, 3.2 * u, K.pp([[1.6 * u, 0], [3.2 * u, 1.6 * u], [1.6 * u, 3.2 * u], [0, 1.6 * u]]), gold, 'Diamond'); };
  const tb = { x: M + 5 * u, y: M + 6 * u, w: W - 2 * M - 10 * u, h: H - 2 * M - 12 * u };
  if (F.tall || F.port) { const fw = W * 0.56, fh = fw * 0.5, fy = F.tall ? H * 0.16 : H * 0.1; c.path(W / 2 - fw / 2, fy, fw, fh, K.decoFan(fw, fh, 11), withAlpha(gold, 0.55), 'Deco fan'); tb.y = fy + fh + 4 * u; tb.h = H - M - 8 * u - tb.y; }
  const res = K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: gold, lines: 2, name: 'Kicker', ls: 0.3 },
    { s: k.head, size: 9 * u * F.ts, role: 'head', color: pal.ink, lines: 4, name: 'Headline', face: K.hf(k) ?? K.FACES.bodoni },
    { s: k.quote ?? k.head2, size: 6 * u, role: 'script', color: gold, lines: 2, name: 'Script line', face: K.FACES.allura },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 2.5 * u, role: 'label', color: pal.ink, lines: 3, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: [2 * u, 1 * u, 3 * u, 4 * u] });
  orn(res.bottom + 3 * u > H - M - 6 * u ? res.top - 3 * u : res.bottom + 3.5 * u);
  if (k.brand) c.text(k.brand, { x: M, y: H - i2 - 6 * u, w: W - 2 * M, size: 2.3 * u, role: 'label', name: 'Brand', color: gold, align: 'center', maxLines: 1 });
}

/* 21. Retro sunset: sliced sun over hills, halftone sky, chunky retro headline, ticket-style details. */
export function f4Sunset(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const sb = F.wide ? { x: W * 0.5, y: 0, w: W * 0.5, h: H } : { x: 0, y: 0, w: W, h: H * (F.tall ? 0.46 : 0.5) };
  c.rect(sb.x, sb.y, sb.w, sb.h, lin(180, pal.bg2, pal.bg), 'Sky');
  c.path(sb.x, sb.y, sb.w, sb.h * 0.6, A.dotGrid(sb.w, sb.h * 0.6, 22, 12, 0.35 * u), withAlpha(pal.ink, 0.1), 'Halftone dots');
  const sw = sb.w * 0.84, sh = sb.h * 0.62;
  c.path(sb.x + (sb.w - sw) / 2, sb.y + sb.h - sh - sb.h * 0.14, sw, sh, K.sunsetSun(sw, sh, 6), lin(180, pal.accent2, pal.accent), 'Retro sun');
  const [h1, h2] = A.hills(sb.w, sb.h * 0.3);
  c.path(sb.x, sb.y + sb.h * 0.72, sb.w, sb.h * 0.3, h1, mix(pal.ink, pal.bg, 0.45), 'Hills back');
  c.path(sb.x, sb.y + sb.h * 0.74, sb.w, sb.h * 0.27, h2, pal.ink, 'Hills front');
  // three stripes under the art
  const stY = F.wide ? H - 7 * u : sb.y + sb.h;
  if (!F.wide) [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.3)].forEach((col, i) => c.rect(0, stY + i * 1.4 * u, W, 1.4 * u, col, 'Retro stripe'));
  const tb = F.wide ? { x: M, y: M, w: W * 0.44, h: H - 2 * M - 8 * u } : { x: M, y: stY + 7 * u, w: W - 2 * M, h: H - stY - M - 14 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 10 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) ?? K.FACES.shrikhand },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 1.8 * u });
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ★  ');
  if (det) { const [b] = K.pill(c, det, { x: F.wide ? M : W / 2, y: H - M - 7 * u, size: 2.5 * u, bg: pal.ink, color: pal.bg, anchor: F.wide ? 'left' : 'center', name: 'Details', maxW: F.wide ? W * 0.44 : W - 2 * M, radius: 0.8 * u }); void b; }
}

/* 22. Retro badge: rays behind a scalloped badge with stacked text, ribbon and two small details. */
export function f4Badge(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const bs = F.wide ? H * 0.78 : Math.min(W * 0.78, H * 0.56);
  const cx = F.wide ? W * 0.3 : W / 2, cy = F.wide ? H / 2 : M + bs / 2 + (F.tall ? 10 * u : 2 * u);
  c.path(0, 0, W, H, K.rays(W, H, 28, cx, cy), withAlpha(pal.accent2, 0.22), 'Sun rays');
  c.path(cx - bs / 2, cy - bs / 2, bs, bs, P2.burst ? P2.burst(bs, bs, 36, 0.93) : A.scallop(bs, bs), pal.accent, 'Badge', { shadow: K.soft(c, 0.2, 1, 2) });
  c.circle(cx, cy, bs * 0.4, { t: 'none' }, 'Badge ring', { stroke: { c: pal.onAccent, w: 0.4 * u, dash: [1.2 * u, 0.9 * u] } });
  K.stack(c, cx - bs * 0.32, bs * 0.64, cy - bs * 0.3, cy + bs * 0.3, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: bs * 0.15, role: 'head', color: pal.onAccent, lines: 3, name: 'Headline', face: K.hf(k) ?? K.FACES.ultra },
    { s: k.labels?.since, size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Since' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  const rw = bs * 0.92, rh = bs * 0.14, ry = cy + bs * 0.36;
  if (k.head2) {
    c.path(cx - rw / 2, ry, rw, rh, A.ribbon(rw, rh, 0.1), pal.ink, 'Ribbon');
    K.vc(c.text(k.head2, { x: cx - rw * 0.36, y: 0, w: rw * 0.72, size: rh * 0.42, role: 'label', name: 'Ribbon text', color: pal.bg, align: 'center', maxLines: 1 }), ry + rh / 2);
  }
  const tb = F.wide ? { x: W * 0.6, y: M, w: W * 0.4 - M, h: H - 2 * M } : { x: M, y: ry + rh + 4 * u, w: W - 2 * M, h: H - ry - rh - M - 4 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.sub, size: 3.4 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Subheading', weight: 700 },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 2.6 * u, color: pal.muted, lines: 2, name: 'Details' },
    { s: k.web ?? k.handle, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Web' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 1.4 * u });
}

/* 23. Kids sky: clouds, rainbow, confetti shapes, bubbly headline, detail pills. */
export function f4Kids(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.scatter(W, H, c.r, 34, 2.6 * u, { x: W * 0.15, y: H * 0.3, w: W * 0.7, h: H * 0.4 }), withAlpha(pal.accent, 0.35), 'Confetti shapes');
  const ab = F.wide ? { x: W * 0.55, y: H * 0.12, w: W * 0.42, h: H * 0.76 } : { x: W * 0.12, y: F.tall ? H * 0.06 : M * 0.6, w: W * 0.76, h: H * (F.tall ? 0.3 : 0.36) };
  illo(c, art(k, 'rainbow'), ab, { bg: 'none' });
  c.path(-6 * u, H - 16 * u, W + 12 * u, 22 * u, K.waveTop(W + 12 * u, 22 * u, 2.4 * u, 2.5), pal.accent, 'Bottom wave');
  const tb = F.wide ? { x: M, y: M, w: W * 0.5, h: H - 2 * M - 16 * u } : { x: M, y: ab.y + ab.h + 2 * u, w: W - 2 * M, h: H - ab.y - ab.h - 24 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 10 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) ?? K.FACES.chewy },
    { s: k.sub, size: 3.1 * u * F.ts, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 1.8 * u, extra: (kk) => {
    const d = [k.date, k.time, k.place].filter(Boolean) as string[];
    return d.length ? [K.chipRow(c, d, F.wide ? tb.x : tb.x + tb.w / 2, 2.5 * u * kk * F.ts, pal.surface, pal.ink, tb.w, F.wide ? 'left' : 'center')] : [];
  } });
  K.foot(c, k, H - 8.5 * u, { col: pal.onAccent, mark: pal.onAccent, center: true });
}

/* 24. Breathe: concentric soft rings, breathing steps around a calm centre text. items: "Inhale|4 sec" */
export function f4Breathe(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const cx = F.wide ? W * 0.33 : W / 2, cy = F.wide ? H / 2 : H * (F.tall ? 0.38 : 0.42);
  const R = F.wide ? H * 0.42 : Math.min(W * 0.42, H * (F.tall ? 0.3 : 0.37));
  [1, 0.8, 0.6].forEach((s, i) => c.circle(cx, cy, R * s, withAlpha(pal.accent, 0.1 + i * 0.08), 'Breath ring'));
  c.circle(cx, cy, R * 0.42, pal.surface, 'Centre disc', { shadow: K.soft(c, 0.08, 0.4, 3) });
  K.stack(c, cx - R * 0.36, R * 0.72, cy - R * 0.36, cy + R * 0.36, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: R * 0.15, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) },
  ], { align: 'center', anchor: 'middle', gap: 1 * u });
  const steps = K.rows(k).slice(0, 4);
  steps.forEach(([a, b], i) => {
    const ang = -Math.PI / 2 + (i / steps.length) * Math.PI * 2 + Math.PI / 4;
    const px = cx + Math.cos(ang) * R * 0.8, py = cy + Math.sin(ang) * R * 0.8;
    const bw = 18 * u, bh = 9 * u;
    c.rect(px - bw / 2, py - bh / 2, bw, bh, pal.accent, 'Step pill', { radius: bh / 2 });
    K.stack(c, px - bw / 2 + 1 * u, bw - 2 * u, py - bh / 2, py + bh / 2, [{ s: a, size: 2.5 * u, role: 'head', color: pal.onAccent, lines: 1, name: 'Step', weight: 700 }, { s: b, size: 2.2 * u, color: pal.onAccent, lines: 1, name: 'Step time' }], { align: 'center', anchor: 'middle', gap: 0 });
  });
  const tb = F.wide ? { x: W * 0.62, y: M, w: W * 0.38 - M, h: H - 2 * M - 6 * u } : { x: M, y: cy + R + 4 * u, w: W - 2 * M, h: H - cy - R - M - 9 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [{ s: k.sub, size: 3.2 * u * F.ts, color: pal.ink, lines: 5, name: 'Subheading' }, { s: k.note, size: 2.3 * u, color: pal.muted, lines: 2, name: 'Note', italic: true }], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 1.6 * u });
  K.foot(c, k, H - M - 2 * u, F.wide ? { x0: tb.x } : { center: true });
}

/* 25. Verse card: big quote marks, ornamental rule, quote in serif, attribution; optional icon art. */
export function f4Verse(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  c.path(0, H * 0.72, W, H * 0.28, K.waveTop(W, H * 0.28, 2 * u, 1.2), withAlpha(pal.accent, 0.08), 'Soft wave');
  if (k.labels?.art) illo(c, k.labels.art, F.wide ? { x: W * 0.68, y: H * 0.18, w: W * 0.28, h: H * 0.64 } : { x: W / 2 - 14 * u, y: M, w: 28 * u, h: 22 * u }, { bg: 'none' });
  const qs = 14 * u;
  const qx = F.wide ? M : W / 2 - qs / 2, qy = F.wide ? M : M + (k.labels?.art ? 24 * u : 4 * u);
  c.path(qx, qy, qs, qs * 0.8, A.quoteMarks(qs, qs * 0.8), pal.accent2, 'Quote marks');
  const tb = F.wide ? { x: M, y: qy + qs, w: W * 0.6, h: H - qy - qs - M - 6 * u } : { x: M + 2 * u, y: qy + qs * 0.9, w: W - 2 * M - 4 * u, h: H - qy - qs - M - 8 * u };
  const res = K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.quote, size: 6.4 * u * F.ts, role: 'head', color: pal.ink, lines: 7, name: 'Quote', face: K.hf(k) ?? K.FACES.cormorant },
    { s: k.author ? `— ${k.author}` : undefined, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Author' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 3 * u });
  void res;
  K.foot(c, k, H - M - 2 * u, F.wide ? { x1: W * 0.62 } : { center: true });
}
