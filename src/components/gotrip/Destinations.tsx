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
 * The destination name sits over a permanent bottom gradient so it stays
 * readable, and the photo zooms on hover.
 */
const DEST = [
  { img: IMG.destThailand, city: 'Thailand', meta: 'Sea-view tandems' },
  { img: IMG.destDubai, city: 'Dubai', meta: 'Jump over the Palm' },
  { img: IMG.destNepal, city: 'Nepal', meta: 'The Himalayas' },
  { img: IMG.destRussia, city: 'Russia', meta: 'Big-way boogies' },
  { img: IMG.destAustralia, city: 'Australia', meta: 'Coastal drop zones' },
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
              <div className="ga-destCard__content">
                <h4 className="text-26 md:text-22 text-white fw-600 lh-13">{item.city}</h4>
                <div className="text-15 text-white" style={{ opacity: 0.9 }}>{item.meta}</div>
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
