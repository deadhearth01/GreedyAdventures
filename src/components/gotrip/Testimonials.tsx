'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

/** GoTrip testimonials (-type-2) carousel. */
const REVIEWS = [
  { meta: 'A story I’ll tell forever', text: 'The whole team made me feel safe from the first briefing. The exit was pure magic — I’ve never felt more alive.', name: 'Ananya R.', role: 'Tandem, Thailand' },
  { meta: 'Best decision of my life', text: 'Did my AFF course here and got my license. The coaching was patient, professional and genuinely fun.', name: 'Vikram S.', role: 'AFF graduate' },
  { meta: 'Worth every rupee', text: 'Booked a group jump for my brother’s stag. Flawless organisation and photos we still can’t stop looking at.', name: 'Meera T.', role: 'Group jump, Dubai' },
];

export default function Testimonials() {
  return (
    <>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        navigation={{ nextEl: '.js-review-next', prevEl: '.js-review-prev' }}
        pagination={{ el: '.js-review-pag', clickable: true }}
      >
        {REVIEWS.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="testimonials -type-2 text-center">
              <div className="testimonials__image mb-24 md:mb-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/testimonials/2/quote.svg" alt="" />
              </div>
              <h4 className="text-16 fw-500 text-blue-1">{item.meta}</h4>
              <div className="fw-500 text-dark-1 mt-20">{item.text}</div>
              <div className="testimonials__author mt-40">
                <h5 className="text-15 lh-14 fw-500">{item.name}</h5>
                <div className="text-14 text-light-1 mt-5">{item.role}</div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
        <button className="d-flex items-center text-24 arrow-left-hover js-review-prev" aria-label="Previous">
          <i className="icon icon-arrow-left" />
        </button>
        <div className="pagination -dots text-border js-review-pag" />
        <button className="d-flex items-center text-24 arrow-right-hover js-review-next" aria-label="Next">
          <i className="icon icon-arrow-right" />
        </button>
      </div>
    </>
  );
}
