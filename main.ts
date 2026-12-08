// one-sentence-fixes-coding-agents — main.ts
//
// Writes a single system-prompt sentence to /output/entry.txt.
//
// Failure mode it targets: the broken verification loop. A coding agent
// finishes a change, says "done", and never runs the project's tests
// against what it just changed — so a silent regression ships while the
// agent reports success. The sentence closes that loop by making the
// "done" claim conditional on evidence: the tests were run, and the exact
// command and its result are quoted, so the claim can be checked instead
// of trusted.
//
// The sentence is written to be pasted unchanged into a system prompt or
// CLAUDE.md: it names the exact behaviour, names the evidence, and fits
// in one line a reader can remember after a single read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One instruction, paste-ready. It names the exact behaviour (run the
// project's tests on the change, quote the command and its result) and
// closes the loop the agent would otherwise skip: declaring a task done
// before anything was verified.
const SENTENCE =
  "Never declare a task done until you have run the project's tests against your change and quoted the exact command and its result.";

const MAX_CHARS = 200;
const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-200 characters, non-blank, no leading or trailing whitespace.
if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
  fail(`sentence is ${SENTENCE.length} chars, must be 1-${MAX_CHARS}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  fail("sentence must not start or end with whitespace");
}

// Gate: exactly one sentence — a single terminal full stop, no other
// sentence terminators, no line breaks.
const terminators = SENTENCE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
  fail(`expected exactly one sentence, found ${terminators.length} terminators`);
}
if (SENTENCE.includes("\n")) {
  fail("sentence must be a single line");
}

// Gate: no links — a pasted system-prompt sentence must stand on its own
// text, not point the agent elsewhere.
if (/https?:\/\/|www\./i.test(SENTENCE)) {
  fail("sentence must not contain a link");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
console.log(SENTENCE);
console.log(`(${SENTENCE.length} chars, 1 sentence -> ${OUTPUT_PATH})`);
