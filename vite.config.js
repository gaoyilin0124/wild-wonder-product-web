import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Multi-page build: landing, process, team.
// base './' = relative asset URLs, so the build works at / or under the GitHub Pages
// sub-path. Page links in HTML are relative (./process/, ../) for the same reason.
// public/ (Vite default) holds files copied as-is: robots.txt, the social share image.
// assetsInlineLimit 0 keeps every image a separate, cacheable file instead of inlining it.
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
