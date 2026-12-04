// Scroll-driven key-path walkthrough: one sticky phone whose screen follows the active step.
// Active only on wide screens with motion allowed (same media query as the CSS);
// otherwise steps render stacked with their own phone image (static, no observer).

const STICKY_MQ = '(min-width: 60rem) and (prefers-reduced-motion: no-preference)';

/** @param {HTMLElement} root .walkthrough element */
export function initWalkthrough(root) {
  if (!root) return;
  const mq = window.matchMedia(STICKY_MQ);
  const steps = [...root.querySelectorAll('.wt-step')];
  const shots = [...root.querySelectorAll('.walkthrough__sticky img')];
  const dots = [...root.querySelectorAll('.wt-progress li')];
  const live = root.querySelector('.walkthrough__live');
  let io = null;
  let current = -1;

  const activate = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, n) => s.classList.toggle('is-active', n === i));
    shots.forEach((img, n) => img.classList.toggle('is-active', n === i));
    dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
    if (live) live.textContent = `Step ${i + 1} of ${steps.length}: ${steps[i].querySelector('h3').textContent}`;
  };

  const start = () => {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) activate(steps.indexOf(e.target));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.forEach((s) => io.observe(s));
    activate(0);
  };

  const stop = () => {
    io?.disconnect();
    io = null;
    current = -1;
    steps.forEach((s) => s.classList.remove('is-active'));
  };

  const sync = () => (mq.matches ? start() : stop());
  mq.addEventListener('change', () => {
    stop();
    sync();
  });
  sync();
}
