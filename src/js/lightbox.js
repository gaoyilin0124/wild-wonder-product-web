// Enlarge gallery screens in a native <dialog>. The browser handles focus and Esc;
// arrow keys and the Previous/Next buttons move between screens.
import { getScreen, screenImg } from './assets.js';

export function initLightbox(gallery) {
  const buttons = [...gallery.querySelectorAll('[data-lightbox]')];
  const files = buttons.map((b) => b.dataset.lightbox);

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-labelledby', 'lightbox-title');
  dialog.innerHTML = `
    <div data-image></div>
    <h2 id="lightbox-title"></h2>
    <p aria-live="polite" data-counter></p>
    <button type="button" data-step="-1">Previous</button>
    <button type="button" data-step="1">Next</button>
    <button type="button" data-close>Close</button>`;
  document.body.append(dialog);

  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + files.length) % files.length;
    const screen = getScreen(files[index]);
    dialog.querySelector('[data-image]').innerHTML = screenImg(screen.file, { sizes: '280px' });
    dialog.querySelector('h2').textContent = screen.title;
    dialog.querySelector('[data-counter]').textContent = `${screen.title} — ${index + 1} of ${files.length}`;
  }

  buttons.forEach((button, i) =>
    button.addEventListener('click', () => {
      opener = button;
      show(i);
      dialog.showModal();
    }),
  );

  dialog.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]');
    if (step) show(index + Number(step.dataset.step));
    else if (e.target.closest('[data-close]')) dialog.close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  dialog.addEventListener('close', () => opener?.focus());
}
