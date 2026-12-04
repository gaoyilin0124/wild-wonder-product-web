// Process page content, told week by week. Material comes from our four Figma decks
// (1 Research · 2 Prototyping · 3 WildWonder · 4 Testing and Refining).

// One intro paragraph per week (keyed by the week's section id in process/index.html).
export const weekLeads = {
  research: 'Through our research, we have investigated how people engage with open science through everyday activities, such as observing birds, plants and the Northern Lights. Our research has led us to focus on wildlife, whilst hikers may wish to know what animals they have spotted, they also need to know how to respond and record their observations without disturbing the animals.',
  wireframes: 'We turned the research into two potential users, Zoey and Fiona, and sketched black-and-white wireframes of how each of them would record wildlife.',
  flows: 'We refined the user flows into three paths — Beginner, Advanced and Reviewer — designed a safe way out at every risky step, and chose a first theme: colour palette, fonts and key components.',
  mockup: 'We confirmed our visual style, then built the high-fidelity mockup in Figma and wired the key path into a clickable prototype.',
  testing: 'We tested the prototype with three participants and changed the design based on what we saw and heard.',
};

// Week 1 problem summary (the team’s own wording).
export const problems = [
  'Walkers may not be aware of the correct safety distance',
  'It is difficult for people to tell online whether the animals in the photographs are the correct species.',
  'Current wildlife viewing platforms generally offer a passive experience and observation.',
  'Ordinary hobbyists rarely have the opportunity to actively participate in open science or to keep abreast of developments regarding animal sightings.',
];

// Week 1 target users and goals (deck 1).
export const targetUsers = [
  { group: 'Beginner & intermediate hikers',
    goals: ['Identify animals encountered outdoors', 'Clear species-specific safety guidance', 'Save observations through a simple process'] },
  { group: 'Experienced hikers & contributors',
    goals: ['Follow standardized monitoring protocols', 'Record routes, effort, evidence', 'Understand how records support conservation'] },
  { group: 'Researchers & park staff',
    goals: ['Consistent, verifiable field records', 'Review ID and data quality', 'Protect sensitive locations'] },
];

// Week 2 personas (Fiona became an approved reviewer in deck 2).
export const personas = [
  { name: 'Zoey', meta: '24 · Richmond BC', tag: 'Beginner → intermediate day hiker, ~2 hikes/month',
    goals: ['Identify an unfamiliar animal', 'Know how to respond safely', 'Save the encounter and get expert feedback'],
    challenges: ['Unsure of safe distances', 'Limited wildlife knowledge', 'May lose internet or panic'],
    scenario: 'Unexpectedly sees bear cubs near a road and needs immediate safety guidance before recording.' },
  { name: 'Fiona', meta: 'Burnaby BC', tag: 'Experienced hiker & camper; completed platform reviewer training; reviews records within approved species/region',
    goals: ['Record detailed evidence efficiently', 'Use clear review guidelines to validate findings', 'Provide reliable data for protective research', 'See how data supports conservation'],
    challenges: ['Basic ID apps lack field-recording tools', 'Routes and no-sighting info get lost', 'Precise locations may put wildlife at risk'],
    scenario: 'Documents wildlife on hikes and reviews new users’ submissions; checks evidence, explains decisions, requests more info, then submits protected data to researchers.' },
];

// Week 3 problem statement (deck 2).
export const hmw = 'How might we help beginner hikers safely document wildlife encounters and learn through feedback from approved community reviewers, while protecting wildlife and supporting meaningful contributions to open science?';
export const fourW = [
  { k: 'Who', v: 'Beginner hikers like Zoey, supported by approved reviewers like Fiona' },
  { k: 'What', v: 'Safely record encounters, review evidence, exchange clear learning feedback' },
  { k: 'When', v: 'Safety guidance during the encounter, recording when safe, review after submission' },
  { k: 'Where', v: 'Trails and natural areas with offline support; review later at home' },
];

// Week 2 core features and interaction framework (deck 1).
export const featureMatrix = {
  cols: ['Feature', 'Beginner', 'Contributor / Advanced'],
  rows: [
    ['Safety Check', 'Simple encounter questions', 'Project-specific safety reminders'],
    ['Offline Guidance', 'Wildlife safety & species guide', 'Downloaded research protocols'],
    ['Animal Identification', 'Suggested ID from a photo', 'Record or confirm species evidence'],
    ['Observation Record', 'Photo, location, visible behaviour', 'Route, effort, habitat, tracks, no-sightings'],
    ['Location Protection', 'Share approximate location', 'Control access to sensitive coordinates'],
    ['Expert Verification', 'Species confirmation & correction', 'Scientific data-quality review'],
    ['Feedback', 'Learning feedback about the animal', 'Research impact & project updates'],
  ],
};

// Week 4 confirmed style guide (values rendered live from tokens.css custom properties).
export const swatches = [
  { token: '--bg', name: 'Main background' },
  { token: '--green-100', name: 'Main button' },
  { token: '--green-700', name: 'Secondary button · brand text' },
  { token: '--coral', name: 'Welcome accent (decoration only)' },
  { token: '--navy', name: 'Text 3 · headings' },
  { token: '--black', name: 'Text 2 · body' },
  { token: '--grey-600', name: 'Secondary text' },
  { token: '--white', name: 'Text on dark · cards' },
  { token: '--rose-grey', name: 'User profile surfaces' },
];
export const chipTokens = ['--chip-1', '--chip-2', '--chip-3', '--chip-4', '--chip-5', '--chip-6', '--chip-7', '--chip-8'];
export const typeRationale = {
  afacad: 'Clean, soft sans-serif — friendly for novices and reviewers; clear hierarchy highlights safety tips, notes and feedback; fits a minimalist style.',
  pacifico: 'Fluid handwritten style for greetings only (“Hi, Zoey”, “Welcome”) — a warm, relaxed welcome.',
};
export const voice = [
  'Stay where you are.',
  'If the photo is unclear, keep it or use notes, do not approach.',
  'Possible deer — Tentative',
  'It is okay to be unsure.',
  'Submission does not guarantee scientific verification or research use.',
];

// Week 5 usability testing. Quotes are verbatim; participants stay anonymous.
export const testing = {
  method: 'Methods used: think-aloud, direct observation of first taps, pauses, backtracking and requests for help, and a follow-up interview',
  workflows: [
    { role: 'Beginner', task: 'Record a wildlife encounter using notes when a photo is unavailable.' },
    { role: 'Advanced', task: 'Continue the verification process without uploading a certificate.' },
    { role: 'Reviewer', task: 'Review a sample observation and request additional evidence.' },
  ],
  participants: [
    { id: 'Participant 1', background: 'UBC student who loves small animals', location: 'A park near UBC' },
    { id: 'Participant 2', background: 'Lives near Burnaby Mountain; often sees deer, black bears, small animals', location: 'Her home near Burnaby Mountain' },
    { id: 'Participant 3', background: 'SFU Biology student; hikes; knows local wildlife', location: 'SFU Burnaby campus' },
  ],
  quotes: [
    { participant: 'Participant 1', text: 'The bottom navigation bar only has icons, with no text, so I have to tap through them one by one…' },
    { participant: 'Participant 2', text: 'When I switch from ‘Beginner’ mode to ‘Advanced’ mode, the home screen looks completely different… I need to get to know the app all over again.' },
    { participant: 'Participant 3', text: 'If I’m hiking, I might not be able to stop and keep editing. Maybe it can be saved in the draft.' },
  ],
  findings: [
    { mode: 'Beginner', rows: [
      ['Safety reminder appears after tapping camera and interrupts the expected action', 'Experience', 'Users confused or skip reminder', 'Larger safe-distance graphic'],
      ['Safe-distance illustration too small', 'Goal', 'Can’t judge if at a safe distance', 'Camera-based distance estimate with explicit uncertainty (not a safety guarantee)'],
      ['“Record Later” doesn’t say if progress is saved', 'Usability', 'Fear of losing the observation / restarting', 'Draft-saving feature'],
      ['Submission too long during a hike', 'Efficiency', 'Too much editing outdoors', 'Save essentials first, optional details later'],
    ] },
    { mode: 'Advanced', rows: [
      ['Advanced vs Reviewer difference unclear', 'Usability', 'Don’t know which role/permissions', 'Explain each role’s permissions on choose-mode page; Reviewer needs extra approval'],
      ['Beginner and Advanced screens look too different', 'Design', 'Feels like separate apps', 'Consistent nav, layouts, button styles across modes'],
      ['Audio recording in Advanced but not Beginner', 'Goal', 'Beginners can’t record sounds', 'Simple audio option for beginners'],
      ['Elements look clickable but don’t respond', 'Usability', 'Users stuck', 'Distinct interactive styling; wire all buttons'],
    ] },
    { mode: 'Reviewer', rows: [
      ['Review list cluttered', 'Design', 'Hard to scan, stressful', 'Simpler cards, highlight key info, more spacing'],
    ] },
  ],
};

// Refinements visible in the final mockup; `screen` shows the result.
export const iterations = [
  { title: 'Labelled bottom navigation',
    why: 'Participant 1 had to tap icon-only tabs one by one.',
    change: 'Home · Explore · camera · Saved · Profile, with text labels.',
    screen: 'home' },
  { title: 'Role permissions on mode select',
    why: 'Advanced vs Reviewer difference was unclear.',
    change: 'Mode cards describe access; Advanced intro states reviewer access needs more verification.',
    screen: 'advanced-intro' },
  { title: 'One home layout for both modes',
    why: 'Participant 2: switching modes felt like a new app.',
    change: 'Advanced home reuses the Beginner layout (“Hi, Zoey”, safety guide, recent observation).',
    screen: 'advanced-home' },
  { title: '“Skip for now” on certificate upload',
    why: 'Advanced task: continue verification without a certificate.',
    change: 'Supporting evidence is optional.',
    screen: 'supporting-evidence' },
  { title: 'Reviewer decision with notes',
    why: 'In testing, a request for more evidence reached the observer with no explanation.',
    change: 'Approved, Requires Additional Information or Rejected, with optional Review Notes for the observer.',
    screen: 'review-decision' },
];

// Week 3 recovery and alternate paths built into the key path.
export const recoveryPaths = [
  'Safety before camera: “Keep your distance”, with Record Later always available',
  'Camera and location permissions can be declined',
  'No photo? Use notes instead',
  'A distant or blurry photo is still accepted — retake from where you stand',
  'Identification can be cancelled without losing evidence',
  'Keep Unknown is a valid answer',
  'Hide Accurate Location before sharing',
  'A failed upload retries with the same draft',
];

// Deck slides shown at the end of a week, keyed by the week's section id (week 4 only).
//   file  base name in assets/process/ (<file>-480.webp + <file>-960.webp)
//   node  Figma node ID of the slide on the decks page
export const evidence = {
  mockup: [
    { file: 'deck3-colour', node: '837:1511',
      caption: 'Confirmed colour: text, buttons, welcome accent, background and label chips.',
      alt: 'Style guide colour slide with labelled swatches for Text 1, Text 2, Text 3, user profile, main button, secondary button, welcome text, main background and eight label colours.' },
    { file: 'deck3-type', node: '837:1654',
      caption: 'Confirmed type: Afacad and Pacifico.',
      alt: 'Style guide type slide showing Afacad in Regular, Medium, SemiBold and Bold, and Pacifico, each with the reason it was chosen.' },
    { file: 'deck3-components', node: '837:1578',
      caption: 'Confirmed buttons, navigation and interaction states.',
      alt: 'Style guide components slide showing button styles, camera buttons, a navigation bar and selection states such as confirmed species, likely species and not enough evidence.' },
    { file: 'deck3-interactive-mockup', node: '837:2946',
      caption: 'The interactive mockup we took into user testing. Its bottom navigation shows icons only.',
      alt: 'Interactive mockup slide: the beginner home screen “Hi, Zoey” with a photo prompt and an icon-only bottom navigation bar, next to short descriptions of Beginner Mode, Advanced Access and Reviewer Access.' },
  ],
};
