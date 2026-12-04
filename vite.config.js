import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Multi-page build: landing, process, team.
// base './' = relative asset URLs, so the build works at / or a GitHub Pages sub-path (I13).
// Page links in HTML are relative (./process/, ../) so they survive a base-path change.
export default defineConfig({
  base: './',
  publicDir: false,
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
