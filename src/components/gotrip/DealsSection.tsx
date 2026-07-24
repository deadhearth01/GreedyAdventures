import Image from 'next/image';
import Link from 'next/link';
import { IMG } from '@/lib/images';

/**
 * GoTrip home_5 "Deals & Discounts" layout: a large promo ctaCard (-type-1) on
 * the left beside a set of experience tourCards on the right.
 */
const DEALS = [
  { id: 'early', img: IMG.advLearn, duration: '7', kind: 'Course', title: 'AFF Certification', location: 'USPA A-License pathway', reviews: 318, price: '1,899', tag: 'best seller' },
  { id: 'group', img: IMG.community, duration: '5', kind: 'Group', title: 'Group Adventure', location: 'Squads, stags & corporates', reviews: 542, price: '279', tag: '' },
];

export default function DealsSection() {
  return (
    <div className="row y-gap-30 pt-40">
      {/* Promo banner */}
      <div className="col-xl-5" data-aos="fade">
        <div className="ctaCard -type-1 rounded-4">
          <div className="ctaCard__image ratio ratio-63:55">
            <Image src={IMG.cta} alt="Golden-hour skydiving landing" fill sizes="(max-width: 1200px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className="ctaCard__content py-50 px-50 lg:py-30 lg:px-30">
            <div className="text-15 fw-500 text-white mb-10">Limited season slots</div>
            <h4 className="text-30 lg:text-24 text-white">Book early &amp; save your jump</h4>
            <div className="d-inline-block mt-30">
              <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button px-48 py-15 -blue-1 -min-180 bg-white text-dark-1">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Deal cards */}
      <div className="col-xl-7">
        <div className="row y-gap-30">
          {DEALS.map((item, i) => (
            <div className="col-md-6" key={item.id} data-aos="fade" data-aos-delay={i * 100}>
              <Link href="/services/one-time-experience" className="tourCard -type-1 rounded-4">
                <div className="tourCard__image">
                  <div className="cardImage ratio ratio-1:1">
                    <div className="cardImage__content">
                      <Image src={item.img} alt={item.title} fill sizes="(max-width: 768px) 100vw, 30vw" className="rounded-4" style={{ objectFit: 'cover' }} />
                    </div>
                    {item.tag && (
                      <div className="cardImage__leftBadge">
                        <div className="py-5 px-15 rounded-right-4 text-12 lh-16 fw-500 uppercase bg-blue-1 text-white">{item.tag}</div>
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
                        From <span className="text-16 fw-500 text-dark-1">₹{item.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
