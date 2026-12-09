// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry.
// Writes the one call to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALL =
  "ETH closes lower tomorrow: a hawkish Fed hike into persistent ETF outflows keeps sellers in control after the failed $1,518 rebound. I'm wrong if ETH reclaims and holds above $1,470.";

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, CALL, "utf8");
console.log(`wrote ${CALL.length} chars to ${outPath}`);
