/* -----------------------------------------------------------------------------
 * A product detail page — the layout behind /experiences, /courses,
 * /adventure-trips and /book.
 *
 * ORDER OF SECTIONS, AND WHY
 *
 * The page follows the order someone actually decides in, rather than the order
 * a brochure is written in:
 *
 *   1. Facts      — can I do this, how long, how high, what does it cost me
 *   2. What it is — the paragraph, and the reasons to want it
 *   3. What I get — inclusions against exclusions, side by side
 *   4. How it runs — the itinerary, once they have decided they are interested
 *   5. Eligibility — know before you go, not suitable for
 *   6. Proof      — reviews
 *   7. Leftovers  — FAQs
 *
 * Facts before prose is the important one. The old page opened with a snapshot
 * strip and then asked for three paragraphs of reading before answering "am I
 * even allowed to do this".
 *
 * WHAT WAS REMOVED
 *
 * Nothing was cut for length. What went was repetition: inclusions and
 * exclusions printed twice, the snapshot facts printed twice, the price note
 * printed twice, and a hardcoded block of skydiving advice that also appeared
 * on the scuba and snowboard pages. Every product's own `important_info_json`
 * was sitting unrendered underneath all of it.
 * -------------------------------------------------------------------------- */

import "photoswipe/dist/photoswipe.css";

import Link from "next/link";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CallToActions from "@/components/common/CallToActions";
import TourGallery from "@/components/tour-single/TourGallery";
import FactGrid from "@/components/tour-single/FactGrid";
import SectionNav from "@/components/tour-single/SectionNav";
import Overview from "@/components/tour-single/Overview";
import IncludedList from "@/components/tour-single/IncludedList";
import ImportantInfo from "@/components/tour-single/ImportantInfo";
import Itinerary from "@/components/tour-single/itinerary";
import HandIcon from "@/components/icons/HandIcon";
import Faq from "@/components/faq/Faq";
import ReviewProgress2 from "@/components/tour-single/guest-reviews/ReviewProgress2";
import DetailsReview2 from "@/components/tour-single/guest-reviews/DetailsReview2";

import { generalFaqs } from "@/data/catalog/faqs";
import { site } from "@/data/catalog";
import { formatDateRange, formatPrice } from "@/data/catalog/_helpers";
import { tourFacts } from "@/lib/catalog";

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

/** One section heading, so every section on the page is spaced and sized alike. */
const Section = ({ id, title, children, className = "" }) => (
  <section id={id} className={`detailSection ${className}`}>
    <div className="container">
      {title && <h2 className="detailSection__title">{title}</h2>}
      {children}
    </div>
  </section>
);

const DetailPage = ({ tour, breadcrumbs = [], related = null }) => {
  const isCourse = tour.type === "course";
  const facts = tourFacts(tour);
  const hasIncluded = tour.included?.length > 0 || tour.excluded?.length > 0;
  const hasInfo = Object.keys(tour.importantInfo || {}).length > 0;

  /* Built from what this product actually has, so a page without an itinerary
     does not advertise one. */
  const navSections = [
    { id: "overview", label: "Overview" },
    hasIncluded && { id: "included", label: "What's included" },
    tour.steps?.length > 0 && {
      id: "itinerary",
      label: isCourse ? "Course structure" : "How the day runs",
    },
    hasInfo && { id: "know", label: "Know before you go" },
    tour.reviews?.length > 0 && { id: "reviews", label: "Reviews" },
    { id: "faqs", label: "FAQs" },
  ].filter(Boolean);

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      {/* Breadcrumb — real links, not the template's fixed trail. */}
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
          <h1 className="pageTitle">{tour.title}</h1>
          {tour.subtitle && (
            <p className="text-15 text-light-1 mt-5">{tour.subtitle}</p>
          )}

          <div className="row x-gap-20 y-gap-10 items-center pt-10">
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
                  <HandIcon name="pin" size={15} className="text-light-1" />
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
      </section>

      {/* The price and the booking button live in the panel beside the gallery,
          so they are not repeated here. */}
      <TourGallery tour={tour} />

      {/* THE FACTS. First, and before any prose — this is what people came to
          check, and it is the cheapest thing on the page to read. */}
      {facts.length > 0 && (
        <section className="pt-30">
          <div className="container">
            <FactGrid facts={facts} />
          </div>
        </section>
      )}

      <SectionNav sections={navSections} />

      {/* Departure dates — trips only. */}
      {tour.departures?.length > 0 && (
        <Section id="departures" title="Upcoming departures">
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
        </Section>
      )}

      <Section id="overview" title={isCourse ? "About this course" : "About this jump"}>
        <Overview tour={tour} />
      </Section>

      {hasIncluded && (
        <Section id="included" title="What's included">
          <IncludedList
            included={tour.included}
            excluded={tour.excluded}
            note={tour.note}
          />
        </Section>
      )}

      {tour.steps?.length > 0 && (
        <Section
          id="itinerary"
          title={isCourse ? "How the course runs" : "How the day runs"}
        >
          <Itinerary steps={tour.steps} />
        </Section>
      )}

      {/* Requirements — courses list entry conditions separately from the
          general advice below. */}
      {tour.requirements?.length > 0 && (
        <Section id="requirements" title="Before you start">
          <div className="infoPanel">
            <div className="infoPanel__head">
              <HandIcon name="clipboard" size={22} className="infoPanel__icon" />
              <h4 className="text-16 fw-500">You will need</h4>
            </div>
            <ul className="factList mt-15">
              {tour.requirements.map((item) => (
                <li className="factList__row" key={item}>
                  <span className="factList__dot" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {hasInfo && (
        <Section id="know" title="Know before you go">
          <ImportantInfo tour={tour} sectionTitle="Know before you go" />
        </Section>
      )}

      {tour.reviews?.length > 0 && (
        <Section id="reviews" title="What people said">
          <div className="row y-gap-40 justify-between">
            <div className="col-xl-3">
              <ReviewProgress2 rating={tour.rating} />
            </div>
            <div className="col-xl-8">
              <DetailsReview2 reviews={tour.reviews} />
            </div>
          </div>
        </Section>
      )}

      <Section id="faqs" title="Questions people ask">
        <div className="row y-gap-20">
          <div className="col-lg-10">
            <div className="accordion -simple row y-gap-20 js-accordion" id="tourFaq">
              {/* The product's own questions, falling back to the site-wide
                  list only when it has none. */}
              <Faq faqs={tour.faqs?.length ? tour.faqs : generalFaqs} group="tourFaq" />
            </div>
          </div>
        </div>
      </Section>

      {related}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default DetailPage;
