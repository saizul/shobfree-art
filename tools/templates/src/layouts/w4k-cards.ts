/** W4-K small print: loyalty punch cards, review-request cards, business cards, vouchers and coupons. Original compositions. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import * as K from './w4k-kit.ts';

/** Front face shared by card layouts: coloured background, icon mark, brand, tagline. style: 'center' | 'left' */
function front(c: Ctx, k: Copy, style: 'center' | 'left' | 'split', bg: string) {
  const { W, H, u, pal } = c;
  c.bg(bg);
  const fg = K.ink(c, bg);
  const M = 9 * u;
  if (style === 'split') {
    const pw = W * 0.42;
    c.rect(0, 0, pw, H, pal.accent2, 'Art panel');
    c.path(0, 0, pw, H, K.dotsD(pw, H, 9 * u, 1.2 * u), K.withAlpha(K.ink(c, pal.accent2), 0.15), 'Art dots');
    const is = 44 * u;
    c.icon(k.icon ?? 'lucide:coffee', pw / 2 - is / 2, H / 2 - is / 2, is, K.ink(c, pal.accent2), 'Mark icon');
    K.lines(c, pw + 7 * u, W - pw - 14 * u, M, H - M, [
      { s: k.brand, size: 13 * u, role: 'head', color: fg, lines: 2, name: 'Brand' },
      { s: k.sub, size: 6 * u, color: fg, lines: 2, name: 'Tagline' },
      { s: k.web ?? k.place, size: 5.4 * u, role: 'label', color: fg, lines: 1, name: 'Website' },
    ], { anchor: 'middle', gap: 3 * u });
    return;
  }
  const is = 26 * u;
  if (style === 'center') {
    c.path(W / 2 - 18 * u, H * 0.08, 36 * u, 36 * u, K.ringD(18 * u, 18 * u, 18 * u, 1 * u), K.withAlpha(fg, 0.5), 'Mark ring');
    c.icon(k.icon ?? 'lucide:coffee', W / 2 - is / 2, H * 0.08 + 5 * u, is, fg, 'Mark icon');
    K.lines(c, M, W - 2 * M, H * 0.08 + 40 * u, H - 6 * u, [
      { s: k.brand, size: 12 * u, role: 'head', color: fg, lines: 1, name: 'Brand' },
      { s: k.sub, size: 5.6 * u, role: 'label', color: fg, lines: 1, name: 'Tagline' },
    ], { align: 'center', anchor: 'middle', gap: 2 * u });
  } else {
    c.icon(k.icon ?? 'lucide:coffee', M, M, is * 0.8, pal.accent2, 'Mark icon');
    K.lines(c, M, W * 0.7, H * 0.4, H - M, [
      { s: k.brand, size: 14 * u, role: 'head', color: fg, lines: 2, name: 'Brand' },
      { s: k.sub, size: 5.6 * u, color: fg, lines: 1, name: 'Tagline' },
    ], { anchor: 'bottom', gap: 2 * u });
    c.path(W - 40 * u, -10 * u, 50 * u, 50 * u, K.ringD(25 * u, 25 * u, 25 * u, 1.4 * u), K.withAlpha(pal.accent2, 0.6), 'Deco ring');
  }
}

/* 28. Punch card grid: front with mark; back with 2 rows of stamp circles, last one a reward star. labels.n (default 10), labels.reward */
export function k4PunchGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  front(c, k, (k.labels?.front as 'center' | 'left' | 'split') ?? 'center', pal.dark ? pal.bg : pal.accent);
  c.newPage('Back', pal.dark ? pal.surface : pal.surface);
  const M = 7 * u;
  const n = Number(K.lab(k, 'n', '10')), cols = Math.ceil(n / 2);
  K.lines(c, M, W - 2 * M, M - 2 * u, 26 * u, [
    { s: k.head, size: 8.5 * u, role: 'head', color: pal.ink, lines: 1, name: 'Headline' },
  ], { align: 'center', anchor: 'middle' });
  const gw = W - 2 * M, cell = gw / cols, d = Math.min(cell * 0.8, 26 * u);
  const y0 = 30 * u;
  for (let i = 0; i < n; i++) {
    const cx = M + cell * (i % cols + 0.5), cy = y0 + d / 2 + Math.floor(i / cols) * (d + 5 * u);
    if (i === n - 1) {
      c.path(cx - d / 2, cy - d / 2, d, d, K.sealD(d, d, 16, 0.85), pal.accent, 'Reward stamp');
      c.icon(K.lab(k, 'rewardIcon', 'lucide:gift'), cx - d * 0.25, cy - d * 0.25, d * 0.5, pal.onAccent, 'Reward icon');
    } else {
      c.path(cx - d / 2, cy - d / 2, d, d, K.ringD(d / 2, d / 2, d / 2, 0.8 * u), K.mix(pal.accent, pal.surface, 0.45), 'Stamp ring');
      c.icon(k.icons?.[0] ?? k.icon ?? 'lucide:coffee', cx - d * 0.22, cy - d * 0.22, d * 0.44, K.mix(pal.accent, pal.surface, 0.7), 'Stamp icon');
    }
  }
  const fy = H - M - 6 * u;
  K.tx(c, k.note, M, fy, W * 0.6, 5.2 * u, pal.muted, { lines: 1, name: 'Note' });
  K.tx(c, k.brand, W * 0.55, fy, W * 0.45 - M, 5.2 * u, pal.accent, { role: 'label', align: 'right', lines: 1, name: 'Brand' });
}

/* 29. Punch path: back with stamps along a winding dashed path ending in a gift. */
export function k4PunchPath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  front(c, k, 'split', pal.dark ? pal.bg : pal.bg);
  c.newPage('Back', pal.dark ? pal.bg2 : pal.bg);
  const M = 7 * u;
  K.lines(c, M, W - 2 * M, M - 3 * u, 24 * u, [
    { s: k.head, size: 8 * u, role: 'head', color: pal.ink, lines: 1, name: 'Headline' },
  ], { anchor: 'middle' });
  const n = Number(K.lab(k, 'n', '8'));
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) pts.push([M + 9 * u + (W - 2 * M - 18 * u) * (i / (n - 1)), 54 * u + (i % 2 ? 14 : -10) * u]);
  c.path(0, 0, W, H, K.routeD(pts, 0.8 * u, 2 * u), K.mix(pal.accent, pal.bg, 0.4), 'Path');
  const d = 17 * u;
  pts.forEach(([x, y], i) => {
    const last = i === n - 1;
    c.circle(x, y, d / 2, last ? pal.accent : pal.surface, 'Stamp', { stroke: { c: pal.accent, w: 0.7 * u } });
    if (last) c.icon(K.lab(k, 'rewardIcon', 'lucide:gift'), x - d * 0.28, y - d * 0.28, d * 0.56, pal.onAccent, 'Reward icon');
  });
  K.tx(c, k.note, M, H - M - 5 * u, W - 2 * M, 5.2 * u, pal.muted, { lines: 1, name: 'Note', align: 'center' });
}

/* 30. Review request card: stars + prompt (front), QR + 3 steps (back). On a postcard both sides sit on one page. */
export function k4ReviewQR(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const card = W < 1200 && H < 700;
  const draw = (x0: number, w: number) => {
    const M = (card ? 9 : 6) * u;
    K.stars(c, x0 + w / 2, (card ? 12 : 12) * u, (card ? 11 : 6) * u, pal.accent2 === '#e4e4e7' ? pal.accent : pal.accent2, 5, 'center');
    K.lines(c, x0 + M, w - 2 * M, (card ? 27 : 21) * u, H - M, [
      { s: k.head, size: (card ? 12 : 9) * u, role: 'head', color: K.ink(c, card ? pal.accent : pal.bg), lines: 2, name: 'Headline' },
      { s: k.sub, size: (card ? 6 : 3.4) * u, color: K.ink(c, card ? pal.accent : pal.bg), lines: 3, name: 'Subheading' },
      { s: k.brand, size: (card ? 5.4 : 2.8) * u, role: 'label', color: K.ink(c, card ? pal.accent : pal.bg), lines: 1, name: 'Brand' },
    ], { align: 'center', anchor: 'middle', gap: (card ? 3 : 1.6) * u });
  };
  const steps = K.lab(k, 'steps', 'Scan the code|Tap the stars|Tell us what you loved').split('|');
  const back = (x0: number, w: number) => {
    const M = (card ? 8 : 5) * u;
    const qs = card ? 62 * u : Math.min(w * 0.42, H * 0.56);
    const qx = x0 + M, qy = (H - qs) / 2 - (card ? 0 : 2 * u);
    K.qr(c, qx, qy, qs, '#111111', '#ffffff');
    if (!card) K.tx(c, K.lab(k, 'qrCaption', 'Your review link here'), qx, qy + qs + 1.6 * u, qs, 2.6 * u, pal.muted, { align: 'center', lines: 1, name: 'QR caption' });
    const sx = qx + qs + (card ? 6 : 4) * u, sw = x0 + w - M - sx;
    c.fitStack((s) => steps.map((t, i) => {
      const ds = (card ? 10 : 6) * u * s;
      const disc = c.circle(sx + ds / 2, ds / 2, ds / 2, pal.accent, 'Step disc');
      const n = K.vc(c.text(String(i + 1), { x: sx, y: 0, w: ds, size: ds * 0.55, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }), ds / 2);
      const tt = K.vc(c.text(t, { x: sx + ds + 2 * u, y: 0, w: sw - ds - 2 * u, size: (card ? 5.4 : 3) * u * s, name: 'Step', color: pal.ink, maxLines: 2 }), ds / 2);
      return [disc, n, tt];
    }), { y0: M, y1: H - M, gap: (s) => (card ? 4 : 2.4) * u * s, anchor: 'middle' });
  };
  if (card) {
    c.bg(pal.accent);
    c.path(0, H - 12 * u, W, 12 * u, K.dotsD(W, 12 * u, 6 * u, 1 * u), K.withAlpha(pal.onAccent, 0.2), 'Dots');
    draw(0, W);
    c.newPage('Back', pal.surface);
    back(0, W);
  } else {
    c.bg(pal.bg);
    const half = W * 0.5;
    c.rect(half, 0, W - half, H, pal.surface, 'Right panel');
    c.rect(half - 0.15 * u, 6 * u, 0.3 * u, H - 12 * u, pal.deco, 'Divider');
    draw(0, half);
    back(half, W - half);
  }
}

/* 31. Appointment card: front emblem/brand, back with ruled date/time lines and a cancellation note. */
export function k4CardAppt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  front(c, k, 'left', pal.dark ? pal.bg : pal.ink === '#111111' ? '#1f1f1f' : pal.accent);
  c.newPage('Back', pal.surface);
  const M = 8 * u;
  c.rect(0, 0, 3 * u, H, pal.accent, 'Edge band');
  K.tx(c, K.lab(k, 'title', 'Your next appointment'), M, M - 2 * u, W - 2 * M, 6 * u, pal.accent, { role: 'label', lines: 1, name: 'Title' });
  const rowsL = K.lab(k, 'rows', 'Date|Time|With').split('|');
  const y0 = 24 * u, rh = 17 * u;
  rowsL.forEach((r, i) => {
    const y = y0 + i * rh;
    const t = c.text(r, { x: M, y, w: 30 * u, size: 5.6 * u, name: 'Field label', color: pal.ink, maxLines: 1 });
    c.rect(M + 30 * u, y + t.h - 0.5 * u, W - 2 * M - 30 * u, 0.5 * u, pal.muted, 'Write line');
  });
  K.tx(c, [k.phone, k.note].filter(Boolean).join('  ·  '), M, H - M - 4 * u, W - 2 * M, 5.2 * u, pal.muted, { lines: 1, name: 'Note' });
}

/* 32. Emblem card: front round emblem with curved brand name; back contact list with icons and a role. */
export function k4CardEmblem(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.bg;
  c.bg(bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 8 * u, 0.6 * u), K.withAlpha(pal.accent, 0.15), 'Dots');
  const R = 38 * u, cx = W / 2, cy = H / 2;
  c.circle(cx, cy, R, pal.accent, 'Emblem');
  c.path(cx - R * 0.86, cy - R * 0.86, R * 1.72, R * 1.72, K.ringD(R * 0.86, R * 0.86, R * 0.86, 0.6 * u), K.withAlpha(pal.onAccent, 0.6), 'Emblem inner ring');
  const is = R * 0.62;
  c.icon(k.icon ?? 'lucide:scissors', cx - is / 2, cy - is / 2, is, pal.onAccent, 'Emblem icon');
  K.arcText(c, (k.brand ?? '').toUpperCase(), { cx, cy, R: R * 0.7, top: true, size: 5.4 * u, color: pal.onAccent, maxDeg: 150, ls: 0.15 });
  if (k.kicker) K.arcText(c, k.kicker.toUpperCase(), { cx, cy, R: R * 0.7, top: false, size: 5.2 * u, color: pal.onAccent, maxDeg: 110, ls: 0.15 });
  c.newPage('Back', pal.surface);
  const M = 9 * u;
  c.rect(W - 26 * u, 0, 26 * u, H, pal.accent, 'Side band');
  c.icon(k.icon ?? 'lucide:scissors', W - 20 * u, H / 2 - 7 * u, 14 * u, pal.onAccent, 'Side icon');
  const hb = K.lines(c, M, W - 26 * u - 2 * M, M - 2 * u, 40 * u, [
    { s: k.name, size: 9 * u, role: 'head', color: pal.ink, lines: 1, name: 'Name' },
    { s: k.role, size: 5.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Role' },
  ], { anchor: 'top', gap: 1.4 * u });
  const rows = [k.phone && ['lucide:phone', k.phone], k.email && ['lucide:mail', k.email], k.web && ['lucide:globe', k.web], k.place && ['lucide:map-pin', k.place]].filter(Boolean) as string[][];
  c.fitStack((s) => rows.map(([ic, t]) => {
    const is2 = 6 * u * s;
    const i = c.icon(ic!, M, 0, is2, pal.accent, 'Contact icon');
    const tt = K.vc(c.text(t!, { x: M + is2 + 3 * u, y: 0, w: W - 26 * u - 2 * M - is2 - 3 * u, size: 5.4 * u, name: 'Contact', color: pal.ink, maxLines: 1 }), is2 / 2);
    return [i, tt];
  }), { y0: hb.bottom + 5 * u, y1: H - M + 2 * u, gap: (s) => 3 * u * s, anchor: 'middle' });
}

/* 33. Stripe card: diagonal stripe band with name; back services in two columns + contacts. items: services */
export function k4CardStripe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const bw = 34 * u;
  c.rect(0, 0, bw, H, pal.accent, 'Stripe band');
  c.path(0, 0, bw, H, K.poleD(bw, H, 18 * u), K.withAlpha(pal.onAccent, 0.18), 'Stripes');
  const M = bw + 9 * u;
  K.lines(c, M, W - M - 9 * u, 9 * u, H - 9 * u, [
    { s: k.brand, size: 5.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Brand' },
    { s: k.name, size: 12 * u, role: 'head', color: pal.ink, lines: 2, name: 'Name' },
    { s: k.role, size: 5.6 * u, color: pal.muted, lines: 1, name: 'Role' },
  ], { anchor: 'middle', gap: 2 * u });
  c.newPage('Back', pal.dark ? pal.bg : pal.bg2);
  const P = 9 * u;
  c.rect(0, H - 4 * u, W, 4 * u, pal.accent, 'Bottom band');
  const items = k.items ?? [];
  const half = Math.ceil(items.length / 2), cw = (W - 2 * P) / 2;
  c.fitStack((s) => {
    const out: Obj[] = [];
    items.forEach((it, i) => {
      const x = P + (i >= half ? cw : 0), y = (i % half) * 9 * u * s;
      out.push(c.circle(x + 1.4 * u, y + 3 * u, 1.4 * u, pal.accent, 'Bullet'));
      out.push(c.text(it, { x: x + 5 * u, y, w: cw - 6 * u, size: 5.4 * u, name: 'Service', color: pal.ink, maxLines: 1 }));
    });
    return [out];
  }, { y0: P - 2 * u, y1: H * 0.56, gap: () => 0, anchor: 'middle' });
  K.lines(c, P, W - 2 * P, H * 0.6, H - 8 * u, [
    { s: k.phone, size: 7 * u, role: 'num', color: pal.ink, lines: 1, name: 'Phone' },
    { s: [k.web, k.place].filter(Boolean).join('  ·  '), size: 5.2 * u, color: pal.muted, lines: 1, name: 'Contact' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center' });
}

/* 34. Voucher with stub (DL): main panel with amount and message, perforated stub with serial number and validity. */
export function k4VoucherStub(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sw = W * 0.28, sx = W - sw;
  c.rect(sx, 0, sw, H, pal.accent, 'Stub');
  for (let y = 3 * u; y < H; y += 5 * u) c.circle(sx, y, 0.8 * u, pal.bg, 'Perforation hole');
  c.path(-10 * u, -10 * u, 60 * u, 60 * u, K.ringD(30 * u, 30 * u, 30 * u, 0.4 * u) + K.ringD(30 * u, 30 * u, 24 * u, 0.4 * u), K.withAlpha(pal.accent, 0.35), 'Corner rings');
  const M = 8 * u;
  K.lines(c, M + 6 * u, sx - 2 * M - 6 * u, M, H - M, [
    { s: k.kicker, size: 3.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 17 * u, role: 'script', color: pal.ink, lines: 1, name: 'Headline' },
    { s: k.sub, size: 4.4 * u, color: pal.muted, lines: 2, name: 'Subheading' },
    { s: K.lab(k, 'to', 'To: ____________________'), size: 4 * u, color: pal.ink, lines: 1, name: 'To line' },
    { s: [k.brand, k.web].filter(Boolean).join('  ·  '), size: 2.8 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
  ], { anchor: 'middle', gap: 2.4 * u });
  const fg = pal.onAccent;
  K.lines(c, sx + 4 * u, sw - 8 * u, 6 * u, H - 6 * u, [
    { s: K.lab(k, 'value', 'Value'), size: 2.8 * u, role: 'label', color: fg, lines: 1, name: 'Value label' },
    { s: k.price, size: 14 * u, role: 'num', color: fg, lines: 1, name: 'Amount' },
    { s: K.lab(k, 'serial', 'No. 0001'), size: 2.8 * u, role: 'label', color: fg, lines: 1, name: 'Serial' },
    { s: k.date, size: 2.6 * u, color: fg, lines: 2, name: 'Validity' },
  ], { anchor: 'middle', align: 'center', gap: 2 * u });
}

/* 35. Gift certificate with ribbon (postcard): ribbon crossing the corner with a bow, To/From/Amount lines. */
export function k4VoucherRibbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  const rx = W * 0.78, t = 7 * u;
  c.rect(rx - t / 2, 0, t, H, pal.accent, 'Ribbon vertical');
  c.rect(0, H * 0.22 - t / 2, W, t, pal.accent, 'Ribbon horizontal');
  const bx = rx, by = H * 0.22;
  c.path(bx - 16 * u, by - 9 * u, 16 * u, 18 * u, K.poly([[16 * u, 9 * u], [0, 0], [3 * u, 9 * u], [0, 18 * u]]), K.dk(pal.accent, 0.12), 'Bow left');
  c.path(bx, by - 9 * u, 16 * u, 18 * u, K.poly([[0, 9 * u], [16 * u, 0], [13 * u, 9 * u], [16 * u, 18 * u]]), K.dk(pal.accent, 0.12), 'Bow right');
  c.circle(bx, by, 3.4 * u, K.dk(pal.accent, 0.3), 'Bow knot');
  c.path(bx - 2 * u, by + 2 * u, 9 * u, 22 * u, K.poly([[0, 0], [4 * u, 0], [9 * u, 22 * u], [5 * u, 19 * u], [2 * u, 22 * u]]), K.dk(pal.accent, 0.2), 'Ribbon tail');
  const M = 8 * u;
  const hb = K.lines(c, M, rx - 2 * M, H * 0.22 + 8 * u, H * 0.62, [
    { s: k.kicker ?? k.brand, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 11 * u, role: 'script', color: pal.ink, lines: 1, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.4 * u });
  void hb;
  K.tx(c, k.brand, M, M - 2 * u, rx - 2 * M - 6 * u, 3.4 * u, pal.ink, { role: 'head', lines: 1, name: 'Brand' });
  const fl = K.lab(k, 'fields', 'To|From|Amount').split('|');
  const fy = H * 0.68, fw = (rx - 2 * M) / fl.length;
  fl.forEach((f, i) => {
    const x = M + i * fw;
    const tt = c.text(f, { x, y: fy, w: fw - 3 * u, size: 2.6 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.rect(x, tt.y + tt.h + 8 * u, fw - 4 * u, 0.3 * u, pal.ink, 'Write line');
  });
  if (k.price) {
    const r = 11 * u;
    c.circle(rx, H * 0.7, r, pal.surface, 'Amount disc', { stroke: { c: pal.accent, w: 0.5 * u } });
    K.vc(c.text(k.price, { x: rx - r * 0.85, y: 0, w: r * 1.7, size: 6 * u, role: 'num', name: 'Amount', color: pal.ink, align: 'center', maxLines: 1 }), H * 0.7);
  }
  K.tx(c, [k.web, k.date].filter(Boolean).join('  ·  '), M, H - M, rx - 2 * M, 2.6 * u, pal.muted, { lines: 1, name: 'Footer' });
}

/* 36. Coupon trio (postcard / DL): three tear-off coupons with dashed borders and scissors. items: "Offer|detail|code" */
export function k4CouponTrio(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 5 * u;
  const hh = 22 * u;
  c.rect(0, 0, W, hh, pal.accent, 'Header band');
  K.lines(c, M, W - 2 * M, 2 * u, hh - 2 * u, [
    { s: k.head, size: 8 * u, role: 'head', color: pal.onAccent, lines: 1, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.onAccent, lines: 1, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 0.8 * u });
  const rows = K.rowsOf(k);
  const gap = 3 * u, cw = (W - 2 * M - (rows.length - 1) * gap) / rows.length;
  const y0 = hh + 5 * u, ch = H - y0 - 9 * u;
  rows.forEach(([offer, det, code], i) => {
    const x = M + i * (cw + gap);
    c.rect(x, y0, cw, ch, pal.surface, 'Coupon', { radius: 1.6 * u, stroke: { c: pal.accent, w: 0.35 * u, dash: [1.6 * u, 1 * u] } });
    c.path(x + cw - 6 * u, y0 - 2.6 * u, 5 * u, 5 * u, K.scissorsD(5 * u, 5 * u), pal.muted, 'Scissors');
    K.lines(c, x + 2 * u, cw - 4 * u, y0 + 3 * u, y0 + ch - 3 * u, [
      { s: offer, size: 8 * u, role: 'head', color: pal.accent, lines: 2, name: 'Offer' },
      { s: det, size: 2.8 * u, color: pal.ink, lines: 3, name: 'Offer detail' },
      { s: code, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Code' },
    ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  });
  K.details(c, k, { x0: M, x1: W - M, y: H - 6 * u, size: 2.6 * u, color: pal.muted, iconColor: pal.accent, max: 3 });
}
