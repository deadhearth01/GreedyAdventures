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
import ArticleShare from "@/components/blog/ArticleShare";
import ArticleToc from "@/components/blog/ArticleToc";
import RelatedBlog from "@/components/blog/blog-details/RelatedBlog";

import { site } from "@/data/catalog";
import { team } from "@/data/catalog/pages";
import { img } from "@/data/catalog/_helpers";
import {
  allTokens,
  buildBookHref,
  buildHref,
  findByToken,
  getAdventure,
  getBlogPosts,
} from "@/lib/catalog";
import JsonLd from "@/components/common/JsonLd";
import { prepareArticle, readingMinutes } from "@/lib/article";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { blogFilterHref } from "@/lib/blogFilters";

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

  /* Ids on the headings for the contents rail, and the leading repeat of the
     title taken off the front. See lib/article. */
  const { html: body, headings } = prepareArticle(post.content, post.title);
  const minutes = readingMinutes(post.content);

  /* The article's own adventure, so the one link out of the rail goes to the
     thing the article is about rather than to a generic listing. */
  const adventure = post.adventure_id ? getAdventure(post.adventure_id) : null;
  const bookHref = adventure ? buildBookHref(adventure) : "/book";

  /* The byline. There is no per-article author field in the CMS, and inventing
     one would be inventing a person — so it is the founder, from the same team
     list the about page reads, with the same portrait. When the client wants
     per-article bylines the field goes on blog_posts and this falls back to
     him. */
  const author = team.find((member) => /founder/i.test(member.role)) || team[0];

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

      {/* A PLAIN OPENING, NOT A PHOTOGRAPH WITH THE TITLE ON IT.
          The cover used to run full-bleed with the headline over it. On a
          10,000-word guide that gives you a poster where you wanted the first
          sentence: the photograph took a whole screen, the headline sat on a
          busy sky and the article proper started below the fold.

          The opening is now the chip, the headline and the standfirst on white
          — the arrangement in the reference the client sent — and the cover
          photograph is the first thing in the article column, where it
          illustrates the piece rather than decorating the page. */}
      <article className="articlePage">
        <div className="container">
          {/* One width for the opening and the two columns under it, centred in
              the container — see .articleShell. Without a shared wrapper the
              headline and the rail drift apart the first time either track
              changes. */}
          <div className="articleShell">
          <header className="articleHead">
            <nav className="articleHead__crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="articleHead__sep">&rsaquo;</span>
              <Link href="/blog">Guides</Link>
            </nav>

            {post.category && (
              <Link href={blogFilterHref({ category: post.category })} className="articleHead__chip">{post.category}</Link>
            )}

            <h1 className="articleHead__title">{post.title}</h1>

            {/* The excerpt as a standfirst — the paragraph a magazine sets
                larger under the headline to tell you whether to read on. It
                was only being used as card text, which wastes an editor's
                summary. */}
            {post.excerpt && (
              <p className="articleStandfirst">{post.excerpt}</p>
            )}
          </header>

          {/* THE RAIL, THEN THE ARTICLE.
              The rail is first in source order as well as on screen: author,
              date, contents, share, and one route on. It sticks, so the map of
              a long guide is still beside you four screens down. Below 992px
              the grid collapses and it stays above the article, which is where
              a contents list is useful — before you start reading rather than
              after you have finished.

              The prose keeps its own measure inside its column. A ~75
              character line is the readable width whatever the grid around it
              is doing. */}
          <div className="articleLayout">
            <aside className="articleLayout__rail">
              <div className="articleRail">
                <div className="articleRail__block">
                  <h2 className="articleRail__label">Author</h2>
                  <div className="articleRail__author">
                    <img
                      src={img(author.image?.file, "square")}
                      alt=""
                      className="articleRail__avatar"
                      width="32"
                      height="32"
                      loading="lazy"
                    />
                    <span className="articleRail__authorName">
                      {author.name}
                    </span>
                  </div>
                </div>

                <div className="articleRail__block">
                  <h2 className="articleRail__label">Date</h2>
                  <div className="articleRail__authorMeta">
                    {post.display_date} · {minutes} min read
                  </div>
                </div>

                <ArticleToc headings={headings} />

                <ArticleShare title={post.title} />

                {/* One route on, and it is the one the article is about — the
                    adventure it was filed against — rather than a generic
                    "book now". */}
                <Link
                  href={bookHref}
                  className="button h-50 px-24 -dark-1 bg-blue-1 text-white articleRail__cta"
                >
                  {adventure ? `See ${adventure.name.toLowerCase()} trips` : "See what is running"}
                  <i className="icon-arrow-top-right ml-10" />
                </Link>
              </div>
            </aside>

            <div className="articleLayout__body">
              <img
                src={img(post.cover_image?.file)}
                alt={post.cover_image?.alt || ""}
                className="articleCover"
                fetchPriority="high"
              />

              {/* `content` is first-party article HTML committed to the repo
                  (exported from the client's CMS), not user input, so it is
                  rendered as-is. */}
              <div
                className="articleBody blog-content"
                dangerouslySetInnerHTML={{ __html: body }}
              />

              {post.tags?.length > 0 && (
                <div className="articleTags">
                  <h2 className="articleRail__label">Filed under</h2>
                  <div className="articleTags__row">
                    {post.tags.map((tag) => (
                      <Link key={tag} href={blogFilterHref({ tag })} className="articleTags__tag">
                        {tag.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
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
