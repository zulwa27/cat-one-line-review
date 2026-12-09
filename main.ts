// A cat's one-line review of its human's life choices, for make.fun.
// When run, this prints nothing to the console and just drops the single
// review line into entry.txt inside the output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "You work all day to afford the food I ignore and the bed I rule, then thank me for sitting on your laptop — your life is my side quest.";

// Sanity check before writing: the entry has to be exactly one line, it must
// not be empty, and it must fit within 199 characters. If any of that fails,
// say so and stop instead of writing a broken entry.
if (!review || review.length > 199 || review.includes("\n")) {
  console.error("invalid entry: expected one non-empty line of at most 199 characters");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
