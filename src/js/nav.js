// Header scroll state + in-page section nav (process page): active link + deep links on load.

export function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;';
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
}

/**
 * Highlight the subnav link of the section currently in view.
 * @param {HTMLElement} navEl  element containing <a href="#id"> links
 */
export function initSectionNav(navEl) {
  if (!navEl) return;
  const links = [...navEl.querySelectorAll('a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const visible = new Set();

  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    const active = id ? byId.get(id) : null;
    if (!active) links[0]?.closest('ul').scrollTo({ left: 0 });
    // keep active pill in view in the horizontally scrolling bar (no page scroll)
    if (active) {
      const list = active.closest('ul');
      const left = active.offsetLeft - list.clientWidth / 2 + active.clientWidth / 2;
      list.scrollTo({ left, behavior: 'auto' });
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
      const first = sections.find((s) => visible.has(s.id));
      if (first) setActive(first.id);
      else if (sections[0] && sections[0].getBoundingClientRect().top > window.innerHeight * 0.3) setActive(null);
    },
    { rootMargin: '-30% 0px -60% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}

/** Content is rendered after load → re-apply the URL hash so deep links land on target. */
export function restoreHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'auto' }));
  // images above the target may still shift layout; settle once more after load
  window.addEventListener('load', () => target.scrollIntoView({ block: 'start', behavior: 'auto' }), { once: true });
}
