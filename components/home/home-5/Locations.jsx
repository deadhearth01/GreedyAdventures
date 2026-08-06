/* -----------------------------------------------------------------------------
 * Homepage section 3 — the country blocks from the client's plan.
 *
 * The template's card, reading real countries from the catalog, with a count of
 * what actually runs in each one. It used to read the template's carousel data
 * and link every card to the same list page.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import { img } from "@/data/catalog/_helpers";
import { buildHref, getCountries, getProductsByCountry } from "@/lib/catalog";

const Locations = ({ limit = 4 }) => {
  const countries = getCountries()
    .filter((c) => c.is_featured)
    .slice(0, limit);

  return (
    <>
      {countries.map((country, i) => {
        const { experiences, courses, trips } = getProductsByCountry(country.id);
        const count = experiences.length + courses.length + trips.length;

        return (
          <div
            className="col-xl-3 col-lg-4 col-md-6"
            key={country.id}
            data-aos="fade"
            data-aos-delay={i * 100}
          >
            <Link
              href={buildHref("country", country)}
              className="destCard -type-1 d-block"
            >
              <div className="row x-gap-20 y-gap-20 items-center">
                <div className="col-auto">
                  <div className="destCard__image rounded-4">
                    <img
                      className="size-100 rounded-4"
                      src={img(country.card_image?.file, "square")}
                      alt={country.card_image?.alt || country.name}
                    />
                  </div>
                </div>
                <div className="col-auto">
                  <div className="text-18 fw-500">{country.name}</div>
                  <div className="text-14 lh-14 text-light-1 mt-5">
                    {count > 0
                      ? `${count} ${count === 1 ? "package" : "packages"}`
                      : "Opening soon"}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </>
  );
};

export default Locations;
