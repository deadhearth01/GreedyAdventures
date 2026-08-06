import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TermsConent from "@/components/common/TermsConent";

export const metadata = {
  title: "Terms & Conditions || Greedy Adventures - Skydiving Experiences",
  description: "Greedy Adventures - Skydiving Experiences",
};

const Terms = () => {
  return (
    <>
      {/* End Page Title */}

      <div className="header-margin"></div>
      {/* header top margin */}

      <SiteHeader />
      {/* End Header 1 */}

      <section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <div className="tabs js-tabs">
            <TermsConent />
          </div>
        </div>
      </section>
      {/* End terms section */}

      <CallToActions />
      {/* End Call To Actions Section */}

      <SiteFooter />
      {/* End Call To Actions Section */}
    </>
  );
};

export default Terms;
