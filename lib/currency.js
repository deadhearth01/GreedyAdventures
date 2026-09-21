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

/**
 * The currencies the switcher offers — only ones we hold a real rate for.
 *
 * `label` carries the symbol as well as the code. A list reading THB / INR /
 * USD tells you nothing about what you are about to see; "฿ THB" does, and it
 * is the symbol the price will actually be printed with.
 */
export const CURRENCIES = [
  { code: "THB", name: "Thai baht" },
  { code: "INR", name: "Indian rupee" },
  { code: "USD", name: "US dollar" },
  { code: "AED", name: "UAE dirham" },
  { code: "NPR", name: "Nepalese rupee" },
]
  .filter((entry) => EXCHANGE_RATES[entry.code])
  .map((entry) => {
    /* AED and NPR have no glyph, so CURRENCY_SYMBOLS holds the code itself.
       Pasting that in front of the code gave "AED AED". */
    const symbol = (CURRENCY_SYMBOLS[entry.code] || "").trim();
    const mark = symbol && symbol !== entry.code ? `${symbol} ` : "";
    return {
      ...entry,
      symbol,
      label: `${mark}${entry.code}`,
      full: `${mark}${entry.code} — ${entry.name}`,
    };
  });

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
 * ACCURACY BEATS A TIDY-LOOKING NUMBER HERE, and that is a reversal.
 *
 * This used to round converted figures to a "believable" step — nearest 500
 * above 20,000, nearest 100 above 2,000 — on the reasoning that ₹40,274 reads
 * as arithmetic where ₹40,500 reads as a price. That reasoning is wrong for a
 * converted price, because the reader can check it. ฿14,000 is ₹40,274 at our
 * rate; we were printing ₹40,500, which is ₹226 over. Anyone who pasted the
 * figure into Wise or Google saw us inflating by half a percent, and the
 * rounding error was three times larger than the gap between our rate and
 * theirs.
 *
 * So a converted amount is rounded to the whole unit and no further. The base
 * currency is not rounded at all: those are the prices as the catalogue stores
 * them, already whole numbers somebody chose.
 */
export function tidy(amount, currency = DISPLAY_CURRENCY) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return null;
  return Math.round(value);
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

/**
 * The same price, split into its symbol and its figure.
 *
 * The two animate differently when the currency changes — the digits stagger
 * in one at a time, the symbol just swaps with a small lift — so the renderer
 * needs them apart rather than having to guess where one ends by counting
 * characters. `full` is kept alongside for the accessible name, which must
 * still read as one price.
 */
export function priceParts(
  amount,
  from = DISPLAY_CURRENCY,
  to = DISPLAY_CURRENCY,
  rates = EXCHANGE_RATES
) {
  const converted = convert(amount, from, to, rates);
  if (converted === null) return null;

  const symbol = CURRENCY_SYMBOLS[to] ?? `${to} `;
  const figure = Math.round(tidy(converted, to)).toLocaleString("en-US");

  return { symbol, figure, full: `${symbol}${figure}` };
}

/* -----------------------------------------------------------------------------
 * THE LIVE FEED
 *
 * Frankfurter, the same source scripts/fetch-rates.mjs uses at build time, so
 * the committed numbers and the live ones can never disagree about where they
 * came from. No key, no quota, CORS open, commercial use allowed.
 * -------------------------------------------------------------------------- */

/* WHY THERE ARE TWO SOURCES, IN THIS ORDER.
 *
 * Frankfurter is the one the build uses, and it is the right choice for a
 * committed figure: central-bank reference rates, open source, no key. But it
 * publishes once a day and some currencies land a day late — INR was showing
 * 2.8767 against a live mid-market of 2.881, which is 0.15% and about ₹66 on a
 * ₹40,000 trip. Anyone checking the number against Wise or Google sees the
 * gap, and the client did.
 *
 * Coinbase publishes a live fiat mid-market and tracks those converters to
 * within about 0.04%. It sends `cache-control: no-store`, so the figure is
 * current rather than a cached daily snapshot.
 *
 * So: Coinbase for what the reader sees, Frankfurter if Coinbase is
 * unreachable, and the rates committed in data/exchangeRates.js if both are.
 * Each step down is more stale and none of them is broken.
 */
export const RATE_SOURCES = [
  {
    name: "coinbase",
    url: "https://api.coinbase.com/v2/exchange-rates?currency=THB",
    /* `{ data: { rates: { INR: "2.8799" } } }`, quoted as strings, and it
       carries every currency in existence — so pick out ours rather than
       inverting the lot. */
    parse: (body) => {
      const table = body?.data?.rates;
      if (!table) return null;
      const rates = { [DISPLAY_CURRENCY]: 1 };
      for (const { code } of CURRENCIES) {
        if (code === DISPLAY_CURRENCY) continue;
        const perTHB = Number(table[code]);
        if (!Number.isFinite(perTHB) || perTHB <= 0) return null;
        rates[code] = 1 / perTHB;
      }
      return rates;
    },
  },
  {
    name: "frankfurter",
    url: "https://api.frankfurter.dev/v2/rates?base=thb&quotes=inr,usd,aed,npr",
    parse: (body) => {
      if (!Array.isArray(body) || body.length === 0) return null;
      const rates = { [DISPLAY_CURRENCY]: 1 };
      for (const row of body) {
        if (!row?.quote || !Number.isFinite(row.rate) || row.rate <= 0) return null;
        rates[row.quote] = 1 / row.rate;
      }
      return rates;
    },
  },
];

/**
 * The first source that answers with a complete table wins.
 *
 * Complete is the important word: a partial set would silently reprice some
 * currencies and not others, which is worse than not refreshing at all. Any
 * source that cannot fill every entry in CURRENCIES is skipped.
 */
export async function fetchLiveRates(signal) {
  for (const source of RATE_SOURCES) {
    try {
      const response = await fetch(source.url, { signal });
      if (!response.ok) continue;

      const rates = source.parse(await response.json());
      if (!rates) continue;
      if (CURRENCIES.some((entry) => !rates[entry.code])) continue;

      return { rates, source: source.name };
    } catch (error) {
      // An abort is the component unmounting, not a bad source. Stop.
      if (error?.name === "AbortError") throw error;
    }
  }
  return null;
}
