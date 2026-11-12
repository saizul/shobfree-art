import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const artRoot = fileURLToPath(new URL('../../..', import.meta.url));
/** ENGINE_PORT lets parallel builders run their own playground (default 4331). */
const port = Number(process.env.ENGINE_PORT ?? 4331);

export default defineConfig({
  root,
  server: { port, strictPort: true, host: '127.0.0.1', fs: { allow: [artRoot] } },
  preview: { port, strictPort: true, host: '127.0.0.1' },
  build: { outDir: fileURLToPath(new URL('./dist', import.meta.url)), emptyOutDir: true },
});
