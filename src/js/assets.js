// Image markup for app screens (assets/screens) and deck slides (assets/process).
// import.meta.glob lets Vite fingerprint + copy every image into dist/.
import { screenByFile } from '../content/walkthrough.js';
import { esc } from './util.js';

const urls = import.meta.glob(['/assets/screens/*.webp', '/assets/process/*.webp'], {
  eager: true,
  query: '?url',
  import: 'default',
});

/** @param {string} folder @param {string} file @param {number} width */
function imageUrl(folder, file, width) {
  const key = `/assets/${folder}/${file}-${width}.webp`;
  if (!urls[key]) throw new Error(`missing image ${key} — run npm run img`);
  return urls[key];
}

const screenUrl = (file, width) => imageUrl('screens', file, width);

/** @param {string} file */
export function getScreen(file) {
  const s = screenByFile[file];
  if (!s) throw new Error(`unknown screen "${file}" (not in walkthrough.js screens)`);
  return s;
}

/**
 * <img> for a screen with srcset.
 * @param {string} file
 * @param {{ width?: number, eager?: boolean, decorative?: boolean }} [opts]
 *   width = rendered CSS width (px) → sizes hint
 */
function screenImg(file, opts = {}) {
  const s = getScreen(file);
  const { width = 280, eager = false, decorative = false } = opts;
  const alt = decorative ? '' : s.alt;
  return `<img src="${screenUrl(file, 360)}" srcset="${screenUrl(file, 360)} 360w, ${screenUrl(file, 720)} 720w" sizes="${width}px" width="402" height="874" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

/** Screen inside a phone frame. */
export function phone(file, opts = {}) {
  return `<div class="phone"><div class="phone__screen">${screenImg(file, opts)}</div></div>`;
}

/**
 * Deck slide as a captioned figure (16:9, 960×540 source).
 * @param {{ file: string, alt: string, caption: string }} slide
 */
export function slideFigure(slide) {
  const small = imageUrl('process', slide.file, 480);
  const large = imageUrl('process', slide.file, 960);
  return `<figure class="pp-figure">
    <a href="${large}" target="_blank" rel="noopener">
      <img src="${small}" srcset="${small} 480w, ${large} 960w" sizes="(min-width: 40rem) 25rem, 100vw" width="960" height="540" alt="${esc(slide.alt)}" loading="lazy" decoding="async">
      <span class="visually-hidden">(opens the full-size slide in a new tab)</span>
    </a>
    <figcaption>${esc(slide.caption)}</figcaption>
  </figure>`;
}
