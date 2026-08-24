"use client";

import { useState } from "react";

import reviews from "@/data/catalog/reviews";

/* -----------------------------------------------------------------------------
 * What people said after they landed.
 *
 * A slow horizontal band rather than a grid or a carousel with arrows. Two
 * reasons. Fourteen reviews in a static grid is a wall nobody reads; four in a
 * carousel makes it look like four people have ever booked. A band that drifts
 * past shows volume without demanding anything — you glance at it, you get the
 * point, and if something catches your eye you can stop it.
 *
 * The interaction is deliberate: pointing at the band pauses it, and clicking a
 * card opens it. Opening on hover would mean cards expanding under the cursor
 * as they drift past, which is exactly the kind of thing that makes a page feel
 * like it is fighting you. Clicking is a decision; hovering is not.
 * -------------------------------------------------------------------------- */

/* -----------------------------------------------------------------------------
 * THE AVATAR
 *
 * These used to be five photographs from the client's library, cycled across
 * fourteen reviews. Only one of the five was a portrait. The others were a
 * helicopter on a lawn, a group of three people, a tandem pair in freefall too
 * far away to have a face, and a kit-up scene — all cropped to a 48px circle.
 *
 * So "Vikram S., AFF graduate" had a photograph of a helicopter for a face, and
 * two other reviewers shared a photo of the same three strangers.
 *
 * A monogram is the honest fix, not a nicer photograph. These reviews are
 * placeholder copy (see docs/content-to-confirm.md) — attaching a stock face to
 * an invented name is inventing a person, and when the real reviews arrive the
 * names change but the faces would not. Initials carry the same "a person said
 * this" signal without claiming anything that is not true.
 *
 * The colour is derived from the name, so it is stable per reviewer and two
 * cards side by side are unlikely to match.
 * -------------------------------------------------------------------------- */

const AVATAR_TINTS = ["a", "b", "c", "d"];

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .replace(/[^A-Za-z]/g, "")
    .toUpperCase() || "?";

/* Sum of char codes rather than anything cleverer: it only has to be stable and
   spread four ways. */
const tintFor = (name = "") => {
  let total = 0;
  for (let i = 0; i < name.length; i += 1) total += name.charCodeAt(i);
  return AVATAR_TINTS[total % AVATAR_TINTS.length];
};

const ReviewCard = ({ review, open, onToggle }) => (
  <button
    type="button"
    className={`reviewCard reviewCard--interactive ${open ? "is-open" : ""}`}
    onClick={onToggle}
    aria-expanded={open}
  >
    <span className="reviewCard__person">
      <span
        className={`reviewCard__avatar reviewCard__avatar--${tintFor(review.user_name)}`}
        aria-hidden="true"
      >
        {initials(review.user_name)}
      </span>
      <span className="reviewCard__identity">
        <span className="reviewCard__name">{review.user_name}</span>
        <span className="reviewCard__context">{review.user_context}</span>
      </span>
    </span>

    <span className="reviewCard__stars" aria-label={`${review.rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i
          key={n}
          className={`icon-star text-10 ${
            n <= review.rating ? "text-yellow-1" : "text-light-1"
          }`}
        />
      ))}
    </span>

    <span className="reviewCard__quote">{review.comment}</span>

    <span className="reviewCard__more">{open ? "Show less" : "Read more"}</span>
  </button>
);

const Testimonial = () => {
  const [openId, setOpenId] = useState(null);
  const published = reviews.filter((review) => review.status === "approved");

  // The band is the same list twice. When the first copy has travelled its own
  // width the animation restarts, and because the second copy is identical the
  // seam is invisible — that is what makes it read as continuous rather than
  // as a loop.
  const band = [...published, ...published];

  return (
    <div
      className={`reviewBand ${openId !== null ? "is-paused" : ""}`}
      /* A card that scrolls out from under you while you are reading it is
         worse than no animation at all. */
    >
      <div className="reviewBand__track">
        {band.map((review, index) => (
          <ReviewCard
            key={`${review.id}-${index}`}
            review={review}
            open={openId === `${review.id}-${index}`}
            onToggle={() =>
              setOpenId((current) =>
                current === `${review.id}-${index}` ? null : `${review.id}-${index}`
              )
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
