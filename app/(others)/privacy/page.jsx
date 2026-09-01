import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import LegalContent from "@/components/common/LegalContent";
import PageHero from "@/components/common/PageHero";
import { LEGAL_PAGES } from "@/lib/legal";

import { privacy as page } from "@/data/catalog/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: page.seo_title,
  description: page.seo_description,
  path: "/privacy",
});

/* /privacy — what we collect and how to have it removed.
 *
 * Was four paragraphs inside the terms page, under a heading that said
 * "Privacy", on a page whose title said it was about booking terms. A privacy
 * policy that lives inside somebody else's page is one nobody finds. */
const Privacy = () => {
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
            current="/privacy"
          />
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Privacy;
