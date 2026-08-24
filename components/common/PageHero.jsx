import Link from "next/link";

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
 * breadcrumb. That is the whole reason the trail was missing on those pages and
 * present everywhere else: the crumb is rendered here, so a page that opens on
 * its own markup silently opts out of it. Every hero on the site is now this
 * component, which is the only way "all pages have a breadcrumb" stays true
 * next month.
 *
 * `image` takes either form:
 *   "/img/blog/hero"          an extensionless pair — .webp is offered first,
 *                             .jpg is the fallback. Use this for anything that
 *                             has been through scripts/media/build-artwork.sh.
 *   "/img/client/team.jpg"    a single file, used as-is. The client's own
 *                             photographs are jpg-only until they are exported.
 *
 * `imageSm` is the same, for a crop that survives a phone. The blog's hero is
 * shot wide with the doorframe at one edge; the desktop file centre-crops to
 * nothing on a 390px screen, so it ships a portrait companion.
 *
 * `images` is the other shape a hero comes in: several photographs side by
 * side rather than one. Only /adventures uses it, and for a reason particular
 * to that page — its subject is the set of adventures, not any one of them, so
 * a single picture would have to pick a favourite.
 *
 * Omit all three and the hero falls back to the plain variant: the same
 * structure and the same type on the page's own ground, so a photograph can be
 * dropped in later without the page moving.
 * -------------------------------------------------------------------------- */

const HAS_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;

/** The .jpg/.webp pair for an extensionless path, or the file exactly as given. */
const sources = (path) =>
  HAS_EXTENSION.test(path)
    ? { src: path, webp: null }
    : { src: `${path}.jpg`, webp: `${path}.webp` };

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

  const classes = ["listingHero"];
  if (collage) classes.push("listingHero--collage");
  else if (!image) classes.push("listingHero--plain");
  if (variant) classes.push(`listingHero--${variant}`);

  const wide = image ? sources(image) : null;
  const narrow = imageSm ? sources(imageSm) : null;

  return (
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
                srcSet={narrow.webp}
              />
            )}
            {narrow && <source media="(max-width: 767px)" srcSet={narrow.src} />}
            {wide.webp && <source type="image/webp" srcSet={wide.webp} />}
            <img
              src={wide.src}
              alt=""
              className="listingHero__image"
              fetchPriority={priority ? "high" : "auto"}
            />
          </picture>
          <div className="listingHero__scrim" />
        </>
      )}

      <div className="container">
        <div className="listingHero__copy">
          {breadcrumbs.length > 0 && (
            <nav className="listingHero__crumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.href || crumb.label}>
                  {crumb.href ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span>{crumb.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && (
                    <span className="listingHero__sep" aria-hidden="true">
                      ›
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <h1 className="listingHero__title">{title}</h1>
          {subtitle && <p className="listingHero__subtitle">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
