// App screen images. Vite's import.meta.glob copies every screen into the build
// and gives back its final URL.
import { screenByFile } from '../content/walkthrough.js';
import { esc } from './util.js';

const urls = import.meta.glob('/assets/screens/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getScreen(file) {
  const screen = screenByFile[file];
  if (!screen) throw new Error(`unknown screen "${file}"`);
  return screen;
}

/**
 * <img> for an app screen (360px and 720px versions).
 * Pass alt: '' when a visible caption already names the screen.
 */
export function screenImg(file, { alt = getScreen(file).alt, sizes = '220px' } = {}) {
  const small = urls[`/assets/screens/${file}-360.webp`];
  const large = urls[`/assets/screens/${file}-720.webp`];
  if (!small || !large) throw new Error(`missing image for screen "${file}" — run npm run img`);
  return `<img class="screen" src="${small}" srcset="${small} 360w, ${large} 720w" sizes="${sizes}" width="402" height="874" alt="${esc(alt)}" loading="lazy">`;
}
