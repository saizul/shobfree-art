/**
 * W6-J Facebook covers (1640 x 624 page cover, 1920 x 1005 event cover): panorama photo with side scrim, tilted print
 * strip, typographic wordmark with echo rows, event split with date tile, product shelf with hang tags, monogram
 * pattern with plaque, layered vector landscape, gradient mesh with service pills. Key text avoids the bottom-left
 * corner (profile picture on desktop) and the outer side strips (mobile crop). Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, sj, gj, tt, rich, bt, end, grain, hair, badge, btn, pic, mesh, push, on,
  parts, lbl, deep, dots, hillD, spark, lockup, archM,
} from './w6j-kit.ts';

/** Size by cover kind: page cover (very wide) vs event cover. */
const bc = (g: ReturnType<typeof gj>, cover: number, event: number) => (g.cover ? cover : event);

/** Panorama: full-bleed photo, dark side scrim, text column on the right, small info line. */
export function c6Pano(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg('#111111');
  an(pic(c, k, 0, 0, 0, W, H, { name: 'Cover photo' }), E('fade', 0, 900));
  const shade = mix(t.dark ? t.bg : '#0d0f14', '#000000', 0.2);
  an(c.rect(W * 0.38, 0, W * 0.62, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha(shade, 0) }, { o: 0.35, c: withAlpha(shade, 0.78) }, { o: 1, c: withAlpha(shade, 0.92) }] }, 'Side shade'), E('fade', 0, 700));
  const x = W * 0.52, w = W * 0.4;
  const kk = tt(c, k.kicker, { x, y: 0, w, size: bc(g, 3.4, 2.6), face: s.y.l, color: on(shade, mix(t.accent, '#ffffff', 0.3)), name: 'Kicker', lines: 1 });
  const hd = rich(c, k.head, { x, y: 0, w, size: bc(g, 20, 12), face: s.y.h, color: '#ffffff', name: 'Headline', lines: 2, maxH: H * 0.5 }, { color: on(shade, mix(t.accent, '#ffffff', 0.35), 3), face: s.y.i });
  const sb = tt(c, k.sub, { x, y: 0, w, size: bc(g, 4.6, 3.2), face: s.y.b, color: '#e8e8e8', name: 'Subheading', lines: 2 });
  const info = tt(c, [k.web, k.phone].filter(Boolean).join('   ·   '), { x, y: 0, w, size: bc(g, 3.2, 2.6), face: s.y.l, color: '#ffffff', name: 'Contact', lines: 1 });
  const stack = [kk, hd, sb, info].filter(Boolean) as Obj[];
  const gaps = [2, 2.4, 3.4];
  const tot = stack.reduce((a, o, i) => a + o.h + (i ? gaps[i - 1]! * u : 0), 0);
  let y = (H - tot) / 2;
  stack.forEach((o, i) => { o.y = Math.round(y * 100) / 100; y += o.h + (gaps[i] ?? 0) * u; });
  an(kk, E('fade', 300, 500)); an(hd, E('rise', 500, 800)); an(sb, E('fade', 900, 500)); an(info, E('fade', 1100, 500));
  if (info) an(c.rect(x, info.y - 1.6 * u, 8 * u, Math.max(2, 0.3 * u), mix(t.accent, '#ffffff', 0.2), 'Accent rule'), E('wipe', 1000, 400));
  end(c, k, 7000);
}

/** Print strip: colour field, three tilted photo prints on the right, brand block upper left. */
export function c6Strip(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(grain(c, t.ink, 1400, 0.05), E('fade', 0, 400));
  an(c.rect(W * 0.46, 0, W * 0.54, H, t.bg2, 'Right field'), E('fade', 0, 500));
  const pw = bc(g, W * 0.14, W * 0.15), ph = pw * 1.18, rots = [-5, 3, -2];
  const cx0 = W * 0.52;
  for (let i = 0; i < 3; i++) {
    const x = cx0 + i * (pw * 1.02), y = (H - ph - pw * 0.18) / 2 + (i % 2 ? -2 : 2) * u;
    const fr = c.rect(x, y, pw, ph, '#fdfcf8', `Print ${i + 1}`, { rot: rots[i]!, shadow: { c: withAlpha('#000000', 0.2), x: 0.4 * u, y: 1 * u, blur: 2.4 * u } });
    const P = pw * 0.06;
    const im = pic(c, k, i, x + P, y + P, pw - 2 * P, pw - 2 * P, { name: `Print photo ${i + 1}` });
    (im as { rot: number }).rot = rots[i]!;
    const lab = parts(lbl(k, 'captions', ''))[i];
    const ct = tt(c, lab || undefined, { x: x + P, y: y + pw - P + 1.4 * u, w: pw - 2 * P, size: bc(g, 3.6, 2.8), face: s.y.s, color: '#2b2b33', name: `Print caption ${i + 1}`, align: 'center', lines: 1, extra: { rot: rots[i]! } });
    if (ct) { ct.y = Math.round((y + pw + (ph - pw - ct.h) / 2 - P * 0.3) * 100) / 100; c.overlapOk.add(ct.id); }
    an([fr, im, ...(ct ? [ct] : [])], E('drop', 300 + i * 200, 700));
  }
  const x = W * 0.1, w = W * 0.33;
  an(lockup(c, k.brand, x, g.M, t.ink, s, { size: bc(g, 3.4, 2.6) }), E('fade', 0, 400));
  const hd = rich(c, k.head, { x, y: g.M + bc(g, 12, 9) * u, w, size: bc(g, 16, 9.4), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: H * 0.48 }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(hd, E('rise', 300, 700));
  const sb = tt(c, k.sub, { x, y: bt(hd, H * 0.5) + 2 * u, w, size: bc(g, 4.4, 3), face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 });
  an(sb, E('fade', 600, 500));
  btn(c, s, k.cta, x, bt(sb, H * 0.6) + 4 * u, { bg: deep(t.accent), delay: 900, size: bc(g, 3.2, 2.5) });
  end(c, k, 7000);
}

/** Wordmark: brand name huge in the centre over hollow echo rows, tagline and service pills. */
export function c6Word(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const word = k.brand ?? k.head ?? '';
  for (let i = 0; i < 3; i++) {
    const e = tt(c, `${word}  ${word}  ${word}`, { x: -W * 0.1 + (i % 2 ? -W * 0.08 : 0), y: i * H * 0.36 - H * 0.06, w: W * 1.4, size: bc(g, 26, 18), face: s.y.h, color: t.accent, name: `Echo row ${i + 1}`, lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.ink, 0.12), w: Math.max(2, 0.18 * u) } } });
    if (e) { c.overlapOk.add(e.id); e.x = Math.round((-W * 0.15 - (i % 2) * W * 0.1) * 100) / 100; e.w = Math.round(W * 1.4 * 100) / 100; an(e, E('fade', i * 150, 900)); }
  }
  for (const o of c.page.objects) if (o.name?.startsWith('Echo row') && o.type === 'text') o.rot = 0.001;
  const hd = tt(c, word, { x: W * 0.12, y: 0, w: W * 0.76, size: bc(g, 24, 15), face: s.y.h, color: t.ink, name: 'Wordmark', align: 'center', lines: 1, extra: { bgBox: { c: t.bg, pad: 2 * u, radius: 0 } } });
  const sb = tt(c, k.sub, { x: W * 0.2, y: 0, w: W * 0.6, size: bc(g, 3.4, 3), face: s.y.b, color: t.ink, name: 'Tagline', align: 'center', lines: 2, extra: { bgBox: { c: t.bg, pad: 1 * u, radius: 0 } } });
  const tot = (hd?.h ?? 0) + 3 * u + (sb?.h ?? 0) + 9 * u;
  let y = (H - tot) / 2;
  if (hd) { hd.y = Math.round(y * 100) / 100; y += hd.h + 3 * u; c.overlapOk.add(hd.id); }
  if (sb) { sb.y = Math.round(y * 100) / 100; y += sb.h + 3 * u; c.overlapOk.add(sb.id); }
  an(hd, E('words-rise', 400, 900)); an(sb, E('fade', 900, 500));
  const pills = (k.items ?? []).slice(0, 4).map((p) => badge(c, s, p, 0, y, { bg: deep(t.accent), size: 2.4 }));
  const tw = pills.reduce((a, p) => a + (p[0]?.w ?? 0), 0) + 1.4 * u * Math.max(0, pills.length - 1);
  let x = W / 2 - tw / 2;
  pills.forEach((p, i) => { for (const o of p) o.x = Math.round((o.x + x) * 100) / 100; x += (p[0]?.w ?? 0) + 1.4 * u; an(p, E('pop', 1100 + i * 120, 400)); });
  end(c, k, 7000);
}

/** Event split: photo panel left, date tile + title + details + button on the right. */
export function c6Event(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const pw = W * 0.44;
  an(pic(c, k, 0, 0, 0, pw, H, { name: 'Event photo' }), E('fade', 0, 900));
  an(c.path(pw - 4 * u, 0, 8 * u, H, `M${4 * u} 0H${8 * u}V${H}H0Z`, t.bg, 'Diagonal edge'), E('fade', 0, 400));
  const x = pw + 7 * u, w = W * 0.9 - x;
  const [day, mon] = parts(k.date);
  const tile = deep(t.accent), ti = on(tile, '#ffffff');
  const TS = bc(g, 22, 17) * u;
  const d1 = tt(c, mon, { x, y: 0, w: TS, size: 2.6, face: s.y.l, color: ti, name: 'Month', align: 'center', lines: 1 });
  const d2 = tt(c, day, { x, y: 0, w: TS, size: bc(g, 10, 8), face: s.y.h, color: ti, name: 'Day', align: 'center', lines: 1 });
  const kk = tt(c, k.kicker, { x: x + TS + 4 * u, y: 0, w: w - TS - 4 * u, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  const hd = rich(c, k.head, { x: x + TS + 4 * u, y: 0, w: w - TS - 4 * u, size: bc(g, 14, 12), face: s.y.h, color: t.ink, name: 'Event title', lines: 2, maxH: H * 0.36 }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  const info = tt(c, [k.time, k.place].filter(Boolean).join('   ·   '), { x: x + TS + 4 * u, y: 0, w: w - TS - 4 * u, size: bc(g, 4, 3), face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'When and where', lines: 2 });
  const blockH = Math.max(TS, (kk?.h ?? 0) + 1.6 * u + (hd?.h ?? 0) + 2 * u + (info?.h ?? 0) + 10 * u);
  const y0 = (H - blockH) / 2;
  const tr = c.rect(x, y0, TS, TS, tile, 'Date tile', { radius: 1.4 * u });
  if (d1 && d2) { const th = d1.h + d2.h; d1.y = Math.round((y0 + (TS - th) / 2) * 100) / 100; d2.y = Math.round((d1.y + d1.h) * 100) / 100; }
  c.front(d1!); c.front(d2!);
  an([tr, d1, d2].filter(Boolean) as Obj[], E('pop', 300, 600));
  let y = y0;
  for (const [o, gp] of [[kk, 1.6], [hd, 2], [info, 3]] as const) if (o) { o.y = Math.round(y * 100) / 100; y += o.h + gp * u; }
  an(kk, E('fade', 500, 400)); an(hd, E('rise', 600, 700)); an(info, E('fade', 900, 500));
  btn(c, s, k.cta, x + TS + 4 * u, y, { bg: t.ink, delay: 1100, size: 2.5 });
  end(c, k, 7000);
}

/** Product shelf: circular product photos standing on a drawn shelf with string hang tags, title upper left. */
export function c6Shelf(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 3 * u, 0.22 * u), withAlpha(t.ink, 0.08), 'Dot texture'), E('fade', 0, 400));
  const sy = H * 0.74, sx = W * 0.44, sw = W * 0.5;
  an(c.rect(sx, sy, sw, 2.2 * u, mix(t.accent2, '#000000', 0.25), 'Shelf', { radius: 0.6 * u, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1 * u, blur: 2 * u } }), E('wipe', 200, 700));
  const its = (k.items ?? []).slice(0, 3), n = Math.max(1, its.length), D = Math.min(sw / n - 6 * u, H * 0.56);
  its.forEach((it, i) => {
    const [name, price] = parts(it);
    const cx = sx + (sw / n) * (i + 0.5), y = sy - D;
    const ph0 = pic(c, k, i, cx - D / 2, y, D, D, { frame: 'circle', name: `Product ${i + 1}` });
    const tagW = bc(g, 24, 15) * u, tagH = bc(g, 17, 11) * u, tx = cx + D * 0.18, ty = y + D * 0.05 - tagH * 0.2;
    const str = c.rect(cx + D * 0.08, y + D * 0.08, Math.max(1.5, 0.2 * u), tagH * 0.5, withAlpha(t.ink, 0.5), `Tag string ${i + 1}`, { rot: -35 });
    const tg = c.rect(tx, ty, tagW, tagH, t.surface, `Tag ${i + 1}`, { radius: 1 * u, stroke: { c: t.line, w: Math.max(1.5, 0.12 * u) }, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 1.2 * u } });
    const nm = tt(c, name, { x: tx + 1 * u, y: ty + 1.2 * u, w: tagW - 2 * u, size: bc(g, 2.8, 2.3), face: s.y.l, color: on(t.surface, t.muted), name: `Tag ${i + 1} name`, align: 'center', lines: 1 });
    const pr = tt(c, price, { x: tx + 1 * u, y: bt(nm, ty + 4 * u) + 0.2 * u, w: tagW - 2 * u, size: bc(g, 6, 4), face: s.y.h, color: on(t.surface, t.ink), name: `Tag ${i + 1} price`, align: 'center', lines: 1 });
    an(ph0, E('rise', 400 + i * 180, 700));
    an([str, tg, nm, pr].filter(Boolean) as Obj[], E('swing-in', 900 + i * 180, 600));
  });
  const x = W * 0.08, w = W * 0.32;
  an(lockup(c, k.brand, x, g.M, t.ink, s, { size: bc(g, 3.4, 2.6) }), E('fade', 0, 400));
  const kk = tt(c, k.kicker, { x, y: g.M + bc(g, 14, 9) * u, w, size: bc(g, 3.2, 2.6), face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  an(kk, E('fade', 200, 400));
  const hd = rich(c, k.head, { x, y: bt(kk, g.M + 12 * u) + 1.6 * u, w, size: bc(g, 15, 9.4), face: s.y.h, color: t.ink, name: 'Headline', lines: 2, maxH: H * 0.4 }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(hd, E('rise', 400, 700));
  an(tt(c, k.web, { x, y: bt(hd, H * 0.5) + 3 * u, w, size: bc(g, 3.4, 2.6), face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Website', lines: 1 }), E('fade', 700, 400));
  end(c, k, 7000);
}

/** Monogram pattern: tinted grid of initials, central plaque card with name, script line and divider. */
export function c6Monogram(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  const ini = (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase();
  const step = bc(g, 19, 14) * u;
  const pat: Obj[] = [];
  for (let r = 0, y = -step * 0.2; y < H; y += step, r++) for (let x = (r % 2 ? step / 2 : 0) - step * 0.3; x < W; x += step) {
    const o = tt(c, ini, { x, y, w: step * 0.8, size: bc(g, 9, 6.4), face: s.y.h, color: t.accent, name: 'Pattern initial', align: 'center', lines: 1, extra: { opacity: 0.2 } });
    if (o) { c.overlapOk.add(o.id); o.x = Math.round(x * 100) / 100; o.y = Math.round(y * 100) / 100; o.rot = 0.001; pat.push(o); }
  }
  for (const o of pat) if (o.x < 0 || o.x + o.w > W || o.y < 0 || o.y + o.h > H) c.drop(o);
  an(pat.filter((o) => c.page.objects.includes(o)), E('fade', 0, 900));
  const pw = bc(g, W * 0.44, W * 0.46), ph = H * 0.76, px = W / 2 - pw / 2, py = (H - ph) / 2;
  an(c.rect(px, py, pw, ph, t.surface, 'Plaque', { radius: 1 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 300, 700));
  an(c.rect(px + 1.6 * u, py + 1.6 * u, pw - 3.2 * u, ph - 3.2 * u, NONE, 'Plaque border', { stroke: { c: withAlpha(t.accent, 0.6), w: Math.max(1.5, 0.15 * u) } }), E('fade', 400, 600));
  const ix = px + 5 * u, iw = pw - 10 * u;
  const kk = tt(c, k.kicker, { x: ix, y: 0, w: iw, size: bc(g, 3.2, 2.5), face: s.y.l, color: push(t.accent, t.surface, 4.5), name: 'Kicker', align: 'center', lines: 1 });
  const nm = tt(c, k.brand, { x: ix, y: 0, w: iw, size: bc(g, 15, 9.6), face: s.y.h, color: on(t.surface, t.ink), name: 'Brand name', align: 'center', lines: 2, maxH: ph * 0.4 });
  const sc = tt(c, k.sub, { x: ix, y: 0, w: iw, size: bc(g, 8, 5.6), face: s.y.s, color: push(t.accent, t.surface, 3), name: 'Script line', align: 'center', lines: 1 });
  const inf = tt(c, [k.place, k.web].filter(Boolean).join('  ·  '), { x: ix, y: 0, w: iw, size: bc(g, 3, 2.5), face: s.y.l, color: on(t.surface, t.muted), name: 'Details', align: 'center', lines: 1 });
  const st = [kk, nm, sc, inf].filter(Boolean) as Obj[];
  const gp = [1.6, 1, 3];
  const tot = st.reduce((a, o, i) => a + o.h + (i ? gp[i - 1]! * u : 0), 0);
  let y = py + (ph - tot) / 2;
  st.forEach((o, i) => { o.y = Math.round(y * 100) / 100; y += o.h + (gp[i] ?? 0) * u; });
  if (inf) an(c.rect(W / 2 - 4 * u, inf.y - 1.8 * u, 8 * u, Math.max(1.5, 0.2 * u), t.accent, 'Divider'), E('wipe', 1000, 400));
  an(kk, E('fade', 500, 400)); an(nm, E('rise', 600, 700)); an(sc, E('fade', 900, 600)); an(inf, E('fade', 1100, 400));
  end(c, k, 7000);
}

/** Landscape: layered vector hills, sun, birds, name and tagline set in the sky. */
export function c6Land(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  const sky0 = mix(t.accent2, '#ffffff', 0.45), sky1 = mix(t.accent2, '#ffffff', 0.15);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: sky0 }, { o: 1, c: sky1 }] });
  const sunR = H * 0.2;
  an(c.circle(W * 0.72, H * 0.42, sunR, mix(t.accent, '#ffffff', 0.25), 'Sun'), E('rise', 200, 1200), loop('breathe', 4000));
  const layers = [[0.5, 0.09, 1.3, 0.2, 0.15], [0.62, 0.07, 0.9, 1.7, 0.35], [0.74, 0.06, 1.6, 3.1, 0.55], [0.86, 0.05, 1.1, 4.4, 0.75]];
  const base = mix(t.accent, '#1b2a20', 0.35);
  layers.forEach(([y0, amp, kk, ph, d], i) => an(c.path(0, H * y0!, W, H * (1 - y0!), hillD(W, H * (1 - y0!), H * amp!, kk!, ph!), mix(base, sky0, 0.75 - d!), `Hills ${i + 1}`), E('rise', 300 + i * 150, 900)));
  let bd = '';
  for (let i = 0; i < 5; i++) { const bx = W * (0.56 + i * 0.03), by = H * (0.18 + (i % 2) * 0.05), b = 1.6 * u; bd += `M${bx - b} ${by}Q${bx - b / 2} ${by - b * 0.6} ${bx} ${by}Q${bx + b / 2} ${by - b * 0.6} ${bx + b} ${by}Q${bx + b / 2} ${by - b * 0.3} ${bx} ${by + b * 0.25}Q${bx - b / 2} ${by - b * 0.3} ${bx - b} ${by}Z`; }
  an(c.path(0, 0, W, H, bd, withAlpha('#1d2420', 0.6), 'Birds'), E('fade', 900, 600), loop('float', 3000));
  const x = W * 0.12, w = W * 0.42;
  const ink = on(sky0, t.dark ? '#16211b' : t.ink);
  const kk = tt(c, k.kicker, { x, y: H * 0.12, w, size: bc(g, 3.4, 2.6), face: s.y.l, color: on(sky0, push(t.accent, sky0, 4.5)), name: 'Kicker', lines: 1 });
  an(kk, E('fade', 400, 500));
  const hd = rich(c, k.head, { x, y: bt(kk, H * 0.12) + 1.6 * u, w, size: bc(g, 18, 14), face: s.y.h, color: ink, name: 'Headline', lines: 2, maxH: H * 0.34 }, { color: ink, face: s.y.i });
  an(hd, E('rise', 600, 800));
  const sb = tt(c, k.sub, { x, y: bt(hd, H * 0.4) + 1.6 * u, w, size: bc(g, 4.4, 3.6), face: { ...s.y.b, weight: 500 }, color: ink, name: 'Subheading', lines: 2 });
  an(sb, E('fade', 900, 500));
  end(c, k, 7500);
}

/** Gradient mesh: glowing blobs, bold headline, glass pills listing services, handle. */
export function c6Mesh(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5)], [[0.2, 0.1, 0.5], [0.85, 0.2, 0.45], [0.65, 1.0, 0.5], [0.05, 0.95, 0.3]]).map((m) => { m.opacity = t.dark ? 0.7 : 0.55; return m; }), E('fade', 0, 1000));
  an(c.path(W * 0.86, H * 0.12, 6 * u, 6 * u, spark(6 * u), withAlpha(t.dark ? '#ffffff' : t.ink, 0.8), 'Sparkle'), E('pop', 800, 400), loop('spin', 8000));
  const glass = t.dark ? '#111111' : '#ffffff', ink = t.dark ? '#ffffff' : '#111111';
  const x = W * 0.12, w = W * 0.62;
  const card = c.rect(x - 3 * u, H * 0.16, w + 6 * u, H * 0.68, withAlpha(glass, t.dark ? 0.55 : 0.6), 'Glass panel', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.5), w: Math.max(1.5, 0.15 * u) } });
  an(card, E('blur-in', 200, 800));
  const kk = tt(c, k.kicker, { x, y: H * 0.16 + 4 * u, w, size: bc(g, 3.4, 2.6), face: s.y.l, color: push(t.accent, glass, 4.5), name: 'Kicker', lines: 1 });
  const hd = rich(c, k.head, { x, y: bt(kk, H * 0.2) + 1.6 * u, w, size: bc(g, 18, 14), face: s.y.h, color: ink, name: 'Headline', lines: 2, maxH: H * 0.36 }, { color: push(t.accent, glass, 3), face: s.y.i });
  an(kk, E('fade', 400, 400)); an(hd, E('rise', 500, 800));
  let px = x;
  const py = bt(hd, H * 0.5) + 3 * u;
  (k.items ?? []).slice(0, 4).forEach((p, i) => {
    const b = badge(c, s, p, px, py, { bg: ink, outline: true, size: bc(g, 3.2, 2.5), color: ink });
    if (b[0] && b[0].x + b[0].w > x + w) { for (const o of b) c.drop(o); return; }
    an(b, E('pop', 900 + i * 120, 400));
    px += (b[0]?.w ?? 0) + 1.4 * u;
  });
  card.h = Math.round((Math.max(py + 9 * u, bt(hd, H * 0.5) + 4 * u) - card.y + 4 * u) * 100) / 100;
  card.y = Math.round(((H - card.h) / 2) * 100) / 100;
  { const dy = card.y - H * 0.16; for (const o of c.page.objects) if (o !== card && (o.name === 'Kicker' || o.name === 'Headline' || o.name?.includes('Badge'))) o.y = Math.round((o.y + dy) * 100) / 100; }
  an(tt(c, k.handle, { x: W * 0.62, y: H - g.M - 2.6 * u, w: W * 0.3, size: bc(g, 3, 2.5), face: s.y.l, color: on(t.bg, ink), name: 'Handle', align: 'right', lines: 1, extra: { bgBox: { c: withAlpha(glass, 0.85), pad: 0.8 * u, radius: 0.8 * u } } }), E('fade', 1300, 400));
  end(c, k, 7000);
}
void hair; void archM;
