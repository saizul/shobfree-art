// Bundle-size check for @art/storage: minified + gzip, with and without @art/schema inlined.
import { build } from 'esbuild';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const entry = fileURLToPath(new URL('../src/index.ts', import.meta.url));
for (const [label, external] of [
  ['storage + idb (schema external)', ['@art/schema']],
  ['storage + idb + schema used parts', []],
]) {
  const r = await build({ entryPoints: [entry], bundle: true, minify: true, format: 'esm', write: false, external, target: 'es2022' });
  const code = r.outputFiles[0].contents;
  console.log(`${label}: ${(code.length / 1024).toFixed(1)} KB min, ${(gzipSync(code, { level: 9 }).length / 1024).toFixed(1)} KB gz`);
}
