/**
 * W4-H certificates, ID & name badges, labels & stickers, bookmarks. Original compositions:
 *   certificates h4CertLaurel (laurel medallion, classic), h4CertCourse (credential panel + rosette), h4CertKids (star burst, rainbow edge)
 *   ID           h4BadgeConf (lanyard name badge + role ribbon), h4IdStaff (2 pages: front + back), h4IdStudent (side stripe, code pattern)
 *   labels       h4LabelJar (round scalloped), h4LabelNames (sheet of 6 name labels), h4LabelCandle (arch product label)
 *   bookmarks    h4BookmarkTracker (reading log), h4BookmarkQuote (pattern head + quote), h4BookmarkKids (peeking animal)
 * Small print sizes: text sizes are set in multiples of the preset's minimum font (f = c.minFont).
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as H from './w4h-kit.ts';
import * as D from './w4d-kit.ts';

const { pp, disc, withAlpha, mix, onColor, rectP, T, cell, read } = H;

function sig(c: Ctx, cx: number, y: number, w: number, name: string | undefined, role: string | undefined, ink: string, muted: string) {
  if (!name) return;
  const u = c.u;
  c.rect(cx - w / 2, y, w, 0.12 * u, withAlpha(ink, 0.55), 'Signature line');
  T(c, name, cx - w / 2, y + 1 * u, w, 1.9 * u, ink, 'Signatory', { role: 'head', align: 'center', lines: 1 });
  T(c, role, cx - w / 2, y + 4 * u, w, 1.6 * u, muted, 'Signatory role', { align: 'center', lines: 1 });
}

/* ================= CERTIFICATES ================= */
/* C1. Laurel certificate: thin double frame with corner stars, laurel medallion at top, centred text, two signatures. */
export function h4CertLaurel(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const ink = pal.ink, muted = pal.muted, acc = read(pal.accent, [pal.bg, pal.bg2], 3.2), accT = read(pal.accent, [pal.bg, pal.bg2], 4.6);
  c.bg(lin(180, pal.bg, pal.bg2));
  H.box(c, 4 * u, 4 * u, W - 8 * u, Hh - 8 * u, acc, 0, 'Frame', 0.5);
  H.box(c, 5.6 * u, 5.6 * u, W - 11.2 * u, Hh - 11.2 * u, withAlpha(acc, 0.5), 0, 'Inner frame', 0.12);
  let st = '';
  for (const [x, y] of [[5.6, 5.6], [W / u - 5.6, 5.6], [5.6, Hh / u - 5.6], [W / u - 5.6, Hh / u - 5.6]]) st += pp(H.starPts(x! * u, y! * u, 2.2 * u, 5, 0.45));
  c.path(0, 0, W, Hh, st, acc, 'Corner stars');
  const cx = W / 2, cy = 21 * u, R = 10 * u;
  const g = D.greens(pal.dark);
  c.path(0, 0, W, Hh, D.wreathRing(cx, cy, R, 22, 3.4 * u, 1.3 * u, 9, 13), pal.dark ? g.leaf : mix(acc, '#5f7f5b', 0.5), 'Laurel');
  c.circle(cx, cy, R * 0.66, acc, 'Medallion');
  c.icon(k.icon ?? 'lucide:award', cx - R * 0.36, cy - R * 0.36, R * 0.72, onColor(acc), 'Medallion icon');
  H.stack(c, W * 0.14, W * 0.72, 34 * u, Hh - 26 * u, [
    { s: k.brand, size: 2 * u, role: 'label', color: muted, name: 'Organisation', lines: 1 },
    { s: k.kicker, size: 2.2 * u, role: 'label', color: accT, name: 'Kicker', lines: 1, gap: 2 },
    { s: k.head, size: 7 * u, face: D.headFace(c, k), color: ink, name: 'Title', lines: 2, gap: 0.8 },
    { s: k.sub, size: 2.2 * u, color: muted, name: 'Presented to', lines: 1, gap: 2.6 },
    { s: k.name, size: 7.4 * u, face: D.scriptFace(c, k), color: ink, name: 'Recipient', lines: 1, gap: 0.8 },
    { s: k.body, size: 2.1 * u, color: muted, name: 'Description', lines: 3, gap: 1.6 },
  ], { anchor: 'middle' });
  sig(c, W * 0.28, Hh - 19 * u, 40 * u, k.labels?.sig1, k.labels?.sig1r, ink, muted);
  sig(c, W * 0.72, Hh - 19 * u, 40 * u, k.labels?.sig2 ?? k.date, k.labels?.sig2r ?? (k.date ? 'Date' : undefined), ink, muted);
}

/* C2. Course certificate: white content area left, colour credential panel right with rosette, hours and ID. */
export function h4CertCourse(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k);
  c.bg(I.paper);
  const pw = W * 0.3, px = W - pw;
  c.rect(px, 0, pw, Hh, I.band, 'Credential panel');
  c.path(px, 0, pw, Hh, H.shapesField(pw, Hh, c.r, 16, 3 * u, { x: pw * 0.15, y: Hh * 0.2, w: pw * 0.7, h: Hh * 0.6 }), withAlpha(I.onBand, 0.12), 'Panel shapes');
  const ss = pw * 0.52, sx = px + (pw - ss) / 2, sy = 14 * u;
  const rs = D.rosetteSeal(ss, ss * 1.32, 30);
  c.path(sx, sy, ss, ss * 1.32, rs.tails, mix(I.band2, '#000000', 0.15), 'Rosette tails');
  c.path(sx, sy, ss, ss * 1.32, rs.outer, I.band2, 'Rosette');
  c.path(sx, sy, ss, ss * 1.32, rs.inner, '#ffffff', 'Rosette centre');
  cell(c, k.labels?.seal ?? 'Certified', sx + ss * 0.18, sy + ss * 0.3, ss * 0.64, ss * 0.4, 2 * u, H.read(I.ink, '#ffffff', 7), 'Seal text', { role: 'label', align: 'center', lines: 2 });
  const facts: [string, string | undefined][] = [['Course length', k.labels?.hours], ['Completed', k.date], ['Certificate ID', k.labels?.id]];
  facts.filter(([, v]) => v).forEach(([a, b], i) => {
    const y = Hh * 0.6 + i * 8 * u;
    T(c, a, px + 4 * u, y, pw - 8 * u, 1.6 * u, I.onBand, 'Fact label', { role: 'label', lines: 1 });
    T(c, b, px + 4 * u, y + 2.6 * u, pw - 8 * u, 2.2 * u, I.onBand, 'Fact value', { role: 'head', lines: 1 });
  });
  const x = 10 * u, w = px - 18 * u;
  H.badge(c, x, 10 * u, 8 * u, I.band, I.onBand, k.icon ?? 'lucide:graduation-cap', 'Logo', 'square');
  T(c, k.brand, x + 10.5 * u, 12.4 * u, w - 10.5 * u, 2.2 * u, I.ink, 'Organisation', { role: 'head', lines: 1 });
  H.stack(c, x, w, 24 * u, Hh - 26 * u, [
    { s: k.kicker ?? 'Certificate of completion', size: 2.2 * u, role: 'label', color: I.accT, name: 'Kicker', lines: 1 },
    { s: k.sub, size: 2.2 * u, color: I.muted, name: 'Presented to', lines: 1, gap: 4 },
    { s: k.name, size: 7 * u, role: 'head', color: I.ink, name: 'Recipient', lines: 1, gap: 0.6 },
    (kk: number) => [c.rect(x, 0, 24 * u * kk, 0.6 * u, I.band, 'Name rule')],
    { s: k.head, size: 3.6 * u, role: 'head', color: I.ink, name: 'Course', lines: 2, gap: 3 },
    { s: k.body, size: 2 * u, color: I.muted, name: 'Description', lines: 3, gap: 1.4 },
  ], { align: 'left', anchor: 'middle' });
  const sy0 = Hh - 18 * u;
  [[k.labels?.sig1, k.labels?.sig1r], [k.labels?.sig2, k.labels?.sig2r]].forEach(([n, r], i) => {
    if (!n) return;
    const sx0 = x + i * (w / 2 + 2 * u), sw = w / 2 - 6 * u;
    T(c, n, sx0, sy0 - 5 * u, sw, 3.4 * u, I.ink, 'Signature', { face: H.faceOf('great-vibes', 400), lines: 1 });
    c.rect(sx0, sy0, sw, 0.12 * u, I.line, 'Signature line');
    T(c, `${n} · ${r ?? ''}`, sx0, sy0 + 1 * u, sw, 1.5 * u, I.muted, 'Signatory', { lines: 1 });
  });
}

/* C3. Kids certificate: rainbow stripe edge, star burst behind the title, stars confetti, playful fonts. */
export function h4CertKids(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c;
  const I = H.inks(c, k);
  c.bg('#ffffff');
  const cols = ['#ef476f', '#f78c6b', '#ffd166', '#06d6a0', '#118ab2', '#7b5ea7'];
  cols.forEach((col, i) => c.rect(0, i * (Hh / cols.length), 3.2 * u, Hh / cols.length, col, 'Rainbow edge'));
  cols.forEach((col, i) => c.rect(W - 3.2 * u, i * (Hh / cols.length), 3.2 * u, Hh / cols.length, cols[cols.length - 1 - i]!, 'Rainbow edge'));
  c.path(0, 0, W, Hh, H.shapesField(W, Hh, c.r, 40, 2.4 * u, { x: W * 0.12, y: Hh * 0.1, w: W * 0.76, h: Hh * 0.8 }), withAlpha(pal.dark ? pal.accent : pal.accent, 0.35), 'Confetti');
  const r = 16 * u, cx = W / 2, cy = 24 * u;
  c.path(cx - r, cy - r, 2 * r, 2 * r, pp(H.starPts(r, r, r, 16, 0.78)), '#ffd166', 'Star burst');
  c.path(cx - r * 0.55, cy - r * 0.55, r * 1.1, r * 1.1, pp(H.starPts(r * 0.55, r * 0.58, r * 0.55, 5, 0.45)), '#ffffff', 'Big star');
  c.icon(k.icon ?? 'noto:trophy', cx - r * 0.3, cy - r * 0.28, r * 0.6, I.ink, 'Award picture');
  const hf = H.faceOf(k.labels?.hf ?? 'fredoka', 700);
  H.stack(c, W * 0.12, W * 0.76, cy + r + 2 * u, Hh - 22 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: I.accT, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, face: hf, color: I.ink, name: 'Title', lines: 2, gap: 0.6 },
    { s: k.sub, size: 2.2 * u, color: I.muted, name: 'Presented to', lines: 1, gap: 1.6 },
    { s: k.name, size: 6.6 * u, face: H.faceOf('pacifico', 400), color: I.ink, name: 'Recipient', lines: 1, gap: 0.6 },
    { s: k.body, size: 2.1 * u, color: I.muted, name: 'Description', lines: 2, gap: 1.2 },
  ], { anchor: 'middle' });
  sig(c, W * 0.3, Hh - 15 * u, 36 * u, k.labels?.sig1, k.labels?.sig1r, I.ink, I.muted);
  sig(c, W * 0.7, Hh - 15 * u, 36 * u, k.date, 'Date', I.ink, I.muted);
}

/* ================= ID & NAME BADGES ================= */
/* I1. Conference badge: lanyard slot, event header, big first name, last name, company, coloured role ribbon. */
export function h4BadgeConf(c: Ctx, k: Copy) {
  const { W, H: Hh, pal } = c, f = c.minFont, I = H.inks(c, k);
  c.bg(I.paper);
  const hh0 = Hh * 0.3;
  c.rect(0, 0, W, hh0, I.band, 'Header');
  c.path(0, 0, W, hh0, H.shapesField(W, hh0, c.r, 14, f * 1.2), withAlpha(I.onBand, 0.14), 'Header shapes');
  c.rect(W / 2 - f * 2.4, f * 0.9, f * 4.8, f * 0.9, I.paper, 'Lanyard slot', { radius: f * 0.45 });
  T(c, k.kicker, f, f * 2.6, W - 2 * f, f, I.onBand, 'Event', { role: 'label', align: 'center', lines: 1 });
  T(c, k.head, f, f * 4, W - 2 * f, f * 1.6, I.onBand, 'Event name', { role: 'head', align: 'center', lines: 2 });
  const [first, ...rest] = (k.name ?? '').split(' ');
  H.stack(c, f * 0.8, W - f * 1.6, hh0 + f, Hh * 0.8, [
    { s: first, size: f * 3.2, role: 'head', color: I.ink, name: 'First name', lines: 1 },
    { s: rest.join(' '), size: f * 1.5, color: I.ink, name: 'Last name', lines: 1, gap: 0 },
    { s: k.role, size: f, color: I.muted, name: 'Job title', lines: 2, gap: 2 },
    { s: k.brand, size: f * 1.1, role: 'head', color: I.accT, name: 'Company', lines: 2, gap: 0.6 },
  ], { anchor: 'middle' });
  const rib = k.labels?.ribbon ?? 'Attendee', rc = pal.dark ? pal.accent : I.band2;
  c.rect(0, Hh * 0.84, W, Hh * 0.16, rc, 'Role ribbon');
  cell(c, rib, 0, Hh * 0.84, W, Hh * 0.16, f * 1.3, onColor(rc), 'Role', { role: 'label', align: 'center', lines: 1, ls: 0.2 });
}

/* I2. Staff ID card (front + back): logo band, photo slot, name/role, ID no., barcode; back with terms + return address. */
export function h4IdStaff(c: Ctx, k: Copy) {
  const { W, H: Hh } = c, f = c.minFont, I = H.inks(c, k);
  c.page.name = 'Front';
  c.bg(I.paper);
  c.path(0, 0, W, Hh * 0.42, pp([[0, 0], [W, 0], [W, Hh * 0.3], [0, Hh * 0.42]]), I.band, 'Header slant');
  H.badge(c, f * 0.8, f * 0.8, f * 1.8, '#ffffff', I.band, k.icon ?? 'lucide:building', 'Logo', 'circle');
  T(c, k.brand, f * 3, f * 0.9, W - f * 3.8, f, I.onBand, 'Company', { role: 'head', lines: 2 });
  const ps = W * 0.46;
  c.circle(W / 2, Hh * 0.38, ps / 2 + f * 0.25, '#ffffff', 'Photo ring');
  c.photo(W / 2 - ps / 2, Hh * 0.38 - ps / 2, ps, ps, 'circle', undefined, {}, 'none');
  H.stack(c, f * 0.6, W - f * 1.2, Hh * 0.38 + ps / 2 + f * 0.6, Hh * 0.86, [
    { s: k.name, size: f * 1.5, role: 'head', color: I.ink, name: 'Name', lines: 2 },
    { s: k.role, size: f * 1.05, color: I.accT, name: 'Job title', lines: 1, gap: 0.4 },
    { s: k.labels?.id ? `ID ${k.labels.id}` : undefined, size: f, role: 'label', color: I.muted, name: 'ID number', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  c.path(f, Hh * 0.88, W - 2 * f, Hh * 0.07, D.barcodeD(W - 2 * f, Hh * 0.07, c.r), I.ink, 'Barcode');
  c.newPage('Back');
  c.bg(I.soft);
  c.rect(0, 0, W, f * 0.6, I.band, 'Top stripe');
  T(c, 'If found, please return to', f, f * 2, W - 2 * f, f, I.muted, 'Return label', { role: 'label', lines: 2 });
  T(c, [k.brand, k.place, k.phone].filter(Boolean).join('\n'), f, f * 4.6, W - 2 * f, f, I.ink, 'Return address', { lines: 5, lineH: 1.35 });
  T(c, k.note ?? 'This card remains the property of the company and must be shown on request.', f, Hh * 0.55, W - 2 * f, f, I.muted, 'Terms', { lines: 5 });
  T(c, k.labels?.valid ? `Valid until ${k.labels.valid}` : '', f, Hh - f * 3, W - 2 * f, f, I.ink, 'Valid until', { role: 'head', lines: 1 });
}

/* I3. Student card: vertical colour stripe with school name, rounded photo, field rows, decorative code pattern. */
export function h4IdStudent(c: Ctx, k: Copy) {
  const { W, H: Hh, pal } = c, f = c.minFont, I = H.inks(c, k);
  c.bg(I.paper);
  const sw = W * 0.2;
  c.rect(0, 0, sw, Hh, I.band, 'Side stripe');
  const st = T(c, k.brand, 0, 0, Hh * 0.8, f * 1.05, I.onBand, 'School', { role: 'head', align: 'center', lines: 1 });
  st.rot = -90; st.x = Math.round(sw / 2 - st.w / 2); st.y = Math.round(Hh / 2 - st.h / 2);
  c.overlapOk.add(st.id);
  const x = sw + f * 0.7, w = W - x - f * 0.7;
  T(c, k.kicker ?? 'Student ID', x, f * 0.8, w, f, I.accT, 'Card type', { role: 'label', lines: 1 });
  c.photo(x, f * 2.6, w * 0.62, w * 0.74, 'rounded', undefined, { radius: f * 0.5 } as never, 'none');
  let y = f * 2.6 + w * 0.74 + f * 0.7;
  const nt = T(c, k.name, x, y, w, f * 1.25, I.ink, 'Name', { role: 'head', lines: 2 });
  y = nt.y + nt.h + f * 0.5;
  ([['Grade', k.labels?.grade], ['ID', k.labels?.id], ['Valid', k.labels?.valid]] as [string, string | undefined][]).filter(([, v]) => v).forEach(([a, b]) => {
    T(c, a, x, y, w * 0.4, f, I.muted, 'Field label', { lines: 1 });
    T(c, b, x + w * 0.38, y, w * 0.62, f, I.ink, 'Field value', { role: 'head', lines: 1 });
    y += f * 1.45;
  });
  const qs = Math.min(w * 0.42, Hh - y - f * 0.8), qx = W - f * 0.7 - qs, qy = Hh - f * 0.7 - qs;
  if (qs > f * 2) {
    let d = '';
    const n = 9, cs = qs / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const corner = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
      if (corner ? !(i % 6 === 1 && j % 6 === 1) && (i % 6 !== 1 || j % 6 !== 1) && !((i === 1 || i === 7) && (j === 1 || j === 7)) : c.r() > 0.5) d += pp(rectP(i * cs, j * cs, cs, cs));
    }
    c.path(qx, qy, qs, qs, d, I.ink, 'Code pattern');
  }
  void pal;
}

/* ================= LABELS & STICKERS ================= */
/* L1. Round jar label: scalloped edge, ring, brand, big product name, flavour notes, weight. */
export function h4LabelJar(c: Ctx, k: Copy) {
  const { W, H: Hh, pal } = c, f = c.minFont;
  c.bg('#ffffff');
  const R = W * 0.48, cx = W / 2, cy = Hh / 2;
  const fill = pal.dark ? pal.bg : pal.accent, on = pal.dark ? pal.ink : pal.onAccent;
  c.path(0, 0, W, Hh, D.scallopDisc(cx, cy, R, 28, 0.035), fill, 'Scalloped label');
  c.circle(cx, cy, R * 0.86, { t: 'none' } as never, 'Inner ring', { stroke: { c: withAlpha(on, 0.7), w: f * 0.12, dash: [f * 0.3, f * 0.25] } });
  c.circle(cx, cy, R * 0.74, pal.dark ? pal.surface : mix(fill, '#ffffff', 0.12), 'Centre disc');
  c.icon(k.icon ?? 'noto:honey-pot', cx - f * 1.6, cy - R * 0.62, f * 3.2, on, 'Label icon');
  H.stack(c, cx - R * 0.62, R * 1.24, cy - R * 0.32, cy + R * 0.58, [
    { s: k.brand, size: f * 1.05, role: 'label', color: on, name: 'Brand', lines: 1 },
    { s: k.head, size: f * 3, role: 'head', color: on, name: 'Product', lines: 2, gap: 0.6 },
    { s: k.sub, size: f * 1.05, color: on, name: 'Notes', lines: 2, gap: 0.8 },
    { s: k.labels?.weight, size: f * 1.1, role: 'head', color: on, name: 'Weight', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
}

/* L2. Name labels sheet: 6 rounded labels (2 × 3) with a picture, "belongs to" line and name. */
export function h4LabelNames(c: Ctx, k: Copy) {
  const { W, H: Hh } = c, f = c.minFont, I = H.inks(c, k);
  c.bg('#ffffff');
  const gap = f * 0.5, m = f * 0.6, cw = W - 2 * m, ch = (Hh - 2 * m - 5 * gap) / 6;
  const icons = k.icons ?? ['noto:star'];
  const cols = [I.band, I.band2, I.soft2];
  for (let i = 0; i < 6; i++) {
    const x = m, y = m + i * (ch + gap), col = cols[i % 3]!, on = onColor(col);
    c.rect(x, y, cw, ch, col, 'Name label', { radius: ch * 0.2 });
    c.circle(x + ch * 0.5, y + ch / 2, ch * 0.34, '#ffffff', 'Picture circle');
    c.icon(icons[i % icons.length]!, x + ch * 0.27, y + ch * 0.27, ch * 0.46, I.ink, 'Picture');
    const tx = x + ch * 1.05, tw = cw - ch * 1.25;
    T(c, k.kicker ?? 'This belongs to', tx, y + ch * 0.08, tw, f, on, 'Belongs to', { role: 'label', lines: 1 });
    cell(c, k.name, tx, y + ch * 0.44, tw, ch * 0.5, f * 1.5, on, 'Name', { role: 'head', lines: 1 });
  }
}

/* L3. Candle / product label: arch-top panel, brand, scent name, notes, burn time, weight line. */
export function h4LabelCandle(c: Ctx, k: Copy) {
  const { W, H: Hh, pal } = c, f = c.minFont;
  const bg = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.3), ink = pal.dark ? pal.ink : pal.ink, acc = read(pal.accent, bg, 4.6);
  c.bg(bg);
  const pw = W * 0.62, px = (W - pw) / 2, py = Hh * 0.08, ph = Hh * 0.84;
  c.path(px, py, pw, ph, `M0 ${ph}V${pw / 2}A${pw / 2} ${pw / 2} 0 0 1 ${pw} ${pw / 2}V${ph}Z`, pal.dark ? pal.surface : '#ffffff', 'Arch panel', { stroke: { c: acc, w: f * 0.1 } });
  let sp = '';
  for (let i = 0; i < 3; i++) sp += pp(H.starPts(W / 2 + (i - 1) * f * 1.4, py + f * 2.6, f * (i === 1 ? 0.55 : 0.35), 4, 0.35));
  c.path(0, 0, W, Hh, sp, acc, 'Sparkles');
  const innerInk = pal.dark ? pal.ink : ink;
  H.stack(c, px + f * 0.8, pw - f * 1.6, py + f * 4, py + ph - f, [
    { s: k.brand, size: f * 1.05, role: 'label', color: acc, name: 'Brand', lines: 1 },
    { s: k.head, size: f * 3.6, face: D.headFace(c, k), color: innerInk, name: 'Scent', lines: 3, gap: 0.8 },
    (kk: number) => [c.rect(W / 2 - f * 1.5 * kk, 0, f * 3 * kk, f * 0.08, acc, 'Divider')],
    { s: k.sub, size: f * 1.35, color: pal.dark ? pal.muted : pal.muted, name: 'Notes', lines: 3, gap: 0.8 },
    { s: k.labels?.burn, size: f, role: 'label', color: innerInk, name: 'Burn time', lines: 1, gap: 1.2 },
    { s: k.labels?.weight, size: f, color: pal.dark ? pal.muted : pal.muted, name: 'Weight', lines: 1, gap: 0.4 },
  ], { anchor: 'middle' });
}

/* ================= BOOKMARKS ================= */
/* B1. Reading tracker bookmark: tassel hole, title, numbered circles to colour, book title lines. */
export function h4BookmarkTracker(c: Ctx, k: Copy) {
  const { W, H: Hh } = c, f = c.minFont, I = H.inks(c, k);
  c.bg(I.paper);
  c.rect(0, 0, W, Hh * 0.17, I.band, 'Header');
  c.circle(W / 2, f * 1.2, f * 0.45, I.paper, 'Tassel hole');
  T(c, k.kicker, f * 0.5, f * 2.4, W - f, f, I.onBand, 'Kicker', { role: 'label', align: 'center', lines: 1 });
  T(c, k.head, f * 0.5, f * 4, W - f, f * 1.6, I.onBand, 'Title', { role: 'head', align: 'center', lines: 2, maxH: Hh * 0.17 - f * 4.2 });
  const n = Number(k.labels?.n ?? 30), cols = 5, cs = (W - f * 1.2) / cols, top = Hh * 0.2;
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const x = f * 0.6 + (i % cols) * cs + cs / 2, y = top + Math.floor(i / cols) * cs + cs / 2;
    c.circle(x, y, cs * 0.4, { t: 'none' } as never, 'Tracker circle', { stroke: { c: I.acc, w: f * 0.08 } });
    cell(c, String(i + 1), x - cs * 0.4, y - cs * 0.4, cs * 0.8, cs * 0.8, f, I.muted, 'Tracker number', { align: 'center', lines: 1 });
  }
  let y = top + rows * cs + f;
  T(c, k.labels?.listHead ?? 'Books I read', f * 0.6, y, W - f * 1.2, f, I.accT, 'List title', { role: 'label', lines: 1 });
  y += f * 2.2;
  const nl = Math.max(1, Math.floor((Hh - f * 2.6 - y) / (f * 1.7)));
  H.rules(c, f * 0.6, y, W - f * 1.2, nl, f * 1.7, I.line, 0.5);
  T(c, k.brand, f * 0.5, Hh - f * 1.6, W - f, f, I.muted, 'Footer', { align: 'center', lines: 1 });
}

/* B2. Quote bookmark: geometric pattern head, tassel hole, large quote, author, small brand. */
export function h4BookmarkQuote(c: Ctx, k: Copy) {
  const { W, H: Hh, pal } = c, f = c.minFont;
  const bg = pal.dark ? pal.bg : pal.bg, ink = pal.ink, acc = read(pal.accent, bg, 4.6);
  c.bg(bg);
  const cell0 = W / 4, ph = cell0 * Math.round((Hh * 0.3) / cell0);
  let d = '', d2 = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j * cell0 < ph; j++) {
    const x = i * cell0, y = j * cell0, q = (i + j) % 4;
    if (q === 0) d += disc(x + cell0 / 2, y + cell0 / 2, cell0 * 0.4, 20);
    else if (q === 1) d2 += pp([[x, y + cell0], [x + cell0, y + cell0], [x + cell0, y]]);
    else if (q === 2) d += disc(x + cell0 / 2, y + cell0 / 2, cell0 * 0.22, 16);
    else d2 += pp(rectP(x + cell0 * 0.2, y + cell0 * 0.2, cell0 * 0.6, cell0 * 0.6));
  }
  c.rect(0, 0, W, ph, pal.dark ? pal.surface : pal.accent, 'Pattern base');
  c.path(0, 0, W, ph, d, withAlpha(pal.dark ? pal.accent : pal.onAccent, 0.35), 'Pattern circles');
  c.path(0, 0, W, ph, d2, withAlpha(pal.dark ? pal.accent2 : pal.accent2, 0.85), 'Pattern shapes');
  c.circle(W / 2, f * 1.3, f * 0.5, bg, 'Tassel hole');
  H.stack(c, f * 0.7, W - f * 1.4, ph + f, Hh - f * 3, [
    { s: '“', size: f * 4, role: 'head', color: acc, name: 'Quote mark', lines: 1 },
    { s: k.quote, size: f * 1.6, face: D.headFace(c, k), color: ink, name: 'Quote', lines: 9, gap: -1 },
    { s: k.author, size: f, role: 'label', color: acc, name: 'Author', lines: 2, gap: 1.4 },
  ], { anchor: 'middle' });
  for (const o of c.page.objects) if (o.name === 'Quote mark') c.overlapOk.add(o.id);
  T(c, k.brand, f * 0.5, Hh - f * 1.8, W - f, f, pal.muted, 'Brand', { align: 'center', lines: 1 });
}

/* B3. Kids bookmark: animal peeking over a hill, "this book belongs to", reading stars, colour stripe bottom. */
export function h4BookmarkKids(c: Ctx, k: Copy) {
  const { W, H: Hh } = c, f = c.minFont, I = H.inks(c, k);
  c.bg(I.soft2);
  c.circle(W / 2, f * 1.2, f * 0.45, '#ffffff', 'Tassel hole');
  const is = W * 0.66;
  c.icon(k.icon ?? 'noto:fox', (W - is) / 2, f * 2.4, is, I.ink, 'Animal');
  c.path(0, f * 2.4 + is * 0.72, W, Hh, H.waveBand(W, Hh, f * 0.5, 1.2) , '#ffffff', 'Hill');
  let y = f * 2.4 + is * 0.72 + f * 2;
  const ht = T(c, k.head, f * 0.6, y, W - f * 1.2, f * 2, I.ink, 'Title', { role: 'head', align: 'center', lines: 3 });
  y = ht.y + ht.h + f;
  T(c, k.kicker ?? 'This book belongs to', f * 0.6, y, W - f * 1.2, f, I.muted, 'Belongs to', { align: 'center', lines: 2 });
  y += f * 5;
  c.rect(f, y, W - 2 * f, f * 0.1, I.ink, 'Name line');
  y = Math.max(y + f * 2, Hh - f * 12);
  T(c, k.labels?.rate ?? 'I rate this book', f * 0.6, y, W - f * 1.2, f, I.accT, 'Rating label', { role: 'label', align: 'center', lines: 1 });
  let d = '';
  const ss = (W - f * 2) / 5;
  for (let i = 0; i < 5; i++) d += pp(H.starPts(f + ss * (i + 0.5), y + f * 2.6, ss * 0.42, 5, 0.45));
  c.path(0, 0, W, Hh, d, { t: 'none' } as never, 'Rating stars', { stroke: { c: I.acc, w: f * 0.1, join: 'round' } });
  const cols = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'];
  cols.forEach((col, i) => c.rect(0, Hh - f * 2.4 + i * f * 0.6, W, f * 0.6, col, 'Colour stripe'));
  T(c, k.brand, f * 0.4, Hh - f * 4.2, W - f * 0.8, f, I.muted, 'Footer', { align: 'center', lines: 1 });
}
