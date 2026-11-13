/** Second search shard: rows beyond the first shard + tag words for every row (lib/search-index.ts). */
import { searchShards } from '../../lib/search-index';

export const GET = () =>
  new Response(JSON.stringify(searchShards().more), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
