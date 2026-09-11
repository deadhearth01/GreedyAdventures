/* /adventures — every adventure, live and coming soon. */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import { pageHeadings } from "@/data/catalog/navigation";
import { img } from "@/data/catalog/_helpers";
import { STATUS, buildHref, getAdventures } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const heading = pageHeadings.adventures;
// Index-only photography: preserve the approved imagery on individual pages.
const cardArt = {
  skydiving: { alt: "Skydivers in freefall", position: "50% center" },
  paragliding: { alt: "Paraglider launching beneath an inflated wing", position: "65% center" },
  "scuba-diving": { alt: "Scuba diver exploring a coral reef", position: "65% center" },
  snowboarding: { alt: "Snowboarder on a snowy mountain slope", position: "70% center" },
};

export const metadata = pageMeta({
  title: heading.title,
  description:
    "Skydiving today, with paragliding, scuba and snowboarding on the way.",
  path: "/adventures",
});

const AdventuresIndex = () => {
  const adventures = getAdventures();

  return (
    <>
      <SiteHeader />

      <PageHero
        title={heading.title}
        subtitle={heading.subtitle}
        images={adventures.map((a) => `/img/adventures/${a.slug}-card`)}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
      />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row y-gap-30">
            {adventures.map((adventure) => (
              <div className="col-lg-3 col-sm-6" key={adventure.id}>
                <Link
                  href={buildHref("adventure", adventure)}
                  className="adventureIndexCard"
                  aria-label={`Explore ${adventure.name}`}
                >
                  <div className="adventureIndexCard__image">
                    <img
                      src={cardArt[adventure.slug] ? `/img/adventures/${adventure.slug}-card.webp` : img(adventure.card_image?.file, "tall")}
                      alt={cardArt[adventure.slug]?.alt || adventure.card_image?.alt || adventure.name}
                      style={{ objectPosition: cardArt[adventure.slug]?.position }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="adventureIndexCard__content">
                    <div>
                      <div className="text-14 text-white">
                        {adventure.status === STATUS.COMING_SOON
                          ? "Launching soon"
                          : adventure.tagline}
                      </div>
                    </div>
                    <div>
                      <h2 className="text-26 md:text-20 lh-13 text-white mb-20">
                        {adventure.name}
                      </h2>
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
