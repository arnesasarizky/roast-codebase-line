// One Line, No Mercy: Roast Your Codebase
// Writes the roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no clock, no randomness, no network. Node 22, no dependencies.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened the repo at 2am and found a 600-line bash script whose only job is submitting a one-line joke — the punchline compiles, the joke doesn't.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
}

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = writeEntry(outDir, LINE);
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("written file does not match the entry line");
  }
  console.log(`wrote ${LINE.length} chars to ${outPath}`);
}

main();
