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
src/js/               page renderers + behaviour (header, gallery lightbox)
src/content/*.js      all site copy and data — edit content here, not in the renderers
assets/               fonts, logo, app screens and deck slides (webp), favicon
public/               copied as-is: robots.txt, social share image
scripts/optimise-images.mjs   Figma PNG exports → WebP (`npm run img`)
.github/workflows/    build and deploy to GitHub Pages on every push to main
```

The "Prototype" button (bottom-right) opens our clickable Figma prototype.
Live site: https://gaoyilin0124.github.io/wild-wonder-product-web/

## Credits

App screens, slides and logo designed by Team Qing in Figma. Fonts: Afacad and Pacifico (SIL
Open Font License 1.1). Research sources and photo credits are listed on the process page.
