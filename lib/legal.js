/* -----------------------------------------------------------------------------
 * The three legal pages, as one list.
 *
 * Terms, privacy and cancellations were a single page until now, and they are
 * still one subject split three ways — somebody reading the cancellation policy
 * is often really looking for the refund line in the terms. Each page shows the
 * other two at the top of its contents list, and this is where that list lives
 * so the three cannot fall out of step with each other.
 *
 * The footer reads its own copy from site.legal in the database. This is the
 * in-page navigation, which is a different job: the footer is how you arrive,
 * this is how you move between them once you are here.
 * -------------------------------------------------------------------------- */

export const LEGAL_PAGES = [
  { label: "Terms", href: "/terms" },
  { label: "Cancellations", href: "/cancellations" },
  { label: "Privacy", href: "/privacy" },
];

export default LEGAL_PAGES;
