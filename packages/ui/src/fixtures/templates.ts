import { newDoc, uid, type Fill, type Obj, type TemplateCategory, type TemplateFile, type TemplateMeta, type TextObj } from '@art/schema';

/** A handful of original fixture templates (built in code) until WP5's template index exists. */
const solid = (c: string): Fill => ({ t: 'solid', c });
const lin = (angle: number, a: string, b: string): Fill => ({ t: 'linear', angle, stops: [{ o: 0, c: a }, { o: 1, c: b }] });
const base = { rot: 0, opacity: 1 };
const text = (x: number, y: number, w: number, s: string, font: string, size: number, weight: number, c: string, extra: Partial<TextObj> = {}): Obj => ({
  id: uid(), type: 'text', x, y, w, h: size * 1.2, ...base, runs: [{ text: s }], font, size, weight, align: 'left', lineH: 1.2, letterSp: 0, fill: solid(c), autoH: true, ...extra,
});
const rect = (x: number, y: number, w: number, h: number, fill: Fill, radius = 0, extra: Partial<Obj> = {}): Obj =>
  ({ id: uid(), type: 'shape', shape: 'rect', x, y, w, h, ...base, radius, fill, ...extra }) as Obj;
const ell = (x: number, y: number, w: number, h: number, fill: Fill, opacity = 1): Obj => ({ id: uid(), type: 'shape', shape: 'ellipse', x, y, w, h, rot: 0, opacity, fill });
const icon = (x: number, y: number, s: number, ref: string, c: string): Obj => ({ id: uid(), type: 'icon', icon: ref, x, y, w: s, h: s, ...base, fill: solid(c) });

interface Def { id: string; cat: string; preset: string; title: { en: string; bn?: string }; tags: string[]; locale: 'en' | 'bn' | 'both'; bg: Fill; objs: () => Obj[] }

const DEFS: Def[] = [
  { id: 'fx-sale-01', cat: 'facebook-post', preset: 'fb-post', title: { en: 'Mega sale post', bn: 'মেগা সেল পোস্ট' }, tags: ['sale', 'offer'], locale: 'en', bg: solid('#fff7ed'),
    objs: () => [ell(620, -160, 620, 620, solid('#fb923c'), 0.9), rect(80, 640, 420, 110, solid('#111827'), 55),
      text(80, 240, 900, 'MEGA\nSALE', 'bebas-neue', 220, 400, '#111827', { lineH: 0.95 }), text(80, 660, 420, 'UP TO 50% OFF', 'poppins', 40, 700, '#ffffff', { align: 'center' }),
      text(80, 860, 900, 'This weekend only · shop.example', 'inter', 32, 500, '#9a3412'), icon(820, 120, 140, 'fx:tag', '#ffffff')] },
  { id: 'fx-eid-01', cat: 'facebook-post', preset: 'fb-post', title: { en: 'Eid greeting', bn: 'ঈদ শুভেচ্ছা' }, tags: ['eid', 'festival'], locale: 'bn', bg: lin(160, '#064e3b', '#0f766e'),
    objs: () => [ell(640, 80, 360, 360, solid('#fde68a'), 0.18), icon(720, 150, 220, 'fx:moon-star', '#fde68a'),
      text(90, 470, 900, 'ঈদ মোবারক', 'hind-siliguri', 150, 700, '#ffffff'), text(90, 680, 820, 'আপনার ও আপনার পরিবারের জন্য রইল আন্তরিক শুভেচ্ছা।', 'noto-sans-bengali', 44, 400, '#ccfbf1', { lineH: 1.45 })] },
  { id: 'fx-open-01', cat: 'facebook-post', preset: 'fb-post', title: { en: 'Grand opening', bn: 'শুভ উদ্বোধন' }, tags: ['opening', 'shop'], locale: 'en', bg: solid('#eef2ff'),
    objs: () => [rect(60, 60, 960, 960, solid('#ffffff'), 32, { stroke: { c: '#4f46e5', w: 6 } } as Partial<Obj>), icon(460, 160, 160, 'fx:sparkles', '#4f46e5'),
      text(120, 380, 840, 'Grand Opening', 'playfair-display', 120, 700, '#1e1b4b', { align: 'center' }), text(120, 560, 840, 'Join us on Friday, 10 AM', 'inter', 44, 500, '#4338ca', { align: 'center' }),
      rect(390, 720, 300, 90, solid('#4f46e5'), 45), text(390, 742, 300, 'RSVP', 'poppins', 40, 700, '#ffffff', { align: 'center', letterSp: 0.1 })] },
  { id: 'fx-noboborsho-01', cat: 'facebook-post', preset: 'fb-post', title: { en: 'Bangla new year', bn: 'শুভ নববর্ষ' }, tags: ['boishakh', 'festival'], locale: 'bn', bg: solid('#fef2f2'),
    objs: () => [rect(0, 0, 1080, 300, solid('#dc2626')), rect(0, 300, 1080, 24, solid('#fbbf24')), icon(80, 70, 160, 'fx:sun', '#fde68a'),
      text(80, 420, 920, 'শুভ নববর্ষ ১৪৩৩', 'galada', 120, 400, '#991b1b'), text(80, 640, 900, 'নতুন বছর বয়ে আনুক আনন্দ ও সমৃদ্ধি', 'hind-siliguri', 48, 500, '#7f1d1d')] },
  { id: 'fx-yt-01', cat: 'youtube-thumbnail', preset: 'yt-thumb', title: { en: 'Top 10 tips thumbnail', bn: 'সেরা ১০ টিপস থাম্বনেইল' }, tags: ['youtube', 'tips'], locale: 'en', bg: solid('#facc15'),
    objs: () => [rect(700, 0, 580, 720, solid('#111827')), text(60, 120, 640, 'TOP 10', 'anton', 190, 400, '#111827'), text(60, 360, 620, 'design tips you need', 'poppins', 64, 700, '#111827'),
      icon(860, 200, 320, 'fx:bulb', '#facc15')] },
  { id: 'fx-yt-02', cat: 'youtube-thumbnail', preset: 'yt-thumb', title: { en: 'Recipe thumbnail', bn: 'রান্নার রেসিপি' }, tags: ['food', 'recipe'], locale: 'bn', bg: lin(120, '#7c2d12', '#ea580c'),
    objs: () => [ell(760, 120, 460, 460, solid('#fed7aa'), 0.25), icon(860, 220, 260, 'fx:coffee', '#ffffff'), text(70, 170, 700, 'সহজ রেসিপি', 'baloo-da-2', 130, 700, '#ffffff'),
      rect(70, 430, 420, 90, solid('#ffffff'), 16), text(90, 448, 380, '১০ মিনিটে তৈরি', 'hind-siliguri', 48, 700, '#9a3412')] },
  { id: 'fx-story-01', cat: 'instagram-story', preset: 'story', title: { en: 'New arrival story', bn: 'নতুন কালেকশন স্টোরি' }, tags: ['fashion', 'story'], locale: 'en', bg: lin(180, '#fdf2f8', '#fbcfe8'),
    objs: () => [ell(-200, 1300, 900, 900, solid('#f472b6'), 0.35), text(100, 420, 880, 'NEW\nARRIVALS', 'bebas-neue', 230, 400, '#831843', { lineH: 0.95 }),
      text(100, 950, 860, 'Fresh styles for the season. Swipe up to see the full collection.', 'inter', 52, 400, '#9d174d', { lineH: 1.4 }), icon(100, 200, 140, 'fx:bag', '#831843')] },
  { id: 'fx-invite-01', cat: 'invitation', preset: 'invitation-5x7', title: { en: 'Wedding invitation', bn: 'বিয়ের আমন্ত্রণ' }, tags: ['wedding', 'invite'], locale: 'both', bg: solid('#fffbeb'),
    objs: () => [rect(70, 70, 1360, 1960, solid('#fffbeb'), 0, { stroke: { c: '#b45309', w: 6 } } as Partial<Obj>), icon(650, 220, 200, 'fx:flower', '#b45309'),
      text(150, 560, 1200, 'You are invited', 'great-vibes', 170, 400, '#78350f', { align: 'center' }), text(150, 860, 1200, 'আপনি সাদরে আমন্ত্রিত', 'tiro-bangla', 90, 400, '#92400e', { align: 'center' }),
      text(150, 1200, 1200, 'Saturday · 20 December · 7 PM', 'playfair-display', 64, 400, '#78350f', { align: 'center' })] },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  { id: 'facebook-post', name: { en: 'Facebook post', bn: 'ফেসবুক পোস্ট' }, presetId: 'fb-post', index: 'fixture', count: 4 },
  { id: 'youtube-thumbnail', name: { en: 'YouTube thumbnail', bn: 'ইউটিউব থাম্বনেইল' }, presetId: 'yt-thumb', index: 'fixture', count: 2 },
  { id: 'instagram-story', name: { en: 'Story', bn: 'স্টোরি' }, presetId: 'story', index: 'fixture', count: 1 },
  { id: 'invitation', name: { en: 'Invitation', bn: 'আমন্ত্রণপত্র' }, presetId: 'invitation-5x7', index: 'fixture', count: 1 },
];

const files = new Map<string, TemplateFile>();
function build(d: Def): TemplateFile {
  let f = files.get(d.id);
  if (f) return f;
  const doc = newDoc({ presetId: d.preset, name: d.title.en });
  doc.pages[0]!.bg = d.bg;
  doc.pages[0]!.objects = d.objs();
  doc.meta = { templateId: d.id, locale: d.locale === 'bn' ? 'bn' : 'en' };
  f = { id: d.id, title: d.title, category: d.cat, size: { w: doc.size.w, h: doc.size.h, presetId: d.preset }, tags: d.tags, locale: d.locale, fonts: [], pages: 1, palette: [], doc };
  files.set(d.id, f);
  return f;
}

export const TEMPLATE_METAS: TemplateMeta[] = DEFS.map((d) => {
  const f = build(d);
  return { id: d.id, title: d.title, category: d.cat, size: f.size, tags: d.tags, locale: d.locale, thumb: '', src: 'fixture:' + d.id, fonts: [], pages: 1 };
});

export const fixtureTemplate = (id: string) => {
  const d = DEFS.find((x) => x.id === id);
  return d ? build(d) : undefined;
};
