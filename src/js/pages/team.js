// Team page: members from src/content/team.js. Null fields → TBD slots (Input Gate I8).
import { team } from '../../content/team.js';
import { esc, mount, tbd, tbdInline } from '../util.js';

const field = (label, value) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`;

function member(m) {
  const photo = m.photo
    ? `<img src="${esc(m.photo.src)}" alt="${esc(m.photo.alt ?? `Portrait of ${m.name}`)}" loading="lazy">`
    : tbd(`photo — ${m.name}`);
  const role = m.role ? esc(m.role) : tbdInline('role');
  const link = m.portfolio
    ? `<a href="${esc(m.portfolio)}" rel="noopener">Portfolio</a>`
    : tbdInline('portfolio link');
  return `<li class="member" data-reveal>
    <div class="member__photo">${photo}</div>
    <h2>${esc(m.name)}</h2>
    <dl>${field('Role', role)}${field('Portfolio', link)}</dl>
  </li>`;
}

export function render() {
  mount('[data-render="team"]', team.members.map(member).join(''));
}
