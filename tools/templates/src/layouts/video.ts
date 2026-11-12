/**
 * WP17 video layouts (1920 x 1080 landscape and 1080 x 1920 vertical reels). Every layout sets AnimSpec on its
 * objects and page timing. Rule kept by every layout (checked by test/video.test.ts): all entrances finish and
 * no exit starts before the middle of the page, so the static thumbnail equals the frame at 50 %.
 */
import type { AnimSpec, Obj, Page } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { pill } from './common.ts';
import { withAlpha } from '../color.ts';

type In = string;
const E = (type: In, delayMs = 0, ms?: number): AnimSpec['enter'] => ({ type, ms: ms ?? DEF[type] ?? 700, delayMs });
const DEF: Record<string, number> = { fade: 700, rise: 700, drop: 700, pan: 800, 'pan-right': 800, pop: 550, wipe: 800, typewriter: 1400, bounce: 1000, tumble: 900, stomp: 500, neon: 900 };

function an<T extends Obj | null | undefined>(o: T, enter?: AnimSpec['enter'], emphasis?: AnimSpec['emphasis'], exit?: AnimSpec['exit']): T {
  if (!o) return o;
  o.anim = { ...(enter ? { enter } : {}), ...(emphasis ? { emphasis } : {}), ...(exit ? { exit } : {}) };
  return o;
}
const loop = (type: string, ms: number): AnimSpec['emphasis'] => ({ type, ms, loop: true });
const timing = (p: Page, ms: number, tr?: { type: string; ms: number }) => { p.durationMs = ms; if (tr) p.transition = tr; };
const tall = (c: Ctx) => c.H > c.W;
/** Round seal / starburst badge path (D x D), `n` points, inner radius ratio `k`. */
function seal(D: number, n: number, k: number): string {
  const R = D / 2;
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? R * k : R;
    d += `${i ? 'L' : 'M'}${(R + Math.cos(a) * r).toFixed(1)} ${(R + Math.sin(a) * r).toFixed(1)}`;
  }
  return d + 'Z';
}
/** Margin and usable text width for both orientations. */
const box = (c: Ctx) => {
  const M = (tall(c) ? 8 : 7) * c.u;
  return { M, w: c.W - 2 * M };
};

/** Big title intro: kicker, headline, wiped bar, brand line; soft rotating ring behind. */
export function vTitleIntro(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c);
  const style = k.labels?.style ?? 'rise';
  c.bg(rad(0.5, 0.45, 0.8, pal.bg2, pal.bg));
  const R = Math.min(W, H) * 0.9;
  an(c.path(W / 2 - R / 2, H / 2 - R / 2, R, R, A.ring(R, R, 1.2 * u), pal.deco, 'Ring', { opacity: 0.8 }), E('fade', 0, 900), loop('spin', 24000));
  an(c.path(M, M, 22 * u, 22 * u, A.dotGrid(22 * u, 22 * u, 5, 5, 0.8 * u), pal.accent2, 'Dot grid', { opacity: 0.7 }), E('pop', 100));
  const res = c.fitStack(
    (s) => [
      k.kicker ? an(c.text(k.kicker, { x: M, y: 0, w, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 200)) : null,
      an(c.text(k.head, { x: M, y: 0, w, size: (tall(c) ? 14 : 12) * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }), E(style, 450), style === 'neon' ? loop('neon', 2600) : undefined),
      k.sub ? an(c.text(k.sub, { x: M + w * 0.1, y: 0, w: w * 0.8, size: 4.2 * u * s, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 3 }), E('rise', 1000)) : null,
    ],
    { y0: H * 0.22, y1: H * 0.74, gap: (s) => [3 * u, 4 * u * s], anchor: 'middle' },
  );
  an(c.rect(W / 2 - 9 * u, res.bottom + 4 * u, 18 * u, 1.1 * u, pal.accent, 'Underline bar', { radius: 0.55 * u }), E('wipe', 1300));
  if (k.brand) an(c.text(k.brand, { x: M, y: H - M - 4 * u, w, size: 3 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 1600));
  timing(c.page, 5000);
}

/** Sale / promo: huge discount badge pops and pulses, headline rises, price + CTA. */
export function vPromo(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c);
  c.bg(lin(150, pal.bg, pal.bg2));
  an(c.path(W * 0.62, -H * 0.15, W * 0.6, W * 0.6, A.blob(W * 0.6, W * 0.6, r, 7, 0.2), pal.accent2, 'Blob', { opacity: 0.9 }), E('pop', 0, 700), loop('breathe', 4000));
  an(c.path(M, H - M - 18 * u, 30 * u, 18 * u, A.stripes(30 * u, 18 * u, 7), pal.deco, 'Stripes'), E('pan', 200));
  const t = tall(c);
  const D = (t ? 46 : 36) * u;
  const bx = t ? W / 2 - D / 2 : W - M - D, by = t ? H * 0.16 : H / 2 - D / 2 - 4 * u;
  an(c.path(bx, by, D, D, seal(D, 22, 0.88), pal.accent, 'Badge'), E('stomp', 300), loop('pulse', 1400));
  if (k.off) an(c.text(k.off, { x: bx + D * 0.12, y: by + D * 0.3, w: D * 0.76, size: 10 * u, role: 'num', name: 'Discount', color: pal.onAccent, align: 'center', maxLines: 1, maxH: D * 0.4 }), E('pop', 500));
  if (k.labels?.offLabel) an(c.text(k.labels.offLabel, { x: bx + D * 0.15, y: by + D * 0.66, w: D * 0.7, size: 3 * u, role: 'label', name: 'Discount label', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 700));
  const tw = t ? w : W * 0.5;
  c.fitStack(
    (s) => [
      k.kicker ? an(c.text(k.kicker, { x: M, y: 0, w: tw, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1, align: t ? 'center' : 'left' }), E('pan', 400)) : null,
      an(c.text(k.head, { x: M, y: 0, w: tw, size: (t ? 11 : 9.5) * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, align: t ? 'center' : 'left' }), E('rise', 600)),
      k.sub ? an(c.text(k.sub, { x: M, y: 0, w: tw, size: 3.9 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3, align: t ? 'center' : 'left' }), E('fade', 900)) : null,
      k.price ? an(c.text(k.price, { x: M, y: 0, w: tw, size: 7 * u * s, role: 'num', name: 'Price', color: pal.accent, maxLines: 1, align: t ? 'center' : 'left' }), E('pop', 1100)) : null,
    ],
    { y0: t ? H * 0.44 : H * 0.18, y1: t ? H * 0.78 : H * 0.72, gap: (s) => [2.5 * u, 3 * u * s, 3 * u * s], anchor: 'middle' },
  );
  if (k.cta) {
    const [b, bt] = pill(c, k.cta, { x: t ? W / 2 : M, y: t ? H * 0.82 : H * 0.78, size: 3.6 * u, bg: pal.ink, color: pal.bg, anchor: t ? 'center' : 'left', name: 'Call to action' });
    an(b, E('pop', 1300), loop('pulse', 1600));
    an(bt, E('pop', 1300), loop('pulse', 1600));
  }
  timing(c.page, 6000);
}

/** Quote: big marks pop, quote types in (short) or fades (long), author rises. */
export function vQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c);
  c.bg(pal.bg);
  an(c.rect(0, 0, 1.6 * u, H, pal.accent, 'Side bar'), E('wipe', 0, 900));
  const q = 16 * u;
  an(c.path(M, H * (tall(c) ? 0.2 : 0.14), q, q * 0.8, A.quoteMarks(q, q * 0.8), pal.accent, 'Quote marks'), E('pop', 200));
  const long = (k.quote ?? '').length > 90;
  c.fitStack(
    (s) => [
      an(c.text(k.quote, { x: M, y: 0, w: tall(c) ? w : W * 0.66, size: (tall(c) ? 9 : 8.5) * u * s, role: 'head', name: 'Quote', color: pal.ink, maxLines: 7 }), E(long ? 'fade' : 'typewriter', 500, long ? 900 : 1700)),
      k.author ? an(c.text(`— ${k.author}`, { x: M, y: 0, w, size: 3.6 * u * s, name: 'Author', color: pal.muted, maxLines: 2 }), E('rise', 2100)) : null,
    ],
    { y0: H * (tall(c) ? 0.33 : 0.32), y1: H * 0.82, gap: (s) => 5 * u * s, anchor: 'top' },
  );
  if (k.handle) an(c.text(k.handle, { x: M, y: H - M - 3 * u, w, size: 2.8 * u, role: 'label', name: 'Handle', color: pal.muted, maxLines: 1 }), E('fade', 2300));
  timing(c.page, 6000);
}

/** Birthday: balloons bounce in and breathe, confetti pops, headline + name, wish line. */
export function vBirthday(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c);
  c.bg(rad(0.5, 0.5, 0.75, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, A.confetti(W, H, r, 46, 1.4 * u), pal.accent2, 'Confetti', { opacity: 0.85 }), E('pop', 300, 700));
  const bs = tall(c) ? 20 * u : 16 * u;
  const spots = tall(c) ? [[0.08, 0.06], [0.68, 0.04], [0.74, 0.74]] : [[0.05, 0.12], [0.82, 0.08], [0.86, 0.6]];
  const cols = [pal.accent, pal.accent2, pal.deco];
  spots.forEach(([x, y], i) => {
    an(c.path(W * x!, H * y!, bs, bs * 1.6, A.balloon(bs, bs * 1.6), cols[i]!, `Balloon ${i + 1}`), E('bounce', 150 * i), loop('hop', 2200 + 300 * i));
  });
  c.fitStack(
    (s) => [
      k.kicker ? an(c.text(k.kicker, { x: M, y: 0, w, size: 3.6 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 500)) : null,
      an(c.text(k.head, { x: M, y: 0, w, size: (tall(c) ? 13 : 11) * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }), E('pop', 700), loop('breathe', 3000)),
      k.name ? an(c.text(k.name, { x: M, y: 0, w, size: 8 * u * s, role: 'head', name: 'Name', color: pal.accent, align: 'center', maxLines: 2 }), E('typewriter', 1100, 900)) : null,
      k.sub ? an(c.text(k.sub, { x: M + w * 0.08, y: 0, w: w * 0.84, size: 3.8 * u * s, name: 'Wish', color: pal.muted, align: 'center', maxLines: 3 }), E('rise', 1900)) : null,
    ],
    { y0: H * 0.24, y1: H * 0.82, gap: (s) => [3 * u, 3 * u * s, 4 * u * s], anchor: 'middle' },
  );
  timing(c.page, 6000);
}

/** Countdown: 3 · 2 · 1 pages (zoom transitions), then the reveal page. */
export function vCountdown(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c);
  const nums = k.items?.length ? k.items : ['3', '2', '1'];
  nums.forEach((n, i) => {
    if (i > 0) c.newPage(`Count ${n}`);
    else c.page.name = `Count ${n}`;
    c.bg(i % 2 ? pal.bg2 : pal.bg);
    const D = Math.min(W, H) * 0.62;
    an(c.path(W / 2 - D / 2, H / 2 - D / 2, D, D, A.ring(D, D, 1.6 * u), pal.accent, 'Ring'), E('pop', 0, 400), loop('spin', 3000));
    an(c.text(n, { x: M, y: H / 2 - 16 * u, w, size: 30 * u, role: 'num', name: 'Number', color: pal.ink, align: 'center', maxLines: 1 }), E('stomp', 50, 350));
    if (k.kicker) an(c.text(k.kicker, { x: M, y: H / 2 + D / 2 + 3 * u, w, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 100, 300));
    timing(c.page, 1000, i > 0 ? { type: 'zoom', ms: 250 } : undefined);
  });
  c.newPage('Reveal', lin(160, pal.accent, pal.accent2));
  const p = c.page;
  c.fitStack(
    (s) => [
      an(c.text(k.head, { x: M, y: 0, w, size: (tall(c) ? 14 : 12) * u * s, role: 'head', name: 'Headline', color: pal.onAccent, align: 'center', maxLines: 3 }), E('stomp', 100), loop('pulse', 1500)),
      k.sub ? an(c.text(k.sub, { x: M, y: 0, w, size: 4.4 * u * s, name: 'Subheading', color: pal.onAccent, align: 'center', maxLines: 3 }), E('rise', 600)) : null,
      k.date ? an(c.text(k.date, { x: M, y: 0, w, size: 4 * u * s, role: 'label', name: 'Date', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 900)) : null,
    ],
    { y0: H * 0.22, y1: H * 0.8, gap: (s) => [4 * u * s, 3 * u * s], anchor: 'middle' },
  );
  timing(p, 4000, { type: 'dissolve', ms: 400 });
}

/** Photo slideshow: one page per caption (items), photo pans in, caption wipes; slide / push / dissolve. */
export function vSlideshow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c);
  const caps = k.items?.length ? k.items : [k.head ?? ''];
  const trs = ['slide', 'push', 'dissolve', 'wipe'];
  const hint = k.labels?.photo;
  caps.forEach((cap, i) => {
    if (i > 0) c.newPage(`Slide ${i + 1}`);
    else c.page.name = 'Slide 1';
    c.bg(pal.surface);
    const ph = c.photoBg(0, 0, W, H, hint) ?? c.photo(0, 0, W, H, 'none', undefined, {}, hint);
    an(ph, E(i % 2 ? 'pan-right' : 'pan', 0, 1200));
    if (c.lastPhotoArt && ph.name === 'Photo placeholder') an(c.lastPhotoArt, E(i % 2 ? 'pan-right' : 'pan', 0, 1200));
    // scrim for legibility
    c.rect(0, H * 0.42, W, H * 0.58, { t: 'linear', angle: 180, stops: [{ o: 0, c: '#00000000' }, { o: 0.42, c: withAlpha('#000000', 0.72) }, { o: 1, c: withAlpha('#000000', 0.86) }] }, 'Caption scrim');
    if (i === 0 && k.kicker) an(c.text(k.kicker, { x: M, y: H * 0.68, w, size: 3.2 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 1 }), E('fade', 400));
    an(c.text(cap, { x: M, y: H * 0.74, w, size: (tall(c) ? 7.5 : 6.5) * u, role: 'head', name: 'Caption', color: '#ffffff', maxLines: 2, maxH: H * 0.14 }), E('wipe', 600));
    if (k.brand) an(c.text(k.brand, { x: M, y: H - M - 2.6 * u, w, size: 2.6 * u, role: 'label', name: 'Brand', color: '#ffffff', maxLines: 1 }), E('fade', 900));
    timing(c.page, 3500, i > 0 ? { type: trs[(i - 1) % trs.length]!, ms: 600 } : undefined);
  });
}

/** List reveal: headline, then items rise one by one with icon dots (tips, menu, features). */
export function vList(c: Ctx, k: Copy) {
  const { H, u, pal } = c;
  const { M, w } = box(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.rect(M, M, 12 * u, 1.2 * u, pal.accent, 'Top bar', { radius: 0.6 * u }), E('wipe', 0));
  const items = k.items ?? [];
  c.fitStack(
    (s) => {
      const out: (Obj | Obj[] | null)[] = [
        k.kicker ? an(c.text(k.kicker, { x: M, y: 0, w, size: 3.3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }), E('fade', 150)) : null,
        an(c.text(k.head, { x: M, y: 0, w, size: (tall(c) ? 9 : 7.5) * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }), E('rise', 300)),
      ];
      items.forEach((it, i) => {
        const d = 700 + i * 260;
        const dot = an(c.circle(M + 1.6 * u, 0, 1.6 * u, pal.accent, `Item ${i + 1} dot`), E('pop', d));
        const t = an(c.text(it, { x: M + 5.5 * u, y: 0, w: w - 5.5 * u, size: (tall(c) ? 4.6 : 4) * u * s, name: `Item ${i + 1}`, color: pal.ink, maxLines: 2 }), E('rise', d));
        dot.y = t.y + Math.max(0, t.size * t.lineH / 2 - 1.6 * u);
        out.push([t, dot]);
      });
      if (k.note) out.push(an(c.text(k.note, { x: M, y: 0, w, size: 3 * u * s, name: 'Note', color: pal.muted, maxLines: 2 }), E('fade', 700 + items.length * 260 + 200)));
      return out;
    },
    { y0: H * 0.14, y1: H * 0.88, gap: (s) => [2.5 * u, 5 * u * s, ...items.map(() => 2.6 * u * s)], anchor: 'middle' },
  );
  // dots follow their text after the stack moved it
  for (const o of c.objs) if (o.name?.endsWith(' dot')) {
    const t = c.objs.find((x) => x.name === o.name!.replace(' dot', '')) as Obj | undefined;
    if (t && t.type === 'text') o.y = t.y + Math.max(0, (t.size * t.lineH) / 2 - o.h / 2);
  }
  if (k.brand) an(c.text(k.brand, { x: M, y: H - M - 3 * u, w, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1, align: 'right' }), E('fade', 900));
  timing(c.page, Math.min(9000, 4500 + items.length * 400));
}

/** Event promo: date block pops, headline wipes, place + time, CTA pill; two pages (teaser -> details). */
export function vEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c);
  c.page.name = 'Teaser';
  c.bg(pal.accent);
  an(c.text(k.kicker ?? k.head, { x: M, y: H * 0.4, w, size: (tall(c) ? 9 : 8) * u, role: 'head', name: 'Teaser', color: pal.onAccent, align: 'center', maxLines: 3, maxH: H * 0.3 }), E('typewriter', 200, 1100));
  timing(c.page, 3000);
  c.newPage('Details', pal.bg);
  const p = c.page;
  const t = tall(c);
  const D = (t ? 30 : 26) * u;
  const dx = t ? W / 2 - D / 2 : M, dy = t ? H * 0.12 : H / 2 - D / 2;
  an(c.rect(dx, dy, D, D, pal.accent, 'Date block', { radius: 3 * u }), E('pop', 200));
  if (k.labels?.day) an(c.text(k.labels.day, { x: dx, y: dy + D * 0.12, w: D, size: 12 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1, maxH: D * 0.5 }), E('pop', 350));
  if (k.labels?.month) an(c.text(k.labels.month, { x: dx, y: dy + D * 0.66, w: D, size: 3.6 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 }), E('fade', 450));
  const tx = t ? M : M + D + 6 * u, tw = t ? w : W - tx - M;
  c.fitStack(
    (s) => [
      an(c.text(k.head, { x: tx, y: 0, w: tw, size: (t ? 9 : 7.5) * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, align: t ? 'center' : 'left' }), E('wipe', 500)),
      k.sub ? an(c.text(k.sub, { x: tx, y: 0, w: tw, size: 3.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3, align: t ? 'center' : 'left' }), E('fade', 900)) : null,
      [k.time, k.place].filter(Boolean).length ? an(c.text([k.time, k.place].filter(Boolean).join('  ·  '), { x: tx, y: 0, w: tw, size: 3.6 * u * s, role: 'label', name: 'Time and place', color: pal.accent, maxLines: 2, align: t ? 'center' : 'left' }), E('rise', 1100)) : null,
    ],
    { y0: t ? H * 0.36 : H * 0.2, y1: t ? H * 0.74 : H * 0.72, gap: (s) => [3 * u * s, 3 * u * s], anchor: 'middle' },
  );
  if (k.cta) {
    const [b, bt] = pill(c, k.cta, { x: t ? W / 2 : tx, y: t ? H * 0.8 : H * 0.78, size: 3.4 * u, bg: pal.ink, color: pal.bg, anchor: t ? 'center' : 'left', name: 'Call to action' });
    an(b, E('pop', 1400));
    an(bt, E('pop', 1400));
  }
  timing(p, 5500, { type: 'push', ms: 500 });
}
