/* =============================================================================
 * ⚠ DO NOT EDIT BLOG CONTENT IN THIS FILE
 * =============================================================================
 * The articles moved to data/catalog/blogPosts.js, which is now the single
 * place blog content lives. Edit titles, categories, order or article text
 * there and it updates everywhere on the site.
 *
 * This file only survives as an adapter. The blog components written for the
 * template expect the old field names (img, details, tag, delayAnimation), so
 * this translates the catalog into that shape. That means every existing blog
 * page — the index, the article page, the sidebar, related posts and the
 * homepage strip — picks up edits made in blogPosts.js immediately, with no
 * component changes needed.
 *
 * Once those components are rewritten to read the catalog directly, this file
 * can be deleted.
 * ========================================================================== */

import blogPosts from "./catalog/blogPosts";
import { img, STATUS } from "./catalog/_helpers";

const blogs = blogPosts
  .filter((post) => post.status === STATUS.ACTIVE)
  .sort((a, b) => (a.sort_order ?? a.id) - (b.sort_order ?? b.id))
  .map((post, index) => ({
    id: post.id,
    img: img(post.cover_image?.file),
    title: post.title,
    date: post.display_date,
    // Stagger for the fade-in animation. Purely visual, so it is worked out
    // here rather than being stored with the content.
    delayAnimation: String((index % 4) * 100),
    details: post.excerpt,
    tag: post.category,
    tags: post.tags,
    slug: post.slug,
    // The clean URL from the client's plan, so the template's own blog
    // components link to /blog/<slug>-b<id> rather than /blog-details/<id>.
    href: `/blog/${post.slug}-b${post.id}`,
    content: post.content,
  }));

export default blogs;
