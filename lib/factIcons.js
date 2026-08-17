/* -----------------------------------------------------------------------------
 * Picking an icon for a fact.
 *
 * The snapshot facts are free text held per product — "Exit altitude: 13,000 ft",
 * "Course length: 7–10 days", "Max depth: 12 m". They are not a fixed set and
 * they differ by adventure, so an icon cannot be stored alongside each one
 * without asking whoever writes the content to also pick artwork.
 *
 * So the icon is derived from what the fact says. The rules below are ordered
 * most specific first, and anything unmatched falls back to a neutral mark
 * rather than guessing — a wrong icon is worse than a plain one, because it
 * quietly asserts something the text does not.
 * -------------------------------------------------------------------------- */

const RULES = [
  // Height and depth read as opposites to a reader, so they must not share art.
  [/altitude|exit at|feet|ft\b|height/i, "paraglider"],
  [/depth|metres deep|m deep|underwater|dive/i, "regulator"],

  [/freefall|free fall|seconds|canopy|parachute|jump/i, "parachute"],
  [/duration|length|hours|hour|days|day\b|minutes|min\b|time at|at the dropzone/i, "timer"],
  [/cancel|refund|money back|no advance/i, "refund"],
  [/weather|wind|cloud|season|monsoon|best time/i, "season"],
  [/language|briefing in|english|hindi|thai/i, "language"],
  [/group|people|per load|squad|team|max size|ratio/i, "people"],
  [/level|grade|difficulty|beginner|advanced|experience required/i, "level"],
  [/licence|license|certificat|qualif|graduat/i, "licence"],
  [/age|weight|kg|fitness|medical|health|bmi/i, "health"],
  [/instructor|coach|guide|trained/i, "coach"],
  [/photo|video|camera|footage|film/i, "camera"],
  [/location|dropzone|report at|meet at|venue|site/i, "pin"],
  [/whatsapp|message|contact|confirm/i, "message"],
  [/safety|safe|insur|certified|uspa|padi/i, "shield"],
  [/date|book|slot|schedule|departure/i, "calendar"],
];

/** The icon name for a fact, or a neutral mark when nothing matches cleanly. */
export function iconForFact(text = "") {
  const rule = RULES.find(([pattern]) => pattern.test(text));
  return rule ? rule[1] : "note";
}

/* A fact is written either as "Label: value" or as a bare statement
   ("60 seconds of freefall"). Both need to render in the same tile, so a bare
   statement becomes the value with no label above it rather than being forced
   into a label it does not have. */
export function splitFact(text = "") {
  const at = text.indexOf(":");
  if (at === -1) return { label: null, value: text.trim() };
  return {
    label: text.slice(0, at).trim(),
    value: text.slice(at + 1).trim(),
  };
}
