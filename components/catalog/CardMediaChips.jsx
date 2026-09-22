/* -----------------------------------------------------------------------------
 * The two chips that sit on a card's photograph — a factual one bottom-left
 * ("7 days", "3–4 hours at the dropzone") and the rating bottom-right.
 *
 * Taken from the reference sites the client sent. Putting them on the image
 * rather than in a row underneath is what lets the text block below be just
 * title, place and price — three lines that read as one unit instead of four
 * loosely stacked ones.
 * -------------------------------------------------------------------------- */

/* -----------------------------------------------------------------------------
 * Durations are written for the places that have room for them — the booking
 * bar and the fact grid say "About 3 hours at the dropzone", which is the
 * right phrase there. In a chip beside a rating on a 280px card it truncated
 * to "About 3 hours at the dro…", which spends the whole chip on the half a
 * reader already assumed and clips the half that varies.
 *
 * Dropping the trailing "at the dropzone" / "in the air" / "on the mountain"
 * leaves "About 3 hours", which fits whole. The clause after a comma goes the
 * same way: "One day, around 6 hours" becomes "One day".
 *
 * Shortened here rather than in the database because the long form is correct
 * everywhere else it is printed, and a second duration column would be two
 * things to keep in step.
 * -------------------------------------------------------------------------- */
const short = (text) =>
  typeof text === "string"
    ? text.replace(/\s+(?:at|in|on)\s+the\s+.*$/i, "").replace(/,.*$/, "")
    : text;

const CardMediaChips = ({ fact, secondary, rating, reviewCount = 0 }) => {
  if (!fact && !secondary && !(reviewCount > 0)) return null;

  return (
    <div className="mediaChips">
      {fact ? <span className="mediaChip">{short(fact)}</span> : <span />}

      {reviewCount > 0 ? (
        <span className="mediaChip">
          <i className="icon-star text-10 text-yellow-1" />
          {/* One number, not five stars. At card size a row of stars is noise;
              the figure is what people actually compare. */}
          {(rating?.average ?? 0).toFixed(1)}
        </span>
      ) : (
        /* Products with no reviews yet — the trips — put a second fact in the
           corner the rating would have taken, so the card is not visibly
           missing something. An invented rating would be worse than none. */
        secondary && <span className="mediaChip">{short(secondary)}</span>
      )}
    </div>
  );
};

export default CardMediaChips;
