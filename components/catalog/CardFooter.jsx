/* -----------------------------------------------------------------------------
 * The bottom line of a product card: the price, left-aligned.
 *
 * This used to be a rating on the left and a price pushed to the right, built
 * as a Bootstrap `row`. Two things were wrong with it. The row wrapped, so any
 * card with a rating pushed its price onto a second line while cards without
 * one kept it inline — prices never lined up across a grid. And a right-aligned
 * price under a left-aligned title and place left a visible hole in the middle
 * of every card.
 *
 * The rating moved to a chip on the photograph. What is left is one line,
 * aligned with everything above it, pinned to the bottom of the card.
 * -------------------------------------------------------------------------- */

const CardFooter = ({ price, prefix = "From", suffix }) => (
  <div className="productCard__footer">
    <div className="productCard__price">
      {prefix && <span className="productCard__priceLabel">{prefix}</span>}
      <span className="productCard__priceValue">{price}</span>
      {suffix && <span className="productCard__priceLabel">{suffix}</span>}
    </div>
  </div>
);

export default CardFooter;
