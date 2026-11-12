/**
 * W4-A news + civic (neutral, fictional) social layouts. Adapt to square, 4:5, story/pin and 16:9 (x-post).
 * Original compositions written for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { dateTile, monogram, iconList, card } from './social3kit.ts';
import {
  fr, zones, tblock, foot, label, onColor, pill, K, withAlpha, mix, ballotBox, checkD, podium, mic, gauge, megaphone, waves, pp, rrect, disc, stars,
} from './w4a-kit.ts';

const ph = (k: Copy, d = 'city', n = 1) => (n === 1 ? k.labels?.photo : k.labels?.[`photo${n}`]) ?? d;
const lb = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;

/** Breaking news: red flag bar + live dot, photo with scrim, big headline, ticker strip. */
export function w4aBreaking(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const tickH = 7.5 * u;
  if (F.wide) {
    const pw = W * 0.46;
    K.photo(c, ph(k), 0, 0, pw, H - tickH, 'none');
    c.rect(pw - 0.8 * u, 0, 0.8 * u, H - tickH, pal.accent, 'Photo edge');
  } else {
    const pH = H * (F.tall ? 0.42 : F.port ? 0.44 : 0.4);
    K.photo(c, ph(k), 0, 0, W, pH, 'none');
    K.scrim(c, 0, pH * 0.55, W, pH * 0.45, pal.bg, 180, 0, 'Photo fade');
  }
  // flag bar
  const fy = M;
  const [fl] = pill(c, lb(k, 'flag', 'BREAKING'), { x: M, y: fy, size: 3 * u, bg: pal.accent, color: pal.onAccent, radius: 0.6 * u, name: 'Breaking flag' });
  const lx = fl.x + fl.w;
  c.rect(lx, fy, 12 * u, fl.h, '#ffffff', 'Live box');
  c.circle(lx + 2.6 * u, fy + fl.h / 2, 1 * u, '#e11d2e', 'Live dot');
  const lv = label(c, lb(k, 'live', 'LIVE'), lx + 4.4 * u, 0, 2.6 * u, '#141414', { name: 'Live' });
  c.hug(lv); K.centerY(lv, fy + fl.h / 2);
  const tb = F.wide ? { x: W * 0.46 + 5 * u, y: M + 10 * u, w: W * 0.54 - 5 * u - M, h: H - tickH - M - 18 * u } : { x: M, y: H * (F.tall ? 0.44 : 0.42), w: W - 2 * M, h: H - tickH - H * (F.tall ? 0.44 : 0.42) - 12 * u };
  tblock(c, k, tb, { head: (F.wide ? 8.5 : 8) * u, headLines: 4, kicker: 'text', anchor: F.wide ? 'middle' : 'top', rows: 'row', sub: 3.2 * u, subLines: 3 });
  if (k.time) {
    if (F.wide) label(c, k.time, W - M - 30 * u, fy + 0.6 * u, 2.6 * u, pal.muted, { w: 30 * u, align: 'right', name: 'Timestamp' });
    else pill(c, k.time, { x: W - M, y: fy, size: 2.6 * u, bg: withAlpha('#000000', 0.62), color: '#ffffff', anchor: 'right', radius: 0.6 * u, name: 'Timestamp' });
  }
  // ticker
  const ty = H - tickH;
  c.rect(0, ty, W, tickH, pal.surface, 'Ticker');
  const tagW = 22 * u;
  c.rect(0, ty, tagW, tickH, pal.accent, 'Ticker tag');
  const tg = label(c, lb(k, 'ticker', 'LATEST'), 0, 0, 2.6 * u, pal.onAccent, { w: tagW, align: 'center', name: 'Ticker label' });
  K.centerY(tg, ty + tickH / 2);
  const tw0 = W - tagW - 6 * u, maxCh = tw0 / (Math.max(2.6 * u, c.minFont) * 0.55);
  const its = k.items ?? [];
  let n = its.length;
  while (n > 1 && its.slice(0, n).join('   •   ').length > maxCh) n--;
  const tt = c.text(its.slice(0, n).join('   •   '), { x: tagW + 3 * u, y: 0, w: tw0, size: 2.6 * u, name: 'Ticker text', color: pal.ink, maxLines: 1 });
  K.centerY(tt, ty + tickH / 2);
  foot(c, k, ty - 5.5 * u, { x0: F.wide ? W * 0.46 + 5 * u : M });
}

/** Statement / pull-quote from a spokesperson: rules, big quote, attribution. */
export function w4aStatement(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M * 1.1;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.rect(M, M, W - 2 * M, 0.5 * u, pal.ink, 'Top rule');
  c.rect(M, M + 1.2 * u, W - 2 * M, 0.2 * u, pal.ink, 'Top rule thin');
  const kk = label(c, k.kicker ?? 'Statement', M, M + 3 * u, 2.8 * u, pal.accent, { name: 'Kicker', w: W / 2 });
  if (k.date) label(c, k.date, W / 2, M + 3 * u, 2.6 * u, pal.muted, { w: W / 2 - M, align: 'right', name: 'Date' });
  const qs = 16 * u;
  c.path(M, kk.y + kk.h + 4 * u, qs, qs * 0.8, A.quoteMarks(qs, qs * 0.8), pal.accent, 'Quote marks', { opacity: 0.9 });
  const qy = kk.y + kk.h + 4 * u + qs * 0.8 + 2 * u, by = H - M - (F.wide ? 14 : 16) * u;
  c.fitStack((s) => [c.text(k.quote ?? k.head, { x: M, y: 0, w: W - 2 * M, size: (F.wide ? 6 : 6.6) * F.ts * u * s, role: 'head', name: 'Quote', color: pal.ink })], { y0: qy, y1: by - 4 * u, gap: () => 0, anchor: 'middle' });
  c.rect(M, by - 1.5 * u, 10 * u, 0.6 * u, pal.accent, 'Attribution rule');
  monogram(c, k.author ?? 'A B', M + 5 * u, by + 5.5 * u, 4.6 * u, pal.accent, pal.onAccent);
  const nm = c.text(k.author ?? '', { x: M + 13 * u, y: by + 1.2 * u, w: W * 0.5, size: 3.2 * u, role: 'label', name: 'Name', color: pal.ink, maxLines: 1 });
  c.text(k.role ?? '', { x: M + 13 * u, y: nm.y + nm.h + 0.6 * u, w: W - 2 * M - 13 * u, size: 2.6 * u, name: 'Role', color: pal.muted, maxLines: 1 });
  if (k.brand) label(c, k.brand, W / 2, by + 3 * u, 2.6 * u, pal.ink, { w: W / 2 - M, align: 'right', name: 'Brand' });
}

/** Morning briefing: date tile + title header, numbered headline rows with category chips. */
export function w4aBriefing(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, F.tall ? 5 : 4);
  const cats = (k.labels?.cats ?? '').split('|');
  let lx = M, ly = M, lw = W - 2 * M, lh = H - 2 * M;
  const tw = 20 * u;
  if (F.wide) {
    c.rect(0, 0, W * 0.36, H, pal.bg2, 'Header panel');
    dateTile(c, M, M, tw, lb(k, 'day', '14'), lb(k, 'month', 'MAR'), { bg: pal.surface, fg: pal.ink, band: pal.accent, bandFg: pal.onAccent, week: k.labels?.week });
    tblock(c, k, { x: M, y: M + tw * 1.12 + 4 * u, w: W * 0.36 - 2 * M, h: H - 2 * M - tw * 1.12 - 4 * u }, { head: 7 * u, rows: 'none', anchor: 'top', headLines: 3, sub: 3 * u });
    lx = W * 0.36 + 5 * u; lw = W - lx - M;
  } else {
    dateTile(c, M, M, tw, lb(k, 'day', '14'), lb(k, 'month', 'MAR'), { bg: pal.surface, fg: pal.ink, band: pal.accent, bandFg: pal.onAccent, week: k.labels?.week });
    tblock(c, k, { x: M + tw + 5 * u, y: M, w: W - 2 * M - tw - 5 * u, h: tw * 1.12 }, { head: 6.8 * u, rows: 'none', headLines: 3, sub: 2.8 * u, subLines: 2 });
    ly = M + tw * 1.12 + 5 * u; lh = H - ly - M - 6 * u;
    c.rect(M, ly - 2.5 * u, W - 2 * M, 0.4 * u, pal.ink, 'Header rule');
  }
  const rowH = lh / items.length;
  items.forEach((it, i) => {
    const y = ly + i * rowH;
    const n = c.text(String(i + 1).padStart(2, '0'), { x: lx, y: y + 1.5 * u, w: 10 * u, size: 6 * u, role: 'num', name: 'Number', color: pal.accent, maxLines: 1, lineH: 1 });
    void n;
    const tx = lx + 12 * u;
    const ch = cats[i] ? pill(c, cats[i]!, { x: tx, y: y + 1.6 * u, size: 2.2 * u, bg: pal.bg2, color: pal.ink, name: 'Category' }) : null;
    const t0 = ch ? ch[0].y + ch[0].h + 1.2 * u : y + 1.5 * u;
    c.text(it, { x: tx, y: t0, w: lx + lw - tx, size: 3.5 * F.ts * u, role: 'head', name: 'Headline item', color: pal.ink, maxLines: 2, maxH: y + rowH - t0 - 1.5 * u });
    if (i < items.length - 1) c.rect(tx, y + rowH - 0.1 * u, lx + lw - tx, 0.2 * u, pal.deco, 'Row rule');
  });
  if (!F.wide) foot(c, k, H - M - 2 * u);
  else foot(c, k, H - M - 2 * u, { x0: M, x1: W * 0.36 - M, noRight: true });
}

/** Fact check: claim card, verdict gauge with needle, verdict word, explanation. */
export function w4aFactCheck(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(rad(0.5, 0.0, 1.1, pal.bg2, pal.bg));
  const v = Number(k.labels?.value ?? '0.5');
  const verdictCol = v < 0.34 ? '#1f9d55' : v < 0.67 ? '#d98a0b' : '#d1332e';
  const claim = { x: M, y: M + 7 * u, w: F.wide ? W * 0.5 - M : W - 2 * M, h: F.wide ? H - 2 * M - 16 * u : H * (F.tall ? 0.24 : 0.26) };
  label(c, k.kicker ?? 'FACT CHECK', M, M, 3 * u, pal.accent, { name: 'Kicker' });
  const cc = card(c, claim.x, claim.y, claim.w, claim.h, pal.surface, 'Claim card', 2);
  const cl = label(c, lb(k, 'claim', 'THE CLAIM'), claim.x + 5 * u, claim.y + 5 * u, 2.4 * u, pal.muted, { name: 'Claim label' });
  const qs = c.fitStack((s) => [c.text(k.quote ?? '', { x: claim.x + 5 * u, y: 0, w: claim.w - 10 * u, size: 5.6 * F.ts * u * s, role: 'head', name: 'Claim', color: pal.ink })], { y0: cl.y + cl.h + 2 * u, y1: claim.y + claim.h - 5 * u, gap: () => 0, anchor: 'top' });
  if (!F.wide) cc.h = Math.round((qs.bottom + 5 * u - claim.y) * 100) / 100;
  else { cc.h = Math.round((qs.bottom + 5 * u - claim.y) * 100) / 100; cc.y = Math.round(((H - cc.h) / 2) * 100) / 100; const dy = cc.y - claim.y; for (const o of c.page.objects) if (o.name === 'Claim' || o.name === 'Claim label') o.y = Math.round((o.y + dy) * 100) / 100; }
  const cardBottom = cc.y + cc.h;
  const avail = H - M - 8 * u - (cardBottom + 5 * u) - 14 * u * F.ts - 10 * u;
  const gw = F.wide ? Math.min(W * 0.32, H * 0.56) : Math.min(W * (F.tall ? 0.72 : 0.56), Math.max(avail, 20 * u) * 1.8);
  const gx = F.wide ? W * 0.5 + (W * 0.5 - gw) / 2 : (W - gw) / 2, gy = F.wide ? M + 4 * u : cardBottom + 5 * u;
  const g = gauge(gw, 3, gw * 0.12, v);
  ['#1f9d55', '#d98a0b', '#d1332e'].forEach((col, i) => c.path(gx, gy, gw, gw, g.sectors[i]!, col, 'Gauge sector'));
  c.path(gx, gy, gw, gw, g.needle, pal.ink, 'Gauge needle');
  const vy = gy + gw / 2 + 4 * u;
  const verdict = c.text(lb(k, 'verdict', 'MISLEADING'), { x: F.wide ? W * 0.5 : M, y: vy, w: F.wide ? W * 0.5 - M : W - 2 * M, size: 8 * u, role: 'head', name: 'Verdict', color: pal.ink, align: 'center', maxLines: 1 });
  c.rect(verdict.x + verdict.w / 2 - 8 * u, verdict.y + verdict.h + 1 * u, 16 * u, 0.8 * u, verdictCol, 'Verdict rule');
  const ex = { x: F.wide ? W * 0.5 + 2 * u : M, y: verdict.y + verdict.h + 4 * u, w: F.wide ? W * 0.5 - M - 2 * u : W - 2 * M };
  c.fitStack((s) => [
    k.sub ? c.text(k.sub, { x: ex.x, y: 0, w: ex.w, size: 3.3 * F.ts * u * s, name: 'Explanation', color: pal.muted, align: 'center', maxLines: 5 }) : null,
  ], { y0: ex.y, y1: H - M - 6 * u, gap: () => 0, anchor: 'top' });
  foot(c, k, H - M - 2 * u);
}

/** Live updates: header with pulsing LIVE pill, vertical timeline of timed updates. */
export function w4aLiveBlog(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const rows = (k.items ?? []).slice(0, F.tall ? 5 : 4).map((s) => { const [t, ...r] = s.split('|'); return { t: t!, x: r.join('|') }; });
  let hb = { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.3) };
  if (F.wide) { c.rect(0, 0, W * 0.4, H, pal.accent, 'Header panel'); hb = { x: M, y: M + 8 * u, w: W * 0.4 - 2 * M, h: H - 2 * M - 16 * u }; }
  const onH = F.wide ? pal.onAccent : pal.ink;
  const lp = pill(c, lb(k, 'live', 'LIVE UPDATES'), { x: M + 0.2 * u, y: M, size: 2.6 * u, bg: F.wide ? pal.onAccent : '#d1332e', color: F.wide ? pal.accent : '#ffffff', name: 'Live pill', padX: 4.2 * u });
  c.circle(lp[0].x + 2 * u, lp[0].y + lp[0].h / 2, 0.8 * u, F.wide ? '#d1332e' : '#ffffff', 'Live dot');
  lp[1].x += 0.8 * u;
  const res = tblock(c, k, { ...hb, y: hb.y + (F.wide ? 0 : 8 * u), h: hb.h - (F.wide ? 0 : 8 * u) }, { head: 7 * u, ink: onH, muted: F.wide ? pal.onAccent : pal.muted, accent: onH, kicker: 'none', rows: 'none', headLines: 3, anchor: F.wide ? 'middle' : 'top', sub: 3 * u, subLines: 2 });
  const tx = F.wide ? W * 0.4 + 6 * u : M, ty = F.wide ? M : res.bottom + 5 * u, tw = F.wide ? W * 0.6 - 6 * u - M : W - 2 * M, th = (F.wide ? H - 2 * M : H - ty - M - 7 * u);
  const rh = th / rows.length;
  c.rect(tx + 1.6 * u - 0.2 * u, ty + 2 * u, 0.4 * u, rh * (rows.length - 1) + 1 * u, pal.deco, 'Timeline line');
  rows.forEach((r, i) => {
    const y = ty + i * rh;
    c.circle(tx + 1.6 * u, y + 2.2 * u, 1.6 * u, i === 0 ? '#d1332e' : pal.accent, 'Timeline dot');
    c.circle(tx + 1.6 * u, y + 2.2 * u, 0.6 * u, pal.bg, 'Timeline dot core');
    const t = label(c, r.t, tx + 6 * u, y + 0.6 * u, 2.6 * F.ts * u, pal.accent, { name: 'Update time', w: tw - 6 * u });
    c.text(r.x, { x: tx + 6 * u, y: t.y + t.h + 0.8 * u, w: tw - 6 * u, size: 3.3 * F.ts * u, name: 'Update', color: pal.ink, maxLines: 3, maxH: rh - t.h - 3.5 * u });
  });
  if (!F.wide) foot(c, k, H - M - 2 * u);
  else foot(c, k, H - M - 2 * u, { x0: M, x1: W * 0.4 - M, col: pal.onAccent, mark: pal.onAccent });
}

/** Photo story: full-bleed photo, white lower-third card with chip, serif headline, byline and arrow. */
export function w4aPhotoStory(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg2);
  K.photo(c, ph(k), 0, 0, W, H, 'none');
  const cw = F.wide ? W * 0.5 : W - 2 * M;
  const ch = F.wide ? H - 2 * M : H * (F.tall ? 0.36 : 0.44);
  const cx = M, cyy = H - M - ch;
  const box = c.rect(cx, cyy, cw, ch, pal.surface, 'Story card', { radius: 1.2 * u, shadow: shadow(withAlpha('#000000', 0.3), 0, u, 4 * u) });
  c.rect(cx, cyy, 1.2 * u, ch, pal.accent, 'Card accent');
  const res = tblock(c, k, { x: cx + 6 * u, y: cyy + 5 * u, w: cw - 12 * u, h: ch - 14 * u }, { kicker: 'pill', head: 7 * u, headLines: 4, sub: 3 * u, subLines: 3, rows: 'none', anchor: 'bottom' });
  box.y = Math.max(M, res.top - 5 * u); box.h = H - M - box.y;
  c.drop(box); c.page.objects.splice(Math.max(0, c.page.objects.findIndex((o) => o.name === 'Card accent')), 0, box);
  const acc = c.page.objects.find((o) => o.name === 'Card accent')!; acc.y = box.y; acc.h = box.h;
  const by = H - M - 7 * u;
  c.text(k.author ?? '', { x: cx + 6 * u, y: by, w: cw - 22 * u, size: 2.6 * u, role: 'label', name: 'Byline', color: pal.muted, maxLines: 1 });
  c.circle(cx + cw - 9 * u, by + 1.4 * u, 3.6 * u, pal.accent, 'Arrow disc');
  c.icon('lucide:arrow-right', cx + cw - 11.4 * u, by - 1 * u, 4.8 * u, pal.onAccent, 'Arrow');
  if (k.brand) pill(c, k.brand, { x: W - M, y: M, size: 2.6 * u, bg: pal.surface, color: pal.ink, anchor: 'right', name: 'Brand' });
}

/* ---------------- civic (fictional, neutral) ---------------- */

/** Election day: ballot box illustration with a ballot, big date, details, CTA. */
export function w4aVoteDay(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c;
  c.bg(lin(165, pal.bg, pal.bg2));
  const z = zones(c, F.wide ? 0.44 : F.tall ? 0.46 : 0.46);
  c.path(0, 0, W, H, stars(W, H, r, 26, 1.2 * u), withAlpha(pal.accent2, 0.35), 'Star field');
  const a = z.art, s = Math.min(a.w * 0.62, a.h * 0.72), bx = a.x + (a.w - s) / 2, by = a.y + a.h - s * 0.95;
  c.circle(a.x + a.w / 2, by + s * 0.45, s * 0.62, withAlpha(pal.accent, 0.12), 'Halo');
  // ballot paper (behind the box front)
  const pw = s * 0.42, phh = s * 0.5, px = bx + s * 0.29, py = by - phh * 0.55;
  c.rect(px, py, pw, phh, '#ffffff', 'Ballot paper', { rot: -6, shadow: shadow(withAlpha('#000000', 0.15), 0, 0.5 * u, 1.5 * u) });
  c.rect(px + pw * 0.14, py + phh * 0.14, pw * 0.2, pw * 0.2, { t: 'none' }, 'Ballot square', { rot: -6, stroke: { c: '#1f2937', w: 0.35 * u } });
  c.path(px + pw * 0.12, py + phh * 0.1, pw * 0.26, pw * 0.26, checkD(pw * 0.26, pw * 0.26), pal.accent, 'Ballot check', { rot: -6 });
  [0.2, 0.44, 0.58].forEach((yy, i) => c.rect(px + pw * (i ? 0.14 : 0.42), py + phh * yy + (i ? 0 : pw * 0.06), pw * (i ? 0.7 : 0.4), 0.5 * u, '#cbd5e1', 'Ballot line', { rot: -6 }));
  const [front, lid, slot] = ballotBox(s, s * 0.7);
  c.path(bx, by + s * 0.25, s, s * 0.7, lid, mix(pal.accent, '#ffffff', 0.25), 'Box lid');
  c.path(bx, by + s * 0.25, s, s * 0.7, slot, mix(pal.accent, '#000000', 0.45), 'Box slot');
  c.path(bx, by + s * 0.25, s, s * 0.7, front, pal.accent, 'Box front');
  const vt = c.text(lb(k, 'box', 'VOTE'), { x: bx, y: 0, w: s, size: s * 0.16, role: 'head', name: 'Box word', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.centerY(vt, by + s * 0.25 + s * 0.7 * 0.6);
  tblock(c, k, z.txt, { kicker: 'pill', head: (F.wide ? 8 : 8.4) * u, headLines: 3, rows: 'list', anchor: 'middle', ctaBg: pal.ink, ctaFg: pal.bg });
  foot(c, k, H - fr(c).M * 0.7 - 2 * u, F.wide ? { x0: z.txt.x } : {});
}

/** Fictional candidate card: arch photo slot (placeholder for the user's own photo), name, office, priorities. */
export function w4aCandidate(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const z = zones(c, F.wide ? 0.42 : 0.44, { pad: 0 });
  const a = z.art;
  c.rect(a.x, a.y, a.w, a.h, pal.bg2, 'Photo backdrop');
  c.path(a.x, a.y, a.w, a.h, K.halftone(a.w, a.h, 16, 10, 0.7 * u, 'y'), withAlpha(pal.accent, 0.18), 'Halftone');
  const pw = Math.min(a.w * 0.62, a.h * 0.78 / 1.2), phh = pw * 1.2, px = a.x + (a.w - pw) / 2, py = a.y + a.h - phh;
  K.photo(c, 'none', px, py, pw, phh, 'arch');
  const bandH = 7 * u, bandY = F.wide ? H - bandH : a.y + a.h - bandH * 0.5;
  c.rect(F.wide ? 0 : M, bandY, F.wide ? a.w : W - 2 * M, bandH, pal.accent, 'Slogan band', { radius: F.wide ? 0 : bandH / 2 });
  const sl = c.text(lb(k, 'slogan', 'For a kinder city'), { x: (F.wide ? 0 : M) + 3 * u, y: 0, w: (F.wide ? a.w : W - 2 * M) - 6 * u, size: 3 * u, role: 'label', name: 'Slogan', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.centerY(sl, bandY + bandH / 2);
  const t = F.wide ? { x: a.w + 5 * u, y: M, w: W - a.w - 5 * u - M, h: H - 2 * M - 6 * u } : { x: M, y: bandY + bandH + 4 * u, w: W - 2 * M, h: H - bandY - bandH - 4 * u - M - 6 * u };
  const items = (k.items ?? []).slice(0, 3).map((x) => ({ icon: 'lucide:circle-check', text: x }));
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.7 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.name ?? k.head, { x: t.x, y: 0, w: t.w, size: 8 * F.ts * u * s, role: 'head', name: 'Candidate name', color: pal.ink, maxLines: 2 }),
    k.role ? c.text(k.role, { x: t.x, y: 0, w: t.w, size: 3.4 * F.ts * u * s, name: 'Office', color: pal.muted, maxLines: 2 }) : null,
    items.length ? iconList(c, items, { x: t.x, y: 0, w: t.w, size: 3.1 * F.ts * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.2 * u }).objs : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [1.4 * u * s, 1.6 * u * s, 3 * u * s], anchor: 'middle' });
  c.text(k.note ?? '', { x: F.wide ? a.w + 5 * u : M, y: H - M - 2.6 * u, w: F.wide ? W - a.w - 5 * u - M : W - 2 * M, size: 2.2 * u, name: 'Disclaimer', color: pal.muted, maxLines: 1 });
}

/** Candidates' forum: stage with two lecterns + spotlights, date tile, title, venue, CTA. */
export function w4aForum(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const z = zones(c, F.wide ? 0.5 : F.tall ? 0.54 : 0.42, { artFirst: false });
  const a = z.art;
  c.rect(a.x, a.y, a.w, a.h, lin(180, pal.bg2, pal.bg), 'Stage');
  [0.3, 0.7].forEach((cxk, i) => {
    const cx = a.x + a.w * cxk;
    c.path(cx - a.w * 0.2, a.y, a.w * 0.4, a.h, pp([[a.w * 0.16, 0], [a.w * 0.24, 0], [a.w * 0.4, a.h], [0, a.h]]), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(pal.accent2, 0.5) }, { o: 1, c: withAlpha(pal.accent2, 0) }] }, 'Spotlight');
    const pw = Math.min(a.w * 0.24, a.h * 0.42), phh = pw * 1.1, py = a.y + a.h - phh - 2 * u;
    const [top, front] = podium(pw, phh);
    c.path(cx - pw * 0.06, py - pw * 0.4, pw * 0.22, pw * 0.48, mic(pw * 0.22, pw * 0.48), pal.ink, 'Microphone');
    c.path(cx - pw / 2, py, pw, phh, front, i ? pal.accent : mix(pal.accent, pal.ink, 0.25), 'Lectern');
    c.path(cx - pw / 2, py, pw, phh, top, mix(pal.accent, '#ffffff', 0.3), 'Lectern top');
    const lt = c.text(lb(k, i ? 'b' : 'a', i ? 'B' : 'A'), { x: cx - pw / 2, y: 0, w: pw, size: pw * 0.28, role: 'head', name: 'Lectern letter', color: pal.onAccent, align: 'center', maxLines: 1 });
    K.centerY(lt, py + phh * 0.55);
  });
  c.rect(a.x, a.y + a.h - 2 * u, a.w, 2 * u, pal.accent, 'Stage edge');
  const t = z.txt, tw = 17 * u, th = tw * 1.12;
  const top = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
    c.text(K.rich(k.head, pal.accent).plain, { x: t.x, y: 0, w: t.w, size: 8 * F.ts * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, ...(K.rich(k.head, pal.accent).runs ? { runs: K.rich(k.head, pal.accent).runs } : {}) }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3.2 * F.ts * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: t.y, y1: t.y + t.h - th - 4 * u, gap: (s) => [1.6 * u * s, 2.4 * u * s], anchor: F.wide ? 'middle' : 'top' });
  const ty = Math.min(top.bottom + 4 * u, t.y + t.h - th);
  dateTile(c, t.x, ty, tw, lb(k, 'day', '09'), lb(k, 'month', 'OCT'), { bg: pal.surface, fg: pal.ink, band: pal.accent, bandFg: pal.onAccent, week: k.labels?.week });
  const rows = [k.time && { icon: 'lucide:clock', text: k.time }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  const dx = t.x + tw + 5 * u, dw = t.x + t.w - dx;
  c.fitStack((s) => [
    rows.length ? iconList(c, rows, { x: dx, y: 0, w: dw, size: 3 * F.ts * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.2 * u }).objs : null,
    k.cta ? pill(c, k.cta, { x: dx, y: 0, size: 2.8 * F.ts * u, bg: pal.accent, color: pal.onAccent, name: 'Call to action', maxW: dw }) : null,
  ], { y0: ty, y1: ty + th, gap: (s) => [2.6 * u * s], anchor: 'middle' });
}

/** Register to vote: headline, three numbered step cards, deadline ribbon. */
export function w4aRegister(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(W - 40 * u, -10 * u, 50 * u, 50 * u, A.ring(50 * u, 50 * u, 6 * u), pal.deco, 'Ring');
  c.path(-12 * u, H - 30 * u, 36 * u, 36 * u, A.dotGrid(36 * u, 36 * u, 6, 6, 0.6 * u), pal.accent, 'Dots', { opacity: 0.4 });
  const steps = (k.items ?? []).slice(0, 3);
  const vertical = !F.wide;
  const top = tblock(c, k, { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.26 : vertical ? 0.3 : 0.32) }, { kicker: 'pill', head: 8 * u, headLines: 3, rows: 'none', anchor: 'top', sub: 3.2 * u, subLines: 2 });
  const dl0 = c.text(k.note ?? '', { x: M + 10 * u, y: 0, w: W - 2 * M - 13 * u, size: 2.8 * u, role: 'label', name: 'Deadline', color: pal.bg, maxLines: 2 });
  c.drop(dl0);
  const ribH = Math.max(9 * u, dl0.h + 4 * u), ribY = H - M - ribH;
  const sy = top.bottom + 4 * u, sh = ribY - 4 * u - sy;
  const icons = (k.icons ?? ['lucide:file-text', 'lucide:clipboard-check', 'lucide:vote']);
  steps.forEach((st, i) => {
    const g = 3 * u;
    const bx = vertical ? M : M + i * ((W - 2 * M - 2 * g) / 3 + g), bw = vertical ? W - 2 * M : (W - 2 * M - 2 * g) / 3;
    const bh = vertical ? (sh - 2 * g) / 3 : sh, by = vertical ? sy + i * (bh + g) : sy;
    card(c, bx, by, bw, bh, pal.surface, 'Step card', 2);
    const R = Math.min(5 * u, bh * 0.22);
    c.circle(bx + 4 * u + R, by + (vertical ? bh / 2 : 4 * u + R), R, pal.accent, 'Step disc');
    const n = c.text(String(i + 1), { x: bx + 4 * u, y: 0, w: 2 * R, size: R * 1.1, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1 });
    K.centerY(n, by + (vertical ? bh / 2 : 4 * u + R));
    if (vertical) {
      c.icon(icons[i] ?? 'lucide:check', bx + bw - 10 * u, by + bh / 2 - 3 * u, 6 * u, pal.accent2, 'Step icon');
      const t = c.text(st, { x: bx + 8 * u + 2 * R, y: 0, w: bw - 22 * u - 2 * R, size: 3.4 * F.ts * u, name: 'Step', color: pal.ink, maxLines: 3, maxH: bh - 3 * u });
      K.centerY(t, by + bh / 2);
    } else {
      c.icon(icons[i] ?? 'lucide:check', bx + bw - 10 * u, by + 4 * u, 6 * u, pal.accent2, 'Step icon');
      c.text(st, { x: bx + 4 * u, y: by + 6 * u + 2 * R, w: bw - 8 * u, size: 3 * u, name: 'Step', color: pal.ink, maxLines: 5, maxH: bh - 10 * u - 2 * R });
    }
  });
  c.rect(M, ribY, W - 2 * M, ribH, pal.ink, 'Deadline ribbon', { radius: 1.2 * u });
  c.icon('lucide:alarm-clock', M + 3 * u, ribY + ribH / 2 - 2.4 * u, 4.8 * u, pal.accent2, 'Deadline icon');
  c.add(dl0);
  K.centerY(dl0, ribY + ribH / 2);
}

/** Results card: horizontal result bars with %, turnout donut, "unofficial" note. */
export function w4aResults(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const st = (k.stats ?? []).slice(0, 4);
  const cols = [pal.accent, mix(pal.accent, pal.ink, 0.35), pal.accent2, mix(pal.accent2, pal.bg, 0.4)];
  const dv0 = k.labels?.turnout;
  const D = dv0 === 'none' ? 0 : F.wide ? Math.min(W * 0.2, H * 0.34) : Math.min(W * 0.3, H * 0.2);
  const side = !F.wide && !F.tall && D > 0;
  const hd = tblock(c, k, { x: M, y: M, w: F.wide ? W * 0.42 - M : side ? W - 2 * M - D - 4 * u : W - 2 * M, h: F.wide ? H * 0.55 : H * (F.tall ? 0.24 : 0.26) }, { kicker: 'text', head: 7 * u, headLines: 3, rows: 'none', anchor: 'top', sub: 3 * u, subLines: 2 });
  // donut (turnout)
  const dx = F.wide ? M : W - M - D, dy = F.wide ? hd.bottom + 4 * u : F.tall ? hd.bottom + 3 * u : M;
  if (D > 0) {
    const dv = Number(dv0 ?? '62');
    c.path(dx, dy, D, D, A.ring(D, D, D * 0.16), pal.deco, 'Donut track');
    c.path(dx, dy, D, D, K.arcSector(D, D, D * 0.16, -90, -90 + 3.6 * Math.min(dv, 99.5)), pal.accent, 'Donut value');
    const dt = c.text(`${dv}%`, { x: dx, y: 0, w: D, size: D * 0.22, role: 'num', name: 'Turnout value', color: pal.ink, align: 'center', maxLines: 1 });
    K.centerY(dt, dy + D / 2 - D * 0.04);
    label(c, lb(k, 'turnoutLabel', 'TURNOUT'), dx, dy + D / 2 + D * 0.1, Math.max(D * 0.07, c.minFont), pal.muted, { w: D, align: 'center', name: 'Turnout label' });
  }
  const bx = F.wide ? W * 0.42 + 4 * u : M, bw = F.wide ? W - bx - M : W - 2 * M;
  const by0 = F.wide ? M + 2 * u : Math.max(hd.bottom, D > 0 ? dy + D : 0) + 5 * u, by1 = H - M - 7 * u;
  const rh = (by1 - by0) / Math.max(st.length, 1);
  st.forEach((s, i) => {
    const y = by0 + i * rh, v = parseFloat(s.v) || 0;
    const nm = c.text(s.l, { x: bx, y, w: bw * 0.7, size: 3.2 * F.ts * u, role: 'label', name: 'Option', color: pal.ink, maxLines: 1 });
    c.text(s.v, { x: bx + bw * 0.7, y: y - 0.6 * u, w: bw * 0.3, size: 4.4 * F.ts * u, role: 'num', name: 'Option value', color: pal.ink, align: 'right', maxLines: 1 });
    const ty = nm.y + nm.h + 1.4 * u, th = Math.min(4.4 * F.ts * u, rh - nm.h - 4 * u);
    c.rect(bx, ty, bw, th, pal.bg2, 'Bar track', { radius: th / 2 });
    c.rect(bx, ty, Math.max(th, (bw * v) / 100), th, cols[i] ?? pal.accent, 'Bar', { radius: th / 2 });
  });
  c.text(k.note ?? '', { x: M, y: H - M - 2.4 * u, w: W - 2 * M, size: 2.3 * u, name: 'Note', color: pal.muted, maxLines: 1 });
}

/** Civic call (volunteer / town hall): megaphone art on a bold diagonal, stacked type, CTA. */
export function w4aMegaphone(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const top = F.tall ? 0.56 : 0.6;
  c.path(0, 0, W, H, F.wide ? `M${W * 0.52} 0H${W}V${H}H${W * 0.4}Z` : `M0 ${H * (top + 0.1)}L${W} ${H * (top - 0.06)}V${H}H0Z`, pal.accent, 'Diagonal panel');
  c.path(0, 0, W, H, K.hatch(W, H, 40, 0.15 * u), withAlpha(pal.ink, 0.04), 'Hatch');
  const s = F.wide ? Math.min(W * 0.4, H * 0.7) : Math.min(W * 0.46, H * (1 - top) - 12 * u);
  const mx = F.wide ? W * 0.56 + (W * 0.44 - s) / 2 : W - M - s, my = F.wide ? (H - s) / 2 : H - M - s - 5 * u;
  const [body, wv] = megaphone(s, s);
  c.circle(mx + s * 0.4, my + s * 0.5, s * 0.5, withAlpha(pal.onAccent, 0.1), 'Burst');
  c.path(mx, my, s, s, body, pal.onAccent, 'Megaphone');
  c.path(mx, my, s, s, wv, pal.onAccent, 'Sound waves');
  c.path(mx + s * 0.62, my + s * 0.06, s * 0.3, s * 0.3, K.starD(s * 0.3, s * 0.3, 8, 0.5), pal.accent2, 'Spark', { opacity: 0.9 });
  void waves;
  const tb = F.wide ? { x: M, y: M, w: W * 0.46 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (top - 0.08) - M };
  tblock(c, k, tb, { kicker: 'pill', head: 10 * u, headLines: 3, rows: 'row', anchor: F.wide ? 'middle' : 'top', ctaBg: pal.ink, ctaFg: pal.bg, sub: 3.3 * u, subLines: 3 });
  const fcol = onColor(pal.accent, pal.onAccent, pal.ink);
  foot(c, k, H - M * 0.8 - 2 * u, { col: fcol, mark: fcol, x0: F.wide ? W * 0.56 : M });
  void rrect; void disc;
}
