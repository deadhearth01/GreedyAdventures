/* -----------------------------------------------------------------------------
 * Phone and email in the footer. Both from data/catalog/site.js.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";
import { waLink, mailLink } from "@/lib/whatsapp";

const ContactInfo = () => {
  const items = [
    {
      id: 1,
      title: "WhatsApp booking",
      href: waLink(),
      text: site.contact.phone_display,
      external: true,
    },
    {
      id: 2,
      title: "Prefer email?",
      href: mailLink(),
      text: site.contact.email,
      external: false,
    },
  ];

  return (
    <>
      {items.map((item) => (
        <div className="col-sm-6" key={item.id}>
          <div className="text-14">{item.title}</div>
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener" : undefined}
            className="text-18 fw-500 mt-5"
          >
            {item.text}
          </a>
        </div>
      ))}
    </>
  );
};

export default ContactInfo;
