import '../css/tokens.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components/core.css';
import '../css/components/landing.css';
import '../css/components/process.css';

import { figmaUrl } from '../content/site.js';
import { figmaMark } from './icons.js';
import { initHeader } from './nav.js';

const pages = {
  landing: () => import('./pages/landing.js'),
  process: () => import('./pages/process.js'),
};

function boot() {
  const figma = document.createElement('a');
  figma.className = 'figma-link';
  figma.href = figmaUrl;
  figma.target = '_blank';
  figma.rel = 'noopener';
  figma.innerHTML = `${figmaMark}<span>Prototype</span><span class="visually-hidden"> (opens our Figma file in a new tab)</span>`;
  document.body.append(figma);

  initHeader();

  pages[document.body.dataset.page]?.()
    .then((m) => m.render())
    .catch((err) => console.error('[page] render failed', err));
}

boot();
