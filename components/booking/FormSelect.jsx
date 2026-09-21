"use client";

/* -----------------------------------------------------------------------------
 * A SELECT THAT BELONGS TO THIS SITE
 *
 * A native <select> draws its menu with the operating system, so the same form
 * is a rounded sheet on macOS, a grey list on Windows and a full-screen wheel
 * on iOS — none of which can be styled, and none of which match the 56px
 * fields it sits between. Inside a booking dialog that is the one control that
 * looks like it came from somewhere else.
 *
 * So this is the listbox pattern, built to the site's own tokens.
 *
 * WHAT IT KEEPS FROM THE NATIVE CONTROL, because these are the things people
 * lose when they rebuild a select and the reason most custom ones are worse:
 *
 *   - arrow keys move through the options, Home and End jump to the ends
 *   - Enter and Space pick, Escape closes without picking
 *   - typing a letter jumps to the next option starting with it
 *   - it is a real combobox to a screen reader: expanded state, the active
 *     option announced, the chosen value read back
 *   - focus returns to the trigger when the list closes, so Tab carries on
 *     from where it was
 *
 * It opens upward when there is not room below. The dialog's panel is a scroll
 * container, so a list that always dropped down would be clipped by the panel
 * for any field in the lower half of the form.
 * -------------------------------------------------------------------------- */

import { useEffect, useId, useMemo, useRef, useState } from "react";

const FormSelect = ({
  value,
  onChange,
  options = [],
  placeholder = "Select",
  invalid,
  describedBy,
  ariaLabel,
  /* The footer's currency control is the same listbox on a dark background at
     a smaller size — a modifier, not a second component. */
  className = "",
  /* A filter box above the list. Worth it past a couple of dozen options: the
     dial-code list is 248 long, and scrolling to Zimbabwe is not a control. */
  searchable = false,
  searchPlaceholder = "Search",
}) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [dropUp, setDropUp] = useState(false);

  const [query, setQuery] = useState("");

  const root = useRef(null);
  const trigger = useRef(null);
  const list = useRef(null);
  const search = useRef(null);
  const typed = useRef({ text: "", at: 0 });
  const uid = useId();

  /* Matched on `label` and on `value`, and anywhere in the string rather than
     at the start — a dial-code label begins with a flag emoji, so a
     startsWith match could never find "germany", and nobody searching a phone
     prefix types the leading "+". */
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options;
    return options.filter((option) =>
      `${option.label} ${option.value}`.toLowerCase().includes(needle)
    );
  }, [options, query]);

  const chosen = options.findIndex((option) => option.value === value);
  /* `short` is what the closed control shows when the full label would not
     fit — a dial code entry reads "🇮🇳  +91  India" in the list and "🇮🇳 +91"
     in the 116px trigger. Options without one just use their label. */
  const label =
    chosen >= 0 ? options[chosen].short || options[chosen].label : placeholder;

  /* Room below the trigger decides which way the list goes. Measured at the
     moment of opening rather than on every scroll — the panel can move under
     it, but a list that flips while you are reading it is worse than one that
     opened the wrong way once. */
  const openList = () => {
    const box = trigger.current?.getBoundingClientRect();
    if (box) {
      const needed = Math.min(options.length * 44 + 16, 280);
      setDropUp(window.innerHeight - box.bottom < needed && box.top > needed);
    }
    setQuery("");
    setActive(chosen >= 0 ? chosen : 0);
    setOpen(true);
  };

  const close = ({ refocus = true } = {}) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };

  const pick = (index) => {
    const option = visible[index];
    if (!option) return;
    onChange(option.value);
    close();
  };

  // Clicking anywhere else closes it, the way a native menu does.
  useEffect(() => {
    if (!open) return;
    const onDown = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open && searchable) search.current?.focus();
  }, [open, searchable]);

  /* Filtering shortens the list under the cursor, so the highlight has to come
     back into range or Enter picks nothing. */
  useEffect(() => {
    setActive((current) => (current >= visible.length ? 0 : current));
  }, [visible.length]);

  // Keep the active option in view when the arrows walk past the edge.
  useEffect(() => {
    if (!open || active < 0) return;
    list.current?.querySelectorAll("li")[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (event) => {
    const { key } = event;

    if (!open) {
      if (key === "Enter" || key === " " || key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();
        openList();
      }
      return;
    }

    if (key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (key === "Tab") {
      // Let focus leave, but do not leave a menu hanging open behind it.
      setOpen(false);
      return;
    }
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      pick(active);
      return;
    }
    if (key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(visible.length - 1, i + 1));
      return;
    }
    if (key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
      return;
    }
    if (key === "Home") {
      event.preventDefault();
      setActive(0);
      return;
    }
    if (key === "End") {
      event.preventDefault();
      setActive(visible.length - 1);
      return;
    }

    /* Type-ahead, for the short lists that have no search box. Keystrokes
       within a second of each other build a string, so "fe" reaches Female
       rather than stopping at whatever F matched first. */
    if (searchable) return;
    if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const now = Date.now();
      typed.current.text = now - typed.current.at > 1000 ? key : typed.current.text + key;
      typed.current.at = now;
      const needle = typed.current.text.toLowerCase();
      const found = visible.findIndex((option) =>
        option.label.toLowerCase().startsWith(needle)
      );
      if (found >= 0) setActive(found);
    }
  };

  return (
    <div className={`formSelect ${className}${open ? " is-open" : ""}`} ref={root}>
      <button
        ref={trigger}
        type="button"
        className={`formSelect__trigger${chosen < 0 ? " is-placeholder" : ""}`}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        aria-haspopup="listbox"
        aria-invalid={invalid ? "true" : undefined}
        aria-describedby={describedBy}
        aria-label={ariaLabel}
        aria-activedescendant={open && active >= 0 ? `${uid}-option-${active}` : undefined}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="formSelect__value">{label}</span>
        <span className="formSelect__caret" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={list}
          className={`formSelect__panel${dropUp ? " formSelect__panel--up" : ""}`}
        >
          {searchable && (
            <input
              ref={search}
              type="text"
              className="formSelect__search"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onKeyDown}
              aria-label={searchPlaceholder}
              aria-controls={`${uid}-list`}
              aria-activedescendant={active >= 0 ? `${uid}-option-${active}` : undefined}
            />
          )}

          <ul id={`${uid}-list`} role="listbox" className="formSelect__list" tabIndex={-1}>
            {visible.length === 0 && (
              <li className="formSelect__empty">No match</li>
            )}
            {visible.map((option, i) => (
              <li
                key={option.value}
                id={`${uid}-option-${i}`}
                role="option"
                aria-selected={option.value === value}
                className={`formSelect__option${i === active ? " is-active" : ""}${
                  option.value === value ? " is-chosen" : ""
                }`}
                /* mousedown, not click: the document listener above closes on
                   mousedown, and a click handler would never fire. */
                onMouseDown={(event) => {
                  event.preventDefault();
                  pick(i);
                }}
                onMouseEnter={() => setActive(i)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FormSelect;
