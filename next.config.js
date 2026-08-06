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
