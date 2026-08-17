import Link from "next/link";

/* -----------------------------------------------------------------------------
 * More guides, at the foot of an article.
 *
 * TWO THINGS WERE WRONG WITH THIS
 *
 * It read `data/blogs` — the template's demo posts — and it took no props, so
 * every article showed the same four items and none of them were related to
 * anything. "Related guides" was a heading over a fixed list.
 *
 * And it was its own card: a bordered, shadowed box with the image inset, which
 * is not how any other card on the site looks. Because each card sized to its
 * own title, a row of four sat at four different heights.
 *
 * It uses the same `postCard` markup as the blog index now, so the two rows of
 * cards a reader sees on the way in and on the way out are the same object.
 * -------------------------------------------------------------------------- */

const RelatedBlog = ({ posts = [] }) => {
  if (!posts.length) return null;

  return (
    <div className="blogGrid">
      {posts.map((post) => (
        <article className="postCard" key={post.href}>
          <Link href={post.href} className="postCard__link">
            <div className="postCard__media">
              <img
                src={post.cover_image?.file}
                alt={post.cover_image?.alt || ""}
                loading="lazy"
              />
              {post.category && (
                <span className="postCard__category">{post.category}</span>
              )}
            </div>

            <div className="postCard__body">
              <div className="postCard__meta">
                <span>{post.display_date}</span>
              </div>
              <h3 className="postCard__title">{post.title}</h3>
              <span className="postCard__more">
                Read the guide
                <i className="icon-arrow-top-right" />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default RelatedBlog;
