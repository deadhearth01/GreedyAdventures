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
        >
          <i className={`${item.icon} text-14`} />
        </a>
      ))}
  </>
);

export default Social;
