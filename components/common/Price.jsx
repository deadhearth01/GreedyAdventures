"use client";

/* -----------------------------------------------------------------------------
 * A price, in whatever currency the reader has chosen.
 *
 * `amount` and `from` are the figure as stored — a rupee course stays 30000
 * INR here, and the conversion happens at render. Converting from the original
 * rather than from an already-rounded baht figure keeps one rounding step
 * instead of two; the old path turned ₹30,000 into ฿10,400 and then back into
 * ₹29,930.
 *
 * WHEN THE FIGURE CHANGES, IT ARRIVES rather than being swapped between
 * frames. Each DIGIT rises, unblurs and settles a beat after the one before
 * it — the Number pop-in from transitions.dev. The currency symbol is not part
 * of that queue: it changes as a unit, so it gets its own shorter lift. See
 * the note beside the keyframes in public/sass/animations/animations.scss.
 *
 * THE REPLAY IS A `key`, NOT A CLASS TOGGLE. The React variant of that snippet
 * drops `.is-animating`, waits two animation frames for a reflow, and puts it
 * back. Changing the key remounts the group, which restarts the animation by
 * construction — no rAF dance, no chance of the two frames landing in the same
 * paint and the replay silently not happening.
 * -------------------------------------------------------------------------- */

import { useEffect, useRef, useState } from "react";

import { useCurrency } from "@/components/common/CurrencyProvider";
import { DISPLAY_CURRENCY, priceParts } from "@/lib/currency";

const Price = ({ amount, from = DISPLAY_CURRENCY, className }) => {
  const { currency, rates } = useCurrency();
  const parts = priceParts(amount, from, currency, rates);
  const text = parts?.full || "";

  /* Whether this render is a change to a figure the reader has already seen,
     or the first one. Only the first sort animates. A ref rather than state
     because flipping it must not itself cause a render. */
  const first = useRef(text);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (first.current === text) return;
    first.current = text;
    setAnimate(true);
  }, [text]);

  if (!parts) return null;

  return (
    /* The figure changes after mount when the reader has picked another
       currency, and again when live rates land. Both are deliberate updates to
       text the server rendered, which is exactly what this attribute is for. */
    <span className={className} suppressHydrationWarning>
      <span
        key={text}
        className={`t-digit-group${animate ? " is-animating" : ""}`}
        /* One node to a screen reader. Without this the price is announced
           one character at a time — "four, zero, comma, three..." */
        aria-label={text}
      >
        {/* THE SYMBOL IS NOT A DIGIT.
            It changes wholesale where the digits change value, so it gets its
            own smaller movement — a lift and a fade, no stagger and no blur —
            and it leads rather than queueing behind itself. Running it through
            the digit stagger made "AED " four separate characters flying in
            one at a time, which is the currency spelling itself out. */}
        <span className="t-symbol" aria-hidden="true">
          {parts.symbol}
        </span>

        {[...parts.figure].map((character, i) => (
          <span
            key={i}
            className="t-digit"
            aria-hidden="true"
            style={{ animationDelay: `calc(var(--digit-stagger) * ${i})` }}
          >
            {character}
          </span>
        ))}
      </span>
    </span>
  );
};

export default Price;
