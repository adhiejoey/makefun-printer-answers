// The Printer Finally Answers — make.fun micro-bounty entry.
// Writes a single original printer line (1-240 chars) to /output/entry.txt.
//
// Draft (v1, written first, then revised for real):
//   "ERROR 51: Paper jam. I have printed 41,209 pages for this office
//    without complaint, and I chose to jam on the one your boss needed signed."
//   (138 chars — wordy, and the joke trails off instead of landing.)
// Revision (v2, kept — the better version):
//   Tightened the setup, cut "for this office", and added the flat,
//   passive-aggressive closer "I regret nothing." so the comeback lands
//   in a single read instead of fading out. 121 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ERROR 51: Paper jam. After 41,209 pages without complaint, I jammed on the one your boss needed signed. I regret nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
