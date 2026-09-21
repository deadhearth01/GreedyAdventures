"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HandIcon from "@/components/icons/HandIcon";
import ScrollerNav from "@/components/common/ScrollerNav";
import CardFooter from "@/components/catalog/CardFooter";
import CardMediaChips from "@/components/catalog/CardMediaChips";

gsap.registerPlugin(ScrollTrigger);

/* -----------------------------------------------------------------------------
 * FEATURED ADVENTURE TRIPS
 *
 * The section opens as one wide panel of film — all four adventures cut
 * together — and collapses into a card as you scroll, revealing the trips
 * beside it.
 *
 * WHY IT IS BUILT THIS WAY
 *
 * The reel is doing a job the old square promo tile could not. Four adventures
 * is a hard thing to say in a headline and an easy thing to show in twelve
 * seconds of footage: you fall, you fly, you dive, you ride. Someone who only
 * came for skydiving learns the other three exist without reading a word.
 *
 * The collapse is not decoration either. It is the section explaining its own
 * layout — the film is the subject until you have seen it, and then it steps
 * aside and becomes the label on a column of trips. Doing that on scroll rather
 * than on a timer means it happens at the reader's pace, and reverses if they
 * scroll back.
 *
 * WHY SCRUB RATHER THAN A TRIGGERED ANIMATION
 *
 * `scrub` ties the tween's playhead to scroll position, so the panel is
 * genuinely being dragged rather than being set off by a threshold and then
 * running on its own clock. The difference is obvious the moment someone
 * scrolls slowly or changes direction mid-way — a triggered animation ignores
 * them, a scrubbed one follows.
 *
 * WHAT IT DELIBERATELY DOES NOT DO
 *
 * It does not pin the section or add scroll length. Scroll-jacking a homepage
 * band costs the reader a screen of scrolling they did not ask to spend, and
 * the effect is not worth that. The whole move happens inside the distance the
 * section was already going to travel.
 * -------------------------------------------------------------------------- */

/* Which hand-drawn mark belongs to which adventure. Derived from the trip's own
   adventure rather than its title, so a trip named "Powder Week" still gets the
   snowboard mark. */
const ADVENTURE_ICON = {
  skydiving: "parachute",
  paragliding: "paraglider",
  "scuba-diving": "regulator",
  snowboarding: "snowboarding",
};

/* The same card as Featured experiences — deliberately the same markup and the
   same classes, not a lookalike. Two card styles a screen apart makes a page
   look assembled from parts; and the moment they are two implementations, they
   start drifting the first time either is touched.
   What is added here is the adventure tag, since which of the four this is, is
   the one thing a trip has to say that an experience does not. */
const TripCard = ({ trip }) => (
  <Link href={trip.href} className="tripCard tourCard -type-1 productCard rounded-4">
    <div className="tourCard__image productCard__media">
      <div className="cardImage ratio ratio-1:1">
        <div className="cardImage__content">
          <img
            className="rounded-4 col-12 js-lazy"
            src={trip.image}
            alt={trip.imageAlt || ""}
            loading="lazy"
          />
        </div>
      </div>

      {/* Adventure tag, in the corner the experience cards use for "Best
          seller". Carries the hand-drawn mark so the four are separable at a
          glance rather than by reading. */}
      <div className="cardImage__leftBadge">
        <div className="tripCard__tag">
          <HandIcon name={ADVENTURE_ICON[trip.adventureSlug] || "compass"} size={18} />
          {trip.adventureName}
        </div>
      </div>

      <CardMediaChips
        fact={trip.duration}
        secondary={trip.seats != null ? `${trip.seats} places` : null}
      />
    </div>

    <div className="tourCard__content productCard__body mt-10">
      <h4 className="tourCard__title productCard__title text-dark-1 text-18 lh-16 fw-500">
        {trip.title}
      </h4>
      <p className="productCard__meta">{trip.location}</p>
      {/* `trip.price` is the formatted THB string the page passes down; the
          card needs the number so it can follow the reader's currency. */}
      <CardFooter amount={trip.amount} from="THB" price={trip.price} />
    </div>
  </Link>
);

const FeaturedTrips = ({ trips = [], heading, subtitle, cta }) => {
  const root = useRef(null);
  const reel = useRef(null);
  const rail = useRef(null);

  /* --- the collapse ------------------------------------------------------- */
  useEffect(() => {
    const node = root.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1200px)").matches;

    /* Reduced motion gets the finished state. The layout is the point, not the
       movement, and the finished state is the layout. */
    if (reduced) {
      node.style.setProperty("--collapse", "1");
      return;
    }

    const context = gsap.context(() => {
      if (wide) {
        /* DESKTOP — the panel gives up its width, right to left. Not pinned:
           scroll-jacking a homepage band costs the reader a screen they did not
           ask to spend, and the whole move fits inside the distance the section
           was already travelling. */
        gsap.fromTo(
          node,
          { "--collapse": 0 },
          {
            "--collapse": 1,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              /* Starts once the section is properly on screen and finishes
                 before it leaves, so the whole move is visible. Tied to the
                 section rather than the viewport, so it behaves the same on a
                 laptop and a tall monitor. */
              start: "top 78%",
              end: "top 22%",
              scrub: 0.6,
            },
          }
        );
        return;
      }

      /* PHONE AND TABLET — the film gives up its HEIGHT instead, shrinking from
         the bottom up until it is the band that labels the row, revealing the
         cards underneath.

         NOT PINNED, and that is a correction rather than a preference. Pinning
         made the move read better in isolation and left a screen of empty white
         under the section: `pinSpacing` reserves the full pin distance, but the
         section's own height *shrinks* as the film collapses, so the spacer was
         sized for a tall section that no longer existed by the time the pin
         released. Every combination of end distance and spacing trades one gap
         for another, because the thing being pinned is the thing changing
         height.

         Scrubbed without a pin, the film still visibly gives up its height as
         you scroll — the collapse is tied to scroll position either way — and
         the section occupies exactly the room it needs. */
      const reelEl = reel.current;

      /* 16:9 of the reel's own measured width. A percentage cannot resolve
         against width inside a height calc, so the short height is written back
         as a pixel value and re-measured on resize. */
      const setShort = () => {
        if (!reelEl) return;
        const w = reelEl.getBoundingClientRect().width;
        if (w > 0) node.style.setProperty("--reel-short", `${Math.round(w * 9 / 16)}px`);
      };
      setShort();

      gsap.fromTo(
        node,
        { "--collapse": 0 },
        {
          "--collapse": 1,
          ease: "none",
          scrollTrigger: {
            /* The REEL, not the section. Tied to the section, the range was
               measured from the section's top — which is above the heading, the
               subtitle and the arrows — so the collapse had already finished by
               the time the film itself scrolled into view and the reader only
               ever saw the finished state.

               Anchored to the film, the whole move happens while the film is on
               screen: it is at its tallest as it enters and has become the band
               by the time it reaches the upper third. */
            trigger: reelEl || node,
            start: "top 88%",
            end: "top 26%",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onRefresh: setShort,
          },
        }
      );
    }, node);

    return () => context.revert();
  }, [trips.length]);

  /* --- keep the panel exactly as tall as a card ---------------------------- */
  /* The card has no fixed height any more — it is the shared product card, so
     its height is a 1:1 photograph plus however much room the title, the place
     and the price need. That total is not a number this stylesheet can know:
     it moves with the font, with a title that wraps to two lines, with the
     viewport.
     So it is measured. The reel's collapsed height is whatever a real card
     currently is, which is the only way the two columns finish on the same
     line rather than near it. */
  useEffect(() => {
    const node = root.current;
    const card = node?.querySelector(".tripCard");
    if (!node || !card) return;

    const sync = () => {
      const height = Math.round(card.getBoundingClientRect().height);
      if (height > 0) node.style.setProperty("--card-h", `${height}px`);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(card);
    // A late-loading card photograph changes the height after the first pass.
    const image = card.querySelector("img");
    if (image && !image.complete) image.addEventListener("load", sync, { once: true });

    return () => observer.disconnect();
  }, [trips.length]);

  /* --- drag the rail ------------------------------------------------------ */
  /* Replaces the prev/next buttons. A row of cards that can be pushed is more
     obvious than two arrows, and it is the interaction people already use on a
     trackpad and a phone. The buttons are gone entirely rather than hidden —
     two ways to do one thing is how carousels end up with a dead control. */
  useEffect(() => {
    const el = rail.current;
    if (!el) return;

    /* Far enough that it cannot be the wobble of a click, close enough that a
       deliberate push starts moving immediately. */
    const DRAG_THRESHOLD = 6;

    let down = false;
    let startX = 0;
    let startScroll = 0;
    let moved = 0;

    const onPointerDown = (event) => {
      // Let the browser handle touch: it already drags this natively, and
      // taking it over breaks momentum.
      if (event.pointerType === "touch") return;
      down = true;
      moved = 0;
      startX = event.clientX;
      startScroll = el.scrollLeft;
      /* No pointer capture here, deliberately. Capturing on pointerdown routes
         every later event to the rail, so the pointerup never lands on the card
         and the browser never generates a click — which made the cards look
         draggable and completely unclickable. Capture is taken below, only once
         the pointer has actually moved far enough to be a drag. */
      el.classList.add("is-dragging");
    };

    const onPointerMove = (event) => {
      if (!down) return;
      const dx = event.clientX - startX;
      moved = Math.abs(dx);

      // Below the threshold this is still a click in progress; leave it alone.
      if (moved <= DRAG_THRESHOLD) return;

      if (!el.hasPointerCapture(event.pointerId)) {
        el.setPointerCapture(event.pointerId);
      }
      el.scrollLeft = startScroll - dx;
    };

    const end = (event) => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
      try {
        el.releasePointerCapture(event.pointerId);
      } catch {}
    };

    /* A drag that ends over a card would otherwise follow its link. Past the
       threshold it was a drag; below it, the click is left to do its job. */
    const onClickCapture = (event) => {
      if (moved > DRAG_THRESHOLD) {
        event.preventDefault();
        event.stopPropagation();
      }
      moved = 0;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("click", onClickCapture, true);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      el.removeEventListener("click", onClickCapture, true);
    };
  }, [trips.length]);

  if (!trips.length) return null;

  return (
    <section className="tripsBand" ref={root}>
      <div className="container">
        <header className="tripsBand__head">
          <div>
            <h2 className="tripsBand__title">
              <HandIcon name="tent" size={30} className="tripsBand__titleIcon" />
              {heading}
            </h2>
            {subtitle && <p className="tripsBand__subtitle">{subtitle}</p>}
          </div>

          {/* Same arrows as every other section on the page, and in the same
              order — arrows first, then the link off the page. `always`
              because this rail scrolls at every width, unlike the shop and
              guides rows which are a static grid on a desktop. */}
          <div className="tripsBand__actions">
            <ScrollerNav targetId="tripsRail" always />
            {cta?.href && (
            <Link href={cta.href} className="tripsBand__cta">
              {cta.label}
              <i className="icon-arrow-top-right ml-10" />
            </Link>
            )}
          </div>
        </header>

        <div className="tripsBand__grid">
          {/* THE REEL. Autoplay needs muted + playsInline or iOS refuses and
              Chrome pauses it; the poster covers the gap before the first
              frame decodes.

              preload="none" is a lie the browser ignores here: autoPlay means
              "start playing as soon as you can", which means "fetch it now".
              The 2.4 MB file was landing on every homepage visit regardless —
              on a phone as well, where it is displayed about 380px wide.

              So the size is chosen the way the hero reel already chooses it,
              with a media query on the source. A phone takes the 720p cut at
              656 KB instead of the 2.4 MB master. Ordering matters: the browser
              takes the FIRST source whose media matches, so the desktop file
              has to be listed first with its own condition. */}
          <div className="tripsBand__reel" ref={reel}>
            <video
              className="tripsBand__video"
              poster="/video/adventure-reel-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              aria-label="Skydiving, paragliding, diving and snowboarding"
            >
              <source
                src="/video/adventure-reel.mp4"
                type="video/mp4"
                media="(min-width: 768px)"
              />
              <source src="/video/adventure-reel-720.mp4" type="video/mp4" />
            </video>
            <div className="tripsBand__reelOverlay" />
            {/* No caption over the footage. The clips say what they are — a
                canopy, a reef, a snowfield — and a label on top of that is the
                page explaining a picture to someone already looking at it. */}
            <div className="tripsBand__reelCopy">
              <p className="tripsBand__reelTitle">Sky, sea and snow</p>
            </div>
          </div>

          {/* THE TRIPS */}
          <div className="tripsBand__rail" id="tripsRail" ref={rail}>
            {trips.map((trip) => (
              <TripCard key={trip.href} trip={trip} />
            ))}
          </div>
        </div>

        <p className="tripsBand__hint" aria-hidden="true">
          Drag to see more
        </p>
      </div>
    </section>
  );
};

export default FeaturedTrips;
