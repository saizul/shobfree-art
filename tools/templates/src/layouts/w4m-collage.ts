/**
 * W4-M photo collages (2–6 drop-in frames, `app.kind='frame'`): square, 4:5, 9:16 and 2:3 adapt. u = 1 % of the short side.
 * labels.photos = comma list of photo themes per slot ('none' = empty frame to drop your own photo), labels.script = '1'
 * sets the headline in the script face.
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as M from './w4m-kit.ts';
import { hintOf, title, scriptHead } from './w4m-kit.ts';

/* 1. Duo: two frames side by side (stacked on tall), seam badge with the date, title band. */
export function m4Duo(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = 1.6 * u, m = F.tall ? 6 * u : 5 * u;
  const bandH = F.tall ? H * 0.28 : F.port ? H * 0.3 : H * 0.28;
  const top = F.tall ? 0 : 0, ph = H - bandH;
  if (F.tall) {
    const hh = (ph - g) / 2;
    M.frame(c, 0, top, W, hh, 'rect', hintOf(k, 0));
    M.frame(c, 0, top + hh + g, W, hh, 'rect', hintOf(k, 1));
  } else {
    const ww = (W - g) / 2;
    M.frame(c, 0, 0, ww, ph, 'rect', hintOf(k, 0));
    M.frame(c, ww + g, 0, ww, ph, 'rect', hintOf(k, 1));
  }
  c.rect(0, ph, W, bandH, pal.bg, 'Title band');
  if (k.labels?.badge) {
    const R = (F.tall ? 9 : 8) * u, cx = W / 2, cy = F.tall ? top + (ph - g) / 2 + g / 2 : ph;
    c.circle(cx, cy, R + 0.8 * u, pal.bg, 'Badge ring');
    c.circle(cx, cy, R, pal.accent, 'Badge');
    M.vc(M.tx(c, k.labels.badge, cx - R * 0.8, 0, R * 1.6, 3 * u, pal.onAccent, { role: 'head', align: 'center', lines: 2, name: 'Badge text' }), cy);
  }
  const y0 = ph + (k.labels?.badge && !F.tall ? 9 * u : 3 * u);
  title(c, k, m, W - 2 * m, y0, H - 3 * u, { bg: pal.bg, head: (F.tall ? 7.5 : 6.5) * u });
}

/* 2. Trio: three tall strips (rows on 9:16) with a centred floating title card. */
export function m4Trio(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.surface);
  const g = 1.2 * u;
  for (let i = 0; i < 3; i++) {
    if (F.tall) { const hh = (H - 2 * g) / 3; M.frame(c, 0, i * (hh + g), W, hh, 'rect', hintOf(k, i)); }
    else { const ww = (W - 2 * g) / 3; M.frame(c, i * (ww + g), 0, ww, H, 'rect', hintOf(k, i)); }
  }
  const cw = W * (F.tall ? 0.78 : 0.66), chMax = H * (F.tall ? 0.26 : 0.34);
  const cx = (W - cw) / 2;
  const card = c.rect(cx, 0, cw, chMax, pal.bg, 'Title card', { radius: 1.2 * u, shadow: { c: M.withAlpha('#000000', 0.22), x: 0, y: 0.8 * u, blur: 3 * u } });
  const inner = c.rect(cx + 1.4 * u, 1.4 * u, cw - 2.8 * u, chMax - 2.8 * u, { t: 'none' }, 'Title card rule', { radius: 0.6 * u, stroke: { c: pal.accent, w: 0.25 * u } });
  const r = title(c, k, cx + 5 * u, cw - 10 * u, 0, chMax - 10 * u, { bg: pal.bg, head: 7 * u, anchor: 'top' });
  const h = r.bottom - r.top + 10 * u;
  const cy = (H - h) / 2;
  card.h = h; card.y = cy; inner.h = h - 2.8 * u; inner.y = cy + 1.4 * u;
  for (const o of c.objs.slice(c.objs.indexOf(inner) + 1)) o.y += cy + 5 * u - r.top;
}

/* 3. Quad: 2×2 grid with gutters and a centre disc holding the title. */
export function m4Quad(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = 2 * u, m = 2 * u;
  const footH = F.sq ? 0 : F.tall ? H * 0.16 : H * 0.12;
  const gw = W - 2 * m, gh = H - 2 * m - footH;
  const cw = (gw - g) / 2, ch = (gh - g) / 2;
  for (let i = 0; i < 4; i++) M.frame(c, m + (i % 2) * (cw + g), m + Math.floor(i / 2) * (ch + g), cw, ch, 'rounded', hintOf(k, i), { radius: 2 * u });
  const R = Math.min(W, gh) * 0.24, cx = W / 2, cy = m + gh / 2;
  c.circle(cx, cy, R + 1.6 * u, pal.bg, 'Disc ring');
  c.circle(cx, cy, R, pal.accent, 'Disc');
  c.circle(cx, cy, R - 1.6 * u, { t: 'none' }, 'Disc rule', { stroke: { c: M.withAlpha(pal.onAccent, 0.6), w: 0.25 * u } });
  M.stack(c, cx - R * 0.74, R * 1.48, cy - R * 0.62, cy + R * 0.62, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (scriptHead(k) ? 8 : 6.4) * u, face: scriptHead(k) ? M.scriptFace(c, k) : M.headFace(c, k), color: pal.onAccent, lines: 3, name: 'Headline', gap: 0.8 },
    { s: k.date, size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Date', gap: 1 },
  ]);
  if (footH) title(c, { ...k, kicker: undefined, head: k.sub ?? k.place, sub: undefined, date: undefined, place: undefined }, 7 * u, W - 14 * u, H - footH - m * 0.5, H - 2 * u, { bg: pal.bg, head: 4 * u, noSub: true });
}

/* 4. Mosaic: one big frame + two small, title strip at the top (bottom on 9:16). */
export function m4Mosaic(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = 1.5 * u, m = 4 * u;
  const tH = F.tall ? H * 0.24 : F.port ? H * 0.24 : H * 0.22;
  const gy = F.tall ? m : tH, gh = H - tH - (F.tall ? m : m) ;
  if (F.tall) {
    const bh = gh * 0.62;
    M.frame(c, m, gy, W - 2 * m, bh, 'rect', hintOf(k, 0));
    const sw = (W - 2 * m - g) / 2;
    M.frame(c, m, gy + bh + g, sw, gh - bh - g, 'rect', hintOf(k, 1));
    M.frame(c, m + sw + g, gy + bh + g, sw, gh - bh - g, 'rect', hintOf(k, 2));
    title(c, k, 7 * u, W - 14 * u, H - tH + 2 * u, H - 3 * u, { bg: pal.bg, head: 7.5 * u, align: 'left' });
  } else {
    const bw = (W - 2 * m) * 0.6;
    M.frame(c, m, gy, bw, gh, 'rect', hintOf(k, 0));
    const sh = (gh - g) / 2;
    M.frame(c, m + bw + g, gy, W - 2 * m - bw - g, sh, 'rect', hintOf(k, 1));
    M.frame(c, m + bw + g, gy + sh + g, W - 2 * m - bw - g, sh, 'rect', hintOf(k, 2));
    c.rect(m, tH * 0.5 - 0.15 * u, 4 * u, 0.3 * u, pal.accent, 'Accent rule');
    title(c, k, m + 6 * u, W - 2 * m - 6 * u, 3 * u, tH - 2.5 * u, { bg: pal.bg, head: 6 * u, align: 'left', lines: 2 });
  }
}

/* 5. Six: 3×2 grid (2×3 on tall) under a header with a big headline and meta line. */
export function m4Six(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const m = 4 * u, g = 1.2 * u;
  const hH = F.sq ? H * 0.26 : F.tall ? H * 0.22 : H * 0.26;
  title(c, k, m + 2 * u, W - 2 * m - 4 * u, 3 * u, hH - 2 * u, { bg: pal.bg2, head: 6.6 * u, lines: 2 });
  const cols = F.tall ? 2 : 3, rows = F.tall ? 3 : 2;
  const cw = (W - 2 * m - (cols - 1) * g) / cols, ch = (H - hH - m - (rows - 1) * g) / rows;
  for (let i = 0; i < 6; i++) M.frame(c, m + (i % cols) * (cw + g), hH + Math.floor(i / cols) * (ch + g), cw, ch, 'rect', hintOf(k, i));
}

/* 6. Scatter: polaroids with tape on a dotted background, handwritten captions + title. */
export function m4Scatter(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H, dots(W, H, 5 * u, 0.35 * u), M.withAlpha(pal.ink, 0.07), 'Dots');
  const n = Math.min(4, Math.max(2, Number(k.labels?.n ?? 3)));
  const tH = F.tall ? H * 0.24 : H * 0.24;
  const area = { x: 0, y: F.tall ? tH : 0, w: W, h: H - tH };
  const spots: [number, number, number][] = n === 2 ? [[0.3, 0.48, -6], [0.7, 0.52, 5]] : n === 3 ? [[0.25, 0.42, -7], [0.72, 0.36, 6], [0.5, 0.72, -2]] : [[0.27, 0.3, -6], [0.73, 0.28, 5], [0.28, 0.72, 4], [0.72, 0.72, -5]];
  const pw = Math.min(W, area.h) * (n === 2 ? 0.46 : n === 3 ? 0.4 : 0.38);
  const caps = (k.items ?? []);
  const face = M.faceOf(k.labels?.cf ?? 'caveat', 400);
  spots.forEach(([fx, fy, rot], i) => {
    const P = M.polaroid(c, area.x + area.w * fx, area.y + area.h * fy, pw, rot, hintOf(k, i), { bottom: pw * 0.22 });
    const tp = M.rotP([area.x + area.w * fx, area.y + area.h * fy - P.h / 2], [area.x + area.w * fx, area.y + area.h * fy], rot);
    M.tape(c, tp[0], tp[1], pw * 0.34, pw * 0.09, rot + (i % 2 ? 8 : -8), i % 2 ? pal.accent2 : pal.accent);
    if (caps[i]) {
      const t = M.tx(c, caps[i], P.capCenter[0] - pw * 0.42, 0, pw * 0.84, pw * 0.085, '#2b2b2b', { face, align: 'center', lines: 1, name: 'Caption' });
      M.vc(t, P.capCenter[1]); t.rot = rot; c.overlapOk.add(t.id);
    }
  });
  if (F.tall) title(c, k, 7 * u, W - 14 * u, 5 * u, tH - 1 * u, { bg: pal.bg, head: 8 * u });
  else title(c, k, 7 * u, W - 14 * u, H - tH + 2 * u, H - 3 * u, { bg: pal.bg2, head: 6.5 * u, lines: 2 });
}

/* 7. Film strip: dark strip with sprocket holes holding 3 (4 on tall) frames; title outside. */
export function m4Film(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const strip = '#1d1b1f', n = F.tall ? 4 : 3;
  const vertical = F.tall || F.port;
  const sp = 3.2 * u, hole = 1.6 * u;
  if (vertical) {
    const sw = W * (F.tall ? 0.62 : 0.5), sx = F.tall ? (W - sw) / 2 : 7 * u, sy = F.tall ? H * 0.2 : 0, sh = F.tall ? H * 0.8 : H;
    c.rect(sx, sy, sw, sh, strip, 'Film strip');
    let d = '';
    for (let y = sy + sp / 2; y < sy + sh - hole; y += sp) d += M.pp(M.rrect(sx + 1.2 * u - sx, y - sy, hole, hole * 1.2, 0.3 * u)) + M.pp(M.rrect(sw - 1.2 * u - hole, y - sy, hole, hole * 1.2, 0.3 * u));
    c.path(sx, sy, sw, sh, d, pal.bg, 'Sprocket holes');
    const fx = sx + 4.4 * u, fw = sw - 8.8 * u, gap = 2 * u, fh = (sh - (n + 1) * gap) / n;
    for (let i = 0; i < n; i++) M.frame(c, fx, sy + gap + i * (fh + gap), fw, fh, 'rect', hintOf(k, i));
    if (F.tall) title(c, k, 7 * u, W - 14 * u, 4 * u, sy - 2 * u, { bg: pal.bg, head: 7 * u });
    else title(c, k, sx + sw + 5 * u, W - sx - sw - 11 * u, 7 * u, H - 7 * u, { bg: pal.bg, head: 6.5 * u, align: 'left', lines: 4 });
  } else {
    const sh = H * 0.42, sy = H * 0.46;
    c.rect(0, sy, W, sh, strip, 'Film strip', { rot: -3 });
    let d = '';
    for (let x = sp / 2; x < W - hole; x += sp) d += M.pp(M.rrect(x, 1.2 * u, hole * 1.2, hole, 0.3 * u)) + M.pp(M.rrect(x, sh - 1.2 * u - hole, hole * 1.2, hole, 0.3 * u));
    c.path(0, sy, W, sh, d, pal.bg, 'Sprocket holes', { rot: -3 });
    const gap = 2 * u, fh = sh - 8.8 * u, fw = (W - (n + 1) * gap) / n;
    const ctr: M.Pt = [W / 2, sy + sh / 2];
    for (let i = 0; i < n; i++) {
      const p = M.rotP([gap + i * (fw + gap) + fw / 2, sy + sh / 2], ctr, -3);
      M.frame(c, p[0] - fw / 2, p[1] - fh / 2, fw, fh, 'rect', hintOf(k, i), { rot: -3 });
    }
    title(c, k, 7 * u, W - 14 * u, 5 * u, sy - 4 * u, { bg: pal.bg, head: 6.8 * u, lines: 2 });
    if (k.labels?.tag) M.tx(c, k.labels.tag, 7 * u, H - 6 * u, W - 14 * u, 2.4 * u, M.mutedOn(c, pal.bg), { role: 'label', align: 'center', lines: 1, name: 'Footer' });
  }
}

/* 8. Bubbles: three circle frames of different sizes, title in the open corner. */
export function m4Bubbles(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W * 0.45, -H * 0.05, W * 0.7, W * 0.7, M.blobD(W * 0.7, W * 0.7, c.r), M.withAlpha(pal.accent2, 0.25), 'Blob');
  const ring = (cx: number, cy: number, r: number, i: number) => {
    c.circle(cx, cy, r + 1.2 * u, '#ffffff', 'Frame ring', { shadow: { c: M.withAlpha('#000000', 0.16), x: 0, y: 0.6 * u, blur: 2 * u } });
    M.frame(c, cx - r, cy - r, 2 * r, 2 * r, 'circle', hintOf(k, i));
  };
  if (F.tall) {
    ring(W * 0.6, H * 0.2, W * 0.32, 0); ring(W * 0.3, H * 0.42, W * 0.22, 1); ring(W * 0.7, H * 0.55, W * 0.17, 2);
    title(c, k, 8 * u, W - 16 * u, H * 0.68, H - 6 * u, { bg: pal.bg, head: 8 * u, align: 'left' });
  } else {
    const s = Math.min(W, H);
    ring(W - s * 0.33, s * 0.34, s * 0.25, 0); ring(W - s * 0.6, H - s * 0.24, s * 0.17, 1); ring(W - s * 0.17, H - s * 0.2, s * 0.13, 2);
    title(c, k, 7 * u, W * 0.4, 7 * u, H * (F.port ? 0.6 : 0.62), { bg: pal.bg, head: 6.4 * u, align: 'left', anchor: 'top' });
  }
}

/* 9. Scrapbook: kraft paper, torn note, taped frames, doodle stars. */
export function m4Scrap(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(160, '#d9c3a0', '#cdb38c'));
  c.path(0, 0, W, H, grain(W, H, c.r, 260, 0.35 * u), M.withAlpha('#6b5435', 0.12), 'Paper grain');
  const s = Math.min(W, H);
  const fr = (cx: number, cy: number, w: number, h: number, rot: number, i: number) => {
    c.rect(cx - w / 2 - 1.4 * u, cy - h / 2 - 1.4 * u, w + 2.8 * u, h + 2.8 * u, '#ffffff', 'Photo border', { rot, shadow: { c: M.withAlpha('#3b2a14', 0.25), x: 0, y: 0.5 * u, blur: 1.6 * u } });
    M.frame(c, cx - w / 2, cy - h / 2, w, h, 'rect', hintOf(k, i), { rot });
    const t = M.rotP([cx, cy - h / 2 - 1.4 * u], [cx, cy], rot);
    M.tape(c, t[0], t[1], w * 0.36, s * 0.04, rot + (i % 2 ? 5 : -6), i % 2 ? '#f3e6a8' : '#bfe0d6');
  };
  let note: { x: number; y: number; w: number; h: number };
  if (F.tall) {
    fr(W * 0.5, H * 0.22, W * 0.74, W * 0.56, -3, 0); fr(W * 0.3, H * 0.5, W * 0.46, W * 0.46, 4, 1); fr(W * 0.72, H * 0.52, W * 0.4, W * 0.5, -5, 2);
    note = { x: 8 * u, y: H * 0.68, w: W - 16 * u, h: H * 0.26 };
  } else if (F.port) {
    fr(W * 0.34, H * 0.24, W * 0.5, W * 0.38, -4, 0); fr(W * 0.72, H * 0.3, W * 0.36, W * 0.44, 5, 1); fr(W * 0.5, H * 0.58, W * 0.54, W * 0.36, -1.5, 2);
    note = { x: 9 * u, y: H * 0.76, w: W - 18 * u, h: H * 0.2 };
  } else {
    fr(W * 0.3, H * 0.3, W * 0.42, H * 0.34, -4, 0); fr(W * 0.74, H * 0.32, W * 0.34, H * 0.4, 5, 1); fr(W * 0.68, H * 0.74, W * 0.42, H * 0.3, -2, 2);
    note = { x: 6 * u, y: H * 0.56, w: W * 0.4, h: H * 0.38 };
  }
  c.path(note.x, note.y, note.w, note.h, M.tornD(note.w, note.h, c.r, 1.4 * u, 2.4 * u), '#fbf8f1', 'Torn note', { rot: F.sq ? 2 : 0, shadow: { c: M.withAlpha('#3b2a14', 0.2), x: 0, y: 0.5 * u, blur: 1.4 * u } });
  title(c, k, note.x + 4 * u, note.w - 8 * u, note.y + 3 * u, note.y + note.h - 4 * u, { bg: '#fbf8f1', head: (F.tall ? 7.5 : 6) * u, ink: '#2e2a26', accent: M.read(pal.accent, '#fbf8f1') });
  const st = 3 * u;
  for (const [x, y] of [[W * 0.9, H * 0.08], [W * 0.08, H * 0.06], [W * 0.92, H * 0.94]] as M.Pt[]) c.path(x - st / 2, y - st / 2, st, st, M.sparkleD(st), pal.accent, 'Doodle star');
}

/* 10. Arches: three arch frames in a row on a pastel field, title above, line below. */
export function m4Arches(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 6 * u, g = 2.4 * u;
  const tH = F.tall ? H * 0.3 : F.port ? H * 0.32 : H * 0.3;
  title(c, { ...k, sub: undefined }, m, W - 2 * m, F.tall ? 8 * u : 4 * u, tH - 2 * u, { bg: pal.bg, head: (F.tall ? 8 : 6.5) * u, lines: 2 });
  const n = F.tall ? 2 : 3;
  const aw = (W - 2 * m - (n - 1) * g) / n, ah = Math.min(aw * 1.7, H - tH - (k.sub ? 16 : 7) * u);
  const ay = tH + 1 * u;
  for (let i = 0; i < n; i++) {
    const x = m + i * (aw + g);
    c.path(x - 0.9 * u, ay - 0.9 * u, aw + 1.8 * u, ah + 1.8 * u, archD(aw + 1.8 * u, ah + 1.8 * u), pal.accent, 'Arch outline');
    M.frame(c, x, ay, aw, ah, 'arch', hintOf(k, i));
  }
  if (F.tall) {
    const y = ay + ah + 4 * u;
    M.frame(c, m, y, W - 2 * m, H - y - (k.sub ? 16 : 6) * u, 'rounded', hintOf(k, 2), { radius: 3 * u });
  }
  if (k.sub) M.vc(M.tx(c, k.sub, m, 0, W - 2 * m, 3 * u, M.mutedOn(c, pal.bg), { align: 'center', lines: 2, name: 'Subheading' }), H - 8 * u);
}

/* 11. Diagonal split: two frames cut by a slanted accent band carrying the headline. */
export function m4Split(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sl = H * (F.tall ? 0.05 : 0.07), bandH = H * (F.tall ? 0.2 : 0.26), mid = H * 0.5;
  const yL = mid - bandH / 2 + sl, yR = mid - bandH / 2 - sl;
  const q = (v: number) => Math.round(v * 1000) / 1000;
  M.frame(c, 0, 0, W, yL, `M0 0H1V${q(yR / yL)}L0 1Z`, hintOf(k, 0));
  const y0 = yR + bandH, h = H - y0;
  M.frame(c, 0, y0, W, h, `M0 ${q((yL + bandH - y0) / h)}L1 0V1H0Z`, hintOf(k, 1));
  c.path(0, yR, W, yL + bandH - yR, M.pp([[0, yL - yR], [W, 0], [W, bandH], [0, yL + bandH - yR]]), pal.accent, 'Slanted band');
  const tw = W * 0.74, n0 = c.objs.length;
  M.stack(c, (W - tw) / 2, tw, mid - bandH * 0.36, mid + bandH * 0.36, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (scriptHead(k) ? 9 : 7.4) * u, face: scriptHead(k) ? M.scriptFace(c, k) : M.headFace(c, k), color: pal.onAccent, lines: 2, name: 'Headline', gap: 0.6 },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 2.4 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Date and place', gap: 1 },
  ]);
  const ang = Math.round(Math.atan2(yR - yL, W) * 1800 / Math.PI) / 10;
  for (const o of c.objs.slice(n0)) { o.rot = ang; c.overlapOk.add(o.id); }
}

/* 12. Photo booth: white strip of 3–4 frames, slightly turned; title + sub beside (below on tall). */
export function m4Booth(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, stripes(W, H, 7 * u), M.withAlpha(pal.onAccent, 0.08), 'Stripes');
  const n = F.tall ? 4 : 3, rot = F.tall ? 0 : -4;
  const sw = F.tall ? W * 0.4 : W * 0.38, pad = sw * 0.08, fw = sw - 2 * pad, fh = fw * 0.82;
  const sh = pad + n * (fh + pad) + sw * 0.16;
  const scx = F.tall ? W / 2 : W * 0.3, scy = F.tall ? 6 * u + sh / 2 : H / 2;
  c.rect(scx - sw / 2, scy - sh / 2, sw, sh, '#fbfaf7', 'Photo strip', { rot, shadow: { c: M.withAlpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 2.6 * u } });
  for (let i = 0; i < n; i++) {
    const p = M.rotP([scx, scy - sh / 2 + pad + i * (fh + pad) + fh / 2], [scx, scy], rot);
    M.frame(c, p[0] - fw / 2, p[1] - fh / 2, fw, fh, 'rect', hintOf(k, i), { rot });
  }
  if (k.labels?.strip) {
    const p = M.rotP([scx, scy + sh / 2 - sw * 0.08], [scx, scy], rot);
    const t = M.tx(c, k.labels.strip, p[0] - fw / 2, 0, fw, Math.max(sw * 0.06, c.minFont), '#3a3a3a', { face: M.faceOf('caveat', 700), align: 'center', lines: 1, name: 'Strip caption' });
    M.vc(t, p[1]); t.rot = rot; c.overlapOk.add(t.id);
  }
  if (F.tall) title(c, k, 8 * u, W - 16 * u, scy + sh / 2 + 5 * u, H - 6 * u, { bg: pal.accent, head: 8 * u, ink: pal.onAccent, accent: pal.onAccent, muted: pal.onAccent });
  else title(c, k, W * 0.56, W * 0.38, 8 * u, H - 8 * u, { bg: pal.accent, head: 6.5 * u, align: 'left', ink: pal.onAccent, accent: pal.onAccent, muted: pal.onAccent, lines: 4 });
}

/* 13. Feature: full-bleed hero frame, two inset frames overlapping its edge, editorial title block. */
export function m4Feature(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const heroH = H * (F.tall ? 0.5 : F.port ? 0.52 : 0.5);
  M.frame(c, 0, 0, W, heroH, 'rect', hintOf(k, 0));
  const sw = W * (F.tall ? 0.4 : 0.26), sh = sw * 1.15, sy = heroH - sh * (F.tall ? 0.45 : 0.68);
  const xs = F.tall ? [6 * u, W - 6 * u - sw] : [W - 2 * sw - 9 * u, W - sw - 5 * u];
  xs.forEach((x, i) => {
    c.rect(x - 1 * u, sy - 1 * u, sw + 2 * u, sh + 2 * u, pal.bg, 'Inset border', { shadow: { c: M.withAlpha('#000000', 0.18), x: 0, y: 0.6 * u, blur: 2 * u } });
    M.frame(c, x, sy, sw, sh, 'rect', hintOf(k, i + 1));
  });
  const ty = sy + sh + 4 * u;
  const tw = W - 14 * u;
  if (k.labels?.issue) {
    const t = c.hug(M.tx(c, k.labels.issue, 7 * u, heroH - 8 * u, W * 0.5, 2.4 * u, '#ffffff', { role: 'label', lines: 1, name: 'Issue tag' }));
    c.rect(t.x - 1.4 * u, t.y - 0.9 * u, t.w + 2.8 * u, t.h + 1.8 * u, '#1b1b1b', 'Issue tag panel', { radius: 0.4 * u });
    c.front(t);
  }
  c.rect(7 * u, ty, 6 * u, 0.5 * u, pal.accent, 'Accent rule');
  title(c, k, 7 * u, tw, ty + 3 * u, H - 6 * u, { bg: pal.bg, head: (F.tall ? 10 : 8.4) * u, align: 'left', anchor: 'middle', lines: 3 });
}

/* 14. Heart: heart-shaped main frame with two small circle frames and a script line. */
export function m4Heart(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, M.confettiD(W, H, c.r, 34, 1.2 * u), M.withAlpha(pal.accent, 0.25), 'Confetti hearts');
  const s = Math.min(W * 0.72, H * (F.tall ? 0.42 : F.port ? 0.52 : 0.58));
  const hx = (W - s) / 2, hy = F.tall ? H * 0.12 : 5 * u;
  c.path(hx - 1.6 * u, hy - 1.6 * u, s + 3.2 * u, s + 3.2 * u, M.pp(M.heartPts((s + 3.2 * u) / 2, (s + 3.2 * u) / 2, s + 3.2 * u, s + 3.2 * u)), '#ffffff', 'Heart border', { shadow: { c: M.withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2.4 * u } });
  M.frame(c, hx, hy, s, s, 'heart', hintOf(k, 0));
  const r = s * 0.16;
  for (const [i, cx, cy] of [[1, hx + s * 0.02, hy + s * 0.86], [2, hx + s * 0.98, hy + s * 0.86]] as [number, number, number][]) {
    c.circle(cx, cy, r + 0.9 * u, '#ffffff', 'Small frame ring');
    M.frame(c, cx - r, cy - r, 2 * r, 2 * r, 'circle', hintOf(k, i));
  }
  title(c, k, 8 * u, W - 16 * u, hy + s + r * 0.4 + 3 * u, H - 5 * u, { bg: pal.bg2, head: (F.tall ? 9 : 7) * u, lines: 2 });
}

/* 15. Postcard collage: bordered photo, mini stamp frame with perforation, postmark, big script place name. */
export function m4Postcard(c: Ctx, k: Copy) {
  const F = M.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const m = 5 * u;
  const ph = H * (F.tall ? 0.56 : F.port ? 0.6 : 0.58);
  c.rect(m, m, W - 2 * m, ph, '#ffffff', 'Postcard', { shadow: { c: M.withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  M.frame(c, m + 2 * u, m + 2 * u, W - 2 * m - 4 * u, ph - 4 * u, 'rect', hintOf(k, 0));
  const ss = Math.min(W, H) * 0.2, sx = W - m - ss - 1 * u, sy = m + ph - ss * 0.6;
  c.path(sx - 1 * u, sy - 1 * u, ss + 2 * u, ss * 1.2 + 2 * u, stampD(ss + 2 * u, ss * 1.2 + 2 * u, 0.9 * u), '#ffffff', 'Stamp', { shadow: { c: M.withAlpha('#000000', 0.2), x: 0, y: 0.4 * u, blur: 1.2 * u } });
  M.frame(c, sx + 0.6 * u, sy + 0.6 * u, ss - 1.2 * u, ss * 1.2 - 1.2 * u, 'rect', hintOf(k, 1));
  const pm = ss * 0.9;
  c.path(sx - pm * 1.9, sy + ss * 0.25, pm * 2.4, pm, M.postmarkD(pm, 0.35 * u), M.withAlpha(M.inkOn(c, pal.bg), 0.5), 'Postmark');
  const y0 = m + ph + 4 * u;
  M.stack(c, m + 2 * u, W - 2 * m - 4 * u, y0, H - 4 * u, [
    { s: k.kicker ?? 'Greetings from', size: 2.8 * u, role: 'label', color: M.acc(c, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 11) * u, face: M.scriptFace(c, k), color: M.inkOn(c, pal.bg), lines: 1, name: 'Headline', gap: 0.4 },
    { s: k.sub, size: 2.8 * u, color: M.mutedOn(c, pal.bg), lines: 3, name: 'Message', gap: 1 },
    { s: k.date, size: 2.4 * u, role: 'label', color: M.inkOn(c, pal.bg), lines: 1, name: 'Date', gap: 1.4 },
  ], { align: F.tall ? 'center' : 'left' });
}

/* ---------------- local art ---------------- */
function dots(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2 + ((Math.round(y / step) % 2) * step) / 2; x < w; x += step) d += M.disc(x, y, r, 8);
  return d;
}
function stripes(w: number, h: number, step: number): string {
  let d = '';
  for (let x = -h; x < w; x += step * 2) d += M.pp([[x, h], [x + step, h], [x + step + h, 0], [x + h, 0]].map(([a, b]) => [Math.max(0, Math.min(w, a!)), b!] as M.Pt));
  return d;
}
function grain(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += M.disc(r() * w, r() * h, s * (0.5 + r()), 6);
  return d;
}
function archD(w: number, h: number): string {
  const pts: M.Pt[] = [[0, h]];
  for (let i = 0; i <= 32; i++) { const a = Math.PI + (i / 32) * Math.PI; pts.push([w / 2 + Math.cos(a) * w / 2, w / 2 + Math.sin(a) * w / 2]); }
  pts.push([w, h]);
  return M.pp(pts);
}
function stampD(w: number, h: number, r: number): string {
  let d = M.pp(M.rectP(0, 0, w, h));
  const holes = (len: number, horiz: boolean, off: number) => {
    const n = Math.max(3, Math.round(len / (r * 2.6)));
    for (let i = 0; i <= n; i++) { const t = (i / n) * len; d += M.hole(M.ellPts(horiz ? t : off, horiz ? off : t, r, r, 0, 12)); }
  };
  holes(w, true, 0); holes(w, true, h); holes(h, false, 0); holes(h, false, w);
  return d;
}
