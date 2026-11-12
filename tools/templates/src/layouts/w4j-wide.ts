/**
 * W4-J wide + document layouts: email headers (launch, newsletter masthead, webinar), LinkedIn banners (geometric,
 * photo, stats — text kept clear of the profile-photo corner), LinkedIn/Instagram carousels (multi-page),
 * product one-pager and datasheet (A4).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { K, L, T, brandRow, browser, contacts, dotsD, fx, hf, lab, laptop, mix, on, parts, phone, pill, pp, quarter, readable, ring, soft, stk, th, uiApp, uiCols, uiDash, vc, withAlpha, arcsD, plusGrid, arrowR, qrish, ph } from './w4j-kit.ts';

type Mode = 'light' | 'dark' | 'brand' | 'paper';
const mode = (k: Copy, d: Mode): Mode => (k.labels?.mode as Mode) ?? d;

/* ---------------- email headers (1200 x 400) ---------------- */
/** Launch email header: copy left, phone peeking from the bottom right, soft rings. */
export function j4MailLaunch(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'dark')), M = 7 * u;
  c.bg(lin(120, t.bg, mix(t.bg, p.accent, 0.25)));
  c.path(c.W - 110 * u, -30 * u, 160 * u, 160 * u, ring(160 * u, 0.6 * u), withAlpha(t.ink, 0.12), 'Deco ring');
  c.path(c.W - 85 * u, -5 * u, 110 * u, 110 * u, ring(110 * u, 0.6 * u), withAlpha(t.ink, 0.1), 'Deco ring');
  const pw = 42 * u;
  const ph_ = phone(c, c.W - M - pw - 10 * u, 22 * u, pw, { shadowOn: true });
  uiApp(c, ph_.screen, uiCols(c), (lab(k, 'ui', 'chart') as 'chart'));
  brandRow(c, k, M, M, 9 * u, t.ink, p.accent);
  stk(c, M, c.W * 0.6, M + 14 * u, c.H - M, [
    { s: k.head, size: 15 * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 5 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'middle', gap: 3 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: M, y: 0, size: 4.4 * u, bg: p.accent, color: p.onAccent, name: 'Call to action' })] : []) });
}
/** Newsletter masthead: issue line, big title, rules, date and a tiled pattern. */
export function j4MailNews(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'paper')), M = 7 * u;
  c.bg(t.bg);
  const tw = c.W * 0.3, tx = c.W - tw;
  const cols = [p.accent, p.accent2, mix(p.accent, '#ffffff', 0.5), mix(p.ink, p.accent, 0.4)];
  const s = c.H / 3;
  for (let i = 0; i < Math.ceil(tw / s); i++) for (let j = 0; j < 3; j++) {
    const corner = (['tl', 'tr', 'br', 'bl'] as const)[(i + j * 2) % 4];
    c.path(tx + i * s, j * s, s, s, quarter(s, corner!), cols[(i + j) % 4]!, 'Pattern tile');
  }
  c.rect(M, M + 12 * u, tx - 2 * M, 0.6 * u, t.ink, 'Masthead rule');
  c.rect(M, c.H - M - 12 * u, tx - 2 * M, 0.3 * u, t.ink, 'Masthead rule thin');
  L(c, lab(k, 'issue', ''), M, M + 2 * u, tx - 2 * M, 4 * u, t.acc, 'Issue line');
  const ttl = c.text(k.head, { x: M, y: 0, w: tx - 2 * M, size: 20 * u, role: 'head', name: 'Newsletter title', color: t.ink, maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
  vc(ttl, c.H / 2);
  T(c, k.sub, M, c.H - M - 8.5 * u, (tx - 2 * M) * 0.62, 4 * u, t.muted, 'Tagline', { maxLines: 1 });
  T(c, k.brand, M + (tx - 2 * M) * 0.62, c.H - M - 8.5 * u, (tx - 2 * M) * 0.38, 4 * u, t.ink, 'Brand', { role: 'label', align: 'right', maxLines: 1 });
}
/** Webinar email header: calendar tile, title + time, play disc on the right. */
export function j4MailWebinar(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'light')), M = 7 * u;
  c.bg(t.bg);
  c.path(c.W * 0.62, 0, c.W * 0.38, c.H, pp([[c.W * 0.06, 0], [c.W * 0.38, 0], [c.W * 0.38, c.H], [0, c.H]]), p.accent, 'Accent panel');
  c.path(c.W * 0.62, 0, c.W * 0.38, c.H, dotsD(c.W * 0.38, c.H, 6 * u, 0.6 * u), withAlpha(p.onAccent, 0.18), 'Panel dots');
  const pr = 26 * u, pcx = c.W * 0.82, pcy = c.H / 2;
  c.circle(pcx, pcy, pr, '#ffffff', 'Play disc', { shadow: soft(c, 0.25, 1, 3) });
  c.path(pcx - pr * 0.28, pcy - pr * 0.42, pr * 0.8, pr * 0.84, pp([[0, 0], [pr * 0.8, pr * 0.42], [0, pr * 0.84]]), p.accent, 'Play icon');
  const tw = 30 * u, thh = c.H - 2 * M;
  c.rect(M, M, tw, thh, '#ffffff', 'Date tile', { radius: 3 * u, shadow: soft(c, 0.14, 1, 3), stroke: { c: withAlpha('#000000', 0.08), w: 0.3 * u } });
  c.rect(M, M, tw, 13 * u, p.accent, 'Date tile header', { radius: 3 * u });
  c.rect(M, M + 9 * u, tw, 4 * u, p.accent, 'Date tile header base');
  vc(T(c, lab(k, 'month', 'MAR'), M, 0, tw, 5 * u, p.onAccent, 'Month', { role: 'label', align: 'center', maxLines: 1 }), M + 6.5 * u);
  vc(T(c, lab(k, 'day', '20'), M, 0, tw, 20 * u, '#16181d', 'Day', { role: 'head', align: 'center', maxLines: 1 }), M + 13 * u + (thh - 13 * u) / 2);
  stk(c, M + tw + 6 * u, c.W * 0.62 - tw - 2 * M - 6 * u, M, c.H - M, [
    { s: lab(k, 'tag', 'Live webinar'), size: 4 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: [k.time, k.brand].filter(Boolean).join('  ·  '), size: 4.4 * u, color: t.muted, name: 'Details', lines: 1 },
  ], { anchor: 'middle', gap: 2 * u });
}

/* ---------------- LinkedIn banners (1584 x 396) ---------------- */
/** Geometric tiles on the left half, name / tagline / contact on the right. */
export function j4LiGeo(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'dark')), M = 8 * u;
  c.bg(t.bg);
  const s = c.H / 2, cols = [p.accent, p.accent2, mix(p.accent, '#ffffff', 0.4), withAlpha('#ffffff', 0.12), mix(p.accent2, '#000000', 0.25)];
  const nx = Math.ceil((c.W * 0.4) / s);
  for (let i = 0; i < nx; i++) for (let j = 0; j < 2; j++) {
    const kind = (i * 3 + j * 5) % 4;
    const x = i * s, y = j * s, col = cols[(i + j * 2) % cols.length]!;
    if (kind === 0) c.path(x, y, s, s, quarter(s, (['tl', 'br'] as const)[j]!), col, 'Tile');
    else if (kind === 1) c.circle(x + s / 2, y + s / 2, s * 0.42, col, 'Tile');
    else if (kind === 2) c.path(x, y, s, s, pp([[0, s], [s, 0], [s, s]]), col, 'Tile');
    else c.path(x, y, s, s, ring(s, s * 0.14), col, 'Tile');
  }
  c.path(c.W * 0.4 - 4 * u, 0, 24 * u, c.H, pp([[0, 0], [24 * u, 0], [4 * u, c.H], [0, c.H]]), t.bg, 'Tile edge');
  const x0 = c.W * 0.44, w = c.W - x0 - M;
  stk(c, x0, w, M, c.H - M, [
    { s: k.kicker, size: 5 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: 18 * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 6 * u, color: t.muted, name: 'Tagline', lines: 1 },
    { s: contacts(k, false).map((x) => x.text).join('   ·   '), size: 4.8 * u, color: t.muted, name: 'Contacts', lines: 1 },
  ], { anchor: 'middle', align: 'right', gap: 2 * u });
}
/** Photo on the right with a slanted edge, statement in the middle, brand at the right top. */
export function j4LiPhoto(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'light')), M = 8 * u;
  c.bg(t.bg);
  const px = c.W * 0.64;
  const img = c.photoBg(px, 0, c.W - px, c.H, ph(k));
  if (!img) c.rect(px, 0, c.W - px, c.H, lin(150, p.deco, p.accent2), 'Photo fallback');
  c.path(px - 1, 0, 30 * u, c.H, pp([[0, 0], [30 * u, 0], [0, c.H]]), t.bg, 'Photo slant');
  c.path(px + 22 * u, 0, 8 * u, c.H, pp([[6 * u, 0], [8 * u, 0], [-28 * u, c.H], [-30 * u, c.H]]), p.accent, 'Accent stripe');
  const x0 = c.W * 0.3, w = px - x0 - 6 * u;
  stk(c, x0, w, M, c.H - M, [
    { s: k.kicker, size: 5 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: 17 * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    { s: k.sub, size: 5.6 * u, color: t.muted, name: 'Tagline', lines: 2 },
  ], { anchor: 'middle', gap: 2 * u });
  c.path(0, 0, c.W * 0.26, c.H, plusGrid(c.W * 0.26, c.H, 9 * u, 1.2 * u, 0.25 * u), withAlpha(t.ink, 0.12), 'Deco plus grid');
}
/** Headline + three proof stats on the right. */
export function j4LiStats(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, t = th(c, mode(k, 'brand')), M = 8 * u;
  c.bg(t.bg);
  c.path(-20 * u, -20 * u, 120 * u, 120 * u, arcsD(120 * u, 7, 0.4 * u), withAlpha(t.ink, 0.16), 'Deco arcs');
  const st = k.stats ?? [];
  const x0 = c.W * 0.3, sw = c.W * 0.36;
  stk(c, x0, c.W * 0.3, M, c.H - M, [
    { s: k.kicker, size: 5 * u, role: 'label', color: t.ink, name: 'Kicker' },
    { s: k.head, size: 15 * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    { s: k.web, size: 5 * u, color: t.muted, name: 'Website', lines: 1 },
  ], { anchor: 'middle', gap: 2 * u });
  const gx = c.W - M - sw, cw = sw / Math.max(1, st.length);
  st.forEach((s, i) => {
    const x = gx + i * cw;
    if (i) c.rect(x, c.H * 0.25, 0.3 * u, c.H * 0.5, withAlpha(t.ink, 0.3), 'Stat divider');
    const v = c.text(s.v, { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 22 * u, role: 'head', name: 'Stat value', color: t.ink, align: 'center', maxLines: 1, ...(hf(k) ? { face: hf(k) } : {}) });
    const l = c.text(s.l, { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 5 * u, name: 'Stat label', color: t.muted, align: 'center', maxLines: 2 });
    const hh = v.h + l.h; v.y = c.H / 2 - hh / 2; l.y = v.y + v.h;
  });
}

/* ---------------- carousels (multi-page square) ---------------- */
function dots(c: Ctx, n: number, i: number, y: number, col: string, dim: string) {
  const u = c.u, s = 1.4 * u, gap = 1.2 * u;
  const w = n * s + (n - 1) * gap + 3 * s;
  let x = c.W / 2 - w / 2;
  for (let j = 0; j < n; j++) { const ww = j === i ? 4 * s : s; c.rect(x, y, ww, s, j === i ? col : dim, 'Progress dot', { radius: s / 2 }); x += ww + gap; }
}
/** Tips carousel: cover hook + one page per tip (big number) + CTA end page. items: "title|body|icon" */
export function j4Carousel(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 8 * u;
  const tips = (k.items ?? []).map(parts);
  const n = tips.length + 2;
  const t = th(c, mode(k, 'light'));
  // cover
  const cb = p.dark ? p.bg : mix(p.ink, p.accent, 0.2), ci = on(cb);
  c.bg(cb);
  c.path(c.W - 60 * u, c.H - 60 * u, 80 * u, 80 * u, arcsD(80 * u, 6, 0.5 * u), withAlpha(p.accent, 0.6), 'Cover arcs');
  brandRow(c, k, M, M, 5 * u, ci, p.accent);
  stk(c, M, c.W - 2 * M, M + 12 * u, c.H - M - 14 * u, [
    { s: k.kicker, size: 3.2 * u, role: 'label', color: readable(p.accent, cb, 4.7), name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'head', color: ci, name: 'Hook', lines: 4, face: hf(k) },
    { s: k.sub, size: 3.6 * u, color: mix(ci, cb, 0.15), name: 'Subheading', lines: 2 },
  ], { anchor: 'middle', gap: 2.4 * u });
  const [sr, stt] = pill(c, lab(k, 'swipe', 'Swipe'), { x: M, y: c.H - M - 8 * u, size: 3 * u, bg: p.accent, color: p.onAccent, name: 'Swipe label' });
  c.path(sr.x + sr.w + 2 * u, sr.y + sr.h / 2 - 2.4 * u, 9 * u, 4.8 * u, arrowR(9 * u, 4.8 * u), ci, 'Swipe arrow');
  void stt;
  // tips
  tips.forEach((tp, i) => {
    c.newPage(undefined, t.bg);
    c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 5 * u, 0.25 * u), withAlpha(t.ink, 0.07), 'Deco dots');
    const num = c.text(String(i + 1).padStart(2, '0'), { x: M, y: M - 2 * u, w: c.W * 0.5, size: 26 * u, role: 'head', name: 'Tip number', color: withAlpha(p.accent, 1), maxLines: 1, face: { font: 'dm-serif-display', weight: 400, lineH: 1 } });
    if (tp[2]) { c.circle(c.W - M - 8 * u, M + 8 * u, 8 * u, mix(p.accent, '#ffffff', 0.85), 'Tip icon bg'); c.icon(tp[2], c.W - M - 12.5 * u, M + 3.5 * u, 9 * u, readable(p.accent, mix(p.accent, '#ffffff', 0.85), 3.2), 'Tip icon'); }
    stk(c, M, c.W - 2 * M, num.y + num.h + 2 * u, c.H - M - 10 * u, [
      { s: tp[0], size: 8 * u, role: 'head', color: t.ink, name: 'Tip title', lines: 3, face: hf(k) },
      { s: tp[1], size: 4 * u, color: t.muted, name: 'Tip text', lines: 6, lineH: 1.5 },
    ], { anchor: 'middle', gap: 3 * u });
    dots(c, n, i + 1, c.H - M - 1 * u, p.accent, withAlpha(t.ink, 0.2));
    L(c, k.brand, M, c.H - M - 2.6 * u, c.W * 0.35, 2.6 * u, t.muted, 'Footer brand');
    L(c, `${i + 2} / ${n}`, c.W * 0.65 - M, c.H - M - 2.6 * u, c.W * 0.35, 2.6 * u, t.muted, 'Page count', 'right');
  });
  // end
  c.newPage(undefined, p.accent);
  c.path(0, 0, c.W, c.H, plusGrid(c.W, c.H, 8 * u, 1 * u, 0.15 * u), withAlpha(p.onAccent, 0.15), 'Deco grid');
  stk(c, M, c.W - 2 * M, M, c.H - M, [
    { s: lab(k, 'endKicker', 'Found this useful?'), size: 3.4 * u, role: 'label', color: p.onAccent, name: 'End kicker' },
    { s: k.cta ?? 'Follow for more', size: 10 * u, role: 'head', color: p.onAccent, name: 'End headline', lines: 3, face: hf(k) },
    { s: [k.brand, k.handle ?? k.web].filter(Boolean).join('  ·  '), size: 3.6 * u, color: p.onAccent, name: 'End brand', lines: 1 },
  ], { anchor: 'middle', align: 'center', gap: 3 * u });
}
/** Step-by-step carousel: colour top band with step badge + big icon, body below, progress bar. */
export function j4CarouselSteps(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 8 * u;
  const steps = (k.items ?? []).map(parts);
  const n = steps.length + 1;
  const t = th(c, mode(k, 'light'));
  const band = p.dark ? p.bg : p.accent, bi = on(band);
  // cover
  c.bg(t.bg);
  c.rect(0, 0, c.W, c.H * 0.56, band, 'Cover band');
  c.circle(c.W * 0.8, c.H * 0.28, 22 * u, withAlpha(bi, 0.14), 'Cover disc');
  c.icon(k.icon ?? 'lucide:list-checks', c.W * 0.8 - 12 * u, c.H * 0.28 - 12 * u, 24 * u, bi, 'Cover icon');
  brandRow(c, k, M, M, 5 * u, bi, withAlpha(bi === '#ffffff' ? '#ffffff' : '#000000', 0.2));
  stk(c, M, c.W * 0.54, M + 10 * u, c.H * 0.56 - 5 * u, [
    { s: k.kicker, size: 3.2 * u, role: 'label', color: bi, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: bi, name: 'Hook', lines: 4, face: hf(k) },
  ], { anchor: 'bottom', gap: 2 * u });
  stk(c, M, c.W - 2 * M, c.H * 0.56 + 5 * u, c.H - M - 6 * u, [
    { s: k.sub, size: 4.2 * u, color: t.ink, name: 'Intro', lines: 4, lineH: 1.5 },
    { s: `${steps.length} ${lab(k, 'unit', 'steps')}  →`, size: 3.4 * u, role: 'label', color: t.acc, name: 'Step count' },
  ], { anchor: 'middle', gap: 2.4 * u });
  const bar = (i: number) => {
    c.rect(M, c.H - M, c.W - 2 * M, 1 * u, withAlpha(t.ink, 0.12), 'Progress track', { radius: 0.5 * u });
    c.rect(M, c.H - M, (c.W - 2 * M) * ((i + 1) / n), 1 * u, p.accent, 'Progress bar', { radius: 0.5 * u });
  };
  bar(0);
  steps.forEach((s, i) => {
    c.newPage(undefined, t.bg);
    c.rect(0, 0, c.W, c.H * 0.4, band, 'Step band');
    c.path(c.W - 50 * u, -10 * u, 60 * u, 60 * u, ring(60 * u, 0.6 * u), withAlpha(bi, 0.2), 'Band ring');
    const bs = 16 * u;
    c.circle(M + bs / 2, c.H * 0.4, bs / 2 + 1 * u, t.bg, 'Step badge ring');
    c.circle(M + bs / 2, c.H * 0.4, bs / 2, mix(band, '#000000', 0.15), 'Step badge');
    vc(c.text(String(i + 1), { x: M, y: 0, w: bs, size: 7 * u, role: 'head', name: 'Step number', color: on(mix(band, '#000000', 0.15)), align: 'center', maxLines: 1 }), c.H * 0.4);
    if (s[2]) c.icon(s[2], c.W - M - 22 * u, c.H * 0.2 - 11 * u, 22 * u, bi, 'Step icon');
    L(c, `${lab(k, 'stepLabel', 'Step')} ${i + 1}`, M, M, c.W * 0.5, 3 * u, bi, 'Step label');
    stk(c, M, c.W - 2 * M, c.H * 0.4 + bs / 2 + 4 * u, c.H - M - 5 * u, [
      { s: s[0], size: 7.6 * u, role: 'head', color: t.ink, name: 'Step title', lines: 3, face: hf(k) },
      { s: s[1], size: 4 * u, color: t.muted, name: 'Step text', lines: 6, lineH: 1.5 },
    ], { anchor: 'middle', gap: 2.6 * u });
    bar(i + 1);
  });
}

/* ---------------- documents (A4) ---------------- */
/** Product one-pager: header, hero statement + laptop, 3 benefits, how-it-works, CTA footer. */
export function j4OnePager(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 7 * u, ink = '#16181d', muted = '#4b5058';
  c.bg('#ffffff');
  const band = p.dark ? p.bg : mix(p.ink, p.accent, 0.25), bi = on(band);
  const hh = c.H * 0.28;
  c.rect(0, 0, c.W, hh, band, 'Hero block');
  c.path(c.W * 0.4, 0, c.W * 0.6, hh, dotsD(c.W * 0.6, hh, 3.4 * u, 0.3 * u), withAlpha(bi, 0.12), 'Hero dots');
  brandRow(c, k, M, M, 5 * u, bi, p.accent);
  if (k.web) T(c, k.web, c.W * 0.5, M + 1 * u, c.W * 0.5 - M, 2.6 * u, mix(bi, band, 0.12), 'Website', { align: 'right', maxLines: 1 });
  stk(c, M, c.W * 0.5, M + 8 * u, hh - 3 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: readable(p.accent, band, 4.7), name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: bi, name: 'Headline', lines: 4, face: hf(k) },
    { s: k.sub, size: 3 * u, color: mix(bi, band, 0.12), name: 'Subheading', lines: 3 },
  ], { anchor: 'middle', gap: 1.8 * u });
  const lw = c.W * 0.4;
  const lp = laptop(c, c.W - M - lw + 2 * u, 10 * u, lw);
  uiDash(c, lp.screen, uiCols(c));
  const bens = (k.items ?? []).map(parts).slice(0, 3);
  const by = lp.all.y + lp.all.h + 5 * u;
  const bw = (c.W - 2 * M - 2 * 4 * u) / 3;
  bens.forEach((b, i) => {
    const x = M + i * (bw + 4 * u);
    const ic = 9 * u;
    c.rect(x, by, ic, ic, mix(p.accent, '#ffffff', 0.86), 'Benefit icon bg', { radius: 2 * u });
    c.icon(b[0] || 'lucide:check', x + ic * 0.2, by + ic * 0.2, ic * 0.6, readable(p.accent, mix(p.accent, '#ffffff', 0.86), 3.2), 'Benefit icon');
    stk(c, x, bw, by + ic + 2 * u, by + ic + 21 * u, [
      { s: b[1], size: 3.8 * u, role: 'head', color: ink, name: 'Benefit title', lines: 2 },
      { s: b[2], size: 2.8 * u, color: muted, name: 'Benefit text', lines: 4, lineH: 1.45 },
    ], { anchor: 'top', gap: 1 * u });
  });
  const steps = parts(lab(k, 'steps')).filter(Boolean);
  const footH = 16 * u, sy = Math.max(by + 31 * u, by + 26 * u + (c.H - footH - (by + 26 * u) - 22 * u) / 2);
  if (steps.length) {
    L(c, lab(k, 'stepsLabel', 'How it works'), M, sy, c.W - 2 * M, 2.8 * u, readable(p.accent, '#ffffff', 4.7), 'Section label');
    const sw = (c.W - 2 * M) / steps.length, cy = sy + 9 * u;
    c.rect(M + sw / 2, cy - 0.15 * u, sw * (steps.length - 1), 0.3 * u, '#d4d6db', 'Steps line');
    steps.forEach((s, i) => {
      const cx = M + sw * i + sw / 2;
      c.circle(cx, cy, 4 * u, i === 0 ? p.accent : '#ffffff', 'Step dot', { stroke: { c: p.accent, w: 0.4 * u } });
      vc(c.text(String(i + 1), { x: cx - 4 * u, y: 0, w: 8 * u, size: 3 * u, role: 'head', name: 'Step number', color: i === 0 ? p.onAccent : readable(p.accent, '#ffffff', 4.7), align: 'center', maxLines: 1 }), cy);
      c.text(s, { x: cx - sw / 2 + 1 * u, y: cy + 5.4 * u, w: sw - 2 * u, size: 2.8 * u, name: 'Step text', color: ink, align: 'center', maxLines: 2 });
    });
  }
  const fy = c.H - footH;
  c.rect(0, fy, c.W, footH, mix(p.accent, '#ffffff', 0.9), 'Footer');
  stk(c, M, c.W * (k.price ? 0.5 : 0.7), fy + 2.4 * u, c.H - 2.4 * u, [
    { s: k.cta, size: 4.6 * u, role: 'head', color: ink, name: 'CTA headline', lines: 2 },
    { s: contacts(k, false).map((x) => x.text).join('   ·   '), size: 2.8 * u, color: muted, name: 'Contacts', lines: 2 },
  ], { anchor: 'middle', gap: 1.2 * u });
  if (k.price) {
    const [pr_] = pill(c, k.price, { x: c.W - M, y: fy + footH / 2 - 4 * u, size: 3.2 * u, bg: p.accent, color: p.onAccent, anchor: 'right', name: 'Price pill' });
    void pr_;
  }
}
/** Datasheet: title band, phone with app left, spec table right, features, certifications row, footer. */
export function j4Datasheet(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 7 * u, ink = '#16181d', muted = '#4b5058';
  c.bg('#ffffff');
  const band = p.dark ? p.bg : mix(p.ink, '#000000', 0.1), bi = on(band);
  c.rect(0, 0, c.W, 30 * u, band, 'Title band');
  c.rect(0, 30 * u, c.W, 0.8 * u, p.accent, 'Title band edge');
  brandRow(c, k, M, M, 4.6 * u, bi, p.accent);
  L(c, lab(k, 'docType', 'Datasheet'), c.W / 2, M + 0.6 * u, c.W / 2 - M, 2.6 * u, readable(p.accent, band, 4.7), 'Document type', 'right');
  stk(c, M, c.W - 2 * M, M + 8 * u, 27 * u, [
    { s: k.head, size: 7 * u, role: 'head', color: bi, name: 'Product name', lines: 1, face: hf(k) },
    { s: k.sub, size: 3 * u, color: mix(bi, band, 0.12), name: 'Product tagline', lines: 2 },
  ], { anchor: 'middle', gap: 1 * u });
  const top = 38 * u, footH = 14 * u;
  const pw = c.W * 0.18;
  const pd = phone(c, M + 3 * u, top, pw);
  uiApp(c, pd.screen, uiCols(c), (lab(k, 'ui', 'tasks') as 'tasks'));
  const certs = parts(lab(k, 'certs')).filter(Boolean);
  if (certs.length) {
    const cg = K.chips(c, certs.slice(0, 3), { x: M, y: 0, maxW: pw + 10 * u, size: 2.4 * u, bg: '#ffffff', color: ink, stroke: '#9ca3af' });
    const cb = Math.max(...cg.map((o) => o.y + o.h));
    const dy = c.H - footH - 3 * u - cb;
    for (const o of cg) o.y = Math.round((o.y + dy) * 100) / 100;
  }
  const tx = M + pw + 14 * u, tw = c.W - M - tx;
  const specsR = (k.items ?? []).map(parts);
  L(c, lab(k, 'specLabel', 'Specifications'), tx, top, tw, 2.8 * u, readable(p.accent, '#ffffff', 4.7), 'Section label');
  const rh = 7.2 * u;
  specsR.forEach((r, i) => {
    const y = top + 5 * u + i * rh;
    if (i % 2 === 0) c.rect(tx, y, tw, rh, mix(p.accent, '#ffffff', 0.93), 'Spec stripe', { radius: 0.6 * u });
    vc(T(c, r[0], tx + 2 * u, 0, tw * 0.38, 3 * u, muted, 'Spec name', { maxLines: 1 }), y + rh / 2);
    vc(T(c, r[1], tx + tw * 0.42, 0, tw * 0.58 - 2 * u, 3 * u, ink, 'Spec value', { role: 'head', maxLines: 1 }), y + rh / 2);
  });
  const fy = top + 5 * u + specsR.length * rh + 5 * u;
  const feats = parts(lab(k, 'features')).filter(Boolean);
  L(c, lab(k, 'featLabel', 'Key features'), tx, fy, tw, 2.8 * u, readable(p.accent, '#ffffff', 4.7), 'Section label');
  const colW = (tw - 3 * u) / 2, frh = Math.min(7.4 * u, (c.H - footH - 3 * u - fy - 5 * u) / Math.ceil(feats.length / 2));
  feats.forEach((f, i) => {
    const x = tx + (i % 2) * (colW + 3 * u), y = fy + 5 * u + Math.floor(i / 2) * frh;
    c.icon('lucide:circle-check', x, y + 0.2 * u, 3.2 * u, readable(p.accent, '#ffffff', 3.2), 'Feature icon');
    T(c, f, x + 4.6 * u, y, colW - 4.6 * u, 3 * u, ink, 'Feature', { maxLines: 1 });
  });
  c.rect(0, c.H - footH, c.W, footH, band, 'Footer');
  vc(T(c, contacts(k, false).map((x) => x.text).join('   ·   '), M, 0, c.W - 2 * M - 16 * u, 2.8 * u, bi, 'Contacts', { maxLines: 1 }), c.H - footH / 2);
  qrish(c, c.W - M - 11 * u, c.H - footH / 2 - 5.5 * u, 11 * u, '#16181d');
  void browser; void fx; void ph;
}
