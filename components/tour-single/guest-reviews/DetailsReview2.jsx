/* -----------------------------------------------------------------------------
 * The list of customer reviews on a product page.
 *
 * Same template markup as before, but the reviews are the real ones passed in
 * rather than three repeats of a hardcoded London apartment review — which is
 * what every tour page showed until now.
 *
 * Reviews come from data/catalog/reviews.js via getReviewsFor().
 * -------------------------------------------------------------------------- */

import Image from "next/image";

const RATING_WORDS = {
  5: "Exceptional",
  4: "Very good",
  3: "Good",
  2: "Poor",
  1: "Very poor",
};

/** "2026-01-12" → "January 2026" */
const monthYear = (date) => {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};

const DetailsReview2 = ({ reviews = [] }) => {
  if (!reviews.length) {
    return (
      <div className="text-15 text-light-1">
        No reviews for this one yet — you could be the first.
      </div>
    );
  }

  return (
    <div className="row y-gap-40">
      {reviews.map((review) => (
        <div className="col-lg-12" key={review.id}>
          <div className="row x-gap-20 y-gap-20 items-center">
            {review.user_avatar && (
              <div className="col-auto">
                <Image
                  width={60}
                  height={60}
                  src={review.user_avatar}
                  alt={review.user_name}
                  className="rounded-full"
                />
              </div>
            )}
            <div className="col-auto">
              <div className="fw-500 lh-15">{review.user_name}</div>
              <div className="text-14 text-light-1 lh-15">
                {review.user_context || monthYear(review.created_at)}
              </div>
            </div>
          </div>

          <h5 className="fw-500 text-blue-1 mt-20">
            {review.rating.toFixed(1)} {RATING_WORDS[review.rating] || ""}
          </h5>

          {review.title && (
            <div className="text-15 fw-500 text-dark-1 mt-10">{review.title}</div>
          )}

          <p className="text-15 text-dark-1 mt-10">{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default DetailsReview2;
