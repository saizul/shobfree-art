/** W4-I podcast episode cards, podcast covers, webinar / live-stream / panel announcements. No faces: monograms only. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/* 43. Episode card: show name, big episode number, waveform band, guest monogram, title, listen chips. */
export function i4EpCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.42, pal.accent, 'Top block');
  c.path(M, H * 0.42 - 9 * u, W - 2 * M, 18 * u, K.waveD(W - 2 * M, 18 * u, 42, c.r), pal.ink, 'Waveform');
  K.label(c, k.brand ?? 'Podcast', M, M, 2.8 * u, pal.onAccent, 'left', W * 0.6, 'Show name');
  const ep = c.text(k.kicker ?? 'EP 01', { x: M, y: M + 5 * u, w: W * 0.6, size: (F.tall ? 18 : 15) * u, role: 'num', name: 'Episode', color: pal.onAccent, maxLines: 1, lineH: 0.95 });
  void ep;
  const r = (F.tall ? 11 : 9) * u;
  if (k.name) K.monogram(c, k.name, W - M - r, M + r + 2 * u, r, pal.onAccent, pal.accent, withAlpha(pal.onAccent, 0.5));
  const items = (k.items ?? []).slice(0, 3);
  K.lines(c, M, W - 2 * M, H * 0.42 + 13 * u, H - M, [
    { s: k.name ? `${k.labels?.with ?? 'with'} ${k.name}` : undefined, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Guest' },
    { s: k.head, size: (F.tall ? 8 : 6.4) * u, role: 'head', color: pal.ink, lines: 3, name: 'Episode title' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Description' },
  ], { anchor: 'middle', gap: 1.6 * u, extra: () => {
    if (!items.length) return [];
    const out = [];
    let x = M;
    for (const it of items) { const ch = K.chip(c, it, x, 0, 2.6 * u, pal.surface, pal.ink, 'left', 'Platform'); x = ch[0]!.x + ch[0]!.w + 1.4 * u; out.push(...ch); }
    return [out];
  } });
}

/* 44. Audio player card: big play button, cover tile, scrubber with times, show + episode title. labels.time = "12:40|48:05" */
export function i4EpPlayer(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(150, pal.accent, mix(pal.accent, pal.ink, 0.35)));
  const cw = W - 2 * M, chh = F.tall ? H * 0.62 : H - 2 * M - (F.port ? 34 : 0) * u, cx = M, cy = F.tall ? H * 0.19 : (H - chh) / 2;
  c.rect(cx, cy, cw, chh, pal.surface, 'Player card', { radius: 4 * u, shadow: K.soft(c, 0.3, 1.4, 5) });
  const ts = Math.min(cw * 0.42, chh * 0.38), tx = cx + 5 * u, ty = cy + 5 * u;
  c.rect(tx, ty, ts, ts, pal.ink, 'Cover tile', { radius: 2.4 * u });
  c.path(tx + ts * 0.15, ty + ts * 0.3, ts * 0.7, ts * 0.4, K.waveD(ts * 0.7, ts * 0.4, 14, c.r), pal.accent2, 'Cover waveform');
  K.lines(c, tx + ts + 4 * u, cw - ts - 14 * u, ty, ty + ts, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Show name' },
    { s: k.kicker, size: 3 * u, role: 'label', color: K.best(pal.surface, pal.accent, pal.ink), lines: 1, name: 'Episode' },
    { s: k.head, size: 5.4 * u, role: 'head', color: pal.ink, lines: 4, name: 'Episode title' },
  ], { anchor: 'middle', gap: 1.2 * u });
  const sy = ty + ts + 7 * u, sw = cw - 10 * u;
  const [t0, t1] = (k.labels?.time ?? '12:40|48:05').split('|');
  const prog = 0.32;
  c.rect(tx, sy, sw, 1.2 * u, withAlpha(pal.ink, 0.15), 'Scrubber track', { radius: 0.6 * u });
  c.rect(tx, sy, sw * prog, 1.2 * u, pal.accent, 'Scrubber progress', { radius: 0.6 * u });
  c.circle(tx + sw * prog, sy + 0.6 * u, 1.8 * u, pal.accent, 'Scrubber knob');
  c.text(t0 ?? '', { x: tx, y: sy + 3 * u, w: sw * 0.3, size: 2.5 * u, name: 'Elapsed', color: pal.muted, maxLines: 1 });
  c.text(`-${t1 ?? ''}`, { x: tx + sw * 0.7, y: sy + 3 * u, w: sw * 0.3, size: 2.5 * u, name: 'Remaining', color: pal.muted, maxLines: 1, align: 'right' });
  const pr = 7 * u, py = sy + 9 * u + pr, pcx = cx + cw / 2;
  if (py + pr < cy + chh - 2 * u) {
    c.circle(pcx, py, pr, pal.ink, 'Play button');
    c.path(pcx - pr * 0.32, py - pr * 0.45, pr * 0.9, pr * 0.9, K.playD(pr * 0.9), pal.surface, 'Play icon');
    c.icon('ph:skip-back-fill', pcx - pr * 3.2, py - 2.6 * u, 5.2 * u, pal.ink, 'Back');
    c.icon('ph:skip-forward-fill', pcx + pr * 3.2 - 5.2 * u, py - 2.6 * u, 5.2 * u, pal.ink, 'Forward');
  }
  if (k.sub && (F.tall || F.port)) K.lines(c, M, W - 2 * M, cy + chh + 4 * u, H - M, [{ s: k.sub, size: 3.2 * u, color: pal.onAccent, lines: 3, name: 'Description' }], { anchor: 'middle', align: 'center', gap: 1 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, pal.onAccent, pal.accent, 'center')] });
}

/* 45. Episode quote: oversized quote marks, pull quote, speaker monogram, progress bar + timestamp. */
export function i4EpQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 8 * u;
  c.bg(pal.bg);
  c.path(0, H - 16 * u, W, 16 * u, K.waveD(W, 16 * u, 60, c.r, 0.2), withAlpha(pal.accent, 0.25), 'Waveform');
  const q = c.text('“', { x: M - 2 * u, y: M - 4 * u, w: 30 * u, size: 34 * u, role: 'head', name: 'Quote mark', color: pal.accent, maxLines: 1, lineH: 1 });
  c.overlapOk.add(q.id);
  const r = 5.4 * u;
  K.lines(c, M, W - 2 * M, M + 18 * u, H - 34 * u, [
    { s: k.quote, size: (F.tall ? 8 : 6.4) * u, role: 'head', color: pal.ink, lines: 7, name: 'Quote' },
  ], { anchor: 'middle' });
  const ay = H - 32 * u;
  if (k.author) {
    K.monogram(c, k.author, M + r, ay + r, r, pal.accent, pal.onAccent);
    c.text(k.author, { x: M + 2 * r + 3 * u, y: ay + 0.4 * u, w: W * 0.6, size: 3.2 * u, role: 'head', name: 'Speaker', color: pal.ink, maxLines: 1 });
    c.text([k.brand, k.kicker].filter(Boolean).join(' · '), { x: M + 2 * r + 3 * u, y: ay + 5 * u, w: W * 0.66, size: 2.6 * u, name: 'Episode', color: pal.muted, maxLines: 1 });
  }
  if (k.labels?.time) K.chip(c, k.labels.time, W - M, ay + 1.6 * u, 2.6 * u, pal.ink, pal.bg, 'right', 'Timestamp');
}

/* 46. Podcast cover: concentric sound arcs from a corner, show title stacked, host line. */
export function i4PodWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  const cx = W * 0.82, cy = H * 0.22;
  for (let i = 6; i >= 1; i--) c.circle(cx, cy, i * 11 * u, i % 2 ? mix(pal.accent, pal.bg, 0.15 + i * 0.1) : pal.bg, `Sound arc ${i}`);
  c.circle(cx, cy, 8 * u, pal.accent2, 'Core');
  if (k.icon) c.icon(k.icon, cx - 5 * u, cy - 5 * u, 10 * u, K.on(pal.accent2), 'Show icon');
  c.rect(0, H * 0.56, W, H * 0.44, pal.bg, 'Text panel');
  K.lines(c, M, W - 2 * M, H * 0.56, H - M, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'head', color: pal.ink, lines: 3, name: 'Show title', lineH: 0.95 },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 2, name: 'Host' },
  ], { anchor: 'bottom', gap: 1.8 * u });
}

/* 47. Podcast cover: bold type grid of tiles (one word per tile), icon tile, host strip. */
export function i4PodGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 5 * u, g = 2 * u;
  c.bg(pal.ink);
  const words = (k.head ?? '').split(' ').slice(0, 3);
  const cell = (W - 2 * M - g) / 2, stripH = 12 * u;
  const tiles = [...words, '__icon'].slice(0, 4);
  const cols = [pal.accent, pal.bg, pal.accent2, mix(pal.accent, pal.ink, 0.3)];
  const rowH = (H - 2 * M - g - stripH - g) / 2;
  tiles.forEach((w, i) => {
    const x = M + (i % 2) * (cell + g), y = M + Math.floor(i / 2) * (rowH + g);
    const bg = w === '__icon' ? cols[3]! : cols[i]!;
    c.rect(x, y, cell, rowH, bg, 'Tile', { radius: 3 * u });
    if (w === '__icon') { if (k.icon) c.icon(k.icon, x + cell / 2 - rowH * 0.25, y + rowH * 0.25, rowH * 0.5, K.on(bg), 'Show icon'); return; }
    const t = c.text(w, { x: x + 4 * u, y: 0, w: cell - 8 * u, size: rowH * 0.4, role: 'head', name: 'Title word', color: K.on(bg), maxLines: 1, lineH: 1 });
    t.y = y + rowH - t.h - 4 * u;
  });
  const sy = H - M - stripH;
  c.rect(M, sy, W - 2 * M, stripH, withAlpha(pal.bg, 0.1), 'Host strip', { radius: 3 * u });
  const ht = c.text(k.sub ?? '', { x: M + 4 * u, y: 0, w: W - 2 * M - 8 * u, size: 3.6 * u, role: 'label', name: 'Host', color: pal.bg, maxLines: 1, align: 'center' });
  ht.y = sy + (stripH - ht.h) / 2;
}

/* 48. Webinar announcement: speaker card (monogram), date tile, topic list, register CTA. */
export function i4Webinar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.dotsD(W, H, 4 * u, 0.3 * u), withAlpha(pal.accent, 0.15), 'Dots');
  K.chip(c, k.kicker ?? 'FREE WEBINAR', M, M, 2.7 * u, pal.accent, pal.onAccent, 'left', 'Kicker');
  const [mon, day, wd] = (k.date ?? 'JUN|12|THU').split('|');
  const ds = 17 * u, dx = W - M - ds;
  c.rect(dx, M, ds, ds * 1.15, pal.surface, 'Date tile', { radius: 2 * u, shadow: K.soft(c, 0.12, 0.6, 2) });
  c.rect(dx, M, ds, ds * 0.32, pal.ink, 'Date tile top', { radius: 2 * u });
  c.text(mon ?? '', { x: dx, y: M + 0.8 * u, w: ds, size: 2.6 * u, role: 'label', name: 'Month', color: pal.bg, align: 'center', maxLines: 1 });
  c.text(day ?? '', { x: dx, y: M + ds * 0.36, w: ds, size: 7.6 * u, role: 'num', name: 'Day', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 });
  if (wd) c.text(wd, { x: dx, y: M + ds * 0.86, w: ds, size: 2.3 * u, role: 'label', name: 'Weekday', color: pal.muted, align: 'center', maxLines: 1 });
  const top = K.lines(c, M, W - 2 * M - ds - 4 * u, M + 9 * u, F.tall ? H * 0.4 : H * 0.44, [
    { s: k.head, size: (F.tall ? 9 : 7) * u, role: 'head', color: pal.ink, lines: 4, name: 'Webinar title' },
    { s: k.time, size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Time' },
  ], { anchor: 'top', gap: 1.6 * u });
  const sy = Math.max(top.bottom + 4 * u, M + ds * 1.15 + 4 * u), sh = 16 * u;
  c.rect(M, sy, W - 2 * M, sh, pal.surface, 'Speaker card', { radius: 2.4 * u });
  if (k.name) {
    K.monogram(c, k.name, M + 4 * u + 5 * u, sy + sh / 2, 5 * u, pal.accent, pal.onAccent);
    c.text(k.name, { x: M + 17 * u, y: sy + 3.4 * u, w: W - 2 * M - 20 * u, size: 3.6 * u, role: 'head', name: 'Speaker', color: pal.ink, maxLines: 1 });
    c.text(k.role ?? '', { x: M + 17 * u, y: sy + 8.6 * u, w: W - 2 * M - 20 * u, size: 2.6 * u, name: 'Speaker role', color: pal.muted, maxLines: 1 });
  }
  const items = (k.items ?? []).slice(0, F.tall ? 5 : 3);
  K.lines(c, M, W - 2 * M, sy + sh + 4 * u, H - M, [
    { s: items.length ? (k.labels?.learn ?? 'You will learn') : undefined, size: 2.7 * u, role: 'label', color: pal.muted, lines: 1, name: 'List label' },
  ], { anchor: 'top', gap: 1.4 * u, extra: () => [
    ...items.map((it) => {
      const ic = c.icon('ph:check-circle-fill', M, 0, 3.6 * u, pal.accent, 'Bullet');
      const t = c.text(it, { x: M + 5.4 * u, y: 0, w: W - 2 * M - 6 * u, size: 3.1 * u, name: 'Topic', color: pal.ink, maxLines: 2 });
      ic.y = t.y; return [ic, t];
    }),
    K.cta(c, k.cta, M, 0, 2.8 * u, pal.ink, pal.bg),
  ] });
}

/* 49. Live stream: LIVE badge with pulse rings, video frame (photo) with play, chat bubbles, schedule line. */
export function i4Live(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 6 * u;
  c.bg(pal.bg);
  const fw = W - 2 * M, fh = fw * (F.tall ? 1.05 : 0.56), fx = M, fy = F.tall ? H * 0.2 : M + 10 * u;
  K.ph(c, fx, fy, fw, fh, 'rounded', k.labels?.photo);
  c.rect(fx, fy + fh * 0.6, fw, fh * 0.4, lin(180, withAlpha('#000000', 0), withAlpha('#000000', 0.55)), 'Frame scrim', { radius: 2 * u });
  const pr = 8 * u;
  c.circle(fx + fw / 2, fy + fh / 2, pr, withAlpha('#ffffff', 0.92), 'Play disc');
  c.path(fx + fw / 2 - pr * 0.32, fy + fh / 2 - pr * 0.45, pr * 0.9, pr * 0.9, K.playD(pr * 0.9), '#e5243b', 'Play icon');
  const bx = fx + 4 * u, by = fy + 4 * u;
  c.circle(bx + 3 * u, by + 3 * u, 5 * u, withAlpha('#e5243b', 0.25), 'Pulse ring');
  const [br] = K.chip(c, k.labels?.live ?? 'LIVE', bx, by, 2.8 * u, '#e5243b', '#ffffff', 'left', 'Live badge');
  void br;
  if (k.labels?.viewers) K.chip(c, k.labels.viewers, fx + fw - 4 * u, by, 2.6 * u, withAlpha('#000000', 0.6), '#ffffff', 'right', 'Viewers');
  const msgs = (k.items ?? []).slice(0, 2);
  let my = fy + fh - 4 * u;
  for (const m of [...msgs].reverse()) {
    const t = c.text(m, { x: fx + 4 * u, y: 0, w: fw * 0.6, size: 2.6 * u, name: 'Chat message', color: '#ffffff', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.6), pad: 1 * u, radius: 1.4 * u } } });
    c.hug(t, 0);
    my -= t.h + 2.6 * u; t.y = my;
  }
  K.lines(c, M, W - 2 * M, fy + fh + 4 * u, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 8 : 5.8) * u, role: 'head', color: pal.ink, lines: 3, name: 'Stream title' },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, color: pal.muted, lines: 2, name: 'Schedule' },
  ], { anchor: 'middle', gap: 1.4 * u, extra: () => [K.cta(c, k.cta, M, 0, 2.7 * u, pal.ink, pal.bg)] });
  if (k.brand && F.tall) K.label(c, k.brand, M, M + 2 * u, 2.8 * u, pal.ink, 'left', W - 2 * M, 'Brand');
}

/* 50. Panel discussion: row of speaker monograms on a stage arc, title, moderator, date/place. items: "Name|Role" */
export function i4Panel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  const sy = F.tall ? H * 0.46 : F.sq ? H * 0.42 : H * 0.48;
  c.path(-W * 0.2, sy - 6 * u, W * 1.4, H, `M0 ${H}V${W * 0.2}Q${W * 0.7} ${-W * 0.12} ${W * 1.4} ${W * 0.2}V${H}Z`, pal.bg2, 'Stage arc');
  const top = K.lines(c, M, W - 2 * M, M, sy - (F.sq ? 14 : 22) * u, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7) * u, role: 'head', color: pal.ink, lines: 3, name: 'Panel title' },
  ], { anchor: 'middle', gap: 1.4 * u, align: 'center' });
  void top;
  const sp = K.rows(k).slice(0, 4), n = sp.length || 1;
  const cw = (W - 2 * M) / n, r = Math.min(cw * 0.32, 9 * u);
  const cy = sy + 4 * u;
  const discCols = [pal.accent, pal.ink, pal.accent2, mix(pal.accent, pal.ink, 0.4)];
  sp.forEach(([name, role], i) => {
    const cx = M + cw * (i + 0.5);
    K.monogram(c, name ?? '', cx, cy, r, discCols[i % 4]!, K.on(discCols[i % 4]!), pal.accent);
    c.text(name ?? '', { x: cx - cw / 2 + 1 * u, y: cy + r * 1.3, w: cw - 2 * u, size: 2.9 * u, role: 'head', name: 'Speaker', color: pal.ink, align: 'center', maxLines: 2 });
    c.text(role ?? '', { x: cx - cw / 2 + 1 * u, y: cy + r * 1.3 + 8 * u, w: cw - 2 * u, size: 2.4 * u, name: 'Speaker role', color: pal.muted, align: 'center', maxLines: 2 });
  });
  K.lines(c, M, W - 2 * M, cy + r * 1.3 + 17 * u, H - M, [
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, role: 'head', color: pal.ink, lines: 2, name: 'Date' },
    { s: k.place, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Place' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center', extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, pal.accent, pal.onAccent, 'center')] });
}
