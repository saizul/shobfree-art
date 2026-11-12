import type { DesignDoc, Obj, TextObj } from '@art/schema';

const base = { rot: 0, opacity: 1 };
const text = (id: string, s: string, x: number, y: number, w: number, size: number, o: Partial<TextObj> = {}): TextObj => ({
  id, type: 'text', x, y, w, h: size * 1.4, ...base, runs: [{ text: s }], font: 'inter', size, weight: 700, align: 'center',
  lineH: 1.25, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true, ...o,
});

export const BANGLA = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';

/** Two pages, every preset family, a push transition, Bangla typewriter, an image. 960 x 540. */
export function animDoc(): DesignDoc {
  const p1: Obj[] = [
    { id: 'band', type: 'shape', shape: 'rect', x: 0, y: 380, w: 960, h: 160, ...base, fill: { t: 'solid', c: '#0f766e' } },
    text('head', 'Big Sale', 180, 60, 600, 96, { fill: { t: 'solid', c: '#7c3aed' }, anim: { enter: { type: 'stomp', ms: 500, delayMs: 100 }, emphasis: { type: 'pulse', ms: 1000, loop: true } } }),
    text('bn', BANGLA, 80, 210, 800, 44, { font: 'noto-sans-bengali', weight: 400, anim: { enter: { type: 'typewriter', ms: 1600, delayMs: 300 } } }),
    { id: 'dot', type: 'shape', shape: 'ellipse', x: 60, y: 400, w: 120, h: 120, ...base, fill: { t: 'solid', c: '#f59e0b' }, shadow: { c: 'rgba(0,0,0,0.35)', x: 6, y: 8, blur: 12 }, anim: { enter: { type: 'pop', ms: 550, delayMs: 600 } } },
    { id: 'star', type: 'icon', icon: 'lucide:star', x: 780, y: 400, w: 120, h: 120, ...base, fill: { t: 'solid', c: '#ffffff' }, anim: { enter: { type: 'rise', ms: 700, delayMs: 800 }, emphasis: { type: 'spin', ms: 3000, loop: true } } },
    { id: 'neon', type: 'shape', shape: 'rect', radius: 18, x: 330, y: 420, w: 300, h: 80, ...base, fill: { t: 'solid', c: '#ec4899' }, anim: { enter: { type: 'neon', ms: 900, delayMs: 900 }, exit: { type: 'fade', ms: 400 } } },
  ];
  const p2: Obj[] = [
    { id: 'photo', type: 'image', asset: 'ph', x: 40, y: 40, w: 420, h: 460, ...base, radius: 24, anim: { enter: { type: 'pan', ms: 800 } } },
    text('t2', 'Fresh every day', 500, 120, 420, 56, { align: 'left', anim: { enter: { type: 'wipe', ms: 800, delayMs: 300 } } }),
    { id: 'tri', type: 'shape', shape: 'tri', x: 520, y: 300, w: 140, h: 140, ...base, fill: { t: 'solid', c: '#2563eb' }, anim: { enter: { type: 'tumble', ms: 900, delayMs: 500 } } },
    { id: 'ball', type: 'shape', shape: 'ellipse', x: 740, y: 320, w: 110, h: 110, ...base, fill: { t: 'solid', c: '#16a34a' }, anim: { enter: { type: 'bounce', ms: 1000, delayMs: 500 }, emphasis: { type: 'breathe', ms: 2400, loop: true } } },
  ];
  return {
    v: 1, id: 'animdoc', name: 'Anim test', createdAt: 0, updatedAt: 0,
    size: { w: 960, h: 540, unit: 'px', dpi: 96 },
    pages: [
      { id: 'pg1', bg: { t: 'linear', angle: 135, stops: [{ o: 0, c: '#fef3c7' }, { o: 1, c: '#fde68a' }] }, objects: p1, durationMs: 3000 },
      { id: 'pg2', bg: { t: 'solid', c: '#f0fdf4' }, objects: p2, durationMs: 3000, transition: { type: 'push', ms: 600 } },
    ],
    assets: { ph: { id: 'ph', mime: 'image/webp', w: 1600, h: 1200, url: '/templates/assets/flowers-01.webp' } },
  };
}
