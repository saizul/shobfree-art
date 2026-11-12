import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const artRoot = fileURLToPath(new URL('../../..', import.meta.url));
const port = Number(process.env.MEDIA_PORT || 4363);

export default defineConfig({
  root,
  publicDir: fileURLToPath(new URL('../../../apps/site/public', import.meta.url)),
  server: { port, strictPort: true, host: '127.0.0.1', fs: { allow: [artRoot] } },
  preview: { port, strictPort: true, host: '127.0.0.1' },
  optimizeDeps: { exclude: ['onnxruntime-web', 'harfbuzzjs'] },
  build: { target: 'es2022', outDir: fileURLToPath(new URL('./dist', import.meta.url)), emptyOutDir: true, copyPublicDir: false },
});
