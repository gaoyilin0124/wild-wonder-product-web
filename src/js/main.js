// Entry for every page. Shared chrome (header state, Figma prototype link), then the
// page module named by <body data-page>.
import '../css/tokens.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components/core.css';
import '../css/components/landing.css';
import '../css/components/process.css';

import { site } from '../content/site.js';
import { figmaMark } from './icons.js';
import { initHeader } from './nav.js';

const pages = {
  landing: () => import('./pages/landing.js'),
  process: () => import('./pages/process.js'),
  team: () => import('./pages/team.js'),
};

function boot() {
  const figma = document.createElement('a');
  figma.className = 'figma-link';
  figma.href = site.links.figma;
  figma.target = '_blank';
  figma.rel = 'noopener';
  figma.innerHTML = `${figmaMark}<span>Prototype</span><span class="visually-hidden"> (opens our Figma file in a new tab)</span>`;
  document.body.append(figma);

  initHeader();

  const load = pages[document.body.dataset.page];
  const ready = load ? load().then((m) => m.render()) : Promise.resolve();
  ready.catch((err) => console.error('[page] render failed', err));
}

boot();
