// Small helpers for building HTML strings from the content files.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape text before putting it into HTML. */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Render a list of strings as <li> items. */
export function listItems(items) {
  return items.map((item) => `<li>${esc(item)}</li>`).join('');
}

/** Visible placeholder for material we don't have yet. */
export function tbd(label) {
  return `<p class="tbd"><strong>TBD</strong> ${esc(label)}</p>`;
}

/** Stats have no confirmed source yet: show "[source TBD]" until one is added. */
export function sourceTag(source) {
  if (!source) return '<span class="source-tbd">[source TBD]</span>';
  return `<a href="${esc(source.url)}">${esc(source.label)}</a>`;
}

/** Put generated HTML into the element marked data-render="<name>". */
export function fill(name, html) {
  const el = document.querySelector(`[data-render="${name}"]`);
  if (!el) throw new Error(`missing [data-render="${name}"] in the page`);
  el.innerHTML = html;
  return el;
}
