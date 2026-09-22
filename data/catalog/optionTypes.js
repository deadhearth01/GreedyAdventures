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
 * PACKAGE TIERS  —  ECO, DELUXE, VIP, defined once
 * =============================================================================
 * A tier is the shape of an offer, not an offer. "DELUXE" means the same thing
 * at every dropzone: the jump, plus video and photos. What it costs and how
 * long it takes belong to the product, not here.
 *
 * WHY THIS TABLE EXISTS
 *   These three were spelled out again inside every package row. Three rows
 *   per dropzone, and the wording drifted between them — the same tier
 *   described three different ways on three pages. Naming a tier once means a
 *   new dropzone inherits it rather than retyping it.
 *
 * HOW A PRODUCT JOINS ONE
 *   experiences.option_type_id .. which tier this row is
 *   experiences.option_group .... the products that are tiers of one another,
 *                                 so the booking bar can offer all three
 *
 * INHERITANCE
 *   default_included_json is what the tier carries by default. A product that
 *   differs fills its own included_json and that wins outright — there is no
 *   merging of the two lists, because a half-inherited list is impossible to
 *   reason about when it is wrong.
 * ========================================================================== */

const rows = [
  {
    id: 1,
    slug: "eco",
    name: "ECO",
    tagline: "The jump, nothing else",
    sort_order: 0,
    default_included_json: [
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Certificate of completion"
    ],
    icon: "parachute"
  },
  {
    id: 2,
    slug: "deluxe",
    name: "DELUXE",
    tagline: "Video and photos included",
    sort_order: 1,
    default_included_json: [
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion"
    ],
    icon: "camera"
  },
  {
    id: 3,
    slug: "vip",
    name: "VIP",
    tagline: "Personal cameraman and edited film",
    sort_order: 2,
    default_included_json: [
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Personal cameraman with cinematic angles",
      "Professionally edited video and high-resolution photos",
      "Certificate of completion"
    ],
    icon: "videoCam"
  }
];

export default rows;
