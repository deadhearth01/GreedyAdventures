/* -----------------------------------------------------------------------------
 * The rating summary beside the reviews.
 *
 * The score and the count are worked out from the real reviews now. The
 * template version showed a fixed "4.8 Exceptional / 3,014 reviews" on every
 * page, and a breakdown of Cleanliness, Free WiFi and Facilities — hotel
 * categories that mean nothing for a skydive.
 *
 * With no reviews it renders nothing, rather than inventing a score.
 * -------------------------------------------------------------------------- */

const RATING_WORDS = {
  5: "Exceptional",
  4: "Very good",
  3: "Good",
  2: "Poor",
  1: "Very poor",
};

const ReviewProgress2 = ({ rating }) => {
  if (!rating?.count) return null;

  const rounded = Math.round(rating.average);

  return (
    <div className="d-flex items-center mt-20">
      <div className="flex-center bg-blue-1 rounded-4 size-70 text-22 fw-600 text-white">
        {rating.average.toFixed(1)}
      </div>
      <div className="ml-20">
        <div className="text-16 text-dark-1 fw-500 lh-14">
          {RATING_WORDS[rounded] || ""}
        </div>
        <div className="text-15 text-light-1 lh-14 mt-4">
          {rating.count} {rating.count === 1 ? "review" : "reviews"}
        </div>
      </div>
    </div>
  );
};

export default ReviewProgress2;
