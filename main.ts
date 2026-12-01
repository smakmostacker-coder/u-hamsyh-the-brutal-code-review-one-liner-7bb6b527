// The Brutal Code Review One-Liner
// Writes one scathing line of code review feedback to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only, deterministic, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "You named it `isValid` and it returns true for every input, including the ones it was written to reject.";

// Gate validation: 1-240 characters, a single line, not only whitespace,
// no double spaces or tabs, ends with a period.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.includes("\t")) {
  throw new Error("entry must be a single printable line (no newline or tab characters)");
}
if (LINE.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
