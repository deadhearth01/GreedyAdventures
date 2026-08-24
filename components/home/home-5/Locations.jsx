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
import { Navigation, Pagination } from "swiper/modules";

const Locations = ({ countries = [] }) => (
  <Swiper
    spaceBetween={30}
    modules={[Navigation, Pagination]}
    navigation={{ prevEl: ".js-country-prev", nextEl: ".js-country-next" }}
    pagination={{ el: ".js-country-pag", clickable: true }}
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
    {countries.map((country, i) => (
      <SwiperSlide key={country.id}>
        <div data-aos="fade" data-aos-delay={i * 100}>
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
            <div className="citiesCard__content d-flex flex-column justify-between text-center pt-30 pb-20 px-20">
              <div className="citiesCard__bg" />
              <div className="citiesCard__top">
                <div className="text-14 text-white">{country.count}</div>
              </div>
              <div className="citiesCard__bottom">
                <h4 className="text-26 md:text-20 lh-13 text-white mb-20">
                  {country.name}
                </h4>
                <span className="button col-12 h-60 -blue-1 bg-white text-dark-1">
                  See what runs there
                </span>
              </div>
            </div>
          </Link>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default Locations;
