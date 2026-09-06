"use client";

/* -----------------------------------------------------------------------------
 * THE PHOTOGRAPH MOSAIC AT THE TOP OF A PRODUCT PAGE
 *
 * This used to be one photograph in a Swiper with a pair of arrows. Every trip
 * and experience in the catalogue carries three to eight pictures, and you saw
 * exactly one of them unless you noticed the arrows and clicked — which is the
 * whole reason the client kept asking for "more images on the detail page".
 *
 * A mosaic answers that without asking for a single click: one large frame and
 * up to four beside it, with the rest behind a count on the last tile. It is
 * the pattern on every booking site the client sent as reference.
 *
 * ONE TILE PROPORTION, AT EVERY COUNT. Every frame in the mosaic is 3:2, and
 * the large one is exactly two tiles wide by two tiles tall. That is the whole
 * geometry: the grid is N columns by two rows of equal cells, the hero occupies
 * a 2x2 block of them, and the rest fill in beside it. Nothing is stretched to
 * fit a gap, so no photograph is a different shape from its neighbour.
 *
 * The column count follows the number of pictures, and the container's aspect
 * ratio follows the column count — which is what keeps the cells square-on-3:2
 * once the 12px gaps are taken out of the rows:
 *
 *   1 photo     one 3:2 frame, full width
 *   2 photos    2 columns, 1 row      — hero, then one tile
 *   3 photos    3 columns, 2 rows     — hero 2x2, two tiles stacked beside it
 *   5 or more   4 columns, 2 rows     — hero 2x2, a 2x2 of tiles beside it
 *
 * FOUR PHOTOGRAPHS IS DELIBERATELY NOT AN ARRANGEMENT. Three tiles in a 2x2
 * leaves a hole, and every way of filling it — one tile spanning two columns,
 * one spanning two rows — puts a 3:1 or a 2:3 frame next to a row of 3:2 ones,
 * which is exactly the "one photo too large, one too small" the client was
 * looking at. A fourth picture goes behind the count on the last tile instead,
 * where it is one click away and the geometry stays true.
 *
 * EVERY PHOTOGRAPH IS IN THE LIGHTBOX, not only the five on screen. The ones
 * past the fifth are registered from a visually hidden list — PhotoSwipe reads
 * them from the same Gallery context, so "View gallery" opens the full set and
 * the count on the tile is the truth rather than a decoration.
 * -------------------------------------------------------------------------- */

import Image from "next/image";
import { Gallery, Item } from "react-photoswipe-gallery";

/* The square crop is 900x900 for every photograph on the site — see
   data/catalog/_helpers. PhotoSwipe needs the real numbers to size its stage,
   and a guess here is a lightbox that letterboxes or crops. */
const PHOTO = { width: 900, height: 900 };

/**
 * How many of the remaining photographs are shown, given how many there are.
 * See the note above for why three is not one of the answers.
 */
const visibleCount = (available) => {
  if (available >= 4) return 4;
  if (available === 3) return 2;
  return available;
};

/**
 * One tile. `overlay` is the "+N photos" plate, which only ever goes on the
 * last visible tile and only when there are more behind it.
 */
const Tile = ({ photo, className, sizes, priority = false, overlay = null }) => (
  <Item
    original={photo.src}
    thumbnail={photo.src}
    alt={photo.alt}
    width={PHOTO.width}
    height={PHOTO.height}
  >
    {({ ref, open }) => (
      <button
        type="button"
        ref={ref}
        onClick={open}
        className={`tourMosaic__tile ${className}`}
        /* The alt is the label: a button wrapping a decorative-by-position
           image still has to say what opening it shows you. */
        aria-label={photo.alt ? `Open ${photo.alt}` : "Open photo"}
      >
        <Image
          src={photo.src}
          alt={photo.alt || ""}
          width={PHOTO.width}
          height={PHOTO.height}
          sizes={sizes}
          priority={priority}
          className="tourMosaic__img"
        />
        {overlay}
      </button>
    )}
  </Item>
);

/**
 * @param {Array} props.photos  the gallery, already topped up from sibling
 *   products where the product's own set is short — see galleryPhotos in
 *   lib/catalog. Optional: without it the component falls back to whatever the
 *   product carries, which is what the template's own pages pass.
 */
export default function TourGallery({ tour, photos: given }) {
  /* `images` carries the alt text; `slideImg` is the same list as bare strings
     and is what the template's own pages still pass. Preferring the first means
     the photographs on a catalogue page are described, and the template pages
     keep working. */
  const photos =
    given?.length
      ? given
      : tour?.images?.length
        ? tour.images
        : (tour?.slideImg || []).map((src) => ({ src, alt: "" }));

  if (photos.length === 0) return null;

  const [hero, ...others] = photos;
  const shown = visibleCount(others.length);
  const visible = others.slice(0, shown);
  const hidden = others.slice(shown);
  /* The class carries the total on screen — 1, 2, 3 or 5 — because that is
     what the grid is shaped by. */
  const shape = visible.length + 1;

  return (
    /* FULL WIDTH, with the booking panel below it rather than beside it.
       The gallery used to sit in a col-xl-8 with the price card in the
       remaining third, which left the mosaic 954px wide on a 1440px screen and
       the price card floating in a column of its own with a screen of white
       under it. The photographs are the thing people came to look at, so they
       get the whole container; the price and the button follow as a bar. */
    <section className="pt-40">
      <div className="container">
        <Gallery options={{ bgOpacity: 0.94, showHideAnimationType: "zoom" }}>
          <div className={`tourMosaic tourMosaic--n${shape}`}>
            <Tile
              photo={hero}
              className="tourMosaic__hero"
              /* The largest image above the fold on the page — it is the LCP
                 element, so it is fetched with the document rather than after
                 the JavaScript that would otherwise reveal it. */
              priority
              sizes="(max-width: 991px) 100vw, 720px"
            />

            {visible.length > 0 && (
              <>
                {visible.map((photo, i) => {
                  const isLast = i === visible.length - 1;
                  const more = hidden.length;
                  return (
                    <Tile
                      key={photo.src + i}
                      photo={photo}
                      className="tourMosaic__cell"
                      sizes="(max-width: 991px) 25vw, 240px"
                      overlay={
                        isLast && more > 0 ? (
                          <span className="tourMosaic__more">
                            <span className="tourMosaic__moreCount">
                              +{more} photo{more === 1 ? "" : "s"}
                            </span>
                            <span className="tourMosaic__moreCta">
                              View gallery
                            </span>
                          </span>
                        ) : null
                      }
                    />
                  );
                })}
              </>
            )}
          </div>

          {/* Registered with PhotoSwipe, drawn nowhere. See the note at the
              top: this is what makes the count on the last tile true. */}
          {hidden.length > 0 && (
            <div className="tourMosaic__offstage" aria-hidden="true">
              {hidden.map((photo, i) => (
                <Item
                  key={photo.src + i}
                  original={photo.src}
                  thumbnail={photo.src}
                  alt={photo.alt}
                  width={PHOTO.width}
                  height={PHOTO.height}
                >
                  {({ ref, open }) => (
                    <span ref={ref} onClick={open} tabIndex={-1} />
                  )}
                </Item>
              ))}
            </div>
          )}
        </Gallery>
      </div>
    </section>
  );
}
