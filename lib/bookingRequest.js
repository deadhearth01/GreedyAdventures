/* =============================================================================
 * THE BOOKING REQUEST
 * =============================================================================
 * Everything about a booking enquiry that is not React: which form a product
 * gets, what an empty one looks like, what counts as valid, and how the
 * finished thing is written out.
 *
 * Kept out of the component so the rules can be read in one place and checked
 * without rendering anything.
 *
 * WHERE IT GOES WHEN IT IS SUBMITTED
 *
 * Nowhere, yet — and that is a real limitation rather than an oversight. This
 * build has no server: no database at runtime, no mail service, no storage
 * bucket (see AGENTS.md). A form that appeared to submit and quietly dropped
 * the booking would be the worst possible version of this.
 *
 * So the form composes the answers into a message and opens WhatsApp with it
 * already written, which is what the client's own spec says happens next:
 * "Our team will confirm availability with you on WhatsApp." Nothing is
 * claimed to be saved, because nothing is.
 *
 * The one thing that cannot travel that way is the passport photograph — a
 * wa.me link carries text and nothing else. The form validates the file and
 * names it in the message, and the confirmation step asks for it to be
 * attached to the chat that opens. Sending the file itself needs an upload
 * endpoint; see the note in PassportUpload.
 * ========================================================================== */

import { DIAL_CODES as ALL_DIAL_CODES, flagFor } from "@/data/dialCodes";

/* -----------------------------------------------------------------------------
 * WHICH FORM
 *
 * The client specified two, and the difference is not cosmetic. A jump in
 * Thailand is booked: a date, a pickup time, a hotel to be collected from, and
 * a passport page per jumper because the dropzone needs it before the day.
 *
 * India is an enquiry: dates are arranged after the conversation, there is no
 * airport pickup to schedule, and no documents are asked for up front. It also
 * carries its own commercial terms — a deposit, and GST quoted separately.
 *
 * Keyed on the country slug rather than the name. "India" is a label that can
 * be edited in the CMS; `india` is the identifier the row is addressed by.
 * -------------------------------------------------------------------------- */
export const INDIA_SLUG = "india";

export const variantFor = (tour) =>
  tour?.country?.slug === INDIA_SLUG ? "india" : "standard";

/** Copy that differs between the two forms, so the component holds none of it. */
export const FORM_COPY = {
  standard: {
    cta: "Book now",
    title: "Request this booking",
    stepOne: "Booking details",
    stepOneNote: "A few details to get your adventure started.",
    stepTwo: "Passenger details",
    stepTwoNote:
      "Add the details and passport for each passenger in your group.",
    person: "Passenger",
    addPerson: "Add another passenger",
    submit: "Submit booking request",
    terms: null,
  },
  india: {
    cta: "Enquire now",
    title: "Enquire about this trip",
    stepOne: "Contact details",
    stepOneNote: "A few details to get your adventure started.",
    stepTwo: "Participant details",
    stepTwoNote:
      "Who's joining the adventure? Add everyone in your group. No documents needed to enquire.",
    person: "Participant",
    addPerson: "Add another participant",
    submit: "Send India enquiry",
    terms: "₹5,000 deposit, balance on jump day. Prices exclude GST.",
  },
};

/* EVERY COUNTRY, not the seven we sell in.
 *
 * This was a hand-written list of the four markets plus the UK and the US.
 * WhatsApp is used just about everywhere, and a German customer booking a
 * Thailand jump was left picking "+91" and editing it by hand — which is how
 * you collect a number nobody can call back.
 *
 * The list is generated from the ISO/E.164 dataset; see data/dialCodes.js and
 * scripts/build-dial-codes.mjs. Flags come from the ISO code rather than being
 * typed, so they cannot drift from the country they label.
 *
 * The nine markets that matter are floated to the top, because a select of 248
 * entries where the home market is 90 rows down is worse than the short list
 * it replaced. Everything else follows alphabetically. */
const PRIORITY = ["IN", "TH", "AE", "NP", "RU", "GB", "US", "AU", "SG"];

const priorityRank = (iso) => {
  const at = PRIORITY.indexOf(iso);
  return at === -1 ? PRIORITY.length : at;
};

export const DIAL_CODES = [...ALL_DIAL_CODES]
  .sort(
    (a, b) =>
      priorityRank(a.iso) - priorityRank(b.iso) ||
      a.name.localeCompare(b.name)
  )
  .map((entry) => ({
    /* The value has to be unique — a dozen countries share +1 and +7 — so it
       is the ISO code, and the dialling code is looked up from it when the
       message is composed. */
    code: entry.iso,
    dial: entry.dial,
    label: `${flagFor(entry.iso)}  ${entry.dial}  ${entry.name}`,
    /* What the closed control shows: no room for the country name there. */
    short: `${flagFor(entry.iso)} ${entry.dial}`,
  }));

export const dialFor = (iso) =>
  DIAL_CODES.find((entry) => entry.code === iso)?.dial || "";

export const GENDERS = ["Female", "Male", "Other", "Prefer not to say"];

export const emptyPerson = () => ({
  name: "",
  package: "",
  gender: "",
  age: "",
  weight: "",
  /* The File itself, not a path. It never leaves the browser — see the note at
     the top of this file. */
  passport: null,
});

export const emptyRequest = () => ({
  email: "",
  dialCode: "IN",
  phone: "",
  date: "",
  time: "",
  pickup: "",
  notes: "",
  people: [emptyPerson()],
});

/* -----------------------------------------------------------------------------
 * WHAT COUNTS AS VALID
 *
 * Returns a map of field key to message; an empty map means the form may be
 * sent. Person fields are keyed `people.<index>.<field>` so the component can
 * put each message next to the input it belongs to without a second structure
 * to keep in step.
 * -------------------------------------------------------------------------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(request, variant) {
  const errors = {};
  const india = variant === "india";

  if (!request.email.trim()) errors.email = "Required";
  else if (!EMAIL.test(request.email.trim())) errors.email = "Check this address";

  /* Digits only, because a number that reaches WhatsApp has to be dialable.
     Seven is the shortest national number in use anywhere; fifteen is the E.164
     ceiling including the country code. */
  const digits = request.phone.replace(/\D/g, "");
  if (!digits) errors.phone = "Required";
  else if (digits.length < 7 || digits.length > 14) errors.phone = "Check this number";

  // The standard form books a specific day; India arranges it afterwards.
  if (!india) {
    if (!request.date) errors.date = "Required";
    if (!request.time) errors.time = "Required";
    if (!request.pickup.trim()) errors.pickup = "Required";
  }

  request.people.forEach((person, i) => {
    const at = (field) => `people.${i}.${field}`;
    if (!person.name.trim()) errors[at("name")] = "Required";
    if (!person.package) errors[at("package")] = "Required";
    if (!person.gender) errors[at("gender")] = "Required";

    const age = Number(person.age);
    if (!person.age) errors[at("age")] = "Required";
    else if (!Number.isFinite(age) || age < 1 || age > 120) errors[at("age")] = "Check this";

    const weight = Number(person.weight);
    if (!person.weight) errors[at("weight")] = "Required";
    else if (!Number.isFinite(weight) || weight < 20 || weight > 250)
      errors[at("weight")] = "Check this";

    // Only the booking form asks for documents.
    if (!india && !person.passport) errors[at("passport")] = "Required";
  });

  return errors;
}

/* -----------------------------------------------------------------------------
 * THE MESSAGE
 *
 * Plain text, because that is what a wa.me link carries. Laid out in blocks
 * with the labels the form used, so whoever reads it on the other end is
 * reading the same form the customer filled in.
 * -------------------------------------------------------------------------- */
export function composeMessage({ request, variant, tour, packages }) {
  const india = variant === "india";
  const lines = [];

  lines.push(india ? "India enquiry" : "Booking request");
  if (tour?.title) lines.push(tour.title);

  const where = [tour?.location, tour?.displayPrice].filter(Boolean).join(" · ");
  if (where) lines.push(where);

  lines.push("");
  lines.push(india ? "CONTACT" : "BOOKING");
  lines.push(`Email: ${request.email.trim()}`);
  lines.push(`WhatsApp: ${dialFor(request.dialCode)} ${request.phone.trim()}`);

  if (india) {
    if (request.date) lines.push(`Preferred date: ${request.date}`);
  } else {
    lines.push(`Date: ${request.date}`);
    lines.push(`Pickup time: ${request.time}`);
    lines.push(`Pickup from: ${request.pickup.trim()}`);
  }

  request.people.forEach((person, i) => {
    const label = india ? "PARTICIPANT" : "PASSENGER";
    lines.push("");
    lines.push(`${label} ${String(i + 1).padStart(2, "0")}`);
    lines.push(`Name: ${person.name.trim()}`);

    const chosen = packages?.find((option) => String(option.value) === String(person.package));
    lines.push(`Package: ${chosen?.label || person.package}`);
    lines.push(`Gender: ${person.gender}`);
    lines.push(`Age: ${person.age}`);
    lines.push(`Weight: ${person.weight} kg`);

    if (!india && person.passport) {
      lines.push(`Passport page: ${person.passport.name} — attached in this chat`);
    }
  });

  if (request.notes.trim()) {
    lines.push("");
    lines.push("NOTES");
    lines.push(request.notes.trim());
  }

  return lines.join("\n");
}
