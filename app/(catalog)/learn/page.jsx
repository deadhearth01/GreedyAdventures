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
import Header11 from "@/components/header/header-11";
import DefaultFooter from "@/components/footer/default";
import Blog3 from "@/components/blog/Blog3";

import { site } from "@/data/catalog";
import { img } from "@/data/catalog/_helpers";
import {
  buildHref,
  displayPrice,
  getAdventures,
  getBlogPosts,
  getCourses,
  getCoursesByAdventure,
  isBookable,
} from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

export const metadata = {
  title: `Learn to skydive | ${site.brand.title_suffix}`,
  description:
    "AFF and A-Licence courses, coaching, canopy, formation and wingsuit training with Greedy Adventures.",
};

/** One course card — the template's tourTypeCard, sized for a grid. */
const CourseCard = ({ course }) => (
  <div className="col-lg-4 col-md-6">
    <Link
      href={buildHref("course", course)}
      className="d-block rounded-4 border-light h-full"
    >
      <div className="ratio ratio-3:2 rounded-top-4 overflow-hidden">
        <img
          className="img-ratio"
          src={img(course.images_json?.[0]?.file)}
          alt={course.images_json?.[0]?.alt || course.title}
        />
      </div>

      <div className="px-20 py-20">
        <div className="text-14 text-light-1">{course.level}</div>
        <h4 className="text-18 fw-500 mt-5">{course.title}</h4>
        <p className="text-15 text-light-1 mt-10">{course.short_description}</p>

        <div className="row justify-between items-center pt-15 border-top-light mt-15">
          <div className="col-auto">
            <div className="text-14 text-light-1">{course.duration_label}</div>
          </div>
          <div className="col-auto">
            <div className="text-14 text-light-1">
              From <span className="text-16 fw-500 text-dark-1">{displayPrice(course)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  </div>
);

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
      <Header11 />

      <section className="pt-40 pb-40 bg-light-2">
        <div className="container">
          <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1 justify-center mb-10">
            <div className="col-auto">
              <Link href="/">Home</Link>
            </div>
            <div className="col-auto">&gt;</div>
            <div className="col-auto">
              <span className="text-dark-1">Learn</span>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-30 fw-600">Learn to jump on your own</h1>
            <p className="text-15 text-light-1 mt-10">
              {courses.length} courses, from your first solo freefall to flying a
              wingsuit
            </p>
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section className="layout-pt-md layout-pb-md" key={group.adventure.id}>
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
                <CourseCard course={course} key={course.id} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Adventures whose courses have not launched yet. */}
      {comingSoon.length > 0 && (
        <section className="layout-pt-md layout-pb-md bg-light-2">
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
      <DefaultFooter />
    </>
  );
};

export default Learn;
