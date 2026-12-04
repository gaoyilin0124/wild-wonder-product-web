// Process page: one row per step of our process, built from src/content/process.js.
// Layout follows a simple case-study pattern: label + title on the left, story on the right.
import { assetCredits, photoCredits, researchSources } from '../../content/credits.js';
import { testingChanges } from '../../content/landing.js';
import {
  chipTokens, featureMatrix, fourW, hmw, iterations, journey, meta, personas, recoveryPaths,
  researchFindings, swatches, targetUsers, testing, typeRationale, voice, wireflow,
} from '../../content/process.js';
import { site } from '../../content/site.js';
import { flows, screens } from '../../content/walkthrough.js';
import { phone } from '../assets.js';
import { initLightbox } from '../lightbox.js';
import { restoreHash } from '../nav.js';
import { esc, mount } from '../util.js';

/** Chevron bullet list (the page's main list style). */
const bullets = (items) => `<ul class="pp-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Small note for process material that hasn't been exported from Figma yet. */
const todo = (label) => `<p class="pp-todo"><span>TBD</span> ${esc(label)}</p>`;

function table(caption, cols, rows, cls = '') {
  const head = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = rows
    .map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}">
    <table class="table ${cls}"><caption class="visually-hidden">${esc(caption)}</caption>
    <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const metaHtml = meta
  .map((m) => `<div><dt>${esc(m.label)}</dt><dd${m.small ? ' class="is-small"' : ''}>${esc(m.value)}</dd></div>`)
  .join('');

const researchHtml = `
  <p class="pp-lead">Our research found six gaps between a trail encounter and safe, useful open-science data:</p>
  ${bullets(researchFindings)}
  <div class="pp-cols">${targetUsers
    .map((u) => `<div><h4>${esc(u.group)}</h4>${bullets(u.goals)}</div>`)
    .join('')}</div>
  ${todo('deck slides — research findings and evidence of public interest')}`;

const personasHtml = `
  <p class="pp-lead">A beginner who needs guidance in the moment, and an approved reviewer who turns records into reliable data.</p>
  <div class="pp-cols pp-cols--2">${personas
    .map(
      (p) => `<article class="persona">
        <h4 class="persona__name">${esc(p.name)} <span>${esc(p.meta)}</span></h4>
        <p>${esc(p.tag)}</p>
        <h5>Goals</h5>${bullets(p.goals)}
        <h5>Challenges</h5>${bullets(p.challenges)}
        <p><strong>Scenario.</strong> ${esc(p.scenario)}</p>
      </article>`,
    )
    .join('')}</div>`;

const problemHtml = `
  <p class="pp-statement">${esc(hmw)}</p>
  <dl class="pp-facts">${fourW.map((w) => `<div><dt>${esc(w.k)}</dt><dd>${esc(w.v)}</dd></div>`).join('')}</dl>`;

const journeyHtml = `
  <p class="pp-lead">Eight stages from noticing an animal to reflecting on feedback — each pain point became a design opportunity.</p>
  ${table('Experience map, scrolls horizontally', ['', ...journey.stages.map((s) => `${s.n} ${s.stage}`)],
    journey.rows.map((row, i) => [row, ...journey.stages.map((s) => s.cells[i])]), 'table--journey')}
  <h4>Recovery paths</h4>
  ${bullets(journey.recovery.map((r) => `${r.name} — ${r.text}`))}`;

const featuresHtml = `
  <p class="pp-lead">What Beginner and Contributor / Advanced users get from each feature.</p>
  ${table('Core features by mode', featureMatrix.cols, featureMatrix.rows, 'table--wide')}`;

const wireflowHtml = `
  <p class="pp-lead">The beginner record flow offers an alternative at every risky step:</p>
  ${bullets(recoveryPaths)}
  <ol class="pp-screens" tabindex="0" aria-label="Beginner record flow, scrolls horizontally">${wireflow
    .map((w) => `<li>${phone(w.screen, { width: 120 })}<span>${esc(w.label)}</span></li>`)
    .join('')}</ol>`;

// Colour values are read from tokens.css so the guide always matches the site.
function styleGuideHtml() {
  const css = getComputedStyle(document.documentElement);
  const value = (t) => css.getPropertyValue(t).trim().toUpperCase();
  return `
    <p class="pp-lead">The app’s design system, reused across this website.</p>
    <ul class="pp-swatches">${swatches
      .map((s) => `<li><span style="background:var(${s.token})"></span><code>${esc(value(s.token))}</code>${esc(s.name)}</li>`)
      .join('')}</ul>
    <p class="pp-chips">${chipTokens.map((t) => `<span class="chip" style="--chip-bg:var(${t})">${esc(value(t))}</span>`).join('')}</p>
    <div class="pp-cols pp-cols--2">
      <div><p class="pp-type">Afacad</p><p>${esc(typeRationale.afacad)}</p></div>
      <div><p class="pp-type accent">Hi, Zoey</p><p>Pacifico — ${esc(typeRationale.pacifico)}</p></div>
    </div>
    <h4>Voice</h4>
    ${bullets(voice)}`;
}

const galleryHtml = `
  <p class="pp-lead">Select a screen to enlarge it. Arrow keys move between screens; Esc closes.</p>
  ${flows
    .map((f) => {
      const items = screens
        .filter((s) => s.flow === f.id)
        .map(
          (s) => `<li><button class="gallery__btn" type="button" data-lightbox="${esc(s.file)}" aria-label="Enlarge: ${esc(s.title)}">
            ${phone(s.file, { width: 110, decorative: true })}
            <span>${esc(s.title)}</span>
            ${s.rightsCleared ? '' : '<span class="rights-flag">photo rights TBD</span>'}
          </button></li>`,
        )
        .join('');
      return `<h4>${esc(f.title)}</h4><ul class="gallery" role="list">${items}</ul>`;
    })
    .join('')}`;

const testingHtml = `
  ${bullets([
    'Conducted usability tests with 3 participants, using the Figma prototype on their own phones',
    ...testing.participants.map((p) => `${p.id}: ${p.background} (${p.location})`),
    'Methods used: think-aloud, direct observation of first taps, pauses, backtracking and requests for help, and a follow-up interview',
    ...testing.workflows.map((w) => `${w.role} workflow: ${w.task}`),
  ])}
  ${todo('confirm testing location')}
  ${testingChanges.map((c) => `<blockquote class="pp-quote"><p>“${esc(c.quote)}”</p><cite>— ${esc(c.participant)}</cite></blockquote>`).join('')}`;

// Findings as prose: problem in bold, then impact and the proposed fix.
const issuesHtml = testing.findings
  .map(
    (f) => `<h4>${esc(f.mode)}</h4>
      <ul class="pp-list">${f.rows
        .map(([problem, , impact, fix]) => `<li><strong>${esc(problem)}.</strong> ${esc(impact)}. Proposed: ${esc(fix)}.</li>`)
        .join('')}</ul>`,
  )
  .join('');

const iterationsHtml = `
  <p class="pp-lead">Based on usability testing, we refined:</p>
  <div class="pp-solutions">${iterations
    .map(
      (it) => `<article class="pp-solution">
        ${it.after ? phone(it.after, { width: 150 }) : todo(it.afterTbd)}
        <div>
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.why)} <strong>${esc(it.change)}</strong></p>
        </div>
      </article>`,
    )
    .join('')}</div>
  <h4>Next steps</h4>
  ${bullets(testing.futurePlan)}
  <p><a href="${esc(site.links.earlierPrototype)}" rel="noopener">Open the earlier interactive prototype (Figma) →</a></p>
  ${todo('before screens — sketches, early wireframes and the earlier “Interactive mockup” iteration')}`;

const referencesHtml = `
  <ol class="pp-refs">${researchSources.map((r) => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.label)}</a></li>`).join('')}</ol>
  ${bullets(assetCredits.map((c) => `${c.label}: ${c.text}`))}
  ${photoCredits ? bullets(photoCredits) : todo('photo credits — animal photos inside app screens are third-party; licences not cleared yet')}`;

export function render() {
  mount('[data-render="meta"]', metaHtml);
  mount('[data-render="research"]', researchHtml);
  mount('[data-render="personas"]', personasHtml);
  mount('[data-render="problem"]', problemHtml);
  mount('[data-render="journey"]', journeyHtml);
  mount('[data-render="features"]', featuresHtml);
  mount('[data-render="wireflows"]', wireflowHtml);
  mount('[data-render="style-guide"]', styleGuideHtml());
  initLightbox(mount('[data-render="final-ui"]', galleryHtml), { showRights: true });
  mount('[data-render="testing"]', testingHtml);
  mount('[data-render="issues"]', issuesHtml);
  mount('[data-render="iterations"]', iterationsHtml);
  mount('[data-render="references"]', referencesHtml);
  restoreHash();
}
