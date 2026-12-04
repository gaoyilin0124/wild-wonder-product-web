// Landing page: renders data-driven sections from src/content/landing.js + walkthrough.js.
import { features, loop, pillars, problemGroups, roles, stats, testingChanges } from '../../content/landing.js';
import { site } from '../../content/site.js';
import { keyPath, videoPaths } from '../../content/walkthrough.js';
import { phone, screenImg, screenUrl } from '../assets.js';
import { initCta } from '../cta.js';
import { icons } from '../icons.js';
import { initLazyVideos } from '../lazy-video.js';
import { esc, mount, sourceTag, tbd } from '../util.js';
import { initWalkthrough } from '../walkthrough.js';

const renderStats = () =>
  stats
    .map(
      (s) => `<li class="stat" data-reveal>
        <span class="stat__value">${esc(s.value)}</span>
        <span class="stat__label">${esc(s.label)}</span>
        ${sourceTag(s.source)}
      </li>`,
    )
    .join('');

const renderProblems = () =>
  problemGroups
    .map(
      (g, i) => `<div class="problem-group" data-reveal>
        <h3><span aria-hidden="true">${i + 1}</span>${esc(g.goal)}</h3>
        <ul>${g.findings.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </div>`,
    )
    .join('');

const renderRoles = () =>
  roles
    .map(
      (r) => `<li class="role" data-role="${esc(r.id)}" data-reveal>
        <span class="role__icon">${icons[r.id]}</span>
        <h3>${esc(r.name)}</h3>
        <p class="role__who">${esc(r.who)}</p>
        <p>${esc(r.value)}</p>
        ${r.persona ? `<p class="role__persona">Persona: ${esc(r.persona)}</p>` : ''}
        <p class="role__access">${esc(r.access)}</p>
      </li>`,
    )
    .join('');

const renderPillars = () =>
  pillars
    .map(
      (p) => `<li class="pillar" data-reveal>
        ${icons[p.id]}
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.text)}</p>
      </li>`,
    )
    .join('');

function renderWalkthrough() {
  const steps = keyPath
    .map(
      (s, i) => `<li class="wt-step">
        ${phone(s.screen, { size: 'sm', width: 200 })}
        <div class="wt-step__body">
          <span class="wt-step__num" aria-hidden="true">${i + 1}</span>
          <h3>${esc(s.step)}</h3>
          <p>${esc(s.text)}</p>
          ${s.altScreen ? `<p class="wt-step__alt">Alternate path: keep the species unknown — see the final UI gallery.</p>` : ''}
        </div>
      </li>`,
    )
    .join('');
  // sticky phone: decorative duplicates of the step images (alt lives on the stacked images)
  const shots = keyPath.map((s) => screenImg(s.screen, { width: 300, decorative: true })).join('');
  const dots = keyPath.map(() => '<li></li>').join('');
  return `
    <div class="walkthrough__sticky" aria-hidden="true">
      <div class="walkthrough__sticky-inner">
        <div class="phone"><div class="phone__screen">${shots}</div></div>
        <ol class="wt-progress">${dots}</ol>
      </div>
    </div>
    <ol class="walkthrough__steps" role="list">${steps}</ol>
    <p class="walkthrough__live visually-hidden" aria-live="polite"></p>`;
}

function renderVideoSlot(p) {
  const media = p.video
    ? `<div class="phone phone--xs"><div class="phone__screen">
         <video data-lazy-video preload="none" muted loop playsinline poster="${screenUrl(p.poster, 360)}" aria-label="${esc(p.title)} walkthrough video">
           ${p.video.webm ? `<source data-src="${esc(p.video.webm)}" type="video/webm">` : ''}
           <source data-src="${esc(p.video.mp4)}" type="video/mp4">
         </video></div></div>`
    : `${phone(p.poster, { size: 'xs', width: 150 })}
       <span class="video-slot__badge tbd tbd--inline" role="note"><span class="tbd__label">TBD</span>Video</span>`;
  return `<li class="video-slot" data-reveal>
      <div class="video-slot__media">${media}</div>
      <h4>${esc(p.title)}</h4>
      <ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    </li>`;
}

const renderFeatures = () =>
  features
    .map(
      (f, i) => `<li class="feature" data-reveal>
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

function renderLoop() {
  const steps = loop
    .map(
      (s) => `<li class="loop__step" data-reveal>
        <span class="loop__n" aria-hidden="true">${esc(s.n)}</span>
        <h3><span class="visually-hidden">Step ${esc(s.n)}: </span>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </li>`,
    )
    .join('');
  // return arrow from step 05 back to the hiker (01)
  const returnArrow = `<svg viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M590 4 V30 Q590 50 570 50 H30 Q10 50 10 30 V8" vector-effect="non-scaling-stroke" stroke-dasharray="6 6"/>
      <path d="M2 16 L10 4 L18 16" vector-effect="non-scaling-stroke"/>
    </svg>`;
  return `<ol class="loop__steps" role="list">${steps}</ol>
    <div class="loop__return">${returnArrow}<span class="loop__return-label">Feedback returns to the hiker — and the loop starts again.</span></div>`;
}

function changeFigure(label, file, tbdLabel) {
  const body = file ? phone(file, { width: 120 }) : tbd(tbdLabel);
  return `<figure>${body}<figcaption>${esc(label)}</figcaption></figure>`;
}

const renderChanges = () =>
  testingChanges
    .map(
      (c) => `<li class="change" data-reveal>
        <blockquote><p>${esc(c.quote)}</p><cite>— ${esc(c.participant)}</cite></blockquote>
        <p class="change__arrow">${icons.arrow}<span>${esc(c.change)}</span></p>
        <div class="change__media">
          ${changeFigure('Before', c.before, 'earlier iteration screen')}
          ${changeFigure('After', c.after, c.afterTbd ?? 'final screen')}
        </div>
      </li>`,
    )
    .join('');

function renderPrototype() {
  if (site.links.prototype) {
    return `<a class="btn btn--ghost" href="${esc(site.links.prototype)}" rel="noopener">View the Figma prototype</a>`;
  }
  return tbd('Prototype button — final Figma share link (Flows 1–3) not created yet');
}

export function render() {
  mount('[data-render="stats"]', renderStats());
  mount('[data-render="problems"]', renderProblems());
  mount('[data-render="roles"]', renderRoles());
  mount('[data-render="pillars"]', renderPillars());
  const wt = mount('[data-render="walkthrough"]', renderWalkthrough());
  mount('[data-render="video-slots"]', videoPaths.map(renderVideoSlot).join(''));
  mount('[data-render="features"]', renderFeatures());
  mount('[data-render="loop"]', renderLoop());
  mount('[data-render="changes"]', renderChanges());
  mount('[data-render="prototype"]', renderPrototype());

  initWalkthrough(wt);
  initLazyVideos();
  initCta();
}
