/** Header mega-menu model (build time): Templates (taxonomy groups), Create (blank sizes), Help. */
import { PRESETS, TAXONOMY, presetById } from '@art/schema';
import { galleryCategories, allTemplates } from './gallery';
import { editorHref, localePath, num, type Lang } from './i18n';

export interface NavLink { href: string; label: string; meta?: string; ar?: number }
export interface NavColumn { title: string; links: NavLink[] }

export function templateColumns(lang: Lang): NavColumn[] {
  const live = new Map(galleryCategories().map((c) => [c.id, c]));
  return TAXONOMY.map((g) => ({
    title: g.name[lang],
    links: g.categories.filter((c) => live.has(c.id)).map((c) => {
      const p = presetById(c.presets[0] ?? '');
      return { href: localePath(lang, `/templates/${c.id}/`), label: c.name[lang], meta: num(lang, live.get(c.id)!.count), ar: p ? p.w / p.h : 1 };
    }),
  })).filter((col) => col.links.length > 0);
}

export const templateTotal = () => allTemplates().length;

const GROUPS: { id: string; en: string; bn: string }[] = [
  { id: 'social', en: 'Social media', bn: 'সোশ্যাল মিডিয়া' },
  { id: 'video', en: 'Video & screen', bn: 'ভিডিও ও স্ক্রিন' },
  { id: 'print', en: 'Print', bn: 'প্রিন্ট' },
  { id: 'document', en: 'Documents', bn: 'ডকুমেন্ট' },
];

export function createColumns(lang: Lang): NavColumn[] {
  const pick = (groups: string[]) => PRESETS.filter((p) => groups.includes(p.group)).slice(0, 7);
  return GROUPS.map((g) => ({
    title: g[lang],
    links: pick(g.id === 'video' ? ['video', 'screen'] : [g.id]).map((p) => ({
      href: editorHref(lang, { size: p.id }),
      label: p.name[lang],
      meta: lang === 'bn' ? num('bn', p.display ?? `${p.w} × ${p.h}`) : p.display ?? `${p.w} × ${p.h}`,
      ar: p.w / p.h,
    })),
  })).filter((c) => c.links.length);
}

export function helpLinks(lang: Lang): NavLink[] {
  const bn = lang === 'bn';
  return [
    { href: localePath(lang, '/about/'), label: bn ? 'আমাদের কথা' : 'About ShobFree Art', meta: bn ? 'কেন আর কীভাবে বানানো' : 'Why and how it is made' },
    { href: `${localePath(lang, '/')}#faq-h`, label: bn ? 'সচরাচর জিজ্ঞাসা' : 'FAQ', meta: bn ? 'ফ্রি, সেভ, ফোন, বাণিজ্যিক ব্যবহার' : 'Free, saving, phones, commercial use' },
    { href: localePath(lang, '/privacy/'), label: bn ? 'গোপনীয়তা' : 'Privacy', meta: bn ? 'কিছুই আপলোড হয় না' : 'Nothing is uploaded' },
    { href: localePath(lang, '/licenses/'), label: bn ? 'লাইসেন্স ও কৃতজ্ঞতা' : 'Licences & credits', meta: bn ? 'ফন্ট, আইকন, ছবি' : 'Fonts, icons, photos' },
    { href: localePath(lang, '/fonts/'), label: bn ? 'ফন্ট' : 'Fonts', meta: bn ? 'বাংলা ও ইংরেজি' : 'Bangla and Latin' },
    { href: localePath(lang, '/icons/'), label: bn ? 'আইকন' : 'Icons', meta: bn ? 'ওপেন-লাইসেন্স আইকন সেট' : 'Open-licence icon sets' },
    { href: localePath(lang, '/free-canva-alternative/'), label: bn ? 'ফ্রি Canva বিকল্প' : 'Free Canva alternative', meta: bn ? 'সৎ তুলনা' : 'An honest comparison' },
  ];
}
