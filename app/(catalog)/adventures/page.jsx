/* /adventures — every adventure, live and coming soon. */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { img } from "@/data/catalog/_helpers";
import { STATUS, buildHref, getAdventures } from "@/lib/catalog";

const heading = pageHeadings.adventures;

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description:
    "Skydiving today, with paragliding, scuba and snowboarding on the way.",
};

const AdventuresIndex = () => {
  const adventures = getAdventures();

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      {/* Four pictures rather than one.
          Every other page in the catalogue opens on a single photograph, but
          this page is not about one adventure — it is the page whose whole job
          is to say there are four. A single hero would have to pick one, and
          picking one is exactly the impression the client asked us to stop
          giving. The four square crops sit side by side so the answer to "what
          do you do" is legible before the heading is read.

          They are the card crops that were exported and then had nowhere to
          live once the homepage photo experiment was reverted. */}
      <section className="adventuresHero">
        <div className="adventuresHero__collage" aria-hidden="true">
          {adventures.map((adventure) => (
            <picture key={adventure.id} className="adventuresHero__tile">
              <source
                type="image/webp"
                srcSet={`/img/adventures/${adventure.slug}-card.webp`}
              />
              <img src={`/img/adventures/${adventure.slug}-card.jpg`} alt="" />
            </picture>
          ))}
        </div>

        <div className="adventuresHero__scrim" />

        <div className="container">
          <div className="adventuresHero__copy">
            <h1 className="adventuresHero__title">{heading.title}</h1>
            <p className="adventuresHero__subtitle">{heading.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row y-gap-30">
            {adventures.map((adventure) => (
              <div className="col-lg-3 col-sm-6" key={adventure.id}>
                <Link
                  href={buildHref("adventure", adventure)}
                  className="citiesCard -type-1 d-block rounded-4"
                >
                  <div className="citiesCard__image ratio ratio-3:4">
                    <img
                      className="img-ratio js-lazy"
                      src={img(adventure.card_image?.file, "tall")}
                      alt={adventure.card_image?.alt || adventure.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="citiesCard__content d-flex flex-column justify-between text-center pt-30 pb-20 px-20">
                    <div className="citiesCard__bg" />
                    <div className="citiesCard__top">
                      <div className="text-14 text-white">
                        {adventure.status === STATUS.COMING_SOON
                          ? "Launching soon"
                          : adventure.tagline}
                      </div>
                    </div>
                    <div className="citiesCard__bottom">
                      <h4 className="text-26 md:text-20 lh-13 text-white mb-20">
                        {adventure.name}
                      </h4>
                      <span className="button col-12 h-60 -blue-1 bg-white text-dark-1">
                        {adventure.status === STATUS.COMING_SOON
                          ? "Find out more"
                          : "See packages"}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default AdventuresIndex;
