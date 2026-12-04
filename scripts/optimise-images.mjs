#!/usr/bin/env node
// Turn the team's Figma PNG exports into small WebP files for the site.
//
//   app screens  doc/figma/final-mockup/*.png → assets/screens/<file>-{360,720}.webp
//   deck slides  doc/figma/slides/*.png       → assets/process/<file>-{480,960}.webp
//   logo         doc/figma/logo/logo.svg      → assets/logo.svg
//   share image  logo + home screen           → public/og-image.png (1200×630)
//
// Export files are named <prefix>_<nodeId>_<name>.png, so each image is found by its Figma
// node ID (listed in src/content/walkthrough.js and src/content/process.js).
// The doc/ folder stays on the team's machines; only the outputs are published.
//
// Usage: npm run img            (skip outputs that already exist)
//        npm run img -- --force (re-encode everything)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { evidence } from '../src/content/process.js';
import { screens } from '../src/content/walkthrough.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIGMA = path.join(ROOT, 'doc/figma');
const MAX_BYTES = 150 * 1024;
const QUALITIES = [80, 72, 64, 56, 48];
const BACKGROUND = '#FCF9F0';
const force = process.argv.includes('--force');

const sets = [
  { src: 'final-mockup', out: 'assets/screens', widths: [360, 720], items: screens },
  { src: 'slides', out: 'assets/process', widths: [480, 960], items: Object.values(evidence).flat() },
];

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/** Largest quality that keeps the file under MAX_BYTES. */
async function encode(input, width) {
  for (const quality of QUALITIES) {
    const buf = await sharp(input).resize({ width }).webp({ quality, effort: 5 }).toBuffer();
    if (buf.length <= MAX_BYTES) return { buf, quality };
  }
  throw new Error(`cannot fit ${path.basename(input)} @${width}w under ${MAX_BYTES / 1024} KB`);
}

/** Path of the PNG export for a Figma node, or null. */
function findExport(files, dir, node) {
  const tag = `_${node.replace(':', '-')}_`;
  const name = files.find((f) => f.includes(tag) && f.endsWith('.png'));
  return name ? path.join(dir, name) : null;
}

async function convertSet({ src, out, widths, items }, problems) {
  const dir = path.join(FIGMA, src);
  const files = await fs.readdir(dir);
  await fs.mkdir(path.join(ROOT, out), { recursive: true });

  for (const item of items) {
    const input = findExport(files, dir, item.node);
    if (!input) {
      problems.push(`no export for ${item.file} (${item.node}) in ${src}/`);
      continue;
    }
    for (const w of widths) {
      const target = path.join(ROOT, out, `${item.file}-${w}.webp`);
      if (!force && (await exists(target))) continue;
      const { buf, quality } = await encode(input, w);
      await fs.writeFile(target, buf);
      console.log(`${out}/${item.file}-${w}.webp  q${quality}  ${(buf.length / 1024).toFixed(1)} KB`);
    }
  }
}

/** Social share card: logo on the left, the home screen on the right. */
async function shareImage() {
  const target = path.join(ROOT, 'public/og-image.png');
  if (!force && (await exists(target))) return;
  const dir = path.join(FIGMA, 'final-mockup');
  const home = findExport(await fs.readdir(dir), dir, screens.find((s) => s.file === 'home').node);
  const logo = await sharp(path.join(FIGMA, 'logo/logo.svg'), { density: 600 }).resize(340).png().toBuffer();
  const phone = await sharp(home).resize({ height: 560 }).png().toBuffer();
  await fs.mkdir(path.dirname(target), { recursive: true });
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: BACKGROUND } })
    .composite([
      { input: logo, left: 170, top: 145 },
      { input: phone, left: 720, top: 35 },
    ])
    .png()
    .toFile(target);
  console.log('public/og-image.png');
}

async function main() {
  const problems = [];
  for (const set of sets) await convertSet(set, problems);
  await fs.copyFile(path.join(FIGMA, 'logo/logo.svg'), path.join(ROOT, 'assets/logo.svg'));
  await shareImage();

  if (problems.length) {
    console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
