# Content the client needs to confirm

Paragliding, Scuba Diving and Snowboarding are now live pages rather than "coming soon" states. The locations, seasons, altitudes and course structures are researched and accurate. **The prices are market rates, not Greedy Adventures' rates** — they are the one thing nobody but the client can settle, and they should be checked before the site goes live.

Edit these in `content/greedy.sqlite` (`experiences` and `courses` tables, `price` column), then `npm run build`.

## Prices to set

| Product | Currency | Set to | Researched market rate |
|---|---|---|---|
| Tandem Paragliding — Sarangkot, Pokhara | THB | 3,500 | $90–100 USD for a 30-min flight; NPR 8,500–12,000 |
| Bir Billing Tandem Paragliding | INR | 3,500 | ₹2,500–3,500 for 15–30 min |
| Discover Scuba Diving — Koh Tao | THB | 3,000 | Typical intro-dive rate on Koh Tao |
| PADI Open Water Course — Koh Tao | THB | 12,000 | ฿9,900–12,000 across Koh Tao dive centres |
| Paragliding Pilot Course (P1) — Bir Billing | INR | 30,000 | Indicative; varies by school and season |
| Gulmarg Snowboard Day | INR | 6,500 | Indicative — instructor, gear and gondola pass |
| Snowboard Beginner Course (3 days) — Gulmarg | INR | 17,000 | Indicative |

## Reviews — placeholders, and they matter

The homepage reviews band shows **14 reviews. Ten of them are placeholders** written to be plausible and specific to the product they sit against. Nobody said them.

Real customer reviews must replace these before the site is public. Published testimonials that were never given are the kind of thing that costs a business its reputation when someone notices, and they are trivially checkable against Google and TripAdvisor.

They live in the `reviews` table in `content/greedy.sqlite` — ids 5 to 14 are the invented ones. Ids 1 to 4 were already in the build before this round and should be checked too.

## Operators

Every new product has **no partner set**. The `partners` table lists the real dropzones for skydiving; the equivalent paragliding schools, dive centres and snowboard schools are not known here. Send the operator names and we will attach them, which also fills in the "operated by" line on each page.

## Currency oddity worth a decision

`countries.currency` is set to **THB for Nepal, UAE and Russia**. That is presumably deliberate — quoting everything in baht — but it means a Nepal paragliding flight prices in Thai baht. If those should quote in local currency, say so and it is a one-column change.

## Photography

The new pages use existing skydiving photographs as placeholders, because no paragliding, diving or snowboarding images exist. They are plausible but they are not the activity. Prompts for the missing shots are in [`image-prompts.md`](image-prompts.md) under "New adventures".

Nothing else on these pages is invented — seasons, altitudes, course structures, requirements and closure periods are all real and sourced.

## Sources

- [Paragliding in Pokhara 2026 guide](https://travelhimalayanepal.com/blog/nepal-paragliding-pokhara-guide-2026)
- [Bir Billing paragliding — price, altitude, season](https://www.abhibus.com/blog/bir-billing-paragliding-in-india/)
- [Koh Tao PADI course prices](https://www.blackturtledive.com/diving-course-prices/)
- [Koh Tao diving cost guide](https://siamscuba.com/blog/koh-tao-diving-cost-guide)
- [Gulmarg ski and snowboard season](https://skigulmarg.com/faq/snow-and-skiing)
- [Krasnaya Polyana season guide](https://russiable.com/skiing-krasnaya-polyana-sochi/)
