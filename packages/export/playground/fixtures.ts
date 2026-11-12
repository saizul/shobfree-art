import type { DesignDoc, Obj } from '@art/schema';
import sample from '@art/schema/samples/sample-doc.json';

export const BANGLA_TEST = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';

/** A generated "photo" as PNG data URL (no third-party images). */
export function photoDataUrl(): string {
  const c = document.createElement('canvas');
  c.width = 800;
  c.height = 600;
  const x = c.getContext('2d')!;
  const sky = x.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#38bdf8');
  sky.addColorStop(1, '#fde68a');
  x.fillStyle = sky;
  x.fillRect(0, 0, 800, 600);
  x.fillStyle = '#fb923c';
  x.beginPath();
  x.arc(560, 230, 80, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = '#15803d';
  x.beginPath();
  x.moveTo(0, 600);
  x.bezierCurveTo(200, 330, 380, 380, 520, 470);
  x.bezierCurveTo(640, 400, 720, 380, 800, 420);
  x.lineTo(800, 600);
  x.fill();
  return c.toDataURL('image/png');
}

const base = (id: string, name: string, objects: Obj[], w = 1080, h = 1080): DesignDoc => ({
  v: 1,
  id,
  name,
  createdAt: 0,
  updatedAt: 0,
  size: { w, h, unit: 'px', dpi: 96 },
  assets: { photo1: { id: 'photo1', mime: 'image/png', w: 800, h: 600, dataUrl: photoDataUrl() } },
  pages: [{ id: 'pg1', bg: { t: 'solid', c: '#ffffff' }, objects }],
});

const T = (id: string, text: string, x: number, y: number, w: number, extra: Record<string, unknown> = {}): Obj =>
  ({
    id, type: 'text', x, y, w, h: 50, rot: 0, opacity: 1, runs: [{ text }], font: 'noto-sans-bengali', size: 40, weight: 400,
    align: 'left', lineH: 1.3, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true, ...extra,
  }) as Obj;

const S = (id: string, shape: string, x: number, y: number, w: number, h: number, extra: Record<string, unknown> = {}): Obj =>
  ({ id, type: 'shape', shape, x, y, w, h, rot: 0, opacity: 1, fill: { t: 'solid', c: '#8b5cf6' }, ...extra }) as Obj;

export const sampleDoc = (): DesignDoc => structuredClone(sample) as DesignDoc;

export function banglaDoc(): DesignDoc {
  return base('bangla', 'বাংলা যুক্তাক্ষর পরীক্ষা', [
    T('b1', BANGLA_TEST, 40, 40, 1000, { size: 64, font: 'noto-sans-bengali' }),
    T('b2', BANGLA_TEST, 40, 170, 1000, { size: 64, font: 'hind-siliguri' }),
    T('b3', BANGLA_TEST, 40, 300, 1000, { size: 64, font: 'tiro-bangla', weight: 400, letterSp: 0.05 }),
    T('b3b', BANGLA_TEST, 40, 430, 1000, { size: 64, font: 'noto-serif-bengali', weight: 700 }),
    T('b4', 'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।', 40, 560, 1000, { size: 44, font: 'hind-siliguri', align: 'justify' }),
    T('b5', 'শুভ জন্মদিন ক্ষ্ম', 140, 820, 800, { size: 72, font: 'anek-bangla', weight: 700, curve: 45, align: 'center', fill: { t: 'solid', c: '#7c3aed' } }),
  ]);
}

export function featuresDoc(): DesignDoc {
  const objs: Obj[] = [
    S('r1', 'rect', 40, 40, 200, 120, { radius: 24, fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#f472b6' }, { o: 1, c: '#8b5cf6' }] }, shadow: { c: 'rgba(0,0,0,0.3)', x: 0, y: 10, blur: 20 } }),
    S('r2', 'ellipse', 280, 40, 160, 120, { fill: { t: 'radial', cx: 0.35, cy: 0.35, r: 0.7, stops: [{ o: 0, c: '#fef08a' }, { o: 1, c: '#f97316' }] } }),
    S('r3', 'tri', 480, 40, 140, 120, { fill: { t: 'solid', c: '#10b981' }, radius: 10, rot: 20 }),
    S('r4', 'star', 660, 30, 140, 140, { points: 5, innerRatio: 0.45, fill: { t: 'solid', c: '#facc15' }, stroke: { c: '#a16207', w: 4, join: 'round' } }),
    S('r5', 'poly', 840, 40, 140, 120, { points: 6, fill: { t: 'pattern', id: 'dots', c1: '#0ea5e9', c2: '#e0f2fe', scale: 1 } }),
    S('r6', 'heart', 40, 200, 140, 120, { fill: { t: 'solid', c: '#ef4444' } }),
    S('r7', 'speech', 210, 200, 200, 130, { fill: { t: 'solid', c: '#e0e7ff' }, stroke: { c: '#6366f1', w: 3, dash: [8, 6] } }),
    S('r8', 'line', 440, 250, 220, 10, { stroke: { c: '#111827', w: 4 }, heads: { start: 'circle', end: 'bar' } }),
    S('r9', 'arrow', 440, 300, 220, 20, { stroke: { c: '#dc2626', w: 6 } }),
    S('r10', 'rect', 700, 200, 140, 130, { fill: { t: 'pattern', id: 'diagonal', c1: '#f59e0b', c2: '#fffbeb', scale: 1.5 }, blend: 'multiply', opacity: 0.9 }),
    S('r11', 'path', 870, 200, 160, 130, { d: 'M0 130 C40 0 120 0 160 130 Z', fill: { t: 'linear', angle: 0, stops: [{ o: 0, c: 'rgba(20,184,166,1)' }, { o: 1, c: 'rgba(20,184,166,0)' }] } }),
    { id: 'img1', type: 'image', asset: 'photo1', x: 40, y: 370, w: 300, h: 225, rot: -4, opacity: 1, radius: 28, crop: { x: 100, y: 75, w: 600, h: 450 }, shadow: { c: 'rgba(0,0,0,0.25)', x: 0, y: 12, blur: 24 } } as Obj,
    { id: 'img2', type: 'image', asset: 'photo1', x: 380, y: 370, w: 220, h: 220, rot: 0, opacity: 1, mask: { frame: 'circle' } } as Obj,
    { id: 'img3', type: 'image', asset: 'photo1', x: 640, y: 370, w: 180, h: 220, rot: 0, opacity: 1, mask: { frame: 'arch' }, filters: { grayscale: true }, flipX: true } as Obj,
    { id: 'ic1', type: 'icon', icon: 'tabler:moon-stars', x: 860, y: 380, w: 90, h: 90, rot: 0, opacity: 1, fill: { t: 'solid', c: '#7c3aed' } } as Obj,
    { id: 'ic2', type: 'icon', icon: 'mdi:heart-pulse', x: 960, y: 380, w: 90, h: 90, rot: 0, opacity: 1, fill: { t: 'linear', angle: 180, stops: [{ o: 0, c: '#fb7185' }, { o: 1, c: '#be123c' }] } } as Obj,
    { id: 'ic3', type: 'icon', icon: 'noto:red-heart', x: 860, y: 480, w: 60, h: 60, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000' } } as Obj,
    { id: 'qr1', type: 'qr', text: 'https://art.shobfree.com', x: 930, y: 490, w: 130, h: 130, rot: 0, opacity: 1, fg: '#111827', bg: '#ffffff', ecc: 'M', link: 'https://art.shobfree.com' } as Obj,
    T('t1', 'Hollow outline', 40, 630, 480, { font: 'inter', weight: 700, size: 64, hollow: true, stroke: { c: '#0f172a', w: 2 } }),
    T('t2', 'Neon glow', 540, 630, 480, { font: 'inter', weight: 700, size: 64, fill: { t: 'solid', c: '#fdf4ff' }, glow: { c: '#d946ef', blur: 18 } }),
    T('t3', 'Highlight বক্স', 40, 730, 480, { font: 'hind-siliguri', weight: 700, size: 52, fill: { t: 'solid', c: '#ffffff' }, bgBox: { c: '#2563eb', pad: 12, radius: 10 } }),
    T('t4', 'Outline + shadow', 540, 730, 500, { font: 'inter', weight: 700, size: 52, fill: { t: 'solid', c: '#facc15' }, stroke: { c: '#1f2937', w: 3 }, shadow: { c: 'rgba(0,0,0,0.35)', x: 4, y: 4, blur: 0 } }),
    {
      id: 't5', type: 'text', x: 40, y: 830, w: 460, h: 100, rot: 0, opacity: 1, font: 'inter', size: 30, weight: 400, align: 'left', lineH: 1.35, letterSp: 0,
      list: 'bullet', fill: { t: 'solid', c: '#374151' }, autoH: true,
      runs: [{ text: 'Rich ' }, { text: 'bold', weight: 700 }, { text: ' and ' }, { text: 'coloured', fill: '#dc2626', underline: true }, { text: '\nবাংলা তালিকা\nstruck ' }, { text: 'through', strike: true }],
    } as Obj,
    T('t6', 'curved text along an arc', 540, 840, 500, { font: 'inter', weight: 700, size: 40, curve: 60, align: 'center', fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#2563eb' }, { o: 1, c: '#db2777' }] } }),
    {
      id: 'grp1', type: 'group', x: 40, y: 960, w: 300, h: 80, rot: 0, opacity: 0.85,
      children: [S('gc1', 'rect', 40, 960, 300, 80, { radius: 40, fill: { t: 'solid', c: '#0f766e' } }), T('gc2', 'Grouped button', 50, 980, 280, { font: 'inter', size: 30, weight: 700, fill: { t: 'solid', c: '#fff' }, align: 'center' })],
    } as Obj,
    T('t7', 'Rotated 15° ঘোরানো', 600, 970, 420, { font: 'hind-siliguri', size: 40, rot: 15, weight: 700, fill: { t: 'solid', c: '#059669' } }),
  ];
  const d = base('features', 'Features', objs);
  d.pages[0]!.bg = { t: 'linear', angle: 180, stops: [{ o: 0, c: '#ffffff' }, { o: 1, c: '#f1f5f9' }] };
  return d;
}

/** A5 flyer at 300 dpi with an edge-to-edge background (for bleed/crop marks), two pages. */
export function printDoc(): DesignDoc {
  const w = 1748, h = 2480;
  const d = base('print', 'এ৫ ফ্লায়ার', [], w, h);
  d.size = { w, h, unit: 'mm', dpi: 300, presetId: 'a5' };
  d.pages = [
    {
      id: 'p1',
      bg: { t: 'linear', angle: 160, stops: [{ o: 0, c: '#0f766e' }, { o: 1, c: '#134e4a' }] },
      objects: [
        S('pr1', 'ellipse', 1100, -200, 900, 900, { fill: { t: 'solid', c: '#fde68a' }, opacity: 0.25 }),
        T('pt1', 'মেগা সেল', 120, 700, 1500, { font: 'hind-siliguri', weight: 700, size: 300, fill: { t: 'solid', c: '#ffffff' } }),
        T('pt2', 'সব পণ্যে ৫০% পর্যন্ত ছাড় — শুধু এই সপ্তাহে', 120, 1150, 1500, { font: 'noto-sans-bengali', size: 90, fill: { t: 'solid', c: '#ccfbf1' } }),
        S('pr2', 'rect', 0, 2200, w, 280, { fill: { t: 'solid', c: '#f59e0b' } }),
      ],
    },
    { id: 'p2', bg: { t: 'solid', c: '#ffffff' }, objects: [T('pt3', 'Page 2 — দ্বিতীয় পৃষ্ঠা', 120, 200, 1500, { font: 'inter', size: 120, weight: 700 })] },
  ];
  return d;
}

export const DOCS: Record<string, () => DesignDoc> = { sample: sampleDoc, bangla: banglaDoc, features: featuresDoc, print: printDoc };
