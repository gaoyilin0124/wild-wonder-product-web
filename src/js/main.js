// Entry point for every page: load the styles, then render the page named in <body data-page>.
import '../css/tokens.css';
import '../css/styles.css';

const pages = {
  landing: () => import('./pages/landing.js'),
  process: () => import('./pages/process.js'),
  team: () => import('./pages/team.js'),
};

const loadPage = pages[document.body.dataset.page];
if (loadPage) {
  loadPage()
    .then((page) => page.render())
    .catch((err) => console.error('Page failed to render:', err));
}
