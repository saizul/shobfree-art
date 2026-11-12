/**
 * WP13-A square / portrait social layouts (Facebook, Instagram, LinkedIn, X square, quote, podcast cover).
 * u = 1 % of the short side; every layout adapts to 1:1 and 4:5 (and 1:1 podcast at 3000 px).
 * Original layouts written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { block, brandMark, card, dateTile, detailRows, dk, fade, firework, hasBn, iconList, iconRow, K, laurel, lt, monogram, pill, waveBars, withAlpha, ARCH_MASK } from './social3kit.ts';

const ph = (k: Copy, n = 1, d = 'city') => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;
const tall = (c: Ctx) => c.H / c.W > 1.1;
const qf = (c: Ctx) => (c.H / c.W > 1.5 ? 1.35 : 1);

/** Magazine cover: masthead band, full photo, inset white headline card at the bottom. */
export function s3Magazine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u, bandH = 15 * u;
  c.bg(pal.bg);
  K.photo(c, ph(k), 0, bandH, W, H - bandH, 'none');
  c.rect(0, 0, W, bandH, pal.bg, 'Masthead band');
  const mast = c.text(k.brand ?? 'Journal', { x: M, y: 0, w: W * 0.58, size: 9 * u, role: 'head', name: 'Masthead', color: pal.ink, maxLines: 1, lineH: 1 });
  K.centerY(mast, bandH / 2);
  const iss = c.text(k.note ?? k.date ?? '', { x: W * 0.66, y: 0, w: W * 0.34 - M, size: 2.6 * u, role: 'label', name: 'Issue', color: pal.muted, align: 'right', maxLines: 2 });
  K.centerY(iss, bandH / 2);
  c.rect(0, bandH - 0.6 * u, W, 0.6 * u, pal.accent, 'Masthead rule');
  if (k.kicker) {
    const [r, t] = pill(c, k.kicker, { x: M, y: bandH + 4 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
    void r; void t;
  }
  const cw = W - 2 * M, chMax = H * (tall(c) ? 0.4 : 0.44);
  const box = c.rect(M, H - M - chMax, cw, chMax, pal.surface, 'Headline card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, u, 4 * u) });
  const res = block(c, k, { x: M + 5 * u, w: cw - 10 * u, y0: box.y + 5 * u, y1: H - M - 5 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 7.2 * u, sub: 3.3 * u, kicker: 'none', ctaBg: pal.ink, ctaFg: pal.surface, rows: 'row', anchor: 'bottom', mark: pal.accent, headLines: 3 });
  box.y = Math.round((res.top - 5 * u) * 100) / 100;
  box.h = Math.round((H - M - box.y) * 100) / 100;
}

/** Photo on top with a slanted lower edge + accent stripe, text block below, price sticker on the seam. */
export function s3Diagonal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const pH = H * (tall(c) ? 0.56 : 0.52);
  c.bg(lin(180, pal.bg, pal.bg2));
  K.photo(c, ph(k), 0, 0, W, pH, `M0 0H1V.82L0 1Z`);
  c.path(0, pH * 0.82 - 1 * u, W, pH * 0.18 + 4 * u, `M0 ${pH * 0.18 + 1 * u}L${W} 0L${W} ${2.6 * u}L0 ${pH * 0.18 + 3.6 * u}Z`, pal.accent, 'Seam stripe');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.7 * u, bg: pal.surface, color: pal.ink, name: 'Tag' });
  if (k.price) {
    const R = 11 * u, cx = W - M - R, cy0 = pH * 0.86;
    c.path(cx - R, cy0 - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 20), pal.accent2, 'Price badge', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.8 * u, 2.5 * u) });
    const p = c.text(k.price, { x: cx - R * 0.78, y: 0, w: R * 1.56, size: 5.2 * u, role: 'num', name: 'Price', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1 });
    K.centerY(p, cy0);
  }
  block(c, k, { x: M, w: W - 2 * M - (k.price ? 18 * u : 0), y0: pH + 3 * u, y1: H - M - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, ctaFg: pal.onAccent, head: 8 * u, sub: 3.5 * u, kicker: 'none', mark: pal.accent, headLines: 3, rows: 'row' });
  brandMark(c, k.brand, M, H - M - 2 * u, 2.5 * u, pal.muted, pal.accent);
  if (k.handle || k.web) c.text(k.handle ?? k.web, { x: W / 2, y: H - M - 2 * u, w: W / 2 - M, size: 2.5 * u, name: 'Handle', color: pal.muted, align: 'right', maxLines: 1 });
}

/** Event: big date tile + headline, rounded photo strip, details and CTA. */
export function s3DateEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.circle(W * 0.92, H * 0.06, 30 * u, pal.deco, 'Deco circle', { opacity: 0.8 });
  c.path(W - 30 * u, H * 0.5, 24 * u, 24 * u, A.dotGrid(24 * u, 24 * u, 7, 7, 0.55 * u), pal.accent2, 'Dot grid', { opacity: 0.5 });
  const tw = 24 * u;
  dateTile(c, M, M, tw, k.labels?.day ?? '18', k.labels?.month ?? 'JUN', { bg: pal.surface, fg: pal.ink, band: pal.accent, bandFg: pal.onAccent, week: k.labels?.week });
  const hx = M + tw + 5 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: hx, y: 0, w: W - hx - M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
      c.text(k.head, { x: hx, y: 0, w: W - hx - M, size: 7.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
    ],
    { y0: M, y1: M + tw * 1.12 + 2 * u, gap: () => 1.6 * u, anchor: 'middle' },
  );
  const py = M + tw * 1.12 + 6 * u, pH = H * (tall(c) ? 0.33 : 0.28);
  K.photo(c, ph(k), M, py, W - 2 * M, pH, 'rounded');
  const rows = detailRows(k, 3);
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
      rows.length ? iconRow(c, rows, { y: 0, x0: M, x1: W - M, size: 2.8 * u, color: pal.ink, iconColor: pal.accent }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' }) : null,
    ],
    { y0: py + pH + 4 * u, y1: H - M * 0.8, gap: (s) => [2.6 * u * s, 3 * u * s], anchor: 'middle' },
  );
}

/** Numbered tips list in cards under a colour header. */
export function s3TipsList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg2);
  const hH = H * (tall(c) ? 0.3 : 0.32);
  c.rect(0, 0, W, hH, lin(135, pal.accent, dk(pal.accent, 0.18)), 'Header');
  c.path(W - 34 * u, -8 * u, 44 * u, 44 * u, A.ring(44 * u, 44 * u, 1.2 * u), withAlpha(pal.onAccent, 0.18), 'Ring');
  c.path(W - 26 * u, 0, 28 * u, 28 * u, A.ring(28 * u, 28 * u, 1.2 * u), withAlpha(pal.onAccent, 0.18), 'Ring 2');
  block(c, k, { x: M, w: W * 0.8, y0: M, y1: hH - 4 * u, ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, kickerFg: pal.onAccent, head: 7.6 * u, sub: 3.2 * u, rows: 'none', headLines: 3, anchor: 'middle' }, []);
  const items = (k.items ?? []).slice(0, 5);
  const top = hH + 4 * u, bottom = H - M - 6 * u, gap = 2 * u;
  const ch = Math.min(15 * u, (bottom - top - gap * (items.length - 1)) / items.length);
  items.forEach((it, i) => {
    const y = top + i * (ch + gap);
    card(c, M, y, W - 2 * M, ch, pal.surface, 'Tip card', 2.2);
    const R = Math.min(ch * 0.32, 5 * u);
    c.circle(M + 4 * u + R, y + ch / 2, R, pal.accent, 'Number disc');
    const n = c.text(hasBn(it) ? K.bnDigits(String(i + 1)) : String(i + 1), { x: M + 4 * u, y: 0, w: 2 * R, size: R * 1.05, role: 'num', name: 'Number', color: pal.onAccent, align: 'center', maxLines: 1 });
    K.centerY(n, y + ch / 2);
    const tx = M + 7 * u + 2 * R;
    const t = c.text(it, { x: tx, y: 0, w: W - M - 4 * u - tx, size: 3.3 * u, name: 'Tip', color: pal.ink, maxLines: 2, maxH: ch - 2 * u });
    K.centerY(t, y + ch / 2);
  });
  c.icon('lucide:bookmark', M, H - M - 3 * u, 3.4 * u, pal.accent, 'Save icon');
  c.text(k.note ?? k.handle ?? '', { x: M + 5 * u, y: H - M - 2.8 * u, w: W / 2, size: 2.5 * u, role: 'label', name: 'Save note', color: pal.muted, maxLines: 1 });
  if (k.brand) c.text(k.brand, { x: W / 2, y: H - M - 2.8 * u, w: W / 2 - M, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Customer review: card with big quote glyph, stars, quote, avatar + name. */
export function s3Testimonial(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.2, 0.1, 1, pal.bg2, pal.bg));
  c.path(0, 0, W, H, A.sparkleField(W, H, r, 6, 1.5 * u, 3 * u), withAlpha(pal.accent2, 0.6), 'Sparkles');
  const cx0 = M, cy0 = H * 0.16, cw = W - 2 * M, chh = H * 0.66;
  card(c, cx0, cy0, cw, chh, pal.surface, 'Review card', 3);
  c.circle(cx0 + 12 * u, cy0, 9 * u, pal.accent, 'Quote disc');
  c.path(cx0 + 7.5 * u, cy0 - 4 * u, 9 * u, 8 * u, A.quoteMarks(9 * u, 8 * u), pal.onAccent, 'Quote marks');
  if (k.kicker) c.text(k.kicker, { x: M, y: M * 0.8, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'right', maxLines: 1 });
  c.path(cx0 + cw - 6 * u - 5 * 4.6 * u, cy0 + 5 * u, 5 * 4.6 * u, 4 * u, K.starRow(5, 4 * u, 0.6 * u), pal.accent2, 'Stars');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: cx0 + 7 * u, y: 0, w: cw - 14 * u, size: 6.4 * u * s, role: 'head', name: 'Review', color: pal.ink }),
    ],
    { y0: cy0 + 12 * u, y1: cy0 + chh - 22 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  const ay = cy0 + chh - 11 * u;
  c.line(cx0 + 7 * u, ay - 5 * u, cw - 14 * u, pal.deco, 0.15 * u, 'Divider');
  monogram(c, k.author ?? 'A B', cx0 + 12 * u, ay + 1 * u, 5 * u, pal.accent2, pal.onAccent2 ?? pal.ink);
  const nm = c.text(k.author ?? '', { x: cx0 + 20 * u, y: ay - 3.4 * u, w: cw - 28 * u, size: 3.2 * u, role: 'label', name: 'Name', color: pal.ink, maxLines: 1 });
  c.text(k.role ?? '', { x: cx0 + 20 * u, y: nm.y + nm.h + 0.4 * u, w: cw - 28 * u, size: 2.6 * u, name: 'Role', color: pal.muted, maxLines: 1 });
  const fy = cy0 + chh + 4 * u;
  brandMark(c, k.brand, W / 2, fy + (H - fy - M) / 2 - 1.5 * u, 2.8 * u, pal.ink, pal.accent, 'center', W - 2 * M);
}

/** Product: headline across the top, big circle photo with offset ring + price sticker, checklist beside it. */
export function s3ProductCircle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(150, pal.bg, pal.bg2));
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 7.4 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    ],
    { y0: M, y1: H * (tall(c) ? 0.3 : 0.3), gap: () => 2 * u, anchor: 'top' },
  );
  const R = (tall(c) ? 27 : 24) * u, pcx = W - M - R + 1 * u;
  const pcy = Math.max(top.bottom + R + 8 * u, (top.bottom + H - M) / 2 + 2 * u);
  c.circle(pcx - 3 * u, pcy + 3 * u, R, pal.accent, 'Circle shadow');
  c.path(pcx - R - 5 * u, pcy - R - 5 * u, 2 * R + 10 * u, 2 * R + 10 * u, A.ring(2 * R + 10 * u, 2 * R + 10 * u, 0.35 * u), pal.ink, 'Outline ring', { opacity: 0.35 });
  K.photo(c, ph(k), pcx - R, pcy - R, 2 * R, 2 * R, 'circle');
  if (k.price) {
    const s = 10 * u, sx = pcx - R * 0.78, sy = pcy - R * 0.72;
    c.path(sx - s, sy - s, 2 * s, 2 * s, A.scallop(2 * s, 2 * s, 18), pal.accent2, 'Price sticker', { rot: -10, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.8 * u, 2 * u) });
    const p = c.text(k.price, { x: sx - s * 0.78, y: 0, w: s * 1.56, size: 4.6 * u, role: 'num', name: 'Price', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2, lineH: 1 });
    K.centerY(p, sy);
  }
  const lw = pcx - R - 8 * u - M;
  const items = (k.items ?? []).slice(0, 4).map((t) => ({ icon: 'lucide:circle-check', text: t }));
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: lw, size: 3.2 * u * s, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
      items.length ? iconList(c, items, { x: M, y: 0, w: lw, size: 3 * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.6 * u }).objs : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 2.9 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action', maxW: lw }) : null,
    ],
    { y0: top.bottom + 8 * u, y1: H - M - 5 * u, gap: (s) => [3 * u * s, 3.6 * u * s], anchor: 'middle' },
  );
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 1 * u, w: W / 2, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 });
}

/** This or that: question on top, two photos with a VS disc, option labels under each. */
export function s3ThisOrThat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u, g = 2.5 * u;
  c.bg(pal.bg);
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 7.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
    ],
    { y0: M, y1: H * 0.24, gap: () => 1.5 * u, anchor: 'middle' },
  );
  const py = Math.max(top.bottom + 4 * u, H * 0.26), pw = (W - 2 * M - g) / 2, pH = H - py - M - 16 * u;
  const opts = k.items ?? ['This', 'That'];
  [0, 1].forEach((i) => {
    const x = M + i * (pw + g);
    K.photo(c, ph(k, i + 1, 'food'), x, py, pw, pH, 'rounded');
    const col = i ? pal.accent2 : pal.accent;
    const fg = i ? pal.onAccent2 ?? pal.ink : pal.onAccent;
    const [r0, t0] = pill(c, opts[i] ?? '', { x: x + pw / 2, y: py + pH + 3 * u, size: 3.4 * u, bg: col, color: fg, anchor: 'center', name: `Option ${i + 1}`, maxW: pw - 4 * u });
    void r0; void t0;
  });
  const R = 8 * u, vx = W / 2, vy = py + pH / 2;
  c.circle(vx, vy, R + 1.2 * u, pal.bg, 'VS ring');
  c.circle(vx, vy, R, pal.ink, 'VS disc');
  const vs = c.text(k.labels?.vs ?? 'VS', { x: vx - R, y: 0, w: 2 * R, size: 5 * u, role: 'num', name: 'VS', color: pal.bg, align: 'center', maxLines: 1 });
  K.centerY(vs, vy);
  const foot = k.sub ?? k.handle;
  if (foot) c.text(foot, { x: M, y: H - M - 3 * u, w: W - 2 * M, size: 2.7 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Survey / report: headline + horizontal percentage bars + source note. */
export function s3Stats(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, 2.2 * u, H, pal.accent, 'Edge bar');
  const top = block(c, k, { x: M, w: W - 2 * M, y0: M, y1: H * 0.36, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 6.8 * u, sub: 3.2 * u, rows: 'none', anchor: 'top', mark: pal.accent, headLines: 3 }, []);
  const stats = (k.stats ?? []).slice(0, 4);
  const y0 = top.bottom + 5 * u, y1 = H - M - 8 * u;
  const rowH = Math.min(15 * u, (y1 - y0) / Math.max(1, stats.length));
  stats.forEach((st, i) => {
    const y = y0 + i * rowH;
    const pct = Math.min(100, parseFloat(st.v.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))) || 50);
    const lab = c.text(st.l, { x: M, y, w: W * 0.62, size: 3 * u, name: 'Bar label', color: pal.ink, maxLines: 1 });
    const v = c.text(st.v, { x: W * 0.62, y: y - 1 * u, w: W * 0.38 - M, size: 5 * u, role: 'num', name: 'Bar value', color: i === 0 ? pal.accent : pal.ink, align: 'right', maxLines: 1 });
    const by = Math.max(lab.y + lab.h, v.y + v.h) + 1.2 * u, bw = W - 2 * M;
    c.rect(M, by, bw, 2.4 * u, pal.deco, 'Bar track', { radius: 1.2 * u });
    c.rect(M, by, bw * pct / 100, 2.4 * u, i === 0 ? pal.accent : dk(pal.deco, 0.35), 'Bar fill', { radius: 1.2 * u });
  });
  c.line(M, H - M - 5 * u, W - 2 * M, pal.deco, 0.12 * u, 'Divider');
  if (k.note) c.text(k.note, { x: M, y: H - M - 3.5 * u, w: W * 0.6, size: 2.3 * u, name: 'Source', color: pal.muted, maxLines: 1 });
  brandMark(c, k.brand, W - M, H - M - 3.5 * u, 2.4 * u, pal.ink, pal.accent, 'right');
}

/** Hiring: megaphone disc, headline, role cards (role|type), perks row, apply band. */
export function s3Hiring(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(165, pal.bg, pal.bg2));
  c.path(W - 40 * u, -12 * u, 52 * u, 52 * u, K.arcBands(52 * u, 52 * u, 4, 1.2 * u, 2.4 * u), withAlpha(pal.accent, 0.25), 'Arc bands');
  c.circle(W - M - 8 * u, M + 8 * u, 8 * u, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:megaphone', W - M - 12.5 * u, M + 3.5 * u, 9 * u, pal.onAccent, 'Megaphone');
  const top = block(c, k, { x: M, w: W - 2 * M - 20 * u, y0: M, y1: H * 0.36, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 8.5 * u, sub: 3.2 * u, rows: 'none', anchor: 'top', mark: pal.accent, headLines: 3 }, []);
  const roles = (k.items ?? []).slice(0, 4).map((s) => s.split('|'));
  const bandH = 12 * u;
  const y0 = top.bottom + 4 * u, y1 = H - bandH - 5 * u, g = 1.8 * u;
  const rh = Math.min(14 * u, (y1 - y0 - g * (roles.length - 1)) / Math.max(1, roles.length));
  const listH = roles.length * rh + (roles.length - 1) * g, ly0 = y0 + (y1 - y0 - listH) / 2;
  if (k.labels?.roles) c.text(k.labels.roles, { x: M, y: ly0 - 6 * u, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Roles label', color: pal.muted, maxLines: 1 });
  roles.forEach(([role, type], i) => {
    const y = ly0 + i * (rh + g);
    c.rect(M, y, W - 2 * M, rh, pal.surface, 'Role card', { radius: 1.6 * u, stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } });
    c.rect(M, y, 1.2 * u, rh, pal.accent, 'Role marker');
    const t = c.text(role ?? '', { x: M + 4 * u, y: 0, w: W * 0.55, size: 3.8 * u, role: 'head', name: 'Role', color: pal.ink, maxLines: 1 });
    K.centerY(t, y + rh / 2);
    if (type) {
      const tt = c.text(type, { x: W * 0.55, y: 0, w: W * 0.45 - M - 4 * u, size: 2.6 * u, role: 'label', name: 'Role type', color: pal.muted, align: 'right', maxLines: 1 });
      K.centerY(tt, y + rh / 2);
    }
  });
  c.rect(0, H - bandH, W, bandH, pal.ink, 'Apply band');
  const a = c.text(k.cta ?? 'Apply now', { x: M, y: 0, w: W * 0.45, size: 3.2 * u, role: 'label', name: 'Apply', color: pal.bg, maxLines: 1 });
  K.centerY(a, H - bandH / 2);
  const e = c.text(k.email ?? k.web ?? '', { x: W * 0.45, y: 0, w: W * 0.55 - M, size: 2.8 * u, name: 'Email', color: pal.bg, align: 'right', maxLines: 1 });
  K.centerY(e, H - bandH / 2);
}

/** Webinar / live session: arch photo, LIVE pill, title, host row, date chips. */
export function s3Webinar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, H * 0.62, W, H * 0.38, pal.bg2, 'Lower panel');
  const pw = W * 0.4, pH = H * (tall(c) ? 0.5 : 0.56), px = W - M - pw;
  c.path(px - 3 * u, M + 3 * u, pw, pH, `M0 ${pH}V${pw / 2}A${pw / 2} ${pw / 2} 0 0 1 ${pw} ${pw / 2}V${pH}Z`, pal.accent, 'Arch shadow');
  K.photo(c, ph(k, 1, 'workspace'), px, M, pw, pH, ARCH_MASK);
  const live = pill(c, k.kicker ?? 'LIVE', { x: M, y: M, size: 2.7 * u, bg: pal.accent, color: pal.onAccent, name: 'Live tag' });
  c.circle(live[0].x + live[0].w + 3 * u, live[0].y + live[0].h / 2, 1.2 * u, pal.accent, 'Live dot');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: px - M - 4 * u, size: 7.2 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 5 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: px - M - 4 * u, size: 3.2 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
    ],
    { y0: live[0].y + live[0].h + 4 * u, y1: M + pH, gap: (s) => [2.5 * u * s], anchor: 'middle' },
  );
  const hy = M + pH + 6 * u;
  monogram(c, k.name ?? k.author ?? 'A', M + 5.5 * u, hy + 5.5 * u, 5.5 * u, pal.ink, pal.bg);
  const n = c.text(k.name ?? '', { x: M + 14 * u, y: hy + 0.6 * u, w: W * 0.5, size: 3.3 * u, role: 'head', name: 'Host', color: pal.ink, maxLines: 1 });
  c.text(k.role ?? '', { x: M + 14 * u, y: n.y + n.h + 0.4 * u, w: W * 0.5, size: 2.6 * u, name: 'Host role', color: pal.muted, maxLines: 1 });
  const rows = detailRows(k, 2);
  const ry = hy + 15 * u;
  if (rows.length) iconRow(c, rows, { y: ry, x0: M, x1: W - M, size: 2.9 * u, color: pal.ink, iconColor: pal.accent });
  if (k.cta) pill(c, k.cta, { x: W - M, y: H - M - 6.5 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Call to action' });
  if (k.web) c.text(k.web, { x: M, y: H - M - 4.6 * u, w: W * 0.5, size: 2.5 * u, name: 'Website', color: pal.muted, maxLines: 1 });
}

/** 2x2 photo collage with a round centre badge carrying the headline. */
export function s3Collage4(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = 1.6 * u;
  c.bg(pal.bg);
  const cw = (W - 3 * g) / 2, chh = (H - 3 * g) / 2;
  for (let i = 0; i < 4; i++) K.photo(c, ph(k, i + 1, ph(k)), g + (i % 2) * (cw + g), g + Math.floor(i / 2) * (chh + g), cw, chh, 'rounded');
  const R = (tall(c) ? 25 : 23) * u, cx = W / 2, cyy = H / 2;
  c.circle(cx, cyy, R + 2.2 * u, pal.bg, 'Badge ring');
  c.circle(cx, cyy, R, pal.accent, 'Badge', { shadow: shadow(withAlpha('#000000', 0.25), 0, u, 3 * u) });
  c.path(cx - R + 2 * u, cyy - R + 2 * u, 2 * R - 4 * u, 2 * R - 4 * u, A.ring(2 * R - 4 * u, 2 * R - 4 * u, 0.25 * u), withAlpha(pal.onAccent, 0.6), 'Badge inner ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: cx - R * 0.66, y: 0, w: R * 1.32, size: 2.4 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: cx - R * 0.74, y: 0, w: R * 1.48, size: 6 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, align: 'center', maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: cx - R * 0.62, y: 0, w: R * 1.24, size: 2.6 * u, name: 'Subheading', color: pal.onAccent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: cyy - R * 0.7, y1: cyy + R * 0.7, gap: () => 1.3 * u, anchor: 'middle' },
  );
  if (k.handle ?? k.brand) {
    const [r0] = pill(c, k.handle ?? k.brand ?? '', { x: cx, y: H - g - 9 * u, size: 2.6 * u, bg: pal.bg, color: pal.ink, anchor: 'center', name: 'Handle' });
    void r0;
  }
}

/** Pure typography: stacked words alternating solid and outline, details below. */
export function s3TypeStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.hatch(W, H, 40, 0.12 * u), withAlpha(pal.ink, 0.05), 'Hatch');
  const words = (k.items?.length ? k.items : (k.head ?? '').split(' ')).slice(0, 4);
  const footH = 22 * u;
  const avail = H - 2 * M - footH;
  const each = avail / words.length;
  const objs: Obj[] = [];
  words.forEach((w, i) => {
    const hollow = i % 2 === 1;
    const t = c.text(w, { x: M, y: 0, w: W - 2 * M, size: Math.min(each * 0.95, 30 * u), role: 'head', name: hollow ? 'Outline word' : 'Word', color: hollow ? pal.accent : pal.ink, maxLines: 1, lineH: 0.95, ...(hollow ? { extra: { hollow: true, stroke: { c: pal.accent, w: 0.35 * u } } } : {}) });
    objs.push(t);
  });
  const total = objs.reduce((s, o) => s + o.h, 0) + (objs.length - 1) * 0.5 * u;
  let y = M + (avail - total) / 2;
  for (const o of objs) { o.y = Math.round(y * 100) / 100; y += o.h + 0.5 * u; }
  c.rect(M, H - M - footH + 2 * u, 14 * u, 1 * u, pal.accent, 'Accent rule');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: k.cta ? W * 0.58 : W * 0.7, size: 3.2 * u * s, name: 'Subheading', color: pal.ink, maxLines: 3 }) : null,
      k.brand || k.handle ? c.text([k.brand, k.handle].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }) : null,
    ],
    { y0: H - M - footH + 5 * u, y1: H - M, gap: () => 2 * u, anchor: 'top' },
  );
  if (k.cta) pill(c, k.cta, { x: W - M, y: H - M - footH + 5 * u, size: 2.7 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action' });
}

/** News card: brand bar, photo, label chip, bold headline, footer with source. */
export function s3News(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u, barH = 10 * u;
  c.bg(pal.surface);
  c.rect(0, 0, W, barH, pal.ink, 'Brand bar');
  const b = c.text(k.brand ?? '', { x: M, y: 0, w: W * 0.6, size: 3.4 * u, role: 'head', name: 'Outlet', color: pal.surface, maxLines: 1 });
  K.centerY(b, barH / 2);
  const d = c.text(k.date ?? '', { x: W * 0.5, y: 0, w: W * 0.5 - M, size: 2.5 * u, name: 'Date', color: pal.surface, align: 'right', maxLines: 1 });
  K.centerY(d, barH / 2);
  const pH = H * (tall(c) ? 0.46 : 0.44);
  K.photo(c, ph(k), 0, barH, W, pH, 'none');
  c.rect(0, barH + pH, W, 1 * u, pal.accent, 'Accent rule');
  if (k.kicker) pill(c, k.kicker, { x: M, y: barH + pH - 3.2 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'Label', radius: 0.6 * u });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 6.4 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.1 * u * s, name: 'Summary', color: pal.muted, maxLines: 3 }) : null,
    ],
    { y0: barH + pH + 6 * u, y1: H - M - 7 * u, gap: (s) => [2.2 * u * s], anchor: 'middle' },
  );
  c.line(M, H - M - 4.5 * u, W - 2 * M, pal.deco, 0.12 * u, 'Divider');
  c.text(k.web ?? k.handle ?? '', { x: M, y: H - M - 3 * u, w: W * 0.6, size: 2.4 * u, role: 'label', name: 'Source', color: pal.muted, maxLines: 1 });
  c.text(k.note ?? '', { x: W * 0.5, y: H - M - 3 * u, w: W * 0.5 - M, size: 2.4 * u, name: 'Note', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Milestone: laurel around a big number, thank-you headline, sparkles. */
export function s3Milestone(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.35, 0.9, pal.bg2, pal.bg));
  c.path(0, 0, W, H * 0.6, A.confetti(W, H * 0.6, r, 34, 1.4 * u), withAlpha(pal.accent2, 0.7), 'Confetti');
  const cyy = H * (tall(c) ? 0.33 : 0.36), LW = 64 * u, LH = 40 * u;
  c.path(W / 2 - LW / 2, cyy - LH * 0.55, LW, LH, laurel(LW, LH, 8), pal.accent, 'Laurel', {});
  const n = c.text(k.off ?? k.stats?.[0]?.v ?? '1K', { x: W * 0.2, y: 0, w: W * 0.6, size: 20 * u, role: 'num', name: 'Number', color: pal.ink, align: 'center', maxLines: 1, lineH: 0.95 });
  K.centerY(n, cyy - 3 * u);
  const [, l] = pill(c, k.note ?? k.stats?.[0]?.l ?? '', { x: W / 2, y: n.y + n.h + 1 * u, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Number label' });
  block(c, { ...k, kicker: undefined }, { x: M, w: W - 2 * M, y0: Math.max(l.y + l.h, cyy + LH * 0.45) + 5 * u, y1: H - M - 6 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, ctaFg: pal.onAccent, head: 7.5 * u, sub: 3.2 * u, rows: 'none', headLines: 2 }, []);
  if (k.kicker) pill(c, k.kicker, { x: W / 2, y: M, size: 2.6 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Tag' });
  brandMark(c, k.brand, W / 2, H - M - 2 * u, 2.5 * u, pal.muted, pal.accent, 'center', W - 2 * M);
}

/** Two tilted polaroids with tape, script caption headline below. */
export function s3Polaroids(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg2);
  c.path(0, 0, W, H, A.dotGrid(W, H, 24, Math.round(24 * H / W), 0.18 * u), withAlpha(pal.ink, 0.12), 'Dot paper');
  const pw = W * 0.44, pH = pw * 1.18, top = M + 2 * u;
  const pols: [number, number, number][] = [[M + 2 * u, top + 4 * u, -6], [W - M - pw - 2 * u, top, 5]];
  pols.forEach(([x, y, rot], i) => {
    c.rect(x, y, pw, pH, pal.surface, 'Polaroid', { rot, shadow: shadow(withAlpha('#000000', 0.22), 0, u, 3 * u) });
    const pad = 3 * u;
    const ix = x + pad, iy = y + pad, iw = pw - 2 * pad, ih = pw - 2 * pad;
    // rotate the photo with the frame around the frame centre
    const fcx = x + pw / 2, fcy = y + pH / 2, a = (rot * Math.PI) / 180;
    const pcx = ix + iw / 2, pcy = iy + ih / 2;
    const dx = (pcx - fcx) * Math.cos(a) - (pcy - fcy) * Math.sin(a) + fcx - pcx, dy = (pcx - fcx) * Math.sin(a) + (pcy - fcy) * Math.cos(a) + fcy - pcy;
    K.photo(c, ph(k, i + 1, ph(k)), ix + dx, iy + dy, iw, ih, 'none', undefined, { rot });
    const cap = (k.items ?? [])[i];
    if (cap) {
      const capCy = y + pw + (pH - pw) / 2 - 0.5 * u;
      const ccx = fcx + (fcx - fcx) * Math.cos(a) - (capCy - fcy) * Math.sin(a), ccy = fcy + (fcx - fcx) * Math.sin(a) + (capCy - fcy) * Math.cos(a);
      const t = c.text(cap, { x: 0, y: 0, w: pw - 8 * u, size: 3.4 * u, role: 'script', name: 'Caption', color: pal.ink, align: 'center', maxLines: 1, extra: { rot } });
      t.x = ccx - t.w / 2; t.y = ccy - t.h / 2;
    }
    c.path(x + pw / 2 - 8 * u, y - 2.5 * u, 16 * u, 5 * u, K.tapeD(16 * u, 5 * u), withAlpha(pal.accent2, 0.75), 'Tape', { rot: rot * 1.6 });
  });
  const yb = top + pH + 9 * u;
  block(c, k, { x: M, w: W - 2 * M, y0: yb, y1: H - M, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, ctaFg: pal.onAccent, head: 7 * u, sub: 3.2 * u, headRole: 'script', rows: 'none', headLines: 2 }, []);
}

/** Did-you-know fact card: icon disc, ghost question mark, big fact, source. */
export function s3FactCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  const g = c.text('?', { x: W * 0.42, y: H * 0.02, w: W * 0.56, size: 80 * u, role: 'head', name: 'Ghost mark', color: pal.accent, maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.25), w: 0.4 * u } } });
  c.overlapOk.add(g.id);
  c.circle(M + 9 * u, M + 9 * u, 9 * u, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:lightbulb', M + 3.5 * u, M + 3.5 * u, 11 * u, pal.onAccent, 'Icon');
  const kk = c.text(k.kicker ?? '', { x: M + 22 * u, y: 0, w: W * 0.5, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 });
  K.centerY(kk, M + 9 * u);
  const st = k.stats?.[0];
  c.fitStack(
    (s) => [
      st ? c.text(st.v, { x: M, y: 0, w: W - 2 * M, size: 17 * u * s, role: 'num', name: 'Fact number', color: pal.accent, maxLines: 1, lineH: 0.95 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 6.8 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.78, size: 3.3 * u * s, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
    ],
    { y0: M + 24 * u, y1: H - M - 9 * u, gap: (s) => [2 * u * s, 2.6 * u * s], anchor: 'middle' },
  );
  c.rect(M, H - M - 6 * u, W - 2 * M, 0.25 * u, pal.ink, 'Rule', { opacity: 0.3 });
  if (k.note) c.text(k.note, { x: M, y: H - M - 4 * u, w: W * 0.6, size: 2.3 * u, name: 'Source', color: pal.muted, maxLines: 1 });
  const sw = c.text(k.cta ?? k.handle ?? '', { x: W * 0.5, y: H - M - 4 * u, w: W * 0.5 - M - 6 * u, size: 2.5 * u, role: 'label', name: 'Swipe', color: pal.ink, align: 'right', maxLines: 1 });
  if (k.cta) c.icon('lucide:arrow-right', W - M - 4.5 * u, sw.y + sw.h / 2 - 2 * u, 4 * u, pal.accent, 'Arrow');
}

/* ---------------- quote cards ---------------- */

/** Serif quote on paper: big quote marks, centred quote, rule, author, corner flourishes. */
export function q3Serif(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 10 * u;
  c.bg(rad(0.5, 0.45, 0.8, pal.bg, pal.bg2));
  const fs = 16 * u;
  c.path(5 * u, 5 * u, fs, fs, A.cornerFlourish(fs, fs), pal.accent2, 'Flourish TL');
  c.path(W - 5 * u - fs, 5 * u, fs, fs, A.cornerFlourish(fs, fs), pal.accent2, 'Flourish TR', { flipX: true });
  c.path(5 * u, H - 5 * u - fs, fs, fs, A.cornerFlourish(fs, fs), pal.accent2, 'Flourish BL', { flipY: true });
  c.path(W - 5 * u - fs, H - 5 * u - fs, fs, fs, A.cornerFlourish(fs, fs), pal.accent2, 'Flourish BR', { flipX: true, flipY: true });
  const qy = H * (tall(c) ? 0.24 : 0.16);
  c.path(W / 2 - 7 * u, qy, 14 * u, 12 * u, A.quoteMarks(14 * u, 12 * u), pal.accent, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: M, y: 0, w: W - 2 * M, size: 8.2 * u * s * qf(c), role: 'head', name: 'Quote', color: pal.ink, align: 'center', italic: true }),
      c.rect(W / 2 - 6 * u, 0, 12 * u, 0.5 * u, pal.accent, 'Rule'),
      c.text(k.author ?? '', { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Author', color: pal.muted, align: 'center', maxLines: 2 }),
    ],
    { y0: qy + 16 * u, y1: H - M - 4 * u, gap: (s) => [4 * u * s, 3 * u * s], anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M + 1 * u, w: W - 2 * M, size: 2.3 * u, name: 'Handle', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Photo top half, colour block below with a quote disc on the seam. */
export function q3PhotoHalf(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const pH = H * (tall(c) ? 0.46 : 0.44);
  c.bg(pal.accent);
  K.photo(c, ph(k, 1, 'nature'), 0, 0, W, pH, 'none');
  c.circle(W / 2, pH, 9 * u, pal.accent, 'Quote disc ring');
  c.circle(W / 2, pH, 7.5 * u, pal.onAccent, 'Quote disc');
  c.path(W / 2 - 4 * u, pH - 3.5 * u, 8 * u, 7 * u, A.quoteMarks(8 * u, 7 * u), pal.accent, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? k.head, { x: M, y: 0, w: W - 2 * M, size: 7 * u * s * qf(c), role: 'head', name: 'Quote', color: pal.onAccent, align: 'center' }),
      c.text(k.author ? `— ${k.author}` : '', { x: M, y: 0, w: W - 2 * M, size: 2.9 * u, role: 'label', name: 'Author', color: pal.onAccent, align: 'center', maxLines: 2 }),
    ],
    { y0: pH + 12 * u, y1: H - M - 3 * u, gap: (s) => [3.5 * u * s], anchor: 'middle' },
  );
  if (k.handle) c.text(k.handle, { x: M, y: H - M + 0.5 * u, w: W - 2 * M, size: 2.3 * u, name: 'Handle', color: pal.onAccent, align: 'center', maxLines: 1 });
}

/** Thick colour frame, left rule, big left-aligned quote, ghost mark. */
export function q3Frame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = 4.5 * u, M = F + 9 * u;
  c.bg(pal.accent);
  c.rect(F, F, W - 2 * F, H - 2 * F, pal.bg, 'Inner panel');
  c.path(W - F - 36 * u, F + 4 * u, 32 * u, 28 * u, A.quoteMarks(32 * u, 28 * u), withAlpha(pal.accent, 0.12), 'Ghost quote');
  const res = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M + 4 * u, y: 0, w: W - 2 * M - 4 * u, size: 2.7 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.quote ?? k.head, { x: M + 4 * u, y: 0, w: W - 2 * M - 4 * u, size: 8 * u * s * qf(c), role: 'head', name: 'Quote', color: pal.ink }),
      c.text(k.author ? `— ${k.author}` : '', { x: M + 4 * u, y: 0, w: W - 2 * M - 4 * u, size: 3 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 2 }),
    ],
    { y0: M + 8 * u, y1: H - M - 6 * u, gap: (s) => [2.5 * u * s, 4 * u * s], anchor: 'middle' },
  );
  c.rect(M, res.top, 1.1 * u, res.bottom - res.top, pal.accent, 'Quote rule');
  if (k.handle || k.brand) c.text(k.handle ?? k.brand, { x: W / 2, y: H - F - 7 * u, w: W / 2 - F - 5 * u, size: 2.4 * u, role: 'label', name: 'Handle', color: pal.muted, align: 'right', maxLines: 1 });
}

/* ---------------- podcast covers (3000 x 3000) ---------------- */

/** Mic in concentric rings, show title, host, episode pill. */
export function p3Mic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(rad(0.5, 0.32, 0.9, pal.bg2, pal.bg));
  const cx = W / 2, cyy = H * 0.33;
  for (let i = 4; i >= 1; i--) {
    const R = 9 * u + i * 5.2 * u;
    c.path(cx - R, cyy - R, 2 * R, 2 * R, A.ring(2 * R, 2 * R, 0.35 * u), withAlpha(pal.accent, 0.18 + (4 - i) * 0.12), `Ring ${i}`);
  }
  c.circle(cx, cyy, 11 * u, pal.accent, 'Mic disc', { shadow: shadow(withAlpha('#000000', 0.3), 0, u, 3 * u) });
  c.icon(k.icon ?? 'lucide:mic', cx - 6.5 * u, cyy - 6.5 * u, 13 * u, pal.onAccent, 'Mic');
  block(c, k, { x: M, w: W - 2 * M, y0: H * 0.6, y1: H - M - 7 * u, align: 'center', ink: pal.ink, muted: pal.muted, accent: pal.accent, kicker: 'text', head: 9.5 * u, sub: 3.4 * u, rows: 'none', headLines: 2, mark: pal.accent }, []);
  if (k.note) pill(c, k.note, { x: W / 2, y: H - M - 5 * u, size: 2.6 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Episode' });
}

/** Big title top-left, waveform across the middle, host + play button. */
export function p3Wave(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, role: 'head', name: 'Show title', color: pal.ink, maxLines: 3, lineH: 1 }),
    ],
    { y0: M, y1: H * 0.44, gap: () => 2 * u, anchor: 'top' },
  );
  c.path(M, H * 0.5, W - 2 * M, 18 * u, waveBars(W - 2 * M, 18 * u, 34, r), pal.accent, 'Waveform');
  c.circle(W - M - 8 * u, H - M - 8 * u, 8 * u, pal.accent, 'Play disc');
  c.path(W - M - 10 * u, H - M - 12 * u, 7 * u, 8 * u, `M0 0L${7 * u} ${4 * u}L0 ${8 * u}Z`, pal.onAccent, 'Play');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M - 22 * u, size: 3.6 * u * s, name: 'Host', color: pal.ink, maxLines: 2 }) : null,
      k.note ? c.text(k.note, { x: M, y: 0, w: W - 2 * M - 22 * u, size: 2.8 * u, role: 'label', name: 'Episode', color: pal.muted, maxLines: 1 }) : null,
    ],
    { y0: H * 0.5 + 24 * u, y1: H - M, gap: () => 2 * u, anchor: 'bottom' },
  );
}

/** Photo top, heavy colour band with the title, round episode badge on the seam. */
export function p3PhotoBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u, pH = H * 0.56;
  c.bg(pal.accent);
  K.photo(c, ph(k, 1, 'music'), 0, 0, W, pH, 'none');
  c.rect(0, pH, W, 1.6 * u, pal.accent2, 'Seam');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.8 * u, bg: pal.bg, color: pal.ink, name: 'Tag' });
  if (k.note) {
    const R = 9 * u, bx = W - M - R, by = pH;
    c.circle(bx, by, R, pal.ink, 'Episode badge', { shadow: shadow(withAlpha('#000000', 0.3), 0, u, 3 * u) });
    const t = c.text(k.note, { x: bx - R * 0.75, y: 0, w: R * 1.5, size: 3.6 * u, role: 'num', name: 'Episode', color: pal.bg, align: 'center', maxLines: 2, lineH: 1 });
    K.centerY(t, by);
  }
  block(c, { ...k, kicker: undefined }, { x: M, w: W - 2 * M - 14 * u, y0: pH + 6 * u, y1: H - M, ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, head: 10 * u, sub: 3.6 * u, rows: 'none', headLines: 2, anchor: 'middle' }, []);
}

/** Swiss grid: oversized initials, hairline grid, title + host at the bottom. */
export function p3Grid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  for (let i = 1; i < 4; i++) {
    c.rect(M + ((W - 2 * M) * i) / 4, M, 0.12 * u, H - 2 * M, withAlpha(pal.onAccent, 0.25), 'Grid line');
    c.rect(M, M + ((H - 2 * M) * i) / 4, W - 2 * M, 0.12 * u, withAlpha(pal.onAccent, 0.25), 'Grid line');
  }
  const big = c.text(k.labels?.mark ?? (k.head ?? '').split(' ').map((w) => [...w][0]).join('').slice(0, 3), { x: M - 1 * u, y: M - 3 * u, w: W - 2 * M, size: 46 * u, role: 'head', name: 'Initials', color: pal.onAccent, maxLines: 1, lineH: 0.95 });
  void big;
  c.icon(k.icon ?? 'lucide:headphones', W - M - 9 * u, M + 1 * u, 9 * u, pal.onAccent, 'Headphones');
  c.rect(0, H * 0.62, W, H * 0.38, pal.ink, 'Lower panel');
  block(c, k, { x: M, w: W - 2 * M, y0: H * 0.62 + 6 * u, y1: H - M, ink: pal.bg, muted: pal.bg, accent: pal.bg, kickerFg: pal.bg, head: 9 * u, sub: 3.4 * u, rows: 'none', headLines: 2, anchor: 'middle' }, []);
}
