/**
 * W4-A original meme layouts (category `meme`, 1:1 and 16:9). Uses our own mascot "Blip" (w4a-kit) or CC0 object
 * photos only — no real people, no existing meme images. Formats are generic (caption, compare, reaction, text post,
 * expectation/reality, joke chart, starter pack, "nobody:"). Original compositions for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { monogram } from './social3kit.ts';
import { fr, label, K, withAlpha, mix, onColor, blip, type Mood, pp } from './w4a-kit.ts';

const lb = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;
const mood = (k: Copy, key = 'mood', d: Mood = 'happy') => (k.labels?.[key] ?? d) as Mood;
const blipCol = (k: Copy, c: Ctx, key = 'blip') => k.labels?.[key] ?? c.pal.accent2;

/** Art box: photo (labels.photo) or Blip on a soft backdrop. */
function artBox(c: Ctx, k: Copy, x: number, y: number, w: number, h: number, n = 1) {
  const pkey = n === 1 ? 'photo' : `photo${n}`, mkey = n === 1 ? 'mood' : `mood${n}`;
  const p = k.labels?.[pkey];
  if (p) { K.photo(c, p, x, y, w, h, 'none'); return; }
  const bc = k.labels?.[n === 1 ? 'blip' : `blip${n}`] ?? c.pal.accent2;
  c.rect(x, y, w, h, rad(0.5, 0.45, 0.8, mix(bc, '#ffffff', 0.75), mix(bc, '#ffffff', 0.45)), 'Backdrop');
  c.path(x, y, w, h, A.sparkleField(w, h, c.r, 6, Math.min(w, h) * 0.02, Math.min(w, h) * 0.05), withAlpha('#ffffff', 0.7), 'Backdrop sparkles');
  const s = Math.min(w, h) * 0.78;
  blip(c, x + (w - s) / 2, y + (h - s) / 2 + s * 0.04, s, mood(k, mkey), bc);
}

/** Impact-style caption: image fills the frame, uppercase top + bottom captions over dark scrims. */
export function mmCaption(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  c.bg('#111111');
  artBox(c, k, 0, 0, W, H);
  const band = H * 0.3;
  c.rect(0, 0, W, band, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0.85) }, { o: 0.7, c: withAlpha('#000000', 0.55) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Top scrim');
  c.rect(0, H - band, W, band, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 0.3, c: withAlpha('#000000', 0.55) }, { o: 1, c: withAlpha('#000000', 0.85) }] }, 'Bottom scrim');
  const opts = { w: W - 8 * u, size: (W > H * 1.3 ? 9.8 : 8.4) * u, role: 'head' as const, color: '#ffffff', align: 'center' as const, maxLines: 2, upper: true, extra: { stroke: { c: '#000000', w: 0.5 * u } } };
  const t = c.text(k.head, { ...opts, x: 4 * u, y: 3.5 * u, name: 'Top caption', maxH: band - 6 * u });
  void t;
  const b = c.text(k.head2 ?? '', { ...opts, x: 4 * u, y: 0, name: 'Bottom caption', maxH: band - 6 * u });
  b.y = H - 3.5 * u - b.h;
}

/** Caption bar: white bar with the joke on top, image below (modern caption format). */
export function mmTopBar(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg('#ffffff');
  const t0 = c.text(k.head, { x: 5 * u, y: 4 * u, w: W - 10 * u, size: (F.wide ? 4.6 : 5) * u, role: 'body', name: 'Caption', color: '#111111', maxLines: 4, weight: 600 });
  const barH = Math.max(t0.y + t0.h + 4 * u, H * 0.2);
  K.centerY(t0, barH / 2);
  artBox(c, k, 0, barH, W, H - barH);
  if (k.handle) {
    const [r] = K.chips(c, [k.handle], { x: W - 3 * u - 30 * u, y: H - 7 * u, maxW: 30 * u, size: 2.2 * u, bg: withAlpha('#000000', 0.6), color: '#ffffff' });
    void r;
  }
  void pal;
}

/** Two-row compare: a sulking Blip next to the thing we reject, a delighted Blip next to the thing we prefer. */
export function mmCompare(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const [a, b] = k.items ?? ['This', 'That'];
  const rowH = H / 2, artW = F.wide ? W * 0.32 : W * 0.42;
  [[a, mood(k, 'mood', 'meh'), pal.bg2, 'No'], [b, mood(k, 'mood2', 'love'), pal.surface, 'Yes']].forEach(([txt, md, bg, tag], i) => {
    const y = i * rowH;
    c.rect(0, y, artW, rowH, mix(blipCol(k, c), '#ffffff', i ? 0.55 : 0.75), 'Art panel');
    const s = Math.min(artW, rowH) * 0.82;
    blip(c, (artW - s) / 2, y + (rowH - s) / 2 + s * 0.03, s, md as Mood, blipCol(k, c));
    c.rect(artW, y, W - artW, rowH, bg as string, 'Text panel');
    const ic = 7 * u;
    c.circle(artW + 5 * u + ic / 2, y + 6 * u + ic / 2, ic / 2, i ? '#15803d' : '#b91c1c', `${tag} badge`);
    c.icon(i ? 'lucide:check' : 'lucide:x', artW + 5 * u + ic * 0.2, y + 6 * u + ic * 0.2, ic * 0.6, '#ffffff', `${tag} icon`);
    const t = c.text(txt as string, { x: artW + 5 * u, y: 0, w: W - artW - 10 * u, size: (F.wide ? 7.4 : 6) * u, role: 'head', name: i ? 'Preferred' : 'Rejected', color: pal.ink, maxLines: 4, maxH: rowH - 22 * u });
    K.centerY(t, y + rowH / 2 + 3 * u);
  });
  c.rect(0, rowH - 0.3 * u, W, 0.6 * u, pal.ink, 'Divider');
  if (k.handle) label(c, k.handle, W - 36 * u, H - 5 * u, 2.2 * u, pal.muted, { w: 32 * u, align: 'right', name: 'Watermark', role: 'body' });
}

/** Reaction card: "When…" caption and a big Blip reaction. */
export function mmReaction(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal, r } = c;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H, A.confetti(W, H, r, 26, 1.1 * u), withAlpha(pal.accent, 0.25), 'Confetti');
  if (F.wide) {
    const s = H * 0.82;
    c.circle(W - 6 * u - s / 2, H / 2, s * 0.56, withAlpha(blipCol(k, c), 0.25), 'Halo');
    blip(c, W - 6 * u - s, (H - s) / 2, s, mood(k), blipCol(k, c));
    const t = c.text(k.head, { x: 6 * u, y: 0, w: W - s - 16 * u, size: 7.6 * u, role: 'head', name: 'Caption', color: pal.ink, maxLines: 5, maxH: H - 22 * u });
    K.centerY(t, H / 2 - 2 * u);
    if (k.sub) { const s2 = c.text(k.sub, { x: 6 * u, y: t.y + t.h + 2.4 * u, w: W - s - 16 * u, size: 3.2 * u, name: 'Reaction', color: pal.accent, role: 'label', maxLines: 2 }); void s2; }
  } else {
    const t = c.text(k.head, { x: 6 * u, y: 6 * u, w: W - 12 * u, size: 6 * u, role: 'head', name: 'Caption', color: pal.ink, align: 'center', maxLines: 3 });
    const top = t.y + t.h + 2 * u, s = Math.min(W * 0.7, H - top - (k.sub ? 14 : 6) * u);
    c.circle(W / 2, top + s / 2, s * 0.56, withAlpha(blipCol(k, c), 0.25), 'Halo');
    blip(c, (W - s) / 2, top, s, mood(k), blipCol(k, c));
    if (k.sub) { const s2 = c.text(k.sub, { x: 6 * u, y: 0, w: W - 12 * u, size: 3.2 * u, name: 'Reaction', color: pal.accent, role: 'label', align: 'center', maxLines: 1 }); s2.y = H - 6 * u - s2.h; }
  }
  if (k.handle) label(c, k.handle, W - 36 * u, 1.2 * u, 2.2 * u, pal.muted, { w: 32 * u, align: 'right', name: 'Watermark', role: 'body' });
}

/** Text-post screenshot style card (generic, no platform branding). */
export function mmPost(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const cw = F.wide ? W * 0.62 : W - 12 * u, cx = (W - cw) / 2;
  const R = 5 * u, p = 5 * u;
  const name = k.name ?? 'Blip', handle = k.handle ?? '@blip.example';
  const txt = c.text(k.head, { x: cx + p, y: 0, w: cw - 2 * p, size: (F.wide ? 5.4 : 5) * u, role: 'body', name: 'Post text', color: '#0f1419', maxLines: 8, lineH: 1.32 });
  const ch = p + 2 * R + 3 * u + txt.h + 4 * u + 3 * u + 4 * u + 5 * u + p;
  const cy0 = (H - ch) / 2;
  c.rect(cx, cy0, cw, ch, '#ffffff', 'Post card', { radius: 2.4 * u, shadow: shadow(withAlpha('#000000', 0.15), 0, 0.8 * u, 3 * u) });
  c.front(txt);
  monogram(c, name, cx + p + R, cy0 + p + R, R, blipCol(k, c), onColor(blipCol(k, c)));
  const nm = c.text(name, { x: cx + p + 2 * R + 2.4 * u, y: cy0 + p + 0.4 * u, w: cw * 0.6, size: 3 * u, role: 'body', weight: 700, name: 'Display name', color: '#0f1419', maxLines: 1 });
  c.hug(nm);
  c.path(nm.x + nm.w + 1 * u, nm.y + nm.h / 2 - 1.3 * u, 2.6 * u, 2.6 * u, A.circleD(1.3 * u, 1.3 * u, 1.3 * u), pal.accent, 'Badge');
  c.text(handle, { x: cx + p + 2 * R + 2.4 * u, y: nm.y + nm.h + 0.2 * u, w: cw * 0.6, size: 2.6 * u, name: 'Handle', color: '#536471', maxLines: 1 });
  c.icon('lucide:ellipsis', cx + cw - p - 4 * u, cy0 + p + 1 * u, 4 * u, '#536471', 'More');
  txt.y = cy0 + p + 2 * R + 3 * u;
  const my = txt.y + txt.h + 4 * u;
  c.text(lb(k, 'meta', '9:41 PM · Today'), { x: cx + p, y: my, w: cw - 2 * p, size: 2.5 * u, name: 'Meta', color: '#536471', maxLines: 1 });
  c.rect(cx + p, my + 5 * u, cw - 2 * p, 0.15 * u, '#e5e7eb', 'Rule');
  const stats = (k.labels?.stats ?? '128|2.4K|19K').split('|');
  const icons = ['lucide:message-circle', 'lucide:repeat-2', 'lucide:heart', 'lucide:share-2'];
  const iy = my + 7.5 * u, step = (cw - 2 * p) / 4;
  icons.forEach((ic, i) => {
    const x = cx + p + i * step;
    c.icon(ic, x, iy, 3.6 * u, i === 2 ? '#e11d48' : '#536471', 'Action icon');
    if (stats[i]) c.text(stats[i]!, { x: x + 5 * u, y: iy + 0.2 * u, w: step - 6 * u, size: 2.5 * u, name: 'Action count', color: '#536471', maxLines: 1 });
  });
}

/** Expectation vs reality: two labelled panels side by side (stacked on tall). */
export function mmExpect(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const g = 1 * u, pw = (W - g) / 2, top = 0;
  const ph0 = H;
  ['Expectation', 'Reality'].forEach((def, i) => {
    const x = i * (pw + g);
    artBox(c, k, x, top, pw, ph0, i + 1);
    const lab = lb(k, i ? 'right' : 'left', def);
    const [rr] = K.chips(c, [lab.toUpperCase()], { x: x + 3 * u, y: top + 3 * u, maxW: pw - 6 * u, size: 2.8 * u, bg: i ? '#111111' : pal.accent, color: i ? '#ffffff' : pal.onAccent });
    void rr;
    const cap = i ? k.head2 : k.head;
    if (cap) {
      const t = c.text(cap, { x: x + 3 * u, y: 0, w: pw - 6 * u, size: 3.6 * u, role: 'head', name: i ? 'Reality caption' : 'Expectation caption', color: '#ffffff', align: 'center', maxLines: 3, extra: { bgBox: { c: withAlpha('#000000', 0.78), pad: 1.2 * u, radius: 0.8 * u } } });
      t.y = top + ph0 - 4 * u - t.h;
    }
  });
  c.rect(pw, 0, g, H, '#ffffff', 'Gutter');
}

/** Joke chart: donut with labelled slices and a big title. */
export function mmChart(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const st = (k.stats ?? []).slice(0, 5);
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.35), mix(pal.accent2, pal.bg, 0.45), mix(pal.accent, pal.bg, 0.55)];
  const t = c.text(k.head, { x: 6 * u, y: 5 * u, w: W - 12 * u, size: 6 * u, role: 'head', name: 'Title', color: pal.ink, align: F.wide ? 'left' : 'center', maxLines: 2 });
  const D = F.wide ? Math.min(H - t.y - t.h - 10 * u, W * 0.34) : Math.min(W * 0.42, H - t.y - t.h - 14 * u);
  const dx = F.wide ? 8 * u : 5 * u, dy = t.y + t.h + (F.wide ? 5 : 8) * u;
  let a = -90;
  const total = st.reduce((s, x) => s + (parseFloat(x.v) || 0), 0) || 100;
  st.forEach((s, i) => {
    const sweep = ((parseFloat(s.v) || 0) / total) * 360;
    c.path(dx, dy, D, D, K.arcSector(D, D, D * 0.3, a + 0.6, a + sweep - 0.6), cols[i]!, 'Slice');
    a += sweep;
  });
  const lx = dx + D + 5 * u, lw = W - lx - 5 * u, rh = Math.min((D + 8 * u) / st.length, 14 * u), ly = dy + (D - rh * st.length) / 2;
  st.forEach((s, i) => {
    const y = ly + i * rh;
    c.rect(lx, y + rh / 2 - 1.6 * u, 3.2 * u, 3.2 * u, cols[i]!, 'Legend swatch', { radius: 0.6 * u });
    const v = label(c, `${s.v}%`, lx + 5 * u, 0, 3.6 * u, pal.ink, { w: 12 * u, name: 'Legend value', role: 'num' });
    K.centerY(v, y + rh / 2);
    const tt = c.text(s.l, { x: lx + 17 * u, y: 0, w: lw - 17 * u, size: 3.3 * u, name: 'Legend label', color: pal.ink, maxLines: 2, maxH: rh - 0.6 * u });
    K.centerY(tt, y + rh / 2);
  });
  if (k.note) c.text(k.note, { x: 6 * u, y: H - 6 * u, w: W - 12 * u, size: 2.3 * u, name: 'Footnote', color: pal.muted, align: F.wide ? 'left' : 'center', maxLines: 1 });
}

/** Starter pack: title + grid of icon tiles with labels. */
export function mmStarter(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg('#ffffff');
  const items = (k.items ?? []).slice(0, 6).map((s) => { const [ic, ...l] = s.split('|'); return { ic: ic!, l: l.join('|') }; });
  const t = c.text(k.head, { x: 5 * u, y: 4 * u, w: W - 10 * u, size: 5.6 * u, role: 'head', name: 'Title', color: '#111111', align: 'center', maxLines: 2 });
  const gy = t.y + t.h + 4 * u, cols = F.wide ? 3 : 3, rows = Math.ceil(items.length / cols), g = 1.6 * u;
  const gw = W - 8 * u, gh = H - gy - 4 * u, cw = (gw - g * (cols - 1)) / cols, ch = (gh - g * (rows - 1)) / rows;
  const tints = ['#f2f2f2', mix(pal.accent2, '#ffffff', 0.75), mix(pal.accent, '#ffffff', 0.84)];
  items.forEach((it, i) => {
    const x = 4 * u + (i % cols) * (cw + g), y = gy + Math.floor(i / cols) * (ch + g);
    c.rect(x, y, cw, ch, tints[i % 3]!, 'Item tile', { radius: 1.2 * u });
    const s = Math.min(cw, ch) * 0.46;
    c.icon(it.ic, x + (cw - s) / 2, y + ch * 0.12, s, '#1a1a1a', 'Item icon');
    const lt = c.text(it.l, { x: x + 1.6 * u, y: 0, w: cw - 3.2 * u, size: 2.8 * u, role: 'label', name: 'Item label', color: '#111111', align: 'center', maxLines: 2, maxH: ch * 0.3 });
    lt.y = y + ch - 2 * u - lt.h;
  });
}

/** "Nobody:" format: setup lines on the left/top, Blip doing the thing, action caption. */
export function mmNobody(c: Ctx, k: Copy) {
  const F = fr(c), { W, H, u, pal } = c;
  c.bg('#ffffff');
  const lines = k.items ?? ['Nobody:', 'Me at 2 AM:'];
  const tw = F.wide ? W * 0.5 : W - 12 * u;
  let y = 6 * u;
  lines.forEach((ln, i) => {
    const t = c.text(ln, { x: 6 * u, y, w: tw, size: (F.wide ? 6.4 : 5.2) * u, role: 'body', weight: i === lines.length - 1 ? 700 : 400, name: i ? 'Setup line' : 'Nobody line', color: '#111111', maxLines: 2 });
    y = t.y + t.h + 2.4 * u;
  });
  const ax = F.wide ? W * 0.5 + 2 * u : 6 * u, ay = F.wide ? 6 * u : y + 2 * u, aw = F.wide ? W * 0.5 - 8 * u : W - 12 * u, ah = F.wide ? H - 12 * u : H - ay - 6 * u;
  c.rect(ax, ay, aw, ah, lin(160, mix(blipCol(k, c), '#ffffff', 0.7), mix(blipCol(k, c), '#ffffff', 0.4)), 'Scene', { radius: 2 * u });
  if (k.labels?.prop) c.icon(k.labels.prop, ax + aw * 0.06, ay + ah - Math.min(aw, ah) * 0.32, Math.min(aw, ah) * 0.26, withAlpha(pal.ink, 0.75), 'Prop');
  const s = Math.min(aw, ah) * 0.74;
  blip(c, ax + (aw - s) / 2 + aw * 0.08, ay + (ah - s) / 2 + s * 0.05, s, mood(k), blipCol(k, c));
  if (k.sub) {
    const st = c.text(k.sub, { x: ax + 3 * u, y: 0, w: aw - 6 * u, size: 3.4 * u, role: 'label', name: 'Action caption', color: '#ffffff', align: 'center', maxLines: 2, extra: { bgBox: { c: withAlpha('#111111', 0.82), pad: 1.2 * u, radius: 0.8 * u } } });
    st.y = ay + 3 * u;
  }
  if (k.handle) label(c, k.handle, 6 * u, H - 4.6 * u, 2.2 * u, '#555555', { w: 30 * u, name: 'Watermark', role: 'body' });
  void pp;
}
