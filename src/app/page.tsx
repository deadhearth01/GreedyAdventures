import Link from 'next/link';
import Intro from '@/components/intro/Intro';
import AltitudeMeter from '@/components/home/AltitudeMeter';
import Masthead from '@/components/gotrip/Masthead';
import Experiences from '@/components/gotrip/Experiences';
import JumpTimeline from '@/components/gotrip/JumpTimeline';
import DealsSection from '@/components/gotrip/DealsSection';
import JumpTypes from '@/components/gotrip/JumpTypes';
import Destinations from '@/components/gotrip/Destinations';
import Stats from '@/components/gotrip/Stats';
import WhyChoose from '@/components/gotrip/WhyChoose';
import Gallery from '@/components/gotrip/Gallery';
import Testimonials from '@/components/gotrip/Testimonials';
import CtaBand from '@/components/gotrip/CtaBand';

/**
 * Home — rebuilt on the GoTrip "home_5" template (tours & activities) using the
 * template's own components/markup + SCSS, populated with Greedy Adventures'
 * skydiving content and the client's real photography.
 */
export default function Home() {
  return (
    <>
      <Intro />
      <AltitudeMeter />
      <Masthead />

      {/* Experiences */}
      <section className="layout-pt-lg layout-pb-md" data-aos="fade-up">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Our Experiences</h2>
                <p className="sectionTitle__text mt-5">From your first tandem to your USPA licence.</p>
              </div>
            </div>
            <div className="col-auto md:d-none">
              <Link href="/services/one-time-experience" className="button -md -blue-1 bg-blue-1-05 text-blue-1">
                View All <span className="icon-arrow-top-right ml-15" />
              </Link>
            </div>
          </div>
          <Experiences />
        </div>
      </section>

      {/* The jump — sticky story */}
      <JumpTimeline />

      {/* Featured Packages */}
      <section className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Featured Packages</h2>
                <p className="sectionTitle__text mt-5">Our most-booked jumps this season.</p>
              </div>
            </div>
          </div>
          <DealsSection />
        </div>
      </section>

      {/* Choose your jump */}
      <section className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Choose your jump</h2>
                <p className="sectionTitle__text mt-5">Five ways to leave the plane.</p>
              </div>
            </div>
          </div>
          <JumpTypes />
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row y-gap-20 justify-between items-end">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Jump the world&rsquo;s best skies</h2>
                <p className="sectionTitle__text mt-5">Featured drop zones we fly.</p>
              </div>
            </div>
          </div>
          <Destinations />
        </div>
      </section>

      {/* Stats */}
      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <Stats />
        </div>
      </section>

      {/* Why choose */}
      <section className="layout-pt-lg layout-pb-lg bg-blue-1-05">
        <WhyChoose />
      </section>

      {/* Gallery */}
      <section id="gallery" className="layout-pt-lg layout-pb-md">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Proof it&rsquo;s worth it</h2>
                <p className="sectionTitle__text mt-5">From the sky, by our jumpers.</p>
              </div>
            </div>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Testimonials */}
      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Customer reviews</h2>
                <p className="sectionTitle__text mt-5">Real jumpers, real stories.</p>
              </div>
            </div>
          </div>
          <div className="row justify-center pt-40">
            <div className="col-xl-10 col-lg-11">
              <Testimonials />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
