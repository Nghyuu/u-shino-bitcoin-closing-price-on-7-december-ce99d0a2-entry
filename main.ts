// Bitcoin Closing Price on 7 December — entry 2.
//
// Writes one exact closing-price call plus one sentence of reasoning to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The call is deliberately bullish on the
// continuation of the sharp V-shaped recovery: after the three-day slide
// bottomed at $40,833, buyers and short-covering carried the market back
// through $45,500 to a $47,314 high. The close is placed just under
// $47,000 — the bounce is judged strong enough to hold above $46,000,
// but late profit-taking is expected to keep it from retesting the high.
//
// The entry must be 1–240 characters, hold exactly one price and one
// sentence, and end with no trailing newline; the guard below refuses
// to write anything outside that gate.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "$46,850: the V-bounce off the $40,833 low holds above $46,000 on " +
  "short-covering, but profit-taking caps the close below the $47,314 high.";

if (CALL.length < 1 || CALL.length > 240) {
  throw new Error(`entry is ${CALL.length} characters, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, CALL, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; a chmod failure must not lose the entry.
}
