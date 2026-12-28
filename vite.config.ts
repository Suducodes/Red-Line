import { defineConfig } from 'vite';
export default defineConfig({ base: './', define: { __STAMP__: JSON.stringify(Date.now().toString(36)) }, server: { port: 5223, strictPort: true }, preview: { port: 5224, strictPort: true }, build: { target: 'es2022', chunkSizeWarningLimit: 1200 } });
