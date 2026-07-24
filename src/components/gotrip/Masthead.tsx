import Image from 'next/image';
import Link from 'next/link';
import { IMG } from '@/lib/images';

/**
 * GoTrip masthead (-type-1): full-bleed photo hero with a navy gradient
 * overlay. Populated with the client's real hero photo + skydiving copy.
 * The template's hotel booking-search box is intentionally replaced by the
 * brand's Book-a-Jump / Learn CTAs.
 */
export default function Masthead() {
  return (
    <section className="masthead -type-1">
      <div className="masthead__bg">
        <Image src={IMG.hero} alt="Tandem skydiver in freefall over the sea" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '68% 28%' }} />
      </div>

      <div className="container">
        <div className="row justify-center">
          <div className="col-xl-8 col-lg-10">
            <div className="text-center">
              <div className="text-15 fw-500 text-white mb-15" data-aos="fade-up">
                SKYDIVE · PACK · REPEAT — INDIA&rsquo;S MOST TRUSTED
              </div>
              <h1 className="text-60 lg:text-40 md:text-30 text-white" data-aos="fade-up" data-aos-delay="100">
                Gravity isn&rsquo;t the limit.{' '}
                <span className="text-blue-1 relative">
                  It&rsquo;s the beginning.
                  <span className="-line">
                    <img src="/img/general/line.png" alt="" />
                  </span>
                </span>
              </h1>
              <p className="text-white mt-20" data-aos="fade-up" data-aos-delay="200">
                Your greatest story begins at 13,000&nbsp;feet. Tandem jumps, USPA courses and
                <br className="lg:d-none" /> group adventures — guided by India&rsquo;s most trusted skydiver.
              </p>

              <div className="d-flex justify-center x-gap-15 y-gap-15 flex-wrap pt-30" data-aos="fade-up" data-aos-delay="300">
                <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button -md -blue-1 text-white">
                  Book a Jump <span className="icon-arrow-top-right ml-10" />
                </Link>
                <Link href="/services/learn-skydiving" className="button -md -outline-white text-white">
                  Learn to Skydive
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
