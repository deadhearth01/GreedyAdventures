"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { blogFilterHref, matchesBlogFilters, normalizeBlogTerm } from "@/lib/blogFilters";

import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * THE BLOG INDEX
 *
 * WHAT WAS WRONG WITH IT
 *
 * It was rendering `data/blogs` — the template's demo posts — not the seven real
 * articles in the catalogue. So the page you saw was never the page the CMS
 * described, and publishing an article changed nothing. Its filter pills were
 * hardcoded to skydiving too (`aff-course`, `tandem-skydiving`, `wingsuiting`),
 * which would have been wrong the first time anyone wrote about diving.
 *
 * Everything below reads the catalogue, and the filters are built from the
 * categories that actually exist.
 *
 * HOW IT IS ARRANGED, AND WHY
 *
 * A flat grid of seven equal cards says every article is equally worth reading,
 * which is never true and leaves the reader to pick at random. So:
 *
 *   1. One lead article, large, with its excerpt. The editor's pick — this is
 *      what a magazine puts on the cover, and it gives the eye somewhere to
 *      land before it starts scanning.
 *   2. The rest in a grid, ordered newest first.
 *
 * Category is on the card rather than only in the filter bar, because most
 * people never touch a filter — they scan for the word that matches what they
 * came for. Reading time is there for the same reason: it is the single most
 * useful thing you can tell someone deciding whether to start an article.
 * -------------------------------------------------------------------------- */

/* Roughly 200 words a minute over the rendered text, which is the figure most
   reading-time estimates use. Derived rather than stored so it can never drift
   out of step with an edited article. */
const readingMinutes = (html = "") => {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

const PostCard = ({ post, lead = false }) => (
  <article className={`postCard ${lead ? "postCard--lead" : ""}`}>
    <Link href={post.href} className="postCard__link">
      <div className="postCard__media">
        <img
          src={post.cover_image?.file}
          alt={post.cover_image?.alt || ""}
          loading={lead ? "eager" : "lazy"}
        />
        {post.category && <span className="postCard__category">{post.category}</span>}
      </div>

      <div className="postCard__body">
        <div className="postCard__meta">
          <span>{post.display_date}</span>
          <span className="postCard__dot">·</span>
          <span>{readingMinutes(post.content)} min read</span>
        </div>

        <h3 className="postCard__title">{post.title}</h3>

        {/* The excerpt earns its space on the lead card, where there is room to
            read it. On a grid card it would push the title into a third line
            and make every card a different height. */}
        {lead && post.excerpt && <p className="postCard__excerpt">{post.excerpt}</p>}

        <span className="postCard__more">
          Read the guide
          <i className="icon-arrow-top-right" />
        </span>
      </div>
    </Link>
  </article>
);

const BlogIndex = ({ posts = [] }) => {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const tag = searchParams.get("tag") || "";

  /* Built from the posts themselves. A hardcoded list goes stale silently — it
     keeps offering a filter for a category with nothing in it, or misses one
     entirely, and nobody notices because an empty filter looks like an empty
     blog. */
  const categories = useMemo(() => {
    const counts = new Map();
    posts.forEach((post) => {
      if (!post.category) return;
      counts.set(post.category, (counts.get(post.category) || 0) + 1);
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([label, count]) => ({ label, count }));
  }, [posts]);

  const shown = useMemo(
    () => posts.filter((post) => matchesBlogFilters(post, { tag, category })),
    [posts, tag, category]
  );

  if (!posts.length) return null;

  // The lead is the featured post when there is one, otherwise the newest.
  const [lead, ...rest] = shown;

  return (
    <>
      {categories.length > 1 && (
        <nav className="blogFilters" aria-label="Article categories">
          <Link
            href="/blog"
            scroll={false}
            aria-current={!category && !tag ? "page" : undefined}
            className={`blogFilters__pill ${!category && !tag ? "is-active" : ""}`}
          >
            All articles
            <span className="blogFilters__count">{posts.length}</span>
          </Link>

          {categories.map(({ label, count }) => (
            <Link
              key={label}
              href={blogFilterHref({ category: label })}
              scroll={false}
              aria-current={normalizeBlogTerm(category) === normalizeBlogTerm(label) ? "page" : undefined}
              className={`blogFilters__pill ${normalizeBlogTerm(category) === normalizeBlogTerm(label) ? "is-active" : ""}`}
            >
              {label}
              <span className="blogFilters__count">{count}</span>
            </Link>
          ))}
        </nav>
      )}

      {tag && (
        <div className="blogFilters__selection" role="status">
          <p>{shown.length} {shown.length === 1 ? "article" : "articles"} tagged <strong>{tag.replace(/-/g, " ")}</strong></p>
          <Link href={blogFilterHref({ category })} scroll={false}>Clear tag <span aria-hidden="true">×</span></Link>
        </div>
      )}

      {lead && (
        <div className="blogLead">
          <PostCard post={lead} lead />
        </div>
      )}

      {rest.length > 0 && (
        <div className="blogGrid">
          {rest.map((post) => (
            <PostCard key={post.href} post={post} />
          ))}
        </div>
      )}

      {/* Only reachable by filtering, since an empty catalogue returns null
          above — so it speaks to the filter rather than to the blog. */}
      {!shown.length && (
        <div className="blogEmpty">
          <HandIcon name="note" size={34} className="blogEmpty__icon" />
          <p className="blogEmpty__text">No articles match {tag ? `“${tag.replace(/-/g, " ")}”` : category}.</p>
          <Link href="/blog" scroll={false} className="blogEmpty__reset">
            Show all articles
          </Link>
        </div>
      )}
    </>
  );
};

export default BlogIndex;
