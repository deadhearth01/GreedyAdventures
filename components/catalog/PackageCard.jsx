"use client";

/* -----------------------------------------------------------------------------
 * The package card used by /learn and /adventure-trips.
 *
 * Both pages sell a small number of considered, multi-day products, so they get
 * a readable grid rather than the filter-sidebar list that /book uses. One card
 * for both so the two pages cannot drift apart.
 *
 * `meta` is the line that differs between them: a course shows its length, a
 * trip shows its next departure and how many seats are left.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { useRef } from "react";

import CardFooter from "@/components/catalog/CardFooter";
import CardImageSlider from "@/components/catalog/CardImageSlider";
import CardMediaChips from "@/components/catalog/CardMediaChips";
import { toSlides } from "@/data/catalog/_helpers";
import { hasPriceRange, getRatingFor } from "@/lib/catalog";

/**
 * @param {object} props.item   an experience, course or group trip
 * @param {string} props.meta   the factual chip: a course shows its length, a
 *                              trip its next departure and seats left
 * @param {string} props.type   product type, for looking up the real rating
 */
const PackageCard = ({ item, href, meta, badge, type = "course" }) => {
  const rating = getRatingFor(type, item.id);
  const swiper = useRef(null);

  /* Every photograph the product has, not only the first. Courses and trips
     carry two or three; the card was showing one of them and the rest were
     only reachable by opening the product.

     `toSlides` rather than mapping over images_json by hand — it already does
     exactly this, including tolerating a bare filename string and dropping
     entries with no file, and a second copy of that logic here is how the two
     drift apart. */
  const images = toSlides(item.images_json, "square");

  return (
    /* FOUR ACROSS, NOT THREE.
       This was `col-lg-4`, which put three cards in a 1146px container and made
       each one 362px wide — a card half again the size of the same card on the
       homepage, where the carousel shows four. The client's note was that the
       listing pages "look so big and take more space"; that is the arithmetic
       behind it. A seven-course page also ran to three rows with two empty
       slots on the last, where four across leaves one.

       col-xl rather than col-lg for the four-up step: below 1200px a 4-up row
       gives 250px columns, which is where the two-line course titles start
       breaking badly. */
    <div className="col-xl-3 col-lg-4 col-md-6">
      {/* SAME CARD AS THE HOMEPAGE, NOT A SECOND ONE
          This used to be `productCard rounded-4 border-light overflow-hidden`
          with a 3:2 photograph running flush to a 1px border. The homepage
          cards are `tourCard -type-1 productCard rounded-4`: no border, and a
          1:1 photograph inset with its own corner.

          Two card designs, and you met them one page apart — /learn and
          /adventure-trips looked like a different site from the homepage. That
          is not a styling detail, it is two components that were never the
          same object.

          The homepage version is the one that was signed off, so this adopts
          its classes wholesale rather than approximating them. Anything that
          changes about the card now changes in one stylesheet for both.

          `hover-inside-slider` is what reveals the photo arrows on hover; it
          has to be on the card, because the card is what you hover. */}
      <Link
        href={href}
        className="tourCard -type-1 productCard rounded-4 hover-inside-slider d-block h-full"
        /* The images cycle while the pointer is on the card and reset when it
           leaves, so you come back to a card showing the same photograph you
           first saw rather than wherever the loop happened to stop. The handler
           is here rather than on the slider because the whole card is the
           hover target — reading the title should cycle the pictures too. */
        onMouseEnter={() => swiper.current?.autoplay?.start()}
        onMouseLeave={() => {
          swiper.current?.autoplay?.stop();
          swiper.current?.slideToLoop?.(0);
        }}
      >
        <div className="tourCard__image productCard__media">
          {/* The `.cardImage ratio ratio-1:1` frame belongs here rather than
              inside the slider, because the frame is what differs between the
              places the slider is used — /book puts the same slider in a fixed
              250px square beside a row of text.

              Both classes are load-bearing: `ratio` supplies the ::before that
              reserves the height, `ratio-1:1` only sets its padding-bottom.
              With the modifier alone the ::before has no `content`, never
              renders, and the box collapses to zero — every photograph on the
              page vanishes while the markup still looks right in the
              inspector. */}
          <div className="cardImage ratio ratio-1:1">
            <CardImageSlider
              images={images}
              alt={item.title}
              /* The card owns the hover, so the slider must not also reset
                 itself when the pointer crosses onto the title. */
              selfHover={false}
              onSwiper={(instance) => {
                swiper.current = instance;
              }}
            />
          </div>

          {/* The length and the rating go on the photograph, so the block below
              is title, place and price — three lines that read as one unit. */}
          <CardMediaChips
            fact={meta}
            rating={rating}
            reviewCount={rating?.count ?? 0}
          />
        </div>

        {/* mt-10 and no side padding, because the photograph above is inset and
            the text lines up with the card's own edge — the same block the
            homepage uses. `px-20 py-20` was correct for a bordered card and
            wrong for this one. */}
        <div className="tourCard__content productCard__body mt-10">
          {badge && (
            <div className="text-13 fw-500 text-blue-1">{badge}</div>
          )}

          <h4 className="tourCard__title productCard__title">{item.title}</h4>
          {/* One card stands for the whole group of tiers — see
              collapsePackages. Without this, "From &#3647;9,500" reads as the only
              price rather than the entry one. */}
          {item.package_count > 1 && (
            <span className="packageBadge">
              {item.package_count} packages available
            </span>
          )}
          <p className="productCard__meta">{item.location_display}</p>

          <CardFooter
            prefix={hasPriceRange(item) ? "From" : ""}
            amount={item.price}
            from={item.currency}
          />
        </div>
      </Link>
    </div>
  );
};

export default PackageCard;
