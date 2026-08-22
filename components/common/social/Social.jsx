/* -----------------------------------------------------------------------------
 * Social icons. The list lives in data/catalog/site.js — delete a row there to
 * remove an icon from the header, the mobile drawer and the footer at once.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";

const Social = () => (
  <>
    {site.social
      .filter((item) => item.url)
      .map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          /* An icon link is as tall as its icon — 14px of glyph in a 26px box,
             measured on a phone. socialLink gives it a thumb-sized target
             without changing how it looks. */
          className="socialLink"
        >
          <i className={`${item.icon} text-14`} />
        </a>
      ))}
  </>
);

export default Social;
