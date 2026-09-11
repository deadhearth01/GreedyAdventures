import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageHero from "@/components/common/PageHero";
import InstagramWall from "@/components/social/InstagramWall";
import HandIcon from "@/components/icons/HandIcon";
import ArrowUpRight from "@/components/icons/ArrowUpRight";
import { about } from "@/data/catalog";
import { getAdventures, buildHref, img } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About us", description: "The story behind Greedy Adventures. Discover our approach to skydiving, paragliding, scuba diving and snowboarding.", path: "/about", image: "/img/editorial/about-people.webp" });

export default function About() {
  const story = about.blocks.find(b => b.id === "story");
  const principles = about.blocks.filter(b => b.type === "principle");
  const closing = about.blocks.find(b => b.id === "cta");
  const adventures = getAdventures();
  return <>
    <SiteHeader />
    <PageHero title="About Greedy Adventures" subtitle="For the first-timers, the curious and the ones who always want to go a little further." image="/img/editorial/about-people.webp" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]} />
    <main className="aboutEditorial">
      <section className="aboutEditorial__story container" aria-labelledby="our-story">
        <div>
          <h2 id="our-story">{story.title}<br /><em>{story.subtitle}</em></h2>
        </div>
        <div className="aboutEditorial__prose">
          {story.paragraphs.map(p => <p key={p}>{p}</p>)}
          <Link className="button px-30 h-50 -dark-1 bg-blue-1 text-white" href="/adventure-trips">Find your next story <i className="icon-arrow-top-right ml-15" aria-hidden="true" /></Link>
        </div>
      </section>
      <figure className="aboutEditorial__photo container">
        <img src={img(story.image.file)} alt={story.image.alt} width="1400" height="934" loading="lazy" />
        <figcaption><span>BEFORE THE BIG MOMENT</span><span>A briefing. A shared laugh. A deep breath.</span></figcaption>
      </figure>
      <section className="aboutEditorial__approach container" aria-labelledby="our-approach">
        <div className="aboutEditorial__sectionIntro">
          <h2 id="our-approach">Big experiences.<br /><em>A human touch.</em></h2>
          <p>Wherever you begin, the people and the little details matter.</p>
          <img src="/img/client/instructor-with-customer.webp" alt="An instructor and a tandem participant at the dropzone" width="1400" height="934" loading="lazy" />
        </div>
        <div className="aboutEditorial__principles">
          {principles.map((item, index) => <article key={item.id}>
            <div className="aboutEditorial__principleTop"><span>0{index + 1}</span><HandIcon name={item.source} size={38} /></div>
            <h3>{item.title}</h3><p>{item.paragraphs[0]}</p>
          </article>)}
        </div>
      </section>
      <section className="aboutEditorial__world" aria-labelledby="our-world">
        <div className="container">
          <div className="aboutEditorial__sectionHead"><div><h2 id="our-world">Different worlds.<br /><em>The same feeling.</em></h2></div><p>Find the adventure that feels like you.<br />Then see where it takes you.</p></div>
          <div className="aboutEditorial__adventures">
            {adventures.map((adventure, index) => <Link href={buildHref("adventure", adventure)} className="aboutEditorial__adventure" key={adventure.id}>
              <img src={`/img/adventures/${adventure.slug}-hero-720.webp`} alt="" width="720" height="412" loading="lazy" />
              <span className="aboutEditorial__adventureIndex">0{index + 1}</span>
              <span className="aboutEditorial__adventureName">{adventure.name}<ArrowUpRight /></span>
            </Link>)}
          </div>
        </div>
      </section>
      <InstagramWall />
      <section className="aboutEditorial__closing container">
        <h2>{closing.title}</h2><p>{closing.subtitle}</p>
        <div className="aboutEditorial__closingActions">
          <Link href={closing.primary_cta.href} className="button px-30 h-50 -dark-1 bg-blue-1 text-white">{closing.primary_cta.label}<i className="icon-arrow-top-right ml-15" aria-hidden="true" /></Link>
          <Link href={closing.secondary_cta.href} className="button px-30 h-50 -blue-1 bg-blue-1-05 text-blue-1">{closing.secondary_cta.label}<i className="icon-arrow-top-right ml-15" aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
