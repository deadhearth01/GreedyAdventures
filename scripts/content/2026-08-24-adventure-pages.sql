-- =============================================================================
-- ADVENTURE LANDING PAGES
-- =============================================================================
-- Turns /adventures/<slug> from a filtered product listing into a page about
-- the sport. Four tables: one row per adventure plus three ordered child lists.
--
-- Registered in _meta_* the same way the existing eight content tables are, so
-- `npm run db:generate` emits data/catalog/adventurePages.js with no change to
-- the generator.
--
--   node scripts/db-generate.mjs        (or npm run db:generate)
--
-- Re-runnable: every statement drops and recreates, so editing the copy below
-- and running it again is the way to change the pages.
-- =============================================================================

DROP TABLE IF EXISTS adventure_pages;
DROP TABLE IF EXISTS adventure_page_facts;
DROP TABLE IF EXISTS adventure_page_steps;
DROP TABLE IF EXISTS adventure_page_gear;

CREATE TABLE adventure_pages (
  adventure_id  INTEGER PRIMARY KEY,
  intro_heading TEXT,
  intro_body    TEXT,   -- paragraphs separated by a blank line
  path_heading  TEXT,
  path_intro    TEXT,
  gear_heading  TEXT,
  gear_intro    TEXT,
  cta_heading   TEXT,
  cta_body      TEXT
);

CREATE TABLE adventure_page_facts (
  id           INTEGER PRIMARY KEY,
  adventure_id INTEGER,
  sort_order   REAL,
  icon         TEXT,
  label        TEXT,
  value        TEXT
);

CREATE TABLE adventure_page_steps (
  id           INTEGER PRIMARY KEY,
  adventure_id INTEGER,
  sort_order   REAL,
  icon         TEXT,
  title        TEXT,
  body         TEXT,
  link_label   TEXT,
  link_href    TEXT
);

CREATE TABLE adventure_page_gear (
  id           INTEGER PRIMARY KEY,
  adventure_id INTEGER,
  sort_order   REAL,
  icon         TEXT,
  title        TEXT,
  body         TEXT
);

-- -----------------------------------------------------------------------------
-- 1 · SKYDIVING
-- -----------------------------------------------------------------------------
INSERT INTO adventure_pages VALUES (
  1,
  'Falling is the easy part',
  'A tandem jump asks nothing of you. You arrive, you sign a form, you spend twenty minutes with the instructor strapped to your back learning one body position, and then you are at 13,000 feet with the door open. Freefall lasts about forty-five seconds. Under canopy it is another five minutes, quiet, with the Gulf of Thailand underneath you.

Everything after that is a decision you make later. Most people jump once. Some come back and go through AFF, which is the route to jumping alone, and a smaller number keep going to a licence that is recognised at any dropzone in the world.

We run tandems at Pattaya year-round, and the training programmes there too. Dubai and Pokhara are one-offs — a jump over the Palm, and a jump with Everest on the horizon.',
  'From your first jump to your own licence',
  'Nobody does all of this, and nobody needs to. Each step is a place you can stop.',
  'What you are wearing',
  'All of it is provided and all of it is checked twice before you board — once by the instructor who packed it and once by the instructor jumping with you.',
  'Ready when you are',
  'Slots are held on request and paid at the dropzone. Message us and we will tell you what is open this week.'
);

INSERT INTO adventure_page_facts (adventure_id, sort_order, icon, label, value) VALUES
  (1, 0, 'level',     'Exit altitude',  '13,000 ft'),
  (1, 1, 'timer',     'Freefall',       '45 seconds'),
  (1, 2, 'season',    'Season',         'All year at Pattaya'),
  (1, 3, 'people',    'Minimum age',    '18, with photo ID'),
  (1, 4, 'health',    'Weight limit',   '100 kg for tandems'),
  (1, 5, 'clipboard', 'Experience',     'None for a tandem');

INSERT INTO adventure_page_steps (adventure_id, sort_order, icon, title, body, link_label, link_href) VALUES
  (1, 0, 'parachute', 'Jump tandem',
   'Attached to an instructor for the whole jump. Twenty minutes of briefing, one body position to remember, and you are done. This is where everybody starts.',
   'See tandem packages', '/book'),
  (1, 1, 'coach', 'Learn to jump alone — AFF',
   'Accelerated Freefall. Seven to ten days, two instructors holding you on the early jumps and letting go on the later ones. You leave jumping solo.',
   'AFF course', '/courses/aff-skydiving-course-thailand-crs1'),
  (1, 2, 'licence', 'Get your A-Licence',
   'Twenty-five jumps, the canopy and formation work, and the USPA exam. Three to four weeks. This is the card that lets you jump at any dropzone without supervision.',
   'A-Licence course', '/learn'),
  (1, 3, 'camera', 'Keep going',
   'Coached jumps, canopy piloting, formation flying, wingsuit. The point of a licence is everything it opens up afterwards.',
   'All skydiving courses', '/learn');

INSERT INTO adventure_page_gear (adventure_id, sort_order, icon, title, body) VALUES
  (1, 0, 'parachute', 'Main and reserve',
   'Two parachutes, always. The reserve is packed and certified by a rigger, and an automatic activation device will deploy it for you if it ever needs to.'),
  (1, 1, 'shield', 'Harness and container',
   'The tandem harness attaches at four points and is tightened by the instructor before you walk to the aircraft, then again in it.'),
  (1, 2, 'level', 'Altimeter',
   'Worn on the wrist. On a tandem the instructor flies the jump, but you will be shown how to read it.'),
  (1, 3, 'camera', 'Camera, if you want one',
   'Shot by a second jumper flying alongside you, not on a stick. Added to the Deluxe and VIP packages.');

-- -----------------------------------------------------------------------------
-- 2 · PARAGLIDING
-- -----------------------------------------------------------------------------
INSERT INTO adventure_pages VALUES (
  2,
  'The cheapest way into free flight',
  'A paraglider is a wing and a harness and nothing else — no engine, no aircraft, no jump. You run a few steps off a slope and the wing is already flying. That is the whole launch.

It is the easiest of the four to try and the slowest to master. A tandem flight over Phewa Lake or the Kangra Valley needs nothing from you but a short run and a willingness to sit down when told. Learning to fly your own wing is a fortnight on a training hill before you go anywhere near a mountain.

Bir Billing is the site people fly to India for. Sarangkot in Pokhara puts the Annapurnas across the whole horizon.',
  'From a passenger to a pilot',
  'Two steps, and a long, good gap between them.',
  'What you are flying',
  'On a tandem the pilot brings and checks everything. On the course you learn to lay out, inspect and pack the wing yourself, because that is most of what flying safely is.',
  'Come and fly',
  'Season matters more here than anywhere else we operate. Message us and we will tell you when the site you want is flying.'
);

INSERT INTO adventure_page_facts (adventure_id, sort_order, icon, label, value) VALUES
  (2, 0, 'summit',  'Launch',        'Bir Billing · Sarangkot'),
  (2, 1, 'timer',   'Flight time',   '15–30 minutes'),
  (2, 2, 'season',  'Best season',   'Oct–Jun, site depending'),
  (2, 3, 'cloudy',  'Depends on',    'Wind and cloudbase'),
  (2, 4, 'people',  'Minimum age',   '16 with a guardian'),
  (2, 5, 'clipboard', 'Experience',  'None for a tandem');

INSERT INTO adventure_page_steps (adventure_id, sort_order, icon, title, body, link_label, link_href) VALUES
  (2, 0, 'paraglider', 'Fly tandem',
   'A qualified pilot flies; you sit in front. A short run at launch and a short walk at landing is all that is asked of you. Fifteen to thirty minutes in the air depending on conditions.',
   'See tandem flights', '/book'),
  (2, 1, 'coach', 'Learn on the training hill',
   'The P1 course starts on a shallow slope doing ground handling — inflating the wing, holding it overhead, walking with it. Unglamorous, and it is the part that makes everything after it safe.',
   'Pilot course (P1)', '/courses/paragliding-pilot-course-p1-bir-billing-crs9'),
  (2, 2, 'licence', 'Fly your own wing',
   'By the end of the course you are launching, flying a circuit and landing on your own at a site you know, with a radio and an instructor watching.',
   'All paragliding courses', '/learn');

INSERT INTO adventure_page_gear (adventure_id, sort_order, icon, title, body) VALUES
  (2, 0, 'paraglider', 'Wing',
   'A tandem wing is larger and slower than a solo one. It is laid out and inspected line by line before every flight.'),
  (2, 1, 'shield', 'Harness and reserve',
   'You sit in a padded harness clipped to the pilot''s. A reserve parachute is mounted between you and has never needed to be used on our flights.'),
  (2, 2, 'health', 'Helmet',
   'Worn from launch to landing. Provided.'),
  (2, 3, 'cloudy', 'The weather',
   'Not equipment, but it is the thing that decides whether you fly. A cancelled flight moves to the next window at no cost.');

-- -----------------------------------------------------------------------------
-- 3 · SCUBA DIVING
-- -----------------------------------------------------------------------------
INSERT INTO adventure_pages VALUES (
  3,
  'Koh Tao certifies more divers than almost anywhere',
  'There is a reason for that, and it is not marketing. The training bays are shallow, sheltered and warm enough to spend an hour in without a wetsuit thinking about it. Visibility is reliable. The reef starts a few minutes from shore.

A Discover Scuba Diving day is one dive with an instructor within arm''s reach the whole time, in water shallow enough to stand up in for the skills. No certificate, no commitment, and most of a day.

Open Water is three to four days and it is the qualification. It is recognised worldwide and it never expires, which makes it the best-value thing on this site.',
  'From your first breath underwater to certified',
  'The first step tells you whether you like it. The second one lets you do it anywhere.',
  'What you are breathing through',
  'Every set is serviced on a schedule and checked by you and your instructor before each dive — that check is the first skill you are taught, and you do it every single time.',
  'Get in the water',
  'Courses run continuously on Koh Tao. Message us with your dates and we will place you.'
);

INSERT INTO adventure_page_facts (adventure_id, sort_order, icon, label, value) VALUES
  (3, 0, 'level',     'Max depth',     '12 m try-dive · 18 m certified'),
  (3, 1, 'timer',     'Time in water', '40–50 minutes per dive'),
  (3, 2, 'season',    'Season',        'All year, best Mar–Sep'),
  (3, 3, 'people',    'Minimum age',   '10 for junior courses'),
  (3, 4, 'health',    'Swim test',     '200 m swim, 10 min float'),
  (3, 5, 'clipboard', 'Certification', 'PADI, worldwide, no expiry');

INSERT INTO adventure_page_steps (adventure_id, sort_order, icon, title, body, link_label, link_href) VALUES
  (3, 0, 'regulator', 'Try one dive',
   'Discover Scuba Diving. An instructor beside you the whole dive, skills done standing in shallow water first. If you hate it you have lost a morning.',
   'Discover Scuba Diving', '/book'),
  (3, 1, 'licence', 'Get certified — Open Water',
   'Three to four days: theory, confined-water skills, then four open-water dives. You come out qualified to dive to 18 metres anywhere in the world with a buddy.',
   'Open Water course', '/courses/padi-open-water-diver-course-koh-tao-crs8'),
  (3, 2, 'compass', 'Go deeper',
   'Advanced Open Water adds navigation, deep and night diving. After that the specialities are wreck, nitrox and whatever the site you are on is known for.',
   'All diving courses', '/learn');

INSERT INTO adventure_page_gear (adventure_id, sort_order, icon, title, body) VALUES
  (3, 0, 'regulator', 'Regulator and octopus',
   'The regulator you breathe from, plus a second one on a yellow hose for your buddy. Serviced on a schedule and pressure-checked before every dive.'),
  (3, 1, 'shield', 'BCD and tank',
   'The buoyancy jacket the tank clips into. Learning to control your depth with breath rather than the inflator is most of what the course teaches.'),
  (3, 2, 'level', 'Gauges and computer',
   'Depth, remaining air, and no-decompression time. Checking them on a rhythm is a habit built during the course.'),
  (3, 3, 'health', 'Mask, fins, wetsuit',
   'All provided. Bring your own mask if you have one that fits — it is the single piece worth owning.');

-- -----------------------------------------------------------------------------
-- 4 · SNOWBOARDING
-- -----------------------------------------------------------------------------
INSERT INTO adventure_pages VALUES (
  4,
  'Two mountains, both under-rated',
  'Gulmarg runs a gondola to just under 4,000 metres in Kashmir, over terrain that is mostly ungroomed. It is not a resort in the European sense — there are no pisted motorways down, and that is exactly why people go.

The mountains above Sochi are the other half. Olympic infrastructure, long groomed runs, and considerably more of them.

A beginner day is a lesson, a lift pass and gear, and by the end of it most people are linking turns on a green run. The three-day course is the one that makes it stick.',
  'From your first day to riding the mountain',
  'Snowboarding is famously hard for two days and then it clicks.',
  'What you are riding',
  'Board, boots and bindings are fitted to your height and weight on the morning of the first day. A board that is the wrong length makes the first day harder than it needs to be.',
  'Book a season',
  'Both mountains are seasonal and the good weeks go early. Message us and we will tell you what is left.'
);

INSERT INTO adventure_page_facts (adventure_id, sort_order, icon, label, value) VALUES
  (4, 0, 'summit',    'Top lift',      '3,980 m at Gulmarg'),
  (4, 1, 'season',    'Season',        'Jan–Mar at Gulmarg'),
  (4, 2, 'cloudy',    'Terrain',       'Mostly ungroomed'),
  (4, 3, 'timer',     'First turns',   'Day one, most people'),
  (4, 4, 'people',    'Minimum age',   '12 for group lessons'),
  (4, 5, 'clipboard', 'Experience',    'None for the beginner course');

INSERT INTO adventure_page_steps (adventure_id, sort_order, icon, title, body, link_label, link_href) VALUES
  (4, 0, 'snowboarding', 'Take a day',
   'A lesson, a lift pass and all the gear. Falling over is the curriculum on day one — everybody does it and it is why the slope is a nursery slope.',
   'See the day package', '/book'),
  (4, 1, 'coach', 'Do the three-day course',
   'Three consecutive days with the same instructor. Long enough to get past the two days of frustration and out onto a real run.',
   'Beginner course', '/courses/snowboard-beginner-course-gulmarg-crs10'),
  (4, 2, 'summit', 'Ride the mountain',
   'Once you can link turns confidently, Gulmarg''s upper gondola opens up terrain most resorts would rope off. Go with a guide the first time.',
   'Snowboarding trips', '/adventure-trips');

INSERT INTO adventure_page_gear (adventure_id, sort_order, icon, title, body) VALUES
  (4, 0, 'snowboarding', 'Board, boots, bindings',
   'Fitted to your height and weight. Boots matter more than the board — a boot that moves inside itself makes turning guesswork.'),
  (4, 1, 'health', 'Helmet and wrist guards',
   'Both included, both worth wearing. Wrists are the injury beginners actually get, because the instinct is to put a hand down.'),
  (4, 2, 'cloudy', 'Layers and goggles',
   'Gulmarg is cold and bright at altitude. Goggles are provided; bring thermals and gloves you trust.'),
  (4, 3, 'caution', 'Off-piste is different',
   'The ungroomed terrain above the gondola is avalanche country. Nobody should be on it without a guide, and we will not book you onto it unguided.');

-- -----------------------------------------------------------------------------
-- CODEGEN REGISTRATION
-- -----------------------------------------------------------------------------
DELETE FROM _meta_tables  WHERE table_name LIKE 'adventure_page%';
DELETE FROM _meta_columns WHERE table_name LIKE 'adventure_page%';
DELETE FROM _meta_modules WHERE name = 'adventurePages';

INSERT INTO _meta_tables (table_name, module, path, sort_order) VALUES
  ('adventure_pages',       'adventurePages', 'adventurePages', 80),
  ('adventure_page_facts',  'adventurePages', 'facts',          81),
  ('adventure_page_steps',  'adventurePages', 'steps',          82),
  ('adventure_page_gear',   'adventurePages', 'gear',           83);

INSERT INTO _meta_columns (table_name, column_name, kind, sort_order) VALUES
  ('adventure_pages','adventure_id','number',0),
  ('adventure_pages','intro_heading','text',1),
  ('adventure_pages','intro_body','text',2),
  ('adventure_pages','path_heading','text',3),
  ('adventure_pages','path_intro','text',4),
  ('adventure_pages','gear_heading','text',5),
  ('adventure_pages','gear_intro','text',6),
  ('adventure_pages','cta_heading','text',7),
  ('adventure_pages','cta_body','text',8),

  ('adventure_page_facts','id','number',0),
  ('adventure_page_facts','adventure_id','number',1),
  ('adventure_page_facts','sort_order','number',2),
  ('adventure_page_facts','icon','text',3),
  ('adventure_page_facts','label','text',4),
  ('adventure_page_facts','value','text',5),

  ('adventure_page_steps','id','number',0),
  ('adventure_page_steps','adventure_id','number',1),
  ('adventure_page_steps','sort_order','number',2),
  ('adventure_page_steps','icon','text',3),
  ('adventure_page_steps','title','text',4),
  ('adventure_page_steps','body','text',5),
  ('adventure_page_steps','link_label','text',6),
  ('adventure_page_steps','link_href','text',7),

  ('adventure_page_gear','id','number',0),
  ('adventure_page_gear','adventure_id','number',1),
  ('adventure_page_gear','sort_order','number',2),
  ('adventure_page_gear','icon','text',3),
  ('adventure_page_gear','title','text',4),
  ('adventure_page_gear','body','text',5);

INSERT INTO _meta_modules (name, kind, default_path, exports_json, header, sort_order) VALUES (
  'adventurePages',
  'content',
  'adventurePages',
  '[{"name":"facts","path":"facts","extra":true},{"name":"steps","path":"steps","extra":true},{"name":"gear","path":"gear","extra":true}]',
  '/* =============================================================================
 * ADVENTURE LANDING PAGES  —  the page about the sport, not the product list
 * =============================================================================
 * One row per adventure, plus three ordered child lists. Together these draw
 * /adventures/<slug>-a<id>.
 *
 * WHY THIS EXISTS
 *   That URL used to render the filtered product listing — the same grid as
 *   /book with one filter pre-applied. Four adventure pages that differed only
 *   by which photograph sat behind the title. Somebody arriving on "Scuba
 *   Diving" met a catalogue rather than an answer to "what is this, and is it
 *   for me".
 *
 *   The catalogue still exists and is still good; it lives at /book, which is
 *   where a catalogue belongs.
 *
 * WHAT DRAWS WHAT
 *   intro_heading / intro_body ... the opening section. Blank lines in
 *                                  intro_body become separate paragraphs.
 *   facts ........................ the six-cell grid under the intro
 *   path_heading / path_intro .... heading for the progression
 *   steps ........................ the numbered progression. THIS is the block
 *                                  that makes the four pages genuinely
 *                                  different — skydiving''s ladder is nothing
 *                                  like scuba''s.
 *   gear_heading / gear_intro .... heading for the equipment section
 *   gear ......................... the equipment cards
 *   cta_heading / cta_body ....... the closing block above the footer
 *
 * ICONS
 *   Every `icon` is a name from components/icons/HandIcon.jsx. Use one that is
 *   already in there — an unknown name renders nothing rather than erroring.
 *
 * PACKAGES, DROPZONES AND GUIDES ARE NOT HERE
 *   Those blocks are filtered views of experiences, courses, destinations and
 *   blog_posts. A package appears on this page and on /book from one row, so
 *   editing it in one place changes both.
 *
 * TO ADD A FIFTH ADVENTURE
 *   One row here and a handful in the three child tables. Nothing in the page
 *   component changes.
 * ========================================================================== */',
  16
);
