/* -----------------------------------------------------------------------------
 * The two chips that sit on a card's photograph — a factual one bottom-left
 * ("7 days", "3–4 hours at the dropzone") and the rating bottom-right.
 *
 * Taken from the reference sites the client sent. Putting them on the image
 * rather than in a row underneath is what lets the text block below be just
 * title, place and price — three lines that read as one unit instead of four
 * loosely stacked ones.
 * -------------------------------------------------------------------------- */

const CardMediaChips = ({ fact, rating, reviewCount = 0 }) => {
  if (!fact && !(reviewCount > 0)) return null;

  return (
    <div className="mediaChips">
      {fact ? <span className="mediaChip">{fact}</span> : <span />}

      {reviewCount > 0 && (
        <span className="mediaChip">
          <i className="icon-star text-10 text-yellow-1" />
          {/* One number, not five stars. At card size a row of stars is noise;
              the figure is what people actually compare. */}
          {(rating?.average ?? 0).toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default CardMediaChips;
