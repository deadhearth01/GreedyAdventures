/* -----------------------------------------------------------------------------
 * THE SITEMAP
 *
 * Generated from the catalogue rather than written out, because it has to be
 * complete to be worth having and a hand-written list of ninety URLs is
 * complete exactly once. Adding a course to the sqlite file now adds it here.
 *
 * The template's own demo routes are deliberately absent. They still exist —
 * the client asked for the whole theme to be kept — but /hotel-list-v3 is not
 * this business and should not be offered to a search engine as though it were.
 * That is the entire editorial decision this file encodes: the sitemap is what
 * we are asking to be indexed, not an inventory of what resolves.
 *
 * `priority` is a hint search engines largely ignore now, and it is set here
 * anyway because it costs nothing and it is honest: the booking and learn pages
 * really are the ones that matter most.
 * -------------------------------------------------------------------------- */

import { SITE_URL } from "@/lib/seo";
import {
  getAdventures,
  getBlogPosts,
  getCourses,
  getExperiences,
  getShopProducts,
  getTrips,
  buildHref,
} from "@/lib/catalog";

const url = (path, priority, changeFrequency = "weekly") => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(),
  changeFrequency,
  priority,
});

export default function sitemap() {
  const adventures = getAdventures();

  return [
    url("/", 1),
    url("/book", 0.9),
    url("/learn", 0.9),
    url("/adventure-trips", 0.8),
    url("/adventures", 0.8),
    url("/shop", 0.7),
    url("/blog", 0.7),
    url("/destinations", 0.6),
    url("/about", 0.5, "monthly"),
    url("/contact", 0.5, "monthly"),
    url("/help-center", 0.4, "monthly"),
    url("/become-expert", 0.3, "monthly"),
    url("/privacy", 0.2, "yearly"),
    url("/terms", 0.2, "yearly"),
    url("/cancellations", 0.2, "yearly"),

    ...adventures.map((a) => url(buildHref("adventure", a), 0.8)),
    ...adventures.map((a) => url(`/learn/${a.slug}-a${a.id}`, 0.7)),

    ...getExperiences().map((e) => url(buildHref("experience", e), 0.8)),
    ...getCourses().map((c) => url(buildHref("course", c), 0.8)),
    ...getTrips().map((t) => url(buildHref("group_trip", t), 0.7)),
    ...getShopProducts().map((p) => url(buildHref("shop_product", p), 0.5)),
    ...getBlogPosts().map((p) => url(buildHref("blog_post", p), 0.6, "monthly")),
  ];
}
