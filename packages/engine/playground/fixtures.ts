import type { DesignDoc, IconData, Obj } from '@art/schema';
import sample from '@art/schema/samples/sample-doc.json';

/* ---------------- fonts (self-hosted @fontsource files, dev only) ---------------- */

const files = import.meta.glob('../../../node_modules/@fontsource/{noto-sans-bengali,hind-siliguri,inter}/files/*-{latin,bengali}-{400,500,700}-normal.woff2', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const RANGES: Record<string, string> = {
  latin:
    'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  bengali: 'U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0, U+1CD2, U+1CD5-1CD6, U+1CD8, U+1CE1, U+1CEA, U+1CED, U+1CF2, U+1CF5-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1',
};

const registered = new Map<string, Promise<void>>();

/** Mimics @art/assets-client loadFont: registers FontFace(familyId) per subset (latin first, bengali last). */
export function loadFont(id: string, weight: number, italic: boolean, sample: string): Promise<void> {
  const avail = [400, 500, 700].filter((w) => Object.keys(files).some((k) => k.includes(`/${id}/files/${id}-latin-${w}-`)));
  const w = avail.reduce((b, x) => (Math.abs(x - weight) < Math.abs(b - weight) ? x : b), avail[0] ?? 400);
  const key = `${id}|${w}`;
  let p = registered.get(key);
  if (!p) {
    const faces: FontFace[] = [];
    for (const subset of ['latin', 'bengali']) {
      const url = Object.entries(files).find(([k]) => k.includes(`/${id}/files/${id}-${subset}-${w}-normal.woff2`))?.[1];
      if (!url) continue;
      const f = new FontFace(id, `url(${url}) format("woff2")`, { weight: String(weight === w ? w : w), style: 'normal', unicodeRange: RANGES[subset] });
      document.fonts.add(f);
      faces.push(f);
    }
    p = Promise.all(faces.map((f) => f.load())).then(() => undefined);
    registered.set(key, p);
  }
  void italic;
  return p.then(() => document.fonts.load(`${w} 40px "${id}"`, sample || 'A')).then(() => undefined);
}

/* ---------------- icons (own drawings for the playground) ---------------- */

const ICONS: Record<string, IconData> = {
  'tabler:moon-stars': {
    w: 24,
    h: 24,
    mode: 'stroke',
    body: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9a7 7 0 0 1-9-9z"/><path d="M17 3.5l.7 1.6l1.6.7l-1.6.7l-.7 1.6l-.7-1.6l-1.6-.7l1.6-.7z"/><path d="M20.5 9.5l.4.9l.9.4l-.9.4l-.4.9l-.4-.9l-.9-.4l.9-.4z"/></g>',
  },
  'demo:heart': { w: 24, h: 24, mode: 'fill', body: '<path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.7 1.2 5.3 3c1.6-1.8 3.2-3 5.3-3c3.7 0 5.8 3.8 4.3 7.3C19.5 16.4 12 21 12 21z"/>' },
  'demo:badge': { w: 24, h: 24, mode: 'fill', body: '<circle cx="12" cy="12" r="10"/><rect x="7" y="11" width="10" height="2" rx="1" fill="#fff" style="fill:none"/>' },
  // full-colour icons (like noto / flag sets): explicit colours, one simple, one with a gradient (complex)
  'demo:tricolour': { w: 30, h: 20, mode: 'fill', body: '<path fill="#16a34a" d="M0 0h10v20H0z"/><path fill="#ffffff" d="M10 0h10v20H10z"/><path fill="#dc2626" d="M20 0h10v20H20z"/><circle cx="15" cy="10" r="3" fill="currentColor"/>' },
  'demo:sun': {
    w: 32,
    h: 32,
    mode: 'fill',
    body: '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#facc15"/><stop offset="1" stop-color="#f97316"/></linearGradient></defs><circle cx="16" cy="16" r="14" fill="url(#g1)"/><circle cx="11" cy="13" r="2" fill="#1f2937"/><circle cx="21" cy="13" r="2" fill="#1f2937"/>',
  },
};

export async function loadIcon(ref: string): Promise<IconData> {
  const d = ICONS[ref];
  if (!d) throw new Error('unknown icon ' + ref);
  return d;
}

/* ---------------- assets: a generated "photo" ---------------- */

let photo: Promise<ImageBitmap> | undefined;
function makePhoto(): Promise<ImageBitmap> {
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
  x.fillStyle = '#166534';
  x.fillRect(120, 470, 18, 80);
  x.beginPath();
  x.arc(129, 450, 45, 0, Math.PI * 2);
  x.fill();
  return createImageBitmap(c);
}

export async function loadAsset(a: { id: string; dataUrl?: string; url?: string }): Promise<ImageBitmap | HTMLImageElement> {
  if (a.dataUrl || a.url) {
    const img = new Image();
    img.src = (a.dataUrl ?? a.url)!;
    await img.decode();
    return img;
  }
  return (photo ??= makePhoto());
}

/* ---------------- documents ---------------- */

export const BANGLA_TEST = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';

const base = (id: string, objects: Obj[], w = 1080, h = 1080): DesignDoc => ({
  v: 1,
  id,
  name: id,
  createdAt: 0,
  updatedAt: 0,
  size: { w, h, unit: 'px', dpi: 96 },
  assets: { photo1: { id: 'photo1', mime: 'image/png', w: 800, h: 600 } },
  pages: [{ id: 'pg1', bg: { t: 'solid', c: '#ffffff' }, objects }],
});

const T = (id: string, text: string, x: number, y: number, w: number, extra: Record<string, unknown> = {}): Obj =>
  ({
    id, type: 'text', x, y, w, h: 50, rot: 0, opacity: 1, runs: [{ text }], font: 'noto-sans-bengali', size: 40, weight: 400,
    align: 'left', lineH: 1.3, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true, ...extra,
  }) as Obj;

const S = (id: string, shape: string, x: number, y: number, w: number, h: number, extra: Record<string, unknown> = {}): Obj =>
  ({ id, type: 'shape', shape, x, y, w, h, rot: 0, opacity: 1, fill: { t: 'solid', c: '#8b5cf6' }, ...extra }) as Obj;

export function sampleDoc(): DesignDoc {
  return structuredClone(sample) as DesignDoc;
}

export function banglaDoc(): DesignDoc {
  return base('bangla', [
    T('b1', BANGLA_TEST, 40, 40, 1000, { size: 64, font: 'noto-sans-bengali' }),
    T('b2', BANGLA_TEST, 40, 200, 1000, { size: 64, font: 'hind-siliguri' }),
    T('b3', BANGLA_TEST, 40, 360, 1000, { size: 64, font: 'noto-sans-bengali', weight: 700, letterSp: 0.1 }),
    T('b4', 'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।', 40, 520, 1000, { size: 44, font: 'hind-siliguri', align: 'justify' }),
    T('b5', 'শুভ জন্মদিন ক্ষ্ম', 140, 760, 800, { size: 72, font: 'hind-siliguri', weight: 700, curve: 45, align: 'center', fill: { t: 'solid', c: '#7c3aed' } }),
  ]);
}

export function featuresDoc(): DesignDoc {
  const objs: Obj[] = [
    S('r1', 'rect', 40, 40, 200, 120, { radius: 24, fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#f472b6' }, { o: 1, c: '#8b5cf6' }] }, shadow: { c: 'rgba(0,0,0,0.3)', x: 0, y: 10, blur: 20 } }),
    S('r2', 'ellipse', 280, 40, 160, 120, { fill: { t: 'radial', cx: 0.35, cy: 0.35, r: 0.7, stops: [{ o: 0, c: '#fef08a' }, { o: 1, c: '#f97316' }] } }),
    S('r3', 'tri', 480, 40, 140, 120, { fill: { t: 'solid', c: '#10b981' }, radius: 10 }),
    S('r4', 'star', 660, 30, 140, 140, { points: 5, innerRatio: 0.45, fill: { t: 'solid', c: '#facc15' }, stroke: { c: '#a16207', w: 4, join: 'round' } }),
    S('r5', 'poly', 840, 40, 140, 120, { points: 6, fill: { t: 'pattern', id: 'dots', c1: '#0ea5e9', c2: '#e0f2fe', scale: 1 } }),
    S('r6', 'heart', 40, 200, 140, 120, { fill: { t: 'solid', c: '#ef4444' } }),
    S('r7', 'speech', 210, 200, 200, 130, { fill: { t: 'solid', c: '#e0e7ff' }, stroke: { c: '#6366f1', w: 3, dash: [8, 6] } }),
    S('r8', 'line', 440, 250, 220, 10, { stroke: { c: '#111827', w: 4 }, heads: { start: 'circle', end: 'bar' } }),
    S('r9', 'arrow', 440, 300, 220, 20, { stroke: { c: '#dc2626', w: 6 } }),
    S('r10', 'rect', 700, 200, 140, 130, { fill: { t: 'pattern', id: 'diagonal', c1: '#f59e0b', c2: '#fffbeb', scale: 1.5 }, blend: 'multiply', opacity: 0.9 }),
    S('r11', 'path', 870, 200, 160, 130, { d: 'M0 130 C40 0 120 0 160 130 Z', fill: { t: 'solid', c: '#14b8a6' } }),
    {
      id: 'img1', type: 'image', asset: 'photo1', x: 40, y: 370, w: 300, h: 225, rot: -4, opacity: 1, radius: 28,
      crop: { x: 100, y: 75, w: 600, h: 450 }, filters: { saturation: 0.3, contrast: 0.1 }, shadow: { c: 'rgba(0,0,0,0.25)', x: 0, y: 12, blur: 24 },
    } as Obj,
    { id: 'img2', type: 'image', asset: 'photo1', x: 380, y: 370, w: 220, h: 220, rot: 0, opacity: 1, mask: { frame: 'circle' }, filters: { preset: 'vintage', presetAmount: 1, vignette: 0.5 }, stroke: { c: '#fff', w: 0 } } as Obj,
    { id: 'img3', type: 'image', asset: 'photo1', x: 640, y: 370, w: 180, h: 220, rot: 0, opacity: 1, mask: { frame: 'arch' }, filters: { grayscale: true }, flipX: true } as Obj,
    { id: 'ic1', type: 'icon', icon: 'tabler:moon-stars', x: 860, y: 380, w: 90, h: 90, rot: 0, opacity: 1, fill: { t: 'solid', c: '#7c3aed' } } as Obj,
    { id: 'ic2', type: 'icon', icon: 'demo:heart', x: 960, y: 380, w: 90, h: 90, rot: 0, opacity: 1, fill: { t: 'linear', angle: 180, stops: [{ o: 0, c: '#fb7185' }, { o: 1, c: '#be123c' }] } } as Obj,
    { id: 'qr1', type: 'qr', text: 'https://art.shobfree.com', x: 880, y: 490, w: 150, h: 150, rot: 0, opacity: 1, fg: '#111827', bg: '#ffffff', ecc: 'M' } as Obj,
    T('t1', 'Hollow outline', 40, 630, 480, { font: 'inter', weight: 700, size: 64, hollow: true, stroke: { c: '#0f172a', w: 2 } }),
    T('t2', 'Neon glow', 540, 630, 480, { font: 'inter', weight: 700, size: 64, fill: { t: 'solid', c: '#fdf4ff' }, glow: { c: '#d946ef', blur: 18 } }),
    T('t3', 'Highlight বক্স', 40, 730, 480, { font: 'hind-siliguri', weight: 700, size: 52, fill: { t: 'solid', c: '#ffffff' }, bgBox: { c: '#2563eb', pad: 12, radius: 10 } }),
    T('t4', 'Outline + shadow', 540, 730, 500, { font: 'inter', weight: 700, size: 52, fill: { t: 'solid', c: '#facc15' }, stroke: { c: '#1f2937', w: 3 }, shadow: { c: 'rgba(0,0,0,0.35)', x: 4, y: 4, blur: 0 } }),
    {
      id: 't5', type: 'text', x: 40, y: 830, w: 460, h: 100, rot: 0, opacity: 1, font: 'inter', size: 30, weight: 400, align: 'left', lineH: 1.35, letterSp: 0,
      list: 'bullet', fill: { t: 'solid', c: '#374151' }, autoH: true,
      runs: [{ text: 'Rich ' }, { text: 'bold', weight: 700 }, { text: ' and ' }, { text: 'coloured', fill: '#dc2626', underline: true }, { text: '\nবাংলা তালিকা\nUPPER via ' }, { text: 'transform', strike: true }],
    } as Obj,
    T('t6', 'curved text along an arc', 540, 840, 500, { font: 'inter', weight: 700, size: 40, curve: 60, align: 'center', fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#2563eb' }, { o: 1, c: '#db2777' }] } }),
    {
      id: 'grp1', type: 'group', x: 40, y: 960, w: 300, h: 80, rot: 0, opacity: 0.85,
      children: [S('gc1', 'rect', 40, 960, 300, 80, { radius: 40, fill: { t: 'solid', c: '#0f766e' } }), T('gc2', 'Grouped button', 50, 980, 280, { font: 'inter', size: 30, weight: 700, fill: { t: 'solid', c: '#fff' }, align: 'center' })],
    } as Obj,
    T('t7', 'Rotated 15°', 600, 970, 360, { font: 'inter', size: 40, rot: 15, weight: 700, fill: { t: 'solid', c: '#059669' } }),
  ];
  const d = base('features', objs);
  d.pages[0]!.bg = { t: 'linear', angle: 180, stops: [{ o: 0, c: '#ffffff' }, { o: 1, c: '#f1f5f9' }] };
  return d;
}

/** WP11 polish features: crop, group edit, equal spacing, colour icons, curved gradient text. */
export function polishDoc(): DesignDoc {
  const objs: Obj[] = [
    { id: 'img1', type: 'image', asset: 'photo1', x: 80, y: 80, w: 400, h: 300, rot: 0, opacity: 1, radius: 16, crop: { x: 100, y: 75, w: 600, h: 450 } } as Obj,
    { id: 'img2', type: 'image', asset: 'photo1', x: 880, y: 80, w: 160, h: 160, rot: 0, opacity: 1, mask: { frame: 'circle' }, crop: { x: 300, y: 100, w: 400, h: 400 } } as Obj,
    {
      id: 'grp', type: 'group', x: 540, y: 80, w: 300, h: 220, rot: 0, opacity: 1,
      children: [
        S('g-bg', 'rect', 540, 80, 300, 220, { radius: 20, fill: { t: 'solid', c: '#ede9fe' } }),
        S('g-dot', 'ellipse', 570, 110, 80, 80, { fill: { t: 'solid', c: '#7c3aed' } }),
        T('g-txt', 'গ্রুপ Group', 570, 210, 250, { font: 'hind-siliguri', size: 44, weight: 700, fill: { t: 'solid', c: '#4c1d95' } }),
      ],
    } as Obj,
    S('s1', 'rect', 80, 480, 120, 100, { fill: { t: 'solid', c: '#38bdf8' } }),
    S('s2', 'rect', 280, 480, 120, 100, { fill: { t: 'solid', c: '#34d399' } }),
    S('s3', 'rect', 600, 500, 120, 100, { fill: { t: 'solid', c: '#fb923c' } }),
    { id: 'ic-flag', type: 'icon', icon: 'demo:tricolour', x: 80, y: 700, w: 240, h: 160, rot: 0, opacity: 1, fill: { t: 'solid', c: '#1d4ed8' } } as Obj,
    { id: 'ic-sun', type: 'icon', icon: 'demo:sun', x: 360, y: 700, w: 160, h: 160, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000000' } } as Obj,
    T('curv', 'GRADIENT ARC', 560, 700, 460, {
      font: 'inter', weight: 700, size: 64, curve: 50, align: 'center',
      fill: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#ff0000' }, { o: 1, c: '#0000ff' }] },
    }),
  ];
  return base('polish', objs);
}

/** 500 mixed objects for the drag performance check. */
export function perfDoc(n = 500): DesignDoc {
  const objs: Obj[] = [];
  const cols = 25;
  const kinds = ['rect', 'ellipse', 'star', 'tri', 'poly'];
  for (let i = 0; i < n; i++) {
    const x = 20 + (i % cols) * 42,
      y = 20 + Math.floor(i / cols) * 52;
    if (i % 5 === 4)
      objs.push(T(`p${i}`, i % 2 ? 'টেক্সট' : 'Text', x, y, 40, { size: 12, font: i % 2 ? 'hind-siliguri' : 'inter' }));
    else
      objs.push(
        S(`p${i}`, kinds[i % kinds.length]!, x, y, 36, 36, {
          fill: { t: 'solid', c: `hsl(${(i * 37) % 360} 70% 55%)` },
          rot: (i * 7) % 45,
          ...(i % 3 === 0 ? { shadow: { c: 'rgba(0,0,0,0.2)', x: 0, y: 2, blur: 4 } } : {}),
        }),
      );
  }
  return base('perf', objs);
}
