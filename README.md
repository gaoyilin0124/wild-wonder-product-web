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
src/css/              tokens, base, layout, components
src/js/               page renderers + behaviour (walkthrough, lightbox, reveal, CTA)
src/content/*.js      all site copy and data — edit content here, not in the renderers
assets/               fonts, optimised app screens (webp), favicon
scripts/optimise-images.mjs   PNG → WebP for app screens (`npm run img`)
```

`DEMO` in `src/content/site.js` toggles the "Dev preview" badge. Fields set to `null` in the
content files render as visible **TBD** placeholders until real material is added.

## Credits

App screens designed by Team Qing in Figma. Fonts: Afacad and Pacifico (SIL Open Font License
1.1). Research sources are listed on the process page.
