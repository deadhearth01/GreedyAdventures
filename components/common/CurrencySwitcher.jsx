"use client";

/* -----------------------------------------------------------------------------
 * The currency control in the footer.
 *
 * A listbox rather than a native <select>, for the same reason the booking
 * form uses one: the OS draws its own menu and it matches nothing around it.
 * This one is compact and sits on the footer's blue, so it takes the `-onDark`
 * modifier rather than a second component.
 *
 * IT SAYS THE RATES ARE INDICATIVE, and that line is not optional. These are
 * mid-market reference rates; the operator bills in their own currency at
 * their own rate. A converted figure with no caveat is how somebody turns up
 * at a dropzone expecting to pay what the footer told them.
 * -------------------------------------------------------------------------- */

import FormSelect from "@/components/booking/FormSelect";
import { useCurrency } from "@/components/common/CurrencyProvider";
import { CURRENCIES, DISPLAY_CURRENCY } from "@/lib/currency";

const CurrencySwitcher = () => {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="currencySwitcher">
      <span className="currencySwitcher__label" id="currency-switcher-label">
        Currency
      </span>

      <div className="currencySwitcher__control">
        <FormSelect
          value={currency}
          onChange={setCurrency}
          options={CURRENCIES.map((entry) => ({
            value: entry.code,
            label: entry.label,
          }))}
          ariaLabel="Display currency"
          className="formSelect--onDark formSelect--compact"
        />
      </div>

      {currency !== DISPLAY_CURRENCY && (
        <p className="currencySwitcher__note">
          Indicative only — you are charged in {DISPLAY_CURRENCY} at the
          operator&rsquo;s rate.
        </p>
      )}
    </div>
  );
};

export default CurrencySwitcher;
