'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

/**
 * Reviews — a dark, editorial band: the pitch + headline numbers on the left,
 * a stacked-card carousel on the right. Cards animate in on a "creative"
 * effect (lift + rotate off the stack) so the deck reads as a physical pile.
 */
const REVIEWS = [
  {
    headline: 'A story I’ll tell forever',
    text: 'The whole team made me feel safe from the first briefing. The exit was pure magic — I have never felt more alive than in those sixty seconds.',
    name: 'Ananya R.',
    role: 'Tandem · Thailand',
  },
  {
    headline: 'Best decision of my life',
    text: 'I did my AFF course here and walked out with a licence. The coaching was patient, properly professional, and genuinely fun the whole way through.',
    name: 'Vikram S.',
    role: 'AFF graduate',
  },
  {
    headline: 'Worth every single baht',
    text: 'Booked a group jump for my brother’s stag. Flawless organisation, zero waiting around, and photos the eight of us still cannot stop looking at.',
    name: 'Meera T.',
    role: 'Group jump · Dubai',
  },
  {
    headline: 'Felt safe the whole time',
    text: 'First-timer nerves gone within minutes. The instructors are calm pros, the gear checks were thorough, and the coastline from 13,000 ft was unreal.',
    name: 'Rohan K.',
    role: 'Tandem · Dubai',
  },
];

const STATS = [
  { value: '25k+', label: 'Jumps flown' },
  { value: '4.9', label: 'Overall rating', stars: true },
];

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
}

export default function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [index, setIndex] = useState(0);

  return (
    <section className="ga-reviews">
      <div className="container">
        <div className="row y-gap-40 items-center">
          {/* Pitch + numbers */}
          <div className="col-lg-5" data-aos="fade-up">
            <div className="ga-reviews__eyebrow">Reviews</div>
            <h2 className="ga-reviews__title">
              What our jumpers
              <br />
              say about us.
            </h2>
            <p className="ga-reviews__lede">
              Thousands of first jumps, licence courses and group adventures — here is
              what it felt like, in their words.
            </p>

            <div className="ga-reviews__stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="ga-reviews__statValue">{s.value}</div>
                  <div className="ga-reviews__statLabel">{s.label}</div>
                  {s.stars && (
                    <div className="ga-reviews__stars" aria-hidden>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="icon-star" />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stacked deck */}
          <div className="col-lg-6 offset-lg-1" data-aos="fade-up" data-aos-delay="100">
            <div className="ga-deck">
              <span className="ga-deck__ghost ga-deck__ghost--2" aria-hidden />
              <span className="ga-deck__ghost ga-deck__ghost--1" aria-hidden />

              <Swiper
                modules={[Autoplay, EffectCreative]}
                effect="creative"
                grabCursor
                speed={700}
                loop
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                creativeEffect={{
                  prev: { translate: ['-8%', -26, -1], rotate: [0, 0, -3], opacity: 0 },
                  next: { translate: ['0%', 30, -1], scale: 0.94, opacity: 0 },
                }}
                onSwiper={(s) => (swiperRef.current = s)}
                onSlideChange={(s) => setIndex(s.realIndex)}
              >
                {REVIEWS.map((item) => (
                  <SwiperSlide key={item.name}>
                    <article className="ga-reviewCard">
                      <h3 className="ga-reviewCard__headline">{item.headline}</h3>
                      <p className="ga-reviewCard__text">&ldquo;{item.text}&rdquo;</p>
                      <div className="ga-reviewCard__rule" />
                      <div className="ga-reviewCard__author">
                        <span className="ga-reviewCard__avatar" aria-hidden>{initials(item.name)}</span>
                        <span>
                          <span className="ga-reviewCard__name">{item.name}</span>
                          <span className="ga-reviewCard__role">{item.role}</span>
                        </span>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="ga-reviews__controls">
              <button className="ga-reviews__nav" aria-label="Previous review" onClick={() => swiperRef.current?.slidePrev()}>
                <i className="icon icon-arrow-left" />
              </button>
              <div className="ga-reviews__dots">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.name}
                    className={`ga-reviews__dot ${i === index ? 'is-active' : ''}`}
                    aria-label={`Review ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => swiperRef.current?.slideToLoop(i)}
                  />
                ))}
              </div>
              <button className="ga-reviews__nav" aria-label="Next review" onClick={() => swiperRef.current?.slideNext()}>
                <i className="icon icon-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
