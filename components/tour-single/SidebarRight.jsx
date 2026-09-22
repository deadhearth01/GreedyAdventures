"use client";

/* -----------------------------------------------------------------------------
 * The booking bar under the gallery on a product page.
 *
 * It was a 360px card in a column beside the gallery. That column existed only
 * to hold it: the card is about 300px tall and the gallery beside it is 600, so
 * a third of the widest part of the page was card, then white. Moving it under
 * a full-width gallery costs nothing — it is still the first thing after the
 * photographs, still above the fold on a laptop — and gives the mosaic the
 * whole container.
 *
 * As a bar it reads left to right in the order the question is asked: what does
 * it cost, how long is it, what do I get, and then the button.
 *
 * WHAT IT DELIBERATELY DOES NOT DO
 * The template's version was a checkout form — a date picker, a guest counter
 * and a "Book Now" pointing at /booking-page. There is no cart, no availability
 * feed and no payment gateway here, so that button led to a template page with
 * nothing to do with this site. It is the same WhatsApp booking the rest of the
 * page uses.
 *
 * It used to list the first four inclusions and repeat the cancellation policy.
 * Both appear in full further down — the inclusions in their own section, the
 * policy in the fact row — so this shows the count and links to them instead.
 *
 * THE BUTTON OPENS A FORM NOW, not a chat.
 * It was a link straight to wa.me: you arrived in WhatsApp having told us
 * nothing, and every booking then cost the team the same six questions by
 * hand. It opens the booking form instead, which asks them and hands the
 * finished enquiry over. See components/booking/BookingDialog.
 *
 * WHY THIS IS A CLIENT COMPONENT
 * On the three package pages the price, the duration and the inclusions count
 * follow whichever tier is selected, and the price animates as it changes.
 * It reads that selection from context rather than importing the catalogue,
 * which would drag the whole of it into the browser bundle. The options are
 * resolved on the server and handed to PackageProvider.
 * -------------------------------------------------------------------------- */

import BookNowButton from "@/components/booking/BookNowButton";
import CurrencyTag from "@/components/common/CurrencyTag";
import Price from "@/components/common/Price";

import PackagePicker from "./PackagePicker";
import { usePackages } from "./PackageContext";

const SidebarRight = ({ tour }) => {
  const packages = usePackages();
  const options = packages?.options ?? [];
  const selected = packages?.selected ?? null;

  /* The selected tier where there is one, the product itself otherwise. Every
     field below reads off this, so the no-packages case is the same code path
     rather than a second branch that can drift. */
  const shown = {
    price: selected?.price ?? tour?.price,
    currency: selected?.currency ?? "THB",
    duration: selected?.duration ?? tour?.duration,
    included: selected?.included ?? tour?.included ?? [],
  };

  const facts = (
    <>
      <div className="bookingBar__facts">
        <div className="bookingBar__price">
          <span className="text-14 text-light-1">From</span>
          <span className="text-24 fw-600 text-dark-1">
            <Price amount={shown.price} from={shown.currency} />
          </span>
          {/* Beside the number that prompts the question, not in the footer.
              When there are packages it moves to the picker's top corner
              instead, so one switcher does not sit beside four prices. */}
          {options.length === 0 && <CurrencyTag />}
        </div>

        {shown.duration && <div className="bookingBar__fact">{shown.duration}</div>}

        {shown.included.length > 0 && (
          <a href="#included" className="bookingBar__fact detailDisclosure">
            <i className="icon-check text-10 text-green-2 mr-10" />
            <span className="text-dark-1">
              {shown.included.length} things included in the price
            </span>
          </a>
        )}
      </div>

      <div className="bookingBar__action">
        {/* The reassurance line came off at the client's request. It was also
            what forced this row onto two lines at 1280px and below: it could
            not wrap, so this block held a rigid ~300px.

            `site.booking.reassurance` is still in the catalogue, unused. Left
            there rather than removed from the database, because the copy may
            want to come back somewhere less load-bearing. */}
        <BookNowButton
          tour={tour}
          selectedPackage={selected?.title}
          className="button h-50 px-30 -dark-1 bg-blue-1 text-white"
        />
      </div>
    </>
  );

  // No packages: the bar as it has always been, down to the DOM.
  if (options.length === 0) {
    return <div className="bookingBar rounded-4 border-light bg-white">{facts}</div>;
  }

  return (
    <div className="bookingBar -hasOptions rounded-4 border-light bg-white">
      <div className="bookingBar__options">
        <div className="bookingBar__optionsHead">
          <span className="bookingBar__optionsLabel">Choose your package</span>
          <CurrencyTag />
        </div>

        <PackagePicker />
      </div>

      <div className="bookingBar__row">{facts}</div>
    </div>
  );
};

export default SidebarRight;
