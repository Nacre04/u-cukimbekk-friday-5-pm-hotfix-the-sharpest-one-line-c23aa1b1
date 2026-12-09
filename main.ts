import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "fix(checkout): revert the 4:59 PM deploy; payments work, weekend saved";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate mirroring the kit: 1-100 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 100) {
  throw new Error(`entry length ${ENTRY.length} outside 1-100 chars`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line (no newline)");
}

writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verification: read back and confirm byte-identical content.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
