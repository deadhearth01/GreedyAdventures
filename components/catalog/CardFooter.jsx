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

import Price from "@/components/common/Price";
import { DISPLAY_CURRENCY } from "@/lib/currency";

/**
 * @param {number} props.amount  the figure as stored
 * @param {string} props.from    the currency it is stored in
 * @param {string} props.price   a pre-formatted string, for the template's own
 *                               demo routes which have no catalogue row behind
 *                               them. Ignored when `amount` is given.
 */
const CardFooter = ({ amount, from = DISPLAY_CURRENCY, price, prefix = "From", suffix }) => (
  <div className="productCard__footer">
    <div className="productCard__price">
      {prefix && <span className="productCard__priceLabel">{prefix}</span>}
      <span className="productCard__priceValue">
        {amount === undefined || amount === null ? (
          price
        ) : (
          <Price amount={amount} from={from} />
        )}
      </span>
      {suffix && <span className="productCard__priceLabel">{suffix}</span>}
    </div>
  </div>
);

export default CardFooter;
