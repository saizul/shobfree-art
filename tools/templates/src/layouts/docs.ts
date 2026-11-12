/** Business cards (front + back), logos, resumes, presentations. */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix, luminance } from '../color.ts';
import * as A from '../art.ts';
import { iconList } from './common.ts';

const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

function contactRows(k: Copy) {
  return [k.phone && { icon: 'lucide:phone', text: k.phone }, k.email && { icon: 'lucide:mail', text: k.email }, k.web && { icon: 'lucide:globe', text: k.web }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
}

/* ---------------- business cards (u = 1 % of the height) ---------------- */

/** Front: name + role left, contact list right of a divider. Back: monogram on accent. */
export function cardSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.rect(0, H - 3 * u, W, 3 * u, pal.accent, 'Bottom bar');
  c.fitStack(
    (s) => [
      c.text(k.name ?? k.head, { x: M, y: 0, w: W * 0.42, size: 10 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 2 }),
      k.role ? c.text(k.role, { x: M, y: 0, w: W * 0.42, size: 5 * u, role: 'label', name: 'Role', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M, gap: () => 3 * u, anchor: 'middle' },
  );
  c.rect(W * 0.5, M + 4 * u, 0.4 * u, H - 2 * M - 8 * u, withAlpha(pal.ink, 0.2), 'Divider');
  c.fitStack((s) => [iconList(c, contactRows(k), { x: W * 0.55, y: 0, w: W * 0.42, size: 4.6 * u * s, color: pal.ink, iconColor: pal.accent, gap: 2.5 * u }).objs], { y0: M, y1: H - M, gap: () => 0, anchor: 'middle' });
  // back
  c.newPage('Back', lin(135, pal.accent, mix(pal.accent, '#000000', 0.3)));
  c.path(W - H * 0.7, -H * 0.2, H, H, A.ring(H, H, 2 * u), withAlpha(pal.onAccent, 0.15), 'Ring');
  const R = 17 * u;
  c.circle(W / 2, H * 0.42, R, { t: 'none' }, 'Monogram ring', { stroke: { c: pal.onAccent, w: 0.8 * u } });
  const mono = c.text(initials(k.brand ?? k.name ?? 'AB'), { x: W / 2 - R, y: 0, w: 2 * R, size: 13 * u, role: 'head', name: 'Monogram', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  mono.y = H * 0.42 - mono.h / 2;
  if (k.brand) c.text(k.brand, { x: M, y: H * 0.42 + R + 5 * u, w: W - 2 * M, size: 5.5 * u, role: 'label', name: 'Brand', color: pal.onAccent, align: 'center', maxLines: 1 });
}

/** Front: centred logo mark + brand on dark. Back: details on light with accent stripe. */
export function cardCenter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(0, 0, W, H, A.dotGrid(W, H, 30, 18, 0.25 * u), withAlpha(pal.ink, 0.08), 'Dot pattern');
  const s0 = 20 * u;
  c.rect(W / 2 - s0 / 2, H * 0.2, s0, s0, pal.accent, 'Logo tile', { radius: 5 * u });
  c.icon(k.icon ?? 'lucide:sparkles', W / 2 - s0 * 0.3, H * 0.2 + s0 * 0.2, s0 * 0.6, pal.onAccent, 'Logo icon');
  c.fitStack(
    (s) => [
      c.text(k.brand ?? k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 10 * u * s, role: 'head', name: 'Brand', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 8 * u, y: 0, w: W - 16 * u, size: 4.6 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: H * 0.2 + s0 + 6 * u, y1: H - 8 * u, gap: () => 2.5 * u, anchor: 'top' },
  );
  c.newPage('Back', { t: 'solid', c: pal.surface });
  c.rect(0, 0, 4 * u, H, pal.accent, 'Accent stripe');
  const M = 12 * u;
  c.fitStack(
    (s) => [
      c.text(k.name ?? '', { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 1 }),
      k.role ? c.text(k.role, { x: M, y: 0, w: W - 2 * M, size: 4.6 * u, name: 'Role', color: pal.accent, maxLines: 1 }) : null,
      iconList(c, contactRows(k), { x: M, y: 0, w: W - 2 * M, size: 4.4 * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.8 * u }).objs,
    ],
    { y0: 9 * u, y1: H - 9 * u, gap: (s) => [1.5 * u, 6 * u * s], anchor: 'middle' },
  );
}

/** Front: diagonal colour field with name; back: QR + web. */
export function cardDiagonal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.path(W * 0.55, 0, W * 0.45, H, `M${W * 0.18} 0L${W * 0.45} 0L${W * 0.45} ${H}L0 ${H}Z`, pal.accent, 'Diagonal field');
  c.path(W * 0.7, 0, W * 0.3, H, `M${W * 0.12} 0L${W * 0.3} 0L${W * 0.3} ${H}L0 ${H}Z`, mix(pal.accent, '#000000', 0.2), 'Diagonal field dark');
  c.icon(k.icon ?? 'lucide:leaf', W * 0.83, H * 0.12, 13 * u, pal.onAccent, 'Brand icon');
  const M = 9 * u;
  c.fitStack(
    (s) => [
      k.brand ? c.text(k.brand, { x: M, y: 0, w: W * 0.5, size: 4.4 * u, role: 'label', name: 'Brand', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.name ?? k.head, { x: M, y: 0, w: W * 0.5, size: 9 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 2 }),
      k.role ? c.text(k.role, { x: M, y: 0, w: W * 0.5, size: 4.4 * u, name: 'Role', color: pal.muted, maxLines: 1 }) : null,
      iconList(c, contactRows(k).slice(0, 3), { x: M, y: 0, w: W * 0.5, size: 3.9 * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.2 * u }).objs,
    ],
    { y0: M, y1: H - M, gap: (s) => [2 * u, 1.5 * u, 5 * u * s], anchor: 'middle' },
  );
  c.newPage('Back', { t: 'solid', c: pal.accent });
  const qs = 40 * u;
  c.rect(W / 2 - qs / 2 - 3 * u, H * 0.14 - 3 * u, qs + 6 * u, qs + 6 * u, '#ffffff', 'QR background', { radius: 3 * u });
  c.add({ id: c.nid(), type: 'qr', name: 'QR code', x: W / 2 - qs / 2, y: H * 0.14, w: qs, h: qs, rot: 0, opacity: 1, text: `https://${k.web ?? 'example.com'}`, fg: '#111111', bg: '#ffffff', ecc: 'M' });
  c.text(k.web ?? '', { x: 8 * u, y: H * 0.14 + qs + 8 * u, w: W - 16 * u, size: 5 * u, role: 'label', name: 'Website', color: pal.onAccent, align: 'center', maxLines: 1 });
}

/* ---------------- logos (500 x 500) ---------------- */

/** Monogram inside a notched ring + wordmark. */
export function logoMonogram(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = 24 * u;
  c.path(W / 2 - R, 10 * u, 2 * R, 2 * R, A.notchedRing(2 * R, 2 * R, 2.2 * u, 4), pal.accent, 'Ring');
  const m = c.text(initials(k.head ?? ""), { x: W / 2 - R, y: 0, w: 2 * R, size: 20 * u, role: 'head', name: 'Monogram', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 });
  m.y = 10 * u + R - m.h / 2;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 6 * u, y: 0, w: W - 12 * u, size: 9 * u * s, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 6 * u, y: 0, w: W - 12 * u, size: 4.2 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: 10 * u + 2 * R + 5 * u, y1: H - 6 * u, gap: () => 2 * u, anchor: 'middle' },
  );
}

/** Icon in a rounded tile, wordmark beside / below. */
export function logoTile(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s0 = 34 * u;
  c.rect(W / 2 - s0 / 2, 14 * u, s0, s0, lin(135, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Icon tile', { radius: 9 * u, shadow: shadow(withAlpha(pal.accent, 0.35), 0, 2 * u, 5 * u) });
  c.icon(k.icon ?? 'lucide:leaf', W / 2 - s0 * 0.3, 14 * u + s0 * 0.2, s0 * 0.6, pal.onAccent, 'Icon');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 6 * u, y: 0, w: W - 12 * u, size: 10 * u * s, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 6 * u, y: 0, w: W - 12 * u, size: 4.2 * u, name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: 14 * u + s0 + 6 * u, y1: H - 6 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
}

/** Round emblem with curved text on top and a ribbon. */
export function logoEmblem(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = 42 * u;
  c.circle(W / 2, H / 2, R, pal.accent, 'Emblem');
  c.circle(W / 2, H / 2, R - 3 * u, { t: 'none' }, 'Emblem ring', { stroke: { c: pal.onAccent, w: 0.6 * u } });
  c.icon(k.icon ?? 'lucide:coffee', W / 2 - 11 * u, H / 2 - 22 * u, 22 * u, pal.onAccent, 'Emblem icon');
  const t = c.text(k.head, { x: W / 2 - R + 8 * u, y: H / 2 - R + 6 * u, w: 2 * R - 16 * u, size: 7.5 * u, role: 'label', name: 'Curved name', color: pal.onAccent, align: 'center', maxLines: 1, extra: { curve: 45 } });
  c.overlapOk.add(t.id);
  const rw = 2 * R + 8 * u, rh = 13 * u;
  c.path(W / 2 - rw / 2, H / 2 + 4 * u, rw, rh, A.ribbon(rw, rh, 0.07), pal.accent2, 'Ribbon', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 1.5 * u) });
  const rt = c.text(k.sub ?? 'EST. 2026', { x: W / 2 - rw / 2 + 8 * u, y: 0, w: rw - 16 * u, size: 5 * u, role: 'label', name: 'Ribbon text', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 });
  rt.y = H / 2 + 4 * u + rh / 2 - rt.h / 2;
  if (k.note) c.text(k.note, { x: W / 2 - R + 10 * u, y: H / 2 + rh + 8 * u, w: 2 * R - 20 * u, size: 4 * u, role: 'label', name: 'Since', color: pal.onAccent, align: 'center', maxLines: 1 });
}

/** Wordmark with a swoosh underline and a dot accent. */
export function logoWordmark(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const t = c.text(k.head, { x: 6 * u, y: 0, w: W - 12 * u, size: 17 * u, role: 'head', name: 'Brand name', color: pal.ink, align: 'center', maxLines: 2 });
  t.y = H / 2 - t.h / 2 - 6 * u;
  const sw = W * 0.6, sh = 6 * u;
  c.path(W / 2 - sw / 2, t.y + t.h + 2 * u, sw, sh, `M0 ${sh * 0.8}Q${sw / 2} ${-sh * 0.4} ${sw} ${sh * 0.5}Q${sw / 2} ${sh * 0.3} 0 ${sh}Z`, pal.accent, 'Swoosh');
  c.circle(W / 2 + sw / 2 + 2 * u, t.y + t.h + 2 * u, 1.8 * u, pal.accent2, 'Dot');
  if (k.sub) c.text(k.sub, { x: 6 * u, y: t.y + t.h + sh + 6 * u, w: W - 12 * u, size: 4.4 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 });
}

/* ---------------- resumes (A4, u = 1 % of width) ---------------- */

/** Section heading: small accent bar + spaced label + hairline. Returns the y below it. */
function section(c: Ctx, title: string, x: number, y: number, w: number, color: string, rule: string, bar?: string) {
  const { u } = c;
  const bx = bar ? 2.6 * u : 0;
  const t = c.text(title, { x: x + bx, y, w: w - bx, size: 2.45 * u, role: 'label', name: `Section: ${title}`, color, maxLines: 1 });
  if (bar) c.rect(x, t.y + t.h / 2 - 0.35 * u, 1.6 * u, 0.7 * u, bar, 'Section mark', { radius: 0.35 * u });
  c.line(x, t.y + t.h + 0.7 * u, w, rule, 0.08 * u, 'Section rule');
  return t.y + t.h + 2 * u;
}

/** Jobs with a timeline (dot + vertical line on the left). Returns the bottom y. */
function jobs(c: Ctx, list: Copy['jobs'], x: number, y: number, w: number, ink: string, muted: string, accent: string, timeline = true) {
  const { u } = c;
  const tx = timeline ? x + 3.2 * u : x, tw = w - (tx - x);
  const top = y;
  const dots: number[] = [];
  for (const j of list ?? []) {
    dots.push(y);
    const r = c.text(j.role, { x: tx, y, w: tw * 0.68, size: 2.5 * u, role: 'head', weight: 700, name: 'Role', color: ink, maxLines: 2 });
    c.text(j.when, { x: tx + tw * 0.68, y: y + 0.2 * u, w: tw * 0.32, size: 2 * u, name: 'Dates', color: muted, align: 'right', maxLines: 1 });
    const o = c.text(j.org, { x: tx, y: r.y + r.h + 0.2 * u, w: tw, size: 2.1 * u, role: 'body', weight: 600, name: 'Organisation', color: accent, maxLines: 1 });
    y = o.y + o.h + 0.6 * u;
    if (j.text) {
      const t = c.text(j.text, { x: tx, y, w: tw, size: 2.05 * u, name: 'Description', color: muted, lineH: 1.5 });
      y = t.y + t.h;
    }
    y += 2.6 * u;
  }
  if (timeline && dots.length) {
    c.rect(x + 0.95 * u, top + 1.4 * u, 0.12 * u, Math.max(0, dots[dots.length - 1]! - top), withAlpha(accent, 0.35), 'Timeline line');
    for (const d of dots) c.circle(x + 1 * u, d + 1.4 * u, 0.7 * u, accent, 'Timeline dot', { stroke: { c: '#ffffff', w: 0.25 * u } });
  }
  return y;
}

/** Bullet list section (achievements / projects). Returns the bottom y. */
function bullets(c: Ctx, items: string[] | undefined, x: number, y: number, w: number, ink: string, accent: string) {
  const { u } = c;
  for (const it of items ?? []) {
    c.path(x, y + 0.75 * u, 1.3 * u, 1.3 * u, A.sparkle(1.3 * u, 1.3 * u, 0.3), accent, 'Bullet');
    const t = c.text(it, { x: x + 2.6 * u, y, w: w - 2.6 * u, size: 2.2 * u, name: 'Achievement', color: ink, lineH: 1.5 });
    y = t.y + t.h + 1.1 * u;
  }
  return y;
}

/** Skill rows with level bars (levels are sample values the user edits by resizing the bar). */
function skillBars(c: Ctx, skills: string[] | undefined, x: number, y: number, w: number, ink: string, track: string, fill: string) {
  const { u } = c;
  const lv = [0.94, 0.86, 0.8, 0.74, 0.68, 0.62, 0.58];
  (skills ?? []).forEach((s, i) => {
    const t = c.text(s, { x, y, w, size: 2.05 * u, name: 'Skill', color: ink, maxLines: 2 });
    const by = t.y + t.h + 0.7 * u;
    c.rect(x, by, w, 0.7 * u, track, 'Skill track', { radius: 0.35 * u });
    c.rect(x, by, w * (lv[i] ?? 0.6), 0.7 * u, fill, 'Skill level', { radius: 0.35 * u });
    y = by + 2.4 * u;
  });
  return y;
}

/**
 * Spread a column vertically so it ends at `target`: objects from marks[i] onwards move down by i * step.
 * `marks` are object indices (c.objs.length) captured at the start of each section; `end` is the length after the column.
 */
function spread(c: Ctx, marks: number[], end: number, bottom: number, target: number, maxStep: number) {
  if (marks.length < 2 || bottom >= target) return;
  const step = Math.min((target - bottom) / (marks.length - 1), maxStep);
  for (let i = 1; i < marks.length; i++) for (let j = marks[i]!; j < (marks[i + 1] ?? end); j++) {
    const o = c.objs[j]!;
    o.y = Math.round((o.y + step * i) * 100) / 100;
  }
}

/** Sidebar resume: coloured left column (photo frame, contact, skill bars, languages); main column with timeline. */
export function resumeSidebar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const sw = W * 0.35;
  const onA = pal.onAccent;
  const shade = luminance(onA) > 0.5 ? '#000000' : '#ffffff';
  c.rect(0, 0, sw, H, lin(170, pal.accent, mix(pal.accent, shade, 0.16)), 'Sidebar');
  c.path(-sw * 0.35, -sw * 0.3, sw * 1.1, sw * 1.1, A.ring(sw * 1.1, sw * 1.1, 1.6 * u), withAlpha(onA, 0.08), 'Sidebar ring');
  c.path(sw * 0.55, H - sw * 0.55, sw * 0.7, sw * 0.7, A.dotGrid(sw * 0.7, sw * 0.7, 8, 8, 0.28 * u), withAlpha(onA, 0.16), 'Sidebar dots');
  const pr = 10.5 * u;
  c.circle(sw / 2, 7 * u + pr, pr + 1 * u, withAlpha(onA, 0.9), 'Photo ring');
  c.photo(sw / 2 - pr, 7 * u, 2 * pr, 2 * pr, 'circle', lin(160, mix(pal.accent, '#ffffff', 0.45), mix(pal.accent, '#ffffff', 0.7)), {}, 'none');
  const sx = 5 * u, sww = sw - 10 * u;
  const sm: number[] = [];
  let y = 7 * u + 2 * pr + 6 * u;
  sm.push(c.objs.length);
  y = section(c, L.contact ?? 'CONTACT', sx, y, sww, onA, withAlpha(onA, 0.4));
  y = iconList(c, contactRows(k), { x: sx, y, w: sww, size: 2 * u, color: onA, iconColor: onA, gap: 1.3 * u }).bottom + 2.5 * u;
  sm.push(c.objs.length);
  y = section(c, L.skills ?? 'SKILLS', sx, y, sww, onA, withAlpha(onA, 0.4));
  y = skillBars(c, k.skills, sx, y, sww, onA, withAlpha(onA, 0.25), onA) + 1.5 * u;
  if (k.langs?.length) {
    sm.push(c.objs.length);
    y = section(c, L.langs ?? 'LANGUAGES', sx, y, sww, onA, withAlpha(onA, 0.4));
    k.langs.forEach((s, i) => {
      const t = c.text(s, { x: sx, y, w: sww - 9 * u, size: 2.05 * u, name: 'Language', color: onA, maxLines: 1 });
      for (let d = 0; d < 5; d++) c.circle(sx + sww - 1 * u - d * 2 * u, t.y + t.h / 2, 0.65 * u, d < (i === 0 ? 0 : 1) ? withAlpha(onA, 0.3) : onA, 'Level dot');
      y = t.y + t.h + 1.2 * u;
    });
  }
  spread(c, sm, c.objs.length, y, H - 7 * u, 8 * u);

  const mx = sw + 6 * u, mw = W - mx - 6 * u;
  const n = c.text(k.name ?? k.head, { x: mx, y: 8 * u, w: mw, size: 7.4 * u, role: 'head', name: 'Name', color: pal.ink, maxLines: 2, lineH: 1.08 });
  const r = c.text(k.role ?? '', { x: mx, y: n.y + n.h + 1 * u, w: mw, size: 2.8 * u, role: 'label', name: 'Title', color: pal.accent, maxLines: 1 });
  c.rect(mx, r.y + r.h + 2 * u, 9 * u, 0.6 * u, pal.accent, 'Name bar', { radius: 0.3 * u });
  let my = r.y + r.h + 5.5 * u;
  const mm: number[] = [];
  if (k.sub) { mm.push(c.objs.length); const t = c.text(k.sub, { x: mx, y: my, w: mw, size: 2.15 * u, name: 'Profile', color: pal.muted, lineH: 1.6 }); my = t.y + t.h + 3.5 * u; }
  mm.push(c.objs.length);
  my = section(c, L.exp ?? 'EXPERIENCE', mx, my, mw, pal.ink, withAlpha(pal.ink, 0.2), pal.accent);
  my = jobs(c, k.jobs, mx, my, mw, pal.ink, pal.muted, pal.accent) + 1 * u;
  mm.push(c.objs.length);
  my = section(c, L.edu ?? 'EDUCATION', mx, my, mw, pal.ink, withAlpha(pal.ink, 0.2), pal.accent);
  my = jobs(c, k.edu, mx, my, mw, pal.ink, pal.muted, pal.accent) + 1 * u;
  if (k.items?.length) {
    mm.push(c.objs.length);
    my = section(c, L.awards ?? 'ACHIEVEMENTS', mx, my, mw, pal.ink, withAlpha(pal.ink, 0.2), pal.accent);
    my = bullets(c, k.items, mx, my, mw, pal.muted, pal.accent);
  }
  spread(c, mm, c.objs.length, my, H - 7 * u, 9 * u);
}

/** Header-band resume: dark header with monogram, timeline column left, tinted panel column right. */
export function resumeBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const M = 6.5 * u;
  const hb = 22 * u;
  const head = pal.dark ? pal.bg : mix(pal.ink, pal.accent, 0.12);
  const onHead = pal.dark ? pal.ink : '#ffffff';
  c.rect(0, 0, W, hb, lin(120, head, mix(head, pal.accent, 0.35)), 'Header band');
  c.path(W * 0.62, -hb * 0.4, hb * 1.8, hb * 1.8, A.ring(hb * 1.8, hb * 1.8, 1.2 * u), withAlpha(onHead, 0.07), 'Header ring');
  c.path(W - 26 * u, hb - 9 * u, 22 * u, 7 * u, A.dotGrid(22 * u, 7 * u, 12, 4, 0.25 * u), withAlpha(onHead, 0.25), 'Header dots');
  c.rect(0, hb, W, 0.9 * u, pal.accent, 'Header accent');
  const R = 7 * u;
  c.circle(M + R, hb / 2, R, pal.accent, 'Monogram disc');
  const mono = c.text(initials(k.name ?? 'AB'), { x: M, y: 0, w: 2 * R, size: 5 * u, role: 'head', name: 'Monogram', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 });
  mono.y = hb / 2 - mono.h / 2;
  const nx = M + 2 * R + 4 * u;
  c.fitStack(
    (s) => [
      c.text(k.name ?? k.head, { x: nx, y: 0, w: W * 0.5, size: 6.6 * u * s, role: 'head', name: 'Name', color: onHead, maxLines: 1, lineH: 1.1 }),
      c.text(k.role ?? '', { x: nx, y: 0, w: W * 0.5, size: 2.7 * u, role: 'label', name: 'Title', color: withAlpha(onHead, 0.85), maxLines: 1 }),
    ],
    { y0: 4 * u, y1: hb - 4 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  c.fitStack(() => [iconList(c, contactRows(k).slice(0, 4), { x: W * 0.69, y: 0, w: W * 0.28, size: 1.95 * u, color: onHead, iconColor: onHead, gap: 0.9 * u }).objs], { y0: 3 * u, y1: hb - 3 * u, gap: () => 0, anchor: 'middle' });
  // right panel
  const cw = W * 0.58, px = M + cw + 3 * u, cx2 = px + 3.5 * u, cw2 = W - cx2 - 4 * u;
  c.rect(px, hb + 0.9 * u, W - px, H - hb - 0.9 * u, pal.dark ? mix(pal.bg, '#ffffff', 0.92) : pal.surface === '#ffffff' ? mix(pal.bg2, pal.accent, 0.06) : pal.surface, 'Side panel');
  const ink = pal.dark ? '#18181b' : pal.ink, muted = pal.dark ? '#52525b' : pal.muted, acc = pal.dark ? mix(pal.accent, '#000000', 0.5) : pal.accent;
  if (pal.dark) c.bg('#ffffff');
  let y = hb + 6 * u;
  const lm: number[] = [];
  if (k.sub) { lm.push(c.objs.length); const t = c.text(k.sub, { x: M, y, w: cw, size: 2.15 * u, name: 'Profile', color: muted, lineH: 1.6 }); y = t.y + t.h + 3.5 * u; }
  lm.push(c.objs.length);
  let ly = section(c, L.exp ?? 'EXPERIENCE', M, y, cw, ink, withAlpha(ink, 0.2), acc);
  ly = jobs(c, k.jobs, M, ly, cw, ink, muted, acc) + 1 * u;
  if (k.items?.length) { lm.push(c.objs.length); ly = section(c, L.awards ?? 'ACHIEVEMENTS', M, ly, cw, ink, withAlpha(ink, 0.2), acc); ly = bullets(c, k.items, M, ly, cw, muted, acc); }
  spread(c, lm, c.objs.length, ly, H - 7 * u, 10 * u);
  const rm: number[] = [c.objs.length];
  let ry = section(c, L.edu ?? 'EDUCATION', cx2, hb + 6 * u, cw2, ink, withAlpha(ink, 0.2));
  ry = jobs(c, k.edu, cx2, ry, cw2, ink, muted, acc, false) + 1 * u;
  rm.push(c.objs.length);
  ry = section(c, L.skills ?? 'SKILLS', cx2, ry, cw2, ink, withAlpha(ink, 0.2));
  let x = cx2;
  for (const s of k.skills ?? []) {
    const t = c.text(s, { x: 0, y: 0, w: cw2 - 2.4 * u, size: 1.95 * u, name: 'Skill', color: pal.onAccent, maxLines: 1 });
    c.hug(t);
    if (x + t.w + 2.4 * u > cx2 + cw2 + 0.5) { x = cx2; ry += t.h + 2.2 * u; }
    c.rect(x, ry, t.w + 2.4 * u, t.h + 1 * u, pal.accent, 'Skill chip', { radius: (t.h + 1 * u) / 2 });
    t.x = x + 1.2 * u; t.y = ry + 0.5 * u;
    c.front(t);
    x += t.w + 3.4 * u;
  }
  ry += 6 * u;
  if (k.langs?.length) {
    rm.push(c.objs.length);
    ry = section(c, L.langs ?? 'LANGUAGES', cx2, ry, cw2, ink, withAlpha(ink, 0.2));
    for (const s of k.langs) { const t = c.text(s, { x: cx2, y: ry, w: cw2, size: 2.05 * u, name: 'Language', color: muted, maxLines: 1 }); ry = t.y + t.h + 1 * u; }
  }
  spread(c, rm, c.objs.length, ry, H - 12 * u, 10 * u);
}

/** Minimal resume: accent top rule, centred name with monogram, label column + timeline, page filled to the bottom. */
export function resumeMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const M = 8 * u;
  c.rect(0, 0, W, 1.4 * u, pal.accent, 'Top rule');
  c.rect(0, H - 1.4 * u, W, 1.4 * u, pal.accent, 'Bottom rule');
  const R = 5 * u;
  c.circle(W / 2, 7 * u + R, R, { t: 'none' }, 'Monogram ring', { stroke: { c: pal.accent, w: 0.3 * u } });
  const mono = c.text(initials(k.name ?? 'AB'), { x: W / 2 - R, y: 0, w: 2 * R, size: 3.6 * u, role: 'head', name: 'Monogram', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  mono.y = 7 * u + R - mono.h / 2;
  const n = c.text(k.name ?? k.head, { x: M, y: 7 * u + 2 * R + 2.5 * u, w: W - 2 * M, size: 7.4 * u, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 1, lineH: 1.1 });
  const r = c.text(k.role ?? '', { x: M, y: n.y + n.h + 0.8 * u, w: W - 2 * M, size: 2.7 * u, role: 'label', name: 'Title', color: pal.accent, align: 'center', maxLines: 1 });
  const contact = contactRows(k).map((x) => x.text).join('   ·   ');
  const ct = c.text(contact, { x: M, y: r.y + r.h + 1.8 * u, w: W - 2 * M, size: 2 * u, name: 'Contact', color: pal.muted, align: 'center', maxLines: 2 });
  let y = ct.y + ct.h + 3 * u;
  c.line(M, y, W - 2 * M, withAlpha(pal.ink, 0.35), 0.08 * u, 'Rule');
  y += 4 * u;
  const marks: number[] = [];
  if (k.sub) { marks.push(c.objs.length); const t = c.text(k.sub, { x: M + 4 * u, y, w: W - 2 * M - 8 * u, size: 2.2 * u, role: 'body', italic: false, name: 'Profile', color: pal.muted, align: 'center', lineH: 1.65 }); y = t.y + t.h + 5 * u; }
  const lx = M, lw = W * 0.2, tx = M + lw + 3 * u, tw = W - tx - M;
  const block = (title: string, list: Copy['jobs']) => {
    marks.push(c.objs.length);
    c.text(title, { x: lx, y, w: lw, size: 2.4 * u, role: 'label', name: `Section: ${title}`, color: pal.ink, maxLines: 2 });
    y = jobs(c, list, tx, y, tw, pal.ink, pal.muted, pal.accent) + 2 * u;
  };
  block(L.exp ?? 'Experience', k.jobs);
  block(L.edu ?? 'Education', k.edu);
  if (k.items?.length) {
    marks.push(c.objs.length);
    c.text(L.awards ?? 'Achievements', { x: lx, y, w: lw, size: 2.4 * u, role: 'label', name: 'Section: achievements', color: pal.ink, maxLines: 2 });
    y = bullets(c, k.items, tx, y, tw, pal.muted, pal.accent) + 3 * u;
  }
  marks.push(c.objs.length);
  c.text(L.skills ?? 'Skills', { x: lx, y, w: lw, size: 2.4 * u, role: 'label', name: 'Section: skills', color: pal.ink, maxLines: 1 });
  let x = tx;
  for (const s of k.skills ?? []) {
    const t = c.text(s, { x: 0, y: 0, w: tw, size: 2 * u, name: 'Skill', color: pal.ink, maxLines: 1 });
    c.hug(t);
    if (x + t.w + 2.4 * u > tx + tw + 0.5) { x = tx; y += t.h + 2.2 * u; }
    c.rect(x, y, t.w + 2.4 * u, t.h + 1 * u, { t: 'none' }, 'Skill chip', { radius: (t.h + 1 * u) / 2, stroke: { c: withAlpha(pal.accent, 0.6), w: 0.15 * u } });
    t.x = x + 1.2 * u; t.y = y + 0.5 * u;
    c.front(t);
    x += t.w + 3.2 * u;
  }
  y += 5 * u;
  spread(c, marks, c.objs.length, y, H - 7 * u, 10 * u);
}

/* ---------------- presentations (1920 x 1080, u = 1 % of height) ---------------- */

function deck(c: Ctx, k: Copy, style: 'clean' | 'bold') {
  const { W, H, u, pal, r } = c;
  const M = 9 * u;
  const slides = k.slides ?? [];
  slides.forEach((sl, i) => {
    if (i > 0) c.newPage(sl.head.slice(0, 30));
    else c.page.name = sl.head.slice(0, 30);
    const hero = style === 'bold' && (sl.kind === 'title' || sl.kind === 'end' || sl.kind === 'quote');
    // bold decks: hero slides use the dark palette background, content slides a light surface
    const dark = hero && pal.dark;
    c.bg(hero ? lin(135, pal.bg, pal.bg2) : pal.dark ? lin(180, '#ffffff', '#f4f4f5') : lin(180, pal.bg, pal.bg2));
    const light = !hero && pal.dark;
    const ink = light ? '#18181b' : pal.ink, muted = light ? '#52525b' : pal.muted, acc = dark ? pal.accent : light ? mix(pal.accent, '#000000', 0.35) : pal.accent;
    if (sl.kind === 'title' || sl.kind === 'end') {
      if (style === 'clean') {
        c.path(W * 0.58, -H * 0.15, W * 0.55, H * 1.3, A.blob(W * 0.55, H * 1.3, r, 7, 0.14), pal.accent, 'Blob');
        c.path(W * 0.5, H * 0.62, 18 * u, 18 * u, A.dotGrid(18 * u, 18 * u, 6, 6, 0.6 * u), pal.ink, 'Dot grid', { opacity: 0.4 });
      } else {
        c.path(W * 0.62, H * 0.1, H * 0.8, H * 0.8, A.ring(H * 0.8, H * 0.8, 2 * u), withAlpha(pal.onAccent, 0.2), 'Ring');
        c.circle(W * 0.62 + H * 0.4, H * 0.5, H * 0.2, pal.accent2, 'Disc');
      }
      c.fitStack(
        (s) => [
          k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.5, size: 3 * u, role: 'label', name: 'Kicker', color: acc, maxLines: 1 }) : null,
          c.text(sl.head, { x: M, y: 0, w: W * 0.5, size: 11 * u * s, role: 'head', name: 'Title', color: ink }),
          sl.sub ? c.text(sl.sub, { x: M, y: 0, w: W * 0.45, size: 3.6 * u * s, name: 'Subtitle', color: muted }) : null,
        ],
        { y0: M, y1: H - M, gap: (s) => [3 * u, 4 * u * s], anchor: 'middle' },
      );
    } else {
      const t = c.text(sl.head, { x: M, y: M, w: W * 0.7, size: 6 * u, role: 'head', name: 'Slide title', color: ink, maxLines: 2 });
      c.rect(M, t.y + t.h + 2 * u, 10 * u, 0.8 * u, acc, 'Title bar');
      const y0 = t.y + t.h + 7 * u;
      if (sl.kind === 'agenda' || sl.kind === 'bullets') {
        const items = sl.items ?? [];
        if (sl.kind === 'agenda') {
          const cols = Math.min(items.length, 4);
          const cw = (W - 2 * M - (cols - 1) * 3 * u) / cols;
          items.slice(0, 4).forEach((it, j) => {
            const x = M + j * (cw + 3 * u);
            c.rect(x, y0, cw, H - y0 - M, light ? '#f4f4f5' : pal.surface, 'Agenda card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.08), 0, 0.6 * u, 2 * u) });
            c.text(String(j + 1).padStart(2, '0'), { x: x + 3 * u, y: y0 + 3 * u, w: cw - 6 * u, size: 7 * u, role: 'num', name: 'Number', color: acc, maxLines: 1 });
            c.text(it, { x: x + 3 * u, y: y0 + 14 * u, w: cw - 6 * u, size: 3.2 * u, role: 'head', weight: 600, name: 'Agenda item', color: ink, maxLines: 4 });
          });
        } else {
          c.photo(W * 0.58, y0 - 4 * u, W * 0.42 - M, H - y0 - M + 4 * u, 'rounded');
          iconList(c, items.slice(0, 5).map((tx) => ({ icon: 'lucide:circle-check', text: tx })), { x: M, y: y0, w: W * 0.46, size: 3.2 * u, color: ink, iconColor: acc, gap: 2.4 * u });
        }
      } else if (sl.kind === 'stats') {
        const st = sl.stats ?? [];
        const cw = (W - 2 * M) / Math.max(st.length, 1);
        st.forEach((s0, j) => {
          const x = M + j * cw;
          if (j) c.rect(x - 0.1 * u, y0 + 2 * u, 0.2 * u, 22 * u, withAlpha(ink, 0.2), 'Divider');
          c.text(s0.v, { x: x + 3 * u, y: y0, w: cw - 6 * u, size: 13 * u, role: 'num', name: 'Stat value', color: acc, maxLines: 1 });
          c.text(s0.l, { x: x + 3 * u, y: y0 + 18 * u, w: cw - 6 * u, size: 3 * u, name: 'Stat label', color: muted, maxLines: 3 });
        });
        if (sl.sub) c.text(sl.sub, { x: M, y: H - M - 6 * u, w: W - 2 * M, size: 2.6 * u, name: 'Note', color: muted, maxLines: 2 });
      } else if (sl.kind === 'quote') {
        c.path(M, y0, 12 * u, 9 * u, A.quoteMarks(12 * u, 9 * u), acc, 'Quote marks');
        c.text(sl.sub ?? '', { x: M, y: y0 + 14 * u, w: W * 0.75, size: 5 * u, role: 'head', name: 'Quote', color: ink, maxLines: 4 });
      }
    }
    if (i > 0) c.text(`${i + 1}`, { x: M, y: H - M + 2 * u, w: 6 * u, size: 2.4 * u, name: 'Slide number', color: hero ? pal.muted : muted, maxLines: 1 });
  });
}

export function deckClean(c: Ctx, k: Copy) { deck(c, k, 'clean'); }
export function deckBold(c: Ctx, k: Copy) { deck(c, k, 'bold'); }

void rad;
