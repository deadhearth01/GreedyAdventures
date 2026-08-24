/* -----------------------------------------------------------------------------
 * Footer contact tiles.
 *
 * Greedy has no mobile app, so the template's App Store / Play Store buttons
 * are the two channels people actually book on. The number and address come
 * from data/catalog/site.js.
 *
 * Icons are inline SVG because the theme's icon font has no WhatsApp or
 * envelope glyph.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";
import { waLink, mailLink } from "@/lib/whatsapp";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.84 9.84 0 0 0 4.68 1.19c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 1.8c2.15 0 4.17.84 5.69 2.36a7.98 7.98 0 0 1 2.36 5.68c0 4.45-3.62 8.06-8.06 8.06a8.1 8.1 0 0 1-4.1-1.12l-.3-.17-3.05.8.81-2.98-.19-.31a8.03 8.03 0 0 1-1.23-4.28c0-4.45 3.62-8.04 8.07-8.04Zm-3.4 4.1c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.2.87 2.35.99 2.51.12.16 1.7 2.72 4.2 3.71 2.08.82 2.5.66 2.96.62.45-.04 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.46-.28-.24-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.55.12-.16.24-.63.8-.78.96-.14.16-.28.18-.52.06-.24-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.24-.02-.38.1-.5.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.34-.76-1.83-.2-.47-.4-.41-.55-.42h-.47Z" />
  </svg>
);

const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3.5 6.5 8.5 6 8.5-6" />
  </svg>
);

const AppButton = () => {
  const tiles = [
    {
      id: 1,
      icon: <WhatsAppIcon />,
      href: waLink(),
      external: true,
      /* One line, not a label over a value. Two tiles side by side on a phone
         are ~170px each — "anubhav.agwl@gmail.com" cannot fit in that and was
         truncating mid-domain, and "Book on / WhatsApp" was wrapping a
         two-word phrase across two lines for no reason. The address is already
         printed in full directly above these tiles; the tile is the action. */
      label: "Book on WhatsApp",
    },
    {
      id: 2,
      icon: <MailIcon />,
      href: mailLink(),
      external: false,
      label: "Email us",
    },
  ];

  return (
    <>
      {tiles.map((tile) => (
        /* col-6 on a phone: two tiles side by side rather than two
           full-width bars stacked, which read as a menu rather than as the
           two ways to reach a person. */
        <div className="col-6 col-sm-12" key={tile.id}>
          <a
            href={tile.href}
            target={tile.external ? "_blank" : undefined}
            rel={tile.external ? "noopener" : undefined}
            className="d-flex items-center px-20 py-10 rounded-4 bg-white-10 h-full"
          >
            <span className="d-flex items-center">{tile.icon}</span>
            <span className="ml-15 text-15 fw-500 lh-14">{tile.label}</span>
          </a>
        </div>
      ))}
    </>
  );
};

export default AppButton;
