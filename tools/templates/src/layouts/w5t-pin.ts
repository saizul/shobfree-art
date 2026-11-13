/**
 * W5-T Pinterest pins (1000 × 1500): slanted photo + numbered list, stacked photos with torn note, step ladder,
 * recipe card with info chips, arch quote, printable checklist card. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, hr, vr, on, lab, mix, read, contrast, vmid, bot, frame, hintOf, items, onColor, checkbox, r2, type Th,
} from './w5t-kit.ts';

const best = (bg: string) => onColor(bg, '#ffffff', '#111111');
const ic = (c: Ctx, ref: string | undefined, x: number, y: number, s: number, col: string) => (ref ? c.icon(ref.includes(':') ? ref : `lucide:${ref}`, x, y, s, col, 'Icon') : null);
/** Website / handle pill at the bottom centre. */
function urlPill(c: Ctx, t: Th, k: Copy, y: number, fill = t.fill) {
  const s = k.web ?? k.handle;
  if (!s) return;
  const u = c.u;
  const tt = T(c, s, 0, y, c.W, 2.4 * u, best(fill), { name: 'Website', face: t.lf, lines: 1, align: 'center' });
  c.hug(tt, 6 * u);
  tt.x = r2((c.W - tt.w) / 2);
  box(c, tt.x - 1 * u, y - 1.2 * u, tt.w + 2 * u, tt.h + 2.4 * u, fill, 'Website pill', (tt.h + 2.4 * u) / 2);
  c.front(tt);
}

/* 1 — slanted photo + title band + numbered list */
export function t5PinSlant(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  const ph = H * 0.48, sl = 8 * u;
  frame(c, 0, 0, W, ph, `M0 0H1V${r2((ph - sl) / ph)}L0 1Z`, hintOf(k, 0), { name: 'Pin photo' });
  const by = ph - sl * 0.6;
  c.path(0, by - 6 * u, W, 24 * u, `M0 ${8 * u}L${W} 0V${16 * u}L0 ${24 * u}Z`, t.fill, 'Title band');
  const kt = T(c, k.kicker, M, by + 4.4 * u, W * 0.7, 2.6 * u, t.onFill, { name: 'Kicker', face: t.lf, lines: 1 });
  kt.rot = -4.5; c.overlapOk.add(kt.id);
  let y = by + 20 * u;
  const hd = vs(c, M, W - 2 * M, y, y + 26 * u, [{ s: k.head, size: 7.4 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 3 }]);
  y = hd.bottom + 3 * u;
  const it = (k.items ?? []).slice(0, 5);
  const yEnd = H - 12 * u;
  const rh = (yEnd - y) / Math.max(1, it.length);
  it.forEach((s, i) => {
    const yy = y + i * rh;
    const nt = T(c, String(i + 1).padStart(2, '0'), M, yy, 9 * u, Math.min(4.6 * u, rh * 0.6), t.acc, { name: 'Number', face: t.nf, lines: 1 });
    vmid(nt, yy + rh / 2);
    const lt = T(c, s, M + 10 * u, yy, W - 2 * M - 10 * u, 3.2 * u, t.ink, { name: 'List item', face: t.bf, lines: 2 });
    vmid(lt, yy + rh / 2);
    if (i < it.length - 1) hr(c, M + 10 * u, yy + rh, W - 2 * M - 10 * u, mix(t.ink, t.bg, 0.85), Math.max(2, 0.2 * u), 'List rule');
  });
  urlPill(c, t, k, H - 7 * u);
}

/* 2 — two stacked photos with a torn paper note in the middle */
export function t5PinStack(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  const g = 1.2 * u;
  frame(c, 0, 0, W, H / 2 - g / 2, 'rect', hintOf(k, 0), { name: 'Top photo' });
  frame(c, 0, H / 2 + g / 2, W, H / 2 - g / 2, 'rect', hintOf(k, 1), { name: 'Bottom photo' });
  const nh = 46 * u, ny = H / 2 - nh / 2, nx = M, nw = W - 2 * M;
  let d = `M0 ${2 * u}`;
  for (let i = 0; i <= 30; i++) d += `L${r2((nw * i) / 30)} ${r2(i % 2 ? 0 : 2 * u)}`;
  d += `V${nh - 2 * u}`;
  for (let i = 30; i >= 0; i--) d += `L${r2((nw * i) / 30)} ${r2(i % 2 ? nh : nh - 2 * u)}`;
  const nf = lab(k, 'note', t.surf);
  c.path(nx, ny, nw, nh, d + 'Z', nf, 'Torn note', { shadow: { c: '#0f172a40', x: 0, y: 0.8 * u, blur: 2.4 * u } });
  const ink = contrast(t.ink, nf) >= 5 ? t.ink : best(nf);
  vs(c, nx + 5 * u, nw - 10 * u, ny + 5 * u, ny + nh - 5 * u, [
    { s: k.kicker, size: 2.6 * u, face: t.lf, color: read(t.acc, nf), name: 'Kicker', lines: 1 },
    { s: k.head, size: 8 * u, face: t.hf, color: ink, name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 3 * u, face: t.bf, color: ink, name: 'Subheading', lines: 2, gap: 1.4 },
  ], { anchor: 'middle', align: 'center' });
  const s = k.web ?? k.handle;
  if (s) {
    const tt = T(c, s, 0, H - 8 * u, W, 2.4 * u, '#ffffff', { name: 'Website', face: t.lf, lines: 1, align: 'center' });
    c.hug(tt, 6 * u); tt.x = r2((W - tt.w) / 2);
    box(c, tt.x - 1 * u, tt.y - 1.2 * u, tt.w + 2 * u, tt.h + 2.4 * u, '#111111', 'Website pill', (tt.h + 2.4 * u) / 2);
    c.front(tt);
  }
}

/* 3 — step ladder: numbered circles joined by a line, icons, short tips */
export function t5PinSteps(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  box(c, 0, 0, W, 40 * u, t.fill, 'Header block');
  c.circle(W - 8 * u, 6 * u, 18 * u, mix(t.fill, '#ffffff', 0.15), 'Header circle');
  vs(c, M, W - 2 * M, 6 * u, 36 * u, [
    { s: k.kicker, size: 2.6 * u, face: t.lf, color: t.onFill, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7.4 * u, face: t.hf, color: t.onFill, name: 'Headline', lines: 3, gap: 1 },
  ], { anchor: 'middle' });
  const it = items(k).slice(0, 5); // title|text|icon
  const y0 = 47 * u, yEnd = H - 13 * u;
  const rh = (yEnd - y0) / Math.max(1, it.length);
  const cx = M + 6 * u;
  vr(c, cx, y0 + rh / 2, rh * (it.length - 1), mix(t.fill, t.bg, 0.5), 0.6 * u, 'Step line');
  it.forEach((s, i) => {
    const yy = y0 + i * rh, cy = yy + rh / 2;
    const f = i % 2 ? t.fill2 : t.fill;
    c.circle(cx, cy, 6 * u, f, 'Step circle', { stroke: { c: t.bg, w: 0.8 * u } });
    ic(c, s[2], cx - 3.2 * u, cy - 3.2 * u, 6.4 * u, best(f));
    const card = box(c, cx + 9 * u, yy + 1 * u, W - M - cx - 9 * u, rh - 2 * u, t.surf, 'Step card', 2 * u);
    void card;
    const sInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
    vs(c, cx + 13 * u, W - M - cx - 17 * u, yy + 2.6 * u, yy + rh - 2.6 * u, [
      { s: `${lab(k, 'step', 'Step')} ${i + 1}`, size: 2.3 * u, face: t.lf, color: read(t.acc, t.surf), name: 'Step label', lines: 1 },
      { s: s[0], size: 4 * u, face: t.hf, color: sInk, name: 'Step title', lines: 2, gap: 0.4 },
      { s: s[1], size: 2.7 * u, face: t.bf, color: sInk, name: 'Step text', lines: 3, gap: 0.6 },
    ], { anchor: 'middle' });
  });
  urlPill(c, t, k, H - 7 * u);
}

/* 4 — recipe card: photo, info chips, title, two-column ingredients, button */
export function t5PinRecipe(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  const ph = H * 0.42;
  frame(c, 0, 0, W, ph, 'rect', hintOf(k, 0), { name: 'Recipe photo' });
  const chips = [[lab(k, 'time', '30 min'), 'timer'], [lab(k, 'serves', 'Serves 4'), 'users'], [lab(k, 'level', 'Easy'), 'chef-hat']];
  const cw = (W - 2 * M - 4 * u) / 3, cy = ph - 5 * u;
  chips.forEach(([s, icn], i) => {
    const x = M + i * (cw + 2 * u);
    box(c, x, cy, cw, 10 * u, t.surf, 'Info chip', 5 * u, { shadow: { c: '#0f172a30', x: 0, y: 0.6 * u, blur: 1.8 * u } });
    ic(c, icn, x + 2.6 * u, cy + 2.6 * u, 4.8 * u, read(t.acc, t.surf, 3));
    const tt = T(c, s, x + 8.4 * u, cy, cw - 10 * u, 2.6 * u, contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf), { name: 'Info', face: { ...t.bf, weight: 700 }, lines: 1 });
    vmid(tt, cy + 5 * u);
  });
  let y = cy + 14 * u;
  const hd = vs(c, M, W - 2 * M, y, y + 24 * u, [
    { s: k.kicker, size: 2.4 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 6.6 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 2, gap: 0.6 },
  ]);
  y = hd.bottom + 3 * u;
  T(c, lab(k, 'ing', 'You will need'), M, y, W - 2 * M, 2.4 * u, t.mut, { name: 'Ingredients label', face: t.lf, lines: 1 });
  y += 4.6 * u;
  const ing = k.items ?? [];
  const per = Math.ceil(ing.length / 2), colW = (W - 2 * M - 4 * u) / 2;
  const btnH = 10 * u, yEnd = H - M - btnH - 4 * u;
  const rh = Math.min(6 * u, (yEnd - y) / Math.max(1, per));
  ing.forEach((s, i) => {
    const x = M + Math.floor(i / per) * (colW + 4 * u), yy = y + (i % per) * rh;
    c.circle(x + 1 * u, yy + rh / 2, 0.9 * u, t.fill, 'Bullet');
    const tt = T(c, s, x + 3.4 * u, yy, colW - 3.4 * u, 2.7 * u, t.ink, { name: 'Ingredient', face: t.bf, lines: 1 });
    vmid(tt, yy + rh / 2);
  });
  const by = H - M - btnH;
  box(c, M, by, W - 2 * M, btnH, t.fill, 'Button', btnH / 2);
  const bt = T(c, k.cta ?? 'Get the recipe', M, by, W - 2 * M, 3 * u, t.onFill, { name: 'Button label', face: t.lf, lines: 1, align: 'center' });
  vmid(bt, by + btnH / 2);
}

/* 5 — arch photo + big quote */
export function t5PinQuote(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 10 * u;
  const t = th(c, k);
  box(c, 0, H * 0.62, W, H * 0.38, t.surf, 'Lower panel');
  const aw = W - 2 * M, ah = H * 0.48;
  frame(c, M, 8 * u, aw, ah, 'arch', hintOf(k, 0), { name: 'Arch photo' });
  const qy = 8 * u + ah + 3 * u;
  const qm = T(c, '“', W / 2 - 12 * u, qy - 9 * u, 24 * u, 24 * u, t.acc, { name: 'Quote mark', face: { ...t.hf }, lines: 1, align: 'center' });
  c.overlapOk.add(qm.id);
  const sInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
  vs(c, M, W - 2 * M, qy + 6 * u, H - 13 * u, [
    { s: k.quote, size: 7.2 * u, face: t.hf, color: sInk, name: 'Quote', lines: 6 },
    { s: k.author ? `— ${k.author}` : undefined, size: 2.6 * u, face: t.lf, color: read(t.acc, t.surf), name: 'Author', lines: 1, gap: 2 },
  ], { anchor: 'middle', align: 'center' });
  const s = k.web ?? k.handle;
  if (s) T(c, s, M, H - 8 * u, W - 2 * M, 2.3 * u, contrast(t.mut, t.surf) >= 5 ? t.mut : sInk, { name: 'Website', face: t.bf, lines: 1, align: 'center' });
}

/* 6 — printable checklist card on a coloured ground with sticker title */
export function t5PinChecklist(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 7 * u;
  const t = th(c, k);
  c.bg(t.fill);
  // dotted ground
  for (let i = 0; i < 6; i++) c.circle(W * (0.1 + 0.17 * i), H * 0.04 + (i % 2) * 2 * u, 1 * u, mix(t.fill, '#ffffff', 0.3), 'Dot');
  const cx = M, cyy = 22 * u, cw = W - 2 * M, ch = H - cyy - 14 * u;
  box(c, cx, cyy, cw, ch, '#ffffff', 'Checklist card', 3 * u, { shadow: { c: '#0f172a38', x: 0, y: 1 * u, blur: 3 * u } });
  // sticker title
  const sw = cw * 0.86, sh = 26 * u, sx = (W - sw) / 2, sy = 6 * u;
  box(c, sx, sy, sw, sh, t.fill2, 'Title sticker', 2.4 * u, { rot: -2 });
  const sInk = best(t.fill2);
  const st = vs(c, sx + 4 * u, sw - 8 * u, sy + 2.6 * u, sy + sh - 2.6 * u, [
    { s: k.kicker, size: 2.4 * u, face: t.lf, color: sInk, name: 'Kicker', lines: 1 },
    { s: k.head, size: 6.4 * u, face: t.hf, color: sInk, name: 'Headline', lines: 2, gap: 0.6 },
  ], { anchor: 'middle', align: 'center' });
  void st;
  const it = (k.items ?? []).slice(0, 10);
  const y0 = sy + sh + 5 * u, yEnd = cyy + ch - ((k.web ?? k.handle) ? 30 : 8) * u;
  const rh = (yEnd - y0) / Math.max(1, it.length);
  const ink = '#1f2937';
  it.forEach((s, i) => {
    const yy = y0 + i * rh;
    checkbox(c, cx + 5 * u, yy + rh / 2 - 2 * u, 4 * u, read(t.fill, '#ffffff', 3), i < Number(lab(k, 'done', '0')), lab(k, 'round') === '1');
    const tt = T(c, s, cx + 12 * u, yy, cw - 17 * u, 3 * u, ink, { name: 'Checklist item', face: t.bf, lines: 1 });
    vmid(tt, yy + rh / 2);
    hr(c, cx + 12 * u, yy + rh - 0.4 * u, cw - 17 * u, '#e5e7eb', Math.max(2, 0.2 * u), 'Item rule');
  });
  const s = k.web ?? k.handle;
  if (s) {
    const pf = frame(c, cx + cw - 22 * u, cyy + ch - 26 * u, 18 * u, 18 * u, 'circle', hintOf(k, 0), { name: 'Corner photo' });
    void pf;
    T(c, k.brand ?? '', cx + 5 * u, cyy + ch - 11 * u, cw - 32 * u, 2.4 * u, '#4b5563', { name: 'Brand', face: t.lf, lines: 1 });
    T(c, s, M, H - 9 * u, W - 2 * M, 2.6 * u, best(t.fill), { name: 'Website', face: t.lf, lines: 1, align: 'center' });
  }
}
void on;
