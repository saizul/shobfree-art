/**
 * W6-C proposals (A4 / US Letter). Five-page systems — Classic, Editorial, Arch, Mesh, Swiss, Sidebar, Luxe, Geo — share
 * the inner pages (introduction letter, scope, timeline + investment, next steps + sign-off) inside each system's own
 * chrome; four one-pagers: Quote, Brief, Exec, Sponsor.
 * Copy: kicker, head (title), sub, brand (us), name/role (author), email/phone/web, date, body (letter, '\n' paragraphs),
 * items (deliverables "Title|detail"), icons, stats (about us), labels: client, contact, obj, why ("T|d;…"), phases
 * ("Name|When|detail;…"), rows ("Item|Amount;…"), total, terms ("a;b;…"), photo, th, st.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  type Th, th, on, read, H, B, BB, L, N, T, rr, ring, frame, mix, withAlpha, hr, vr, lab, parts, mesh, archD, quarterD, lin, softShadow, vmid, initials, r2, dotsD,
} from './w6c-kit.ts';
import { faceOf } from './w6c-kit.ts';

interface Bx { x: number; y: number; w: number; h: number }
const P = parts;
const list = (k: Copy, key: string) => lab(k, key).split(';').map((x) => x.trim()).filter(Boolean);
const hint = (k: Copy) => lab(k, 'photo') || undefined;
const script = () => faceOf('allura', 400, { lineH: 1.1 });

/* ---------------- shared inner pages ---------------- */
function secHead(c: Ctx, t: Th, kick: string, h: string, x: number, y: number, w: number) {
  const u = c.u;
  const k1 = L(c, t, kick, x, y, w, 1.4 * u, t.accT, { name: 'Kicker' });
  const h1 = H(c, t, h, x, k1.y + k1.h + 1 * u, w, 4.2 * u, t.ink, { lines: 2, name: 'Heading' });
  return h1.y + h1.h + 3 * u;
}
function pIntro(c: Ctx, t: Th, k: Copy, b: Bx) {
  const u = c.u;
  let y = secHead(c, t, 'Introduction', `Dear ${lab(k, 'contact', 'team')},`, b.x, b.y, b.w);
  for (const para of (k.body ?? '').split('\n').filter(Boolean)) { const p = B(c, t, para, b.x, y, b.w, 1.65 * u, t.ink, { lines: 7 }); y = p.y + p.h + 1.8 * u; }
  const sg = T(c, k.name ?? '', b.x, y + 0.5 * u, b.w * 0.6, 3.6 * u, t.accT, { face: script(), lines: 1, name: 'Signature' });
  L(c, t, `${k.name ?? ''}, ${k.role ?? ''}`, b.x, sg.y + sg.h + 0.6 * u, b.w, 1.3 * u, t.mut, { name: 'Signer' });
  y = sg.y + sg.h + 6 * u;
  rr(c, b.x, y, b.w, 20 * u, t.soft, 'About panel', 1.4 * u);
  const ts = on(t, t.soft);
  L(c, ts, `About ${k.brand ?? ''}`, b.x + 3 * u, y + 2.6 * u, b.w - 6 * u, 1.3 * u, ts.accT, { name: 'Panel label' });
  const st = (k.stats ?? []).slice(0, 3), cw = (b.w - 6 * u) / Math.max(1, st.length);
  st.forEach((s, i) => {
    N(c, ts, s.v, b.x + 3 * u + i * cw, y + 6 * u, cw - 2 * u, 5 * u, ts.ink, { name: 'Big figure' });
    B(c, ts, s.l, b.x + 3 * u + i * cw, y + 12.6 * u, cw - 3 * u, 1.4 * u, ts.mut, { lines: 3, name: 'Figure label' });
  });
  y += 25 * u;
  const why = list(k, 'why').slice(0, 3);
  if (why.length) {
    L(c, t, 'Why work with us', b.x, y, b.w, 1.3 * u, t.accT, { name: 'Section label' });
    y += 4 * u;
    const cw2 = (b.w - 4 * u) / 3;
    why.forEach((x, i) => {
      const [a, d] = P(x), xx = b.x + i * (cw2 + 2 * u);
      hr(c, xx, y, cw2, t.acc, 0.25 * u, 'Rule');
      BB(c, t, a, xx, y + 1.8 * u, cw2, 1.9 * u, t.ink, { lines: 2, name: 'Point title' });
      if (d) B(c, t, d, xx, y + 7 * u, cw2, 1.4 * u, t.mut, { lines: 4, name: 'Point text', maxH: b.y + b.h - y - 7 * u });
    });
  }
}
function pScope(c: Ctx, t: Th, k: Copy, b: Bx, card: 'soft' | 'line' | 'outline') {
  const u = c.u;
  let y = secHead(c, t, 'Scope of work', lab(k, 'scopeHead', 'What we will deliver'), b.x, b.y, b.w);
  const ob = lab(k, 'obj');
  if (ob) {
    vr(c, b.x + 0.2 * u, y, 10 * u, t.acc, 0.4 * u, 'Accent bar');
    const p = BB(c, t, ob, b.x + 3 * u, y, b.w - 3 * u, 2.1 * u, t.ink, { lines: 4, name: 'Objective' });
    y = Math.max(y + 10 * u, p.y + p.h) + 5 * u;
  }
  const it = (k.items ?? []).slice(0, 6), rows = Math.ceil(it.length / 2), g = 2.4 * u, cw = (b.w - g) / 2;
  const ch = Math.min(24 * u, (b.y + b.h - y - (rows - 1) * g) / rows);
  it.forEach((x, i) => {
    const [a, d] = P(x), xx = b.x + (i % 2) * (cw + g), yy = y + Math.floor(i / 2) * (ch + g);
    let tc = t;
    if (card === 'soft') { rr(c, xx, yy, cw, ch, t.surf, 'Card', 1.4 * u, softShadow(c, 0.08, 0.6)); tc = on(t, t.surf); }
    else if (card === 'outline') rr(c, xx, yy, cw, ch, { t: 'none' }, 'Card', 1 * u, { stroke: { c: t.line, w: 0.12 * u } });
    else hr(c, xx, yy, cw, t.acc, 0.25 * u, 'Card rule');
    const pad = card === 'line' ? 0 : 2.6 * u, y0 = yy + (card === 'line' ? 2 * u : pad);
    if (k.icons?.[i]) { c.circle(xx + pad + 2.4 * u, y0 + 2.4 * u, 2.4 * u, i % 2 ? t.acc2 : t.acc, 'Icon badge'); c.icon(k.icons[i]!, xx + pad + 1.1 * u, y0 + 1.1 * u, 2.6 * u, i % 2 ? t.onAcc2 : t.onAcc, 'Icon'); }
    const h = BB(c, tc, a, xx + pad, y0 + 6.4 * u, cw - 2 * pad, 1.9 * u, tc.ink, { lines: 2, name: 'Deliverable' });
    if (d) B(c, tc, d, xx + pad, h.y + h.h + 0.8 * u, cw - 2 * pad, 1.45 * u, tc.mut, { lines: 4, name: 'Deliverable detail', maxH: yy + ch - pad - (h.y + h.h + 0.8 * u) });
  });
}
function pPlan(c: Ctx, t: Th, k: Copy, b: Bx) {
  const u = c.u;
  let y = secHead(c, t, 'Timeline', lab(k, 'planHead', 'How the project runs'), b.x, b.y, b.w);
  const ph = list(k, 'phases').slice(0, 4), n = ph.length, cw = b.w / Math.max(1, n);
  hr(c, b.x, y + 1.2 * u, b.w, t.line, 0.2 * u, 'Track');
  ph.forEach((x, i) => {
    const [a, w, d] = P(x), xx = b.x + i * cw;
    c.circle(xx + 1.2 * u, y + 1.2 * u, 1.2 * u, t.acc, 'Phase dot');
    const wn = T(c, w, xx, y + 4 * u, cw - 2 * u, 1.3 * u, t.accT, { face: t.lf, lines: 2, name: 'Phase when' });
    const pa = BB(c, t, a, xx, wn.y + wn.h + 1.2 * u, cw - 2 * u, 1.9 * u, t.ink, { lines: 2, name: 'Phase' });
    if (d) B(c, t, d, xx, pa.y + pa.h + 0.8 * u, cw - 2.4 * u, 1.4 * u, t.mut, { lines: 4, name: 'Phase detail' });
  });
  y += 32 * u;
  y = secHead(c, t, 'Investment', lab(k, 'priceHead', 'Fees and what they cover'), b.x, y, b.w);
  const rows = list(k, 'rows').map((x) => P(x)), rh = 6.4 * u;
  rr(c, b.x, y, b.w, rh, t.acc, 'Table header', 0.6 * u);
  const ta = on(t, t.acc);
  vmid(L(c, ta, 'Item', b.x + 2 * u, 0, b.w * 0.6, 1.3 * u, ta.ink, { name: 'Column head' }), y + rh / 2);
  vmid(L(c, ta, 'Fee', b.x + b.w * 0.6, 0, b.w * 0.4 - 2 * u, 1.3 * u, ta.ink, { align: 'right', name: 'Column head' }), y + rh / 2);
  rows.forEach(([a, v], i) => {
    const yy = y + rh * (i + 1);
    if (i % 2) rr(c, b.x, yy, b.w, rh, t.soft, 'Table stripe');
    vmid(T(c, a, b.x + 2 * u, 0, b.w * 0.66, 1.6 * u, t.ink, { face: t.bf, lines: 1, name: 'Cell' }), yy + rh / 2);
    vmid(T(c, v, b.x + b.w * 0.66, 0, b.w * 0.34 - 2 * u, 1.6 * u, t.ink, { face: t.bb, lines: 1, align: 'right', name: 'Cell' }), yy + rh / 2);
  });
  const ty = y + rh * (rows.length + 1) + 1.2 * u;
  rr(c, b.x, ty, b.w, 8 * u, t.ink, 'Total bar', 0.6 * u);
  const tt = on(t, t.ink);
  vmid(L(c, tt, 'Total investment', b.x + 2 * u, 0, b.w * 0.5, 1.4 * u, tt.ink, { name: 'Total label' }), ty + 4 * u);
  vmid(N(c, tt, lab(k, 'total'), b.x + b.w * 0.5, 0, b.w * 0.5 - 2 * u, 3 * u, tt.ink, { align: 'right', name: 'Total' }), ty + 4 * u);
  B(c, t, lab(k, 'payNote', 'Fees exclude tax. 50% on signing, 50% on completion. Sample figures.'), b.x, ty + 10 * u, b.w, 1.3 * u, t.mut, { lines: 2, name: 'Note' });
}
function pClose(c: Ctx, t: Th, k: Copy, b: Bx) {
  const u = c.u;
  let y = secHead(c, t, 'Next steps', lab(k, 'nextHead', 'Ready when you are'), b.x, b.y, b.w);
  ['Review|Read the proposal and send questions', 'Sign|Approve below or by e-mail', 'Kick off|We book the first workshop'].forEach((x, i) => {
    const [a, d] = P(x), cw = (b.w - 4 * u) / 3, xx = b.x + i * (cw + 2 * u);
    N(c, t, String(i + 1).padStart(2, '0'), xx, y, cw, 5 * u, t.accT, { name: 'Step number' });
    BB(c, t, a, xx, y + 6.4 * u, cw, 1.9 * u, t.ink, { lines: 1, name: 'Step' });
    B(c, t, d, xx, y + 9.8 * u, cw, 1.4 * u, t.mut, { lines: 3, name: 'Step detail' });
  });
  y += 20 * u;
  L(c, t, 'Terms', b.x, y, b.w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 3.6 * u;
  list(k, 'terms').slice(0, 4).forEach((x) => {
    c.circle(b.x + 0.6 * u, y + 1.1 * u, 0.5 * u, t.acc, 'Bullet');
    const p = B(c, t, x, b.x + 2.6 * u, y, b.w - 2.6 * u, 1.45 * u, t.ink, { lines: 2, name: 'Term' });
    y = p.y + p.h + 1.2 * u;
  });
  y = Math.max(y + 6 * u, b.y + b.h - 36 * u);
  L(c, t, 'Acceptance', b.x, y, b.w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 9 * u;
  [[lab(k, 'client'), 'Client'], [k.brand ?? '', 'Provider']].forEach(([who, r], i) => {
    const cw = (b.w - 6 * u) / 2, xx = b.x + i * (cw + 6 * u);
    hr(c, xx, y, cw, t.ink, 0.12 * u, 'Signature line');
    T(c, `${r} · ${who}`, xx, y + 1.4 * u, cw, 1.3 * u, t.mut, { face: t.lf, lines: 2, name: 'Signature caption' });
    hr(c, xx, y + 11 * u, cw * 0.5, t.ink, 0.12 * u, 'Date line');
    L(c, t, 'Date', xx, y + 12.4 * u, cw * 0.5, 1.3 * u, t.mut, { name: 'Date caption' });
  });
  const cy = b.y + b.h - 6 * u;
  T(c, [k.name, k.email, k.phone, k.web].filter(Boolean).join('   ·   '), b.x, cy, b.w, 1.35 * u, t.ink, { face: t.bb, lines: 2, name: 'Contact' });
}

/* ---------------- systems ---------------- */
interface PSys {
  cover: (c: Ctx, t: Th, k: Copy) => void;
  chrome: (c: Ctx, t: Th, k: Copy, i: number) => { t: Th; b: Bx };
  card: 'soft' | 'line' | 'outline';
}
function prop(sys: PSys) {
  return (c: Ctx, k: Copy) => {
    let t = th(c, k);
    c.page.name = 'Cover';
    sys.cover(c, t, k);
    const pages: [string, (c: Ctx, t: Th, k: Copy, b: Bx) => void][] = [['Introduction', pIntro], ['Scope', (c2, t2, k2, b2) => pScope(c2, t2, k2, b2, sys.card)], ['Timeline and investment', pPlan], ['Next steps', pClose]];
    pages.forEach(([name, fn], i) => {
      c.newPage(name);
      t = th(c, k);
      const r = sys.chrome(c, t, k, i + 2);
      fn(c, r.t, k, r.b);
    });
  };
}
const meta = (c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, col = t.ink, mut = t.mut) => {
  const u = c.u, cw = w / 3;
  [['Prepared for', lab(k, 'client')], ['Prepared by', `${k.name ?? ''}, ${k.brand ?? ''}`], ['Date', k.date ?? '']].forEach(([a, b2], i) => {
    L(c, t, a, x + i * cw, y, cw - 2 * u, 1.25 * u, mut, { name: 'Meta label' });
    T(c, b2, x + i * cw, y + 2.4 * u, cw - 2 * u, 1.55 * u, col, { face: t.bb, lines: 2, name: 'Meta value' });
  });
};
const footLine = (c: Ctx, t: Th, k: Copy, i: number, y: number, x0: number, x1: number, col = t.mut) => {
  const u = c.u;
  L(c, t, `${k.brand ?? ''} · ${lab(k, 'client')}`, x0, y, (x1 - x0) * 0.7, 1.26 * u, col, { name: 'Footer' });
  L(c, t, String(i).padStart(2, '0'), x1 - 10 * u, y, 10 * u, 1.26 * u, col, { align: 'right', name: 'Page number' });
};
const mk = (c: Ctx, t: Th, k: Copy, x: number, y: number, col: string, mkCol: string) => {
  const u = c.u, s = 2.4 * u;
  c.path(x, y, s, s, `M${r2(s / 2)} 0A${r2(s / 2)} ${r2(s / 2)} 0 1 1 ${r2(s / 2)} ${r2(s)}V${r2(s / 2)}H0A${r2(s / 2)} ${r2(s / 2)} 0 0 1 ${r2(s / 2)} 0Z`, mkCol, 'Logo mark');
  vmid(T(c, k.brand, x + s * 1.5, 0, c.W * 0.5, 1.6 * u, col, { face: t.bb, lines: 1, name: 'Brand' }), y + s / 2);
};

/* Classic — corporate colour band cover, ruled header pages. */
export const p6Classic = prop({
  card: 'soft',
  cover(c, t, k) {
    const u = c.u;
    rr(c, 0, 0, c.W, c.H * 0.62, t.acc, 'Cover band');
    const ta = on(t, t.acc);
    mk(c, ta, k, 9 * u, 9 * u, ta.ink, ta.ink);
    L(c, ta, k.kicker, 9 * u, 42 * u, c.W - 18 * u, 1.5 * u, ta.ink, { name: 'Kicker' });
    const h = H(c, ta, k.head, 9 * u, 46 * u, c.W - 18 * u, 6.4 * u, ta.ink, { lines: 3, name: 'Title' });
    if (k.sub) B(c, ta, k.sub, 9 * u, h.y + h.h + 2.4 * u, c.W * 0.7, 1.9 * u, ta.mut, { lines: 3, name: 'Subtitle' });
    frame(c, 9 * u, c.H * 0.62 + 5 * u, c.W - 18 * u, c.H * 0.38 - 26 * u, 'rect', hint(k), { radius: 1 * u, name: 'Cover photo' });
    meta(c, t, k, 9 * u, c.H - 16 * u, c.W - 18 * u);
  },
  chrome(c, t, k, i) {
    const u = c.u;
    mk(c, t, k, 9 * u, 6 * u, t.ink, t.acc);
    T(c, k.head, c.W * 0.4, 5.4 * u, c.W * 0.6 - 9 * u, 1.26 * u, t.mut, { face: t.lf, lines: 2, align: 'right', name: 'Running head' });
    hr(c, 9 * u, 11 * u, c.W - 18 * u, t.line, 0.12 * u, 'Rule');
    footLine(c, t, k, i, c.H - 7 * u, 9 * u, c.W - 9 * u);
    return { t, b: { x: 9 * u, y: 17 * u, w: c.W - 18 * u, h: c.H - 30 * u } };
  },
});
/* Editorial — photo-led cover, serif title, folio numbers in the margin. */
export const p6Editorial = prop({
  card: 'line',
  cover(c, t, k) {
    const u = c.u;
    frame(c, 0, 0, c.W, c.H * 0.56, 'rect', hint(k), { name: 'Cover photo' });
    mk(c, t, k, 9 * u, c.H * 0.56 + 6 * u, t.ink, t.acc);
    L(c, t, k.kicker, 9 * u, c.H * 0.56 + 14 * u, c.W - 18 * u, 1.5 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, k.head, 9 * u, c.H * 0.56 + 18 * u, c.W - 18 * u, 6 * u, t.ink, { lines: 3, name: 'Title' });
    if (k.sub) B(c, t, k.sub, 9 * u, h.y + h.h + 2 * u, c.W * 0.75, 1.9 * u, t.mut, { lines: 2, name: 'Subtitle' });
    hr(c, 9 * u, c.H - 19 * u, c.W - 18 * u, t.ink, 0.16 * u, 'Rule');
    meta(c, t, k, 9 * u, c.H - 16 * u, c.W - 18 * u);
  },
  chrome(c, t, k, i) {
    const u = c.u;
    N(c, t, String(i).padStart(2, '0'), 9 * u, 8 * u, 14 * u, 6 * u, t.accT, { name: 'Folio' });
    vr(c, 24 * u, 8 * u, c.H - 20 * u, t.line, 0.12 * u, 'Margin rule');
    T(c, k.brand ?? '', 9 * u, c.H - 12 * u, 13 * u, 1.26 * u, t.mut, { face: t.lf, lines: 3, name: 'Footer' });
    return { t, b: { x: 29 * u, y: 9 * u, w: c.W - 38 * u, h: c.H - 20 * u } };
  },
});
/* Arch — arched photo window, warm neutrals, centred serif. */
export const p6Arch = prop({
  card: 'outline',
  cover(c, t, k) {
    const u = c.u, aw = 58 * u, ah = c.H * 0.37, ky = 20 * u + ah + 7 * u;
    mk(c, t, k, c.W / 2 - 10 * u, 8 * u, t.ink, t.acc);
    c.path((c.W - aw) / 2 - 2 * u, 18 * u, aw + 4 * u, ah + 4 * u, archD(aw + 4 * u, ah + 4 * u), { t: 'none' }, 'Arch outline', { stroke: { c: t.acc, w: 0.14 * u } });
    frame(c, (c.W - aw) / 2, 20 * u, aw, ah, 'arch', hint(k), { name: 'Cover photo' });
    L(c, t, k.kicker, 9 * u, ky, c.W - 18 * u, 1.5 * u, t.accT, { align: 'center', name: 'Kicker' });
    const h = H(c, t, k.head, 10 * u, ky + 4 * u, c.W - 20 * u, 5.6 * u, t.ink, { lines: 3, align: 'center', name: 'Title' });
    if (k.sub) B(c, t, k.sub, 16 * u, h.y + h.h + 2 * u, c.W - 32 * u, 1.8 * u, t.mut, { lines: 2, align: 'center', name: 'Subtitle' });
    meta(c, t, k, 9 * u, c.H - 15 * u, c.W - 18 * u);
  },
  chrome(c, t, k, i) {
    const u = c.u;
    c.path(c.W - 17 * u, 0, 8 * u, 12 * u, archD(8 * u, 12 * u), t.soft, 'Corner arch');
    footLine(c, t, k, i, c.H - 7 * u, 9 * u, c.W - 9 * u);
    return { t, b: { x: 10 * u, y: 15 * u, w: c.W - 20 * u, h: c.H - 28 * u } };
  },
});
/* Mesh — gradient-mesh cover with a glass title card; soft mesh corner on inner pages. */
export const p6Mesh = prop({
  card: 'soft',
  cover(c, t, k) {
    const u = c.u;
    mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc2, t.acc3], { a: 0.9, k: 0.85, dim: t.bg, dimK: t.dark ? 0.5 : 0.25 });
    mk(c, t, k, 9 * u, 9 * u, t.ink, t.ink);
    const f = t.dark ? mix(t.bg, '#000000', 0.2) : mix(t.bg, '#ffffff', 0.55);
    rr(c, 9 * u, 52 * u, c.W - 18 * u, 56 * u, withAlpha(f, 0.86), 'Glass card', 2.4 * u, { stroke: { c: withAlpha('#ffffff', 0.7), w: 0.12 * u } });
    const tg = on(t, f);
    L(c, tg, k.kicker, 14 * u, 58 * u, c.W - 28 * u, 1.5 * u, tg.accT, { name: 'Kicker' });
    const h = H(c, tg, k.head, 14 * u, 62 * u, c.W - 28 * u, 6 * u, tg.ink, { lines: 3, name: 'Title' });
    if (k.sub) B(c, tg, k.sub, 14 * u, h.y + h.h + 2 * u, c.W - 28 * u, 1.8 * u, tg.mut, { lines: 3, name: 'Subtitle' });
    meta(c, tg, k, 14 * u, 96 * u, c.W - 28 * u, tg.ink, tg.mut);
  },
  chrome(c, t, k, i) {
    const u = c.u;
    mesh(c, c.W * 0.55, 0, c.W * 0.45, 22 * u, [t.acc, t.acc2], { a: 0.5, k: 0.6, dim: t.bg, dimK: 0.55 });
    mk(c, t, k, 9 * u, 7 * u, t.ink, t.acc);
    footLine(c, t, k, i, c.H - 7 * u, 9 * u, c.W - 9 * u);
    return { t, b: { x: 9 * u, y: 18 * u, w: c.W - 18 * u, h: c.H - 31 * u } };
  },
});
/* Swiss — oversized title, numbered grid, single accent. */
export const p6Swiss = prop({
  card: 'line',
  cover(c, t, k) {
    const u = c.u;
    rr(c, 0, 0, 3 * u, c.H, t.acc, 'Edge bar');
    mk(c, t, k, 9 * u, 9 * u, t.ink, t.acc);
    N(c, t, 'P—', 9 * u, 22 * u, 40 * u, 14 * u, t.accT, { name: 'Big mark' });
    const h = H(c, t, k.head, 9 * u, 40 * u, c.W - 18 * u, 8.4 * u, t.ink, { lines: 4, name: 'Title' });
    rr(c, 9 * u, h.y + h.h + 4 * u, c.W - 18 * u, 0.6 * u, t.ink, 'Thick rule');
    L(c, t, k.kicker, 9 * u, h.y + h.h + 8 * u, c.W * 0.4, 1.5 * u, t.accT, { name: 'Kicker' });
    if (k.sub) B(c, t, k.sub, c.W * 0.45, h.y + h.h + 8 * u, c.W * 0.55 - 9 * u, 1.9 * u, t.mut, { lines: 4, name: 'Subtitle' });
    meta(c, t, k, 9 * u, c.H - 15 * u, c.W - 18 * u);
  },
  chrome(c, t, k, i) {
    const u = c.u;
    rr(c, 0, 0, 3 * u, c.H, t.acc, 'Edge bar');
    N(c, t, String(i).padStart(2, '0'), c.W - 25 * u, 6 * u, 16 * u, 7 * u, t.ink, { align: 'right', name: 'Page number' });
    L(c, t, `${k.brand ?? ''} — ${k.kicker ?? ''}`, 9 * u, 8 * u, c.W * 0.6, 1.26 * u, t.mut, { name: 'Footer' });
    return { t, b: { x: 9 * u, y: 18 * u, w: c.W - 18 * u, h: c.H - 26 * u } };
  },
});
/* Sidebar — tinted side column on every page with the contents list. */
export const p6Sidebar = prop({
  card: 'outline',
  cover(c, t, k) {
    const u = c.u, sw = 34 * u;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side column');
    const ts = on(t, t.acc3);
    mk(c, ts, k, 6 * u, 9 * u, ts.ink, t.acc);
    ['Introduction', 'Scope of work', 'Timeline and investment', 'Next steps'].forEach((x, i) => {
      N(c, ts, String(i + 2).padStart(2, '0'), 6 * u, 90 * u + i * 9 * u, 6 * u, 2 * u, ts.accT, { name: 'Contents number' });
      T(c, x, 13 * u, 90 * u + i * 9 * u, sw - 17 * u, 1.45 * u, ts.ink, { face: t.bf, lines: 2, name: 'Contents item' });
    });
    frame(c, sw, 0, c.W - sw, c.H * 0.42, 'rect', hint(k), { name: 'Cover photo' });
    L(c, t, k.kicker, sw + 7 * u, c.H * 0.42 + 9 * u, c.W - sw - 14 * u, 1.5 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, k.head, sw + 7 * u, c.H * 0.42 + 13 * u, c.W - sw - 14 * u, 5.6 * u, t.ink, { lines: 4, name: 'Title' });
    if (k.sub) B(c, t, k.sub, sw + 7 * u, h.y + h.h + 2 * u, c.W - sw - 14 * u, 1.8 * u, t.mut, { lines: 3, name: 'Subtitle' });
    L(c, t, 'Prepared for', sw + 7 * u, c.H - 22 * u, 40 * u, 1.25 * u, t.mut, { name: 'Meta label' });
    T(c, lab(k, 'client'), sw + 7 * u, c.H - 19.4 * u, c.W - sw - 14 * u, 1.7 * u, t.ink, { face: t.bb, lines: 2, name: 'Meta value' });
    L(c, t, k.date, sw + 7 * u, c.H - 12 * u, c.W - sw - 14 * u, 1.25 * u, t.mut, { name: 'Date' });
  },
  chrome(c, t, k, i) {
    const u = c.u, sw = 14 * u;
    rr(c, 0, 0, sw, c.H, t.acc3, 'Side rail');
    const ts = on(t, t.acc3);
    N(c, ts, String(i).padStart(2, '0'), 0, 9 * u, sw, 3 * u, ts.ink, { align: 'center', name: 'Page number' });
    T(c, initials(k.brand ?? ''), 0, c.H - 12 * u, sw, 2 * u, ts.ink, { face: t.nf, lines: 1, align: 'center', name: 'Brand initials' });
    L(c, t, `${k.brand ?? ''} · ${lab(k, 'client')}`, sw + 7 * u, c.H - 7 * u, c.W - sw - 14 * u, 1.26 * u, t.mut, { name: 'Footer' });
    return { t, b: { x: sw + 7 * u, y: 10 * u, w: c.W - sw - 14 * u, h: c.H - 22 * u } };
  },
});
/* Luxe — dark cover, gold hairline frame, crest monogram; framed inner pages. */
export const p6Luxe = prop({
  card: 'outline',
  cover(c, t, k) {
    const u = c.u;
    c.bg(t.acc3);
    const td = on(t, t.acc3);
    rr(c, 5 * u, 5 * u, c.W - 10 * u, c.H - 10 * u, { t: 'none' }, 'Gold frame', 0, { stroke: { c: t.acc, w: 0.16 * u } });
    const R = 9 * u;
    ring(c, c.W / 2, 30 * u, R, t.acc, 0.14 * u, 'Crest ring');
    vmid(N(c, td, initials(k.brand ?? ''), c.W / 2 - R, 0, 2 * R, 5 * u, read(t.acc, t.acc3, 4.6), { align: 'center', name: 'Crest monogram' }), 30 * u);
    L(c, td, k.brand, 10 * u, 42 * u, c.W - 20 * u, 1.5 * u, td.ink, { align: 'center', name: 'Brand' });
    const fh = c.H * 0.27;
    frame(c, 18 * u, 50 * u, c.W - 36 * u, fh, 'rect', hint(k), { name: 'Cover photo' });
    L(c, td, k.kicker, 10 * u, 56 * u + fh, c.W - 20 * u, 1.5 * u, read(t.acc, t.acc3, 4.6), { align: 'center', name: 'Kicker' });
    const h = H(c, td, k.head, 12 * u, 60 * u + fh, c.W - 24 * u, 5.4 * u, td.ink, { lines: 3, align: 'center', name: 'Title' });
    if (k.sub) B(c, td, k.sub, 18 * u, h.y + h.h + 2 * u, c.W - 36 * u, 1.7 * u, td.mut, { lines: 2, align: 'center', name: 'Subtitle' });
    L(c, td, `${lab(k, 'client')}  ·  ${k.date ?? ''}`, 10 * u, c.H - 14 * u, c.W - 20 * u, 1.3 * u, td.mut, { align: 'center', name: 'Meta' });
  },
  chrome(c, t, k, i) {
    const u = c.u;
    rr(c, 5 * u, 5 * u, c.W - 10 * u, c.H - 10 * u, { t: 'none' }, 'Gold frame', 0, { stroke: { c: t.acc, w: 0.1 * u } });
    L(c, t, k.brand, 10 * u, 8.6 * u, c.W * 0.5, 1.26 * u, t.mut, { name: 'Running head' });
    L(c, t, String(i).padStart(2, '0'), c.W - 20 * u, 8.6 * u, 10 * u, 1.26 * u, t.accT, { align: 'right', name: 'Page number' });
    return { t, b: { x: 11 * u, y: 16 * u, w: c.W - 22 * u, h: c.H - 28 * u } };
  },
});
/* Geo — Bauhaus-like quarter circles and blocks on the cover; corner motif inside. */
export const p6Geo = prop({
  card: 'soft',
  cover(c, t, k) {
    const u = c.u, s = 25 * u, x0 = c.W - 4 * s, y0 = 0;
    const cols = [t.acc, t.acc2, t.acc3, t.soft];
    for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) {
      const x = x0 + q * s, y = y0 + r * s, col = cols[(r + q) % 4]!, kind = (r * 4 + q) % 5;
      if (kind === 0) c.path(x, y, s, s, quarterD(s, 'br'), col, 'Geo quarter');
      else if (kind === 1) c.circle(x + s / 2, y + s / 2, s / 2, col, 'Geo circle');
      else if (kind === 2) c.rect(x, y, s, s, col, 'Geo block');
      else if (kind === 3) c.path(x, y, s, s, quarterD(s, 'tl'), col, 'Geo quarter');
    }
    mk(c, t, k, 9 * u, 79 * u, t.ink, t.acc);
    L(c, t, k.kicker, 9 * u, 86 * u, c.W - 18 * u, 1.5 * u, t.accT, { name: 'Kicker' });
    const h = H(c, t, k.head, 9 * u, 90 * u, c.W - 18 * u, 6 * u, t.ink, { lines: 3, name: 'Title' });
    if (k.sub) B(c, t, k.sub, 9 * u, h.y + h.h + 2 * u, c.W * 0.75, 1.9 * u, t.mut, { lines: 2, name: 'Subtitle' });
    meta(c, t, k, 9 * u, c.H - 15 * u, c.W - 18 * u);
  },
  chrome(c, t, k, i) {
    const u = c.u, s = 10 * u;
    c.path(c.W - s, 0, s, s, quarterD(s, 'tr'), t.acc, 'Corner quarter');
    c.circle(c.W - s - 3 * u, 3 * u, 1.6 * u, t.acc2, 'Corner dot');
    footLine(c, t, k, i, c.H - 7 * u, 9 * u, c.W - 9 * u);
    return { t, b: { x: 9 * u, y: 12 * u, w: c.W - 18 * u, h: c.H - 25 * u } };
  },
});

/* ---------------- one-pagers ---------------- */
/* Quote — estimate with line items, totals and validity. */
export function o6Quote(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = 9 * u, w = c.W - 2 * m;
  rr(c, 0, 0, c.W, 26 * u, t.acc, 'Header band');
  const ta = on(t, t.acc);
  mk(c, ta, k, m, 8 * u, ta.ink, ta.ink);
  N(c, ta, k.kicker ?? 'Quote', c.W * 0.5, 7 * u, c.W * 0.5 - m, 5 * u, ta.ink, { align: 'right', name: 'Document type' });
  L(c, ta, `No. ${lab(k, 'no', 'Q-0427')}  ·  ${k.date ?? ''}`, c.W * 0.4, 15 * u, c.W * 0.6 - m, 1.3 * u, ta.ink, { align: 'right', name: 'Reference' });
  let y = 34 * u;
  L(c, t, 'Prepared for', m, y, w * 0.5, 1.26 * u, t.mut, { name: 'Meta label' });
  T(c, lab(k, 'client'), m, y + 2.6 * u, w * 0.5, 1.8 * u, t.ink, { face: t.bb, lines: 2, name: 'Client' });
  L(c, t, 'Valid until', m + w * 0.55, y, w * 0.45, 1.26 * u, t.mut, { name: 'Meta label' });
  T(c, lab(k, 'valid', '30 days from issue'), m + w * 0.55, y + 2.6 * u, w * 0.45, 1.8 * u, t.ink, { face: t.bb, lines: 1, name: 'Validity' });
  y += 12 * u;
  const h = H(c, t, k.head, m, y, w, 3.8 * u, t.ink, { lines: 2, name: 'Heading' });
  if (k.sub) { const sb = B(c, t, k.sub, m, h.y + h.h + 1.4 * u, w, 1.55 * u, t.mut, { lines: 3, name: 'Intro' }); y = sb.y + sb.h + 4 * u; } else y = h.y + h.h + 4 * u;
  const rows = list(k, 'rows').map((x) => P(x)), rh = 5.8 * u, cx = [0, 0.56, 0.7, 0.84];
  rr(c, m, y, w, rh, t.ink, 'Table header', 0.6 * u);
  const ti = on(t, t.ink);
  ['Description', 'Qty', 'Rate', 'Amount'].forEach((x, i) => vmid(L(c, ti, x, m + w * cx[i]! + 1.6 * u, 0, w * (i === 3 ? 0.16 : (cx[i + 1]! - cx[i]!)) - 3.2 * u, 1.26 * u, ti.ink, { align: i ? 'right' : 'left', name: 'Column head' }), y + rh / 2));
  rows.forEach((r, j) => {
    const yy = y + rh * (j + 1);
    if (j % 2) rr(c, m, yy, w, rh, t.soft, 'Table stripe');
    r.slice(0, 4).forEach((v, i) => vmid(T(c, v, m + w * cx[i]! + 1.6 * u, 0, w * (i === 3 ? 0.16 : (cx[i + 1]! - cx[i]!)) - 3.2 * u, 1.5 * u, t.ink, { face: i === 3 ? t.bb : t.bf, lines: 1, align: i ? 'right' : 'left', name: 'Cell' }), yy + rh / 2));
  });
  y += rh * (rows.length + 1) + 3 * u;
  [['Subtotal', lab(k, 'subtotal')], ['Tax', lab(k, 'tax')]].forEach(([a, v], i) => {
    L(c, t, a, m + w * 0.5, y + i * 4.4 * u, w * 0.3, 1.3 * u, t.mut, { name: 'Total label' });
    T(c, v, m + w * 0.8, y + i * 4.4 * u - 0.3 * u, w * 0.2 - 1.6 * u, 1.6 * u, t.ink, { face: t.bb, lines: 1, align: 'right', name: 'Total value' });
  });
  y += 10 * u;
  rr(c, m + w * 0.5, y, w * 0.5, 8 * u, t.acc, 'Total bar', 0.6 * u);
  vmid(L(c, ta, 'Total', m + w * 0.5 + 2 * u, 0, w * 0.2, 1.4 * u, ta.ink, { name: 'Total label' }), y + 4 * u);
  vmid(N(c, ta, lab(k, 'total'), m + w * 0.7, 0, w * 0.3 - 2 * u, 3 * u, ta.ink, { align: 'right', name: 'Total' }), y + 4 * u);
  y += 12 * u;
  if (c.H - 16 * u - (y + 3 * u) > 7 * u) {
    L(c, t, 'Notes', m, y, w, 1.3 * u, t.accT, { name: 'Section label' });
    B(c, t, lab(k, 'terms').replace(/;/g, ' · '), m, y + 3 * u, w, 1.3 * u, t.mut, { lines: 4, name: 'Notes', maxH: c.H - 16 * u - (y + 3 * u) });
  }
  hr(c, m, c.H - 12 * u, w * 0.45, t.ink, 0.12 * u, 'Signature line');
  L(c, t, 'Accepted by (name, date)', m, c.H - 10.6 * u, w * 0.45, 1.26 * u, t.mut, { name: 'Signature caption' });
  T(c, [k.email, k.phone, k.web].filter(Boolean).join('  ·  '), m + w * 0.5, c.H - 12 * u, w * 0.5, 1.3 * u, t.ink, { face: t.bb, lines: 2, align: 'right', name: 'Contact' });
}
/* Brief — project brief: dark sidebar with key facts, goals, deliverables, milestones. */
export function o6Brief(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, sw = 32 * u;
  rr(c, 0, 0, sw, c.H, t.acc3, 'Side column');
  const ts = on(t, t.acc3);
  mk(c, ts, k, 5 * u, 8 * u, ts.ink, t.acc);
  let y = 22 * u;
  [['Client', lab(k, 'client')], ['Budget', lab(k, 'total')], ['Timeline', lab(k, 'span', '10 weeks')], ['Owner', `${k.name ?? ''}`], ['Date', k.date ?? '']].forEach(([a, v]) => {
    L(c, ts, a, 5 * u, y, sw - 10 * u, 1.26 * u, ts.accT === ts.ink ? ts.mut : read(t.acc, t.acc3, 4.8), { name: 'Fact label' });
    const tv = T(c, v, 5 * u, y + 2.4 * u, sw - 10 * u, 1.7 * u, ts.ink, { face: t.bb, lines: 2, name: 'Fact value' });
    y = tv.y + tv.h + 4 * u;
  });
  T(c, [k.email, k.phone].filter(Boolean).join('\n'), 5 * u, c.H - 16 * u, sw - 10 * u, 1.3 * u, ts.ink, { face: t.bf, lines: 3, name: 'Contact' });
  const x = sw + 7 * u, w = c.W - x - 8 * u;
  L(c, t, k.kicker, x, 9 * u, w, 1.5 * u, t.accT, { name: 'Kicker' });
  const h = H(c, t, k.head, x, 13 * u, w, 5 * u, t.ink, { lines: 3, name: 'Title' });
  y = h.y + h.h + 2 * u;
  if (k.sub) { const sb = B(c, t, k.sub, x, y, w, 1.65 * u, t.mut, { lines: 4, name: 'Intro' }); y = sb.y + sb.h + 5 * u; }
  L(c, t, 'Goals', x, y, w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 4 * u;
  list(k, 'why').slice(0, 3).forEach((g, i) => {
    const [a, d] = P(g);
    N(c, t, String(i + 1), x, y, 4 * u, 3 * u, t.accT, { name: 'Goal number' });
    const gt = BB(c, t, a, x + 5 * u, y, w - 5 * u, 1.8 * u, t.ink, { lines: 1, name: 'Goal' });
    const gd = B(c, t, d, x + 5 * u, gt.y + gt.h + 0.4 * u, w - 5 * u, 1.4 * u, t.mut, { lines: 2, name: 'Goal detail' });
    y = gd.y + gd.h + 2.4 * u;
  });
  y += 3 * u;
  L(c, t, 'Deliverables', x, y, w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 4 * u;
  (k.items ?? []).slice(0, 6).forEach((it2, i) => {
    const [a] = P(it2), cw = (w - 2 * u) / 2, xx = x + (i % 2) * (cw + 2 * u), yy = y + Math.floor(i / 2) * 7.4 * u;
    rr(c, xx, yy, cw, 6 * u, t.soft, 'Deliverable chip', 3 * u);
    const tc = on(t, t.soft);
    vmid(T(c, a, xx + 2.4 * u, 0, cw - 4.8 * u, 1.5 * u, tc.ink, { face: t.bb, lines: 1, name: 'Deliverable' }), yy + 3 * u);
  });
  y += Math.ceil(Math.min(6, (k.items ?? []).length) / 2) * 7.4 * u + 5 * u;
  L(c, t, 'Milestones', x, y, w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 5 * u;
  const ph = list(k, 'phases').slice(0, 4);
  vr(c, x + 1 * u, y, ph.length * 9 * u - 4 * u, t.line, 0.2 * u, 'Track');
  ph.forEach((p, i) => {
    const [a, wn] = P(p), yy = y + i * 9 * u;
    c.circle(x + 1 * u, yy + 1 * u, 1 * u, t.acc, 'Milestone dot');
    BB(c, t, a, x + 4 * u, yy - 0.2 * u, w * 0.6, 1.7 * u, t.ink, { lines: 1, name: 'Milestone' });
    L(c, t, wn, x + 4 * u + w * 0.6, yy, w * 0.4 - 4 * u, 1.26 * u, t.mut, { align: 'right', name: 'Milestone when' });
  });
}
/* Exec — executive summary: big headline numbers, problem/solution columns, recommendation panel. */
export function o6Exec(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = 9 * u, w = c.W - 2 * m;
  mesh(c, 0, 0, c.W, 46 * u, [t.acc, t.acc2], { a: 0.8, k: 0.6, dim: t.bg, dimK: 0.45 });
  mk(c, t, k, m, 8 * u, t.ink, t.ink);
  L(c, t, k.kicker, m, 20 * u, w, 1.5 * u, t.ink, { name: 'Kicker' });
  const h = H(c, t, k.head, m, 24 * u, w, 5.6 * u, t.ink, { lines: 3, name: 'Title' });
  let y = Math.max(52 * u, h.y + h.h + 6 * u);
  const st = (k.stats ?? []).slice(0, 3), cw = w / Math.max(1, st.length);
  st.forEach((s, i) => {
    if (i) vr(c, m + i * cw, y, 14 * u, t.line, 0.12 * u, 'Rule');
    N(c, t, s.v, m + i * cw + (i ? 3 * u : 0), y, cw - 4 * u, 6.6 * u, i ? t.ink : t.accT, { name: 'Big figure' });
    B(c, t, s.l, m + i * cw + (i ? 3 * u : 0), y + 8.4 * u, cw - 5 * u, 1.4 * u, t.mut, { lines: 3, name: 'Figure label' });
  });
  y += 22 * u;
  const cols = [['The situation', lab(k, 'obj')], ['Our approach', k.sub ?? '']];
  cols.forEach(([a, d], i) => {
    const xx = m + i * (w / 2 + 2 * u), ww = w / 2 - 2 * u;
    hr(c, xx, y, ww, t.ink, 0.2 * u, 'Rule');
    L(c, t, a, xx, y + 2 * u, ww, 1.3 * u, t.accT, { name: 'Column label' });
    B(c, t, d, xx, y + 5.4 * u, ww, 1.5 * u, t.ink, { lines: 8, name: 'Column text', maxH: 19 * u });
  });
  y += 26 * u;
  const py0 = c.H - 30 * u, nItems = Math.max(0, Math.min(4, Math.floor((py0 - 7 * u - y) / (7.6 * u))));
  if (nItems) L(c, t, 'Key deliverables', m, y, w, 1.3 * u, t.accT, { name: 'Section label' });
  y += 4 * u;
  (k.items ?? []).slice(0, nItems).forEach((x, i) => {
    const [a, d] = P(x), yy = y + i * 7.6 * u;
    if (k.icons?.[i]) c.icon(k.icons[i]!, m, yy, 3 * u, t.accT, 'Icon');
    BB(c, t, a, m + 5 * u, yy, w * 0.35, 1.7 * u, t.ink, { lines: 2, name: 'Deliverable' });
    B(c, t, d, m + 5 * u + w * 0.37, yy, w * 0.63 - 5 * u, 1.45 * u, t.mut, { lines: 2, name: 'Deliverable detail' });
  });
  const py = c.H - 30 * u;
  rr(c, m, py, w, 22 * u, t.ink, 'Recommendation panel', 1.6 * u);
  const ti = on(t, t.ink);
  L(c, ti, 'Recommendation', m + 3 * u, py + 3 * u, w - 6 * u, 1.3 * u, read(t.acc, t.ink, 4.8), { name: 'Panel label' });
  BB(c, ti, lab(k, 'rec', `Approve the ${lab(k, 'total')} budget and start on ${k.date ?? 'the agreed date'}.`), m + 3 * u, py + 7 * u, w - 6 * u, 2.1 * u, ti.ink, { lines: 3, name: 'Recommendation' });
  L(c, t, [k.name, k.role, k.email].filter(Boolean).join('  ·  '), m, c.H - 6 * u, w, 1.26 * u, t.mut, { name: 'Footer' });
}
/* Sponsor — sponsorship one-pager: audience stats, three tiers, contact strip. */
export function o6Sponsor(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, m = 8 * u, w = c.W - 2 * m;
  frame(c, 0, 0, c.W, 46 * u, 'rect', hint(k), { name: 'Cover photo' });
  rr(c, 0, 26 * u, c.W, 20 * u, lin(180, withAlpha(t.bg, 0), t.bg), 'Fade');
  rr(c, m, 30 * u, w, 26 * u, t.acc, 'Title panel', 1.6 * u);
  const ta = on(t, t.acc);
  L(c, ta, k.kicker, m + 4 * u, 33.4 * u, w - 8 * u, 1.5 * u, ta.ink, { name: 'Kicker' });
  H(c, ta, k.head, m + 4 * u, 37 * u, w - 8 * u, 4.6 * u, ta.ink, { lines: 2, name: 'Title', maxH: 16 * u });
  let y = 62 * u;
  if (k.sub) { const sb = B(c, t, k.sub, m, y, w, 1.65 * u, t.mut, { lines: 3, name: 'Intro' }); y = sb.y + sb.h + 4 * u; }
  const st = (k.stats ?? []).slice(0, 4), cw = w / Math.max(1, st.length);
  st.forEach((s, i) => {
    N(c, t, s.v, m + i * cw, y, cw - 2 * u, 5 * u, i ? t.ink : t.accT, { name: 'Big figure' });
    B(c, t, s.l, m + i * cw, y + 6.4 * u, cw - 3 * u, 1.35 * u, t.mut, { lines: 2, name: 'Figure label' });
  });
  y += 16 * u;
  const tiers = list(k, 'tiers').slice(0, 3), tw = (w - 4 * u) / 3, thh = c.H - 22 * u - y;
  tiers.forEach((x, i) => {
    const [name, price, feats] = P(x), xx = m + i * (tw + 2 * u), hi = i === 1;
    rr(c, xx, y, tw, thh, hi ? t.ink : t.surf, 'Tier card', 1.4 * u, hi ? {} : { stroke: { c: t.line, w: 0.12 * u } });
    const tt = on(t, hi ? t.ink : t.surf);
    L(c, tt, name, xx + 2.4 * u, y + 3 * u, tw - 4.8 * u, 1.3 * u, hi ? read(t.acc, t.ink, 4.8) : tt.accT, { name: 'Tier' });
    N(c, tt, price, xx + 2.4 * u, y + 6.4 * u, tw - 4.8 * u, 4 * u, tt.ink, { name: 'Price' });
    (feats ?? '').split(',').slice(0, Math.max(1, Math.floor((thh - 16 * u) / (6 * u)))).forEach((f, j) => {
      const yy = y + 14 * u + j * 6 * u;
      c.icon('lucide:check', xx + 2.4 * u, yy + 0.2 * u, 1.8 * u, hi ? read(t.acc, t.ink, 3) : tt.accT, 'Icon');
      T(c, f.trim(), xx + 5 * u, yy, tw - 7.4 * u, 1.4 * u, tt.ink, { face: t.bf, lines: 2, name: 'Tier feature' });
    });
  });
  rr(c, 0, c.H - 16 * u, c.W, 16 * u, t.acc3, 'Contact band');
  const tc = on(t, t.acc3);
  mk(c, tc, k, m, c.H - 9.4 * u, tc.ink, t.acc);
  T(c, [k.name, k.email, k.phone].filter(Boolean).join('  ·  '), c.W * 0.42, c.H - 10 * u, c.W * 0.58 - m, 1.35 * u, tc.ink, { face: t.bb, lines: 2, align: 'right', name: 'Contact' });
}
void dotsD; void softShadow;
