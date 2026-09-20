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
import { site } from "@/data/catalog";

const BookNowButton = ({ tour, className = "", label }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {label || site.booking.primary_cta_label}
        <i className="icon-arrow-top-right ml-10" />
      </button>

      <BookingDialog tour={tour} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default BookNowButton;
