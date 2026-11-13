/**
 * W5-J storyboards (A4 landscape). Frames are empty drop-in frames (drag a sketch or still in).
 * Copy: head (project), sub (logline), brand (studio), date, labels: scene, by, ratio;
 * items: "Shot title|action|camera|time" (cinema / vertical / comic) or
 *        "Shot title|action|dialogue|sound|camera|time" (beats).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, outline, hr, vr, lab, mix, frame, vmid, r2, sp, chip, fz, rules, type Th } from './w5j-kit.ts';
import { arrow } from './w5h-kit.ts';

const shots = (k: Copy) => (k.items ?? []).map((s) => sp(s));

/** Shared header: project title left, meta right, rule below. Returns bottom y. */
function header(c: Ctx, k: Copy, t: Th, m: number, o: { band?: boolean } = {}) {
  const u = c.u, W = c.W;
  let ink = t.ink, mut = t.mut, acc = t.acc;
  const hh = 13 * u;
  if (o.band) { box(c, 0, 0, W, hh + m * 0.6, t.fill, 'Header band'); ink = t.onFill; mut = t.onFill; acc = t.onFill; }
  const y0 = o.band ? m * 0.45 : m * 0.8;
  vs(c, m, W * 0.62, y0, y0 + hh, [
    { s: lab(k, 'scene', 'Storyboard'), size: fz(c, 1.9 * u), color: acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 4.6 * u, color: ink, face: t.hf, name: 'Project title', lines: 1, gap: 0.5 },
    { s: k.sub, size: fz(c, 1.8 * u), color: mut, face: t.bf, name: 'Logline', lines: 1, gap: 0.5 },
  ], { anchor: 'middle' });
  vs(c, W * 0.64, W * 0.36 - m, y0, y0 + hh, [
    { s: k.brand, size: fz(c, 2 * u), color: ink, face: { ...t.bf, weight: 700 }, name: 'Studio', lines: 1 },
    { s: lab(k, 'by'), size: fz(c, 1.7 * u), color: mut, face: t.bf, name: 'Board info', lines: 1, gap: 0.4 },
    { s: k.date, size: fz(c, 1.7 * u), color: mut, face: t.bf, name: 'Date', lines: 1, gap: 0.4 },
  ], { align: 'right', anchor: 'middle' });
  const b = y0 + hh + (o.band ? m * 0.6 : 2 * u);
  if (!o.band) hr(c, m, b, W - 2 * m, t.ink, Math.max(3, 0.12 * u), 'Header rule');
  return b;
}

/** 1. Four widescreen frames (2 × 2), each with a numbered tab and notes column. */
export function j5SbCinema(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 4 * u;
  const y0 = header(c, k, t, m) + 3 * u;
  const S = shots(k).slice(0, 4);
  const gx = 4 * u, gy = 3 * u, cw = (W - 2 * m - gx) / 2, ch = (H - y0 - m - gy) / 2;
  const ratio = Number(lab(k, 'ratio', '2.39'));
  S.forEach(([title, action, cam, time], i) => {
    const x = m + (i % 2) * (cw + gx), y = y0 + Math.floor(i / 2) * (ch + gy);
    const fw = Math.min(cw * 0.6, (ch - 6 * u) * ratio), fh = fw / ratio;
    box(c, x, y, cw, ch, c.pal.surface, `Panel ${i + 1}`, 0.8 * u, { stroke: { c: mix(t.ink, t.bg, 0.8), w: Math.max(2, 0.08 * u) } });
    const fy = y + (ch - fh) / 2 + 1.5 * u;
    box(c, x + 2 * u, fy - 1 * u, fw + 2 * u, fh + 2 * u, '#151515', `Frame ${i + 1} letterbox`);
    frame(c, x + 3 * u, fy, fw, fh, 'rect', 'none', { name: `Frame ${i + 1}` });
    const tab = chip(c, `${String(i + 1).padStart(2, '0')}  ${title ?? ''}`, x + 2 * u, y + 1.4 * u, fz(c, 1.7 * u), t.fill, t.onFill, { name: `Shot ${i + 1} tab`, anchor: 'left' });
    void tab;
    const nx = x + fw + 7 * u, nw = cw - fw - 9 * u;
    const st = th(c, k, c.pal.surface);
    vs(c, nx, nw, y + 3 * u, y + ch - 3 * u, [
      { s: 'Action', size: fz(c, 1.5 * u), color: st.acc, face: st.lf, name: `Shot ${i + 1} action label`, lines: 1 },
      { s: action, size: fz(c, 1.8 * u), color: st.ink, face: st.bf, name: `Shot ${i + 1} action`, lines: 4, gap: 0.4 },
      { s: 'Camera', size: fz(c, 1.5 * u), color: st.acc, face: st.lf, name: `Shot ${i + 1} camera label`, lines: 1, gap: 1.6 },
      { s: cam, size: fz(c, 1.8 * u), color: st.ink, face: st.bf, name: `Shot ${i + 1} camera`, lines: 2, gap: 0.4 },
      { s: time, size: fz(c, 1.7 * u), color: st.mut, face: { ...st.bf, weight: 700 }, name: `Shot ${i + 1} time`, lines: 1, gap: 1.6 },
    ], { anchor: 'middle' });
  });
}

/** 2. Vertical video (9:16) board: five phone frames with captions and duration chips. */
export function j5SbVertical(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 4 * u;
  const y0 = header(c, k, t, m, { band: true }) + 4 * u;
  const S = shots(k).slice(0, 5);
  const n = Math.max(1, S.length), gap = 3 * u;
  const pw = Math.min((W - 2 * m - gap * (n - 1)) / n, (H - y0 - m - 22 * u) * 9 / 16 + 2 * u);
  const ph = (pw - 2 * u) * 16 / 9 + 4 * u;
  const x0 = (W - (n * pw + (n - 1) * gap)) / 2;
  S.forEach(([title, action, , time], i) => {
    const x = x0 + i * (pw + gap);
    box(c, x, y0, pw, ph, '#1b1b1f', `Phone ${i + 1}`, 3 * u);
    frame(c, x + 1 * u, y0 + 2 * u, pw - 2 * u, ph - 4 * u, 'rect', 'none', { name: `Frame ${i + 1}` });
    box(c, x + pw / 2 - 3 * u, y0 + 0.6 * u, 6 * u, 0.8 * u, '#3a3a40', `Phone ${i + 1} speaker`, 0.4 * u);
    if (i < n - 1) arrow(c, x + pw + 0.4 * u, y0 + ph / 2, x + pw + gap - 0.4 * u, y0 + ph / 2, t.fill, Math.max(3, 0.25 * u), { name: `Arrow ${i + 1}` });
    const ty = y0 + ph + 2 * u;
    const nt = T(c, `${i + 1}. ${title ?? ''}`, x, ty, pw, fz(c, 2 * u), t.ink, { name: `Shot ${i + 1} title`, lines: 1, face: { ...t.bf, weight: 700 } });
    const at = T(c, action, x, nt.y + nt.h + 0.6 * u, pw, fz(c, 1.7 * u), t.mut, { name: `Shot ${i + 1} action`, lines: 3, face: t.bf });
    if (time) chip(c, time, x, at.y + at.h + 1 * u, fz(c, 1.6 * u), mix(t.fill, t.bg, 0.75), t.ink, { name: `Shot ${i + 1} duration`, anchor: 'left' });
  });
}

/** 3. Beat sheet: frames across the top, a row table (action / dialogue / sound / camera) beneath. */
export function j5SbBeats(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 4 * u;
  const y0 = header(c, k, t, m) + 3 * u;
  const S = shots(k).slice(0, 4);
  const n = Math.max(1, S.length), lw = 13 * u, gap = 2 * u;
  const cw = (W - 2 * m - lw - gap * (n - 1)) / n, fh = cw * 9 / 16;
  const x0 = m + lw;
  // timeline ruler
  hr(c, x0, y0 + 1 * u, W - m - x0, mix(t.ink, t.bg, 0.6), Math.max(2, 0.1 * u), 'Timeline');
  S.forEach(([title, , , , , time], i) => {
    const x = x0 + i * (cw + gap);
    vr(c, x, y0, 2 * u, t.fill, Math.max(3, 0.2 * u), `Tick ${i + 1}`);
    T(c, time, x + 1 * u, y0 + 0.3 * u, cw - 2 * u, fz(c, 1.6 * u), t.mut, { name: `Beat ${i + 1} time`, lines: 1, face: t.bf });
    const fy = y0 + 4.4 * u;
    frame(c, x, fy, cw, fh, 'rect', 'none', { name: `Frame ${i + 1}` });
    chip(c, `${i + 1}  ${title ?? ''}`, x + 1 * u, fy + 1 * u, fz(c, 1.6 * u), t.fill, t.onFill, { name: `Beat ${i + 1} tab`, anchor: 'left' });
  });
  const rowsY = y0 + 4.4 * u + fh + 3 * u;
  const labels = ['Action', 'Dialogue', 'Sound', 'Camera'];
  const rh = (H - m - rowsY) / labels.length;
  labels.forEach((L0, r) => {
    const y = rowsY + r * rh;
    if (r % 2 === 0) box(c, m, y, W - 2 * m, rh, c.pal.bg2 === c.pal.bg ? c.pal.surface : c.pal.bg2, `Row ${r + 1} band`);
    const rb = r % 2 === 0 ? (c.pal.bg2 === c.pal.bg ? c.pal.surface : c.pal.bg2) : c.pal.bg;
    const rt = th(c, k, rb);
    const lt = T(c, L0, m + 1.4 * u, 0, lw - 2 * u, fz(c, 1.7 * u), rt.acc, { name: `Row ${r + 1} label`, lines: 1, face: rt.lf });
    vmid(lt, y + rh / 2);
    S.forEach((s, i) => {
      const x = x0 + i * (cw + gap);
      const tt = T(c, s[r + 1], x + 0.8 * u, y + 1 * u, cw - 1.6 * u, fz(c, 1.75 * u), rt.ink, { name: `Beat ${i + 1} ${L0.toLowerCase()}`, lines: 3, maxH: rh - 2 * u, face: L0 === 'Dialogue' ? { ...rt.bf, italic: true } : rt.bf });
      vmid(tt, y + rh / 2);
    });
  });
}

/** 4. Comic-style board: one hero panel + three stacked panels, camera-move arrows, captions. */
export function j5SbComic(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 4 * u;
  const y0 = header(c, k, t, m) + 3 * u;
  const S = shots(k).slice(0, 4);
  const capH = 7 * u, gap = 2.4 * u;
  const bigW = (W - 2 * m) * 0.56, sw = W - 2 * m - bigW - gap;
  const avail = H - y0 - m;
  const panels: [number, number, number, number][] = [[m, y0, bigW, avail - capH]];
  const sh = (avail - 2 * gap) / 3 - capH;
  for (let i = 0; i < 3; i++) panels.push([m + bigW + gap, y0 + i * (sh + capH + gap), sw * 0.55, sh]);
  S.forEach(([title, action, cam], i) => {
    const p = panels[i];
    if (!p) return;
    const [x, y, w, h] = p;
    outline(c, x - 0.5 * u, y - 0.5 * u, w + 1 * u, h + 1 * u, t.ink, Math.max(4, 0.25 * u), `Panel ${i + 1} border`);
    frame(c, x, y, w, h, 'rect', 'none', { name: `Frame ${i + 1}` });
    const num = chip(c, String(i + 1), x + 1.2 * u, y + 1.2 * u, fz(c, 2 * u), t.ink, t.bg, { name: `Panel ${i + 1} number`, anchor: 'left' });
    void num;
    const mv = (cam ?? '').toLowerCase();
    const ax = x + w * 0.25, ay = y + h * 0.75, L0 = w * 0.5;
    if (/pan|track|dolly|push|zoom|tilt/.test(mv)) {
      const vertical = /tilt/.test(mv);
      arrow(c, vertical ? x + w * 0.85 : ax, vertical ? y + h * 0.7 : ay, vertical ? x + w * 0.85 : ax + L0, vertical ? y + h * 0.3 : ay, t.fill, Math.max(5, 0.4 * u), { name: `Panel ${i + 1} camera move`, dash: [1.4 * u, 0.8 * u] });
    }
    if (i === 0) {
      vs(c, x, w, y + h + 1 * u, y + h + capH, [
        { s: `${title ?? ''} — ${action ?? ''}`, size: fz(c, 1.9 * u), color: t.ink, face: t.bf, name: `Panel ${i + 1} caption`, lines: 1 },
        { s: cam, size: fz(c, 1.7 * u), color: t.acc, face: t.lf, name: `Panel ${i + 1} camera`, lines: 1, gap: 0.3 },
      ], { anchor: 'top' });
    } else {
      const nx = x + w + 2 * u, nw = W - m - nx;
      vs(c, nx, nw, y, y + h + capH, [
        { s: title, size: fz(c, 2 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: `Panel ${i + 1} title`, lines: 1 },
        { s: action, size: fz(c, 1.75 * u), color: t.mut, face: t.bf, name: `Panel ${i + 1} action`, lines: 4, gap: 0.4 },
        { s: cam, size: fz(c, 1.6 * u), color: t.acc, face: t.lf, name: `Panel ${i + 1} camera`, lines: 1, gap: 0.8 },
        (kk: number) => rules(c, nx, 0, nw, 2, 3 * u * kk, mix(t.ink, t.bg, 0.75), `Panel ${i + 1} note line`),
      ], { anchor: 'top' });
    }
  });
}

void [r2];
