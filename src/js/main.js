import '../css/tokens.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components/core.css';
import '../css/components/landing.css';
import '../css/components/process.css';

import { prototypeEmbedUrl } from '../content/site.js';
import { figmaMark } from './icons.js';
import { initHeader } from './nav.js';

const pages = {
  landing: () => import('./pages/landing.js'),
  process: () => import('./pages/process.js'),
};

function addPrototype() {
  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'figma-link';
  open.setAttribute('aria-haspopup', 'dialog');
  open.innerHTML = `${figmaMark}<span>Prototype</span>`;

  const dialog = document.createElement('dialog');
  dialog.className = 'prototype-dialog';
  dialog.setAttribute('aria-labelledby', 'prototype-title');
  dialog.innerHTML = `
    <div class="prototype-dialog__bar">
      <h2 id="prototype-title">WildWonder prototype</h2>
      <button class="btn btn--secondary" type="button">Close</button>
    </div>
    <iframe title="Interactive WildWonder prototype (Figma)" allowfullscreen></iframe>`;

  const frame = dialog.querySelector('iframe');
  open.addEventListener('click', () => {
    if (!frame.src) frame.src = prototypeEmbedUrl;
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  document.body.append(open, dialog);
}

function boot() {
  addPrototype();

  initHeader();

  pages[document.body.dataset.page]?.()
    .then((m) => m.render())
    .catch((err) => console.error('[page] render failed', err));
}

boot();
