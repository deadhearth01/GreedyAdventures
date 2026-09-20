"use client";

/* -----------------------------------------------------------------------------
 * THE PASSPORT UPLOAD SURFACE
 *
 * Built to the behaviour of the Board UI component the client sent — a
 * drag-and-drop target that is also a keyboard button, extension and size
 * validation with the reason shown in place, and the chosen file summarised
 * once it is accepted.
 *
 * Not the component itself: that one is TypeScript on Tailwind with a Remix
 * icon set and a `--color-accent-400` token system, and this project is JSX on
 * SCSS with GoTrip's markup. Dropping it in would mean bringing three
 * dependencies and a second design language onto one form field.
 *
 * TWO DELIBERATE DIFFERENCES FROM THE REFERENCE
 *
 * 1. No progress ring. The reference animates a perimeter bar over a simulated
 *    upload, because it is a demo for a component library. There is nothing to
 *    upload to here, so a progress bar would be an animation of a lie.
 *
 * 2. The file stays in the browser. It is held in form state, validated, and
 *    named in the WhatsApp message; the customer attaches it to the chat that
 *    opens. To actually send it, this needs a storage endpoint — an S3/R2
 *    presigned PUT or a form service — and that is a backend decision and a
 *    credential the client has to supply. `onSelect` is where that would hook
 *    in: it already receives the File.
 * -------------------------------------------------------------------------- */

import { useRef, useState } from "react";

const MAX_BYTES = 4 * 1024 * 1024;
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "pdf"];

const readableSize = (bytes) =>
  bytes >= 1024 * 1024
    ? `${Math.round((bytes / (1024 * 1024)) * 10) / 10} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const extensionOf = (name = "") => name.split(".").pop()?.toLowerCase() || "";

const PassportUpload = ({ id, file, onSelect, invalid, describedBy }) => {
  const input = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState(null);

  const take = (candidate) => {
    if (!candidate) return;

    if (!EXTENSIONS.includes(extensionOf(candidate.name))) {
      setRejected("That file type is not accepted — use JPG, PNG, WebP or PDF");
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setRejected(`That file is ${readableSize(candidate.size)} — the limit is 4 MB`);
      return;
    }

    setRejected(null);
    onSelect(candidate);
  };

  const open = () => input.current?.click();

  return (
    <div
      className={`passportUpload${dragging ? " is-dragging" : ""}${
        file ? " is-filled" : ""
      }${invalid || rejected ? " is-invalid" : ""}`}
      /* A div with role=button rather than a real <button>: this sits inside a
         form, and a button inside a form submits it. `type="button"` would fix
         that, but the element also has to be a drop target with its own
         keyboard handling, and role=button plus the two keys is the version
         that does not fight the form. */
      role="button"
      tabIndex={0}
      aria-label={file ? `Passport page: ${file.name}. Choose a different file` : "Upload passport front page"}
      aria-describedby={describedBy}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        take(event.dataTransfer.files?.[0]);
      }}
    >
      <input
        ref={input}
        id={id}
        type="file"
        className="passportUpload__input"
        accept={EXTENSIONS.map((e) => `.${e}`).join(",")}
        tabIndex={-1}
        onChange={(event) => {
          const chosen = event.target.files?.[0];
          // Cleared so choosing the same file twice still fires a change.
          event.target.value = "";
          take(chosen);
        }}
      />

      {file ? (
        <>
          <span className="passportUpload__name">{file.name}</span>
          <span className="passportUpload__meta">
            {readableSize(file.size)} · attach it in the chat that opens
          </span>
        </>
      ) : (
        <>
          <span className="passportUpload__lead">
            {rejected || (
              <>
                Drag the passport page here or <span>choose a file</span>
              </>
            )}
          </span>
          <span className="passportUpload__meta">JPG, PNG, WebP or PDF, up to 4 MB</span>
        </>
      )}
    </div>
  );
};

export default PassportUpload;
