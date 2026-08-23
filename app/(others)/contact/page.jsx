/* /contact
 *
 * WHAT WAS HERE
 *
 * The template's map page. It opened on a full-bleed Google Maps iframe with
 * the form floated over the bottom-right corner of it, and no <h1> anywhere on
 * the page. Above the map sat LocationTopBar, a hardcoded breadcrumb reading
 * "Home › Dropzones › Pattaya, Thailand" that also linked to "Sea View
 * Dropzone: jumps from 13,000 ft" — on the contact page.
 *
 * The map cost 3.8 MB and four external hosts (maps.googleapis.com,
 * maps.gstatic.com, www.google.com, fonts.googleapis.com) to show a pin on a
 * town, which is the one thing the address line already says. It was the
 * heaviest thing on the page by an order of magnitude and it answered a
 * question nobody asks: people contacting a dropzone want to send a message,
 * not to plan a drive.
 *
 * WHAT IT IS NOW
 *
 * The channels first, then the form. WhatsApp leads because it is what the
 * business actually answers on — the copy says so — and putting the form first
 * would bury it. Each channel carries the hand-drawn mark from the icon set, so
 * the row reads as three ways to reach a person rather than three lines of
 * small type.
 */

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import WhyChoose from "@/components/block/BlockGuide";
import Social from "@/components/common/social/Social";
import ContactForm from "@/components/common/ContactForm";
import PageHero from "@/components/common/PageHero";
import HandIcon from "@/components/icons/HandIcon";

import { site } from "@/data/catalog";
import { waLink, mailLink } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact | Greedy Adventures",
  description:
    "Talk to the crew — WhatsApp, phone and email, and where to find us in Pattaya.",
};

/* WhatsApp first: it is the channel the business answers on, and the one the
   hero promises. `note` is the honest expectation for each — a phone number
   with no indication of when it is answered is a small trap. */
const CHANNELS = [
  {
    icon: "message",
    label: "WhatsApp",
    value: "Message the crew",
    note: site.contact.hours,
    href: waLink(),
    external: true,
  },
  {
    icon: "phone",
    label: "Phone",
    value: site.contact.phone_display,
    note: "Best for same-day changes",
    href: `tel:${site.contact.phone_display.replace(/\s/g, "")}`,
  },
  {
    icon: "envelope",
    label: "Email",
    value: site.contact.email,
    note: "For groups, invoices and anything with an attachment",
    href: mailLink(),
  },
];

const Contact = () => (
  <>
    <div className="header-margin" />
    <SiteHeader />

    <PageHero
      title="Contact us"
      subtitle="A message on WhatsApp is the fastest way to reach us — we answer in minutes on jump days."
      image="/img/client/first-chat.jpg"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
    />

    <section className="layout-pt-md layout-pb-md">
      <div className="container">
        <div className="row y-gap-30">
          {/* The channels. Two columns on a desktop so the form is not pushed
              below the fold, stacked on a phone where it would be unreadable
              side by side. */}
          <div className="col-lg-5">
            <h2 className="detailSection__title">Talk to the crew</h2>

            <div className="contactChannels mt-20">
              {CHANNELS.map((channel, i) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="contactChannel"
                  /* 40ms per row. The skill's rule is to keep the total
                     stagger under ~300ms so the last item does not feel late —
                     four rows at 40ms is 120ms, well inside it. */
                  data-aos="fade-up"
                  data-aos-delay={i * 40}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="contactChannel__icon" aria-hidden="true">
                    <HandIcon name={channel.icon} size={22} />
                  </span>

                  <span className="contactChannel__body">
                    <span className="contactChannel__label">{channel.label}</span>
                    <span className="contactChannel__value">{channel.value}</span>
                    <span className="contactChannel__note">{channel.note}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="contactWhere mt-30" data-aos="fade-up" data-aos-delay={120}>
              <span className="contactChannel__icon" aria-hidden="true">
                <HandIcon name="pin" size={22} />
              </span>
              <span className="contactChannel__body">
                <span className="contactChannel__label">Where we are</span>
                <span className="contactChannel__value">
                  {site.contact.address_lines.join(", ")}
                </span>
                <span className="contactChannel__note">
                  Exact meeting points are on each dropzone page.
                </span>
              </span>
            </div>

            <div className="mt-30">
              <div className="text-14 text-light-1">Follow us</div>
              <div className="d-flex x-gap-20 items-center mt-10">
                <Social />
              </div>
            </div>
          </div>

          {/* The form keeps its panel, but on the page's own ground rather than
              floating over a map. Same corner and border as every other panel
              on the site. */}
          <div className="col-lg-6">
            {/* The form arrives with the channels rather than after them — it
                is the other half of one choice, not a later section. */}
            <div className="contactForm" data-aos="fade-up" data-aos-delay={80}>
              <h2 className="detailSection__title">Send a message</h2>
              <p className="text-15 text-light-1 mt-5">
                Tell us what you want to do and roughly when. We will come back
                with dates and a price.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="layout-pt-lg layout-pb-lg bg-blue-2">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">Why Choose Us</h2>
              <p className="sectionTitle__text mt-5 sm:mt-0">
                Thrill you will remember, safety you can check
              </p>
            </div>
          </div>
        </div>

        <div className="row y-gap-40 justify-between pt-50">
          <WhyChoose />
        </div>
      </div>
    </section>

    <CallToActions />
    <SiteFooter />
  </>
);

export default Contact;
