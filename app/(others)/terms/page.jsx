import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TermsConent from "@/components/common/TermsConent";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: "Terms and conditions | Greedy Adventures",
  description:
    "Booking and payment, cancellations and weather, and the requirements for jumping with us.",
};

const Terms = () => {
  return (
    <>
      {/* End Page Title */}

      <div className="header-margin"></div>
      {/* header top margin */}

      <SiteHeader />
      {/* End Header 1 */}

      {/* No <h1> at all before this: the page began with the tab strip, so the
          first heading a reader met was "Booking and payment". */}
      <PageHero
        title="Terms and conditions"
        subtitle="What you are agreeing to when you book — payment, weather, cancellations and the requirements for jumping."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />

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
