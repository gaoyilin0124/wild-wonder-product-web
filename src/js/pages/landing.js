// Landing page: builds each section from src/content/landing.js and walkthrough.js.
import { features, loop, pillars, problemGroups, roles, stats, testingChanges } from '../../content/landing.js';
import { keyPath, videoPaths } from '../../content/walkthrough.js';
import { screenImg } from '../assets.js';
import { esc, fill, listItems, sourceTag, tbd } from '../util.js';

const statsHtml = stats
  .map(
    (s) => `<li class="card">
      <span class="stat-value">${esc(s.value)}</span>
      <p>${esc(s.label)}</p>
      ${sourceTag(s.source)}
    </li>`,
  )
  .join('');

const problemsHtml = problemGroups
  .map((g) => `<li><h3>${esc(g.goal)}</h3><ul>${listItems(g.findings)}</ul></li>`)
  .join('');

const rolesHtml = roles
  .map(
    (r) => `<li class="card">
      <h3>${esc(r.name)}</h3>
      <p><strong>${esc(r.who)}</strong></p>
      <p>${esc(r.value)}</p>
      ${r.persona ? `<p class="muted">Persona: ${esc(r.persona)}</p>` : ''}
      <p class="muted">${esc(r.access)}</p>
    </li>`,
  )
  .join('');

const pillarsHtml = pillars
  .map((p) => `<li class="card"><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></li>`)
  .join('');

// Key path as a numbered list of screens (numbers come from CSS counters).
const stepsHtml = keyPath
  .map((s) => `<li>${screenImg(s.screen)}<h3>${esc(s.step)}</h3><p>${esc(s.text)}</p></li>`)
  .join('');

// Screen recordings of the other paths: a TBD note until each video file exists.
const videosHtml = videoPaths
  .map(
    (v) => `<li class="card">
      <h3>${esc(v.title)}</h3>
      <ol>${listItems(v.steps)}</ol>
      ${v.video ? `<video src="${esc(v.video)}" controls muted preload="none"></video>` : tbd('screen recording')}
    </li>`,
  )
  .join('');

const featuresHtml = features
  .map(
    (f) => `<li class="feature">
      ${screenImg(f.screen)}
      <div>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.text)}</p>
        <blockquote class="microcopy">“${esc(f.microcopy)}”</blockquote>
      </div>
    </li>`,
  )
  .join('');

const loopHtml = loop
  .map((s) => `<li class="card"><h3>${esc(s.n)} ${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)
  .join('');

const changesHtml = testingChanges
  .map(
    (c) => `<li class="card">
      <blockquote>“${esc(c.quote)}”</blockquote>
      <cite>— ${esc(c.participant)}</cite>
      <p><strong>Change:</strong> ${esc(c.change)}</p>
    </li>`,
  )
  .join('');

export function render() {
  fill('stats', statsHtml);
  fill('problems', problemsHtml);
  fill('roles', rolesHtml);
  fill('pillars', pillarsHtml);
  fill('steps', stepsHtml);
  fill('videos', videosHtml);
  fill('features', featuresHtml);
  fill('loop', loopHtml);
  fill('changes', changesHtml);
}
