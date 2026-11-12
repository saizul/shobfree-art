/** W4-F wide + tall screen layouts: web banners / covers, YouTube thumbnails, decks, podcast covers, roll-ups, infographics. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy, Slide } from '../copy.ts';
import * as A from '../art.ts';
import * as K from './w4f-kit.ts';
import { illo } from './w4f-art.ts';
import { withAlpha, mix } from '../color.ts';

const art = (k: Copy, d: string) => k.labels?.art ?? d;

/* W1. Banner / cover: diagonal colour field with art on the right, text + CTA left. */
export function f4Banner(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 6 * u;
  c.bg(pal.bg);
  const sx = W * 0.56;
  c.path(sx, 0, W - sx, H, K.pp([[W * 0.06, 0], [W - sx, 0], [W - sx, H], [0, H]]), pal.accent, 'Colour field');
  c.path(sx, 0, W - sx, H, K.scatter(W - sx, H, c.r, 18, 3 * u), withAlpha(pal.onAccent, 0.14), 'Shapes');
  illo(c, art(k, 'plus'), { x: sx + W * 0.08, y: H * 0.08, w: W - sx - W * 0.1, h: H * 0.84 }, { bg: 'disc', bgCol: withAlpha(pal.onAccent, 0.16), main: pal.onAccent, second: pal.accent2, ink: pal.onAccent });
  K.heads(c, k, { x: M, y: M, w: sx - M - 2 * u, h: H - 2 * M - (k.brand ? 6 * u : 0) }, { head: 10 * u, sub: 3.6 * u, anchor: 'middle', headLines: 3, subLines: 2, gap: 2 });
  if (k.brand) K.foot(c, k, H - M - 3 * u, { x1: sx - 2 * u, noRight: true, size: 3 * u });
}

/* W2. YouTube thumbnail: huge outlined two-line title, art bubble, episode badge and arrow. */
export function f4Thumb(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 5 * u;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.rays(W, H, 24, W * 0.72, H * 0.5), withAlpha(pal.accent2, 0.12), 'Rays');
  const left = k.labels?.side === 'left';
  const ab = left ? { x: M, y: H * 0.1, w: W * 0.4, h: H * 0.8 } : { x: W * 0.56, y: H * 0.08, w: W * 0.42, h: H * 0.84 };
  illo(c, art(k, 'gamepad'), ab, { bg: 'disc', bgCol: withAlpha(pal.accent, 0.25) });
  const tx = left ? W * 0.44 : M, tw = W * 0.54;
  const face = K.hf(k) ?? K.FACES.anton;
  const lines = (k.head ?? '').split('/').map((s) => s.trim()).filter(Boolean).slice(0, 3);
  const res = c.fitStack((s) => lines.map((l, i) => {
    const t = c.text(l, { x: tx, y: 0, w: tw, size: 22 * u * s, role: 'head', name: 'Title line', color: i === 1 ? pal.accent : pal.ink, maxLines: 1, face, upper: true });
    t.stroke = { c: K.on(i === 1 ? pal.accent : pal.ink) === '#ffffff' ? '#111111' : '#ffffff', w: 1.2 * u, join: 'round' };
    t.shadow = { c: withAlpha('#000000', 0.35), x: 0, y: 0.8 * u, blur: 1.2 * u };
    return t;
  }), { y0: M + 9 * u, y1: H - M - 4 * u, gap: () => 0.5 * u, anchor: 'middle' });
  void res;
  if (k.kicker) K.pill(c, k.kicker, { x: tx, y: M, size: 4.4 * u, bg: pal.accent, color: pal.onAccent, name: 'Badge', radius: 1 * u });
  if (k.labels?.arrow !== 'none') c.path(left ? W * 0.36 : W * 0.5, H * 0.66, 12 * u, 12 * u, K.thick([[1 * u, 1 * u], [10 * u, 10 * u]], 2.2 * u) + K.pp([[10.5 * u, 3 * u], [11 * u, 11 * u], [3 * u, 10.5 * u]]), pal.accent2, 'Arrow', { rot: left ? 0 : -90 });
}

/* W3. Versus thumbnail / cover: diagonal split, two names, VS disc. labels.left / labels.right */
export function f4Versus(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 5 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.pp([[W * 0.56, 0], [W, 0], [W, H], [W * 0.44, H]]), pal.accent2, 'Right field');
  c.path(0, 0, W, H, K.stripesD(W, H, 6 * u, 1.2 * u), withAlpha('#000000', 0.06), 'Stripes');
  const face = K.hf(k) ?? K.FACES.anton;
  const L = k.labels?.left ?? 'Team A', R = k.labels?.right ?? 'Team B';
  const st = (s: string, x: number, col: string, al: 'left' | 'right') => { const t = c.text(s, { x, y: 0, w: W * 0.4, size: 15 * u, role: 'head', name: 'Side name', color: K.on(col), maxLines: 2, face, upper: true, align: al }); K.vc(t, H * 0.52); return t; };
  st(L, M, pal.accent, 'left'); st(R, W - M - W * 0.4, pal.accent2, 'right');
  c.circle(W / 2, H / 2, 13 * u, pal.ink, 'VS disc', { stroke: { c: '#ffffff', w: 1 * u } });
  K.vc(c.text('VS', { x: W / 2 - 12 * u, y: 0, w: 24 * u, size: 11 * u, role: 'head', name: 'Versus', color: K.on(pal.ink), align: 'center', maxLines: 1, face }), H / 2);
  if (k.kicker) K.pill(c, k.kicker, { x: W / 2, y: M, size: 4 * u, bg: pal.ink, color: K.on(pal.ink), anchor: 'center', name: 'Badge', radius: 1 * u });
  if (k.sub) K.pill(c, k.sub, { x: W / 2, y: H - M - 9 * u, size: 3.6 * u, bg: '#ffffff', color: '#111111', anchor: 'center', name: 'Subtitle', radius: 1 * u });
}

/* W4. Deck: multi-slide presentation (title, agenda, bullets, stats, quote, split, end) with a consistent art system. */
export function f4Deck(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  const slides: Slide[] = k.slides ?? [];
  const face = K.hf(k);
  const chrome = (n: number) => {
    c.rect(M, H - 6 * u, W - 2 * M, 0.15 * u, withAlpha(pal.ink, 0.2), 'Footer rule');
    c.text(k.brand ?? '', { x: M, y: H - 5 * u, w: W * 0.5, size: 2.2 * u, role: 'label', name: 'Deck brand', color: pal.muted, maxLines: 1 });
    c.text(String(n).padStart(2, '0'), { x: W - M - 10 * u, y: H - 5 * u, w: 10 * u, size: 2.2 * u, role: 'num', name: 'Slide number', color: pal.muted, align: 'right', maxLines: 1 });
  };
  slides.forEach((s, i) => {
    if (i > 0) c.newPage(s.head.slice(0, 40));
    else c.page.name = s.head.slice(0, 40);
    const n = i + 1;
    switch (s.kind) {
      case 'title': {
        c.bg(pal.accent);
        c.path(W * 0.52, 0, W * 0.48, H, K.pp([[W * 0.1, 0], [W * 0.48, 0], [W * 0.48, H], [0, H]]), withAlpha(pal.onAccent, 0.1), 'Panel');
        illo(c, art(k, 'cap'), { x: W * 0.6, y: H * 0.15, w: W * 0.34, h: H * 0.7 }, { bg: 'disc', bgCol: withAlpha(pal.onAccent, 0.15), main: pal.onAccent, second: pal.accent2, ink: pal.onAccent });
        K.stack(c, M, W * 0.5, M, H - M - 6 * u, [
          { s: k.kicker, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
          { s: s.head, size: 11 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Title', face },
          { s: s.sub, size: 3.4 * u, color: pal.onAccent, lines: 3, name: 'Subtitle' },
        ], { anchor: 'middle', gap: 2 * u });
        c.text(k.brand ?? '', { x: M, y: H - M - 2 * u, w: W * 0.4, size: 2.4 * u, role: 'label', name: 'Deck brand', color: pal.onAccent, maxLines: 1 });
        break;
      }
      case 'agenda': {
        c.bg(pal.bg);
        c.rect(0, 0, W * 0.34, H, pal.bg2, 'Side panel');
        K.stack(c, M, W * 0.34 - 2 * M, M, H - M - 8 * u, [{ s: s.head, size: 8 * u, role: 'head', color: pal.ink, lines: 3, name: 'Slide title', face }, { s: s.sub, size: 3 * u, color: pal.muted, lines: 4, name: 'Slide subtitle' }], { anchor: 'middle', gap: 2 * u });
        const items = (s.items ?? []).slice(0, 6);
        const rh = (H - 2 * M - 8 * u) / Math.max(items.length, 1);
        items.forEach((it, j) => {
          const y = M + j * rh;
          c.text(String(j + 1).padStart(2, '0'), { x: W * 0.4, y: y + rh / 2 - 4 * u, w: 12 * u, size: 6 * u, role: 'num', name: 'Agenda number', color: pal.accent, maxLines: 1 });
          K.vc(c.text(it, { x: W * 0.4 + 14 * u, y: 0, w: W * 0.6 - M - 14 * u, size: 3.8 * u, role: 'head', weight: 600, name: 'Agenda item', color: pal.ink, maxLines: 2 }), y + rh / 2);
          if (j < items.length - 1) c.rect(W * 0.4, y + rh - 0.1 * u, W * 0.6 - M, 0.15 * u, pal.deco, 'Divider');
        });
        chrome(n);
        break;
      }
      case 'bullets': case 'split': {
        c.bg(pal.bg);
        const split = s.kind === 'split';
        if (split) illo(c, k.labels?.[`art${n}`] ?? art(k, 'book'), { x: W * 0.56, y: M, w: W * 0.44 - M, h: H - 2 * M - 6 * u }, { bg: 'rounded' });
        const tw = split ? W * 0.48 : W - 2 * M;
        const hb = K.stack(c, M, tw, M, M + 26 * u, [{ s: s.head, size: 7 * u, role: 'head', color: pal.ink, lines: 2, name: 'Slide title', face }, { s: s.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Slide subtitle' }], { gap: 1.4 * u });
        const items = (s.items ?? []).slice(0, 6);
        const cols = !split && items.length > 3 ? 2 : 1;
        const cw = (tw - (cols - 1) * 4 * u) / cols, y0 = hb.bottom + 5 * u, rh = (H - 10 * u - y0) / Math.ceil(items.length / cols);
        items.forEach((it, j) => {
          const x = M + (j % cols) * (cw + 4 * u), y = y0 + Math.floor(j / cols) * rh;
          const [a, b] = K.parts(it);
          c.rect(x, y, 1 * u, Math.min(rh - 3 * u, 12 * u), j % 2 ? pal.accent2 : pal.accent, 'Bullet bar', { radius: 0.5 * u });
          K.stack(c, x + 3.5 * u, cw - 4 * u, y, y + rh - 2 * u, [{ s: a, size: 3.6 * u, role: 'head', color: pal.ink, lines: 2, name: 'Point', weight: 700 }, { s: b, size: 2.8 * u, color: pal.ink, lines: 3, name: 'Point detail' }], { gap: 0.6 * u });
        });
        chrome(n);
        break;
      }
      case 'stats': {
        c.bg(pal.bg2);
        const hb = K.stack(c, M, W - 2 * M, M, M + 24 * u, [{ s: s.head, size: 7 * u, role: 'head', color: pal.ink, lines: 2, name: 'Slide title', face }, { s: s.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Slide subtitle' }], { gap: 1.4 * u });
        const st = (s.stats ?? []).slice(0, 4);
        const g = 3 * u, cw = (W - 2 * M - (st.length - 1) * g) / Math.max(st.length, 1), y0 = hb.bottom + 6 * u, ch = H - 12 * u - y0;
        st.forEach((x, j) => {
          const cx = M + j * (cw + g);
          c.rect(cx, y0, cw, ch, j === 0 ? pal.accent : pal.surface, 'Stat card', { radius: 2 * u });
          K.stack(c, cx + 3 * u, cw - 6 * u, y0 + 3 * u, y0 + ch - 3 * u, [{ s: x.v, size: 11 * u, role: 'num', color: j === 0 ? pal.onAccent : pal.accent, lines: 1, name: 'Stat value' }, { s: x.l, size: 3 * u, color: j === 0 ? pal.onAccent : pal.ink, lines: 3, name: 'Stat label' }], { anchor: 'bottom', gap: 1 * u });
        });
        chrome(n);
        break;
      }
      case 'quote': {
        const qb = pal.dark ? pal.bg : pal.ink;
        c.bg(qb);
        const fg = K.on(qb), qa = K.contrast(pal.accent, qb) >= 3.2 ? pal.accent : fg;
        c.path(M, M, 16 * u, 13 * u, A.quoteMarks(16 * u, 13 * u), qa, 'Quote marks');
        K.stack(c, M + 4 * u, W * 0.78, M + 16 * u, H - M - 6 * u, [{ s: s.head, size: 6.4 * u, role: 'head', color: fg, lines: 5, name: 'Quote', face: face ?? K.FACES.playfair }, { s: s.sub, size: 2.8 * u, role: 'label', color: qa, lines: 2, name: 'Attribution' }], { anchor: 'middle', gap: 3 * u });
        break;
      }
      default: {
        c.bg(pal.accent);
        K.stack(c, M, W - 2 * M, M, H - M, [
          { s: s.head, size: 12 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Closing title', face },
          { s: s.sub, size: 3.4 * u, color: pal.onAccent, lines: 3, name: 'Closing subtitle' },
          { s: (s.items ?? []).join('   ·   '), size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 2, name: 'Contacts' },
        ], { align: 'center', anchor: 'middle', gap: 3 * u });
      }
    }
  });
}

/* W5. Podcast cover: big art disc, stacked show title, host line, episode tag. */
export function f4Podcast(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  c.path(0, H * 0.55, W, H * 0.45, K.waveTop(W, H * 0.45, 3 * u, 1.5), pal.accent, 'Wave field');
  illo(c, art(k, 'mic'), { x: W * 0.5, y: M, w: W * 0.46, h: H * 0.5 }, { bg: 'disc' });
  K.stack(c, M, W * 0.44, M, H * 0.5, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 12 * u, role: 'head', color: pal.ink, lines: 3, name: 'Show title', face: K.hf(k) },
  ], { anchor: 'middle', gap: 2 * u });
  K.stack(c, M, W - 2 * M, H * 0.64, H - M - 2 * u, [
    { s: k.sub, size: 4.4 * u, role: 'head', color: pal.onAccent, lines: 3, name: 'Tagline', weight: 600 },
    { s: k.name, size: 3.2 * u, color: pal.onAccent, lines: 2, name: 'Hosts' },
  ], { anchor: 'middle', gap: 2 * u });
  if (k.labels?.ep) K.pill(c, k.labels.ep, { x: W - M, y: H * 0.56 + 4 * u, size: 3 * u, bg: pal.ink, color: K.on(pal.ink), anchor: 'right', name: 'Episode tag' });
}

/* W6. Roll-up banner: brand top, headline, art, icon list, CTA + contacts bottom. */
export function f4Rollup(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 9 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.06, pal.accent, 'Top band');
  K.vc(c.text(k.brand ?? '', { x: M, y: 0, w: W - 2 * M, size: 6 * u, role: 'label', name: 'Brand', color: pal.onAccent, align: 'center', maxLines: 1 }), H * 0.03);
  K.stack(c, M, W - 2 * M, H * 0.08, H * 0.3, [
    { s: k.kicker, size: 5 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 16 * u, role: 'head', color: pal.ink, lines: 4, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 5 * u, color: pal.muted, lines: 3, name: 'Subheading' },
  ], { align: 'center', anchor: 'middle', gap: 3 * u });
  illo(c, art(k, 'plus'), { x: W * 0.1, y: H * 0.31, w: W * 0.8, h: H * 0.24 }, { bg: 'disc' });
  const items = (k.items ?? []).slice(0, 5), icons = k.icons ?? [];
  const y0 = H * 0.58, rh = (H * 0.24) / Math.max(items.length, 1);
  items.forEach((it, i) => {
    const y = y0 + i * rh;
    c.rect(M, y, W - 2 * M, rh - 3 * u, pal.surface, 'Feature row', { radius: 3 * u });
    c.circle(M + 10 * u, y + (rh - 3 * u) / 2, 6.5 * u, pal.accent, 'Feature disc');
    c.icon(icons[i] ?? 'lucide:check', M + 5.5 * u, y + (rh - 3 * u) / 2 - 4.5 * u, 9 * u, pal.onAccent, 'Feature icon');
    K.vc(c.text(it, { x: M + 21 * u, y: 0, w: W - 2 * M - 24 * u, size: 5 * u, role: 'head', weight: 600, name: 'Feature', color: pal.ink, maxLines: 2 }), y + (rh - 3 * u) / 2);
  });
  if (k.cta) K.pill(c, k.cta, { x: W / 2, y: H * 0.84, size: 6 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' });
  c.rect(0, H * 0.9, W, H * 0.1, pal.ink, 'Bottom band');
  K.stack(c, M, W - 2 * M, H * 0.9, H, [{ s: [k.web, k.phone].filter(Boolean).join('  ·  '), size: 5 * u, role: 'label', color: K.on(pal.ink), lines: 2, name: 'Contacts' }, { s: k.place, size: 4.2 * u, color: K.on(pal.ink), lines: 2, name: 'Address' }], { align: 'center', anchor: 'middle', gap: 1 * u });
}

/* W7. Infographic: header with art, numbered steps on a winding path, stat row, source footer. items "title|text"; stats */
export function f4Infographic(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal, M = 7 * u;
  c.bg(pal.bg);
  const hh = H * 0.24;
  c.rect(0, 0, W, hh, pal.accent, 'Header');
  illo(c, art(k, 'leaf'), { x: W * 0.62, y: hh * 0.12, w: W * 0.34, h: hh * 0.76 }, { bg: 'disc', bgCol: withAlpha(pal.onAccent, 0.15), main: pal.onAccent, second: pal.accent2, ink: pal.onAccent });
  K.stack(c, M, W * 0.56, M, hh - 4 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 8.4 * u, role: 'head', color: pal.onAccent, lines: 4, name: 'Headline', face: K.hf(k) },
    { s: k.sub, size: 3 * u, color: pal.onAccent, lines: 3, name: 'Subheading' },
  ], { anchor: 'middle', gap: 1.6 * u });
  const steps = K.rows(k).slice(0, 6);
  const st = (k.stats ?? []).slice(0, 3);
  const y0 = hh + 8 * u, y1 = H - (st.length ? 40 : 14) * u;
  const rh = (y1 - y0) / Math.max(steps.length, 1);
  c.rect(W / 2 - 0.4 * u, y0, 0.8 * u, rh * (steps.length - 1) + 2 * u, withAlpha(pal.accent, 0.35), 'Path line');
  steps.forEach(([t, d], i) => {
    const y = y0 + i * rh, left = i % 2 === 0;
    c.circle(W / 2, y + 6 * u, 6 * u, i % 2 ? pal.accent2 : pal.accent, 'Step disc', { stroke: { c: pal.bg, w: 1 * u } });
    K.vc(c.text(String(i + 1), { x: W / 2 - 5 * u, y: 0, w: 10 * u, size: 5 * u, role: 'num', name: 'Step number', color: K.on(i % 2 ? pal.accent2 : pal.accent), align: 'center', maxLines: 1 }), y + 6 * u);
    const bx = left ? M : W / 2 + 10 * u, bw = W / 2 - 10 * u - M;
    K.stack(c, bx, bw, y, y + rh - 3 * u, [{ s: t, size: 5.2 * u, role: 'head', color: pal.ink, lines: 2, name: 'Step title', weight: 700 }, { s: d, size: 3.8 * u, color: pal.muted, lines: 4, name: 'Step text' }], { align: left ? 'right' : 'left', gap: 1 * u });
  });
  if (st.length) {
    const sy = H - 36 * u, g = 3 * u, sw = (W - 2 * M - (st.length - 1) * g) / st.length;
    st.forEach((s, i) => {
      const x = M + i * (sw + g);
      c.rect(x, sy, sw, 22 * u, pal.surface, 'Stat tile', { radius: 2 * u });
      K.stack(c, x + 2 * u, sw - 4 * u, sy, sy + 22 * u, [{ s: s.v, size: 7 * u, role: 'num', color: pal.accent, lines: 1, name: 'Stat value' }, { s: s.l, size: 2.6 * u, color: pal.ink, lines: 2, name: 'Stat label' }], { align: 'center', anchor: 'middle', gap: 0.6 * u });
    });
  }
  K.foot(c, k, H - M - 1 * u, { center: true });
}
