/**
 * W4-F social layouts (posts, stories, pins, x/linkedin posts). Every layout adapts to square, 4:5, tall and 16:9.
 * Original compositions. u = 1 % of the short side.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import * as K from './w4f-kit.ts';
import { illo } from './w4f-art.ts';
import { withAlpha, mix } from '../color.ts';

const art = (k: Copy, d: string) => k.labels?.art ?? d;

/* 1. Hero card: illustration card + headline + icon list (clinics, schools, clubs). */
export function f4Card(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  if (!F.wide) c.circle(W - 6 * u, 8 * u, 34 * u, withAlpha(pal.deco, 0.7), 'Deco circle');
  else c.circle(4 * u, H - 4 * u, 30 * u, withAlpha(pal.deco, 0.6), 'Deco circle');
  const icons = k.icons ?? [];
  const list = (k.items ?? []).slice(0, F.tall ? 5 : 4).map((t, i) => ({ icon: icons[i] ?? 'lucide:check', text: t }));
  const footY = H - M - 3 * u;
  if (F.wide) {
    const ab = { x: W * 0.55, y: M, w: W * 0.45 - M, h: H - 2 * M };
    c.rect(ab.x, ab.y, ab.w, ab.h, pal.deco, 'Art card', { radius: 4 * u });
    illo(c, art(k, 'plus'), ab, { bg: 'none' });
    const hb = K.heads(c, k, { x: M, y: M, w: W * 0.47, h: H * 0.5 }, { head: 9 * u, kicker: 'pill' , cta: false });
    let y = hb.bottom + 3 * u;
    for (const r of list) { const t = c.text(r.text, { x: M + 6 * u, y, w: W * 0.42, size: 3.2 * u, name: 'List item', color: pal.ink, maxLines: 1 }); c.circle(M + 2.2 * u, y + t.h / 2, 2.2 * u, pal.accent, 'Bullet'); c.icon(r.icon, M + 0.9 * u, y + t.h / 2 - 1.3 * u, 2.6 * u, pal.onAccent, 'Bullet icon'); y += t.h + 1.6 * u; }
    K.foot(c, k, footY, { x1: W * 0.5 });
    return;
  }
  const ah = H * (F.tall ? 0.36 : F.port ? 0.4 : 0.38);
  const ab = { x: M, y: M, w: W - 2 * M, h: ah };
  c.rect(ab.x, ab.y, ab.w, ab.h, pal.deco, 'Art card', { radius: 4 * u });
  illo(c, art(k, 'plus'), { x: ab.x + ab.w * 0.42, y: ab.y, w: ab.w * 0.58, h: ab.h }, { bg: 'none' });
  if (k.kicker) K.pill(c, k.kicker, { x: ab.x + 4 * u, y: ab.y + 4 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'Kicker' });
  const y0 = ab.y + ab.h + 4 * u;
  if (F.tall) {
    const hb = K.heads(c, { ...k, kicker: undefined }, { x: M, y: y0, w: W - 2 * M, h: H * 0.24 }, { head: 9 * u, cta: false });
    const ly0 = hb.bottom + 5 * u, ly1 = footY - (k.cta ? 16 * u : 5 * u);
    const rh = Math.min((ly1 - ly0) / Math.max(list.length, 1), 10 * u);
    const card = c.rect(M, ly0 - 2 * u, W - 2 * M, rh * list.length + 3 * u, pal.surface, 'List card', { radius: 3 * u, shadow: K.soft(c, 0.08) });
    list.forEach((r, i) => {
      const cy = ly0 + rh * (i + 0.5);
      c.circle(M + 6.5 * u, cy, 3 * u, pal.accent, 'Bullet'); c.icon(r.icon, M + 4.7 * u, cy - 1.8 * u, 3.6 * u, pal.onAccent, 'Bullet icon');
      K.vc(c.text(r.text, { x: M + 12 * u, y: 0, w: W - 2 * M - 16 * u, size: 3.3 * u, name: 'List item', color: pal.ink, maxLines: 2 }), cy);
    });
    if (k.cta) K.pill(c, k.cta, { x: W / 2, y: card.y + card.h + 4 * u, size: 3.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' });
    K.foot(c, k, footY);
    return;
  }
  const lw = (W - 2 * M) * 0.55;
  K.heads(c, { ...k, kicker: undefined }, { x: M, y: y0, w: lw, h: footY - y0 - 5 * u }, { head: 7 * u, sub: 3 * u, cta: false, anchor: 'top' });
  const rx = M + lw + 4 * u, rw = W - M - rx;
  c.rect(rx, y0 - 1 * u, rw, footY - y0 - 4 * u, pal.surface, 'List card', { radius: 3 * u, shadow: K.soft(c, 0.08) });
  const rh = (footY - y0 - 8 * u) / Math.max(list.length, 1);
  list.forEach((r, i) => {
    const cy = y0 + 1.5 * u + rh * (i + 0.5);
    c.icon(r.icon, rx + 3 * u, cy - 1.8 * u, 3.6 * u, pal.accent, 'List icon');
    K.vc(c.text(r.text, { x: rx + 8.5 * u, y: 0, w: rw - 11 * u, size: 2.7 * u, name: 'List item', color: pal.ink, maxLines: 2 }), cy);
  });
  K.foot(c, k, footY);
}

/* 2. Numbered tips: colour header with headline + numbered rows (title|detail). */
export function f4Tips(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const tips = K.rows(k).slice(0, F.tall ? 6 : F.wide ? 4 : 5);
  const footY = H - M - 2.5 * u;
  const icon = k.icon;
  if (F.wide) {
    const hw = W * 0.4;
    c.rect(0, 0, hw, H, pal.accent, 'Header panel');
    c.path(0, H * 0.62, hw, H * 0.38, K.waveTop(hw, H * 0.38, 2 * u, 1.5), withAlpha(pal.onAccent, 0.1), 'Wave');
    if (icon) c.icon(icon, M, M, 10 * u, pal.onAccent, 'Header icon');
    K.heads(c, k, { x: M, y: M + (icon ? 14 * u : 0), w: hw - 2 * M, h: H - 2 * M - 22 * u }, { ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, head: 8 * u, anchor: 'top', cta: false });
    K.foot(c, k, footY, { col: pal.onAccent, mark: pal.onAccent, x1: hw - M, noRight: true });
    const x0 = hw + 5 * u, cw = (W - x0 - M - 4 * u) / 2, rh = (H - 2 * M) / 2;
    tips.forEach(([t, d], i) => {
      const x = x0 + (i % 2) * (cw + 4 * u), y = M + Math.floor(i / 2) * rh;
      const n = c.text(String(i + 1).padStart(2, '0'), { x, y, w: cw, size: 7 * u, role: 'num', name: 'Number', color: pal.accent, maxLines: 1 });
      K.stack(c, x, cw, n.y + n.h + 1 * u, y + rh - 3 * u, [{ s: t, size: 3.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Tip' }, { s: d, size: 2.6 * u, color: pal.muted, lines: 4, name: 'Tip detail' }], { gap: 1 * u });
    });
    return;
  }
  const hh = H * (F.tall ? 0.3 : 0.34);
  c.rect(0, 0, W, hh, pal.accent, 'Header band');
  c.path(0, hh - 1, W, 6 * u, K.waveTop(W, 6 * u, 2 * u, 2, Math.PI), pal.bg, 'Header wave', { flipY: true });
  if (icon) { c.circle(W - M - 8 * u, M + 8 * u, 10 * u, withAlpha(pal.onAccent, 0.16), 'Icon disc'); c.icon(icon, W - M - 14 * u, M + 2 * u, 12 * u, pal.onAccent, 'Header icon'); }
  K.heads(c, k, { x: M, y: M - 1 * u, w: W - 2 * M - (icon ? 22 * u : 0), h: hh - M - 5 * u }, { ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, head: 7.6 * u, sub: 3 * u, subLines: 2, anchor: 'middle', cta: false, gap: 1.6 });
  const y0 = hh + 5 * u, y1 = footY - (k.cta ? 10 * u : 4 * u);
  const rh = (y1 - y0) / Math.max(tips.length, 1);
  tips.forEach(([t, d], i) => {
    const y = y0 + i * rh;
    const r = Math.min(rh * 0.36, 5 * u);
    c.circle(M + r, y + rh / 2, r, i % 2 ? pal.deco : withAlpha(pal.accent, 0.14), 'Number disc');
    K.vc(c.text(String(i + 1), { x: M, y: 0, w: 2 * r, size: r * 1.05, role: 'num', name: 'Number', color: pal.accent, align: 'center', maxLines: 1 }), y + rh / 2);
    K.stack(c, M + 2 * r + 4 * u, W - 3 * M - 2 * r, y, y + rh, [{ s: t, size: 3.6 * u * F.ts, role: 'head', color: pal.ink, lines: 1, name: 'Tip' }, { s: d, size: 2.6 * u * F.ts, color: pal.muted, lines: 2, name: 'Tip detail' }], { gap: 0.6 * u, anchor: 'middle' });
    if (i < tips.length - 1) c.rect(M + 2 * r + 4 * u, y + rh - 0.1 * u, W - 2 * M - 2 * r - 4 * u, 0.2 * u, pal.deco, 'Divider');
  });
  if (k.cta) K.pill(c, k.cta, { x: M, y: footY - 9 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' });
  K.foot(c, k, footY, { noRight: !!k.cta && !F.tall ? false : false });
}

/* 3. Notebook page: ruled paper card with binder rings, handwritten title, checklist and sticky note. */
export function f4Notebook(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg2);
  c.path(0, 0, W, H, K.grid(W, H, 6 * u, 0.12 * u), withAlpha(pal.ink, 0.06), 'Desk grid');
  const px = M, py = M + 3 * u, pw = F.wide ? W * 0.6 : W - 2 * M, ph = H - py - M - 6 * u;
  c.rect(px, py, pw, ph, '#fffdf6', 'Paper', { radius: 1.5 * u, shadow: K.soft(c, 0.16, 1, 3) });
  const lineGap = 6 * u * (F.tall ? 1.1 : 1);
  c.path(px, py + 18 * u, pw, ph - 20 * u, K.ruled(pw, ph - 20 * u, lineGap, 0.15 * u), '#bcd3ea', 'Ruled lines');
  c.rect(px + 9 * u, py, 0.3 * u, ph, '#e7a1a1', 'Margin line');
  const rings = Math.max(5, Math.round(pw / (9 * u)));
  for (let i = 0; i < rings; i++) { const x = px + 5 * u + (i * (pw - 10 * u)) / (rings - 1); c.circle(x, py + 2.5 * u, 1.3 * u, pal.bg2, 'Punch hole'); c.rect(x - 0.6 * u, py - 3.5 * u, 1.2 * u, 6.5 * u, '#9aa0a6', 'Ring', { radius: 0.6 * u }); }
  const ink = '#1f2a44';
  const tx = px + 12 * u, tw = pw - 16 * u;
  const hb = K.stack(c, tx, tw, py + 7 * u, py + 26 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: K.contrast(pal.accent, '#fffdf6') >= 3.2 ? pal.accent : '#9a3412', lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.5 * u * F.ts, role: 'head', color: ink, lines: 2, name: 'Headline', face: K.hf(k) ?? K.FACES.marker },
  ], { gap: 1 * u });
  const items = (k.items ?? []).slice(0, F.tall ? 8 : 6);
  let y = hb.bottom + 3 * u;
  const step = Math.max(lineGap, Math.min(lineGap * 2, (py + ph - (F.wide ? 6 : 34) * u - y) / Math.max(items.length, 1)));
  const done = Number(k.labels?.done ?? 2);
  for (const [i, it] of items.entries()) {
    const t = c.text(it, { x: tx + 6 * u, y, w: tw - 6 * u, size: 3.6 * u * F.ts, name: 'Checklist item', color: ink, maxLines: 2, face: K.FACES.kalam });
    const bs = 3.4 * u;
    c.rect(tx, y + t.h / 2 - bs / 2, bs, bs, '#ffffff', 'Checkbox', { radius: 0.6 * u, stroke: { c: ink, w: 0.3 * u } });
    if (i < done) c.path(tx - 0.4 * u, y + t.h / 2 - bs * 0.7, bs * 1.3, bs * 1.2, K.thick([[bs * 0.15, bs * 0.65], [bs * 0.5, bs * 1.0], [bs * 1.25, bs * 0.1]], 0.7 * u), pal.accent, 'Tick');
    y += Math.max(t.h + 1.2 * u, step);
    if (y > py + ph - 8 * u) break;
  }
  // sticky note
  const sw = F.wide ? W - px - pw - 2 * M + 2 * u : W * 0.36, sh = sw * 0.92;
  const sx = F.wide ? px + pw + 3 * u : W - M - sw + 2 * u, sy = F.wide ? py + 8 * u : H - M - sh;
  if (k.sub || k.note) {
    c.rect(sx, sy, sw, sh, pal.accent2, 'Sticky note', { shadow: K.soft(c, 0.18, 0.8, 2) });
    c.rect(sx + sw * 0.3, sy - 1.5 * u, sw * 0.4, 3.5 * u, withAlpha('#ffffff', 0.55), 'Tape');
    K.stack(c, sx + 3 * u, sw - 6 * u, sy + 4 * u, sy + sh - 3 * u, [{ s: k.sub ?? k.note, size: 3.4 * u, color: K.on(pal.accent2), lines: 6, name: 'Note', face: K.FACES.kalam }], { anchor: 'middle' });
  }
  if (F.wide) K.foot(c, k, H - M - 2 * u, { x0: px + pw + 3 * u });
  else K.foot(c, k, H - M + 0.5 * u, { x1: sx - 4 * u, size: 2.3 * u, noRight: true });
}

/* 4. Weekly schedule: day rows with coloured session blocks (items: "Day|session|session|..."). */
export function f4Schedule(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const rs = K.rows(k).slice(0, 6);
  const cols = [pal.accent, pal.accent2, pal.surface, mix(pal.accent, pal.ink, 0.35)];
  c.path(W - 30 * u, -6 * u, 36 * u, 36 * u, A.dotGrid(36 * u, 36 * u, 7, 7, 0.7 * u), withAlpha(pal.accent, 0.35), 'Dots');
  const headW = F.wide ? W * 0.32 : W - 2 * M;
  const hb = K.heads(c, k, { x: M, y: M, w: headW - (F.wide ? 4 * u : 14 * u), h: F.wide ? H - 2 * M - 10 * u : H * (F.tall ? 0.24 : 0.26) }, { head: 7.4 * u, sub: 2.9 * u, cta: false, anchor: F.wide ? 'middle' : 'top', subLines: 2, gap: 1.6 });
  const x0 = F.wide ? W * 0.36 : M, x1 = W - M;
  const y0 = F.wide ? M : hb.bottom + 4 * u, y1 = H - M - 7 * u;
  const rh = Math.min((y1 - y0) / Math.max(rs.length, 1), 16 * u * F.ts);
  const spare = y1 - y0 - rh * rs.length;
  if (spare > 26 * u) illo(c, art(k, 'icon:lucide:calendar-days'), { x: x0, y: y0 + rh * rs.length + 2 * u, w: x1 - x0, h: spare - 4 * u }, { bg: 'blob' });
  const dayW = 17 * u;
  rs.forEach(([day, ...ss], i) => {
    const y = y0 + i * rh, bh = rh - 1.6 * u;
    c.rect(x0, y, dayW, bh, pal.ink, 'Day tile', { radius: 1.6 * u });
    K.vc(c.text(day ?? '', { x: x0 + 0.8 * u, y: 0, w: dayW - 1.6 * u, size: 2.4 * u, role: 'label', name: 'Day', color: pal.bg, align: 'center', maxLines: 1 }), y + bh / 2);
    const list = ss.filter((x) => x && x !== '-');
    const gw = (x1 - x0 - dayW - 1.6 * u) / Math.max(list.length, 1);
    list.forEach((s, j) => {
      const bx = x0 + dayW + 1.6 * u + j * gw, col = cols[(i + j) % cols.length]!;
      c.rect(bx, y, gw - 1.6 * u, bh, col, 'Session block', { radius: 1.6 * u, ...(col === pal.surface ? { stroke: { c: pal.deco, w: 0.3 * u } } : {}) });
      const [a, b] = s.split('~').map((x) => x.trim());
      K.stack(c, bx + 2 * u, gw - 5.6 * u, y, y + bh, [{ s: a, size: 2.7 * u, role: 'head', color: K.on(col), lines: 1, name: 'Session', weight: 700 }, { s: b, size: 2.3 * u, color: K.on(col), lines: 1, name: 'Session time' }], { anchor: 'middle', gap: 0.2 * u });
    });
  });
  const det = K.details(k, F.wide ? 2 : 2);
  const fy = H - M - 3 * u;
  if (det.length) {
    const dw = (W - 2 * M) / det.length;
    det.forEach((d, i) => { c.icon(d.icon, M + i * dw, fy - 0.3 * u, 3 * u, pal.accent, 'Detail icon'); c.text(d.text, { x: M + i * dw + 4 * u, y: fy, w: dw - 5 * u, size: 2.4 * u, name: 'Detail', color: pal.muted, maxLines: 1 }); });
  } else K.foot(c, k, fy);
}

/* 5. Festival lineup: date line, big event name over sunrays, artist names flowing in two sizes, venue + tickets. */
export function f4Lineup(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(lin(165, pal.bg, pal.bg2));
  const sunH = F.wide ? H * 0.9 : H * 0.42;
  c.path(0, 0, W, sunH, K.rays(W, sunH, 22, F.wide ? W * 0.25 : W / 2, sunH), withAlpha(pal.deco, 0.5), 'Sun rays');
  c.circle(F.wide ? W * 0.25 : W / 2, sunH, F.wide ? H * 0.3 : W * 0.28, pal.deco, 'Sun');
  const face = K.hf(k);
  const tb = F.wide ? { x: M, y: M, w: W * 0.46, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: sunH - M };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.date, size: 2.8 * u, role: 'label', color: pal.ink, lines: 1, name: 'Dates' },
    { s: k.head, size: 13 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Festival name', face, upper: true },
    { s: k.sub, size: 3 * u, color: pal.ink, lines: 2, name: 'Subheading' },
  ], { align: F.wide ? 'left' : 'center', anchor: F.wide ? 'middle' : 'bottom', gap: 1.6 * u });
  const names = k.items ?? [];
  const lx = F.wide ? W * 0.52 : M, lw = F.wide ? W * 0.48 - M : W - 2 * M;
  const ly0 = F.wide ? M : sunH + 4 * u, ly1 = H - M - 13 * u;
  const big = names.slice(0, 2), small = names.slice(2);
  K.stack(c, lx, lw, ly0, ly1, [
    ...big.map((n, i) => ({ s: n, size: 7 * u * F.ts, role: 'head' as const, color: i ? pal.accent : pal.ink, lines: 1, name: 'Headliner', face, upper: true })),
    { s: small.join('  •  '), size: 3.6 * u * F.ts, role: 'head' as const, color: pal.ink, lines: 5, name: 'Artists', weight: 600 },
    { s: k.note, size: 2.5 * u, color: pal.muted, lines: 2, name: 'Note' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 2 * u });
  const fy = H - M - 8 * u;
  c.rect(F.wide ? lx : M, fy - 1.5 * u, F.wide ? lw : W - 2 * M, 0.25 * u, withAlpha(pal.ink, 0.3), 'Rule');
  c.text(k.place ?? k.brand ?? '', { x: F.wide ? lx : M, y: fy + 1.2 * u, w: (F.wide ? lw : W - 2 * M) * 0.6, size: 2.6 * u, role: 'label', name: 'Venue', color: pal.ink, maxLines: 2 });
  if (k.cta) K.pill(c, k.cta, { x: W - M, y: fy + 0.4 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Tickets' });
}

/* 6. Record night: vinyl sliding out of a sleeve, stacked headline, DJ list, time stamp. */
export function f4Record(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  c.path(0, 0, W, H, A.stripes(W, H, 18, 0.5), withAlpha(pal.ink, 0.03), 'Stripes');
  const ab = F.wide ? { x: W * 0.5, y: 0, w: W * 0.5, h: H } : { x: 0, y: F.tall ? 6 * u : 0, w: W, h: H * (F.tall ? 0.44 : 0.5) };
  illo(c, art(k, 'vinyl'), ab, { bg: 'none' });
  const tb = F.wide ? { x: M, y: M, w: W * 0.46, h: H - 2 * M - 8 * u } : { x: M, y: ab.y + ab.h + 2 * u, w: W - 2 * M, h: H - ab.y - ab.h - M - 12 * u };
  const djs = (k.items ?? []).join('  /  ');
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 11 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k), upper: true },
    { s: djs ? `With ${djs}` : k.sub, size: 3.2 * u, color: pal.muted, lines: 3, name: 'Line-up', weight: 600 },
  ], { anchor: F.wide ? 'middle' : 'top', gap: 1.8 * u });
  const fy = H - M - 6 * u;
  const tag = [k.date, k.time].filter(Boolean).join('  ·  ');
  if (tag) K.pill(c, tag, { x: M, y: fy - 1 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Date tag' });
  if (k.place) c.text(k.place, { x: W * 0.5, y: fy, w: (F.wide ? W * 0.46 : W / 2) - M, size: 2.5 * u, name: 'Venue', color: pal.ink, align: 'right', maxLines: 2 });
}

/* 7. Neon club night: dark field, glowing outlined frame, glow headline, equaliser skyline. */
export function f4Neon(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(lin(180, pal.bg, mix(pal.bg, '#000000', 0.35)));
  c.circle(W * 0.2, H * 0.2, W * 0.5, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.25), withAlpha(pal.accent, 0)), 'Glow');
  c.circle(W * 0.85, H * 0.75, W * 0.45, rad(0.5, 0.5, 0.5, withAlpha(pal.accent2, 0.22), withAlpha(pal.accent2, 0)), 'Glow');
  const fi = 4 * u;
  c.rect(fi, fi, W - 2 * fi, H - 2 * fi, { t: 'none' }, 'Neon frame', { radius: 3 * u, stroke: { c: pal.accent, w: 0.5 * u }, shadow: { c: pal.accent, x: 0, y: 0, blur: 2.5 * u } });
  const eqH = F.wide ? H * 0.34 : H * 0.22;
  c.path(fi + 3 * u, H - fi - eqH - 2 * u, W - 2 * fi - 6 * u, eqH, K.eq(W - 2 * fi - 6 * u, eqH, F.wide ? 28 : 18, c.r, 0.5), lin(90, withAlpha(pal.accent, 0.55), withAlpha(pal.accent2, 0.55)), 'Equaliser skyline');
  const face = K.hf(k) ?? K.FACES.monoton;
  const hb = K.stack(c, M + 2 * u, W - 2 * M - 4 * u, M + 2 * u, H - fi - eqH - 6 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent2, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 2, name: 'Subheading' },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, role: 'head', color: pal.ink, lines: 2, name: 'Date', weight: 700 },
    { s: k.place, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Venue' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u });
  for (const o of c.objs) if (o.type === 'text' && o.name === 'Headline') (o as any).glow = { c: pal.accent, blur: 2.2 * u };
  void hb;
  if (k.cta) K.pill(c, k.cta, { x: W / 2, y: H - fi - 9 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' });
}

/* 8. Tournament bracket: 8 (or 4) slots -> semis -> final -> trophy. items: team names. */
export function f4Bracket(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.grid(W, H, 5 * u, 0.1 * u), withAlpha(pal.accent, 0.08), 'Grid');
  const teams = (k.items ?? []).slice(0, 8);
  const n = teams.length >= 8 ? 8 : 4;
  const tb = F.wide ? { x: M, y: M, w: W * 0.34, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.26 : 0.3) };
  K.heads(c, k, tb, { head: 8 * u, sub: 2.8 * u, kicker: 'pill', cta: false, anchor: F.wide ? 'middle' : 'top', subLines: 2, gap: 1.6, align: F.wide ? 'left' : 'center' });
  const bx = F.wide ? W * 0.4 : M, bw = F.wide ? W * 0.6 - M : W - 2 * M;
  const by = F.wide ? M : tb.y + tb.h + 3 * u, bh = (F.wide ? H - 2 * M : H - by - M - 9 * u);
  const colW = bw / (n === 8 ? 4.3 : 3.3), slotH = Math.min(bh / (n * 1.25), 9 * u);
  const line = (x: number, y: number, w: number, h: number) => c.rect(x, y, w, h, withAlpha(pal.ink, 0.5), 'Bracket line');
  let ys = Array.from({ length: n }, (_, i) => by + (bh / n) * (i + 0.5));
  let round = 0;
  while (ys.length >= 1) {
    const x = bx + round * colW * 1.1;
    const isFinal = ys.length === 1;
    ys.forEach((y, i) => {
      if (isFinal) return;
      const fill = round === 0 ? pal.surface : withAlpha(pal.accent, round === 1 ? 0.18 : 0.3);
      c.rect(x, y - slotH / 2, colW, slotH, fill, 'Bracket slot', { radius: 1 * u, stroke: { c: withAlpha(pal.ink, 0.25), w: 0.15 * u } });
      const label = round === 0 ? teams[i] ?? `Team ${i + 1}` : '';
      if (label) K.vc(c.text(label, { x: x + 1.6 * u, y: 0, w: colW - 3.2 * u, size: Math.min(2.6 * u, slotH * 0.42), name: 'Team', color: pal.ink, maxLines: 1, weight: 600 }), y);
    });
    if (isFinal) break;
    const next: number[] = [];
    for (let i = 0; i < ys.length; i += 2) {
      const a = ys[i]!, b = ys[i + 1]!, m = (a + b) / 2, lx = x + colW;
      line(lx, a - 0.1 * u, colW * 0.05, 0.25 * u); line(lx, b - 0.1 * u, colW * 0.05, 0.25 * u);
      line(lx + colW * 0.05, a, 0.25 * u, b - a); line(lx + colW * 0.05, m - 0.1 * u, colW * 0.05, 0.25 * u);
      next.push(m);
    }
    ys = next; round++;
  }
  const fx2 = bx + round * colW * 1.1, fy = ys[0]!;
  const ts = Math.min(colW * 0.9, bh * 0.4, W - M - fx2);
  c.circle(fx2 + ts / 2, fy, ts / 2, pal.accent, 'Trophy disc');
  c.icon('lucide:trophy', fx2 + ts * 0.2, fy - ts * 0.3, ts * 0.6, pal.onAccent, 'Trophy');
  const det = [k.date, k.note].filter(Boolean).join('  ·  ');
  if (det && !F.wide) c.text(det, { x: M, y: H - M - 4 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Details', color: pal.muted, align: 'center', maxLines: 1 });
  else if (det) c.text(det, { x: M, y: H - M - 4 * u, w: W * 0.34, size: 2.4 * u, role: 'label', name: 'Details', color: pal.muted, maxLines: 2 });
}

/* 9. Stream schedule: LIVE badge, controller art, day/time/show rows, pixel trims. */
export function f4Stream(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(lin(150, pal.bg, pal.bg2));
  const cell = 1.4 * u;
  const trim = (y: number) => { let d = ''; for (let x = 0; x < W; x += cell * 2) d += K.rect(x, ((x / (cell * 2)) % 3 === 0 ? cell : 0), cell, cell); return c.path(0, y, W, cell * 2, d, withAlpha(pal.accent, 0.6), 'Pixel trim'); };
  trim(2 * u); trim(H - 2 * u - cell * 2);
  const rs = K.rows(k).slice(0, F.tall ? 6 : 5);
  const ab = F.wide ? { x: W * 0.04, y: H * 0.18, w: W * 0.38, h: H * 0.64 } : F.tall ? { x: M, y: H * 0.66, w: W - 2 * M, h: H * 0.2 } : { x: W * 0.52, y: M + 2 * u, w: W * 0.44, h: H * 0.3 };
  illo(c, art(k, 'gamepad'), ab, { bg: 'none' });
  const tx = F.wide ? W * 0.46 : M, tw = F.wide ? W * 0.54 - M : (F.tall ? W - 2 * M : W * 0.5);
  const live = K.pill(c, k.kicker ?? 'LIVE', { x: tx, y: M + 3 * u, size: 2.8 * u, bg: '#e11d48', color: '#ffffff', name: 'Live badge' });
  c.circle(live[0].x - 2.2 * u, live[0].y + live[0].h / 2, 1 * u, '#e11d48', 'Live dot');
  live[0].x += 0; // keep
  const hb = K.stack(c, tx, tw, M + 3 * u + live[0].h + 2 * u, F.wide ? H * 0.5 : (F.tall ? M + 3 * u + H * 0.28 : M + H * 0.33), [
    { s: k.head, size: 8.5 * u * F.ts, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) ?? K.FACES.russo },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { gap: 1.4 * u });
  const y0 = (F.wide || F.tall ? hb.bottom : Math.max(hb.bottom, ab.y + ab.h)) + 4 * u, y1 = F.tall ? ab.y - 3 * u : H - M - 9 * u;
  const rx = tx, rw = F.wide ? tw : W - 2 * M;
  const rh = Math.min((y1 - y0) / Math.max(rs.length, 1), (F.tall ? 13 : 11) * u);
  rs.forEach(([d, t, g], i) => {
    const y = y0 + i * rh;
    c.rect(rx, y, rw, rh - 1.4 * u, withAlpha(pal.surface, 0.9), 'Schedule row', { radius: 1.2 * u });
    c.rect(rx, y, 1.2 * u, rh - 1.4 * u, i % 2 ? pal.accent2 : pal.accent, 'Row accent', { radius: 0.6 * u });
    const cy = y + (rh - 1.4 * u) / 2;
    K.vc(c.text(d ?? '', { x: rx + 3 * u, y: 0, w: rw * 0.18, size: 2.6 * u, role: 'label', name: 'Day', color: pal.accent, maxLines: 1 }), cy);
    K.vc(c.text(t ?? '', { x: rx + 3 * u + rw * 0.19, y: 0, w: rw * 0.24, size: 2.6 * u, role: 'num', name: 'Time', color: pal.ink, maxLines: 1 }), cy);
    K.vc(c.text(g ?? '', { x: rx + 3 * u + rw * 0.44, y: 0, w: rw * 0.56 - 5 * u, size: 2.7 * u, role: 'head', name: 'Show', color: pal.ink, maxLines: 1, weight: 600 }), cy);
  });
  K.foot(c, k, H - M - 4.5 * u, { x0: rx, x1: rx + rw, icon: 'lucide:radio' });
}

/* 10. Match day: two crests, VS, team names, kickoff details over a pitch. labels: home, away. */
export function f4Match(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const pitchY = F.wide ? 0 : H * 0.36;
  c.rect(0, pitchY, W, H - pitchY, pal.bg2, 'Pitch');
  c.path(0, pitchY, W, H - pitchY, A.stripes(W, H - pitchY, 8, 0.5), withAlpha('#ffffff', 0.04), 'Pitch stripes');
  const pc = F.wide ? H / 2 : pitchY + (H - pitchY) * 0.42;
  c.circle(W / 2, pc, Math.min(W, H) * 0.2, { t: 'none' }, 'Centre circle', { stroke: { c: withAlpha('#ffffff', 0.18), w: 0.4 * u } });
  c.rect(W / 2 - 0.2 * u, pitchY, 0.4 * u, H - pitchY, withAlpha('#ffffff', 0.18), 'Halfway line');
  const tb = F.wide ? { x: M, y: M, w: W - 2 * M, h: H * 0.24 } : { x: M, y: M, w: W - 2 * M, h: pitchY - M - 2 * u };
  K.stack(c, tb.x, tb.w, tb.y, tb.y + tb.h, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u * F.ts, role: 'head', color: pal.ink, lines: 2, name: 'Headline', face: K.hf(k), upper: true },
  ], { align: 'center', anchor: F.wide ? 'top' : 'bottom', gap: 1 * u });
  const cs = Math.min(W * 0.26, (H - pitchY) * 0.34);
  const cy = F.wide ? H * 0.52 : pc;
  const sides: [number, string, string, string][] = [[W * 0.24, k.labels?.home ?? 'Home', pal.accent, pal.accent2], [W * 0.76, k.labels?.away ?? 'Away', pal.accent2, pal.accent]];
  for (const [x, name, a, b] of sides) {
    const [sh, inn] = K.crest(cs * 0.8, cs);
    c.path(x - cs * 0.4, cy - cs / 2, cs * 0.8, cs, sh, a, 'Crest', { shadow: K.soft(c, 0.25, 0.8, 2) });
    c.path(x - cs * 0.4, cy - cs / 2, cs * 0.8, cs, inn, b, 'Crest inner');
    const ini = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3);
    K.vc(c.text(ini, { x: x - cs * 0.3, y: 0, w: cs * 0.6, size: cs * 0.24, role: 'head', name: 'Crest initials', color: K.on(b), align: 'center', maxLines: 1 }), cy - cs * 0.04);
    c.text(name, { x: x - W * 0.2, y: cy + cs / 2 + 2 * u, w: W * 0.4, size: 3.4 * u, role: 'head', name: 'Team name', color: K.on(pal.bg2), align: 'center', maxLines: 2 });
  }
  K.vc(c.text('VS', { x: W / 2 - 10 * u, y: 0, w: 20 * u, size: 8 * u, role: 'head', name: 'Versus', color: pal.accent, align: 'center', maxLines: 1, face: K.FACES.anton }), cy);
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ·  ');
  if (det) {
    const fb = c.text(det, { x: M + 3 * u, y: H - M - 6 * u, w: W - 2 * M - 6 * u, size: 2.8 * u, role: 'label', name: 'Kick-off details', color: pal.ink, align: 'center', maxLines: 2 });
    fb.y = H - M - fb.h;
    const r = c.rect(M, fb.y - 2 * u, W - 2 * M, fb.h + 4 * u, pal.bg, 'Details band', { radius: 2 * u });
    c.drop(r); c.objs.splice(c.objs.indexOf(fb), 0, r);
  }
}

/* 11. Fundraiser progress: big raised amount, progress bar with goal, what-your-gift-does rows. labels: raised, goal, pct */
export function f4Goal(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.bg);
  const pct = Math.max(0.05, Math.min(1, Number(k.labels?.pct ?? 60) / 100));
  const ab = F.wide ? { x: W * 0.62, y: M, w: W * 0.38 - M, h: H - 2 * M } : { x: W * 0.58, y: M, w: W * 0.42 - M, h: H * (F.tall ? 0.22 : 0.3) };
  illo(c, art(k, 'hands'), ab, { bg: 'blob' });
  const tw = F.wide ? W * 0.56 : W * 0.54;
  const hb = K.heads(c, k, { x: M, y: M, w: tw, h: F.wide ? H * 0.42 : ab.h + 2 * u }, { head: 7 * u, sub: 2.8 * u, cta: false, anchor: 'top', subLines: 3, gap: 1.4 });
  const by = Math.max(hb.bottom, F.wide ? 0 : ab.y + ab.h) + 4 * u;
  const bw = F.wide ? W * 0.56 : W - 2 * M;
  const raised = c.text(k.labels?.raised ?? k.price ?? '', { x: M, y: by, w: bw * 0.6, size: 9 * u, role: 'num', name: 'Raised amount', color: pal.accent, maxLines: 1 });
  c.text(k.labels?.goal ? `raised of ${k.labels.goal} goal` : 'raised so far', { x: M + bw * 0.55, y: by + raised.h - 4 * u, w: bw * 0.45, size: 2.6 * u, name: 'Goal', color: pal.muted, align: 'right', maxLines: 1 });
  const barY = by + raised.h + 2 * u, barH = 4 * u;
  c.rect(M, barY, bw, barH, pal.deco, 'Progress track', { radius: barH / 2 });
  c.rect(M, barY, bw * pct, barH, lin(90, pal.accent, mix(pal.accent, pal.accent2, 0.5)), 'Progress fill', { radius: barH / 2 });
  const pl = c.text(`${Math.round(pct * 100)}%`, { x: M + bw * pct - 12 * u, y: barY + barH + 1 * u, w: 12 * u, size: 2.6 * u, role: 'num', name: 'Percent', color: pal.ink, align: 'right', maxLines: 1 });
  const gs = K.rows(k).slice(0, F.tall ? 4 : 3);
  const gy0 = pl.y + pl.h + 4 * u, gy1 = H - M - (k.cta ? 13 * u : 6 * u);
  const gw = (bw - (gs.length - 1) * 2.5 * u) / Math.max(gs.length, 1);
  if (F.tall) {
    const rh = (gy1 - gy0) / Math.max(gs.length, 1);
    gs.forEach(([a, d], i) => { const y = gy0 + i * rh; c.rect(M, y, bw, rh - 2 * u, pal.surface, 'Gift card', { radius: 2 * u }); c.text(a ?? '', { x: M + 3 * u, y: y + (rh - 2 * u) / 2 - 3.5 * u, w: 22 * u, size: 6 * u, role: 'num', name: 'Gift amount', color: pal.accent, maxLines: 1 }); K.stack(c, M + 27 * u, bw - 30 * u, y, y + rh - 2 * u, [{ s: d, size: 3 * u, color: pal.ink, lines: 3, name: 'Gift impact' }], { anchor: 'middle' }); });
  } else gs.forEach(([a, d], i) => {
    const x = M + i * (gw + 2.5 * u);
    c.rect(x, gy0, gw, gy1 - gy0, pal.surface, 'Gift card', { radius: 2 * u });
    K.stack(c, x + 2 * u, gw - 4 * u, gy0 + 1 * u, gy1 - 1 * u, [{ s: a, size: 5.5 * u, role: 'num', color: pal.accent, lines: 1, name: 'Gift amount' }, { s: d, size: 2.5 * u, color: pal.ink, lines: 4, name: 'Gift impact' }], { anchor: 'middle', gap: 0.8 * u });
  });
  if (k.cta) {
    const [bx] = K.pill(c, k.cta, { x: M, y: H - M - 10 * u, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action', maxW: W * 0.5 });
    const right = [k.brand, k.web ?? k.handle].filter(Boolean).join('\n');
    if (right) K.vc(c.text(right, { x: bx.x + bx.w + 3 * u, y: 0, w: W - M - bx.x - bx.w - 3 * u, size: 2.4 * u, name: 'Organiser', color: pal.muted, align: 'right', maxLines: 3 }), bx.y + bx.h / 2);
  } else K.foot(c, k, H - M - 2.6 * u);
}

/* 12. Volunteer call: huge stacked headline, role chips, art, date/place and sign-up. */
export function f4Volunteer(c: Ctx, k: Copy) {
  const F = K.fx(c), { W, H, u, M } = F, pal = c.pal;
  c.bg(pal.accent);
  const fg = pal.onAccent;
  c.path(0, 0, W, H, K.scatter(W, H, c.r, 26, 3 * u), withAlpha(fg, 0.12), 'Confetti shapes');
  const ab = F.wide ? { x: W * 0.6, y: H * 0.1, w: W * 0.36, h: H * 0.8 } : { x: W * 0.5, y: F.tall ? H * 0.52 : H * 0.5, w: W * 0.46, h: F.tall ? H * 0.24 : H * 0.34 };
  illo(c, art(k, 'hands'), ab, { bg: 'disc', bgCol: withAlpha(fg, 0.15), main: fg, second: pal.accent2 });
  const tw = F.wide ? W * 0.56 : W - 2 * M;
  const hb = K.stack(c, M, tw, M, F.wide ? H * 0.62 : ab.y - 2 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: fg, lines: 1, name: 'Kicker' },
    { s: k.head, size: 13 * u * F.ts, role: 'head', color: fg, lines: 3, name: 'Headline', face: K.hf(k), upper: true },
    { s: k.sub, size: 3 * u, color: fg, lines: 3, name: 'Subheading' },
  ], { gap: 1.6 * u, anchor: F.wide ? 'top' : 'bottom' });
  const roles = (k.items ?? []).slice(0, 6);
  const cw = F.wide ? tw : (F.tall ? W - 2 * M : W * 0.46);
  const chips = K.chipRow(c, roles, M, 2.5 * u * F.ts, pal.surface, pal.ink, cw, 'left');
  const cy0 = Math.min(...chips.map((o) => o.y));
  for (const o of chips) o.y = Math.round((o.y - cy0 + hb.bottom + 3 * u) * 100) / 100;
  const limit = H - M - 6 * u - K.details(k, 2).length * 5 * u;
  for (const o of chips) if (o.y + o.h > limit) c.drop(o);
  const det = K.details(k, 2);
  const fy = H - M - 3 * u - det.length * 4.5 * u;
  K.iconRows(c, det, M, fy, F.wide ? W * 0.55 : W * 0.46, 2.6 * u, fg, fg, 1.2);
  if (k.cta) K.pill(c, k.cta, { x: W - M, y: H - M - 6 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Call to action' });
}
