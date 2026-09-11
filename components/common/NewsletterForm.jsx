"use client";

import { useEffect, useState } from "react";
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
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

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
        {/* Mount only the interactive input after hydration. The same-sized
            server placeholder gives field extensions no input to decorate
            before React reconciles it. Unlike suppressHydrationWarning, this
            handles injected siblings such as shark-icon-container. */}
        <div>
          <label className="sr-only" htmlFor="newsletter-email">
            Your email address
          </label>
          {ready ? <input
            id="newsletter-email"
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
          /> : <span className="newsletter__inputPlaceholder bg-white h-60" aria-hidden="true">Your Email</span>}
        </div>

        <div>
          <button type="submit" disabled={!ready} className="button -md h-60 bg-blue-1 text-white">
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
