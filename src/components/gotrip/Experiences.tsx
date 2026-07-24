'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { IMG } from '@/lib/images';

/** GoTrip tourCard (-type-1) carousel — Greedy's signature experiences. */
const EXPERIENCES = [
  { id: 'tandem', img: IMG.advExperience, duration: '4', kind: 'Tandem', title: 'Tandem Skydive', location: 'Freefall from 13,000 ft', reviews: 1240, price: '10,900', tag: 'best seller' },
  { id: 'aff', img: IMG.advLearn, duration: '7', kind: 'Course', title: 'AFF Certification', location: 'USPA A-License pathway', reviews: 318, price: '89,000', tag: 'top rated' },
  { id: 'group', img: IMG.community, duration: '5', kind: 'Group', title: 'Group Adventure', location: 'Squads, stags & corporates', reviews: 542, price: '9,900', tag: '' },
  { id: 'vip', img: IMG.advPrivate, duration: '6', kind: 'Private', title: 'VIP Experience', location: 'Private, filmed, first-class', reviews: 96, price: '19,900', tag: 'likely to sell out*' },
];

function badgeClass(tag: string) {
  if (tag === 'likely to sell out*') return 'bg-dark-1 text-white';
  if (tag === 'best seller') return 'bg-blue-1 text-white';
  if (tag === 'top rated') return 'bg-yellow-1 text-dark-1';
  return '';
}

export default function Experiences() {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <>
      <Swiper
        spaceBetween={30}
        modules={[Pagination]}
        onSwiper={(s) => (swiperRef.current = s)}
        pagination={{ el: '.js-exp-pag', clickable: true }}
        breakpoints={{
          500: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 22 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
      >
        {EXPERIENCES.map((item, i) => (
          <SwiperSlide key={item.id}>
            <div data-aos="fade" data-aos-delay={i * 100}>
              <Link href="/services/one-time-experience" className="tourCard -type-1 rounded-4">
                <div className="tourCard__image">
                  <div className="cardImage ratio ratio-1:1">
                    <div className="cardImage__content">
                      <Image src={item.img} alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="rounded-4" style={{ objectFit: 'cover' }} />
                    </div>
                    {item.tag && (
                      <div className="cardImage__leftBadge">
                        <div className={`py-5 px-15 rounded-right-4 text-12 lh-16 fw-500 uppercase ${badgeClass(item.tag)}`}>{item.tag}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="tourCard__content mt-10">
                  <div className="d-flex items-center lh-14 mb-5">
                    <div className="text-14 text-light-1">{item.duration}+ hours</div>
                    <div className="size-3 bg-light-1 rounded-full ml-10 mr-10" />
                    <div className="text-14 text-light-1">{item.kind}</div>
                  </div>

                  <h4 className="tourCard__title text-dark-1 text-18 lh-16 fw-500">
                    <span>{item.title}</span>
                  </h4>
                  <p className="text-light-1 lh-14 text-14 mt-5">{item.location}</p>

                  <div className="row justify-between items-center pt-15">
                    <div className="col-auto">
                      <div className="d-flex items-center">
                        <div className="d-flex items-center x-gap-5">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <div key={s} className="icon-star text-yellow-1 text-10" />
                          ))}
                        </div>
                        <div className="text-14 text-light-1 ml-10">{item.reviews} reviews</div>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="text-14 text-light-1">
                        From <span className="text-16 fw-500 text-dark-1">฿{item.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="d-flex x-gap-15 items-center justify-center pt-40 sm:pt-20">
        <button className="d-flex items-center text-24 arrow-left-hover" aria-label="Previous" onClick={() => swiperRef.current?.slidePrev()}>
          <i className="icon icon-arrow-left" />
        </button>
        <div className="pagination -dots text-border js-exp-pag" />
        <button className="d-flex items-center text-24 arrow-right-hover" aria-label="Next" onClick={() => swiperRef.current?.slideNext()}>
          <i className="icon icon-arrow-right" />
        </button>
      </div>
    </>
  );
}
