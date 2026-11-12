/** W4-F print layouts: flyers, posters, worksheets, notices, planners (A-series portrait). Original compositions. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import * as P2 from './print2-art.ts';
import * as K from './w4f-kit.ts';
import { illo } from './w4f-art.ts';
import { withAlpha, mix } from '../color.ts';

const art = (k: Copy, d: string) => k.labels?.art ?? d;

/** Footer band with up to 3 icon details. */
function band(c: Ctx, k: Copy, h: number, bg: string, fg: string, icol: string) {
  const { W, H, u } = c, M = 7 * u;
  c.rect(0, H - h, W, h, bg, 'Footer band');
  const det = K.details(k, 3, true);
  const fw = (W - 2 * M) / Math.max(det.length, 1);
  det.forEach((d, i) => {
    c.icon(d.icon, M + i * fw, H - h / 2 - 1.8 * u, 3.6 * u, icol, 'Footer icon');
    K.vc(c.text(d.text, { x: M + i * fw + 5 * u, y: 0, w: fw - 6 * u, size: 2.4 * u, name: 'Footer detail', color: fg, maxLines: 2 }), H - h / 2);
  });
}

/* P1. Event flyer: bunting, big headline, date tile, programme timeline, footer band. items: "time|activity" */
export function f4FlyerEvent(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  const bt = P2.bunting(W, 16 * u, 13, 3);
  c.path(0, 2 * u, W, 16 * u, bt.cord, pal.ink, 'Bunting cord');
  const fc = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.4)];
  bt.flags.forEach((d, i) => c.path(0, 2 * u, W, 16 * u, d, fc[i % 3]!, 'Bunting flags'));
  illo(c, art(k, 'cap'), { x: W - M - 34 * u, y: 20 * u, w: 34 * u, h: 34 * u }, { bg: 'disc' });
  const hb = K.stack(c, M, W - 2 * M - 36 * u, 22 * u, 58 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) },
  ], { gap: 1.4 * u, anchor: 'bottom' });
  const sub = K.stack(c, M, W - 2 * M, hb.bottom + 3 * u, hb.bottom + 16 * u, [{ s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Subheading' }]);
  const ty = sub.bottom + 5 * u;
  const tw = 26 * u;
  if (k.labels?.day) {
    c.rect(M, ty, tw, tw * 1.1, pal.accent, 'Date tile', { radius: 2 * u });
    K.stack(c, M, tw, ty, ty + tw * 1.1, [{ s: k.labels.month, size: 3 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Month' }, { s: k.labels.day, size: 12 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Day' }, { s: k.labels.week, size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Weekday' }], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  }
  const rs = K.rows(k).slice(0, 7);
  const lx = M + (k.labels?.day ? tw + 7 * u : 0), lw = W - M - lx;
  const ly1 = H - 22 * u;
  const rh = Math.min((ly1 - ty) / Math.max(rs.length, 1), 15 * u);
  c.rect(lx + 15.5 * u, ty + 1 * u, 0.4 * u, rh * rs.length - rh * 0.6, withAlpha(pal.accent, 0.5), 'Timeline line');
  rs.forEach(([t, a], i) => {
    const y = ty + i * rh;
    c.text(t ?? '', { x: lx, y: y + 0.4 * u, w: 13 * u, size: 2.9 * u, role: 'num', name: 'Time', color: pal.accent, align: 'right', maxLines: 1 });
    c.circle(lx + 15.7 * u, y + 2.2 * u, 1.3 * u, pal.accent, 'Timeline dot');
    c.text(a ?? '', { x: lx + 19 * u, y, w: lw - 19 * u, size: 3.4 * u, role: 'head', weight: 600, name: 'Activity', color: pal.ink, maxLines: 2 });
  });
  band(c, k, 14 * u, pal.ink, pal.bg, pal.accent2);
}

/* P2. Gig poster: art zone, vertical date strip, giant name, support acts, ticket pill, venue. */
export function f4PosterGig(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(lin(180, pal.bg, mix(pal.bg, '#000000', 0.3)));
  const ah = H * 0.5;
  c.rect(0, 0, W, ah, pal.bg2, 'Art panel');
  c.path(0, 0, W, ah, K.rays(W, ah, 26, W / 2, ah * 0.55), withAlpha(pal.accent2, 0.12), 'Rays');
  illo(c, art(k, 'vinyl'), { x: W * 0.12, y: ah * 0.08, w: W * 0.76, h: ah * 0.84 }, { bg: 'none' });
  c.rect(0, ah, W, 1.2 * u, pal.accent, 'Accent rule');
  // vertical date strip
  const sw = 12 * u;
  c.rect(W - sw, ah + 1.2 * u, sw, H - ah - 1.2 * u, pal.accent, 'Date strip');
  const ds = c.text([k.date, k.time].filter(Boolean).join('  ·  '), { x: 0, y: 0, w: H - ah - 12 * u, size: 3.4 * u, role: 'label', name: 'Date strip text', color: pal.onAccent, align: 'center', maxLines: 1, extra: { rot: 90 } });
  ds.x = W - sw / 2 - ds.w / 2; ds.y = ah + (H - ah) / 2 - ds.h / 2;
  c.overlapOk.add(ds.id);
  const tw = W - 2 * M - sw;
  K.stack(c, M, tw, ah + 6 * u, H - 20 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 16 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k), upper: true },
    { s: (k.items ?? []).length ? `with ${(k.items ?? []).join(' · ')}` : k.sub, size: 3.6 * u, role: 'head', weight: 600, color: pal.muted, lines: 3, name: 'Support acts' },
  ], { anchor: 'middle', gap: 2 * u });
  const fy = H - 14 * u;
  c.text(k.place ?? '', { x: M, y: fy, w: tw * 0.6, size: 2.8 * u, role: 'label', name: 'Venue', color: pal.ink, maxLines: 2 });
  if (k.price || k.cta) K.pill(c, [k.price, k.cta].filter(Boolean).join(' · '), { x: M + tw, y: fy - 1 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Tickets', maxW: tw * 0.4 });
}

/* P3. Festival poster: sun header with name, three day columns with acts, ticket info. items: "Day|act, act, act" */
export function f4PosterFest(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  const hh = H * 0.44;
  c.rect(0, 0, W, hh, lin(180, pal.accent, mix(pal.accent, K.on(pal.onAccent), 0.28)), 'Header');
  c.path(0, 0, W, hh, K.rays(W, hh, 30, W / 2, hh), withAlpha('#ffffff', 0.08), 'Rays');
  c.path(W * 0.15, hh * 0.45, W * 0.7, hh * 0.55, K.sunsetSun(W * 0.7, hh * 0.55, 6), withAlpha(pal.onAccent, 0.1), 'Sun');
  c.path(0, hh - 6 * u, W, 8 * u, K.waveTop(W, 8 * u, 2 * u, 3), pal.bg, 'Wave edge');
  K.stack(c, M, W - 2 * M, M, hh - 10 * u, [
    { s: k.date, size: 3.2 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Dates' },
    { s: k.head, size: 17 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Festival name', face: K.hf(k), upper: true },
    { s: k.sub, size: 3.6 * u, color: pal.onAccent, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u });
  const days = K.rows(k).slice(0, 3);
  const g = 4 * u, cw = (W - 2 * M - (days.length - 1) * g) / Math.max(days.length, 1);
  const y0 = hh + 4 * u, y1 = H - 24 * u;
  days.forEach(([d, acts], i) => {
    const x = M + i * (cw + g);
    c.rect(x, y0, cw, y1 - y0, pal.surface, 'Day column', { radius: 2 * u });
    c.rect(x, y0, cw, 9 * u, i % 2 ? pal.accent2 : pal.ink, 'Day header', { radius: 2 * u });
    K.vc(c.text(d ?? '', { x: x + 2 * u, y: 0, w: cw - 4 * u, size: 3 * u, role: 'label', name: 'Day', color: K.on(i % 2 ? pal.accent2 : pal.ink), align: 'center', maxLines: 1 }), y0 + 4.5 * u);
    const list = (acts ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    K.stack(c, x + 2.5 * u, cw - 5 * u, y0 + 13 * u, y1 - 3 * u, list.map((a, j) => ({ s: a, size: (j === 0 ? 4.4 : 3.2) * u, role: 'head' as const, color: j === 0 ? pal.accent : pal.ink, lines: 2, name: j === 0 ? 'Headliner' : 'Act', weight: j === 0 ? undefined : 600, face: j === 0 ? K.hf(k) : undefined })), { align: 'center', gap: 2.4 * u });
  });
  const fy = H - 17 * u;
  K.stack(c, M, W * 0.6, fy, H - M, [{ s: k.place, size: 3 * u, role: 'head', color: pal.ink, lines: 2, name: 'Venue', weight: 700 }, { s: k.web, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Web' }], { gap: 0.6 * u });
  if (k.cta) K.pill(c, k.cta, { x: W - M, y: fy, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Tickets' });
}

/* P4. Services flyer (health camp / clinic / centre): pattern header, FREE seal, icon service grid, hours, footer band. */
export function f4FlyerServices(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  const hh = H * 0.31;
  c.rect(0, 0, W, hh, pal.accent, 'Header');
  const pat = k.labels?.pattern === 'leaf' ? (w: number, h: number) => K.leaf(w, h) : (w: number, h: number) => K.plusD(w, h);
  for (let i = 0; i < 18; i++) { const s = (4 + (i % 4) * 2) * u, x = ((i * 37) % 100) / 100 * W, y = ((i * 53) % 100) / 100 * hh; c.path(x, y, s, s, pat(s, s), withAlpha(pal.onAccent, 0.08), 'Pattern mark'); }
  const hb = K.stack(c, M, W - 2 * M - 34 * u, M, hh - 5 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.onAccent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 10 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3.2 * u, color: pal.onAccent, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.6 * u });
  void hb;
  const sr = 15 * u, sx = W - M - sr, sy = hh * 0.5;
  c.path(sx - sr, sy - sr, 2 * sr, 2 * sr, P2.burst(2 * sr, 2 * sr, 28, 0.9), pal.accent2, 'Seal', { shadow: K.soft(c, 0.2, 0.6, 2) });
  K.stack(c, sx - sr * 0.7, sr * 1.4, sy - sr * 0.6, sy + sr * 0.6, [{ s: k.labels?.seal ?? 'Free', size: 7 * u, role: 'head', color: K.on(pal.accent2), lines: 1, name: 'Seal text' }, { s: k.labels?.seal2, size: 2.2 * u, role: 'label', color: K.on(pal.accent2), lines: 2, name: 'Seal note' }], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  const items = (k.items ?? []).slice(0, 6), icons = k.icons ?? [];
  const cols = 2, g = 3 * u, cw = (W - 2 * M - g) / cols;
  const y0 = hh + 6 * u;
  const rowsN = Math.ceil(items.length / cols), ch = Math.min(15 * u, (H * 0.36) / Math.max(rowsN, 1));
  items.forEach((it, i) => {
    const x = M + (i % cols) * (cw + g), y = y0 + Math.floor(i / cols) * (ch + g);
    const [t, d] = K.parts(it);
    c.rect(x, y, cw, ch, pal.surface, 'Service card', { radius: 2 * u, shadow: K.soft(c, 0.06, 0.4, 2) });
    c.circle(x + 7.5 * u, y + ch / 2, 4.6 * u, withAlpha(pal.accent, 0.14), 'Service icon disc');
    c.icon(icons[i] ?? 'lucide:check', x + 4.6 * u, y + ch / 2 - 2.9 * u, 5.8 * u, pal.accent, 'Service icon');
    K.stack(c, x + 14.5 * u, cw - 17 * u, y, y + ch, [{ s: t, size: 3.2 * u, role: 'head', color: pal.ink, lines: 2, name: 'Service', weight: 700 }, { s: d, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Service note' }], { anchor: 'middle', gap: 0.5 * u });
  });
  const ny = y0 + rowsN * (ch + g) + 3 * u;
  K.stack(c, M, W - 2 * M, ny, H - 20 * u, [
    { s: k.labels?.hoursTitle, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Hours label' },
    { s: k.note, size: 3.2 * u, role: 'head', weight: 600, color: pal.ink, lines: 3, name: 'Hours' },
    { s: k.body, size: 2.5 * u, color: pal.muted, lines: 3, name: 'Disclaimer', italic: true },
  ], { anchor: 'middle', gap: 1 * u });
  band(c, k, 14 * u, pal.ink, pal.bg, pal.accent2);
}

/* P5. Charity run flyer: big route map, distance badges, fundraising goal bar, register CTA. labels: dist1, dist2, pct, raised */
export function f4FlyerRun(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  K.stack(c, M, W - 2 * M, M, H * 0.26, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', face: K.hf(k), upper: true },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'bottom', gap: 1.4 * u });
  const mb = { x: M, y: H * 0.28, w: W - 2 * M, h: H * 0.29 };
  c.rect(mb.x, mb.y, mb.w, mb.h, pal.bg2, 'Map', { radius: 3 * u });
  c.path(mb.x, mb.y, mb.w, mb.h, K.grid(mb.w, mb.h, 8 * u, 0.15 * u), withAlpha(pal.ink, 0.07), 'Map grid');
  c.path(mb.x + mb.w * 0.55, mb.y, mb.w * 0.45, mb.h, A.blob(mb.w * 0.45, mb.h, c.r, 7, 0.2), withAlpha(pal.accent2, 0.25), 'Park area');
  const rt = K.route(mb.w, mb.h, c.r, 1.2 * u);
  c.path(mb.x, mb.y, mb.w, mb.h, rt.line, pal.accent, 'Route');
  c.circle(mb.x + rt.a[0], mb.y + rt.a[1], 3.6 * u, pal.ink, 'Start');
  c.icon('lucide:flag', mb.x + rt.a[0] - 2 * u, mb.y + rt.a[1] - 2 * u, 4 * u, pal.bg, 'Start icon');
  c.circle(mb.x + rt.b[0], mb.y + rt.b[1], 3.6 * u, pal.accent, 'Finish');
  c.icon('lucide:trophy', mb.x + rt.b[0] - 2 * u, mb.y + rt.b[1] - 2 * u, 4 * u, pal.onAccent, 'Finish icon');
  const dists = [k.labels?.dist1, k.labels?.dist2].filter(Boolean) as string[];
  dists.forEach((d, i) => {
    const r = 9 * u, cx = mb.x + 4 * u + r + i * (2 * r + 3 * u), cy = mb.y + mb.h - r - 4 * u;
    c.circle(cx, cy, r, i ? pal.accent2 : pal.accent, 'Distance badge', { shadow: K.soft(c, 0.2, 0.5, 1.5) });
    K.vc(c.text(d, { x: cx - r, y: 0, w: 2 * r, size: 5 * u, role: 'num', name: 'Distance', color: K.on(i ? pal.accent2 : pal.accent), align: 'center', maxLines: 1 }), cy);
  });
  const by = mb.y + mb.h + 4 * u;
  const pct = Math.max(0.05, Math.min(1, Number(k.labels?.pct ?? 50) / 100));
  K.stack(c, M, W * 0.5, by, by + 14 * u, [{ s: k.labels?.raised, size: 8 * u, role: 'num', color: pal.accent, lines: 1, name: 'Raised' }, { s: k.labels?.goal, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Goal' }], { gap: 0.4 * u });
  c.rect(M, by + 16 * u, W - 2 * M, 3.4 * u, pal.deco, 'Progress track', { radius: 1.7 * u });
  c.rect(M, by + 16 * u, (W - 2 * M) * pct, 3.4 * u, pal.accent, 'Progress fill', { radius: 1.7 * u });
  const ly = by + 24 * u;
  const list = (k.items ?? []).slice(0, 4);
  const lw = (W - 2 * M) * 0.56;
  let y = ly;
  for (const it of list) { const t = c.text(it, { x: M + 5 * u, y, w: lw - 5 * u, size: 3 * u, name: 'Includes', color: pal.ink, maxLines: 2 }); c.icon('lucide:check', M, y + t.h / 2 - 1.6 * u, 3.2 * u, pal.accent, 'Tick'); y += t.h + 1.4 * u; }
  if (k.cta) K.pill(c, k.cta, { x: W - M, y: ly, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Call to action' });
  band(c, k, 13 * u, pal.accent, pal.onAccent, pal.onAccent);
}

/* P6. Lesson cycle poster: cycle diagram with step cards around it. items: "Step|caption" (3–5) */
export function f4PosterCycle(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.grid(W, H, 8 * u, 0.12 * u), withAlpha(pal.accent, 0.08), 'Grid paper');
  K.stack(c, M, W - 2 * M, M, H * 0.2, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  const steps = K.rows(k).slice(0, 5);
  const n = Math.max(steps.length, 3);
  const cs = W * 0.56, cx = W / 2, cy = H * 0.53;
  c.path(cx - cs / 2, cy - cs / 2, cs, cs, K.cycle(cs, n, 1.6 * u), withAlpha(pal.accent, 0.7), 'Cycle arrows');
  illo(c, art(k, 'globe'), { x: cx - cs * 0.28, y: cy - cs * 0.28, w: cs * 0.56, h: cs * 0.56 }, { bg: 'disc' });
  const R = cs * 0.62, bw = 34 * u, bh = 18 * u;
  steps.forEach(([t, d], i) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    let x = cx + Math.cos(a) * R - bw / 2, y = cy + Math.sin(a) * R - bh / 2;
    x = Math.max(M * 0.5, Math.min(W - M * 0.5 - bw, x)); y = Math.max(H * 0.21, Math.min(H - 20 * u - bh, y));
    c.rect(x, y, bw, bh, pal.surface, 'Step card', { radius: 2 * u, shadow: K.soft(c, 0.1, 0.5, 2) });
    c.circle(x + 3.5 * u, y + 3.5 * u, 2.6 * u, pal.accent, 'Step number disc');
    K.vc(c.text(String(i + 1), { x: x + 0.9 * u, y: 0, w: 5.2 * u, size: 2.6 * u, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1 }), y + 3.5 * u);
    K.stack(c, x + 7.5 * u, bw - 9.5 * u, y + 1 * u, y + bh - 1 * u, [{ s: t, size: 3.2 * u, role: 'head', color: pal.ink, lines: 1, name: 'Step', weight: 700 }, { s: d, size: 2.3 * u, color: pal.muted, lines: 3, name: 'Step caption' }], { anchor: 'middle', gap: 0.4 * u });
  });
  K.stack(c, M, W - 2 * M, H - 17 * u, H - M, [{ s: k.note, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Note', italic: true }, { s: k.brand, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' }], { align: 'center', anchor: 'bottom', gap: 0.8 * u });
}

/* P7. Worksheet: name/date fields, title, instructions, numbered exercises with answer lines or boxes. items: "question|lines" */
export function f4Worksheet(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg('#ffffff');
  c.rect(M * 0.6, M * 0.6, W - M * 1.2, H - M * 1.2, { t: 'none' }, 'Page border', { radius: 2 * u, stroke: { c: pal.accent, w: 0.35 * u, dash: [1.4 * u, 1 * u] } });
  const fy = M + 2 * u;
  for (const [i, lab] of ['Name', 'Date', 'Class'].entries()) {
    const x = M + 2 * u + i * ((W - 2 * M - 4 * u) / 3), w = (W - 2 * M - 4 * u) / 3 - 3 * u;
    const t = c.text(lab, { x, y: fy, w: 12 * u, size: 2.4 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.hug(t);
    c.rect(t.x + t.w + 1 * u, fy + t.h - 0.2 * u, w - t.w - 1 * u, 0.25 * u, '#9ca3af', 'Write line');
  }
  illo(c, art(k, 'icon:lucide:pencil'), { x: W - M - 26 * u, y: fy + 7 * u, w: 24 * u, h: 24 * u }, { bg: 'disc' });
  const hb = K.stack(c, M + 2 * u, W - 2 * M - 32 * u, fy + 8 * u, fy + 34 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: pal.ink, lines: 2, name: 'Title', face: K.hf(k) },
  ], { anchor: 'middle', gap: 1 * u });
  const ib = K.stack(c, M + 2 * u, W - 2 * M - 4 * u, hb.bottom + 3 * u, hb.bottom + 14 * u, [{ s: k.sub, size: 2.8 * u, color: pal.ink, lines: 3, name: 'Instructions' }]);
  c.rect(M + 2 * u, ib.top - 1.5 * u, 0.6 * u, ib.bottom - ib.top + 3 * u, pal.accent, 'Instruction bar');
  const qs = K.rows(k).slice(0, 6);
  const y0 = ib.bottom + 5 * u, y1 = H - 14 * u;
  const total = qs.reduce((s, [, l]) => s + 1 + Number(l ?? 2) * 0.7, 0);
  const unit = (y1 - y0) / Math.max(total, 1);
  let y = y0;
  qs.forEach(([q, l], i) => {
    const nl = Number(l ?? 2);
    c.circle(M + 5 * u, y + 2.2 * u, 2.6 * u, i % 2 ? pal.accent2 : pal.accent, 'Number disc');
    K.vc(c.text(String(i + 1), { x: M + 2.4 * u, y: 0, w: 5.2 * u, size: 2.8 * u, role: 'num', name: 'Number', color: K.on(i % 2 ? pal.accent2 : pal.accent), align: 'center', maxLines: 1 }), y + 2.2 * u);
    const t = c.text(q ?? '', { x: M + 10 * u, y, w: W - 2 * M - 14 * u, size: 3 * u, name: 'Question', color: pal.ink, maxLines: 2 });
    let ly = y + t.h + unit * 0.55;
    for (let j = 0; j < nl; j++) { c.rect(M + 10 * u, ly, W - 2 * M - 14 * u, 0.2 * u, '#cbd5e1', 'Answer line'); ly += unit * 0.7; }
    y += unit * (1 + nl * 0.7);
  });
  c.text(k.note ?? '', { x: M + 2 * u, y: H - 11 * u, w: W * 0.6, size: 2.3 * u, name: 'Footer note', color: pal.muted, maxLines: 1 });
  c.text(k.brand ?? '', { x: W * 0.5, y: H - 11 * u, w: W * 0.5 - M - 2 * u, size: 2.3 * u, role: 'label', name: 'Brand', color: pal.accent, align: 'right', maxLines: 1 });
}

/* P8. Notice: emblem header, NOTICE title, reference/date row, body, bullet points, signature line. */
export function f4Notice(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 8 * u;
  c.bg(pal.surface);
  c.rect(0, 0, W, 1.6 * u, pal.accent, 'Top rule');
  c.circle(M + 7 * u, M + 7 * u, 7 * u, pal.accent, 'Emblem');
  c.icon(k.icon ?? 'lucide:school', M + 3 * u, M + 3 * u, 8 * u, pal.onAccent, 'Emblem icon');
  K.stack(c, M + 18 * u, W - 2 * M - 18 * u, M, M + 14 * u, [
    { s: k.brand, size: 4.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Organisation' },
    { s: [k.place, k.phone, k.web].filter(Boolean).join('  ·  '), size: 2.3 * u, color: pal.muted, lines: 2, name: 'Address' },
  ], { anchor: 'middle', gap: 0.6 * u });
  c.rect(M, M + 19 * u, W - 2 * M, 0.3 * u, pal.ink, 'Divider');
  c.text(k.labels?.ref ?? '', { x: M, y: M + 22 * u, w: W * 0.5, size: 2.4 * u, name: 'Reference', color: pal.muted, maxLines: 1 });
  c.text(k.date ?? '', { x: W * 0.5, y: M + 22 * u, w: W * 0.5 - M, size: 2.4 * u, name: 'Date', color: pal.muted, align: 'right', maxLines: 1 });
  const tt = c.text(k.kicker ?? 'Notice', { x: M, y: M + 30 * u, w: W - 2 * M, size: 6 * u, role: 'head', name: 'Notice title', color: pal.accent, align: 'center', maxLines: 1, ls: 0.2, upper: true });
  c.rect(W / 2 - 12 * u, tt.y + tt.h + 1.5 * u, 24 * u, 0.5 * u, pal.accent, 'Title underline');
  const by = tt.y + tt.h + 7 * u;
  const pts = k.items ?? [];
  K.stack(c, M, W - 2 * M, by, H - 34 * u, [
    { s: k.head, size: 4.6 * u, role: 'head', color: pal.ink, lines: 3, name: 'Subject' },
    { s: k.body, size: 3 * u, color: pal.ink, lines: 10, name: 'Body', lineH: 1.55 },
    { s: pts.map((p) => `•  ${p}`).join('\n'), size: 3 * u, color: pal.ink, lines: 8, name: 'Points', lineH: 1.6 },
    { s: k.note, size: 2.8 * u, color: pal.muted, lines: 4, name: 'Closing', italic: true },
  ], { gap: 3 * u });
  const sy = H - 26 * u;
  c.rect(W - M - 50 * u, sy, 50 * u, 0.25 * u, pal.ink, 'Signature line');
  K.stack(c, W - M - 50 * u, 50 * u, sy + 1.5 * u, H - M, [{ s: k.name, size: 3 * u, role: 'head', color: pal.ink, lines: 1, name: 'Signatory', weight: 700 }, { s: k.role, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Signatory role' }], { gap: 0.3 * u });
}

/* P9. Weekly planner: header, 7 day boxes with lines, priorities + notes column. */
export function f4Planner(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 6 * u;
  c.bg(pal.bg);
  K.stack(c, M, W * 0.5, M, M + 20 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 1, name: 'Title', face: K.hf(k) },
  ], { anchor: 'middle', gap: 0.6 * u });
  c.text('Week of', { x: W * 0.62, y: M + 8 * u, w: 14 * u, size: 2.4 * u, role: 'label', name: 'Week label', color: pal.muted, maxLines: 1 });
  c.rect(W * 0.62 + 15 * u, M + 11 * u, W * 0.38 - M - 15 * u, 0.25 * u, pal.muted, 'Week line');
  const days = k.items?.length ? k.items : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const top = M + 24 * u, bot = H - M;
  const g = 2.4 * u, colW = (W - 2 * M - g) * 0.64;
  const dh = (bot - top - (days.length - 1) * g) / days.length;
  days.forEach((d, i) => {
    const y = top + i * (dh + g);
    c.rect(M, y, colW, dh, pal.surface, 'Day box', { radius: 1.6 * u, stroke: { c: pal.deco, w: 0.25 * u } });
    c.rect(M, y, 2.6 * u, dh, i % 2 ? pal.accent2 : pal.accent, 'Day tab', { radius: 1.3 * u });
    c.text(d, { x: M + 5 * u, y: y + 2 * u, w: colW * 0.5, size: 2.8 * u, role: 'label', name: 'Day', color: pal.ink, maxLines: 1 });
    for (let j = 1; j < 3; j++) c.rect(M + 5 * u, y + dh * (0.25 + j * 0.24), colW - 8 * u, 0.15 * u, pal.deco, 'Write line');
  });
  const rx = M + colW + g, rw = W - M - rx;
  const blocks: [string, number][] = [[k.labels?.b1 ?? 'Top priorities', 0.34], [k.labels?.b2 ?? 'Assignments due', 0.33], [k.labels?.b3 ?? 'Notes', 0.33]];
  let y = top;
  for (const [i, [t, f]] of blocks.entries()) {
    const bh = (bot - top - 2 * g) * f;
    c.rect(rx, y, rw, bh, i === 0 ? withAlpha(pal.accent, 0.1) : pal.surface, 'Side box', { radius: 1.6 * u, stroke: { c: pal.deco, w: 0.25 * u } });
    c.text(t, { x: rx + 3 * u, y: y + 2.4 * u, w: rw - 6 * u, size: 2.6 * u, role: 'label', name: 'Box title', color: pal.accent, maxLines: 1 });
    const n = Math.floor((bh - 10 * u) / (6 * u));
    for (let j = 0; j < n; j++) {
      const ly = y + 10 * u + j * 6 * u;
      if (i < 2) c.rect(rx + 3 * u, ly - 2.4 * u, 2.6 * u, 2.6 * u, '#ffffff', 'Checkbox', { radius: 0.5 * u, stroke: { c: pal.muted, w: 0.2 * u } });
      c.rect(rx + (i < 2 ? 7 : 3) * u, ly, rw - (i < 2 ? 10 : 6) * u, 0.15 * u, pal.deco, 'Write line');
    }
    y += bh + g;
  }
}

/* P10. Type poster: giant word, small text grid, accent shape (minimal / bold / retro by palette + face). */
export function f4PosterType(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  const shape = k.labels?.shape ?? 'circle';
  if (shape === 'circle') c.circle(W * 0.66, H * 0.2, W * 0.25, pal.accent, 'Accent circle');
  else if (shape === 'sun') c.path(W * 0.12, H * 0.06, W * 0.76, H * 0.3, K.sunsetSun(W * 0.76, H * 0.3, 7), lin(180, pal.accent2, pal.accent), 'Retro sun');
  else c.path(0, 0, W, H * 0.36, K.stripesD(W, H * 0.36, 14 * u, 5 * u), withAlpha(pal.accent, 0.85), 'Stripes');
  const big = c.text(k.labels?.word ?? k.head ?? '', { x: M - 1 * u, y: 0, w: W - 2 * M + 2 * u, size: 34 * u, role: 'head', name: 'Giant word', color: pal.ink, maxLines: 1, maxH: H * 0.19, face: K.hf(k), upper: !!k.labels?.upper });
  big.y = H * 0.585 - big.h;
  c.rect(M, H * 0.6, W - 2 * M, 0.3 * u, pal.ink, 'Rule');
  const cols = K.rows(k).slice(0, 3);
  const cw = (W - 2 * M) / 3;
  K.stack(c, M, cw * 2 - 4 * u, H * 0.6 + 4 * u, H * 0.8, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.sub, size: 4.2 * u, role: 'head', color: pal.ink, lines: 4, name: 'Subheading', weight: 600 },
  ], { gap: 1.4 * u });
  cols.forEach(([a, b], i) => K.stack(c, M + i * cw, cw - 3 * u, H * 0.82, H - M - 4 * u, [{ s: a, size: 2.4 * u, role: 'label', color: pal.muted, lines: 1, name: 'Info label' }, { s: b, size: 2.8 * u, color: pal.ink, lines: 3, name: 'Info value' }], { gap: 0.6 * u }));
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 1.5 * u, w: W - 2 * M, size: 2.3 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'right', maxLines: 1 });
}

/* P11. Eco poster: big art half-disc at the bottom, slogan, three pledges with icons. */
export function f4PosterEco(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.circle(W / 2, H * 1.02, W * 0.62, withAlpha(pal.accent, 0.16), 'Halo');
  c.circle(W / 2, H * 1.02, W * 0.5, withAlpha(pal.accent, 0.22), 'Halo');
  illo(c, art(k, 'globe'), { x: W * 0.2, y: H * 0.64, w: W * 0.6, h: H * 0.34 }, { bg: 'none' });
  const hb = K.stack(c, M, W - 2 * M, M + 4 * u, H * 0.36, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 13 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.8 * u });
  const ps = K.rows(k).slice(0, 3), icons = k.icons ?? [];
  const g = 3 * u, pw = (W - 2 * M - 2 * g) / 3, py = hb.bottom + 5 * u, ph = H * 0.6 - py;
  ps.forEach(([t, d], i) => {
    const x = M + i * (pw + g);
    c.rect(x, py, pw, ph, pal.surface, 'Pledge card', { radius: 2.4 * u, shadow: K.soft(c, 0.08, 0.5, 2) });
    c.circle(x + pw / 2, py + 9 * u, 6 * u, withAlpha(pal.accent, 0.15), 'Pledge icon disc');
    c.icon(icons[i] ?? 'lucide:leaf', x + pw / 2 - 4 * u, py + 5 * u, 8 * u, pal.accent, 'Pledge icon');
    K.stack(c, x + 2.5 * u, pw - 5 * u, py + 17 * u, py + ph - 2 * u, [{ s: t, size: 3.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Pledge', weight: 700 }, { s: d, size: 2.5 * u, color: pal.muted, lines: 4, name: 'Pledge detail' }], { align: 'center', gap: 0.8 * u });
  });
  K.foot(c, k, H - M - 1 * u, { center: true, col: pal.ink });
}

/* P12. Kids class flyer: wavy colour blobs, two photo/illustration circles, ages badge, fun list, price tiles. */
export function f4FlyerKids(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  c.path(-10 * u, -8 * u, W * 0.75, H * 0.36, A.blob(W * 0.75, H * 0.36, c.r, 8, 0.2), pal.deco, 'Blob');
  c.path(W * 0.45, H * 0.72, W * 0.7, H * 0.34, A.blob(W * 0.7, H * 0.34, c.r, 8, 0.2), withAlpha(pal.accent2, 0.3), 'Blob');
  c.path(0, 0, W, H * 0.34, K.scatter(W, H * 0.34, c.r, 20, 3 * u, { x: M, y: M, w: W - 2 * M, h: H * 0.3 }), withAlpha(pal.accent, 0.4), 'Confetti');
  const r1 = 21 * u;
  illo(c, art(k, 'abc'), { x: W - M - 2 * r1, y: M, w: 2 * r1, h: 2 * r1 }, { bg: 'disc', bgCol: pal.surface });
  illo(c, k.labels?.art2 ?? 'rainbow', { x: W / 2 - 22 * u, y: M + 8 * u, w: 28 * u, h: 28 * u }, { bg: 'disc', bgCol: withAlpha(pal.accent2, 0.4) });
  if (k.labels?.ages) { c.path(M, M, 24 * u, 24 * u, P2.burst(24 * u, 24 * u, 22, 0.88), pal.accent, 'Ages badge', { rot: -8 }); K.stack(c, M + 3 * u, 18 * u, M + 3 * u, M + 21 * u, [{ s: 'Ages', size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Ages label' }, { s: k.labels.ages, size: 5.2 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Ages' }], { align: 'center', anchor: 'middle', gap: 0 }); }
  const st = (k.stats ?? []).slice(0, 3);
  const bandH = 12 * u, tilesH = st.length ? 17 * u : 0;
  const ty = H - bandH - 4 * u - tilesH;
  const items = (k.items ?? []).slice(0, 4), icons = k.icons ?? [];
  const itemsH = Math.ceil(items.length / 2) * 10 * u;
  const hb = K.stack(c, M, W - 2 * M, M + 2 * r1 + 3 * u, ty - itemsH - 5 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 13 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', face: K.hf(k) ?? K.FACES.chewy },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.6 * u });
  const cw = (W - 2 * M - 3 * u) / 2;
  const iy0 = hb.bottom + 4 * u;
  const dcol = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.3)];
  items.forEach((it, i) => {
    const x = M + (i % 2) * (cw + 3 * u), y = iy0 + Math.floor(i / 2) * 10 * u;
    c.circle(x + 4 * u, y + 4 * u, 4 * u, dcol[i % 3]!, 'Item disc');
    c.icon(icons[i] ?? 'lucide:star', x + 1.8 * u, y + 1.8 * u, 4.4 * u, K.on(dcol[i % 3]!), 'Item icon');
    K.vc(c.text(it, { x: x + 10 * u, y: 0, w: cw - 11 * u, size: 3.2 * u, role: 'head', weight: 600, name: 'Item', color: pal.ink, maxLines: 2 }), y + 4 * u);
  });
  const tg = 3 * u, tw = (W - 2 * M - (st.length - 1) * tg) / Math.max(st.length, 1);
  st.forEach((s, i) => {
    const x = M + i * (tw + tg), hl = i === st.length - 1;
    c.rect(x, ty, tw, tilesH, hl ? pal.accent : pal.surface, 'Price tile', { radius: 3 * u, ...(hl ? {} : { stroke: { c: pal.deco, w: 0.3 * u } }) });
    K.stack(c, x + 2 * u, tw - 4 * u, ty, ty + tilesH, [{ s: s.v, size: 6.5 * u, role: 'num', color: hl ? pal.onAccent : pal.ink, lines: 1, name: 'Price' }, { s: s.l, size: 2.4 * u, color: hl ? pal.onAccent : pal.muted, lines: 2, name: 'Price label' }], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  });
  band(c, k, bandH, pal.ink, pal.bg, pal.accent2);
}
