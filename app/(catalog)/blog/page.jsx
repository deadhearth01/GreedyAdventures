/* /blog — the index, using the template's blog list page. */

import CallToActions from "@/components/common/CallToActions";
import DefaultHeader from "@/components/header/default-header";
import DefaultFooter from "@/components/footer/default";
import Blog1 from "@/components/blog/Blog1";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";

const heading = pageHeadings.blog;

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description:
    "Guides, costs and dropzone breakdowns from the Greedy Adventures instructors.",
};

const BlogIndex = () => (
  <>
    <div className="header-margin" />
    <DefaultHeader />

    <section className="layout-pt-md layout-pb-md">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h1 className="sectionTitle__title">{heading.title}</h1>
              <p className="sectionTitle__text mt-5 sm:mt-0">{heading.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="row y-gap-30 pt-40">
          <Blog1 />
        </div>
      </div>
    </section>

    <CallToActions />
    <DefaultFooter />
  </>
);

export default BlogIndex;
