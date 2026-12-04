// Site-wide settings.
// DEMO = true  → "Dev preview" ribbon shown.
// DEMO = false → ribbon hidden. TBD markers / [source TBD] tags still render wherever data is
//                null — they disappear only when the data is filled in (Track B).
export const DEMO = true;

export const site = {
  name: 'WildWonder',
  team: 'Team Qing',
  course: 'IAT 334 · D101',
  status: 'Student concept project — WildWonder is not a released app.',
  links: {
    // Final Figma prototype share link (Flows 1–3) — not created yet (Input Gate I3).
    prototype: null,
    // Earlier iteration ("Interactive mockup" page, Flow 3) — process evidence only.
    earlierPrototype:
      'https://www.figma.com/proto/zFOj3MnD7bGpXd4NIabVA0/IAT-334?node-id=320-671&page-id=62%3A82&starting-point-node-id=320%3A683',
  },
  // CTA behaviour not decided yet (Input Gate I2). Demo: honest inline state, collects no data.
  cta: {
    signup: null,
    comingSoon: 'Beta sign-up is coming soon. Nothing was collected — this demo has no form.',
  },
};
