/* -----------------------------------------------------------------------------
 * The address / phone / email strip on the contact page.
 * Everything comes from data/catalog/site.js.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";
import { waLink, mailLink } from "@/lib/whatsapp";

const Address = () => {
  const blocks = [
    {
      id: 1,
      colClass: "col-lg-3",
      title: "Address",
      content: site.contact.address_lines.join(", "),
    },
    {
      id: 2,
      colClass: "col-auto",
      title: "WhatsApp booking",
      content: (
        <a href={waLink()} target="_blank" rel="noopener">
          {site.contact.phone_display}
        </a>
      ),
    },
    {
      id: 3,
      colClass: "col-auto",
      title: "Prefer email?",
      content: <a href={mailLink()}>{site.contact.email}</a>,
    },
  ];

  return (
    <>
      {blocks.map((item) => (
        <div className={item.colClass} key={item.id}>
          <div className="text-14 text-light-1">{item.title}</div>
          <div className="text-18 fw-500 mt-10 contactChannels">{item.content}</div>
        </div>
      ))}
    </>
  );
};

export default Address;
