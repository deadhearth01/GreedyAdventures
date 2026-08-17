/* -----------------------------------------------------------------------------
 * /learn
 *
 * The client's plan describes Learn as courses plus beginner guides, which is a
 * different job from /book. So this is not the filter-sidebar listing — it is a
 * course grid with the guides underneath, built from the template's tour cards
 * and blog cards.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Blog3 from "@/components/blog/Blog3";
import PackageCard from "@/components/catalog/PackageCard";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { img } from "@/data/catalog/_helpers";
import {
  buildHref,
  getAdventures,
  getBlogPosts,
  getCourses,
  getCoursesByAdventure,
  isBookable,
} from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

export const metadata = {
  title: `${pageHeadings.learn.title} | ${site.brand.title_suffix}`,
  description:
    "AFF and A-Licence courses, coaching, canopy, formation and wingsuit training with Greedy Adventures.",
};

const heading = pageHeadings.learn;

const Learn = () => {
  const courses = getCourses();

  // Grouped by adventure, as the plan's Learn menu implies. Skydiving has all
  // of them today; a paragliding course would create its own group with no
  // change here.
  const groups = getAdventures()
    .filter(isBookable)
    .map((adventure) => ({
      adventure,
      courses: getCoursesByAdventure(adventure.id),
    }))
    .filter((group) => group.courses.length > 0);

  const comingSoon = getAdventures().filter((a) => !isBookable(a));

  const guides = getBlogPosts()
    .filter((p) => p.is_beginner_guide)
    .map((p) => ({
      id: p.id,
      title: p.title,
      img: img(p.cover_image?.file),
      date: p.display_date,
      href: buildHref("blog_post", p),
    }));

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      {/* Same hero treatment as the trips and book pages — this was the last
          catalogue page still opening on a grey band. */}
      <section className="listingHero">
        <picture>
          <source type="image/webp" srcSet="/img/adventures/learn-hero.webp" />
          <img
            src="/img/adventures/learn-hero.jpg"
            alt=""
            className="listingHero__image"
            fetchPriority="high"
          />
        </picture>
        <div className="listingHero__scrim" />

        <div className="container">
          <div className="listingHero__copy">
            <div className="listingHero__crumbs">
              <Link href="/">Home</Link>
              <span className="listingHero__sep">&rsaquo;</span>
              <span>Learn</span>
            </div>
            <h1 className="listingHero__title">{heading.title}</h1>
            <p className="listingHero__subtitle">{heading.subtitle}</p>
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section
          className="layout-pt-md layout-pb-md"
          key={group.adventure.id}
          id={`${group.adventure.slug}-a${group.adventure.id}`}
        >
          <div className="container">
            <div className="row y-gap-20 justify-between items-end">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">
                    {group.adventure.name} courses
                  </h2>
                  <p className="sectionTitle__text mt-5 sm:mt-0">
                    {group.courses.length} courses at{" "}
                    {group.adventure.name === "Skydiving"
                      ? "Pattaya Dropzone"
                      : group.adventure.name}
                  </p>
                </div>
              </div>
              <div className="col-auto">
                <Link
                  href={buildHref("adventure", group.adventure)}
                  className="button -md -blue-1 bg-blue-1-05 text-blue-1"
                >
                  Everything {group.adventure.name.toLowerCase()}
                  <div className="icon-arrow-top-right ml-15" />
                </Link>
              </div>
            </div>

            <div className="row y-gap-30 pt-40">
              {group.courses.map((course) => (
                <PackageCard
                  key={course.id}
                  item={course}
                  href={buildHref("course", course)}
                  badge={course.course_type}
                  meta={course.duration_label}
                  type="course"
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Adventures whose courses have not launched yet. */}
      {comingSoon.length > 0 && (
        <section
          className="layout-pt-md layout-pb-md bg-light-2"
          id="courses-coming-soon"
        >
          <div className="container">
            <div className="row justify-center text-center">
              <div className="col-lg-8">
                <h3 className="text-22 fw-500">Courses on the way</h3>
                <p className="text-15 text-light-1 mt-10">
                  {comingSoon.map((a) => a.name).join(", ")} training is being set
                  up now. Tell us which one you want and we will let you know the
                  moment dates open.
                </p>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-20"
                >
                  {site.booking.notify_cta_label}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="row y-gap-20 justify-between items-end">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title">Start with a guide</h2>
                  <p className="sectionTitle__text mt-5 sm:mt-0">
                    What the courses involve, what they cost and how long they take
                  </p>
                </div>
              </div>
              <div className="col-auto">
                <Link href="/blog" className="button -md -blue-1 bg-blue-1-05 text-blue-1">
                  All guides <div className="icon-arrow-top-right ml-15" />
                </Link>
              </div>
            </div>

            <div className="row y-gap-30 pt-40">
              <Blog3 items={guides} limit={3} />
            </div>
          </div>
        </section>
      )}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Learn;
