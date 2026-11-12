/**
 * W4-A business, marketing and motivation social layouts. Adapt to square, 4:5, story/pin and 16:9.
 * Original compositions written for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { contrast } from '../color.ts';
import { iconList, card, monogram } from './social3kit.ts';
import {
  fr, zones, tblock, foot, label, pill, K, withAlpha, mix, onColor, lineChart, funnel, mountains, stairs, flag, gridLines, torn, dots, checkD, pp, rrect,
} from './w4a-kit.ts';

const lb = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;
const ph = (k: Copy, n = 1, d = 'workspace') => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;

/* ---------------- business ---------------- */

/** KPI tiles: three stat cards with value, delta arrow and sparkline. */
export function w4aKpi(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(165, pal.bg, pal.bg2));
  const st = (k.stats ?? []).slice(0, 3);
  const deltas = (k.labels?.deltas ?? '').split('|');
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W * 0.34 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.26 : 0.28) }, { kicker: 'pill', head: 7 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top' });
  const ax = F.wide ? W * 0.37 : M, ay = F.wide ? M : hd.bottom + 5 * u, aw = F.wide ? W - ax - M : W - 2 * M, ah = F.wide ? H - 2 * M : H - ay - M - 7 * u;
  const vertical = !F.wide && !F.sq;
  const g = 3 * u;
  st.forEach((s, i) => {
    const n = st.length;
    const cw = vertical ? aw : (aw - g * (n - 1)) / n, ch = vertical ? (ah - g * (n - 1)) / n : ah;
    const x = vertical ? ax : ax + i * (cw + g), y = vertical ? ay + i * (ch + g) : ay;
    card(c, x, y, cw, ch, pal.surface, 'KPI card', 2);
    const d = deltas[i] ?? '';
    const up = !d.startsWith('-');
    const dc = up ? '#166534' : '#991b1b';
    const p = 4 * u;
    const l = c.text(s.l, { x: x + p, y: y + p, w: cw - 2 * p, size: 2.6 * u * F.ts, role: 'label', name: 'KPI label', color: pal.muted, maxLines: 2 });
    const v = c.text(s.v, { x: x + p, y: l.y + l.h + 1.5 * u, w: cw - 2 * p, size: (vertical ? 8 : 6.4) * u * F.ts, role: 'num', name: 'KPI value', color: pal.ink, maxLines: 1, lineH: 1.05 });
    if (d) {
      const [pr, pt] = pill(c, (up ? '▲ ' : '▼ ') + d.replace(/^[-+]/, ''), { x: x + p, y: v.y + v.h + 1.5 * u, size: 2.4 * u * F.ts, bg: dc, color: '#ffffff', radius: 0.8 * u, name: 'Delta' });
      void pr; void pt;
    }
    const sw = vertical ? cw * 0.4 : cw - 2 * p, sh = vertical ? ch * 0.45 : Math.min(ch * 0.22, 12 * u);
    const sx = vertical ? x + cw - p - sw : x + p, sy = vertical ? y + (ch - sh) / 2 : y + ch - p - sh;
    const vals = Array.from({ length: 8 }, (_, j) => { const t = j / 7; return Math.max(0.05, Math.min(0.95, up ? 0.15 + t * 0.7 + Math.sin(j * 1.7 + i) * 0.08 : 0.85 - t * 0.6 + Math.sin(j * 1.9 + i) * 0.08)); });
    const L = lineChart(sw, sh, vals, 0.6 * u);
    c.path(sx, sy, sw, sh, L.area, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(pal.accent, 0.3) }, { o: 1, c: withAlpha(pal.accent, 0) }] }, 'Sparkline area');
    c.path(sx, sy, sw, sh, L.line, pal.accent, 'Sparkline');
  });
  if (!F.wide) foot(c, k, H - M * 0.8 - 2 * u);
  else foot(c, k, H - M - 2 * u, { x1: W * 0.34, noRight: true });
}

/** Join us: giant outlined word, tilted role tags, perks row, CTA. */
export function w4aJoinUs(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const word = lb(k, 'word', 'HIRING');
  const big = c.text(word, { x: M * 0.5, y: 0, w: W - M, size: (F.wide ? 30 : 26) * u, role: 'head', name: 'Outline word', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: pal.accent, w: 0.35 * u } } });
  big.y = F.wide ? M * 0.6 : M + 2 * u;
  c.overlapOk.add(big.id);
  const roles = (k.items ?? []).slice(0, 4);
  const tb = F.wide ? { x: M, y: big.y + big.h + 3 * u, w: W * 0.46 - M, h: H - big.y - big.h - 3 * u - M - 16 * u } : { x: M, y: big.y + big.h + 2 * u, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.22) };
  const hd = tblock(c, { ...k, cta: undefined }, tb, { kicker: 'text', head: 7.6 * u, headLines: 3, rows: 'none', sub: 3.1 * u, subLines: 2, anchor: 'top' });
  const rx =F.wide ? W * 0.52 : M, rw = F.wide ? W * 0.48 - M : W - 2 * M;
  let ry = F.wide ? big.y + big.h + 3 * u : hd.bottom + 5 * u;
  const rh = Math.min(10 * u * F.ts, ((F.wide ? H - ry - M - 8 * u : H - ry - M - 16 * u) - 2.4 * u * roles.length) / Math.max(roles.length, 1));
  roles.forEach((rl, i) => {
    const [role, kind] = rl.split('|');
    const off = (i % 2 ? 1 : 0) * 5 * u;
    const bx = rx + off, bw = rw - 5 * u;
    c.rect(bx, ry, bw, rh, i % 2 ? pal.surface : pal.accent, 'Role tag', { radius: rh / 2, shadow: shadow(withAlpha('#000000', 0.12), 0, 0.5 * u, 1.5 * u) });
    const fg = i % 2 ? pal.ink : pal.onAccent;
    c.circle(bx + rh / 2, ry + rh / 2, rh * 0.16, fg, 'Role dot');
    const t = c.text(role!, { x: bx + rh, y: 0, w: bw * 0.62 - rh / 2, size: 3.4 * u * F.ts, role: 'head', name: 'Role', color: fg, maxLines: 1 });
    K.centerY(t, ry + rh / 2);
    if (kind) { const kd = c.text(kind, { x: bx + bw * 0.62, y: 0, w: bw * 0.38 - 4 * u, size: 2.4 * u * F.ts, role: 'label', name: 'Role type', color: fg, align: 'right', maxLines: 1 }); K.centerY(kd, ry + rh / 2); }
    ry += rh + 2.4 * u;
  });
  const by = F.wide ? hd.bottom + 3 * u : ry + 2 * u;
  const bx0 = F.wide ? M : M;
  if (k.cta) pill(c, k.cta, { x: bx0, y: Math.min(by, H - M - 13 * u), size: 2.9 * u * F.ts, bg: pal.ink, color: pal.bg, name: 'Call to action' });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: W * 0.48 } : {});
}

/** Conference speaker: lanyard badge with photo circle (placeholder for the user's photo), name, talk, event bar. */
export function w4aSpeaker(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(rad(0.5, 0.2, 1, pal.bg2, pal.bg));
  c.path(0, 0, W, H, A.dotGrid(W, H, Math.round(W / (5 * u)), Math.round(H / (5 * u)), 0.3 * u), withAlpha(pal.ink, 0.08), 'Dot grid');
  const bw = F.wide ? H * 0.62 : Math.min(W * 0.62, H * (F.tall ? 0.4 : 0.56) * 0.72), bh = bw * 1.38;
  const bx = F.wide ? W - M - bw - 4 * u : (W - bw) / 2, by = F.wide ? (H - bh) / 2 + 3 * u : M + 7 * u;
  // lanyard straps
  c.path(bx, 0, bw, by + 2 * u, pp([[bw * 0.3, 0], [bw * 0.38, 0], [bw * 0.5, by + 2 * u], [bw * 0.44, by + 2 * u]]) + pp([[bw * 0.62, 0], [bw * 0.7, 0], [bw * 0.56, by + 2 * u], [bw * 0.5, by + 2 * u]]), pal.accent, 'Lanyard');
  c.rect(bx + bw * 0.42, by - 1.5 * u, bw * 0.16, 4 * u, '#9aa1ad', 'Clip', { radius: 0.8 * u });
  c.rect(bx, by, bw, bh, pal.surface, 'Badge', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.22), 0, 1.2 * u, 4 * u) });
  c.rect(bx + bw * 0.38, by + 2.4 * u, bw * 0.24, 1.6 * u, pal.bg2, 'Badge slot', { radius: 0.8 * u });
  c.rect(bx, by + bh - bh * 0.16, bw, bh * 0.16, pal.accent, 'Badge band', { radius: 3 * u });
  c.rect(bx, by + bh - bh * 0.16, bw, bh * 0.06, pal.accent, 'Badge band top');
  const R = bw * 0.24;
  c.circle(bx + bw / 2, by + bh * 0.3, R + 0.8 * u, pal.accent, 'Photo ring');
  K.photo(c, 'none', bx + bw / 2 - R, by + bh * 0.3 - R, 2 * R, 2 * R, 'circle');
  const nm = c.text(k.name ?? '', { x: bx + 3 * u, y: by + bh * 0.3 + R + 3 * u, w: bw - 6 * u, size: bw * 0.085, role: 'head', name: 'Speaker name', color: pal.ink, align: 'center', maxLines: 1 });
  const rl = c.text(k.role ?? '', { x: bx + 3 * u, y: nm.y + nm.h + 0.6 * u, w: bw - 6 * u, size: Math.max(bw * 0.045, c.minFont), name: 'Speaker role', color: pal.muted, align: 'center', maxLines: 2 });
  void rl;
  const bt = c.text(lb(k, 'badge', 'SPEAKER'), { x: bx, y: 0, w: bw, size: Math.max(bw * 0.06, c.minFont), role: 'label', name: 'Badge type', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.centerY(bt, by + bh - bh * 0.08);
  const t = F.wide ? { x: M, y: M, w: bx - 2 * M, h: H - 2 * M - 6 * u } : { x: M, y: by + bh + 5 * u, w: W - 2 * M, h: H - by - bh - 5 * u - M - 6 * u };
  tblock(c, k, t, { kicker: 'text', head: 6.4 * u, headLines: 3, rows: F.wide ? 'list' : 'row', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top', align: F.wide ? 'left' : 'center' });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: bx - M } : {});
}

/** Roadmap: milestones on a horizontal (wide/square) or vertical (tall) line. */
export function w4aRoadmap(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.circle(W * 0.95, H * 0.02, 26 * u, pal.deco, 'Deco circle');
  const ms = (k.items ?? []).slice(0, F.tall ? 5 : 4).map((s) => { const [a, ...b] = s.split('|'); return { when: a!, what: b.join('|') }; });
  const hd = tblock(c, k, { x: M, y: M, w: W * (F.wide ? 0.6 : 0.86) - M, h: H * (F.wide ? 0.34 : F.tall ? 0.22 : 0.3) }, { kicker: 'pill', head: 7 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: 'top' });
  const vertical = !F.wide;
  if (vertical) {
    const x0 = M + 3 * u, y0 = hd.bottom + 5 * u, y1 = H - M - 6 * u;
    const step = (y1 - y0) / ms.length;
    c.rect(x0 - 0.3 * u, y0, 0.6 * u, step * (ms.length - 1) + 2 * u, pal.deco, 'Road line');
    ms.forEach((m, i) => {
      const y = y0 + i * step, done = i < Number(k.labels?.done ?? '1');
      c.circle(x0, y + 2 * u, 2.4 * u, done ? pal.accent : pal.surface, 'Milestone dot', { stroke: { c: pal.accent, w: 0.5 * u } });
      if (done) c.path(x0 - 1.4 * u, y + 0.6 * u, 2.8 * u, 2.8 * u, checkD(2.8 * u, 2.8 * u), pal.onAccent, 'Done check');
      const wl = c.text(m.when, { x: x0 + 6 * u, y, w: W - x0 - 6 * u - M, size: 3 * u * F.ts, role: 'label', name: 'Milestone date', color: pal.accent, maxLines: 1 });
      c.text(m.what, { x: x0 + 6 * u, y: wl.y + wl.h + 0.8 * u, w: W - x0 - 6 * u - M, size: 3.4 * u * F.ts, name: 'Milestone', color: pal.ink, maxLines: 2, maxH: step - wl.h - 3 * u });
    });
  } else {
    const y = F.wide ? H * 0.56 : hd.bottom + 14 * u, x0 = M + 2 * u, x1 = W - M - 2 * u;
    const step = (x1 - x0) / ms.length;
    c.rect(x0, y - 0.3 * u, x1 - x0, 0.6 * u, pal.deco, 'Road line');
    c.path(x1 - 2 * u, y - 2 * u, 4 * u, 4 * u, pp([[0, 0], [4 * u, 2 * u], [0, 4 * u]]), pal.deco, 'Road arrow');
    ms.forEach((m, i) => {
      const x = x0 + i * step, done = i < Number(k.labels?.done ?? '1');
      c.circle(x + 2.4 * u, y, 2.4 * u, done ? pal.accent : pal.surface, 'Milestone dot', { stroke: { c: pal.accent, w: 0.5 * u } });
      if (done) c.path(x + 1 * u, y - 1.4 * u, 2.8 * u, 2.8 * u, checkD(2.8 * u, 2.8 * u), pal.onAccent, 'Done check');
      const wl = c.text(m.when, { x, y: y - 9 * u, w: step - 2 * u, size: 3 * u, role: 'label', name: 'Milestone date', color: pal.accent, maxLines: 1 });
      void wl;
      card(c, x, y + 5 * u, step - 2.5 * u, H - y - 5 * u - M - 7 * u, pal.surface, 'Milestone card', 1.6);
      c.text(m.what, { x: x + 2.4 * u, y: y + 7.4 * u, w: step - 7.3 * u, size: 3 * u, name: 'Milestone', color: pal.ink, maxLines: 5, maxH: H - y - 12 * u - M - 7 * u });
    });
  }
  foot(c, k, H - M * 0.8 - 2 * u);
}

/** Case study: huge result number, label, client quote, client line. */
export function w4aCaseStudy(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const pw = F.wide ? W * 0.44 : W, phh = F.wide ? H : H * (F.tall ? 0.42 : 0.46);
  c.rect(0, 0, pw, phh, pal.accent, 'Result panel');
  c.path(0, 0, pw, phh, A.dotGrid(pw, phh, 14, 10, 0.35 * u), withAlpha(pal.onAccent, 0.15), 'Panel dots');
  const on = pal.onAccent;
  label(c, k.kicker ?? 'Case study', M, M, 2.8 * u, on, { name: 'Kicker', w: pw - 2 * M });
  const big = c.text(k.price ?? '+212%', { x: M, y: 0, w: pw - 2 * M, size: 24 * u, role: 'num', name: 'Result', color: on, maxLines: 1, lineH: 1 });
  const bl = c.text(k.head ?? '', { x: M, y: 0, w: pw - 2 * M, size: 4.2 * u * F.ts, role: 'head', name: 'Result label', color: on, maxLines: 3 });
  const tot = big.h + bl.h + 2 * u;
  big.y = (phh - tot) / 2 + 2 * u; bl.y = big.y + big.h + 2 * u;
  const t = F.wide ? { x: pw + 5 * u, y: M, w: W - pw - 5 * u - M, h: H - 2 * M - 6 * u } : { x: M, y: phh + 5 * u, w: W - 2 * M, h: H - phh - 5 * u - M - 6 * u };
  c.path(t.x, t.y, 9 * u, 7 * u, A.quoteMarks(9 * u, 7 * u), pal.accent, 'Quote marks');
  c.fitStack((s) => [
    c.text(k.quote ?? '', { x: t.x, y: 0, w: t.w, size: (F.tall ? 5.4 : 4.4) * u * s * F.ts, role: 'head', name: 'Client quote', color: pal.ink, maxLines: 6 }),
    [
      ...monogram(c, k.author ?? 'A B', t.x + 4 * u, 4 * u, 4 * u, pal.bg2, pal.ink),
      c.text(k.author ?? '', { x: t.x + 11 * u, y: 0.6 * u, w: t.w - 11 * u, size: 3 * u, role: 'label', name: 'Client name', color: pal.ink, maxLines: 1 }),
      c.text(k.role ?? '', { x: t.x + 11 * u, y: 4.6 * u, w: t.w - 11 * u, size: 2.6 * u, name: 'Client role', color: pal.muted, maxLines: 1 }),
    ],
  ], { y0: t.y + 9 * u, y1: t.y + t.h, gap: () => 4 * u, anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x0: pw + 5 * u } : {});
}

/** Meet the team: monogram avatars with names and roles in a grid. */
export function w4aTeam(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(180, pal.bg, pal.bg2));
  const ppl = (k.items ?? []).slice(0, 4).map((s) => { const [n, r] = s.split('|'); return { n: n!, r: r ?? '' }; });
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W * 0.36 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.26) }, { kicker: 'pill', head: 7.2 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top', align: F.wide ? 'left' : 'center' });
  const gx = F.wide ? W * 0.39 : M, gy = F.wide ? M : hd.bottom + 5 * u, gw = F.wide ? W - gx - M : W - 2 * M, gh = F.wide ? H - 2 * M : H - gy - M - 7 * u;
  const cols = F.wide ? Math.min(ppl.length, 4) : 2, rows = Math.ceil(ppl.length / cols), g = 3 * u;
  const cw = (gw - g * (cols - 1)) / cols, ch = (gh - g * (rows - 1)) / rows;
  const avc = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.3), mix(pal.accent2, pal.accent, 0.5)];
  ppl.forEach((p, i) => {
    const x = gx + (i % cols) * (cw + g), y = gy + Math.floor(i / cols) * (ch + g);
    card(c, x, y, cw, ch, pal.surface, 'Person card', 2);
    const R = Math.min(cw * 0.26, ch * 0.24);
    const bgc = avc[i % 4]!;
    monogram(c, p.n, x + cw / 2, y + ch * 0.36, R, bgc, onColor(bgc));
    const nm = c.text(p.n, { x: x + 2 * u, y: y + ch * 0.36 + R + 2.4 * u, w: cw - 4 * u, size: 3.4 * u * F.ts, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 1 });
    c.text(p.r, { x: x + 2 * u, y: nm.y + nm.h + 0.6 * u, w: cw - 4 * u, size: 2.5 * u * F.ts, name: 'Role', color: pal.muted, align: 'center', maxLines: 2 });
  });
  if (!F.wide) foot(c, k, H - M * 0.8 - 2 * u);
  else foot(c, k, H - M - 2 * u, { x1: W * 0.36, noRight: true });
}

/* ---------------- marketing ---------------- */

/** Funnel infographic: stacked bands with stage names, numbers on the side. */
export function w4aFunnel(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const stg = (k.stats ?? []).slice(0, 4);
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W * 0.36 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.26) }, { kicker: 'text', head: 7 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top' });
  const ax = F.wide ? W * 0.4 : M, ay = F.wide ? M : hd.bottom + 4 * u, aw = F.wide ? W - ax - M : W - 2 * M, ah = F.wide ? H - 2 * M : H - ay - M - 7 * u;
  const fw = aw * 0.6, fh = ah;
  const bands = funnel(fw, fh, stg.length || 4, 1.6 * u);
  const cols = [pal.accent, mix(pal.accent, pal.accent2, 0.35), mix(pal.accent, pal.accent2, 0.7), pal.accent2];
  const bh = (fh - 1.6 * u * (stg.length - 1)) / stg.length;
  stg.forEach((s, i) => {
    const col = cols[i]!;
    c.path(ax, ay, fw, fh, bands[i]!, col, 'Funnel band');
    const y = ay + i * (bh + 1.6 * u);
    const nm = c.text(s.l, { x: ax + fw * 0.2, y: 0, w: fw * 0.6, size: 2.8 * u * F.ts, role: 'label', name: 'Stage', color: onColor(col), align: 'center', maxLines: 1 });
    K.centerY(nm, y + bh / 2);
    c.rect(ax + fw + 2 * u, y + bh / 2 - 0.15 * u, 4 * u, 0.3 * u, pal.deco, 'Leader');
    const v = c.text(s.v, { x: ax + fw + 7 * u, y: 0, w: aw - fw - 7 * u, size: 5 * u * F.ts, role: 'num', name: 'Stage value', color: pal.ink, maxLines: 1 });
    K.centerY(v, y + bh / 2);
  });
  if (!F.wide) foot(c, k, H - M * 0.8 - 2 * u);
  else foot(c, k, H - M - 2 * u, { x1: W * 0.36, noRight: true });
}

/** Carousel cover: oversized number, title, swipe arrow and slide dots. */
export function w4aCarousel(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.accent);
  const on = pal.onAccent;
  c.rect(W * (F.wide ? 0.62 : 0.0), F.wide ? 0 : H * 0.68, W * (F.wide ? 0.38 : 1), F.wide ? H : H * 0.32, pal.bg, 'Lower block');
  const solidNum = contrast(pal.accent2, pal.accent) >= 3;
  const num = c.text(lb(k, 'num', '7'), { x: M - 1 * u, y: M - 2 * u, w: W * (F.wide ? 0.3 : 0.6), size: (F.wide ? 34 : F.tall ? 40 : 30) * u, role: 'num', name: 'Big number', color: solidNum ? pal.accent2 : on, maxLines: 1, lineH: 0.9, ...(solidNum ? {} : { extra: { hollow: true, stroke: { c: on, w: 0.5 * u } } }) });
  const t = F.wide ? { x: M, y: M + num.h * 0.5, w: W * 0.58 - M, h: H - M - num.h * 0.5 - M } : { x: M, y: num.y + num.h + 1 * u, w: W - 2 * M, h: H * 0.68 - num.y - num.h - 5 * u };
  const tb = tblock(c, { ...k, cta: undefined }, F.wide ? { ...t, y: M, h: H - 2 * M } : t, { kicker: 'none', head: 8.4 * u, headLines: 4, rows: 'none', sub: 3.2 * u, subLines: 2, ink: on, muted: on, accent: on, mark: solidNum ? pal.accent2 : on, anchor: F.wide ? 'bottom' : 'top' });
  void tb;
  // swipe cue
  const sx = F.wide ? W * 0.62 + M : M, sy = F.wide ? H / 2 - 12 * u : H * 0.68 + (H * 0.32 - 12 * u) / 2 - 2 * u;
  const sw = F.wide ? W * 0.38 - 2 * M : W - 2 * M;
  const sl = c.text(k.cta ?? 'Swipe', { x: sx, y: sy, w: sw * 0.6, size: 4.4 * u, role: 'head', name: 'Swipe label', color: pal.ink, maxLines: 2 });
  const ar = 14 * u;
  c.circle(sx + sw - ar / 2, sl.y + sl.h / 2, ar / 2, pal.ink, 'Arrow disc');
  c.icon('lucide:arrow-right', sx + sw - ar * 0.8, sl.y + sl.h / 2 - ar * 0.3, ar * 0.6, pal.bg, 'Arrow');
  dots(c, sx + sw / 2 - (F.wide ? 0 : sw / 2) + (F.wide ? 0 : 6 * u), sl.y + Math.max(sl.h, ar) / 2 + ar / 2 + 4 * u, 5, 0, pal.ink, pal.deco);
  const by = H - M * 0.7 - 2 * u;
  foot(c, k, by, F.wide ? { x0: W * 0.62 + M } : {});
}

/** Before / after: two panels (photos or tints) split by a handle, labels, headline band. */
export function w4aBeforeAfter(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const z = zones(c, F.wide ? 0.6 : F.tall ? 0.56 : 0.62, { artFirst: !F.wide ? true : false });
  const a = z.art;
  const half = a.w / 2;
  K.photo(c, ph(k, 1), a.x, a.y, half, a.h, 'none');
  c.rect(a.x, a.y, half, a.h, withAlpha('#3a3a3a', 0.35), 'Before tint');
  K.photo(c, ph(k, 2, 'interior'), a.x + half, a.y, half, a.h, 'none');
  c.rect(a.x + half - 0.4 * u, a.y, 0.8 * u, a.h, '#ffffff', 'Divider');
  c.circle(a.x + half, a.y + a.h / 2, 4.6 * u, '#ffffff', 'Handle', { shadow: shadow(withAlpha('#000000', 0.3), 0, 0.5 * u, 2 * u) });
  c.path(a.x + half - 3 * u, a.y + a.h / 2 - 1.6 * u, 6 * u, 3.2 * u, pp([[0, 1.6 * u], [1.8 * u, 0], [1.8 * u, 3.2 * u]]) + pp([[6 * u, 1.6 * u], [4.2 * u, 0], [4.2 * u, 3.2 * u]]), '#1f2430', 'Handle arrows');
  pill(c, lb(k, 'before', 'BEFORE'), { x: a.x + 3 * u, y: a.y + a.h - 9 * u, size: 2.6 * u, bg: '#1f2430', color: '#ffffff', name: 'Before label' });
  pill(c, lb(k, 'after', 'AFTER'), { x: a.x + a.w - 3 * u, y: a.y + a.h - 9 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'After label' });
  tblock(c, k, { ...z.txt, h: z.txt.h - 6 * u }, { kicker: 'pill', head: 7.2 * u, headLines: 3, rows: 'none', sub: 3.1 * u, subLines: 3, anchor: 'middle', ctaBg: pal.ink, ctaFg: pal.bg });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: z.txt.x + z.txt.w } : {});
}

/** Countdown promo: discount starburst, title, DD/HH/MM tiles, CTA. */
export function w4aCountdown(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(rad(0.5, 0.35, 1, pal.bg2, pal.bg));
  c.path(0, 0, W, H, A.confetti(W, H, r, 40, 1.4 * u), withAlpha(pal.accent2, 0.5), 'Confetti');
  const S = F.wide ? H * 0.56 : Math.min(W * 0.42, H * 0.28);
  const sx = F.wide ? W - M - S : W - M - S + 2 * u, sy = F.wide ? (H - S) / 2 - 4 * u : M - 2 * u;
  c.path(sx, sy, S, S, K.starD(S, S, 18, 0.82), pal.accent, 'Starburst', { rot: 8 });
  const off = c.text(k.off ?? '30%', { x: sx + S * 0.12, y: 0, w: S * 0.76, size: S * 0.26, role: 'num', name: 'Discount', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  K.centerY(off, sy + S * 0.44);
  const ol = c.text(lb(k, 'off', 'OFF'), { x: sx + S * 0.2, y: off.y + off.h, w: S * 0.6, size: S * 0.1, role: 'label', name: 'Off label', color: pal.onAccent, align: 'center', maxLines: 1 });
  void ol;
  const tb = F.wide ? { x: M, y: M, w: W - S - 3 * M, h: H * 0.5 } : { x: M, y: M, w: W - S - 2 * M - 2 * u, h: S + 2 * u };
  tblock(c, F.wide ? { ...k, cta: undefined } : { ...k, sub: undefined, cta: undefined }, tb, { kicker: 'pill', head: 7.6 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'top' : 'middle' });
  const parts = (k.labels?.count ?? '02|14|36').split('|');
  const names = (k.labels?.units ?? 'DAYS|HOURS|MINS').split('|');
  const cw = F.wide ? 15 * u : F.tall ? 20 * u : 16 * u;
  const cy0 = F.wide ? H * 0.56 : Math.max(M + S + 6 * u, H * 0.4);
  const cx0 = F.wide ? M : (W - (cw * 3 + 6 * u)) / 2;
  parts.forEach((p, i) => {
    const x = cx0 + i * (cw + 3 * u);
    c.rect(x, cy0, cw, cw * 1.1, pal.ink, 'Count tile', { radius: 1.6 * u });
    c.rect(x, cy0 + cw * 0.55 - 0.15 * u, cw, 0.3 * u, withAlpha(pal.bg, 0.25), 'Tile seam');
    const n = c.text(p, { x, y: 0, w: cw, size: cw * 0.46, role: 'num', name: 'Count', color: pal.bg, align: 'center', maxLines: 1, lineH: 1 });
    K.centerY(n, cy0 + cw * 0.5);
    label(c, names[i] ?? '', x, cy0 + cw * 1.1 + 1.4 * u, Math.max(2.2 * u, c.minFont), pal.muted, { w: cw, align: 'center', name: 'Count unit' });
  });
  const ry = cy0 + cw * 1.1 + 8 * u;
  const restK = { ...k, kicker: undefined, head: '', sub: undefined };
  void restK;
  const rows = [k.date && { icon: 'lucide:calendar', text: k.date }, k.place && { icon: 'lucide:store', text: k.place }, k.web && { icon: 'lucide:globe', text: k.web }].filter(Boolean) as { icon: string; text: string }[];
  const rx = F.wide ? cx0 + 3 * (cw + 3 * u) + 3 * u : W / 2 - 25 * u, rw = F.wide ? W - S - 2 * M - rx : 50 * u;
  c.fitStack((s) => [
    F.tall && k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * F.ts * s, name: 'Subheading', color: pal.muted, maxLines: 3, align: 'center' }) : null,
    rows.length ? iconList(c, rows, { x: rx, y: 0, w: rw, size: 2.8 * u * F.ts, color: pal.ink, iconColor: pal.accent, gap: 1 * u }).objs : null,
    k.cta ? pill(c, k.cta, { x: F.wide ? rx : W / 2, y: 0, size: 3 * u * F.ts, bg: pal.accent, color: pal.onAccent, anchor: F.wide ? 'left' : 'center', name: 'Call to action', maxW: F.wide ? rw : W - 2 * M }) : null,
  ], F.wide ? { y0: cy0, y1: cy0 + cw * 1.1 + 6 * u, gap: (s) => [2.4 * u * s], anchor: 'middle' } : { y0: ry, y1: H - M - 6 * u, gap: (s) => [3 * u * s, 3 * u * s], anchor: 'top' });
  foot(c, k, H - M * 0.8 - 2 * u, { noRight: true });
}

/** Stat grid: 2x2 big-number tiles with icons (marketing facts). */
export function w4aStatGrid(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const st = (k.stats ?? []).slice(0, 4);
  const icons = k.icons ?? ['lucide:trending-up', 'lucide:users', 'lucide:mouse-pointer-click', 'lucide:heart'];
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W * 0.36 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.26) }, { kicker: 'pill', head: 7 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top' });
  const gx = F.wide ? W * 0.39 : M, gy = F.wide ? M : hd.bottom + 5 * u, gw = F.wide ? W - gx - M : W - 2 * M, gh = F.wide ? H - 2 * M : H - gy - M - 7 * u;
  const g = 2.4 * u, cw = (gw - g) / 2, ch = (gh - g) / 2;
  st.forEach((s, i) => {
    const x = gx + (i % 2) * (cw + g), y = gy + Math.floor(i / 2) * (ch + g);
    const filled = i === 0 || i === 3;
    const bg = filled ? pal.accent : pal.surface, fg = filled ? pal.onAccent : pal.ink, mu = filled ? pal.onAccent : pal.muted;
    c.rect(x, y, cw, ch, bg, 'Stat tile', { radius: 2 * u, ...(filled ? {} : { stroke: { c: pal.deco, w: 0.3 * u } }) });
    c.icon(icons[i] ?? 'lucide:star', x + cw - 9.4 * u, y + 3.4 * u, 5.4 * u, filled ? pal.onAccent : pal.accent, 'Stat icon');
    const v = c.text(s.v, { x: x + 4 * u, y: 0, w: cw - 15 * u, size: 8.6 * u * F.ts, role: 'num', name: 'Stat value', color: fg, maxLines: 1, lineH: 1 });
    const l = c.text(s.l, { x: x + 4 * u, y: 0, w: cw - 8 * u, size: 2.7 * u * F.ts, name: 'Stat label', color: mu, maxLines: 3 });
    l.y = y + ch - 4 * u - l.h; v.y = l.y - 1.4 * u - v.h;
  });
  if (!F.wide) foot(c, k, H - M * 0.8 - 2 * u);
  else foot(c, k, H - M - 2 * u, { x1: W * 0.36, noRight: true });
}

/** Content calendar: seven day columns with post-type chips. */
export function w4aCalendar(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg2);
  const days = (k.items ?? []).slice(0, 7).map((s) => { const [d, t] = s.split('|'); return { d: d!, t: t ?? '' }; });
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W - 2 * M, h: H * 0.26 } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.2 : 0.24) }, { kicker: 'pill', head: 6.8 * u, headLines: 2, rows: 'none', sub: 3 * u, subLines: 2, anchor: 'top' });
  const vertical = !F.wide;
  const ax = M, ay = hd.bottom + 4 * u, aw = W - 2 * M, ah = H - ay - M - 7 * u;
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.3)];
  const g = 1.4 * u;
  days.forEach((d, i) => {
    const n = days.length;
    const cw = vertical ? aw : (aw - g * (n - 1)) / n, ch = vertical ? (ah - g * (n - 1)) / n : ah;
    const x = vertical ? ax : ax + i * (cw + g), y = vertical ? ay + i * (ch + g) : ay;
    c.rect(x, y, cw, ch, pal.surface, 'Day cell', { radius: 1.4 * u });
    const dc = cols[i % 3]!;
    if (vertical) {
      c.rect(x, y, 16 * u, ch, dc, 'Day band', { radius: 1.4 * u });
      const dl = c.text(d.d, { x, y: 0, w: 16 * u, size: 2.8 * u * F.ts, role: 'label', name: 'Day', color: onColor(dc), align: 'center', maxLines: 1 });
      K.centerY(dl, y + ch / 2);
      const tt = c.text(d.t, { x: x + 19 * u, y: 0, w: cw - 22 * u, size: 3 * u * F.ts, name: 'Post idea', color: pal.ink, maxLines: 2, maxH: ch - 1.5 * u });
      K.centerY(tt, y + ch / 2);
    } else {
      c.rect(x, y, cw, 8 * u, dc, 'Day band', { radius: 1.4 * u });
      const dl = c.text(d.d, { x, y: 0, w: cw, size: 2.4 * u, role: 'label', name: 'Day', color: onColor(dc), align: 'center', maxLines: 1 });
      K.centerY(dl, y + 4 * u);
      c.text(d.t, { x: x + 1.6 * u, y: y + 10 * u, w: cw - 3.2 * u, size: 2.5 * u, name: 'Post idea', color: pal.ink, maxLines: 6, maxH: ch - 12 * u, align: 'center' });
    }
  });
  foot(c, k, H - M * 0.8 - 2 * u);
}

/* ---------------- motivation ---------------- */

/** Big word: outlined echo stack of one word + a short line underneath. */
export function w4aBigWord(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const word = lb(k, 'word', 'BEGIN');
  const n = F.tall ? 5 : F.port ? 4 : 3;
  const avail = H * (F.wide ? 0.62 : F.tall ? 0.56 : 0.58);
  let size = (F.wide ? 22 : 24) * u, lh = 0;
  for (let i = 0; i < 6; i++) {
    const probe = c.text(word, { x: M, y: 0, w: W - 2 * M, size, role: 'head', name: 'Echo word', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.92 });
    lh = probe.h; size = probe.size / (c.fp.head.scale ?? 1); c.drop(probe);
    const tot = lh * ((n - 1) * 0.82 + 1);
    if (tot <= avail) break;
    size *= avail / tot;
  }
  const total = lh * n, top = F.wide ? M : M + 2 * u;
  for (let i = 0; i < n; i++) {
    const solid = i === n - 1;
    const t = c.text(word, { x: M, y: top + i * lh * 0.82, w: W - 2 * M, size, role: 'head', name: solid ? 'Word' : 'Echo word', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.92, ...(solid ? {} : { extra: { hollow: true, stroke: { c: pal.accent, w: 0.3 * u }, opacity: 0.35 + (i / n) * 0.5 } }) });
    c.overlapOk.add(t.id);
  }
  const by = top + (n - 1) * lh * 0.82 + lh + 4 * u;
  void total;
  c.fitStack((s) => [
    c.text(k.quote ?? k.head, { x: M + 4 * u, y: 0, w: W - 2 * M - 8 * u, size: 5.4 * u * s * F.ts, role: 'head', name: 'Line', color: pal.ink, align: 'center', maxLines: 4 }),
    k.author ? c.text(k.author, { x: M, y: 0, w: W - 2 * M, size: 2.7 * u, role: 'label', name: 'Author', color: pal.muted, align: 'center', maxLines: 1 }) : null,
  ], { y0: by, y1: H - M - 6 * u, gap: () => 2.4 * u, anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u);
}

/** Peaks: layered mountains with sun, quote in the sky. */
export function w4aPeaks(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(180, pal.bg, pal.bg2));
  const mh = H * (F.wide ? 0.55 : F.tall ? 0.4 : 0.46);
  const [back, snow, mid, front] = mountains(W, mh);
  c.circle(W * 0.72, H - mh * 0.95, W * (F.wide ? 0.07 : 0.11), pal.accent2, 'Sun');
  c.path(0, H - mh, W, mh, back, mix(pal.accent, pal.bg, 0.45), 'Far range');
  c.path(0, H - mh, W, mh, snow, withAlpha('#ffffff', 0.85), 'Snow cap');
  c.path(0, H - mh, W, mh, mid, mix(pal.accent, pal.bg, 0.15), 'Mid range');
  c.path(0, H - mh, W, mh, front, pal.accent, 'Front range');
  const [pole, fl] = flag(4 * u, 6 * u);
  c.path(W * 0.52 - 0.3 * u, H - mh + mh * 0.05 - 6 * u, 4 * u, 6 * u, pole, pal.ink, 'Flag pole');
  c.path(W * 0.52 - 0.3 * u, H - mh + mh * 0.05 - 6 * u, 4 * u, 6 * u, fl, pal.accent2, 'Flag');
  const t = F.wide ? { x: M, y: M, w: W * 0.6, h: H - mh - M + mh * 0.2 } : { x: M, y: M, w: W - 2 * M, h: H - mh - M - 2 * u };
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.muted, align: F.wide ? 'left' : 'center', maxLines: 1 }) : null,
    c.text(k.quote ?? k.head, { x: t.x, y: 0, w: t.w, size: (F.wide ? 8.4 : 6.8) * u * s * F.ts, role: 'head', name: 'Quote', color: pal.ink, align: F.wide ? 'left' : 'center', maxLines: 5 }),
    k.author ? c.text(k.author, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Author', color: pal.muted, align: F.wide ? 'left' : 'center', maxLines: 1 }) : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [2.4 * u * s, 3 * u * s], anchor: 'middle' });
  const on = onColor(pal.accent, pal.onAccent, pal.ink);
  foot(c, k, H - M * 0.8 - 2 * u, { col: on, mark: on });
}

/** Steps: staircase with a flag on the top step, headline + small steps text. */
export function w4aSteps(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const steps = (k.items ?? []).slice(0, 4);
  const n = Math.max(steps.length, 3);
  const sw = F.wide ? W * 0.5 : W - 2 * M, sh = F.wide ? H * 0.62 : H * (F.tall ? 0.5 : 0.44);
  const sx = F.wide ? W - M - sw : M, sy = H - M - 6 * u - sh;
  c.path(sx, sy, sw, sh, stairs(sw, sh, n), pal.accent, 'Stairs');
  const [pole, fl] = flag(6 * u, 9 * u);
  c.path(sx + sw - sw / n / 2 - 1 * u, sy - 9 * u, 6 * u, 9 * u, pole, pal.ink, 'Flag pole');
  c.path(sx + sw - sw / n / 2 - 1 * u, sy - 9 * u, 6 * u, 9 * u, fl, pal.accent2, 'Flag');
  steps.forEach((s, i) => {
    const x = sx + (i / n) * sw, y = sy + sh - ((i + 1) / n) * sh;
    const t = c.text(s, { x: x + 1.5 * u, y: y + 1.5 * u, w: sw / n - 3 * u, size: 2.5 * u * F.ts, role: 'label', name: 'Step', color: pal.onAccent, maxLines: 3, maxH: ((i + 1) / n) * sh - 3 * u });
    void t;
  });
  const t = F.wide ? { x: M, y: M, w: W - sw - 3 * M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: sy - M - 12 * u };
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(K.rich(k.quote ?? k.head, pal.accent).plain, { x: t.x, y: 0, w: t.w, size: 9.4 * u * s * F.ts, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4, ...(K.rich(k.quote ?? k.head, pal.accent).runs ? { runs: K.rich(k.quote ?? k.head, pal.accent).runs } : {}) }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3.2 * u * s * F.ts, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [2 * u * s, 2.6 * u * s], anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u);
}

/** Affirmations: grid paper card with checkboxes, script title. */
export function w4aAffirm(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg2);
  const cx = M, cyy = M, cw = W - 2 * M, ch = H - 2 * M - 6 * u;
  c.rect(cx, cyy, cw, ch, pal.surface, 'Paper', { radius: 1.6 * u, shadow: shadow(withAlpha('#000000', 0.12), 0, 0.8 * u, 3 * u) });
  c.path(cx, cyy, cw, ch, gridLines(cw, ch, 4.5 * u, 0.12 * u), withAlpha(pal.accent, 0.16), 'Grid paper');
  c.rect(cx + cw * 0.38, cyy - 2 * u, cw * 0.24, 4.4 * u, withAlpha(pal.accent2, 0.75), 'Tape', { rot: -2 });
  const items = (k.items ?? []).slice(0, F.tall ? 6 : 5);
  const p = 7 * u;
  const hd = c.fitStack((s) => [
    c.text(k.head, { x: cx + p, y: 0, w: cw - 2 * p, size: 9 * u * s * F.ts, role: 'script', name: 'Title', color: pal.accent, align: F.wide ? 'left' : 'center', maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: cx + p, y: 0, w: cw - 2 * p, size: 3 * u * s, name: 'Subheading', color: pal.muted, align: F.wide ? 'left' : 'center', maxLines: 2 }) : null,
  ], { y0: cyy + p, y1: cyy + ch * (F.wide ? 0.34 : 0.3), gap: () => 1.6 * u, anchor: 'middle' });
  const ly0 = hd.bottom + 4 * u, ly1 = cyy + ch - p;
  const cols = F.wide ? 2 : 1, per = Math.ceil(items.length / cols), rh = (ly1 - ly0) / per, colW = (cw - 2 * p) / cols;
  items.forEach((it, i) => {
    const col = Math.floor(i / per), row = i % per;
    const x = cx + p + col * colW, y = ly0 + row * rh;
    const b = Math.min(5 * u, rh * 0.5);
    c.rect(x, y + (rh - b) / 2, b, b, pal.surface, 'Checkbox', { radius: 0.8 * u, stroke: { c: pal.ink, w: 0.35 * u } });
    if (i < Number(k.labels?.checked ?? '2')) c.path(x - 0.4 * u, y + (rh - b) / 2 - 1 * u, b * 1.2, b * 1.2, checkD(b * 1.2, b * 1.2), pal.accent, 'Check');
    const t = c.text(it, { x: x + b + 3 * u, y: 0, w: colW - b - 5 * u, size: 4.1 * u * F.ts, name: 'Affirmation', color: pal.ink, maxLines: 2, maxH: rh - 1 * u });
    K.centerY(t, y + rh / 2);
  });
  foot(c, k, H - M * 0.6 - 2 * u);
}

/** Torn paper quote: coloured background, torn sheet with tape, serif quote, author. */
export function w4aQuoteTorn(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(lin(150, pal.accent, mix(pal.accent, '#000000', 0.2)));
  c.path(0, 0, W, H, A.dotGrid(W, H, Math.round(W / (4 * u)), Math.round(H / (4 * u)), 0.25 * u), withAlpha(pal.onAccent, 0.14), 'Dots');
  const pw = F.wide ? W * 0.62 : W - 2 * M - 4 * u, phh = F.wide ? H * 0.72 : H * (F.tall ? 0.44 : 0.62);
  const px = (W - pw) / 2, py = (H - phh) / 2 - 2 * u;
  c.path(px + 1 * u, py + 1.4 * u, pw, phh, torn(pw, phh, r, 1.6 * u), withAlpha('#000000', 0.18), 'Paper shadow', { rot: -1.5 });
  c.path(px, py, pw, phh, torn(pw, phh, r, 1.6 * u), '#fbf8f1', 'Torn paper', { rot: -1.5 });
  c.rect(px - 2 * u, py - 1 * u, 14 * u, 4 * u, withAlpha(pal.accent2, 0.8), 'Tape', { rot: -32 });
  c.rect(px + pw - 12 * u, py + phh - 3 * u, 14 * u, 4 * u, withAlpha(pal.accent2, 0.8), 'Tape', { rot: -32 });
  const ink = '#1c1917', mu = '#57534e';
  c.fitStack((s) => [
    c.text(k.quote ?? k.head, { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 7.2 * u * s * F.ts, role: 'head', name: 'Quote', color: ink, align: 'center', maxLines: 7 }),
    c.rect(px + pw / 2 - 5 * u, 0, 10 * u, 0.5 * u, pal.accent, 'Rule'),
    k.author ? c.text(k.author, { x: px + 8 * u, y: 0, w: pw - 16 * u, size: 2.8 * u, role: 'label', name: 'Author', color: mu, align: 'center', maxLines: 2 }) : null,
  ], { y0: py + 7 * u, y1: py + phh - 7 * u, gap: () => 3 * u, anchor: 'middle' });
  const on = onColor(pal.accent, pal.onAccent, pal.ink);
  foot(c, k, H - M * 0.7 - 2 * u, { col: on, mark: on });
  void rrect;
}
