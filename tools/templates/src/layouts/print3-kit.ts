/** WP13-C shared helpers for the print3 / docs3 layouts (NOT registered as layouts). */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast, luminance, mix, withAlpha } from '../color.ts';

export const bn = (s: string) => /[ঀ-৿]/.test(s);
export const bnNum = (n: number | string) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]!);
export const P = (s: string | undefined) => (s ?? '').split('|').map((x) => x.trim());

/** Centred vertical text stack (kicker, head, head2, sub, date line, place, brand). */
export function cstack(
  c: Ctx,
  k: Copy,
  y0: number,
  y1: number,
  o: { x?: number; w?: number; ink?: string; muted?: string; acc?: string; headRole?: Role; head?: number; sub?: number; align?: TextObj['align']; anchor?: 'top' | 'middle' | 'bottom'; headLines?: number } = {},
) {
  const { W, u, pal } = c;
  const x = o.x ?? 10 * u, w = o.w ?? W - 2 * x;
  const ink = o.ink ?? pal.ink, muted = o.muted ?? pal.muted, acc = o.acc ?? pal.accent;
  const al = o.align ?? 'center';
  return c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3 * u, role: 'label', name: 'Kicker', color: acc, align: al, maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: (o.head ?? 10) * u * s, role: o.headRole ?? 'head', name: 'Headline', color: ink, align: al, ...(o.headLines ? { maxLines: o.headLines } : {}) }),
      k.head2 ? c.text(k.head2, { x, y: 0, w, size: 4.4 * u * s, role: 'head', name: 'Second line', color: acc, align: al }) : null,
      k.sub ? c.text(k.sub, { x, y: 0, w, size: (o.sub ?? 3.1) * u * s, name: 'Message', color: muted, align: al }) : null,
      k.date ? c.text([k.date, k.time].filter(Boolean).join(' · '), { x, y: 0, w, size: 3.4 * u * s, role: 'head', weight: 700, name: 'Date', color: ink, align: al }) : null,
      k.place ? c.text(k.place, { x, y: 0, w, size: 2.9 * u * s, name: 'Venue', color: muted, align: al }) : null,
      k.brand ? c.text(k.brand, { x, y: 0, w, size: 2.7 * u * s, role: 'label', name: 'Host', color: acc, align: al, maxLines: 2 }) : null,
    ],
    { y0, y1, gap: (s) => [2.4 * u * s, 2 * u * s, 3 * u * s, 4 * u * s, 1.2 * u * s, 3.5 * u * s], anchor: o.anchor ?? 'middle' },
  );
}

/** Ruled writing lines. */
export function rules(c: Ctx, x: number, y: number, w: number, n: number, gap: number, color: string, t: number, name = 'Writing line'): Obj[] {
  const out: Obj[] = [];
  for (let i = 0; i < n; i++) out.push(c.line(x, y + i * gap, w, color, t, `${name} ${i + 1}`));
  return out;
}

/** Simple label + value field with a rule underneath (forms, cover pages). */
export function field(c: Ctx, label: string, value: string, x: number, y: number, w: number, o: { size: number; ink: string; muted: string; rule: string; lw?: number }) {
  const lw = o.lw ?? w * 0.32;
  const l = c.text(label, { x, y, w: lw, size: o.size, name: 'Field label', color: o.muted, maxLines: 1 });
  const v = c.text(value, { x: x + lw, y, w: w - lw, size: o.size, name: 'Field value', color: o.ink, maxLines: 1, weight: 600 });
  const h = Math.max(l.h, v.h);
  const ln = c.line(x + lw, y + h + o.size * 0.25, w - lw, o.rule, Math.max(2, o.size * 0.05), 'Field line');
  return { objs: [l, v, ln] as Obj[], bottom: y + h + o.size * 0.25 };
}

/* ---------------- calendar ---------------- */
export const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
/** Bangla (Bangladesh revised) calendar months overlapping each Gregorian month of 2027 (1 Boishakh 1434 = 14 April 2027). */
export const BONGABDO_2027 = ['পৌষ–মাঘ ১৪৩৩', 'মাঘ–ফাল্গুন ১৪৩৩', 'ফাল্গুন–চৈত্র ১৪৩৩', 'চৈত্র ১৪৩৩–বৈশাখ ১৪৩৪', 'বৈশাখ–জ্যৈষ্ঠ ১৪৩৪', 'জ্যৈষ্ঠ–আষাঢ় ১৪৩৪', 'আষাঢ়–শ্রাবণ ১৪৩৪', 'শ্রাবণ–ভাদ্র ১৪৩৪', 'ভাদ্র–আশ্বিন ১৪৩৪', 'আশ্বিন–কার্তিক ১৪৩৪', 'কার্তিক–অগ্রহায়ণ ১৪৩৪', 'অগ্রহায়ণ–পৌষ ১৪৩৪'];
export const WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WD_EN1 = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
export const WD_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
export const WD_BN1 = ['র', 'সো', 'ম', 'বু', 'বৃ', 'শু', 'শ'];
/** Fixed-date national days in Bangladesh used to mark calendars (month 0-based, day). */
export const BD_DAYS: [number, number, string, string][] = [
  [1, 21, 'International Mother Language Day', 'আন্তর্জাতিক মাতৃভাষা দিবস'],
  [2, 26, 'Independence Day', 'স্বাধীনতা দিবস'],
  [3, 14, 'Pohela Boishakh', 'পহেলা বৈশাখ'],
  [4, 1, 'May Day', 'মে দিবস'],
  [11, 16, 'Victory Day', 'বিজয় দিবস'],
  [11, 25, 'Christmas Day', 'বড়দিন'],
];
export const isBdDay = (m: number, d: number) => BD_DAYS.some(([mm, dd]) => mm === m && dd === d);
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
/** Weekday (0 = Sunday) of the first day of the month — real calendar arithmetic. */
export const firstDow = (y: number, m: number) => new Date(Date.UTC(y, m, 1)).getUTCDay();

export interface MonthOpts {
  year: number;
  month: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** first column weekday (0 = Sunday, 6 = Saturday) */
  start: number;
  bangla: boolean;
  ink: string;
  muted: string;
  acc: string;
  /** weekend weekday(s) coloured with acc */
  weekend?: number[];
  head?: string;
  headSize?: number;
  headColor?: string;
  headAlign?: TextObj['align'];
  numSize: number;
  wdSize?: number;
  wdLetters?: boolean;
  /** cell boxes (big monthly grids) */
  boxes?: { fill: string; line?: string; radius?: number; pad?: number; numAlign?: TextObj['align'] };
  markHolidays?: boolean;
  holidayFill?: string;
  holidayInk?: string;
  /** always 6 rows (fixed grid height) */
  rows6?: boolean;
  note?: boolean;
}

/** One month: optional title, weekday header, day numbers in a 7-column grid. Returns bottom y. */
export function month(c: Ctx, o: MonthOpts): number {
  const { u } = c;
  let y = o.y;
  if (o.head) {
    const t = c.text(o.head, { x: o.x, y, w: o.w, size: o.headSize ?? o.numSize * 1.4, role: 'head', name: 'Month name', color: o.headColor ?? o.acc, align: o.headAlign ?? 'left', maxLines: 1 });
    y += t.h + o.numSize * 0.5;
  }
  const cw = o.w / 7;
  const wds = o.bangla ? (o.wdLetters ? WD_BN1 : WD_BN) : o.wdLetters ? WD_EN1 : WD_EN;
  const wdS = o.wdSize ?? o.numSize * 0.8;
  const weekend = o.weekend ?? [5];
  for (let i = 0; i < 7; i++) {
    const d = (o.start + i) % 7;
    c.text(wds[d]!, { x: o.x + i * cw, y, w: cw, size: wdS, role: 'label', name: 'Weekday', color: weekend.includes(d) ? o.acc : o.muted, align: o.boxes?.numAlign === 'left' ? 'left' : 'center', maxLines: 1, ls: 0.04, extra: o.boxes?.numAlign === 'left' ? { x: o.x + i * cw + (o.boxes.pad ?? 0) } : {} });
  }
  y += wdS * 1.9;
  const first = (firstDow(o.year, o.month) - o.start + 7) % 7;
  const n = daysIn(o.year, o.month);
  const rows = o.rows6 ? 6 : Math.ceil((first + n) / 7);
  const rh = (o.y + o.h - y) / rows;
  for (let d = 1; d <= n; d++) {
    const idx = first + d - 1;
    const col = idx % 7, row = Math.floor(idx / 7);
    const dow = (o.start + col) % 7;
    const cx = o.x + col * cw, cy = y + row * rh;
    const hol = o.markHolidays !== false && isBdDay(o.month, d);
    if (o.boxes) {
      const p = o.boxes.pad ?? 0.3 * u;
      c.rect(cx + p / 2, cy + p / 2, cw - p, rh - p, hol && o.holidayFill ? o.holidayFill : o.boxes.fill, 'Day cell', { radius: o.boxes.radius ?? 0, ...(o.boxes.line ? { stroke: { c: o.boxes.line, w: Math.max(2, 0.12 * u) } } : {}) });
      const t = c.text(o.bangla ? bnNum(d) : String(d), { x: cx + p * 1.6, y: cy + p * 1.2, w: cw - p * 3.2, size: o.numSize, role: 'num', name: 'Day', color: hol ? o.holidayInk ?? o.ink : weekend.includes(dow) ? o.acc : o.ink, ...(hol ? { weight: 800 } : {}), align: o.boxes.numAlign ?? 'left', maxLines: 1 });
      void t;
    } else {
      if (hol && o.holidayFill) c.circle(cx + cw / 2, cy + rh / 2, Math.min(cw, rh) * 0.42, o.holidayFill, 'Holiday dot');
      const t = c.text(o.bangla ? bnNum(d) : String(d), { x: cx, y: 0, w: cw, size: o.numSize, role: 'num', name: 'Day', color: hol ? o.holidayInk ?? o.ink : weekend.includes(dow) ? o.acc : o.ink, ...(hol ? { weight: 800 } : {}), align: 'center', maxLines: 1 });
      t.y = Math.round((cy + rh / 2 - t.h / 2) * 100) / 100;
    }
  }
  return o.y + o.h;
}

/** Holidays of one month as a short list (for monthly pages). */
export const monthHolidays = (m: number, bangla: boolean) => BD_DAYS.filter(([mm]) => mm === m).map(([, d, en, b]) => (bangla ? `${bnNum(d)} ${BN_MONTHS[m]}: ${b}` : `${d} ${EN_MONTHS[m]}: ${en}`));

/** Darken (or lighten) a colour until it reaches `need` contrast on `bg`. */
export function readable(col: string, bg: string, need = 4.6): string {
  const dark = luminance(bg) > 0.4;
  let x = col;
  for (let i = 0; i < 12 && contrast(x, bg) < need; i++) x = mix(x, dark ? '#000000' : '#ffffff', 0.18);
  return x;
}

/** Soft tint helper. */
export const tint = (col: string, a: number) => withAlpha(col, a);

/** Rounded-rect path (box space). */
export function rr(x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
}

/** Scalloped (wavy-edged) circle badge path in a w x h box. */
export function scallopCircle(w: number, h: number, n = 24, depth = 0.06) {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  const pts: string[] = [];
  const steps = n * 8;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = R * (1 - depth + depth * Math.cos(a * n));
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return 'M' + pts.join('L') + 'Z';
}

/** Leaf sprig (two-sided), box space, stem along the vertical centre. */
export function leafy(w: number, h: number, n = 7) {
  let d = `M${w / 2 - w * 0.02} 0H${w / 2 + w * 0.02}V${h}H${w / 2 - w * 0.02}Z`;
  for (let i = 0; i < n; i++) {
    const y = h * (0.1 + (0.8 * i) / n);
    const s = w * 0.45 * (1 - i / (n * 1.6));
    const side = i % 2 ? 1 : -1;
    const x0 = w / 2, x1 = x0 + side * s;
    d += `M${x0} ${y + s * 0.3}Q${x0 + side * s * 0.4} ${y - s * 0.45} ${x1} ${y - s * 0.35}Q${x0 + side * s * 0.6} ${y + s * 0.35} ${x0} ${y + s * 0.3}Z`;
  }
  return d;
}

/** Simple 5-petal flower (petals + hole-free centre drawn separately). */
export function petals(w: number, h: number, n = 5, len = 0.5) {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const tipx = cx + Math.cos(a) * R, tipy = cy + Math.sin(a) * R;
    const s = R * len;
    const l = a - 0.6, r2 = a + 0.6;
    d += `M${cx.toFixed(1)} ${cy.toFixed(1)}Q${(cx + Math.cos(l) * s * 1.3).toFixed(1)} ${(cy + Math.sin(l) * s * 1.3).toFixed(1)} ${tipx.toFixed(1)} ${tipy.toFixed(1)}Q${(cx + Math.cos(r2) * s * 1.3).toFixed(1)} ${(cy + Math.sin(r2) * s * 1.3).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}Z`;
  }
  return d;
}
