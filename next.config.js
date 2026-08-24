/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    quietDeps: true, // This will silence deprecation warnings
    silenceDeprecations: [
      "mixed-decls",
      "legacy-js-api",
      "import",
      "slash-div",
      "global-builtin",
    ],
  },

  /* ---------------------------------------------------------------------------
   * IMAGES
   *
   * The catalogue's photographs already ship as webp beside jpg, so the
   * optimiser's job here is sizing rather than format conversion. avif is left
   * on because it is meaningfully smaller again on photographic material, and
   * the fallback chain costs nothing when a browser does not take it.
   *
   * minimumCacheTTL is the optimiser's own disk cache — how long a resized
   * variant is kept before it is generated again. The default is 60 seconds,
   * which means a busy page re-encodes the same crops all day.
   * ------------------------------------------------------------------------ */
  images: {
    formats: ["image/avif", "image/webp"],
    // 30 days. These are photographs of dropzones; they do not change hourly.
    minimumCacheTTL: 2592000,
    deviceSizes: [390, 640, 828, 1080, 1200, 1920, 2400],
    imageSizes: [96, 128, 210, 256, 384],
  },

  /* ---------------------------------------------------------------------------
   * CACHING
   *
   * Two different rules, because two different kinds of file.
   *
   * FINGERPRINTED — anything under /_next/static and the font files. The name
   * changes when the contents change, so a browser can keep them for a year and
   * never ask again. `immutable` is the part that stops the revalidation
   * request most caches would otherwise still make.
   *
   * NAMED BY HAND — everything in /img and /video. `skydiving-hero.jpg` keeps
   * its name when the photograph behind it is replaced, which happened four
   * times on this project in one afternoon. `immutable` on those would mean a
   * client who swaps a photograph sees the old one for a year with no way to
   * flush it. So: cached hard for a month, then revalidated in the background
   * — the reader still gets an instant hit from cache, and a replaced file is
   * picked up on the next visit rather than never.
   *
   * stale-while-revalidate is what makes the second visit feel instant: the
   * cached copy is served immediately and the check happens afterwards.
   * ------------------------------------------------------------------------ */
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=604800",
          },
        ],
      },
      {
        /* Fonts are fingerprinted by next/font and never change under a given
           name, so they take the strong version. */
        source: "/_next/static/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/sass/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      /* ---------------------------------------------------------------------
       * The template's old routes now that real pages exist at the client's
       * URLs. Permanent, because these are not coming back.
       * ------------------------------------------------------------------ */
      { source: "/tour-list-v1", destination: "/book", permanent: true },
      { source: "/tour-list-v2", destination: "/book", permanent: true },
      { source: "/tour-list-v3", destination: "/book", permanent: true },
      { source: "/blog-list-v1", destination: "/blog", permanent: true },
      { source: "/blog-list-v2", destination: "/blog", permanent: true },

      /* ---------------------------------------------------------------------
       * PERMANENT — the template's own routes that this site does not use.
       * These are real 301s because they are never coming back.
       * ------------------------------------------------------------------ */
      { source: "/login", destination: "/contact", permanent: true },
      { source: "/signup", destination: "/contact", permanent: true },
    ];
  },
};

module.exports = nextConfig;
