// App screens + the key path shown on the landing page.
//
// `screens` maps every app screen used on the site to its image file.
//   node   Figma node ID on the final mockup page — stable across Figma edits.
//   file   base name in assets/screens/ (<file>-360.webp + <file>-720.webp)
// Animal photos inside some screens are credited on the process page (credits.js).
//
// Regenerate images: `npm run img` (reads the team's local Figma PNG exports).

export const screens = [
  { file: 'home', node: '990:1648',
    alt: 'Beginner home screen greeting “Hi, Zoey”, with a Wildlife Safety Guide card, a photo prompt “Spotted a wild animal? Tap the camera to record what you saw”, a Learn Wildlife card, a recent Canada Goose observation, and a labelled bottom bar: Home, Explore, camera, Saved, Profile.' },
  { file: 'keep-distance', node: '990:1683',
    alt: 'Warning screen “Keep your distance” with a distance gauge and camera button. Text: “You are too close; please move further away before continuing to film, or refrain from filming altogether.” Buttons: Record Later and Continue.' },
  { file: 'evidence-method', node: '1029:4028',
    alt: 'Step “EVIDENCE – 1 OF 5: What did you see?” showing a location map card marked “Current location has been recorded” and two recording methods: Take Photos / Record Videos, and Recording.' },
  { file: 'keep-moment', node: '990:1759',
    alt: 'Step “EVIDENCE – 2 OF 5: Keep this moment?” showing a captured deer photo and the note “Is it useful enough? A distant or blurry photo may still preserve context.” Buttons: Use this photo and Retake from here.' },
  { file: 'evidence-saved', node: '990:1786',
    alt: 'Step “EVIDENCE – 2 OF 5: Evidence saved” — Photo attached, captured during this encounter, stored locally; an optional observation note field; encounter time; Continue to identification.' },
  { file: 'notes-describe', node: '1418:10113',
    alt: 'Step “EVIDENCE – 1 OF 5: Describe what you see.” with an empty text box for written notes and a Saved button — the no-photo alternative.' },
  { file: 'id-loading', node: '990:1816',
    alt: 'Step “EVIDENCE – 3 OF 5: Looking for suggestion” — “Check your evidence… Your record is saved. You may cancel without losing the evidence.” with a Cancel identification button.' },
  { file: 'id-suggestion', node: '990:1841',
    alt: 'Step “What might this be?” showing “Possible deer — For information purposes only, this is not an official assessment”, a Compare features tip, and buttons View possible deer, I’m not sure, Add more evidence.' },
  { file: 'id-saved', node: '1264:9537',
    alt: 'Step “Identification saved” — “Possible deer – Tentative. Saved to your encounter. You can revise this after feedback.” and “You can change this later”.' },
  { file: 'edit-observation', node: '1407:8494',
    alt: 'Step “EVIDENCE – 4 OF 5: Edit observation” with a deer photo and editable fields: species Deer, behaviour Eating, number 2 animals, location Banff with a Hide Accurate Location option, and date.' },
  { file: 'ready-to-share', node: '1264:9658',
    alt: 'Step “EVIDENCE – 5 OF 5: Ready to share?” summarising evidence (1 photo, optional note), identification and behaviour (Possible deer, tentative, standing) and public location (approximate area, precise sharing off), with Continue to sharing.' },
  { file: 'receipt', node: '1264:9705',
    alt: 'Submission receipt “Thanks for observation” with the deer photo, “Deer — pending review”, a note that identification is still pending, and a status timeline: Submitted, then In review.' },
  { file: 'review-more-info', node: '1264:9768',
    alt: 'Review result “More information needed” with a yellow Uncertain chip, a Canada Goose record, reviewer feedback asking for another photo or notes, “Reviewed by Fiona”, a reminder to only use evidence you already have, and Add photos / Add notes buttons.' },
  { file: 'advanced-intro', node: '1508:8633',
    alt: 'Advanced Access intro listing detailed observation tools, offline research protocols, advanced safety information, and “Reviewer access requires additional verification”, with a highlighted note on supporting certificates and a Begin verification button.' },
  { file: 'supporting-evidence', node: '1508:9229',
    alt: 'Screen “Supporting evidence — Optional materials” explaining certificates can support an application but do not replace demonstrated performance, an upload slot, and a Skip for now button.' },
  { file: 'offline-download', node: '1508:8940',
    alt: 'Download Offline Resources screen with toggles for offline hiking maps (850MB), offline photo uploads (120MB) and offline audio and file uploads (80MB), and a download progress bar.' },
  { file: 'advanced-home', node: '1508:9355',
    alt: 'Advanced home screen in the same layout as Beginner: “Hi, Zoey”, Wildlife Safety Guide, a fox photo with “Observe beyond the surface — Capture detailed evidence and document your wildlife encounter”, My observation, and a recent observation.' },
  { file: 'review-queue', node: '1575:12770',
    alt: 'Reviewer queue “Beginner’s Record — 12 pending review”, a list of submitted records from different users, each with a user avatar, species, evidence counts and a Check button.' },
  { file: 'review-decision', node: '1614:12932',
    alt: 'Reviewer screen “Submit Review Results” for a rhinoceros record, with three choices — Approved, Requires Additional Information, Rejected — each with a short explanation, and an optional Review Notes box.' },
];

export const screenByFile = Object.fromEntries(screens.map((s) => [s.file, s]));

// Key path — safety-first capture → submit. Numbered grid in “How it works”.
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
  { screen: 'id-saved', step: 'Tentative — or unknown',
    text: 'Use the tentative ID or keep the species unknown. Both are valid; human feedback can confirm or refine it later.' },
  { screen: 'edit-observation', step: 'Protect the location',
    text: 'Evidence 4 of 5. Check species, behaviour and number, and hide the accurate location of sensitive wildlife.' },
  { screen: 'ready-to-share', step: 'Ready to share?',
    text: 'Evidence 5 of 5. A last look: what you are sending, the tentative ID, and that only an approximate area is public.' },
  { screen: 'receipt', step: 'Submitted, then reviewed',
    text: 'A receipt shows distinct states — Submitted, then In review — so you know what happens next.' },
];

// Other paths through the app, shown as small cards under the key path.
export const morePaths = [
  { title: 'No-photo alternate', screen: 'notes-describe',
    steps: ['Use notes instead', 'Describe what you see', 'Evidence saved'] },
  { title: 'Honest identification', screen: 'id-suggestion',
    steps: ['Looking for suggestion', 'What might this be?', 'Tentative vs Keep Unknown'] },
  { title: 'Protect & submit', screen: 'ready-to-share',
    steps: ['Edit observation (Hide Accurate Location)', 'Ready to share?', 'Submitting → Receipt'] },
  { title: 'Feedback loop', screen: 'review-more-info',
    steps: ['My observation', 'More information needed', 'Add notes / photos'] },
  { title: 'Advanced verification', screen: 'advanced-intro',
    steps: ['Bear scenario quiz', 'Supporting evidence (Skip for now)', 'Approved → offline download'] },
  { title: 'Reviewer', screen: 'review-queue',
    steps: ['Review queue', 'Evidence review', 'Approve, ask for more information or reject'] },
];
