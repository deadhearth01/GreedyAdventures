"use client";

/* -----------------------------------------------------------------------------
 * The button that opens the booking form.
 *
 * Split from the dialog so a page can put the CTA wherever it likes without
 * every one of those places owning the open/closed state — and so the dialog's
 * markup exists once per product rather than once per button.
 * -------------------------------------------------------------------------- */

import { useState } from "react";

import BookingDialog from "@/components/booking/BookingDialog";
import { FORM_COPY, variantFor } from "@/lib/bookingRequest";

const BookNowButton = ({ tour, className = "", label, selectedPackage }) => {
  const [open, setOpen] = useState(false);

  /* NOT `site.booking.primary_cta_label`.
     That string is "Book on WhatsApp", and it is still right for the buttons
     that genuinely open a chat — the shop, the menu, the coming-soon notices.
     This one opens a form, and leaving the old label on it meant the change
     was invisible: the client clicked the same words and reported the form
     missing. A button says what it does. */
  const variant = variantFor(tour);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {label || FORM_COPY[variant].cta}
        <i className="icon-arrow-top-right ml-10" />
      </button>

      <BookingDialog
        tour={tour}
        selectedPackage={selectedPackage}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default BookNowButton;
