/**
 * W4-L envelopes (DL 220 × 110 mm, front + optional back flap page). Original compositions for ShobFree Art.
 * Copy: brand = sender, items = return-address lines, name = recipient, place = recipient address ("\n" = new line),
 * head = tagline, labels: mark (class mark), mono (monogram), photo, duo, stamp (stamp caption), year.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lf, FX, fx, foil, foilSolid, foilHi, duo, duoCols, D, ink, gridD, issueLine, postmark, stamp, addressLines, rows, on, seal, chip, hollow, pp, rectP, ellPts, disc, thick, rrect, hole, mix, withAlpha, contrast, read, onColor, diagStripes as ds, soft, type Box, type Pt } from './w4l-kit.ts';

const addr = (k: Copy) => (k.items ?? []).join('\n');
/** Recipient block: name + address lines. */
function recipient(c: Ctx, k: Copy, b: Box, nameFace: ReturnType<typeof FX.swiss>, bodyFace: ReturnType<typeof FX.swiss> | 'body', col: string, size: number, align: 'left' | 'center' = 'left') {
  return rows(c, b, [
    [k.labels?.to, size * 0.62, 'label', col, 'To label', 1],
    [k.name, size * 1.25, nameFace, col, 'Recipient name', 2, 0.6],
    [k.place, size, bodyFace, col, 'Recipient address', 4, 0.6],
  ], { align, anchor: 'middle' });
}
/** Back page with a V flap. Returns flap apex y. */
function flapBack(c: Ctx, paper: string, flap: string, lineCol: string, o: { liner?: (d: string) => void; depth?: number } = {}) {
  const { W, H, u } = c;
  c.newPage('Back', paper);
  const fy = H * (o.depth ?? 0.56);
  const flapD = pp([[0, 0], [W, 0], [W / 2, fy]]);
  c.path(0, 0, W, H, flapD, flap, 'Flap', { shadow: soft(c, 0.1) });
  o.liner?.(flapD);
  c.path(0, 0, W, H, thick([[0, H], [W * 0.42, H * 0.62]], 0.18 * u) + thick([[W, H], [W * 0.58, H * 0.62]], 0.18 * u), lineCol, 'Side seams');
  return fy;
}

/* 1 — Swiss window envelope: grid hairlines, window outline, big outline monogram, postage box. */
export function l4EnvWindow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, L = lf(c, 6), M = L.M;
  c.bg(pal.bg);
  const col = pal.accent;
  c.path(M, M, W - 2 * M, H - 2 * M, gridD(W - 2 * M, H - 2 * M, 12, 6, 0.08 * u), withAlpha(pal.ink, 0.08), 'Grid');
  // colour column + monogram
  const cw = W * 0.085;
  c.rect(0, 0, cw, H, col, 'Colour column');
  const mono = k.labels?.mono ?? (k.brand ?? 'A')[0]!;
  const big = hollow(c, mono, W * 0.58, 0, W * 0.4, H * 0.92, withAlpha(pal.ink, 0.14), FX.swiss(), 'Monogram outline', 'right');
  big.y = H - big.h - M * 0.2;
  // return address
  rows(c, { x: cw + M * 0.8, y: M, w: W * 0.34, h: H * 0.34 }, [
    [k.brand, 3.6 * u, FX.swiss(), pal.ink, 'Sender', 2],
    [addr(k), 2.5 * u, FX.swissR(), pal.muted, 'Return address', 4, 0.8],
  ], { anchor: 'top' });
  // postage box
  const pw = 19 * u, phh = 13 * u;
  c.rect(W - M - pw, M, pw, phh, { t: 'none' }, 'Postage box', { stroke: { c: pal.ink, w: 0.16 * u } });
  c.text(k.labels?.stamp ?? 'Postage paid', { x: W - M - pw + 1 * u, y: M + 2 * u, w: pw - 2 * u, size: 2.4 * u, role: 'label', color: pal.ink, align: 'center', maxLines: 3, name: 'Postage text' });
  // window (DL standard: 90 × 45 mm, 20 mm from left, 15 mm from bottom)
  const mm = W / 220;
  const win: Box = { x: 20 * mm, y: H - 15 * mm - 45 * mm, w: 90 * mm, h: 45 * mm };
  c.rect(win.x, win.y, win.w, win.h, pal.surface, 'Address window', { radius: 3 * mm, stroke: { c: withAlpha(pal.ink, 0.35), w: 0.14 * u, dash: [1.2 * u, 0.8 * u] } });
  recipient(c, k, { x: win.x + 3 * u, y: win.y + 2 * u, w: win.w - 6 * u, h: win.h - 4 * u }, FX.swissB(), FX.swissR(), pal.ink, 2.7 * u);
  if (k.labels?.mark) chip(c, k.labels.mark, win.x + win.w + 5 * u, win.y + win.h - 5 * u, 2.4 * u, pal.ink, pal.bg, 'left', 'Class mark');
}

/* 2 — Air-mail envelope: striped border, illustrated stamp, postmark, handwritten address on rules. */
export function l4EnvAirmail(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface === '#ffffff' ? pal.bg : pal.surface);
  const b = 2.4 * u;
  // striped border (four strips of diagonal stripes)
  const strip = (x: number, y: number, w: number, h: number) => {
    c.rect(x, y, w, h, pal.accent2, 'Border base');
    c.path(x, y, w, h, ds(w, h, Math.round((w + h) / (3.2 * u)), 0.5, 1), pal.accent, 'Border stripes');
  };
  strip(0, 0, W, b); strip(0, H - b, W, b); strip(0, b, b, H - 2 * b); strip(W - b, b, b, H - 2 * b);
  const M = 7 * u;
  // stamp with drawn art
  const sw = 16 * u, sh = 19 * u, sx = W - M - sw, sy = M;
  const ib = stamp(c, sx, sy, sw, sh, '#ffffff', pal.accent);
  const art = k.labels?.art ?? 'plane';
  const s = Math.min(ib.w, ib.h) * 0.62;
  const d = art === 'sun' ? D.sun(s, c.r) : art === 'flower' ? D.flower(s) : art === 'heart' ? D.heart(s, c.r) : art === 'pine' ? D.pine(s * 0.8, s) : D.plane(s);
  ink(c, ib.x + (ib.w - s) / 2, ib.y + ib.h * 0.12, s, s, d, pal.onAccent, 0.4 * u, 'Stamp art');
  c.text(k.labels?.stamp ?? '75c', { x: ib.x, y: ib.y + ib.h * 0.7, w: ib.w, size: 2.6 * u, role: 'label', color: pal.onAccent, align: 'center', maxLines: 1, name: 'Stamp value' });
  postmark(c, sx - 13 * u, sy + sh * 0.62, 10.5 * u, pal.ink, k.labels?.pm ?? 'Air mail', k.labels?.year ?? '2026');
  // sender (top-left)
  rows(c, { x: M, y: M, w: W * 0.4, h: H * 0.3 }, [
    [k.labels?.from ?? 'From', 2.4 * u, 'label', read(pal.accent, [pal.bg]), 'From label', 1],
    [k.brand, 3.4 * u, FX.hand(), pal.ink, 'Sender', 1, 0.4],
    [addr(k), 2.6 * u, FX.handR(), pal.muted, 'Return address', 3, 0.3],
  ], { anchor: 'top' });
  // air-mail chip
  chip(c, k.labels?.mark ?? 'By air mail', M, H - M - 5 * u, 2.6 * u, pal.accent, pal.onAccent, 'left', 'Air mail label');
  // recipient on rules
  const rx = W * 0.42, rw = W - rx - M, ry = H * 0.44;
  addressLines(c, rx, ry + 9 * u, rw, 3, 8.5 * u, withAlpha(pal.ink, 0.35), 0.14 * u);
  const nm = c.text(k.name ?? '', { x: rx + 1 * u, y: 0, w: rw - 2 * u, size: 7 * u, face: FX.hand(), color: pal.ink, name: 'Recipient name', maxLines: 1 });
  nm.y = ry + 9 * u - nm.h + 0.6 * u;
  const lines = (k.place ?? '').split('\n');
  lines.slice(0, 3).forEach((ln, i) => {
    const t = c.text(ln, { x: rx + 1 * u, y: 0, w: rw - 2 * u, size: 4.8 * u, face: FX.handR(), color: pal.ink, name: `Address line ${i + 1}`, maxLines: 1 });
    t.y = ry + 9 * u + (i + 1) * 8.5 * u - t.h + 0.6 * u;
  });
}

/* 3 — Foil envelope: hairline foil frame, script recipient; back page with lined flap and foil seal. */
export function l4EnvFoil(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  const G = foil(tone, dark, 120);
  const ring = (i: number, t: number) => c.path(0, 0, W, H, pp(rectP(i, i, W - 2 * i, H - 2 * i)) + hole(rectP(i + t, i + t, W - 2 * i - 2 * t, H - 2 * i - 2 * t)), G, 'Foil frame');
  ring(3.2 * u, 0.32 * u); ring(4.4 * u, 0.12 * u);
  // corner diamonds
  for (const [x, y] of [[4.6 * u, 4.6 * u], [W - 4.6 * u, 4.6 * u], [4.6 * u, H - 4.6 * u], [W - 4.6 * u, H - 4.6 * u]] as Pt[]) c.path(x - 1.2 * u, y - 1.2 * u, 2.4 * u, 2.4 * u, pp([[1.2 * u, 0], [2.4 * u, 1.2 * u], [1.2 * u, 2.4 * u], [0, 1.2 * u]]), G, 'Corner diamond');
  const ink1 = pal.ink;
  // sender on the left top (small caps)
  rows(c, { x: 9 * u, y: 8.5 * u, w: W * 0.36, h: H * 0.26 }, [
    [k.brand, 2.6 * u, FX.cinzel(), ink1, 'Sender', 2],
    [addr(k), 2.4 * u, FX.serifIt(), pal.muted, 'Return address', 3, 0.5],
  ], { anchor: 'top' });
  // recipient centred
  const b: Box = { x: W * 0.26, y: H * 0.36, w: W * 0.48, h: H * 0.5 };
  rows(c, b, [
    [k.name, 10 * u, fx(k.labels?.sf, FX.vibes()), ink1, 'Recipient name', 1],
    [k.place, 2.8 * u, FX.serifIt(), pal.muted, 'Recipient address', 3, 1.2],
  ], { align: 'center' });
  c.rect(W / 2 - 9 * u, b.y + b.h * 0.47, 18 * u, 0.16 * u, G, 'Foil rule');
  // back
  const paper = pal.bg, flapCol = dark ? mix(pal.bg, '#000000', 0.1) : mix(pal.bg, pal.deco, 0.5);
  const fy = flapBack(c, paper, flapCol, withAlpha(pal.ink, 0.12), {
    liner: () => {
      // foil-lined flap: inner triangle with diagonal pin-stripes
      const inset = 3 * u, iw = W - 2 * inset, ih = H * 0.56 - inset * 2.4;
      c.path(inset, 0, iw, ih, pp([[0, 0], [iw, 0], [iw / 2, ih]]), withAlpha(foilSolid(tone, true), dark ? 0.22 : 0.35), 'Flap liner');
      c.path(inset, 0, iw, ih, ds(iw, ih, 40, 0.2, 1.6), withAlpha(foilSolid(tone, false), 0.18), 'Liner stripes');
    },
  });
  const r = 8 * u;
  seal(c, W / 2, fy - r * 0.2, r, foil(tone, true, 135), withAlpha(dark ? '#000000' : '#5c4314', 0.35), 'Wax seal');
  c.text(k.labels?.mono ?? (k.name ?? 'A')[0]!, { x: W / 2 - r * 0.7, y: 0, w: r * 1.4, size: r * 0.9, face: FX.cinzelB(), color: '#4a3510', align: 'center', maxLines: 1, name: 'Seal monogram' }).y = fy - r * 0.2 - r * 0.5;
  if (k.head) c.text(k.head, { x: W * 0.2, y: H - 14 * u, w: W * 0.6, size: 2.6 * u, face: FX.cinzel(), color: on(paper, pal.muted), align: 'center', maxLines: 1, name: 'Back line' });
}

/* 4 — Editorial envelope: masthead sender, issue line, serif italic recipient, printed-matter mark. */
export function l4EnvEditorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  c.bg(pal.bg);
  const mast = c.text(k.brand ?? '', { x: M, y: M - 1 * u, w: W * 0.62, size: 12 * u, face: FX.didoneBlack(), color: pal.ink, name: 'Masthead', maxLines: 1 });
  c.hug(mast);
  issueLine(c, k.head ?? '', M, mast.y + mast.h + 1.2 * u, Math.max(mast.w, W * 0.42), 2.4 * u, pal.muted, pal.ink, FX.monoB(), 'left');
  rows(c, { x: M, y: H * 0.55, w: W * 0.32, h: H * 0.32 }, [[addr(k), 2.5 * u, FX.serifBody(), pal.muted, 'Return address', 4]], { anchor: 'bottom' });
  // printed matter mark (vertical)
  const pmW = 21 * u;
  c.rect(W - M - pmW, M, pmW, pmW * 1.15, pal.accent, 'Mark box');
  c.text(k.labels?.mark ?? 'Printed matter', { x: W - M - pmW + 1.2 * u, y: M + 2.2 * u, w: pmW - 2.4 * u, size: 2.5 * u, face: FX.monoB(), color: pal.onAccent, align: 'center', maxLines: 3, name: 'Mark' });
  c.text(k.labels?.num ?? 'No. 01', { x: W - M - pmW + 1 * u, y: M + pmW * 0.72, w: pmW - 2 * u, size: 3.4 * u, face: FX.didoneIt(), color: pal.onAccent, align: 'center', maxLines: 1, name: 'Issue number' });
  // recipient
  const rx = W * 0.47;
  c.rect(rx - 3 * u, H * 0.48, 0.16 * u, H * 0.4, pal.ink, 'Column rule');
  rows(c, { x: rx, y: H * 0.46, w: W - rx - M, h: H * 0.44 }, [
    [k.labels?.to ?? 'Addressed to', 2.3 * u, FX.monoB(), read(pal.accent, [pal.bg]), 'To label', 1],
    [k.name, 7.6 * u, FX.playIt(), pal.ink, 'Recipient name', 2, 0.8],
    [k.place, 3.4 * u, FX.serifBody(), pal.ink, 'Recipient address', 4, 0.8],
  ], { anchor: 'middle' });
  if (k.sub) rows(c, { x: M, y: H * 0.3, w: W * 0.36, h: H * 0.28 }, [[k.sub, 6.2 * u, FX.playIt(), pal.ink, 'Pull quote', 3]], { anchor: 'middle' });
}

/* 5 — Doodle envelope: kraft ground, hand-drawn stars, loop and arrow pointing at the address. */
export function l4EnvDoodle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  const kraft = k.labels?.paper ?? (pal.dark ? pal.bg : '#e9d8bd');
  c.bg(kraft);
  const inkC = on(kraft, pal.ink), acc = pal.accent;
  const t = 0.42 * u;
  // scattered doodles (avoid address area)
  const spots: [number, number, string][] = [[0.06, 0.6, 'star'], [0.14, 0.8, 'heart'], [0.33, 0.12, 'sparkle'], [0.36, 0.72, 'spiral'], [0.6, 0.12, 'star'], [0.92, 0.82, 'sparkle'], [0.27, 0.48, 'squig']];
  for (const [fxp, fyp, kind] of spots) {
    const s = 9 * u, x = W * fxp, y = H * fyp;
    const col = kind === 'heart' || kind === 'sparkle' ? acc : withAlpha(inkC, 0.65);
    if (kind === 'sparkle') c.path(x, y, s * 0.8, s * 0.8, D.sparkle(s * 0.8), col, 'Doodle sparkle');
    else if (kind === 'squig') ink(c, x, y, s * 2, s * 0.5, D.squiggle(s * 2, s * 0.5, 3), col, t, 'Doodle squiggle');
    else ink(c, x, y, s, s, kind === 'star' ? D.star(s, c.r) : kind === 'heart' ? D.heart(s, c.r) : D.spiral(s), col, t, `Doodle ${kind}`);
  }
  // sender
  rows(c, { x: M, y: M, w: W * 0.34, h: H * 0.32 }, [
    [k.brand, 4 * u, FX.kalam(), inkC, 'Sender', 1],
    [addr(k), 2.8 * u, FX.print(), withAlpha(inkC, 0.85), 'Return address', 3, 0.3],
  ], { anchor: 'top' });
  // stamp: hand-drawn box with heart
  const sw = 14 * u, sx = W - M - sw;
  ink(c, sx, M, sw, sw * 1.15, D.box(sw, sw * 1.15, c.r, 0.3 * u), inkC, t, 'Stamp outline');
  const hs = sw * 0.6;
  c.path(sx + (sw - hs) / 2, M + sw * 0.26, hs, hs, D.heart(hs, c.r), acc, 'Stamp heart');
  // recipient
  const b: Box = { x: W * 0.46, y: H * 0.42, w: W * 0.47, h: H * 0.46 };
  const r = rows(c, b, [
    [k.labels?.to ?? 'To:', 3 * u, FX.hand(), read(acc, [kraft]), 'To label', 1],
    [k.name, 9 * u, FX.hand(), inkC, 'Recipient name', 1, 0.2],
    [k.place, 4 * u, FX.print(), inkC, 'Recipient address', 3, 0.4],
  ]);
  ink(c, b.x - 1 * u, r.top + 3 * u + 9 * u * 1.2, Math.min(b.w, 40 * u), 3 * u, D.underline(Math.min(b.w, 40 * u), 3 * u, c.r), acc, t, 'Underline scribble');
  ink(c, b.x - 17 * u, r.top - 2 * u, 15 * u, 9 * u, D.arrow(15 * u, 9 * u, c.r, 1), inkC, t, 'Arrow doodle');
  if (k.labels?.mark) c.text(k.labels.mark, { x: M, y: H - M - 5 * u, w: W * 0.36, size: 3.2 * u, face: FX.marker(), color: read(acc, [kraft], 4.7), maxLines: 1, name: 'Handling note', extra: { rot: -3 } });
}

/* 6 — Duotone envelope: full-height duotone photo band on the left with sender, recipient on the right. */
export function l4EnvDuotone(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const bw = W * 0.34;
  duo(c, 0, 0, bw, H, dark, light, k.labels?.photo);
  // sender plate on the photo band
  const plate: Box = { x: M * 0.7, y: H - M * 0.7 - 24 * u, w: bw - M * 1.4, h: 24 * u };
  c.rect(plate.x, plate.y, plate.w, plate.h, dark, 'Sender plate');
  const pc = onColor(dark);
  rows(c, { x: plate.x + 2.4 * u, y: plate.y + 2 * u, w: plate.w - 4.8 * u, h: plate.h - 4 * u }, [
    [k.brand, 3.6 * u, FX.grot(), pc, 'Sender', 1],
    [addr(k), 2.4 * u, 'body', withAlpha(pc, 0.92), 'Return address', 3, 0.5],
  ]);
  // stamp area + recipient
  c.rect(W - M - 13 * u, M, 13 * u, 15 * u, { t: 'none' }, 'Stamp area', { stroke: { c: withAlpha(pal.ink, 0.4), w: 0.14 * u, dash: [0.8 * u, 0.6 * u] } });
  c.text(k.labels?.stamp ?? 'Place stamp here', { x: W - M - 12 * u, y: M + 4 * u, w: 11 * u, size: 2.4 * u, role: 'label', color: pal.muted, align: 'center', maxLines: 3, name: 'Stamp note' });
  rows(c, { x: bw + 9 * u, y: H * 0.38, w: W - bw - 9 * u - M, h: H * 0.5 }, [
    [k.head, 2.5 * u, 'label', read(pal.accent, [pal.bg]), 'Tagline', 2],
    [k.name, 5.4 * u, FX.grot(), pal.ink, 'Recipient name', 2, 1],
    [k.place, 3 * u, 'body', pal.muted, 'Recipient address', 4, 0.6],
  ]);
}

/* 7 — Civic mail envelope: bold band with check-box mark, "official mail" bar code strip (fictional). */
export function l4EnvCivic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  c.bg(pal.bg);
  const band = H * 0.2;
  c.rect(0, 0, W, band, pal.accent, 'Top band');
  c.rect(0, band, W, 1.1 * u, pal.accent2, 'Band stripe');
  const bs = band * 0.62;
  ink(c, M, (band - bs) / 2, bs, bs, D.ballot(bs), pal.onAccent, 0.55 * u, 'Ballot mark');
  const tt = c.text(k.head ?? 'Official election mail', { x: M + bs + 3 * u, y: 0, w: W * 0.6, size: 6 * u, face: FX.cond(), color: pal.onAccent, upper: true, maxLines: 1, name: 'Band headline' });
  tt.y = (band - tt.h) / 2;
  if (k.labels?.mark) chip(c, k.labels.mark, W - M, band * 0.3, 2.6 * u, pal.onAccent, pal.accent, 'right', 'Notice chip');
  rows(c, { x: M, y: band + 6 * u, w: W * 0.4, h: H * 0.3 }, [
    [k.brand, 3.4 * u, FX.condB(), pal.ink, 'Sender', 2],
    [addr(k), 2.5 * u, 'body', pal.muted, 'Return address', 3, 0.5],
  ], { anchor: 'top' });
  const ws = H * 0.62;
  ink(c, W * 0.16, band + (H - band - ws) / 2 + 4 * u, ws, ws, D.ballot(ws), withAlpha(pal.accent, 0.1), 2.2 * u, 'Ballot watermark');
  // bar code strip (decorative, fictional)
  let d = '';
  let x = 0;
  for (let i = 0; i < 52; i++) { const w = (i * 7) % 3 === 0 ? 0.5 * u : 0.25 * u; const h = i % 2 ? 4 * u : 2.2 * u; d += pp(rectP(x, 4 * u - h, w, h)); x += w + 0.45 * u; }
  c.path(M, H - M - 4 * u, x, 4 * u, d, pal.ink, 'Bar code (decorative)');
  rows(c, { x: W * 0.46, y: band + 10 * u, w: W * 0.47, h: H - band - 18 * u }, [
    [k.labels?.to ?? 'Registered voter', 2.4 * u, 'label', read(pal.accent, [pal.bg]), 'To label', 1],
    [k.name, 6.4 * u, FX.condB(), pal.ink, 'Recipient name', 2, 0.6],
    [k.place, 3.5 * u, 'body', pal.ink, 'Recipient address', 4, 0.5],
    [k.note, 2.4 * u, 'body', pal.muted, 'Note', 2, 1.6],
  ]);
}

/* 8 — Offering / donation envelope: form fields (name, date, amount) and fund check boxes. */
export function l4EnvGiving(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  c.bg(pal.bg);
  const col = pal.accent;
  // left emblem panel
  const pw = W * 0.3;
  c.rect(0, 0, pw, H, pal.bg2, 'Emblem panel');
  c.rect(pw, 0, 0.3 * u, H, col, 'Panel rule');
  const es = 16 * u;
  const motif = k.labels?.art ?? 'dove';
  if (motif === 'dove') c.path((pw - es * 1.3) / 2, H * 0.14, es * 1.3, es, D.dove(es * 1.3, es), col, 'Dove');
  else if (motif === 'candle') ink(c, (pw - es * 0.6) / 2, H * 0.12, es * 0.6, es * 1.1, D.candle(es * 0.6, es * 1.1), col, 0.4 * u, 'Candle');
  else c.path((pw - es) / 2, H * 0.14, es, es, D.heart(es, c.r), col, 'Heart');
  rows(c, { x: M * 0.8, y: H * 0.46, w: pw - M * 1.6, h: H * 0.46 }, [
    [k.brand, 3.6 * u, fx(k.labels?.hf, c.fp.head), pal.ink, 'Organisation', 3],
    [addr(k), 2.4 * u, 'body', pal.muted, 'Address', 3, 0.6],
  ], { align: 'center' });
  // form
  const fx0 = pw + 7 * u, fw = W - fx0 - M;
  const top = rows(c, { x: fx0, y: M, w: fw, h: H * 0.22 }, [
    [k.head, 5.2 * u, fx(k.labels?.hf, c.fp.head), pal.ink, 'Headline', 1],
    [k.sub, 2.6 * u, 'body', pal.muted, 'Subheading', 2, 0.6],
  ], { anchor: 'top' });
  const fields = (k.labels?.fields ?? 'Name|Date|Amount').split('|');
  const fy0 = top.bottom + 5 * u, rowH = 8 * u;
  fields.forEach((fl, i) => {
    const y = fy0 + i * rowH;
    const t = c.text(fl, { x: fx0, y, w: 22 * u, size: 2.6 * u, role: 'label', color: pal.ink, maxLines: 1, name: `Field ${fl}` });
    c.rect(fx0 + 22 * u, y + t.h, fw * 0.6 - 22 * u, 0.15 * u, withAlpha(pal.ink, 0.5), 'Field line');
  });
  // funds checkboxes on the right column
  const funds = k.items?.length ? [] : [];
  void funds;
  const opts = (k.labels?.funds ?? 'General fund|Missions|Building|Food pantry').split('|');
  const ox = fx0 + fw * 0.66, ow = fw * 0.34;
  c.text(k.labels?.fundsLabel ?? 'Please apply to', { x: ox, y: fy0, w: ow, size: 2.4 * u, role: 'label', color: read(col, [pal.bg]), maxLines: 1, name: 'Funds label' });
  opts.slice(0, 4).forEach((o, i) => {
    const y = fy0 + 5 * u + i * 6 * u, s = 3 * u;
    c.rect(ox, y, s, s, { t: 'none' }, 'Check box', { stroke: { c: pal.ink, w: 0.14 * u } });
    c.text(o, { x: ox + s + 1.5 * u, y: y - 0.3 * u, w: ow - s - 1.5 * u, size: 2.5 * u, color: pal.ink, maxLines: 1, name: `Fund ${i + 1}` });
  });
  if (k.note) c.text(k.note, { x: fx0, y: H - M - 3 * u, w: fw, size: 2.4 * u, face: FX.serifIt(), color: pal.muted, maxLines: 1, name: 'Note' });
}
void [foilHi, ellPts, disc, rrect, contrast, issueLine];
