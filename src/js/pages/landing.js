// Landing page: renders data-driven sections from src/content/landing.js + walkthrough.js.
import { features, problemGroups, roles, stats } from '../../content/landing.js';
import { keyPath, videoPaths } from '../../content/walkthrough.js';
import { phone } from '../assets.js';
import { icons } from '../icons.js';
import { esc, mount } from '../util.js';

const renderStats = () =>
  stats
    .map(
      (s) => `<li class="stat">
        <span class="stat__value">${esc(s.value)}</span>
        <span class="stat__label">${esc(s.label)}</span>
      </li>`,
    )
    .join('');

const renderProblems = () =>
  problemGroups
    .map(
      (g, i) => `<div class="problem-group">
        <h3><span aria-hidden="true">${i + 1}</span>${esc(g.goal)}</h3>
        <ul>${g.findings.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </div>`,
    )
    .join('');

const renderRoles = () =>
  roles
    .map(
      (r) => `<li class="role" data-role="${esc(r.id)}">
        <span class="role__icon">${icons[r.id]}</span>
        <h3>${esc(r.name)}</h3>
        <p class="role__who">${esc(r.who)}</p>
        <p>${esc(r.value)}</p>
        ${r.persona ? `<p class="role__persona">Persona: ${esc(r.persona)}</p>` : ''}
        <p class="role__access">${esc(r.access)}</p>
      </li>`,
    )
    .join('');

// Key path as a numbered grid of screens: the whole flow is visible at once.
const renderKeyPath = () =>
  keyPath
    .map(
      (s, i) => `<li class="key-step">
        ${phone(s.screen, { size: 'sm', width: 180 })}
        <h3><span class="key-step__num" aria-hidden="true">${i + 1}</span>${esc(s.step)}</h3>
        <p>${esc(s.text)}</p>
      </li>`,
    )
    .join('');

const renderPath = (p) => `<li class="path-card">
    ${phone(p.poster, { size: 'xs', width: 120 })}
    <div>
      <h4>${esc(p.title)}</h4>
      <ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    </div>
  </li>`;

const renderFeatures = () =>
  features
    .map(
      (f, i) => `<li class="feature">
        <div class="feature__media">${phone(f.screen, { width: 230 })}</div>
        <div class="feature__body">
          <span class="feature__num">FEATURE ${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.text)}</p>
          <figure class="microcopy">
            <blockquote><p>${esc(f.microcopy)}</p></blockquote>
            <figcaption>In-app microcopy</figcaption>
          </figure>
        </div>
      </li>`,
    )
    .join('');

export function render() {
  mount('[data-render="stats"]', renderStats());
  mount('[data-render="problems"]', renderProblems());
  mount('[data-render="roles"]', renderRoles());
  mount('[data-render="key-path"]', renderKeyPath());
  mount('[data-render="video-slots"]', videoPaths.map(renderPath).join(''));
  mount('[data-render="features"]', renderFeatures());
}
