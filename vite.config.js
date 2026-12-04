import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        process: resolve(import.meta.dirname, 'process/index.html'),
        team: resolve(import.meta.dirname, 'team/index.html'),
      },
    },
  },
});
