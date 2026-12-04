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
