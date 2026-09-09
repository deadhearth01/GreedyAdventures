-- The AFF article promises course details/pricing, not the generic Learn hub.
-- Idempotent; preserve all other first-party article content.
UPDATE blog_posts
SET content = replace(content, 'href="/learn/skydiving-a1"',
  'href="/courses/aff-skydiving-course-thailand-crs1"')
WHERE id = 1;
