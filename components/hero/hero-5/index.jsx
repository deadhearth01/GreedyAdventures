import Link from "next/link";

const Index = () => {
  return (
    <section className="masthead -type-5">
      <div className="masthead__bg">
        <img alt="image" src="/img/masthead/5/bg.svg" className="js-lazy" />
      </div>
      {/* End bg image */}

      <div className="container">
        <div className="row">
          <div className="col-xl-9">
            <h1
              className="text-60 lg:text-40 md:text-30"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Your First{" "}
              <span className="text-blue-1 relative">
                Skydive{" "}
                <span className="-line">
                  <img src="/img/general/line.png" alt="image" />
                </span>
              </span>
            </h1>
            <p className="mt-20" data-aos="fade-up" data-aos-delay="500">
              Tandem jumps from 13,000 ft, AFF courses and group adventures.
              Book on WhatsApp,
              <br className="lg:d-none" /> pay at the dropzone — no experience
              needed.
            </p>

            <div
              className="row x-gap-20 y-gap-15 pt-40"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="col-auto">
                <a
                  href="https://wa.me/919535768554"
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-60 -dark-1 bg-blue-1 text-white"
                >
                  Book a Jump
                  <i className="icon-arrow-top-right ml-10" />
                </a>
              </div>
              <div className="col-auto">
                <Link
                  href="/tour-list-v1"
                  className="button px-40 h-60 -outline-blue-1 text-blue-1"
                >
                  See Packages
                  <i className="icon-arrow-top-right ml-10" />
                </Link>
              </div>
            </div>
            {/* End hero CTAs */}
          </div>
        </div>
      </div>
      {/* End .container */}

      <div className="masthead__image" data-aos="fade">
        <img src="/img/client/hero.jpg" alt="image" />
      </div>
      {/* End .masthead__image */}
    </section>
  );
};

export default Index;
