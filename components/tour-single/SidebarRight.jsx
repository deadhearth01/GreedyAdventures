/* -----------------------------------------------------------------------------
 * The booking panel beside the gallery on a product page.
 *
 * The template's version was a checkout form: a date picker, a guest counter
 * and a "Book Now" button pointing at /booking-page. None of that works here —
 * there is no cart, no availability feed and no payment gateway — so the button
 * led to a template page that has nothing to do with this site.
 *
 * It is now the same WhatsApp booking the rest of the page uses, plus the
 * details someone actually wants at the point of deciding: what is included in
 * the price, and the cancellation terms for this particular product.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";
import { waLink } from "@/lib/whatsapp";

const SidebarRight = ({ tour }) => {
  const kind =
    tour?.type === "course"
      ? "course"
      : tour?.type === "group_trip"
        ? "group_trip"
        : "experience";

  return (
    <div className="d-flex justify-end js-pin-content">
      <div className="w-360 lg:w-full d-flex flex-column items-center">
        <div className="px-30 py-30 rounded-4 border-light bg-white shadow-4">
          <div className="text-14 text-light-1">
            From{" "}
            <span className="text-20 fw-500 text-dark-1 ml-5">
              {tour?.displayPrice}
            </span>
          </div>

          {tour?.duration && (
            <div className="text-14 text-light-1 mt-10">{tour.duration}</div>
          )}

          <a
            href={waLink({
              product: tour?.title,
              price: tour?.displayPrice,
              kind,
            })}
            target="_blank"
            rel="noopener"
            className="button h-50 px-24 -dark-1 bg-blue-1 text-white col-12 mt-20"
          >
            {site.booking.primary_cta_label}
            <i className="icon-arrow-top-right ml-10" />
          </a>

          <div className="text-13 text-light-1 mt-15">
            {site.booking.reassurance}
          </div>

          {tour?.included?.length > 0 && (
            <div className="border-top-light mt-20 pt-20">
              <div className="text-15 fw-500 mb-10">What&apos;s included</div>
              {tour.included.slice(0, 4).map((item) => (
                <div className="text-14 text-light-1 mt-5" key={item}>
                  <i className="icon-check text-10 text-green-2 mr-10" />
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {tour?.cancellationPolicy && (
          <div className="px-30">
            <div className="text-14 text-light-1 mt-30">
              {tour.cancellationPolicy}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarRight;
