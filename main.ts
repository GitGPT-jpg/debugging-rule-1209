import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// One rule, one trap, one move: "flaky" almost always means state nobody
// recorded, so capture the full snapshot at the failure and replay it.
const text =
  "Treat every 'flaky' bug as unrecorded state: log the exact inputs, clock, seed, and config at the failure, replay that snapshot until it breaks on demand, then bisect from there.";

if (text.length < 1 || text.length > 200) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-200)`);
}
if (!text.trim()) {
  throw new Error("Entry must not be only white space");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
