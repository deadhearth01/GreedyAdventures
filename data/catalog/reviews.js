/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT.
 *
 * The content lives in content/greedy.sqlite. Open that file in DB Browser for
 * SQLite (free) or TablePlus, edit it, and run `npm run build`; this file is
 * rewritten from it every time.
 *
 * Editing this file directly will work until the next build, and then the
 * change will vanish.
 * -------------------------------------------------------------------------- */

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

const rows = [
  {
    id: 1,
    product_type: "experience",
    product_id: 1,
    user_name: "Ananya R.",
    user_avatar: "/img/client/avatar/1.jpg",
    user_context: "Tandem · Pattaya, Thailand",
    rating: 5,
    title: "Safe from the first briefing",
    comment: "The team made me feel safe from the first briefing. The exit was pure magic — I have never felt more alive than in those sixty seconds.",
    status: "approved",
    created_at: "2026-01-12"
  },
  {
    id: 2,
    product_type: "course",
    product_id: 2,
    user_name: "Vikram S.",
    user_avatar: "/img/client/avatar/2.jpg",
    user_context: "AFF graduate · A-License",
    rating: 5,
    title: "Walked out with a licence",
    comment: "I did my AFF course here and walked out with a licence. The coaching was patient, properly professional and genuinely fun the whole way.",
    status: "approved",
    created_at: "2026-01-29"
  },
  {
    id: 3,
    product_type: "experience",
    product_id: 4,
    user_name: "Meera T.",
    user_avatar: "/img/client/avatar/3.jpg",
    user_context: "Group jump · Dubai",
    rating: 5,
    title: "Flawless organisation",
    comment: "Booked a group jump for my brother's stag. Flawless organisation, zero waiting around, and photos the eight of us still cannot stop looking at.",
    status: "approved",
    created_at: "2026-02-16"
  },
  {
    id: 4,
    product_type: "experience",
    product_id: 5,
    user_name: "Rohan K.",
    user_avatar: "/img/client/avatar/4.jpg",
    user_context: "Tandem · Palm Dropzone",
    rating: 5,
    title: "First-timer nerves gone in minutes",
    comment: "First-timer nerves gone within minutes. The instructors are calm pros, the gear checks were thorough, and the coastline from 13,000 ft was unreal.",
    status: "approved",
    created_at: "2026-03-02"
  },
  {
    id: 5,
    product_type: "experience",
    product_id: 2,
    user_name: "Daniel O.",
    user_avatar: "/img/client/avatar/1.jpg",
    user_context: "Tandem · Pattaya, Thailand",
    rating: 5,
    title: "Worth every baht for the video",
    comment: "Went for the Deluxe because I wanted the footage, and I have watched it more times than I will admit. The instructor talked me through everything on the climb.",
    status: "approved",
    created_at: "2026-03-18"
  },
  {
    id: 6,
    product_type: "course",
    product_id: 1,
    user_name: "Sneha M.",
    user_avatar: "/img/client/avatar/2.jpg",
    user_context: "AFF student · Level 5",
    rating: 5,
    title: "They let you repeat a level without fuss",
    comment: "I needed to repeat level three and nobody made me feel bad about it. The debrief video after every jump is what actually made it click.",
    status: "approved",
    created_at: "2026-03-24"
  },
  {
    id: 7,
    product_type: "experience",
    product_id: 3,
    user_name: "James W.",
    user_avatar: "/img/client/avatar/3.jpg",
    user_context: "Tandem · Pattaya, Thailand",
    rating: 4,
    title: "Booked the Eco and added photos on the day",
    comment: "Went for the cheapest option to see if I would even like it, then paid for photos at the dropzone once I knew I would. Straightforward, no pressure either way.",
    status: "approved",
    created_at: "2026-04-02"
  },
  {
    id: 8,
    product_type: "experience",
    product_id: 6,
    user_name: "Priya N.",
    user_avatar: "/img/client/avatar/4.jpg",
    user_context: "Tandem · Pokhara, Nepal",
    rating: 5,
    title: "The Himalayas on the horizon",
    comment: "Jumping with the Himalayas on the horizon is something I will talk about for the rest of my life. Booking over WhatsApp took two messages.",
    status: "approved",
    created_at: "2026-04-11"
  },
  {
    id: 9,
    product_type: "course",
    product_id: 3,
    user_name: "Arjun P.",
    user_avatar: "/img/client/avatar/5.jpg",
    user_context: "Coach jumps · Pattaya",
    rating: 5,
    title: "Fixed a body position problem in two jumps",
    comment: "I had been fighting the same instability for months. Two coach jumps and a video debrief sorted it. Should have done this a year ago.",
    status: "approved",
    created_at: "2026-04-20"
  },
  {
    id: 10,
    product_type: "experience",
    product_id: 5,
    user_name: "Layla H.",
    user_avatar: "/img/client/avatar/1.jpg",
    user_context: "Tandem · Palm Dropzone, Dubai",
    rating: 5,
    title: "The Palm from 13,000 ft",
    comment: "Greedy got me a slot two days after I messaged, in peak season. Exiting straight over the Palm is exactly as ridiculous as it looks in the photos.",
    status: "approved",
    created_at: "2026-05-03"
  },
  {
    id: 11,
    product_type: "experience",
    product_id: 8,
    user_name: "Tenzin D.",
    user_avatar: "/img/client/avatar/2.jpg",
    user_context: "Paragliding · Sarangkot, Pokhara",
    rating: 5,
    title: "Half an hour above the lake",
    comment: "The thermals were working so my pilot kept us up for nearly thirty-five minutes. Landing beside the lake with the Annapurnas behind us was unreal.",
    status: "approved",
    created_at: "2026-05-14"
  },
  {
    id: 12,
    product_type: "course",
    product_id: 8,
    user_name: "Marco B.",
    user_avatar: "/img/client/avatar/3.jpg",
    user_context: "PADI Open Water · Koh Tao",
    rating: 5,
    title: "Certified in three days",
    comment: "Did the theory on the plane over, three days in the water and walked away certified. The instructor had four of us and still had time for everyone.",
    status: "approved",
    created_at: "2026-05-27"
  },
  {
    id: 13,
    product_type: "experience",
    product_id: 4,
    user_name: "Ella F.",
    user_avatar: "/img/client/avatar/4.jpg",
    user_context: "Group jump · Pattaya",
    rating: 5,
    title: "Eleven of us on one load",
    comment: "Company offsite, eleven people, most of whom had never jumped. They blocked a load so we all went together and nobody stood around waiting.",
    status: "approved",
    created_at: "2026-06-08"
  },
  {
    id: 14,
    product_type: "experience",
    product_id: 7,
    user_name: "Karan V.",
    user_avatar: "/img/client/avatar/5.jpg",
    user_context: "Consulting call",
    rating: 5,
    title: "Saved me from booking the wrong course",
    comment: "I was about to book a licence course in the wrong country for my budget. Forty-five minutes on a call and a written plan afterwards changed the whole thing.",
    status: "approved",
    created_at: "2026-06-19"
  }
];

export default rows;
