/**
 * W6-J LinkedIn posts I (1200 x 1200): editorial insight note, annotated trend chart, milestone seal + timeline,
 * speaker card, new-role announcement, 2 x 2 framework matrix, numbered listicle, myth vs fact. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, circ, NONE, ak, sj, gj, tt, rich, bt, lockup, end, grain, hair, vhair, badge, byline, pic,
  smooth, chartPts, areaD, ribbon, gridD, laurel, arrowD, irows6, push, on, parts, lbl, spark, deep, qmarkD, type Pt,
} from './w6j-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Editorial insight: issue label, giant hollow numeral, headline with italic accent words, byline + read-more. */
export function j6Insight(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(grain(c, t.ink, 1100, 0.05), E('fade', 0, 600));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.4 }), E('fade', 0, 500));
  an(tt(c, k.date, { x: W / 2, y: g.M + 1 * u, w: W / 2 - g.M, size: 2.3, face: s.y.l, color: t.muted, name: 'Issue label', align: 'right', lines: 1 }), E('fade', 100, 500));
  an(hair(c, g.M, g.M + 7.5 * u, g.w, t.line, 'Top rule'), E('wipe', 200, 700));
  const num = tt(c, k.off, { x: W * 0.36, y: g.M + 6 * u, w: W * 0.64 - g.M + 2 * u, size: 48, face: s.y.h, color: t.accent, name: 'Issue numeral', align: 'right', lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.accent, 0.55), w: Math.max(2, 0.2 * u) } } });
  if (num) { c.overlapOk.add(num.id); an(num, E('fade', 300, 1200)); }
  const kick = tt(c, k.kicker, { x: g.M, y: H * 0.36, w: g.w * 0.7, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  an(kick, E('fade', 500, 500));
  const head = rich(c, k.head, { x: g.M, y: bt(kick, H * 0.36) + 2.2 * u, w: g.w * 0.92, size: 8.2, face: s.y.h, color: t.ink, name: 'Headline', lines: 4, maxH: H * 0.3 }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 700, 800));
  const sub = tt(c, k.sub, { x: g.M, y: bt(head, H * 0.6) + 3 * u, w: g.w * 0.78, size: 2.9, face: s.y.b, color: t.muted, name: 'Subheading', lines: 3 });
  an(sub, E('fade', 1100, 600));
  const fy = H - g.M - 9 * u;
  an(hair(c, g.M, fy - 3 * u, g.w, t.line, 'Footer rule'), E('wipe', 1300, 600));
  an(byline(c, s, k.name, k.role, g.M, fy, g.w * 0.6, { D: 9 }).objs, E('fade', 1400, 600));
  const cta = tt(c, k.cta, { x: W / 2, y: fy + 3 * u, w: W / 2 - g.M - 5 * u, size: 2.5, face: s.y.l, color: ak(s), name: 'Read more', align: 'right', lines: 1 });
  if (cta) {
    an(cta, E('fade', 1600, 500));
    an(c.path(W - g.M - 3.6 * u, cta.y + cta.h / 2 - 1.2 * u, 3.6 * u, 2.4 * u, arrowD(3.6 * u, 2.4 * u, 0.22), ak(s), 'Arrow'), E('pan', 1700, 500), loop('float', 2400));
  }
  end(c, k, 7000);
}

/** Annotated trend chart: badge, headline, chart card with big value, area + line, end marker, axis labels. */
export function j6Chart(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(badge(c, s, k.kicker, g.M, g.M, { bg: t.accent }), E('pop', 0, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.M + 0.6 * u, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 }), E('fade', 100, 500));
  const head = rich(c, k.head, { x: g.M, y: g.M + 8 * u, w: g.w * 0.9, size: 6.4, face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: 24 * u }, { color: push(t.accent, t.bg, 3) });
  an(head, E('rise', 300, 700));
  const cy = bt(head, g.M + 30 * u) + 4 * u, ch = H - g.M - 6 * u - cy;
  const card = c.rect(g.M, cy, g.w, ch, t.surface, 'Chart card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', t.dark ? 0.3 : 0.08), x: 0, y: 0.8 * u, blur: 3 * u } });
  an(card, E('rise', 500, 700));
  const P = 4.5 * u, ix = g.M + P, iw = g.w - 2 * P;
  const st0 = k.stats?.[0];
  const val = tt(c, st0?.v, { x: ix, y: cy + P, w: iw * 0.5, size: 10, face: s.y.h, color: on(t.surface, push(t.accent, t.surface, 3), 3), name: 'Key figure', lines: 1 });
  an(val, E('rise', 800, 700));
  an(tt(c, st0?.l, { x: ix, y: bt(val, cy + P) + 0.6 * u, w: iw * 0.55, size: 2.5, face: s.y.b, color: on(t.surface, t.muted), name: 'Key figure label', lines: 2 }), E('fade', 1000, 500));
  const st1 = k.stats?.[1];
  if (st1) {
    const v2 = tt(c, st1.v, { x: ix + iw * 0.6, y: cy + P + 1 * u, w: iw * 0.4, size: 4.6, face: s.y.h, color: on(t.surface, t.ink), name: 'Second figure', align: 'right', lines: 1 });
    an(v2, E('rise', 1000, 600));
    an(tt(c, st1.l, { x: ix + iw * 0.6, y: bt(v2, cy + P) + 0.4 * u, w: iw * 0.4, size: 2.3, face: s.y.b, color: on(t.surface, t.muted), name: 'Second label', align: 'right', lines: 2 }), E('fade', 1100, 500));
  }
  const ax = (k.items ?? []).slice(0, 6);
  const gy = cy + ch * 0.42, gh = cy + ch - P - 4 * u - gy;
  an(c.path(ix, gy, iw, gh, gridD(iw, gh, 1, 3, Math.max(1.5, 0.1 * u)), withAlpha(on(t.surface, t.ink), 0.1), 'Chart grid'), E('fade', 900, 600));
  const raw = parts(lbl(k, 'series', '0.22,0.3,0.27,0.42,0.38,0.55,0.62,0.58,0.74,0.86'), ',').map(Number).filter((x) => !Number.isNaN(x));
  const pts = chartPts(raw, iw, gh * 0.92).map(([x, y]) => [x, y + gh * 0.08] as Pt);
  const area = c.path(ix, gy, iw, gh, areaD(pts, iw, gh), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(t.accent, 0.35) }, { o: 1, c: withAlpha(t.accent, 0) }] }, 'Chart area');
  an(area, E('wipe', 1200, 1200));
  an(c.path(ix, gy, iw, gh, ribbon(pts.flatMap((p, i) => i < pts.length - 1 ? sample(p, pts[i + 1]!, pts[i - 1] ?? p, pts[i + 2] ?? pts[i + 1]!) : [p]), Math.max(3, 0.55 * u)), t.accent, 'Trend line'), E('wipe', 1200, 1200));
  const last = pts[pts.length - 1]!;
  an(c.circle(ix + last[0], gy + last[1], 1.5 * u, t.accent, 'End marker', { stroke: { c: t.surface, w: Math.max(2, 0.5 * u) } }), E('pop', 2300, 500), loop('pulse', 1600));
  ax.forEach((a, i) => an(tt(c, a, { x: ix + (i / Math.max(1, ax.length - 1)) * iw - 6 * u, y: cy + ch - P - 2.8 * u, w: 12 * u, size: 2.3, face: s.y.b, color: on(t.surface, t.muted), name: `Axis ${i + 1}`, align: i === 0 ? 'left' : i === ax.length - 1 ? 'right' : 'center', lines: 1, ...(i === 0 ? {} : {}) }), E('fade', 1400 + i * 60, 400)));
  for (const o of c.page.objects.filter((o) => o.name?.startsWith('Axis'))) { if (o.x < ix) o.x = Math.round(ix * 100) / 100; if (o.x + o.w > ix + iw) o.x = Math.round((ix + iw - o.w) * 100) / 100; }
  an(tt(c, k.note ?? 'Sample data for illustration.', { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footnote', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}
/** Sample a catmull segment into points (for a ribbon that follows the smooth line). */
function sample(p1: Pt, p2: Pt, p0: Pt, p3: Pt): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < 8; i++) {
    const tt2 = i / 8, t2 = tt2 * tt2, t3 = t2 * tt2;
    const f = (a: number, b: number, c0: number, d: number) => 0.5 * (2 * b + (-a + c0) * tt2 + (2 * a - 5 * b + 4 * c0 - d) * t2 + (-a + 3 * b - 3 * c0 + d) * t3);
    out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  return out;
}
void smooth;

/** Milestone: laurel seal around a big number, headline, thank-you line and a timeline of years. */
export function j6Milestone(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.32, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an(lockup(c, k.brand, W / 2, g.M, t.ink, s, { size: 2.4, align: 'center' }), E('fade', 0, 500));
  const D = 38 * u, sx = W / 2 - D / 2, sy = g.M + 7 * u;
  const ly = H - g.M - 10 * u;
  an(c.path(sx, sy, D, D, laurel(D, 9), t.accent, 'Laurel'), E('fade', 200, 1000));
  an(c.circle(W / 2, sy + D * 0.5, D * 0.3, NONE, 'Seal ring', { stroke: { c: withAlpha(t.accent, 0.6), w: Math.max(2, 0.25 * u) } }), E('pop', 300, 700));
  const num = tt(c, k.off, { x: sx + D * 0.22, y: 0, w: D * 0.56, size: 13, face: s.y.h, color: push(t.accent, t.bg, 3), name: 'Milestone number', align: 'center', lines: 1 });
  if (num) { num.y = Math.round((sy + D * 0.46 - num.h / 2) * 100) / 100; an(num, E('pop', 500, 700)); }
  an(tt(c, k.kicker, { x: sx, y: sy + D * 0.46 + 6.5 * u, w: D, size: 2.3, face: s.y.l, color: t.muted, name: 'Seal label', align: 'center', lines: 1 }), E('fade', 700, 500));
  const head = rich(c, k.head, { x: g.M + 4 * u, y: sy + D + 3 * u, w: g.w - 8 * u, size: 6.2, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2, maxH: 15 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 900, 700));
  const sy2 = bt(head, sy + D) + 1.6 * u;
  const sub = tt(c, k.sub, { x: g.M + 8 * u, y: sy2, w: g.w - 16 * u, size: 2.7, face: s.y.b, color: t.muted, name: 'Subheading', align: 'center', lines: 2, maxH: ly - 7.5 * u - sy2 });
  an(sub, E('fade', 1100, 600));
  const its = (k.items ?? []).slice(0, 4);
  if (its.length) {
    an(c.rect(g.M, ly, g.w, Math.max(2, 0.25 * u), withAlpha(t.ink, 0.25), 'Timeline'), E('wipe', 1200, 900));
    const step = g.w / its.length;
    its.forEach((it, i) => {
      const [yr, txt] = parts(it);
      const x = g.M + step * i + step / 2;
      const last = i === its.length - 1;
      an(c.circle(x, ly + 0.12 * u, last ? 1.6 * u : 1.1 * u, last ? t.accent : t.bg, `Timeline dot ${i + 1}`, { stroke: { c: last ? t.accent : withAlpha(t.ink, 0.5), w: Math.max(2, 0.25 * u) } }), E('pop', 1400 + i * 150, 400));
      const a = tt(c, yr, { x: x - step / 2, y: ly - 5.4 * u, w: step, size: 2.8, face: { ...s.y.b, weight: 700 }, color: last ? push(t.accent, t.bg, 4.5) : t.ink, name: `Year ${i + 1}`, align: 'center', lines: 1 });
      const b = tt(c, txt, { x: x - step / 2 + 1 * u, y: ly + 3 * u, w: step - 2 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Step ${i + 1}`, align: 'center', lines: 2 });
      an([a, b].filter(Boolean) as Obj[], E('fade', 1500 + i * 150, 500));
    });
  }
  end(c, k, 8000);
}

/** Speaker card: colour panel with portrait frame + name, event title, detail rows, event footer. */
export function j6Speaker(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const pw = W * 0.42, pc = deep(t.accent);
  an(c.rect(0, 0, pw, H, pc, 'Speaker panel'), E('pan', 0, 800));
  an(c.path(0, H * 0.62, pw, H * 0.38, gridD(pw, H * 0.38, 6, 4, Math.max(1.5, 0.1 * u)), withAlpha(t.onAccent, 0.14), 'Panel grid'), E('fade', 300, 800));
  const fw = pw - 2 * g.M, fh = fw * 1.18, fy = g.M + 9 * u;
  an(c.rect(g.M + 2 * u, fy + 2 * u, fw, fh, withAlpha(t.onAccent, 0.22), 'Frame shadow', { radius: 1.6 * u }), E('rise', 200, 700));
  an(pic(c, k, 0, g.M, fy, fw, fh, { radius: 1.6 * u, name: 'Speaker photo' }), E('rise', 300, 800));
  const oc = on(pc, t.onAccent);
  an(badge(c, s, k.kicker, g.M, g.M, { bg: oc }), E('pop', 100, 500));
  const nm = tt(c, k.name, { x: g.M, y: fy + fh + 4 * u, w: fw, size: 4, face: s.y.h, color: oc, name: 'Speaker name', lines: 2 });
  an(nm, E('rise', 600, 600));
  an(tt(c, k.role, { x: g.M, y: bt(nm, fy + fh) + 1 * u, w: fw, size: 2.4, face: s.y.b, color: oc, name: 'Speaker role', lines: 2 }), E('fade', 800, 500));
  const rx = pw + 6 * u, rw = W - rx - g.M;
  const kick = tt(c, k.brand, { x: rx, y: g.M + 0.6 * u, w: rw, size: 2.4, face: s.y.l, color: ak(s), name: 'Event name', lines: 2 });
  an(kick, E('fade', 400, 500));
  const head = rich(c, k.head, { x: rx, y: bt(kick, g.M) + 6 * u, w: rw, size: 6.2, face: s.y.h, color: t.ink, name: 'Talk title', lines: 4, maxH: 34 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 700, 700));
  const sub = tt(c, k.sub, { x: rx, y: bt(head, H * 0.4) + 2.4 * u, w: rw, size: 2.7, face: s.y.b, color: t.muted, name: 'Talk summary', lines: 4 });
  an(sub, E('fade', 1000, 500));
  const y2 = Math.max(bt(sub, H * 0.55) + 5 * u, H * 0.6);
  an(hair(c, rx, y2 - 2.5 * u, rw, t.line, 'Details rule'), E('wipe', 1100, 600));
  irows6(c, s, [['calendar', k.date], ['clock', k.time], ['map-pin', k.place]], rx, y2, rw, { size: 2.7, icol: ak(s), delay: 1200 });
  an(tt(c, k.web, { x: rx, y: H - g.M - 3 * u, w: rw, size: 2.4, face: s.y.l, color: t.ink, name: 'Website', lines: 1 }), E('fade', 1700, 500));
  end(c, k, 7500);
}

/** New role: script kicker, big serif headline, old → new role chips with arrow, sparkles, byline. */
export function j6Role(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  for (let i = 0; i < 4; i++) an(c.circle(W / 2, H * 1.05, W * (0.36 + i * 0.16), NONE, `Arc ${i + 1}`, { stroke: { c: withAlpha(t.accent, 0.18 - i * 0.03), w: Math.max(2, 0.18 * u) } }), E('fade', i * 120, 900));
  [[0.16, 0.2, 5], [0.84, 0.16, 3.4], [0.9, 0.42, 2.4], [0.1, 0.48, 2.8]].forEach(([x, y, sz], i) => an(c.path(W * x! - sz! * u / 2, H * y! - sz! * u / 2, sz! * u, sz! * u, spark(sz! * u), withAlpha(t.accent, 0.8), `Sparkle ${i + 1}`), E('pop', 400 + i * 120, 500), i === 0 ? loop('breathe', 2600) : undefined));
  an(lockup(c, k.brand, W / 2, g.M, t.muted, s, { size: 2.3, align: 'center' }), E('fade', 0, 500));
  const scr = tt(c, k.kicker, { x: g.M, y: H * 0.17, w: g.w, size: 7, face: s.y.s, color: push(t.accent, t.bg, 3), name: 'Script kicker', align: 'center', lines: 1 });
  an(scr, E('fade', 300, 700));
  const head = rich(c, k.head, { x: g.M, y: bt(scr, H * 0.2) + 1 * u, w: g.w, size: 8.6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 3, maxH: 30 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 500, 800));
  const [from, to] = parts(k.items?.[0]);
  const cy0 = bt(head, H * 0.5) + 7 * u;
  const ch = 13 * u, cw = g.w * 0.42;
  const card = (x: number, title: string | undefined, sub: string | undefined, hi: boolean, d: number, n: string) => {
    const bg = hi ? t.accent : t.surface;
    const r = c.rect(x, cy0, cw, ch, bg, `${n} card`, { radius: 1.8 * u, ...(hi ? {} : { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } }) });
    const a = tt(c, title, { x: x + 3 * u, y: cy0 + 2.6 * u, w: cw - 6 * u, size: 2.9, face: { ...s.y.b, weight: 700 }, color: on(bg, hi ? t.onAccent : t.ink), name: `${n} role`, lines: 1 });
    const b = tt(c, sub, { x: x + 3 * u, y: bt(a, cy0 + 6 * u) + 0.6 * u, w: cw - 6 * u, size: 2.3, face: s.y.b, color: on(bg, hi ? t.onAccent : t.muted), name: `${n} company`, lines: 1 });
    an([r, a, b].filter(Boolean) as Obj[], E(hi ? 'pop' : 'fade', d, 600));
  };
  const [f1, f2] = parts(from, '@'), [t1, t2] = parts(to, '@');
  card(g.M, f1, f2, false, 900, 'Previous');
  card(W - g.M - cw, t1, t2, true, 1300, 'New');
  an(c.path(W / 2 - 4 * u, cy0 + ch / 2 - 2 * u, 8 * u, 4 * u, arrowD(8 * u, 4 * u, 0.2), t.ink, 'Arrow'), E('pan', 1100, 500));
  const sub = tt(c, k.sub, { x: g.M + 4 * u, y: cy0 + ch + 5 * u, w: g.w - 8 * u, size: 2.8, face: s.y.b, color: t.muted, name: 'Thanks line', align: 'center', lines: 3, maxH: H - g.M - 12 * u - (cy0 + ch + 5 * u) });
  an(sub, E('fade', 1600, 600));
  const by = byline(c, s, k.name, k.role, 0, H - g.M - 8 * u, W * 0.5, { D: 8 });
  const bw = Math.max(0, ...by.objs.map((o) => o.x + o.w));
  for (const o of by.objs) o.x = Math.round((o.x + W / 2 - bw / 2) * 100) / 100;
  an(by.objs, E('fade', 1800, 500));
  end(c, k, 7500);
}

/** 2 x 2 framework: headline, axis arrows + labels, four quadrants (one highlighted) with titles and notes. */
export function j6Matrix(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 0, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 }), E('fade', 0, 500));
  const head = rich(c, k.head, { x: g.M, y: g.M + 5 * u, w: g.w, size: 6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2, maxH: 15 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const top = bt(head, g.M + 20 * u) + 6 * u, ax = g.M + 5 * u, bot = H - g.M - 5 * u;
  const gw = W - g.M - ax, gh = bot - top, qw = gw / 2, qh = gh / 2;
  const [xl, yl] = parts(lbl(k, 'axes', 'Effort|Impact'));
  const hi = Number(lbl(k, 'hi', '1'));
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    const [ti, de] = parts(it);
    const x = ax + (i % 2) * qw, y = top + Math.floor(i / 2) * qh;
    const on2 = i === hi;
    const bg = on2 ? deep(t.accent) : i % 3 === 0 ? t.surface : mix(t.surface, t.bg, 0.5);
    const r = c.rect(x + 0.6 * u, y + 0.6 * u, qw - 1.2 * u, qh - 1.2 * u, bg, `Quadrant ${i + 1}`, { radius: 1.4 * u });
    const n = tt(c, `0${i + 1}`, { x: x + 3 * u, y: y + 3 * u, w: 10 * u, size: 2.3, face: s.y.l, color: on(bg, on2 ? t.onAccent : t.muted), name: `Quadrant ${i + 1} index`, lines: 1 });
    const a = tt(c, ti, { x: x + 3 * u, y: y + qh * 0.42, w: qw - 6 * u, size: 4, face: s.y.h, color: on(bg, on2 ? t.onAccent : t.ink, 3), name: `Quadrant ${i + 1} title`, lines: 2 });
    const b = tt(c, de, { x: x + 3 * u, y: bt(a, y + qh * 0.6) + 1 * u, w: qw - 6 * u, size: 2.3, face: s.y.b, color: on(bg, on2 ? t.onAccent : t.muted), name: `Quadrant ${i + 1} note`, lines: 3, maxH: y + qh - 3 * u - (bt(a, y + qh * 0.6) + 1 * u) });
    an([r, n, a, b].filter(Boolean) as Obj[], E(on2 ? 'pop' : 'fade', 600 + i * 220, 600), on2 ? loop('breathe', 3000) : undefined);
  });
  an(c.rect(ax - 2.2 * u, top, Math.max(2, 0.3 * u), gh, t.ink, 'Y axis'), E('wipe', 400, 600));
  an(c.path(ax - 3.2 * u, top - 2.2 * u, 2.3 * u, 2.2 * u, `M${n1(1.15 * u)} 0L${n1(2.3 * u)} ${n1(2.2 * u)}H0Z`, t.ink, 'Y arrow'), E('fade', 500, 400));
  const yt = tt(c, yl, { x: 0, y: 0, w: gh, size: 2.3, face: s.y.l, color: t.ink, name: 'Y label', align: 'center', lines: 1, extra: { rot: -90 } });
  if (yt) { yt.x = Math.round((ax - 4 * u - gh / 2 - yt.h / 2) * 100) / 100; yt.y = Math.round((top + gh / 2 - yt.h / 2) * 100) / 100; an(yt, E('fade', 600, 400)); }
  an(c.rect(ax, bot + 2 * u, gw, Math.max(2, 0.3 * u), t.ink, 'X axis'), E('wipe', 400, 600));
  an(c.path(W - g.M, bot + 2 * u - 1 * u, 2.2 * u, 2.3 * u, `M0 0L${n1(2.2 * u)} ${n1(1.15 * u)}L0 ${n1(2.3 * u)}Z`, t.ink, 'X arrow'), E('fade', 500, 400));
  an(tt(c, xl, { x: ax, y: bot + 3 * u, w: gw, size: 2.3, face: s.y.l, color: t.ink, name: 'X label', align: 'right', lines: 1 }), E('fade', 600, 400));
  end(c, k, 7500);
}

/** Numbered listicle: giant count numeral, headline beside it, numbered rows separated by rules, brand footer. */
export function j6List(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const num = tt(c, k.off, { x: g.M - 1 * u, y: g.M - 4 * u, w: 34 * u, size: 34, face: s.y.h, color: push(t.accent, t.bg, 3), name: 'Count numeral', lines: 1 });
  if (num) { c.hug(num); an(num, E('pop', 0, 700)); }
  const hx = num ? num.x + num.w + 3 * u : g.M;
  const head = rich(c, k.head, { x: hx, y: g.M + 2 * u, w: W - g.M - hx, size: 5.8, face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: (num?.h ?? 26 * u) - 4 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 300, 700));
  const y0 = Math.max(bt(num, 0) - 2 * u, bt(head, 0)) + 4 * u;
  const its = (k.items ?? []).slice(0, 6);
  const fy = H - g.M - 5 * u;
  const rh = (fy - y0 - 2 * u) / Math.max(1, its.length);
  its.forEach((it, i) => {
    const y = y0 + i * rh;
    const [a, b] = parts(it);
    const r = hair(c, g.M, y, g.w, t.line, `Row rule ${i + 1}`);
    const n = tt(c, String(i + 1).padStart(2, '0'), { x: g.M, y: y + rh * 0.24, w: 9 * u, size: 2.6, face: s.y.l, color: ak(s), name: `Row ${i + 1} number`, lines: 1 });
    const tx = tt(c, a, { x: g.M + 10 * u, y: y + rh * 0.18, w: g.w * 0.36, size: 3.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Row ${i + 1} title`, lines: 2, maxH: rh * 0.7 });
    const de = tt(c, b, { x: g.M + 12 * u + g.w * 0.36, y: y + rh * 0.2, w: g.w * 0.64 - 12 * u, size: 2.4, face: s.y.b, color: t.muted, name: `Row ${i + 1} note`, lines: 2, maxH: rh * 0.7 });
    an([r, n, tx, de].filter(Boolean) as Obj[], E('rise', 700 + i * 160, 500));
  });
  an(hair(c, g.M, fy - 1 * u, g.w, t.line, 'Last rule'), E('fade', 700, 400));
  an(tt(c, [k.brand, k.handle].filter(Boolean).join('  ·  '), { x: g.M, y: fy + 1 * u, w: g.w * 0.7, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1700, 400));
  an(tt(c, k.cta, { x: W / 2, y: fy + 1 * u, w: W / 2 - g.M, size: 2.3, face: s.y.l, color: ak(s), name: 'Save cue', align: 'right', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}

/** Myth vs fact: two-tone split, icon discs, labels, statements, verdict bar at the bottom. */
export function j6Myth(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const head = rich(c, k.head, { x: g.M, y: g.M + 5 * u, w: g.w, size: 6, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2, maxH: 16 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 }), E('fade', 0, 500));
  an(head, E('rise', 200, 700));
  const top = bt(head, g.M + 20 * u) + 5 * u, bot = H - g.M - 12 * u, cw = (g.w - 3 * u) / 2;
  const cols: [string, string, string, string, string][] = [
    [lbl(k, 'left', 'Myth'), k.quote ?? '', t.surface, t.ink, 'lucide:x'],
    [lbl(k, 'right', 'Fact'), k.body ?? '', deep(t.accent), t.onAccent, 'lucide:check'],
  ];
  cols.forEach(([lab, txt, bg, ink, ic], i) => {
    const x = g.M + i * (cw + 3 * u);
    const col = on(bg, ink);
    const r = c.rect(x, top, cw, bot - top, bg, `${lab} panel`, { radius: 2 * u, ...(i ? {} : { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } }) });
    const D = 8 * u;
    const d = c.circle(x + 4 * u + D / 2, top + 4 * u + D / 2, D / 2, i ? on(bg, '#ffffff') : withAlpha(t.ink, 0.08), `${lab} disc`);
    const icn = c.icon(ic, x + 4 * u + D * 0.22, top + 4 * u + D * 0.22, D * 0.56, i ? bg : t.ink, `${lab} icon`);
    const l = tt(c, lab, { x: x + 4 * u + D + 2.4 * u, y: top + 4 * u + D / 2 - 1.8 * u, w: cw - D - 9 * u, size: 2.8, face: s.y.l, color: col, name: `${lab} label`, lines: 1 });
    const b = tt(c, txt, { x: x + 4 * u, y: top + 4 * u + D + 5 * u, w: cw - 8 * u, size: 4.2, face: i ? s.y.h : s.y.i, color: col, name: `${lab} statement`, lines: 7, maxH: bot - (top + 4 * u + D + 5 * u) - 4 * u });
    if (b) b.y = Math.round((bot - 4.5 * u - b.h) * 100) / 100;
    const big = c.path(x + cw - 4 * u - 12 * u, top + 4 * u, 12 * u, 7.5 * u, qmarkD(12 * u, 7.5 * u), withAlpha(col, 0.14), `${lab} mark`);
    an([r, big, d, icn, l, b].filter(Boolean) as Obj[], E(i ? 'rise' : 'fade', 600 + i * 600, 700));
  });
  const v = tt(c, k.sub, { x: g.M, y: bot + 3.6 * u, w: g.w * 0.68, size: 2.6, face: s.y.b, color: t.muted, name: 'Verdict', lines: 2 });
  an(v, E('fade', 1700, 500));
  an(tt(c, k.brand, { x: W / 2 + 6 * u, y: bot + 3.8 * u, w: W / 2 - g.M - 6 * u, size: 2.4, face: s.y.l, color: t.ink, name: 'Brand', align: 'right', lines: 1 }), E('fade', 1800, 500));
  end(c, k, 7500);
}
void circ;
