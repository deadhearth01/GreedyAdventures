/* -----------------------------------------------------------------------------
 * The banner across the bottom of the footer.
 *
 * The client's artwork — a wingsuit flyer in a lotus. It closes the page on the
 * brand rather than on a copyright line, which is the last thing anyone sees
 * and the only part of the footer nobody reads.
 *
 * DELIVERED IN TWO WIDTHS AND TWO FORMATS
 *
 * The original is a 6336px PNG weighing four megabytes, for a decorative strip
 * at the very bottom of every page on the site. It is mostly flat colour and
 * soft gradient, which is the case webp handles best — 41 KB at 1920px, about a
 * hundredth of the original. The jpg is there for anything that cannot take
 * webp; the browser picks and only ever fetches one.
 *
 * `aria-hidden` and an empty alt: it is decoration, and it says nothing the
 * footer above it has not already said in words.
 * -------------------------------------------------------------------------- */

const FooterBanner = () => (
  <div className="footerBanner" aria-hidden="true">
    <picture>
      <source
        media="(max-width: 767px)"
        type="image/webp"
        srcSet="/img/footer/shiva-banner-sm.webp"
      />
      <source
        media="(max-width: 767px)"
        srcSet="/img/footer/shiva-banner-sm.jpg"
      />
      <source type="image/webp" srcSet="/img/footer/shiva-banner.webp" />
      <img
        src="/img/footer/shiva-banner.jpg"
        alt=""
        className="footerBanner__image"
        loading="lazy"
        decoding="async"
      />
    </picture>
  </div>
);

export default FooterBanner;
