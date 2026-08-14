import { testimonial3 } from "../../../data/testimonialData";

/* -----------------------------------------------------------------------------
 * What people said after they landed.
 *
 * This was a single centred quote at a time: one avatar floating over an
 * oversized quote mark, the text underneath, and arrows to page through. One
 * review on screen reads as one review — the whole point of this section is
 * that a lot of people have done this and come back happy, and a carousel hides
 * that behind a click.
 *
 * Four cards side by side, on the pattern from the reference sites: the
 * person's photograph, who they are, what they did, and what they said.
 * -------------------------------------------------------------------------- */

const Testimonial = () => (
  <div className="row y-gap-30">
    {testimonial3.map((item) => (
      <div className="col-lg-3 col-md-6" key={item.id}>
        <figure className="reviewCard h-full">
          <figcaption className="reviewCard__person">
            <img
              className="reviewCard__avatar"
              src={item.avatar}
              alt={item.name}
              width="48"
              height="48"
              loading="lazy"
            />
            <span className="reviewCard__identity">
              <span className="reviewCard__name">{item.name}</span>
              <span className="reviewCard__context">{item.designation}</span>
            </span>
          </figcaption>

          {/* The package they booked. Useful context, and it stops every card
              reading as the same generic praise. */}
          <span className="reviewCard__product">{item.meta}</span>

          <blockquote className="reviewCard__quote">{item.text}</blockquote>
        </figure>
      </div>
    ))}
  </div>
);

export default Testimonial;
