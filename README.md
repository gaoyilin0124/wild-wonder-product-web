# WildWonder — product + process website

Product landing page, design-process page and team page for **WildWonder**, a safety-first
wildlife-observation app concept. IAT 334 final project, Team Qing (D101).
WildWonder is a student concept, not a released app.

Hand-written HTML, CSS and vanilla JavaScript, built with [Vite](https://vite.dev) (multi-page).

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve dist/
```

## Structure

```
index.html            landing page
process/index.html    design process
team/index.html       team
src/css/tokens.css    colours and fonts from the app style guide
src/css/styles.css    all site styles
src/js/main.js        entry: loads styles, renders the current page
src/js/pages/*.js     one renderer per page (builds HTML from the content files)
src/js/lightbox.js    enlarge screens on the process page
src/content/*.js      all site copy and data — edit content here, not in the renderers
assets/               fonts, optimised app screens (webp), favicon
scripts/optimise-images.mjs   PNG → WebP for app screens (`npm run img`)
```

Fields set to `null` in the content files render as visible **TBD** placeholders until real
material is added. The "Prototype" button (bottom-right) links to our Figma file.

## Credits

App screens designed by Team Qing in Figma. Fonts: Afacad and Pacifico (SIL Open Font License
1.1). Research sources are listed on the process page.
