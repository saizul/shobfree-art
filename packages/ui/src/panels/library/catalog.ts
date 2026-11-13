/**
 * WP25 — element library: 500+ original vector elements built in code (no third-party artwork), plus 30 extra
 * photo-frame masks. Pure + deterministic (seeded); loaded lazily by the Elements panel (own chunk).
 */
import { parsePath } from '@art/engine/core';
import {
  blob, circle, ellipse, f, head, pline, poly, radial, rect, ring, rng, rot, rrect, scallop, smoothClosed, smoothOpen, starPts, taper, wave, zigzag, type Pt,
} from './geom';

export type LibCat = 'shapes' | 'lines' | 'badges' | 'frames' | 'arrows' | 'speech' | 'blobs' | 'abstract' | 'illustrations' | 'stickers' | 'patterns';
export const LIB_CATS: { id: LibCat; name: string }[] = [
  { id: 'shapes', name: 'Shapes' }, { id: 'lines', name: 'Lines & dividers' }, { id: 'badges', name: 'Badges & ribbons' },
  { id: 'frames', name: 'Photo frames & mockups' }, { id: 'arrows', name: 'Arrows' }, { id: 'speech', name: 'Speech bubbles' },
  { id: 'blobs', name: 'Blobs' }, { id: 'abstract', name: 'Abstract' }, { id: 'illustrations', name: 'Illustrations' },
  { id: 'stickers', name: 'Stickers' }, { id: 'patterns', name: 'Patterns & textures' },
];

export interface Part { d: string; c?: string; s?: string; sw?: number; o?: number; dash?: number[]; cap?: 'round' | 'butt' }
/** A drop-in photo slot (becomes a frame placeholder; `mask` = unit-space path). */
export interface Slot { x: number; y: number; w: number; h: number; mask?: string; radius?: number }
export interface LibEl { id: string; name: string; cat: LibCat; tags: string; w: number; h: number; parts: Part[]; slots?: Slot[]; over?: Part[] }

const C = { blue: '#0a57d6', teal: '#14b8a6', amber: '#f59e0b', red: '#ef4444', violet: '#8b5cf6', pink: '#ec4899', green: '#22c55e', sky: '#0ea5e9', orange: '#f97316', ink: '#111827', yellow: '#facc15', slate: '#64748b', white: '#ffffff', cream: '#fef3c7', navy: '#1e3a8a', rose: '#fda4af', mint: '#a7f3d0', lilac: '#ddd6fe', gold: '#d4a017', brown: '#92400e' };
const PAL = [C.blue, C.teal, C.amber, C.red, C.violet, C.pink, C.green, C.sky, C.orange, C.ink, C.yellow, C.slate];
const col = (i: number) => PAL[((i % PAL.length) + PAL.length) % PAL.length]!;
const fill = (d: string, c: string, o?: number): Part => (o === undefined ? { d, c } : { d, c, o });
const line = (d: string, s: string, sw: number, extra: Partial<Part> = {}): Part => ({ d, s, sw, cap: 'round', ...extra });

/* ------------------------------------------------------------------ shapes */
function shapes(): LibEl[] {
  const out: LibEl[] = [];
  const S = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `shape-${id}`, name, cat: 'shapes', tags: `shape ${tags}`, w, h, parts });
  const names: Record<number, string> = { 3: 'Triangle', 4: 'Diamond', 5: 'Pentagon', 6: 'Hexagon', 7: 'Heptagon', 8: 'Octagon', 9: 'Nonagon', 10: 'Decagon', 11: 'Hendecagon', 12: 'Dodecagon' };
  for (let n = 3; n <= 12; n++) S(`poly${n}`, names[n]!, `polygon ${n} sides geometric`, 200, 200, [fill(poly(radial(100, 104, 96, n)), col(n))]);
  for (const n of [4, 5, 6, 7, 8, 10, 12]) for (const [k, ratio] of [['sharp', 0.4], ['soft', 0.62]] as const)
    S(`star${n}-${k}`, `${n}-point star${k === 'soft' ? ' (soft)' : ''}`, `star ${n} points`, 200, 200, [fill(poly(starPts(100, 100, 96, 96 * ratio, n)), col(n + (k === 'soft' ? 3 : 0)))]);
  for (const n of [12, 16, 20, 24, 32]) S(`burst${n}`, `Burst ${n}`, 'burst starburst sale seal explosion', 200, 200, [fill(poly(starPts(100, 100, 98, 80, n)), n % 8 ? C.red : C.amber)]);
  S('half-circle', 'Half circle', 'semicircle half moon', 200, 100, [fill(`M0 100C0 44.8 44.8 0 100 0C155.2 0 200 44.8 200 100Z`, C.teal)]);
  S('quarter-circle', 'Quarter circle', 'quarter pie corner', 200, 200, [fill(`M0 0C110.5 0 200 89.5 200 200H0Z`, C.violet)]);
  S('three-quarter', 'Pie (three quarters)', 'pie chart pacman', 200, 200, [fill(`M100 100V4C153 4 196 47 196 100C196 153 153 196 100 196C47 196 4 153 4 100H100Z`, C.amber)]);
  S('ring-thin', 'Thin ring', 'circle outline ring donut', 200, 200, [fill(ring(100, 100, 96, 82), C.blue)]);
  S('ring-thick', 'Thick ring', 'circle ring donut', 200, 200, [fill(ring(100, 100, 96, 56), C.pink)]);
  S('semi-ring', 'Arch band', 'rainbow arc band semicircle', 200, 100, [fill(`M0 100C0 44.8 44.8 0 100 0C155.2 0 200 44.8 200 100H160C160 66.9 133.1 40 100 40C66.9 40 40 66.9 40 100Z`, C.orange)]);
  S('plus', 'Plus', 'cross add medical', 200, 200, [fill(poly([[70, 0], [130, 0], [130, 70], [200, 70], [200, 130], [130, 130], [130, 200], [70, 200], [70, 130], [0, 130], [0, 70], [70, 70]]), C.red)]);
  S('plus-thin', 'Thin plus', 'cross add', 200, 200, [fill(poly([[88, 0], [112, 0], [112, 88], [200, 88], [200, 112], [112, 112], [112, 200], [88, 200], [88, 112], [0, 112], [0, 88], [88, 88]]), C.ink)]);
  S('x', 'X mark', 'cross close multiply', 200, 200, [fill(poly([[30, 0], [100, 70], [170, 0], [200, 30], [130, 100], [200, 170], [170, 200], [100, 130], [30, 200], [0, 170], [70, 100], [0, 30]]), C.ink)]);
  S('parallelogram', 'Parallelogram', 'slanted quad', 240, 140, [fill(poly([[50, 0], [240, 0], [190, 140], [0, 140]]), C.sky)]);
  S('trapezoid', 'Trapezoid', 'quad', 240, 140, [fill(poly([[50, 0], [190, 0], [240, 140], [0, 140]]), C.green)]);
  S('kite', 'Kite', 'diamond rhombus', 160, 220, [fill(poly([[80, 0], [160, 80], [80, 220], [0, 80]]), C.violet)]);
  S('chevron-r', 'Chevron right', 'chevron arrow pointer next', 200, 200, [fill(poly([[20, 0], [110, 0], [190, 100], [110, 200], [20, 200], [100, 100]]), C.blue)]);
  S('chevron-d', 'Chevron down', 'chevron arrow pointer', 200, 200, [fill(poly([[0, 20], [100, 100], [200, 20], [200, 110], [100, 190], [0, 110]]), C.teal)]);
  S('pentagon-tag', 'Tag shape', 'label tag step process', 240, 120, [fill(poly([[0, 0], [180, 0], [240, 60], [180, 120], [0, 120]]), C.orange)]);
  S('step', 'Process step', 'step process chevron timeline', 240, 120, [fill(poly([[0, 0], [190, 0], [240, 60], [190, 120], [0, 120], [50, 60]]), C.pink)]);
  S('cloud', 'Cloud', 'weather sky', 260, 160, [fill(cloudPath(0, 0, 260, 160), C.sky)]);
  S('drop', 'Drop', 'water drop rain teardrop', 160, 220, [fill('M80 0C80 0 160 96 160 140C160 184 124 220 80 220C36 220 0 184 0 140C0 96 80 0 80 0Z', C.blue)]);
  S('moon', 'Crescent', 'moon night eid', 200, 200, [fill('M120 4C60 14 26 80 46 136C62 180 108 204 156 192C112 212 52 196 22 150C-14 92 18 14 86 2C98 0 110 0 120 4Z', C.amber)]);
  S('shield', 'Shield', 'security protect badge', 180, 220, [fill('M90 0L180 30V100C180 160 140 200 90 220C40 200 0 160 0 100V30Z', C.navy)]);
  S('shield-round', 'Round shield', 'badge crest', 180, 220, [fill('M0 20C30 20 60 10 90 0C120 10 150 20 180 20V110C180 170 130 205 90 220C50 205 0 170 0 110Z', C.green)]);
  S('ticket', 'Ticket', 'ticket coupon event', 260, 130, [fill('M0 0H260V45C246 45 236 55 236 65C236 75 246 85 260 85V130H0V85C14 85 24 75 24 65C24 55 14 45 0 45Z', C.red)]);
  S('pill', 'Pill', 'capsule button rounded', 260, 100, [fill(rrect(0, 0, 260, 100, 50), C.violet)]);
  S('squircle', 'Squircle', 'rounded square app', 200, 200, [fill(smoothClosed([[100, 0], [190, 10], [200, 100], [190, 190], [100, 200], [10, 190], [0, 100], [10, 10]], 0.9), C.teal)]);
  S('leaf', 'Leaf shape', 'leaf petal nature', 200, 200, [fill('M0 200C0 90 90 0 200 0C200 110 110 200 0 200Z', C.green)]);
  S('egg', 'Egg', 'oval easter', 160, 210, [fill('M80 0C130 0 160 80 160 130C160 175 125 210 80 210C35 210 0 175 0 130C0 80 30 0 80 0Z', C.cream)]);
  S('lens', 'Lens', 'eye vesica almond', 240, 140, [fill('M0 70C60 -23 180 -23 240 70C180 163 60 163 0 70Z', C.sky)]);
  S('cube', 'Cube', '3d isometric box', 200, 220, [fill(poly([[100, 0], [200, 55], [100, 110], [0, 55]]), '#93c5fd'), fill(poly([[0, 55], [100, 110], [100, 220], [0, 165]]), '#3b82f6'), fill(poly([[200, 55], [200, 165], [100, 220], [100, 110]]), '#1d4ed8')]);
  S('cylinder', 'Cylinder', '3d database can', 160, 220, [fill(`M0 30V190C0 207 36 220 80 220C124 220 160 207 160 190V30Z`, '#14b8a6'), fill(ellipse(80, 30, 80, 30), '#5eead4')]);
  S('pyramid', 'Pyramid', '3d triangle', 220, 180, [fill(poly([[110, 0], [220, 180], [110, 150]]), '#f59e0b'), fill(poly([[110, 0], [110, 150], [0, 180]]), '#fcd34d')]);
  S('heart-outline', 'Heart outline', 'love heart', 200, 180, [fill(heartPath(0, 0, 200, 180) + heartPath(22, 22, 156, 136, false), C.red)]);
  S('rounded-tri', 'Soft triangle', 'triangle rounded', 200, 180, [fill(smoothClosed([[100, 4], [196, 176], [4, 176]], 0.35), C.orange)]);
  S('cross-round', 'Rounded cross', 'plus soft', 200, 200, [fill(rrect(70, 0, 60, 200, 30) + rrect(0, 70, 200, 60, 30), C.green)]);
  S('frame-square', 'Square outline', 'border box outline', 200, 200, [fill(rect(0, 0, 200, 200) + rect(18, 18, 164, 164, false), C.ink)]);
  S('arch-shape', 'Arch', 'arch window door', 160, 220, [fill('M0 220V80C0 36 36 0 80 0C124 0 160 36 160 80V220Z', C.rose)]);
  S('bowtie', 'Bow tie', 'bow ribbon', 220, 120, [fill(poly([[0, 0], [110, 50], [220, 0], [220, 120], [110, 70], [0, 120]]), C.ink)]);
  S('lightning-shape', 'Bolt', 'lightning flash energy', 140, 220, [fill(poly([[80, 0], [0, 130], [64, 130], [44, 220], [140, 80], [76, 80], [100, 0]]), C.yellow)]);
  S('flower-shape', 'Flower shape', 'flower scallop petals', 200, 200, [fill(scallop(100, 100, 98, 8, 0.18), C.pink)]);
  S('gear', 'Gear', 'cog settings', 200, 200, [fill(poly(gearPts(100, 100, 98, 78, 10)) + circle(100, 100, 30, false), C.slate)]);
  S('speech-shape', 'Rounded square', 'tile card', 200, 200, [fill(rrect(0, 0, 200, 200, 36), C.amber)]);
  return out;
}

function heartPath(x: number, y: number, w: number, h: number, cw = true): string {
  const P = (u: number, v: number) => `${f(x + u * w)} ${f(y + v * h)}`;
  const d = `M${P(0.5, 0.25)}C${P(0.5, 0.1)} ${P(0.38, 0)} ${P(0.25, 0)}C${P(0.1, 0)} ${P(0, 0.12)} ${P(0, 0.3)}C${P(0, 0.58)} ${P(0.28, 0.78)} ${P(0.5, 1)}C${P(0.72, 0.78)} ${P(1, 0.58)} ${P(1, 0.3)}C${P(1, 0.12)} ${P(0.9, 0)} ${P(0.75, 0)}C${P(0.62, 0)} ${P(0.5, 0.1)} ${P(0.5, 0.25)}Z`;
  if (cw) return d;
  return `M${P(0.5, 0.25)}C${P(0.5, 0.1)} ${P(0.62, 0)} ${P(0.75, 0)}C${P(0.9, 0)} ${P(1, 0.12)} ${P(1, 0.3)}C${P(1, 0.58)} ${P(0.72, 0.78)} ${P(0.5, 1)}C${P(0.28, 0.78)} ${P(0, 0.58)} ${P(0, 0.3)}C${P(0, 0.12)} ${P(0.1, 0)} ${P(0.25, 0)}C${P(0.38, 0)} ${P(0.5, 0.1)} ${P(0.5, 0.25)}Z`;
}
function cloudPath(x: number, y: number, w: number, h: number): string {
  const P = (u: number, v: number): Pt => [x + u * w, y + v * h];
  return smoothClosed([P(0.12, 1), P(0.02, 0.72), P(0.16, 0.48), P(0.3, 0.42), P(0.38, 0.14), P(0.58, 0.04), P(0.74, 0.22), P(0.88, 0.32), P(0.99, 0.62), P(0.9, 1)], 0.9);
}
function gearPts(cx: number, cy: number, R: number, r: number, n: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n, s = (2 * Math.PI) / n;
    for (const [da, rr] of [[0, r], [0.12, R], [0.38, R], [0.5, r]] as const) out.push([cx + rr * Math.cos(a0 + da * s), cy + rr * Math.sin(a0 + da * s)]);
  }
  return out;
}

/* ------------------------------------------------------------------ lines & dividers */
function lines(): LibEl[] {
  const out: LibEl[] = [];
  const L = (id: string, name: string, tags: string, h: number, parts: Part[], w = 400) => out.push({ id: `line-${id}`, name, cat: 'lines', tags: `line divider separator ${tags}`, w, h, parts });
  for (const [i, amp] of [6, 12, 18].entries()) for (const per of [3, 6]) L(`wave-${amp}-${per}`, `Wave line ${i + 1}${per === 6 ? ' (tight)' : ''}`, 'wave wavy water', 60, [line(wave(4, 396, 30, amp, per), col(i + 7), 5)]);
  for (const [i, amp] of [6, 14].entries()) for (const teeth of [6, 12, 20]) L(`zigzag-${amp}-${teeth}`, `Zigzag ${teeth}`, 'zigzag zig zag', 50, [line(zigzag(4, 396, 25, amp, teeth), col(i + 3), 4, { cap: 'round' })]);
  for (const n of [12, 20, 30]) L(`dots-${n}`, `Dotted line (${n})`, 'dots dotted', 30, [fill(Array.from({ length: n }, (_, i) => circle(8 + (i * 384) / (n - 1), 15, Math.min(7, 150 / n))).join(''), C.ink)]);
  for (const [i, dash] of [[18, 10], [6, 8], [30, 10, 4, 10]].entries()) L(`dashed-${i}`, ['Long dashes', 'Short dashes', 'Dash dot'][i]!, 'dashed', 20, [line('M4 10H396', C.ink, 4, { dash, cap: 'butt' })]);
  L('double', 'Double line', 'double', 30, [line('M2 8H398', C.ink, 3), line('M2 22H398', C.ink, 3)]);
  L('triple', 'Triple line', 'triple', 40, [line('M2 8H398', C.ink, 2), line('M2 20H398', C.ink, 2), line('M2 32H398', C.ink, 2)]);
  L('thick-thin', 'Thick and thin', 'classic rule', 30, [fill(rect(0, 4, 400, 10), C.ink), fill(rect(0, 20, 400, 3), C.ink)]);
  const centre = (id: string, name: string, mark: string, c: string) => L(`centre-${id}`, name, `ornament ${id}`, 40, [line('M2 20H170', c, 3), line('M230 20H398', c, 3), fill(mark, c)]);
  centre('diamond', 'Line with diamond', poly([[200, 6], [214, 20], [200, 34], [186, 20]]), C.gold);
  centre('circle', 'Line with dot', circle(200, 20, 10), C.ink);
  centre('star', 'Line with star', poly(starPts(200, 20, 16, 7, 5)), C.amber);
  centre('heart', 'Line with heart', heartPath(184, 6, 32, 28), C.red);
  centre('trio', 'Line with three dots', circle(180, 20, 5) + circle(200, 20, 5) + circle(220, 20, 5), C.slate);
  L('end-dots', 'Line with end dots', 'dots ends', 30, [line('M14 15H386', C.ink, 3), fill(circle(10, 15, 8) + circle(390, 15, 8), C.ink)]);
  L('end-diamonds', 'Line with end diamonds', 'diamond ends', 30, [line('M20 15H380', C.gold, 3), fill(poly([[2, 15], [14, 5], [26, 15], [14, 25]]) + poly([[374, 15], [386, 5], [398, 15], [386, 25]]), C.gold)]);
  for (const [i, n] of [10, 18].entries()) {
    const step = 392 / n;
    let d = `M4 30`;
    for (let k = 0; k < n; k++) d += `Q${f(4 + step * (k + 0.5))} ${i ? 6 : 0} ${f(4 + step * (k + 1))} 30`;
    L(`scallop-${n}`, `Scallop line ${i + 1}`, 'scallop lace', 36, [line(d, C.pink, 4)]);
  }
  for (const [i, n] of [5, 9].entries()) {
    const pts: Pt[] = [];
    for (let k = 0; k <= n * 12; k++) { const t = k / 12; pts.push([4 + (392 * k) / (n * 12) + Math.cos(t * 2 * Math.PI) * 12, 30 + Math.sin(t * 2 * Math.PI) * 16]); }
    L(`loops-${n}`, `Loopy line ${i + 1}`, 'squiggle loops curly', 60, [line(smoothOpen(pts), C.violet, 4)]);
  }
  for (const [i, wid] of [8, 14, 22].entries()) L(`brush-${i}`, `Brush stroke ${i + 1}`, 'brush stroke tapered paint swash', 50, [fill(taper(4, 25 + i * 2, 396, 25 - i * 2, wid, i * 2), [C.ink, C.red, C.blue][i]!)]);
  const flour = (id: string, name: string, d: string) => L(`flourish-${id}`, name, 'ornament flourish vintage wedding swirl', 60, [line(d, C.gold, 3)]);
  flour('1', 'Flourish divider', 'M10 30C80 30 110 6 150 18C176 26 170 44 156 40C140 36 150 18 200 30C250 18 260 36 244 40C230 44 224 26 250 18C290 6 320 30 390 30');
  flour('2', 'Swirl divider', 'M10 30H140C160 30 166 14 180 14C194 14 196 30 184 34C172 38 166 26 200 26C234 26 228 38 216 34C204 30 206 14 220 14C234 14 240 30 260 30H390');
  flour('3', 'Curl divider', 'M20 30C70 10 120 50 170 30C185 24 190 14 200 14C210 14 215 24 230 30C280 50 330 10 380 30');
  flour('4', 'Leafy divider', 'M30 30H370M200 30C190 14 172 10 160 14C172 24 186 30 200 30C214 30 228 24 240 14C228 10 210 14 200 30');
  L('xs', 'Cross stitch line', 'stitch x crosses', 30, [line(Array.from({ length: 16 }, (_, i) => { const x = 12 + i * 25.3; return `M${f(x - 7)} 8L${f(x + 7)} 22M${f(x + 7)} 8L${f(x - 7)} 22`; }).join(''), C.red, 3)]);
  L('pluses', 'Plus line', 'plus crosses', 30, [line(Array.from({ length: 14 }, (_, i) => { const x = 14 + i * 28.6; return `M${f(x - 8)} 15H${f(x + 8)}M${f(x)} 7V23`; }).join(''), C.teal, 3)]);
  for (const [i, n] of [8, 14].entries()) L(`chevrons-${n}`, `Chevron line ${i + 1}`, 'chevrons arrows', 40, [line(Array.from({ length: n }, (_, k) => { const x = 10 + (k * 380) / n; return `M${f(x)} 8L${f(x + 14)} 20L${f(x)} 32`; }).join(''), C.orange, 4)]);
  L('hearts', 'Hearts line', 'hearts love', 30, [fill(Array.from({ length: 10 }, (_, k) => heartPath(6 + k * 39.5, 4, 26, 23)).join(''), C.red)]);
  L('stars', 'Stars line', 'stars', 34, [fill(Array.from({ length: 10 }, (_, k) => poly(starPts(20 + k * 40, 17, 14, 6, 5))).join(''), C.amber)]);
  L('bars', 'Fading bars', 'bars gradient steps', 30, [fill(Array.from({ length: 8 }, (_, k) => rect(k * 50, 4, 44, 22)).join(''), C.blue)].map((p, k) => ({ ...p, o: 1 - k * 0.1 })));
  L('fade-dots', 'Fading dots', 'dots gradient', 30, Array.from({ length: 12 }, (_, k) => fill(circle(14 + k * 33.8, 15, 10 - k * 0.6), C.violet, 1 - k * 0.07)));
  L('dash-arrow-line', 'Dashed arrow line', 'dashed arrow direction', 40, [line('M6 20H370', C.ink, 3, { dash: [12, 9], cap: 'butt' }), fill(head(398, 20, 0, 28, 24), C.ink)]);
  L('beaded', 'Beaded line', 'beads pearls necklace', 30, [line('M4 15H396', C.gold, 2), fill(Array.from({ length: 13 }, (_, k) => circle(16 + k * 30.6, 15, k % 2 ? 4 : 7)).join(''), C.gold)]);
  L('ekg', 'Heartbeat line', 'pulse ekg health medical', 80, [line(pline([[4, 40], [150, 40], [170, 10], [190, 70], [210, 20], [226, 40], [396, 40]]), C.red, 4)]);
  L('mountain-line', 'Peaks line', 'mountains landscape', 80, [line(pline([[4, 76], [80, 30], [130, 60], [200, 8], [270, 56], [320, 30], [396, 76]]), C.teal, 4)]);
  return out;
}

/* ------------------------------------------------------------------ badges, ribbons, seals */
function badges(): LibEl[] {
  const out: LibEl[] = [];
  const B = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `badge-${id}`, name, cat: 'badges', tags: `badge ${tags}`, w, h, parts });
  for (const [i, n] of [12, 16, 20, 24, 30, 36].entries())
    B(`seal-${n}`, `Seal ${n}`, 'seal sticker sale certificate', 200, 200, [fill(scallop(100, 100, 98, n, n > 20 ? 0.05 : 0.08), col(i * 2)), fill(circle(100, 100, 74), C.white, 0.22), fill(ring(100, 100, 70, 66), C.white)]);
  for (const [i, c] of [C.blue, C.red, C.gold, C.green].entries())
    B(`rosette-${i}`, `Rosette ${i + 1}`, 'rosette award prize ribbon winner', 200, 260, [
      fill(poly([[60, 150], [100, 160], [80, 260], [60, 236], [36, 248]]), shade(c, -0.2)), fill(poly([[140, 150], [100, 160], [120, 260], [140, 236], [164, 248]]), shade(c, -0.2)),
      fill(scallop(100, 100, 96, 18, 0.1), c), fill(circle(100, 100, 66), C.white), fill(circle(100, 100, 56), c)]);
  for (const [i, c] of [C.ink, C.navy, C.red, C.teal].entries())
    B(`circle-${i}`, `Round badge ${i + 1}`, 'circle emblem stamp logo badge', 200, 200, [fill(circle(100, 100, 98), c), fill(ring(100, 100, 86, 82), C.white), fill(ring(100, 100, 62, 60), C.white, 0.6)]);
  for (const [i, c] of [C.red, C.amber, C.pink, C.violet].entries())
    B(`burst-${i}`, `Burst badge ${i + 1}`, 'burst starburst sale price new offer', 200, 200, [fill(poly(starPts(100, 100, 98, 84, 20 + i * 4)), c), fill(circle(100, 100, 70), C.white, 0.2)]);
  for (const [i, c] of [C.red, C.blue, C.green].entries())
    B(`ribbon-flat-${i}`, `Ribbon banner ${i + 1}`, 'ribbon banner title label', 400, 100, [fill(poly([[0, 10], [400, 10], [370, 50], [400, 90], [0, 90], [30, 50]]), c)]);
  for (const [i, c] of [C.red, C.navy, C.gold].entries())
    B(`ribbon-fold-${i}`, `Folded ribbon ${i + 1}`, 'ribbon banner folded title', 440, 120, [
      fill(poly([[0, 36], [70, 36], [70, 112], [0, 112], [24, 74]]), shade(c, -0.15)), fill(poly([[440, 36], [370, 36], [370, 112], [440, 112], [416, 74]]), shade(c, -0.15)),
      fill(poly([[50, 96], [70, 112], [70, 96]]), shade(c, -0.4)), fill(poly([[390, 96], [370, 112], [370, 96]]), shade(c, -0.4)), fill(rect(50, 8, 340, 88), c)]);
  for (const [i, c] of [C.pink, C.teal].entries())
    B(`ribbon-curve-${i}`, `Curved ribbon ${i + 1}`, 'ribbon arc curved banner', 400, 140, [fill('M0 60C120 0 280 0 400 60L400 120C280 60 120 60 0 120Z', c)]);
  for (const [i, c] of [C.cream, C.mint].entries())
    B(`scroll-${i}`, `Scroll banner ${i + 1}`, 'scroll parchment banner vintage', 420, 120, [fill('M30 20H390C406 20 420 34 420 50V100C420 84 406 70 390 70H30C14 70 0 84 0 100V50C0 34 14 20 30 20Z', shade(c, -0.12)), fill(rect(30, 20, 360, 80), c)]);
  for (const [i, c] of [C.red, C.ink].entries()) B(`corner-${i}`, `Corner ribbon ${i + 1}`, 'corner ribbon new sale', 200, 200, [fill(poly([[60, 0], [120, 0], [200, 80], [200, 140]]), c)]);
  for (const [i, c] of [C.navy, C.green, C.red].entries())
    B(`shield-${i}`, `Shield badge ${i + 1}`, 'shield crest security', 180, 220, [fill('M90 0L180 30V100C180 160 140 200 90 220C40 200 0 160 0 100V30Z', c), fill('M90 18L162 42V100C162 150 130 182 90 200C50 182 18 150 18 100V42Z', C.white, 0.18)]);
  for (const [i, c] of [C.amber, C.violet, C.teal].entries())
    B(`hex-${i}`, `Hexagon badge ${i + 1}`, 'hexagon honeycomb', 200, 220, [fill(poly(radial(100, 110, 108, 6)), c), fill(poly(radial(100, 110, 88, 6)), C.white, 0.2)]);
  for (const [i, c] of [C.amber, C.sky, C.pink].entries())
    B(`tag-${i}`, `Label tag ${i + 1}`, 'tag label price gift', 260, 130, [fill('M60 0H244C253 0 260 7 260 16V114C260 123 253 130 244 130H60L0 65Z' + circle(44, 65, 12, false), c)]);
  for (const [i, c] of [C.red, C.green].entries())
    B(`price-${i}`, `Price tag ${i + 1}`, 'price tag sale shop', 160, 220, [fill('M0 60L80 0L160 60V204C160 213 153 220 144 220H16C7 220 0 213 0 204Z' + circle(80, 52, 14, false), c)]);
  for (const [i, c] of [C.red, C.blue, C.gold].entries())
    B(`bookmark-${i}`, `Bookmark ${i + 1}`, 'bookmark ribbon tab', 120, 220, [fill(poly([[0, 0], [120, 0], [120, 220], [60, 170], [0, 220]]), c)]);
  for (const [i, c] of [C.gold, '#c0c0c0', '#cd7f32'].entries())
    B(`medal-${i}`, ['Gold medal', 'Silver medal', 'Bronze medal'][i]!, 'medal award winner first prize', 180, 260, [
      fill(poly([[40, 0], [80, 0], [110, 110], [70, 110]]), C.blue), fill(poly([[140, 0], [100, 0], [70, 110], [110, 110]]), C.red),
      fill(circle(90, 180, 78), c), fill(ring(90, 180, 64, 58), C.white, 0.5), fill(poly(starPts(90, 180, 34, 15, 5)), C.white, 0.6)]);
  for (const [i, c] of [C.red, C.navy].entries()) B(`stamp-${i}`, `Rubber stamp ${i + 1}`, 'stamp approved rubber', 300, 140, [fill(rrect(0, 0, 300, 140, 18) + rrect(8, 8, 284, 124, 12, false), c), fill(rrect(16, 16, 268, 108, 8) + rrect(20, 20, 260, 100, 6, false), c)]);
  for (const [i, c] of [C.violet, C.ink, C.orange].entries())
    B(`pill-${i}`, `Pill label ${i + 1}`, 'pill label button chip', 260, 90, [fill(rrect(0, 0, 260, 90, 45), c), fill(rrect(8, 8, 244, 74, 37) + rrect(12, 12, 236, 66, 33, false), C.white, 0.7)]);
  for (const [i, c] of [C.green, C.blue].entries()) B(`check-${i}`, `Verified badge ${i + 1}`, 'verified check tick approved', 200, 200, [fill(poly(starPts(100, 100, 98, 86, 12)), c), line(pline([[60, 102], [88, 130], [142, 74]]), C.white, 16)]);
  B('award-laurel', 'Laurel wreath', 'laurel wreath award winner olive', 240, 200, laurel(C.gold));
  B('award-laurel-green', 'Green wreath', 'laurel wreath leaves', 240, 200, laurel(C.green));
  return out;
}
function laurel(c: string): Part[] {
  const leaves: string[] = [];
  for (const side of [-1, 1]) for (let k = 0; k < 8; k++) {
    const a = Math.PI * (0.55 + k * 0.1);
    const cx = 120 + side * Math.cos(a) * -90, cy = 110 + Math.sin(a) * 80;
    const pts = [[0, -9], [22, 0], [0, 9], [-22, 0]].map(([x, y]) => rot([cx + x!, cy + y!], cx, cy, side > 0 ? -a + Math.PI / 2 - 0.5 : a - Math.PI / 2 + 0.5));
    leaves.push(smoothClosed(pts as Pt[], 0.8));
  }
  return [line('M60 180C20 140 20 60 60 20M180 180C220 140 220 60 180 20', c, 4), fill(leaves.join(''), c)];
}
function shade(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => ch(v).toString(16).padStart(2, '0')).join('');
}

/* ------------------------------------------------------------------ photo frames & mockups */
function frames(): LibEl[] {
  const out: LibEl[] = [];
  const F = (id: string, name: string, tags: string, w: number, h: number, parts: Part[], slots: Slot[], over?: Part[]) =>
    out.push({ id: `frame-${id}`, name, cat: 'frames', tags: `frame photo picture ${tags}`, w, h, parts, slots, ...(over ? { over } : {}) });
  F('polaroid', 'Polaroid', 'polaroid instant snapshot retro', 220, 260, [fill(rect(0, 0, 220, 260), C.white)], [{ x: 14, y: 14, w: 192, h: 192 }]);
  F('polaroid-wide', 'Wide instant photo', 'polaroid instant wide', 300, 240, [fill(rect(0, 0, 300, 240), C.white)], [{ x: 14, y: 14, w: 272, h: 172 }]);
  F('polaroid-cream', 'Cream snapshot', 'polaroid snapshot vintage', 220, 260, [fill(rect(0, 0, 220, 260), C.cream)], [{ x: 16, y: 16, w: 188, h: 188 }]);
  F('film-strip', 'Film strip', 'film negative cinema movie', 480, 160, [fill(rect(0, 0, 480, 160) + Array.from({ length: 16 }, (_, k) => rect(10 + k * 29.4, 8, 16, 12, false) + rect(10 + k * 29.4, 140, 16, 12, false)).join(''), C.ink)],
    [0, 1, 2].map((k) => ({ x: 12 + k * 156, y: 28, w: 144, h: 104 })));
  F('film-single', 'Film frame', 'film negative cinema slide', 240, 200, [fill(rect(0, 0, 240, 200) + Array.from({ length: 8 }, (_, k) => rect(10 + k * 28.5, 8, 16, 12, false) + rect(10 + k * 28.5, 180, 16, 12, false)).join(''), C.ink)], [{ x: 14, y: 28, w: 212, h: 144 }]);
  for (const [i, c] of [C.white, C.cream].entries()) F(`stamp-${i}`, `Postage stamp ${i + 1}`, 'stamp postage mail perforated', 200, 240, [fill(perforated(200, 240, 10), c)], [{ x: 20, y: 20, w: 160, h: 200 }]);
  F('postcard', 'Postcard', 'postcard mail travel', 360, 240, [fill(rect(0, 0, 360, 240), C.white), line('M240 60V200', '#cbd5e1', 2), line('M256 120H340M256 150H340M256 180H340', '#cbd5e1', 2), fill(rect(300, 16, 44, 52), C.rose)], [{ x: 14, y: 14, w: 210, h: 212 }]);
  const borderSlot = (id: string, name: string, mask: string | undefined, c: string, tags: string) =>
    F(`bordered-${id}`, name, `border ${tags}`, 220, 220, [fill(maskAt(mask ?? UNIT.rect, 0, 0, 220, 220), c)], [{ x: 12, y: 12, w: 196, h: 196, ...(mask ? { mask } : {}) }]);
  borderSlot('square', 'Bordered square', undefined, C.ink, 'square');
  borderSlot('circle', 'Bordered circle', UNIT.circle, C.gold, 'circle round');
  borderSlot('arch', 'Bordered arch', UNIT.arch, C.rose, 'arch window');
  borderSlot('rounded', 'Bordered rounded', UNIT.rounded, C.teal, 'rounded');
  borderSlot('heart', 'Bordered heart', UNIT.heart, C.red, 'heart love');
  borderSlot('star', 'Bordered star', UNIT.star, C.amber, 'star');
  borderSlot('hexagon', 'Bordered hexagon', UNIT.hexagon, C.violet, 'hexagon');
  F('double-circle', 'Double ring circle', 'circle ring round profile', 220, 220, [fill(ring(110, 110, 110, 104), C.blue), fill(ring(110, 110, 98, 94), C.sky)], [{ x: 18, y: 18, w: 184, h: 184, mask: UNIT.circle }]);
  F('offset-square', 'Offset shadow frame', 'offset shadow modern', 230, 230, [fill(rect(20, 20, 210, 210), C.amber)], [{ x: 0, y: 0, w: 210, h: 210 }]);
  F('offset-circle', 'Offset circle frame', 'offset circle modern', 230, 230, [fill(circle(125, 125, 105), C.pink)], [{ x: 0, y: 0, w: 210, h: 210, mask: UNIT.circle }]);
  // devices (generic, no brands)
  F('phone', 'Phone mockup', 'phone mobile smartphone device mockup app screen', 200, 400, [fill(rrect(0, 0, 200, 400, 32), C.ink), fill(rrect(78, 14, 44, 10, 5), '#374151')], [{ x: 10, y: 34, w: 180, h: 340, radius: 8 }]);
  F('phone-notch', 'Phone mockup (full screen)', 'phone mobile smartphone device mockup', 200, 400, [fill(rrect(0, 0, 200, 400, 34), C.ink)], [{ x: 9, y: 9, w: 182, h: 382, radius: 26 }], [fill(rrect(70, 16, 60, 16, 8), C.ink)]);
  F('phone-land', 'Phone landscape', 'phone landscape device mockup video', 400, 200, [fill(rrect(0, 0, 400, 200, 32), C.ink)], [{ x: 34, y: 10, w: 332, h: 180, radius: 8 }]);
  F('tablet', 'Tablet mockup', 'tablet ipad device mockup', 320, 420, [fill(rrect(0, 0, 320, 420, 26), C.ink)], [{ x: 16, y: 20, w: 288, h: 380, radius: 6 }]);
  F('tablet-land', 'Tablet landscape', 'tablet device mockup landscape', 420, 320, [fill(rrect(0, 0, 420, 320, 26), '#d1d5db')], [{ x: 20, y: 16, w: 380, h: 288, radius: 6 }]);
  F('laptop', 'Laptop mockup', 'laptop computer notebook device mockup website', 480, 300, [fill(rrect(50, 0, 380, 260, 14), C.ink), fill('M0 266H480L468 290C466 296 460 300 454 300H26C20 300 14 296 12 290Z', '#9ca3af'), fill(rrect(200, 266, 80, 8, 4), '#6b7280')], [{ x: 62, y: 12, w: 356, h: 236 }]);
  F('monitor', 'Desktop monitor', 'monitor desktop computer screen device mockup website', 440, 380, [fill(rrect(0, 0, 440, 280, 12), C.ink), fill(poly([[190, 280], [250, 280], [262, 350], [178, 350]]), '#9ca3af'), fill(rrect(130, 350, 180, 14, 7), '#6b7280')], [{ x: 12, y: 12, w: 416, h: 256 }]);
  F('watch', 'Smartwatch', 'watch smartwatch wearable device mockup', 180, 280, [fill(rrect(40, 0, 100, 280, 20), C.slate), fill(rrect(0, 50, 180, 180, 40), C.ink)], [{ x: 14, y: 64, w: 152, h: 152, radius: 30 }]);
  F('browser', 'Browser window', 'browser window website web mockup', 480, 320, [fill(rrect(0, 0, 480, 320, 12), '#e5e7eb'), fill(circle(22, 18, 6), C.red), fill(circle(42, 18, 6), C.amber), fill(circle(62, 18, 6), C.green), fill(rrect(90, 9, 300, 18, 9), C.white)], [{ x: 8, y: 36, w: 464, h: 276 }]);
  F('browser-dark', 'Dark browser window', 'browser window dark website mockup', 480, 320, [fill(rrect(0, 0, 480, 320, 12), '#1f2937'), fill(circle(22, 18, 6), C.red), fill(circle(42, 18, 6), C.amber), fill(circle(62, 18, 6), C.green)], [{ x: 8, y: 36, w: 464, h: 276 }]);
  F('tv', 'TV screen', 'tv television screen video mockup', 480, 320, [fill(rrect(0, 0, 480, 290, 10), C.ink), fill(poly([[120, 290], [140, 290], [110, 320], [90, 320]]) + poly([[360, 290], [340, 290], [370, 320], [390, 320]]), '#374151')], [{ x: 10, y: 10, w: 460, h: 270 }]);
  F('stack', 'Photo stack', 'stack pile collage memories', 280, 280, [{ ...fill(rotRect(140, 140, 220, 220, -0.14), C.white) }, { ...fill(rotRect(140, 140, 220, 220, 0.1), '#f1f5f9') }, fill(rect(30, 30, 220, 220), C.white)], [{ x: 42, y: 42, w: 196, h: 196 }]);
  F('stack-2', 'Photo stack (warm)', 'stack pile collage', 280, 280, [{ ...fill(rotRect(140, 140, 220, 220, 0.16), C.cream) }, fill(rect(30, 30, 220, 220), C.white)], [{ x: 42, y: 42, w: 196, h: 196 }]);
  F('taped', 'Taped photo', 'tape scrapbook washi', 260, 270, [fill(rect(10, 20, 240, 240), C.white)], [{ x: 22, y: 32, w: 216, h: 216 }], [fill(rotRect(46, 34, 80, 26, -0.6), '#fde68a', 0.85), fill(rotRect(214, 34, 80, 26, 0.6), '#fde68a', 0.85)]);
  F('taped-top', 'Taped at the top', 'tape scrapbook note', 240, 260, [fill(rect(0, 20, 240, 240), C.white)], [{ x: 12, y: 32, w: 216, h: 216 }], [fill(rotRect(120, 22, 100, 30, 0.05), '#a7f3d0', 0.85)]);
  F('booth-3', 'Photo booth strip', 'photo booth strip vertical', 140, 420, [fill(rect(0, 0, 140, 420), C.white)], [0, 1, 2].map((k) => ({ x: 10, y: 10 + k * 134, w: 120, h: 126 })));
  F('booth-4', 'Photo booth (4)', 'photo booth strip vertical', 140, 540, [fill(rect(0, 0, 140, 540), C.ink)], [0, 1, 2, 3].map((k) => ({ x: 10, y: 10 + k * 130, w: 120, h: 122 })));
  F('duo', 'Two photos', 'collage two side by side', 420, 220, [fill(rect(0, 0, 420, 220), C.white)], [{ x: 10, y: 10, w: 195, h: 200 }, { x: 215, y: 10, w: 195, h: 200 }]);
  F('trio-arches', 'Three arches', 'arches collage trio', 420, 220, [], [0, 1, 2].map((k) => ({ x: k * 145, y: 0, w: 130, h: 220, mask: UNIT.arch })));
  F('circle-trio', 'Three circles', 'circles collage trio', 420, 150, [], [0, 1, 2].map((k) => ({ x: k * 140, y: 5, w: 140, h: 140, mask: UNIT.circle })));
  F('blob-frame', 'Blob frame', 'blob organic', 240, 240, [fill(blob(240, 240, 41, 7, 0.22), C.mint)], [{ x: 20, y: 20, w: 200, h: 200, mask: unitBlob(42) }]);
  return out;
}
const rotRect = (cx: number, cy: number, w: number, h: number, a: number) => poly([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]].map((q) => rot(q as Pt, cx, cy, a)));
function perforated(w: number, h: number, r: number): string {
  // rectangle with semicircle bites along the edges (stamp)
  let d = rect(0, 0, w, h);
  const nx = Math.floor(w / (r * 2.6)), ny = Math.floor(h / (r * 2.6));
  for (let i = 0; i < nx; i++) { const x = (w / nx) * (i + 0.5); d += circle(x, 0, r * 0.6, false) + circle(x, h, r * 0.6, false); }
  for (let i = 0; i < ny; i++) { const y = (h / ny) * (i + 0.5); d += circle(0, y, r * 0.6, false) + circle(w, y, r * 0.6, false); }
  return d;
}

/* ------------------------------------------------------------------ arrows */
function arrows(): LibEl[] {
  const out: LibEl[] = [];
  const A = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `arrow-${id}`, name, cat: 'arrows', tags: `arrow direction pointer ${tags}`, w, h, parts });
  const RIGHT: Pt[] = [[0, 70], [140, 70], [140, 20], [240, 100], [140, 180], [140, 130], [0, 130]];
  const dirs: [string, (q: Pt) => Pt, number, number][] = [['right', (q) => q, 240, 200], ['down', ([x, y]) => [y, x], 200, 240], ['left', ([x, y]) => [240 - x, y], 240, 200], ['up', ([x, y]) => [y, 240 - x], 200, 240]];
  for (const [i, [n, m, w, h]] of dirs.entries()) A(`block-${n}`, `Block arrow ${n}`, `block ${n}`, w, h, [fill(poly(RIGHT.map(m), n === 'right' || n === 'up'), col(i))]);
  A('block-double', 'Double block arrow', 'double both ways', 300, 160, [fill(poly([[0, 80], [80, 0], [80, 50], [220, 50], [220, 0], [300, 80], [220, 160], [220, 110], [80, 110], [80, 160]]), C.violet)]);
  A('block-vdouble', 'Up and down arrow', 'double vertical', 160, 300, [fill(poly([[80, 0], [160, 80], [110, 80], [110, 220], [160, 220], [80, 300], [0, 220], [50, 220], [50, 80], [0, 80]]), C.teal)]);
  A('notched', 'Notched arrow', 'notched chunky', 260, 160, [fill(poly([[0, 30], [160, 30], [160, 0], [260, 80], [160, 160], [160, 130], [0, 130], [40, 80]]), C.orange)]);
  A('notched-2', 'Slim notched arrow', 'notched slim', 300, 100, [fill(poly([[0, 30], [220, 30], [220, 0], [300, 50], [220, 100], [220, 70], [0, 70], [24, 50]]), C.pink)]);
  A('chevron-2', 'Double chevron', 'chevron fast forward', 220, 160, [fill(poly([[0, 0], [60, 0], [120, 80], [60, 160], [0, 160], [60, 80]]) + poly([[100, 0], [160, 0], [220, 80], [160, 160], [100, 160], [160, 80]]), C.blue)]);
  A('chevron-3', 'Triple chevron', 'chevron progress', 300, 160, [fill([0, 1, 2].map((k) => poly([[k * 100, 0], [k * 100 + 50, 0], [k * 100 + 110, 80], [k * 100 + 50, 160], [k * 100, 160], [k * 100 + 60, 80]])).join(''), C.green)]);
  // stroke arrows: path + head
  // the head sits on the path's own end, pointing along its last tangent (the `_tip` argument is ignored)
  const S = (id: string, name: string, tags: string, w: number, h: number, d: string, _tip: readonly number[], c: string, sw = 8) => {
    const t = tailOf(d), L = Math.max(24, sw * 3.4);
    A(id, name, tags, w, h, [line(d, c, sw), fill(head(t.x + Math.cos(t.a) * L * 0.55, t.y + Math.sin(t.a) * L * 0.55, t.a, L, L), c)]);
  };
  for (const [i, sw] of [5, 10].entries()) {
    const k = i ? ' (bold)' : '';
    S(`turn-cw${i}`, `Turn right${k}`, 'turn curve clockwise', 220, 200, 'M20 190V100C20 50 60 30 110 30H170', [210, 30, 0], col(i), sw);
    S(`turn-ccw${i}`, `Turn left${k}`, 'turn curve', 220, 200, 'M200 190V100C200 50 160 30 110 30H50', [10, 30, Math.PI], col(i + 2), sw);
    S(`uturn${i}`, `U-turn${k}`, 'u turn back return', 200, 220, 'M40 210V90C40 46 70 20 100 20C130 20 160 46 160 90V160', [160, 205, Math.PI / 2], col(i + 4), sw);
    S(`circle${i}`, `Circular arrow${k}`, 'circle refresh repeat cycle loop', 220, 220, smoothOpen(Array.from({ length: 19 }, (_, j) => { const a = -Math.PI / 2 + (j / 18) * Math.PI * 1.6; return [110 + 85 * Math.cos(a), 110 + 85 * Math.sin(a)] as Pt; })), [110 + 85 * Math.cos(-Math.PI / 2 + Math.PI * 1.6) + 6, 110 + 85 * Math.sin(-Math.PI / 2 + Math.PI * 1.6) - 18, -Math.PI / 2 + Math.PI * 1.6 + Math.PI / 2 - 0.15], col(i + 6), sw);
    S(`loop${i}`, `Loop arrow${k}`, 'loop curly swirl', 300, 200, 'M10 160C80 160 120 140 150 100C180 60 160 20 130 30C100 40 110 90 160 120C200 144 240 120 260 90', [290, 50, -0.9], col(i + 8), sw);
    S(`s-curve${i}`, `S-curve arrow${k}`, 's curve flow', 300, 180, 'M10 150C100 150 100 30 190 30C230 30 250 40 260 50', [292, 76, 0.7], col(i + 10), sw);
    S(`swoosh${i}`, `Swoosh arrow${k}`, 'swoosh curve throw', 300, 160, 'M10 140C80 40 180 20 260 50', [296, 70, 0.45], col(i + 1), sw);
  }
  S('zigzag', 'Zigzag arrow', 'zigzag lightning path', 300, 160, pline([[10, 140], [90, 40], [150, 120], [230, 30], [262, 52]]), [292, 72, 0.6], C.amber);
  S('zigzag-2', 'Step arrow', 'steps growth stairs', 300, 220, pline([[10, 210], [80, 210], [80, 150], [150, 150], [150, 90], [220, 90], [220, 40], [262, 40]]), [296, 40, 0], C.green);
  S('wavy', 'Wavy arrow', 'wave wavy', 320, 120, wave(10, 280, 60, 26, 2.25), [314, 60 + Math.sin(2.25 * 2 * Math.PI) * 26, 0.2], C.sky);
  S('wavy-2', 'Gentle wave arrow', 'wave', 320, 100, wave(10, 280, 50, 14, 1.5), [314, 50, 0], C.violet);
  A('dashed', 'Dashed arrow', 'dashed path route', 320, 80, [line('M10 40H270', C.ink, 6, { dash: [16, 12], cap: 'butt' }), fill(head(312, 40, 0, 34, 34), C.ink)]);
  A('dashed-curve', 'Dashed curved arrow', 'dashed curve route path', 300, 200, [line('M10 180C60 60 180 20 250 40', C.ink, 6, { dash: [14, 10], cap: 'butt' }), fill(head(292, 54, 0.32, 34, 34), C.ink)]);
  for (let s = 0; s < 6; s++) {
    const r = rng(100 + s);
    const pts: Pt[] = Array.from({ length: 7 }, (_, k) => [10 + k * 42, 120 - k * (s % 2 ? 12 : 4) + (r() - 0.5) * 24]);
    const [a1, b1] = pts[pts.length - 1]!, [a0, b0] = pts[pts.length - 2]!;
    const ang = Math.atan2(b1 - b0, a1 - a0);
    A(`hand-${s}`, `Hand-drawn arrow ${s + 1}`, 'hand drawn sketch doodle marker', 300, 200, [
      line(smoothOpen(pts), [C.ink, C.red, C.blue, C.ink, C.green, C.violet][s]!, 6),
      line(pline([[a1 - Math.cos(ang - 0.5) * 34, b1 - Math.sin(ang - 0.5) * 34], [a1, b1], [a1 - Math.cos(ang + 0.5) * 34, b1 - Math.sin(ang + 0.5) * 34]]), [C.ink, C.red, C.blue, C.ink, C.green, C.violet][s]!, 6)]);
  }
  A('head-open', 'Open arrow', 'thin open head', 320, 80, [line('M10 40H306M276 12L308 40L276 68', C.ink, 6)]);
  A('head-circle', 'Arrow with dot tail', 'dot tail pointer', 320, 80, [fill(circle(18, 40, 14), C.blue), line('M30 40H280', C.blue, 6), fill(head(314, 40, 0, 34, 34), C.blue)]);
  A('head-diamond', 'Arrow with diamond tail', 'diamond tail', 320, 80, [fill(poly([[4, 40], [22, 22], [40, 40], [22, 58]]), C.red), line('M40 40H280', C.red, 6), fill(head(314, 40, 0, 34, 34), C.red)]);
  A('head-bar', 'Arrow to a bar', 'bar stop end', 320, 80, [line('M10 40H290M308 10V70', C.ink, 6), fill(head(296, 40, 0, 30, 30), C.ink)]);
  A('feather', 'Feathered arrow', 'archery feather bow arrow', 340, 80, [line('M40 40H300', C.brown, 5), fill(head(336, 40, 0, 36, 28), C.slate), fill(poly([[10, 24], [50, 24], [64, 40], [24, 40]]) + poly([[10, 56], [50, 56], [64, 40], [24, 40]]), C.red)]);
  for (const [i, [n, d, tip]] of ([['right-down', 'M20 20H170V170', [170, 210, Math.PI / 2]], ['down-right', 'M20 20V170H170', [210, 170, 0]], ['up-right', 'M20 200V50H170', [210, 50, 0]], ['left-down', 'M200 20H50V170', [50, 210, Math.PI / 2]]] as const).entries())
    S(`corner-${n}`, `Corner arrow ${i + 1}`, 'corner elbow bend', 220, 220, d, tip as [number, number, number], col(i + 3));
  A('split', 'Split arrow', 'fork split branch options', 300, 220, [line('M10 110H120C160 110 170 40 220 40H250M120 110C160 110 170 180 220 180H250', C.blue, 8), fill(head(292, 40, 0, 30, 30) + head(292, 180, 0, 30, 30), C.blue)]);
  A('split-3', 'Three-way arrow', 'fork options three', 300, 240, [line('M10 120H110M110 120C150 120 170 30 220 30H250M110 120H250M110 120C150 120 170 210 220 210H250', C.teal, 8), fill(head(292, 30, 0, 30, 30) + head(292, 120, 0, 30, 30) + head(292, 210, 0, 30, 30), C.teal)]);
  A('merge', 'Merge arrow', 'merge converge join', 300, 220, [line('M10 40H60C110 40 120 110 160 110H250M10 180H60C110 180 120 110 160 110', C.orange, 8), fill(head(292, 110, 0, 30, 30), C.orange)]);
  A('cycle-2', 'Two-arrow cycle', 'cycle sync exchange swap', 220, 220, [
    line('M40 110C40 70 72 40 112 40H150', C.green, 10), fill(head(184, 40, 0, 32, 34), C.green),
    line('M180 110C180 150 148 180 108 180H70', C.green, 10), fill(head(36, 180, Math.PI, 32, 34), C.green)]);
  A('swap', 'Swap arrows', 'swap exchange trade', 260, 180, [line('M20 60H200', C.ink, 8), fill(head(240, 60, 0, 32, 34), C.ink), line('M240 130H60', C.ink, 8), fill(head(20, 130, Math.PI, 32, 34), C.ink)]);
  A('expand', 'Expand arrows', 'expand fullscreen grow', 220, 220, [line('M30 30L90 90M190 30L130 90M30 190L90 130M190 190L130 130', C.violet, 10), fill(head(14, 14, -Math.PI * 0.75, 40, 40) + head(206, 14, -Math.PI * 0.25, 40, 40) + head(14, 206, Math.PI * 0.75, 40, 40) + head(206, 206, Math.PI * 0.25, 40, 40), C.violet)]);
  return out;
}

/** End point and end direction (radians) of a path. */
function tailOf(d: string): { x: number; y: number; a: number } {
  let prev: Pt = [0, 0], cur: Pt = [0, 0], ctrl: Pt | null = null;
  for (const g of parsePath(d)) {
    if (g.c === 'Z') continue;
    const p = g.p as number[];
    prev = cur;
    cur = [p[p.length - 2]!, p[p.length - 1]!];
    ctrl = g.c === 'C' ? [p[2]!, p[3]!] : g.c === 'Q' ? [p[0]!, p[1]!] : null;
  }
  const from = ctrl && (ctrl[0] !== cur[0] || ctrl[1] !== cur[1]) ? ctrl : prev;
  return { x: cur[0], y: cur[1], a: Math.atan2(cur[1] - from[1], cur[0] - from[0]) };
}

/**
 * One-contour speech bubble: rounded box (x, y, w, h, r) with a tail on side `side` whose base runs from
 * `a` to `b` along that side (side coordinates) and whose tip is `tip`.
 */
function bubblePath(x: number, y: number, w: number, h: number, r: number, side: 't' | 'r' | 'b' | 'l', a: number, b: number, tip: Pt): string {
  const P = (q: Pt) => `${f(q[0])} ${f(q[1])}`;
  const x1 = x + w, y1 = y + h;
  let d = `M${P([x + r, y])}`;
  if (side === 't') d += `L${P([a, y])}L${P(tip)}L${P([b, y])}`;
  d += `L${P([x1 - r, y])}Q${P([x1, y])} ${P([x1, y + r])}`;
  if (side === 'r') d += `L${P([x1, a])}L${P(tip)}L${P([x1, b])}`;
  d += `L${P([x1, y1 - r])}Q${P([x1, y1])} ${P([x1 - r, y1])}`;
  if (side === 'b') d += `L${P([b, y1])}L${P(tip)}L${P([a, y1])}`;
  d += `L${P([x + r, y1])}Q${P([x, y1])} ${P([x, y1 - r])}`;
  if (side === 'l') d += `L${P([x, b])}L${P(tip)}L${P([x, a])}`;
  d += `L${P([x, y + r])}Q${P([x, y])} ${P([x + r, y])}Z`;
  return d;
}

/* ------------------------------------------------------------------ speech bubbles */
function speech(): LibEl[] {
  const out: LibEl[] = [];
  const S = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `speech-${id}`, name, cat: 'speech', tags: `speech bubble chat talk quote callout comment ${tags}`, w, h, parts });
  const B: [string, number, number, string][] = [
    ['bl', 300, 240, bubblePath(0, 0, 300, 180, 28, 'b', 40, 100, [24, 238])],
    ['br', 300, 240, bubblePath(0, 0, 300, 180, 28, 'b', 200, 260, [276, 238])],
    ['bc', 300, 240, bubblePath(0, 0, 300, 180, 28, 'b', 120, 180, [150, 238])],
    ['l', 350, 180, bubblePath(50, 0, 300, 180, 28, 'l', 60, 120, [2, 110])],
    ['r', 350, 180, bubblePath(0, 0, 300, 180, 28, 'r', 60, 120, [348, 110])],
    ['t', 300, 240, bubblePath(0, 60, 300, 180, 28, 't', 120, 180, [150, 2])],
  ];
  const FILLS = [C.blue, C.white, C.amber, C.teal, C.pink, C.violet];
  for (const [i, [t, w, h, d]] of B.entries()) {
    S(`round-${t}`, `Speech bubble ${i + 1}`, 'rounded', w, h, [FILLS[i] === C.white ? { d, c: C.white, s: '#cbd5e1', sw: 4 } : fill(d, FILLS[i]!)]);
    if (i < 4) S(`outline-${t}`, `Outline bubble ${i + 1}`, 'outline line', w, h, [{ d, c: C.white, s: C.ink, sw: 6 }]);
  }
  for (const [i, side] of (['l', 'r', 'b'] as const).entries()) {
    const tail: Pt[] = side === 'l' ? [[70, 140], [10, 200], [110, 160]] : side === 'r' ? [[230, 140], [290, 200], [190, 160]] : [[130, 170], [150, 210], [170, 170]];
    S(`oval-${side}`, `Oval bubble ${i + 1}`, 'oval ellipse', 300, 210, [fill(ellipse(150, 90, 150, 90) + poly(tail), [C.sky, C.green, C.orange][i]!)]);
  }
  for (const [i, side] of (['l', 'r'] as const).entries()) {
    const dx = side === 'l' ? 0 : 1;
    S(`thought-${side}`, `Thought bubble ${i + 1}`, 'thought think cloud idea dream', 300, 240, [{ d: cloudPath(20, 0, 260, 170) + circle(dx ? 240 : 60, 196, 16) + circle(dx ? 268 : 32, 226, 9), c: [C.white, C.lilac][i]!, ...(i ? {} : { s: '#94a3b8', sw: 4 }) }]);
  }
  for (const [i, n] of [12, 18].entries()) S(`shout-${n}`, `Shout bubble ${i + 1}`, 'shout yell exclaim comic burst', 300, 240, [fill(poly(starPts(150, 110, 150, 105, n, 0, 115, 80).map((q, k) => (k === n + 1 ? [200, 236] as Pt : q))), [C.yellow, C.red][i]!)]);
  S('rect-l', 'Square callout left', 'rectangle callout box', 320, 200, [fill(rect(20, 0, 300, 160) + poly([[40, 160], [20, 200], [90, 160]]), C.ink)]);
  S('rect-r', 'Square callout right', 'rectangle callout box', 320, 200, [fill(rect(0, 0, 300, 160) + poly([[230, 160], [300, 200], [280, 160]]), C.red)]);
  S('chat-pair', 'Chat pair', 'conversation dialogue messages', 320, 240, [fill(rrect(0, 0, 220, 110, 24) + poly([[30, 100], [10, 140], [80, 100]]), C.blue), fill(rrect(100, 120, 220, 100, 24) + poly([[290, 210], [312, 240], [240, 210]]), C.teal)]);
  S('chat-pair-2', 'Message thread', 'conversation messages app', 320, 260, [fill(rrect(0, 0, 200, 70, 22), '#e5e7eb'), fill(rrect(120, 90, 200, 70, 22), C.blue), fill(rrect(0, 180, 160, 70, 22), '#e5e7eb')]);
  S('typing', 'Typing bubble', 'typing dots message', 200, 130, [fill(rrect(0, 0, 200, 100, 50) + poly([[30, 90], [10, 130], [70, 96]]), '#e5e7eb'), fill(circle(60, 50, 12) + circle(100, 50, 12) + circle(140, 50, 12), C.slate)]);
  S('heart', 'Heart bubble', 'heart love message', 240, 240, [fill(heartPath(10, 0, 220, 200) + poly([[60, 150], [30, 236], [110, 180]]), C.red)]);
  S('pointer-l', 'Pointer box left', 'pointer label tooltip', 320, 140, [fill(rrect(30, 0, 290, 140, 18) + poly([[30, 50], [0, 70], [30, 90]]), C.violet)]);
  S('pointer-t', 'Tooltip', 'tooltip pointer label', 300, 160, [fill(rrect(0, 24, 300, 136, 18) + poly([[130, 24], [150, 0], [170, 24]]), C.ink)]);
  S('banner', 'Banner callout', 'banner callout sign', 360, 170, [fill(poly([[0, 0], [360, 0], [340, 65], [360, 130], [80, 130], [50, 170], [50, 130], [0, 130], [20, 65]]), C.orange)]);
  S('long-tail-l', 'Long-tail bubble', 'long tail quote', 320, 260, [fill(rrect(40, 0, 280, 160, 30) + `M90 150Q60 220 0 250Q110 230 150 155Z`, C.pink)]);
  S('long-tail-r', 'Long-tail bubble right', 'long tail quote', 320, 260, [fill(rrect(0, 0, 280, 160, 30) + `M230 150Q260 220 320 250Q210 230 170 155Z`, C.teal)]);
  S('comic', 'Comic boom', 'comic boom pow explosion', 300, 260, [fill(poly(starPts(150, 130, 150, 100, 14, 0.1, 130, 80)), C.red), fill(poly(starPts(150, 130, 120, 82, 14, 0.1, 104, 64)), C.yellow)]);
  S('quote', 'Quote card bubble', 'quote testimonial', 300, 220, [{ d: bubblePath(0, 0, 300, 180, 20, 'b', 210, 250, [262, 218]), c: C.white, s: '#cbd5e1', sw: 4 }, fill('M40 40H90V90L70 130H50L64 90H40ZM110 40H160V90L140 130H120L134 90H110Z', C.amber)]);
  return out;
}
const shift = (d: string, dx: number, dy: number) => (dx || dy ? d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, a: string, b: string) => `${f(+a + dx)} ${f(+b + dy)}`) : d);

/* ------------------------------------------------------------------ blobs */
function blobs(): LibEl[] {
  const out: LibEl[] = [];
  const soft = ['#99f6e4', '#bfdbfe', '#fde68a', '#fecaca', '#ddd6fe', '#fbcfe8', '#bbf7d0', '#fed7aa', '#e9d5ff', '#a5f3fc'];
  for (let i = 0; i < 30; i++) {
    const n = 5 + (i % 5), irr = 0.18 + (i % 4) * 0.08;
    const c = i < 10 ? soft[i]! : i < 20 ? col(i) : shade(col(i), 0.5);
    out.push({ id: `blob-${i + 1}`, name: `Blob ${i + 1}`, cat: 'blobs', tags: 'blob organic shape fluid abstract background', w: 240, h: 240 - (i % 3) * 30, parts: [fill(blob(240, 240 - (i % 3) * 30, 500 + i, n, irr), c)] });
  }
  for (let i = 0; i < 10; i++) {
    const a = soft[i]!, b = col(i + 1);
    out.push({ id: `blob-duo-${i + 1}`, name: `Layered blob ${i + 1}`, cat: 'blobs', tags: 'blob layered organic abstract duo', w: 260, h: 240,
      parts: [fill(blob(250, 230, 700 + i, 7, 0.3), a), { ...fill(shift(blob(200, 190, 800 + i, 6, 0.3), 50, 40), b), o: 0.75 }] });
  }
  return out;
}

/* ------------------------------------------------------------------ abstract decorations */
function abstract(): LibEl[] {
  const out: LibEl[] = [];
  const A = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `abs-${id}`, name, cat: 'abstract', tags: `abstract decoration ${tags}`, w, h, parts });
  for (const [i, n] of [3, 5, 8].entries()) A(`concentric-${n}`, `Concentric circles ${i + 1}`, 'circles rings ripple', 220, 220, [line(Array.from({ length: n }, (_, k) => circle(110, 110, 104 - (k * 100) / n)).join(''), col(i), 4)]);
  for (const [i, n] of [4, 7].entries()) A(`concentric-sq-${n}`, `Nested squares ${i + 1}`, 'squares nested', 220, 220, [line(Array.from({ length: n }, (_, k) => { const m = 4 + (k * 100) / n; return rect(m, m, 220 - 2 * m, 220 - 2 * m); }).join(''), col(i + 4), 4)]);
  for (let s = 0; s < 4; s++) { const r = rng(900 + s); A(`dots-${s}`, `Dot cluster ${s + 1}`, 'dots scatter spots', 240, 200, [fill(Array.from({ length: 40 }, () => circle(10 + r() * 220, 10 + r() * 180, 2 + r() * 7)).join(''), col(s + 2))]); }
  for (const [i, g] of [10, 14].entries()) A(`halftone-${i}`, `Halftone circle ${i + 1}`, 'halftone dots gradient pop art', 220, 220, [fill(halftone(220, 220, g, (x, y) => 1 - Math.hypot(x - 0.5, y - 0.5) * 2), col(i + 7))]);
  for (const [i, g] of [12, 16].entries()) A(`halftone-corner-${i}`, `Halftone corner ${i + 1}`, 'halftone dots corner fade', 240, 240, [fill(halftone(240, 240, g, (x, y) => 1 - (x + y) / 1.4), col(i + 9))]);
  for (let s = 0; s < 3; s++) { const r = rng(950 + s); A(`squiggle-${s}`, `Squiggle ${s + 1}`, 'squiggle memphis doodle', 260, 120, [line(smoothOpen(Array.from({ length: 9 }, (_, k) => [10 + k * 30, 60 + (k % 2 ? -1 : 1) * (24 + r() * 20)] as Pt)), col(s + 3), 10)]); }
  for (let s = 0; s < 3; s++) {
    const r = rng(970 + s);
    A(`confetti-${s}`, `Confetti ${s + 1}`, 'confetti memphis party celebration', 280, 220, Array.from({ length: 22 }, (_, k) => {
      const x = 10 + r() * 260, y = 10 + r() * 200, a = r() * Math.PI;
      const shp = k % 3 === 0 ? poly(radial(x, y, 9, 3, a)) : k % 3 === 1 ? rotRect(x, y, 20, 6, a) : circle(x, y, 5);
      return fill(shp, col(k + s));
    }));
  }
  for (let s = 0; s < 4; s++) {
    const r = rng(990 + s);
    A(`memphis-${s}`, `Memphis set ${s + 1}`, 'memphis 80s geometric retro shapes', 300, 240, [
      fill(circle(60 + r() * 40, 70, 40), col(s)), fill(poly(radial(200, 80, 50, 3, r())), col(s + 3)), line(zigzag(30, 170, 190, 12, 5), col(s + 6), 6),
      fill(rotRect(240, 180, 70, 22, r()), col(s + 9)), line(circle(150, 150, 22), col(s + 1), 5)]);
  }
  for (const [i, set] of [[C.red, C.orange, C.yellow, C.green, C.blue], [C.pink, C.lilac, C.sky], ['#f59e0b', '#fbbf24', '#fde68a']].entries())
    A(`rainbow-${i}`, `Rainbow arcs ${i + 1}`, 'rainbow arcs retro', 260, 140, set.map((c, k) => line(`M${10 + k * 18} 140C${10 + k * 18} ${f(70 - k * 0)} ${f(60 + k * 6)} ${10 + k * 18} 130 ${10 + k * 18}C${f(200 - k * 6)} ${10 + k * 18} ${250 - k * 18} ${f(70)} ${250 - k * 18} 140`, c, 14, { cap: 'butt' })));
  for (const [i, n] of [16, 28].entries()) A(`rays-${n}`, `Sun rays ${i + 1}`, 'rays sunburst radial lines', 240, 240, [line(Array.from({ length: n }, (_, k) => { const a = (k * 2 * Math.PI) / n; return `M${f(120 + 40 * Math.cos(a))} ${f(120 + 40 * Math.sin(a))}L${f(120 + 115 * Math.cos(a))} ${f(120 + 115 * Math.sin(a))}`; }).join(''), col(i + 2), 4)]);
  for (const [i, n] of [5, 8].entries()) A(`plus-grid-${n}`, `Plus grid ${i + 1}`, 'plus grid pattern swiss', 220, 220, [line(Array.from({ length: n * n }, (_, k) => { const x = 20 + (k % n) * (180 / (n - 1)), y = 20 + Math.floor(k / n) * (180 / (n - 1)); return `M${f(x - 6)} ${f(y)}H${f(x + 6)}M${f(x)} ${f(y - 6)}V${f(y + 6)}`; }).join(''), col(i + 5), 3)]);
  for (const [i, n] of [4, 6].entries()) A(`circle-grid-${n}`, `Circle grid ${i + 1}`, 'circles grid outline', 220, 220, [line(Array.from({ length: n * n }, (_, k) => circle(20 + (k % n) * (180 / (n - 1)), 20 + Math.floor(k / n) * (180 / (n - 1)), 60 / n)).join(''), col(i + 8), 3)]);
  for (let s = 0; s < 3; s++) { const r = rng(1100 + s); A(`flow-${s}`, `Flowing lines ${s + 1}`, 'flowing lines organic waves', 300, 200, Array.from({ length: 5 }, (_, k) => line(smoothOpen(Array.from({ length: 6 }, (_, j) => [j * 60, 40 + k * 30 + Math.sin(j + s + r()) * 20] as Pt)), col(s * 2 + k), 3))); }
  for (const [i, c] of [C.amber, C.teal, C.pink, C.blue].entries()) A(`corner-q-${i}`, `Corner arcs ${i + 1}`, 'corner quarter circles', 220, 220, [0, 1, 2].map((k) => fill(`M0 0H${180 - k * 50}C${180 - k * 50} ${f((180 - k * 50) * 0.55)} ${f((180 - k * 50) * 0.55)} ${180 - k * 50} 0 ${180 - k * 50}Z`, k ? shade(c, k * 0.3) : c)));
  for (const [i, n] of [7, 11].entries()) A(`striped-circle-${n}`, `Striped circle ${i + 1}`, 'stripes circle retro sunset', 220, 220, [fill(Array.from({ length: n }, (_, k) => { const y = 10 + (k * 200) / n, hh = (200 / n) * 0.6, cy = y + hh / 2, half = Math.sqrt(Math.max(0, 100 * 100 - (cy - 110) ** 2)); return rect(110 - half, y, 2 * half, hh); }).join(''), col(i + 2))]);
  for (const [i, n] of [3, 5].entries()) A(`wave-bands-${n}`, `Wave bands ${i + 1}`, 'waves sea water bands', 300, 200, Array.from({ length: n }, (_, k) => fill(`${wave(0, 300, 40 + k * (160 / n), 14, 2).replace(/^M/, 'M')}L300 200L0 200Z`, shade(C.blue, k * 0.18))));
  A('mountains', 'Mountain layers', 'mountains landscape layers', 300, 160, [fill(poly([[0, 160], [80, 50], [150, 120], [220, 30], [300, 110], [300, 160]]), '#94a3b8'), fill(poly([[0, 160], [60, 100], [130, 150], [210, 80], [300, 150], [300, 160]]), '#475569')]);
  for (const [i, turns] of [3, 5].entries()) A(`spiral-${turns}`, `Spiral ${i + 1}`, 'spiral swirl hypnotic', 220, 220, [line(smoothOpen(Array.from({ length: turns * 20 + 1 }, (_, k) => { const a = (k / 20) * 2 * Math.PI, r = 4 + (k / (turns * 20)) * 100; return [110 + r * Math.cos(a), 110 + r * Math.sin(a)] as Pt; })), col(i + 4), 4)]);
  for (let s = 0; s < 2; s++) { const r = rng(1200 + s); A(`sparkles-${s}`, `Sparkle cluster ${s + 1}`, 'sparkle stars shine magic glitter', 220, 220, Array.from({ length: 7 }, (_, k) => fill(poly(starPts(20 + r() * 180, 20 + r() * 180, 8 + r() * 22, 3 + r() * 4, 4)), k % 2 ? C.amber : C.yellow))); }
  for (let s = 0; s < 3; s++) {
    const r = rng(1300 + s);
    const pts: Pt[] = Array.from({ length: 22 }, (_, k) => { const a = (k / 22) * 2 * Math.PI, rr = k % 2 ? 50 + r() * 30 : 85 + r() * 25; return [120 + rr * Math.cos(a), 110 + rr * Math.sin(a)]; });
    A(`splash-${s}`, `Paint splash ${s + 1}`, 'splash splatter paint ink', 240, 220, [fill(smoothClosed(pts, 0.7) + Array.from({ length: 5 }, () => circle(10 + r() * 220, 10 + r() * 200, 3 + r() * 6)).join(''), col(s * 3 + 1))]);
  }
  for (const [i, c] of [C.pink, C.sky, C.amber].entries()) A(`offset-${i}`, `Offset circle ${i + 1}`, 'offset outline circle duo', 220, 220, [fill(circle(96, 96, 90), c), line(circle(124, 124, 90), C.ink, 4)]);
  for (const [i, set] of [[C.blue, C.amber, C.red], [C.teal, C.pink, C.ink], [C.green, C.violet, C.yellow]].entries())
    A(`composition-${i}`, `Geometric composition ${i + 1}`, 'bauhaus geometric composition modern', 260, 220, [fill(circle(90, 90, 80), set[0]!), fill(rect(120, 90, 120, 120), set[1]!, 0.9), fill(poly([[20, 210], [100, 120], [180, 210]]), set[2]!, 0.9)]);
  return out;
}
function halftone(w: number, h: number, grid: number, v: (x: number, y: number) => number): string {
  let d = '';
  const sx = w / grid, sy = h / grid;
  for (let i = 0; i < grid; i++) for (let j = 0; j < grid; j++) {
    const r = Math.max(0, Math.min(1, v((i + 0.5) / grid, (j + 0.5) / grid))) * Math.min(sx, sy) * 0.48;
    if (r > 0.6) d += circle((i + 0.5) * sx, (j + 0.5) * sy, r);
  }
  return d;
}

/* ------------------------------------------------------------------ simple illustrations */
function illustrations(): LibEl[] {
  const out: LibEl[] = [];
  const I = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `ill-${id}`, name, cat: 'illustrations', tags: `illustration ${tags}`, w, h, parts });
  I('sun', 'Sun', 'sun summer sunny weather', 220, 220, [line(Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6; return `M${f(110 + 70 * Math.cos(a))} ${f(110 + 70 * Math.sin(a))}L${f(110 + 100 * Math.cos(a))} ${f(110 + 100 * Math.sin(a))}`; }).join(''), C.amber, 10), fill(circle(110, 110, 54), C.yellow)]);
  I('cloud', 'Cloud', 'cloud weather sky', 260, 160, [fill(cloudPath(0, 0, 260, 160), '#e0f2fe')]);
  I('rain', 'Rain cloud', 'rain cloud weather', 260, 220, [fill(cloudPath(0, 0, 260, 150), '#94a3b8'), line('M70 170L60 200M120 170L110 200M170 170L160 200M215 165L205 195', C.sky, 6)]);
  I('sun-cloud', 'Sun and cloud', 'weather partly cloudy', 260, 200, [fill(circle(160, 70, 60), C.yellow), fill(cloudPath(0, 60, 220, 140), C.white), line(cloudPath(0, 60, 220, 140), '#cbd5e1', 3)]);
  I('moon-stars', 'Moon and stars', 'moon night stars sleep', 240, 220, [fill('M120 4C60 14 26 80 46 136C62 180 108 204 156 192C112 212 52 196 22 150C-14 92 18 14 86 2C98 0 110 0 120 4Z', C.yellow), fill(poly(starPts(180, 50, 18, 7, 5)) + poly(starPts(210, 120, 12, 5, 5)) + poly(starPts(160, 150, 9, 4, 5)), C.amber)]);
  I('mountain', 'Mountain', 'mountain peak hiking adventure', 280, 200, [fill(poly([[0, 200], [110, 30], [170, 120], [210, 70], [280, 200]]), '#64748b'), fill(poly([[110, 30], [140, 76], [124, 70], [110, 84], [96, 70], [84, 72]]), C.white)]);
  I('tree', 'Tree', 'tree nature park', 200, 260, [fill(rect(88, 160, 24, 100), C.brown), fill(blob(200, 190, 1401, 8, 0.15), C.green)]);
  I('pine', 'Pine tree', 'pine christmas forest', 180, 260, [fill(rect(78, 210, 24, 50), C.brown), fill(poly([[90, 0], [150, 90], [120, 90], [170, 160], [130, 160], [180, 220], [0, 220], [50, 160], [10, 160], [60, 90], [30, 90]]), '#15803d')]);
  I('leaf', 'Leaf', 'leaf nature eco green', 200, 220, [fill('M10 210C10 90 90 10 190 10C190 130 110 210 10 210Z', C.green), line('M20 200C70 140 120 80 170 30', '#166534', 4)]);
  I('flower', 'Flower', 'flower spring garden bloom', 220, 220, [fill(Array.from({ length: 6 }, (_, k) => { const a = (k * Math.PI) / 3; return ellipseRot(110 + 50 * Math.cos(a), 110 + 50 * Math.sin(a), 40, 26, a); }).join(''), C.pink), fill(circle(110, 110, 30), C.yellow)]);
  I('daisy', 'Daisy', 'daisy flower', 220, 220, [fill(Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6; return ellipseRot(110 + 60 * Math.cos(a), 110 + 60 * Math.sin(a), 40, 13, a); }).join(''), C.white), line(Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6; return ellipseRot(110 + 60 * Math.cos(a), 110 + 60 * Math.sin(a), 40, 13, a); }).join(''), '#cbd5e1', 2), fill(circle(110, 110, 26), C.amber)]);
  I('tulip', 'Tulip', 'tulip flower spring', 160, 280, [line('M80 120V280', C.green, 8), fill('M80 200C40 170 20 150 10 120C40 120 70 150 80 200Z', C.green), fill('M20 20L50 60L80 10L110 60L140 20C150 90 120 130 80 130C40 130 10 90 20 20Z', C.red)]);
  I('cactus', 'Cactus', 'cactus plant desert', 180, 260, [fill(rrect(60, 30, 60, 170, 30) + rrect(10, 80, 40, 80, 20) + rrect(130, 60, 40, 80, 20) + rect(40, 130, 30, 22) + rect(110, 110, 30, 22), '#16a34a'), fill(poly([[30, 200], [150, 200], [136, 260], [44, 260]]), C.orange)]);
  I('plant', 'Potted plant', 'plant pot houseplant interior', 200, 260, [fill(ellipseRot(70, 90, 60, 22, -0.9) + ellipseRot(130, 90, 60, 22, 0.9) + ellipseRot(100, 60, 60, 20, -1.57), C.green), fill(poly([[40, 150], [160, 150], [140, 260], [60, 260]]), '#d97706')]);
  I('house', 'House', 'house home real estate property', 240, 220, [fill(rect(30, 100, 180, 120), C.cream), fill(poly([[0, 110], [120, 0], [240, 110]]), C.red), fill(rect(100, 150, 40, 70), C.brown), fill(rect(50, 130, 34, 34) + rect(156, 130, 34, 34), C.sky)]);
  I('city', 'City skyline', 'city skyline buildings urban', 320, 200, [fill(rect(0, 80, 60, 120) + rect(70, 30, 60, 170) + rect(140, 100, 50, 100) + rect(200, 50, 60, 150) + rect(270, 120, 50, 80), '#334155'), fill(Array.from({ length: 12 }, (_, k) => rect(80 + (k % 3) * 16, 45 + Math.floor(k / 3) * 30, 10, 14)).join(''), C.yellow)]);
  I('coffee', 'Coffee cup', 'coffee cup cafe drink hot', 220, 220, [line('M80 50C70 30 90 20 80 0M120 50C110 30 130 20 120 0', '#94a3b8', 5), fill('M30 70H170V150C170 180 140 200 110 200H90C60 200 30 180 30 150Z', C.brown), line('M170 90C210 90 210 150 170 150', C.brown, 12)]);
  I('gift', 'Gift box', 'gift present birthday box', 220, 240, [fill(rect(20, 100, 180, 140), C.red), fill(rect(10, 70, 200, 40), '#dc2626'), fill(rect(98, 70, 24, 170), C.yellow), fill(ellipseRot(80, 55, 30, 16, 0.5) + ellipseRot(140, 55, 30, 16, -0.5), C.yellow)]);
  I('cake', 'Cake', 'cake birthday celebration dessert', 220, 240, [fill(rrect(20, 120, 180, 110, 12), C.pink), fill(rrect(20, 120, 180, 30, 12), C.white), fill(rect(104, 60, 12, 60), C.sky), fill(ellipse(110, 46, 9, 15), C.amber)]);
  I('rocket', 'Rocket', 'rocket launch startup space', 160, 280, [fill('M80 0C130 40 130 140 120 200H40C30 140 30 40 80 0Z', '#e5e7eb'), fill(circle(80, 90, 20), C.sky), fill(poly([[40, 150], [0, 220], [40, 200]]) + poly([[120, 150], [160, 220], [120, 200]]), C.red), fill('M50 205H110L80 280Z', C.orange)]);
  I('bulb', 'Light bulb', 'idea light bulb think innovation', 160, 240, [fill('M80 0C124 0 160 36 160 80C160 110 140 130 125 150C118 158 115 168 115 178H45C45 168 42 158 35 150C20 130 0 110 0 80C0 36 36 0 80 0Z', C.yellow), fill(rrect(45, 184, 70, 18, 4) + rrect(50, 206, 60, 18, 4), '#94a3b8')]);
  I('envelope', 'Envelope', 'mail letter email message', 260, 180, [fill(rect(0, 0, 260, 180), C.white), line(rect(0, 0, 260, 180) + pline([[0, 0], [130, 100], [260, 0]]), C.ink, 5)]);
  I('pin', 'Map pin', 'location pin map place gps', 160, 230, [fill('M80 0C124 0 160 36 160 80C160 140 80 230 80 230C80 230 0 140 0 80C0 36 36 0 80 0Z' + circle(80, 80, 30, false), C.red)]);
  I('umbrella', 'Umbrella', 'umbrella rain weather', 240, 240, [fill('M0 110C0 50 54 0 120 0C186 0 240 50 240 110C220 96 200 96 180 110C160 96 140 96 120 110C100 96 80 96 60 110C40 96 20 96 0 110Z', C.violet), line('M120 110V210C120 230 90 230 90 210', C.ink, 8)]);
  I('snowflake', 'Snowflake', 'snow winter christmas cold', 220, 220, [line(Array.from({ length: 6 }, (_, k) => { const a = (k * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a); const P = (r: number, o = 0) => `${f(110 + r * c - o * s)} ${f(110 + r * s + o * c)}`; return `M110 110L${P(100)}M${P(60)}L${P(80, 20)}M${P(60)}L${P(80, -20)}`; }).join(''), C.sky, 8)]);
  I('balloon', 'Heart balloon', 'balloon heart love valentine', 160, 280, [fill(heartPath(0, 0, 160, 150), C.red), line('M80 150C70 190 95 220 80 280', C.ink, 3)]);
  I('icecream', 'Ice cream', 'ice cream summer dessert', 160, 260, [fill(poly([[20, 110], [140, 110], [80, 260]]), '#d97706'), fill(circle(55, 85, 40) + circle(105, 85, 40) + circle(80, 50, 42), C.pink)]);
  I('apple', 'Apple', 'apple fruit food school teacher', 200, 220, [fill('M100 50C130 30 190 30 190 110C190 170 150 220 120 210C110 206 90 206 80 210C50 220 10 170 10 110C10 30 70 30 100 50Z', C.red), fill(ellipseRot(130, 25, 26, 12, -0.5), C.green), line('M100 50C100 30 96 18 90 10', C.brown, 6)]);
  I('sunset', 'Sunset at sea', 'sunset sea beach summer holiday travel', 300, 200, [fill(rect(0, 0, 300, 120), '#fdba74'), fill('M70 120C70 75 106 40 150 40C194 40 230 75 230 120Z', C.yellow), fill(rect(0, 120, 300, 80), C.blue), line(wave(20, 280, 150, 6, 4) + wave(60, 240, 175, 5, 3), C.white, 4)]);
  I('book', 'Open book', 'book reading education library study', 280, 180, [fill('M140 30C100 10 50 10 0 20V170C50 160 100 160 140 180Z', C.white), fill('M140 30C180 10 230 10 280 20V170C230 160 180 160 140 180Z', '#f1f5f9'), line('M140 30V180M0 20V170C50 160 100 160 140 180C180 160 230 160 280 170V20', C.ink, 4)]);
  I('pencil', 'Pencil', 'pencil write school edit', 300, 80, [fill(rect(40, 20, 200, 40), C.yellow), fill(rect(240, 20, 40, 40), C.pink), fill(poly([[40, 20], [0, 40], [40, 60]]), '#fde68a'), fill(poly([[14, 33], [0, 40], [14, 47]]), C.ink)]);
  I('magnifier', 'Magnifier', 'search magnifying glass find', 220, 220, [fill(ring(90, 90, 80, 62), C.ink), fill(circle(90, 90, 62), '#bae6fd', 0.6), line('M150 150L205 205', C.ink, 22)]);
  I('calendar', 'Calendar', 'calendar date event schedule', 220, 220, [fill(rrect(0, 20, 220, 200, 16), C.white), fill(rrect(0, 20, 220, 50, 16), C.red), line(rrect(0, 20, 220, 200, 16), C.ink, 3), fill(rect(48, 0, 16, 40) + rect(156, 0, 16, 40), C.ink), fill(Array.from({ length: 12 }, (_, k) => rect(24 + (k % 4) * 46, 90 + Math.floor(k / 4) * 40, 26, 22)).join(''), '#cbd5e1')]);
  I('clock', 'Clock', 'clock time hour deadline', 220, 220, [fill(circle(110, 110, 104), C.white), line(circle(110, 110, 100) + 'M110 110V50M110 110L150 130', C.ink, 8), fill(Array.from({ length: 12 }, (_, k) => circle(110 + 84 * Math.cos((k * Math.PI) / 6), 110 + 84 * Math.sin((k * Math.PI) / 6), 4)).join(''), C.ink)]);
  I('drops', 'Rain drops', 'rain drops water', 220, 200, [fill(['M50 20C50 20 80 60 80 80C80 97 66 110 50 110C34 110 20 97 20 80C20 60 50 20 50 20Z', 'M140 60C140 60 175 105 175 128C175 147 159 162 140 162C121 162 105 147 105 128C105 105 140 60 140 60Z', 'M80 120C80 120 100 146 100 158C100 169 91 178 80 178C69 178 60 169 60 158C60 146 80 120 80 120Z'].join(''), C.sky)]);
  I('bird', 'Bird', 'bird flying freedom', 240, 120, [fill('M0 40C40 10 90 20 120 70C150 20 200 10 240 40C200 30 160 50 120 100C80 50 40 30 0 40Z', C.ink)]);
  I('plane', 'Paper plane', 'paper plane send message travel', 240, 200, [fill(poly([[0, 90], [240, 0], [150, 200], [110, 120]]), C.white), line(poly([[0, 90], [240, 0], [150, 200], [110, 120]]) + pline([[110, 120], [240, 0]]), C.blue, 5)]);
  I('hot-air', 'Hot air balloon', 'hot air balloon travel adventure', 180, 280, [fill('M90 0C140 0 180 40 180 90C180 140 130 180 110 200H70C50 180 0 140 0 90C0 40 40 0 90 0Z', C.orange), fill('M90 0C110 0 125 40 125 90C125 140 105 180 100 200H80C75 180 55 140 55 90C55 40 70 0 90 0Z', C.yellow), line('M72 200L66 240M108 200L114 240', C.brown, 3), fill(rrect(60, 240, 60, 40, 6), C.brown)]);
  I('music', 'Music notes', 'music notes song melody', 200, 220, [fill(ellipseRot(50, 180, 30, 22, -0.4) + ellipseRot(160, 160, 30, 22, -0.4), C.ink), fill(poly([[74, 176], [74, 40], [186, 10], [186, 156], [178, 156], [178, 40], [82, 66], [82, 176]]), C.ink)]);
  I('camera', 'Camera', 'camera photo photography', 260, 190, [fill(rrect(0, 40, 260, 150, 20) + circle(130, 115, 54, false), C.ink), fill(rrect(80, 10, 100, 40, 10), C.ink), fill(circle(130, 115, 38), C.sky)]);
  I('headphones', 'Headphones', 'headphones music audio podcast', 240, 220, [line('M30 150V120C30 60 70 20 120 20C170 20 210 60 210 120V150', C.ink, 16), fill(rrect(10, 130, 50, 90, 16) + rrect(180, 130, 50, 90, 16), C.ink)]);
  I('trophy', 'Trophy', 'trophy cup winner award', 220, 240, [fill('M50 0H170V80C170 120 140 150 110 150C80 150 50 120 50 80Z', C.gold), line('M50 30H20C20 80 40 100 60 100M170 30H200C200 80 180 100 160 100', C.gold, 10), fill(rect(96, 150, 28, 50) + rrect(50, 200, 120, 40, 6), C.gold)]);
  return out;
}
const ellipseRot = (cx: number, cy: number, rx: number, ry: number, a: number) => smoothClosed(radial(cx, cy, rx, 16, 0, ry).map((q) => rot(q, cx, cy, a)), 1);

/* ------------------------------------------------------------------ stickers */
function stickers(): LibEl[] {
  const out: LibEl[] = [];
  const S = (id: string, name: string, tags: string, w: number, h: number, parts: Part[]) => out.push({ id: `sticker-${id}`, name, cat: 'stickers', tags: `sticker ${tags}`, w, h, parts });
  const outline = (d: string, c: string, sw = 14): Part[] => [{ d, c: C.white, s: C.white, sw }, fill(d, c)];
  const faces: [string, string, string][] = [['smile', 'Smiley', 'M60 120C80 150 120 150 140 120'], ['grin', 'Big grin', 'M55 110H145C145 150 55 150 55 110Z'], ['wink', 'Wink', 'M60 125C80 145 120 145 140 125'], ['sad', 'Sad face', 'M60 145C80 120 120 120 140 145'], ['calm', 'Calm face', 'M70 130H130'], ['wow', 'Surprised', '']];
  for (const [i, [id, name, mouth]] of faces.entries()) {
    const parts: Part[] = [fill(circle(100, 100, 96), [C.yellow, C.amber, C.yellow, C.sky, C.mint, C.orange][i]!)];
    parts.push(fill(id === 'wink' ? ellipse(70, 75, 10, 13) : ellipse(70, 75, 10, 14), C.ink));
    parts.push(id === 'wink' ? line('M118 78Q130 66 142 78', C.ink, 7) : fill(ellipse(130, 75, 10, 14), C.ink));
    if (id === 'grin') parts.push(fill(mouth, C.ink));
    else if (id === 'wow') parts.push(fill(ellipse(100, 135, 18, 22), C.ink));
    else parts.push(line(mouth, C.ink, 8));
    S(`face-${id}`, name, 'emoji face smiley mood', 200, 200, parts);
  }
  for (const [i, c] of [C.red, C.pink, C.violet, C.orange].entries()) S(`heart-${i}`, `Heart sticker ${i + 1}`, 'heart love like valentine', 200, 180, outline(heartPath(10, 10, 180, 160), c));
  for (const [i, c] of [C.yellow, C.amber, C.sky].entries()) S(`star-${i}`, `Star sticker ${i + 1}`, 'star favourite rating', 200, 200, outline(poly(starPts(100, 104, 92, 40, 5)), c));
  for (const [i, c] of [C.yellow, C.violet].entries()) S(`bolt-${i}`, `Lightning sticker ${i + 1}`, 'lightning bolt flash energy power', 160, 240, outline(poly([[90, 10], [10, 140], [74, 140], [54, 230], [150, 90], [86, 90], [110, 10]]), c));
  for (const [i, c] of [C.orange, C.red].entries()) S(`fire-${i}`, `Fire sticker ${i + 1}`, 'fire flame hot trending', 180, 240, [...outline('M90 10C110 60 160 90 160 150C160 200 130 230 90 230C50 230 20 200 20 150C20 110 40 90 60 70C60 100 70 120 85 125C80 90 70 50 90 10Z', c), fill('M90 120C100 150 120 160 120 185C120 205 106 218 90 218C74 218 60 205 60 185C60 165 80 150 90 120Z', C.yellow)]);
  for (const [i, c] of [C.green, C.teal].entries()) S(`check-${i}`, `Check sticker ${i + 1}`, 'check tick done yes approved', 200, 200, [...outline(circle(100, 100, 90), c), line(pline([[58, 102], [88, 132], [144, 72]]), C.white, 18)]);
  S('cross', 'Cross sticker', 'cross no wrong close', 200, 200, [...outline(circle(100, 100, 90), C.red), line('M65 65L135 135M135 65L65 135', C.white, 18)]);
  S('exclaim', 'Exclamation sticker', 'exclamation alert warning important', 200, 200, [...outline(circle(100, 100, 90), C.amber), fill(rrect(88, 40, 24, 80, 12) + circle(100, 150, 14), C.white)]);
  S('question', 'Question sticker', 'question help faq ask', 200, 200, [...outline(circle(100, 100, 90), C.blue), line('M72 78C72 50 128 44 128 78C128 102 100 102 100 124', C.white, 18), fill(circle(100, 156, 12), C.white)]);
  for (const [i, c] of [C.gold, C.pink].entries()) S(`crown-${i}`, `Crown sticker ${i + 1}`, 'crown king queen royal premium vip', 240, 180, outline(poly([[10, 50], [70, 100], [120, 20], [170, 100], [230, 50], [210, 170], [30, 170]]), c));
  for (const [i, c] of [C.sky, C.pink].entries()) S(`gem-${i}`, `Gem sticker ${i + 1}`, 'gem diamond jewel luxury premium', 220, 200, [...outline(poly([[50, 10], [170, 10], [210, 70], [110, 190], [10, 70]]), c), line(pline([[10, 70], [210, 70]]) + pline([[50, 10], [80, 70], [110, 190], [140, 70], [170, 10]]), C.white, 4)]);
  S('trophy', 'Trophy sticker', 'trophy winner champion', 200, 220, outline('M50 10H150V80C150 115 125 140 100 140C75 140 50 115 50 80ZM88 140H112V180H140V210H60V180H88Z', C.gold));
  S('medal', 'Medal sticker', 'medal award first', 180, 240, [...outline(poly([[40, 10], [80, 10], [100, 100], [60, 100]]) + poly([[140, 10], [100, 10], [80, 100], [120, 100]]), C.blue), ...outline(circle(90, 160, 66), C.gold)]);
  for (const [i, c] of [C.yellow, C.pink].entries()) S(`sparkle-${i}`, `Sparkle sticker ${i + 1}`, 'sparkle shine new magic', 200, 200, [...outline(poly(starPts(90, 110, 80, 18, 4)), c), ...outline(poly(starPts(160, 40, 34, 8, 4)), c)]);
  S('music', 'Music sticker', 'music note song', 180, 220, outline('M60 30L160 10V160C160 182 140 198 118 198C96 198 80 184 80 166C80 148 96 134 118 134C126 134 132 136 138 140V48L82 60V180C82 202 62 218 40 218C18 218 2 204 2 186C2 168 18 154 40 154C48 154 54 156 60 160Z', C.violet));
  S('rainbow', 'Rainbow sticker', 'rainbow happy pride hope', 260, 150, [fill('M10 140C10 64 64 10 130 10C196 10 250 64 250 140H210C210 86 174 50 130 50C86 50 50 86 50 140Z', C.red), fill('M50 140C50 86 86 50 130 50C174 50 210 86 210 140H180C180 104 158 80 130 80C102 80 80 104 80 140Z', C.amber), fill('M80 140C80 104 102 80 130 80C158 80 180 104 180 140H150C150 124 142 110 130 110C118 110 110 124 110 140Z', C.blue)]);
  for (const [i, c] of [C.pink, C.orange].entries()) S(`flower-${i}`, `Flower sticker ${i + 1}`, 'flower spring cute', 200, 200, [...outline(scallop(100, 100, 92, 6, 0.3), c), fill(circle(100, 100, 30), C.yellow)]);
  S('sun', 'Sun sticker', 'sun summer happy', 220, 220, [...outline(poly(starPts(110, 110, 104, 78, 14)), C.amber), fill(circle(110, 110, 62), C.yellow)]);
  S('speech-heart', 'Love message', 'heart message chat love', 220, 200, [...outline(rrect(10, 10, 200, 140, 30) + poly([[50, 140], [30, 190], [100, 140]]), C.pink), fill(heartPath(75, 40, 70, 62), C.white)]);
  S('thumb', 'Thumbs up', 'like thumbs up approve good', 200, 200, [...outline(circle(100, 100, 90), C.blue), fill('M60 95H82V150H60ZM88 95L110 50C120 46 128 56 124 70L118 90H146C154 90 160 98 156 108L146 142C144 148 138 152 132 152H88Z', C.white)]);
  S('location', 'Location sticker', 'location pin place', 160, 230, outline('M80 10C120 10 150 40 150 80C150 135 80 220 80 220C80 220 10 135 10 80C10 40 40 10 80 10Z' + circle(80, 80, 26, false), C.red));
  S('coffee', 'Coffee sticker', 'coffee cup morning', 220, 200, outline('M30 60H160V130C160 160 135 185 105 185H85C55 185 30 160 30 130ZM160 80C200 80 200 140 160 140V122C178 122 178 98 160 98Z', C.brown));
  S('cloud', 'Cloud sticker', 'cloud dream sky cute', 260, 170, outline(cloudPath(10, 10, 240, 150), C.sky));
  S('planet', 'Planet sticker', 'planet space saturn science', 260, 200, [...outline(circle(130, 100, 70), C.violet), line(ellipseRot(130, 100, 125, 26, -0.25), C.amber, 10)]);
  S('ghost', 'Ghost sticker', 'ghost halloween spooky cute', 180, 220, [...outline('M90 10C140 10 170 50 170 100V210L145 190L120 210L90 190L60 210L35 190L10 210V100C10 50 40 10 90 10Z', '#e2e8f0'), fill(ellipse(65, 90, 10, 14) + ellipse(115, 90, 10, 14), C.ink)]);
  return out;
}

/* ------------------------------------------------------------------ patterns & textures */
function patterns(): LibEl[] {
  const out: LibEl[] = [];
  const W = 300;
  const P = (id: string, name: string, tags: string, parts: Part[], bg?: string) => out.push({ id: `pattern-${id}`, name, cat: 'patterns', tags: `pattern texture background ${tags}`, w: W, h: W, parts: bg ? [fill(rect(0, 0, W, W), bg), ...parts] : parts });
  const tile = (step: number, mk: (x: number, y: number, i: number, j: number) => string, offset = false) => {
    let d = '';
    const n = Math.floor(W / step), o = (W - n * step) / 2;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = o + i * step + step / 2 + (offset && j % 2 ? step / 2 : 0), y = o + j * step + step / 2;
      if (x + step / 2 > W + 0.01) continue;
      d += mk(x, y, i, j);
    }
    return d;
  };
  for (const [i, s] of [20, 30, 44].entries()) P(`dots-${s}`, `Polka dots ${i + 1}`, 'dots polka', [fill(tile(s, (x, y) => circle(x, y, s * 0.18)), col(i))], '#ffffff');
  P('dots-offset', 'Offset dots', 'dots staggered', [fill(tile(28, (x, y) => circle(x, y, 5), true), C.pink)], C.cream);
  P('plus', 'Plus pattern', 'plus crosses swiss', [line(tile(30, (x, y) => `M${f(x - 6)} ${f(y)}H${f(x + 6)}M${f(x)} ${f(y - 6)}V${f(y + 6)}`), C.teal, 3)], '#f0fdfa');
  P('x', 'Cross pattern', 'x crosses', [line(tile(30, (x, y) => `M${f(x - 5)} ${f(y - 5)}L${f(x + 5)} ${f(y + 5)}M${f(x + 5)} ${f(y - 5)}L${f(x - 5)} ${f(y + 5)}`), C.ink, 2.5)], '#ffffff');
  for (const [i, s] of [16, 30].entries()) P(`diag-${s}`, `Diagonal stripes ${i + 1}`, 'stripes diagonal lines', [line(diag(W, s, false), col(i + 3), s * 0.35, { cap: 'butt' })], '#ffffff');
  P('h-stripes', 'Horizontal stripes', 'stripes lines breton', [fill(Array.from({ length: 10 }, (_, k) => rect(0, k * 30, W, 12)).join(''), C.navy)], '#ffffff');
  P('v-stripes', 'Vertical stripes', 'stripes lines candy', [fill(Array.from({ length: 10 }, (_, k) => rect(k * 30, 0, 14, W)).join(''), C.red)], '#ffffff');
  P('checker', 'Checkerboard', 'checker chess squares grid', [fill(Array.from({ length: 100 }, (_, k) => ((k % 10) + Math.floor(k / 10)) % 2 ? '' : rect((k % 10) * 30, Math.floor(k / 10) * 30, 30, 30)).join(''), C.ink)], '#ffffff');
  P('gingham', 'Gingham', 'gingham picnic check', [fill(Array.from({ length: 10 }, (_, k) => rect(0, k * 30, W, 15)).join(''), C.red, 0.35), fill(Array.from({ length: 10 }, (_, k) => rect(k * 30, 0, 15, W)).join(''), C.red, 0.35)], '#ffffff');
  P('triangles', 'Triangles', 'triangles geometric', [fill(tile(30, (x, y, i, j) => poly((i + j) % 2 ? [[x - 15, y + 15], [x, y - 15], [x + 15, y + 15]] : [[x - 15, y - 15], [x + 15, y - 15], [x, y + 15]])), C.amber)], C.cream);
  P('waves', 'Wave lines', 'waves water lines', [line(Array.from({ length: 10 }, (_, k) => wave(0, W, 15 + k * 30, 7, 5)).join(''), C.blue, 3)], '#eff6ff');
  P('zigzag', 'Zigzag lines', 'zigzag chevron lines', [line(Array.from({ length: 10 }, (_, k) => zigzag(0, W, 15 + k * 30, 8, 10)).join(''), C.violet, 3)], '#f5f3ff');
  P('hex', 'Honeycomb', 'hexagon honeycomb', [line(tile(36, (x, y) => poly(radial(x, y, 19, 6, Math.PI / 6)), true), C.amber, 2.5)], '#fffbeb');
  P('rings', 'Rings', 'circles rings outline', [line(tile(40, (x, y) => circle(x, y, 14)), C.teal, 3)], '#ffffff');
  P('scales', 'Scales', 'scales fish mermaid scallop', [line(tile(30, (x, y) => `M${f(x - 15)} ${f(y)}Q${f(x - 15)} ${f(y + 15)} ${f(x)} ${f(y + 15)}Q${f(x + 15)} ${f(y + 15)} ${f(x + 15)} ${f(y)}`, true), C.sky, 2.5)], '#f0f9ff');
  P('chevrons', 'Chevrons', 'chevrons arrows zig', [fill(Array.from({ length: 7 }, (_, k) => { const y = 6 + k * 41; return poly([[0, y], [W / 2, y + 30], [W, y], [W, y + 14], [W / 2, y + 44], [0, y + 14]]); }).join(''), C.pink)], '#ffffff');
  P('bricks', 'Bricks', 'bricks wall', [line(Array.from({ length: 10 }, (_, k) => `M0 ${k * 30}H${W}` + Array.from({ length: 6 }, (_, j) => j * 60 + (k % 2 ? 30 : 0)).filter((x) => x > 0 && x < W).map((x) => `M${x} ${k * 30}V${k * 30 + 30}`).join('')).join(''), '#b45309', 3)], '#fed7aa');
  for (let s = 0; s < 3; s++) { const r = rng(1500 + s); P(`terrazzo-${s}`, `Terrazzo ${s + 1}`, 'terrazzo speckle stone confetti', Array.from({ length: 4 }, (_, c) => fill(Array.from({ length: 16 }, () => blob(14 + r() * 16, 10 + r() * 14, Math.floor(r() * 1e6), 5, 0.4).replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_m, a: string, b: string) => `${f(+a + 0)} ${f(+b + 0)}`)).map((d) => shift(d, r() * (W - 30), r() * (W - 30))).join(''), col(c + s * 2))), ['#f8fafc', '#fff7ed', '#f0fdf4'][s]); }
  for (let s = 0; s < 2; s++) { const r = rng(1600 + s); P(`speckle-${s}`, `Speckle ${s + 1}`, 'speckle noise grain texture', [fill(Array.from({ length: 260 }, () => circle(r() * W, r() * W, 0.8 + r() * 1.6)).join(''), s ? C.ink : C.slate, 0.6)], s ? '#fef3c7' : '#ffffff'); }
  P('confetti', 'Confetti pattern', 'confetti party', (() => { const r = rng(1700); return Array.from({ length: 5 }, (_, c) => fill(Array.from({ length: 12 }, () => rotRect(r() * W, r() * W, 14, 5, r() * 3)).join(''), col(c + 1))); })(), '#ffffff');
  P('random-dots', 'Random dots', 'dots random scatter', (() => { const r = rng(1800); return [fill(Array.from({ length: 70 }, () => circle(r() * W, r() * W, 3 + r() * 8)).join(''), C.blue, 0.7)]; })(), '#eff6ff');
  P('crosshatch', 'Crosshatch', 'crosshatch lines texture', [line(diag(W, 30, false) + diag(W, 30, true), C.ink, 1.5)], '#ffffff');
  for (const [i, s] of [20, 40].entries()) P(`grid-${s}`, `Grid lines ${i + 1}`, 'grid graph paper squares', [line(Array.from({ length: W / s + 1 }, (_, k) => `M${k * s} 0V${W}M0 ${k * s}H${W}`).join(''), C.sky, i ? 2 : 1)], '#ffffff');
  P('herringbone', 'Herringbone', 'herringbone parquet', [line(Array.from({ length: 10 }, (_, k) => Array.from({ length: 10 }, (_, j) => (j % 2 ? `M${j * 30} ${k * 30}L${j * 30 + 30} ${k * 30 + 30}` : `M${j * 30} ${k * 30 + 30}L${j * 30 + 30} ${k * 30}`)).join('')).join(''), C.brown, 6)], '#fde68a');
  P('diamonds', 'Diamonds', 'diamonds argyle harlequin', [fill(tile(40, (x, y) => poly([[x, y - 20], [x + 14, y], [x, y + 20], [x - 14, y]]), true), C.violet)], '#ede9fe');
  P('half-circles', 'Half circles', 'half circles retro mid century', [fill(tile(40, (x, y) => `M${f(x - 16)} ${f(y + 8)}C${f(x - 16)} ${f(y - 14)} ${f(x + 16)} ${f(y - 14)} ${f(x + 16)} ${f(y + 8)}Z`), C.orange)], C.cream);
  P('stars', 'Stars pattern', 'stars night sky', [fill(tile(40, (x, y) => poly(starPts(x, y, 10, 4, 5)), true), C.yellow)], C.navy);
  P('hearts', 'Hearts pattern', 'hearts love valentine', [fill(tile(40, (x, y) => heartPath(x - 10, y - 9, 20, 18), true), C.red)], '#fff1f2');
  P('leaves', 'Leaves pattern', 'leaves nature botanical', [fill(tile(44, (x, y, i) => smoothClosed([[x - 14, y + 10], [x + 4, y - 14], [x + 14, y - 10], [x - 4, y + 14]].map((q) => rot(q as Pt, x, y, i % 2 ? 0.5 : -0.5)), 0.8), true), C.green)], '#f0fdf4');
  P('memphis', 'Memphis pattern', 'memphis 80s squiggle retro', (() => { const r = rng(1900); return [line(Array.from({ length: 14 }, () => { const x = r() * 260, y = r() * 270; return zigzag(x, x + 40, y + 15, 6, 3); }).join(''), C.ink, 3), fill(Array.from({ length: 12 }, () => circle(r() * W, r() * W, 6)).join(''), C.pink), fill(Array.from({ length: 10 }, () => poly(radial(r() * W, r() * W, 10, 3, r() * 3))).join(''), C.teal)]; })(), C.cream);
  P('noise-lines', 'Pinstripe', 'pinstripe thin lines suit', [line(Array.from({ length: 30 }, (_, k) => `M${k * 10 + 5} 0V${W}`).join(''), C.slate, 1)], '#ffffff');
  P('circles-overlap', 'Overlapping circles', 'circles seigaiha japanese waves', [line(tile(40, (x, y) => circle(x, y, 20) + circle(x, y, 12), true), C.blue, 2)], '#ffffff');
  P('sunburst', 'Sunburst background', 'sunburst rays retro', [fill(Array.from({ length: 24 }, (_, k) => k % 2 ? '' : poly([[150, 150], [150 + 300 * Math.cos((k * Math.PI) / 12), 150 + 300 * Math.sin((k * Math.PI) / 12)], [150 + 300 * Math.cos(((k + 1) * Math.PI) / 12), 150 + 300 * Math.sin(((k + 1) * Math.PI) / 12)]].map(([x, y]) => [Math.max(0, Math.min(W, x!)), Math.max(0, Math.min(W, y!))] as Pt))).join(''), C.amber, 0.6)], C.yellow);
  P('quatrefoil', 'Quatrefoil', 'quatrefoil moroccan tile', [line(tile(50, (x, y) => circle(x - 8, y, 9) + circle(x + 8, y, 9) + circle(x, y - 8, 9) + circle(x, y + 8, 9)), C.teal, 2)], '#ecfeff');
  return out;
}

/** Diagonal lines every `step` px, clipped to the W x W square (`down` = top-left to bottom-right). */
function diag(W: number, step: number, down: boolean): string {
  let d = '';
  for (let c = -W + step / 2; c < W; c += step) {
    const t0 = Math.max(0, -c / W), t1 = Math.min(1, (W - c) / W);
    if (t1 <= t0) continue;
    const at = (t: number): Pt => [c + W * t, down ? W * t : W - W * t];
    d += pline([at(t0), at(t1)]);
  }
  return d;
}

/* ------------------------------------------------------------------ extra photo-frame masks (unit space 0..1) */
const U = (d: string) => d;
function up(pts: Pt[]): string {
  const q = (n: number) => (Math.round(n * 1000) / 1000).toString();
  return `M${q(pts[0]![0])} ${q(pts[0]![1])}` + pts.slice(1).map(([x, y]) => `L${q(x)} ${q(y)}`).join('') + 'Z';
}
function uScale(d: string, s: number): string {
  // geometry built at s units -> 0..1
  return d.replace(/-?\d*\.?\d+/g, (m) => (Math.round((+m / s) * 1000) / 1000).toString());
}
function unitBlob(seed: number): string { return uScale(blob(100, 100, seed, 7, 0.22), 100); }
/** Built-in-style frames used by the library (engine FRAMES has the same shapes; d is used so masks travel with docs). */
const UNIT = {
  rect: up([[0, 0], [1, 0], [1, 1], [0, 1]]),
  circle: uScale(circle(50, 50, 50), 100),
  rounded: uScale(rrect(0, 0, 100, 100, 12), 100),
  arch: U('M0 1V.5C0 .224 .224 0 .5 0C.776 0 1 .224 1 .5V1Z'),
  heart: uScale(heartPath(0, 0, 100, 100), 100),
  star: up(starPts(0.5, 0.52, 0.5, 0.2, 5)),
  hexagon: up(radial(0.5, 0.5, 0.5, 6)),
};
function maskAt(unit: string, x: number, y: number, w: number, h: number): string {
  let k = 0;
  return unit.replace(/-?\d*\.?\d+/g, (m) => { const v = +m; const out = k++ % 2 ? y + v * h : x + v * w; return f(out); });
}

export interface ExtraFrame { id: string; name: string; d: string }
export function extraFrames(): ExtraFrame[] {
  const F: ExtraFrame[] = [];
  const add = (id: string, name: string, d: string) => F.push({ id: `x-${id}`, name, d });
  add('pill', 'Pill', uScale(rrect(0, 20, 100, 60, 30), 100).replace(/^/, ''));
  add('capsule', 'Tall capsule', uScale(rrect(20, 0, 60, 100, 30), 100));
  add('oval', 'Oval', uScale(ellipse(50, 50, 50, 50), 100));
  add('egg', 'Egg', uScale('M50 0C80 0 100 40 100 62C100 84 78 100 50 100C22 100 0 84 0 62C0 40 20 0 50 0Z', 100));
  add('drop', 'Drop', uScale('M50 0C50 0 100 44 100 66C100 85 78 100 50 100C22 100 0 85 0 66C0 44 50 0 50 0Z', 100));
  add('shield', 'Shield', up([[0.5, 0], [1, 0.14], [1, 0.46], [0.86, 0.78], [0.5, 1], [0.14, 0.78], [0, 0.46], [0, 0.14]]));
  add('scallop', 'Scalloped circle', uScale(scallop(50, 50, 50, 14, 0.06), 100));
  add('burst', 'Burst', up(starPts(0.5, 0.5, 0.5, 0.42, 16)));
  add('star6', '6-point star', up(starPts(0.5, 0.5, 0.5, 0.28, 6)));
  add('star8', '8-point star', up(starPts(0.5, 0.5, 0.5, 0.36, 8)));
  add('plus', 'Plus', up([[0.32, 0], [0.68, 0], [0.68, 0.32], [1, 0.32], [1, 0.68], [0.68, 0.68], [0.68, 1], [0.32, 1], [0.32, 0.68], [0, 0.68], [0, 0.32], [0.32, 0.32]]));
  add('gothic', 'Pointed arch', U('M0 1V.45C0 .2 .25 .05 .5 0C.75 .05 1 .2 1 .45V1Z'));
  add('window', 'Window arch', U('M0 1V.3C0 .13 .22 0 .5 0C.78 0 1 .13 1 .3V1Z'));
  add('cloud', 'Cloud', uScale(cloudPath(0, 0, 100, 100), 100));
  add('flower5', 'Flower', uScale(scallop(50, 50, 50, 5, 0.22), 100));
  add('flower8', 'Daisy', uScale(scallop(50, 50, 50, 8, 0.2), 100));
  add('speech', 'Speech bubble', uScale(rrect(0, 0, 100, 78, 14) + poly([[18, 76], [10, 100], [40, 76]]), 100));
  add('ticket', 'Ticket', uScale('M0 0H100V38C93 38 88 44 88 50C88 56 93 62 100 62V100H0V62C7 62 12 56 12 50C12 44 7 38 0 38Z', 100));
  add('tag', 'Tag', up([[0.22, 0], [1, 0], [1, 1], [0.22, 1], [0, 0.5]]));
  add('parallelogram', 'Parallelogram', up([[0.2, 0], [1, 0], [0.8, 1], [0, 1]]));
  add('trapezoid', 'Trapezoid', up([[0.15, 0], [0.85, 0], [1, 1], [0, 1]]));
  add('chevron', 'Chevron', up([[0, 0], [0.75, 0], [1, 0.5], [0.75, 1], [0, 1], [0.25, 0.5]]));
  add('tri-down', 'Triangle down', up([[0, 0], [1, 0], [0.5, 1]]));
  add('semicircle', 'Half circle', U('M0 1C0 .45 .224 0 .5 0C.776 0 1 .45 1 1Z'));
  add('quarter', 'Quarter circle', U('M0 0C.552 0 1 .448 1 1H0Z'));
  add('blob2', 'Blob 2', unitBlob(77));
  add('blob3', 'Blob 3', unitBlob(91));
  add('torn', 'Torn paper', up([...Array.from({ length: 11 }, (_, i) => [i / 10, i % 2 ? 0.04 : 0] as Pt), ...Array.from({ length: 11 }, (_, i) => [1 - i / 10, i % 2 ? 0.96 : 1] as Pt)]));
  add('stamp', 'Stamp edge', up(Array.from({ length: 40 }, (_, i) => { const t = i / 40, side = Math.floor(t * 4), u = (t * 4) % 1, d = i % 2 ? 0.03 : 0; return (side === 0 ? [u, d] : side === 1 ? [1 - d, u] : side === 2 ? [1 - u, 1 - d] : [d, 1 - u]) as Pt; })));
  add('lens', 'Lens', U('M0 .5C.25 -.17 .75 -.17 1 .5C.75 1.17 .25 1.17 0 .5Z'));
  add('diamond-round', 'Soft diamond', uScale(smoothClosed([[50, 0], [100, 50], [50, 100], [0, 50]], 0.3), 100));
  return F;
}

/* ------------------------------------------------------------------ catalogue */
let cache: LibEl[] | null = null;
export function library(): LibEl[] {
  return (cache ??= [...shapes(), ...lines(), ...badges(), ...frames(), ...arrows(), ...speech(), ...blobs(), ...abstract(), ...illustrations(), ...stickers(), ...patterns()]);
}

/** Search by name, tags or category (every word must match a prefix somewhere). */
export function searchLibrary(q: string, cat?: LibCat): LibEl[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return library().filter((e) => (!cat || e.cat === cat) && words.every((w) => `${e.name.toLowerCase()} ${e.tags} ${e.cat}`.split(/[\s-]+/).some((t) => t.startsWith(w))));
}
