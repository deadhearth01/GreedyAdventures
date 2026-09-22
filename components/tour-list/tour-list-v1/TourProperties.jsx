"use client";

import Price from "@/components/common/Price";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

import CardImageSlider from "@/components/catalog/CardImageSlider";
import { useTourFilters } from "./FilterContext";

/* What the operator is certified by, per adventure. Each of the four is a real
   and different body, which is exactly why one line cannot cover them. */
const CREDENTIAL = {
  skydiving: "USPA-certified instructors",
  paragliding: "Licensed paragliding pilots",
  "scuba-diving": "PADI-certified instructors",
  snowboarding: "Local mountain guides",
};

const TourProperties = () => {
  const { pageResults, results } = useTourFilters();

  if (!results.length) {
    return (
      <div className="col-12">
        <div className="border-top-light pt-30 text-15 text-light-1">
          No experiences match those filters yet — try widening the price range
          or clearing a category.
        </div>
      </div>
    );
  }

  /* No `data-aos` on these rows, deliberately.
   *
   * AOS starts an element at opacity 0 and adds `aos-animate` when it scrolls
   * into view, but it only scans the DOM when it initialises. These rows are
   * re-rendered on every filter change, so the new nodes were never observed:
   * they kept `aos-init` without `aos-animate` and sat at opacity 0 — present
   * in the layout, taking up height, and invisible. Two of five results
   * disappeared that way after ticking a filter, and the page appeared to jump
   * as the height changed under the reader.
   *
   * A scroll-triggered entrance animation is the wrong tool for a list that
   * reorders and refilters anyway. The results are the answer to what the
   * reader just asked for — they should be there when they look.
   */
  return (
    <>
      {pageResults.map((item) => (
        <div
          className="col-12"
          /* The listing mixes experiences, courses and trips, and each type
             numbers its rows from 1 — so `id` alone collides across types and
             React warns about duplicate keys. The href is unique per product
             and already carries the type in its path. */
          key={item?.href || `${item?.type}-${item?.id}`}
        >
          <div className="border-top-light pt-30">
            <div className="row x-gap-20 y-gap-20 listingResult">
              <div className="col-md-auto">
                <div className="cardImage ratio ratio-1:1 w-250 md:w-1/1 rounded-4 listingResult__media">
                  <CardImageSlider images={item?.slideImg ?? []} alt={item?.title ?? ""} />
                  {/* End .cardImage__content */}

                </div>
                {/* End cartImage */}
              </div>
              {/* End .col-auto */}

              <div className="col-md">
                <div className="row x-gap-10 items-center">
                  <div className="col-auto">
                    <p className="text-14 lh-14 mb-5">
                      {item?.duration}
                    </p>
                  </div>
                  {/* End col-auto */}

                  <div className="col-auto">
                    <div className="size-3 rounded-full bg-light-1 mb-5"></div>
                  </div>
                  {/* End col-auto */}

                  <div className="col-auto">
                    <p className="text-14 lh-14 mb-5">{item?.tourType}</p>
                  </div>
                  {/* End col-auto */}
                </div>
                {/* End .row */}
                <h3 className="text-18 lh-16 fw-500">{item?.title}</h3>
                {/* ECO, DELUXE and VIP used to be three cards of the same jump.
                    They are one card now, and this is what tells a reader the
                    other two exist — without it, "From ฿9,500" looks like the
                    only price rather than the entry one. */}
                {item?.packageCount > 1 && (
                  <span className="packageBadge">
                    {item.packageCount} packages available
                  </span>
                )}
                <p className="text-14 lh-14 mt-5">{item?.location}</p>
                {/* Who runs it, per sport.
                    This line was hardcoded to "USPA-certified instructors" on
                    every card, so a PADI diving course and a Gulmarg snowboard
                    day both claimed a skydiving qualification. USPA does not
                    certify divers; saying it does is worse than saying nothing,
                    because it is the one claim on the card a reader might rely
                    on. */}
                <div className="text-14 lh-15 fw-500 mt-20">
                  {CREDENTIAL[item?.adventure?.slug] || "Qualified instructors"}
                </div>
                {/* Only when the product actually offers it — it was printed on
                    everything, including the trips whose deposits are explicitly
                    non-refundable. */}
                {item?.freeCancellation && (
                  <div className="text-14 text-green-2 fw-500 lh-15 mt-5">
                    Free cancellation
                  </div>
                )}
              </div>
              {/* End col-md */}

              <div className="col-md-auto text-right md:text-left">
                {/* Stars only when there are real reviews behind them. Five
                    gold stars on a product with none is a claim we cannot back. */}
                {item?.rating?.count > 0 && (
                  <div className="d-flex x-gap-5 items-center justify-end md:justify-start">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i
                        key={n}
                        className={`icon-star text-10 ${
                          n <= Math.round(item.rating.average)
                            ? "text-yellow-1"
                            : "text-light-1"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {item?.numberOfReviews > 0 && (
                  <div className="text-14 lh-14 text-light-1 mt-10">
                    {item.numberOfReviews}{" "}
                    {item.numberOfReviews === 1 ? "review" : "reviews"}
                  </div>
                )}

                <div className="text-14 text-light-1 mt-50 md:mt-20">From</div>
                <div className="text-22 lh-12 fw-600 mt-5">
                  <Price amount={item?.price} from="THB" />
                </div>
                {/* "per jumper" on a dive course reads as a copy-paste, which
                    is what it was. */}
                <div className="text-14 text-light-1 mt-5">per person</div>

                {/* Catalog items carry their own href; the template's own tour
                    data falls back to the old route. */}
                <Link
                  href={item.href || `/tour-single/${item.id}`}
                  className="button -md -dark-1 bg-blue-1 text-white mt-24"
                >
                  View Detail <div className="icon-arrow-top-right ml-15"></div>
                </Link>
              </div>
              {/* End col-md */}
            </div>
            {/* End .row */}
          </div>
          {/* End border-top */}
        </div>
      ))}
    </>
  );
};

export default TourProperties;
