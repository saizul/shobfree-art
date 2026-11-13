/**
 * W5-T notices: formal notice with round stamp, caution sign with hazard stripes, schedule change (before → after),
 * maintenance / outage timeline, square social notice, community notice with key-fact tiles. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, on, lab, sp, mix, read, contrast, vmid, bot, foot, items, stripesD, pp, ellPts, r2, onColor, hole, type Th,
} from './w5t-kit.ts';

const ic = (c: Ctx, ref: string | undefined, x: number, y: number, s: number, col: string) => (ref ? c.icon(ref.includes(':') ? ref : `lucide:${ref}`, x, y, s, col, 'Icon') : null);
const paras = (k: Copy) => (k.body ?? '').split('\n').filter(Boolean);
const best = (bg: string) => onColor(bg, '#ffffff', '#111111');

/** Body paragraphs fitted into [y0, y1]. */
function bodyBlock(c: Ctx, t: Th, k: Copy, x: number, w: number, y0: number, y1: number, size: number, col = t.ink, align: 'left' | 'center' = 'left') {
  return vs(c, x, w, y0, y1, paras(k).map((s, i) => ({ s, size, face: t.bf, color: col, name: `Paragraph ${i + 1}`, lines: 10, gap: 1.6 })), { align });
}

/* 1 — formal notice: org lockup, ref/date, NOTICE title, subject, body, signature + stamp */
export function t5NtOfficial(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 8 * u;
  const t = th(c, k);
  box(c, 0, 0, W, 1.4 * u, t.fill, 'Top rule');
  // lockup
  const s = 8 * u;
  c.circle(M + s / 2, M + s / 2, s / 2, t.fill, 'Emblem');
  ic(c, lab(k, 'icon', 'landmark'), M + s * 0.22, M + s * 0.22, s * 0.56, t.onFill);
  const bt = T(c, k.brand, M + s + 2.4 * u, M, W * 0.6, 3 * u, t.ink, { name: 'Organisation', face: t.hf, lines: 1 });
  T(c, k.place, M + s + 2.4 * u, bot(bt) + 0.3 * u, W * 0.6, 1.4 * u, t.mut, { name: 'Address', face: t.bf, lines: 1 });
  let y = M + s + 3 * u;
  hr(c, M, y, W - 2 * M, mix(t.ink, t.bg, 0.7), Math.max(2, 0.1 * u), 'Header rule');
  y += 1.6 * u;
  const ref = T(c, `${lab(k, 'refLabel', 'Ref.')} ${lab(k, 'ref', '—')}`, M, y, W * 0.5, 1.5 * u, t.mut, { name: 'Reference', face: t.lf, lines: 1 });
  T(c, `${lab(k, 'dateLabel', 'Date')}: ${k.date ?? ''}`, W * 0.5, y, W * 0.5 - M, 1.5 * u, t.mut, { name: 'Date', face: t.lf, lines: 1, align: 'right' });
  y = bot(ref) + 5 * u;
  const nt = T(c, lab(k, 'title', 'Notice'), M, y, W - 2 * M, 7 * u, t.acc, { name: 'Notice title', face: t.hf, lines: 1, align: 'center', upper: true, ls: 0.2 });
  hr(c, W / 2 - 22 * u, bot(nt) + 1 * u, 13 * u, t.fill, 0.3 * u, 'Title rule');
  hr(c, W / 2 + 9 * u, bot(nt) + 1 * u, 13 * u, t.fill, 0.3 * u, 'Title rule');
  c.circle(W / 2, bot(nt) + 1 * u, 0.8 * u, t.fill, 'Title dot');
  y = bot(nt) + 5 * u;
  const sj = T(c, `${lab(k, 'subjLabel', 'Subject')}: ${k.head}`, M, y, W - 2 * M, 2.2 * u, t.ink, { name: 'Subject', face: { ...t.bf, weight: 700 }, lines: 3 });
  y = bot(sj) + 3 * u;
  const sigH = 24 * u;
  bodyBlock(c, t, k, M, W - 2 * M, y, H - M - sigH - 6 * u, 2.5 * u);
  // signature + stamp
  const sy = H - M - sigH;
  T(c, k.cta ?? 'By order,', M, sy, W * 0.4, 1.7 * u, t.ink, { name: 'Sign-off', face: t.bf, lines: 1 });
  T(c, lab(k, 'signature', k.name ?? ''), M, sy + 3 * u, W * 0.45, 4 * u, t.acc, { name: 'Signature', face: { font: 'great-vibes', weight: 400, lineH: 1.15, scale: 1.3 }, lines: 1 });
  hr(c, M, sy + 10 * u, W * 0.35, t.ink, Math.max(2, 0.1 * u), 'Signature line');
  const nm = T(c, k.name, M, sy + 11 * u, W * 0.45, 1.8 * u, t.ink, { name: 'Signatory', face: { ...t.bf, weight: 700 }, lines: 1 });
  T(c, k.role, M, bot(nm) + 0.2 * u, W * 0.45, 1.5 * u, t.mut, { name: 'Signatory role', face: t.bf, lines: 2 });
  const R = 9 * u, cx = W - M - R - 2 * u, cy = sy + R + 1 * u;
  const sc = read(t.fill, t.bg, 5);
  c.path(cx - R, cy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 64)) + hole(ellPts(R, R, R - 0.35 * u, R - 0.35 * u, 0, 64)) + pp(ellPts(R, R, R * 0.72, R * 0.72, 0, 64)) + hole(ellPts(R, R, R * 0.72 - 0.25 * u, R * 0.72 - 0.25 * u, 0, 64)), sc, 'Stamp rings', { rot: -12, opacity: 0.85 });
  const st = T(c, lab(k, 'stamp', 'Official'), cx - R * 0.55, cy, R * 1.1, 1.4 * u, sc, { name: 'Stamp text', face: t.lf, lines: 2, align: 'center' });
  vmid(st, cy);

  foot(c, t, k, H - M * 0.6, M, W - M, 1.3 * u);
}

/* 2 — caution sign: hazard stripes, triangle icon, giant headline, detail rows */
export function t5NtCaution(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  const sc = lab(k, 'stripe', '#f4c430'), sh = 7 * u;
  const dk = '#161616';
  box(c, 0, 0, W, sh, sc, 'Stripe base');
  c.path(0, 0, W, sh, stripesD(W, sh, 4 * u), dk, 'Hazard stripes');
  box(c, 0, H - sh, W, sh, sc, 'Stripe base');
  c.path(0, H - sh, W, sh, stripesD(W, sh, 4 * u), dk, 'Hazard stripes');
  const ts = 40 * u, tx = (W - ts) / 2, ty = sh + 8 * u;
  const tf = lab(k, 'triangle', t.fill);
  c.path(tx, ty, ts, ts * 0.88, `M${ts / 2} 0L${ts} ${ts * 0.88}H0Z`, tf, 'Warning triangle', { stroke: { c: tf, w: 1.6 * u, join: 'round' } });
  ic(c, lab(k, 'icon', 'triangle-exclamation-point'), W / 2 - ts * 0.2, ty + ts * 0.34, ts * 0.4, best(tf));
  let y = ty + ts * 0.88 + 5 * u;
  const r = vs(c, M, W - 2 * M, y, y + 46 * u, [
    { s: k.kicker, size: 2.4 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 15 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 2, upper: true, gap: 1 },
    { s: k.sub, size: 3.2 * u, face: t.bf, color: t.mut, name: 'Subheading', lines: 3, gap: 1.4 },
  ], { align: 'center' });
  y = r.bottom + 4 * u;
  const it = items(k);
  const yEnd = H - sh - 12 * u;
  const rh = Math.min(14 * u, (yEnd - y) / Math.max(1, it.length));
  const cw = W * 0.72, cx0 = (W - cw) / 2;
  it.forEach((s, i) => {
    const yy = y + i * rh;
    box(c, cx0, yy, cw, rh - 1.6 * u, t.surf, 'Detail row', 1.4 * u);
    const sInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
    c.circle(cx0 + 4 * u, yy + (rh - 1.6 * u) / 2, 2.6 * u, t.fill, 'Detail icon disc');
    ic(c, s[1] ?? 'info', cx0 + 2.4 * u, yy + (rh - 1.6 * u) / 2 - 1.6 * u, 3.2 * u, best(t.fill));
    const tt = T(c, s[0], cx0 + 8.4 * u, yy, cw - 10 * u, 2.6 * u, sInk, { name: 'Detail', face: t.bf, lines: 2 });
    vmid(tt, yy + (rh - 1.6 * u) / 2);
  });
  const ct = T(c, [k.brand, k.phone].filter(Boolean).join('  ·  '), M, H - sh - 7 * u, W - 2 * M, 1.8 * u, t.mut, { name: 'Contact', face: t.lf, lines: 1, align: 'center' });
  void ct;
}

/* 3 — schedule change: before → after cards, reason, effective date chip */
export function t5NtChange(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 8 * u;
  const t = th(c, k);
  box(c, 0, 0, W, H * 0.34, t.fill, 'Header panel');
  const r = vs(c, M, W - 2 * M, M, H * 0.34 - 10 * u, [
    { s: k.kicker, size: 2.2 * u, face: t.lf, color: t.onFill, name: 'Kicker', lines: 1 },
    { s: k.head, size: 8 * u, face: t.hf, color: t.onFill, name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 2.4 * u, face: t.bf, color: t.onFill, name: 'Subheading', lines: 3, gap: 1.4 },
  ], { anchor: 'middle' });
  void r;
  const it = items(k); // label|old|new
  const cy0 = H * 0.34 - 6 * u, cw = (W - 2 * M - 10 * u) / 2;
  const rows = it.length, rh = Math.min(16 * u, (H * 0.4) / Math.max(1, rows));
  const ch = rows * rh + 9 * u;
  [[lab(k, 'a', 'Before'), false], [lab(k, 'b', 'From now on'), true]].forEach(([s, on2], j) => {
    const x = M + j * (cw + 10 * u);
    const bg = on2 ? t.surf : t.bg;
    box(c, x, cy0, cw, ch, bg, j ? 'New card' : 'Old card', 2 * u, { shadow: { c: '#0f172a24', x: 0, y: 0.6 * u, blur: 2 * u }, ...(j ? { stroke: { c: t.fill, w: 0.35 * u } } : { stroke: { c: mix(t.ink, t.bg, 0.8), w: Math.max(2, 0.12 * u) } }) });
    const ink = contrast(t.ink, bg) >= 5 ? t.ink : best(bg);
    T(c, s as string, x + 3 * u, cy0 + 2.6 * u, cw - 6 * u, 1.8 * u, j ? read(t.acc, bg) : t.mut, { name: 'Card label', face: t.lf, lines: 1 });
    it.forEach((row, i) => {
      const yy = cy0 + 7 * u + i * rh;
      T(c, row[0], x + 3 * u, yy, cw - 6 * u, 1.5 * u, contrast(t.mut, bg) >= 5 ? t.mut : ink, { name: 'Row label', face: t.bf, lines: 1 });
      const v = T(c, j ? row[2] : row[1], x + 3 * u, yy + 2.4 * u, cw - 6 * u, j ? 3.2 * u : 2.8 * u, j ? ink : contrast(t.mut, bg) >= 5 ? t.mut : ink, { name: j ? 'New value' : 'Old value', face: j ? { ...t.hf } : t.bf, lines: 1 });
      if (!j) hr(c, v.x, v.y + v.h * 0.55, Math.min(cw - 6 * u, (v.runs[0]?.text.length ?? 4) * v.size * 0.5), mix(t.ink, t.bg, 0.5), Math.max(2, 0.12 * u), 'Strike line');
    });
  });
  const ax = M + cw + 1.6 * u, ay = cy0 + ch / 2;
  c.circle(ax + 3.4 * u, ay, 3.6 * u, t.fill2, 'Arrow disc');
  ic(c, 'arrow-right', ax + 1.4 * u, ay - 2 * u, 4 * u, best(t.fill2));
  let y = cy0 + ch + 6 * u;
  const chip = T(c, `${lab(k, 'eff', 'Effective')} ${k.date ?? ''}`, M, y, W - 2 * M, 2 * u, t.onFill, { name: 'Effective date', face: t.lf, lines: 1, align: 'center' });
  c.hug(chip, 4 * u);
  chip.x = r2((W - chip.w) / 2);
  const chipBox = box(c, chip.x - 1 * u, chip.y - 1.2 * u, chip.w + 2 * u, chip.h + 2.4 * u, t.fill, 'Date chip', (chip.h + 2.4 * u) / 2);
  c.front(chip);
  void chipBox;
  y = bot(chip) + 5 * u;
  bodyBlock(c, t, k, M + 6 * u, W - 2 * M - 12 * u, y, H - M - 6 * u, 2.6 * u, t.ink, 'center');
  foot(c, t, k, H - M * 0.6, M, W - M, 1.3 * u);
}

/* 4 — maintenance / outage: 24 h timeline strip, affected pills, what-to-do list */
export function t5NtOutage(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 8 * u;
  const t = th(c, k);
  const s = 9 * u;
  box(c, M, M, s, s, t.fill, 'Icon tile', 2 * u);
  ic(c, lab(k, 'icon', 'wrench'), M + s * 0.2, M + s * 0.2, s * 0.6, t.onFill);
  T(c, k.kicker, M + s + 2.4 * u, M + 0.4 * u, W * 0.6, 1.8 * u, t.acc, { name: 'Kicker', face: t.lf, lines: 1 });
  T(c, k.brand, M + s + 2.4 * u, M + 3.6 * u, W * 0.6, 1.8 * u, t.mut, { name: 'Organisation', face: t.bf, lines: 1 });
  let y = M + s + 5 * u;
  const r = vs(c, M, W - 2 * M, y, y + 34 * u, [
    { s: k.head, size: 8.4 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 3 },
    { s: k.sub, size: 2.4 * u, face: t.bf, color: t.mut, name: 'Subheading', lines: 3, gap: 1.4 },
  ]);
  y = r.bottom + 5 * u;
  // timeline
  const h0 = Number(lab(k, 'from', '22')), h1 = Number(lab(k, 'to', '6'));
  T(c, k.date, M, y, W - 2 * M, 2 * u, t.ink, { name: 'Date', face: { ...t.bf, weight: 700 }, lines: 1 });
  y += 4.4 * u;
  const tw = W - 2 * M, bh = 6 * u;
  box(c, M, y, tw, bh, mix(t.soft, t.bg, 0.4), 'Day track', bh / 2);
  const toX = (h: number) => M + (tw * h) / 24;
  const segs: [number, number][] = h1 > h0 ? [[h0, h1]] : [[h0, 24], [0, h1]];
  segs.forEach(([a, b]) => box(c, toX(a), y, toX(b) - toX(a), bh, t.fill, 'Outage window', bh / 2));
  for (let h = 0; h <= 24; h += 6) {
    hr(c, toX(h) - 0.1 * u, y + bh + 1.2 * u, 0.2 * u, t.mut, 1.2 * u, 'Tick');
    T(c, `${String(h % 24).padStart(2, '0')}:00`, Math.min(Math.max(M, toX(h) - 5 * u), W - M - 10 * u), y + bh + 2.6 * u, 10 * u, 1.4 * u, t.mut, { name: 'Hour', face: t.lf, lines: 1, align: h === 0 ? 'left' : h === 24 ? 'right' : 'center' });
  }
  y += bh + 7 * u;
  const tl = T(c, k.time, M, y, W - 2 * M, 3 * u, t.acc, { name: 'Time window', face: t.hf, lines: 1, align: 'center' });
  y = bot(tl) + 5 * u;
  // affected pills
  const aff = sp(lab(k, 'affected', '')).filter(Boolean);
  if (aff.length) {
    T(c, lab(k, 'affLabel', 'Affected'), M, y, W - 2 * M, 1.5 * u, t.mut, { name: 'Affected label', face: t.lf, lines: 1 });
    y += 3.4 * u;
    let px = M;
    for (const a of aff) {
      const pt = T(c, a, px + 1.8 * u, y + 0.9 * u, W * 0.4, 1.6 * u, best(mix(t.fill2, t.bg, 0.45)), { name: 'Affected item', face: { ...t.bf, weight: 700 }, lines: 1 });
      c.hug(pt);
      if (pt.x + pt.w + 1.8 * u > W - M) { px = M; y += 5.6 * u; pt.x = r2(px + 1.8 * u); pt.y = r2(y + 0.9 * u); }
      const pb = box(c, px, y, pt.w + 3.6 * u, pt.h + 1.8 * u, mix(t.fill2, t.bg, 0.45), 'Affected pill', (pt.h + 1.8 * u) / 2);
      void pb; c.front(pt);
      px += pt.w + 5 * u;
    }
    y += 8 * u;
  }
  const it = items(k);
  const lh = H - M - 6 * u - y;
  box(c, M, y, W - 2 * M, lh, t.surf, 'Advice box', 2 * u);
  const sInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
  T(c, lab(k, 'todo', 'What you can do'), M + 3 * u, y + 2.4 * u, W - 2 * M - 6 * u, 1.6 * u, read(t.acc, t.surf), { name: 'Advice label', face: t.lf, lines: 1 });
  const rh = Math.min(10 * u, (lh - 7 * u) / Math.max(1, it.length));
  it.forEach((s2, i) => {
    const yy = y + 6.4 * u + i * rh;
    ic(c, s2[1] ?? 'check', M + 3 * u, yy, 3.2 * u, read(t.acc, t.surf, 3));
    T(c, s2[0], M + 7.4 * u, yy, W - 2 * M - 10.4 * u, 2.4 * u, sInk, { name: 'Advice', face: t.bf, lines: 2 });
  });
  foot(c, t, k, H - M * 0.6, M, W - M, 1.3 * u);
}

/* 5 — square social notice (fb-post) */
export function t5NtSquare(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  const st = lab(k, 'style', 'top');
  if (st === 'frame') {
    box(c, 0, 0, W, H, t.fill, 'Frame');
    box(c, 3 * u, 3 * u, W - 6 * u, H - 6 * u, t.bg, 'Card', 2 * u);
  } else box(c, 0, 0, W, 30 * u, t.fill, 'Top block');
  const topBg = st === 'frame' ? t.bg : t.fill;
  const tInk = st === 'frame' ? t.acc : t.onFill;
  const s = 10 * u, ix = st === 'frame' ? M : M;
  c.circle(ix + s / 2, M + s / 2, s / 2, st === 'frame' ? t.fill : t.onFill, 'Icon disc');
  ic(c, lab(k, 'icon', 'megaphone'), ix + s * 0.22, M + s * 0.22, s * 0.56, st === 'frame' ? t.onFill : t.fill);
  const lb = T(c, lab(k, 'title', 'Notice'), ix + s + 3 * u, M, W * 0.6, 5 * u, tInk, { name: 'Notice label', face: t.hf, lines: 1, upper: true, ls: 0.12 });
  vmid(lb, M + s / 2);
  void topBg;
  const y0 = st === 'frame' ? M + s + 6 * u : 36 * u;
  const dateH = k.date ? 9 * u : 0;
  vs(c, M, W - 2 * M, y0, H - M - dateH - (st === 'frame' ? 9 : 7) * u, [
    { s: k.head, size: 8 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 3 },
    { s: k.body, size: 3.2 * u, face: t.bf, color: t.mut, name: 'Body', lines: 6, gap: 2 },
  ], { anchor: 'middle' });
  if (k.date) {
    const dy = H - M - dateH - (st === 'frame' ? 6 : 4) * u;
    const dt = T(c, k.date, M + 3 * u, dy, W - 2 * M - 6 * u, 3 * u, t.onFill, { name: 'Date', face: { ...t.bf, weight: 700 }, lines: 1 });
    c.hug(dt, 2 * u);
    const db = box(c, M, dy - 1.4 * u, dt.w + 6 * u, dt.h + 2.8 * u, t.fill, 'Date chip', (dt.h + 2.8 * u) / 2);
    void db; c.front(dt);
  }
  foot(c, t, k, st === 'frame' ? H - 8.4 * u : H - M * 0.75, M, W - M, 2.3 * u);
}

/* 6 — community notice: headline, three key tiles, body, questions box */
export function t5NtTiles(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 8 * u;
  const t = th(c, k);
  // corner shape
  c.path(W - 40 * u, 0, 40 * u, 40 * u, `M0 0H${40 * u}V${40 * u}C${20 * u} ${40 * u} 0 ${20 * u} 0 0Z`, mix(t.fill2, t.bg, 0.55), 'Corner shape');
  let y = M;
  const r = vs(c, M, W * 0.72, y, y + 40 * u, [
    { s: k.kicker, size: 2.2 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 8.6 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 2.5 * u, face: t.bf, color: t.mut, name: 'Subheading', lines: 3, gap: 1.4 },
  ]);
  y = r.bottom + 5 * u;
  const tiles = items(k).slice(0, 3); // label|value|icon
  const tg = 2.4 * u, tw = (W - 2 * M - tg * 2) / 3, thh = 30 * u;
  tiles.forEach((s, i) => {
    const x = M + i * (tw + tg);
    const f = i === 1 ? t.fill : t.surf;
    box(c, x, y, tw, thh, f, 'Key tile', 2 * u);
    const ink = f === t.fill ? t.onFill : contrast(t.ink, f) >= 5 ? t.ink : best(f);
    ic(c, s[2], x + 2.6 * u, y + 2.6 * u, 4.4 * u, f === t.fill ? t.onFill : read(t.acc, f, 3));
    T(c, s[0], x + 2.6 * u, y + 8.6 * u, tw - 5.2 * u, 1.5 * u, ink, { name: 'Tile label', face: t.lf, lines: 1 });
    vs(c, x + 2.6 * u, tw - 5.2 * u, y + 11.4 * u, y + thh - 2 * u, [{ s: s[1], size: 3.2 * u, face: { ...t.hf }, color: ink, name: 'Tile value', lines: 3 }]);
  });
  y += thh + 5 * u;
  const qh = 16 * u;
  bodyBlock(c, t, k, M, W - 2 * M, y, H - M - qh - 6 * u, 2.6 * u);
  const qy = H - M - qh - 2 * u;
  outline(c, M, qy, W - 2 * M, qh, t.acc, Math.max(3, 0.2 * u), 'Questions box', 2 * u);
  ic(c, 'message-circle', M + 3 * u, qy + qh / 2 - 2.5 * u, 5 * u, t.acc);
  vs(c, M + 11 * u, W - 2 * M - 14 * u, qy + 2 * u, qy + qh - 2 * u, [
    { s: lab(k, 'q', 'Questions?'), size: 2.6 * u, face: t.hf, color: t.ink, name: 'Questions title', lines: 1 },
    { s: [k.phone, k.email].filter(Boolean).join('  ·  '), size: 1.8 * u, face: t.bf, color: t.mut, name: 'Contact', lines: 2, gap: 0.6 },
  ], { anchor: 'middle' });
  foot(c, t, k, H - M * 0.6, M, W - M, 1.3 * u);
}
void on;
