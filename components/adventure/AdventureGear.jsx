import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * "What you are wearing / breathing through / riding."
 *
 * The equipment block, and it is doing a job beyond description: for three of
 * these four sports the honest answer to "is this safe" is "here is the kit and
 * here is who checks it". Saying that plainly, with the reserve parachute and
 * the second regulator named, is more reassuring than any badge would be.
 *
 * On a light band rather than white, so it reads as a distinct passage between
 * the packages above it and the dropzones below.
 * -------------------------------------------------------------------------- */

const AdventureGear = ({ heading, intro, items = [] }) => {
  if (items.length === 0) return null;

  return (
    <section className="section-bg adventureGearBand layout-pt-lg layout-pb-lg">
      <div className="section-bg__item -mx-20 bg-light-2" />

      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-lg-8">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">{heading}</h2>
              {intro && (
                <p className="sectionTitle__text mt-5 sm:mt-0">{intro}</p>
              )}
            </div>
          </div>
        </div>

        <div className="row y-gap-30 pt-50">
          {items.map((item) => (
            /* ONE PER ROW ON A PHONE, NOT TWO.
               `col-6` gave each card about 165px of usable width, and the body
               copy here is two or three sentences of real explanation — at that
               width it set to four or five words a line, centred, with the two
               columns ending at different heights. That is the "too much text"
               shape. Full width turns each one into three tidy lines. */
            <div className="col-lg-3 col-md-6 col-12" key={item.id}>
              <div className="gearCard">
                <div className="gearCard__head">
                  <span className="gearCard__badge">
                    <HandIcon name={item.icon} size={26} />
                  </span>
                  <h3 className="gearCard__title">{item.title}</h3>
                </div>
                <p className="gearCard__text">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdventureGear;
