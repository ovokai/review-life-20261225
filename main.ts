// Funniest One-Line Review of Your Own Life in 2026
// Zero-dependency entry: writes one critic-style sentence to entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: Draft the review like a film critic — star rating up front,
// a specific detail from my own 2026 in the setup, then a quick turn.
const REVIEW =
  "★★☆☆☆ 2026 was a bold sequel: I taught an AI to chase two-dollar prizes all year, then wondered why it treated my life like a side quest.";

// Step 2: Validate the line against the brief before writing anything:
// one sentence, between 1 and 200 characters.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`review must be 1-200 chars, got ${chars}`);
  }
  if (line.includes("\n")) {
    throw new Error("review must be a single line");
  }
}

// Step 3: Resolve the output directory from the grader environment,
// falling back to /output when MAKEFUN_OUTPUT_DIR is not set.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Step 4: Create the output directory recursively if needed.
// Never remove or chmod the directory itself — the grader owns it
// and it may be a read-only-adjacent mount point.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: Validate, then write entry.txt with a trailing newline
// and make the file world-readable (0644) for the judge harness.
validate(REVIEW);
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, REVIEW + "\n", "utf8");
chmodSync(outPath, 0o644);

// Step 6: Echo the line and its character count so local runs and
// grader logs both show exactly what was submitted.
console.log(REVIEW);
console.log(`chars: ${[...REVIEW].length}`);
console.log(`wrote: ${outPath}`);
