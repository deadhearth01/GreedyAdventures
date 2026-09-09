import Link from "next/link";
import PageCrumbs from "@/components/common/PageCrumbs";
import HeroEntrance from "@/components/common/HeroEntrance";
import { heroSources } from "@/lib/heroSources";

const MOUNTAINS = "/img/adventures/trips-editorial-v2.webp";

export default function HeroBanner({
  title = "Adventure trips", displayTitle = "Adventure", suffix = "trips",
  eyebrow = "OUT OF THE EVERYDAY. INTO THE WORLD.",
  kicker = "THE ADVENTURE TRIPS COLLECTION", lead = "Leave ordinary behind.",
  description = "New places. A shared adventure. Stories that stay with you long after the trip.",
  image = MOUNTAINS, imageSm, cta = { label: "Explore the trips", href: "#trip-collection" },
  tripCount, countryCount, adventureCount, breadcrumbs = [], children,
  compact = false, priority = true, mobilePosition = "50% 50%",
}) {
  const wide = heroSources(image);
  const narrow = imageSm ? heroSources(imageSm) : null;
  const mountains = image === MOUNTAINS;
  const fit = displayTitle.length > 22 ? "clamp(42px, 5.6vw, 88px)"
    : displayTitle.length > 14 ? "clamp(48px, 7.4vw, 116px)"
    : displayTitle.length > 10 ? "clamp(56px, 9vw, 142px)" : undefined;
  return (
    <>
      <HeroEntrance className={`heroBanner heroBanner--editorial${compact ? " heroBanner--compact" : ""}${mountains ? " heroBanner--mountains" : ""}`} style={{ "--editorial-title-size": fit, "--hero-mobile-position": mobilePosition }}>
        <div className="heroBanner__frame">
          <picture className="heroBanner__plate">
            {narrow && <source media="(max-width: 767px)" srcSet={narrow.webpSet || narrow.webp || narrow.jpgSet || narrow.src} sizes="100vw" />}
            {wide.webp && <source type="image/webp" srcSet={wide.webpSet || wide.webp} sizes="100vw" />}
            <img src={wide.src} srcSet={wide.jpgSet || undefined} sizes="100vw" alt="" className="heroBanner__plateImg" fetchPriority={priority ? "high" : "auto"} decoding="async" />
          </picture>
          <div className="heroBanner__topScrim" aria-hidden="true" />
          <div className="heroBanner__stage container">
            <p className="heroBanner__eyebrow">{eyebrow}</p>
            <h1 className="heroBanner__title" aria-label={title}>
              <span className="heroBanner__titleLine" aria-hidden="true">{displayTitle}</span>
              {suffix && <span className="heroBanner__titleSuffix" aria-hidden="true"> {suffix}</span>}
            </h1>
          </div>
          {mountains && (
            <svg className="heroBanner__foreground" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
              <defs><clipPath id="trips-mountain-ridge">
                <path d="M0 1024V446L82 380L116 410L143 392L177 420L212 405L274 439L341 417L374 418L418 381L465 354L490 380L524 367L555 402L608 389L637 358L671 342L705 318L723 327L745 308L766 284L790 298L813 277L839 247L865 232L877 225L899 253L924 281L945 287L960 304L977 303L1004 337L1067 360L1101 373L1134 406L1155 417L1184 429L1225 462L1262 458L1318 414L1341 434L1380 463L1407 433L1459 482L1500 497L1536 489V1024Z" />
              </clipPath></defs>
              <image href={MOUNTAINS} width="1536" height="1024" clipPath="url(#trips-mountain-ridge)" />
            </svg>
          )}
          <div className="heroBanner__veil" aria-hidden="true" />
          <div className="heroBanner__foot container">
            <div className="heroBanner__footRow">
              <div className="heroBanner__copy">
                <p className="heroBanner__kicker">{kicker}</p>
                <h2 className="heroBanner__lead">{lead}</h2>
                {description && <p className="heroBanner__description">{description}</p>}
                {cta && <Link className="heroBanner__action" href={cta.href}>{cta.label}<span className="heroBanner__arrow" aria-hidden="true">↗</span></Link>}
                {children}
              </div>
              {tripCount !== undefined && (
                <div className="heroBanner__collection">
                  <span className="heroBanner__collectionLabel">GO SOMEWHERE THAT MOVES YOU</span>
                  <div className="heroBanner__numbers">
                    <div><strong>{tripCount}</strong><span>{tripCount === 1 ? "trip to discover" : "trips to discover"}</span></div>
                    <div><strong>{countryCount}</strong><span>{countryCount === 1 ? "country" : "countries"}</span></div>
                  </div>
                  <p>{adventureCount} adventures. Where will you begin?</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </HeroEntrance>
      <PageCrumbs items={breadcrumbs} />
    </>
  );
}
