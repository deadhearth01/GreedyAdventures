import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageHero from "@/components/common/PageHero";
import WhyChoose from "@/components/block/BlockGuide";
import Block1 from "@/components/about/Block1";
import Counter from "@/components/counter/Counter";
import InstagramWall from "@/components/social/InstagramWall";
import { pageMeta } from "@/lib/seo";

/* The title was "About || Greedy Adventures - Skydiving Experiences" — a
   double pipe from the template, and a suffix describing one of the four sports
   this company now sells. The description was the brand tagline repeated, which
   tells a search result nothing the title has not already said. */
export const metadata = pageMeta({
  title: "About us",
  description:
    "The crew behind every jump, flight, dive and descent we run — instructors, camera flyers and guides across Thailand, India and Nepal.",
  path: "/about",
  image: "/img/client/about-hero-1200.jpg",
});

const About = () => {
  return (
    <>
      {/* End Page Title */}

      {/* header top margin */}

      <SiteHeader />
      {/* End Header 1 */}

      {/* Was the template's section-bg banner with the title at
          `text-40 md:text-25` — its own size, on its own markup, when every
          other page on the site opens with PageHero. */}
      <PageHero
        title="Chasing the sky since 2014"
        subtitle="The crew behind every jump, flight, dive and descent we run."
        image="/img/client/about-hero.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
      />

      <section className="layout-pt-lg layout-pb-md">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Why Choose Us</h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  Thrill you will remember, safety you can check
                </p>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row y-gap-40 justify-between pt-50">
            <WhyChoose />
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End Why Choose Us section */}

      <section className="layout-pt-md">
        <div className="container">
          <div className="row y-gap-30 justify-between items-center">
            <Block1 />
          </div>
        </div>
      </section>
      {/* End about block section */}

      <section className="pt-60">
        <div className="container">
          <div className="border-bottom-light pb-40">
            <div className="row y-gap-30 justify-center text-center">
              <Counter />
            </div>
          </div>
        </div>
      </section>
      {/* End counter Section */}

      {/* Where "Our Instructors" was.
          That section was the template's Team1 carousel, and it was showing
          stock portraits of four people who do not work here, under a heading
          claiming they are the ones strapped to you at 13,000 ft. Real
          instructor photography is not in yet, and inventing staff is worse
          than not having a staff section.

          The client's Instagram is the honest version of what that block was
          reaching for — it is the actual crew, actually jumping, and it stays
          current without anybody editing this page. */}
      <InstagramWall />

      <CallToActions />
      {/* End Call To Actions Section */}

      <SiteFooter />
      {/* End Call To Actions Section */}
    </>
  );
};

export default About;
