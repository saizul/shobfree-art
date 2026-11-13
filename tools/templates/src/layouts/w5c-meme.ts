/** W5-C animated memes (1:1 and 4:5) built from our own faces and shapes: versus panels, "nobody:" lines, joke pie chart, levels ladder, chat thread. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, arcBand, bubbleD,
  pf, group, kick, foot, heads, inkOn, face, type Mood,
} from './w5c-kit.ts';

const inkS = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.5 ? c.pal.ink : inkOn(c, bg));
const memeF = () => F('anton', 400, { lineH: 1.05 });

/** Two panels (plan vs reality): label chip, our face, caption; second panel arrives later. */
export function p5MemeVs(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c, 5);
  c.bg(pal.bg);
  const ht = an(T(c, k.head, { x: g.M, y: g.M, w: g.w, size: 6 * u, name: 'Headline', color: pal.ink, face: hf(c, k.labels?.hf, 'archivo'), align: 'center', maxLines: 2 }), E('fade', 0, 600));
  const py = ht.y + ht.h + 3 * u, ph = H - g.M - 5 * u - py, gap = 2 * u, pw = (g.w - gap) / 2;
  const labels = (k.labels?.tags ?? 'Expectation|Reality').split('|');
  const moods = [(k.labels?.m1 ?? 'cool') as Mood, (k.labels?.m2 ?? 'nervous') as Mood];
  const skins = [k.labels?.s1 ?? 'sun', k.labels?.s2 ?? 'sun'];
  const bgs = [mix(pal.accent, pal.bg, 0.75), mix(pal.accent2, pal.bg, 0.7)];
  [0, 1].forEach((i) => {
    const x = g.M + i * (pw + gap);
    const p: Obj[] = [c.rect(x, py, pw, ph, bgs[i]!, `Panel ${i + 1}`, { radius: 2.5 * u })];
    const lt = T(c, labels[i] ?? '', { x: x + 3 * u, y: py + 3 * u, w: pw - 6 * u, size: 2.8 * u, role: 'label', name: `Panel label ${i + 1}`, color: pal.onAccent, maxLines: 1 });
    c.hug(lt);
    p.push(c.rect(lt.x - 1.4 * u, lt.y - 0.7 * u, lt.w + 2.8 * u, lt.h + 1.4 * u, i ? pal.ink : pal.accent, `Panel chip ${i + 1}`, { radius: 0.8 * u }));
    lt.fill = { t: 'solid', c: i ? pal.bg : pal.onAccent };
    c.front(lt); p.push(lt);
    const D = Math.min(pw * 0.68, ph * 0.5);
    p.push(face(c, x + pw / 2 - D / 2, py + 11 * u, D, moods[i]!, { skin: skins[i], outline: '#ffffff' }));
    const cap = k.items?.[i];
    if (cap) p.push(T(c, cap, { x: x + 3 * u, y: py + 13 * u + D, w: pw - 6 * u, size: 3.3 * u, name: `Caption ${i + 1}`, color: inkS(c, bgs[i]!), face: { ...c.fp.body, weight: 700 }, align: 'center', maxLines: 4, maxH: ph - D - 16 * u }));
    an(group(c, p, `Panel group ${i + 1}`), i ? E('pan-right', 1700, 700) : E('pan', 400, 700), i ? loop('wobble', 1600) : undefined);
  });
  foot(c, k.handle, { align: 'center', delay: 2300, y: H - g.M - 3 * u });
  timing(c, 6000);
  done(c);
}

/** "Nobody:" lines appear one by one, then our face pops with a speech bubble. */
export function p5MemeNobody(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  const lines = (k.items ?? ['Nobody:', 'Absolutely no one:', 'Me at 2 AM:']).slice(0, 4);
  let y = g.M + 2 * u;
  lines.forEach((ln, i) => {
    const t = an(T(c, ln, { x: g.M, y, w: g.w, size: 5.4 * u, name: `Line ${i + 1}`, color: i === lines.length - 1 ? pal.accent : pal.ink, face: hf(c, k.labels?.hf, 'archivo'), maxLines: 2 }), E('fade', i * 600, 500));
    y = t.y + t.h + 2.4 * u;
  });
  const D = Math.min(46 * u, H - y - g.M - 4 * u), fx = g.M, fy = H - g.M - D - 2 * u;
  an(face(c, fx, fy, D, (k.labels?.mood ?? 'starry') as Mood, { skin: k.labels?.skin, outline: '#ffffff' }), E('pop', lines.length * 600, 600), loop('wobble', 1500));
  const bw = W - g.M - (fx + D + 2 * u), bh = Math.min(D * 0.8, 34 * u), bx = fx + D + 2 * u, by = fy - 2 * u;
  const bub = pal.surface;
  const bt = T(c, k.sub, { x: bx + 4 * u, y: 0, w: bw - 8 * u, size: 4 * u, name: 'Bubble text', color: inkS(c, bub), face: hf(c, k.labels?.bf, 'marker'), align: 'center', maxLines: 4, maxH: bh * 0.66 });
  bt.y = Math.round(by + (bh * 0.82 - bt.h) / 2);
  const b = c.path(bx, by, bw, bh, bubbleD(bw, bh), bub, 'Speech bubble', { flipX: true, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 3 * u } });
  c.front(bt);
  an([b, bt], E('pop', lines.length * 600 + 400, 550));
  foot(c, k.handle, { align: 'right', delay: 2900, y: H - g.M - 3 * u, x: bx, w: bw });
  timing(c, 7000);
  done(c);
}

/** Joke pie chart: slices pop, legend with percentages. */
export function p5MemePie(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  kick(c, k.kicker ?? 'Very serious data', g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.32 : 0.28), face: hf(c, k.labels?.hf, 'archivo'), size: 6.5, delay: 200, maxLines: 2 });
  const segs = (k.items ?? []).slice(0, 5).map((s) => { const [l, v] = s.split('|'); return { l: l!, v: Number(v) }; });
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.45), mix(pal.accent2, pal.ink, 0.3), mix(pal.accent, pal.bg, 0.5)];
  const D = Math.min(50 * u, H - hb.bottom - g.M - 6 * u), px = g.M, py = hb.bottom + 4 * u;
  let a = 0;
  segs.forEach((s, i) => { const a1 = a + (s.v / 100) * 360; an(c.path(px, py, D, D, arcBand(D, D / 2 - 0.1, a + 0.6, a1 - 0.6), cols[i]!, `Slice ${i + 1}`), E('pop', 700 + i * 280, 500)); a = a1; });
  const lx = px + D + 5 * u, lw = W - g.M - lx;
  let y = py + 1 * u;
  segs.forEach((s, i) => {
    an(c.rect(lx, y + 0.6 * u, 3 * u, 3 * u, cols[i]!, `Key ${i + 1}`, { radius: 0.6 * u }), E('pop', 800 + i * 280));
    const v = an(T(c, `${s.v}%`, { x: lx + 4.5 * u, y, w: lw - 4.5 * u, size: 3.6 * u, name: `Value ${i + 1}`, color: pal.ink, face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }), E('fade', 850 + i * 280));
    const l = an(T(c, s.l, { x: lx + 4.5 * u, y: v.y + v.h, w: lw - 4.5 * u, size: 2.9 * u, name: `Label ${i + 1}`, color: pal.muted, maxLines: 2 }), E('fade', 900 + i * 280));
    y = l.y + l.h + 2 * u;
  });
  foot(c, k.handle, { delay: 2700 });
  timing(c, 7000);
  done(c);
}

/** Levels ladder: rows with a face that gets more extreme; last row highlighted. */
export function p5MemeLevels(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M, y1: H * (g.tall ? 0.2 : 0.18), face: hf(c, k.labels?.hf, 'archivo'), size: 6.5, delay: 0, maxLines: 2 });
  const rows = (k.items ?? []).slice(0, 4);
  const moods = (k.labels?.moods ?? 'happy,meh,sleepy,tears').split(',') as Mood[];
  const y0 = hb.bottom + 3 * u, y1 = H - g.M - 5 * u, gap = 1.8 * u, rh = (y1 - y0 - gap * (rows.length - 1)) / Math.max(1, rows.length);
  rows.forEach((r0, i) => {
    const y = y0 + i * (rh + gap), last = i === rows.length - 1;
    const bg = last ? pal.accent : i % 2 ? pal.bg2 : mix(pal.bg2, pal.bg, 0.5);
    const ink = last ? pal.onAccent : inkS(c, bg);
    const p: Obj[] = [c.rect(g.M, y, g.w, rh, bg, `Row ${i + 1}`, { radius: 2 * u })];
    const D = rh - 3 * u;
    p.push(face(c, g.M + 1.5 * u, y + 1.5 * u, D, moods[i] ?? 'meh', { skin: k.labels?.skin }));
    p.push(T(c, `Level ${i + 1}`, { x: g.M + D + 5 * u, y: y + rh * 0.18, w: 26 * u, size: 2.6 * u, role: 'label', name: `Level ${i + 1}`, color: last ? pal.onAccent : pal.accent && contrast(pal.accent, bg) >= 4.5 ? pal.accent : ink, maxLines: 1 }));
    p.push(T(c, r0, { x: g.M + D + 5 * u, y: y + rh * 0.18 + 3.8 * u, w: g.w - D - 8 * u, size: 4.2 * u, name: `Level text ${i + 1}`, color: ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2, maxH: rh * 0.82 - 4 * u }));
    an(group(c, p, `Level row ${i + 1}`), E('pan', 500 + i * 450, 600), last ? loop('pulse', 1400) : undefined);
  });
  foot(c, k.handle, { align: 'right', delay: 2800, y: H - g.M - 3 * u });
  timing(c, 7000);
  done(c);
}

/** Chat thread: bubbles drop in left / right; last one shows typing dots. */
export function p5MemeChat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M, y1: H * 0.2, face: hf(c, k.labels?.hf, 'archivo'), size: 7.5, delay: 0, maxLines: 2, align: 'center' });
  const msgs = (k.items ?? []).slice(0, 5);
  let y = hb.bottom + 4 * u;
  const meBg = pal.accent, themBg = pal.surface;
  msgs.forEach((m, i) => {
    const [side, text] = m.includes('|') ? (m.split('|') as [string, string]) : ['L', m];
    const right = side === 'R';
    const bg = right ? meBg : themBg;
    const t = T(c, text, { x: 0, y: 0, w: g.w * 0.7, size: 4.6 * u, name: `Message ${i + 1}`, color: right ? pal.onAccent : inkS(c, themBg), maxLines: 4 });
    c.hug(t);
    const bw = t.w + 6 * u, bh = t.h + 4 * u, bx = right ? W - g.M - bw : g.M;
    const r = c.rect(bx, y, bw, bh, bg, `Bubble ${i + 1}`, { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.08), x: 0, y: 0.5 * u, blur: 2 * u } });
    c.front(t);
    t.x = Math.round(bx + 3 * u); t.y = Math.round(y + 2 * u);
    an(group(c, [r, t], `Chat ${i + 1}`), E(right ? 'pan-right' : 'pan', 400 + i * 450, 500));
    y += bh + 3 * u;
  });
  const dw = 18 * u, dh = 8.5 * u;
  const dots: Obj[] = [c.rect(g.M, y, dw, dh, themBg, 'Typing bubble', { radius: dh / 2 })];
  an(dots, E('fade', 400 + msgs.length * 450));
  for (let i = 0; i < 3; i++) an(c.ellipse(g.M + 3.6 * u + i * 4 * u, y + dh / 2 - 1.3 * u, 2.6 * u, 2.6 * u, mix(pal.ink, themBg, 0.45), `Typing dot ${i + 1}`), E('fade', 500 + msgs.length * 450), loop('hop', 800 + i * 80));
  foot(c, k.handle, { align: 'center', delay: 3000, y: H - g.M - 3 * u });
  timing(c, 7500);
  done(c);
}
