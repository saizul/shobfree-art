import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { fileURLToPath } from 'node:url';

// Absolute path of the art/ workspace root, used only at build time by src/lib/data.ts
// to read optional generated data (fonts manifest, icon credits, template index).
// Server-side only: never emitted into client bundles or HTML (tools/seo/check.mjs verifies).
const artRoot = fileURLToPath(new URL('../..', import.meta.url));

export default defineConfig({
  site: 'https://art.shobfree.com',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { assets: '_assets', format: 'directory' },
  outDir: '../../dist',
  integrations: [preact()],
  i18n: { defaultLocale: 'en', locales: ['en', 'bn'], routing: { prefixDefaultLocale: false } },
  server: { port: 4334 },
  vite: { define: { __ART_ROOT__: JSON.stringify(artRoot) } },
});
