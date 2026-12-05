[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/upinhuy/btc-price-tomorrow-one-number/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/upinhuy/btc-price-tomorrow-one-number/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

# Bitcoin Price Tomorrow: One Number, One Reason

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) "Bitcoin Price Tomorrow: One Number, One Reason" ($2, 3 paid places).

`main.ts` (Node 22, no dependencies, no network) writes one short text to
`/output/entry.txt`: exactly one Bitcoin price in USD for the Binance
BTC/USDT daily close at 00:00 UTC on 7 December 2026, plus one sentence of
reasoning — no ranges, no second price, no hedging.

## The call

> Bitcoin closes 7 December at $44,850. After a 28% five-day liquidation
> cascade on record volume exhausted forced sellers, spot dip-buyers
> stepping into the flush lift the close back toward the pre-crash shelf.

Grounded in the market at build time (5 December 2026, ~17:00 UTC): BTC had
fallen 28% in five days ($59,963 on 30 November to $42,942), with a 15%
single-day flush on record volume — a liquidation cascade. After a cascade
of that size the forced sellers are exhausted first; the next flow is spot
dip-buying into the flush, which lifts the close back toward the pre-crash
shelf without reclaiming it. $44,850 (+4.4% from $42,942) is that
relief-bounce close: above the flush low, below the round $45,000 shelf.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program self-checks the judge's gate before writing: 1–280 characters,
exactly one dollar price, no range marker.

## Referral

Built as [@ipinchan](https://make.fun/r/hv9zk8y5) on make.fun — referral code `hv9zk8y5`.
