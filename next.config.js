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

  async redirects() {
    return [
      /* ---------------------------------------------------------------------
       * INTERIM — remove these in Phase E.
       *
       * The navigation now uses the URL structure from the client's plan, but
       * the pages behind those URLs are built in Phase E. Until then each one
       * points at the nearest existing page, so no menu item is a dead link.
       *
       * `permanent: false` is deliberate: these are temporary, and a 308 would
       * be cached by browsers and search engines long after the real pages
       * exist. Each becomes a real page in Phase E and its line comes out.
       * ------------------------------------------------------------------ */
      { source: "/adventures", destination: "/tour-list-v1", permanent: false },
      { source: "/adventures/:token", destination: "/tour-list-v1", permanent: false },
      { source: "/countries/:token", destination: "/destinations", permanent: false },
      { source: "/destinations/:token", destination: "/destinations", permanent: false },
      { source: "/book", destination: "/tour-list-v1", permanent: false },
      { source: "/book/:token", destination: "/tour-list-v1", permanent: false },
      { source: "/learn", destination: "/tour-list-v1", permanent: false },
      { source: "/adventure-trips", destination: "/tour-list-v1", permanent: false },
      { source: "/adventure-trips/:token", destination: "/tour-list-v1", permanent: false },
      { source: "/blog", destination: "/blog-list-v1", permanent: false },
      { source: "/shop", destination: "/contact", permanent: false },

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
