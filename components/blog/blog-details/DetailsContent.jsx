import Social2 from "../../common/social/Social2";
import blogsData from "../../../data/blogs";
import Link from "next/link";

// `content` is first-party article HTML committed to the repo (exported from
// the client's CMS), not user input, so it is rendered as-is.
const DetailsContent = ({ blog }) => {
  const post = blog || blogsData[0];

  return (
    <>
      <div
        className="blog-content text-15"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="row y-gap-20 justify-between pt-30">
        <div className="col-auto">
          <div className="d-flex items-center">
            <div className="fw-500 mr-10">Share</div>
            <div className="d-flex items-center">
              <Social2 />
            </div>
          </div>
        </div>
        {/* End social share */}

        <div className="col-auto">
          <div className="row x-gap-10 y-gap-10">
            {post.tags?.map((tag) => (
              <div key={tag} className="col-auto">
                <Link
                  href="/blog-list-v1"
                  className="button -blue-1 py-5 px-20 bg-blue-1-05 rounded-100 text-15 fw-500 text-blue-1 text-capitalize"
                >
                  {tag.replace(/-/g, " ")}
                </Link>
              </div>
            ))}
          </div>
        </div>
        {/* End tags */}
      </div>
    </>
  );
};

export default DetailsContent;
