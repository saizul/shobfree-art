/** WP13-B: roll-up banners (850 x 2000), tri-fold brochures (2 pages), email headers (1200 x 400), infographics (1080 x 2700). */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import { qr } from './print2-kit.ts';
import * as B from './print2-art.ts';
import { arcSector, chips } from './social2kit.ts';
import * as K from './marketing3kit.ts';

const markOf = (c: Ctx, k: Copy, x: number, y: number, s: number, bg: string, fg: string, kind: 'circle' | 'square' | 'hex' | 'leaf' | 'arch' = 'circle') =>
  K.mark(c, x, y, s, { kind, bg, fg, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });

/* ---------------- roll-up banners (u = 1 % of the width) ---------------- */

/** Brand roll-up: logo top, big headline, arch photo, icon service list, accent contact band with QR. */
export function m3RollupBrand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(-20 * u, H * 0.05, 70 * u, 70 * u, K.ringsD(70 * u, 70 * u, 6, 0.4 * u), withAlpha(pal.accent, 0.12), 'Rings');
  markOf(c, k, M, 7 * u, 14 * u, pal.accent, pal.onAccent, 'hex');
  c.text(k.brand ?? '', { x: M + 18 * u, y: 9 * u, w: W - 2 * M - 18 * u, size: 6 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 2 });
  const hd = c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 3.6 * u, bg: pal.accent2, color: pal.onAccent2 ?? pal.ink, name: 'Tag' }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 15 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 1 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: 30 * u, y1: H * 0.3, gap: () => 3.5 * u, anchor: 'top' });
  const py = hd.bottom + 6 * u, ph = H * 0.27, pw = W - 2 * M;
  c.rect(M + 3 * u, py + 3 * u, pw, ph, pal.accent, 'Photo shadow block', { mask: { frame: 'arch' } });
  c.photo(M, py, pw, ph, 'arch', undefined, {}, k.labels?.photo);
  const ly = py + ph + 9 * u, items = (k.items ?? []).slice(0, 4);
  c.fitStack((s) => items.map((t, i) => {
    const [a, b] = K.parts(t);
    const r = 6 * u * s;
    return [
      c.circle(M + r, r, r, pal.accent, 'Icon disc'),
      c.icon(k.icons?.[i] ?? 'lucide:check', M + r * 0.45, r * 0.45, r * 1.1, pal.onAccent, 'Service icon'),
      c.text(a ?? '', { x: M + 2 * r + 4 * u, y: 0, w: W - 2 * M - 2 * r - 4 * u, size: 5.2 * u * s, role: 'head', name: 'Service', color: pal.ink, maxLines: 1 }),
      ...(b ? [c.text(b, { x: M + 2 * r + 4 * u, y: 6.6 * u * s, w: W - 2 * M - 2 * r - 4 * u, size: 3.4 * u * s, name: 'Service note', color: pal.muted, maxLines: 2 })] : []),
    ];
  }), { y0: ly, y1: H * 0.81, gap: (s) => 3.4 * u * s, anchor: 'top' });
  const by = H * 0.83, bh = H * 0.12;
  c.rect(0, by, W, H - by, pal.accent, 'Contact band');
  c.path(0, by - 4 * u, W, 8 * u, K.waveFill(W, 8 * u, 2 * u, 1, 0), pal.accent, 'Band wave');
  const qs = 22 * u;
  c.rect(W - M - qs - 1.5 * u, by + 2.5 * u, qs + 3 * u, qs + 3 * u, '#ffffff', 'QR backing', { radius: 1.5 * u });
  qr(c, W - M - qs, by + 4 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack((s) => [
    k.cta ? c.text(k.cta, { x: M, y: 0, w: W - 3 * M - qs, size: 5 * u * s, role: 'head', name: 'Call to action', color: pal.onAccent, maxLines: 2 }) : null,
    c.text([k.phone, k.web].filter(Boolean).join('\n'), { x: M, y: 0, w: W - 3 * M - qs, size: 3.8 * u, name: 'Contact', color: pal.onAccent, maxLines: 3 }),
  ], { y0: by + 2 * u, y1: by + bh, gap: () => 2 * u, anchor: 'top' });
}

/** Bold type roll-up: giant stacked words, diagonal colour block, big stats, CTA and contact. */
export function m3RollupBold(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(pal.bg);
  c.path(0, H * 0.38, W, H * 0.62, `M0 ${H * 0.08}L${W} 0L${W} ${H * 0.62}L0 ${H * 0.62}Z`, pal.accent, 'Diagonal block');
  c.path(0, H * 0.38, W, H * 0.2, B.hatch(W, H * 0.2, 4 * u, 0.3 * u), withAlpha(pal.onAccent, 0.08), 'Block texture');
  c.text(k.brand ?? '', { x: M, y: 8 * u, w: W - 2 * M, size: 4.4 * u, role: 'label', name: 'Brand', color: pal.ink, maxLines: 1 });
  c.rect(M, 15 * u, 16 * u, 1.2 * u, pal.accent, 'Brand rule');
  c.fitStack((s) => [
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 22 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 0.95 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.6 * u, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
  ], { y0: 22 * u, y1: H * 0.4, gap: () => 4 * u, anchor: 'middle' });
  const st = (k.stats ?? []).slice(0, 3);
  c.fitStack((s) => st.map((x, i) => [
    c.text(x.v, { x: M, y: 0, w: W * 0.5, size: 16 * u * s, role: 'num', name: `Stat ${i + 1}`, color: pal.onAccent, maxLines: 1 }),
    c.text(x.l, { x: W * 0.52, y: 3 * u * s, w: W * 0.48 - M, size: 4.2 * u * s, name: `Stat label ${i + 1}`, color: pal.onAccent, maxLines: 3 }),
    c.line(M, 21 * u * s, W - 2 * M, withAlpha(pal.onAccent, 0.35), 0.2 * u, 'Stat rule'),
  ]), { y0: H * 0.5, y1: H * 0.8, gap: () => 3 * u, anchor: 'middle' });
  const by = H * 0.83;
  if (k.cta) pill(c, k.cta, { x: M, y: by, size: 5 * u, bg: pal.onAccent, color: pal.accent, name: 'Call to action' });
  c.text([k.phone, k.web, k.place].filter(Boolean).join('\n'), { x: M, y: by + 15 * u, w: W - 2 * M, size: 4 * u, name: 'Contact', color: pal.onAccent, maxLines: 4 });
}

/** Photo roll-up: full-width photo with a wave edge, floating logo chip, numbered benefits, QR footer. */
export function m3RollupPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u, ph = H * 0.46;
  c.bg(pal.bg);
  c.rect(0, 0, W, ph, pal.deco, 'Photo backing');
  c.photo(0, 0, W, ph, 'none', undefined, {}, k.labels?.photo);
  c.path(0, ph - 10 * u, W, 12 * u, K.waveFill(W, 12 * u, 3 * u, 1.2, 0.4), pal.bg, 'Photo wave');
  c.rect(M, 7 * u, W * 0.62, 16 * u, pal.surface, 'Logo chip', { radius: 8 * u, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 2 * u) });
  markOf(c, k, M + 2 * u, 9 * u, 12 * u, pal.accent, pal.onAccent);
  K.vc(c.text(k.brand ?? '', { x: M + 16 * u, y: 0, w: W * 0.62 - 20 * u, size: 4.4 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 2 }), 15 * u);
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 1.02 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.2 * u, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: ph + 4 * u, y1: H * 0.66, gap: () => 3 * u, anchor: 'top' });
  const items = (k.items ?? []).slice(0, 4);
  c.fitStack((s) => items.map((t, i) => [
    c.text(String(i + 1).padStart(2, '0'), { x: M, y: 0, w: 14 * u, size: 8 * u * s, role: 'num', name: 'Number', color: pal.accent, maxLines: 1 }),
    c.text(t, { x: M + 16 * u, y: 1.5 * u * s, w: W - 2 * M - 16 * u, size: 4.6 * u * s, role: 'head', weight: 600, name: 'Benefit', color: pal.ink, maxLines: 2 }),
  ]), { y0: hd.bottom + 6 * u, y1: H * 0.84, gap: () => 3.5 * u, anchor: 'top' });
  const by = H * 0.86;
  c.rect(0, by, W, H - by, pal.ink, 'Footer');
  const qs = 20 * u;
  c.rect(W - M - qs - 1.5 * u, by + 3 * u, qs + 3 * u, qs + 3 * u, '#ffffff', 'QR backing', { radius: 1.5 * u });
  qr(c, W - M - qs, by + 4.5 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.text([k.cta, k.phone, k.web].filter(Boolean).join('\n'), { x: M, y: by + 4 * u, w: W - 3 * M - qs, size: 4 * u, role: 'head', weight: 600, name: 'Contact', color: pal.bg, maxLines: 4 });
}

/** Event roll-up: dark ground with glow orbs, big date block, title, agenda list, venue strip. */
export function m3RollupEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.circle(W * 0.85, H * 0.08, W * 0.5, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.5), withAlpha(pal.accent, 0)), 'Glow 1');
  c.circle(W * 0.1, H * 0.45, W * 0.45, rad(0.5, 0.5, 0.5, withAlpha(pal.accent2, 0.35), withAlpha(pal.accent2, 0)), 'Glow 2');
  c.path(W * 0.45, 6 * u, W * 0.5, W * 0.5, K.ringsD(W * 0.5, W * 0.5, 5, 0.3 * u), withAlpha(pal.ink, 0.25), 'Rings');
  c.text(k.brand ?? '', { x: M, y: 8 * u, w: W * 0.6, size: 4 * u, role: 'label', name: 'Organiser', color: pal.muted, maxLines: 2 });
  const [d, m] = K.parts(k.date ?? '');
  c.rect(M, 22 * u, 30 * u, 34 * u, pal.accent, 'Date block', { radius: 2 * u });
  K.vc(c.text(d ?? '', { x: M, y: 0, w: 30 * u, size: 16 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1 }), 34 * u);
  c.text(m ?? '', { x: M + 2 * u, y: 46 * u, w: 26 * u, size: 4 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 });
  const hd = c.fitStack((s) => [
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 14 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 1 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 4.4 * u, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: 64 * u, y1: H * 0.45, gap: () => 3 * u, anchor: 'top' });
  const items = (k.items ?? []).slice(0, 6);
  if (k.labels?.agenda) c.text(k.labels.agenda, { x: M, y: hd.bottom + 7 * u, w: W - 2 * M, size: 3.8 * u, role: 'label', name: 'Agenda title', color: pal.accent, maxLines: 1 });
  c.fitStack((s) => items.map((t, i) => {
    const [tm, ti] = K.parts(t);
    return [
      c.rect(M, 0, 2 * u, 9 * u * s, i % 2 ? pal.accent2 : pal.accent, 'Agenda mark'),
      c.text(tm ?? '', { x: M + 5 * u, y: 0, w: 24 * u, size: 4 * u * s, role: 'head', weight: 700, name: 'Agenda time', color: pal.ink, maxLines: 1 }),
      c.text(ti ?? '', { x: M + 5 * u, y: 5 * u * s, w: W - 2 * M - 5 * u, size: 3.8 * u * s, name: 'Agenda item', color: pal.muted, maxLines: 2 }),
    ];
  }), { y0: hd.bottom + 14 * u, y1: H * 0.84, gap: () => 4 * u, anchor: 'top' });
  const by = H * 0.86;
  c.rect(M, by, W - 2 * M, 22 * u, withAlpha(pal.ink, 0.08), 'Venue card', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.3), w: 0.2 * u } });
  c.icon('lucide:map-pin', M + 4 * u, by + 5 * u, 7 * u, pal.accent, 'Venue icon');
  c.fitStack(() => [
    c.text(k.place ?? '', { x: M + 14 * u, y: 0, w: W - 2 * M - 18 * u, size: 4 * u, role: 'head', weight: 700, name: 'Venue', color: pal.ink, maxLines: 2 }),
    c.text([k.time, k.web].filter(Boolean).join('  ·  '), { x: M + 14 * u, y: 0, w: W - 2 * M - 18 * u, size: 3.4 * u, name: 'Event details', color: pal.muted, maxLines: 2 }),
  ], { y0: by + 3 * u, y1: by + 19 * u, gap: () => 1.2 * u, anchor: 'middle' });
}

/* ---------------- tri-fold brochures (landscape, u = 1 % of the height) ---------------- */

type BroStyle = 'photo' | 'blocks' | 'minimal' | 'diagonal';
function brochure(c: Ctx, k: Copy, st: BroStyle) {
  const { W, H, u } = c;
  const pal = st === 'minimal' ? K.paper(c.pal) : c.pal;
  const pw = W / 3, M = 6 * u;
  const L = k.labels ?? {};
  const svc = K.rowsOf(k).slice(0, 6);
  const icon = (i: number) => k.icons?.[i] ?? 'lucide:check';
  const folds = () => { for (const x of [pw, 2 * pw]) c.rect(x - 0.05 * u, 0, 0.1 * u, H, withAlpha(pal.ink, 0.06), 'Fold guide'); };
  const panelBg = (x: number, f: string, name: string) => c.rect(x, 0, pw, H, f, name);
  const title = (t: string, x: number, y: number, w: number, color: string) => {
    const tt = c.text(t, { x, y, w, size: 4.6 * u, role: 'head', name: 'Section title', color, maxLines: 2 });
    c.rect(x, tt.y + tt.h + 1.4 * u, 8 * u, 0.6 * u, st === 'minimal' ? pal.ink : pal.accent2 === color ? pal.accent : pal.accent2, 'Title rule');
    return tt.y + tt.h + 4.5 * u;
  };
  const contactList = (x: number, y0: number, y1: number, w: number, ink: string, iconC: string) => c.fitStack(() => [k.phone && ['lucide:phone', k.phone], k.email && ['lucide:mail', k.email], k.web && ['lucide:globe', k.web], k.place && ['lucide:map-pin', k.place]].filter(Boolean).map((r) => {
    const [ic, t] = r as [string, string];
    return [c.icon(ic, x, 0.2 * u, 3.2 * u, iconC, 'Contact icon'), c.text(t, { x: x + 5 * u, y: 0, w: w - 5 * u, size: 2.6 * u, name: 'Contact', color: ink, maxLines: 3 })];
  }), { y0, y1, gap: () => 2.4 * u, anchor: 'top' });

  /* ---- page 1: outside (inside flap | back | front cover) ---- */
  c.bg(pal.bg);
  // inside flap: about + testimonial
  const x1 = 0;
  if (st === 'blocks') panelBg(x1, pal.surface, 'Flap panel');
  if (st === 'diagonal') c.path(x1, H * 0.72, pw, H * 0.28, `M0 ${H * 0.1}L${pw} 0L${pw} ${H * 0.28}L0 ${H * 0.28}Z`, withAlpha(pal.accent, 0.12), 'Flap diagonal');
  let y = title(L.about ?? 'About us', x1 + M, M + 2 * u, pw - 2 * M, pal.ink);
  c.fitStack((s) => [
    c.text(k.body ?? '', { x: x1 + M, y: 0, w: pw - 2 * M, size: 2.7 * u * s, name: 'About text', color: pal.ink, lineH: 1.55 }),
    k.quote ? [
      c.path(x1 + M, 0, 7 * u, 5.5 * u, quoteD(7 * u, 5.5 * u), withAlpha(pal.accent, 0.6), 'Quote mark'),
      c.text(k.quote, { x: x1 + M, y: 7.5 * u, w: pw - 2 * M, size: 3.2 * u * s, role: 'head', weight: 500, italic: true, name: 'Testimonial', color: pal.ink, maxLines: 6 }),
    ] : null,
    k.author ? c.text(k.author, { x: x1 + M, y: 0, w: pw - 2 * M, size: 2.4 * u, role: 'label', name: 'Testimonial author', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: y, y1: H - M, gap: (s) => [5 * u * s, 2 * u], anchor: 'top' });
  // back panel: contact + QR
  const x2 = pw;
  const backBg = st === 'minimal' ? pal.bg : st === 'photo' ? pal.ink : pal.accent;
  const backInk = st === 'minimal' ? pal.ink : st === 'photo' ? pal.bg : pal.onAccent;
  panelBg(x2, backBg, 'Back panel');
  if (st === 'blocks') c.path(x2, H * 0.62, pw, H * 0.38, K.waveFill(pw, H * 0.38, 2 * u, 1, 0), withAlpha('#000000', 0.12), 'Back wave');
  if (st === 'diagonal') c.path(x2, 0, pw, H * 0.3, B.chevrons(pw, H * 0.3, 5, 1.2 * u), withAlpha(backInk, 0.08), 'Back chevrons');
  markOf(c, k, x2 + pw / 2 - 7 * u, M + 4 * u, 14 * u, st === 'minimal' ? pal.ink : backInk, st === 'minimal' ? '#ffffff' : backBg);
  c.text(k.brand ?? '', { x: x2 + M, y: M + 21 * u, w: pw - 2 * M, size: 4.2 * u, role: 'head', name: 'Back brand', color: backInk, align: 'center', maxLines: 2 });
  y = title(L.contact ?? 'Get in touch', x2 + M, H * 0.38, pw - 2 * M, backInk);
  contactList(x2 + M, y, H * 0.78, pw - 2 * M, backInk, st === 'minimal' ? pal.accent : backInk);
  const qs = 16 * u;
  c.rect(x2 + pw / 2 - qs / 2 - 1.2 * u, H - M - qs - 2.4 * u, qs + 2.4 * u, qs + 2.4 * u, '#ffffff', 'QR backing', { radius: 1 * u });
  qr(c, x2 + pw / 2 - qs / 2, H - M - qs - 1.2 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  // front cover
  const x3 = 2 * pw;
  if (st === 'photo') {
    c.rect(x3, 0, pw, H * 0.62, pal.deco, 'Cover photo backing');
    c.photo(x3, 0, pw, H * 0.62, 'none', undefined, {}, L.photo);
    c.path(x3, H * 0.62 - 6 * u, pw, 7 * u, K.waveFill(pw, 7 * u, 2 * u, 1, 0), pal.accent, 'Cover wave');
    c.rect(x3, H * 0.62, pw, H * 0.38, pal.accent, 'Cover band');
    c.rect(x3 + M, M, 30 * u, 9 * u, pal.surface, 'Cover logo chip', { radius: 4.5 * u });
    K.vc(c.text(k.brand ?? '', { x: x3 + M + 2 * u, y: 0, w: 26 * u, size: 2.6 * u, role: 'label', name: 'Cover brand', color: pal.ink, align: 'center', maxLines: 1 }), M + 4.5 * u);
    c.fitStack((s) => [
      c.text(k.head, { x: x3 + M, y: 0, w: pw - 2 * M, size: 7.5 * u * s, role: 'head', name: 'Cover title', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: x3 + M, y: 0, w: pw - 2 * M, size: 2.8 * u, name: 'Cover subtitle', color: pal.onAccent, maxLines: 3 }) : null,
    ], { y0: H * 0.66, y1: H - M, gap: () => 2 * u, anchor: 'middle' });
  } else if (st === 'blocks') {
    panelBg(x3, pal.bg2, 'Cover panel');
    c.rect(x3, 0, pw * 0.35, H * 0.5, pal.accent, 'Cover block 1');
    c.path(x3 + pw * 0.35, 0, pw * 0.65, pw * 0.65 / 2, K.halfD(pw * 0.65), pal.accent2, 'Cover half circle', { flipY: true });
    const R = pw * 0.36;
    c.circle(x3 + pw * 0.55, H * 0.4, R + 1.5 * u, pal.bg, 'Cover photo ring');
    c.photo(x3 + pw * 0.55 - R, H * 0.4 - R, 2 * R, 2 * R, 'circle', undefined, {}, L.photo);
    c.fitStack((s) => [
      c.text(k.head, { x: x3 + M, y: 0, w: pw - 2 * M, size: 7 * u * s, role: 'head', name: 'Cover title', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: x3 + M, y: 0, w: pw - 2 * M, size: 2.8 * u, name: 'Cover subtitle', color: pal.muted, maxLines: 3 }) : null,
      c.text(k.brand ?? '', { x: x3 + M, y: 0, w: pw - 2 * M, size: 2.6 * u, role: 'label', name: 'Cover brand', color: pal.ink, maxLines: 1 }),
    ], { y0: H * 0.4 + R + 5 * u, y1: H - M, gap: () => 2 * u, anchor: 'middle' });
  } else if (st === 'minimal') {
    c.rect(x3 + M, M, pw - 2 * M, H - 2 * M, { t: 'none' }, 'Cover frame', { stroke: { c: pal.ink, w: 0.15 * u } });
    const ph = H * 0.42;
    c.photo(x3 + M + 4 * u, M + 4 * u, pw - 2 * M - 8 * u, ph, 'none', undefined, {}, L.photo);
    c.fitStack((s) => [
      c.text(k.kicker ?? k.brand ?? '', { x: x3 + M + 4 * u, y: 0, w: pw - 2 * M - 8 * u, size: 2.4 * u, role: 'label', name: 'Cover kicker', color: pal.muted, align: 'center', maxLines: 1 }),
      c.text(k.head, { x: x3 + M + 4 * u, y: 0, w: pw - 2 * M - 8 * u, size: 7 * u * s, role: 'head', name: 'Cover title', color: pal.ink, align: 'center', maxLines: 3 }),
      c.rect(x3 + pw / 2 - 5 * u, 0, 10 * u, 0.3 * u, pal.accent, 'Cover rule'),
      k.sub ? c.text(k.sub, { x: x3 + M + 4 * u, y: 0, w: pw - 2 * M - 8 * u, size: 2.7 * u, name: 'Cover subtitle', color: pal.muted, align: 'center', maxLines: 3 }) : null,
    ], { y0: M + ph + 8 * u, y1: H - M - 9 * u, gap: () => 2.4 * u, anchor: 'middle' });
    c.text(k.brand ?? '', { x: x3 + M, y: H - M - 6 * u, w: pw - 2 * M, size: 2.4 * u, role: 'label', name: 'Cover brand', color: pal.ink, align: 'center', maxLines: 1 });
  } else {
    panelBg(x3, pal.accent, 'Cover panel');
    c.path(x3, 0, pw, H * 0.6, `M0 0L${pw} 0L${pw} ${H * 0.45}L0 ${H * 0.6}Z`, pal.deco, 'Cover photo backing');
    c.photo(x3, 0, pw, H * 0.6, 'none', undefined, { mask: { d: 'M0 0H1V.75L0 1Z' } }, L.photo);
    c.path(x3, H * 0.44, pw, H * 0.2, `M0 ${H * 0.16}L${pw} ${H * 0.01}L${pw} ${H * 0.04}L0 ${H * 0.19}Z`, pal.accent2, 'Cover stripe');
    c.fitStack((s) => [
      c.text(k.brand ?? '', { x: x3 + M, y: 0, w: pw - 2 * M, size: 2.6 * u, role: 'label', name: 'Cover brand', color: pal.onAccent, maxLines: 1 }),
      c.text(k.head, { x: x3 + M, y: 0, w: pw - 2 * M, size: 7.5 * u * s, role: 'head', name: 'Cover title', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: x3 + M, y: 0, w: pw - 2 * M, size: 2.8 * u, name: 'Cover subtitle', color: pal.onAccent, maxLines: 3 }) : null,
    ], { y0: H * 0.66, y1: H - M, gap: () => 2 * u, anchor: 'middle' });
  }
  folds();

  /* ---- page 2: inside (intro + stats | services | services + CTA) ---- */
  c.newPage('Inside', pal.bg);
  // panel 1: why us + stats
  if (st === 'blocks') panelBg(0, pal.accent, 'Intro panel');
  if (st === 'diagonal') c.path(0, 0, pw, H * 0.35, `M0 0L${pw} 0L${pw} ${H * 0.22}L0 ${H * 0.35}Z`, pal.accent, 'Intro diagonal');
  const p1ink = st === 'blocks' ? pal.onAccent : pal.ink;
  const p1mut = st === 'blocks' ? pal.onAccent : pal.muted;
  const p1y = st === 'diagonal' ? H * 0.38 : M + 2 * u;
  if (st === 'diagonal') c.fitStack((s) => [c.text(k.kicker ?? k.brand ?? '', { x: M, y: 0, w: pw - 2 * M, size: 5 * u * s, role: 'head', name: 'Intro kicker', color: pal.onAccent, maxLines: 2 })], { y0: M, y1: H * 0.2, gap: () => 0, anchor: 'middle' });
  y = title(L.why ?? 'Why choose us', M, p1y, pw - 2 * M, p1ink);
  const stats = (k.stats ?? []).slice(0, 3);
  c.fitStack((s) => [
    k.note ? c.text(k.note, { x: M, y: 0, w: pw - 2 * M, size: 2.7 * u * s, name: 'Intro text', color: p1ink, lineH: 1.55 }) : null,
    ...stats.map((x, i) => [
      c.text(x.v, { x: M, y: 0, w: pw * 0.42, size: 7 * u * s, role: 'num', name: `Stat ${i + 1}`, color: st === 'blocks' ? pal.onAccent : pal.accent, maxLines: 1 }),
      c.text(x.l, { x: M + pw * 0.44, y: 1.4 * u * s, w: pw * 0.56 - 2 * M, size: 2.5 * u * s, name: `Stat label ${i + 1}`, color: p1mut, maxLines: 3 }),
    ]),
  ], { y0: y, y1: H - M, gap: (s) => [5 * u * s, 3 * u * s, 3 * u * s], anchor: 'top' });
  // panels 2-3: services
  const sx = pw + M, sw = 2 * pw - 2 * M;
  if (st === 'photo') { c.rect(pw, 0, 2 * pw, H * 0.3, pal.deco, 'Inside photo backing'); c.photo(pw, 0, 2 * pw, H * 0.3, 'none', undefined, {}, L.photo2 ?? L.photo); }
  if (st === 'minimal') c.rect(pw, M, 0.1 * u, H - 2 * M, withAlpha(pal.ink, 0.3), 'Column rule');
  const sy0 = st === 'photo' ? H * 0.3 + 5 * u : M + 2 * u;
  y = title(L.services ?? 'What we offer', sx, sy0, sw, pal.ink);
  const cols = 2, gap = 4 * u, cw = (sw - gap) / cols;
  const rows = Math.ceil(svc.length / cols);
  const ctaH = k.cta ? 12 * u : 0;
  const ch = (H - M - ctaH - y - gap * (rows - 1)) / Math.max(rows, 1);
  svc.forEach(([t, d], i) => {
    const x = sx + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
    const card = st === 'blocks' || st === 'diagonal';
    if (card) c.rect(x, yy, cw, ch, st === 'blocks' ? pal.surface : mix(pal.bg, pal.accent, 0.07), 'Service card', { radius: 1.5 * u });
    const ix = x + (card ? 3 * u : 0), r = 3.6 * u;
    if (st === 'minimal') c.icon(icon(i), ix, yy + 1 * u, 5 * u, pal.accent, 'Service icon');
    else { c.circle(ix + r, yy + (card ? 3 * u : 0) + r, r, pal.accent, 'Service icon disc'); c.icon(icon(i), ix + r * 0.45, yy + (card ? 3 * u : 0) + r * 0.45, r * 1.1, pal.onAccent, 'Service icon'); }
    const tx = ix + 2 * r + 2.5 * u, tw = x + cw - (card ? 3 * u : 0) - tx;
    c.fitStack((s) => [
      c.text(t ?? '', { x: tx, y: 0, w: tw, size: 3.2 * u * s, role: 'head', name: 'Service', color: pal.ink, maxLines: 2 }),
      d ? c.text(d, { x: tx, y: 0, w: tw, size: 2.5 * u * s, name: 'Service text', color: pal.muted, maxLines: 5 }) : null,
    ], { y0: yy + (card ? 3 * u : 0), y1: yy + ch - (card ? 2 * u : 0), gap: () => 1 * u, anchor: 'top' });
  });
  if (k.cta) {
    const cy = H - M - 9 * u;
    c.rect(sx, cy, sw, 9 * u, st === 'minimal' ? pal.ink : pal.accent, 'CTA bar', { radius: st === 'minimal' ? 0 : 4.5 * u });
    K.vc(c.text([k.cta, k.phone].filter(Boolean).join('   ·   '), { x: sx + 4 * u, y: 0, w: sw - 8 * u, size: 3 * u, role: 'head', weight: 700, name: 'CTA', color: st === 'minimal' ? '#ffffff' : pal.onAccent, align: 'center', maxLines: 1 }), cy + 4.5 * u);
  }
  folds();
}
function quoteD(w: number, h: number) {
  const r = w * 0.22;
  const one = (x: number) => `M${x} ${h}L${x} ${h * 0.45}Q${x} 0 ${x + w * 0.42} 0L${x + w * 0.42} ${h * 0.18}Q${x + w * 0.16} ${h * 0.2} ${x + w * 0.16} ${h * 0.45}L${x + w * 0.42} ${h * 0.45}L${x + w * 0.42} ${h}Z`;
  void r;
  return one(0) + one(w * 0.55);
}
export function m3BroPhoto(c: Ctx, k: Copy) { brochure(c, k, 'photo'); }
export function m3BroBlocks(c: Ctx, k: Copy) { brochure(c, k, 'blocks'); }
export function m3BroMinimal(c: Ctx, k: Copy) { brochure(c, k, 'minimal'); }
export function m3BroDiagonal(c: Ctx, k: Copy) { brochure(c, k, 'diagonal'); }

/* ---------------- email headers (1200 x 400, u = 4 px, min text 14 px = 3.5u) ---------------- */

/** Newsletter header: logo + brand, issue chip, headline, dotted pattern panel on the right. */
export function m3EmailNews(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(W * 0.66, 0, W * 0.34, H, pal.accent, 'Pattern panel');
  c.path(W * 0.66, 0, W * 0.34, H, B.starLattice(W * 0.34, H, 22 * u, 0.6 * u), withAlpha(pal.onAccent, 0.18), 'Pattern');
  c.circle(W * 0.66, H / 2, 30 * u, pal.bg, 'Panel notch');
  c.icon(k.icon ?? 'lucide:newspaper', W * 0.66 - 14 * u, H / 2 - 14 * u, 28 * u, pal.accent, 'Notch icon');
  const M = 12 * u;
  markOf(c, k, M, 12 * u, 14 * u, pal.accent, pal.onAccent, 'square');
  K.vc(c.text(k.brand ?? '', { x: M + 18 * u, y: 0, w: W * 0.4, size: 5 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 1 }), 19 * u);
  if (k.kicker) pill(c, k.kicker, { x: W * 0.66 - 34 * u, y: 13 * u, size: 3.6 * u, bg: pal.ink, color: pal.bg, anchor: 'right', name: 'Issue chip' });
  c.fitStack((s) => [
    c.text(k.head, { x: M, y: 0, w: W * 0.66 - M - 34 * u, size: 12 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.66 - M - 34 * u, size: 4 * u, name: 'Subheading', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: 34 * u, y1: H - 10 * u, gap: () => 2 * u, anchor: 'middle' });
}

/** Promo header: photo on a slanted right panel, big offer, code pill. */
export function m3EmailPromo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.rect(W * 0.58, 0, W * 0.42, H, pal.deco, 'Photo backing', { mask: { d: 'M.18 0H1V1H0Z' } });
  c.photo(W * 0.58, 0, W * 0.42, H, 'none', undefined, { mask: { d: 'M.18 0H1V1H0Z' } }, k.labels?.photo);
  c.path(W * 0.58 - 4 * u, 0, W * 0.42 * 0.18 + 4 * u, H, `M${W * 0.42 * 0.18} 0L${W * 0.42 * 0.18 + 4 * u} 0L${4 * u} ${H}L0 ${H}Z`, pal.accent, 'Slant stripe');
  const M = 12 * u;
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x: M, y: 0, w: W * 0.5, size: 4 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.off ?? '', { x: M, y: 0, w: W * 0.52, size: 20 * u * s, role: 'num', name: 'Offer', color: pal.accent, maxLines: 1, lineH: 0.95 }),
    c.text(k.head, { x: M, y: 0, w: W * 0.5, size: 7 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    [
      ...pill(c, k.cta ?? 'Shop now', { x: M, y: 0, size: 4 * u, bg: pal.ink, color: pal.bg, name: 'Code' }),
      ...(k.date ? [c.text(k.date, { x: M + W * 0.22, y: 2 * u, w: W * 0.3, size: 3.6 * u, name: 'Validity', color: pal.muted, maxLines: 1 })] : []),
    ],
  ], { y0: 10 * u, y1: H - 10 * u, gap: (s) => [1 * u, 1 * u, 4 * u * s], anchor: 'middle' });
}

/** Welcome header: centred greeting on a soft gradient with a wave and floating icon bubbles. */
export function m3EmailWelcome(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, H * 0.62, W, H * 0.38, K.waveFill(W, H * 0.38, 6 * u, 1.5, 0.6), withAlpha(pal.accent, 0.12), 'Wave back');
  c.path(0, H * 0.72, W, H * 0.28, K.waveFill(W, H * 0.28, 5 * u, 1.2, 2), withAlpha(pal.accent, 0.22), 'Wave front');
  const bub: [number, number, number][] = [[0.08, 0.3, 14], [0.17, 0.72, 10], [0.88, 0.28, 13], [0.94, 0.7, 9], [0.8, 0.62, 7]];
  bub.forEach(([fx, fy, r], i) => {
    c.circle(W * fx, H * fy, r * u, i % 2 ? pal.accent2 : pal.accent, 'Bubble');
    c.icon(k.icons?.[i] ?? 'lucide:sparkles', W * fx - r * 0.55 * u, H * fy - r * 0.55 * u, r * 1.1 * u, i % 2 ? pal.onAccent2 ?? pal.ink : pal.onAccent, 'Bubble icon');
  });
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: W * 0.22, y: 0, w: W * 0.56, size: 4 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    c.text(k.head, { x: W * 0.2, y: 0, w: W * 0.6, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: W * 0.22, y: 0, w: W * 0.56, size: 4.2 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }) : null,
  ], { y0: 10 * u, y1: H - 12 * u, gap: () => 2.5 * u, anchor: 'middle' });
}

/** Event header: big date tile, title and details, dotted ticket edge. */
export function m3EmailEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W * 0.7, -10 * u, 90 * u, 90 * u, K.ringsD(90 * u, 90 * u, 6, 0.6 * u), withAlpha(pal.accent, 0.25), 'Rings');
  const tw = W * 0.24;
  c.rect(0, 0, tw, H, pal.accent, 'Date tile');
  for (let i = 0; i < 9; i++) c.circle(tw, (i + 0.5) * (H / 9), 2.6 * u, pal.bg, 'Ticket notch');
  const [d, m] = K.parts(k.date ?? '');
  c.fitStack(() => [
    c.text(d ?? '', { x: 4 * u, y: 0, w: tw - 8 * u, size: 30 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.95 }),
    c.text(m ?? '', { x: 4 * u, y: 0, w: tw - 8 * u, size: 5 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 }),
  ], { y0: 8 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'middle' });
  const x = tw + 14 * u, w = W - x - 14 * u;
  c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 4 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w: w * 0.9, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    [
      c.icon('lucide:clock', x, 0.3 * u, 4.4 * u, pal.accent, 'Time icon'),
      c.hug(c.text(k.time ?? '', { x: x + 6 * u, y: 0, w: w * 0.35, size: 4 * u, name: 'Time', color: pal.ink, maxLines: 1 })),
      c.icon('lucide:map-pin', x + w * 0.4, 0.3 * u, 4.4 * u, pal.accent, 'Place icon'),
      c.text(k.place ?? '', { x: x + w * 0.4 + 6 * u, y: 0, w: w * 0.6 - 6 * u, size: 4 * u, name: 'Place', color: pal.ink, maxLines: 1 }),
    ],
  ], { y0: 10 * u, y1: H - 10 * u, gap: (s) => [2 * u, 5 * u * s], anchor: 'middle' });
}

/* ---------------- infographics (1080 x 2700, u = 10.8 px) ---------------- */

function infoHeader(c: Ctx, k: Copy, bgc: string, ink: string, muted: string, h: number) {
  const { W, u } = c;
  const M = 7 * u;
  c.rect(0, 0, W, h, bgc, 'Header');
  return c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'label', name: 'Kicker', color: muted, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 9.5 * u * s, role: 'head', name: 'Headline', color: ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, name: 'Subheading', color: muted, maxLines: 3 }) : null,
  ], { y0: M, y1: h - 5 * u, gap: () => 2.4 * u, anchor: 'middle' });
}
function infoFooter(c: Ctx, k: Copy, bgc: string, ink: string) {
  const { W, H, u } = c;
  c.rect(0, H - 12 * u, W, 12 * u, bgc, 'Footer');
  K.vc(c.text([k.note, k.brand ?? k.web].filter(Boolean).join('   ·   '), { x: 7 * u, y: 0, w: W - 14 * u, size: 2.8 * u, name: 'Source', color: ink, align: 'center', maxLines: 2 }), H - 6 * u);
}

/** Process timeline: zig-zag numbered nodes on a centre spine, icon + title + text alternating sides. */
export function m3InfoSteps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  infoHeader(c, k, pal.accent, pal.onAccent, pal.onAccent, H * 0.2);
  c.path(0, H * 0.2 - 1, W, 6 * u, K.waveFill(W, 6 * u, 2 * u, 1.5, 0), pal.accent, 'Header wave', { flipY: true });
  const steps = K.rowsOf(k).slice(0, 6);
  const y0 = H * 0.25, y1 = H - 18 * u, step = (y1 - y0) / steps.length;
  const R = 7 * u, sx = 7 * u + R;
  c.rect(sx - 0.5 * u, y0 + step * 0.5, 1 * u, step * (steps.length - 1), withAlpha(pal.accent, 0.35), 'Spine');
  steps.forEach(([t, d], i) => {
    const top = y0 + step * i, ch = step - 3 * u, cy = top + ch / 2;
    const bx = sx + R + 5 * u, bw = W - bx - 6 * u;
    c.rect(bx, top, bw, ch, pal.surface, 'Step card', { radius: 2.5 * u, shadow: shadow(withAlpha('#000000', 0.07), 0, 0.4 * u, 1.5 * u) });
    c.path(bx - 2 * u, cy - 2 * u, 2.2 * u, 4 * u, K.poly([[2.2 * u, 0], [0, 2 * u], [2.2 * u, 4 * u]]), pal.surface, 'Card pointer');
    c.circle(sx, cy, R + 1.2 * u, pal.bg, 'Node ring');
    c.circle(sx, cy, R, i % 2 ? pal.accent2 : pal.accent, 'Node');
    K.vc(c.text(String(i + 1), { x: sx - R, y: 0, w: 2 * R, size: 6 * u, role: 'num', name: 'Step number', color: i % 2 ? pal.onAccent2 ?? pal.ink : pal.onAccent, align: 'center', maxLines: 1 }), cy);
    const ts = Math.min(ch - 6 * u, 16 * u);
    c.rect(bx + bw - ts - 3 * u, cy - ts / 2, ts, ts, mix(pal.surface, pal.accent, 0.12), 'Icon tile', { radius: 2 * u });
    c.icon(k.icons?.[i] ?? 'lucide:circle-dot', bx + bw - ts - 3 * u + ts * 0.2, cy - ts * 0.3, ts * 0.6, pal.accent, 'Step icon');
    c.fitStack((s) => [
      c.text(t ?? '', { x: bx + 4 * u, y: 0, w: bw - ts - 11 * u, size: 4.6 * u * s, role: 'head', name: 'Step title', color: pal.ink, maxLines: 2 }),
      d ? c.text(d, { x: bx + 4 * u, y: 0, w: bw - ts - 11 * u, size: 3.1 * u * s, name: 'Step text', color: pal.muted, maxLines: 4 }) : null,
    ], { y0: top + 2.5 * u, y1: top + ch - 2.5 * u, gap: () => 1.2 * u, anchor: 'middle' });
  });
  infoFooter(c, k, pal.ink, pal.bg);
}

/** Statistics sheet: big number tiles, horizontal bar chart, donut with legend. */
export function m3InfoStats(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const hd = infoHeader(c, k, pal.bg, pal.ink, pal.muted, H * 0.17);
  void hd;
  const M = 7 * u;
  c.rect(M, H * 0.17, 20 * u, 1.2 * u, pal.accent, 'Header rule');
  const st = (k.stats ?? []).slice(0, 4);
  const tw = (W - 2 * M - 4 * u) / 2, th = 26 * u, ty = H * 0.2;
  st.forEach((x, i) => {
    const tx = M + (i % 2) * (tw + 4 * u), yy = ty + Math.floor(i / 2) * (th + 4 * u);
    const dark = i === 0 || i === 3;
    c.rect(tx, yy, tw, th, dark ? pal.accent : pal.surface, 'Stat tile', { radius: 2.5 * u });
    c.fitStack((s) => [
      c.text(x.v, { x: tx + 4 * u, y: 0, w: tw - 8 * u, size: 11 * u * s, role: 'num', name: 'Stat', color: dark ? pal.onAccent : pal.ink, maxLines: 1 }),
      c.text(x.l, { x: tx + 4 * u, y: 0, w: tw - 8 * u, size: 3 * u, name: 'Stat label', color: dark ? pal.onAccent : pal.muted, maxLines: 2 }),
    ], { y0: yy + 3 * u, y1: yy + th - 3 * u, gap: () => 1 * u, anchor: 'middle' });
  });
  const bars = K.rowsOf(k).slice(0, 6);
  let y = ty + Math.ceil(st.length / 2) * (th + 4 * u) + 6 * u;
  c.text(k.labels?.bars ?? '', { x: M, y, w: W - 2 * M, size: 4.6 * u, role: 'head', name: 'Chart title', color: pal.ink, maxLines: 2 });
  y += 9 * u;
  const max = Math.max(...bars.map((b) => K.num(b[1])), 1);
  bars.forEach(([l, v], i) => {
    const t = c.text(l ?? '', { x: M, y, w: W * 0.6, size: 3.2 * u, name: 'Bar label', color: pal.ink, maxLines: 1 });
    const by = t.y + t.h + 1 * u, bw = (W - 2 * M - 16 * u) * (K.num(v) / max);
    c.rect(M, by, W - 2 * M - 16 * u, 4.5 * u, withAlpha(pal.ink, 0.07), 'Bar track', { radius: 2.25 * u });
    c.rect(M, by, Math.max(bw, 4.5 * u), 4.5 * u, i === 0 ? pal.accent : mix(pal.accent, pal.bg, 0.25 + i * 0.08), 'Bar', { radius: 2.25 * u });
    K.vc(c.text(v ?? '', { x: W - M - 14 * u, y: 0, w: 14 * u, size: 3.6 * u, role: 'head', weight: 700, name: 'Bar value', color: pal.ink, align: 'right', maxLines: 1 }), by + 2.25 * u);
    y = by + 9 * u;
  });
  // donut
  const sh = (k.labels?.donut ?? '').split(';').filter(Boolean).map(K.parts);
  if (sh.length) {
    y += 2 * u;
    const R = 20 * u, cx = M + R, cy = y + R;
    const tot = sh.reduce((a, x) => a + K.num(x[1]), 0) || 1;
    let a0 = -90;
    const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.5), pal.muted];
    sh.forEach(([l, v], i) => {
      const a1 = a0 + (K.num(v) / tot) * 360;
      c.path(cx - R, cy - R, 2 * R, 2 * R, arcSector(2 * R, 2 * R, 8 * u, a0, a1 - 0.6), cols[i % 4]!, `Donut ${l}`);
      a0 = a1;
    });
    sh.forEach(([l, v], i) => {
      const ly = cy - R + 4 * u + i * 9 * u;
      c.rect(cx + R + 10 * u, ly + 0.6 * u, 4 * u, 4 * u, cols[i % 4]!, 'Legend swatch', { radius: 1 * u });
      c.text(`${v}  ${l}`, { x: cx + R + 17 * u, y: ly, w: W - M - (cx + R + 17 * u), size: 3.4 * u, name: 'Legend', color: pal.ink, maxLines: 1 });
    });
  }
  infoFooter(c, k, pal.ink, pal.bg);
}

/** Comparison: two coloured column heads, aspect rows with A / B values, verdict box. */
export function m3InfoCompare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  infoHeader(c, k, pal.bg2, pal.ink, pal.muted, H * 0.18);
  const M = 6 * u, L = k.labels ?? {};
  const cw = (W - 2 * M - 3 * u) / 2, hy = H * 0.2;
  [[L.a ?? 'A', pal.accent, pal.onAccent, k.icons?.[0]], [L.b ?? 'B', pal.ink, pal.bg, k.icons?.[1]]].forEach(([t, bgc, ink, ic], i) => {
    const x = M + i * (cw + 3 * u);
    c.rect(x, hy, cw, 24 * u, bgc!, `Column head ${i + 1}`, { radius: 2.5 * u });
    if (ic) c.icon(ic, x + cw / 2 - 5 * u, hy + 3 * u, 10 * u, ink!, 'Column icon');
    c.text(t!, { x: x + 3 * u, y: hy + 14.5 * u, w: cw - 6 * u, size: 5.4 * u, role: 'head', name: `Column ${i + 1}`, color: ink!, align: 'center', maxLines: 1 });
  });
  const rows = K.rowsOf(k).slice(0, 7);
  const y0 = hy + 30 * u, y1 = H - (k.quote ? 40 : 18) * u;
  const rh = (y1 - y0) / Math.max(rows.length, 1);
  rows.forEach(([asp, a, b], i) => {
    const y = y0 + i * rh;
    c.rect(M, y, W - 2 * M, rh - 2 * u, i % 2 ? pal.bg : pal.surface, 'Row card', { radius: 2 * u });
    const at = c.text(asp ?? '', { x: M, y: y + 2 * u, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Aspect', color: pal.muted, align: 'center', maxLines: 1 });
    [a, b].forEach((v, j) => c.fitStack((s) => [c.text(v ?? '', { x: M + j * (cw + 3 * u) + 3 * u, y: 0, w: cw - 6 * u, size: 3.8 * u * s, role: 'head', weight: 600, name: j ? 'Value B' : 'Value A', color: pal.ink, align: 'center', maxLines: 3 })], { y0: at.y + at.h + 1 * u, y1: y + rh - 4 * u, gap: () => 0, anchor: 'middle' }));
    c.rect(W / 2 - 0.15 * u, at.y + at.h + 1.5 * u, 0.3 * u, rh - at.h - 7 * u, withAlpha(pal.ink, 0.2), 'Row divider');
  });
  if (k.quote) {
    const vy = H - 38 * u;
    c.rect(M, vy, W - 2 * M, 22 * u, mix(pal.bg, pal.accent, 0.14), 'Verdict box', { radius: 2.5 * u });
    c.icon('lucide:lightbulb', M + 4 * u, vy + 6 * u, 9 * u, pal.accent, 'Verdict icon');
    c.fitStack((s) => [c.text(k.quote!, { x: M + 17 * u, y: 0, w: W - 2 * M - 21 * u, size: 3.6 * u * s, role: 'head', weight: 600, name: 'Verdict', color: pal.ink, maxLines: 4 })], { y0: vy + 2 * u, y1: vy + 20 * u, gap: () => 0, anchor: 'middle' });
  }
  infoFooter(c, k, pal.accent, pal.onAccent);
}

/** Tips sheet: hero circle with icon, numbered tip cards alternating icon side, chips of keywords. */
export function m3InfoTips(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const M = 7 * u;
  const R = 22 * u;
  c.circle(W - M - R + 6 * u, 10 * u + R, R + 4 * u, withAlpha(pal.accent, 0.15), 'Hero halo');
  c.circle(W - M - R + 6 * u, 10 * u + R, R, pal.accent, 'Hero circle');
  c.icon(k.icon ?? 'lucide:lightbulb', W - M - R + 6 * u - R * 0.55, 10 * u + R * 0.45, R * 1.1, pal.onAccent, 'Hero icon');
  const hd = c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 3 * u, bg: pal.ink, color: pal.bg, name: 'Tag' }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M - 2 * R, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M - 2 * R, size: 3.3 * u, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: M, y1: H * 0.2, gap: () => 2.4 * u, anchor: 'middle' });
  const tips = K.rowsOf(k).slice(0, 7);
  const y0 = Math.max(hd.bottom, 10 * u + 2 * R) + 6 * u, y1 = H - 16 * u;
  const gap = 3 * u, ch = (y1 - y0 - gap * (tips.length - 1)) / Math.max(tips.length, 1);
  tips.forEach(([t, d], i) => {
    const y = y0 + i * (ch + gap), right = i % 2 === 1;
    c.rect(M, y, W - 2 * M, ch, pal.surface, 'Tip card', { radius: 2.5 * u, shadow: shadow(withAlpha('#000000', 0.06), 0, 0.4 * u, 1.4 * u) });
    const tile = Math.min(ch - 4 * u, 20 * u), tx = right ? W - M - tile - 2 * u : M + 2 * u;
    c.rect(tx, y + (ch - tile) / 2, tile, tile, i % 2 ? pal.accent2 : pal.accent, 'Icon tile', { radius: 2 * u });
    c.icon(k.icons?.[i] ?? 'lucide:check', tx + tile * 0.22, y + (ch - tile) / 2 + tile * 0.22, tile * 0.56, i % 2 ? pal.onAccent2 ?? pal.ink : pal.onAccent, 'Tip icon');
    const xx = right ? M + 5 * u : M + tile + 7 * u, ww = W - 2 * M - tile - 12 * u;
    c.fitStack((s) => [
      c.text(`${String(i + 1).padStart(2, '0')}  ${t ?? ''}`, { x: xx, y: 0, w: ww, size: 4.4 * u * s, role: 'head', name: 'Tip title', color: pal.ink, maxLines: 2 }),
      d ? c.text(d, { x: xx, y: 0, w: ww, size: 3 * u * s, name: 'Tip text', color: pal.muted, maxLines: 4 }) : null,
    ], { y0: y + 2 * u, y1: y + ch - 2 * u, gap: () => 1 * u, anchor: 'middle' });
  });
  const ch2 = (k.labels?.tags ?? '').split(';').filter(Boolean);
  if (ch2.length) chips(c, ch2, { x: M, y: H - 13 * u, maxW: W - 2 * M, size: 2.8 * u, bg: pal.ink, color: pal.bg, center: true });
  else infoFooter(c, k, pal.ink, pal.bg);
}

