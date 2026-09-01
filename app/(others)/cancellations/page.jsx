import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import LegalContent from "@/components/common/LegalContent";
import PageHero from "@/components/common/PageHero";
import { LEGAL_PAGES } from "@/lib/legal";

import { cancellations as page } from "@/data/catalog/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: page.seo_title,
  description: page.seo_description,
  path: "/cancellations",
});

/* /cancellations — weather, changes of plan, and what happens to your money.
 *
 * The single most-asked question about an outdoor activity is "what if the
 * weather is bad", and the answer used to be two sentences three-quarters of
 * the way down the terms page. */
const Cancellations = () => {
  const sections = page.blocks.find((b) => b.type === "prose")?.sections ?? [];

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      <PageHero
        title={page.title}
        subtitle={page.subtitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      />

      <section className="layout-pt-lg layout-pb-lg">
        <div className="container">
          <LegalContent
            sections={sections}
            siblings={LEGAL_PAGES}
            current="/cancellations"
          />
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Cancellations;
