// Process page: one row per week, built from src/content/process.js.
// Layout follows a simple case-study pattern: week + title on the left, story on the right,
// with that week's deck slides at the end of the story.
import { assetCredits, photoCredits, researchSources } from '../../content/credits.js';
import { stats } from '../../content/landing.js';
import {
  chipTokens, evidence, featureMatrix, fourW, hmw, iterations, journey, personas, problems,
  recoveryPaths, swatches, targetUsers, testing, typeRationale, voice, weekLeads, wireflow,
} from '../../content/process.js';
import { site } from '../../content/site.js';
import { phone, slideFigure } from '../assets.js';
import { restoreHash } from '../nav.js';
import { esc, mount } from '../util.js';

/** Chevron bullet list (the page's main list style). */
const bullets = (items) => `<ul class="pp-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Sub-heading inside a week; `id` keeps older deep links (e.g. #personas) working. */
const sub = (id, title) => `<h4 id="${id}">${esc(title)}</h4>`;

function table(caption, cols, rows, cls = '') {
  const head = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = rows
    .map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}">
    <table class="table ${cls}"><caption class="visually-hidden">${esc(caption)}</caption>
    <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

// ---------- week 1: research & finding the problem ----------
const week1 = `
  ${bullets(problems)}
  <div class="pp-cards">
    <section class="pp-card" aria-labelledby="interest-title">
      <h4 id="interest-title">A wealth of data indicates public interest in wildlife</h4>
      <ul class="pp-stats">${stats
        .map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)}</li>`)
        .join('')}</ul>
    </section>
    <section class="pp-card" aria-labelledby="users-title">
      <h4 id="users-title">Target Users and Goals</h4>
      ${targetUsers.map((u) => `<h5>${esc(u.group)}</h5>${bullets(u.goals)}`).join('')}
    </section>
  </div>`;

// ---------- week 2: wireframes & potential users ----------
const week2 = `
  ${sub('personas', 'Potential users')}
  <div class="pp-cols pp-cols--2">${personas
    .map(
      (p) => `<article class="persona">
        <h5 class="persona__name">${esc(p.name)} <span>${esc(p.meta)}</span></h5>
        <p>${esc(p.tag)}</p>
        <h6>Goals</h6>${bullets(p.goals)}
        <h6>Challenges</h6>${bullets(p.challenges)}
        <p><strong>Scenario.</strong> ${esc(p.scenario)}</p>
      </article>`,
    )
    .join('')}</div>
  ${sub('journey', 'Zoey’s experience map')}
  ${table('Experience map, scrolls horizontally', ['Stage', ...journey.stages.map((s) => `${s.n} ${s.stage}`)],
    journey.rows.map((row, i) => [row, ...journey.stages.map((s) => s.cells[i])]), 'table--journey')}
  <p><strong>Recovery paths:</strong> ${journey.recovery.map((r) => `${esc(r.name)} — ${esc(r.text)}`).join(' ')}</p>
  ${sub('features', 'Features by mode')}
  ${table('Core features by mode', featureMatrix.cols, featureMatrix.rows, 'table--wide')}`;

// ---------- week 3: user flow, interaction & first theme ----------
const week3 = `
  ${sub('problem', 'How might we')}
  <p class="pp-statement">${esc(hmw)}</p>
  <dl class="pp-facts">${fourW.map((w) => `<div><dt>${esc(w.k)}</dt><dd>${esc(w.v)}</dd></div>`).join('')}</dl>
  ${sub('wireflows', 'A safe way out at every step')}
  ${bullets(recoveryPaths)}`;

// ---------- week 4: confirmed style, interaction & mockup ----------
// Colour values are read from tokens.css so the guide always matches the site.
function week4() {
  const css = getComputedStyle(document.documentElement);
  const value = (t) => css.getPropertyValue(t).trim().toUpperCase();
  return `
    ${sub('style-guide', 'Our confirmed style')}
    <ul class="pp-swatches">${swatches
      .map((s) => `<li><span style="background:var(${s.token})"></span><code>${esc(value(s.token))}</code>${esc(s.name)}</li>`)
      .join('')}</ul>
    <p class="pp-chips">${chipTokens.map((t) => `<span class="chip" style="--chip-bg:var(${t})">${esc(value(t))}</span>`).join('')}</p>
    <div class="pp-cols pp-cols--2">
      <div><p class="pp-type">Afacad</p><p>${esc(typeRationale.afacad)}</p></div>
      <div><p class="pp-type accent">Hi, Zoey</p><p>Pacifico — ${esc(typeRationale.pacifico)}</p></div>
    </div>
    <h5>Voice</h5>
    ${bullets(voice)}
    ${sub('final-mockup', 'Interaction and mockup: the beginner record flow')}
    <ol class="pp-screens" tabindex="0" aria-label="Beginner record flow, scrolls horizontally">${wireflow
      .map((w) => `<li>${phone(w.screen, { width: 120 })}<span>${esc(w.label)}</span></li>`)
      .join('')}</ol>`;
}

// ---------- week 5: user testing & changes ----------
// Findings as prose: problem in bold, then issue type, impact and the proposed fix.
const week5 = `
  ${bullets([
    `Conducted usability tests with ${testing.participants.length} participants, using the Figma prototype on their own phones`,
    ...testing.participants.map((p) => `${p.id}: ${p.background} (${p.location})`),
    testing.method,
    ...testing.workflows.map((w) => `${w.role} workflow: ${w.task}`),
  ])}
  ${testing.quotes.map((q) => `<blockquote class="pp-quote"><p>“${esc(q.text)}”</p><cite>— ${esc(q.participant)}</cite></blockquote>`).join('')}
  ${sub('issues', 'Design issues')}
  ${testing.findings
    .map(
      (f) => `<h5>${esc(f.mode)}</h5>
        <ul class="pp-list">${f.rows
          .map(([problem, type, impact, fix]) => `<li><strong>${esc(problem)}.</strong> ${esc(type)} — ${esc(impact)}. Proposed: ${esc(fix)}.</li>`)
          .join('')}</ul>`,
    )
    .join('')}
  ${sub('iterations', 'Changes we made')}
  <div class="pp-solutions">${iterations
    .map(
      (it) => `<article class="pp-solution">
        ${phone(it.screen, { width: 130 })}
        <div>
          <h5>${esc(it.title)}</h5>
          <p>${esc(it.why)} <strong>${esc(it.change)}</strong></p>
        </div>
      </article>`,
    )
    .join('')}</div>
  <h5>Next steps</h5>
  ${bullets(testing.futurePlan)}
  <p><a href="${esc(site.links.earlierPrototype)}">Open the earlier interactive prototype (Figma) →</a></p>`;

// ---------- references ----------
const links = (items) => items.map((r) => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.label)}</a></li>`).join('');

const references = `
  <h4>Research</h4>
  <ol class="pp-refs">${links(researchSources)}</ol>
  <h4>Design assets</h4>
  ${bullets(assetCredits.map((c) => `${c.label}: ${c.text}`))}
  <h4>Photos in app screens and slides</h4>
  <p>Animal and landscape photos are not our own. Sources as listed in our decks:</p>
  <ul class="pp-refs pp-refs--photos">${links(photoCredits)}</ul>`;

/** Week intro, story, then that week's deck slides. */
function row(id, html) {
  const lead = weekLeads[id] ? `<p class="pp-lead">${esc(weekLeads[id])}</p>` : '';
  const slides = evidence[id] ?? [];
  const figures = slides.length ? `<div class="pp-figures">${slides.map(slideFigure).join('')}</div>` : '';
  return lead + html + figures;
}

export function render() {
  const rows = {
    research: week1,
    wireframes: week2,
    flows: week3,
    mockup: week4(),
    testing: week5,
    references,
  };
  for (const [id, html] of Object.entries(rows)) mount(`[data-render="${id}"]`, row(id, html));
  restoreHash();
}
