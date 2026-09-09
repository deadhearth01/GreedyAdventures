// Shared by article links and the index so labels and URLs cannot drift.
export const normalizeBlogTerm = (value = "") =>
  String(value).trim().toLowerCase().replace(/[\s_]+/g, "-");

export const blogFilterHref = ({ tag, category } = {}) => {
  const params = new URLSearchParams();
  if (tag) params.set("tag", normalizeBlogTerm(tag));
  if (category) params.set("category", category);
  return `/blog${params.size ? `?${params}` : ""}`;
};

export const matchesBlogFilters = (post, { tag, category } = {}) =>
  (!category || normalizeBlogTerm(post.category) === normalizeBlogTerm(category)) &&
  (!tag || (post.tags || []).some((value) => normalizeBlogTerm(value) === normalizeBlogTerm(tag)));
