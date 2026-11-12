/** Story layouts (1080 x 1920). Keep the top 12 % and bottom 15 % clear of key text (app UI). */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { pill } from './common.ts';

/** Photo fills the upper part behind a wave; text on the lower part; swipe pill. */
export function storyWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.photo(0, 0, W, H * 0.6, 'rounded', undefined, { mask: { frame: 'rounded' } });
  c.path(0, H * 0.5, W, H * 0.5, A.waveBand(W, H * 0.5, 3 * u, 1.5, 1), pal.bg, 'Wave');
  if (k.kicker) pill(c, k.kicker, { x: M, y: H * 0.12, size: 3 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.2 * u * s, name: 'Subheading', color: pal.muted }) : null,
    ],
    { y0: H * 0.57, y1: H * 0.8, gap: () => 3 * u, anchor: 'top' },
  );
  if (k.cta) {
    c.icon('lucide:chevrons-up', W / 2 - 3.5 * u, H * 0.83, 7 * u, pal.accent, 'Swipe arrow');
    pill(c, k.cta, { x: W / 2, y: H * 0.83 + 8 * u, size: 3.4 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Call to action' });
  }
}

/** Huge stacked type between two colour blocks. */
export function storyStack(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const M = 9 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(W * 0.45, -W * 0.25, W * 0.9, W * 0.9, A.blob(W * 0.9, W * 0.9, r, 7, 0.2), pal.accent, 'Blob top');
  c.path(-W * 0.3, H - W * 0.55, W * 0.8, W * 0.8, A.blob(W * 0.8, W * 0.8, r, 7, 0.2), pal.accent2, 'Blob bottom', { opacity: 0.85 });
  c.path(M, H * 0.16, 20 * u, 20 * u, A.dotGrid(20 * u, 20 * u, 6, 6, 0.7 * u), pal.ink, 'Dot grid', { opacity: 0.4 });
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.ink, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 17 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.8, size: 4.3 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.cta ? pill(c, k.cta, { x: M, y: 0, size: 3.4 * u, bg: pal.ink, color: pal.bg, name: 'Call to action' }) : null,
    ],
    { y0: H * 0.3, y1: H * 0.78, gap: (s) => [3 * u, 4 * u * s, 6 * u * s], anchor: 'middle' },
  );
}

/** Ticket-like card in the middle of a coloured page (event / offer). */
export function storyCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.accent, mix(pal.accent, '#000000', 0.3)));
  c.path(0, 0, W, H, A.dotGrid(W, H, 12, 21, 0.5 * u), withAlpha(pal.onAccent, 0.18), 'Dot pattern');
  const cx = 8 * u, cy = H * 0.15, cw = W - 16 * u, ch = H * 0.68;
  c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 4 * u });
  c.photo(cx + 4 * u, cy + 4 * u, cw - 8 * u, ch * 0.42, 'rounded');
  const ix = cx + 7 * u, iw = cw - 14 * u;
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: ix, y: 0, w: iw, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: ix, y: 0, w: iw, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
      k.sub ? c.text(k.sub, { x: ix, y: 0, w: iw, size: 3.8 * u * s, name: 'Subheading', color: pal.muted }) : null,
      k.date ? c.text(k.date, { x: ix, y: 0, w: iw, size: 3.6 * u, role: 'label', name: 'Date', color: pal.ink, maxLines: 2 }) : null,
    ],
    { y0: cy + ch * 0.42 + 8 * u, y1: cy + ch - 5 * u, gap: (s) => [2 * u, 3 * u * s, 3 * u * s], anchor: 'middle' },
  );
  if (k.cta) pill(c, k.cta, { x: W / 2, y: cy + ch + 4 * u, size: 3.4 * u, bg: pal.onAccent, color: pal.accent, anchor: 'center', name: 'Call to action' });
}
