// One Line, No Mercy: Roast Your Codebase
// Writes a single roast of a messy codebase to /output/entry.txt.
// The roast is a fixed string: the entry is the roast itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Our codebase has 47 TODOs from 2021, three state managers locked in a permanent cold war, and a file named final_final_v2_REAL.js — the only thing it reliably ships is regret.";

// The bounty demands exactly one line of 1-180 characters. Validate the
// roast structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateRoast(roast) {
  if (roast.length < 1 || roast.length > 180) {
    throw new Error(`roast must be 1-180 characters, got ${roast.length}`);
  }
  if (/[\r\n]/.test(roast)) {
    throw new Error("roast must be a single line, no line breaks allowed");
  }
  if (roast !== roast.trim()) {
    throw new Error("roast must not start or end with whitespace");
  }
}

validateRoast(ROAST);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
