"use client";

import Slider from "rc-slider";
import { useTourFilters } from "../FilterContext";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { DISPLAY_CURRENCY, priceIn } from "@/lib/currency";

/* Was `n.toLocaleString()` with no locale, which uses whichever one the
   visitor's browser reports. On an en-IN browser that groups digits the Indian
   way — ฿1,55,800 rather than ฿155,800 — so the server HTML and the client
   render disagreed and React threw a hydration mismatch. Worse than the
   warning, a baht price was being punctuated as if it were rupees.

   formatPrice pins the locale and is what every other price on the site uses,
   so the slider now reads the same as the cards it filters. */
/* THE SLIDER STILL FILTERS IN BAHT. Only the labels follow the reader's
   currency — the values behind the handles are the canonical THB figures the
   catalogue stores and the filter compares, so switching currency changes what
   the range says and not which products it matches. */

const PriceSlider = () => {
  const { price, setPrice, priceBounds } = useTourFilters();
  const { currency, rates } = useCurrency();
  const money = (n) => priceIn(n, DISPLAY_CURRENCY, currency, rates);

  return (
    <div className="js-price-rangeSlider">
      <div className="text-14 fw-500"></div>

      <div className="d-flex justify-between mb-20">
        <div className="text-15 text-dark-1" suppressHydrationWarning>
          <span className="js-lower mx-1">{money(price[0])}</span>-
          <span className="js-upper mx-1">{money(price[1])}</span>
        </div>
      </div>

      <div className="priceSlider__track">
        <Slider
          min={priceBounds[0]}
          max={priceBounds[1]}
          step={500}
          value={price}
          range
          onChange={setPrice}
        />
      </div>
    </div>
  );
};

export default PriceSlider;
