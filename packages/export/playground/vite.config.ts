import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const artRoot = fileURLToPath(new URL('../../..', import.meta.url));

export default defineConfig({
  root,
  // generated fonts/icons/data from `npm run assets`
  publicDir: fileURLToPath(new URL('../../../apps/site/public', import.meta.url)),
  server: { port: 4336, strictPort: true, host: '127.0.0.1', fs: { allow: [artRoot] } },
  preview: { port: 4336, strictPort: true, host: '127.0.0.1' },
  optimizeDeps: { exclude: ['harfbuzzjs'] },
  build: {
    target: 'es2022',
    outDir: fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true,
    copyPublicDir: false,
  },
});
