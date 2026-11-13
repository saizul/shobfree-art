/**
 * W5-B animated posts: webinar / online event + thank-you (1:1 and 4:5).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, ONE, done, tall, box, lab, on, T, col, cta, foot, F, hface, mix, alpha, frame, grad, radial, pp, parts, dots, rays, sparkles, sparkle,
  heartD, ticket, plusField, winDots, rrect, ringD, ellPts, disc, blob, starRow,
} from './w5b-kit.ts';
import { bloom, branch } from './w4d-kit.ts';

/** Calendar date block (month band + day) as objects. */
function dateBlock(c: Ctx, x: number, y: number, s: number, month: string, day: string, col1: string, onCol: string, paper: string, ink: string): Obj[] {
  const u = c.u;
  const card = c.rect(x, y, s, s, paper, 'Date card', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  const band = c.rect(x, y, s, s * 0.3, col1, 'Date band', { radius: 1.6 * u });
  const band2 = c.rect(x, y + s * 0.15, s, s * 0.15, col1, 'Date band base');
  const m = T(c, month, x, y + s * 0.04, s, Math.max(c.minFont, s * 0.14), onCol, { name: 'Month', role: 'label', align: 'center', lines: 1 });
  m.y = y + s * 0.15 - m.h / 2;
  const d = T(c, day, x, 0, s, s * 0.42, ink, { name: 'Day', face: F.black(), align: 'center', lines: 1, maxH: s * 0.6 });
  d.y = y + s * 0.3 + (s * 0.7 - d.h) / 2;
  return [card, band, band2, m, d];
}

/* ============================== WEBINAR ============================== */

/** Speaker spotlight: arch portrait frame (drop-in), title, speaker, date card, register CTA. */
export function b5WebSpeaker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.path(W * 0.5, 0, W * 0.5, H, dots(W * 0.5, H, 12, Math.round(12 * H / W), 0.3 * u), pal.deco, 'Dot field'), E('fade', 0));
  const pw = t ? w * 0.5 : w * 0.42, phh = t ? H * 0.46 : H * 0.56;
  const px = W - M - pw, py = t ? M + 4 * u : (H - phh) / 2;
  an(c.rect(px + 2.4 * u, py + 2.4 * u, pw, phh, pal.accent, 'Portrait backdrop', { mask: { frame: 'arch' } }), E('rise', 100, 800));
  an(frame(c, px, py, pw, phh, 'arch', 'none', { name: 'Speaker photo frame' }), E('rise', 250, 800));
  const tw = t ? w : w - pw - 6 * u;
  const res = col(c, M, tw, t ? py + phh + 4 * u : M + 4 * u, H - M - 16 * u, [
    { s: k.kicker, size: 3.1 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 8.4 : 7) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 4, gap: 1.2 },
    { s: k.name, size: 3.8 * u, color: pal.ink, role: 'head', name: 'Speaker', lines: 1, gap: 2.4 },
    { s: k.role, size: 2.9 * u, color: pal.muted, name: 'Speaker role', lines: 2, gap: 0.5 },
  ], { anchor: t ? 'top' : 'middle' });
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Headline, E('rise', 650));
  an(res.o.Speaker, E('pan', 1000));
  an(res.o['Speaker role'], E('fade', 1150));
  const s = 13 * u, dy = H - M - s;
  const db = dateBlock(c, M, dy, s, lab(k, 'month', 'MAY'), lab(k, 'day', '14'), pal.accent, pal.onAccent, pal.surface, on(pal.ink, pal.surface));
  an(db, E('pop', 1300));
  const tl = T(c, k.time, M + s + 3 * u, dy + 0.8 * u, W * 0.4, 3.2 * u, pal.ink, { name: 'Time', role: 'label', lines: 2 });
  an(tl, E('fade', 1450));
  const cb = cta(c, k.cta ?? 'Register free', W - M, dy + s - 6.6 * u, 3 * u, pal.ink, on(pal.bg, pal.ink), 'right');
  an(cb, E('pop', 1600), LP('pulse', 1800));
  done(c, 7500);
}

/** Video window mock with LIVE badge (pulsing dot), play button, title; date + CTA under it. */
export function b5WebLive(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(grad(150, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, plusField(W, H, r, 14, 1.6 * u), pal.deco, 'Pluses'), E('fade', 0));
  const head = col(c, M, w, M, M + 12 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 100));
  const vw = w, vh = t ? H * 0.46 : H * 0.48, vx = M, vy = M + 8 * u;
  const winBg = pal.dark ? pal.surface : mix(pal.ink, '#000000', 0.15);
  an(c.rect(vx, vy, vw, vh, winBg, 'Video window', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1.5 * u, blur: 5 * u } }), E('rise', 200, 700));
  const bar = 6 * u;
  an(c.rect(vx, vy, vw, bar, mix(winBg, '#ffffff', 0.1), 'Window bar', { radius: 2.4 * u }), E('rise', 200, 700));
  an(c.path(vx + 2 * u, vy, bar * 2, bar, winDots(bar), alpha('#ffffff', 0.6), 'Window dots'), E('rise', 200, 700));
  const winInk = on('#ffffff', winBg);
  // live badge
  const [lb, lt] = cta(c, lab(k, 'live', 'LIVE'), vx + 4 * u, vy + bar + 4 * u, 2.8 * u, '#e5383b', '#ffffff', 'left', { radius: 0.8 * u, name: 'Live badge', ...({}) }) as [Obj, Obj];
  lt.x += 2.2 * u; lb.w += 2.2 * u;
  const dot = c.circle(lb.x + 2.4 * u, lb.y + lb.h / 2, 0.9 * u, '#ffffff', 'Live dot');
  an([lb, lt], E('pop', 700));
  an(dot, E('pop', 750), LP('pulse', 1000));
  const P = 14 * u;
  an(c.ellipse(vx + vw - 4 * u - P, vy + vh - 4 * u - P, P, P, pal.accent, 'Play button'), E('pop', 900), LP('breathe', 2200));
  an(c.path(vx + vw - 4 * u - P + P * 0.38, vy + vh - 4 * u - P + P * 0.28, P * 0.34, P * 0.44, pp([[0, 0], [P * 0.34, P * 0.22], [0, P * 0.44]]), pal.onAccent, 'Play icon'), E('pop', 950));
  const res = col(c, vx + 4 * u, vw - 8 * u - P - 3 * u, vy + bar + 12 * u, vy + vh - 4 * u, [
    { s: k.head, size: (t ? 8 : 7) * u, color: winInk, face: hface(c, k), name: 'Headline', lines: 3 },
    { s: k.name ? `with ${k.name}` : undefined, size: 3.2 * u, color: on('#d8d8e0', winBg), name: 'Host', lines: 1, gap: 1.6 },
  ], { anchor: 'bottom' });
  an(res.o.Headline, E('rise', 800));
  an(res.o.Host, E('fade', 1100));
  const low = col(c, M, w, vy + vh + 5 * u, H - M, [
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: (t ? 4.6 : 4) * u, color: pal.ink, face: hface(c, k), name: 'Date', lines: 2 },
    { s: k.sub, size: 3.1 * u, color: pal.muted, name: 'Subheading', lines: 2, gap: 1 },
    (kk: number) => cta(c, k.cta ?? 'Save my spot', M, 0, 3 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'left'),
  ], { anchor: 'middle', gap: 2.4 });
  an(low.o.Date, E('fade', 1300));
  an(low.o.Subheading, E('fade', 1450));
  an(low.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1650));
  const bl = k.brand ?? k.handle;
  if (bl) an(T(c, bl, W / 2, M, W / 2 - M, 2.6 * u, on(pal.muted, [pal.bg, pal.bg2]), { name: 'Brand', role: 'label', lines: 1, align: 'right' }), E('fade', 200));
  done(c, 7500);
}

/** Agenda: big date, session timeline with times and dots popping down the line. */
export function b5WebAgenda(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  const lw = t ? w : w * 0.34;
  const head = col(c, M, lw, M, t ? M + 40 * u : H - M, [
    { s: k.kicker, size: 3 * u, color: oa, role: 'label', name: 'Kicker', lines: 2 },
    { s: lab(k, 'day', '14'), size: (t ? 22 : 26) * u, color: oa, face: F.black(), name: 'Day', lines: 1, gap: 1 },
    { s: lab(k, 'month', 'May 2027'), size: 4 * u, color: oa, role: 'label', name: 'Month', lines: 1, gap: 0.4 },
    { s: k.head, size: (t ? 7 : 5.6) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 4, gap: 3 },
  ], { anchor: t ? 'top' : 'middle' });
  an(head.o.Kicker, E('fade', 0));
  an(head.o.Day, E('stomp', 150, 500));
  an(head.o.Month, E('fade', 400));
  an(head.o.Headline, E('rise', 550));
  const px = t ? M : M + lw + 5 * u, py = t ? head.bottom + 4 * u : M, pw = W - M - px, ph = H - M - py;
  an(c.rect(px, py, pw, ph, pal.surface, 'Agenda panel', { radius: 2.4 * u }), E('pan-right', 300, 700));
  const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface), acc = on(pal.accent, pal.surface, 3.2);
  const items = (k.items ?? []).slice(0, 5);
  const times = parts(lab(k, 'times'));
  const y0 = py + 6 * u, y1 = py + ph - (k.cta ? 13 : 5) * u;
  const rh = (y1 - y0) / Math.max(1, items.length);
  const lx = px + 19 * u;
  an(c.rect(lx - 0.2 * u, y0 + rh * 0.3, 0.4 * u, rh * (items.length - 1), pal.deco, 'Timeline'), E('wipe', 700, 900));
  items.forEach((it, i) => {
    const y = y0 + i * rh;
    const tm = T(c, times[i] ?? '', px + 4 * u, 0, 15 * u, 2.9 * u, acc, { name: `Time ${i + 1}`, face: F.mono(700), lines: 1 });
    tm.y = y + rh * 0.3 - tm.h / 2;
    const d = c.circle(lx, y + rh * 0.3, 1.3 * u, pal.accent, `Dot ${i + 1}`);
    const tt = T(c, it, lx + 4 * u, 0, px + pw - 4 * u - lx - 4 * u, (t ? 4.2 : 3.8) * u, ink, { name: `Session ${i + 1}`, face: hface(c, k), lines: 3, maxH: rh * 0.95 });
    tt.y = y + rh * 0.3 - Math.min(tt.h, tt.size * 1.3) / 2;
    an([tm, d], E('pop', 900 + i * 200));
    an(tt, E('rise', 950 + i * 200));
  });
  if (k.cta) an(cta(c, k.cta, px + 4 * u, py + ph - 10 * u, 3 * u, pal.accent, pal.onAccent, 'left'), E('pop', 2000), LP('pulse', 1800));
  void mut;
  done(c, Math.min(9000, 6500 + items.length * 400));
}

/** Panel discussion: three empty speaker frames in a row with names, topic headline, date strip. */
export function b5WebPanel(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 6);
  const t = tall(c);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.2, 1));
  an(c.path(-W * 0.2, H * 0.4, W * 1.4, H * 0.9, blob(W * 1.4, H * 0.9, r, 9, 0.12), pal.surface, 'Blob', { opacity: 0.7 }), E('rise', 0, 900));
  const head = col(c, M, w, M, t ? H * 0.36 : H * 0.38, [
    { s: k.kicker, size: 3.1 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 8.6 : 7.4) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, align: 'center', gap: 1.2 },
  ], { align: 'center', anchor: 'middle' });
  an(head.o.Kicker, E('fade', 100));
  an(head.o.Headline, E('rise', 250));
  const names = (k.items ?? []).slice(0, 3);
  const roles = parts(lab(k, 'roles'));
  const n = names.length;
  const g = 4 * u, D = Math.min((w - (n - 1) * g) / n * 0.82, (t ? 26 : 22) * u);
  const cw = (w - (n - 1) * g) / n;
  const sy0 = H - M - 9 * u;
  const blockH = D + 3 * u + 12 * u;
  const fy = t ? head.bottom + Math.max(5 * u, (sy0 - head.bottom - blockH) / 2) : head.bottom + 5 * u;
  names.forEach((nm, i) => {
    const x = M + i * (cw + g);
    const ring = c.ellipse(x + cw / 2 - D / 2 - 0.9 * u, fy - 0.9 * u, D + 1.8 * u, D + 1.8 * u, { t: 'none' }, `Speaker ${i + 1} ring`, { stroke: { c: pal.accent, w: 0.5 * u } });
    const f = frame(c, x + cw / 2 - D / 2, fy, D, D, 'circle', 'none', { name: `Speaker ${i + 1} photo frame` });
    const nt = T(c, nm, x, fy + D + 3 * u, cw, (t ? 3.6 : 3.2) * u, on(pal.ink, pal.surface), { name: `Speaker ${i + 1}`, role: 'head', align: 'center', lines: 2 });
    const rt = roles[i] ? T(c, roles[i], x, nt.y + nt.h + 0.4 * u, cw, 2.6 * u, on(pal.muted, pal.surface), { name: `Speaker ${i + 1} role`, align: 'center', lines: 2 }) : null;
    an([ring, f], E('pop', 600 + i * 200));
    an([nt, rt], E('rise', 700 + i * 200));
  });
  const sy = H - M - 9 * u;
  an(c.rect(M, sy, w, 9 * u, pal.ink, 'Date strip', { radius: 4.5 * u }), E('wipe', 1300, 700));
  const st = T(c, [k.date, k.time, k.place].filter(Boolean).join('   ·   '), M + 4 * u, 0, w - 8 * u, 3 * u, on(pal.bg, pal.ink), { name: 'Date', role: 'label', align: 'center', lines: 1 });
  st.y = sy + 4.5 * u - st.h / 2;
  an(st, E('fade', 1700));
  done(c, 7500);
}

/** "Save your seat" ticket: main part (title, date, time), stub with "free" and register, perforation. */
export function b5WebTicket(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 6);
  const t = tall(c);
  c.bg(pal.dark ? pal.bg : pal.accent);
  const bg0 = pal.dark ? pal.bg : pal.accent;
  an(c.path(0, 0, W, H, sparkles(W, H, r, 12, 1.4 * u, 3 * u), alpha(on('#ffffff', bg0), 0.35), 'Sparkles'), E('fade', 1300), LP('breathe', 3200));
  const head = col(c, M, w, M, t ? H * 0.24 : H * 0.2, [
    { s: k.kicker, size: 3.2 * u, color: on('#ffffff', bg0), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: lab(k, 'big', 'Save your seat'), size: (t ? 9 : 8) * u, color: on('#ffffff', bg0), face: hface(c, k), name: 'Big line', lines: 1, align: 'center', gap: 1 },
  ], { align: 'center', anchor: 'bottom' });
  an(head.o.Kicker, E('fade', 0));
  an(head.o['Big line'], E('rise', 150));
  const tw = w, th = t ? H * 0.56 : H * 0.6, tx = M, ty = head.bottom + 5 * u;
  const stubH = th * 0.3;
  an(c.path(tx, ty, tw, th, ticket(tw, th, 2.4 * u, 4 * u, 0.7), pal.surface, 'Ticket', { shadow: { c: alpha('#000000', 0.22), x: 0, y: 1.4 * u, blur: 5 * u } }), E('rise', 300, 800));
  let dash = '';
  for (let x = tx + 6 * u; x < tx + tw - 6 * u; x += 3 * u) dash += pp([[x, 0], [x + 1.6 * u, 0], [x + 1.6 * u, 0.4 * u], [x, 0.4 * u]]);
  an(c.path(0, ty + th * 0.7 - 0.2 * u, W, 0.4 * u, dash, pal.deco, 'Perforation'), E('wipe', 900));
  const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface), acc = on(pal.accent, pal.surface, 3.2);
  const res = col(c, tx + 6 * u, tw - 12 * u, ty + 5 * u, ty + th * 0.7 - 4 * u, [
    { s: k.head, size: (t ? 7.6 : 6.6) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 3 },
    { s: k.name ? `Hosted by ${k.name}` : undefined, size: 3 * u, color: mut, name: 'Host', lines: 1, gap: 1.4 },
    (kk: number) => {
      const out: Obj[] = [];
      const items = [[`lucide:calendar`, k.date], ['lucide:clock', k.time], ['lucide:video', k.place]].filter((x) => x[1]) as [string, string][];
      let x = tx + 6 * u;
      for (const [ic, s] of items) {
        const sz = 3 * u * Math.max(kk, 0.85);
        const i = c.icon(ic, x, 0, sz * 1.2, acc, `${s} icon`);
        const tt = T(c, s, x + sz * 1.6, 0, tw * 0.4, sz, ink, { name: `Detail ${out.length / 2 + 1}`, role: 'label', lines: 1 });
        c.hug(tt, 2);
        tt.y = i.y + (i.h - tt.h) / 2;
        x = tt.x + tt.w + 3 * u;
        out.push(i, tt);
      }
      // wrap if too wide
      if (x > tx + tw - 4 * u && out.length >= 4) {
        const dy = out[0]!.h + 1.6 * u;
        const last = out.slice(-2);
        const shift = last[0]!.x - (tx + 6 * u);
        for (const o of last) { o.x -= shift; o.y += dy; }
      }
      return out;
    },
  ], { anchor: 'middle', gap: 2.4 });
  an(res.o.Headline, E('rise', 700));
  an(res.o.Host, E('fade', 950));
  an(res.all.filter((o) => o.name?.includes('icon') || o.name?.startsWith('Detail')), E('fade', 1100));
  const sy = ty + th * 0.7;
  const fr = T(c, lab(k, 'price', 'FREE'), tx + 6 * u, 0, tw * 0.4, (t ? 9 : 8) * u, acc, { name: 'Price', face: F.black(), lines: 1 });
  fr.y = sy + stubH / 2 - fr.h / 2;
  an(fr, E('stomp', 1300, 500));
  const cb = cta(c, k.cta ?? 'Register now', tx + tw - 6 * u, sy + stubH / 2 - 3.4 * u, 3 * u, pal.ink, on(pal.bg, pal.ink), 'right');
  an(cb, E('pop', 1500), LP('pulse', 1800));
  const bl = [k.brand, k.web ?? k.handle].filter(Boolean).join('  ·  ');
  if (bl) an(T(c, bl, M, H - M * 0.55 - 2.6 * u, w, 2.6 * u, on('#ffffff', bg0), { name: 'Brand', role: 'label', lines: 1, align: 'center' }), E('fade', 1800));
  void stubH;
  done(c, 7500);
}

/* ============================== THANK YOU ============================== */

/** Big script "Thank you" with twinkling sparkles, corner lines, message + signature. */
export function b5ThanksScript(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(radial(pal.bg, pal.bg2, 0.5, 0.45, 0.9));
  const L = 14 * u, th = Math.max(2, 0.3 * u), inset = 5 * u;
  const corners = [[inset, inset, 1, 1], [W - inset, inset, -1, 1], [inset, H - inset, 1, -1], [W - inset, H - inset, -1, -1]] as const;
  corners.forEach(([x, y, sx, sy], i) => {
    const raw: [number, number][] = [[0, 0], [L, 0], [L, th], [th, th], [th, L], [0, L]];
    const d = pp(raw.map((q) => [sx > 0 ? q[0] : L - q[0], sy > 0 ? q[1] : L - q[1]] as [number, number]));
    an(c.path(sx > 0 ? x : x - L, sy > 0 ? y : y - L, L, L, d, pal.accent, `Corner ${i + 1}`), E('fade', i * 100, 600));
  });
  const S = [[0.1, 0.13, 5], [0.85, 0.1, 4], [0.86, 0.84, 6], [0.09, 0.86, 3.6], [0.5, 0.05, 2.6]] as const;
  S.forEach(([fx, fy, s], i) => an(c.path(W * fx, H * fy, s * u, s * u, sparkle(s * u), pal.accent2, `Sparkle ${i + 1}`), E('pop', 800 + i * 120), LP('breathe', 1800 + i * 300)));
  void r;
  const res = col(c, M, w, M + 4 * u, H - M - 4 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head ?? 'Thank you', size: (t ? 22 : 19) * u, color: pal.ink, face: hface(c, k, F.script()), name: 'Headline', lines: 2, align: 'center', gap: 1 },
    { s: k.sub, size: 3.6 * u, color: pal.muted, name: 'Message', lines: 4, align: 'center', gap: 2 },
    { s: k.name, size: 6 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3), face: F.sacr(), name: 'Signature', lines: 1, align: 'center', gap: 2.4 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 200));
  an(res.o.Headline, E('wipe', 400, 1100), LP('breathe', 4000));
  an(res.o.Message, E('fade', 1400));
  an(res.o.Signature, E('wipe', 1700, 800));
  done(c, 7500);
}

/** Rotating sunburst behind a bold "thanks", milestone number, confetti. */
export function b5ThanksBurst(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  const S = Math.max(W, H) * 1.6;
  an(c.path(W / 2 - S / 2, H * 0.44 - S / 2, S, S, rays(S, 28, 0.5), alpha(oa, 0.1), 'Sunburst'), E('fade', 0, 800), LP('spin', 36000));
  an(c.path(0, 0, W, H, plusField(W, H, r, 20, 2 * u), alpha(oa, 0.4), 'Confetti'), E('pop', 1200, 600), LP('breathe', 2600));
  const D = (t ? 70 : 64) * u;
  an(c.ellipse(W / 2 - D / 2, H * 0.44 - D / 2, D, D, pal.surface, 'Disc', { shadow: { c: alpha('#000000', 0.2), x: 0, y: 1.6 * u, blur: 5 * u } }), E('pop', 200, 700));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3);
  const res = col(c, W / 2 - D * 0.38, D * 0.76, H * 0.44 - D * 0.36, H * 0.44 + D * 0.36, [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head ?? 'Thanks', size: 14 * u, color: ink, face: hface(c, k, F.black()), name: 'Headline', lines: 1, align: 'center', gap: 0.6, upper: true },
    { s: k.head2, size: 9 * u, color: acc, face: hface(c, k, F.black()), name: 'Number', lines: 1, align: 'center', gap: 0.6 },
    { s: k.sub, size: 3.2 * u, color: on(pal.muted, pal.surface), name: 'Message', lines: 3, align: 'center', gap: 1.4 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 600));
  an(res.o.Headline, E('stomp', 750, 500), ONE('pulse', 900));
  an(res.o.Number, E('pop', 1050));
  an(res.o.Message, E('fade', 1300));
  an(foot(c, k, H - M - 2.8 * u, M, W - M, 2.7 * u, oa, { center: true }), E('fade', 1600));
  void w;
  done(c, 7000);
}

/** Floating hearts that hop at different speeds around a message card. */
export function b5ThanksHearts(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(grad(170, pal.bg, pal.bg2));
  const spots = [[0.1, 0.1, 9, -12], [0.78, 0.08, 7, 10], [0.84, 0.42, 11, 14], [0.06, 0.5, 6, -8], [0.16, 0.82, 8, 8], [0.76, 0.84, 10, -10], [0.48, 0.05, 5, 0]] as const;
  spots.forEach(([fx, fy, s, rot], i) => {
    const hs = s * u;
    an(c.path(W * fx, H * fy, hs, hs * 0.9, heartD(hs, hs * 0.9), i % 2 ? pal.accent : pal.accent2, `Heart ${i + 1}`, { rot }), E('rise', 200 + i * 120, 700), LP('hop', 1800 + i * 260));
  });
  const cw = w * 0.86, cx = (W - cw) / 2, cy = t ? H * 0.24 : H * 0.2, chh = H - 2 * cy;
  an(c.rect(cx, cy, cw, chh, pal.surface, 'Card', { radius: 3 * u, shadow: { c: alpha('#000000', 0.14), x: 0, y: 1.4 * u, blur: 5 * u } }), E('pop', 0, 700));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2), mut = on(pal.muted, pal.surface);
  const res = col(c, cx + 6 * u, cw - 12 * u, cy + 5 * u, cy + chh - 5 * u, [
    { s: k.kicker, size: 3 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 9.6 : 8.4) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 3, align: 'center', gap: 1.2 },
    { s: k.sub, size: 3.4 * u, color: mut, name: 'Message', lines: 4, align: 'center', gap: 1.6 },
    { s: [k.brand, k.handle].filter(Boolean).join('  ·  '), size: 2.6 * u, color: mut, role: 'label', name: 'Brand', lines: 2, align: 'center', gap: 2.6 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 400));
  an(res.o.Headline, E('rise', 550));
  an(res.o.Message, E('fade', 850));
  an(res.o.Brand, E('fade', 1100));
  done(c, 7000);
}

/** Folded greeting card mock: shaded left panel, handwritten note on the right, signature, gift tag. */
export function b5ThanksCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  c.bg(pal.bg2);
  const cw = W * 0.86, chh = t ? H * 0.7 : H * 0.72, cx = (W - cw) / 2, cy = (H - chh) / 2;
  const half = cw / 2;
  const left = pal.dark ? pal.accent : mix(pal.accent, '#ffffff', 0.25);
  an(c.rect(cx, cy, half, chh, left, 'Card cover', { shadow: { c: alpha('#000000', 0.15), x: -0.6 * u, y: 1.4 * u, blur: 4 * u } }), E('pan', 0, 800));
  an(c.rect(cx + half, cy, half, chh, pal.surface, 'Card inside', { shadow: { c: alpha('#000000', 0.15), x: 0.6 * u, y: 1.4 * u, blur: 4 * u } }), E('pan-right', 0, 800));
  an(c.rect(cx + half - 1.6 * u, cy, 3.2 * u, chh, { t: 'linear', angle: 90, stops: [{ o: 0, c: alpha('#000000', 0) }, { o: 0.5, c: alpha('#000000', 0.12) }, { o: 1, c: alpha('#000000', 0) }] }, 'Fold shade'), E('fade', 400));
  const lo = on(pal.onAccent, left);
  const cover = col(c, cx + 5 * u, half - 10 * u, cy + 5 * u, cy + chh - 5 * u, [
    { s: k.head ?? 'Thank you', size: (t ? 11 : 9.6) * u, color: lo, face: hface(c, k, F.script()), name: 'Headline', lines: 3, align: 'center' },
    (kk: number) => [c.path(cx + half / 2 - 6 * u * kk, 0, 12 * u * kk, 10.8 * u * kk, heartD(12 * u * kk, 10.8 * u * kk), mix(left, lo, 0.5), 'Heart')],
  ], { align: 'center', gap: 3 });
  an(cover.o.Headline, E('wipe', 600, 1000));
  an(cover.o.Heart, E('pop', 1300), LP('pulse', 1600));
  const ink = on('#1f2933', pal.surface);
  const inside = col(c, cx + half + 4.5 * u, half - 9 * u, cy + 5 * u, cy + chh - 5 * u, [
    { s: k.kicker, size: 3.4 * u, color: ink, face: F.hand(), name: 'Greeting', lines: 2 },
    { s: k.sub, size: (t ? 4.6 : 4.2) * u, color: ink, face: F.kalam(), name: 'Message', lines: 8, gap: 1.6 },
    { s: k.name, size: 5.4 * u, color: on(pal.accent, pal.surface, 3), face: F.sacr(), name: 'Signature', lines: 1, gap: 2.4 },
  ], { anchor: 'middle' });
  an(inside.o.Greeting, E('fade', 900));
  an(inside.o.Message, E('fade', 1100, 900));
  an(inside.o.Signature, E('wipe', 1900, 700));
  const bl = k.brand ?? k.handle;
  if (bl) an(T(c, bl, 0, cy + chh + (H - cy - chh) / 2 - 1.5 * u, W, 2.6 * u, on(pal.muted, pal.bg2), { name: 'Brand', role: 'label', lines: 1, align: 'center' }), E('fade', 2100));
  done(c, 8000);
}

/** Row of drawn blooms + leafy stems rising from the bottom, thank-you text above. */
export function b5ThanksFlowers(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(pal.bg);
  const gh = t ? H * 0.42 : H * 0.4, gy = H - gh;
  const greens = pal.dark ? ['#8fb59a', '#6c9a7a'] : ['#6f9a6a', '#4f7d55'];
  const n = 6;
  for (let i = 0; i < n; i++) {
    const x = W * (0.08 + (i / (n - 1)) * 0.84) + (r() - 0.5) * 3 * u;
    const top = gy + gh * (0.15 + r() * 0.3);
    const br = branch([x + (r() - 0.5) * 6 * u, H + 2 * u], [x, top], (r() - 0.5) * 8 * u, 4, 6 * u, 2.4 * u, 0.6 * u, { tipLeaf: false });
    const stem = c.path(0, 0, W, H, br.stem + br.leaves, greens[i % 2]!, `Stem ${i + 1}`);
    const R = (5 + r() * 3) * u;
    const [pet, cen] = bloom(x, top, R, 5 + (i % 3), r() * 2, 0.6);
    const petals = c.path(0, 0, W, H, pet, i % 3 === 0 ? pal.accent : i % 3 === 1 ? pal.accent2 : mix(pal.accent, '#ffffff', 0.45), `Bloom ${i + 1}`);
    const centre = c.path(0, 0, W, H, cen, pal.dark ? '#f5d77a' : '#f2c14e', `Bloom ${i + 1} centre`);
    an(stem, E('rise', 200 + i * 120, 800));
    an([petals, centre], E('pop', 700 + i * 140, 550));
  }
  const res = col(c, M, w, M, gy - 2 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head ?? 'Thank you', size: (t ? 13 : 11) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
    { s: k.sub, size: 3.5 * u, color: pal.muted, name: 'Message', lines: 3, align: 'center', gap: 1.6 },
    { s: [k.brand, k.handle].filter(Boolean).join('  ·  '), size: 2.6 * u, color: pal.muted, role: 'label', name: 'Brand', lines: 1, align: 'center', gap: 2.4 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 0));
  an(res.o.Headline, E('rise', 150));
  an(res.o.Message, E('fade', 500));
  an(res.o.Brand, E('fade', 700));
  done(c, 7000);
}

void rrect; void ringD; void ellPts; void disc; void starRow; void dots;
