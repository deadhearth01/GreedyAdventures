/* /blog — the index.
 *
 * Was rendering the template's demo posts from `data/blogs`, so the real
 * articles in the catalogue never appeared and publishing one changed nothing.
 * It reads the catalogue now, and the hero gives the page something to open on
 * besides a heading — see components/blog/BlogIndex for the arrangement.
 */

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BlogIndex from "@/components/blog/BlogIndex";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { buildHref, getBlogPosts } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const heading = pageHeadings.blog;

export const metadata = pageMeta({
  title: heading.title,
  description:
    "Guides, costs and destination breakdowns from the Greedy Adventures instructors.",
  path: "/blog",
  image: "/img/blog/hero-1200.jpg",
});

const BlogIndexPage = () => {
  /* Featured first, then newest. The lead slot on the page is whatever comes
     out on top, so ordering here is the editorial decision — the component
     just renders the first one large. */
  const posts = getBlogPosts()
    .map((post) => ({ ...post, href: buildHref("blog_post", post) }))
    .sort((a, b) => {
      if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
      return new Date(b.published_at) - new Date(a.published_at);
    });

  return (
    <>
      <SiteHeader />

      {/* The hero. A blog that opens on a centred heading and a row of cards
          looks like a list of files; a page about jumping out of aircraft can
          afford to show one. The picture is shot from the door rather than from
          a drone, because these are guides by people who sit there.

          This was hand-written `blogHero` markup until now, which is exactly
          why /blog was one of the two pages with no breadcrumb — the trail is
          rendered by PageHero, so a page opening on its own markup never got
          one. The portrait crop for phones survives the move as `imageSm`. */}
      <PageHero
        title={heading.title}
        subtitle={heading.subtitle}
        image="/img/blog/hero"
        imageSm="/img/blog/hero-sm"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
      />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <BlogIndex posts={posts} />
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default BlogIndexPage;
