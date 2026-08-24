"use client";

/* -----------------------------------------------------------------------------
 * Homepage section 2 — "Featured adventures" from the client's plan.
 *
 * The template's carousel card, now showing the four adventures. Coming-soon
 * ones are marked rather than hidden, so the site reads as a multi-adventure
 * brand from day one — which is what the plan asks for.
 * -------------------------------------------------------------------------- */

import AdventureTransition from "@/components/common/AdventureTransition";

import HandIcon from "@/components/icons/HandIcon";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

const TourCategories = ({ adventures = [] }) => (
  <Swiper
    /* The class is what gives the hover lift somewhere to go — Swiper clips
       its own box, see .tourTypeSlider in productCard.scss. */
    className="tourTypeSlider"
    spaceBetween={30}
    modules={[Navigation, Pagination]}
    navigation={{ nextEl: ".js-tour-type-next", prevEl: ".js-tour-type-prev" }}
    pagination={{ el: ".js-tour-type-pag", clickable: true }}
    /* THE PEEK.
       There was no base slidesPerView, so below 500px Swiper fell back to 1 and
       every card was the full width of the phone — desktop-sized cards on a
       360px screen, and no hint that anything followed. 1.15 shows a sliver of
       the next card, which is the cheapest possible way to say "this scrolls". */
    slidesPerView={1.7}
    spaceBetween={14}
    breakpoints={{
      420: { slidesPerView: 1.85, spaceBetween: 14 },
      560: { slidesPerView: 2.2, spaceBetween: 16 },
      768: { slidesPerView: 2.6, spaceBetween: 20 },
      1024: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    }}
  >
    {adventures.map((adventure, i) => (
      <SwiperSlide key={adventure.id} className="h-auto">
        {/* h-full down this chain is what makes every card in the row end at the
            same height — a swiper slide sizes to its own content otherwise. */}
        <div data-aos="fade" data-aos-delay={i * 100} className="h-full">
          {/* The click gets a beat of its own — the adventure's mark comes
              forward while the next page loads underneath. See
              components/common/AdventureTransition. */}
          <AdventureTransition
            href={adventure.href}
            icon={adventure.icon}
            name={adventure.name}
            className="tourTypeCard -type-1 d-block rounded-4 bg-blue-1-05 h-full"
          >
            <div className="tourTypeCard__content text-center pt-60 pb-24 px-30 h-full d-flex flex-column">
              {/* Inline SVG, so the icon takes the card's colour rather than
                  baking one in the way the old PNGs did. */}
              <HandIcon
                name={adventure.icon}
                size={64}
                className="tourTypeCard__icon"
              />
              <h4 className="text-dark-1 text-18 fw-500 mt-auto pt-30">
                {adventure.name}
              </h4>
              <p className="text-light-1 lh-14 text-14 mt-5">
                {adventure.comingSoon ? "Launching soon" : adventure.summary}
              </p>
            </div>
          </AdventureTransition>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default TourCategories;
