/**
 * W6-G animated 16:9 videos (1920 × 1080): luxe intro, kinetic words, end screen, lower third, quote, stats,
 * photo slideshow, product spotlight, event teaser, chapter card, top-3 countdown, review card, property tour,
 * travel route, news explainer. Every entrance ends and no exit starts before mid-page (`end()` / `done()`).
 * Original compositions; people slots are empty drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, X, an, loop, withAlpha, mix, NONE, ak, on, grain, mesh, hair, end, sg, big, chip6, tx6, vmid, shot6, face6, bleed6, scrim,
  acc3, rd6, lab6, parts, P, stag, rr, spark, star6, seal,
} from './w6g-kit.ts';
import { contours } from './w5g-kit.ts';

const exitAll = (objs: (Obj | null | undefined)[], gap = 0, ms = 500) => objs.forEach((o) => { if (o?.anim) o.anim.exit = X('fade', gap, ms); });

/** Luxe intro: gold hairlines wipe out from the centre, monogram ring, serif title, tagline; fades out. */
export function g6VdIntroLuxe(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.75, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const g = grain(c, '#ffffff', 1600, 0.035);
  const D = 16 * u, cy = H * 0.3;
  const ring = an(c.circle(W / 2, cy, D / 2, NONE, 'Monogram ring', { stroke: { c: t.accent, w: 0.25 * u } }), E('pop', 200, 700), loop('breathe', 3200));
  const mono = an(vmid(tx6(c, (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1), W / 2 - D / 2, 0, D, 8, t.accent, s.y.h, { name: 'Monogram', align: 'center', lines: 1 }), cy), E('fade', 500, 700));
  const lw = W * 0.34;
  const l1 = an(hair(c, W / 2 - lw / 2, H * 0.44, lw, t.accent, 'Top hairline', 0.18), E('wipe', 600, 800));
  const ti = big(c, k.head, W * 0.12, H * 0.46, W * 0.76, H * 0.66, { size: 14, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle', lines: 2 });
  stag(ti.objs, 'rise', 900, 200, 800);
  const l2 = an(hair(c, W / 2 - lw / 2, H * 0.68, lw, t.accent, 'Bottom hairline', 0.18), E('wipe', 1100, 800));
  const sub = an(tx6(c, k.sub, W * 0.15, H * 0.72, W * 0.7, 2.8, t.muted, s.y.i, { name: 'Tagline', align: 'center', lines: 1 }), E('fade', 1700, 700));
  const kick = an(tx6(c, k.kicker, W * 0.15, H * 0.86, W * 0.7, 2.3, ak(s), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 2000, 600));
  exitAll([ring, mono, l1, l2, sub, kick, ...ti.objs], 0, 600);
  void g;
  end(c, k, 7000);
}

/** Kinetic words: one huge word per page on alternating colours, then the title + handle. */
export function g6VdKinetic(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  const words = (k.items ?? []).slice(0, 3);
  const bgs = [t.accent, t.bg, t.accent2];
  words.forEach((w, i) => {
    if (i) c.newPage(`Word ${i + 1}`);
    const bg = bgs[i % 3]!;
    c.bg(bg);
    const ink = rd6(bg, i === 1 ? t.ink : '#111111', 4.8);
    an(c.rect(0, H * 0.78, W, H * 0.22, withAlpha(ink, 0.08), 'Floor band'), E('wipe', 0, 500));
    const o = big(c, w, M, M, W - 2 * M, H - M, { size: 40, color: ink, face: s.y.h, align: 'center', anchor: 'middle', upper: true });
    stag(o.objs, 'stomp', 150, 100, 500);
    an(tx6(c, `0${i + 1}`, M, M, 12 * u, 3.6, ink, s.y.l, { name: 'Counter', lines: 1 }), E('fade', 0, 400));
  });
  c.newPage('Title');
  c.bg(t.bg);
  an(c.rect(0, 0, W * 0.04, H, t.accent, 'Edge bar'), E('wipe', 0, 500));
  const ti = big(c, k.head, M * 1.4, M, W - 2.8 * M, H * 0.72, { size: 16, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', lines: 2 });
  stag(ti.objs, 'rise', 150, 150, 600);
  const ch = chip6(c, k.handle, M * 1.4, H * 0.78, 3, t.ink, { name: 'Handle', fg: rd6(t.ink, t.bg), upper: true });
  if (ch) an(ch, E('pop', 900, 500));
  end(c, k, 3600, { type: lab6(k, 'tr', 'push'), ms: 400 });
}

/** End screen: two 16:9 drop-in video frames, channel circle frame, thanks title, follow pill with bell. */
export function g6VdEndScreen(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg({ t: 'linear', angle: 135, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  c.path(0, 0, W, H, P.dotsD(W, H, 4 * u, 0.22 * u), withAlpha(t.ink, 0.06), 'Dots');
  const vw = W * 0.34, vh = vw * 9 / 16, vx = W - M - vw;
  const labs = parts(lab6(k, 'next', 'Watch next|Most popular'));
  [0, 1].forEach((i) => {
    const y = H * 0.12 + i * (vh + 9 * u);
    an(c.rect(vx - 0.8 * u, y - 0.8 * u, vw + 1.6 * u, vh + 1.6 * u, i ? t.accent2 : t.accent, `Frame edge ${i + 1}`, { radius: 2 * u }), E('pan', 300 + i * 200, 600));
    an(face6(c, vx, y, vw, vh, 'rounded', { name: `Video frame ${i + 1}`, radius: 1.6 * u }), E('pan', 350 + i * 200, 600));
    an(tx6(c, labs[i], vx, y + vh + 1.8 * u, vw, 2.6, t.ink, s.y.l, { name: `Video label ${i + 1}`, lines: 1 }), E('fade', 700 + i * 200, 400));
  });
  const D = 22 * u;
  an(c.circle(M + D / 2, H * 0.2 + D / 2, D / 2 + 0.8 * u, t.accent, 'Avatar ring'), E('pop', 100, 500), loop('pulse', 2400));
  an(face6(c, M, H * 0.2, D, D, 'circle', { name: 'Channel photo frame' }), E('pop', 150, 500));
  const ti = big(c, k.head, M, H * 0.2 + D + 4 * u, W * 0.45, H * 0.7, { size: 9, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 3 });
  stag(ti.objs, 'rise', 400, 150, 600);
  const pill = chip6(c, k.cta ?? 'Subscribe', M, H * 0.78, 3.2, t.accent, { name: 'Follow button', fg: on(t.accent, t.onAccent), face: s.y.h });
  if (pill) {
    an(pill, E('pop', 1000, 500), loop('pulse', 1800));
    const bx = pill[0].x + pill[0].w + 2 * u, bs = pill[0].h;
    an(c.circle(bx + bs / 2, pill[0].y + bs / 2, bs / 2, t.surface, 'Bell disc'), E('pop', 1200, 400));
    an(c.icon('lucide:bell', bx + bs * 0.25, pill[0].y + bs * 0.25, bs * 0.5, rd6(t.surface, t.ink, 3), 'Bell'), E('pop', 1250, 400), loop('wobble', 2000));
  }
  an(tx6(c, k.handle, M, H - M - 2 * u, W * 0.45, 2.4, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 1300, 400));
  end(c, k, 10000);
}

/** Lower third: b-roll photo, accent block wipe, name bar + role bar, corner bug. */
export function g6VdLowerThird(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  an(bleed6(c, k, 0, 0, 0, W, H, [t.bg2, t.bg]), E('fade', 0, 600));
  an(scrim(c, 0, H * 0.5, W, H * 0.5, '#000000', 0, 0.55, 0.2, 'Bottom shade'), E('fade', 0, 500));
  const y = H * 0.7, bh = 9 * u;
  an(c.rect(M, y, 2 * u, bh * 1.75, t.accent, 'Accent block'), E('wipe', 300, 400));
  const nm = tx6(c, k.name, 0, 0, W * 0.5, 4.6, rd6(t.surface, t.ink), s.y.h, { name: 'Name', lines: 1 });
  if (nm) c.hug(nm);
  const nw = (nm?.w ?? 30 * u) + 6 * u;
  const bar1 = an(c.rect(M + 2 * u, y, nw, bh, t.surface, 'Name bar'), E('wipe', 500, 500));
  if (nm) { nm.x = M + 5 * u; vmid(nm, y + bh / 2); c.front(nm); an(nm, E('fade', 800, 400)); }
  const rl = tx6(c, k.role, 0, 0, W * 0.5, 2.6, on(t.accent, t.onAccent), s.y.l, { name: 'Role', lines: 1 });
  if (rl) c.hug(rl);
  const rw = (rl?.w ?? 20 * u) + 6 * u, ry = y + bh;
  an(c.rect(M + 2 * u, ry, rw, bh * 0.75, t.accent, 'Role bar'), E('wipe', 700, 500));
  if (rl) { rl.x = M + 5 * u; vmid(rl, ry + bh * 0.375); c.front(rl); an(rl, E('fade', 1000, 400)); }
  const bug = chip6(c, k.brand, W - M, M, 2.4, withAlpha('#000000', 0.55), { anchor: 'right', name: 'Corner bug', fg: '#ffffff', upper: true });
  if (bug) an(bug, E('fade', 200, 500));
  const kc = chip6(c, k.kicker, M + 2 * u, y - 7 * u, 2.4, withAlpha('#000000', 0.72), { name: 'Kicker', fg: '#ffffff', upper: true, radius: 0.3 });
  if (kc) an(kc, E('fade', 1100, 400));
  void bar1;
  end(c, k, 6000);
}

/** Quote: oversized quote marks, quote lines fade in, author rule + name, soft texture. */
export function g6VdQuote(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 9 * u;
  c.bg(t.bg);
  an(c.circle(W * 0.85, H * 0.15, 30 * u, withAlpha(t.accent2, 0.25), 'Soft circle'), E('fade', 0, 900));
  grain(c, t.dark ? '#ffffff' : '#000000', 1400, 0.04);
  an(tx6(c, '“', M - 2 * u, M - 8 * u, 30 * u, 30, acc3(s), s.y.h, { name: 'Quote mark', lines: 1 }), E('pop', 100, 600));
  const q = big(c, k.quote, M, H * 0.2, W * 0.8, H * 0.74, { size: 10.5, color: t.ink, mark: acc3(s), face: s.y.i, anchor: 'middle', gap: 0.8, lines: 5 });
  stag(q.objs, 'fade', 500, 350, 700);
  const ay = Math.min(H - M - 6 * u, q.bottom + 5 * u);
  an(hair(c, M, ay + 1.6 * u, 8 * u, t.accent, 'Author rule', 0.3), E('wipe', 1800, 500));
  an(tx6(c, k.author, M + 11 * u, ay, W * 0.6, 3, t.ink, s.y.l, { name: 'Author', lines: 1 }), E('fade', 2000, 600));
  an(tx6(c, k.handle, W - M - W * 0.3, H - M, W * 0.3, 2.3, t.muted, s.y.l, { name: 'Handle', align: 'right', lines: 1 }), E('fade', 2200, 500));
  end(c, k, 9000);
}

/** Stats: page 1 title + three KPI tiles, page 2 bar chart rising + takeaway. */
export function g6VdStats(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  an(tx6(c, k.kicker, M, M, W * 0.6, 2.6, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 5 * u, W - 2 * M, H * 0.44, { size: 9, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 2 });
  stag(ti.objs, 'rise', 200, 150, 600);
  const st = (k.stats ?? []).slice(0, 3), gap = 3 * u, tw = (W - 2 * M - 2 * gap) / 3, ty = H * 0.5, th = H - ty - M;
  st.forEach((x, i) => {
    const tx = M + i * (tw + gap), fill = i === 0 ? t.accent : t.surface, ink = i === 0 ? on(t.accent, t.onAccent) : rd6(t.surface, t.ink);
    const card = c.rect(tx, ty, tw, th, fill, `KPI card ${i + 1}`, { radius: 2.4 * u });
    const v = tx6(c, x.v, tx + 4 * u, ty + 4 * u, tw - 8 * u, 12, ink, s.y.h, { name: `KPI value ${i + 1}`, lines: 1 });
    const l = tx6(c, x.l, tx + 4 * u, ty + th - 9 * u, tw - 8 * u, 2.8, ink, s.y.b, { name: `KPI label ${i + 1}`, lines: 2 });
    an(card, E('rise', 800 + i * 200, 500));
    an(v, E('pop', 1000 + i * 200, 500));
    an(l, E('fade', 1100 + i * 200, 400));
  });
  c.newPage('Chart');
  c.bg(t.bg);
  an(tx6(c, lab6(k, 'chart', 'Year by year'), M, M, W * 0.6, 3.2, t.ink, s.y.h, { name: 'Chart title', lines: 1 }), E('fade', 0, 400));
  const bars = (k.items ?? []).slice(0, 6).map((x) => { const [a, b] = x.split('|'); return [a!.trim(), Number(b)] as [string, number]; });
  const max = Math.max(...bars.map((b) => b[1]), 1), cx0 = M, cw = W * 0.6, cy0 = M + 10 * u, ch = H - cy0 - M - 6 * u, bw = cw / bars.length;
  an(c.rect(cx0, cy0 + ch, cw, Math.max(2, 0.15 * u), withAlpha(t.ink, 0.4), 'Axis'), E('wipe', 100, 500));
  bars.forEach(([lab, v], i) => {
    const h = (v / max) * (ch - 6 * u), x = cx0 + i * bw + bw * 0.18;
    an(c.rect(x, cy0 + ch - h, bw * 0.64, h, i === bars.length - 1 ? t.accent : mix(t.accent, t.bg, 0.55), `Bar ${i + 1}`, { radius: 0.8 * u }), E('rise', 300 + i * 150, 600));
    an(tx6(c, lab, x - bw * 0.1, cy0 + ch + 1.4 * u, bw * 0.84, 2.4, t.muted, s.y.l, { name: `Bar label ${i + 1}`, align: 'center', lines: 1 }), E('fade', 400 + i * 150, 400));
  });
  const tk = W * 0.66, tw2 = W - tk - M;
  an(c.rect(tk, cy0, tw2, ch, t.surface, 'Takeaway card', { radius: 2.4 * u }), E('pan', 1200, 600));
  an(tx6(c, lab6(k, 'take', 'Steady growth'), tk + 4 * u, cy0 + 4 * u, tw2 - 8 * u, 4.6, rd6(t.surface, t.ink), s.y.h, { name: 'Takeaway', lines: 3 }), E('fade', 1500, 500));
  an(tx6(c, k.note, tk + 4 * u, cy0 + ch - 12 * u, tw2 - 8 * u, 2.4, rd6(t.surface, t.muted), s.y.b, { name: 'Note', lines: 3 }), E('fade', 1700, 500));
  end(c, k, 7000, { type: 'slide', ms: 600 });
}

/** Slideshow: full photo pages with a slow pan, caption card, page counter; dissolves. */
export function g6VdSlides(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  const caps = (k.items ?? []).slice(0, 5);
  caps.forEach((cap, i) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    c.bg(t.bg);
    an(bleed6(c, k, i, 0, 0, W, H, [t.bg2, t.accent2]), E(i % 2 ? 'pan' : 'pan-right', 0, 1500));
    an(scrim(c, 0, H * 0.45, W * 0.7, H * 0.55, '#000000', 30, 0.55, 0.15, 'Caption shade'), E('fade', 0, 500));
    const [kk, line] = cap.split('|').map((x) => x.trim());
    const cw = W * 0.46, ch = 20 * u, cy = H - M - ch;
    an(c.rect(M, cy, cw, ch, withAlpha(t.bg, 0.92), 'Caption card', { radius: 1.6 * u }), E('rise', 400, 600));
    an(tx6(c, i === 0 ? k.kicker : kk, M + 3.5 * u, cy + 3.5 * u, cw - 7 * u, 2.4, ak(s, t.bg, 5.2), s.y.l, { name: 'Caption kicker', lines: 1 }), E('fade', 700, 400));
    const hd = big(c, i === 0 ? k.head : line, M + 3.5 * u, cy + 7.5 * u, cw - 7 * u, cy + ch - 3 * u, { size: 6.4, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', lines: 2 });
    stag(hd.objs, 'rise', 800, 120, 500);
    const cn = chip6(c, `${String(i + 1).padStart(2, '0')} / ${String(caps.length).padStart(2, '0')}`, W - M, M, 2.4, withAlpha('#000000', 0.7), { anchor: 'right', name: 'Counter', fg: '#ffffff' });
    if (cn) an(cn, E('fade', 300, 400));
  });
  end(c, k, 5000, { type: 'dissolve', ms: 700 });
}

/** Product spotlight: circular product photo with an orbit ring, price seal, features, CTA. */
export function g6VdProduct(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  an(mesh(c, [mix(t.accent2, t.bg, 0.5), t.bg2], [[0.75, 0.45, 0.45], [0.2, 0.9, 0.4]]), E('fade', 0, 800));
  const D = H * 0.66, cx = W * 0.7, cy = H * 0.5;
  an(c.ellipse(cx - D * 0.66, cy - D * 0.2, D * 1.32, D * 0.4, NONE, 'Orbit ring', { stroke: { c: withAlpha(t.ink, 0.35), w: 0.25 * u }, rot: -12 }), E('fade', 200, 700), loop('spin', 12000));
  an(c.circle(cx, cy, D / 2 + 1.4 * u, t.surface, 'Photo ring'), E('pop', 100, 600));
  an(shot6(c, k, 0, cx - D / 2, cy - D / 2, D, D, 'circle', { name: 'Product photo' }), E('pop', 200, 700));
  const SD = 20 * u, sx = cx + D * 0.28, sy = cy - D * 0.56;
  an(c.path(sx, sy, SD, SD, seal(SD, 20, 0.88), t.accent, 'Price seal', { rot: 8 }), E('pop', 1200, 500), loop('pulse', 1800));
  const pr = tx6(c, k.price, sx + SD * 0.12, 0, SD * 0.76, 4.8, on(t.accent, t.onAccent), s.y.h, { name: 'Price', align: 'center', lines: 1, extra: { rot: 8 } });
  vmid(pr, sy + SD / 2);
  if (pr) { c.overlapOk.add(pr.id); an(pr, E('pop', 1300, 500)); }
  an(tx6(c, k.kicker, M, M, W * 0.45, 2.6, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 300, 400));
  const ti = big(c, k.head, M, M + 6 * u, W * 0.44, H * 0.5, { size: 13, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 3 });
  stag(ti.objs, 'rise', 400, 150, 600);
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const y = H * 0.56 + i * 7.5 * u;
    an(c.circle(M + 1.4 * u, y + 1.8 * u, 1.1 * u, t.accent, `Bullet ${i + 1}`), E('pop', 1000 + i * 180, 300));
    an(tx6(c, it, M + 4.5 * u, y, W * 0.38, 3, t.ink, { ...s.y.b, weight: 600 }, { name: `Feature ${i + 1}`, lines: 1 }), E('pan-right', 1000 + i * 180, 450));
  });
  const ct = chip6(c, k.cta, M, H - M - 7 * u, 2.8, t.ink, { name: 'Call to action', fg: rd6(t.ink, t.bg), upper: true });
  if (ct) an(ct, E('pop', 1700, 500), loop('pulse', 2000));
  end(c, k, 8000);
}

/** Event teaser: page 1 big date block + title, page 2 details rows + CTA. */
export function g6VdEvent(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  c.path(0, 0, W, H, P.gridD(W, H, 6 * u, Math.max(1, 0.08 * u)), withAlpha(t.ink, 0.06), 'Grid');
  const [day, mon] = parts(k.date ?? '12|Jun');
  const bw = 34 * u, bh = 40 * u, bx = W - M - bw, by = (H - bh) / 2;
  an(c.rect(bx, by, bw, bh, t.accent, 'Date block', { radius: 2 * u }), E('drop', 200, 700));
  const dd = tx6(c, day, bx, by + 3 * u, bw, 18, on(t.accent, t.onAccent), s.y.h, { name: 'Day', align: 'center', lines: 1 });
  an(dd, E('pop', 600, 500));
  an(tx6(c, mon, bx, by + bh - 9 * u, bw, 4, on(t.accent, t.onAccent), s.y.l, { name: 'Month', align: 'center', lines: 1 }), E('fade', 800, 400));
  an(tx6(c, k.kicker, M, M, W * 0.5, 2.6, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 6 * u, W - bw - 3 * M, H - M - 8 * u, { size: 13, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', lines: 3 });
  stag(ti.objs, 'rise', 300, 150, 600);
  an(tx6(c, k.brand, M, H - M - 3 * u, W * 0.5, 2.4, t.muted, s.y.l, { name: 'Host', lines: 1 }), E('fade', 1200, 400));
  c.newPage('Details');
  c.bg(t.bg2);
  an(tx6(c, lab6(k, 'dh', 'The details'), M, M, W * 0.6, 4.4, t.ink, s.y.h, { name: 'Details title', lines: 1 }), E('rise', 100, 500));
  const rows: [string, string | undefined][] = [['lucide:clock', k.time], ['lucide:map-pin', k.place], ['lucide:ticket', k.price]];
  rows.filter((r) => r[1]).forEach(([ic, txt], i) => {
    const y = M + 14 * u + i * 13 * u;
    an(c.circle(M + 4 * u, y + 4 * u, 4 * u, t.accent, `Row disc ${i + 1}`), E('pop', 400 + i * 200, 400));
    an(c.icon(ic, M + 2 * u, y + 2 * u, 4 * u, on(t.accent, t.onAccent), `Row icon ${i + 1}`), E('pop', 450 + i * 200, 400));
    an(vmid(tx6(c, txt, M + 12 * u, 0, W * 0.6, 4, t.ink, { ...s.y.b, weight: 600 }, { name: `Row ${i + 1}`, lines: 1 }), y + 4 * u), E('pan-right', 500 + i * 200, 500));
  });
  const ct = chip6(c, k.cta, M, H - M - 9 * u, 3.4, t.ink, { name: 'Call to action', fg: rd6(t.ink, t.bg2), upper: true });
  if (ct) an(ct, E('pop', 1300, 500), loop('pulse', 1800));
  an(tx6(c, k.web, W - M - W * 0.4, H - M - 6.5 * u, W * 0.4, 2.8, t.muted, s.y.l, { name: 'Website', align: 'right', lines: 1 }), E('fade', 1400, 400));
  end(c, k, 6000, { type: 'wipe', ms: 600 });
}

/** Chapter card: giant outlined numeral, title, kicker, progress line. */
export function g6VdChapter(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 8 * u;
  c.bg(t.bg);
  const num = tx6(c, lab6(k, 'n', '01'), M - 2 * u, 0, W * 0.4, 60, t.accent, s.y.h, { name: 'Chapter numeral', lines: 1, extra: { hollow: true, stroke: { c: t.accent, w: 0.35 * u } } });
  if (num) { vmid(num, H * 0.5); an(num, E('fade', 0, 900)); }
  const x0 = W * 0.48, w = W - x0 - M;
  an(tx6(c, k.kicker ?? 'Chapter', x0, H * 0.3, w, 2.8, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 400, 500));
  const ti = big(c, k.head, x0, H * 0.36, w, H * 0.7, { size: 9, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 3 });
  stag(ti.objs, 'rise', 600, 150, 700);
  an(c.rect(x0, H * 0.78, w, Math.max(2, 0.15 * u), withAlpha(t.ink, 0.2), 'Progress track'), E('fade', 800, 400));
  const p = Number(lab6(k, 'p', '25')) / 100;
  an(c.rect(x0, H * 0.78 - 0.15 * u, w * p, Math.max(3, 0.45 * u), t.accent, 'Progress'), E('wipe', 1000, 1000));
  an(tx6(c, k.sub, x0, H * 0.81, w, 2.6, t.muted, s.y.b, { name: 'Subheading', lines: 1 }), E('fade', 1300, 500));
  end(c, k, 5500);
}

/** Top-3 countdown: intro page, then #3, #2, #1 pages with a big number and a photo frame; pushes. */
export function g6VdCountdown(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  c.path(0, 0, W, H, P.stripesD(W, H, 6 * u, 1.5 * u, 1), withAlpha(t.ink, 0.04), 'Stripes');
  an(tx6(c, k.kicker, M, M, W * 0.6, 2.8, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 6 * u, W - 2 * M, H - M - 8 * u, { size: 18, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', upper: true, lines: 2 });
  stag(ti.objs, 'stomp', 200, 150, 500);
  an(tx6(c, k.handle, M, H - M - 3 * u, W * 0.5, 2.4, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 900, 400));
  const items = (k.items ?? []).slice(0, 3);
  items.forEach((it, i) => {
    const rank = items.length - i;
    c.newPage(`Number ${rank}`);
    const bg = rank === 1 ? t.accent : i % 2 ? t.bg2 : t.bg;
    c.bg(bg);
    const ink = rank === 1 ? on(t.accent, t.onAccent) : t.ink;
    const pw = W * 0.5, ph = H - 2 * M;
    an(c.rect(W - M - pw + 1.4 * u, M + 1.4 * u, pw, ph, ink, 'Photo shadow', { radius: 2 * u }), E('pan', 100, 600));
    an(shot6(c, k, i, W - M - pw, M, pw, ph, 'rounded', { radius: 2 * u, name: `Pick ${rank}` }), E('pan', 150, 600));
    an(tx6(c, `#${rank}`, M, M - 2 * u, W * 0.4, 30, rank === 1 ? ink : acc3(s, bg), s.y.h, { name: 'Rank', lines: 1 }), E('stomp', 200, 500));
    const [a, b] = it.split('|').map((x) => x.trim());
    const nm = big(c, a, M, H * 0.52, W * 0.4, H * 0.76, { size: 10, color: ink, face: s.y.h, anchor: 'top', lines: 2 });
    stag(nm.objs, 'rise', 600, 120, 500);
    an(tx6(c, b, M, H * 0.78, W * 0.38, 2.8, rank === 1 ? ink : t.muted, s.y.b, { name: 'Why', lines: 2 }), E('fade', 900, 400));
  });
  end(c, k, 4000, { type: 'push', ms: 450 });
}

/** Review card: stars pop, quote, round drop-in avatar, name + company, soft card on a tint. */
export function g6VdReview(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 8 * u;
  c.bg(t.bg2);
  an(c.circle(W * 0.1, H * 0.9, 34 * u, withAlpha(t.accent, 0.2), 'Blob'), E('fade', 0, 800));
  const cx = W * 0.14, cy = H * 0.14, cw = W * 0.72, ch = H * 0.72;
  an(c.rect(cx, cy, cw, ch, t.surface, 'Card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1.5 * u, blur: 5 * u } }), E('rise', 100, 700));
  const ink = rd6(t.surface, t.ink);
  for (let i = 0; i < 5; i++) an(c.path(cx + 6 * u + i * 5.2 * u, cy + 6 * u, 4.2 * u, 4.2 * u, star6(4.2 * u), i < Number(lab6(k, 'stars', '5')) ? '#f5b301' : withAlpha(ink, 0.2), `Star ${i + 1}`), E('pop', 500 + i * 120, 350));
  const q = big(c, k.quote, cx + 6 * u, cy + 14 * u, cw - 12 * u, cy + ch - 20 * u, { size: 7.4, color: ink, face: s.y.i, anchor: 'top', gap: 0.6, lines: 4 });
  stag(q.objs, 'fade', 1100, 250, 600);
  const D = 11 * u, ay = cy + ch - D - 5 * u;
  an(face6(c, cx + 6 * u, ay, D, D, 'circle', { name: 'Customer photo frame' }), E('pop', 1800, 400));
  an(vmid(tx6(c, k.author, cx + 6 * u + D + 3 * u, 0, cw * 0.5, 3, ink, s.y.h, { name: 'Author', lines: 1 }), ay + D * 0.35), E('fade', 1900, 400));
  an(vmid(tx6(c, k.role, cx + 6 * u + D + 3 * u, 0, cw * 0.5, 2.4, rd6(t.surface, t.muted), s.y.b, { name: 'Company', lines: 1 }), ay + D * 0.75), E('fade', 2000, 400));
  an(tx6(c, k.brand, cx + cw - 6 * u - cw * 0.3, ay + D * 0.35, cw * 0.3, 2.6, ak(s, t.surface), s.y.l, { name: 'Brand', align: 'right', lines: 1 }), E('fade', 2100, 400));
  end(c, k, 8000);
}

/** Property tour: page 1 hero photo + address, page 2 two photos + specs, page 3 price + agent contact. */
export function g6VdTour(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  an(bleed6(c, k, 0, 0, 0, W, H, [t.bg2, t.bg]), E('pan', 0, 1500));
  an(scrim(c, 0, 0, W * 0.6, H, t.bg, 90, 0.9, 0.35, 'Side shade'), E('fade', 0, 600));
  an(tx6(c, k.kicker, M, M, W * 0.4, 2.6, ak(s, t.bg, 5.6), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  const ti = big(c, k.head, M, H * 0.3, W * 0.42, H * 0.7, { size: 13, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', lines: 3 });
  stag(ti.objs, 'rise', 400, 150, 700);
  an(tx6(c, k.place, M, H - M - 4 * u, W * 0.42, 2.8, t.muted, s.y.b, { name: 'Address', lines: 1 }), E('fade', 1000, 500));
  c.newPage('Inside');
  c.bg(t.bg);
  const pw = (W - 2 * M - 2 * u) / 2, ph = H * 0.62;
  an(shot6(c, k, 1, M, M, pw, ph, 'rounded', { radius: 1.6 * u, name: 'Room photo 1' }), E('pan-right', 0, 700));
  an(shot6(c, k, 2, M + pw + 2 * u, M, pw, ph, 'rounded', { radius: 1.6 * u, name: 'Room photo 2' }), E('pan', 150, 700));
  const specs = (k.items ?? []).slice(0, 4), icons = k.icons ?? ['lucide:bed', 'lucide:bath', 'lucide:ruler', 'lucide:car'];
  const sw = (W - 2 * M) / specs.length;
  specs.forEach((sp, i) => {
    const x = M + i * sw, y = M + ph + 6 * u;
    an(c.icon(icons[i] ?? 'lucide:check', x, y, 5 * u, acc3(s), `Spec icon ${i + 1}`), E('pop', 600 + i * 150, 400));
    an(tx6(c, sp, x + 7 * u, y + 0.4 * u, sw - 8 * u, 3.4, t.ink, { ...s.y.b, weight: 600 }, { name: `Spec ${i + 1}`, lines: 1 }), E('fade', 650 + i * 150, 400));
  });
  c.newPage('Contact');
  c.bg(t.accent);
  const ink = on(t.accent, t.onAccent);
  an(tx6(c, lab6(k, 'pl', 'Offers from'), M, H * 0.24, W * 0.6, 3, ink, s.y.l, { name: 'Price label', lines: 1 }), E('fade', 100, 400));
  an(tx6(c, k.price, M, H * 0.3, W * 0.6, 16, ink, s.y.h, { name: 'Price', lines: 1 }), E('pop', 300, 600));
  const D = 24 * u;
  an(face6(c, W - M - D, H * 0.26, D, D, 'circle', { name: 'Agent photo frame' }), E('pop', 500, 500));
  an(tx6(c, k.name, W * 0.5, H * 0.26 + D + 2 * u, W * 0.5 - M, 3.2, ink, s.y.h, { name: 'Agent', align: 'right', lines: 1 }), E('fade', 800, 400));
  an(tx6(c, [k.phone, k.web].filter(Boolean).join('  ·  '), M, H - M - 6 * u, W - 2 * M, 3, ink, s.y.b, { name: 'Contact', lines: 1 }), E('fade', 1000, 400));
  end(c, k, 6000, { type: 'dissolve', ms: 600 });
}

/** Travel route: contour map, dashed route wipes across, pins pop, destination labels, title. */
export function g6VdRoute(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  an(c.path(0, 0, W, H, contours(W, H, W * 0.6, H * 0.55, 9, 9 * u, 0.12 * u, c.r), withAlpha(t.ink, 0.12), 'Contour map'), E('fade', 0, 900));
  const stops = (k.items ?? []).slice(0, 4);
  const pts: [number, number][] = stops.map((_, i) => [W * (0.42 + i * 0.16), H * (i % 2 ? 0.34 : 0.66) - i * 2 * u]);
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    for (let j = 0; j < 14; j++) {
      const a = j / 14, b = (j + 0.55) / 14;
      const p = (q: number) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 6 * u] as [number, number];
      d += P.thick([p(a), p(b)], 0.45 * u);
    }
  }
  an(c.path(0, 0, W, H, d, t.accent, 'Route'), E('wipe', 600, 1400));
  pts.forEach(([x, y], i) => {
    const pw = 4.6 * u, phh = 6.2 * u;
    an(c.path(x - pw / 2, y - phh, pw, phh, P.pinD(pw, phh), i === pts.length - 1 ? t.accent2 : t.accent, `Pin ${i + 1}`), E('drop', 800 + i * 250, 500));
    an(tx6(c, stops[i], x - 12 * u, y + 1.2 * u, 24 * u, 2.6, t.ink, s.y.l, { name: `Stop ${i + 1}`, align: 'center', lines: 1 }), E('fade', 900 + i * 250, 400));
  });
  an(tx6(c, k.kicker, M, M, W * 0.4, 2.6, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 100, 400));
  const ti = big(c, k.head, M, M + 6 * u, W * 0.36, H - M - 10 * u, { size: 10, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 3 });
  stag(ti.objs, 'rise', 200, 150, 600);
  an(tx6(c, k.sub, M, H - M - 4 * u, W * 0.36, 2.6, t.muted, s.y.b, { name: 'Subheading', lines: 2 }), E('fade', 900, 400));
  end(c, k, 7500);
}

/** News explainer: label bar, headline, three key points, photo panel, ticker band at the bottom. */
export function g6VdNews(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u, tb = 8 * u;
  c.bg(t.bg);
  const px = W * 0.6;
  an(shot6(c, k, 0, px, M, W - px - M, H - 2 * M - tb, 'rounded', { radius: 1.6 * u, name: 'News photo' }), E('pan', 100, 800));
  const lb = chip6(c, k.kicker, M, M, 2.8, t.accent, { name: 'Label', fg: on(t.accent, t.onAccent), upper: true, radius: 0.3 });
  if (lb) an(lb, E('pan-right', 0, 500));
  an(tx6(c, lab6(k, 'date'), M + W * 0.3, M + 0.6 * u, px - 2 * M - W * 0.3, 2.4, t.muted, s.y.l, { name: 'Date', align: 'right', lines: 1 }), E('fade', 100, 400));
  const ti = big(c, k.head, M, M + 8 * u, px - 2 * M, H * 0.5, { size: 8.5, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top', lines: 3 });
  stag(ti.objs, 'rise', 300, 150, 600);
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const y = H * 0.54 + i * 8 * u;
    an(c.rect(M, y, 1 * u, 5 * u, t.accent, `Point bar ${i + 1}`), E('wipe', 900 + i * 200, 300));
    an(vmid(tx6(c, it, M + 3 * u, 0, px - 3 * M, 3, t.ink, { ...s.y.b, weight: 600 }, { name: `Point ${i + 1}`, lines: 1 }), y + 2.5 * u), E('fade', 950 + i * 200, 400));
  });
  an(c.rect(0, H - tb, W, tb, t.ink, 'Ticker band'), E('wipe', 400, 500));
  const tk = chip6(c, lab6(k, 'tk', 'Latest'), 0, H - tb, 2.6, t.accent, { name: 'Ticker label', fg: on(t.accent, t.onAccent), upper: true, radius: 0 });
  if (tk) { tk[0].h = tb; vmid(tk[1], H - tb / 2); an(tk, E('fade', 600, 300)); }
  const tt = tx6(c, lab6(k, 'ticker'), (tk ? tk[0].w : 0) + 3 * u, 0, W - (tk ? tk[0].w : 0) - 6 * u, 2.6, rd6(t.ink, t.bg), s.y.b, { name: 'Ticker text', lines: 1 });
  vmid(tt, H - tb / 2);
  an(tt, E('pan', 700, 900));
  end(c, k, 8000);
}

void rr; void spark; void face6;
