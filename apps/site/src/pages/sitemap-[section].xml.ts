import type { APIRoute } from 'astro';
import { SECTIONS, type Section } from '../data/routes';
import { sectionSitemap } from '../lib/sitemap';

export function getStaticPaths() {
  return SECTIONS.map((section) => ({ params: { section } }));
}

export const GET: APIRoute = ({ params }) => sectionSitemap(params.section as Section);
