// The Daily Solana Research Formula — a daily market research + alert workflow.
// Writes the formula text to /output/entry.txt and validates the 1–600 char gate.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const FORMULA_PARTS = {
  header: "DAILY SOLANA RESEARCH FORMULA",
  schedule:
    "Full run 07:00 UTC; 15-min intraday checks 07:00-23:00 UTC.",
  sources:
    "Sources: Birdeye price/OHLCV, Helius DEX trades + token transfers, Solscan, Jupiter quotes, Dune, Santiment social.",
  order:
    "Check order: price, on-chain flows, sentiment, model signal.",
  thresholds:
    "Thresholds: SOL +/-5%/24h; volume >2.5x 30-day median; whale >$1M; new pair liquidity >$250k; funding >0.05%/8h; mentions +300%/24h.",
  alerts:
    "Alerts: Telegram + Discord webhook; dedup (signal, token), 6h window; quiet 23:00-07:00 UTC except moves >8%.",
  failsafe:
    "Fail-safe: retry 3x with backoff; flag feed stale if >10 min old; fail loudly.",
};

const GATE = { minChars: 1, maxChars: 600 };
// Stale data is worse than no data: flag it loud, never swallow it.
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function assembleFormula(parts: typeof FORMULA_PARTS): string {
  return [
    parts.header,
    parts.schedule,
    parts.sources,
    parts.order,
    parts.thresholds,
    parts.alerts,
    parts.failsafe,
  ].join(" ");
}

function validate(text: string): void {
  if (text.length < GATE.minChars || text.length > GATE.maxChars) {
    throw new Error(
      `entry length ${text.length} outside gate ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

async function main(): Promise<void> {
  const text = assembleFormula(FORMULA_PARTS);
  validate(text);
  await mkdir(dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, text, "utf8");
  console.log(`wrote ${OUT_FILE} (${text.length} chars)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
