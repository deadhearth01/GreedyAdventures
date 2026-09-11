import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HowWorks from "@/components/block/HowWorks";
import Block2 from "@/components/about/Block2";
import Faq from "@/components/faq/Faq";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import ArrowUpRight from "@/components/icons/ArrowUpRight";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Work with us",
  description:
    "Instructors, camera flyers and riggers — we are always hiring.",
  path: "/become-expert",
  image: "/img/client/ground-school-1200.jpg",
});

const BecomeExpert = () => {
  return (
    <>
      {/* End Page Title */}

      {/* header top margin */}

      <SiteHeader />

      {/* The site's hero, not this page's own. It carried the template's
          `text-40 md:text-25` for its title, which is why the page title here
          was a different size from the page title everywhere else. */}
      <PageHero
        title="Fly with us. Teach the sky."
        subtitle="Instructors, camera flyers and riggers — we are always hiring."
        image="/img/client/ground-school.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work with us" }]}
      >
        <div className="d-inline-block">
          <Link
            href="/contact"
            className="heroBanner__action mt-30 md:mt-20"
          >
            Get in touch
            <span className="heroBanner__arrow"><ArrowUpRight size={28} /></span>
          </Link>
        </div>
      </PageHero>

      <section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <div className="row y-gap-20 justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">How does it work?</h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  Thrill you will remember, safety you can check
                </p>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row y-gap-30 justify-between pt-40">
            <HowWorks />
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End how works Section */}

      <section className="section-bg layout-pt-lg layout-pb-lg md:pt-0 md:pb-60 sm:pb-40 bg-blue-2 z-auto">
        <Block2 />
      </section>
      {/* End about section block */}

      <section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">
                  Frequently Asked Questions
                </h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  Guides, costs and dropzone breakdowns from our instructors
                </p>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row y-gap-30 justify-center pt-40 sm:pt-20">
            <div className="col-xl-8 col-lg-10">
              <div
                className="accordion -simple row y-gap-20 js-accordion"
                id="Faq1"
              >
                <Faq />
              </div>
            </div>
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End faq section block */}

      <CallToActions />
      {/* End Call To Actions Section */}

      <SiteFooter />
      {/* End Call To Actions Section */}
    </>
  );
};

export default BecomeExpert;
