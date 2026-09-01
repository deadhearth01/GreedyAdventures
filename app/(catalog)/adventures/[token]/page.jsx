/* -----------------------------------------------------------------------------
 * /adventures/skydiving-a1 — the page about the sport.
 *
 * WHAT THIS USED TO BE
 *   `_ListingPage` with one filter pre-applied: the same grid as /book, the
 *   same sidebar, the same cards. Four adventure pages that differed only by
 *   which photograph sat behind the title and which rows the filter let
 *   through. Somebody clicking "Scuba Diving" met a catalogue rather than an
 *   answer to "what is this, and is it for me".
 *
 *   The listing was not the problem — it is a good listing on the wrong page.
 *   /book already exists and already filters, so the catalogue kept its job and
 *   this URL got a different one.
 *
 * THE SHAPE, AND WHY EVERY ADVENTURE GETS THE SAME ONE
 *   hero → what it is → the progression → packages → dropzones → gear →
 *   guides → FAQs → CTA.
 *
 *   One template, four pages, on purpose: a reader moving between sports should
 *   meet the same page and have to learn nothing twice. What differs is the
 *   content, and one block in particular — see AdventurePath, where skydiving's
 *   ladder and scuba's are plainly not the same sport.
 *
 * WHERE THE CONTENT COMES FROM
 *   The written parts are adventurePages.js (one row per adventure, generated
 *   from content/greedy.sqlite). The packages, dropzones and guides are
 *   filtered views of the catalogue tables that already exist, so a package
 *   appears here and on /book from a single row — edit it once.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { notFound } from "next/navigation";

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PackageCard from "@/components/catalog/PackageCard";
import Blog3 from "@/components/blog/Blog3";
import ScrollerNav from "@/components/common/ScrollerNav";
import AdventureIntro from "@/components/adventure/AdventureIntro";
import AdventurePath from "@/components/adventure/AdventurePath";
import AdventureGear from "@/components/adventure/AdventureGear";

import { site } from "@/data/catalog";
import adventurePages, {
  facts as allFacts,
  steps as allSteps,
  gear as allGear,
} from "@/data/catalog/adventurePages";
import { img } from "@/data/catalog/_helpers";
import {
  STATUS,
  allTokens,
  buildBookHref,
  buildHref,
  findByToken,
  getCoursesByAdventure,
  getDestinations,
  getExperiencesByAdventure,
  getPostsByAdventure,
} from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return allTokens("adventure").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) return {};
  return pageMeta({
    title: adventure.seo_title || adventure.name,
    description: adventure.seo_description,
    path: buildHref("adventure", adventure),
    image: `/img/adventures/${adventure.slug}-hero-1200.jpg`,
  });
}

/** Rows of a child table belonging to this adventure, in their stored order. */
const forAdventure = (rows, adventureId) =>
  rows
    .filter((row) => row.adventure_id === adventureId)
    .sort((a, b) => a.sort_order - b.sort_order);

const AdventurePage = async (props) => {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) notFound();

  const page = adventurePages.find((p) => p.adventure_id === adventure.id) || {};
  const comingSoon = adventure.status === STATUS.COMING_SOON;

  /* This sport's own booking page — /book/snowboarding-a4 — not the bare /book
     listing of all four. Both buttons here used to send someone who had just
     read a page about one sport to the catalogue of everything we sell, which
     throws away the filtering they did by arriving. The book route's
     generateStaticParams already prerenders exactly this URL per adventure, so
     it is a real page rather than a query string. */
  const bookHref = buildBookHref(adventure);

  /* A handful of packages, not the whole catalogue — the point of this page is
     to make someone want one, and twelve cards is a decision to postpone. The
     link under them goes to the full filtered list. */
  const packages = [
    ...getExperiencesByAdventure(adventure.id).map((item) => ({
      item,
      type: "experience",
      href: buildHref("experience", item),
      meta: item.duration_label,
      badge: item.experience_type,
    })),
    ...getCoursesByAdventure(adventure.id).map((item) => ({
      item,
      type: "course",
      href: buildHref("course", item),
      meta: item.duration_label,
      badge: item.course_type,
    })),
  ].slice(0, 3);

  /* Dropzones this sport actually runs from, worked out through the products —
     the schema has no direct adventure→destination link, the same reason
     getProductsByCountry goes the long way round. */
  const destinationIds = new Set(
    [
      ...getExperiencesByAdventure(adventure.id),
      ...getCoursesByAdventure(adventure.id),
    ]
      .map((p) => p.destination_id)
      .filter(Boolean)
  );
  const places = getDestinations().filter((d) => destinationIds.has(d.id));

  const guides = getPostsByAdventure(adventure.id).map((p) => ({
    id: p.id,
    title: p.title,
    img: img(p.cover_image?.file),
    date: p.display_date,
    href: buildHref("blog_post", p),
  }));

  const facts = forAdventure(allFacts, adventure.id);
  const steps = forAdventure(allSteps, adventure.id);
  const gear = forAdventure(allGear, adventure.id);

  return (
    <>
      <SiteHeader />

      <PageHero
        title={adventure.name}
        subtitle={adventure.tagline}
        image={`/img/adventures/${adventure.slug}-hero`}
        variant="adventure"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Adventures", href: "/adventures" },
          { label: adventure.name },
        ]}
      />

      <AdventureIntro
        heading={page.intro_heading}
        body={page.intro_body}
        facts={facts}
      />

      <AdventurePath
        heading={page.path_heading}
        intro={page.path_intro}
        steps={steps}
      />

      {/* Coming-soon adventures keep the hero, the intro, the progression and
          the gear — all of it writable before a single package exists — and
          swap the two catalogue blocks for a notify-me. A sport we have not
          launched still gets a real page rather than an empty grid. */}
      {comingSoon ? (
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="row justify-center text-center">
              <div className="col-lg-8">
                <h2 className="pageTitle">{adventure.name} is launching soon</h2>
                <p className="text-15 text-light-1 mt-15">
                  {adventure.description}
                </p>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-60 -dark-1 bg-blue-1 text-white mt-30"
                >
                  {site.booking.notify_cta_label}
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : (
        packages.length > 0 && (
          <section className="layout-pt-md layout-pb-md">
            <div className="container">
              <div className="row y-gap-20 justify-between items-end sectionHead">
                <div className="col-auto">
                  <div className="sectionTitle -md">
                    <h2 className="sectionTitle__title">
                      Where to start with {adventure.name.toLowerCase()}
                    </h2>
                    <p className="sectionTitle__text mt-5 sm:mt-0">
                      The ones most people book first
                    </p>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="sectionHead__actions">
                    <Link
                      href={bookHref}
                      className="button -md -blue-1 bg-blue-1-05 text-blue-1"
                    >
                      Every {adventure.name.toLowerCase()} package
                      <div className="icon-arrow-top-right ml-15" />
                    </Link>
                    <ScrollerNav targetId="advPackages" />
                  </div>
                </div>
              </div>

              <div className="row y-gap-30 pt-40 mobileScroller" id="advPackages">
                {packages.map(({ item, type, href, meta, badge }) => (
                  <PackageCard
                    key={`${type}-${item.id}`}
                    item={item}
                    href={href}
                    meta={meta}
                    badge={badge}
                    type={type}
                  />
                ))}
              </div>
            </div>
          </section>
        )
      )}

      {!comingSoon && places.length > 0 && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end sectionHead">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">Where you can do it</h2>
                  <p className="sectionTitle__text mt-5 sm:mt-0">
                    {places.length}{" "}
                    {places.length === 1 ? "place" : "places"} we run{" "}
                    {adventure.name.toLowerCase()} from
                  </p>
                </div>
              </div>
              <div className="col-auto">
                <div className="sectionHead__actions">
                  <Link
                    href="/destinations"
                    className="button -md -blue-1 bg-blue-1-05 text-blue-1"
                  >
                    All dropzones
                    <div className="icon-arrow-top-right ml-15" />
                  </Link>
                  <ScrollerNav targetId="advPlaces" />
                </div>
              </div>
            </div>

            <div className="row y-gap-30 pt-40 mobileScroller" id="advPlaces">
              {places.map((destination) => {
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
                          decoding="async"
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
        </section>
      )}

      <AdventureGear
        heading={page.gear_heading}
        intro={page.gear_intro}
        items={gear}
      />

      {guides.length > 0 && (
        <section className="layout-pt-lg layout-pb-md">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end sectionHead">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    Read before you go
                  </h2>
                  <p className="sectionTitle__text mt-5 sm:mt-0">
                    Written by the people who run these
                  </p>
                </div>
              </div>
              <div className="col-auto">
                <div className="sectionHead__actions">
                  <Link
                    href="/blog"
                    className="button -md -blue-1 bg-blue-1-05 text-blue-1"
                  >
                    All guides <div className="icon-arrow-top-right ml-15" />
                  </Link>
                  <ScrollerNav targetId="advGuides" />
                </div>
              </div>
            </div>

            <div className="row y-gap-30 pt-40 mobileScroller" id="advGuides">
              <Blog3 items={guides} limit={3} />
            </div>
          </div>
        </section>
      )}

      {(page.cta_heading || page.cta_body) && (
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="adventureCta">
              <h2 className="adventureCta__title">{page.cta_heading}</h2>
              {page.cta_body && (
                <p className="adventureCta__text">{page.cta_body}</p>
              )}
              <div className="adventureCta__actions">
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-60 -dark-1 bg-blue-1 text-white"
                >
                  Ask on WhatsApp
                </a>
                <Link
                  href={bookHref}
                  className="button px-40 h-60 -outline-white text-white"
                >
                  Browse {adventure.name.toLowerCase()} packages
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default AdventurePage;
