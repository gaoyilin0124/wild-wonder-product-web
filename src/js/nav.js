// Header border on scroll, and re-scroll to the URL hash after a page renders its content.

export function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const sentinel = document.createElement('div');
  sentinel.className = 'scroll-sentinel';
  sentinel.setAttribute('aria-hidden', 'true');
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
}

/** Content is rendered after load → re-apply the URL hash so deep links land on target. */
export function restoreHash() {
  const id = location.hash.slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'auto' }));
  // images above the target may still shift layout; settle once more after load
  window.addEventListener('load', () => target.scrollIntoView({ block: 'start', behavior: 'auto' }), { once: true });
}
