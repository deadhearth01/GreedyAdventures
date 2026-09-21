"use client";

/* -----------------------------------------------------------------------------
 * WHICH CURRENCY THE READER IS LOOKING AT, AND WHAT IT IS WORTH TODAY
 *
 * Holds two things: the currency they picked in the footer, and the rate table
 * to convert with. Both are shared by every <Price> on the page.
 *
 * THE FIRST PAINT IS ALWAYS THE DEFAULT CURRENCY, at the committed rates. That
 * is not a limitation, it is the contract: the server has already rendered
 * those figures into the HTML, so anything else on the first client render is
 * a hydration mismatch and React throws the tree away. `ready` goes true after
 * the first effect, and only then does <Price> start honouring the choice.
 *
 * THE RATES REFRESH THEMSELVES. Committed rates render immediately; the live
 * ones arrive from Frankfurter a moment later and replace them. Twelve hours
 * of localStorage caching on top of the API's own twenty-one-hour max-age
 * means the network is rarely touched at all, and a failed fetch is invisible
 * because the committed table is already in place.
 * -------------------------------------------------------------------------- */

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { EXCHANGE_RATES } from "@/data/catalog/_helpers";
import { DISPLAY_CURRENCY, fetchLiveRates, isSupported } from "@/lib/currency";

const CHOICE_KEY = "ga:currency";
const RATES_KEY = "ga:rates";
/* Thirty minutes. The primary source is a live mid-market feed, so a
   twelve-hour cache would have defeated the point of using it — but refetching
   on every page view would be a request per navigation for a number that moves
   in the fourth decimal place. */
const MAX_AGE_MS = 30 * 60 * 1000;

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(DISPLAY_CURRENCY);
  const [rates, setRates] = useState(EXCHANGE_RATES);
  const [ready, setReady] = useState(false);

  /* Restore the choice, and any cached rates, after the first paint. Reading
     localStorage during render would desync the server and client HTML. */
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHOICE_KEY);
      if (isSupported(saved)) setCurrencyState(saved);

      const cached = JSON.parse(window.localStorage.getItem(RATES_KEY) || "null");
      if (cached?.rates && Date.now() - cached.at < MAX_AGE_MS) {
        setRates(cached.rates);
      }
    } catch {
      /* Private mode, blocked storage, corrupt JSON. The committed rates and
         the default currency are already correct, so there is nothing to do. */
    }
    setReady(true);
  }, []);

  /* Then go and get today's. Aborted on unmount so a navigation mid-flight
     does not set state on a dead component. */
  useEffect(() => {
    if (!ready) return;

    let cached = null;
    try {
      cached = JSON.parse(window.localStorage.getItem(RATES_KEY) || "null");
    } catch {}
    if (cached?.rates && Date.now() - cached.at < MAX_AGE_MS) return;

    const controller = new AbortController();
    fetchLiveRates(controller.signal)
      .then((live) => {
        if (!live?.rates) return;
        setRates(live.rates);
        try {
          window.localStorage.setItem(
            RATES_KEY,
            JSON.stringify({ at: Date.now(), rates: live.rates, source: live.source })
          );
        } catch {}
      })
      .catch(() => {
        /* Offline, blocked, or the API is down. The committed rates stand. */
      });

    return () => controller.abort();
  }, [ready]);

  const setCurrency = (next) => {
    if (!isSupported(next)) return;
    setCurrencyState(next);
    try {
      window.localStorage.setItem(CHOICE_KEY, next);
    } catch {}
  };

  const value = useMemo(
    () => ({
      /* Before `ready`, every price must read as the server rendered it. */
      currency: ready ? currency : DISPLAY_CURRENCY,
      setCurrency,
      rates,
      ready,
    }),
    [currency, rates, ready]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

/**
 * Safe outside the provider: a <Price> rendered in a tree without one falls
 * back to the default currency and the committed rates rather than throwing.
 */
export function useCurrency() {
  return (
    useContext(CurrencyContext) || {
      currency: DISPLAY_CURRENCY,
      setCurrency: () => {},
      rates: EXCHANGE_RATES,
      ready: false,
    }
  );
}
