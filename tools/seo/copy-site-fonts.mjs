// Copies the two site UI font families (Inter latin, Hind Siliguri bengali) from @fontsource
// into apps/site/public/site-fonts/. Rerunnable: `node tools/seo/copy-site-fonts.mjs` from art/.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../apps/site/public/site-fonts');
const require = createRequire(join(here, '../../apps/site/package.json'));
mkdirSync(out, { recursive: true });

const files = [
  ['@fontsource/inter', 'inter-latin-400-normal.woff2'],
  ['@fontsource/inter', 'inter-latin-600-normal.woff2'],
  ['@fontsource/inter', 'inter-latin-700-normal.woff2'],
  ['@fontsource/hind-siliguri', 'hind-siliguri-bengali-400-normal.woff2'],
  ['@fontsource/hind-siliguri', 'hind-siliguri-bengali-600-normal.woff2'],
];
for (const [pkg, file] of files) {
  const root = dirname(require.resolve(`${pkg}/package.json`));
  copyFileSync(join(root, 'files', file), join(out, file));
}
for (const [pkg, name] of [['@fontsource/inter', 'inter'], ['@fontsource/hind-siliguri', 'hind-siliguri']]) {
  const root = dirname(require.resolve(`${pkg}/package.json`));
  copyFileSync(join(root, 'LICENSE'), join(out, `LICENSE-${name}.txt`));
}
console.log(`copied ${files.length} fonts to ${out}`);
