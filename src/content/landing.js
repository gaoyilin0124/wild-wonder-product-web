// Landing page content. Copy comes from the team's Figma decks and final mockup.
// Sources for every stat are listed on the process page (credits.js → researchSources).

// Deck 1, “Evidence of Public Interest in Wildlife”.
// 89% / 64%: 2012 Canadian Nature Survey. 148.3M / 73.3M: U.S. Fish & Wildlife Service, 2022.
export const stats = [
  { value: '89%', label: 'of Canadian adults participated in at least one nature-based activity.' },
  { value: '64%', label: 'participated in hiking, climbing or horseback riding.' },
  { value: '148.3M', label: 'U.S. residents participated in wildlife watching in 2022.' },
  { value: '73.3M', label: 'travelled away from home to observe wildlife.' },
];

// Deck 1 research findings (verbatim), grouped under the three core user goals from deck 3.
export const problemGroups = [
  { goal: 'Stay safe', findings: [
    'Hikers may not know the correct safety distance.',
    'Limited internet access can prevent users from receiving guidance.',
  ] },
  { goal: 'Document & identify', findings: [
    'Unclear photos make animal identification difficult.',
    'Users are unsure whether their observations are accurate.',
  ] },
  { goal: 'Contribute responsibly', findings: [
    'Current wildlife platforms often provide passive experiences.',
    'Users cannot clearly see how their data supports research.',
  ] },
];

// The three roles (mode-select screen, deck 2 personas).
export const roles = [
  { id: 'beginner', name: 'Beginner Mode', persona: 'Zoey, 24 · Richmond BC',
    who: 'Beginner and intermediate hikers',
    value: 'Safety guidance first, simple recording, tentative ID, learning feedback.',
    access: 'Guided observation tools. Start immediately.' },
  { id: 'advanced', name: 'Advanced Access', persona: null,
    who: 'Experienced hikers, after a skills assessment',
    value: 'Detailed field records, offline protocols, tracks and no-sighting data.',
    access: 'Detailed scientific tools. Skills verification required.' },
  { id: 'reviewer', name: 'Reviewer Access', persona: 'Fiona · Burnaby BC',
    who: 'Trained, approved community reviewers',
    value: 'Review evidence, request more info, approve data for research.',
    access: 'Review observations after additional training and approval.' },
];

// Six features; `microcopy` is quoted verbatim from the screen shown.
export const features = [
  { title: 'Safety before camera', screen: 'keep-distance',
    text: 'Opening the camera starts with “Keep your distance”. If you are too close, the app tells you to move away — or to record later.',
    microcopy: 'You are too close; please move further away before continuing to film, or refrain from filming altogether.' },
  { title: 'Notes when there is no photo', screen: 'notes-describe',
    text: 'No clear shot? Use notes instead. A written description is saved as evidence, just like a photo.',
    microcopy: 'Describe what you see.' },
  { title: 'Honest, tentative ID', screen: 'id-suggestion',
    text: 'Suggestions are labelled as possible, never official. “I’m not sure” and “Keep Unknown” are real answers.',
    microcopy: 'For information purposes only, this is not an official assessment.' },
  { title: 'Location protection', screen: 'edit-observation',
    text: 'Hide the accurate location before sharing. The public sees an approximate area; precise sharing stays off.',
    microcopy: 'Approximate area – precise sharing OFF' },
  { title: 'Review & learning feedback', screen: 'review-more-info',
    text: 'Approved reviewers confirm the ID or ask for more evidence, with written feedback on the record.',
    microcopy: 'Only use evidence you already have. Do not return to the place.' },
  { title: 'Offline advanced mode', screen: 'offline-download',
    text: 'After a skills check, Advanced Access can download maps and research protocols for trails without signal.',
    microcopy: 'Offline package is ready and available without an internet connection.' },
];

