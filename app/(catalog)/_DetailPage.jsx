/* -----------------------------------------------------------------------------
 * A product detail page — the layout behind /experiences, /courses and
 * /adventure-trips.
 *
 * This is the template's tour-single page with the same components in the same
 * order: gallery, overview, important info, itinerary, FAQs, reviews, related.
 *
 * The difference is that everything is now the product's own. Until this page
 * existed, the itinerary, the FAQs and the reviews were hardcoded, so an AFF
 * course page described a tandem briefing and every product showed the same
 * "9.2 Superb" review of a London apartment.
 * -------------------------------------------------------------------------- */

import "photoswipe/dist/photoswipe.css";

import Link from "next/link";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CallToActions from "@/components/common/CallToActions";
import TourGallery from "@/components/tour-single/TourGallery";
import TourSnapShot from "@/components/tour-single/TourSnapShot";
import Overview from "@/components/tour-single/Overview";
import ImportantInfo from "@/components/tour-single/ImportantInfo";
import Itinerary from "@/components/tour-single/itinerary";
import Faq from "@/components/faq/Faq";
import ReviewProgress2 from "@/components/tour-single/guest-reviews/ReviewProgress2";
import DetailsReview2 from "@/components/tour-single/guest-reviews/DetailsReview2";

import { generalFaqs } from "@/data/catalog/faqs";
import { site } from "@/data/catalog";
import { formatDateRange, formatPrice } from "@/data/catalog/_helpers";
import { waLink } from "@/lib/whatsapp";

/** The star row. Half a star is not drawable in this icon font, so it rounds. */
const Stars = ({ average }) => (
  <div className="d-flex x-gap-5 items-center">
    {[1, 2, 3, 4, 5].map((n) => (
      <i
        key={n}
        className={`icon-star text-10 ${
          n <= Math.round(average) ? "text-yellow-1" : "text-light-1"
        }`}
      />
    ))}
  </div>
);

const DetailPage = ({ tour, breadcrumbs = [], relatedTitle, related = null }) => {
  const bookingMessageKind =
    tour.type === "course" ? "course" : tour.type === "group_trip" ? "group_trip" : "experience";

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      {/* Breadcrumb — real links now, not the template's fixed trail. */}
      <section className="py-10 d-flex items-center bg-light-2">
        <div className="container">
          <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1">
            {breadcrumbs.map((crumb, i) => (
              <div className="col-auto" key={crumb.href || crumb.label}>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span className="text-dark-1">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <span className="ml-10">&gt;</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-40">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <h1 className="text-30 fw-600">{tour.title}</h1>
              {tour.subtitle && (
                <p className="text-15 text-light-1 mt-5">{tour.subtitle}</p>
              )}

              <div className="row x-gap-20 y-gap-20 items-center pt-10">
                {/* Only shown when there are real reviews behind it. */}
                {tour.rating && (
                  <div className="col-auto">
                    <div className="d-flex items-center">
                      <Stars average={tour.rating.average} />
                      <div className="text-14 text-light-1 ml-10">
                        {tour.rating.average.toFixed(1)} · {tour.rating.count}{" "}
                        {tour.rating.count === 1 ? "review" : "reviews"}
                      </div>
                    </div>
                  </div>
                )}

                {tour.location && (
                  <div className="col-auto">
                    <div className="d-flex x-gap-5 items-center">
                      <i className="icon-placeholder text-16 text-light-1" />
                      <div className="text-15 text-light-1">{tour.location}</div>
                    </div>
                  </div>
                )}

                {tour.partner && (
                  <div className="col-auto">
                    <div className="text-15 text-light-1">
                      Operated by {tour.partner.name}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="col-auto">
              <div className="text-14 text-light-1">From</div>
              <div className="text-30 fw-600 lh-14">{tour.displayPrice}</div>
              <a
                href={waLink({
                  product: tour.title,
                  price: tour.displayPrice,
                  kind: bookingMessageKind,
                })}
                target="_blank"
                rel="noopener"
                className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-10"
              >
                {site.booking.primary_cta_label}
                <i className="icon-arrow-top-right ml-10" />
              </a>
              <div className="text-13 text-light-1 mt-10">
                {site.booking.reassurance}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TourGallery tour={tour} />

      {/* Departure dates — trips only. */}
      {tour.departures?.length > 0 && (
        <section className="pt-40">
          <div className="container">
            <div className="pt-40 border-top-light">
              <h3 className="text-22 fw-500 mb-20">Upcoming departures</h3>
              <div className="row y-gap-20">
                {tour.departures.map((departure) => (
                  <div className="col-md-4" key={departure.id}>
                    <div className="px-20 py-20 border-light rounded-4">
                      <div className="text-16 fw-500">
                        {formatDateRange(departure.start_date, departure.end_date)}
                      </div>
                      <div className="text-14 text-light-1 mt-5">
                        {departure.seats_available} seats left
                      </div>
                      {departure.price && (
                        <div className="text-15 fw-500 mt-5">
                          {formatPrice(departure.price, tour.currency)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="pt-40">
        <div className="container">
          <div className="pt-40 border-top-light">
            <h3 className="text-22 fw-500 mb-20">Snapshot</h3>
            <TourSnapShot tour={tour} />
          </div>
        </div>
      </section>

      <section className="pt-40">
        <div className="container">
          <div className="pt-40 border-top-light">
            <Overview tour={tour} />
          </div>
        </div>
      </section>

      {/* Requirements — courses only. */}
      {tour.requirements?.length > 0 && (
        <section className="pt-40">
          <div className="container">
            <div className="pt-40 border-top-light">
              <h3 className="text-22 fw-500 mb-20">Before you start</h3>
              <ul className="list-disc text-15">
                {tour.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="pt-40">
        <div className="container">
          <div className="pt-40 border-top-light">
            <h3 className="text-22 fw-500">Important information</h3>
            <ImportantInfo tour={tour} />
          </div>
        </div>
      </section>

      {tour.steps?.length > 0 && (
        <section className="border-top-light mt-40 pt-40">
          <div className="container">
            <h3 className="text-22 fw-500 mb-20">
              {tour.type === "course" ? "How the course runs" : "How the day runs"}
            </h3>
            <Itinerary steps={tour.steps} />
          </div>
        </section>
      )}

      <section className="mt-40">
        <div className="container">
          <div className="pt-40 border-top-light">
            <div className="row y-gap-20">
              <div className="col-lg-4">
                <h2 className="text-22 fw-500">
                  FAQs about
                  <br /> this {tour.type === "course" ? "course" : "jump"}
                </h2>
              </div>
              <div className="col-lg-8">
                <div className="accordion -simple row y-gap-20 js-accordion" id="tourFaq">
                  {/* The product's own questions, falling back to the
                      site-wide list only when it has none. */}
                  <Faq faqs={tour.faqs?.length ? tour.faqs : generalFaqs} group="tourFaq" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {tour.reviews?.length > 0 && (
        <section className="mt-40 border-top-light pt-40">
          <div className="container">
            <div className="row y-gap-40 justify-between">
              <div className="col-xl-3">
                <h3 className="text-22 fw-500">Customer reviews</h3>
                <ReviewProgress2 rating={tour.rating} />
              </div>
              <div className="col-xl-8">
                <DetailsReview2 reviews={tour.reviews} />
              </div>
            </div>
          </div>
        </section>
      )}

      {related}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default DetailPage;
