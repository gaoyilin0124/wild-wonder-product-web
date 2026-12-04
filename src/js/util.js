const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
}

export function mount(selector, markup) {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = markup;
  else console.warn(`[render] mount not found: ${selector}`);
}
