// Landing page content. Every claim traces to doc/*.md (path noted per block).
// Hero headline/one-liner is also hard-coded in index.html (works without JS).

// research.md §2 — deck 1 lists these without per-stat sources → source: null → "[source TBD]" (I4).
export const stats = [
  { value: '89%', label: 'of Canadian adults participated in at least one nature-based activity.', source: null },
  { value: '64%', label: 'participated in hiking, climbing or horseback riding.', source: null },
  { value: '148.3M', label: 'U.S. residents participated in wildlife watching in 2022.', source: null },
  { value: '73.3M', label: 'travelled away from home to observe wildlife.', source: null },
  { value: '300M+', label: 'verifiable observations shared through iNaturalist — 4M+ members, supporting ~7,000 research papers.', source: null },
];

// research.md §3 findings, grouped under the three core user goals of research.md §7.
// (Grouping is an editorial choice for the site; findings text is verbatim.)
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

// PROJECT.md §3 + app-flows.md §2 + research.md §5.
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

// research.md §7 core user goals.
export const pillars = [
  { id: 'safe', name: 'Safe', text: 'Safety Guide, safe-location check, animal-awareness question and a distance warning — before the camera opens.' },
  { id: 'identify', name: 'Identify', text: 'Camera, written notes, add more evidence, and an honest tentative identification.' },
  { id: 'protect', name: 'Protect', text: 'Share an approximate location; sensitive coordinates stay hidden from the public.' },
  { id: 'contribute', name: 'Contribute', text: 'Verification status, expert review and research-contribution feedback.' },
];

// app-flows.md §4 (error recovery / alternates) + §5, design-system.md voice. Microcopy verbatim from screens.
export const features = [
  { id: 'safety', title: 'Safety before camera', screen: 'keep-distance',
    text: 'Opening the camera starts with “Keep your distance”. If you are too close, the app tells you to move away — or to record later.',
    microcopy: 'You are too close; please move further away before continuing to film, or refrain from filming altogether.' },
  { id: 'notes', title: 'Notes when there is no photo', screen: 'notes-describe',
    text: 'No clear shot? Use notes instead. A written description is saved as evidence, just like a photo.',
    microcopy: 'Describe what you see.' },
  { id: 'id', title: 'Honest, tentative ID', screen: 'id-suggestion',
    text: 'Suggestions are labelled as possible, never official. “I’m not sure” and “Keep Unknown” are real answers.',
    microcopy: 'For information purposes only, this is not an official assessment.' },
  { id: 'location', title: 'Location protection', screen: 'edit-observation',
    text: 'Hide the accurate location before sharing. The public sees an approximate area; precise sharing stays off.',
    microcopy: 'Approximate area – precise sharing OFF' },
  { id: 'feedback', title: 'Review & learning feedback', screen: 'review-more-info',
    text: 'Approved reviewers confirm the ID or ask for more — and explain why, so the next observation is better.',
    microcopy: 'Only use evidence you already have. Do not return to the place.' },
  { id: 'offline', title: 'Offline advanced mode', screen: 'offline-download',
    text: 'After a skills check, Advanced Access can download maps and research protocols for trails without signal.',
    microcopy: 'Offline package is ready and available without an internet connection.' },
];

// research.md §10.
export const loop = [
  { n: '01', title: 'User submission', text: 'Photo, sound, track or no-sighting, plus details.' },
  { n: '02', title: 'Expert verification', text: 'A qualified reviewer checks species, evidence and completeness.' },
  { n: '03', title: 'Location protection', text: 'Sensitive coordinates hidden from the public; approved researchers get access.' },
  { n: '04', title: 'Approved research dataset', text: 'Verified records join a dataset researchers can use.' },
  { n: '05', title: 'Research impact feedback', text: 'The hiker sees whether a record was verified, used or included.' },
];

// user-testing.md — quotes verbatim, attributed only as Participant 1/2/3.
// after: screen file shown as evidence, or null → TBD slot. before: earlier iteration (I6) → null.
export const testingChanges = [
  { participant: 'Participant 1',
    quote: 'The bottom navigation bar only has icons, with no text, so I have to tap through them one by one…',
    change: 'Bottom navigation now has text labels: Home · Explore · camera · Saved · Profile.',
    before: null, after: 'home' },
  { participant: 'Participant 2',
    quote: 'When I switch from ‘Beginner’ mode to ‘Advanced’ mode, the home screen looks completely different… I need to get to know the app all over again.',
    change: 'Beginner and Advanced homes now share one layout.',
    before: null, after: 'advanced-home' },
  { participant: 'Participant 3',
    quote: 'If I’m hiking, I might not be able to stop and keep editing. Maybe it can be saved in the draft.',
    change: 'Back from evidence asks “Leave this observation?” — Save Draft / Leave Without Saving / Cancel.',
    before: null, after: null, afterTbd: 'final frame showing “Leave this observation?” (I10)' },
];
