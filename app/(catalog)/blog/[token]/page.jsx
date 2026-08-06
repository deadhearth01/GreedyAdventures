/* -----------------------------------------------------------------------------
 * /blog/first-time-skydiving-in-thailand-b1
 *
 * The template's blog-details page, reached by the clean URL from the client's
 * plan and looked up by its ID token rather than a bare number.
 * -------------------------------------------------------------------------- */

import { notFound } from "next/navigation";

import CallToActions from "@/components/common/CallToActions";
import DefaultHeader from "@/components/header/default-header";
import DefaultFooter from "@/components/footer/default";
import DetailsContent from "@/components/blog/blog-details/DetailsContent";
import RelatedBlog from "@/components/blog/blog-details/RelatedBlog";

import { site } from "@/data/catalog";
import { img } from "@/data/catalog/_helpers";
import { allTokens, buildHref, findByToken, getBlogPosts } from "@/lib/catalog";

export function generateStaticParams() {
  return allTokens("blog_post").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const post = findByToken(token, "blog_post");
  if (!post) return {};
  return {
    title: `${post.seo_title || post.title} | ${site.brand.title_suffix}`,
    description: post.seo_description,
    openGraph: { images: [img(post.cover_image?.file)] },
  };
}

const BlogPost = async (props) => {
  const { token } = await props.params;
  const post = findByToken(token, "blog_post");
  if (!post) notFound();

  // DetailsContent expects the template's field names.
  const blog = { ...post, img: img(post.cover_image?.file), date: post.display_date };

  return (
    <>
      <div className="header-margin" />
      <DefaultHeader />

      <section className="layout-pt-md layout-pb-md">
        <div className="container">
          <div className="row y-gap-40 justify-center text-center">
            <div className="col-auto">
              <div className="text-15 fw-500 text-blue-1 mb-8 text-capitalize">
                {post.category}
              </div>
              <h1 className="text-30 fw-600">{post.title}</h1>
              <div className="text-15 text-light-1 mt-10">{post.display_date}</div>
            </div>
            <div className="col-12">
              <img
                src={img(post.cover_image?.file)}
                alt={post.cover_image?.alt || post.title}
                className="col-12 rounded-8 w-100 img_large_details"
              />
            </div>
          </div>

          <div className="row y-gap-30 justify-center">
            <div className="col-xl-8 col-lg-10 layout-pt-md">
              <DetailsContent blog={blog} />
            </div>
          </div>
        </div>
      </section>

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Related guides</h2>
              </div>
            </div>
          </div>
          <div className="row y-gap-30 pt-40">
            <RelatedBlog />
          </div>
        </div>
      </section>

      <CallToActions />
      <DefaultFooter />
    </>
  );
};

export default BlogPost;
