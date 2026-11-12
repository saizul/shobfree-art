/**
 * WP13-C document layouts: resumes, presentations, report covers, newsletters.
 * A4 (u = 1 % of the width, H = 141 u) and 16:9 decks (u = 1 % of the height).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox, lin, moveY, shadow } from '../kit.ts';
import type { Copy, Job, Slide } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import * as B from './print2-art.ts';
import { contactRows, initials, since, spread, vcenter } from './print2-kit.ts';
import { P, bn, readable, rr } from './print3-kit.ts';
import { chips, halftone, scrim } from './social2kit.ts';
import { iconList } from './common.ts';

const ph = (k: Copy) => k.labels?.photo;
const L = (k: Copy, key: string, en: string, bnv: string) => k.labels?.[key] ?? (bn(k.name ?? k.head ?? '') ? bnv : en);

/* ================= resume helpers ================= */

function secHead(c: Ctx, text: string, x: number, y: number, w: number, acc: string, ink: string): Obj[] {
  const { u } = c;
  const t = c.text(text, { x: x + 3 * u, y, w: w - 3 * u, size: 2.3 * u, role: 'label', name: 'Section title', color: ink, maxLines: 1 });
  const bar = c.rect(x, y + t.h / 2 - 0.6 * u, 1.8 * u, 1.2 * u, acc, 'Section mark', { radius: 0.3 * u });
  const ln = c.line(x, t.y + t.h + 0.8 * u, w, withAlpha(ink, 0.15), 0.08 * u, 'Section rule');
  return [t, bar, ln];
}

function jobBlock(c: Ctx, j: Job, x: number, y: number, w: number, ink: string, muted: string, acc: string): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  const r = c.text(j.role, { x, y, w: w * 0.7, size: 2.15 * u, role: 'head', weight: 700, name: 'Job title', color: ink, maxLines: 2 });
  const wh = c.text(j.when, { x: x + w * 0.7, y: y + 0.2 * u, w: w * 0.3, size: 1.75 * u, name: 'Dates', color: acc, align: 'right', maxLines: 1 });
  out.push(r, wh);
  let yy = r.y + r.h + 0.4 * u;
  const org = c.text(j.org, { x, y: yy, w, size: 1.85 * u, name: 'Organisation', color: muted, maxLines: 1, italic: !bn(j.org) });
  out.push(org);
  yy = org.y + org.h + 0.6 * u;
  if (j.text) {
    for (const b of j.text.split('•').map((s) => s.trim()).filter(Boolean)) {
      out.push(c.circle(x + 0.6 * u, yy + 1.15 * u, 0.32 * u, acc, 'Bullet'));
      const t = c.text(b, { x: x + 2 * u, y: yy, w: w - 2 * u, size: 1.8 * u, name: 'Bullet text', color: ink, maxLines: 3 });
      out.push(t);
      yy = t.y + t.h + 0.35 * u;
    }
  }
  return out;
}

/** Flow a column of groups top-down, returns groups for spreading. */
function flow(c: Ctx, x: number, y: number, w: number, parts: ((y: number) => Obj[])[], gap: number) {
  const groups: Obj[][] = [];
  let yy = y;
  for (const p of parts) {
    const g = p(yy);
    if (!g.length) continue;
    groups.push(g);
    const b = bbox(g);
    yy = b.y + b.h + gap;
  }
  return { groups, bottom: yy - gap };
}

function eduBlock(c: Ctx, e: Job, x: number, y: number, w: number, ink: string, muted: string): Obj[] {
  const { u } = c;
  const a = c.text(e.role, { x, y, w, size: 1.95 * u, role: 'head', weight: 700, name: 'Degree', color: ink, maxLines: 2 });
  const b = c.text([e.org, e.when].filter(Boolean).join(' · '), { x, y: a.y + a.h + 0.3 * u, w, size: 1.75 * u, name: 'School', color: muted, maxLines: 2 });
  return e.text ? [a, b, c.text(e.text, { x, y: b.y + b.h + 0.2 * u, w, size: 1.75 * u, name: 'Result', color: muted, maxLines: 1 })] : [a, b];
}

function skillDots(c: Ctx, items: string[], x: number, y: number, w: number, ink: string, acc: string, track: string): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const s of items) {
    const [name, v] = P(s);
    const lvl = Number(v ?? 80);
    const n = lvl > 5 ? Math.round(lvl / 20) : lvl;
    const t = c.text(name ?? '', { x, y: yy, w: w * 0.6, size: 1.8 * u, name: 'Skill', color: ink, maxLines: 2 });
    for (let i = 0; i < 5; i++) out.push(c.circle(x + w * 0.66 + i * 2.5 * u, t.y + t.h / 2, 0.75 * u, i < n ? acc : track, 'Skill dot'));
    out.push(t);
    yy = t.y + t.h + 0.7 * u;
  }
  return out;
}

/* ================= resumes ================= */

/** Photo header resume: band with round photo, name, role and contact row; two-column body. */
export function c3CvPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface === '#ffffff' ? '#ffffff' : pal.bg);
  const hh = 30 * u;
  c.rect(0, 0, W, hh, lin(120, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Header band');
  c.path(W * 0.6, 0, W * 0.4, hh, halftone(W * 0.4, hh, 16, 10, 0.5 * u, 'x'), withAlpha(pal.onAccent, 0.12), 'Header dots');
  const R = 10.5 * u;
  c.circle(8 * u + R, hh / 2, R + 0.8 * u, pal.onAccent, 'Photo ring');
  c.photo(8 * u, hh / 2 - R, 2 * R, 2 * R, 'circle', undefined, {}, ph(k) ?? 'none');
  const tx = 8 * u + 2 * R + 6 * u;
  c.fitStack(
    (s) => [
      c.text(k.name ?? '', { x: tx, y: 0, w: W - tx - 6 * u, size: 5.6 * u * s, role: 'head', name: 'Name', color: pal.onAccent, maxLines: 1 }),
      c.text(k.role ?? '', { x: tx, y: 0, w: W - tx - 6 * u, size: 2.4 * u, role: 'label', name: 'Role', color: pal.onAccent, maxLines: 1 }),
    ],
    { y0: 5 * u, y1: hh - 5 * u, gap: () => 1.2 * u, anchor: 'middle' },
  );
  // contact strip
  const cy = hh + 2.2 * u;
  c.rect(0, hh, W, 7 * u, withAlpha(pal.accent, 0.1), 'Contact strip');
  const rows = contactRows(k).slice(0, 4);
  const cw = (W - 12 * u) / Math.max(rows.length, 1);
  rows.forEach((r, i) => {
    c.icon(r.icon, 6 * u + i * cw, cy + 0.3 * u, 2.2 * u, pal.accent, 'Contact icon');
    c.text(r.text, { x: 6 * u + i * cw + 3 * u, y: cy, w: cw - 4 * u, size: 1.7 * u, name: 'Contact', color: pal.ink, maxLines: 1 });
  });
  const top = hh + 11 * u;
  const lx = 6 * u, lw = W * 0.6, rx = lx + lw + 5 * u, rw = W - rx - 6 * u;
  const ink = pal.ink, muted = pal.muted, acc = readable(pal.accent, pal.bg);
  const left = flow(c, lx, top, lw, [
    (y) => (k.sub ? [...secHead(c, L(k, 'profile', 'Profile', 'পরিচিতি'), lx, y, lw, pal.accent, ink), c.text(k.sub, { x: lx, y: y + 5 * u, w: lw, size: 1.85 * u, name: 'Profile', color: ink })] : []),
    (y) => secHead(c, L(k, 'exp', 'Experience', 'কর্মঅভিজ্ঞতা'), lx, y, lw, pal.accent, ink),
    ...(k.jobs ?? []).map((j) => (y: number) => jobBlock(c, j, lx, y, lw, ink, muted, acc)),
  ], 2.6 * u);
  spread(left.groups, H - 6 * u, 2.5 * u);
  const right = flow(c, rx, top, rw, [
    (y) => secHead(c, L(k, 'edu', 'Education', 'শিক্ষা'), rx, y, rw, pal.accent, ink),
    ...(k.edu ?? []).map((e) => (y: number) => eduBlock(c, e, rx, y, rw, ink, muted)),
    (y) => (k.skills?.length ? [...secHead(c, L(k, 'skills', 'Skills', 'দক্ষতা'), rx, y, rw, pal.accent, ink), ...chips(c, k.skills.map((s) => P(s)[0]!), { x: rx, y: y + 5 * u, maxW: rw, size: 1.7 * u, bg: withAlpha(pal.accent, 0.12), color: ink, gap: 0.8 * u })] : []),
    (y) => (k.langs?.length ? [...secHead(c, L(k, 'langs', 'Languages', 'ভাষা'), rx, y, rw, pal.accent, ink), ...skillDots(c, k.langs, rx, y + 5 * u, rw, ink, pal.accent, withAlpha(pal.ink, 0.15))] : []),
    (y) => (k.items?.length ? [...secHead(c, L(k, 'awards', 'Highlights', 'অর্জন'), rx, y, rw, pal.accent, ink), ...iconList(c, k.items.map((t) => ({ icon: 'lucide:star', text: t })), { x: rx, y: y + 5 * u, w: rw, size: 1.7 * u, color: ink, iconColor: pal.accent, gap: 0.8 * u }).objs] : []),
  ], 3 * u);
  spread(right.groups, H - 6 * u, 3 * u);
  c.rect(lx + lw + 2.4 * u, top, 0.1 * u, H - top - 6 * u, withAlpha(pal.ink, 0.12), 'Column rule');
}

/** Bangladeshi-style biodata CV: centred title, photo box, label : value tables, education table, declaration + signature. */
export function c3CvBiodata(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const ink = '#1c1917', muted = '#57534e', acc = readable(pal.accent, '#ffffff');
  c.rect(0, 0, W, 1.4 * u, pal.accent, 'Top rule');
  const M = 8 * u;
  c.text(k.head ?? 'জীবনবৃত্তান্ত', { x: M, y: 5 * u, w: W - 2 * M, size: 4.6 * u, role: 'head', name: 'Title', color: acc, align: 'center', maxLines: 1 });
  c.line(W / 2 - 12 * u, 12.4 * u, 24 * u, acc, 0.15 * u, 'Title rule');
  const pw = 18 * u, phh = 22 * u;
  c.rect(W - M - pw, 16 * u, pw, phh, { t: 'none' }, 'Photo frame', { stroke: { c: withAlpha(ink, 0.4), w: 0.15 * u } });
  c.photo(W - M - pw + 0.8 * u, 16.8 * u, pw - 1.6 * u, phh - 1.6 * u, 'none', undefined, {}, ph(k) ?? 'none');
  c.text(k.name ?? '', { x: M, y: 17 * u, w: W - 2 * M - pw - 4 * u, size: 3.6 * u, role: 'head', name: 'Name', color: ink, maxLines: 1 });
  const contact = contactRows(k).map((r) => r.text).join('\n');
  c.text(contact, { x: M, y: 23 * u, w: W - 2 * M - pw - 4 * u, size: 1.85 * u, name: 'Contact', color: muted, lineH: 1.5 });
  const mark = c.page.objects.length;
  for (let g = 1; ; g -= 0.12) {
  let y = 41 * u;
  const sec = (title: string) => {
    c.rect(M, y, W - 2 * M, 4.2 * u, withAlpha(pal.accent, 0.12), 'Section band');
    c.rect(M, y, 0.8 * u, 4.2 * u, pal.accent, 'Section mark');
    const t = c.text(title, { x: M + 2.5 * u, y: 0, w: W - 2 * M - 4 * u, size: 2.2 * u, role: 'head', weight: 700, name: 'Section title', color: ink, maxLines: 1 });
    vcenter(t, y + 2.1 * u);
    y += 4.2 * u + 1.8 * u * g;
  };
  const kv = (rows: string[], two = false) => {
    const cw = two ? (W - 2 * M) / 2 : W - 2 * M;
    const lw = two ? 18 * u : 28 * u;
    let rowBottom = y;
    rows.forEach((r, i) => {
      const [l, v] = P(r);
      const x = M + (two ? (i % 2) * cw : 0);
      c.text(l ?? '', { x: x + 2 * u, y, w: lw, size: 1.85 * u, name: 'Field label', color: muted, maxLines: 1 });
      c.text(':', { x: x + lw + 2 * u, y, w: 2 * u, size: 1.85 * u, name: 'Colon', color: muted, maxLines: 1 });
      const t = c.text(v ?? '', { x: x + lw + 5 * u, y, w: cw - lw - 7 * u, size: 1.85 * u, name: 'Field value', color: ink, maxLines: 2 });
      rowBottom = Math.max(rowBottom, t.y + t.h);
      if (!two || i % 2 === 1 || i === rows.length - 1) { y = rowBottom + 0.7 * u * g; rowBottom = y; }
    });
    y += 1.6 * u * g;
  };
  if (k.sub) { sec(L(k, 'objective', 'Career objective', 'ক্যারিয়ারের উদ্দেশ্য')); const t = c.text(k.sub, { x: M + 2 * u, y, w: W - 2 * M - 4 * u, size: 1.85 * u, name: 'Objective', color: ink }); y = t.y + t.h + 2.4 * u * g; }
  if (k.jobs?.length) {
    sec(L(k, 'exp', 'Experience', 'অভিজ্ঞতা'));
    for (const j of k.jobs) {
      const t = c.text(`${j.role}, ${j.org}`, { x: M + 2 * u, y, w: W * 0.6, size: 1.95 * u, role: 'head', weight: 700, name: 'Job', color: ink, maxLines: 1 });
      c.text(j.when, { x: W - M - 30 * u, y, w: 28 * u, size: 1.8 * u, name: 'Dates', color: acc, align: 'right', maxLines: 1 });
      y = t.y + t.h + 0.4 * u;
      if (j.text) { const d = c.text(j.text.replace(/\s*•\s*/g, '; '), { x: M + 2 * u, y, w: W - 2 * M - 4 * u, size: 1.8 * u, name: 'Job details', color: muted, maxLines: 2 }); y = d.y + d.h + 1.2 * u; }
    }
    y += 1.2 * u;
  }
  if (k.edu?.length) {
    sec(L(k, 'edu', 'Educational qualification', 'শিক্ষাগত যোগ্যতা'));
    const cols = P(k.labels?.eduCols ?? (bn(k.name ?? '') ? 'পরীক্ষা|প্রতিষ্ঠান|সাল|ফলাফল' : 'Exam|Institution|Year|Result'));
    const cx = [M, M + 22 * u, M + 59 * u, M + 69 * u, W - M];
    const rowH = 4.6 * u;
    c.rect(M, y, W - 2 * M, rowH, pal.accent, 'Table header');
    cols.forEach((h, i) => { const t = c.text(h, { x: cx[i]! + 1.2 * u, y: 0, w: cx[i + 1]! - cx[i]! - 2.4 * u, size: 1.8 * u, role: 'head', weight: 700, name: 'Column head', color: pal.onAccent, maxLines: 1 }); vcenter(t, y + rowH / 2); });
    y += rowH;
    k.edu.forEach((e, r) => {
      c.rect(M, y, W - 2 * M, rowH, r % 2 ? withAlpha(pal.accent, 0.06) : '#ffffff', 'Table row', { stroke: { c: withAlpha(ink, 0.12), w: 0.08 * u } });
      [e.role, e.org, e.when, e.text ?? ''].forEach((v, i) => { const t = c.text(v, { x: cx[i]! + 1.2 * u, y: 0, w: cx[i + 1]! - cx[i]! - 2.4 * u, size: 1.75 * u, name: 'Cell', color: ink, maxLines: 1 }); vcenter(t, y + rowH / 2); });
      y += rowH;
    });
    y += 3 * u * g;
  }
  if (k.skills?.length) { sec(L(k, 'skills', 'Skills', 'দক্ষতা')); kv(k.skills); }
  if (k.items?.length) { sec(L(k, 'personal', 'Personal details', 'ব্যক্তিগত তথ্য')); kv(k.items, true); }
  const decl = k.note;
  const sy = Math.max(y + 1 * u, H - 20 * u);
  if (sy > H - 14 * u && g > 0.3) { c.page.objects.length = mark; continue; }
  if (decl) c.text(decl, { x: M, y: sy, w: W * 0.55, size: 1.75 * u, name: 'Declaration', color: muted, maxLines: 4, italic: !bn(decl) });
  c.line(W - M - 32 * u, sy + 6 * u, 32 * u, ink, 0.1 * u, 'Signature line');
  c.text(L(k, 'sign', 'Signature', 'স্বাক্ষর'), { x: W - M - 32 * u, y: sy + 7 * u, w: 32 * u, size: 1.8 * u, name: 'Signature label', color: muted, align: 'center', maxLines: 1 });
  break;
  }
}

/** Stat-card resume: big left-aligned name, accent underline, three stat cards, experience + side column. */
export function c3CvCards(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 7 * u;
  const ink = pal.ink, muted = pal.muted, acc = readable(pal.accent, pal.bg);
  c.rect(0, 0, 1.6 * u, H, pal.accent, 'Edge bar');
  const nm = c.text(k.name ?? '', { x: M, y: 7 * u, w: W * 0.66, size: 6.6 * u, role: 'head', name: 'Name', color: ink, maxLines: 2 });
  c.rect(M, nm.y + nm.h + 1 * u, 16 * u, 0.8 * u, pal.accent, 'Name underline');
  const rl = c.text(k.role ?? '', { x: M, y: nm.y + nm.h + 3.4 * u, w: W * 0.6, size: 2.5 * u, role: 'label', name: 'Role', color: acc, maxLines: 1 });
  const cr = contactRows(k).slice(0, 4);
  iconList(c, cr, { x: W * 0.7, y: 7.5 * u, w: W * 0.3 - M, size: 1.7 * u, color: ink, iconColor: pal.accent, gap: 0.9 * u });
  const sy = Math.max(rl.y + rl.h + 5 * u, 30 * u);
  const stats = (k.stats ?? []).slice(0, 3);
  const sw = (W - 2 * M - 4 * u) / 3;
  stats.forEach((s, i) => {
    const x = M + i * (sw + 2 * u);
    c.rect(x, sy, sw, 13 * u, i === 0 ? pal.accent : pal.surface, 'Stat card', { radius: 1.6 * u, ...(i ? { stroke: { c: withAlpha(ink, 0.1), w: 0.1 * u } } : {}) });
    c.text(s.v, { x: x + 2.5 * u, y: sy + 2 * u, w: sw - 5 * u, size: 4.6 * u, role: 'head', name: 'Stat value', color: i === 0 ? pal.onAccent : acc, maxLines: 1 });
    c.text(s.l, { x: x + 2.5 * u, y: sy + 8.2 * u, w: sw - 5 * u, size: 1.7 * u, name: 'Stat label', color: i === 0 ? pal.onAccent : muted, maxLines: 1 });
  });
  const top = sy + (stats.length ? 18 * u : 0);
  const lw = W * 0.58, rx = M + lw + 5 * u, rw = W - rx - M;
  const left = flow(c, M, top, lw, [
    (y) => (k.sub ? [c.text(k.sub, { x: M, y, w: lw, size: 1.95 * u, name: 'Profile', color: ink })] : []),
    (y) => secHead(c, L(k, 'exp', 'Experience', 'কর্মঅভিজ্ঞতা'), M, y, lw, pal.accent, ink),
    ...(k.jobs ?? []).map((j) => (y: number) => jobBlock(c, j, M, y, lw, ink, muted, acc)),
  ], 2.6 * u);
  spread(left.groups, H - 7 * u, 2.5 * u);
  c.rect(rx - 2.5 * u, top - 1 * u, rw + 5 * u, H - top - 5 * u, pal.surface, 'Side panel', { radius: 1.6 * u });
  const right = flow(c, rx, top + 2 * u, rw, [
    (y) => secHead(c, L(k, 'edu', 'Education', 'শিক্ষা'), rx, y, rw, pal.accent, ink),
    ...(k.edu ?? []).map((e) => (y: number) => eduBlock(c, e, rx, y, rw, ink, muted)),
    (y) => (k.skills?.length ? [...secHead(c, L(k, 'skills', 'Skills', 'দক্ষতা'), rx, y, rw, pal.accent, ink), ...skillDots(c, k.skills, rx, y + 5 * u, rw, ink, pal.accent, withAlpha(pal.ink, 0.15))] : []),
    (y) => (k.langs?.length ? [...secHead(c, L(k, 'langs', 'Languages', 'ভাষা'), rx, y, rw, pal.accent, ink), c.text(k.langs.map((s) => P(s)[0]).join(' · '), { x: rx, y: y + 5 * u, w: rw, size: 1.8 * u, name: 'Languages', color: ink })] : []),
    (y) => (k.items?.length ? [...secHead(c, L(k, 'awards', 'Highlights', 'অর্জন'), rx, y, rw, pal.accent, ink), ...iconList(c, k.items.map((t) => ({ icon: 'lucide:check', text: t })), { x: rx, y: y + 5 * u, w: rw, size: 1.7 * u, color: ink, iconColor: pal.accent, gap: 0.8 * u }).objs] : []),
  ], 3 * u);
  spread(right.groups, H - 9 * u, 3 * u);
  void initials; void since; void moveY;
}

/* ================= presentations (16:9, u = 1 % of the height) ================= */

function slideItems(sl: Slide) { return (sl.items ?? []).map((x) => P(x)); }

/** Photo-led deck: full-bleed photo title with scrim, photo + list slides, number band, quote over photo. */
export function c3DeckPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const light = pal.dark ? '#fafafa' : pal.bg;
  const ink = pal.dark ? '#18181b' : pal.ink, muted = pal.dark ? '#52525b' : pal.muted;
  const acc = readable(pal.accent, light);
  (k.slides ?? []).forEach((sl, i) => {
    if (i) c.newPage(sl.head.slice(0, 30)); else c.page.name = sl.head.slice(0, 30);
    const num = String(i + 1).padStart(2, '0');
    if (sl.kind === 'title' || sl.kind === 'end' || sl.kind === 'quote') {
      c.bg('#111111');
      c.photo(0, 0, W, H, 'none', undefined, {}, ph(k));
      scrim(c, 0, 0, W * 0.75, H, '#0b0b0b', 270, 0.05);
      c.rect(M, H * 0.3 - 3 * u, 12 * u, 1.2 * u, pal.accent, 'Accent bar');
      c.fitStack(
        (s) => [
          k.kicker && sl.kind === 'title' ? c.text(k.kicker, { x: M, y: 0, w: W * 0.55, size: 2.8 * u, role: 'label', name: 'Kicker', color: '#ffffff', maxLines: 1 }) : null,
          c.text(sl.kind === 'quote' ? `“${sl.sub ?? ''}”` : sl.head, { x: M, y: 0, w: W * 0.55, size: (sl.kind === 'quote' ? 7 : 12) * u * s, role: 'head', name: sl.kind === 'quote' ? 'Quote' : 'Title', color: '#ffffff' }),
          (sl.kind === 'quote' ? sl.head : sl.sub) ? c.text((sl.kind === 'quote' ? sl.head : sl.sub)!, { x: M, y: 0, w: W * 0.5, size: 3.2 * u * s, name: 'Subtitle', color: '#e4e4e7' }) : null,
        ],
        { y0: H * 0.3, y1: H - M, gap: (s) => [2.5 * u, 4 * u * s], anchor: 'top' },
      );
      return;
    }
    c.bg(light);
    c.text(num, { x: M, y: 2.5 * u, w: 20 * u, size: 3 * u, role: 'head', name: 'Slide number', color: acc, maxLines: 1 });
    if (sl.kind === 'stats') {
      c.text(sl.head, { x: M, y: M, w: W * 0.7, size: 7 * u, role: 'head', name: 'Title', color: ink, maxLines: 2 });
      const st = (sl.stats ?? []).slice(0, 4);
      const bw = (W - 2 * M - (st.length - 1) * 2 * u) / Math.max(st.length, 1);
      c.rect(0, H * 0.4, W, H * 0.42, pal.accent, 'Number band');
      st.forEach((s, j) => {
        const x = M + j * (bw + 2 * u);
        if (j) c.rect(x - 1.05 * u, H * 0.46, 0.1 * u, H * 0.3, withAlpha(pal.onAccent, 0.4), 'Divider');
        c.text(s.v, { x, y: H * 0.47, w: bw, size: 11 * u, role: 'head', name: 'Stat value', color: pal.onAccent, maxLines: 1 });
        c.text(s.l, { x, y: H * 0.66, w: bw - 2 * u, size: 3.4 * u, name: 'Stat label', color: pal.onAccent, maxLines: 2 });
      });
      if (sl.sub) c.text(sl.sub, { x: M, y: H * 0.87, w: W - 2 * M, size: 2.3 * u, name: 'Note', color: muted, maxLines: 1 });
      return;
    }
    // list slides: photo on the right half
    const px = W * 0.58;
    c.photo(px, 0, W - px, H, 'none', undefined, {}, ph(k));
    c.text(sl.head, { x: M, y: M + 4 * u, w: px - 2 * M, size: 7 * u, role: 'head', name: 'Title', color: ink, maxLines: 2 });
    const items = slideItems(sl);
    if (sl.kind === 'split') {
      const half = Math.ceil(items.length / 2);
      [items.slice(0, half), items.slice(half)].forEach((col, j) => {
        const x = M + j * ((px - 2 * M) / 2 + 1 * u), w = (px - 2 * M) / 2 - 2 * u;
        c.rect(x, H * 0.36, w, H * 0.52, j ? withAlpha(pal.accent, 0.14) : withAlpha(ink, 0.05), 'Compare card', { radius: 1.5 * u });
        col.forEach((it, r) => c.text(it[0] ?? '', { x: x + 2.5 * u, y: H * 0.39 + r * 9 * u, w: w - 5 * u, size: (r ? 2.6 : 3.2) * u, role: r ? 'body' : 'head', name: r ? 'Compare item' : 'Compare head', color: r ? ink : acc, maxLines: 2 }));
      });
      return;
    }
    c.fitStack(
      (s) => items.slice(0, 5).map(([a, b], j) => {
        const g: Obj[] = [];
        g.push(c.circle(M + 2.6 * u, 0 + 2.6 * u, 2.6 * u, pal.accent, 'Item disc'));
        const n = c.text(String(j + 1), { x: M, y: 0, w: 5.2 * u, size: 2.6 * u, role: 'head', name: 'Item number', color: pal.onAccent, align: 'center', maxLines: 1 });
        vcenter(n, 2.6 * u);
        g.push(n);
        const t = c.text(a ?? '', { x: M + 8 * u, y: 0, w: px - 2 * M - 8 * u, size: 4.2 * u * s, role: 'head', weight: 700, name: 'Item title', color: ink, maxLines: 2 });
        g.push(t);
        if (b) g.push(c.text(b, { x: M + 8 * u, y: t.h + 0.8 * u, w: px - 2 * M - 8 * u, size: 3.2 * u * s, name: 'Item text', color: muted, maxLines: 2 }));
        return g;
      }),
      { y0: H * 0.34, y1: H - M, gap: (s) => 3.2 * u * s, anchor: 'top' },
    );
  });
}

/** Lesson deck for teachers: chalkboard title, objectives with ticks, content cards with icons, quiz, homework. */
export function c3DeckLesson(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const board = '#1f3d33', chalk = '#f4f1e8';
  (k.slides ?? []).forEach((sl, i) => {
    if (i) c.newPage(sl.head.slice(0, 30)); else c.page.name = sl.head.slice(0, 30);
    if (sl.kind === 'title' || sl.kind === 'end') {
      c.bg('#7a5230');
      c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, lin(135, board, '#16302a'), 'Chalkboard', { radius: 1 * u });
      c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, A.sparkleField(W - 6 * u, H - 6 * u, c.r, 14, 0.4 * u, 1 * u), withAlpha(chalk, 0.15), 'Chalk dust');
      c.rect(W * 0.3, H - 5.5 * u, 18 * u, 2 * u, chalk, 'Chalk stick', { radius: 0.4 * u });
      c.icon(k.icon ?? 'lucide:book-open', W - M - 26 * u, H * 0.3, 22 * u, withAlpha(chalk, 0.85), 'Board icon');
      c.fitStack(
        (s) => [
          k.kicker && sl.kind === 'title' ? c.text(k.kicker, { x: M + 3 * u, y: 0, w: W * 0.6, size: 3 * u, role: 'label', name: 'Kicker', color: '#facc15', maxLines: 1 }) : null,
          c.text(sl.head, { x: M + 3 * u, y: 0, w: W * 0.62, size: 9 * u * s, role: 'head', name: 'Title', color: chalk }),
          sl.sub ? c.text(sl.sub, { x: M + 3 * u, y: 0, w: W * 0.6, size: 3.3 * u * s, name: 'Subtitle', color: '#d6d3c4' }) : null,
        ],
        { y0: M + 4 * u, y1: H - M - 6 * u, gap: (s) => [2.5 * u, 4 * u * s], anchor: 'middle' },
      );
      return;
    }
    c.bg(pal.bg);
    c.rect(0, 0, W, 15 * u, pal.accent, 'Title bar');
    c.path(W - 40 * u, 0, 40 * u, 15 * u, halftone(40 * u, 15 * u, 12, 5, 0.6 * u, 'x'), withAlpha(pal.onAccent, 0.2), 'Bar dots');
    const tt = c.text(sl.head, { x: M, y: 0, w: W * 0.75, size: 7 * u, role: 'head', name: 'Title', color: pal.onAccent, maxLines: 1 });
    vcenter(tt, 7.5 * u);
    const items = slideItems(sl);
    const icons = k.icons ?? [];
    if (sl.kind === 'agenda') {
      const R = 30 * u;
      c.circle(W - M - R, H * 0.58, R, withAlpha(pal.accent, 0.12), 'Illustration disc');
      c.path(W - M - 2 * R, H * 0.58 - R, 2 * R, 2 * R, A.dotGrid(2 * R, 2 * R, 9, 9, 0.5 * u), withAlpha(pal.accent, 0.3), 'Illustration dots');
      c.icon(k.icon ?? 'lucide:target', W - M - R * 1.55, H * 0.58 - R * 0.55, R * 1.1, readable(pal.accent, pal.bg, 3), 'Illustration icon');
      c.fitStack(
        (s) => items.slice(0, 5).map(([a, b]) => {
          const g: Obj[] = [c.icon('lucide:circle-check', M, 0.3 * u, 4.4 * u, pal.accent, 'Tick')];
          const t = c.text(b ? `${a}: ${b}` : a ?? '', { x: M + 7 * u, y: 0, w: W * 0.58 - M - 7 * u, size: 5 * u * s, name: 'Objective', color: pal.ink, maxLines: 2 });
          g.push(t);
          return g;
        }),
        { y0: 24 * u, y1: H - M, gap: (s) => 4 * u * s, anchor: 'top' },
      );
      return;
    }
    if (sl.kind === 'stats' || sl.kind === 'quote') {
      const qs = sl.kind === 'quote' ? [[sl.sub ?? '', sl.head]] : (sl.stats ?? []).map((s) => [s.v, s.l]);
      const bw = (W - 2 * M - (qs.length - 1) * 3 * u) / Math.max(qs.length, 1);
      qs.forEach(([v, l], j) => {
        const x = M + j * (bw + 3 * u);
        c.rect(x, 26 * u, bw, H - 26 * u - M, pal.surface, 'Card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.1), 0, 0.5 * u, 2 * u) });
        c.text(v ?? '', { x: x + 3 * u, y: 31 * u, w: bw - 6 * u, size: (sl.kind === 'quote' ? 7 : 12) * u, role: 'head', name: 'Big text', color: readable(pal.accent, pal.surface), maxH: 34 * u });
        c.text(l ?? '', { x: x + 3 * u, y: H - M - 16 * u, w: bw - 6 * u, size: 3.6 * u, name: 'Caption', color: pal.muted, maxLines: 3 });
      });
      return;
    }
    // bullets / split: icon cards in a grid (quiz uses numbered cards)
    const n = Math.min(items.length, 6);
    const cols = n > 4 ? 3 : 2, rows = Math.ceil(n / cols);
    const gw = (W - 2 * M - (cols - 1) * 3 * u) / cols, gh = (H - 22 * u - M - (rows - 1) * 3 * u) / rows;
    items.slice(0, n).forEach(([a, b], j) => {
      const x = M + (j % cols) * (gw + 3 * u), y = 22 * u + Math.floor(j / cols) * (gh + 3 * u);
      c.rect(x, y, gw, gh, pal.surface, 'Card', { radius: 2 * u, stroke: { c: withAlpha(pal.accent, 0.35), w: 0.2 * u } });
      c.circle(x + 6 * u, y + gh / 2, 4 * u, withAlpha(pal.accent, 0.15), 'Icon disc');
      if (sl.kind === 'split') { const t = c.text(String(j + 1), { x: x + 2 * u, y: 0, w: 8 * u, size: 4 * u, role: 'head', name: 'Question number', color: readable(pal.accent, pal.surface), align: 'center', maxLines: 1 }); vcenter(t, y + gh / 2); }
      else c.icon(icons[j % Math.max(icons.length, 1)] ?? 'lucide:lightbulb', x + 3.6 * u, y + gh / 2 - 2.4 * u, 4.8 * u, pal.accent, 'Card icon');
      c.fitStack(
        (s) => [
          c.text(a ?? '', { x: x + 13 * u, y: 0, w: gw - 16 * u, size: 4.2 * u * s, role: 'head', weight: 700, name: 'Card title', color: pal.ink, maxLines: 2 }),
          b ? c.text(b, { x: x + 13 * u, y: 0, w: gw - 16 * u, size: 3.2 * u * s, name: 'Card text', color: pal.muted, maxLines: 3 }) : null,
        ],
        { y0: y + 2 * u, y1: y + gh - 2 * u, gap: () => 1 * u, anchor: 'middle' },
      );
    });
  });
}

/* ================= report covers (A4) ================= */

/** Photo report cover: photo top, colour panel with title, year numerals and organisation. */
export function c3RepPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const phh = H * 0.55;
  c.photo(0, 0, W, phh, 'none', undefined, {}, ph(k));
  c.path(0, phh - 12 * u, W, 24 * u, `M0 ${12 * u}L${W} 0V${24 * u}H0Z`, pal.accent, 'Angled panel');
  c.rect(0, phh + 12 * u, W, H - phh - 12 * u, pal.accent, 'Panel');
  const M = 9 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.82, size: 9 * u * s, role: 'head', name: 'Title', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.7, size: 2.4 * u * s, name: 'Subtitle', color: pal.onAccent, maxLines: 3 }) : null,
    ],
    { y0: phh + 14 * u, y1: H - 22 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'top' },
  );
  c.line(M, H - 16 * u, W - 2 * M, withAlpha(pal.onAccent, 0.5), 0.1 * u, 'Footer rule');
  c.text(k.brand ?? '', { x: M, y: H - 13 * u, w: W * 0.6, size: 2.3 * u, role: 'head', weight: 700, name: 'Organisation', color: pal.onAccent, maxLines: 1 });
  c.text(k.date ?? '', { x: W * 0.6, y: H - 13 * u, w: W * 0.4 - M, size: 2.3 * u, name: 'Date', color: pal.onAccent, align: 'right', maxLines: 1 });
}

/** Geometric cover: overlapping circles and triangles in one corner, huge outline year, title block. */
export function c3RepGeo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.circle(W * 0.82, H * 0.14, 30 * u, pal.accent, 'Circle large');
  c.circle(W * 0.6, H * 0.06, 14 * u, pal.accent2, 'Circle small');
  c.path(W * 0.5, 0, W * 0.5, 50 * u, `M${W * 0.5} 0V${50 * u}L0 0Z`, withAlpha(pal.ink, 0.85), 'Triangle');
  c.path(W * 0.66, 28 * u, 30 * u, 30 * u, A.dotGrid(30 * u, 30 * u, 7, 7, 0.5 * u), pal.ink, 'Dots');
  c.rect(0, H - 6 * u, W * 0.45, 6 * u, pal.accent, 'Base bar');
  c.rect(W * 0.45, H - 6 * u, W * 0.2, 6 * u, pal.accent2, 'Base bar 2');
  const M = 9 * u;
  const yr = c.text(k.note ?? '', { x: M - 1 * u, y: H * 0.38, w: W - 2 * M, size: 26 * u, role: 'head', name: 'Year', color: pal.bg, maxLines: 1, lineH: 1, extra: { hollow: true, stroke: { c: pal.accent, w: 0.25 * u } } });
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.82, size: 7 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.7, size: 2.4 * u * s, name: 'Subtitle', color: pal.muted, maxLines: 3 }) : null,
    ],
    { y0: yr.y + yr.h + 3 * u, y1: H - 22 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'top' },
  );
  c.text([k.brand, k.date].filter(Boolean).join('  ·  '), { x: M, y: H - 15 * u, w: W - 2 * M, size: 2.2 * u, role: 'head', weight: 700, name: 'Organisation', color: pal.ink, maxLines: 1 });
}

/** University assignment / lab-report cover page: crest + institution, title box, "submitted to / by" panels, date. */
export function c3RepAssignment(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const ink = '#1c1917', muted = '#57534e';
  c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, B.frameD2(W - 8 * u, H - 8 * u, 0.5 * u), pal.accent, 'Page frame');
  c.path(5.5 * u, 5.5 * u, W - 11 * u, H - 11 * u, B.frameD2(W - 11 * u, H - 11 * u, 0.12 * u), pal.accent, 'Page frame inner');
  const R = 9 * u;
  c.circle(W / 2, 20 * u, R, pal.accent, 'Crest');
  c.circle(W / 2, 20 * u, R * 0.82, { t: 'none' }, 'Crest ring', { stroke: { c: pal.onAccent, w: 0.15 * u } });
  c.icon(k.icon ?? 'lucide:graduation-cap', W / 2 - R * 0.55, 20 * u - R * 0.55, R * 1.1, pal.onAccent, 'Crest icon');
  c.text(k.brand ?? '', { x: 10 * u, y: 32 * u, w: W - 20 * u, size: 3.6 * u, role: 'head', name: 'Institution', color: ink, align: 'center', maxLines: 2 });
  c.text(k.place ?? '', { x: 10 * u, y: 38.5 * u, w: W - 20 * u, size: 2 * u, name: 'Department', color: muted, align: 'center', maxLines: 1 });
  c.rect(W / 2 - 20 * u, 46 * u, 40 * u, 6.5 * u, pal.accent, 'Type box', { radius: 3.25 * u });
  const tp = c.text(k.kicker ?? 'Assignment', { x: W / 2 - 19 * u, y: 0, w: 38 * u, size: 2.8 * u, role: 'label', name: 'Document type', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(tp, 49.25 * u);
  c.fitStack(
    (s) => [
      c.text(k.labels?.course ?? '', { x: 12 * u, y: 0, w: W - 24 * u, size: 2.2 * u, name: 'Course', color: muted, align: 'center', maxLines: 2 }),
      c.text(k.head, { x: 12 * u, y: 0, w: W - 24 * u, size: 4.6 * u * s, role: 'head', name: 'Topic', color: ink, align: 'center', maxLines: 3 }),
    ],
    { y0: 56 * u, y1: 76 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
  const py = 82 * u, pw = (W - 24 * u - 4 * u) / 2, phh = 38 * u;
  const panel = (x: number, title: string, rows: string[]) => {
    c.rect(x, py, pw, phh, withAlpha(pal.accent, 0.06), 'Panel', { radius: 1.5 * u, stroke: { c: withAlpha(pal.accent, 0.4), w: 0.12 * u } });
    c.rect(x, py, pw, 6 * u, pal.accent, 'Panel head', { radius: 1.5 * u });
    const t = c.text(title, { x: x + 3 * u, y: 0, w: pw - 6 * u, size: 2.3 * u, role: 'head', weight: 700, name: 'Panel title', color: pal.onAccent, maxLines: 1 });
    vcenter(t, py + 3 * u);
    let y = py + 9 * u;
    for (const r of rows) {
      const [l, v] = P(r);
      const lt = c.text(l ?? '', { x: x + 3 * u, y, w: pw - 6 * u, size: 1.9 * u, name: 'Field label', color: muted, maxLines: 1 });
      const vt = c.text(v ?? '', { x: x + 3 * u, y: lt.y + lt.h + 0.1 * u, w: pw - 6 * u, size: 2.4 * u, role: 'head', weight: 700, name: 'Field value', color: ink, maxLines: 1 });
      y = vt.y + vt.h + 1.3 * u;
    }
  };
  const lab = P(k.labels?.panels ?? 'Submitted to|Submitted by');
  panel(12 * u, lab[0] ?? '', (k.items ?? []).slice(0, 4));
  panel(12 * u + pw + 4 * u, lab[1] ?? '', (k.skills ?? []).slice(0, 4));
  c.text(k.date ?? '', { x: 12 * u, y: py + phh + 6 * u, w: W - 24 * u, size: 2.2 * u, role: 'head', weight: 700, name: 'Submission date', color: ink, align: 'center', maxLines: 1 });
}

/** Band cover: tall left colour band with stacked year digits, title on white, contents list. */
export function c3RepBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bw = W * 0.3;
  c.rect(0, 0, bw, H, lin(180, pal.accent, mix(pal.accent, '#000000', 0.3)), 'Band');
  c.path(0, 0, bw, H, B.hatch(bw, H, 3 * u, 0.15 * u), withAlpha(pal.onAccent, 0.07), 'Band hatch');
  const digits = [...(k.note ?? '')];
  digits.forEach((d, i) => c.text(d, { x: 4 * u, y: 14 * u + i * 20 * u, w: bw - 8 * u, size: 19 * u, role: 'head', name: `Year digit ${i + 1}`, color: withAlpha(pal.onAccent, i % 2 ? 0.55 : 0.95), align: 'center', maxLines: 1, lineH: 1 }));
  const x = bw + 8 * u, w = W - x - 8 * u;
  c.text(k.brand ?? '', { x, y: 10 * u, w, size: 2.3 * u, role: 'label', name: 'Organisation', color: readable(pal.accent, pal.bg), maxLines: 1 });
  const st = c.fitStack(
    (s) => [
      c.text(k.head, { x, y: 0, w, size: 7 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 4 }),
      c.rect(x, 0, 14 * u, 0.8 * u, pal.accent, 'Rule'),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 2.4 * u * s, name: 'Subtitle', color: pal.muted, maxLines: 4 }) : null,
    ],
    { y0: 24 * u, y1: H * 0.55, gap: (s) => [3 * u, 3 * u * s], anchor: 'top' },
  );
  const items = (k.items ?? []).slice(0, 6);
  let y = Math.max(st.bottom + 8 * u, H * 0.6);
  c.text(k.labels?.contents ?? 'Inside', { x, y, w, size: 2.2 * u, role: 'label', name: 'Contents label', color: pal.muted, maxLines: 1 });
  y += 5 * u;
  items.forEach((it, i) => {
    const [a, b] = P(it);
    c.text(String(i + 1).padStart(2, '0'), { x, y, w: 6 * u, size: 2.2 * u, role: 'head', name: 'Item number', color: readable(pal.accent, pal.bg), maxLines: 1 });
    c.text(a ?? '', { x: x + 7 * u, y, w: w - 20 * u, size: 2.2 * u, name: 'Item', color: pal.ink, maxLines: 1 });
    if (b) c.text(b, { x: x + w - 12 * u, y, w: 12 * u, size: 2.2 * u, name: 'Page', color: pal.muted, align: 'right', maxLines: 1 });
    c.line(x, y + 4.4 * u, w, withAlpha(pal.ink, 0.12), 0.08 * u, 'Item rule');
    y += 6 * u;
  });
  c.text(k.date ?? '', { x, y: H - 10 * u, w, size: 2.1 * u, name: 'Date', color: pal.muted, maxLines: 1 });
}

/* ================= newsletters (A4) ================= */

function article(c: Ctx, a: string, x: number, y: number, w: number, maxH: number, ink: string, muted: string, acc: string, kicker?: string): Obj[] {
  const { u } = c;
  const [title, body] = P(a);
  const out: Obj[] = [];
  let yy = y;
  if (kicker) { const k0 = c.text(kicker, { x, y: yy, w, size: 1.6 * u, role: 'label', name: 'Story tag', color: acc, maxLines: 1 }); out.push(k0); yy = k0.y + k0.h + 0.6 * u; }
  const t = c.text(title ?? '', { x, y: yy, w, size: 2.7 * u, role: 'head', name: 'Story headline', color: ink, maxLines: 3 });
  out.push(t);
  yy = t.y + t.h + 0.8 * u;
  if (body) out.push(c.text(body, { x, y: yy, w, size: 2 * u, name: 'Story text', color: muted, maxH: Math.max(maxH - (yy - y), 4 * u), lineH: 1.5 }));
  return out;
}

/** Classic newsletter: masthead, issue line, lead story with photo, two story columns and an events box. */
export function c3NewsClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const ink = '#1c1917', muted = '#44403c', acc = readable(pal.accent, '#ffffff');
  const M = 7 * u;
  c.text(k.brand ?? '', { x: M, y: 6 * u, w: W - 2 * M, size: 8.5 * u, role: 'head', name: 'Masthead', color: ink, align: 'center', maxLines: 1 });
  c.line(M, 17.5 * u, W - 2 * M, ink, 0.25 * u, 'Masthead rule');
  c.text(k.kicker ?? '', { x: M, y: 18.6 * u, w: (W - 2 * M) / 2, size: 1.7 * u, role: 'label', name: 'Issue', color: muted, maxLines: 1 });
  c.text(k.date ?? '', { x: W / 2, y: 18.6 * u, w: W / 2 - M, size: 1.7 * u, role: 'label', name: 'Date', color: muted, align: 'right', maxLines: 1 });
  c.line(M, 22.4 * u, W - 2 * M, ink, 0.08 * u, 'Issue rule');
  const phw = W * 0.5, phh = 46 * u;
  c.photo(M, 26 * u, phw, phh, 'none', undefined, {}, ph(k));
  const lx = M + phw + 3 * u, lw = W - lx - M;
  c.fitStack(
    (s) => [
      c.text(k.labels?.lead ?? '', { x: lx, y: 0, w: lw, size: 1.7 * u, role: 'label', name: 'Lead tag', color: acc, maxLines: 1 }),
      c.text(k.head, { x: lx, y: 0, w: lw, size: 4.6 * u * s, role: 'head', name: 'Lead headline', color: ink, maxLines: 4 }),
      k.sub ? c.text(k.sub, { x: lx, y: 0, w: lw, size: 1.85 * u, name: 'Lead text', color: muted, maxH: 18 * u, lineH: 1.5 }) : null,
    ],
    { y0: 26 * u, y1: 26 * u + phh, gap: () => 1.5 * u, anchor: 'top' },
  );
  const y0 = 26 * u + phh + 4 * u;
  c.line(M, y0 - 2 * u, W - 2 * M, withAlpha(ink, 0.3), 0.08 * u, 'Section rule');
  const colW = (W - 2 * M - 6 * u) / 3;
  const arts = (k.items ?? []).slice(0, 2);
  const ey = H - 8 * u;
  arts.forEach((a, i) => {
    const x = M + i * (colW + 3 * u);
    article(c, a, x, y0, colW, (k.quote ? ey - 26 * u : ey) - y0 - 2 * u, ink, muted, acc, k.labels?.[`tag${i + 1}`]);
    if (i) c.rect(x - 1.55 * u, y0, 0.08 * u, (k.quote ? ey - 26 * u : ey) - y0, withAlpha(ink, 0.25), 'Column rule');
  });
  if (k.quote) pullQuote(c, k, M, ey - 22 * u, 2 * colW + 3 * u, 22 * u, ink, acc);
  const bx = M + 2 * (colW + 3 * u);
  c.rect(bx, y0, colW, ey - y0, withAlpha(pal.accent, 0.1), 'Events box', { radius: 1 * u });
  c.rect(bx, y0, colW, 6 * u, pal.accent, 'Events head', { radius: 1 * u });
  const et = c.text(k.labels?.events ?? 'Coming up', { x: bx + 2 * u, y: 0, w: colW - 4 * u, size: 2.2 * u, role: 'head', weight: 700, name: 'Events title', color: pal.onAccent, maxLines: 1 });
  vcenter(et, y0 + 3 * u);
  let yy = y0 + 9 * u;
  for (const ev of (k.jobs ?? []).slice(0, 5)) {
    const d = c.text(ev.when, { x: bx + 2 * u, y: yy, w: colW - 4 * u, size: 1.6 * u, role: 'label', name: 'Event date', color: acc, maxLines: 1 });
    const t = c.text(ev.role, { x: bx + 2 * u, y: d.y + d.h + 0.3 * u, w: colW - 4 * u, size: 1.9 * u, role: 'head', weight: 700, name: 'Event', color: ink, maxLines: 2 });
    const o = c.text(ev.org, { x: bx + 2 * u, y: t.y + t.h + 0.2 * u, w: colW - 4 * u, size: 1.65 * u, name: 'Event place', color: muted, maxLines: 2 });
    yy = o.y + o.h + 2.2 * u;
  }
  c.text(k.web ?? '', { x: M, y: H - 5.5 * u, w: W - 2 * M, size: 1.6 * u, name: 'Footer', color: muted, align: 'center', maxLines: 1 });
}

/** Modern newsletter: colour sidebar with "in this issue" + contacts, big feature, stat row, two short stories. */
export function c3NewsModern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sw = W * 0.3;
  c.rect(0, 0, sw, H, pal.accent, 'Sidebar');
  const M = 6 * u;
  c.text(k.brand ?? '', { x: M, y: 8 * u, w: sw - 2 * M, size: 4.4 * u, role: 'head', name: 'Masthead', color: pal.onAccent, maxLines: 3 });
  const iss = c.text([k.kicker, k.date].filter(Boolean).join('\n'), { x: M, y: 26 * u, w: sw - 2 * M, size: 1.8 * u, role: 'label', name: 'Issue', color: pal.onAccent, lineH: 1.5 });
  const ry = Math.max(35 * u, iss.y + iss.h + 2 * u);
  c.line(M, ry, sw - 2 * M, withAlpha(pal.onAccent, 0.5), 0.1 * u, 'Sidebar rule');
  c.text(k.labels?.inside ?? 'In this issue', { x: M, y: ry + 3 * u, w: sw - 2 * M, size: 2 * u, role: 'head', weight: 700, name: 'Contents title', color: pal.onAccent, maxLines: 1 });
  let y = ry + 8 * u;
  const toc = [k.head ?? '', ...(k.items ?? []).map((a) => P(a)[0] ?? '')].slice(0, 5);
  toc.forEach((t, i) => {
    c.text(String(i + 1).padStart(2, '0'), { x: M, y, w: 5 * u, size: 1.9 * u, role: 'head', name: 'Contents number', color: pal.onAccent, maxLines: 1 });
    const tt = c.text(t, { x: M + 5 * u, y, w: sw - 2 * M - 5 * u, size: 1.8 * u, name: 'Contents item', color: pal.onAccent, maxLines: 3 });
    y = tt.y + tt.h + 2 * u;
  });
  iconList(c, contactRows(k).slice(0, 3), { x: M, y: H - 22 * u, w: sw - 2 * M, size: 1.7 * u, color: pal.onAccent, iconColor: pal.onAccent, gap: 1 * u });
  const x = sw + 6 * u, w = W - x - 6 * u;
  c.photo(x, 7 * u, w, 50 * u, 'rounded', undefined, {}, ph(k));
  const ft = c.fitStack(
    (s) => [
      c.text(k.head, { x, y: 0, w, size: 4.8 * u * s, role: 'head', name: 'Feature headline', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 1.85 * u, name: 'Feature text', color: pal.muted, maxH: 22 * u, lineH: 1.5 }) : null,
    ],
    { y0: 61 * u, y1: 98 * u, gap: () => 1.5 * u, anchor: 'top' },
  );
  const st = (k.stats ?? []).slice(0, 3);
  const sy = ft.bottom + 4 * u;
  const cw = (w - 4 * u) / 3;
  st.forEach((s, i) => {
    const xx = x + i * (cw + 2 * u);
    c.rect(xx, sy, cw, 13 * u, pal.surface, 'Stat card', { radius: 1.2 * u, stroke: { c: withAlpha(pal.accent, 0.4), w: 0.1 * u } });
    c.text(s.v, { x: xx + 2 * u, y: sy + 1.6 * u, w: cw - 4 * u, size: 4.2 * u, role: 'head', name: 'Stat value', color: readable(pal.accent, pal.surface), maxLines: 1 });
    c.text(s.l, { x: xx + 2 * u, y: sy + 7.6 * u, w: cw - 4 * u, size: 1.6 * u, name: 'Stat label', color: pal.muted, maxLines: 2 });
  });
  const ay = sy + (st.length ? 17 * u : 0);
  const aw = (w - 3 * u) / 2;
  const qh = k.quote ? 20 * u : 0;
  (k.items ?? []).slice(0, 2).forEach((a, i) => article(c, a, x + i * (aw + 3 * u), ay, aw, H - ay - 7 * u - qh - (qh ? 3 * u : 0), pal.ink, pal.muted, readable(pal.accent, pal.bg)));
  if (k.quote) pullQuote(c, k, x, H - 6 * u - qh, w, qh, pal.ink, readable(pal.accent, pal.bg));
}

/** Pull-quote box with big quote marks (newsletters). */
function pullQuote(c: Ctx, k: Copy, x: number, y: number, w: number, h: number, ink: string, acc: string) {
  const { u } = c;
  c.rect(x, y, w, h, withAlpha(acc, 0.08), 'Quote box', { radius: 1.2 * u });
  c.rect(x, y, 0.8 * u, h, acc, 'Quote bar');
  c.path(x + 3 * u, y + 3 * u, 7 * u, 5 * u, A.quoteMarks(7 * u, 5 * u), acc, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? '', { x: x + 12 * u, y: 0, w: w - 15 * u, size: 2.8 * u * s, role: 'head', name: 'Pull quote', color: ink, maxLines: 3 }),
      k.author ? c.text(k.author, { x: x + 12 * u, y: 0, w: w - 15 * u, size: 1.8 * u, role: 'label', name: 'Quote author', color: acc, maxLines: 1 }) : null,
    ],
    { y0: y + 2.5 * u, y1: y + h - 2.5 * u, gap: () => 1.2 * u, anchor: 'middle' },
  );
}

/** School newsletter: playful header with bunting, principal's note box, achievements with icons, event dates, photo. */
export function c3NewsSchool(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, 28 * u, pal.accent, 'Header');
  const bt = B.bunting(W, 8 * u, 16, 1);
  c.path(0, 22 * u, W, 8 * u, bt.cord, { t: 'none' }, 'Bunting cord', { stroke: { c: pal.onAccent, w: 0.15 * u } });
  bt.flags.forEach((f, i) => c.path(0, 22 * u, W, 8 * u, f, [pal.accent2, '#ffffff', '#22c55e', '#f97316'][i % 4]!, `Bunting flag ${i + 1}`));
  c.icon(k.icon ?? 'lucide:school', 7 * u, 6 * u, 10 * u, pal.onAccent, 'School icon');
  c.text(k.brand ?? '', { x: 20 * u, y: 5 * u, w: W - 27 * u, size: 5 * u, role: 'head', name: 'Masthead', color: pal.onAccent, maxLines: 1 });
  c.text([k.kicker, k.date].filter(Boolean).join('  ·  '), { x: 20 * u, y: 13 * u, w: W - 27 * u, size: 1.9 * u, role: 'label', name: 'Issue', color: pal.onAccent, maxLines: 1 });
  const M = 7 * u;
  const nw = W * 0.55;
  c.rect(M, 35 * u, nw, 44 * u, pal.surface, 'Note box', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.08), 0, 0.4 * u, 1.5 * u) });
  c.path(M + 3 * u, 38 * u, 7 * u, 5 * u, A.quoteMarks(7 * u, 5 * u), pal.accent2, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M + 3 * u, y: 0, w: nw - 6 * u, size: 3.4 * u * s, role: 'head', name: 'Note title', color: pal.ink, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M + 3 * u, y: 0, w: nw - 6 * u, size: 1.85 * u, name: 'Note text', color: pal.ink, maxH: 26 * u, lineH: 1.5 }) : null,
      k.name ? c.text(k.name, { x: M + 3 * u, y: 0, w: nw - 6 * u, size: 1.8 * u, role: 'label', name: 'Note author', color: readable(pal.accent, pal.surface), maxLines: 1 }) : null,
    ],
    { y0: 44 * u, y1: 77 * u, gap: () => 1.6 * u, anchor: 'top' },
  );
  const px = M + nw + 3 * u, pw = W - px - M;
  c.photo(px, 35 * u, pw, 44 * u, 'rounded', undefined, {}, ph(k));
  // achievements
  const ay = 85 * u;
  c.text(k.labels?.wins ?? 'Achievements', { x: M, y: ay, w: nw, size: 2.6 * u, role: 'head', name: 'Achievements title', color: pal.ink, maxLines: 1 });
  let y = ay + 5 * u;
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    c.circle(M + 2.5 * u, y + 2.5 * u, 2.5 * u, withAlpha(pal.accent, 0.15), 'Icon disc');
    c.icon((k.icons ?? [])[i] ?? 'lucide:star', M + 1 * u, y + 1 * u, 3 * u, readable(pal.accent, pal.bg), 'Icon');
    const t = c.text(it, { x: M + 7 * u, y: y + 0.4 * u, w: nw - 7 * u, size: 1.8 * u, name: 'Achievement', color: pal.ink, maxLines: 2 });
    y = Math.max(t.y + t.h, y + 5 * u) + 2 * u;
  });
  // events (dates)
  c.text(k.labels?.events ?? 'Dates to remember', { x: px, y: ay, w: pw, size: 2.6 * u, role: 'head', name: 'Events title', color: pal.ink, maxLines: 1 });
  let ey = ay + 5 * u;
  (k.jobs ?? []).slice(0, 5).forEach((ev) => {
    const [d, m] = P(ev.when);
    c.rect(px, ey, 8 * u, 8 * u, pal.accent, 'Date tile', { radius: 1 * u });
    const dt = c.text(d ?? '', { x: px, y: ey + 0.6 * u, w: 8 * u, size: 2.8 * u, role: 'head', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1 });
    c.text(m ?? '', { x: px, y: dt.y + dt.h - 0.2 * u, w: 8 * u, size: 1.4 * u, minSize: c.minFont, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 });
    const t = c.text(ev.role, { x: px + 10 * u, y: ey + 0.3 * u, w: pw - 10 * u, size: 1.9 * u, role: 'head', weight: 700, name: 'Event', color: pal.ink, maxLines: 1 });
    c.text(ev.org, { x: px + 10 * u, y: t.y + t.h + 0.2 * u, w: pw - 10 * u, size: 1.65 * u, name: 'Event note', color: pal.muted, maxLines: 1 });
    ey += 10 * u;
  });
  c.rect(0, H - 6 * u, W, 6 * u, pal.accent2, 'Footer bar');
  const ft = c.text(k.web ?? '', { x: M, y: 0, w: W - 2 * M, size: 1.7 * u, name: 'Footer', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 });
  vcenter(ft, H - 3 * u);
  void rr;
}
