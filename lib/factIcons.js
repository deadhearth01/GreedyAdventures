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

import { pointIcon } from "@/lib/pointIcon";

const RULES = [
  // Height and depth read as opposites to a reader, so they must not share art.
  [/altitude|exit at|feet|ft\b|height/i, "paraglider"],
  [/depth|metres deep|m deep|underwater|dive/i, "regulator"],

  [/freefall|free fall|seconds|canopy|parachute|jump/i, "parachute"],
  /* Before the duration rule, not after. "Deposits are non-refundable inside 14
     days" is about the refund policy and happens to contain "days", so with the
     old order it got a clock — a cancellation policy labelled with a stopwatch,
     on the one tile a nervous buyer reads twice. */
  [/cancel|refund|money back|no advance|deposit/i, "refund"],
  [/duration|length|hours|hour|days|day\b|minutes|min\b|time at|at the dropzone/i, "timer"],
  [/weather|wind|cloud|season|monsoon|best time/i, "season"],
  [/language|briefing in|english|hindi|thai/i, "language"],
  [/group|people|per load|squad|team|max size|ratio/i, "people"],
  [/level|grade|difficulty|beginner|advanced|experience/i, "level"],
  [/licence|license|certificat|qualif|graduat/i, "licence"],
  [/age|weight|kg|fitness|medical|health|bmi/i, "health"],
  [/instructor|coach|guide|trained/i, "coach"],
  [/photo|video|camera|footage|film/i, "camera"],
  [/location|dropzone|report at|meet at|venue|site/i, "pin"],
  [/whatsapp|message|contact|confirm/i, "message"],
  [/safety|safe|insur|certified|uspa|padi/i, "shield"],
  [/date|book|slot|schedule|departure/i, "calendar"],
];

/**
 * The icon name for a fact.
 *
 * Two passes. The rules above are written for the shape a snapshot usually
 * takes — "Label: value", where the label is the thing being measured — and
 * they win first because they are tuned to that.
 *
 * Anything they do not claim goes to `pointIcon`, the matcher the inclusion
 * lists use. That was added later, it is much wider, and the two were solving
 * the same problem in the same content: "Ground handling, then solo flights",
 * "Radio-supervised throughout" and "October to June only" all fell through to
 * the neutral note here while pointIcon had a wing, a coach and a season for
 * them — so one course page showed three identical document marks in a row,
 * which reads as a rendering fault rather than as information.
 *
 * `note` remains the last resort, and it is still the right last resort: a mark
 * that says nothing is better than a mark that says something untrue.
 */
export function iconForFact(text = "") {
  const rule = RULES.find(([pattern]) => pattern.test(text));
  if (rule) return rule[1];
  return pointIcon(text) || "note";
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
