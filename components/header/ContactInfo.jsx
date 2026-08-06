/* -----------------------------------------------------------------------------
 * The phone and email block in the mobile drawer.
 * Both come from data/catalog/site.js, so the number is written once.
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
        <div className="mb-20" key={item.id}>
          <div className="text-14">{item.title}</div>
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener" : undefined}
            className="text-18 fw-500 text-dark-1 mt-5"
          >
            {item.text}
          </a>
        </div>
      ))}
    </>
  );
};

export default ContactInfo;
