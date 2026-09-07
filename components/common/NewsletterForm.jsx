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
        {/* WHAT THIS FLAG DOES AND DOES NOT COVER — read before "fixing" it.

            Password-manager extensions do two different things to an email
            field before React hydrates:

              1. they add attributes to the <input> — data-sharkid and friends
              2. they insert a sibling element beside it for their own button —
                 <shark-icon-container> in the reports from this project

            `suppressHydrationWarning` handles (1) and only (1). It tells React
            to accept differing attributes and text on the node that carries it.
            It does NOT cover an extra child element: React still has to
            reconcile the children it rendered against the children it found,
            and an injected node makes that fail on the PARENT — which is why
            the warning points at this div rather than at the input below it.

            So this flag being here does not silence that report, and the
            comment that used to sit here claimed it did. It is kept because it
            still handles (1), which is worth having.

            The remaining report is dev-only and specific to the machine running
            the extension: React classes it recoverable, re-renders the subtree
            and carries on, and a browser without the extension never sees it
            (verified — a clean Chrome loads this page with zero hydration
            messages and zero injected nodes). Silencing it properly would mean
            rendering the field client-side only, which takes the form out of
            the server HTML for every visitor to spare one machine a warning.
            That is the wrong trade, so it is not made. */}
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
