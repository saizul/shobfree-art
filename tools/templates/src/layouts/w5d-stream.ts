/**
 * W5-D stream graphics: banners (1200 x 480) and 16:9 scenes (starting soon, be right back, stream ended, in-game overlay,
 * just-chatting scene, intermission). Copy: handle, head, sub, items (schedule "MON|8 PM" or social lines), labels.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, done, lab, on, T, col, cta, hface, mix, alpha, frame, grad, radial, dashRing, ringD, dots, slashes, parts, inkOn,
  hexGrid, triField, wave, rows, brackets, scan, vc, pp, rrect, chevrons, sparkles, plusField,
} from './w5d-kit.ts';

/** Socials row (icon + text) centred in [x, x + w] at y. */
function socials(c: Ctx, k: Copy, x: number, w: number, y: number, size: number, color: string, delay: number) {
  const its = (k.items ?? []).slice(0, 4);
  const ics = k.icons ?? ['lucide:at-sign', 'lucide:globe', 'lucide:mail', 'lucide:message-circle'];
  const iw = w / Math.max(1, its.length);
  its.forEach((s, i) => {
    const ic = c.icon(ics[i] ?? 'lucide:link', x + i * iw, y, size * 1.2, color, `Social ${i + 1} icon`);
    const t = T(c, s, x + i * iw + size * 1.7, 0, iw - size * 2, size, color, { name: `Social ${i + 1}`, lines: 1 });
    vc(t, y + size * 0.6);
    an([ic, t], E('fade', delay + i * 120));
  });
}

/* ============================== BANNERS (1200 x 480) ============================== */

/** Channel banner: big handle + tagline on the left, schedule tiles on the right, diagonal band and triangles. */
export function d5TwBanner(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(grad(120, pal.bg, pal.bg2));
  an(c.path(W * 0.52, 0, W * 0.48, H, pp([[W * 0.08, 0], [W * 0.48, 0], [W * 0.48, H], [0, H]]), pal.accent, 'Diagonal panel'), E('pan-right', 0, 700));
  an(c.path(M * 0.5, M * 0.5, 30 * u, 20 * u, triField(30 * u, 20 * u, r, 6, 4 * u), alpha(pal.accent2, 0.6), 'Triangles'), E('fade', 300), LP('breathe', 3200));
  const res = col(c, M, W * 0.46, M, H - M, [
    { s: k.kicker, size: 4.4 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.handle ?? k.head, size: 17 * u, color: pal.ink, face: hface(c, k), name: 'Handle', lines: 1, gap: 1 },
    { s: k.sub, size: 4.8 * u, color: pal.muted, name: 'Tagline', lines: 2, gap: 1.6 },
  ]);
  an(res.o.Kicker, E('fade', 200));
  an(res.o.Handle, E('rise', 350, 700));
  an(res.o.Tagline, E('fade', 700));
  const sched = (k.items ?? []).slice(0, 3).map((s) => s.split('|').map((x) => x.trim()));
  const tw = 26 * u, th = 30 * u, g = 3 * u;
  const x0 = W - M - sched.length * tw - (sched.length - 1) * g, y0 = H / 2 - th / 2;
  sched.forEach(([d, t], i) => {
    const x = x0 + i * (tw + g);
    const box0 = c.rect(x, y0, tw, th, pal.surface, `Day ${i + 1} tile`, { radius: 2 * u });
    const dt = T(c, d, x, y0 + 4 * u, tw, 8 * u, inkOn(c, pal.surface), { name: `Day ${i + 1}`, face: hface(c, k), lines: 1, align: 'center' });
    const tt = T(c, t ?? '', x + u, 0, tw - 2 * u, 3.6 * u, on(pal.muted, pal.surface), { name: `Day ${i + 1} time`, role: 'label', lines: 1, align: 'center' });
    tt.y = y0 + th - 4 * u - tt.h;
    an([box0, dt, tt], E('drop', 800 + i * 160, 600));
  });
  done(c, 6000);
}

/** Hex-grid banner: round avatar frame, handle, tagline and a LIVE chip that hops. */
export function d5TwBannerHex(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const bg = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.2);
  c.bg(radial(mix(bg, pal.accent, 0.25), bg, 0.3, 0.5, 0.9));
  an(c.path(0, 0, W, H, hexGrid(W, H, 9 * u, 0.4 * u), alpha(pal.accent, 0.25), 'Hex grid'), E('fade', 0, 900));
  const D = H * 0.62, ax = W * 0.2 - D / 2, ay = H / 2 - D / 2;
  an(c.path(ax - 2.4 * u, ay - 2.4 * u, D + 4.8 * u, D + 4.8 * u, ringD(D + 4.8 * u, 1.4 * u), pal.accent, 'Avatar ring'), E('pop', 200), LP('pulse', 2400));
  an(frame(c, ax, ay, D, D, 'circle', 'none', { name: 'Avatar frame' }), E('pop', 300));
  const x0 = W * 0.36, ink = on('#ffffff', bg);
  const res = col(c, x0, W - M - x0, M, H - M, [
    (kk: number) => cta(c, lab(k, 'live', 'LIVE'), x0, 0, 3.6 * u * Math.max(kk, 0.9), pal.accent, pal.onAccent, 'left', { name: 'Live chip', radius: 0.8 * u }),
    { s: k.handle ?? k.head, size: 16 * u, color: ink, face: hface(c, k), name: 'Handle', lines: 1, gap: 1.6 },
    { s: k.sub, size: 4.8 * u, color: on(mix(bg, '#ffffff', 0.8), [bg, mix(bg, pal.accent, 0.35)], 4.6), name: 'Tagline', lines: 2, gap: 1.4 },
  ]);
  an(res.all.filter((o) => o.name?.startsWith('Live chip')), E('pop', 700), LP('hop', 2000));
  an(res.o.Handle, E('pan-right', 450, 700));
  an(res.o.Tagline, E('fade', 900));
  done(c, 6000);
}

/* ============================== 16:9 SCENES ============================== */

/** Starting soon: huge title, loading bar that wipes and pulses, hopping dots, topic line and socials. */
export function d5StartSoon(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  c.bg(pal.dark ? grad(160, pal.bg, mix(pal.bg, '#000000', 0.3)) : grad(160, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, plusField(W, H, r, 22, 1.6 * u), alpha(pal.accent2, 0.35), 'Plus field'), E('fade', 0), LP('breathe', 4000));
  const res = col(c, M, W - 2 * M, M, H * 0.66, [
    { s: k.kicker, size: 3.6 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: 17 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 1, align: 'center', gap: 1 },
    { s: k.sub, size: 4 * u, color: pal.muted, name: 'Topic', lines: 2, align: 'center', gap: 1.2 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 100));
  an(res.o.Headline, E('rise', 250, 800));
  an(res.o.Topic, E('fade', 700));
  const bw = W * 0.5, by = H * 0.72;
  an(c.rect(W / 2 - bw / 2, by, bw, 2 * u, alpha(pal.ink, 0.15), 'Loading track', { radius: u }), E('fade', 800));
  an(c.rect(W / 2 - bw / 2, by, bw * 0.7, 2 * u, pal.accent, 'Loading bar', { radius: u }), E('wipe', 900, 1500), LP('pulse', 1600));
  [0, 1, 2].forEach((i) => an(c.circle(W / 2 - 4 * u + i * 4 * u, by + 7 * u, 1 * u, pal.accent2, `Dot ${i + 1}`), E('pop', 1200 + i * 120), LP('hop', 900 + i * 150)));
  socials(c, k, M + 6 * u, W - 2 * M - 12 * u, H - M - 4 * u, 3.2 * u, pal.ink, 1500);
  done(c, 10000);
}

/** Be right back: mug icon hops in a disc inside a spinning dashed ring, message and handle. */
export function d5Brb(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, slashes(W, H, 34, 0.1), alpha(pal.deco, 0.7), 'Slashes'), E('fade', 0));
  const D = H * 0.44, cx = W * 0.3, cy = H / 2;
  an(c.path(cx - D * 0.65, cy - D * 0.65, D * 1.3, D * 1.3, dashRing(D * 1.3, 0.8 * u, 44, 0.5), pal.accent, 'Dashed ring'), E('fade', 100), LP('spin', 18000));
  an(c.circle(cx, cy, D / 2, pal.accent, 'Icon disc'), E('pop', 200, 600));
  an(c.icon(k.icon ?? 'lucide:coffee', cx - D * 0.26, cy - D * 0.26, D * 0.52, pal.onAccent, 'Icon'), E('pop', 450), LP('hop', 2000));
  const x0 = W * 0.54;
  const res = col(c, x0, W - M - x0, M, H - M, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 13 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: 4 * u, color: pal.muted, name: 'Message', lines: 3, gap: 2 },
    (kk: number) => cta(c, k.handle, x0, 0, 3 * u * Math.max(kk, 0.85), pal.ink, pal.bg, 'left', { name: 'Handle chip' }),
  ], { gap: 2.6 });
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Headline, E('rise', 650));
  an(res.o.Message, E('fade', 1000));
  an(res.all.filter((o) => o.name?.startsWith('Handle chip')), E('pop', 1300));
  done(c, 8000);
}

/** Stream ended: thanks headline, next-stream card with date/time, raid / follow note, sparkles. */
export function d5StreamEnded(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 7 * u;
  const bg = pal.dark ? pal.bg : pal.ink;
  c.bg(radial(mix(bg, pal.accent, 0.2), bg, 0.5, 0.3, 0.9));
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, r, 16, 1.2 * u, 3 * u), alpha(pal.accent2, 0.7), 'Sparkles'), E('fade', 0), LP('breathe', 3400));
  const ink = on('#ffffff', bg);
  const res = col(c, M, W - 2 * M, M, H * 0.5, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent2, bg, 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: 12 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 200));
  an(res.o.Headline, E('rise', 350, 800));
  const cw = W * 0.46, ch = H * 0.26, cx0 = W / 2 - cw / 2, cy0 = H * 0.56;
  const card = c.rect(cx0, cy0, cw, ch, pal.surface, 'Next stream card', { radius: 2 * u });
  const strip = c.rect(cx0, cy0, 2 * u, ch, pal.accent, 'Card strip', { radius: u });
  const cr = col(c, cx0 + 6 * u, cw - 10 * u, cy0 + 3 * u, cy0 + ch - 3 * u, [
    { s: lab(k, 'nextLabel', 'Next stream'), size: 3 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Next label', lines: 1 },
    { s: k.date, size: 6 * u, color: inkOn(c, pal.surface), face: hface(c, k), name: 'Next date', lines: 1, gap: 0.8 },
    { s: k.sub, size: 3.2 * u, color: on(pal.muted, pal.surface), name: 'Next topic', lines: 1, gap: 0.8 },
  ]);
  an([card, strip], E('rise', 900, 700));
  an(cr.all, E('fade', 1200));
  if (k.note) an(T(c, k.note, M, H - M - 4 * u, W - 2 * M, 3 * u, on(mix(bg, '#ffffff', 0.7), bg), { name: 'Note', lines: 1, align: 'center' }), E('fade', 1600));
  done(c, 10000);
}

/** In-game overlay: game capture frame, bordered webcam with name tag, latest-follower bar, goal progress bar. */
export function d5Overlay(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 3 * u;
  c.bg(pal.dark ? pal.bg : '#141418');
  c.bg(radial(mix(pal.dark ? pal.bg : '#141418', pal.accent, 0.22), pal.dark ? pal.bg : '#141418', 0.5, 0.45, 0.9));
  an(c.path(0, 0, W, H, hexGrid(W, H, 7 * u, 0.25 * u), alpha(pal.accent, 0.12), 'Gameplay placeholder grid'), E('fade', 0, 400));
  an(c.path(W * 0.3, H * 0.25, W * 0.4, H * 0.4, brackets(W * 0.4, H * 0.4, 5 * u, 0.4 * u), alpha('#ffffff', 0.3), 'Gameplay area marks'), E('fade', 200));
  an(T(c, lab(k, 'capture', 'Game capture goes here'), W * 0.3, H * 0.43, W * 0.4, 3 * u, '#ffffff', { name: 'Gameplay hint', role: 'label', lines: 1, align: 'center', extra: { opacity: 0.4 } }), E('fade', 300));
  const cw = W * 0.28, ch = cw * 9 / 16, cx0 = M, cy0 = H - M - ch - 6 * u;
  an(c.rect(cx0 - 0.8 * u, cy0 - 0.8 * u, cw + 1.6 * u, ch + 1.6 * u, pal.accent, 'Webcam border', { radius: 1.6 * u }), E('pop', 200, 600));
  an(frame(c, cx0, cy0, cw, ch, 'rect', 'none', { name: 'Webcam frame', radius: 1.2 * u }), E('pop', 300, 600));
  an(c.path(cx0 - 2 * u, cy0 - 2 * u, cw + 4 * u, ch + 4 * u, brackets(cw + 4 * u, ch + 4 * u, 4 * u, 0.6 * u), pal.accent2, 'Webcam corners'), E('fade', 700), LP('breathe', 2600));
  const tag = cta(c, k.handle, cx0, cy0 + ch + 1.6 * u, 2.6 * u, pal.ink === '#ffffff' ? pal.surface : pal.surface, inkOn(c, pal.surface), 'left', { name: 'Name tag', radius: 0.8 * u });
  an(tag, E('pan', 900, 600));
  // latest follower bar (top left)
  const fbW = W * 0.3, fbH = 7 * u;
  const fb = c.rect(M, M, fbW, fbH, alpha(pal.dark ? pal.surface : '#000000', 0.85), 'Follower bar', { radius: 1 * u });
  const fi = c.icon('lucide:heart', M + 2 * u, M + fbH / 2 - 1.8 * u, 3.6 * u, pal.accent, 'Follower icon');
  const fbBg = pal.dark ? pal.surface : '#000000';
  const ft = T(c, `${lab(k, 'followLabel', 'Latest follower')}: ${lab(k, 'follower', 'night_owl_42')}`, M + 7 * u, 0, fbW - 9 * u, 2.6 * u, on('#ffffff', fbBg), { name: 'Follower text', lines: 1 });
  vc(ft, M + fbH / 2);
  an([fb, fi, ft], E('pan', 500, 600));
  // goal bar (bottom right)
  const gw = W * 0.32, gh = 9 * u, gx = W - M - gw, gy = H - M - gh;
  const gb = c.rect(gx, gy, gw, gh, alpha(fbBg, 0.85), 'Goal box', { radius: 1 * u });
  const gt = T(c, k.head ?? 'Follower goal', gx + 2.4 * u, gy + 1.2 * u, gw * 0.6, 2.6 * u, on('#ffffff', fbBg), { name: 'Goal label', role: 'label', lines: 1 });
  const gv = T(c, lab(k, 'goal', '420 / 500'), gx + gw * 0.55, gy + 1.2 * u, gw * 0.45 - 2.4 * u, 2.6 * u, on('#ffffff', fbBg), { name: 'Goal value', lines: 1, align: 'right' });
  const track = c.rect(gx + 2.4 * u, gy + gh - 3.4 * u, gw - 4.8 * u, 1.6 * u, alpha('#ffffff', 0.2), 'Goal track', { radius: 0.8 * u });
  const pct = Number(lab(k, 'pct', '0.84'));
  const bar = c.rect(gx + 2.4 * u, gy + gh - 3.4 * u, (gw - 4.8 * u) * pct, 1.6 * u, pal.accent, 'Goal bar', { radius: 0.8 * u });
  an([gb, gt, gv, track], E('pan-right', 700, 600));
  an(bar, E('wipe', 1100, 1000), LP('pulse', 2000));
  done(c, 8000);
}

/** Just-chatting scene: big rounded webcam frame, chat panel with message rows, title bar and topic chip. */
export function d5JustChat(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 4 * u;
  c.bg(pal.dark ? grad(135, pal.bg, pal.bg2) : grad(135, pal.bg2, pal.bg));
  an(c.path(0, 0, W, H, dots(W, H, 48, 27, 0.15 * u), alpha(pal.deco, 0.8), 'Dots'), E('fade', 0));
  const tbH = 10 * u;
  const tb = c.rect(M, M, W - 2 * M, tbH, pal.surface, 'Title bar', { radius: 1.6 * u });
  const tt = T(c, k.head, M + 3 * u, 0, W * 0.6, 4.4 * u, inkOn(c, pal.surface), { name: 'Stream title', face: hface(c, k), lines: 1 });
  vc(tt, M + tbH / 2);
  const chip = cta(c, k.kicker, W - M - 3 * u, M + tbH / 2 - 2.6 * u, 2.6 * u, pal.accent, pal.onAccent, 'right', { name: 'Topic chip' });
  an([tb, tt], E('drop', 100, 600));
  an(chip, E('pop', 600), LP('pulse', 2400));
  const cy0 = M + tbH + 3 * u, chh = H - cy0 - M;
  const camW = (W - 3 * M) * 0.68;
  an(c.rect(M - 0.6 * u, cy0 - 0.6 * u, camW + 1.2 * u, chh + 1.2 * u, pal.accent, 'Webcam border', { radius: 2.4 * u }), E('pop', 300, 600));
  an(frame(c, M, cy0, camW, chh, 'rect', 'none', { name: 'Webcam frame', radius: 2 * u }), E('pop', 400, 600));
  const px = M * 2 + camW, pw = W - M - px;
  const panel = c.rect(px, cy0, pw, chh, pal.surface, 'Chat panel', { radius: 2 * u });
  const ph = T(c, lab(k, 'chat', 'Chat'), px + 3 * u, cy0 + 2.6 * u, pw - 6 * u, 3 * u, inkOn(c, pal.surface), { name: 'Chat heading', role: 'label', lines: 1 });
  an([panel, ph], E('pan-right', 500, 700));
  an(c.path(px + 3 * u, cy0 + 10 * u, pw - 6 * u, chh - 14 * u, rows(pw - 6 * u, chh - 14 * u, 10, r, 0.7), alpha(pal.accent, 0.18), 'Chat rows'), E('rise', 900, 700), LP('breathe', 3000));
  done(c, 8000);
}

/** Intermission: big timer and message on the left, "now playing" card with a moving waveform on the right. */
export function d5Intermission(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  an(c.rect(W * 0.56, 0, W * 0.44, H, pal.accent, 'Right panel'), E('pan-right', 0, 700));
  an(c.path(W * 0.58, H - 20 * u, 30 * u, 14 * u, chevrons(30 * u, 14 * u, 4), alpha(pal.onAccent, 0.2), 'Chevrons'), E('fade', 900), LP('hop', 1600));
  const res = col(c, M, W * 0.44, M, H - M, [
    { s: k.kicker, size: 3.4 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 10 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.time ?? '05:00', size: 20 * u, color: pal.accent, face: hface(c, k), name: 'Timer', lines: 1, gap: 1 },
    { s: k.sub, size: 3.8 * u, color: pal.muted, name: 'Message', lines: 3, gap: 1.4 },
  ]);
  an(res.o.Kicker, E('fade', 200));
  an(res.o.Headline, E('rise', 350));
  an(res.o.Timer, E('pop', 650), LP('pulse', 2000));
  an(res.o.Message, E('fade', 1000));
  const cw = W * 0.34, chh = H * 0.56, cx0 = W * 0.56 + (W * 0.44 - cw) / 2, cy0 = H / 2 - chh / 2;
  an(c.rect(cx0, cy0, cw, chh, pal.surface, 'Music card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 600, 700));
  const art = cw * 0.36;
  an(frame(c, cx0 + 3 * u, cy0 + 3 * u, art, art, 'rounded', 'none', { name: 'Cover art frame' }), E('pop', 900));
  const mr = col(c, cx0 + 6 * u + art, cw - art - 9 * u, cy0 + 3 * u, cy0 + 3 * u + art, [
    { s: lab(k, 'np', 'Now playing'), size: 2.6 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Now playing', lines: 1 },
    { s: lab(k, 'track', 'Lo-fi break'), size: 4.4 * u, color: inkOn(c, pal.surface), face: hface(c, k), name: 'Track', lines: 2, gap: 0.8 },
    { s: lab(k, 'artist', 'Studio mix'), size: 2.8 * u, color: on(pal.muted, pal.surface), name: 'Artist', lines: 1, gap: 0.6 },
  ]);
  an(mr.all, E('fade', 1100));
  const wh = chh - art - 12 * u;
  an(c.path(cx0 + 3 * u, cy0 + art + 7 * u, cw - 6 * u, wh, wave(cw - 6 * u, wh, 28, r), pal.accent, 'Waveform'), E('wipe', 1300, 800), LP('breathe', 1400));
  done(c, 10000);
}

void scan; void rrect;
