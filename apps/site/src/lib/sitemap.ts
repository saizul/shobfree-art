import { ROUTES, type Section } from '../data/routes';
import { abs } from './seo';

const today = new Date().toISOString().slice(0, 10);
const xml = (body: string) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });

/** Section sitemap (English only since WP15: no hreflang alternates). */
export function sectionSitemap(section: Section): Response {
  const urls = ROUTES.filter((r) => r.section === section).map((r) =>
    `  <url>\n    <loc>${abs(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
  );
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`);
}

export function sitemapIndex(sections: Section[]): Response {
  const items = sections.map((s) => `  <sitemap>\n    <loc>${abs(`/sitemap-${s}.xml`)}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`).join('\n');
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`);
}
