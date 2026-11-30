// The Funniest Thing Your Washing Machine Would Say
// -------------------------------------------------------
// Program/v1 entrypoint for make.fun competition
// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.
// It writes one short first-person line in the washing machine's
// voice to entry.txt in the harness output directory. The harness
// sets MAKEFUN_OUTPUT_DIR; a local run falls back to /output.
// Node 22, standard library only. No network, no files outside
// this repository, no environment secrets, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, one clause per line so the wording stays exact. The
// machine brags about spinning the owner's secrets at full speed,
// then lands the punch: it has never once told the dryer. Smug,
// machine-only, and the laugh comes out of the drum itself.
// 72 characters / 74 bytes UTF-8: inside the gate of 1-280
// characters, not only white space, single line.
const CLAUSES = [
  "I spin your secrets at 1,400 rpm —",
  "and I have never once told the dryer.",
];

const GATE_MIN = 1;
const GATE_MAX = 280;

function assemble(): string {
  return CLAUSES.join(" ").trim();
}

function validate(text: string): string {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function run(): void {
  const text = validate(assemble());
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

run();
