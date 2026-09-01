/* =============================================================================
 * THE HOMEPAGE
 * =============================================================================
 * The nine sections from the client's plan, in the plan's order:
 *
 *   1. Hero / intro            no search, "Book Skydiving" + "View Adventure Trips"
 *   2. Featured adventures     skydiving, plus the three coming soon
 *   3. Country-wise view       Thailand and India
 *   4. Featured experiences    the bookable jumps
 *   5. Featured adventure trips the camps, with dates
 *   6. Learn                   courses, with beginner guides under them
 *   7. Shop                    merchandise and gear
 *   8. Blog / guides           the latest articles
 *   9. Trust and support       why jump with us, and the contact CTA
 *
 * Every heading, sub-heading, button and card count comes from
 * data/catalog/homepage.js. To reorder a section, change its `order` there; to
 * hide one, set `enabled: false`. The markup below is the template's own.
 * ========================================================================== */

import Link from "next/link";

import SiteHeader from "@/components/layout/SiteHeader";
import Hero5 from "@/components/hero/hero-5";
import SiteFooter from "@/components/layout/SiteFooter";
import Tours2 from "@/components/tours/Tours2";
import Tours3 from "@/components/tours/Tours3";
import TourCategories from "@/components/home/home-5/TourCategories";
import Locations from "@/components/home/home-5/Locations";
import CallToActions from "@/components/home/home-5/CallToActions";
import FeaturedTrips from "@/components/home/home-5/FeaturedTrips";
import Counter3 from "@/components/counter/Counter3";
import BlockGuide from "@/components/block/BlockGuide";
import Testimonial from "@/components/home/home-5/Testimonial";
import Blog3 from "@/components/blog/Blog3";
import ScrollerNav from "@/components/common/ScrollerNav";
import HandIcon from "@/components/icons/HandIcon";

import { site } from "@/data/catalog";
import {
  sections as homepageSections,
  stats,
  supportNotes,
  whyChooseUs,
} from "@/data/catalog/homepage";
import { img } from "@/data/catalog/_helpers";
import { pageMeta } from "@/lib/seo";
import {
  STATUS,
  buildHref,
  getCountries,
  displayPrice,
  getAdventures,
  getBlogPosts,
  getCourses,
  getExperiences,
  getProductsByCountry,
  getShopProducts,
  getTrips,
  hasPriceRange,
  toTourView,
} from "@/lib/catalog";

/* The homepage is served from app/page.jsx, which renders this component.
   Canonical points at "/" from both, so the two paths are never counted as two
   pages with the same content. */
export const metadata = pageMeta({
  title: `${site.brand.name} — ${site.brand.tagline}`,
  description: site.brand.description,
  path: "/",
});

/**
 * Carousel controls — arrows and dots.
 *
 * The template placed these hard right, which drifted them toward the artwork
 * on wide screens. They sit under the heading on the left now, which also puts
 * them next to the first card they actually move.
 */
const CarouselNav = ({ prev, next, pag }) => (
  // Each control is wrapped in col-auto, as the template does elsewhere.
  // Without it the dots element grows to fill the row and shoves the right
  // arrow to the far edge of the container.
  <div className="d-flex x-gap-15 items-center pt-20">
    <div className="col-auto">
      <button
        className={`d-flex items-center text-24 arrow-left-hover ${prev}`}
        aria-label="Previous"
      >
        <i className="icon icon-arrow-left" />
      </button>
    </div>
    <div className="col-auto">
      <div className={`pagination -dots text-border ${pag}`} />
    </div>
    <div className="col-auto">
      <button
        className={`d-flex items-center text-24 arrow-right-hover ${next}`}
        aria-label="Next"
      >
        <i className="icon icon-arrow-right" />
      </button>
    </div>
  </div>
);

/**
 * Section heading, its "more" link, and — on a phone — a pair of arrows.
 *
 * The arrows are mobile-only and deliberate. On a desktop a carousel shows four
 * cards at once and the row visibly continues past the edge, so it reads as
 * scrollable without being told. On a phone it shows one and a bit, which reads
 * as a single card that happens to be cut off. `sectionHead__nav` is hidden
 * above 991px; the desktop equivalent is CarouselNav, further down the page.
 *
 * `prev` and `next` are class names rather than refs because that is the
 * contract Swiper's navigation option already uses throughout this file.
 */
const SectionHead = ({ section, prev, next, scroller, icon }) => (
  <div className="row y-gap-20 justify-between items-end sectionHead">
    <div className="col-auto">
      <div className="sectionTitle -md">
        <h2 className="sectionTitle__title">
          {icon && (
            <HandIcon name={icon} size={30} className="sectionTitle__icon" />
          )}
          <span>{section.title}</span>
        </h2>
        <p className="sectionTitle__text mt-5 sm:mt-0">{section.subtitle}</p>
      </div>
    </div>

    {(section.cta || prev || scroller) && (
      <div className="col-auto">
        <div className="sectionHead__actions">
          {section.cta && (
            <Link
              href={section.cta.href}
              className="button -md -blue-1 bg-blue-1-05 text-blue-1"
            >
              {section.cta.label} <div className="icon-arrow-top-right ml-15" />
            </Link>
          )}

          {/* A plain scroll row rather than a Swiper — its arrows have to move
              the element themselves. See ScrollerNav. */}
          {scroller && <ScrollerNav targetId={scroller} />}

          {prev && (
            <div className="sectionHead__nav">
              <button
                type="button"
                className={`sectionHead__arrow ${prev}`}
                aria-label="Previous"
              >
                <i className="icon icon-arrow-left" />
              </button>
              <button
                type="button"
                className={`sectionHead__arrow ${next}`}
                aria-label="Next"
              >
                <i className="icon icon-arrow-right" />
              </button>
            </div>
          )}
        </div>
      </div>
    )}
  </div>
);


const Home = () => {
  const sections = Object.fromEntries(
    homepageSections.filter((s) => s.enabled !== false).map((s) => [s.id, s])
  );

  const adventures = getAdventures().map((a) => ({
    id: a.id,
    name: a.name,
    icon: a.icon,
    /* The card's photograph is named from the slug, so a fifth adventure needs
       its image dropped in and nothing else. It was missing from this mapping,
       which resolved the filename to "undefined-card.webp". */
    slug: a.slug,
    summary: a.tagline,
    href: buildHref("adventure", a),
    comingSoon: a.status === STATUS.COMING_SOON,
  }));

  const countries = getCountries()
    .filter((c) => c.is_featured)
    .map((c) => {
      const { experiences, courses, trips } = getProductsByCountry(c.id);
      const count = experiences.length + courses.length + trips.length;
      return {
        id: c.id,
        name: c.name,
        href: buildHref("country", c),
        image: img(c.card_image?.file, "tall"),
        imageAlt: c.card_image?.alt || c.name,
        count:
          count > 0
            ? `${count} ${count === 1 ? "package" : "packages"}`
            : "Opening soon",
      };
    });

  const featuredExperiences = getExperiences()
    .filter((e) => e.is_featured)
    .map((e) => toTourView(e, "experience"));

  const trips = getTrips().map((t) => toTourView(t, "group_trip"));
  const courses = getCourses().map((c) => toTourView(c, "course"));

  const guides = getBlogPosts()
    .filter((p) => p.is_beginner_guide)
    .map((p) => ({
      id: p.id,
      title: p.title,
      img: img(p.cover_image?.file),
      date: p.display_date,
      href: buildHref("blog_post", p),
    }));

  // Only filtered when the Learn section above is also showing guides, so the
  // same card never appears twice on the page.
  const guideIds = new Set(
    sections.learn?.show_beginner_guides ? guides.slice(0, 3).map((g) => g.id) : []
  );
  const posts = getBlogPosts()
    .filter((p) => !guideIds.has(p.id))
    .map((p) => ({
    id: p.id,
    title: p.title,
    img: img(p.cover_image?.file),
    date: p.display_date,
    href: buildHref("blog_post", p),
    }));

  const products = getShopProducts();

  return (
    <>
      <SiteHeader />

      {/* 1. Hero — no search box, per the plan. */}
      <Hero5 />

      {/* 2. Featured adventures */}
      {sections.featured_adventures && adventures.length > 0 && (
        <section className="layout-pt-lg layout-pb-md">
          <div className="container">
            <SectionHead
              section={sections.featured_adventures}
              icon="compass"
              prev="js-tour-type-prev"
              next="js-tour-type-next"
            />
            <div className="relative overflow-hidden pt-40 sm:pt-20">
              <TourCategories
                adventures={adventures.slice(0, sections.featured_adventures.limit)}
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. Country-wise view */}
      {sections.countries && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <SectionHead
              section={sections.countries}
              icon="worldMap"
              prev="js-country-prev"
              next="js-country-next"
            />
            <CarouselNav
              prev="js-country-prev"
              next="js-country-next"
              pag="js-country-pag"
            />
            <div className="relative overflow-hidden pt-40 sm:pt-20">
              <Locations countries={countries} />
            </div>
          </div>
        </section>
      )}

      {/* 4. Featured experiences */}
      {sections.featured_experiences && featuredExperiences.length > 0 && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <SectionHead
              section={sections.featured_experiences}
              icon="parachute"
              prev="js-tour-prev_active"
              next="js-tour-next_active"
            />
            <CarouselNav
              prev="js-tour-prev_active"
              next="js-tour-next_active"
              pag="js-tour-pag_active"
            />
            <div className="row y-gap-30 pt-40 sm:pt-20 item_gap-x30">
              <Tours2 items={featuredExperiences.slice(0, sections.featured_experiences.limit)} />
            </div>
          </div>
        </section>
      )}

      {/* 5. Featured adventure trips.
          Its own component now rather than a promo tile beside a carousel —
          it opens as a full-width reel of all four adventures and collapses
          into a card as you scroll. See components/home/home-5/FeaturedTrips. */}
      {sections.featured_trips && trips.length > 0 && (
        <FeaturedTrips
          heading={sections.featured_trips.title}
          subtitle={sections.featured_trips.subtitle}
          cta={sections.featured_trips.cta}
          trips={trips.map((trip) => ({
            href: trip.href,
            title: trip.title,
            subtitle: trip.subtitle,
            duration: trip.duration,
            location: trip.destination?.name || trip.location,
            price: trip.displayPrice,
            seats: trip.departures?.[0]?.seats_available ?? null,
            image: trip.images?.[0]?.src,
            imageAlt: trip.images?.[0]?.alt,
            adventureSlug: trip.adventure?.slug,
            adventureName: trip.adventure?.name,
          }))}
        />
      )}

      {/* The numbers strip */}
      {stats.enabled && (
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            {/* y-gap because these wrap to two rows of two on a phone and the
                base .row has no vertical gutter — the second pair sat directly
                against the first with no air between them. */}
            <div className="row y-gap-30 justify-center text-center">
              <Counter3 />
            </div>
          </div>
        </section>
      )}

      {/* 6. Learn — courses, then the beginner guides under them */}
      {sections.learn && courses.length > 0 && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <SectionHead
              section={sections.learn}
              icon="diploma"
              prev="js-course-prev"
              next="js-course-next"
            />
            <div className="row y-gap-30 pt-40 sm:pt-20 item_gap-x30">
              <Tours2
                items={courses.slice(0, sections.learn.limit)}
                navPrev=".js-course-prev"
                navNext=".js-course-next"
                pagEl=".js-course-pag"
              />
            </div>

            {sections.learn.show_beginner_guides && guides.length > 0 && (
              <div className="row y-gap-30 pt-40">
                <Blog3 items={guides} limit={sections.learn.beginner_guides_limit} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Shop */}
      {sections.shop && products.length > 0 && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <SectionHead section={sections.shop} icon="tshirt" scroller="shopRow" />
            <div className="row y-gap-30 pt-40 mobileScroller" id="shopRow">
              {products.slice(0, sections.shop.limit).map((product) => (
                <div className="col-lg-3 col-sm-6" key={product.id}>
                  <Link href={buildHref("shop_product", product)} className="d-block">
                    <div className="ratio ratio-1:1 rounded-4 overflow-hidden">
                      <img
                        className="img-ratio"
                        src={img(product.images_json?.[0]?.file, "square")}
                        alt={product.images_json?.[0]?.alt || product.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h4 className="text-16 fw-500 mt-15">{product.title}</h4>
                    <div className="text-15 text-light-1 mt-5">
                      {hasPriceRange(product) ? "From " : ""}
                      {displayPrice(product)}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Blog / guides */}
      {sections.blog && posts.length > 0 && (
        <section className="layout-pt-md layout-pb-md">
          <div className="container">
            <SectionHead section={sections.blog} icon="openBook" scroller="guidesRow" />
            <div className="row y-gap-30 pt-40 mobileScroller" id="guidesRow">
              <Blog3 items={posts} limit={sections.blog.limit} />
            </div>
          </div>
        </section>
      )}

      {/* 9. Trust and support — who flies the jumps, what happens if plans
          change, then the testimonials and the contact CTA below. */}
      {sections.trust && (
        <>
          <section className="layout-pt-lg layout-pb-md bg-blue-1-05">
            <div className="container">
              <div className="row justify-center text-center">
                <div className="col-auto">
                  <div className="sectionTitle -md">
                    <h2 className="sectionTitle__title -centred">
                      <HandIcon
                        name="shield"
                        size={30}
                        className="sectionTitle__icon"
                      />
                      <span>{sections.trust.title}</span>
                    </h2>
                    <p className="sectionTitle__text mt-5 sm:mt-0">
                      {sections.trust.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="row y-gap-30 pt-50">
                <BlockGuide items={whyChooseUs.reasons} />
              </div>

              <div className="row y-gap-30 pt-50 border-top-light mt-50">
                <BlockGuide items={supportNotes} />
              </div>
            </div>
          </section>

          <section className="layout-pt-lg layout-pb-md">
            <div className="container">
              <div className="row justify-center text-center">
                <div className="col-auto">
                  <div className="sectionTitle -md">
                    <h2 className="sectionTitle__title -centred">
                      <HandIcon
                        name="quote"
                        size={28}
                        className="sectionTitle__icon"
                      />
                      <span>What our jumpers say</span>
                    </h2>
                    <p className="sectionTitle__text mt-5 sm:mt-0">
                      First-timers and students, after they landed
                    </p>
                  </div>
                </div>
              </div>
              {/* Full width now — the reviews are a row of cards rather than
                  one centred quote paged through with arrows. */}
              <div className="pt-50 md:pt-30">
                <Testimonial />
              </div>
            </div>
          </section>
        </>
      )}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Home;
