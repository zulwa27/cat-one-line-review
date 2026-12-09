// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Writes exactly one line (at most 199 characters) — the review the cat would
// write about their human's life choices — to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
// Node 22, standard library only, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'You work all day to afford the food I ignore and the bed I rule, then thank me for sitting on your laptop — your life is my side quest.';

// Validation guard: the entry must be exactly one non-empty line of at most 199
// characters. Fail loudly instead of writing a bad entry.
if (LINE.length === 0 || LINE.length > 199 || LINE.includes('\n')) {
  console.error('error: entry must be one non-empty line of at most 199 characters');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
