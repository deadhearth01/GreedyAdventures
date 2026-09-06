"use client";

/* -----------------------------------------------------------------------------
 * Homepage section 3 — the country blocks from the client's plan.
 *
 * Big picture cards in a carousel, using the template's citiesCard. Each one
 * links to that country's own page. The small thumbnail row it replaced was too
 * quiet for a section that is meant to be one of the main ways in.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const Locations = ({ countries = [] }) => (
  <Swiper
    /* The class is what gives the card's 4px hover lift somewhere to go —
       Swiper clips its own box, so without it the top edge of a lifted card is
       sliced off. See .swiper.citiesSlider. */
    className="citiesSlider"
    spaceBetween={30}
    modules={[Navigation]}
    navigation={{ prevEl: ".js-country-prev", nextEl: ".js-country-next" }}
    /* See the note in TourCategories: no base slidesPerView meant one
       full-width card per phone screen. */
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
    {countries.map((country) => (
      <SwiperSlide key={country.id}>
        <Link href={country.href} className="citiesCard -type-1 d-block rounded-4">
          <div className="citiesCard__image ratio ratio-3:4">
            <img
              className="img-ratio js-lazy"
              src={country.image}
              alt={country.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          {/* EVERYTHING THIS CARD HAS TO SAY, IT SAYS AT REST.
              The package count used to sit at the top of the card at opacity 0
              and fade in on hover, and a full-width "See what runs there"
              button used to grow in underneath the name. So a row of four of
              these read as four photographs with a word on each: you could not
              tell Thailand had fifteen packages and Nepal had none without
              pointing at them one at a time, and on a touch screen the count
              was unreachable altogether.

              Name and count are both permanent now, stacked at the foot of the
              card. The button is gone — the whole card was already the link, so
              it was a control that only ever repeated what clicking anywhere
              else already did. Hover is the lift, the zoom and the tint, which
              is a hover state doing what a hover state is for. */}
          <div className="citiesCard__content d-flex flex-column justify-end text-center pt-30 pb-20 px-20">
            <div className="citiesCard__bg" />
            <div className="citiesCard__bottom">
              <h4 className="text-26 md:text-20 lh-13 text-white mb-5">
                {country.name}
              </h4>
              <div className="text-14 text-white citiesCard__count">
                {country.count}
              </div>
            </div>
          </div>
        </Link>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default Locations;
