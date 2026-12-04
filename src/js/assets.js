import { screenByFile } from '../content/walkthrough.js';
import { esc } from './util.js';

const urls = import.meta.glob(['/assets/screens/*.webp', '/assets/process/*.webp', '/assets/early/*.webp'], {
  eager: true,
  query: '?url',
  import: 'default',
});

function imageUrl(folder, file, width) {
  const key = `/assets/${folder}/${file}-${width}.webp`;
  if (!urls[key]) throw new Error(`missing image ${key} — run npm run img`);
  return urls[key];
}

export function phone(file, width) {
  const s = screenByFile[file];
  if (!s) throw new Error(`unknown screen "${file}" (not in walkthrough.js screens)`);
  const small = imageUrl('screens', file, 360);
  const large = imageUrl('screens', file, 720);
  return `<div class="phone" style="--phone-w:${width}px"><div class="phone__screen">
    <img src="${small}" srcset="${small} 360w, ${large} 720w" sizes="${width}px" width="402" height="874" alt="${esc(s.alt)}" loading="lazy" decoding="async">
  </div></div>`;
}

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

export function earlyScreen(item) {
  const small = imageUrl('early', item.file, 240);
  const large = imageUrl('early', item.file, 480);
  return `<li><img src="${small}" srcset="${small} 240w, ${large} 480w" sizes="9rem" width="690" height="1410" alt="${esc(item.alt)}" loading="lazy" decoding="async"><span>${esc(item.label)}</span></li>`;
}
