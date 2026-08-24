-- =============================================================================
-- SHORTER STEP COPY
-- =============================================================================
-- The client's note: "the concept is good to show a progress...but several
-- places its just too much text".
--
-- He is right about where. Each step ran 35-45 words, which on a phone is six
-- or seven lines under a heading — and the block's job is to let someone see
-- the whole ladder at a glance, which they cannot do if each rung is a
-- paragraph. Cut to roughly 20 words: what it is, and the one fact that decides
-- whether it is for you. The detail already exists on the page each step links
-- to, which is where someone who wants it is going anyway.
-- =============================================================================

UPDATE adventure_page_steps SET body =
 'Attached to an instructor for the whole jump. Twenty minutes of briefing, one body position to remember.'
 WHERE adventure_id = 1 AND sort_order = 0;
UPDATE adventure_page_steps SET body =
 'Seven to ten days. Two instructors hold you on the early jumps and let go on the later ones.'
 WHERE adventure_id = 1 AND sort_order = 1;
UPDATE adventure_page_steps SET body =
 'Twenty-five jumps and the USPA exam. The card that lets you jump anywhere unsupervised.'
 WHERE adventure_id = 1 AND sort_order = 2;
UPDATE adventure_page_steps SET body =
 'Coaching, canopy piloting, formation, wingsuit. The point of a licence is what it opens up.'
 WHERE adventure_id = 1 AND sort_order = 3;

UPDATE adventure_page_steps SET body =
 'A pilot flies; you sit in front. A short run at launch, and fifteen to thirty minutes in the air.'
 WHERE adventure_id = 2 AND sort_order = 0;
UPDATE adventure_page_steps SET body =
 'Ten to fourteen days, starting on a shallow slope. Unglamorous, and it is what makes the rest safe.'
 WHERE adventure_id = 2 AND sort_order = 1;
UPDATE adventure_page_steps SET body =
 'By the end you launch, fly a circuit and land on your own, with a radio and an instructor watching.'
 WHERE adventure_id = 2 AND sort_order = 2;

UPDATE adventure_page_steps SET body =
 'One dive, instructor within arm''s reach, skills done standing in shallow water. Half a day.'
 WHERE adventure_id = 3 AND sort_order = 0;
UPDATE adventure_page_steps SET body =
 'Three to four days. You come out qualified to 18 metres anywhere in the world, and it never expires.'
 WHERE adventure_id = 3 AND sort_order = 1;
UPDATE adventure_page_steps SET body =
 'Advanced adds navigation, deep and night diving. Then the specialities the site you are on is known for.'
 WHERE adventure_id = 3 AND sort_order = 2;

UPDATE adventure_page_steps SET body =
 'A lesson, a lift pass and all the gear. Falling over is the curriculum on day one.'
 WHERE adventure_id = 4 AND sort_order = 0;
UPDATE adventure_page_steps SET body =
 'Three days with the same instructor — long enough to get past the frustration and onto a real run.'
 WHERE adventure_id = 4 AND sort_order = 1;
UPDATE adventure_page_steps SET body =
 'Gulmarg''s upper gondola opens terrain most resorts would rope off. Take a guide the first time.'
 WHERE adventure_id = 4 AND sort_order = 2;
