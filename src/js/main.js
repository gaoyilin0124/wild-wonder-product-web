// Entry for every page. Shared chrome (header state, footer, dev ribbon, reveal), then the
// page module named by <body data-page>.
import '../css/tokens.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/components/core.css';
import '../css/components/landing.css';
import '../css/components/process.css';

import { DEMO, site } from '../content/site.js';
import { team } from '../content/team.js';
import { brandMark } from './icons.js';
import { initHeader } from './nav.js';
import { initReveal } from './reveal.js';
import { esc, mount } from './util.js';

const pages = {
  landing: () => import('./pages/landing.js'),
  process: () => import('./pages/process.js'),
  team: () => import('./pages/team.js'),
};

function renderFooter(root) {
  return `
  <div class="container">
    <div class="site-footer__grid">
      <div>
        <a class="brand" href="${root}">${brandMark}<span>${esc(site.name)}</span></a>
        <p style="margin-top:.75rem">Notice more. Disturb less.</p>
      </div>
      <nav aria-label="Footer">
        <h2>Site</h2>
        <ul>
          <li><a href="${root}">Home</a></li>
          <li><a href="${root}process/">Process</a></li>
          <li><a href="${root}team/">Team</a></li>
          <li><a href="${root}process/#references">Sources &amp; credits</a></li>
        </ul>
      </nav>
      <div>
        <h2>${esc(site.team)}</h2>
        <p>${esc(site.course)}</p>
        <p>${team.members.map((m) => esc(m.name)).join(' · ')}</p>
      </div>
    </div>
    <p class="site-footer__note">${esc(site.status)} Screens designed by ${esc(site.team)} in Figma. Fonts: Afacad &amp; Pacifico (SIL OFL).</p>
  </div>`;
}

function boot() {
  const root = document.body.dataset.root || './';
  mount('.site-footer', renderFooter(root));

  if (DEMO) {
    const ribbon = document.createElement('div');
    ribbon.className = 'dev-ribbon';
    ribbon.textContent = 'Dev preview';
    document.body.append(ribbon);
  }

  initHeader();

  const load = pages[document.body.dataset.page];
  const ready = load ? load().then((m) => m.render()) : Promise.resolve();
  ready
    .catch((err) => console.error('[page] render failed', err))
    .finally(() => initReveal());
}

boot();
