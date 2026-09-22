"use client";

/* -----------------------------------------------------------------------------
 * THE BOOKING DIALOG
 *
 * The CTA on a product page used to be a link straight to WhatsApp: you tapped
 * "Book on WhatsApp" and landed in a chat with one sentence in it, having told
 * us nothing. Every booking then took the same six questions by hand.
 *
 * This asks them first. The rules — which of the two forms a product gets,
 * what is required, how the answers are written out — are all in
 * lib/bookingRequest.js; this file is the markup and the state.
 *
 * WHAT HAPPENS ON SUBMIT, honestly: the answers are composed into a message
 * and WhatsApp opens with it already written. Nothing is stored, because there
 * is no server in this build to store it. See the note at the top of
 * lib/bookingRequest.js before wiring this to anything.
 *
 * A native <dialog> with showModal(), which is the pattern InstagramWall
 * already uses here. It brings the focus trap, Escape, inertness of the page
 * behind it and the backdrop with it, none of which is worth reimplementing.
 * -------------------------------------------------------------------------- */

import { useEffect, useId, useRef, useState } from "react";

import FormSelect from "@/components/booking/FormSelect";
import PassportUpload from "@/components/booking/PassportUpload";
import {
  DIAL_CODES,
  FORM_COPY,
  GENDERS,
  composeMessage,
  emptyPerson,
  emptyRequest,
  validate,
  variantFor,
} from "@/lib/bookingRequest";
import { site } from "@/data/catalog";

/* The Package select. A product with real variants offers them; one without
   offers itself, so the field is never an empty dropdown.

   `selectedPackage` is the tier chosen in the booking bar. On the package
   pages the reader can switch tier without the page reloading, so the product
   this dialog was handed is the one they landed on, not necessarily the one
   they picked — and the enquiry has to name the one they picked. */
const packagesFor = (tour, selectedPackage) => {
  const options = tour?.bookingOptions?.length ? tour.bookingOptions : null;
  if (!options) {
    const label = selectedPackage || tour?.title || "Standard";
    return [{ value: label, label }];
  }
  return options.map((option) => ({
    value: option.label,
    label: option.note ? `${option.label} — ${option.note}` : option.label,
  }));
};

const BookingDialog = ({ tour, selectedPackage, open, onClose }) => {
  const dialog = useRef(null);
  const panel = useRef(null);
  const uid = useId();
  const variant = variantFor(tour);
  const copy = FORM_COPY[variant];
  const packages = packagesFor(tour, selectedPackage);

  const [request, setRequest] = useState(emptyRequest);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const focusFirstError = useRef(false);

  /* Runs after the render that adds the aria-invalid attributes. Queried off
     the panel ref rather than by id: React's useId produces `«r0»`, a legal id
     whose selector needs escaping, and round-tripping guillemets through
     CSS.escape is a fragile way to find an element we already hold. */
  useEffect(() => {
    if (!focusFirstError.current) return;
    focusFirstError.current = false;
    const first = panel.current?.querySelector('[aria-invalid="true"]');
    if (!first) return;
    first.scrollIntoView({ block: "center", behavior: "smooth" });
    first.focus?.({ preventScroll: true });
  }, [errors]);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else if (dialog.current?.open) dialog.current.close();

    /* `showModal()` makes the dialog modal for focus and pointer events; it
       does not stop the page behind from scrolling, and Lenis drives that
       scroll from its own loop so `overflow: hidden` alone would not either.
       Both are needed, and SmoothScroll watches for this attribute. */
    const root = document.documentElement;
    if (open) {
      root.setAttribute("data-scroll-locked", "");
      root.style.overflow = "hidden";
    } else {
      root.removeAttribute("data-scroll-locked");
      root.style.overflow = "";
    }

    return () => {
      root.removeAttribute("data-scroll-locked");
      root.style.overflow = "";
    };
  }, [open]);

  /* One package means one sensible default, and a required select the reader
     cannot get wrong is a required select they should not have to touch. */
  useEffect(() => {
    if (packages.length !== 1) return;
    setRequest((current) => ({
      ...current,
      people: current.people.map((person) =>
        person.package ? person : { ...person, package: packages[0].value }
      ),
    }));
  }, [packages.length, packages[0]?.value]);

  const set = (field) => (event) =>
    setRequest((current) => ({ ...current, [field]: event.target.value }));

  const setPerson = (index, field, value) =>
    setRequest((current) => ({
      ...current,
      people: current.people.map((person, i) =>
        i === index ? { ...person, [field]: value } : person
      ),
    }));

  const addPerson = () =>
    setRequest((current) => ({
      ...current,
      people: [
        ...current.people,
        // The new one inherits the package when there is only one to have.
        { ...emptyPerson(), package: packages.length === 1 ? packages[0].value : "" },
      ],
    }));

  const removePerson = (index) =>
    setRequest((current) => ({
      ...current,
      people: current.people.filter((_, i) => i !== index),
    }));

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(request, variant);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      /* Move to the first bad field — but not here. `aria-invalid` is written
         by this render pass, so at this point in the handler the DOM still has
         none: querying now finds nothing and the reader is left on a long form
         that refuses to send and explains itself somewhere off-screen. The
         effect below runs once React has painted the messages. */
      focusFirstError.current = true;
      return;
    }

    const text = composeMessage({ request, variant, tour, packages });
    window.open(
      `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
    setSent(true);
  };

  const field = (key) => ({
    "aria-invalid": errors[key] ? "true" : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
  });

  const Error = ({ name }) =>
    errors[name] ? (
      <span className="bookingForm__error" id={`${uid}-${name}-error`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <dialog
      ref={dialog}
      className="bookingDialog"
      aria-labelledby={`${uid}-title`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      {/* `data-lenis-prevent` is load-bearing, not a hint. Lenis takes over the
          wheel for the whole document, so a wheel event inside this panel was
          scrolling the page behind the dialog and the form never moved. The
          attribute is Lenis's own escape hatch: events originating in here are
          left to the browser, which scrolls the panel natively. */}
      <div className="bookingDialog__panel" id={uid} ref={panel} data-lenis-prevent>
        <header className="bookingDialog__head">
          <div>
            <h2 className="bookingDialog__title" id={`${uid}-title`}>
              {copy.title}
            </h2>
            {tour?.title && <p className="bookingDialog__product">{tour.title}</p>}
          </div>
          <button
            type="button"
            className="bookingDialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        {copy.terms && <p className="bookingDialog__terms">{copy.terms}</p>}

        {sent ? (
          <div className="bookingDialog__done">
            <p className="bookingForm__lead">WhatsApp is open with your details.</p>
            <p className="bookingForm__note">
              {variant === "india"
                ? "Send the message and our team will come back to you with availability."
                : "Send the message, then attach each passenger's passport page to the same chat."}
            </p>
            <button type="button" className="button h-50 px-30 -dark-1 bg-blue-1 text-white" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="bookingForm" onSubmit={onSubmit} noValidate>
            <section className="bookingForm__step">
              <h3 className="bookingForm__stepTitle">
                <span className="bookingForm__stepNumber">01</span>
                {copy.stepOne}
              </h3>
              <p className="bookingForm__note">{copy.stepOneNote}</p>

              <div className="bookingForm__grid">
                <label className="bookingForm__field">
                  <span className="bookingForm__label">Email address *</span>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={request.email}
                    onChange={set("email")}
                    {...field("email")}
                  />
                  <Error name="email" />
                </label>

                <label className="bookingForm__field">
                  <span className="bookingForm__label">WhatsApp number *</span>
                  <span className="bookingForm__phone">
                    <FormSelect
                      value={request.dialCode}
                      onChange={(code) =>
                        setRequest((current) => ({ ...current, dialCode: code }))
                      }
                      /* `short` is what the 124px trigger shows — the flag
                         and the code. `label` adds the country name, which
                         only the open list has room for. */
                      options={DIAL_CODES.map((entry) => ({
                        value: entry.code,
                        label: entry.label,
                        short: entry.short,
                      }))}
                      ariaLabel="Country dialling code"
                      searchable
                      searchPlaceholder="Search country or code"
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="Phone number"
                      value={request.phone}
                      onChange={set("phone")}
                      {...field("phone")}
                    />
                  </span>
                  <Error name="phone" />
                </label>

                {variant === "india" ? (
                  <label className="bookingForm__field">
                    <span className="bookingForm__label">Preferred date (optional)</span>
                    <input type="date" value={request.date} onChange={set("date")} />
                  </label>
                ) : (
                  <>
                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Date *</span>
                      <input
                        type="date"
                        value={request.date}
                        onChange={set("date")}
                        {...field("date")}
                      />
                      <Error name="date" />
                    </label>

                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Pickup time *</span>
                      <input
                        type="time"
                        value={request.time}
                        onChange={set("time")}
                        {...field("time")}
                      />
                      <Error name="time" />
                    </label>

                    <label className="bookingForm__field bookingForm__field--wide">
                      <span className="bookingForm__label">Hotel / pickup location *</span>
                      <input
                        type="text"
                        placeholder="Hotel name or Google Maps link"
                        value={request.pickup}
                        onChange={set("pickup")}
                        {...field("pickup")}
                      />
                      <Error name="pickup" />
                    </label>
                  </>
                )}
              </div>
            </section>

            <section className="bookingForm__step">
              <h3 className="bookingForm__stepTitle">
                <span className="bookingForm__stepNumber">02</span>
                {copy.stepTwo}
              </h3>
              <p className="bookingForm__note">{copy.stepTwoNote}</p>

              {request.people.map((person, i) => (
                <fieldset className="bookingForm__person" key={i}>
                  <legend className="bookingForm__personName">
                    {copy.person} {String(i + 1).padStart(2, "0")}
                    {request.people.length > 1 && (
                      <button
                        type="button"
                        className="bookingForm__remove"
                        onClick={() => removePerson(i)}
                      >
                        Remove
                      </button>
                    )}
                  </legend>

                  <div className="bookingForm__grid">
                    <label className="bookingForm__field bookingForm__field--wide">
                      <span className="bookingForm__label">Full name *</span>
                      <input
                        type="text"
                        placeholder={variant === "india" ? "Full name" : "As per passport"}
                        value={person.name}
                        onChange={(e) => setPerson(i, "name", e.target.value)}
                        {...field(`people.${i}.name`)}
                      />
                      <Error name={`people.${i}.name`} />
                    </label>

                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Package *</span>
                      <FormSelect
                        value={person.package}
                        onChange={(next) => setPerson(i, "package", next)}
                        options={packages}
                        placeholder="Select package"
                        invalid={Boolean(errors[`people.${i}.package`])}
                        describedBy={
                          errors[`people.${i}.package`]
                            ? `${uid}-people.${i}.package-error`
                            : undefined
                        }
                      />
                      <Error name={`people.${i}.package`} />
                    </label>

                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Gender *</span>
                      <FormSelect
                        value={person.gender}
                        onChange={(next) => setPerson(i, "gender", next)}
                        options={GENDERS.map((entry) => ({
                          value: entry,
                          label: entry,
                        }))}
                        placeholder="Select"
                        invalid={Boolean(errors[`people.${i}.gender`])}
                        describedBy={
                          errors[`people.${i}.gender`]
                            ? `${uid}-people.${i}.gender-error`
                            : undefined
                        }
                      />
                      <Error name={`people.${i}.gender`} />
                    </label>

                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Age *</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="120"
                        placeholder="e.g. 28"
                        value={person.age}
                        onChange={(e) => setPerson(i, "age", e.target.value)}
                        {...field(`people.${i}.age`)}
                      />
                      <Error name={`people.${i}.age`} />
                    </label>

                    <label className="bookingForm__field">
                      <span className="bookingForm__label">Weight (kg) *</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="20"
                        max="250"
                        placeholder="e.g. 70"
                        value={person.weight}
                        onChange={(e) => setPerson(i, "weight", e.target.value)}
                        {...field(`people.${i}.weight`)}
                      />
                      <Error name={`people.${i}.weight`} />
                    </label>

                    {variant !== "india" && (
                      <div className="bookingForm__field bookingForm__field--wide">
                        <span className="bookingForm__label">
                          Passport photo (front page) *
                        </span>
                        <PassportUpload
                          id={`${uid}-passport-${i}`}
                          file={person.passport}
                          invalid={Boolean(errors[`people.${i}.passport`])}
                          describedBy={
                            errors[`people.${i}.passport`]
                              ? `${uid}-people.${i}.passport-error`
                              : undefined
                          }
                          onSelect={(chosen) => setPerson(i, "passport", chosen)}
                        />
                        <Error name={`people.${i}.passport`} />
                      </div>
                    )}
                  </div>
                </fieldset>
              ))}

              <button type="button" className="bookingForm__add" onClick={addPerson}>
                + {copy.addPerson}
              </button>
            </section>

            {variant === "india" && (
              <label className="bookingForm__field bookingForm__field--wide">
                <span className="bookingForm__label">Notes (optional)</span>
                <textarea
                  rows={3}
                  placeholder="Tell us about your plans or any questions you have."
                  value={request.notes}
                  onChange={set("notes")}
                />
              </label>
            )}

            <footer className="bookingForm__foot">
              <button
                type="submit"
                /* h-60, not h-55. The height utilities are generated from a
                   fixed list in _spacing.scss — 0,4,5,10,15,20,24,28,30,35,40,
                   45,50,60,70,80,90,120 — and 55 is not in it, so `h-55`
                   matched no rule and the button was 20px tall: the text and
                   nothing else. That is what made it look like a thin pill.
                   60 is what the site's other primary CTAs use. */
                className="button h-60 px-40 -dark-1 bg-blue-1 text-white bookingForm__submit"
              >
                {copy.submit}
              </button>
              <p className="bookingForm__note">
                Our team will confirm availability with you on WhatsApp.
              </p>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
};

export default BookingDialog;
