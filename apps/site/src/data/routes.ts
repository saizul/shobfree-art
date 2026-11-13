/** Every indexable path, grouped by sitemap section (English-only site since WP15). */
import { liveMakers } from '../lib/makers';
import { galleryPaths } from '../lib/gallery';

export type Section = 'pages' | 'makers' | 'library' | 'templates' | 'topics';
export interface RouteEntry { path: string; section: Section; priority: number; changefreq: 'weekly' | 'monthly' | 'yearly' }

export const ROUTES: RouteEntry[] = [
  { path: '/', section: 'pages', priority: 1.0, changefreq: 'weekly' },
  { path: '/free-canva-alternative/', section: 'pages', priority: 0.8, changefreq: 'monthly' },
  // WP23: open PDF / SVG / PowerPoint files as editable designs
  { path: '/pdf-editor/', section: 'pages', priority: 0.8, changefreq: 'monthly' },
  { path: '/svg-editor/', section: 'pages', priority: 0.8, changefreq: 'monthly' },
  { path: '/pptx-editor/', section: 'pages', priority: 0.8, changefreq: 'monthly' },
  { path: '/about/', section: 'pages', priority: 0.4, changefreq: 'yearly' },
  { path: '/privacy/', section: 'pages', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms/', section: 'pages', priority: 0.3, changefreq: 'yearly' },
  { path: '/licenses/', section: 'pages', priority: 0.3, changefreq: 'monthly' },
  ...liveMakers().map((m) => ({ path: `/${m.slug}/`, section: 'makers' as const, priority: 0.9, changefreq: 'monthly' as const })),
  { path: '/fonts/', section: 'library', priority: 0.6, changefreq: 'monthly' },
  { path: '/icons/', section: 'library', priority: 0.6, changefreq: 'monthly' },
  // Templates gallery: /templates/, /templates/page/N/, /templates/<cat>/ (+ /page/N/), built from the templates index.
  ...galleryPaths().map((path) => ({
    path,
    section: path.startsWith('/templates/topic/') ? ('topics' as const) : ('templates' as const),
    priority: path === '/templates/' ? 0.8 : path.includes('/page/') ? 0.4 : 0.7,
    changefreq: 'weekly' as const,
  })),
];

export const SECTIONS: Section[] = ['pages', 'makers', 'library', 'templates', 'topics'];
