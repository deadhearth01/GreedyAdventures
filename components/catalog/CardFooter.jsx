/* -----------------------------------------------------------------------------
 * The bottom row of a product card: rating on the left, price on the right.
 *
 * This existed three times over, copied between Tours, Tours2 and Tours3, and
 * had drifted in all three. Tours drew five gold stars on every card whatever
 * the real rating was, and printed "0 reviews" beneath them. All three used a
 * Bootstrap `row`, which wrapped the price onto a second line on any card that
 * had a rating — so in a grid the prices never lined up.
 *
 * One component now, and the layout rules live in productCard.scss.
 * -------------------------------------------------------------------------- */

const CardFooter = ({ rating, reviewCount = 0, price, prefix = "From" }) => (
  <div className="productCard__footer">
    {/* Always rendered, even when empty, so the price sits in the same place on
        every card in a row instead of sliding left on the ones with no rating. */}
    <div className="productCard__rating">
      {reviewCount > 0 && (
        <>
          <span className="d-flex items-center x-gap-5">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`icon-star text-10 ${
                  // Stars reflect the real average. Five gold stars on a
                  // product nobody has reviewed is a claim we cannot back.
                  n <= Math.round(rating?.average ?? 0)
                    ? "text-yellow-1"
                    : "text-light-1"
                }`}
              />
            ))}
          </span>
          <span className="text-14 text-light-1 ml-10">
            {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
          </span>
        </>
      )}
    </div>

    <div className="productCard__price text-14 text-light-1">
      {prefix}{" "}
      <span className="text-16 fw-500 text-dark-1">{price}</span>
    </div>
  </div>
);

export default CardFooter;
