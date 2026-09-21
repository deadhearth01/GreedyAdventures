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
 * -------------------------------------------------------------------------- */

import BookNowButton from "@/components/booking/BookNowButton";
import CurrencyTag from "@/components/common/CurrencyTag";
import Price from "@/components/common/Price";

const SidebarRight = ({ tour }) => {
  return (
    <div className="bookingBar rounded-4 border-light bg-white">
      <div className="bookingBar__facts">
        <div className="bookingBar__price">
          <span className="text-14 text-light-1">From</span>
          <span className="text-24 fw-600 text-dark-1">
            <Price amount={tour?.price} from="THB" />
          </span>
          {/* Beside the number that prompts the question, not in the footer. */}
          <CurrencyTag />
        </div>

        {tour?.duration && (
          <div className="bookingBar__fact">{tour.duration}</div>
        )}

        {tour?.included?.length > 0 && (
          <a href="#included" className="bookingBar__fact detailDisclosure">
            <i className="icon-check text-10 text-green-2 mr-10" />
            <span className="text-dark-1">
              {tour.included.length} things included in the price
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
          className="button h-50 px-30 -dark-1 bg-blue-1 text-white"
        />
      </div>
    </div>
  );
};

export default SidebarRight;
