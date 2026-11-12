export type Lang = 'en' | 'bn';
export const LANGS: Lang[] = ['en', 'bn'];
export const SITE = 'https://art.shobfree.com';
export const BRAND = 'ShobFree Art';

/** Path of a page in a given language. `path` is the English path, e.g. '/poster-maker/'. */
export function localePath(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return lang === 'bn' ? (p === '/' ? '/bn/' : `/bn${p}`) : p;
}

/** English path for any (en or bn) path. */
export function basePath(path: string): string {
  if (path === '/bn' || path === '/bn/') return '/';
  return path.startsWith('/bn/') ? path.slice(3) : path;
}

/** Same page in the other language (the shared 404 page switches to the other home). */
export function switchPath(path: string, to: Lang): string {
  const en = basePath(path);
  return /^\/404/.test(en) ? localePath(to, '/') : localePath(to, en);
}

export function langOf(path: string): Lang {
  return path === '/bn' || path.startsWith('/bn/') ? 'bn' : 'en';
}

export function editorHref(lang: Lang, params?: Record<string, string>): string {
  const q = params ? `?${new URLSearchParams(params).toString()}` : '';
  return `${localePath(lang, '/editor/')}${q}`;
}

/** Bangla digits for display numbers. */
export function num(lang: Lang, n: number | string): string {
  const s = String(n);
  if (lang === 'en') return s;
  return s.replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]!);
}

export const UI = {
  en: {
    skip: 'Skip to content',
    openEditor: 'Open the editor',
    startDesigning: 'Start designing — free',
    templates: 'Templates',
    fonts: 'Fonts',
    icons: 'Icons',
    about: 'About',
    menu: 'Menu',
    home: 'Home',
    makers: 'Design makers',
    site: 'ShobFree Art',
    legal: 'Legal & credits',
    privacy: 'Privacy',
    terms: 'Terms',
    licenses: 'Licences & credits',
    canva: 'Free Canva alternative',
    langName: 'বাংলা',
    langLabel: 'পড়ুন বাংলায়',
    footerNote: 'Free online design editor. No sign-up, no watermark. Your designs stay in your browser.',
    family: 'A ShobFree project',
    faq: 'Frequently asked questions',
    breadcrumb: 'Breadcrumb',
  },
  bn: {
    skip: 'মূল লেখায় যান',
    openEditor: 'এডিটর খুলুন',
    startDesigning: 'ডিজাইন শুরু করুন — ফ্রি',
    templates: 'টেমপ্লেট',
    fonts: 'ফন্ট',
    icons: 'আইকন',
    about: 'আমাদের কথা',
    menu: 'মেনু',
    home: 'হোম',
    makers: 'ডিজাইন মেকার',
    site: 'ShobFree Art',
    legal: 'নীতিমালা ও কৃতজ্ঞতা',
    privacy: 'গোপনীয়তা',
    terms: 'শর্তাবলি',
    licenses: 'লাইসেন্স ও কৃতজ্ঞতা',
    canva: 'ফ্রি Canva বিকল্প',
    langName: 'English',
    langLabel: 'Read in English',
    footerNote: 'ফ্রি অনলাইন ডিজাইন এডিটর। সাইন-আপ নেই, ওয়াটারমার্ক নেই। আপনার ডিজাইন থাকে আপনার ব্রাউজারেই।',
    family: 'ShobFree-এর একটি উদ্যোগ',
    faq: 'সচরাচর জিজ্ঞাসা',
    breadcrumb: 'ব্রেডক্রাম্ব',
  },
} as const;
