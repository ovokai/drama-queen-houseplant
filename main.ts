// Drama Queen Houseplant — make.fun entry
// Writes one dramatic, funny line in the voice of a houseplant nobody
// has watered, to /output/entry.txt (gate: 1-140 UTF-8 chars).
// Zero dependencies, Node standard library only, fully deterministic.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1 — Compose the line: absurd precision (Day 19) + deadpan spite
// as the fuel + a twist at the end (the plant now charges rent, in leaves).
// The neglect is stated up front; the voice is one wounded, dignified plant.
const SETUP = "Day 19 without water: I am now photosynthesizing purely out of spite,";
const TWIST = "and I have begun charging you rent in leaves.";
const LINE = `${SETUP} ${TWIST}`;

// Step 2 — Validate the gate before touching the disk: one line, 1-140
// characters, not only whitespace, no control characters.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
}

validate(LINE);

// Step 3 — Resolve the output directory: /output by default, overridable
// with OUTPUT_DIR or a first CLI argument (handy for local test runs).
// The directory itself is never deleted, only created if missing.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Step 4 — Write entry.txt atomically and deterministically: write the
// exact line to a temp file in the same directory, then rename it into
// place, so a reader never sees a half-written file. No trailing newline.
const target = join(outDir, "entry.txt");
const staging = join(outDir, ".entry.txt.tmp");
writeFileSync(staging, LINE, "utf8");
renameSync(staging, target);

// Step 5 — Verify by reading the file back and comparing byte for byte,
// then print the line and its character count for the run log.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: entry.txt does not match the line");
}
console.log(`Wrote ${[...written].length} characters to ${target}:`);
console.log(written);
