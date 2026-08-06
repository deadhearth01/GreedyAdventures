"use client";

/* -----------------------------------------------------------------------------
 * The image slider inside a product card.
 *
 * Same markup the template used, with one addition: hovering the card starts it
 * cycling, and moving away stops it and returns to the first photo. Before this
 * you had to notice the small arrows and click through, so most people only
 * ever saw one picture of a package.
 * -------------------------------------------------------------------------- */

import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const CardImageSlider = ({ images = [], alt = "", width = 300, height = 300 }) => {
  const swiperRef = useRef(null);

  const start = () => {
    // Nothing to cycle through with a single photo.
    if (images.length < 2) return;
    swiperRef.current?.autoplay?.start();
  };

  const stop = () => {
    swiperRef.current?.autoplay?.stop();
    swiperRef.current?.slideTo(0);
  };

  return (
    <div
      className="cardImage__content custom_inside-slider"
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      <Swiper
        className="mySwiper"
        modules={[Pagination, Navigation, Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Off until the pointer is over the card.
          swiper.autoplay?.stop();
        }}
        autoplay={{ delay: 1200, disableOnInteraction: false }}
        loop={images.length > 1}
        pagination={{ clickable: true }}
        navigation={true}
      >
        {images.map((slide, i) => (
          <SwiperSlide key={`${slide}-${i}`}>
            <Image
              width={width}
              height={height}
              className="rounded-4 col-12 js-lazy"
              src={slide}
              alt={alt}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardImageSlider;
