// Small rendering helpers. All content strings go through esc() before entering markup.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** @param {unknown} value @returns {string} */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
}

/**
 * Fill every element matching `selector` with markup. Missing mount = silent no-op only
 * for optional mounts; required mounts warn so broken pages are noticed in dev.
 * @param {string} selector
 * @param {string} markup
 * @param {{ optional?: boolean }} [opts]
 */
export function mount(selector, markup, opts = {}) {
  const el = document.querySelector(selector);
  if (!el) {
    if (!opts.optional) console.warn(`[render] mount not found: ${selector}`);
    return null;
  }
  el.innerHTML = markup;
  return el;
}

/** Visible placeholder for missing material. @param {string} label @param {string} [cls] */
export function tbd(label, cls = '') {
  return `<div class="tbd ${cls}" role="note"><span class="tbd__label">TBD</span><span>${esc(label)}</span></div>`;
}

/** Inline TBD marker. @param {string} label */
export function tbdInline(label) {
  return `<span class="tbd tbd--inline" role="note"><span class="tbd__label">TBD</span>${esc(label)}</span>`;
}

/** "[source TBD]" tag when a claim has no source yet, otherwise a source link. */
export function sourceTag(source) {
  if (!source) return '<span class="source-tbd">[source TBD]</span>';
  return `<a class="source-link" href="${esc(source.url)}" rel="noopener">${esc(source.label)}</a>`;
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
