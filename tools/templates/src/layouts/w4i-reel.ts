/** W4-I vertical creator covers (Reels / Shorts / TikTok-style), highlight cover sets and event countdowns. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/* 29. Reel cover: full-bleed photo, title lines on staggered white boxes in the safe zone, part chip, handle. */
export function i4ReelCover(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.ink);
  if (!c.photoBg(0, 0, W, H, k.labels?.photo)) K.ph(c, 0, 0, W, H, 'none', k.labels?.photo);
  c.rect(0, H * 0.55, W, H * 0.45, lin(180, withAlpha('#000000', 0), withAlpha('#000000', 0.6)), 'Bottom scrim');
  const M = 8 * u;
  if (k.kicker) K.chip(c, k.kicker, M, H * 0.14, 3.2 * u, pal.accent, pal.onAccent, 'left', 'Part chip');
  const ls = (k.head ?? '').split('|');
  const y0 = H * 0.36;
  let y = y0;
  ls.forEach((l, i) => {
    const t = c.text(l, { x: M + (i % 2) * 4 * u, y, w: W - 2 * M - 4 * u, size: 9 * u, role: 'head', name: 'Title line', color: '#121212', maxLines: 1, lineH: 1.05 });
    c.hug(t, 0);
    t.bgBox = { c: i === ls.length - 1 ? pal.accent2 : '#ffffff', pad: 1.6 * u, radius: 1 * u };
    if (i === ls.length - 1) t.fill = { t: 'solid', c: K.on(pal.accent2) };
    y += t.h + 3.6 * u;
  });
  if (k.sub) c.text(k.sub, { x: M, y: y + 2 * u, w: W - 2 * M, size: 3.6 * u, name: 'Subtitle', color: '#ffffff', maxLines: 2, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 1 * u, radius: 0.8 * u } } });
  if (k.handle) c.text(k.handle, { x: M, y: H * 0.8, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Handle', color: '#ffffff', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.5), pad: 0.8 * u, radius: 0.6 * u } } });
}

/* 30. Series cover: giant episode number (solid over outline), vertical series name, title and icon. */
export function i4ReelSeries(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 8 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  const num = k.labels?.ep ?? '01';
  const ny = F.tall ? H * 0.16 : M;
  const size = F.tall ? 62 * u : 44 * u;
  const back = c.text(num, { x: M + 2.4 * u, y: ny + 2.4 * u, w: W - 2 * M, size, role: 'num', name: 'Episode outline', color: pal.bg, maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: pal.accent2, w: 0.5 * u } } });
  const front = c.text(num, { x: M, y: ny, w: W - 2 * M, size, role: 'num', name: 'Episode number', color: pal.accent, maxLines: 1, lineH: 0.9 });
  c.overlapOk.add(back.id); c.overlapOk.add(front.id);
  const sr = c.text(k.kicker ?? 'SERIES', { x: 0, y: 0, w: H * 0.5, size: 3 * u, role: 'label', name: 'Series name', color: pal.muted, maxLines: 1, ls: 0.3 });
  sr.rot = -90; sr.y = H * 0.5 - sr.h / 2;
  sr.x = Math.round((-sr.w / 2 + 4 * u) * 100) / 100;
  c.overlapOk.add(sr.id);
  const y0 = front.y + front.h + 4 * u;
  K.lines(c, M, W - 2 * M, y0, F.tall ? H * 0.78 : H - M, [
    { s: k.head, size: (F.tall ? 10 : 7.6) * u, role: 'head', color: pal.ink, lines: 4, name: 'Title' },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Subtitle' },
  ], { anchor: 'top', gap: 2 * u, extra: () => (k.icon ? [c.icon(k.icon, M, 0, 9 * u, pal.accent, 'Topic icon')] : []) });
  if (k.handle && F.tall) K.label(c, k.handle, M, H * 0.84, 3 * u, pal.ink, 'left', W - 2 * M, 'Handle');
}

/* 31. Tips cover: photo on top, three tilted caption stickers stacked below. items: tips */
export function i4ReelTips(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  const ph = F.tall ? H * 0.42 : H * 0.4;
  K.ph(c, 0, 0, W, ph, 'none', k.labels?.photo);
  c.path(0, ph - 5 * u, W, 10 * u, K.waveRibbonD(W, 5 * u, 1.6 * u, W / 2, 6 * u), pal.bg, 'Wave edge');
  const hy = ph + 4 * u;
  const head = K.lines(c, M, W - 2 * M, hy, hy + (F.tall ? 26 : 20) * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7) * u, role: 'head', color: pal.ink, lines: 2, name: 'Title' },
  ], { anchor: 'top', gap: 1.2 * u });
  const tips = (k.items ?? []).slice(0, 3);
  const cols = [[pal.accent, pal.onAccent], [pal.ink, pal.bg], [pal.accent2, K.on(pal.accent2)]];
  let y = head.bottom + 4 * u;
  const y1 = H - M - (k.handle ? 6 : 0) * u, avail = (y1 - y) / Math.max(1, tips.length);
  tips.forEach((t, i) => {
    const rot = i % 2 ? 2.5 : -2.5, [bg, fg] = cols[i]!;
    const x = M + (i % 2 ? 8 : 0) * u, w = W - 2 * M - 8 * u;
    const tx = c.text(`${i + 1}. ${t}`, { x: x + 3 * u, y: y + 2.2 * u, w: w - 6 * u, size: (F.tall ? 4.2 : 3.4) * u, role: 'head', name: 'Tip', color: fg!, maxLines: 2, maxH: avail - 7 * u });
    const bh = tx.h + 4.4 * u;
    const box = c.rect(x, y, w, bh, bg!, 'Tip sticker', { radius: 1.4 * u, rot, shadow: K.soft(c, 0.2, 0.6, 2) });
    c.drop(box); c.page.objects.splice(c.page.objects.indexOf(tx), 0, box);
    tx.rot = rot;
    y += Math.max(bh + 3 * u, avail * 0.92);
  });
  if (k.handle) K.label(c, k.handle, W / 2, H - M - 3 * u, 2.8 * u, pal.muted, 'center', W - 2 * M, 'Handle');
}

/* 32. POV cover: "POV:" label, chat bubbles alternating sides, typing dots. items: messages (prefix "> " = right side) */
export function i4ReelPov(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(165, pal.bg, pal.bg2));
  c.circle(W * 0.9, H * 0.12, W * 0.35, withAlpha(pal.accent2, 0.25), 'Soft glow');
  const top = K.lines(c, M, W - 2 * M, F.tall ? H * 0.18 : M, F.tall ? H * 0.4 : H * 0.36, [
    { s: k.kicker ?? 'POV:', size: (F.tall ? 14 : 10) * u, role: 'num', color: pal.accent, lines: 1, name: 'POV label' },
    { s: k.head, size: (F.tall ? 8.4 : 5.6) * u, role: 'head', color: pal.ink, lines: 3, name: 'Title' },
  ], { anchor: 'top', gap: 1.4 * u });
  const msgs = (k.items ?? []).slice(0, F.tall ? 5 : 4);
  let y = top.bottom + 5 * u;
  for (const m0 of msgs) {
    const right = m0.startsWith('> ');
    const m = m0.replace(/^> /, '');
    const bw = W * 0.74;
    const t = c.text(m, { x: 0, y: 0, w: bw - 6 * u, size: (F.tall ? 5.2 : 3.6) * u, name: 'Message', color: right ? pal.onAccent : pal.ink, maxLines: 3 });
    c.hug(t, 0);
    const w = t.w + 6 * u, h = t.h + 4 * u, x = right ? W - M - w : M;
    const b = c.path(x, y, w, h * 1.22, K.bubbleD(w, h * 1.22, 3 * u, right ? 'r' : 'l'), right ? pal.accent : pal.surface, 'Chat bubble', { shadow: K.soft(c, 0.08, 0.4, 1.6) });
    c.drop(b); c.page.objects.splice(c.page.objects.indexOf(t), 0, b);
    t.x = x + 3 * u; t.y = y + 2 * u;
    y += h * 1.22 + (F.tall ? 4 : 2.4) * u;
    if (y > H - 22 * u) break;
  }
  c.rect(M, y, 15 * u, 7 * u, pal.surface, 'Typing bubble', { radius: 3.5 * u });
  for (let i = 0; i < 3; i++) c.circle(M + 4 * u + i * 3.5 * u, y + 3.5 * u, 1 * u, withAlpha(pal.ink, 0.45), 'Typing dot');
  if (k.handle) K.label(c, k.handle, W / 2, H - M - (F.tall ? 8 : 3) * u, 2.8 * u, pal.muted, 'center', W - 2 * M, 'Handle');
}

/* 33. Highlight cover set: one story page per item, icon + label inside the circular safe area. items: "Label|icon"; labels.style: ring|blob|solid|arch */
export function i4Highlights(c: Ctx, k: Copy) {
  const items = K.rows(k).slice(0, 8);
  const style = k.labels?.style ?? 'ring';
  items.forEach(([lab, ic], i) => {
    if (i) c.newPage(lab);
    else c.page.name = lab;
    const { W, H, u, pal } = c;
    const cx = W / 2, cy = H / 2, R = W * 0.3;
    const alt = i % 2 === 1;
    const bg = style === 'solid' ? (alt ? pal.accent : pal.ink) : style === 'arch' ? pal.bg2 : pal.bg;
    c.bg(style === 'blob' ? lin(160, pal.bg, pal.bg2) : bg);
    let fg = pal.accent, ink = pal.ink;
    if (style === 'ring') {
      c.path(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4, K.ringD(R * 1.2, R * 1.2, R * 1.2, 1.2 * u), pal.accent, 'Ring');
      c.circle(cx, cy, R, pal.surface, 'Disc');
    } else if (style === 'blob') {
      const n = 9, pts: [number, number][] = [];
      for (let j = 0; j < n; j++) { const a = (j / n) * Math.PI * 2, rr = R * (1.05 + 0.12 * Math.sin(j * 2.3 + i)); pts.push([R * 1.25 + Math.cos(a) * rr, R * 1.25 + Math.sin(a) * rr]); }
      let d = `M${pts[0]![0]} ${pts[0]![1]}`;
      for (let j = 0; j < n; j++) { const p0 = pts[j]!, p1 = pts[(j + 1) % n]!; d += `Q${p0[0]} ${p0[1]} ${(p0[0] + p1[0]) / 2} ${(p0[1] + p1[1]) / 2}`; }
      c.path(cx - R * 1.25, cy - R * 1.25, R * 2.5, R * 2.5, d + 'Z', alt ? pal.accent2 : pal.accent, 'Blob');
      fg = K.on(alt ? pal.accent2 : pal.accent); ink = fg;
    } else if (style === 'solid') {
      fg = alt ? pal.onAccent : pal.bg; ink = fg;
      c.path(cx - R * 1.15, cy - R * 1.15, R * 2.3, R * 2.3, K.ringD(R * 1.15, R * 1.15, R * 1.15, 0.5 * u), withAlpha(fg, 0.5), 'Thin ring');
    } else {
      c.path(cx - R, cy - R * 1.1, R * 2, R * 2.2, `M0 ${R * 2.2}V${R}A${R} ${R} 0 0 1 ${2 * R} ${R}V${R * 2.2}Z`, pal.surface, 'Arch', { shadow: K.soft(c, 0.1, 0.6, 2) });
    }
    if (ic) c.icon(ic, cx - R * 0.42, cy - R * 0.55, R * 0.84, fg, 'Highlight icon');
    if (lab) c.text(lab, { x: cx - R * 0.9, y: cy + R * 0.42, w: R * 1.8, size: 3.2 * u, role: 'label', name: 'Highlight label', color: style === 'ring' || style === 'arch' ? pal.ink : ink, align: 'center', maxLines: 1 });
  });
}

/* 34. Flip-clock countdown: DD HH MM tiles, event title, date line. labels.timer = "03|12|45", labels.units */
export function i4Flip(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.confettiD(W, H, F.tall ? 36 : 24, 1.4 * u, c.r), withAlpha(pal.accent2, 0.45), 'Confetti');
  const parts = (k.labels?.timer ?? '03|12|45').split('|');
  const units = (k.labels?.units ?? 'Days|Hours|Minutes').split('|');
  const top = K.lines(c, M, W - 2 * M, F.tall ? H * 0.12 : M, F.tall ? H * 0.42 : H * 0.42, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
  ], { align: 'center', anchor: 'bottom', gap: 1.4 * u });
  const n = parts.length, g = 3 * u, tw = Math.min((F.sq ? 18 : 24) * u, (W - 2 * M - (n - 1) * g) / n), th = tw * 1.25;
  const x0 = (W - (n * tw + (n - 1) * g)) / 2, ty = top.bottom + 5 * u;
  parts.forEach((v, i) => K.flipTile(c, x0 + i * (tw + g), ty, tw, th, v, units[i], { bg: pal.ink, fg: pal.bg, lab: pal.muted, hinge: pal.bg }));
  K.lines(c, M, W - 2 * M, ty + th + 9 * u, H - M, [
    { s: k.date, size: 3.2 * u, role: 'head', color: pal.ink, lines: 2, name: 'Date' },
    { s: k.place, size: 2.8 * u, color: pal.muted, lines: 2, name: 'Place' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.8 * u, pal.accent, pal.onAccent, 'center')] });
}

/* 35. Tear-off calendar: binder rings, month band, giant day number, torn bottom edge, "days to go". */
export function i4TearCal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.diagStripesD(W, H, 6 * u, 1.6 * u), withAlpha(pal.onAccent, 0.06), 'Stripes');
  const pw = F.sq ? W * 0.5 : W * 0.66, phh = pw * 1.05, px = F.sq ? M : (W - pw) / 2, py = F.sq ? (H - phh) / 2 : F.tall ? H * 0.12 : M + 4 * u;
  c.path(px + 1.2 * u, py + 1.6 * u, pw, phh, K.receiptD(pw, phh, 3 * u), withAlpha('#000000', 0.2), 'Page shadow');
  c.path(px, py, pw, phh, K.receiptD(pw, phh, 3 * u), '#ffffff', 'Calendar page');
  const bandH = phh * 0.22;
  c.rect(px, py, pw, bandH, pal.ink, 'Month band');
  for (let i = 0; i < 2; i++) c.rect(px + pw * (0.28 + i * 0.44) - 1.2 * u, py - 3 * u, 2.4 * u, 6 * u, '#9aa0a6', 'Binder ring', { radius: 1.2 * u });
  const mt = c.text(k.labels?.month ?? 'JUNE', { x: px, y: 0, w: pw, size: bandH * 0.42, role: 'label', name: 'Month', color: pal.bg, align: 'center', maxLines: 1 });
  mt.y = py + (bandH - mt.h) / 2 + 1 * u;
  const dn = c.text(k.labels?.day ?? '14', { x: px, y: 0, w: pw, size: phh * 0.5, role: 'num', name: 'Day', color: '#161616', align: 'center', maxLines: 1, lineH: 1 });
  dn.y = py + bandH + (phh * 0.62 - dn.h) / 2;
  const wd = c.text(k.labels?.weekday ?? 'SATURDAY', { x: px, y: py + phh - 9 * u, w: pw, size: 2.8 * u, role: 'label', name: 'Weekday', color: '#4a4a4a', align: 'center', maxLines: 1 });
  void wd;
  const fg = pal.onAccent;
  const tx = F.sq ? px + pw + 6 * u : M, tw = F.sq ? W - tx - M : W - 2 * M;
  K.lines(c, tx, tw, F.sq ? M : py + phh + 5 * u, H - M, [
    { s: k.kicker, size: (F.tall ? 9 : 7) * u, role: 'num', color: fg, lines: 1, name: 'Days to go' },
    { s: k.head, size: (F.tall ? 7.4 : 5.6) * u, role: 'head', color: fg, lines: 3, name: 'Headline' },
    { s: [k.time, k.place].filter(Boolean).join('  ·  '), size: 2.8 * u, color: fg, lines: 2, name: 'Details' },
  ], { align: F.sq ? 'left' : 'center', anchor: 'middle', gap: 1.6 * u, extra: () => [K.cta(c, k.cta, F.sq ? tx : W / 2, 0, 2.7 * u, fg, pal.accent, F.sq ? 'left' : 'center')] });
}

/* 36. Progress ring: donut showing how much of the wait is over, "3 days left", event details list. labels.pct = "80" */
export function i4RingCount(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const R = F.tall ? W * 0.34 : Math.min(W * 0.26, H * 0.3), cx = F.sq ? M + R : W / 2, cy = F.sq ? H / 2 : F.tall ? H * 0.34 : H * 0.32;
  const pct = Number(k.labels?.pct ?? 80) / 100;
  c.path(cx - R, cy - R, 2 * R, 2 * R, K.ringD(R, R, R, 3.4 * u), withAlpha(pal.ink, 0.1), 'Track');
  c.path(cx - R, cy - R, 2 * R, 2 * R, K.donutD(2 * R, 3.4 * u, 0, Math.PI * 2 * pct), pal.accent, 'Progress');
  K.lines(c, cx - R * 0.7, R * 1.4, cy - R * 0.6, cy + R * 0.6, [
    { s: k.labels?.big ?? '3', size: R * 0.6, role: 'num', color: pal.ink, lines: 1, name: 'Count', lineH: 0.95 },
    { s: k.labels?.unit ?? 'days left', size: 3 * u, role: 'label', color: pal.muted, lines: 1, name: 'Unit' },
  ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
  const tx = F.sq ? cx + R + 6 * u : M, tw = F.sq ? W - tx - M : W - 2 * M;
  const rowsI = (k.items ?? []).slice(0, 3);
  K.lines(c, tx, tw, F.sq ? M : cy + R + 6 * u, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 8 : 6) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
  ], { align: F.sq ? 'left' : 'center', anchor: 'middle', gap: 1.6 * u, extra: () => [
    ...rowsI.map((r) => c.text(r, { x: tx, y: 0, w: tw, size: 3 * u, name: 'Detail', color: pal.ink, maxLines: 2, align: F.sq ? 'left' : 'center' })),
    K.cta(c, k.cta, F.sq ? tx : W / 2, 0, 2.7 * u, pal.accent, pal.onAccent, F.sq ? 'left' : 'center'),
  ] });
}
