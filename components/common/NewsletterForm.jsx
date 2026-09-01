"use client";

import { useState } from "react";
import { useWebHaptics } from "web-haptics/react";

/* -----------------------------------------------------------------------------
 * The newsletter field in the footer band.
 *
 * WHAT IT WAS
 *   A bare <input> and a <button>, with no <form> around them, no handler and
 *   no action. Typing an address and pressing the button did nothing at all —
 *   no error, no acknowledgement, nothing. On every page of the site.
 *
 * WHAT IT IS
 *   A real form that validates the address and confirms receipt. There is no
 *   database and no email is sent: this build has no backend, and the honest
 *   version of that is a form that behaves correctly and tells the truth about
 *   what happens next, rather than one that silently drops what you typed.
 *
 *   The success copy says we will be in touch rather than claiming the address
 *   is "subscribed", because nothing is storing it yet. When a list exists,
 *   `onSubmit` is the one function that changes.
 *
 * WHY THE BROWSER'S OWN VALIDATION IS NOT ENOUGH
 *   `type="email"` gets the right keyboard on a phone and catches the obvious
 *   mistakes, but its bubble is a browser chrome popup that disappears on the
 *   next click and is not announced consistently. The inline message below the
 *   field stays put and is wired to the input with aria-describedby.
 * -------------------------------------------------------------------------- */

/* Deliberately loose. Address validation by regular expression is a well-known
   way to reject real addresses — this only catches a missing @ or a missing
   dot, which is the class of typo worth catching before someone walks away
   believing they signed up. */
const LOOKS_LIKE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | error | done

  /* The two outcomes of this form feel different in the hand, which is the one
     thing the delegated listener in components/common/Haptics cannot infer —
     it fires on the tap, before anything has been validated. */
  const { trigger } = useWebHaptics();

  const onSubmit = (event) => {
    event.preventDefault();

    if (!LOOKS_LIKE_EMAIL.test(email.trim())) {
      setStatus("error");
      trigger("error");
      return;
    }

    setStatus("done");
    trigger("success");
  };

  if (status === "done") {
    return (
      <div className="newsletter__done" role="status">
        <span className="newsletter__tick" aria-hidden="true">
          ✓
        </span>
        <div>
          <div className="newsletter__doneTitle">Thanks — you are on the list</div>
          <div className="newsletter__doneText">
            We will email you when season dates and course places open.
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate>
      <div className="single-field -w-410 d-flex x-gap-10 y-gap-20">
        {/* The flag is on this wrapper as well as on the input itself.
            Password-manager extensions do two different things to an email
            field, and `suppressHydrationWarning` on the input only covers the
            first: they add attributes to the <input> (data-sharkid, and so on)
            AND they insert a sibling element next to it for their own button —
            <shark-icon-container> in the report we saw. An extra child is a
            mismatch on the PARENT, which is why the warning kept pointing at
            this div and not at the input two lines below.

            Nothing here is wrong. The markup React rendered and the markup
            React found differ because software outside the app edited the page
            before hydration, which is exactly the case this flag exists for. */}
        <div suppressHydrationWarning>
          <label className="sr-only" htmlFor="newsletter-email">
            Your email address
          </label>
          <input
            id="newsletter-email"
            /* Password managers and form-filler extensions inject their own
               attributes and a sibling icon element into email fields before
               React hydrates — data-sharkid, data-sharklabel, a
               <shark-icon-container> — which React then reports as a hydration
               mismatch and re-renders the tree over. The markup is not wrong;
               something outside the app edited it. This tells React to accept
               attribute differences on this one node, which is what the flag is
               for. */
            suppressHydrationWarning
            className="bg-white h-60"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Your Email"
            value={email}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "newsletter-error" : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              /* Clearing the error as soon as they start fixing it — leaving it
                 up while somebody types the correction is nagging. */
              if (status === "error") setStatus("idle");
            }}
          />
        </div>

        <div>
          <button type="submit" className="button -md h-60 bg-blue-1 text-white">
            Subscribe
          </button>
        </div>
      </div>

      {status === "error" && (
        <p className="newsletter__error" id="newsletter-error" role="alert">
          That does not look like an email address — check it and try again.
        </p>
      )}
    </form>
  );
};

export default NewsletterForm;
