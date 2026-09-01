-- =============================================================================
-- Equipment marks that match the equipment
-- =============================================================================
-- The gear block on each adventure page names four pieces of kit and draws a
-- mark beside each. Several of those marks were standing in for an icon the set
-- did not have when the content was written: a heart for a diving mask, a
-- shield for a buoyancy jacket, a bar chart for a depth gauge. Read quickly —
-- which is how a four-card row is read — a heart beside "Mask, fins, wetsuit"
-- says medical, not snorkel.
--
-- The set has since grown (a diving mask, a backpack, a t-shirt, a dial), so
-- these are the substitutions that are now possible. Only the wrong ones are
-- touched; `cloudy` for the weather and `caution` for off-piste were right.
-- =============================================================================

-- A rig and a BCD are both things you wear on your back, and the set now has a
-- pack. `shield` was standing for "this protects you", which is true of all
-- twelve items and so tells you nothing about which one you are looking at.
UPDATE adventure_page_gear SET icon = 'backpack'
 WHERE title IN ('Harness and container', 'Harness and reserve', 'BCD and tank');

-- An altimeter and a dive computer are dials you read. `level` is a bar chart.
UPDATE adventure_page_gear SET icon = 'timer'
 WHERE title IN ('Altimeter', 'Gauges and computer');

-- A helmet protects your head; `health` is a heartbeat trace, which reads as a
-- medical section rather than a piece of kit.
UPDATE adventure_page_gear SET icon = 'shield'
 WHERE title IN ('Helmet', 'Helmet and wrist guards');

-- The obvious one. There is a diving mask in the set.
UPDATE adventure_page_gear SET icon = 'divingMask'
 WHERE title = 'Mask, fins, wetsuit';

-- Layers are clothing, not weather.
UPDATE adventure_page_gear SET icon = 'tshirt'
 WHERE title = 'Layers and goggles';
