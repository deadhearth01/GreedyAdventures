import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import LegalContent from "@/components/common/LegalContent";
import { LEGAL_PAGES } from "@/lib/legal";
import PageHero from "@/components/common/PageHero";

import { terms } from "@/data/catalog/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: terms.seo_title,
  description: terms.seo_description,
  path: "/terms",
});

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
          <LegalContent
            sections={terms.blocks.find((b) => b.type === "prose")?.sections ?? []}
            siblings={LEGAL_PAGES}
            current="/terms"
          />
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
