// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The entry is a program that writes one short text to /output/entry.txt:
// exactly ONE Bitcoin price in USD for the Binance BTC/USDT daily close at
// 00:00 UTC on 7 December 2026 (the day after the entry deadline), plus ONE
// sentence of reasoning. No ranges, no second price, no hedging.
//
// The call, grounded in the market at build time (5 Dec 2026, ~17:00 UTC):
// BTC had fallen 28% in five days ($59,963 on 30 Nov -> $42,942), with a
// 15% single-day flush on record $121B volume — a liquidation cascade, not
// an orderly drift. After a cascade of that size the forced sellers are
// exhausted first; the next flow is spot dip-buying into the flush, which
// lifts the close back toward the pre-crash shelf without reclaiming it.
// $44,850 (+4.4% from $42,942) is that relief-bounce close: above the flush
// low, below the round $45,000 shelf, one exact number.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes 7 December at $44,850. " +
  "After a 28% five-day liquidation cascade on record volume exhausted " +
  "forced sellers, spot dip-buyers stepping into the flush lift the " +
  "close back toward the pre-crash shelf.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

// Self-check the judge's gate before writing: 1-280 chars, exactly one
// dollar price, no range marker, no second number that reads as a price.
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-280`);
}
if (prices.length !== 1) {
  throw new Error(`entry must carry exactly one price, found: ${prices}`);
}
if (/[–—~]/.test(ENTRY) || /\$\d[\d,]*\s*[-–]\s*\$\d/.test(ENTRY)) {
  throw new Error("entry must not contain a price range");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

console.log(`wrote ${OUT_PATH} (${ENTRY.length} chars)`);
console.log(ENTRY);
