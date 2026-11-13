/**
 * W5-M resume helpers (NOT a layout module): fitted columns of sections (shrink to fit, then spread the spare space),
 * section heading styles, job / education / skill / language / contact blocks. Resume copy uses Copy fields plus
 * labels: awards, certs, interests ("a; b"), stats ("12+|Years;40|Projects"), projects ("Title|text; …"), gpa.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import { vstack } from '../kit.ts';
import { type Th, T, H, B, L, rr, hr, vmid, mix, withAlpha, lab, bot } from './w5m-kit.ts';

export type G = (k: number) => Obj[];
export interface Sec { head?: G; items: G[] }
export const list = (s: string | undefined, sep = ';') => (s ?? '').split(sep).map((x) => x.trim()).filter(Boolean);
export const bullets = (j: Job) => list(j.text);

/** Fit sections into [y0, y1] (shrinking k), then spread spare space between sections (capped). */
export function col(c: Ctx, y0: number, y1: number, secs: Sec[], o: { gs?: number; gi?: number; gh?: number; spread?: number; kMax?: number } = {}) {
  const u = c.u;
  let k = o.kMax ?? 1.3;
  for (let it = 0; it < 24; it++) {
    const before = new Set(c.page.objects);
    const np = c.problems.length;
    const groups: Obj[][] = [], gaps: number[] = [], secStart: number[] = [];
    secs.forEach((s, si) => {
      secStart.push(groups.length);
      if (s.head) { groups.push(s.head(k)); gaps.push((o.gh ?? 1.2) * u * k); }
      s.items.forEach((g, ii) => { const objs = g(k); if (!objs.length) return; groups.push(objs); gaps.push(ii === s.items.length - 1 ? (o.gs ?? 3.2) * u * k : (o.gi ?? 1.6) * u * k); });
      void si;
    });
    const live = groups.filter((g) => g.length);
    const res = vstack(live, { y0, y1, gap: gaps, anchor: 'top' });
    if (res.bottom <= y1 + 0.5 || it === 23) {
      if (res.bottom > y1 + 0.5) c.problems.push({ id: c.id, msg: `resume column does not fit (${Math.round(res.bottom - y1)} px over)` });
      const spare = y1 - res.bottom;
      const nb = secs.length - 1;
      if (spare > 0 && nb > 0) {
        const per = Math.min(spare / nb, (o.spread ?? 4) * u);
        secStart.slice(1).forEach((gi, b) => { for (let g = gi; g < groups.length; g++) for (const ob of groups[g]!) ob.y = Math.round((ob.y + per * (b === 0 ? 1 : 1) ) * 100) / 100; void b; });
      }
      return { k, bottom: Math.min(y1, res.bottom + Math.max(0, spare)) };
    }
    c.page.objects = c.page.objects.filter((x) => before.has(x));
    c.problems.length = np;
    k *= 0.95;
  }
  return { k, bottom: y1 };
}

/* ---------------- section heading styles ---------------- */
export type HeadStyle = 'rule' | 'bar' | 'boxed' | 'after' | 'mono' | 'caps' | 'icon' | 'plain' | 'num' | 'under';
const ICON: Record<string, string> = { profile: 'lucide:user', experience: 'lucide:briefcase', education: 'lucide:graduation-cap', skills: 'lucide:sparkles', languages: 'lucide:languages', contact: 'lucide:at-sign', awards: 'lucide:award', projects: 'lucide:folder-open', interests: 'lucide:heart', certifications: 'lucide:badge-check', highlights: 'lucide:star' };
export function head(c: Ctx, t: Th, title: string, x: number, w: number, st: HeadStyle, o: { n?: number; col?: string; size?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const sz = (o.size ?? 1.55) * u * Math.max(k, 0.85);
    const col = o.col ?? t.accT;
    switch (st) {
      case 'rule': { const tx = L(c, t, title, x, 0, w, sz, col, { name: 'Section title' }); return [tx, hr(c, x, bot(tx) + 0.6 * u, w, t.line, Math.max(3, 0.1 * u), 'Section rule')]; }
      case 'bar': { const tx = L(c, t, title, x + 2 * u, 0, w - 2 * u, sz, col, { name: 'Section title' }); return [rr(c, x, tx.y + tx.h * 0.12, 0.8 * u, tx.h * 0.76, t.acc, 'Section bar'), tx]; }
      case 'boxed': { const tx = L(c, t, title, x + 1.2 * u, 0, w - 2.4 * u, sz, t.onAcc, { name: 'Section title' }); c.hug(tx, 2); const b = rr(c, x, -0.5 * u, tx.w + 2.4 * u, tx.h + 1 * u, t.acc, 'Section box', 0.3 * u); c.front(tx); return [b, tx]; }
      case 'after': { const tx = L(c, t, title, x, 0, w * 0.6, sz, col, { name: 'Section title' }); c.hug(tx, 2); return [tx, hr(c, x + tx.w + 1.2 * u, tx.h / 2, Math.max(1, w - tx.w - 1.2 * u), t.line, Math.max(3, 0.1 * u), 'Section rule')]; }
      case 'mono': return [T(c, `// ${title.toLowerCase()}`, x, 0, w, sz * 1.05, col, { face: t.lf, lines: 1, upper: false, name: 'Section title' })];
      case 'caps': { const tx = L(c, t, title, x, 0, w, sz, col, { name: 'Section title', align: 'center' }); c.hug(tx, 2); return [hr(c, x, tx.h / 2, Math.max(1, tx.x - x - 1.4 * u), t.line, Math.max(3, 0.1 * u), 'Section rule'), tx, hr(c, tx.x + tx.w + 1.4 * u, tx.h / 2, Math.max(1, x + w - tx.x - tx.w - 1.4 * u), t.line, Math.max(3, 0.1 * u), 'Section rule')]; }
      case 'icon': { const D = 3.4 * u; const ci = c.circle(x + D / 2, D / 2, D / 2, t.acc, 'Section icon badge'); const ic = c.icon(ICON[title.toLowerCase()] ?? 'lucide:circle', x + D * 0.25, D * 0.25, D * 0.5, t.onAcc, 'Icon'); const tx = vmid(L(c, t, title, x + D + 1.4 * u, 0, w - D - 1.4 * u, sz, col, { name: 'Section title' }), D / 2); return [ci, ic, tx]; }
      case 'num': { const nm = H(c, t, String(o.n ?? 1).padStart(2, '0'), x, 0, 5 * u, sz * 1.25, t.accT, { lines: 1, face: t.nf, name: 'Section number' }); const tx = vmid(L(c, t, title, x + 4.4 * u, 0, w - 4.4 * u, sz, t.ink, { name: 'Section title' }), nm.h / 2); return [nm, tx]; }
      case 'under': { const tx = H(c, t, title, x, 0, w, sz * 1.5, t.ink, { lines: 1, name: 'Section title' }); c.hug(tx, 2); const hl = rr(c, x - 0.4 * u, bot(tx) - tx.h * 0.36, tx.w + 0.8 * u, tx.h * 0.32, withAlpha(t.acc, 0.35), 'Highlighter'); c.front(tx); return [hl, tx]; }
      default: return [L(c, t, title, x, 0, w, sz, col, { name: 'Section title' })];
    }
  };
}

/* ---------------- blocks ---------------- */
export interface JobO { dateRight?: boolean; dot?: boolean; size?: number; meta?: 'line' | 'split'; maxB?: number; orgCol?: string; noDate?: boolean }
/** Job / education block: title, org + dates, bullet lines. */
export function job(c: Ctx, t: Th, x: number, w: number, j: Job, o: JobO = {}): G {
  const u = c.u;
  return (k) => {
    const s = (o.size ?? 1) * Math.max(k, 0.82);
    const out: Obj[] = [];
    const dw = o.dateRight ? 16 * u : 0;
    const r = T(c, j.role, x, 0, w - dw, 1.85 * u * s, t.ink, { face: t.bb, lines: 2, name: 'Job title' });
    out.push(r);
    if (o.dateRight) out.push(T(c, j.when, x + w - dw, 0.2 * u, dw, 1.4 * u * s, t.mut, { face: t.bf, lines: 1, align: 'right', name: 'Dates' }));
    const meta = o.dateRight || o.noDate ? j.org : `${j.org}  ·  ${j.when}`;
    const m = T(c, meta, x, bot(r) + 0.3 * u, w, 1.45 * u * s, o.orgCol ?? t.accT, { face: t.bf, lines: 2, name: 'Organisation' });
    out.push(m);
    let y = bot(m) + 0.6 * u;
    for (const b of bullets(j).slice(0, o.maxB ?? 3)) {
      const d = c.circle(x + 0.45 * u, y + 1.05 * u * s, 0.28 * u, t.mut, 'Bullet');
      const tx = T(c, b, x + 1.6 * u, y, w - 1.6 * u, 1.42 * u * s, t.mut, { face: t.bf, lines: 3, name: 'Job detail' });
      out.push(d, tx);
      y = bot(tx) + 0.25 * u;
    }
    return out;
  };
}
/** Short education line block (degree / school · dates). */
export function edu(c: Ctx, t: Th, x: number, w: number, e: Job, o: { size?: number; center?: boolean } = {}): G {
  const u = c.u;
  return (k) => {
    const s = (o.size ?? 1) * Math.max(k, 0.82);
    const a = o.center ? 'center' : 'left';
    const r = T(c, e.role, x, 0, w, 1.6 * u * s, t.ink, { face: t.bb, lines: 2, name: 'Degree', align: a });
    const m = T(c, `${e.org}  ·  ${e.when}`, x, bot(r) + 0.2 * u, w, 1.38 * u * s, t.mut, { face: t.bf, lines: 2, name: 'School', align: a });
    return [r, m];
  };
}
/** Paragraph. */
export const para = (c: Ctx, t: Th, x: number, w: number, s: string | undefined, o: { size?: number; col?: string; align?: 'left' | 'center' | 'justify'; lines?: number } = {}): G => (k) =>
  s ? [B(c, t, s, x, 0, w, (o.size ?? 1.5) * c.u * Math.max(k, 0.82), o.col ?? t.mut, { lines: o.lines ?? 8, align: o.align, name: 'Profile' })] : [];
export const lvl = (k: Copy, i: number) => { const a = list(lab(k, 'lvl'), ','); return a.length ? Number(a[i % a.length]) / 100 : [0.92, 0.85, 0.8, 0.74, 0.88, 0.7, 0.66, 0.78][i % 8]!; };
/** Skill with bar. */
export function skillBar(c: Ctx, t: Th, x: number, w: number, name: string, v: number, o: { track?: string; col?: string; ink?: string } = {}): G {
  const u = c.u;
  return (k) => {
    const tx = T(c, name, x, 0, w, 1.4 * u * Math.max(k, 0.85), o.ink ?? t.ink, { face: t.bf, lines: 1, name: 'Skill' });
    const y = bot(tx) + 0.5 * u;
    return [tx, rr(c, x, y, w, 0.55 * u, o.track ?? t.line, 'Skill track', 0.27 * u), rr(c, x, y, w * v, 0.55 * u, o.col ?? t.acc, 'Skill level', 0.27 * u)];
  };
}
/** Skill with 5 dots on the right. */
export function skillDots(c: Ctx, t: Th, x: number, w: number, name: string, v: number, o: { col?: string; off?: string; ink?: string } = {}): G {
  const u = c.u;
  return (k) => {
    const tx = T(c, name, x, 0, w - 11 * u, 1.4 * u * Math.max(k, 0.85), o.ink ?? t.ink, { face: t.bf, lines: 2, name: 'Skill' });
    const n = Math.round(v * 5);
    const ds = Array.from({ length: 5 }, (_, i) => c.circle(x + w - 9.6 * u + i * 2.1 * u + 0.6 * u, tx.y + tx.h / 2, 0.6 * u, i < n ? (o.col ?? t.acc) : (o.off ?? t.line), 'Skill dot'));
    return [tx, ...ds];
  };
}
/** Pills that wrap (one group). */
export function pills(c: Ctx, t: Th, x: number, w: number, items: string[], o: { fill?: string | ((i: number) => string); ink?: string | ((i: number) => string); outline?: boolean; size?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const s = (o.size ?? 1.32) * u * Math.max(k, 0.9);
    const out: Obj[] = [];
    let cx = x, cy = 0;
    const ph = s * 2.1, gap = 0.8 * u;
    items.forEach((it, i) => {
      const f = typeof o.fill === 'function' ? o.fill(i) : o.fill ?? t.soft;
      const ink = typeof o.ink === 'function' ? o.ink(i) : o.ink ?? t.ink;
      const tx = T(c, it, 0, 0, w - 2.4 * u, s, ink, { face: t.bf, lines: 1, name: 'Skill tag' });
      c.hug(tx, 2);
      const pw = tx.w + 2.4 * u;
      if (cx + pw > x + w + 0.5) { cx = x; cy += ph + gap; }
      c.drop(tx);
      const p = rr(c, cx, cy, pw, ph, o.outline ? { t: 'none' } : f, 'Skill pill', ph / 2, o.outline ? { stroke: { c: f, w: Math.max(3, 0.12 * u) } } : {});
      tx.x = cx + 1.2 * u; tx.y = Math.round((cy + (ph - tx.h) / 2) * 100) / 100;
      c.add(tx);
      out.push(p, tx);
      cx += pw + gap;
    });
    return out;
  };
}
/** Plain wrapped list "a · b · c". */
export const inline = (c: Ctx, t: Th, x: number, w: number, items: string[], o: { col?: string; size?: number; sep?: string; align?: 'left' | 'center' } = {}): G => (k) =>
  items.length ? [T(c, items.join(o.sep ?? '  ·  '), x, 0, w, (o.size ?? 1.42) * c.u * Math.max(k, 0.85), o.col ?? t.mut, { face: t.bf, lines: 6, align: o.align, name: 'List' })] : [];
/** Language rows "English|Native". */
export function lang(c: Ctx, t: Th, x: number, w: number, s: string, o: { ink?: string; mut?: string } = {}): G {
  const u = c.u;
  return (k) => {
    const [a, b] = s.split('|').map((v) => v.trim());
    const sz = 1.4 * u * Math.max(k, 0.85);
    const l = T(c, a, x, 0, w * 0.55, sz, o.ink ?? t.ink, { face: t.bb, lines: 1, name: 'Language' });
    const r = T(c, b ?? '', x + w * 0.5, 0, w * 0.5, sz, o.mut ?? t.mut, { face: t.bf, lines: 1, align: 'right', name: 'Level' });
    return [l, r];
  };
}
/** Contact rows (icon + text) as separate groups. */
export function contactRows(c: Ctx, t: Th, k0: Copy, x: number, w: number, o: { ink?: string; icon?: string; size?: number; icons?: boolean } = {}): G[] {
  const u = c.u;
  const rows: [string, string | undefined][] = [['lucide:phone', k0.phone], ['lucide:mail', k0.email], ['lucide:globe', k0.web], ['lucide:map-pin', k0.place]];
  return rows.filter((r) => r[1]).map(([ic, v]) => (k) => {
    const sz = (o.size ?? 1.38) * u * Math.max(k, 0.85);
    if (o.icons === false) return [T(c, v, x, 0, w, sz, o.ink ?? t.ink, { face: t.bf, lines: 2, name: 'Contact' })];
    const s = sz * 1.15;
    const tx = T(c, v, x + s + 1 * u, 0, w - s - 1 * u, sz, o.ink ?? t.ink, { face: t.bf, lines: 2, name: 'Contact' });
    return [c.icon(ic, x, tx.y + (Math.min(tx.h, sz * 1.5) - s) / 2, s, o.icon ?? t.accT, 'Contact icon'), tx];
  });
}
/** Contacts in one line (centered or left). */
export const contactLine = (c: Ctx, t: Th, k0: Copy, x: number, w: number, o: { col?: string; size?: number; align?: 'left' | 'center' | 'right' } = {}): G => (k) =>
  [T(c, [k0.phone, k0.email, k0.web, k0.place].filter(Boolean).join('   |   '), x, 0, w, (o.size ?? 1.35) * c.u * Math.max(k, 0.85), o.col ?? t.mut, { face: t.bf, lines: 2, align: o.align ?? 'left', name: 'Contacts' })];
/** Stats tiles row "12+|Years;40|Projects". */
export function stats(c: Ctx, t: Th, x: number, w: number, s: string | undefined, o: { fill?: string; ink?: string; mut?: string; radius?: number } = {}): G {
  const u = c.u;
  return (k) => {
    const it = list(s).map((v) => v.split('|'));
    if (!it.length) return [];
    const gap = 1.4 * u, cw = (w - gap * (it.length - 1)) / it.length, h = 9 * u * Math.max(k, 0.85);
    const out: Obj[] = [];
    it.forEach(([v, l], i) => {
      const xx = x + i * (cw + gap);
      out.push(rr(c, xx, 0, cw, h, o.fill ?? t.soft, 'Stat tile', (o.radius ?? 0.8) * u));
      const vv = H(c, t, v, xx + 1.6 * u, 1.2 * u, cw - 3.2 * u, 3.6 * u * Math.max(k, 0.85), o.ink ?? t.accT, { lines: 1, face: t.nf, name: 'Stat number' });
      out.push(vv, T(c, l, xx + 1.6 * u, bot(vv) + 0.4 * u, cw - 3.2 * u, 1.3 * u * Math.max(k, 0.9), o.mut ?? t.mut, { face: t.bf, lines: 2, name: 'Stat label' }));
    });
    return out;
  };
}
/** Project rows "Title|text". */
export function project(c: Ctx, t: Th, x: number, w: number, s: string): G {
  const u = c.u;
  return (k) => {
    const [a, b] = s.split('|').map((v) => v.trim());
    const r = T(c, a, x, 0, w, 1.6 * u * Math.max(k, 0.85), t.ink, { face: t.bb, lines: 2, name: 'Project' });
    return b ? [r, T(c, b, x, bot(r) + 0.2 * u, w, 1.38 * u * Math.max(k, 0.85), t.mut, { face: t.bf, lines: 3, name: 'Project detail' })] : [r];
  };
}
/** Name block: big name + role. */
export function nameBlock(c: Ctx, t: Th, k0: Copy, x: number, w: number, o: { size?: number; col?: string; roleCol?: string; align?: 'left' | 'center' | 'right'; upper?: boolean; lines?: number; split?: boolean } = {}): G {
  const u = c.u;
  return (k) => {
    const sz = (o.size ?? 5) * u * Math.max(k, 0.85);
    const nm = o.split ? (k0.name ?? '').replace(' ', '\n') : k0.name;
    const n = T(c, nm, x, 0, w, sz, o.col ?? t.ink, { face: t.hf, lines: o.lines ?? 2, align: o.align ?? 'left', name: 'Name', ...(o.upper ? { upper: true } : {}) });
    const r = L(c, t, k0.role, x, bot(n) + 0.9 * u, w, 1.7 * u * Math.max(k, 0.85), o.roleCol ?? t.accT, { name: 'Role', align: o.align ?? 'left', lines: 2 });
    return [n, r];
  };
}
export { mix, withAlpha };
export type { TextObj };
