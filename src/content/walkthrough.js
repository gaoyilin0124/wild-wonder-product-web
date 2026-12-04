// Screens + key-path walkthrough data.
//
// `screens` is the single map nodeId → file for every app screen used on the site.
//   node          Figma node ID on the final page (102:222) — stable across Figma edits.
//   file          base name in assets/screens/ (script writes <file>-360.webp + <file>-720.webp)
//   flow          gallery group (see `flows` below)
//   rightsCleared false = screen visibly embeds third-party animal photos (rights not cleared,
//                 fine for local demo, must be replaced/cropped/credited before deploy — Track B, I5)
//
// Regenerate images: `npm run img` (reads PNG exports from doc/figma/final-mockup, local only).

export const flows = [
  { id: 'onboarding', title: 'Onboarding & mode select' },
  { id: 'home', title: 'Beginner home & safety guide' },
  { id: 'record', title: 'Record an encounter (key path)' },
  { id: 'feedback', title: 'Review feedback' },
  { id: 'advanced', title: 'Advanced Access' },
  { id: 'reviewer', title: 'Reviewer' },
];

export const screens = [
  // onboarding
  { file: 'registration-success', node: '990:1580', flow: 'onboarding', rightsCleared: true,
    title: 'Registration successful',
    alt: 'Registration success screen: “Registration Successful — Welcome to WildWonder”, a short ready-to-explore message, a Choose your path button and a back to login link.' },
  { file: 'mode-select', node: '988:3905', flow: 'onboarding', rightsCleared: true,
    title: 'Choose your observation path',
    alt: 'Mode select screen titled “Choose your observation path” with two cards: Beginner Mode (guided observation tools, start immediately) and Advanced Access (detailed scientific tools, skills verification required).' },

  // home
  { file: 'home', node: '990:1648', flow: 'home', rightsCleared: false,
    title: 'Home — “Hi, Zoey”',
    alt: 'Beginner home screen greeting “Hi, Zoey”, with a Wildlife Safety Guide card, a photo prompt “Spotted a wild animal? Tap the camera to record what you saw”, a Learn Wildlife card, a recent Canada Goose observation, and a labelled bottom bar: Home, Explore, camera, Saved, Profile.' },
  { file: 'safety-guide', node: '1260:9287', flow: 'home', rightsCleared: false,
    title: 'Wildlife Safety Guide',
    alt: 'Home screen with the Wildlife Safety Guide expanded: keep your distance, do not feed, touch or call out to animals, keep the path clear, postpone observations if needed, and an “I agree” link.' },

  // record (key path 1 + alternates)
  { file: 'keep-distance', node: '990:1683', flow: 'record', rightsCleared: true,
    title: 'Keep your distance',
    alt: 'Warning screen “Keep your distance” with a distance gauge and camera button. Text: “You are too close; please move further away before continuing to film, or refrain from filming altogether.” Buttons: Record Later and Continue.' },
  { file: 'evidence-method', node: '1029:4028', flow: 'record', rightsCleared: true,
    title: 'What did you see? — Evidence 1 of 5',
    alt: 'Step “EVIDENCE – 1 OF 5: What did you see?” showing a location map card marked “Current location has been recorded” and two recording methods: Take Photos / Record Videos, and Recording.' },
  { file: 'camera-permission', node: '990:1720', flow: 'record', rightsCleared: true,
    title: 'Allow camera?',
    alt: 'Camera permission dialog explaining the app uses the camera only when you choose to take a photo, with Allow camera and Don’t allow buttons.' },
  { file: 'keep-moment', node: '990:1759', flow: 'record', rightsCleared: false,
    title: 'Keep this moment? — Evidence 2 of 5',
    alt: 'Step “EVIDENCE – 2 OF 5: Keep this moment?” showing a captured deer photo and the note “Is it useful enough? A distant or blurry photo may still preserve context.” Buttons: Use this photo and Retake from here.' },
  { file: 'evidence-saved', node: '990:1786', flow: 'record', rightsCleared: true,
    title: 'Evidence saved',
    alt: 'Step “EVIDENCE – 2 OF 5: Evidence saved” — Photo attached, captured during this encounter, stored locally; an optional observation note field; encounter time; Continue to identification.' },
  { file: 'notes-describe', node: '1418:10113', flow: 'record', rightsCleared: true,
    title: 'Describe what you see (notes instead of photo)',
    alt: 'Step “EVIDENCE – 1 OF 5: Describe what you see.” with an empty text box for written notes and a Saved button — the no-photo alternative.' },
  { file: 'notes-saved', node: '1418:9366', flow: 'record', rightsCleared: true,
    title: 'Evidence saved (note attached)',
    alt: 'Step “EVIDENCE – 2 OF 5: Evidence saved” with “Note attached – 1, captured during this encounter, stored locally”, an optional observation note, encounter time and Continue to identification.' },
  { file: 'id-loading', node: '990:1816', flow: 'record', rightsCleared: true,
    title: 'Looking for suggestion — Evidence 3 of 5',
    alt: 'Step “EVIDENCE – 3 OF 5: Looking for suggestion” — “Check your evidence… Your record is saved. You may cancel without losing the evidence.” with a Cancel identification button.' },
  { file: 'id-suggestion', node: '990:1841', flow: 'record', rightsCleared: true,
    title: 'What might this be?',
    alt: 'Step “What might this be?” showing “Possible deer — For information purposes only, this is not an official assessment”, a Compare features tip, and buttons View possible deer, I’m not sure, Add more evidence.' },
  { file: 'id-saved', node: '1264:9537', flow: 'record', rightsCleared: true,
    title: 'Identification saved (tentative)',
    alt: 'Step “Identification saved” — “Possible deer – Tentative. Saved to your encounter. You can revise this after feedback.” and “You can change this later”.' },
  { file: 'id-pending', node: '1264:9874', flow: 'record', rightsCleared: true,
    title: 'Identification pending (keep unknown)',
    alt: 'Step “Identification pending” — “Unknown species. Saved to your observation without an identification.” Human feedback may confirm and help identify the species later.' },
  { file: 'location-permission', node: '1264:9564', flow: 'record', rightsCleared: true,
    title: 'Allow location?',
    alt: 'Location permission dialog explaining location is used to record where the encounter occurred; you can decline and enter a broad area. Buttons: Allow location and Don’t allow.' },
  { file: 'edit-observation', node: '1407:8494', flow: 'record', rightsCleared: false,
    title: 'Edit observation — Evidence 4 of 5',
    alt: 'Step “EVIDENCE – 4 OF 5: Edit observation” with a deer photo and editable fields: species Deer, behaviour Eating, number 2 animals, location Banff with a Hide Accurate Location option, and date.' },
  { file: 'ready-to-share', node: '1264:9658', flow: 'record', rightsCleared: true,
    title: 'Ready to share? — Evidence 5 of 5',
    alt: 'Step “EVIDENCE – 5 OF 5: Ready to share?” summarising evidence (1 photo, optional note), identification and behaviour (Possible deer, tentative, standing) and public location (approximate area, precise sharing off), with Continue to sharing.' },
  { file: 'submitting', node: '1264:9685', flow: 'record', rightsCleared: true,
    title: 'Submitting…',
    alt: 'Upload screen “Submitting…” — “Uploading encounter… Share button disabled while the request is active. One record only: same draft reference is reused when retrying.”' },
  { file: 'receipt', node: '1264:9705', flow: 'record', rightsCleared: false,
    title: 'Thanks for observation (receipt)',
    alt: 'Submission receipt “Thanks for observation” with the deer photo, “Deer — pending review”, a note that identification is still pending, and a status timeline: Submitted, then In review.' },

  // feedback
  { file: 'my-observation', node: '1423:10176', flow: 'feedback', rightsCleared: false,
    title: 'My observation',
    alt: 'Review result list “My observation” with three past records: Deer, Canada Goose and Rhinoceros, each with a photo.' },
  { file: 'review-confirmed', node: '1264:9739', flow: 'feedback', rightsCleared: false,
    title: 'Identification confirmed',
    alt: 'Review result “Identification confirmed” with a green Reviewed chip, the deer record, review feedback explaining the identification, “Reviewed by Fiona, Wildlife Inspector”, and research use “Not yet included in a project”.' },
  { file: 'review-more-info', node: '1264:9768', flow: 'feedback', rightsCleared: false,
    title: 'More information needed',
    alt: 'Review result “More information needed” with a yellow Uncertain chip, a Canada Goose record, reviewer feedback asking for another photo or notes, “Reviewed by Fiona”, a reminder to only use evidence you already have, and Add photos / Add notes buttons.' },

  // advanced
  { file: 'advanced-intro', node: '1508:8633', flow: 'advanced', rightsCleared: true,
    title: 'Advanced Access intro',
    alt: 'Advanced Access intro listing detailed observation tools, offline research protocols, advanced safety information, and “Reviewer access requires additional verification”, with a highlighted note on supporting certificates and a Begin verification button.' },
  { file: 'bear-quiz', node: '1508:8742', flow: 'advanced', rightsCleared: false,
    title: 'Safety & ethics scenario — black bear',
    alt: 'Quiz “QUESTIONS – 1 OF 3: Safety & ethics scenarios” with a black bear photo and the question about the correct way to respond to an unexpected black bear encounter, with four answer options.' },
  { file: 'supporting-evidence', node: '1508:9229', flow: 'advanced', rightsCleared: true,
    title: 'Supporting evidence (optional)',
    alt: 'Screen “Supporting evidence — Optional materials” explaining certificates can support an application but do not replace demonstrated performance, an upload slot, and a Skip for now button.' },
  { file: 'verification-result', node: '1508:9036', flow: 'advanced', rightsCleared: true,
    title: 'Verification result',
    alt: 'Verification Result screen showing “Approved — please wait for your result”, and options if access is not approved yet: more practice needed, safety knowledge required, view animal handbook.' },
  { file: 'congratulations', node: '1508:9012', flow: 'advanced', rightsCleared: true,
    title: 'Congratulations',
    alt: 'Congratulations screen: “You can now access advanced hiking and wildlife observation features”, checklist of passed test and submitted evidence, and Download Offline Resources (recommended).' },
  { file: 'offline-download', node: '1508:8940', flow: 'advanced', rightsCleared: true,
    title: 'Download offline resources',
    alt: 'Download Offline Resources screen with toggles for offline hiking maps (850MB), offline photo uploads (120MB) and offline audio and file uploads (80MB), and a download progress bar.' },
  { file: 'advanced-home', node: '1508:9355', flow: 'advanced', rightsCleared: false,
    title: 'Advanced home',
    alt: 'Advanced home screen in the same layout as Beginner: “Hi, Zoey”, Wildlife Safety Guide, a fox photo with “Observe beyond the surface — Capture detailed evidence and document your wildlife encounter”, My observation, and a recent observation.' },

  // reviewer
  { file: 'review-queue', node: '1575:12770', flow: 'reviewer', rightsCleared: false,
    title: 'Beginner’s Record queue',
    alt: 'Reviewer queue “Beginner’s Record — 12 pending review”, a list of submitted records from different users, each with a user avatar, species, evidence counts and a Check button.' },
  { file: 'record-review', node: '1508:9493', flow: 'reviewer', rightsCleared: false,
    title: 'Evidence and review',
    alt: 'Reviewer record detail for a Rhinoceros observation with behaviour, number, location and date, an Evidence and Review list (pictures 3, record 1) marked Clear or Unclear, and the observer’s notes.' },
];

export const screenByNode = Object.fromEntries(screens.map((s) => [s.node, s]));
export const screenByFile = Object.fromEntries(screens.map((s) => [s.file, s]));

// Key path 1 — safety-first capture → submit (app-flows.md map).
// Scroll-driven sticky phone on the landing page.
export const keyPath = [
  { screen: 'keep-distance', step: 'Safety before the camera',
    text: 'Tapping the camera first asks you to keep your distance. If you are too close, the app says so — and “Record Later” is always an option.' },
  { screen: 'evidence-method', step: 'Choose how to record',
    text: 'Evidence 1 of 5. Your location is noted, then you pick a method: photos or video, or a recording.' },
  { screen: 'keep-moment', step: 'Keep the moment — blurry is OK',
    text: '“A distant or blurry photo may still preserve context.” Retake from where you stand — never “go closer”.' },
  { screen: 'evidence-saved', step: 'Evidence saved locally',
    text: 'The photo is attached and stored on the phone. Adding a note is optional.' },
  { screen: 'id-loading', step: 'Looking for a suggestion',
    text: 'Your record is already saved, so you can cancel identification without losing the evidence.' },
  { screen: 'id-suggestion', step: 'What might this be?',
    text: '“Possible deer — for information purposes only, this is not an official assessment.” You can also say “I’m not sure”.' },
  { screen: 'id-saved', altScreen: 'id-pending', step: 'Tentative — or unknown',
    text: 'Use the tentative ID or keep the species unknown. Both are valid; human feedback can confirm or refine it later.' },
  { screen: 'edit-observation', step: 'Protect the location',
    text: 'Evidence 4 of 5. Check species, behaviour and number, and hide the accurate location of sensitive wildlife.' },
  { screen: 'ready-to-share', step: 'Ready to share?',
    text: 'Evidence 5 of 5. A last look: what you are sending, the tentative ID, and that only an approximate area is public.' },
  { screen: 'receipt', step: 'Submitted, then reviewed',
    text: 'A receipt shows distinct states — Submitted, then In review — so you know what happens next.' },
];

// Key paths 2–7 (app-flows.md "Key paths to animate"). Video recordings arrive in Track B (I7).
// video: null → poster still + "Video TBD" slot.
export const videoPaths = [
  { id: 'no-photo', title: 'No-photo alternate', poster: 'notes-describe',
    steps: ['Use notes instead', 'Describe what you see', 'Evidence saved'], video: null },
  { id: 'honest-id', title: 'Honest identification', poster: 'id-suggestion',
    steps: ['Looking for suggestion', 'What might this be?', 'Tentative vs Keep Unknown'], video: null },
  { id: 'protect-submit', title: 'Protect & submit', poster: 'ready-to-share',
    steps: ['Edit observation (Hide Accurate Location)', 'Ready to share?', 'Submitting → Receipt'], video: null },
  { id: 'feedback-loop', title: 'Feedback loop', poster: 'review-more-info',
    steps: ['My observation', 'More information needed', 'Add notes / photos'], video: null },
  { id: 'advanced', title: 'Advanced verification', poster: 'advanced-intro',
    steps: ['Bear scenario quiz', 'Supporting evidence (Skip for now)', 'Approved → offline download'], video: null },
  { id: 'reviewer', title: 'Reviewer', poster: 'review-queue',
    steps: ['Review queue', 'Evidence review', 'Decision'], video: null },
];
