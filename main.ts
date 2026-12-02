// Where the GPS Finally Gives Up — u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// Writes the one line a navigation device says out loud at the moment it
// finally gives up on you, to <output dir>/entry.txt as UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS, flat and done, quietly blaming the driver and resigning.
const LINE =
  "You have ignored fourteen of my last fifteen instructions, so I am resigning. Ask a stranger.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// The gate (kit RULES.txt): 1 to 200 UTF-8 characters, a single line, not
// only white space — anything else never reaches the judge.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters (gate), got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
