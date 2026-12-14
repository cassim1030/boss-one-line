// One line to your boss you'd never send (make.fun entry, team03).
// Writes the frozen entry sentence to /output/entry.txt.
// The joke is the two-minute gap: a 1:58 deadline became a 2:00 "quick question".
import fs from "node:fs";
import path from "node:path";

const ENTRY =
  "Your 2:00 a.m. 'quick question' wasn't urgent — you just wanted a witness awake for the deadline you'd remembered at 1:58.";
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function resolveOutputDir(): string {
  return fs.existsSync("/output") ? "/output" : "output";
}

function validateEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS || entry.trim() === "") {
    throw new Error(`entry fails gate: ${chars} chars`);
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(entry: string): string {
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, entry, { encoding: "utf8" });
  const written = fs.readFileSync(target, "utf8");
  if (written !== entry) {
    throw new Error("read-back mismatch: entry not written cleanly");
  }
  return target;
}

function main(): void {
  validateEntry(ENTRY);
  const target = writeEntry(ENTRY);
  console.log(`entry.txt written to ${target} (${[...ENTRY].length} characters)`);
}

main();
