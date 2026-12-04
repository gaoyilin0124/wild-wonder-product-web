// Screen gallery lightbox on a native <dialog> (focus trap + Esc for free).
// Arrow keys / buttons step through all gallery screens; focus returns to the opener.
import { phone, getScreen } from './assets.js';
import { icons } from './icons.js';
import { esc } from './util.js';

/**
 * @param {HTMLElement} galleryRoot element containing [data-lightbox="<file>"] buttons
 * @param {{ showRights?: boolean }} [opts]
 */
export function initLightbox(galleryRoot, opts = {}) {
  if (!galleryRoot) return;
  const triggers = [...galleryRoot.querySelectorAll('[data-lightbox]')];
  if (!triggers.length) return;
  const files = triggers.map((b) => b.dataset.lightbox);

  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-labelledby', 'lightbox-title');
  dlg.innerHTML = `
    <button class="lightbox__close" type="button" data-close aria-label="Close">${icons.close}</button>
    <div class="lightbox__inner">
      <div data-slot></div>
      <h2 class="lightbox__title" id="lightbox-title"></h2>
      <p class="lightbox__meta" aria-live="polite"></p>
      <div class="lightbox__controls">
        <button class="btn btn--secondary" type="button" data-prev>${icons.prev}<span>Previous</span></button>
        <button class="btn btn--secondary" type="button" data-next><span>Next</span>${icons.next}</button>
      </div>
    </div>`;
  document.body.append(dlg);

  const slot = dlg.querySelector('[data-slot]');
  const title = dlg.querySelector('.lightbox__title');
  const meta = dlg.querySelector('.lightbox__meta');
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + files.length) % files.length;
    const s = getScreen(files[index]);
    slot.innerHTML = phone(s.file, { width: 300, eager: true });
    title.textContent = s.title;
    const rights = opts.showRights && !s.rightsCleared ? ' · contains third-party photo — rights not cleared' : '';
    meta.innerHTML = `${esc(s.title)} — ${index + 1} of ${files.length} · Figma node ${esc(s.node)}${esc(rights)}`;
  };

  triggers.forEach((btn, i) =>
    btn.addEventListener('click', () => {
      opener = btn;
      show(i);
      dlg.showModal();
    }),
  );

  dlg.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
  dlg.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  // click on backdrop closes
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => opener?.focus());
}
