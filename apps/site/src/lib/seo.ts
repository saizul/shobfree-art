import { BRAND, SITE, UI, localePath, type Lang } from './i18n';

export interface Crumb { name: string; path: string }
export interface FaqItem { q: string; a: string }

export const abs = (path: string) => new URL(path, SITE).toString();

/** OG image file name for a path: '/' -> home, '/bn/poster-maker/' -> bn-poster-maker */
export function ogSlug(path: string): string {
  const s = path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  if (s === '') return 'home';
  if (s === 'bn') return 'bn-home';
  return s;
}

export function webApplication(lang: Lang, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: BRAND,
    url: abs(localePath(lang, '/')),
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any (runs in a modern web browser)',
    browserRequirements: 'Requires JavaScript and a modern browser',
    inLanguage: 'en',
    description,
    creator: DEVELOPER,
    author: DEVELOPER,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

/** The developer (shown subtly in the footer and on /about/). */
export const DEVELOPER = {
  '@type': 'Person',
  name: 'Saizul Amin',
  url: 'https://www.saizul.com',
  image: `${SITE}/brand/saizul-amin.webp`,
  jobTitle: 'Developer',
};

export function itemList(name: string, items: { name: string; url: string; image: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url), image: abs(it.image) })),
  };
}

export function faqPage(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbList(lang: Lang, crumbs: Crumb[]) {
  const all: Crumb[] = [{ name: UI[lang].home, path: localePath(lang, '/') }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}
