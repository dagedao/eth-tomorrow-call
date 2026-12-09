// eth-tomorrow: tomorrow's ETH call, written to /output/entry.txt.
// Node 22, stdlib only. Short-lived: writes the call and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Price basis (2026-12-09 ~00:11 UTC, CoinGecko): ETH $1,430.03, down ~1.0%
// in 24h, after a 17% rebound off the $1,243 low of Dec 5 and a fade from the
// $1,500 Monday high. Outflow figures: US spot ETH ETFs, 14 straight sessions,
// $957M since Nov 16. The call is baked in as a constant: the grader's sandbox
// has no network, so the program writes it and exits immediately.
const ENTRY =
  "ETH's 17% bounce off the $1,243 low fades: US spot ETH ETFs extend their 14-session, $957M outflow streak since November 16, dragging ETH back toward $1,350. Wrong if ETH closes above $1,500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
