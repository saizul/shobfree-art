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
    inLanguage: ['en', 'bn'],
    description,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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
