// Process page content. Everything here comes from our four Figma decks
// (1 Research · 2 Prototyping · 3 WildWonder · 4 Testing and Refining).

// Deck 1 research findings, in deck order (the landing page groups the same six by goal).
export const researchFindings = [
  'Hikers may not know the correct safety distance.',
  'Unclear photos make animal identification difficult.',
  'Limited internet access can prevent users from receiving guidance.',
  'Current wildlife platforms often provide passive experiences.',
  'Users are unsure whether their observations are accurate.',
  'Users cannot clearly see how their data supports research.',
];

// Deck 1, target users and goals.
export const targetUsers = [
  { group: 'Beginner & intermediate hikers',
    goals: ['Identify animals encountered outdoors', 'Clear species-specific safety guidance', 'Save observations through a simple process'] },
  { group: 'Experienced hikers & contributors',
    goals: ['Follow standardized monitoring protocols', 'Record routes, effort, evidence', 'Understand how records support conservation'] },
  { group: 'Researchers & park staff',
    goals: ['Consistent, verifiable field records', 'Review ID and data quality', 'Protect sensitive locations'] },
];

// Deck 2 personas (final version).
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

// Deck 2 problem statement.
export const hmw = 'How might we help beginner hikers safely document wildlife encounters and learn through feedback from approved community reviewers, while protecting wildlife and supporting meaningful contributions to open science?';
export const fourW = [
  { k: 'Who', v: 'Beginner hikers like Zoey, supported by approved reviewers like Fiona' },
  { k: 'What', v: 'Safely record encounters, review evidence, exchange clear learning feedback' },
  { k: 'When', v: 'Safety guidance during the encounter, recording when safe, review after submission' },
  { k: 'Where', v: 'Trails and natural areas with offline support; review later at home' },
];

// Deck 1 experience map.
export const journey = {
  rows: ['Doing', 'Thinking', 'Feeling', 'Pain point', 'Opportunity'],
  stages: [
    { n: '01', stage: 'Notice wildlife', cells: ['Pauses on trail', '“What is it? Should I stop?”', 'Curious → uneasy', 'Uncertain distance/behaviour', 'Put safety before camera'] },
    { n: '02', stage: 'Check safety', cells: ['Opens guidance; stops if unsafe', '“What should I do first?”', 'Overwhelmed → cautious', 'Stress makes long text hard', 'Clear exit; no auto safety clearance'] },
    { n: '03', stage: 'Observe & record', cells: ['Records from position; may skip photo', '“Is my blurry photo useful?”', 'Cautious; frustrated', 'Poor images; divided attention', 'Accept notes; skip photo; save draft'] },
    { n: '04', stage: 'Explore ID', cells: ['Compares suggestions', '“How certain is this ID?”', 'Interested; doubtful', 'Similar species; jargon', 'Show alternatives + “Not sure”'] },
    { n: '05', stage: 'Describe behaviour', cells: ['Picks behaviour or “Not sure”', '“Which label fits?”', 'Hesitant → capable', 'Forced choices → guessing', 'Plain terms; examples; unknown option'] },
    { n: '06', stage: 'Review & submit', cells: ['Checks record + public location', '“Who can see the location?”', 'Concerned → relieved', 'Privacy unclear; weak signal', 'Approximate location; distinct save/send states'] },
    { n: '07', stage: 'Await feedback', cells: ['Checks review status later', '“Was my record useful?”', 'Impatient; uncertain', 'Slow/inconclusive review', 'Separate Submitted from Reviewed'] },
    { n: '08', stage: 'Reflect & learn', cells: ['Revisits record', '“What will I notice next time?”', 'Informed; motivated', 'Generic praise teaches little', 'Explain evidence & uncertainty'] },
  ],
  recovery: [
    { name: 'Exit safely', text: 'Unsafe → stop, no photo required.' },
    { name: 'Save & resume', text: 'No signal or weak evidence → draft.' },
    { name: 'Review & correct', text: 'Edit after review or feedback.' },
  ],
};

// Deck 1 core features and interaction framework.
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

// Beginner record flow in the final mockup, shown as a row of screens.
export const wireflow = [
  { label: 'Home “Hi, Zoey”', screen: 'home' },
  { label: 'Keep your distance', screen: 'keep-distance' },
  { label: 'What did you see? 1/5', screen: 'evidence-method' },
  { label: 'Keep this moment? 2/5', screen: 'keep-moment' },
  { label: 'Looking for suggestion 3/5', screen: 'id-loading' },
  { label: 'What might this be?', screen: 'id-suggestion' },
  { label: 'Edit observation 4/5', screen: 'edit-observation' },
  { label: 'Ready to share? 5/5', screen: 'ready-to-share' },
  { label: 'Submitting → Receipt', screen: 'receipt' },
];

// Deck 3 style guide (values rendered live from tokens.css custom properties).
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

// Deck 4 usability testing. Quotes are verbatim; participants stay anonymous.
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
  futurePlan: [
    'Clearer Switch Mode interaction (labels, instructions, feedback).',
    'Fix unresponsive / wrong-destination buttons.',
    'Rebuild complex interactions (camera, distance estimate) in ProtoPie.',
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

// Page header facts. The brief paraphrases the IAT 334 final assignment.
export const meta = [
  { label: 'Domain', value: 'Wildlife observation & open science' },
  { label: 'Project Type', value: 'Interface Design for a Mobile App' },
  { label: 'Brief', value: 'Use user testing, critique and research to produce a finished UI for the key path, onboarding, error recovery and alternate flows — grounded in the audience’s needs.', small: true },
];

// Recovery and alternate paths built into the key path.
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

// Deck slides shown inside the process rows, grouped by row id.
//   file  base name in assets/process/ (<file>-480.webp + <file>-960.webp)
//   node  Figma node ID of the slide on the decks page
export const evidence = {
  research: [
    { file: 'deck1-product-overview', node: '376:848',
      caption: 'Deck 1 — the first concept, “Wildlife Encounter Companion”, with Beginner and Contributor modes.',
      alt: 'Product overview slide: “Wildlife Encounter Companion is a safety-first mobile app that helps hikers observe wildlife responsibly and contribute useful information to conservation research.” Two columns describe Beginner Mode and Contributor Mode, beside shared principles: safe observation, location privacy, scientific contribution.' },
    { file: 'deck1-target-users', node: '376:1165',
      caption: 'Deck 1 — three target groups and their goals.',
      alt: 'Target users and goals slide with three photos of people outdoors, listing goals for beginner and intermediate hikers, experienced hikers and contributors, and researchers and park staff.' },
  ],
  personas: [
    { file: 'deck1-personas', node: '376:862',
      caption: 'Deck 1 — first personas. Fiona was a contributor with Wilderness First Aid training.',
      alt: 'First persona slide: Zoey, 24, Richmond BC, a beginner day hiker, and Fiona, Burnaby BC, an experienced hiker and camper, each with goals, challenges and a use scenario.' },
    { file: 'deck2-personas', node: '688:1399',
      caption: 'Deck 2 — Fiona becomes an approved reviewer who checks new users’ submissions.',
      alt: 'Revised persona slide: Zoey unchanged; Fiona now has completed platform reviewer training, reviews records within her approved species and region, and explains her decisions to new users.' },
  ],
  problem: [
    { file: 'deck2-problem', node: '688:1419',
      caption: 'Deck 2 — the final problem statement with who, what, when and where.',
      alt: 'Problem statement slide with the how-might-we question and short who, what, when and where answers, beside a photo of a bear holding a fish.' },
  ],
  journey: [
    { file: 'deck1-experience-map', node: '376:969',
      caption: 'Deck 1 — the original experience map. The table above is the same content.',
      alt: 'Experience map slide: a grid of eight stages from noticing wildlife to reflecting and learning, with rows for doing, thinking, feeling, touchpoints, pain points and opportunities, and an emotion line underneath.' },
  ],
  features: [
    { file: 'deck1-core-features', node: '376:882',
      caption: 'Deck 1 — core features and interaction framework.',
      alt: 'Core features slide: a three-column table pairing each core feature with what Beginner Mode and Contributor Mode offer.' },
  ],
  wireflows: [
    { file: 'deck1-beginner-wireflow', node: '376:917',
      caption: 'Deck 1 — the first beginner wireflow, from the home screen (“Notice more. Disturb less.”) to a submitted record.',
      alt: 'Wildlife wireflow slide: a grey wireframe home screen titled “Hi, Zoey” with the tagline “Notice more. Disturb less.” and two mode buttons, next to the steps of the beginner record flow.' },
    { file: 'deck2-wireflows', node: '688:1500',
      caption: 'Deck 2 — refined wire-flows add a third path, Reviewer Access.',
      alt: 'Wire-flows slide: a wireframe “Choose your observation path” screen with Beginner Mode and Advanced Access cards, listed next to Beginner Mode, Advanced Access and Reviewer Access.' },
    { file: 'deck3-prototype-wiring', node: '837:2827',
      caption: 'Deck 3 — wiring the first clickable prototype in Figma.',
      alt: 'Prototype slide: three grey wireframe screens — choose your observation path, beginner home and “Stay where you are” — connected by pink annotations describing each tap.' },
  ],
  'style-guide': [
    { file: 'deck3-colour', node: '837:1511',
      caption: 'Deck 3 — colour: text, buttons, welcome accent, background and label chips.',
      alt: 'Style guide colour slide with labelled swatches for Text 1, Text 2, Text 3, user profile, main button, secondary button, welcome text, main background and eight label colours.' },
    { file: 'deck3-type', node: '837:1654',
      caption: 'Deck 3 — type: Afacad for the interface, Pacifico for welcomes.',
      alt: 'Style guide type slide showing Afacad in Regular, Medium, SemiBold and Bold, and Pacifico, each with the reason it was chosen.' },
    { file: 'deck3-components', node: '837:1578',
      caption: 'Deck 3 — buttons, navigation and interaction states.',
      alt: 'Style guide components slide showing button styles, camera buttons, a navigation bar and selection states such as confirmed species, likely species and not enough evidence.' },
  ],
  testing: [
    { file: 'deck4-participants', node: '988:3463',
      caption: 'Deck 4 — participants and testing method.',
      alt: 'Participants and testing method slide with three columns, User 1 to 3, each giving background, testing location, equipment (phone) and process.' },
    { file: 'deck4-user1', node: '988:3485',
      caption: 'Deck 4 — Participant 1’s results, transcribed from their own words.',
      alt: 'User 1 test results slide with three transcribed comments: the safety reminder made them pause, the icon-only navigation bar, and not knowing what “Record Later” did.' },
    { file: 'deck4-user2', node: '988:3474',
      caption: 'Deck 4 — Participant 2’s results.',
      alt: 'User 2 test results slide with four comments: the difference between Advanced and Reviewer was unclear, some areas looked clickable but did not respond, the home screen changed between modes, and the navigation bar had no text.' },
  ],
  issues: [
    { file: 'deck4-advanced-issues', node: '988:3608',
      caption: 'Deck 4 — Advanced Mode problems, their impact and possible solutions.',
      alt: 'Advanced mode question and solution slide: a table of four problems with their issue type, user impact and a possible future solution.' },
  ],
  iterations: [
    { file: 'deck3-interactive-mockup', node: '837:2946',
      caption: 'Before testing — the deck 3 interactive mockup. Its bottom navigation shows icons only.',
      alt: 'Interactive mockup slide: the earlier beginner home screen “Hi, Zoey” with a photo prompt and an icon-only bottom navigation bar, next to short descriptions of Beginner Mode, Advanced Access and Reviewer Access.' },
  ],
};
