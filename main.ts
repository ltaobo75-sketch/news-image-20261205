// News-image entry for 5 December 2026 (Node 22, standard library only).
// The entry image sits beside this file as entry.png; the program copies it
// to /output/entry.png, creating the output directory if needed. It writes
// the same bytes on every run: a plain copy, no timestamps, no randomness.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Fail loudly instead of writing a partial file if the image is missing.
if (!existsSync(source)) {
  throw new Error('entry.png missing next to main.ts');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, readFileSync(source));
