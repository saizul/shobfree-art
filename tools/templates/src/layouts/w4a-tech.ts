/**
 * W4-A technology + science social layouts (device mockups, code cards, changelog, circuits, atom, element tile,
 * space, lab, DNA, data chart). Adapt to square, 4:5, story/pin and 16:9. Original compositions for ShobFree Art.
 */
import type { TextRun } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { iconList, card } from './social3kit.ts';
import {
  fr, zones, tblock, foot, label, pill, K, withAlpha, mix, laptopBox, phoneBox, circuit, atom, ellRing, planetRing, flask, dna, lineChart, stars, gridLines, disc, pp, rrect,
} from './w4a-kit.ts';

const lb = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;
const MONO = { font: 'jetbrains-mono', weight: 400, lineH: 1.55 };

/** Fake UI inside a screen box: header bar, hero block, three cards. */
function screenUI(c: Ctx, x: number, y: number, w: number, h: number, a: string, b: string, name = 'Screen') {
  c.rect(x, y, w, h, lin(150, a, b), `${name} gradient`, { radius: Math.min(w, h) * 0.03 });
  const p = w * 0.07;
  c.rect(x + p, y + p, w * 0.3, h * 0.05, withAlpha('#ffffff', 0.85), `${name} title bar`, { radius: h * 0.025 });
  c.rect(x + w - p - h * 0.07, y + p - h * 0.01, h * 0.07, h * 0.07, withAlpha('#ffffff', 0.6), `${name} avatar`, { radius: h * 0.035 });
  c.rect(x + p, y + p + h * 0.12, w - 2 * p, h * 0.3, withAlpha('#ffffff', 0.22), `${name} hero`, { radius: h * 0.03 });
  c.rect(x + p * 1.6, y + p + h * 0.19, w * 0.4, h * 0.05, withAlpha('#ffffff', 0.9), `${name} hero line`, { radius: h * 0.025 });
  c.rect(x + p * 1.6, y + p + h * 0.27, w * 0.26, h * 0.04, withAlpha('#ffffff', 0.6), `${name} hero line 2`, { radius: h * 0.02 });
  const cw = (w - 2 * p - 2 * p * 0.6) / 3;
  for (let i = 0; i < 3; i++) {
    const cx = x + p + i * (cw + p * 0.6), cy = y + p + h * 0.5;
    c.rect(cx, cy, cw, h * 0.36, withAlpha('#ffffff', 0.9), `${name} card`, { radius: h * 0.03 });
    c.rect(cx + cw * 0.15, cy + h * 0.06, cw * 0.35, cw * 0.35, i === 1 ? b : a, `${name} card icon`, { radius: cw * 0.1, opacity: 0.85 });
    c.rect(cx + cw * 0.15, cy + h * 0.06 + cw * 0.45, cw * 0.7, h * 0.03, withAlpha('#000000', 0.18), `${name} card line`, { radius: h * 0.015 });
  }
}

/** Laptop launch: laptop mockup with a generated UI, headline, feature chips, CTA. */
export function w4aLaptop(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(rad(0.7, 0.2, 1.1, pal.bg2, pal.bg));
  c.path(0, 0, W, H, A.sparkleField(W, H, r, 7, 1.2 * u, 2.6 * u), withAlpha(pal.accent2, 0.5), 'Sparkles');
  const z = zones(c, F.wide ? 0.55 : F.tall ? 0.42 : 0.46, { artFirst: !F.wide ? true : false });
  const a = z.art;
  const lw = Math.min(a.w - 2 * M, (a.h - 4 * u) * 1.55), lh = lw / 1.55, lx = a.x + (a.w - lw) / 2, ly = a.y + (a.h - lh) / 2 + (F.wide ? 0 : 2 * u);
  const L = laptopBox(lw, lh);
  c.ellipse(lx + lw * 0.05, ly + lh * 0.92, lw * 0.9, lh * 0.14, withAlpha('#000000', 0.18), 'Laptop shadow');
  c.path(lx, ly, lw, lh, L.lid, '#1f2430', 'Laptop lid');
  c.path(lx, ly, lw, lh, L.base, '#c9ccd3', 'Laptop base');
  c.path(lx, ly, lw, lh, L.notch, '#9a9ea8', 'Laptop notch');
  screenUI(c, lx + L.screen.x, ly + L.screen.y, L.screen.w, L.screen.h, pal.accent, mix(pal.accent2, pal.accent, 0.3));
  const t = F.wide ? { x: M, y: M, w: W * 0.45 - M, h: H - 2 * M - 6 * u } : { ...z.txt, h: z.txt.h - 6 * u };
  const res = tblock(c, k, t, { kicker: 'pill', head: 7.6 * u, headLines: 3, rows: 'none', sub: 3.2 * u, subLines: 3, anchor: F.wide ? 'middle' : 'top', ctaBg: pal.ink, ctaFg: pal.bg });
  const chips = (k.items ?? []).slice(0, 3);
  if (chips.length && res.bottom + 10 * u < t.y + t.h + 6 * u) K.chips(c, chips, { x: t.x, y: res.bottom + 3 * u, maxW: t.w, size: 2.4 * u * F.ts, bg: pal.surface, color: pal.ink });
  foot(c, k, H - M * 0.8 - 2 * u);
}

/** Color a code line into runs: comments, strings, keywords, numbers. */
function codeRuns(line: string, col: { kw: string; str: string; com: string; num: string }): TextRun[] {
  const out: TextRun[] = [];
  const ci = line.search(/(\/\/|#)/);
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const re = /("[^"]*"|'[^']*'|\b(?:const|let|var|function|return|if|else|for|while|import|from|def|print|class|async|await|new|true|false|None|in|of|SELECT|FROM|WHERE|ORDER|BY)\b|\b\d+(?:\.\d+)?\b)/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push({ text: code.slice(last, m.index) });
    const t = m[0];
    out.push({ text: t, fill: t.startsWith('"') || t.startsWith("'") ? col.str : /^\d/.test(t) ? col.num : col.kw });
    last = m.index + t.length;
  }
  if (last < code.length) out.push({ text: code.slice(last) });
  if (com) out.push({ text: com, fill: col.com });
  return out.length ? out : [{ text: ' ' }];
}

/** Code tip: headline + editor window with syntax-coloured lines (monospace) + takeaway. */
export function w4aCodeCard(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridLines(W, H, 6 * u, 0.12 * u), withAlpha(pal.ink, 0.06), 'Grid');
  const lines = k.items ?? [];
  const t = F.wide ? { x: M, y: M, w: W * 0.4 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.3 : 0.28) };
  const hd = tblock(c, k, t, { kicker: 'pill', head: 7 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: F.wide ? 4 : 2, anchor: F.wide ? 'middle' : 'top' });
  const gut0 = 7 * u, size0 = Math.max(3 * u * F.ts, c.minFont), need = 6 * u + 6 * u + lines.length * size0 * 1.55 + 2 * u;
  const ex = F.wide ? W * 0.43 : M, ew = F.wide ? W - ex - M : W - 2 * M;
  const space0 = F.wide ? M : hd.bottom + 4 * u, space1 = F.wide ? H - M : H - M - (k.note ? 12 : 6) * u;
  const eh = Math.min(space1 - space0, need), ey = F.wide ? (H - eh) / 2 : space0 + Math.min((space1 - space0 - eh) * 0.35, 8 * u);
  void gut0;
  const dark = '#14161f';
  c.rect(ex, ey, ew, eh, dark, 'Editor window', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.3), 0, 1.2 * u, 4 * u) });
  const bar = 6 * u;
  c.rect(ex, ey, ew, bar, '#232634', 'Editor bar', { radius: 2 * u });
  c.rect(ex, ey + bar - 2 * u, ew, 2 * u, '#232634', 'Editor bar base');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => c.circle(ex + 3.5 * u + i * 3 * u, ey + bar / 2, 0.9 * u, col, 'Window dot'));
  label(c, lb(k, 'file', 'main.js'), ex + 14 * u, 0, 2.3 * u, '#c9cdd8', { name: 'File name', role: 'body', w: ew * 0.6 }).y = ey + bar / 2 - 1.5 * u;
  const col = { kw: '#c792ea', str: '#c3e88d', com: '#8a93a8', num: '#f78c6c' };
  const gut = 7 * u, size = Math.max(3 * u * F.ts, c.minFont);
  let y = ey + bar + 3 * u;
  const lh = size * 1.55;
  const room = Math.floor((eh - bar - 6 * u) / lh);
  lines.slice(0, room).forEach((ln, i) => {
    label(c, String(i + 1), ex + 1.5 * u, y, size, '#8a93a8', { w: gut - 3 * u, align: 'right', name: 'Line number', role: 'body' });
    const tt = c.text(ln.replace(/\t/g, '  '), { x: ex + gut, y, w: ew - gut - 3 * u, size, name: 'Code line', color: '#e6e9f2', face: MONO, maxLines: 1, runs: codeRuns(ln, col), lineH: 1.4 });
    y += Math.max(lh, tt.h + 0.4 * u);
  });
  if (k.note) {
    const ny = F.wide ? H - M - 4.6 * u : Math.min(ey + eh + 4 * u, H - M - 4.6 * u);
    const nx = F.wide ? M : M, nw = F.wide ? W * 0.4 - M : W - 2 * M;
    c.icon('lucide:lightbulb', nx, ny + 0.2 * u, 4 * u, pal.accent, 'Tip icon');
    c.text(k.note, { x: nx + 6 * u, y: ny, w: nw - 6 * u, size: 2.9 * u * F.ts, name: 'Takeaway', color: pal.ink, maxLines: 2 });
  }
  if (!F.wide && !k.note) foot(c, k, H - M * 0.7 - 2 * u);
}

/** Phone specs: phone mockup with spec rows (icon, value, label) beside it. */
export function w4aSpecs(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(160, pal.bg, pal.bg2));
  const specs = (k.stats ?? []).slice(0, 4);
  const icons = k.icons ?? ['lucide:battery-full', 'lucide:camera', 'lucide:cpu', 'lucide:smartphone'];
  const head = F.wide ? { x: M, y: M, w: W * 0.36 - M, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.24 : 0.22) };
  const hd = tblock(c, k, head, { kicker: 'text', head: 7 * u, headLines: 2, rows: 'none', sub: 3 * u, subLines: 2, anchor: F.wide ? 'middle' : 'top' });
  const area = F.wide ? { x: W * 0.38, y: M, w: W * 0.62 - M, h: H - 2 * M } : { x: M, y: hd.bottom + 4 * u, w: W - 2 * M, h: H - hd.bottom - 4 * u - M - 6 * u };
  const phH = Math.min(area.h, area.w * 0.95), phW = phH * 0.5;
  const px = area.x + (F.wide ? area.w * 0.04 : area.w * 0.02), py = area.y + (area.h - phH) / 2;
  c.circle(px + phW / 2, py + phH / 2, phH * 0.42, withAlpha(pal.accent, 0.14), 'Glow');
  const P = phoneBox(px, py, phW, phH);
  c.path(px, py, phW, phH, P.body, '#16181f', 'Phone body', { shadow: shadow(withAlpha('#000000', 0.3), 0, u, 4 * u) });
  c.rect(P.screen.x, P.screen.y, P.screen.w, P.screen.h, lin(165, mix(pal.accent, '#000000', 0.45), mix(pal.accent2, '#000000', 0.55)), 'Phone screen', { radius: P.screen.r });
  c.path(px, py, phW, phH, P.notch, '#16181f', 'Phone notch');
  const tm = c.text(lb(k, 'clock', '9:41'), { x: P.screen.x, y: P.screen.y + P.screen.h * 0.18, w: P.screen.w, size: phW * 0.2, role: 'num', name: 'Lock clock', color: '#ffffff', align: 'center', maxLines: 1 });
  void tm;
  const sx = px + phW + 6 * u, sw = area.x + area.w - sx;
  const rh = phH / Math.max(specs.length, 1);
  specs.forEach((s, i) => {
    const y = py + i * rh;
    const ic = Math.min(9 * u, rh * 0.5);
    c.rect(sx, y + (rh - ic) / 2, ic, ic, pal.surface, 'Spec icon tile', { radius: ic * 0.28 });
    c.icon(icons[i] ?? 'lucide:check', sx + ic * 0.2, y + (rh - ic) / 2 + ic * 0.2, ic * 0.6, pal.accent, 'Spec icon');
    const vx = sx + ic + 3 * u;
    const v = c.text(s.v, { x: vx, y: 0, w: sw - ic - 3 * u, size: 5 * u * F.ts, role: 'num', name: 'Spec value', color: pal.ink, maxLines: 1 });
    const l = c.text(s.l, { x: vx, y: 0, w: sw - ic - 3 * u, size: 2.6 * u * F.ts, name: 'Spec label', color: pal.muted, maxLines: 2 });
    const tot = v.h + l.h + 0.4 * u;
    v.y = y + (rh - tot) / 2; l.y = v.y + v.h + 0.4 * u;
  });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x0: M, x1: W * 0.36 } : {});
}

/** Release notes: product + version badge, list of changes with New / Fixed / Improved tags. */
export function w4aRelease(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, F.tall ? 6 : 5).map((s) => { const [t, ...r] = s.split('|'); return { tag: t!, text: r.join('|') }; });
  const tagCol: Record<string, string> = { New: '#15803d', Fixed: '#b91c1c', Improved: '#1d4ed8', Beta: '#7e22ce', Removed: '#4b5563' };
  const leftW = F.wide ? W * 0.38 : W - 2 * M;
  if (F.wide) c.rect(0, 0, W * 0.38 + M * 0.4, H, pal.bg2, 'Side panel');
  const bs = (F.wide ? 22 : 20) * u;
  c.rect(M, M, bs, bs * 0.62, pal.accent, 'Version badge', { radius: 2 * u });
  const vt = c.text(lb(k, 'version', 'v2.0'), { x: M, y: 0, w: bs, size: bs * 0.3, role: 'num', name: 'Version', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.centerY(vt, M + bs * 0.31);
  const hb = F.wide ? { x: M, y: M + bs * 0.62 + 4 * u, w: leftW - M, h: H - 2 * M - bs * 0.62 - 10 * u } : { x: M + bs + 5 * u, y: M, w: W - 2 * M - bs - 5 * u, h: Math.max(bs * 0.62, 22 * u) };
  const hd = tblock(c, k, hb, { kicker: 'text', head: (F.wide ? 7 : 6) * u, headLines: 3, rows: 'none', sub: 2.8 * u, subLines: 2, anchor: 'top' });
  const lx = F.wide ? W * 0.38 + 5 * u : M, lw = F.wide ? W - lx - M : W - 2 * M;
  const ly = F.wide ? M : Math.max(hd.bottom, M + bs * 0.62) + 5 * u, lh = H - ly - M - (F.wide ? 0 : 6 * u);
  const rh = lh / Math.max(items.length, 1);
  items.forEach((it, i) => {
    const y = ly + i * rh;
    if (i) c.rect(lx, y, lw, 0.2 * u, pal.deco, 'Row rule');
    const col = tagCol[it.tag] ?? pal.accent;
    const [pr, pt] = pill(c, it.tag.toUpperCase(), { x: lx, y: y + 2 * u, size: 2.5 * u * F.ts, bg: col, color: '#ffffff', radius: 0.8 * u, name: 'Change tag' });
    const tx = lx + 21 * u * F.ts;
    pr.w = Math.max(pr.w, 18 * u * F.ts); pt.x = lx + (pr.w - pt.w) / 2;
    const tt = c.text(it.text, { x: tx, y: 0, w: lw - (tx - lx), size: 3.6 * u * F.ts, name: 'Change', color: pal.ink, maxLines: 2, maxH: rh - 3 * u });
    tt.y = Math.max(y + 1.6 * u, pr.y + pr.h / 2 - tt.h / 2);
  });
  if (F.wide) foot(c, k, H - M - 2 * u, { x0: M, x1: W * 0.38 - M, noRight: true });
  else foot(c, k, H - M * 0.8 - 2 * u);
}

/** App promo: two tilted phones with UI, rating stars, CTA. */
export function w4aAppPromo(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(150, pal.accent, mix(pal.accent, pal.dark ? '#ffffff' : '#000000', 0.22)));
  const on = pal.onAccent;
  c.path(-10 * u, H * 0.55, W + 20 * u, H * 0.5, A.blob(W + 20 * u, H * 0.5, c.r, 7, 0.15), withAlpha('#ffffff', 0.1), 'Blob');
  const z = zones(c, F.wide ? 0.5 : F.tall ? 0.5 : 0.5, { artFirst: false });
  const a = z.art;
  const phH = Math.min(a.h * 0.95, a.w * 0.9), phW = phH * 0.5;
  [[-1, -8], [1, 6]].forEach(([sd, rot], i) => {
    const cx = a.x + a.w / 2 + sd! * phW * 0.42, py = a.y + (a.h - phH) / 2 + (i ? phH * 0.06 : 0);
    const px = cx - phW / 2;
    const P = phoneBox(px, py, phW, phH);
    c.path(px, py, phW, phH, P.body, '#111318', 'Phone body', { rot: rot!, shadow: shadow(withAlpha('#000000', 0.3), 0, u, 4 * u) });
    c.rect(P.screen.x, P.screen.y, P.screen.w, P.screen.h, i ? '#ffffff' : '#f4f5f8', 'Phone screen', { rot: rot!, radius: P.screen.r });
    const sx = P.screen.x, sy = P.screen.y, sw = P.screen.w, sh = P.screen.h;
    c.rect(sx, sy, sw, sh * 0.32, lin(160, pal.accent, mix(pal.accent2, pal.accent, 0.4)), 'App header', { rot: rot!, radius: P.screen.r });
    for (let j = 0; j < 4; j++) c.rect(sx + sw * 0.1, sy + sh * (0.4 + j * 0.13), sw * 0.8, sh * 0.09, j % 2 ? '#e9ecf3' : withAlpha(pal.accent, 0.16), 'App row', { rot: rot!, radius: sh * 0.02 });
  });
  const t = z.txt;
  const res = tblock(c, k, { ...t, h: t.h - 8 * u }, { kicker: 'pill', kickerBg: on, kickerFg: pal.accent, head: 8 * u, headLines: 3, rows: 'none', sub: 3.2 * u, subLines: 3, ink: on, muted: on, accent: on, mark: pal.accent2, ctaBg: on, ctaFg: pal.accent, anchor: F.wide ? 'middle' : 'top' });
  const sy = Math.min(res.bottom + 3 * u, t.y + t.h - 5 * u);
  c.path(t.x, sy, 5 * 4 * u, 3.4 * u, K.starRow(5, 3.4 * u, 0.6 * u), '#ffd23f', 'Stars');
  label(c, k.note ?? '', t.x + 22 * u, sy, 2.6 * u, on, { name: 'Rating', w: t.w - 22 * u, role: 'body' });
}

/** Circuit board hero: traces, glowing icon disc, headline + checklist (security / AI tips). */
export function w4aCircuit(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(rad(0.5, 0.3, 1, pal.bg2, pal.bg));
  const [tr, pads] = circuit(W, H, r, F.wide ? 16 : 14, 0.55 * u);
  c.path(0, 0, W, H, tr, withAlpha(pal.accent, 0.22), 'Circuit traces');
  c.path(0, 0, W, H, pads, withAlpha(pal.accent, 0.35), 'Circuit pads');
  const R = F.wide ? H * 0.2 : W * (F.tall ? 0.15 : 0.1);
  const cx = F.wide ? W * 0.78 : F.tall ? W / 2 : W - M - R * 1.3, cy = F.wide ? H / 2 : M + R * 1.3;
  c.circle(cx, cy, R * 1.5, withAlpha(pal.accent, 0.1), 'Glow outer');
  c.circle(cx, cy, R * 1.18, withAlpha(pal.accent, 0.18), 'Glow inner');
  c.circle(cx, cy, R, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:shield-check', cx - R * 0.55, cy - R * 0.55, R * 1.1, pal.onAccent, 'Hero icon');
  const items = (k.items ?? []).slice(0, 4).map((x) => ({ icon: 'lucide:circle-check', text: x }));
  const center = F.tall;
  const t = F.wide ? { x: M, y: M, w: W * 0.56 - M, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: cy + R * 1.6, w: W - 2 * M, h: H - cy - R * 1.6 - M - 6 * u } : { x: M, y: M, w: W - 2 * M - R * 2.8, h: H - 2 * M - 6 * u };
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, align: center ? 'center' : 'left', maxLines: 1 }) : null,
    c.text(K.rich(k.head, pal.accent).plain, { x: t.x, y: 0, w: t.w, size: 7.4 * F.ts * u * s, role: 'head', name: 'Headline', color: pal.ink, align: center ? 'center' : 'left', maxLines: 3, ...(K.rich(k.head, pal.accent).runs ? { runs: K.rich(k.head, pal.accent).runs } : {}) }),
  ], { y0: t.y, y1: t.y + (F.wide ? t.h * 0.45 : F.tall ? t.h * 0.4 : Math.max(R * 2.6, H * 0.3)), gap: () => 2 * u, anchor: F.wide ? 'top' : center ? 'top' : 'middle' });
  if (items.length) {
    const lx = F.wide ? t.x : M, lw = F.wide ? t.w : W - 2 * M;
    const ly = Math.max(hd.bottom, F.wide || F.tall ? 0 : cy + R * 1.5) + 4 * u;
    const lc = card(c, lx, ly, lw, 10, withAlpha(pal.surface, 0.92), 'List card', 2);
    const li = iconList(c, items, { x: lx + 4 * u, y: ly + 4 * u, w: lw - 8 * u, size: 3.2 * u * F.ts, color: pal.ink, iconColor: pal.accent, gap: 2 * u * F.ts });
    lc.h = Math.round((li.bottom - ly + 2 * u) * 100) / 100;
    const maxB = H - M - 6 * u;
    if (lc.y + lc.h > maxB) c.problems.push({ id: lc.id, msg: 'list card overflows' });
  }
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: W * 0.56 } : {});
}

/* ---------------- science ---------------- */

/** Atom fact: big atom illustration, "did you know" kicker, giant number, fact. */
export function w4aAtom(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, stars(W, H, r, 30, 0.9 * u), withAlpha(pal.accent2, 0.4), 'Specks');
  const S = F.wide ? H * 0.8 : Math.min(W * 0.78, H * (F.tall ? 0.42 : 0.46));
  const ax = F.wide ? W - M - S : (W - S) / 2, ay = F.wide ? (H - S) / 2 : M;
  const at = atom(S, S, 0.9 * u);
  c.path(ax, ay, S, S, at.orbits, pal.accent, 'Orbits', { opacity: 0.9 });
  c.circle(ax + S / 2, ay + S / 2, S * 0.09, pal.accent2, 'Nucleus');
  c.circle(ax + S / 2 - S * 0.03, ay + S / 2 - S * 0.03, S * 0.03, withAlpha('#ffffff', 0.5), 'Nucleus shine');
  at.electrons.forEach((p) => c.circle(ax + p[0], ay + p[1], S * 0.03, pal.ink, 'Electron'));
  const t = F.wide ? { x: M, y: M, w: W - S - 3 * M, h: H - 2 * M - 6 * u } : { x: M, y: ay + S + 3 * u, w: W - 2 * M, h: H - ay - S - 3 * u - M - 6 * u };
  c.fitStack((s) => [
    c.text(k.kicker ?? 'Did you know?', { x: t.x, y: 0, w: t.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1, align: F.wide ? 'left' : 'center' }),
    k.price ? c.text(k.price, { x: t.x, y: 0, w: t.w, size: 16 * u * s * F.ts, role: 'num', name: 'Big number', color: pal.ink, maxLines: 1, align: F.wide ? 'left' : 'center', lineH: 1 }) : null,
    c.text(k.head, { x: t.x, y: 0, w: t.w, size: 5.4 * u * s * F.ts, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, align: F.wide ? 'left' : 'center' }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3.1 * u * s * F.ts, name: 'Fact', color: pal.muted, maxLines: 4, align: F.wide ? 'left' : 'center' }) : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [1.6 * u * s, 1.4 * u * s, 2 * u * s], anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: W - S - 2 * M } : {});
}

/** Element of the week: periodic tile, neighbours row, facts. */
export function w4aElement(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(lin(180, pal.bg, pal.bg2));
  const T = F.wide ? H * 0.56 : Math.min(W * 0.5, H * (F.tall ? 0.28 : 0.36));
  const tx = F.wide ? M : M, ty = F.wide ? (H - T) / 2 - 4 * u : M + 7 * u;
  label(c, k.kicker ?? 'Element of the week', M, M, 2.8 * u, pal.accent, { name: 'Kicker', w: W - 2 * M });
  c.rect(tx, ty, T, T, pal.accent, 'Element tile', { radius: T * 0.06, shadow: shadow(withAlpha('#000000', 0.2), 0, u, 3 * u) });
  const on = pal.onAccent;
  label(c, lb(k, 'num', '26'), tx + T * 0.08, ty + T * 0.07, T * 0.1, on, { name: 'Atomic number', role: 'num', w: T * 0.4 });
  label(c, lb(k, 'mass', '55.85'), tx + T * 0.5, ty + T * 0.07, T * 0.08, on, { name: 'Atomic mass', role: 'body', w: T * 0.42, align: 'right' });
  const sym = c.text(lb(k, 'sym', 'Fe'), { x: tx, y: 0, w: T, size: T * 0.42, role: 'head', name: 'Symbol', color: on, align: 'center', maxLines: 1, lineH: 1 });
  K.centerY(sym, ty + T * 0.5);
  const nm = c.text(lb(k, 'name', 'Iron'), { x: tx, y: 0, w: T, size: T * 0.1, role: 'label', name: 'Element name', color: on, align: 'center', maxLines: 1 });
  nm.y = ty + T * 0.78;
  // neighbours
  const nb = (k.labels?.row ?? 'Mn|Fe|Co').split('|');
  const ns = T * 0.3, ny = ty + T + 3 * u;
  if (!F.wide) nb.forEach((s, i) => {
    const x = tx + i * (ns + 1.5 * u);
    const cur = s === lb(k, 'sym', 'Fe');
    c.rect(x, ny, ns, ns, cur ? pal.accent : pal.surface, 'Neighbour tile', { radius: ns * 0.1, ...(cur ? {} : { stroke: { c: pal.deco, w: 0.3 * u } }) });
    const tt = c.text(s, { x, y: 0, w: ns, size: ns * 0.4, role: 'head', name: 'Neighbour', color: cur ? on : pal.muted, align: 'center', maxLines: 1 });
    K.centerY(tt, ny + ns / 2);
  });
  const facts = (k.items ?? []).slice(0, 3);
  const t = F.wide ? { x: M + T + 6 * u, y: M + 6 * u, w: W - T - 2 * M - 6 * u, h: H - 2 * M - 12 * u } : F.tall ? { x: M, y: ny + ns + 5 * u, w: W - 2 * M, h: H - ny - ns - 5 * u - M - 6 * u } : { x: tx + T + 5 * u, y: ty, w: W - tx - T - 5 * u - M, h: H - ty - M - 6 * u };
  c.fitStack((s) => [
    c.text(k.head, { x: t.x, y: 0, w: t.w, size: 6.4 * u * s * F.ts, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3 * u * s * F.ts, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
    facts.length ? iconList(c, facts.map((x) => ({ icon: 'lucide:atom', text: x })), { x: t.x, y: 0, w: t.w, size: 2.9 * u * s * F.ts, color: pal.ink, iconColor: pal.accent, gap: 1.4 * u }).objs : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [2 * u * s, 3 * u * s], anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u);
}

/** Sky event: starfield, ringed planet + moon, event title and a times table. */
export function w4aSpace(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c, M = F.M;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, stars(W, H, r, F.tall ? 90 : 70, 0.9 * u), withAlpha('#ffffff', 0.75), 'Stars');
  const S = F.wide ? H * 0.62 : W * (F.tall ? 0.5 : F.port ? 0.4 : 0.34);
  const px = F.wide ? W - M - S * 1.05 : W - S * 0.85, py = F.wide ? H * 0.5 - S / 2 : -S * 0.12 + M;
  const [back, front] = planetRing(S * 1.7, S * 1.7, S * 0.82, S * 0.2, S * 0.07, -0.35);
  c.path(px - S * 0.35, py - S * 0.35, S * 1.7, S * 1.7, back, withAlpha(pal.accent2, 0.85), 'Ring back');
  c.circle(px + S / 2, py + S / 2, S / 2, rad(0.35, 0.3, 0.9, mix(pal.accent, '#ffffff', 0.35), pal.accent), 'Planet');
  c.path(px, py, S, S, A.stripes(S, S, 6, 0.35), withAlpha('#000000', 0.08), 'Planet bands', { mask: { frame: 'circle' } });
  c.path(px - S * 0.35, py - S * 0.35, S * 1.7, S * 1.7, front, pal.accent2, 'Ring front');
  const mr = S * 0.1;
  c.circle(F.wide ? W * 0.5 : M + mr * 2, F.wide ? H * 0.2 : py + S * 0.9, mr, '#e5e7eb', 'Moon');
  // meteor streaks
  for (let i = 0; i < 3; i++) { const x = W * (0.15 + i * 0.22), y = H * (F.wide ? 0.12 : 0.1) + i * 4 * u; c.path(x, y, 18 * u, 6 * u, pp([[0, 0], [18 * u, 5.4 * u], [18 * u, 6 * u], [0, 0.6 * u]]), { t: 'linear', angle: 20, stops: [{ o: 0, c: withAlpha('#ffffff', 0) }, { o: 1, c: withAlpha('#ffffff', 0.85) }] }, 'Meteor'); }
  const rows = (k.items ?? []).slice(0, 4).map((s) => s.split('|'));
  const t = F.wide ? { x: M, y: M, w: W * 0.46 - M, h: H - 2 * M - 6 * u } : { x: M, y: py + S + 6 * u, w: W - 2 * M, h: H - (py + S + 6 * u) - M - 6 * u };
  const res = c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: t.x, y: 0, size: 2.6 * u, bg: pal.accent2, color: pal.onAccent2 ?? pal.bg, name: 'Kicker' }) : null,
    c.text(k.head, { x: t.x, y: 0, w: t.w, size: 8 * u * s * F.ts, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3.1 * u * s * F.ts, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
    rows.length ? card(c, t.x, 0, t.w, rows.length * 7 * u * F.ts + 2 * u, withAlpha('#ffffff', 0.08), 'Times card', 1.6) : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [2 * u * s, 1.8 * u * s, 3 * u * s], anchor: F.wide ? 'middle' : 'top' });
  void res;
  const tc = c.page.objects.find((o) => o.name === 'Times card');
  if (tc) {
    tc.shadow = undefined;
    rows.forEach((rw, i) => {
      const y = tc.y + 1 * u + i * 7 * u * F.ts;
      if (i) c.rect(tc.x + 3 * u, y, tc.w - 6 * u, 0.15 * u, withAlpha('#ffffff', 0.2), 'Times rule');
      const a = label(c, rw[0] ?? '', tc.x + 3 * u, 0, 3 * u * F.ts, pal.muted, { name: 'Time label', role: 'body', w: tc.w * 0.45 });
      K.centerY(a, y + 3.5 * u * F.ts);
      const b = label(c, rw[1] ?? '', tc.x + tc.w * 0.45, 0, 3 * u * F.ts, pal.ink, { name: 'Time value', role: 'label', w: tc.w * 0.55 - 3 * u, align: 'right' });
      K.centerY(b, y + 3.5 * u * F.ts);
    });
  }
  foot(c, k, H - M * 0.8 - 2 * u, F.wide ? { x1: W * 0.5 } : {});
}

/** Home experiment: flask illustration with bubbles, numbered steps, safety note. */
export function w4aLab(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridLines(W, H, 5 * u, 0.1 * u), withAlpha(pal.accent, 0.1), 'Graph paper');
  const steps = (k.items ?? []).slice(0, 4);
  const fw = F.wide ? H * 0.5 : Math.min(W * 0.34, H * 0.3), fh = fw * 1.25;
  const fx = F.wide ? W - M - fw - 6 * u : W - M - fw, fy = F.wide ? (H - fh) / 2 : M + 2 * u;
  c.circle(fx + fw / 2, fy + fh * 0.6, fw * 0.65, pal.deco, 'Flask halo');
  const [glass, liquid] = flask(fw, fh, 0.6);
  c.path(fx, fy, fw, fh, glass, withAlpha('#ffffff', 0.9), 'Flask glass', { stroke: { c: pal.ink, w: 0.6 * u } });
  c.path(fx, fy, fw, fh, liquid, pal.accent, 'Liquid');
  [[0.4, 0.75, 0.05], [0.55, 0.62, 0.035], [0.47, 0.5, 0.025], [0.6, 0.85, 0.03]].forEach(([x, y, s]) => c.circle(fx + fw * x!, fy + fh * y!, fw * s!, withAlpha('#ffffff', 0.7), 'Bubble'));
  [[0.5, -0.12, 0.05], [0.62, -0.25, 0.035], [0.42, -0.32, 0.03]].forEach(([x, y, s]) => c.circle(fx + fw * x!, fy + fh * y! + fh * 0.1, fw * s!, withAlpha(pal.accent, 0.5), 'Rising bubble'));
  const hb = F.wide ? { x: M, y: M, w: W - fw - 3 * M - 6 * u, h: H * 0.34 } : { x: M, y: M, w: W - 2 * M - fw - 4 * u, h: fh + 2 * u };
  const hd = tblock(c, k, hb, { kicker: 'pill', head: 7 * u, headLines: 4, rows: 'none', sub: 2.9 * u, subLines: 3, anchor: F.wide ? 'top' : 'middle' });
  const sy = F.wide ? hd.bottom + 4 * u : Math.max(hd.bottom, fy + fh) + 4 * u, sw = F.wide ? hb.w : W - 2 * M;
  const sh = H - sy - M - (k.note ? 9 : 2) * u;
  const rh = sh / Math.max(steps.length, 1);
  steps.forEach((st, i) => {
    const y = sy + i * rh, R = Math.min(3.6 * u * F.ts, rh * 0.35);
    c.circle(M + R, y + rh / 2, R, pal.accent, 'Step disc');
    const n = c.text(String(i + 1), { x: M, y: 0, w: 2 * R, size: R, role: 'num', name: 'Step number', color: pal.onAccent, align: 'center', maxLines: 1 });
    K.centerY(n, y + rh / 2);
    const t = c.text(st, { x: M + 2 * R + 3 * u, y: 0, w: sw - 2 * R - 3 * u, size: 3.2 * u * F.ts, name: 'Step', color: pal.ink, maxLines: 2, maxH: rh - 1.5 * u });
    K.centerY(t, y + rh / 2);
  });
  if (k.note) {
    c.rect(M, H - M - 6.5 * u, sw, 6.5 * u, pal.bg2, 'Safety band', { radius: 1 * u });
    c.icon('lucide:shield', M + 2 * u, H - M - 5.2 * u, 4 * u, pal.accent, 'Safety icon');
    const nt = c.text(k.note, { x: M + 7.5 * u, y: 0, w: sw - 9.5 * u, size: 2.5 * u, name: 'Safety note', color: pal.ink, maxLines: 1 });
    K.centerY(nt, H - M - 3.25 * u);
  }
}

/** DNA band: helix on one side, headline and icon facts on the other. */
export function w4aHelix(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const bw = F.wide ? W * 0.3 : W * 0.3;
  c.rect(W - bw, 0, bw, H, pal.bg2, 'Helix band');
  const hw = bw * 0.62, hx = W - bw + (bw - hw) / 2;
  const [sa, sb, rungs] = dna(hw, H + 10 * u, F.tall ? 3.2 : 2.2, 1.6 * u);
  c.path(hx, -5 * u, hw, H + 10 * u, rungs, withAlpha(pal.ink, 0.25), 'Base pairs');
  c.path(hx, -5 * u, hw, H + 10 * u, sa, pal.accent, 'Strand A');
  c.path(hx, -5 * u, hw, H + 10 * u, sb, pal.accent2, 'Strand B');
  const facts = (k.items ?? []).slice(0, 3);
  const icons = k.icons ?? ['lucide:dna', 'lucide:microscope', 'lucide:flask-conical'];
  const t = { x: M, y: M, w: W - bw - 2 * M, h: H - 2 * M - 6 * u };
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: t.x, y: 0, w: t.w, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
    c.text(K.rich(k.head, pal.accent).plain, { x: t.x, y: 0, w: t.w, size: 7.4 * u * s * F.ts, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4, ...(K.rich(k.head, pal.accent).runs ? { runs: K.rich(k.head, pal.accent).runs } : {}) }),
    k.sub ? c.text(k.sub, { x: t.x, y: 0, w: t.w, size: 3.1 * u * s * F.ts, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
    facts.length ? iconList(c, facts.map((x, i) => ({ icon: icons[i] ?? 'lucide:dna', text: x })), { x: t.x, y: 0, w: t.w, size: 3 * u * s * F.ts, color: pal.ink, iconColor: pal.accent, gap: 1.8 * u, iconBg: pal.bg2 }).objs : null,
  ], { y0: t.y, y1: t.y + t.h, gap: (s) => [1.6 * u * s, 2 * u * s, 3.6 * u * s], anchor: 'middle' });
  foot(c, k, H - M * 0.8 - 2 * u, { x1: W - bw - M });
}

/** Data chart: headline, line chart with area and gridlines, axis labels, callout, source. */
export function w4aChart(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const vals = (k.labels?.values ?? '0.2,0.3,0.28,0.45,0.5,0.62,0.7,0.86').split(',').map(Number);
  const xl = (k.labels?.x ?? '').split('|').filter(Boolean);
  const hd = tblock(c, k, F.wide ? { x: M, y: M, w: W * 0.36 - M, h: H - 2 * M - 8 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.26 : 0.26) }, { kicker: 'text', head: 6.6 * u, headLines: 3, rows: 'none', sub: 3 * u, subLines: 3, anchor: F.wide ? 'middle' : 'top' });
  const cx = F.wide ? W * 0.4 : M + 6 * u, cy = F.wide ? M + 6 * u : hd.bottom + 8 * u, cw = (F.wide ? W - M - cx : W - M - cx), ch = (F.wide ? H - 2 * M - 14 * u : H - cy - M - 14 * u);
  card(c, cx - 6 * u, cy - 6 * u, cw + 6 * u + 2 * u, ch + 14 * u, pal.surface, 'Chart card', 2);
  for (let i = 0; i <= 4; i++) c.rect(cx, cy + (ch * i) / 4, cw - 2 * u, 0.15 * u, pal.deco, 'Grid line');
  const L = lineChart(cw - 6 * u, ch, vals, 0.9 * u);
  c.path(cx + 2 * u, cy, cw - 6 * u, ch, L.area, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(pal.accent, 0.35) }, { o: 1, c: withAlpha(pal.accent, 0) }] }, 'Area');
  c.path(cx + 2 * u, cy, cw - 6 * u, ch, L.line, pal.accent, 'Line');
  const last = L.pts[L.pts.length - 1]!;
  c.circle(cx + 2 * u + last[0], cy + last[1], 1.6 * u, pal.accent, 'End dot');
  c.circle(cx + 2 * u + last[0], cy + last[1], 0.7 * u, pal.surface, 'End dot core');
  if (k.price) {
    const [pr] = pill(c, k.price, { x: cx + 2 * u + last[0] - 1 * u, y: cy + last[1] + 3 * u, size: 2.6 * u, bg: pal.ink, color: pal.surface, anchor: 'right', name: 'Callout' });
    if (pr.y + pr.h > cy + ch) { /* keep */ }
  }
  xl.forEach((s, i) => {
    const x = cx + 2 * u + (i / Math.max(xl.length - 1, 1)) * (cw - 6 * u);
    label(c, s, x - 8 * u, cy + ch + 2 * u, 2.3 * u, pal.muted, { w: 16 * u, align: 'center', name: 'Axis label', role: 'body' });
  });
  c.text(k.note ?? '', { x: F.wide ? M : M, y: H - M - 2.4 * u, w: F.wide ? W * 0.36 - M : W - 2 * M, size: 2.2 * u, name: 'Source', color: pal.muted, maxLines: 2 });
  void ellRing; void disc; void rrect;
}
