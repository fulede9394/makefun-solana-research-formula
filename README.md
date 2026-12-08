# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fulede9394/makefun-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fulede9394/makefun-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A daily Solana market research + alert workflow formula, entered in the
[make.fun bounty](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## What it is

`main.ts` writes a single text file, `/output/entry.txt`, containing the
formula: named data sources, a daily check order with times, concrete signal
thresholds that separate noise from action, alert routing with dedup, and a
fail-safe policy.

- **Sources:** Birdeye price/OHLCV, Helius on-chain (DEX trades, token
  transfers), Solscan, Jupiter quotes, Dune dashboards, Santiment social.
- **Schedule:** full run at 07:00 UTC; 15-minute intraday checks 07:00–23:00 UTC.
- **Order:** price first, then on-chain flows, then sentiment, then model signal.
- **Thresholds:** SOL ±5% in 24h; volume above 2.5x the 30-day median; whale
  transfer over $1M; new DEX pair liquidity over $250k; funding over 0.05%
  per 8h; social mentions up 300% in 24h.
- **Alerting:** Telegram + Discord webhook routing; dedup keyed by
  (signal, token) with a 6-hour window; quiet hours 23:00–07:00 UTC except
  moves over 8%.
- **Fail-safe:** retry 3 times with backoff; flag data stale if a feed is over
  10 minutes old; fail loudly, never silently.

## Run

```sh
node main.ts   # requires a TypeScript-capable runner, or compile first
```

The entry is validated before writing: it must be 1–600 characters and not
only whitespace, matching the competition gate.

## License

MIT — see [LICENSE](LICENSE).
