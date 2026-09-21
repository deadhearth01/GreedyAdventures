"use client";

/* -----------------------------------------------------------------------------
 * A price, in whatever currency the reader has chosen.
 *
 * `amount` and `from` are the figure as stored — a rupee course stays 30000
 * INR here, and the conversion happens at render. Converting from the original
 * rather than from an already-rounded baht figure keeps one rounding step
 * instead of two; the old path turned ₹30,000 into ฿10,400 and then back into
 * ₹29,930.
 * -------------------------------------------------------------------------- */

import { useCurrency } from "@/components/common/CurrencyProvider";
import { DISPLAY_CURRENCY, priceIn } from "@/lib/currency";

const Price = ({ amount, from = DISPLAY_CURRENCY, className }) => {
  const { currency, rates } = useCurrency();
  const text = priceIn(amount, from, currency, rates);
  if (!text) return null;

  /* The figure changes after mount when the reader has picked another
     currency, and again when live rates land. Both are deliberate updates to
     text the server rendered, which is exactly what this attribute is for. */
  return (
    <span className={className} suppressHydrationWarning>
      {text}
    </span>
  );
};

export default Price;
