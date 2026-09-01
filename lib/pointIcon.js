/* -----------------------------------------------------------------------------
 * A MARK FOR EACH LINE OF A LIST
 *
 * The product pages are long lists of short sentences — what is in the price,
 * what is not, why people pick this one — and the client's report was that they
 * "feel like too much text". They are: sixteen consecutive lines set in the
 * same size, the same colour and the same weight, each with an identical tick
 * beside it. A tick repeated sixteen times carries no information; it is a
 * bullet with extra steps, and it makes the block read as a paragraph that
 * happens to have line breaks in it.
 *
 * So each line gets a mark that says what the line is about — a bed for
 * accommodation, a plate for meals, a camera for the video package, a plane for
 * the flights you have to book yourself. Now the block can be skimmed: someone
 * looking for "is food included" finds the plate without reading a word.
 *
 * WHY A KEYWORD MATCHER AND NOT A COLUMN IN THE DATABASE
 *
 * The obvious alternative is an `icon` field on each list entry. It was the
 * wrong shape for this content. These lists are 253 distinct strings across
 * experiences, courses and trips, they are written and rewritten by the client
 * as plain prose, and they are stored as JSON arrays of strings — giving each
 * entry an icon means changing the schema, the codegen and the editing model so
 * that adding one line to one package becomes a two-column decision. Nobody
 * would keep that up, and a half-filled icon column is worse than none.
 *
 * The rules below read the sentence instead. Content stays plain text, new
 * copy is matched the day it is written, and when a line matches nothing it
 * falls back to the tick — which is exactly what it had before, so the failure
 * mode is the old design rather than a hole.
 *
 * ORDER MATTERS. The list is walked top to bottom and the first hit wins, so
 * the specific rules come before the general ones: "certificate of completion
 * and a Greedy Adventures gift" has to reach `certificate` before `gift`, and
 * "gear rental for the week" has to reach `backpack` before the `timer` that
 * "week" would otherwise trigger.
 * -------------------------------------------------------------------------- */

/* Each rule is [icon, /pattern/]. Patterns are matched against the lowercased
   line. They are written as word-ish fragments rather than whole words because
   the copy inflects freely — "filmed", "filming", "film" all want the camera. */
const RULES = [
  /* --- OVERRIDES ----------------------------------------------------------
     Lines whose subject is not the word the rules below would fire on.
     "Transfers to the dropzone" is about the van, not the jump, and
     "Flights and accommodation in Pokhara" is about an airline, not a wing.
     Both were matching the sport rules purely because those come first, so
     they are settled here before anything else looks at the sentence. */
  ["car", /transfer|transport|pickup|\bjeep\b|drop back|retrieve|shuttle/],
  ["plane", /international flight|flights and|\bairfare\b|air fare|travel to /],

  // --- the specific things a package is bought FOR -------------------------
  ["certificate", /certificat|licence|license|a-license|paperwork|logbook|proficiency|written exam|check dive|qualif/],
  ["videoCam", /video|filmed|footage|handy-?cam|gopro|debrief/],
  ["camera", /photo|cameraman|photograph|image/],
  ["gift", /\bgift\b|free greedy/],

  // --- the sport itself ----------------------------------------------------
  ["parachute", /jump|freefall|canopy|exit|tandem|aff|load|dropzone|rig\b|packing|deploy/],
  ["paraglider", /flight|flying|fly\b|flies|wing|thermal|ridge|launch|glide|pilot|cross-?country/],
  ["divingMask", /dive|diving|divemaster|underwater|open water|padi|nitrox|snorkel|reef|pinnacle/],
  ["regulator", /tank|weights|regulator|confined-?water/],
  ["snowboarding", /snowboard|board|boot|gondola|lift pass|piste|slope|riding|rider|snowpack|avalanche/],

  // --- people --------------------------------------------------------------
  ["coach", /instructor|coach|guide|supervis|one-?to-?one|radio/],
  ["people", /group|squad|students|per-?person|eight people|four students|community/],

  // --- what you sleep in, eat and travel in --------------------------------
  ["bed", /accommodation|hotel|stay\b|lodging|guesthouse/],
  ["meal", /meal|food|drink|lunch|dinner|breakfast/],
  ["plane", /international flight|flights and|air fare|airfare|\bflights\b/],
  ["boat", /boat|ferry|island hop/],
  ["car", /transfer|transport|pickup|jeep|drive|driven|retrieve|shuttle|airport/],
  ["passport", /visa|permit|passport/],

  // --- money and admin -----------------------------------------------------
  ["policy", /insurance|membership|uspa|policy|cover\b/],
  ["money", /price|pricing|cost|fee|fees|paid|budget|cheap|low-?cost|lowest-?priced/],
  ["refund", /refund|cancel|reschedul|credited/],

  // --- preparation ---------------------------------------------------------
  ["clipboard", /brief|ground school|theory|e-?learning|notes|plan\b|prep|drill|rehearsal|class\b|lesson/],
  ["firstAid", /medical|first aid|emergency|health|oxygen/],
  ["backpack", /gear|equipment|kit\b|rental|hire|harness|helmet|suit\b|outerwear|glove|goggle/],
  ["shield", /safety|certified|rated|licensed|recognised|support|assist/],

  // --- when and where ------------------------------------------------------
  ["season", /season|weather|window|daylight|month|rest day|january|february|march|april|\bmay\b|june|july|august|september|october|november|december/],
  ["calendar", /schedul|itinerary|date|day\b|days\b|week\b|manifest|departure/],
  ["timer", /minute|hour|duration|per day|back to back/],
  ["summit", /peak|summit|mountain|altitude|range|himalay|annapurna|dhauladhar|eye level|valley/],
  ["pin", /\bat \w+ dropzone|landing|site|beach|bay|lake|koh tao|bir\b|gulmarg|pokhara|sarangkot|srinagar/],
  ["message", /whatsapp|question|call\b|follow-?up|contact/],

  /* --- LAST RESORTS ------------------------------------------------------
     Deliberately at the bottom. Each of these is a word common enough to
     hijack a line that a rule above already handles correctly — "level"
     appears in "Two instructors on levels 1-3" (a jump) and "peaks at eye
     level" (a mountain), and "travel" appears in "travel insurance" (a
     policy). Sitting last, they only ever catch what nothing else claimed. */
  ["plane", /\btravel\b/],
  ["calendar", /booking/],
  ["level", /\blevel\b|slot|fall rate|specific thing/],
  ["people", /formation|docking/],
];

/**
 * The icon for one line of a list, or null when nothing fits.
 *
 * Returning null rather than a default lets the caller decide what an unmatched
 * line looks like — a tick in an inclusions list, a cross in an exclusions one.
 * Those are different fallbacks and this function should not have to know which
 * list it is being called from.
 */
export const pointIcon = (text) => {
  if (!text) return null;
  const line = String(text).toLowerCase();
  for (const [icon, pattern] of RULES) {
    if (pattern.test(line)) return icon;
  }
  return null;
};

export default pointIcon;
