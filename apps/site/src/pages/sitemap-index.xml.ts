import { SECTIONS } from '../data/routes';
import { sitemapIndex } from '../lib/sitemap';

export const GET = () => sitemapIndex(SECTIONS);
