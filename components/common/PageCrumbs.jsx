import Link from "next/link";

import JsonLd from "@/components/common/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

/* -----------------------------------------------------------------------------
 * THE BREADCRUMB UNDER A HERO
 *
 * Both hero components render one, and they have to render the same one — the
 * markup and the structured data are built from a single list here so a page
 * can never end up describing one trail to a reader and a different one to a
 * crawler.
 *
 * It sits under the image on white rather than over it. At 13px in translucent
 * white on a photograph it was the least legible thing on the page.
 * -------------------------------------------------------------------------- */

/* A house rather than the word, for the first crumb. The trail reads
   home > section > page, and the first step is the one nobody needs spelled
   out — the glyph says it in a quarter of the width, which is what keeps the
   trail on one line on a 390px screen. */
const HomeGlyph = () => (
  <svg
    className="pageCrumbs__home"
    viewBox="0 0 24 24"
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5.5 9.5V20h13V9.5" />
  </svg>
);

const PageCrumbs = ({ items = [] }) => {
  if (items.length === 0) return null;

  return (
    <>
      <JsonLd data={breadcrumbLd(items)} />

      <nav className="pageCrumbs" aria-label="Breadcrumb">
        <div className="container">
          <ol className="pageCrumbs__list">
            {items.map((crumb, i) => {
              const first = i === 0;
              const label = first ? (
                <>
                  <HomeGlyph />
                  <span className="sr-only">{crumb.label}</span>
                </>
              ) : (
                crumb.label
              );

              return (
                <li className="pageCrumbs__item" key={crumb.href || crumb.label}>
                  {crumb.href ? (
                    <Link className="pageCrumbs__link" href={crumb.href}>
                      {label}
                    </Link>
                  ) : (
                    <span className="pageCrumbs__current" aria-current="page">
                      {label}
                    </span>
                  )}
                  {i < items.length - 1 && (
                    <span className="pageCrumbs__sep" aria-hidden="true">
                      &rsaquo;
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
};

export default PageCrumbs;
