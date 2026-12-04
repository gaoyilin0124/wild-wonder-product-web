// Process page: all sections from src/content/process.js; style guide read live from tokens.css.
import { assetCredits, photoCredits, researchSources } from '../../content/credits.js';
import { stats, testingChanges } from '../../content/landing.js';
import {
  chipTokens, featureMatrix, researchFindings, fourW, hmw, iterations, journey, personas, sections, swatches,
  targetUsers, testing, timeline, typeRationale, voice, wireflow, wireflowEvidence,
} from '../../content/process.js';
import { site } from '../../content/site.js';
import { flows, screens } from '../../content/walkthrough.js';
import { phone } from '../assets.js';
import { initLightbox } from '../lightbox.js';
import { initSectionNav, restoreHash } from '../nav.js';
import { esc, mount, sourceTag, tbd, tbdInline } from '../util.js';

const list = (items) => items.map((i) => `<li>${esc(i)}</li>`).join('');

const evidenceSlot = (evidence, label) =>
  evidence ? `<img src="${esc(evidence.src)}" alt="${esc(evidence.alt)}" loading="lazy">` : tbd(label);

function table({ caption, cols, rows, cls = '', rowHeader = true }) {
  const head = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = rows
    .map(
      (r) =>
        `<tr>${r
          .map((cell, i) => (i === 0 && rowHeader ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`))
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}">
    <table class="table ${cls}"><caption class="visually-hidden">${esc(caption)}</caption>
    <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const renderSubnav = () =>
  `<ul role="list">${sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.label)}</a></li>`).join('')}</ul>`;

const renderTimeline = () =>
  timeline
    .map(
      (t) => `<li data-reveal>
        <span class="timeline__n">Deck ${t.n}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.text)}</p>
        ${evidenceSlot(t.evidence, `deck ${t.n} cover slide`)}
      </li>`,
    )
    .join('');

function renderResearch() {
  const statRows = stats
    .map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)} ${sourceTag(s.source)}</li>`)
    .join('');
  const users = targetUsers
    .map((u) => `<div class="card card--flat" data-reveal><h3 style="font-size:1.125rem">${esc(u.group)}</h3><ul style="margin-top:.5rem;padding-left:1.1rem">${list(u.goals)}</ul></div>`)
    .join('');
  return `
    <h3 class="sub-h">Evidence of public interest</h3>
    <ul class="refs" style="list-style:disc">${statRows}</ul>
    <h3 class="sub-h">Research findings</h3>
    <ol class="refs">${list(researchFindings)}</ol>
    <h3 class="sub-h">Target users &amp; goals</h3>
    <div class="grid" style="--grid-min:15rem">${users}</div>
    <div class="evidence-grid">${tbd('deck slide — Research findings and design opportunity (376:834)')}${tbd('deck slide — Evidence of public interest (376:839)')}</div>`;
}

const renderPersonas = () =>
  personas
    .map(
      (p) => `<article class="persona card" data-reveal>
        <div class="persona__head">
          <span class="persona__avatar" aria-hidden="true">${esc(p.name[0])}</span>
          <div><h3>${esc(p.name)}</h3><p class="persona__meta">${esc(p.meta)}</p></div>
        </div>
        <p>${esc(p.tag)}</p>
        <div class="persona__cols">
          <div><h4>Goals</h4><ul>${list(p.goals)}</ul></div>
          <div><h4>Challenges</h4><ul>${list(p.challenges)}</ul></div>
        </div>
        <p class="persona__scenario"><strong>Scenario.</strong> ${esc(p.scenario)}</p>
        ${evidenceSlot(p.evidence, `persona slide — ${p.name}`)}
      </article>`,
    )
    .join('');

const renderProblem = () => `
  <blockquote class="hmw" data-reveal><p>${esc(hmw)}</p></blockquote>
  <dl class="four-w">${fourW.map((w) => `<div><dt>${esc(w.k)}</dt><dd>${esc(w.v)}</dd></div>`).join('')}</dl>`;

function renderJourney() {
  const head = `<th scope="col">Stage</th>${journey.stages.map((s) => `<th scope="col"><span>${esc(s.n)}</span>${esc(s.stage)}</th>`).join('')}`;
  const body = journey.rows
    .map((r, i) => `<tr><th scope="row">${esc(r)}</th>${journey.stages.map((s) => `<td>${esc(s.cells[i])}</td>`).join('')}</tr>`)
    .join('');
  const recovery = journey.recovery.map((r) => `<li><strong>${esc(r.name)}</strong>${esc(r.text)}</li>`).join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Experience map, scrolls horizontally">
      <table class="table table--journey"><caption class="visually-hidden">Zoey’s experience map in eight stages</caption>
      <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
    <h3 class="sub-h">Recovery paths</h3>
    <ul class="recovery" role="list">${recovery}</ul>
    <div class="evidence-grid">${evidenceSlot(journey.evidence, 'deck slide — Experience map (376:969)')}</div>`;
}

const renderFeatures = () =>
  table({ caption: 'Core features by mode', cols: featureMatrix.cols, rows: featureMatrix.rows, cls: 'table--wide' });

function renderWireflow() {
  const steps = wireflow
    .map(
      (w) => `<li>
        ${phone(w.screen, { width: 116 })}
        <span class="wireflow__label">${esc(w.label)}</span>
        ${w.branch ? `<span class="wireflow__branch">alt: ${esc(w.branch)}</span>` : ''}
      </li>`,
    )
    .join('');
  return `<ol class="wireflow" role="list" tabindex="0" aria-label="Beginner record flow, scrolls horizontally">${steps}</ol>
    <div class="evidence-grid">${wireflowEvidence.map((e) => evidenceSlot(e.evidence, e.label)).join('')}</div>`;
}

function renderStyleGuide() {
  const css = getComputedStyle(document.documentElement);
  const val = (t) => css.getPropertyValue(t).trim().toUpperCase();
  const sw = swatches
    .map(
      (s) => `<li class="swatch">
        <div class="swatch__color" style="background:var(${s.token})"></div>
        <div class="swatch__info"><code>${esc(s.token)}</code><code>${esc(val(s.token))}</code><span>${esc(s.name)}</span></div>
      </li>`,
    )
    .join('');
  const chips = chipTokens
    .map((t) => `<span class="chip" style="--chip-bg:var(${t})">${esc(val(t))}</span>`)
    .join('');
  const scale = [
    ['80', 'var(--fs-hero)', 700, 'Hero'],
    ['40', 'var(--fs-h2)', 700, 'Section heading'],
    ['28', 'var(--fs-h3)', 600, 'Sub heading'],
    ['20', 'var(--fs-lead)', 400, 'Lead paragraph'],
    ['17', 'var(--fs-body)', 400, 'Body text'],
  ]
    .map(([px, fs, w, label]) => `<li><code>${px}px · ${w}</code><span style="font-size:${fs};font-weight:${w}">${label}</span></li>`)
    .join('');
  return `
    <h3 class="sub-h">Colour</h3>
    <ul class="swatches" role="list">${sw}</ul>
    <div class="cluster chip-row" aria-label="Label chip colours">${chips}</div>
    <p style="margin-top:1rem;font-size:var(--fs-sm);color:var(--grey-600)">Values read live from <code>tokens.css</code>. Coral fails contrast on the cream background (2.55:1), so it is used for decoration only.</p>

    <h3 class="sub-h">Typography</h3>
    <div class="type-specimens">
      <div class="specimen card card--flat">
        <div class="specimen__sample">Afacad</div>
        <div class="specimen__weights">
          <span style="font-weight:400">Regular 400 — Keep your distance</span>
          <span style="font-weight:500">Medium 500 — Keep your distance</span>
          <span style="font-weight:600">SemiBold 600 — Keep your distance</span>
          <span style="font-weight:700">Bold 700 — Keep your distance</span>
        </div>
        <p>${esc(typeRationale.afacad)}</p>
      </div>
      <div class="specimen card card--flat">
        <div class="specimen__sample accent" style="color:var(--green-700)">Hi, Zoey</div>
        <p>Pacifico · ${esc(typeRationale.pacifico)}</p>
      </div>
    </div>
    <h3 class="sub-h">Website type scale</h3>
    <ul class="scale" role="list">${scale}</ul>

    <h3 class="sub-h">Components</h3>
    <div class="component-demo card card--flat">
      <div class="cluster"><button class="btn" type="button">Primary button</button><button class="btn btn--secondary" type="button">Main button</button><a class="text-link" href="#style-guide">View Safety Guide →</a></div>
      <div class="cluster">
        <span class="chip" style="--chip-bg:var(--chip-4)">Reviewed</span>
        <span class="chip" style="--chip-bg:var(--chip-8)">Uncertain</span>
        <span class="chip" style="--chip-bg:var(--chip-2)">Submitted</span>
        <span class="chip" style="--chip-bg:var(--chip-1)">In review</span>
      </div>
      ${tbd('style guide slides — components (837:1578), type (837:1654), colour (837:1511)')}
    </div>

    <h3 class="sub-h">Voice &amp; microcopy</h3>
    <ul class="voice" role="list">${list(voice)}</ul>`;
}

function renderTesting() {
  const wf = testing.workflows
    .map((w) => `<li class="card card--flat"><strong style="color:var(--navy)">${esc(w.role)}</strong><p>${esc(w.task)}</p></li>`)
    .join('');
  const participants = table({
    caption: 'Participants',
    cols: ['Participant', 'Background', 'Location'],
    rows: testing.participants.map((p) => [p.id, p.background, p.location]),
  });
  const findings = testing.findings
    .map((f) => `<h4 class="sub-h" style="font-size:1.125rem">${esc(f.mode)}</h4>${table({ caption: `${f.mode} findings`, cols: testing.findingCols, rows: f.rows, cls: 'table--wide' })}`)
    .join('');
  const quotes = testingChanges
    .map(({ participant: who, quote: q }) => `<blockquote data-reveal><p>“${esc(q)}”</p><cite>— ${esc(who)}</cite></blockquote>`)
    .join('');
  const locationNote = testing.locationNote
    ? `<p>${esc(testing.locationNote)}</p>`
    : `<p style="margin-top:.75rem">${tbdInline('session location — deck overview says “SFU Surrey”, participant notes list the locations above (I11)')}</p>`;
  return `
    <p class="lead-text">${esc(testing.method)}</p>
    <h3 class="sub-h">Three workflows</h3>
    <ul class="workflows" role="list">${wf}</ul>
    <h3 class="sub-h">Participants</h3>
    ${participants}
    ${locationNote}
    <h3 class="sub-h">What participants said</h3>
    <div class="quotes">${quotes}</div>
    <h3 class="sub-h">Findings</h3>
    ${findings}
    <h3 class="sub-h">Future plan</h3>
    <ul class="refs" style="list-style:disc">${list(testing.futurePlan)}</ul>
    <div class="evidence-grid">${evidenceSlot(testing.evidence, 'testing photos / session notes')}</div>`;
}

function iterFigure(label, file, tbdLabel) {
  return `<figure>${file ? phone(file, { width: 140 }) : tbd(tbdLabel)}<figcaption>${esc(label)}</figcaption></figure>`;
}

function renderIterations() {
  const items = iterations
    .map(
      (it) => `<li class="iteration card" data-reveal>
        <div>
          <h3>${esc(it.title)}</h3>
          <dl><div><dt>Why</dt><dd>${esc(it.why)}</dd></div><div><dt>Change</dt><dd>${esc(it.change)}</dd></div></dl>
        </div>
        <div class="iteration__pair">
          ${iterFigure('Before', it.before, 'earlier iteration screen')}
          ${iterFigure('After', it.after, it.afterTbd ?? 'final screen')}
        </div>
      </li>`,
    )
    .join('');
  const proto = site.links.earlierPrototype
    ? `<p style="margin-top:2rem"><a class="text-link" href="${esc(site.links.earlierPrototype)}" rel="noopener">Open the earlier interactive prototype (Figma, earlier iteration) →</a></p>`
    : '';
  return `<ul class="iterations" role="list">${items}</ul>
    <div class="evidence-grid">${tbd('sketches / early wireframes')}${tbd('earlier “Interactive mockup” iteration screens')}</div>${proto}`;
}

function renderGallery() {
  return flows
    .map((f) => {
      const items = screens
        .filter((s) => s.flow === f.id)
        .map(
          (s) => `<li><button class="gallery__btn" type="button" data-lightbox="${esc(s.file)}" aria-label="Enlarge: ${esc(s.title)}">
            ${phone(s.file, { width: 110, decorative: true })}
            <span>${esc(s.title)}</span>
            ${!s.rightsCleared ? '<span class="rights-flag">photo rights TBD</span>' : ''}
          </button></li>`,
        )
        .join('');
      return `<div class="gallery-group"><h3>${esc(f.title)}</h3><ul class="gallery" role="list">${items}</ul></div>`;
    })
    .join('');
}

function renderReferences() {
  const src = researchSources.map((r) => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.label)}</a></li>`).join('');
  const credits = assetCredits.map((c) => `<li><strong>${esc(c.label)}:</strong> ${esc(c.text)}</li>`).join('');
  const photos = photoCredits
    ? `<ul class="refs">${photoCredits.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`
    : tbd('photo credits — animal photos inside app screens are third-party; licences/credits not cleared yet');
  return `
    <h3 class="sub-h">Research sources</h3>
    <ol class="refs">${src}</ol>
    <h3 class="sub-h">Credits</h3>
    <ul class="refs" style="list-style:disc">${credits}</ul>
    <h3 class="sub-h">Photos</h3>
    ${photos}`;
}

export function render() {
  const nav = mount('[data-render="subnav"]', renderSubnav());
  mount('[data-render="timeline"]', renderTimeline());
  mount('[data-render="research"]', renderResearch());
  mount('[data-render="personas"]', renderPersonas());
  mount('[data-render="problem"]', renderProblem());
  mount('[data-render="journey"]', renderJourney());
  mount('[data-render="features"]', renderFeatures());
  mount('[data-render="wireflows"]', renderWireflow());
  mount('[data-render="style-guide"]', renderStyleGuide());
  mount('[data-render="testing"]', renderTesting());
  mount('[data-render="iterations"]', renderIterations());
  const gallery = mount('[data-render="gallery"]', renderGallery());
  mount('[data-render="references"]', renderReferences());

  initSectionNav(nav);
  initLightbox(gallery, { showRights: true });
  restoreHash();
}
