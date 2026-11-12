/** WP10-C document layouts: business cards, resumes, certificates, presentations, tickets. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { iconList, perforation } from './common.ts';
import * as B from './print2-art.ts';
import { contactRows, initials, parts, qr, since, spread, vcenter } from './print2-kit.ts';

/* ================= business cards (u = 1 % of the height) ================= */

/** Front: accent half with name/role, diagonal cut, contact column. Back: hatch texture, brand + tagline. */
export function p2CardCut(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W * 0.56, H, `M0 0L${W * 0.56} 0L${W * 0.44} ${H}L0 ${H}Z`, pal.accent, 'Colour field');
  c.path(W * 0.44, 0, W * 0.16, H, `M${W * 0.12} 0L${W * 0.16} 0L${W * 0.04} ${H}L0 ${H}Z`, pal.accent2, 'Cut line');
  const M = 8 * u;
  c.fitStack(
    (s) => [
      c.text(k.name ?? k.head, { x: M, y: 0, w: W * 0.38, size: 9 * u * s, role: 'head', name: 'Name', color: pal.onAccent, maxLines: 2 }),
      k.role ? c.text(k.role, { x: M, y: 0, w: W * 0.36, size: 4.8 * u, role: 'label', name: 'Role', color: pal.onAccent, maxLines: 2 }) : null,
    ],
    { y0: M, y1: H - M, gap: () => 3 * u, anchor: 'middle' },
  );
  c.fitStack((s) => [iconList(c, contactRows(k), { x: W * 0.6, y: 0, w: W * 0.37, size: 4.8 * u * s, color: pal.ink, iconColor: pal.accent, gap: 2.2 * u }).objs], { y0: M, y1: H - M, gap: () => 0, anchor: 'middle' });
  c.newPage('Back', pal.ink);
  c.path(0, 0, W, H, B.hatch(W, H, 4 * u, 0.6 * u), withAlpha(pal.bg, 0.07), 'Texture');
  c.rect(0, H - 4 * u, W, 4 * u, pal.accent, 'Bottom bar');
  c.fitStack(
    (s) => [
      c.text(k.brand ?? '', { x: 10 * u, y: 0, w: W - 20 * u, size: 13 * u * s, role: 'head', name: 'Brand', color: pal.bg, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 10 * u, y: 0, w: W - 20 * u, size: 4.8 * u, role: 'label', name: 'Tagline', color: pal.accent2, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: 10 * u, y1: H - 12 * u, gap: () => 3 * u, anchor: 'middle' },
  );
}

/** Elegant card: dark ground, gold inset frame with corner brackets, centred name. Back: guilloche rosette + brand. */
export function p2CardFrame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  const ins = 5 * u;
  c.path(ins, ins, W - 2 * ins, H - 2 * ins, B.frameD2(W - 2 * ins, H - 2 * ins, 0.5 * u), pal.accent, 'Frame');
  const cs = 12 * u;
  ([[0, 0], [1, 0], [0, 1], [1, 1]] as const).forEach(([fx, fy], i) => c.path(fx ? W - ins - 1.5 * u - cs : ins + 1.5 * u, fy ? H - ins - 1.5 * u - cs : ins + 1.5 * u, cs, cs, B.cornerBracket(cs, cs), { t: 'none' }, `Corner ${i + 1}`, { flipX: !!fx, flipY: !!fy, stroke: { c: pal.accent, w: 0.5 * u } }));
  c.fitStack(
    (s) => [
      c.text(k.name ?? k.head, { x: 14 * u, y: 0, w: W - 28 * u, size: 10 * u * s, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 1 }),
      k.role ? c.text(k.role, { x: 14 * u, y: 0, w: W - 28 * u, size: 4.8 * u, role: 'label', name: 'Role', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.path(W / 2 - 14 * u, 0, 28 * u, 3 * u, B.starBand(28 * u, 3 * u, 5), pal.accent, 'Divider'),
      c.text(contactRows(k).slice(0, 2).map((r) => r.text).join('  ·  '), { x: 12 * u, y: 0, w: W - 24 * u, size: 4.8 * u * s, name: 'Contact', color: pal.muted, align: 'center', maxLines: 2 }),
    ],
    { y0: 14 * u, y1: H - 14 * u, gap: (s) => [2 * u, 4 * u * s, 4 * u * s], anchor: 'middle' },
  );
  c.newPage('Back', { t: 'solid', c: pal.bg });
  const R = H * 0.8;
  c.path(W / 2 - R / 2, H / 2 - R / 2, R, R, B.guillocheRosette(R, R, 4, 20), { t: 'none' }, 'Rosette', { stroke: { c: withAlpha(pal.accent, 0.55), w: 0.25 * u } });
  c.circle(W / 2, H / 2, R * 0.3, pal.bg, 'Rosette centre');
  const mono = c.text(initials(k.brand ?? k.name ?? 'AB'), { x: W / 2 - R * 0.3, y: 0, w: R * 0.6, size: 12 * u, role: 'head', name: 'Monogram', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  vcenter(mono, H / 2);
  if (k.brand) c.text(k.brand, { x: 8 * u, y: H - 15 * u, w: W - 16 * u, size: 4.8 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'center', maxLines: 1 });
}

/** Shop card: icon tile + big brand, service lines, contact band. Back: address, hours, QR. */
export function p2CardShop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W * 0.62, -H * 0.2, H * 1.1, H * 1.1, B.circ(H * 0.55, H * 0.55, H * 0.55), withAlpha(pal.accent, 0.1), 'Circle');
  const ts = 22 * u;
  c.rect(8 * u, 9 * u, ts, ts, pal.accent, 'Icon tile', { radius: 5 * u });
  c.icon(k.icon ?? 'lucide:store', 8 * u + ts * 0.2, 9 * u + ts * 0.2, ts * 0.6, pal.onAccent, 'Icon');
  c.fitStack(
    (s) => [
      c.text(k.brand ?? k.head, { x: 8 * u + ts + 5 * u, y: 0, w: W - ts - 21 * u, size: 11 * u * s, role: 'head', name: 'Brand', color: pal.ink, maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 8 * u + ts + 5 * u, y: 0, w: W - ts - 21 * u, size: 4.8 * u, name: 'Tagline', color: pal.accent, maxLines: 1 }) : null,
    ],
    { y0: 7 * u, y1: 9 * u + ts + 2 * u, gap: () => 1 * u, anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 4);
  if (items.length) c.fitStack((s) => [c.text(items.join('  •  '), { x: 8 * u, y: 0, w: W - 16 * u, size: 4.8 * u * s, role: 'head', weight: 600, name: 'Services', color: pal.ink, maxLines: 2 })], { y0: 9 * u + ts + 4 * u, y1: H - 22 * u, gap: () => 0, anchor: 'middle' });
  c.rect(0, H - 18 * u, W, 18 * u, pal.ink, 'Contact band');
  const ph = c.text([k.name, k.phone].filter(Boolean).join('  ·  '), { x: 8 * u, y: 0, w: W - 16 * u, size: 5 * u, role: 'head', weight: 700, name: 'Phone', color: pal.bg, align: 'center', maxLines: 1 });
  vcenter(ph, H - 9 * u);
  c.newPage('Back', pal.accent);
  c.path(0, 0, W, H, B.starLattice(W, H, 16 * u, 0.4 * u), withAlpha(pal.onAccent, 0.1), 'Pattern');
  const qs = 36 * u;
  c.rect(W - 8 * u - qs - 3 * u, (H - qs) / 2 - 3 * u, qs + 6 * u, qs + 6 * u, '#ffffff', 'QR background', { radius: 3 * u });
  qr(c, W - 8 * u - qs, (H - qs) / 2, qs, k.web ? `https://${k.web}` : 'https://example.com', '#111111', '#ffffff');
  const rows = [k.place && { icon: 'lucide:map-pin', text: k.place }, k.time && { icon: 'lucide:clock', text: k.time }, k.web && { icon: 'lucide:globe', text: k.web }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack((s) => [iconList(c, rows, { x: 8 * u, y: 0, w: W - qs - 26 * u, size: 4.8 * u * s, color: pal.onAccent, iconColor: pal.onAccent, gap: 2.5 * u }).objs], { y0: 8 * u, y1: H - 8 * u, gap: () => 0, anchor: 'middle' });
}

/* ================= resumes (A4, u = 1 % of the width) ================= */

function secHead(c: Ctx, title: string, x: number, y: number, w: number, ink: string, acc: string, style: 'bar' | 'rule' | 'tab' = 'rule') {
  const { u } = c;
  if (style === 'tab') {
    c.rect(x, y, w, 4.4 * u, withAlpha(acc, 0.12), 'Section band', { radius: 0.6 * u });
    c.rect(x, y, 0.8 * u, 4.4 * u, acc, 'Section mark');
    const t = c.text(title, { x: x + 2.4 * u, y: 0, w: w - 3 * u, size: 2.3 * u, role: 'label', name: `Section: ${title}`, color: ink, maxLines: 1 });
    vcenter(t, y + 2.2 * u);
    return y + 6.4 * u;
  }
  const t = c.text(title, { x, y, w, size: 2.35 * u, role: 'label', name: `Section: ${title}`, color: ink, maxLines: 1 });
  if (style === 'bar') c.rect(x, t.y + t.h + 0.6 * u, 6 * u, 0.5 * u, acc, 'Section bar');
  else c.line(x, t.y + t.h + 0.7 * u, w, withAlpha(ink, 0.25), 0.08 * u, 'Section rule');
  return t.y + t.h + 2.2 * u;
}

/** Job entry with optional bullet sentences (text split on ' • '). Returns bottom y. */
function jobEntry(c: Ctx, j: Job, x: number, y: number, w: number, ink: string, muted: string, acc: string, whenRight = true) {
  const { u } = c;
  const r = c.text(j.role, { x, y, w: whenRight ? w * 0.7 : w, size: 2.4 * u, role: 'head', weight: 700, name: 'Role', color: ink, maxLines: 2 });
  if (whenRight) c.text(j.when, { x: x + w * 0.7, y: y + 0.15 * u, w: w * 0.3, size: 1.95 * u, name: 'Dates', color: muted, align: 'right', maxLines: 1 });
  const o = c.text(j.org, { x, y: r.y + r.h + 0.15 * u, w, size: 2.05 * u, name: 'Organisation', color: acc, maxLines: 1 });
  y = o.y + o.h + 0.6 * u;
  for (const b of (j.text ?? '').split(' • ').filter(Boolean)) {
    c.circle(x + 0.5 * u, y + 1.25 * u, 0.3 * u, muted, 'Bullet');
    const t = c.text(b, { x: x + 2 * u, y, w: w - 2 * u, size: 1.98 * u, name: 'Description', color: muted, lineH: 1.5 });
    y = t.y + t.h + 0.4 * u;
  }
  return y + 1.8 * u;
}

/** Skill with a level bar ("Name|80"). */
function skillBar(c: Ctx, s: string, x: number, y: number, w: number, ink: string, track: string, fill: string) {
  const { u } = c;
  const [n, lv] = parts(s);
  const t = c.text(n ?? '', { x, y, w, size: 2 * u, name: 'Skill', color: ink, maxLines: 1 });
  const by = t.y + t.h + 0.5 * u;
  c.rect(x, by, w, 0.7 * u, track, 'Skill track', { radius: 0.35 * u });
  if (lv) c.rect(x, by, w * Math.min(1, Number(lv) / 100), 0.7 * u, fill, 'Skill level', { radius: 0.35 * u });
  return by + 2.4 * u;
}

/** Two-column resume: header band with initials disc, main column (profile, experience, projects), tinted sidebar (contact, skills bars, education, languages). Fills the page. */
export function p2ResumeTwoCol(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const M = 6 * u;
  const hb = 22 * u;
  c.rect(0, 0, W, hb, pal.accent, 'Header');
  c.path(W * 0.6, 0, W * 0.4, hb, B.hatch(W * 0.4, hb, 2.4 * u, 0.2 * u), withAlpha(pal.onAccent, 0.1), 'Header texture');
  const R = 7.5 * u;
  c.circle(M + R, hb / 2, R, pal.onAccent, 'Initials disc');
  const ini = c.text(initials(k.name ?? ''), { x: M, y: 0, w: 2 * R, size: 5.4 * u, role: 'head', name: 'Initials', color: pal.accent, align: 'center', maxLines: 1, lineH: 1 });
  vcenter(ini, hb / 2);
  c.fitStack(
    (s) => [
      c.text(k.name ?? '', { x: M + 2 * R + 4 * u, y: 0, w: W - 2 * M - 2 * R - 4 * u, size: 6.3 * u * s, role: 'head', name: 'Name', color: pal.onAccent, maxLines: 1 }),
      c.text(k.role ?? '', { x: M + 2 * R + 4 * u, y: 0, w: W - 2 * M - 2 * R - 4 * u, size: 2.6 * u, role: 'label', name: 'Title', color: pal.onAccent, maxLines: 1 }),
    ],
    { y0: 3 * u, y1: hb - 3 * u, gap: () => 0.8 * u, anchor: 'middle' },
  );
  const sw = W * 0.34, sx = W - sw;
  c.rect(sx, hb, sw, H - hb, pal.surface, 'Sidebar');
  const mx = M, mw = sx - M - 5 * u;
  const x2 = sx + 4.5 * u, w2 = sw - 9 * u;
  // main column
  const mg: Obj[][] = [];
  let y = hb + 5 * u, m = c.page.objects.length;
  if (k.sub) { y = secHead(c, L.profile ?? 'PROFILE', mx, y, mw, pal.ink, pal.accent, 'bar'); const t = c.text(k.sub, { x: mx, y, w: mw, size: 2.05 * u, name: 'Profile', color: pal.muted, lineH: 1.55 }); y = t.y + t.h + 3.5 * u; mg.push(since(c, m)); }
  m = c.page.objects.length;
  y = secHead(c, L.exp ?? 'EXPERIENCE', mx, y, mw, pal.ink, pal.accent, 'bar');
  for (const j of k.jobs ?? []) y = jobEntry(c, j, mx, y, mw, pal.ink, pal.muted, pal.accent);
  mg.push(since(c, m));
  if (k.items?.length) {
    m = c.page.objects.length;
    y += 1 * u;
    y = secHead(c, L.awards ?? 'KEY ACHIEVEMENTS', mx, y, mw, pal.ink, pal.accent, 'bar');
    for (const it of k.items) {
      c.icon('lucide:circle-check', mx, y + 0.1 * u, 2.4 * u, pal.accent, 'Check');
      const t = c.text(it, { x: mx + 3.4 * u, y, w: mw - 3.4 * u, size: 2.05 * u, name: 'Achievement', color: pal.ink, lineH: 1.5 });
      y = t.y + t.h + 1 * u;
    }
    mg.push(since(c, m));
  }
  spread(mg, H - 6 * u, 6 * u);
  // sidebar
  const sg: Obj[][] = [];
  let sy = hb + 5 * u;
  m = c.page.objects.length;
  sy = secHead(c, L.contact ?? 'CONTACT', x2, sy, w2, pal.ink, pal.accent, 'bar');
  sy = iconList(c, contactRows(k), { x: x2, y: sy, w: w2, size: 1.95 * u, color: pal.ink, iconColor: pal.accent, gap: 1 * u }).bottom + 2 * u;
  sg.push(since(c, m));
  m = c.page.objects.length;
  sy = secHead(c, L.skills ?? 'SKILLS', x2, sy, w2, pal.ink, pal.accent, 'bar');
  for (const s of k.skills ?? []) sy = skillBar(c, s, x2, sy, w2, pal.ink, withAlpha(pal.ink, 0.12), pal.accent);
  sg.push(since(c, m));
  m = c.page.objects.length;
  sy += 1.5 * u;
  sy = secHead(c, L.edu ?? 'EDUCATION', x2, sy, w2, pal.ink, pal.accent, 'bar');
  for (const e of k.edu ?? []) {
    const a = c.text(e.role, { x: x2, y: sy, w: w2, size: 2.1 * u, role: 'head', weight: 700, name: 'Degree', color: pal.ink, maxLines: 2 });
    const b = c.text(`${e.org} · ${e.when}`, { x: x2, y: a.y + a.h + 0.2 * u, w: w2, size: 1.95 * u, name: 'School', color: pal.muted, maxLines: 2 });
    sy = b.y + b.h + 1.8 * u;
  }
  sg.push(since(c, m));
  if (k.langs?.length) {
    m = c.page.objects.length;
    sy += 1 * u;
    sy = secHead(c, L.langs ?? 'LANGUAGES', x2, sy, w2, pal.ink, pal.accent, 'bar');
    for (const s of k.langs) {
      const [n, lv] = parts(s);
      const t = c.text(n ?? '', { x: x2, y: sy, w: w2 * 0.55, size: 2 * u, name: 'Language', color: pal.ink, maxLines: 1 });
      const dots = Number(lv ?? 5);
      for (let i = 0; i < 5; i++) c.circle(x2 + w2 - (5 - i) * 2.4 * u + 1 * u, t.y + t.h / 2, 0.75 * u, i < dots ? pal.accent : withAlpha(pal.ink, 0.15), 'Level dot');
      sy = t.y + t.h + 1 * u;
    }
    sg.push(since(c, m));
  }
  if (k.note) {
    m = c.page.objects.length;
    sy += 1 * u;
    sy = secHead(c, L.interests ?? 'INTERESTS', x2, sy, w2, pal.ink, pal.accent, 'bar');
    c.text(k.note, { x: x2, y: sy, w: w2, size: 1.98 * u, name: 'Interests', color: pal.muted, lineH: 1.55 });
    sg.push(since(c, m));
  }
  spread(sg, H - 6 * u, 5 * u);
}

/** Timeline resume: big name with accent shape, profile, centre-line timeline with years, bottom 3-column band. */
export function p2ResumeTimeline(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const M = 7 * u;
  c.bg(pal.bg);
  c.path(W * 0.62, -W * 0.18, W * 0.56, W * 0.56, A.blob(W * 0.56, W * 0.56, c.r, 8, 0.12), withAlpha(pal.accent, 0.14), 'Blob');
  c.rect(0, 0, 1.6 * u, H, pal.accent, 'Edge');
  const n = c.text(k.name ?? '', { x: M, y: 7 * u, w: W * 0.7, size: 7.5 * u, role: 'head', name: 'Name', color: pal.ink, maxLines: 2, lineH: 1 });
  const r = c.text(k.role ?? '', { x: M, y: n.y + n.h + 1 * u, w: W * 0.6, size: 2.7 * u, role: 'label', name: 'Title', color: pal.accent, maxLines: 1 });
  const ct = c.text(contactRows(k).map((x) => x.text).join('   ·   '), { x: M, y: r.y + r.h + 2 * u, w: W - 2 * M, size: 1.95 * u, name: 'Contact', color: pal.muted, maxLines: 2 });
  let y = ct.y + ct.h + 3 * u;
  if (k.sub) {
    c.rect(M, y, W - 2 * M, 0.12 * u, withAlpha(pal.ink, 0.3), 'Rule');
    const t = c.text(k.sub, { x: M, y: y + 2.5 * u, w: W - 2 * M, size: 2.15 * u, name: 'Profile', color: pal.ink, lineH: 1.6 });
    y = t.y + t.h + 4 * u;
  }
  const bandH = 30 * u;
  const lx = M + 17 * u, tw = W - lx - M - 4 * u;
  const groups: Obj[][] = [];
  const block = (title: string, list: Job[] | undefined) => {
    const m = c.page.objects.length;
    const tt = c.text(title, { x: M, y, w: W - 2 * M, size: 2.4 * u, role: 'label', name: `Section: ${title}`, color: pal.ink, maxLines: 1 });
    y = tt.y + tt.h + 2.5 * u;
    const top = y;
    for (const j of list ?? []) {
      c.circle(lx, y + 1.3 * u, 1 * u, pal.accent, 'Timeline dot');
      c.circle(lx, y + 1.3 * u, 0.45 * u, pal.bg, 'Timeline dot centre');
      c.text(j.when, { x: M, y: y + 0.2 * u, w: lx - M - 3 * u, size: 1.95 * u, role: 'head', weight: 700, name: 'Dates', color: pal.accent, align: 'right', maxLines: 2 });
      y = jobEntry(c, j, lx + 4 * u, y, tw, pal.ink, pal.muted, pal.accent, false);
    }
    c.rect(lx - 0.1 * u, top + 1.3 * u, 0.2 * u, Math.max(0, y - top - 4 * u), withAlpha(pal.accent, 0.4), 'Timeline line');
    groups.push(since(c, m));
    y += 1.5 * u;
  };
  block(L.exp ?? 'EXPERIENCE', k.jobs);
  block(L.edu ?? 'EDUCATION', k.edu);
  spread(groups, H - bandH - 5 * u, 6 * u);
  // bottom band: skills / languages / achievements
  const by = H - bandH;
  c.rect(0, by, W, bandH, pal.surface, 'Bottom band');
  c.rect(0, by, W, 0.4 * u, pal.accent, 'Band line');
  const cols: [string, string[]][] = [[L.skills ?? 'SKILLS', k.skills ?? []], [L.awards ?? 'HIGHLIGHTS', k.items ?? []], [L.langs ?? 'LANGUAGES', k.langs ?? []]];
  const cw = (W - 2 * M - 8 * u) / 3;
  cols.forEach(([t, list], i) => {
    const x = M + i * (cw + 4 * u);
    let yy = secHead(c, t, x, by + 4 * u, cw, pal.ink, pal.accent, 'bar');
    c.fitStack(
      (s) => list.slice(0, 6).map((it) => c.text(`• ${parts(it)[0]}`, { x, y: 0, w: cw, size: 1.98 * u * Math.max(s, 0.98), name: 'Band item', color: pal.muted, maxLines: 3, lineH: 1.4 })),
      { y0: yy, y1: H - 3 * u, gap: () => 0.6 * u, anchor: 'top' },
    );
    yy += 0;
  });
}

/** Executive resume: serif name, shaded section tabs, two-column key skills grid, references line. */
export function p2ResumeExecutive(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const L = k.labels ?? {};
  const M = 8 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, 1.2 * u, pal.accent, 'Top line');
  const n = c.text(k.name ?? '', { x: M, y: 6 * u, w: W - 2 * M, size: 6.8 * u, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 1 });
  const r = c.text(k.role ?? '', { x: M, y: n.y + n.h + 0.8 * u, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Title', color: pal.accent, align: 'center', maxLines: 1 });
  const ct = c.text(contactRows(k).map((x) => x.text).join('   |   '), { x: M, y: r.y + r.h + 1.8 * u, w: W - 2 * M, size: 1.95 * u, name: 'Contact', color: pal.muted, align: 'center', maxLines: 2 });
  let y = ct.y + ct.h + 3.5 * u;
  const groups: Obj[][] = [];
  let m = c.page.objects.length;
  if (k.sub) {
    y = secHead(c, L.profile ?? 'EXECUTIVE SUMMARY', M, y, W - 2 * M, pal.ink, pal.accent, 'tab');
    const t = c.text(k.sub, { x: M, y, w: W - 2 * M, size: 2.1 * u, name: 'Summary', color: pal.ink, lineH: 1.6 });
    y = t.y + t.h + 3 * u;
    groups.push(since(c, m));
  }
  if (k.skills?.length) {
    m = c.page.objects.length;
    y = secHead(c, L.skills ?? 'CORE COMPETENCIES', M, y, W - 2 * M, pal.ink, pal.accent, 'tab');
    const cw = (W - 2 * M) / 3;
    const sk = k.skills.map((s) => parts(s)[0]!);
    const rowsN = Math.ceil(sk.length / 3);
    sk.forEach((s, i) => {
      const x = M + (i % 3) * cw, yy = y + Math.floor(i / 3) * 3.6 * u;
      c.path(x, yy + 0.7 * u, 1.4 * u, 1.4 * u, B.star8(1.4 * u, 1.4 * u, 0.7), pal.accent, 'Skill mark');
      c.text(s, { x: x + 2.4 * u, y: yy, w: cw - 3 * u, size: 2 * u, name: 'Competency', color: pal.ink, maxLines: 1 });
    });
    y += rowsN * 3.6 * u + 2.5 * u;
    groups.push(since(c, m));
  }
  m = c.page.objects.length;
  y = secHead(c, L.exp ?? 'PROFESSIONAL EXPERIENCE', M, y, W - 2 * M, pal.ink, pal.accent, 'tab');
  for (const j of k.jobs ?? []) y = jobEntry(c, j, M, y, W - 2 * M, pal.ink, pal.muted, pal.accent);
  groups.push(since(c, m));
  m = c.page.objects.length;
  y = secHead(c, L.edu ?? 'EDUCATION', M, y, W - 2 * M, pal.ink, pal.accent, 'tab');
  for (const e of k.edu ?? []) {
    const a = c.text(e.role, { x: M, y, w: (W - 2 * M) * 0.7, size: 2.2 * u, role: 'head', weight: 700, name: 'Degree', color: pal.ink, maxLines: 1 });
    c.text(e.when, { x: M + (W - 2 * M) * 0.7, y, w: (W - 2 * M) * 0.3, size: 1.95 * u, name: 'Dates', color: pal.muted, align: 'right', maxLines: 1 });
    const b = c.text(e.org, { x: M, y: a.y + a.h + 0.2 * u, w: W - 2 * M, size: 2 * u, name: 'School', color: pal.accent, maxLines: 1 });
    y = b.y + b.h + 1.6 * u;
  }
  groups.push(since(c, m));
  if (k.items?.length) {
    m = c.page.objects.length;
    y += 1 * u;
    y = secHead(c, L.awards ?? 'AWARDS & AFFILIATIONS', M, y, W - 2 * M, pal.ink, pal.accent, 'tab');
    for (const it of k.items) { c.circle(M + 0.5 * u, y + 1.3 * u, 0.35 * u, pal.accent, 'Bullet'); const t = c.text(it, { x: M + 2 * u, y, w: W - 2 * M - 2 * u, size: 2 * u, name: 'Award', color: pal.ink, lineH: 1.5 }); y = t.y + t.h + 0.6 * u; }
    groups.push(since(c, m));
  }
  if (k.note) {
    m = c.page.objects.length;
    y += 2 * u;
    c.text(k.note, { x: M, y, w: W - 2 * M, size: 1.95 * u, name: 'References', color: pal.muted, align: 'center', maxLines: 2 });
    groups.push(since(c, m));
  }
  spread(groups, H - 5 * u, 5 * u);
  c.rect(0, H - 1.2 * u, W, 1.2 * u, pal.accent, 'Bottom line');
}

/* ================= certificates (A4 landscape, u = 1 % of the height) ================= */

function sigs(c: Ctx, k: Copy, y: number, xs: number[], w: number, ink: string, muted: string) {
  const { u } = c;
  (k.items ?? []).slice(0, xs.length).forEach((sg, i) => {
    const [name, role] = parts(sg);
    const x = xs[i]!;
    c.line(x, y, w, ink, 0.12 * u, 'Signature line');
    c.text(name ?? '', { x, y: y + 1.5 * u, w, size: 2.5 * u, role: 'head', weight: 700, name: 'Signatory', color: ink, align: 'center', maxLines: 1 });
    if (role) c.text(role, { x, y: y + 5.3 * u, w, size: 2 * u, name: 'Signatory role', color: muted, align: 'center', maxLines: 2 });
  });
}

function seal(c: Ctx, cx: number, cy: number, R: number, fill: string, on: string, label: string | undefined, icon: string) {
  const { u } = c;
  c.path(cx - R * 0.75, cy + R * 0.3, R * 0.55, R * 1.3, A.ribbon(R * 0.55, R * 1.3, 0), mix(fill, '#000000', 0.2), 'Seal tail left', { rot: 14 });
  c.path(cx + R * 0.2, cy + R * 0.3, R * 0.55, R * 1.3, A.ribbon(R * 0.55, R * 1.3, 0), mix(fill, '#000000', 0.2), 'Seal tail right', { rot: -14 });
  c.path(cx - R, cy - R, 2 * R, 2 * R, B.burst(2 * R, 2 * R, 36, 0.9), fill, 'Seal', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.4 * u, 1.2 * u) });
  c.circle(cx, cy, R * 0.74, { t: 'none' }, 'Seal ring', { stroke: { c: on, w: 0.2 * u, dash: [0.6 * u, 0.4 * u] } });
  if (label) { const t = c.text(label, { x: cx - R * 0.6, y: 0, w: R * 1.2, size: 2.2 * u, role: 'label', name: 'Seal text', color: on, align: 'center', maxLines: 2 }); vcenter(t, cy + R * 0.28); c.icon(icon, cx - R * 0.26, cy - R * 0.5, R * 0.52, on, 'Seal icon'); }
  else c.icon(icon, cx - R * 0.42, cy - R * 0.42, R * 0.84, on, 'Seal icon');
}

/** Guilloche certificate: interlaced cord border, rosette emblem, serif title, script name, seal between signatures. */
export function p2CertGuilloche(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.5, 0.8, pal.surface, pal.bg));
  c.path(0, 0, W, H, B.frameD2(W, H, 2.2 * u), pal.accent, 'Outer band');
  c.path(0, 0, W, H, B.guillocheFrame(W, H, 5 * u, 1.3 * u, 4 * u, 3), { t: 'none' }, 'Guilloche border', { stroke: { c: withAlpha(pal.accent, 0.8), w: 0.18 * u } });
  c.path(8 * u, 8 * u, W - 16 * u, H - 16 * u, B.frameD2(W - 16 * u, H - 16 * u, 0.2 * u), pal.accent, 'Inner line');
  const er = 9 * u, ey = 17 * u;
  c.path(W / 2 - er * 1.4, ey - er * 1.4, er * 2.8, er * 2.8, B.guillocheRosette(er * 2.8, er * 2.8, 3, 14), { t: 'none' }, 'Emblem rosette', { stroke: { c: pal.accent, w: 0.15 * u } });
  c.circle(W / 2, ey, er * 0.7, pal.accent, 'Emblem');
  c.icon(k.icon ?? 'lucide:award', W / 2 - er * 0.42, ey - er * 0.42, er * 0.84, pal.onAccent, 'Emblem icon');
  const M = 16 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 7.5 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 2 }),
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Presented to', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.name ?? 'Name Surname', { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'script', name: 'Recipient', color: pal.accent, align: 'center', maxLines: 1 }),
      c.path(W / 2 - 34 * u, 0, 68 * u, 2.4 * u, B.starBand(68 * u, 2.4 * u, 15), pal.accent, 'Name ornament'),
      k.sub ? c.text(k.sub, { x: M + 10 * u, y: 0, w: W - 2 * M - 20 * u, size: 2.6 * u * s, name: 'Description', color: pal.ink, align: 'center', maxLines: 3 }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 2 * u, name: 'Date', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: ey + er * 1.5, y1: H * 0.7, gap: (s) => [3 * u * s, 2 * u * s, 2 * u, 3 * u * s, 2 * u * s], anchor: 'middle' },
  );
  const R = 8.5 * u;
  seal(c, W / 2, H * 0.81, R, pal.accent, pal.onAccent, k.note, k.icon ?? 'lucide:award');
  sigs(c, k, H * 0.8, [M + 4 * u, W - M - 4 * u - 48 * u], 48 * u, pal.ink, pal.muted);
}

/** Laurel certificate: dark ground, gold double frame + brackets, laurel wreath around a seal, centred text. */
export function p2CertLaurel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.starLattice(W, H, 9 * u, 0.12 * u), withAlpha(pal.accent, 0.07), 'Texture');
  c.path(3.5 * u, 3.5 * u, W - 7 * u, H - 7 * u, B.frameD2(W - 7 * u, H - 7 * u, 0.7 * u), pal.accent, 'Frame');
  c.path(6 * u, 6 * u, W - 12 * u, H - 12 * u, B.frameD2(W - 12 * u, H - 12 * u, 0.18 * u), pal.accent, 'Frame inner');
  const cs = 14 * u;
  ([[0, 0], [1, 0], [0, 1], [1, 1]] as const).forEach(([fx, fy], i) => c.path(fx ? W - 8 * u - cs : 8 * u, fy ? H - 8 * u - cs : 8 * u, cs, cs, B.cornerBracket(cs, cs), { t: 'none' }, `Corner ${i + 1}`, { flipX: !!fx, flipY: !!fy, stroke: { c: pal.accent, w: 0.35 * u } }));
  const wh = 26 * u, ww = wh * 0.55, cy = 21 * u;
  c.path(W / 2 - ww - 0.5 * u, cy - wh / 2, ww, wh, B.laurelHalf(ww, wh, 8), pal.accent, 'Laurel left');
  c.path(W / 2 + 0.5 * u, cy - wh / 2, ww, wh, B.laurelHalf(ww, wh, 8), pal.accent, 'Laurel right', { flipX: true });
  c.circle(W / 2, cy, 6.5 * u, pal.accent, 'Medal');
  c.icon(k.icon ?? 'lucide:trophy', W / 2 - 3.8 * u, cy - 3.8 * u, 7.6 * u, pal.onAccent, 'Medal icon');
  const M = 18 * u;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 7 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 2 }),
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, name: 'Presented to', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.name ?? '', { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'script', name: 'Recipient', color: pal.accent, align: 'center', maxLines: 1 }),
      c.line(W / 2 - 40 * u, 0, 80 * u, pal.accent, 0.1 * u, 'Name line'),
      k.sub ? c.text(k.sub, { x: M + 8 * u, y: 0, w: W - 2 * M - 16 * u, size: 2.6 * u * s, name: 'Description', color: pal.muted, align: 'center', maxLines: 3 }) : null,
      k.date ? c.text(k.date, { x: M, y: 0, w: W - 2 * M, size: 2 * u, name: 'Date', color: pal.accent, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: cy + wh / 2 + 3 * u, y1: H * 0.75, gap: (s) => [3 * u * s, 2 * u * s, 2 * u, 3 * u * s, 2 * u * s], anchor: 'middle' },
  );
  sigs(c, k, H * 0.82, (k.items ?? []).length >= 3 ? [M, W / 2 - 22 * u, W - M - 44 * u] : [M, W - M - 44 * u], 44 * u, pal.ink, pal.muted);
}

/** Ribbon certificate: corner triangles, hanging ribbon with seal at the right, left-aligned bold type. */
export function p2CertRibbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const a = W * 0.18, b = H * 0.22;
  c.path(0, 0, a, b, `M0 0L${a} 0L0 ${b}Z`, pal.accent, 'Corner top');
  c.path(0, 0, a * 1.25, b * 1.25, `M${a} 0L${a * 1.25} 0L0 ${b * 1.25}L0 ${b}Z`, pal.accent2, 'Corner top stripe');
  const a2 = W * 0.26, b2 = H * 0.34;
  c.path(W - a2, H - b2, a2, b2, `M${a2} 0L${a2} ${b2}L0 ${b2}Z`, pal.accent, 'Corner bottom');
  c.path(W - a2 * 1.2, H - b2 * 1.2, a2 * 1.2, b2 * 1.2, `M${a2 * 1.2} 0L${a2 * 1.2} ${b2 * 0.2}L${a2 * 0.2} ${b2 * 1.2}L0 ${b2 * 1.2}Z`, pal.accent2, 'Corner bottom stripe');
  const rx = W * 0.8, rw = 9 * u;
  c.rect(rx - rw / 2, 0, rw, H * 0.4, pal.accent2, 'Ribbon');
  c.rect(rx - rw / 2 + 1 * u, 0, 0.4 * u, H * 0.4, withAlpha('#ffffff', 0.5), 'Ribbon line');
  seal(c, rx, H * 0.43, 10 * u, pal.accent, pal.onAccent, k.note, k.icon ?? 'lucide:medal');
  const M = 14 * u, w = W * 0.62;
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w, size: 9 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 2, ls: 0.06 }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w, size: 3.2 * u, role: 'label', name: 'Subtitle', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.kicker ?? '', { x: M, y: 0, w, size: 2.5 * u, name: 'Presented to', color: pal.muted, maxLines: 1 }),
      c.text(k.name ?? '', { x: M, y: 0, w, size: 8 * u * s, role: 'head', name: 'Recipient', color: pal.ink, maxLines: 1 }),
      c.rect(M, 0, 30 * u, 0.6 * u, pal.accent, 'Name bar'),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: w * 0.92, size: 2.6 * u * s, name: 'Description', color: pal.muted, maxLines: 4 }) : null,
    ],
    { y0: H * 0.24, y1: H * 0.74, gap: (s) => [1.5 * u, 5 * u * s, 1.5 * u, 2 * u, 3 * u * s], anchor: 'middle' },
  );
  sigs(c, k, H * 0.84, [M, M + 52 * u], 44 * u, pal.ink, pal.muted);
  if (k.date) c.text(k.date, { x: M, y: H - 6.5 * u, w: 80 * u, size: 2 * u, name: 'Date', color: pal.muted, maxLines: 1 });
}

/* ================= presentations (1920 x 1080, u = 1 % of the height) ================= */

/** Editorial deck: colour panel title, numbered agenda / timeline, card bullets, stat cards, split, quote, end. */
export function p2DeckEditorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  const dark = pal.dark;
  const ink = dark ? '#18181b' : pal.ink, muted = dark ? '#52525b' : pal.muted;
  const acc = dark ? mix(pal.accent, '#000000', 0.45) : pal.accent;
  const light = dark ? '#ffffff' : pal.bg;
  const card = dark ? '#f4f4f5' : pal.surface;
  (k.slides ?? []).forEach((sl, i) => {
    if (i) c.newPage(sl.head.slice(0, 30)); else c.page.name = sl.head.slice(0, 30);
    if (sl.kind === 'title' || sl.kind === 'end') {
      c.bg(light);
      c.rect(0, 0, W * 0.55, H, lin(150, pal.bg, pal.bg2), 'Colour panel');
      c.circle(W * 0.78, H * 0.5, H * 0.36, pal.accent, 'Disc');
      c.path(W * 0.78 - H * 0.46, H * 0.04, H * 0.92, H * 0.92, B.circ(H * 0.46, H * 0.46, H * 0.46) + B.circHole(H * 0.46, H * 0.46, H * 0.455), withAlpha(ink, 0.35), 'Ring');
      c.path(W * 0.62, H * 0.62, 22 * u, 22 * u, A.dotGrid(22 * u, 22 * u, 6, 6, 0.6 * u), pal.accent2, 'Dots');
      c.icon(k.icon ?? 'lucide:sparkles', W * 0.78 - 12 * u, H * 0.5 - 12 * u, 24 * u, pal.onAccent, 'Disc icon');
      const tink = dark ? pal.ink : pal.ink;
      c.fitStack(
        (s) => [
          k.kicker && sl.kind === 'title' ? c.text(k.kicker, { x: M, y: 0, w: W * 0.42, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
          c.text(sl.head, { x: M, y: 0, w: W * 0.42, size: 9.5 * u * s, role: 'head', name: 'Title', color: tink }),
          sl.sub ? c.text(sl.sub, { x: M, y: 0, w: W * 0.4, size: 3.4 * u * s, name: 'Subtitle', color: pal.muted }) : null,
        ],
        { y0: M, y1: H - M, gap: (s) => [3 * u, 4 * u * s], anchor: 'middle' },
      );
      return;
    }
    c.bg(light);
    c.rect(0, 0, 1.6 * u, H, pal.accent, 'Edge');
    c.text(String(i + 1).padStart(2, '0'), { x: W - M - 16 * u, y: M - 2 * u, w: 16 * u, size: 7 * u, role: 'num', name: 'Slide number', color: withAlpha(acc, 0.35), align: 'right', maxLines: 1, extra: { opacity: 1 } });
    const t = c.text(sl.head, { x: M, y: M, w: W * 0.66, size: 6.4 * u, role: 'head', name: 'Slide title', color: ink, maxLines: 2 });
    const y0 = t.y + t.h + 6 * u;
    const items = sl.items ?? [];
    if (sl.kind === 'agenda' && items.some((x) => x.includes('|'))) {
      // timeline
      const n = items.length, step = (W - 2 * M) / n;
      c.rect(M, y0 + 15 * u, W - 2 * M, 0.5 * u, withAlpha(acc, 0.4), 'Timeline');
      items.forEach((it, j) => {
        const [yr, tx] = parts(it);
        const x = M + j * step;
        c.circle(x + 2 * u, y0 + 15.25 * u, 2 * u, pal.accent, 'Milestone');
        c.text(yr ?? '', { x, y: y0, w: step - 3 * u, size: 8 * u, role: 'num', name: 'Year', color: acc, maxLines: 1 });
        c.text(tx ?? '', { x, y: y0 + 20 * u, w: step - 4 * u, size: 4 * u, role: 'head', weight: 600, name: 'Milestone text', color: ink, maxLines: 4 });
      });
    } else if (sl.kind === 'agenda') {
      const half = Math.ceil(items.length / 2), cw = (W - 2 * M - 6 * u) / 2;
      items.forEach((it, j) => {
        const x = M + Math.floor(j / half) * (cw + 6 * u), y = y0 + (j % half) * 17 * u;
        c.text(String(j + 1).padStart(2, '0'), { x, y, w: 14 * u, size: 9 * u, role: 'num', name: 'Number', color: acc, maxLines: 1, lineH: 1 });
        const tt = c.text(it, { x: x + 16 * u, y: 0, w: cw - 16 * u, size: 4.6 * u, role: 'head', weight: 600, name: 'Agenda item', color: ink, maxLines: 2 });
        vcenter(tt, y + 4.5 * u);
        c.line(x + 16 * u, y + 12.5 * u, cw - 16 * u, withAlpha(ink, 0.15), 0.1 * u, 'Agenda rule');
      });
    } else if (sl.kind === 'bullets') {
      const n = Math.min(items.length, 4), cw = (W - 2 * M - (n - 1) * 3 * u) / n;
      items.slice(0, 4).forEach((it, j) => {
        const x = M + j * (cw + 3 * u);
        c.rect(x, y0, cw, H - y0 - M, card, 'Card', { radius: 2 * u });
        c.rect(x, y0, cw, 1 * u, pal.accent, 'Card top');
        c.circle(x + 7 * u, y0 + 9 * u, 4 * u, withAlpha(pal.accent, 0.18), 'Card icon disc');
        c.icon(k.icons?.[j] ?? 'lucide:circle-check', x + 4.6 * u, y0 + 6.6 * u, 4.8 * u, acc, 'Card icon');
        const [h0, d0] = parts(it);
        c.fitStack(
          (s) => [
            c.text(h0 ?? '', { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 4.8 * u * s, role: 'head', name: 'Card title', color: ink, maxLines: 3 }),
            d0 ? c.text(d0, { x: x + 3 * u, y: 0, w: cw - 6 * u, size: 3.4 * u * s, name: 'Card text', color: muted, maxLines: 6 }) : null,
          ],
          { y0: y0 + 17 * u, y1: H - M - 3 * u, gap: () => 2 * u, anchor: 'top' },
        );
      });
    } else if (sl.kind === 'stats') {
      const st = sl.stats ?? [];
      const cw = (W - 2 * M - (st.length - 1) * 3 * u) / Math.max(st.length, 1);
      st.forEach((s0, j) => {
        const x = M + j * (cw + 3 * u);
        const filled = j === 0;
        c.rect(x, y0, cw, H - y0 - M - 6 * u, filled ? pal.accent : card, 'Stat card', { radius: 2 * u });
        c.text(s0.v, { x: x + 3 * u, y: y0 + 4 * u, w: cw - 6 * u, size: 13 * u, role: 'num', name: 'Stat value', color: filled ? pal.onAccent : acc, maxLines: 1 });
        c.text(s0.l, { x: x + 3 * u, y: y0 + 20 * u, w: cw - 6 * u, size: 3.8 * u, name: 'Stat label', color: filled ? pal.onAccent : muted, maxLines: 3 });
      });
      if (sl.sub) c.text(sl.sub, { x: M, y: H - M - 4 * u, w: W - 2 * M, size: 2.4 * u, name: 'Note', color: muted, maxLines: 1 });
    } else if (sl.kind === 'split') {
      const cw = (W - 2 * M - 6 * u) / 2;
      const half = Math.ceil(items.length / 2);
      [items.slice(0, half), items.slice(half)].forEach((col, j) => {
        const x = M + j * (cw + 6 * u);
        c.rect(x, y0, cw, H - y0 - M, j ? withAlpha(pal.accent, 0.1) : card, 'Column', { radius: 2 * u });
        const [h0, ...rest] = col;
        c.text(h0 ?? '', { x: x + 4 * u, y: y0 + 4 * u, w: cw - 8 * u, size: 5.4 * u, role: 'head', name: 'Column title', color: acc, maxLines: 1 });
        iconList(c, rest.map((tx) => ({ icon: j ? 'lucide:circle-check' : 'lucide:circle-x', text: tx })), { x: x + 4 * u, y: y0 + 15 * u, w: cw - 8 * u, size: 4 * u, color: ink, iconColor: j ? acc : muted, gap: 3 * u });
      });
    } else if (sl.kind === 'quote') {
      c.bg(lin(135, pal.bg, pal.bg2));
      c.drop(t);
      c.page.objects = c.page.objects.filter((o) => o.name !== 'Slide number' && o.name !== 'Edge');
      c.path(M, M, 22 * u, 16 * u, A.quoteMarks(22 * u, 16 * u), pal.accent, 'Quote marks');
      c.fitStack(
        (s) => [
          c.text(sl.sub ?? '', { x: M, y: 0, w: W * 0.78, size: 6.5 * u * s, role: 'head', name: 'Quote', color: pal.ink, maxLines: 4 }),
          c.text(sl.head, { x: M, y: 0, w: W * 0.6, size: 3 * u, role: 'label', name: 'Quote source', color: pal.accent, maxLines: 1 }),
        ],
        { y0: M + 22 * u, y1: H - M, gap: () => 4 * u, anchor: 'middle' },
      );
    }
  });
}

/** Grid deck: Swiss grid lines, giant section numerals, modular content blocks, alternating dark title slides. */
export function p2DeckGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  const lightBg = pal.dark ? '#fafafa' : pal.bg;
  const ink = pal.dark ? '#18181b' : pal.ink, muted = pal.dark ? '#52525b' : pal.muted;
  const acc = pal.dark ? mix(pal.accent, '#000000', 0.45) : pal.accent;
  const grid = (col: string) => { for (let i = 1; i < 6; i++) c.rect(M + ((W - 2 * M) / 6) * i, 0, 0.1 * u, H, withAlpha(col, 0.1), 'Grid line'); };
  (k.slides ?? []).forEach((sl, i) => {
    if (i) c.newPage(sl.head.slice(0, 30)); else c.page.name = sl.head.slice(0, 30);
    const hero = sl.kind === 'title' || sl.kind === 'end' || sl.kind === 'quote';
    if (hero) {
      c.bg(pal.dark ? lin(135, pal.bg, pal.bg2) : pal.ink);
      const hi = pal.dark ? pal.ink : pal.bg;
      grid(hi);
      c.rect(W - M - 30 * u, M, 30 * u, 30 * u, pal.accent, 'Accent square');
      c.path(W - M - 30 * u, M, 30 * u, 30 * u, B.arcs(30 * u, 30 * u, 4, 1.4 * u), pal.dark ? pal.onAccent : pal.ink, 'Arcs');
      c.fitStack(
        (s) => [
          k.kicker && sl.kind === 'title' ? c.text(k.kicker, { x: M, y: 0, w: W * 0.6, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.dark ? pal.accent : pal.accent2, maxLines: 1 }) : null,
          c.text(sl.kind === 'quote' ? sl.sub ?? '' : sl.head, { x: M, y: 0, w: W * 0.7, size: (sl.kind === 'quote' ? 6.5 : 11) * u * s, role: 'head', name: sl.kind === 'quote' ? 'Quote' : 'Title', color: hi }),
          (sl.kind === 'quote' ? sl.head : sl.sub) ? c.text((sl.kind === 'quote' ? sl.head : sl.sub)!, { x: M, y: 0, w: W * 0.6, size: 3.4 * u * s, name: 'Subtitle', color: pal.dark ? pal.muted : mix(pal.bg, pal.ink, 0.25) }) : null,
        ],
        { y0: M + 32 * u, y1: H - M, gap: (s) => [3 * u, 4 * u * s], anchor: 'bottom' },
      );
      return;
    }
    c.bg(lightBg);
    grid(ink);
    c.text(String(i + 1).padStart(2, '0'), { x: M, y: M - 3 * u, w: 30 * u, size: 16 * u, role: 'num', name: 'Section number', color: acc, maxLines: 1, lineH: 1 });
    const t = c.text(sl.head, { x: M + (W - 2 * M) / 3, y: M, w: (W - 2 * M) * 0.62, size: 6.4 * u, role: 'head', name: 'Slide title', color: ink, maxLines: 2 });
    c.rect(M, t.y + Math.max(t.h, 16 * u) + 3 * u, W - 2 * M, 0.25 * u, ink, 'Rule');
    const y0 = t.y + Math.max(t.h, 16 * u) + 8 * u;
    const items = sl.items ?? [];
    const colW = (W - 2 * M) / 3;
    if (sl.kind === 'stats') {
      (sl.stats ?? []).slice(0, 3).forEach((s0, j) => {
        const x = M + j * colW;
        c.text(s0.v, { x, y: y0, w: colW - 4 * u, size: 17 * u, role: 'num', name: 'Stat value', color: ink, maxLines: 1 });
        c.rect(x, y0 + 22 * u, 10 * u, 1 * u, pal.accent, 'Stat bar');
        c.text(s0.l, { x, y: y0 + 26 * u, w: colW - 6 * u, size: 4 * u, name: 'Stat label', color: muted, maxLines: 3 });
      });
      if (sl.sub) c.text(sl.sub, { x: M, y: H - M - 4 * u, w: W - 2 * M, size: 2.4 * u, name: 'Note', color: muted, maxLines: 1 });
    } else if (sl.kind === 'agenda' && items.some((x) => x.includes('|'))) {
      items.slice(0, 6).forEach((it, j) => {
        const [yr, tx] = parts(it);
        const x = M + (j % 3) * colW, y = y0 + Math.floor(j / 3) * 26 * u;
        c.text(yr ?? '', { x, y, w: colW - 4 * u, size: 7 * u, role: 'num', name: 'Year', color: acc, maxLines: 1 });
        c.text(tx ?? '', { x, y: y + 10 * u, w: colW - 6 * u, size: 4 * u, name: 'Milestone text', color: ink, maxLines: 4 });
      });
    } else {
      items.slice(0, 6).forEach((it, j) => {
        const [h0, d0] = parts(it);
        const rows = Math.ceil(Math.min(items.length, 6) / 3), rh = (H - M - y0) / rows;
        const x = M + (j % 3) * colW, y = y0 + Math.floor(j / 3) * rh;
        c.rect(x, y, 5 * u, 5 * u, j % 2 ? pal.accent2 : pal.accent, 'Block marker');
        c.text(h0 ?? '', { x, y: y + 7.5 * u, w: colW - 6 * u, size: 4.6 * u, role: 'head', name: 'Block title', color: ink, maxLines: 2 });
        if (d0) c.text(d0, { x, y: y + 15 * u, w: colW - 6 * u, size: 3.3 * u, name: 'Block text', color: muted, maxLines: 3 });
      });
    }
  });
}

/* ================= tickets (200 x 70 mm, u = 1 % of the height) ================= */

/** Match ticket: diagonal stripes, team A vs team B, seat block grid, stub with price + barcode. */
export function p2TicketMatch(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  const sx = W * 0.75;
  c.path(0, 0, sx * 0.42, H, `M0 0L${sx * 0.42} 0L${sx * 0.3} ${H}L0 ${H}Z`, pal.accent, 'Colour field');
  c.path(0, 0, sx * 0.42, H, B.hatch(sx * 0.42, H, 6 * u, 1 * u), withAlpha(pal.onAccent, 0.08), 'Field texture');
  const st = B.stumps(30 * u, 34 * u);
  c.path(6 * u, H - 40 * u, 30 * u, 34 * u, st.stumps, withAlpha(pal.onAccent, 0.85), 'Stumps');
  c.path(6 * u, H - 40 * u, 30 * u, 34 * u, st.ball, pal.accent2, 'Ball');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 6 * u, y: 0, w: sx * 0.3, size: 5 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: 6 * u, y: 0, w: sx * 0.3, size: 11 * u * s, role: 'head', name: 'Event', color: pal.onAccent, maxLines: 3 }),
    ],
    { y0: 7 * u, y1: H - 44 * u, gap: () => 2 * u, anchor: 'top' },
  );
  const ix = sx * 0.45, iw = sx - ix - 6 * u;
  const h2 = k.head2 ?? 'Team A|Team B';
  const [ta, tb] = parts(h2);
  c.fitStack(
    (s) => [
      c.text(h2.includes('|') ? `${ta}  vs  ${tb}` : h2, { x: ix, y: 0, w: iw, size: 10 * u * s, role: 'head', name: 'Teams', color: pal.ink, maxLines: 2 }),
      c.text([k.date, k.time, k.place].filter(Boolean).join('  ·  '), { x: ix, y: 0, w: iw, size: 5 * u, name: 'Details', color: pal.muted, maxLines: 2 }),
    ],
    { y0: 8 * u, y1: H * 0.55, gap: () => 3 * u, anchor: 'middle' },
  );
  const cells = (k.items ?? []).slice(0, 4);
  const cw = (iw - 3 * 2 * u) / Math.max(cells.length, 1);
  cells.forEach((it, i) => {
    const [l, v] = parts(it);
    const x = ix + i * (cw + 2 * u), y = H * 0.6;
    c.rect(x, y, cw, H * 0.3, i === cells.length - 1 ? pal.accent : pal.surface, 'Seat cell', { radius: 2 * u });
    c.text(l ?? '', { x: x + 2 * u, y: y + 3 * u, w: cw - 4 * u, size: 4 * u, role: 'label', name: 'Seat label', color: i === cells.length - 1 ? pal.onAccent : pal.muted, align: 'center', maxLines: 1 });
    c.text(v ?? '', { x: x + 2 * u, y: y + 10 * u, w: cw - 4 * u, size: 9 * u, role: 'num', name: 'Seat value', color: i === cells.length - 1 ? pal.onAccent : pal.ink, align: 'center', maxLines: 1 });
  });
  c.rect(sx, 0, W - sx, H, pal.ink, 'Stub');
  perforation(c, sx, 3 * u, H - 6 * u, withAlpha(pal.bg, 0.6), 0.6 * u);
  c.circle(sx, 0, 5 * u, '#ffffff', 'Notch top');
  c.circle(sx, H, 5 * u, '#ffffff', 'Notch bottom');
  const stx = sx + 7 * u, stw = W - sx - 14 * u;
  c.fitStack(
    () => [
      c.text(k.note ?? 'ADMIT ONE', { x: stx, y: 0, w: stw, size: 5 * u, role: 'label', name: 'Ticket type', color: pal.bg, align: 'center', maxLines: 1 }),
      k.price ? c.text(k.price, { x: stx, y: 0, w: stw, size: 13 * u, role: 'num', name: 'Price', color: pal.bg, align: 'center', maxLines: 1 }) : null,
      c.path(stx + stw * 0.1, 0, stw * 0.8, 15 * u, A.barcode(stw * 0.8, 15 * u, r), pal.bg, 'Barcode'),
      c.text(k.brand ?? 'No. 000184', { x: stx, y: 0, w: stw, size: 4 * u, name: 'Ticket number', color: pal.bg, align: 'center', maxLines: 1 }),
    ],
    { y0: 7 * u, y1: H - 7 * u, gap: () => 3.5 * u, anchor: 'middle' },
  );
}

/** Boarding pass (launch / bus / trip): header bar, FROM code -> TO code with vehicle icon, field grid, QR stub. */
export function p2TicketBoarding(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const sx = W * 0.74;
  const hb = 22 * u;
  c.rect(0, 0, W, hb, pal.accent, 'Header');
  c.icon(k.icon ?? 'lucide:ship', 6 * u, hb / 2 - 6 * u, 12 * u, pal.onAccent, 'Header icon');
  const bt = c.text(k.brand ?? '', { x: 21 * u, y: 0, w: sx - 30 * u, size: 7 * u, role: 'head', name: 'Operator', color: pal.onAccent, maxLines: 1 });
  vcenter(bt, hb / 2);
  const kt = c.text(k.kicker ?? 'BOARDING PASS', { x: sx + 4 * u, y: 0, w: W - sx - 8 * u, size: 4.6 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(kt, hb / 2);
  const [fromC, fromN] = parts(k.items?.[0] ?? 'DHK|Dhaka');
  const [toC, toN] = parts(k.items?.[1] ?? 'BRL|Barishal');
  const y0 = hb + 6 * u, colW = (sx - 12 * u) / 3;
  c.text(fromC ?? '', { x: 6 * u, y: y0, w: colW, size: 24 * u, role: 'num', name: 'From code', color: pal.ink, maxLines: 1, lineH: 1 });
  c.text(fromN ?? '', { x: 6 * u, y: y0 + 25 * u, w: colW, size: 4.4 * u, name: 'From', color: pal.muted, maxLines: 1 });
  const mx = 6 * u + colW + 2 * u, mw = colW - 4 * u;
  c.path(mx, y0 + 11 * u, mw, 3 * u, B.chevrons(mw, 3 * u, 6, 0.8 * u), withAlpha(pal.accent, 0.5), 'Route chevrons');
  c.circle(mx + mw / 2, y0 + 12.5 * u, 8 * u, pal.accent, 'Route disc');
  c.icon(k.icons?.[0] ?? 'lucide:sailboat', mx + mw / 2 - 5 * u, y0 + 7.5 * u, 10 * u, pal.onAccent, 'Route icon');
  c.text(toC ?? '', { x: 6 * u + 2 * colW, y: y0, w: colW, size: 24 * u, role: 'num', name: 'To code', color: pal.ink, align: 'right', maxLines: 1, lineH: 1 });
  c.text(toN ?? '', { x: 6 * u + 2 * colW, y: y0 + 25 * u, w: colW, size: 4.4 * u, name: 'To', color: pal.muted, align: 'right', maxLines: 1 });
  const fields = (k.items ?? []).slice(2, 6);
  const fw = (sx - 12 * u) / Math.max(fields.length, 1), fy = H - 21 * u;
  c.line(6 * u, fy - 3 * u, sx - 12 * u, withAlpha(pal.ink, 0.2), 0.2 * u, 'Divider');
  fields.forEach((it, i) => {
    const [l, v] = parts(it);
    c.text(l ?? '', { x: 6 * u + i * fw, y: fy, w: fw - 3 * u, size: 3.8 * u, role: 'label', name: 'Field label', color: pal.accent, maxLines: 1 });
    c.text(v ?? '', { x: 6 * u + i * fw, y: fy + 6 * u, w: fw - 3 * u, size: 6 * u, role: 'head', weight: 700, name: 'Field value', color: pal.ink, maxLines: 1 });
  });
  perforation(c, sx, hb + 3 * u, H - hb - 6 * u, withAlpha(pal.ink, 0.4), 0.6 * u);
  const qs = 34 * u;
  qr(c, sx + (W - sx - qs) / 2, hb + 7 * u, qs, k.web ? `https://${k.web}` : 'PASS-0001', pal.ink, pal.surface);
  c.text([k.date, k.time].filter(Boolean).join(' · '), { x: sx + 4 * u, y: hb + qs + 10 * u, w: W - sx - 8 * u, size: 4.2 * u, role: 'head', weight: 700, name: 'Stub date', color: pal.ink, align: 'center', maxLines: 2 });
}
