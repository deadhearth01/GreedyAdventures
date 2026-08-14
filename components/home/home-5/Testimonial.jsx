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

const ReviewCard = ({ review, open, onToggle }) => (
  <button
    type="button"
    className={`reviewCard reviewCard--interactive ${open ? "is-open" : ""}`}
    onClick={onToggle}
    aria-expanded={open}
  >
    <span className="reviewCard__person">
      <img
        className="reviewCard__avatar"
        src={review.user_avatar}
        alt=""
        width="48"
        height="48"
        loading="lazy"
      />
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
