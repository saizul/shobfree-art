/**
 * W4-J SaaS / app / tech product layouts with our own vector device mockups (phone, laptop, browser, tablet, watch)
 * and shape-only UI skeletons: launches, feature announcements, changelog, release, pricing, waitlist, integrations,
 * webinar, multi-device. Adaptive: square, 4:5, story, LinkedIn, 16:9 (X post / web banner).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin, rad } from '../kit.ts';
import { K, L, T, accOn, avatar, brandRow, browser, details, dotsD, fx, hf, lab, laptop, mix, on, parts, phone, pill, plusGrid, pp, readable, ring, rr, soft, stk, tablet, th, uiApp, uiCols, uiDash, uiLanding, vc, watch, withAlpha, arcsD, burst, type Box } from './w4j-kit.ts';

type Mode = 'light' | 'dark' | 'brand' | 'paper';
const mode = (k: Copy, d: Mode): Mode => (k.labels?.mode as Mode) ?? d;

/** Text block + art box split by aspect. */
function zones(c: Ctx, artFrac: number): { text: Box; art: Box; side: boolean } {
  const F = fx(c), u = c.u;
  if (F.wide) {
    const tw = c.W * (1 - artFrac);
    return { side: true, text: { x: F.M, y: F.M + 8 * u, w: tw - F.M - 3 * u, h: c.H - 2 * F.M - 8 * u }, art: { x: tw, y: F.M, w: c.W - tw - F.M * 0.6, h: c.H - F.M } };
  }
  const th_ = c.H * (F.tall ? 0.38 : F.port ? 0.42 : 0.44);
  return { side: false, text: { x: F.M, y: F.M + 8 * u, w: c.W - 2 * F.M, h: th_ - F.M - 6 * u }, art: { x: F.M * 0.5, y: th_ + 2 * u, w: c.W - F.M, h: c.H - th_ - 2 * u } };
}

/** Kicker pill + headline + sub + CTA, fitted in a box. */
function copyBlock(c: Ctx, k: Copy, b: Box, t: ReturnType<typeof th>, o: { align?: 'left' | 'center'; anchor?: 'top' | 'middle' | 'bottom'; head?: number } = {}) {
  const u = c.u, F = fx(c), p = c.pal;
  const al = o.align ?? 'left';
  const ax = al === 'center' ? b.x + b.w / 2 : b.x;
  return stk(c, b.x, b.w, b.y, b.y + b.h, [
    { s: k.head, size: (o.head ?? (F.tall ? 9.5 : F.wide ? 10.5 : 8)) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3.1 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], {
    align: al, anchor: o.anchor ?? 'middle', gap: 1.8 * u,
    extra: () => {
      const out: (Obj | Obj[])[] = [];
      const kb = mix(t.bg, p.accent, t.dark ? 0.3 : 0.14);
      if (k.kicker) out.unshift(pill(c, k.kicker, { x: ax, y: 0, size: Math.max(2.3 * u, c.minFont), bg: kb, color: readable(t.dark ? t.ink : p.accent, kb, 4.7), anchor: al === 'center' ? 'center' : 'left', name: 'Kicker', padY: 0.8 * u }));
      if (k.cta) out.push(pill(c, k.cta, { x: ax, y: 0, size: Math.max(2.6 * u, c.minFont), bg: p.accent, color: p.onAccent, anchor: al === 'center' ? 'center' : 'left', name: 'Call to action' }));
      return out;
    },
  });
}

/** Floating stat card with icon. */
function floatCard(c: Ctx, x: number, y: number, w: number, v: string, l: string, icon: string, acc: string): Obj[] {
  const u = c.u;
  w = Math.max(w, c.minFont * 14);
  const h = Math.max(w * 0.42, c.minFont * 3.2);
  const out: Obj[] = [c.rect(x, y, w, h, '#ffffff', 'Floating card', { radius: h * 0.22, shadow: soft(c, 0.2, 1, 3) })];
  const ic = h * 0.5;
  out.push(c.rect(x + h * 0.22, y + h * 0.25, ic, ic, withAlpha(acc, 0.15), 'Floating card icon bg', { radius: ic * 0.3 }));
  out.push(c.icon(icon, x + h * 0.22 + ic * 0.22, y + h * 0.25 + ic * 0.22, ic * 0.56, readable(acc, '#ffffff', 3.2), 'Floating card icon'));
  const tx = x + h * 0.3 + ic + 1.2 * u, tw = w - (tx - x) - 1.2 * u;
  const a = c.text(v, { x: tx, y: 0, w: tw, size: Math.max(h * 0.3, c.minFont), role: 'head', name: 'Floating card value', color: '#16181d', maxLines: 1 });
  const b = c.text(l, { x: tx, y: 0, w: tw, size: Math.max(h * 0.17, c.minFont), name: 'Floating card label', color: '#4b5058', maxLines: 1 });
  const hh = a.h + b.h;
  a.y = y + h / 2 - hh / 2; b.y = a.y + a.h;
  out.push(a, b);
  return out;
}

/** App launch: two phones with app screens, copy block. */
export function j4LaunchPhone(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(lin(160, t.bg, mix(t.bg, p.accent2, t.dark ? 0.12 : 0.3)));
  c.circle(c.W * 0.78, c.H * 0.7, Math.min(c.W, c.H) * 0.38, withAlpha(p.accent, t.dark ? 0.25 : 0.14), 'Deco glow');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = zones(c, 0.5);
  copyBlock(c, k, z.text, t, { align: z.side ? 'left' : 'center' });
  const ph = Math.min(z.art.h * 0.98, z.art.w * 1.1);
  const pw = ph / 2.04;
  const cx = z.art.x + z.art.w / 2;
  const y0 = z.side ? z.art.y + (z.art.h - ph) / 2 : z.art.y + 2 * u;
  const back = phone(c, cx - pw * 0.05, y0 + ph * 0.08, pw * 0.92, { body: mix(p.ink, '#000000', 0.2), screen: t.dark ? '#111318' : '#ffffff' });
  uiApp(c, back.screen, uiCols(c, t.dark ? '#111318' : '#ffffff'), (lab(k, 'ui2', 'tasks') as 'tasks'));
  const front = phone(c, cx - pw * 0.95, y0, pw, { body: '#16181d' });
  uiApp(c, front.screen, uiCols(c), (lab(k, 'ui', 'chart') as 'chart'));
  if (k.items?.[0]) {
    const [v, l, ic] = parts(k.items[0]);
    floatCard(c, Math.max(F.M * 0.6, cx - pw * 1.55), y0 + ph * 0.55, Math.min(30 * u, c.W * 0.36), v!, l ?? '', ic || 'lucide:sparkles', p.accent);
  }
}

/** Laptop with dashboard + floating KPI cards. */
export function j4LaunchLaptop(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(rad(0.5, 0.9, 0.9, mix(t.bg, p.accent, 0.25), t.bg));
  c.path(0, 0, c.W, c.H, plusGrid(c.W, c.H, 6 * u, 0.6 * u, 0.1 * u), withAlpha(t.ink, 0.08), 'Deco grid');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = zones(c, 0.56);
  copyBlock(c, k, z.text, t, { align: z.side ? 'left' : 'center' });
  const lw = Math.min(z.art.w * 0.92, z.art.h / 0.72);
  const lx = z.art.x + (z.art.w - lw) / 2, ly = z.side ? z.art.y + (z.art.h - lw * 0.68) / 2 : z.art.y + Math.max(2 * u, (z.art.h - lw * 0.68) * (F.tall ? 0.5 : 0.35));
  const lp = laptop(c, lx, ly, lw);
  uiDash(c, lp.screen, uiCols(c));
  const cards = (k.items ?? []).map(parts).slice(0, 2);
  const cw = Math.min(lw * 0.42, 34 * u);
  cards.forEach((cd, i) => {
    const x = i === 0 ? Math.max(F.M * 0.5, lx - cw * 0.25) : Math.min(c.W - F.M * 0.5 - cw, lx + lw - cw * 0.75);
    const y = i === 0 ? ly + lw * 0.06 : ly + lw * 0.42;
    floatCard(c, x, y, cw, cd[0]!, cd[1] ?? '', cd[2] || 'lucide:trending-up', i ? p.accent2 : p.accent);
  });
}

/** Browser window with landing-page skeleton, "live" badge and cursor. */
export function j4LaunchBrowser(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(t.bg);
  c.path(0, c.H * 0.45, c.W, c.H * 0.55, dotsD(c.W, c.H * 0.55, 3.6 * u, 0.3 * u), withAlpha(p.accent, 0.18), 'Deco dots');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = zones(c, 0.55);
  copyBlock(c, k, z.text, t, { align: z.side ? 'left' : 'center' });
  const bw = z.art.w * 0.94, bh = Math.min(z.art.h * 0.86, bw * 0.68);
  const bx = z.art.x + (z.art.w - bw) / 2, by = z.art.y + (z.art.h - bh) / 2;
  const br = browser(c, bx, by, bw, bh, { frame: t.dark ? '#2a2e36' : '#e9ebef' });
  uiLanding(c, br.screen, uiCols(c));
  const [bR, bT] = pill(c, lab(k, 'badge', 'Live now'), { x: bx + bw - 2 * u, y: by - 3 * u, size: Math.max(2.4 * u, c.minFont), bg: p.accent, color: p.onAccent, anchor: 'right', name: 'Live badge' });
  void bR; void bT;
  const cs = 6 * u, cx = bx + bw * 0.32, cy = by + bh * 0.78;
  c.path(cx, cy, cs, cs * 1.3, pp([[0, 0], [cs, cs * 0.8], [cs * 0.55, cs * 0.85], [cs * 0.78, cs * 1.3], [cs * 0.6, cs * 1.36], [cs * 0.38, cs * 0.92], [0, cs * 1.15]]), '#16181d', 'Cursor', { stroke: { c: '#ffffff', w: 0.3 * u } });
}

/** Feature announcement: "What's new" grid of feature cards with icons. */
export function j4FeatureGrid(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(t.bg);
  c.path(c.W - 36 * u, -10 * u, 46 * u, 46 * u, arcsD(46 * u, 5, 0.3 * u), withAlpha(p.accent, 0.3), 'Deco arcs', { rot: 90 });
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.wide ? 0.42 : F.tall ? 0.3 : 0.34), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.6 * u });
  const feats = (k.items ?? []).map(parts).slice(0, 6);
  const cols = F.wide ? Math.min(4, feats.length) : F.tall ? 1 : 2;
  const rowsN = Math.ceil(feats.length / cols);
  const footY = c.H - F.M - (k.web ? 4 : 0) * u;
  const top = head.bottom + 4 * u, gap = 2 * u;
  const cw = (c.W - 2 * F.M - gap * (cols - 1)) / cols, ch = Math.min((footY - 3 * u - top - gap * (rowsN - 1)) / rowsN, F.tall ? 28 * u : 40 * u);
  const offY = Math.max(0, (footY - 3 * u - top - (rowsN * ch + (rowsN - 1) * gap)) / 2);
  feats.forEach((f, i) => {
    const x = F.M + (i % cols) * (cw + gap), y = top + offY + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, t.card, 'Feature card', { radius: 2.4 * u, stroke: { c: t.line, w: 0.15 * u } });
    const ic = Math.min(9 * u, ch * 0.34);
    const horiz = F.tall;
    c.rect(x + 2.6 * u, horiz ? y + ch / 2 - ic / 2 : y + 2.6 * u, ic, ic, i === 0 ? p.accent : withAlpha(p.accent, 0.14), 'Feature icon bg', { radius: ic * 0.3 });
    c.icon(f[0] || 'lucide:sparkles', x + 2.6 * u + ic * 0.22, (horiz ? y + ch / 2 - ic / 2 : y + 2.6 * u) + ic * 0.22, ic * 0.56, i === 0 ? p.onAccent : accOn(c, t.card, 3.2), 'Feature icon');
    const tx = horiz ? x + 4.6 * u + ic : x + 2.6 * u, ty = horiz ? y : y + 4 * u + ic, tw = horiz ? cw - (tx - x) - 2.6 * u : cw - 5.2 * u;
    const box = { y0: ty + (horiz ? 1.6 * u : 0), y1: y + ch - 2 * u };
    c.fitStack((s) => [
      c.text(f[1], { x: tx, y: 0, w: tw, size: Math.max(3.2 * u * s * (F.wide ? 1.3 : 1), c.minFont), role: 'head', name: 'Feature title', color: t.cardInk, maxLines: 2 }),
      f[2] ? c.text(f[2], { x: tx, y: 0, w: tw, size: Math.max(2.5 * u * s * (F.wide ? 1.3 : 1), c.minFont), name: 'Feature text', color: t.cardMuted, maxLines: 4 }) : null,
    ], { y0: box.y0, y1: box.y1, gap: () => 0.8 * u, anchor: horiz ? 'middle' : 'top' });
    if (f[3]) pill(c, f[3], { x: x + cw - 2 * u, y: y + 2 * u, size: Math.max(1.9 * u, c.minFont), bg: p.accent2, color: p.onAccent2 ?? on(p.accent2), anchor: 'right', name: 'Feature badge', padY: 0.6 * u });
  });
  if (k.web) L(c, k.web, F.M, c.H - F.M - 2.4 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Website', 'right');
}

/** Changelog post: version header, typed entries (New / Improved / Fixed). */
export function j4Changelog(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(t.bg);
  c.rect(F.M + 1.3 * u, F.M + 22 * u, 0.25 * u, c.H - 2 * F.M - 26 * u, withAlpha(t.ink, 0.18), 'Timeline rail');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const ver = lab(k, 'version', 'v2.4');
  const vt = c.text(ver, { x: F.M, y: F.M + 9 * u, w: c.W * 0.5, size: 5 * u, role: 'head', name: 'Version', color: p.dark ? p.accent : readable(p.accent2, t.bg, 3.2), maxLines: 1, face: { font: 'jetbrains-mono', weight: 700, lineH: 1.1 } });
  c.hug(vt);
  if (k.date) vc(T(c, k.date, vt.x + vt.w + 3 * u, 0, c.W - 2 * F.M - vt.w - 3 * u, 2.6 * u, t.muted, 'Release date', { role: 'label', maxLines: 1 }), vt.y + vt.h / 2);
  const head = stk(c, F.M + 5 * u, c.W - 2 * F.M - 5 * u, vt.y + vt.h + 2 * u, c.H * 0.4, [
    { s: k.head, size: (F.tall ? 8 : 6.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'top', gap: 1.4 * u });
  const types: Record<string, string> = { new: p.accent, improved: p.accent2, fixed: mix(t.ink, t.bg, 0.4) };
  const ents = (k.items ?? []).map(parts);
  const footY = c.H - F.M - (k.web ? 4 : 0) * u;
  stk(c, F.M, c.W - 2 * F.M, head.bottom + 4 * u, footY - 2 * u, [], {
    anchor: 'middle', gap: (F.tall ? 3.4 : 2.6) * u,
    extra: (s0) => ents.map((e) => {
      const s = s0 * (F.tall ? 1.35 : 1.3);
      const col = types[(e[0] ?? '').toLowerCase()] ?? p.accent;
      const g: Obj[] = [c.circle(F.M + 1.4 * u, 2 * u * s, 1.4 * u, col, 'Entry dot')];
      const [pr, pt] = pill(c, e[0]!, { x: F.M + 5 * u, y: 0, size: Math.max(2 * u * s, c.minFont), bg: col, color: on(col), name: 'Entry type', padY: 0.6 * u });
      g.push(pr, pt);
      const a = c.text(e[1], { x: F.M + 5 * u + pr.w + 2 * u, y: 0, w: c.W - 2 * F.M - 7 * u - pr.w, size: Math.max(3 * u * s, c.minFont), role: 'head', name: 'Entry title', color: t.ink, maxLines: 2 });
      vc(a, pr.y + pr.h / 2);
      if (a.y < 0) { const d = -a.y; a.y = 0; pr.y += d; pt.y += d; }
      g.push(a);
      if (e[2]) g.push(c.text(e[2], { x: F.M + 5 * u + pr.w + 2 * u, y: a.y + a.h + 0.4 * u, w: c.W - 2 * F.M - 7 * u - pr.w, size: Math.max(2.4 * u * s, c.minFont), name: 'Entry text', color: t.muted, maxLines: 3 }));
      return g;
    }),
  });
  if (k.web) L(c, k.web, F.M, c.H - F.M - 2.4 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Website', 'right');
}

/** Release: huge version number with outline echo, orbit rings, highlight list. */
export function j4Release(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'brand'));
  c.bg(t.bg);
  const R = Math.min(c.W, c.H) * 0.5;
  c.path(c.W - R * 1.2, -R * 0.3, R * 1.6, R * 1.6, ring(R * 1.6, 0.3 * u), withAlpha(t.ink, 0.2), 'Orbit ring');
  c.path(c.W - R * 0.95, -R * 0.05, R * 1.1, R * 1.1, ring(R * 1.1, 0.3 * u), withAlpha(t.ink, 0.16), 'Orbit ring');
  c.circle(c.W - R * 0.95 + R * 0.08, R * 0.44, 1.8 * u, t.ink, 'Orbit planet');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, t.dark ? '#ffffff' : p.ink);
  const ver = lab(k, 'version', '3.0');
  const big = (F.wide ? 34 : F.tall ? 42 : 36) * u;
  const echo = c.text(ver, { x: F.M + 2 * u, y: F.M + 7 * u, w: c.W - 2 * F.M, size: big, role: 'head', name: 'Version echo', color: t.ink, maxLines: 1, lineH: 0.9, ...(hf(k) ? { face: hf(k) } : {}), extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.35), w: 0.35 * u } } });
  const vtx = c.text(ver, { x: F.M, y: F.M + 5 * u, w: c.W - 2 * F.M, size: big, role: 'head', name: 'Version', color: t.ink, maxLines: 1, lineH: 0.9, ...(hf(k) ? { face: hf(k) } : {}) });
  c.overlapOk.add(echo.id); c.overlapOk.add(vtx.id);
  const hl = (k.items ?? []).map(parts);
  stk(c, F.M, F.wide ? c.W * 0.6 : c.W - 2 * F.M, vtx.y + vtx.h + 3 * u, c.H - F.M, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.ink, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 7.6 : 6.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2 },
  ], {
    anchor: 'middle', gap: 1.8 * u,
    extra: (s) => {
      const out: (Obj | Obj[])[] = [];
      for (const h of hl) {
        const ic = 4.4 * u * s;
        const a = c.text(h[1], { x: F.M + ic + 2 * u, y: 0, w: c.W - 2 * F.M - ic - 2 * u, size: Math.max(3 * u * s, c.minFont), name: 'Highlight', color: t.ink, maxLines: 2 });
        const g: Obj[] = [c.rect(F.M, a.y + Math.min(a.h, ic * 1.1) / 2 - ic / 2, ic, ic, withAlpha(t.ink, 0.14), 'Highlight icon bg', { radius: ic * 0.3 }), c.icon(h[0] || 'lucide:check', F.M + ic * 0.2, a.y + Math.min(a.h, ic * 1.1) / 2 - ic * 0.3, ic * 0.6, t.ink, 'Highlight icon'), a];
        out.push(g);
      }
      if (k.cta) out.push(pill(c, k.cta, { x: F.M, y: 0, size: Math.max(2.6 * u, c.minFont), bg: t.ink, color: t.bg, name: 'Call to action' }));
      return out;
    },
  });
}

/** Pricing: three tier cards, middle highlighted. items: "Name|price|period|feat;feat;feat" */
export function j4Pricing(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  const doc = c.W > 2000;
  c.bg(lin(180, t.bg, mix(t.bg, p.accent, 0.08)));
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (doc ? 0.26 : F.tall ? 0.28 : 0.3), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 8.4 : 7) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 2.9 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.4 * u, align: 'center' });
  const tiers = (k.items ?? []).map(parts).slice(0, 3);
  const stackV = F.tall;
  const n = tiers.length, gap = 2.2 * u;
  const footY = c.H - F.M - (k.note ? 5 : 0) * u;
  const top = head.bottom + 4 * u, availH = footY - 2 * u - top;
  const cw = stackV ? c.W - 2 * F.M : (c.W - 2 * F.M - gap * (n - 1)) / n;
  const ch = stackV ? (availH - gap * (n - 1)) / n : availH;
  const hiIdx = Math.min(1, n - 1);
  tiers.forEach((tr, i) => {
    const x = stackV ? F.M : F.M + i * (cw + gap), y = stackV ? top + i * (ch + gap) : top;
    const hi = i === hiIdx;
    const bg = hi ? (p.dark ? p.accent : mix(p.ink, '#000000', 0.1)) : '#ffffff';
    const ink = on(bg) === '#ffffff' ? '#ffffff' : '#16181d', mut = readable(on(bg) === '#ffffff' ? '#d6d8de' : '#4b5058', bg, 4.7);
    c.rect(x, y, cw, ch, bg, 'Tier card', { radius: 2.6 * u, shadow: soft(c, hi ? 0.22 : 0.08, 0.8, 2.4), ...(hi ? {} : { stroke: { c: withAlpha('#000000', 0.08), w: 0.15 * u } }) });
    const feats = (tr[3] ?? '').split(';').map((s) => s.trim()).filter(Boolean);
    const pad = 2.6 * u, tx = x + pad, tw = cw - 2 * pad;
    if (stackV) {
      const lw = tw * 0.42;
      stk(c, tx, lw, y + pad, y + ch - pad, [
        { s: tr[0], size: 2.6 * u, role: 'label', color: hi ? (p.dark ? ink : readable(p.accent2, bg, 4.7)) : accOn(c, bg, 4.7), name: 'Tier name' },
        { s: tr[1], size: 8 * u, role: 'head', color: ink, name: 'Tier price', lines: 1 },
        { s: tr[2], size: 2.3 * u, color: mut, name: 'Tier period', lines: 1 },
      ], { anchor: 'middle', gap: 0.6 * u });
      stk(c, tx + lw + 2 * u, tw - lw - 2 * u, y + pad, y + ch - pad, feats.map((f) => ({ s: '•  ' + f, size: 2.6 * u, color: ink, name: 'Tier feature', lines: 1 })), { anchor: 'middle', gap: 0.8 * u });
    } else {
      if (hi) pill(c, lab(k, 'popular', 'Most popular'), { x: x + cw / 2, y: y - 2.2 * u, size: Math.max(1.9 * u, c.minFont), bg: p.accent2, color: p.onAccent2 ?? on(p.accent2), anchor: 'center', name: 'Popular badge', padY: 0.7 * u });
      stk(c, tx, tw, y + pad + (hi ? 1.6 * u : 0), y + ch - pad, [
        { s: tr[0], size: 2.6 * u, role: 'label', color: hi ? (p.dark ? ink : readable(p.accent2, bg, 4.7)) : accOn(c, bg, 4.7), name: 'Tier name' },
        { s: tr[1], size: (F.wide ? 6 : 7) * u, role: 'head', color: ink, name: 'Tier price', lines: 1 },
        { s: tr[2], size: 2.3 * u, color: mut, name: 'Tier period', lines: 1 },
        ...feats.map((f) => ({ s: '•  ' + f, size: 2.5 * u, color: ink, name: 'Tier feature', lines: 2 })),
      ], { anchor: 'top', gap: 1 * u });
    }
  });
  if (k.note) T(c, k.note, F.M, c.H - F.M - 3 * u, c.W - 2 * F.M, 2.3 * u, t.muted, 'Note', { align: 'center', maxLines: 1 });
}

/** Waitlist: email field mock + button, avatar stack, launch date. */
export function j4Waitlist(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(rad(0.5, 0.35, 0.8, mix(t.bg, p.accent, 0.3), t.bg));
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 4.4 * u, 0.25 * u), withAlpha(t.ink, 0.1), 'Deco dots');
  brandRow(c, k, c.W / 2 - 12 * u, F.M, 4.4 * u, t.ink, p.accent);
  const fw = Math.min(c.W - 2 * F.M, 80 * u), fh = 8.5 * u;
  stk(c, F.M, c.W - 2 * F.M, F.M + 10 * u, c.H - F.M - 4 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : F.wide ? 8 : 8.6) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], {
    anchor: 'middle', align: 'center', gap: 2.2 * u,
    extra: () => {
      const fx0 = (c.W - fw) / 2;
      const g: Obj[] = [c.rect(fx0, 0, fw, fh, '#ffffff', 'Email field', { radius: fh / 2, shadow: soft(c, 0.2, 1, 3) })];
      g.push(c.icon('lucide:mail', fx0 + 2.6 * u, fh / 2 - 1.6 * u, 3.2 * u, '#6b7280', 'Email icon'));
      g.push(vc(c.text(lab(k, 'placeholder', 'you@company.example'), { x: fx0 + 7 * u, y: 0, w: fw * 0.55, size: Math.max(2.5 * u, c.minFont), name: 'Email placeholder', color: '#4b5058', maxLines: 1 }), fh / 2));
      const [br, bt] = pill(c, k.cta ?? 'Join the waitlist', { x: fx0 + fw - 1 * u, y: 1 * u, size: Math.max(2.3 * u, c.minFont), bg: p.accent, color: p.onAccent, anchor: 'right', name: 'Join button', padY: (fh - 2 * u - Math.max(2.3 * u, c.minFont) * 1.25) / 2 });
      g.push(br, bt);
      const proof: Obj[] = [];
      const names = lab(k, 'people', 'Ava Lin,Ben Ode,Cara Moss,Dev Rao').split(',');
      const ar = Math.max(2.8 * u, (c.minFont * 1.03) / 0.72), step = ar * 2.2, ax0 = c.W / 2 - (names.length * step + 30 * u) / 2;
      names.forEach((n, i) => proof.push(...avatar(c, ax0 + ar + i * step, ar, ar, n, [p.accent, p.accent2, mix(p.accent, '#ffffff', 0.4), mix(p.accent2, '#000000', 0.2)][i % 4]!)));
      proof.push(vc(c.text(lab(k, 'proof', ''), { x: ax0 + names.length * step + 1 * u, y: 0, w: 34 * u, size: Math.max(2.3 * u, c.minFont), name: 'Social proof', color: t.muted, maxLines: 1 }), ar));
      return [g, proof];
    },
  });
  if (k.date) L(c, k.date, F.M, c.H - F.M - 2.6 * u, c.W - 2 * F.M, 2.4 * u, t.muted, 'Launch date', 'center');
}

/** Integrations: hub mark with spokes to icon tiles. */
export function j4Integrations(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(t.bg);
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = zones(c, 0.5);
  copyBlock(c, k, z.text, t, { align: z.side ? 'left' : 'center' });
  const icons = k.icons ?? ['lucide:mail', 'lucide:calendar', 'lucide:cloud', 'lucide:database', 'lucide:message-circle', 'lucide:file-text', 'lucide:credit-card', 'lucide:chart-bar'];
  const cx = z.art.x + z.art.w / 2, cy = z.art.y + z.art.h / 2;
  const R = Math.min(z.art.w, z.art.h) * 0.36, ts = Math.min(R * 0.42, 12 * u);
  c.path(cx - R, cy - R, 2 * R, 2 * R, ring(2 * R, 0.25 * u), withAlpha(t.ink, 0.12), 'Orbit');
  c.path(cx - R * 0.6, cy - R * 0.6, 1.2 * R, 1.2 * R, ring(1.2 * R, 0.25 * u), withAlpha(t.ink, 0.1), 'Orbit inner');
  icons.forEach((ic, i) => {
    const a = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const hs0 = ts * 0.9, len = R - hs0 - ts * 0.5, mid = hs0 + len / 2;
    const mx = cx + Math.cos(a) * mid, my = cy + Math.sin(a) * mid;
    c.rect(mx - len / 2, my - 0.2 * u, len, 0.4 * u, withAlpha(p.accent, 0.5), 'Spoke', { rot: Math.round((a * 180) / Math.PI) });
    c.rect(x - ts / 2, y - ts / 2, ts, ts, '#ffffff', 'Integration tile', { radius: ts * 0.26, shadow: soft(c, 0.14, 0.6, 2) });
    c.icon(ic, x - ts * 0.28, y - ts * 0.28, ts * 0.56, [p.accent, mix(p.accent2, '#000000', 0.25), '#374151'][i % 3]!, 'Integration icon');
  });
  const hs = ts * 1.8;
  c.rect(cx - hs / 2, cy - hs / 2, hs, hs, p.accent, 'Hub', { radius: hs * 0.28, shadow: soft(c, 0.25, 1, 3) });
  c.icon(k.icon ?? 'lucide:zap', cx - hs * 0.28, cy - hs * 0.28, hs * 0.56, p.onAccent, 'Hub icon');
}

/** Webinar promo: video player mock with play button, hosts, date chips, register CTA. */
export function j4Webinar(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'dark'));
  c.bg(t.bg);
  c.path(-20 * u, c.H - 40 * u, 60 * u, 60 * u, arcsD(60 * u, 6, 0.3 * u), withAlpha(p.accent, 0.3), 'Deco arcs', { rot: -90 });
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  L(c, lab(k, 'tag', 'Free webinar'), c.W / 2, F.M + 0.6 * u, c.W / 2 - F.M, 2.6 * u, t.acc, 'Webinar tag', 'right');
  const z = zones(c, 0.5);
  const hosts = (k.items ?? []).map(parts);
  stk(c, z.text.x, z.text.w, z.text.y, z.text.y + z.text.h, [
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], {
    anchor: 'middle', gap: 1.8 * u,
    extra: () => {
      const out: (Obj | Obj[])[] = [K.chips(c, details(k, 3).map((d) => d.text), { x: z.text.x, y: 0, maxW: z.text.w, size: Math.max(2.4 * u, c.minFont), bg: withAlpha(t.ink, 0.12), color: t.ink })];
      const hw = z.text.w / Math.max(1, Math.min(2, hosts.length));
      const g: Obj[] = [];
      hosts.slice(0, 2).forEach((h, i) => {
        const ar = 3.6 * u, x = z.text.x + i * hw;
        const av = avatar(c, x + ar, ar, ar, h[0]!, [p.accent, p.accent2][i % 2]!);
        const rr_ = (av[0]!.w) / 2;
        const a = c.text(h[0], { x: x + rr_ * 2 + 1.4 * u, y: 0, w: hw - rr_ * 2 - 2.4 * u, size: Math.max(2.6 * u, c.minFont), role: 'head', name: 'Host name', color: t.ink, maxLines: 1 });
        const b = h[1] ? c.text(h[1], { x: x + rr_ * 2 + 1.4 * u, y: 0, w: hw - rr_ * 2 - 2.4 * u, size: Math.max(2.2 * u, c.minFont), name: 'Host role', color: t.muted, maxLines: 1 }) : null;
        const hh = a.h + (b ? b.h : 0);
        a.y = av[0]!.y + rr_ - hh / 2; if (b) b.y = a.y + a.h;
        g.push(...av, a, ...(b ? [b] : []));
      });
      if (g.length) out.push(g);
      return out;
    },
  });
  const vw = z.art.w * 0.92, vh = Math.min(vw * 0.58, z.art.h * 0.72);
  const vx = z.art.x + (z.art.w - vw) / 2, vy = z.art.y + (z.side ? (z.art.h - vh) / 2 - 4 * u : 2 * u);
  c.rect(vx, vy, vw, vh, lin(135, mix(p.accent, '#000000', 0.2), mix(p.accent2, '#000000', 0.35)), 'Video frame', { radius: 2.4 * u, shadow: soft(c, 0.3, 1.2, 4) });
  c.path(vx, vy, vw, vh, plusGrid(vw, vh, 5 * u, 0.5 * u, 0.1 * u), withAlpha('#ffffff', 0.15), 'Video pattern');
  const pr = Math.min(vw, vh) * 0.14;
  c.circle(vx + vw / 2, vy + vh / 2, pr, '#ffffff', 'Play button', { shadow: soft(c, 0.25, 0.6, 2) });
  c.path(vx + vw / 2 - pr * 0.3, vy + vh / 2 - pr * 0.45, pr * 0.8, pr * 0.9, pp([[0, 0], [pr * 0.8, pr * 0.45], [0, pr * 0.9]]), p.accent, 'Play icon');
  c.rect(vx + 2 * u, vy + vh - 3 * u, vw - 4 * u, 0.6 * u, withAlpha('#ffffff', 0.35), 'Progress track', { radius: 0.3 * u });
  c.rect(vx + 2 * u, vy + vh - 3 * u, (vw - 4 * u) * 0.35, 0.6 * u, '#ffffff', 'Progress bar', { radius: 0.3 * u });
  c.rect(vx + 2 * u, vy + 2 * u, 9 * u, 3.6 * u, '#e11d48', 'Live chip', { radius: 0.8 * u });
  vc(T(c, lab(k, 'live', 'LIVE'), vx + 2 * u, 0, 9 * u, Math.max(2 * u, c.minFont), '#ffffff', 'Live label', { role: 'label', align: 'center', maxLines: 1 }), vy + 3.8 * u);
  if (k.cta) pill(c, `${k.cta}${k.web ? '  →  ' + k.web : ''}`, { x: F.M, y: c.H - F.M - 5 * u, size: Math.max(2.5 * u, c.minFont), bg: p.accent, color: p.onAccent, name: 'Call to action', maxW: c.W - 2 * F.M });
}

/** Multi-device: tablet + phone + watch composition. */
export function j4Devices(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, mode(k, 'light'));
  c.bg(lin(180, t.bg, mix(t.bg, p.accent, t.dark ? 0.2 : 0.12)));
  c.path(c.W / 2 - c.W * 0.45, c.H * 0.5, c.W * 0.9, c.W * 0.9, burst(c.W * 0.9, c.W * 0.9, 36, 0.97), withAlpha(p.accent2, 0.18), 'Deco burst');
  brandRow(c, k, F.M, F.M, 4.4 * u, t.ink, p.accent);
  const z = zones(c, 0.56);
  copyBlock(c, k, z.text, t, { align: z.side ? 'left' : 'center' });
  const tw = Math.min(z.art.w * 0.78, z.art.h / 0.72 * 0.86);
  const tx = z.art.x + (z.art.w - tw) / 2 - tw * 0.06, ty = z.art.y + (z.art.h - tw * 0.72) / 2 - (z.side ? 0 : 2 * u);
  const tb = tablet(c, tx, ty, tw);
  uiDash(c, tb.screen, uiCols(c));
  const pw = tw * 0.26;
  const ph_ = phone(c, tx + tw - pw * 0.55, ty + tw * 0.72 - pw * 2.04 * 0.82, pw);
  uiApp(c, ph_.screen, uiCols(c), 'chat');
  const ww = tw * 0.14;
  const wt = watch(c, tx - ww * 0.4, ty + tw * 0.72 - ww * 1.1, ww, { band: mix(p.accent, '#000000', 0.3) });
  const s = wt.screen;
  c.path(s.x + s.w * 0.15, s.y + s.h * 0.15, s.w * 0.7, s.h * 0.7, ring(s.w * 0.7, s.w * 0.1), p.accent, 'Watch ring');
  c.path(s.x + s.w * 0.28, s.y + s.h * 0.28, s.w * 0.44, s.h * 0.44, ring(s.w * 0.44, s.w * 0.09), p.accent2, 'Watch ring inner');
  void rr; void readable;
}
