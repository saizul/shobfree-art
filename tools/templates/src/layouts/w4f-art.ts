/**
 * W4-F illustration scenes: `illo(c, kind, box)` composes original vector art (plus palette colours) inside a box.
 * Helper module: NOT registered in LAYOUTS.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import * as A from '../art.ts';
import * as P2 from './print2-art.ts';
import * as K from './w4f-kit.ts';
import { withAlpha, mix } from '../color.ts';

export type Illo = string;
export interface IlloOpts { bg?: 'disc' | 'blob' | 'none' | 'arch' | 'rounded'; bgCol?: string; main?: string; second?: string; ink?: string }

/** Draw an illustration of `kind` centred in box b. kinds: see switch. `photo:<hint>` places a CC0 photo instead. */
export function illo(c: Ctx, kind: string, b: K.Box, o: IlloOpts = {}) {
  const pal = c.pal, u = c.u;
  const s = Math.min(b.w, b.h), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  const main = o.main ?? pal.accent, second = o.second ?? pal.accent2, ink = o.ink ?? pal.ink;
  const bgCol = o.bgCol ?? pal.deco;
  const bg = o.bg ?? 'disc';
  if (kind.startsWith('photo')) {
    const hint = kind.split(':')[1];
    const frame = bg === 'arch' ? 'arch' : bg === 'disc' ? 'circle' : bg === 'rounded' ? 'rounded' : 'none';
    if (bg === 'disc') c.photo(cx - s / 2, cy - s / 2, s, s, 'circle', undefined, {}, hint);
    else c.photo(b.x, b.y, b.w, b.h, frame, undefined, {}, hint);
    return;
  }
  if (bg === 'disc') c.circle(cx, cy, s * 0.47, bgCol, 'Art backdrop');
  else if (bg === 'blob') c.path(cx - s * 0.5, cy - s * 0.47, s, s * 0.94, A.blob(s, s * 0.94, c.r, 8, 0.16), bgCol, 'Art backdrop');
  else if (bg === 'arch') c.path(b.x, b.y, b.w, b.h, P2.archTop(b.w, b.h), bgCol, 'Art backdrop');
  else if (bg === 'rounded') c.rect(b.x, b.y, b.w, b.h, bgCol, 'Art backdrop', { radius: s * 0.08 });
  const S = s * 0.62; // main object size
  const [x0, y0] = [cx - S / 2, cy - S / 2];
  const kindName = kind.split(':')[0]!;
  switch (kindName) {
    case 'icon': {
      c.icon(kind.slice(5), cx - S * 0.42, cy - S * 0.42, S * 0.84, main, 'Art icon');
      break;
    }
    case 'plus': {
      c.path(x0, y0, S * 0.78, S * 0.78, K.plusD(S * 0.78, S * 0.78), main, 'Medical cross', { shadow: K.soft(c, 0.14, 0.6, 2) });
      c.path(x0 + S * 0.62, y0 - S * 0.04, S * 0.36, S * 0.36, K.plusD(S * 0.36, S * 0.36), second, 'Small cross');
      c.path(b.x + b.w * 0.06, cy + S * 0.2, b.w * 0.88, S * 0.3, K.thick(K.ecgPts(b.w * 0.88, S * 0.3, 2), Math.max(2, s * 0.014)), ink, 'Heartbeat line', { opacity: 0.8 });
      break;
    }
    case 'capsule': {
      const w = S * 0.9, h = S * 0.32;
      const [l, r] = K.capsule(w, h);
      c.path(cx - w / 2, cy - h * 1.2, w, h, l, main, 'Capsule half', { rot: -32 });
      c.path(cx - w / 2, cy - h * 1.2, w, h, r, pal.surface, 'Capsule half', { rot: -32, stroke: { c: main, w: Math.max(2, s * 0.008) } });
      c.path(cx - w * 0.45, cy + h * 0.3, w * 0.8, h * 0.8, K.capsule(w * 0.8, h * 0.8)[0], second, 'Capsule half', { rot: 18 });
      c.path(cx - w * 0.45, cy + h * 0.3, w * 0.8, h * 0.8, K.capsule(w * 0.8, h * 0.8)[1], mix(second, '#ffffff', 0.55), 'Capsule half', { rot: 18 });
      c.path(cx + S * 0.18, cy + S * 0.18, S * 0.28, S * 0.28, K.disc(S * 0.14, S * 0.14, S * 0.14), pal.surface, 'Tablet', { stroke: { c: main, w: Math.max(2, s * 0.008) } });
      c.rect(cx + S * 0.31, cy + S * 0.2, S * 0.02, S * 0.24, main, 'Tablet line', { rot: 45 });
      break;
    }
    case 'heart': {
      c.path(x0, y0, S, S * 0.92, P2.heart(S, S * 0.92), main, 'Heart', { shadow: K.soft(c, 0.14, 0.6, 2) });
      c.path(x0 + S * 0.08, cy - S * 0.12, S * 0.84, S * 0.3, K.thick(K.ecgPts(S * 0.84, S * 0.3, 1), Math.max(2, s * 0.018)), pal.onAccent, 'Heartbeat line');
      break;
    }
    case 'tooth': {
      const w = S * 0.66, h = S * 0.8;
      const d = A.smoothClosed([[w * 0.5, h * 0.1], [w * 0.75, 0], [w * 0.98, h * 0.12], [w * 0.95, h * 0.45], [w * 0.82, h * 0.7], [w * 0.74, h * 0.98], [w * 0.62, h * 0.9], [w * 0.55, h * 0.62], [w * 0.45, h * 0.62], [w * 0.38, h * 0.9], [w * 0.26, h * 0.98], [w * 0.18, h * 0.7], [w * 0.05, h * 0.45], [w * 0.02, h * 0.12], [w * 0.25, 0]]);
      c.path(cx - w / 2, cy - h / 2, w, h, d, pal.surface, 'Tooth', { stroke: { c: main, w: Math.max(3, s * 0.014), join: 'round' } });
      c.path(cx + w * 0.3, cy - h * 0.55, S * 0.24, S * 0.24, A.sparkle(S * 0.24, S * 0.24), second, 'Sparkle');
      c.path(cx - w * 0.75, cy - h * 0.1, S * 0.14, S * 0.14, A.sparkle(S * 0.14, S * 0.14), main, 'Sparkle');
      break;
    }
    case 'cap': {
      const [bd, cr, ts] = K.gradCap(S, S * 0.7);
      c.path(x0, cy - S * 0.38, S, S * 0.7, cr, mix(ink, main, 0.3), 'Cap crown');
      c.path(x0, cy - S * 0.38, S, S * 0.7, bd, ink, 'Cap board');
      c.path(x0, cy - S * 0.38, S, S * 0.7, ts, second, 'Cap tassel');
      c.path(x0 - S * 0.1, y0 - S * 0.05, S * 0.18, S * 0.18, A.sparkle(S * 0.18, S * 0.18), main, 'Sparkle');
      c.path(x0 + S * 0.92, y0 + S * 0.62, S * 0.14, S * 0.14, A.sparkle(S * 0.14, S * 0.14), main, 'Sparkle');
      break;
    }
    case 'book': {
      c.path(x0 - S * 0.05, cy - S * 0.28, S * 1.1, S * 0.6, P2.openBook(S * 1.1, S * 0.6), main, 'Open book', { shadow: K.soft(c, 0.14, 0.6, 2) });
      const pw = S * 0.9, ph = S * 0.1;
      const [bo, wd, ld, er] = K.pencil(pw, ph);
      const px = cx - pw / 2, py = cy + S * 0.38;
      c.path(px, py, pw, ph, bo, second, 'Pencil', { rot: -14 });
      c.path(px, py, pw, ph, wd, '#e9c79a', 'Pencil wood', { rot: -14 });
      c.path(px, py, pw, ph, ld, ink, 'Pencil lead', { rot: -14 });
      c.path(px, py, pw, ph, er, '#f29ca3', 'Pencil eraser', { rot: -14 });
      break;
    }
    case 'abc': {
      const bs = S * 0.42, cols = [main, second, mix(main, second, 0.5)];
      const pos: [number, number, number][] = [[cx - bs * 1.08, cy - bs * 0.05, -6], [cx + bs * 0.06, cy - bs * 0.02, 5], [cx - bs * 0.5, cy - bs * 1.05, -2]];
      ['A', 'B', 'C'].forEach((L, i) => {
        const [x, y, r] = pos[i]!;
        c.rect(x, y, bs, bs, cols[i]!, 'Letter block', { radius: bs * 0.12, rot: r, shadow: K.soft(c, 0.16, 0.6, 1.5) });
        const t = c.text(L, { x, y: 0, w: bs, size: bs * 0.62, role: 'head', name: 'Block letter', color: K.on(cols[i]!), align: 'center', maxLines: 1, extra: { rot: r } });
        K.vc(t, y + bs / 2);
        c.overlapOk.add(t.id);
      });
      break;
    }
    case 'rainbow': {
      const cs = [main, second, mix(main, '#ffffff', 0.45), mix(second, '#ffffff', 0.4)];
      K.rainbow(S * 1.2, S * 0.62, 4, S * 0.01).forEach((d, i) => c.path(cx - S * 0.6, cy - S * 0.36, S * 1.2, S * 0.62, d, cs[i]!, 'Rainbow band'));
      c.path(cx - S * 0.72, cy + S * 0.08, S * 0.5, S * 0.28, K.cloudD(S * 0.5, S * 0.28), '#ffffff', 'Cloud', { shadow: K.soft(c, 0.1, 0.4, 1.5) });
      c.path(cx + S * 0.22, cy + S * 0.1, S * 0.5, S * 0.28, K.cloudD(S * 0.5, S * 0.28), '#ffffff', 'Cloud', { shadow: K.soft(c, 0.1, 0.4, 1.5) });
      break;
    }
    case 'vinyl': {
      const sl = S * 0.86;
      c.rect(cx - sl * 0.82, cy - sl / 2, sl, sl, second, 'Record sleeve', { radius: sl * 0.02, shadow: K.soft(c, 0.2, 0.8, 2) });
      c.path(cx - sl * 0.82 + sl * 0.12, cy - sl * 0.38, sl * 0.76, sl * 0.76, A.ring(sl * 0.76, sl * 0.76, sl * 0.05), mix(second, '#ffffff', 0.35), 'Sleeve ring');
      const [dd, gr, lb] = K.vinyl(sl);
      const vx = cx - sl * 0.25;
      c.path(vx, cy - sl / 2, sl, sl, dd, '#141414', 'Record');
      c.path(vx, cy - sl / 2, sl, sl, gr, '#3a3a3a', 'Record grooves');
      c.path(vx, cy - sl / 2, sl, sl, lb, main, 'Record label');
      break;
    }
    case 'eq': {
      c.path(b.x + b.w * 0.1, cy - S * 0.4, b.w * 0.8, S * 0.8, K.eq(b.w * 0.8, S * 0.8, 14, c.r), lin(0, main, second), 'Equaliser bars');
      break;
    }
    case 'wave': {
      c.path(b.x + b.w * 0.08, cy - S * 0.3, b.w * 0.84, S * 0.6, K.wave(b.w * 0.84, S * 0.6, 24, c.r), lin(0, main, second), 'Sound wave');
      break;
    }
    case 'mic': {
      c.icon('lucide:mic', cx - S * 0.36, cy - S * 0.42, S * 0.72, main, 'Microphone');
      c.path(b.x + b.w * 0.06, cy + S * 0.36, b.w * 0.88, S * 0.16, K.wave(b.w * 0.88, S * 0.16, 30, c.r), second, 'Sound wave');
      break;
    }
    case 'gamepad': {
      const [bo, dp, bt] = K.gamepad(S * 1.1, S * 0.62);
      const gx = cx - S * 0.55, gy = cy - S * 0.28;
      c.path(gx, gy, S * 1.1, S * 0.62, bo, main, 'Controller', { shadow: K.soft(c, 0.22, 0.8, 2) });
      c.path(gx, gy, S * 1.1, S * 0.62, dp, K.on(main, '#ffffff', '#151515'), 'D-pad');
      c.path(gx, gy, S * 1.1, S * 0.62, bt, second, 'Buttons');
      const cell = S * 0.035;
      c.path(cx - S * 0.62, cy - S * 0.62, cell * 7, cell * 6, K.pixels(K.PIX_HEART, cell), second, 'Pixel heart');
      c.path(cx + S * 0.42, cy - S * 0.58, cell * 7, cell * 6, K.pixels(K.PIX_STAR, cell), mix(second, '#ffffff', 0.3), 'Pixel star');
      break;
    }
    case 'trophy': {
      c.path(b.x, b.y, b.w, b.h, K.rays(b.w, b.h, 18, cx - b.x, cy - b.y), withAlpha(second, 0.25), 'Rays');
      c.icon('lucide:trophy', cx - S * 0.4, cy - S * 0.42, S * 0.8, main, 'Trophy');
      break;
    }
    case 'football': case 'basketball': {
      const bs = S * 0.86;
      if (kindName === 'football') { const [bl, pt] = K.football(bs); c.path(cx - bs / 2, cy - bs / 2, bs, bs, bl, '#ffffff', 'Ball', { stroke: { c: ink, w: Math.max(2, s * 0.008) }, shadow: K.soft(c, 0.2, 0.8, 2) }); c.path(cx - bs / 2, cy - bs / 2, bs, bs, pt, '#1d1d1d', 'Ball patches'); }
      else { const [bl, sm] = K.basketball(bs, bs * 0.022); c.path(cx - bs / 2, cy - bs / 2, bs, bs, bl, '#e8742c', 'Ball', { shadow: K.soft(c, 0.2, 0.8, 2) }); c.path(cx - bs / 2, cy - bs / 2, bs, bs, sm, '#2a1608', 'Ball seams', { mask: { frame: 'circle' } }); }
      for (let i = 0; i < 3; i++) c.rect(cx - bs * 0.95, cy - bs * 0.2 + i * bs * 0.2, bs * (0.28 - i * 0.05), Math.max(3, s * 0.016), main, 'Speed line', { radius: s * 0.01 });
      break;
    }
    case 'crest': {
      const [sh, inn] = K.crest(S * 0.78, S * 0.92);
      c.path(cx - S * 0.39, cy - S * 0.46, S * 0.78, S * 0.92, sh, main, 'Crest');
      c.path(cx - S * 0.39, cy - S * 0.46, S * 0.78, S * 0.92, inn, second, 'Crest inner');
      c.icon('lucide:star', cx - S * 0.16, cy - S * 0.2, S * 0.32, K.on(second), 'Crest star');
      break;
    }
    case 'meter': {
      const [tb, fl] = K.meter(S * 0.32, S, 0.68);
      c.path(cx - S * 0.16, cy - S / 2, S * 0.32, S, tb, pal.surface, 'Goal meter', { stroke: { c: ink, w: Math.max(2, s * 0.01) } });
      c.path(cx - S * 0.16, cy - S / 2, S * 0.32, S, fl, main, 'Goal meter fill');
      c.path(cx + S * 0.24, cy - S * 0.3, S * 0.3, S * 0.27, P2.heart(S * 0.3, S * 0.27), second, 'Heart');
      c.path(cx - S * 0.52, cy, S * 0.22, S * 0.2, P2.heart(S * 0.22, S * 0.2), main, 'Heart', { opacity: 0.6 });
      break;
    }
    case 'hands': {
      c.icon('lucide:hand-heart', cx - S * 0.42, cy - S * 0.4, S * 0.84, main, 'Hand with heart');
      c.path(cx + S * 0.26, cy - S * 0.56, S * 0.2, S * 0.18, P2.heart(S * 0.2, S * 0.18), second, 'Heart');
      break;
    }
    case 'mosque': case 'church': case 'temple': case 'faiths': {
      const gw = b.w * 0.9, gh = S * 0.62, gx = cx - gw / 2, gy = cy + S * 0.36;
      c.rect(gx, gy - 1, gw, Math.max(3, s * 0.012), main, 'Horizon');
      if (kindName === 'faiths') {
        const w3 = gw / 3.2;
        c.path(gx + w3 * 0.05, gy - gh * 0.75, w3, gh * 0.75, K.mosque(w3, gh * 0.75), main, 'Mosque silhouette');
        c.path(gx + w3 * 1.1, gy - gh * 0.95, w3, gh * 0.95, K.church(w3, gh * 0.95), main, 'Church silhouette');
        c.path(gx + w3 * 2.15, gy - gh * 0.8, w3, gh * 0.8, K.temple(w3, gh * 0.8), main, 'Temple silhouette');
      } else {
        const fn = kindName === 'mosque' ? K.mosque : kindName === 'church' ? K.church : K.temple;
        const ww = S * 1.05;
        c.path(cx - ww / 2, gy - gh, ww, gh, fn(ww, gh), main, `${kindName[0]!.toUpperCase()}${kindName.slice(1)} silhouette`);
      }
      if (kindName === 'mosque') c.path(cx + S * 0.3, cy - S * 0.55, S * 0.26, S * 0.26, A.crescent(S * 0.26, S * 0.26, 0.4, -20), second, 'Crescent');
      else if (kindName === 'church') c.path(cx + S * 0.3, cy - S * 0.55, S * 0.2, S * 0.2, A.sparkle(S * 0.2, S * 0.2), second, 'Star');
      else if (kindName === 'temple') c.circle(cx + S * 0.38, cy - S * 0.42, S * 0.1, second, 'Sun');
      else c.path(cx + S * 0.3, cy - S * 0.6, S * 0.2, S * 0.2, A.sparkle(S * 0.2, S * 0.2), second, 'Star');
      break;
    }
    case 'lamp': {
      c.path(cx - S * 0.4, cy, S * 0.8, S * 0.36, A.diya(S * 0.8, S * 0.36), main, 'Oil lamp');
      c.path(cx - S * 0.09, cy - S * 0.36, S * 0.18, S * 0.36, A.flame(S * 0.18, S * 0.36), second, 'Flame');
      c.circle(cx, cy - S * 0.16, S * 0.3, rad(0.5, 0.5, 0.5, withAlpha(second, 0.35), withAlpha(second, 0)), 'Glow');
      break;
    }
    case 'candle': {
      const cw = S * 0.22;
      c.rect(cx - cw / 2, cy - S * 0.1, cw, S * 0.56, pal.surface, 'Candle', { radius: cw * 0.1, stroke: { c: main, w: Math.max(2, s * 0.008) } });
      c.path(cx - S * 0.08, cy - S * 0.42, S * 0.16, S * 0.3, A.flame(S * 0.16, S * 0.3), second, 'Flame');
      c.circle(cx, cy - S * 0.27, S * 0.32, rad(0.5, 0.5, 0.5, withAlpha(second, 0.3), withAlpha(second, 0)), 'Glow');
      break;
    }
    case 'leaf': {
      const lw = S * 0.38, lh = S * 0.8;
      c.path(cx - lw / 2, cy - lh * 0.62, lw, lh, K.leaf(lw, lh), main, 'Leaf');
      c.path(cx - lw * 1.2, cy - lh * 0.45, lw * 0.9, lh * 0.8, K.leaf(lw * 0.9, lh * 0.8), second, 'Leaf', { rot: -38 });
      c.path(cx + lw * 0.3, cy - lh * 0.45, lw * 0.9, lh * 0.8, K.leaf(lw * 0.9, lh * 0.8), mix(main, '#ffffff', 0.3), 'Leaf', { rot: 38 });
      break;
    }
    case 'tree': {
      c.path(b.x + b.w * 0.05, cy + S * 0.2, b.w * 0.9, S * 0.3, K.waveTop(b.w * 0.9, S * 0.3, S * 0.04, 1), second, 'Ground', { radius: 0 });
      const [cn, tr] = K.tree(S * 0.8, S * 0.9);
      c.path(cx - S * 0.4, cy - S * 0.62, S * 0.8, S * 0.9, tr, mix(ink, '#7a4b25', 0.6), 'Trunk');
      c.path(cx - S * 0.4, cy - S * 0.62, S * 0.8, S * 0.9, cn, main, 'Canopy');
      break;
    }
    case 'globe': {
      const gs = S * 0.92;
      const [oc, ld] = K.globe(gs);
      c.path(cx - gs / 2, cy - gs / 2, gs, gs, oc, main, 'Globe');
      c.path(cx - gs / 2, cy - gs / 2, gs, gs, ld, second, 'Land');
      const lw = gs * 0.28;
      c.path(cx + gs * 0.26, cy - gs * 0.62, lw, lw * 1.6, K.leaf(lw, lw * 1.6), mix(second, '#2f7d32', 0.5), 'Leaf', { rot: 30 });
      break;
    }
    case 'sunset': {
      const w = b.w * 0.9, h = S * 0.5;
      c.path(cx - w / 2, cy - h * 0.7, w, h, K.sunsetSun(w, h, 5), lin(180, second, main), 'Retro sun');
      const [m1, m2] = A.hills(w, S * 0.3);
      c.path(cx - w / 2, cy - h * 0.7 + h - S * 0.12, w, S * 0.3, m1, mix(ink, main, 0.4), 'Hills');
      c.path(cx - w / 2, cy - h * 0.7 + h - S * 0.12, w, S * 0.3, m2, ink, 'Hills');
      break;
    }
    case 'fan': {
      const w = S * 1.2;
      c.path(cx - w / 2, cy - w * 0.5 + S * 0.2, w, w * 0.5, K.decoFan(w, w * 0.5, 11), main, 'Deco fan');
      break;
    }
    case 'notes': {
      c.icon('tabler:music', cx - S * 0.38, cy - S * 0.4, S * 0.76, main, 'Music note');
      c.icon('mdi:music-note', cx + S * 0.18, cy - S * 0.62, S * 0.32, second, 'Music note');
      break;
    }
    default: {
      c.path(cx - S * 0.3, cy - S * 0.3, S * 0.6, S * 0.6, A.sparkle(S * 0.6, S * 0.6), main, 'Sparkle');
    }
  }
  void u;
}
