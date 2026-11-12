/** Node helper: which icon refs exist in the generated icon shards (/icons/<set>/names.json). */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, Set<string>>();

export function iconExists(iconsDir: string, ref: string): boolean {
  const [set, name] = ref.split(':');
  if (!set || !name) return false;
  let s = cache.get(set);
  if (!s) {
    const f = join(iconsDir, set, 'names.json');
    s = existsSync(f) ? new Set<string>((JSON.parse(readFileSync(f, 'utf8')).names as string[][]).flat()) : new Set<string>();
    cache.set(set, s);
  }
  return s.has(name);
}

if (import.meta.main) {
  const dir = join(import.meta.dirname, '..', '..', '..', 'apps', 'site', 'public', 'icons');
  const refs = process.argv.slice(2).join(' ').split(/\s+/).filter(Boolean);
  const missing = refs.filter((r) => !iconExists(dir, r));
  console.log('missing:', missing.join(' ') || 'none');
}
