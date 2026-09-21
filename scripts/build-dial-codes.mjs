/* =============================================================================
 * REBUILD data/dialCodes.js
 * =============================================================================
 *   node scripts/build-dial-codes.mjs
 *
 * Reads the `world-countries` dataset (ISO 3166 plus ITU-T E.164 dialling
 * codes) and writes the list the booking form's phone field offers.
 *
 * Generated rather than typed, because 248 dialling codes written by hand is
 * 248 chances to be wrong, and a wrong one means a customer's number is
 * unreachable. The markets this site sells in are asserted before the file is
 * written, so a bad upstream fetch fails loudly instead of quietly shipping.
 * ========================================================================== */

import fs from "node:fs";

const SRC = "https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json";
const OUT = "data/dialCodes.js";

/* The five this site actually runs trips in, plus the four biggest sources of
   enquiries. If any of these is wrong the dataset is not what we think. */
const MUST_MATCH = {
  IN: "+91", TH: "+66", AE: "+971", NP: "+977", RU: "+7",
  GB: "+44", US: "+1", AU: "+61", SG: "+65",
};

const run = async () => {
  const response = await fetch(SRC);
  if (!response.ok) throw new Error(`${SRC} returned ${response.status}`);

  const countries = await response.json();
  const rows = [];

  for (const country of countries) {
    const root = country?.idd?.root;
    if (!root) continue;
    const suffixes = country.idd.suffixes || [""];

    /* NANP members share +1 and differ only by area code, which is part of the
       number the customer types. One "+1" beats twenty near-identical rows. */
    const dial = suffixes.length === 1 ? root + suffixes[0] : root;

    rows.push({ iso: country.cca2, name: country.name.common, dial });
  }

  rows.sort((a, b) => a.name.localeCompare(b.name));

  const wrong = Object.entries(MUST_MATCH)
    .map(([iso, dial]) => [iso, dial, rows.find((r) => r.iso === iso)?.dial])
    .filter(([, expected, actual]) => expected !== actual);
  if (wrong.length) {
    throw new Error(`dial codes do not match expectations: ${JSON.stringify(wrong)}`);
  }

  const header = fs.readFileSync(OUT, "utf8").split("export const DIAL_CODES")[0];
  fs.writeFileSync(
    OUT,
    `${header}export const DIAL_CODES = ${JSON.stringify(rows, null, 2)};\n\nexport default DIAL_CODES;\n`
  );
  console.log(`wrote ${rows.length} countries to ${OUT}`);
};

run().catch((error) => {
  console.error(`build-dial-codes failed — ${error.message}`);
  process.exit(1);
});
