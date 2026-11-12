/**
 * WP10-B story (1080 x 1920), wide (YouTube, banners, LinkedIn / X headers) and logo layouts.
 * u = 1 % of the short side (the height for wide formats). Original layouts written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { pill, iconRow, iconList } from './common.ts';
import * as K from './social2kit.ts';

const dark = (c: string, t = 0.2) => mix(c, '#000000', t);
const hasBn = (s?: string) => !!s && /[ঀ-৿]/.test(s);

/* ================= stories (keep top 12 % / bottom 15 % free of key text) ================= */

/** Full-bleed photo, dark scrim at the bottom, sticker, text anchored low. */
export function storyFullPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  K.photo(c, k.labels?.photo ?? 'city', 0, 0, W, H, K.MASK.full);
  const sc = pal.dark ? pal.bg : pal.ink, tc = pal.dark ? pal.ink : pal.bg;
  K.scrim(c, 0, H * 0.38, W, H * 0.62, sc);
  if (k.off) {
    const R = 15 * u, cx = W - M - R, cy = H * 0.13 + R;
    c.path(cx - R, cy - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 20), pal.accent, 'Sticker', { rot: 10, shadow: shadow(withAlpha('#000000', 0.3), 0, 1 * u, 3 * u) });
    c.fitStack(
      () => [
        c.text(k.off, { x: cx - R * 0.72, y: 0, w: R * 1.44, size: 8 * u, role: 'num', name: 'Sticker value', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }),
        k.note ? c.text(k.note, { x: cx - R * 0.7, y: 0, w: R * 1.4, size: 3 * u, role: 'label', name: 'Sticker label', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      ],
      { y0: cy - R * 0.7, y1: cy + R * 0.7, gap: () => 0.5 * u, anchor: 'middle' },
    );
  }
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, role: 'head', name: 'Headline', color: tc, lineH: 1.0 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.2 * u * s, name: 'Subheading', color: tc, maxLines: 3 }) : null,
    ],
    { y0: H * 0.55, y1: H * 0.8, gap: (s) => [3.5 * u * s, 3 * u * s], anchor: 'bottom' },
  );
  if (k.cta) {
    c.icon('lucide:chevrons-up', W / 2 - 3.5 * u, H * 0.835, 7 * u, tc, 'Swipe arrow');
    pill(c, k.cta, { x: W / 2, y: H * 0.835 + 8.5 * u, size: 3.4 * u, bg: tc, color: sc, anchor: 'center', name: 'Call to action' });
  }
}

/** Numbered cards stacked down the story. */
export function storyChecklist(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(W * 0.5, -W * 0.18, W * 0.75, W * 0.75, A.blob(W * 0.75, W * 0.75, r, 7, 0.18), pal.deco, 'Blob');
  c.path(-W * 0.2, H * 0.82, W * 0.6, W * 0.6, A.blob(W * 0.6, W * 0.6, r, 7, 0.18), withAlpha(pal.accent2, 0.7), 'Blob bottom');
  const head = c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    ],
    { y0: H * 0.12, y1: H * 0.34, gap: () => 3 * u, anchor: 'bottom' },
  );
  const bn = hasBn(k.head);
  const items = (k.items ?? []).slice(0, 5);
  c.fitStack(
    (s) =>
      items.map((t, i) => {
        const ch = 17 * u * s;
        const card = c.rect(M, 0, W - 2 * M, ch, pal.surface, 'Card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.1), 0, 0.8 * u, 2.5 * u) });
        const disc = c.circle(M + 4 * u + 5 * u, ch / 2, 5 * u, i % 2 ? pal.ink : pal.accent, 'Number disc');
        const num = String(i + 1);
        const n = c.text(bn ? K.bnDigits(num) : num, { x: M + 4 * u, y: 0, w: 10 * u, size: 5 * u, role: 'num', name: 'Number', color: i % 2 ? pal.bg : pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
        n.y = ch / 2 - n.h / 2;
        const tt = c.text(t, { x: M + 18 * u, y: 0, w: W - 2 * M - 22 * u, size: 4.7 * u * s, role: 'body', weight: 600, name: 'Item', color: pal.ink, maxLines: 2 });
        tt.y = ch / 2 - tt.h / 2;
        return [card, disc, n, tt] as Obj[];
      }),
    { y0: head.bottom + 5 * u, y1: H * 0.82, gap: (s) => 2.5 * u * s, anchor: 'top' },
  );
  if (k.cta) pill(c, k.cta, { x: W / 2, y: H * 0.86, size: 3.4 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' });
}

/** Countdown story: time boxes with big numerals, tick ring behind. */
export function storyCountdown(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  const RR = W * 0.55;
  c.path(W / 2 - RR, H * 0.48 - RR, 2 * RR, 2 * RR, K.ticks(2 * RR, 2 * RR, 90, 3 * u, 0.4 * u, 6, 6 * u), withAlpha(pal.accent, 0.35), 'Tick ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
    ],
    { y0: H * 0.12, y1: H * 0.34, gap: () => 2 * u, anchor: 'bottom' },
  );
  const stats = (k.stats ?? [{ v: '02', l: 'Days' }, { v: '14', l: 'Hours' }, { v: '30', l: 'Mins' }]).slice(0, 3);
  const g = 3 * u, bw = (W - 2 * M - g * (stats.length - 1)) / stats.length, bh = bw * 1.15, by = H * 0.48 - bh / 2;
  stats.forEach((st, i) => {
    const x = M + i * (bw + g);
    c.rect(x, by, bw, bh, i === 0 ? pal.accent : pal.surface, 'Time box', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.2), 0, 1 * u, 3 * u) });
    c.rect(x, by + bh / 2 - 0.2 * u, bw, 0.4 * u, withAlpha(pal.ink, 0.12), 'Flip line');
    c.fitStack(
      () => [
        c.text(st.v, { x: x + 2 * u, y: 0, w: bw - 4 * u, size: 15 * u, role: 'num', name: 'Time value', color: i === 0 ? pal.onAccent : pal.ink, align: 'center', maxLines: 1, lineH: 1 }),
        c.text(st.l, { x: x + 2 * u, y: 0, w: bw - 4 * u, size: 3.2 * u, role: 'label', name: 'Time label', color: i === 0 ? pal.onAccent : pal.muted, align: 'center', maxLines: 1 }),
      ],
      { y0: by + 3 * u, y1: by + bh - 3 * u, gap: () => 1.5 * u, anchor: 'middle' },
    );
  });
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.2 * u * s, name: 'Subheading', color: pal.ink, align: 'center', maxLines: 3 }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, role: 'label', name: 'Date', color: pal.accent, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: by + bh + 6 * u, y1: H * 0.8, gap: () => 3 * u, anchor: 'top' },
  );
  if (k.cta) pill(c, k.cta, { x: W / 2, y: H * 0.85, size: 3.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' });
}

/** Product story: tall arch photo on a colour arch, price sticker, text above. */
export function storyProduct(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  const aw = W * 0.86, ah = H * 0.45, ax = (W - aw) / 2, ay = H * 0.36;
  c.path(ax - 3 * u, ay - 3 * u, aw + 6 * u, ah + 3 * u + H, A.archFrame(aw + 6 * u, ah + 3 * u + H, aw / 2 + 3 * u), pal.accent, 'Arch back');
  K.photo(c, k.labels?.photo ?? 'fashion', ax + 4 * u, ay + 4 * u, aw - 8 * u, ah - 4 * u, 'arch');
  c.path(ax - 4 * u, ay + 8 * u, 16 * u, 16 * u, A.sparkle(16 * u, 16 * u), pal.accent2, 'Sparkle');
  c.path(W - M - 30 * u, H * 0.13, 30 * u, 18 * u, K.plusField(30 * u, 18 * u, r, 5, 3 * u, 0.8 * u), withAlpha(pal.accent, 0.5), 'Plus marks');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    ],
    { y0: H * 0.12, y1: ay - 4 * u, gap: () => 2 * u, anchor: 'bottom' },
  );
  if (k.price) {
    const R = 14 * u, cx = W - M - R + 2 * u, cy = ay + ah - 4 * u;
    c.circle(cx, cy, R, pal.ink, 'Price disc', { shadow: shadow(withAlpha('#000000', 0.3), 0, 1 * u, 3 * u) });
    c.fitStack(
      () => [
        k.old ? c.text(k.old, { x: cx - R * 0.75, y: 0, w: R * 1.5, size: 3 * u, name: 'Old price', color: pal.bg, align: 'center', maxLines: 1, extra: { strike: true } }) : null,
        c.text(k.price, { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 6.5 * u, role: 'num', name: 'Price', color: pal.bg, align: 'center', maxLines: 1, lineH: 1 }),
      ],
      { y0: cy - R * 0.7, y1: cy + R * 0.7, gap: () => 0.5 * u, anchor: 'middle' },
    );
  }
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4 * u * s, name: 'Subheading', color: pal.onAccent, align: 'center', maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x: W / 2, y: 0, size: 3.4 * u, bg: pal.onAccent, color: pal.accent, anchor: 'center', name: 'Call to action' }) : null,
    ],
    { y0: ay + ah + 4 * u, y1: H - 6 * u, gap: () => 4 * u, anchor: 'middle' },
  );
}

/* ================= YouTube thumbnails (1280 x 720, u = 7.2 px) ================= */

/** Sunburst behind a round photo, giant two-line headline with a boxed second line, swoop arrow. */
export function ytBurst(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(120, pal.accent, dark(pal.accent, 0.28)));
  const cx = W * 0.79, cy = H * 0.52, R = H * 0.37;
  c.path(cx - W * 0.5, cy - W * 0.5, W, W, A.sunburst(W, W, 28, 0), withAlpha(pal.onAccent, 0.1), 'Sunburst');
  c.circle(cx, cy, R + 2.5 * u, pal.onAccent, 'Photo ring', { shadow: shadow(withAlpha('#000000', 0.35), 0, 1.5 * u, 5 * u) });
  K.photo(c, k.labels?.photo ?? 'workspace', cx - R, cy - R, 2 * R, 2 * R, 'circle');
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 5 * u, bg: pal.ink, color: pal.bg, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.5, size: 17 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 3, lineH: 0.98 }),
      k.head2 ? c.text(k.head2, { x: M + 2 * u, y: 0, w: W * 0.5, size: 10 * u * s, role: 'head', name: 'Headline 2', color: pal.bg, maxLines: 1, extra: { bgBox: { c: pal.ink, pad: 2 * u, radius: 1 * u } } }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u * s, 5 * u * s], anchor: 'middle' },
  );
  c.path(W * 0.5, H * 0.08, 16 * u, 14 * u, K.swoopArrowD(16 * u, 14 * u, 1.4 * u), pal.onAccent, 'Arrow');
}

/** Numbered steps on the left, taped tilted polaroid on the right. */
export function ytSteps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(110, pal.bg, pal.bg2));
  c.path(W * 0.55, 0, W * 0.45, H, K.halftone(W * 0.45, H, 14, 10, 1.3 * u, 'x'), withAlpha(pal.accent, 0.18), 'Halftone');
  const pw = W * 0.34, phh = H * 0.72, px = W * 0.6, py = H * 0.13;
  c.rect(px - 2 * u, py - 2 * u, pw + 4 * u, phh + 10 * u, pal.surface, 'Polaroid', { rot: 4, shadow: shadow(withAlpha('#000000', 0.25), 0, 1.5 * u, 4 * u) });
  K.photo(c, k.labels?.photo ?? 'workspace', px, py, pw, phh, 'rounded', undefined, { rot: 4 });
  c.path(px + pw * 0.3, py - 5 * u, pw * 0.4, 6 * u, K.tapeD(pw * 0.4, 6 * u, 5), withAlpha(pal.accent2, 0.9), 'Tape', { rot: -3 });
  const items = (k.items ?? []).slice(0, 3);
  const bn = hasBn(k.head);
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W * 0.5, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      items.map((t, i) => {
        const disc = c.circle(M + 4 * u, 4 * u, 4 * u, pal.accent, 'Step disc');
        const n = c.text(bn ? K.bnDigits(String(i + 1)) : String(i + 1), { x: M, y: 0, w: 8 * u, size: 5 * u, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
        n.y = 4 * u - n.h / 2;
        const t2 = c.text(t, { x: M + 11 * u, y: 0, w: W * 0.42, size: 5.5 * u * s, role: 'head', weight: 700, name: 'Step', color: pal.ink, maxLines: 1 });
        t2.y = 4 * u - t2.h / 2;
        const g = [disc, n, t2];
        const off = i * 11 * u;
        for (const o of g) o.y += off;
        return g;
      }).flat(),
    ],
    { y0: M, y1: H - M, gap: () => 5 * u, anchor: 'middle' },
  );
}

/** One giant word across the top, photo bottom right, subline bottom left. */
export function ytBigWord(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u;
  c.bg(pal.ink);
  c.rect(0, H * 0.56, W, H * 0.44, pal.accent, 'Lower band');
  c.path(0, H * 0.56 - 3 * u, W, 6 * u, A.zigzag(W, 3 * u, 40), pal.accent, 'Zigzag edge');
  const word = c.text(k.head2 ?? k.head, { x: M, y: M - 2 * u, w: W - 2 * M, size: 34 * u, role: 'head', name: 'Big word', color: pal.bg, maxLines: 1, lineH: 0.95 });
  c.hug(word);
  c.path(word.x + word.w + 1 * u, M, 10 * u, 10 * u, A.sparkle(10 * u, 10 * u), pal.accent2, 'Sparkle');
  const pw = W * 0.38, phh = H * 0.56;
  c.rect(W - M - pw - 1.2 * u, H - M - phh - 1.2 * u, pw + 2.4 * u, phh + 2.4 * u, pal.bg, 'Photo border', { radius: 3 * u, rot: -3, shadow: shadow(withAlpha('#000000', 0.35), 0, 1.2 * u, 4 * u) });
  K.photo(c, k.labels?.photo ?? 'city', W - M - pw, H - M - phh, pw, phh, 'rounded', undefined, { rot: -3 });
  c.fitStack(
    (s) => [
      k.head2 ? c.text(k.head, { x: M, y: 0, w: W * 0.52, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 2 }) : null,
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.5, size: 5 * u * s, role: 'head', weight: 600, name: 'Subheading', color: pal.onAccent, maxLines: 2 }) : null,
    ],
    { y0: H * 0.6, y1: H - M, gap: () => 2 * u, anchor: 'middle' },
  );
}

/** Tutorial thumbnail: browser window mock-up drawn with shapes, headline left. */
export function ytScreen(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'pattern', id: 'grid', c1: withAlpha(pal.ink, 0.07), c2: pal.bg, scale: u / 8 }, 'Grid');
  const wx = W * 0.5, wy = H * 0.16, ww = W * 0.56, wh = H * 0.74;
  c.rect(wx, wy, ww, wh, pal.surface, 'Window', { radius: 2.5 * u, shadow: shadow(withAlpha('#000000', 0.3), 0, 2 * u, 6 * u), stroke: { c: withAlpha(pal.ink, 0.12), w: 0.2 * u } });
  c.rect(wx, wy, ww, 8 * u, pal.ink, 'Title bar', { radius: 2.5 * u });
  c.rect(wx, wy + 5 * u, ww, 3 * u, pal.ink, 'Title bar base');
  ['#f87171', '#fbbf24', '#34d399'].forEach((col, i) => c.circle(wx + 5 * u + i * 4.5 * u, wy + 4 * u, 1.4 * u, col, 'Window dot'));
  const cols = [pal.accent, pal.accent2, withAlpha(pal.ink, 0.25), pal.accent, withAlpha(pal.ink, 0.25), pal.accent2, withAlpha(pal.ink, 0.25)];
  for (let i = 0; i < 7; i++) {
    const ind = (i % 3) * 4 * u;
    c.rect(wx + 6 * u + ind, wy + 14 * u + i * 7.5 * u, (ww * 0.35 + r() * ww * 0.35) - ind, 3 * u, cols[i]!, 'Code line', { radius: 1.5 * u });
  }
  c.circle(wx + 2 * u, wy + wh - 4 * u, 9 * u, pal.accent, 'Play disc', { shadow: shadow(withAlpha('#000000', 0.3), 0, 1 * u, 3 * u) });
  c.icon('lucide:play', wx - 2.5 * u, wy + wh - 8.5 * u, 9 * u, pal.onAccent, 'Play icon');
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 5 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.42, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, lineH: 1.0 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.4, size: 5.5 * u * s, role: 'head', weight: 600, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u, 3 * u * s], anchor: 'middle' },
  );
}

/* ================= banners (web 1200 x 628, fb cover 1640 x 624) ================= */

/** Banner: text left, photo right behind a diagonal cut with an accent edge stripe. */
export function bannerPhotoCut(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(90, pal.bg, pal.bg2));
  const px = W * 0.5;
  c.path(px - 5 * u, 0, W - px + 5 * u, H, `M${0.16 * (W - px)} 0L${W - px + 5 * u} 0L${W - px + 5 * u} ${H}L0 ${H}Z`, pal.accent, 'Edge stripe');
  K.photo(c, k.labels?.photo ?? 'city', px, 0, W - px, H, K.MASK.cutLeft);
  c.path(M, H - 14 * u, 18 * u, 10 * u, A.dotGrid(18 * u, 10 * u, 7, 4, 0.6 * u), pal.accent, 'Dot grid', { opacity: 0.45 });
  const rows = (k.items ?? []).slice(0, 3).map((t, i) => ({ icon: k.icons?.[i] ?? 'lucide:check', text: t }));
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: px - 2 * M, size: 4.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: px - 1.5 * M, size: 13 * u * s * (W / H > 2.4 ? 1.3 : 1), role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: px - 2 * M, size: 4.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
      rows.length ? iconRow(c, rows, { y: 0, x0: M, x1: px - M, size: 3.8 * u, color: pal.ink, iconColor: pal.accent }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 4 * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action' }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [2.5 * u, 3 * u * s, 4 * u * s, 4.5 * u * s], anchor: 'middle' },
  );
}

/** Banner: hatch-textured colour, headline left, coupon with code right, sticker on its corner. */
export function bannerCoupon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(120, pal.accent, dark(pal.accent, 0.25)));
  c.path(0, 0, W, H, K.hatch(W, H, 40, 0.6 * u), withAlpha(pal.onAccent, 0.07), 'Hatch texture');
  const cw = W * 0.36, ch = H * 0.72, cx = W - M - cw, cy = (H - ch) / 2;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: cx - 2 * M, size: 4.2 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: cx - 2 * M, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: cx - 2 * M, size: 4.8 * u * s, name: 'Subheading', color: pal.onAccent, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [2.5 * u, 3.5 * u * s], anchor: 'middle' },
  );
  c.path(cx, cy, cw, ch, K.couponD(cw, ch, 5 * u, 3 * u, cw * 0.32), pal.surface, 'Coupon', { shadow: shadow(withAlpha('#000000', 0.3), 0, 1.5 * u, 4 * u) });
  c.shape('line', cx + cw * 0.32 - ch / 2 + 6 * u, cy + ch / 2 - 0.2 * u, ch - 12 * u, 0.4 * u, pal.muted, 'Perforation', { rot: 90, stroke: { c: withAlpha(pal.muted, 0.6), w: 0.4 * u, dash: [1.4 * u, 1.2 * u], cap: 'round' } });
  c.icon(k.icon ?? 'lucide:gift', cx + cw * 0.16 - 6 * u, cy + ch / 2 - 6 * u, 12 * u, pal.accent, 'Coupon icon');
  const rx = cx + cw * 0.32 + 3 * u, rw = cw * 0.68 - 6 * u;
  c.fitStack(
    () => [
      c.text(k.off ?? '30%', { x: rx, y: 0, w: rw, size: 20 * u, role: 'num', name: 'Discount', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.95 }),
      c.text(k.note ?? 'OFF', { x: rx, y: 0, w: rw, size: 4.2 * u, role: 'label', name: 'Discount label', color: pal.ink, align: 'center', maxLines: 1 }),
      k.cta ? (() => {
        const t = c.text(k.cta, { x: rx, y: 0, w: rw, size: 4.4 * u, role: 'num', name: 'Code', color: pal.ink, align: 'center', maxLines: 1 });
        c.hug(t);
        const b = c.rect(t.x - 3 * u, t.y - 1.2 * u, t.w + 6 * u, t.h + 2.4 * u, withAlpha(pal.accent, 0.08), 'Code box', { radius: 1 * u, stroke: { c: pal.accent, w: 0.35 * u, dash: [1.2 * u, 0.8 * u] } });
        c.front(t);
        return [b, t];
      })() : null,
    ],
    { y0: cy + 5 * u, y1: cy + ch - 5 * u, gap: () => 2.5 * u, anchor: 'middle' },
  );
  if (k.date) {
    const R = 11 * u, sx = cx + cw - 3 * u, sy = cy + 2 * u;
    c.path(sx - R, sy - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 16), pal.accent2, 'Sticker', { rot: 12, shadow: shadow(withAlpha('#000000', 0.25), 0, 0.6 * u, 2 * u) });
    const t = c.text(k.date, { x: sx - R * 0.72, y: 0, w: R * 1.44, size: 3.6 * u, role: 'label', name: 'Sticker text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2 });
    t.y = sy - t.h / 2;
  }
}

/** Event banner: big date block, details with icons, mosaic art on the right. */
export function bannerEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(lin(100, pal.bg, pal.bg2));
  c.path(W * 0.72, 0, W * 0.28, H, K.mosaic(W * 0.28, H, 6, 6, r, 0.6), withAlpha(pal.accent, 0.55), 'Mosaic');
  c.path(W * 0.72, 0, W * 0.28, H, K.mosaic(W * 0.28, H, 6, 6, r, 0.35), withAlpha(pal.accent2, 0.5), 'Mosaic 2');
  const [day, month] = (k.date ?? '24|AUG').split('|');
  const bw = 26 * u;
  c.rect(M, M, bw, H - 2 * M, pal.accent, 'Date block', { radius: 3 * u });
  c.fitStack(
    () => [
      c.text(day!, { x: M + 2 * u, y: 0, w: bw - 4 * u, size: 26 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.95 }),
      c.text(month ?? '', { x: M + 2 * u, y: 0, w: bw - 4 * u, size: 5 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 2 }),
    ],
    { y0: M + 4 * u, y1: H - M - 4 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  const x = M + bw + 6 * u, w = W * 0.7 - x;
  const rows = [k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 4.2 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 12 * u * s * (W / H > 2.4 ? 1.3 : 1), role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      rows.length ? iconList(c, rows, { x, y: 0, w, size: 4.2 * u, color: pal.ink, iconColor: pal.accent, gap: 1.5 * u }).objs : null,
      k.cta ? pill(c, k.cta, { x, y: 0, size: 4 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' }) : null,
    ],
    { y0: M, y1: H - M, gap: (s) => [2 * u, 4 * u * s, 4 * u * s], anchor: 'middle' },
  );
}

/* ================= profile headers (LinkedIn 1584 x 396, X 1500 x 500) ================= */

/** Header with a large outlined word as texture, name + role right, skill chips. */
export function profileType(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const word = k.head2 ?? k.kicker ?? 'HELLO';
  const g = c.text(word, { x: W * 0.02, y: -H * 0.06, w: W * 0.96, size: 80 * u, role: 'head', name: 'Texture word', color: pal.ink, maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.28), w: 0.5 * u }, rot: -2 } });
  c.overlapOk.add(g.id);
  c.rect(W * 0.3, H * 0.12, 1 * u, H * 0.76, pal.accent, 'Accent bar');
  const x = W * 0.33, w = W * 0.62;
  c.fitStack(
    (s) => [
      c.text(k.head, { x, y: 0, w, size: 20 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 1 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 7 * u * s, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
      k.items?.length ? K.chips(c, k.items, { x, y: 0, maxW: w, size: Math.max(6 * u * s, c.minFont), bg: pal.accent, color: pal.onAccent }) : null,
    ],
    { y0: 10 * u, y1: H - 10 * u, gap: (s) => [3 * u * s, 6 * u * s], anchor: 'middle' },
  );
}

/** Header with three big stats on the right, name and tagline in the middle. */
export function profileStats(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.path(0, 0, W * 0.26, H, A.dotGrid(W * 0.26, H, 16, 5, 0.5 * u), withAlpha(pal.accent, 0.25), 'Dot pattern');
  c.path(W * 0.26, 0, W * 0.06, H, `M${W * 0.04} 0L${W * 0.06} 0L${W * 0.02} ${H}L0 ${H}Z`, pal.accent, 'Slash');
  const x = W * 0.33, w = W * 0.3;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 15 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 6.5 * u * s, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: 10 * u, y1: H - 10 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'middle' },
  );
  const stats = (k.stats ?? []).slice(0, 3);
  const sx = W * 0.66, sw = (W * 0.97 - sx) / Math.max(1, stats.length);
  stats.forEach((st, i) => {
    const bx = sx + i * sw;
    if (i) c.rect(bx, H * 0.25, 0.4 * u, H * 0.5, withAlpha(pal.ink, 0.2), 'Stat divider');
    c.fitStack(
      () => [
        c.text(st.v, { x: bx + 2 * u, y: 0, w: sw - 4 * u, size: 22 * u, role: 'num', name: 'Stat value', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 }),
        c.text(st.l, { x: bx + 2 * u, y: 0, w: sw - 4 * u, size: Math.max(5.5 * u, c.minFont), role: 'label', name: 'Stat label', color: pal.ink, align: 'center', maxLines: 2 }),
      ],
      { y0: 12 * u, y1: H - 12 * u, gap: () => 2 * u, anchor: 'middle' },
    );
  });
}

/** Header with a triangle mosaic on the right, text in the centre, contact row. */
export function profileMosaic(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  const mx = W * 0.64;
  c.path(mx, 0, W - mx, H, K.mosaic(W - mx, H, 9, 3, r, 0.75), pal.accent, 'Mosaic');
  c.path(mx, 0, W - mx, H, K.mosaic(W - mx, H, 9, 3, r, 0.4), withAlpha(pal.accent2, 0.85), 'Mosaic 2');
  c.path(mx, 0, W - mx, H, K.mosaic(W - mx, H, 9, 3, r, 0.25), withAlpha(pal.ink, 0.2), 'Mosaic 3');
  const x = W * 0.28, w = mx - x - 4 * u;
  const row = [k.web && { icon: 'lucide:globe', text: k.web }, k.email && { icon: 'lucide:mail', text: k.email }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: Math.max(5.5 * u, c.minFont), role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 16 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 6.5 * u * s, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
      row.length ? iconRow(c, row, { y: 0, x0: x, x1: x + w, size: Math.max(5.2 * u, c.minFont), color: pal.ink, iconColor: pal.accent }) : null,
    ],
    { y0: 10 * u, y1: H - 10 * u, gap: (s) => [2 * u, 3 * u * s, 4 * u * s], anchor: 'middle' },
  );
}

/* ================= logos (500 x 500, u = 5 px) ================= */

const initials = (s?: string) => (s ?? '').split(/\s+/).filter(Boolean).map((w) => [...w][0] ?? '').join('').slice(0, 2).toUpperCase();

/** Crest: shield with initials, ribbon across, name and tagline below. */
export function logoShield(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sw = 46 * u, sh = 54 * u, sx = W / 2 - sw / 2, sy = 5 * u;
  c.path(sx, sy, sw, sh, K.shieldD(sw, sh), lin(160, pal.accent, dark(pal.accent, 0.25)), 'Shield', { shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 2 * u) });
  const iw = sw - 6 * u, ih = sh - 6.5 * u;
  c.path(sx + 3 * u, sy + 3 * u, iw, ih, K.shieldD(iw, ih), { t: 'none' }, 'Shield line', { stroke: { c: withAlpha(pal.onAccent, 0.8), w: 0.5 * u } });
  c.path(W / 2 - 7 * u, sy + 8 * u, 14 * u, 3 * u, K.starRow(3, 3 * u, 2.5 * u), pal.onAccent, 'Stars');
  const m = c.text(k.note ?? initials(k.head), { x: sx + 4 * u, y: 0, w: sw - 8 * u, size: 17 * u, role: 'head', name: 'Initials', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  m.y = sy + sh * 0.45 - m.h / 2;
  const rw = sw + 20 * u, rh = 9 * u, ry = sy + sh * 0.72;
  c.path(W / 2 - rw / 2, ry, rw, rh, A.ribbon(rw, rh, 0.08), pal.accent2, 'Ribbon', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.5 * u, 1.2 * u) });
  if (k.kicker) { const t = c.text(k.kicker, { x: W / 2 - rw / 2 + 6 * u, y: 0, w: rw - 12 * u, size: 3.6 * u, role: 'label', name: 'Ribbon text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 }); t.y = ry + rh / 2 - t.h / 2; }
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 5 * u, y: 0, w: W - 10 * u, size: 9.5 * u * s, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 5 * u, y: 0, w: W - 10 * u, size: 3.6 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: sy + sh + 4 * u, y1: H - 4 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
}

/** Icon over a soft disc, wide wordmark, tagline between rules, small "est." line. */
export function logoStackedLine(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.circle(W / 2, 27 * u, 15 * u, pal.deco, 'Icon disc');
  c.icon(k.icon ?? 'lucide:coffee', W / 2 - 11 * u, 16 * u, 22 * u, pal.accent, 'Icon');
  const res = c.fitStack(
    (s) => [
      c.text(k.head, { x: 5 * u, y: 0, w: W - 10 * u, size: 12 * u * s, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? (() => {
        const t = c.text(k.sub, { x: 5 * u, y: 0, w: W - 30 * u, size: 3.6 * u, role: 'label', name: 'Tagline', color: pal.accent, align: 'center', maxLines: 1 });
        c.hug(t);
        t.x = W / 2 - t.w / 2;
        const l1 = c.rect(t.x - 12 * u, t.h / 2 - 0.15 * u, 9 * u, 0.3 * u, pal.accent, 'Rule left');
        const l2 = c.rect(t.x + t.w + 3 * u, t.h / 2 - 0.15 * u, 9 * u, 0.3 * u, pal.accent, 'Rule right');
        l1.y += t.y; l2.y += t.y;
        return [t, l1, l2];
      })() : null,
    ],
    { y0: 47 * u, y1: H - 14 * u, gap: () => 3 * u, anchor: 'middle' },
  );
  if (k.note) c.text(k.note, { x: 10 * u, y: Math.max(res.bottom + 3 * u, H - 13 * u), w: W - 20 * u, size: 3 * u, role: 'label', name: 'Since', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Two-tone diagonal tile with a big initial, name and tagline under it. */
export function logoSplitLetter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s0 = 44 * u, x0 = W / 2 - s0 / 2, y0 = 9 * u;
  c.rect(x0, y0, s0, s0, pal.accent, 'Tile', { radius: 6 * u, shadow: shadow(withAlpha(pal.accent, 0.3), 0, 1.5 * u, 4 * u) });
  c.path(x0, y0, s0, s0, `M${s0} 0L${s0} ${s0 - 6 * u}Q${s0} ${s0} ${s0 - 6 * u} ${s0}L0 ${s0}Z`, dark(pal.accent, 0.22), 'Tile shade');
  const letter = k.note ?? [...(k.head ?? 'A')][0]!.toUpperCase();
  const t = c.text(letter, { x: x0 + 3 * u, y: 0, w: s0 - 6 * u, size: 32 * u, role: 'head', name: 'Initial', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  t.y = y0 + s0 / 2 - t.h / 2;
  c.circle(x0 + s0 - 1 * u, y0 + 1 * u, 3.2 * u, pal.accent2, 'Dot');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 5 * u, y: 0, w: W - 10 * u, size: 10 * u * s, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 5 * u, y: 0, w: W - 10 * u, size: 3.8 * u, name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: y0 + s0 + 6 * u, y1: H - 6 * u, gap: () => 2 * u, anchor: 'middle' },
  );
}

/** Round seal: coloured ring with arched name on top, tagline on the bottom arc, icon centre. */
export function logoRoundSeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = 45 * u, r0 = 31 * u, cx = W / 2, cy = H / 2;
  c.circle(cx, cy, R, pal.accent, 'Seal');
  c.circle(cx, cy, r0, pal.bg, 'Seal centre');
  c.path(cx - R + 1.6 * u, cy - R + 1.6 * u, 2 * R - 3.2 * u, 2 * R - 3.2 * u, A.ring(2 * R - 3.2 * u, 2 * R - 3.2 * u, 0.35 * u), withAlpha(pal.onAccent, 0.7), 'Outer line');
  c.path(cx - r0 + 2 * u, cy - r0 + 2 * u, 2 * r0 - 4 * u, 2 * r0 - 4 * u, A.ring(2 * r0 - 4 * u, 2 * r0 - 4 * u, 0.4 * u), pal.accent, 'Inner line');
  c.circle(cx - (R + r0) / 2, cy, 1.4 * u, pal.onAccent, 'Dot left');
  c.circle(cx + (R + r0) / 2, cy, 1.4 * u, pal.onAccent, 'Dot right');
  const Rm = (R + r0) / 2;
  arcText(c, k.head ?? '', { cx, cy, Rm, up: true, size: 6 * u, maxDeg: 200, color: pal.onAccent, name: 'Curved name' });
  if (k.sub) arcText(c, k.sub, { cx, cy, Rm, up: false, size: 4.4 * u, maxDeg: 110, color: pal.onAccent, name: 'Curved tagline' });
  c.icon(k.icon ?? 'lucide:leaf', cx - 12 * u, cy - 17 * u, 24 * u, pal.accent, 'Icon');
  if (k.note) c.text(k.note, { x: cx - r0 + 6 * u, y: cy + 10 * u, w: 2 * r0 - 12 * u, size: 4 * u, role: 'label', name: 'Since', color: pal.ink, align: 'center', maxLines: 1 });
}

/**
 * Text on a circle of radius Rm around (cx, cy): on top (up) or bottom (reading left to right, tops inward).
 * The engine bends text with radius = text length / angle, so the curve value is derived from the measured length.
 */
function arcText(c: Ctx, str: string, o: { cx: number; cy: number; Rm: number; up: boolean; size: number; maxDeg: number; color: string; name: string }) {
  let size = o.size;
  for (let i = 0; i < 30; i++) {
    const t = c.text(str, { x: 0, y: 0, w: c.W * 4, size, role: 'label', name: o.name, color: o.color, align: 'center', maxLines: 1, minSize: c.minFont });
    c.hug(t, 0);
    const L = t.w;
    const Rb = o.up ? o.Rm - 0.33 * size : o.Rm + 0.33 * size;
    const theta = L / Rb;
    if ((theta * 180) / Math.PI > o.maxDeg && size * 0.94 >= c.minFont) { c.drop(t); size *= 0.94; continue; }
    const curve = Math.round(((100 * theta) / (2 * Math.PI * 0.97)) * 100) / 100;
    t.curve = o.up ? curve : -curve;
    t.x = o.cx - o.Rm - 2 * size; t.w = 2 * (o.Rm + 2 * size);
    c.remeasure(t);
    const asc = 0.93 * size;
    if (o.up) t.y = o.cy - Rb - asc;
    else {
      const phi = (L / 2 - 0.3 * size) / Rb;
      const minY = -Math.max(asc, Rb * (1 - Math.cos(phi)) + asc * Math.cos(phi) + 0.3 * size * Math.sin(phi));
      t.y = o.cy + Rb + minY;
    }
    c.overlapOk.add(t.id);
    return t;
  }
  return undefined;
}
