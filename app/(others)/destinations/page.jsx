/* /destinations — the index of every dropzone we run from.
 *
 * WHAT THIS PAGE USED TO BE
 *
 * The GoTrip template's single-destination page, kept whole. It opened on a
 * hardcoded photograph of Thailand with the <h1> "Explore Pattaya" — on the
 * page that is meant to list all nine dropzones — followed by the template's
 * Categories, IntroTown, Weather and GeneralInfo blocks, all describing Pattaya
 * and only Pattaya. Above it sat LocationTopBar, a fixed breadcrumb reading
 * "Home › Dropzones › Pattaya, Thailand".
 *
 * Two of its buttons ("More", "Explore more") pointed at href="#".
 *
 * So the index of nine dropzones was a page about one of them, at a title size
 * used nowhere else on the site, with dead controls. Someone clicking
 * "Dropzones" in the nav landed on it. That is the single clearest example of
 * the site not feeling like one site.
 *
 * WHAT IT IS NOW
 *
 * The nine real dropzones from the catalogue, grouped by country, using the
 * same hero and the same cards as every other index. Pattaya's own content
 * still exists and is still good — it lives at /destinations/pattaya-d1, which
 * is where a page about Pattaya belongs.
 */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageHero from "@/components/common/PageHero";

import { img } from "@/data/catalog/_helpers";
import { pageHeadings } from "@/data/catalog/navigation";
import { pageMeta } from "@/lib/seo";
import {
  buildHref,
  getCountries,
  getDestinations,
  getDestinationsByCountry,
} from "@/lib/catalog";

const heading = pageHeadings.destinations;

export const metadata = pageMeta({
  title: "Dropzones and destinations",
  description:
    "Every dropzone, mountain and dive site we run from — what flies at each one, and when to go.",
  path: "/destinations",
  image: "/img/client/dropzone-1200.jpg",
});

const Destinations = () => {
  /* Countries in catalogue order, each with the destinations that belong to it.
     Countries with nothing live are dropped rather than rendered empty — an
     empty heading reads as a broken page. */
  const groups = getCountries()
    .map((country) => ({
      country,
      destinations: getDestinationsByCountry(country.id),
    }))
    .filter((group) => group.destinations.length > 0);

  const total = getDestinations().length;

  return (
    <>
      <SiteHeader />

      <PageHero
        title={heading.title}
        subtitle={heading.subtitle}
        image="/img/client/dropzone.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dropzones" }]}
      />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <p className="text-15 text-light-1">
            {total} places across {groups.length} countries.
          </p>

          {groups.map(({ country, destinations }) => (
            <div className="pt-40" key={country.id}>
              <div className="row y-gap-10 justify-between items-end">
                <div className="col-auto">
                  <h2 className="detailSection__title">{country.name}</h2>
                </div>

                <div className="col-auto">
                  <Link
                    href={buildHref("country", country)}
                    className="text-14 fw-500 text-blue-1 tapTarget"
                  >
                    Everything in {country.name}
                    <span className="icon-arrow-top-right ml-10" />
                  </Link>
                </div>
              </div>

              <div className="row y-gap-30 pt-20">
                {destinations.map((destination) => {
                  const cover = destination.images_json?.[0];

                  return (
                    <div
                      className="col-xl-3 col-lg-4 col-sm-6"
                      key={destination.id}
                    >
                      <Link
                        href={buildHref("destination", destination)}
                        className="citiesCard -type-1 d-block rounded-4"
                      >
                        <div className="citiesCard__image ratio ratio-3:4">
                          <img
                            className="img-ratio"
                            src={img(cover?.file, "tall")}
                            alt={cover?.alt || destination.name}
                            loading="lazy"
                          />
                        </div>

                        <div className="citiesCard__content d-flex flex-column justify-between text-center pt-30 pb-20 px-20">
                          <div className="citiesCard__bg" />

                          <div className="citiesCard__top">
                            <div className="text-14 text-white">
                              {destination.best_season}
                            </div>
                          </div>

                          <div className="citiesCard__bottom">
                            <h3 className="text-26 md:text-20 lh-13 text-white mb-20">
                              {destination.name}
                            </h3>
                            <span className="button col-12 h-60 -blue-1 bg-white text-dark-1">
                              See what runs here
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Destinations;
