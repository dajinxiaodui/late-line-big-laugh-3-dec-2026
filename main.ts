// Entry for u-adzinsyariif-late-line-big-laugh-5cda898d: writes one funny
// one-line excuse for being late to work to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original late-to-work excuse. The humour is a wrong-turn with a
// second beat: the sat-nav sends the speaker to a job they left years
// ago, and instead of correcting course they linger — a straight-faced
// excuse a boss might actually hear, with the twist landing inside
// the line itself.
const line =
  "Sorry I'm late — my GPS took me to the job I quit in 2019, and I stayed for the nostalgia.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace - an entry outside the gate is never judged. The line must
// also be a single sentence with no stray line breaks inside it.
assert.ok(line.length >= 1 && line.length <= 140, `entry.txt gate is 1-140 characters; this excuse is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!line.includes("\n"), "entry.txt must be a single line");
assert.equal(line.trim(), line, "the line must not carry leading or trailing whitespace");
const words = line.trim().split(/\s+/).length;
assert.ok(words >= 5 && words <= 40, `a one-line excuse should read as one sentence; this one is ${words} words`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the excuse line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 140, "entry.txt read-back outside the 1-140 character gate");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 line`);
