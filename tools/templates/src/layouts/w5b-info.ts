/**
 * W5-B animated posts: tips / how-to + hiring (1:1 and 4:5). b5TipsCarousel is multi-page (slide/push transitions).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, ONE, done, tall, box, lab, on, T, col, cta, foot, F, hface, mix, alpha, frame, grad, radial, pp, parts, dots, checkD, crossD,
  arrowR, chair, strap, sparkles, slashes, rrect, ringD, blob, plusField,
} from './w5b-kit.ts';

/* ============================== TIPS ============================== */

/** Numbered list: big outlined numerals on a connecting line, items rise one by one. */
export function b5TipsNumbered(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.rect(0, 0, W, 1.4 * u, pal.accent, 'Top bar'), E('wipe', 0, 700));
  const head = col(c, M, w, M, M + (t ? 26 : 22) * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 9 : 7.6) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 100));
  an(head.o.Headline, E('rise', 250));
  const items = (k.items ?? []).slice(0, 5);
  const y0 = head.bottom + 5 * u, y1 = H - M - 6 * u;
  const rh = (y1 - y0) / items.length;
  const nW = 15 * u;
  an(c.rect(M + nW / 2 - 0.2 * u, y0 + rh * 0.3, 0.4 * u, rh * (items.length - 1), pal.deco, 'Connector'), E('wipe', 500, 900));
  const descs = parts(lab(k, 'descs'));
  items.forEach((it, i) => {
    const y = y0 + i * rh;
    const disc = c.ellipse(M + nW / 2 - rh * 0.3, y + rh * 0.3 - rh * 0.3, rh * 0.6, rh * 0.6, pal.bg, `Number ${i + 1} disc`, { stroke: { c: pal.accent, w: 0.5 * u } });
    const n = T(c, String(i + 1).padStart(2, '0'), M + nW / 2 - rh * 0.3, 0, rh * 0.6, Math.min(rh * 0.3, 6 * u), on(pal.accent, pal.bg, 3.2), { name: `Number ${i + 1}`, face: hface(c, k, F.black()), align: 'center', lines: 1 });
    n.y = y + rh * 0.3 - n.h / 2;
    const tx = M + nW + 3 * u, tw = W - M - tx;
    const tt = T(c, it, tx, 0, tw, (t ? 4.6 : 4) * u, pal.ink, { name: `Tip ${i + 1}`, face: hface(c, k), lines: 1 });
    const dd = descs[i] ? T(c, descs[i], tx, 0, tw, 2.8 * u, pal.muted, { name: `Tip ${i + 1} detail`, lines: 2 }) : null;
    const hh = tt.h + (dd ? 0.6 * u + dd.h : 0);
    tt.y = y + rh * 0.3 - hh / 2; if (dd) dd.y = tt.y + tt.h + 0.6 * u;
    an([disc, n], E('pop', 700 + i * 260));
    an([tt, dd], E('rise', 780 + i * 260));
  });
  an(foot(c, k, H - M - 2.6 * u, M, W - M, 2.6 * u, pal.muted), E('fade', 2200));
  done(c, Math.min(10000, 6500 + items.length * 600));
}

/** 2 x 2 tip cards with icon discs, header on top. */
export function b5TipsCards(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 6);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  an(c.path(0, 0, W, H, plusField(W, H, r, 18, 1.8 * u), alpha(oa, 0.15), 'Pluses'), E('fade', 0));
  const head = col(c, M, w, M, M + (t ? 24 : 20) * u, [
    { s: k.kicker, size: 3 * u, color: oa, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 8.6 : 7.4) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { anchor: 'top', align: 'center' });
  an(head.o.Kicker, E('fade', 100));
  an(head.o.Headline, E('rise', 250));
  const items = (k.items ?? []).slice(0, 4);
  const icons = k.icons ?? [];
  const g = 3 * u;
  const y0 = head.bottom + 5 * u, y1 = H - M - 5 * u;
  const cw = (w - g) / 2, ch = (y1 - y0 - g) / 2;
  const ink = on(pal.ink, pal.surface);
  items.forEach((it, i) => {
    const x = M + (i % 2) * (cw + g), y = y0 + Math.floor(i / 2) * (ch + g);
    const card = c.rect(x, y, cw, ch, pal.surface, `Card ${i + 1}`, { radius: 2.4 * u });
    const D = Math.min(ch * 0.36, 12 * u);
    const disc = c.ellipse(x + 4 * u, y + 4 * u, D, D, pal.bg2, `Icon ${i + 1} disc`);
    const ic = c.icon(icons[i] ?? 'lucide:lightbulb', x + 4 * u + D * 0.22, y + 4 * u + D * 0.22, D * 0.56, on(pal.accent, pal.bg2, 3), `Icon ${i + 1}`);
    const tt = T(c, it, x + 4 * u, y + 4 * u + D + 2.4 * u, cw - 8 * u, (t ? 5 : 4.4) * u, ink, { name: `Tip ${i + 1}`, face: hface(c, k), lines: 4, maxH: ch - D - 9 * u });
    an([card, disc, ic, tt], E('pop', 600 + i * 220, 550));
    if (i === 0) an(ic, E('pop', 600, 550), LP('hop', 2600));
  });
  an(foot(c, k, H - M * 0.6 - 2.6 * u, M, W - M, 2.5 * u, oa, { center: true }), E('fade', 1800));
  done(c, 7500);
}

/** Multi-page tips carousel: cover, one page per tip (number, title, detail), end card. */
export function b5TipsCarousel(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  const trs = ['slide', 'push', 'slide', 'push', 'slide'];
  // cover
  c.page.name = 'Cover';
  c.bg(pal.accent);
  const oa = pal.onAccent;
  an(c.path(W * 0.45, -H * 0.1, W * 0.7, W * 0.7, blob(W * 0.7, W * 0.7, r, 8, 0.18), alpha(oa, 0.12), 'Blob'), E('pop', 0, 700), LP('breathe', 4000));
  const cov = col(c, M, w, M, H - M - 14 * u, [
    { s: k.kicker, size: 3.4 * u, color: oa, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 13 : 11.5) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 4, gap: 1.4 },
  ], { anchor: 'bottom' });
  an(cov.o.Kicker, E('fade', 200));
  an(cov.o.Headline, E('rise', 350, 800));
  const sw = T(c, lab(k, 'swipe', 'Swipe for tips'), M, H - M - 6 * u, w * 0.6, 3 * u, oa, { name: 'Swipe hint', role: 'label', lines: 1 });
  c.hug(sw, 2);
  an(sw, E('fade', 1000));
  an(c.path(sw.x + sw.w + 2 * u, sw.y + sw.h / 2 - 1.6 * u, 7 * u, 3.2 * u, arrowR(7 * u, 3.2 * u), oa, 'Swipe arrow'), E('pan', 1100), LP('hop', 1400));
  done(c, 3500);
  const items = (k.items ?? []).slice(0, 4);
  const descs = parts(lab(k, 'descs'));
  items.forEach((it, i) => {
    c.newPage(`Tip ${i + 1}`, i % 2 ? pal.bg2 : pal.bg);
    const p = c.page;
    an(c.path(W - M - 18 * u, M, 18 * u, 18 * u, dots(18 * u, 18 * u, 5, 5, 0.5 * u), pal.deco, 'Dots'), E('fade', 0));
    const num = T(c, String(i + 1).padStart(2, '0'), M - 1 * u, M, w * 0.6, (t ? 38 : 32) * u, on(pal.accent, [pal.bg, pal.bg2], 3), { name: 'Number', face: hface(c, k, F.black()), lines: 1, lineH: 0.9 });
    an(num, E('stomp', 300, 500));
    const res = col(c, M, w, num.y + num.h + 4 * u, H - M - 14 * u, [
      { s: it, size: (t ? 11 : 9.6) * u, color: pal.ink, face: hface(c, k), name: 'Tip', lines: 3 },
      (kk: number) => [c.rect(M, 0, 12 * u * Math.max(kk, 0.8), Math.max(3, 0.5 * u), pal.accent, 'Rule')],
      { s: descs[i], size: (t ? 4.6 : 4.2) * u, color: pal.muted, name: 'Detail', lines: 4 },
    ], { anchor: 'middle', gap: 3.4 });
    an(res.o.Tip, E('rise', 500));
    an(res.o.Rule, E('wipe', 800));
    an(res.o.Detail, E('fade', 950));
    const pbY = H - M - 4.4 * u, pbW = w * 0.55;
    an(c.rect(M, pbY + 1.2 * u, pbW, 0.8 * u, pal.deco, 'Progress track', { radius: 0.4 * u }), E('fade', 200));
    an(c.rect(M, pbY + 1.2 * u, (pbW * (i + 1)) / items.length, 0.8 * u, pal.accent, 'Progress', { radius: 0.4 * u }), E('wipe', 600, 700));
    an(T(c, `${i + 1} / ${items.length}`, W / 2, pbY, W / 2 - M, 2.6 * u, pal.muted, { name: 'Page count', role: 'label', lines: 1, align: 'right' }), E('fade', 1100));
    done(c, 4000, { type: trs[i % trs.length]!, ms: 500 }, p);
  });
  // end card
  c.newPage('End', pal.dark ? pal.bg2 : pal.ink);
  const p = c.page;
  const bg = pal.dark ? pal.bg2 : pal.ink;
  const ink = on('#ffffff', bg);
  const end = col(c, M, w, M, H - M, [
    { s: lab(k, 'endKicker', 'Found this useful?'), size: 3.4 * u, color: on(pal.accent, bg, 3.2), role: 'label', name: 'End kicker', lines: 1, align: 'center' },
    { s: lab(k, 'end', 'Save it for later and share it with a friend.'), size: (t ? 8 : 7) * u, color: ink, face: hface(c, k), name: 'End headline', lines: 3, align: 'center', gap: 1.4 },
    (kk: number) => cta(c, k.cta ?? 'Follow for more', W / 2, 0, 3.2 * u * Math.max(kk, 0.85), pal.accent, pal.onAccent, 'center'),
    { s: k.handle ?? k.brand, size: 2.8 * u, color: ink, role: 'label', name: 'Handle', lines: 1, align: 'center', gap: 2 },
  ], { align: 'center', gap: 4 });
  an(end.o['End kicker'], E('fade', 300));
  an(end.o['End headline'], E('rise', 450));
  an(end.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 900), LP('pulse', 1500));
  an(end.o.Handle, E('fade', 1100));
  done(c, 4000, { type: 'dissolve', ms: 500 }, p);
}

/** Clipboard checklist: board with clip, rows of boxes, check marks pop in sequence. */
export function b5TipsChecklist(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  c.bg(grad(160, pal.bg, pal.bg2));
  const bw = W * 0.8, bh = H * (t ? 0.82 : 0.84), bx = (W - bw) / 2, by = H - bh - 3 * u;
  const board = pal.dark ? pal.surface : mix(pal.accent, '#000000', 0.12);
  an(c.rect(bx, by, bw, bh, board, 'Clipboard', { radius: 3 * u }), E('rise', 0, 700));
  const sheet = pal.surface === board ? mix(board, '#ffffff', 0.9) : '#ffffff';
  an(c.rect(bx + 3 * u, by + 6 * u, bw - 6 * u, bh - 9 * u, sheet, 'Paper', { radius: 1.2 * u }), E('rise', 150, 700));
  const cw = 26 * u;
  an(c.rect(W / 2 - cw / 2, by - 2.5 * u, cw, 9 * u, mix(pal.ink, '#888888', 0.4), 'Clip', { radius: 1.6 * u }), E('drop', 400));
  const ink = on(pal.ink, sheet), acc = on(pal.accent, sheet, 3.2), mut = on(pal.muted, sheet);
  const px = bx + 9 * u, pw = bw - 18 * u;
  const head = col(c, px, pw, by + 12 * u, by + (t ? 34 : 30) * u, [
    { s: k.kicker, size: 2.9 * u, color: acc, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 7.6 : 6.4) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 0.8 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 600));
  an(head.o.Headline, E('rise', 750));
  const items = (k.items ?? []).slice(0, 6);
  const y0 = head.bottom + 4 * u, y1 = by + bh - 10 * u;
  const rh = Math.min(13 * u, (y1 - y0) / items.length);
  const bs = Math.min(5.4 * u, rh * 0.6);
  items.forEach((it, i) => {
    const y = y0 + i * rh;
    const boxO = c.rect(px, y + rh / 2 - bs / 2, bs, bs, { t: 'none' }, `Box ${i + 1}`, { radius: 0.8 * u, stroke: { c: acc, w: Math.max(2, 0.4 * u) } });
    const ck = c.path(px + bs * 0.05, y + rh / 2 - bs * 0.55, bs * 1.1, bs * 1.1, checkD(bs * 1.1), pal.accent, `Check ${i + 1}`);
    const tt = T(c, it, px + bs + 3 * u, 0, pw - bs - 3 * u, (t ? 3.9 : 3.5) * u, ink, { name: `Item ${i + 1}`, lines: 2 });
    tt.y = y + rh / 2 - tt.h / 2;
    const ln = c.rect(px, y + rh - 1, pw, 1.5, alpha(mut, 0.25), `Row line ${i + 1}`);
    an([boxO, tt, ln], E('fade', 1000 + i * 200));
    an(ck, E('pop', 1250 + i * 250, 400));
  });
  const bl = k.brand ?? k.handle;
  if (bl) an(T(c, bl, px, by + bh - 7.6 * u, pw, 2.4 * u, mut, { name: 'Brand', role: 'label', lines: 1, align: 'center' }), E('fade', 2400));
  done(c, 8000);
}

/** Do / Don't columns with check and cross badges, header across the top. */
export function b5TipsDoDont(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 6);
  const t = tall(c);
  c.bg(pal.bg);
  const head = col(c, M, w, M, M + (t ? 24 : 20) * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 8.6 : 7.4) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { anchor: 'top', align: 'center' });
  an(head.o.Kicker, E('fade', 0));
  an(head.o.Headline, E('rise', 150));
  const g = 3 * u, cw = (w - g) / 2;
  const y0 = head.bottom + 5 * u, y1 = H - M - 5 * u;
  const good = '#1f8a5b', bad = '#c0392b';
  const cols: [string, string, string[], string][] = [
    [lab(k, 'do', 'Do'), good, (k.items ?? []).slice(0, 4), 'check'],
    [lab(k, 'dont', "Don't"), bad, parts(lab(k, 'donts')).slice(0, 4), 'cross'],
  ];
  cols.forEach(([title, colr, list, kind], ci) => {
    const x = M + ci * (cw + g);
    const tint = mix(colr, '#ffffff', pal.dark ? 0.0 : 0.88);
    const panel = c.rect(x, y0, cw, y1 - y0, pal.dark ? mix(colr, pal.bg, 0.75) : tint, `${title} panel`, { radius: 2.4 * u });
    const B = 9 * u;
    const badge = c.ellipse(x + cw / 2 - B / 2, y0 + 4 * u, B, B, colr, `${title} badge`);
    const mark = c.path(x + cw / 2 - B * 0.28, y0 + 4 * u + B * 0.22, B * 0.56, B * 0.56, kind === 'check' ? checkD(B * 0.56) : crossD(B * 0.56, 0.16), '#ffffff', `${title} mark`);
    const panelBg = pal.dark ? mix(colr, pal.bg, 0.75) : tint;
    const tt = T(c, title, x, y0 + 4 * u + B + 2 * u, cw, 4.6 * u, on(colr, panelBg, 3.2), { name: `${title} title`, face: hface(c, k), align: 'center', lines: 1 });
    an([panel], E(ci ? 'pan-right' : 'pan', 400, 700));
    an([badge, mark], E('pop', 800 + ci * 150), ci === 0 ? LP('hop', 2600) : undefined);
    an(tt, E('fade', 900 + ci * 150));
    const ly0 = tt.y + tt.h + 3 * u, rh = (y1 - 3 * u - ly0) / Math.max(1, list.length);
    list.forEach((it, i) => {
      const lt = T(c, it, x + 4 * u, 0, cw - 8 * u, (t ? 4.4 : 4) * u, on(pal.ink, panelBg), { name: `${title} item ${i + 1}`, lines: 3, align: 'center', maxH: rh - 1 * u });
      lt.y = ly0 + i * rh + (rh - lt.h) / 2;
      an(lt, E('rise', 1100 + i * 220 + ci * 110));
    });
  });
  an(foot(c, k, H - M * 0.55 - 2.5 * u, M, W - M, 2.5 * u, pal.muted, { center: true }), E('fade', 2300));
  done(c, 8000);
}

/* ============================== HIRING ============================== */

/** Huge stacked "We're hiring" type, role pills, apply CTA with moving arrow. */
export function b5HireBig(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  an(c.path(0, H * 0.7, W, H * 0.3, slashes(W, H * 0.3, 30, 0.12), alpha(oa, 0.1), 'Stripes'), E('fade', 0));
  const words = parts(lab(k, 'big', "We're|hiring"));
  const big = col(c, M, w, M + 6 * u, t ? H * 0.5 : H * 0.44, words.map((s, i) => ({ s, size: (t ? 24 : 21) * u, color: i === words.length - 1 ? on(pal.dark ? pal.accent2 : oa, pal.accent, 3) : oa, face: hface(c, k, F.black()), name: `Big ${i + 1}`, lines: 1, upper: true, gap: 0 })), { anchor: 'top', gap: 0 });
  words.forEach((_, i) => an(big.o[`Big ${i + 1}`], E(i % 2 ? 'pan-right' : 'pan', 100 + i * 200, 700)));
  if (k.kicker) an(T(c, k.kicker, M, M * 0.75, w, 3 * u, oa, { name: 'Kicker', role: 'label', lines: 1 }), E('fade', 0));
  const roles = (k.items ?? []).slice(0, 4);
  let x = M, y = big.bottom + 5 * u;
  roles.forEach((rl, i) => {
    const m = cta(c, rl, x, y, 3 * u, pal.dark ? pal.bg : oa, pal.dark ? pal.ink : on(pal.ink, oa), 'left', { name: `Role ${i + 1}` });
    if (m[0] && m[0].x + m[0].w > W - M) { for (const o of m) { o.x -= x - M; o.y += m[0].h + 2 * u; } x = M; y += m[0].h + 2 * u; }
    x = (m[0]?.x ?? x) + (m[0]?.w ?? 0) + 2 * u;
    an(m, E('pop', 700 + i * 150));
  });
  const ry = y + 9 * u;
  const res = col(c, M, w, ry, H - M - 16 * u, [
    { s: k.sub, size: (t ? 4 : 3.5) * u, color: oa, name: 'Subheading', lines: 3 },
  ], { anchor: t ? 'bottom' : 'top' });
  an(res.o.Subheading, E('fade', 1300));
  const cbg = pal.dark ? pal.bg : pal.ink;
  const cb = cta(c, k.cta ?? 'Apply now', M, H - M - 6.4 * u, 3.2 * u, cbg, on(pal.accent, cbg, 4.6), 'left');
  an(cb, E('pop', 1500));
  if (cb[0]) an(c.path(cb[0].x + cb[0].w + 2.4 * u, cb[0].y + cb[0].h / 2 - 1.8 * u, 8 * u, 3.6 * u, arrowR(8 * u, 3.6 * u), oa, 'Arrow'), E('pan', 1650), LP('hop', 1400));
  const bl = k.email ?? k.web;
  if (bl) an(T(c, bl, M, H - M - 13 * u, w, 2.8 * u, oa, { name: 'Contact', lines: 1 }), E('fade', 1800));
  done(c, 7000);
}

/** Empty chair under a spotlight: "your seat is waiting", role, location, CTA. */
export function b5HireSeat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  const bg = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.2);
  c.bg(bg);
  const light = pal.dark ? pal.accent2 : pal.accent;
  const cx = W / 2, top = 0, ch = (t ? 28 : 21) * u, cy = t ? H * 0.36 : H * 0.28;
  an(c.path(cx - W * 0.32, top, W * 0.64, cy + ch, pp([[W * 0.27, 0], [W * 0.37, 0], [W * 0.64, cy + ch], [0, cy + ch]]), alpha(light, 0.16), 'Spotlight'), E('fade', 0, 900), LP('breathe', 3600));
  an(c.ellipse(cx - 22 * u, cy + ch - 3 * u, 44 * u, 6 * u, alpha(light, 0.35), 'Floor light'), E('fade', 300));
  const [cd, cushion] = chair(ch * 1.05, ch);
  an(c.path(cx - ch * 0.525, cy, ch * 1.05, ch, cd, light, 'Chair'), E('drop', 500, 700));
  an(c.path(cx - ch * 0.525, cy, ch * 1.05, ch, cushion, mix(light, '#ffffff', 0.35), 'Chair cushion'), E('drop', 500, 700));
  const ink = on('#ffffff', bg);
  const res = col(c, M, w, cy + ch + 5 * u, H - M - 9 * u, [
    { s: k.head, size: (t ? 10 : 9) * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center' },
    { s: k.role, size: 4.4 * u, color: on(light, bg, 3.2), role: 'label', name: 'Role', lines: 2, align: 'center', gap: 1.6 },
    { s: [k.place, k.note].filter(Boolean).join('  ·  '), size: 3 * u, color: on('#d0d0d8', bg), name: 'Details', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(res.o.Headline, E('rise', 900));
  an(res.o.Role, E('fade', 1200));
  an(res.o.Details, E('fade', 1400));
  an(cta(c, k.cta ?? 'Apply now', cx, H - M - 6.6 * u, 3.1 * u, light, on(bg, light, 4.6), 'center'), E('pop', 1700), LP('pulse', 1800));
  if (k.kicker) an(T(c, k.kicker, M, M * 0.7, w, 3 * u, ink, { name: 'Kicker', role: 'label', lines: 1, align: 'center' }), E('fade', 200));
  done(c, 7000);
}

/** Lanyard ID badge drops in: empty photo frame, "join us as", role, team, apply-by date. */
export function b5HireBadge(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.4, 0.9));
  an(c.path(0, 0, W, H, sparkles(W, H, r, 14, 1.4 * u, 3 * u), pal.accent2, 'Sparkles', { opacity: 0.6 }), E('fade', 1200), LP('breathe', 3000));
  const bw = (t ? 56 : 52) * u, bh = bw * 1.3, bx = W / 2 - bw / 2, by = t ? H * 0.2 : H * 0.1;
  an(c.path(W / 2 - 6 * u, 0, 12 * u, by + 2 * u, strap(12 * u, by + 2 * u), pal.accent, 'Lanyard'), E('drop', 0, 600));
  const card = c.rect(bx, by, bw, bh, pal.surface, 'Badge', { radius: 3 * u, shadow: { c: alpha('#000000', 0.22), x: 0, y: 1.5 * u, blur: 5 * u } });
  const slot = c.rect(W / 2 - 5 * u, by + 2.4 * u, 10 * u, 1.6 * u, pal.deco, 'Badge slot', { radius: 0.8 * u });
  const band = c.rect(bx, by + 6 * u, bw, 9 * u, pal.accent, 'Badge band');
  const bt = T(c, k.brand ?? 'Join the team', bx + 3 * u, 0, bw - 6 * u, 3.2 * u, pal.onAccent, { name: 'Brand', role: 'label', lines: 1, align: 'center' });
  bt.y = by + 6 * u + 4.5 * u - bt.h / 2;
  an([card, slot, band, bt], E('drop', 200, 800));
  const D = bw * 0.36;
  const ph = frame(c, W / 2 - D / 2, by + 18 * u, D, D, 'circle', 'none', { name: 'Photo frame', stroke: { c: pal.surface, w: 0.8 * u } });
  an(ph, E('pop', 800));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2), mut = on(pal.muted, pal.surface);
  const res = col(c, bx + 4 * u, bw - 8 * u, by + 18 * u + D + 3 * u, by + bh - 4 * u, [
    { s: k.kicker ?? 'Join us as', size: 2.8 * u, color: mut, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.role, size: (t ? 6.4 : 5.4) * u, color: ink, face: hface(c, k), name: 'Role', lines: 2, align: 'center', gap: 0.8 },
    { s: k.place, size: 2.8 * u, color: acc, role: 'label', name: 'Details', lines: 2, align: 'center', gap: 1 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 1000));
  an(res.o.Role, E('rise', 1150));
  an(res.o.Details, E('fade', 1350));
  const low = col(c, M, w, by + bh + 3 * u, H - M * 0.5, [
    { s: [k.date, k.email ?? k.web].filter(Boolean).join('  ·  '), size: 2.9 * u, color: pal.ink, role: 'label', name: 'Apply by', lines: 2, align: 'center' },
  ], { align: 'center' });
  an(low.o['Apply by'], E('fade', 1600));
  done(c, 7000);
}

/** Open roles list: each row = role, tags, arrow; rows pan in. */
export function b5HireRoles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  const head = col(c, M, w, M, M + (t ? 26 : 22) * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 9 : 7.6) * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 0));
  an(head.o.Headline, E('rise', 150));
  const roles = (k.items ?? []).slice(0, 5);
  const tags = parts(lab(k, 'tags'));
  const y0 = head.bottom + 4 * u, y1 = H - M - 11 * u;
  const rh = Math.min((t ? 19 : 16) * u, (y1 - y0) / roles.length);
  roles.forEach((rl, i) => {
    const y = y0 + i * rh;
    const row = c.rect(M, y, w, rh - 2 * u, pal.surface, `Row ${i + 1}`, { radius: 1.8 * u, stroke: { c: pal.deco, w: 2 } });
    const ink = on(pal.ink, pal.surface);
    const nm = T(c, rl, M + 4 * u, 0, w - 22 * u, (t ? 4.6 : 4) * u, ink, { name: `Role ${i + 1}`, face: hface(c, k), lines: 1 });
    const tg = tags[i] ? T(c, tags[i], M + 4 * u, 0, w - 22 * u, 2.6 * u, on(pal.muted, pal.surface), { name: `Role ${i + 1} tags`, role: 'label', lines: 1 }) : null;
    const hh = nm.h + (tg ? 0.6 * u + tg.h : 0);
    nm.y = y + (rh - 2 * u) / 2 - hh / 2; if (tg) tg.y = nm.y + nm.h + 0.6 * u;
    const D = Math.min(8 * u, rh - 5 * u);
    const ar = c.ellipse(W - M - 4 * u - D, y + (rh - 2 * u) / 2 - D / 2, D, D, pal.accent, `Role ${i + 1} button`);
    const aw = c.path(W - M - 4 * u - D + D * 0.25, y + (rh - 2 * u) / 2 - D * 0.18, D * 0.5, D * 0.36, arrowR(D * 0.5, D * 0.36), pal.onAccent, `Role ${i + 1} arrow`);
    an([row, nm, tg, ar, aw], E('pan-right', 500 + i * 200, 650));
  });
  const res = col(c, M, w, H - M - 9 * u, H - M, [
    { s: [k.email ?? k.web, k.brand].filter(Boolean).join('  ·  '), size: 2.9 * u, color: pal.muted, role: 'label', name: 'Contact', lines: 2 },
  ], { anchor: 'bottom' });
  an(res.o.Contact, E('fade', 1800));
  done(c, Math.min(9000, 6500 + roles.length * 400));
}

/** Role headline + perk grid (3 x 2 icon tiles), CTA and email. */
export function b5HirePerks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg2);
  an(c.rect(0, 0, W, t ? H * 0.36 : H * 0.38, pal.accent, 'Top panel'), E('wipe', 0, 700));
  const oa = pal.onAccent;
  const head = col(c, M, w, M, (t ? H * 0.36 : H * 0.38) - 5 * u, [
    { s: k.kicker, size: 3 * u, color: oa, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 9.6 : 8) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
    { s: k.role ? `${k.role}${k.place ? '  ·  ' + k.place : ''}` : undefined, size: 3.2 * u, color: oa, name: 'Role', lines: 2, gap: 1.4 },
  ], { anchor: 'middle' });
  an(head.o.Kicker, E('fade', 300));
  an(head.o.Headline, E('rise', 450));
  an(head.o.Role, E('fade', 700));
  const perks = (k.items ?? []).slice(0, 6);
  const icons = k.icons ?? [];
  const cols = 3, g = 2.6 * u;
  const y0 = (t ? H * 0.36 : H * 0.38) + 5 * u, y1 = H - M - 10 * u;
  const rows = Math.ceil(perks.length / cols);
  const cw = (w - (cols - 1) * g) / cols, ch = (y1 - y0 - (rows - 1) * g) / rows;
  const ink = on(pal.ink, pal.surface);
  perks.forEach((p, i) => {
    const x = M + (i % cols) * (cw + g), y = y0 + Math.floor(i / cols) * (ch + g);
    const tile = c.rect(x, y, cw, ch, pal.surface, `Perk ${i + 1} tile`, { radius: 2 * u });
    const s = Math.min(8 * u, ch * 0.34);
    const ic = c.icon(icons[i] ?? 'lucide:check', x + cw / 2 - s / 2, y + ch * 0.18, s, on(pal.accent, pal.surface, 3), `Perk ${i + 1} icon`);
    const tt = T(c, p, x + 2 * u, y + ch * 0.18 + s + 1.6 * u, cw - 4 * u, (t ? 3.2 : 2.9) * u, ink, { name: `Perk ${i + 1}`, align: 'center', lines: 2, maxH: ch - s - ch * 0.18 - 2.4 * u });
    an([tile, ic, tt], E('pop', 800 + i * 140, 500));
  });
  an(cta(c, k.cta ?? 'Apply now', M, H - M - 6.6 * u, 3.1 * u, pal.ink, on(pal.bg2, pal.ink, 4.6), 'left'), E('pop', 1800), LP('pulse', 1800));
  const bl = k.email ?? k.web ?? k.brand;
  if (bl) an(T(c, bl, W / 2, H - M - 4.6 * u, W / 2 - M, 2.6 * u, on(pal.muted, pal.bg2), { name: 'Contact', align: 'right', lines: 1 }), E('fade', 1900));
  done(c, 7500);
}

void ONE; void rrect; void ringD;
