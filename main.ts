// Funniest Sign on a Haunted Server Room Door
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a posted warning from the IT department: do not restore from
// backup, because the ghost lives in the backup — and it remembers who
// deleted it. 99 characters, no trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "WARNING: Do not restore from backup. The ghost is in it \u2014 Sam deleted it in 2019, and it remembers.";
const MAX_ENTRY_CHARS = 120;
const ENTRY_FILENAME = "entry.txt";

function checkEntry(line: string): string {
  if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(line)) {
    throw new Error("entry must be a single line with no control characters");
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = checkEntry(ENTRY);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, ENTRY_FILENAME), line, "utf8");
}

main();
