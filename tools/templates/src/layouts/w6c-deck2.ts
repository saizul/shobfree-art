/**
 * W6-C deck systems II — professional: Ledger, Sidebar, Column, Blueprint, Swiss, Bento; modern: Aurora, Brutal,
 * Retro, Pulse. Each system = its own cover, section, end slides and content chrome around the shared renderers.
 */
import { deck, cards, head, brand, foot, contactRows, ph, on, T, vmid, H, B, L, N, rr, ring, frame, mix, withAlpha, hr, vr, r2, initials } from './w6c-deckkit.ts';
import { mesh, raysD, dotsD, lin, ringsD } from './w6c-kit.ts';
import { twinkle } from './w5a-kit.ts';

/* 9. Ledger — corporate colour band carrying every heading, photo cover with a solid title panel, soft cards. */
export const d6Ledger = deck({
  look: { card: cards.soft(1.2), badge: 'square', frame: 'rect', radius: 1.2 },
  motion: { tr: 'push', head: 'fade', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, pw = c.W * 0.58;
    frame(c, pw - 6 * u, 0, c.W - pw + 6 * u, c.H, 'rect', ph(k), { name: 'Cover photo' });
    rr(c, 0, 0, pw, c.H, t.acc, 'Title panel');
    const ta = on(t, t.acc);
    brand(c, ta, k, 7 * u, 7 * u, 3.2 * u, ta.ink, ta.ink, 1);
    L(c, ta, s.kick, 7 * u, 32 * u, pw - 14 * u, 2.4 * u, ta.ink, { name: 'Kicker' });
    const h = H(c, ta, s.h, 7 * u, 37 * u, pw - 14 * u, 7.4 * u, ta.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, ta, s.s, 7 * u, h.y + h.h + 3 * u, pw - 20 * u, 2.8 * u, ta.mut, { lines: 3, name: 'Subtitle' });
    hr(c, 7 * u, 86 * u, pw - 14 * u, withAlpha(ta.ink, 0.4), Math.max(2, 0.12 * u));
    L(c, ta, [s.note, k.date].filter(Boolean).join('  ·  '), 7 * u, 88.5 * u, pw - 14 * u, 2.22 * u, ta.ink, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.acc);
    const ta = on(t, t.acc);
    N(c, ta, s.n ?? '', c.W * 0.5, 14 * u, c.W * 0.5 - 7 * u, 46 * u, withAlpha(ta.ink, 0.92), { align: 'right', name: 'Section number' });
    const h = H(c, ta, s.h, 7 * u, 64 * u, c.W * 0.6, 7.4 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, 7 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.8 * u, ta.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    rr(c, 0, 0, c.W, 24 * u, t.acc, 'Heading band');
    const ta = on(t, t.acc);
    if (s.kick) L(c, ta, s.kick, 7 * u, 6 * u, c.W * 0.5, 2.3 * u, ta.ink, { name: 'Kicker' });
    vmid(H(c, ta, s.h, 7 * u, 0, c.W * 0.72, 5.6 * u, ta.ink, { lines: 1, name: 'Heading' }), s.kick ? 15 * u : 12 * u);
    L(c, ta, k.brand, c.W * 0.6, 6 * u, c.W * 0.4 - 7 * u, 2.22 * u, ta.ink, { align: 'right', name: 'Footer' });
    foot(c, t, '', i, n, 92 * u, 7 * u, c.W - 7 * u);
    return { t, b: { x: 7 * u, y: 32 * u, w: c.W - 14 * u, h: 55 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, 50 * u, t.acc, 'Title panel');
    const ta = on(t, t.acc);
    const h = H(c, ta, s.h, 7 * u, 18 * u, c.W * 0.6, 9 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, 7 * u, h.y + h.h + 2 * u, c.W * 0.55, 2.8 * u, ta.mut, { lines: 2 });
    contactRows(c, t, k, 7 * u, 60 * u, c.W * 0.5, 2.8 * u);
    brand(c, t, k, c.W - 7 * u, 62 * u, 4.6 * u, t.ink, t.acc, 1, 'right');
  },
});

/* 10. Sidebar — dark side rail with brand, slide progress and section index; content on a clean field. */
export const d6Sidebar = deck({
  look: { card: cards.side(), badge: 'square', frame: 'rect', radius: 0.8 },
  motion: { tr: 'slide', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, sw = c.W * 0.42;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side panel');
    const ts = on(t, t.acc3);
    frame(c, sw, 0, c.W - sw, c.H, 'rect', ph(k), { name: 'Cover photo' });
    brand(c, ts, k, 7 * u, 7 * u, 3.2 * u, ts.ink, t.acc, 1);
    L(c, ts, s.kick, 7 * u, 32 * u, sw - 14 * u, 2.4 * u, ts.accT, { name: 'Kicker' });
    const h = H(c, ts, s.h, 7 * u, 37 * u, sw - 14 * u, 6.8 * u, ts.ink, { lines: 4, name: 'Title' });
    if (s.s) B(c, ts, s.s, 7 * u, h.y + h.h + 3 * u, sw - 14 * u, 2.7 * u, ts.mut, { lines: 3, name: 'Subtitle' });
    L(c, ts, [s.note, k.date].filter(Boolean).join('  ·  '), 7 * u, 89 * u, sw - 14 * u, 2.22 * u, ts.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u, sw = c.W * 0.42;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side panel');
    const ts = on(t, t.acc3);
    N(c, ts, s.n ?? '', 7 * u, 30 * u, sw - 14 * u, 30 * u, ts.accT, { name: 'Section number' });
    const h = H(c, t, s.h, sw + 8 * u, 38 * u, c.W - sw - 15 * u, 7.4 * u, t.ink, { lines: 3, name: 'Heading' });
    if (s.s) B(c, t, s.s, sw + 8 * u, h.y + h.h + 3 * u, c.W - sw - 20 * u, 2.8 * u, t.mut, { lines: 3 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, sw = 16 * u;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side rail');
    const ts = on(t, t.acc3);
    T(c, initials(k.brand ?? ''), 0, 7 * u, sw, 3.4 * u, ts.ink, { face: t.nf, lines: 1, align: 'center', name: 'Brand initials' });
    const pd = Array.from({ length: n }, (_, j) => j).filter((j) => j !== i).map((j) => `M0 ${r2(j * 4.4 * u)}h${r2(0.8 * u)}v${r2(3.2 * u)}h${r2(-0.8 * u)}Z`).join('');
    c.path(sw / 2 - 0.4 * u, 22 * u, 0.8 * u, (n - 1) * 4.4 * u + 3.2 * u, pd, withAlpha(ts.ink, 0.25), 'Bg progress');
    c.rect(sw / 2 - 0.4 * u, 22 * u + i * 4.4 * u, 0.8 * u, 3.2 * u, t.acc, 'Progress current');
    N(c, ts, String(i + 1).padStart(2, '0'), 0, 86 * u, sw, 3.4 * u, ts.ink, { align: 'center', name: 'Page number' });
    const x = sw + 7 * u, w = c.W - x - 7 * u;
    const y = head(c, t, s, x, 8 * u, w * 0.8, { size: 6 });
    L(c, t, k.brand, x, 91.5 * u, w, 2.22 * u, t.mut, { name: 'Footer' });
    return { t, b: { x, y: y + 6 * u, w, h: 87 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, sw = c.W * 0.42;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side panel');
    const ts = on(t, t.acc3);
    const h = H(c, ts, s.h, 7 * u, 30 * u, sw - 14 * u, 8.4 * u, ts.ink, { lines: 3, name: 'Heading' });
    if (s.s) B(c, ts, s.s, 7 * u, h.y + h.h + 3 * u, sw - 14 * u, 2.7 * u, ts.mut, { lines: 3 });
    frame(c, sw + 7 * u, 12 * u, c.W - sw - 14 * u, 46 * u, 'rect', ph(k), { radius: 0.8 * u, name: 'Photo frame' });
    contactRows(c, t, k, sw + 7 * u, 66 * u, c.W - sw - 14 * u, 2.7 * u);
  },
});

/* 11. Column — heading lives in a tinted left column; content sits right. Monogram cover. */
export const d6Column = deck({
  look: { card: cards.outline(1.4), badge: 'circle', frame: 'rounded', radius: 1.4 },
  motion: { tr: 'wipe', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, cw = c.W * 0.36;
    rr(c, 0, 0, cw, c.H, t.acc, 'Colour column');
    const ta = on(t, t.acc);
    N(c, ta, initials(k.brand ?? ''), 0, 26 * u, cw, 34 * u, withAlpha(ta.ink, 0.95), { align: 'center', name: 'Monogram' });
    L(c, ta, k.brand, 0, 70 * u, cw, 2.6 * u, ta.ink, { align: 'center', name: 'Brand' });
    L(c, t, s.kick, cw + 8 * u, 26 * u, c.W - cw - 15 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, cw + 8 * u, 31 * u, c.W - cw - 15 * u, 7.8 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, cw + 8 * u, h.y + h.h + 3 * u, c.W - cw - 30 * u, 2.8 * u, t.mut, { lines: 3, name: 'Subtitle' });
    hr(c, cw + 8 * u, 86 * u, c.W - cw - 15 * u, t.line, Math.max(2, 0.12 * u));
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), cw + 8 * u, 88.5 * u, c.W - cw - 15 * u, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.soft);
    const ts = on(t, t.soft);
    rr(c, 7 * u, 30 * u, 1 * u, 40 * u, t.acc, 'Accent bar');
    N(c, ts, s.n ?? '', 12 * u, 28 * u, 40 * u, 14 * u, ts.accT, { name: 'Section number' });
    const h = H(c, ts, s.h, 12 * u, 46 * u, c.W * 0.7, 7.6 * u, ts.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ts, s.s, 12 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.8 * u, ts.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, cw = c.W * 0.3;
    rr(c, 0, 0, cw, c.H, t.soft, 'Heading column');
    const ts = on(t, t.soft);
    let y = 10 * u;
    if (s.kick) { const kk = L(c, ts, s.kick, 6 * u, y, cw - 12 * u, 2.3 * u, ts.accT, { name: 'Kicker' }); y = kk.y + kk.h + 2 * u; }
    H(c, ts, s.h, 6 * u, y, cw - 11 * u, 5.4 * u, ts.ink, { lines: 4, name: 'Heading' });
    L(c, ts, k.brand, 6 * u, 91 * u, cw - 12 * u, 2.22 * u, ts.mut, { name: 'Footer' });
    L(c, t, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, c.W - 27 * u, 91 * u, 20 * u, 2.22 * u, t.mut, { align: 'right', name: 'Page number' });
    return { t, b: { x: cw + 6 * u, y: 12 * u, w: c.W - cw - 13 * u, h: 72 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, cw = c.W * 0.36;
    rr(c, 0, 0, cw, c.H, t.acc, 'Colour column');
    const ta = on(t, t.acc);
    N(c, ta, initials(k.brand ?? ''), 0, 34 * u, cw, 28 * u, withAlpha(ta.ink, 0.95), { align: 'center', name: 'Monogram' });
    const h = H(c, t, s.h, cw + 8 * u, 26 * u, c.W - cw - 15 * u, 8.6 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, cw + 8 * u, h.y + h.h + 3 * u, c.W - cw - 30 * u, 2.8 * u, t.mut, { lines: 3 });
    contactRows(c, t, k, cw + 8 * u, 64 * u, c.W - cw - 15 * u, 2.7 * u);
  },
});

/* 12. Blueprint — technical grid paper, corner ticks, mono labels, radar rings on the cover. */
export const d6Blueprint = deck({
  look: { card: cards.outline(0), badge: 'ring', frame: 'rect', radius: 0, numCol: 'acc' },
  motion: { tr: 'wipe', head: 'fade', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, R = 34 * u;
    rr(c, 0, 0, c.W, c.H, { t: 'pattern', id: 'grid', c1: mix(t.ink, t.bg, 0.9), c2: t.bg, scale: 2 }, 'Bg grid');
    c.path(c.W * 0.72 - R, c.H / 2 - R, 2 * R, 2 * R, ringsD(R, 6, 0.2 * u), withAlpha(t.acc, 0.6), 'Radar rings');
    c.rect(c.W * 0.72 - 0.1 * u, c.H / 2 - R, 0.2 * u, 2 * R, withAlpha(t.acc, 0.5), 'Radar axis');
    c.rect(c.W * 0.72 - R, c.H / 2 - 0.1 * u, 2 * R, 0.2 * u, withAlpha(t.acc, 0.5), 'Radar axis');
    c.circle(c.W * 0.72 + R * 0.42, c.H / 2 - R * 0.3, 1.4 * u, t.acc, 'Radar dot');
    c.circle(c.W * 0.72 - R * 0.55, c.H / 2 + R * 0.25, 1 * u, t.acc2, 'Radar dot');
    brand(c, t, k, 7 * u, 7 * u, 3 * u, t.ink, t.acc, 2);
    L(c, t, `// ${s.kick ?? ''}`, 7 * u, 34 * u, c.W * 0.5, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 39 * u, c.W * 0.5, 7 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.42, 2.7 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  /  '), 7 * u, 89 * u, c.W * 0.5, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, c.H, { t: 'pattern', id: 'grid', c1: mix(t.ink, t.bg, 0.9), c2: t.bg, scale: 2 }, 'Bg grid');
    L(c, t, `// section ${s.n ?? ''}`, 7 * u, 36 * u, c.W * 0.5, 2.6 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 41 * u, c.W * 0.7, 8 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 2.4 * u, c.W * 0.5, 2.8 * u, t.mut, { lines: 2 });
    N(c, t, s.n ?? '', c.W * 0.6, 50 * u, c.W * 0.4 - 7 * u, 40 * u, withAlpha(t.acc, 0.95), { align: 'right', name: 'Section number' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, m = 4 * u, l = 3 * u, sw = Math.max(2, 0.2 * u);
    rr(c, 0, 0, c.W, c.H, { t: 'pattern', id: 'grid', c1: mix(t.ink, t.bg, 0.93), c2: t.bg, scale: 2 }, 'Bg grid');
    const d = ([[m, m, 1, 1], [c.W - m, m, -1, 1], [m, c.H - m, 1, -1], [c.W - m, c.H - m, -1, -1]] as const).map(([x, y, dx, dy]) => `M${r2(x)} ${r2(y + dy * l)}V${r2(y)}H${r2(x + dx * l)}`).join('');
    c.path(0, 0, c.W, c.H, d, { t: 'none' }, 'Bg corner ticks', { stroke: { c: t.accT, w: sw } });
    foot(c, t, `${k.brand ?? ''} // ${s.kick ?? ''}`, i, n, 91 * u, 8 * u, c.W - 8 * u);
    const h = H(c, t, s.h, 8 * u, 9 * u, c.W * 0.7, 6 * u, t.ink, { lines: 2, name: 'Heading' });
    const y = h.y + h.h + 6 * u;
    return { t, b: { x: 8 * u, y, w: c.W - 16 * u, h: 86 * u - y } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, c.H, { t: 'pattern', id: 'grid', c1: mix(t.ink, t.bg, 0.9), c2: t.bg, scale: 2 }, 'Bg grid');
    L(c, t, '// end', 7 * u, 26 * u, 40 * u, 2.4 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, s.h, 7 * u, 31 * u, c.W * 0.6, 8.6 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 7 * u, h.y + h.h + 3 * u, c.W * 0.5, 2.8 * u, t.mut, { lines: 2 });
    contactRows(c, t, k, 7 * u, 68 * u, c.W * 0.5, 2.7 * u);
  },
});

/* 13. Swiss — strict grid, giant accent numerals, thick rule, flush-left grotesk. */
export const d6Swiss = deck({
  look: { card: cards.line(), badge: 'plain', frame: 'rect', radius: 0, flat: true, numCol: 'acc' },
  motion: { tr: 'slide', head: 'wipe', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u;
    N(c, t, (k.date ?? '').replace(/\D/g, '').slice(-4) || '27', 6 * u, 2 * u, c.W - 12 * u, 40 * u, t.accT, { name: 'Big year' });
    rr(c, 6 * u, 44 * u, c.W - 12 * u, 1.2 * u, t.ink, 'Thick rule');
    const h = H(c, t, s.h, 6 * u, 47 * u, c.W * 0.62, 7 * u, t.ink, { lines: 3, name: 'Title' });
    const kk = T(c, s.kick, c.W * 0.7, 48 * u, c.W * 0.3 - 6 * u, 2.4 * u, t.accT, { face: t.lf, lines: 2, name: 'Kicker' });
    if (s.s) B(c, t, s.s, c.W * 0.7, kk.y + kk.h + 2 * u, c.W * 0.3 - 6 * u, 2.7 * u, t.mut, { lines: 4, name: 'Subtitle' });
    void h;
    brand(c, t, k, 6 * u, 88 * u, 3 * u, t.ink, t.acc2, 1);
    L(c, t, s.note, c.W * 0.7, 89 * u, c.W * 0.3 - 6 * u, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.acc);
    const ta = on(t, t.acc);
    N(c, ta, s.n ?? '', 6 * u, 2 * u, c.W * 0.6, 56 * u, ta.ink, { name: 'Section number' });
    rr(c, 6 * u, 62 * u, c.W - 12 * u, 1.2 * u, ta.ink, 'Thick rule');
    H(c, ta, s.h, 6 * u, 66 * u, c.W * 0.6, 7 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, c.W * 0.7, 67 * u, c.W * 0.3 - 6 * u, 2.7 * u, ta.ink, { lines: 4 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, lc = 34 * u;
    N(c, t, String(i + 1).padStart(2, '0'), 6 * u, 6 * u, lc - 8 * u, 14 * u, t.accT, { name: 'Slide number' });
    if (s.kick) T(c, s.kick, 6 * u, 24 * u, lc - 10 * u, 2.3 * u, t.mut, { face: t.lf, lines: 2, name: 'Kicker' });
    T(c, k.brand ?? '', 6 * u, 88 * u, lc - 8 * u, 2.22 * u, t.mut, { face: t.lf, lines: 2, name: 'Footer' });
    void n;
    rr(c, lc, 7 * u, c.W - lc - 6 * u, 0.6 * u, t.ink, 'Rule');
    const h = H(c, t, s.h, lc, 10 * u, c.W - lc - 6 * u, 6 * u, t.ink, { lines: 2, name: 'Heading' });
    const y = h.y + h.h + 7 * u;
    return { t, b: { x: lc, y, w: c.W - lc - 6 * u, h: 88 * u - y } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 6 * u, 20 * u, c.W - 12 * u, 1.2 * u, t.ink, 'Thick rule');
    const h = H(c, t, s.h, 6 * u, 25 * u, c.W * 0.62, 10 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.7, 26 * u, c.W * 0.3 - 6 * u, 2.7 * u, t.mut, { lines: 4 });
    contactRows(c, t, k, 6 * u, Math.max(66 * u, h.y + h.h + 6 * u), c.W * 0.5, 2.7 * u);
    c.circle(c.W - 20 * u, 76 * u, 12 * u, t.acc2, 'Dot');
  },
});

/* 14. Bento — rounded tile grid: bento cover, every slide sits on a large rounded panel. */
export const d6Bento = deck({
  look: { card: cards.tint(2.4), badge: 'square', frame: 'rounded', radius: 2.4 },
  motion: { tr: 'zoom', head: 'rise', photo: 'fade' },
  cover(c, t, k, s) {
    const u = c.u, g = 1.6 * u, m = 3 * u, R = 2.6 * u;
    const W = c.W - 2 * m, Hh = c.H - 2 * m;
    rr(c, m, m, W * 0.58 - g / 2, Hh, t.surf, 'Title tile', R);
    const ts = on(t, t.surf);
    brand(c, ts, k, m + 5 * u, m + 5 * u, 3 * u, ts.ink, t.acc, 1);
    L(c, ts, s.kick, m + 5 * u, 34 * u, W * 0.5, 2.4 * u, ts.accT, { name: 'Kicker' });
    const h = H(c, ts, s.h, m + 5 * u, 39 * u, W * 0.58 - 12 * u, 7.2 * u, ts.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, ts, s.s, m + 5 * u, h.y + h.h + 3 * u, W * 0.48, 2.7 * u, ts.mut, { lines: 3, name: 'Subtitle' });
    const x2 = m + W * 0.58 + g / 2, w2 = W * 0.42 - g / 2;
    frame(c, x2, m, w2, Hh * 0.62 - g / 2, 'rect', ph(k), { radius: R, name: 'Cover photo' });
    rr(c, x2, m + Hh * 0.62 + g / 2, w2 * 0.5 - g / 2, Hh * 0.38 - g / 2, t.acc, 'Colour tile', R);
    const ta = on(t, t.acc);
    L(c, ta, k.date, x2 + 3 * u, m + Hh * 0.62 + 4 * u, w2 * 0.5 - 7 * u, 2.3 * u, ta.ink, { name: 'Date' });
    rr(c, x2 + w2 * 0.5 + g / 2, m + Hh * 0.62 + g / 2, w2 * 0.5 - g / 2, Hh * 0.38 - g / 2, t.acc2, 'Colour tile', R);
    c.path(x2 + w2 * 0.5 + g / 2 + 3 * u, m + Hh * 0.62 + 4 * u, w2 * 0.5 - 7 * u, Hh * 0.38 - 8 * u, dotsD(w2 * 0.5 - 7 * u, Hh * 0.38 - 8 * u, 2.4 * u, 0.4 * u), withAlpha(on(t, t.acc2).ink, 0.5), 'Dot grid');
  },
  section(c, t, k, s) {
    const u = c.u, m = 3 * u, R = 2.6 * u;
    rr(c, m, m, c.W - 2 * m, c.H - 2 * m, t.acc, 'Section tile', R);
    const ta = on(t, t.acc);
    N(c, ta, s.n ?? '', 9 * u, 12 * u, 50 * u, 24 * u, ta.ink, { name: 'Section number' });
    const h = H(c, ta, s.h, 9 * u, 56 * u, c.W * 0.6, 7.6 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, 9 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.8 * u, ta.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u, m = 3 * u, R = 2.6 * u;
    rr(c, m, m, c.W - 2 * m, c.H - 2 * m, t.surf, 'Bg panel', R);
    const ts = on(t, t.surf);
    foot(c, ts, k.brand ?? '', i, n, 89 * u, 8 * u, c.W - 8 * u);
    const y = head(c, ts, s, 8 * u, 9 * u, c.W * 0.66, { size: 5.8 });
    return { t: ts, b: { x: 8 * u, y: y + 5.5 * u, w: c.W - 16 * u, h: 84 * u - y - 5.5 * u } };
  },
  end(c, t, k, s) {
    const u = c.u, g = 1.6 * u, m = 3 * u, R = 2.6 * u, W = c.W - 2 * m, Hh = c.H - 2 * m;
    rr(c, m, m, W * 0.6 - g / 2, Hh, t.acc, 'Title tile', R);
    const ta = on(t, t.acc);
    const h = H(c, ta, s.h, 9 * u, 30 * u, W * 0.5, 8.6 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, 9 * u, h.y + h.h + 3 * u, W * 0.45, 2.8 * u, ta.mut, { lines: 3 });
    rr(c, m + W * 0.6 + g / 2, m, W * 0.4 - g / 2, Hh, t.surf, 'Contact tile', R);
    contactRows(c, on(t, t.surf), k, m + W * 0.6 + 5 * u, 36 * u, W * 0.4 - 10 * u, 2.6 * u);
  },
});

/* 15. Aurora — dark gradient-mesh field on every slide, glass cards, centred cover. */
export const d6Aurora = deck({
  look: { card: cards.glass(), badge: 'circle', frame: 'rounded', radius: 2 },
  motion: { tr: ['dissolve', 'zoom'], head: 'rise', photo: 'fade', pulse: /^Glow orb$/ },
  cover(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc2, t.acc3], { dim: t.bg, dimK: 0.6, a: 0.75, k: 0.75 });
    c.circle(c.W / 2, 30 * u, 6 * u, lin(135, t.acc2, t.acc), 'Glow orb');
    brand(c, t, k, c.W / 2, 8 * u, 3 * u, t.ink, t.acc2, 3, 'center');
    L(c, t, s.kick, c.W * 0.15, 42 * u, c.W * 0.7, 2.4 * u, t.ink, { align: 'center', name: 'Kicker' });
    const h = H(c, t, s.h, c.W * 0.12, 47 * u, c.W * 0.76, 7.4 * u, t.ink, { lines: 3, align: 'center', name: 'Title' });
    if (s.s) B(c, t, s.s, c.W * 0.22, h.y + h.h + 3 * u, c.W * 0.56, 2.7 * u, t.ink, { lines: 2, align: 'center', name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), c.W * 0.15, 90 * u, c.W * 0.7, 2.22 * u, t.mut, { align: 'center', name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc], { dim: t.bg, dimK: 0.6, a: 0.7, k: 0.8, seed: 2 });
    N(c, t, s.n ?? '', 0, 22 * u, c.W, 26 * u, t.ink, { align: 'center', name: 'Section number' });
    const h = H(c, t, s.h, c.W * 0.15, 54 * u, c.W * 0.7, 7 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.25, h.y + h.h + 2 * u, c.W * 0.5, 2.7 * u, t.mut, { lines: 2, align: 'center' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc3], { dim: t.bg, dimK: 0.6, a: 0.25, k: 0.6, seed: i });
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 7 * u, c.W - 7 * u);
    const y = head(c, t, s, 7 * u, 8 * u, c.W * 0.7, { size: 6 });
    return { t, b: { x: 7 * u, y: y + 6 * u, w: c.W - 14 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc, t.acc3], { dim: t.bg, dimK: 0.6, a: 0.75, k: 0.75, seed: 1 });
    const h = H(c, t, s.h, c.W * 0.12, 32 * u, c.W * 0.76, 9 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
    if (s.s) B(c, t, s.s, c.W * 0.22, h.y + h.h + 3 * u, c.W * 0.56, 2.8 * u, t.mut, { lines: 2, align: 'center' });
    L(c, t, [k.web, k.email, k.phone].filter(Boolean).join('   ·   '), 7 * u, 82 * u, c.W - 14 * u, 2.4 * u, t.ink, { align: 'center', name: 'Contact' });
  },
});

/* 16. Brutal — neo-brutalist: thick outlines, hard shadows, marquee band, sticker. */
export const d6Brutal = deck({
  look: { card: cards.brutal(), badge: 'square', frame: 'rect', radius: 0, numCol: 'ink' },
  motion: { tr: ['push', 'slide'], head: 'stomp', photo: 'pop' },
  cover(c, t, k, s) {
    const u = c.u, sw = 0.4 * u;
    rr(c, 0, 0, c.W, 11 * u, t.ink, 'Marquee band');
    const tb = on(t, t.ink);
    L(c, tb, Array(4).fill((k.brand ?? '').toUpperCase()).join('  ✦  '), 2 * u, 4.2 * u, c.W - 4 * u, 2.5 * u, tb.ink, { name: 'Marquee' });
    frame(c, c.W * 0.58, 19 * u, c.W * 0.36, 66 * u, 'rect', ph(k), { stroke: { c: t.ink, w: sw }, name: 'Cover photo' });
    c.rect(c.W * 0.58 + 1.2 * u, 19 * u + 1.2 * u, c.W * 0.36, 66 * u, t.ink, 'Hard shadow');
    c.front(c.page.objects.find((o) => o.name === 'Cover photo')!);
    L(c, t, s.kick, 6 * u, 20 * u, c.W * 0.5, 2.4 * u, t.ink, { name: 'Kicker' });
    const h = H(c, t, s.h, 6 * u, 25 * u, c.W * 0.5, 7.6 * u, t.ink, { lines: 4, name: 'Title' });
    if (s.s) B(c, t, s.s, 6 * u, h.y + h.h + 3 * u, c.W * 0.44, 2.7 * u, t.mut, { lines: 3, name: 'Subtitle' });
    c.circle(c.W * 0.58, 80 * u, 9 * u, t.acc2, 'Sticker', { stroke: { c: t.ink, w: sw } });
    const st = on(t, t.acc2);
    vmid(T(c, 'NEW', c.W * 0.58 - 8 * u, 0, 16 * u, 3.4 * u, st.ink, { face: t.nf, lines: 1, align: 'center', name: 'Sticker text' }), 80 * u);
    L(c, t, [s.note, k.date].filter(Boolean).join('  /  '), 6 * u, 90 * u, c.W * 0.45, 2.22 * u, t.ink, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.acc2);
    const ta = on(t, t.acc2);
    rr(c, 6 * u, 14 * u, 30 * u, 30 * u, t.bg, 'Number box', 0, { stroke: { c: t.ink, w: 0.4 * u }, shadow: { c: t.ink, x: 1.2 * u, y: 1.2 * u, blur: 0 } });
    vmid(N(c, t, s.n ?? '', 6 * u, 0, 30 * u, 16 * u, t.ink, { align: 'center', name: 'Section number' }), 29 * u);
    const h = H(c, ta, s.h, 6 * u, 54 * u, c.W * 0.8, 9 * u, ta.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, ta, s.s, 6 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.8 * u, ta.ink, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    rr(c, 0, c.H - 7 * u, c.W, 7 * u, t.ink, 'Bottom band');
    const tb = on(t, t.ink);
    vmid(L(c, tb, k.brand, 6 * u, 0, c.W * 0.5, 2.22 * u, tb.ink, { name: 'Footer' }), c.H - 3.5 * u);
    vmid(L(c, tb, `${String(i + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}`, c.W - 26 * u, 0, 20 * u, 2.22 * u, tb.ink, { align: 'right', name: 'Page number' }), c.H - 3.5 * u);
    const y = head(c, t, s, 6 * u, 7 * u, c.W * 0.72, { size: 6.4, kickCol: t.ink });
    return { t, b: { x: 6 * u, y: y + 6 * u, w: c.W - 13 * u, h: 84 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    rr(c, 0, 0, c.W, 11 * u, t.ink, 'Marquee band');
    const tb = on(t, t.ink);
    L(c, tb, Array(5).fill('THANK YOU').join('  ✦  '), 2 * u, 4.2 * u, c.W - 4 * u, 2.5 * u, tb.ink, { name: 'Marquee' });
    const h = H(c, t, s.h, 6 * u, 24 * u, c.W * 0.7, 11 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 6 * u, h.y + h.h + 3 * u, c.W * 0.5, 2.8 * u, t.mut, { lines: 2 });
    rr(c, c.W * 0.56, 62 * u, c.W * 0.38, 26 * u, t.surf, 'Contact card', 0, { stroke: { c: t.ink, w: 0.4 * u }, shadow: { c: t.ink, x: 1.2 * u, y: 1.2 * u, blur: 0 } });
    contactRows(c, on(t, t.surf), k, c.W * 0.56 + 4 * u, 66 * u, c.W * 0.38 - 8 * u, 2.6 * u);
  },
});

/* 17. Retro — sunburst rays and a setting sun, cream stock, fat-face serif, stripe bands. */
export const d6Retro = deck({
  look: { card: cards.tint(3), badge: 'circle', frame: 'arch', radius: 3 },
  motion: { tr: ['slide', 'wipe'], head: 'drop', photo: 'fade', pulse: /^Sun$/ },
  cover(c, t, k, s) {
    const u = c.u, cx = c.W * 0.7, Rs = 22 * u;
    c.path(cx - 70 * u, 0, 140 * u, 74 * u, raysD(140 * u, 74 * u, 18, 0.5), withAlpha(t.acc2, 0.2), 'Rays');
    c.circle(cx, 74 * u, Rs, t.acc, 'Sun');
    [0, 1, 2, 3].forEach((i) => rr(c, 0, 74 * u + i * 6.5 * u, c.W, 3.6 * u, [t.acc, t.acc2, t.acc, t.acc2][i]!, 'Stripe'));
    brand(c, t, k, 6 * u, 7 * u, 3 * u, t.ink, t.acc, 0);
    L(c, t, s.kick, 6 * u, 22 * u, c.W * 0.46, 2.4 * u, t.ink, { name: 'Kicker' });
    const h = H(c, t, s.h, 6 * u, 27 * u, c.W * 0.48, 7.6 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 6 * u, h.y + h.h + 2.4 * u, c.W * 0.42, 2.6 * u, t.ink, { lines: 2, name: 'Subtitle' });
  },
  section(c, t, k, s) {
    const u = c.u;
    c.bg(t.acc);
    const ta = on(t, t.acc);
    c.path(c.W / 2 - 80 * u, 0, 160 * u, 60 * u, raysD(160 * u, 60 * u, 20, 0.5), withAlpha(t.acc2, 0.45), 'Rays');
    c.circle(c.W / 2, 60 * u, 14 * u, t.acc2, 'Sun');
    const tn = on(t, t.acc2);
    vmid(N(c, tn, s.n ?? '', c.W / 2 - 12 * u, 0, 24 * u, 9 * u, tn.ink, { align: 'center', name: 'Section number' }), 58 * u);
    H(c, ta, s.h, c.W * 0.15, 78 * u, c.W * 0.7, 6.8 * u, ta.ink, { lines: 1, align: 'center', name: 'Heading' });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    [0, 1].forEach((j) => rr(c, 0, c.H - (j ? 2.4 : 5.2) * u, c.W, 1.6 * u, j ? t.acc2 : t.acc, 'Bg stripe'));
    foot(c, t, k.brand ?? '', i, n, 88 * u, 6 * u, c.W - 6 * u);
    const y = head(c, t, s, 6 * u, 8 * u, c.W * 0.7, { size: 6.2 });
    return { t, b: { x: 6 * u, y: y + 6 * u, w: c.W - 12 * u, h: 83 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    c.path(c.W / 2 - 80 * u, 30 * u, 160 * u, 50 * u, raysD(160 * u, 50 * u, 20, 0.5), withAlpha(t.acc2, 0.2), 'Rays');
    c.circle(c.W / 2, 80 * u, 18 * u, t.acc, 'Sun');
    [0, 1, 2].forEach((i) => rr(c, 0, 80 * u + i * 7 * u, c.W, 4 * u, i % 2 ? t.acc2 : t.acc, 'Stripe'));
    const h = H(c, t, s.h, c.W * 0.15, 8 * u, c.W * 0.7, 9 * u, t.ink, { lines: 1, align: 'center', name: 'Heading' });
    L(c, t, [k.web, k.email].filter(Boolean).join('   ·   '), c.W * 0.1, h.y + h.h + 3 * u, c.W * 0.8, 2.5 * u, t.ink, { align: 'center', name: 'Contact' });
  },
});

/* 18. Pulse — Y2K: chrome-gradient capsules, sparkles, outlined numerals and glass cards on lavender. */
export const d6Pulse = deck({
  look: { card: cards.glass(), badge: 'circle', frame: 'rounded', radius: 3 },
  motion: { tr: ['zoom', 'push'], head: 'pop', photo: 'fade', pulse: /^Sparkle$/ },
  cover(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc3, t.acc], { dim: t.bg, dimK: 0.6, a: 0.55, k: 0.8 });
    c.rect(c.W * 0.56, 16 * u, 66 * u, 26 * u, lin(90, t.acc, t.acc2), 'Capsule', { radius: 13 * u, rot: -12 });
    c.rect(c.W * 0.6, 52 * u, 56 * u, 22 * u, lin(90, t.acc3, t.acc), 'Capsule', { radius: 11 * u, rot: 8 });
    [[0.52, 14, 7], [0.92, 48, 5], [0.62, 80, 4]].forEach(([x, y, s2]) => c.path(c.W * x! - s2! * u, y! * u - s2! * u, 2 * s2! * u, 2 * s2! * u, twinkle(2 * s2! * u), t.acc, 'Sparkle'));
    brand(c, t, k, 6 * u, 7 * u, 3 * u, t.ink, t.acc, 3);
    L(c, t, s.kick, 6 * u, 30 * u, c.W * 0.46, 2.4 * u, t.ink, { name: 'Kicker' });
    const h = H(c, t, s.h, 6 * u, 35 * u, c.W * 0.48, 7.6 * u, t.ink, { lines: 3, name: 'Title' });
    if (s.s) B(c, t, s.s, 6 * u, h.y + h.h + 3 * u, c.W * 0.42, 2.7 * u, t.ink, { lines: 3, name: 'Subtitle' });
    L(c, t, [s.note, k.date].filter(Boolean).join('  ·  '), 6 * u, 89 * u, c.W * 0.45, 2.22 * u, t.mut, { name: 'Presenter', lines: 2 });
  },
  section(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc2], { dim: t.bg, dimK: 0.6, a: 0.5, k: 0.8, seed: 3 });
    const n = N(c, t, s.n ?? '', 6 * u, 10 * u, c.W * 0.6, 40 * u, t.accT, { name: 'Section number' });
    n.hollow = true; n.stroke = { c: t.accT, w: Math.max(3, 0.3 * u) };
    c.overlapOk.add(n.id);
    c.path(c.W * 0.8, 18 * u, 14 * u, 14 * u, twinkle(14 * u), t.acc2, 'Sparkle');
    const h = H(c, t, s.h, 6 * u, 60 * u, c.W * 0.7, 7.4 * u, t.ink, { lines: 2, name: 'Heading' });
    if (s.s) B(c, t, s.s, 6 * u, h.y + h.h + 2 * u, c.W * 0.5, 2.8 * u, t.mut, { lines: 2 });
    void k;
  },
  page(c, t, k, s, i, n) {
    const u = c.u;
    mesh(c, c.W * 0.5, 0, c.W * 0.5, c.H * 0.5, [t.acc2], { dim: t.bg, dimK: 0.6, a: 0.35, k: 0.7, seed: 1 });
    c.path(c.W - 12 * u, 6 * u, 5 * u, 5 * u, twinkle(5 * u), t.acc, 'Bg sparkle');
    foot(c, t, k.brand ?? '', i, n, 91.5 * u, 6 * u, c.W - 6 * u);
    const y = head(c, t, s, 6 * u, 8 * u, c.W * 0.7, { size: 6.2 });
    return { t, b: { x: 6 * u, y: y + 6 * u, w: c.W - 12 * u, h: 86 * u - y - 6 * u } };
  },
  end(c, t, k, s) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc2, t.acc3, t.acc], { dim: t.bg, dimK: 0.6, a: 0.55, k: 0.8, seed: 2 });
    c.rect(c.W * 0.3, 60 * u, c.W * 0.4, 18 * u, lin(90, t.acc, t.acc2), 'Capsule', { radius: 9 * u });
    const ta = on(t, mix(t.acc, t.acc2, 0.5));
    vmid(L(c, ta, k.web, c.W * 0.3, 0, c.W * 0.4, 2.8 * u, ta.ink, { align: 'center', name: 'Contact' }), 69 * u);
    H(c, t, s.h, c.W * 0.12, 26 * u, c.W * 0.76, 9 * u, t.ink, { lines: 2, align: 'center', name: 'Heading' });
  },
});
void ring; void vr; void r2;
