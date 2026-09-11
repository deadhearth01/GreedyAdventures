import HeroBanner from "@/components/common/HeroBanner";
import { editorialHero } from "@/lib/editorialHeroes";
import { heroInsight } from "@/lib/heroInsights";

// The homepage does not use PageHero and retains its existing opening.
export default function PageHero({ title, subtitle, image, imageSm, images, breadcrumbs = [], priority = true, children, insight }) {
  const design = editorialHero({ title, image: image || images?.[0], breadcrumbs });
  const art = design.image || image || images?.[0] || "/img/editorial/coast.webp";
  const mobileArt = design.imageSm || (art.startsWith("/img/editorial/") ? art.replace(".webp", "-900.webp") : art === image ? imageSm : undefined);
  return (
    <>
      <HeroBanner title={title} displayTitle={design.displayTitle} suffix=""
        eyebrow="GREEDY ADVENTURES · GO BEYOND THE EVERYDAY"
        kicker={breadcrumbs.at(-1)?.label || title} lead={design.lead}
        description={subtitle} image={art} imageSm={mobileArt}
        compact={design.compact} priority={priority} mobilePosition={design.mobilePosition} variant={design.variant}
        insight={insight === undefined ? heroInsight({ title, breadcrumbs }) : insight}
        cta={children ? null : { label: design.ctaLabel, href: "#page-content" }}
        breadcrumbs={breadcrumbs}>{children}</HeroBanner>
      <div id="page-content" className="heroContentAnchor" />
    </>
  );
}
