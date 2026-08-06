/* =============================================================================
 * SITE SETTINGS  —  the things that appear on every single page
 * =============================================================================
 * Brand, contact details, social links and the legal footer. Change something
 * here and it changes everywhere on the site at once.
 *
 * THE CONTACT NUMBER IS THE IMPORTANT ONE
 *   `contact.whatsapp` is used by every "Book on WhatsApp", "Order on WhatsApp"
 *   and "Notify me" button on the site — dozens of places. It is written here
 *   once so it can never fall out of sync.
 *
 *   Write it in full international format with no spaces, +, or dashes:
 *     "919535768554"  (91 = India, then the number)
 * ========================================================================== */

const site = {
  /* --- Brand ------------------------------------------------------------- */
  brand: {
    name: "Greedy Adventures",
    // Shown after the page title in the browser tab: "About | Greedy Adventures"
    title_suffix: "Greedy Adventures",
    tagline: "Skydiving experiences, courses and adventure trips",
    // Default description for pages that do not set their own.
    description:
      "Tandem skydives, AFF and A-Licence courses, group jumps and adventure trips across Thailand, Nepal, Dubai and India.",

    // Header uses the dark logo, the blue footer uses the light one.
    logo_dark: "/img/general/logo-dark.svg",
    logo_light: "/img/general/logo-light.svg",
  },

  /* --- Contact ----------------------------------------------------------- */
  contact: {
    // International format, digits only. Powers every WhatsApp button.
    whatsapp: "919535768554",
    // How the number is written when it is displayed rather than linked.
    phone_display: "+91 95357 68554",

    email: "hello@greedyadventures.com",

    // Shown in the footer and on the contact page.
    address_lines: ["Pattaya, Chonburi", "Thailand"],

    // Shown next to the phone number in the footer.
    hours: "We reply on WhatsApp, usually within the hour",
  },

  /* --- Social ------------------------------------------------------------
   * `icon` must be one of the theme's icon classes: icon-facebook,
   * icon-instagram, icon-twitter, icon-linkedin.
   * Delete a row to remove that icon from the header and footer.
   * -------------------------------------------------------------------- */
  social: [
    { id: 1, name: "Instagram", icon: "icon-instagram", url: "https://instagram.com/greedy_adventures" },
    { id: 2, name: "Facebook", icon: "icon-facebook", url: "https://facebook.com/greedyadventures" },
    { id: 3, name: "Twitter", icon: "icon-twitter", url: "https://twitter.com/greedyadventure" },
    { id: 4, name: "LinkedIn", icon: "icon-linkedin", url: "https://www.linkedin.com/company/greedy-adventures" },
  ],
  // TODO (client): these four URLs were already in the site and have not been
  // checked. Confirm each one resolves to a real profile — a social icon that
  // leads nowhere is worse than no icon. Delete a row to remove that icon.

  /* --- Booking behaviour -------------------------------------------------
   * There is no cart or payment gateway in this build, so every booking and
   * every order goes to WhatsApp with the details already filled in. These are
   * the templates for those messages. {product} and {price} are replaced with
   * the real values when the button is clicked.
   * -------------------------------------------------------------------- */
  booking: {
    // Wording on the main call-to-action buttons.
    primary_cta_label: "Book on WhatsApp",
    secondary_cta_label: "Ask a question",
    shop_cta_label: "Order on WhatsApp",
    notify_cta_label: "Notify me when it launches",

    // Prefilled WhatsApp messages.
    message_templates: {
      experience: "Hi Greedy Adventures — I'd like to book {product} ({price}). What dates are available?",
      course: "Hi Greedy Adventures — I'm interested in {product} ({price}). Can you tell me more?",
      group_trip: "Hi Greedy Adventures — I'd like a spot on {product} ({price}). Which departures are open?",
      shop_product: "Hi Greedy Adventures — I'd like to order {product} ({price}). Is it in stock?",
      coming_soon: "Hi Greedy Adventures — let me know when {product} launches.",
      general: "Hi Greedy Adventures — I have a question.",
    },

    // Reassurance line printed under booking buttons across the site.
    reassurance: "No advance payment needed — pay at the dropzone on the day.",
  },

  /* --- Display defaults --------------------------------------------------- */
  display: {
    // Shown in the footer bar. Cosmetic only — there is no translation or
    // currency conversion in this build.
    language_label: "English (US)",
    currency_label: "THB",
    // Used when a product somehow has no currency of its own.
    default_currency: "THB",
  },

  /* --- Legal -------------------------------------------------------------- */
  legal: {
    // The year updates itself; this is the part after it.
    copyright_holder: "Greedy Adventures",
    copyright_suffix: "All rights reserved.",
    links: [
      { id: 1, label: "Privacy", href: "/terms" },
      { id: 2, label: "Terms", href: "/terms" },
      { id: 3, label: "Cancellations", href: "/terms" },
    ],
  },
};

export default site;
