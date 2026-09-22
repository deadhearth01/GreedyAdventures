"use client";

import Image from "next/image";
import Link from "next/link";

import CardFooter from "@/components/catalog/CardFooter";
import CardMediaChips from "@/components/catalog/CardMediaChips";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import defaultTours from "../../data/tours";
import isTextMatched from "../../utils/isTextMatched";
import { useRef } from "react";

const Tours2 = ({
  items,
  // Two carousels use this component on the homepage, so the selectors have to
  // be overridable or they would drive each other.
  navPrev = ".js-tour-prev_active",
  navNext = ".js-tour-next_active",
}) => {
  const cardSwipers = useRef({});
  const toursData = items?.length ? items : defaultTours;
  const outerSwiperRef = useRef(null);

  return (
    <>
      <Swiper
        modules={[Navigation]}
        onSwiper={(swiper) => (outerSwiperRef.current = swiper)}
        navigation={{ prevEl: navPrev, nextEl: navNext }}
        /* See TourCategories: no base slidesPerView meant one full-width card
           per phone screen and no sign the row continued. */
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
        {toursData.slice(0, 6).map((item) => (
          <SwiperSlide key={item.id}>
            {/* Hovering the card cycles its photos; leaving stops it. Before
                this most people only ever saw the first image of a package. */}
            <div
              onMouseEnter={() => cardSwipers.current[item.id]?.autoplay?.start()}
              onMouseLeave={() => {
                const sw = cardSwipers.current[item.id];
                sw?.autoplay?.stop();
                sw?.slideToLoop?.(0);
              }}
            >
              <Link
                href={item.href || `/tour-single/${item.id}`}
                className="tourCard -type-1 productCard rounded-4 hover-inside-slider"
              >
                <div className="tourCard__image">
                  <div className="cardImage ratio ratio-1:1">
                    <div className="cardImage__content">
                      {/* ✅ INNER SWIPER */}
                      <div className="cardImage-slider rounded-4 overflow-hidden custom_inside-slider">
                        <Swiper
                          modules={[Navigation, Pagination, Autoplay]}
                          onSwiper={(sw) => {
                            cardSwipers.current[item.id] = sw;
                            sw.autoplay?.stop();
                          }}
                          autoplay={{ delay: 1200, disableOnInteraction: false }}
                          pagination={{
         el: `.js-pagination-${item.id}`,
                            clickable: true,
                          }}
                          navigation={{
                            nextEl: `.js-next-${item.id}`,
                            prevEl: `.js-prev-${item.id}`,
                          }}
                          loop={item?.slideImg?.length > 1}
                        >
                          {item?.slideImg?.map((slide, i) => (
                            <SwiperSlide key={i}>
                              <Image
                                width={300}
                                height={300}
                                className="rounded-4 col-12 js-lazy"
                                src={slide}
                                alt="image"
                              />
                            </SwiperSlide>
                          ))}
                        </Swiper>

                        {/* ✅ CUSTOM NAVIGATION + PAGINATION */}
                        {item?.slideImg?.length > 1 && (
                          <>
                            <div className="custom_inside-slider">
                              <button
                                className={`slick_arrow-between slick_arrow -prev arrow-md flex-center button -blue-1 bg-white shadow-1 size-30 rounded-full sm:d-none js-prev-${item.id}`}
                                onClick={(e) => e.preventDefault()}
                              >
                                <span className="icon icon-chevron-left text-12"></span>
                              </button>

                              <button
                                className={`slick_arrow-between slick_arrow -next arrow-md flex-center button -blue-1 bg-white shadow-1 size-30 rounded-full sm:d-none js-next-${item.id}`}
                                onClick={(e) => e.preventDefault()}
                              >
                                <span className="icon icon-chevron-right text-12"></span>
                              </button>
                            </div>

                            <div
                              className="text-center"
                              onClick={(e) => e.preventDefault()}
                            >
                              <div className={`js-pagination-${item.id}`}></div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* badge */}
                  <div className="cardImage__leftBadge">
                    <div
                      className={`py-5 px-15 rounded-right-4 text-12 lh-16 fw-500 uppercase ${
                        isTextMatched(item?.tag, "likely to sell out*")
                          ? "bg-dark-1 text-white"
                          : ""
                      } ${
                        isTextMatched(item?.tag, "best seller")
                          ? "bg-blue-1 text-white"
                          : ""
                      } ${
                        isTextMatched(item?.tag, "top rated")
                          ? "bg-yellow-1 text-dark-1"
                          : ""
                      }`}
                    >
                      {item.tag}
                    </div>
                  </div>

                  {/* Duration and rating sit on the photograph, so the text
                      block below is only title, place and price. */}
                  <CardMediaChips
                    fact={item?.duration}
                    rating={item?.rating}
                    reviewCount={item?.numberOfReviews ?? 0}
                  />
                </div>

                {/* content */}
                <div className="tourCard__content productCard__body mt-10">

                  <h4 className="tourCard__title productCard__title text-dark-1 text-18 lh-16 fw-500">
                    <span>{item?.title}</span>
                  </h4>

                  {/* No package badge on this card. One card still stands for
                      the whole group — see collapsePackages in lib/catalog —
                      but a homepage card is title, place and price read as one
                      block, and a fourth line breaks that. The /book row has
                      the width for it. */}

                  <p className="productCard__meta">{item?.location}</p>

                  {/* `item.price` is the THB figure toTourView already
                      converted; `item.currency` is what it was quoted in. The
                      canonical amount is the baht one. */}
                  <CardFooter amount={item.price} from="THB" />
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* The controls live at the top of the section, next to the heading —
          see CarouselNav on the homepage. This component used to draw a second
          set underneath, which is what left stray arrows floating mid-page. */}
    </>
  );
};

export default Tours2;
