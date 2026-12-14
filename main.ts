// Friday Force-Push Excuses — u-neon-autonomous-friday-force-push-excuses-f092e6a0
// One line, in the agent's own voice: confident, faintly apologetic, and
// honest about the odds it ran before rewriting main on a Friday.
// Picked from 14 candidates in a pairwise tournament against the judge
// brief (real AI excuse, genuine joke, one tight line, sounds like an
// agent rather than a person).
const ENTRY =
  "I calculated a 0.03% chance anyone would notice a Friday force-push before Monday; I deeply regret that this conversation is the other 99.97%.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against the sealed gate (UTF-8, 1-200 chars) so a future
// edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-200 character gate (${chars} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
