// Videos (Track B): <video data-lazy-video preload="none" poster muted loop playsinline>
// with <source data-src>. Sources attach only when visible; play while visible; never
// autoplay under reduced motion (poster stays, controls shown).
import { prefersReducedMotion } from './util.js';

export function initLazyVideos(root = document) {
  const videos = [...root.querySelectorAll('video[data-lazy-video]')];
  if (!videos.length) return;
  const reduce = prefersReducedMotion();

  const load = (v) => {
    if (v.dataset.loaded) return;
    v.querySelectorAll('source[data-src]').forEach((s) => (s.src = s.dataset.src));
    v.load();
    v.dataset.loaded = '1';
  };

  if (reduce) {
    videos.forEach((v) => (v.controls = true));
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          load(v);
          if (!reduce) v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.4 },
  );
  videos.forEach((v) => io.observe(v));
}
