"use client";

/* -----------------------------------------------------------------------------
 * ECO / DELUXE / VIP across the top of the booking bar, each with a Details
 * button that opens the full tier in a dialog.
 *
 * SELECTING IS NOT NAVIGATING
 *   These were links to the three tier pages, which is the honest mapping —
 *   each tier really is its own URL. It was the wrong interaction: comparing
 *   ECO against VIP cost two page loads, and the new price arrived on a fresh
 *   document, so it could not animate. Picking a package is a comparison.
 *
 *   So a card is a radio, the price in the bar animates to the new number, and
 *   the tier's URL is reachable from the dialog for anyone who wants to share
 *   or bookmark one. See PackageContext for what reacts.
 *
 * WHY THE CARD IS A DIV WRAPPING A BUTTON
 *   The card carries two actions — select, and open the details — and neither
 *   may nest inside the other. The select button stretches over the whole card
 *   with a pseudo-element; Details sits above it.
 *
 * WHY ONE DIALOG AND NOT ONE PER CARD
 *   Three dialogs would mean three copies of every photograph in the DOM, and
 *   only one can ever be open.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import HandIcon from "@/components/icons/HandIcon";
import Price from "@/components/common/Price";
import { usePackages } from "./PackageContext";

const PackageDialog = ({ option, onClose, onChoose }) => {
  const dialog = useRef(null);
  const uid = useId();
  const open = Boolean(option);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else if (dialog.current?.open) dialog.current.close();

    /* Same pair as BookingDialog: showModal() does not stop the page behind
       from scrolling, and Lenis drives that scroll from its own loop, so
       `overflow: hidden` alone would not either. SmoothScroll watches for the
       attribute. */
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

  return (
    <dialog
      ref={dialog}
      className="packageDialog"
      aria-labelledby={`${uid}-title`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // A click that lands on the dialog itself is a click on the backdrop;
        // anything inside the panel has the panel as its target.
        if (event.target === dialog.current) onClose();
      }}
    >
      {/* `data-lenis-prevent` is load-bearing. Lenis takes the wheel for the
          whole document, so without it a scroll inside this panel moves the
          page behind the dialog and the panel never budges. */}
      <div className="packageDialog__panel" data-lenis-prevent>
        {option && (
          <>
            <header className="packageDialog__head">
              <div className="packageDialog__heading">
                {option.icon && (
                  <span className="packageDialog__badge">
                    <HandIcon name={option.icon} size={22} />
                  </span>
                )}
                <div>
                  <h2 className="packageDialog__title" id={`${uid}-title`}>
                    {option.name}
                  </h2>
                  <p className="packageDialog__tagline">{option.tagline}</p>
                </div>
              </div>

              <button
                type="button"
                className="packageDialog__close"
                onClick={onClose}
                aria-label="Close"
              >
                &times;
              </button>
            </header>

            <div className="packageDialog__body">
              {option.photos?.length > 0 && (
                <div className="packageDialog__photos">
                  {option.photos.map((photo, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={photo.src || index}
                      src={photo.src}
                      alt={photo.alt || option.title}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              {option.summary && (
                <p className="packageDialog__summary">{option.summary}</p>
              )}

              <dl className="packageDialog__facts">
                <div>
                  <dt>
                    <HandIcon name="money" size={18} />
                    Price
                  </dt>
                  <dd>
                    <Price amount={option.price} from={option.currency} />
                    <span className="packageDialog__per"> per person</span>
                  </dd>
                </div>
                {option.duration && (
                  <div>
                    <dt>
                      <HandIcon name="timer" size={18} />
                      Duration
                    </dt>
                    <dd>{option.duration}</dd>
                  </div>
                )}
              </dl>

              {option.included?.length > 0 && (
                <section className="packageDialog__list">
                  <h3>What&rsquo;s included</h3>
                  <ul>
                    {option.included.map((item) => (
                      <li key={item}>
                        <HandIcon name="solidCheck" size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {option.excluded?.length > 0 && (
                <section className="packageDialog__list -excluded">
                  <h3>Not included</h3>
                  <ul>
                    {option.excluded.map((item) => (
                      <li key={item}>
                        <HandIcon name="solidCross" size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {option.note && (
                <p className="packageDialog__note">
                  <HandIcon name="note" size={16} />
                  <span>{option.note}</span>
                </p>
              )}
            </div>

            <footer className="packageDialog__foot">
              <button
                type="button"
                className="button h-50 px-30 -dark-1 bg-blue-1 text-white"
                onClick={() => onChoose(option.id)}
              >
                {option.isSelected ? "Keep" : "Choose"} {option.name}
              </button>

              {/* The tier's own page, for anyone who wants to share or
                  bookmark this one rather than the group. */}
              <Link href={option.href} className="packageDialog__permalink">
                Open as its own page
              </Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
};

const PackagePicker = () => {
  const packages = usePackages();
  const [openId, setOpenId] = useState(null);

  if (!packages?.options?.length) return null;
  const { options, selectedId, setSelectedId } = packages;

  const decorated = options.map((option) => ({
    ...option,
    isSelected: option.id === selectedId,
  }));
  const active = decorated.find((option) => option.id === openId) || null;

  return (
    <>
      <div className="packagePicker" role="radiogroup" aria-label="Choose your package">
        {decorated.map((option) => (
          <div
            key={option.id}
            className={`packagePicker__option${option.isSelected ? " is-current" : ""}`}
          >
            <button
              type="button"
              role="radio"
              aria-checked={option.isSelected}
              className="packagePicker__link"
              onClick={() => setSelectedId(option.id)}
            >
              {option.icon && (
                <HandIcon
                  name={option.icon}
                  size={20}
                  className="packagePicker__icon"
                />
              )}
              <span className="packagePicker__name">{option.name}</span>
              {option.tagline && (
                <span className="packagePicker__tagline">{option.tagline}</span>
              )}
            </button>

            {/* Price and Details share the card's bottom edge rather than
                competing with the name for one horizontal line. The select
                button's stretched ::after still covers this row, so clicking
                the price selects the tier; only Details lifts above it. */}
            <div className="packagePicker__foot">
              <span className="packagePicker__price">
                <Price amount={option.price} from={option.currency} />
              </span>

              <button
                type="button"
                className="packagePicker__details"
                onClick={() => setOpenId(option.id)}
              >
                Details
                <span className="sr-only"> of the {option.name} package</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <PackageDialog
        option={active}
        onClose={() => setOpenId(null)}
        onChoose={(id) => {
          setSelectedId(id);
          setOpenId(null);
        }}
      />
    </>
  );
};

export default PackagePicker;
