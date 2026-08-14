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
 * PARTNERS  —  the operators who actually fly the jumps
 * =============================================================================
 * Mirrors the client's `partners` table.
 *
 * Greedy Adventures books slots with the dropzones that run the aircraft and
 * employ the instructors. This table is what makes that relationship explicit
 * on the site rather than implying we own the aircraft.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage section 9 ........... "Trust and support" — partner operator strip
 *   /destinations/pattaya-d1 ..... "Operated by" line
 *   Experience / course pages .... "Operated by" line under the title
 *
 * ⚠ TODO (client) — every `name` below is the facility name we already use in
 *   site copy, not the operator's registered company name, and no logos exist.
 *   Naming a company as a partner is a claim about a commercial relationship,
 *   so nothing here should go live until the client confirms:
 *     · the legal operating company for each dropzone
 *     · written permission to name and badge them
 *     · a logo file for the homepage strip
 *   Until then the homepage strip stays on generic text and `logo` stays null.
 *   (The template's Amazon / AMD / Cisco logos must come off either way.)
 * ========================================================================== */

const rows = [
  {
    id: 1,
    name: "Pattaya Dropzone",
    slug: "pattaya-dropzone",
    destination_id: 1,
    status: "active",
    website: "",
    phone: "",
    email: "",
    address: "Pattaya, Chonburi, Thailand",
    logo: null,
    blurb: "Daily loads over the Gulf of Thailand, USPA-certified instructors."
  },
  {
    id: 2,
    name: "Palm Dropzone",
    slug: "palm-dropzone",
    destination_id: 2,
    status: "active",
    website: "",
    phone: "",
    email: "",
    address: "Palm Jumeirah, Dubai, United Arab Emirates",
    logo: null,
    blurb: "Tandem operation over Palm Jumeirah, limited seasonal slots."
  },
  {
    id: 3,
    name: "Pokhara Dropzone",
    slug: "pokhara-dropzone",
    destination_id: 3,
    status: "active",
    website: "",
    phone: "",
    email: "",
    address: "Pokhara, Gandaki, Nepal",
    logo: null,
    blurb: "Seasonal Himalayan operation with oxygen on the climb."
  },
  {
    id: 4,
    name: "Kolomna Dropzone",
    slug: "kolomna-dropzone",
    destination_id: 4,
    status: "active",
    website: "",
    phone: "",
    email: "",
    address: "Kolomna, Moscow Oblast, Russia",
    logo: null,
    blurb: "High-volume summer operation for licensed jumpers."
  }
];

export default rows;
