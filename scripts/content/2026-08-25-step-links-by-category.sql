-- =============================================================================
-- ADVENTURE PAGE STEPS: LINK TO THE CATEGORY, NOT TO ONE OPERATOR'S PRODUCT
-- =============================================================================
--   sqlite3 content/greedy.sqlite < scripts/content/2026-08-25-step-links-by-category.sql
--   npm run db:generate
--
-- THE PROBLEM THE CLIENT RAISED
--
-- Four of these steps pointed at a specific course row —
-- /courses/padi-open-water-diver-course-koh-tao-crs8 and friends. In the schema
-- a course carries one `partner_id` and one `destination_id`, so a course row
-- IS one operator at one site. Linking a step to a row therefore silently picks
-- one operator, and the moment a second dive school on Koh Tao also runs Open
-- Water there is no correct answer to which row the step should point at.
--
-- It is also a plain TEXT column with no foreign key, so a renamed or deleted
-- course leaves a dead link with nothing to catch it.
--
-- THE FIX
--
-- A step describes a STAGE — "get certified" — not a product. So it links to
-- the listing for that stage, where every operator offering it appears side by
-- side and the reader chooses. That is the correct destination even with one
-- operator, and it stops being wrong when there are five.
--
-- /learn#<slug>-a<id> is the courses section for that adventure; those anchors
-- are rendered by app/(catalog)/learn/page.jsx.
--
-- WHAT THIS DOES NOT FIX
--
-- If the same course really is sold by several operators at the same site, the
-- catalogue still cannot say so without duplicating the course row per
-- operator. That needs a course/offer split — courses hold the syllabus,
-- offers hold operator, price and dates — and it is a schema change, not a
-- link change. Deliberately not attempted here.
-- =============================================================================

-- Skydiving — AFF is a stage, and Pattaya is not the only place we will run it.
UPDATE adventure_page_steps
   SET link_href = '/learn#skydiving-a1', link_label = 'AFF courses'
 WHERE adventure_id = 1 AND sort_order = 1;

UPDATE adventure_page_steps
   SET link_href = '/learn#skydiving-a1', link_label = 'Licence courses'
 WHERE adventure_id = 1 AND sort_order = 2;

UPDATE adventure_page_steps
   SET link_href = '/learn#skydiving-a1'
 WHERE adventure_id = 1 AND sort_order = 3;

-- Paragliding
UPDATE adventure_page_steps
   SET link_href = '/learn#paragliding-a2', link_label = 'Pilot courses'
 WHERE adventure_id = 2 AND sort_order = 1;

UPDATE adventure_page_steps
   SET link_href = '/learn#paragliding-a2'
 WHERE adventure_id = 2 AND sort_order = 2;

-- Scuba — the case the client actually raised.
UPDATE adventure_page_steps
   SET link_href = '/learn#scuba-diving-a3', link_label = 'Open Water courses'
 WHERE adventure_id = 3 AND sort_order = 1;

UPDATE adventure_page_steps
   SET link_href = '/learn#scuba-diving-a3'
 WHERE adventure_id = 3 AND sort_order = 2;

-- Snowboarding
UPDATE adventure_page_steps
   SET link_href = '/learn#snowboarding-a4', link_label = 'Beginner courses'
 WHERE adventure_id = 4 AND sort_order = 1;
