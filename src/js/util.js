// Small rendering helpers. All content strings go through esc() before entering markup.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** @param {unknown} value @returns {string} */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
}

/**
 * Fill the first element matching `selector` with markup; warn if the page has no such element.
 * @param {string} selector
 * @param {string} markup
 */
export function mount(selector, markup) {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = markup;
  else console.warn(`[render] mount not found: ${selector}`);
}
