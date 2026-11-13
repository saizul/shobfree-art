/**
 * W6-G channel banners (2560 × 1440, all text inside the 1546 × 423 safe area) and podcast covers (3000²).
 * Banners: layered hills, Swiss columns, glass bar, photo strips, outline ticker, gold frame, waveform.
 * Podcast: arch host frame, studio mic, Swiss grid, orbit rings, cut paper, equaliser, retro emblem.
 * Original compositions; hosts are empty drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  E, an, loop, withAlpha, mix, NONE, ak, on, grain, mesh, hair, end, sg, big, chip6, tx6, vmid, shot6, face6,
  acc3, rd6, lab6, parts, P, stag, rr, micD, eqD, spark, archM, orbit, laurel, star6, lin2,
} from './w6g-kit.ts';

const safeBox = (c: Ctx) => P.safe(c).t;

/** Hills: sky gradient, sun, three soft ridges below the safe band, centred serif title. */
export function g6YbHills(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg2 }, { o: 0.62, c: t.bg }, { o: 1, c: t.bg }] });
  an(c.circle(W * 0.87, b.y + b.h + 4 * u, 30 * u, withAlpha(t.accent, 0.18), 'Sun glow'), E('fade', 0, 800));
  an(c.circle(W * 0.87, b.y + b.h + 4 * u, 19 * u, withAlpha(t.accent, 0.45), 'Sun'), E('pop', 100, 700));
  const cols = [mix(t.accent2, t.bg, 0.3), mix(t.accent2, t.ink, 0.25), mix(t.accent2, t.ink, 0.5)];
  [0, 1, 2].forEach((i) => {
    const y = b.y + b.h + (2 + i * 8) * u, h = H - y;
    an(c.path(0, y, W, h, window_ridge(W, h, c.r, 5 + i, 0.4), cols[i]!, `Hill ${i + 1}`), E('rise', 200 + i * 150, 700));
  });
  const ti = big(c, k.head, b.x, b.y + 5 * u, b.w, b.y + b.h - 7 * u, { size: 12, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'rise', 300, 150, 700);
  an(tx6(c, k.kicker, b.x, b.y, b.w, 2.4, ak(s, t.bg2, 4.9), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 200, 500));
  const ch = chip6(c, k.date, W / 2, b.y + b.h - 4.6 * u, 2.3, t.ink, { anchor: 'center', name: 'Schedule', fg: rd6(t.ink, t.bg), upper: true });
  if (ch) an(ch, E('fade', 900, 500));
  end(c, k, 6000);
}
/** Soft ridge path (smooth hills) in a w × h box. */
function window_ridge(w: number, h: number, r: () => number, n: number, hMin: number): string {
  const pts: [number, number][] = [[0, h * (0.2 + r() * 0.3)]];
  for (let i = 1; i <= n; i++) pts.push([(i / n) * w, h * (hMin * 0.3 + r() * 0.45)]);
  let d = `M0 ${h}L${pts[0]![0]} ${pts[0]![1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!, q = pts[i + 1]!, mx = (a[0] + q[0]) / 2;
    d += `C${mx.toFixed(1)} ${a[1].toFixed(1)} ${mx.toFixed(1)} ${q[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  }
  return d + `L${w} ${h}Z`;
}

/** Swiss columns: faint giant initials, full-width rules, title column + numbered topics column. */
export function g6YbSwiss(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg(t.bg);
  const ini = tx6(c, lab6(k, 'ini', (k.brand ?? 'AB').slice(0, 2)), 0, 0, W, 70, t.ink, s.y.h, { name: 'Giant initials', align: 'center', lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.12), w: 0.3 * u } } });
  if (ini) { vmid(ini, H / 2); c.overlapOk.add(ini.id); an(ini, E('fade', 0, 900)); }
  an(c.rect(0, b.y - 3 * u, W, Math.max(3, 0.25 * u), t.accent, 'Top rule'), E('wipe', 100, 700));
  an(c.rect(0, b.y + b.h + 3 * u, W, Math.max(3, 0.25 * u), t.ink, 'Bottom rule'), E('wipe', 200, 700));
  const lw = b.w * 0.56;
  an(tx6(c, k.kicker, b.x, b.y + 1 * u, lw, 2.4, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 300, 500));
  const ti = big(c, k.head, b.x, b.y + 5 * u, lw - 4 * u, b.y + b.h - 6 * u, { size: 12, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 400, 150, 600);
  an(tx6(c, k.date, b.x, b.y + b.h - 4 * u, lw, 2.4, t.muted, s.y.l, { name: 'Schedule', lines: 1 }), E('fade', 900, 500));
  const rx = b.x + lw;
  an(c.rect(rx, b.y, Math.max(3, 0.18 * u), b.h, withAlpha(t.ink, 0.35), 'Column rule'), E('fade', 500, 500));
  const items = (k.items ?? []).slice(0, 3), rh = b.h / 3;
  items.forEach((it, i) => {
    const y = b.y + i * rh;
    const n = tx6(c, String(i + 1).padStart(2, '0'), rx + 4 * u, 0, 8 * u, 4, acc3(s), s.y.h, { name: `Topic number ${i + 1}`, lines: 1 });
    vmid(n, y + rh / 2);
    const tx = tx6(c, it, rx + 13 * u, 0, b.x + b.w - rx - 13 * u, 3.2, t.ink, { ...s.y.b, weight: 600 }, { name: `Topic ${i + 1}`, lines: 1 });
    vmid(tx, y + rh / 2);
    an([...(n ? [n] : []), ...(tx ? [tx] : [])], E('pan', 700 + i * 150, 500));
    if (i) c.rect(rx + 4 * u, y, b.x + b.w - rx - 4 * u, Math.max(2, 0.08 * u), withAlpha(t.ink, 0.15), `Topic rule ${i}`);
  });
  end(c, k, 6000);
}

/** Glass bar: full gradient mesh, frosted bar exactly over the safe band, chips row, orbs outside. */
export function g6YbGlass(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg(t.bg);
  an(mesh(c, [mix(t.accent2, t.bg, 0.15), mix(t.accent, t.bg, 0.4), t.bg2, mix(t.accent2, t.bg, 0.5)], [[0.12, 0.2, 0.4], [0.88, 0.25, 0.42], [0.5, 1.0, 0.4], [0.75, 0.8, 0.3]]), E('fade', 0, 900));
  const orb = (x: number, y: number, r: number, col: string, n: string, d: number) => an(c.circle(x, y, r, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.75, stops: [{ o: 0, c: '#ffffff' }, { o: 0.35, c: mix(col, '#ffffff', 0.3) }, { o: 1, c: col }] }, n), E('pop', d, 700), loop('hop', 2800));
  orb(b.x - 12 * u, b.y + 4 * u, 9 * u, t.accent, 'Orb left', 200);
  orb(b.x + b.w + 10 * u, b.y + b.h - 2 * u, 6 * u, t.accent2, 'Orb right', 300);
  const gx = b.x - 6 * u, gy = b.y - 2 * u, gw = b.w + 12 * u, gh = b.h + 4 * u;
  an(c.rect(gx, gy, gw, gh, withAlpha(t.bg, 0.55), 'Glass bar', { radius: 5 * u, stroke: { c: withAlpha('#ffffff', 0.35), w: 0.25 * u }, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 5 * u } }), E('rise', 100, 700));
  an(tx6(c, k.kicker, b.x, b.y + 2 * u, b.w, 2.4, mix(t.accent, '#ffffff', 0.35), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 300, 500));
  const ti = big(c, k.head, b.x, b.y + 6 * u, b.w, b.y + b.h - 8 * u, { size: 12, color: '#ffffff', mark: mix(t.accent, '#ffffff', 0.3), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'rise', 400, 150, 600);
  const items = (k.items ?? []).slice(0, 4);
  const made = items.map((it, i) => chip6(c, it, 0, b.y + b.h - 6.4 * u, 2.3, withAlpha('#ffffff', 0.16), { name: `Chip ${i + 1}`, fg: '#ffffff', stroke: { c: withAlpha('#ffffff', 0.4), w: 0.15 * u } }));
  const tw = made.reduce((a, m) => a + (m ? m[0].w + 1.2 * u : 0), -1.2 * u);
  let x = W / 2 - tw / 2;
  made.forEach((m, i) => { if (!m) return; const dx = x - m[0].x; m[0].x += dx; m[1].x += dx; x += m[0].w + 1.2 * u; an(m, E('fade', 900 + i * 120, 400)); });
  void H;
  end(c, k, 6500);
}

/** Photo strips: four photo tiles above and below the safe band, solid band with title. */
export function g6YbStrip(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg(t.bg);
  const by0 = b.y - 6 * u, by1 = b.y + b.h + 6 * u, n = 4, gap = 1.2 * u, tw = (W - gap * (n + 1)) / n;
  for (let i = 0; i < n; i++) {
    an(shot6(c, k, i, gap + i * (tw + gap), gap, tw, by0 - 2 * gap, 'rounded', { radius: 1.6 * u, name: `Top photo ${i + 1}` }), E('drop', i * 120, 600));
    an(shot6(c, k, i + n, gap + i * (tw + gap), by1 + gap, tw, H - by1 - 2 * gap, 'rounded', { radius: 1.6 * u, name: `Bottom photo ${i + 1}` }), E('rise', i * 120, 600));
  }
  an(c.rect(0, by0, W, by1 - by0, t.bg, 'Band'), E('fade', 0, 500));
  an(tx6(c, k.kicker, b.x, b.y + 1 * u, b.w, 2.5, ak(s), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 300, 500));
  const ti = big(c, k.head, b.x, b.y + 5.5 * u, b.w, b.y + b.h - 7 * u, { size: 12, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'rise', 400, 150, 600);
  an(tx6(c, k.sub, b.x, b.y + b.h - 4.6 * u, b.w, 2.6, t.muted, s.y.b, { name: 'Tagline', align: 'center', lines: 1 }), E('fade', 900, 500));
  end(c, k, 6000);
}

/** Outline ticker: rows of outlined repeated words over the whole banner, solid title block in the middle. */
export function g6YbEcho(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg(t.bg);
  const word = lab6(k, 'word', k.brand ?? 'Create');
  const rows = 7, rh = H / rows;
  for (let i = 0; i < rows; i++) {
    const o = tx6(c, `${word} • ${word} • ${word} • ${word}`, i % 2 ? -12 * u : 0, i * rh, W + 12 * u, rh / u * 0.78, t.accent, s.y.h, { name: `Ticker row ${i + 1}`, lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.22), w: 0.2 * u } } });
    if (o) { o.x = Math.max(0, o.x); o.w = Math.min(W - o.x, o.w); c.remeasure(o); o.y = Math.min(o.y, H - o.h - 1); c.overlapOk.add(o.id); an(o, E(i % 2 ? 'pan' : 'pan-right', i * 80, 900)); }
  }
  const bx = b.x - 4 * u, byy = b.y - 1 * u, bw = b.w + 8 * u, bh = b.h + 2 * u;
  an(c.rect(bx + 1.2 * u, byy + 1.2 * u, bw, bh, t.ink, 'Block shadow'), E('stomp', 300, 500));
  an(c.rect(bx, byy, bw, bh, t.accent, 'Title block'), E('stomp', 300, 500));
  const ink = on(t.accent, t.onAccent);
  an(tx6(c, k.kicker, b.x, b.y + 2 * u, b.w, 2.5, ink, s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 700, 400));
  const ti = big(c, k.head, b.x, b.y + 6 * u, b.w, b.y + b.h - 6.5 * u, { size: 12, color: ink, face: s.y.h, align: 'center', anchor: 'middle', upper: true });
  ti.objs.forEach((o) => c.overlapOk.add(o.id));
  stag(ti.objs, 'stomp', 600, 150, 500);
  const d = tx6(c, k.date, b.x, b.y + b.h - 4.2 * u, b.w, 2.4, ink, s.y.l, { name: 'Schedule', align: 'center', lines: 1 });
  if (d) { c.overlapOk.add(d.id); an(d, E('fade', 1100, 400)); }
  const kk = c.page.objects.find((o) => o.name === 'Kicker');
  if (kk) c.overlapOk.add(kk.id);
  end(c, k, 6500);
}

/** Gold frame: dark ground, double gold frame around the safe band, monogram disc, sparkles, grain. */
export function g6YbLuxe(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const gold = t.accent;
  an(c.rect(b.x - 10 * u, b.y - 4 * u, b.w + 20 * u, b.h + 8 * u, NONE, 'Outer frame', { stroke: { c: gold, w: 0.22 * u } }), E('fade', 100, 800));
  an(c.rect(b.x - 8.6 * u, b.y - 2.6 * u, b.w + 17.2 * u, b.h + 5.2 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(gold, 0.55), w: 0.12 * u } }), E('fade', 200, 800));
  [[b.x - 10 * u, b.y - 4 * u], [b.x + b.w + 10 * u, b.y - 4 * u], [b.x - 10 * u, b.y + b.h + 4 * u], [b.x + b.w + 10 * u, b.y + b.h + 4 * u]].forEach(([x, y], i) => {
    const S = 4 * u;
    an(c.path(x! - S / 2, y! - S / 2, S, S, spark(S, 0.12), gold, `Corner sparkle ${i + 1}`), E('pop', 500 + i * 100, 400));
  });
  const D = 16 * u, mx = b.x + 3 * u, my = b.y + b.h / 2 - D / 2;
  an(c.circle(mx + D / 2, my + D / 2, D / 2, NONE, 'Monogram ring', { stroke: { c: gold, w: 0.25 * u } }), E('pop', 300, 600));
  const mono = tx6(c, (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1), mx, 0, D, 8, gold, s.y.h, { name: 'Monogram', align: 'center', lines: 1 });
  vmid(mono, my + D / 2);
  an(mono, E('fade', 400, 600));
  const tx0 = mx + D + 5 * u, tw = b.x + b.w - tx0;
  an(tx6(c, k.kicker, tx0, b.y + 2 * u, tw, 2.4, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 500, 500));
  const ti = big(c, k.head, tx0, b.y + 6 * u, tw, b.y + b.h - 8 * u, { size: 11, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'fade', 600, 200, 800);
  an(tx6(c, k.sub, tx0, b.y + b.h - 5.5 * u, tw, 3, t.muted, s.y.i, { name: 'Tagline', lines: 1 }), E('fade', 1000, 600));
  grain(c, '#ffffff', 1600, 0.04);
  end(c, k, 6500);
}

/** Waveform: full-width equaliser bars behind a solid card in the safe band, mic badge. */
export function g6YbWave(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, b = safeBox(c);
  c.bg(t.bg);
  an(c.path(0, H * 0.22, W, H * 0.56, eqD(W, H * 0.56, 88, c.r, 0.45), withAlpha(t.accent, 0.35), 'Waveform'), E('wipe', 0, 1200));
  const cx = b.x - 2 * u, cw = b.w + 4 * u;
  an(c.rect(cx, b.y, cw, b.h, t.surface, 'Card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 200, 600));
  const ink = rd6(t.surface, t.ink), D = 15 * u;
  an(c.circle(b.x + 4 * u + D / 2, b.y + b.h / 2, D / 2, t.accent, 'Mic badge'), E('pop', 400, 500));
  an(c.icon(k.icon ?? 'lucide:mic', b.x + 4 * u + D * 0.25, b.y + b.h / 2 - D * 0.25, D * 0.5, on(t.accent, t.onAccent), 'Mic icon'), E('pop', 500, 500));
  const tx0 = b.x + 4 * u + D + 5 * u, tw = b.x + b.w - 4 * u - tx0;
  an(tx6(c, k.kicker, tx0, b.y + 3 * u, tw, 2.4, ak(s, t.surface), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 500, 400));
  const ti = big(c, k.head, tx0, b.y + 7 * u, tw, b.y + b.h - 8 * u, { size: 11, color: ink, mark: rd6(t.surface, t.accent, 3), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 600, 150, 600);
  an(tx6(c, k.date, tx0, b.y + b.h - 6 * u, tw, 2.5, rd6(t.surface, t.muted), s.y.b, { name: 'Schedule', lines: 1 }), E('fade', 900, 400));
  end(c, k, 6500);
}

/* ================= podcast covers (3000²) ================= */

/** Arch host: drop-in arch frame with offset outline, serif title below, small labels. */
export function g6PodArch(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  grain(c, t.dark ? '#ffffff' : '#000000', 1500, 0.05);
  const aw = 52 * u, ah = 54 * u, ax = (W - aw) / 2, ay = 9 * u;
  an(c.path(ax + 2.5 * u, ay - 2.5 * u, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, NONE, 'Arch outline', { stroke: { c: t.accent, w: 0.4 * u } }), E('fade', 100, 700));
  an(face6(c, ax, ay, aw, ah, 'rect', { name: 'Host photo frame', mask: archM(aw, ah) }), E('rise', 0, 800));
  an(tx6(c, k.kicker, M, M - 2 * u, 56 * u, 2.4, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  an(tx6(c, lab6(k, 'tag', 'Podcast'), W - M - 30 * u, M - 2 * u, 30 * u, 2.4, t.muted, s.y.l, { name: 'Tag', align: 'right', lines: 1 }), E('fade', 200, 400));
  const ti = big(c, k.head, M, ay + ah + 3 * u, W - 2 * M, H - M - 5 * u, { size: 11, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'rise', 400, 150, 700);
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, M, H - M - 2.6 * u, W - 2 * M, 2.6, t.muted, s.y.i, { name: 'Hosts', align: 'center', lines: 1 }), E('fade', 900, 400));
  end(c, k, 6000);
}

/** Studio mic: drawn microphone on the right, stacked title left, hosts under. */
export function g6PodMic(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  an(c.circle(W * 0.74, H * 0.42, 30 * u, withAlpha(t.accent, 0.18), 'Halo'), E('pop', 0, 700));
  const mw = 34 * u, mh = 74 * u, mx = W * 0.74 - mw / 2, my = H * 0.12;
  const [body, slots, metal] = micD(mw, mh);
  an(c.path(mx, my, mw, mh, metal, mix(t.ink, t.bg, 0.25), 'Mic stand'), E('rise', 100, 700));
  an(c.path(mx, my, mw, mh, body, t.accent, 'Mic body'), E('rise', 200, 700));
  an(c.path(mx, my, mw, mh, slots, withAlpha(on(t.accent, t.onAccent), 0.55), 'Mic grille'), E('fade', 500, 500));
  an(tx6(c, k.kicker, M, M, 50 * u, 2.6, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  const ti = big(c, k.head, M, M + 8 * u, W * 0.52, H - M - 12 * u, { size: 12, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 300, 150, 600);
  an(hair(c, M, H - M - 8 * u, 14 * u, t.accent, 'Rule', 0.4), E('wipe', 900, 400));
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, M, H - M - 5 * u, W * 0.5, 2.8, t.muted, s.y.b, { name: 'Hosts', lines: 1 }), E('fade', 1000, 400));
  end(c, k, 6000);
}

/** Swiss grid: hairline grid, colour square, giant left-aligned title at the bottom, index labels. */
export function g6PodSwiss(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  for (let i = 1; i < 4; i++) {
    c.rect((W * i) / 4, 0, Math.max(2, 0.08 * u), H, withAlpha(t.ink, 0.12), `Grid col ${i}`);
    c.rect(0, (H * i) / 4, W, Math.max(2, 0.08 * u), withAlpha(t.ink, 0.12), `Grid row ${i}`);
  }
  an(c.rect(W * 0.5, 0, W * 0.5, H * 0.5, t.accent, 'Colour square'), E('wipe', 0, 700));
  an(c.circle(W * 0.75, H * 0.25, 13 * u, t.accent2, 'Dot'), E('pop', 400, 500));
  an(tx6(c, k.kicker, M, M, W * 0.4, 2.6, t.ink, s.y.l, { name: 'Kicker', lines: 2 }), E('fade', 100, 400));
  an(tx6(c, lab6(k, 'n', 'No. 01'), W * 0.5 + M, H * 0.5 - M - 3 * u, W * 0.4, 2.6, on(t.accent, t.onAccent), s.y.l, { name: 'Index', lines: 1 }), E('fade', 300, 400));
  const ti = big(c, k.head, M, H * 0.52, W - 2 * M, H - M - 7 * u, { size: 16, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'bottom', gap: 0.2 });
  stag(ti.objs, 'rise', 500, 150, 600);
  an(tx6(c, k.name ? `Hosted by ${k.name}` : k.sub, M, H - M - 3 * u, W - 2 * M, 2.6, t.muted, s.y.b, { name: 'Hosts', lines: 1 }), E('fade', 1000, 400));
  end(c, k, 6000);
}

/** Orbit: concentric tilted rings and planets on a night ground, centred title below. */
export function g6PodOrbit(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.38, r: 0.75, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  c.path(0, 0, W, H, P.dotsD(W, H, 6 * u, 0.15 * u), withAlpha(t.ink, 0.25), 'Star dust');
  const cx = W / 2, cy = H * 0.38;
  [44, 33, 22].forEach((r, i) => an(c.ellipse(cx - r * u, cy - r * 0.42 * u, 2 * r * u, 2 * r * 0.42 * u, NONE, `Orbit ${i + 1}`, { stroke: { c: withAlpha(t.ink, 0.3 - i * 0.05), w: 0.2 * u }, rot: -14 }), E('fade', i * 150, 700)));
  an(c.circle(cx, cy, 11 * u, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.8, stops: [{ o: 0, c: mix(t.accent, '#ffffff', 0.5) }, { o: 1, c: t.accent }] }, 'Planet'), E('pop', 300, 700), loop('breathe', 3000));
  [[cx + 40 * u, cy - 6 * u, 3.2], [cx - 31 * u, cy + 9 * u, 2.4], [cx + 18 * u, cy + 8 * u, 1.8]].forEach(([x, y, r], i) => an(c.circle(x!, y!, r! * u, i === 0 ? t.accent2 : mix(t.ink, t.accent2, 0.4), `Moon ${i + 1}`), E('pop', 600 + i * 150, 500)));
  an(tx6(c, k.kicker, M, H * 0.62, W - 2 * M, 2.6, ak(s), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 700, 400));
  const ti = big(c, k.head, M, H * 0.66, W - 2 * M, H - M - 6 * u, { size: 13, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'rise', 800, 150, 600);
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, M, H - M - 2.6 * u, W - 2 * M, 2.6, t.muted, s.y.b, { name: 'Hosts', align: 'center', lines: 1 }), E('fade', 1100, 400));
  end(c, k, 6500);
}

/** Cut paper: layered organic shapes with soft shadows and grain, title card at the bottom left. */
export function g6PodPaper(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  const sh = { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2.4 * u };
  an(c.path(-10 * u, -8 * u, W * 0.85, H * 0.62, P.blobD(W * 0.85, H * 0.62, c.r, 9, 0.12), t.bg2, 'Paper 1', { shadow: sh }), E('drop', 0, 700));
  an(c.path(W * 0.3, H * 0.08, W * 0.78, H * 0.56, P.blobD(W * 0.78, H * 0.56, c.r, 8, 0.14), t.accent2, 'Paper 2', { shadow: sh }), E('drop', 150, 700));
  an(c.path(W * 0.12, H * 0.22, W * 0.52, H * 0.4, P.blobD(W * 0.52, H * 0.4, c.r, 7, 0.16), t.accent, 'Paper 3', { shadow: sh }), E('drop', 300, 700));
  an(c.circle(W * 0.74, H * 0.24, 7 * u, t.surface, 'Paper dot', { shadow: sh }), E('pop', 500, 500));
  grain(c, '#000000', 2000, 0.05);
  const cy = H * 0.6, cw = W - 2 * M, chh = H - cy - M;
  an(c.rect(M, cy, cw, chh, t.surface, 'Title card', { radius: 2 * u, shadow: sh }), E('rise', 400, 600));
  const ink = rd6(t.surface, t.ink);
  an(tx6(c, k.kicker, M + 5 * u, cy + 4 * u, cw - 10 * u, 2.6, ak(s, t.surface), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 600, 400));
  const ti = big(c, k.head, M + 5 * u, cy + 9 * u, cw - 10 * u, cy + chh - 9 * u, { size: 11, color: ink, mark: rd6(t.surface, t.accent, 3), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 700, 150, 600);
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, M + 5 * u, cy + chh - 6 * u, cw - 10 * u, 2.6, rd6(t.surface, t.muted), s.y.i, { name: 'Hosts', lines: 1 }), E('fade', 1100, 400));
  end(c, k, 6000);
}

/** Equaliser: big title on top, symmetric equaliser bars across the lower half, host line. */
export function g6PodEq(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 7 * u;
  c.bg(t.bg);
  an(c.path(M, H * 0.52, W - 2 * M, H * 0.36, eqD(W - 2 * M, H * 0.36, 23, c.r, 0.35), { t: 'linear', angle: 90, stops: [{ o: 0, c: t.accent }, { o: 1, c: t.accent2 }] }, 'Equaliser'), E('rise', 400, 800));
  an(c.rect(M, H * 0.7 - 0.15 * u, W - 2 * M, 0.3 * u, withAlpha(t.ink, 0.25), 'Mid line'), E('wipe', 300, 600));
  const ck = chip6(c, k.kicker, M, M, 2.6, t.ink, { name: 'Kicker', fg: rd6(t.ink, t.bg), upper: true });
  if (ck) an(ck, E('fade', 0, 400));
  const ti = big(c, k.head, M, M + 8 * u, W - 2 * M, H * 0.49, { size: 15, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 200, 150, 600);
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, M, H - M - 3 * u, W - 2 * M, 2.8, t.muted, s.y.b, { name: 'Hosts', lines: 1 }), E('fade', 1000, 400));
  end(c, k, 6500);
}

/** Retro emblem: round badge with double ring, laurel, stars and a ribbon carrying the title. */
export function g6PodSeal(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  c.path(0, 0, W, H, P.stripesD(W, H, 4 * u, 1 * u, 1), withAlpha(t.ink, 0.04), 'Stripes');
  const cx = W / 2, cy = H * 0.47, R = 40 * u;
  an(c.circle(cx, cy, R, t.surface, 'Badge', { stroke: { c: t.accent, w: 1.2 * u } }), E('pop', 0, 700));
  an(c.circle(cx, cy, R - 3.2 * u, NONE, 'Inner ring', { stroke: { c: t.accent, w: 0.3 * u } }), E('fade', 200, 500));
  const D = 2 * R;
  an(c.path(cx - R, cy - R, D, D, laurel(D, R - 9 * u, 200, 300, 6, 6 * u) + laurel(D, R - 9 * u, 60, 160, 6, 6 * u), withAlpha(t.accent2, 0.9), 'Laurel'), E('fade', 400, 600));
  const ink = rd6(t.surface, t.ink);
  an(tx6(c, k.kicker, cx - R * 0.7, cy - R * 0.62, R * 1.4, 2.6, ak(s, t.surface), s.y.l, { name: 'Kicker', align: 'center', lines: 1 }), E('fade', 500, 400));
  [-1, 0, 1].forEach((i) => an(c.path(cx + i * 5 * u - 1.6 * u, cy - R * 0.44, 3.2 * u, 3.2 * u, star6(3.2 * u), t.accent, `Star ${i + 2}`), E('pop', 600 + (i + 1) * 100, 400)));
  const rh = 17 * u, rw = W * 0.86, rx = (W - rw) / 2, ry = cy - rh / 2 + 2 * u;
  const tail = 5 * u;
  an(c.path(rx - tail, ry + 3 * u, rw + 2 * tail, rh, `M0 0H${rw + 2 * tail}L${rw + tail} ${rh / 2}L${rw + 2 * tail} ${rh}H0L${tail} ${rh / 2}Z`, mix(t.accent, '#000000', 0.25), 'Ribbon tails'), E('wipe', 700, 500));
  an(c.rect(rx, ry, rw, rh, t.accent, 'Ribbon'), E('wipe', 700, 500));
  const ti = big(c, k.head, rx + 4 * u, ry + 1.6 * u, rw - 8 * u, ry + rh - 1.6 * u, { size: 9, color: on(t.accent, t.onAccent), face: s.y.h, align: 'center', anchor: 'middle', upper: true });
  stag(ti.objs, 'pop', 900, 120, 500);
  an(tx6(c, lab6(k, 'est', 'Est. 2026'), cx - R * 0.6, cy + R * 0.38, R * 1.2, 2.6, ink, s.y.l, { name: 'Est', align: 'center', lines: 1 }), E('fade', 1100, 400));
  an(tx6(c, k.name ? `with ${k.name}` : k.sub, 7 * u, H - 10 * u, W - 14 * u, 2.8, t.muted, s.y.i, { name: 'Hosts', align: 'center', lines: 1 }), E('fade', 1200, 400));
  void orbit; void lin2; void shot6; void parts; void rr; void vmid;
  end(c, k, 6000);
}
