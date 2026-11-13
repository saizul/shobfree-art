/** W6-B stories (9:16), professional tier: announcement, KPI chart, webinar, poll, steps timeline, review, agenda, spec sheet. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, rf, T, chip, frame, hf, F, mix, withAlpha, tone, fin, ink, spark, area, rule, linkSticker, starsRow, btn, ringD, rr, circ } from './w6b-kit.ts';

const sans = (w = 800) => F('plus-jakarta-sans', w, { lineH: 1.04, ls: -0.02 });

/** Corporate announcement: logo tile + brand, label chip, strong headline, rule, icon fact rows, wide button, geometric corner. */
export function s6Announce(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 9);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(c.path(W - 60 * u, H - 60 * u, 120 * u, 120 * u, ringD(120 * u, 18 * u), pal.deco, 'Corner ring'), E('fade', 0, 900));
  an(c.circle(W - 2 * u, H - 2 * u, 26 * u, withAlpha(pal.accent, 0.9), 'Corner disc'), E('pop', 200));
  an(c.rect(0, g.safeT, 1.4 * u, 40 * u, pal.accent, 'Edge bar'), E('wipe', 100));
  const L = 9 * u, ly = g.safeT + 2 * u;
  an(c.rect(g.M, ly, L, L, pal.accent, 'Logo tile', { radius: 2.2 * u }), E('pop', 200));
  an(T(c, k.labels?.mono ?? (k.brand ?? 'A').slice(0, 1), { x: g.M, y: ly + 1.6 * u, w: L, size: 5 * u, name: 'Logo letter', color: pal.onAccent, face: sans(800), align: 'center', maxLines: 1, maxH: L * 0.7 }), E('pop', 250));
  if (k.brand) an(T(c, k.brand, { x: g.M + L + 3 * u, y: ly + L / 2 - 2 * u, w: g.w - L - 3 * u, size: 3.4 * u, name: 'Brand', color: pal.ink, face: sans(700), maxLines: 1 }), E('fade', 300));
  const rows = (k.items ?? []).slice(0, 3);
  const icons = k.icons ?? [];
  c.fitStack((s) => [
    k.kicker ? an(chip(c, k.kicker, { x: g.M, y: 0, size: 2.6 * u, bg: mix(pal.accent, pal.bg, 0.86), color: ink(mix(pal.accent, pal.bg, 0.86), pal.accent), radius: 1.2 * u }), E('pan', 500)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 11 * u * s, name: 'Headline', color: pal.ink, face: head, maxLines: 4 }), E('rise', 600, 800)),
    an(rule(c, g.M, 0, 16 * u, pal.accent, 0.5, 'Headline rule'), E('wipe', 900)),
    k.sub ? an(T(c, k.sub, { x: g.M, y: 0, w: g.w * 0.92, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 4 }), E('fade', 1000)) : null,
    ...rows.map((r, i) => {
      const D = 8 * u * s;
      const ci = c.circle(g.M + D / 2, D / 2, D / 2, pal.surface, `Fact ${i + 1} disc`, { stroke: { c: pal.deco, w: 0.25 * u } });
      const ic = c.icon(icons[i] ?? 'lucide:check', g.M + D * 0.25, D * 0.25, D * 0.5, pal.accent, `Fact ${i + 1} icon`);
      const t = T(c, r, { x: g.M + D + 3 * u, y: D / 2 - 2.4 * u * s, w: g.w - D - 3 * u, size: 3.5 * u * s, name: `Fact ${i + 1}`, color: pal.ink, maxLines: 2, weight: 600 });
      return an([ci, ic, t], E('pan', 1200 + i * 200));
    }),
  ], { y0: g.safeT + 18 * u, y1: H * 0.74, gap: (s) => [4 * u * s, 4 * u * s, 4 * u * s, 6 * u * s, 3.5 * u * s, 3.5 * u * s], anchor: 'middle' });
  if (k.cta) {
    const bw = g.w, by = H * 0.77, bh = 9 * u;
    an(c.rect(g.M, by, bw, bh, pal.ink, 'Button', { radius: 1.6 * u }), E('rise', 1900));
    an(T(c, k.cta, { x: g.M + 5 * u, y: by + bh / 2 - 2.2 * u, w: bw - 16 * u, size: 3.4 * u, name: 'Button text', color: pal.bg, face: sans(700), maxLines: 1 }), E('rise', 1900));
    an(c.icon('lucide:arrow-right', g.M + bw - 9 * u, by + bh / 2 - 2.5 * u, 5 * u, pal.bg, 'Button arrow'), E('rise', 1900));
  }
  if (k.web) an(T(c, k.web, { x: g.M, y: H * 0.77 + 11 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Website', color: pal.muted, maxLines: 1 }), E('fade', 2100));
  fin(c, k, 6500);
}

/** KPI story: giant figure, caption, area chart with gridlines + month labels, three stat tiles, data note. */
export function s6Kpi(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const num = F(k.labels?.nf ?? 'space-grotesk', 700, { lineH: 0.95, ls: -0.04 });
  c.bg(lin(180, pal.bg, pal.bg2));
  if (k.kicker) an(chip(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, size: 2.6 * u, bg: { t: 'none' }, color: pal.ink, stroke: withAlpha(pal.ink, 0.5), face: F('ibm-plex-mono', 500, { ls: 0.08, upper: true }) }), E('fade', 100));
  an(T(c, k.labels?.big ?? '+42%', { x: g.M - 1 * u, y: g.safeT + 12 * u, w: g.w + 2 * u, size: 34 * u, name: 'Big figure', color: pal.accent, face: num, maxLines: 1 }), E('rise', 300, 900));
  an(T(c, k.head, { x: g.M, y: g.safeT + 48 * u, w: g.w * 0.9, size: 6.2 * u, name: 'Headline', color: pal.ink, face: F('space-grotesk', 700, { lineH: 1.08, ls: -0.02 }), maxLines: 3, maxH: 22 * u }), E('rise', 600));
  const cx = g.M, cw = g.w, cy = H * 0.47, ch = 34 * u;
  for (let i = 0; i <= 3; i++) an(c.rect(cx, cy + (i * ch) / 3, cw, Math.max(2, 0.12 * u), withAlpha(pal.ink, 0.15), `Grid ${i + 1}`), E('fade', 700));
  const vals = (k.labels?.series ?? '0.2,0.28,0.25,0.4,0.46,0.58,0.55,0.72,0.86').split(',').map(Number);
  an(c.path(cx, cy, cw, ch, area(cw, ch, vals), lin(180, withAlpha(pal.accent, 0.45), withAlpha(pal.accent, 0.02)), 'Chart area'), E('wipe', 900, 1000));
  an(c.path(cx, cy, cw, ch, spark(cw, ch, vals, 0.7 * u), pal.accent, 'Chart line'), E('wipe', 900, 1000));
  const last = vals[vals.length - 1]!;
  an(c.circle(cx + cw, cy + ch - last * ch, 1.8 * u, pal.accent, 'Chart point', { stroke: { c: pal.bg, w: 0.6 * u } }), E('pop', 1900), loop('pulse', 1600));
  const months = (k.labels?.ticks ?? 'Jan,Mar,May,Jul,Sep').split(',');
  months.forEach((m, i) => an(T(c, m, { x: cx + (i / (months.length - 1)) * cw - 8 * u, y: cy + ch + 1.6 * u, w: 16 * u, size: 2.3 * u, role: 'label', name: `Tick ${i + 1}`, color: pal.muted, align: i === 0 ? 'left' : i === months.length - 1 ? 'right' : 'center', maxLines: 1, extra: i === 0 ? { x: cx } : i === months.length - 1 ? { x: cx + cw - 16 * u } : {} }), E('fade', 1100)));
  const stats = (k.stats ?? []).slice(0, 3), sw = (g.w - 4 * u) / 3, sy = cy + ch + 9 * u;
  stats.forEach((st, i) => {
    const x = g.M + i * (sw + 2 * u), d = 1400 + i * 150;
    an(c.rect(x, sy, sw, 17 * u, pal.surface, `Stat ${i + 1} tile`, { radius: 2 * u }), E('rise', d));
    an(T(c, st.v, { x: x + 2.4 * u, y: sy + 2.6 * u, w: sw - 4.8 * u, size: 5.6 * u, name: `Stat ${i + 1} value`, color: pal.ink, face: num, maxLines: 1 }), E('rise', d));
    an(T(c, st.l, { x: x + 2.4 * u, y: sy + 10 * u, w: sw - 4.8 * u, size: 2.3 * u, role: 'label', name: `Stat ${i + 1} label`, color: pal.muted, maxLines: 2 }), E('fade', d + 100));
  });
  if (k.note) an(T(c, k.note, { x: g.M, y: sy + 21 * u, w: g.w, size: 2.3 * u, name: 'Note', color: pal.muted, maxLines: 2 }), E('fade', 2000));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.86, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.ink, maxLines: 1 }), E('fade', 2100));
  fin(c, k, 7000);
}

/** Webinar: colour top panel with dot texture, circular speaker frame with ring, name tag, date + time tiles, link sticker. */
export function s6Webinar(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.surface);
  const ph = H * 0.4;
  an(c.rect(0, 0, W, ph, pal.accent, 'Top panel'), E('fade', 0, 600));
  an(c.path(g.M, g.safeT + 2 * u, 30 * u, 18 * u, A.dotGrid(30 * u, 18 * u, 8, 5, 0.5 * u), withAlpha(pal.onAccent, 0.35), 'Dot texture'), E('fade', 200));
  if (k.kicker) an(chip(c, k.kicker, { x: W - g.M, y: g.safeT + 2 * u, size: 2.6 * u, bg: pal.onAccent, color: pal.accent, anchor: 'right' }), E('pop', 300));
  const D = 44 * u, dx = W / 2 - D / 2, dy = ph - D * 0.62;
  an(c.path(dx - 3 * u, dy - 3 * u, D + 6 * u, D + 6 * u, ringD(D + 6 * u, 0.6 * u), pal.onAccent, 'Speaker ring'), E('pop', 400));
  an(c.circle(W / 2, dy + D / 2, D / 2 + 1.4 * u, pal.surface, 'Speaker mat'), E('pop', 400));
  an(frame(c, dx, dy, D, D, 'circle', 'none', { name: 'Speaker photo' }), E('pop', 450));
  if (k.name) {
    an(chip(c, k.name, { x: W / 2, y: dy + D - 2 * u, size: 3 * u, bg: pal.ink, color: pal.surface, anchor: 'center', face: sans(700) }), E('rise', 800));
  }
  if (k.role) an(T(c, k.role, { x: g.M, y: dy + D + 7 * u, w: g.w, size: 2.8 * u, name: 'Speaker role', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 900));
  const y0 = dy + D + 13 * u;
  const st = c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 10 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3 }), E('rise', 1000)),
    k.sub ? an(T(c, k.sub, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1200)) : null,
  ], { y0, y1: H * 0.73, gap: () => 3 * u, anchor: 'top' });
  const tw = (g.w - 3 * u) / 2, ty = Math.max(st.bottom + 5 * u, H * 0.74);
  ([['lucide:calendar', k.date], ['lucide:clock', k.time]] as const).forEach(([ic, v], i) => {
    if (!v) return;
    const x = g.M + i * (tw + 3 * u), d = 1400 + i * 150;
    an(c.rect(x, ty, tw, 10 * u, mix(pal.accent, pal.surface, 0.9), `Tile ${i + 1}`, { radius: 2 * u }), E('rise', d));
    an(c.icon(ic, x + 3 * u, ty + 2.8 * u, 4.4 * u, pal.accent, `Tile ${i + 1} icon`), E('rise', d));
    an(T(c, v, { x: x + 9.5 * u, y: ty + 3.2 * u, w: tw - 11 * u, size: 3 * u, name: `Tile ${i + 1} text`, color: pal.ink, weight: 700, maxLines: 1 }), E('rise', d));
  });
  if (k.cta) an(linkSticker(c, k.cta, W / 2, ty + 14 * u, { anchor: 'center', bg: pal.ink, color: pal.surface }), E('pop', 1800), loop('pulse', 1800));
  fin(c, k, 7000);
}

/** Poll: question card with two option bars + percentages, "tap to vote" hint, optional question-box card. */
export function s6Poll(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(lin(165, pal.bg, pal.bg2));
  an(c.path(W - 45 * u, H * 0.06, 70 * u, 70 * u, A.blob(70 * u, 70 * u, c.r, 7, 0.2), withAlpha(pal.accent2, 0.45), 'Blob'), E('fade', 0, 900), loop('breathe', 5200));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 100));
  const cx = g.M, cw = g.w, cy = g.safeT + 10 * u;
  const card = c.rect(cx, cy, cw, 80 * u, pal.surface, 'Poll card', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1.2 * u, blur: 4 * u } });
  an(card, E('rise', 200, 700));
  const q = T(c, k.head, { x: cx + 6 * u, y: cy + 7 * u, w: cw - 12 * u, size: 7.4 * u, name: 'Question', color: pal.ink, face: head, align: 'center', maxLines: 4 });
  an(q, E('rise', 400));
  const opts = [[k.labels?.a ?? 'Yes', Number(k.labels?.pa ?? 64)], [k.labels?.b ?? 'No', Number(k.labels?.pb ?? 36)]] as const;
  let oy = q.y + q.h + 6 * u;
  const bh = 11 * u;
  opts.forEach(([lab, pct], i) => {
    const d = 800 + i * 250, win = pct >= 50;
    const base = mix(pal.accent, pal.surface, 0.9), fill = win ? pal.accent : mix(pal.accent, pal.surface, 0.62);
    an(c.rect(cx + 6 * u, oy, cw - 12 * u, bh, base, `Option ${i + 1} track`, { radius: bh / 2 }), E('fade', d));
    an(c.rect(cx + 6 * u, oy, Math.max(bh, ((cw - 12 * u) * pct) / 100), bh, fill, `Option ${i + 1} bar`, { radius: bh / 2 }), E('wipe', d + 100, 900));
    const tc = ink(fill, win ? pal.onAccent : pal.ink);
    const lt = T(c, lab, { x: cx + 10 * u, y: oy + bh / 2 - 2.3 * u, w: cw - 36 * u, size: 3.4 * u, name: `Option ${i + 1}`, color: pct > 45 ? tc : pal.ink, weight: 700, maxLines: 1 });
    an(lt, E('fade', d + 300));
    an(T(c, `${pct}%`, { x: cx + cw - 26 * u, y: oy + bh / 2 - 2.3 * u, w: 16 * u, size: 3.4 * u, name: `Option ${i + 1} percent`, color: pal.ink, weight: 800, align: 'right', maxLines: 1 }), E('fade', d + 300));
    oy += bh + 3 * u;
  });
  card.h = Math.round(oy + 4 * u - cy);
  an(c.icon('lucide:hand', W / 2 - 3 * u, card.y + card.h + 4 * u, 6 * u, pal.accent, 'Tap icon'), E('pop', 1500), loop('hop', 1600));
  an(T(c, k.labels?.hint ?? 'Tap to vote', { x: g.M, y: card.y + card.h + 11 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Hint', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1500));
  if (k.labels?.ask) {
    const by = card.y + card.h + 20 * u, bw = g.w * 0.86, bx = W / 2 - bw / 2;
    an(c.rect(bx, by, bw, 26 * u, pal.accent, 'Question box', { radius: 3.5 * u }), E('rise', 1800));
    an(T(c, k.labels.ask, { x: bx + 4 * u, y: by + 3.5 * u, w: bw - 8 * u, size: 4 * u, name: 'Question box title', color: pal.onAccent, weight: 700, align: 'center', maxLines: 2, maxH: 10 * u }), E('rise', 1800));
    an(c.rect(bx + 4 * u, by + 15 * u, bw - 8 * u, 7.5 * u, pal.surface, 'Answer field', { radius: 2 * u }), E('rise', 1800));
    an(T(c, k.labels.askHint ?? 'Type something…', { x: bx + 7 * u, y: by + 16.6 * u, w: bw - 14 * u, size: 2.8 * u, name: 'Answer hint', color: pal.muted, align: 'center', maxLines: 1 }), E('rise', 1800));
  }
  if (k.brand) an(T(c, k.brand, { x: g.M, y: H * 0.86, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2000));
  fin(c, k, 6500);
}

/** Steps timeline: numbered nodes on a vertical line, title + description per step, header and CTA. */
export function s6Steps(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(c.rect(0, 0, W, g.safeT + 40 * u, pal.accent, 'Header band'), E('fade', 0, 600));
  const on = pal.onAccent;
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: on, maxLines: 1 }), E('fade', 100));
  an(T(c, k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 8.4 * u, name: 'Headline', color: on, face: head, maxLines: 3, maxH: 28 * u }), E('rise', 200));
  const steps = (k.items ?? []).slice(0, 5).map((x) => x.split('|'));
  const top = g.safeT + 48 * u, bot = H * 0.8, n = steps.length;
  const rh = (bot - top) / n, D = 9 * u, lx = g.M + D / 2;
  an(c.rect(lx - 0.25 * u, top + D / 2, 0.5 * u, rh * (n - 1), pal.deco, 'Timeline line'), E('wipe', 500, 900));
  steps.forEach(([t, d], i) => {
    const y = top + i * rh, dl = 700 + i * 220;
    an(c.circle(lx, y + D / 2, D / 2, i === 0 ? pal.accent : pal.surface, `Step ${i + 1} node`, { stroke: { c: pal.accent, w: 0.5 * u } }), E('pop', dl));
    an(T(c, String(i + 1).padStart(2, '0'), { x: lx - D / 2, y: y + D / 2 - 2.2 * u, w: D, size: 3.2 * u, name: `Step ${i + 1} number`, color: i === 0 ? pal.onAccent : pal.accent, face: sans(800), align: 'center', maxLines: 1 }), E('pop', dl));
    an(T(c, t ?? '', { x: g.M + D + 4 * u, y: y + 0.6 * u, w: g.w - D - 4 * u, size: 4.4 * u, name: `Step ${i + 1} title`, color: pal.ink, face: sans(800), maxLines: 1 }), E('pan', dl + 50));
    if (d) an(T(c, d, { x: g.M + D + 4 * u, y: y + 7 * u, w: g.w - D - 4 * u, size: 3 * u, name: `Step ${i + 1} text`, color: pal.muted, maxLines: 2, maxH: rh - 9 * u }), E('fade', dl + 150));
  });
  if (k.cta) an(btn(c, k.cta, g.M, H * 0.82, pal.ink, pal.bg, { anchor: 'left', size: 3 * u }), E('pop', 2000));
  if (k.brand) an(T(c, k.brand, { x: W / 2, y: H * 0.83, w: g.w / 2, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'right', maxLines: 1 }), E('fade', 2100));
  fin(c, k, 7000);
}

/** Review: stacked cards, big quote marks, star rating, serif quote, initials avatar, name + role. */
export function s6Review(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const qf = hf(c, k.labels?.hf, 'dm');
  c.bg(pal.accent);
  const cx = g.M, cw = g.w, cy = g.safeT + 16 * u, ch = H * 0.6;
  an(c.rect(cx + 6 * u, cy - 6 * u, cw - 12 * u, ch, withAlpha(pal.surface, 0.35), 'Card back 2', { radius: 4 * u }), E('fade', 100));
  an(c.rect(cx + 3 * u, cy - 3 * u, cw - 6 * u, ch, withAlpha(pal.surface, 0.6), 'Card back 1', { radius: 4 * u }), E('fade', 200));
  const card = c.rect(cx, cy, cw, ch, pal.surface, 'Review card', { radius: 4 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 3 * u } });
  an(card, E('rise', 300));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 1 * u, w: g.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 100));
  an(c.path(cx + 7 * u, cy + 7 * u, 14 * u, 11 * u, A.quoteMarks(14 * u, 11 * u), pal.accent, 'Quote marks'), E('pop', 500));
  const [sf, se] = starsRow(5 * u, 1.2 * u, Number(k.labels?.stars ?? 5));
  an(c.path(cx + cw - 7 * u - 30 * u, cy + 9 * u, 30 * u, 5 * u, sf, '#f2b01e', 'Stars'), E('wipe', 700));
  if (se) an(c.path(cx + cw - 7 * u - 30 * u, cy + 9 * u, 30 * u, 5 * u, se, pal.deco, 'Stars empty'), E('wipe', 700));
  const st = c.fitStack((s) => [
    an(T(c, k.quote ?? k.head, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 6.4 * u * s, name: 'Quote', color: pal.ink, face: qf, maxLines: 7 }), E('rise', 800, 800)),
    k.sub ? an(T(c, k.sub, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: 3 * u * s, name: 'Product line', color: pal.muted, maxLines: 2 }), E('fade', 1100)) : null,
  ], { y0: cy + 24 * u, y1: cy + ch - 24 * u, gap: () => 3 * u, anchor: 'top' });
  const ay = Math.max(st.bottom + 6 * u, cy + ch - 20 * u), D = 12 * u;
  an(c.circle(cx + 7 * u + D / 2, ay + D / 2, D / 2, pal.accent, 'Avatar'), E('pop', 1300));
  an(T(c, (k.author ?? 'A B').split(' ').map((p) => p[0]).join('').slice(0, 2), { x: cx + 7 * u, y: ay + D / 2 - 2.6 * u, w: D, size: 4 * u, name: 'Initials', color: pal.onAccent, weight: 800, align: 'center', maxLines: 1 }), E('pop', 1300));
  an(T(c, k.author ?? '', { x: cx + 7 * u + D + 3 * u, y: ay + 0.6 * u, w: cw - D - 17 * u, size: 3.6 * u, name: 'Author', color: pal.ink, weight: 700, maxLines: 1 }), E('fade', 1400));
  if (k.role) an(T(c, k.role, { x: cx + 7 * u + D + 3 * u, y: ay + 6 * u, w: cw - D - 17 * u, size: 2.8 * u, name: 'Author role', color: pal.muted, maxLines: 1 }), E('fade', 1500));
  card.h = Math.round(ay + D + 7 * u - cy);
  for (const o of c.page.objects) if (o.name === 'Card back 1' || o.name === 'Card back 2') o.h = card.h;
  const after = card.y + card.h + 6 * u;
  if (k.cta) an(btn(c, k.cta, W / 2, after, pal.onAccent, pal.accent, { size: 3 * u }), E('pop', 1800));
  if (k.brand) an(T(c, k.brand, { x: g.M, y: after + 11 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 2000));
  fin(c, k, 6500);
}

/** Agenda: event header with date, time-slot rows (mono time column, title + speaker), highlighted keynote, footer. */
export function s6Agenda(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'grotesk');
  const mono = F('ibm-plex-mono', 500, { lineH: 1.2 });
  c.bg(pal.bg);
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1, face: { ...mono, upper: true, ls: 0.1 } }), E('fade', 100));
  const h = T(c, k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 9 * u, name: 'Headline', color: pal.ink, face: head, maxLines: 2 });
  an(h, E('rise', 200));
  const meta = [k.date, k.place].filter(Boolean).join('  /  ');
  const mt = T(c, meta, { x: g.M, y: h.y + h.h + 2.5 * u, w: g.w, size: 3 * u, name: 'Date and place', color: pal.muted, maxLines: 2, face: mono });
  an(mt, E('fade', 400));
  const rows = (k.items ?? []).slice(0, 7).map((x) => x.split('|'));
  const top = mt.y + mt.h + 7 * u, bot = H * 0.82, rh = Math.min(15 * u, (bot - top) / rows.length);
  const hi = Number(k.labels?.hi ?? 1);
  rows.forEach(([t, title, who], i) => {
    const y = top + i * rh, d = 600 + i * 160, on = i === hi;
    if (on) an(c.rect(g.M - 3 * u, y - 1.5 * u, g.w + 6 * u, rh - 1 * u, pal.accent, 'Highlight', { radius: 2 * u }), E('wipe', d));
    else an(rule(c, g.M, y - 1.5 * u, g.w, withAlpha(pal.ink, 0.15), 0.12, `Row ${i + 1} rule`), E('fade', d));
    const fg = on ? pal.onAccent : pal.ink, mg = on ? pal.onAccent : pal.muted;
    an(T(c, t ?? '', { x: g.M, y: y + 0.6 * u, w: 18 * u, size: 3.2 * u, name: `Row ${i + 1} time`, color: on ? pal.onAccent : pal.accent, face: mono, maxLines: 1 }), E('fade', d));
    an(T(c, title ?? '', { x: g.M + 20 * u, y, w: g.w - 20 * u, size: 3.8 * u, name: `Row ${i + 1} title`, color: fg, weight: 700, maxLines: 1 }), E('pan', d));
    if (who) an(T(c, who, { x: g.M + 20 * u, y: y + 5.4 * u, w: g.w - 20 * u, size: 2.7 * u, name: `Row ${i + 1} speaker`, color: mg, maxLines: 1 }), E('fade', d + 100));
  });
  if (k.cta) an(linkSticker(c, k.cta, g.M, H * 0.83, { bg: pal.ink, color: pal.bg }), E('pop', 2000));
  fin(c, k, 7000);
}

/** Spec sheet: product photo on a soft disc, name + tagline, 2 x 3 spec grid with icons, price + button. */
export function s6Spec(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = hf(c, k.labels?.hf, 'grotesk');
  c.bg(pal.bg);
  const D = 76 * u, cy = g.safeT + 6 * u;
  an(c.circle(W / 2, cy + D / 2, D / 2 + 6 * u, rad(0.5, 0.5, 0.5, mix(pal.accent, pal.bg, 0.6), pal.bg), 'Glow disc'), E('fade', 0, 900));
  an(frame(c, W / 2 - D / 2, cy, D, D, 'circle', k.labels?.photo, { name: 'Product photo' }), E('pop', 200, 800));
  if (k.kicker) an(chip(c, k.kicker, { x: W / 2, y: cy + D - 3 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 600));
  const h = T(c, k.head, { x: g.M, y: cy + D + 8 * u, w: g.w, size: 8 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2 });
  an(h, E('rise', 700));
  let y = h.y + h.h + 2 * u;
  if (k.sub) { const t = T(c, k.sub, { x: g.M + 4 * u, y, w: g.w - 8 * u, size: 3.2 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }); an(t, E('fade', 900)); y = t.y + t.h; }
  const specs = (k.items ?? []).slice(0, 6).map((x) => x.split('|'));
  const cw = (g.w - 3 * u) / 2, rh = 11.5 * u, gy = y + 5 * u;
  specs.forEach(([ic, l, v], i) => {
    const x = g.M + (i % 2) * (cw + 3 * u), yy = gy + Math.floor(i / 2) * (rh + 2 * u), d = 1100 + i * 120;
    an(c.rect(x, yy, cw, rh, pal.surface, `Spec ${i + 1} tile`, { radius: 2 * u, stroke: { c: pal.deco, w: 0.2 * u } }), E('rise', d));
    an(c.icon(ic ?? 'lucide:check', x + 2.6 * u, yy + rh / 2 - 2.4 * u, 4.8 * u, pal.accent, `Spec ${i + 1} icon`), E('rise', d));
    an(T(c, l ?? '', { x: x + 9.5 * u, y: yy + 1.8 * u, w: cw - 11 * u, size: 2.3 * u, role: 'label', name: `Spec ${i + 1} label`, color: pal.muted, maxLines: 1 }), E('rise', d));
    an(T(c, v ?? '', { x: x + 9.5 * u, y: yy + 5.4 * u, w: cw - 11 * u, size: 3.2 * u, name: `Spec ${i + 1} value`, color: pal.ink, weight: 700, maxLines: 1 }), E('rise', d));
  });
  const by = gy + Math.ceil(specs.length / 2) * (rh + 2 * u) + 4 * u;
  if (k.price) an(T(c, k.price, { x: g.M, y: by + 0.6 * u, w: g.w / 2, size: 6 * u, name: 'Price', color: pal.ink, face: head, maxLines: 1 }), E('rise', 1800));
  if (k.cta) an(btn(c, k.cta, W - g.M, by, pal.ink, pal.bg, { anchor: 'right', size: 3 * u }), E('pop', 1900), loop('pulse', 1800));
  fin(c, k, 6500);
}
void rr; void circ;
