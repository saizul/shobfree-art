import { ROUTES, type Section } from '../data/routes';
import { localePath, LANGS } from './i18n';
import { abs } from './seo';

const today = new Date().toISOString().slice(0, 10);
const xml = (body: string) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });

/** Section sitemap with both languages and reciprocal xhtml:link hreflang entries. */
export function sectionSitemap(section: Section): Response {
  const urls = ROUTES.filter((r) => r.section === section).flatMap((r) =>
    LANGS.map((lang) => {
      const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, r.path))}"/>`).join('\n');
      return `  <url>\n    <loc>${abs(localePath(lang, r.path))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(r.path)}"/>\n  </url>`;
    }),
  );
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`);
}

export function sitemapIndex(sections: Section[]): Response {
  const items = sections.map((s) => `  <sitemap>\n    <loc>${abs(`/sitemap-${s}.xml`)}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`).join('\n');
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`);
}
