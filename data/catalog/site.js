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

const content = {
  brand: {
    name: "Greedy Adventures",
    title_suffix: "Greedy Adventures",
    tagline: "Skydiving, paragliding, diving and snowboarding",
    description: "Tandem skydives and licence courses, paragliding in the Himalaya, diving on Koh Tao and snowboarding in Kashmir — booked on WhatsApp, paid on the day.",
    logo_dark: "/img/general/logo-dark.svg",
    logo_light: "/img/general/logo-light.svg"
  },
  contact: {
    whatsapp: "919535768554",
    phone_display: "+91 95357 68554",
    email: "hello@greedyadventures.com",
    address_lines: [
      "Pattaya, Chonburi",
      "Thailand"
    ],
    hours: "We reply on WhatsApp, usually within the hour"
  },
  booking: {
    primary_cta_label: "Book on WhatsApp",
    secondary_cta_label: "Ask a question",
    shop_cta_label: "Order on WhatsApp",
    notify_cta_label: "Notify me when it launches",
    message_templates: {
      experience: "Hi Greedy Adventures — I'd like to book {product} ({price}). What dates are available?",
      course: "Hi Greedy Adventures — I'm interested in {product} ({price}). Can you tell me more?",
      group_trip: "Hi Greedy Adventures — I'd like a spot on {product} ({price}). Which departures are open?",
      shop_product: "Hi Greedy Adventures — I'd like to order {product} ({price}). Is it in stock?",
      coming_soon: "Hi Greedy Adventures — let me know when {product} launches.",
      general: "Hi Greedy Adventures — I have a question."
    },
    reassurance: "No advance payment needed — you pay on the day."
  },
  display: {
    language_label: "English (US)",
    currency_label: "THB",
    default_currency: "THB"
  },
  legal: {
    copyright_holder: "Greedy Adventures",
    copyright_suffix: "All rights reserved.",
    links: [
      {
        id: 1,
        label: "Privacy",
        href: "/terms"
      },
      {
        id: 2,
        label: "Terms",
        href: "/terms"
      },
      {
        id: 3,
        label: "Cancellations",
        href: "/terms"
      }
    ]
  },
  social: [
    {
      id: 1,
      name: "Instagram",
      icon: "icon-instagram",
      url: "https://instagram.com/greedy_adventures"
    },
    {
      id: 2,
      name: "Facebook",
      icon: "icon-facebook",
      url: "https://facebook.com/greedyadventures"
    },
    {
      id: 3,
      name: "Twitter",
      icon: "icon-twitter",
      url: "https://twitter.com/greedyadventure"
    },
    {
      id: 4,
      name: "LinkedIn",
      icon: "icon-linkedin",
      url: "https://www.linkedin.com/company/greedy-adventures"
    }
  ]
};

export default content;
