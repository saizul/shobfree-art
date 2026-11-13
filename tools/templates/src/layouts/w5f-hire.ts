/**
 * W5-F hiring posts (LinkedIn 1:1, Facebook 1:1, story 9:16). Five compositions: block-type role board, empty desk
 * illustration, job ticket with chips, team grid with an open seat, job-search bar. Animated unless labels.still.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fin, fr, an, E, LP, T, col, F, hface, mix, alpha, on, pp, rrect, lab, frame, dots, slashes, sparkle, arrowR, checkD } from './w5f-kit.ts';
import { pill } from './common.ts';

const applyLine = (k: Copy) => [k.email, k.web].filter(Boolean).join('  ·  ');

/* 1 */
/** Block type: "WE'RE / HIRING" in stacked colour blocks, role rows (k.items + labels.meta "Remote|Full-time|…"). */
export function f5HireBlock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = fr(c, 7);
  c.bg(pal.bg);
  const words = (lab(k, 'big') || "We're|hiring").split('|');
  const bs = (f.tall ? 19 : 15) * u;
  let y = f.M;
  words.forEach((w, i) => {
    const t = T(c, w, 0, 0, W - 2 * f.M, bs, i ? pal.onAccent : on(pal.ink, pal.accent2), { name: `Big word ${i + 1}`, face: F.anton(), lines: 1, upper: true });
    c.hug(t, 2);
    const padX = 2.4 * u, padY = 0.6 * u;
    const r = c.rect(f.M - padX + (i ? 6 * u : 0), y, t.w + 2 * padX, t.h + 2 * padY, i ? pal.accent : pal.accent2, `Word block ${i + 1}`, { rot: i ? 2 : -2 });
    t.x = r.x + padX; t.y = y + padY; t.rot = r.rot; c.front(t);
    an([r, t], E('stomp', 100 + i * 250, 500));
    y += t.h + 2 * padY + 1.4 * u;
  });
  const items = k.items ?? [];
  const metas = (lab(k, 'meta') || '').split('|');
  let ry = y + 5 * u;
  const rh = (f.tall ? 14 : 8.4) * u;
  items.slice(0, f.tall ? 6 : 4).forEach((it, i) => {
    const row = c.rect(f.M, ry, W - 2 * f.M, rh, pal.surface, `Role row ${i + 1}`, { radius: 1.6 * u, stroke: { c: alpha(pal.ink, 0.1), w: 0.2 * u } });
    const t = T(c, it, f.M + 3 * u, 0, (W - 2 * f.M) * 0.6, (f.tall ? 4.6 : 3.6) * u, on(pal.ink, pal.surface), { name: `Role ${i + 1}`, face: hface(c, k), lines: 1 });
    t.y = ry + (rh - t.h) / 2;
    const m = metas[i] ? T(c, metas[i], W - f.M - (W - 2 * f.M) * 0.36 - 5 * u, 0, (W - 2 * f.M) * 0.36, (f.tall ? 3 : 2.5) * u, on(pal.muted, pal.surface), { name: `Role meta ${i + 1}`, role: 'label', align: 'right', lines: 1 }) : null;
    if (m) m.y = ry + (rh - m.h) / 2;
    const ar = c.path(W - f.M - 4 * u, ry + rh / 2 - 1.2 * u, 2.4 * u, 2.4 * u, arrowR(2.4 * u, 2.4 * u, 0.3), pal.accent, `Role arrow ${i + 1}`);
    an([row, t, ...(m ? [m] : []), ar], E('pan-right', 700 + i * 150, 500));
    ry += rh + 1.6 * u;
  });
  const fy = H - f.M - 4 * u;
  const b = col(c, f.M, W - 2 * f.M, ry + 2 * u, fy - 2 * u, [
    { s: k.sub, size: (f.tall ? 4.2 : 3.2) * u, color: on(pal.muted, pal.bg), name: 'Subheading', lines: 3 },
  ], { anchor: 'middle' });
  an(b.all, E('fade', 1400, 500));
  const ft = T(c, [k.brand, applyLine(k)].filter(Boolean).join('  ·  '), f.M, fy, W - 2 * f.M, 2.6 * u, on(pal.ink, pal.bg), { name: 'Apply', role: 'label', lines: 1 });
  an(ft, E('fade', 1600, 500));
  fin(c, k, 8000);
}

/* 2 */
/** Empty desk illustration (desk, chair, lamp, plant, laptop) with an "open seat" tag; headline + role + apply. */
export function f5HireDesk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = fr(c, 7);
  c.bg(pal.surface);
  const iy = f.tall ? H * 0.4 : H * 0.48, ih = f.tall ? H * 0.44 : H * 0.42;
  const floor = c.rect(0, iy + ih * 0.86, W, H - iy - ih * 0.86, pal.deco, 'Floor');
  const ink = mix(pal.ink, pal.surface, 0.1);
  const dx = W * 0.2, dw = W * 0.6, dy = iy + ih * 0.42;
  const art: Obj[] = [floor];
  art.push(c.rect(dx, dy, dw, ih * 0.06, ink, 'Desk top', { radius: 0.6 * u }));
  art.push(c.rect(dx + dw * 0.06, dy + ih * 0.06, ih * 0.035, ih * 0.38, ink, 'Desk leg 1'));
  art.push(c.rect(dx + dw * 0.94 - ih * 0.035, dy + ih * 0.06, ih * 0.035, ih * 0.38, ink, 'Desk leg 2'));
  // laptop
  art.push(c.rect(dx + dw * 0.32, dy - ih * 0.26, dw * 0.3, ih * 0.24, pal.accent, 'Laptop screen', { radius: 0.8 * u }));
  art.push(c.rect(dx + dw * 0.28, dy - ih * 0.03, dw * 0.38, ih * 0.03, ink, 'Laptop base', { radius: 0.4 * u }));
  // lamp
  art.push(c.rect(dx + dw * 0.08, dy - ih * 0.3, ih * 0.02, ih * 0.3, ink, 'Lamp arm'));
  art.push(c.path(dx + dw * 0.02, dy - ih * 0.38, dw * 0.14, ih * 0.1, pp([[0, ih * 0.1], [dw * 0.03, 0], [dw * 0.11, 0], [dw * 0.14, ih * 0.1]]), pal.accent2, 'Lamp shade'));
  // plant
  art.push(c.path(dx + dw * 0.78, dy - ih * 0.2, dw * 0.14, ih * 0.14, sparkle(dw * 0.14, 0.3), mix('#2f7d4f', pal.surface, 0.1), 'Plant leaves'));
  art.push(c.rect(dx + dw * 0.8, dy - ih * 0.08, dw * 0.1, ih * 0.08, mix(pal.accent, '#000000', 0.15), 'Plant pot', { radius: 0.4 * u }));
  // chair
  const cx = dx + dw * 0.42;
  art.push(c.rect(cx, dy + ih * 0.02, dw * 0.18, ih * 0.3, alpha(pal.ink, 0.75), 'Chair back', { radius: 1.6 * u }));
  art.push(c.rect(cx - dw * 0.02, dy + ih * 0.3, dw * 0.22, ih * 0.06, alpha(pal.ink, 0.85), 'Chair seat', { radius: 0.8 * u }));
  art.push(c.rect(cx + dw * 0.085, dy + ih * 0.36, ih * 0.025, ih * 0.14, alpha(pal.ink, 0.85), 'Chair post'));
  an(art, E('rise', 300, 700));
  const tag = lab(k, 'tag') || 'Your seat';
  const [tr, tt] = pill(c, tag, { x: cx + dw * 0.09, y: dy - ih * 0.5, size: 2.8 * u, bg: pal.ink, color: on(pal.surface, pal.ink), anchor: 'center', name: 'Seat tag' });
  an([tr, tt], E('drop', 900, 600), LP('hop', 2400));
  const res = col(c, f.M, W - 2 * f.M, f.M, iy - 6 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (f.tall ? 9 : 8) * u, color: on(pal.ink, pal.surface), face: hface(c, k), name: 'Headline', lines: 2, mark: on(pal.accent, pal.surface, 3), gap: 1.4 },
    { s: k.role, size: 4 * u, color: on(pal.ink, pal.surface), name: 'Role', lines: 2, gap: 2 },
    { s: k.sub, size: 2.9 * u, color: on(pal.muted, pal.surface), name: 'Subheading', lines: 2, gap: 1.2 },
  ], { anchor: 'middle', align: 'center' });
  an(res.o.Kicker, E('fade', 0, 400)); an(res.o.Headline, E('rise', 150, 600)); an(res.o.Role, E('fade', 500, 500)); an(res.o.Subheading, E('fade', 650, 500));
  const ft = T(c, applyLine(k) || k.brand, f.M, H - f.M - 3 * u, W - 2 * f.M, 2.8 * u, on(pal.ink, pal.deco), { name: 'Apply', role: 'label', align: 'center', lines: 1 });
  an(ft, E('fade', 1200, 500));
  fin(c, k, 8000);
}

/* 3 */
/** Job ticket: a notched card with role, chips (labels.chips "Remote|Full-time|$90–110k"), duties, apply. */
export function f5HireTicket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = fr(c, 7);
  c.bg(pal.accent);
  an(c.path(0, 0, W, H, dots(W, H, 20, Math.round(20 * H / W), 0.3 * u), alpha(pal.onAccent, 0.18), 'Dots'), E('fade', 0, 500));
  const cw = W - 2 * f.M, chh = f.tall ? H * 0.64 : H * 0.78, cx = f.M, cy = (H - chh) / 2 + (f.tall ? 3 * u : 0);
  const card = c.rect(cx, cy, cw, chh, pal.surface, 'Ticket', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } });
  const ny = cy + chh * 0.34;
  const n1 = c.ellipse(cx - 3 * u, ny - 3 * u, 6 * u, 6 * u, pal.accent, 'Notch 1');
  const n2 = c.ellipse(cx + cw - 3 * u, ny - 3 * u, 6 * u, 6 * u, pal.accent, 'Notch 2');
  let dd = ''; for (let x = cx + 5 * u; x < cx + cw - 5 * u; x += 3 * u) dd += pp(rrect(x, ny - 0.15 * u, 1.6 * u, 0.3 * u, 0.1 * u));
  const perf = c.path(0, 0, W, H, dd, alpha(pal.ink, 0.25), 'Perforation');
  an([card, n1, n2, perf], E('rise', 100, 700));
  const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface), acc = on(pal.accent, pal.surface, 4.6);
  const top = col(c, cx + 5 * u, cw - 10 * u, cy + 4 * u, ny - 3 * u, [
    { s: k.kicker ?? 'Now hiring', size: 2.8 * u, color: acc, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.role ?? k.head, size: (f.tall ? 11 : 7) * u, color: ink, face: hface(c, k), name: 'Role', lines: 2, gap: 1 },
    { s: k.brand, size: 3 * u, color: mut, name: 'Company', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  an(top.o.Kicker, E('fade', 500, 400)); an(top.o.Role, E('rise', 650, 600)); an(top.o.Company, E('fade', 900, 400));
  // chips
  const chips = (lab(k, 'chips') || '').split('|').filter(Boolean);
  let x = cx + 5 * u; let y = ny + 4 * u;
  const chipObjs: Obj[] = [];
  chips.forEach((s, i) => {
    const [r, t] = pill(c, s, { x, y, size: (f.tall ? 3.2 : 2.6) * u, bg: i === 0 ? pal.accent : alpha(pal.ink, 0.08), color: i === 0 ? pal.onAccent : ink, name: `Chip ${i + 1}` });
    if (r.x + r.w > cx + cw - 5 * u) { y += r.h + 1.4 * u; x = cx + 5 * u; const dx0 = x - r.x; r.x += dx0; t.x += dx0; r.y = y; t.y = y + (r.h - t.h) / 2; }
    x = r.x + r.w + 1.4 * u;
    chipObjs.push(r, t);
  });
  an(chipObjs, E('pop', 1100, 450));
  const chipBottom = chipObjs.length ? Math.max(...chipObjs.map((o) => o.y + o.h)) : y;
  const duties = (k.items ?? []).slice(0, f.tall ? 5 : 3);
  const list = col(c, cx + 5 * u, cw - 10 * u, chipBottom + 3 * u, cy + chh - 11 * u, duties.map((d, i) => (kk: number) => {
    const s = (f.tall ? 4 : 3) * u * kk;
    const ck = c.path(cx + 5 * u, 0, s, s, checkD(s), acc, `Check ${i + 1}`);
    const t = T(c, d, cx + 5 * u + s * 1.6, 0, cw - 10 * u - s * 1.6, s, ink, { name: `Duty ${i + 1}`, lines: 2 });
    ck.y = t.y + (Math.min(t.h, s * 1.3) - s) / 2;
    return [ck, t];
  }), { anchor: 'top', gap: 1.4 });
  an(list.all, E('fade', 1300, 500));
  const ap = T(c, applyLine(k), cx + 5 * u, cy + chh - 8 * u, cw - 10 * u, 2.7 * u, acc, { name: 'Apply', role: 'label', lines: 1 });
  an(ap, E('fade', 1500, 400));
  fin(c, k, 8500);
}

/* 4 */
/** Team grid: drop-in circle frames for the team and one open slot (accent, "?") — "this could be you". */
export function f5HireTeam(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = fr(c, 7);
  c.bg(pal.bg);
  const cols = f.tall ? 3 : 4, rows = f.tall ? 3 : 2;
  const gw = W - 2 * f.M, cell = gw / cols, D = cell * 0.78;
  const gy = f.tall ? H * 0.36 : H * 0.33;
  const open = Number(lab(k, 'open') || (rows * cols - 2));
  const objs: Obj[] = [];
  for (let i = 0; i < rows * cols; i++) {
    const r = Math.floor(i / cols), cI = i % cols;
    const x = f.M + cI * cell + (cell - D) / 2, y = gy + r * cell * 0.92 + (cell * 0.92 - D) / 2;
    if (i === open) {
      const o = c.ellipse(x, y, D, D, pal.accent, 'Open slot', { stroke: { c: pal.accent, w: 0.5 * u, dash: [2 * u, 1.4 * u] } as never });
      const q = T(c, '?', x, 0, D, D * 0.5, pal.onAccent, { name: 'Question mark', face: F.black(), align: 'center', lines: 1 });
      q.y = y + (D - q.h) / 2;
      an([o, q], E('pop', 1200, 500), LP('pulse', 1600));
    } else {
      const fr_ = frame(c, x, y, D, D, 'circle', 'none', { name: `Team photo ${i + 1}` });
      objs.push(fr_);
    }
  }
  objs.forEach((o, i) => an(o, E('pop', 300 + i * 90, 400)));
  const top = col(c, f.M, gw, f.M, gy - 3 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (f.tall ? 9 : 7.4) * u, color: on(pal.ink, pal.bg), face: hface(c, k), name: 'Headline', lines: 2, mark: on(pal.accent, pal.bg, 3), gap: 1.2 },
  ], { anchor: 'middle' });
  an(top.o.Kicker, E('fade', 0, 400)); an(top.o.Headline, E('rise', 150, 600));
  const by = gy + rows * cell * 0.92 + 3 * u;
  const bot = col(c, f.M, gw, by, H - f.M, [
    { s: k.role, size: 4 * u, color: on(pal.ink, pal.bg), face: hface(c, k), name: 'Role', lines: 2 },
    { s: k.sub, size: 2.9 * u, color: on(pal.muted, pal.bg), name: 'Subheading', lines: 2, gap: 1 },
    { s: applyLine(k), size: 2.7 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Apply', lines: 1, gap: 1.6 },
  ], { anchor: 'middle' });
  an(bot.all, E('fade', 1400, 500));
  fin(c, k, 8000);
}

/* 5 */
/** Job search: search bar with the role typed in, results list (k.items), cursor, brand + apply. */
export function f5HireSearch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const f = fr(c, 7);
  const bg = pal.dark ? pal.bg : pal.bg2;
  c.bg(bg);
  an(c.path(0, 0, W, H * 0.3, slashes(W, H * 0.3, 30, 0.08), alpha(pal.accent, 0.12), 'Stripes'), E('fade', 0, 400));
  const top = col(c, f.M, W - 2 * f.M, f.M, f.tall ? H * 0.3 : H * 0.3, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (f.tall ? 12 : 7.6) * u, color: on(pal.ink, bg), face: hface(c, k), name: 'Headline', lines: 3, mark: on(pal.accent, bg, 3), gap: 1.2 },
  ], { anchor: 'middle' });
  an(top.o.Kicker, E('fade', 0, 400)); an(top.o.Headline, E('rise', 150, 600));
  const sy = (f.tall ? H * 0.3 : H * 0.34), sh = (f.tall ? 13 : 10) * u;
  const bar = c.rect(f.M, sy, W - 2 * f.M, sh, pal.surface, 'Search bar', { radius: sh / 2, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2.4 * u } });
  const ic = c.icon('lucide:search', f.M + 3 * u, sy + (sh - 4.4 * u) / 2, 4.4 * u, on(pal.muted, pal.surface), 'Search icon');
  const q = T(c, k.role, f.M + 9 * u, 0, W - 2 * f.M - 24 * u, 3.6 * u, on(pal.ink, pal.surface), { name: 'Search text', lines: 1 });
  q.y = sy + (sh - q.h) / 2;
  const btn = c.ellipse(W - f.M - sh + 1 * u, sy + 1 * u, sh - 2 * u, sh - 2 * u, pal.accent, 'Search button');
  const ba = c.path(W - f.M - sh + 1 * u + (sh - 2 * u) * 0.3, sy + 1 * u + (sh - 2 * u) * 0.3, (sh - 2 * u) * 0.4, (sh - 2 * u) * 0.4, arrowR((sh - 2 * u) * 0.4, (sh - 2 * u) * 0.4, 0.3), pal.onAccent, 'Search arrow');
  an([bar, ic], E('pop', 400, 500)); an(q, E('typewriter', 700, 900)); an([btn, ba], E('pop', 1000, 400));
  const items = (k.items ?? []).slice(0, f.tall ? 4 : 3);
  const metas = (lab(k, 'meta') || '').split('|');
  let y = sy + sh + 4 * u;
  const rh = (f.tall ? 21 : 10.5) * u;
  items.forEach((it, i) => {
    const hl = i === 0;
    const card = c.rect(f.M, y, W - 2 * f.M, rh, hl ? pal.surface : alpha(pal.surface, 0.7), `Result ${i + 1}`, { radius: 1.8 * u, ...(hl ? { stroke: { c: pal.accent, w: 0.5 * u } } : {}) });
    const lg = c.rect(f.M + 3 * u, y + (rh - 6 * u) / 2, 6 * u, 6 * u, hl ? pal.accent : alpha(pal.ink, 0.15), `Result logo ${i + 1}`, { radius: 1.2 * u });
    const t = T(c, it, f.M + 12 * u, y + rh * 0.18, W - 2 * f.M - 26 * u, (f.tall ? 4.4 : 3.4) * u, on(pal.ink, pal.surface), { name: `Result title ${i + 1}`, face: hface(c, k), lines: 1 });
    const m = metas[i] ? T(c, metas[i], f.M + 12 * u, t.y + t.h + 0.4 * u, W - 2 * f.M - 26 * u, (f.tall ? 3.1 : 2.5) * u, on(pal.muted, pal.surface), { name: `Result meta ${i + 1}`, lines: 1 }) : null;
    const objs: Obj[] = [card, lg, t, ...(m ? [m] : [])];
    if (hl) { const [r2, t2] = pill(c, lab(k, 'badge') || 'Apply', { x: W - f.M - 3 * u, y: y + (rh - 6 * u) / 2, size: 2.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'right', name: 'Apply badge' }); objs.push(r2, t2); }
    an(objs, E('rise', 1300 + i * 150, 500));
    y += rh + 1.6 * u;
  });
  const ft = T(c, [k.brand, applyLine(k)].filter(Boolean).join('  ·  '), f.M, H - f.M - 3 * u, W - 2 * f.M, 2.7 * u, on(pal.ink, bg), { name: 'Apply', role: 'label', align: 'center', lines: 1 });
  an(ft, E('fade', 1800, 400));
  fin(c, k, 9000);
}
