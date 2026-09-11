import Link from "next/link";
import PageCrumbs from "@/components/common/PageCrumbs";
import HeroEntrance from "@/components/common/HeroEntrance";
import ArrowUpRight from "@/components/icons/ArrowUpRight";
import TripCanopy from "@/components/common/TripCanopy";
import LearnHelmet from "@/components/common/LearnHelmet";
import { heroSources } from "@/lib/heroSources";
import { heroDepth } from "@/lib/heroDepth";

const TRIPS = "/img/editorial/trips-multisport.webp";

export default function HeroBanner({
  title = "Adventure trips", displayTitle = "Adventure", suffix = "trips",
  eyebrow = "OUT OF THE EVERYDAY. INTO THE WORLD.",
  kicker = "THE ADVENTURE TRIPS COLLECTION", lead = "Leave ordinary behind.",
  description = "New places. A shared adventure. Stories that stay with you long after the trip.",
  image = TRIPS, imageSm, cta = { label: "Explore the trips", href: "#trip-collection" },
  tripCount, countryCount, adventureCount, insight, breadcrumbs = [], children,
  compact = false, priority = true, mobilePosition = "50% 50%", variant,
}) {
  const wide = heroSources(image);
  const mobileArt = imageSm || (image === TRIPS ? "/img/editorial/trips-multisport-mobile.webp" : null);
  const narrow = mobileArt ? heroSources(mobileArt) : null;
  const composition = variant || (image === TRIPS ? "multisport" : null);
  const depth = heroDepth(image);
  const collection = insight || (tripCount !== undefined ? {
    label: "GO SOMEWHERE THAT MOVES YOU",
    stats: [{ value: tripCount, label: tripCount === 1 ? "trip to discover" : "trips to discover" }, { value: countryCount, label: countryCount === 1 ? "country" : "countries" }],
    note: `${adventureCount} adventures. Where will you begin?`,
  } : null);
  const fit = displayTitle.length > 22 ? "clamp(42px, 5.6vw, 88px)"
    : displayTitle.length > 14 ? "clamp(48px, 7.4vw, 116px)"
    : displayTitle.length > 10 ? "clamp(56px, 9vw, 142px)" : undefined;
  return (
    <>
      {depth && <link rel="preload" as="image" href={depth.mask} />}
      <HeroEntrance className={`heroBanner heroBanner--editorial${compact ? " heroBanner--compact" : ""}${composition ? ` heroBanner--${composition}` : ""}${depth ? ` heroBanner--depth heroBanner--scene-${depth.name}` : ""}`} style={{ "--editorial-title-size": depth?.size || fit, "--hero-mobile-position": mobilePosition, "--hero-title-top": depth?.top, "--hero-mobile-title-top": depth?.mobileTop, "--hero-mobile-title-size": depth?.mobileSize, "--hero-mask-shift-y": depth?.maskShiftY }}>
        <div className="heroBanner__frame" style={{ "--hero-position": depth?.position }}>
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
          {depth && (
            <div className="heroBanner__foreground heroBanner__maskedForeground" style={{ maskImage: `url(${depth.mask})` }} aria-hidden="true">
              <picture>
                {narrow && <source media="(max-width: 767px)" srcSet={narrow.webpSet || narrow.webp || narrow.jpgSet || narrow.src} sizes="100vw" />}
                {wide.webp && <source type="image/webp" srcSet={wide.webpSet || wide.webp} sizes="100vw" />}
                <img src={wide.src} srcSet={wide.jpgSet || undefined} sizes="100vw" alt="" decoding="async" />
              </picture>
            </div>
          )}
          {composition === "multisport" && <TripCanopy />}
          {composition === "lesson" && <LearnHelmet />}
          <div className="heroBanner__veil" aria-hidden="true" />
          <div className="heroBanner__foot container">
            <div className="heroBanner__footRow">
              <div className="heroBanner__copy">
                <p className="heroBanner__kicker">{kicker}</p>
                <h2 className="heroBanner__lead">{lead}</h2>
                {description && <p className="heroBanner__description">{description}</p>}
                {cta && <Link className="heroBanner__action" href={cta.href}>{cta.label}<span className="heroBanner__arrow"><ArrowUpRight size={28} /></span></Link>}
                {children && <div className="heroBanner__extra">{children}</div>}
              </div>
              {collection && (
                <div className="heroBanner__collection">
                  <span className="heroBanner__collectionLabel">{collection.label}</span>
                  <div className="heroBanner__numbers">
                    {collection.stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
                  </div>
                  <p>{collection.note}</p>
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
