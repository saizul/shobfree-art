/**
 * W4-B commerce & lifestyle posts (square / portrait; most adapt to story and pin sizes).
 * Original compositions. u = 1 % of the short side.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill, iconRow } from './common.ts';
import * as S from './social3kit.ts';
import * as K2 from './social2kit.ts';
import * as B from './w4bkit.ts';
import { quoteMarks } from '../art.ts';

/* 1. Product hero: headline on top, arched product photo, seal price sticker, CTA. */
export function b4ProductHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.circle(W / 2, H * 0.66, W * 0.44, pal.deco, 'Backdrop circle');
  B.brand(c, k.brand, M, M, 2.6 * u, pal.ink, pal.accent);
  if (k.kicker) pill(c, k.kicker, { x: W - M, y: M - 1 * u, size: 2.4 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Kicker' });
  const hy1 = H * (B.tall(c) ? 0.27 : 0.31);
  const hb = B.lines(c, M, W - 2 * M, M + 6 * u, hy1, [
    { s: k.head, size: 8 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u });
  const pw = W * 0.56, py = hb.bottom + 4 * u;
  const phh = Math.min(pw * 1.3, H - (k.web ? 20 : 15) * u - py);
  const px = (W - pw) / 2;
  c.path(px + 1.6 * u, py + 1.6 * u, pw, phh, B.archD(pw, phh), pal.accent2, 'Photo shadow');
  B.ph(c, px, py, pw, phh, B.archMask(pw, phh), k.labels?.photo);
  if (k.price) B.priceBadge(c, px + pw - 1 * u, py + Math.min(phh * 0.2, 10 * u), 11 * u, { price: k.price, label: k.off, old: k.old, bg: pal.accent, fg: pal.onAccent, seal: true });
  const by = H - (k.web ? 15.5 : 10.5) * u;
  B.cta(c, k.cta, W / 2, by, 2.8 * u, pal.ink, pal.bg, 'center');
  if (k.web) c.text(k.web, { x: M, y: H - 6.4 * u, w: W - 2 * M, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'center', maxLines: 1 });
}

/* 2. New arrival editorial: giant background word, offset framed photo, text column. */
export function b4NewArrival(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const word = k.labels?.word ?? 'NEW';
  const big = c.text(word, { x: 2 * u, y: t ? 2 * u : 1 * u, w: W - 4 * u, size: 40 * u, role: 'head', name: 'Background word', color: pal.accent, maxLines: 1, lineH: 0.9, align: t ? 'center' : 'left' });
  c.overlapOk.add(big.id);
  const px = t ? M + 6 * u : W * 0.44, pw = t ? W - 2 * M - 6 * u : W * 0.5;
  const py = big.y + big.h + 2 * u, phh = t ? H * (H > W * 1.5 ? 0.42 : 0.34) : H * 0.8 - py;
  c.rect(px + 2.2 * u, py + 2.2 * u, pw, phh, { t: 'none' }, 'Photo frame', { stroke: { c: pal.accent, w: 0.5 * u } });
  B.ph(c, px, py, pw, phh, 'none', k.labels?.photo, { shadow: B.soft(c, 0.18, 1, 4) });
  const x = M, w = t ? W - 2 * M : W * 0.44 - M - 4 * u;
  const y0 = t ? py + phh + 6 * u : H * 0.3, y1 = t ? H - 12 * u : H - 14 * u;
  B.lines(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: pal.ink, lines: 4, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 4, name: 'Subheading' },
    { s: k.price, size: 4.4 * u, role: 'num', color: pal.ink, lines: 1, name: 'Price' },
  ], { anchor: t ? 'top' : 'middle', gap: 2 * u });
  if (k.cta) {
    const ct = c.text(k.cta + '  →', { x, y: H - 10 * u, w, size: 2.8 * u, role: 'label', name: 'Call to action', color: pal.ink, maxLines: 1 });
    c.hug(ct);
    c.line(ct.x, ct.y + ct.h + 0.8 * u, ct.w, pal.accent, 0.3 * u, 'Link underline');
  }
  B.brand(c, k.brand, W - M, H - 10 * u, 2.4 * u, pal.muted, pal.accent, 'right', W * 0.4, 'diamond');
}

/* 3. Ingredient callouts around a round product photo (beauty / food). */
export function b4Callouts(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(rad(0.5, 0.55, 0.8, pal.bg, pal.bg2));
  const t = H > W * 1.5;
  const hb = B.lines(c, M, W - 2 * M, M, H * (t ? 0.2 : 0.22), [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.5 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u });
  const items = B.rows(k).slice(0, 4);
  const icons = k.icons ?? [];
  const R = t ? W * 0.3 : Math.min(W * 0.2, (H - hb.bottom - 22 * u) / 2);
  const cx = W / 2, cy = t ? hb.bottom + 4 * u + R : hb.bottom + 4 * u + R + 2 * u;
  c.circle(cx, cy, R + 2.4 * u, { t: 'none' }, 'Photo ring', { stroke: { c: pal.accent, w: 0.35 * u, dash: [1 * u, 1 * u] } });
  B.ph(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k.labels?.photo);
  if (!t) {
    const colW = (W - 2 * R - 2 * M - 12 * u) / 2;
    items.forEach(([name, desc], i) => {
      const left = i % 2 === 0, row = Math.floor(i / 2);
      const yy = cy - R * 0.55 + row * R * 1.1;
      const x = left ? M : W - M - colW;
      const ic = icons[i] ?? 'lucide:leaf';
      const ix = left ? x + colW - 6 * u : x;
      c.circle(ix + 3 * u, yy, 3 * u, pal.accent, 'Icon disc');
      c.icon(ic, ix + 1.4 * u, yy - 1.6 * u, 3.2 * u, pal.onAccent, 'Callout icon');
      const tx = left ? x : x;
      const al = left ? 'right' : 'left';
      const nm = c.text(name, { x: tx, y: yy + 4.2 * u, w: colW, size: 3 * u, role: 'head', name: 'Callout title', color: pal.ink, align: al, maxLines: 2 });
      if (desc) c.text(desc, { x: tx, y: nm.y + nm.h + 0.6 * u, w: colW, size: 2.3 * u, name: 'Callout text', color: pal.muted, align: al, maxLines: 3 });
      const lx0 = left ? ix + 6 * u : cx + R + 2.4 * u, lx1 = left ? cx - R - 2.4 * u : ix;
      if (lx1 > lx0) c.line(lx0, yy, lx1 - lx0, pal.accent, 0.2 * u, 'Callout line');
    });
  } else {
    const gy = cy + R + 6 * u, gw = (W - 2 * M - 4 * u) / 2, gh = (H - 14 * u - gy - 3 * u) / 2;
    items.forEach(([name, desc], i) => {
      const x = M + (i % 2) * (gw + 4 * u), y = gy + Math.floor(i / 2) * (gh + 3 * u);
      c.rect(x, y, gw, gh, pal.surface, 'Callout card', { radius: 2.5 * u });
      c.circle(x + 6 * u, y + 6 * u, 3.2 * u, pal.accent, 'Icon disc');
      c.icon(icons[i] ?? 'lucide:leaf', x + 4.3 * u, y + 4.3 * u, 3.4 * u, pal.onAccent, 'Callout icon');
      B.lines(c, x + 3 * u, gw - 6 * u, y + 11 * u, y + gh - 2 * u, [
        { s: name, size: 3.2 * u, role: 'head', color: pal.ink, lines: 2, name: 'Callout title' },
        { s: desc, size: 2.4 * u, color: pal.muted, lines: 4, name: 'Callout text' },
      ], { gap: 0.8 * u });
    });
  }
  const fy = H - 9 * u;
  B.brand(c, k.brand, M, fy, 2.5 * u, pal.ink, pal.accent);
  if (k.cta) pill(c, k.cta, { x: W - M, y: fy - 1.2 * u, size: 2.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action' });
  else if (k.web) c.text(k.web, { x: W / 2, y: fy, w: W / 2 - M, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 });
}

/* 4. Numbered routine / steps with a tall photo panel. */
export function b4Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const steps = B.rows(k).slice(0, 4);
  let x: number, w: number, y0: number;
  if (t) {
    const phh = H * 0.34;
    B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo);
    c.path(0, phh - 5 * u, W, 6 * u, `M0 ${6 * u}L0 ${2 * u}Q${W / 2} ${-2 * u} ${W} ${2 * u}L${W} ${6 * u}Z`, pal.bg, 'Photo curve');
    x = M; w = W - 2 * M; y0 = phh + 3 * u;
  } else {
    const pw = W * 0.38;
    c.rect(M, M, pw, H - 2 * M, pal.deco, 'Photo backing', { radius: pw / 2 });
    B.ph(c, M, M, pw, H - 2 * M, B.PILL_V, k.labels?.photo);
    x = M + pw + 5 * u; w = W - x - M; y0 = M;
  }
  const hb = B.lines(c, x, w, y0, y0 + (t ? H * 0.2 : H * 0.3), [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.2 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
  ], { gap: 1.2 * u });
  const sy0 = hb.bottom + 3.5 * u, sy1 = H - (k.brand || k.web ? 12 : 6) * u;
  c.fitStack((s) => steps.map(([title, desc], i) => {
    const d = 7 * u * s;
    const n = c.circle(x + d / 2, d / 2, d / 2, i === 0 ? pal.accent : pal.surface, 'Step disc', i === 0 ? {} : { stroke: { c: pal.accent, w: 0.3 * u } });
    const nt = B.vc(c.text(String(i + 1).padStart(2, '0'), { x, y: 0, w: d, size: 2.8 * u * Math.max(s, 0.9), role: 'num', name: 'Step number', color: i === 0 ? pal.onAccent : pal.accent, align: 'center', maxLines: 1 }), d / 2);
    const tt = c.text(title, { x: x + d + 3 * u, y: 0, w: w - d - 3 * u, size: 3.4 * u * s, role: 'head', name: 'Step title', color: pal.ink, maxLines: 2 });
    const dd = desc ? c.text(desc, { x: x + d + 3 * u, y: tt.h + 0.6 * u, w: w - d - 3 * u, size: 2.5 * u, name: 'Step text', color: pal.muted, maxLines: 3 }) : null;
    return [n, nt, tt, ...(dd ? [dd] : [])] as Obj[];
  }), { y0: sy0, y1: sy1, gap: (s) => 3.4 * u * s, anchor: t ? 'top' : 'middle' });
  if (k.brand || k.web) {
    c.line(x, H - 9.5 * u, w, pal.deco, 0.15 * u, 'Divider');
    const narrow = w < 62 * u;
    B.brand(c, k.brand, x, H - (narrow && k.web ? 8.6 : 7.5) * u, 2.4 * u, pal.ink, pal.accent, 'left', k.web && !narrow ? w * 0.56 : w);
    if (k.web) c.text(k.web, narrow ? { x, y: H - 5.2 * u, w, size: 2.3 * u, name: 'Website', color: pal.muted, maxLines: 1 } : { x: x + w * 0.6, y: H - 7.5 * u, w: w * 0.4, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 });
  }
}

/* 5. Lookbook mosaic: one tall photo + two stacked, caption band. */
export function b4Lookbook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = 1.6 * u;
  c.bg(pal.bg);
  const bandH = H * (B.tall(c) ? 0.24 : 0.27);
  const gh = H - bandH - 2 * g;
  const lw = (W - 3 * g) * 0.58, rw = W - 3 * g - lw;
  B.ph(c, g, g, lw, gh, 'none', k.labels?.photo);
  B.ph(c, g * 2 + lw, g, rw, (gh - g) / 2, 'none', k.labels?.photo2 ?? k.labels?.photo);
  B.ph(c, g * 2 + lw, g * 2 + (gh - g) / 2, rw, (gh - g) / 2, 'none', k.labels?.photo3 ?? k.labels?.photo);
  const by = H - bandH;
  const lab = k.labels?.looks;
  if (lab) {
    const tg = c.text(lab, { x: g + 3 * u, y: 0, w: lw * 0.6, size: 2.4 * u, role: 'label', name: 'Look tag', color: pal.onAccent, maxLines: 1 });
    c.hug(tg);
    tg.y = by - g - 6 * u;
    c.front(tg);
    c.rect(tg.x - 1.6 * u, tg.y - 1 * u, tg.w + 3.2 * u, tg.h + 2 * u, pal.accent, 'Look tag shape', { radius: 0.6 * u });
    c.front(tg);
  }
  const M = 5 * u;
  const lw2 = W * 0.6;
  B.lines(c, M, lw2, by + 2 * u, H - 3 * u, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.2 * u });
  const rx = M + lw2 + 3 * u, rwid = W - rx - M;
  c.fitStack(() => [
    k.cta ? pill(c, k.cta, { x: W - M, y: 0, size: 2.5 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Call to action', maxW: rwid }) : null,
    k.web ? c.text(k.web, { x: rx, y: 0, w: rwid, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 }) : null,
  ], { y0: by + 2 * u, y1: H - 3 * u, gap: () => 1.6 * u, anchor: 'middle' });
}

/* 6. Recipe card: photo top with curved edge, title, stat chips, ingredient columns. */
export function b4Recipe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const phh = H * (B.tall(c) ? 0.42 : 0.4);
  B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo ?? 'food');
  c.path(0, phh - 6 * u, W, 6.5 * u, B.shiftD(`M0 ${6.5 * u}L0 ${4 * u}Q${W * 0.25} 0 ${W / 2} ${3 * u}T${W} ${3 * u}L${W} ${6.5 * u}Z`, 0, 0), pal.bg, 'Photo wave');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M - 1 * u, size: 2.4 * u, bg: pal.accent, color: pal.onAccent, name: 'Kicker' });
  const hb = B.lines(c, M, W - 2 * M, phh + 1.5 * u, phh + H * 0.17, [
    { s: k.head, size: 6.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { gap: 1 * u });
  const st = (k.stats ?? []).slice(0, 3);
  const icons = k.icons ?? ['lucide:clock', 'lucide:users', 'lucide:flame'];
  let y = hb.bottom + 2.6 * u;
  if (st.length) {
    const row = iconRow(c, st.map((s, i) => ({ icon: icons[i] ?? 'lucide:check', text: `${s.v} ${s.l}` })), { y, x0: M, x1: W - M, size: 2.5 * u, color: pal.ink, iconColor: pal.accent, gap: 4 * u });
    void row;
    y += 5.5 * u;
  }
  c.line(M, y, W - 2 * M, pal.deco, 0.15 * u, 'Divider');
  y += 2.6 * u;
  const items = k.items ?? [];
  const cols = 2, cw = (W - 2 * M - 4 * u) / cols, per = Math.ceil(items.length / cols);
  const lab = k.labels?.ingredients;
  if (lab) { const lt = c.text(lab, { x: M, y, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'List title', color: pal.accent, maxLines: 1 }); y = lt.y + lt.h + 1.6 * u; }
  const ybot = H - 9 * u;
  c.fitStack((s) => {
    const out: Obj[] = [];
    items.forEach((it, i) => {
      const col = Math.floor(i / per), r = i % per;
      const x = M + col * (cw + 4 * u), yy = r * 4.6 * u * s;
      out.push(c.circle(x + 0.7 * u, yy + 1.6 * u * s, 0.7 * u, pal.accent, 'Bullet'));
      out.push(c.text(it, { x: x + 2.6 * u, y: yy, w: cw - 2.6 * u, size: 2.6 * u * Math.max(s, 0.9), name: 'Ingredient', color: pal.ink, maxLines: 1 }));
    });
    return [out];
  }, { y0: y, y1: ybot, gap: () => 0, anchor: 'top' });
  B.brand(c, k.brand, M, H - 6.5 * u, 2.3 * u, pal.muted, pal.accent);
  if (k.web) c.text(k.web, { x: W / 2, y: H - 6.5 * u, w: W / 2 - M, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 });
}

/* 7. Dish / product special: dark field, giant round photo bleeding off the right edge. */
export function b4Spotlight(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(lin(150, pal.bg, pal.bg2));
  const R = t ? W * 0.5 : W * 0.36;
  const cx = t ? W * 0.62 : W * 0.86, cy = t ? H * 0.3 : H * 0.5;
  c.circle(cx, cy, R + 3.4 * u, { t: 'none' }, 'Photo ring', { stroke: { c: pal.accent, w: 0.4 * u } });
  c.circle(cx, cy, R, pal.deco, 'Photo backing');
  B.ph(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k.labels?.photo);
  const x = M, w = t ? W - 2 * M : W * 0.4;
  const y0 = t ? cy + R + 6 * u : M + 6 * u, y1 = H - 12 * u;
  B.brand(c, k.brand, M, M, 2.5 * u, pal.ink, pal.accent);
  B.lines(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.6 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.8 * u, color: pal.muted, lines: 4, name: 'Description' },
    { s: k.price, size: 7 * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
  ], { anchor: t ? 'top' : 'middle', gap: 2.2 * u });
  const rows = S.detailRows(k, 2);
  if (rows.length) iconRow(c, rows, { y: H - 8 * u, x0: M, x1: W - M, size: 2.4 * u, color: pal.muted, iconColor: pal.accent, gap: 4 * u });
}

/* 8. Workout card: bold header, exercise table rows, photo strip. */
export function b4Workout(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const sw = t ? W : W * 0.32;
  if (t) B.ph(c, 0, H * 0.72, W, H * 0.28, 'none', k.labels?.photo ?? 'fitness');
  else B.ph(c, W - sw, 0, sw, H, 'M.22 0H1V1H0Z', k.labels?.photo ?? 'fitness');
  const x = M, w = (t ? W : W - sw) - 2 * M - (t ? 0 : 2 * u);
  const hb = B.lines(c, x, w, M, H * 0.3, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.95 },
  ], { gap: 1 * u });
  const items = B.rows(k).slice(0, 6);
  const y0 = hb.bottom + 3 * u, y1 = (t ? H * 0.72 : H) - (k.note ? 11 : 6) * u;
  const rh = Math.min(9 * u, (y1 - y0) / Math.max(items.length, 1));
  items.forEach(([name, reps, extra], i) => {
    const y = y0 + i * rh;
    if (i % 2 === 0) c.rect(x - 1.5 * u, y, w + 3 * u, rh - 0.8 * u, pal.surface, 'Row band', { radius: 1.2 * u });
    const n = B.vc(c.text(String(i + 1), { x, y: 0, w: 4 * u, size: 3.2 * u, role: 'num', name: 'Row number', color: pal.accent, maxLines: 1 }), y + (rh - 0.8 * u) / 2);
    void n;
    B.vc(c.text(name ?? '', { x: x + 5 * u, y: 0, w: w * 0.55 - 5 * u, size: 2.9 * u, role: 'head', weight: 600, name: 'Exercise', color: pal.ink, maxLines: 1 }), y + (rh - 0.8 * u) / 2);
    B.vc(c.text(reps ?? '', { x: x + w * 0.55, y: 0, w: w * (extra ? 0.25 : 0.45), size: 2.8 * u, role: 'num', name: 'Reps', color: pal.ink, align: extra ? 'left' : 'right', maxLines: 1 }), y + (rh - 0.8 * u) / 2);
    if (extra) B.vc(c.text(extra, { x: x + w * 0.8, y: 0, w: w * 0.2, size: 2.4 * u, name: 'Rest', color: pal.muted, align: 'right', maxLines: 1 }), y + (rh - 0.8 * u) / 2);
  });
  if (k.note) c.text(k.note, { x, y: y1 + 2.5 * u, w, size: 2.4 * u, name: 'Note', color: pal.muted, maxLines: 2 });
  if (k.brand) {
    const bt = c.text(k.brand, { x: 0, y: 0, w: W * 0.4, size: 2.4 * u, role: 'label', name: 'Brand', color: '#ffffff', maxLines: 1 });
    c.hug(bt);
    const bx = W - M - bt.w, by = (t ? H : H) - M - bt.h;
    c.rect(bx - 1.6 * u, by - 1 * u, bt.w + 3.2 * u, bt.h + 2 * u, '#111111', 'Brand tag', { radius: 0.6 * u });
    bt.x = bx; bt.y = by;
    c.front(bt);
  }
}

/* 9. Weekly class timetable (vector only). items: "Day|class time|class time" */
export function b4Timetable(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.dotsD(W, H * 0.3, 4 * u, 0.25 * u), withAlpha(pal.ink, 0.12), 'Dot texture');
  const hb = B.lines(c, M, W - 2 * M, M, H * 0.26, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { gap: 1.2 * u, anchor: 'middle' });
  const items = B.rows(k).slice(0, 7);
  const y0 = hb.bottom + 3 * u, y1 = H - 11 * u;
  const rh = Math.min(10 * u, (y1 - y0) / Math.max(items.length, 1));
  const dw = 13 * u, cols = Math.max(...items.map((r) => r.length - 1), 1);
  const cw = (W - 2 * M - dw - 2 * u - (cols - 1) * 1.6 * u) / cols;
  items.forEach((r, i) => {
    const y = y0 + i * rh, h = rh - 1.4 * u;
    c.rect(M, y, dw, h, pal.ink, 'Day cell', { radius: 1.2 * u });
    B.vc(c.text(r[0] ?? '', { x: M, y: 0, w: dw, size: 2.6 * u, role: 'label', name: 'Day', color: pal.bg, align: 'center', maxLines: 1 }), y + h / 2);
    r.slice(1).forEach((cell, j) => {
      if (!cell || cell === '-') return;
      const x = M + dw + 2 * u + j * (cw + 1.6 * u);
      c.rect(x, y, cw, h, j % 2 ? pal.surface : mix(pal.accent, pal.bg, 0.82), 'Class cell', { radius: 1.2 * u });
      B.vc(c.text(cell, { x: x + 2 * u, y: 0, w: cw - 4 * u, size: 2.5 * u, name: 'Class', color: pal.ink, maxLines: 2 }), y + h / 2);
    });
  });
  const rows = S.detailRows(k, 3);
  if (rows.length) iconRow(c, rows, { y: H - 7.5 * u, x0: M, x1: W - M, size: 2.3 * u, color: pal.muted, iconColor: pal.accent, gap: 3.4 * u, center: true });
}

/* 10. Destination poster post: full-bleed photo, giant place name, fare stub. */
export function b4Destination(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const p = c.photoBg(0, 0, W, H, k.labels?.photo ?? 'travel');
  if (!p) c.rect(0, 0, W, H, lin(160, pal.accent2, pal.accent), 'Photo fallback');
  K2.scrim(c, 0, H * 0.38, W, H * 0.62, '#06121f', 180, 0, 'Bottom scrim');
  c.rect(0, 0, W, 20 * u, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#06121f', 0.75) }, { o: 1, c: withAlpha('#06121f', 0) }] }, 'Top scrim');
  B.brand(c, k.brand, M, M, 2.5 * u, '#ffffff', pal.accent);
  const sw = 24 * u, sh = 18 * u, sx = W - M - sw, sy = M - 1 * u;
  if (k.price) {
    c.path(sx, sy, sw, sh, B.ticketHD(sw, sh, 1.6 * u, sh * 0.62), pal.surface, 'Fare stub', { shadow: B.soft(c, 0.25, 0.6, 2) });
    c.text(k.labels?.from ?? 'from', { x: sx + 1.5 * u, y: sy + 1.6 * u, w: sw - 3 * u, size: 2.2 * u, role: 'label', name: 'Fare label', color: pal.muted, align: 'center', maxLines: 1 });
    B.vc(c.text(k.price, { x: sx + 1.5 * u, y: 0, w: sw - 3 * u, size: 4.6 * u, role: 'num', name: 'Fare', color: pal.ink, align: 'center', maxLines: 1 }), sy + sh * 0.47);
    if (k.off) B.vc(c.text(k.off, { x: sx + 1.5 * u, y: 0, w: sw - 3 * u, size: 2.2 * u, name: 'Fare note', color: pal.muted, align: 'center', maxLines: 1 }), sy + sh * 0.81);
  }
  const big = (k.labels?.place ?? k.head ?? '').toUpperCase();
  const bt = c.text(big, { x: M - 1 * u, y: 0, w: W - 2 * M + 2 * u, size: 24 * u, role: 'head', name: 'Destination', color: '#ffffff', maxLines: 1, lineH: 0.9, align: 'left' });
  const ctaH = k.cta ? 9 * u : 0;
  bt.y = H - M - ctaH - bt.h;
  B.lines(c, M, W - 2 * M, H * 0.42, bt.y - 2 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: '#ffffff', lines: 1, name: 'Kicker' },
    { s: k.labels?.place ? k.head : k.sub, size: 4.4 * u, role: 'head', color: '#ffffff', lines: 2, name: 'Headline' },
  ], { anchor: 'bottom', gap: 1 * u });
  if (k.cta) {
    pill(c, k.cta, { x: M, y: H - M - 6.6 * u, size: 2.6 * u, bg: pal.accent2, color: pal.onAccent2 ?? '#111111', name: 'Call to action' });
    if (k.web) c.text(k.web, { x: W / 2, y: H - M - 5 * u, w: W / 2 - M, size: 2.3 * u, name: 'Website', color: '#ffffff', align: 'right', maxLines: 1 });
  }
}

/* 11. Itinerary timeline with arch photo. items: "Day 1|Title|detail" */
export function b4Itinerary(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const pw = t ? W * 0.5 : W * 0.36, phh = t ? H * 0.3 : H * 0.48;
  const px = W - M - pw, py = M;
  c.path(px - 2 * u, py + 2 * u, pw, phh, B.archD(pw, phh), pal.deco, 'Photo shadow');
  B.ph(c, px, py, pw, phh, B.archMask(pw, phh), k.labels?.photo ?? 'travel');
  const hw = t ? W - pw - 3 * M : W - pw - 3 * M;
  const hb = B.lines(c, M, hw, M, py + phh, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: pal.ink, lines: 4, name: 'Headline' },
    { s: k.sub, size: 2.6 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { gap: 1.4 * u, anchor: 'middle' });
  void hb;
  const items = B.rows(k).slice(0, 5);
  const y0 = (t ? py + phh : Math.max(H * 0.4, py + phh * 0.7)) + 4 * u;
  const y1 = H - (k.price || k.cta ? 13 : 6) * u;
  const tlx = M + 2 * u;
  const tw = (t ? W - 2 * M : px - 2 * M - 4 * u) - 8 * u;
  const res = c.fitStack((s) => items.map(([d, title, det]) => {
    const dot = c.circle(tlx, 1.6 * u, 1.3 * u, pal.accent, 'Timeline dot');
    const dl = c.text(d ?? '', { x: tlx + 4 * u, y: 0, w: tw, size: 2.3 * u, role: 'label', name: 'Day', color: pal.accent, maxLines: 1 });
    const tt = c.text(title ?? '', { x: tlx + 4 * u, y: dl.h + 0.4 * u, w: tw, size: 3 * u * s, role: 'head', name: 'Stop', color: pal.ink, maxLines: 2 });
    const dd = det ? c.text(det, { x: tlx + 4 * u, y: dl.h + tt.h + 0.8 * u, w: tw, size: 2.4 * u, name: 'Stop detail', color: pal.muted, maxLines: 1 }) : null;
    return [dot, dl, tt, ...(dd ? [dd] : [])] as Obj[];
  }), { y0, y1, gap: (s) => 2.4 * u * s, anchor: 'top' });
  c.rect(tlx - 0.15 * u, res.top + 1.6 * u, 0.3 * u, Math.max(0, res.bottom - res.top - 4 * u), pal.deco, 'Timeline line');
  // keep the line behind the dots
  const line = c.objs[c.objs.length - 1]!;
  c.drop(line); c.objs.splice(c.objs.findIndex((o) => o.name === 'Timeline dot'), 0, line);
  if (k.price || k.cta) {
    const by = H - 10 * u;
    if (k.price) B.vc(c.text(k.price, { x: M, y: 0, w: W * 0.5, size: 4.6 * u, role: 'num', name: 'Price', color: pal.ink, maxLines: 1 }), by + 2.6 * u);
    B.cta(c, k.cta, W - M, by, 2.5 * u, pal.accent, pal.onAccent, 'right');
  }
}

/* 12. Property listing: photo, status pill, price, address, feature icons, agent line. */
export function b4Listing(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const phh = H * (t ? 0.5 : 0.5);
  B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo ?? 'interior');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Status' });
  B.brand(c, k.brand, W - M, M + 0.8 * u, 2.3 * u, pal.ink, pal.accent, 'right');
  const bb = c.objs.filter((o) => o.name === 'Brand' || o.name === 'Brand mark');
  if (bb.length) {
    const bx = Math.min(...bb.map((o) => o.x)) - 1.6 * u;
    const bw = W - M - bx + 1.6 * u;
    const r = c.rect(bx, M - 0.6 * u, bw, 5.6 * u, withAlpha(pal.surface, 0.94), 'Brand plate', { radius: 2.8 * u });
    c.drop(r); c.objs.splice(c.objs.indexOf(bb[0]!), 0, r);
  }
  const y0 = phh + 4 * u;
  const st = (k.stats ?? []).slice(0, 4);
  const icons = k.icons ?? ['lucide:bed-double', 'lucide:bath', 'lucide:ruler', 'lucide:car'];
  const fh = st.length ? 11 * u : 0;
  const agentH = k.name ? 10 * u : 0;
  const hb = B.lines(c, M, W - 2 * M, y0, H - fh - agentH - 6 * u, [
    { s: k.price, size: 7.6 * u, role: 'num', color: pal.ink, lines: 1, name: 'Price' },
    { s: k.head, size: 4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.place, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Address' },
  ], { gap: 1.2 * u, anchor: 'top' });
  if (st.length) {
    const fy = Math.min(hb.bottom + 3 * u, H - fh - agentH - 3 * u);
    const cw = (W - 2 * M) / st.length;
    c.line(M, fy, W - 2 * M, pal.deco, 0.15 * u, 'Divider');
    st.forEach((s2, i) => {
      const x = M + i * cw;
      c.icon(icons[i] ?? 'lucide:check', x, fy + 2.6 * u, 3.6 * u, pal.accent, 'Feature icon');
      c.text(s2.v, { x: x + 5 * u, y: fy + 2 * u, w: cw - 5.5 * u, size: 3 * u, role: 'num', name: 'Feature value', color: pal.ink, maxLines: 1 });
      c.text(s2.l, { x: x + 5 * u, y: fy + 6 * u, w: cw - 5.5 * u, size: 2.2 * u, name: 'Feature label', color: pal.muted, maxLines: 1 });
    });
  }
  if (k.name) {
    const ay = H - 9 * u;
    c.rect(0, ay - 2 * u, W, 11 * u, pal.ink, 'Agent band');
    S.monogram(c, k.name, M + 3 * u, ay + 3.5 * u, 3 * u, pal.accent, pal.onAccent);
    c.text(k.name + (k.role ? ` · ${k.role}` : ''), { x: M + 8 * u, y: ay + 1.8 * u, w: W * 0.55 - M, size: 2.5 * u, weight: 600, name: 'Agent', color: pal.bg, maxLines: 1 });
    if (k.phone) c.text(k.phone, { x: W * 0.62, y: ay + 1.8 * u, w: W * 0.38 - M, size: 2.6 * u, role: 'num', name: 'Phone', color: pal.bg, align: 'right', maxLines: 1 });
  }
}

/* 13. Open house: date tile column, arch photo, address strip. */
export function b4OpenHouse(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const colW = t ? W : W * 0.42;
  c.rect(0, 0, colW, t ? H * 0.42 : H, pal.accent, 'Colour panel');
  const pw = t ? W * 0.62 : W * 0.5, phh = t ? H * 0.42 : H * 0.7;
  const px = t ? (W - pw) / 2 : W - M - pw, py = t ? H * 0.3 : M + 4 * u;
  c.rect(px - 1.4 * u, py - 1.4 * u, pw + 2.8 * u, phh + 2.8 * u, pal.surface, 'Photo mat', { radius: pw / 2 + 1.4 * u, shadow: B.soft(c, 0.18, 1, 4) });
  c.drop(c.objs[c.objs.length - 1]!);
  c.path(px - 1.4 * u, py - 1.4 * u, pw + 2.8 * u, phh + 2.8 * u, B.archD(pw + 2.8 * u, phh + 2.8 * u), pal.surface, 'Photo mat', { shadow: B.soft(c, 0.18, 1, 4) });
  B.ph(c, px, py, pw, phh, B.archMask(pw, phh), k.labels?.photo ?? 'interior');
  const x = M, w = t ? W - 2 * M : colW - 2 * M;
  const day = k.labels?.day ?? '', mon = k.labels?.month ?? '';
  B.lines(c, x, w, M, t ? H * 0.28 : H * 0.72, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7.4 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Headline' },
    !t && { s: day, size: 18 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Day', lineH: 1 },
    !t && { s: mon, size: 3.2 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Month' },
    { s: k.time, size: 2.8 * u, color: pal.onAccent, lines: 2, name: 'Time' },
  ], { gap: 1.4 * u, anchor: t ? 'middle' : 'top' });
  const ay0 = t ? py + phh + 4 * u : H * 0.78, ay1 = H - M;
  const ax = t ? M : M, aw = t ? W - 2 * M : colW - 2 * M;
  B.lines(c, ax, aw, ay0, ay1, [
    { s: k.place, size: 3 * u, role: 'head', color: t ? pal.ink : pal.onAccent, lines: 2, name: 'Address' },
    { s: [k.name, k.phone].filter(Boolean).join(' · '), size: 2.4 * u, color: t ? pal.muted : pal.onAccent, lines: 2, name: 'Agent' },
  ], { gap: 1 * u, anchor: t ? 'top' : 'bottom', align: t ? 'center' : 'left' });
  if (!t && k.price) pill(c, k.price, { x: px + pw / 2, y: py + phh - 3 * u, size: 2.8 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Price tag' });
}

/* 14. Finance stat: big number with donut ring, explanation, tip, source. */
export function b4StatDonut(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  c.path(0, 0, W, H, K2.waveLines(W, H * 0.22, 4, 1.2 * u, 0.15 * u), withAlpha(pal.accent, 0.12), 'Line texture');
  B.brand(c, k.brand, M, M, 2.5 * u, pal.ink, pal.accent, 'left', W * 0.5, 'bar');
  const s0 = (k.stats ?? [])[0] ?? { v: '0%', l: '' };
  const pct = Math.min(1, Math.max(0.02, Number(s0.v.replace(/[^\d.]/g, '')) / 100 || 0.5));
  const D = t ? W * 0.62 : Math.min(W * 0.42, H * 0.46);
  const dx = t ? (W - D) / 2 : M, dy = t ? H * 0.12 : (H - D) / 2 + 2 * u;
  c.path(dx, dy, D, D, B.donutD(D, D * 0.11, 0, Math.PI * 2 - 0.001), pal.deco, 'Donut track');
  c.path(dx, dy, D, D, B.donutD(D, D * 0.11, 0, Math.PI * 2 * pct), pal.accent, 'Donut value');
  B.lines(c, dx + D * 0.15, D * 0.7, dy + D * 0.2, dy + D * 0.8, [
    { s: s0.v, size: D * 0.22, role: 'num', color: pal.ink, lines: 1, name: 'Stat' },
    { s: s0.l, size: 2.3 * u, role: 'label', color: pal.muted, lines: 2, name: 'Stat label' },
  ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
  const x = t ? M : dx + D + 6 * u, w = t ? W - 2 * M : W - x - M;
  const y0 = t ? dy + D + 5 * u : M + 7 * u, y1 = H - 10 * u;
  B.lines(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 5.8 * u, role: 'head', color: pal.ink, lines: 4, name: 'Headline' },
    { s: k.sub, size: 2.7 * u, color: pal.muted, lines: 5, name: 'Body' },
  ], { gap: 2 * u, anchor: 'middle', align: t ? 'center' : 'left' });
  if (k.note) c.text(k.note, { x: M, y: H - 7 * u, w: W - 2 * M, size: 2.2 * u, name: 'Source', color: pal.muted, maxLines: 1, align: t ? 'center' : 'left' });
}

/* 15. Two-column comparison (A vs B) with rows. items: "label|left|right" */
export function b4Compare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const hb = B.lines(c, M, W - 2 * M, M, H * 0.24, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 6.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'middle', gap: 1.2 * u });
  const items = B.rows(k).slice(0, 6);
  const gap = 2.4 * u, cw = (W - 2 * M - gap) / 2;
  const y0 = hb.bottom + 3 * u, y1 = H - (k.note ? 13 : 7) * u;
  const L = k.labels ?? {};
  const cols = [{ head: L.left ?? 'Option A', bg: pal.surface, fg: pal.ink, hb: pal.ink, hf: pal.bg }, { head: L.right ?? 'Option B', bg: pal.accent, fg: pal.onAccent, hb: S.dk(pal.accent, 0.25), hf: pal.onAccent }];
  cols.forEach((col, j) => {
    const x = M + j * (cw + gap);
    c.rect(x, y0, cw, y1 - y0, col.bg, 'Column card', { radius: 2.5 * u, ...(j === 0 ? { stroke: { c: pal.deco, w: 0.25 * u } } : {}) });
    c.rect(x, y0, cw, 9 * u, col.hb, 'Column header', { radius: 2.5 * u });
    c.rect(x, y0 + 5 * u, cw, 4 * u, col.hb, 'Column header base');
    B.vc(c.text(col.head, { x: x + 2 * u, y: 0, w: cw - 4 * u, size: 3 * u, role: 'head', name: 'Column title', color: j === 0 ? pal.bg : col.hf, align: 'center', maxLines: 1 }), y0 + 4.5 * u);
    const ry0 = y0 + 12 * u, rh = (y1 - ry0 - 2 * u) / Math.max(items.length, 1);
    items.forEach((r, i) => {
      const yy = ry0 + i * rh;
      c.text(r[0] ?? '', { x: x + 3 * u, y: yy, w: cw - 6 * u, size: 2.2 * u, role: 'label', name: 'Row label', color: j === 0 ? pal.muted : col.fg, maxLines: 1 });
      c.text(r[j + 1] ?? '', { x: x + 3 * u, y: yy + 3.2 * u, w: cw - 6 * u, size: 2.8 * u, role: 'head', weight: 600, name: 'Row value', color: col.fg, maxLines: 2 });
    });
  });
  if (k.note) c.text(k.note, { x: M, y: H - 10 * u, w: W - 2 * M, size: 2.5 * u, name: 'Takeaway', color: pal.ink, maxLines: 2, align: 'center' });
  B.brand(c, k.brand, W / 2, H - 5.4 * u, 2.2 * u, pal.muted, pal.accent, 'center');
}

/* 16. Customer review: big quote, stars, product chip photo. */
export function b4Review(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.accent);
  c.path(-W * 0.2, H * 0.55, W * 1.4, H * 0.6, K2.waveLines(W * 1.4, H * 0.6, 6, 2 * u, 0.2 * u), withAlpha(pal.onAccent, 0.12), 'Wave texture');
  const cw = W - 2 * M, ch = H - 2 * M - 8 * u;
  c.rect(M, M, cw, ch, pal.surface, 'Review card', { radius: 3 * u, shadow: B.soft(c, 0.2, 1, 4) });
  const R = Math.min(9 * u, W * 0.09);
  B.ph(c, W / 2 - R, M - R * 0.9 + 4 * u, 2 * R, 2 * R, 'circle', k.labels?.photo, { stroke: { c: pal.surface, w: 0.8 * u } });
  c.path(M + 5 * u, M + 5 * u, 9 * u, 7 * u, quoteMarks(9 * u, 7 * u), pal.deco, 'Quote marks');
  const y0 = M + R * 1.1 + 8 * u;
  B.lines(c, M + 6 * u, cw - 12 * u, y0, M + ch - 5 * u, [
    { s: k.quote ?? k.head, size: (B.tall(c) ? 6.4 : 5.4) * u, role: 'head', color: pal.ink, lines: 7, name: 'Review' },
    { s: k.author, size: 2.6 * u, role: 'label', color: pal.ink, lines: 1, name: 'Customer' },
    { s: k.role, size: 2.4 * u, color: pal.muted, lines: 1, name: 'Product reviewed' },
  ], { align: 'center', anchor: 'middle', gap: 2.4 * u, extra: () => [B.stars(c, W / 2, 0, 3.4 * u, pal.accent2 === pal.bg ? pal.accent : '#f5a623', 5, 'center')] });
  // stars belong above the quote: move them to the top of the block
  const st = c.objs.find((o) => o.name === 'Rating stars');
  const rv = c.objs.find((o) => o.name === 'Review');
  if (st && rv) { const dy = rv.y - st.y - st.h - 2.4 * u; st.y = rv.y - st.h - 2.4 * u; void dy; }
  const fy = H - M - 2 * u;
  B.brand(c, k.brand, W / 2, fy - 2 * u, 2.4 * u, pal.onAccent, pal.onAccent, 'center');
}

/* 17. Bundle: three round photos with plus signs and the bundle price. items: "name|price" */
export function b4Bundle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  const hb = B.lines(c, M, W - 2 * M, M, H * (t ? 0.24 : 0.28), [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u });
  const items = B.rows(k).slice(0, 3);
  const n = items.length || 3;
  const R = Math.min((W - 2 * M - (n - 1) * 8 * u) / n / 2, 14 * u);
  const tot = n * 2 * R + (n - 1) * 8 * u, x0 = (W - tot) / 2;
  const cy = hb.bottom + 5 * u + R;
  items.forEach(([name, price], i) => {
    const cx = x0 + R + i * (2 * R + 8 * u);
    c.circle(cx, cy, R + 1 * u, pal.surface, 'Photo mat', { shadow: B.soft(c, 0.12, 0.6, 2) });
    B.ph(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', k.labels?.photo);
    c.text(name ?? '', { x: cx - R - 2 * u, y: cy + R + 2.6 * u, w: 2 * R + 4 * u, size: 2.6 * u, role: 'head', weight: 600, name: 'Item name', color: pal.ink, align: 'center', maxLines: 2 });
    if (price) c.text(price, { x: cx - R, y: cy + R + 9.6 * u, w: 2 * R, size: 2.4 * u, name: 'Item price', color: pal.muted, align: 'center', maxLines: 1, extra: { strike: true } });
    if (i < n - 1) {
      const px = cx + R + 4 * u;
      c.circle(px, cy, 2.8 * u, pal.accent, 'Plus disc');
      c.icon('lucide:plus', px - 1.8 * u, cy - 1.8 * u, 3.6 * u, pal.onAccent, 'Plus');
    }
  });
  const by = cy + R + 15 * u;
  const bh = H - by - M;
  c.rect(M, by, W - 2 * M, bh, pal.ink, 'Total bar', { radius: 2.5 * u });
  const tx = M + 4 * u;
  B.lines(c, tx, W * 0.45, by, by + bh, [
    { s: k.labels?.total ?? 'Bundle price', size: 2.4 * u, role: 'label', color: pal.bg, lines: 1, name: 'Total label' },
    { s: k.price, size: 7 * u, role: 'num', color: pal.bg, lines: 1, name: 'Bundle price' },
  ], { anchor: 'middle', gap: 0.6 * u });
  B.lines(c, W * 0.52, W * 0.48 - M - 4 * u, by, by + bh, [
    { s: k.off, size: 3.2 * u, role: 'head', color: B.onBg(pal.ink, pal.accent2, pal.bg), lines: 2, name: 'Saving' },
  ], { anchor: 'middle', align: 'right', extra: () => (k.cta ? [pill(c, k.cta, { x: W - M - 4 * u, y: 0, size: 2.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action' })] : []) });
}

/* 18. Perks grid: 2 x 2 icon tiles under a headline. items: "title|desc" */
export function b4Perks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  c.circle(W, 0, W * 0.32, pal.deco, 'Corner circle');
  c.circle(0, H, W * 0.22, withAlpha(pal.accent, 0.12), 'Corner circle');
  const hb = B.lines(c, M, W - 2 * M - 10 * u, M, H * 0.3, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
  ], { anchor: 'middle', gap: 1.2 * u });
  const items = B.rows(k).slice(0, 4);
  const icons = k.icons ?? ['lucide:truck', 'lucide:rotate-ccw', 'lucide:shield-check', 'lucide:gift'];
  const g = 3 * u, y0 = hb.bottom + 4 * u, y1 = H - (k.brand || k.web ? 11 : 6) * u;
  const tw = (W - 2 * M - g) / 2, th = Math.min((y1 - y0 - g) / 2, tw * 1.05);
  const gy0 = y0 + ((y1 - y0) - (2 * th + g)) / 2;
  items.forEach(([title, desc], i) => {
    const x = M + (i % 2) * (tw + g), y = gy0 + Math.floor(i / 2) * (th + g);
    const hl = i === 0 || i === 3;
    c.rect(x, y, tw, th, hl ? pal.accent : pal.surface, 'Perk tile', { radius: 2.5 * u, ...(hl ? {} : { shadow: B.soft(c, 0.08, 0.4, 1.6) }) });
    const fg = hl ? pal.onAccent : pal.ink, mu = hl ? pal.onAccent : pal.muted;
    c.icon(icons[i] ?? 'lucide:check', x + 3.4 * u, y + 3.4 * u, 5.2 * u, hl ? pal.onAccent : pal.accent, 'Perk icon');
    B.lines(c, x + 3.4 * u, tw - 6.8 * u, y + 10.5 * u, y + th - 2.6 * u, [
      { s: title, size: 3.4 * u, role: 'head', color: fg, lines: 2, name: 'Perk title' },
      { s: desc, size: 2.4 * u, color: mu, lines: 3, name: 'Perk text' },
    ], { gap: 0.8 * u, anchor: 'top' });
  });
  B.brand(c, k.brand, M, H - 7.6 * u, 2.4 * u, pal.ink, pal.accent);
  if (k.web) c.text(k.web, { x: W / 2, y: H - 7.6 * u, w: W / 2 - M, size: 2.3 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 });
}

/* 19. Shade range (vector product art): swatches + product silhouette in the hero shade. items: "Shade|#hex" */
export function b4Shades(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  const items = B.rows(k).slice(0, 6);
  const hero = items[0]?.[1] ?? pal.accent;
  c.bg(pal.bg);
  const kind = k.labels?.product ?? 'lipstick';
  const ratio = kind === 'jar' ? 0.8 : 2.2;
  const ah = Math.min((t ? W * 0.3 : W * 0.22) * ratio, t ? H * (H > W * 1.5 ? 0.36 : 0.27) : H * 0.62), aw = ah / ratio;
  const ax = t ? (W - aw) / 2 : W - M - aw - 6 * u, ay = t ? H * 0.12 : (H - ah) / 2 - 4 * u;
  c.ellipse(ax - aw * 0.7, ay + ah - aw * 0.15, aw * 2.4, aw * 0.4, withAlpha('#000000', 0.08), 'Product shadow');
  c.circle(ax + aw / 2, ay + ah * 0.45, aw * 1.15, mix(hero, pal.bg, 0.8), 'Hero shade glow');
  const [p1, p2] = kind === 'jar' ? B.jarD(aw, ah) : kind === 'bottle' ? B.bottleD(aw, ah) : B.lipstickD(aw, ah);
  c.path(ax, ay, aw, ah, p2, kind === 'lipstick' ? pal.ink : hero, 'Product body');
  c.path(ax, ay, aw, ah, p1, kind === 'lipstick' ? hero : pal.ink, 'Product top');
  c.rect(ax + aw * 0.14, ay + ah * (kind === 'jar' ? 0.42 : 0.5), aw * 0.08, ah * (kind === 'jar' ? 0.4 : 0.35), withAlpha('#ffffff', 0.28), 'Product shine', { radius: aw * 0.04 });
  const x = M, w = t ? W - 2 * M : ax - 2 * M - 4 * u;
  const y0 = t ? ay + ah + 6 * u : M + 4 * u;
  const hb = B.lines(c, x, w, y0, t ? y0 + H * 0.2 : H * 0.48, [
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 7 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.7 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { gap: 1.4 * u, align: t ? 'center' : 'left', anchor: t ? 'top' : 'bottom' });
  const n = Math.max(items.length, 1);
  const perRow = Math.max(1, Math.min(n, Math.floor(w / (13 * u))));
  const sp = Math.min(w / perRow, 17 * u), sr = Math.min(3.6 * u, sp * 0.3);
  const sy = hb.bottom + 5 * u;
  items.forEach(([name, hex], i) => {
    const row = Math.floor(i / perRow), inRow = Math.min(perRow, n - row * perRow);
    const sx0 = t ? (W - inRow * sp) / 2 : x;
    const cx = sx0 + sp / 2 + (i % perRow) * sp, yy = sy + row * (2 * sr + 9 * u);
    if (i === 0) c.circle(cx, yy + sr, sr + 1 * u, { t: 'none' }, 'Selected ring', { stroke: { c: pal.ink, w: 0.3 * u } });
    c.circle(cx, yy + sr, sr, hex ?? pal.accent, 'Swatch');
    c.text(name ?? '', { x: cx - sp / 2 + 0.3 * u, y: yy + 2 * sr + 2 * u, w: sp - 0.6 * u, size: 2.2 * u, name: 'Shade name', color: pal.muted, align: 'center', maxLines: 2 });
  });
  const fy = H - 10 * u;
  if (k.price) c.text(k.price, { x, y: fy, w: w * 0.5, size: 4.4 * u, role: 'num', name: 'Price', color: pal.ink, maxLines: 1, align: 'left' });
  B.cta(c, k.cta, t ? W - M : x + w, fy + 0.4 * u, 2.5 * u, pal.accent, pal.onAccent, 'right');
  B.brand(c, k.brand, t ? W / 2 : M, M, 2.4 * u, pal.ink, hero, t ? 'center' : 'left');
}

/* 20. Launch countdown: photo half + big days number in a ring. */
export function b4Countdown(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  const t = B.tall(c);
  c.bg(pal.bg);
  const pw = t ? W : W * 0.5, phh = t ? H * 0.45 : H;
  B.ph(c, t ? 0 : W - pw, 0, pw, phh, 'none', k.labels?.photo);
  const x = M, w = t ? W - 2 * M : W - pw - 2 * M;
  const days = k.labels?.days ?? '3';
  const D = Math.min(w * 0.5, t ? H * 0.2 : H * 0.34);
  const y0 = t ? phh + 5 * u : M + 7 * u;
  const block = c.fitStack((s) => {
    const ring = [
      c.circle(x + D / 2, D / 2, D / 2, { t: 'none' }, 'Count ring', { stroke: { c: pal.accent, w: D * 0.05 } }),
      c.path(x, 0, D, D, B.donutD(D, D * 0.05, 0, Math.PI * 1.4), pal.ink, 'Count arc'),
    ];
    const num = B.vc(c.text(days, { x, y: 0, w: D, size: D * 0.48, role: 'num', name: 'Days', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 }), D * 0.44);
    const lab = B.vc(c.text(k.labels?.unit ?? 'days to go', { x: x + D + 3 * u, y: 0, w: Math.max(w - D - 3 * u, 12 * u), size: 3.4 * u, role: 'head', name: 'Days label', color: pal.ink, maxLines: 3 }), D / 2);
    return [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.5 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      [...ring, num, lab],
      c.text(k.head, { x, y: 0, w, size: 6.4 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      k.date ? c.text(k.date, { x, y: 0, w, size: 2.7 * u, name: 'Date', color: pal.muted, maxLines: 2 }) : null,
      k.cta ? pill(c, k.cta, { x, y: 0, size: 2.5 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' }) : null,
    ];
  }, { y0, y1: H - (k.brand ? 10 : 6) * u, gap: (s) => [2 * u, 3 * u * s, 1.8 * u, 3 * u], anchor: t ? 'top' : 'middle' });
  void block;
  B.brand(c, k.brand, M, H - 7 * u, 2.4 * u, pal.ink, pal.accent);
}
