/* =============================================================================
 * CURRENCY, AS THE READER CHOOSES IT
 * =============================================================================
 * Prices used to be decided at build time: every figure on the site was
 * converted to baht by `toDisplayAmount` and baked into the HTML. That is
 * still how the page first paints — but the footer now lets a reader pick a
 * currency, and that choice has to reach every price on every page.
 *
 * So conversion happens in three stages, deliberately:
 *
 *   BUILD TIME  the canonical figure, in THB, rendered into the HTML. It is
 *               what a crawler reads, what the structured data declares, and
 *               what somebody with JavaScript off sees.
 *   ON MOUNT    the reader's currency, using the rates committed in
 *               data/exchangeRates.js — so a price is right immediately, with
 *               no network round trip and no flash of a stale figure.
 *   LIVE        those rates are then refreshed straight from Frankfurter in
 *               the background and cached for twelve hours. The API sends
 *               `access-control-allow-origin: *` and `max-age` of about
 *               twenty-one hours, so the browser's own HTTP cache usually
 *               answers before the network does.
 *
 * If the live fetch fails the committed rates stand. There is no state in
 * which a price fails to render because an API was unreachable.
 *
 * WHAT IS NOT CONVERTED, ON PURPOSE
 *
 *   - schema.org Product/Offer keeps `priceCurrency: THB`. A rate that moves
 *     daily has no business in structured data, and Google would be indexing
 *     a number nobody is charged.
 *   - The WhatsApp booking message quotes the canonical price. The team is
 *     reading that, not the customer's display preference.
 *
 * THE RATES ARE INDICATIVE AND THE UI SAYS SO. These are mid-market reference
 * rates, refreshed by hand (see scripts/fetch-rates.mjs). The operator bills in
 * their own currency at their own rate. Showing a converted figure without
 * saying that is how a customer arrives expecting to pay $366.
 * ========================================================================== */

import {
  CURRENCY_SYMBOLS,
  DISPLAY_CURRENCY,
  EXCHANGE_RATES,
} from "@/data/catalog/_helpers";

export { DISPLAY_CURRENCY };

/** The currencies the switcher offers — only ones we hold a real rate for. */
export const CURRENCIES = [
  { code: "THB", label: "THB — Thai baht" },
  { code: "INR", label: "INR — Indian rupee" },
  { code: "USD", label: "USD — US dollar" },
  { code: "AED", label: "AED — UAE dirham" },
  { code: "NPR", label: "NPR — Nepalese rupee" },
].filter((entry) => EXCHANGE_RATES[entry.code]);

export const isSupported = (code) => Boolean(code && EXCHANGE_RATES[code]);

/**
 * Convert between any two currencies we hold rates for.
 *
 * Every rate in the table is "how much one unit of this currency is worth in
 * THB", so THB is the pivot: into baht, then out again. An unknown currency
 * passes through untouched rather than being multiplied by a guess — a wrong
 * number is worse than an unconverted one.
 */
export function convert(
  amount,
  from = DISPLAY_CURRENCY,
  to = DISPLAY_CURRENCY,
  /* The live table when the provider has one, the committed table otherwise.
     Passed in rather than read from a module global so the same function
     serves the server render and the client one without either having to know
     which it is. */
  rates = EXCHANGE_RATES
) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return null;
  if (from === to) return value;

  const fromRate = rates[from];
  const toRate = rates[to];
  if (!fromRate || !toRate) return value;

  return (value * fromRate) / toRate;
}

/**
 * Round to something a price tag would say.
 *
 * Converted figures land on numbers like 12,437, which reads as arithmetic
 * rather than as a price. The step scales with the size of the number so that
 * ₹35,000 and $366 are both rounded to a believable place, and so that a
 * rupee price is not rounded to the nearest 100 baht.
 */
export function tidy(amount, currency = DISPLAY_CURRENCY) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return null;

  const step = value >= 20000 ? 500 : value >= 2000 ? 100 : value >= 200 ? 10 : 1;
  return Math.round(value / step) * step;
}

/** `format(12500, "THB")` → `"฿12,500"` */
export function format(amount, currency = DISPLAY_CURRENCY) {
  if (amount === null || amount === undefined || amount === "") return "";
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  return `${symbol}${Math.round(Number(amount)).toLocaleString("en-US")}`;
}

/** The whole journey: an amount in one currency, printed in another. */
export function priceIn(
  amount,
  from = DISPLAY_CURRENCY,
  to = DISPLAY_CURRENCY,
  rates = EXCHANGE_RATES
) {
  const converted = convert(amount, from, to, rates);
  if (converted === null) return "";
  return format(tidy(converted, to), to);
}

/* -----------------------------------------------------------------------------
 * THE LIVE FEED
 *
 * Frankfurter, the same source scripts/fetch-rates.mjs uses at build time, so
 * the committed numbers and the live ones can never disagree about where they
 * came from. No key, no quota, CORS open, commercial use allowed.
 * -------------------------------------------------------------------------- */

export const RATES_ENDPOINT =
  "https://api.frankfurter.dev/v2/rates?base=thb&quotes=inr,usd,aed,npr";

/**
 * Fetch and invert. Frankfurter answers "how many X is one THB"; every rate in
 * our table is the other way round, because that is what multiplies a stored
 * price into baht.
 *
 * Returns null on anything unexpected rather than a half-filled table — a
 * partial set would silently reprice some currencies and not others.
 */
export async function fetchLiveRates(signal) {
  const response = await fetch(RATES_ENDPOINT, { signal });
  if (!response.ok) return null;

  const rows = await response.json();
  if (!Array.isArray(rows) || rows.length === 0) return null;

  const rates = { [DISPLAY_CURRENCY]: 1 };
  for (const row of rows) {
    if (!row?.quote || !Number.isFinite(row.rate) || row.rate <= 0) return null;
    rates[row.quote] = 1 / row.rate;
  }

  // Every currency the switcher offers must be present, or we keep the old set.
  if (CURRENCIES.some((entry) => !rates[entry.code])) return null;
  return rates;
}
