/* =============================================================================
 * REVIEWS
 * =============================================================================
 * Mirrors the client's `reviews` table, including its polymorphic shape: one
 * table holds reviews for every kind of product, and `product_type` says which.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage "Customer reviews" ..... the testimonial carousel
 *   Experience / course / trip pages  the reviews block and the star rating
 *   Every product card .............. the star rating and the "(n reviews)"
 *                                     count are counted from this file
 *
 * WHY THE COUNTS CHANGED
 *   The old data had a `numberOfReviews` typed onto each package — "3014
 *   reviews" next to four visible testimonials. Ratings and counts are now
 *   derived from the rows below, so what the page claims and what it shows are
 *   the same thing.
 *
 * HOW A REVIEW ATTACHES TO A PRODUCT
 *   product_type is one of: "experience" | "course" | "group_trip" | "shop_product"
 *   product_id is that item's id in its own file.
 *   So { product_type: "course", product_id: 1 } is a review of the AFF course.
 *
 * STATUS
 *   "approved" shows on the site. "pending" is held back. There is no review
 *   submission form — that needs a backend — so new reviews are added here by
 *   hand, with the customer's permission.
 * ========================================================================== */

const reviews = [
  {
    id: 1,
    product_type: "experience",
    product_id: 1, // Sea View VIP

    user_name: "Ananya R.",
    user_avatar: "/img/client/avatar/1.jpg",
    user_context: "Tandem · Pattaya, Thailand",

    rating: 5,
    title: "Safe from the first briefing",
    comment:
      "The team made me feel safe from the first briefing. The exit was pure magic — I have never felt more alive than in those sixty seconds.",

    status: "approved",
    created_at: "2026-01-12",
  },

  {
    id: 2,
    product_type: "course",
    product_id: 2, // A-Licence

    user_name: "Vikram S.",
    user_avatar: "/img/client/avatar/2.jpg",
    user_context: "AFF graduate · A-License",

    rating: 5,
    title: "Walked out with a licence",
    comment:
      "I did my AFF course here and walked out with a licence. The coaching was patient, properly professional and genuinely fun the whole way.",

    status: "approved",
    created_at: "2026-01-29",
  },

  {
    id: 3,
    product_type: "experience",
    product_id: 4, // Group Adventure

    user_name: "Meera T.",
    user_avatar: "/img/client/avatar/3.jpg",
    user_context: "Group jump · Dubai",

    rating: 5,
    title: "Flawless organisation",
    comment:
      "Booked a group jump for my brother's stag. Flawless organisation, zero waiting around, and photos the eight of us still cannot stop looking at.",

    status: "approved",
    created_at: "2026-02-16",
  },

  {
    id: 4,
    product_type: "experience",
    product_id: 5, // Skydive Dubai

    user_name: "Rohan K.",
    user_avatar: "/img/client/avatar/4.jpg",
    user_context: "Tandem · Palm Dropzone",

    rating: 5,
    title: "First-timer nerves gone in minutes",
    comment:
      "First-timer nerves gone within minutes. The instructors are calm pros, the gear checks were thorough, and the coastline from 13,000 ft was unreal.",

    status: "approved",
    created_at: "2026-03-02",
  },

  /* ---------------------------------------------------------------------------
   * TODO (client): four reviews is thin for a site that sells seven products.
   * Send over real customer feedback — with names, permission and ideally the
   * package they booked — and it goes in here. Do not invent reviews; a fake
   * testimonial on a live site is a real problem, not a placeholder.
   * ------------------------------------------------------------------------ */
];

export default reviews;
