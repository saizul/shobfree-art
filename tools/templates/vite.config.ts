// Harness dev server (port 4335): the generator, text measurement, engine rendering and QA run in this page.
import { defineConfig } from 'vite';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ART = join(HERE, '..', '..');

export default defineConfig({
  root: join(HERE, 'web'),
  publicDir: join(ART, 'apps', 'site', 'public'),
  server: { port: Number(process.env.TPL_PORT ?? 4335), strictPort: true, fs: { allow: [ART] } },
  logLevel: 'warn',
});
