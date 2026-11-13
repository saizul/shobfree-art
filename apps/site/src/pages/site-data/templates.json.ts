/**
 * First search shard for /templates/search/ (fetched lazily by /site-js/search.js; SFSearch.unpack() expands it).
 * Format and budget: lib/search-index.ts (v3: titles, formats, sizes, themes, animated flag; tags in a second shard).
 */
import { searchShards } from '../../lib/search-index';

export const GET = () =>
  new Response(JSON.stringify(searchShards().main), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
