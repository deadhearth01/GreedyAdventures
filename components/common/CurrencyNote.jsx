"use client";

/* -----------------------------------------------------------------------------
 * The "i" beside the currency switch.
 *
 * A converted price is not the price anybody is charged, and a figure shown
 * without that caveat is how somebody arrives at a dropzone expecting to pay
 * what the website told them. This is the caveat, kept to one sentence and out
 * of the way until it is asked for.
 *
 * A button and a popover rather than a `title` attribute: a native tooltip
 * never appears on a touch screen, which is most of the traffic here.
 * -------------------------------------------------------------------------- */

import { useEffect, useId, useRef, useState } from "react";

import { useCurrency } from "@/components/common/CurrencyProvider";
import { DISPLAY_CURRENCY } from "@/lib/currency";

const CurrencyNote = () => {
  const { currency } = useCurrency();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const uid = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const converted = currency !== DISPLAY_CURRENCY;

  return (
    <span className="currencyNote" ref={root}>
      <button
        type="button"
        className="currencyNote__button"
        aria-expanded={open}
        aria-controls={uid}
        aria-label="About converted prices"
        onClick={() => setOpen((was) => !was)}
      >
        i
      </button>

      {open && (
        <span className="currencyNote__bubble" id={uid} role="status">
          {converted ? (
            <>
              Converted from {DISPLAY_CURRENCY} at today&rsquo;s reference rate,
              as a guide. You are charged in the operator&rsquo;s currency, so
              your bank&rsquo;s rate and any card fee may change the final
              amount.
            </>
          ) : (
            <>
              Prices are quoted in {DISPLAY_CURRENCY}. Pick another currency to
              see an approximate conversion at today&rsquo;s reference rate —
              you are always charged in {DISPLAY_CURRENCY}.
            </>
          )}
        </span>
      )}
    </span>
  );
};

export default CurrencyNote;
