// Hand-drawn inline SVG icons (stroke = currentColor). All decorative → aria-hidden.

const svg = (body, vb = '0 0 24 24') =>
  `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  // Safe: shield with check
  safe: svg('<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  // Identify: magnifier over leaf
  identify: svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M8 12.5c0-2.6 1.8-4.6 5-4.9-.2 3.2-2.2 5-4.9 5Zm0 0 2.2-2.2"/>'),
  // Protect: map pin with eye-slash
  protect: svg('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><path d="M9 10c1.6-1.8 4.4-1.8 6 0-1.6 1.8-4.4 1.8-6 0Z"/><path d="m8.5 7 7 6"/>'),
  // Contribute: connected nodes
  contribute: svg('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="m8.3 7 7.3.5M7.2 8.3l3.6 7.5M16.8 9.3l-3.6 6.5"/>'),
  // roles
  beginner: svg('<path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/><circle cx="12" cy="8" r="4"/><path d="M16.5 3.5 19 6"/>'),
  advanced: svg('<path d="m3 19 6.5-11 4 6 2.5-3.5L21 19H3Z"/><path d="M9.5 8 8 5.5"/><path d="M8 5.5h3"/>'),
  reviewer: svg('<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5h6v3H9z"/><path d="m8.5 13 2.5 2.5 4.5-5"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowDown: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  prev: svg('<path d="M15 5l-7 7 7 7"/>'),
  next: svg('<path d="M9 5l7 7-7 7"/>'),
  play: svg('<path d="M7 4.5v15l12-7.5-12-7.5Z"/>'),
};

// Brand mark: paw-print inside a leaf-ish badge.
export const brandMark = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="10" fill="#4E645B"/><g fill="#FCF9F0"><ellipse cx="16" cy="20" rx="5.2" ry="4.4"/><circle cx="9.6" cy="14" r="2.3"/><circle cx="13.6" cy="9.8" r="2.3"/><circle cx="18.4" cy="9.8" r="2.3"/><circle cx="22.4" cy="14" r="2.3"/></g></svg>`;

// Figma logo for the Prototype link.
export const figmaMark = `<svg viewBox="0 0 38 57" aria-hidden="true" focusable="false"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>`;

// Decorative topographic contour lines.
export const contours = `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.4">
<path d="M-20 420c90-60 160-40 230-90s110-150 230-150 190 110 380 60"/>
<path d="M-20 460c100-60 180-30 250-80s120-140 230-140 190 120 360 80"/>
<path d="M-20 500c110-50 200-20 270-70s130-120 230-120 200 120 340 100"/>
<path d="M-20 540c120-40 210-10 290-60s140-100 230-100 210 110 320 110"/>
<path d="M520 60c50-30 120-20 150 20s20 90-40 100-150-10-150-60 10-40 40-60Z"/>
<path d="M545 80c30-18 80-12 100 12s10 55-25 60-95-5-95-35 0-25 20-37Z"/>
<path d="M90 120c40-50 120-60 160-20s10 100-60 110-130-40-100-90Z"/>
<path d="M115 128c25-30 75-36 100-12s5 60-38 66-80-24-62-54Z"/>
</svg>`;
