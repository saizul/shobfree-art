/** Print layouts: posters, flyers, invitations, wedding cards, certificates, tickets. */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { pill, iconList, iconRow, doubleFrame, perforation } from './common.ts';

/** Event poster: headline top, arch photo, details with icons, footer bar. */
export function posterEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
    ],
    { y0: M, y1: H * 0.3, gap: () => 2 * u, anchor: 'top' },
  );
  const pw = W - 2 * M, ph = H * 0.36;
  const py = H * 0.32;
  c.photo(M, py, pw * 0.62, ph, 'arch');
  c.circle(M + pw * 0.62, py + ph * 0.12, 8 * u, pal.accent, 'Badge');
  if (k.price) {
    const t = c.text(k.price, { x: M + pw * 0.62 - 7 * u, y: 0, w: 14 * u, size: 3.2 * u, role: 'label', name: 'Badge text', color: pal.onAccent, align: 'center', maxLines: 2 });
    t.y = py + ph * 0.12 - t.h / 2;
  }
  const dx = M + pw * 0.62 + 11 * u, dw = W - M - dx;
  const rows = [k.date && { icon: 'lucide:calendar', text: k.date }, k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: dx, y: 0, w: dw, size: 2.5 * u * s, name: 'Description', color: pal.muted }) : null,
      ...rows.map((rw) => [
        c.icon(rw.icon, dx, 0, 3.4 * u, pal.accent, 'Icon'),
        c.text(rw.text, { x: dx, y: 4.4 * u, w: dw, size: 2.6 * u * s, role: 'head', weight: 600, name: 'Detail', color: pal.ink }),
      ]),
    ],
    { y0: py, y1: py + ph, gap: () => 3 * u, anchor: 'top' },
  );
  const items = (k.items ?? []).slice(0, 4);
  if (items.length)
    c.fitStack(
      (s) => [c.text(items.join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, role: 'head', weight: 600, name: 'Line-up', color: pal.ink, align: 'left' })],
      { y0: py + ph + 4 * u, y1: H - 14 * u, gap: () => 0, anchor: 'top' },
    );
  c.rect(0, H - 10 * u, W, 10 * u, pal.accent, 'Footer bar');
  const foot = [k.brand, k.web].filter(Boolean).join('   |   ');
  if (foot) { const t = c.text(foot, { x: M, y: 0, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Footer', color: pal.onAccent, maxLines: 1 }); t.y = H - 5 * u - t.h / 2; }
}

/** Swiss poster: giant number, grid lines, three text columns. */
export function posterSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  for (let i = 1; i < 4; i++) c.rect(M + ((W - 2 * M) / 4) * i, 0, 0.12 * u, H, withAlpha(pal.ink, 0.12), `Grid line ${i}`);
  c.circle(W * 0.8, H * 0.13, W * 0.17, pal.accent, 'Circle');
  const n = c.text(k.note ?? '24', { x: M - 1.5 * u, y: M, w: W - 2 * M, size: 42 * u, role: 'num', name: 'Big number', color: pal.ink, maxLines: 1, lineH: 0.95 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W * 0.75, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.6, size: 2.8 * u * s, name: 'Subheading', color: pal.muted }) : null,
    ],
    { y0: n.y + n.h + 3 * u, y1: H * 0.78, gap: () => 3 * u, anchor: 'top' },
  );
  c.line(M, H * 0.8, W - 2 * M, pal.ink, 0.25 * u, 'Rule');
  const cols = [k.date, k.time, k.place].filter(Boolean) as string[];
  const cw = (W - 2 * M) / 3;
  cols.forEach((t, i) => c.text(t, { x: M + cw * i, y: H * 0.82, w: cw - 3 * u, size: 2.6 * u, role: 'head', weight: 600, name: `Column ${i + 1}`, color: pal.ink, maxLines: 3 }));
  if (k.web) c.text(k.web, { x: M, y: H - M - 2 * u, w: W - 2 * M, size: 2.2 * u, role: 'label', name: 'Footer', color: pal.accent, maxLines: 1 });
}

/** Minimal poster: centred type and a single shape. */
export function posterMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const aw = W * 0.64, ah = H * 0.5, ax = (W - aw) / 2, ay = H * 0.07;
  c.rect(ax, ay, aw, ah, lin(180, pal.surface, pal.deco), 'Arch sky', { mask: { frame: 'arch' } });
  const [far, near] = A.hills(aw, ah * 0.6);
  c.circle(W / 2 + aw * 0.12, ay + ah * 0.38, aw * 0.14, pal.accent, 'Sun');
  c.path(ax, ay + ah * 0.4, aw, ah * 0.6, far, pal.accent2, 'Hills far', { opacity: 0.85 });
  c.path(ax, ay + ah * 0.4, aw, ah * 0.6, near, mix(pal.accent, '#000000', 0.25), 'Hills near', { opacity: 0.9 });
  c.path(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 2 * u, A.archFrame(aw + 4 * u, ah + 2 * u, 0.5 * u), pal.ink, 'Arch line');
  const R = ah / 2;
  const M = 10 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M * 1.3, y: 0, w: W - 2.6 * M, size: 2.8 * u * s, name: 'Subheading', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text([k.date, k.place].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Details', color: pal.ink, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: ay + 2 * R + 5 * u, y1: H - M, gap: (s) => [2 * u, 3 * u * s, 4 * u * s], anchor: 'middle' },
  );
}

/** Flyer: header, photo, two-column services with icons, contact bar + QR. */
export function flyerServices(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.rect(0, 0, W, H * 0.3, lin(150, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Header');
  c.path(0, H * 0.3 - 4 * u, W, 8 * u, A.waveBand(W, 8 * u, 1.5 * u, 2), pal.bg, 'Wave');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.6, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.onAccent }),
    ],
    { y0: M, y1: H * 0.26, gap: () => 2 * u, anchor: 'middle' },
  );
  const R = W * 0.17;
  c.circle(W - M - R, H * 0.27, R + 1.2 * u, pal.bg, 'Photo ring');
  c.photo(W - M - 2 * R + 0, H * 0.27 - R, 2 * R, 2 * R, 'circle');
  const items = (k.items ?? []).slice(0, 6);
  const half = Math.ceil(items.length / 2);
  const cw = (W - 2 * M - 4 * u) / 2;
  const y0 = H * 0.46;
  if (k.sub) c.text(k.sub, { x: M, y: H * 0.38, w: W * 0.55, size: 3 * u, name: 'Intro', color: pal.muted, maxH: H * 0.075 });
  [items.slice(0, half), items.slice(half)].forEach((col, ci) =>
    iconList(c, col.map((t, i) => ({ icon: k.icons?.[ci * half + i] ?? 'lucide:circle-check', text: t })), { x: M + ci * (cw + 4 * u), y: y0, w: cw, size: 3 * u, color: pal.ink, iconColor: pal.accent, gap: 2.5 * u }),
  );
  c.rect(M * 0.6, H - 22 * u, W - 1.2 * M, 17 * u, pal.surface, 'Contact panel', { radius: 2 * u });
  const rows = [k.phone && { icon: 'lucide:phone', text: k.phone }, k.web && { icon: 'lucide:globe', text: k.web }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  iconList(c, rows, { x: M + 2 * u, y: H - 20 * u, w: W - 2 * M - 20 * u, size: 2.5 * u, color: pal.ink, iconColor: pal.accent, gap: 1.4 * u });
  c.add({ id: c.nid(), type: 'qr', name: 'QR code', x: W - M - 15 * u, y: H - 20.5 * u, w: 14 * u, h: 14 * u, rot: 0, opacity: 1, text: k.web ? `https://${k.web.replace(/^https?:\/\//, '')}` : 'https://example.com', fg: pal.ink, bg: 'transparent', ecc: 'M' });
}

/** Flyer: price list menu with dotted leaders. */
export function flyerMenu(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  doubleFrame(c, 3.5 * u, 1.8 * u, pal.accent, 0.3 * u);
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      c.path(W / 2 - 15 * u, 0, 30 * u, 5 * u, A.sprig(30 * u, 5 * u, 6), pal.accent, 'Ornament'),
    ],
    { y0: M + 2 * u, y1: H * 0.3, gap: () => 2.5 * u, anchor: 'top' },
  );
  const items = (k.items ?? []).slice(0, 8);
  const y0 = H * 0.33, rowH = (H * 0.5) / Math.max(items.length, 1);
  items.forEach((it, i) => {
    const [name, price] = it.split('|');
    const y = y0 + i * rowH;
    const nt = c.text(name!, { x: M + 2 * u, y, w: W * 0.6, size: 3.4 * u, role: 'head', weight: 600, name: 'Item', color: pal.ink, maxLines: 1 });
    c.hug(nt);
    const pt = c.text(price ?? '', { x: W - M - 2 * u - 22 * u, y, w: 22 * u, size: 3.4 * u, role: 'head', weight: 700, name: 'Price', color: pal.accent, align: 'right', maxLines: 1 });
    c.hug(pt);
    c.shape('line', nt.x + nt.w + 1.5 * u, y + nt.h * 0.62, Math.max(2 * u, pt.x - nt.x - nt.w - 3 * u), 0.6 * u, withAlpha(pal.ink, 0.35), 'Leader', { stroke: { c: withAlpha(pal.ink, 0.35), w: 0.25 * u, dash: [0.3 * u, 0.9 * u], cap: 'round' } });
  });
  const foot = [k.phone, k.place].filter(Boolean).join('  ·  ');
  if (foot) c.text(foot, { x: M, y: H - M - 5 * u, w: W - 2 * M, size: 2.5 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 2 });
}

/* ---------------- invitations & wedding ---------------- */

/** Classic invitation: double frame, corner flourishes, script line, centred details. */
export function inviteClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.4, 0.9, pal.surface, pal.bg));
  doubleFrame(c, 5 * u, 2.4 * u, pal.accent, 0.35 * u);
  const fs = 16 * u;
  const corners: [number, number, boolean, boolean][] = [[8 * u, 8 * u, false, false], [W - 8 * u - fs, 8 * u, true, false], [8 * u, H - 8 * u - fs, false, true], [W - 8 * u - fs, H - 8 * u - fs, true, true]];
  corners.forEach(([x, y, fx, fy], i) => c.path(x, y, fs, fs, A.cornerFlourish(fs, fs), { t: 'none' }, `Corner ${i + 1}`, { flipX: fx, flipY: fy, stroke: { c: pal.accent, w: 0.35 * u, cap: 'round' } }));
  const M = 14 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11 * u * s, role: 'script', name: 'Headline', color: pal.accent, align: 'center' }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W - 2 * M, size: 5.4 * u * s, role: 'head', name: 'Names', color: pal.ink, align: 'center' }) : null,
      c.path(W / 2 - 12 * u, 0, 24 * u, 4 * u, A.sprig(24 * u, 4 * u, 6), pal.accent, 'Divider sprig'),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u * s, role: 'head', name: 'Date', color: pal.ink, align: 'center' }) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: 14 * u, y1: H - 14 * u, gap: (s) => [3 * u * s, 3 * u * s, 4 * u * s, 4 * u * s, 4 * u * s, 1.5 * u * s], anchor: 'middle' },
  );
  if (k.note) c.text(k.note, { x: M, y: H - 12 * u, w: W - 2 * M, size: 2.6 * u, name: 'RSVP', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Invitation with an arch photo window at the top. */
export function inviteArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const aw = W * 0.6, ah = H * 0.36;
  c.path(W / 2 - aw / 2 - 2 * u, 7 * u - 2 * u, aw + 4 * u, ah + 2 * u, A.archFrame(aw + 4 * u, ah + 2 * u, 0.5 * u), pal.accent, 'Arch line');
  c.photo(W / 2 - aw / 2, 7 * u, aw, ah, 'arch');
  const M = 10 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      c.line(W / 2 - 10 * u, 0, 20 * u, pal.accent, 0.2 * u, 'Divider'),
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u * s, role: 'head', name: 'Date', color: pal.ink, align: 'center' }) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: 7 * u + ah + 4 * u, y1: H - 7 * u, gap: (s) => [2.5 * u * s, 3 * u * s, 3.5 * u * s, 3.5 * u * s, 1.5 * u * s], anchor: 'middle' },
  );
}

/** Modern invitation: colour block with big type, details below left-aligned. */
export function inviteModern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.rect(0, 0, W, H * 0.55, pal.accent, 'Colour block');
  c.circle(W * 0.85, H * 0.5, W * 0.22, pal.accent2, 'Circle');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.8, size: 12 * u * s, role: 'head', name: 'Headline', color: pal.onAccent }),
    ],
    { y0: M, y1: H * 0.5, gap: () => 3 * u, anchor: 'bottom' },
  );
  const rows = [k.date && { icon: 'lucide:calendar', text: k.date }, k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.62, size: 3.4 * u * s, name: 'Message', color: pal.muted }) : null,
      iconList(c, rows, { x: M, y: 0, w: W - 2 * M, size: 3.3 * u * s, color: pal.ink, iconColor: pal.accent, gap: 2 * u }).objs,
      k.note ? c.text(k.note, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'RSVP', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: H * 0.6, y1: H - M, gap: (s) => [4 * u * s, 4 * u * s], anchor: 'top' },
  );
}

/** Floral wedding card: sprigs top & bottom, script names, bilingual lines. */
export function weddingFloral(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.5, 0.8, pal.surface, pal.bg));
  const sw = W * 0.46, sh = sw * 0.3;
  c.path(-2 * u, 4 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig top left', { rot: 18 });
  c.path(W - sw + 2 * u, 4 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig top right', { rot: -18, flipX: true });
  c.path(-2 * u, H - sh - 4 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig bottom left', { rot: -18 });
  c.path(W - sw + 2 * u, H - sh - 4 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig bottom right', { rot: 18, flipX: true });
  const M = 11 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'script', name: 'Names', color: pal.accent, align: 'center' }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W - 2 * M, size: 5.6 * u * s, role: 'head', name: 'Names (Bangla)', color: pal.ink, align: 'center' }) : null,
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u * s, role: 'head', name: 'Date', color: pal.ink, align: 'center' }) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: sh + 10 * u, y1: H - sh - 10 * u, gap: (s) => [3 * u * s, 2.5 * u * s, 4 * u * s, 4 * u * s, 1.5 * u * s], anchor: 'middle' },
  );
}

/** Bangla wedding card: alpana crown, red/gold, ornamental frame. */
export function weddingAlpana(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  doubleFrame(c, 4 * u, 2 * u, pal.accent2, 0.4 * u);
  const R = W * 0.36;
  const [m, a] = A.rosette(R, R, 16);
  c.path(W / 2 - R / 2, 9 * u, R, R, m, pal.accent, 'Alpana');
  c.path(W / 2 - R / 2, 9 * u, R, R, a, pal.accent2, 'Alpana accent');
  c.path(0, H - 12 * u, W, 4 * u, A.diamonds(W - 0, 4 * u, 24), pal.accent2, 'Border', { opacity: 0.9 });
  const M = 11 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9 * u * s, role: 'head', name: 'Names', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u * s, role: 'head', name: 'Date', color: pal.accent, align: 'center' }) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: 9 * u + R + 3 * u, y1: H - 14 * u, gap: (s) => [2.5 * u * s, 3.5 * u * s, 4 * u * s, 1.5 * u * s], anchor: 'middle' },
  );
}

/** Mandala corners (quarter alpanas) and a small paisley, dark rich background. */
export function weddingPaisley(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const R = W * 0.52, h0 = R * 0.5;
  const [m, a] = A.rosette(R, R, 16);
  ([[0, 0], [W, 0], [0, H], [W, H]] as const).forEach(([cx, cy], i) => {
    c.path(cx - R / 2, cy - R / 2, R, R, m, pal.accent, `Corner mandala ${i + 1}`, { opacity: 0.9 });
    c.path(cx - R / 2, cy - R / 2, R, R, a, pal.accent2, `Corner mandala accent ${i + 1}`, { opacity: 0.9 });
  });
  const ps = W * 0.07;
  c.path(W / 2 - ps / 2, R * 0.5 - ps * 0.9, ps, ps * 1.25, A.paisley(ps, ps * 1.25), pal.accent, 'Paisley');
  c.path(0, 0, W, H, A.frameD(W, H, 1.2 * u), pal.accent, 'Border');
  const M = 12 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'script', name: 'Names', color: pal.ink, align: 'center' }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W - 2 * M, size: 5.5 * u * s, role: 'head', name: 'Names (Bangla)', color: pal.accent, align: 'center' }) : null,
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 3.6 * u * s, role: 'head', name: 'Date', color: pal.ink, align: 'center' }) : null,
      k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: R * 0.5 + 6 * u, y1: H - R * 0.5 - 3 * u, gap: (s) => [3 * u * s, 2.5 * u * s, 4 * u * s, 4 * u * s, 1.5 * u * s], anchor: 'middle' },
  );
}

/* ---------------- certificates ---------------- */

function signatures(c: Ctx, k: Copy, y: number, x0: number, x1: number, color: string, line: string) {
  const { u } = c;
  const sigs = (k.items ?? []).slice(0, 2);
  const w = (x1 - x0) * 0.36;
  sigs.forEach((sg, i) => {
    const [name, role] = sg.split('|');
    const x = i === 0 ? x0 : x1 - w;
    c.line(x, y, w, line, 0.12 * u, 'Signature line');
    c.text(name!, { x, y: y + 1.5 * u, w, size: 2.4 * u, role: 'head', weight: 600, name: 'Signatory', color, align: 'center', maxLines: 1 });
    if (role) c.text(role, { x, y: y + 5 * u, w, size: 1.9 * u, name: 'Signatory role', color, align: 'center', maxLines: 1 });
  });
}

/** Classic certificate: double frame, seal, ribbon, script name. */
export function certClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.5, 0.75, pal.surface, pal.bg));
  doubleFrame(c, 3.5 * u, 2.2 * u, pal.accent, 0.5 * u);
  c.path(W / 2 - 35 * u, 7.5 * u, 70 * u, 3 * u, A.diamonds(70 * u, 3 * u, 20), pal.accent, 'Top ornament');
  const M = 14 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 2 }),
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Presented to', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.name ?? 'Name Surname', { x: M, y: 0, w: W - 2 * M, size: 9 * u * s, role: 'script', name: 'Recipient', color: pal.accent, align: 'center', maxLines: 1 }),
      c.line(W / 2 - 30 * u, 0, 60 * u, pal.accent, 0.12 * u, 'Name line'),
      k.sub ? c.text(k.sub, { x: M + 6 * u, y: 0, w: W - 2 * M - 12 * u, size: 2.5 * u * s, name: 'Description', color: pal.muted, align: 'center', maxLines: 3 }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 1.9 * u, name: 'Date', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: 13 * u, y1: H * 0.7, gap: (s) => [3 * u * s, 2.5 * u * s, 2 * u, 3 * u * s, 2 * u], anchor: 'middle' },
  );
  const R = 9 * u;
  c.path(W / 2 - R * 0.7, H * 0.8 + R * 0.4, R * 0.6, R * 1.4, A.ribbon(R * 0.6, R * 1.4, 0), pal.accent, 'Seal ribbon left', { rot: 12 });
  c.path(W / 2 + R * 0.1, H * 0.8 + R * 0.4, R * 0.6, R * 1.4, A.ribbon(R * 0.6, R * 1.4, 0), pal.accent, 'Seal ribbon right', { rot: -12 });
  c.path(W / 2 - R, H * 0.8 - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 24), pal.accent, 'Seal');
  c.circle(W / 2, H * 0.8, R * 0.72, { t: 'none' }, 'Seal ring', { stroke: { c: pal.onAccent, w: 0.2 * u } });
  c.icon(k.icon ?? 'lucide:award', W / 2 - R * 0.45, H * 0.8 - R * 0.45, R * 0.9, pal.onAccent, 'Seal icon');
  signatures(c, k, H * 0.8, M, W - M, pal.ink, pal.ink);
}

/** Modern certificate: angled colour panel with dot texture, layered corner triangles, rosette seal, strong type. */
export function certModern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(135, pal.bg, pal.bg2));
  const bw = W * 0.2;
  const dark = mix(pal.accent, '#000000', 0.3);
  c.path(0, 0, bw + 10 * u, H, `M0 0L${bw + 10 * u} 0L${bw} ${H}L0 ${H}Z`, lin(170, pal.accent, dark), 'Side panel');
  c.path(bw + 4 * u, 0, 9 * u, H, `M${6 * u} 0L${9 * u} 0L${3 * u} ${H}L0 ${H}Z`, pal.accent2, 'Panel stripe');
  c.path(3 * u, H * 0.55, bw * 0.8, H * 0.4, A.dotGrid(bw * 0.8, H * 0.4, 7, 9, 0.35 * u), withAlpha(pal.onAccent, 0.3), 'Panel dots');
  c.path(W - 30 * u, 0, 30 * u, 30 * u, `M0 0L${30 * u} 0L${30 * u} ${30 * u}Z`, withAlpha(pal.accent, 0.14), 'Corner shape');
  c.path(W - 18 * u, 0, 18 * u, 18 * u, `M0 0L${18 * u} 0L${18 * u} ${18 * u}Z`, pal.accent2, 'Corner shape small', { opacity: 0.8 });
  c.path(bw + 6 * u, 4 * u, W - bw - 10 * u, H - 8 * u, A.frameD(W - bw - 10 * u, H - 8 * u, 0.18 * u), withAlpha(pal.ink, 0.25), 'Hairline frame');
  // rosette seal on the panel edge
  const R = 9 * u, sx = bw + 2 * u, sy = H * 0.28;
  c.path(sx - R, sy - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 26), pal.accent2, 'Seal', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.6 * u, 1.6 * u) });
  c.circle(sx, sy, R * 0.74, pal.accent, 'Seal centre');
  c.circle(sx, sy, R * 0.62, { t: 'none' }, 'Seal ring', { stroke: { c: pal.onAccent, w: 0.18 * u } });
  c.icon(k.icon ?? 'lucide:award', sx - R * 0.4, sy - R * 0.4, R * 0.8, pal.onAccent, 'Seal icon');
  const x = bw + 16 * u, w = W - x - 12 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.5 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x, y: 0, w, size: 11 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 2, lineH: 1.05 }),
      c.rect(x, 0, 14 * u, 0.7 * u, pal.accent, 'Title bar'),
      c.text(k.role ?? 'This certifies that', { x, y: 0, w, size: 2.7 * u, name: 'Presented to', color: pal.muted, maxLines: 1 }),
      c.text(k.name ?? 'Name Surname', { x, y: 0, w, size: 8 * u * s, role: 'head', weight: 700, name: 'Recipient', color: pal.accent, maxLines: 1 }),
      k.sub ? c.text(k.sub, { x, y: 0, w: w * 0.9, size: 2.6 * u * s, name: 'Description', color: pal.muted, maxLines: 3 }) : null,
    ],
    { y0: 11 * u, y1: H * 0.72, gap: (s) => [2 * u, 3 * u * s, 3 * u * s, 1.2 * u, 3 * u * s], anchor: 'middle' },
  );
  signatures(c, k, H * 0.82, x, W - 12 * u, pal.ink, pal.ink);
  if (k.date) c.text(k.date, { x, y: H - 9 * u, w, size: 2 * u, name: 'Date', color: pal.muted, maxLines: 1 });
}

/** Badge certificate: centred sunburst seal on top, Bangla friendly. */
export function certBadge(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, A.frameD(W, H, 2.6 * u), pal.accent, 'Border');
  c.path(3.8 * u, 3.8 * u, W - 7.6 * u, H - 7.6 * u, A.frameD(W - 7.6 * u, H - 7.6 * u, 0.25 * u), pal.accent, 'Inner border');
  const R = 11 * u, cy = 17 * u;
  c.path(W / 2 - R * 1.5, cy - R * 1.5, R * 3, R * 3, A.sunburst(R * 3, R * 3, 24, R * 0.8), withAlpha(pal.accent2, 0.6), 'Seal rays');
  c.circle(W / 2, cy, R, pal.accent, 'Seal');
  c.icon(k.icon ?? 'lucide:award', W / 2 - R * 0.55, cy - R * 0.55, R * 1.1, pal.onAccent, 'Seal icon');
  const M = 14 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 2 }),
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, name: 'Presented to', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.name ?? 'Name Surname', { x: M, y: 0, w: W - 2 * M, size: 7 * u * s, role: 'head', name: 'Recipient', color: pal.accent, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: M + 6 * u, y: 0, w: W - 2 * M - 12 * u, size: 2.6 * u * s, name: 'Description', color: pal.muted, align: 'center', maxLines: 3 }) : null,
    ],
    { y0: cy + R * 1.6, y1: H * 0.74, gap: (s) => [3 * u * s, 2 * u, 3 * u * s], anchor: 'middle' },
  );
  signatures(c, k, H * 0.82, M, W - M, pal.ink, pal.ink);
  if (k.date) c.text(k.date, { x: M, y: H * 0.82 + 1.5 * u, w: W - 2 * M, size: 2 * u, name: 'Date', color: pal.muted, align: 'center', maxLines: 1 });
}

/* ---------------- tickets ---------------- */

/** Ticket with a stub: perforation, barcode, seat details. */
export function ticketStub(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  const sx = W * 0.74;
  c.rect(sx, 0, W - sx, H, pal.accent, 'Stub');
  perforation(c, sx, 2 * u, H - 4 * u, withAlpha(pal.ink, 0.5), 0.5 * u);
  c.circle(sx, 0, 4 * u, '#ffffff', 'Notch top');
  c.circle(sx, H, 4 * u, '#ffffff', 'Notch bottom');
  c.path(0, 0, 3 * u, H, A.rectD(0, 0, 3 * u, H), pal.accent, 'Edge');
  const M = 9 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: sx - 2 * M, size: 6 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: sx - 2 * M, size: 22 * u * s, role: 'head', name: 'Event name', color: pal.ink, maxLines: 2 }),
      iconRow(c, [k.date && { icon: 'lucide:calendar', text: k.date }, k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[], { y: 0, x0: M, x1: sx - M, size: 6 * u * Math.max(s, 0.85), color: pal.ink, iconColor: pal.accent, gap: 6 * u }),
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u, 6 * u * s], anchor: 'middle' },
  );
  const stx = sx + 7 * u, stw = W - sx - 14 * u;
  c.fitStack(
    () => [
      c.text(k.note ?? 'ADMIT ONE', { x: stx, y: 0, w: stw, size: 6 * u, role: 'label', name: 'Ticket type', color: pal.onAccent, align: 'center', maxLines: 1 }),
      k.price ? c.text(k.price, { x: stx, y: 0, w: stw, size: 14 * u, role: 'num', name: 'Price', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      c.path(stx + stw * 0.1, 0, stw * 0.8, 16 * u, A.barcode(stw * 0.8, 16 * u, r), pal.onAccent, 'Barcode'),
      k.items?.[0] ? c.text(k.items[0], { x: stx, y: 0, w: stw, size: 5 * u, name: 'Seat', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: M, y1: H - M, gap: () => 4 * u, anchor: 'middle' },
  );
}

/** Dark concert ticket with gradient glow and QR on the stub. */
export function ticketGlow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.ellipse(-W * 0.1, -H * 0.4, W * 0.6, H * 1.6, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.55), withAlpha(pal.accent, 0)), 'Glow');
  const sx = W * 0.76;
  perforation(c, sx, 2 * u, H - 4 * u, withAlpha(pal.ink, 0.55), 0.5 * u);
  c.circle(sx, 0, 4 * u, '#ffffff', 'Notch top');
  c.circle(sx, H, 4 * u, '#ffffff', 'Notch bottom');
  const M = 9 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: sx - 2 * M, size: 6 * u, role: 'label', name: 'Kicker', color: pal.ink, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: sx - 2 * M, size: 22 * u * s, role: 'head', name: 'Event name', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: sx - 2 * M, size: 6.5 * u * s, name: 'Line-up', color: pal.muted, maxLines: 1 }) : null,
      iconRow(c, [k.date && { icon: 'lucide:calendar', text: k.date }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[], { y: 0, x0: M, x1: sx - M, size: 6 * u * Math.max(s, 0.85), color: pal.ink, iconColor: pal.accent, gap: 6 * u }),
    ],
    { y0: M, y1: H - M, gap: (s) => [3 * u, 3 * u * s, 6 * u * s], anchor: 'middle' },
  );
  const qs = 34 * u;
  const qx = sx + (W - sx - qs) / 2;
  c.rect(qx - 2 * u, H * 0.16 - 2 * u, qs + 4 * u, qs + 4 * u, '#ffffff', 'QR background', { radius: 2 * u });
  c.add({ id: c.nid(), type: 'qr', name: 'QR code', x: qx, y: H * 0.16, w: qs, h: qs, rot: 0, opacity: 1, text: k.web ? `https://${k.web}` : 'TICKET-0001', fg: '#111111', bg: '#ffffff', ecc: 'M' });
  c.text(k.items?.[0] ?? 'No. 0001', { x: sx + 4 * u, y: H * 0.16 + qs + 6 * u, w: W - sx - 8 * u, size: 5 * u, role: 'label', name: 'Ticket number', color: pal.ink, align: 'center', maxLines: 1 });
}
