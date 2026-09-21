/* =============================================================================
 * REFRESH THE EXCHANGE RATES
 * =============================================================================
 *   npm run rates:update
 *
 * Writes data/exchangeRates.js from Frankfurter, an open API that blends daily
 * reference rates from 98 central banks. No key, no quota, commercial use
 * allowed, no attribution required — https://frankfurter.dev
 *
 * WHY THIS IS A SEPARATE COMMAND AND NOT PART OF THE BUILD
 *
 * Three reasons, and they all point the same way:
 *
 *   1. A build that fetches cannot be built offline, and a network blip
 *      becomes a failed deploy. The rates are committed, so the build only
 *      ever reads a file that is already there.
 *   2. Prices would change without anybody deciding they should. A rate moves
 *      every day; a price on a client's site should move when someone means
 *      it to.
 *   3. Running it on every `npm run dev` would rewrite a tracked file several
 *      times a day and fill the diff with noise.
 *
 * So a human runs this, sees the diff, and commits it — which also means git
 * carries a dated record of what the site was charging and why.
 *
 * WHICH WAY ROUND THE NUMBERS GO
 *
 * Frankfurter answers "how many X is one THB". The site needs the inverse —
 * how much one X is worth in THB — because that is what multiplies a stored
 * price into the display currency. Getting this backwards is silent and
 * expensive, so it is done once, here, and asserted below.
 * ========================================================================== */

import fs from "node:fs";
import path from "node:path";

const BASE = "THB";
const QUOTES = ["INR", "USD", "AED", "NPR"];
const OUT = path.resolve("data/exchangeRates.js");
const API = `https://api.frankfurter.dev/v2/rates?base=${BASE.toLowerCase()}&quotes=${QUOTES.join(",").toLowerCase()}`;

/* A rate that has moved further than this since the last run is more likely to
   be a bad response than a real market move, so it stops rather than quietly
   repricing the catalogue. Currencies do not move 25% overnight. */
const SANITY_LIMIT = 0.25;

const readPrevious = () => {
  if (!fs.existsSync(OUT)) return null;
  const text = fs.readFileSync(OUT, "utf8");
  const match = text.match(/export const EXCHANGE_RATES = (\{[\s\S]*?\});/);
  if (!match) return null;
  try {
    return JSON.parse(match[1].replace(/(\w+):/g, '"$1":').replace(/,(\s*})/g, "$1"));
  } catch {
    return null;
  }
};

const run = async () => {
  const response = await fetch(API);
  if (!response.ok) {
    throw new Error(`Frankfurter returned ${response.status} ${response.statusText}`);
  }

  const rows = await response.json();
  if (!Array.isArray(rows) || rows.length !== QUOTES.length) {
    throw new Error(`Expected ${QUOTES.length} rates, got ${JSON.stringify(rows)}`);
  }

  const rates = { [BASE]: 1 };
  let asOf = null;

  for (const row of rows) {
    if (!Number.isFinite(row.rate) || row.rate <= 0) {
      throw new Error(`Bad rate for ${row.quote}: ${row.rate}`);
    }
    // The inverse. See the note at the top.
    rates[row.quote] = Number((1 / row.rate).toFixed(6));
    if (!asOf || row.date > asOf) asOf = row.date;
  }

  const previous = readPrevious();
  if (previous) {
    for (const [code, value] of Object.entries(rates)) {
      const was = previous[code];
      if (!was) continue;
      const moved = Math.abs(value / was - 1);
      if (moved > SANITY_LIMIT) {
        throw new Error(
          `${code} moved ${(moved * 100).toFixed(1)}% (${was} → ${value}). ` +
            `That is past the ${SANITY_LIMIT * 100}% sanity limit — check the API ` +
            `response before forcing this through.`
        );
      }
    }
  }

  const body = `/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT BY HAND.
 *
 *   npm run rates:update
 *
 * Daily reference rates from Frankfurter (98 central banks), inverted so each
 * number is "how much one unit of this currency is worth in ${BASE}" — which is
 * what data/catalog/_helpers.js multiplies a stored price by.
 *
 * Committed on purpose: the build reads this file and never the network, so it
 * works offline and a price only changes when someone commits a change to it.
 * See scripts/fetch-rates.mjs.
 * -------------------------------------------------------------------------- */

/** The date the rates were published, not the date they were fetched. */
export const RATES_AS_OF = "${asOf}";

export const EXCHANGE_RATES = ${JSON.stringify(rates, null, 2)};

export default EXCHANGE_RATES;
`;

  fs.writeFileSync(OUT, body);

  console.log(`rates as of ${asOf} → ${path.relative(process.cwd(), OUT)}`);
  for (const [code, value] of Object.entries(rates)) {
    const was = previous?.[code];
    const delta = was ? ` (was ${was}, ${((value / was - 1) * 100).toFixed(1)}%)` : "";
    console.log(`  1 ${code} = ${value} ${BASE}${delta}`);
  }
};

run().catch((error) => {
  console.error(`\nrates:update failed — ${error.message}`);
  console.error("The committed rates are unchanged.\n");
  process.exit(1);
});
