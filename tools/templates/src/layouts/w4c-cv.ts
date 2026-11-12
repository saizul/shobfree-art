/**
 * W4-C resumes (A4, u = 1 % of the width, H = 141 u). Six compositions: dark sidebar, headline, timeline,
 * margin-label minimal (ATS friendly), card grid, creative (diagonal block + skill rings).
 * Copy: name, role, sub (profile), phone/email/web/place, jobs[], edu[], skills ['Name|85'], langs ['English|5'], items (awards).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox, lin, moveY } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import { spread } from './print2-kit.ts';
import { P, arc, bottom, contacts, donut, hatchD, initials, mix, onColor, paper, pp, readable, vc, withAlpha, dotsD } from './w4c-kit.ts';

const lab = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;
const pct = (s: string) => { const v = Number(P(s)[1] ?? 80); return v <= 5 ? v * 20 : v; };

/** Flow parts top-down from y with gap; returns groups. */
function flow(parts: ((y: number) => Obj[])[], y: number, gap: number) {
  const groups: Obj[][] = [];
  let yy = y;
  for (const p of parts) { const g = p(yy); if (!g.length) continue; groups.push(g); yy = bottom(g) + gap; }
  return { groups, bottom: yy - gap };
}
/** Fit a column into [y, y1]: rebuild with smaller gap/text scale until it fits, then spread. */
function column(c: Ctx, build: (g: number) => ((y: number) => Obj[])[], y: number, y1: number, gap: number, maxExtra: number) {
  for (let g = 1; ; g -= 0.1) {
    const mark = c.page.objects.length;
    const f = flow(build(g), y, gap * g);
    if (f.bottom <= y1 || g < 0.45) { spread(f.groups, y1, maxExtra); return f; }
    c.page.objects.length = mark;
  }
}

interface Ink { ink: string; muted: string; acc: string; accFill: string; rule: string }

function job(c: Ctx, j: Job, x: number, y: number, w: number, I: Ink, g = 1, datesRight = true): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  const r = c.text(j.role, { x, y, w: datesRight ? w * 0.68 : w, size: 2.1 * u, role: 'head', name: 'Job title', color: I.ink, maxLines: 2 });
  out.push(r);
  let yy = r.y + r.h + 0.3 * u;
  if (datesRight) out.push(c.text(j.when, { x: x + w * 0.68, y: y + 0.2 * u, w: w * 0.32, size: 1.7 * u, role: 'label', name: 'Dates', color: I.acc, align: 'right', maxLines: 1 }));
  const org = c.text(datesRight ? j.org : `${j.org}  ·  ${j.when}`, { x, y: yy, w, size: 1.8 * u, name: 'Organisation', color: I.muted, maxLines: 1, italic: true });
  out.push(org);
  yy = org.y + org.h + 0.7 * u * g;
  for (const b of (j.text ?? '').split('•').map((s) => s.trim()).filter(Boolean)) {
    out.push(c.rect(x + 0.2 * u, yy + 1.05 * u, 0.7 * u, 0.25 * u, I.accFill, 'Bullet'));
    const t = c.text(b, { x: x + 2 * u, y: yy, w: w - 2 * u, size: 1.75 * u, name: 'Bullet text', color: I.ink, maxLines: 3 });
    out.push(t);
    yy = t.y + t.h + 0.35 * u * g;
  }
  return out;
}
function edu(c: Ctx, e: Job, x: number, y: number, w: number, I: Ink): Obj[] {
  const { u } = c;
  const a = c.text(e.role, { x, y, w, size: 1.9 * u, role: 'head', name: 'Degree', color: I.ink, maxLines: 2 });
  const b = c.text(`${e.org} · ${e.when}`, { x, y: a.y + a.h + 0.3 * u, w, size: 1.7 * u, name: 'School', color: I.muted, maxLines: 2 });
  return e.text ? [a, b, c.text(e.text, { x, y: b.y + b.h + 0.2 * u, w, size: 1.7 * u, name: 'Result', color: I.muted, maxLines: 2 })] : [a, b];
}
function skillBars(c: Ctx, items: string[], x: number, y: number, w: number, I: Ink, track: string): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const s of items) {
    const t = c.text(P(s)[0] ?? '', { x, y: yy, w, size: 1.75 * u, name: 'Skill', color: I.ink, maxLines: 1 });
    const by = t.y + t.h + 0.4 * u;
    out.push(t, c.rect(x, by, w, 0.6 * u, track, 'Skill track', { radius: 0.3 * u }), c.rect(x, by, (w * pct(s)) / 100, 0.6 * u, I.accFill, 'Skill level', { radius: 0.3 * u }));
    yy = by + 1.9 * u;
  }
  return out;
}
function dotsLevel(c: Ctx, items: string[], x: number, y: number, w: number, I: Ink, track: string): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const s of items) {
    const t = c.text(P(s)[0] ?? '', { x, y: yy, w: w - 13 * u, size: 1.75 * u, name: 'Language', color: I.ink, maxLines: 1 });
    const n = Math.round(pct(s) / 20);
    for (let i = 0; i < 5; i++) out.push(c.circle(x + w - 11.5 * u + i * 2.4 * u, t.y + t.h / 2, 0.75 * u, i < n ? I.accFill : track, 'Level dot'));
    out.push(t);
    yy = t.y + t.h + 0.8 * u;
  }
  return out;
}
function bulletsList(c: Ctx, items: string[], x: number, y: number, w: number, I: Ink, icon = 'lucide:award'): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const it of items) {
    const t = c.text(it, { x: x + 3 * u, y: yy, w: w - 3 * u, size: 1.75 * u, name: 'Highlight', color: I.ink, maxLines: 3 });
    out.push(c.icon(icon, x, yy + 0.15 * u, 2 * u, I.acc, 'Highlight icon'), t);
    yy = t.y + t.h + 0.7 * u;
  }
  return out;
}
function contactCol(c: Ctx, k: Copy, x: number, y: number, w: number, I: Ink): Obj[] {
  const { u } = c;
  const out: Obj[] = [];
  let yy = y;
  for (const r of contacts(k)) {
    const t = c.text(r.text, { x: x + 3.2 * u, y: yy, w: w - 3.2 * u, size: 1.7 * u, name: 'Contact', color: I.ink, maxLines: 2 });
    out.push(c.icon(r.icon, x, yy + 0.1 * u, 2.1 * u, I.acc, 'Contact icon'), t);
    yy = t.y + t.h + 0.9 * u;
  }
  return out;
}

/* ---------------- 1. dark sidebar ---------------- */
export function w4cCvSidebar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const sw = W * 0.34;
  const side = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.15);
  c.rect(0, 0, sw, H, side, 'Sidebar');
  const onS = onColor(side);
  const S: Ink = { ink: onS, muted: withAlpha(onS, 0.82), acc: readable(pal.dark ? pal.accent : mix(pal.accent, '#ffffff', 0.35), side, 3.2), accFill: pal.dark ? pal.accent : mix(pal.accent, '#ffffff', 0.25), rule: withAlpha(onS, 0.2) };
  const R = 11 * u, cx = sw / 2, cy = 7 * u + R;
  c.circle(cx, cy, R + 0.8 * u, S.accFill, 'Photo ring');
  c.photo(cx - R, cy - R, 2 * R, 2 * R, 'circle', undefined, {}, k.labels?.photo ?? 'none');
  const sx = 5 * u, sww = sw - 10 * u;
  const sh = (t: string) => (y: number) => [c.text(t, { x: sx, y, w: sww, size: 1.9 * u, role: 'label', name: 'Section title', color: S.acc, maxLines: 1 }), c.rect(sx, y + 3 * u, 6 * u, 0.25 * u, S.accFill, 'Section rule')];
  column(c, () => [
    (y) => [...sh(lab(k, 'contact', 'Contact'))(y), ...contactCol(c, k, sx, y + 5 * u, sww, S)],
    (y) => (k.skills?.length ? [...sh(lab(k, 'skills', 'Skills'))(y), ...skillBars(c, k.skills, sx, y + 5 * u, sww, S, withAlpha(onS, 0.18))] : []),
    (y) => (k.langs?.length ? [...sh(lab(k, 'langs', 'Languages'))(y), ...dotsLevel(c, k.langs, sx, y + 5 * u, sww, S, withAlpha(onS, 0.2))] : []),
  ], cy + R + 7 * u, H - 7 * u, 4 * u, 4 * u);
  const I: Ink = { ink: paper(pal).ink, muted: paper(pal).muted, acc: readable(pal.accent, '#ffffff'), accFill: pal.dark ? pal.accent : pal.accent, rule: '#e3e3e3' };
  const x = sw + 6 * u, w = W - x - 6 * u;
  const nm = c.text(k.name ?? '', { x, y: 8 * u, w, size: 5.6 * u, role: 'head', name: 'Name', color: I.ink, maxLines: 2 });
  const rl = c.text(k.role ?? '', { x, y: nm.y + nm.h + 1 * u, w, size: 2.3 * u, role: 'label', name: 'Role', color: I.acc, maxLines: 1 });
  const sec = (t: string) => (y: number) => [c.text(t, { x, y, w, size: 2.2 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 }), c.rect(x, y + 3.4 * u, w, 0.12 * u, I.rule, 'Section rule'), c.rect(x, y + 3.25 * u, 8 * u, 0.4 * u, I.accFill, 'Section mark')];
  column(c, (g) => [
    (y) => (k.sub ? [...sec(lab(k, 'profile', 'Profile'))(y), c.text(k.sub, { x, y: y + 5 * u, w, size: 1.85 * u, name: 'Profile', color: I.ink })] : []),
    (y) => [...sec(lab(k, 'exp', 'Experience'))(y), ...flow((k.jobs ?? []).map((j) => (yy: number) => job(c, j, x, yy, w, I, g)), y + 5.5 * u, 2.4 * u * g).groups.flat()],
    (y) => (k.edu?.length ? [...sec(lab(k, 'edu', 'Education'))(y), ...flow(k.edu.map((e) => (yy: number) => edu(c, e, x, yy, w, I)), y + 5.5 * u, 1.6 * u).groups.flat()] : []),
    (y) => (k.items?.length ? [...sec(lab(k, 'awards', 'Achievements'))(y), ...bulletsList(c, k.items, x, y + 5.5 * u, w, I)] : []),
  ], rl.y + rl.h + 5 * u, H - 7 * u, 3.5 * u, 3 * u);
}

/* ---------------- 2. headline ---------------- */
export function w4cCvHeadline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const pp2 = paper(pal);
  c.bg(pal.dark ? '#ffffff' : pal.bg);
  const bgc = pal.dark ? '#ffffff' : pal.bg;
  const I: Ink = { ink: pp2.ink, muted: pp2.muted, acc: readable(pal.accent, bgc), accFill: pal.accent, rule: withAlpha(pp2.ink, 0.15) };
  const M = 7 * u;
  c.rect(M, 7 * u, 3.2 * u, 3.2 * u, I.accFill, 'Accent square');
  const words = (k.name ?? '').split(' ');
  const first = words.slice(0, -1).join(' ') || words[0]!, last = words.length > 1 ? words[words.length - 1]! : '';
  const n1 = c.text(first, { x: M, y: 12 * u, w: W - 2 * M, size: 8 * u, role: 'head', name: 'First name', color: I.ink, maxLines: 1, lineH: 1 });
  const n2 = last ? c.text(last, { x: M, y: n1.y + n1.h, w: W - 2 * M, size: 8 * u, role: 'head', name: 'Last name', color: I.acc, maxLines: 1, lineH: 1 }) : n1;
  const rl = c.text(k.role ?? '', { x: M, y: n2.y + n2.h + 1.6 * u, w: W * 0.6, size: 2.4 * u, role: 'label', name: 'Role', color: I.ink, maxLines: 1 });
  const cr = contacts(k);
  const cw = (W - 2 * M) / Math.max(cr.length, 1);
  const cy = rl.y + rl.h + 4 * u;
  c.rect(M, cy - 1.5 * u, W - 2 * M, 0.25 * u, I.ink, 'Rule');
  cr.forEach((r, i) => {
    c.icon(r.icon, M + i * cw, cy + 0.2 * u, 2 * u, I.acc, 'Contact icon');
    c.text(r.text, { x: M + i * cw + 2.8 * u, y: cy, w: cw - 3.6 * u, size: 1.6 * u, name: 'Contact', color: I.ink, maxLines: 1 });
  });
  c.rect(M, cy + 4.5 * u, W - 2 * M, 0.25 * u, I.ink, 'Rule');
  const top = cy + 9 * u;
  const lw = W * 0.56, rx = M + lw + 6 * u, rw = W - rx - M;
  const sec = (x: number, w: number, t: string) => (y: number) => [c.text(t.toUpperCase(), { x, y, w, size: 1.9 * u, role: 'label', name: 'Section title', color: I.acc, maxLines: 1 })];
  column(c, (g) => [
    (y) => (k.sub ? [...sec(M, lw, lab(k, 'profile', 'About me'))(y), c.text(k.sub, { x: M, y: y + 3.6 * u, w: lw, size: 2 * u, name: 'Profile', color: I.ink })] : []),
    (y) => [...sec(M, lw, lab(k, 'exp', 'Work experience'))(y), ...flow((k.jobs ?? []).map((j) => (yy: number) => job(c, j, M, yy, lw, I, g)), y + 3.8 * u, 2.6 * u * g).groups.flat()],
  ], top, H - 7 * u, 3.6 * u, 3 * u);
  c.rect(rx - 3 * u, top, 0.12 * u, H - top - 7 * u, I.rule, 'Column rule');
  column(c, () => [
    (y) => (k.edu?.length ? [...sec(rx, rw, lab(k, 'edu', 'Education'))(y), ...flow(k.edu.map((e) => (yy: number) => edu(c, e, rx, yy, rw, I)), y + 3.8 * u, 1.6 * u).groups.flat()] : []),
    (y) => (k.skills?.length ? [...sec(rx, rw, lab(k, 'skills', 'Skills'))(y), ...skillBars(c, k.skills, rx, y + 3.8 * u, rw, I, withAlpha(I.ink, 0.12))] : []),
    (y) => (k.langs?.length ? [...sec(rx, rw, lab(k, 'langs', 'Languages'))(y), ...dotsLevel(c, k.langs, rx, y + 3.8 * u, rw, I, withAlpha(I.ink, 0.15))] : []),
    (y) => (k.items?.length ? [...sec(rx, rw, lab(k, 'awards', 'Awards'))(y), ...bulletsList(c, k.items, rx, y + 3.8 * u, rw, I)] : []),
  ], top, H - 7 * u, 3.6 * u, 3 * u);
}

/* ---------------- 3. timeline ---------------- */
export function w4cCvTimeline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = pal.dark ? pal.bg : pal.accent, onB = onColor(band);
  const hh = 27 * u;
  c.rect(0, 0, W, hh, band, 'Header band');
  c.path(0, 0, W, hh, hatchD(W, hh, 3 * u, 0.15 * u), withAlpha(onB, 0.07), 'Header hatch');
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 6 * u * s, role: 'head', name: 'Name', color: onB, align: 'center', maxLines: 1 }),
    c.text(k.role ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 2.3 * u, role: 'label', name: 'Role', color: onB, align: 'center', maxLines: 1 }),
    c.text(contacts(k).map((r) => r.text).join('   |   '), { x: 6 * u, y: 0, w: W - 12 * u, size: 1.65 * u, name: 'Contacts', color: onB, align: 'center', maxLines: 2 }),
  ], { y0: 4 * u, y1: hh - 4 * u, gap: () => 1.6 * u, anchor: 'middle' });
  const pp2 = paper(pal);
  const I: Ink = { ink: pp2.ink, muted: pp2.muted, acc: readable(pal.accent, '#ffffff'), accFill: pal.dark ? pal.accent : pal.accent, rule: '#e4e4e4' };
  const M = 7 * u, top = hh + 6 * u;
  const lx = M + 5 * u, lw = W * 0.6 - lx;
  const sec = (x: number, w: number, t: string, icon: string) => (y: number) => [c.circle(x + 1.8 * u, y + 1.6 * u, 1.8 * u, I.accFill, 'Section disc'), c.icon(icon, x + 0.8 * u, y + 0.6 * u, 2 * u, onColor(I.accFill), 'Section icon'), c.text(t, { x: x + 5 * u, y, w: w - 5 * u, size: 2.3 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 })];
  const left = column(c, (g) => [
    (y) => (k.sub ? [...sec(M, lw + 5 * u, lab(k, 'profile', 'Profile'), 'lucide:user')(y), c.text(k.sub, { x: lx, y: y + 4.6 * u, w: lw, size: 1.85 * u, name: 'Profile', color: I.ink })] : []),
    (y) => [...sec(M, lw + 5 * u, lab(k, 'exp', 'Experience'), 'lucide:briefcase')(y), ...flow((k.jobs ?? []).map((j) => (yy: number) => [c.circle(M + 1.8 * u, yy + 1.2 * u, 0.9 * u, '#ffffff', 'Timeline dot', { stroke: { c: I.accFill, w: 0.35 * u } }), ...job(c, j, lx, yy, lw, I, g, false)]), y + 4.8 * u, 2.6 * u * g).groups.flat()],
    (y) => (k.edu?.length ? [...sec(M, lw + 5 * u, lab(k, 'edu', 'Education'), 'lucide:graduation-cap')(y), ...flow(k.edu.map((e) => (yy: number) => [c.circle(M + 1.8 * u, yy + 1.2 * u, 0.9 * u, '#ffffff', 'Timeline dot', { stroke: { c: I.accFill, w: 0.35 * u } }), ...edu(c, e, lx, yy, lw, I)]), y + 4.8 * u, 1.8 * u).groups.flat()] : []),
  ], top, H - 7 * u, 3.4 * u, 3 * u);
  const lineTop = top + 3.4 * u, lineBot = Math.max(...left.groups.flat().map((o) => o.y + o.h));
  const ln = c.rect(M + 1.65 * u, lineTop, 0.3 * u, lineBot - lineTop, withAlpha(I.accFill, 0.35), 'Timeline line');
  c.drop(ln); c.page.objects.splice(c.page.objects.findIndex((o) => o.name === 'Section disc'), 0, ln);
  const rx = W * 0.64, rw = W - rx - M;
  c.rect(rx - 2.5 * u, top - 1.5 * u, rw + 5 * u, H - top - 5.5 * u, withAlpha(pal.accent, 0.07), 'Side panel', { radius: 1.2 * u });
  const sh = (t: string) => (y: number) => [c.text(t, { x: rx, y, w: rw, size: 2.1 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 }), c.rect(rx, y + 3.3 * u, 5 * u, 0.35 * u, I.accFill, 'Section rule')];
  column(c, () => [
    (y) => (k.skills?.length ? [...sh(lab(k, 'skills', 'Skills'))(y), ...skillBars(c, k.skills, rx, y + 5 * u, rw, I, withAlpha(I.ink, 0.12))] : []),
    (y) => (k.langs?.length ? [...sh(lab(k, 'langs', 'Languages'))(y), ...dotsLevel(c, k.langs, rx, y + 5 * u, rw, I, withAlpha(I.ink, 0.15))] : []),
    (y) => (k.items?.length ? [...sh(lab(k, 'awards', 'Certificates'))(y), ...bulletsList(c, k.items, rx, y + 5 * u, rw, I, 'lucide:badge-check')] : []),
  ], top + 1 * u, H - 8 * u, 4 * u, 4 * u);
}

/* ---------------- 4. minimal (margin labels, ATS friendly) ---------------- */
export function w4cCvMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const pp2 = paper(pal);
  const I: Ink = { ink: pp2.ink, muted: pp2.muted, acc: readable(pal.accent, '#ffffff'), accFill: pal.accent, rule: '#dedede' };
  const M = 9 * u, lw = 24 * u, x = M + lw, w = W - x - M;
  const nm = c.text(k.name ?? '', { x: M, y: 9 * u, w: W - 2 * M, size: 5 * u, role: 'head', name: 'Name', color: I.ink, maxLines: 1 });
  const rl = c.text(k.role ?? '', { x: M, y: nm.y + nm.h + 0.8 * u, w: W * 0.6, size: 2.3 * u, name: 'Role', color: I.acc, maxLines: 1 });
  const ct = c.text(contacts(k).map((r) => r.text).join('  ·  '), { x: M, y: rl.y + rl.h + 1.6 * u, w: W - 2 * M, size: 1.7 * u, name: 'Contacts', color: I.muted, maxLines: 2 });
  const sec = (t: string, body: (y: number) => Obj[]) => (y: number) => {
    const r = c.rect(M, y, W - 2 * M, 0.12 * u, I.rule, 'Section rule');
    const l = c.text(t.toUpperCase(), { x: M, y: y + 2.2 * u, w: lw - 3 * u, size: 1.65 * u, role: 'label', name: 'Section title', color: I.acc, maxLines: 2 });
    return [r, l, ...body(y + 2.2 * u)];
  };
  column(c, (g) => [
    (y) => (k.sub ? sec(lab(k, 'profile', 'Summary'), (yy) => [c.text(k.sub!, { x, y: yy, w, size: 1.9 * u, name: 'Profile', color: I.ink })])(y) : []),
    sec(lab(k, 'exp', 'Experience'), (yy) => flow((k.jobs ?? []).map((j) => (y2: number) => job(c, j, x, y2, w, I, g)), yy, 2.4 * u * g).groups.flat()),
    (y) => (k.edu?.length ? sec(lab(k, 'edu', 'Education'), (yy) => flow(k.edu!.map((e) => (y2: number) => edu(c, e, x, y2, w, I)), yy, 1.6 * u).groups.flat())(y) : []),
    (y) => (k.skills?.length ? sec(lab(k, 'skills', 'Skills'), (yy) => [c.text(k.skills!.map((s) => P(s)[0]).join('  ·  '), { x, y: yy, w, size: 1.85 * u, name: 'Skills', color: I.ink })])(y) : []),
    (y) => (k.langs?.length || k.items?.length ? sec(lab(k, 'more', 'Also'), (yy) => {
      const out: Obj[] = [];
      let y2 = yy;
      if (k.langs?.length) { const t = c.text(`Languages: ${k.langs!.map((s) => P(s)[0]).join(', ')}`, { x, y: y2, w, size: 1.85 * u, name: 'Languages', color: I.ink }); out.push(t); y2 = t.y + t.h + 0.8 * u; }
      for (const it of k.items ?? []) { const t = c.text(`— ${it}`, { x, y: y2, w, size: 1.85 * u, name: 'Highlight', color: I.ink, maxLines: 2 }); out.push(t); y2 = t.y + t.h + 0.6 * u; }
      return out;
    })(y) : []),
  ], ct.y + ct.h + 5 * u, H - 8 * u, 3.2 * u, 3.5 * u);
}

/* ---------------- 5. cards ---------------- */
export function w4cCvCards(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bgc = pal.dark ? '#f1f1ef' : mix(pal.bg, '#000000', 0.03);
  c.bg(bgc);
  const pp2 = paper(pal);
  const I: Ink = { ink: pp2.ink, muted: pp2.muted, acc: readable(pal.accent, '#ffffff'), accFill: pal.dark ? pal.bg : pal.accent, rule: '#e6e6e6' };
  const M = 5 * u, g = 2.6 * u;
  const card = (x: number, y: number, w: number, h: number, name = 'Card') => c.rect(x, y, w, h, '#ffffff', name, { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.3 * u, blur: 1.2 * u } });
  const hh = 26 * u;
  const hc = card(M, M, W - 2 * M, hh, 'Header card');
  void hc;
  const R = 8.5 * u;
  c.circle(M + 5 * u + R, M + hh / 2, R, I.accFill, 'Monogram');
  vc(c.text(initials(k.name ?? ''), { x: M + 5 * u, y: 0, w: 2 * R, size: 5.5 * u, role: 'head', name: 'Initials', color: onColor(I.accFill), align: 'center', maxLines: 1 }), M + hh / 2);
  const tx = M + 5 * u + 2 * R + 5 * u, tw = W * 0.55 - tx;
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: tx, y: 0, w: tw, size: 4.6 * u * s, role: 'head', name: 'Name', color: I.ink, maxLines: 2 }),
    c.text(k.role ?? '', { x: tx, y: 0, w: tw, size: 2.1 * u, role: 'label', name: 'Role', color: I.acc, maxLines: 2 }),
  ], { y0: M + 4 * u, y1: M + hh - 4 * u, gap: () => 1 * u, anchor: 'middle' });
  const cg = contactCol(c, k, W * 0.6, 0, W * 0.4 - M - 4 * u, I);
  const b0 = bbox(cg); moveY(cg, M + hh / 2 - (b0.y + b0.h / 2));
  const top = M + hh + g;
  const lw = (W - 2 * M - g) * 0.6, rx = M + lw + g, rw = W - M - rx;
  const p = 3.5 * u;
  const secT = (x: number, w: number, t: string) => (y: number) => [c.text(t, { x, y, w, size: 2.2 * u, role: 'head', name: 'Section title', color: I.ink, maxLines: 1 }), c.rect(x, y + 3.4 * u, 4 * u, 0.35 * u, I.accFill, 'Section mark')];
  // left: profile card + experience card; right: education, skills, languages, awards cards
  const boxCol = (x: number, w: number, parts: ((y: number, gg: number) => Obj[])[]) => {
    for (let gg = 1; ; gg -= 0.1) {
      const mark = c.page.objects.length;
      let y = top;
      const cards: { y: number; objs: Obj[] }[] = [];
      for (const part of parts) {
        const objs = part(y + p, gg);
        if (!objs.length) continue;
        const b = bottom(objs) + p;
        cards.push({ y, objs });
        y = b + g;
      }
      if (y - g <= H - M || gg < 0.5) {
        // stretch the last card to the page bottom, draw card shapes behind
        const ends = cards.map((cd, i) => (i === cards.length - 1 ? H - M : bottom(cd.objs) + p));
        const extra = Math.max(0, (H - M) - (y - g));
        cards.forEach((cd, i) => {
          const shift = cards.length > 1 ? Math.min(extra / cards.length, 3 * u) * i : 0;
          moveY(cd.objs, shift);
          const yTop = cd.y + shift, yEnd = i === cards.length - 1 ? H - M : ends[i]! + shift;
          const r = card(x, yTop, w, yEnd - yTop);
          c.drop(r); c.page.objects.splice(mark, 0, r);
        });
        return;
      }
      c.page.objects.length = mark;
    }
  };
  boxCol(M, lw, [
    (y) => (k.sub ? [...secT(M + p, lw - 2 * p, lab(k, 'profile', 'Profile'))(y), c.text(k.sub, { x: M + p, y: y + 5 * u, w: lw - 2 * p, size: 1.85 * u, name: 'Profile', color: I.ink })] : []),
    (y, gg) => [...secT(M + p, lw - 2 * p, lab(k, 'exp', 'Experience'))(y), ...flow((k.jobs ?? []).map((j) => (yy: number) => job(c, j, M + p, yy, lw - 2 * p, I, gg)), y + 5.5 * u, 2.4 * u * gg).groups.flat()],
  ]);
  boxCol(rx, rw, [
    (y) => (k.edu?.length ? [...secT(rx + p, rw - 2 * p, lab(k, 'edu', 'Education'))(y), ...flow(k.edu.map((e) => (yy: number) => edu(c, e, rx + p, yy, rw - 2 * p, I)), y + 5.5 * u, 1.6 * u).groups.flat()] : []),
    (y) => (k.skills?.length ? [...secT(rx + p, rw - 2 * p, lab(k, 'skills', 'Skills'))(y), ...skillBars(c, k.skills, rx + p, y + 5.5 * u, rw - 2 * p, I, withAlpha(I.ink, 0.1))] : []),
    (y) => (k.langs?.length || k.items?.length ? [...secT(rx + p, rw - 2 * p, k.items?.length ? lab(k, 'awards', 'Highlights') : lab(k, 'langs', 'Languages'))(y), ...(k.items?.length ? bulletsList(c, k.items, rx + p, y + 5.5 * u, rw - 2 * p, I, 'lucide:star') : dotsLevel(c, k.langs!, rx + p, y + 5.5 * u, rw - 2 * p, I, withAlpha(I.ink, 0.15)))] : []),
  ]);
}

/* ---------------- 6. creative ---------------- */
export function w4cCvCreative(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = pal.dark ? pal.bg : pal.accent, onB = onColor(band);
  const pp2 = paper(pal);
  const I: Ink = { ink: pp2.ink, muted: pp2.muted, acc: readable(pal.accent, '#ffffff'), accFill: pal.dark ? pal.accent : pal.accent, rule: '#e4e4e4' };
  c.path(0, 0, W, 40 * u, pp([[0, 0], [W, 0], [W, 22 * u], [0, 40 * u]]), band, 'Diagonal block');
  c.path(W * 0.55, 0, W * 0.45, 26 * u, dotsD(W * 0.45, 26 * u, 2.4 * u, 0.35 * u), withAlpha(onB, 0.2), 'Dot field');
  c.path(0, 0, W, 43 * u, pp([[0, 40.6 * u], [W, 22.6 * u], [W, 24 * u], [0, 42 * u]]), pal.accent2, 'Accent stripe');
  const R = 10 * u;
  c.circle(W - 9 * u - R, 21 * u, R + 0.9 * u, '#ffffff', 'Photo ring');
  c.photo(W - 9 * u - 2 * R, 21 * u - R, 2 * R, 2 * R, 'circle', undefined, {}, k.labels?.photo ?? 'none');
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: 8 * u, y: 0, w: W * 0.58, size: 6.2 * u * s, role: 'head', name: 'Name', color: onB, maxLines: 2 }),
    c.text(k.role ?? '', { x: 8 * u, y: 0, w: W * 0.58, size: 2.3 * u, role: 'label', name: 'Role', color: onB, maxLines: 1 }),
  ], { y0: 7 * u, y1: 25 * u, gap: () => 1.4 * u, anchor: 'middle' });
  const M = 8 * u, top = 46 * u;
  const lw = W * 0.36, rx = M + lw + 6 * u, rw = W - rx - M;
  const sh = (x: number, w: number, t: string) => (y: number) => [c.text(t, { x, y, w, size: 2.3 * u, role: 'head', name: 'Section title', color: I.acc, maxLines: 1 })];
  column(c, () => [
    (y) => [...sh(M, lw, lab(k, 'contact', 'Contact'))(y), ...contactCol(c, k, M, y + 4.4 * u, lw, I)],
    (y) => {
      if (!k.skills?.length) return [];
      const sk = k.skills.slice(0, 6), cols = 2, s = (lw - 3 * u) / cols, rs = s * 0.62;
      const out: Obj[] = [...sh(M, lw, lab(k, 'skills', 'Skills'))(y)];
      sk.forEach((it, i) => {
        const x = M + (i % cols) * (s + 3 * u), yy = y + 5 * u + Math.floor(i / cols) * (rs + 5.5 * u);
        const cx = x + s / 2, cy = yy + rs / 2;
        out.push(c.path(cx - rs / 2, yy, rs, rs, arc(rs, 0.9 * u, 0, 1), withAlpha(I.accFill, 0.15), 'Skill ring track'));
        out.push(...donut(c, cx, cy, rs, 0.9 * u, [pct(it)], [I.accFill], 'Skill ring'));
        out.push(vc(c.text(`${pct(it)}%`, { x: cx - rs / 2, y: 0, w: rs, size: 2 * u, role: 'head', name: 'Skill percent', color: I.ink, align: 'center', maxLines: 1 }), cy));
        out.push(c.text(P(it)[0] ?? '', { x, y: yy + rs + 0.8 * u, w: s, size: 1.65 * u, name: 'Skill name', color: I.ink, align: 'center', maxLines: 2 }));
      });
      return out;
    },
    (y) => (k.langs?.length ? [...sh(M, lw, lab(k, 'langs', 'Languages'))(y), ...dotsLevel(c, k.langs, M, y + 4.4 * u, lw, I, withAlpha(I.ink, 0.15))] : []),
  ], top, H - 7 * u, 4 * u, 4 * u);
  c.rect(rx - 3 * u, top, 0.15 * u, H - top - 7 * u, I.rule, 'Column rule');
  column(c, (g) => [
    (y) => (k.sub ? [...sh(rx, rw, lab(k, 'profile', 'Hello!'))(y), c.text(k.sub, { x: rx, y: y + 4.4 * u, w: rw, size: 1.9 * u, name: 'Profile', color: I.ink })] : []),
    (y) => [...sh(rx, rw, lab(k, 'exp', 'Experience'))(y), ...flow((k.jobs ?? []).map((j) => (yy: number) => job(c, j, rx, yy, rw, I, g)), y + 4.6 * u, 2.5 * u * g).groups.flat()],
    (y) => (k.edu?.length ? [...sh(rx, rw, lab(k, 'edu', 'Education'))(y), ...flow(k.edu.map((e) => (yy: number) => edu(c, e, rx, yy, rw, I)), y + 4.6 * u, 1.6 * u).groups.flat()] : []),
    (y) => (k.items?.length ? [...sh(rx, rw, lab(k, 'awards', 'Highlights'))(y), ...bulletsList(c, k.items, rx, y + 4.6 * u, rw, I, 'lucide:sparkles')] : []),
  ], top, H - 7 * u, 3.6 * u, 3 * u);
  void lin;
}
