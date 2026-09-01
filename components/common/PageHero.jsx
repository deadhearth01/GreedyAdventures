import Link from "next/link";

import JsonLd from "@/components/common/JsonLd";
import { masterWidth, widthsFor } from "@/lib/heroWidths";
import { breadcrumbLd } from "@/lib/seo";

/* -----------------------------------------------------------------------------
 * THE WAY A PAGE OPENS
 *
 * This markup lived inside _ListingPage, so only catalogue pages could use it.
 * Everything else opened however it happened to be written: /contact and /terms
 * had no <h1> at all, /help-center and /become-expert opened on a centred
 * heading in the middle of the page, /about carried the template's own
 * `text-40 md:text-25`, and /destinations announced "Explore Pattaya" over a
 * hardcoded photograph on what is meant to be the index of every dropzone.
 *
 * Six pages, six openings. Nobody asked for that; it is just what happens when
 * the shared thing is not shared. Hence one component, used everywhere.
 *
 * Three more pages have since been folded in — /shop, /blog and /adventures —
 * because each had hand-written hero markup and, as a direct result, no
 * breadcrumb. Every hero on the site is now this component, which is the only
 * way "all pages have a breadcrumb" stays true next month.
 *
 * ---------------------------------------------------------------------------
 * THE IMMERSIVE OPENING (2026-09)
 *
 * The client's reference is weroad.com, and the difference is structural, not
 * decorative. Before, the header sat on white above the photograph: a white
 * bar, then a picture, then the page. The picture was a band inside the layout.
 *
 * Now the photograph starts at the top of the viewport and the header floats on
 * it. That is the whole effect — the page opens on the image rather than on
 * chrome. Three things follow from it, and all three are requirements rather
 * than taste:
 *
 *   1. The header has to be legible over a photograph it does not control. A
 *      dark gradient runs down from the top edge (`__topScrim`) purely so the
 *      nav has a ground. It is heaviest exactly where the bar is and gone by
 *      the time it reaches the title.
 *
 *   2. The header's own colours have to change with it — white type over the
 *      image, dark type once it goes sticky and white again. That is done in
 *      CSS, in header.scss, keyed on `header:has(+ .listingHero--immersive)`.
 *      Which is why the hero must be the header's immediate next sibling, and
 *      why the pages using it no longer render `<div className="header-margin">`
 *      — that spacer is what used to push the page below the bar.
 *
 *   3. The breadcrumb comes out of the hero. Over a photograph, at 13px in
 *      translucent white, it was the least legible thing on the page. It now
 *      sits in its own band under the image on white — which is where the
 *      reference puts it, and where a trail is actually readable.
 *
 * Pages with no photograph keep the plain variant and keep the spacer: there is
 * nothing to be immersive in, and white-on-white is not a design.
 * ---------------------------------------------------------------------------
 *
 * `image` takes either form:
 *   "/img/blog/hero"          an extensionless pair — .webp is offered first,
 *                             .jpg is the fallback. Use this for anything that
 *                             has been through scripts/media/build-artwork.sh.
 *   "/img/client/team.jpg"    a single file, used as-is. The client's own
 *                             photographs are jpg-only until they are exported.
 *
 * `imageSm` is the same, for a crop that survives a phone.
 *
 * `images` is the other shape a hero comes in: several photographs side by
 * side rather than one. Only /adventures uses it, and for a reason particular
 * to that page — its subject is the set of adventures, not any one of them.
 * -------------------------------------------------------------------------- */

const HAS_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;

/* -----------------------------------------------------------------------------
 * RESPONSIVE HERO WIDTHS
 *
 * The masters are 2400px. That is the right file for a 5K display and about
 * forty times more pixels than a 390px phone can show, and this is the one
 * image on the page that blocks first paint — the hero is the LCP element on
 * every page that has one. A phone was downloading 515KB to paint a 390px box.
 *
 * scripts/media/build-hero-widths.sh writes `-720`, `-1200` and `-1800`
 * companions beside each master in both formats. Listing them in a srcset lets
 * the browser choose before it has downloaded anything: it picks from the
 * srcset and `sizes` alone, without waiting for CSS or layout, which is exactly
 * what you want for the element the page is waiting on.
 *
 * `sizes="100vw"` because the hero is full-bleed at every width — no media
 * query needed and none is guessed at.
 *
 * A width is only offered when the file exists, which is decided by the build
 * script (it refuses to upscale) and mirrored here by WIDTHS_FOR. Listing a
 * candidate that 404s is worse than not listing it: the browser may pick it,
 * and then the hero is a blank box.
 * -------------------------------------------------------------------------- */
/* The width list lives in lib/heroWidths because CacheWarmer needs the same
   fact and the two must not drift — see the note in that file. */

/**
 * The .jpg/.webp pair for a path, plus the srcset for each format.
 *
 * `srcSet` is null for anything that has not been through the width script —
 * a one-off illustration, or a file passed with its extension already on it.
 * The <source> then falls back to a plain src, which is what it did before.
 */
const sources = (path) => {
  if (HAS_EXTENSION.test(path)) {
    return { src: path, webp: null, jpgSet: null, webpSet: null };
  }

  const widths = widthsFor(path);
  const set = (ext) =>
    [
      ...widths.map((w) => `${path}-${w}.${ext} ${w}w`),
      /* The master closes the list, at its real width, so a display wide enough
         to want it still gets it — and never gets picked for a slot it cannot
         fill, which is what a hardcoded 2400 here would promise for the
         client's 1350px photographs. */
      `${path}.${ext} ${masterWidth(path)}w`,
    ].join(", ");

  return {
    src: `${path}.jpg`,
    webp: `${path}.webp`,
    jpgSet: set("jpg"),
    webpSet: set("webp"),
  };
};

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

const PageHero = ({
  title,
  subtitle,
  image,
  imageSm,
  images,
  variant,
  breadcrumbs = [],
  /* The first hero on a page is the largest thing the browser will fetch and it
     is above the fold by definition, so it is worth blocking for. A hero that
     is not the page's opening image should pass false. */
  priority = true,
  children,
}) => {
  const collage = Array.isArray(images) && images.length > 0;
  const immersive = collage || Boolean(image);

  const classes = ["listingHero"];
  if (collage) classes.push("listingHero--collage");
  else if (!image) classes.push("listingHero--plain");
  if (immersive) classes.push("listingHero--immersive");
  if (variant) classes.push(`listingHero--${variant}`);

  const wide = image ? sources(image) : null;
  const narrow = imageSm ? sources(imageSm) : null;

  return (
    <>
      <section className={classes.join(" ")}>
        {collage && (
          <>
            <div className="listingHero__collage" aria-hidden="true">
              {images.map((one) => {
                const tile = sources(one);
                return (
                  <picture key={one} className="listingHero__tile">
                    {tile.webp && <source type="image/webp" srcSet={tile.webp} />}
                    <img src={tile.src} alt="" />
                  </picture>
                );
              })}
            </div>
            <div className="listingHero__scrim" />
          </>
        )}

        {!collage && image && (
          <>
            <picture>
              {/* Narrow sources first — a <picture> takes the first match, so the
                  phone crop has to be offered before the desktop one. */}
              {narrow?.webp && (
                <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet={narrow.webpSet || narrow.webp}
                  sizes="100vw"
                />
              )}
              {narrow && (
                <source
                  media="(max-width: 767px)"
                  srcSet={narrow.jpgSet || narrow.src}
                  sizes="100vw"
                />
              )}
              {wide.webp && (
                <source
                  type="image/webp"
                  srcSet={wide.webpSet || wide.webp}
                  sizes="100vw"
                />
              )}
              <img
                src={wide.src}
                srcSet={wide.jpgSet || undefined}
                sizes={wide.jpgSet ? "100vw" : undefined}
                alt=""
                className="listingHero__image"
                fetchPriority={priority ? "high" : "auto"}
                /* Off the main thread. The hero is the one image worth
                   fetching eagerly and still not worth decoding synchronously
                   — a synchronous decode of a 2400px photograph blocks the
                   frame it lands in. */
                decoding="async"
              />
            </picture>
            <div className="listingHero__scrim" />
          </>
        )}

        {/* The header's ground. Only drawn where there is a photograph to be
            unreadable against. */}
        {immersive && <div className="listingHero__topScrim" aria-hidden="true" />}

        <div className="container">
          <div className="listingHero__copy">
            <h1 className="listingHero__title">{title}</h1>
            {subtitle && <p className="listingHero__subtitle">{subtitle}</p>}
            {children}
          </div>
        </div>
      </section>

      {/* The same trail as data. Emitted here rather than per page for the
          reason the visible crumb is rendered here: one source, so the markup
          and the structured data can never describe different trails. */}
      <JsonLd data={breadcrumbLd(breadcrumbs)} />

      {/* Under the image, on white. See the note at the top of this file. */}
      {breadcrumbs.length > 0 && (
        <nav className="pageCrumbs" aria-label="Breadcrumb">
          <div className="container">
            <ol className="pageCrumbs__list">
              {breadcrumbs.map((crumb, i) => {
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
                    {i < breadcrumbs.length - 1 && (
                      <span className="pageCrumbs__sep" aria-hidden="true">
                        ›
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      )}
    </>
  );
};

export default PageHero;
