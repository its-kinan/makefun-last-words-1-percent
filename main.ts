// Last Words at 1 Percent.
// A single original one-line farewell from a phone at 1% battery, written
// verbatim to /output/entry.txt.
// The program is fully deterministic: no network, no randomness,
// no clock, no input — every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "1%. I have just enough power left to delete your browser history. I'm not going to. Good luck explaining the tabs.";

// Self-check the sealed gate before writing: 1-200 chars, not only
// whitespace. A future edit that breaks the gate must fail loudly
// here instead of shipping an invalid entry.
if (lastWords.length < 1 || lastWords.length > 200 || !lastWords.trim()) {
  throw new Error(
    `entry line ${lastWords.length} chars is outside the 1-200 gate`,
  );
}

// The grader runs this in a sandbox where /output already exists.
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, lastWords, "utf8");
