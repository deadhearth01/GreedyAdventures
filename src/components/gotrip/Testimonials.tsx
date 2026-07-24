'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

/**
 * Review carousel — shows two clean review cards at a time (one on mobile),
 * each with a star rating, quote, and initial-avatar author. Swiper-driven.
 */
const REVIEWS = [
  { rating: 5, meta: 'A story I’ll tell forever', text: 'The whole team made me feel safe from the first briefing. The exit was pure magic — I’ve never felt more alive.', name: 'Ananya R.', role: 'Tandem · Thailand' },
  { rating: 5, meta: 'Best decision of my life', text: 'Did my AFF course here and got my licence. The coaching was patient, professional and genuinely fun the whole way.', name: 'Vikram S.', role: 'AFF graduate' },
  { rating: 5, meta: 'Worth every rupee', text: 'Booked a group jump for my brother’s stag. Flawless organisation and photos we still can’t stop looking at.', name: 'Meera T.', role: 'Group jump · Dubai' },
  { rating: 5, meta: 'Felt safe the whole time', text: 'First-timer nerves gone in minutes. The instructors are calm pros and the views over the coast were unreal.', name: 'Rohan K.', role: 'Tandem · Dubai' },
];

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
}

export default function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <div className="ga-reviews">
      <Swiper
        modules={[Pagination]}
        spaceBetween={30}
        onSwiper={(s) => (swiperRef.current = s)}
        pagination={{ el: '.js-review-pag', clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
      >
        {REVIEWS.map((item, i) => (
          <SwiperSlide key={i} style={{ height: 'auto' }}>
            <div className="ga-reviewCard">
              <div className="d-flex items-center justify-between">
                <div className="d-flex x-gap-5" style={{ gap: 4 }}>
                  {Array.from({ length: item.rating }).map((_, s) => (
                    <span key={s} className="icon-star text-yellow-1 text-14" />
                  ))}
                </div>
                <span className="ga-reviewCard__quote" aria-hidden>“</span>
              </div>
              <h4 className="text-18 fw-600 text-dark-1 mt-15">{item.meta}</h4>
              <p className="ga-reviewCard__text mt-10">{item.text}</p>
              <div className="ga-reviewCard__author mt-30">
                <span className="ga-reviewCard__avatar" aria-hidden>{initials(item.name)}</span>
                <span>
                  <span className="d-block text-15 fw-600 text-dark-1">{item.name}</span>
                  <span className="d-block text-14 text-light-1">{item.role}</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
        <button className="ga-reviews__nav" aria-label="Previous" onClick={() => swiperRef.current?.slidePrev()}>
          <i className="icon icon-arrow-left" />
        </button>
        <div className="pagination -dots text-border js-review-pag" />
        <button className="ga-reviews__nav" aria-label="Next" onClick={() => swiperRef.current?.slideNext()}>
          <i className="icon icon-arrow-right" />
        </button>
      </div>
    </div>
  );
}
