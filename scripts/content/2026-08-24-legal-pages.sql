-- =============================================================================
-- PRIVACY, TERMS AND CANCELLATIONS — three pages instead of one
-- =============================================================================
-- All three footer links pointed at /terms. Privacy and Cancellations did not
-- exist; privacy was four lines inside the terms page and cancellation policy
-- was two.
--
-- Each is its own route now, with its own table, using the same `prose` block
-- shape the terms page already rendered — so the component is shared, not
-- copied.
--
--   sqlite3 content/greedy.sqlite < scripts/content/2026-08-24-legal-pages.sql
--   npm run db:generate
--
-- ⚠ NOT LEGAL ADVICE. This is a plain-language description of how the business
--   actually operates, written from the terms the site already committed to. It
--   has not been through a lawyer. Anything here that states a number — a
--   window, a percentage, a retention period — is a commitment; read those
--   first. They are listed in docs/content-to-confirm.md.
-- =============================================================================

DROP TABLE IF EXISTS pages_privacy_blocks;
DROP TABLE IF EXISTS pages_cancellations_blocks;

CREATE TABLE pages_privacy_blocks       ("id" TEXT, "type" TEXT, "sections" TEXT);
CREATE TABLE pages_cancellations_blocks ("id" TEXT, "type" TEXT, "sections" TEXT);

-- -----------------------------------------------------------------------------
-- TERMS — rewritten. Cancellation and privacy detail moved to their own pages,
-- leaving this page to do one job: what you are agreeing to when you book.
-- -----------------------------------------------------------------------------
DELETE FROM pages_terms_blocks;
INSERT INTO pages_terms_blocks VALUES ('content','prose', json('[
 {"id":1,"heading":"Who you are booking with","paragraphs":[
  "Greedy Adventures arranges adventure activities with the operators who run them — the dropzones that fly the aircraft, the schools that certify the divers, the pilots who fly the tandems. We are the booking and the point of contact; the activity itself is delivered by the operator named on the package page.",
  "This matters in one practical way: the operator''s own safety rules, weight limits and medical requirements apply on the day, and they are final. Where we know them, they are written on the package page."]},

 {"id":2,"heading":"Booking and payment","paragraphs":[
  "Slots are held on request. There is no cart and no payment gateway on this website, and no card details are ever entered here.",
  "You pay the operator directly at the dropzone, dive shop or mountain on the day, unless the package page says otherwise. Multi-day trips and courses with fixed departure dates may ask for a deposit to hold a place; if so it is stated on that trip''s page and agreed in writing before anything is taken.",
  "Prices are shown in the currency they are quoted in — Thai baht for Thailand, Indian rupees for India — and are not converted. What you see is what the operator charges."]},

 {"id":3,"heading":"Requirements","paragraphs":[
  "You must be 18 or older to make a tandem skydive, and you must bring valid photo identification. Some activities accept younger participants with a guardian present: paragliding from 16, scuba from 10 on junior courses, snowboard group lessons from 12.",
  "Tandem skydives carry a 100 kg weight limit. It is a limit of the harness and the canopy, not a judgement, and it cannot be waived.",
  "You must declare any heart condition, respiratory condition, recent surgery, pregnancy, or anything you take regular medication for. Scuba requires a medical questionnaire and, for some answers, a doctor''s sign-off before you can be certified.",
  "Nobody under the influence of alcohol or drugs will be permitted to take part. This is not negotiable and no refund is given in that situation."]},

 {"id":4,"heading":"Safety and the operator''s discretion","paragraphs":[
  "Every activity we sell is weather-dependent and condition-dependent. The instructor, pilot or divemaster on the day has absolute discretion to delay, shorten or stop an activity, and to decline a participant, on safety grounds.",
  "If that happens you are not being penalised, and the cancellations page sets out exactly what you get back."]},

 {"id":5,"heading":"Photos and video","paragraphs":[
  "Photo and video packages are shot by the operator. Where a package includes media, it is normally handed over the same day; if equipment fails and no usable footage exists, that portion of the price is refunded.",
  "We sometimes ask whether we can use a photograph of your jump on this site or on Instagram. We ask first, every time, and no is a complete answer with no effect on your booking."]},

 {"id":6,"heading":"Complaints and liability","paragraphs":[
  "If something goes wrong, tell us. The fastest route is WhatsApp on the number in the footer, and we will take it up with the operator on your behalf.",
  "Adventure sports carry inherent risk that cannot be removed by any amount of training or equipment. You will be asked to sign the operator''s own waiver on the day, and you should read it. Nothing on this page limits any right you have that cannot be limited by law."]},

 {"id":7,"heading":"Changes to these terms","paragraphs":[
  "These terms apply from the date shown at the foot of the page. If they change, the version in force is the one published when you booked."]}
]'));

-- -----------------------------------------------------------------------------
-- CANCELLATIONS
-- -----------------------------------------------------------------------------
INSERT INTO pages_cancellations_blocks VALUES ('content','prose', json('[
 {"id":1,"heading":"The short version","paragraphs":[
  "If the weather stops you jumping, you do not lose your money — you move to the next window or another date, at no cost.",
  "If you cancel, what happens depends on how much notice you give and whether the operator has already committed a seat or an instructor to you.",
  "If you do not turn up, the slot is gone."]},

 {"id":2,"heading":"If the weather stops the activity","paragraphs":[
  "Skydiving, paragliding and snowboarding all run only in safe conditions, and the person on the ground decides what is safe. Diving is called on sea state and visibility.",
  "If your load, flight or dive is held for weather you can wait for the next window the same day at no cost, move to any other date at no cost, or take a full refund of anything you have paid.",
  "There is no charge and no admin fee for a weather move. It is the most common reason an activity does not run and it is nobody''s fault."]},

 {"id":3,"heading":"If the activity is stopped part-way","paragraphs":[
  "If an aircraft turns back, a dive is aborted or a lift closes after you have started, the operator will either re-run the activity when conditions allow or refund the portion you did not receive.",
  "On a multi-dive or multi-jump package, days already completed are not refunded — the days you did not get are."]},

 {"id":4,"heading":"If you cancel","paragraphs":[
  "Single-day activities — a tandem jump, a tandem flight, a discover-scuba day, a snowboard day. Cancel with more than 48 hours'' notice and there is nothing to pay. Inside 48 hours the operator may have committed an instructor and a seat to you, so a charge may apply; we will tell you what it is before you confirm anything.",
  "Courses. Cancel more than 7 days before the start date and any deposit is refunded in full. Inside 7 days the deposit may be held against the instructor time already reserved. Once a course has started it is not refundable, because the instructor is committed for its whole length — but it can usually be paused and resumed within the same season.",
  "Multi-day trips and camps. These have fixed departure dates, flights and accommodation booked against them, and the terms are stricter. They are stated on each trip''s own page and they are the terms that apply.",
  "To cancel, message us on WhatsApp. A cancellation is effective when we acknowledge it, not when it is sent."]},

 {"id":5,"heading":"If you do not turn up","paragraphs":[
  "A no-show is treated as a same-day cancellation and the slot is not refunded. If something has genuinely gone wrong on the way, tell us as early as you can — we would much rather move you than lose you."]},

 {"id":6,"heading":"If we or the operator cancel","paragraphs":[
  "If we cancel for any reason other than weather or safety — a schedule change, an aircraft out of service, a course that does not fill — you choose between a full refund and an alternative date. Where the alternative costs more, we cover the difference.",
  "We will never quietly move you onto a different package. Any change is offered, not applied."]},

 {"id":7,"heading":"How refunds are paid","paragraphs":[
  "Because payment is taken by the operator on the day, most cancellations involve nothing to refund — there is simply nothing to pay.",
  "Where a deposit has been paid, it is returned by the same method it was sent, normally within 7 working days of the cancellation being confirmed. Any bank or transfer fee charged by your own bank is outside our control."]},

 {"id":8,"heading":"Travel insurance","paragraphs":[
  "We strongly recommend insurance that explicitly covers the activity you are booking. Many standard travel policies exclude skydiving, freefall and diving below a certain depth, and a policy that excludes the thing you came to do is not cover.",
  "This policy governs what we and the operator refund. It cannot cover your flights, your accommodation or your time."]}
]'));

-- -----------------------------------------------------------------------------
-- PRIVACY
-- -----------------------------------------------------------------------------
INSERT INTO pages_privacy_blocks VALUES ('content','prose', json('[
 {"id":1,"heading":"The short version","paragraphs":[
  "We collect what you send us in order to arrange your activity, and nothing else. We do not sell it, we do not share it for marketing, and we do not run advertising trackers on this site.",
  "There are no accounts on this website, so there is nothing to log in to and no profile stored against you."]},

 {"id":2,"heading":"What we collect, and when","paragraphs":[
  "When you message us on WhatsApp: your phone number, your name as it appears on WhatsApp, and whatever you write. This is how most bookings happen.",
  "When you use the contact form: your name, your email address, and your message.",
  "When you subscribe to the newsletter: your email address, and nothing else.",
  "When you book: the details the operator needs on the day — usually name, age, weight for tandem activities, and any medical information you have declared. Medical information is given to the operator running your activity and to nobody else.",
  "We do not ask for and never store card details. There is no payment gateway on this site."]},

 {"id":3,"heading":"What we do with it","paragraphs":[
  "We use your details to answer your question, arrange your booking, and tell you if something about it changes.",
  "We pass to the operator only what they need to run your activity safely and to have you on the manifest.",
  "If you subscribe to the newsletter we send occasional email about season dates, course openings and trips. Every one of those has an unsubscribe link and one click is enough."]},

 {"id":4,"heading":"Who else can see it","paragraphs":[
  "The operator running your activity — the dropzone, the dive school, the flying site — receives your booking details. They are named on the package page before you book.",
  "This site is hosted by Vercel, which processes standard server logs including IP addresses.",
  "Conversations you start on WhatsApp are carried by WhatsApp and subject to their privacy policy as well as this one.",
  "The About page embeds reels from Instagram. Those are loaded by Instagram in a frame, and Instagram may set cookies and see that a browser requested them. We receive nothing from those embeds.",
  "That is the complete list. We do not use Google Analytics, advertising pixels, or third-party trackers."]},

 {"id":5,"heading":"How long we keep it","paragraphs":[
  "Booking correspondence is kept for 24 months after the activity, because questions about a jump, a certification or an insurance claim tend to arrive long after the day itself.",
  "Newsletter subscriptions are kept until you unsubscribe.",
  "Medical declarations are kept by the operator under their own retention rules, not by us."]},

 {"id":6,"heading":"Your rights","paragraphs":[
  "You can ask us what we hold about you, ask for it to be corrected, or ask for it to be deleted. Message us on WhatsApp or email the address in the footer and we will action it within 30 days.",
  "Deletion is straightforward, with one exception: where we are required to retain a record for insurance or safety reasons, we will say so and tell you when it can be removed.",
  "You can unsubscribe from the newsletter at any time without affecting anything else."]},

 {"id":7,"heading":"Cookies","paragraphs":[
  "This site sets no advertising or analytics cookies of its own.",
  "Instagram embeds on the About page and any embedded video may set their own cookies when they load. Blocking third-party cookies in your browser will stop those and the rest of the site will work normally."]},

 {"id":8,"heading":"Children","paragraphs":[
  "Some activities accept participants under 18 with a guardian. In those cases we deal with the guardian, and the details we collect about a minor are limited to what the operator needs for safety on the day."]},

 {"id":9,"heading":"Getting in touch","paragraphs":[
  "Anything about your data — a question, a correction, a deletion request — goes to the WhatsApp number or the email address in the footer of this page. A real person reads it."]}
]'));

-- -----------------------------------------------------------------------------
-- PAGE SETTINGS
-- -----------------------------------------------------------------------------
DELETE FROM settings WHERE key LIKE 'pages.privacy.%' OR key LIKE 'pages.cancellations.%';

UPDATE settings SET value = 'Terms and conditions'          WHERE key = 'pages.terms.title';
UPDATE settings SET value = 'What you are agreeing to when you book, in plain language.'
  WHERE key = 'pages.terms.subtitle';

INSERT INTO settings (key, module, value, value_type, sort_order) VALUES
 ('pages.privacy.slug','pages','privacy','text',150),
 ('pages.privacy.title','pages','Privacy','text',151),
 ('pages.privacy.subtitle','pages','What we collect, why, and how to have it removed.','text',152),
 ('pages.privacy.seo_title','pages','Privacy — Greedy Adventures','text',153),
 ('pages.privacy.seo_description','pages','What Greedy Adventures collects when you get in touch or book, who it is shared with, how long it is kept, and how to have it deleted.','text',154),

 ('pages.cancellations.slug','pages','cancellations','text',160),
 ('pages.cancellations.title','pages','Cancellations','text',161),
 ('pages.cancellations.subtitle','pages','Weather, changes of plan, and what happens to your money.','text',162),
 ('pages.cancellations.seo_title','pages','Cancellations and refunds — Greedy Adventures','text',163),
 ('pages.cancellations.seo_description','pages','What happens if weather stops your jump, if you cancel, or if you cannot make the date. Refund terms for jumps, courses and multi-day trips.','text',164);

-- -----------------------------------------------------------------------------
-- CODEGEN REGISTRATION
-- -----------------------------------------------------------------------------
DELETE FROM _meta_tables  WHERE table_name IN ('pages_privacy_blocks','pages_cancellations_blocks');
DELETE FROM _meta_columns WHERE table_name IN ('pages_privacy_blocks','pages_cancellations_blocks');

INSERT INTO _meta_tables (table_name, module, path, sort_order) VALUES
 ('pages_privacy_blocks',      'pages','pages.privacy.blocks',      32),
 ('pages_cancellations_blocks','pages','pages.cancellations.blocks',33);

INSERT INTO _meta_columns (table_name, column_name, kind, sort_order) VALUES
 ('pages_privacy_blocks','id','text',0),
 ('pages_privacy_blocks','type','text',1),
 ('pages_privacy_blocks','sections','json',2),
 ('pages_cancellations_blocks','id','text',0),
 ('pages_cancellations_blocks','type','text',1),
 ('pages_cancellations_blocks','sections','json',2);

UPDATE _meta_modules
   SET exports_json = '[{"name":"about","path":"pages.about","extra":false},{"name":"becomeInstructor","path":"pages.becomeInstructor","extra":false},{"name":"cancellations","path":"pages.cancellations","extra":false},{"name":"contact","path":"pages.contact","extra":false},{"name":"helpCenter","path":"pages.helpCenter","extra":false},{"name":"notFound","path":"pages.notFound","extra":false},{"name":"pages","path":"pages","extra":false},{"name":"privacy","path":"pages.privacy","extra":false},{"name":"team","path":"pages.team","extra":true},{"name":"terms","path":"pages.terms","extra":false}]'
 WHERE name = 'pages';

-- -----------------------------------------------------------------------------
-- THE FOOTER LINKS — three links, three destinations
-- -----------------------------------------------------------------------------
UPDATE site_legal_links SET href = '/privacy'       WHERE label = 'Privacy';
UPDATE site_legal_links SET href = '/terms'         WHERE label = 'Terms';
UPDATE site_legal_links SET href = '/cancellations' WHERE label = 'Cancellations';
