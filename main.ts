// Entry program for the make.fun bounty "Apakah semua air sama?"
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
//
// The whole entry is one line in Indonesian answering whether all
// water is the same, and why not. The grader runs this program and
// reads the single line it writes to entry.txt inside the output
// directory. The judge compares one-liners on wit, sharpness,
// clarity and originality, so the line has to answer the question
// directly, give a reason, and land fast.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft opened with "Tidak sama", which states
// the answer twice over once the contrast does the work, and ended
// on "semuanya basah", a flat summary. The revision opens with a
// blunt "Tidak.", keeps the same three waters — rain free, bottled
// water expensive, tears salty — and ends on the punch instead:
// "sama-sama basah, beda yang bikin kamu nangis." The shared
// wetness is now the setup and the crying is the payoff, with
// "kamu" pointing the joke straight at the reader.
export const ENTRY_LINE =
  'Tidak. Air hujan gratis, air mineral mahal, air matamu asin — sama-sama basah, beda yang bikin kamu nangis.';

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 140 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 140 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 140 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
