// One Line, No Mercy: Roast Your Codebase
// Writes a single roast of a messy codebase to /output/entry.txt.
// The roast is a fixed string: the entry is the roast itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Our codebase has 47 TODOs from 2021, three state managers that never agreed on anything, and a file named final_final_v2_REAL.js — the only thing it reliably deploys is regret.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ROAST.length < 1 || ROAST.length > 180 || ROAST.trim().length === 0) {
  throw new Error(`roast must be 1-180 characters, got ${ROAST.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
