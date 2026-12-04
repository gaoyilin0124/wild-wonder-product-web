// Process page content. Sources: research.md, user-testing.md, app-flows.md, design-system.md.
// evidence: null → visible TBD slot (Input Gate I6: deck slides, sketches, earlier iterations,
// testing photos). Never fake an image.

// In-page nav (order = page order). website-plan.md IA.
export const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'personas', label: 'Personas' },
  { id: 'problem', label: 'Problem' },
  { id: 'journey', label: 'Journey' },
  { id: 'features', label: 'Features' },
  { id: 'wireflows', label: 'Wireflows' },
  { id: 'style-guide', label: 'Style guide' },
  { id: 'testing', label: 'Testing' },
  { id: 'iterations', label: 'Iterations' },
  { id: 'final-ui', label: 'Final UI' },
  { id: 'references', label: 'References' },
];

// research.md §1.
export const timeline = [
  { n: 1, title: 'Open Science – Wildlife Exploration',
    text: '“Wildlife Encounter Companion” with Beginner and Contributor modes.', evidence: null },
  { n: 2, title: 'Prototyping the Interactions',
    text: 'Adds Reviewer Access; Fiona becomes an approved reviewer.', evidence: null },
  { n: 3, title: 'WildWonder',
    text: 'Product named WildWonder; style guide, app hierarchy and full mockup.', evidence: null },
  { n: 4, title: 'Testing and Refining',
    text: 'Three-person usability test, then fixes and a future plan.', evidence: null },
];

// research.md §3 (original order).
export const researchFindings = [
  'Hikers may not know the correct safety distance.',
  'Unclear photos make animal identification difficult.',
  'Limited internet access can prevent users from receiving guidance.',
  'Current wildlife platforms often provide passive experiences.',
  'Users are unsure whether their observations are accurate.',
  'Users cannot clearly see how their data supports research.',
];

// research.md §4.
export const targetUsers = [
  { group: 'Beginner & intermediate hikers',
    goals: ['Identify animals encountered outdoors', 'Clear species-specific safety guidance', 'Save observations through a simple process'] },
  { group: 'Experienced hikers & contributors',
    goals: ['Follow standardized monitoring protocols', 'Record routes, effort, evidence', 'Understand how records support conservation'] },
  { group: 'Researchers & park staff',
    goals: ['Consistent, verifiable field records', 'Review ID and data quality', 'Protect sensitive locations'] },
];

// research.md §5.
export const personas = [
  { name: 'Zoey', meta: '24 · Richmond BC', tag: 'Beginner → intermediate day hiker, ~2 hikes/month',
    goals: ['Identify an unfamiliar animal', 'Know how to respond safely', 'Save the encounter and get expert feedback'],
    challenges: ['Unsure of safe distances', 'Limited wildlife knowledge', 'May lose internet or panic'],
    scenario: 'Unexpectedly sees bear cubs near a road and needs immediate safety guidance before recording.',
    evidence: null },
  { name: 'Fiona', meta: 'Burnaby BC', tag: 'Experienced hiker & camper; completed platform reviewer training; reviews records within approved species/region',
    goals: ['Record detailed evidence efficiently', 'Use clear review guidelines to validate findings', 'Provide reliable data for protective research', 'See how data supports conservation'],
    challenges: ['Basic ID apps lack field-recording tools', 'Routes and no-sighting info get lost', 'Precise locations may put wildlife at risk'],
    scenario: 'Documents wildlife on hikes and reviews new users’ submissions; checks evidence, explains decisions, requests more info, then submits protected data to researchers.',
    evidence: null },
];

// research.md §6.
export const hmw = 'How might we help beginner hikers safely document wildlife encounters and learn through feedback from approved community reviewers, while protecting wildlife and supporting meaningful contributions to open science?';
export const fourW = [
  { k: 'Who', v: 'Beginner hikers like Zoey, supported by approved reviewers like Fiona' },
  { k: 'What', v: 'Safely record encounters, review evidence, exchange clear learning feedback' },
  { k: 'When', v: 'Safety guidance during the encounter, recording when safe, review after submission' },
  { k: 'Where', v: 'Trails and natural areas with offline support; review later at home' },
];

// research.md §9.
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
  evidence: null, // deck slide "Experience map" (376:969)
};

// research.md §8.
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

// app-flows.md map — beginner record flow as an HTML wireflow (branches = alternates).
export const wireflow = [
  { label: 'Home “Hi, Zoey”', screen: 'home' },
  { label: 'Keep your distance', screen: 'keep-distance', branch: 'Record Later' },
  { label: 'What did you see? 1/5', screen: 'evidence-method', branch: 'Allow camera? → Don’t allow' },
  { label: 'Keep this moment? 2/5', screen: 'keep-moment', branch: 'Use notes instead → Describe' },
  { label: 'Looking for suggestion 3/5', screen: 'id-loading', branch: 'Cancel identification' },
  { label: 'What might this be?', screen: 'id-suggestion', branch: 'Keep Unknown' },
  { label: 'Edit observation 4/5', screen: 'edit-observation', branch: 'Hide Accurate Location' },
  { label: 'Ready to share? 5/5', screen: 'ready-to-share' },
  { label: 'Submitting → Receipt', screen: 'receipt', branch: 'Retry reuses same draft' },
];
export const wireflowEvidence = [
  { label: 'Deck slide — Beginner Wireflow: Safe Wildlife Encounter (376:917)', evidence: null },
  { label: 'Deck slide — Contributor Wireflow: Field Survey (376:943)', evidence: null },
  { label: 'Deck slide — App hierarchy (deck 3)', evidence: null },
];

// design-system.md (rendered live from tokens.css custom properties).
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

// user-testing.md.
export const testing = {
  method: '3 participants used the Figma prototype on their own phones and thought aloud. Observers noted first taps, pauses, backtracking and requests for help, followed by an interview.',
  workflows: [
    { role: 'Beginner', task: 'Record a wildlife encounter using notes when a photo is unavailable.' },
    { role: 'Advanced', task: 'Continue the verification process without uploading a certificate.' },
    { role: 'Reviewer', task: 'Review a sample observation and request additional evidence.' },
  ],
  participants: [
    { id: 'Participant 1', background: 'UBC student who loves small animals', location: 'Park near UBC' },
    { id: 'Participant 2', background: 'Lives near Burnaby Mountain; often sees deer, black bears, small animals', location: 'At home' },
    { id: 'Participant 3', background: 'SFU Biology student; hikes; knows local wildlife', location: 'SFU Burnaby' },
  ],
  // Deck overview also says "at SFU Surrey" — inconsistent with per-participant locations (I11).
  locationNote: null,
  findings: [
    { mode: 'Beginner', rows: [
      ['Safety reminder appears after tapping camera and interrupts the expected action', 'Experience', 'Users confused or skip reminder', 'Rename to “Start Safe Observation”, larger safe-distance graphic, clear “Continue to Camera”'],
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
      ['“Additional evidence required” sends without explanation', 'Goal', 'Observers don’t know what to add', 'Options “More photos” / “More detailed notes” + required explanation'],
    ] },
  ],
  findingCols: ['Problem', 'Type', 'Impact', 'Proposed solution'],
  evidence: null, // testing photos / notes (I6)
  futurePlan: [
    'Clearer Switch Mode interaction (labels, instructions, feedback).',
    'Fix unresponsive / wrong-destination buttons.',
    'Rebuild complex interactions (camera, distance estimate) in ProtoPie.',
  ],
};

// user-testing.md "Changes made". before = earlier iteration (I6, null → TBD).
// after = final screen file, or null + afterTbd when the final frame is unconfirmed (I10).
export const iterations = [
  { title: '“Leave this observation?” draft dialog',
    why: 'Back from the evidence screen didn’t say whether a draft was saved.',
    change: 'Dialog: Save Draft / Leave Without Saving / Cancel.',
    before: null, after: null, afterTbd: 'confirm which final frame shows the dialog (I10)' },
  { title: 'Labelled bottom navigation',
    why: 'Participant 1 had to tap icon-only tabs one by one.',
    change: 'Home · Explore · camera · Saved · Profile, with text labels.',
    before: null, after: 'home' },
  { title: 'Role permissions on mode select',
    why: 'Advanced vs Reviewer difference was unclear.',
    change: 'Mode cards describe access; Advanced intro states reviewer access needs more verification.',
    before: null, after: 'advanced-intro' },
  { title: 'One home layout for both modes',
    why: 'Participant 2: switching modes felt like a new app.',
    change: 'Advanced home reuses the Beginner layout (“Hi, Zoey”, safety guide, recent observation).',
    before: null, after: 'advanced-home' },
  { title: '“Skip for now” on certificate upload',
    why: 'Advanced task: continue verification without a certificate.',
    change: 'Supporting evidence is optional.',
    before: null, after: 'supporting-evidence' },
];
