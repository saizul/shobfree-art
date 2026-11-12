/**
 * W4-D invitations (wedding, birthday, baby shower, graduation, party, corporate). Original compositions.
 * Units: u = 1 % of the short side. Every layout adapts to 5×7 cards, square posts and stories.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { crescent } from '../art.ts';
import * as D from './w4d-kit.ts';

const { pp, hole, ellPts, disc, rectP, withAlpha, mix } = D;

const greens = D.greens;

/** Corner spray (two leafy branches + blooms) anchored at page corner (ox, oy), growing toward (sx, sy). */
function spray(c: Ctx, ox: number, oy: number, sx: number, sy: number, S: number, cols: { leaf: string; leaf2: string; stem: string; a: string; b: string; core: string }) {
  const P = (x: number, y: number): D.Pt => [ox + sx * x * S, oy + sy * y * S];
  const A = D.branch(P(0.04, 0.2), P(1, 0.08), S * 0.07 * sx * sy, 7, S * 0.13, S * 0.055, S * 0.012);
  const B = D.branch(P(0.2, 0.04), P(0.08, 1), -S * 0.07 * sx * sy, 7, S * 0.13, S * 0.055, S * 0.012);
  const C = D.branch(P(0.1, 0.1), P(0.62, 0.55), S * 0.05, 4, S * 0.1, S * 0.045, S * 0.01);
  c.path(0, 0, c.W, c.H, A.stem + B.stem + C.stem, cols.stem, 'Stems');
  c.path(0, 0, c.W, c.H, A.leaves + C.leaves, cols.leaf, 'Leaves');
  c.path(0, 0, c.W, c.H, B.leaves, cols.leaf2, 'Leaves');
  const [ro, ri, rs] = D.rose(...P(0.2, 0.2), S * 0.13);
  const [b1, c1] = D.bloom(...P(0.42, 0.13), S * 0.08, 6, 0.3);
  const [b2, c2] = D.bloom(...P(0.13, 0.42), S * 0.08, 5, 0.1);
  c.path(0, 0, c.W, c.H, ro, cols.b, 'Rose');
  c.path(0, 0, c.W, c.H, ri, mix(cols.b, cols.a, 0.35), 'Rose centre');
  c.path(0, 0, c.W, c.H, rs, cols.a, 'Rose swirl');
  c.path(0, 0, c.W, c.H, b1 + b2, cols.a, 'Blossoms');
  c.path(0, 0, c.W, c.H, c1 + c2 + disc(...P(0.55, 0.24), S * 0.025) + disc(...P(0.26, 0.55), S * 0.025) + disc(...P(0.32, 0.3), S * 0.02), cols.core, 'Buds');
}
const sprayCols = (c: Ctx) => { const g = greens(c.pal.dark); return { ...g, a: c.pal.accent, b: c.pal.dark ? D.lt(c.pal.accent2, 0.2) : c.pal.accent2, core: c.pal.dark ? c.pal.deco : D.dk(c.pal.accent2, 0.15) }; };

/* 1. Botanical frame: thin double frame, flower sprays in two corners, centred script names. */
export function d4FloralFrame(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(k.labels?.flat ? pal.bg : lin(180, pal.bg, pal.bg2));
  D.frameRing(c, 3.5 * u, 0.28 * u, withAlpha(pal.accent, 0.6), 'Frame');
  D.frameRing(c, 5 * u, 0.12 * u, withAlpha(pal.accent, 0.4), 'Frame inner');
  const S = Math.min(W, H) * (F.tall ? 0.5 : 0.44);
  spray(c, 0, 0, 1, 1, S, sprayCols(c));
  spray(c, W, H, -1, -1, S, sprayCols(c));
  const top = F.sq ? H * 0.17 : H * 0.18, bot = F.sq ? H * 0.83 : H * 0.84;
  D.invBlock(c, k, { x: W * 0.17, w: W * 0.66, y0: top, y1: bot, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 9.5 : 11) * u, script: true, divider: true, ctaOutline: true });
}

/* 2. Garden arch: tall arch window (photo or illustrated garden) above (or beside) the text. */
export function d4ArchGarden(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const side = F.sq || F.wide;
  const ax = side ? 6 * u : W * 0.16, aw = side ? W * 0.42 : W * 0.68;
  const ay = side ? 6 * u : 6 * u, ah = side ? H - 12 * u : H * (F.tall ? 0.4 : 0.46);
  const arch = D.pp(D.ellPts(ax + aw / 2, ay + aw / 2, aw / 2, aw / 2, 0, 48, Math.PI, 2 * Math.PI).concat([[ax + aw, ay + ah], [ax, ay + ah]]));
  c.path(ax + 1.6 * u, ay + 1.6 * u, aw, ah, D.pp(D.ellPts(aw / 2, aw / 2, aw / 2, aw / 2, 0, 48, Math.PI, 2 * Math.PI).concat([[aw, ah], [0, ah]])), pal.deco, 'Arch shadow');
  if (k.labels?.photo) {
    const m = Math.min(0.5, (aw / ah) * 0.5), f2 = (v: number) => Math.round(v * 1000) / 1000;
    D.photo(c, ax, ay, aw, ah, `M0 1V${f2(m)}C0 ${f2(m * 0.45)} .22 0 .5 0C.78 0 1 ${f2(m * 0.45)} 1 ${f2(m)}V1Z`, k.labels.photo);
  } else {
    const g = greens(false);
    c.path(0, 0, W, H, arch, lin(180, D.lt(pal.accent2, 0.55), D.lt(pal.accent2, 0.2)), 'Arch sky');
    c.circle(ax + aw * 0.68, ay + aw * 0.45, aw * 0.11, D.lt(pal.accent2, 0.75), 'Sun');
    const hb = ay + ah * 0.6;
    c.path(ax, hb, aw, ay + ah - hb, D.hillsD(aw, ay + ah - hb, 0.4, 0.5), g.leaf, 'Far hills');
    c.path(ax, hb + ah * 0.12, aw, ay + ah - hb - ah * 0.12, D.hillsD(aw, ay + ah - hb - ah * 0.12, 2.1, 0.45), g.leaf2, 'Near hills');
    let stems = '', heads = '';
    for (let i = 0; i < 7; i++) {
      const x = ax + aw * (0.1 + i * 0.13), h = ah * (0.16 + ((i * 37) % 5) * 0.025), y = ay + ah - h;
      stems += D.thick([[x, ay + ah], [x, y]], aw * 0.012, false) + D.pp(D.leafPts(x, y + h * 0.55, -Math.PI / 2 + (i % 2 ? 0.7 : -0.7), h * 0.35, aw * 0.035));
      heads += D.tulip(x, y, aw * 0.07, aw * 0.08);
    }
    c.path(0, 0, W, H, stems, D.dk(g.leaf2, 0.1), 'Flower stems');
    c.path(0, 0, W, H, heads, pal.accent, 'Tulips');
  }
  const t = 0.35 * u;
  c.path(ax - 1.4 * u, ay - 1.4 * u, aw + 2.8 * u, ah + 1.4 * u, D.pp(D.ellPts(aw / 2 + 1.4 * u, aw / 2 + 1.4 * u, aw / 2 + 1.4 * u, aw / 2 + 1.4 * u, 0, 48, Math.PI, 2 * Math.PI).concat([[aw + 2.8 * u, ah + 1.4 * u], [aw + 2.8 * u - t, ah + 1.4 * u]]).concat(D.ellPts(aw / 2 + 1.4 * u, aw / 2 + 1.4 * u, aw / 2 + 1.4 * u - t, aw / 2 + 1.4 * u - t, 0, 48, 2 * Math.PI, Math.PI)).concat([[t, ah + 1.4 * u], [0, ah + 1.4 * u]])), pal.accent, 'Arch outline');
  if (side) D.invBlock(c, k, { x: ax + aw + 6 * u, w: W - ax - aw - 12 * u, y0: 7 * u, y1: H - 7 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: 7.5 * u, script: !!k.labels?.script, divider: true });
  else D.invBlock(c, k, { x: 9 * u, w: W - 18 * u, y0: ay + ah + 4 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.tall ? 10 : 9) * u, script: !!k.labels?.script, divider: true, joinDetails: true });
}

/* 3. Crest: laurel wreath around initials, formal type, double rules. */
export function d4Crest(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  D.frameRing(c, 4 * u, 0.5 * u, pal.accent, 'Frame');
  D.frameRing(c, 6 * u, 0.15 * u, withAlpha(pal.accent, 0.6), 'Frame inner');
  const R = Math.min(W, H) * (F.sq ? 0.12 : 0.15), cx = W / 2, cy = (F.sq ? 9 : 12) * u + R;
  c.path(0, 0, W, H, D.wreathRing(cx, cy, R * 1.12, 26, R * 0.36, R * 0.13, 12, 14), pal.accent, 'Laurel');
  c.path(0, 0, W, H, disc(cx, cy, R * 0.86, 48) + hole(D.ellPts(cx, cy, R * 0.8, R * 0.8, 0, 48)), withAlpha(pal.accent, 0.7), 'Crest ring');
  const mono = k.labels?.mono ?? '';
  const mt = c.text(mono, { x: cx - R * 0.75, y: 0, w: R * 1.5, size: R * 0.62, face: D.scriptFace(c, k), name: 'Monogram', color: pal.ink, align: 'center', maxLines: 1 });
  D.vc(mt, cy);
  D.invBlock(c, k, { x: W * 0.13, w: W * 0.74, y0: cy + R * 1.5 + 2 * u, y1: H - 9 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 6.5 : 8) * u, divider: true, ctaOutline: true });
}

/* 4. Envelope: letter card rising from an envelope, wax seal on the pocket. */
export function d4Envelope(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  const ex = W * 0.08, ew = W * 0.84, ey = H * (F.tall ? 0.62 : 0.6), eh = H - ey - 6 * u;
  const env = D.envelope(ew, eh);
  c.path(ex, ey, ew, eh, env.body, D.dk(pal.accent, 0.12), 'Envelope back');
  const cx0 = W * 0.15, cw = W * 0.7, cy0 = 6 * u, ch = ey + eh * 0.55 - cy0;
  c.rect(cx0, cy0, cw, ch, pal.surface, 'Letter card', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2.4 * u } });
  c.rect(cx0 + 2 * u, cy0 + 2 * u, cw - 4 * u, ch - 4 * u, { t: 'none' }, 'Card border', { stroke: { c: withAlpha(pal.accent, 0.5), w: 0.15 * u } });
  c.path(ex, ey, ew, eh, D.pp([[0, eh * 0.25], [ew / 2, eh * 0.62], [ew, eh * 0.25], [ew, eh], [0, eh]]), pal.accent, 'Envelope pocket');
  c.path(ex, ey, ew, eh, D.thick([[0, eh * 0.25], [ew / 2, eh * 0.62], [ew, eh * 0.25]], 0.25 * u, false), D.dk(pal.accent, 0.2), 'Envelope fold');
  const sr = Math.min(W, H) * 0.07, scx = W / 2, scy = ey + eh * 0.62;
  c.path(scx - sr, scy - sr, 2 * sr, 2 * sr, D.scallopDisc(sr, sr, sr, 13, 0.07), pal.accent2, 'Wax seal');
  c.path(scx - sr * 0.45, scy - sr * 0.4, sr * 0.9, sr * 0.8, D.heart(sr * 0.9, sr * 0.8), D.dk(pal.accent2, 0.25), 'Seal heart');
  D.invBlock(c, k, { x: cx0 + 5 * u, w: cw - 10 * u, y0: cy0 + 5 * u, y1: ey + eh * 0.2, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 8 : 12) * u, sub: (F.sq ? 2.8 : 3.4) * u, detail: (F.sq ? 2.6 : 3) * u, script: true, joinDetails: true, ctaOutline: true });
}

/* 5. Save the date: script title, month calendar with the day circled, names and place. labels: big, ym (YYYY-MM), day. */
export function d4SaveDate(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sf = D.scriptFace(c, k), hf = D.headFace(c, k);
  const M = 8 * u;
  const big = c.text(k.labels?.big ?? 'Save the date', { x: M, y: M, w: W - 2 * M, size: (F.sq ? 10 : 12) * u, face: sf, name: 'Title', color: pal.accent, align: 'center', maxLines: 2 });
  const [yy, mm] = (k.labels?.ym ?? '2027-06').split('-').map(Number) as [number, number];
  const day = Number(k.labels?.day ?? 12);
  const first = new Date(Date.UTC(yy, mm - 1, 1)).getUTCDay(), n = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const gw = F.sq ? W * 0.56 : W - 2 * M - 4 * u, gx = F.sq ? M : (W - gw) / 2, cell = gw / 7;
  const gy = big.y + big.h + 4 * u;
  const mt = c.text(`${months[mm - 1]} ${yy}`, { x: gx, y: gy, w: gw, size: (F.sq ? 3.4 : 4) * u, role: 'label', name: 'Month', color: pal.ink, align: 'center', maxLines: 1 });
  const wy = mt.y + mt.h + 2.4 * u;
  'SMTWTFS'.split('').forEach((d, i) => c.text(d, { x: gx + i * cell, y: wy, w: cell, size: (F.sq ? 2.6 : 3) * u, role: 'label', name: 'Weekday', color: pal.muted, align: 'center', maxLines: 1 }));
  const rowH = cell * (F.sq ? 0.78 : 0.72), y0 = wy + 5.5 * u;
  for (let d = 1; d <= n; d++) {
    const i = first + d - 1, col = i % 7, row = Math.floor(i / 7);
    const x = gx + col * cell, y = y0 + row * rowH;
    if (d === day) {
      c.path(x + cell * 0.08, y - rowH * 0.12, cell * 0.84, rowH * 0.95, D.heart(cell * 0.84, rowH * 0.95), pal.accent, 'Date heart');
    }
    D.vc(c.text(String(d), { x, y: 0, w: cell, size: (F.sq ? 2.8 : 3.6) * u, role: 'num', name: 'Day', color: d === day ? pal.onAccent : pal.ink, align: 'center', maxLines: 1 }), y + rowH * 0.36);
  }
  const rows = Math.ceil((first + n) / 7), gb = y0 + rows * rowH;
  c.line(gx, wy - 1.2 * u, gw, withAlpha(pal.accent, 0.5), 0.12 * u, 'Calendar rule');
  if (F.sq) {
    D.stack(c, gx + gw + 5 * u, W - gx - gw - 5 * u - M, gy, H - M, [
      { s: k.head, size: 6.5 * u, face: hf, color: pal.ink, lines: 3, name: 'Names' },
      { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 4, name: 'Message' },
      { s: k.place, size: 2.6 * u, role: 'label', color: pal.accent, lines: 3, name: 'Venue', gap: 3 },
      { s: k.note, size: 2.4 * u, color: pal.muted, lines: 2, name: 'Note' },
    ], { align: 'left', anchor: 'middle' });
  } else {
    D.stack(c, M, W - 2 * M, gb + 3 * u, H - M, [
      { s: k.head, size: 9 * u, face: hf, color: pal.ink, lines: 2, name: 'Names' },
      { s: k.sub, size: 3.3 * u, color: pal.muted, lines: 3, name: 'Message' },
      { s: k.place, size: 3 * u, role: 'label', color: pal.accent, lines: 2, name: 'Venue', gap: 2.6 },
      { s: k.note, size: 2.9 * u, color: pal.muted, lines: 2, name: 'Note' },
    ], { anchor: 'middle' });
  }
}

/* 6. Timeline: event program with times on a vertical line. items: "time|title|detail". */
export function d4Timeline(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 8 * u;
  c.rect(0, 0, W, 2.2 * u, pal.accent, 'Top band');
  const hb = D.stack(c, M, W - 2 * M, M, H * (F.sq ? 0.3 : 0.3), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 7.5 : 9) * u, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.ink, lines: 2, name: 'Headline' },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 2.7 * u, color: pal.muted, lines: 2, name: 'Date and venue' },
  ], { anchor: 'middle' });
  const rows = (k.items ?? []).map(D.parts);
  const y0 = hb.bottom + 5 * u, y1 = H - (k.cta ? 13 : 7) * u;
  const lx = W * (F.sq ? 0.3 : 0.32);
  c.fitStack((s) => {
    const out: Obj[] = [];
    let y = 0;
    rows.forEach(([t, title, det], i) => {
      const big = F.sq ? 1 : 1.2;
      const tt = c.text(t ?? '', { x: M, y, w: lx - M - 5 * u, size: 3.2 * big * u * s, role: 'num', name: 'Time', color: pal.accent, align: 'right', maxLines: 1 });
      const ht = c.text(title ?? '', { x: lx + 5 * u, y, w: W - lx - 5 * u - M, size: 3.4 * big * u * s, role: 'head', name: 'Item', color: pal.ink, maxLines: 2 });
      out.push(tt, ht);
      out.push(c.circle(lx, y + ht.h * 0.45, 1.3 * u, i === 0 ? pal.accent : pal.surface, 'Timeline dot', { stroke: { c: pal.accent, w: 0.35 * u } }));
      let b = ht.y + ht.h;
      if (det) { const dt = c.text(det, { x: lx + 5 * u, y: b + 0.6 * u, w: W - lx - 5 * u - M, size: 2.5 * big * u * Math.max(s, 0.9), name: 'Detail', color: pal.muted, maxLines: 2 }); out.push(dt); b = dt.y + dt.h; }
      y = b + 4.5 * big * u * s;
    });
    return [out];
  }, { y0, y1, gap: () => 0, anchor: 'middle' });
  const dots = c.page.objects.filter((o) => o.name === 'Timeline dot');
  if (dots.length > 1) {
    const a = dots[0]!, b = dots[dots.length - 1]!;
    const line = c.rect(lx - 0.15 * u, a.y + a.h / 2, 0.3 * u, b.y - a.y, withAlpha(pal.accent, 0.5), 'Timeline line');
    c.drop(line); c.page.objects.splice(c.page.objects.indexOf(a), 0, line);
  }
  if (k.cta) D.rsvp(c, k.cta, W / 2, H - 10.5 * u, 2.6 * u, pal.accent, pal.onAccent);
}

/* 7. Big age: huge number with a balloon cluster, confetti and the invitation text. labels.age */
export function d4BigAge(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(170, pal.bg, pal.bg2));
  const age = k.labels?.age ?? '30';
  const nh = H * (F.tall ? 0.3 : F.sq ? 0.36 : 0.32);
  c.path(0, 0, W, H * 0.5, D.confettiD(W, H * 0.5, c.r, 26, 2.2 * u), withAlpha(pal.accent2, 0.7), 'Confetti');
  const cols = [pal.accent, pal.accent2, D.lt(pal.accent, 0.35)];
  const bw = Math.min(W, H) * 0.14;
  [[0.1, 0.06, 0], [0.2, 0.0, 1], [0.76, 0.03, 2], [0.86, 0.09, 0]].forEach(([fx, fy, ci], i) => {
    const b = D.balloon(bw, bw * 2.4, 0.25 * u, i);
    const x = W * fx! - bw / 2, y = H * fy! + 3 * u;
    c.path(x, y, bw, bw * 2.4, b.string, withAlpha(pal.ink, 0.35), 'Balloon string');
    c.path(x, y, bw, bw * 2.4, b.balloon, cols[ci!]!, 'Balloon');
    c.path(x, y, bw, bw * 2.4, b.shine, withAlpha('#ffffff', 0.45), 'Balloon shine');
  });
  const num = c.text(age, { x: W * 0.12, y: 5 * u, w: W * 0.76, size: nh, face: D.headFace(c, k), name: 'Age', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  c.hug(num);
  num.x = (W - num.w) / 2;
  D.invBlock(c, k, { x: 9 * u, w: W - 18 * u, y0: num.y + num.h + 2 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 7 : 8.5) * u, script: !!k.labels?.script, joinDetails: true });
}

/* 8. Balloon arch: a garland of balloons arching over the text, legs down both sides. */
export function d4BalloonArch(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cx = W / 2, R = W * 0.42, ry = F.sq ? H * 0.36 : R * 1.05, cy = 5 * u + ry, legEnd = F.sq ? H - 5 * u : cy + H * 0.3;
  const cols = [pal.accent, pal.accent2, D.lt(pal.accent, 0.4), pal.deco];
  const r = c.r;
  const balls: string[] = ['', '', '', ''];
  let shine = '';
  const add = (x: number, y: number, i: number) => {
    const rr = (3 + r() * 2.4) * u;
    balls[i % 4] += disc(x, y, rr, 26);
    if (i % 3 === 0) shine += D.pp(D.ellPts(x - rr * 0.4, y - rr * 0.4, rr * 0.16, rr * 0.28, 0.6, 12));
  };
  let i = 0;
  for (let j = 0; j <= 36; j++, i++) { const a = Math.PI + (j / 36) * Math.PI, jit = (r() - 0.5) * 2.4 * u; add(cx + Math.cos(a) * (R + jit), cy + Math.sin(a) * (ry + jit), i); }
  const legN = Math.max(2, Math.round((legEnd - cy) / (4.6 * u)));
  for (const sx of [-1, 1]) for (let j = 1; j <= legN; j++, i++) add(cx + sx * (R + (r() - 0.5) * 2 * u), cy + j * ((legEnd - cy) / legN), i);
  balls.forEach((d, n) => c.path(0, 0, W, H, d, cols[n]!, 'Balloons'));
  c.path(0, 0, W, H, shine, withAlpha('#ffffff', 0.5), 'Balloon shine');
  D.invBlock(c, k, { x: cx - R + 9 * u, w: 2 * R - 18 * u, y0: cy - ry + 11 * u, y1: F.sq ? H - 6 * u : legEnd - 2 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 7.5 : 11) * u, sub: (F.sq ? 2.7 : 3.2) * u, detail: (F.sq ? 2.5 : 2.9) * u, script: !!k.labels?.script, joinDetails: true });
  if (!F.sq && k.labels?.foot) c.text(k.labels.foot, { x: 8 * u, y: H - 9 * u, w: W - 16 * u, size: 2.6 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 2 });
}

/* 9. Ticket invitation: a big admission ticket on a patterned background, tear line and barcode stub. */
export function d4InvTicket(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, D.knit(W, H * 0.06, 'diamond', 6 * u), withAlpha(pal.onAccent, 0.12), 'Pattern');
  for (let i = 1; i < 16; i++) c.path(0, i * H * 0.07, W, H * 0.06, D.knit(W, H * 0.06, i % 2 ? 'dots' : 'diamond', 6 * u), withAlpha(pal.onAccent, 0.12), 'Pattern');
  const tx = W * 0.1, tw = W * 0.8, ty = 7 * u, th = H - 14 * u, cutY = ty + th * (F.sq ? 0.7 : 0.72);
  c.rect(tx, ty, tw, th, pal.surface, 'Ticket', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: u, blur: 3 * u } });
  c.circle(tx, cutY, 3 * u, pal.accent, 'Notch');
  c.circle(tx + tw, cutY, 3 * u, pal.accent, 'Notch');
  c.path(tx + 4 * u, cutY - 0.15 * u, tw - 8 * u, 0.3 * u, D.dashH(tw - 8 * u, 0.3 * u, 1.6 * u, 1.2 * u), withAlpha(pal.ink, 0.4), 'Tear line');
  c.rect(tx + 3 * u, ty + 3 * u, tw - 6 * u, cutY - ty - 6 * u, { t: 'none' }, 'Ticket border', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.2 * u, dash: [u, 0.7 * u] } });
  D.stack(c, tx + 7 * u, tw - 14 * u, ty + 6 * u, cutY - 6 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 8 : 10) * u, face: D.headFace(c, k), color: pal.ink, lines: 3, name: 'Headline', mark: pal.accent },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Message' },
    k.cta && ((kk: number) => D.rsvp(c, k.cta, W / 2, 0, 2.5 * u * Math.max(kk, 0.9), pal.accent, pal.onAccent)),
  ], { anchor: 'middle' });
  const cols = [['Date', k.date], ['Time', k.time], ['Place', k.place]].filter((x) => x[1]) as [string, string][];
  const sx = tx + 6 * u, sw = tw - 12 * u - (F.sq ? 0 : 0), cw = sw / Math.max(cols.length, 1);
  const sy = cutY + 4 * u, sh = ty + th - sy - 4 * u;
  cols.forEach(([l, v], i) => {
    const lt = c.text(l, { x: sx + i * cw, y: sy, w: cw - 2 * u, size: 2.2 * u, role: 'label', name: 'Stub label', color: pal.accent, align: 'center', maxLines: 1 });
    c.text(v, { x: sx + i * cw, y: lt.y + lt.h + 0.8 * u, w: cw - 2 * u, size: 2.6 * u, role: 'head', name: 'Stub value', color: pal.ink, align: 'center', maxLines: 2, maxH: sh * 0.55 });
  });
  const bh = Math.min(sh * 0.3, 6 * u);
  c.path(W / 2 - tw * 0.25, ty + th - 4 * u - bh, tw * 0.5, bh, D.barcodeD(tw * 0.5, bh, c.r), withAlpha(pal.ink, 0.8), 'Barcode');
}

/* 10. Confetti poster: bold stacked headline, confetti field, streamers and a details band. */
export function d4Confetti(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const rows = D.details(k, 3);
  const bandH = rows.length ? (F.sq ? H * 0.2 : H * 0.18) : 0;
  const big = F.sq ? 1 : 1.25;
  const st = D.stack(c, 8 * u, W - 16 * u, H * 0.14, H - bandH - 5 * u, [
    { s: k.kicker, size: 3 * u * big, role: 'label', color: D.read(pal.accent, [pal.bg]), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 13 : 16) * u, face: D.headFace(c, k), color: pal.ink, lines: 4, name: 'Headline', mark: pal.accent, upper: !!k.labels?.upper, lineH: 0.95 },
    { s: k.sub, size: 3.2 * u * big, color: pal.muted, lines: 3, name: 'Message', gap: 3 },
  ], { anchor: 'middle' });
  const avoid = { x: 6 * u, y: st.top - 3 * u, w: W - 12 * u, h: st.bottom - st.top + 6 * u };
  const deco = [
    c.path(0, 0, W, H - bandH, D.confettiD(W, H - bandH, c.r, 60, 3 * u, avoid), pal.accent2, 'Confetti'),
    c.path(0, 0, W, H - bandH, D.confettiD(W, H - bandH, c.r, 30, 2.6 * u, avoid), withAlpha(pal.accent, 0.8), 'Confetti'),
    ...(avoid.y > 12 * u ? [c.path(-2 * u, 3 * u, W * 0.36, 8 * u, D.streamer(W * 0.36, 8 * u, 0.9 * u, 1.6), pal.accent, 'Streamer'), c.path(W * 0.66, 3 * u, W * 0.34, 8 * u, D.streamer(W * 0.34, 8 * u, 0.9 * u, 1.4, 1), pal.accent2, 'Streamer')] : []),
  ];
  for (const o of deco.reverse()) { c.drop(o); c.page.objects.unshift(o); }
  if (rows.length) c.rect(0, H - bandH, W, bandH, pal.accent, 'Details band');
  const cw = (W - 12 * u) / Math.max(rows.length, 1);
  rows.forEach((r, i) => {
    const x = 6 * u + i * cw;
    c.icon(r.icon, x + cw / 2 - 2 * u, H - bandH + bandH * 0.18, 4 * u, pal.onAccent, 'Detail icon');
    c.text(r.text, { x: x + u, y: H - bandH + bandH * 0.18 + 5.4 * u, w: cw - 2 * u, size: 2.8 * u, name: 'Detail', color: pal.onAccent, align: 'center', maxLines: 2, maxH: bandH * 0.5 });
  });
}

/* 11. Baby mobile: hanging clouds, moon and stars above soft text. */
export function d4BabyMobile(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.5, D.starField(W, H * 0.5, c.r, 22, 2.4 * u), withAlpha(pal.accent2, 0.8), 'Twinkles');
  const barY = 6 * u;
  c.rect(W * 0.15, barY, W * 0.7, 0.5 * u, D.dk(pal.deco, 0.15), 'Mobile bar', { radius: 0.25 * u });
  const s = Math.min(W, H) * (F.sq ? 0.13 : 0.16), hang = H * (F.sq ? 0.2 : F.tall ? 0.2 : 0.22);
  const xs = [0.22, 0.4, 0.6, 0.78];
  const kinds = k.labels?.mobile?.split(',') ?? ['cloud', 'moon', 'star', 'heart'];
  xs.forEach((fx, i) => {
    const x = W * fx, len = hang * (0.55 + ((i * 7) % 3) * 0.22);
    c.rect(x - 0.1 * u, barY, 0.2 * u, len, withAlpha(pal.ink, 0.35), 'Mobile string');
    const kind = kinds[i % kinds.length];
    const y = barY + len;
    if (kind === 'cloud') c.path(x - s * 0.6, y, s * 1.2, s * 0.7, D.cloudD(s * 1.2, s * 0.7), pal.surface, 'Cloud', { stroke: { c: pal.deco, w: 0.3 * u } });
    else if (kind === 'moon') c.path(x - s * 0.45, y, s * 0.9, s * 0.9, crescent(s * 0.9, s * 0.9, 0.42, -30), pal.accent2, 'Moon');
    else if (kind === 'star') c.path(x - s * 0.42, y, s * 0.84, s * 0.84, D.pp(D.starPts(s * 0.42, s * 0.42, s * 0.42, 5, 0.48)), pal.accent, 'Star');
    else if (kind === 'heart') c.path(x - s * 0.38, y, s * 0.76, s * 0.7, D.heart(s * 0.76, s * 0.7), pal.accent, 'Heart');
    else if (kind === 'onesie') c.path(x - s * 0.42, y, s * 0.84, s * 0.84, D.onesie(s * 0.84, s * 0.84), pal.accent, 'Onesie');
    else { const rt = D.rattle(s * 0.6, s * 1.1); c.path(x - s * 0.3, y, s * 0.6, s * 1.1, rt.handle, D.dk(pal.deco, 0.2), 'Rattle handle'); c.path(x - s * 0.3, y, s * 0.6, s * 1.1, rt.head, pal.accent2, 'Rattle'); }
  });
  const top = barY + hang * 1.25 + s * 1.1;
  c.path(0, H * 0.86, W, H * 0.14, D.cloudD(W * 0.5, H * 0.14), withAlpha(pal.surface, 0.9), 'Ground cloud');
  c.path(W * 0.45, H * 0.88, W * 0.55, H * 0.12, D.cloudD(W * 0.55, H * 0.12), withAlpha(pal.deco, 0.6), 'Ground cloud');
  D.invBlock(c, k, { x: 9 * u, w: W - 18 * u, y0: top, y1: H * 0.86, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 8 : 12) * u, sub: (F.sq ? 2.8 : 3.3) * u, detail: (F.sq ? 2.6 : 3) * u, script: !!k.labels?.script, joinDetails: true });
}

/* 12. Graduation: diagonal band, tilted mortarboard, outlined year, left-aligned text. labels.year */
export function d4GradCap(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bl = H * (F.sq ? 0.46 : 0.42), br = H * (F.sq ? 0.3 : 0.28);
  c.path(0, 0, W, H, D.pp([[0, bl], [W, br], [W, br + 2.2 * u], [0, bl + 2.2 * u]]), pal.accent2, 'Accent stripe');
  c.path(0, 0, W, H, D.pp([[0, 0], [W, 0], [W, br], [0, bl]]), pal.accent, 'Diagonal band');
  const s = Math.min(W, H) * (F.sq ? 0.34 : 0.42), mx = W - s - 5 * u, my = (F.sq ? 4 : 8) * u;
  const mb = D.mortarboard(s, s * 0.8);
  c.path(mx, my + s * 0.04, s, s * 0.8, mb.cap, D.dk(pal.ink, 0.1), 'Cap', { rot: -8 });
  c.path(mx, my, s, s * 0.8, mb.board, pal.ink, 'Mortarboard', { rot: -8 });
  c.path(mx, my, s, s * 0.8, mb.tassel, pal.accent2, 'Tassel', { rot: -8 });
  const year = k.labels?.year ?? '2027';
  const yt = c.text(year, { x: 6 * u, y: (F.sq ? 6 : 9) * u, w: W - s - 14 * u, size: (F.sq ? 16 : 18) * u, face: D.headFace(c, k), name: 'Year', color: pal.onAccent, maxLines: 1, lineH: 1 });
  void yt;
  D.invBlock(c, k, { x: 8 * u, w: W - 16 * u, y0: bl + 7 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 7 : 10) * u, sub: (F.sq ? 2.8 : 3.3) * u, detail: (F.sq ? 2.6 : 3) * u, align: 'left', anchor: 'middle', script: !!k.labels?.script });
}

/* 13. Disco night: light beams, hanging disco ball, sparkles; light text on dark. */
export function d4Disco(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.25, 0.9, pal.bg2, pal.bg));
  const bx = W / 2, by = H * (F.sq ? 0.24 : 0.2);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI / 2 + (i - 3) * 0.32, L = Math.hypot(W, H);
    c.path(0, 0, W, H, D.pp([[bx, by], [bx + Math.cos(a - 0.06) * L, by + Math.sin(a - 0.06) * L], [bx + Math.cos(a + 0.06) * L, by + Math.sin(a + 0.06) * L]]), withAlpha(i % 2 ? pal.accent : pal.accent2, 0.1), 'Light beam');
  }
  const s = Math.min(W, H) * (F.sq ? 0.3 : 0.34);
  const db = D.disco(s, by + s * 0.5);
  c.path(bx - s / 2, 0, s, by + s * 0.5, db.string, withAlpha(pal.ink, 0.5), 'Ball string');
  c.path(bx - s / 2, 0, s, by + s * 0.5, db.ball, D.dk(pal.surface, 0.1), 'Disco ball');
  c.path(bx - s / 2, 0, s, by + s * 0.5, db.tilesA, withAlpha(pal.ink, 0.85), 'Mirror tiles');
  c.path(bx - s / 2, 0, s, by + s * 0.5, db.tilesB, withAlpha(pal.muted, 0.55), 'Mirror tiles');
  c.path(bx - s / 2, 0, s, by + s * 0.5, db.cap, pal.accent2, 'Ball cap');
  c.path(0, 0, W, H, D.pp(D.starPts(bx - s * 0.28, by - s * 0.05, s * 0.1, 4, 0.25)) + D.pp(D.starPts(bx + s * 0.6, by + s * 0.35, s * 0.07, 4, 0.25)) + D.pp(D.starPts(bx - s * 0.7, by + s * 0.45, s * 0.05, 4, 0.25)), pal.ink, 'Sparkles');
  D.invBlock(c, k, { x: 8 * u, w: W - 16 * u, y0: by + s * 0.55 + 3 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 8 : 10) * u, script: !!k.labels?.script, joinDetails: true });
}

/* 14. Corporate split: colour panel with a geometric pattern + headline, agenda rows, details with icons. items "time|title" */
export function d4CorpSplit(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ph = H * (F.sq ? 0.44 : 0.4), M = 8 * u;
  c.rect(0, 0, W, ph, pal.accent, 'Header panel');
  let pat = '';
  const g = 6 * u;
  for (let y = g; y < ph; y += g) for (let x = W * 0.55; x < W; x += g) pat += disc(x, y, 0.5 * u, 10);
  c.path(0, 0, W, ph, pat, withAlpha(pal.onAccent, 0.3), 'Dot grid');
  c.path(W * 0.62, ph * 0.25, W * 0.5, W * 0.5, disc(W * 0.25, W * 0.25, W * 0.25, 48) + hole(D.ellPts(W * 0.25, W * 0.25, W * 0.2, W * 0.2, 0, 48)), withAlpha(pal.onAccent, 0.18), 'Ring');
  D.stack(c, M, W * 0.72, M, ph - 4 * u, [
    { s: k.brand, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker', gap: 4 },
    { s: k.head, size: (F.sq ? 7.5 : 8.5) * u, face: D.headFace(c, k), color: pal.onAccent, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.9 * u, color: pal.onAccent, lines: 3, name: 'Message' },
  ], { align: 'left', anchor: 'bottom' });
  const rows = (k.items ?? []).map(D.parts);
  const det = D.details(k, 3);
  const y0 = ph + 5 * u, y1 = H - (k.cta ? 13 : 6) * u;
  const big = F.sq ? 1 : 1.15;
  c.fitStack((s) => {
    const out: (Obj | Obj[])[] = [];
    if (rows.length) out.push(c.text(k.labels?.agenda ?? 'Agenda', { x: M, y: 0, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Agenda label', color: pal.accent, maxLines: 1 }));
    for (const [t, title] of rows) {
      const tt = c.text(t ?? '', { x: M, y: 0, w: 16 * u, size: 2.8 * big * u * s, role: 'num', name: 'Time', color: pal.ink, maxLines: 1 });
      const it = c.text(title ?? '', { x: M + 18 * u, y: 0, w: W - 2 * M - 18 * u, size: 2.8 * big * u * s, name: 'Agenda item', color: pal.ink, maxLines: 2 });
      tt.y = it.y;
      const rule = c.line(M, it.y + it.h + 1.2 * u * s, W - 2 * M, withAlpha(pal.ink, 0.12), 0.1 * u, 'Row rule');
      out.push([tt, it, rule]);
    }
    det.forEach((r) => {
      const sz = 2.7 * big * u * s, d = sz * 1.5;
      const disc0 = c.circle(M + d / 2, d / 2, d / 2, D.lt(pal.accent, 0.82), 'Icon disc');
      const ic = c.icon(r.icon, M + d * 0.2, d * 0.2, d * 0.6, pal.accent, 'Detail icon');
      const t = D.vc(c.text(r.text, { x: M + d + 2 * u, y: 0, w: W - 2 * M - d - 2 * u, size: sz, name: 'Detail', color: pal.ink, maxLines: 1 }), d / 2);
      out.push([disc0, ic, t]);
    });
    return out;
  }, { y0, y1, gap: () => 2.4 * u, anchor: 'middle' });
  if (k.cta) D.rsvp(c, k.cta, M, H - 10 * u, 2.5 * u, pal.accent, pal.onAccent, false, 'left');
}

/* 15. Photo wave: photo on top with a wavy lower edge, text block below, small script accent. */
export function d4PhotoWave(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ph = H * (F.sq ? 0.5 : F.tall ? 0.46 : 0.5);
  D.photo(c, 0, 0, W, ph, 'none', k.labels?.photo);
  const pts: D.Pt[] = [[0, ph], [0, ph - 4 * u]];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([t * W, ph - 4 * u + Math.sin(t * Math.PI * 2.5) * 2.6 * u]); }
  pts.push([W, ph], [W, ph + 1]);
  c.path(0, ph - 8 * u, W, 9 * u, D.pp(pts.map(([x, y]) => [x, y - (ph - 8 * u)] as D.Pt)), pal.bg, 'Wave edge');
  D.invBlock(c, k, { x: 9 * u, w: W - 18 * u, y0: ph + 3 * u, y1: H - 6 * u, ink: pal.ink, muted: pal.muted, accent: pal.accent, head: (F.sq ? 7 : 9) * u, script: !!k.labels?.script, joinDetails: true });
}
