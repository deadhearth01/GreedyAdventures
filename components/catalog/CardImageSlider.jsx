"use client";

/* -----------------------------------------------------------------------------
 * The image slider inside a product card.
 *
 * Same markup the template used, with one addition: hovering the card starts it
 * cycling, and moving away stops it and returns to the first photo. Before this
 * you had to notice the small arrows and click through, so most people only
 * ever saw one picture of a package.
 *
 * WHAT THIS COMPONENT DOES AND DOES NOT RENDER
 *
 * It renders `.cardImage__content` and everything inside it. The `.cardImage
 * ratio ratio-1:1` box around it belongs to the caller, because the caller is
 * what decides the shape: /book wants a fixed 250px square beside a row of
 * text, a card in a grid wants a square that follows the column. Both are the
 * same slider in a different frame.
 *
 * Corners are inherited rather than set. `.cardImage` takes the card's radius,
 * `.cardImage__content` inherits it, and the photograph inherits it again — so
 * there is exactly one radius in play and no inner box drawing a second arc
 * inset from the first. Adding `rounded-4` in here would be that second arc.
 * -------------------------------------------------------------------------- */

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

/* Callers hand images over in two shapes and both are legitimate: /book passes
   the bare URLs it already had on `slideImg`, while a card built from the
   catalogue passes `toSlides` output, which carries the alt text with it.
   Normalising here means neither caller has to reshape its data — and an entry
   with no file is dropped rather than rendered, which is what was putting
   `src=""` on the page and making the browser refetch the document. */
const normalise = (images, fallbackAlt) =>
  (images || [])
    .map((entry) =>
      typeof entry === "string"
        ? { src: entry, alt: fallbackAlt }
        : { src: entry?.src || "", alt: entry?.alt || fallbackAlt }
    )
    .filter((slide) => slide.src);

const CardImageSlider = ({
  images = [],
  alt = "",
  width = 300,
  height = 300,
  /* Hand the Swiper instance up so the card can drive it. A card in a grid
     wants the whole card to be the hover target — reading the title should
     cycle the photographs too — and only the card knows where its own edges
     are. Callers that pass this should also pass `selfHover={false}`, or the
     slider resets as the pointer crosses from the picture onto the title. */
  onSwiper,
  selfHover = true,
}) => {
  const swiperRef = useRef(null);
  const rootRef = useRef(null);

  const slides = normalise(images, alt);
  if (slides.length === 0) return null;

  const many = slides.length > 1;

  const start = () => {
    // Nothing to cycle through with a single photo.
    if (!many) return;
    swiperRef.current?.autoplay?.start();
  };

  const stop = () => {
    swiperRef.current?.autoplay?.stop();
    swiperRef.current?.slideToLoop?.(0);
  };

  /* ON A TOUCH SCREEN THE CARDS CYCLE THEMSELVES
     The whole gallery is behind `hover` — point at a card and it plays. A phone
     has no pointer, so every card on every listing showed one photograph and
     the other two were unreachable unless you found the small arrows.

     Scrolling is the phone's equivalent of pointing: whichever card is in front
     of you is the one you are looking at. An IntersectionObserver starts the
     card that is mostly on screen and stops the ones that are not, so the
     images cycle as the page moves and nothing plays off-screen burning
     battery on decode.

     Guarded on `hover: none` so a desktop still behaves exactly as before —
     one card playing, the one under the cursor. */
  useEffect(() => {
    if (!many) return;
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const touch = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!touch || reduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) swiperRef.current?.autoplay?.start();
        else {
          swiperRef.current?.autoplay?.stop();
          swiperRef.current?.slideToLoop?.(0);
        }
      },
      /* 0.6 rather than any sliver: with a low threshold every card in a
         scrolling row plays at once, which is a page full of flicking
         photographs and no sense of which one you are looking at. */
      { threshold: 0.6 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [many]);

  return (
    <div
      ref={rootRef}
      className="cardImage__content custom_inside-slider"
      onMouseEnter={selfHover ? start : undefined}
      onMouseLeave={selfHover ? stop : undefined}
    >
      {/* NO PAGINATION DOTS.
          Swiper's default pagination renders inside the slider and stays lit at
          every width, so a card on /learn or /adventure-trips carried a strip
          of white bars across the bottom of its photograph that the identical
          card on the homepage does not have — the homepage carousel hands its
          pagination an element outside the picture. That strip was the visible
          difference between the two cards, and the client read it as the pages
          using a different card. They use the same one now.

          The photographs still cycle: on a pointer while the card is hovered,
          and on a touch screen while the card is the one on screen (see the
          observer above). */}
      <Swiper
        className="cardImage-slider"
        modules={[Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Off until the pointer is over the card.
          swiper.autoplay?.stop();
          onSwiper?.(swiper);
        }}
        autoplay={{ delay: 1200, disableOnInteraction: false }}
        /* Looping a single slide makes Swiper clone it and warn. */
        loop={many}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={`${slide.src}-${i}`}>
            <Image
              width={width}
              height={height}
              className="col-12 js-lazy"
              src={slide.src}
              alt={slide.alt}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* One photograph needs no controls, and drawing them anyway is how you
          end up with dead arrows on a card.

          THE ARROWS DRIVE THE INSTANCE DIRECTLY, rather than going through
          Swiper's Navigation module. That module wants either a CSS selector or
          an element, and both were wrong here. A selector has to be unique per
          card, which means minting an id and threading it through every caller
          — and two cards that end up sharing one quietly drive each other.
          Element refs avoid that but have to exist when Swiper initialises, and
          wiring them through `onBeforeInit` left the arrows rendered and inert:
          they looked right and did nothing.

          Calling `slideNext` on the instance we already hold has neither
          problem. It cannot collide, and there is no initialisation order to
          get wrong.

          `preventDefault` because the whole card is a link: without it,
          stepping to the next photograph navigates to the product. */}
      {many && (
        <div className="custom_inside-slider">
          <button
            type="button"
            aria-label="Previous photo"
            className="slick_arrow-between slick_arrow -prev arrow-md flex-center button -blue-1 bg-white shadow-1 size-30 rounded-full sm:d-none"
            onClick={(e) => {
              e.preventDefault();
              swiperRef.current?.slidePrev();
            }}
          >
            <span className="icon icon-chevron-left text-12" />
          </button>

          <button
            type="button"
            aria-label="Next photo"
            className="slick_arrow-between slick_arrow -next arrow-md flex-center button -blue-1 bg-white shadow-1 size-30 rounded-full sm:d-none"
            onClick={(e) => {
              e.preventDefault();
              swiperRef.current?.slideNext();
            }}
          >
            <span className="icon icon-chevron-right text-12" />
          </button>
        </div>
      )}
    </div>
  );
};

export default CardImageSlider;
