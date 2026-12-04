// Process page: one row per step of our process, built from src/content/process.js.
// Layout follows a simple case-study pattern: label + title on the left, story on the right,
// with the deck slides for that step at the end of the story.
import { assetCredits, photoCredits, researchSources } from '../../content/credits.js';
import {
  chipTokens, evidence, featureMatrix, fourW, hmw, iterations, journey, meta, personas,
  recoveryPaths, researchFindings, swatches, targetUsers, testing, typeRationale, voice, wireflow,
} from '../../content/process.js';
import { site } from '../../content/site.js';
import { flows, screens } from '../../content/walkthrough.js';
import { phone, slideFigure } from '../assets.js';
import { initLightbox } from '../lightbox.js';
import { restoreHash } from '../nav.js';
import { esc, mount } from '../util.js';

/** Chevron bullet list (the page's main list style). */
const bullets = (items) => `<ul class="pp-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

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
    .join('')}</div>`;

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
  ${table('Experience map, scrolls horizontally', ['Stage', ...journey.stages.map((s) => `${s.n} ${s.stage}`)],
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
          </button></li>`,
        )
        .join('');
      return `<h4>${esc(f.title)}</h4><ul class="gallery" role="list">${items}</ul>`;
    })
    .join('')}`;

const testingHtml = `
  ${bullets([
    `Conducted usability tests with ${testing.participants.length} participants, using the Figma prototype on their own phones`,
    ...testing.participants.map((p) => `${p.id}: ${p.background} (${p.location})`),
    testing.method,
    ...testing.workflows.map((w) => `${w.role} workflow: ${w.task}`),
  ])}
  ${testing.quotes.map((q) => `<blockquote class="pp-quote"><p>“${esc(q.text)}”</p><cite>— ${esc(q.participant)}</cite></blockquote>`).join('')}`;

// Findings as prose: problem in bold, then issue type, impact and the proposed fix.
const issuesHtml = testing.findings
  .map(
    (f) => `<h4>${esc(f.mode)}</h4>
      <ul class="pp-list">${f.rows
        .map(([problem, type, impact, fix]) => `<li><strong>${esc(problem)}.</strong> ${esc(type)} — ${esc(impact)}. Proposed: ${esc(fix)}.</li>`)
        .join('')}</ul>`,
  )
  .join('');

const iterationsHtml = `
  <p class="pp-lead">Based on usability testing, we refined:</p>
  <div class="pp-solutions">${iterations
    .map(
      (it) => `<article class="pp-solution">
        ${phone(it.screen, { width: 130 })}
        <div>
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.why)} <strong>${esc(it.change)}</strong></p>
        </div>
      </article>`,
    )
    .join('')}</div>
  <h4>Next steps</h4>
  ${bullets(testing.futurePlan)}
  <p><a href="${esc(site.links.earlierPrototype)}">Open the earlier interactive prototype (Figma) →</a></p>`;

const links = (items) => items.map((r) => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.label)}</a></li>`).join('');

const referencesHtml = `
  <h4>Research</h4>
  <ol class="pp-refs">${links(researchSources)}</ol>
  <h4>Design assets</h4>
  ${bullets(assetCredits.map((c) => `${c.label}: ${c.text}`))}
  <h4>Photos in app screens and slides</h4>
  <p>Animal and landscape photos are not our own. Sources as listed in our decks:</p>
  <ul class="pp-refs pp-refs--photos">${links(photoCredits)}</ul>`;

/** Row markup followed by that row's deck slides. */
function row(id, html) {
  const slides = evidence[id] ?? [];
  return slides.length ? `${html}<div class="pp-figures">${slides.map(slideFigure).join('')}</div>` : html;
}

export function render() {
  const rows = {
    research: researchHtml,
    personas: personasHtml,
    problem: problemHtml,
    journey: journeyHtml,
    features: featuresHtml,
    wireflows: wireflowHtml,
    'style-guide': styleGuideHtml(),
    'final-ui': galleryHtml,
    testing: testingHtml,
    issues: issuesHtml,
    iterations: iterationsHtml,
    references: referencesHtml,
  };
  mount('[data-render="meta"]', metaHtml);
  for (const [id, html] of Object.entries(rows)) mount(`[data-render="${id}"]`, row(id, html));
  initLightbox(document.querySelector('[data-render="final-ui"]'));
  restoreHash();
}
