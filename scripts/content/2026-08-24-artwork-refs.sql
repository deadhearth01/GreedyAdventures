-- =============================================================================
-- POINT THE CONTENT AT THE 2026-08-24 ARTWORK
-- =============================================================================
--   sqlite3 content/greedy.sqlite < scripts/content/2026-08-24-artwork-refs.sql
--   npm run db:generate
--
-- Three problems this fixes, all of them visible on the paragliding page:
--
--   WRONG COUNTRY   Bir Billing (Himachal) was showing pokhara-2.jpg, a
--                   photograph of Nepal. Gulmarg (Kashmir) was showing
--                   russia.jpg. A card that names a place and shows a different
--                   one is worse than a card with no photograph.
--
--   WRONG SPORT     Pokhara Dropzone used a tandem skydiving shot, and it
--                   appears under "Where you can do it" on the PARAGLIDING
--                   page. One of the Bir Billing files was a graphic with
--                   "SKYDIVE NEPAL" set in display type across it.
--
--   DUPLICATES      Both paragliding experiences carried the identical two
--                   files, so three cards in one row read as the same orange
--                   wing over the same valley.
--
-- Alt text is rewritten with each one, because an alt that describes the old
-- picture is worse than no alt at all.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- DESTINATIONS — the right place, in the right country
-- -----------------------------------------------------------------------------
UPDATE destinations SET images_json = json('[
 {"file":"pokhara.jpg","alt":"The Annapurna range at first light across Phewa Lake, with a paraglider over the Sarangkot ridge"}
]') WHERE id = 3;   -- Pokhara Dropzone

UPDATE destinations SET images_json = json('[
 {"file":"bir-billing.jpg","alt":"The Kangra Valley from the Billing launch, terraced fields below the Dhauladhar range"}
]') WHERE id = 6;   -- Bir Billing  (was pokhara-2.jpg — a photograph of Nepal)

UPDATE destinations SET images_json = json('[
 {"file":"koh-tao.jpg","alt":"A granite headland on Koh Tao falling into shallow turquoise water"}
]') WHERE id = 7;   -- Koh Tao      (was the generic thailand.jpg)

UPDATE destinations SET images_json = json('[
 {"file":"gulmarg.jpg","alt":"The Gulmarg bowl above the treeline, snow-laden pines below the Pir Panjal range"}
]') WHERE id = 8;   -- Gulmarg      (was russia.jpg — a photograph of Russia)

-- -----------------------------------------------------------------------------
-- PARAGLIDING — three products, three different photographs
-- -----------------------------------------------------------------------------
UPDATE experiences SET images_json = json('[
 {"file":"paragliding-phewa.jpg","alt":"A tandem paraglider over Phewa Lake with the Annapurna range behind"},
 {"file":"paragliding-wide.jpg","alt":"A paraglider wing against layered Himalayan ridges"}
]') WHERE id = 8;   -- Tandem over Phewa Lake, Sarangkot

UPDATE experiences SET images_json = json('[
 {"file":"paragliding-kangra.jpg","alt":"A tandem paraglider high over the terraced fields of the Kangra Valley"},
 {"file":"paragliding-wing.jpg","alt":"A paraglider wing against layered ridgelines"}
]') WHERE id = 9;   -- Bir Billing, the Kangra Valley flight

UPDATE courses SET images_json = json('[
 {"file":"paragliding-course.jpg","alt":"A student ground-handling a wing on a training slope, instructor watching"},
 {"file":"paragliding-flight.jpg","alt":"A paraglider above the Himalayan foothills"}
]') WHERE id = 9;   -- Paragliding Pilot Course (P1)

-- -----------------------------------------------------------------------------
-- SCUBA AND SNOWBOARDING
-- -----------------------------------------------------------------------------
UPDATE experiences SET images_json = json('[
 {"file":"scuba-discover.jpg","alt":"An instructor and one student in bright shallow water above a sandy bottom"},
 {"file":"scuba-reef.jpg","alt":"Divers over a shallow tropical reef"}
]') WHERE id = 10;  -- Discover Scuba Diving

UPDATE courses SET images_json = json('[
 {"file":"scuba-openwater.jpg","alt":"Three divers in a line over a reef slope, an instructor leading"},
 {"file":"scuba-divers.jpg","alt":"Two divers descending over coral"}
]') WHERE id = 8;   -- PADI Open Water, Koh Tao

UPDATE experiences SET images_json = json('[
 {"file":"snowboard-gulmarg.jpg","alt":"A beginner mid-turn on an open slope with an instructor downhill"},
 {"file":"snowboarding-ride.jpg","alt":"Carving a fresh line in Gulmarg powder"}
]') WHERE id = 11;  -- Gulmarg Snowboard Day

UPDATE courses SET images_json = json('[
 {"file":"snowboard-gulmarg.jpg","alt":"A beginner mid-turn on an open slope with an instructor downhill"},
 {"file":"snowboarding-trees.jpg","alt":"A snowboarder riding between snow-covered pines"}
]') WHERE id = 10;  -- Snowboard Beginner Course
