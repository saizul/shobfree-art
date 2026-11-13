/**
 * W6-C deck systems I (premium): Atelier, Noir, Editorial, Ribbon, Horizon, Halo, Terra, Mosaic.
 * Each system = its own cover, section, end slides and content chrome around the shared renderers.
 */
import {
  deck, cards, head, ph, brand, foot, contactRows, th, on, T, vmid, H, B, L, N, rr, ring, frame, mix, withAlpha, hr, vr, archD, r2, HR,
} from './w6c-deckkit.ts';
import { mesh, ribbonD, ringsD, hillsD, blobD, lin, radial } from './w6c-kit.ts';

/* 1. Atelier — gallery-white, editorial serif, half-bleed photo with an inset hairline, ink section slides. */
export const d6Atelier = deck({
  look: { card: cards.outline(0), badge: 'ring', frame: 'rect', radius: 0 },
  motion: { tr: 'dissolve', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, pw = c.W * 0.52, px = c.W - pw;
    frame(c, px, 0, pw, c.H, 'rect', ph(k), { name: 'Cover photo' });
    rr(c, px + 3 * u, 3 * u, pw - 6 * u, c.H - 6 * u, { t: 'none' }, 'Bg inset line', 0, { stroke: { c: withAlpha('#ffffff', 0.85), w: Math.max(2, 0.18 * u) } });
    brand(c, t, k, 7 * u, 7 * u, 3.4 * u, t.ink, t.acc, 0);
    const lw = px - 14 * u;
    L(c, t, s.kick, 7 * u, 30 * u, lw, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 35 * u, lw, 8 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, lw * 0.9, 2.8 * u, t.mut, { lines: 3, name: 'Subtitle' });
    hr(c, 7 * u, 86 * u, lw, t.line, Math.max(2, 0.12 * u));
    L(c, t, s.note ?? '', 7 * u, 88.5 * u, lw * 0.6, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
    L(c, t, k.date ?? '', 7 * u + lw * 0.6, 88.5 * u, lw * 0.4, 2.22 * u, t.mut, { align: 'right', name: 'Date' });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.ink === '#141414' || t.dark ? t.acc : t.ink);
    const tt = on(t, c.page.bg.t === 'solid' ? c.page.bg.c : t.ink);
    N(c, tt, s.n ?? '', 7 * u, 12 * u, 60 * u, 40 * u, withAlpha(tt.ink, 0.95), { name: 'Section number' });
    hr(c, 7 * u, 62 * u, c.W - 14 * u, withAlpha(tt.ink, 0.4), Math.max(2, 0.12 * u));
    H(c, tt, s.h, 7 * u, 66 * u, c.W * 0.62, 7 * u, tt.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, tt, s.s, c.W * 0.7, 67 * u, c.W * 0.3 - 7 * u, 2.7 * u, tt.mut, { lines: 4 });
    L(c, tt, k.brand, c.W - 47 * u, 7 * u, 40 * u, 2.22 * u, tt.mut, { align: 'right', name: 'Footer' });
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    hr(c, 7 * u, 6 * u, c.W - 14 * u, t.line, Math.max(2, 0.12 * u));
    foot(c, t, k.brand ?? '', i, n, 91 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 7 * u, 10 * u, c.W * 0.62, { size: 6 });
    return { t, b: { x: 7 * u, y: y + 6 * u, w: c.W - 14 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    frame(c, 0, 0, c.W * 0.4, c.H, 'rect', ph(k), { name: 'Photo frame' });
    const x = c.W * 0.4 + 9 * u, w = c.W - x - 7 * u;
    L(c, t, s.kick, x, 26 * u, w, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, x, 31 * u, w, 9 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, x, h.y + h.h + 3 * u, w * 0.85, 2.8 * u, t.mut, { lines: 3 });
    contactRows(c, t, k, x, 68 * u, w, 2.6 * u);
  },
});

/* 2. Noir — black and gold, full-bleed photo under a dark veil, thin gold frame, outline cards. */
export const d6Noir = deck({
  look: { card: cards.outline(0), badge: 'ring', frame: 'rect', radius: 0, numCol: 'acc' },
  motion: { tr: ['dissolve', 'zoom'], head: 'fade', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u;
    const p = c.photoBg(0, 0, c.W, c.H, ph(k));
    if (p) rr(c, 0, 0, c.W, c.H, lin(90, withAlpha(t.bg, 0.96), withAlpha(t.bg, 0.86), withAlpha(t.bg, 0.25)), 'Bg veil');
    rr(c, 3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Bg gold frame', 0, { stroke: { c: t.acc, w: Math.max(2, 0.16 * u) } });
    brand(c, t, k, 8 * u, 8 * u, 3.2 * u, t.ink, t.acc, 2);
    L(c, t, s.kick, 8 * u, 33 * u, c.W * 0.5, 2.3 * u, t.accT, { name: 'Kicker' });
    hr(c, 8 * u, 38.5 * u, 10 * u, t.acc, Math.max(2, 0.2 * u));
    const h = H(c, t, s.h, 8 * u, 42 * u, c.W * 0.52, 8 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 8 * u, h.y + h.h + 3 * u, c.W * 0.42, 2.8 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), 8 * u, 88 * u, c.W * 0.6, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    rr(c, 3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Bg gold frame', 0, { stroke: { c: t.acc, w: Math.max(2, 0.16 * u) } });
    const nb = N(c, t, s.n ?? '', 0, 20 * u, c.W, 26 * u, t.accT, { align: 'center', name: 'Section number' });
    hr(c, c.W / 2 - 5 * u, nb.y + nb.h + 4 * u, 10 * u, t.acc, Math.max(2, 0.2 * u));
    const h = H(c, t, s.h, c.W * 0.15, nb.y + nb.h + 8 * u, c.W * 0.7, 6.6 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.25, h.y + h.h + 2.6 * u, c.W * 0.5, 2.7 * u, t.mut, { lines: 2, align: 'center' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    rr(c, 3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Bg gold frame', 0, { stroke: { c: withAlpha(t.acc, 0.6), w: Math.max(2, 0.12 * u) } });
    foot(c, t, k.brand ?? '', i, n, 89.5 * u, 8 * u, c.W - 8 * u, t.mut);
    const y = head(c, t, s, 8 * u, 9 * u, c.W * 0.66, { size: 5.8 });
    return { t, b: { x: 8 * u, y: y + 6 * u, w: c.W - 16 * u, h: 85 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 3 * u, 3 * u, c.W - 6 * u, c.H - 6 * u, { t: 'none' }, 'Bg gold frame', 0, { stroke: { c: t.acc, w: Math.max(2, 0.16 * u) } });
    brand(c, t, k, c.W / 2, 16 * u, 3.4 * u, t.ink, t.acc, 2, 'center');
    const h = H(c, t, s.h, c.W * 0.15, 32 * u, c.W * 0.7, 9 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.22, h.y + h.h + 3 * u, c.W * 0.56, 2.8 * u, t.mut, { lines: 2, align: 'center' });
    L(c, t, [k.web, k.email, k.phone].filter(Boolean).join('   ·   '), 8 * u, 80 * u, c.W - 16 * u, 2.4 * u, t.accT, { align: 'center', name: 'Contact' });
  },
});

/* 3. Editorial — magazine grid: vertical column rule, folio numbers, arch photo window on the cover, oversized serif. */
export const d6Editorial = deck({
  look: { card: cards.line(), badge: 'plain', frame: 'arch', radius: 0, flat: true },
  motion: { tr: 'slide', head: 'rise', photo: 'pan-right' },
  cover(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, 12 * u, t.acc3, 'Bg masthead band');
    const tb = on(t, t.acc3);
    L(c, tb, k.brand, 7 * u, 4.6 * u, c.W * 0.4, 2.4 * u, tb.ink, { name: 'Masthead' });
    L(c, tb, k.date, c.W * 0.5, 4.6 * u, c.W * 0.5 - 7 * u, 2.4 * u, tb.mut, { align: 'right', name: 'Date' });
    frame(c, c.W - 7 * u - 52 * u, 19 * u, 52 * u, 74 * u, 'arch', ph(k), { name: 'Cover photo' });
    L(c, t, s.kick, 7 * u, 22 * u, c.W * 0.5, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 27 * u, c.W - 7 * u - 64 * u, 9.6 * u, t.ink, { lines: 3, name: 'Title' });
    vr(c, 7 * u + 0.15 * u, h.y + h.h + 4 * u, 14 * u, t.acc, Math.max(3, 0.3 * u));
    if (s.s) B(c, t, s.s, 10 * u, h.y + h.h + 4 * u, c.W * 0.4, 2.9 * u, t.ink, { lines: 3, name: 'Subtitle' });
    L(c, t, s.note, 7 * u, 89 * u, c.W * 0.4, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    frame(c, 0, 0, c.W * 0.45, c.H, 'rect', ph(k), { name: 'Photo frame' });
    const x = c.W * 0.45 + 8 * u, w = c.W - x - 7 * u;
    N(c, t, s.n ?? '', x, 16 * u, w, 22 * u, t.accT, { name: 'Section number' });
    const h = H(c, t, s.h, x, 44 * u, w, 7.4 * u, t.ink, { lines: 3, name: 'Heading' });
    if (s.s) B(c, t, s.s, x, h.y + h.h + 3 * u, w * 0.9, 2.8 * u, t.mut, { lines: 3 });
    L(c, t, k.brand, x, 89 * u, w, 2.22 * u, t.mut, { name: 'Footer' });
  },
  page(c, t, k, s, i, n) {
    const u = c.u, cx = 40 * u;
    vr(c, cx, 7 * u, 84 * u, t.line, Math.max(2, 0.12 * u));
    L(c, t, s.kick ?? k.brand, 7 * u, 8 * u, cx - 10 * u, 2.3 * u, t.accT, { name: 'Kicker' });
    N(c, t, String(i + 1).padStart(2, '0'), 7 * u, 78 * u, cx - 10 * u, 10 * u, mix(t.ink, t.bg, 0.2), { name: 'Folio' });
    T(c, k.brand ?? '', 7 * u, 89 * u, cx - 10 * u, 2.22 * u, t.mut, { face: t.lf, lines: 2, name: 'Footer' });
    void n;
    const h = H(c, t, s.h, cx + 5 * u, 7 * u, c.W - cx - 12 * u, 6.2 * u, t.ink, { lines: 2, name: 'Heading' });
    const y = h.y + h.h + 6 * u;
    return { t, b: { x: cx + 5 * u, y, w: c.W - cx - 12 * u, h: 90 * u - y } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, 12 * u, t.acc3, 'Bg masthead band');
    const h = H(c, t, s.h, 7 * u, 28 * u, c.W * 0.6, 11 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.45, 2.9 * u, t.mut, { lines: 3 });
    frame(c, c.W - 7 * u - 44 * u, 19 * u, 44 * u, 62 * u, 'arch', ph(k), { name: 'Photo frame' });
    contactRows(c, t, k, 7 * u, 72 * u, c.W * 0.5, 2.6 * u);
  },
});

/* 4. Ribbon — silk ribbons flow across the cover and underline every content slide; soft tinted cards. */
export const d6Ribbon = deck({
  look: { card: cards.tint(1.6), badge: 'circle', frame: 'rounded', radius: 1.6 },
  motion: { tr: 'push', head: 'rise', photo: 'fade', pulse: /^Ribbon a$/ },
  cover(c, t, k, s) {
    const u = c.u;
    c.path(-2 * u, 52 * u, c.W + 4 * u, 44 * u, ribbonD(c.W + 4 * u, 44 * u, 9 * u, 12 * u, 0.4, 1.1), lin(0, t.acc, mix(t.acc, t.acc2, 0.6)), 'Ribbon a');
    c.path(-2 * u, 58 * u, c.W + 4 * u, 40 * u, ribbonD(c.W + 4 * u, 40 * u, 4 * u, 13 * u, 1.6, 1.1), lin(0, t.acc2, mix(t.acc2, t.acc3, 0.5)), 'Ribbon b', { opacity: 0.9 });
    brand(c, t, k, 7 * u, 7 * u, 3.2 * u, t.ink, t.acc, 3);
    L(c, t, k.date, c.W * 0.5, 8 * u, c.W * 0.5 - 7 * u, 2.3 * u, t.mut, { align: 'right', name: 'Date' });
    L(c, t, s.kick, 7 * u, 19 * u, c.W * 0.6, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 24 * u, c.W * 0.7, 8 * u, t.ink, { lines: 2, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 2.4 * u, c.W * 0.5, 2.8 * u, t.mut, { lines: 2, name: 'Subtitle' });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.path(-2 * u, 6 * u, c.W + 4 * u, 50 * u, ribbonD(c.W + 4 * u, 50 * u, 10 * u, 14 * u, 2.2, 0.8), lin(0, t.acc, t.acc2), 'Ribbon a');
    N(c, t, s.n ?? '', 7 * u, 56 * u, 30 * u, 15 * u, t.accT, { name: 'Section number' });
    const h = H(c, t, s.h, 34 * u, 58 * u, c.W - 41 * u, 7 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 34 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.7 * u, t.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    c.path(-2 * u, 90 * u, c.W + 4 * u, 12 * u, ribbonD(c.W + 4 * u, 12 * u, 2.6 * u, 2.5 * u, i * 0.7, 1.4), lin(0, withAlpha(t.acc, 0.85), withAlpha(t.acc2, 0.85)), 'Bg ribbon');
    L(c, t, k.brand, 7 * u, 6 * u, 60 * u, 2.22 * u, t.mut, { name: 'Footer' });
    L(c, t, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, c.W - 27 * u, 6 * u, 20 * u, 2.22 * u, t.mut, { align: 'right', name: 'Page number' });
    const y = head(c, t, s, 7 * u, 12 * u, c.W * 0.7, { size: 6 });
    return { t, b: { x: 7 * u, y: y + 5.5 * u, w: c.W - 14 * u, h: 84 * u - y - 5.5 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    c.path(-2 * u, 60 * u, c.W + 4 * u, 40 * u, ribbonD(c.W + 4 * u, 40 * u, 8 * u, 11 * u, 2.8, 1.2), lin(0, t.acc, t.acc2), 'Ribbon a');
    const h = H(c, t, s.h, 7 * u, 14 * u, c.W * 0.6, 9 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 2.4 * u, c.W * 0.45, 2.8 * u, t.mut, { lines: 2 });
    contactRows(c, t, k, c.W * 0.62, 16 * u, c.W * 0.38 - 7 * u, 2.6 * u);
  },
});

/* 5. Horizon — sunrise rings over layered hills on the cover, airy gradient slides, rounded photos. */
export const d6Horizon = deck({
  look: { card: cards.soft(2.2), badge: 'circle', frame: 'rounded', radius: 2.2 },
  motion: { tr: 'dissolve', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, R = 30 * u;
    c.bg(lin(180, mix(t.bg, t.acc2, 0.18), t.bg));
    c.path(c.W * 0.62 - R, 30 * u, 2 * R, 2 * R, ringsD(R, 7, 1.4 * u), withAlpha(t.acc, 0.55), 'Sun rings');
    c.circle(c.W * 0.62, 30 * u + R, R * 0.42, t.acc, 'Sun');
    c.path(0, 62 * u, c.W, 38 * u, hillsD(c.W, 38 * u, 5 * u, 0.6, 1.1), mix(t.acc3, t.bg, 0.25), 'Hill back');
    c.path(0, 72 * u, c.W, 28 * u, hillsD(c.W, 28 * u, 4 * u, 2.4, 0.8), t.acc3, 'Hill front');
    brand(c, t, k, 7 * u, 7 * u, 3.2 * u, t.ink, t.acc, 0);
    L(c, t, s.kick, 7 * u, 20 * u, c.W * 0.4, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 25 * u, c.W * 0.4, 7.2 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 2.6 * u, c.W * 0.36, 2.7 * u, t.mut, { lines: 2, name: 'Subtitle' });
    const tb = on(t, t.acc3);
    L(c, tb, [s.note, k.date].filter(Boolean).join('  ·  '), 7 * u, 91 * u, c.W * 0.6, 2.22 * u, tb.ink, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u, R = 22 * u;
    c.bg(lin(180, mix(t.bg, t.acc2, 0.22), t.bg));
    c.path(c.W / 2 - R, 12 * u, 2 * R, 2 * R, ringsD(R, 5, 1.2 * u), withAlpha(t.acc, 0.5), 'Sun rings');
    const nn = N(c, on(t, t.acc), s.n ?? '', c.W / 2 - R * 0.5, 0, R, 7 * u, on(t, t.acc).ink, { align: 'center', name: 'Section number' });
    c.circle(c.W / 2, 12 * u + R, R * 0.5, t.acc, 'Sun');
    c.front(nn); vmid(nn, 12 * u + R);
    const h = H(c, t, s.h, c.W * 0.15, 62 * u, c.W * 0.7, 6.8 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.25, h.y + h.h + 2.4 * u, c.W * 0.5, 2.7 * u, t.mut, { lines: 2, align: 'center' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    c.bg(lin(180, t.bg, mix(t.bg, t.acc2, 0.12)));
    c.circle(c.W - 8 * u, 8 * u, 1.6 * u, t.acc, 'Bg sun dot');
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 7 * u, 8 * u, c.W * 0.66, { size: 6 });
    return { t, b: { x: 7 * u, y: y + 6 * u, w: c.W - 14 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, R = 26 * u;
    c.bg(lin(180, mix(t.bg, t.acc2, 0.2), t.bg));
    c.path(c.W / 2 - R, 50 * u, 2 * R, 2 * R, ringsD(R, 6, 1.3 * u), withAlpha(t.acc, 0.5), 'Sun rings');
    c.path(0, 74 * u, c.W, 26 * u, hillsD(c.W, 26 * u, 4 * u, 1.2, 0.9), t.acc3, 'Hill front');
    const h = H(c, t, s.h, c.W * 0.15, 12 * u, c.W * 0.7, 8.6 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    L(c, t, [k.web, k.email].filter(Boolean).join('   ·   '), c.W * 0.1, h.y + h.h + 3 * u, c.W * 0.8, 2.5 * u, t.accT, { align: 'center', name: 'Contact' });
  },
});

/* 6. Halo — a large luminous ring behind every heading, circular photos, glass cards on deep colour. */
export const d6Halo = deck({
  look: { card: cards.glass(), badge: 'circle', frame: 'circle', radius: 1.8 },
  motion: { tr: 'zoom', head: 'pop', photo: 'fade', pulse: /^Halo$/ },
  cover(c, t, k, s) {
    const u = c.u, R = 40 * u, cx = c.W * 0.7, cy = c.H * 0.5;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc], { dim: t.bg, a: 0.5, k: 0.7, seed: 1 });
    ring(c, cx, cy, R + 4 * u, withAlpha(t.acc, 0.5), Math.max(2, 0.2 * u), 'Halo');
    frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', ph(k), { name: 'Cover photo' });
    brand(c, t, k, 7 * u, 7 * u, 3.2 * u, t.ink, t.acc, 3);
    L(c, t, s.kick, 7 * u, 30 * u, c.W * 0.4, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 35 * u, c.W * 0.44, 7.6 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.38, 2.7 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), 7 * u, 89 * u, c.W * 0.4, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u, R = 30 * u;
    mesh(c, 0, 0, c.W, c.H, [t.acc], { dim: t.bg, a: 0.4, k: 0.6, seed: 4 });
    ring(c, c.W / 2, c.H * 0.42, R, withAlpha(t.acc, 0.7), Math.max(3, 0.3 * u), 'Halo');
    N(c, t, s.n ?? '', c.W / 2 - R, c.H * 0.42 - 9 * u, 2 * R, 18 * u, t.accT, { align: 'center', name: 'Section number' });
    H(c, t, s.h, c.W * 0.15, 78 * u, c.W * 0.7, 6.4 * u, t.ink, { lines: 1, align: 'center', name: 'Heading' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, R = 18 * u;
    ring(c, 7 * u + R * 0.6, 8 * u + R * 0.2, R, withAlpha(t.acc, 0.35), Math.max(2, 0.18 * u), 'Bg halo');
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 9 * u, 11 * u, c.W * 0.66, { size: 6 });
    return { t, b: { x: 9 * u, y: y + 6 * u, w: c.W - 18 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, R = 30 * u;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc], { dim: t.bg, a: 0.45, k: 0.7, seed: 0 });
    ring(c, c.W / 2, 40 * u, R, withAlpha(t.acc, 0.6), Math.max(3, 0.25 * u), 'Halo');
    H(c, t, s.h, c.W / 2 - R, 32 * u, 2 * R, 7.6 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    L(c, t, [k.web, k.email, k.phone].filter(Boolean).join('   ·   '), 7 * u, 82 * u, c.W - 14 * u, 2.4 * u, t.accT, { align: 'center', name: 'Contact' });
  },
});

/* 7. Terra — warm earth, arches and pebble blobs, serif headings, arch photos. */
export const d6Terra = deck({
  look: { card: cards.tint(2.4), badge: 'circle', frame: 'arch', radius: 2.4 },
  motion: { tr: 'wipe', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u;
    c.path(c.W * 0.5, 10 * u, 34 * u, 90 * u, archD(34 * u, 90 * u), t.acc3, 'Arch back');
    frame(c, c.W * 0.5 + 22 * u, 20 * u, 40 * u, 80 * u, 'arch', ph(k), { name: 'Cover photo' });
    c.path(c.W - 30 * u, 58 * u, 24 * u, 22 * u, blobD(24 * u, 22 * u, c.r, 7, 0.16), t.acc2, 'Pebble');
    c.circle(c.W * 0.5 + 8 * u, 18 * u, 4 * u, t.acc, 'Sun');
    brand(c, t, k, 7 * u, 7 * u, 3.2 * u, t.ink, t.acc, 0);
    L(c, t, s.kick, 7 * u, 30 * u, c.W * 0.4, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 35 * u, c.W * 0.42, 7.6 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.38, 2.7 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), 7 * u, 89 * u, c.W * 0.42, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.acc3);
    const tt = on(t, t.acc3);
    c.path(c.W - 70 * u, 14 * u, 56 * u, 86 * u, archD(56 * u, 86 * u), t.acc, 'Arch');
    const ta = on(t, t.acc);
    N(c, ta, s.n ?? '', c.W - 70 * u, 46 * u, 56 * u, 20 * u, ta.ink, { align: 'center', name: 'Section number' });
    const h = H(c, tt, s.h, 7 * u, 36 * u, c.W * 0.5, 7.4 * u, tt.ink, { lines: 3, name: 'Heading' });
    if (s.s) B(c, tt, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.42, 2.7 * u, tt.mut, { lines: 3 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    c.path(c.W - 16 * u, -8 * u, 20 * u, 20 * u, blobD(20 * u, 20 * u, c.r, 7, 0.14), t.acc3, 'Bg pebble');
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 7 * u, 9 * u, c.W * 0.66, { size: 6.2 });
    return { t, b: { x: 7 * u, y: y + 6 * u, w: c.W - 14 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    frame(c, 7 * u, 14 * u, 50 * u, 86 * u, 'arch', ph(k), { name: 'Photo frame' });
    c.path(46 * u, 66 * u, 22 * u, 20 * u, blobD(22 * u, 20 * u, c.r, 7, 0.16), t.acc2, 'Pebble');
    const x = 76 * u, w = c.W - x - 7 * u;
    const h = H(c, t, s.h, x, 26 * u, w, 9 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, x, h.y + h.h + 3 * u, w * 0.85, 2.8 * u, t.mut, { lines: 3 });
    contactRows(c, t, k, x, 66 * u, w, 2.6 * u);
  },
});

/* 8. Mosaic — photo-led: three-photo mosaic cover, photo strip on section slides, crisp side-accent cards. */
export const d6Mosaic = deck({
  look: { card: cards.side(), badge: 'square', frame: 'rect', radius: 0.6 },
  motion: { tr: 'push', head: 'rise', photo: 'pan-right' },
  cover(c, t, k, s) {
    const u = c.u, g = 1.2 * u, x0 = c.W * 0.46;
    frame(c, x0, 0, c.W - x0, c.H * 0.62 - g / 2, 'rect', ph(k), { name: 'Cover photo' });
    frame(c, x0, c.H * 0.62 + g / 2, (c.W - x0) * 0.5 - g / 2, c.H * 0.38 - g / 2, 'rect', ph(k), { name: 'Photo frame' });
    rr(c, x0 + (c.W - x0) * 0.5 + g / 2, c.H * 0.62 + g / 2, (c.W - x0) * 0.5 - g / 2, c.H * 0.38 - g / 2, t.acc, 'Colour tile');
    const ta = on(t, t.acc);
    L(c, ta, k.date, x0 + (c.W - x0) * 0.5 + 4 * u, c.H * 0.62 + 5 * u, (c.W - x0) * 0.5 - 8 * u, 2.3 * u, ta.ink, { name: 'Date' });
    brand(c, t, k, 7 * u, 7 * u, 3.2 * u, t.ink, t.acc, 1);
    L(c, t, s.kick, 7 * u, 30 * u, x0 - 14 * u, 2.3 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 35 * u, x0 - 14 * u, 7.8 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, x0 - 18 * u, 2.7 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, s.note, 7 * u, 89 * u, x0 - 14 * u, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    frame(c, 0, 0, c.W, c.H * 0.55, 'rect', ph(k), { name: 'Photo frame' });
    rr(c, 7 * u, c.H * 0.55 - 8 * u, 18 * u, 16 * u, t.acc, 'Number tile');
    const ta = on(t, t.acc);
    vmid(N(c, ta, s.n ?? '', 7 * u, 0, 18 * u, 8 * u, ta.ink, { align: 'center', name: 'Section number' }), c.H * 0.55);
    const h = H(c, t, s.h, 30 * u, 62 * u, c.W * 0.6, 7 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 30 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.7 * u, t.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    rr(c, 0, 0, 1.4 * u, c.H, t.acc, 'Bg edge');
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 7 * u, 8 * u, c.W * 0.66, { size: 6 });
    return { t, b: { x: 7 * u, y: y + 6 * u, w: c.W - 14 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, g = 1.2 * u;
    [0, 1, 2].forEach((i) => frame(c, i * (c.W / 3 + g / 3), 0, c.W / 3 - g * 0.66, c.H * 0.46, 'rect', ph(k), { name: 'Photo frame' }));
    const h = H(c, t, s.h, 7 * u, 54 * u, c.W * 0.5, 8.4 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 2.4 * u, c.W * 0.45, 2.7 * u, t.mut, { lines: 2 });
    contactRows(c, t, k, c.W * 0.6, 56 * u, c.W * 0.4 - 7 * u, 2.6 * u);
  },
});
void T; void radial; void r2; void HR; void th;
