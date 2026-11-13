/**
 * W5-M deck systems (16:9, 8–12 slides): Gallery, Bento, Arch, Aurora, Framed, Tab, Orbit, Brutal, Duotone, Blob.
 * Each system owns its chrome + title / section / end slides; content slides use the shared renderers in w5m-deckkit.
 * `labels.anim = '1'` adds page transitions and staggered object entrances (50 % rule).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { rad } from '../kit.ts';
import { th, on, lab, type Th, H, B, L, T, vs, vmid, rr, ring, frame, mix, withAlpha, hr, deckAnim, dotsD, blobD, archD, quarterD, halftoneD, wavesD, hardShadow, softShadow, inkOn, bot } from './w5m-kit.ts';
import { slidesOf, content, cards, rQuote, type MSlide, type Bx, type Look } from './w5m-deckkit.ts';
import { mark } from './w5h-kit.ts';

interface Sys {
  look: Look;
  head: (c: Ctx, t: Th, k: Copy, s: MSlide, i: number, n: number) => Bx;
  title: (c: Ctx, t: Th, k: Copy, s: MSlide) => void;
  section: (c: Ctx, t: Th, k: Copy, s: MSlide, i: number, n: number) => void;
  end: (c: Ctx, t: Th, k: Copy, s: MSlide) => void;
  quote?: (c: Ctx, t: Th, k: Copy, s: MSlide, i: number, n: number) => void;
  chart?: 'bars' | 'line' | 'hbars';
  statsBoxed?: boolean;
  photoSide?: 'left' | 'right';
  anim?: { tr?: string; head?: string };
  tune?: (t: Th) => Th;
}

function run(c: Ctx, k: Copy, sys: Sys) {
  const t0 = th(c, k);
  const t = sys.tune ? sys.tune(t0) : t0;
  const sl = slidesOf(k);
  const n = sl.length;
  sl.forEach((s, i) => {
    if (i) c.newPage(s.h.slice(0, 40), t.bg); else { c.bg(t.bg); c.page.name = s.h.slice(0, 40); }
    if (s.k === 'title') sys.title(c, t, k, s);
    else if (s.k === 'section') sys.section(c, t, k, s, i, n);
    else if (s.k === 'end') sys.end(c, t, k, s);
    else if (s.k === 'quote' && sys.quote) sys.quote(c, t, k, s, i, n);
    else {
      const b = sys.head(c, t, k, s.k === 'quote' ? { ...s, h: s.kick ?? 'Worth remembering', kick: undefined } : s, i, n);
      if (s.k === 'quote') rQuote(c, t, s, b);
      else content(c, t, s, b, sys.look, { chart: sys.chart, statsBoxed: sys.statsBoxed, photoSide: sys.photoSide });
    }
  });
  if (lab(k, 'anim') === '1') deckAnim(c, { still: /Background|Frame band|Inner page|Column|Orb|Band/, ...(sys.anim ?? {}) });
}

const pg = (i: number, n: number) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
/** Footer: brand left, page right. */
function foot(c: Ctx, t: Th, k: Copy, i: number, n: number, x: number, w: number, y: number, col = t.mut, rule?: string) {
  const u = c.u;
  if (rule) hr(c, x, y - 2.2 * u, w, rule, Math.max(2, 0.12 * u), 'Footer rule');
  L(c, t, k.brand, x, y, w * 0.6, 2.2 * u, col, { name: 'Footer brand' });
  L(c, t, pg(i, n), x + w * 0.6, y, w * 0.4, 2.2 * u, col, { name: 'Page number', align: 'right' });
}
/** Contacts line for end slides. */
const contactLine = (k: Copy) => [k.web, k.email, k.phone].filter(Boolean).join('   ·   ');

/* =============== 1. Gallery: oversized type, hairlines, framed portrait photo =============== */
const gallery: Sys = {
  look: { card: cards.line(), badge: 'plain', radius: 0, portraits: false, frameShape: 'rect' },
  head(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    L(c, t, k.brand, M, 4.6 * u, 50 * u, 2.2 * u, t.mut, { name: 'Brand' });
    L(c, t, pg(i, n), c.W - M - 30 * u, 4.6 * u, 30 * u, 2.2 * u, t.mut, { name: 'Page number', align: 'right' });
    hr(c, M, 8.6 * u, c.W - 2 * M, t.ink, Math.max(2, 0.14 * u), 'Header rule');
    T(c, String(i + 1).padStart(2, '0'), c.W - M - 34 * u, 9 * u, 34 * u, 15 * u, t.accT, { face: t.nf, lines: 1, align: 'right', name: 'Slide index' }).opacity = 0.22;
    const kk = L(c, t, s.kick, M, 12 * u, 80 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, s.kick ? bot(kk) + 1.2 * u : 12 * u, c.W * 0.66, 6.9 * u, t.ink, { lines: 2 });
    const y = bot(h) + 5 * u;
    hr(c, M, c.H - 6 * u, c.W - 2 * M, t.line, Math.max(2, 0.12 * u), 'Footer rule');
    return { x: M, y, w: c.W - 2 * M, h: c.H - 9 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 7 * u;
    const fx = c.W * 0.6, fw = c.W - fx - M;
    rr(c, fx + 3 * u, M + 3 * u, fw, c.H - 2 * M, t.acc, 'Photo shadow block');
    frame(c, fx, M, fw, c.H - 2 * M, 'rect', s.photo, { name: 'Photo frame' });
    mark(c, M, M, 5 * u, t.acc, 0);
    L(c, t, k.brand, M + 7 * u, M + 1.4 * u, 40 * u, 2.4 * u, t.ink, { name: 'Brand' });
    vs(c, M, fx - M - 6 * u, M + 10 * u, c.H - M - 8 * u, [
      { s: s.kick, size: 2.6 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 9.6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      { s: s.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 3 },
    ], { anchor: 'bottom' });
    hr(c, M, c.H - M - 4 * u, fx - M - 6 * u, t.ink, Math.max(2, 0.14 * u), 'Rule');
    L(c, t, k.date, M, c.H - M - 2.4 * u, 50 * u, 2.3 * u, t.mut, { name: 'Date' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    c.bg(t.acc);
    const a = on(t, t.acc);
    T(c, s.n ?? String(i + 1).padStart(2, '0'), M - 1.5 * u, c.H * 0.06, c.W * 0.6, 40 * u, a.ink, { face: t.nf, lines: 1, name: 'Section number' }).opacity = 0.3;
    vs(c, M, c.W * 0.62, c.H * 0.5, c.H - M - 6 * u, [
      { s: s.h, size: 8 * u, color: a.ink, face: t.hf, name: 'Section title', lines: 3 },
      { s: s.s, size: 3 * u, color: a.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'bottom' });
    foot(c, a, k, i, n, M, c.W - 2 * M, c.H - 5 * u, a.ink);
  },
  end(c, t, k, s) {
    const u = c.u, M = 7 * u;
    rr(c, 0, c.H - 2 * u, c.W, 2 * u, t.acc, 'Accent bar');
    vs(c, M, c.W - 2 * M, M, c.H - 12 * u, [
      { s: s.h, size: 12 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing text', lines: 3, gap: 2.6 },
      { s: contactLine(k), size: 2.6 * u, color: t.accT, face: t.lf, name: 'Contacts', lines: 2, gap: 4 },
    ], { anchor: 'middle', align: 'center' });
  },
};

/* =============== 2. Bento: rounded tiles everywhere =============== */
const bento: Sys = {
  look: { card: cards.fill(2.4), badge: 'square', radius: 2.4, portraits: true, frameShape: 'rounded' },
  statsBoxed: true,
  head(c, t, k, s, i, n) {
    const u = c.u, M = 5 * u;
    c.bg(mix(t.bg, t.ink, t.dark ? 0.04 : 0.035));
    const kk = s.kick ?? k.brand ?? '';
    const pill = T(c, kk, M + 2 * u, M + 0.9 * u, 60 * u, 2.2 * u, t.onAcc, { face: t.lf, lines: 1, name: 'Kicker' });
    c.hug(pill, 2);
    rr(c, M, M, pill.w + 4 * u, pill.h + 1.8 * u, t.acc, 'Kicker pill', (pill.h + 1.8 * u) / 2);
    c.front(pill);
    L(c, t, pg(i, n), c.W - M - 20 * u, M + 0.9 * u, 20 * u, 2.2 * u, t.mut, { name: 'Page number', align: 'right' });
    const h = H(c, t, s.h, M, M + 6 * u, c.W * 0.7, 6.4 * u, t.ink, { lines: 2 });
    const y = bot(h) + 3.4 * u;
    return { x: M, y, w: c.W - 2 * M, h: c.H - M - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 4 * u, g = 1.8 * u;
    c.bg(mix(t.bg, t.ink, t.dark ? 0.04 : 0.035));
    const lw = c.W * 0.56;
    rr(c, M, M, lw, c.H - 2 * M, t.acc, 'Title tile', 3 * u);
    const a = on(t, t.acc);
    mark(c, M + 4 * u, M + 4 * u, 5 * u, a.ink, 2);
    L(c, a, k.brand, M + 11 * u, M + 5.2 * u, 40 * u, 2.4 * u, a.ink, { name: 'Brand' });
    vs(c, M + 4 * u, lw - 8 * u, M + 14 * u, c.H - M - 4 * u, [
      { s: s.h, size: 8.4 * u, color: a.ink, face: t.hf, name: 'Title', lines: 4 },
      { s: s.s, size: 3 * u, color: a.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
    ], { anchor: 'bottom' });
    const rx = M + lw + g, rw = c.W - rx - M;
    const ph = (c.H - 2 * M) * 0.62;
    frame(c, rx, M, rw, ph, 'rect', s.photo, { radius: 3 * u, name: 'Photo frame' });
    const sw = (rw - g) / 2, sy = M + ph + g, sh = c.H - M - sy;
    rr(c, rx, sy, sw, sh, t.surf, 'Date tile', 3 * u);
    const tt = on(t, t.surf);
    vs(c, rx + 3 * u, sw - 6 * u, sy + 2 * u, sy + sh - 2 * u, [
      { s: s.kick ?? 'Presentation', size: 2.3 * u, color: tt.mut, face: t.lf, name: 'Tile label', lines: 3 },
      { s: k.date, size: 3.6 * u, color: tt.ink, face: t.hf, name: 'Date', lines: 2, gap: 1 },
    ], { anchor: 'middle' });
    rr(c, rx + sw + g, sy, sw, sh, t.acc2, 'Accent tile', 3 * u);
    c.path(rx + sw + g + sw * 0.18, sy + sh * 0.18, sw * 0.64, sh * 0.64, dotsD(sw * 0.64, sh * 0.64, 3.4 * u, 0.6 * u), withAlpha(t.onAcc2, 0.5), 'Dot pattern');
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 4 * u, g = 1.8 * u;
    c.bg(mix(t.bg, t.ink, t.dark ? 0.04 : 0.035));
    const lw = c.W * 0.36;
    rr(c, M, M, lw, c.H - 2 * M, t.acc, 'Number tile', 3 * u);
    const a = on(t, t.acc);
    vmid(H(c, a, s.n ?? String(i + 1).padStart(2, '0'), M, 0, lw, 26 * u, a.ink, { lines: 1, align: 'center', face: t.nf, name: 'Section number' }), c.H / 2);
    const rx = M + lw + g, rw = c.W - rx - M;
    rr(c, rx, M, rw, c.H - 2 * M, t.surf, 'Title tile', 3 * u);
    const tt = on(t, t.surf);
    vs(c, rx + 6 * u, rw - 12 * u, M + 6 * u, c.H - M - 6 * u, [
      { s: s.kick ?? 'Section', size: 2.4 * u, color: tt.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 7.6 * u, color: tt.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: tt.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'middle' });
    L(c, tt, pg(i, n), rx + 6 * u, c.H - M - 5 * u, 20 * u, 2.2 * u, tt.mut, { name: 'Page number' });
  },
  end(c, t, k, s) {
    const u = c.u, M = 4 * u, g = 1.8 * u;
    c.bg(mix(t.bg, t.ink, t.dark ? 0.04 : 0.035));
    const th_ = (c.H - 2 * M - g) * 0.64;
    rr(c, M, M, c.W - 2 * M, th_, t.acc, 'Closing tile', 3 * u);
    const a = on(t, t.acc);
    vs(c, M + 6 * u, c.W - 2 * M - 12 * u, M + 4 * u, M + th_ - 4 * u, [
      { s: s.h, size: 11 * u, color: a.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3 * u, color: a.mut, face: t.bf, name: 'Closing text', lines: 2, gap: 2 },
    ], { anchor: 'middle' });
    const items = [['lucide:globe', k.web], ['lucide:mail', k.email], ['lucide:phone', k.phone]].filter((x) => x[1]) as [string, string][];
    const cw = (c.W - 2 * M - g * (items.length - 1)) / items.length, y = M + th_ + g, h = c.H - M - y;
    items.forEach(([ic, v], j) => {
      const x = M + j * (cw + g);
      rr(c, x, y, cw, h, t.surf, 'Contact tile', 3 * u);
      const tt = on(t, t.surf);
      c.icon(ic, x + 4 * u, y + h / 2 - 2.2 * u, 4.4 * u, tt.accT, 'Icon');
      vmid(T(c, v, x + 11 * u, y, cw - 14 * u, 2.8 * u, tt.ink, { face: t.bb, lines: 1, name: 'Contact' }), y + h / 2);
    });
  },
};

/* =============== 3. Arch: warm serif, arched photo windows =============== */
const arch: Sys = {
  look: { card: cards.arch(), badge: 'circle', radius: 0, portraits: true, frameShape: 'arch', archCards: true },
  photoSide: 'right',
  head(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u;
    c.path(c.W - M - 7 * u, 4 * u, 7 * u, 9 * u, archD(7 * u, 9 * u), { t: 'none' }, 'Arch motif', { stroke: { c: t.acc, w: 0.35 * u } });
    const kk = L(c, t, s.kick, M, 6 * u, 80 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, (s.kick ? bot(kk) : 5 * u) + 1.4 * u, c.W * 0.7, 6.9 * u, t.ink, { lines: 2 });
    hr(c, M, bot(h) + 2.4 * u, 12 * u, t.acc, 0.35 * u, 'Heading rule');
    const y = bot(h) + 6 * u;
    foot(c, t, k, i, n, M, c.W - 2 * M, c.H - 5 * u);
    return { x: M, y, w: c.W - 2 * M, h: c.H - 9 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 8 * u;
    const x0 = c.W * 0.5, aw = (c.W - x0 - M - 4 * u) / 3;
    [0.62, 0.86, 0.72].forEach((hk, j) => {
      const h = (c.H - 2 * M) * hk;
      frame(c, x0 + j * (aw + 2 * u), c.H - M - h, aw, h, 'arch', s.photo, { name: 'Arch photo frame' });
    });
    c.circle(x0 + aw * 0.5, M + 6 * u, 3 * u, t.acc2, 'Sun dot');
    L(c, t, k.brand, M, M, 50 * u, 2.4 * u, t.ink, { name: 'Brand' });
    vs(c, M, x0 - M - 6 * u, M + 8 * u, c.H - M, [
      { s: s.kick, size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: t.mut, face: t.lf, name: 'Date', lines: 1, gap: 4 },
    ], { anchor: 'middle' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u;
    const aw = c.W * 0.3, ah = c.H - M;
    c.path(M, M, aw, ah, archD(aw, ah), t.acc, 'Arch');
    const a = on(t, t.acc);
    vmid(H(c, a, s.n ?? String(i + 1).padStart(2, '0'), M, 0, aw, 20 * u, a.ink, { lines: 1, align: 'center', face: t.nf, name: 'Section number' }), M + ah * 0.55);
    vs(c, M + aw + 8 * u, c.W - aw - 3 * M, M, c.H - M, [
      { s: s.kick ?? 'Chapter', size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2.4 },
    ], { anchor: 'middle' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, M = 8 * u;
    const aw = c.W * 0.32;
    frame(c, c.W - M - aw, M, aw, c.H - 2 * M, 'arch', s.photo, { name: 'Arch photo frame' });
    vs(c, M, c.W - aw - 3 * M, M, c.H - M, [
      { s: s.h, size: 10 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Closing text', lines: 3, gap: 2 },
      { s: k.web, size: 2.6 * u, color: t.accT, face: t.lf, name: 'Website', lines: 1, gap: 4 },
      { s: [k.email, k.phone].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.mut, face: t.bf, name: 'Contacts', lines: 1, gap: 1 },
    ], { anchor: 'middle' });
  },
};

/* =============== 4. Aurora: dark, glowing orbs, glass cards =============== */
function orbs(c: Ctx, t: Th, seed: number) {
  const u = c.u;
  const spots: [number, number, number, string][] = [
    [c.W * (0.78 + (seed % 3) * 0.04), c.H * 0.1, 60 * u, t.acc],
    [c.W * 0.12, c.H * (0.9 - (seed % 2) * 0.1), 52 * u, t.acc2],
    [c.W * 0.55, c.H * 1.05, 40 * u, mix(t.acc, t.acc2, 0.5)],
  ];
  spots.forEach(([x, y, r, col], j) => c.ellipse(x - r, y - r, 2 * r, 2 * r, rad(0.5, 0.5, 0.5, withAlpha(col, j === 2 ? 0.18 : 0.28), withAlpha(col, 0)), 'Orb glow'));
}
const aurora: Sys = {
  look: { card: cards.glass(), badge: 'circle', radius: 2, portraits: false, frameShape: 'rounded' },
  statsBoxed: true,
  chart: 'line',
  anim: { tr: 'dissolve' },
  tune: (t) => ({ ...t, mut: mix(t.ink, t.bg, 0.12), accT: mix(t.acc, '#ffffff', 0.3) }),
  head(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    orbs(c, t, i);
    const kk = T(c, s.kick ?? k.brand ?? '', M + 2 * u, M + 0.8 * u, 60 * u, 2.2 * u, t.ink, { face: t.lf, lines: 1, name: 'Kicker' });
    c.hug(kk, 2);
    rr(c, M, M, kk.w + 4 * u, kk.h + 1.6 * u, { t: 'none' }, 'Kicker outline', (kk.h + 1.6 * u) / 2, { stroke: { c: withAlpha(t.ink, 0.4), w: Math.max(2, 0.14 * u) } });
    L(c, t, pg(i, n), c.W - M - 20 * u, M + 0.8 * u, 20 * u, 2.2 * u, t.ink, { name: 'Page number', align: 'right' });
    const h = H(c, t, s.h, M, M + 6.4 * u, c.W * 0.72, 6.9 * u, t.ink, { lines: 2 });
    const y = bot(h) + 4.4 * u;
    return { x: M, y, w: c.W - 2 * M, h: c.H - M - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 8 * u;
    orbs(c, t, 0);
    c.ellipse(c.W / 2 - 46 * u, c.H / 2 - 46 * u, 92 * u, 92 * u, { t: 'none' }, 'Orbit ring', { stroke: { c: withAlpha(t.ink, 0.12), w: Math.max(2, 0.16 * u) } });
    L(c, t, k.brand, M, M, c.W - 2 * M, 2.4 * u, t.ink, { name: 'Brand', align: 'center' });
    vs(c, c.W * 0.14, c.W * 0.72, M + 6 * u, c.H - M - 6 * u, [
      { s: s.kick, size: 2.6 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 9.4 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 2 },
      { s: s.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 2, gap: 2.6 },
    ], { anchor: 'middle', align: 'center' });
    L(c, t, k.date, M, c.H - M - 2 * u, c.W - 2 * M, 2.3 * u, t.mut, { name: 'Date', align: 'center' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u;
    orbs(c, t, i + 1);
    T(c, s.n ?? String(i + 1).padStart(2, '0'), M, M, c.W * 0.5, 34 * u, t.accT, { face: t.nf, lines: 1, name: 'Section number' }).opacity = 0.35;
    vs(c, M, c.W * 0.6, c.H * 0.45, c.H - M, [
      { s: s.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Section title', lines: 3 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'bottom' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, M = 8 * u;
    orbs(c, t, 2);
    vs(c, M, c.W - 2 * M, M, c.H - M, [
      { s: s.h, size: 11 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3.2 * u, color: t.mut, face: t.bf, name: 'Closing text', lines: 2, gap: 2.4 },
      { s: contactLine(k), size: 2.6 * u, color: t.accT, face: t.lf, name: 'Contacts', lines: 2, gap: 4 },
    ], { anchor: 'middle', align: 'center' });
  },
};

/* =============== 5. Framed: coloured passe-partout frame around every slide =============== */
function inner(c: Ctx, t: Th, col = t.bg) {
  const u = c.u, F = 3.2 * u;
  c.bg(t.acc);
  rr(c, F, F, c.W - 2 * F, c.H - 2 * F, col, 'Inner page', 1.2 * u);
  return F;
}
const framed: Sys = {
  look: { card: cards.outline(0), badge: 'square', radius: 0, portraits: false, frameShape: 'rect' },
  chart: 'hbars',
  head(c, t, k, s, i, n) {
    const u = c.u, F = inner(c, t), M = F + 6 * u;
    const a = on(t, t.acc);
    L(c, a, k.brand, F + 1.2 * u, F / 2 - 1.2 * u, 50 * u, 2.2 * u, a.ink, { name: 'Brand' });
    L(c, a, pg(i, n), c.W - F - 31.2 * u, c.H - F / 2 - 1.2 * u, 30 * u, 2.2 * u, a.ink, { name: 'Page number', align: 'right' });
    const kk = L(c, t, s.kick, M, M, 80 * u, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, (s.kick ? bot(kk) : M) + 1.2 * u, c.W * 0.68, 6.9 * u, t.ink, { lines: 2 });
    rr(c, M, bot(h) + 1.8 * u, 18 * u, 1 * u, t.acc, 'Heading bar');
    const y = bot(h) + 6.4 * u;
    return { x: M, y, w: c.W - 2 * M, h: c.H - F - 5 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, F = inner(c, t), M = F + 7 * u;
    const a = on(t, t.acc);
    L(c, a, k.brand, F + 1.2 * u, F / 2 - 1.2 * u, 50 * u, 2.2 * u, a.ink, { name: 'Brand' });
    const bx = c.W * 0.58;
    rr(c, bx, F, c.W - F - bx, c.H - 2 * F, t.acc2, 'Art block');
    c.path(bx, F, c.W - F - bx, c.H - 2 * F, halftoneD(c.W - F - bx, c.H - 2 * F, 3.6 * u, 1.5 * u, 'xy'), withAlpha(t.onAcc2, 0.35), 'Halftone');
    frame(c, bx + 6 * u, F + 8 * u, c.W - F - bx - 12 * u, c.H - 2 * F - 16 * u, 'rect', s.photo, { name: 'Photo frame', stroke: { c: t.bg, w: 1.2 * u } });
    vs(c, M, bx - M - 6 * u, M, c.H - M, [
      { s: s.kick, size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 9 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      (kk: number) => rr(c, M, 0, 18 * u * kk, 1.2 * u, t.acc, 'Title bar'),
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: t.mut, face: t.lf, name: 'Date', lines: 1, gap: 3 },
    ], { anchor: 'middle', gap: 2.4 });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, F = inner(c, t, t.ink), M = F + 8 * u;
    const d = on(t, t.ink);
    T(c, s.n ?? String(i + 1).padStart(2, '0'), c.W - M - 60 * u, M - 4 * u, 60 * u, 36 * u, d.accT, { face: t.nf, lines: 1, align: 'right', name: 'Section number' });
    vs(c, M, c.W * 0.62, M, c.H - M, [
      { s: s.kick ?? 'Part', size: 2.4 * u, color: d.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8 * u, color: d.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: d.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'bottom' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, F = inner(c, t), M = F + 8 * u;
    vs(c, M, c.W - 2 * M, M, c.H - M, [
      { s: s.h, size: 11 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      (kk: number) => rr(c, c.W / 2 - 9 * u * kk, 0, 18 * u * kk, 1.2 * u, t.acc, 'Title bar'),
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Closing text', lines: 2 },
      { s: contactLine(k), size: 2.6 * u, color: t.accT, face: t.lf, name: 'Contacts', lines: 2, gap: 3 },
    ], { anchor: 'middle', align: 'center', gap: 2.6 });
  },
};

/* =============== 6. Tab: coloured side column with progress =============== */
function column(c: Ctx, t: Th, k: Copy, i: number, n: number, w: number) {
  const u = c.u;
  rr(c, 0, 0, w, c.H, t.acc, 'Column');
  const a = on(t, t.acc);
  mark(c, 4 * u, 5 * u, 4.4 * u, a.ink, 3);
  T(c, k.brand, 4 * u, 11 * u, w - 8 * u, 2.4 * u, a.ink, { face: t.lf, lines: 2, name: 'Brand' });
  const segH = (c.H * 0.36) / n;
  for (let j = 0; j < n; j++) rr(c, 4 * u, c.H * 0.5 + j * segH, 0.7 * u, segH - 0.5 * u, j <= i ? a.ink : withAlpha(a.ink, 0.3), 'Progress segment');
  T(c, String(i + 1).padStart(2, '0'), 4 * u, c.H - 13 * u, w - 8 * u, 8 * u, a.ink, { face: t.nf, lines: 1, name: 'Page number' });
  return a;
}
const tab: Sys = {
  look: { card: cards.bar(), badge: 'square', radius: 0.8, portraits: true, frameShape: 'rect' },
  head(c, t, k, s, i, n) {
    const u = c.u, cw = c.W * 0.15;
    column(c, t, k, i, n, cw);
    const M = cw + 7 * u;
    const kk = L(c, t, s.kick, M, 7 * u, 80 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, (s.kick ? bot(kk) : 7 * u) + 1.2 * u, c.W - M - 10 * u, 6.7 * u, t.ink, { lines: 2 });
    const y = bot(h) + 5 * u;
    return { x: M, y, w: c.W - M - 7 * u, h: c.H - 7 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, cw = c.W * 0.46;
    rr(c, 0, 0, cw, c.H, t.acc, 'Column');
    const a = on(t, t.acc);
    mark(c, 7 * u, 7 * u, 5 * u, a.ink, 3);
    L(c, a, k.brand, 14 * u, 8.4 * u, cw - 20 * u, 2.4 * u, a.ink, { name: 'Brand' });
    vs(c, 7 * u, cw - 14 * u, 18 * u, c.H - 7 * u, [
      { s: s.kick, size: 2.4 * u, color: a.ink, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.4 * u, color: a.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      { s: s.s, size: 3 * u, color: a.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: a.ink, face: t.lf, name: 'Date', lines: 1, gap: 4 },
    ], { anchor: 'bottom' });
    frame(c, cw, 0, c.W - cw, c.H, 'rect', s.photo, { name: 'Photo frame' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u;
    c.bg(t.acc);
    const a = on(t, t.acc);
    rr(c, c.W * 0.15, 0, 0.5 * u, c.H, withAlpha(a.ink, 0.3), 'Divider');
    T(c, s.n ?? String(i + 1).padStart(2, '0'), 4 * u, c.H - 26 * u, c.W * 0.15 - 6 * u, 18 * u, a.ink, { face: t.nf, lines: 1, name: 'Section number' });
    vs(c, c.W * 0.15 + 8 * u, c.W * 0.6, 8 * u, c.H - 8 * u, [
      { s: s.kick ?? 'Section', size: 2.4 * u, color: a.ink, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.4 * u, color: a.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: a.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'middle' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, cw = c.W * 0.4;
    frame(c, 0, 0, cw, c.H, 'rect', s.photo, { name: 'Photo frame' });
    rr(c, cw, 0, 1.2 * u, c.H, t.acc, 'Divider');
    vs(c, cw + 9 * u, c.W - cw - 16 * u, 8 * u, c.H - 8 * u, [
      { s: s.h, size: 10 * u, color: t.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Closing text', lines: 3, gap: 2 },
      { s: k.web, size: 2.6 * u, color: t.accT, face: t.lf, name: 'Website', lines: 1, gap: 4 },
      { s: [k.email, k.phone].filter(Boolean).join('  ·  '), size: 2.6 * u, color: t.mut, face: t.bf, name: 'Contacts', lines: 1, gap: 1 },
    ], { anchor: 'middle' });
  },
};

/* =============== 7. Orbit: circles, rings, round photo =============== */
function cluster(c: Ctx, t: Th, x: number, y: number, s: number) {
  c.circle(x, y, s, t.soft, 'Circle decor');
  c.circle(x + s * 0.9, y + s * 0.5, s * 0.62, t.acc2, 'Circle decor');
  c.circle(x + s * 0.3, y + s * 0.95, s * 0.36, t.acc, 'Circle decor');
}
const orbit: Sys = {
  look: { card: cards.fill(3, true), badge: 'circle', radius: 3, portraits: true, frameShape: 'rounded' },
  statsBoxed: false,
  head(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    cluster(c, t, c.W - 9 * u, -2 * u, 9 * u);
    const kk = L(c, t, s.kick, M, 6 * u, 80 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, (s.kick ? bot(kk) : 6 * u) + 1.2 * u, c.W * 0.7, 6.9 * u, t.ink, { lines: 2 });
    const y = bot(h) + 5 * u;
    c.circle(M + 0.6 * u, c.H - 4.4 * u, 0.6 * u, t.acc, 'Footer dot');
    foot(c, t, k, i, n, M + 2.4 * u, c.W - 2 * M - 2.4 * u, c.H - 5.4 * u);
    return { x: M, y, w: c.W - 2 * M, h: c.H - 9 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 8 * u;
    const D = c.H * 1.0, cx = c.W * 0.74, cy = c.H / 2;
    [1.18, 1.36].forEach((kk, j) => ring(c, cx, cy, (D / 2) * kk, j ? t.line : t.acc, Math.max(2, (j ? 0.15 : 0.3) * u), 'Orbit ring'));
    frame(c, cx - D * 0.42, cy - D * 0.42, D * 0.84, D * 0.84, 'circle', s.photo, { name: 'Round photo frame' });
    c.circle(cx - D * 0.36, cy + D * 0.34, 4.4 * u, t.acc2, 'Planet dot');
    L(c, t, k.brand, M, M, 50 * u, 2.4 * u, t.ink, { name: 'Brand' });
    vs(c, M, c.W * 0.42, M + 6 * u, c.H - M, [
      { s: s.kick, size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.8 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: t.mut, face: t.lf, name: 'Date', lines: 1, gap: 4 },
    ], { anchor: 'middle' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u, D = c.H * 0.7;
    c.circle(M + D / 2, c.H / 2, D / 2, t.acc, 'Number circle');
    ring(c, M + D / 2, c.H / 2, D * 0.62, t.line, Math.max(2, 0.15 * u));
    const a = on(t, t.acc);
    vmid(H(c, a, s.n ?? String(i + 1).padStart(2, '0'), M, 0, D, 20 * u, a.ink, { lines: 1, align: 'center', face: t.nf, name: 'Section number' }), c.H / 2);
    vs(c, M + D + 12 * u, c.W - D - 2 * M - 14 * u, M, c.H - M, [
      { s: s.kick ?? 'Section', size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'middle' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, D = c.H * 0.86;
    cluster(c, t, 6 * u, c.H - 8 * u, 10 * u);
    c.circle(c.W / 2, c.H / 2, D / 2, t.acc, 'Closing circle');
    const a = on(t, t.acc);
    vs(c, c.W / 2 - D * 0.38, D * 0.76, c.H / 2 - D * 0.34, c.H / 2 + D * 0.34, [
      { s: s.h, size: 9 * u, color: a.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 2.8 * u, color: a.mut, face: t.bf, name: 'Closing text', lines: 3, gap: 2 },
      { s: k.web, size: 2.6 * u, color: a.ink, face: t.lf, name: 'Website', lines: 1, gap: 3 },
      { s: k.email, size: 2.4 * u, color: a.ink, face: t.bf, name: 'Email', lines: 1, gap: 1 },
    ], { anchor: 'middle', align: 'center' });
  },
};

/* =============== 8. Brutal: thick outlines, hard shadows, mono labels =============== */
const brutal: Sys = {
  look: { card: cards.brutal(), badge: 'square', radius: 0.6, portraits: false, frameShape: 'rect' },
  statsBoxed: true,
  anim: { tr: 'push', head: 'stomp' },
  head(c, t, k, s, i, n) {
    const u = c.u, M = 6 * u;
    rr(c, 0, 0, c.W, 1.4 * u, t.ink, 'Top bar');
    const kk = T(c, s.kick ?? k.brand ?? '', M + 1.6 * u, M + 0.8 * u, 60 * u, 2.3 * u, t.bg, { face: t.lf, lines: 1, name: 'Kicker' });
    c.hug(kk, 2);
    rr(c, M, M, kk.w + 3.2 * u, kk.h + 1.6 * u, t.ink, 'Kicker box');
    c.front(kk);
    const pn = T(c, pg(i, n), c.W - M - 18 * u, M + 0.8 * u, 18 * u, 2.3 * u, t.ink, { face: t.lf, lines: 1, align: 'right', name: 'Page number' });
    void pn;
    const h = H(c, t, s.h, M, M + 6.4 * u, c.W * 0.74, 7.1 * u, t.ink, { lines: 2 });
    const y = bot(h) + 4.4 * u;
    return { x: M, y, w: c.W - 2 * M - 1 * u, h: c.H - M - 1 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 7 * u;
    rr(c, 0, 0, c.W, 1.4 * u, t.ink, 'Top bar');
    c.path(c.W * 0.62, c.H * 0.1, c.W * 0.34, c.H * 0.8, dotsD(c.W * 0.34, c.H * 0.8, 3.2 * u, 0.5 * u), withAlpha(t.ink, 0.35), 'Dot grid');
    const fw = c.W * 0.3, fh = c.H * 0.56;
    frame(c, c.W - M - fw - 1 * u, c.H * 0.18, fw, fh, 'rect', s.photo, { name: 'Photo frame', stroke: { c: t.ink, w: 0.45 * u } });
    const bw = c.W * 0.58, bh = c.H * 0.56, by = c.H * 0.22;
    rr(c, M, by, bw, bh, t.surf, 'Title box', 0.6 * u, { stroke: { c: t.ink, w: 0.45 * u }, ...hardShadow(c, t.ink, 1.4) });
    const tt = on(t, t.surf);
    vs(c, M + 4 * u, bw - 8 * u, by + 4 * u, by + bh - 4 * u, [
      { s: s.kick, size: 2.4 * u, color: tt.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.4 * u, color: tt.ink, face: t.hf, name: 'Title', lines: 3, gap: 1.6 },
      { s: s.s, size: 2.8 * u, color: tt.mut, face: t.bf, name: 'Subtitle', lines: 2, gap: 2 },
    ], { anchor: 'middle' });
    const D = 21 * u, sx = M + bw - D * 0.6, sy = by - D * 0.5;
    c.circle(sx + D / 2, sy + D / 2, D / 2, t.acc, 'Sticker', { stroke: { c: t.ink, w: 0.4 * u } });
    vmid(T(c, k.date, sx + 2 * u, 0, D - 4 * u, 2.8 * u, t.onAcc, { face: t.bb, lines: 2, align: 'center', name: 'Sticker text' }), sy + D / 2);
    L(c, t, k.brand, M, c.H - M, 60 * u, 2.4 * u, t.ink, { name: 'Brand' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    c.bg(t.acc2);
    const a = on(t, t.acc2);
    const D = 34 * u;
    rr(c, M, (c.H - D) / 2, D, D, t.surf, 'Number box', 0.6 * u, { stroke: { c: t.ink, w: 0.45 * u }, ...hardShadow(c, t.ink, 1.4) });
    vmid(H(c, on(t, t.surf), s.n ?? String(i + 1).padStart(2, '0'), M, 0, D, 16 * u, t.ink, { lines: 1, align: 'center', face: t.nf, name: 'Section number' }), c.H / 2);
    vs(c, M + D + 8 * u, c.W - D - 2 * M - 10 * u, M, c.H - M, [
      { s: s.kick ?? 'Section', size: 2.4 * u, color: a.ink, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8 * u, color: a.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: a.ink, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'middle' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, M = 8 * u;
    rr(c, 0, 0, c.W, 1.4 * u, t.ink, 'Top bar');
    const bw = c.W * 0.7, bh = c.H * 0.52, bx = (c.W - bw) / 2, by = (c.H - bh) / 2 - 3 * u;
    rr(c, bx, by, bw, bh, t.acc, 'Closing box', 0.6 * u, { stroke: { c: t.ink, w: 0.45 * u }, ...hardShadow(c, t.ink, 1.6) });
    const a = on(t, t.acc);
    vs(c, bx + 5 * u, bw - 10 * u, by + 4 * u, by + bh - 4 * u, [
      { s: s.h, size: 10 * u, color: a.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 2.8 * u, color: a.ink, face: t.bf, name: 'Closing text', lines: 2, gap: 2 },
    ], { anchor: 'middle', align: 'center' });
    L(c, t, contactLine(k), M, by + bh + 6 * u, c.W - 2 * M, 2.6 * u, t.ink, { name: 'Contacts', align: 'center', lines: 2 });
  },
};

/* =============== 9. Duotone: photo-led with deep colour overlays =============== */
function photoPanel(c: Ctx, t: Th, x: number, y: number, w: number, h: number, hint: string | undefined, col: string) {
  const img = hint === 'none' ? undefined : c.photoBg(x, y, w, h, hint);
  if (img) { img.name = 'Band photo'; img.filters = { grayscale: true }; }
  rr(c, x, y, w, h, img ? withAlpha(col, 0.84) : col, 'Band overlay');
  return on(t, col);
}
const duo: Sys = {
  look: { card: cards.soft(0), badge: 'plain', radius: 0, portraits: true, frameShape: 'rect' },
  anim: { tr: 'wipe' },
  head(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u, bh = c.H * 0.27;
    const deep = mix(t.acc, '#000000', t.dark ? 0.2 : 0.42);
    const a = photoPanel(c, t, 0, 0, c.W, bh, s.photo, deep);
    L(c, a, s.kick ?? k.brand, M, 5 * u, 80 * u, 2.3 * u, a.ink, { name: 'Kicker' });
    L(c, a, pg(i, n), c.W - M - 20 * u, 5 * u, 20 * u, 2.3 * u, a.ink, { name: 'Page number', align: 'right' });
    const h = H(c, a, s.h, M, 0, c.W * 0.78, 6.7 * u, a.ink, { lines: 2 });
    h.y = Math.round(bh - 4 * u - h.h);
    const y = bh + 5 * u;
    return { x: M, y, w: c.W - 2 * M, h: c.H - 6 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 8 * u;
    const deep = mix(t.acc, '#000000', t.dark ? 0.25 : 0.45);
    const a = photoPanel(c, t, 0, 0, c.W, c.H, s.photo, deep);
    rr(c, M, M, 10 * u, 1 * u, t.acc2, 'Accent dash');
    L(c, a, k.brand, M, M + 3 * u, 60 * u, 2.4 * u, a.ink, { name: 'Brand' });
    vs(c, M, c.W * 0.7, M + 10 * u, c.H - M, [
      { s: s.kick, size: 2.6 * u, color: a.ink, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 10 * u, color: a.ink, face: t.hf, name: 'Title', lines: 3, gap: 2 },
      { s: s.s, size: 3.2 * u, color: a.ink, face: t.bf, name: 'Subtitle', lines: 2, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: a.ink, face: t.lf, name: 'Date', lines: 1, gap: 4 },
    ], { anchor: 'bottom' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u;
    const deep = mix(t.acc2, '#000000', 0.5);
    const a = photoPanel(c, t, 0, 0, c.W, c.H, s.photo, deep);
    T(c, s.n ?? String(i + 1).padStart(2, '0'), M, M, 60 * u, 30 * u, a.ink, { face: t.nf, lines: 1, name: 'Section number' }).opacity = 0.4;
    vs(c, M, c.W * 0.62, c.H * 0.4, c.H - M, [
      { s: s.h, size: 8.4 * u, color: a.ink, face: t.hf, name: 'Section title', lines: 3 },
      { s: s.s, size: 3 * u, color: a.ink, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'bottom' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, M = 8 * u;
    const deep = mix(t.acc, '#000000', t.dark ? 0.25 : 0.45);
    const a = photoPanel(c, t, 0, 0, c.W, c.H, s.photo, deep);
    vs(c, M, c.W - 2 * M, M, c.H - M, [
      { s: s.h, size: 11 * u, color: a.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 3.2 * u, color: a.ink, face: t.bf, name: 'Closing text', lines: 2, gap: 2.4 },
      { s: contactLine(k), size: 2.6 * u, color: a.ink, face: t.lf, name: 'Contacts', lines: 2, gap: 4 },
    ], { anchor: 'middle', align: 'center' });
  },
};

/* =============== 10. Blob: soft organic shapes, friendly =============== */
function blobs(c: Ctx, t: Th, big = false) {
  const u = c.u, s1 = big ? 70 * u : 40 * u, s2 = big ? 56 * u : 30 * u;
  c.path(c.W - s1 * 0.7, -s1 * 0.35, s1, s1, blobD(s1, s1, c.r), withAlpha(t.acc2, 0.45), 'Blob decor');
  c.path(-s2 * 0.35, c.H - s2 * 0.6, s2, s2, blobD(s2, s2, c.r), t.soft, 'Blob decor');
}
const blob: Sys = {
  look: { card: cards.fill(4, true), badge: 'blob', radius: 4, portraits: true, frameShape: 'rounded' },
  statsBoxed: true,
  anim: { tr: 'zoom' },
  head(c, t, k, s, i, n) {
    const u = c.u, M = 7 * u;
    blobs(c, t);
    c.path(M, 6.6 * u, 3 * u, 3 * u, blobD(3 * u, 3 * u, c.r, 6, 0.1), t.acc, 'Blob marker');
    L(c, t, s.kick ?? k.brand, M + 4.4 * u, 7 * u, 80 * u, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, M, 11.4 * u, c.W * 0.72, 6.7 * u, t.ink, { lines: 2 });
    const y = bot(h) + 4.6 * u;
    L(c, t, pg(i, n), c.W - M - 20 * u, c.H - 5 * u, 20 * u, 2.2 * u, t.mut, { name: 'Page number', align: 'right' });
    return { x: M, y, w: c.W - 2 * M, h: c.H - 8 * u - y };
  },
  title(c, t, k, s) {
    const u = c.u, M = 8 * u;
    blobs(c, t, true);
    const D = c.H * 0.66, cx = c.W * 0.72, cy = c.H * 0.52;
    c.path(cx - D * 0.62, cy - D * 0.6, D * 1.24, D * 1.2, blobD(D * 1.24, D * 1.2, c.r, 9, 0.12), t.acc, 'Blob behind photo');
    frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', s.photo, { name: 'Round photo frame' });
    L(c, t, k.brand, M, M, 50 * u, 2.4 * u, t.ink, { name: 'Brand' });
    vs(c, M, c.W * 0.44, M + 6 * u, c.H - M, [
      { s: s.kick, size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8.4 * u, color: t.ink, face: t.hf, name: 'Title', lines: 4, gap: 2 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
      { s: k.date, size: 2.3 * u, color: t.mut, face: t.lf, name: 'Date', lines: 1, gap: 4 },
    ], { anchor: 'middle' });
  },
  section(c, t, k, s, i, n) {
    const u = c.u, M = 8 * u, D = c.H * 0.62;
    blobs(c, t);
    c.path(M, (c.H - D) / 2, D, D, blobD(D, D, c.r, 8, 0.14), t.acc, 'Number blob');
    const a = on(t, t.acc);
    vmid(H(c, a, s.n ?? String(i + 1).padStart(2, '0'), M, 0, D, 18 * u, a.ink, { lines: 1, align: 'center', face: t.nf, name: 'Section number' }), c.H / 2);
    vs(c, M + D + 8 * u, c.W - D - 2 * M - 10 * u, M, c.H - M, [
      { s: s.kick ?? 'Module', size: 2.4 * u, color: t.accT, face: t.lf, name: 'Kicker', lines: 1 },
      { s: s.h, size: 8 * u, color: t.ink, face: t.hf, name: 'Section title', lines: 3, gap: 1.6 },
      { s: s.s, size: 3 * u, color: t.mut, face: t.bf, name: 'Section text', lines: 3, gap: 2 },
    ], { anchor: 'middle' });
    void k; void n;
  },
  end(c, t, k, s) {
    const u = c.u, D = c.H * 0.84;
    blobs(c, t, true);
    c.path(c.W / 2 - D * 0.62, c.H / 2 - D / 2, D * 1.24, D, blobD(D * 1.24, D, c.r, 9, 0.1), t.surf, 'Closing blob', softShadow(c, 0.12));
    const a = on(t, t.surf);
    vs(c, c.W / 2 - D * 0.44, D * 0.88, c.H / 2 - D * 0.32, c.H / 2 + D * 0.32, [
      { s: s.h, size: 9 * u, color: a.ink, face: t.hf, name: 'Closing title', lines: 2 },
      { s: s.s, size: 2.8 * u, color: a.mut, face: t.bf, name: 'Closing text', lines: 3, gap: 2 },
      { s: contactLine(k), size: 2.5 * u, color: a.accT, face: t.lf, name: 'Contacts', lines: 2, gap: 3 },
    ], { anchor: 'middle', align: 'center' });
  },
};

export const m5DeckGallery = (c: Ctx, k: Copy) => run(c, k, gallery);
export const m5DeckBento = (c: Ctx, k: Copy) => run(c, k, bento);
export const m5DeckArch = (c: Ctx, k: Copy) => run(c, k, arch);
export const m5DeckAurora = (c: Ctx, k: Copy) => run(c, k, aurora);
export const m5DeckFramed = (c: Ctx, k: Copy) => run(c, k, framed);
export const m5DeckTab = (c: Ctx, k: Copy) => run(c, k, tab);
export const m5DeckOrbit = (c: Ctx, k: Copy) => run(c, k, orbit);
export const m5DeckBrutal = (c: Ctx, k: Copy) => run(c, k, brutal);
export const m5DeckDuo = (c: Ctx, k: Copy) => run(c, k, duo);
export const m5DeckBlob = (c: Ctx, k: Copy) => run(c, k, blob);
void quarterD; void wavesD; void B; void inkOn;
