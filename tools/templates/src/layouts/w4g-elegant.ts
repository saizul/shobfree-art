/**
 * W4-G elegant & luxury layouts (serif type, fine rules, arches, gold accents, generous margins).
 * Adapt to square, 4:5, story/pin and 16:9. Original compositions written for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fr, tb, tx, vmid, pair, bottom, pp, disc, rectP, ringD, arcBand, fan, veins, read, onColor, mix, withAlpha, hface, soft, stack, ellPts, hole, star, type Box } from './w4g-kit.ts';
import { photo, ARCH, OVAL, branch, divider } from './w4d-kit.ts';

const gold = (c: Ctx) => (c.pal.dark ? mix(c.pal.accent, '#ffffff', 0.05) : c.pal.accent);

/** Two arch-framed photos side by side over a serif caption. */
export function g4TwinArch(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const g = 3 * u;
  const area: Box = F.wide ? { x: W * 0.5, y: M, w: W * 0.5 - M, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.48 : F.port ? 0.5 : 0.48) };
  const aw = (area.w - g) / 2;
  const ah = Math.min(area.h, aw * 1.7);
  const ay = area.y + (area.h - ah) / 2;
  [0, 1].forEach((i) => {
    const x = area.x + i * (aw + g), y = ay + (i ? ah * 0.08 : 0), h = ah * (i ? 0.92 : 1);
    c.path(x - 0.9 * u, y - 0.9 * u, aw + 1.8 * u, h + 1.8 * u, pp([...ellPts(aw / 2 + 0.9 * u, aw / 2 + 0.9 * u, aw / 2 + 0.9 * u, aw / 2 + 0.9 * u, 0, 40, Math.PI, Math.PI * 2), [aw + 1.8 * u, h + 1.8 * u], [0, h + 1.8 * u]]), gold(c), 'Arch rim');
    photo(c, x, y, aw, h, ARCH, i ? k.labels?.photo2 ?? k.labels?.photo : k.labels?.photo);
  });
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.44 - M, h: H - 2 * M - 6 * u } : { x: M, y: area.y + area.h + 5 * u, w: W - 2 * M, h: H - area.y - area.h - 5 * u - M - 6 * u };
  tb(c, k, b, { head: 8.4 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'text', kicker: 'text',
    extra: [(kk: number) => divider(c, F.wide ? M + 12 * u : W / 2, 0, 24 * u * kk, gold(c))] });
  bottom(c, k);
}

/** Monogram ring with an initial, fine double rules and centred serif text. */
export function g4Monogram(c: Ctx, k: Copy) {
  const F = fr(c, 9), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.rect(2.6 * u, 2.6 * u, W - 5.2 * u, H - 5.2 * u, { t: 'none' }, 'Frame', { stroke: { c: gold(c), w: 0.2 * u } });
  c.rect(3.6 * u, 3.6 * u, W - 7.2 * u, H - 7.2 * u, { t: 'none' }, 'Frame inner', { stroke: { c: gold(c), w: 0.08 * u } });
  const R = F.wide ? H * 0.26 : F.tall ? W * 0.28 : W * 0.15;
  const cx = F.wide ? W * 0.28 : W / 2, cy = F.wide ? H / 2 : F.tall ? H * 0.3 : M + R + 2 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, ringD(R, R, R, 0.25 * u, 72) + ringD(R, R, R * 0.9, 0.1 * u, 72), gold(c), 'Monogram ring');
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) c.path(cx + Math.cos(a) * R - 0.8 * u, cy + Math.sin(a) * R - 0.8 * u, 1.6 * u, 1.6 * u, pp([[0.8 * u, 0], [1.6 * u, 0.8 * u], [0.8 * u, 1.6 * u], [0, 0.8 * u]]), gold(c), 'Ring diamond');
  const init = k.labels?.mono ?? (k.brand ?? k.head ?? 'A').trim()[0]!.toUpperCase();
  vmid(tx(c, init, cx - R * 0.8, 0, R * 1.6, R * 1.05, pal.ink, { face: hface(c, k, k.labels?.mf ?? 'cormorant-garamond', 500), name: 'Monogram', align: 'center', lineH: 1 }), cy);
  const b: Box = F.wide ? { x: W * 0.5, y: M, w: W * 0.5 - M, h: H - 2 * M - 4 * u } : { x: M, y: cy + R + 5 * u, w: W - 2 * M, h: H - cy - R - 5 * u - M - 4 * u };
  tb(c, k, b, { head: 8.4 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'text', kicker: 'text', ls: 0.02 });
  if (k.handle) tx(c, k.handle, M, H - M + 1 * u, W - 2 * M, 2.3 * u * F.ts, pal.muted, { role: 'label', name: 'Handle', align: 'center' });
}

/** Art-deco fan rays and stepped frame on a dark ground. */
export function g4Deco(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const G = gold(c);
  const cx = W / 2, cy = F.wide ? H * 1.02 : H * (F.tall ? 0.98 : 1.0), R = F.wide ? H * 0.9 : Math.min(W, H) * 0.62;
  c.path(0, 0, W, H, fan(cx, cy, R, 18, Math.PI, Math.PI * 2, 0.5), withAlpha(G, 0.16), 'Fan rays');
  c.path(cx - R * 0.4, cy - R * 0.4, R * 0.8, R * 0.8, arcBand(R * 0.4, R * 0.4, R * 0.4, 0.35 * u, Math.PI, Math.PI * 2) + arcBand(R * 0.4, R * 0.4, R * 0.32, 0.2 * u, Math.PI, Math.PI * 2), G, 'Fan arcs');
  // stepped corner frame
  const s = 3 * u, t = 0.22 * u;
  const step = (x: number, y: number, sx: number, sy: number) => pp([[x, y], [x + sx * 10 * s / 3, y], [x + sx * 10 * s / 3, y + sy * t], [x + sx * t, y + sy * t], [x + sx * t, y + sy * 10 * s / 3], [x, y + sy * 10 * s / 3]]);
  const fx = 3 * u, fy = 3 * u;
  c.path(0, 0, W, H, step(fx, fy, 1, 1) + step(W - fx, fy, -1, 1) + step(fx, H - fy, 1, -1) + step(W - fx, H - fy, -1, -1), G, 'Deco corners');
  c.path(0, 0, W, H, step(fx + 1.4 * u, fy + 1.4 * u, 1, 1) + step(W - fx - 1.4 * u, fy + 1.4 * u, -1, 1) + step(fx + 1.4 * u, H - fy - 1.4 * u, 1, -1) + step(W - fx - 1.4 * u, H - fy - 1.4 * u, -1, -1), withAlpha(G, 0.6), 'Deco corners inner');
  const b: Box = { x: F.wide ? W * 0.18 : M + 2 * u, y: M + 3 * u, w: F.wide ? W * 0.64 : W - 2 * M - 4 * u, h: (F.wide ? H * 0.62 : H * (F.tall ? 0.5 : 0.56)) - M };
  tb(c, k, b, { head: 9 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k, 'cinzel', 700), align: 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'none', kicker: 'text', ls: 0.04, kickerCol: read(G, [pal.bg], 4.5),
    extra: [(kk: number) => divider(c, W / 2, 0, 26 * u * kk, G), { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u * F.ts, role: 'label', color: pal.ink, lines: 2, name: 'Date', gap: 2.4 }, { s: k.place, size: 2.7 * u * F.ts, color: pal.muted, lines: 2, name: 'Venue', gap: 0.8 }] });
  if (k.cta) {
    const t = tx(c, k.cta, 0, 0, W * 0.6, 2.8 * u * F.ts, onColor(G), { role: 'label', name: 'Call to action', align: 'center' });
    c.hug(t, 1);
    const pw = t.w + 6 * u, ph = t.h + 2.4 * u, py = F.wide ? H * 0.78 : H * (F.tall ? 0.7 : 0.74);
    c.rect(W / 2 - pw / 2, py, pw, ph, G, 'Call to action shape');
    t.x = W / 2 - t.w / 2; t.y = py + 1.2 * u; c.front(t);
  }
  if (k.brand || k.handle) bottom(c, k, { y: H - M - 1.5 * u, x0: M + 4 * u, x1: W - M - 4 * u, col: pal.ink });
}

/** Faux-marble ground with a gold-framed card. */
export function g4Marble(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.dark ? pal.bg : '#f6f4f1');
  c.rect(0, 0, W, H, { t: 'linear', angle: 135, stops: [{ o: 0, c: pal.dark ? pal.bg2 : '#fbfaf8' }, { o: 1, c: pal.dark ? pal.bg : '#ebe7e1' }] }, 'Marble base');
  c.path(0, 0, W, H, veins(W, H, c.r, 7, 0.35 * u), withAlpha(pal.dark ? '#ffffff' : '#8f8a82', 0.22), 'Marble veins');
  c.path(0, 0, W, H, veins(W, H, c.r, 5, 0.15 * u), withAlpha(pal.dark ? '#ffffff' : '#8f8a82', 0.3), 'Marble veins fine');
  const cw = F.wide ? W * 0.56 : W - 2 * M, ch = F.wide ? H - 2 * M : F.tall ? H * 0.6 : H - 2 * M - 4 * u;
  const cx = (W - cw) / 2, cy = (H - ch) / 2;
  c.rect(cx, cy, cw, ch, pal.surface, 'Card', { shadow: soft(c, 0.14) });
  c.rect(cx + 1.8 * u, cy + 1.8 * u, cw - 3.6 * u, ch - 3.6 * u, { t: 'none' }, 'Card frame', { stroke: { c: gold(c), w: 0.22 * u } });
  const p = 6 * u;
  tb(c, k, { x: cx + p, y: cy + p, w: cw - 2 * p, h: ch - 2 * p - (k.brand ? 4 * u : 0) }, { head: 8.6 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 4, cta: 'text', kicker: 'text', bgs: [pal.surface], ink: pal.ink, muted: pal.muted,
    extra: [(kk: number) => divider(c, W / 2, 0, 20 * u * kk, gold(c)), { s: k.price, size: 4.6 * u * F.ts, role: 'head', color: read(gold(c), [pal.surface], 3), lines: 1, name: 'Price', gap: 2 }] });
  if (k.brand) tx(c, k.brand, cx + p, cy + ch - p - 1 * u, cw - 2 * p, 2.3 * u * F.ts, pal.muted, { role: 'label', name: 'Brand', align: 'center' });
}

/** Programme: centred list of time | item with hairline dividers and a tiny ornament. */
export function g4Program(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'linear', angle: 180, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] }, 'Background');
  const items = (k.items ?? []).slice(0, F.tall ? 7 : F.wide ? 5 : 6).map(pair);
  const hb: Box = F.wide ? { x: M, y: M, w: W * 0.38, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.22 : 0.26) };
  const r = tb(c, k, hb, { head: 7 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: F.wide ? 'middle' : 'top', headLines: 2, subLines: 2, cta: 'none', kicker: 'text' });
  const lx = F.wide ? W * 0.46 : M + 4 * u, lw = F.wide ? W - lx - M : W - 2 * M - 8 * u;
  const y0 = F.wide ? M : r.bottom + 5 * u, y1 = H - M - 7 * u, rh = (y1 - y0) / items.length;
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh, cy = y + rh / 2;
    if (i) {
      c.line(lx + lw * 0.3, y, lw * 0.4, mix(gold(c), pal.bg, 0.4), 0.1 * u, 'Divider');
      c.path(lx + lw / 2 - 0.7 * u, y - 0.7 * u, 1.4 * u, 1.4 * u, pp([[0.7 * u, 0], [1.4 * u, 0.7 * u], [0.7 * u, 1.4 * u], [0, 0.7 * u]]), gold(c), 'Ornament');
    }
    stack(c, lx, lw, y + 1.2 * u, y + rh - 1.2 * u, [
      { s: a, size: 2.4 * u * F.ts, role: 'label', color: read(gold(c), [pal.bg, pal.bg2], 4.5), lines: 1, name: 'Item time' },
      { s: b, size: Math.min(4.8 * u * F.ts, rh * 0.36), face: hface(c, k), color: pal.ink, lines: 2, name: 'Item title', gap: 0.5 },
    ], { align: 'center', anchor: 'middle' });
    void cy;
  });
  bottom(c, k);
}

/** Oval photo beside a fine vertical rule and stacked serif copy. */
export function g4Oval(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const vertical = F.tall || F.port;
  const ph: Box = F.wide ? { x: M, y: M, w: H * 0.6, h: H - 2 * M } : vertical ? { x: W * 0.22, y: M, w: W * 0.56, h: H * (F.tall ? 0.42 : 0.46) } : { x: M, y: M, w: W * 0.4, h: H - 2 * M - 6 * u };
  c.ellipse(ph.x - 1.2 * u, ph.y - 1.2 * u, ph.w + 2.4 * u, ph.h + 2.4 * u, { t: 'none' }, 'Oval rim', { stroke: { c: gold(c), w: 0.2 * u } });
  photo(c, ph.x, ph.y, ph.w, ph.h, OVAL, k.labels?.photo);
  const tx0 = vertical ? M : ph.x + ph.w + 6 * u;
  if (!vertical) c.rect(tx0, M + 4 * u, 0.15 * u, H - 2 * M - 14 * u, gold(c), 'Vertical rule');
  const b: Box = vertical ? { x: M, y: ph.y + ph.h + 5 * u, w: W - 2 * M, h: H - ph.y - ph.h - 5 * u - M - 6 * u } : { x: tx0 + 4 * u, y: M, w: W - tx0 - 4 * u - M, h: H - 2 * M - 6 * u };
  tb(c, k, b, { head: 8 * u * F.ts, sub: 3 * u * F.ts, face: hface(c, k), align: vertical ? 'center' : 'left', anchor: 'middle', headLines: 3, subLines: 4, cta: 'text', kicker: 'text',
    extra: [{ s: k.price, size: 4 * u * F.ts, role: 'head', color: read(gold(c), [pal.bg], 3), lines: 1, name: 'Price', gap: 1.8 }] });
  bottom(c, k, vertical ? {} : { x0: tx0 + 4 * u, noRight: true });
}

/** Corner sash ribbon over a product photo on a soft disc. */
export function g4Sash(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const R = F.wide ? H * 0.38 : F.tall ? W * 0.38 : F.port ? W * 0.26 : W * 0.21;
  const cx = F.wide ? W * 0.7 : W / 2, cy = F.wide ? H / 2 : F.tall ? H * 0.32 : M + R + 2 * u;
  c.circle(cx, cy, R * 1.12, pal.bg2, 'Backdrop disc');
  c.path(cx - R * 1.24, cy - R * 1.24, R * 2.48, R * 2.48, ringD(R * 1.24, R * 1.24, R * 1.24, 0.12 * u, 80), gold(c), 'Backdrop ring');
  photo(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k.labels?.photo);
  // sash across the top-right corner
  const L = (F.wide ? 30 : 34) * u, sw = 7 * u;
  const sash = pp([[W - L, 0], [W - L + sw * 1.41, 0], [W, L - sw * 1.41], [W, L]]);
  c.path(0, 0, W, H, sash, gold(c), 'Sash');
  const st = tx(c, (k.labels?.sash ?? 'Limited edition').toUpperCase(), 0, 0, L * 1.1, 2.5 * u, onColor(gold(c)), { role: 'label', name: 'Sash text', align: 'center' });
  st.rot = 45;
  const mx = W - L / 2 + sw * 0.35, my = L / 2 - sw * 0.35;
  st.x = mx - st.w / 2; st.y = my - st.h / 2;
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.46, h: H - 2 * M - 6 * u } : { x: M, y: cy + R * 1.3 + 3 * u, w: W - 2 * M, h: H - cy - R * 1.3 - 3 * u - M - 6 * u };
  tb(c, k, b, { head: 8 * u * F.ts, sub: 3 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'text', kicker: 'text',
    extra: [{ s: k.price, size: 4.2 * u * F.ts, role: 'head', color: read(gold(c), [pal.bg], 3), lines: 1, name: 'Price', gap: 1.6 }] });
  bottom(c, k);
}

/** Laurel branches around a big figure (award / milestone / anniversary). */
export function g4Laurel(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'radial', cx: 0.5, cy: 0.38, r: 0.75, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] }, 'Glow');
  const S = F.wide ? H * 0.62 : F.tall ? W * 0.72 : W * 0.5;
  const cx = F.wide ? W * 0.3 : W / 2, cy = F.wide ? H / 2 : F.tall ? H * 0.3 : M + S / 2 + 1 * u;
  const G = gold(c);
  for (const side of [-1, 1]) {
    const a: [number, number] = [S / 2 + side * S * 0.08, S * 0.95], b: [number, number] = [S / 2 + side * S * 0.46, S * 0.18];
    const br = branch(a, b, side * S * 0.16, 9, S * 0.12, S * 0.045, 0.3 * u);
    c.path(cx - S / 2, cy - S / 2, S, S, br.stem + br.leaves, G, side < 0 ? 'Laurel left' : 'Laurel right');
  }
  const stars = [-1, 0, 1].map((i) => star(S / 2 + i * 4.5 * u, 2.4 * u, i ? 1.4 * u : 1.9 * u)).join('');
  c.path(cx - S / 2, cy - S / 2 - 2 * u, S, 5 * u, stars, G, 'Stars');
  const [v, l] = pair(k.labels?.figure ?? '10|years');
  stack(c, cx - S * 0.26, S * 0.52, cy - S * 0.3, cy + S * 0.34, [
    { s: v, size: S * 0.22, face: hface(c, k), color: pal.ink, lines: 1, name: 'Figure', lineH: 1 },
    { s: l, size: Math.max(S * 0.05, c.minFont), role: 'label', color: read(G, [pal.bg, pal.bg2], 4.5), lines: 2, name: 'Figure label', gap: 0.6 },
  ], { align: 'center' });
  const b: Box = F.wide ? { x: W * 0.56, y: M, w: W * 0.44 - M, h: H - 2 * M - 6 * u } : { x: M, y: cy + S / 2 + 3 * u, w: W - 2 * M, h: H - cy - S / 2 - 3 * u - M - 6 * u };
  tb(c, k, b, { head: 8 * u * F.ts, sub: 3 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'text', kicker: 'text' });
  bottom(c, k);
}

/** Magazine cover: full-bleed photo, masthead, cover lines. */
export function g4Cover(c: Ctx, k: Copy) {
  const F = fr(c, 6), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.ink);
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (!p) c.rect(0, 0, W, H, { t: 'linear', angle: 160, stops: [{ o: 0, c: pal.deco }, { o: 1, c: pal.accent2 }] }, 'Cover backdrop');
  const ink = '#ffffff';
  c.rect(0, 0, W, H * 0.36, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0.8) }, { o: 0.6, c: withAlpha('#000000', 0.55) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Top scrim');
  c.rect(0, H * 0.3, W, H * 0.7, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#0b0b0b', 0) }, { o: 0.3, c: withAlpha('#0b0b0b', 0.78) }, { o: 1, c: withAlpha('#0b0b0b', 0.96) }] }, 'Bottom scrim');
  const mast = tx(c, k.brand ?? 'Folio', M, M * 0.7, W - 2 * M, (F.wide ? 12 : 15) * u, ink, { face: hface(c, k, k.labels?.mf ?? 'bodoni-moda', 700), name: 'Masthead', align: F.wide ? 'left' : 'center', lineH: 1, ls: F.wide ? 0.02 : 0.04 });
  const issue = tx(c, k.labels?.issue ?? 'Issue 12', M, mast.y + mast.h + 0.6 * u, W - 2 * M, 2.8 * u * F.ts, ink, { role: 'label', name: 'Issue line', align: F.wide ? 'left' : 'center' });
  void issue;
  const lines = (k.items ?? []).slice(0, 3);
  const b: Box = F.wide ? { x: M, y: H * 0.42, w: W * 0.55, h: H * 0.58 - M - 2 * u } : { x: M, y: H * (F.tall ? 0.56 : 0.5), w: W - 2 * M, h: H * (F.tall ? 0.44 : 0.5) - M - 2 * u };
  stack(c, b.x, b.w, b.y, b.y + b.h, [
    { s: k.kicker, size: 2.6 * u * F.ts, role: 'label', color: '#ffffff', lines: 1, name: 'Kicker' },
    { s: k.head, size: 8.4 * u * F.ts, face: hface(c, k), color: ink, lines: 3, name: 'Headline', gap: 1 },
    { s: k.sub, size: 3 * u * F.ts, color: '#e8e8e8', lines: 3, name: 'Subheading', gap: 1.4 },
    (kk: number) => [c.line(b.x, 0, 14 * u, ink, 0.15 * u * kk, 'Rule')],
    ...lines.map((s, i) => ({ s, size: 2.9 * u * F.ts, role: 'label' as const, color: ink, lines: 2, name: 'Cover line', gap: i ? 0.9 : 1.4 })),
  ], { align: 'left', anchor: 'bottom', gap: 1.6 });
  if (k.handle) tx(c, k.handle, M, H - M * 0.6 - 1 * u, W - 2 * M, 2.2 * u * F.ts, '#e8e8e8', { role: 'label', name: 'Handle', align: 'right' });
}

/** Spotlight beams on a dark stage with the copy in the pool of light. */
export function g4Beam(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.dark ? pal.bg : '#14121a');
  const dark = pal.dark ? pal.bg : '#14121a';
  const light = pal.dark ? pal.accent : pal.accent2;
  const beams = F.wide ? [[0.2, -0.05], [0.8, -0.05]] : [[0.12, -0.03], [0.88, -0.03]];
  const fy = F.wide ? H * 0.98 : H * (F.tall ? 0.8 : 0.86), fx = W / 2;
  for (const [bx, by] of beams) {
    const sx = W * bx!, sy = H * by!;
    c.path(0, 0, W, H, pp([[sx - 2 * u, sy], [sx + 2 * u, sy], [fx + W * 0.26, fy], [fx - W * 0.26, fy]]), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(light, 0.32) }, { o: 1, c: withAlpha(light, 0.04) }] }, 'Light beam');
  }
  c.ellipse(fx - W * 0.34, fy - 4 * u, W * 0.68, 8 * u, withAlpha(light, 0.22), 'Light pool');
  const ink = '#ffffff', muted = '#d9d6e0';
  const b: Box = F.wide ? { x: W * 0.22, y: M, w: W * 0.56, h: H * 0.82 - M } : { x: M + 2 * u, y: H * (F.tall ? 0.2 : 0.14), w: W - 2 * M - 4 * u, h: fy - H * (F.tall ? 0.2 : 0.14) - 8 * u };
  tb(c, k, b, { head: 9.4 * u * F.ts, sub: 3.4 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'pill', ctaBg: light, ctaFg: onColor(light), kicker: 'text', ink, muted, kickerCol: read(light, [dark], 4.5), bgs: [dark], accent: read(light, [dark], 4.5),
    extra: [{ s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u * F.ts, role: 'label', color: ink, lines: 1, name: 'Date', gap: 2.4 }, { s: k.place, size: 2.6 * u * F.ts, color: muted, lines: 2, name: 'Venue', gap: 0.6 }] });
  if (k.brand || k.handle) bottom(c, k, { col: muted, mark: light });
}

/** Corner-bracket frame around a centred quote. */
export function g4Bracket(c: Ctx, k: Copy) {
  const F = fr(c, 9), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const G = gold(c), t = 0.35 * u, L = 10 * u, i = 5 * u;
  const corner = (x: number, y: number, sx: number, sy: number) => pp([[x, y], [x + sx * L, y], [x + sx * L, y + sy * t], [x + sx * t, y + sy * t], [x + sx * t, y + sy * L], [x, y + sy * L]]);
  c.path(0, 0, W, H, corner(i, i, 1, 1) + corner(W - i, i, -1, 1) + corner(i, H - i, 1, -1) + corner(W - i, H - i, -1, -1), G, 'Corner brackets');
  const qm = tx(c, '“', W / 2 - 10 * u, M - 2 * u, 20 * u, 18 * u, G, { face: hface(c, k, 'playfair-display', 700), name: 'Quote mark', align: 'center', lineH: 1 });
  const b: Box = { x: F.wide ? W * 0.14 : M + 2 * u, y: qm.y + qm.h * 0.62, w: F.wide ? W * 0.72 : W - 2 * M - 4 * u, h: H - qm.y - qm.h * 0.62 - M - 6 * u };
  stack(c, b.x, b.w, b.y, b.y + b.h, [
    { s: k.quote ?? k.head, size: (F.tall ? 8 : 7.4) * u * F.ts, face: hface(c, k), color: pal.ink, lines: 7, name: 'Quote', italic: !!k.labels?.italic },
    (kk: number) => divider(c, W / 2, 0, 18 * u * kk, G),
    { s: k.author, size: 2.8 * u * F.ts, role: 'label', color: pal.ink, lines: 1, name: 'Author', gap: 2.4 },
    { s: k.role, size: 2.5 * u * F.ts, color: pal.muted, lines: 1, name: 'Author role', gap: 0.5 },
  ], { align: 'center', anchor: 'middle', gap: 2.6 });
  if (k.handle) tx(c, k.handle, M, H - M + 0.5 * u, W - 2 * M, 2.3 * u * F.ts, pal.muted, { role: 'label', name: 'Handle', align: 'center' });
}

/** Strand of pearls draped above the copy. */
export function g4Pearls(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const sag = F.wide ? H * 0.2 : H * (F.tall ? 0.12 : 0.16), y0 = -2 * u;
  let d = '', d2 = '';
  const n = F.wide ? 30 : 22;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = t * W, y = y0 + 4 * sag * t * (1 - t) + 2 * u, r = (1.5 + 0.5 * Math.sin(t * Math.PI)) * u;
    d += disc(x, y, r, 18);
    d2 += disc(x - r * 0.3, y - r * 0.35, r * 0.32, 10);
  }
  const pearl = pal.dark ? '#efe9dc' : mix(pal.muted, pal.bg, 0.5);
  c.path(0, 0, W, H, d, pearl, 'Pearls', { shadow: soft(c, 0.12) });
  c.path(0, 0, W, H, d2, '#ffffff', 'Pearl shine', { opacity: 0.8 });
  const pend = W / 2, py = y0 + sag + 2 * u;
  c.path(pend - 3 * u, py + 1 * u, 6 * u, 6 * u, pp([[3 * u, 0], [6 * u, 3 * u], [3 * u, 6 * u], [0, 3 * u]]), gold(c), 'Pendant');
  const b: Box = F.wide ? { x: W * 0.18, y: py + 9 * u, w: W * 0.64, h: H - py - 9 * u - M - 4 * u } : { x: M, y: py + 10 * u, w: W - 2 * M, h: H - py - 10 * u - M - 6 * u };
  tb(c, k, b, { head: 9.4 * u * F.ts, sub: 3.4 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'text', kicker: 'text',
    extra: [{ s: k.price, size: 4 * u * F.ts, role: 'head', color: read(gold(c), [pal.bg], 3), lines: 1, name: 'Price', gap: 1.6 }] });
  bottom(c, k);
}
void rectP; void hole;
