export const weekLeads = {
  research: 'Through our research, we have investigated how people engage with open science through everyday activities, such as observing birds, plants and the Northern Lights. Our research has led us to focus on wildlife, whilst hikers may wish to know what animals they have spotted, they also need to know how to respond and record their observations without disturbing the animals.',
  wireframes: 'We turned the research into two potential users, Zoey and Fiona, and sketched black-and-white wireframes of how each of them would record wildlife.',
  flows: 'We refined the user flows into three paths — Beginner, Advanced and Reviewer — designed a safe way out at every risky step, and chose a first theme: colour palette, fonts and key components.',
  mockup: 'We confirmed our visual style, then built the high-fidelity mockup in Figma and wired the key path into a clickable prototype.',
  testing: 'We tested the prototype with three participants and changed the design based on what we saw and heard.',
};

export const problems = [
  'Walkers may not be aware of the correct safety distance',
  'It is difficult for people to tell online whether the animals in the photographs are the correct species.',
  'Current wildlife viewing platforms generally offer a passive experience and observation.',
  'Ordinary hobbyists rarely have the opportunity to actively participate in open science or to keep abreast of developments regarding animal sightings.',
];

export const targetUsers = [
  { group: 'Beginner & intermediate hikers',
    goals: ['Identify animals encountered outdoors', 'Clear species-specific safety guidance', 'Save observations through a simple process'] },
  { group: 'Experienced hikers & contributors',
    goals: ['Follow standardized monitoring protocols', 'Record routes, effort, evidence', 'Understand how records support conservation'] },
  { group: 'Researchers & park staff',
    goals: ['Consistent, verifiable field records', 'Review ID and data quality', 'Protect sensitive locations'] },
];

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

export const hmw = 'How might we help beginner hikers safely document wildlife encounters and learn through feedback from approved community reviewers, while protecting wildlife and supporting meaningful contributions to open science?';
export const fourW = [
  { k: 'Who', v: 'Beginner hikers like Zoey, supported by approved reviewers like Fiona' },
  { k: 'What', v: 'Safely record encounters, review evidence, exchange clear learning feedback' },
  { k: 'When', v: 'Safety guidance during the encounter, recording when safe, review after submission' },
  { k: 'Where', v: 'Trails and natural areas with offline support; review later at home' },
];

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

export const earlyPrototype = [
  { file: 'early-mode-select', src: 'gourp 11.png', label: 'Choose your observation path',
    alt: 'Grey prototype screen “Choose your observation path” with two cards: Beginner Mode (guided observation tools, start immediately) and Advanced Access (detailed scientific tools, skills verification required).' },
  { file: 'early-home', src: 'Frame 38.png', label: 'Beginner home',
    alt: 'Grey prototype home screen “Hi, Zoey” with an empty image box, “Spotted a wild animal? Record what you saw and learn more about wildlife”, a Wildlife Safety card with View Safety Guide, Learn Wildlife and a camera button.' },
  { file: 'early-track-route', src: 'Frame 29.png', label: 'Track route and time',
    alt: 'Grey prototype screen “Start tracking your route and time” with a map showing 3.23 km, start time 08:30, estimated end time 11:30, distance travelled and a Start recording button.' },
  { file: 'early-submit-record', src: 'Frame 30.png', label: 'Submit observation record',
    alt: 'Grey prototype screen “Submit Observation Record” with evidence options Category, Tracks and Sounds, the Category option selected, and a “No wildlife was found” button.' },
  { file: 'early-conditions', src: 'Frame 32.png', label: 'Weather, environment, behaviour',
    alt: 'Grey prototype screen with drop-down lists for weather, environment and animal behaviour, an optional notes box and a Submit button.' },
  { file: 'early-offline-protocol', src: 'Frame 27.png', label: 'Download offline protocol',
    alt: 'Grey prototype screen “Download offline protocol” for Mountain Wildlife Monitoring: field protocol, species list and data forms, about 25 MB including maps and forms, with a Download button.' },
  { file: 'early-hike-type', src: 'Frame 79.png', label: 'Select your hike type',
    alt: 'Grey prototype screen “Select Your Hike Type” with three options — Wildlife Observation Study with an optional project name, Standard Hike, and Beginner Uploader Pending Review — and a Start button.' },
  { file: 'early-no-wildlife', src: 'Frame 36.png', label: 'No wildlife was found',
    alt: 'Grey prototype screen “Submit Observation Record” with Category, Tracks and Sounds options and the “No wildlife was found” button selected.' },
  { file: 'early-no-findings', src: 'Frame 37.png', label: 'Submission with no findings',
    alt: 'Grey prototype screen “Submission with no findings recorded” with a crossed-out camera icon, a checkbox “No target species were observed on this occasion” and a Submit record button.' },
  { file: 'early-research-feedback', src: 'Frame 35.png', label: 'Research feedback received',
    alt: 'Grey prototype screen “Research Feedback Received — Reviewed”, with the date of observation 2026/10/22, 8:00 AM to 2:00 PM, a thank-you note that the record was added to the wildlife observation dataset, and Return to homepage.' },
];

export const evidence = {
  mockup: [
    { file: 'deck3-primary-features', node: '837:2827',
      caption: 'Last week’s primary features: choose your path, beginner home and “Stay where you are”.',
      alt: 'Slide “Last Week’s Primary Features”: three grey phone screens — choose your observation path, beginner home and “Stay where you are” — linked by pink notes describing each tap.' },
    { file: 'deck3-log-in', node: '837:1676',
      caption: 'Log in and registration.',
      alt: 'Slide “Exploring The WildWonder App — Log In”: three phone screens for log in, registration and “Registration Successful”, linked by annotated arrows.' },
    { file: 'deck3-beginner-profile', node: '837:1793',
      caption: 'Beginner mode and profile.',
      alt: 'Slide “Exploring The WildWonder App — Beginner Mode & Profile”: three phone screens — choose your observation path, beginner home “Hi, Zoey” and edit profile — linked by annotated arrows.' },
    { file: 'deck3-home', node: '837:1926',
      caption: 'Home: safety advice and learning from an encounter.',
      alt: 'Slide “Exploring The WildWonder App — Home”: three phone screens — beginner home, safety advice and “Learn from this encounter” — linked by annotated arrows.' },
    { file: 'deck3-observation-start', node: '837:2014',
      caption: 'Main observation: keep your distance, allow the camera, stay where you are.',
      alt: 'Slide “Exploring The WildWonder App — Main observation”: three phone screens — “Keep your distance” with Record Later, the camera permission dialog and “Stay where you are” — linked by annotated arrows.' },
    { file: 'deck3-observation-submit', node: '837:2103',
      caption: 'Main observation: keep the moment, save evidence, submit the encounter.',
      alt: 'Slide “Exploring The WildWonder App — Main observation”: four phone screens — “Keep this moment?”, “Evidence saved”, “Encounter submitted” and “Your encounter” — linked by annotated arrows.' },
    { file: 'deck3-review-result', node: '837:2239',
      caption: 'Review result: confirmed, or more information needed.',
      alt: 'Slide “Exploring The WildWonder App — Review result”: three phone screens — My observation list, “Identification confirmed” and “More information needed” — linked by annotated arrows.' },
    { file: 'deck3-advanced-verify', node: '837:2336',
      caption: 'Advanced mode: verification and the safety and ethics questions.',
      alt: 'Slide “Exploring The WildWonder App — Advanced mode”: three phone screens — choose your observation path with Advanced Access selected, the Advanced Access steps and a safety and ethics question — linked by annotated arrows.' },
    { file: 'deck3-advanced-hike', node: '837:2440',
      caption: 'Advanced mode: access granted, choose a hike type, record on a map.',
      alt: 'Slide “Exploring The WildWonder App — Advanced mode”: three phone screens — “Congratulations!”, “Select Your Hike Type” and a records map — linked by annotated arrows.' },
    { file: 'deck3-advanced-details', node: '837:2715',
      caption: 'Advanced mode: detailed records for animal tracks and real animals.',
      alt: 'Slide “Exploring The WildWonder App — Advanced mode”: two phone screens of the View Details form, one for animal tracks and one for a real animal, with attachments and a Next Step button.' },
    { file: 'deck3-reviewer', node: '837:2547',
      caption: 'Reviewer mode before testing: the record queue and the observation summary.',
      alt: 'Slide “Exploring The WildWonder App — Reviewer mode”: three phone screens — choose your path with Reviewer Access, the Beginner’s Record queue and an observation summary with evidence and review — linked by annotated arrows.' },
  ],
};
