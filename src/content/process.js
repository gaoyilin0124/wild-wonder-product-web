// Process page content, told week by week. Material comes from our four Figma decks
// (1 Research · 2 Prototyping · 3 WildWonder · 4 Testing and Refining).

// One intro paragraph per week (keyed by the week's section id in process/index.html).
export const weekLeads = {
  research: 'Through our research, we have investigated how people engage with open science through everyday activities, such as observing birds, plants and the Northern Lights. Our research has led us to focus on wildlife, whilst hikers may wish to know what animals they have spotted, they also need to know how to respond and record their observations without disturbing the animals.',
  wireframes: 'We turned the research into two potential users, Zoey and Fiona, mapped Zoey’s encounter from start to finish, and sketched black-and-white wireframes of how each of them would record wildlife.',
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

// Week 2 experience map (deck 1).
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

// Week 4 beginner record flow in the final mockup, shown as a row of screens.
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

// Deck slides shown at the end of each week, keyed by the week's section id.
//   file  base name in assets/process/ (<file>-480.webp + <file>-960.webp)
//   node  Figma node ID of the slide on the decks page
export const evidence = {
  wireframes: [
    { file: 'deck1-personas', node: '376:862',
      caption: 'First personas: Zoey, a beginner day hiker, and Fiona, an experienced contributor.',
      alt: 'First persona slide: Zoey, 24, Richmond BC, a beginner day hiker, and Fiona, Burnaby BC, an experienced hiker and camper, each with goals, challenges and a use scenario.' },
    { file: 'deck1-beginner-wireflow', node: '376:917',
      caption: 'Black-and-white wireframe of the beginner flow, from the home screen (“Notice more. Disturb less.”) to a submitted record.',
      alt: 'Wildlife wireflow slide: a grey wireframe home screen titled “Hi, Zoey” with the tagline “Notice more. Disturb less.” and Beginner Mode and Experienced Contributor buttons, next to the steps of the beginner record flow.' },
    { file: 'deck1-contributor-wireflow', node: '376:943',
      caption: 'Black-and-white wireframe of the experienced contributor flow.',
      alt: 'Wildlife wireflow slide: a grey wireframe home screen titled “Hi, Fiona” next to the steps of the experienced contributor flow, from downloading the offline guide to receiving research review results.' },
    { file: 'deck1-experience-map', node: '376:969',
      caption: 'The original experience map. The table above is the same content.',
      alt: 'Experience map slide: a grid of eight stages from noticing wildlife to reflecting and learning, with rows for doing, thinking, feeling, touchpoints, pain points and opportunities, and an emotion line underneath.' },
  ],
  flows: [
    { file: 'deck2-personas', node: '688:1399',
      caption: 'Fiona becomes an approved reviewer who checks new users’ submissions.',
      alt: 'Revised persona slide: Zoey unchanged; Fiona now has completed platform reviewer training, reviews records within her approved species and region, and explains her decisions to new users.' },
    { file: 'deck2-wireflows', node: '688:1500',
      caption: 'Refined user flow: three paths — Beginner Mode, Advanced Access and Reviewer Access.',
      alt: 'Wire-flows slide: a grey wireframe “Choose your observation path” screen with Beginner Mode and Advanced Access cards, listed next to Beginner Mode, Advanced Access and Reviewer Access.' },
    { file: 'deck3-prototype-wiring', node: '837:2827',
      caption: 'Interaction: wiring the grey wireframes into a clickable prototype.',
      alt: 'Prototype slide: three grey wireframe screens — choose your observation path, beginner home and “Stay where you are” — connected by pink annotations describing each tap.' },
    { file: 'deck2-colour', node: '688:1467',
      caption: 'First theme — colour palette.',
      alt: 'Early style guide colour slide: main background #FFF8E8, welcome text #F47C65, review label colours #CDE8D5 and #FFE28A, main icon #52635B, text #253858 and #000000.' },
    { file: 'deck2-type', node: '688:1543',
      caption: 'First theme — fonts: Afacad for the interface, Pacifico for welcomes.',
      alt: 'Early style guide type slide showing Afacad in Regular, Medium, SemiBold and Bold, and Pacifico, each with the reason it was chosen.' },
    { file: 'deck2-components', node: '688:1565',
      caption: 'First theme — key components: buttons, navigation and interactions.',
      alt: 'Early style guide components slide showing icon, filled, outlined and text buttons, a navigation bar with a central camera button, and sample interaction cards such as Edit observation.' },
  ],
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
  testing: [
    { file: 'deck4-participants', node: '988:3463',
      caption: 'Participants and testing method.',
      alt: 'Participants and testing method slide with three columns, User 1 to 3, each giving background, testing location, equipment (phone) and process.' },
    { file: 'deck4-user1', node: '988:3485',
      caption: 'Participant 1’s results, transcribed from their own words.',
      alt: 'User 1 test results slide with three transcribed comments: the safety reminder made them pause, the icon-only navigation bar, and not knowing what “Record Later” did.' },
    { file: 'deck4-user2', node: '988:3474',
      caption: 'Participant 2’s results.',
      alt: 'User 2 test results slide with four comments: the difference between Advanced and Reviewer was unclear, some areas looked clickable but did not respond, the home screen changed between modes, and the navigation bar had no text.' },
    { file: 'deck4-advanced-issues', node: '988:3608',
      caption: 'Advanced Mode problems, their impact and possible solutions.',
      alt: 'Advanced mode question and solution slide: a table of four problems with their issue type, user impact and a possible future solution.' },
  ],
};
