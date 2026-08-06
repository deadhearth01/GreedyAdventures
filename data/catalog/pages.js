/* =============================================================================
 * STATIC PAGES  —  About, Contact, Help Centre, Become an Instructor, Terms
 * =============================================================================
 * The written pages that are not products. Every heading, paragraph and button
 * on them is here, so none of that copy is buried inside a component any more.
 *
 * Each page has the same shape:
 *   slug ......... the URL
 *   title ........ the big heading
 *   subtitle ..... the line under it
 *   seo_* ........ browser tab title and search-result description
 *   blocks ....... the sections down the page, in order
 *
 * A block's `type` decides how it is drawn. Reorder blocks by moving them.
 * ========================================================================== */

/* -----------------------------------------------------------------------------
 * THE TEAM — shown on the About page and reused on Become an Instructor.
 * -------------------------------------------------------------------------- */
export const team = [
  { id: 1, name: "Anubhav Agarwal", role: "Founder · Tandem Instructor", image: { file: "instructor-portrait.jpg", alt: "Anubhav Agarwal" } },
  { id: 2, name: "Matt Sinclair", role: "AFF Instructor · USPA", image: { file: "instructor-teaching.jpg", alt: "Matt Sinclair" } },
  { id: 3, name: "Nisha Verma", role: "Camera Flyer", image: { file: "jumper-portrait.jpg", alt: "Nisha Verma" } },
  { id: 4, name: "Somchai P.", role: "Rigger · Safety Check", image: { file: "packing-gear.jpg", alt: "Somchai P." } },
];

/* -----------------------------------------------------------------------------
 * ABOUT
 * -------------------------------------------------------------------------- */
export const about = {
  slug: "about",
  title: "About Greedy Adventures",
  subtitle: "One jump changed everything. Now we run them.",

  seo_title: "About Greedy Adventures",
  seo_description:
    "How Greedy Adventures started, who flies the jumps, and how we run tandems, courses and adventure trips.",

  blocks: [
    {
      id: "story",
      type: "prose_with_image",
      image: { file: "instructor-portrait.jpg", alt: "Instructor at the dropzone" },
      paragraphs: [
        "Greedy Adventures started with one tandem jump and a stubborn idea: that a first skydive should be affordable, properly safe, and organised by people who actually jump. We now run tandem experiences, AFF courses and group adventures across Thailand, Dubai, Nepal, Russia and Australia.",
        "Every jump is flown with USPA-certified instructors and gear that is checked before it leaves the ground. We handle the training, the paperwork and the nerves — you turn up, listen to the briefing, and step out of the door. No advance payment, no hidden extras.",
      ],
    },
    {
      id: "why",
      type: "reasons",
      title: "Why Choose Us",
      // Uses the same three reasons as the homepage, from homepage.js.
      source: "homepage_reasons",
    },
    {
      id: "team",
      type: "team",
      title: "Our Instructors",
      subtitle: "The people you will actually meet at the dropzone",
      source: "team",
    },
    {
      id: "cta",
      type: "cta",
      title: "Come and jump with us",
      subtitle: "Message us your dates and we will hold a slot.",
      primary_cta: { label: "Book on WhatsApp", href: "whatsapp" },
      secondary_cta: { label: "See the packages", href: "/book/skydiving-in-thailand-a1-c1" },
    },
  ],
};

/* -----------------------------------------------------------------------------
 * CONTACT
 * -------------------------------------------------------------------------- */
export const contact = {
  slug: "contact",
  title: "Talk to the crew",
  subtitle: "WhatsApp is fastest. We usually reply within the hour.",

  seo_title: "Contact Greedy Adventures",
  seo_description:
    "Get in touch about a jump, a course or an adventure trip. WhatsApp, email or the contact form.",

  blocks: [
    {
      id: "channels",
      type: "contact_channels",
      title: "How to reach us",
      // The numbers and addresses come from site.js so there is one copy of them.
      channels: [
        { id: 1, kind: "whatsapp", label: "WhatsApp", note: "Fastest — usually answered within the hour" },
        { id: 2, kind: "email", label: "Email", note: "For longer questions and group enquiries" },
        { id: 3, kind: "address", label: "Where we are", note: "Pattaya Dropzone, Thailand" },
      ],
    },
    {
      id: "form",
      type: "contact_form",
      title: "Send a message",
      subtitle: "Tell us what you want to jump and when.",
      // ⚠ There is no backend in this build, so the form cannot post anywhere.
      // With `enabled: false` the page shows the WhatsApp and email options
      // instead of a form that silently loses messages.
      enabled: false,
      fields: [
        { id: "name", label: "Name", type: "text", required: true },
        { id: "email", label: "Email", type: "email", required: true },
        { id: "subject", label: "What is it about?", type: "text", required: false },
        { id: "message", label: "Message", type: "textarea", required: true },
      ],
      submit_label: "Send message",
      // TODO (client): to turn this form on, connect a form service (Formspree,
      // Web3Forms or similar) — a small job, but it is not in this build's scope.
    },
    {
      id: "faq",
      type: "faqs",
      title: "Before you message",
      source: "general_faqs",
      limit: 5,
    },
  ],
};

/* -----------------------------------------------------------------------------
 * HELP CENTRE
 * -------------------------------------------------------------------------- */
export const helpCenter = {
  slug: "help-center",
  title: "Help centre",
  subtitle: "Everything people ask before their first jump.",

  seo_title: "Help Centre — Greedy Adventures",
  seo_description:
    "Booking, safety, requirements, what to bring, courses and cancellations — answered.",

  blocks: [
    { id: "topics", type: "help_topics", source: "help_center_topics" },
    {
      id: "cta",
      type: "cta",
      title: "Still not sure?",
      subtitle: "Ask us directly — no question is too basic.",
      primary_cta: { label: "Ask on WhatsApp", href: "whatsapp" },
    },
  ],
};

/* -----------------------------------------------------------------------------
 * BECOME AN INSTRUCTOR
 * (the template called this page "become-expert"; the URL is unchanged)
 * -------------------------------------------------------------------------- */
export const becomeInstructor = {
  slug: "become-expert",
  title: "Fly with Greedy Adventures",
  subtitle: "For instructors, camera flyers and riggers who want more loads.",

  seo_title: "Work With Us — Greedy Adventures",
  seo_description:
    "Instructor, camera flyer and rigger opportunities with Greedy Adventures across Thailand, Nepal, Dubai and Russia.",

  blocks: [
    {
      id: "pitch",
      type: "reasons_with_image",
      image: { file: "instructor-teaching.jpg", alt: "Instructor briefing a student" },
      reasons: [
        {
          id: 1,
          icon: "/img/featureIcons/1/1.svg",
          title: "Fly with a growing crew",
          text: "We run tandem, AFF and group loads across five countries — there is always a slot to fly.",
        },
        {
          id: 2,
          icon: "/img/featureIcons/1/2.svg",
          title: "Loads all year round",
          text: "Year-round operation in Thailand plus seasonal camps in Nepal, Dubai and Russia.",
        },
        {
          id: 3,
          icon: "/img/featureIcons/1/3.svg",
          title: "Gear and currency support",
          text: "Rig checks, currency jumps and rating renewals handled by our riggers on site.",
        },
      ],
    },
    {
      id: "cta",
      type: "cta",
      title: "Send us your ratings and jump numbers",
      subtitle: "Message us on WhatsApp and we will take it from there.",
      primary_cta: { label: "Get in touch", href: "whatsapp" },
    },
  ],
};

/* -----------------------------------------------------------------------------
 * TERMS
 * -------------------------------------------------------------------------- */
export const terms = {
  slug: "terms",
  title: "Terms, privacy and cancellations",
  subtitle: "The rules, in plain language.",

  seo_title: "Terms & Conditions — Greedy Adventures",
  seo_description:
    "Booking terms, cancellation policy and privacy information for Greedy Adventures.",

  blocks: [
    {
      id: "content",
      type: "prose",
      sections: [
        {
          id: 1,
          heading: "Booking and payment",
          paragraphs: [
            "Slots are held on request and paid for at the dropzone on the day of the jump. No advance payment is taken through this website.",
          ],
        },
        {
          id: 2,
          heading: "Cancellations and weather",
          paragraphs: [
            "Jumps run only in safe conditions. If your load is held for weather you may wait for the next window the same day or move to another date at no cost.",
            "Individual packages carry their own cancellation terms, shown on each package page.",
          ],
        },
        {
          id: 3,
          heading: "Requirements",
          paragraphs: [
            "Jumpers must be 18 or older with valid photo ID. Tandem jumps carry a 100 kg weight limit. Anyone under the influence of alcohol or drugs will not be allowed to jump.",
          ],
        },
        {
          id: 4,
          heading: "Privacy",
          paragraphs: [
            "We collect only what you send us when you get in touch, and we use it to arrange your jump. We do not sell or share it.",
          ],
        },
      ],
      // TODO (client) — the terms and privacy wording here is a plain-language
      // summary written from how the business actually operates. It has not
      // been reviewed by a lawyer. Get it checked before launch, particularly
      // the liability, insurance and data-protection wording.
    },
  ],
};

/* -----------------------------------------------------------------------------
 * 404
 * -------------------------------------------------------------------------- */
export const notFound = {
  title: "That page does not exist",
  subtitle: "The link may be old, or the package may have been renamed.",
  primary_cta: { label: "Back to the homepage", href: "/" },
  secondary_cta: { label: "See all packages", href: "/book/skydiving-in-thailand-a1-c1" },
};

export const pages = { about, contact, helpCenter, becomeInstructor, terms, notFound };

export default pages;
