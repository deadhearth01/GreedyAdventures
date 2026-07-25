'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { IMG } from '@/lib/images';

/**
 * Featured drop zones — a horizontal Swiper carousel of large image cards.
 * At rest: the drop-zone stats sit at the top and the name near the bottom.
 * On hover/focus the scrim deepens, the block lifts and a Discover button
 * slides in underneath.
 */
const DEST = [
  { img: IMG.destThailand, city: 'Thailand', meta: '3 drop zones · 12 aircraft · 4 coastlines' },
  { img: IMG.destDubai, city: 'Dubai', meta: '2 drop zones · Palm Jumeirah · Desert Campus' },
  { img: IMG.destNepal, city: 'Nepal', meta: '1 drop zone · 8 peaks · Everest boogie' },
  { img: IMG.destRussia, city: 'Russia', meta: '4 drop zones · big-way boogies · 6 camps' },
  { img: IMG.destAustralia, city: 'Australia', meta: '5 drop zones · 9 beaches · year-round' },
];

export default function Destinations() {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <div className="pt-40 sm:pt-20">
      <Swiper
        spaceBetween={30}
        onSwiper={(s) => (swiperRef.current = s)}
        modules={[Pagination]}
        pagination={{ el: '.js-dest-pag', clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1.15, spaceBetween: 16 },
          500: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 2.5, spaceBetween: 24 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
      >
        {DEST.map((item, i) => (
          <SwiperSlide key={item.city}>
            <Link href="/#destinations" className="ga-destCard d-block rounded-4" data-aos="fade" data-aos-delay={i * 80}>
              <div className="ga-destCard__img">
                <Image src={item.img} alt={`${item.city} drop zone`} fill sizes="(max-width: 768px) 90vw, 25vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="ga-destCard__overlay" />
              <div className="ga-destCard__meta">{item.meta}</div>
              <div className="ga-destCard__content">
                <h4 className="ga-destCard__city">{item.city}</h4>
                <span className="ga-destCard__cta">Discover</span>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
        <button className="d-flex items-center text-24 arrow-left-hover" aria-label="Previous" onClick={() => swiperRef.current?.slidePrev()}>
          <i className="icon icon-arrow-left" />
        </button>
        <div className="pagination -dots text-border js-dest-pag" />
        <button className="d-flex items-center text-24 arrow-right-hover" aria-label="Next" onClick={() => swiperRef.current?.slideNext()}>
          <i className="icon icon-arrow-right" />
        </button>
      </div>
    </div>
  );
}
