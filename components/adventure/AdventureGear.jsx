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
            <div className="col-lg-3 col-sm-6" key={item.id}>
              <div className="gearCard">
                <HandIcon name={item.icon} size={38} className="gearCard__icon" />
                <h3 className="gearCard__title">{item.title}</h3>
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
