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

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { useCurrency } from "@/components/common/CurrencyProvider";
import { DISPLAY_CURRENCY } from "@/lib/currency";

const CurrencyNote = () => {
  const { currency } = useCurrency();
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const root = useRef(null);
  const bubble = useRef(null);
  const uid = useId();

  /* NUDGED BACK ON SCREEN, MEASURED RATHER THAN GUESSED.
     No CSS anchor wins both edges: centred on the button it hung 59px off the
     right of a desktop footer, and anchored right it hung 150px off the left
     of a 390px phone — both measured. So it is anchored right and then shifted
     by however much it actually overflows, which is the only version that is
     correct at every width and for every position on the page.

     useLayoutEffect because this reads a box and writes a transform from it;
     doing that after paint is one frame of the bubble in the wrong place. */
  useLayoutEffect(() => {
    if (!open) {
      setShift(0);
      return;
    }
    const el = bubble.current;
    if (!el) return;

    const box = el.getBoundingClientRect();
    const margin = 16;
    let next = 0;
    if (box.left < margin) next = margin - box.left;
    else if (box.right > window.innerWidth - margin)
      next = window.innerWidth - margin - box.right;

    setShift((current) => (Math.abs(current - next) < 0.5 ? current : next));
  }, [open]);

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
        <span
          className="currencyNote__bubble"
          id={uid}
          role="status"
          ref={bubble}
          style={shift ? { transform: `translateX(${shift}px)` } : undefined}
        >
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
