/**
 * W6-G YouTube thumbnails I (1280 × 720): editorial photo fade, offset person frame, stat hero ring, versus stage,
 * checklist card, tier rows, code window, plate callouts, glass card, brutalist boxes, stopwatch.
 * Original compositions; people slots are empty drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { TextObj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, on, grain, mesh, hair, end, sg, big, barBehind, chip6, tx6, vmid, scrim, bleed6, shot6, face6,
  acc3, rd6, lab6, parts, P, watchD, stag, rr,
} from './w6g-kit.ts';

const accentLine = (objs: TextObj[], i: number) => objs[Math.min(i, objs.length - 1)];

/** Editorial: photo on the right fading into a solid column, gold rules, serif title, episode number. */
export function g6ThEditorial(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  const px = W * 0.34;
  an(bleed6(c, k, 0, px, 0, W - px, H, [t.bg2, t.accent2]), E('fade', 0, 800));
  scrim(c, px - 2, 0, W * 0.5, H, t.bg, 90, 1, 0.42, 'Photo fade');
  c.rect(0, 0, px, H, t.bg, 'Text column');
  const kr = an(hair(c, M, M + 1.6 * u, 7 * u, t.accent, 'Kicker rule', 0.3), E('wipe', 100, 500));
  void kr;
  an(tx6(c, k.kicker, M + 9 * u, M, W * 0.4, 3, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 150, 500));
  const ti = big(c, k.head, M, M + 7 * u, W * 0.56, H - M - 12 * u, { size: 19, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 300, 150, 650);
  an(hair(c, M, H - M - 7.5 * u, W * 0.36, withAlpha(t.ink, 0.35), 'Base rule', 0.16), E('wipe', 900, 600));
  an(tx6(c, k.sub, M, H - M - 5 * u, W * 0.3, 3.1, t.muted, s.y.b, { name: 'Subheading', lines: 1 }), E('fade', 1100, 500));
  an(tx6(c, lab6(k, 'n'), M + W * 0.26, H - M - 5.4 * u, W * 0.1, 3.4, ak(s), s.y.i, { name: 'Episode', align: 'right', lines: 1 }), E('fade', 1200, 500));
  grain(c, t.dark ? '#ffffff' : '#000000', 700, 0.05);
  end(c, k, 6000);
}

/** Offset frame: drop-in person frame with an offset colour block + outline, highlighted title line, sticker. */
export function g6ThOffset(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  c.path(W * 0.5, 0, W * 0.5, H, P.dotsD(W * 0.5, H, 3.4 * u, 0.32 * u), withAlpha(t.ink, 0.1), 'Dot texture');
  const fx = W * 0.6, fy = 9 * u, fw = W * 0.34, fh = H - fy;
  an(c.rect(fx + 3.5 * u, fy - 3.5 * u, fw, fh, t.accent2, 'Offset block', { radius: 3 * u }), E('pan', 0, 700));
  an(face6(c, fx, fy, fw, fh + 4 * u, 'rounded', { name: 'Your photo frame' }), E('rise', 150, 700));
  an(c.rect(fx - 2 * u, fy + 2 * u, fw, fh, NONE, 'Outline', { radius: 3 * u, stroke: { c: t.ink, w: 0.4 * u } }), E('fade', 300, 600));
  const ck = chip6(c, k.kicker, M, M, 2.5, t.ink, { name: 'Kicker', upper: true });
  if (ck) an(ck, E('fade', 100, 500));
  const ti = big(c, k.head, M, M + 7 * u, W * 0.5, H - M - 7 * u, { size: 21, color: t.ink, face: s.y.h, anchor: 'middle', gap: 1.2 });
  const hl = accentLine(ti.objs, Number(lab6(k, 'hl', '1')));
  if (hl) { hl.fill = { t: 'solid', c: on(t.accent, t.onAccent) }; an(barBehind(c, hl, t.accent, 1.2, 0.2), E('wipe', 500, 500)); }
  stag(ti.objs, 'rise', 300, 150, 600);
  an(tx6(c, k.handle, M, H - M - 3 * u, W * 0.45, 2.4, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 1200, 500));
  if (lab6(k, 'tag')) {
    const D = 15 * u, bx = fx - D * 0.55, by = fy + 3 * u;
    an(c.path(bx, by, D, D, P.burstD(D, D, 14, 0.82), t.accent, 'Sticker', { rot: -10 }), E('pop', 1000, 500), loop('wobble', 2200));
    const st = tx6(c, lab6(k, 'tag'), bx + D * 0.12, 0, D * 0.76, 2.8, on(t.accent, t.onAccent), s.y.h, { name: 'Sticker text', align: 'center', lines: 2, extra: { rot: -10 } });
    vmid(st, by + D / 2);
    if (st) { c.overlapOk.add(st.id); an(st, E('pop', 1100, 500)); }
  }
  end(c, k, 6000);
}

/** Stat hero: giant figure, short title, progress ring with percentage, grid paper. */
export function g6ThStat(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg({ t: 'linear', angle: 135, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  c.path(0, 0, W, H, P.gridD(W, H, 6 * u, Math.max(1, 0.1 * u)), withAlpha(t.ink, 0.06), 'Grid paper');
  const ck = chip6(c, k.kicker, M, M, 2.4, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true });
  if (ck) an(ck, E('fade', 0, 500));
  const n = tx6(c, lab6(k, 'n'), M, M + 6 * u, W * 0.56, 30, acc3(s), s.y.h, { name: 'Big figure', lines: 1 });
  if (n) an(n, E('pop', 200, 600));
  const y0 = n ? n.y + n.h + 1 * u : M + 8 * u;
  const ti = big(c, k.head, M, y0, W * 0.55, H - M - 6 * u, { size: 11.5, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'top' });
  stag(ti.objs, 'rise', 600, 120, 600);
  an(tx6(c, k.note, M, H - M - 3 * u, W * 0.55, 2.3, t.muted, s.y.b, { name: 'Note', lines: 1 }), E('fade', 1300, 500));
  const cx = W * 0.79, cy = H * 0.52, R = 27 * u, th = 4.2 * u, p = Number(lab6(k, 'p', '72')) / 100;
  an(c.path(0, 0, W, H, P.ringD(cx, cy, R, th), withAlpha(t.ink, 0.12), 'Ring track'), E('fade', 300, 600));
  an(c.path(0, 0, W, H, P.arcD(cx, cy, R, th, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p, 72), t.accent, 'Ring progress'), E('wipe', 500, 900));
  an(c.circle(cx, cy, R - th - 2.5 * u, t.surface, 'Ring centre'), E('pop', 400, 500));
  const pc = tx6(c, `${Math.round(p * 100)}%`, cx - R * 0.7, 0, R * 1.4, 10, t.ink, s.y.h, { name: 'Percent', align: 'center', lines: 1 });
  vmid(pc, cy - 2 * u);
  an(pc, E('pop', 800, 500));
  const pl = tx6(c, lab6(k, 'pl'), cx - R * 0.6, (pc?.y ?? cy) + (pc?.h ?? 0), R * 1.2, 2.4, t.muted, s.y.l, { name: 'Ring label', align: 'center', lines: 1 });
  an(pl, E('fade', 1000, 500));
  end(c, k, 6000);
}

/** Versus stage: title band, two photo cards, VS medallion, labelled chips. */
export function g6ThVersus(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.62, r: 0.75, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const ti = big(c, k.head, M, M - 1 * u, W - 2 * M, 27 * u, { size: 14, color: t.ink, mark: acc3(s), face: s.y.h, align: 'center', anchor: 'middle' });
  stag(ti.objs, 'drop', 0, 120, 600);
  const y = 31 * u, h = H - y - M, gap = 4 * u, w = (W - 2 * M - gap) / 2;
  const items = k.items ?? [];
  [0, 1].forEach((i) => {
    const x = M + i * (w + gap);
    const col = i ? t.accent2 : t.accent;
    an(c.rect(x, y, w, h, col, `Card ${i + 1}`, { radius: 3 * u }), E(i ? 'pan' : 'pan-right', 300, 600));
    an(shot6(c, k, i, x + 1.2 * u, y + 1.2 * u, w - 2.4 * u, h - 2.4 * u, 'rounded', { radius: 2.2 * u, name: `Photo ${i + 1}` }), E('fade', 450, 600));
    const ch = chip6(c, items[i], i ? x + w - 3 * u : x + 3 * u, y + h - 9.5 * u, 3, col, { anchor: i ? 'right' : 'left', name: `Option ${i + 1}`, fg: rd6(col, t.onAccent), face: s.y.h });
    if (ch) an(ch, E('rise', 800 + i * 150, 500));
  });
  const R = 8.5 * u, cy = y + h * 0.48;
  an(c.circle(W / 2, cy, R, t.ink, 'VS medallion', { stroke: { c: t.bg, w: 0.9 * u } }), E('pop', 700, 500), loop('pulse', 1800));
  const vs = tx6(c, lab6(k, 'vs', 'VS'), W / 2 - R, 0, 2 * R, 6.5, rd6(t.ink, t.bg), s.y.h, { name: 'VS', align: 'center', lines: 1 });
  vmid(vs, cy);
  an(vs, E('pop', 800, 500));
  end(c, k, 6000);
}

/** Checklist card: title left, paper card with ticked rows and tape on the right. */
export function g6ThChecklist(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  c.path(W * 0.45, -10 * u, W * 0.65, H + 20 * u, P.blobD(W * 0.65, H + 20 * u, c.r, 8, 0.1), t.bg2, 'Soft blob');
  const ck = chip6(c, k.kicker, M, M, 2.4, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true });
  if (ck) an(ck, E('fade', 0, 500));
  const ti = big(c, k.head, M, M + 7 * u, W * 0.47, H - M - 4 * u, { size: 19, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 200, 130, 600);
  const cx = W * 0.55, cy = 11 * u, cw = W - cx - M, chh = H - 2 * cy;
  an(c.rect(cx, cy, cw, chh, t.surface, 'Card', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 300, 700));
  an(c.rect(cx + cw / 2 - 8 * u, cy - 2 * u, 16 * u, 4.2 * u, withAlpha(t.accent2, 0.75), 'Tape', { rot: -4 }), E('fade', 600, 400));
  const ink = rd6(t.surface, t.ink);
  an(tx6(c, lab6(k, 'ct', 'Checklist'), cx + 4 * u, cy + 4.5 * u, cw - 8 * u, 3.2, ak(s, t.surface), s.y.l, { name: 'Card title', lines: 1 }), E('fade', 700, 400));
  const items = (k.items ?? []).slice(0, 4), done = Number(lab6(k, 'done', String(items.length - 1)));
  const top = cy + 12 * u, rowH = (chh - 15 * u) / Math.max(4, items.length);
  items.forEach((it, i) => {
    const y = top + i * rowH, bs = 6 * u, bx = cx + 4 * u;
    const box = c.rect(bx, y, bs, bs, i < done ? t.accent : NONE, `Box ${i + 1}`, { radius: 0.9 * u, stroke: { c: i < done ? t.accent : ink, w: 0.35 * u } });
    const tick = i < done ? c.path(bx + 0.6 * u, y + 0.6 * u, bs - 1.2 * u, bs - 1.2 * u, P.check(bs - 1.2 * u, 0.6 * u), on(t.accent, t.onAccent), `Tick ${i + 1}`) : null;
    const tx = tx6(c, it, bx + bs + 2.4 * u, 0, cw - bs - 8 * u, 4.6, ink, { ...s.y.b, weight: 700 }, { name: `Item ${i + 1}`, lines: 1 });
    vmid(tx, y + bs / 2);
    an([box, ...(tick ? [tick] : []), ...(tx ? [tx] : [])], E('fade', 900 + i * 180, 450));
  });
  end(c, k, 6500);
}

const TIER_COLS = ['#ff7a7a', '#ffb45e', '#ffe066', '#86dc8f'];
/** Tier rows: S / A / B / C labels with icon tiles, title on the left. */
export function g6ThTier(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5.5 * u;
  c.bg(t.bg);
  const ti = big(c, k.head, M, M, W * 0.42, H - M - 7 * u, { size: 18, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 0, 130, 600);
  an(tx6(c, k.handle, M, H - M - 3 * u, W * 0.4, 2.4, t.muted, s.y.l, { name: 'Handle', lines: 1 }), E('fade', 900, 400));
  const x0 = W * 0.47, w = W - x0 - M, gap = 1.6 * u, rh = (H - 2 * M - 3 * gap) / 4;
  const labels = parts(lab6(k, 'tiers', 'S|A|B|C'));
  const icons = k.icons ?? ['lucide:star'];
  const counts = [2, 3, 4, 2];
  let ic = 0;
  for (let i = 0; i < 4; i++) {
    const y = M + i * (rh + gap);
    const row = c.rect(x0, y, w, rh, withAlpha(t.ink, t.dark ? 0.08 : 0.06), `Row ${i + 1}`, { radius: 1.6 * u });
    const lb = c.rect(x0, y, rh, rh, TIER_COLS[i]!, `Tier ${i + 1}`, { radius: 1.6 * u });
    const lt = tx6(c, labels[i] ?? '', x0, 0, rh, 7, '#161616', s.y.h, { name: `Tier label ${i + 1}`, align: 'center', lines: 1 });
    vmid(lt, y + rh / 2);
    const tiles = [];
    for (let j = 0; j < counts[i]!; j++) {
      const ts = rh - 2.4 * u, tx = x0 + rh + 1.6 * u + j * (ts + 1.4 * u);
      if (tx + ts > x0 + w - 1 * u) break;
      tiles.push(c.rect(tx, y + 1.2 * u, ts, ts, j % 2 ? t.surface : mix(t.surface, TIER_COLS[i]!, 0.25), `Tile ${i + 1}.${j + 1}`, { radius: 1.2 * u }));
      tiles.push(c.icon(icons[ic++ % icons.length]!, tx + ts * 0.25, y + 1.2 * u + ts * 0.25, ts * 0.5, rd6(t.surface, t.ink, 3), `Tile icon ${i + 1}.${j + 1}`));
    }
    an([row, lb, ...(lt ? [lt] : [])], E('pan-right', 200 + i * 150, 500));
    an(tiles, E('pop', 600 + i * 150, 450));
  }
  end(c, k, 6000);
}

/** Code window: editor window with syntax bars and a prompt line, title on the left. */
export function g6ThCode(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg({ t: 'linear', angle: 150, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  an(c.circle(W * 0.78, H * 0.45, 34 * u, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(t.accent, 0.35) }, { o: 1, c: withAlpha(t.accent, 0) }] }, 'Glow'), E('fade', 0, 900));
  const ck = chip6(c, k.kicker, M, M, 2.4, t.accent, { name: 'Kicker', fg: on(t.accent, t.onAccent), upper: true, face: s.y.l });
  if (ck) an(ck, E('fade', 0, 500));
  const ti = big(c, k.head, M, M + 7 * u, W * 0.47, H - M - 4 * u, { size: 18, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 200, 130, 600);
  const wx = W * 0.53, wy = 12 * u, ww = W - wx - M + 2 * u, wh = H - 2 * wy, bar = 6 * u;
  const [win, br] = (() => { const d = rr(0, 0, ww, wh, 2 * u); return [d, `M0 ${2 * u}Q0 0 ${2 * u} 0H${ww - 2 * u}Q${ww} 0 ${ww} ${2 * u}V${bar}H0Z`]; })();
  const wobj = c.path(wx, wy, ww, wh, win, '#121620', 'Window', { shadow: { c: withAlpha('#000000', 0.35), x: 0, y: 1.5 * u, blur: 5 * u } });
  const bobj = c.path(wx, wy, ww, wh, br, '#1d2230', 'Title bar');
  const dots = [0, 1, 2].map((i) => c.circle(wx + 3.5 * u + i * 2.8 * u, wy + bar / 2, 0.85 * u, ['#5b6375', '#737c90', '#8c95a8'][i]!, `Window dot ${i + 1}`));
  an([wobj, bobj, ...dots], E('rise', 300, 700));
  const pal = [t.accent, t.accent2, '#9aa4b8', '#c3a6ff', '#7fd1b9'];
  let d0 = '', d1 = '', d2 = '';
  const rows = 9, rh = (wh - bar - 16 * u) / rows;
  for (let i = 0; i < rows; i++) {
    const y = bar + 3 * u + i * rh, ind = [0, 1, 2, 2, 1, 2, 3, 1, 0][i]! * 3 * u;
    let x = 4 * u + ind;
    const segs = 1 + Math.floor(c.r() * 3);
    for (let j = 0; j < segs; j++) {
      const w = (5 + c.r() * 14) * u;
      if (x + w > ww - 4 * u) break;
      const d = rr(x, y, w, rh * 0.42, rh * 0.21);
      if ((i + j) % 3 === 0) d0 += d; else if ((i + j) % 3 === 1) d1 += d; else d2 += d;
      x += w + 1.4 * u;
    }
  }
  an(c.path(wx, wy, ww, wh, d0, pal[0]!, 'Code tokens A'), E('wipe', 700, 600));
  an(c.path(wx, wy, ww, wh, d1, pal[3]!, 'Code tokens B'), E('wipe', 850, 600));
  an(c.path(wx, wy, ww, wh, d2, pal[2]!, 'Code tokens C'), E('wipe', 1000, 600));
  const pr = tx6(c, `> ${lab6(k, 'code', 'run build')}`, wx + 4 * u, wy + wh - 9 * u, ww - 8 * u, 3.2, '#e8edf7', { font: 'jetbrains-mono', weight: 500, lineH: 1.2 }, { name: 'Prompt', lines: 1 });
  an(pr, E('typewriter', 1100, 900));
  an(c.rect(wx + 4 * u, wy + wh - 3.4 * u, ww - 8 * u, 0.3 * u, withAlpha('#ffffff', 0.15), 'Prompt rule'), E('fade', 1100, 400));
  end(c, k, 6500);
}

/** Plate callouts: big round food photo bleeding off the right edge, callout chips on its rim, serif title. */
export function g6ThPlate(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  const D = H * 1.08, cx = W * 0.76, cy = H * 0.54;
  an(c.circle(cx, cy, D / 2 + 3 * u, NONE, 'Plate ring', { stroke: { c: withAlpha(t.ink, 0.18), w: 0.3 * u } }), E('fade', 0, 600));
  an(shot6(c, k, 0, cx - D / 2, cy - D / 2, D, D, 'circle', { name: 'Dish photo' }), E('pop', 100, 800));
  an(tx6(c, k.kicker, M, M, W * 0.4, 2.5, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  const ti = big(c, k.head, M, M + 6 * u, W * 0.4, H - M - 14 * u, { size: 17, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle', gap: 1 });
  stag(ti.objs, 'rise', 300, 130, 600);
  const sc = tx6(c, k.sub, M, H - M - 12 * u, W * 0.38, 5.4, ak(s, t.bg, 3), s.y.s, { name: 'Script line', lines: 1 });
  an(sc, E('fade', 900, 500));
  const tm = chip6(c, k.time, M, H - M - 4.6 * u, 2.4, t.ink, { name: 'Time', upper: true });
  if (tm) an(tm, E('fade', 1100, 400));
  (k.items ?? []).slice(0, 2).forEach((it, i) => {
    const ry = cy + (i ? 12 : -18) * u, a = Math.asin((ry - cy) / (D / 2)), rx = cx - Math.cos(a) * D * 0.5 + (i ? 3 : 5) * u;
    const ch = chip6(c, it, rx, ry, 3, i ? t.accent : t.surface, { name: `Callout ${i + 1}`, fg: i ? on(t.accent, t.onAccent) : rd6(t.surface, t.ink), radius: 1 });
    if (ch) { ch[0].shadow = { c: withAlpha('#000000', 0.25), x: 0, y: 0.6 * u, blur: 2 * u }; an(ch, E('pop', 1000 + i * 180, 450)); }
  });
  end(c, k, 6500);
}

/** Glass card: gradient mesh, frosted card with title + chips, floating orbs and a tilted ring. */
export function g6ThGlass(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  an(mesh(c, [mix(t.accent2, t.bg, 0.2), mix(t.accent, t.bg, 0.45), t.bg2, mix(t.accent2, t.bg, 0.5)], [[0.1, 0.15, 0.55], [0.9, 0.2, 0.6], [0.55, 1.0, 0.6], [0.85, 0.85, 0.4]]), E('fade', 0, 900));
  const ox = W * 0.8, oy = H * 0.34;
  an(c.circle(ox, oy, 15 * u, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.75, stops: [{ o: 0, c: '#ffffff' }, { o: 0.35, c: mix(t.accent, '#ffffff', 0.35) }, { o: 1, c: t.accent }] }, 'Orb'), E('pop', 200, 700), loop('hop', 2600));
  an(c.circle(W * 0.9, H * 0.78, 7 * u, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.75, stops: [{ o: 0, c: '#ffffff' }, { o: 1, c: t.accent2 }] }, 'Small orb'), E('pop', 400, 600));
  an(c.ellipse(W * 0.62, H * 0.52, 34 * u, 13 * u, NONE, 'Ring', { stroke: { c: withAlpha('#ffffff', 0.55), w: 0.9 * u }, rot: -18 }), E('fade', 300, 700));
  const gx = M, gy = 12 * u, gw = W * 0.64, gh = H - 2 * gy;
  an(c.rect(gx, gy, gw, gh, withAlpha(t.bg, 0.55), 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.35), w: 0.3 * u }, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.5 * u, blur: 6 * u } }), E('rise', 200, 700));
  const ink = '#ffffff';
  an(tx6(c, k.kicker, gx + 5 * u, gy + 4.5 * u, gw - 10 * u, 2.5, mix(t.accent, '#ffffff', 0.35), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 400, 400));
  const ti = big(c, k.head, gx + 5 * u, gy + 10 * u, gw - 10 * u, gy + gh - 12 * u, { size: 16, color: ink, mark: mix(t.accent, '#ffffff', 0.3), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 500, 130, 600);
  let x = gx + 5 * u;
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const ch = chip6(c, it, x, gy + gh - 9 * u, 2.4, withAlpha('#ffffff', 0.16), { name: `Chip ${i + 1}`, fg: '#ffffff', stroke: { c: withAlpha('#ffffff', 0.4), w: 0.2 * u } });
    if (ch) { an(ch, E('fade', 1000 + i * 150, 400)); x = ch[0].x + ch[0].w + 1.4 * u; }
  });
  end(c, k, 6500);
}

/** Brutalist: hard-shadow boxes, framed person slot, sticker burst, chunky arrow. */
export function g6ThBrutal(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 5 * u;
  const hard = { c: t.ink, x: 1.4 * u, y: 1.4 * u, blur: 0 }, bw = 0.55 * u;
  c.bg(t.bg);
  c.path(0, 0, W, H, P.gridD(W, H, 8 * u, Math.max(1, 0.12 * u)), withAlpha(t.ink, 0.08), 'Grid');
  const fx = W * 0.62, fy = M + 2 * u, fw = W - fx - M - 1.4 * u, fh = H - fy - M - 1.4 * u;
  an(c.rect(fx, fy, fw, fh, t.accent2, 'Frame box', { stroke: { c: t.ink, w: bw }, shadow: hard }), E('stomp', 100, 500));
  an(face6(c, fx + 1.6 * u, fy + 1.6 * u, fw - 3.2 * u, fh - 3.2 * u, 'rect', { name: 'Your photo frame' }), E('fade', 300, 500));
  const bx = M, by = M + 2 * u, bwid = W * 0.55, bh = H - by - M - 12 * u;
  an(c.rect(bx, by, bwid, bh, t.surface, 'Title box', { stroke: { c: t.ink, w: bw }, shadow: hard }), E('stomp', 0, 500));
  const ti = big(c, k.head, bx + 4 * u, by + 3 * u, bwid - 8 * u, by + bh - 3 * u, { size: 19, color: rd6(t.surface, t.ink), mark: push3(t.accent, t.surface), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'stomp', 300, 120, 500);
  const ck = chip6(c, k.kicker, bx, H - M - 8.4 * u, 2.8, t.ink, { name: 'Kicker', radius: 0, upper: true, face: s.y.l });
  if (ck) an(ck, E('pan-right', 800, 500));
  const aw = 14 * u, ah = 9 * u;
  an(c.path(bx + bwid - 2 * u, H - M - 10 * u, aw, ah, P.arrowD(aw, ah, 0.42), t.accent, 'Arrow', { stroke: { c: t.ink, w: 0.4 * u }, rot: -14 }), E('pan-right', 900, 500), loop('hop', 1800));
  if (lab6(k, 'tag')) {
    const D = 19 * u, sx = fx - D * 0.5, sy = fy + 3 * u;
    an(c.path(sx, sy, D, D, P.burstD(D, D, 12, 0.78), t.accent, 'Sticker', { stroke: { c: t.ink, w: 0.35 * u }, rot: 8 }), E('pop', 1100, 450));
    const st = tx6(c, lab6(k, 'tag'), sx + D * 0.14, 0, D * 0.72, 2.8, on(t.accent, t.onAccent), s.y.h, { name: 'Sticker text', align: 'center', lines: 2, extra: { rot: 8 } });
    vmid(st, sy + D / 2);
    if (st) { c.overlapOk.add(st.id); an(st, E('pop', 1200, 400)); }
  }
  end(c, k, 6000);
}
const push3 = (a: string, bg: string) => rd6(bg, a, 3);

/** Stopwatch: drawn watch with elapsed arc and big number, title on the left. */
export function g6ThWatch(c: Ctx, k: Copy) {
  const s = sg(c, k), { t } = s, { W, H, u } = c, M = 6 * u;
  c.bg(t.bg);
  an(c.rect(W * 0.56, 0, W * 0.44, H, t.bg2, 'Side panel'), E('fade', 0, 500));
  const S = H * 0.9, sx = W * 0.78 - S / 2, sy = H * 0.07;
  const [ring, ticks, crown] = watchD(S);
  const cx = sx + S / 2, cy = sy + S * 0.55, R = S * 0.42;
  an(c.circle(cx, cy, R, t.surface, 'Watch face'), E('pop', 100, 600));
  const p = Number(lab6(k, 'p', '25')) / 100;
  an(c.path(0, 0, W, H, P.arcD(cx, cy, R * 0.82, R * 0.16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p, 64), withAlpha(t.accent, 0.85), 'Elapsed arc'), E('wipe', 500, 800));
  an(c.path(sx, sy, S, S, ring + crown, t.ink, 'Watch case'), E('pop', 0, 600));
  an(c.path(sx, sy, S, S, ticks, withAlpha(t.ink, 0.6), 'Watch ticks'), E('fade', 300, 500));
  const n = tx6(c, lab6(k, 'n', '10'), cx - R * 0.6, 0, R * 1.2, 15, rd6(t.surface, t.ink), s.y.h, { name: 'Watch number', align: 'center', lines: 1 });
  vmid(n, cy - 2 * u);
  an(n, E('pop', 700, 500));
  const un = tx6(c, lab6(k, 'unit', 'MIN'), cx - R * 0.5, (n?.y ?? cy) + (n?.h ?? 0), R, 2.6, ak(s, t.surface), s.y.l, { name: 'Watch unit', align: 'center', lines: 1 });
  an(un, E('fade', 900, 400));
  an(tx6(c, k.kicker, M, M, W * 0.45, 2.5, ak(s), s.y.l, { name: 'Kicker', lines: 1 }), E('fade', 100, 400));
  const ti = big(c, k.head, M, M + 6 * u, W * 0.47, H - M - 8 * u, { size: 19, color: t.ink, mark: acc3(s), face: s.y.h, anchor: 'middle' });
  stag(ti.objs, 'rise', 200, 130, 600);
  an(tx6(c, k.sub, M, H - M - 4 * u, W * 0.47, 2.6, t.muted, s.y.b, { name: 'Subheading', lines: 1 }), E('fade', 1000, 400));
  end(c, k, 6000);
}
