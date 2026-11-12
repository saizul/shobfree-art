/**
 * W4-J hiring layouts ("we're hiring", open roles, job posts). Adaptive: square, 4:5, story, LinkedIn square, print.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin } from '../kit.ts';
import { K, L, T, accOn, arcText, bot, brandRow, burst, dk, fx, hf, lab, lt, mix, on, parts, ph, pill, pp, ring, rr, soft, readable, th, vc, withAlpha, plusGrid, dotsD, stk, arrowR, iconRows, details } from './w4j-kit.ts';

/** Giant stacked type: solid word + outlined word, role chips, CTA. */
export function j4HireType(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, t = th(c, (lab(k, 'mode', 'brand') as 'brand'));
  c.bg(t.bg);
  const p = c.pal;
  c.path(c.W - 46 * u, -18 * u, 70 * u, 70 * u, ring(70 * u, 1.2 * u), withAlpha(t.accFill, 0.25), 'Deco ring');
  c.path(c.W - 34 * u, -6 * u, 46 * u, 46 * u, ring(46 * u, 1.2 * u), withAlpha(t.accFill, 0.18), 'Deco ring small');
  c.path(-6 * u, c.H - 26 * u, 40 * u, 30 * u, plusGrid(40 * u, 30 * u, 5 * u, 0.9 * u, 0.22 * u), withAlpha(t.ink, 0.22), 'Deco plus grid');
  brandRow(c, k, F.M, F.M, 5 * u, t.ink, t.dark ? withAlpha('#ffffff', 0.18) : p.ink);
  const w = parts(k.head);
  const face = hf(k);
  const big = (F.tall ? 22 : F.port ? 19 : 17) * u;
  const y0 = F.M + 12 * u, y1 = c.H - F.M - 10 * u;
  stk(c, F.M, c.W - 2 * F.M, y0, y1, [
    k.kicker && { s: k.kicker, size: 2.8 * u, role: 'label', color: t.acc, name: 'Kicker' },
  ], {
    anchor: 'middle', gap: 2.4 * u,
    extra: (s) => {
      const out: (Obj | Obj[])[] = [];
      w.forEach((word, i) => {
        const hollow = i % 2 === 1;
        out.push(c.text(word, { x: F.M, y: 0, w: c.W - 2 * F.M, size: big * s, role: 'head', name: hollow ? 'Headline outline' : 'Headline', color: t.ink, maxLines: 1, lineH: 0.98, upper: true, ...(face ? { face } : {}), ...(hollow ? { extra: { hollow: true, stroke: { c: t.ink, w: Math.max(2, big * s * 0.022) } } } : {}) }));
      });
      if (k.sub) out.push(c.text(k.sub, { x: F.M, y: 0, w: c.W * 0.78, size: Math.max(3.4 * u * s, c.minFont), name: 'Subheading', color: t.muted, maxLines: 3 }));
      if (k.items?.length) out.push(K.chips(c, k.items, { x: F.M, y: 0, maxW: c.W - 2 * F.M, size: Math.max(2.5 * u, c.minFont), bg: withAlpha(t.dark ? '#ffffff' : '#000000', 0.08), color: t.ink, stroke: withAlpha(t.ink, 0.35) }));
      return out;
    },
  });
  const by = c.H - F.M - 6 * u;
  if (k.cta) pill(c, k.cta, { x: F.M, y: by, size: 2.8 * u, bg: t.accFill, color: t.onAcc, name: 'Call to action' });
  if (k.web) { const wt = T(c, k.web, c.W / 2, 0, c.W / 2 - F.M, 2.5 * u, t.muted, 'Website', { align: 'right', maxLines: 1 }); vc(wt, by + 3 * u); }
}

/** Open roles list: header + role rows with meta and arrow buttons. */
export function j4HireRoles(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, t = th(c, 'light'), p = c.pal;
  c.bg(lin(160, t.bg, mix(t.bg, p.deco, 0.6)));
  c.path(0, 0, c.W, 30 * u, dotsD(c.W, 30 * u, 3.4 * u, 0.32 * u), withAlpha(p.accent, 0.18), 'Deco dots');
  brandRow(c, k, F.M, F.M, 4.6 * u, t.ink, p.accent);
  const rowsD = (k.items ?? []).map(parts);
  const n = rowsD.length;
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 9 * u, c.H * (F.tall ? 0.36 : 0.4), [
    k.kicker && { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9.5 : 8) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    k.sub && { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.8 * u });
  const footH = 9 * u;
  const top = head.bottom + 4 * u, avail = c.H - F.M - footH - top;
  const gap = (F.tall ? 2.4 : 1.6) * u, rh = Math.min((avail - gap * (n - 1)) / Math.max(1, n), F.tall ? 17 * u : 12 * u);
  const used = n * rh + (n - 1) * gap, off = F.tall ? Math.max(0, (avail - used) / 2) : 0;
  const ts = F.tall ? 1.15 : 1;
  rowsD.forEach((r, i) => {
    const y = top + off + i * (rh + gap);
    c.rect(F.M, y, c.W - 2 * F.M, rh, '#ffffff', 'Role card', { radius: 2 * u, shadow: soft(c, 0.08, 0.5, 2) });
    c.rect(F.M, y + rh * 0.22, 0.8 * u, rh * 0.56, p.accent, 'Role card accent', { radius: 0.4 * u });
    const ab = rh * 0.5;
    c.circle(c.W - F.M - 2.5 * u - ab / 2, y + rh / 2, ab / 2, p.accent, 'Role arrow button');
    c.icon('lucide:arrow-up-right', c.W - F.M - 2.5 * u - ab * 0.8, y + rh / 2 - ab * 0.3, ab * 0.6, p.onAccent, 'Role arrow');
    const tw = c.W - 2 * F.M - 8 * u - ab;
    const a = T(c, r[0], F.M + 4 * u, 0, tw, 3.6 * u * ts, '#16181d', 'Role title', { role: 'head', maxLines: 1 });
    const b = r[1] ? T(c, r[1], F.M + 4 * u, 0, tw, 2.4 * u * ts, '#4b5058', 'Role details', { maxLines: 1 }) : null;
    const hh = a.h + (b ? b.h + 0.5 * u : 0);
    a.y = y + rh / 2 - hh / 2;
    if (b) b.y = a.y + a.h + 0.5 * u;
  });
  const fy = c.H - F.M - 5 * u;
  if (k.cta) pill(c, k.cta, { x: F.M, y: fy, size: 2.6 * u, bg: p.ink, color: on(p.ink), name: 'Call to action' });
  if (k.web) vc(T(c, k.web, c.W / 2, 0, c.W / 2 - F.M, 2.5 * u, t.muted, 'Website', { align: 'right', maxLines: 1 }), fy + 2.6 * u);
}

/** Detailed job post: colour band with title + salary, meta icons, duties list and perk chips. */
export function j4HireJob(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, 'light');
  c.bg(t.bg);
  const bandH = c.H * (F.tall ? 0.34 : F.port ? 0.38 : 0.42);
  const band = p.dark ? p.bg : mix(p.ink, p.accent, 0.25);
  c.rect(0, 0, c.W, bandH, band, 'Header band');
  c.path(c.W * 0.55, 0, c.W * 0.45, bandH, pp([[c.W * 0.2, 0], [c.W * 0.45, 0], [c.W * 0.45, bandH], [0, bandH]]), withAlpha(p.accent, 0.35), 'Header slant');
  const bi = on(band);
  brandRow(c, k, F.M, F.M, 4.4 * u, bi, p.accent);
  stk(c, F.M, c.W - 2 * F.M, F.M + 8 * u, bandH - 4 * u, [
    k.kicker && { s: k.kicker, size: 2.5 * u, role: 'label', color: mix(bi, band, 0.08), name: 'Kicker' },
    { s: k.head, size: 8 * u, role: 'head', color: bi, name: 'Job title', lines: 2, face: hf(k) },
  ], {
    anchor: 'bottom', gap: 1.6 * u,
    extra: () => (k.price ? [pill(c, k.price, { x: F.M, y: 0, size: 2.6 * u, bg: p.accent, color: p.onAccent, name: 'Salary' })] : []),
  });
  const meta = details(k, 3);
  let y = bandH + 4 * u;
  if (meta.length) {
    const cw = (c.W - 2 * F.M) / meta.length;
    meta.forEach((m, i) => {
      const x = F.M + i * cw;
      c.icon(m.icon, x, y, 3.4 * u, accOn(c, t.bg), 'Meta icon');
      T(c, m.text, x + 4.6 * u, y + 0.1 * u, cw - 5.4 * u, 2.6 * u, t.ink, 'Meta', { maxLines: 2 });
    });
    y += 8 * u;
    c.rect(F.M, y - 2 * u, c.W - 2 * F.M, 0.18 * u, t.line, 'Divider');
  }
  const perks = parts(lab(k, 'perks')).filter(Boolean);
  const footY = c.H - F.M - 5 * u;
  const listTop = y + 1 * u;
  const list = (k.items ?? []).map((s) => ({ icon: 'lucide:check', text: s }));
  stk(c, F.M, c.W - 2 * F.M, listTop, footY - 3 * u, [
    { s: lab(k, 'duties', "What you'll do"), size: 2.6 * u, role: 'label', color: t.acc, name: 'Section label' },
  ], {
    anchor: F.tall ? "middle" : "top", gap: 1.8 * u,
    extra: (s0) => { const s = s0 * (F.tall ? 1.3 : F.port ? 1.1 : 1);
      const out: (Obj | Obj[])[] = [];
      const g: Obj[] = [];
      let yy = 0;
      for (const it of list) {
        const tt = T(c, it.text, F.M + 4.4 * u, yy, c.W - 2 * F.M - 4.4 * u, Math.max(3 * u * s, c.minFont), t.ink, 'Duty', { maxLines: 2 });
        g.push(c.circle(F.M + 1.4 * u, yy + 1.9 * u * s, 1.4 * u, withAlpha(p.accent, 0.16), 'Duty bullet bg'), c.icon('lucide:check', F.M + 0.5 * u, yy + 1.9 * u * s - 0.9 * u, 1.8 * u, accOn(c, t.bg), 'Duty bullet'), tt);
        yy = tt.y + tt.h + 1.2 * u * s;
      }
      if (g.length) out.push(g);
      if (perks.length) {
        out.push(c.text(lab(k, 'perksLabel', 'Perks'), { x: F.M, y: 0, w: c.W / 2, size: 2.6 * u, role: 'label', color: t.acc, name: 'Section label', maxLines: 1 }));
        out.push(K.chips(c, perks, { x: F.M, y: 0, maxW: c.W - 2 * F.M, size: Math.max(2.4 * u * s, c.minFont), bg: '#ffffff', color: t.ink, stroke: withAlpha(p.accent, 0.5) }));
      }
      return out;
    },
  });
  if (k.cta) pill(c, k.cta, { x: F.M, y: footY, size: 2.6 * u, bg: p.accent, color: p.onAccent, name: 'Call to action' });
  if (k.web || k.email) vc(T(c, k.email ?? k.web, c.W * 0.4, 0, c.W * 0.6 - F.M, 2.4 * u, t.muted, 'Contact', { align: 'right', maxLines: 1 }), footY + 2.5 * u);
}

/** Search UI: a search bar typed with a role and result cards. */
export function j4HireSearch(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'light') as 'light'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 4 * u, 0.28 * u), withAlpha(t.ink, 0.1), 'Deco dot grid');
  c.circle(c.W * 0.85, c.H * 0.1, 22 * u, withAlpha(p.accent2, 0.35), 'Deco blob');
  const head = stk(c, F.M, c.W - 2 * F.M, F.M + 2 * u, c.H * 0.36, [
    k.kicker && { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8.5) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    k.sub && { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.8 * u });
  const sy = head.bottom + 4 * u, sh = 9 * u;
  c.rect(F.M, sy, c.W - 2 * F.M, sh, '#ffffff', 'Search bar', { radius: sh / 2, shadow: soft(c, 0.16, 1, 3), stroke: { c: p.accent, w: 0.45 * u } });
  c.icon('lucide:search', F.M + 3 * u, sy + sh / 2 - 1.8 * u, 3.6 * u, '#4b5058', 'Search icon');
  const q = T(c, lab(k, 'query', 'your next role'), F.M + 8 * u, 0, c.W - 2 * F.M - 26 * u, 3.2 * u, '#16181d', 'Search text', { maxLines: 1 });
  vc(q, sy + sh / 2); c.hug(q);
  c.rect(q.x + q.w + 0.6 * u, sy + sh * 0.28, 0.35 * u, sh * 0.44, p.accent, 'Search cursor');
  pill(c, lab(k, 'go', 'Search'), { x: c.W - F.M - 1.4 * u, y: sy + sh / 2 - 2.6 * u, size: 2.2 * u, bg: p.accent, color: p.onAccent, anchor: 'right', name: 'Search button', padY: 1.3 * u });
  const res = (k.items ?? []).map(parts);
  const footY = c.H - F.M - 4 * u;
  const top = sy + sh + 3.5 * u, avail = footY - 3 * u - top;
  const n = Math.min(res.length, F.tall ? 5 : 3), gap = 1.4 * u, rh = Math.min((avail - gap * (n - 1)) / Math.max(1, n), 13 * u);
  res.slice(0, n).forEach((r, i) => {
    const y = top + i * (rh + gap);
    c.rect(F.M, y, c.W - 2 * F.M, rh, t.card, 'Result card', { radius: 1.8 * u, stroke: { c: t.line, w: 0.15 * u } });
    const ic = rh * 0.52;
    c.rect(F.M + 2.2 * u, y + rh / 2 - ic / 2, ic, ic, withAlpha(p.accent, 0.14), 'Result icon bg', { radius: ic * 0.28 });
    c.icon(r[2] || 'lucide:briefcase', F.M + 2.2 * u + ic * 0.22, y + rh / 2 - ic * 0.28, ic * 0.56, accOn(c, t.card), 'Result icon');
    const tx = F.M + 4 * u + ic, tw = c.W - 2 * F.M - (tx - F.M) - 14 * u;
    const a = T(c, r[0], tx, 0, tw, 3.1 * u, t.cardInk, 'Result title', { role: 'head', maxLines: 1 });
    const b = r[1] ? T(c, r[1], tx, 0, tw, 2.3 * u, t.cardMuted, 'Result details', { maxLines: 1 }) : null;
    const hh = a.h + (b ? b.h + 0.4 * u : 0);
    a.y = y + rh / 2 - hh / 2; if (b) b.y = a.y + a.h + 0.4 * u;
    pill(c, lab(k, 'apply', 'Apply'), { x: c.W - F.M - 2 * u, y: y + rh / 2 - 2.3 * u, size: Math.max(2 * u, c.minFont), bg: p.ink === t.cardInk ? p.ink : t.cardInk, color: on(t.cardInk), anchor: 'right', name: 'Apply button', padY: 1.1 * u });
  });
  brandRow(c, k, F.M, footY, 4 * u, t.ink, p.accent);
  if (k.web) vc(T(c, k.web, c.W / 2, 0, c.W / 2 - F.M, 2.4 * u, t.muted, 'Website', { align: 'right', maxLines: 1 }), footY + 2 * u);
}

/** Sticky-note board: roles on tilted notes with pins. */
export function j4HireSticky(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, 'light');
  c.bg(lin(180, t.bg, mix(t.bg, p.deco, 0.5)));
  c.path(0, 0, c.W, c.H, plusGrid(c.W, c.H, 6 * u, 0.6 * u, 0.12 * u), withAlpha(t.ink, 0.1), 'Deco grid');
  const head = stk(c, F.M, c.W - 2 * F.M, F.M, c.H * (F.tall ? 0.32 : 0.34), [
    k.kicker && { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 11 : 9) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
    k.sub && { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 2 },
  ], { anchor: 'top', gap: 1.6 * u, align: 'center' });
  const notes = (k.items ?? []).map(parts).slice(0, 4);
  const cols = notes.length > 2 ? 2 : notes.length, rowsN = Math.ceil(notes.length / cols);
  const footY = c.H - F.M - 5 * u;
  const top = head.bottom + 5 * u, availH = footY - 4 * u - top;
  const nw = Math.min((c.W - 2 * F.M - 6 * u) / cols, availH / rowsN * 1.05), nh = Math.min(nw * 0.86, (availH - 4 * u) / rowsN);
  const gridW = cols * nw + (cols - 1) * 6 * u, x0 = (c.W - gridW) / 2;
  const colsN = [mix(p.accent2, '#ffffff', 0.35), mix(p.deco, '#ffffff', 0.2), mix(p.accent, '#ffffff', 0.72), mix('#fde68a', p.deco, 0.3)];
  notes.forEach((r, i) => {
    const cx = x0 + (i % cols) * (nw + 6 * u) + nw / 2, cy = top + Math.floor(i / cols) * (nh + 4 * u) + nh / 2;
    const rot = [-4, 3, 2.5, -3][i]!, bg = colsN[i % 4]!, ink = readableInk(bg);
    c.rect(cx - nw / 2, cy - nh / 2, nw, nh, bg, 'Sticky note', { rot, shadow: soft(c, 0.16, 0.8, 1.6) });
    c.circle(cx, cy - nh / 2 + 2.4 * u, 1.3 * u, p.accent, 'Pin');
    const a = c.text(r[0], { x: cx - nw / 2 + 3 * u, y: 0, w: nw - 6 * u, size: 4 * u, role: 'head', name: 'Note role', color: ink, align: 'center', maxLines: 3, extra: { rot } });
    const b = r[1] ? c.text(r[1], { x: cx - nw / 2 + 3 * u, y: 0, w: nw - 6 * u, size: 2.5 * u, name: 'Note details', color: ink, align: 'center', maxLines: 2, extra: { rot } }) : null;
    const hh = a.h + (b ? b.h + 1 * u : 0);
    a.y = cy - hh / 2 + 1 * u; if (b) b.y = a.y + a.h + 1 * u;
    // rotate each text about the note centre: shift so its own centre sits on the rotated offset
    for (const o of [a, b]) {
      if (!o) continue;
      const ocx = o.x + o.w / 2, ocy = o.y + o.h / 2, dy = ocy - cy, rad = (rot * Math.PI) / 180;
      o.x = Math.round((cx - Math.sin(rad) * dy - o.w / 2) * 100) / 100;
      o.y = Math.round((cy + Math.cos(rad) * dy - o.h / 2) * 100) / 100;
      void ocx;
    }
  });
  const cp = k.cta ? pill(c, k.cta, { x: c.W / 2, y: footY - 3 * u, size: 2.8 * u, bg: p.ink, color: on(p.ink), anchor: 'center', name: 'Call to action' }) : null;
  if (k.web) L(c, k.web, F.M, cp ? cp[0].y + cp[0].h + 1.2 * u : footY, c.W - 2 * F.M, 2.2 * u, t.muted, 'Website', 'center');
}
const readableInk = (bg: string) => (on(bg) === '#ffffff' ? '#ffffff' : '#1d1b16');

/** Photo top with a diagonal colour band and a round "hiring" sticker. */
export function j4HirePhoto(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal;
  const band = p.dark ? p.bg : p.accent, bi = on(band);
  c.bg(band);
  const phH = c.H * (F.tall ? 0.5 : 0.56);
  const img = c.photoBg(0, 0, c.W, phH + 8 * u, ph(k));
  if (!img) c.rect(0, 0, c.W, phH + 8 * u, lin(150, p.deco, p.accent2), 'Photo fallback');
  c.path(0, phH - 8 * u, c.W, 16 * u + 1, pp([[0, 10 * u], [c.W, 0], [c.W, 16 * u + 1], [0, 16 * u + 1]]), band, 'Diagonal band');
  const sr = (F.tall ? 13 : 11) * u, scx = c.W - F.M - sr, scy = phH - 6 * u;
  c.path(scx - sr, scy - sr, 2 * sr, 2 * sr, burst(2 * sr, 2 * sr, 20, 0.9), p.dark ? p.accent : p.ink, 'Sticker');
  const sc = on(p.dark ? p.accent : p.ink);
  const st = c.text(lab(k, 'sticker', "We're hiring"), { x: scx - sr * 0.72, y: 0, w: sr * 1.44, size: sr * 0.3, role: 'head', name: 'Sticker text', color: sc, align: 'center', maxLines: 2, extra: { rot: -8 } });
  vc(st, scy);
  brandRow(c, k, F.M, F.M, 4.6 * u, '#ffffff', p.accent, { scrim: withAlpha('#0b0c10', 0.62) });
  stk(c, F.M, c.W - 2 * F.M - (F.tall ? 0 : 4 * u), phH + 8 * u, c.H - F.M - 7 * u, [
    k.kicker && { s: k.kicker, size: 2.6 * u, role: 'label', color: mix(bi, band, 0.08), name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9.5 : 7.6) * u, role: 'head', color: bi, name: 'Headline', lines: 3, face: hf(k) },
    k.sub && { s: k.sub, size: 3 * u, color: mix(bi, band, 0.06), name: 'Subheading', lines: 3 },
  ], { anchor: 'middle', gap: 1.8 * u });
  const fy = c.H - F.M - 4 * u;
  const cta = k.cta ? pill(c, k.cta, { x: F.M, y: fy - 1 * u, size: 2.5 * u, bg: bi, color: band, name: 'Call to action' }) : null;
  if (k.web) vc(T(c, k.web, c.W / 2, 0, c.W / 2 - F.M, 2.4 * u, mix(bi, band, 0.06), 'Website', { align: 'right', maxLines: 1 }), cta ? cta[0].y + cta[0].h / 2 : fy + 2 * u);
}

/** Print flyer with requirements / benefits columns and tear-off contact tabs. */
export function j4HireFlyer(c: Ctx, k: Copy) {
  const u = c.u, p = c.pal, M = 7 * u, t = th(c, 'paper');
  c.bg('#ffffff');
  const band = p.dark ? p.bg : p.accent, bi = on(band);
  const tabsH = c.H * 0.13;
  const topH = c.H * 0.33;
  c.rect(0, 0, c.W, topH, band, 'Header block');
  c.path(0, topH - 6 * u, c.W, 6 * u + 1, pp([[0, 6 * u], [c.W, 0], [c.W, 6 * u + 1], [0, 6 * u + 1]]), '#ffffff', 'Header cut');
  c.path(c.W - 40 * u, -10 * u, 50 * u, 50 * u, ring(50 * u, 1.6 * u), withAlpha(bi, 0.18), 'Deco ring');
  brandRow(c, k, M, M, 5 * u, bi, withAlpha(bi === '#ffffff' ? '#ffffff' : '#000000', 0.2));
  stk(c, M, c.W - 2 * M, M + 9 * u, topH - 9 * u, [
    k.kicker && { s: k.kicker, size: 3 * u, role: 'label', color: mix(bi, band, 0.08), name: 'Kicker' },
    { s: k.head, size: 13 * u, role: 'head', color: bi, name: 'Headline', lines: 2, upper: true, face: hf(k) },
  ], { anchor: 'middle', gap: 1.6 * u });
  const y0 = topH + 3 * u;
  const subT = k.sub ? T(c, k.sub, M, y0, c.W - 2 * M, 3.6 * u, t.ink, 'Subheading', { maxLines: 3 }) : null;
  const colY = (subT ? subT.y + subT.h : y0) + 4 * u;
  const colW = (c.W - 2 * M - 6 * u) / 2;
  const reqs = (k.items ?? []).map((s) => ({ icon: 'lucide:circle-check', text: s }));
  const bens = parts(lab(k, 'perks')).filter(Boolean).map((s) => ({ icon: 'lucide:sparkles', text: s }));
  const acc = accOn(c, '#ffffff', 4.7);
  L(c, lab(k, 'reqLabel', 'You bring'), M, colY, colW, 2.8 * u, acc, 'Column label');
  L(c, lab(k, 'perksLabel', 'We offer'), M + colW + 6 * u, colY, colW, 2.8 * u, acc, 'Column label');
  const ly = colY + 5 * u;
  const b1 = iconRows(c, reqs, M, ly, colW, 3 * u, t.ink, acc, 1.6);
  const b2 = iconRows(c, bens, M + colW + 6 * u, ly, colW, 3 * u, t.ink, acc, 1.6);
  const boxY = Math.max(b1, b2) + 3 * u, boxH = c.H - tabsH - 4 * u - boxY;
  if (boxH > 12 * u) {
    c.rect(M, boxY, c.W - 2 * M, boxH, mix(band, '#ffffff', 0.9), 'Apply box', { radius: 2 * u });
    stk(c, M + 4 * u, c.W - 2 * M - 8 * u, boxY + 2.5 * u, boxY + boxH - 2.5 * u, [
      { s: lab(k, 'applyLabel', 'How to apply'), size: 2.8 * u, role: 'label', color: readable(acc, mix(band, '#ffffff', 0.9), 4.7), name: 'Apply label' },
      { s: k.body ?? k.cta, size: 3.6 * u, color: '#16181d', name: 'Apply text', lines: 3, role: 'head' },
    ], { anchor: 'middle', gap: 1.2 * u });
  }
  // tear-off tabs
  const n = 8, tw = c.W / n, ty = c.H - tabsH;
  c.shape('line', 0, ty - 0.2 * u, c.W, 0.4 * u, '#9ca3af', 'Tear line', { stroke: { c: '#9ca3af', w: 0.2 * u, dash: [1.2 * u, 1 * u] } });
  for (let i = 0; i < n; i++) {
    if (i) c.shape('line', i * tw - tabsH / 2, ty + tabsH / 2 - 0.1 * u, tabsH, 0.2 * u, '#9ca3af', 'Tab cut', { rot: 90, stroke: { c: '#9ca3af', w: 0.15 * u, dash: [1 * u, 0.8 * u] } });
    const cx = i * tw + tw / 2, cy = ty + tabsH / 2;
    const s = c.text(lab(k, 'tab', k.web ?? k.phone ?? ''), { x: 0, y: 0, w: tabsH - 3 * u, size: 2.4 * u, name: 'Tear-off contact', color: '#16181d', align: 'center', maxLines: 2, extra: { rot: -90 } });
    s.x = Math.round((cx - s.w / 2) * 100) / 100; s.y = Math.round((cy - s.h / 2) * 100) / 100; c.overlapOk.add(s.id);
  }
}

/** Round seal with curved "now hiring" text and a briefcase, headline below. */
export function j4HireSeal(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, (lab(k, 'mode', 'dark') as 'dark'));
  c.bg(t.bg);
  c.path(0, 0, c.W, c.H, dotsD(c.W, c.H, 5 * u, 0.3 * u), withAlpha(t.ink, 0.08), 'Deco dots');
  const R = (F.tall ? 26 : F.port ? 22 : 19) * u, cx = c.W / 2, cy = F.M + 4 * u + R;
  c.path(cx - R, cy - R, 2 * R, 2 * R, burst(2 * R, 2 * R, 28, 0.94), p.accent, 'Seal');
  c.path(cx - R * 0.8, cy - R * 0.8, 1.6 * R, 1.6 * R, ring(1.6 * R, 0.35 * u), withAlpha(p.onAccent, 0.7), 'Seal ring');
  const seal = lab(k, 'seal', 'Now hiring');
  arcText(c, seal.toUpperCase(), { cx, cy, R: R * 0.58, top: true, size: R * 0.15, color: p.onAccent, maxDeg: 150, ls: 0.2, name: 'Seal text top' });
  arcText(c, (lab(k, 'seal2', 'Join the team')).toUpperCase(), { cx, cy, R: R * 0.58, top: false, size: R * 0.13, color: p.onAccent, maxDeg: 140, ls: 0.2, name: 'Seal text bottom' });
  c.icon(k.icon ?? 'lucide:briefcase-business', cx - R * 0.22, cy - R * 0.22, R * 0.44, p.onAccent, 'Seal icon');
  stk(c, F.M, c.W - 2 * F.M, cy + R + 4 * u, c.H - F.M - 8 * u, [
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: t.ink, name: 'Headline', lines: 3, face: hf(k) },
    k.sub && { s: k.sub, size: 3 * u, color: t.muted, name: 'Subheading', lines: 3 },
  ], { anchor: 'middle', align: 'center', gap: 2 * u, extra: () => (k.items?.length ? [K.chips(c, k.items, { x: F.M, y: 0, maxW: c.W - 2 * F.M, size: Math.max(2.4 * u, c.minFont), bg: t.card, color: t.cardInk, center: true })] : []) });
  const fy = c.H - F.M - 4 * u;
  if (k.cta) pill(c, `${k.cta}${k.web ? '  ·  ' + k.web : ''}`, { x: c.W / 2, y: fy - 1.5 * u, size: 2.5 * u, bg: t.ink, color: t.bg, anchor: 'center', name: 'Call to action', maxW: c.W - 2 * F.M });
}

/** Chat conversation mock that ends in the hiring message. */
export function j4HireChat(c: Ctx, k: Copy) {
  const F = fx(c), u = c.u, p = c.pal, t = th(c, 'light');
  c.bg(lin(170, t.bg, mix(t.bg, p.accent2, 0.25)));
  const head = stk(c, F.M, c.W - 2 * F.M, F.M, c.H * 0.3, [
    k.kicker && { s: k.kicker, size: 2.6 * u, role: 'label', color: t.acc, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: t.ink, name: 'Headline', lines: 2, face: hf(k) },
  ], { anchor: 'top', gap: 1.6 * u });
  const msgs = (k.items ?? []).map(parts);
  const footY = c.H - F.M - 5 * u;
  const winX = F.M, winW = c.W - 2 * F.M, winY = head.bottom + 4 * u, winH = footY - 4 * u - winY;
  const n0 = c.objs.length;
  const win = c.rect(winX, winY, winW, winH, '#ffffff', 'Chat window', { radius: 3 * u, shadow: soft(c, 0.14, 1, 3) });
  c.rect(winX, winY, winW, 8 * u, mix(p.deco, '#ffffff', 0.4), 'Chat header', { radius: 3 * u });
  c.rect(winX, winY + 5 * u, winW, 3 * u, mix(p.deco, '#ffffff', 0.4), 'Chat header base');
  c.circle(winX + 5 * u, winY + 4 * u, 2.3 * u, p.accent, 'Chat avatar');
  T(c, lab(k, 'channel', '#general'), winX + 9 * u, winY + 2.3 * u, winW * 0.6, 2.6 * u, '#16181d', 'Chat channel', { role: 'head', maxLines: 1 });
  let y = winY + 11 * u;
  const bw = winW * 0.74, size = Math.max(2.9 * u * (F.tall ? 1.25 : 1), c.minFont);
  msgs.forEach((m, i) => {
    const me = m[1] === 'me' || i === msgs.length - 1;
    const bg = me ? p.accent : '#f1f2f4', ink = me ? p.onAccent : '#16181d';
    const tt = c.text(m[0], { x: 0, y: 0, w: bw - 5 * u, size, name: 'Chat message', color: ink, maxLines: 4 });
    c.hug(tt);
    const w = tt.w + 5 * u, h = tt.h + 3 * u;
    if (y + h > winY + winH - 3 * u) { c.drop(tt); return; }
    const x = me ? winX + winW - 3 * u - w : winX + 3 * u;
    const r = c.rect(x, y, w, h, bg, 'Chat bubble', { radius: 2.2 * u });
    tt.x = x + 2.5 * u; tt.y = y + 1.5 * u;
    c.front(tt); void r;
    y += h + 1.6 * u;
  });
  win.h = Math.min(winH, y - winY + 1.6 * u);
  const dy = (winH - win.h) / 2;
  for (const o of c.objs.slice(n0)) o.y = Math.round((o.y + dy) * 100) / 100;
  brandRow(c, k, F.M, footY, 4 * u, t.ink, p.accent);
  if (k.web) vc(T(c, k.web, c.W / 2, 0, c.W / 2 - F.M, 2.4 * u, t.muted, 'Website', { align: 'right', maxLines: 1 }), footY + 2 * u);
  void bot; void rr; void arrowR; void lt;
}
