/**
 * W4-L wide headers & covers: LinkedIn banner, X header, Facebook cover / event cover, YouTube channel art,
 * email header. Text stays inside each platform's safe zone (profile-photo corner, YouTube centre band).
 * Original compositions for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { FX, fx, foil, foilSolid, duo, duoCols, D, ink, gridD, issueLine, rows, on, chip, hollow, pp, rectP, ellPts, disc, thick, hole, mix, withAlpha, read, onColor, ringD, halftone, diagStripes, pair, soft, type Box, type Pt, type Row } from './w4l-kit.ts';
import { zone } from './w4l-help.ts';

const X = (b: Box) => b.x + b.w;
const Y = (b: Box) => b.y + b.h;

/* 1 — Masthead: newspaper-style nameplate, issue line and three cover lines. */
export function l4WideMasthead(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, 3).map(pair);
  const ruleCol = pal.ink;
  const twoCol = t.w / t.h > 3.2 && items.length > 0;
  const nb: Box = twoCol ? { x: t.x, y: t.y, w: t.w * 0.56, h: t.h } : { x: t.x, y: t.y, w: t.w, h: t.h * (items.length ? 0.62 : 1) };
  const nm = c.text(k.head ?? '', { x: nb.x, y: 0, w: nb.w, size: nb.h * 0.42, face: FX.didoneBlack(), color: pal.ink, maxLines: 1, name: 'Nameplate', align: twoCol ? 'left' : 'center' });
  const issue = [k.kicker, k.date].filter(Boolean).join('  ·  ');
  const isz = Math.max(nb.h * 0.075, c.minFont);
  const total = nm.h + isz * 2.6 + (k.sub ? isz * 2.2 : 0);
  let y = nb.y + (nb.h - total) / 2;
  nm.y = y; y += nm.h + isz * 0.3;
  issueLine(c, issue, nb.x, y, nb.w, isz, pal.muted, ruleCol, FX.monoB(), twoCol ? 'left' : 'center');
  y += isz * 2.4;
  if (k.sub) c.text(k.sub, { x: nb.x, y, w: nb.w, size: isz * 1.25, face: FX.serifIt(), color: pal.ink, maxLines: 1, name: 'Tagline', align: twoCol ? 'left' : 'center' });
  if (items.length) {
    const cb: Box = twoCol ? { x: nb.x + nb.w + t.w * 0.04, y: t.y, w: t.w * 0.4, h: t.h } : { x: t.x, y: t.y + t.h * 0.68, w: t.w, h: t.h * 0.32 };
    const n = items.length;
    if (twoCol) {
      c.rect(cb.x - t.w * 0.02, cb.y, Math.max(1.5, c.u * 0.15), cb.h, ruleCol, 'Column rule');
      const rh = cb.h / n;
      items.forEach(([a, b], i) => {
        if (i) c.rect(cb.x, cb.y + i * rh, cb.w, Math.max(1, c.u * 0.08), withAlpha(ruleCol, 0.5), 'Row rule');
        rows(c, { x: cb.x, y: cb.y + i * rh + rh * 0.08, w: cb.w, h: rh * 0.84 }, [[a, Math.max(rh * 0.2, c.minFont), FX.monoB(), read(pal.accent, [pal.bg]), 'Cover line kicker', 1], [b, rh * 0.32, FX.didone(), pal.ink, 'Cover line', 1, 0.3]]);
      });
    } else {
      const cw = cb.w / n;
      items.forEach(([a, b], i) => {
        if (i) c.rect(cb.x + i * cw, cb.y, Math.max(1, c.u * 0.1), cb.h, withAlpha(ruleCol, 0.5), 'Column rule');
        rows(c, { x: cb.x + i * cw + cw * 0.06, y: cb.y, w: cw * 0.88, h: cb.h }, [[a, Math.max(cb.h * 0.16, c.minFont), FX.monoB(), read(pal.accent, [pal.bg]), 'Cover line kicker', 1], [b, cb.h * 0.26, FX.didone(), pal.ink, 'Cover line', 2, 0.3]], { align: 'center' });
      });
    }
  }
  // thin double border top + bottom
  c.rect(0, H * 0.035, W, Math.max(2, H * 0.006), pal.ink, 'Top rule');
  c.rect(0, H * 0.035 + H * 0.014, W, Math.max(1, H * 0.003), pal.ink, 'Top rule fine');
  c.rect(0, H * 0.95, W, Math.max(2, H * 0.006), pal.ink, 'Bottom rule');
}

/* 2 — Swiss: cropped giant word along the bottom, flush-left text, numbered facts, red square. */
export function l4WideSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 16, 4, Math.max(1, u * 0.08)), withAlpha(pal.ink, 0.07), 'Grid');
  const word = k.labels?.word ?? (k.head ?? '').split(' ')[0] ?? '';
  const gw = c.text(word, { x: 0, y: 0, w: W, size: H * 0.6, face: FX.swiss(), color: withAlpha(pal.accent, 0.12), maxLines: 1, name: 'Giant word', align: 'right' });
  gw.y = H - gw.h;
  c.overlapOk.add(gw.id);
  const sq = t.h * 0.16;
  c.rect(t.x, t.y, sq, sq, pal.accent, 'Accent square');
  const items = (k.items ?? []).slice(0, 3).map(pair);
  const left: Box = items.length ? { x: t.x, y: t.y + sq * 1.5, w: t.w * 0.52, h: t.h - sq * 1.5 } : { x: t.x, y: t.y + sq * 1.5, w: t.w, h: t.h - sq * 1.5 };
  rows(c, left, [
    [k.kicker, Math.max(t.h * 0.07, c.minFont), FX.monoB(), pal.muted, 'Kicker', 1],
    [k.head, t.h * 0.2, FX.swiss(), pal.ink, 'Headline', 2, 0.5],
    [k.sub, Math.max(t.h * 0.075, c.minFont), FX.swissR(), pal.muted, 'Subheading', 2, 0.8],
  ], { anchor: 'top' });
  if (items.length) {
    const ix = t.x + t.w * 0.58, iw = t.w * 0.42, rh = t.h / items.length;
    items.forEach(([a, b], i) => {
      const y = t.y + i * rh;
      c.rect(ix, y, iw, Math.max(1.5, u * 0.12), pal.ink, 'Fact rule');
      c.text(String(i + 1).padStart(2, '0'), { x: ix, y: y + rh * 0.12, w: iw * 0.16, size: Math.max(rh * 0.24, c.minFont), face: FX.monoB(), color: read(pal.accent, [pal.bg], 4.5), maxLines: 1, name: 'Fact number' });
      rows(c, { x: ix + iw * 0.18, y: y + rh * 0.08, w: iw * 0.82, h: rh * 0.84 }, [[a, Math.max(rh * 0.26, c.minFont), FX.swissB(), pal.ink, 'Fact', 1], [b, Math.max(rh * 0.18, c.minFont), FX.swissR(), pal.muted, 'Fact detail', 1, 0.2]], { anchor: 'top' });
    });
  }
}

/* 3 — Duotone split: big duotone photo on one side with a slanted edge, text panel on the other. */
export function l4WideDuoSplit(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  // photo on the avoid side (left) for li/x/fb; right for yt/email
  const photoLeft = !!Z.avoid;
  const pw = photoLeft ? t.x + t.w * 0.08 : W * 0.48;
  const slant = H * 0.22;
  const mask = photoLeft ? `M0 0H1V1H${((pw - slant) / pw).toFixed(3)}Z` : `M${(slant / pw).toFixed(3)} 0H1V1H0Z`;
  const px = photoLeft ? 0 : W - pw;
  duo(c, px, 0, pw, H, dark, light, k.labels?.photo, { mask });
  const tb: Box = photoLeft ? { x: pw + H * 0.06, y: t.y, w: X(t) - pw - H * 0.06, h: t.h } : Z.kind === 'yt' ? { x: t.x, y: t.y, w: W - pw - t.x, h: t.h } : { x: t.x, y: t.y, w: W - pw - t.x - H * 0.04, h: t.h };
  const acc = read(pal.accent, [pal.bg], 4.5);
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.08, c.minFont), 'label', acc, 'Kicker', 1],
    [k.head, tb.h * 0.24, fx(k.labels?.hf, FX.grot()), pal.ink, 'Headline', 2, 0.6],
    [k.sub, Math.max(tb.h * 0.085, c.minFont), 'body', pal.muted, 'Subheading', 2, 0.8],
    [k.handle ?? k.web, Math.max(tb.h * 0.075, c.minFont), FX.monoB(), pal.ink, 'Handle', 1, 1.4],
  ]);
  const e = H * 0.014;
  const edge = photoLeft ? pp([[pw, 0], [pw + e, 0], [pw - slant + e, H], [pw - slant, H]]) : pp([[px + slant - e, 0], [px + slant, 0], [px, H], [px - e, H]]);
  c.path(0, 0, W, H, edge, pal.accent, 'Edge accent');
}

/* 4 — Foil: dark or ivory ground, foil hairline frame with notched corners, centred serif + script. */
export function l4WideFoil(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, Z = zone(c), t = Z.t;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.8, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] }, 'Glow');
  const G = foil(tone, dark, 100);
  const inset = H * 0.07, tt = Math.max(2, H * 0.006);
  const notch = H * 0.08;
  const frame = (i: number, w: number) => {
    const o: Pt[] = [[i + notch, i], [W - i - notch, i], [W - i, i + notch], [W - i, H - i - notch], [W - i - notch, H - i], [i + notch, H - i], [i, H - i - notch], [i, i + notch]];
    const n: Pt[] = [[i + notch + w * 0.4, i + w], [W - i - notch - w * 0.4, i + w], [W - i - w, i + notch + w * 0.4], [W - i - w, H - i - notch - w * 0.4], [W - i - notch - w * 0.4, H - i - w], [i + notch + w * 0.4, H - i - w], [i + w, H - i - notch - w * 0.4], [i + w, i + notch + w * 0.4]];
    return pp(o) + hole(n);
  };
  c.path(0, 0, W, H, frame(inset, tt) + frame(inset + tt * 3, tt * 0.5), G, 'Foil frame');
  // fan ornaments at left and right ends of the text zone
  const fr = H * 0.22;
  for (const side of [-1, 1]) {
    const cx = side < 0 ? t.x - fr * 0.2 : X(t) + fr * 0.2, cy = H / 2;
    if (Z.kind === 'yt' || !Z.avoid || side > 0) c.path(cx - fr, cy - fr, 2 * fr, 2 * fr, ringD(fr, fr, fr * 0.5, Math.max(1.5, fr * 0.03), 40) + ringD(fr, fr, fr * 0.36, Math.max(1, fr * 0.02), 40), G, 'Ring ornament');
  }
  const b: Box = { x: t.x + fr * 1.1, y: t.y, w: t.w - fr * 2.2, h: t.h };
  rows(c, b, [
    [k.kicker, Math.max(b.h * 0.07, c.minFont), FX.cinzel(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg], 4.5), 'Kicker', 1],
    [k.head, b.h * 0.26, fx(k.labels?.hf, FX.cinzelB()), pal.ink, 'Headline', 1, 0.5],
    [k.head2, b.h * 0.2, FX.vibes(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg], 3.2), 'Script line', 1, 0.2],
    [k.sub, Math.max(b.h * 0.075, c.minFont), FX.serifIt(), pal.muted, 'Subheading', 2, 0.6],
  ], { align: 'center' });
  void u;
}

/* 5 — Doodle: paper ground, hand-lettered name with scribble underline, doodles around the edges. */
export function l4WideDoodle(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  const paper = pal.dark ? pal.bg : pal.bg;
  c.bg(paper);
  const inkC = pal.ink, acc = pal.accent, a2 = pal.accent2;
  const s = H * 0.2, sw = Math.max(2, H * 0.008);
  const kinds = (k.labels?.doodles ?? 'star,cup,book,sparkle,heart,sun,flower,plane').split(',');
  // place doodles along the right & top edges, outside the text block
  const tb: Box = { x: t.x, y: t.y, w: t.w * 0.7, h: t.h };
  const spots: Pt[] = [];
  const cols = Math.max(3, Math.round((W - X(tb)) / (s * 1.6)));
  for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) spots.push([X(tb) + s * 0.4 + i * ((W - X(tb) - s * 1.4) / cols) + (j % 2) * s * 0.5, H * (j ? 0.56 : 0.14) + (i % 2) * s * 0.3]);
  spots.forEach(([x, y], i) => {
    const kind = kinds[i % kinds.length]!, col = i % 3 === 0 ? acc : i % 3 === 1 ? withAlpha(inkC, 0.75) : a2;
    const draw = (d: string, name: string) => ink(c, x, y, s, s, d, col, sw, name);
    if (kind === 'sparkle') c.path(x + s * 0.2, y + s * 0.2, s * 0.6, s * 0.6, D.sparkle(s * 0.6), col, 'Doodle sparkle');
    else if (kind === 'cup') draw(D.cup(s), 'Doodle cup');
    else if (kind === 'book') draw(D.book(s), 'Doodle book');
    else if (kind === 'heart') draw(D.heart(s, c.r), 'Doodle heart');
    else if (kind === 'sun') draw(D.sun(s, c.r), 'Doodle sun');
    else if (kind === 'flower') draw(D.flower(s), 'Doodle flower');
    else if (kind === 'plane') draw(D.plane(s), 'Doodle plane');
    else if (kind === 'note') draw(D.note(s), 'Doodle note');
    else if (kind === 'leaf') draw(D.leaf(s * 0.6, s), 'Doodle leaf');
    else if (kind === 'pad') draw(D.pad(s, s * 0.7), 'Doodle controller');
    else if (kind === 'house') draw(D.house(s), 'Doodle house');
    else draw(D.star(s, c.r), 'Doodle star');
  });
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.11, c.minFont), FX.hand(), read(acc, [paper], 4.5), 'Kicker', 1],
    [k.head, tb.h * 0.3, fx(k.labels?.hf, FX.hand()), inkC, 'Headline', 1, 0.2],
    [k.sub, Math.max(tb.h * 0.1, c.minFont), FX.print(), pal.muted, 'Subheading', 2, 2.2],
  ]);
  const hd = c.objs.filter((o) => o.name === 'Headline').pop();
  if (hd && hd.type === 'text') {
    const w = c.hug(hd as never, 0) as unknown as Box;
    const ul = Math.min(w.w, tb.w);
    ink(c, hd.x, hd.y + hd.h * 0.92, ul, tb.h * 0.07, D.underline(ul, tb.h * 0.07, c.r), acc, sw * 1.2, 'Underline scribble');
  }
}

/* 6 — Gaming HUD: neon frame with cut corners, scan lines, health bar, platform chips, controller doodle. */
export function l4WideHud(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  const bg = pal.dark ? pal.bg : '#0d0f1a';
  c.bg(bg);
  const neon = pal.dark ? pal.accent : '#38f2c8', neon2 = pal.dark ? pal.accent2 : '#ff4fd8';
  // scan lines
  let d = '';
  for (let y = 0; y < H; y += H * 0.02) d += pp(rectP(0, y, W, Math.max(1, H * 0.004)));
  c.path(0, 0, W, H, d, withAlpha('#ffffff', 0.035), 'Scan lines');
  c.path(0, 0, W, H, halftone(W, H, H * 0.05, 'x', 0.18), withAlpha(neon2, 0.12), 'Pixel dust');
  // cut-corner HUD frame around the text zone
  const f: Box = { x: t.x - H * 0.03, y: t.y - H * 0.02, w: t.w + H * 0.06, h: t.h + H * 0.04 };
  const cc = Math.min(f.h * 0.22, H * 0.08), tt = Math.max(2, H * 0.006);
  const pts = (i: number): Pt[] => [[f.x + cc + i, f.y + i], [X(f) - i, f.y + i], [X(f) - i, Y(f) - cc - i], [X(f) - cc - i, Y(f) - i], [f.x + i, Y(f) - i], [f.x + i, f.y + cc + i]];
  c.path(0, 0, W, H, pp(pts(0)) + hole(pts(tt)), neon, 'HUD frame');
  c.path(0, 0, W, H, pp(pts(0)), withAlpha(neon, 0.06), 'HUD glass');
  // health bar
  const hb: Box = { x: X(f) - f.w * 0.3, y: f.y + f.h * 0.12, w: f.w * 0.26, h: Math.max(H * 0.03, 6) };
  c.rect(hb.x, hb.y, hb.w, hb.h, withAlpha('#ffffff', 0.12), 'Health bar track');
  c.rect(hb.x, hb.y, hb.w * Number(k.labels?.hp ?? 0.78), hb.h, { t: 'linear', angle: 0, stops: [{ o: 0, c: neon }, { o: 1, c: neon2 }] }, 'Health bar');
  const ps = f.h * 0.42;
  ink(c, X(f) - f.w * 0.27, f.y + f.h * 0.34, ps * 1.3, ps * 0.9, D.pad(ps * 1.3, ps * 0.9), neon2, Math.max(2, H * 0.007), 'Controller doodle');
  const tb: Box = { x: f.x + cc, y: t.y, w: f.w * 0.62, h: t.h };
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.08, c.minFont), FX.monoB(), neon, 'Kicker', 1],
    [k.head, tb.h * 0.25, fx(k.labels?.hf, FX.orbit()), '#ffffff', 'Headline', 2, 0.4],
    [k.sub, Math.max(tb.h * 0.085, c.minFont), FX.mono(), '#d7dcef', 'Schedule', 2, 0.8],
  ]);
  const chips = (k.labels?.chips ?? '').split('|').filter(Boolean);
  let cx = X(f) - f.w * 0.3;
  const cy = Y(f) - f.h * 0.24;
  for (const ch of chips.slice(0, 3)) {
    const [r, tt] = chip(c, ch, cx, cy, Math.max(f.h * 0.065, c.minFont), neon, onColor(neon), 'left', 'Platform chip');
    if (r.x + r.w > X(f) - cc * 0.6) { c.drop(r); c.drop(tt); break; }
    cx += r.w + f.w * 0.015;
  }
}

/* 7 — Civic campaign: diagonal flag-stripe band, condensed name, date chip, ballot check. Neutral, fictional. */
export function l4WideCivic(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  const bandX = Z.avoid ? 0 : W * 0.62;
  const bw = Z.avoid ? t.x - H * 0.04 : W - bandX;
  c.path(bandX, 0, bw, H, diagStripes(bw, H, Math.round(bw / (H * 0.12)), 0.5, 0.7), pal.accent, 'Stripe band');
  c.path(bandX, 0, bw, H, diagStripes(bw, H, Math.round(bw / (H * 0.12)), 0.18, 0.7), pal.accent2, 'Stripe band accent');
  const bs = H * 0.36;
  const bx = Z.avoid ? (bw - bs) / 2 : bandX + (bw - bs) / 2;
  c.rect(bx - bs * 0.1, H * 0.12 - bs * 0.1, bs * 1.2, bs * 1.2, pal.bg, 'Check plate', { radius: bs * 0.12 });
  ink(c, bx, H * 0.12, bs, bs, D.ballot(bs), pal.accent, Math.max(3, H * 0.012), 'Ballot check');
  const tb: Box = Z.avoid ? t : { x: t.x, y: t.y, w: Math.min(t.w, bandX - t.x - H * 0.06), h: t.h };
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.08, c.minFont), 'label', read(pal.accent, [pal.bg], 4.5), 'Kicker', 1],
    [k.head, tb.h * 0.28, FX.cond(), pal.ink, 'Headline', 2, 0.3],
    [k.sub, Math.max(tb.h * 0.08, c.minFont), 'body', pal.muted, 'Subheading', 2, 0.6],
  ], { anchor: 'middle', extra: k.date ? [(kk: number) => chip(c, k.date!, tb.x, 0, Math.max(tb.h * 0.07 * kk, c.minFont), pal.accent, pal.onAccent, 'left', 'Date chip')] : [] });
}

/* 8 — Weekly schedule strip: day tiles with times (streams, classes, shows). */
export function l4WideSchedule(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] }, 'Background');
  const days = (k.items ?? []).slice(0, 7).map(pair);
  const top: Box = { x: t.x, y: t.y, w: t.w, h: t.h * 0.46 };
  rows(c, top, [
    [k.kicker, Math.max(top.h * 0.16, c.minFont), FX.monoB(), read(pal.accent, [pal.bg, pal.bg2], 4.5), 'Kicker', 1],
    [k.head, top.h * 0.5, fx(k.labels?.hf, FX.grot()), pal.ink, 'Headline', 1, 0.3],
  ], { anchor: 'top' });
  const n = Math.max(days.length, 1), g = t.w * 0.012;
  const tw = (t.w - g * (n - 1)) / n, th = t.h * 0.46, ty = Y(t) - th;
  days.forEach(([d, tm], i) => {
    const on1 = tm && !/^off|rest|—|-$/i.test(tm);
    const x = t.x + i * (tw + g);
    const fill = on1 ? pal.accent : withAlpha(pal.ink, 0.06);
    c.rect(x, ty, tw, th, fill, 'Day tile', { radius: th * 0.08 });
    const fg = on1 ? pal.onAccent : pal.muted;
    rows(c, { x: x + tw * 0.06, y: ty + th * 0.08, w: tw * 0.88, h: th * 0.84 }, [[d, Math.max(th * 0.24, c.minFont), FX.monoB(), fg, 'Day', 1], [tm, Math.max(th * 0.26, c.minFont), FX.swissB(), fg, 'Time', 1, 0.3]], { align: 'center' });
  });
}

/* 9 — Faith: three arched windows with light rays and a soft glow; calm serif text. */
export function l4WideFaith(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  const glowC = pal.dark ? pal.accent : pal.accent2;
  // arches on the right side (or both sides for yt)
  const ah = H * 0.72, aw = ah * 0.42, gap = aw * 0.28;
  const ax0 = Z.kind === 'yt' ? W * 0.5 - (aw * 3 + gap * 2) / 2 : W - (aw * 3 + gap * 2) - H * 0.12;
  const ay = (H - ah) / 2 + (Z.kind === 'yt' ? -H * 0.12 : 0);
  c.rect(0, 0, W, H, { t: 'radial', cx: (ax0 + aw * 1.5 + gap) / W, cy: 0.45, r: 0.6, stops: [{ o: 0, c: withAlpha(glowC, 0.32) }, { o: 1, c: withAlpha(glowC, 0) }] }, 'Glow');
  const arch = (x: number, y: number, w: number, h: number): Pt[] => [...ellPts(x + w / 2, y + w / 2, w / 2, w / 2, 0, 24, Math.PI, Math.PI * 2), [x + w, y + h], [x, y + h]];
  for (let i = 0; i < 3; i++) {
    const x = ax0 + i * (aw + gap), h = i === 1 ? ah : ah * 0.86, y = ay + (ah - h);
    c.path(x, y, aw, h, pp(arch(0, 0, aw, h)), withAlpha(pal.accent, pal.dark ? 0.22 : 0.14), 'Arch window');
    const tt = Math.max(2, aw * 0.03);
    c.path(x, y, aw, h, pp(arch(0, 0, aw, h)) + hole(arch(tt, tt, aw - 2 * tt, h - 2 * tt)), pal.accent, 'Arch frame');
    c.rect(x + aw / 2 - tt / 2, y + aw * 0.5, tt, h - aw * 0.5, withAlpha(pal.accent, 0.6), 'Mullion');
  }
  // rays from the middle arch
  const cx = ax0 + aw * 1.5 + gap, cy = ay + aw * 0.4;
  let d = '';
  for (let i = 0; i < 9; i++) { const a = Math.PI * 0.55 + (i / 8) * Math.PI * 0.9 - Math.PI * 0.45; d += pp([[cx, cy], [cx + Math.cos(a) * H * 1.2, cy + Math.sin(a) * H * 1.2], [cx + Math.cos(a + 0.05) * H * 1.2, cy + Math.sin(a + 0.05) * H * 1.2]]); }
  c.path(0, 0, W, H, d, withAlpha(glowC, 0.08), 'Light rays');
  const tb: Box = Z.kind === 'yt' ? { x: t.x, y: ay + ah + H * 0.02, w: t.w, h: Math.min(t.h, H * 0.22) } : { x: t.x, y: t.y, w: Math.min(t.w, ax0 - t.x - H * 0.08), h: t.h };
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.08, c.minFont), FX.cinzel(), Z.kind === 'yt' ? pal.ink : read(pal.accent, [pal.bg], 6), 'Kicker', 1],
    [k.head, tb.h * 0.24, fx(k.labels?.hf, FX.garIt()), pal.ink, 'Headline', 2, 0.4],
    [k.sub, Math.max(tb.h * 0.085, c.minFont), 'body', pal.muted, 'Service times', 2, 0.6],
  ], { align: Z.kind === 'yt' ? 'center' : 'left' });
}

/* 10 — Memorial cover: soft ground, line-art olive branch + candle, name in serif, dates and a line of tribute. */
export function l4WideMemorial(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: pal.bg2 }, { o: 0.5, c: pal.bg }, { o: 1, c: pal.bg2 }] }, 'Background');
  const lc = pal.dark ? withAlpha(pal.ink, 0.6) : withAlpha(pal.ink, 0.55), sw = Math.max(2, H * 0.006);
  // olive branch (line art) arcing on the right
  const bx = Z.avoid ? W * 0.78 : W * 0.06, bw = W * 0.18, bh = H * 0.8, by = H * 0.1;
  const stem: Pt[] = [[bw * 0.1, bh], [bw * 0.3, bh * 0.6], [bw * 0.6, bh * 0.3], [bw * 0.95, bh * 0.05]];
  let d = 'M' + stem.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  for (let i = 1; i < 8; i++) {
    const tt = i / 8, px = bw * (0.1 + tt * 0.85), py = bh * (1 - tt * 0.95), s = H * 0.09;
    const side = i % 2 ? 1 : -1;
    d += `M${px.toFixed(1)} ${py.toFixed(1)}C${(px + side * s * 0.6).toFixed(1)} ${(py - s * 0.2).toFixed(1)} ${(px + side * s * 0.9).toFixed(1)} ${(py - s * 0.7).toFixed(1)} ${(px + side * s * 0.3).toFixed(1)} ${(py - s).toFixed(1)}C${(px + side * s * 0.1).toFixed(1)} ${(py - s * 0.6).toFixed(1)} ${px.toFixed(1)} ${(py - s * 0.3).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }
  ink(c, bx, by, bw, bh, d, lc, sw, 'Olive branch');
  const cs = H * 0.42;
  const cxp = Z.avoid ? W * 0.72 : W * 0.86;
  ink(c, cxp, H * 0.5 - cs / 2, cs * 0.4, cs, D.candle(cs * 0.4, cs), lc, sw, 'Candle');
  c.ellipse(cxp + cs * 0.2 - cs * 0.18, H * 0.5 - cs / 2 - cs * 0.08, cs * 0.36, cs * 0.36, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(pal.accent2, 0.45) }, { o: 1, c: withAlpha(pal.accent2, 0) }] }, 'Flame glow');
  const tb: Box = Z.avoid ? { x: t.x, y: t.y, w: Math.min(t.w, cxp - t.x - H * 0.1), h: t.h } : { x: Math.max(t.x, W * 0.28), y: t.y, w: Math.min(t.w, W * 0.5), h: t.h };
  rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.075, c.minFont), FX.cinzel(), pal.muted, 'Kicker', 1],
    [k.head, tb.h * 0.26, fx(k.labels?.hf, FX.gar()), pal.ink, 'Name', 1, 0.4],
    [k.head2, Math.max(tb.h * 0.1, c.minFont), FX.cinzel(), read(pal.accent, [pal.bg], 4.5), 'Dates', 1, 0.4],
    [k.sub, Math.max(tb.h * 0.085, c.minFont), FX.serifIt(), pal.muted, 'Tribute line', 2, 0.8],
  ], { align: 'center' });
}

/* 11 — Film strip: a row of duotone frames with sprocket holes and frame numbers. */
export function l4WideFilm(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  const filmC = '#141414';
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const fh = Z.kind === 'yt' ? H * 0.42 : H * 0.62;
  const fy = Z.kind === 'yt' ? H * 0.08 : (H - fh) / 2;
  const fx0 = Z.avoid ? t.x - H * 0.04 : 0, fw = (Z.kind === 'yt' ? W : Z.avoid ? W - fx0 : W * 0.55);
  c.rect(fx0, fy, fw, fh, filmC, 'Film strip');
  const hole = fh * 0.07;
  let d = '';
  for (let x = fx0 + hole; x < fx0 + fw - hole; x += hole * 2.2) d += pp(rectP(x - fx0, hole * 0.5, hole, hole * 0.8)) + pp(rectP(x - fx0, fh - hole * 1.3, hole, hole * 0.8));
  c.path(fx0, fy, fw, fh, d, withAlpha('#ffffff', 0.8), 'Sprocket holes');
  const n = Number(k.labels?.frames ?? (Z.kind === 'yt' ? 5 : 3));
  const pad = hole * 2.2, g = hole * 0.9;
  const fwi = (fw - pad * 0.6 - g * (n - 1) - pad * 0.6) / n, fhi = fh - pad * 2;
  const themes = (k.labels?.photos ?? k.labels?.photo ?? '').split(',');
  for (let i = 0; i < n; i++) {
    const x = fx0 + pad * 0.6 + i * (fwi + g);
    duo(c, x, fy + pad, fwi, fhi, dark, light, themes[i % themes.length] || undefined);
  }
  const tb: Box = Z.kind === 'yt' ? { x: t.x, y: Math.max(t.y, fy + fh + H * 0.03), w: t.w, h: Y(t) - Math.max(t.y, fy + fh + H * 0.03) + H * 0.12 } : Z.avoid ? { x: t.x, y: H * 0.04, w: t.w, h: fy - H * 0.06 } : { x: fx0 + fw + H * 0.08, y: t.y, w: W - fx0 - fw - H * 0.16, h: t.h };
  if (tb.h > c.minFont * 1.5) rows(c, tb, [
    [k.kicker, Math.max(tb.h * 0.1, c.minFont), FX.monoB(), read(pal.accent, [pal.bg], 4.5), 'Kicker', 1],
    [k.head, Math.max(tb.h * (Z.avoid ? 0.6 : 0.24), c.minFont), fx(k.labels?.hf, FX.didone()), pal.ink, 'Headline', Z.avoid ? 1 : 2, 0.3],
    [Z.avoid ? undefined : k.sub, Math.max(tb.h * 0.085, c.minFont), 'body', pal.muted, 'Subheading', 2, 0.6],
  ], { align: Z.kind === 'yt' ? 'center' : 'left' });
  if (Z.avoid && k.sub) c.text(k.sub, { x: t.x, y: fy + fh + H * 0.03, w: t.w, size: Math.max(H * 0.06, c.minFont), color: pal.muted, maxLines: 1, name: 'Subheading', align: 'left' });
}

/* 12 — News ticker: breaking band, channel bug, headline lower third, ticker tape. */
export function l4WideTicker(c: Ctx, k: Copy) {
  const { W, H, pal } = c, Z = zone(c), t = Z.t;
  c.bg(pal.bg);
  c.path(0, 0, W, H, halftone(W, H, H * 0.06, 'radial', 0.22), withAlpha(pal.accent2, 0.1), 'Dot screen');
  // lower-third panel
  const lh = t.h * 0.5, ly = t.y + t.h * 0.2;
  c.rect(t.x, ly, t.w, lh, pal.surface, 'Lower third', { shadow: soft(c, 0.18) });
  const tag = k.kicker ?? 'Live';
  const [tr] = chip(c, tag, t.x, ly - lh * 0.34, Math.max(lh * 0.16, c.minFont), pal.accent, pal.onAccent, 'left', 'Live tag');
  void tr;
  rows(c, { x: t.x + t.w * 0.03, y: ly + lh * 0.1, w: t.w * 0.94, h: lh * 0.8 }, [
    [k.head, lh * 0.36, FX.franklin(), pal.ink, 'Headline', 1],
    [k.sub, Math.max(lh * 0.16, c.minFont), 'body', pal.muted, 'Subheading', 1, 0.3],
  ]);
  // ticker tape
  const ty = ly + lh + t.h * 0.06, th = Math.min(t.h * 0.2, Y(t) - ty);
  c.rect(t.x, ty, t.w, th, pal.ink, 'Ticker tape');
  const lbl = c.text(k.labels?.ticker ?? 'Updates', { x: t.x, y: 0, w: t.w * 0.25, size: Math.max(th * 0.5, c.minFont), role: 'label', color: pal.onAccent, maxLines: 1, name: 'Ticker label' });
  c.hug(lbl, 0);
  const lw = lbl.w + th * 0.8;
  c.rect(t.x, ty, lw, th, pal.accent, 'Ticker label box');
  lbl.x = t.x + th * 0.4; lbl.y = ty + (th - lbl.h) / 2; c.front(lbl);
  const tt = c.text((k.items ?? []).join('   ·   '), { x: t.x + lw + th * 0.4, y: 0, w: t.w - lw - th * 0.6, size: Math.max(th * 0.46, c.minFont), color: on(pal.ink, pal.bg), maxLines: 1, name: 'Ticker text' });
  tt.y = ty + (th - tt.h) / 2;
}
void [disc, thick, hollow, mix, issueLine, soft, ellPts];
export type { Face, Row };
