import CallToActions from "@/components/common/CallToActions";
import Faq from "@/components/faq/Faq";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HelpSearchBlock from "@/components/block/HelpSearchBlock";
import HelpBlock from "@/components/block/HelpBlock";
import PageHero from "@/components/common/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Help centre",
  description:
    "Booking, safety, weather and course questions — answered.",
  path: "/help-center",
});

const HelpCenter = () => {
  return (
    <>
      {/* End Page Title */}

      {/* header top margin */}

      <SiteHeader />
      {/* End Header 1 */}

      {/* Linked from the footer of all 75 pages, and it opened on a centred
          heading in the middle of a white page while every other page opened on
          a photograph. Same hero as the rest of the site now — the reason it
          felt like a different website was that structurally it was one. */}
      <PageHero
        title="How can we help?"
        subtitle="Booking, safety, weather and course questions — answered."
        image="/img/client/first-chat.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Help centre" }]}
      />

      <section className="layout-pt-md">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-xl-6 col-lg-8 col-md-10">
              <HelpSearchBlock />
            </div>
          </div>
          {/* End .row */}

          <div className="row y-gap-30 pt-60 lg:pt-40">
            <HelpBlock />
          </div>
          {/* End .row */}
        </div>
      </section>
      {/* End search and search block section */}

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

export default HelpCenter;
