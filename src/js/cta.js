// CTA behaviour. Demo: no sign-up backend decided (Input Gate I2) → honest inline
// "coming soon" message. No form fields, no data collected, no network request.
import { site } from '../content/site.js';

export function initCta(root = document) {
  root.querySelectorAll('[data-cta="beta"]').forEach((btn) => {
    const status = document.getElementById(btn.getAttribute('aria-controls'));
    if (!status) return;
    btn.addEventListener('click', () => {
      if (site.cta.signup) {
        window.location.href = site.cta.signup;
        return;
      }
      status.textContent = site.cta.comingSoon;
      btn.setAttribute('aria-expanded', 'true');
    });
  });
}
