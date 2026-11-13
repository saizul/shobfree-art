/**
 * W5-I comics: original strips and pages with our own cast (w5i-kit `figure()`), speech / thought / shout bubbles
 * and caption boxes over simple drawn scenery. Panel script (one string per panel in copy.items):
 *   "scene; A:mood[:up]; B:mood; A>speech; B?thought; A!shout; #caption"
 * scenes: class | sky | lab | park | home | space | night | plain | stage. Cast from labels.a / labels.b
 * ("skin,hair,shirt,style[,kind]"; kind kid | robot | cat | owl).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { figure, bubble, caption, who, faces, bold, T, vmid, bot, lab, mix, read, withAlpha, circ, poly, inkOn, contrast, type Mood, type Who, type Faces } from './w5i-kit.ts';

interface PanelSpec { scene: string; cast: { id: 'A' | 'B'; mood: Mood; arm?: 'up' | 'point' }[]; lines: { who: 'A' | 'B'; kind: 'say' | 'think' | 'shout'; s: string }[]; cap?: string }
function parse(s: string): PanelSpec {
  const parts = s.split(';').map((x) => x.trim()).filter(Boolean);
  const p: PanelSpec = { scene: 'plain', cast: [], lines: [] };
  for (const t of parts) {
    if (t.startsWith('#')) p.cap = t.slice(1).trim();
    else if (/^[AB]:/.test(t)) { const [id, mood, arm] = t.split(':'); p.cast.push({ id: id as 'A' | 'B', mood: (mood || 'happy') as Mood, ...(arm ? { arm: arm as 'up' } : {}) }); }
    else if (/^[AB][>?!]/.test(t)) p.lines.push({ who: t[0] as 'A' | 'B', kind: t[1] === '>' ? 'say' : t[1] === '?' ? 'think' : 'shout', s: t.slice(2).trim() });
    else p.scene = t;
  }
  return p;
}

interface Th { ink: string; paper: string; acc: string; acc2: string; f: Faces; bubbleFace: Face; size: number }
function theme(c: Ctx, k: Copy, size: number): Th {
  const f = faces(c, k);
  const p = c.pal;
  return { ink: '#161616', paper: p.dark ? p.bg : '#ffffff', acc: p.accent, acc2: p.accent2, f, bubbleFace: k.labels?.bf ? f.bf : bold(f.bf, 700), size };
}

/** Draw scenery inside a panel box (behind everything). */
function scenery(c: Ctx, x: number, y: number, w: number, h: number, scene: string, t: Th) {
  const u = c.u;
  const p = c.pal;
  const R = (xx: number, yy: number, ww: number, hh: number, fill: string, name: string, extra = {}) => c.rect(x + xx, y + yy, ww, hh, fill, name, extra);
  switch (scene) {
    case 'class': {
      R(0, 0, w, h, '#f4ecd8', 'Wall');
      R(w * 0.08, h * 0.08, w * 0.84, h * 0.36, '#7a5230', 'Board frame', { radius: 0.4 * u });
      R(w * 0.1, h * 0.1, w * 0.8, h * 0.32, '#1f4d3a', 'Chalkboard');
      c.path(x + w * 0.16, y + h * 0.16, w * 0.3, h * 0.12, `M0 ${(h * 0.08).toFixed(1)}C${(w * 0.08).toFixed(1)} 0 ${(w * 0.16).toFixed(1)} ${(h * 0.12).toFixed(1)} ${(w * 0.3).toFixed(1)} ${(h * 0.03).toFixed(1)}`, { t: 'none' }, 'Chalk scribble', { stroke: { c: withAlpha('#ffffff', 0.55), w: Math.max(2, 0.25 * u), cap: 'round' } });
      R(0, h * 0.86, w, h * 0.14, '#c9a27a', 'Floor');
      break;
    }
    case 'sky': case 'park': {
      c.rect(x, y, w, h, { t: 'linear', angle: 180, stops: [{ o: 0, c: '#9fd8ff' }, { o: 1, c: '#e3f5ff' }] }, 'Sky');
      c.circle(x + w * 0.84, y + h * 0.16, Math.min(w, h) * 0.08, '#ffd54a', 'Sun');
      const cl = (cx: number, cy: number, s: number) => c.path(x + cx - s, y + cy - s * 0.5, s * 2, s, circ(s * 0.6, s * 0.6, s * 0.38) + circ(s, s * 0.45, s * 0.45) + circ(s * 1.4, s * 0.62, s * 0.34), '#ffffff', 'Cloud');
      cl(w * 0.2, h * 0.14, Math.min(w, h) * 0.1);
      c.path(x, y + h * 0.7, w, h * 0.3, `M0 ${(h * 0.08).toFixed(1)}Q${(w * 0.5).toFixed(1)} ${(-h * 0.06).toFixed(1)} ${w.toFixed(1)} ${(h * 0.08).toFixed(1)}V${(h * 0.3).toFixed(1)}H0Z`, '#7cc36b', 'Grass');
      if (scene === 'park') {
        R(w * 0.06, h * 0.42, w * 0.05, h * 0.34, '#7a5230', 'Tree trunk');
        c.circle(x + w * 0.085, y + h * 0.38, Math.min(w, h) * 0.14, '#3f9a4a', 'Tree canopy');
        R(w * 0.6, h * 0.72, w * 0.34, h * 0.03, '#a0662f', 'Bench seat');
        R(w * 0.62, h * 0.75, w * 0.02, h * 0.08, '#6b4423', 'Bench leg');
        R(w * 0.9, h * 0.75, w * 0.02, h * 0.08, '#6b4423', 'Bench leg');
      }
      break;
    }
    case 'lab': {
      R(0, 0, w, h, '#e7f3f1', 'Lab wall');
      for (let i = 0; i < 3; i++) R(w * 0.06, h * (0.12 + i * 0.012), w * 0.38, h * 0.012, i === 1 ? mix('#94b8b2', '#ffffff', 0.3) : '#94b8b2', 'Shelf');
      const fl = (fx: number, fh: number, col: string) => {
        const fw = fh * 0.7;
        c.path(x + fx, y + h * 0.12 - fh, fw, fh, poly([[0.36 * fw, 0], [0.64 * fw, 0], [0.64 * fw, 0.3 * fh], [fw, fh], [0, fh], [0.36 * fw, 0.3 * fh]]), withAlpha(col, 0.85), 'Flask');
      };
      fl(w * 0.1, h * 0.1, p.accent2); fl(w * 0.22, h * 0.08, p.accent); fl(w * 0.32, h * 0.1, '#7dd3fc');
      R(0, h * 0.84, w, h * 0.16, '#5b6b73', 'Lab bench');
      R(0, h * 0.84, w, h * 0.02, '#3c474d', 'Bench edge');
      break;
    }
    case 'home': {
      R(0, 0, w, h, '#fdf1e6', 'Wall');
      for (let i = 0; i < 8; i++) R((w / 8) * i, 0, w / 16, h * 0.82, withAlpha(p.accent2, 0.18), 'Wallpaper stripe');
      R(w * 0.62, h * 0.1, w * 0.28, h * 0.3, '#ffffff', 'Window frame', { stroke: { c: '#8a6a4a', w: Math.max(2, 0.3 * u) } });
      R(w * 0.64, h * 0.12, w * 0.24, h * 0.26, '#bfe6ff', 'Window glass');
      R(0, h * 0.82, w, h * 0.18, '#d9b38c', 'Floor');
      break;
    }
    case 'space': case 'night': {
      R(0, 0, w, h, scene === 'space' ? '#141b3d' : '#1d2b4f', 'Night sky');
      let d = '';
      for (let i = 0; i < 26; i++) { const sx = c.r() * w, sy = c.r() * h * 0.7, r = Math.min(w, h) * (0.004 + c.r() * 0.006); d += circ(sx, sy, r); }
      c.path(x, y, w, h, d, '#ffffff', 'Stars', { opacity: 0.85 });
      if (scene === 'space') { c.circle(x + w * 0.82, y + h * 0.2, Math.min(w, h) * 0.1, p.accent2, 'Planet'); c.ellipse(x + w * 0.82 - Math.min(w, h) * 0.17, y + h * 0.2 - Math.min(w, h) * 0.025, Math.min(w, h) * 0.34, Math.min(w, h) * 0.05, { t: 'none' }, 'Planet ring', { stroke: { c: '#ffffff', w: Math.max(2, 0.3 * u) } }); }
      else c.path(x + w * 0.78, y + h * 0.08, Math.min(w, h) * 0.14, Math.min(w, h) * 0.14, circ(Math.min(w, h) * 0.07, Math.min(w, h) * 0.07, Math.min(w, h) * 0.07), '#fff3c4', 'Moon');
      R(0, h * 0.85, w, h * 0.15, scene === 'space' ? '#4b4f6b' : '#20402f', 'Ground');
      break;
    }
    case 'stage': {
      R(0, 0, w, h, '#3b0d1a', 'Stage back');
      R(0, 0, w * 0.14, h, '#9f1239', 'Curtain');
      R(w * 0.86, 0, w * 0.14, h, '#9f1239', 'Curtain');
      c.ellipse(x + w * 0.2, y + h * 0.55, w * 0.6, h * 0.5, withAlpha('#fff7d6', 0.25), 'Spotlight');
      R(0, h * 0.86, w, h * 0.14, '#7a4a28', 'Stage floor');
      break;
    }
    default: {
      R(0, 0, w, h, mix(p.accent2, '#ffffff', 0.72), 'Panel tint');
      let d = '';
      const cx = w / 2, cy = h * 0.45, n = 18;
      const edge = (a: number): [number, number] => { const dx = Math.cos(a), dy = Math.sin(a); const tx = dx > 0 ? (w - cx) / dx : dx < 0 ? -cx / dx : Infinity; const ty = dy > 0 ? (h - cy) / dy : dy < 0 ? -cy / dy : Infinity; const tt = Math.min(tx, ty); return [cx + dx * tt, cy + dy * tt]; };
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = a + (Math.PI / n) * 0.5; d += poly([[cx, cy], edge(a), edge(b)]); }
      c.path(x, y, w, h, d, withAlpha('#ffffff', 0.5), 'Speed rays');
    }
  }
}

/** One panel: scenery, cast, bubbles, caption, border. */
function drawPanel(c: Ctx, x: number, y: number, w: number, h: number, spec: string, cast: Record<'A' | 'B', Who>, t: Th, o: { figH?: number; size?: number } = {}) {
  const u = c.u;
  const P = parse(spec);
  scenery(c, x, y, w, h, P.scene, t);
  const pad = Math.min(w, h) * 0.05;
  let top = y + pad;
  const size = o.size ?? t.size;
  if (P.cap) { const cp = caption(c, x + pad, top, w - 2 * pad, P.cap, size * 0.9, t.f.lf.upper ? { ...t.f.bf, weight: 700 } : bold(t.f.bf), '#fff4b8', '#161616', '#161616'); top = bot(cp[0]!) + pad * 0.6; }
  const two = P.cast.length > 1;
  const fh = Math.min(o.figH ?? h * 0.5, (two ? w * 0.46 : w * 0.7) / 0.8);
  const fw = fh * 0.8;
  const fy = y + h - fh;
  const pos: Record<string, { x: number; flip: boolean }> = {};
  P.cast.forEach((m, i) => {
    const fx = two ? (i === 0 ? x + w * 0.05 : x + w - w * 0.05 - fw) : P.lines.length ? x + w * 0.1 : x + (w - fw) / 2;
    pos[m.id] = { x: fx, flip: two && i === 1 };
  });
  const figs: Obj[][] = [];
  for (const m of P.cast) figs.push(figure(c, pos[m.id]!.x, fy, fh, cast[m.id], m.mood, { flip: pos[m.id]!.flip, ...(m.arm ? { arm: m.arm } : {}), name: m.id === 'A' ? 'Character A' : 'Character B' }));
  // bubbles
  const bTop = top, bBot = fy + fh * 0.06 - pad * 0.4;
  const avail = bBot - bTop;
  const n = P.lines.length;
  const wide = w >= h * 0.85 && n === 2;
  const place = (start: number) => {
  let cur = start;
  P.lines.forEach((l, i) => {
    const sp = pos[l.who] ?? { x: x + w / 2 - fw / 2, flip: false };
    const tx = sp.x + fw / 2 + (sp.flip ? -1 : 1) * fw * 0.08, ty = fy + fh * 0.12;
    let bx: number, by: number, bw: number, bh: number, top = true;
    if (wide) { bw = (w - 3 * pad) / 2; bx = x + pad + i * (bw + pad); by = bTop + (i ? avail * 0.1 : 0); bh = avail * 0.9 - pad * 0.3; }
    else if (n === 1) { bw = w * 0.86; bx = x + (w - bw) / 2 + (sp.x < x + w * 0.3 ? w * 0.04 : -w * 0.04); bx = Math.max(x + pad, Math.min(bx, x + w - pad - bw)); by = bTop; bh = avail; top = false; }
    else {
      bw = w - 2 * pad; bx = x + pad; by = cur; bh = bBot - cur - (n - 1 - i) * size * 3.2;
      if (two) { bw = w * 0.74 - pad; bx = sp.x + fw / 2 < x + w / 2 ? x + pad : x + w - pad - bw; }
    }
    const [, tt] = bubble(c, bx, by, bw, bh, tx, ty, l.s, size, t.bubbleFace, { kind: l.kind, top, name: `${l.who === 'A' ? 'Character A' : 'Character B'} ${l.kind === 'think' ? 'thought' : 'speech'}`, lines: 6 });
    cur = 2 * (tt.y + tt.h / 2) - by + pad * 0.5;
  });
  return cur;
  };
  const before = new Set(c.page.objects), np = c.problems.length;
  const end = place(bTop);
  if (!wide && n > 1 && bBot - end > size * 2.5) { c.page.objects = c.page.objects.filter((o) => before.has(o)); c.problems.length = np; place(bTop + (bBot - end) * 0.7); }
  void figs;
  c.rect(x, y, w, h, { t: 'none' }, 'Panel border', { stroke: { c: t.ink, w: Math.max(3, 0.45 * u), join: 'round' } });
}

const castOf = (c: Ctx, k: Copy): Record<'A' | 'B', Who> => ({ A: who(lab(k, 'a', '1,0,' + c.pal.accent + ',0'), 0, c.pal.accent), B: who(lab(k, 'b', '3,3,' + c.pal.accent2 + ',2'), 1, c.pal.accent2) });

/** Title band (title + byline) across the top; returns its bottom. */
function titleBand(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, size: number, o: { fill?: string; align?: 'left' | 'center' } = {}): number {
  const fill = o.fill ?? c.pal.accent;
  const ink = inkOn(c, fill);
  const ht = T(c, k.head, x + size * 0.5, y + size * 0.35, w - size, size, ink, { name: 'Comic title', face: t.f.hf, lines: 2, align: o.align ?? 'left' });
  let b = bot(ht);
  if (k.sub) { const s = T(c, k.sub, x + size * 0.5, b + size * 0.12, w - size, Math.max(c.minFont, size * 0.36), ink, { name: 'Byline', face: t.f.bf, lines: 1, align: o.align ?? 'left' }); b = bot(s); }
  const band = c.rect(x, y, w, b - y + size * 0.35, fill, 'Title band', { stroke: { c: t.ink, w: Math.max(3, 0.45 * c.u) } });
  c.drop(band); c.page.objects.splice(c.page.objects.indexOf(ht), 0, band);
  return bot(band);
}

/** 2×2 square strip (Instagram) with a title band. */
export function i5ComicGrid(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 2.7 * u);
  c.bg(lab(k, 'page', '#fffdf6'));
  const M = 3.5 * u, g = 2 * u;
  const tb = titleBand(c, k, t, M, M, c.W - 2 * M, 5.2 * u);
  const ps = k.items ?? [];
  const pw = (c.W - 2 * M - g) / 2, ph = (c.H - tb - g - M - g) / 2;
  const cast = castOf(c, k);
  ps.slice(0, 4).forEach((s, i) => drawPanel(c, M + (i % 2) * (pw + g), tb + g + Math.floor(i / 2) * (ph + g), pw, ph, s, cast, t, { figH: ph * 0.42 }));
}

/** Three tall panels in a row under a title band (Instagram). */
export function i5ComicRow(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 2.5 * u);
  c.bg(lab(k, 'page', c.pal.bg));
  const M = 3.5 * u, g = 1.8 * u;
  const tb = titleBand(c, k, t, M, M, c.W - 2 * M, 5.6 * u, { fill: '#ffffff', align: 'center' });
  const ps = k.items ?? [];
  const pw = (c.W - 2 * M - 2 * g) / 3, ph = c.H - tb - g - M;
  const cast = castOf(c, k);
  ps.slice(0, 3).forEach((s, i) => drawPanel(c, M + i * (pw + g), tb + g, pw, ph, s, cast, t, { figH: ph * 0.36 }));
}

/** Single-panel gag cartoon with a caption line under it (Instagram). */
export function i5ComicGag(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 2.7 * u);
  c.bg('#ffffff');
  const M = 6 * u;
  const capT = T(c, k.quote ?? '', M, 0, c.W - 2 * M, 3.2 * u, '#161616', { name: 'Gag caption', face: k.labels?.cf ? { font: k.labels.cf, weight: 400, lineH: 1.25 } : t.f.bf, align: 'center', lines: 3 });
  const sig = T(c, k.brand ?? '', M, 0, c.W - 2 * M, 1.9 * u, '#5b5b5b', { name: 'Signature', face: t.f.bf, align: 'right', lines: 1 });
  sig.y = c.H - M * 0.6 - sig.h;
  capT.y = sig.y - 1.2 * u - capT.h;
  const ph = capT.y - 2.4 * u - M;
  drawPanel(c, M, M, c.W - 2 * M, ph, (k.items ?? [''])[0]!, castOf(c, k), t, { figH: ph * 0.55 });
}

/** A4 page: title header + six panels (2 × 3). */
export function i5ComicPage(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 2.1 * u);
  c.bg(lab(k, 'page', '#fffaf0'));
  const M = 4.5 * u, g = 1.6 * u;
  const tb = titleBand(c, k, t, M, M, c.W - 2 * M, 5 * u, { fill: c.pal.accent });
  const foot = T(c, k.brand ?? '', M, c.H - M - 1.8 * u, c.W - 2 * M, 1.3 * u, '#4b4b4b', { name: 'Footer', face: t.f.bf, align: 'right', lines: 1 });
  const ps = k.items ?? [];
  const pw = (c.W - 2 * M - g) / 2, ph = (foot.y - 1.2 * u - tb - g - 2 * g) / 3;
  const cast = castOf(c, k);
  ps.slice(0, 6).forEach((s, i) => drawPanel(c, M + (i % 2) * (pw + g), tb + g + Math.floor(i / 2) * (ph + g), pw, ph, s, cast, t, { figH: ph * 0.5 }));
}

/** A4: big splash panel with the title lettered on it, then three small panels. */
export function i5ComicSplash(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 2.1 * u);
  c.bg(lab(k, 'page', '#ffffff'));
  const M = 4.5 * u, g = 1.6 * u;
  const ps = k.items ?? [];
  const cast = castOf(c, k);
  const sh = (c.H - 2 * M) * 0.56;
  drawPanel(c, M, M, c.W - 2 * M, sh, ps[0] ?? 'plain', cast, t, { figH: sh * 0.55, size: 2.6 * u });
  // title plate over the splash (bottom-left), drawn after so it sits on top
  const tw = (c.W - 2 * M) * 0.5;
  const ht = T(c, k.head, M + 2.4 * u, 0, tw - 2.4 * u, 4.6 * u, inkOn(c, c.pal.accent), { name: 'Comic title', face: t.f.hf, lines: 2 });
  const plateH = ht.h + 2.4 * u;
  const py = M + sh - plateH - 2 * u;
  c.drop(ht);
  c.rect(M + 1.2 * u, py, tw, plateH, c.pal.accent, 'Title plate', { stroke: { c: t.ink, w: 0.4 * u }, rot: -2 });
  c.add(ht); ht.y = py + 1.2 * u;
  const y2 = M + sh + g;
  const ph = c.H - M - 2.6 * u - y2;
  const pw = (c.W - 2 * M - 2 * g) / 3;
  ps.slice(1, 4).forEach((s, i) => drawPanel(c, M + i * (pw + g), y2, pw, ph, s, cast, t, { figH: ph * 0.42 }));
  T(c, k.brand ?? '', M, c.H - M - 1.6 * u, c.W - 2 * M, 1.3 * u, '#4b4b4b', { name: 'Footer', face: t.f.bf, align: 'right', lines: 1 });
}

/** A4 explainer comic: four wide panels, each with a numbered fact card beside it. */
export function i5ComicExplain(c: Ctx, k: Copy) {
  const u = c.u, t = theme(c, k, 1.9 * u);
  c.bg(c.pal.dark ? '#ffffff' : c.pal.bg);
  const paper = c.pal.dark ? '#ffffff' : c.pal.bg;
  const M = 4.5 * u, g = 1.8 * u;
  const ink = contrast(c.pal.ink, paper) >= 4.6 ? c.pal.ink : '#161616';
  const kick = T(c, k.kicker ?? 'Science explained', M, M, c.W - 2 * M, 1.5 * u, read(c.pal.accent, paper, 4.8), { name: 'Kicker', face: t.f.lf, lines: 1 });
  const ht = T(c, k.head, M, bot(kick) + 0.6 * u, c.W - 2 * M, 4.4 * u, ink, { name: 'Comic title', face: t.f.hf, lines: 2 });
  let y = bot(ht) + 2 * u;
  const ps = k.items ?? [], facts = k.labels?.facts?.split('|') ?? [];
  const n = Math.min(4, ps.length);
  const foot = T(c, k.brand ?? '', M, c.H - M - 1.6 * u, c.W - 2 * M, 1.3 * u, ink, { name: 'Footer', face: t.f.bf, align: 'right', lines: 1 });
  const ph = (foot.y - 1.2 * u - y - g * (n - 1)) / n;
  const pw = (c.W - 2 * M - g) * 0.64, fw = c.W - 2 * M - g - pw;
  const cast = castOf(c, k);
  for (let i = 0; i < n; i++) {
    const left = i % 2 === 0;
    const px = left ? M : M + fw + g, fx = left ? M + pw + g : M;
    drawPanel(c, px, y, pw, ph, ps[i]!, cast, t, { figH: ph * 0.62 });
    const fill = i % 2 ? c.pal.accent2 : c.pal.accent;
    c.rect(fx, y, fw, ph, fill, 'Fact card', { radius: 1.6 * u, stroke: { c: t.ink, w: 0.35 * u } });
    const fi = inkOn(c, fill);
    const nt = T(c, String(i + 1).padStart(2, '0'), fx + 1.8 * u, y + 1.4 * u, fw - 3.6 * u, 4.2 * u, fi, { name: 'Fact number', face: t.f.hf, lines: 1 });
    T(c, facts[i] ?? '', fx + 1.8 * u, bot(nt) + 0.8 * u, fw - 3.6 * u, 2.7 * u, fi, { name: `Fact ${i + 1}`, face: t.f.bf, maxH: y + ph - bot(nt) - 2.4 * u, lineH: 1.4 });
    y += ph + g;
  }
  void vmid;
}
