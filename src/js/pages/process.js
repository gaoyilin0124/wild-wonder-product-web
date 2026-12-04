// Process page: builds every section from src/content/process.js.
import { assetCredits, photoCredits, researchSources } from '../../content/credits.js';
import { stats, testingChanges } from '../../content/landing.js';
import {
  chipTokens, earlierPrototype, featureMatrix, fourW, hmw, iterations, journey, personas, researchFindings,
  swatches, targetUsers, testing, timeline, typeRationale, voice, wireflow, wireflowEvidence,
} from '../../content/process.js';
import { flows, screens } from '../../content/walkthrough.js';
import { screenImg } from '../assets.js';
import { initLightbox } from '../lightbox.js';
import { esc, fill, listItems, sourceTag, tbd } from '../util.js';

// Evidence (slides, photos) is null until exported from Figma → show a TBD note instead.
const evidence = (item, label) =>
  item ? `<img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy">` : tbd(label);

/** Table with the first cell of each row as a row header. */
function table(caption, cols, rows, wide = false) {
  const head = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = rows
    .map((row) => `<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}">
    <table${wide ? ' class="table--wide"' : ''}><caption class="visually-hidden">${esc(caption)}</caption>
    <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const timelineHtml = timeline
  .map((t) => `<li class="card"><p class="muted">Deck ${t.n}</p><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${evidence(t.evidence, `deck ${t.n} cover slide`)}</li>`)
  .join('');

const researchHtml = `
  <h3>Evidence of public interest</h3>
  <ul>${stats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)} ${sourceTag(s.source)}</li>`).join('')}</ul>
  <h3>Research findings</h3>
  <ol>${listItems(researchFindings)}</ol>
  <h3>Target users and goals</h3>
  <ul class="grid">${targetUsers.map((u) => `<li class="card"><h4>${esc(u.group)}</h4><ul>${listItems(u.goals)}</ul></li>`).join('')}</ul>`;

const personasHtml = personas
  .map(
    (p) => `<article class="card">
      <h3>${esc(p.name)} <span class="muted">· ${esc(p.meta)}</span></h3>
      <p>${esc(p.tag)}</p>
      <h4>Goals</h4><ul>${listItems(p.goals)}</ul>
      <h4>Challenges</h4><ul>${listItems(p.challenges)}</ul>
      <p><strong>Scenario:</strong> ${esc(p.scenario)}</p>
    </article>`,
  )
  .join('');

const problemHtml = `
  <blockquote><p>${esc(hmw)}</p></blockquote>
  ${table('Who, what, when, where', ['', 'Answer'], fourW.map((w) => [w.k, w.v]))}`;

const journeyHtml = `
  ${table('Experience map, eight stages', ['', ...journey.stages.map((s) => `${s.n} ${s.stage}`)],
    journey.rows.map((row, i) => [row, ...journey.stages.map((s) => s.cells[i])]), true)}
  <h3>Recovery paths</h3>
  <ul>${journey.recovery.map((r) => `<li><strong>${esc(r.name)}:</strong> ${esc(r.text)}</li>`).join('')}</ul>
  ${evidence(journey.evidence, 'deck slide — Experience map (376:969)')}`;

const featuresHtml = table('Core features by mode', featureMatrix.cols, featureMatrix.rows, true);

const wireflowHtml = `
  <ol class="screen-row">${wireflow
    .map((w) => `<li>${screenImg(w.screen, { alt: '', sizes: '130px' })}<strong>${esc(w.label)}</strong>${w.branch ? `<br><span class="muted">alt: ${esc(w.branch)}</span>` : ''}</li>`)
    .join('')}</ol>
  ${wireflowEvidence.map((e) => evidence(e.evidence, e.label)).join('')}`;

// Colour values are read from tokens.css so the guide always matches the site.
function styleGuideHtml() {
  const css = getComputedStyle(document.documentElement);
  const value = (token) => css.getPropertyValue(token).trim().toUpperCase();
  return `
    <h3>Colour</h3>
    <ul class="grid">${swatches
      .map((s) => `<li><div class="swatch" style="background:var(${s.token})"></div><code>${esc(value(s.token))}</code><br><span class="muted">${esc(s.name)}</span></li>`)
      .join('')}</ul>
    <p>${chipTokens.map((t) => `<span class="chip" style="--chip-bg:var(${t})">${esc(value(t))}</span>`).join('')}</p>
    <p class="muted">Coral fails contrast on the cream background (2.55:1), so it is never used for text.</p>
    <h3>Typography</h3>
    <p><strong>Afacad</strong> (400–700) — ${esc(typeRationale.afacad)}</p>
    <p><strong class="accent">Pacifico</strong> — ${esc(typeRationale.pacifico)}</p>
    <h3>Voice and microcopy</h3>
    <ul>${listItems(voice)}</ul>`;
}

const testingHtml = `
  <p>${esc(testing.method)}</p>
  <h3>Three workflows</h3>
  <ul>${testing.workflows.map((w) => `<li><strong>${esc(w.role)}:</strong> ${esc(w.task)}</li>`).join('')}</ul>
  <h3>Participants</h3>
  ${table('Participants', ['Participant', 'Background', 'Location'], testing.participants.map((p) => [p.id, p.background, p.location]))}
  ${testing.locationNote ? `<p>${esc(testing.locationNote)}</p>` : tbd('confirm testing location')}
  <h3>What participants said</h3>
  ${testingChanges.map((c) => `<blockquote>“${esc(c.quote)}” <cite>— ${esc(c.participant)}</cite></blockquote>`).join('')}
  <h3>Findings</h3>
  ${testing.findings.map((f) => `<h4>${esc(f.mode)}</h4>${table(`${f.mode} findings`, testing.findingCols, f.rows, true)}`).join('')}
  <h3>Future plan</h3>
  <ul>${listItems(testing.futurePlan)}</ul>
  ${evidence(testing.evidence, 'testing photos / session notes')}`;

const iterationsHtml = `
  <ul class="grid">${iterations
    .map(
      (it) => `<li class="card">
        <h3>${esc(it.title)}</h3>
        <p><strong>Why:</strong> ${esc(it.why)}</p>
        <p><strong>Change:</strong> ${esc(it.change)}</p>
        ${it.after ? screenImg(it.after) : tbd(it.afterTbd)}
      </li>`,
    )
    .join('')}</ul>
  ${tbd('before screens: sketches, early wireframes and the earlier “Interactive mockup” iteration')}
  <p><a href="${esc(earlierPrototype)}">Open the earlier interactive prototype (Figma) →</a></p>`;

const galleryHtml = flows
  .map((flow) => {
    const items = screens
      .filter((s) => s.flow === flow.id)
      .map(
        (s) => `<li><button type="button" data-lightbox="${esc(s.file)}">
          ${screenImg(s.file, { alt: '', sizes: '130px' })}
          ${esc(s.title)}${s.rightsCleared ? '' : ' <span class="source-tbd">photo rights TBD</span>'}
        </button></li>`,
      )
      .join('');
    return `<h3>${esc(flow.title)}</h3><ul class="gallery">${items}</ul>`;
  })
  .join('');

const referencesHtml = `
  <h3>Research sources</h3>
  <ol>${researchSources.map((r) => `<li><a href="${esc(r.url)}">${esc(r.label)}</a></li>`).join('')}</ol>
  <h3>Credits</h3>
  <ul>${assetCredits.map((c) => `<li><strong>${esc(c.label)}:</strong> ${esc(c.text)}</li>`).join('')}</ul>
  <h3>Photos</h3>
  ${photoCredits ? `<ul>${listItems(photoCredits)}</ul>` : tbd('photo credits — animal photos inside app screens are third-party; licences not cleared yet')}`;

/** Content is added after the page loads, so jump to the #section in the URL again. */
function scrollToHash() {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

export function render() {
  fill('timeline', timelineHtml);
  fill('research', researchHtml);
  fill('personas', personasHtml);
  fill('problem', problemHtml);
  fill('journey', journeyHtml);
  fill('features', featuresHtml);
  fill('wireflows', wireflowHtml);
  fill('style-guide', styleGuideHtml());
  fill('testing', testingHtml);
  fill('iterations', iterationsHtml);
  initLightbox(fill('gallery', galleryHtml));
  fill('references', referencesHtml);
  scrollToHash();
}
