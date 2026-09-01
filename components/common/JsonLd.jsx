/* -----------------------------------------------------------------------------
 * One <script type="application/ld+json">, from a plain object.
 *
 * Nulls are dropped rather than rendered, so a caller can pass the result of a
 * builder straight through without checking it first — `faqLd` returns null for
 * a page with no questions, and an empty ld+json block is a parse error to some
 * consumers rather than a no-op.
 *
 * ON dangerouslySetInnerHTML: it is the only way to emit a raw script body in
 * React, and it is safe here because the input is JSON.stringify of our own
 * catalogue data, never user input. The `<` escape closes the one hole that
 * remains — a string containing "</script>" would otherwise end the tag early,
 * which is a real injection vector when content is editable, and this content
 * is editable by the client in a sqlite file.
 * -------------------------------------------------------------------------- */

const JsonLd = ({ data }) => {
  if (!data) return null;

  const items = Array.isArray(data) ? data.filter(Boolean) : [data];
  if (items.length === 0) return null;

  return items.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(item).replace(/</g, "\\u003c"),
      }}
    />
  ));
};

export default JsonLd;
