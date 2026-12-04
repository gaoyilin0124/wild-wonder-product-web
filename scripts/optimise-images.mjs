#!/usr/bin/env node
// Optimise Figma screen exports → assets/screens/<name>-<width>.webp
//
// Source: doc/figma/final-mockup/<S###|X>_<nodeId>_<name>.png (local only, never deployed).
// Mapping: `screens` in src/content/walkthrough.js (node → file).
// Output: two widths per screen, each ≤ MAX_BYTES (quality steps down until it fits).
//
// Usage: npm run img            (skip files that already exist)
//        npm run img -- --force (re-encode everything)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { screens } from '../src/content/walkthrough.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'doc/figma/final-mockup');
const OUT_DIR = path.join(ROOT, 'assets/screens');
const WIDTHS = [360, 720];
const MAX_BYTES = 150 * 1024;
const QUALITIES = [80, 72, 64, 56, 48];
const force = process.argv.includes('--force');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function encode(input, width) {
  for (const quality of QUALITIES) {
    const buf = await sharp(input).resize({ width }).webp({ quality, effort: 5 }).toBuffer();
    if (buf.length <= MAX_BYTES) return { buf, quality };
  }
  throw new Error(`cannot fit ${path.basename(input)} @${width}w under ${MAX_BYTES} bytes`);
}

async function main() {
  const sources = await fs.readdir(SRC_DIR).catch(() => {
    throw new Error(`missing ${SRC_DIR} — run doc/figma/refresh.py --images first`);
  });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const problems = [];
  for (const s of screens) {
    const tag = `_${s.node.replace(':', '-')}_`;
    const src = sources.find((f) => f.includes(tag) && f.endsWith('.png'));
    if (!src) {
      problems.push(`no export for ${s.file} (${s.node})`);
      continue;
    }
    for (const w of WIDTHS) {
      const out = path.join(OUT_DIR, `${s.file}-${w}.webp`);
      if (!force && (await exists(out))) continue;
      const { buf, quality } = await encode(path.join(SRC_DIR, src), w);
      await fs.writeFile(out, buf);
      console.log(`${s.file}-${w}.webp  q${quality}  ${(buf.length / 1024).toFixed(1)} KB  ← ${src}`);
    }
  }

  if (problems.length) {
    console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
