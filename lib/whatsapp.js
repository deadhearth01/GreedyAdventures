/* =============================================================================
 * WHATSAPP LINKS
 * =============================================================================
 * There is no cart or payment gateway in this build, so every "Book", "Order"
 * and "Notify me" button opens WhatsApp with the message already written.
 *
 * The number and the message wording both live in data/catalog/site.js, so
 * changing the phone number is a one-line edit that updates every button on
 * the site at once. Before this, the number was typed into three separate
 * components by hand.
 *
 *   waLink()                                  → a plain "I have a question"
 *   waLink({ product, price, kind })           → prefilled with what they want
 * ========================================================================== */

import { site } from "@/data/catalog";

/**
 * Build a wa.me link.
 *
 * @param {object}  options
 * @param {string}  options.product  What they are asking about, e.g. a title.
 * @param {string}  options.price    Already formatted, e.g. "฿14,000".
 * @param {string}  options.kind     Which message template to use — one of the
 *                                   keys in site.booking.message_templates:
 *                                   experience | course | group_trip |
 *                                   shop_product | coming_soon | general
 */
export function waLink({ product = "", price = "", kind = "general" } = {}) {
  const templates = site.booking.message_templates;
  const template = templates[kind] || templates.general;

  const text = template
    .replace("{product}", product)
    .replace(" ({price})", price ? ` (${price})` : "")
    .replace("{price}", price);

  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** mailto: link, for the footer and the contact page. */
export function mailLink(subject = "") {
  const address = site.contact.email;
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}

/**
 * Menus and page content write `href: "whatsapp"` when a button should open a
 * chat rather than go to a page. This turns that into a real URL and leaves
 * every other href untouched.
 */
export function resolveHref(href, context = {}) {
  if (href === "whatsapp") return waLink(context);
  if (href === "email") return mailLink(context.product);
  return href || "/";
}

/** True for links that leave the site and therefore need target="_blank". */
export const isExternal = (href = "") =>
  href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
