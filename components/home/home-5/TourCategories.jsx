"use client";

/* -----------------------------------------------------------------------------
 * Homepage section 2 — "Featured adventures" from the client's plan.
 *
 * The template's carousel card, now showing the four adventures. Coming-soon
 * ones are marked rather than hidden, so the site reads as a multi-adventure
 * brand from day one — which is what the plan asks for.
 * -------------------------------------------------------------------------- */

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

const TourCategories = ({ adventures = [] }) => (
  <Swiper
    spaceBetween={30}
    modules={[Navigation, Pagination]}
    navigation={{ nextEl: ".js-tour-type-next", prevEl: ".js-tour-type-prev" }}
    pagination={{ el: ".js-tour-type-pag", clickable: true }}
    breakpoints={{
      500: { slidesPerView: 2, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 22 },
      1024: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    }}
  >
    {adventures.map((adventure, i) => (
      <SwiperSlide key={adventure.id} className="h-auto">
        {/* h-full down this chain is what makes every card in the row end at the
            same height — a swiper slide sizes to its own content otherwise. */}
        <div data-aos="fade" data-aos-delay={i * 100} className="h-full">
          <Link
            href={adventure.href}
            className="tourTypeCard -type-1 d-block rounded-4 bg-blue-1-05 h-full"
          >
            <div className="tourTypeCard__content text-center pt-60 pb-24 px-30 h-full d-flex flex-column">
              {/* Accepts either a file path or one of the theme's icon-font
                  classes, so the artwork in docs/image-prompts.md drops in by
                  changing `icon` in data/catalog/adventures.js. */}
              {adventure.icon?.startsWith("/") ? (
                <Image
                  width={70}
                  height={70}
                  src={adventure.icon}
                  alt=""
                  className="mx-auto"
                />
              ) : (
                <i className={`${adventure.icon} text-60 sm:text-40 text-blue-1`} />
              )}
              <h4 className="text-dark-1 text-18 fw-500 mt-auto pt-30">
                {adventure.name}
              </h4>
              <p className="text-light-1 lh-14 text-14 mt-5">
                {adventure.comingSoon ? "Launching soon" : adventure.summary}
              </p>
            </div>
          </Link>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default TourCategories;
