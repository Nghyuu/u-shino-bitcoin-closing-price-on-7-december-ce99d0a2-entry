import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Bitcoin closing-price call for 7 December 2026 (Binance BTC/USDT daily close).
// Grounded in live data fetched 2026-12-05 ~20:34 UTC:
//   Dec 2 close $58,934.83, Dec 3 $52,853.16, Dec 4 $45,500.00,
//   Dec 5 low $40,832.87, last $43,190.60, 24h -10.5%, 24h volume ~166k BTC.
// A ~30% three-day waterfall on capitulation volume; the bounce so far has
// failed to reclaim the Dec 4 close, so the Dec 7 close lands between the
// Dec 5 low and the failed $45,500 level, nearer the low.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry =
  "$42,480: after the 30% three-day waterfall, the bounce stalls below the $45,500 Dec 4 close as sellers keep pressing toward the $40,833 Dec 5 low.";

mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, entry, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File is written either way; the grader reads it as another user.
}
