/** W4-B flyers and posters (A5 / A4 / A3). Original compositions. u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import { pill, iconList } from './common.ts';
import * as S from './social3kit.ts';
import * as K2 from './social2kit.ts';
import * as B from './w4bkit.ts';

/* 34. Opening / launch flyer: wide arch photo, ribbon banner, date tile, perks, address footer. */
export function b4FlyerOpening(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const pw = W - 2 * M, phh = H * 0.4;
  c.path(M, M, pw, phh, B.archD(pw, phh), pal.deco, 'Photo backing');
  B.ph(c, M, M, pw, phh, B.archMask(pw, phh), k.labels?.photo);
  const rbY = M + phh - 6 * u, rbH = 12 * u;
  c.path(M - 3 * u, rbY, pw + 6 * u, rbH, B.poly([[0, 0], [pw + 6 * u, 0], [pw + 3 * u, rbH / 2], [pw + 6 * u, rbH], [0, rbH], [3 * u, rbH / 2]]), pal.accent, 'Ribbon', { shadow: B.soft(c, 0.2, 0.6, 2) });
  B.vc(c.text(k.kicker ?? k.head, { x: M + 6 * u, y: 0, w: pw - 12 * u, size: 6 * u, role: 'head', name: 'Ribbon text', color: pal.onAccent, align: 'center', maxLines: 1 }), rbY + rbH / 2);
  const y0 = rbY + rbH + 5 * u;
  const day = k.labels?.day, mon = k.labels?.month;
  const tileW = 22 * u;
  if (day && mon) S.dateTile(c, W - M - tileW, y0, tileW, day, mon, { bg: pal.surface, fg: pal.ink, band: pal.ink, bandFg: pal.bg, week: k.labels?.week });
  const tw = W - 2 * M - (day ? tileW + 5 * u : 0);
  const hb = B.lines(c, M, tw, y0, y0 + 30 * u, [
    { s: k.kicker ? k.head : k.sub, size: 7 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.kicker ? k.sub : undefined, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { gap: 1.6 * u });
  const items = (k.items ?? []).slice(0, 4);
  const icons = k.icons ?? [];
  const ly = Math.max(hb.bottom, day ? y0 + tileW * 1.12 : 0) + 5 * u;
  const fy = H - 16 * u;
  const colW = (W - 2 * M - 4 * u) / 2;
  items.forEach((it, i) => {
    const x = M + (i % 2) * (colW + 4 * u), y = ly + Math.floor(i / 2) * ((fy - ly - 4 * u) / 2);
    const h = (fy - ly - 4 * u) / 2 - 2 * u;
    c.rect(x, y, colW, h, pal.surface, 'Perk card', { radius: 2 * u });
    c.icon(icons[i] ?? 'lucide:sparkles', x + 3 * u, y + h / 2 - 3 * u, 6 * u, pal.accent, 'Perk icon');
    B.vc(c.text(it, { x: x + 11 * u, y: 0, w: colW - 14 * u, size: 3.2 * u, role: 'head', weight: 600, name: 'Perk', color: pal.ink, maxLines: 3 }), y + h / 2);
  });
  c.rect(0, H - 12 * u, W, 12 * u, pal.ink, 'Footer band');
  const rows = S.detailRows(k, 3);
  const fw = (W - 2 * M) / Math.max(rows.length, 1);
  rows.forEach((r, i) => {
    c.icon(r.icon, M + i * fw, H - 7.6 * u, 3.4 * u, pal.accent2, 'Footer icon');
    B.vc(c.text(r.text, { x: M + i * fw + 4.6 * u, y: 0, w: fw - 5.6 * u, size: 2.5 * u, name: 'Footer detail', color: pal.bg, maxLines: 2 }), H - 5.9 * u);
  });
}

/* 35. Class flyer: diagonal photo header, timetable rows and price tiles. items: "day|time|class" ; stats: price tiles */
export function b4FlyerClasses(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const phh = H * 0.34;
  B.ph(c, 0, 0, W, phh, B.shiftD('M0 0H1V.82L0 1Z', 0, 0), k.labels?.photo ?? 'fitness');
  c.path(0, phh * 0.78, W, phh * 0.22 + 1, B.poly([[0, phh * 0.22], [W, 0], [W, phh * 0.22 + 1], [0, phh * 0.22 + 1]]), pal.bg, 'Header edge');
  B.brand(c, k.brand, M, M, 3 * u, '#ffffff', pal.accent);
  const bm = c.objs.filter((o) => o.name === 'Brand' || o.name === 'Brand mark');
  if (bm.length) { const x0 = Math.min(...bm.map((o) => o.x)) - 2 * u, x1 = Math.max(...bm.map((o) => o.x + o.w)) + 2 * u; const r = c.rect(x0, M - 1.4 * u, x1 - x0, 7 * u, withAlpha('#111111', 0.85), 'Brand plate', { radius: 3.5 * u }); c.drop(r); c.objs.splice(c.objs.indexOf(bm[0]!), 0, r); }
  const hb = B.lines(c, M, W - 2 * M, phh + 1 * u, phh + 26 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Subheading' },
  ], { gap: 1.4 * u });
  const items = B.rows(k).slice(0, 6);
  const st = (k.stats ?? []).slice(0, 3);
  const tilesH = st.length ? 20 * u : 0;
  const y0 = hb.bottom + 4 * u, y1 = H - 14 * u - tilesH;
  const rh = Math.min(8 * u, (y1 - y0) / Math.max(items.length, 1));
  items.forEach(([d, t, n], i) => {
    const y = y0 + i * rh;
    c.line(M, y + rh - 0.2 * u, W - 2 * M, pal.deco, 0.12 * u, 'Row rule');
    B.vc(c.text(d ?? '', { x: M, y: 0, w: 16 * u, size: 2.8 * u, role: 'label', name: 'Day', color: pal.accent, maxLines: 1 }), y + rh / 2);
    B.vc(c.text(t ?? '', { x: M + 17 * u, y: 0, w: 22 * u, size: 3 * u, role: 'num', name: 'Time', color: pal.ink, maxLines: 1 }), y + rh / 2);
    B.vc(c.text(n ?? '', { x: M + 40 * u, y: 0, w: W - 2 * M - 40 * u, size: 3.2 * u, role: 'head', weight: 600, name: 'Class', color: pal.ink, maxLines: 1 }), y + rh / 2);
  });
  if (st.length) {
    const ty = H - 12 * u - tilesH, g = 3 * u, tw = (W - 2 * M - (st.length - 1) * g) / st.length;
    st.forEach((s, i) => {
      const x = M + i * (tw + g), hl = i === st.length - 1;
      c.rect(x, ty, tw, tilesH - 3 * u, hl ? pal.accent : pal.surface, 'Price tile', { radius: 2 * u, ...(hl ? {} : { stroke: { c: pal.deco, w: 0.2 * u } }) });
      B.lines(c, x + 2 * u, tw - 4 * u, ty, ty + tilesH - 3 * u, [
        { s: s.v, size: 6 * u, role: 'num', color: hl ? pal.onAccent : pal.ink, lines: 1, name: 'Tile price' },
        { s: s.l, size: 2.5 * u, color: hl ? pal.onAccent : pal.muted, lines: 2, name: 'Tile label' },
      ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
    });
  }
  const rows = S.detailRows(k, 3);
  if (rows.length) {
    c.rect(0, H - 9 * u, W, 9 * u, pal.ink, 'Footer band');
    const fw = (W - 2 * M) / rows.length;
    rows.forEach((r, i) => {
      c.icon(r.icon, M + i * fw, H - 6.2 * u, 3.2 * u, pal.accent2, 'Footer icon');
      B.vc(c.text(r.text, { x: M + i * fw + 4.4 * u, y: 0, w: fw - 5 * u, size: 2.4 * u, name: 'Footer detail', color: pal.bg, maxLines: 1 }), H - 4.6 * u);
    });
  }
}

/* 36. Property flyer: hero photo, two thumbnails, price, features, description, agent card, QR block. */
export function b4FlyerProperty(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const phh = H * 0.32;
  B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo ?? 'homes');
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Status' });
  const tg = 2 * u, tw = (W - 2 * M - tg) / 2, th = H * 0.1;
  const ty = phh + tg;
  B.ph(c, M, ty, tw, th, 'rounded', k.labels?.photo2 ?? 'interior');
  B.ph(c, M + tw + tg, ty, tw, th, 'rounded', k.labels?.photo3 ?? 'interior');
  const y0 = ty + th + 5 * u;
  const lw = W * 0.58;
  const hb = B.lines(c, M, lw - M, y0, y0 + 32 * u, [
    { s: k.price, size: 9 * u, role: 'num', color: pal.ink, lines: 1, name: 'Price' },
    { s: k.head, size: 4.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.place, size: 2.8 * u, color: pal.muted, lines: 2, name: 'Address' },
  ], { gap: 1.2 * u });
  const st = (k.stats ?? []).slice(0, 4);
  const icons = k.icons ?? ['lucide:bed-double', 'lucide:bath', 'lucide:ruler', 'lucide:car'];
  const fx = lw + 3 * u, fw = W - fx - M;
  c.rect(fx, y0, fw, 4 * 7.6 * u + 2 * u, pal.surface, 'Feature panel', { radius: 2 * u });
  st.forEach((s, i) => {
    const y = y0 + 1.6 * u + i * 7.6 * u;
    c.icon(icons[i] ?? 'lucide:check', fx + 3 * u, y + 1.6 * u, 4.4 * u, pal.accent, 'Feature icon');
    c.text(s.v, { x: fx + 10 * u, y: y + 0.6 * u, w: fw - 12 * u, size: 3.2 * u, role: 'num', name: 'Feature value', color: pal.ink, maxLines: 1 });
    c.text(s.l, { x: fx + 10 * u, y: y + 4.6 * u, w: fw - 12 * u, size: 2.2 * u, name: 'Feature label', color: pal.muted, maxLines: 1 });
  });
  const by = Math.max(hb.bottom, y0 + 32.4 * u) + 3 * u;
  const agentY = H - 22 * u;
  if (k.body) B.lines(c, M, W - 2 * M, by, agentY - 3 * u, [{ s: k.body, size: 2.8 * u, color: pal.ink, lines: 8, name: 'Description' }], { anchor: 'middle' });
  c.rect(M, agentY, W - 2 * M, 17 * u, pal.ink, 'Agent card', { radius: 2 * u });
  S.monogram(c, k.name ?? 'Agent', M + 9 * u, agentY + 8.5 * u, 5 * u, pal.accent, pal.onAccent);
  B.lines(c, M + 17 * u, W * 0.5, agentY, agentY + 17 * u, [
    { s: k.name, size: 3.4 * u, role: 'head', color: pal.bg, lines: 1, name: 'Agent' },
    { s: k.role, size: 2.4 * u, color: mix(pal.bg, pal.ink, 0.25), lines: 1, name: 'Agent role' },
    { s: [k.phone, k.email].filter(Boolean).join('  ·  '), size: 2.4 * u, color: pal.bg, lines: 2, name: 'Contact' },
  ], { anchor: 'middle', gap: 0.6 * u });
  const q = 13 * u, qx = W - M - q - 2 * u, qy = agentY + 2 * u;
  c.rect(qx, qy, q, q, '#ffffff', 'QR area', { radius: 1 * u });
  c.path(qx + 1.2 * u, qy + 1.2 * u, q - 2.4 * u, q - 2.4 * u, K2.mosaic(q - 2.4 * u, q - 2.4 * u, 11, 11, c.r, 0.5), '#111111', 'QR pattern');
}

/* 37. Travel packages flyer: photo header, three package cards, includes list, contact. stats: packages (v=price, l="Name|nights") */
export function b4FlyerPackages(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const phh = H * 0.4;
  B.ph(c, 0, 0, W, phh, 'none', k.labels?.photo ?? 'beach');
  c.rect(0, 0, W, phh, withAlpha('#0b1220', 0.3), 'Header tint');
  K2.scrim(c, 0, phh * 0.3, W, phh * 0.7, '#0b1220', 180, 0.2, 'Header scrim');
  B.brand(c, k.brand, M, M, 3 * u, '#ffffff', pal.accent2);
  B.lines(c, M, W - 2 * M, phh * 0.4, phh - 5 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: '#ffffff', lines: 1, name: 'Kicker' },
    { s: k.head, size: 10 * u, role: 'head', color: '#ffffff', lines: 2, name: 'Headline' },
  ], { anchor: 'bottom', gap: 1.4 * u });
  const st = (k.stats ?? []).slice(0, 3);
  const g = 3 * u, cw = (W - 2 * M - (st.length - 1) * g) / Math.max(st.length, 1);
  const cy = phh - 2 * u, ch = 30 * u;
  st.forEach((s, i) => {
    const x = M + i * (cw + g), hl = i === 1;
    const [name, nights] = B.parts(s.l);
    c.rect(x, cy, cw, ch, hl ? pal.accent : pal.surface, 'Package card', { radius: 2.5 * u, shadow: B.soft(c, 0.14, 0.8, 3) });
    B.lines(c, x + 2.5 * u, cw - 5 * u, cy + 2 * u, cy + ch - 2 * u, [
      { s: name, size: 3.4 * u, role: 'head', color: hl ? pal.onAccent : pal.ink, lines: 2, name: 'Package' },
      { s: nights, size: 2.4 * u, color: hl ? pal.onAccent : pal.muted, lines: 1, name: 'Nights' },
      { s: s.v, size: 7 * u, role: 'num', color: hl ? pal.onAccent : pal.accent, lines: 1, name: 'Package price' },
    ], { align: 'center', anchor: 'middle', gap: 1 * u });
  });
  const ly = cy + ch + 6 * u;
  const items = (k.items ?? []).slice(0, 8);
  c.text(k.labels?.includes ?? 'Every package includes', { x: M, y: ly, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'List title', color: pal.accent, maxLines: 1 });
  const colW = (W - 2 * M - 4 * u) / 2, per = Math.ceil(items.length / 2);
  items.forEach((it, i) => {
    const x = M + Math.floor(i / per) * (colW + 4 * u), y = ly + 6 * u + (i % per) * 6.4 * u;
    c.icon('lucide:circle-check', x, y + 0.2 * u, 3.4 * u, pal.accent, 'Check');
    c.text(it, { x: x + 5 * u, y, w: colW - 5 * u, size: 2.9 * u, name: 'Included', color: pal.ink, maxLines: 1 });
  });
  c.rect(0, H - 13 * u, W, 13 * u, pal.ink, 'Footer band');
  B.vc(c.text(k.note ?? k.date ?? '', { x: M, y: 0, w: W * 0.5, size: 2.6 * u, name: 'Note', color: pal.bg, maxLines: 2 }), H - 6.5 * u);
  B.vc(c.text([k.phone, k.web].filter(Boolean).join('\n'), { x: W * 0.55, y: 0, w: W * 0.45 - M, size: 2.8 * u, role: 'head', weight: 600, name: 'Contact', color: pal.bg, align: 'right', maxLines: 2 }), H - 6.5 * u);
}

/* 38. Swiss grid poster: giant word/number, photo block, info columns. */
export function b4PosterSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const cols = 6, gw = (W - 2 * M) / cols;
  for (let i = 1; i < cols; i++) c.rect(M + i * gw, 0, 0.1 * u, H, withAlpha(pal.ink, 0.08), 'Grid line');
  const big = c.text(k.labels?.word ?? k.off ?? k.head, { x: M - 1 * u, y: M, w: W - 2 * M + 2 * u, size: 30 * u, role: 'num', name: 'Big word', color: pal.accent, maxLines: 1, lineH: 0.88 });
  const py = big.y + big.h + 3 * u, phh = H * 0.36;
  B.ph(c, M + 2 * gw, py, 4 * gw, phh, 'none', k.labels?.photo);
  B.lines(c, M, 2 * gw - 3 * u, py, py + phh, [
    { s: k.kicker, size: 2.4 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.sub, size: 2.6 * u, color: pal.ink, lines: 12, name: 'Subheading' },
  ], { gap: 2 * u, anchor: 'top' });
  const y0 = py + phh + 5 * u;
  const hb = B.lines(c, M, W - 2 * M, y0, H - 26 * u, [
    { s: k.head, size: 10 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', lineH: 0.95 },
  ], { gap: 1 * u });
  const rows = S.detailRows(k, 3);
  const iy = Math.max(hb.bottom + 4 * u, H - 22 * u);
  c.rect(M, iy, W - 2 * M, 0.5 * u, pal.ink, 'Rule');
  const cw3 = (W - 2 * M) / 3;
  rows.forEach((r, i) => {
    c.icon(r.icon, M + i * cw3, iy + 3 * u, 3.4 * u, pal.accent, 'Info icon');
    c.text(r.text, { x: M + i * cw3, y: iy + 8 * u, w: cw3 - 3 * u, size: 2.6 * u, name: 'Info', color: pal.ink, maxLines: 2 });
  });
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 1 * u, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1, align: 'right' });
}

/* 39. Framed photo poster: full-bleed photo, centred card with title, details and CTA. */
export function b4PosterFrame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (!p) c.rect(0, 0, W, H, lin(160, pal.accent2, pal.accent), 'Photo fallback');
  const M = 9 * u;
  c.rect(M - 2 * u, M - 2 * u, W - 2 * M + 4 * u, H - 2 * M + 4 * u, { t: 'none' }, 'Outer frame', { stroke: { c: '#ffffff', w: 0.5 * u } });
  const cw = W * 0.7, ch = H * 0.42, cx = (W - cw) / 2, cy = H - M - ch - 4 * u;
  c.rect(cx, cy, cw, ch, pal.surface, 'Title card', { shadow: B.soft(c, 0.25, 1, 5) });
  c.rect(cx + 2 * u, cy + 2 * u, cw - 4 * u, ch - 4 * u, { t: 'none' }, 'Card rule', { stroke: { c: pal.accent, w: 0.25 * u } });
  B.lines(c, cx + 7 * u, cw - 14 * u, cy + 6 * u, cy + ch - 6 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Subheading' },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 2.6 * u, role: 'label', color: pal.ink, lines: 2, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u, extra: () => (k.cta ? [pill(c, k.cta, { x: W / 2, y: 0, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' })] : []) });
  if (k.brand) {
    const t = c.text(k.brand, { x: M, y: M + 2 * u, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Brand', color: '#ffffff', align: 'center', maxLines: 1 });
    c.hug(t, 4 * u);
    const r = c.rect(t.x - 1.5 * u, t.y - 1 * u, t.w + 3 * u, t.h + 2 * u, withAlpha('#111111', 0.85), 'Brand plate');
    c.drop(r); c.objs.splice(c.objs.indexOf(t), 0, r);
  }
}

/* 40. Seminar / workshop poster: rising bar art, title, speakers list, date & venue, register CTA. items: "Name|role" */
export function b4PosterSeminar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  const ah = H * 0.3;
  const vals = [0.25, 0.38, 0.33, 0.52, 0.47, 0.66, 0.6, 0.82, 0.95];
  c.path(M, M, W - 2 * M, ah, B.barsD(W - 2 * M, ah, vals, 0.45, 1 * u), withAlpha(pal.accent, 0.22), 'Chart bars');
  c.path(M, M, W - 2 * M, ah, B.lineChartD(W - 2 * M, ah * 0.92, vals.map((v) => v * 0.9), 0.8 * u), pal.accent, 'Trend line');
  B.brand(c, k.brand, M, M, 2.6 * u, pal.ink, pal.accent);
  const hb = B.lines(c, M, W - 2 * M, M + ah + 4 * u, M + ah + 40 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 9 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { gap: 1.8 * u });
  const sp = B.rows(k).slice(0, 4);
  const sy = hb.bottom + 5 * u;
  const cw = (W - 2 * M - 4 * u) / 2;
  sp.forEach(([n, r], i) => {
    const x = M + (i % 2) * (cw + 4 * u), y = sy + Math.floor(i / 2) * 12 * u;
    S.monogram(c, n ?? '', x + 4.5 * u, y + 4.5 * u, 4.5 * u, pal.ink, pal.bg);
    c.text(n ?? '', { x: x + 11 * u, y: y + 0.5 * u, w: cw - 12 * u, size: 3 * u, role: 'head', name: 'Speaker', color: pal.ink, maxLines: 1 });
    c.text(r ?? '', { x: x + 11 * u, y: y + 4.6 * u, w: cw - 12 * u, size: 2.4 * u, name: 'Speaker role', color: pal.muted, maxLines: 2 });
  });
  const by = H - 22 * u;
  c.rect(0, by, W, 22 * u, pal.ink, 'Info band');
  const rows = S.detailRows(k, 3);
  const L = iconList(c, rows, { x: M, y: by + 4 * u, w: W * 0.55, size: 2.7 * u, color: pal.bg, iconColor: pal.accent2, gap: 1 * u });
  void L;
  if (k.cta) pill(c, k.cta, { x: W - M, y: by + 7 * u, size: 3 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Call to action' });
  if (k.price) c.text(k.price, { x: W * 0.6, y: by + 15 * u, w: W * 0.4 - M, size: 2.6 * u, name: 'Fee', color: pal.bg, align: 'right', maxLines: 1 });
  void ([] as Obj[]);
}
