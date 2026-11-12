// Dev server (port 4333) for the browser tests of @art/assets-client loaders.
import { defineConfig } from 'vite';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ART = join(HERE, '..', '..', '..');

export default defineConfig({
  root: join(HERE, 'fixture'),
  publicDir: join(ART, 'apps', 'site', 'public'),
  server: { port: 4333, strictPort: true, fs: { allow: [ART] } },
  logLevel: 'warn',
});
