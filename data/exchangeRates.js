/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT BY HAND.
 *
 *   npm run rates:update
 *
 * Daily reference rates from Frankfurter (98 central banks), inverted so each
 * number is "how much one unit of this currency is worth in THB" — which is
 * what data/catalog/_helpers.js multiplies a stored price by.
 *
 * Committed on purpose: the build reads this file and never the network, so it
 * works offline and a price only changes when someone commits a change to it.
 * See scripts/fetch-rates.mjs.
 * -------------------------------------------------------------------------- */

/** The date the rates were published, not the date they were fetched. */
export const RATES_AS_OF = "2026-09-21";

export const EXCHANGE_RATES = {
  "THB": 1,
  "AED": 9.072764,
  "INR": 0.347621,
  "NPR": 0.216976,
  "USD": 33.322226
};

export default EXCHANGE_RATES;
