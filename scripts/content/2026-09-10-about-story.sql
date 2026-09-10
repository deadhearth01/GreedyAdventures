-- About page editorial content; avoid unsupported totals and payment promises.
UPDATE pages_about_blocks SET
  title = 'One jump changed everything.',
  subtitle = 'The feeling stayed. The adventures grew.',
  image = '{"file":"team.jpg","alt":"Skydivers gathering at the dropzone before a jump"}',
  paragraphs = '["Greedy Adventures began with a tandem jump and a simple idea: make it easier for more people to experience that feeling for themselves.","Today, that curiosity takes us beyond the sky. We bring together skydiving, paragliding, scuba diving and snowboarding, with experiences, courses and group trips for different starting points."]'
WHERE id = 'story';
DELETE FROM pages_about_blocks WHERE id IN ('approach-first','approach-people','approach-next');
INSERT INTO pages_about_blocks (id,type,title,paragraphs,source) VALUES
  ('approach-first','principle','Room for your first time.','["A little nervous? That is a perfectly good place to start. Explore beginner experiences and ask the crew about the briefing, equipment and requirements before you go."]','message'),
  ('approach-people','principle','People make the adventure.','["A good day begins before the jump, flight or dive. We connect you with the operators and help you understand the plan, so you can arrive with your questions answered."]','compass'),
  ('approach-next','principle','There is always a next step.','["Try something once, build a new skill or make a whole trip of it. Courses and group adventures give that first spark somewhere to go."]','summit');
UPDATE pages_about_blocks SET title = 'Your story starts with a hello.',
 subtitle = 'Tell us what you are curious about. We will help you find a place to begin.',
 primary_cta = '{"label":"Talk to the crew","href":"/contact"}',
 secondary_cta = '{"label":"Explore the adventures","href":"/adventures"}'
WHERE id = 'cta';
