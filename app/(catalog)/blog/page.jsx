/* /blog — the index.
 *
 * Was rendering the template's demo posts from `data/blogs`, so the real
 * articles in the catalogue never appeared and publishing one changed nothing.
 * It reads the catalogue now, and the hero gives the page something to open on
 * besides a heading — see components/blog/BlogIndex for the arrangement.
 */

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BlogIndex from "@/components/blog/BlogIndex";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { buildHref, getBlogPosts } from "@/lib/catalog";

const heading = pageHeadings.blog;

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description:
    "Guides, costs and destination breakdowns from the Greedy Adventures instructors.",
};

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
      <div className="header-margin" />
      <SiteHeader />

      {/* The hero. A blog that opens on a centred heading and a row of cards
          looks like a list of files; a page about jumping out of aircraft can
          afford to show one. The picture is shot from the door rather than from
          a drone, because these are guides by people who sit there. */}
      <section className="blogHero">
        <picture>
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet="/img/blog/hero-sm.webp"
          />
          <source media="(max-width: 767px)" srcSet="/img/blog/hero-sm.jpg" />
          <source type="image/webp" srcSet="/img/blog/hero.webp" />
          <img
            src="/img/blog/hero.jpg"
            alt=""
            className="blogHero__image"
            /* The one image on the page worth blocking for — it is the whole
               first screen. */
            fetchPriority="high"
          />
        </picture>

        <div className="blogHero__scrim" />

        <div className="container">
          <div className="blogHero__copy">
            <h1 className="blogHero__title">{heading.title}</h1>
            <p className="blogHero__subtitle">{heading.subtitle}</p>
          </div>
        </div>
      </section>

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
