import Link from "next/link";

import PageCrumbs from "@/components/common/PageCrumbs";
import { heroSources as sources } from "@/lib/heroSources";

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

      {/* The trail, as markup and as data. Shared with HeroBanner — see
          components/common/PageCrumbs. */}
      <PageCrumbs items={breadcrumbs} />
    </>
  );
};

export default PageHero;
