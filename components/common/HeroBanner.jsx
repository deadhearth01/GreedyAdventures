import PageCrumbs from "@/components/common/PageCrumbs";
import { heroSources } from "@/lib/heroSources";

/* -----------------------------------------------------------------------------
 * THE DISPLAY HERO
 * =============================================================================
 * A second way for a page to open, drafted against the two references the
 * client picked out. Neither of them is "a photograph with a centred heading on
 * it", which is what every page except the homepage has been doing — and what
 * the client was reacting to when they said the heroes are not good.
 *
 * WHAT THE REFERENCES ACTUALLY DO
 *
 * The Everest one is built on one move: the page title is set enormous, edge to
 * edge, and the subject of the photograph stands in front of it. Type behind
 * landscape. Everything else on that hero — the bottom-left line, the small
 * proof card bottom-right — is quiet by comparison, and that contrast is the
 * design. Nothing competes with the word.
 *
 * The Wonders one contributes the annotation: a dot pinned to the subject with
 * a short label beside it, naming the thing you are looking at. It turns a
 * photograph into a caption, which is exactly what a listing page's opening
 * image should be doing.
 *
 * So this component is: a giant title, an optional cut-out layer in front of
 * it, a quiet line and facts at the bottom left, an optional proof card at the
 * bottom right, and an optional pinned note.
 *
 * THE LAYER STACK, bottom to top
 *
 *   1. plate    the photograph. Composed so its upper half is open sky —
 *               that is where the title goes.
 *   2. title    the h1, sized to fill the container's width.
 *   3. cutout   the same scene's subject on transparency, PNG. OPTIONAL, and
 *               deliberately so: without it the hero is a giant word over a
 *               photograph, which already reads. With it the ridge line or the
 *               canopy crosses in front of the letters and the hero has depth.
 *               A page can be built and reviewed before its artwork exists.
 *   4. veil     a gradient at the foot, so the copy has a ground.
 *   5. copy     lead line, facts, proof card, note.
 *
 * WHY THE TITLE IS THE GIANT THING AND NOT A DECORATIVE WORDMARK
 *
 * The reference sets "EVEREST" as art and repeats the real headline below it.
 * Doing that here would mean either an <h1> nobody can see or a page whose
 * largest text is decoration — and on a page that exists to be found for
 * "adventure trips", the largest text on it should be that. So the giant word
 * IS the h1. It costs nothing visually and it is the honest version.
 * -------------------------------------------------------------------------- */

/**
 * @param {string}  props.title     the h1, set enormous. Two or three words.
 * @param {string}  props.lead      the line under it, bottom left.
 * @param {string[]} props.facts    short factual chips beside the lead — a
 *                                  count, a season. Real numbers only.
 * @param {string}  props.image     extensionless hero path (see heroSources).
 * @param {string}  props.imageSm   the phone crop. Portrait, not a squeeze.
 * @param {object}  props.cutout    { src, alt } — the foreground PNG.
 * @param {object}  props.note      { label, text } pinned to the image.
 * @param {object}  props.proof     { value, label, text, faces[] }.
 * @param {string}  props.tone      "sky" | "dusk" — which veil the artwork wants.
 * @param {string}  props.fit       the font size that makes THIS title fill the
 *                                  container. It depends on the character
 *                                  count, so it belongs to the page, not to the
 *                                  stylesheet — see the note on --hero-fit in
 *                                  _heroBanner.scss.
 */
const HeroBanner = ({
  title,
  lead,
  facts = [],
  image,
  imageSm,
  cutout,
  note,
  proof,
  tone = "dusk",
  fit,
  breadcrumbs = [],
}) => {
  const wide = image ? heroSources(image) : null;
  const narrow = imageSm ? heroSources(imageSm) : null;

  return (
    <>
      <section
        className={`heroBanner heroBanner--${tone}`}
        style={fit ? { "--hero-fit": fit } : undefined}
      >
        <div className="heroBanner__frame">
          {wide && (
            <picture className="heroBanner__plate">
              {/* Narrow sources first — a <picture> takes the first match, so
                  the phone crop has to be offered before the desktop one. */}
              {narrow?.webp && (
                <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet={narrow.webpSet || narrow.webp}
                  sizes="100vw"
                />
              )}
              {narrow && (
                <source
                  media="(max-width: 767px)"
                  srcSet={narrow.jpgSet || narrow.src}
                  sizes="100vw"
                />
              )}
              {wide.webp && (
                <source
                  type="image/webp"
                  srcSet={wide.webpSet || wide.webp}
                  sizes="100vw"
                />
              )}
              <img
                src={wide.src}
                srcSet={wide.jpgSet || undefined}
                sizes={wide.jpgSet ? "100vw" : undefined}
                alt=""
                className="heroBanner__plateImg"
                /* The LCP element on this page. Fetched with the document,
                   decoded off the main thread — a synchronous decode of a
                   2400px photograph blocks the frame it lands in. */
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          )}

          {/* The header's ground. The bar floats on the artwork, so it needs
              something dark behind it that is gone before it reaches the
              title. */}
          <div className="heroBanner__topScrim" aria-hidden="true" />

          <div className="heroBanner__stage">
            <div className="container">
              <h1 className="heroBanner__title">{title}</h1>
            </div>
          </div>

          {/* IN FRONT OF THE TITLE. The whole point of the layer — see the note
              at the top. Empty alt because the plate underneath is the same
              scene: to a screen reader this is one photograph, not two. */}
          {cutout?.src && (
            <img
              src={cutout.src}
              alt=""
              className="heroBanner__cutout"
              decoding="async"
              aria-hidden="true"
            />
          )}

          <div className="heroBanner__veil" aria-hidden="true" />

          {note && (
            <div className="heroBanner__note">
              <span className="heroBanner__noteDot" aria-hidden="true" />
              <div className="heroBanner__noteBody">
                <p className="heroBanner__noteLabel">{note.label}</p>
                {note.text && (
                  <p className="heroBanner__noteText">{note.text}</p>
                )}
              </div>
            </div>
          )}

          <div className="heroBanner__foot">
            <div className="container">
              <div className="heroBanner__footRow">
                <div className="heroBanner__copy">
                  {lead && <p className="heroBanner__lead">{lead}</p>}

                  {facts.length > 0 && (
                    <ul className="heroBanner__facts">
                      {facts.map((fact) => (
                        <li className="heroBanner__fact" key={fact}>
                          {fact}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {proof && (
                  <aside className="heroBanner__proof">
                    {proof.faces?.length > 0 && (
                      <div className="heroBanner__faces" aria-hidden="true">
                        {proof.faces.map((face) => (
                          <img
                            key={face}
                            src={face}
                            alt=""
                            className="heroBanner__face"
                            loading="lazy"
                            decoding="async"
                          />
                        ))}
                      </div>
                    )}
                    <p className="heroBanner__proofValue">
                      <strong>{proof.value}</strong> {proof.label}
                    </p>
                    {proof.text && (
                      <p className="heroBanner__proofText">{proof.text}</p>
                    )}
                  </aside>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCrumbs items={breadcrumbs} />
    </>
  );
};

export default HeroBanner;
