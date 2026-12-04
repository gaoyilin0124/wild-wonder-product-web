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

/**
 * A screen inside a phone frame, with srcset and lazy loading.
 * @param {string} file   base name from `screens` in walkthrough.js
 * @param {{ width?: number }} [opts]  width = rendered CSS width (px) → sizes hint
 */
export function phone(file, { width = 280 } = {}) {
  const s = screenByFile[file];
  if (!s) throw new Error(`unknown screen "${file}" (not in walkthrough.js screens)`);
  const small = screenUrl(file, 360);
  const large = screenUrl(file, 720);
  return `<div class="phone"><div class="phone__screen">
    <img src="${small}" srcset="${small} 360w, ${large} 720w" sizes="${width}px" width="402" height="874" alt="${esc(s.alt)}" loading="lazy" decoding="async">
  </div></div>`;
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
