/* -----------------------------------------------------------------------------
 * /learn/skydiving-a1 — the courses for one adventure.
 *
 * The Learn menu used to anchor into a section of /learn, which meant every
 * item led to the same page. Each adventure has its own page now, so
 * Paragliding is a real destination rather than a jump to a paragraph.
 *
 * An adventure with no courses yet gets a proper empty state instead of a
 * blank grid.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { notFound } from "next/navigation";

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Blog3 from "@/components/blog/Blog3";
import PackageCard from "@/components/catalog/PackageCard";

import { site } from "@/data/catalog";
import { img } from "@/data/catalog/_helpers";
import {
  allTokens,
  buildHref,
  findByToken,
  getCoursesByAdventure,
  getPostsByAdventure,
} from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return allTokens("adventure").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) return {};

  return pageMeta({
    title: `Learn ${adventure.name}`,
    description: `${adventure.name} courses with Greedy Adventures.`,
    path: `/learn/${adventure.slug}-a${adventure.id}`,
    image: `/img/adventures/${adventure.slug}-hero-1200.jpg`,
  });
}

const LearnAdventure = async (props) => {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) notFound();

  const courses = getCoursesByAdventure(adventure.id);
  const guides = getPostsByAdventure(adventure.id)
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
      <SiteHeader />

      {/* The adventure's own photograph, same treatment as its /adventures page.
          This was the last route still writing its own hero markup, which is
          precisely how the six openings this component was built to unify drift
          apart again — it kept the crumb inside the image and the old bottom-
          anchored copy while every other page moved to the immersive opening. */}
      <PageHero
        title={`Learn ${adventure.name}`}
        subtitle={
          courses.length > 0
            ? `${courses.length} ${courses.length === 1 ? "course" : "courses"} — ${adventure.tagline}`
            : adventure.tagline
        }
        image={`/img/adventures/${adventure.slug}-hero`}
        variant="adventure"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: adventure.name },
        ]}
      />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          {courses.length > 0 ? (
            <div className="row y-gap-30">
              {courses.map((course) => (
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
          ) : (
            /* Empty state. The illustration is per adventure — see
               public/img/empty-states/ and docs/image-prompts.md. */
            <div className="row justify-center text-center">
              <div className="col-lg-6">
                <img
                  src={`/img/empty-states/${adventure.slug}.jpg`}
                  alt=""
                  className="mb-30 rounded-4"
                  style={{ maxWidth: "420px", width: "100%" }}
                />
                <h3 className="detailSection__title mb-0">
                  {adventure.name} courses are not open yet
                </h3>
                <p className="text-15 text-light-1 mt-10">
                  {adventure.description}
                </p>
                <a
                  href={waLink({ product: `${adventure.name} courses`, kind: "coming_soon" })}
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-20"
                >
                  {site.booking.notify_cta_label}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {guides.length > 0 && (
        <section className="layout-pt-md layout-pb-lg border-top-light">
          <div className="container">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">Start with a guide</h2>
              <p className="sectionTitle__text mt-5 sm:mt-0">
                What the courses involve, and what they cost
              </p>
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

export default LearnAdventure;
