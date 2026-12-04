// Resolve screen files (src/content/walkthrough.js) to built asset URLs.
// import.meta.glob lets Vite fingerprint + copy every screen into dist/.
import { screenByFile } from '../content/walkthrough.js';
import { esc } from './util.js';

const urls = import.meta.glob('/assets/screens/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** @param {string} file @param {360|720} width */
export function screenUrl(file, width) {
  const url = urls[`/assets/screens/${file}-${width}.webp`];
  if (!url) throw new Error(`missing image assets/screens/${file}-${width}.webp — run npm run img`);
  return url;
}

/** @param {string} file */
export function getScreen(file) {
  const s = screenByFile[file];
  if (!s) throw new Error(`unknown screen "${file}" (not in walkthrough.js screens)`);
  return s;
}

/**
 * <img> for a screen with srcset.
 * @param {string} file
 * @param {{ width?: number, eager?: boolean, cls?: string, decorative?: boolean }} [opts]
 *   width = rendered CSS width (px) → sizes hint
 */
export function screenImg(file, opts = {}) {
  const s = getScreen(file);
  const { width = 280, eager = false, cls = '', decorative = false } = opts;
  const alt = decorative ? '' : s.alt;
  return `<img class="${cls}" src="${screenUrl(file, 360)}" srcset="${screenUrl(file, 360)} 360w, ${screenUrl(file, 720)} 720w" sizes="${width}px" width="402" height="874" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

/** Screen inside a phone frame. */
export function phone(file, opts = {}) {
  const size = opts.size ? ` phone--${opts.size}` : '';
  return `<div class="phone${size}"><div class="phone__screen">${screenImg(file, opts)}</div></div>`;
}
