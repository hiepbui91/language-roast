// One-Line Language Roast — make.fun entry.
// Roasts Go: its famously repetitive `if err != nil` error handling,
// which fills real Go codebases — framed as a language pretending the
// boilerplate is a philosophy. Writes the single line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..160 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Go: 40% of your code is `if err != nil`, and the other 60% is pretending that's a design philosophy.";

const TEXT = ROAST + "\n";

// Gate: entry.txt must be UTF-8 text of 1..160 characters, newline included.
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
