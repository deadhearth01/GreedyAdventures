"use client";

/* -----------------------------------------------------------------------------
 * The small currency switch that sits next to a price.
 *
 * The footer has the full control, but the footer is a long way from the thing
 * you are actually reading. Somebody looking at "฿12,500" and wondering what
 * that is in rupees should not have to scroll to the bottom of the page to
 * find out — the switch belongs beside the number that prompted the question.
 *
 * Deliberately quiet: no label, no border until you point at it, just the
 * three-letter code at the size of the text around it. It is an affordance for
 * the reader who wants it, not a control competing with the price.
 * -------------------------------------------------------------------------- */

import FormSelect from "@/components/booking/FormSelect";
import CurrencyNote from "@/components/common/CurrencyNote";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { CURRENCIES } from "@/lib/currency";

const CurrencyTag = ({ className = "" }) => {
  const { currency, setCurrency } = useCurrency();

  // One currency configured is not a choice.
  if (CURRENCIES.length < 2) return null;

  return (
    <span className="currencyTag">
      <FormSelect
        value={currency}
        onChange={setCurrency}
        /* Just the code here. The footer control spells the names out; beside
           a price there is no room and no need. */
        /* "฿ THB" rather than "THB" — the symbol is what the reader is
           actually choosing between, and it is what the price will carry. */
        options={CURRENCIES.map((entry) => ({
          value: entry.code,
          label: entry.label,
        }))}
        ariaLabel="Change display currency"
        className={`formSelect--tag ${className}`}
      />
      {/* The caveat travels with the control, so anywhere the switch appears
          the explanation is one tap away. */}
      <CurrencyNote />
    </span>
  );
};

export default CurrencyTag;
