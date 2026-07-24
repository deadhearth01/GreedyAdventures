import Link from 'next/link';

/** GoTrip CallToActions-style band, retooled as a Book-a-Jump prompt. */
export default function CtaBand() {
  return (
    <section className="layout-pt-md layout-pb-md bg-dark-2">
      <div className="container">
        <div className="row y-gap-30 justify-between items-center">
          <div className="col-auto">
            <div className="row y-gap-20 flex-wrap items-center">
              <div className="col-auto">
                <div className="icon-airplane text-60 sm:text-40 text-white" />
              </div>
              <div className="col-auto">
                <h4 className="text-26 text-white fw-600">Your greatest story starts at 13,000 ft</h4>
                <div className="text-white">Message us on WhatsApp — we&rsquo;ll get you booked in minutes.</div>
              </div>
            </div>
          </div>

          <div className="col-auto">
            <div className="d-flex flex-wrap" style={{ gap: 16 }}>
              <Link href="https://wa.me/919535768554" target="_blank" rel="noopener" className="button -md h-60 px-40 bg-blue-1 text-white">
                Book a Jump <span className="icon-arrow-top-right ml-10" />
              </Link>
              <Link href="/services/learn-skydiving" className="button -md h-60 px-40 -outline-white text-white">
                Learn to Skydive
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
