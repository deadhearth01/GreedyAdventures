// Trace only the canopy. SVG clipping uses the photo's native coordinates,
// avoiding the alpha/luminance ambiguity of a full-frame raster mask.
export default function TripCanopy() {
  return <>
    <svg className="heroBanner__foreground heroBanner__canopy heroBanner__canopy--wide" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <defs><clipPath id="trips-canopy-wide"><path d="M421 458C408 414 447 346 504 322C546 303 610 297 651 309C695 320 720 345 727 375C733 399 723 422 706 430L695 427C686 390 655 350 618 348C560 345 480 392 432 460Z" /></clipPath></defs>
      <image href="/img/editorial/trips-multisport.webp" width="1536" height="1024" clipPath="url(#trips-canopy-wide)" />
    </svg>
    <svg className="heroBanner__foreground heroBanner__canopy heroBanner__canopy--phone" viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs><clipPath id="trips-canopy-phone"><path d="M311 739C297 716 309 673 346 649C374 630 405 626 428 629C465 632 492 651 498 677C502 694 496 707 485 713L478 712C466 679 447 659 424 660C386 664 345 692 317 740Z" /></clipPath></defs>
      <image href="/img/editorial/trips-multisport-mobile.webp" width="1024" height="1536" clipPath="url(#trips-canopy-phone)" />
    </svg>
  </>;
}
