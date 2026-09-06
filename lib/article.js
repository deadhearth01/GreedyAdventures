/* -----------------------------------------------------------------------------
 * PREPARING AN ARTICLE FOR THE PAGE
 *
 * The blog content is HTML exported from the client's CMS and committed to the
 * repo — first-party text, not user input, which is why the page renders it
 * with dangerouslySetInnerHTML. Two things have to happen to it first, and both
 * happen here so the page stays declarative and the rules are in one place.
 *
 * 1. THE HEADINGS NEED IDS, so the table of contents in the rail beside the
 *    article can link to them and the scroll-spy can watch them. Asking the
 *    client to hand-write an id on every <h2> in a CMS is a rule that will be
 *    forgotten by the second article; deriving them from the text cannot be.
 *
 * 2. THE FIRST HEADING IS USUALLY THE TITLE AGAIN. Every article in the
 *    catalogue opens with an <h2> repeating its own headline, because the CMS
 *    export includes it. The page already prints the title over the cover
 *    photograph, so the reader met it twice, forty pixels apart.
 *
 * Regex over a parser on purpose: this runs at build time against seven known
 * documents whose markup we control, and a DOM parser would be a dependency
 * and a runtime cost for a job that is one pass over a string.
 * -------------------------------------------------------------------------- */

const HEADING = /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi;

/** The visible words of a heading, with any inline markup taken out. */
const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;/gi, "")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (text) => {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  /* A heading that opens with a number — "2. Start with AFF" — slugs to
     "2-start-with-aff", which is a legal id and an illegal CSS selector: an id
     selector cannot begin with a digit unescaped. Anything that reaches for
     the element with `querySelector("#" + id)` throws on it. Prefixing here
     means the ids are safe in both languages, so callers do not each have to
     remember to escape. */
  return /^\d/.test(slug) ? `s-${slug}` : slug;
};

/**
 * @param {string} html   the article body from the CMS
 * @param {string} title  the post's headline, so a leading repeat of it can go
 * @returns {{ html: string, headings: Array<{id,text,level}> }}
 */
export function prepareArticle(html = "", title = "") {
  let body = html;

  /* Drop a leading heading that only repeats the title. Anchored to the start
     so a later section that happens to share the wording is left alone, and
     compared on words rather than markup so bold or an entity inside it does
     not defeat the match. */
  const first = body.match(/^\s*<h[23](\s[^>]*)?>([\s\S]*?)<\/h[23]>/i);
  if (first && textOf(first[2]).toLowerCase() === textOf(title).toLowerCase()) {
    body = body.slice(first[0].length);
  }

  const headings = [];
  const seen = new Map();

  body = body.replace(HEADING, (match, level, attrs = "", inner) => {
    const text = textOf(inner);
    if (!text) return match;

    /* Two sections called "Cost" in one article would otherwise both answer to
       #cost, and every link to the second would land on the first. */
    const base = slugify(text) || `section-${headings.length + 1}`;
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;

    headings.push({ id, text, level: Number(level) });

    // Keep whatever attributes the CMS wrote; only add an id if there is none.
    if (/\sid=/.test(attrs)) return match;
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
  });

  return { html: body, headings };
}

/** Roughly 200 words a minute over the rendered text. */
export function readingMinutes(html = "") {
  const words = textOf(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
