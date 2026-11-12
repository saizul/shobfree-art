/**
 * Fetches pinned npm data packages (icon sets, fonts) into a local, gitignored cache with
 * `npm pack` (the registry's integrity hash is verified by npm). The tarball is only
 * extracted and read as data (JSON / woff2 / text) - nothing from it is ever executed.
 * Using a cache instead of workspace dependencies keeps ~400 MB of font/icon data out of
 * every builder's node_modules and out of the shared lockfile.
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

export interface PackedPkg {
  name: string;
  version: string;
  dir: string; // extracted "package/" folder
  integrity: string;
}

function safeName(spec: string): string {
  return spec.replace(/^@/, '').replace(/[\/]/g, '__');
}

export async function fetchPkg(cacheDir: string, name: string, version: string): Promise<PackedPkg> {
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`${name}: version must be exact, got ${version}`);
  const base = join(cacheDir, `${safeName(name)}@${version}`);
  const metaFile = join(base, '.meta.json');
  if (existsSync(metaFile)) {
    const meta = JSON.parse(readFileSync(metaFile, 'utf8')) as PackedPkg;
    return { ...meta, dir: join(base, 'package') };
  }
  rmSync(base, { recursive: true, force: true });
  mkdirSync(base, { recursive: true });
  const { stdout: out } = await run('npm', ['pack', `${name}@${version}`, '--pack-destination', base, '--json', '--silent'], {
    cwd: base,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const info = JSON.parse(out) as { filename: string; integrity: string; name: string; version: string }[];
  const first = info[0];
  if (!first || first.name !== name || first.version !== version) throw new Error(`npm pack mismatch for ${name}@${version}`);
  const tgz = readdirSync(base).find((f) => f.endsWith('.tgz'));
  if (!tgz) throw new Error(`no tarball for ${name}`);
  await run('tar', ['-xzf', tgz, '--no-same-owner'], { cwd: base });
  rmSync(join(base, tgz));
  const meta: PackedPkg = { name, version, dir: '', integrity: first.integrity };
  writeFileSync(metaFile, JSON.stringify(meta));
  return { ...meta, dir: join(base, 'package') };
}

/** Run `fn` over items with limited concurrency (npm pack is network bound). */
export async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const res: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) {
        const k = i++;
        res[k] = await fn(items[k] as T);
      }
    }),
  );
  return res;
}
