/* -----------------------------------------------------------------------------
 * /blog/first-time-skydiving-in-thailand-b1
 *
 * The template's blog-details page, reached by the clean URL from the client's
 * plan and looked up by its ID token rather than a bare number.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { notFound } from "next/navigation";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import DetailsContent from "@/components/blog/blog-details/DetailsContent";
import RelatedBlog from "@/components/blog/blog-details/RelatedBlog";

import { site } from "@/data/catalog";
import { img } from "@/data/catalog/_helpers";
import { allTokens, buildHref, findByToken, getBlogPosts } from "@/lib/catalog";
import JsonLd from "@/components/common/JsonLd";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";

/* Same figure as the index — roughly 200 words a minute over the rendered
   text. Derived rather than stored so an edit cannot leave it lying. */
const readingMinutes = (html = "") => {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

export function generateStaticParams() {
  return allTokens("blog_post").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const post = findByToken(token, "blog_post");
  if (!post) return {};
  return pageMeta({
    title: post.seo_title || post.title,
    description: post.seo_description,
    path: buildHref("blog_post", post),
    image: img(post.cover_image?.file),
    type: "article",
  });
}

const BlogPost = async (props) => {
  const { token } = await props.params;
  const post = findByToken(token, "blog_post");
  if (!post) notFound();

  // DetailsContent expects the template's field names.
  const blog = { ...post, img: img(post.cover_image?.file), date: post.display_date };

  /* Same category first, then anything else, and never this article. The old
     version showed a fixed list of template posts, so "related" was decoration
     — this at least keeps someone reading about the thing they were reading
     about. Three, not four: a row of three reads as a suggestion, a row of four
     reads as the rest of the blog. */
  const others = getBlogPosts()
    .filter((p) => p.id !== post.id)
    .map((p) => ({ ...p, href: buildHref("blog_post", p) }));

  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      {/* The article as data. A guide is the kind of page an answer engine
          quotes from, and BlogPosting is what tells it who wrote this, when,
          and that it is an article rather than a product listing.

          This page writes its own hero rather than using PageHero, so the
          trail is emitted here — the same three crumbs the header renders
          just below, built from the same values. */}
      <JsonLd
        data={[
          articleLd({
            post,
            path: buildHref("blog_post", post),
            image: img(post.cover_image?.file),
          }),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]),
        ]}
      />

      <div className="header-margin" />
      <SiteHeader />

      {/* The article opens on its own cover with the title over it, rather
          than a centred heading above a loose photograph. Two reasons: the
          picture is doing nothing on its own, and a title sitting on it tells
          you immediately that this page is one article rather than a list. */}
      <article className="articlePage">
        <header className="articleHero">
          <img
            src={img(post.cover_image?.file)}
            alt={post.cover_image?.alt || ""}
            className="articleHero__image"
            fetchPriority="high"
          />
          <div className="articleHero__scrim" />

          <div className="container">
            <div className="articleHero__copy">
              <div className="articleHero__crumbs">
                <Link href="/">Home</Link>
                <span className="articleHero__sep">&rsaquo;</span>
                <Link href="/blog">Guides</Link>
              </div>

              {post.category && (
                <span className="articleHero__category">{post.category}</span>
              )}

              <h1 className="articleHero__title">{post.title}</h1>

              <div className="articleHero__meta">
                <span>{post.display_date}</span>
                <span className="articleHero__dot">·</span>
                <span>{readingMinutes(post.content)} min read</span>
              </div>
            </div>
          </div>
        </header>

        {/* The excerpt as a standfirst — the paragraph a magazine sets larger
            under the headline to tell you whether to read on. It was only being
            used as card text, which wastes an editor's summary. */}
        <div className="container">
          {post.excerpt && <p className="articleStandfirst">{post.excerpt}</p>}

          <div className="articleBody">
            <DetailsContent blog={blog} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            {/* Left-aligned, like every other section heading on the site. The
                centred sectionTitle was the last thing on this page still using
                the template's centred treatment. */}
            <h2 className="detailSection__title">Keep reading</h2>
            <RelatedBlog posts={related} />
          </div>
        </section>
      )}

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default BlogPost;
