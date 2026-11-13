/**
 * W5-P Facebook covers (1640 × 624, u = 6.24 px; event covers 1920 × 1005). Text stays right of the profile-photo
 * corner (bottom-left) and away from the far edges that phones crop.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';
import { branch } from './w4d-kit.ts';

const { lin, rad, mix, withAlpha } = K;

/* F1. Stepped gallery: four photo tiles rising like stairs on the right; brand block in the middle. */
export function p5FbGallery(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c);
  c.bg(pal.bg);
  c.rect(0, 0, W * 0.3, H, pal.bg2, 'Side panel');
  c.path(0, 0, W * 0.3, H, K.dotsD(W * 0.3, H, 4 * u, 0.5 * u), withAlpha(pal.accent, 0.18), 'Dots');
  const hints = K.hints(k);
  const n = 4, g = 1.6 * u, x0 = W * 0.6, tw = (W * 0.97 - x0 - g * (n - 1)) / n;
  for (let i = 0; i < n; i++) {
    const th = H * (0.42 + i * 0.15), y = H - th - H * 0.06 + (i === 3 ? H * 0.02 : 0);
    K.shot(c, x0 + i * (tw + g), Math.max(H * 0.04, y), tw, Math.min(th, H * 0.9), 'rounded', hints[i] ?? hints[0], { name: `Gallery photo ${i + 1}` });
  }
  const tx0 = z.kind === 'fbe' ? W * 0.06 : W * 0.3;
  K.block(c, k, tx0, H * 0.12, x0 - tx0 - 4 * u, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'dm-serif-display', 400), size: 15 * u, cta: [pal.accent, pal.onAccent], meta: K.meta(k, 2) });
}

/* F2. Arch windows: three arch-masked photos on the right half, text block with a thin rule on the left. */
export function p5FbArches(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const hints = K.hints(k);
  const aw = W * 0.13, g = 2 * u, x0 = W * 0.96 - 3 * aw - 2 * g;
  for (let i = 0; i < 3; i++) {
    const ah = H * (i === 1 ? 0.82 : 0.68), y = (H - ah) / 2 + (i === 1 ? 0 : H * 0.05);
    c.rect(x0 + i * (aw + g) - 0.8 * u, y - 0.8 * u, aw + 1.6 * u, ah + 1.6 * u, pal.accent, 'Arch outline', { mask: { frame: 'arch' } });
    K.shot(c, x0 + i * (aw + g), y, aw, ah, 'arch', hints[i] ?? hints[0], { name: `Arch photo ${i + 1}` });
  }
  const tx0 = W * 0.3;
  c.rect(tx0 - 3 * u, H * 0.2, 0.5 * u, H * 0.6, pal.accent, 'Rule');
  K.block(c, k, tx0, H * 0.12, x0 - tx0 - 5 * u, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'playfair-display', 700, { italic: false }), size: 14 * u, meta: K.meta(k, 2), cta: [pal.ink, pal.bg] });
}

/* F3. Local business seal: big round "since" badge, name, services with icons, contact line. */
export function p5FbSeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.stripesD(W, H, 7 * u, 0.6 * u, 0.6), withAlpha(pal.ink, 0.04), 'Pinstripes');
  const R = H * 0.36, cx = W * 0.84, cy = H * 0.5;
  c.circle(cx, cy, R, pal.accent, 'Seal');
  c.path(cx - R, cy - R, 2 * R, 2 * R, K.ringD(R, R, R * 0.9, 0.5 * u) + K.ringD(R, R, R * 0.8, 0.25 * u), withAlpha(pal.onAccent, 0.7), 'Seal rings');
  const top = K.tx(c, K.lab(k, 'since', 'SINCE'), cx - R * 0.6, 0, R * 1.2, 3 * u, pal.onAccent, { name: 'Seal label', role: 'label', align: 'center', lines: 1 });
  const yr = K.tx(c, K.lab(k, 'year', '2014'), cx - R * 0.7, 0, R * 1.4, 13 * u, pal.onAccent, { name: 'Seal year', face: K.hf(k, 'abril-fatface', 400), align: 'center', lines: 1, lineH: 1 });
  K.vc(yr, cy); top.y = yr.y - top.h - 0.5 * u;
  const bot = K.tx(c, K.lab(k, 'town', 'LOCAL'), cx - R * 0.6, yr.y + yr.h + 0.5 * u, R * 1.2, 2.6 * u, pal.onAccent, { name: 'Seal town', role: 'label', align: 'center', lines: 1 });
  void bot;
  const tx0 = W * 0.3, tw = cx - R - tx0 - 5 * u;
  const res = K.block(c, k, tx0, H * 0.08, tw, H * 0.62, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'abril-fatface', 400), size: 15 * u, anchor: 'bottom', lines: 1 });
  const items = (k.items ?? []).slice(0, 4), icons = k.icons ?? [];
  let x = tx0;
  const y = res.bottom + 4 * u;
  items.forEach((it, i) => {
    if (icons[i]) { c.circle(x + 3 * u, y + 3 * u, 3 * u, pal.bg2, 'Service icon disc'); c.icon(icons[i]!, x + 1.2 * u, y + 1.2 * u, 3.6 * u, pal.accent, 'Service icon'); }
    const t = K.tx(c, it, x + 7.4 * u, 0, tw / 2, 2.6 * u, pal.ink, { name: 'Service', lines: 1, weight: 700 });
    K.vc(t, y + 3 * u); c.hug(t, 1);
    x = t.x + t.w + 4 * u;
    if (x > tx0 + tw - 10 * u) x = tx0 + tw; // stop when full
  });
  const m = K.meta(k, 3);
  if (m) K.tx(c, m, tx0, y + 9 * u, tw, 2.6 * u, pal.muted, { name: 'Contact', lines: 1 });
}

/* F4. Event: big date block, title, time & venue, diagonal colour shards (fits fb-cover and fb-event). */
export function p5FbEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c);
  c.bg(pal.bg);
  const sh = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.6)];
  c.path(0, 0, W, H, K.poly([[W * 0.86, 0], [W, 0], [W, H], [W * 0.76, H]]), sh[0]!, 'Shard 1');
  c.path(0, 0, W, H, K.poly([[W * 0.9, 0], [W, 0], [W, H * 0.55]]), sh[1]!, 'Shard 2');
  c.path(0, 0, W, H, K.poly([[W * 0.82, H], [W * 0.9, H * 0.45], [W * 0.98, H]]), sh[2]!, 'Shard 3');
  if (z.kind === 'fbe') c.path(0, 0, W, H, K.poly([[0, H * 0.82], [W * 0.18, H], [0, H]]), sh[1]!, 'Corner shard');
  const fbe = z.kind === 'fbe';
  const dx = fbe ? W * 0.07 : W * 0.3, dw = H * (fbe ? 0.3 : 0.36), dy = (H - dw * 1.15) / 2;
  c.rect(dx, dy, dw, dw * 1.15, pal.ink, 'Date block', { radius: 2 * u, shadow: K.soft(c, 0.25, 2) });
  c.rect(dx, dy, dw, dw * 0.3, pal.accent, 'Date month band', { radius: 2 * u });
  const mo = K.tx(c, K.lab(k, 'month', 'JUN'), dx, 0, dw, dw * 0.17, pal.onAccent, { name: 'Month', align: 'center', face: K.faceOf('anton', 400), lines: 1, lineH: 1 });
  K.vc(mo, dy + dw * 0.15);
  const dd = K.tx(c, K.lab(k, 'day', '14'), dx, 0, dw, dw * 0.58, K.ink(pal.ink), { name: 'Day', align: 'center', face: K.faceOf('anton', 400), lines: 1, lineH: 1 });
  K.vc(dd, dy + dw * 0.72);
  const tx0 = dx + dw + 5 * u, tw = W * 0.76 - tx0;
  K.block(c, k, tx0, H * 0.1, tw, H * 0.9, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'archivo-black', 400), size: (fbe ? 9 : 12) * u, meta: [k.time, k.place].filter(Boolean).join('   ·   '), cta: [pal.accent, pal.onAccent], kickerBg: [pal.ink, K.ink(pal.ink)], lines: 3 });
}

/* F5. Community group: cluster of icon bubbles on the right, group name and a welcome chip. */
export function p5FbCommunity(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.8, 0.5, 0.7, pal.bg2, pal.bg));
  const icons = k.icons ?? ['lucide:users', 'lucide:heart', 'lucide:message-circle', 'lucide:calendar', 'lucide:star', 'lucide:map-pin', 'lucide:camera'];
  const cols = [pal.accent, pal.accent2, pal.ink, mix(pal.accent, pal.accent2, 0.5), mix(pal.accent, '#ffffff', 0.35)];
  const spots: [number, number, number][] = [[0.8, 0.45, 13], [0.68, 0.24, 8], [0.92, 0.2, 7], [0.66, 0.72, 9], [0.9, 0.78, 8.5], [0.78, 0.9, 5], [0.58, 0.48, 5.5]];
  spots.forEach(([fx, fy, r], i) => {
    const col = cols[i % cols.length]!;
    c.circle(W * fx, H * fy, r * u, col, 'Bubble', { stroke: { c: pal.bg, w: 0.8 * u } });
    c.icon(icons[i % icons.length]!, W * fx - r * u * 0.5, H * fy - r * u * 0.5, r * u, K.ink(col), 'Bubble icon');
  });
  const tx0 = W * 0.3;
  K.block(c, k, tx0, H * 0.12, W * 0.52 - tx0 + W * 0.02, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'fredoka', 700), size: 13 * u, cta: [pal.ink, K.ink(pal.ink)], kickerBg: [pal.accent, pal.onAccent], meta: K.meta(k, 1) });
}

/* F6. Promo: slanted colour split, giant percentage, product photo disc and code chip. */
export function p5FbPromo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sx = W * 0.58;
  c.path(0, 0, W, H, K.poly([[sx, 0], [W, 0], [W, H], [sx - W * 0.08, H]]), pal.accent, 'Colour split');
  const R = H * 0.38, cx = W * 0.84, cy = H * 0.5;
  c.circle(cx, cy, R + 1.2 * u, '#ffffff', 'Photo rim');
  K.shot(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', K.lab(k, 'photo'), { name: 'Product photo' });
  const bs = 26 * u, bx = cx - R - bs * 0.55, by = H * 0.08;
  const b2 = K.lab(k, 'badge', pal.accent2);
  c.path(bx, by, bs, bs, K.burstD(bs, bs, 20, 0.84), b2, 'Price burst', { rot: -8 });
  const off = K.tx(c, k.off ?? '30%', bx + bs * 0.12, 0, bs * 0.76, 8 * u, K.ink(b2), { name: 'Discount', align: 'center', face: K.faceOf('anton', 400), lines: 1, lineH: 1 });
  K.vc(off, by + bs * 0.45); off.rot = -8;
  const ofl = K.tx(c, K.lab(k, 'offLabel', 'OFF'), bx + bs * 0.2, off.y + off.h, bs * 0.6, 3 * u, K.ink(b2), { name: 'Off label', role: 'label', align: 'center', lines: 1 }); ofl.rot = -8;
  const tx0 = W * 0.3;
  K.block(c, k, tx0, H * 0.1, sx - tx0 - 12 * u, H * 0.9, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'anton', 400), size: 15 * u, cta: [pal.ink, K.ink(pal.ink)], meta: k.note ? `CODE  ${k.note}` : undefined, lines: 2 });
}

/* F7. Verse / quote: centred serif quote between two drawn leafy branches, attribution and page name. */
export function p5FbVerse(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const leaf = withAlpha(pal.accent, 0.75);
  const b1 = branch([W * 0.22, H * 0.96], [W * 0.28, H * 0.08], W * 0.04, 9, 7 * u, 2.6 * u, 0.5 * u);
  const b2 = branch([W * 0.95, H * 0.96], [W * 0.88, H * 0.06], -W * 0.04, 9, 7 * u, 2.6 * u, 0.5 * u);
  c.path(0, 0, W, H, b1.stem + b1.leaves, leaf, 'Branch left');
  c.path(0, 0, W, H, b2.stem + b2.leaves, leaf, 'Branch right');
  const x0 = W * 0.32, w = W * 0.52;
  c.fitStack((s) => {
    const out = [];
    out.push(K.tx(c, '“', x0, 0, w, 14 * u * s, K.read(pal.accent, pal.bg, 3.1), { name: 'Quote mark', face: K.faceOf('playfair-display', 900), align: 'center', lines: 1, lineH: 0.7 }));
    out.push(K.tx(c, k.quote ?? k.head, x0, 0, w, 10 * u * s, pal.ink, { name: 'Quote', face: K.hf(k, 'dm-serif-display', 400, { italic: true }), align: 'center', lines: 3, lineH: 1.2 }));
    if (k.author) out.push(K.tx(c, k.author, x0, 0, w, Math.max(3.2 * u * s, c.minFont), K.read(pal.accent, pal.bg, 4.6), { name: 'Attribution', role: 'label', align: 'center', lines: 1 }));
    if (k.brand) out.push(K.tx(c, k.brand, x0, 0, w, Math.max(2.8 * u * s, c.minFont), pal.muted, { name: 'Page name', align: 'center', lines: 1 }));
    return out;
  }, { y0: H * 0.1, y1: H * 0.9, gap: (s) => 1.8 * u * s, anchor: 'middle' });
}
