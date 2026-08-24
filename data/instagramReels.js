/* -----------------------------------------------------------------------------
 * THE REELS ON /about
 *
 * Hand-authored, not generated — unlike data/catalog/*, which is rewritten from
 * content/greedy.sqlite on every build. A reel is a link the client sends over
 * WhatsApp, not a row in a content database, so it lives here where it can be
 * edited without touching the schema.
 *
 * TO ADD OR SWAP A REEL: paste its shortcode below. That is the part of the
 * URL after /reel/ and before the next slash —
 *
 *   https://www.instagram.com/reel/DcI_SMnJH5F/?utm_source=ig_embed
 *                                  ^^^^^^^^^^^
 *
 * Order is the order they appear. Three sit neatly in a row on a desktop; any
 * number works, the grid centres what it is given.
 * -------------------------------------------------------------------------- */

export const instagramReels = ["DcI_SMnJH5F", "DYJuNNXTsG-", "DOlaGCnEYQz"];

export default instagramReels;
