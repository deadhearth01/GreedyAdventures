/* -----------------------------------------------------------------------------
 * The homepage hero.
 *
 * Every word, both buttons and the photograph come from data/catalog/homepage.js
 * under `hero`.
 *
 * The client's plan asks for no search box here and for the two buttons to be
 * "Book Skydiving" and "View Adventure Trips". `hero.show_search` is the switch
 * for the first; the button labels and links are the `primary_cta` and
 * `secondary_cta` fields.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import HeroReel from "./HeroReel";
import { hero } from "@/data/catalog/homepage";
import { img } from "@/data/catalog/_helpers";
import { resolveHref, isExternal } from "@/lib/whatsapp";

/** One hero button. Opens WhatsApp or goes to a page, depending on the href. */
const HeroButton = ({ cta, className }) => {
  if (!cta?.label) return null;

  const href = resolveHref(cta.href);
  const content = (
    <>
      {cta.label}
      <i className="icon-arrow-top-right ml-10" />
    </>
  );

  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
};

const Hero5 = () => {
  if (hero.enabled === false) return null;

  const image = hero.background_image;

  return (
    <section className="masthead -type-5">
      <div className="masthead__bg">
        <img alt="" src="/img/masthead/5/bg.svg" className="js-lazy" />
      </div>
      {/* End decorative background */}

      <div className="container">
        <div className="row">
          {/* Held to the left half so nothing runs under the photograph on the
              right. The width itself is set in masthead.scss. */}
          <div className="col-xl-7 col-lg-8 masthead__content">
            {hero.eyebrow && (
              <div
                className="text-15 fw-500 text-blue-1 mb-15"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                {hero.eyebrow}
              </div>
            )}

            <h1
              className="text-60 lg:text-40 md:text-30"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              {hero.title}
            </h1>

            <p className="mt-20" data-aos="fade-up" data-aos-delay="500">
              {hero.subtitle}
            </p>

            <div
              className="row x-gap-20 y-gap-15 pt-40"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="col-auto">
                <HeroButton
                  cta={hero.primary_cta}
                  className="button px-40 h-60 -dark-1 bg-blue-1 text-white"
                />
              </div>
              <div className="col-auto">
                <HeroButton
                  cta={hero.secondary_cta}
                  className="button px-40 h-60 -outline-blue-1 text-blue-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End .container */}

      {/* Was a still photograph. It is the same slot — the film settles into
          exactly this box — and the poster frame is what shows before the
          video has decoded, so the layout never waits on it. */}
      <div className="masthead__image">
        <HeroReel poster="/video/hero-reel-poster.jpg" />
      </div>
    </section>
  );
};

export default Hero5;
