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
import { Suspense } from "react";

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
  image: "/img/editorial/blog-journal.webp",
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

      {/* PageHero applies the Field Notes artwork and responsive composition. */}
      <PageHero
        title={heading.title}
        subtitle={heading.subtitle}
        image="/img/blog/hero"
        imageSm="/img/blog/hero-sm"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
      />

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <Suspense fallback={<p role="status">Loading articles…</p>}>
            <BlogIndex posts={posts} />
          </Suspense>
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default BlogIndexPage;
