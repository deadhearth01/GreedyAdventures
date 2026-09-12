import HeroBanner from "@/components/common/HeroBanner";
import { hero } from "@/data/catalog/homepage";

// The homepage opening shares the editorial system; the approved body is unchanged.
export default function Hero5() {
  if (hero.enabled === false) return null;
  return <HeroBanner
    title={hero.title} displayTitle="Go beyond" suffix=""
    eyebrow={hero.eyebrow} lead="Find your kind of adventure." description={hero.subtitle}
    image="/img/editorial/home-flight-v2.webp"
    imageSm="/img/editorial/home-flight-v2-mobile.webp"
    variant="flight" cta={hero.primary_cta}
  />;
}
