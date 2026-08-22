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
 * `image` takes either form:
 *   "/img/blog/hero"          an extensionless pair — .webp is offered first,
 *                             .jpg is the fallback. Use this for anything that
 *                             has been through scripts/media/build-artwork.sh.
 *   "/img/client/team.jpg"    a single file, used as-is. The client's own
 *                             photographs are jpg-only until they are exported.
 *
 * Omit it and the hero falls back to the plain variant: the same structure and
 * the same type on the page's own ground, so a photograph can be dropped in
 * later without the page moving.
 * -------------------------------------------------------------------------- */

const HAS_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;

const PageHero = ({
  title,
  subtitle,
  image,
  variant,
  breadcrumbs = [],
  /* The first hero on a page is the largest thing the browser will fetch and it
     is above the fold by definition, so it is worth blocking for. A hero that
     is not the page's opening image should pass false. */
  priority = true,
  children,
}) => {
  const classes = ["listingHero"];
  if (!image) classes.push("listingHero--plain");
  if (variant) classes.push(`listingHero--${variant}`);

  return (
    <section className={classes.join(" ")}>
      {image && (
        <>
          <picture>
            {!HAS_EXTENSION.test(image) && (
              <source type="image/webp" srcSet={`${image}.webp`} />
            )}
            <img
              src={HAS_EXTENSION.test(image) ? image : `${image}.jpg`}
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
