/* -----------------------------------------------------------------------------
 * The footer link columns.
 *
 * Columns and links come from data/catalog/navigation.js. The "Experiences"
 * column has a `source`, so it lists the live packages and courses
 * automatically — add an experience and it appears in the footer.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import { footerColumns } from "@/data/catalog/navigation";
import { getFooterColumns } from "@/lib/catalog";

const columns = getFooterColumns(footerColumns);

const FooterContent = () => (
  <>
    {columns.map((column) => (
      <div className="col-lg-4 col-sm-6" key={column.id}>
        <h5 className="text-16 fw-500 mb-30">{column.title}</h5>
        <div className="d-flex y-gap-10 flex-column">
          {column.links.map((link) => (
            <Link href={link.href} key={link.id}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    ))}
  </>
);

export default FooterContent;
